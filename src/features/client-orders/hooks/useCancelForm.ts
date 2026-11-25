"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useClientPortal } from "@/features/client-portal";
import { validateWithYup } from "@/shared/lib/validation";
import { cancelSchema } from "../schemas/cancel.schema";

export function useCancelForm(orderId: string, onClose: () => void) {
  const { cancelOrder } = useClientPortal();
  const [error, setError] = useState<string>();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const motivo = String(new FormData(event.currentTarget).get("motivo") ?? "");
    const result = validateWithYup(cancelSchema, { motivo });
    if (!result.ok) {
      setError(result.errors.motivo);
      return;
    }
    cancelOrder(orderId, result.values.motivo);
    onClose();
  };

  return { error, clearError: () => setError(undefined), submit };
}
