"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  fetchCobranza,
  refundOrder,
  rejectAnticipo,
  settleOrder as settleOrderRequest,
  validateAnticipo,
} from "@/features/order-api";
import type { PedidoApi, ResumenCobranzaApi } from "@/features/order-api";
import type { ServiceResult } from "@/shared/lib/http";
import { collectionOrderFromApi } from "../services/collection.mapper";
import type { CollectionOrder, CollectionSummary, PaymentMethod } from "../types";

type CollectionsContextValue = {
  orders: CollectionOrder[];
  summary: CollectionSummary;
  loading: boolean;
  error?: string;
  reload: () => void;
  confirmAdvance: (id: string, deliveryDate: string) => Promise<string | null>;
  declineAdvance: (id: string, motivo: string) => Promise<string | null>;
  settleOrder: (id: string, method: PaymentMethod, proof?: File | null) => Promise<string | null>;
  refund: (id: string, proof: File) => Promise<string | null>;
};

const EMPTY_SUMMARY: CollectionSummary = { totalSold: 0, advancesCollected: 0, pendingBalances: 0, settledToday: 0 };

const summaryFrom = (resumen: ResumenCobranzaApi): CollectionSummary => ({
  totalSold: resumen.total_vendido_semana,
  advancesCollected: resumen.anticipos_cobrados,
  pendingBalances: resumen.saldos_pendientes,
  settledToday: resumen.liquidaciones_hoy,
});

const CollectionsContext = createContext<CollectionsContextValue | null>(null);

export function CollectionsProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<CollectionOrder[]>([]);
  const [summary, setSummary] = useState<CollectionSummary>(EMPTY_SUMMARY);
  const [settled, setSettled] = useState(-1);
  const [error, setError] = useState<string>();
  const [attempt, setAttempt] = useState(0);
  const loading = settled !== attempt;

  useEffect(() => {
    let active = true;
    void fetchCobranza().then((result) => {
      if (!active) return;
      if (result.ok) {
        setOrders(result.data.pedidos.map(collectionOrderFromApi));
        setSummary(summaryFrom(result.data.resumen));
        setError(undefined);
      } else {
        setError(result.message);
      }
      setSettled(attempt);
    }).catch((reason: unknown) => {
      if (!active) return;
      setError(reason instanceof Error ? reason.message : "No pudimos procesar la cobranza");
      setSettled(attempt);
    });
    return () => {
      active = false;
    };
  }, [attempt]);

  const reload = useCallback(() => setAttempt((value) => value + 1), []);

  const apply = useCallback(
    async (request: Promise<ServiceResult<PedidoApi>>) => {
      const result = await request;
      if (!result.ok) return result.message;
      const next = collectionOrderFromApi(result.data);
      setOrders((current) => current.map((order) => (order.id === next.id ? next : order)));
      void fetchCobranza().then((refreshed) => {
        if (refreshed.ok) setSummary(summaryFrom(refreshed.data.resumen));
      });
      return null;
    },
    [],
  );

  const confirmAdvance = useCallback(
    (id: string, deliveryDate: string) =>
      apply(validateAnticipo(id, new Date(`${deliveryDate}T12:00:00`).toISOString())),
    [apply],
  );
  const declineAdvance = useCallback((id: string, motivo: string) => apply(rejectAnticipo(id, motivo)), [apply]);
  const settleOrder = useCallback(
    (id: string, method: PaymentMethod, proof?: File | null) => apply(settleOrderRequest(id, method, proof)),
    [apply],
  );
  const refund = useCallback((id: string, proof: File) => apply(refundOrder(id, proof)), [apply]);

  const value = useMemo(
    () => ({ orders, summary, loading, error, reload, confirmAdvance, declineAdvance, settleOrder, refund }),
    [orders, summary, loading, error, reload, confirmAdvance, declineAdvance, settleOrder, refund],
  );

  return <CollectionsContext.Provider value={value}>{children}</CollectionsContext.Provider>;
}

export function useCollections() {
  const context = useContext(CollectionsContext);
  if (!context) throw new Error("useCollections debe usarse dentro de <CollectionsProvider>");
  return context;
}
