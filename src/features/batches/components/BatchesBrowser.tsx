"use client";

import { useBatches } from "../context/BatchesProvider";
import { useBatchFilters } from "../hooks/useBatchFilters";
import { BatchFilters } from "./BatchFilters";
import { BatchTable } from "./BatchTable";

export function BatchesBrowser() {
  const { batches } = useBatches();
  const filters = useBatchFilters(batches);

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
      />
    </>
  );
}