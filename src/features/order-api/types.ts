export type EstatusApi = "PENDIENTE" | "POR_VALIDAR" | "EN_PROCESO" | "EN_ENVIO" | "ENTREGADO" | "CANCELADO";
export type EstadoCobroApi =
  | "ANTICIPO_PENDIENTE"
  | "ANTICIPO_POR_CONFIRMAR"
  | "PENDIENTE_LIQUIDAR"
  | "PAGADO"
  | "REEMBOLSO_PENDIENTE"
  | "REEMBOLSADO"
  | "ANTICIPO_RETENIDO"
  | "SIN_COBROS";
export type MetodoPagoApi = "TRANSFERENCIA" | "EFECTIVO";

export type LineaApi = {
  id_producto: string;
  nombre: string;
  descripcion_producto: string | null;
  tamano: string | null;
  unidad_medida: string;
  imagen_url: string;
  cantidad: number;
  precio_unitario: number;
  subtotal: number;
};

export type PagoApi = {
  id_pago: string;
  tipo: "ANTICIPO" | "FINAL";
  monto: number;
  estado: "PENDIENTE" | "POR_VALIDAR" | "CONFIRMADO" | "RECHAZADO" | "ANULADO";
  metodo: MetodoPagoApi;
  referencia: string;
  comprobante_url: string | null;
  motivo_rechazo: string | null;
  fecha_creacion: string;
  fecha_comprobante: string | null;
  fecha_validacion: string | null;
  fecha_reembolso: string | null;
  comprobante_reembolso_url: string | null;
};

export type AccionesApi = {
  subir_comprobante: boolean;
  cancelar_cliente: boolean;
  cancelar_retiene_anticipo: boolean;
  validar_anticipo: boolean;
  rechazar_anticipo: boolean;
  completar_armado: boolean;
  confirmar_entrega: boolean;
  cancelar_proveedor: boolean;
  registrar_liquidacion: boolean;
  liquidar_en_efectivo: boolean;
  registrar_reembolso: boolean;
};

export type PedidoApi = {
  id_pedido: string;
  folio: string;
  estatus: EstatusApi;
  paso: number | null;
  cliente: { id_cliente: string; nombre: string; telefono: string };
  distribuidor: {
    id_distribuidor: string;
    nombre_marca: string;
    telefono: string;
    banco: string | null;
    titular: string | null;
    clabe: string | null;
  };
  direccion_entrega: string;
  fecha_realizacion: string;
  fecha_entrega_estimada: string | null;
  fecha_entrega_real: string | null;
  fecha_cancelacion: string | null;
  cancelado_por: string | null;
  motivo_cancelacion: string | null;
  lineas: LineaApi[];
  total_unidades: number;
  total_productos: number;
  pagos: PagoApi[];
  anticipo_pagado: boolean;
  saldo_restante: number;
  cancelable_por_cliente: boolean;
  reembolso_pendiente: boolean;
  monto_por_reembolsar: number;
  anticipo_retenido: boolean;
  monto_retenido: number;
  monto_cobrado: number;
  estado_cobro: EstadoCobroApi;
  acciones: AccionesApi;
};

export type PedidosPageApi = {
  pedidos: PedidoApi[];
  conteos: Record<string, number>;
  resumen: Record<string, number>;
  page: number;
  page_size: number;
  total: number;
  total_pages: number;
};

export type ResumenCobranzaApi = {
  total_vendido_semana: number;
  anticipos_cobrados: number;
  saldos_pendientes: number;
  liquidaciones_hoy: number;
};

export type CobranzaPageApi = {
  pedidos: PedidoApi[];
  conteos: Record<string, number>;
  resumen: ResumenCobranzaApi;
  page: number;
  page_size: number;
  total: number;
  total_pages: number;
};

export type PedidoItemBody = { id_producto: string; cantidad: number };
