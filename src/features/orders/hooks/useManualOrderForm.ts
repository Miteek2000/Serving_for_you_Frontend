import { useState } from "react";
import type { FormEvent } from "react";
import type { Key } from "@heroui/react";
import { useCatalog } from "@/features/catalog";
import { createCounterSale, createManualOrder } from "@/features/order-api";
import { validateWithYup } from "@/shared/lib/validation";
import type { FieldErrors } from "@/shared/lib/validation";
import { useOrders } from "../context/OrdersProvider";
import { counterSaleSchema, manualLineSchema, manualOrderSchema } from "../schemas/manual-order.schema";

type ManualLine = { productId: string; qty: number };

const API_FIELDS: Record<string, string> = {
  correo_cliente: "correo",
  direccion_entrega: "direccion",
  metodo: "metodo",
  items: "lineas",
};

export function useManualOrderForm(onSaved: () => void, onPendingChange?: (pending: boolean) => void) {
  const { products } = useCatalog();
  const { addOrder } = useOrders();

  const [counter, setCounter] = useState(false);
  const [metodo, setMetodo] = useState<Key | null>(null);
  const [lines, setLines] = useState<ManualLine[]>([]);
  const [producto, setProducto] = useState<Key | null>(null);
  const [cantidad, setCantidad] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string>();

  const productOptions = products
    .filter((product) => product.active && !lines.some((line) => line.productId === product.id))
    .map((product) => ({ value: product.id, label: product.name }));

  const detailed = lines.map((line) => ({
    ...line,
    name: products.find((product) => product.id === line.productId)?.name ?? "Producto",
  }));

  function clearError(field: string) {
    setErrors((current) => {
      if (!(field in current)) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function toggleCounter(value: boolean) {
    setCounter(value);
    setErrors({});
    setFormError(undefined);
  }

  function selectMetodo(value: Key | null) {
    setMetodo(value);
    clearError("metodo");
  }

  function selectProducto(value: Key | null) {
    setProducto(value);
    clearError("id_producto");
  }

  function changeCantidad(value: string) {
    setCantidad(value);
    clearError("cantidad");
  }

  function addLine() {
    const result = validateWithYup(manualLineSchema, {
      id_producto: producto !== null ? String(producto) : undefined,
      cantidad,
    });
    if (!result.ok) {
      setErrors((current) => ({ ...current, ...result.errors }));
      return;
    }
    setLines((current) => [...current, { productId: result.values.id_producto, qty: result.values.cantidad }]);
    setProducto(null);
    setCantidad("");
    ["id_producto", "cantidad", "lineas"].forEach(clearError);
  }

  function removeLine(productId: string) {
    setLines((current) => current.filter((line) => line.productId !== productId));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const correo = String(data.get("correo") ?? "").trim();
    const direccion = String(data.get("direccion") ?? "").trim();

    const validation = counter
      ? validateWithYup(counterSaleSchema, {
          correo: correo || undefined,
          metodo: metodo !== null ? String(metodo) : undefined,
          lineas: lines,
        })
      : validateWithYup(manualOrderSchema, { correo, direccion, lineas: lines });

    if (!validation.ok) {
      setErrors((current) => ({ ...current, ...validation.errors }));
      return;
    }

    setErrors({});
    setFormError(undefined);
    onPendingChange?.(true);
    const items = lines.map((line) => ({ id_producto: line.productId, cantidad: line.qty }));
    const result = counter
      ? await createCounterSale({
          correo_cliente: correo || null,
          items,
          metodo: String(metodo) as "EFECTIVO" | "TRANSFERENCIA",
        })
      : await createManualOrder({ correo_cliente: correo, direccion_entrega: direccion, items });
    onPendingChange?.(false);

    if (!result.ok) {
      setFormError(result.message);
      if (result.fields) {
        const mapped: FieldErrors = {};
        for (const [key, message] of Object.entries(result.fields)) mapped[API_FIELDS[key] ?? key] = message;
        setErrors(mapped);
      }
      return;
    }
    addOrder(result.data);
    onSaved();
  }

  return {
    productOptions,
    producto,
    selectProducto,
    cantidad,
    changeCantidad,
    lines: detailed,
    addLine,
    removeLine,
    counter,
    toggleCounter,
    metodo,
    selectMetodo,
    errors,
    formError,
    clearError,
    handleSubmit,
  };
}
