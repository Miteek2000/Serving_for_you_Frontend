import { Coffee, Cookie, Croissant, ShieldCheck, Snowflake, Truck, Wheat } from "lucide-react";
import type { ReactNode } from "react";

const DOTS = {
  backgroundImage: "radial-gradient(rgba(144,63,0,0.10) 1px, transparent 1px)",
  backgroundSize: "22px 22px",
  maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
  WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
} as const;

const TRUST = [
  { icon: ShieldCheck, label: "Operación segura" },
  { icon: Truck, label: "Entregas programadas" },
  { icon: Snowflake, label: "Cadena de frío" },
];


export function AuthBackdrop({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-1 items-center justify-center overflow-hidden bg-gradient-to-br from-surface via-[#fff1ec] to-[#fde4d9] p-4">
      <div aria-hidden className="pointer-events-none absolute inset-0" style={DOTS} />
      <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 size-[420px] rounded-full bg-[rgba(180,83,9,0.12)] blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 -right-24 size-[460px] rounded-full bg-[rgba(144,63,0,0.12)] blur-[100px]" />
      <Croissant aria-hidden className="pointer-events-none absolute left-[7%] top-[14%] size-24 -rotate-12 text-brand/[0.07]" strokeWidth={1.25} />
      <Wheat aria-hidden className="pointer-events-none absolute bottom-[12%] left-[10%] size-28 rotate-12 text-brand/[0.07]" strokeWidth={1.25} />
      <Coffee aria-hidden className="pointer-events-none absolute right-[8%] top-[18%] size-24 rotate-6 text-brand/[0.07]" strokeWidth={1.25} />
      <Cookie aria-hidden className="pointer-events-none absolute bottom-[16%] right-[9%] size-24 -rotate-6 text-brand/[0.07]" strokeWidth={1.25} />

      <div className="relative z-10 flex w-full flex-1 flex-col items-center gap-6">
        {children}
      </div>
    </div>
  );
}
