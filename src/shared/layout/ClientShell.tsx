import type { ReactNode } from "react";
import { ClientFooter } from "./ClientFooter";
import { ClientHeader, type ClientHeaderProps } from "./ClientHeader";

export function ClientShell({ children, ...header }: ClientHeaderProps & { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-1 flex-col page-backdrop bg-surface">
      <ClientHeader {...header} />
      {children}
      <ClientFooter />
    </div>
  );
}
