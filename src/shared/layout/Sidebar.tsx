import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { Boxes, CalendarClock, ClipboardList, Landmark, Wallet, type LucideIcon } from "lucide-react";
import { NAV_ITEMS, type NavKey } from "./nav-items";

type SidebarProps = {
  active: NavKey;
  width: 256 | 288;
};

const WIDTH_CLASS = { 256: "w-[256px]", 288: "w-[288px]" } as const;

const ICONS: Record<NavKey, LucideIcon> = {
  catalogo: Boxes,
  pedidos: ClipboardList,
  lotes: CalendarClock,
  cobranza: Wallet,
  cobro: Landmark,
};

export function Sidebar({ active, width }: SidebarProps) {
  return (
    <aside
      className={`fixed left-0 top-0 z-30 flex h-full ${WIDTH_CLASS[width]} flex-col items-start border-r border-[#e8d5cf] bg-surface-low`}
    >
      <div className="flex h-[66px] w-full items-center gap-3 border-b border-[#e8d5cf] bg-surface px-4">
        <div className="relative size-[40px] shrink-0 overflow-hidden rounded-lg border border-[#e8d5cf] bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.06)]">
          <Image src="/images/logo.png" alt="Serving for You" fill sizes="40px" className="object-contain p-1" />
        </div>
        <div className="flex flex-col">
          <p className="whitespace-nowrap text-[18px] font-bold leading-[24px] tracking-[-0.4px] text-brand">
            Serving for You
          </p>
          <p className="whitespace-nowrap text-[10px] font-semibold uppercase leading-[14px] tracking-[0.8px] text-ink-muted/70">
            MAYOREO &amp; DISTRIBUCIÓN
          </p>
        </div>
      </div>

      <nav className="flex w-full flex-col gap-1 px-3 pt-6">
        <div className="flex items-center gap-2 px-3 pb-3">
          <p className="whitespace-nowrap text-[11px] font-bold uppercase leading-[14px] tracking-[0.8px] text-ink-muted/60">
            OPERACIÓN MAYORISTA
          </p>
        </div>
        {NAV_ITEMS.map((item) => {
          const isActive = item.key === active;
          const Icon = ICONS[item.key];
          return (
            <Link
              key={item.key}
              href={item.href as Route}
              aria-current={isActive ? "page" : undefined}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-[14px] leading-[20px] transition-colors ${
                isActive
                  ? "bg-brand font-semibold text-white shadow-[0px_4px_10px_rgba(144,63,0,0.25)]"
                  : "font-medium text-ink hover:bg-surface-high"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}