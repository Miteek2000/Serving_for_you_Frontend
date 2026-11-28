"use client";

import { ClientFrame, ClientMain } from "@/features/client-portal";
import { ClientOrdersBrowser } from "./ClientOrdersBrowser";

export function ClientOrdersView() {
  return (
    <ClientFrame active="pedidos">
      <ClientMain>
        <ClientOrdersBrowser />
      </ClientMain>
    </ClientFrame>
  );
}
