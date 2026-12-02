import { Croissant } from "lucide-react";

export function ClientFooter() {
  return (
    <footer className="mt-auto w-full bg-surface-low py-8">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-start justify-between gap-3 px-4 sm:px-8 lg:flex-row lg:items-center lg:px-12">
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex size-6 items-center justify-center rounded bg-brand-accent">
            <Croissant className="size-[13px] text-white" strokeWidth={2} aria-hidden />
          </span>
          <p className="text-[12px] font-semibold leading-4 tracking-[0.12px] text-ink">Serving for You</p>
          <span className="text-[12px] leading-4 text-ink-muted">•</span>
          <p className="text-[12px] leading-4 text-ink-muted">Red Especializada de Repostería y Café</p>
        </div>
        <p className="text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-placeholder">
          © 2025 Serving for You. Operaciones para Cafeterías.
        </p>
      </div>
    </footer>
  );
}
