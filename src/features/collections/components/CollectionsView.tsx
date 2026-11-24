import { AdminShell } from "@/shared/layout/AdminShell";
import { CollectionsBrowser } from "./CollectionsBrowser";

export function CollectionsView() {
  return (
    <AdminShell active="cobranza">
      <main className="flex min-h-[800px] w-full flex-col items-start bg-surface px-6 pb-6 pt-[64px]">
        <CollectionsBrowser />
      </main>
    </AdminShell>
  );
}