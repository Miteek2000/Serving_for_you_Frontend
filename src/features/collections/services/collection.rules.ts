import type { BillingState, CollectionOrder, CollectionSummary, Payment, PaymentTab } from "../types";


const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

export const advanceOf = (order: CollectionOrder): Payment | undefined =>
  order.payments.find((payment) => payment.type === "ANTICIPO");

export const finalOf = (order: CollectionOrder): Payment | undefined =>
  order.payments.find((payment) => payment.type === "FINAL");

export const collectedOf = (order: CollectionOrder) =>
  sum(order.payments.filter((payment) => payment.status === "CONFIRMADO").map((payment) => payment.amount));

export const balanceOf = (order: CollectionOrder) => Math.max(0, order.total - collectedOf(order));

export function advancePercent(order: CollectionOrder) {
  const advance = advanceOf(order);
  return advance && order.total ? Math.round((advance.amount / order.total) * 100) : 0;
}

export function billingState(order: CollectionOrder): BillingState {
  const advance = advanceOf(order);
  if (!advance || advance.status === "PENDIENTE" || advance.status === "RECHAZADO") return "ANTICIPO_PENDIENTE";
  if (advance.status === "POR_VALIDAR") return "ANTICIPO_POR_CONFIRMAR";
  return balanceOf(order) > 0 ? "PENDIENTE_LIQUIDAR" : "PAGADO";
}

export function actionsOf(order: CollectionOrder) {
  const state = billingState(order);
  return {
    reviewAdvance: state === "ANTICIPO_POR_CONFIRMAR",
    settle: state === "PENDIENTE_LIQUIDAR" && (order.stage === "EN_ENVIO" || order.stage === "ENTREGADO"),
  };
}

const TAB_STATE: Record<Exclude<PaymentTab, "todos">, BillingState> = {
  anticipos_por_confirmar: "ANTICIPO_POR_CONFIRMAR",
  pendiente_liquidar: "PENDIENTE_LIQUIDAR",
  pagados: "PAGADO",
};

export const matchesTab = (order: CollectionOrder, tab: PaymentTab) =>
  tab === "todos" || billingState(order) === TAB_STATE[tab];

export const searchText = (order: CollectionOrder) =>
  [order.folio, order.storeName, order.branch, ...order.payments.map((payment) => payment.reference)].join(" ");

export function summarize(orders: CollectionOrder[], today?: string): CollectionSummary {
  const active = orders.filter((order) => order.stage !== "CANCELADO");
  const payments = active.flatMap((order) => order.payments);

  return {
    totalSold: sum(active.map((order) => order.total)),
    advancesCollected: sum(
      payments.filter((p) => p.type === "ANTICIPO" && p.status === "CONFIRMADO").map((p) => p.amount),
    ),
    pendingBalances: sum(
      active.filter((order) => billingState(order) === "PENDIENTE_LIQUIDAR").map((order) => balanceOf(order)),
    ),
        settledToday: sum(
      payments
        .filter(
          (p) =>
            !!today && p.type === "FINAL" && p.status === "CONFIRMADO" && p.paidAt?.startsWith(today),
        )
        .map((p) => p.amount),
    ),
  };
}