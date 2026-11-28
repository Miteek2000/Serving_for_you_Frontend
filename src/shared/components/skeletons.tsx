import type { ReactNode } from "react";
import { Skeleton, SkeletonCard } from "./Skeleton";

/** Piezas de esqueleto reutilizables; cada vista las combina para imitar su forma real. */

export function HeaderSkeleton({ action = true }: { action?: boolean }) {
  return (
    <div className="flex w-full items-end justify-between gap-6">
      <div className="flex w-full max-w-[560px] flex-col gap-3">
        <Skeleton className="h-9 w-[70%]" />
        <Skeleton className="h-4 w-full" />
      </div>
      {action && <Skeleton className="h-10 w-[190px] shrink-0 rounded-lg" />}
    </div>
  );
}

export function FiltersSkeleton({ chips = 4, search = true }: { chips?: number; search?: boolean }) {
  return (
    <SkeletonCard className="flex w-full items-center justify-between gap-6 p-4">
      <div className="flex items-center gap-1">
        {Array.from({ length: chips }, (_, index) => (
          <Skeleton key={index} className="h-8 w-[110px] rounded-lg" />
        ))}
      </div>
      {search && <Skeleton className="h-9 w-[256px] rounded-lg" />}
    </SkeletonCard>
  );
}

export function MetricsSkeleton({ count = 3, height = "h-[120px]" }: { count?: number; height?: string }) {
  return (
    <div className="flex w-full items-stretch gap-6">
      {Array.from({ length: count }, (_, index) => (
        <SkeletonCard key={index} className={`flex min-w-px flex-1 items-center gap-4 p-6 ${height}`}>
          <Skeleton className="size-12 shrink-0 rounded-lg" />
          <div className="flex w-full flex-col gap-2">
            <Skeleton className="h-3 w-[40%]" />
            <Skeleton className="h-6 w-[60%]" />
          </div>
        </SkeletonCard>
      ))}
    </div>
  );
}

export function CardListSkeleton({ count = 2, height = "h-[200px]" }: { count?: number; height?: string }) {
  return (
    <div className="flex w-full flex-col gap-6">
      {Array.from({ length: count }, (_, index) => (
        <SkeletonCard key={index} className={`flex w-full flex-col gap-5 p-6 ${height}`}>
          <div className="flex items-center justify-between">
            <Skeleton className="h-6 w-[220px]" />
            <Skeleton className="h-7 w-[110px] rounded-xl" />
          </div>
          <Skeleton className="h-4 w-[70%]" />
          <Skeleton className="h-4 w-[55%]" />
          <div className="mt-auto flex justify-end gap-2">
            <Skeleton className="h-9 w-[120px] rounded-lg" />
            <Skeleton className="h-9 w-[140px] rounded-lg" />
          </div>
        </SkeletonCard>
      ))}
    </div>
  );
}

export function ProductGridSkeleton({
  count = 6,
  columns = "grid-cols-3",
  imageHeight = "h-[208px]",
}: {
  count?: number;
  columns?: string;
  imageHeight?: string;
}) {
  return (
    <div className={`grid w-full gap-6 ${columns}`}>
      {Array.from({ length: count }, (_, index) => (
        <SkeletonCard key={index} className="flex flex-col gap-4 p-4">
          <Skeleton className={`${imageHeight} w-full rounded-lg`} />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-3 w-[50%]" />
            <Skeleton className="h-6 w-[80%]" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-[70%]" />
          </div>
          <div className="flex items-center justify-between pt-2">
            <Skeleton className="h-8 w-[90px]" />
            <Skeleton className="h-9 w-[140px] rounded-lg" />
          </div>
        </SkeletonCard>
      ))}
    </div>
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <SkeletonCard className="flex w-full flex-col overflow-clip">
      <div className="bg-surface-low px-6 py-5">
        <Skeleton className="h-3 w-[60%]" />
      </div>
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="flex items-center gap-6 border-t border-[rgba(144,63,0,0.06)] px-6 py-5">
          <Skeleton className="h-4 w-[110px]" />
          <Skeleton className="h-4 w-[240px]" />
          <Skeleton className="h-7 w-[120px] rounded-xl" />
          <Skeleton className="ml-auto h-4 w-[140px]" />
        </div>
      ))}
    </SkeletonCard>
  );
}

/** Misma caja y márgenes que el `<main>` de las vistas del distribuidor. */
export function AdminPageSkeleton({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-[800px] w-full flex-col items-start bg-surface px-6 pb-6 pt-[64px]">
      <div className="flex w-full flex-col items-start gap-6">{children}</div>
    </main>
  );
}
