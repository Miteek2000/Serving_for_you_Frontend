import { FileImage } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import type { ChangeEvent } from "react";
import { FieldMessage } from "@/shared/components/FieldMessage";
import { FormSelect } from "@/shared/components/FormSelect";
import { INVALID, LABEL } from "@/shared/components/form-styles";
import { CATEGORY_OPTIONS, SIZE_OPTIONS, UNIT_OPTIONS } from "../../data/product-options";
import { useProductForm } from "../../hooks/useProductForm";
import { ACCEPTED_IMAGE_TYPES, MAX_IMAGE_MB, useImageUpload } from "../../hooks/useImageUpload";
import type { Product } from "../../types";


export const EDIT_PRODUCT_FORM_ID = "editar-producto";

const FIELD =
  "w-full rounded-lg bg-surface-low text-ink shadow-[inset_0px_2px_4px_0px_rgba(0,0,0,0.05)] outline-none placeholder:text-placeholder";

type EditProductFormProps = {
  product: Product;
  onSaved: () => void;
};

export function EditProductForm({ product, onSaved }: EditProductFormProps) {
  const form = useProductForm({ product, onSaved });
  const { errors, defaults } = form;
  const inputRef = useRef<HTMLInputElement>(null);
  const { previewUrl, error: fileError, selectFiles, removeFile } = useImageUpload(form.changeImage);


  const imageSrc = previewUrl ?? product.image;

  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    selectFiles(event.target.files);
    event.target.value = "";
  }

  return (
    <form
      id={EDIT_PRODUCT_FORM_ID}
      noValidate
      onSubmit={form.handleSubmit}
      className="flex w-full flex-col items-start gap-6 overflow-auto p-6"
    >

      <div className="flex w-full items-center rounded-lg bg-surface-low p-4">
        <div className="flex items-center gap-4">
          <div className="relative size-[80px] shrink-0 overflow-clip rounded-lg bg-[#f7e4e0] shadow-[0px_0px_0px_1px_rgba(221,193,179,0.5)]">
            <Image
              src={imageSrc}
              alt={product.name}
              fill
              unoptimized={imageSrc.startsWith("blob:")}
              sizes="80px"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_2px_4px_0px_rgba(0,0,0,0.05)]" />
          </div>
          <div className="flex flex-col items-start gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="flex shrink-0 items-center gap-1 rounded-[4px] border border-solid border-[rgba(221,193,179,0.3)] bg-white px-[11px] py-[5px] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] transition-transform active:scale-[0.97]"
              >
                <FileImage className="h-[11.667px] w-[9.333px] text-brand" strokeWidth={2} aria-hidden />
                <span className="whitespace-nowrap text-center text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-brand">
                  Actualizar foto
                </span>
              </button>
              <span className="whitespace-nowrap text-[11px] font-normal leading-[16.5px] text-ink-muted">
                {`JPG, PNG (máx. ${MAX_IMAGE_MB} MB)`}
              </span>
            </div>
            {previewUrl && (
              <button
                type="button"
                onClick={removeFile}
                className="text-[11px] font-semibold leading-[14px] text-ink-muted underline"
              >
                Deshacer cambio de foto
              </button>
            )}
            <FieldMessage message={fileError ?? undefined} />
          </div>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED_IMAGE_TYPES.join(",")}
          className="hidden"
          onChange={handleInputChange}
        />
      </div>


      <div className="grid w-full grid-cols-2 gap-x-6 gap-y-4">
        <div className="flex flex-col items-start gap-[6px]">
          <label htmlFor="nombre" className={`w-full ${LABEL}`}>
            {"Nombre Comercial "}
            <span className="text-[#ba1a1a]">*</span>
          </label>
          <input
            id="nombre"
            name="nombre"
            maxLength={255}
            defaultValue={defaults.nombre}
            placeholder="Ej. Croissant Mantequilla Especial"
            onChange={() => form.clearError("nombre")}
            className={`${FIELD} h-[40px] px-4 py-[11px] text-[14px] ${errors.nombre ? INVALID : ""}`}
          />
          <FieldMessage message={errors.nombre} />
        </div>

        <FormSelect
          label="Categoría"
          required
          name="categoria"
          placeholder="Selecciona una categoría"
          options={CATEGORY_OPTIONS}
          value={form.categoria}
          onChange={form.selectCategoria}
          triggerClassName="h-[40px] px-4 text-[14px]"
          error={errors.categoria}
        />

        <FormSelect
          label="Unidad de Medida de Despacho"
          required
          name="unidad_medida"
          placeholder="Selecciona"
          options={UNIT_OPTIONS}
          value={form.unidad}
          onChange={form.selectUnidad}
          triggerClassName="h-[40px] px-4 text-[14px]"
          error={errors.unidad_medida}
        />

        <FormSelect
          label="Tamaño"
          name="tamano"
          placeholder="Opcional"
          options={SIZE_OPTIONS}
          value={form.tamano}
          onChange={form.selectTamano}
          triggerClassName="h-[40px] px-4 text-[14px]"
          error={errors.tamano}
        />

        <div className="col-span-2 flex flex-col items-start gap-[6px] pb-[2px]">
          <div className="flex w-full items-center justify-between">
            <label htmlFor="precio" className={`whitespace-nowrap ${LABEL}`}>
              {"Precio Base Mayoreo (MXN) "}
              <span className="text-[#ba1a1a]">*</span>
            </label>
            <span className="whitespace-nowrap text-[11px] font-bold leading-[14px] tracking-[0.22px] text-brand">
              Por Pieza
            </span>
          </div>
          <div className="w-full">
            <div className="relative w-full">
              <span className="pointer-events-none absolute left-[14px] top-1/2 -translate-y-1/2 text-[14px] font-semibold leading-[20px] text-ink-muted">
                $
              </span>
              <input
                id="precio"
                name="precio_unitario"
                type="number"
                step="0.01"
                inputMode="decimal"
                defaultValue={defaults.precio_unitario}
                placeholder="0.00"
                onChange={() => form.clearError("precio_unitario")}
                className={`${FIELD} h-[40px] py-[11px] pl-8 pr-4 text-[14px] font-semibold [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none ${
                  errors.precio_unitario ? INVALID : ""
                }`}
              />
            </div>
            <FieldMessage message={errors.precio_unitario} />
          </div>
        </div>

        <div className="col-span-2 flex flex-col items-start gap-[6px]">
          <label htmlFor="descripcion" className={`w-full ${LABEL}`}>
            Descripción Técnica &amp; Guía de Horneado para Cafeterías
          </label>
          <textarea
            id="descripcion"
            name="descripcion_producto"
            rows={3}
            defaultValue={defaults.descripcion_producto}
            placeholder="Ej. Hojaldre de 36 capas con mantequilla. Para servicio: reactivar en horno a 165°C por 3 minutos."
            onChange={() => form.clearError("descripcion_producto")}
            className={`${FIELD} resize-none p-4 text-[12px] leading-[19.5px] ${
              errors.descripcion_producto ? INVALID : ""
            }`}
          />
          <FieldMessage message={errors.descripcion_producto} />
        </div>
      </div>
    </form>
  );
}