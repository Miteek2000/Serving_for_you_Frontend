import Link from "next/link";
import { Croissant, ShoppingBag, User } from "lucide-react";

export type ClientNavKey = "catalogo" | "pedidos";

export type ClientHeaderProps = {
  active: ClientNavKey;
  user: { name: string; role: string };
  catalogCount?: number;
  shippingCount?: number;
  cart?: { label: string; href: string } | null;
};

const TAB = "flex items-center gap-1 rounded-lg px-4 py-1 text-[14px] leading-5 transition-colors";

export function ClientHeader({ active, user, catalogCount, shippingCount, cart }: ClientHeaderProps) {
  return (
    <header className="sticky top-0 z-30 w-full bg-[rgba(255,248,246,0.9)] shadow-[0px_1px_8px_0px_rgba(41,21,14,0.05)] backdrop-blur-[6px]">
      <div className="flex min-h-[112px] flex-col justify-between px-8 py-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex size-10 items-center justify-center rounded-lg bg-brand drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
              <Croissant className="size-[22px] text-white" strokeWidth={1.75} aria-hidden />
            </span>
            <div className="flex flex-col">
              <p className="whitespace-nowrap text-[16px] font-semibold leading-6 tracking-[-0.4px] text-ink">
                Serving for You
              </p>
              <p className="whitespace-nowrap text-[11px] font-semibold uppercase leading-[14px] tracking-[0.55px] text-ink-muted">
                MAYOREO REPOSTERÍA
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {cart && (
              <Link
                href={cart.href}
                className="flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-[12px] font-semibold leading-4 tracking-[0.12px] text-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] transition-transform active:scale-[0.97]"
              >
                <ShoppingBag className="size-[14px]" strokeWidth={2} aria-hidden />
                {cart.label}
              </Link>
            )}
            <div className="flex items-center gap-2 pl-1">
              <div className="flex flex-col items-end">
                <p className="whitespace-nowrap text-[11px] font-semibold leading-[13.75px] tracking-[0.22px] text-ink">
                  {user.name}
                </p>
                <p className="whitespace-nowrap text-[11px] font-semibold leading-[13.75px] tracking-[0.22px] text-ink-muted">
                  {user.role}
                </p>
              </div>
              <span className="flex size-8 items-center justify-center rounded-xl bg-brand drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
                <User className="size-[14px] text-white" strokeWidth={2} aria-hidden />
              </span>
            </div>
          </div>
        </div>

        <nav className="flex items-center gap-2 pt-1">
          <Link
            href="/distribuidores"
            aria-current={active === "catalogo" ? "page" : undefined}
            className={`${TAB} ${active === "catalogo" ? "bg-surface-high font-semibold text-brand" : "font-medium text-ink-muted hover:bg-surface-low"}`}
          >
            Catálogo Mayoreo
            {catalogCount !== undefined && (
              <span className="rounded-xl bg-[#fed7cb] px-1 py-0.5 text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-[#795c52]">
                {catalogCount}
              </span>
            )}
          </Link>
          <Link
            href="/mis-pedidos"
            aria-current={active === "pedidos" ? "page" : undefined}
            className={`${TAB} ${active === "pedidos" ? "bg-surface-high font-semibold text-brand" : "font-medium text-ink-muted hover:bg-surface-low"}`}
          >
            Mis Pedidos &amp; Rastreo
            {!!shippingCount && (
              <span className="rounded-xl bg-[#dbe1ff] px-1 py-0.5 text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-[#00174b]">
                {shippingCount} en camino
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
