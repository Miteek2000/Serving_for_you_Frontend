import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { reloadCatalog } from "@/features/catalog";
import { validateWithYup } from "@/shared/lib/validation";
import type { FieldErrors } from "@/shared/lib/validation";
import { editBatchSchema } from "../schemas/batch.schema";
import { deleteBatch, fetchBatch, updateBatch } from "../services/batch.api";
import { caducidadToInput, unitNoun } from "../services/batch.mapper";
import type { BatchApi } from "../types";

type Loaded = { id: string; batch?: BatchApi; error?: string };

export function useEditBatch(apiId: string, onChanged: () => void) {
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string>();
  const [busy, setBusy] = useState<"save" | "delete" | null>(null);
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    let active = true;
    void fetchBatch(apiId).then((result) => {
      if (!active) return;
      setLoaded(result.ok ? { id: apiId, batch: result.data } : { id: apiId, error: result.message });
    });
    return () => {
      active = false;
    };
  }, [apiId]);

  const loading = loaded?.id !== apiId;
  const batch = loaded?.batch;

  function clearError(field: string) {
    setFormError(undefined);
    setConfirming(false);
    setErrors((current) => {
      if (!(field in current)) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!batch || busy) return;
    const data = new FormData(event.currentTarget);
    const result = validateWithYup(editBatchSchema, {
      stock: data.get("stock"),
      caducidad: data.get("caducidad") || undefined,
    });
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }
    const changes: { stock?: number; caducidad?: string } = {};
    if (result.values.stock !== batch.stock) changes.stock = result.values.stock;
    if (result.values.caducidad !== caducidadToInput(batch.caducidad)) changes.caducidad = result.values.caducidad;
    if (Object.keys(changes).length === 0) {
      setFormError("No hay cambios que guardar.");
      return;
    }
    setErrors({});
    setFormError(undefined);
    setBusy("save");
    const response = await updateBatch(apiId, changes);
    setBusy(null);
    if (!response.ok) {
      setErrors(response.fields ?? {});
      setFormError(response.message);
      return;
    }
    reloadCatalog();
    onChanged();
  }

  async function remove() {
    if (busy) return;
    if (!confirming) {
      setConfirming(true);
      return;
    }
    setFormError(undefined);
    setBusy("delete");
    const response = await deleteBatch(apiId);
    setBusy(null);
    setConfirming(false);
    if (!response.ok) {
      setFormError(
        response.status === 409
          ? "Este lote ya se asignó a pedidos y no se puede eliminar. Déjalo en 0 existencias para darlo por agotado."
          : response.message,
      );
      return;
    }
    reloadCatalog();
    onChanged();
  }

  return {
    loading,
    loadError: loaded?.error,
    batch,
    unit: batch ? unitNoun(batch.producto.unidad_medida) : "",
    initialDate: batch ? caducidadToInput(batch.caducidad) : "",
    errors,
    formError,
    busy,
    confirming,
    clearError,
    handleSubmit,
    remove,
    cancelConfirm: () => setConfirming(false),
  };
}
