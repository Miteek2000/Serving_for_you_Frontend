"use client";

import { Spinner } from "@heroui/react";
import { CircleCheck, Store, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Route } from "next";
import { useEffect, useState, useTransition } from "react";
import { ModalBackdrop } from "@/shared/components/ModalBackdrop";
import { MANUAL_ORDER_FORM_ID, ManualOrderForm } from "./ManualOrderForm";

export function ManualOrderModal() {
  const router = useRouter();

  const [formKey, setFormKey] = useState(0);
  const resetForm = () => setFormKey((key) => key + 1);
  const [isTransitioning, startTransition] = useTransition();
  const [saving, setSaving] = useState(false);
  const isPending = isTransitioning || saving;

  useEffect(() => () => setFormKey((key) => key + 1), []);

  function handleSaved() {
    resetForm();
    startTransition(() => router.push("/pedidos" as Route));
  }

  return (
    <ModalBackdrop className="bg-[rgba(57,46,44,0.6)] p-4 backdrop-blur-[12px]">
      <div className="animate-modal-card motion-reduce:animate-none flex max-h-[92vh] min-w-px max-w-[672px] flex-1 flex-col items-start overflow-clip rounded-2xl bg-white shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]">
        <div className="flex w-full shrink-0 items-start justify-between bg-[rgba(255,240,237,0.7)] px-4 pb-4 pt-5 sm:px-8 sm:pb-6 sm:pt-8">
          <div className="flex items-center gap-4">
            <div className="flex size-[48px] shrink-0 items-center justify-center rounded-lg bg-[#ffdbca] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
              <Store className="size-[18px] text-brand" strokeWidth={2} aria-hidden />
            </div>
            <div className="flex flex-col">
              <h2 className="text-[20px] sm:text-[24px] font-bold leading-[32px] tracking-[-0.6px] text-ink">
                Generar Orden Manual
              </h2>
              <p className="text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink-muted">
                Pedido a nombre de un cliente registrado
              </p>
            </div>
          </div>
          <Link
            href={"/pedidos" as Route}
            aria-label="Cerrar"
            onClick={resetForm}
            className="flex size-[32px] items-center justify-center rounded-xl bg-surface-high"
          >
            <X className="size-[12px] text-ink" strokeWidth={2} aria-hidden />
          </Link>
        </div>

        <ManualOrderForm key={formKey} onSaved={handleSaved} onPendingChange={setSaving} />

        <div className="flex w-full shrink-0 items-center justify-end gap-2 px-4 pb-5 sm:px-8 sm:pb-8">
          <Link
            href={"/pedidos" as Route}
            onClick={resetForm}
            className="flex items-center justify-center rounded-lg bg-surface-high px-6 py-[10px] text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink transition-transform active:scale-[0.97]"
          >
            Descartar
          </Link>
          <button
            type="submit"
            disabled={isPending}
            aria-busy={isPending}
            form={MANUAL_ORDER_FORM_ID}
            className="text-white disabled:opacity-90 flex items-center gap-1 rounded-lg bg-brand px-8 py-[10px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] transition-transform active:scale-[0.97]"
          >
            {isPending ? <Spinner size="sm" color="current" /> : <CircleCheck className="size-[15px] text-white" strokeWidth={1.75} aria-hidden />}
            <span className="whitespace-nowrap text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-white">
              Crear Orden
            </span>
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
}
