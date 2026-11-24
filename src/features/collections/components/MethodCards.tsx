import { Banknote, Landmark } from "lucide-react";
import type { ReactNode } from "react";
import { FieldMessage } from "@/shared/components/FieldMessage";
import { INVALID } from "@/shared/components/form-styles";
import type { PaymentMethod } from "../types";

const OPTIONS: { value: PaymentMethod; title: string; hint: string; icon: ReactNode }[] = [
  {
    value: "EFECTIVO",
    title: "Efectivo al Chofer",
    hint: "Recibo o remisión física",
    icon: <Banknote className="size-5 text-brand" strokeWidth={1.75} aria-hidden />,
  },
  {
    value: "TRANSFERENCIA",
    title: "SPEI al Entregar",
    hint: "Requiere comprobante",
    icon: <Landmark className="size-5 text-brand" strokeWidth={1.75} aria-hidden />,
  },
];

type MethodCardsProps = {
  value: PaymentMethod | null;
  onChange: (value: PaymentMethod) => void;
  error?: string;
};

export function MethodCards({ value, onChange, error }: MethodCardsProps) {
  return (
    <div className="flex w-full flex-col items-start gap-[6px]">
      <p className="text-[12px] font-bold leading-[16px] tracking-[0.12px] text-ink">
        {"Método de Recepción de Pago "}
        <span className="text-[#ba1a1a]">*</span>
      </p>
      <div
        role="radiogroup"
        aria-label="Método de recepción de pago"
        className={`grid w-full grid-cols-2 gap-2 rounded-lg ${error ? INVALID : ""}`}
      >
        {OPTIONS.map((option) => {
          const checked = value === option.value;
          return (
            <label
              key={option.value}
              className={`flex cursor-pointer flex-col gap-1 rounded-lg p-2 transition-transform active:scale-[0.98] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand ${
                checked
                  ? "bg-[rgba(255,219,202,0.2)] shadow-[0px_0px_0px_2px_#903f00,0px_1px_2px_0px_rgba(0,0,0,0.05)]"
                  : "bg-surface-low"
              }`}
            >
              <input
                type="radio"
                name="metodo"
                value={option.value}
                checked={checked}
                onChange={() => onChange(option.value)}
                className="sr-only"
              />
              <span className="flex items-center justify-between">
                {option.icon}
                <span
                  className={`flex size-[14px] items-center justify-center rounded-full ${
                    checked ? "bg-brand" : "bg-[#f1dfdb]"
                  }`}
                >
                  {checked && <span className="size-[6px] rounded-full bg-white" />}
                </span>
              </span>
              <span className="pt-1 text-[12px] font-bold leading-[16px] tracking-[0.12px] text-ink">
                {option.title}
              </span>
              <span className="text-[12px] leading-[16px] text-ink-muted">{option.hint}</span>
            </label>
          );
        })}
      </div>
      <FieldMessage message={error} />
    </div>
  );
}