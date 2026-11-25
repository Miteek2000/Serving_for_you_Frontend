import type { Product } from "@/features/catalog/types";
import type { Batch, BatchTone } from "../types";
import { codeDateStamp, daysFromToday, formatDate } from "./batch.dates";

function vigenciaFor(days: number): { tone: BatchTone; statusLabel: string; note: string } {
  if (days <= 0) return { tone: "critical", statusLabel: "Vence hoy", note: "(hoy)" };
  if (days === 1) return { tone: "rapid", statusLabel: "Vence mañana", note: "(mañana)" };
  if (days <= 7) return { tone: "fresh", statusLabel: "Fresco", note: `(en ${days} días)` };
  return { tone: "long", statusLabel: "Larga duración", note: `(en ${days} días)` };
}

const UNIT: Record<Product["category"], { badge: string; noun: string; suffix: string }> = {
  piezas: { badge: "pzs", noun: "piezas", suffix: "" },
  kilo: { badge: "kg", noun: "kg", suffix: " kg" },
  litro: { badge: "L", noun: "Litros", suffix: " L" },
};

export const unitBadge = (product?: Product) => UNIT[product?.category ?? "piezas"].badge;

export function nextBatchCode(existingIds: string[]) {
  const base = `#LT-${codeDateStamp()}`;
  if (!existingIds.includes(base)) return base;
  let suffix = 2;
  while (existingIds.includes(`${base}-${suffix}`)) suffix += 1;
  return `${base}-${suffix}`;
}

type NewBatchInput = {
  product: Product;
  stock: number;
  caducidad: string;
  code: string;
};

export function toBatch({ product, stock, caducidad, code }: NewBatchInput): Batch {
  const state = vigenciaFor(daysFromToday(caducidad));
  const unit = UNIT[product.category];

  return {
    id: code,
    productName: product.name,
    spec: product.description || product.unitLabel,
    tone: state.tone,
    statusLabel: state.statusLabel,
    expiryText: `${formatDate(caducidad)} ${state.note}`,
    availableText: `${stock} ${unit.noun} disponibles`,
    ratioText: `${stock} de ${stock}${unit.suffix} (100%)`,
    percent: 100,
  };
}