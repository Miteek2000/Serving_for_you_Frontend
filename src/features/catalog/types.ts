export type ProductUnit = "u" | "L" | "kg";

export type Product = {
  id: string;
  name: string;
  description: string;
  /** Etiqueta de tamaño/presentación mostrada en la insignia blanca (ej. GRANDE, KG) */
  sizeLabel: string;
  /** Color del punto de la insignia de tamaño */
  sizeDotColor: string;
  /** Unidad de medida mostrada en la insignia oscura (ej. PZ (Pieza)) */
  unitLabel: string;
  price: string;
  priceUnit: string;
  image: string;
};

export type CatalogCategory = {
  id: string;
  label: string;
  active?: boolean;
};
