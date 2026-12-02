"use client";

import { useState } from "react";
import { Check, Copy, Factory, MapPin } from "lucide-react";
import { badgeOf } from "@/features/client-portal";
import type { ClientOrder } from "@/features/client-portal";
import { AccountSummary } from "./AccountSummary";
import { OrderLines } from "./OrderLines";
import { OrderNotices } from "./OrderNotices";
import { ShippingSteps } from "./ShippingSteps";

type ClientOrderCardProps = {
  order: ClientOrder;
  onUploadProof: (order: ClientOrder) => void;
  onCancel: (order: ClientOrder) => void;
};

const ACCENT: Record<ClientOrder["stage"], string> = {
  PENDIENTE: "bg-[#d9a441]",
  POR_VALIDAR: "bg-[#d9a441]",
  EN_PROCESO: "bg-brand-accent",
  EN_ENVIO: "bg-gradient-to-r from-[#903f00] via-[#b45309] to-[#004cca]",
  ENTREGADO: "bg-[#1f9d6b]",
  CANCELADO: "bg-[#ba1a1a]",
};

export function ClientOrderCard({ order, onUploadProof, onCancel }: ClientOrderCardProps) {
  const [copied, setCopied] = useState(false);
  const badge = badgeOf(order.stage);
  const confirmed = order.stage === "EN_ENVIO" || order.stage === "ENTREGADO";
  const accent = ACCENT[order.stage];

  const copyFolio = async () => {
    try {
      await navigator.clipboard.writeText(order.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="relative flex flex-col gap-6 overflow-clip rounded-3xl border border-[rgba(144,63,0,0.12)] bg-white p-4 sm:gap-8 sm:p-8 shadow-[0px_6px_20px_-8px_rgba(144,63,0,0.12),0px_1px_3px_0px_rgba(35,25,23,0.05)] transition-shadow hover:shadow-[0px_8px_24px_-8px_rgba(144,63,0,0.16),0px_1px_3px_0px_rgba(35,25,23,0.06)]">
      <div className={`absolute inset-x-0 top-0 h-[6px] ${accent}`} />

      <header className="-mx-4 -mt-4 flex flex-col items-start justify-between gap-4 rounded-t-3xl border-b border-[rgba(144,63,0,0.1)] bg-surface-high px-4 pb-5 pt-6 sm:-mx-8 sm:-mt-8 sm:flex-row sm:items-center sm:px-8 sm:pb-6 sm:pt-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <div className="flex flex-col">
            <p className="text-[11px] font-semibold uppercase leading-[14px] tracking-[0.55px] text-ink-muted">
              ORDEN MAYORISTA
            </p>
            <div className="flex items-center gap-1">
              <p className="break-all text-[20px] font-bold leading-8 tracking-[-0.6px] text-ink sm:text-[24px]">{order.id}</p>
              <button
                type="button"
                aria-label={`Copiar folio ${order.id}`}
                onClick={copyFolio}
                className="rounded-[4px] p-1 text-ink-muted transition-colors hover:bg-surface-high"
              >
                {copied ? (
                  <Check className="size-[14px]" strokeWidth={2} aria-hidden />
                ) : (
                  <Copy className="size-[14px]" strokeWidth={1.75} aria-hidden />
                )}
              </button>
            </div>
          </div>
          <span className="hidden h-8 w-px bg-[rgba(221,193,179,0.4)] sm:block" />
          <div className="flex flex-col">
            <p className="text-[11px] font-semibold uppercase leading-[14px] tracking-[0.22px] text-ink-muted">
              PROVEEDOR FABRICANTE
            </p>
            <p className="flex items-center gap-1 text-[16px] font-semibold leading-6 tracking-[-0.08px] text-ink">
              <Factory className="size-[14px] text-brand" strokeWidth={1.75} aria-hidden />
              {order.distributorName}
            </p>
          </div>
        </div>
        <span
          className={`rounded-xl px-4 py-2 text-[12px] font-bold uppercase leading-4 tracking-[0.3px] shadow-[0px_1px_1px_rgba(0,0,0,0.05)] ${badge.className}`}
        >
          {badge.label}
        </span>
      </header>

      {order.stage !== "CANCELADO" && <ShippingSteps order={order} />}

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
        <div className="flex flex-col gap-6">
          <h3 className="text-[16px] font-semibold leading-6 tracking-[-0.08px] text-ink">Detalle del pedido</h3>
          <OrderLines lines={order.lines} />

          <div className="flex items-start gap-2 rounded-2xl bg-surface-high p-4">
            <MapPin className="mt-[2px] size-4 shrink-0 text-brand" strokeWidth={1.75} aria-hidden />
            <div className="flex flex-col">
              <p className="text-[12px] font-bold leading-4 tracking-[0.12px] text-ink">
                {confirmed ? "Punto de Entrega Confirmado" : "Destino Seleccionado"}
              </p>
              <p className="text-[14px] leading-5 text-ink-muted">{order.address}</p>
            </div>
          </div>

          <OrderNotices order={order} onUploadProof={() => onUploadProof(order)} onCancel={() => onCancel(order)} />
        </div>

        <AccountSummary order={order} />
      </div>
    </article>
  );
}
