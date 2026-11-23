export type OrderStatus = "preparacion" | "envio" | "entregado" | "cancelado";

export type OrderItem = {
  qty: string;
  name: string;
  detail: string;
  /** Etiqueta a la derecha del renglón (ej. Verificado, Entregado, Cancelado) */
  tag?: string;
};

export type Order = {
  id: string;
  status: OrderStatus;
  storeName: string;
  branch: string;
  addressLabel: string;
  address: string;
  /** Motivo de cancelación (solo pedidos cancelados) */
  motive?: string;
  manifestTitle: string;
  manifestNote?: string;
  items: OrderItem[];
  /** Altos fijos tomados del diseño */
  cardHeight?: number;
  gridRowHeight: number;
};

export type OrderMetric = {
  id: string;
  label: string;
  value: string;
  unit: string;
  /** Porcentaje de la barra de progreso; undefined = sin barra */
  progress?: number;
};

export type OrderFilterTab = {
  id: string;
  label: string;
  count: number;
  active?: boolean;
};
