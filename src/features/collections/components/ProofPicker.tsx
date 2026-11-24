import { Paperclip, Trash2, Upload } from "lucide-react";
import { FieldMessage } from "@/shared/components/FieldMessage";
import { INVALID, LABEL } from "@/shared/components/form-styles";

type ProofPickerProps = {
  file: File | null;
  onChange: (file: File | null) => void;
  error?: string;
};

export function ProofPicker({ file, onChange, error }: ProofPickerProps) {
  return (
    <div className="flex w-full flex-col items-start gap-[6px]">
      <div className="flex w-full items-center justify-between">
        <span className={LABEL}>
          {"Comprobante de Transferencia "}
          <span className="text-[#ba1a1a]">*</span>
        </span>
        <span className="text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink-muted">
          PDF, PNG, JPG hasta 5MB
        </span>
      </div>

      {file ? (
        <div className="flex w-full items-center justify-between rounded-lg bg-surface-low p-[14px]">
          <div className="flex items-center gap-2">
            <div className="flex size-[36px] items-center justify-center rounded-[4px] bg-[#f1dfdb]">
              <Paperclip className="size-[15px] text-ink-muted" aria-hidden />
            </div>
            <div className="flex flex-col">
              <span className="text-[12px] font-medium leading-[16px] tracking-[0.12px] text-ink">{file.name}</span>
              <span className="text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink-muted">
                {`${Math.max(1, Math.round(file.size / 1024))} KB • Adjuntado correctamente`}
              </span>
            </div>
          </div>
          <button
            type="button"
            aria-label="Quitar comprobante"
            onClick={() => onChange(null)}
            className="flex size-[28px] items-center justify-center rounded-[4px] text-[#ba1a1a]"
          >
            <Trash2 className="size-[14px]" aria-hidden />
          </button>
        </div>
      ) : (
        <label
          className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-surface-low p-[14px] text-[12px] font-semibold text-ink-muted ${
            error ? INVALID : ""
          }`}
        >
          <Upload className="size-[14px]" aria-hidden />
          Adjuntar comprobante
          <input
            type="file"
            accept=".pdf,.png,.jpg,.jpeg"
            className="sr-only"
            onChange={(event) => onChange(event.target.files?.[0] ?? null)}
          />
        </label>
      )}
      <FieldMessage message={error} />
    </div>
  );
}