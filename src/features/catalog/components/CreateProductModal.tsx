"use client";

import { Spinner } from "@heroui/react";
import { CircleCheck, Croissant, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Route } from "next";
import { useEffect, useState, useTransition } from "react";
import { ModalBackdrop } from "@/shared/components/ModalBackdrop";
import { CREATE_PRODUCT_FORM_ID, ProductForm } from "./create-product/ProductForm";

export function CreateProductModal() {
  const router = useRouter();

  const [formKey, setFormKey] = useState(0);
  const resetForm = () => setFormKey((key) => key + 1);
  const [isPending, startTransition] = useTransition();
  const [saving, setSaving] = useState(false);
  const busy = isPending || saving;

  useEffect(() => () => setFormKey((key) => key + 1), []);

  function handleCreated() {
    resetForm();
    startTransition(() => router.push("/catalogo" as Route));
  }

  return (
    <ModalBackdrop className="bg-[rgba(31,22,20,0.48)] p-4 backdrop-blur-[3px]">
      <div className="animate-modal-card motion-reduce:animate-none flex max-h-[942px] min-w-px max-w-[768px] flex-1 flex-col items-start overflow-clip rounded-2xl bg-white shadow-[0px_20px_50px_0px_rgba(41,21,14,0.18)]">

        <div className="flex w-full shrink-0 items-start justify-between bg-[rgba(255,240,237,0.7)] px-4 sm:px-6 pb-4 pt-6">
          <div className="flex items-start gap-4">
            <div className="flex size-[48px] shrink-0 items-center justify-center rounded-2xl bg-[#fed7cb] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
              <Croissant className="size-[21px] text-brand" strokeWidth={2} aria-hidden />
            </div>
            <div className="flex flex-col items-start">
              <div className="flex w-full items-center gap-1 pb-1">
                <span className="rounded-xl bg-[#ffdbca] px-2 py-[2px] text-[11px] font-bold leading-[14px] tracking-[0.275px] text-[#331200]">
                  NUEVO PRODUCTO
                </span>
                <span className="h-[14px] w-[79px]" />
              </div>
              <h2 className="whitespace-nowrap text-[24px] font-bold leading-[32px] tracking-[-0.6px] text-ink">
                Nuevo Producto de Mayoreo
              </h2>
            </div>
          </div>
          <Link
            href={"/catalogo" as Route}
            aria-label="Cerrar"
            onClick={resetForm}
            className="flex flex-col items-center justify-center rounded-lg px-2 pb-[10px] pt-2"
          >
            <X className="size-[14px] text-ink" strokeWidth={2} aria-hidden />
          </Link>
        </div>

          <ProductForm key={formKey} onSaved={handleCreated} onPendingChange={setSaving} />

        <div className="flex w-full shrink-0 flex-wrap items-center justify-between gap-2 bg-[rgba(255,240,237,0.9)] px-4 py-4 sm:px-6 shadow-[0px_-2px_10px_0px_rgba(0,0,0,0.03)] backdrop-blur-[2px]">
          <div className="h-[14px] w-0" />
          <div className="flex items-center gap-2">
            <Link
              href={"/catalogo" as Route}
              onClick={resetForm}
              className="flex items-center justify-center rounded-lg px-4 py-[10px] text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink-muted"
            >
              Cancelar
            </Link>
            <button
              type="submit"
            disabled={busy}
            aria-busy={busy}
              form={CREATE_PRODUCT_FORM_ID}
              className="text-white disabled:opacity-90 relative flex items-center gap-2 rounded-lg bg-brand-accent px-6 py-[10px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] transition-transform active:scale-[0.97]"
            >
              {busy ? <Spinner size="sm" color="current" /> : <CircleCheck className="size-[16.667px] text-white" strokeWidth={1.75} aria-hidden />}
              <span className="whitespace-nowrap text-center text-[12px] font-bold leading-[16px] tracking-[0.12px] text-white">
                {saving ? "Guardando…" : "Crear Producto"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </ModalBackdrop>
  );
}