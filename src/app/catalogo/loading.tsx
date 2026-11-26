import { AdminShell } from "@/shared/layout/AdminShell";
import { CatalogSkeleton } from "@/features/catalog";

export default function Loading() {
  return (
    <AdminShell active="catalogo">
      <CatalogSkeleton />
    </AdminShell>
  );
}
