import type { ReactNode } from "react";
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

const PL_CLASS = { 256: "pl-[256px]", 288: "pl-[288px]" } as const;

export function AdminShell({ active, searchPlaceholder, sidebarWidth = 256, compactTopbar = false, children }: AdminShellProps) {
  return (
    <div className={`relative flex min-h-screen flex-1 flex-col page-backdrop bg-surface ${PL_CLASS[sidebarWidth]}`}>
      <Sidebar active={active} width={sidebarWidth} />
      <Topbar searchPlaceholder={searchPlaceholder} sidebarWidth={sidebarWidth} compact={compactTopbar} />
      <PayoutGate allowed={active === "cobro"}>{children}</PayoutGate>
    </div>
  );
}
