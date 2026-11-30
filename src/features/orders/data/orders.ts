import type { Order, OrderFilter, OrderFilterTab, OrderStatus } from "../types";

export const ORDER_TABS: OrderFilterTab[] = [
  { id: "todos", label: "Todos" },
  { id: "pendiente", label: "Pendiente" },
  { id: "en_envio", label: "En Envío" },
  { id: "entregado", label: "Entregado" },
  { id: "cancelado", label: "Cancelado" },
];

export const STATUS_TAB: Record<OrderStatus, Exclude<OrderFilter, "todos">> = {
  preparacion: "pendiente",
  envio: "en_envio",
  entregado: "entregado",
  cancelado: "cancelado",
};
