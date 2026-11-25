import type { ReactNode } from "react";
import { Banknote, CookingPot, Truck } from "lucide-react";
import { formatMoney } from "@/shared/lib/money";

type OrderMetricsProps = { inRoute: number; assembling: number; balanceToday: number };

function Metric({ label, value, icon, tone }: { label: string; value: string; icon: ReactNode; tone: string }) {
  return (
    <article className="flex min-w-px flex-1 items-center gap-4 rounded-2xl bg-white p-6 shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
      <span className={`flex size-12 items-center justify-center rounded-lg ${tone}`}>{icon}</span>
      <div className="flex flex-col">
        <p className="text-[11px] font-semibold uppercase leading-[14px] tracking-[0.275px] text-ink-muted">{label}</p>
        <p className="text-[20px] font-semibold leading-7 tracking-[-0.2px] text-ink">{value}</p>
      </div>
    </article>
  );
}

const pedidos = (count: number) => `${count} ${count === 1 ? "Pedido" : "Pedidos"}`;

export function OrderMetrics({ inRoute, assembling, balanceToday }: OrderMetricsProps) {
  return (
    <section className="flex w-full gap-4">
      <Metric
        label="EN RUTA"
        value={pedidos(inRoute)}
        tone="bg-[#dbe1ff]"
        icon={<Truck className="size-6 text-[#004cca]" strokeWidth={1.75} aria-hidden />}
      />
      <Metric
        label="EN ARMADO"
        value={pedidos(assembling)}
        tone="bg-[#fed7cb]"
        icon={<CookingPot className="size-6 text-brand" strokeWidth={1.75} aria-hidden />}
      />
      <Metric
        label="SALDO A LIQUIDAR HOY"
        value={`${formatMoney(balanceToday)} MXN`}
        tone="bg-[#f7e4e0]"
        icon={<Banknote className="size-6 text-brand" strokeWidth={1.75} aria-hidden />}
      />
    </section>
  );
}
