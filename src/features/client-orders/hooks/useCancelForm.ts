"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useClientPortal } from "@/features/client-portal";
import { validateWithYup } from "@/shared/lib/validation";
import { cancelSchema } from "../schemas/cancel.schema";

export function useCancelForm(
  orderId: string,
  onClose: () => void,
  refundNote?: string,
  retainsAdvance = false,
) {
  const { cancelOrder } = useClientPortal();
  const [error, setError] = useState<string>();
  const [accepted, setAcceptedState] = useState(false);
  const [acceptError, setAcceptError] = useState<string>();
  const [formError, setFormError] = useState<string>();
  const [pending, setPending] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;
    const motivo = String(new FormData(event.currentTarget).get("motivo") ?? "");
    const result = validateWithYup(cancelSchema, { motivo });
    if (!result.ok) {
      setError(result.errors.motivo);
      return;
    }
    if (retainsAdvance && !accepted) {
      setAcceptError("Confirma que entiendes que el anticipo no se te reembolsará.");
      return;
    }
    setFormError(undefined);
    setPending(true);
    const base = result.values.motivo?.trim() ?? "";
    const finalMotivo = refundNote ? [base.slice(0, 500 - refundNote.length - 1), refundNote].filter(Boolean).join(" ") : result.values.motivo;
    const failure = await cancelOrder(orderId, finalMotivo, retainsAdvance && accepted);
    setPending(false);
    if (failure) {
      setFormError(failure);
      return;
    }
    onClose();
  };

  const setAccepted = (value: boolean) => {
    setAcceptedState(value);
    setAcceptError(undefined);
  };

  return {
    error,
    formError,
    pending,
    accepted,
    acceptError,
    setAccepted,
    clearError: () => setError(undefined),
    submit,
  };
}
