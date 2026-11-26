"use client";

import { useState } from "react";
import { ArrowLeftRight, MapPin } from "lucide-react";
import { BRANCH } from "@/features/client-portal";
import { FieldMessage } from "@/shared/components/FieldMessage";
import { INVALID } from "@/shared/components/form-styles";

type AddressBlockProps = { address: string; onChange: (value: string) => void; error?: string };

export function AddressBlock({ address, onChange, error }: AddressBlockProps) {
  const [editing, setEditing] = useState(false);
  const isBranch = address === BRANCH.address;
  const open = editing || !!error;

  return (
    <div className="flex w-full flex-col gap-[6px] rounded-lg bg-surface-low p-4">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink">Dirección de entrega</p>
        <button
          type="button"
          onClick={() => setEditing((value) => !value)}
          className="flex items-center gap-[2px] text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-brand"
        >
          <ArrowLeftRight className="size-3" strokeWidth={2} aria-hidden />
          {open ? "Listo" : "Cambiar"}
        </button>
      </div>

      {open ? (
        <>
          <textarea
            rows={3}
            maxLength={500}
            value={address}
            onChange={(event) => onChange(event.target.value)}
            aria-label="Dirección de entrega"
            placeholder="Calle, número, colonia, alcaldía y ciudad"
            className={`w-full resize-none rounded-[4px] bg-white p-2 text-[12px] leading-4 text-ink outline-none placeholder:text-placeholder ${
              error ? INVALID : ""
            }`}
          />
          <FieldMessage message={error} />
          {!isBranch && (
            <button
              type="button"
              onClick={() => onChange(BRANCH.address)}
              className="self-start text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink-muted underline"
            >
              Usar mi dirección registrada
            </button>
          )}
        </>
      ) : (
        <div className="flex items-start gap-1 rounded-[4px] bg-white p-1 drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
          <MapPin className="mt-[2px] size-[14px] shrink-0 text-brand" strokeWidth={1.75} aria-hidden />
          <div className="flex min-w-px flex-col">
            <p className="truncate text-[12px] font-semibold leading-4 tracking-[0.12px] text-ink">
              {isBranch ? "Dirección registrada" : "Dirección personalizada"}
            </p>
            <p className="line-clamp-2 text-[12px] leading-4 text-ink-muted">{address}</p>
          </div>
        </div>
      )}
    </div>
  );
}
