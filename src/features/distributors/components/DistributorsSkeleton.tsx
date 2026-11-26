import { ClientFrame, ClientMain } from "@/features/client-portal";
import { LoadingRegion, Skeleton, SkeletonCard } from "@/shared/components/Skeleton";

export function DistributorsSkeleton() {
  return (
    <ClientFrame active="catalogo">
      <ClientMain>
        <LoadingRegion label="Cargando distribuidores" className="flex w-full flex-col gap-8">
          <div className="flex flex-col gap-6">
            <div className="flex max-w-[768px] flex-col gap-3">
              <Skeleton className="h-9 w-[80%]" />
              <Skeleton className="h-4 w-[50%]" />
            </div>
            <Skeleton className="h-[52px] w-full rounded-lg" />
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }, (_, index) => (
              <SkeletonCard key={index} className="flex flex-col overflow-clip rounded-2xl">
                <Skeleton className="h-[140px] w-full rounded-none" />
                <div className="flex flex-col gap-3 p-5">
                  <Skeleton className="h-5 w-[75%]" />
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-3 w-[60%]" />
                  <Skeleton className="mt-2 h-10 w-full rounded-lg" />
                </div>
              </SkeletonCard>
            ))}
          </div>
          <Skeleton className="h-[112px] w-full rounded-2xl" />
        </LoadingRegion>
      </ClientMain>
    </ClientFrame>
  );
}
