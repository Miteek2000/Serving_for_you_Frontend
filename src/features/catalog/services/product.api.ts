import { request } from "@/shared/lib/http";
import type { ServiceResult } from "@/shared/lib/http";
import type { EditProductValues } from "../schemas/product.schema";
import type { ProductApi, ProductsPageApi } from "../types";

const PAGE_SIZE = 50;

/** Trae todo el catálogo del distribuidor (la API pagina de 50 en 50). */
export async function fetchAllProducts(): Promise<ServiceResult<ProductApi[]>> {
  const all: ProductApi[] = [];
  for (let page = 1; ; page += 1) {
    const result = await request<ProductsPageApi>(`/api/productos?page=${page}&page_size=${PAGE_SIZE}`);
    if (!result.ok) return result;
    all.push(...result.data.productos);
    if (page >= result.data.total_pages) return { ok: true, data: all };
  }
}

export const fetchCategories = () => request<string[]>("/api/categorias");

/** POST /imagenes (tipo producto): devuelve la URL que luego se manda como imagen_url. */
export async function uploadProductImage(file: File): Promise<ServiceResult<{ url: string }>> {
  const form = new FormData();
  form.append("archivo", file);
  return request<{ url: string }>("/api/imagenes", { method: "POST", body: form });
}

type Values = Pick<
  EditProductValues,
  "nombre" | "categoria" | "unidad_medida" | "tamano" | "precio_unitario" | "descripcion_producto"
>;

const bodyFrom = (values: Values) => ({
  nombre: values.nombre,
  categoria: values.categoria,
  unidad_medida: values.unidad_medida,
  tamano: values.tamano ?? null,
  precio_unitario: values.precio_unitario,
  descripcion_producto: values.descripcion_producto ?? null,
});

export async function createProduct(values: Values, imagen: File): Promise<ServiceResult<ProductApi>> {
  const uploaded = await uploadProductImage(imagen);
  if (!uploaded.ok) return { ...uploaded, fields: { imagen: uploaded.message } };
  return request<ProductApi>("/api/productos", {
    method: "POST",
    body: { ...bodyFrom(values), imagen_url: uploaded.data.url },
  });
}

export async function updateProduct(id: string, values: Values, imagen?: File | null): Promise<ServiceResult<ProductApi>> {
  let imagen_url: string | undefined;
  if (imagen) {
    const uploaded = await uploadProductImage(imagen);
    if (!uploaded.ok) return { ...uploaded, fields: { imagen: uploaded.message } };
    imagen_url = uploaded.data.url;
  }
  return request<ProductApi>(`/api/productos/${id}`, {
    method: "PATCH",
    body: { ...bodyFrom(values), ...(imagen_url ? { imagen_url } : {}) },
  });
}

/** Desactivar o reactivar sin borrar (los productos con pedidos no se pueden eliminar). */
export const setProductActive = (id: string, activo: boolean) =>
  request<ProductApi>(`/api/productos/${id}`, { method: "PATCH", body: { activo } });

export const deleteProduct = (id: string) => request<{ ok: true }>(`/api/productos/${id}`, { method: "DELETE" });
