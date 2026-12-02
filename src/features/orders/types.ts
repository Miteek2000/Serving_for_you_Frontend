export type OrderStatus = "preparacion" | "envio" | "entregado" | "cancelado";

export type OrderDelivery = "domicilio" | "local";

export type OrderFilter = "todos" | "pendiente" | "en_envio" | "entregado" | "cancelado";

export type OrderItem = {
  qty: string;
  name: string;
  detail: string;
  tag?: string;
};

export type OrderActions = { assemble: boolean; deliver: boolean; cancel: boolean };

export type Order = {
  id: string;
  apiId: string;
  total: number;
  actions: OrderActions;
  settled: boolean;
  collected: number;
  refund?: { state: "pending" | "done"; amount: number };
  /** Anticipo que se queda el distribuidor porque la cafetería canceló en preparación. */
  retained?: number;
  status: OrderStatus;
  storeName: string;
  branch: string;
  addressLabel: string;
  address: string;
  motive?: string;
  delivery?: OrderDelivery;
  pickupDate?: string;
  manifestTitle: string;
  manifestNote?: string;
  items: OrderItem[];
};

export type OrderMetric = {
  id: string;
  label: string;
  value: string;
  unit: string;
  progress?: number;
};

export type OrderFilterTab = {
  id: OrderFilter;
  label: string;
};