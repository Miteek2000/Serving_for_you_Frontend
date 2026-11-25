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

  const changeFile = (value: File | null) => {
    setFile(value);
    setError(undefined);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const result = validateWithYup(proofSchema, { comprobante: file });
    if (!result.ok) {
      setError(result.errors.comprobante);
      return;
    }
    sendProof(orderId, file!.name);
    onClose();
  };

  return { file, changeFile, error, submit };
}
