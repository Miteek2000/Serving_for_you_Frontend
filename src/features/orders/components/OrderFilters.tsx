import { Search } from "lucide-react";
import type { OrderFilter, OrderFilterTab } from "../types";
import { chipClass } from "@/shared/components/form-styles";

type OrderFiltersProps = {
  tabs: (OrderFilterTab & { count: number })[];
  active: OrderFilter;
  onChange: (id: OrderFilter) => void;
  query: string;
  onQueryChange: (value: string) => void;
};

export function OrderFilters({ tabs, active, onChange, query, onQueryChange }: OrderFiltersProps) {
  return (
    <section className="flex w-full flex-col gap-3 rounded-lg bg-white p-4 card-soft lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap items-center gap-1">
        {tabs.map((tab) => {
          const isActive = tab.id === active;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(tab.id)}
              className={chipClass(isActive)}
            >
              {tab.id === "todos" ? `${tab.label} (${tab.count})` : tab.label}
            </button>
          );
        })}
      </div>
      <div className="relative w-full shrink-0 lg:w-[300px]">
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