import { AdminShell } from "@/shared/layout/AdminShell";
import { PayoutSkeleton } from "@/features/payout";

export default function Loading() {
  return (
    <AdminShell active="cobro">
      <PayoutSkeleton />
    </AdminShell>
  );
}
