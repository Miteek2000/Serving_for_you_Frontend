import { useState } from "react";
import type { FormEvent } from "react";
import type { Key } from "@heroui/react";
import { useCatalog } from "@/features/catalog";
import { useIsClient } from "@/shared/hooks/useIsClient";
import { validateWithYup } from "@/shared/lib/validation";
import type { FieldErrors } from "@/shared/lib/validation";
import { useOrders } from "../context/OrdersProvider";
import { manualLineSchema, manualOrderSchema } from "../schemas/manual-order.schema";
import { todayInputValue } from "../services/order.dates";
import { nextOrderId, toManualOrder } from "../services/manual-order.mapper";
import type { ManualLine } from "../services/manual-order.mapper";

export function useManualOrderForm(onSaved: () => void) {
  const { products } = useCatalog();
  const { orders, addOrder } = useOrders();
  const isClient = useIsClient();

  const [lines, setLines] = useState<ManualLine[]>([]);
  const [producto, setProducto] = useState<Key | null>(null);
  const [cantidad, setCantidad] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});

  const productOptions = products
    .filter((product) => !lines.some((line) => line.productId === product.id))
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

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    const result = validateWithYup(manualOrderSchema, {
      cliente: data.get("cliente"),
      fecha_entrega: data.get("fecha_entrega") || undefined,
      lineas: lines,
    });

    if (!result.ok) {
      setErrors((current) => ({ ...current, ...result.errors }));
      return;
    }

    setErrors({});
    addOrder(
      toManualOrder({
        id: nextOrderId(orders.map((order) => order.id)),
        cliente: result.values.cliente,
        fechaEntrega: result.values.fecha_entrega,
        lines,
        products,
      }),
    );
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
    today: isClient ? todayInputValue() : undefined,
    errors,
    clearError,
    handleSubmit,
  };
}
