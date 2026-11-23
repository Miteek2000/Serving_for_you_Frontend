import { ChevronDown, ChevronsUpDown, CircleCheck, Croissant, ImagePlus, X } from "lucide-react";
import Link from "next/link";
import type { Route } from "next";
import { ModalBackdrop } from "@/shared/components/ModalBackdrop";

const LABEL = "text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink";

/** Modal "Crear producto" (Nuevo Producto de Mayoreo) */
export function CreateProductModal() {
  return (
    <ModalBackdrop className="bg-[rgba(31,22,20,0.48)] p-4 backdrop-blur-[3px]">
      <div className="flex max-h-[942px] min-w-px max-w-[768px] flex-1 flex-col items-start overflow-clip rounded-2xl bg-white shadow-[0px_20px_50px_0px_rgba(41,21,14,0.18)]">
        {/* 1. Cabecera */}
        <div className="flex w-full shrink-0 items-start justify-between bg-[rgba(255,240,237,0.7)] px-6 pb-4 pt-6">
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
            className="flex flex-col items-center justify-center rounded-lg px-2 pb-[10px] pt-2"
          >
            <X className="size-[14px] text-ink" strokeWidth={2} aria-hidden />
          </Link>
        </div>

        {/* 2. Formulario */}
        <form className="flex w-full flex-col items-start gap-6 overflow-auto p-6">
          <div className="grid w-full grid-cols-12 gap-4" style={{ gridTemplateRows: "210px" }}>
            <div className="col-span-5 flex flex-col items-start self-start">
              <p className={`w-full pb-1 ${LABEL}`}>Fotografía del Producto</p>
              <div className="flex min-h-[190px] w-full flex-col items-center justify-center rounded-lg bg-surface-low px-4 py-[41px]">
                <div className="flex h-[52px] w-[48px] flex-col items-start pb-1">
                  <div className="flex size-[48px] items-center justify-center rounded-xl bg-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
                    <ImagePlus className="size-[18px] text-brand-accent" strokeWidth={1.75} aria-hidden />
                  </div>
                </div>
                <p className="whitespace-nowrap text-center text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-brand">
                  Cargar Fotografía
                </p>
                <p className="whitespace-nowrap pt-1 text-center text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink-muted">
                  Arrastra o haz clic para subir
                </p>
                <div className="pt-1">
                  <span className="whitespace-pre rounded-[2px] bg-[rgba(241,223,219,0.6)] px-2 py-[2px] text-center text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink-muted">
                    {"JPG, PNG "}
                  </span>
                </div>
              </div>
            </div>

            <div className="col-span-7 flex flex-col items-start gap-[11px] self-start">
              <div className="flex w-full flex-col items-start">
                <label htmlFor="nombre" className={`w-full pb-1 ${LABEL}`}>
                  {"Nombre Comercial del Producto "}
                  <span className="text-[#ba1a1a]">*</span>
                </label>
                <input
                  id="nombre"
                  name="nombre"
                  defaultValue="Pain au Chocolat Especial de Naranja & Avellana"
                  className="h-[44px] w-full rounded-lg bg-white px-4 py-[13px] text-[14px] text-ink shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] outline-none"
                />
              </div>
              <div className="flex w-full flex-col items-start">
                <p className={`w-full pb-1 ${LABEL}`}>
                  {"Categoría "}
                  <span className="text-[#ba1a1a]">*</span>
                </p>
                <div className="relative w-full">
                  <div className="flex h-[44px] w-full items-center rounded-lg bg-white pl-4 pr-10 drop-shadow-[0px_1px_1px_rgba(0,0,0,0.1)]">
                    <span className="text-[14px] leading-[20px] text-ink">Viennoiserie &amp; Hojaldres</span>
                  </div>
                  <ChevronsUpDown
                    className="pointer-events-none absolute right-3 top-1/2 h-[17.9px] w-[9px] -translate-y-1/2 text-ink-muted"
                    strokeWidth={2}
                    aria-hidden
                  />
                </div>
              </div>
              <div className="flex w-full items-start justify-center gap-2">
                <div className="flex min-w-px flex-1 flex-col items-start">
                  <p className={`w-full pb-1 ${LABEL}`}>Unidad de Medida</p>
                  <div className="flex h-[40px] w-full items-center justify-center rounded-lg bg-white pl-2 pr-8 drop-shadow-[0px_1px_1px_rgba(0,0,0,0.1)]">
                    <span className="min-w-px flex-1 text-[12px] leading-[16px] text-ink">PZ (Pieza individual)</span>
                    <ChevronDown className="h-[5.55px] w-[9px] shrink-0 text-ink-muted" strokeWidth={2.5} aria-hidden />
                  </div>
                </div>
                <div className="flex min-w-px flex-1 flex-col items-start">
                  <label htmlFor="gramaje" className={`w-full pb-1 ${LABEL}`}>
                    Gramaje Estandarizado
                  </label>
                  <input
                    id="gramaje"
                    name="gramaje"
                    defaultValue="Grande (110 - 130g)"
                    className="h-[40px] w-full rounded-lg bg-white px-2 py-[12.5px] text-[12px] text-ink shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex w-full items-start justify-center">
            <div className="flex min-w-px flex-1 flex-col items-start gap-[6px] pb-[2px]">
              <div className="flex w-full items-center justify-between">
                <label htmlFor="precio" className={`whitespace-nowrap ${LABEL}`}>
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
                  defaultValue="36.50"
                  className="h-[40px] w-full rounded-lg bg-surface-low py-[11px] pl-8 pr-4 text-[14px] font-semibold text-ink shadow-[inset_0px_2px_4px_0px_rgba(0,0,0,0.05)] outline-none"
                />
              </div>
            </div>
          </div>

          <div className="flex w-full flex-col items-start">
            <div className="flex h-[15px] w-full items-center justify-between pb-1">
              <label htmlFor="descripcion" className={`whitespace-pre ${LABEL}`}>
                {"Descripción Técnica "}
              </label>
              <span className="whitespace-nowrap text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink-muted">
                Visible en ficha del barista
              </span>
            </div>
            <div className="mt-1 flex w-full flex-col items-start overflow-auto rounded-lg bg-white py-2 shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]">
              <textarea
                id="descripcion"
                name="descripcion"
                rows={3}
                defaultValue={
                  "Masa de hojaldre fermentada durante 18 horas en frío con 30% mantequilla de Normandía. Relleno con doble barra de chocolate amargo 64% y confitura artesanal de naranja amarga. Para servicio en barra: reactivar en horno convección a 165°C durante 2 minutos y 30 segundos; dejar reposar 1 minuto antes de exhibir en vitrina."
                }
                className="w-full resize-none rounded-lg border border-solid border-[rgba(221,193,179,0.6)] bg-white p-[17px] text-[12px] leading-[19.5px] text-ink shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] outline-none"
              />
            </div>
          </div>
        </form>

        {/* 3. Pie */}
        <div className="flex w-full shrink-0 items-center justify-between bg-[rgba(255,240,237,0.9)] px-6 py-4 shadow-[0px_-2px_10px_0px_rgba(0,0,0,0.03)] backdrop-blur-[2px]">
          <div className="h-[14px] w-0" />
          <div className="flex items-center gap-2">
            <Link
              href={"/catalogo" as Route}
              className="flex items-center justify-center rounded-lg px-4 py-[10px] text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink-muted"
            >
              Cancelar
            </Link>
            <button
              type="submit"
              className="relative flex items-center gap-2 rounded-lg bg-brand-accent px-6 py-[10px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)]"
            >
              <CircleCheck className="size-[16.667px] text-white" strokeWidth={1.75} aria-hidden />
              <span className="whitespace-nowrap text-center text-[12px] font-bold leading-[16px] tracking-[0.12px] text-white">
                Crear Producto
              </span>
            </button>
          </div>
        </div>
      </div>
    </ModalBackdrop>
  );
}
