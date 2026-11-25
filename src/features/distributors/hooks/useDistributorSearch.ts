"use client";

import { useMemo, useState } from "react";
import { DISTRIBUTORS } from "@/features/client-portal";

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

export function useDistributorSearch() {
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const needle = normalize(query.trim());
    return needle ? DISTRIBUTORS.filter((item) => normalize(item.name).includes(needle)) : DISTRIBUTORS;
  }, [query]);

  return { query, setQuery, visible };
}
