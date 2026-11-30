import { Network } from "lucide-react";

export function HowItWorksBanner() {
  return (
    <section className="flex w-full items-center gap-4 rounded-2xl bg-[#f7e4e0] p-4 sm:p-8 drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-brand-accent drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
        <Network className="size-6 text-white" strokeWidth={1.75} aria-hidden />
      </span>
      <div className="flex max-w-[768px] flex-col gap-1">
        <h2 className="text-[16px] font-semibold leading-6 tracking-[-0.08px] text-ink">
          ¿Cómo funciona la compra a distribuidores independientes?
        </h2>
        <p className="text-[14px] leading-5 text-ink-muted">
          Cada distribuidor gestiona su propio inventario en cocina, reparto y política de anticipo comercial (50%).
          Tu orden en curso pertenece a un solo distribuidor a la vez.
        </p>
      </div>
    </section>
  );
}
