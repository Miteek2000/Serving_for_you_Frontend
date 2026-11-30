"use client";

import { useState, type FormEvent } from "react";
import { validateWithYup } from "@/shared/lib/validation";
import { settleSchema } from "../schemas/collection.schema";
import { useCollections } from "../context/CollectionsProvider";
import type { PaymentMethod } from "../types";

type Errors = Partial<Record<"metodo" | "comprobante" | "confirmar", string>>;

export const CASH_LOCKED = "Disponible cuando el pedido va en ruta o ya se entregó";

export function useSettlementForm(orderId: string, onClose: () => void) {
  const { orders, settleOrder } = useCollections();
  const order = orders.find((o) => o.id === orderId);

  // El efectivo se recibe al entregar: antes de salir a ruta solo se liquida por transferencia
  const cashAllowed = order?.actions.settleCash ?? false;
  const delivered = order?.stage === "ENTREGADO";
  const [metodo, setMetodoState] = useState<PaymentMethod>(cashAllowed ? "EFECTIVO" : "TRANSFERENCIA");
  const [confirmado, setConfirmadoState] = useState(false);
  const [comprobante, setComprobanteState] = useState<File | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);
  const [formError, setFormError] = useState<string>();

  const clearError = (key: keyof Errors) =>
    setErrors((prev) => ({ ...prev, [key]: undefined }));

  const setMetodo = (value: PaymentMethod) => {
    setMetodoState(value);
    clearError("metodo");
    if (value === "EFECTIVO") {
      setComprobanteState(null);
      clearError("comprobante");
    }
  };

  const setComprobante = (file: File | null) => {
    setComprobanteState(file);
    clearError("comprobante");
  };

  const setConfirmado = (value: boolean) => {
    setConfirmadoState(value);
    clearError("confirmar");
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (pending) return;
    const result = validateWithYup(settleSchema, { metodo, comprobante: comprobante ?? undefined });
    const next: Errors = result.ok ? {} : (result.errors as Errors);
    if (metodo === "EFECTIVO" && !cashAllowed) next.metodo = CASH_LOCKED;
    if (!delivered && !confirmado) next.confirmar = "Confirma que recibiste el pago antes de la entrega";
    if (Object.values(next).some(Boolean)) {
      setErrors(next);
      return;
    }
    setPending(true);
    setFormError(undefined);
    const message = await settleOrder(orderId, metodo, comprobante);
    setPending(false);
    if (message) {
      setFormError(message);
      return;
    }
    onClose();
  };

  return {
    order,
    values: { metodo, comprobante, confirmado },
    cashAllowed,
    delivered,
    errors,
    pending,
    formError,
    setMetodo,
    setComprobante,
    setConfirmado,
    submit,
  };
}