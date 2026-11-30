import type { CatalogCategory } from "../types";

/** Pestañas del catálogo: filtran por unidad de medida (PZ, KG, L). */
export const CATALOG_CATEGORIES: CatalogCategory[] = [
  { id: "todos", label: "Todos" },
  { id: "piezas", label: "Piezas / Panadería" },
  { id: "kilo", label: "Por Kilo / Galletas" },
  { id: "litro", label: "Por Litro / Jarabes y Bases" },
];
