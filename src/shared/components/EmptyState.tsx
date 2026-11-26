"use client";

import { Button, Spinner } from "@heroui/react";
import type { LucideIcon } from "lucide-react";

type EmptyStateAction = { label: string; onPress: () => void; icon?: LucideIcon; pending?: boolean };

type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: EmptyStateAction;
  className?: string;
};

/** Estado vacío: se usa cuando no hay datos o cuando los filtros no encuentran nada. */
export function EmptyState({ icon: Icon, title, description, action, className = "" }: EmptyStateProps) {
  const ActionIcon = action?.icon;
  return (
    <div
      className={`flex w-full flex-col items-center gap-3 rounded-2xl border border-dashed border-[rgba(144,63,0,0.25)] bg-white/70 px-8 py-14 text-center ${className}`}
    >
      <span className="flex size-14 items-center justify-center rounded-2xl bg-surface-high shadow-[0px_0px_0px_4px_#fff0ed]">
        <Icon className="size-6 text-brand" strokeWidth={1.75} aria-hidden />
      </span>
      <div className="flex max-w-[440px] flex-col gap-1">
        <p className="text-[16px] font-semibold leading-6 tracking-[-0.08px] text-ink">{title}</p>
        {description && <p className="text-[14px] leading-5 text-ink-muted">{description}</p>}
      </div>
      {action && (
        <Button
          onPress={action.onPress}
          isPending={action.pending}
          className="mt-2 gap-1 rounded-lg bg-brand px-5 py-[10px] text-[12px] font-semibold leading-4 tracking-[0.12px] text-white"
        >
          {action.pending ? (
            <Spinner size="sm" color="current" />
          ) : (
            ActionIcon && <ActionIcon className="size-[14px]" strokeWidth={2} aria-hidden />
          )}
          {action.label}
        </Button>
      )}
    </div>
  );
}
