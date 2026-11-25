import type { ClientOrder } from "../types";

const BASE: ClientOrder[] = [
  {
    id: "#PED-8038",
    distributorId: "dist-boreal",
    distributorName: "Boreal Repostería Central",
    stage: "EN_ENVIO",
    estimatedDate: "2026-11-25",
    address: "Calle Michoacán 72, Hipódromo Condesa, Cuauhtémoc, CDMX, CP 06100",
    placedAt: "2026-11-23T16:30:00",
    advance: {
      status: "CONFIRMADO",
      percent: 50,
      confirmedAt: "2026-11-24T06:00:00",
      reference: "#TX-993821",
    },
    lines: [
      {
        productId: "rol-canela-brioche",
        name: "Rol de Canela Brioche",
        description: "Presentación caja mayoreo · Empaque 50 piezas",
        unitPrice: 28,
        qty: 50,
        image: "/images/catalog/rol-canela.png",
      },
      {
        productId: "panque-platano-nuez",
        name: "Panqué de Plátano con Nuez",
        description: "Piezas individuales envueltas grado alimenticio",
        unitPrice: 48,
        qty: 20,
        image: "/images/catalog/panque.png",
      },
    ],
  },
  {
    id: "#PED-8042",
    distributorId: "dist-madrilena",
    distributorName: "Panadería Artesanal La Madrileña",
    stage: "EN_PROCESO",
    estimatedDate: "2026-11-27",
    address: "Av. Álvaro Obregón 160, Col. Roma Norte, Cuauhtémoc, CDMX",
    placedAt: "2026-11-23T16:30:00",
    advance: {
      status: "CONFIRMADO",
      percent: 50,
      confirmedAt: "2026-11-24T06:00:00",
      reference: "#TX-993821",
    },
    lines: [
      {
        productId: "croissant-clasico-gloria",
        name: "Croissant Clásico Mantequilla Gloria",
        description: "Masa madre fermentación 48 hrs",
        unitPrice: 35,
        qty: 30,
        image: "/images/catalog/croissant.png",
      },
      {
        productId: "tartaleta-frutos-rojos",
        name: "Tartaleta Frutos Rojos Silvestres",
        description: "Base sablée artesanal",
        unitPrice: 52,
        qty: 15,
        image: "/images/catalog/tartaleta.png",
      },
      {
        productId: "base-individual-tres-leches",
        name: "Base Individual Tres Leches Café",
        description: "Infusión espresso de la casa",
        unitPrice: 53.5,
        qty: 10,
        image: "/images/catalog/tres-leches.png",
      },
    ],
  },
];

const [shipping, processing] = BASE;
const ADDRESS = shipping.address;
const SPEI = (ref: string) => ({ status: "CONFIRMADO" as const, percent: 50, reference: ref });

/** Un pedido en cada etapa para ver cómo avanza el flujo del cliente. */
const EXTRA: ClientOrder[] = [
  {
    id: "#PED-8050",
    distributorId: "dist-boreal",
    distributorName: "Boreal Repostería Central",
    stage: "PENDIENTE",
    address: ADDRESS,
    placedAt: "2026-11-25T08:10:00",
    advance: { status: "PENDIENTE", percent: 50 },
    lines: [shipping.lines[0]],
  },
  {
    id: "#PED-8049",
    distributorId: "dist-madrilena",
    distributorName: "Panadería Artesanal La Madrileña",
    stage: "POR_VALIDAR",
    address: ADDRESS,
    placedAt: "2026-11-24T18:45:00",
    advance: { status: "POR_VALIDAR", percent: 50, proofName: "comprobante_spei_8049.pdf" },
    lines: [processing.lines[0], processing.lines[1]],
  },
  {
    id: "#PED-8047",
    distributorId: "dist-boreal",
    distributorName: "Boreal Repostería Central",
    stage: "PENDIENTE",
    address: ADDRESS,
    placedAt: "2026-11-24T12:20:00",
    advance: {
      status: "RECHAZADO",
      percent: 50,
      proofName: "captura_8047.png",
      rejectReason: "El monto del comprobante no coincide con el anticipo",
    },
    lines: [shipping.lines[1]],
  },
  {
    id: "#PED-8031",
    distributorId: "dist-madrilena",
    distributorName: "Panadería Artesanal La Madrileña",
    stage: "ENTREGADO",
    address: ADDRESS,
    placedAt: "2026-11-18T09:15:00",
    deliveredAt: "2026-11-20T07:40:00",
    settlement: { method: "TRANSFERENCIA", reference: "#TX-992310" },
    estimatedDate: "2026-11-20",
    advance: { ...SPEI("#TX-991204"), confirmedAt: "2026-11-18T11:00:00" },
    lines: processing.lines,
  },
  {
    id: "#PED-8029",
    distributorId: "dist-boreal",
    distributorName: "Boreal Repostería Central",
    stage: "CANCELADO",
    address: ADDRESS,
    placedAt: "2026-11-17T15:30:00",
    cancelledBy: "DISTRIBUIDOR",
    cancelReason: "Sin existencias de masa madre para esa fecha",
    advance: { ...SPEI("#TX-990871"), confirmedAt: "2026-11-17T17:00:00" },
    lines: [shipping.lines[0]],
  },
  {
    id: "#PED-8026",
    distributorId: "dist-madrilena",
    distributorName: "Panadería Artesanal La Madrileña",
    stage: "CANCELADO",
    address: ADDRESS,
    placedAt: "2026-11-16T10:00:00",
    cancelledBy: "CLIENTE",
    cancelReason: "Cambié la fecha del evento",
    advance: { status: "PENDIENTE", percent: 50 },
    lines: [processing.lines[2]],
  },
];

export const SEED_ORDERS: ClientOrder[] = [
  EXTRA[0],
  EXTRA[1],
  EXTRA[2],
  processing,
  shipping,
  ...EXTRA.slice(3),
];
