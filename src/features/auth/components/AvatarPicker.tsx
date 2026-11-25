"use client";

import { Camera, Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { Avatar } from "@/shared/components/Avatar";
import { FieldMessage } from "@/shared/components/FieldMessage";
import { clearAvatar, setAvatar, useAvatar } from "@/shared/lib/avatar-store";
import { AVATAR_TYPES, toAvatarDataUrl, validateAvatarFile } from "../services/avatar";

export function AvatarPicker({ name }: { name: string }) {
  const photo = useAvatar();
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string>();

  const onChange = async (file?: File) => {
    if (!file) return;
    const problem = validateAvatarFile(file);
    if (problem) return setError(problem);
    try {
      const saved = setAvatar(await toAvatarDataUrl(file));
      setError(saved ? undefined : "No se pudo guardar la imagen en este navegador.");
    } catch {
      setError("No pudimos leer esa imagen. Prueba con otra.");
    }
  };

  return (
    <div className="flex w-full flex-col items-start gap-[14px]">
      <p className="w-full text-[16px] font-normal uppercase leading-[24px] tracking-[0.8px] text-ink-muted">
        FOTO DE PERFIL
      </p>
      <div className="flex w-full items-center gap-5 rounded-lg bg-surface-low p-4">
        <Avatar name={name || "Tu perfil"} size={80} />
        <div className="flex min-w-px flex-1 flex-col gap-2">
          <p className="text-[14px] leading-5 text-ink-muted">
            Esta imagen se mostrará en tu perfil dentro del portal. Opcional · JPG, PNG o WebP · máx. 2 MB.
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-[14px] font-semibold text-white transition-transform active:scale-[0.97]"
            >
              <Camera className="size-4" strokeWidth={2} aria-hidden />
              {photo ? "Cambiar foto" : "Subir foto"}
            </button>
            {photo && (
              <button
                type="button"
                onClick={() => {
                  clearAvatar();
                  setError(undefined);
                }}
                className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-[14px] font-semibold text-[#ba1a1a] shadow-[0px_1px_1px_rgba(0,0,0,0.05)]"
              >
                <Trash2 className="size-4" strokeWidth={1.75} aria-hidden />
                Quitar
              </button>
            )}
          </div>
          <FieldMessage message={error} />
        </div>
        <input
          ref={inputRef}
          type="file"
          accept={AVATAR_TYPES.join(",")}
          className="sr-only"
          aria-label="Foto de perfil"
          onChange={(event) => {
            void onChange(event.target.files?.[0]);
            event.target.value = "";
          }}
        />
      </div>
    </div>
  );
}
