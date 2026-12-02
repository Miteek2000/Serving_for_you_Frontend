"use client";

import { Coffee, CircleCheck, CircleX, Lock, MapPin, Store, Truck, Undo2 } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { splitCancelReason } from "@/shared/lib/cancel-reason";
import { formatMoney } from "@/shared/lib/money";
import { useOrders } from "../context/OrdersProvider";
import { isPickup } from "../services/order.transitions";
import type { Order, OrderItem, OrderStatus } from "../types";

type StatusStyle = {
  headBg: string;
  storeIconBg: string;
  storeIcon: ReactNode;
  branchColor: string;
  muted: boolean;
};

const STORE_ICON_CLASS = "size-[18px] text-brand";

const STATUS_STYLE: Record<OrderStatus, StatusStyle> = {
  preparacion: {
    headBg: "bg-[rgba(255,240,237,0.4)]",
    storeIconBg: "bg-surface-high",
    storeIcon: <Store className={STORE_ICON_CLASS} strokeWidth={1.75} aria-hidden />,
    branchColor: "text-brand",
    muted: false,
  },
  envio: {
    headBg: "bg-[rgba(40,101,237,0.1)]",
    storeIconBg: "bg-[#fed7cb]",
    storeIcon: <Coffee className={STORE_ICON_CLASS} strokeWidth={1.75} aria-hidden />,
    branchColor: "text-brand",
    muted: false,
  },
  entregado: {
    headBg: "bg-[#ecfdf5]",
    storeIconBg: "bg-surface-high",
    storeIcon: <Coffee className={STORE_ICON_CLASS} strokeWidth={1.75} aria-hidden />,
    branchColor: "text-brand",
    muted: false,
  },
  cancelado: {
    headBg: "bg-[rgba(255,218,214,0.2)]",
    storeIconBg: "bg-surface-high",
    storeIcon: <Store className={STORE_ICON_CLASS} strokeWidth={1.75} aria-hidden />,
    branchColor: "text-[#75584e]",
    muted: true,
  },
};

const TAG_CLASS =
  "shrink-0 rounded-[2px] px-2 py-[2px] text-[11px] font-semibold leading-[14px] tracking-[0.22px]";

function CardHead({ order }: { order: Order }) {
  const style = STATUS_STYLE[order.status];
  return (
    <div className={`flex w-full flex-wrap items-center justify-between gap-2 rounded-lg px-4 pb-2 pt-4 ${style.headBg}`}>
      <div className="flex flex-wrap items-center gap-4">
        <p className="whitespace-nowrap text-[16px] font-bold leading-[24px] tracking-[-0.4px] text-ink">
          {order.id}
        </p>
        {order.status === "preparacion" && (
          <span className="flex items-center gap-[6px] rounded-xl bg-[#ffdbca] px-3 py-1">
            <span className="size-2 rounded-xl bg-brand" />
            <span className="whitespace-pre text-[11px] font-bold leading-[14px] tracking-[0.22px] text-brand">
              {"EN PREPARACIÓN "}
            </span>
          </span>
        )}
        {order.status === "envio" && (
          <span className="flex items-center gap-[6px] rounded-xl bg-[#004cca] px-3 py-1">
            <Truck className="size-[12.833px] text-white" strokeWidth={2} aria-hidden />
            <span className="whitespace-nowrap text-[11px] font-bold leading-[14px] tracking-[0.22px] text-white">
              EN ENVÍO
            </span>
          </span>
        )}
        {order.status === "entregado" && (
          <>
            <span className="flex items-center gap-[6px] rounded-xl bg-[#d1fae5] px-3 py-1">
              <CircleCheck className="size-[12.658px] text-[#065f46]" strokeWidth={2} aria-hidden />
              <span className="whitespace-pre text-[11px] font-bold leading-[14px] tracking-[0.22px] text-[#065f46]">
                {"ENTREGADO "}
              </span>
            </span>
            <span
              className={`rounded-[2px] px-2 py-[2px] text-[11px] font-bold leading-[14px] tracking-[0.22px] ${
                order.settled ? "bg-[#d1fae5] text-[#065f46]" : "bg-[#fef3c7] text-[#92400e]"
              }`}
            >
              {order.settled ? "Pago: 100% Liquidado" : "Pago: Pendiente de liquidar"}
            </span>
          </>
        )}
        {order.status === "cancelado" && (
          <span className="flex items-center gap-[6px] rounded-xl bg-[#ffdad6] px-3 py-1">
            <CircleX className="size-[12.658px] text-[#93000a]" strokeWidth={2} aria-hidden />
            <span className="whitespace-pre text-[11px] font-bold leading-[14px] tracking-[0.22px] text-[#93000a]">
              {"CANCELADO "}
            </span>
          </span>
        )}
        {order.status === "cancelado" && order.refund?.state === "pending" && (
          <Link
            href={`/cobranza?tab=reembolsos&q=${encodeURIComponent(order.id)}`}
            className="flex items-center gap-[6px] rounded-xl bg-[#fef3c7] px-3 py-1 transition-transform active:scale-[0.97]"
          >
            <Undo2 className="size-[12px] text-[#92400e]" strokeWidth={2} aria-hidden />
            <span className="whitespace-nowrap text-[11px] font-bold leading-[14px] tracking-[0.22px] text-[#92400e]">
              {`REEMBOLSAR ${formatMoney(order.refund.amount)} MXN`}
            </span>
          </Link>
        )}
        {order.status === "cancelado" && order.retained !== undefined && (
          <span
            title="La cafetería canceló con el pedido en preparación: el anticipo no se reembolsa"
            className="flex items-center gap-[6px] rounded-xl bg-surface-high px-3 py-1"
          >
            <CircleCheck className="size-[12px] text-brand" strokeWidth={2} aria-hidden />
            <span className="whitespace-nowrap text-[11px] font-bold leading-[14px] tracking-[0.22px] text-brand">
              ANTICIPO RETENIDO
            </span>
          </span>
        )}
        {order.status === "cancelado" && order.refund?.state === "done" && (
          <span className="flex items-center gap-[6px] rounded-xl bg-[#d1fae5] px-3 py-1">
            <CircleCheck className="size-[12px] text-[#065f46]" strokeWidth={2} aria-hidden />
            <span className="whitespace-nowrap text-[11px] font-bold leading-[14px] tracking-[0.22px] text-[#065f46]">REEMBOLSADO</span>
          </span>
        )}
        {isPickup(order) && (
          <span className="flex items-center gap-[6px] rounded-xl bg-surface-high px-3 py-1">
            <Store className="size-[12px] text-brand" strokeWidth={2} aria-hidden />
            <span className="whitespace-nowrap text-[11px] font-bold leading-[14px] tracking-[0.22px] text-brand">
              ENTREGA EN LOCAL
            </span>
          </span>
        )}
      </div>
      {order.status === "envio" && (
        <div className="flex items-center gap-1">
          <Lock className="size-[10.667px] text-[#75584e]" strokeWidth={2} aria-hidden />
          <span className="whitespace-nowrap text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-[#75584e]">
            Cancelación bloqueada por sistema (pedido en ruta)
          </span>
        </div>
      )}
    </div>
  );
}

function StoreColumn({ order }: { order: Order }) {
  const style = STATUS_STYLE[order.status];
  return (
    <div className="lg:col-span-4 flex flex-col items-start gap-4 self-start">
      <div className="flex w-full items-start gap-2">
        <div className={`flex size-[48px] shrink-0 items-center justify-center rounded-lg ${style.storeIconBg}`}>
          {style.storeIcon}
        </div>
        <div className="flex flex-col items-start">
          <h2 className="text-[16px] font-bold leading-[20px] tracking-[-0.08px] text-ink">
            {order.storeName}
          </h2>
          <p className={`whitespace-nowrap text-[12px] font-semibold leading-[16px] tracking-[0.12px] ${style.branchColor}`}>
            {order.branch}
          </p>
        </div>
      </div>
      <div className="flex w-full flex-col items-start gap-[3.4px] rounded-lg bg-surface-low p-4">
        <div className="flex w-full items-center gap-1">
          <MapPin className="h-[11.667px] w-[9.333px] text-ink-muted" strokeWidth={2} aria-hidden />
          <span className="whitespace-nowrap text-[11px] font-semibold uppercase leading-[14px] tracking-[0.22px] text-ink-muted">
            {order.addressLabel}
          </span>
        </div>
        <p className="w-full text-[14px] font-medium leading-[22.75px] text-ink">{order.address}</p>
        {order.motive && (
          <div className="flex w-full flex-col items-start pt-[4.6px]">
            {(() => {
              const { reason, reminder } = splitCancelReason(order.motive.replace(/^Motivo:\s*/, ""));
              return (
                <div className="flex w-full flex-col items-start gap-2">
                  <p className="w-fit rounded-[2px] bg-surface-high py-1 pl-2 pr-[41.47px] text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-placeholder">
                    {`Motivo: ${reason || "No se indicó un motivo."}`}
                  </p>
                  {reminder && (
                    <p className="w-full rounded-lg bg-[#fef3c7] px-3 py-2 text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-[#92400e]">
                      <span className="block font-bold uppercase">Recordatorio de reembolso</span>
                      {reminder}
                    </p>
                  )}
                </div>
              );
            })()}
          </div>
        )}
      </div>
    </div>
  );
}

function ItemRow({ item, muted }: { item: OrderItem; muted: boolean }) {
  return (
    <div className="flex w-full items-center justify-between rounded-lg bg-[rgba(255,240,237,0.5)] p-2">
      <div className="flex items-center gap-2">
        <div className="flex h-[28px] min-w-[25px] shrink-0 items-center justify-center rounded-[4px] bg-surface-high px-[5px]">
          <span
            className={`whitespace-nowrap text-center text-[12px] font-bold leading-[16px] ${
              muted ? "text-placeholder" : "text-brand"
            }`}
          >
            {item.qty}
          </span>
        </div>
        <div className="flex flex-col items-start">
          <p className={`text-[14px] font-semibold leading-[20px] ${muted ? "text-ink-muted" : "text-ink"}`}>
            {item.name}
          </p>
          <p className={`text-[11px] font-semibold leading-[14px] tracking-[0.22px] ${muted ? "text-placeholder" : "text-ink-muted"}`}>
            {item.detail}
          </p>
        </div>
      </div>
      {item.tag && (
        <span
          className={`${TAG_CLASS} ${
            muted ? "bg-surface-high text-placeholder" : "bg-[#d1fae5] text-[#065f46]"
          }`}
        >
          {item.tag}
        </span>
      )}
    </div>
  );
}

function ManifestColumn({ order }: { order: Order }) {
  const muted = STATUS_STYLE[order.status].muted;
  return (
    <div className="lg:col-span-5 flex flex-col items-start gap-2 self-start">
      <div className="flex w-full items-center justify-between pb-1">
        <p
          className={`whitespace-pre text-[12px] font-bold uppercase leading-[16px] tracking-[0.6px] ${
            muted ? "text-placeholder" : "text-ink-muted"
          }`}
        >
          {order.manifestTitle}
        </p>
        {order.manifestNote && (
          <p
            className={`whitespace-nowrap text-[11px] font-semibold leading-[14px] tracking-[0.22px] ${
              muted ? "text-placeholder" : "text-brand"
            }`}
          >
            {order.manifestNote}
          </p>
        )}
      </div>
      <div className={`flex w-full flex-col gap-1 ${muted ? "opacity-90" : ""}`}>
        {order.items.map((item) => (
          <ItemRow key={item.name} item={item} muted={muted} />
        ))}
      </div>
    </div>
  );
}

const ACTION_BASE =
  "flex w-full flex-col items-center justify-center rounded-lg px-4 py-[10px] text-center text-[12px] leading-[16px] tracking-[0.12px] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] transition-transform active:scale-[0.97]";

const SECTION_LABEL =
  "w-full text-[11px] font-semibold uppercase leading-[14px] tracking-[0.22px] text-ink-muted";

type ActionsColumnProps = {
  order: Order;
  onRequestCancel: (order: Order) => void;
  onRequestTotal: (order: Order) => void;
};

function ActionsColumn({ order, onRequestCancel, onRequestTotal }: ActionsColumnProps) {
  const { completeAssembly, confirmDelivery, busyId } = useOrders();
  const busy = busyId === order.id;
  const base =
    "lg:col-span-3 flex flex-col items-start gap-[7px] self-start rounded-lg bg-[rgba(255,240,237,0.3)] p-4";

  if (order.status === "preparacion" && order.actions.deliver && !order.actions.assemble) {
    return (
      <div className={base}>
        <p className={SECTION_LABEL}>ENTREGA EN LOCAL</p>
        <div className="flex w-full flex-col gap-1 pt-2">
          <button
            type="button"
            onClick={() => confirmDelivery(order.id)}
            disabled={busy}
            className={`${ACTION_BASE} bg-brand-accent font-bold text-white disabled:opacity-60`}
          >
            Confirmar Entrega en Local
          </button>
          {order.actions.cancel && (
            <button
              type="button"
              onClick={() => onRequestCancel(order)}
              className={`${ACTION_BASE} bg-surface-high font-semibold text-ink`}
            >
              Cancelar Pedido
            </button>
          )}
        </div>
      </div>
    );
  }

  if (order.status === "preparacion" && !order.actions.assemble) {
    return (
      <div className={base}>
        <p className={SECTION_LABEL}>ESTATUS ADMINISTRATIVO</p>
        <div className="flex w-full items-center gap-2 pt-1">
          <span className="size-3 rounded-xl bg-[#d9a441]" />
          <span className="text-[12px] font-bold leading-[16px] tracking-[0.12px] text-ink">Esperando anticipo</span>
        </div>
        {order.actions.cancel && (
          <div className="flex w-full flex-col pt-2">
            <button
              type="button"
              onClick={() => onRequestCancel(order)}
              className={`${ACTION_BASE} bg-surface-high font-semibold text-ink`}
            >
              Cancelar Pedido
            </button>
          </div>
        )}
      </div>
    );
  }

  if (order.status === "preparacion") {
    return (
      <div className={base}>
        <p className={SECTION_LABEL}>ASIGNACIÓN LOGÍSTICA</p>
        <div className="flex w-full flex-col gap-1 pt-2">
          <button
            type="button"
            onClick={() => completeAssembly(order.id)}
            disabled={busy}
            className={`${ACTION_BASE} bg-brand-accent font-bold text-white disabled:opacity-60`}
          >
            Completar Armado
          </button>
          {order.actions.cancel && (
            <button
              type="button"
              onClick={() => onRequestCancel(order)}
              className={`${ACTION_BASE} bg-surface-high font-semibold text-ink`}
            >
              Cancelar Pedido
            </button>
          )}
        </div>
      </div>
    );
  }

  if (order.status === "envio") {
    return (
      <div className={base}>
        <p className={SECTION_LABEL}>ESTATUS EN RUTA</p>
        <div className="flex w-full flex-col gap-1 pt-2">
          <button
            type="button"
            onClick={() => confirmDelivery(order.id)}
            disabled={busy}
            className={`${ACTION_BASE} bg-[#004cca] font-bold text-white disabled:opacity-60`}
          >
            Confirmar Entrega en Sucursal
          </button>
        </div>
      </div>
    );
  }

  if (order.status === "entregado") {
    return (
      <div className={base}>
        <div className="flex w-full flex-col gap-1">
          <p className={SECTION_LABEL}>LIQUIDACIÓN CONTABLE</p>
          <div className="flex w-full items-center gap-2 pt-1">
            <span className={`size-3 rounded-xl ${order.settled ? "bg-[#059669]" : "bg-[#d97706]"}`} />
            <span className="whitespace-nowrap text-[12px] font-bold leading-[16px] tracking-[0.12px] text-ink">
              {order.settled ? "Cobro Liquidado" : "Liquidación pendiente"}
            </span>
          </div>
        </div>
        <div className="flex w-full flex-col pt-2">
          <button
            type="button"
            onClick={() => onRequestTotal(order)}
            className={`${ACTION_BASE} bg-surface-high font-bold text-ink`}
          >
            Ver Total
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={base}>
      <p className="w-full text-[11px] font-semibold uppercase leading-[14px] tracking-[0.22px] text-placeholder">
        ESTATUS ADMINISTRATIVO
      </p>
      <div className="flex w-full items-center gap-2 pt-1">
        <span className="size-3 rounded-xl bg-placeholder" />
        <span className="whitespace-nowrap text-[12px] font-bold leading-[16px] tracking-[0.12px] text-ink-muted">
          Sin despacho 
        </span>
      </div>
    </div>
  );
}

type OrderCardProps = {
  order: Order;
  onRequestCancel: (order: Order) => void;
  onRequestTotal: (order: Order) => void;
};

export function OrderCard({ order, onRequestCancel, onRequestTotal }: OrderCardProps) {
  return (
    <article className="flex w-full flex-col items-start gap-6 rounded-lg bg-white p-4 card-soft sm:p-6">
      <CardHead order={order} />
      <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-12">
        <StoreColumn order={order} />
        <ManifestColumn order={order} />
        <ActionsColumn order={order} onRequestCancel={onRequestCancel} onRequestTotal={onRequestTotal} />
      </div>
    </article>
  );
}