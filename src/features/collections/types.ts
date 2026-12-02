export type PaymentType = "ANTICIPO" | "FINAL";
export type PaymentStatus = "PENDIENTE" | "POR_VALIDAR" | "CONFIRMADO" | "RECHAZADO";
export type PaymentMethod = "TRANSFERENCIA" | "EFECTIVO";
export type OrderStage = "PENDIENTE" | "POR_VALIDAR" | "EN_PROCESO" | "EN_ENVIO" | "ENTREGADO" | "CANCELADO";
export type BillingState =
  | "ANTICIPO_PENDIENTE"
  | "ANTICIPO_POR_CONFIRMAR"
  | "PENDIENTE_LIQUIDAR"
  | "PAGADO"
  | "REEMBOLSO_PENDIENTE"
  | "REEMBOLSADO"
  | "ANTICIPO_RETENIDO";
export type PaymentTab = "todos" | "anticipos_por_confirmar" | "pendiente_liquidar" | "pagados" | "reembolsos";

export type Payment = {
  type: PaymentType;
  amount: number;
  status: PaymentStatus;
  method?: PaymentMethod;
  reference: string;
  proofName?: string;
  proofUrl?: string;
  refundProofUrl?: string;
  proofAt?: string;
  paidAt?: string;
  rejectionReason?: string;
};

export type CollectionOrder = {
  id: string;
  folio: string;
  storeName: string;
  branch: string;
  stage: OrderStage;
  total: number;
  deliveryDate?: string;
  payments: Payment[];
  billing: BillingState;
  refundAmount: number;
  actions: { validate: boolean; reject: boolean; settle: boolean; settleCash: boolean; refund: boolean };
};

export type PaymentTabInfo = {
  id: PaymentTab;
  label: string;
};

export type CollectionSummary = {
  totalSold: number;
  advancesCollected: number;
  pendingBalances: number;
  settledToday: number;
};