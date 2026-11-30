"use client";

import { Button, Spinner } from "@heroui/react";
import { ArrowRight, Lock, Mail, MapPin, Phone, ShieldCheck, Store, User } from "lucide-react";
import { FormAlert } from "@/shared/components/FormAlert";
import { FieldMessage } from "@/shared/components/FieldMessage";
import { INVALID } from "@/shared/components/form-styles";
import { useState } from "react";
import { useRegisterForm } from "../hooks/useRegisterForm";
import { AvatarPicker } from "./AvatarPicker";
import { PasswordInput } from "./PasswordInput";
import { REGISTER_INPUT, REGISTER_LABEL, RegisterField } from "./RegisterField";
import { RoleSelector } from "./RoleSelector";
import { TermsModal } from "./TermsModal";
import type { LegalTab } from "./TermsModal";

const PASSWORD_INPUT = REGISTER_INPUT.replace("pl-[45px] pr-[17px]", "px-[45px]");
const ICON = "pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink-muted";

export function RegisterForm() {
  const { role, setRole, imagen, setImagen, errors, formError, clearError, submit, isPending } = useRegisterForm();
  const [accepted, setAccepted] = useState(false);
  const [legalTab, setLegalTab] = useState<LegalTab | null>(null);

  return (
    <form noValidate onSubmit={submit} className="relative flex w-full flex-col gap-[30px]">
      <RoleSelector value={role} onChange={setRole} />
      <AvatarPicker file={imagen} onChange={setImagen} error={errors.imagen} />

      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 sm:gap-6">
          <RegisterField
            label="Negocio *"
            name="negocio"
            placeholder="Café Ritual Roma Norte"
            icon={Store}
            error={errors.negocio}
            onChange={() => clearError("negocio")}
            autoComplete="organization"
            maxLength={120}
          />
          <RegisterField
            label="Responsable *"
            name="titular"
            placeholder="Nombre y apellidos"
            icon={User}
            error={errors.titular}
            onChange={() => clearError("titular")}
            autoComplete="name"
            maxLength={120}
          />
        </div>

        <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 sm:gap-6">
          <RegisterField
            label="Correo *"
            name="correo"
            type="email"
            inputMode="email"
            placeholder="pedidos@tucafe.com"
            icon={Mail}
            error={errors.correo}
            onChange={() => clearError("correo")}
            autoComplete="email"
            maxLength={254}
          />
          <RegisterField
            label="Teléfono *"
            name="telefono"
            type="tel"
            inputMode="tel"
            placeholder="961 123 4567"
            icon={Phone}
            error={errors.telefono}
            onChange={() => clearError("telefono")}
            autoComplete="tel"
            maxLength={14}
          />
        </div>

        <RegisterField
          label="Dirección del establecimiento *"
          name="direccion"
          placeholder="Calle, número, CP y colonia"
          icon={MapPin}
          error={errors.direccion}
          onChange={() => clearError("direccion")}
          autoComplete="street-address"
          maxLength={500}
        />

        <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 sm:gap-6">
          <div className="flex min-w-px flex-1 flex-col items-start gap-2">
            <label htmlFor="password" className={REGISTER_LABEL}>
              Contraseña *
            </label>
            <div className="relative flex w-full items-center">
              <PasswordInput
                name="password"
                placeholder="••••••••••••"
                autoComplete="new-password"
                invalid={!!errors.password}
                onChange={() => clearError("password")}
                inputClassName={`${PASSWORD_INPUT} ${errors.password ? INVALID : ""}`}
                leadingIcon={<Lock className={ICON} strokeWidth={1.75} aria-hidden />}
                toggleClassName="absolute right-3 top-1/2 flex -translate-y-1/2 items-center justify-center"
                toggleLabel="Alternar visibilidad de contraseña"
              />
            </div>
            {errors.password ? (
              <FieldMessage message={errors.password} />
            ) : (
              <p className="w-full text-[14px] font-normal leading-[20px] text-placeholder">
                Mínimo 8 caracteres, con número y símbolo
              </p>
            )}
          </div>
          <div className="flex min-w-px flex-1 flex-col items-start gap-2">
            <label htmlFor="confirmar" className={REGISTER_LABEL}>
              Confirmar contraseña *
            </label>
            <div className="relative flex w-full items-center">
              <PasswordInput
                name="confirmar"
                placeholder="••••••••••••"
                autoComplete="new-password"
                invalid={!!errors.confirmar}
                onChange={() => clearError("confirmar")}
                inputClassName={`${PASSWORD_INPUT} ${errors.confirmar ? INVALID : ""}`}
                leadingIcon={<ShieldCheck className={ICON} strokeWidth={1.75} aria-hidden />}
                toggleClassName="absolute right-3 top-1/2 flex -translate-y-1/2 items-center justify-center"
                toggleLabel="Alternar visibilidad de contraseña"
              />
            </div>
            <FieldMessage message={errors.confirmar} />
          </div>
        </div>
      </div>

      <div className="flex flex-col items-start gap-1 border-t border-solid border-[rgba(221,193,179,0.3)] pt-[13px]">
        <label className="flex w-full items-start gap-3">
          <span className="flex h-[26px] shrink-0 items-center">
            <input
              type="checkbox"
              name="terminos"
              aria-invalid={errors.terminos ? true : undefined}
              checked={accepted}
              onChange={(event) => {
                setAccepted(event.target.checked);
                clearError("terminos");
              }}
              className={`size-[16px] rounded-[2.5px] border border-[#767676] bg-white accent-[#903f00] ${errors.terminos ? INVALID : ""}`}
            />
          </span>
          <span className="text-[16px] font-normal leading-[26px] text-ink-muted">
            {"Acepto los "}
            <button type="button" onClick={() => setLegalTab("terminos")} className="font-semibold text-brand underline-offset-2 hover:underline">
              Términos y Condiciones
            </button>
            {", el "}
            <button type="button" onClick={() => setLegalTab("privacidad")} className="font-semibold text-brand underline-offset-2 hover:underline">
              Aviso de Privacidad
            </button>
            {" y la normativa de "}
            <button type="button" onClick={() => setLegalTab("terminos")} className="font-semibold text-brand underline-offset-2 hover:underline">
              Inocuidad Alimentaria &amp; Cadena de Frío
            </button>
            {" de la plataforma."}
          </span>
        </label>
        <FieldMessage message={errors.terminos} />
      </div>

      <FormAlert message={formError} />

      {legalTab && (
        <TermsModal
          initialTab={legalTab}
          onClose={() => setLegalTab(null)}
          onAccept={() => {
            setAccepted(true);
            clearError("terminos");
            setLegalTab(null);
          }}
        />
      )}

      <Button
        type="submit"
        isPending={isPending}
        className="flex w-full items-center justify-center gap-2 rounded-[4px] bg-brand-accent px-6 py-[14px] shadow-[0px_8px_16px_-6px_rgba(180,83,9,0.55)] transition-[filter,transform] hover:brightness-110"
      >
        <span className="text-center text-[18px] font-semibold leading-[28px] text-white">
          {isPending ? "Creando cuenta…" : "Crear Cuenta"}
        </span>
        {isPending ? (
          <Spinner size="sm" color="current" className="text-white" />
        ) : (
          <ArrowRight className="size-[13.333px] text-white" strokeWidth={2} aria-hidden />
        )}
      </Button>
    </form>
  );
}
