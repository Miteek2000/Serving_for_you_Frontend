"use client";

import { X } from "lucide-react";
import { FieldMessage } from "@/shared/components/FieldMessage";
import { INVALID, LABEL } from "@/shared/components/form-styles";
import { ModalBackdrop } from "@/shared/components/ModalBackdrop";
import { formatMoney } from "@/shared/lib/money";
import { useCancelOrderForm } from "../hooks/useCancelOrderForm";
import type { Order } from "../types";

const FORM_ID = "cancelar-pedido";

type CancelOrderModalProps = {
  order: Order;
  onClose: () => void;
  onConfirm: (motivo: string) => void;
};

export function CancelOrderModal({ order, onClose, onConfirm }: CancelOrderModalProps) {
  const { error, clearError, handleSubmit } = useCancelOrderForm(onConfirm);

  return (
    <ModalBackdrop className="bg-[rgba(57,46,44,0.4)] p-3 sm:p-6 backdrop-blur-[2px]">
      <div className="animate-modal-card motion-reduce:animate-none flex w-full max-w-[480px] flex-col items-start overflow-clip rounded-lg bg-white shadow-[0px_20px_50px_0px_rgba(41,21,14,0.18)]">
        <div className="flex w-full items-center justify-between bg-surface-low px-6 py-4">
          <h2 className="text-[20px] font-semibold leading-[28px] tracking-[-0.2px] text-ink">
            {`Cancelar pedido ${order.id}`}
          </h2>
          <button
            type="button"
            aria-label="Cerrar"
            onClick={onClose}
            className="flex size-[36px] items-center justify-center rounded-lg"
          >
            <X className="size-[14px] text-ink" strokeWidth={2} aria-hidden />
          </button>
        </div>

        <form id={FORM_ID} noValidate onSubmit={handleSubmit} className="flex w-full flex-col items-start gap-2 p-6">
          <p className="pb-2 text-[14px] leading-5 text-ink-muted">
            {order.collected > 0
              ? `Ya se cobraron ${formatMoney(order.collected)} MXN de este pedido. Al cancelar quedará un reembolso pendiente de ese monto a la cafetería, que deberás registrar con su comprobante en Cobranza. Como la cancelación es tuya, el anticipo se reembolsa aunque el pedido ya esté en preparación.`
              : "Aún no hay anticipo confirmado en este pedido, así que no habrá nada que reembolsar."}
          </p>
          <label htmlFor="motivo" className={`w-full ${LABEL}`}>
            {"Motivo de la cancelación "}
            <span className="text-[#ba1a1a]">*</span>
          </label>
          <textarea
            id="motivo"
            name="motivo"
            rows={4}
            maxLength={500}
            placeholder="Ej. Falta de insumos para completar el pedido"
            onChange={clearError}
            className={`w-full resize-none rounded-lg border border-solid border-[rgba(221,193,179,0.6)] bg-white p-4 text-[12px] leading-[19.5px] text-ink outline-none placeholder:text-placeholder ${
              error ? INVALID : ""
            }`}
          />
          <FieldMessage message={error} />
        </form>

        <div className="flex w-full items-center justify-between bg-surface-low px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-surface-high px-6 py-[10px] text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink transition-transform active:scale-[0.97]"
          >
            Volver
          </button>
          <button
            type="submit"
            form={FORM_ID}
            className="rounded-lg bg-[#ba1a1a] px-6 py-[10px] text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-white transition-transform active:scale-[0.97]"
          >
            Cancelar Pedido
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
}