"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { MAX_QTY, clampQty } from "@/features/client-portal";

type QtyStepperProps = {
  value: number;
  onChange: (value: number) => void;
  label: string;
  compact?: boolean;
};

export function QtyStepper({ value, onChange, label, compact = false }: QtyStepperProps) {
  const [draft, setDraft] = useState<string | null>(null);

  const step = compact ? "size-6 rounded-[2px]" : "size-8 rounded-[4px]";
  const icon = compact ? "size-[9px]" : "size-[10px]";

  const commit = () => {
    if (draft !== null && draft !== "") onChange(clampQty(Number(draft)));
    setDraft(null);
  };

  return (
    <div
      className={`flex items-center bg-surface-high p-[2px] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] ${
        compact ? "rounded-[4px]" : "rounded-lg"
      }`}
    >
      <button
        type="button"
        aria-label={`Disminuir ${label}`}
        disabled={value <= 1}
        onClick={() => onChange(clampQty(value - 1))}
        className={`flex ${step} items-center justify-center text-ink transition-colors hover:bg-white/70 disabled:opacity-40`}
      >
        <Minus className={icon} strokeWidth={2.5} aria-hidden />
      </button>
      <input
        type="text"
        inputMode="numeric"
        aria-label={`Cantidad de ${label}`}
        value={draft ?? String(value)}
        maxLength={String(MAX_QTY).length}
        onChange={(event) => setDraft(event.target.value.replace(/\D/g, ""))}
        onBlur={commit}
        onKeyDown={(event) => event.key === "Enter" && event.currentTarget.blur()}
        className={`bg-transparent text-center font-semibold text-ink outline-none ${
          compact ? "w-7 text-[12px] leading-4" : "w-9 text-[14px] leading-5"
        }`}
      />
      <button
        type="button"
        aria-label={`Aumentar ${label}`}
        disabled={value >= MAX_QTY}
        onClick={() => onChange(clampQty(value + 1))}
        className={`flex ${step} items-center justify-center text-ink transition-colors hover:bg-white/70 disabled:opacity-40`}
      >
        <Plus className={icon} strokeWidth={2.5} aria-hidden />
      </button>
    </div>
  );
}
