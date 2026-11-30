import Image from "next/image";
import Link from "next/link";
import { CircleCheck, Store } from "lucide-react";
import type { DistributorRef } from "@/features/client-portal";
import { LinkArrow } from "./LinkArrow";

type DistributorCardProps = { distributor: DistributorRef; isCurrent: boolean };

export function DistributorCard({ distributor, isCurrent }: DistributorCardProps) {
  return (
    <article className="flex min-w-px flex-1 flex-col overflow-clip rounded-2xl bg-white card-soft card-lift">
      {isCurrent ? (
        <div className="flex items-center gap-[6px] bg-brand-accent px-4 py-[6px]">
          <CircleCheck className="size-[13px] text-white" strokeWidth={2} aria-hidden />
          <p className="text-[11px] font-semibold uppercase leading-[14px] tracking-[0.275px] text-white">
            DISTRIBUIDOR ACTUAL DE TU ORDEN
          </p>
        </div>
      ) : (
        <div className="h-[26px] bg-surface-high" />
      )}

      <div className="flex flex-1 flex-col justify-between gap-6 p-6">
        <div className="flex items-center gap-3">
          {distributor.image ? (
            <span className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-surface-high">
              <Image
                src={distributor.image}
                alt={`Logo de ${distributor.name}`}
                fill
                unoptimized
                sizes="48px"
                className="object-cover"
              />
            </span>
          ) : (
            <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-surface-high">
              <Store className="size-[22px] text-brand-accent" strokeWidth={1.75} aria-hidden />
            </span>
          )}
          <h3 className="min-w-0 break-words text-[20px] font-semibold leading-7 tracking-[-0.2px] text-ink">
            {distributor.name}
          </h3>
        </div>
        <Link
          href={`/distribuidores/${distributor.id}`}
          className={`flex items-center justify-center gap-2 rounded-lg px-4 py-[10px] text-[14px] font-semibold leading-5 transition-transform active:scale-[0.98] ${
            isCurrent
              ? "bg-brand-accent text-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]"
              : "bg-surface-high text-ink hover:bg-[#f7e4e0]"
          }`}
        >
          <span className="pr-2 text-left">Ver Catálogo y Precios Mayoreo</span>
          <LinkArrow current={isCurrent} />
        </Link>
      </div>
    </article>
  );
}
