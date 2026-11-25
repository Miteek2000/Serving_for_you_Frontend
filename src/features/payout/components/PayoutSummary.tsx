import { formatClabe } from "../services/clabe";
import type { PayoutAccount } from "../types";

type PayoutSummaryProps = { account: PayoutAccount; onEdit: () => void };

const ROW = "flex flex-col gap-1";
const LABEL_CLASS = "text-[11px] font-semibold uppercase leading-[14px] tracking-[0.55px] text-ink-muted";

export function PayoutSummary({ account, onEdit }: PayoutSummaryProps) {
  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex items-center justify-between">
        <span className="rounded-xl bg-[#b9ead2] px-3 py-1 text-[11px] font-bold leading-[14px] tracking-[0.22px] text-[#05583f]">
          Cuenta registrada
        </span>
        <button
          type="button"
          onClick={onEdit}
          className="rounded-lg bg-surface-high px-6 py-[10px] text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink transition-transform active:scale-[0.97]"
        >
          Editar datos
        </button>
      </div>

      <dl className="grid w-full grid-cols-2 gap-6">
        <div className={ROW}>
          <dt className={LABEL_CLASS}>Titular</dt>
          <dd className="text-[16px] font-semibold leading-6 text-ink">{account.holder}</dd>
        </div>
        <div className={ROW}>
          <dt className={LABEL_CLASS}>Banco</dt>
          <dd className="text-[16px] font-semibold leading-6 text-ink">{account.bank}</dd>
        </div>
        <div className={`${ROW} col-span-2`}>
          <dt className={LABEL_CLASS}>CLABE interbancaria</dt>
          <dd className="text-[20px] font-bold leading-7 tracking-[1px] text-brand">{formatClabe(account.clabe)}</dd>
        </div>
      </dl>
    </div>
  );
}
