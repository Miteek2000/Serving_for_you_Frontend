"use client";

import { Banknote, CircleCheck, Landmark, Paperclip, X } from "lucide-react";
import { FormAlert } from "@/shared/components/FormAlert";
import { FieldMessage } from "@/shared/components/FieldMessage";
import { FormSelect } from "@/shared/components/FormSelect";
import { INVALID, LABEL } from "@/shared/components/form-styles";
import { ModalBackdrop } from "@/shared/components/ModalBackdrop";
import { useAdvanceForm } from "../hooks/useAdvanceForm";
import type { AdvanceMode } from "../hooks/useAdvanceForm";
import { formatMoney, formatStamp } from "../services/collection.format";
import { ProofLink } from "./ProofLink";

const FORM_ID = "validar-anticipo";

const INPUT =
  "h-[44px] w-full rounded-lg bg-surface-low px-3 text-[14px] text-ink shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] outline-none";

type AdvanceModalProps = {
  initialOrderId?: string;
  initialMode: AdvanceMode;
  onClose: () => void;
};

export function AdvanceModal({ initialOrderId, initialMode, onClose }: AdvanceModalProps) {
  const form = useAdvanceForm({ initialOrderId, initialMode, onDone: onClose });
  const { errors, selected, advance } = form;
  const rejecting = form.mode === "reject";

  return (
    <ModalBackdrop className="bg-[rgba(35,25,23,0.5)] p-4 backdrop-blur-[4px]">
      <div className="animate-modal-card motion-reduce:animate-none flex max-h-[92vh] min-w-px max-w-[672px] flex-1 flex-col items-start overflow-clip rounded-lg bg-white shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]">
        <div className="h-[6px] w-full shrink-0 bg-brand-accent" />

        <div className="flex w-full shrink-0 items-start justify-between px-6 pb-4 pt-6">
          <div className="flex flex-col items-start gap-1">
            <span className="rounded-[2px] bg-[#ffdbca] px-2 py-[2px] text-[11px] font-bold uppercase leading-[14px] tracking-[0.275px] text-[#331200]">
              PASO 1 DE 2 • ANTICIPO REQUERIDO
            </span>
            <h2 className="pt-1 text-[24px] font-bold leading-[32px] tracking-[-0.6px] text-ink">
              {rejecting ? "Rechazar Anticipo" : "Validar Anticipo"}
            </h2>
            <p className="text-[12px] leading-[16px] text-ink-muted">
              {rejecting
                ? "El pedido regresa a pendiente y el cliente podrá enviar otro comprobante."
                : "Confirma el anticipo para liberar la orden de horneado y autorizar el turno de producción."}
            </p>
          </div>
          <button
            type="button"
            aria-label="Cerrar"
            onClick={onClose}
            className="flex size-[28px] items-center justify-center rounded-[4px]"
          >
            <X className="size-[14px] text-ink" strokeWidth={2} aria-hidden />
          </button>
        </div>

        <form
          id={FORM_ID}
          noValidate
          onSubmit={form.handleSubmit}
          className="flex w-full flex-col items-start gap-4 overflow-auto px-6 py-4"
        >
          <FormSelect
            label="Pedido Mayorista"
            required
            name="id_pedido"
            placeholder="Selecciona un pedido por validar"
            options={form.options}
            value={form.pedido}
            onChange={form.selectPedido}
            triggerClassName="h-[44px] px-4 text-[14px]"
            error={errors.id_pedido}
          />

          {selected && advance && (
            <>
              <div className="flex w-full flex-col gap-1 rounded-lg bg-surface-low p-3 shadow-[0px_1px_1px_0px_rgba(0,0,0,0.05)]">
                <p className="text-[14px] font-bold leading-[20px] text-brand">{selected.folio}</p>
                <p className="text-[12px] leading-[16px] text-ink-muted">
                  {`${selected.storeName} • ${selected.branch} • Monto total ${formatMoney(selected.total)} MXN`}
                </p>
              </div>

              <div className="flex w-full items-center justify-between rounded-lg bg-surface-high p-4 shadow-[0px_1px_1px_0px_rgba(0,0,0,0.05)]">
                <div className="flex items-center gap-2">
                  <div className="flex size-[40px] items-center justify-center rounded-xl bg-brand-accent">
                    <Banknote className="size-[18px] text-white" strokeWidth={1.75} aria-hidden />
                  </div>
                  <div className="flex flex-col gap-[2px]">
                    <p className="text-[11px] font-semibold uppercase leading-[14px] tracking-[0.55px] text-ink-muted">
                      MONTO DE ANTICIPO
                    </p>
                    <p className="flex items-baseline gap-2 text-brand">
                      <span className="text-[24px] font-bold leading-[32px] tracking-[-0.36px]">
                        {formatMoney(advance.amount)}
                      </span>
                      <span className="text-[12px] font-medium leading-[16px] tracking-[0.12px]">MXN</span>
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="rounded-xl bg-[#d1fae5] px-[10px] py-1 text-[11px] font-bold leading-[14px] tracking-[0.22px] text-[#065f46]">
                    {`${form.percent}% del pedido`}
                  </span>
                  <span className="text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink-muted">
                    {`Restante al entregar: ${formatMoney(selected.total - advance.amount)}`}
                  </span>
                </div>
              </div>

              <div className="flex w-full flex-col gap-2">
                <p className={LABEL}>Método de Pago Utilizado</p>
                <div className="flex items-center gap-3 rounded-lg bg-white p-3 shadow-[0px_0px_0px_2px_#903f00,0px_1px_2px_0px_rgba(0,0,0,0.05)]">
                  <Landmark className="size-[17px] shrink-0 text-brand" strokeWidth={1.75} aria-hidden />
                  <div className="flex flex-col">
                    <span className="text-[12px] font-bold leading-[16px] tracking-[0.12px] text-ink">
                      Transferencia SPEI
                    </span>
                    <span className="text-[12px] leading-[16px] text-ink-muted">
                      {`Referencia: ${advance.reference}`}
                    </span>
                  </div>
                </div>
                {advance.proofName && (
                  <div className="flex items-center gap-2 rounded-lg bg-surface-low p-[14px]">
                    <div className="flex size-[36px] items-center justify-center rounded-[4px] bg-[#f1dfdb]">
                      <Paperclip className="size-[15px] text-ink-muted" aria-hidden />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[12px] font-medium leading-[16px] tracking-[0.12px] text-ink">
                        {advance.proofName}
                      </span>
                      <span className="text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink-muted">
                        {advance.proofAt
                          ? `Enviado por el cliente • ${formatStamp(advance.proofAt, true)}`
                          : "Enviado por el cliente"}
                      </span>
                      <ProofLink url={advance.proofUrl} />
                    </div>
                  </div>
                )}
              </div>
            </>
          )}

          {rejecting ? (
            <div className="flex w-full flex-col items-start gap-1">
              <label htmlFor="motivo" className={LABEL}>
                {"Motivo del rechazo "}
                <span className="text-[#ba1a1a]">*</span>
              </label>
              <textarea
                id="motivo"
                name="motivo"
                rows={3}
                maxLength={500}
                placeholder="Ej. El monto transferido no coincide con el anticipo"
                onChange={() => form.clearError("motivo")}
                className={`w-full resize-none rounded-lg border border-solid border-[rgba(221,193,179,0.6)] bg-white p-4 text-[12px] leading-[19.5px] text-ink outline-none placeholder:text-placeholder ${
                  errors.motivo ? INVALID : ""
                }`}
              />
              <FieldMessage message={errors.motivo} />
              {advance && (
                <p className="w-full rounded-lg bg-[#fff0d6] p-3 text-[12px] leading-4 text-ink">
                  {`Si la transferencia sí llegó a tu cuenta, aplica reembolso por ${formatMoney(advance.amount)} MXN. El cliente verá el motivo y el monto que le corresponde.`}
                </p>
              )}
            </div>
          ) : (
            <div className="flex w-full flex-col items-start gap-1">
              <label htmlFor="fecha_entrega_estimada" className={LABEL}>
                {"Fecha de Entrega Estimada "}
                <span className="text-[#ba1a1a]">*</span>
              </label>
              <input
                id="fecha_entrega_estimada"
                name="fecha_entrega_estimada"
                type="date"
                min={form.today}
                onChange={() => form.clearError("fecha_entrega_estimada")}
                className={`${INPUT} ${errors.fecha_entrega_estimada ? INVALID : ""}`}
              />
              <FieldMessage message={errors.fecha_entrega_estimada} />
            </div>
          )}
          <FormAlert message={form.formError} />
        </form>

        <div className="flex w-full shrink-0 items-center justify-between bg-surface-low px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-white px-4 py-[10px] text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] transition-transform active:scale-[0.97]"
          >
            Cancelar
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => form.changeMode(rejecting ? "validate" : "reject")}
              className="rounded-lg px-4 py-[10px] text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink-muted transition-transform active:scale-[0.97]"
            >
              {rejecting ? "Volver" : "Rechazar"}
            </button>
            <button
              type="submit"
              form={FORM_ID}
              disabled={form.pending}
              className={`flex items-center gap-2 rounded-lg px-6 py-[10px] text-[12px] font-bold leading-[16px] tracking-[0.12px] text-white shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] transition-transform active:scale-[0.97] ${
                rejecting ? "bg-[#ba1a1a]" : "bg-brand"
              } disabled:cursor-not-allowed disabled:opacity-60`}
            >
              <CircleCheck className="size-[15px]" strokeWidth={1.75} aria-hidden />
              {form.pending ? "Guardando…" : rejecting ? "Rechazar Anticipo" : "Confirmar"}
            </button>
          </div>
        </div>
      </div>
    </ModalBackdrop>
  );
}