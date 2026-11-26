import { LoadingRegion } from "@/shared/components/Skeleton";
import { AdminPageSkeleton, FiltersSkeleton, HeaderSkeleton, TableSkeleton } from "@/shared/components/skeletons";

export function BatchesSkeleton() {
  return (
    <AdminPageSkeleton>
      <LoadingRegion label="Cargando lotes" className="flex w-full flex-col gap-6">
        <HeaderSkeleton />
        <FiltersSkeleton chips={3} />
        <TableSkeleton rows={5} />
      </LoadingRegion>
    </AdminPageSkeleton>
  );
}
