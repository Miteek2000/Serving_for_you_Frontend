import type { Product } from "@/features/catalog/types";
import type { Order } from "../types";
import { formatPickupDate } from "./order.dates";

export type ManualLine = { productId: string; qty: number };

type ManualOrderInput = {
  id: string;
  cliente: string;
  fechaEntrega: string;
  lines: ManualLine[];
  products: Product[];
};

export function nextOrderId(ids: string[]) {
  const last = ids.reduce((max, id) => Math.max(max, Number(id.replace(/\D/g, "")) || 0), 0);
  return `#PED-${last + 1}`;
}

export function toManualOrder({ id, cliente, fechaEntrega, lines, products }: ManualOrderInput): Order {
  const items = lines.flatMap((line) => {
    const product = products.find((item) => item.id === line.productId);
    return product
      ? [{ qty: `${line.qty}x`, name: product.name, detail: `${product.sizeLabel} • ${product.unitLabel}` }]
      : [];
  });
  const units = lines.reduce((sum, line) => sum + line.qty, 0);

  return {
    id,
    status: "preparacion",
    storeName: cliente.trim(),
    branch: "Venta directa en local",
    addressLabel: "ENTREGA EN LOCAL",
    address: `Recoge en el local · ${formatPickupDate(fechaEntrega)}`,
    delivery: "local",
    pickupDate: fechaEntrega,
    manifestTitle: "MANIFIESTO DE PRODUCCIÓN",
    manifestNote: `Total: ${units} unidades`,
    items,
  };
}
