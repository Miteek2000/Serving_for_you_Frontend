import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import type { Key } from "@heroui/react";
import { validateWithYup } from "@/shared/lib/validation";
import type { FieldErrors } from "@/shared/lib/validation";
import { useCatalog } from "../context/CatalogProvider";
import { NO_SIZE } from "../data/product-options";
import { createProductSchema, editProductSchema } from "../schemas/product.schema";
import { EMPTY_FORM_DEFAULTS, toFormDefaults, toProduct } from "../services/product.mapper";
import type { Product } from "../types";

const toText = (key: Key | null) => (key !== null ? String(key) : undefined);

type Options = {
  product?: Product;
  onSaved: () => void;
};

export function useProductForm({ product, onSaved }: Options) {
  const { addProduct, updateProduct } = useCatalog();
  const defaults = useMemo(
    () => (product ? toFormDefaults(product) : EMPTY_FORM_DEFAULTS),
    [product],
  );

  const [categoria, setCategoria] = useState<Key | null>(defaults.categoria);
  const [unidad, setUnidad] = useState<Key | null>(defaults.unidad_medida);
  const [tamano, setTamano] = useState<Key | null>(defaults.tamano);
  const [imagen, setImagen] = useState<File | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});

  function clearError(field: string) {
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

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    const schema = product ? editProductSchema : createProductSchema;

    const result = validateWithYup(schema, {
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
    if (product) {
      updateProduct(toProduct(result.values, { id: product.id, image: product.image }));
    } else {
      addProduct(toProduct(result.values));
    }
    onSaved();
  }

  return {
    defaults,
    categoria,
    unidad,
    tamano,
    errors,
    clearError,
    selectCategoria,
    selectUnidad,
    selectTamano,
    changeImage,
    handleSubmit,
  };
}