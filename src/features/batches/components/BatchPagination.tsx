const BUTTON =
  "rounded-[4px] px-4 py-[6px] text-[12px] font-semibold leading-[16px] tracking-[0.12px] transition-transform active:scale-[0.97] disabled:opacity-60 disabled:active:scale-100";

type BatchPaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export function BatchPagination({ page, totalPages, onPageChange }: BatchPaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <div className="flex w-full items-center justify-center bg-surface-low p-4 sm:justify-end sm:p-6">
      <div className="flex flex-wrap items-center justify-center gap-1">
        <button
          type="button"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
          className={`${BUTTON} bg-surface-high text-ink-muted`}
        >
          Anterior
        </button>
        {pages.map((number) => (
          <button
            key={number}
            type="button"
            aria-current={number === page ? "page" : undefined}
            onClick={() => onPageChange(number)}
            className={`${BUTTON} ${
              number === page
                ? "bg-brand text-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]"
                : "bg-surface-high text-ink"
            }`}
          >
            {number}
          </button>
        ))}
        <button
          type="button"
          disabled={page === totalPages}
          onClick={() => onPageChange(page + 1)}
          className={`${BUTTON} bg-surface-high text-ink`}
        >
          Siguiente
        </button>
      </div>
    </div>
  );
}