import type { PedidoApi } from "@/features/order-api";
import type { BillingState, CollectionOrder, Payment } from "../types";

const BILLING: Record<PedidoApi["estado_cobro"], BillingState> = {
  ANTICIPO_PENDIENTE: "ANTICIPO_PENDIENTE",
  ANTICIPO_POR_CONFIRMAR: "ANTICIPO_POR_CONFIRMAR",
  PENDIENTE_LIQUIDAR: "PENDIENTE_LIQUIDAR",
  PAGADO: "PAGADO",
  REEMBOLSO_PENDIENTE: "REEMBOLSO_PENDIENTE",
  REEMBOLSADO: "REEMBOLSADO",
  ANTICIPO_RETENIDO: "ANTICIPO_RETENIDO",
  SIN_COBROS: "ANTICIPO_PENDIENTE",
};

const pad = (value: number) => String(value).padStart(2, "0");

export function toLocalStamp(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const day = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  return `${day}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

const fileName = (url: string | null) => (url ? decodeURIComponent(url.split("?")[0].split("/").pop() ?? "") : undefined);

function paymentFromApi(pago: PedidoApi["pagos"][number]): Payment {
  return {
    type: pago.tipo,
    amount: pago.monto,
    status: pago.estado === "ANULADO" ? "PENDIENTE" : pago.estado,
    method: pago.metodo,
    reference: pago.referencia,
    proofName: fileName(pago.comprobante_url),
    proofUrl: pago.comprobante_url ?? undefined,
    refundProofUrl: pago.comprobante_reembolso_url ?? undefined,
    proofAt: pago.fecha_comprobante ? toLocalStamp(pago.fecha_comprobante) : undefined,
    paidAt: pago.fecha_validacion ? toLocalStamp(pago.fecha_validacion) : undefined,
    rejectionReason: pago.motivo_rechazo ?? undefined,
  };
}

export function collectionOrderFromApi(pedido: PedidoApi): CollectionOrder {
  return {
    id: pedido.id_pedido,
    folio: pedido.folio,
    storeName: pedido.cliente.nombre,
    branch: `Tel. ${pedido.cliente.telefono}`,
    stage: pedido.estatus,
    total: pedido.total_productos,
    deliveryDate: pedido.fecha_entrega_estimada ?? undefined,
    payments: pedido.pagos.filter((pago) => pago.estado !== "ANULADO").map(paymentFromApi),
    billing: BILLING[pedido.estado_cobro],
    refundAmount: pedido.monto_por_reembolsar,
    actions: {
      validate: pedido.acciones.validar_anticipo,
      reject: pedido.acciones.rechazar_anticipo,
      settle: pedido.acciones.registrar_liquidacion,
      settleCash: pedido.acciones.liquidar_en_efectivo,
      refund: pedido.acciones.registrar_reembolso,
    },
  };
}
