import { Funnel } from "lucide-react";
import type { BatchFilter, BatchFilterTab } from "../types";
import { chipClass } from "@/shared/components/form-styles";

type BatchFiltersProps = {
  tabs: (BatchFilterTab & { count: number })[];
  active: BatchFilter;
  onChange: (id: BatchFilter) => void;
  query: string;
  onQueryChange: (value: string) => void;
};

export function BatchFilters({ tabs, active, onChange, query, onQueryChange }: BatchFiltersProps) {
  return (
    <div className="flex w-full flex-col gap-3 rounded-lg bg-white p-4 card-soft md:flex-row md:items-center md:justify-between">
      <div className="flex flex-wrap items-center gap-1">
        {tabs.map((tab) => {
          const isActive = tab.id === active;
          const showBadge = tab.id !== "todos";
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(tab.id)}
              className={chipClass(isActive)}
            >
              {showBadge ? tab.label : `${tab.label} (${tab.count})`}
              {showBadge && (
                <span className="rounded-xl bg-[#ffdad6] px-[6px] text-[10px] font-bold leading-[16px] tracking-[0.12px] text-[#93000a]">
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div className="relative w-full md:w-[256px]">
        <Funnel
          className="pointer-events-none absolute left-[11.33px] top-1/2 size-3 -translate-y-1/2 text-placeholder"
          aria-hidden
        />
        <input
          type="text"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          aria-label="Filtrar por lote o producto"
          placeholder="Filtrar por lote o producto..."
          className="h-[36px] w-full rounded-[4px] bg-surface-high pl-9 pr-3 text-[12px] text-ink outline-none placeholder:text-[#9ca3af]"
        />
      </div>
    </div>
  );
}