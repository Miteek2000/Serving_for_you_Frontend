import { round2 } from "@/shared/lib/money";
import type { ClientOrder, OrderStage, OrderTab } from "../types";
import { linesTotal, linesUnits } from "./cart.rules";

export const orderTotal = (order: ClientOrder) => linesTotal(order.lines);
export const orderUnits = (order: ClientOrder) => linesUnits(order.lines);

export const advanceAmount = (order: ClientOrder) => round2((orderTotal(order) * order.advance.percent) / 100);

export const advancePaid = (order: ClientOrder) => order.advance.status === "CONFIRMADO";

export function balanceOf(order: ClientOrder) {
  if (order.stage === "CANCELADO" || order.stage === "ENTREGADO") return 0;
  return advancePaid(order) ? round2(orderTotal(order) - advanceAmount(order)) : orderTotal(order);
}

export const refundPending = (order: ClientOrder) => order.stage === "CANCELADO" && advancePaid(order);

export function stepOf(order: ClientOrder): 1 | 2 | 3 | 4 | null {
  switch (order.stage) {
    case "PENDIENTE":
    case "POR_VALIDAR":
      return 1;
    case "EN_PROCESO":
      return 2;
    case "EN_ENVIO":
      return 3;
    case "ENTREGADO":
      return 4;
    default:
      return null;
  }
}

const BADGES: Record<OrderStage, { label: string; className: string }> = {
  PENDIENTE: { label: "POR PAGAR", className: "bg-[#fde7b0] text-[#5c3a00]" },
  POR_VALIDAR: { label: "EN VALIDACIÓN", className: "bg-[#fed7cb] text-[#795c52]" },
  EN_PROCESO: { label: "EN PREPARACIÓN", className: "bg-[#fed7cb] text-[#795c52]" },
  EN_ENVIO: { label: "EN ENVÍO", className: "bg-[#dbe1ff] text-[#00174b]" },
  ENTREGADO: { label: "ENTREGADO", className: "bg-[#d1fae5] text-[#065f46]" },
  CANCELADO: { label: "CANCELADO", className: "bg-[#ffdad6] text-[#93000a]" },
};

export const badgeOf = (stage: OrderStage) => BADGES[stage];

export const canCancel = (order: ClientOrder) =>
  order.stage === "PENDIENTE" || order.stage === "POR_VALIDAR" || order.stage === "EN_PROCESO";

export const canUploadProof = (order: ClientOrder) =>
  order.stage === "PENDIENTE" && (order.advance.status === "PENDIENTE" || order.advance.status === "RECHAZADO");

export const tabOf = (order: ClientOrder): OrderTab =>
  order.stage === "ENTREGADO" ? "entregados" : order.stage === "CANCELADO" ? "cancelados" : "activos";

export function summarize(orders: ClientOrder[]) {
  const inRoute = orders.filter((order) => order.stage === "EN_ENVIO");
  return {
    inRoute: inRoute.length,
    assembling: orders.filter((order) => order.stage === "EN_PROCESO").length,
    balanceToday: round2(inRoute.reduce((sum, order) => sum + balanceOf(order), 0)),
  };
}

export function nextFolio(orders: ClientOrder[]) {
  const last = orders.reduce((max, order) => Math.max(max, Number(order.id.replace(/\D/g, "")) || 0), 0);
  return `#PED-${last + 1}`;
}
