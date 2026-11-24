import { useMemo, useState } from "react";
import { ORDER_TABS, STATUS_TAB } from "../data/orders";
import type { Order, OrderFilter } from "../types";

const normalize = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function useOrderFilters(orders: Order[]) {
  const [activeFilter, setActiveFilter] = useState<OrderFilter>("todos");
  const [query, setQuery] = useState("");

  const tabs = useMemo(
    () =>
      ORDER_TABS.map((tab) => ({
        ...tab,
        count:
          tab.id === "todos"
            ? orders.length
            : orders.filter((order) => STATUS_TAB[order.status] === tab.id).length,
      })),
    [orders],
  );

  const visibleOrders = useMemo(() => {
    const search = normalize(query.trim());
    return orders.filter((order) => {
      const matchesTab = activeFilter === "todos" || STATUS_TAB[order.status] === activeFilter;
      const matchesSearch =
        search === "" ||
        normalize(`${order.id} ${order.storeName} ${order.branch} ${order.address}`).includes(search);
      return matchesTab && matchesSearch;
    });
  }, [orders, activeFilter, query]);

  return { activeFilter, setActiveFilter, query, setQuery, tabs, visibleOrders };
}