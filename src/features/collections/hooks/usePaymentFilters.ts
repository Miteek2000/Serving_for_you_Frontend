import { useMemo, useState } from "react";
import { PAYMENT_TABS } from "../data/payments";
import { matchesTab, searchText } from "../services/collection.rules";
import type { CollectionOrder, PaymentTab } from "../types";

const normalize = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const TAB_IDS = PAYMENT_TABS.map((item) => item.id);

function initialTab(): PaymentTab {
  if (typeof window === "undefined") return "todos";
  const value = new URLSearchParams(window.location.search).get("tab");
  return TAB_IDS.find((id) => id === value) ?? "todos";
}

function initialQuery() {
  if (typeof window === "undefined") return "";
  return new URLSearchParams(window.location.search).get("q") ?? "";
}

export function usePaymentFilters(orders: CollectionOrder[]) {
  const [tab, setTab] = useState<PaymentTab>(() => initialTab());
  const [query, setQuery] = useState(() => initialQuery());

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