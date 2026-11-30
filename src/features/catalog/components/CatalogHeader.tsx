"use client";

import { Button, Spinner } from "@heroui/react";
import { CirclePlus, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import type { Route } from "next";
import { useTransition } from "react";
import type { CategoryFilter } from "../types";
import { chipClass } from "@/shared/components/form-styles";

type CategoryTab = { id: CategoryFilter; label: string; count: number };

type CatalogHeaderProps = {
  categories: CategoryTab[];
  activeCategory: CategoryFilter;
  onCategoryChange: (id: CategoryFilter) => void;
  query: string;
  onQueryChange: (value: string) => void;
  categoria: string;
  categoriaOptions: { value: string; label: string; count: number }[];
  onCategoriaChange: (value: string) => void;
};

export function CatalogHeader({
  categories,
  activeCategory,
  onCategoryChange,
  query,
  onQueryChange,
  categoria,
  categoriaOptions,
  onCategoriaChange,
}: CatalogHeaderProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function openCreateModal() {
    startTransition(() => router.push("/catalogo/nuevo" as Route));
  }

  return (
    <div className="relative flex w-full shrink-0 flex-col-reverse gap-6 overflow-clip pb-6">
      <div className="absolute right-[-48px] top-[-96px] size-[384px] rounded-xl bg-[rgba(255,219,202,0.2)] blur-[32px]" />
      <div className="absolute left-[33.33%] right-[33.88%] top-[48px] h-[320px] rounded-xl bg-[rgba(254,215,203,0.25)] blur-[32px]" />

      <div className="relative flex flex-col gap-3 rounded-lg bg-white p-4 card-soft lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-1">
          {categories.map((category) => {
            const isActive = category.id === activeCategory;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onCategoryChange(category.id)}
                className={chipClass(isActive)}
              >
                {category.id === "todos" ? `${category.label} (${category.count})` : category.label}
              </button>
            );
          })}
        </div>
        <div className="flex w-full flex-col gap-2 sm:flex-row lg:w-auto">
        <select
          value={categoria}
          onChange={(event) => onCategoriaChange(event.target.value)}
          aria-label="Filtrar por categoría"
          className="h-[36px] w-full rounded-lg bg-surface-low px-3 text-[12px] text-ink shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] outline-none sm:w-[200px]"
        >
          <option value="">Todas las categorías</option>
          {categoriaOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {`${option.label} (${option.count})`}
            </option>
          ))}
        </select>
        <div className="relative w-full shrink-0 lg:w-[256px]">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-[13.5px] -translate-y-1/2 text-placeholder"
            aria-hidden
          />
          <input
            type="text"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            aria-label="Filtrar por SKU o receta"
            placeholder="Filtrar por SKU o receta..."
            className="h-[36px] w-full rounded-lg bg-surface-low pl-9 pr-2 text-[12px] text-ink shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] outline-none placeholder:text-placeholder"
          />
        </div>
        </div>
      </div>

      <div className="relative flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-end">
        <div className="flex max-w-[672px] flex-col items-start">
          <div className="h-[6px] w-full pb-2" />
          <h1 className="text-[24px] font-bold leading-[32px] tracking-[-0.8px] text-ink sm:text-[32px] sm:leading-[40px]">
            Catálogo de Repostería y Mayoreo
          </h1>
          <p className="w-full pt-1 text-[14px] font-normal leading-[22px] text-ink-muted sm:text-[16px] sm:leading-[24px]">
            Gestiona tu catálogo de productos y precios base para cafeterías y cadenas asociadas.
          </p>
        </div>
        <Button
          onPress={openCreateModal}
          isPending={isPending}
          className="gap-1 rounded-lg bg-brand-accent px-6 py-[10px] text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-white shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)]"
        >
          {isPending ? <Spinner size="sm" color="current" /> : <CirclePlus className="size-[16.667px]" strokeWidth={1.75} aria-hidden />}
          Dar de Alta Producto
        </Button>
      </div>
    </div>
  );
}