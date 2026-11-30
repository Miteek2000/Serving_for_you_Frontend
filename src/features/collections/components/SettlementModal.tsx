"use client";

import { Button } from "@heroui/react";
import { FormAlert } from "@/shared/components/FormAlert";
import { ModalBackdrop } from "@/shared/components/ModalBackdrop";
import { useSettlementForm } from "../hooks/useSettlementForm";
import { balanceOf, advanceOf } from "../services/collection.rules";
import { formatMoney } from "../services/collection.format";
import { MethodCards } from "./MethodCards";
import { ProofPicker } from "./ProofPicker";

type Props = { orderId: string; onClose: () => void };

export function SettlementModal({ orderId, onClose }: Props) {
  const form = useSettlementForm(orderId, onClose);
  const { order } = form;

  if (!order) return null;

  return (
    <ModalBackdrop className="bg-[rgba(35,25,23,0.5)] p-4 backdrop-blur-[4px]">
      <form
        noValidate
        onSubmit={form.submit}
        className="animate-modal-card max-h-[92vh] w-full max-w-[560px] overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        <div className="h-1.5 bg-gradient-to-r from-[#065f46] to-[#34d399]" />

        <div className="flex flex-col gap-5 p-6">
          <header className="flex flex-col gap-2">
            <span className="w-fit rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#065f46]">
              Paso 2 de 2 • Liquidación Contra Entrega
            </span>
            <h2 className="text-2xl font-bold text-slate-900">
              Registrar Liquidación Final
            </h2>
          </header>

          <section className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="min-w-0">
              <p className="truncate text-base font-semibold text-slate-900">
                {order.storeName}
              </p>
              <p className="truncate text-sm text-slate-500">
                {order.branch} · {order.folio}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Anticipo previo: {formatMoney(advanceOf(order)?.amount ?? 0)}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-[11px] font-semibold uppercase leading-[14px] tracking-wide text-slate-500">
                Saldo exigible al entregar
              </p>
              <p className="text-3xl font-bold text-[#065f46]">
                {formatMoney(balanceOf(order))}
              </p>
            </div>
          </section>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-slate-700">
              Monto a liquidar
            </label>
            <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-100 px-3 py-2.5">
              <span className="text-base font-semibold text-slate-900">
                {formatMoney(balanceOf(order))}
              </span>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-[#065f46]">
                Liquidación total del saldo
              </span>
            </div>
          </div>

          <MethodCards
            value={form.values.metodo}
            onChange={form.setMetodo}
            error={form.errors.metodo}
          />

          {form.values.metodo === "TRANSFERENCIA" && (
            <ProofPicker
              file={form.values.comprobante}
              onChange={form.setComprobante}
              error={form.errors.comprobante}
            />
          )}

          <FormAlert message={form.formError} />

          <p className="rounded-lg bg-slate-50 p-3 text-xs leading-5 text-slate-500">
            Esta acción queda registrada en la bitácora de auditoría y marca el
            pedido como pagado por completo.
          </p>
        </div>

        <footer className="flex items-center justify-end gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-200"
          >
            Cancelar
          </button>
          <Button
            type="submit"
            isDisabled={form.pending}
            className="bg-[#065f46] px-5 font-semibold text-white"
          >
            {form.pending ? "Guardando…" : "Completar"}
          </Button>
        </footer>
      </form>
    </ModalBackdrop>
  );
}