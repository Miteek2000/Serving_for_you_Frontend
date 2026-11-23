import { Search } from "lucide-react";
import { PAYMENT_TABS } from "../data/payments";

export function PaymentFilters() {
  return (
    <section className="flex w-full flex-col items-start gap-4 rounded-lg bg-white p-4 drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
      <div className="flex w-full flex-wrap items-center gap-1 pb-1">
        {PAYMENT_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`flex items-center justify-center whitespace-nowrap rounded-lg px-4 py-2 text-[12px] font-semibold leading-[16px] tracking-[0.12px] ${
              tab.active
                ? "bg-brand text-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]"
                : "bg-surface-low text-ink"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="relative flex w-full items-center pt-1">
        <Search
          className="pointer-events-none absolute left-[13px] top-1/2 size-[15px] -translate-y-1/2 text-placeholder"
          aria-hidden
        />
        <input
          type="text"
          placeholder="Buscar por folio de orden, cafetería, referencia bancaria..."
          className="h-[44px] min-w-px flex-1 rounded-lg bg-surface-low pl-10 pr-4 text-[12px] text-ink outline-none placeholder:text-placeholder"
        />
      </div>
    </section>
  );
}
