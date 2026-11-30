import type { ReactNode } from "react";
import { AdminShell } from "@/shared/layout/AdminShell";
import { CatalogBrowser } from "./CatalogBrowser";

export function CatalogView({ children }: { children?: ReactNode }) {
  return (
      <AdminShell active="catalogo">
      <main className="flex min-h-[800px] w-full flex-col items-start bg-surface px-4 pb-6 pt-[64px] sm:px-6">
        <div className="flex w-full flex-col items-start">
          <CatalogBrowser />
        </div>
      </main>
      {children}
    </AdminShell>
  );
}