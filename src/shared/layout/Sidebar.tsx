"use client";

import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { useEffect } from "react";
import { Boxes, CalendarClock, ClipboardList, Landmark, Lock, Wallet, Croissant, type LucideIcon } from "lucide-react";
import { usePayoutLock } from "@/features/payout/hooks/usePayoutLock";
import { NAV_ITEMS, type NavKey } from "./nav-items";

type SidebarProps = {
  active: NavKey;
  width: 256 | 288;
  open: boolean;
  onClose: () => void;
};

const WIDTH_CLASS = { 256: "w-[256px]", 288: "w-[288px]" } as const;

const ICONS: Record<NavKey, LucideIcon> = {
  catalogo: Boxes,
  pedidos: ClipboardList,
  lotes: CalendarClock,
  cobranza: Wallet,
  cobro: Landmark,
};

export function Sidebar({ active, width, open, onClose }: SidebarProps) {
  const locked = usePayoutLock();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <>
    <div
      aria-hidden
      onClick={onClose}
      className={`fixed inset-0 z-30 bg-[rgba(57,46,44,0.4)] backdrop-blur-[2px] transition-opacity lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
    />
    <aside
      className={`fixed left-0 top-0 z-40 flex h-full max-w-[85vw] ${WIDTH_CLASS[width]} flex-col items-start overflow-y-auto border-r border-[#e8d5cf] bg-surface-low transition-transform duration-200 lg:z-30 lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}
    >
      <div className="flex h-[66px] w-full items-center gap-3 border-b border-[#e8d5cf] bg-surface px-4">
          <span className="flex size-10 items-center justify-center rounded-lg bg-brand drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
            <Croissant className="size-[22px] text-white" strokeWidth={1.75} aria-hidden />
          </span>
        <div className="flex flex-col">
          <p className="whitespace-nowrap text-[18px] font-bold leading-[24px] tracking-[-0.4px] text-brand">
            Serving for You
          </p>
          <p className="whitespace-nowrap text-[10px] font-semibold uppercase leading-[14px] tracking-[0.8px] text-ink-muted/70">
            MAYOREO &amp; DISTRIBUCIÓN
          </p>
        </div>
      </div>

      <nav className="flex w-full flex-col gap-1 px-3 pt-6" onClick={onClose}>
        <div className="flex items-center gap-2 px-3 pb-3">
          <p className="whitespace-nowrap text-[11px] font-bold uppercase leading-[14px] tracking-[0.8px] text-ink-muted/60">
            OPERACIÓN MAYORISTA
          </p>
        </div>
        {NAV_ITEMS.map((item) => {
          const isActive = item.key === active;
          const disabled = locked && item.key !== "cobro";
          if (disabled) {
            return (
              <span
                key={item.key}
                aria-disabled="true"
                title="Registra tu cuenta de cobro para desbloquear"
                className="flex w-full cursor-not-allowed items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-[14px] font-medium leading-[20px] text-ink-muted/40"
              >
                {item.label}
                <Lock className="size-[14px]" strokeWidth={1.75} aria-hidden />
              </span>
            );
          }
          return (
            <Link
              key={item.key}
              href={item.href as Route}
              aria-current={isActive ? "page" : undefined}
              className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-[14px] leading-[20px] transition-colors ${
                isActive
                  ? "bg-brand font-semibold text-white shadow-[0px_4px_10px_rgba(144,63,0,0.25)]"
                  : "font-medium text-ink hover:bg-surface-high"
              }`}
            >
              {item.label}
              {locked && item.key === "cobro" && (
                <span className="rounded-full bg-[#fde7b0] px-2 py-0.5 text-[10px] font-bold uppercase leading-[12px] tracking-[0.4px] text-[#5c3a00]">
                  Requerido
                </span>
              )}
            </Link>
          );
        })}
      </nav>
    </aside>
    </>
  );
}
