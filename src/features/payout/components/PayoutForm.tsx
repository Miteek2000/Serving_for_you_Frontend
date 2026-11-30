"use client";

import { Button, Spinner } from "@heroui/react";
import type { ServiceResult } from "@/shared/lib/http";
import { FormAlert } from "@/shared/components/FormAlert";
import { FieldMessage } from "@/shared/components/FieldMessage";
import { FormSelect } from "@/shared/components/FormSelect";
import { INVALID, LABEL } from "@/shared/components/form-styles";
import { BANK_OPTIONS } from "../data/banks";
import { usePayoutForm } from "../hooks/usePayoutForm";
import { formatClabe } from "../services/clabe";
import type { PayoutAccount } from "../types";

type PayoutFormProps = {
  initial?: PayoutAccount;
  onSave: (account: PayoutAccount) => Promise<ServiceResult<unknown>>;
  onCancel?: () => void;
};

const INPUT =
  "h-[44px] w-full rounded-lg bg-surface-low px-4 text-[14px] text-ink shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] outline-none placeholder:text-placeholder";
const REQUIRED = <span className="text-[#ba1a1a]">*</span>;

export function PayoutForm({ initial, onSave, onCancel }: PayoutFormProps) {
  const form = usePayoutForm(initial, onSave);
  const { errors } = form;

  return (
    <form noValidate onSubmit={form.handleSubmit} className="flex w-full flex-col items-start gap-6">
      <div className="flex w-full flex-col items-start gap-1">
        <label htmlFor="titular" className={LABEL}>
          {"Titular de la cuenta "}
          {REQUIRED}
        </label>
        <input
          id="titular"
          name="titular"
          maxLength={120}
          defaultValue={initial?.holder}
          placeholder="Nombre completo o razón social"
          onChange={() => form.clearError("titular")}
          className={`${INPUT} ${errors.titular ? INVALID : ""}`}
        />
        <FieldMessage message={errors.titular} />
      </div>

      <FormSelect
        label="Banco"
        required
        name="banco"
        placeholder="Selecciona un banco"
        options={BANK_OPTIONS}
        value={form.banco}
        onChange={form.selectBanco}
        triggerClassName="h-[44px] px-4 text-[14px]"
        error={errors.banco}
      />

      <div className="flex w-full flex-col items-start gap-1">
        <label htmlFor="clabe" className={LABEL}>
          {"CLABE interbancaria "}
          {REQUIRED}
        </label>
        <input
          id="clabe"
          name="clabe"
          inputMode="numeric"
          maxLength={22}
          defaultValue={initial ? formatClabe(initial.clabe) : undefined}
          placeholder="18 dígitos"
          onChange={() => form.clearError("clabe")}
          className={`${INPUT} font-semibold tracking-[0.5px] ${errors.clabe ? INVALID : ""}`}
        />
        <p className="text-[12px] leading-[16px] text-ink-muted">
          La CLABE de 18 dígitos que aparece en tu banca en línea o estado de cuenta.
        </p>
        <FieldMessage message={errors.clabe} />
      </div>

      <FormAlert message={form.formError} />

      <div className="flex w-full items-center justify-end gap-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={form.pending}
            className="rounded-lg bg-surface-high px-6 py-[10px] text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink transition-transform active:scale-[0.97]"
          >
            Cancelar
          </button>
        )}
        <Button
          type="submit"
          isPending={form.pending}
          className="flex items-center gap-2 rounded-lg bg-brand px-8 py-[10px] text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-white disabled:opacity-90"
        >
          {form.pending ? <Spinner size="sm" color="current" className="text-white" /> : null}
          {form.pending ? "Guardando…" : "Guardar cuenta"}
        </Button>
      </div>
    </form>
  );
}
