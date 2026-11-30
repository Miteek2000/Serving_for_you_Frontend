"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  cancelByProvider,
  completeAssembly as completeAssemblyRequest,
  confirmDelivery as confirmDeliveryRequest,
  fetchPedidosDistribuidor,
} from "@/features/order-api";
import type { PedidoApi } from "@/features/order-api";
import type { ServiceResult } from "@/shared/lib/http";
import { orderFromApi } from "../services/order.mapper";
import type { Order } from "../types";

type OrdersContextValue = {
  orders: Order[];
  loading: boolean;
  error?: string;
  reload: () => void;
  busyId: string | null;
  actionError?: string;
  clearActionError: () => void;
  completeAssembly: (id: string) => Promise<boolean>;
  confirmDelivery: (id: string) => Promise<boolean>;
  cancelOrder: (id: string, motivo: string) => Promise<boolean>;
  addOrder: (pedido: PedidoApi) => void;
};

const OrdersContext = createContext<OrdersContextValue | null>(null);

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [settled, setSettled] = useState(-1);
  const [error, setError] = useState<string>();
  const [attempt, setAttempt] = useState(0);
  const loading = settled !== attempt;
  const [busyId, setBusyId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string>();

  useEffect(() => {
    let active = true;
    void fetchPedidosDistribuidor().then((result) => {
      if (!active) return;
      if (result.ok) {
        setOrders(result.data.map(orderFromApi));
        setError(undefined);
      } else {
        setError(result.message);
      }
      setSettled(attempt);
    });
    return () => {
      active = false;
    };
  }, [attempt]);

  const reload = useCallback(() => setAttempt((value) => value + 1), []);

  const upsert = useCallback((pedido: PedidoApi) => {
    const next = orderFromApi(pedido);
    setOrders((current) =>
      current.some((order) => order.apiId === next.apiId)
        ? current.map((order) => (order.apiId === next.apiId ? next : order))
        : [next, ...current],
    );
  }, []);

  const run = useCallback(
    async (folio: string, action: (apiId: string) => Promise<ServiceResult<PedidoApi>>) => {
      const target = orders.find((order) => order.id === folio);
      if (!target) return false;
      setBusyId(folio);
      setActionError(undefined);
      const result = await action(target.apiId);
      setBusyId(null);
      if (!result.ok) {
        setActionError(result.message);
        return false;
      }
      upsert(result.data);
      return true;
    },
    [orders, upsert],
  );

  const completeAssembly = useCallback((id: string) => run(id, completeAssemblyRequest), [run]);
  const confirmDelivery = useCallback((id: string) => run(id, confirmDeliveryRequest), [run]);
  const cancelOrder = useCallback(
    (id: string, motivo: string) => run(id, (apiId) => cancelByProvider(apiId, motivo)),
    [run],
  );

  const value = useMemo(
    () => ({
      orders,
      loading,
      error,
      reload,
      busyId,
      actionError,
      clearActionError: () => setActionError(undefined),
      completeAssembly,
      confirmDelivery,
      cancelOrder,
      addOrder: upsert,
    }),
    [orders, loading, error, reload, busyId, actionError, completeAssembly, confirmDelivery, cancelOrder, upsert],
  );

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}

export function useOrders() {
  const context = useContext(OrdersContext);
  if (!context) throw new Error("useOrders debe usarse dentro de <OrdersProvider>");
  return context;
}
