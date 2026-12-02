"use client";

import { Menu, Search } from "lucide-react";
import { UserMenu } from "@/features/auth";

type TopbarProps = {
  searchPlaceholder?: string;
  sidebarWidth: 256 | 288;
  compact?: boolean;
  onMenu: () => void;
};

const LEFT_CLASS = { 256: "lg:left-[256px]", 288: "lg:left-[288px]" } as const;

export function Topbar({ searchPlaceholder, sidebarWidth, compact = false, onMenu }: TopbarProps) {
  return (
    <header
      className={`fixed left-0 right-0 top-0 z-20 flex ${compact ? "h-[56px] lg:h-[40px]" : "h-[64px]"} items-center gap-3 bg-[rgba(255,248,246,0.9)] px-4 sm:px-6 shadow-[0px_1px_8px_0px_rgba(0,0,0,0.04)] backdrop-blur-[12px] ${LEFT_CLASS[sidebarWidth]}`}
    >
      <button
        type="button"
        onClick={onMenu}
        aria-label="Abrir menú"
        className="flex size-10 shrink-0 items-center justify-center rounded-lg text-ink transition-colors hover:bg-surface-high lg:hidden"
      >
        <Menu className="size-5" strokeWidth={2} aria-hidden />
      </button>
      {searchPlaceholder && (
        <div className="relative min-w-px max-w-[576px] flex-1">
          <Search
            className="pointer-events-none absolute left-[12px] top-1/2 size-[15px] -translate-y-1/2 text-placeholder"
            strokeWidth={2}
            aria-hidden
          />
          <input
            type="text"
            placeholder={searchPlaceholder}
            className="h-[40px] w-full rounded-lg bg-white pl-[40px] pr-4 text-[12px] text-ink shadow-[0px_1px_8px_0px_rgba(0,0,0,0.02)] outline-none placeholder:text-placeholder"
          />
        </div>
      )}
      <div className="ml-auto min-w-0">
        <UserMenu role="distribuidor" />
      </div>
    </header>
  );
}
