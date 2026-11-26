"use client";

import { Spinner } from "@heroui/react";
import { BookOpen, Save, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Route } from "next";
import { useEffect, useState, useTransition } from "react";
import { ModalBackdrop } from "@/shared/components/ModalBackdrop";
import { useCatalog } from "../context/CatalogProvider";
import { EDIT_PRODUCT_FORM_ID, ProductForm } from "./create-product/ProductForm";

const BACK_TO_CATALOG = "/catalogo" as Route;


export function EditProductModal({ productId }: { productId: string }) {
  const router = useRouter();
  const { getProduct } = useCatalog();
  const product = getProduct(productId);


  const [formKey, setFormKey] = useState(0);
  const resetForm = () => setFormKey((key) => key + 1);
  const [isPending, startTransition] = useTransition();
  useEffect(() => () => setFormKey((key) => key + 1), []);

  function handleSaved() {
    resetForm();
    startTransition(() => router.push(BACK_TO_CATALOG));
  }


  if (!product) {
    return (
      <ModalBackdrop className="bg-[rgba(57,46,44,0.4)] p-6 backdrop-blur-[2px]">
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

  return (
    <ModalBackdrop className="bg-[rgba(57,46,44,0.4)] p-6 backdrop-blur-[2px]">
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


          <ProductForm key={formKey} product={product} onSaved={handleSaved} />


        <div className="flex w-full shrink-0 items-center justify-between bg-surface-low px-6 py-4">
          <Link
            href={BACK_TO_CATALOG}
            onClick={resetForm}
            className="flex items-center justify-center rounded-lg bg-surface-high px-6 py-[10px] text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink"
          >
            Cancelar
          </Link>
          <button
            type="submit"
            disabled={isPending}
            aria-busy={isPending}
            form={EDIT_PRODUCT_FORM_ID}
            className="text-white disabled:opacity-90 relative flex items-center justify-center gap-1 rounded-lg bg-brand-accent px-8 py-[10px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] transition-transform active:scale-[0.97]"
          >
            {isPending ? <Spinner size="sm" color="current" /> : <Save className="size-[13.5px] text-white" strokeWidth={2} aria-hidden />}
            <span className="whitespace-pre text-center text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-white">
              {"Guardar "}
            </span>
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
}