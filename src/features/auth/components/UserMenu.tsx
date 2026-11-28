"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import type { Route } from "next";
import { useTransition } from "react";
import { Avatar } from "@/shared/components/Avatar";
import { useMe } from "../hooks/useMe";
import { logout } from "../services/auth.service";


export function UserMenu({ fallbackName }: { fallbackName?: string }) {
  const router = useRouter();
  const { perfil, loading } = useMe();
  const [isPending, startTransition] = useTransition();
  const name = perfil?.nombre ?? fallbackName ?? "";

  function signOut() {
    startTransition(async () => {
      await logout();
      router.replace("/iniciar-sesion" as Route);
      router.refresh();
    });
  }

  return (
    <div className="flex items-center gap-2 pl-1">
      {loading && !name ? (
        <span className="h-4 w-24 animate-pulse rounded bg-[rgba(221,193,179,0.45)]" aria-hidden />
      ) : (
        <p className="whitespace-nowrap text-[14px] font-bold leading-[17.5px] text-ink">{name}</p>
      )}
      <Avatar name={name || "Usuario"} />
      <button
        type="button"
        onClick={signOut}
        disabled={isPending}
        aria-label="Cerrar sesión"
        title="Cerrar sesión"
        className="ml-1 flex size-9 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-white/70 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-60"
      >
        <LogOut className="size-4" strokeWidth={1.75} aria-hidden />
      </button>
    </div>
  );
}
