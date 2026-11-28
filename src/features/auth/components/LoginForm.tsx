"use client";

import { Button, Spinner } from "@heroui/react";
import { Lock, Mail } from "lucide-react";
import Link from "next/link";
import type { Route } from "next";
import { FormAlert } from "@/shared/components/FormAlert";
import { FieldMessage } from "@/shared/components/FieldMessage";
import { INVALID } from "@/shared/components/form-styles";
import { useLoginForm } from "../hooks/useLoginForm";
import { PasswordInput } from "./PasswordInput";

export function LoginForm() {
  const { errors, formError, clearError, submit, isPending } = useLoginForm();

  return (
    <form noValidate onSubmit={submit} className="flex w-full flex-col items-start pt-6">
                <div className="flex w-full flex-col items-start">
                  <div className="flex w-full items-center justify-between">
                    <label
                      htmlFor="email"
                      className="whitespace-nowrap text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink"
                    >
                      Correo
                    </label>
                    <span className="whitespace-nowrap text-[12px] font-normal leading-[16px] tracking-[0.12px] text-[#75584e]">
                      sucursal@cacaoygrano.com
                    </span>
                  </div>
                  <div className="relative flex w-full items-center pt-[6px]">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="gerencia@cacaoygrano.com"
                      autoComplete="email"
                      inputMode="email"
                      maxLength={254}
                      aria-invalid={errors.email ? true : undefined}
                      onChange={() => clearError("email")}
                      className={`min-w-px flex-1 rounded-[4px] bg-surface-low py-[9px] pl-[40px] pr-3 text-[14px] text-ink outline-none placeholder:text-[rgba(86,67,56,0.5)] transition-shadow hover:bg-[#ffe7e1] focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-brand/40 ${errors.email ? INVALID : ""}`}
                    />
                    <Mail
                      className="pointer-events-none absolute left-[13.67px] top-[17.33px] size-[16.667px] text-ink-muted"
                      strokeWidth={1.75}
                      aria-hidden
                    />
                  </div>
                  <FieldMessage message={errors.email} />
                </div>

                <div className="flex w-full flex-col items-start pt-4">
                  <label
                    htmlFor="password"
                    className="w-full text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink"
                  >
                    Contraseña
                  </label>
                  <div className="relative flex w-full items-center pt-[6px]">
                    <PasswordInput
                      name="password"
                      placeholder="••••••••••••"
                      autoComplete="current-password"
                      invalid={!!errors.password}
                      onChange={() => clearError("password")}
                      inputClassName={`min-w-px flex-1 rounded-[4px] bg-surface-low px-[40px] py-[10px] font-mono text-[14px] tracking-[0.7px] text-ink outline-none placeholder:text-[rgba(86,67,56,0.5)] transition-shadow hover:bg-[#ffe7e1] focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-brand/40 ${errors.password ? INVALID : ""}`}
                      leadingIcon={
                        <Lock
                          className="pointer-events-none absolute left-[15.33px] top-[14.83px] size-[13.333px] text-ink-muted"
                          strokeWidth={1.75}
                          aria-hidden
                        />
                      }
                      toggleClassName="absolute right-[10px] top-[10px] flex items-center justify-center rounded-[2px] p-1"
                      toggleLabel="Alternar visibilidad de contraseña"
                    />
                  </div>
                  <FieldMessage message={errors.password} />
                </div>

                <div className="flex w-full flex-col items-start gap-3 pt-4">
                  <FormAlert message={formError} />
                  <Button
                    type="submit"
                    isPending={isPending}
                    className="flex w-full items-center justify-center rounded-[4px] bg-brand-accent px-4 py-3 shadow-[0px_8px_16px_-6px_rgba(180,83,9,0.55)] transition-[filter,transform] hover:brightness-110"
                  >
                    <span className="whitespace-pre text-center text-[16px] font-semibold leading-[24px] tracking-[-0.08px] text-white">
                      {isPending ? "Entrando…" : "Iniciar Sesión"}
                    </span>
                    {isPending ? <Spinner size="sm" color="current" className="ml-2 text-white" /> : null}
                  </Button>
                  <p className="flex h-[37px] w-full items-center justify-center pt-1 text-center text-[12px] font-normal leading-[16px] text-ink-muted">
                    ¿Aún no tienes cuenta comercial?
                    <Link
                      href={"/crear-cuenta" as Route}
                      className="pl-[6px] text-[12px] font-semibold leading-[16px] text-brand"
                    >
                      Regístrate aquí
                    </Link>
                  </p>
                </div>
    </form>
  );
}
