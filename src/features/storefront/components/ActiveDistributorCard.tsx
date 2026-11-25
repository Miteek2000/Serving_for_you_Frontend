import { Store } from "lucide-react";

export function ActiveDistributorCard({ name }: { name: string }) {
  return (
    <div className="flex min-w-[340px] items-center gap-4 self-start rounded-lg bg-white p-4 drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
      <span className="flex size-12 items-center justify-center rounded-lg bg-brand-accent">
        <Store className="size-[22px] text-white" strokeWidth={1.75} aria-hidden />
      </span>
      <div className="flex flex-col">
        <p className="text-[11px] font-semibold uppercase leading-[14px] tracking-[0.55px] text-ink-muted">
          DISTRIBUIDOR ACTIVO
        </p>
        <p className="pt-[2px] text-[16px] font-semibold leading-6 tracking-[-0.08px] text-ink">{name}</p>
      </div>
    </div>
  );
}
