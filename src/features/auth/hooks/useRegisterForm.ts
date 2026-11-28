"use client";

import { useRouter } from "next/navigation";
import type { Route } from "next";
import { useState, useTransition } from "react";
import type { FormEvent } from "react";
import { validateWithYup } from "@/shared/lib/validation";
import type { FieldErrors } from "@/shared/lib/validation";
import { HOME_BY_ROLE } from "../lib/cookies";
import { REGISTER_FIELD_ORDER, registerSchema } from "../schemas/register.schema";
import type { RegisterRole } from "../schemas/register.schema";
import { registerCliente, registerDistribuidor } from "../services/auth.service";

/** Nombre del campo en la API → nombre del campo en el formulario. */
const API_FIELD_TO_FORM: Record<string, string> = {
  nombre: "negocio",
  nombre_marca: "negocio",
  nombre_encargado: "titular",
  correo: "correo",
  telefono: "telefono",
  direccion_local: "direccion",
  contrasena: "password",
  terminos_condiciones: "terminos",
};

export function useRegisterForm() {
  const router = useRouter();
  const [isNavigating, startTransition] = useTransition();
  const [sending, setSending] = useState(false);
  const [role, setRoleState] = useState<RegisterRole>("cafeteria");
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

  function setRole(value: RegisterRole) {
    setRoleState(value);
    clearError("rol");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || isNavigating) return;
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

    const v = result.values;
    setErrors({});
    setFormError(undefined);
    setSending(true);

    // La API de cliente solo pide nombre, correo, contraseña y teléfono.
    const response =
      v.rol === "distribuidor"
        ? await registerDistribuidor({
            nombre_marca: v.negocio,
            nombre_encargado: v.titular,
            correo: v.correo,
            contrasena: v.password,
            telefono: v.telefono,
            direccion_local: v.direccion,
            terminos_condiciones: v.terminos,
          })
        : await registerCliente({
            nombre: v.negocio,
            correo: v.correo,
            contrasena: v.password,
            telefono: v.telefono,
          });
    setSending(false);

    if (!response.ok) {
      const mapped: FieldErrors = {};
      for (const [apiField, message] of Object.entries(response.fields ?? {})) {
        const field = API_FIELD_TO_FORM[apiField];
        if (field && !(field in mapped)) mapped[field] = message;
      }
      if (response.status === 409) mapped.correo = response.message;

      setErrors(mapped);
      if (Object.keys(mapped).length === 0 || response.status !== 409) setFormError(response.message);
      const first = REGISTER_FIELD_ORDER.find((field) => field in mapped);
      if (first) requestAnimationFrame(() => form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus());
      return;
    }

    // Si por alguna razón no abrió sesión, el proxy lo manda a iniciar sesión.
    startTransition(() => router.push((response.data.rol === "distribuidor" ? "/datos-de-cobro" : HOME_BY_ROLE.cliente) as Route));
  }

  return { role, setRole, errors, formError, clearError, submit, isPending: sending || isNavigating };
}
