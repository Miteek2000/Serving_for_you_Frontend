"use client";

import { useMemo, useState } from "react";
import { useCatalog } from "../context/CatalogProvider";
import { CATALOG_CATEGORIES } from "../data/products";
import type { CategoryFilter } from "../types";
import { CatalogHeader } from "./CatalogHeader";
import { ProductCard } from "./ProductCard";

const normalize = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function CatalogBrowser() {
  const { products } = useCatalog();
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("todos");
  const [query, setQuery] = useState("");

  const categories = useMemo(
    () =>
      CATALOG_CATEGORIES.map((category) => ({
        ...category,
        count:
          category.id === "todos"
            ? products.length
            : products.filter((product) => product.category === category.id).length,
      })),
    [products],
  );

  const visibleProducts = useMemo(() => {
    const search = normalize(query.trim());
    return products.filter((product) => {
      const matchesCategory = activeCategory === "todos" || product.category === activeCategory;
      const matchesSearch =
        search === "" ||
        normalize(
          `${product.id} ${product.name} ${product.description} ${product.categoria ?? ""} ${product.unitLabel}`,
        ).includes(search);
      return matchesCategory && matchesSearch;
    });
  }, [products, activeCategory, query]);

  return (
    <>
      <CatalogHeader
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        query={query}
        onQueryChange={setQuery}
      />
      <div className="flex w-full flex-col items-start pb-8">
        {visibleProducts.length > 0 ? (
          <div className="grid w-full auto-rows-[500px] grid-cols-3 gap-6">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="w-full py-16 text-center text-[14px] text-ink-muted">
            No encontramos productos con esos filtros.
          </p>
        )}
      </div>
    </>
  );
}