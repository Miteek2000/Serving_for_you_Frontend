"use client";

import { Package, SearchX, CirclePlus } from "lucide-react";
import { useRouter } from "next/navigation";
import type { Route } from "next";
import { useMemo, useState, useTransition } from "react";
import { EmptyState } from "@/shared/components/EmptyState";
import { useCatalog } from "../context/catalog-store";
import { reloadCatalog } from "../context/catalog-store";
import { ProductGridSkeleton } from "@/shared/components/skeletons";
import { LoadingRegion } from "@/shared/components/Skeleton";
import { CATALOG_CATEGORIES } from "../data/products";
import { useCategories } from "../hooks/useCategories";
import type { CategoryFilter } from "../types";
import { CatalogHeader } from "./CatalogHeader";
import { ProductCard } from "./ProductCard";

const normalize = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function CatalogBrowser() {
  const { products, loading, error } = useCatalog();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("todos");
  const [query, setQuery] = useState("");
  const [categoria, setCategoria] = useState("");
  const { categories: apiCategories } = useCategories();

  const categoriaOptions = useMemo(() => {
    const names = new Set([...apiCategories, ...products.map((product) => product.categoria)]);
    return [...names]
      .filter(Boolean)
      .map((name) => ({
        value: name,
        label: name,
        count: products.filter((product) => product.categoria === name).length,
      }));
  }, [apiCategories, products]);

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
      const matchesCategoria = categoria === "" || product.categoria === categoria;
      return matchesCategory && matchesSearch && matchesCategoria;
    });
  }, [products, activeCategory, query, categoria]);

  return (
    <>
      <CatalogHeader
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        query={query}
        onQueryChange={setQuery}
        categoria={categoria}
        categoriaOptions={categoriaOptions}
        onCategoriaChange={setCategoria}
      />
      <div className="flex w-full flex-col items-start pb-8">
        {loading ? (
          <LoadingRegion label="Cargando catálogo" className="flex w-full flex-col gap-6">
            <ProductGridSkeleton count={6} imageHeight="h-[240px]" />
          </LoadingRegion>
        ) : error ? (
          <EmptyState
            icon={SearchX}
            title="No pudimos cargar tu catálogo"
            description={error}
            action={{ label: "Reintentar", onPress: reloadCatalog }}
          />
        ) : visibleProducts.length > 0 ? (
          <div className="grid w-full auto-rows-[500px] grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          products.length === 0 ? (
            <EmptyState
              icon={Package}
              title="Tu catálogo está vacío"
              description="Da de alta tu primer producto para que las cafeterías puedan pedirlo."
              action={{
                label: "Dar de alta producto",
                icon: CirclePlus,
                pending: isPending,
                onPress: () => startTransition(() => router.push("/catalogo/nuevo" as Route)),
              }}
            />
          ) : (
            <EmptyState
              icon={SearchX}
              title="No encontramos productos"
              description="Ningún producto coincide con la categoría o la búsqueda actual."
              action={{
                label: "Limpiar filtros",
                onPress: () => {
                  setActiveCategory("todos");
                  setQuery("");
                  setCategoria("");
                },
              }}
            />
          )
        )}
      </div>
    </>
  );
}