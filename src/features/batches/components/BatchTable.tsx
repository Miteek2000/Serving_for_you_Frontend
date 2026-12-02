import type { Batch, BatchTone } from "../types";
import { BatchPagination } from "./BatchPagination";
import { Pencil, SearchX } from "lucide-react";
import { EmptyState } from "@/shared/components/EmptyState";

const TONE: Record<BatchTone, { pill: string; date: string; bar: string }> = {
  critical: { pill: "bg-[#f8c9c4] text-[#8c1410]", date: "text-[#ba1a1a]", bar: "#ba1a1a" },
  rapid: { pill: "bg-[#fae1a6] text-[#6b4200]", date: "text-brand", bar: "#b45309" },
  fresh: { pill: "bg-[#b9ead2] text-[#05583f]", date: "text-ink", bar: "#059669" },
  long: { pill: "bg-[#c9d6fb] text-[#1a3a9c]", date: "text-ink", bar: "#2865ed" },
};

const HEAD_CELL = "text-[11px] font-semibold uppercase leading-[14px] tracking-[0.55px] text-ink-muted";

function BatchRow({ batch, onEdit }: { batch: Batch; onEdit: (batch: Batch) => void }) {
  const tone = TONE[batch.tone];
  return (
    <div className="flex w-full flex-col items-start gap-4 border-t border-surface-high px-4 py-5 first:border-t-0 lg:flex-row lg:justify-center lg:gap-8 lg:border-t-0 lg:py-6 lg:pl-6 lg:pr-4">
      <div className="flex shrink-0 flex-col items-start lg:w-[126.23px]">
        <p className="w-full text-[14px] font-bold leading-[20px] text-ink">{batch.id}</p>
      </div>
      <div className="flex w-full shrink-0 items-center lg:w-[312.47px] lg:pl-2">
        <div className="flex min-w-0 flex-col items-start">
          <p className="whitespace-pre-line text-[16px] font-semibold leading-[20px] tracking-[-0.08px] text-ink">
            {batch.productName}
          </p>
          <p className="line-clamp-2 w-full whitespace-pre-line pt-1 text-[12px] font-normal leading-[16px] text-ink-muted">
            {batch.spec}
          </p>
        </div>
      </div>
      <div className="flex shrink-0 flex-col items-start gap-[6px] lg:w-[164.72px]">
        <span
          className={`whitespace-nowrap rounded-xl px-3 py-1 text-[11px] font-bold leading-[14px] tracking-[0.22px] ${tone.pill}`}
        >
          {batch.statusLabel}
        </span>
        <p className={`whitespace-nowrap text-[12px] font-semibold leading-[16px] tracking-[0.12px] ${tone.date}`}>
          {batch.expiryText}
        </p>
      </div>
      <div className="flex w-full shrink-0 flex-col items-start gap-[6px] lg:w-[204.58px]">
        <div className="flex w-full items-start justify-between gap-2">
          <p className="whitespace-pre-line text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink">
            {batch.availableText}
          </p>
          <p className="whitespace-pre-line text-right text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink-muted">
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
      <div className="flex shrink-0 items-center lg:w-[96px]">
        <button
          type="button"
          onClick={() => onEdit(batch)}
          aria-label={`Editar lote ${batch.id}`}
          className="flex items-center gap-1 rounded-lg bg-surface-high px-3 py-2 text-[12px] font-semibold leading-4 tracking-[0.12px] text-ink transition-transform active:scale-[0.97]"
        >
          <Pencil className="size-[13px]" strokeWidth={1.75} aria-hidden />
          Editar
        </button>
      </div>
    </div>
  );
}

type BatchTableProps = {
  batches: Batch[];
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onClear: () => void;
  onEdit: (batch: Batch) => void;
};

export function BatchTable({ batches, page, totalPages, onPageChange, onClear, onEdit }: BatchTableProps) {
  return (
    <div className="flex w-full flex-col items-start overflow-clip rounded-lg bg-white card-soft">
      <div className="flex w-full flex-col items-start overflow-auto">
        <div className="hidden w-full items-start justify-center bg-surface-low lg:flex">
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
          <div className="flex w-[120px] shrink-0 flex-col items-start px-4 pb-[23.5px] pt-[22.5px]">
            <p className={`whitespace-nowrap ${HEAD_CELL}`}>ACCIÓN</p>
          </div>
        </div>
        <div className="flex w-full flex-col items-start">
          {batches.length > 0 ? (
            batches.map((batch) => <BatchRow key={batch.apiId} batch={batch} onEdit={onEdit} />)
          ) : (
            <div className="w-full p-6">
              <EmptyState
                icon={SearchX}
                title="No encontramos lotes"
                description="Ningún lote coincide con el filtro o la búsqueda actual."
                action={{ label: "Limpiar filtros", onPress: onClear }}
              />
            </div>
          )}
        </div>
      </div>
      <BatchPagination page={page} totalPages={totalPages} onPageChange={onPageChange} />
    </div>
  );
}