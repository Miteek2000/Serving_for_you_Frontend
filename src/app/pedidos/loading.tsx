import { AdminShell } from "@/shared/layout/AdminShell";
import { OrdersSkeleton } from "@/features/orders";

export default function Loading() {
  return (
    <AdminShell active="pedidos">
      <OrdersSkeleton />
    </AdminShell>
  );
}
