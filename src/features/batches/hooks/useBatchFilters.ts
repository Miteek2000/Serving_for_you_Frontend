import { useMemo, useState } from "react";
import { BATCH_TABS } from "../data/batches";
import { matchesFilter } from "../services/batch.rules";
import type { Batch, BatchFilter } from "../types";

export const PAGE_SIZE = 10;

const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .toLowerCase();

export function useBatchFilters(batches: Batch[]) {
  const [filter, setFilter] = useState<BatchFilter>("todos");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const searched = useMemo(() => {
    const search = normalize(query.trim());
    return batches.filter(
      (batch) => search === "" || normalize(`${batch.id} ${batch.productName} ${batch.spec}`).includes(search),
    );
  }, [batches, query]);

  const tabs = useMemo(
    () =>
      BATCH_TABS.map((tab) => ({
        ...tab,
        count: searched.filter((batch) => matchesFilter(batch, tab.id)).length,
      })),
    [searched],
  );

  const filtered = useMemo(() => searched.filter((batch) => matchesFilter(batch, filter)), [searched, filter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageBatches = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  function changeFilter(next: BatchFilter) {
    setFilter(next);
    setPage(1);
  }

  function changeQuery(value: string) {
    setQuery(value);
    setPage(1);
  }

  return {
    filter,
    changeFilter,
    query,
    changeQuery,
    tabs,
    pageBatches,
    page: currentPage,
    totalPages,
    setPage,
  };
}