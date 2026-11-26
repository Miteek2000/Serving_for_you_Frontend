import { ClientFrame, ClientMain } from "@/features/client-portal";
import { LoadingRegion, Skeleton, SkeletonCard } from "@/shared/components/Skeleton";
import { FiltersSkeleton, ProductGridSkeleton } from "@/shared/components/skeletons";

export function StorefrontSkeleton() {
  return (
    <ClientFrame active="catalogo" hideCart>
      <ClientMain>
        <LoadingRegion label="Cargando catálogo del distribuidor" className="flex w-full flex-col gap-6">
          <SkeletonCard className="flex w-[340px] items-center gap-4 p-4">
            <Skeleton className="size-12 shrink-0 rounded-lg" />
            <div className="flex w-full flex-col gap-2">
              <Skeleton className="h-3 w-[50%]" />
              <Skeleton className="h-5 w-[80%]" />
            </div>
          </SkeletonCard>
          <FiltersSkeleton chips={4} />
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ProductGridSkeleton count={4} columns="grid-cols-1 md:grid-cols-2" />
            </div>
            <SkeletonCard className="flex flex-col gap-4 p-6 lg:col-span-4">
              <Skeleton className="h-6 w-[60%]" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-12 w-full rounded-lg" />
            </SkeletonCard>
          </div>
        </LoadingRegion>
      </ClientMain>
    </ClientFrame>
  );
}
