import { CircleCheck, Clock, TriangleAlert, type LucideIcon } from "lucide-react";
import type { Batch, BatchTone } from "../types";
import { BATCHES } from "../data/batches";

const TONE: Record<
  BatchTone,
  { pill: string; pillText: string; Icon: LucideIcon; iconSize: string; date: string; bar: string }
> = {
  critical: {
    pill: "bg-[#ffdad6]",
    pillText: "text-[#93000a]",
    Icon: TriangleAlert,
    iconSize: "size-[12.833px]",
    date: "text-[#ba1a1a]",
    bar: "#ba1a1a",
  },
  rapid: {
    pill: "bg-[#fed7cb]",
    pillText: "text-[#795c52]",
    Icon: Clock,
    iconSize: "size-[11.667px]",
    date: "text-brand",
    bar: "#b45309",
  },
  fresh: {
    pill: "bg-[#ecfdf5]",
    pillText: "text-[#065f46]",
    Icon: CircleCheck,
    iconSize: "size-[12.833px]",
    date: "text-ink",
    bar: "#059669",
  },
  long: {
    pill: "bg-[#dbe1ff]",
    pillText: "text-[#00174b]",
    Icon: CircleCheck,
    iconSize: "size-[11.667px]",
    date: "text-ink",
    bar: "#2865ed",
  },
};

const HEAD_CELL = "text-[11px] font-semibold uppercase leading-[14px] tracking-[0.55px] text-ink-muted";

function BatchRow({ batch }: { batch: Batch }) {
  const tone = TONE[batch.tone];
  const Icon = tone.Icon;
  return (
    <div className="flex w-full items-start justify-center gap-8 py-6 pl-6 pr-4">
      <div className="flex w-[126.23px] shrink-0 flex-col items-start">
        <p className="w-full text-[14px] font-bold leading-[20px] text-ink">{batch.id}</p>
      </div>
      <div className="flex w-[312.47px] shrink-0 items-center pl-2">
        <div className="flex flex-col items-start">
          <p className="whitespace-pre text-[16px] font-semibold leading-[20px] tracking-[-0.08px] text-ink">
            {batch.productName}
          </p>
          <p className="w-full whitespace-pre pt-1 text-[12px] font-normal leading-[16px] text-ink-muted">
            {batch.spec}
          </p>
        </div>
      </div>
      <div className="flex w-[164.72px] shrink-0 flex-col items-start gap-[6px]">
        <div
          className={`flex items-center gap-[6px] rounded-xl py-1 pl-2 ${tone.pill}`}
          style={{ paddingRight: batch.pillPaddingRight ?? 8 }}
        >
          <Icon className={`${tone.iconSize} shrink-0 ${tone.pillText}`} strokeWidth={2} aria-hidden />
          <span
            className={`whitespace-pre text-[11px] font-bold leading-[14px] tracking-[0.22px] ${tone.pillText}`}
          >
            {batch.statusLabel}
          </span>
        </div>
        <p className={`whitespace-nowrap text-[12px] font-semibold leading-[16px] tracking-[0.12px] ${tone.date}`}>
          {batch.expiryText}
        </p>
      </div>
      <div className="flex w-[204.58px] shrink-0 flex-col items-start gap-[6px]">
        <div className="flex w-full items-start justify-between">
          <p className="whitespace-pre text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink">
            {batch.availableText}
          </p>
          <p className="whitespace-pre text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink-muted">
            {batch.ratioText}
          </p>
        </div>
        <div className="h-2 w-full overflow-clip rounded-xl bg-surface-high">
          <div
            className="h-full rounded-xl"
            style={{ width: `${batch.percent}%`, backgroundColor: tone.bar }}
          />
        </div>
      </div>
    </div>
  );
}

export function BatchTable() {
  return (
    <div className="flex w-full flex-col items-start overflow-clip rounded-lg bg-white shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]">
      <div className="flex w-full flex-col items-start overflow-auto">
        <div className="flex w-full items-start justify-center bg-surface-low">
          <div className="flex w-[174.23px] shrink-0 flex-col items-start px-6 py-4">
            <p className={HEAD_CELL}>
              IDENTIFICADOR DE
              <br />
              LOTE
            </p>
          </div>
          <div className="flex w-[336.47px] shrink-0 flex-col items-start px-4 pb-[23.5px] pt-[22.5px]">
            <p className={`whitespace-nowrap ${HEAD_CELL}`}>PRODUCTO &amp; ESPECIFICACIÓN</p>
          </div>
          <div className="flex w-[196.72px] shrink-0 flex-col items-start px-4 pb-[23.5px] pt-[22.5px]">
            <p className={`whitespace-nowrap ${HEAD_CELL}`}>VIGENCIA / CADUCIDAD</p>
          </div>
          <div className="flex min-w-[200px] w-[236.58px] shrink-0 flex-col items-start px-4 pb-[23.5px] pt-[22.5px]">
            <p className={`whitespace-nowrap ${HEAD_CELL}`}>DISPONIBILIDAD</p>
          </div>
        </div>
        <div className="flex w-full flex-col items-start">
          {BATCHES.map((batch) => (
            <BatchRow key={batch.id} batch={batch} />
          ))}
        </div>
      </div>
      <div className="flex w-full items-center justify-end bg-surface-low p-6">
        <div className="flex items-center gap-1">
          <button
            type="button"
            className="rounded-[4px] bg-surface-high px-4 py-[6px] text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink-muted opacity-60"
          >
            Anterior
          </button>
          <button
            type="button"
            className="rounded-[4px] bg-brand px-4 py-[6px] text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]"
          >
            1
          </button>
          {["2", "3", "Siguiente"].map((label) => (
            <button
              key={label}
              type="button"
              className="rounded-[4px] bg-surface-high px-4 py-[6px] text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
