"use client";

import { Button } from "@heroui/react";
import { CirclePlus } from "lucide-react";

export function NewOrderButton() {
  return (
    <Button className="gap-1 rounded-lg bg-brand-accent px-6 py-[10px] text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-white shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)]">
      <CirclePlus className="size-[16.667px]" strokeWidth={1.75} aria-hidden />
      Generar Orden Manual
    </Button>
  );
}