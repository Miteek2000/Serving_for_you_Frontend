import type { ReactNode } from "react";
import { CatalogProvider } from "@/features/catalog";

export default function CatalogoLayout({ children }: { children: ReactNode }) {
  return <CatalogProvider>{children}</CatalogProvider>;
}