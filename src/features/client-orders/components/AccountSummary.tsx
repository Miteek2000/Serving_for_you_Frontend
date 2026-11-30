import { CreditCard, Undo2 } from "lucide-react";
import { formatMoney, round2 } from "@/shared/lib/money";
import { advanceAmount, advancePaid, balanceOf, orderTotal, refundPending } from "@/features/client-portal";
import type { ClientOrder } from "@/features/client-portal";
import { BalancePayment } from "./BalancePayment";

export function AccountSummary({ order }: { order: ClientOrder }) {
  const total = orderTotal(order);
  const advance = advanceAmount(order);
  const paid = advancePaid(order);
  const balance = balanceOf(order);
  const percent = order.advance.percent;
  const settled = Boolean(order.settlement) && order.stage !== "CANCELADO";

  return (
    <aside className="flex flex-col gap-5 self-start rounded-2xl bg-surface-low p-4 shadow-[0px_1px_1px_rgba(0,0,0,0.05)] sm:p-6">
      <div className="flex items-center justify-between pb-1">
        <h3 className="text-[16px] font-semibold leading-6 tracking-[-0.08px] text-ink">Resumen de cuenta</h3>
        <span className="rounded-xl bg-[#ffdbcf] px-2 py-[2px] text-[11px] font-bold leading-[14px] tracking-[0.22px] text-[#2b160f]">
          {paid ? `${percent}% Anticipado` : `Anticipo ${percent}% por pagar`}
        </span>
      </div>

      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between py-1">
          <p className="text-[12px] leading-4 text-ink-muted">Total productos</p>
          <p className="text-[12px] font-medium leading-4 text-ink">{`${formatMoney(total)} MXN`}</p>
        </div>
        <div className="h-px bg-[rgba(221,193,179,0.3)]" />
        <div className="flex items-center justify-between py-1">
          <p className="text-[16px] font-bold leading-6 text-ink">Monto Total Pedido</p>
          <p className="text-[20px] font-semibold leading-7 tracking-[-0.2px] text-ink">{`${formatMoney(total)} MXN`}</p>
        </div>
      </div>

      <div className="flex flex-col gap-2 rounded-lg bg-white p-4">
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-[6px] text-[12px] font-bold leading-4 tracking-[0.12px] text-ink">
            <CreditCard className="size-[15px] text-brand" strokeWidth={1.75} aria-hidden />
            {paid ? `Anticipo Liquidado (${percent}%)` : `Anticipo por transferir (${percent}%)`}
          </p>
          <p className="text-[14px] font-bold leading-5 text-brand">
            {paid ? `-${formatMoney(advance)} MXN` : `${formatMoney(advance)} MXN`}
          </p>
        </div>
        <p className="text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink-muted">
          {paid
            ? `Transferencia SPEI${order.advance.reference ? ` · Ref: ${order.advance.reference}` : ""}`
            : order.advance.status === "POR_VALIDAR"
              ? "Comprobante en validación por el distribuidor"
              : order.advance.status === "RECHAZADO"
                ? `Comprobante rechazado${order.advance.rejectReason ? `: ${order.advance.rejectReason}` : ""}`
                : "Transferencia SPEI pendiente de comprobante"}
        </p>
      </div>

      {balance > 0 && (
        <div className="flex flex-col gap-1 rounded-lg bg-surface-high p-4">
          <div className="flex items-center justify-between">
            <p className="text-[12px] font-bold leading-4 tracking-[0.12px] text-ink">
              {order.stage === "ENTREGADO" ? "Saldo pendiente de liquidar" : "Restante Contra Entrega"}
            </p>
            <p className="text-[16px] font-bold leading-6 text-ink">{`${formatMoney(balance)} MXN`}</p>
          </div>
          <p className="text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink-muted">
            {order.stage === "ENTREGADO"
              ? "El pedido ya se entregó; falta registrar el pago del saldo"
              : "Se liquida al recibir en sucursal, en efectivo o por transferencia"}
          </p>
        </div>
      )}

      {balance > 0 && order.stage !== "PENDIENTE" && order.stage !== "POR_VALIDAR" && <BalancePayment order={order} />}

      {settled && (
        <div className="flex flex-col gap-1 rounded-lg bg-[#d1fae5] p-4">
          <div className="flex items-center justify-between">
            <p className="text-[12px] font-bold leading-4 tracking-[0.12px] text-[#065f46]">
              {order.stage === "ENTREGADO" ? "Saldo liquidado" : "Saldo liquidado antes de la entrega"}
            </p>
            <p className="text-[16px] font-bold leading-6 text-[#065f46]">{`${formatMoney(round2(total - advance))} MXN`}</p>
          </div>
          <p className="text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-[#065f46]/80">
            {order.settlement
              ? `Pagado ${order.settlement.method === "EFECTIVO" ? "en efectivo" : "por transferencia"}${order.settlement.reference ? ` · Ref: ${order.settlement.reference}` : ""} · Pedido al 100%`
              : "Pedido pagado al 100%"}
          </p>
        </div>
      )}

      {refundPending(order) && (
        <div className="flex flex-col gap-1 rounded-lg bg-surface-high p-4">
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-[6px] text-[12px] font-bold leading-4 tracking-[0.12px] text-ink">
              <Undo2 className="size-[15px] text-brand" strokeWidth={1.75} aria-hidden />
              Reembolso pendiente
            </p>
            <p className="text-[16px] font-bold leading-6 text-ink">{`${formatMoney(order.refundAmount)} MXN`}</p>
          </div>
          <p className="text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink-muted">
            El distribuidor te devolverá íntegro lo que pagaste
          </p>
        </div>
      )}
    </aside>
  );
}
