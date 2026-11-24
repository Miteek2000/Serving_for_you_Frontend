import { Search } from "lucide-react";
import type { OrderFilter, OrderFilterTab } from "../types";

type OrderFiltersProps = {
  tabs: (OrderFilterTab & { count: number })[];
  active: OrderFilter;
  onChange: (id: OrderFilter) => void;
  query: string;
  onQueryChange: (value: string) => void;
};

export function OrderFilters({ tabs, active, onChange, query, onQueryChange }: OrderFiltersProps) {
  return (
    <section className="flex w-full items-center justify-between rounded-lg bg-white p-4 drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
      <div className="flex h-[32px] items-center gap-1">
        {tabs.map((tab) => {
          const isActive = tab.id === active;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(tab.id)}
              className={`flex items-center justify-center whitespace-nowrap rounded-lg px-4 py-2 text-[12px] font-semibold leading-[16px] tracking-[0.12px] ${
                isActive
                  ? "bg-brand text-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]"
                  : "bg-surface-low text-ink-muted"
              }`}
            >
              {tab.id === "todos" ? `${tab.label} (${tab.count})` : tab.label}
            </button>
          );
        })}
      </div>
      <div className="relative w-[300px] shrink-0">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 size-[13.5px] -translate-y-1/2 text-placeholder"
          aria-hidden
        />
        <input
          type="text"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          aria-label="Buscar cafetería, folio o dirección"
          placeholder="Buscar cafetería, #PED o dirección..."
          className="h-[36px] w-full rounded-lg bg-surface-low pl-9 pr-2 text-[12px] text-ink shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] outline-none placeholder:text-placeholder"
        />
      </div>
    </section>
  );
}