import type { Order, OrderItem } from "../types";

export const countPieces = (items: OrderItem[]) =>
  items.reduce((sum, item) => sum + (parseInt(item.qty, 10) || 0), 0);

export const isPickup = (order: Order) => order.delivery === "local";
