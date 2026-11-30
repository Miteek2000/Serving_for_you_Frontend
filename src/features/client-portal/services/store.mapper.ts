import type { DistributorApi, DistributorRef, StoreProduct, StoreProductApi } from "../types";

const UNIT: Record<string, { label: string; price: string }> = {
  PZ: { label: "Pieza", price: "pz" },
  KG: { label: "Kilo", price: "kg" },
  L: { label: "Litro", price: "L" },
};

const capitalize = (value: string) => value.charAt(0) + value.slice(1).toLowerCase();

export const distributorFromApi = (api: DistributorApi): DistributorRef => ({
  id: api.id_distribuidor,
  name: api.nombre_marca,
  advancePercent: api.porcentaje_anticipo,
  manager: api.nombre_encargado,
  address: api.direccion_local,
  image: api.imagen_url ?? undefined,
});

export function storeProductFromApi(api: StoreProductApi, distributorId: string): StoreProduct {
  const unit = UNIT[api.unidad_medida] ?? UNIT.PZ;
  return {
    id: api.id_producto,
    distributorId,
    name: api.nombre,
    description: api.descripcion_producto ?? "",
    sizeLabel: api.tamano ? capitalize(api.tamano) : unit.label,
    unitLabel: unit.label,
    priceUnit: unit.price,
    price: api.precio_unitario,
    image: api.imagen_url,
    stock: api.stock_disponible,
  };
}
