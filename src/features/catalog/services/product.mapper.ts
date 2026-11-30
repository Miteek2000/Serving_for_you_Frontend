import { PRODUCT_SIZES, PRODUCT_UNITS } from "../data/product-options";
import type { ProductSizeOption, ProductUnitOption } from "../data/product-options";
import type { CategoryId, Product, ProductApi } from "../types";

const UNIT_INFO: Record<ProductUnitOption, { category: CategoryId; label: string; priceUnit: string }> = {
  PZ: { category: "piezas", label: "PZ (Pieza)", priceUnit: "MXN / u" },
  KG: { category: "kilo", label: "KG (Kilo)", priceUnit: "MXN / kg" },
  L: { category: "litro", label: "L (Litro)", priceUnit: "MXN / L" },
};

const SIZE_DOT_COLOR: Record<string, string> = {
  GRANDE: "#b45309",
  MEDIANO: "#75584e",
  PEQUEÑO: "#897267",
};
const DEFAULT_DOT_COLOR = "#004cca";

const isUnit = (value: string): value is ProductUnitOption => PRODUCT_UNITS.some((unit) => unit.value === value);
const isSize = (value: string | null): value is ProductSizeOption => PRODUCT_SIZES.some((size) => size.value === value);

/** Producto de la API → el modelo que usan las vistas. */
export function fromApi(api: ProductApi): Product {
  const unit: ProductUnitOption = isUnit(api.unidad_medida) ? api.unidad_medida : "PZ";
  const info = UNIT_INFO[unit];
  const size = isSize(api.tamano) ? api.tamano : null;

  return {
    id: api.id_producto,
    categoria: api.categoria,
    category: info.category,
    name: api.nombre,
    description: api.descripcion_producto ?? "",
    sizeLabel: size ?? unit,
    sizeDotColor: (size && SIZE_DOT_COLOR[size]) || DEFAULT_DOT_COLOR,
    unitLabel: info.label,
    price: `$${api.precio_unitario.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
    priceUnit: info.priceUnit,
    image: api.imagen_url,
    unit,
    size,
    priceValue: api.precio_unitario,
    active: api.activo,
    stock: api.stock_disponible ?? 0,
    code: api.codigo_generado,
  };
}

export type ProductFormDefaults = {
  nombre: string;
  categoria: string | null;
  unidad_medida: ProductUnitOption | null;
  tamano: ProductSizeOption | null;
  precio_unitario: string;
  descripcion_producto: string;
};

export const EMPTY_FORM_DEFAULTS: ProductFormDefaults = {
  nombre: "",
  categoria: null,
  unidad_medida: null,
  tamano: null,
  precio_unitario: "",
  descripcion_producto: "",
};

export function toFormDefaults(product: Product): ProductFormDefaults {
  return {
    nombre: product.name,
    categoria: product.categoria || null,
    unidad_medida: product.unit,
    tamano: product.size,
    precio_unitario: String(product.priceValue),
    descripcion_producto: product.description,
  };
}
