import type { CollectionOrder, PaymentTabInfo } from "../types";

export const PAYMENT_TABS: PaymentTabInfo[] = [
  { id: "todos", label: "Todos los Pagos" },
  { id: "pendiente_liquidar", label: "Pendiente de Liquidar" },
  { id: "pagados", label: "Completamente Pagados" },
  { id: "anticipos_por_confirmar", label: "Anticipos por Confirmar" },
];

export const COLLECTION_ORDERS: CollectionOrder[] = [
  {
    id: "ped-8042",
    folio: "#PED-8042",
    storeName: "Cafetería Cacao & Grano",
    branch: "Sucursal Roma Norte",
    stage: "EN_ENVIO",
    total: 2365,
    payments: [
      {
        type: "ANTICIPO",
        amount: 1182.5,
        status: "CONFIRMADO",
        method: "TRANSFERENCIA",
        reference: "PED-8042-ANT",
        proofName: "comprobante_spei_cacao_8042.pdf",
        proofAt: "2024-05-15T16:30:00",
        paidAt: "2024-05-15T16:45:00",
      },
      { type: "FINAL", amount: 1182.5, status: "PENDIENTE", reference: "PED-8042-LIQ" },
    ],
  },
  {
    id: "ped-8031",
    folio: "#PED-8031",
    storeName: "Espresso Atelier",
    branch: "Sucursal Juárez",
    stage: "ENTREGADO",
    total: 3450,
    payments: [
      {
        type: "ANTICIPO",
        amount: 1725,
        status: "CONFIRMADO",
        method: "TRANSFERENCIA",
        reference: "PED-8031-ANT",
        proofName: "comprobante_spei_espresso_8031.pdf",
        proofAt: "2024-05-15T16:30:00",
        paidAt: "2024-05-15T16:40:00",
      },
      {
        type: "FINAL",
        amount: 1725,
        status: "CONFIRMADO",
        method: "EFECTIVO",
        reference: "PED-8031-LIQ",
        paidAt: "2024-05-16T11:20:00",
      },
    ],
  },
  {
    id: "ped-8050",
    folio: "#PED-8050",
    storeName: "Boreal Café & Brunch",
    branch: "Sucursal Condesa",
    stage: "POR_VALIDAR",
    total: 1840,
    payments: [
      {
        type: "ANTICIPO",
        amount: 920,
        status: "POR_VALIDAR",
        method: "TRANSFERENCIA",
        reference: "PED-8050-ANT",
        proofName: "comprobante_spei_boreal_8050.pdf",
        proofAt: "2024-05-17T09:10:00",
      },
      { type: "FINAL", amount: 920, status: "PENDIENTE", reference: "PED-8050-LIQ" },
    ],
  },
];