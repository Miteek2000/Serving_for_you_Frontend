import type { Batch, BatchFilter } from "../types";

export const LOW_STOCK_PERCENT = 25;

export function matchesFilter(batch: Batch, filter: BatchFilter) {
  if (filter === "critica") return batch.tone === "critical";
  if (filter === "por_agotarse") return batch.percent <= LOW_STOCK_PERCENT;
  return true;
}