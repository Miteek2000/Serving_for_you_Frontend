export type OrderStage = "PENDIENTE" | "POR_VALIDAR" | "EN_PROCESO" | "EN_ENVIO" | "ENTREGADO" | "CANCELADO";
export type AdvanceStatus = "PENDIENTE" | "POR_VALIDAR" | "CONFIRMADO" | "RECHAZADO";
export type OrderTab = "activos" | "entregados" | "cancelados";

export type DistributorRef = {
  id: string;
  name: string;
  advancePercent: number;
  manager?: string;
  address?: string;
  image?: string;
};

export type DistributorApi = {
  id_distribuidor: string;
  nombre_marca: string;
  nombre_encargado: string;
  porcentaje_anticipo: number;
  direccion_local: string;
  imagen_url?: string | null;
};

export type DistributorsPageApi = {
  distribuidores: DistributorApi[];
  page: number;
  page_size: number;
  total: number;
  total_pages: number;
};

export type StoreProductApi = {
  id_producto: string;
  nombre: string;
  tamano: string | null;
  descripcion_producto: string | null;
  unidad_medida: string;
  precio_unitario: number;
  imagen_url: string;
  stock_disponible: number;
};

export type StoreCountsApi = {
  todos: number;
  por_unidad: Record<string, number>;
  por_categoria: Record<string, number>;
};

export type StoreProductsPageApi = {
  distribuidor: DistributorApi;
  productos: StoreProductApi[];
  conteos: StoreCountsApi;
  page: number;
  page_size: number;
  total: number;
  total_pages: number;
};

export type StoreProduct = {
  id: string;
  distributorId: string;
  name: string;
  description: string;
  sizeLabel: string;
  unitLabel: string;
  priceUnit: string;
  price: number;
  image?: string;
  stock: number;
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
  amount?: number;
  confirmedAt?: string;
  reference?: string;
  proofName?: string;
  rejectReason?: string;
};

export type ClientOrder = {
  id: string;
  apiId: string;
  actions: {
    uploadProof: boolean;
    cancel: boolean;
    /** Si cancela ahora (pedido en preparación) pierde el anticipo. */
    cancelRetainsAdvance: boolean;
  };
  refundPending: boolean;
  /** El cliente canceló en preparación: el anticipo no se reembolsa. */
  advanceRetained: boolean;
  retainedAmount: number;
  refundAmount: number;
  /** Saldo que falta por pagar (lo calcula el backend; 0 si ya se liquidó o se canceló). */
  balance: number;
  distributorBank?: { bank: string; holder: string; clabe: string };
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
