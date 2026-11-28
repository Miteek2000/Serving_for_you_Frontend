import type { ReactNode } from "react";

export function ClientMain({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto flex w-full max-w-[1400px] flex-col gap-8 px-8 pb-12 pt-8">{children}</main>
  );
}
