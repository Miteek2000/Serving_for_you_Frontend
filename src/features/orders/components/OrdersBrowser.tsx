"use client";

import { useState } from "react";
import { useOrders } from "../context/OrdersProvider";
import { useOrderFilters } from "../hooks/useOrderFilters";
import type { Order } from "../types";
import { CancelOrderModal } from "./CancelOrderModal";
import { OrderCard } from "./OrderCard";
import { OrderFilters } from "./OrderFilters";
import { OrderMetrics } from "./OrderMetrics";
import { OrderTotalModal } from "./OrderTotalModal";

export function OrdersBrowser() {
  const { orders, cancelOrder } = useOrders();
  const filters = useOrderFilters(orders);
  const [orderToCancel, setOrderToCancel] = useState<Order | null>(null);
  const [orderToView, setOrderToView] = useState<Order | null>(null);

  function handleConfirmCancel(motivo: string) {
    if (!orderToCancel) return;
    cancelOrder(orderToCancel.id, motivo);
    setOrderToCancel(null);
  }

  return (
    <>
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
        <p className="w-full py-16 text-center text-[14px] text-ink-muted">
          No encontramos pedidos con esos filtros.
        </p>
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