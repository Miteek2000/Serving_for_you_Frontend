import { CircleCheck, Clock } from "lucide-react";
import { ProofLink } from "./ProofLink";
import { formatMoney, formatStamp } from "../services/collection.format";
import { advanceOf, advancePercent, billingState, finalOf } from "../services/collection.rules";
import type { CollectionOrder, PaymentMethod } from "../types";

const METHOD_LABEL: Record<PaymentMethod, string> = { TRANSFERENCIA: "SPEI", EFECTIVO: "Efectivo" };

type Badge = { text: string; bg: string; dot: string; color: string };

const AMBER = { bg: "bg-[#fef3c7]", dot: "bg-[#d97706]", color: "text-[#78350f]" };
const BADGES: Record<string, Badge> = {
  CONFIRMADO: { text: "Conciliado", bg: "bg-[#d1fae5]", dot: "bg-[#059669]", color: "text-[#065f46]" },
  POR_VALIDAR: { text: "Por Validar", ...AMBER },
  PENDIENTE: { text: "Sin Comprobante", ...AMBER },
  RECHAZADO: { text: "Rechazado", bg: "bg-[#ffdad6]", dot: "bg-[#ba1a1a]", color: "text-[#93000a]" },
};

function StatusBadge({ badge }: { badge: Badge }) {
  return (
    <span className={`flex items-center gap-1 rounded-xl px-2 py-[2px] ${badge.bg}`}>
      <span className={`size-[6px] rounded-xl ${badge.dot}`} />
      <span className={`whitespace-nowrap text-[11px] font-bold leading-[14px] tracking-[0.22px] ${badge.color}`}>
        {badge.text}
      </span>
    </span>
  );
}

function Amount({ value, color }: { value: number; color: string }) {
  return (
    <p className="flex items-baseline gap-1 whitespace-nowrap tracking-[-0.08px]">
      <span className="text-[16px] font-bold leading-[24px]" style={{ color }}>
        {formatMoney(value)}
      </span>
      <span className="text-[12px] font-normal leading-[16px] text-ink-muted">MXN</span>
    </p>
  );
}

export function PaymentSteps({ order }: { order: CollectionOrder }) {
  const paid = billingState(order) === "PAGADO";
  const advance = advanceOf(order);
  const final = finalOf(order);
  const percent = advancePercent(order);
  const advanceDone = advance?.status === "CONFIRMADO";
  const advanceAmount = advance?.amount ?? 0;
  const balanceAmount = order.total - advanceAmount;

  const advanceLabel = paid
    ? `${percent}% Anticipo: ${formatMoney(advanceAmount)}${advance?.method ? ` (${METHOD_LABEL[advance.method]})` : ""}`
    : `${percent}% Anticipo ${advanceDone ? "Recibido" : "Esperado"} (${formatMoney(advanceAmount)})`;
  const balanceLabel = paid
    ? `${100 - percent}% Liquidación: ${formatMoney(balanceAmount)}`
    : `${100 - percent}% Saldo Exigible al Entregar (${formatMoney(balanceAmount)})`;

  const advanceNote = advance?.status === "RECHAZADO"
    ? `Motivo: ${advance.rejectionReason ?? ""}`
    : advance?.proofAt
      ? `Registrado: ${formatStamp(advance.proofAt)}`
      : "Aún sin comprobante";
  const finalNote = final?.paidAt
    ? `Cobrado: ${formatStamp(final.paidAt)}${final.method ? ` • ${METHOD_LABEL[final.method]}` : ""}`
    : "";

  return (
    <>
      <div className="flex w-full flex-col gap-[6px]">
        <div className="flex w-full flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-1">
            {advanceDone && !paid && (
              <CircleCheck className="size-[11.667px] text-[#065f46]" strokeWidth={2} aria-hidden />
            )}
            <span className="text-[11px] font-bold leading-[14px] tracking-[0.22px] text-[#065f46] sm:whitespace-nowrap">
              {advanceLabel}
            </span>
          </div>
          <div className="flex items-center gap-1">
            {!paid && <Clock className="size-[11.667px] text-brand-accent" strokeWidth={2} aria-hidden />}
            <span
              className={`text-[11px] font-bold leading-[14px] tracking-[0.22px] sm:whitespace-nowrap ${
                paid ? "text-[#065f46]" : "text-brand-accent"
              }`}
            >
              {balanceLabel}
            </span>
          </div>
        </div>
        {paid ? (
          <div className="h-3 w-full rounded-xl bg-[#059669]" />
        ) : (
          <div className="flex h-3 w-full items-start overflow-clip rounded-xl bg-surface-high">
            {advanceDone && (
              <>
                <div className="h-full bg-[#059669]" style={{ width: `${percent}%` }} />
                <div className="h-full bg-brand opacity-75" style={{ width: `${100 - percent}%` }} />
              </>
            )}
          </div>
        )}
      </div>

      <div className="flex w-full flex-col items-stretch justify-center gap-4 pt-1 sm:flex-row sm:items-start">
        <div
          className={`flex min-w-px flex-1 flex-col items-start gap-1 rounded-lg p-4 ${
            paid ? "bg-[rgba(236,253,245,0.5)]" : "bg-surface-low"
          }`}
        >
          <div className="flex w-full flex-wrap items-center justify-between gap-1">
            <p
              className={`text-[11px] font-bold uppercase leading-[14px] tracking-[0.55px] sm:whitespace-nowrap ${
                paid ? "text-[#064e3b]" : "text-ink-muted"
              }`}
            >
              {paid ? "ANTICIPO PRODUCCIÓN" : "PASO 1: ANTICIPO DE PRODUCCIÓN"}
            </p>
            {!paid && advance && <StatusBadge badge={BADGES[advance.status]} />}
          </div>
          <div className="flex w-full items-baseline justify-between pt-1">
            <Amount value={advanceAmount} color="#231917" />
            {advance?.method && (
              <span className="whitespace-nowrap text-[12px] leading-[16px] text-ink-muted">
                {METHOD_LABEL[advance.method]}
              </span>
            )}
          </div>
          <p className={`w-full text-[12px] leading-[16px] ${paid ? "text-[#065f46]" : "text-ink-muted"}`}>
            {advanceNote}
          </p>
          <ProofLink url={advance?.proofUrl} />
          <ProofLink url={advance?.refundProofUrl} label="Ver comprobante del reembolso" />
        </div>

        <div
          className={`flex min-w-px flex-1 flex-col items-start gap-1 rounded-lg p-4 ${
            paid ? "bg-[rgba(236,253,245,0.5)]" : "bg-[rgba(247,228,224,0.6)]"
          }`}
        >
          <div className="flex w-full flex-wrap items-center justify-between gap-1">
            <p
              className={`text-[11px] font-bold uppercase leading-[14px] tracking-[0.55px] sm:whitespace-nowrap ${
                paid ? "text-[#064e3b]" : "text-ink-muted"
              }`}
            >
              {paid ? "LIQUIDACIÓN de la entrega" : "PASO 2: LIQUIDACIÓN CONTRA ENTREGA"}
            </p>
            {!paid && (
              <StatusBadge badge={{ text: "Pendiente de Cobro", ...AMBER }} />
            )}
          </div>
          <div className="flex w-full flex-col pt-1">
            <Amount value={balanceAmount} color={paid ? "#231917" : "#903f00"} />
          </div>
          <p className="min-h-[16px] w-full text-[12px] font-medium leading-[16px] text-[#065f46]">{finalNote}</p>
          <ProofLink url={final?.proofUrl} />
        </div>
      </div>
    </>
  );
}