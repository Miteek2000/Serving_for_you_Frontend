import { Landmark, Lock, Truck } from "lucide-react";
import { round2, formatMoney } from "@/shared/lib/money";

type PaymentSummaryProps = { total: number; percent: number };

export function PaymentSummary({ total, percent }: PaymentSummaryProps) {
  const advance = round2((total * percent) / 100);
  const balance = round2(total - advance);

  return (
    <div className="flex w-full flex-col gap-1 rounded-lg bg-surface-high p-4">
      <div className="flex items-center justify-between">
        <p className="text-[14px] leading-5 text-ink">Total Estimado del Pedido:</p>
        <p className="text-[16px] font-bold leading-6 tracking-[-0.08px] text-ink">{`${formatMoney(total)} MXN`}</p>
      </div>

      <div className="py-1" aria-hidden>
        <div className="flex h-2 overflow-clip rounded-xl bg-[#f1dfdb]">
          <div className="h-full bg-brand" style={{ width: `${percent}%` }} />
          <div className="h-full flex-1 bg-[#ddc1b3]" />
        </div>
      </div>

      <div className="flex gap-1 pt-1">
        <div className="flex min-w-px flex-1 flex-col rounded-[4px] bg-white p-2 drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
          <p className="flex items-center gap-1 text-[11px] font-bold uppercase leading-[14px] tracking-[0.22px] text-brand">
            <Lock className="size-3" strokeWidth={2} aria-hidden />
            {`ANTICIPO (${percent}%)`}
          </p>
          <p className="pt-[2px] text-[14px] font-bold leading-5 text-brand">{`${formatMoney(advance)} MXN`}</p>
          <p className="pt-1 text-[11px] font-semibold leading-[13px] tracking-[0.22px] text-ink-muted">
            Transferencia SPEI al confirmar
          </p>
        </div>
        <div className="flex min-w-px flex-1 flex-col rounded-[4px] bg-white p-2 drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
          <p className="flex items-center gap-1 text-[11px] font-bold uppercase leading-[14px] tracking-[0.22px] text-ink-muted">
            <Truck className="size-3" strokeWidth={2} aria-hidden />
            {`SALDO (${100 - percent}%)`}
          </p>
          <p className="pt-[2px] text-[14px] font-bold leading-5 text-ink">{`${formatMoney(balance)} MXN`}</p>
          <p className="pt-1 text-[11px] font-semibold leading-[13px] tracking-[0.22px] text-ink-muted">
            Al recibir tu pedido
          </p>
        </div>
      </div>

      <div className="mt-1 flex flex-col gap-[6px] border-t border-solid border-[#f7e4e0] pt-[5px]">
        <p className="text-[11px] font-bold uppercase leading-[14px] tracking-[0.55px] text-ink-muted">
          {`MÉTODO DE PAGO PARA ANTICIPO (${percent}%)`}
        </p>
        <div className="flex items-center justify-center gap-2 rounded-lg bg-brand-accent px-4 py-2 text-[12px] font-semibold leading-4 text-white">
          <Landmark className="size-[14px]" strokeWidth={1.75} aria-hidden />
          Transferencia SPEI
        </div>
      </div>
    </div>
  );
}
