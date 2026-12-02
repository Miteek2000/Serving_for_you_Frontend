"use client";

import { Spinner } from "@heroui/react";
import { X } from "lucide-react";
import { FormAlert } from "@/shared/components/FormAlert";
import { advanceAmount, advancePaid } from "@/features/client-portal";
import type { ClientOrder } from "@/features/client-portal";
import { FieldMessage } from "@/shared/components/FieldMessage";
import { INVALID, LABEL } from "@/shared/components/form-styles";
import { ModalBackdrop } from "@/shared/components/ModalBackdrop";
import { formatMoney } from "@/shared/lib/money";
import { useCancelForm } from "../hooks/useCancelForm";

const FORM_ID = "cancelar-pedido-cliente";

type CancelModalProps = { order: ClientOrder; onClose: () => void };

export function CancelModal({ order, onClose }: CancelModalProps) {
  const rejectedProof = order.advance.status === "RECHAZADO" && !advancePaid(order);
  const rejectedAmount = formatMoney(advanceAmount(order));
  const refundNote = rejectedProof
    ? `Recordatorio: si la transferencia de ${rejectedAmount.replace(/[^0-9.,]/g, "")} MXN sí se realizó, aplica reembolso al cliente.`
    : undefined;
  const retains = order.actions.cancelRetainsAdvance;
  const lostAmount = formatMoney(advanceAmount(order));
  const form = useCancelForm(order.id, onClose, refundNote, retains);

  return (
    <ModalBackdrop className="bg-[rgba(57,46,44,0.4)] p-3 sm:p-6 backdrop-blur-[2px]">
      <div className="animate-modal-card motion-reduce:animate-none flex max-h-[92vh] w-full max-w-[480px] flex-col overflow-clip rounded-lg bg-white shadow-[0px_20px_50px_0px_rgba(41,21,14,0.18)]">
        <div className="flex items-center justify-between bg-surface-low px-6 py-4">
          <h2 className="text-[20px] font-semibold leading-7 tracking-[-0.2px] text-ink">{`Cancelar pedido ${order.id}`}</h2>
          <button
            type="button"
            aria-label="Cerrar"
            onClick={onClose}
            className="flex size-9 items-center justify-center rounded-lg"
          >
            <X className="size-[14px] text-ink" strokeWidth={2} aria-hidden />
          </button>
        </div>

        <form id={FORM_ID} noValidate onSubmit={form.submit} className="flex min-h-0 flex-col items-start gap-2 overflow-y-auto p-6">
          {retains && (
            <div className="mb-2 flex w-full flex-col gap-2 rounded-lg border border-[#ffb4ab] bg-[rgba(255,218,214,0.5)] p-3">
              <p className="text-[13px] font-bold leading-5 text-[#93000a]">Tu pedido ya está en preparación</p>
              <p className="text-[12px] leading-[18px] text-ink">
                {`El distribuidor ya empezó a preparar tu pedido. Si lo cancelas ahora, el anticipo de ${lostAmount} MXN no se te reembolsará.`}
              </p>
              <label className="flex cursor-pointer items-start gap-2 text-[12px] font-semibold leading-[18px] text-ink">
                <input
                  type="checkbox"
                  checked={form.accepted}
                  onChange={(event) => form.setAccepted(event.target.checked)}
                  className="mt-0.5 size-4 accent-[#ba1a1a]"
                />
                {`Entiendo que pierdo mi anticipo de ${lostAmount} MXN y quiero cancelar.`}
              </label>
              <FieldMessage message={form.acceptError} />
            </div>
          )}
          <p className="pb-2 text-[14px] leading-5 text-ink-muted">
            {retains
              ? "Si ya pagaste también el saldo, ese pago sí se te devolverá."
              : advancePaid(order)
              ? `Al cancelar, el distribuidor te devolverá el anticipo de ${formatMoney(advanceAmount(order))} MXN.`
              : rejectedProof
                ? `Si tu transferencia de ${rejectedAmount} MXN sí se realizó, al cancelar le avisaremos al distribuidor que te debe un reembolso por ese monto.`
                : "Aún no se confirma tu anticipo, así que no habrá ningún cargo."}
          </p>
          <label htmlFor="motivo-cliente" className={`w-full ${LABEL}`}>
            Motivo de la cancelación (opcional)
          </label>
          <textarea
            id="motivo-cliente"
            name="motivo"
            rows={4}
            maxLength={500}
            placeholder="Ej. Cambié la fecha de mi evento"
            onChange={form.clearError}
            className={`w-full resize-none rounded-lg border border-solid border-[rgba(221,193,179,0.6)] bg-white p-4 text-[12px] leading-[19.5px] text-ink outline-none placeholder:text-placeholder ${
              form.error ? INVALID : ""
            }`}
          />
          <FieldMessage message={form.error} />
          <FormAlert message={form.formError} />
        </form>

        <div className="flex items-center justify-between bg-surface-low px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-surface-high px-6 py-[10px] text-[12px] font-semibold leading-4 tracking-[0.12px] text-ink transition-transform active:scale-[0.97]"
          >
            Volver
          </button>
          <button
            type="submit"
            form={FORM_ID}
            disabled={form.pending || (retains && !form.accepted)}
            className="flex items-center gap-2 rounded-lg bg-[#ba1a1a] px-6 py-[10px] text-[12px] font-semibold leading-4 tracking-[0.12px] text-white transition-transform active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {form.pending && <Spinner size="sm" color="current" />}
            Cancelar Pedido
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
}
