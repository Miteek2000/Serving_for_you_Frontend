"use client";

import { useState } from "react";
import { Spinner } from "@heroui/react";
import { X } from "lucide-react";
import { FormAlert } from "@/shared/components/FormAlert";
import { ProofPicker } from "@/features/collections";
import { formatClabe } from "@/features/payout";
import { advanceAmount, orderTotal } from "@/features/client-portal";
import type { ClientOrder } from "@/features/client-portal";
import { ModalBackdrop } from "@/shared/components/ModalBackdrop";
import { formatMoney } from "@/shared/lib/money";
import { useProofForm } from "../hooks/useProofForm";

const FORM_ID = "subir-comprobante";

type ProofModalProps = { order: ClientOrder; onClose: () => void };

export function ProofModal({ order, onClose }: ProofModalProps) {
  const form = useProofForm(order.id, onClose);
  const account = order.distributorBank;
  const [copied, setCopied] = useState(false);

  const copyClabe = async () => {
    if (!account) return;
    try {
      await navigator.clipboard.writeText(account.clabe);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <ModalBackdrop className="bg-[rgba(57,46,44,0.4)] p-3 sm:p-6 backdrop-blur-[2px]">
      <div className="animate-modal-card motion-reduce:animate-none flex max-h-[92vh] w-full max-w-[480px] flex-col overflow-clip rounded-lg bg-white shadow-[0px_20px_50px_0px_rgba(41,21,14,0.18)]">
        <div className="flex items-center justify-between bg-surface-low px-6 py-4">
          <h2 className="text-[20px] font-semibold leading-7 tracking-[-0.2px] text-ink">
            {`Comprobante de anticipo ${order.id}`}
          </h2>
          <button
            type="button"
            aria-label="Cerrar"
            onClick={onClose}
            className="flex size-9 items-center justify-center rounded-lg"
          >
            <X className="size-[14px] text-ink" strokeWidth={2} aria-hidden />
          </button>
        </div>

        <form id={FORM_ID} noValidate onSubmit={form.submit} className="flex min-h-0 flex-col gap-4 overflow-y-auto p-6">
          <div className="flex items-center justify-between rounded-lg bg-surface-low p-4">
            <div className="flex flex-col">
              <p className="text-[11px] font-semibold uppercase leading-[14px] tracking-[0.22px] text-ink-muted">
                {`Anticipo a transferir (${order.advance.percent}%)`}
              </p>
              <p className="text-[12px] leading-4 text-ink-muted">{`De un total de ${formatMoney(orderTotal(order))} MXN`}</p>
            </div>
            <p className="text-[20px] font-bold leading-7 text-brand">{`${formatMoney(advanceAmount(order))} MXN`}</p>
          </div>
          {account && (
            <div className="flex flex-col gap-2 rounded-lg bg-surface-high p-4">
              <p className="text-[11px] font-semibold uppercase leading-[14px] tracking-[0.22px] text-ink-muted">
                Transfiere a esta cuenta
              </p>
              <div className="flex items-center justify-between gap-2">
                <p className="text-[16px] font-bold leading-6 tracking-[0.5px] text-brand">{formatClabe(account.clabe)}</p>
                <button
                  type="button"
                  onClick={copyClabe}
                  className="rounded-lg bg-white px-3 py-1 text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink transition-transform active:scale-[0.97]"
                >
                  {copied ? "Copiada" : "Copiar CLABE"}
                </button>
              </div>
              <p className="text-[12px] leading-4 text-ink-muted">{`${account.bank} · ${account.holder}`}</p>
              <p className="text-[12px] leading-4 text-ink-muted">{`Concepto: ${order.id}`}</p>
            </div>
          )}
          <ProofPicker file={form.file} onChange={form.changeFile} error={form.error} />
          <FormAlert message={form.formError} />
        </form>

        <div className="flex items-center justify-between bg-surface-low px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-surface-high px-6 py-[10px] text-[12px] font-semibold leading-4 tracking-[0.12px] text-ink transition-transform active:scale-[0.97]"
          >
            Cancelar
          </button>
          <button
            type="submit"
            form={FORM_ID}
            disabled={form.pending}
            className="flex items-center gap-2 rounded-lg bg-brand px-6 py-[10px] text-[12px] font-semibold leading-4 tracking-[0.12px] text-white transition-transform active:scale-[0.97]"
          >
            {form.pending && <Spinner size="sm" color="current" />}
            Enviar comprobante
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
}
