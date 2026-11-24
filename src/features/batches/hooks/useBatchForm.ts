import { useState } from "react";
import type { FormEvent } from "react";
import type { Key } from "@heroui/react";
import { useCatalog } from "@/features/catalog";
import { useIsClient } from "@/shared/hooks/useIsClient";
import { validateWithYup } from "@/shared/lib/validation";
import type { FieldErrors } from "@/shared/lib/validation";
import { useBatches } from "../context/BatchesProvider";
import { createBatchSchema } from "../schemas/batch.schema";
import { todayInputValue } from "../services/batch.dates";
import { nextBatchCode, toBatch, unitBadge } from "../services/batch.mapper";

export function useBatchForm(onSaved: () => void) {
  const { products } = useCatalog();
  const { batches, addBatch } = useBatches();
  const isClient = useIsClient();

  const [producto, setProducto] = useState<Key | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});

  const selected = products.find((product) => product.id === producto);
  const productOptions = products.map((product) => ({ value: product.id, label: product.name }));
  const code = isClient ? nextBatchCode(batches.map((batch) => batch.id)) : "";
  const today = isClient ? todayInputValue() : undefined;

  function clearError(field: string) {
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

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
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

    const product = products.find((item) => item.id === result.values.id_producto);
    if (!product) {
      setErrors({ id_producto: "Producto no encontrado" });
      return;
    }

    setErrors({});
    addBatch(
      toBatch({
        product,
        stock: result.values.stock,
        caducidad: result.values.caducidad,
        code: nextBatchCode(batches.map((batch) => batch.id)),
      }),
    );
    onSaved();
  }

  return {
    productOptions,
    producto,
    selectProducto,
    code,
    today,
    unit: unitBadge(selected),
    errors,
    clearError,
    handleSubmit,
  };
}