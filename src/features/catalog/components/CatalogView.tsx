import type { ReactNode } from "react";
import { AdminShell } from "@/shared/layout/AdminShell";
import { PRODUCTS } from "../data/products";
import { CatalogHeader } from "./CatalogHeader";
import { ProductCard } from "./ProductCard";

/** Vista "Catálogo Distribuidores". `children` permite superponer modales (crear / editar producto). */
export function CatalogView({ children }: { children?: ReactNode }) {
  return (
    <AdminShell active="catalogo" searchPlaceholder="Buscar pedidos, cafeterías, lotes...">
      <main className="flex min-h-[800px] w-full flex-col items-start bg-surface px-6 pb-6 pt-[64px]">
        <div className="flex w-full flex-col items-start">
          <CatalogHeader />
          <div className="flex w-full flex-col items-start pb-8">
            <div className="grid w-full grid-cols-3 grid-rows-[500px_500px] gap-6">
              {PRODUCTS.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </main>
      {children}
    </AdminShell>
  );
}
