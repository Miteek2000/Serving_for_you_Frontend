import { PRODUCT_SIZES, PRODUCT_UNITS } from "../data/product-options";
import type {
  ProductCategoryOption,
  ProductSizeOption,
  ProductUnitOption,
} from "../data/product-options";
import type { EditProductValues } from "../schemas/product.schema";
import type { CategoryId, Product } from "../types";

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

export function toProduct(
  values: EditProductValues,
  options: { id?: string; image?: string } = {},
): Product {
  const unit = UNIT_INFO[values.unidad_medida as ProductUnitOption];
  const size = values.tamano;
  const image = values.imagen ? URL.createObjectURL(values.imagen) : options.image;
  if (!image) throw new Error("El producto necesita una imagen");

  return {
    id: options.id ?? crypto.randomUUID(),
    categoria: values.categoria as ProductCategoryOption,
    category: unit.category,
    name: values.nombre,
    description: values.descripcion_producto ?? "",
    sizeLabel: size ?? values.unidad_medida,
    sizeDotColor: (size && SIZE_DOT_COLOR[size]) || DEFAULT_DOT_COLOR,
    unitLabel: unit.label,
    price: `$${values.precio_unitario.toLocaleString("es-MX", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`,
    priceUnit: unit.priceUnit,
    image,
  };
}


export type ProductFormDefaults = {
  nombre: string;
  categoria: ProductCategoryOption | null;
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
  const unit = product.unitLabel.split(" ")[0];
  const size = product.sizeLabel;

  return {
    nombre: product.name,
    categoria: product.categoria ?? null,
    unidad_medida: PRODUCT_UNITS.some((u) => u.value === unit) ? (unit as ProductUnitOption) : null,
    tamano: PRODUCT_SIZES.some((s) => s.value === size) ? (size as ProductSizeOption) : null,
    precio_unitario: product.price.replace(/[^0-9.]/g, ""),
    descripcion_producto: product.description,
  };
}