import type { LucideIcon } from "lucide-react";
import type { HTMLInputTypeAttribute } from "react";
import { FieldMessage } from "@/shared/components/FieldMessage";
import { INVALID } from "@/shared/components/form-styles";

export const REGISTER_INPUT =
  "min-w-px flex-1 rounded-[4px] border border-transparent bg-surface-low pb-[15px] pl-[45px] pr-[17px] pt-[14px] text-[16px] text-ink outline-none placeholder:text-placeholder transition-shadow hover:bg-[#ffe7e1] focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-brand/40";
export const REGISTER_LABEL = "w-full text-[16px] font-normal leading-[24px] text-ink-muted";

type RegisterFieldProps = {
  label: string;
  name: string;
  placeholder: string;
  icon: LucideIcon;
  error?: string;
  onChange: () => void;
  type?: HTMLInputTypeAttribute;
  autoComplete?: string;
  inputMode?: "text" | "tel" | "email";
  maxLength?: number;
};

export function RegisterField({
  label,
  name,
  placeholder,
  icon: Icon,
  error,
  onChange,
  type = "text",
  autoComplete,
  inputMode,
  maxLength,
}: RegisterFieldProps) {
  return (
    <div className="flex min-w-px flex-1 flex-col items-start gap-2">
      <label htmlFor={name} className={REGISTER_LABEL}>
        {label}
      </label>
      <div className="relative flex w-full items-center">
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          inputMode={inputMode}
          maxLength={maxLength}
          aria-invalid={error ? true : undefined}
          onChange={onChange}
          className={`${REGISTER_INPUT} ${error ? INVALID : ""}`}
        />
        <Icon
          className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
          strokeWidth={1.75}
          aria-hidden
        />
      </div>
      <FieldMessage message={error} />
    </div>
  );
}
