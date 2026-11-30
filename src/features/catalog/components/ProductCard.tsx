import Image from "next/image";
import type { Product } from "../types";
import Link from "next/link";
import type { Route } from "next";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article
      className={`flex flex-col items-start justify-between self-start overflow-clip rounded-lg bg-white card-soft card-lift ${
        product.active ? "" : "opacity-70"
      }`}
    >
      <div className="isolate flex w-full flex-col items-start">
        <div className="relative z-[2] h-[208px] w-full overflow-clip bg-surface-high">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="310px"
            unoptimized
            className="object-cover"
          />
          <div className="absolute left-3 top-3 flex items-center gap-[6px] rounded-xl bg-[rgba(255,255,255,0.9)] px-[10px] py-1 shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] backdrop-blur-[6px]">
            <span
              className="size-2 shrink-0 rounded-xl"
              style={{ backgroundColor: product.sizeDotColor }}
            />
            <span className="whitespace-nowrap text-[11px] font-bold uppercase leading-[14px] tracking-[0.55px] text-ink">
              {product.sizeLabel}
            </span>
          </div>
          <div className="absolute right-3 top-3 rounded-xl bg-[rgba(57,46,44,0.8)] px-[10px] py-1 backdrop-blur-[6px]">
            <span className="whitespace-nowrap text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-[#ffede9]">
              {product.unitLabel}
            </span>
          </div>
          {!product.active && (
            <div className="absolute bottom-3 left-3 rounded-xl bg-[#ffdad6] px-[10px] py-1">
              <span className="text-[11px] font-bold uppercase leading-[14px] tracking-[0.55px] text-[#93000a]">
                Desactivado
              </span>
            </div>
          )}
        </div>

        <div className="relative z-[1] flex w-full flex-col items-start p-6">
          <h3 className="w-full text-[20px] font-bold leading-[28px] tracking-[-0.2px] text-ink">
            {product.name}
          </h3>
          <p className="mt-1 h-[32px] w-full overflow-clip text-[12px] font-normal leading-[16px] text-ink-muted">
            {product.description}
          </p>
          <div className="mt-4 flex w-fit max-w-full flex-wrap items-center gap-x-4 gap-y-2 rounded-lg bg-surface-low p-2">
            <div className="flex flex-col items-start">
              <p className="whitespace-nowrap text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink-muted">
                Precio Mayoreo
              </p>
              <p className="flex items-baseline gap-1 whitespace-nowrap">
                <span className="text-[18px] font-bold leading-[24px] text-brand">{product.price}</span>
                <span className="text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink-muted">
                  {product.priceUnit}
                </span>
              </p>
            </div>
            <div className="flex flex-col items-start border-l border-solid border-[rgba(221,193,179,0.5)] pl-4">
              <p className="whitespace-nowrap text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink-muted">
                Stock disponible
              </p>
              <p className="whitespace-nowrap text-[18px] font-bold leading-[24px] text-ink">{product.stock}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex w-full items-center px-6 pb-6 pt-1">
        <Link
          href={`/catalogo/editar/${product.id}` as Route}
          className="flex min-w-px flex-1 items-center justify-center rounded-lg bg-surface-high p-2 text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink transition-transform hover:bg-[#f7e4e0] active:scale-[0.97]"
        >
          Editar Ficha
        </Link>
      </div>
    </article>
  );
}
