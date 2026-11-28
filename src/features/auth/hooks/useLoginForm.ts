"use client";

import { useRouter } from "next/navigation";
import type { Route } from "next";
import { useState, useTransition } from "react";
import type { FormEvent } from "react";
import { validateWithYup } from "@/shared/lib/validation";
import type { FieldErrors } from "@/shared/lib/validation";
import { HOME_BY_ROLE } from "../lib/cookies";
import { safeNext } from "../lib/redirect";
import { LOGIN_FIELD_ORDER, loginSchema } from "../schemas/login.schema";
import { login } from "../services/auth.service";

export function useLoginForm() {
  const router = useRouter();
  const [isNavigating, startTransition] = useTransition();
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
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

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || isNavigating) return;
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
    setFormError(undefined);
    setSending(true);
    const response = await login({ correo: result.values.email, contrasena: result.values.password });
    setSending(false);

    if (!response.ok) {
      setFormError(response.message);
      return;
    }

    const next = safeNext(new URLSearchParams(window.location.search).get("next"));
    startTransition(() => router.push((next ?? HOME_BY_ROLE[response.data.rol]) as Route));
  }

  return { errors, formError, clearError, submit, isPending: sending || isNavigating };
}
