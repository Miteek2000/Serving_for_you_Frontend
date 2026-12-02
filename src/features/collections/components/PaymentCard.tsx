import { BadgeCheck, Coffee, ShieldCheck } from "lucide-react";
import type { AdvanceMode } from "../hooks/useAdvanceForm";
import { formatMoney } from "../services/collection.format";
import { billingState } from "../services/collection.rules";
import type { BillingState, CollectionOrder } from "../types";
import { PaymentActions } from "./PaymentActions";
import { PaymentSteps } from "./PaymentSteps";

const STATUS_LABEL: Record<BillingState, string> = {
  ANTICIPO_PENDIENTE: "Esperando Comprobante",
  ANTICIPO_POR_CONFIRMAR: "Anticipo por Validar",
  PENDIENTE_LIQUIDAR: "Liquidación Pendiente",
  PAGADO: "100% CONCILIADO",
  REEMBOLSO_PENDIENTE: "Reembolso Pendiente",
  REEMBOLSADO: "Reembolsado",
  ANTICIPO_RETENIDO: "Anticipo Retenido",
};

type PaymentCardProps = {
  order: CollectionOrder;
  onReview: (mode: AdvanceMode) => void;
  onSettle: () => void;
  onRefund: () => void;
};

export function PaymentCard({ order, onReview, onSettle, onRefund }: PaymentCardProps) {
  const state = billingState(order);
  const paid = state === "PAGADO";

  return (
    <article className="flex w-full flex-col items-start gap-4 rounded-lg bg-white p-4 card-soft sm:p-6">
      <div className="flex w-full flex-col items-start justify-between gap-3 pb-2 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <div
            className={`flex size-[48px] items-center justify-center rounded-lg ${
              paid ? "bg-[#ecfdf5]" : "bg-surface-high"
            }`}
          >
            {paid ? (
              <BadgeCheck className="size-[22px] text-[#059669]" strokeWidth={1.75} aria-hidden />
            ) : (
              <Coffee className="size-[18px] text-brand" strokeWidth={1.75} aria-hidden />
            )}
          </div>
          <div className="flex flex-col items-start">
            <h2 className="text-[16px] font-bold leading-[24px] tracking-[-0.08px] text-ink">
              {order.storeName}
            </h2>
            <p className="whitespace-nowrap text-[12px] leading-[16px] text-placeholder">
              {`Folio: ${order.folio} • ${order.branch}`}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <div className="flex flex-col items-start sm:items-end">
            <p className="whitespace-nowrap text-right text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink-muted">
              {paid ? "Monto Total Liquidado" : "Monto Total"}
            </p>
            <p className="flex items-baseline gap-1 whitespace-nowrap text-right">
              <span className={`text-[18px] font-bold leading-[24px] ${paid ? "text-[#065f46]" : "text-ink"}`}>
                {formatMoney(order.total)}
              </span>
              <span className={`text-[12px] font-normal leading-[16px] ${paid ? "text-[#047857]" : "text-ink-muted"}`}>
                MXN
              </span>
            </p>
          </div>
          {paid ? (
            <span className="flex items-center gap-[6px] rounded-xl bg-[#d1fae5] px-3 py-1">
              <ShieldCheck className="size-[11.667px] text-[#064e3b]" strokeWidth={2} aria-hidden />
              <span className="whitespace-nowrap text-[11px] font-bold leading-[14px] tracking-[0.22px] text-[#064e3b]">
                {STATUS_LABEL[state]}
              </span>
            </span>
          ) : (
            <span className="flex items-center gap-[6px] rounded-xl bg-[#fef3c7] px-3 py-1">
              <span className="size-2 rounded-xl bg-[#d97706]" />
              <span className="whitespace-nowrap text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-[#78350f]">
                {STATUS_LABEL[state]}
              </span>
            </span>
          )}
        </div>
      </div>

      <PaymentSteps order={order} />
      <PaymentActions order={order} onReview={onReview} onSettle={onSettle} onRefund={onRefund} />
    </article>
  );
}