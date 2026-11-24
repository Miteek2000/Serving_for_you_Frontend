import { Search } from "lucide-react";
import type { PaymentTab, PaymentTabInfo } from "../types";

type PaymentFiltersProps = {
  tabs: (PaymentTabInfo & { count: number })[];
  active: PaymentTab;
  onChange: (id: PaymentTab) => void;
  query: string;
  onQueryChange: (value: string) => void;
};

export function PaymentFilters({ tabs, active, onChange, query, onQueryChange }: PaymentFiltersProps) {
  return (
    <section className="flex w-full flex-col items-start gap-4 rounded-lg bg-white p-4 drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
      <div className="flex w-full flex-wrap items-center gap-1 pb-1">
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
                  : "bg-surface-low text-ink"
              }`}
            >
              {`${tab.label} (${tab.count})`}
            </button>
          );
        })}
      </div>
      <div className="relative flex w-full items-center pt-1">
        <Search
          className="pointer-events-none absolute left-[13px] top-1/2 size-[15px] -translate-y-1/2 text-placeholder"
          aria-hidden
        />
        <input
          type="text"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          aria-label="Buscar por folio, cafetería o referencia"
          placeholder="Buscar por folio de orden, cafetería, referencia bancaria..."
          className="h-[44px] min-w-px flex-1 rounded-lg bg-surface-low pl-10 pr-4 text-[12px] text-ink outline-none placeholder:text-placeholder"
        />
      </div>
    </section>
  );
}