import { Trash2 } from "lucide-react";
import { formatMoney } from "@/shared/lib/money";
import { lineTotal, useClientPortal } from "@/features/client-portal";
import type { CartLine } from "@/features/client-portal";
import { QtyStepper } from "./QtyStepper";

export function OrderLineRow({ line }: { line: CartLine }) {
  const { changeQty, dropLine } = useClientPortal();

  return (
    <li className="flex flex-col gap-1 border-b border-solid border-surface-high/60 py-2 last:border-b-0">
      <div className="flex items-center justify-between gap-2">
        <p className="min-w-px truncate text-[14px] font-semibold leading-5 text-ink">{line.name}</p>
        <button
          type="button"
          aria-label={`Quitar ${line.name}`}
          onClick={() => dropLine(line.productId)}
          className="flex shrink-0 items-center justify-center rounded-[4px] p-1 text-ink-muted transition-colors hover:bg-surface-high hover:text-[#ba1a1a]"
        >
          <Trash2 className="size-[13px]" strokeWidth={1.75} aria-hidden />
        </button>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <QtyStepper compact value={line.qty} label={line.name} onChange={(qty) => changeQty(line.productId, qty)} />
          <span className="text-[12px] leading-4 text-ink-muted">{`× ${formatMoney(line.unitPrice)}`}</span>
        </div>
        <p className="text-[14px] font-bold leading-5 text-ink">{formatMoney(lineTotal(line))}</p>
      </div>
    </li>
  );
}
