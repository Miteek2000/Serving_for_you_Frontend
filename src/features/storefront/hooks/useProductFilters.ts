"use client";

import { useMemo, useState } from "react";
import type { StoreProduct } from "@/features/client-portal";

const ALL = "todos";

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

export function useProductFilters(products: StoreProduct[]) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(ALL);

  const categories = useMemo(() => Array.from(new Set(products.map((product) => product.category))), [products]);

  const visible = useMemo(() => {
    const needle = normalize(query.trim());
    return products.filter((product) => {
      if (category !== ALL && product.category !== category) return false;
      if (!needle) return true;
      return normalize(`${product.name} ${product.description} ${product.sizeLabel}`).includes(needle);
    });
  }, [products, query, category]);

  return { query, setQuery, category, setCategory, categories, visible, ALL, total: products.length };
}
