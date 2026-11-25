"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import type { ReactNode } from "react";
import { usePayoutLock } from "../hooks/usePayoutLock";

/** Manda al distribuidor sin cuenta registrada a "Datos de Cobro". */
export function PayoutGate({ allowed, children }: { allowed: boolean; children: ReactNode }) {
  const router = useRouter();
  const locked = usePayoutLock();
  const blocked = locked && !allowed;

  useEffect(() => {
    if (blocked) router.replace("/datos-de-cobro");
  }, [blocked, router]);

  return blocked ? null : children;
}
