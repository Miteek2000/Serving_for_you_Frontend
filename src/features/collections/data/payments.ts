import type { PaymentTabInfo } from "../types";

export const PAYMENT_TABS: PaymentTabInfo[] = [
  { id: "todos", label: "Todos los Pagos" },
  { id: "pendiente_liquidar", label: "Pendiente de Liquidar" },
  { id: "pagados", label: "Completamente Pagados" },
  { id: "anticipos_por_confirmar", label: "Anticipos por Confirmar" },
  { id: "reembolsos", label: "Reembolsos" },
];
