import { CircleAlert, Info, Lock, Upload } from "lucide-react";
import { advancePaid, canCancel, canUploadProof } from "@/features/client-portal";
import type { ClientOrder } from "@/features/client-portal";

type OrderNoticesProps = {
  order: ClientOrder;
  onUploadProof: () => void;
  onCancel: () => void;
};

export function OrderNotices({ order, onUploadProof, onCancel }: OrderNoticesProps) {
  if (order.stage === "CANCELADO") {
    return (
      <div className="flex items-start gap-2 rounded-2xl bg-[rgba(255,218,214,0.5)] p-4">
        <CircleAlert className="mt-[1px] size-4 shrink-0 text-[#93000a]" strokeWidth={1.75} aria-hidden />
        <div className="flex flex-col">
          <p className="text-[12px] font-bold leading-4 tracking-[0.12px] text-ink">
            {order.cancelledBy === "DISTRIBUIDOR" ? "Pedido cancelado por el distribuidor" : "Pedido cancelado por ti"}
          </p>
          <p className="text-[12px] leading-4 text-ink-muted">
            {order.cancelReason ?? "No se indicó un motivo."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {canUploadProof(order) && (
        <div className="flex items-center justify-between gap-4 rounded-2xl bg-[#fff0d6] p-4">
          <div className="flex min-w-px flex-col">
            <p className="text-[12px] font-bold leading-4 tracking-[0.12px] text-ink">
              {order.advance.status === "RECHAZADO" ? "Tu comprobante fue rechazado" : "Falta tu comprobante de anticipo"}
            </p>
            <p className="text-[12px] leading-4 text-ink-muted">
              El distribuidor empieza a preparar tu pedido cuando valida el anticipo.
            </p>
          </div>
          <button
            type="button"
            onClick={onUploadProof}
            className="flex shrink-0 items-center gap-1 rounded-lg bg-brand px-4 py-2 text-[12px] font-semibold leading-4 tracking-[0.12px] text-white transition-transform active:scale-[0.97]"
          >
            <Upload className="size-[14px]" strokeWidth={2} aria-hidden />
            Subir comprobante
          </button>
        </div>
      )}

      {order.stage === "POR_VALIDAR" && (
        <div className="flex items-start gap-2 rounded-2xl bg-surface-high p-4">
          <Info className="mt-[1px] size-4 shrink-0 text-brand" strokeWidth={1.75} aria-hidden />
          <p className="text-[12px] leading-4 text-ink-muted">
            Tu comprobante está en validación. Te avisaremos en cuanto el distribuidor confirme tu anticipo.
          </p>
        </div>
      )}

      {order.stage === "EN_ENVIO" && (
        <div className="flex items-center gap-2 rounded-2xl bg-[rgba(247,228,224,0.6)] p-4">
          <Lock className="size-[15px] shrink-0 text-ink-muted" strokeWidth={1.75} aria-hidden />
          <p className="text-[11px] leading-[14px] tracking-[0.22px] text-ink-muted">
            <span className="font-bold">Pedido en ruta:</span>{" "}
            <span className="font-medium">
              Por protocolos de inocuidad y control de mermas de horneado matutino, esta orden ya no admite
              modificaciones ni cancelación.
            </span>
          </p>
        </div>
      )}

      {canCancel(order) && (
        <div className="flex items-center justify-between gap-4 rounded-2xl bg-surface-low p-4">
          <div className="flex min-w-px items-start gap-2">
            <Info className="mt-[1px] size-4 shrink-0 text-brand" strokeWidth={1.75} aria-hidden />
            <div className="flex flex-col">
              <p className="text-[12px] font-bold leading-4 tracking-[0.12px] text-ink">Acción de Gestión de Pedido</p>
              <p className="text-[12px] leading-4 text-ink-muted">
                {advancePaid(order)
                  ? "Como este pedido aún no sale a ruta, puedes solicitar cancelación inmediata con reembolso íntegral de tu anticipo."
                  : "Como aún no se confirma tu anticipo, puedes cancelar este pedido sin ningún cargo."}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="shrink-0 rounded-lg bg-white px-4 py-2 text-[12px] font-semibold leading-4 tracking-[0.12px] text-[#ba1a1a] shadow-[0px_1px_1px_rgba(0,0,0,0.05)] transition-transform active:scale-[0.97]"
          >
            Cancelar Pedido
          </button>
        </div>
      )}
    </div>
  );
}
