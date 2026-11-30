import { CalendarClock, Check, Navigation, Package, Truck } from "lucide-react";
import { formatDay, formatStamp } from "@/shared/lib/stamp";
import { balanceOf, stepOf } from "@/features/client-portal";
import type { ClientOrder } from "@/features/client-portal";
import { formatMoney } from "@/shared/lib/money";

type Step = { title: string; note?: string };

function stepsOf(order: ClientOrder): Step[] {
  const advance = order.advance;
  const first =
    advance.status === "CONFIRMADO"
      ? `${formatStamp(order.placedAt)} · Pagado ${advance.percent}%`
      : advance.status === "POR_VALIDAR"
        ? "Comprobante en validación"
        : advance.status === "RECHAZADO"
          ? "Comprobante rechazado: vuelve a subirlo"
          : `Sube tu comprobante del ${advance.percent}%`;

  return [
    { title: "1. Confirmado y Anticipo", note: first },
    { title: "2. En Preparación", note: advance.confirmedAt ? formatStamp(advance.confirmedAt) : undefined },
    {
      title: "3. En Ruta",
      note:
        order.estimatedDate && order.stage !== "ENTREGADO"
          ? `Llega ${formatDay(order.estimatedDate)}`
          : undefined,
    },
    {
      title: "4. Recepción y Liquidación",
      note: order.deliveredAt
        ? `${formatStamp(order.deliveredAt)}${order.settlement ? ` · ${order.settlement.method === "EFECTIVO" ? "Efectivo" : "Transferencia"}` : ""}`
        : balanceOf(order) > 0
          ? `Liquidación (${formatMoney(balanceOf(order))}) · efectivo o transferencia`
          : undefined,
    },
  ];
}

const ICONS = [Check, Package, Navigation, Truck];

export function ShippingSteps({ order }: { order: ClientOrder }) {
  const current = stepOf(order) ?? 1;
  const delivered = order.stage === "ENTREGADO";
  const steps = stepsOf(order);

  return (
    <section className="flex flex-col gap-4 rounded-2xl bg-surface-low p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-[12px] font-bold uppercase leading-4 tracking-[0.6px] text-ink">
          <Truck className="size-4 text-brand" strokeWidth={1.75} aria-hidden />
          Estatus de Envío
        </p>
        <p className="text-[11px] font-bold leading-[14px] tracking-[0.22px] text-brand">
          {delivered ? "Pedido completado" : `Paso ${current} de 4 en progreso`}
        </p>
      </div>

      {order.estimatedDate && !delivered && (
        <div className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[rgba(255,182,142,0.35)]">
            <CalendarClock className="size-4 text-brand" strokeWidth={1.75} aria-hidden />
          </span>
          <div className="flex flex-col">
            <p className="text-[11px] font-semibold uppercase leading-[14px] tracking-[0.55px] text-ink-muted">
              Fecha estimada de entrega
            </p>
            <p className="text-[14px] font-bold capitalize leading-5 text-ink">{formatDay(order.estimatedDate)}</p>
          </div>
        </div>
      )}

      <ol className="flex gap-4 overflow-x-auto pb-2 pt-2">
        {steps.map((step, index) => {
          const position = index + 1;
          const done = delivered || position < current;
          const active = !delivered && position === current;
          const Icon = done ? Check : ICONS[index];
          return (
            <li key={step.title} className="flex min-w-[132px] flex-1 flex-col gap-1">
              <div className="flex items-center gap-1">
                <span
                  className={`flex size-8 shrink-0 items-center justify-center rounded-xl ${
                    done
                      ? "bg-brand shadow-[0px_1px_1px_rgba(0,0,0,0.05)]"
                      : active
                        ? "bg-brand-accent shadow-[0px_0px_0px_4px_rgba(255,182,142,0.5),0px_4px_6px_-1px_rgba(0,0,0,0.1)]"
                        : "bg-[#f1dfdb]"
                  }`}
                >
                  <Icon
                    className={`size-[15px] ${done || active ? "text-white" : "text-ink-muted/60"}`}
                    strokeWidth={2}
                    aria-hidden
                  />
                </span>
                {position < steps.length && (
                  <span
                    className={`h-1 min-w-px flex-1 rounded-xl ${
                      done ? "bg-brand" : "bg-[#f1dfdb]"
                    }`}
                  />
                )}
              </div>
              <div className="flex flex-col pt-1">
                <p
                  className={`text-[12px] leading-4 tracking-[0.12px] ${
                    done ? "font-bold text-ink" : active ? "font-bold text-brand" : "font-semibold text-ink"
                  }`}
                >
                  {step.title}
                </p>
                {step.note && <p className="text-[12px] leading-4 text-ink-muted">{step.note}</p>}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
