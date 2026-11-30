import type { Product } from "@/features/catalog/types";
import type { Batch, BatchApi, BatchTone, Vigencia } from "../types";
import { daysFromToday, formatDate, toDateInputValue } from "./batch.dates";

const VIGENCIA: Record<Vigencia, { tone: BatchTone; label: string }> = {
  VENCIDO: { tone: "critical", label: "Vencido" },
  ULTIMAS_HORAS: { tone: "critical", label: "Últimas horas" },
  CONSUMO_RAPIDO: { tone: "rapid", label: "Consumo rápido" },
  FRESCURA_OPTIMA: { tone: "fresh", label: "Frescura óptima" },
  LARGA_VIDA: { tone: "long", label: "Larga vida" },
};

const UNIT: Record<string, { noun: string; suffix: string }> = {
  PZ: { noun: "piezas", suffix: "" },
  KG: { noun: "kg", suffix: " kg" },
  L: { noun: "Litros", suffix: " L" },
};

const PRODUCT_UNIT: Record<Product["category"], string> = { piezas: "pzs", kilo: "kg", litro: "L" };

/** Etiqueta corta de la unidad (pzs, kg, L) del producto elegido en el formulario. */
export const unitBadge = (product?: Product) => PRODUCT_UNIT[product?.category ?? "piezas"];

function dayNote(days: number) {
  if (days < 0) return "(vencido)";
  if (days === 0) return "(hoy)";
  if (days === 1) return "(mañana)";
  return `(en ${days} días)`;
}

const capitalize = (text: string) => text.charAt(0) + text.slice(1).toLowerCase();

/** Lote de la API → fila de la tabla. */
export function fromApi(api: BatchApi): Batch {
  const vigencia = VIGENCIA[api.vigencia] ?? VIGENCIA.LARGA_VIDA;
  const unit = UNIT[api.producto.unidad_medida] ?? UNIT.PZ;
  const day = toDateInputValue(new Date(api.caducidad));
  const size = api.producto.tamano ? ` (${capitalize(api.producto.tamano)})` : "";

  return {
    id: api.codigo_lote,
    apiId: api.id_stock,
    productName: `${api.producto.nombre}${size}`,
    spec: api.producto.descripcion_producto || api.producto.codigo_generado,
    tone: vigencia.tone,
    statusLabel: vigencia.label,
    expiryText: `${formatDate(day)} ${dayNote(daysFromToday(day))}`,
    availableText: `${api.stock} ${unit.noun} disponibles`,
    ratioText: `${api.stock} de ${api.cantidad_inicial}${unit.suffix} (${api.porcentaje_disponible}%)`,
    percent: api.porcentaje_disponible,
  };
}

export const unitNoun = (unidad: string) => (UNIT[unidad] ?? UNIT.PZ).noun;

export const caducidadToInput = (iso: string) => toDateInputValue(new Date(iso));

/** La fecha elegida (AAAA-MM-DD) se manda como fin de ese día, en formato ISO UTC. */
export function caducidadToIso(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day, 23, 59, 59).toISOString();
}
