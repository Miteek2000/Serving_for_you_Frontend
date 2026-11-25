import type { ReactNode } from "react";
import { ClientPortalProvider } from "@/features/client-portal";

export default function ClienteLayout({ children }: { children: ReactNode }) {
  return <ClientPortalProvider>{children}</ClientPortalProvider>;
}
