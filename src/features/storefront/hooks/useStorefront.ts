"use client";

import { useEffect, useMemo, useState } from "react";
import { fetchStorefront } from "@/features/client-portal/services/store.api";
import { distributorFromApi, storeProductFromApi } from "@/features/client-portal/services/store.mapper";
import type { DistributorRef, StoreProduct } from "@/features/client-portal";

const ALL = "todos";

type Loaded = {
  distributor: DistributorRef;
  products: StoreProduct[];
  categories: string[];
  total: number;
};

export function useStorefront(distributorId: string) {
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const [category, setCategory] = useState(ALL);
  const [data, setData] = useState<Loaded | null>(null);
  const [categories, setCategories] = useState<string[]>([]);
  const [hasProducts, setHasProducts] = useState(false);
  const [settled, setSettled] = useState<string>();
  const [error, setError] = useState<{ status: number; message: string }>();
  const [attempt, setAttempt] = useState(0);
  const requestKey = `${distributorId}|${category}|${debounced}|${attempt}`;
  const loading = settled !== requestKey;

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(query.trim()), 300);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    let active = true;
    void fetchStorefront(distributorId, {
      categoria: category === ALL ? undefined : category,
      q: debounced || undefined,
    }).then((result) => {
      if (!active) return;
      if (!result.ok) {
        setError({ status: result.status, message: result.message });
        setSettled(requestKey);
        return;
      }
      const { distributor, products, counts } = result.data;
      const ref = distributorFromApi(distributor);
      setError(undefined);
      setData({
        distributor: ref,
        products: products.map((item) => storeProductFromApi(item, ref.id)),
        categories: Object.keys(counts.por_categoria),
        total: counts.todos,
      });
      setCategories((current) => {
        const names = Object.entries(counts.por_categoria)
          .filter(([, count]) => count > 0)
          .map(([name]) => name);
        return names.length > 0 || current.length === 0 ? names : current;
      });
      if (products.length > 0 && category === ALL && !debounced) setHasProducts(true);
      setSettled(requestKey);
    });
    return () => {
      active = false;
    };
  }, [distributorId, category, debounced, attempt, requestKey]);

  const options = useMemo(() => categories, [categories]);

  return {
    distributor: data?.distributor ?? null,
    products: data?.products ?? [],
    loading,
    error,
    hasProducts,
    reload: () => setAttempt((value) => value + 1),
    filters: { query, setQuery, category, setCategory, categories: options, ALL, total: data?.total ?? 0 },
  };
}
