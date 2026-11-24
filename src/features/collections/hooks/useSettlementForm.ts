"use client";

import { useState, type FormEvent } from "react";
import { validateWithYup } from "@/shared/lib/validation";
import { settleSchema } from "../schemas/collection.schema";
import { useCollections } from "../context/CollectionsProvider";
import type { PaymentMethod } from "../types";

type Errors = Partial<Record<"metodo" | "comprobante", string>>;

export function useSettlementForm(orderId: string, onClose: () => void) {
  const { orders, settleOrder } = useCollections();
  const order = orders.find((o) => o.id === orderId);

  const [metodo, setMetodoState] = useState<PaymentMethod>("EFECTIVO");
  const [comprobante, setComprobanteState] = useState<File | null>(null);
  const [errors, setErrors] = useState<Errors>({});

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

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateWithYup(settleSchema, { metodo, comprobante });
    if (!result.ok) {
      setErrors(result.errors as Errors);
      return;
    }
    settleOrder(orderId, metodo, comprobante?.name);
    onClose();
  };

  return {
    order,
    values: { metodo, comprobante },
    errors,
    setMetodo,
    setComprobante,
    submit,
  };
}