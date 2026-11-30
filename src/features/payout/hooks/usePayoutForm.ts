import { useState } from "react";
import type { ServiceResult } from "@/shared/lib/http";
import type { FormEvent } from "react";
import type { Key } from "@heroui/react";
import { validateWithYup } from "@/shared/lib/validation";
import type { FieldErrors } from "@/shared/lib/validation";
import { payoutSchema } from "../schemas/payout.schema";
import type { PayoutAccount } from "../types";

export function usePayoutForm(
  initial: PayoutAccount | undefined,
  onSave: (account: PayoutAccount) => Promise<ServiceResult<unknown>>,
) {
  const [banco, setBanco] = useState<Key | null>(initial?.bank ?? null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [pending, setPending] = useState(false);
  const [formError, setFormError] = useState<string>();

  function clearError(field: string) {
    setFormError(undefined);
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

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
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
    setFormError(undefined);
    setPending(true);
    const response = await onSave({ bank: result.values.banco, holder: result.values.titular, clabe: result.values.clabe });
    setPending(false);

    if (!response.ok) {
      const fields: FieldErrors = {};
      for (const key of ["titular", "banco", "clabe"]) if (response.fields?.[key]) fields[key] = response.fields[key];
      setErrors(fields);
      setFormError(response.message);
    }
  }

  return { banco, selectBanco, errors, formError, pending, clearError, handleSubmit };
}
