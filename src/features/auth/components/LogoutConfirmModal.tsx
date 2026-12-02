"use client";

import { LogOut } from "lucide-react";
import { useEffect } from "react";
import { createPortal } from "react-dom";
import { ModalBackdrop } from "@/shared/components/ModalBackdrop";

type LogoutConfirmModalProps = { busy: boolean; onConfirm: () => void; onCancel: () => void };

export function LogoutConfirmModal({ busy, onConfirm, onCancel }: LogoutConfirmModalProps) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !busy) onCancel();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [busy, onCancel]);

  return createPortal(
    <ModalBackdrop className="bg-[rgba(57,46,44,0.6)] p-4 backdrop-blur-[12px]">
      <div className="animate-modal-card motion-reduce:animate-none flex w-full max-w-[400px] flex-col gap-5 rounded-2xl bg-white p-6 shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]">
        <div className="flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[rgba(255,240,237,0.9)] text-brand">
            <LogOut className="size-5" strokeWidth={1.75} aria-hidden />
          </span>
          <div className="flex min-w-0 flex-col gap-1">
            <h2 className="text-[18px] font-bold leading-6 text-ink">¿Cerrar sesión?</h2>
            <p className="text-[13px] leading-5 text-ink-muted">Tendrás que iniciar sesión de nuevo para volver a entrar a tu cuenta.</p>
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            className="rounded-lg bg-surface-high px-5 py-[10px] text-[12px] font-bold leading-4 text-ink disabled:opacity-60"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={busy}
            autoFocus
            className="rounded-lg bg-brand px-5 py-[10px] text-[12px] font-bold leading-4 text-white transition-transform active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {busy ? "Cerrando…" : "Sí, cerrar sesión"}
          </button>
        </div>
      </div>
    </ModalBackdrop>,
    document.body,
  );
}
