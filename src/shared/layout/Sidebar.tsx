import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { NAV_ITEMS, type NavKey } from "./nav-items";

type SidebarProps = {
  active: NavKey;
  width: 256 | 288;
};

const WIDTH_CLASS = { 256: "w-[256px]", 288: "w-[288px]" } as const;

export function Sidebar({ active, width }: SidebarProps) {
  return (
    <aside
      className={`fixed left-0 top-0 z-30 flex h-full ${WIDTH_CLASS[width]} flex-col items-start bg-surface-low drop-shadow-[0px_1px_4px_rgba(0,0,0,0.04)]`}
    >
      <div className="flex h-[64px] w-full items-center gap-2 bg-surface-low px-4">
        <div className="relative size-[32px] shrink-0">
          <Image src="/images/logo.png" alt="Serving for You" fill sizes="32px" />
        </div>
        <div className="flex flex-col">
          <p className="whitespace-nowrap text-[16px] font-semibold leading-[24px] tracking-[-0.4px] text-brand">
            Serving for You
          </p>
          <p className="whitespace-nowrap text-[11px] font-semibold uppercase leading-[14px] tracking-[0.55px] text-ink-muted">
            MAYOREO &amp; DISTRIBUCIÓN
          </p>
        </div>
      </div>

      <nav className="flex w-full flex-col gap-2 px-4 pt-[24px]">
        <p className="pb-[7.5px] pl-1 pt-[6.5px] text-[11px] font-semibold uppercase leading-[14px] tracking-[0.55px] text-ink-muted">
          OPERACIÓN MAYORISTA
        </p>
        {NAV_ITEMS.map((item) => {
          const isActive = item.key === active;
          return (
            <Link
              key={item.key}
              href={item.href as Route}
              className={`flex w-full items-center rounded-lg px-4 py-2 text-[14px] leading-[20px] ${
                isActive ? "bg-brand text-white" : "text-ink-muted"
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
