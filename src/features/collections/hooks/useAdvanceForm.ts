import { useState } from "react";
import type { FormEvent } from "react";
import type { Key } from "@heroui/react";
import { useIsClient } from "@/shared/hooks/useIsClient";
import { validateWithYup } from "@/shared/lib/validation";
import type { FieldErrors } from "@/shared/lib/validation";
import { useCollections } from "../context/CollectionsProvider";
import { rejectAdvanceSchema, validateAdvanceSchema } from "../schemas/collection.schema";
import { todayInputValue } from "../services/collection.format";
import { actionsOf, advanceOf, advancePercent } from "../services/collection.rules";

export type AdvanceMode = "validate" | "reject";

type Options = {
  initialOrderId?: string;
  initialMode: AdvanceMode;
  onDone: () => void;
};

export function useAdvanceForm({ initialOrderId, initialMode, onDone }: Options) {
  const { orders, confirmAdvance, declineAdvance } = useCollections();
  const isClient = useIsClient();

  const [pedido, setPedido] = useState<Key | null>(initialOrderId ?? null);
  const [mode, setMode] = useState<AdvanceMode>(initialMode);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [pending, setPending] = useState(false);
  const [formError, setFormError] = useState<string>();

  const reviewable = orders.filter((order) => actionsOf(order).reviewAdvance);
  const options = reviewable.map((order) => ({
    value: order.id,
    label: `${order.folio} • ${order.storeName}`,
  }));
  const selected = reviewable.find((order) => order.id === pedido);

  function clearError(field: string) {
    setErrors((current) => {
      if (!(field in current)) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function selectPedido(value: Key | null) {
    setPedido(value);
    clearError("id_pedido");
  }

  function changeMode(next: AdvanceMode) {
    setMode(next);
    setErrors({});
    setFormError(undefined);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    const id = pedido !== null ? String(pedido) : undefined;
    let message: string | null = null;

    if (mode === "validate") {
      const result = validateWithYup(validateAdvanceSchema, {
        id_pedido: id,
        fecha_entrega_estimada: data.get("fecha_entrega_estimada") || undefined,
      });
      if (!result.ok) {
        setErrors(result.errors);
        return;
      }
      setPending(true);
      setFormError(undefined);
      message = await confirmAdvance(result.values.id_pedido, result.values.fecha_entrega_estimada);
    } else {
      const result = validateWithYup(rejectAdvanceSchema, {
        id_pedido: id,
        motivo: data.get("motivo") || undefined,
      });
      if (!result.ok) {
        setErrors(result.errors);
        return;
      }
      setPending(true);
      setFormError(undefined);
      message = await declineAdvance(result.values.id_pedido, result.values.motivo);
    }
    setPending(false);
    if (message) {
      setFormError(message);
      return;
    }
    onDone();
  }

  return {
    options,
    pedido,
    selectPedido,
    selected,
    advance: selected ? advanceOf(selected) : undefined,
    percent: selected ? advancePercent(selected) : 0,
    mode,
    changeMode,
    errors,
    pending,
    formError,
    clearError,
    today: isClient ? todayInputValue() : undefined,
    handleSubmit,
  };
}