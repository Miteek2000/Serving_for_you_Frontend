import { ArrowUpDown, CircleCheck, CircleX, CookingPot } from "lucide-react";
import type { ReactNode } from "react";
import type { Order, OrderStatus } from "../types";

type MetricCardProps = {
  label: string;
  value: string;
  unit: string;
  icon: ReactNode;
  iconBg: string;
  numberTopClass: string;
  barColor?: string;
  progress?: number;
  className?: string;
};

function MetricCard({
  label,
  value,
  unit,
  icon,
  iconBg,
  numberTopClass,
  barColor,
  progress,
  className = "min-w-px flex-1",
}: MetricCardProps) {
  return (
    <article
      className={`relative h-[187px] rounded-lg bg-white p-6 card-raised ${className}`}
    >
      <div className="flex w-full items-center justify-between">
        <p className="whitespace-nowrap text-[11px] font-semibold uppercase leading-[14px] tracking-[0.55px] text-ink-muted">
          {label}
        </p>
        <div className={`flex size-[32px] items-center justify-center rounded-xl ${iconBg}`}>{icon}</div>
      </div>
      <p className={`flex h-[35px] items-baseline gap-1 whitespace-nowrap ${numberTopClass}`}>
        <span className="text-[32px] font-bold leading-[32px] tracking-[-0.8px] text-ink">{value}</span>
        <span className="text-[20px] font-normal leading-[28px] tracking-[-0.2px] text-ink-muted">{unit}</span>
      </p>
      {progress !== undefined && barColor && (
        <div className="absolute bottom-6 left-6 right-6 h-1 overflow-clip rounded-xl bg-surface-high">
          <div
            className="h-full rounded-xl"
            style={{ width: `${progress}%`, backgroundColor: barColor }}
          />
        </div>
      )}
    </article>
  );
}

export function OrderMetrics({ orders }: { orders: Order[] }) {
  const total = orders.length;
  const count = (status: OrderStatus) => orders.filter((order) => order.status === status).length;
  const share = (value: number) => (total ? (value / total) * 100 : 0);
  const unit = (value: number) => (value === 1 ? "pedido" : "pedidos");

  const preparing = count("preparacion");
  const shipping = count("envio");
  const delivered = count("entregado");
  const cancelled = count("cancelado");

  return (
    <section className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 xl:flex xl:items-start xl:justify-center">
      <MetricCard
        label="PENDIENTE"
        value={String(preparing)}
        unit={unit(preparing)}
        iconBg="bg-surface-high"
        icon={<CookingPot className="size-4 text-brand" strokeWidth={1.75} aria-hidden />}
        numberTopClass="mt-4"
        barColor="#903f00"
        progress={share(preparing)}
      />
      <MetricCard
        label="EN ENVIO"
        value={String(shipping)}
        unit={unit(shipping)}
        iconBg="bg-[#fed7cb]"
        icon={<ArrowUpDown className="size-[13.5px] text-brand" strokeWidth={1.75} aria-hidden />}
        numberTopClass="mt-6"
        barColor="#004cca"
        progress={share(shipping)}
      />
      <MetricCard
        label="ENTREGADO"
        value={String(delivered)}
        unit={unit(delivered)}
        iconBg="bg-[#d1fae5]"
        icon={<CircleCheck className="size-4 text-[#059669]" strokeWidth={1.75} aria-hidden />}
        numberTopClass="mt-6"
        barColor="#059669"
        progress={share(delivered)}
      />
      <MetricCard
        label="CANCELADOS"
        value={String(cancelled)}
        unit={unit(cancelled)}
        iconBg="bg-[#ffdad6]"
        icon={<CircleX className="size-[15px] text-[#ba1a1a]" strokeWidth={1.75} aria-hidden />}
        numberTopClass="mt-[15.5px]"
        className="w-full xl:w-[216px] xl:shrink-0"
      />
    </section>
  );
}
