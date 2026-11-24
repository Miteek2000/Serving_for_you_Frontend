import type { ProductUnitOption } from "../data/product-options";
import type { CreateProductValues } from "../schemas/product.schema";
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

export function toProduct(values: CreateProductValues): Product {
  const unit = UNIT_INFO[values.unidad_medida as ProductUnitOption];
  const size = values.tamano;

  return {
    id: crypto.randomUUID(),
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
    image: URL.createObjectURL(values.imagen),
  };
}