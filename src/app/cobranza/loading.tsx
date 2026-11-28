import { AdminShell } from "@/shared/layout/AdminShell";
import { CollectionsSkeleton } from "@/features/collections";

export default function Loading() {
  return (
    <AdminShell active="cobranza">
      <CollectionsSkeleton />
    </AdminShell>
  );
}
