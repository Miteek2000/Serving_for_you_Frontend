"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useClientPortal } from "@/features/client-portal";
import { validateWithYup } from "@/shared/lib/validation";
import { cancelSchema } from "../schemas/cancel.schema";

export function useCancelForm(orderId: string, onClose: () => void) {
  const { cancelOrder } = useClientPortal();
  const [error, setError] = useState<string>();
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
    setFormError(undefined);
    setPending(true);
    const failure = await cancelOrder(orderId, result.values.motivo);
    setPending(false);
    if (failure) {
      setFormError(failure);
      return;
    }
    onClose();
  };

  return { error, formError, pending, clearError: () => setError(undefined), submit };
}
