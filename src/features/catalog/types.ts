import type { ProductSizeOption, ProductUnitOption } from "./data/product-options";

export type ProductUnit = "u" | "L" | "kg";

export type CategoryId = "piezas" | "kilo" | "litro";
export type CategoryFilter = "todos" | CategoryId;

/** Producto del dueño tal como lo devuelve GET /mis-productos. */
export type ProductApi = {
  id_producto: string;
  nombre: string;
  tamano: string | null;
  descripcion_producto: string | null;
  unidad_medida: string;
  precio_unitario: number;
  imagen_url: string;
  categoria: string;
  codigo_generado: string;
  activo: boolean;
  stock_disponible?: number;
};

export type ProductsPageApi = {
  productos: ProductApi[];
  page: number;
  total_pages: number;
  total: number;
};

export type Product = {
  id: string;
  category: CategoryId;
  categoria: string;
  name: string;
  description: string;
  sizeLabel: string;
  sizeDotColor: string;
  unitLabel: string;
  price: string;
  priceUnit: string;
  image: string;
  /** Valores sin formato, para editar el producto. */
  unit: ProductUnitOption;
  size: ProductSizeOption | null;
  priceValue: number;
  active: boolean;
  stock: number;
  code: string;
};

export type CatalogCategory = {
  id: CategoryFilter;
  label: string;
};
