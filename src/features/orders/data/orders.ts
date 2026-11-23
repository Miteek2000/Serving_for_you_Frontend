import type { Order, OrderFilterTab } from "../types";

export const ORDER_TABS: OrderFilterTab[] = [
  { id: "todos", label: "Todos", count: 4, active: true },
  { id: "pendiente", label: "Pendiente", count: 1 },
  { id: "envio", label: "En Envío", count: 1 },
  { id: "entregado", label: "Entregado", count: 1 },
  { id: "cancelado", label: "Cancelado", count: 1 },
];

export const ORDERS: Order[] = [
  {
    id: "#PED-8042",
    status: "preparacion",
    storeName: "Cafetería Cacao & Grano",
    branch: "Sucursal Roma Norte",
    addressLabel: "PUNTO DE ENTREGA",
    address: "Av. Álvaro Obregón 160, Col. Roma Norte, Cuauhtémoc, CDMX",
    manifestTitle: "MANIFIESTO DE PRODUCCIÓN",
    manifestNote: "Total: 55 unidades",
    items: [
      { qty: "30x", name: "Croissant Mantequilla Especial", detail: "Tamaño Grande • Caja Panadera Doble" },
      { qty: "15x", name: "Tartaleta de Frutos Rojos Silvestres", detail: "Mediano • Contenedor refrigerado individual" },
      { qty: "10x", name: "Base Tres Leches para Repostería", detail: "Botella Sellada 1 Litro Grado Gourmet" },
    ],
    cardHeight: 382,
    gridRowHeight: 309.5,
  },
  {
    id: "#PED-8038",
    status: "envio",
    storeName: "Boreal Café & Brunch",
    branch: "Sucursal Condesa",
    addressLabel: "DIRECCIÓN DE DESPACHO",
    address: "Calle Michoacán 72, Hipódromo Condesa, Cuauhtémoc, CDMX",
    manifestTitle: "CARGA de  (70 PZS)",
    items: [
      { qty: "50x", name: "Rol de Canela Brioche", detail: "Glaseado de vainilla en empaque hermético", tag: "Verificado" },
      { qty: "20x", name: "Panqué de Plátano y Nuez", detail: "Rebanadas empaquetadas individualmente", tag: "Verificado" },
    ],
    cardHeight: 293,
    gridRowHeight: 244,
  },
  {
    id: "#PED-8031",
    status: "entregado",
    storeName: "Espresso Atelier",
    branch: "Sucursal Juárez",
    addressLabel: "PUNTO DE ENTREGA",
    address: "Havre 44, Col. Juárez, Cuauhtémoc, CDMX",
    manifestTitle: "PRODUCTOS ENTREGADOS (80 PZS)",
    items: [
      { qty: "45x", name: "Scones de Arándano y Romero", detail: "Cajas de 15 piezas con separadores ecológicos", tag: "Entregado" },
      { qty: "35x", name: "Kouign-Amann Clásico", detail: "Caramelización intensa • Enfriamiento en rejilla", tag: "Entregado" },
    ],
    cardHeight: 296,
    gridRowHeight: 309.5,
  },
  {
    id: "#PED-8025",
    status: "cancelado",
    storeName: "Magnolia Panadería & Café",
    branch: "Sucursal Narvarte",
    addressLabel: "DIRECCIÓN REGISTRADA",
    address: "Av. Cuauhtémoc 512, Narvarte Poniente, Benito Juárez, CDMX",
    motive: "Motivo: Cancelado por el cliente con previo aviso antes del horneado",
    manifestTitle: "ARTÍCULOS CANCELADOS (35 PZS)",
    manifestNote: "Sin merma generada",
    items: [
      { qty: "25x", name: "Galleta de Chispas y Sal Marina", detail: "Lote cancelado antes de masa activa", tag: "Cancelado" },
      { qty: "10x", name: "Panqué Marmoleado", detail: "Orden cancelada en sistema", tag: "Cancelado" },
    ],
    gridRowHeight: 213.5,
  },
];
