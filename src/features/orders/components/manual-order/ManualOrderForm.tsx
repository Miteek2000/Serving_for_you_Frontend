import { MapPin, Plus, Store, Trash2 } from "lucide-react";
import { FormAlert } from "@/shared/components/FormAlert";
import { FieldMessage } from "@/shared/components/FieldMessage";
import { FormSelect } from "@/shared/components/FormSelect";
import { INVALID, LABEL } from "@/shared/components/form-styles";
import { useManualOrderForm } from "../../hooks/useManualOrderForm";

export const MANUAL_ORDER_FORM_ID = "crear-orden-manual";

const INPUT =
  "h-[44px] w-full rounded-lg bg-surface-low text-[14px] text-ink shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] outline-none placeholder:text-placeholder";
const ICON = "pointer-events-none absolute top-1/2 size-[15px] -translate-y-1/2 text-placeholder";
const REQUIRED = <span className="text-[#ba1a1a]">*</span>;

export function ManualOrderForm({
  onSaved,
  onPendingChange,
}: {
  onSaved: () => void;
  onPendingChange?: (pending: boolean) => void;
}) {
  const form = useManualOrderForm(onSaved, onPendingChange);
  const { errors } = form;

  return (
    <form
      id={MANUAL_ORDER_FORM_ID}
      noValidate
      onSubmit={form.handleSubmit}
      className="flex w-full flex-col items-start gap-6 overflow-auto px-4 pb-6 pt-6 sm:px-8 sm:pt-8"
    >
      <label className="flex w-full cursor-pointer items-center gap-2 text-[12px] font-semibold leading-[16px] text-ink">
        <input
          type="checkbox"
          checked={form.counter}
          onChange={(event) => form.toggleCounter(event.target.checked)}
          className="size-[16px] accent-[#903f00]"
        />
        Venta en mostrador (cobro único, se entrega en el momento)
      </label>

      <div className="grid w-full grid-cols-1 items-start gap-4 sm:grid-cols-2">
        <div className="flex flex-col items-start gap-1">
          <label htmlFor="correo" className={LABEL}>
            {form.counter ? "Correo del cliente (opcional)" : "Correo del cliente "}
            {!form.counter && REQUIRED}
          </label>
          <div className="relative w-full">
            <Store className={`${ICON} left-[14px]`} aria-hidden />
            <input
              id="correo"
              name="correo"
              type="email"
              maxLength={254}
              placeholder="cliente@correo.com"
              onChange={() => form.clearError("correo")}
              className={`${INPUT} pl-9 pr-4 ${errors.correo ? INVALID : ""}`}
            />
          </div>
          <FieldMessage message={errors.correo} />
        </div>

        {form.counter ? (
          <FormSelect
            label="Método de pago"
            name="metodo"
            placeholder="Selecciona cómo pagó"
            options={[
              { value: "EFECTIVO", label: "Efectivo" },
              { value: "TRANSFERENCIA", label: "Transferencia" },
            ]}
            value={form.metodo}
            onChange={form.selectMetodo}
            triggerClassName="h-[44px] px-4 text-[14px]"
            error={errors.metodo}
          />
        ) : (
          <div className="flex flex-col items-start gap-1">
            <label htmlFor="direccion" className={LABEL}>
              {"Dirección de entrega "}
              {REQUIRED}
            </label>
            <div className="relative w-full">
              <MapPin className={`${ICON} left-[14px]`} aria-hidden />
              <input
                id="direccion"
                name="direccion"
                maxLength={500}
                placeholder="Calle, número, colonia y ciudad"
                onChange={() => form.clearError("direccion")}
                className={`${INPUT} pl-9 pr-4 ${errors.direccion ? INVALID : ""}`}
              />
            </div>
            <FieldMessage message={errors.direccion} />
          </div>
        )}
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
      <FormAlert message={form.formError} />
    </form>
  );
}
