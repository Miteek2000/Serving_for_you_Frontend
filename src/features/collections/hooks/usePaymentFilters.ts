import { useMemo, useState } from "react";
import { PAYMENT_TABS } from "../data/payments";
import { matchesTab, searchText } from "../services/collection.rules";
import type { CollectionOrder, PaymentTab } from "../types";

const normalize = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function usePaymentFilters(orders: CollectionOrder[]) {
  const [tab, setTab] = useState<PaymentTab>("todos");
  const [query, setQuery] = useState("");

  const searched = useMemo(() => {
    const search = normalize(query.trim());
    return orders.filter((order) => search === "" || normalize(searchText(order)).includes(search));
  }, [orders, query]);

  const tabs = useMemo(
    () =>
      PAYMENT_TABS.map((item) => ({
        ...item,
        count: searched.filter((order) => matchesTab(order, item.id)).length,
      })),
    [searched],
  );

  const visible = useMemo(() => searched.filter((order) => matchesTab(order, tab)), [searched, tab]);

  return { tab, setTab, query, setQuery, tabs, visible };
}