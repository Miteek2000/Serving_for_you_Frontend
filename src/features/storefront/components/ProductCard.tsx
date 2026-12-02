"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Croissant, Plus } from "lucide-react";
import { formatMoney } from "@/shared/lib/money";
import { useClientPortal } from "@/features/client-portal";
import type { DistributorRef, StoreProduct } from "@/features/client-portal";
import { QtyStepper } from "./QtyStepper";

type ProductCardProps = { product: StoreProduct; distributor: DistributorRef };

export function ProductCard({ product, distributor }: ProductCardProps) {
  const { cart, addLine, changeQty } = useClientPortal();
  const [pending, setPending] = useState(1);

  const inCart = cart.lines.find((line) => line.productId === product.id);
  const qty = inCart?.qty ?? pending;

  const add = () =>
    addLine(distributor, {
      productId: product.id,
      name: product.name,
      description: product.description,
      unitPrice: product.price,
      qty: pending,
      image: product.image,
    });

  return (
    <article className="flex flex-col justify-between gap-4 overflow-clip rounded-lg bg-white p-4 card-soft card-lift">
      <div className="flex flex-col gap-4">
        <div className="relative h-[208px] w-full overflow-clip rounded-lg bg-surface-high">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              unoptimized
              sizes="(min-width: 1024px) 380px, 100vw"
              className="object-cover"
            />
          ) : (
            <div className="flex size-full items-center justify-center">
              <Croissant className="size-12 text-brand/40" strokeWidth={1.5} aria-hidden />
            </div>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink-muted">
            <p>{`Tamaño: ${product.sizeLabel}`}</p>
            <p>{`Unidad: ${product.unitLabel}`}</p>
          </div>
          <h3 className="text-[20px] font-semibold leading-7 tracking-[-0.2px] text-ink">{product.name}</h3>
          <p className="line-clamp-2 text-[12px] leading-4 text-ink-muted">{product.description}</p>
        </div>
      </div>

      <div className="-mx-4 -mb-4 flex items-center justify-between rounded-b-lg border-t border-[rgba(144,63,0,0.08)] bg-surface-low/50 px-4 pb-4 pt-3">
        <div className="flex flex-col">
          <p className="text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink-muted">
            {`Mayoreo x ${product.priceUnit}`}
          </p>
          <p className="flex items-baseline gap-1">
            <span className="text-[18px] font-bold leading-6 text-brand">{formatMoney(product.price)}</span>
            <span className="text-[12px] leading-4 text-ink-muted">MXN</span>
          </p>
        </div>

        <div className="flex items-center gap-1">
          <QtyStepper
            value={qty}
            label={product.name}
            onChange={(value) => (inCart ? changeQty(product.id, value) : setPending(value))}
          />
          {inCart ? (
            <span className="flex items-center gap-1 rounded-lg bg-brand px-4 py-2 text-[12px] font-semibold leading-4 tracking-[0.12px] text-white">
              <Check className="size-[14px]" strokeWidth={2.5} aria-hidden />
              Listo
            </span>
          ) : (
            <button
              type="button"
              onClick={add}
              className="flex items-center gap-1 rounded-lg bg-surface-high px-4 py-2 text-[12px] font-semibold leading-4 tracking-[0.12px] text-ink transition-transform active:scale-[0.97]"
            >
              <Plus className="size-[14px]" strokeWidth={2.5} aria-hidden />
              Agregar
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
