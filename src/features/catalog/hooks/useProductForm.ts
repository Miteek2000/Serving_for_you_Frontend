import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import type { Key } from "@heroui/react";
import { validateWithYup } from "@/shared/lib/validation";
import type { FieldErrors } from "@/shared/lib/validation";
import { addProduct, updateProduct } from "../context/catalog-store";
import { NO_SIZE } from "../data/product-options";
import { createProductSchema, editProductSchema } from "../schemas/product.schema";
import { createProduct, updateProduct as updateProductApi } from "../services/product.api";
import { EMPTY_FORM_DEFAULTS, fromApi, toFormDefaults } from "../services/product.mapper";
import type { Product } from "../types";

const toText = (key: Key | null) => (key !== null ? String(key) : undefined);

/** Campo de la API → campo del formulario. */
const FIELD_MAP: Record<string, string> = { imagen_url: "imagen" };

type Options = {
  product?: Product;
  onSaved: () => void;
  onPendingChange?: (pending: boolean) => void;
};

export function useProductForm({ product, onSaved, onPendingChange }: Options) {
  const defaults = useMemo(() => (product ? toFormDefaults(product) : EMPTY_FORM_DEFAULTS), [product]);

  const [categoria, setCategoria] = useState<Key | null>(defaults.categoria);
  const [unidad, setUnidad] = useState<Key | null>(defaults.unidad_medida);
  const [tamano, setTamano] = useState<Key | null>(defaults.tamano);
  const [imagen, setImagen] = useState<File | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string>();
  const [pending, setPending] = useState(false);

  useEffect(() => {
    onPendingChange?.(pending);
  }, [pending, onPendingChange]);

  function clearError(field: string) {
    setFormError(undefined);
    setErrors((current) => {
      if (!(field in current)) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function selectCategoria(value: Key | null) {
    setCategoria(value);
    clearError("categoria");
  }

  function selectUnidad(value: Key | null) {
    setUnidad(value);
    clearError("unidad_medida");
  }

  function selectTamano(value: Key | null) {
    setTamano(value);
    clearError("tamano");
  }

  function changeImage(file: File | null) {
    setImagen(file);
    if (file) clearError("imagen");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);

    const result = validateWithYup(product ? editProductSchema : createProductSchema, {
      nombre: data.get("nombre"),
      categoria: toText(categoria),
      unidad_medida: toText(unidad),
      tamano: tamano !== null && tamano !== NO_SIZE ? toText(tamano) : undefined,
      precio_unitario: data.get("precio_unitario"),
      descripcion_producto: data.get("descripcion_producto") || undefined,
      imagen: imagen ?? undefined,
    });

    if (!result.ok) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setFormError(undefined);
    setPending(true);
    const response = product
      ? await updateProductApi(product.id, result.values, result.values.imagen)
      : await createProduct(result.values, result.values.imagen as File);
    setPending(false);

    if (!response.ok) {
      const mapped: FieldErrors = {};
      for (const [key, message] of Object.entries(response.fields ?? {})) mapped[FIELD_MAP[key] ?? key] = message;
      setErrors(mapped);
      setFormError(response.message);
      return;
    }

    const saved = fromApi(response.data);
    if (product) updateProduct({ ...saved, stock: product.stock });
    else addProduct(saved);
    onSaved();
  }

  return {
    defaults,
    categoria,
    unidad,
    tamano,
    errors,
    formError,
    pending,
    clearError,
    selectCategoria,
    selectUnidad,
    selectTamano,
    changeImage,
    handleSubmit,
  };
}
