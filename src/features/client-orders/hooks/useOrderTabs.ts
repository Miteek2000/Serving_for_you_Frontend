"use client";

import { useMemo, useState } from "react";
import { tabOf, useClientPortal } from "@/features/client-portal";
import type { OrderTab } from "@/features/client-portal";

export const ORDER_TABS: { id: OrderTab; label: string }[] = [
  { id: "activos", label: "Activos" },
  { id: "entregados", label: "Entregados" },
  { id: "cancelados", label: "Cancelados" },
];

export function useOrderTabs() {
  const { orders } = useClientPortal();
  const [tab, setTab] = useState<OrderTab>("activos");

  const counts = useMemo(() => {
    const result: Record<OrderTab, number> = { activos: 0, entregados: 0, cancelados: 0 };
    for (const order of orders) result[tabOf(order)] += 1;
    return result;
  }, [orders]);

  const visible = useMemo(() => orders.filter((order) => tabOf(order) === tab), [orders, tab]);

  return { tab, setTab, counts, visible };
}
