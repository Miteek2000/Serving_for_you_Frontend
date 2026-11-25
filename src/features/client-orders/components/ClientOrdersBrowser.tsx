"use client";

import { useState } from "react";
import { summarize, useClientPortal } from "@/features/client-portal";
import { useOrderTabs } from "../hooks/useOrderTabs";
import { CancelModal } from "./CancelModal";
import { ClientOrderCard } from "./ClientOrderCard";
import { OrderMetrics } from "./OrderMetrics";
import { OrderTabs } from "./OrderTabs";
import { ProofModal } from "./ProofModal";

const EMPTY = {
  activos: "No tienes pedidos activos. Arma uno desde el catálogo mayoreo.",
  entregados: "Aún no tienes pedidos entregados.",
  cancelados: "No tienes pedidos cancelados.",
} as const;

export function ClientOrdersBrowser() {
  const { orders } = useClientPortal();
  const { tab, setTab, counts, visible } = useOrderTabs();
  const [proofFor, setProofFor] = useState<string | null>(null);
  const [cancelFor, setCancelFor] = useState<string | null>(null);

  const summary = summarize(orders);
  const proofOrder = orders.find((order) => order.id === proofFor);
  const cancelOrder = orders.find((order) => order.id === cancelFor);

  return (
    <>
      <div className="flex w-full items-end justify-between gap-6">
        <div className="flex max-w-[672px] flex-col gap-1">
          <h1 className="text-[32px] font-bold leading-10 tracking-[-0.8px] text-ink">
            Mis Pedidos y Monitoreo de Entregas
          </h1>
          <p className="text-[16px] leading-6 text-ink-muted">
            Consulta la preparación, tránsito de repartidores y estado de anticipos/liquidación.
          </p>
        </div>
        <OrderTabs tab={tab} counts={counts} onChange={setTab} />
      </div>

      <OrderMetrics inRoute={summary.inRoute} assembling={summary.assembling} balanceToday={summary.balanceToday} />

      <div className="flex w-full flex-col gap-8">
        {visible.length > 0 ? (
          visible.map((order) => (
            <ClientOrderCard
              key={order.id}
              order={order}
              onUploadProof={(item) => setProofFor(item.id)}
              onCancel={(item) => setCancelFor(item.id)}
            />
          ))
        ) : (
          <p className="rounded-3xl bg-white p-8 text-center text-[14px] text-ink-muted shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]">
            {EMPTY[tab]}
          </p>
        )}
      </div>

      {proofOrder && <ProofModal order={proofOrder} onClose={() => setProofFor(null)} />}
      {cancelOrder && <CancelModal order={cancelOrder} onClose={() => setCancelFor(null)} />}
    </>
  );
}
