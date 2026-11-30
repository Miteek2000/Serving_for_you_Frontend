"use client";

import { X } from "lucide-react";
import { ModalBackdrop } from "@/shared/components/ModalBackdrop";
import { formatMoney } from "@/shared/lib/money";
import { countPieces } from "../services/order.transitions";
import type { Order } from "../types";

type OrderTotalModalProps = {
  order: Order;
  onClose: () => void;
};

export function OrderTotalModal({ order, onClose }: OrderTotalModalProps) {
  return (
    <ModalBackdrop className="bg-[rgba(57,46,44,0.4)] p-3 sm:p-6 backdrop-blur-[2px]">
      <div className="animate-modal-card motion-reduce:animate-none flex w-full max-w-[480px] flex-col items-start overflow-clip rounded-lg bg-white shadow-[0px_20px_50px_0px_rgba(41,21,14,0.18)]">
        <div className="flex w-full items-center justify-between bg-surface-low px-6 py-4">
          <div className="flex flex-col">
            <h2 className="text-[20px] font-semibold leading-[28px] tracking-[-0.2px] text-ink">
              {`Total del pedido ${order.id}`}
            </h2>
            <p className="text-[12px] leading-[16px] text-ink-muted">{`${order.storeName} • ${order.branch}`}</p>
          </div>
          <button
            type="button"
            aria-label="Cerrar"
            onClick={onClose}
            className="flex size-[36px] items-center justify-center rounded-lg"
          >
            <X className="size-[16px] text-ink" strokeWidth={2} aria-hidden />
          </button>
        </div>

        <ul className="flex w-full flex-col px-6 py-2">
          {order.items.map((item) => (
            <li
              key={item.name}
              className="flex items-start justify-between gap-4 border-b border-[rgba(221,193,179,0.4)] py-3 last:border-b-0"
            >
              <div className="flex flex-col">
                <span className="text-[12px] font-semibold leading-[16px] text-ink">{item.name}</span>
                <span className="text-[11px] leading-[16px] text-ink-muted">{item.detail}</span>
              </div>
              <span className="shrink-0 text-[12px] font-bold leading-[16px] text-ink">{item.qty}</span>
            </li>
          ))}
        </ul>

        <div className="flex w-full flex-col gap-1 bg-surface-low px-6 py-4">
          <div className="flex w-full items-center justify-between">
            <span className="text-[12px] font-semibold leading-[16px] text-ink-muted">Piezas totales</span>
            <span className="text-[14px] font-bold leading-[20px] text-ink">{countPieces(order.items)}</span>
          </div>
          <div className="flex w-full items-center justify-between">
            <span className="text-[12px] font-semibold leading-[16px] text-ink-muted">Importe total</span>
            <span className="text-[14px] font-bold leading-[20px] text-ink">{`${formatMoney(order.total)} MXN`}</span>
          </div>
        </div>
      </div>
    </ModalBackdrop>
  );
}