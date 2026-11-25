"use client";

import { ClientFrame } from "@/features/client-portal";
import { ClientOrdersBrowser } from "./ClientOrdersBrowser";

export function ClientOrdersView() {
  return (
    <ClientFrame active="pedidos">
      <main className="mx-auto flex w-full max-w-[1280px] flex-col gap-8 px-8 pb-12 pt-8">
        <ClientOrdersBrowser />
      </main>
    </ClientFrame>
  );
}
