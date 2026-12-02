import { request } from "@/shared/lib/http";
import type { ServiceResult } from "@/shared/lib/http";
import type { DistributorApi, DistributorsPageApi, StoreCountsApi, StoreProductApi, StoreProductsPageApi } from "../types";

const PAGE_SIZE = 50;

export async function fetchDistributors(q: string): Promise<ServiceResult<DistributorApi[]>> {
  const all: DistributorApi[] = [];
  for (let page = 1; ; page += 1) {
    const params = new URLSearchParams({ page: String(page), page_size: String(PAGE_SIZE) });
    if (q) params.set("q", q);
    const result = await request<DistributorsPageApi>(`/api/distribuidores?${params.toString()}`);
    if (!result.ok) return result;
    all.push(...result.data.distribuidores);
    if (page >= result.data.total_pages) return { ok: true, data: all };
  }
}

export type StorefrontData = {
  distributor: DistributorApi;
  products: StoreProductApi[];
  counts: StoreCountsApi;
};

export async function fetchStorefront(
  distributorId: string,
  filters: { categoria?: string; q?: string },
): Promise<ServiceResult<StorefrontData>> {
  const products: StoreProductApi[] = [];
  for (let page = 1; ; page += 1) {
    const params = new URLSearchParams({ page: String(page), page_size: String(PAGE_SIZE) });
    if (filters.categoria) params.set("categoria", filters.categoria);
    if (filters.q) params.set("q", filters.q);
    const result = await request<StoreProductsPageApi>(
      `/api/distribuidores/${distributorId}/productos?${params.toString()}`,
    );
    if (!result.ok) return result;
    products.push(...result.data.productos);
    if (page >= result.data.total_pages) {
      return { ok: true, data: { distributor: result.data.distribuidor, products, counts: result.data.conteos } };
    }
  }
}
