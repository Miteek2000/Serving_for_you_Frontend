import { Search } from "lucide-react";

type DistributorSearchProps = { value: string; onChange: (value: string) => void };

export function DistributorSearch({ value, onChange }: DistributorSearchProps) {
  return (
    <div className="relative w-full rounded-lg shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]">
      <Search
        className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-brand-accent"
        strokeWidth={2}
        aria-hidden
      />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Buscar por nombre de distribuidor..."
        aria-label="Buscar distribuidor"
        className="w-full rounded-lg bg-white py-[15px] pl-12 pr-4 text-[14px] text-ink outline-none placeholder:text-placeholder"
      />
    </div>
  );
}
