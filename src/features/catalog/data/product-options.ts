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