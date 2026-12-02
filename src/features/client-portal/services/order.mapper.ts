import type { PagoApi, PedidoApi } from "@/features/order-api";
import type { Advance, AdvanceStatus, CartLine, ClientOrder } from "../types";

const pad = (value: number) => String(value).padStart(2, "0");

export function toLocalStamp(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const day = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  return `${day}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

const ADVANCE_STATUS: Record<PagoApi["estado"], AdvanceStatus> = {
  PENDIENTE: "PENDIENTE",
  POR_VALIDAR: "POR_VALIDAR",
  CONFIRMADO: "CONFIRMADO",
  RECHAZADO: "RECHAZADO",
  ANULADO: "PENDIENTE",
};

const fileName = (url: string | null) => (url ? decodeURIComponent(url.split("?")[0].split("/").pop() ?? "") : undefined);

function advanceOf(pedido: PedidoApi): Advance {
  const payment = pedido.pagos.filter((pago) => pago.tipo === "ANTICIPO" && pago.estado !== "ANULADO").at(-1);
  if (!payment) return { status: "PENDIENTE", percent: 0 };
  const percent = pedido.total_productos > 0 ? Math.round((payment.monto / pedido.total_productos) * 100) : 0;
  return {
    status: ADVANCE_STATUS[payment.estado],
    percent,
    amount: payment.monto,
    confirmedAt: payment.fecha_validacion ? toLocalStamp(payment.fecha_validacion) : undefined,
    reference: payment.referencia || undefined,
    proofName: fileName(payment.comprobante_url),
    rejectReason: payment.motivo_rechazo ?? undefined,
  };
}

export function clientOrderFromApi(pedido: PedidoApi): ClientOrder {
  const lines: CartLine[] = pedido.lineas.map((line) => ({
    productId: line.id_producto,
    name: line.nombre,
    description: line.descripcion_producto ?? "",
    unitPrice: line.precio_unitario,
    qty: line.cantidad,
    image: line.imagen_url,
  }));
  const settlementPayment = pedido.pagos.find((pago) => pago.tipo === "FINAL" && pago.estado === "CONFIRMADO");
  const bank = pedido.distribuidor;
  const by = pedido.cancelado_por?.toUpperCase() ?? "";
  const cancelledBy = by === "PROVEEDOR" || by.startsWith("DIST") ? "DISTRIBUIDOR" : "CLIENTE";

  return {
    id: pedido.folio,
    apiId: pedido.id_pedido,
    actions: {
      uploadProof: pedido.acciones.subir_comprobante,
      cancel: pedido.acciones.cancelar_cliente,
      cancelRetainsAdvance: pedido.acciones.cancelar_retiene_anticipo,
    },
    refundPending: pedido.reembolso_pendiente,
    advanceRetained: pedido.anticipo_retenido,
    retainedAmount: pedido.monto_retenido,
    refundAmount: pedido.monto_por_reembolsar,
    balance: pedido.saldo_restante,
    distributorBank:
      bank.clabe && bank.banco && bank.titular ? { bank: bank.banco, holder: bank.titular, clabe: bank.clabe } : undefined,
    distributorId: bank.id_distribuidor,
    distributorName: bank.nombre_marca,
    stage: pedido.estatus,
    address: pedido.direccion_entrega,
    lines,
    advance: advanceOf(pedido),
    placedAt: toLocalStamp(pedido.fecha_realizacion),
    deliveredAt: pedido.fecha_entrega_real ? toLocalStamp(pedido.fecha_entrega_real) : undefined,
    estimatedDate: pedido.fecha_entrega_estimada ? toLocalStamp(pedido.fecha_entrega_estimada) : undefined,
    settlement: settlementPayment
      ? { method: settlementPayment.metodo, reference: settlementPayment.referencia || undefined }
      : undefined,
    cancelledBy: pedido.estatus === "CANCELADO" ? cancelledBy : undefined,
    cancelReason: pedido.motivo_cancelacion ?? undefined,
  };
}
