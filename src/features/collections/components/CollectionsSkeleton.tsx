import { LoadingRegion } from "@/shared/components/Skeleton";
import {
  AdminPageSkeleton,
  CardListSkeleton,
  FiltersSkeleton,
  HeaderSkeleton,
  MetricsSkeleton,
} from "@/shared/components/skeletons";

export function CollectionsSkeleton() {
  return (
    <AdminPageSkeleton>
      <LoadingRegion label="Cargando cobranza" className="flex w-full flex-col gap-6">
        <HeaderSkeleton />
        <MetricsSkeleton count={4} />
        <FiltersSkeleton chips={4} search={false} />
        <CardListSkeleton count={2} height="h-[180px]" />
      </LoadingRegion>
    </AdminPageSkeleton>
  );
}
