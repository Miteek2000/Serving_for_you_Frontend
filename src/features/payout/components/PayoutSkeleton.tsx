import { LoadingRegion, Skeleton, SkeletonCard } from "@/shared/components/Skeleton";
import { AdminPageSkeleton, HeaderSkeleton } from "@/shared/components/skeletons";

export function PayoutSkeleton() {
  return (
    <AdminPageSkeleton>
      <LoadingRegion label="Cargando datos de cobro" className="flex w-full flex-col gap-7">
        <HeaderSkeleton action={false} />
        <div className="flex w-full max-w-[720px] flex-col gap-6 self-center">
          <Skeleton className="h-[64px] w-full rounded-lg" />
          <SkeletonCard className="flex flex-col gap-6 p-8">
            <Skeleton className="h-4 w-[30%]" />
            <Skeleton className="h-11 w-full" />
            <Skeleton className="h-4 w-[30%]" />
            <Skeleton className="h-11 w-full" />
            <Skeleton className="h-4 w-[30%]" />
            <Skeleton className="h-11 w-full" />
            <Skeleton className="ml-auto h-11 w-[160px] rounded-lg" />
          </SkeletonCard>
        </div>
      </LoadingRegion>
    </AdminPageSkeleton>
  );
}
