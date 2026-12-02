import type { OrderTab } from "@/features/client-portal";
import { ORDER_TABS } from "../hooks/useOrderTabs";

type OrderTabsProps = { tab: OrderTab; counts: Record<OrderTab, number>; onChange: (tab: OrderTab) => void };

export function OrderTabs({ tab, counts, onChange }: OrderTabsProps) {
  return (
    <div role="tablist" className="flex w-full gap-1 overflow-x-auto rounded-2xl bg-surface-low p-[6px] lg:w-auto shadow-[inset_0px_2px_4px_0px_rgba(0,0,0,0.05)]">
      {ORDER_TABS.map((item) => {
        const active = item.id === tab;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            className={`flex flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-lg px-3 py-[10px] sm:px-6 lg:flex-none text-[12px] leading-4 tracking-[0.12px] transition-colors ${
              active
                ? "bg-white font-bold text-brand shadow-[0px_1px_1px_rgba(0,0,0,0.05)]"
                : "font-medium text-ink-muted hover:bg-white/50"
            }`}
          >
            {item.label}
            <span
              className={`rounded-xl px-2 py-[2px] text-[11px] leading-[14px] tracking-[0.22px] ${
                active ? "bg-[#fed7cb] font-bold text-[#795c52]" : "bg-[#f1dfdb] font-semibold text-ink-muted"
              }`}
            >
              {counts[item.id]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
