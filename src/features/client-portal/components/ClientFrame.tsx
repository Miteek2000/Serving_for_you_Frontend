"use client";

import type { ReactNode } from "react";
import { ClientShell } from "@/shared/layout/ClientShell";
import type { ClientNavKey } from "@/shared/layout/ClientHeader";
import { formatMoney } from "@/shared/lib/money";
import { useClientPortal } from "../context/ClientPortalProvider";
import { STORE_PRODUCTS } from "../data/products";
import { linesTotal } from "../services/cart.rules";

type ClientFrameProps = { active: ClientNavKey; hideCart?: boolean; children: ReactNode };

export function ClientFrame({ active, hideCart = false, children }: ClientFrameProps) {
  const { profile, orders, cart } = useClientPortal();
  const inRoute = orders.filter((order) => order.stage === "EN_ENVIO").length;
  const count = cart.lines.length;

  const cartInfo =
    !hideCart && cart.distributor && count > 0
      ? {
          label: `${count} ${count === 1 ? "producto" : "productos"} · ${formatMoney(linesTotal(cart.lines))} MXN`,
          href: `/distribuidores/${cart.distributor.id}`,
        }
      : null;

  return (
    <ClientShell
      active={active}
      user={profile}
      catalogCount={STORE_PRODUCTS.length}
      shippingCount={inRoute}
      cart={cartInfo}
    >
      {children}
    </ClientShell>
  );
}
