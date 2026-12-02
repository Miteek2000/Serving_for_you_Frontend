import type { ReactNode } from "react";
import { PageHeader } from "@/shared/components/PageHeader";
import { AdminShell } from "@/shared/layout/AdminShell";
import { NewOrderButton } from "./NewOrderButton";
import { OrdersBrowser } from "./OrdersBrowser";

export function OrdersView({ children }: { children?: ReactNode }) {
  return (
    <AdminShell active="pedidos">
      <main className="flex min-h-[800px] w-full flex-col items-start bg-surface px-4 pb-6 pt-[64px] sm:px-6">
        <div className="flex w-full flex-col items-start gap-7">
          <PageHeader
            title="Pedidos en Curso"
            description="Control de estados de pedidos: preparación, en envío y entregado."
            action={<NewOrderButton />}
          />
          <OrdersBrowser />
        </div>
      </main>
      {children}
    </AdminShell>
  );
}