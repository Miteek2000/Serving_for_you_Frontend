import { Search } from "lucide-react";

type ProductFiltersProps = {
  query: string;
  onQuery: (value: string) => void;
  category: string;
  onCategory: (value: string) => void;
  categories: string[];
  all: string;
  total: number;
};

const chip = (active: boolean) =>
  `shrink-0 rounded-lg px-4 py-[6px] text-[12px] font-semibold leading-4 tracking-[0.12px] transition-colors ${
    active ? "bg-brand text-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]" : "bg-surface-high text-ink-muted hover:bg-[#f7e4e0]"
  }`;

export function ProductFilters({ query, onQuery, category, onCategory, categories, all, total }: ProductFiltersProps) {
  return (
    <div className="flex w-full items-center justify-between gap-6 rounded-lg bg-white p-4 drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
      <div className="relative min-w-px max-w-[512px] flex-1">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 size-[15px] -translate-y-1/2 text-ink-muted"
          strokeWidth={2}
          aria-hidden
        />
        <input
          type="search"
          value={query}
          onChange={(event) => onQuery(event.target.value)}
          placeholder="Buscar por producto, tamaño o descripción..."
          aria-label="Buscar producto"
          className="w-full rounded-lg bg-surface-low py-[9px] pl-10 pr-4 text-[14px] text-ink outline-none placeholder:text-ink-muted/70"
        />
      </div>
      <div className="flex items-center gap-1 overflow-auto">
        <button type="button" onClick={() => onCategory(all)} className={chip(category === all)}>
          {`Todos (${total})`}
        </button>
        {categories.map((item) => (
          <button key={item} type="button" onClick={() => onCategory(item)} className={chip(category === item)}>
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
