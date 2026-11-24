import type { ReactNode } from "react";
import { PageHeader } from "@/shared/components/PageHeader";
import { AdminShell } from "@/shared/layout/AdminShell";
import { BatchesBrowser } from "./BatchesBrowser";
import { NewBatchButton } from "./NewBatchButton";

export function BatchesView({ children }: { children?: ReactNode }) {
  return (
    <AdminShell active="lotes">
      <main className="flex min-h-[800px] w-full flex-col items-start bg-surface px-6 pb-6 pt-[64px]">
        <div className="flex w-full flex-col items-start gap-6">
          <PageHeader
          title={
            <>
              Control de Lotes y Fechas
              <br />
              de Caducidad
            </>
          }
          action={<NewBatchButton />}
        />
          <BatchesBrowser />
        </div>
      </main>
      {children}
    </AdminShell>
  );
}