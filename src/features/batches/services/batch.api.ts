import { request } from "@/shared/lib/http";
import type { BatchApi, BatchFilter, BatchesPageApi } from "../types";
import { caducidadToIso } from "./batch.mapper";

type ListParams = { estado: BatchFilter; q: string; page: number; pageSize: number };

export function fetchBatches({ estado, q, page, pageSize }: ListParams) {
  const params = new URLSearchParams({ estado, page: String(page), page_size: String(pageSize) });
  if (q.trim()) params.set("q", q.trim());
  return request<BatchesPageApi>(`/api/lotes?${params.toString()}`);
}

export const createBatch = (input: { id_producto: string; stock: number; caducidad: string }) =>
  request<BatchApi>("/api/lotes", {
    method: "POST",
    body: { id_producto: input.id_producto, stock: input.stock, caducidad: caducidadToIso(input.caducidad) },
  });


export const fetchBatch = (id: string) => request<BatchApi>(`/api/lotes/${id}`);

export const updateBatch = (id: string, input: { stock?: number; caducidad?: string }) =>
  request<BatchApi>(`/api/lotes/${id}`, {
    method: "PATCH",
    body: {
      ...(input.stock !== undefined ? { stock: input.stock } : {}),
      ...(input.caducidad !== undefined ? { caducidad: caducidadToIso(input.caducidad) } : {}),
    },
  });

export const deleteBatch = (id: string) => request<{ ok: true }>(`/api/lotes/${id}`, { method: "DELETE" });
