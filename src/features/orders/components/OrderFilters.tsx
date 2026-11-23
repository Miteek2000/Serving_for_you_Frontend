import { Search } from "lucide-react";
import { ORDER_TABS } from "../data/orders";

export function OrderFilters() {
  return (
    <section className="flex w-full items-center justify-between rounded-lg bg-white p-4 drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
      <div className="flex h-[32px] w-[435.44px] items-center gap-1 overflow-x-auto [scrollbar-width:none]">
        {ORDER_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`flex shrink-0 items-center gap-[6px] rounded-lg px-4 py-2 ${
              tab.active ? "bg-brand" : ""
            }`}
          >
            <span
              className={`whitespace-nowrap text-[12px] font-semibold leading-[16px] tracking-[0.12px] ${
                tab.active ? "text-white" : "text-ink-muted"
              }`}
            >
              {tab.label}
            </span>
            <span
              className={`whitespace-nowrap text-[11px] font-semibold leading-[14px] tracking-[0.22px] ${
                tab.active ? "text-white opacity-90" : "text-placeholder"
              }`}
            >
              ({tab.count})
            </span>
          </button>
        ))}
      </div>
      <div className="relative min-w-[280px]">
        <Search
          className="pointer-events-none absolute left-[14px] top-1/2 size-[13.5px] -translate-y-1/2 text-placeholder"
          aria-hidden
        />
        <input
          type="text"
          placeholder="Buscar cafetería, #PED o dirección..."
          className="h-[40px] w-full rounded-lg bg-surface-low pl-9 pr-3 text-[12px] text-ink outline-none placeholder:text-placeholder"
        />
      </div>
    </section>
  );
}
