export type NavKey = "pedidos" | "catalogo" | "lotes" | "cobranza";

export const NAV_ITEMS: { key: NavKey; label: string; href: string }[] = [
  { key: "catalogo", label: "Catálogo de Repostería", href: "/catalogo" },
  { key: "pedidos", label: "Pedidos en Curso", href: "/pedidos" },
  { key: "lotes", label: "Lotes y Caducidades", href: "/lotes" },
  { key: "cobranza", label: "Cobranza y Anticipos", href: "/cobranza" },
];
