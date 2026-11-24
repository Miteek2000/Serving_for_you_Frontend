export const PRODUCT_CATEGORIES = [
  "Pasteles",
  "Gelatinas y Flanes",
  "Helados",
  "Galletas",
  "Mousse y Cremas",
  "Panadería Dulce",
] as const;

export const PRODUCT_UNITS = [
  { value: "PZ", label: "PZ (Pieza individual)" },
  { value: "KG", label: "KG (Kilo)" },
  { value: "L", label: "L (Litro)" },
] as const;

export const PRODUCT_SIZES = [
  { value: "PEQUEÑO", label: "Pequeño" },
  { value: "MEDIANO", label: "Mediano" },
  { value: "GRANDE", label: "Grande" },
] as const;

export type ProductCategoryOption = (typeof PRODUCT_CATEGORIES)[number];
export type ProductUnitOption = (typeof PRODUCT_UNITS)[number]["value"];
export type ProductSizeOption = (typeof PRODUCT_SIZES)[number]["value"];


type Option = { value: string; label: string };

export const NO_SIZE = "ninguno";

export const CATEGORY_OPTIONS: Option[] = PRODUCT_CATEGORIES.map((c) => ({ value: c, label: c }));
export const UNIT_OPTIONS: Option[] = PRODUCT_UNITS.map((u) => ({ value: u.value, label: u.label }));
export const SIZE_OPTIONS: Option[] = [
  { value: NO_SIZE, label: "Sin especificar" },
  ...PRODUCT_SIZES.map((s) => ({ value: s.value, label: s.label })),
];