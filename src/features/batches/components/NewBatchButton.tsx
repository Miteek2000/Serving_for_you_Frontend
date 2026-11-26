"use client";

import { Button, Spinner } from "@heroui/react";
import { CirclePlus } from "lucide-react";
import { useRouter } from "next/navigation";
import type { Route } from "next";
import { useTransition } from "react";

export function NewBatchButton() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      onPress={() => startTransition(() => router.push("/lotes/nuevo" as Route))}
      isPending={isPending}
      className="gap-1 rounded-lg bg-brand px-6 py-3 text-[14px] font-medium leading-[20px] text-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]"
    >
      {isPending ? <Spinner size="sm" color="current" /> : <CirclePlus className="size-[15px]" strokeWidth={1.75} aria-hidden />}
      Registrar Nuevo Lote
    </Button>
  );
}