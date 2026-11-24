"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { COLLECTION_ORDERS } from "../data/payments";
import { rejectAdvance, settleBalance, validateAdvance } from "../services/collection.transitions";
import type { CollectionOrder, PaymentMethod } from "../types";

type CollectionsContextValue = {
  orders: CollectionOrder[];
  confirmAdvance: (id: string, deliveryDate: string) => void;
  declineAdvance: (id: string, motivo: string) => void;
  settleOrder: (id: string, method: PaymentMethod, proofName?: string) => void;
};

const CollectionsContext = createContext<CollectionsContextValue | null>(null);

export function CollectionsProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<CollectionOrder[]>(COLLECTION_ORDERS);

  const update = useCallback((id: string, change: (order: CollectionOrder) => CollectionOrder) => {
    setOrders((current) => current.map((order) => (order.id === id ? change(order) : order)));
  }, []);


  const confirmAdvance = useCallback(
    (id: string, deliveryDate: string) => update(id, (order) => validateAdvance(order, deliveryDate)),
    [update],
  );

 
  const declineAdvance = useCallback(
    (id: string, motivo: string) => update(id, (order) => rejectAdvance(order, motivo)),
    [update],
  );


  const settleOrder = useCallback(
    (id: string, method: PaymentMethod, proofName?: string) =>
      update(id, (order) => settleBalance(order, method, proofName)),
    [update],
  );

  const value = useMemo(
    () => ({ orders, confirmAdvance, declineAdvance, settleOrder }),
    [orders, confirmAdvance, declineAdvance, settleOrder],
  );

  return <CollectionsContext.Provider value={value}>{children}</CollectionsContext.Provider>;
}

export function useCollections() {
  const context = useContext(CollectionsContext);
  if (!context) throw new Error("useCollections debe usarse dentro de <CollectionsProvider>");
  return context;
}