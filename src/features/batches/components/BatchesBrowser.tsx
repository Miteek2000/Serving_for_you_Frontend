"use client";

import { CirclePlus, Layers } from "lucide-react";
import { useRouter } from "next/navigation";
import type { Route } from "next";
import { useTransition } from "react";
import { EmptyState } from "@/shared/components/EmptyState";
import { useBatches } from "../context/BatchesProvider";
import { useBatchFilters } from "../hooks/useBatchFilters";
import { BatchFilters } from "./BatchFilters";
import { BatchTable } from "./BatchTable";

export function BatchesBrowser() {
  const { batches } = useBatches();
  const filters = useBatchFilters(batches);
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  if (batches.length === 0) {
    return (
      <EmptyState
        icon={Layers}
        title="Aún no hay lotes registrados"
        description="Registra tu primer lote de producción para controlar sus fechas de caducidad."
        action={{
          label: "Registrar lote",
          icon: CirclePlus,
          pending: isPending,
          onPress: () => startTransition(() => router.push("/lotes/nuevo" as Route)),
        }}
      />
    );
  }

  return (
    <>
      <BatchFilters
        tabs={filters.tabs}
        active={filters.filter}
        onChange={filters.changeFilter}
        query={filters.query}
        onQueryChange={filters.changeQuery}
      />
      <BatchTable
        batches={filters.pageBatches}
        page={filters.page}
        totalPages={filters.totalPages}
        onPageChange={filters.setPage}
        onClear={() => {
          filters.changeFilter("todos");
          filters.changeQuery("");
        }}
      />
    </>
  );
}