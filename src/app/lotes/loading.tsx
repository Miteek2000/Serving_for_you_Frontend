import { AdminShell } from "@/shared/layout/AdminShell";
import { BatchesSkeleton } from "@/features/batches";

export default function Loading() {
  return (
    <AdminShell active="lotes">
      <BatchesSkeleton />
    </AdminShell>
  );
}
