"use client";

import { ClipboardList, CirclePlus, SearchX } from "lucide-react";
import { useRouter } from "next/navigation";
import type { Route } from "next";
import { useState, useTransition } from "react";
import { EmptyState } from "@/shared/components/EmptyState";
import { FormAlert } from "@/shared/components/FormAlert";
import { LoadingRegion, Skeleton, SkeletonCard } from "@/shared/components/Skeleton";
import { useOrders } from "../context/OrdersProvider";
import { useOrderFilters } from "../hooks/useOrderFilters";
import type { Order } from "../types";
import { CancelOrderModal } from "./CancelOrderModal";
import { OrderCard } from "./OrderCard";
import { OrderFilters } from "./OrderFilters";
import { OrderMetrics } from "./OrderMetrics";
import { OrderTotalModal } from "./OrderTotalModal";

export function OrdersBrowser() {
  const { orders, cancelOrder, loading, error, reload, actionError } = useOrders();
  const filters = useOrderFilters(orders);
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [orderToCancel, setOrderToCancel] = useState<Order | null>(null);
  const [orderToView, setOrderToView] = useState<Order | null>(null);

  function handleConfirmCancel(motivo: string) {
    if (!orderToCancel) return;
    void cancelOrder(orderToCancel.id, motivo);
    setOrderToCancel(null);
  }

  if (loading && orders.length === 0) {
    return (
      <LoadingRegion label="Cargando pedidos" className="flex w-full flex-col gap-6">
        {Array.from({ length: 2 }, (_, index) => (
          <SkeletonCard key={index} className="flex flex-col gap-4 p-6">
            <Skeleton className="h-8 w-[40%]" />
            <Skeleton className="h-[120px] w-full rounded-lg" />
          </SkeletonCard>
        ))}
      </LoadingRegion>
    );
  }

  if (error) {
    return (
      <EmptyState
        icon={SearchX}
        title="No pudimos cargar tus pedidos"
        description={error}
        action={{ label: "Reintentar", onPress: reload }}
      />
    );
  }

  return (
    <>
      <FormAlert message={actionError} />
      <OrderMetrics orders={orders} />
      <OrderFilters
        tabs={filters.tabs}
        active={filters.activeFilter}
        onChange={filters.setActiveFilter}
        query={filters.query}
        onQueryChange={filters.setQuery}
      />

      {filters.visibleOrders.length > 0 ? (
        <div className="flex w-full flex-col items-start gap-6">
          {filters.visibleOrders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onRequestCancel={setOrderToCancel}
              onRequestTotal={setOrderToView}
            />
          ))}
        </div>
      ) : (
        orders.length === 0 ? (
          <EmptyState
            icon={ClipboardList}
            title="Aún no tienes pedidos"
            description="Cuando una cafetería te haga un pedido aparecerá aquí. También puedes registrar uno en tu local."
            action={{
              label: "Generar orden manual",
              icon: CirclePlus,
              pending: isPending,
              onPress: () => startTransition(() => router.push("/pedidos/nuevo" as Route)),
            }}
          />
        ) : (
          <EmptyState
            icon={SearchX}
            title="No encontramos pedidos"
            description="Ningún pedido coincide con el estado o la búsqueda actual."
            action={{
              label: "Limpiar filtros",
              onPress: () => {
                filters.setActiveFilter("todos");
                filters.setQuery("");
              },
            }}
          />
        )
      )}

      {orderToCancel && (
        <CancelOrderModal
          key={orderToCancel.id}
          order={orderToCancel}
          onClose={() => setOrderToCancel(null)}
          onConfirm={handleConfirmCancel}
        />
      )}
      {orderToView && <OrderTotalModal order={orderToView} onClose={() => setOrderToView(null)} />}
    </>
  );
}