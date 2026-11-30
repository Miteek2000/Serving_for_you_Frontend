import { Calendar, Plus, Store, Trash2 } from "lucide-react";
import { FieldMessage } from "@/shared/components/FieldMessage";
import { FormSelect } from "@/shared/components/FormSelect";
import { INVALID, LABEL } from "@/shared/components/form-styles";
import { useManualOrderForm } from "../../hooks/useManualOrderForm";

export const MANUAL_ORDER_FORM_ID = "crear-orden-manual";

const INPUT =
  "h-[44px] w-full rounded-lg bg-surface-low text-[14px] text-ink shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] outline-none placeholder:text-placeholder";
const ICON = "pointer-events-none absolute top-1/2 size-[15px] -translate-y-1/2 text-placeholder";
const REQUIRED = <span className="text-[#ba1a1a]">*</span>;

export function ManualOrderForm({ onSaved }: { onSaved: () => void }) {
  const form = useManualOrderForm(onSaved);
  const { errors } = form;

  return (
    <form
      id={MANUAL_ORDER_FORM_ID}
      noValidate
      onSubmit={form.handleSubmit}
      className="flex w-full flex-col items-start gap-6 overflow-auto px-4 pb-6 pt-6 sm:px-8 sm:pt-8"
    >
      <div className="grid w-full grid-cols-1 items-start gap-4 sm:grid-cols-2">
        <div className="flex flex-col items-start gap-1">
          <label htmlFor="cliente" className={LABEL}>
            {"Cliente "}
            {REQUIRED}
          </label>
          <div className="relative w-full">
            <Store className={`${ICON} left-[14px]`} aria-hidden />
            <input
              id="cliente"
              name="cliente"
              maxLength={120}
              placeholder="Nombre del cliente o negocio"
              onChange={() => form.clearError("cliente")}
              className={`${INPUT} pl-9 pr-4 ${errors.cliente ? INVALID : ""}`}
            />
          </div>
          <FieldMessage message={errors.cliente} />
        </div>

        <div className="flex flex-col items-start gap-1">
          <label htmlFor="fecha_entrega" className={LABEL}>
            {"Fecha de entrega en el local "}
            {REQUIRED}
          </label>
          <div className="relative w-full">
            <Calendar className={`${ICON} left-[14px]`} aria-hidden />
            <input
              id="fecha_entrega"
              name="fecha_entrega"
              type="date"
              min={form.today}
              onChange={() => form.clearError("fecha_entrega")}
              className={`${INPUT} pl-9 pr-4 ${errors.fecha_entrega ? INVALID : ""}`}
            />
          </div>
          <FieldMessage message={errors.fecha_entrega} />
        </div>
      </div>

      <div className="flex w-full flex-col items-start gap-2">
        <p className={LABEL}>
          {"Productos del pedido "}
          {REQUIRED}
        </p>

        <div className="grid w-full grid-cols-[minmax(0,1fr)_88px_auto] sm:grid-cols-[minmax(0,1fr)_120px_auto] items-start gap-2">
          <FormSelect
            label="Producto"
            name="id_producto"
            placeholder="Selecciona un producto"
            options={form.productOptions}
            value={form.producto}
            onChange={form.selectProducto}
            triggerClassName="h-[44px] px-4 text-[14px]"
            error={errors.id_producto}
          />
          <div className="flex flex-col items-start gap-1">
            <label htmlFor="cantidad" className={LABEL}>
              Cantidad
            </label>
            <input
              id="cantidad"
              type="number"
              min={1}
              max={10000}
              step={1}
              inputMode="numeric"
              placeholder="0"
              value={form.cantidad}
              onChange={(event) => form.changeCantidad(event.target.value)}
              className={`${INPUT} px-3 font-semibold [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none ${
                errors.cantidad ? INVALID : ""
              }`}
            />
            <FieldMessage message={errors.cantidad} />
          </div>
          <button
            type="button"
            onClick={form.addLine}
            className="mt-[20px] flex h-[44px] items-center gap-1 rounded-lg bg-surface-high px-4 text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink transition-transform active:scale-[0.97]"
          >
            <Plus className="size-[14px]" strokeWidth={2} aria-hidden />
            Agregar
          </button>
        </div>

        {form.lines.length > 0 ? (
          <ul className="flex w-full flex-col gap-1">
            {form.lines.map((line) => (
              <li
                key={line.productId}
                className="flex w-full items-center justify-between rounded-lg bg-[rgba(255,240,237,0.5)] p-2"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-[28px] min-w-[25px] items-center justify-center rounded-[4px] bg-surface-high px-[5px] text-[12px] font-bold leading-[16px] text-brand">
                    {`${line.qty}x`}
                  </span>
                  <span className="text-[14px] font-semibold leading-[20px] text-ink">{line.name}</span>
                </div>
                <button
                  type="button"
                  aria-label={`Quitar ${line.name}`}
                  onClick={() => form.removeLine(line.productId)}
                  className="flex size-[28px] items-center justify-center rounded-[4px] text-[#ba1a1a]"
                >
                  <Trash2 className="size-[14px]" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="w-full rounded-lg bg-surface-low p-3 text-center text-[12px] leading-[16px] text-ink-muted">
            Aún no agregas productos.
          </p>
        )}
        <FieldMessage message={errors.lineas} />
      </div>
    </form>
  );
}
