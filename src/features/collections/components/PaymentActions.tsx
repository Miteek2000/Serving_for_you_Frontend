import type { AdvanceMode } from "../hooks/useAdvanceForm";
import { actionsOf, billingState } from "../services/collection.rules";
import type { CollectionOrder } from "../types";

const BUTTON =
  "flex items-center justify-center rounded-lg px-4 py-2 text-[12px] font-semibold leading-[16px] tracking-[0.12px] transition-transform active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100";

type PaymentActionsProps = {
  order: CollectionOrder;
  onReview: (mode: AdvanceMode) => void;
  onSettle: () => void;
  onRefund: () => void;
};

export function PaymentActions({ order, onReview, onSettle, onRefund }: PaymentActionsProps) {
  const state = billingState(order);
  const actions = actionsOf(order);

  if (state === "REEMBOLSO_PENDIENTE") {
    return (
      <div className="flex w-full flex-wrap items-center gap-3 pt-1">
        <button
          type="button"
          disabled={!actions.refund}
          onClick={onRefund}
          className={`${BUTTON} bg-brand text-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]`}
        >
          Registrar Reembolso
        </button>
      </div>
    );
  }

  if (state === "ANTICIPO_POR_CONFIRMAR") {
    return (
      <div className="flex w-full flex-wrap items-center gap-2 pt-1">
        <button
          type="button"
          disabled={!order.actions.validate}
          onClick={() => onReview("validate")}
          className={`${BUTTON} bg-brand text-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]`}
        >
          Validar Anticipo
        </button>
        <button
          type="button"
          disabled={!order.actions.reject}
          onClick={() => onReview("reject")}
          className={`${BUTTON} bg-surface-high text-ink`}
        >
          Rechazar
        </button>
      </div>
    );
  }

  if (state === "PENDIENTE_LIQUIDAR") {
    return (
      <div className="flex w-full flex-wrap items-center gap-3 pt-1">
        <button
          type="button"
          disabled={!actions.settle}
          onClick={onSettle}
          className={`${BUTTON} bg-brand text-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]`}
        >
          Registrar Liquidación
        </button>
        {!actions.settle && (
          <p className="text-[12px] leading-[16px] text-ink-muted">
            Disponible cuando el pedido salga en ruta.
          </p>
        )}
      </div>
    );
  }

  return null;
}