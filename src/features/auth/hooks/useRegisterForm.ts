"use client";

import { useRouter } from "next/navigation";
import type { Route } from "next";
import { useState, useTransition } from "react";
import type { FormEvent } from "react";
import { validateWithYup } from "@/shared/lib/validation";
import type { FieldErrors } from "@/shared/lib/validation";
import { REGISTER_FIELD_ORDER, registerSchema } from "../schemas/register.schema";
import type { RegisterRole } from "../schemas/register.schema";

/** Primera pantalla de cada rol al terminar el registro. */
const LANDING: Record<RegisterRole, string> = {
  cafeteria: "/distribuidores",
  distribuidor: "/datos-de-cobro",
};

export function useRegisterForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [role, setRoleState] = useState<RegisterRole>("cafeteria");
  const [errors, setErrors] = useState<FieldErrors>({});

  function clearError(field: string) {
    setErrors((current) => {
      if (!(field in current)) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function setRole(value: RegisterRole) {
    setRoleState(value);
    clearError("rol");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const result = validateWithYup(registerSchema, {
      rol: role,
      negocio: data.get("negocio"),
      titular: data.get("titular"),
      correo: data.get("correo"),
      telefono: data.get("telefono"),
      direccion: data.get("direccion"),
      password: data.get("password"),
      confirmar: data.get("confirmar"),
      terminos: data.get("terminos") === "on",
    });

    if (!result.ok) {
      setErrors(result.errors);
      const first = REGISTER_FIELD_ORDER.find((field) => field in result.errors);
      if (first) requestAnimationFrame(() => form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus());
      return;
    }

    setErrors({});
    // TODO: enviar result.values a la API de registro cuando exista el endpoint.
    startTransition(() => router.push(LANDING[result.values.rol as RegisterRole] as Route));
  }

  return { role, setRole, errors, clearError, submit, isPending };
}
