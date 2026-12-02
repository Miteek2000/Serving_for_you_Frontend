import { request } from "@/shared/lib/http";
import type { ServiceResult } from "@/shared/lib/http";
import type {
  CobranzaPageApi,
  MetodoPagoApi,
  PedidoApi,
  PedidoItemBody,
  PedidosPageApi,
  ResumenCobranzaApi,
} from "../types";

const PAGE_SIZE = 50;

async function loadAll<TPage extends { pedidos: PedidoApi[]; total_pages: number }>(
  path: string,
  params: Record<string, string>,
): Promise<ServiceResult<{ pedidos: PedidoApi[]; last: TPage }>> {
  const pedidos: PedidoApi[] = [];
  for (let page = 1; ; page += 1) {
    const query = new URLSearchParams({ ...params, page: String(page), page_size: String(PAGE_SIZE) });
    const result = await request<TPage>(`${path}?${query.toString()}`);
    if (!result.ok) return result;
    pedidos.push(...result.data.pedidos);
    if (page >= result.data.total_pages) return { ok: true, data: { pedidos, last: result.data } };
  }
}

export async function fetchMisPedidos(): Promise<ServiceResult<PedidoApi[]>> {
  const all: PedidoApi[] = [];
  for (const tab of ["activos", "entregados", "cancelados"]) {
    const result = await loadAll<PedidosPageApi>("/api/mis-pedidos", { tab });
    if (!result.ok) return result;
    all.push(...result.data.pedidos);
  }
  return { ok: true, data: all };
}

export async function fetchPedidosDistribuidor(): Promise<ServiceResult<PedidoApi[]>> {
  const result = await loadAll<PedidosPageApi>("/api/pedidos", { tab: "todos" });
  return result.ok ? { ok: true, data: result.data.pedidos } : result;
}

export async function fetchCobranza(): Promise<ServiceResult<{ pedidos: PedidoApi[]; resumen: ResumenCobranzaApi }>> {
  const result = await loadAll<CobranzaPageApi>("/api/cobranza", { tab: "todos" });
  return result.ok ? { ok: true, data: { pedidos: result.data.pedidos, resumen: result.data.last.resumen } } : result;
}

export const createPedido = (body: { id_distribuidor: string; direccion_entrega: string; items: PedidoItemBody[] }) =>
  request<PedidoApi>("/api/pedidos", { method: "POST", body });

export const cancelPedido = (id: string, motivo?: string, aceptoRetencion = false) =>
  request<PedidoApi>(`/api/pedidos/${id}/cancelar`, {
    method: "POST",
    body: { motivo: motivo?.trim() || null, acepto_retencion: aceptoRetencion },
  });

export async function uploadComprobante(file: File): Promise<ServiceResult<{ url: string }>> {
  const form = new FormData();
  form.append("archivo", file);
  return request<{ url: string }>("/api/imagenes/comprobante", { method: "POST", body: form });
}

async function withProof(file: File, send: (url: string) => Promise<ServiceResult<PedidoApi>>) {
  const uploaded = await uploadComprobante(file);
  if (!uploaded.ok) return uploaded;
  return send(uploaded.data.url);
}

export const sendAnticipoProof = (id: string, file: File) =>
  withProof(file, (url) =>
    request<PedidoApi>(`/api/pedidos/${id}/anticipo/comprobante`, { method: "POST", body: { comprobante_url: url } }),
  );

export const validateAnticipo = (id: string, fechaEntregaEstimada: string) =>
  request<PedidoApi>(`/api/pedidos/${id}/anticipo/validar`, {
    method: "POST",
    body: { fecha_entrega_estimada: fechaEntregaEstimada },
  });

export const rejectAnticipo = (id: string, motivo: string) =>
  request<PedidoApi>(`/api/pedidos/${id}/anticipo/rechazar`, { method: "POST", body: { motivo } });

export async function settleOrder(id: string, metodo: MetodoPagoApi, file?: File | null) {
  const send = (url: string | null) =>
    request<PedidoApi>(`/api/pedidos/${id}/liquidacion`, { method: "POST", body: { metodo, comprobante_url: url } });
  return file ? withProof(file, send) : send(null);
}

export const refundOrder = (id: string, file: File) =>
  withProof(file, (url) =>
    request<PedidoApi>(`/api/pedidos/${id}/reembolso`, { method: "POST", body: { comprobante_url: url } }),
  );

export const completeAssembly = (id: string) =>
  request<PedidoApi>(`/api/pedidos/${id}/completar-armado`, { method: "POST" });

export const confirmDelivery = (id: string) =>
  request<PedidoApi>(`/api/pedidos/${id}/confirmar-entrega`, { method: "POST" });

export const cancelByProvider = (id: string, motivo: string) =>
  request<PedidoApi>(`/api/pedidos/${id}/cancelar-proveedor`, { method: "POST", body: { motivo } });

export const createManualOrder = (body: { correo_cliente: string; direccion_entrega: string; items: PedidoItemBody[] }) =>
  request<PedidoApi>("/api/pedidos/manual", { method: "POST", body });

export const createCounterSale = (body: {
  correo_cliente?: string | null;
  direccion_entrega?: string;
  items: PedidoItemBody[];
  metodo: MetodoPagoApi;
  comprobante_url?: string | null;
}) => request<PedidoApi>("/api/pedidos/manual-cobro-unico", { method: "POST", body });
