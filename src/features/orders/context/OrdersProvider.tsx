"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { ORDERS } from "../data/orders";
import { cancelByProvider, deliverAtLocal, markDelivered, startShipping } from "../services/order.transitions";
import type { Order } from "../types";

type OrdersContextValue = {
  orders: Order[];
  completeAssembly: (id: string) => void;
  confirmDelivery: (id: string) => void;
  cancelOrder: (id: string, motivo: string) => void;
  addOrder: (order: Order) => void;
  deliverAtLocal: (id: string) => void;
};

const OrdersContext = createContext<OrdersContextValue | null>(null);

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(ORDERS);

  const update = useCallback((id: string, change: (order: Order) => Order) => {
    setOrders((current) => current.map((order) => (order.id === id ? change(order) : order)));
  }, []);

 
  const completeAssembly = useCallback((id: string) => update(id, startShipping), [update]);


  const confirmDelivery = useCallback((id: string) => update(id, markDelivered), [update]);

 
  const cancelOrder = useCallback(
    (id: string, motivo: string) => update(id, (order) => cancelByProvider(order, motivo)),
    [update],
  );

  const addOrder = useCallback((order: Order) => setOrders((current) => [order, ...current]), []);

  const confirmLocalDelivery = useCallback((id: string) => update(id, deliverAtLocal), [update]);

  const value = useMemo(
    () => ({ orders, completeAssembly, confirmDelivery, cancelOrder, addOrder, deliverAtLocal: confirmLocalDelivery }),
    [orders, completeAssembly, confirmDelivery, cancelOrder, addOrder, confirmLocalDelivery],
  );

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}

export function useOrders() {
  const context = useContext(OrdersContext);
  if (!context) throw new Error("useOrders debe usarse dentro de <OrdersProvider>");
  return context;
}