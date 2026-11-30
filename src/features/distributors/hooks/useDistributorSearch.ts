"use client";

import { useEffect, useState } from "react";
import { fetchDistributors } from "@/features/client-portal/services/store.api";
import { distributorFromApi } from "@/features/client-portal/services/store.mapper";
import type { DistributorRef } from "@/features/client-portal";

export function useDistributorSearch() {
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const [distributors, setDistributors] = useState<DistributorRef[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>();
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(query.trim()), 300);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    void fetchDistributors(debounced).then((result) => {
      if (!active) return;
      if (result.ok) {
        setDistributors(result.data.map(distributorFromApi));
        setError(undefined);
      } else {
        setError(result.message);
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [debounced, attempt]);

  return { query, setQuery, visible: distributors, loading, error, reload: () => setAttempt((value) => value + 1) };
}
