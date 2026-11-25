"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ClientFrame, DISTRIBUTORS, STORE_PRODUCTS, useClientPortal } from "@/features/client-portal";
import { useProductFilters } from "../hooks/useProductFilters";
import { ActiveDistributorCard } from "./ActiveDistributorCard";
import { DistributorConflictModal } from "./DistributorConflictModal";
import { OrderPanel } from "./OrderPanel";
import { ProductCard } from "./ProductCard";
import { ProductFilters } from "./ProductFilters";

const MAIN = "flex w-full flex-col gap-6 px-8 pb-12 pt-4";

export function StorefrontView({ distributorId }: { distributorId: string }) {
  const router = useRouter();
  const { cart, clearCart } = useClientPortal();
  const distributor = DISTRIBUTORS.find((item) => item.id === distributorId);
  const products = useMemo(
    () => STORE_PRODUCTS.filter((product) => product.distributorId === distributorId),
    [distributorId],
  );
  const filters = useProductFilters(products);

  if (!distributor) {
    return (
      <ClientFrame active="catalogo">
        <main className={MAIN}>
          <p className="rounded-lg bg-white p-8 text-center text-[14px] text-ink-muted drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
            No encontramos a este distribuidor.{" "}
            <Link href="/distribuidores" className="font-semibold text-brand underline">
              Ver distribuidores
            </Link>
          </p>
        </main>
      </ClientFrame>
    );
  }

  const conflict = cart.distributor && cart.lines.length > 0 && cart.distributor.id !== distributor.id;

  return (
    <ClientFrame active="catalogo" hideCart>
      <main className={MAIN}>
        <ActiveDistributorCard name={distributor.name} />

        {products.length > 0 ? (
          <>
            <ProductFilters
              query={filters.query}
              onQuery={filters.setQuery}
              category={filters.category}
              onCategory={filters.setCategory}
              categories={filters.categories}
              all={filters.ALL}
              total={filters.total}
            />
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
              <section className="lg:col-span-8">
                {filters.visible.length > 0 ? (
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {filters.visible.map((product) => (
                      <ProductCard key={product.id} product={product} distributor={distributor} />
                    ))}
                  </div>
                ) : (
                  <p className="rounded-lg bg-white p-8 text-center text-[14px] text-ink-muted drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
                    No hay productos que coincidan con tu búsqueda.
                  </p>
                )}
              </section>
              <div className="lg:col-span-4">
                <OrderPanel />
              </div>
            </div>
          </>
        ) : (
          <p className="rounded-lg bg-white p-8 text-center text-[14px] text-ink-muted drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
            Este distribuidor aún no publica productos en su catálogo mayoreo.
          </p>
        )}
      </main>

      {conflict && cart.distributor && (
        <DistributorConflictModal
          currentName={cart.distributor.name}
          nextName={distributor.name}
          onKeep={() => router.push("/distribuidores")}
          onReplace={clearCart}
        />
      )}
    </ClientFrame>
  );
}
