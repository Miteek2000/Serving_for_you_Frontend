export type PaymentState = "pendiente" | "conciliado";

export type PaymentCardData = {
  id: string;
  state: PaymentState;
  storeName: string;
  totalLabel: string;
  total: string;
  statusLabel: string;
  advanceLabel: string;
  balanceLabel: string;
  advance: { amount: string; registeredAt: string; method?: string };
  settlement: { amount: string; note?: string };
};
