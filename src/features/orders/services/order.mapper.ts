import type { PedidoApi } from "@/features/order-api";
import type { Order, OrderItem, OrderStatus } from "../types";

const STATUS: Record<PedidoApi["estatus"], OrderStatus> = {
  PENDIENTE: "preparacion",
  POR_VALIDAR: "preparacion",
  EN_PROCESO: "preparacion",
  EN_ENVIO: "envio",
  ENTREGADO: "entregado",
  CANCELADO: "cancelado",
};

const UNIT: Record<string, string> = { PZ: "Pieza", KG: "Kilo", L: "Litro" };

const TAG: Partial<Record<OrderStatus, string>> = { envio: "Verificado", entregado: "Entregado", cancelado: "Cancelado" };

const capitalize = (value: string) => value.charAt(0) + value.slice(1).toLowerCase();

const COUNTER_ADDRESS = "venta en mostrador";

export function orderFromApi(pedido: PedidoApi): Order {
  const status = STATUS[pedido.estatus];
  const pickup =
    pedido.direccion_entrega.toLowerCase().startsWith(COUNTER_ADDRESS) ||
    (pedido.estatus === "EN_PROCESO" && pedido.acciones.confirmar_entrega && !pedido.acciones.completar_armado);
  const pieces = pedido.lineas.reduce((sum, line) => sum + line.cantidad, 0);

  const items: OrderItem[] = pedido.lineas.map((line) => ({
    qty: `${line.cantidad}x`,
    name: line.nombre,
    detail: [line.tamano ? capitalize(line.tamano) : null, UNIT[line.unidad_medida] ?? line.unidad_medida]
      .filter(Boolean)
      .join(" • "),
    tag: TAG[status],
  }));

  const manifest =
    status === "preparacion"
      ? { title: "MANIFIESTO DE PRODUCCIÓN", note: `Total: ${pieces} unidades` }
      : status === "envio"
        ? { title: `CARGA EN RUTA (${pieces} PZS)`, note: undefined }
        : status === "entregado"
          ? { title: `PRODUCTOS ENTREGADOS (${pieces} PZS)`, note: undefined }
          : { title: `ARTÍCULOS CANCELADOS (${pieces} PZS)`, note: undefined };

  return {
    id: pedido.folio,
    apiId: pedido.id_pedido,
    total: pedido.total_productos,
    actions: {
      assemble: pedido.acciones.completar_armado,
      deliver: pedido.acciones.confirmar_entrega,
      cancel: pedido.acciones.cancelar_proveedor,
    },
    settled: pedido.estado_cobro === "PAGADO",
    collected: pedido.monto_cobrado,
    refund: pedido.reembolso_pendiente
      ? { state: "pending", amount: pedido.monto_por_reembolsar }
      : pedido.estado_cobro === "REEMBOLSADO"
        ? { state: "done", amount: pedido.monto_cobrado }
        : undefined,
    retained: pedido.anticipo_retenido ? pedido.monto_retenido : undefined,
    status,
    storeName: pedido.cliente.nombre,
    branch: `Tel. ${pedido.cliente.telefono}`,
    addressLabel: pickup
      ? "ENTREGA EN LOCAL"
      : status === "envio"
        ? "DIRECCIÓN DE DESPACHO"
        : status === "cancelado"
          ? "DIRECCIÓN REGISTRADA"
          : "PUNTO DE ENTREGA",
    address: pedido.direccion_entrega,
    motive: pedido.motivo_cancelacion ? `Motivo: ${pedido.motivo_cancelacion}` : undefined,
    delivery: pickup ? "local" : "domicilio",
    manifestTitle: manifest.title,
    manifestNote: manifest.note,
    items,
  };
}
