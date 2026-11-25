export type OrderStage = "PENDIENTE" | "POR_VALIDAR" | "EN_PROCESO" | "EN_ENVIO" | "ENTREGADO" | "CANCELADO";
export type AdvanceStatus = "PENDIENTE" | "POR_VALIDAR" | "CONFIRMADO" | "RECHAZADO";
export type OrderTab = "activos" | "entregados" | "cancelados";

export type DistributorRef = { id: string; name: string; advancePercent: number };

export type StoreProduct = {
  id: string;
  distributorId: string;
  name: string;
  description: string;
  category: string;
  sizeLabel: string;
  unitLabel: string;
  priceUnit: string;
  price: number;
  image?: string;
};

export type CartLine = {
  productId: string;
  name: string;
  description: string;
  unitPrice: number;
  qty: number;
  image?: string;
};

export type Cart = { distributor: DistributorRef | null; lines: CartLine[] };

export type Advance = {
  status: AdvanceStatus;
  percent: number;
  confirmedAt?: string;
  reference?: string;
  proofName?: string;
  rejectReason?: string;
};

export type ClientOrder = {
  id: string;
  distributorId: string;
  distributorName: string;
  stage: OrderStage;
  address: string;
  lines: CartLine[];
  advance: Advance;
  placedAt: string;
  deliveredAt?: string;
  estimatedDate?: string;
  settlement?: { method: "EFECTIVO" | "TRANSFERENCIA"; reference?: string };
  cancelledBy?: "CLIENTE" | "DISTRIBUIDOR";
  cancelReason?: string;
};

export type Profile = { name: string; role: string };
