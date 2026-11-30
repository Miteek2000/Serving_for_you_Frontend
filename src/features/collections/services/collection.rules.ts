import type { BillingState, CollectionOrder, Payment, PaymentTab } from "../types";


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

export const billingState = (order: CollectionOrder): BillingState => order.billing;

export function actionsOf(order: CollectionOrder) {
  return {
    reviewAdvance: order.actions.validate || order.actions.reject,
    settle: order.actions.settle,
    refund: order.actions.refund,
  };
}

const TAB_STATES: Record<Exclude<PaymentTab, "todos">, BillingState[]> = {
  anticipos_por_confirmar: ["ANTICIPO_POR_CONFIRMAR"],
  pendiente_liquidar: ["PENDIENTE_LIQUIDAR"],
  pagados: ["PAGADO"],
  reembolsos: ["REEMBOLSO_PENDIENTE", "REEMBOLSADO"],
};

export const matchesTab = (order: CollectionOrder, tab: PaymentTab) =>
  tab === "todos" || TAB_STATES[tab].includes(billingState(order));

export const searchText = (order: CollectionOrder) =>
  [order.folio, order.storeName, order.branch, ...order.payments.map((payment) => payment.reference)].join(" ");
