"use client";

import { Camera, LogOut } from "lucide-react";
import { useRef, useState, useTransition } from "react";
import { Avatar } from "@/shared/components/Avatar";
import { IMAGE_TYPES, validateImageFile } from "@/shared/lib/image-file";
import { useMe } from "../hooks/useMe";
import { LogoutConfirmModal } from "./LogoutConfirmModal";
import { useRoleGuard } from "../hooks/useRoleGuard";
import { changeImage, logout } from "../services/auth.service";
import type { Rol } from "../types/auth.types";

const ICON_BUTTON =
  "flex size-9 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-white/70 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-60";

export function UserMenu({ role, fallbackName }: { role: Rol; fallbackName?: string }) {
  useRoleGuard(role);
  const { perfil, loading } = useMe();
  const [isPending, startTransition] = useTransition();
  const [uploading, setUploading] = useState(false);
  const [problem, setProblem] = useState<string>();
  const [confirming, setConfirming] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const name = perfil?.nombre ?? fallbackName ?? "";
  const business = perfil?.negocio?.trim() && perfil.negocio.trim() !== name ? perfil.negocio.trim() : "";
  const title = business || name;
  const subtitle = business ? name : (perfil?.correo ?? "");

  function signOut() {
    startTransition(async () => {
      await logout();
      window.location.replace("/iniciar-sesion");
    });
  }

  async function upload(file?: File) {
    if (!file) return;
    const invalid = validateImageFile(file);
    if (invalid) return setProblem(invalid);
    setProblem(undefined);
    setUploading(true);
    const result = await changeImage(file);
    setUploading(false);
    if (!result.ok) setProblem(result.message);
  }

  return (
    <div className="relative flex min-w-0 items-center gap-2 pl-1">
      {loading && !name ? (
        <span className="h-4 w-24 animate-pulse rounded bg-[rgba(221,193,179,0.45)]" aria-hidden />
      ) : (
        <div className="flex min-w-0 max-w-[96px] flex-col items-end sm:max-w-[240px]">
          <p className="w-full truncate whitespace-nowrap text-right text-[14px] font-bold leading-[17.5px] text-ink">{title}</p>
          {subtitle && <p className="w-full truncate whitespace-nowrap text-right text-[11px] leading-[14px] text-ink-muted">{subtitle}</p>}
        </div>
      )}
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={uploading || !perfil}
        aria-label="Cambiar foto de perfil"
        title="Cambiar foto de perfil"
        className="group relative rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-default"
      >
        <Avatar name={name || "Usuario"} src={perfil?.imagen_url} className={uploading ? "opacity-60" : ""} />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-xl bg-black/45 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <Camera className="size-4 text-white" strokeWidth={1.75} />
        </span>
      </button>
      <button type="button" onClick={() => setConfirming(true)} disabled={isPending} aria-label="Cerrar sesión" title="Cerrar sesión" className={ICON_BUTTON}>
        <LogOut className="size-4" strokeWidth={1.75} aria-hidden />
      </button>
      <input
        ref={inputRef}
        type="file"
        accept={IMAGE_TYPES.join(",")}
        className="sr-only"
        aria-label="Nueva foto de perfil"
        onChange={(event) => {
          void upload(event.target.files?.[0]);
          event.target.value = "";
        }}
      />
      {confirming && <LogoutConfirmModal busy={isPending} onConfirm={signOut} onCancel={() => setConfirming(false)} />}
      {problem && (
        <p role="alert" className="absolute right-0 top-full mt-1 whitespace-nowrap rounded-md bg-[#ffdad6] px-2 py-1 text-[11px] font-semibold text-[#93000a]">
          {problem}
        </p>
      )}
    </div>
  );
}
