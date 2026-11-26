"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { validateWithYup } from "@/shared/lib/validation";
import type { FieldErrors } from "@/shared/lib/validation";
import { LOGIN_FIELD_ORDER, loginSchema } from "../schemas/login.schema";

export function useLoginForm() {
  const [errors, setErrors] = useState<FieldErrors>({});

  function clearError(field: string) {
    setErrors((current) => {
      if (!(field in current)) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const result = validateWithYup(loginSchema, {
      email: data.get("email"),
      password: data.get("password"),
    });

    if (!result.ok) {
      setErrors(result.errors);
      const first = LOGIN_FIELD_ORDER.find((field) => field in result.errors);
      if (first) requestAnimationFrame(() => form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus());
      return;
    }

    setErrors({});
    // TODO: autenticar con la API y redirigir según el rol cuando existan el endpoint y la sesión.
  }

  return { errors, clearError, submit };
}
