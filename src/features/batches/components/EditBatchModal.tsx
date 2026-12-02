"use client";

import { CircleCheck, Layers, X } from "lucide-react";
import { FieldMessage } from "@/shared/components/FieldMessage";
import { FormAlert } from "@/shared/components/FormAlert";
import { INVALID, LABEL } from "@/shared/components/form-styles";
import { ModalBackdrop } from "@/shared/components/ModalBackdrop";
import { Skeleton } from "@/shared/components/Skeleton";
import { useEditBatch } from "../hooks/useEditBatch";

const FORM_ID = "editar-lote";

const INPUT =
  "h-[44px] w-full rounded-lg bg-surface-low px-3 text-[14px] text-ink shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] outline-none";

type EditBatchModalProps = { apiId: string; onClose: () => void; onChanged: () => void };

export function EditBatchModal({ apiId, onClose, onChanged }: EditBatchModalProps) {
  const form = useEditBatch(apiId, onChanged);
  const { batch, errors } = form;
  const saving = form.busy === "save";

  return (
    <ModalBackdrop className="bg-[rgba(57,46,44,0.6)] p-3 backdrop-blur-[12px] sm:p-6">
      <div className="animate-modal-card motion-reduce:animate-none flex max-h-[92vh] w-full max-w-[520px] flex-col overflow-clip rounded-2xl bg-white shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]">
        <div className="flex w-full shrink-0 items-start justify-between gap-3 bg-[rgba(255,240,237,0.7)] px-4 py-5 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex size-[44px] shrink-0 items-center justify-center rounded-lg bg-[#ffdbca]">
              <Layers className="size-[18px] text-brand" strokeWidth={2} aria-hidden />
            </div>
            <div className="flex min-w-0 flex-col">
              <h2 className="text-[20px] font-bold leading-7 tracking-[-0.4px] text-ink">Editar Lote</h2>
              <p className="truncate text-[12px] leading-4 text-ink-muted">
                {batch ? `${batch.codigo_lote} · ${batch.producto.nombre}` : "Cargando…"}
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Cerrar"
            onClick={onClose}
            className="flex size-[32px] shrink-0 items-center justify-center rounded-xl bg-surface-high"
          >
            <X className="size-[12px] text-ink" strokeWidth={2} aria-hidden />
          </button>
        </div>

        {form.loading ? (
          <div className="flex w-full flex-col gap-4 p-6" role="status" aria-label="Cargando lote">
            <Skeleton className="h-[44px] w-full" />
            <Skeleton className="h-[44px] w-full" />
          </div>
        ) : form.loadError || !batch ? (
          <div className="flex w-full flex-col gap-4 p-6">
            <FormAlert message={form.loadError ?? "No pudimos cargar el lote."} />
          </div>
        ) : (
          <form
            id={FORM_ID}
            noValidate
            onSubmit={form.handleSubmit}
            className="flex min-h-0 w-full flex-col gap-5 overflow-y-auto p-4 sm:p-6"
          >
            <div className="flex flex-col gap-1">
              <label htmlFor="stock" className={LABEL}>
                {`Existencias disponibles (${form.unit}) `}
                <span className="text-[#ba1a1a]">*</span>
              </label>
              <input
                id="stock"
                name="stock"
                type="number"
                min={0}
                max={1000000}
                step={1}
                inputMode="numeric"
                defaultValue={batch.stock}
                onChange={() => form.clearError("stock")}
                className={`${INPUT} font-semibold ${errors.stock ? INVALID : ""}`}
              />
              <FieldMessage message={errors.stock} />
              <p className="text-[12px] leading-4 text-ink-muted">
                Para dar el lote por agotado, déjalo en 0. Ajustar las existencias también ajusta la cantidad inicial.
              </p>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="caducidad" className={LABEL}>
                {"Fecha de caducidad "}
                <span className="text-[#ba1a1a]">*</span>
              </label>
              <input
                id="caducidad"
                name="caducidad"
                type="date"
                defaultValue={form.initialDate}
                onChange={() => form.clearError("caducidad")}
                className={`${INPUT} ${errors.caducidad ? INVALID : ""}`}
              />
              <FieldMessage message={errors.caducidad} />
            </div>

            <FormAlert message={form.formError} />
          </form>
        )}

        <div className="flex w-full shrink-0 flex-wrap items-center justify-between gap-2 bg-surface-low px-4 py-4 sm:px-6">
          <button
            type="button"
            disabled={!batch || form.busy !== null}
            onClick={form.remove}
            onBlur={form.cancelConfirm}
            className={`rounded-lg px-4 py-[10px] text-[12px] font-semibold leading-4 tracking-[0.12px] transition-transform active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 ${
              form.confirming ? "bg-[#ba1a1a] text-white" : "bg-white text-[#ba1a1a]"
            }`}
          >
            {form.busy === "delete" ? "Eliminando…" : form.confirming ? "¿Seguro? Eliminar" : "Eliminar"}
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-white px-4 py-[10px] text-[12px] font-semibold leading-4 tracking-[0.12px] text-ink"
            >
              Cancelar
            </button>
            <button
              type="submit"
              form={FORM_ID}
              disabled={!batch || form.busy !== null}
              className="flex items-center gap-2 rounded-lg bg-brand px-5 py-[10px] text-[12px] font-bold leading-4 tracking-[0.12px] text-white transition-transform active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <CircleCheck className="size-[15px]" strokeWidth={1.75} aria-hidden />
              {saving ? "Guardando…" : "Guardar cambios"}
            </button>
          </div>
        </div>
      </div>
    </ModalBackdrop>
  );
}
