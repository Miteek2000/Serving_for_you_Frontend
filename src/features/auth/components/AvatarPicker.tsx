"use client";

import { Camera, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Avatar } from "@/shared/components/Avatar";
import { FieldMessage } from "@/shared/components/FieldMessage";
import { IMAGE_TYPES, validateImageFile } from "@/shared/lib/image-file";

type AvatarPickerProps = {
  file: File | null;
  onChange: (file: File | null) => void;
  error?: string;
};

export function AvatarPicker({ file, onChange, error }: AvatarPickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [loaded, setLoaded] = useState<{ file: File; url: string } | null>(null);
  const preview = file && loaded?.file === file ? loaded.url : null;
  const [localError, setLocalError] = useState<string>();

  useEffect(() => {
    if (!file) return;
    let active = true;
    const reader = new FileReader();
    reader.onload = () => {
      if (active) setLoaded({ file, url: String(reader.result) });
    };
    reader.readAsDataURL(file);
    return () => {
      active = false;
      reader.abort();
    };
  }, [file]);

  function pick(selected?: File) {
    if (!selected) return;
    const problem = validateImageFile(selected);
    setLocalError(problem);
    if (!problem) onChange(selected);
  }

  return (
    <div className="flex w-full flex-col items-start gap-[14px]">
      <p className="w-full text-[16px] font-normal uppercase leading-[24px] tracking-[0.8px] text-ink-muted">
        FOTO DE PERFIL
      </p>
      <div className="flex w-full flex-col items-start gap-4 rounded-lg bg-surface-low p-4 sm:flex-row sm:items-center sm:gap-5">
        <Avatar name="Tu perfil" src={preview} size={80} />
        <div className="flex min-w-px flex-1 flex-col gap-2">
          <p className="text-[14px] leading-5 text-ink-muted">
            Esta imagen se mostrará en tu perfil dentro del portal. Opcional · JPG, PNG o WebP · máx. 5 MB.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-[14px] font-semibold text-white transition-transform active:scale-[0.97]"
            >
              <Camera className="size-4" strokeWidth={2} aria-hidden />
              {file ? "Cambiar foto" : "Subir foto"}
            </button>
            {file && (
              <button
                type="button"
                onClick={() => {
                  onChange(null);
                  setLocalError(undefined);
                }}
                className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-[14px] font-semibold text-[#ba1a1a] shadow-[0px_1px_1px_rgba(0,0,0,0.05)]"
              >
                <Trash2 className="size-4" strokeWidth={1.75} aria-hidden />
                Quitar
              </button>
            )}
          </div>
          <FieldMessage message={localError ?? error} />
        </div>
        <input
          ref={inputRef}
          type="file"
          accept={IMAGE_TYPES.join(",")}
          className="sr-only"
          aria-label="Foto de perfil"
          onChange={(event) => {
            pick(event.target.files?.[0]);
            event.target.value = "";
          }}
        />
      </div>
    </div>
  );
}
