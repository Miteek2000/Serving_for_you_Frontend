import Image from "next/image";
import { Croissant } from "lucide-react";
import { formatMoney } from "@/shared/lib/money";
import { lineTotal } from "@/features/client-portal";
import type { CartLine } from "@/features/client-portal";

export function OrderLines({ lines }: { lines: CartLine[] }) {
  return (
    <ul className="flex flex-col rounded-2xl bg-surface p-4">
      {lines.map((line) => (
        <li
          key={line.productId}
          className="flex items-center justify-between gap-4 border-t border-solid border-[rgba(221,193,179,0.2)] py-2 first:border-t-0 first:pt-0 last:pb-0"
        >
          <div className="flex min-w-px items-center gap-4">
            <div className="relative size-14 shrink-0 overflow-clip rounded-lg bg-surface-high shadow-[inset_0px_2px_4px_0px_rgba(0,0,0,0.05)]">
              {line.image ? (
                <Image src={line.image} alt={line.name} fill unoptimized sizes="56px" className="object-cover" />
              ) : (
                <span className="flex size-full items-center justify-center">
                  <Croissant className="size-5 text-brand/40" strokeWidth={1.5} aria-hidden />
                </span>
              )}
            </div>
            <div className="flex min-w-px flex-col">
              <p className="truncate text-[14px] font-bold leading-5 text-ink">{line.name}</p>
              <p className="truncate text-[12px] leading-4 text-ink-muted">{line.description}</p>
            </div>
          </div>
          <div className="flex shrink-0 flex-col items-end">
            <p className="text-[14px] font-bold leading-5 text-ink">{`${line.qty} uds`}</p>
            <p className="text-[12px] leading-4 text-ink-muted">{`${formatMoney(lineTotal(line))} MXN`}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
