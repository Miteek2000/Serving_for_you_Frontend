import type { ReactNode } from "react";
import { CirclePlus, Funnel } from "lucide-react";
import Link from "next/link";
import type { Route } from "next";
import { AdminShell } from "@/shared/layout/AdminShell";
import { BatchTable } from "./BatchTable";

/** Vista "Lotes y Caducidad". `children` permite superponer el modal de nuevo lote. */
export function BatchesView({ children }: { children?: ReactNode }) {
  return (
    <AdminShell
      active="lotes"
      sidebarWidth={288}
      compactTopbar
      searchPlaceholder="Buscar pedidos (#ORD), cafeterías, lotes o SKU..."
    >
      <main className="flex w-full flex-col items-start bg-surface px-6 pb-6 pt-[64px]">
        <div className="flex w-full flex-col items-start">
          <div className="flex w-full flex-col items-start pb-8">
            <div className="flex w-full items-center justify-between">
              <div className="flex w-[573px] shrink-0 flex-col items-start pt-1">
                <h1 className="w-full text-[32px] font-bold leading-[40px] tracking-[-0.8px] text-ink">
                  Control de Lotes y Fechas de Caducidad
                </h1>
              </div>
              <Link
                href={"/lotes/nuevo" as Route}
                className="flex items-center gap-1 rounded-lg bg-brand px-6 py-3 drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]"
              >
                <CirclePlus className="size-[15px] text-white" strokeWidth={1.75} aria-hidden />
                <span className="whitespace-nowrap text-[14px] font-medium leading-[20px] text-white">
                  Registrar Nuevo Lote de Producción
                </span>
              </Link>
            </div>
          </div>

          <div className="flex w-full flex-col items-start pb-6">
            <div className="flex w-full items-center justify-between rounded-lg bg-white p-4 drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
              <div className="flex flex-wrap items-center gap-1">
                <button
                  type="button"
                  className="rounded-[4px] bg-[#ffdbca] px-4 py-2 text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-[#331200]"
                >
                  Todos los Lotes (24)
                </button>
                <button
                  type="button"
                  className="flex items-center gap-[6px] rounded-[4px] bg-surface-low px-4 py-2"
                >
                  <span className="size-2 rounded-xl bg-[#ba1a1a]" />
                  <span className="whitespace-pre text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink-muted">
                    {"Caducidad Crítica "}
                  </span>
                  <span className="rounded-xl bg-[#ffdad6] px-[6px] text-[10px] font-bold leading-[16px] tracking-[0.12px] text-[#93000a]">
                    2
                  </span>
                </button>
                <button
                  type="button"
                  className="rounded-[4px] bg-surface-low px-4 py-2 text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink-muted"
                >
                  Por Agotarse (3)
                </button>
              </div>
              <div className="relative w-[256px]">
                <Funnel
                  className="pointer-events-none absolute left-[11.33px] top-1/2 size-3 -translate-y-1/2 text-placeholder"
                  aria-hidden
                />
                <input
                  type="text"
                  placeholder="Filtrar por lote o SKU..."
                  className="h-[36px] w-full rounded-[4px] bg-surface-high pl-9 pr-3 text-[12px] text-ink outline-none placeholder:text-[#9ca3af]"
                />
              </div>
            </div>
          </div>

          <div className="flex w-full flex-col items-start pb-8">
            <BatchTable />
          </div>
        </div>
      </main>
      {children}
    </AdminShell>
  );
}
