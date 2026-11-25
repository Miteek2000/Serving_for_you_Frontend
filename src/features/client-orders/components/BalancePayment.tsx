"use client";

import { Banknote, Landmark } from "lucide-react";
import { useState } from "react";
import { formatClabe, usePayoutAccount } from "@/features/payout";
import type { ClientOrder } from "@/features/client-portal";

/** Formas de pagar el saldo al recibir: efectivo o transferencia a la cuenta del distribuidor. */
export function BalancePayment({ order }: { order: ClientOrder }) {
  const account = usePayoutAccount(order.distributorId);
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
    <div className="flex flex-col gap-3 rounded-lg bg-white p-4">
      <p className="text-[11px] font-semibold uppercase leading-[14px] tracking-[0.22px] text-ink-muted">
        Cómo pagar el saldo al recibir
      </p>
      <div className="flex items-start gap-2">
        <Banknote className="mt-[1px] size-4 shrink-0 text-brand" strokeWidth={1.75} aria-hidden />
        <p className="text-[12px] leading-4 text-ink-muted">
          <span className="font-bold text-ink">Efectivo:</span> entrégalo al repartidor al recibir tu pedido.
        </p>
      </div>
      <div className="flex items-start gap-2">
        <Landmark className="mt-[1px] size-4 shrink-0 text-brand" strokeWidth={1.75} aria-hidden />
        <div className="flex min-w-px flex-1 flex-col gap-1">
          <p className="text-[12px] leading-4 text-ink-muted">
            <span className="font-bold text-ink">Transferencia:</span> a la misma cuenta del anticipo, con el folio como concepto.
          </p>
          {account ? (
            <div className="flex items-center justify-between gap-2 rounded-lg bg-surface-low px-3 py-2">
              <div className="flex flex-col">
                <p className="text-[13px] font-bold leading-5 tracking-[0.4px] text-brand">{formatClabe(account.clabe)}</p>
                <p className="text-[11px] leading-[14px] text-ink-muted">{`${account.bank} · Concepto: ${order.id}`}</p>
              </div>
              <button
                type="button"
                onClick={copyClabe}
                className="shrink-0 rounded-lg bg-white px-3 py-1 text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink shadow-[0px_1px_1px_rgba(0,0,0,0.05)] transition-transform active:scale-[0.97]"
              >
                {copied ? "Copiada" : "Copiar CLABE"}
              </button>
            </div>
          ) : null}
          <p className="text-[11px] leading-[14px] text-ink-muted">
            El distribuidor registra tu pago y el comprobante al confirmar la entrega.
          </p>
        </div>
      </div>
    </div>
  );
}
