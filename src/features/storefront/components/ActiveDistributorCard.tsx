import Image from "next/image";
import { Store } from "lucide-react";

/** Distribuidor del catálogo abierto: su logo (imagen_url) o, si no subió uno, el ícono de tienda. */
export function ActiveDistributorCard({ name, image }: { name: string; image?: string }) {
  return (
    <div className="flex w-full items-center sm:w-auto sm:min-w-[340px] gap-4 self-start rounded-lg bg-white p-4 card-soft">
      {image ? (
        <span className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-surface-high">
          <Image src={image} alt={`Logo de ${name}`} fill unoptimized sizes="48px" className="object-cover" />
        </span>
      ) : (
        <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-brand-accent">
          <Store className="size-[22px] text-white" strokeWidth={1.75} aria-hidden />
        </span>
      )}
      <div className="flex flex-col">
        <p className="text-[11px] font-semibold uppercase leading-[14px] tracking-[0.55px] text-ink-muted">
          DISTRIBUIDOR ACTIVO
        </p>
        <p className="pt-[2px] text-[16px] font-semibold leading-6 tracking-[-0.08px] text-ink">{name}</p>
      </div>
    </div>
  );
}
