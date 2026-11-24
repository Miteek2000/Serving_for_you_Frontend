import type { ReactNode } from "react";
import { BatchesProvider } from "@/features/batches";

export default function LotesLayout({ children }: { children: ReactNode }) {
  return <BatchesProvider>{children}</BatchesProvider>;
}