import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import type { Key } from "@heroui/react";
import { reloadCatalog, useCatalog } from "@/features/catalog";
import { useIsClient } from "@/shared/hooks/useIsClient";
import { validateWithYup } from "@/shared/lib/validation";
import type { FieldErrors } from "@/shared/lib/validation";
import { createBatchSchema } from "../schemas/batch.schema";
import { createBatch } from "../services/batch.api";
import { todayInputValue } from "../services/batch.dates";
import { unitBadge } from "../services/batch.mapper";

type Options = { onSaved: () => void; onPendingChange?: (pending: boolean) => void };

export function useBatchForm({ onSaved, onPendingChange }: Options) {
  const { products, loading: loadingProducts } = useCatalog();
  const isClient = useIsClient();

  const [producto, setProducto] = useState<Key | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string>();
  const [pending, setPending] = useState(false);

  useEffect(() => {
    onPendingChange?.(pending);
  }, [pending, onPendingChange]);

  // Solo se registran lotes de productos activos.
  const available = products.filter((product) => product.active);
  const selected = available.find((product) => product.id === producto);
  const productOptions = available.map((product) => ({ value: product.id, label: product.name }));
  const today = isClient ? todayInputValue() : undefined;

  function clearError(field: string) {
    setFormError(undefined);
    setErrors((current) => {
      if (!(field in current)) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function selectProducto(value: Key | null) {
    setProducto(value);
    clearError("id_producto");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);

    const result = validateWithYup(createBatchSchema, {
      id_producto: producto !== null ? String(producto) : undefined,
      stock: data.get("stock"),
      caducidad: data.get("caducidad") || undefined,
    });

    if (!result.ok) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setFormError(undefined);
    setPending(true);
    const response = await createBatch(result.values);
    setPending(false);

    if (!response.ok) {
      setErrors(response.fields ?? {});
      setFormError(response.message);
      return;
    }
    reloadCatalog(); // el stock disponible de los productos cambió
    onSaved();
  }

  return {
    productOptions,
    loadingProducts,
    producto,
    selectProducto,
    today,
    unit: unitBadge(selected),
    errors,
    formError,
    clearError,
    handleSubmit,
  };
}
