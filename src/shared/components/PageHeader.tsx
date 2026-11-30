import type { ReactNode } from "react";

type PageHeaderProps = {
  title: ReactNode;
  description?: string;
  action?: ReactNode;
};

export function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <div className="relative w-full shrink-0">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-clip [mask-image:linear-gradient(to_bottom,black_30%,transparent_100%)]"
      >
        <div className="absolute right-[-48px] top-[-96px] size-[384px] rounded-xl bg-[rgba(255,219,202,0.2)] blur-[32px]" />
        <div className="absolute left-[33.33%] right-[33.88%] top-[48px] h-[320px] rounded-xl bg-[rgba(254,215,203,0.25)] blur-[32px]" />
      </div>
      <div className="relative flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-end">
        <div className="flex max-w-[672px] flex-col items-start">
          <div className="h-[6px] w-full pb-2" />
          <h1 className="text-[24px] font-bold leading-[32px] tracking-[-0.8px] text-ink sm:text-[32px] sm:leading-[40px]">
            {title}
          </h1>
            {description && (
            <p className="w-full pt-1 text-[14px] font-normal leading-[22px] text-ink-muted sm:text-[16px] sm:leading-[24px]">{description}</p>
          )}
        </div>
        {action}
      </div>
    </div>
  );
}