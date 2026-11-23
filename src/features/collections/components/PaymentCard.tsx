import { BadgeCheck, CircleCheck, Clock, Coffee, ShieldCheck } from "lucide-react";
import Link from "next/link";
import type { Route } from "next";
import type { PaymentCardData } from "../types";

function Amount({ value, color, className = "" }: { value: string; color: string; className?: string }) {
  return (
    <p className={`flex items-baseline gap-0 whitespace-pre tracking-[-0.08px] ${className}`}>
      <span className="text-[16px] font-bold leading-[24px]" style={{ color }}>
        {value}
      </span>
      <span className="text-[12px] font-normal leading-[16px] text-ink-muted">MXN</span>
    </p>
  );
}

export function PaymentCard({ payment }: { payment: PaymentCardData }) {
  const pending = payment.state === "pendiente";

  return (
    <article className="flex w-full flex-col items-start gap-4 rounded-lg bg-white p-6 drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
      {/* Cabecera */}
      <div className="flex w-full items-center justify-between pb-2">
        <div className="flex items-center gap-4">
          <div
            className={`flex size-[48px] items-center justify-center rounded-lg ${
              pending ? "bg-surface-high" : "bg-[#ecfdf5]"
            }`}
          >
            {pending ? (
              <Coffee className="size-[18px] text-brand" strokeWidth={1.75} aria-hidden />
            ) : (
              <BadgeCheck className="size-[22px] text-[#059669]" strokeWidth={1.75} aria-hidden />
            )}
          </div>
          <h2 className="whitespace-nowrap text-[16px] font-bold leading-[24px] tracking-[-0.08px] text-ink">
            {payment.storeName}
          </h2>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-end">
            <p className="whitespace-nowrap text-right text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink-muted">
              {payment.totalLabel}
            </p>
            <p className="flex items-baseline gap-0 whitespace-pre text-right">
              <span
                className={`text-[18px] font-bold leading-[24px] ${pending ? "text-ink" : "text-[#065f46]"}`}
              >
                {payment.total}
              </span>
              <span
                className={`text-[12px] font-normal leading-[16px] ${pending ? "text-ink-muted" : "text-[#047857]"}`}
              >
                MXN
              </span>
            </p>
          </div>
          {pending ? (
            <span className="flex items-center gap-[6px] rounded-xl bg-[#fef3c7] px-3 py-1">
              <span className="size-2 rounded-xl bg-[#d97706]" />
              <span className="whitespace-pre text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-[#78350f]">
                {payment.statusLabel}
              </span>
            </span>
          ) : (
            <span className="flex items-center gap-[6px] rounded-xl bg-[#d1fae5] px-3 py-1">
              <ShieldCheck className="size-[11.667px] text-[#064e3b]" strokeWidth={2} aria-hidden />
              <span className="whitespace-nowrap text-[11px] font-bold leading-[14px] tracking-[0.22px] text-[#064e3b]">
                {payment.statusLabel}
              </span>
            </span>
          )}
        </div>
      </div>

      {/* Progreso 50 / 50 */}
      <div className="flex w-full flex-col gap-[6px]">
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-1">
            {pending && <CircleCheck className="size-[11.667px] text-[#065f46]" strokeWidth={2} aria-hidden />}
            <span className="whitespace-nowrap text-[11px] font-bold leading-[14px] tracking-[0.22px] text-[#065f46]">
              {payment.advanceLabel}
            </span>
          </div>
          <div className="flex items-center gap-1">
            {pending && <Clock className="size-[11.667px] text-brand-accent" strokeWidth={2} aria-hidden />}
            <span
              className={`whitespace-pre text-[11px] font-bold leading-[14px] tracking-[0.22px] ${
                pending ? "text-brand-accent" : "text-[#065f46]"
              }`}
            >
              {payment.balanceLabel}
            </span>
          </div>
        </div>
        {pending ? (
          <div className="flex h-3 w-full items-start overflow-clip rounded-xl bg-surface-high">
            <div className="h-full min-w-px flex-1 bg-[#059669]" />
            <div className="h-full min-w-px flex-1 bg-brand opacity-75" />
          </div>
        ) : (
          <div className="h-3 w-full rounded-xl bg-[#059669]" />
        )}
      </div>

      {/* Pasos */}
      <div className="flex w-full items-start justify-center gap-4 pt-1">
        <div
          className={`flex min-w-px flex-1 flex-col items-start gap-1 rounded-lg p-4 ${
            pending ? "bg-surface-low" : "bg-[rgba(236,253,245,0.5)]"
          }`}
        >
          <div className="flex w-full items-center justify-between">
            <p
              className={`whitespace-nowrap text-[11px] font-bold uppercase leading-[14px] tracking-[0.55px] ${
                pending ? "text-ink-muted" : "w-full text-[#064e3b]"
              }`}
            >
              {pending ? "PASO 1: ANTICIPO DE PRODUCCIÓN" : "ANTICIPO PRODUCCIÓN"}
            </p>
            {pending && (
              <span className="flex items-center gap-1 rounded-xl bg-[#d1fae5] px-2 py-[2px]">
                <span className="size-[6px] rounded-xl bg-[#059669]" />
                <span className="whitespace-nowrap text-[11px] font-bold leading-[14px] tracking-[0.22px] text-[#065f46]">
                  Conciliado
                </span>
              </span>
            )}
          </div>
          <div className="flex w-full items-baseline justify-between pt-1">
            <Amount value={payment.advance.amount} color="#231917" />
            {payment.advance.method && (
              <span className="whitespace-nowrap text-[12px] font-normal leading-[16px] text-ink-muted">
                {payment.advance.method}
              </span>
            )}
          </div>
          <p
            className={`w-full whitespace-pre text-[12px] font-normal leading-[16px] ${
              pending ? "text-ink-muted" : "text-[#065f46]"
            }`}
          >
            {payment.advance.registeredAt}
          </p>
        </div>

        <div
          className={`flex min-w-px flex-1 flex-col items-start gap-1 rounded-lg p-4 ${
            pending ? "bg-[rgba(247,228,224,0.6)]" : "bg-[rgba(236,253,245,0.5)]"
          }`}
        >
          <div className="flex w-full items-center justify-between">
            <p
              className={`whitespace-nowrap text-[11px] font-bold uppercase leading-[14px] tracking-[0.55px] ${
                pending ? "text-ink-muted" : "w-full text-[#064e3b]"
              }`}
            >
              {pending ? "PASO 2: LIQUIDACIÓN CONTRA ENTREGA" : "LIQUIDACIÓN de la entrega"}
            </p>
            {pending && (
              <span className="flex items-center gap-1 rounded-xl bg-[#fef3c7] px-2 py-[2px]">
                <span className="size-[6px] rounded-xl bg-[#d97706]" />
                <span className="whitespace-nowrap text-[11px] font-bold leading-[14px] tracking-[0.22px] text-[#78350f]">
                  Pendiente de Cobro
                </span>
              </span>
            )}
          </div>
          <div className="flex w-full flex-col pt-1">
            <Amount value={payment.settlement.amount} color={pending ? "#903f00" : "#231917"} />
          </div>
          {pending ? (
            <div className="h-[16px] w-full" />
          ) : (
            <p className="w-full whitespace-pre text-[12px] font-medium leading-[16px] text-[#065f46]">
              {payment.settlement.note}
            </p>
          )}
        </div>
      </div>

      {/* Acción */}
      {pending ? (
        <div className="flex w-full flex-wrap items-center justify-between gap-y-2 pt-1">
          <Link
            href={"/cobranza/liquidacion" as Route}
            className="flex items-center justify-center rounded-lg bg-brand px-4 py-2 text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]"
          >
            Registrar Liquidación Final
          </Link>
        </div>
      ) : (
        <div className="h-[36px] w-full" />
      )}
    </article>
  );
}
