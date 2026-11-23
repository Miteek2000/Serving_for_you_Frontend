import { BookOpen, ChevronDown, FileImage, Save, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { ModalBackdrop } from "@/shared/components/ModalBackdrop";

const LABEL = "w-full text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink";
const FIELD =
  "h-[40px] w-full rounded-lg bg-surface-low text-[14px] text-ink shadow-[inset_0px_2px_4px_0px_rgba(0,0,0,0.05)] outline-none";

/** Modal "Editar producto" (Editar Ficha de Producto / Receta Maestra) */
export function EditProductModal() {
  return (
    <ModalBackdrop className="bg-[rgba(57,46,44,0.4)] p-6 backdrop-blur-[2px]">
      <div className="flex max-h-[942px] min-w-px max-w-[768px] flex-1 flex-col items-start overflow-clip rounded-lg bg-white shadow-[0px_20px_50px_0px_rgba(41,21,14,0.18)]">
        {/* Cabecera */}
        <div className="flex w-full shrink-0 items-center justify-between bg-surface-low px-6 py-4">
          <div className="flex items-center gap-2">
            <BookOpen className="h-[13.333px] w-[18.333px] text-brand" strokeWidth={2} aria-hidden />
            <h2 className="whitespace-nowrap text-[20px] font-semibold leading-[28px] tracking-[-0.2px] text-ink">
              Editar Producto
            </h2>
          </div>
          <Link
            href={"/catalogo" as Route}
            aria-label="Cerrar"
            className="flex size-[36px] items-center justify-center rounded-lg"
          >
            <X className="size-[14px] text-ink" strokeWidth={2} aria-hidden />
          </Link>
        </div>

        {/* Cuerpo */}
        <form className="flex w-full flex-col items-start gap-6 overflow-auto p-6">
          <div className="flex w-full items-center justify-between rounded-lg bg-surface-low p-4">
            <div className="flex items-center gap-4">
              <div className="relative size-[80px] shrink-0 overflow-clip rounded-lg bg-[#f7e4e0] shadow-[0px_0px_0px_1px_rgba(221,193,179,0.5)]">
                <Image
                  src="/images/catalog/edit-croissant.png"
                  alt="Croissant Mantequilla Especial"
                  fill
                  sizes="80px"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_2px_4px_0px_rgba(0,0,0,0.05)]" />
              </div>
              <div className="flex w-[139.8px] flex-col items-start justify-center">
                <div className="flex w-full items-center gap-2 pt-2">
                  <button
                    type="button"
                    className="flex shrink-0 items-center gap-1 rounded-[4px] border border-solid border-[rgba(221,193,179,0.3)] bg-white px-[11px] py-[5px] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]"
                  >
                    <FileImage className="h-[11.667px] w-[9.333px] text-brand" strokeWidth={2} aria-hidden />
                    <span className="whitespace-nowrap text-center text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-brand">
                      Actualizar foto
                    </span>
                  </button>
                  <span className="w-[109.84px] shrink-0 whitespace-nowrap text-[11px] font-normal leading-[16.5px] text-ink-muted">
                    JPG, PNG (máx. 5 MB)
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div
            className="grid h-[348px] w-full grid-cols-2 gap-x-6 gap-y-4"
            style={{ gridTemplateRows: "62px 62px 64px 112.5px 92px" }}
          >
            <div className="flex flex-col items-start gap-[6px] self-start">
              <label htmlFor="nombre" className={LABEL}>
                Nombre Comercial
              </label>
              <input id="nombre" name="nombre" defaultValue="Croissant Mantequilla Especial" className={`${FIELD} px-4 py-[11px]`} />
            </div>
            <div className="flex flex-col items-start gap-[6px] self-start">
              <p className={LABEL}>Categoría</p>
              <div className="relative w-full">
                <div className={`${FIELD} flex items-center pl-4 pr-10`}>
                  <span className="text-[14px] leading-[20px]">Viennoiserie &amp; Hojaldres</span>
                </div>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-[6.167px] w-[10px] -translate-y-1/2 text-ink" strokeWidth={2.5} aria-hidden />
              </div>
            </div>
            <div className="flex flex-col items-start gap-[6px] self-start">
              <p className={LABEL}>Unidad de Medida de Despacho</p>
              <div className="relative w-full">
                <div className={`${FIELD} flex items-center pl-4 pr-10`}>
                  <span className="text-[14px] leading-[20px]">PZ (Pieza individual)</span>
                </div>
                <ChevronDown className="pointer-events-none absolute right-[13px] top-1/2 h-[6.167px] w-[10px] -translate-y-1/2 text-ink" strokeWidth={2.5} aria-hidden />
              </div>
            </div>
            <div className="flex flex-col items-start gap-[6px] self-start">
              <label htmlFor="gramaje" className={LABEL}>
                Tamaño / Gramaje por Unidad
              </label>
              <input id="gramaje" name="gramaje" defaultValue="Grande (110 - 140g)" className={`${FIELD} px-4 py-[11px]`} />
            </div>
            <div className="col-span-2 flex flex-col items-start gap-[6px] self-start pb-[2px]">
              <div className="flex w-full items-center justify-between">
                <label htmlFor="precio" className="whitespace-nowrap text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink">
                  Precio Base Mayoreo (MXN)
                </label>
                <span className="whitespace-nowrap text-[11px] font-bold leading-[14px] tracking-[0.22px] text-brand">
                  Por Pieza
                </span>
              </div>
              <div className="relative w-full">
                <span className="pointer-events-none absolute left-[14px] top-1/2 -translate-y-1/2 text-[14px] font-semibold leading-[20px] text-ink-muted">
                  $
                </span>
                <input
                  id="precio"
                  name="precio"
                  defaultValue="28.00"
                  className={`${FIELD} py-[11px] pl-8 pr-4 font-semibold`}
                />
              </div>
            </div>
            <div className="col-span-2 flex flex-col items-start gap-[6px] self-start">
              <label htmlFor="descripcion" className="whitespace-nowrap text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink">
                Descripción Técnica &amp; Guía de Horneado para Cafeterías
              </label>
              <textarea
                id="descripcion"
                name="descripcion"
                rows={2}
                defaultValue={
                  "Hojaldrado tradicional con 36 capas, elaborado con mantequilla francesa AOP. 3 min a 170°C en horno de convección para regenerar crocancia antes del servicio al comensal."
                }
                className="w-full resize-none overflow-auto rounded-lg bg-surface-low px-4 pb-[35.5px] pt-4 text-[12px] leading-[19.5px] text-ink shadow-[inset_0px_2px_4px_0px_rgba(0,0,0,0.05)] outline-none"
              />
            </div>
          </div>
        </form>

        {/* Pie */}
        <div className="flex w-full shrink-0 items-center justify-between bg-surface-low px-6 py-4">
          <Link
            href={"/catalogo" as Route}
            className="flex items-center justify-center rounded-lg bg-surface-high px-6 py-[10px] text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink"
          >
            Cancelar
          </Link>
          <button
            type="submit"
            className="relative flex items-center justify-center gap-1 rounded-lg bg-brand-accent px-8 py-[10px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)]"
          >
            <Save className="size-[13.5px] text-white" strokeWidth={2} aria-hidden />
            <span className="whitespace-pre text-center text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-white">
              {"Guardar "}
            </span>
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
}
