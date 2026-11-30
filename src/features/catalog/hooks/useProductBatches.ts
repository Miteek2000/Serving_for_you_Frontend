import { useEffect, useState } from "react";
import { request } from "@/shared/lib/http";

export type ProductBatch = {
  id_stock: string;
  codigo_lote: string;
  stock: number;
  cantidad_inicial: number;
  caducidad: string;
  vigencia: string;
};

type Loaded = { id: string; batches: ProductBatch[]; error?: string };

export function useProductBatches(productId: string) {
  const [loaded, setLoaded] = useState<Loaded | null>(null);

  useEffect(() => {
    let active = true;
    void request<{ lotes: ProductBatch[] }>(`/api/productos/${productId}/lotes?page_size=50`).then((result) => {
      if (!active) return;
      setLoaded(
        result.ok
          ? { id: productId, batches: result.data.lotes }
          : { id: productId, batches: [], error: result.message },
      );
    });
    return () => {
      active = false;
    };
  }, [productId]);

  return { loading: loaded?.id !== productId, batches: loaded?.batches ?? [], error: loaded?.error };
}
