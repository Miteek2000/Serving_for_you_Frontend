"use client";

import { SearchX, Store } from "lucide-react";
import { useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ClientFrame, ClientMain, DISTRIBUTORS, STORE_PRODUCTS, useClientPortal } from "@/features/client-portal";
import { EmptyState } from "@/shared/components/EmptyState";
import { useProductFilters } from "../hooks/useProductFilters";
import { ActiveDistributorCard } from "./ActiveDistributorCard";
import { DistributorConflictModal } from "./DistributorConflictModal";
import { OrderPanel } from "./OrderPanel";
import { ProductCard } from "./ProductCard";
import { ProductFilters } from "./ProductFilters";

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
        <ClientMain>
          <EmptyState
            icon={Store}
            title="No encontramos a este distribuidor"
            description="Puede que el enlace sea incorrecto o que ya no esté disponible."
            action={{ label: "Ver distribuidores", onPress: () => router.push("/distribuidores") }}
          />
        </ClientMain>
      </ClientFrame>
    );
  }

  const conflict = cart.distributor && cart.lines.length > 0 && cart.distributor.id !== distributor.id;

  return (
    <ClientFrame active="catalogo" hideCart>
      <ClientMain>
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
                  <EmptyState
                    icon={SearchX}
                    title="No hay productos que coincidan"
                    description="Prueba con otra categoría o con otras palabras."
                    action={{
                      label: "Limpiar filtros",
                      onPress: () => {
                        filters.setQuery("");
                        filters.setCategory(filters.ALL);
                      },
                    }}
                  />
                )}
              </section>
              <div className="lg:col-span-4">
                <OrderPanel />
              </div>
            </div>
          </>
        ) : (
          <EmptyState
            icon={Store}
            title="Este distribuidor aún no publica productos"
            description="Vuelve más tarde o revisa a otros distribuidores de la red."
            action={{ label: "Ver distribuidores", onPress: () => router.push("/distribuidores") }}
          />
        )}
      </ClientMain>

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
