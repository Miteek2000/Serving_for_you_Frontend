import type { PaymentCardData } from "../types";

export const PAYMENT_TABS = [
  { id: "todos", label: "Todos los Pagos (18)", active: true },
  { id: "pendiente", label: "Pendiente de Liquidar (5)" },
  { id: "pagados", label: "Completamente Pagados (12)" },
  { id: "anticipos", label: "Anticipos por Confirmar (1)" },
];

export const PAYMENTS: PaymentCardData[] = [
  {
    id: "cacao-grano",
    state: "pendiente",
    storeName: "Cafetería Cacao & Grano",
    totalLabel: "Monto Total",
    total: "$2,365.00 ",
    statusLabel: "Liquidación ",
    advanceLabel: "50% Anticipo Recibido ($1,182.50)",
    balanceLabel: "50% Saldo Exigible al Entregar ($1,182.50)",
    advance: { amount: "$1,182.50 ", registeredAt: "Registrado: 15 May, 16:30 hrs " },
    settlement: { amount: "$1,182.50 " },
  },
  {
    id: "espresso-atelier",
    state: "conciliado",
    storeName: "Espresso Atelier",
    totalLabel: "Monto Total Liquidado",
    total: "$3,450.00 ",
    statusLabel: "100% CONCILIADO",
    advanceLabel: "50% Anticipo: $1,725.00 (SPEI BBVA)",
    balanceLabel: "50% Liquidación: $1,725.00 ",
    advance: { amount: "$1,725.00 ", registeredAt: "Registrado: 15 May, 16:30 hrs ", method: "SPEI BBVA" },
    settlement: { amount: "$1,725.00 ", note: "Entregado " },
  },
];
