import Link from "next/link";
import { ClipboardList, Croissant, ShoppingBag, Store } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { UserMenu } from "@/features/auth";

export type ClientNavKey = "catalogo" | "pedidos";

export type ClientHeaderProps = {
  active: ClientNavKey;
  user: { name: string; role: string };
  catalogCount?: number;
  shippingCount?: number;
  cart?: { label: string; href: string } | null;
};

type Tab = { key: ClientNavKey; label: string; href: string; icon: LucideIcon };

const TABS: Tab[] = [
  { key: "catalogo", label: "Catálogo Mayoreo", href: "/distribuidores", icon: Store },
  { key: "pedidos", label: "Mis Pedidos", href: "/mis-pedidos", icon: ClipboardList },
];

const TAB =
  "relative flex h-10 flex-1 items-center justify-center gap-2 rounded-xl px-3 text-[13px] sm:px-4 sm:text-[14px] lg:flex-none leading-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export function ClientHeader({ active, user, shippingCount, cart }: ClientHeaderProps) {
  const badge = (key: ClientNavKey) =>
   key === "pedidos" && shippingCount ? (
      <span className="rounded-full bg-[#dbe1ff] px-2 py-0.5 text-[11px] font-semibold leading-[14px] text-[#00174b]">
        {shippingCount} en camino
      </span>
    ) : null;

  return (
    <header className="sticky top-0 z-30 w-full bg-[rgba(255,248,246,0.9)] shadow-[0px_1px_8px_0px_rgba(41,21,14,0.05)] backdrop-blur-[12px]">
      <div className="flex min-h-[72px] flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2 sm:gap-x-8 sm:px-6 lg:flex-nowrap lg:py-0">
        <div className="flex shrink-0 items-center gap-2">
          <span className="flex size-10 items-center justify-center rounded-lg bg-brand drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
            <Croissant className="size-[22px] text-white" strokeWidth={1.75} aria-hidden />
          </span>
          <div className="flex flex-col">
            <p className="whitespace-nowrap text-[16px] font-semibold leading-6 tracking-[-0.4px] text-ink">
              Serving for You
            </p>
            <p className="hidden whitespace-nowrap text-[11px] font-semibold uppercase leading-[14px] tracking-[0.55px] text-ink-muted sm:block">
              MAYOREO REPOSTERÍA
            </p>
          </div>
        </div>

        <span className="hidden h-8 w-px bg-[rgba(221,193,179,0.5)] lg:block" aria-hidden />

        <nav aria-label="Secciones" className="order-last flex w-full items-center gap-1 rounded-2xl bg-surface-low p-1 lg:order-none lg:w-auto">
          {TABS.map(({ key, label, href, icon: Icon }) => {
            const isActive = active === key;
            return (
              <Link
                key={key}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`${TAB} ${
                  isActive
                    ? "bg-white font-semibold text-brand shadow-[0px_1px_3px_rgba(41,21,14,0.12)]"
                    : "font-medium text-ink-muted hover:bg-white/60 hover:text-ink"
                }`}
              >
                <Icon className="size-4" strokeWidth={isActive ? 2.25 : 1.75} aria-hidden />
                {label}
                {badge(key)}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-4">
          {cart && (
            <Link
              href={cart.href}
              className="flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-[12px] font-semibold leading-4 tracking-[0.12px] text-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] transition-transform active:scale-[0.97]"
            >
              <ShoppingBag className="size-[14px]" strokeWidth={2} aria-hidden />
              {cart.label}
            </Link>
          )}
          <UserMenu fallbackName={user.name} />
        </div>
      </div>
    </header>
  );
}
