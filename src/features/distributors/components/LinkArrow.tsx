"use client";

import { Spinner } from "@heroui/react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { useLinkStatus } from "next/link";

/** Flecha del enlace; mientras la página destino carga, se cambia por un spinner. */
export function LinkArrow({ current }: { current: boolean }) {
  const { pending } = useLinkStatus();
  if (pending) return <Spinner size="sm" color="current" />;
  return current ? (
    <ArrowRight className="size-3 shrink-0" strokeWidth={2.5} aria-hidden />
  ) : (
    <ChevronRight className="size-3 shrink-0" strokeWidth={2.5} aria-hidden />
  );
}
