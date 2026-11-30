import { useState } from "react";
import { removeProduct, updateProduct } from "../context/catalog-store";
import { deleteProduct, setProductActive } from "../services/product.api";
import { fromApi } from "../services/product.mapper";
import type { Product } from "../types";

/** Desactivar/reactivar y eliminar un producto (la eliminación pide una segunda confirmación). */
export function useProductActions(product: Product, onDeleted: () => void) {
  const [busy, setBusy] = useState<"toggle" | "delete" | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string>();

  async function toggleActive() {
    setError(undefined);
    setConfirming(false);
    setBusy("toggle");
    const result = await setProductActive(product.id, !product.active);
    setBusy(null);
    if (!result.ok) return setError(result.message);
    updateProduct({ ...fromApi(result.data), stock: product.stock });
  }

  async function remove() {
    if (!confirming) {
      setConfirming(true);
      return;
    }
    setError(undefined);
    setBusy("delete");
    const result = await deleteProduct(product.id);
    setBusy(null);
    setConfirming(false);
    if (!result.ok) return setError(result.message);
    removeProduct(product.id);
    onDeleted();
  }

  return { busy, confirming, error, toggleActive, remove, cancelConfirm: () => setConfirming(false) };
}
