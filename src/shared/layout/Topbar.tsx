import Image from "next/image";
import { Search } from "lucide-react";

type TopbarProps = {
  searchPlaceholder?: string;
  sidebarWidth: 256 | 288;
  compact?: boolean;
};

const LEFT_CLASS = { 256: "left-[256px]", 288: "left-[288px]" } as const;

export function Topbar({ searchPlaceholder, sidebarWidth, compact = false }: TopbarProps) {
  return (
    <header
      className={`fixed right-0 top-0 z-20 flex ${compact ? "h-[40px]" : "h-[64px]"} items-center bg-[rgba(255,248,246,0.9)] px-6 shadow-[0px_1px_8px_0px_rgba(0,0,0,0.04)] backdrop-blur-[12px] ${LEFT_CLASS[sidebarWidth]}`}
    >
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
      <div className="ml-auto flex items-center gap-2 pl-1">
        <div className="flex flex-col items-end">
          <p className="whitespace-nowrap text-[14px] font-bold leading-[17.5px] text-ink">Laura Montes</p>
          <p className="whitespace-nowrap text-[11px] font-semibold leading-[13.75px] tracking-[0.22px] text-ink-muted">
            Operaciones &amp; Logística
          </p>
        </div>
        <div className="relative size-[36px] shrink-0 rounded-xl shadow-[0px_0px_0px_2px_#ffdbca]">
          <Image
            src="/images/profile.png"
            alt="Laura Montes"
            fill
            sizes="36px"
            className="rounded-xl object-cover"
          />
        </div>
      </div>
    </header>
  );
}
