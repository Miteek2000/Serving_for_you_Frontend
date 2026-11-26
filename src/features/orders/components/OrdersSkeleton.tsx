import { LoadingRegion } from "@/shared/components/Skeleton";
import {
  AdminPageSkeleton,
  CardListSkeleton,
  FiltersSkeleton,
  HeaderSkeleton,
  MetricsSkeleton,
} from "@/shared/components/skeletons";

export function OrdersSkeleton() {
  return (
    <AdminPageSkeleton>
      <LoadingRegion label="Cargando pedidos" className="flex w-full flex-col gap-6">
        <HeaderSkeleton />
        <MetricsSkeleton count={3} height="h-[187px]" />
        <FiltersSkeleton chips={4} />
        <CardListSkeleton count={2} />
      </LoadingRegion>
    </AdminPageSkeleton>
  );
}
