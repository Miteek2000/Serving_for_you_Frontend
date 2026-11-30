"use client";

import { Layers } from "lucide-react";
import { useState } from "react";
import { useProductBatches } from "../hooks/useProductBatches";

const DATE = new Intl.DateTimeFormat("es-MX", { day: "2-digit", month: "short", year: "numeric" });

function Rows({ productId }: { productId: string }) {
  const { loading, batches, error } = useProductBatches(productId);

  if (loading) return <p className="text-[12px] text-ink-muted">Cargando lotes…</p>;
  if (error) return <p role="alert" className="text-[12px] font-semibold text-[#ba1a1a]">{error}</p>;
  if (batches.length === 0) return <p className="text-[12px] text-ink-muted">Este producto aún no tiene lotes.</p>;

  return (
    <ul className="flex w-full flex-col gap-2">
      {batches.map((batch) => (
        <li
          key={batch.id_stock}
          className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-surface-low px-4 py-3 text-[12px] leading-4 text-ink"
        >
          <span className="font-semibold">{batch.codigo_lote}</span>
          <span>{`${batch.stock} de ${batch.cantidad_inicial} disponibles`}</span>
          <span className="text-ink-muted">{`Caduca ${DATE.format(new Date(batch.caducidad))}`}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProductBatches({ productId }: { productId: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex w-full flex-col items-start gap-3 bg-white px-4 pb-4 sm:px-6">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex items-center gap-2 rounded-lg bg-surface-high px-4 py-2 text-[12px] font-semibold leading-4 tracking-[0.12px] text-ink"
      >
        <Layers className="size-[13px]" strokeWidth={1.75} aria-hidden />
        {open ? "Ocultar lotes" : "Ver lotes"}
      </button>
      {open && <Rows productId={productId} />}
    </div>
  );
}
