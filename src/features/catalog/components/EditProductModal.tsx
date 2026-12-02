"use client";

import { Spinner } from "@heroui/react";
import { BookOpen, Save, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Route } from "next";
import { useEffect, useState, useTransition } from "react";
import { ModalBackdrop } from "@/shared/components/ModalBackdrop";
import { useCatalog } from "../context/catalog-store";
import { useProductActions } from "../hooks/useProductActions";
import type { Product } from "../types";
import { ProductBatches } from "./ProductBatches";
import { EDIT_PRODUCT_FORM_ID, ProductForm } from "./create-product/ProductForm";

const BACK_TO_CATALOG = "/catalogo" as Route;


function ProductNotFound() {
  return (
      <ModalBackdrop className="bg-[rgba(57,46,44,0.4)] p-3 sm:p-6 backdrop-blur-[2px]">
        <div className="animate-modal-card motion-reduce:animate-none flex max-w-[420px] flex-1 flex-col items-center gap-4 rounded-lg bg-white p-8 text-center shadow-[0px_20px_50px_0px_rgba(41,21,14,0.18)]">
          <h2 className="text-[20px] font-semibold leading-[28px] text-ink">No encontramos este producto</h2>
          <p className="text-[14px] leading-[20px] text-ink-muted">
            Puede que se haya eliminado o que la página se recargó.
          </p>
          <Link
            href={BACK_TO_CATALOG}
            className="rounded-lg bg-brand-accent px-6 py-[10px] text-[12px] font-semibold text-white"
          >
            Volver al catálogo
          </Link>
        </div>
      </ModalBackdrop>
    );
}

export function EditProductModal({ productId }: { productId: string }) {
  const { getProduct, loading } = useCatalog();
  const product = getProduct(productId);

  if (loading) {
    return (
      <ModalBackdrop className="bg-[rgba(57,46,44,0.4)] p-3 sm:p-6 backdrop-blur-[2px]">
        <div role="status" className="flex flex-1 items-center justify-center gap-3 text-[14px] text-white">
          <Spinner size="sm" color="current" />
          Cargando producto…
        </div>
      </ModalBackdrop>
    );
  }
  if (!product) return <ProductNotFound />;
  return <EditProductDialog product={product} />;
}

function EditProductDialog({ product }: { product: Product }) {
  const router = useRouter();
  const [formKey, setFormKey] = useState(0);
  const resetForm = () => setFormKey((key) => key + 1);
  const [isPending, startTransition] = useTransition();
  const [saving, setSaving] = useState(false);
  const busy = isPending || saving;
  const actions = useProductActions(product, () => startTransition(() => router.push(BACK_TO_CATALOG)));
  useEffect(() => () => setFormKey((key) => key + 1), []);

  function handleSaved() {
    resetForm();
    startTransition(() => router.push(BACK_TO_CATALOG));
  }


  return (
    <ModalBackdrop className="bg-[rgba(57,46,44,0.4)] p-3 sm:p-6 backdrop-blur-[2px]">
      <div className="animate-modal-card motion-reduce:animate-none flex max-h-[942px] min-w-px max-w-[768px] flex-1 flex-col items-start overflow-clip rounded-lg bg-white shadow-[0px_20px_50px_0px_rgba(41,21,14,0.18)]">

        <div className="flex w-full shrink-0 items-center justify-between bg-surface-low px-6 py-4">
          <div className="flex items-center gap-2">
            <BookOpen className="h-[13.333px] w-[18.333px] text-brand" strokeWidth={2} aria-hidden />
            <h2 className="whitespace-nowrap text-[20px] font-semibold leading-[28px] tracking-[-0.2px] text-ink">
              Editar Producto
            </h2>
          </div>
          <Link
            href={BACK_TO_CATALOG}
            aria-label="Cerrar"
            onClick={resetForm}
            className="flex size-[36px] items-center justify-center rounded-lg"
          >
            <X className="size-[14px] text-ink" strokeWidth={2} aria-hidden />
          </Link>
        </div>

        <ProductForm key={formKey} product={product} onSaved={handleSaved} onPendingChange={setSaving} />

        <div className="max-h-[40vh] w-full overflow-y-auto">
          <ProductBatches productId={product.id} />
        </div>

        {actions.error && (
          <p role="alert" className="w-full bg-surface-low px-6 pb-2 text-[12px] font-semibold text-[#ba1a1a]">
            {actions.error}
          </p>
        )}
        <div className="flex w-full shrink-0 flex-wrap items-center justify-between gap-2 bg-surface-low px-4 py-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={BACK_TO_CATALOG}
              onClick={resetForm}
              className="flex items-center justify-center rounded-lg bg-surface-high px-6 py-[10px] text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink"
            >
              Cancelar
            </Link>
            <button
              type="button"
              onClick={actions.toggleActive}
              disabled={actions.busy !== null || busy}
              className="flex items-center gap-1 rounded-lg px-4 py-[10px] text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink-muted transition-colors hover:bg-surface-high disabled:opacity-60"
            >
              {actions.busy === "toggle" && <Spinner size="sm" color="current" />}
              {product.active ? "Desactivar" : "Reactivar"}
            </button>
            <button
              type="button"
              onClick={actions.remove}
              onBlur={actions.cancelConfirm}
              disabled={actions.busy !== null || busy}
              className="flex items-center gap-1 rounded-lg px-4 py-[10px] text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-[#ba1a1a] transition-colors hover:bg-[#ffdad6]/60 disabled:opacity-60"
            >
              {actions.busy === "delete" && <Spinner size="sm" color="current" />}
              {actions.confirming ? "¿Seguro? Eliminar" : "Eliminar"}
            </button>
          </div>
          <button
            type="submit"
            disabled={busy}
            aria-busy={busy}
            form={EDIT_PRODUCT_FORM_ID}
            className="text-white disabled:opacity-90 relative flex items-center justify-center gap-1 rounded-lg bg-brand-accent px-6 py-[10px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] transition-transform active:scale-[0.97]"
          >
            {busy ? <Spinner size="sm" color="current" /> : <Save className="size-[13.5px] text-white" strokeWidth={2} aria-hidden />}
            <span className="whitespace-pre text-center text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-white">
              {saving ? "Guardando…" : "Guardar "}
            </span>
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
}
