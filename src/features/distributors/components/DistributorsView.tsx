"use client";

import { ClientFrame, useClientPortal } from "@/features/client-portal";
import { useDistributorSearch } from "../hooks/useDistributorSearch";
import { DistributorCard } from "./DistributorCard";
import { DistributorSearch } from "./DistributorSearch";
import { HowItWorksBanner } from "./HowItWorksBanner";

export function DistributorsView() {
  const { cart } = useClientPortal();
  const { query, setQuery, visible } = useDistributorSearch();
  const currentId = cart.lines.length > 0 ? cart.distributor?.id : undefined;

  return (
    <ClientFrame active="catalogo">
      <main className="mx-auto flex w-full max-w-[1280px] flex-col gap-8 px-12 pb-8 pt-[71px]">
        <section className="flex w-full flex-col gap-6">
          <div className="flex max-w-[768px] flex-col gap-1">
            <h1 className="text-[32px] font-bold leading-10 tracking-[-0.8px] text-ink">
              Distribuidores y Talleres de Repostería Mayorista
            </h1>
            <p className="text-[16px] leading-6 text-ink-muted">
              Encuentra proveedores artesanales certificados para tu cafetería.
            </p>
          </div>
          <DistributorSearch value={query} onChange={setQuery} />
        </section>

        {visible.length > 0 ? (
          <section className="grid w-full grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((distributor) => (
              <DistributorCard key={distributor.id} distributor={distributor} isCurrent={distributor.id === currentId} />
            ))}
          </section>
        ) : (
          <p className="rounded-2xl bg-white p-8 text-center text-[14px] text-ink-muted shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]">
            No encontramos distribuidores con ese nombre.
          </p>
        )}

        <HowItWorksBanner />
      </main>
    </ClientFrame>
  );
}
