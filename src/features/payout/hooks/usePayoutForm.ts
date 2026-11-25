import { useState } from "react";
import type { FormEvent } from "react";
import type { Key } from "@heroui/react";
import { validateWithYup } from "@/shared/lib/validation";
import type { FieldErrors } from "@/shared/lib/validation";
import { payoutSchema } from "../schemas/payout.schema";
import type { PayoutAccount } from "../types";

export function usePayoutForm(initial: PayoutAccount | undefined, onSave: (account: PayoutAccount) => void) {
  const [banco, setBanco] = useState<Key | null>(initial?.bank ?? null);
  const [errors, setErrors] = useState<FieldErrors>({});

  function clearError(field: string) {
    setErrors((current) => {
      if (!(field in current)) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function selectBanco(value: Key | null) {
    setBanco(value);
    clearError("banco");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    const result = validateWithYup(payoutSchema, {
      titular: data.get("titular"),
      banco: banco !== null ? String(banco) : undefined,
      clabe: data.get("clabe"),
    });

    if (!result.ok) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    onSave({ bank: result.values.banco, holder: result.values.titular, clabe: result.values.clabe });
  }

  return { banco, selectBanco, errors, clearError, handleSubmit };
}
