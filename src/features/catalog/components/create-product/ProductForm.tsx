import { FieldMessage } from "@/shared/components/FieldMessage";
import { FormAlert } from "@/shared/components/FormAlert";
import { FormSelect } from "@/shared/components/FormSelect";
import { INVALID, LABEL } from "@/shared/components/form-styles";
import { SIZE_OPTIONS, UNIT_OPTIONS } from "../../data/product-options";
import { useCategories } from "../../hooks/useCategories";
import { useProductForm } from "../../hooks/useProductForm";
import type { Product } from "../../types";
import { PhotoDropzone } from "./PhotoDropzone";

export const CREATE_PRODUCT_FORM_ID = "crear-producto";
export const EDIT_PRODUCT_FORM_ID = "editar-producto";

type ProductFormProps = {
  product?: Product;
  onSaved: () => void;
  onPendingChange?: (pending: boolean) => void;
};

export function ProductForm({ product, onSaved, onPendingChange }: ProductFormProps) {
  const form = useProductForm({ product, onSaved, onPendingChange });
  const { options: categoryOptions, error: categoriesError } = useCategories();
  const { errors, defaults } = form;

  return (
    <form
      id={product ? EDIT_PRODUCT_FORM_ID : CREATE_PRODUCT_FORM_ID}
      noValidate
      onSubmit={form.handleSubmit}
      className="flex w-full flex-col items-start gap-6 overflow-auto p-4 sm:p-6"
    >
      <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-12">
        <PhotoDropzone
          error={errors.imagen}
          onChange={form.changeImage}
          initialImage={product?.image}
        />

        <div className="flex w-full flex-col md:col-span-7 items-start gap-[11px] self-start">
          <div className="flex w-full flex-col items-start">
            <label htmlFor="nombre" className={`w-full pb-1 ${LABEL}`}>
              {"Nombre Comercial del Producto "}
              <span className="text-[#ba1a1a]">*</span>
            </label>
            <input
              id="nombre"
              name="nombre"
              maxLength={255}
              defaultValue={defaults.nombre}
              placeholder="Ej. Croissant Mantequilla Especial"
              onChange={() => form.clearError("nombre")}
              className={`h-[44px] w-full rounded-lg bg-white px-4 py-[13px] text-[14px] text-ink shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] outline-none placeholder:text-placeholder ${
                errors.nombre ? INVALID : ""
              }`}
            />
            <FieldMessage message={errors.nombre} />
          </div>

          <FormSelect
            label="Categoría"
            required
            name="categoria"
            placeholder="Selecciona una categoría"
            options={categoryOptions}
            value={form.categoria}
            onChange={form.selectCategoria}
            triggerClassName="h-[44px] px-4 text-[14px]"
            error={errors.categoria ?? categoriesError}
          />

          <div className="flex w-full items-start justify-center gap-2">
            <div className="min-w-px flex-1">
              <FormSelect
                label="Unidad de Medida"
                required
                name="unidad_medida"
                placeholder="Selecciona"
                options={UNIT_OPTIONS}
                value={form.unidad}
                onChange={form.selectUnidad}
                triggerClassName="h-[40px] px-2 text-[12px]"
                error={errors.unidad_medida}
              />
            </div>
            <div className="min-w-px flex-1">
              <FormSelect
                label="Tamaño"
                name="tamano"
                placeholder="Opcional"
                options={SIZE_OPTIONS}
                value={form.tamano}
                onChange={form.selectTamano}
                triggerClassName="h-[40px] px-2 text-[12px]"
                error={errors.tamano}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex w-full items-start justify-center">
        <div className="flex min-w-px flex-1 flex-col items-start gap-[6px] pb-[2px]">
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
                className={`h-[40px] w-full rounded-lg bg-surface-low py-[11px] pl-8 pr-4 text-[14px] font-semibold text-ink shadow-[inset_0px_2px_4px_0px_rgba(0,0,0,0.05)] outline-none placeholder:text-placeholder [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none ${
                  errors.precio_unitario ? INVALID : ""
                }`}
              />
            </div>
            <FieldMessage message={errors.precio_unitario} />
          </div>
        </div>
      </div>

      <div className="flex w-full flex-col items-start">
        <div className="flex h-[15px] w-full items-center justify-between pb-1">
          <label htmlFor="descripcion" className={`whitespace-pre ${LABEL}`}>
            {"Descripción Técnica "}
          </label>
        </div>
        <div className="mt-1 flex w-full flex-col items-start overflow-auto rounded-lg bg-white py-2 shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]">
          <textarea
            id="descripcion"
            name="descripcion_producto"
            rows={3}
            defaultValue={defaults.descripcion_producto}
            placeholder="Ej. Hojaldre de 36 capas con mantequilla. Para servicio: reactivar en horno a 165°C por 3 minutos."
            onChange={() => form.clearError("descripcion_producto")}
            className={`w-full resize-none rounded-lg border border-solid border-[rgba(221,193,179,0.6)] bg-white p-[17px] text-[12px] leading-[19.5px] text-ink shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] outline-none placeholder:text-placeholder ${
              errors.descripcion_producto ? INVALID : ""
            }`}
          />
        </div>
        <FieldMessage message={errors.descripcion_producto} />
      </div>
      <FormAlert message={form.formError} />
    </form>
  );
}