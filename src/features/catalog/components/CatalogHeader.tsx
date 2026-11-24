"use client";

import { Button } from "@heroui/react";
import { CirclePlus, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import type { Route } from "next";
import { useTransition } from "react";
import type { CategoryFilter } from "../types";

type CategoryTab = { id: CategoryFilter; label: string; count: number };

type CatalogHeaderProps = {
  categories: CategoryTab[];
  activeCategory: CategoryFilter;
  onCategoryChange: (id: CategoryFilter) => void;
  query: string;
  onQueryChange: (value: string) => void;
};

export function CatalogHeader({
  categories,
  activeCategory,
  onCategoryChange,
  query,
  onQueryChange,
}: CatalogHeaderProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function openCreateModal() {
    startTransition(() => router.push("/catalogo/nuevo" as Route));
  }

  return (
    <div className="relative h-[224px] w-full shrink-0 overflow-clip">
      <div className="absolute right-[-48px] top-[-96px] size-[384px] rounded-xl bg-[rgba(255,219,202,0.2)] blur-[32px]" />
      <div className="absolute left-[33.33%] right-[33.88%] top-[48px] h-[320px] rounded-xl bg-[rgba(254,215,203,0.25)] blur-[32px]" />

      <div className="absolute left-0 right-0 top-[130px] flex items-center justify-between rounded-lg bg-white p-4 drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
        <div className="flex h-[32px] items-center gap-1">
          {categories.map((category) => {
            const isActive = category.id === activeCategory;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onCategoryChange(category.id)}
                className={`flex items-center justify-center whitespace-nowrap rounded-lg px-4 py-2 text-[12px] font-semibold leading-[16px] tracking-[0.12px] ${
                  isActive
                    ? "bg-brand text-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]"
                    : "bg-surface-low text-ink-muted"
                }`}
              >
                {category.id === "todos" ? `${category.label} (${category.count})` : category.label}
              </button>
            );
          })}
        </div>
        <div className="relative w-[256px] shrink-0">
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

      <div className="absolute left-0 right-0 top-0 flex items-end justify-between pb-8 pt-1">
        <div className="flex max-w-[672px] flex-col items-start">
          <div className="h-[6px] w-full pb-2" />
          <h1 className="whitespace-nowrap text-[32px] font-bold leading-[40px] tracking-[-0.8px] text-ink">
            Catálogo de Repostería y Mayoreo
          </h1>
          <p className="w-full pt-1 text-[16px] font-normal leading-[24px] text-ink-muted">
            Gestiona tu catálogo de productos y precios base para cafeterías y<br />
            cadenas asociadas.
          </p>
        </div>
        <Button
          onPress={openCreateModal}
          isPending={isPending}
          className="gap-1 rounded-lg bg-brand-accent px-6 py-[10px] text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-white shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)]"
        >
          <CirclePlus className="size-[16.667px]" strokeWidth={1.75} aria-hidden />
          Dar de Alta Producto
        </Button>
      </div>
    </div>
  );
}