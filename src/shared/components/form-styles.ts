export const LABEL = "text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink";
export const INVALID = "ring-2 ring-[#ba1a1a]/70";

/** Botones de filtro (pestañas de categoría o estado), iguales en todas las vistas. */
export const chipClass = (active: boolean) =>
  `flex shrink-0 items-center justify-center gap-[6px] whitespace-nowrap rounded-lg px-4 py-2 text-[12px] font-semibold leading-4 tracking-[0.12px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
    active
      ? "bg-brand text-white ring-1 ring-inset ring-brand"
      : "bg-surface-low text-ink-muted ring-1 ring-inset ring-[rgba(144,63,0,0.1)] hover:bg-surface-high hover:text-ink"
  }`;
