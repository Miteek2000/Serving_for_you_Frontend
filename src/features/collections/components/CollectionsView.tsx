import type { ReactNode } from "react";
import { CirclePlus } from "lucide-react";
import Link from "next/link";
import type { Route } from "next";
import { AdminShell } from "@/shared/layout/AdminShell";
import { PAYMENTS } from "../data/payments";
import { CollectionMetrics } from "./CollectionMetrics";
import { PaymentCard } from "./PaymentCard";
import { PaymentFilters } from "./PaymentFilters";

/** Vista "Cobranza y anticipos". `children` permite superponer los modales de anticipo / liquidación. */
export function CollectionsView({ children }: { children?: ReactNode }) {
  return (
    <AdminShell
      active="cobranza"
      sidebarWidth={288}
      searchPlaceholder="Buscar pedidos (#ORD), cafeterías, lotes o SKU..."
    >
      <main className="flex w-full flex-col items-start bg-surface px-6 pb-6 pt-[64px]">
        <div className="flex w-full flex-col items-start gap-8">
          <div className="flex w-full items-center justify-between">
            <div className="relative h-[103.5px] w-[512.94px] max-w-[672px] shrink-0">
              <h1 className="absolute left-0 right-0 top-[22px] whitespace-nowrap text-[24px] font-bold leading-[32px] tracking-[-0.6px] text-ink">
                Cobranza, Anticipos y Conciliación
              </h1>
              <p className="absolute left-0 right-0 top-[57.38px] whitespace-nowrap text-[14px] font-normal leading-[22.75px] text-ink-muted">
                Seguimiento financiero de pedidos: esquema 50% de anticipo para
                <br />
                producción y 50% de liquidación contra entrega física.
              </p>
            </div>
            <Link
              href={"/cobranza/anticipo" as Route}
              className="relative flex items-center gap-1 rounded-lg bg-brand px-4 py-[10px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)]"
            >
              <CirclePlus className="size-[15px] text-white" strokeWidth={1.75} aria-hidden />
              <span className="whitespace-nowrap text-center text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-white">
                Registrar Pago
              </span>
            </Link>
          </div>

          <CollectionMetrics />
          <PaymentFilters />

          <div className="flex w-full flex-col items-start gap-6">
            {PAYMENTS.map((payment) => (
              <PaymentCard key={payment.id} payment={payment} />
            ))}
          </div>
        </div>
      </main>
      {children}
    </AdminShell>
  );
}
