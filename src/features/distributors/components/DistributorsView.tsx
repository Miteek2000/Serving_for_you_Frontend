"use client";

import { SearchX, Store } from "lucide-react";
import { ClientFrame, ClientMain, useClientPortal } from "@/features/client-portal";
import { EmptyState } from "@/shared/components/EmptyState";
import { LoadingRegion, Skeleton, SkeletonCard } from "@/shared/components/Skeleton";
import { useDistributorSearch } from "../hooks/useDistributorSearch";
import { DistributorCard } from "./DistributorCard";
import { DistributorSearch } from "./DistributorSearch";
import { HowItWorksBanner } from "./HowItWorksBanner";

export function DistributorsView() {
  const { cart } = useClientPortal();
  const { query, setQuery, visible, loading, error, reload } = useDistributorSearch();
  const currentId = cart.lines.length > 0 ? cart.distributor?.id : undefined;

  return (
    <ClientFrame active="catalogo">
      <ClientMain>
        <section className="flex w-full flex-col gap-6">
          <div className="flex max-w-[768px] flex-col gap-1">
            <h1 className="text-[24px] font-bold leading-8 tracking-[-0.8px] text-ink sm:text-[32px] sm:leading-10">
              Distribuidores y Talleres de Repostería Mayorista
            </h1>
            <p className="text-[14px] leading-[22px] text-ink-muted sm:text-[16px] sm:leading-6">
              Encuentra proveedores artesanales certificados para tu cafetería.
            </p>
          </div>
          <DistributorSearch value={query} onChange={setQuery} />
        </section>

        {loading && visible.length === 0 ? (
          <LoadingRegion label="Cargando distribuidores" className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }, (_, index) => (
              <SkeletonCard key={index} className="flex flex-col overflow-clip rounded-2xl">
                <Skeleton className="h-[26px] w-full rounded-none" />
                <div className="flex flex-col gap-3 p-6">
                  <Skeleton className="h-5 w-[75%]" />
                  <Skeleton className="mt-6 h-10 w-full rounded-lg" />
                </div>
              </SkeletonCard>
            ))}
          </LoadingRegion>
        ) : error ? (
          <EmptyState
            icon={SearchX}
            title="No pudimos cargar los distribuidores"
            description={error}
            action={{ label: "Reintentar", onPress: reload }}
          />
        ) : visible.length > 0 ? (
          <section className="grid w-full grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((distributor) => (
              <DistributorCard key={distributor.id} distributor={distributor} isCurrent={distributor.id === currentId} />
            ))}
          </section>
        ) : query.trim() === "" ? (
          <EmptyState
            icon={Store}
            title="Aún no hay distribuidores disponibles"
            description="Cuando se sumen proveedores a la red mayorista los verás aquí."
          />
        ) : (
          <EmptyState
            icon={SearchX}
            title="No encontramos distribuidores"
            description="Ningún distribuidor coincide con tu búsqueda."
            action={{ label: "Limpiar búsqueda", onPress: () => setQuery("") }}
          />
        )}

        <HowItWorksBanner />
      </ClientMain>
    </ClientFrame>
  );
}
