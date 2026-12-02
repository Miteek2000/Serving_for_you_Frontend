import { Archive, Calendar, Hash } from "lucide-react";
import { FieldMessage } from "@/shared/components/FieldMessage";
import { FormAlert } from "@/shared/components/FormAlert";
import { FormSelect } from "@/shared/components/FormSelect";
import { INVALID, LABEL } from "@/shared/components/form-styles";
import { useBatchForm } from "../../hooks/useBatchForm";

export const CREATE_BATCH_FORM_ID = "crear-lote";

const INPUT =
  "h-[44px] w-full rounded-lg bg-surface-low text-[14px] text-ink shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] outline-none placeholder:text-placeholder";
const ICON = "pointer-events-none absolute top-1/2 size-[15px] -translate-y-1/2 text-placeholder";
const REQUIRED = <span className="text-[#ba1a1a]">*</span>;

type BatchFormProps = { onSaved: () => void; onPendingChange?: (pending: boolean) => void };

export function BatchForm({ onSaved, onPendingChange }: BatchFormProps) {
  const form = useBatchForm({ onSaved, onPendingChange });
  const { errors } = form;

  return (
    <form
      id={CREATE_BATCH_FORM_ID}
      noValidate
      onSubmit={form.handleSubmit}
      className="flex w-full flex-col items-start gap-6 overflow-auto px-4 pb-6 pt-6 sm:px-8 sm:pt-8"
    >
      <FormSelect
        label="Producto de Repostería"
        required
        name="id_producto"
        placeholder={form.loadingProducts ? "Cargando productos…" : "Selecciona un producto"}
        options={form.productOptions}
        value={form.producto}
        onChange={form.selectProducto}
        triggerClassName="h-[44px] px-4 text-[14px]"
        error={errors.id_producto}
      />

      <div className="grid w-full grid-cols-1 items-start gap-4 sm:grid-cols-2">
        <div className="flex flex-col items-start gap-1">
          <label htmlFor="codigo" className={LABEL}>
            {"Código de Lote (id_stock) "}
            {REQUIRED}
          </label>
          <div className="relative w-full">
            <Hash className={`${ICON} left-[14px]`} aria-hidden />
            <input
              id="codigo"
              readOnly
              placeholder="Se genera al guardar"
              className={`${INPUT} pl-9 pr-20 font-semibold`}
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 rounded-[2px] bg-[#ecfdf5] px-2 py-[2px] text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-[#047857]">
              Único
            </span>
          </div>
          <p className="text-[12px] leading-[16px] text-ink-muted">
            Lo asigna el sistema al registrar el lote.
          </p>
        </div>

        <div className="flex flex-col items-start gap-1">
          <label htmlFor="stock" className={LABEL}>
            {"Cantidad Inicial (stock) "}
            {REQUIRED}
          </label>
          <div className="relative w-full">
            <Archive className={`${ICON} left-[14px]`} aria-hidden />
            <input
              id="stock"
              name="stock"
              type="number"
              min={1}
              max={1000000}
              step={1}
              inputMode="numeric"
              placeholder="0"
              onChange={() => form.clearError("stock")}
              className={`${INPUT} pl-9 pr-24 font-semibold [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none ${
                errors.stock ? INVALID : ""
              }`}
            />
            <span className="pointer-events-none absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1 rounded-[4px] bg-surface-high px-2 py-1">
              <span className="text-[11px] font-bold leading-[14px] tracking-[0.22px] text-ink">{form.unit}</span>
              <span className="text-[12px] leading-[16px] text-placeholder">/ unidad</span>
            </span>
          </div>
          <FieldMessage message={errors.stock} />
        </div>
      </div>

      <div className="flex w-full flex-col items-start gap-1">
        <label htmlFor="caducidad" className={LABEL}>
          {"Fecha Límite / Consumo Preferente (caducidad) "}
          {REQUIRED}
        </label>
        <div className="relative w-full">
          <Calendar className={`${ICON} left-[14px]`} aria-hidden />
          <input
            id="caducidad"
            name="caducidad"
            type="date"
            min={form.today}
            onChange={() => form.clearError("caducidad")}
            className={`${INPUT} pl-9 pr-4 ${errors.caducidad ? INVALID : ""}`}
          />
        </div>
        <FieldMessage message={errors.caducidad} />
      </div>
      <FormAlert message={form.formError} />
    </form>
  );
}