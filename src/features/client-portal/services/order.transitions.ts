import type { Cart, ClientOrder } from "../types";
import { canCancel, canUploadProof } from "./order.rules";

type NewOrderInput = { id: string; cart: Cart; address: string; placedAt: string };

export function createOrder({ id, cart, address, placedAt }: NewOrderInput): ClientOrder {
  const distributor = cart.distributor!;
  return {
    id,
    distributorId: distributor.id,
    distributorName: distributor.name,
    stage: "PENDIENTE",
    address: address.trim(),
    lines: cart.lines,
    advance: { status: "PENDIENTE", percent: distributor.advancePercent },
    placedAt,
  };
}

export function attachProof(order: ClientOrder, proofName: string): ClientOrder {
  if (!canUploadProof(order)) return order;
  return {
    ...order,
    stage: "POR_VALIDAR",
    advance: { ...order.advance, status: "POR_VALIDAR", proofName, rejectReason: undefined },
  };
}

export function cancelByClient(order: ClientOrder, motivo?: string): ClientOrder {
  if (!canCancel(order)) return order;
  return { ...order, stage: "CANCELADO", cancelledBy: "CLIENTE", cancelReason: motivo?.trim() || undefined };
}
