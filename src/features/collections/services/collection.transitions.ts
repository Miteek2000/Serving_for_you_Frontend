import type { CollectionOrder, Payment, PaymentMethod } from "../types";
import { nowStamp } from "./collection.format";
import { actionsOf, balanceOf } from "./collection.rules";

export function validateAdvance(order: CollectionOrder, deliveryDate: string): CollectionOrder {
  if (!actionsOf(order).reviewAdvance) return order;
  return {
    ...order,
    stage: "EN_PROCESO",
    deliveryDate,
    payments: order.payments.map((payment) =>
      payment.type === "ANTICIPO" ? { ...payment, status: "CONFIRMADO", paidAt: nowStamp() } : payment,
    ),
  };
}

export function rejectAdvance(order: CollectionOrder, reason: string): CollectionOrder {
  if (!actionsOf(order).reviewAdvance) return order;
  return {
    ...order,
    stage: "PENDIENTE",
    payments: order.payments.map((payment) =>
      payment.type === "ANTICIPO" ? { ...payment, status: "RECHAZADO", rejectionReason: reason } : payment,
    ),
  };
}

export function settleBalance(order: CollectionOrder, method: PaymentMethod, proofName?: string): CollectionOrder {
  if (!actionsOf(order).settle) return order;

  const settled: Payment = {
    type: "FINAL",
    amount: balanceOf(order),
    status: "CONFIRMADO",
    method,
    reference: `${order.folio.replace("#", "")}-LIQ`,
    proofName,
    paidAt: nowStamp(),
  };
  const hasFinal = order.payments.some((payment) => payment.type === "FINAL");

  return {
    ...order,
    payments: hasFinal
      ? order.payments.map((payment) => (payment.type === "FINAL" ? { ...payment, ...settled } : payment))
      : [...order.payments, settled],
  };
}