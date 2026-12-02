"use client";

import { useCallback, useEffect, useState } from "react";
import { useMe } from "@/features/auth";
import { BATCH_TABS } from "../data/batch-tabs";
import { fetchBatches } from "../services/batch.api";
import { fromApi } from "../services/batch.mapper";
import type { Batch, BatchCounts, BatchFilter } from "../types";

export const PAGE_SIZE = 10;
const EMPTY_COUNTS: BatchCounts = { todos: 0, critica: 0, por_agotarse: 0 };

type Data = { batches: Batch[]; counts: BatchCounts; totalPages: number };

/** Lotes del distribuidor (GET /lotes) con filtro por pestaña, búsqueda y paginación en el servidor. */
export function useBatchList() {
  const { perfil } = useMe();
  const ownerId = perfil?.rol === "distribuidor" ? perfil.id : null;

  const [filter, setFilter] = useState<BatchFilter>("todos");
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [reloadKey, setReloadKey] = useState(0);
  const requestKey = `${ownerId}|${filter}|${search}|${page}|${reloadKey}`;
  const [data, setData] = useState<Data>({ batches: [], counts: EMPTY_COUNTS, totalPages: 1 });
  const [settled, setSettled] = useState<string>();
  const loading = settled !== requestKey;
  const [error, setError] = useState<string>();

  // Espera a que dejes de escribir antes de buscar.
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(query);
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    if (!ownerId) return;
    let active = true;
    void fetchBatches({ estado: filter, q: search, page, pageSize: PAGE_SIZE }).then((result) => {
      if (!active) return;
      setSettled(requestKey);
      if (!result.ok) return setError(result.message);
      setError(undefined);
      setData({
        batches: result.data.lotes.map(fromApi),
        counts: result.data.conteos ?? EMPTY_COUNTS,
        totalPages: Math.max(1, result.data.total_pages),
      });
    });
    return () => {
      active = false;
    };
  }, [ownerId, filter, search, page, reloadKey, requestKey]);

  const tabs = BATCH_TABS.map((tab) => ({ ...tab, count: data.counts[tab.id] ?? 0 }));

  return {
    filter,
    changeFilter: (next: BatchFilter) => {
      setFilter(next);
      setPage(1);
    },
    query,
    changeQuery: setQuery,
    tabs,
    batches: data.batches,
    total: data.counts.todos,
    page,
    totalPages: data.totalPages,
    setPage,
    loading,
    error,
    reload: useCallback(() => setReloadKey((key) => key + 1), []),
  };
}
