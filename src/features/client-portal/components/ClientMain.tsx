import type { ReactNode } from "react";

export function ClientMain({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto flex w-full max-w-[1400px] flex-col gap-6 px-4 pb-12 pt-6 sm:gap-8 sm:px-8 sm:pt-8">{children}</main>
  );
}
