"use client";

import { useEffect, useState } from "react";
import { fetchCategories } from "../services/product.api";

let cache: string[] | null = null;

/** Categorías válidas (GET /categorias): las define la API, no el front. */
export function useCategories() {
  const [categories, setCategories] = useState<string[]>(cache ?? []);
  const [error, setError] = useState<string>();

  useEffect(() => {
    if (cache) return;
    let active = true;
    void fetchCategories().then((result) => {
      if (!active) return;
      if (result.ok) {
        cache = result.data;
        setCategories(result.data);
      } else {
        setError(result.message);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return { categories, options: categories.map((value) => ({ value, label: value })), error };
}
