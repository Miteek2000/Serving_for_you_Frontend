"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Button } from "@heroui/react";
import { FormAlert } from "@/shared/components/FormAlert";
import { ModalBackdrop } from "@/shared/components/ModalBackdrop";
import { useCollections } from "../context/CollectionsProvider";
import { formatMoney } from "../services/collection.format";
import { ProofPicker } from "./ProofPicker";

type Props = { orderId: string; onClose: () => void };

export function RefundModal({ orderId, onClose }: Props) {
  const { orders, refund } = useCollections();
  const order = orders.find((item) => item.id === orderId);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string>();
  const [pending, setPending] = useState(false);
  const [formError, setFormError] = useState<string>();

  if (!order) return null;

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (pending || !order) return;
    if (!file) {
      setError("Adjunta el comprobante del reembolso");
      return;
    }
    setPending(true);
    setFormError(undefined);
    const message = await refund(order.id, file);
    setPending(false);
    if (message) {
      setFormError(message);
      return;
    }
    onClose();
  }

  return (
    <ModalBackdrop className="bg-[rgba(35,25,23,0.5)] p-4 backdrop-blur-[4px]">
      <form
        noValidate
        onSubmit={submit}
        className="animate-modal-card max-h-[92vh] w-full max-w-[560px] overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        <div className="h-1.5 bg-gradient-to-r from-[#903f00] to-[#f59e0b]" />
        <div className="flex flex-col gap-5 p-6">
          <header className="flex flex-col gap-2">
            <span className="w-fit rounded-full bg-amber-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#78350f]">
              Pedido cancelado • Reembolso de lo cobrado
            </span>
            <h2 className="text-2xl font-bold text-slate-900">Registrar Reembolso</h2>
          </header>

          <section className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="min-w-0">
              <p className="truncate text-base font-semibold text-slate-900">{order.storeName}</p>
              <p className="truncate text-sm text-slate-500">
                {order.branch} · {order.folio}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-[11px] font-semibold uppercase leading-[14px] tracking-wide text-slate-500">
                Monto a reembolsar
              </p>
              <p className="text-3xl font-bold text-[#903f00]">{formatMoney(order.refundAmount)}</p>
            </div>
          </section>

          <ProofPicker
            file={file}
            onChange={(next) => {
              setFile(next);
              setError(undefined);
            }}
            error={error}
          />
          <FormAlert message={formError} />
        </div>

        <footer className="flex items-center justify-end gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-200"
          >
            Cancelar
          </button>
          <Button type="submit" isDisabled={pending} className="bg-brand px-5 font-semibold text-white">
            {pending ? "Guardando…" : "Registrar reembolso"}
          </Button>
        </footer>
      </form>
    </ModalBackdrop>
  );
}
