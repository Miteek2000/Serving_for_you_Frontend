import { Plus } from "lucide-react";
import { AdminShell } from "@/shared/layout/AdminShell";
import { ORDERS } from "../data/orders";
import { OrderCard } from "./OrderCard";
import { OrderFilters } from "./OrderFilters";
import { OrderMetrics } from "./OrderMetrics";

/** Vista "Pedidos en curso" */
export function OrdersView() {
  return (
    <AdminShell
      active="pedidos"
      sidebarWidth={288}
      searchPlaceholder="Buscar pedidos (#ORD), cafeterías, lotes o SKU..."
    >
      <main className="flex w-full flex-col items-start bg-surface px-6 pb-6 pt-[64px]">
        <div className="flex w-full flex-col items-start gap-8">
          <div className="flex w-full items-end justify-between">
            <div className="flex max-w-[768px] flex-col items-start gap-1">
              <h1 className="whitespace-pre text-[24px] font-bold leading-[32px] tracking-[-0.6px] text-ink">
                {"Pedidos en Curso "}
              </h1>
              <p className="whitespace-nowrap text-[14px] font-normal leading-[20px] text-ink-muted">
                Control de estados de pedidos: preparación, en envio y entregado.
              </p>
            </div>
            <div className="flex flex-col items-start justify-center pr-[65.03px]">
              <button
                type="button"
                className="flex items-center gap-1 rounded-lg bg-brand-accent px-4 py-[10px] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]"
              >
                <Plus className="size-[10.467px] text-white" strokeWidth={2.5} aria-hidden />
                <span className="whitespace-nowrap text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-white">
                  Generar Orden Manual
                </span>
              </button>
            </div>
          </div>

          <OrderMetrics />
          <OrderFilters />

          <div className="flex w-full flex-col items-start gap-6">
            {ORDERS.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        </div>
      </main>
    </AdminShell>
  );
}
