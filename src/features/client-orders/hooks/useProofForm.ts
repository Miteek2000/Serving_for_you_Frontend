"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useClientPortal } from "@/features/client-portal";
import { validateWithYup } from "@/shared/lib/validation";
import { proofSchema } from "../schemas/proof.schema";

export function useProofForm(orderId: string, onClose: () => void) {
  const { sendProof } = useClientPortal();
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string>();
  const [formError, setFormError] = useState<string>();
  const [pending, setPending] = useState(false);

  const changeFile = (value: File | null) => {
    setFile(value);
    setError(undefined);
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (pending) return;
    const result = validateWithYup(proofSchema, { comprobante: file });
    if (!result.ok) {
      setError(result.errors.comprobante);
      return;
    }
    setFormError(undefined);
    setPending(true);
    const failure = await sendProof(orderId, file!);
    setPending(false);
    if (failure) {
      setFormError(failure);
      return;
    }
    onClose();
  };

  return { file, changeFile, error, formError, pending, submit };
}
