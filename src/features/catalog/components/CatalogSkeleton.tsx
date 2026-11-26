import { LoadingRegion } from "@/shared/components/Skeleton";
import { AdminPageSkeleton, FiltersSkeleton, HeaderSkeleton, ProductGridSkeleton } from "@/shared/components/skeletons";

export function CatalogSkeleton() {
  return (
    <AdminPageSkeleton>
      <LoadingRegion label="Cargando catálogo" className="flex w-full flex-col gap-6">
        <HeaderSkeleton />
        <FiltersSkeleton chips={5} />
        <ProductGridSkeleton count={6} imageHeight="h-[240px]" />
      </LoadingRegion>
    </AdminPageSkeleton>
  );
}
