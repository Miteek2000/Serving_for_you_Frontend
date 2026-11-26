import { ClientFrame, ClientMain } from "@/features/client-portal";
import { LoadingRegion, Skeleton, SkeletonCard } from "@/shared/components/Skeleton";
import { MetricsSkeleton } from "@/shared/components/skeletons";

export function ClientOrdersSkeleton() {
  return (
    <ClientFrame active="pedidos">
      <ClientMain>
        <LoadingRegion label="Cargando tus pedidos" className="flex w-full flex-col gap-8">
          <div className="flex w-full items-end justify-between gap-6">
            <div className="flex w-full max-w-[560px] flex-col gap-3">
              <Skeleton className="h-9 w-[85%]" />
              <Skeleton className="h-4 w-full" />
            </div>
            <Skeleton className="h-12 w-[380px] shrink-0 rounded-2xl" />
          </div>
          <MetricsSkeleton count={3} height="h-[96px]" />
          {Array.from({ length: 2 }, (_, index) => (
            <SkeletonCard key={index} className="flex flex-col gap-6 rounded-3xl p-8">
              <div className="flex items-center justify-between">
                <Skeleton className="h-8 w-[300px]" />
                <Skeleton className="h-9 w-[110px] rounded-xl" />
              </div>
              <Skeleton className="h-[140px] w-full rounded-2xl" />
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
                <Skeleton className="h-[160px] w-full rounded-2xl" />
                <Skeleton className="h-[160px] w-full rounded-2xl" />
              </div>
            </SkeletonCard>
          ))}
        </LoadingRegion>
      </ClientMain>
    </ClientFrame>
  );
}
