"use client";

import { CirclePlus, Layers } from "lucide-react";
import { useRouter } from "next/navigation";
import type { Route } from "next";
import { useState, useTransition } from "react";
import { EmptyState } from "@/shared/components/EmptyState";
import { LoadingRegion } from "@/shared/components/Skeleton";
import { TableSkeleton } from "@/shared/components/skeletons";
import { useBatchList } from "../hooks/useBatchList";
import { BatchFilters } from "./BatchFilters";
import { BatchTable } from "./BatchTable";
import { EditBatchModal } from "./EditBatchModal";

export function BatchesBrowser() {
  const filters = useBatchList();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [editingId, setEditingId] = useState<string | null>(null);

  const isFiltering = filters.filter !== "todos" || filters.query.trim() !== "";
  const firstLoad = filters.loading && filters.batches.length === 0 && !filters.error;

  if (filters.error) {
    return (
      <EmptyState
        icon={Layers}
        title="No pudimos cargar tus lotes"
        description={filters.error}
        action={{ label: "Reintentar", onPress: filters.reload }}
      />
    );
  }

  if (!firstLoad && !isFiltering && filters.total === 0) {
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
      {firstLoad ? (
        <LoadingRegion label="Cargando lotes">
          <TableSkeleton rows={5} />
        </LoadingRegion>
      ) : (
      <BatchTable
        batches={filters.batches}
        page={filters.page}
        totalPages={filters.totalPages}
        onPageChange={filters.setPage}
        onClear={() => {
          filters.changeFilter("todos");
          filters.changeQuery("");
        }}
        onEdit={(batch) => setEditingId(batch.apiId)}
      />
      )}
      {editingId && (
        <EditBatchModal
          apiId={editingId}
          onClose={() => setEditingId(null)}
          onChanged={() => {
            setEditingId(null);
            filters.reload();
          }}
        />
      )}
    </>
  );
}