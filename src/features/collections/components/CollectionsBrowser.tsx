"use client";

import { Button } from "@heroui/react";
import { CirclePlus, SearchX, Wallet } from "lucide-react";
import { useState } from "react";
import { EmptyState } from "@/shared/components/EmptyState";
import { PageHeader } from "@/shared/components/PageHeader";
import { LoadingRegion, Skeleton, SkeletonCard } from "@/shared/components/Skeleton";
import { useCollections } from "../context/CollectionsProvider";
import { usePaymentFilters } from "../hooks/usePaymentFilters";
import type { AdvanceMode } from "../hooks/useAdvanceForm";
import { actionsOf } from "../services/collection.rules";
import { AdvanceModal } from "./AdvanceModal";
import { CollectionMetrics } from "./CollectionMetrics";
import { PaymentCard } from "./PaymentCard";
import { PaymentFilters } from "./PaymentFilters";
import { RefundModal } from "./RefundModal";
import { SettlementModal } from "./SettlementModal";

type ModalState =
  | { kind: "advance"; orderId?: string; mode: AdvanceMode }
  | { kind: "settle"; orderId: string }
  | { kind: "refund"; orderId: string }
  | null;

export function CollectionsBrowser() {
  const { orders, summary, loading, error, reload } = useCollections();
  const filters = usePaymentFilters(orders);
  const [modal, setModal] = useState<ModalState>(null);

  const pendingAdvances = orders.filter((order) => actionsOf(order).reviewAdvance).length;
  const closeModal = () => setModal(null);

  if (loading && orders.length === 0) {
    return (
      <LoadingRegion label="Cargando cobranza" className="flex w-full flex-col gap-6">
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
        title="No pudimos cargar la cobranza"
        description={error}
        action={{ label: "Reintentar", onPress: reload }}
      />
    );
  }

  return (
    <div className="flex w-full flex-col items-start gap-6">
      <PageHeader
        title="Cobranza, Anticipos y Conciliación"
        description="Seguimiento financiero de pedidos: esquema de anticipo para producción y liquidación contra entrega física."
        action={
          <Button
            onPress={() => setModal({ kind: "advance", mode: "validate" })}
            isDisabled={pendingAdvances === 0}
            className="gap-1 rounded-lg bg-brand px-4 py-[10px] text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-white shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)]"
          >
            <CirclePlus className="size-[15px]" strokeWidth={1.75} aria-hidden />
            Validar Anticipo
          </Button>
        }
      />

      <CollectionMetrics summary={summary} />
      <PaymentFilters
        tabs={filters.tabs}
        active={filters.tab}
        onChange={filters.setTab}
        query={filters.query}
        onQueryChange={filters.setQuery}
      />

      {filters.visible.length > 0 ? (
        <div className="flex w-full flex-col items-start gap-6">
          {filters.visible.map((order) => (
            <PaymentCard
              key={order.id}
              order={order}
              onReview={(mode) => setModal({ kind: "advance", orderId: order.id, mode })}
              onSettle={() => setModal({ kind: "settle", orderId: order.id })}
              onRefund={() => setModal({ kind: "refund", orderId: order.id })}
            />
          ))}
        </div>
      ) : (
        orders.length === 0 ? (
          <EmptyState
            icon={Wallet}
            title="Aún no hay movimientos de cobro"
            description="Los anticipos y liquidaciones aparecerán aquí cuando entren pedidos."
          />
        ) : (
          <EmptyState
            icon={SearchX}
            title="No encontramos pagos"
            description="Ningún pago coincide con el estado o la búsqueda actual."
            action={{
              label: "Limpiar filtros",
              onPress: () => {
                filters.setTab("todos");
                filters.setQuery("");
              },
            }}
          />
        )
      )}

      {modal?.kind === "advance" && (
        <AdvanceModal initialOrderId={modal.orderId} initialMode={modal.mode} onClose={closeModal} />
      )}
      {modal?.kind === "settle" && <SettlementModal orderId={modal.orderId} onClose={closeModal} />}
      {modal?.kind === "refund" && <RefundModal orderId={modal.orderId} onClose={closeModal} />}
    </div>
  );
}