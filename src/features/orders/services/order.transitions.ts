import type { Order, OrderItem } from "../types";


export const countPieces = (items: OrderItem[]) =>
  items.reduce((sum, item) => sum + (parseInt(item.qty, 10) || 0), 0);

const withTag = (items: OrderItem[], tag: string): OrderItem[] =>
  items.map((item) => ({ ...item, tag }));

export const isPickup = (order: Order) => order.delivery === "local";

export function startShipping(order: Order): Order {
  if (order.status !== "preparacion" || isPickup(order)) return order;
  return {
    ...order,
    status: "envio",
    addressLabel: "DIRECCIÓN DE DESPACHO",
    manifestTitle: `CARGA EN RUTA (${countPieces(order.items)} PZS)`,
    manifestNote: undefined,
    items: withTag(order.items, "Verificado"),
  };
}

export function markDelivered(order: Order): Order {
  if (order.status !== "envio") return order;
  return {
    ...order,
    status: "entregado",
    addressLabel: "PUNTO DE ENTREGA",
    manifestTitle: `PRODUCTOS ENTREGADOS (${countPieces(order.items)} PZS)`,
    manifestNote: undefined,
    items: withTag(order.items, "Entregado"),
  };
}

export function deliverAtLocal(order: Order): Order {
  if (order.status !== "preparacion" || !isPickup(order)) return order;
  return {
    ...order,
    status: "entregado",
    manifestTitle: `PRODUCTOS ENTREGADOS (${countPieces(order.items)} PZS)`,
    manifestNote: undefined,
    items: withTag(order.items, "Entregado"),
  };
}

export function cancelByProvider(order: Order, motivo: string): Order {
  if (order.status !== "preparacion") return order;
  return {
    ...order,
    status: "cancelado",
    addressLabel: isPickup(order) ? order.addressLabel : "DIRECCIÓN REGISTRADA",
    motive: `Motivo: ${motivo}`,
    manifestTitle: `ARTÍCULOS CANCELADOS (${countPieces(order.items)} PZS)`,
    manifestNote: undefined,
    items: withTag(order.items, "Cancelado"),
  };
}