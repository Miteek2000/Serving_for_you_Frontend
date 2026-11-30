"use client";

import { useState, type ReactNode } from "react";
import { PayoutGate } from "@/features/payout/components/PayoutGate";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import type { NavKey } from "./nav-items";

type AdminShellProps = {
  active: NavKey;
  searchPlaceholder?: string;
  sidebarWidth?: 256 | 288;
  compactTopbar?: boolean;
  children: ReactNode;
};

const PL_CLASS = { 256: "lg:pl-[256px]", 288: "lg:pl-[288px]" } as const;

export function AdminShell({ active, searchPlaceholder, sidebarWidth = 256, compactTopbar = false, children }: AdminShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className={`relative flex min-h-screen min-w-0 flex-1 flex-col page-backdrop bg-surface ${PL_CLASS[sidebarWidth]}`}>
      <Sidebar active={active} width={sidebarWidth} open={menuOpen} onClose={() => setMenuOpen(false)} />
      <Topbar
        searchPlaceholder={searchPlaceholder}
        sidebarWidth={sidebarWidth}
        compact={compactTopbar}
        onMenu={() => setMenuOpen(true)}
      />
      <PayoutGate allowed={active === "cobro"}>{children}</PayoutGate>
    </div>
  );
}
