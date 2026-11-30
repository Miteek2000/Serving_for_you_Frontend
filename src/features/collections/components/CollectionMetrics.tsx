import type { ReactNode } from "react";
import { BadgeCheck, LockKeyhole, Truck, Wallet } from "lucide-react";
import { splitMoney } from "../services/collection.format";
import type { CollectionSummary } from "../types";

type MetricProps = {
  label: string;
  whole: string;
  decimals: string;
  wholeColor: string;
  decimalsColor: string;
  icon: ReactNode;
  iconBox: string;
  iconLeft?: number;
};

function Metric({ label, whole, decimals, wholeColor, decimalsColor, icon, iconBox, iconLeft }: MetricProps) {
  const absolute = iconLeft !== undefined;
  return (
    <article className="flex min-w-px flex-1 flex-col items-start overflow-clip rounded-lg bg-white p-4 card-raised sm:p-6">
      <div
        className={`relative w-full ${absolute ? "h-[76px]" : "flex items-start justify-between"}`}
      >
        <div className={`flex flex-col items-start gap-1 ${absolute ? "absolute left-0 top-0" : ""}`}>
          <p className="whitespace-pre text-[11px] font-medium uppercase leading-[14px] tracking-[0.55px] text-ink-muted">
            {label}
          </p>
          <p className="flex h-[40px] items-baseline whitespace-nowrap pt-1">
            <span
              className="text-[32px] font-bold leading-[40px] tracking-[-0.8px]"
              style={{ color: wholeColor }}
            >
              {whole}
            </span>
            <span
              className="text-[16px] font-normal leading-[24px] tracking-[-0.08px]"
              style={{ color: decimalsColor }}
            >
              {decimals}
            </span>
          </p>
        </div>
        <div
          className={`flex h-[40px] items-center justify-center rounded-lg ${iconBox} ${
            absolute ? "absolute top-0" : "shrink-0"
          }`}
          style={absolute ? { left: iconLeft } : undefined}
        >
          {icon}
        </div>
      </div>
    </article>
  );
}

export function CollectionMetrics({ summary }: { summary: CollectionSummary }) {
  const sold = splitMoney(summary.totalSold);
  const advances = splitMoney(summary.advancesCollected);
  const balances = splitMoney(summary.pendingBalances);
  const settled = splitMoney(summary.settledToday);

  return (
    <section className="flex w-full flex-col items-stretch gap-4 lg:flex-row lg:items-start lg:justify-center lg:gap-6">
      <Metric
        label="TOTAL VENDIDO SEMANA"
        whole={sold.whole}
        decimals={sold.decimals}
        wholeColor="#231917"
        decimalsColor="#564338"
        iconBox="w-[24.02px] bg-[rgba(254,215,203,0.4)]"
        icon={<Wallet className="size-[18px] shrink-0 text-brand" strokeWidth={1.75} aria-hidden />}
        iconLeft={155.94}
      />
      <Metric
        label={"ANTICIPOS COBRADOS\n(50%)"}
        whole={advances.whole}
        decimals={advances.decimals}
        wholeColor="#903f00"
        decimalsColor="rgba(144,63,0,0.7)"
        iconBox="w-[26.48px] bg-[rgba(255,219,202,0.5)]"
        icon={<LockKeyhole className="size-[19px] shrink-0 text-brand" strokeWidth={1.75} aria-hidden />}
      />
      <Metric
        label={"SALDOS PENDIENTES\nLIQUIDAR"}
        whole={balances.whole}
        decimals={balances.decimals}
        wholeColor="#b45309"
        decimalsColor="rgba(180,83,9,0.7)"
        iconBox="w-[24.02px] bg-[#fed7cb]"
        icon={<Truck className="size-[19px] shrink-0 text-brand" strokeWidth={1.75} aria-hidden />}
        iconLeft={150.69}
      />
      <Metric
        label={"LIQUIDACIONES\nCOMPLETADAS HOY"}
        whole={settled.whole}
        decimals={settled.decimals}
        wholeColor="#065f46"
        decimalsColor="rgba(6,95,70,0.7)"
        iconBox="w-[26.84px] bg-[#d1fae5]"
        icon={<BadgeCheck className="size-[20px] shrink-0 text-[#059669]" strokeWidth={1.75} aria-hidden />}
      />
    </section>
  );
}
