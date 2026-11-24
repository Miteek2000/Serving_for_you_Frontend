import { useState } from "react";
import type { FormEvent } from "react";
import { validateWithYup } from "@/shared/lib/validation";
import type { FieldErrors } from "@/shared/lib/validation";
import { cancelOrderSchema } from "../schemas/order.schema";

export function useCancelOrderForm(onConfirm: (motivo: string) => void) {
  const [errors, setErrors] = useState<FieldErrors>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const result = validateWithYup(cancelOrderSchema, { motivo: data.get("motivo") });

    if (!result.ok) {
      setErrors(result.errors);
      return;
    }
    onConfirm(result.values.motivo);
  }

  return { error: errors.motivo, clearError: () => setErrors({}), handleSubmit };
}