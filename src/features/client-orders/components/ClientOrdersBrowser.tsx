"use client";

import { ClipboardList, SearchX, Store } from "lucide-react";
import { useRouter } from "next/navigation";
import type { Route } from "next";
import { useState, useTransition } from "react";
import { EmptyState } from "@/shared/components/EmptyState";
import { LoadingRegion, Skeleton, SkeletonCard } from "@/shared/components/Skeleton";
import { summarize, useClientPortal } from "@/features/client-portal";
import { useOrderTabs } from "../hooks/useOrderTabs";
import { CancelModal } from "./CancelModal";
import { ClientOrderCard } from "./ClientOrderCard";
import { OrderMetrics } from "./OrderMetrics";
import { OrderTabs } from "./OrderTabs";
import { ProofModal } from "./ProofModal";

const EMPTY = {
  activos: {
    title: "No tienes pedidos activos",
    description: "Arma uno desde el catálogo mayoreo y sigue aquí su preparación y entrega.",
    action: true,
  },
  entregados: {
    title: "Aún no tienes pedidos entregados",
    description: "Aquí verás el historial de lo que ya recibiste.",
    action: false,
  },
  cancelados: {
    title: "No tienes pedidos cancelados",
    description: "Los pedidos que canceles aparecerán aquí.",
    action: false,
  },
} as const;

export function ClientOrdersBrowser() {
  const { orders, ordersLoading, ordersError, reloadOrders } = useClientPortal();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const goToDistributors = () => startTransition(() => router.push("/distribuidores" as Route));
  const { tab, setTab, counts, visible } = useOrderTabs();
  const [proofFor, setProofFor] = useState<string | null>(null);
  const [cancelFor, setCancelFor] = useState<string | null>(null);

  const summary = summarize(orders);
  const proofOrder = orders.find((order) => order.id === proofFor);
  const cancelOrder = orders.find((order) => order.id === cancelFor);

  return (
    <>
      <div className="flex w-full flex-col items-start justify-between gap-4 lg:flex-row lg:items-end lg:gap-6">
        <div className="flex max-w-[672px] flex-col gap-1">
          <h1 className="text-[24px] font-bold leading-8 tracking-[-0.8px] text-ink sm:text-[32px] sm:leading-10">
            Mis Pedidos y Monitoreo de Entregas
          </h1>
          <p className="text-[14px] leading-[22px] text-ink-muted sm:text-[16px] sm:leading-6">
            Consulta la preparación, tránsito de repartidores y estado de anticipos/liquidación.
          </p>
        </div>
        <OrderTabs tab={tab} counts={counts} onChange={setTab} />
      </div>

      <OrderMetrics inRoute={summary.inRoute} assembling={summary.assembling} balanceToday={summary.balanceToday} />

      <div className="flex w-full flex-col gap-6 sm:gap-8">
        {ordersLoading && orders.length === 0 ? (
          <LoadingRegion label="Cargando tus pedidos" className="flex w-full flex-col gap-6">
            {Array.from({ length: 2 }, (_, index) => (
              <SkeletonCard key={index} className="flex flex-col gap-4 rounded-3xl p-6">
                <Skeleton className="h-8 w-[40%]" />
                <Skeleton className="h-[96px] w-full rounded-2xl" />
                <Skeleton className="h-[160px] w-full rounded-2xl" />
              </SkeletonCard>
            ))}
          </LoadingRegion>
        ) : ordersError ? (
          <EmptyState
            icon={SearchX}
            title="No pudimos cargar tus pedidos"
            description={ordersError}
            action={{ label: "Reintentar", onPress: reloadOrders }}
          />
        ) : visible.length > 0 ? (
          visible.map((order) => (
            <ClientOrderCard
              key={order.id}
              order={order}
              onUploadProof={(item) => setProofFor(item.id)}
              onCancel={(item) => setCancelFor(item.id)}
            />
          ))
        ) : (
          <EmptyState
            icon={ClipboardList}
            title={EMPTY[tab].title}
            description={EMPTY[tab].description}
            action={
              EMPTY[tab].action
                ? { label: "Ver distribuidores", icon: Store, pending: isPending, onPress: goToDistributors }
                : undefined
            }
          />
        )}
      </div>

      {proofOrder && <ProofModal order={proofOrder} onClose={() => setProofFor(null)} />}
      {cancelOrder && <CancelModal order={cancelOrder} onClose={() => setCancelFor(null)} />}
    </>
  );
}
