import type { ClientOrder } from "../types";

export const SEED_ORDERS: ClientOrder[] = [
  {
    id: "#PED-8038",
    distributorId: "dist-boreal",
    distributorName: "Boreal Repostería Central",
    stage: "EN_ENVIO",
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
