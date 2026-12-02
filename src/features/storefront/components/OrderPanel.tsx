"use client";

import { Button, Spinner } from "@heroui/react";
import { Info, ReceiptText, ShoppingBasket } from "lucide-react";
import { FormAlert } from "@/shared/components/FormAlert";
import { FieldMessage } from "@/shared/components/FieldMessage";
import { useClientPortal, linesTotal } from "@/features/client-portal";
import { useCheckout } from "../hooks/useCheckout";
import { AddressBlock } from "./AddressBlock";
import { OrderLineRow } from "./OrderLineRow";
import { PaymentSummary } from "./PaymentSummary";

export function OrderPanel() {
  const { cart } = useClientPortal();
  const checkout = useCheckout();
  const count = cart.lines.length;

  return (
    <aside className="flex lg:sticky lg:top-[88px] w-full flex-col gap-4 self-start overflow-clip rounded-lg bg-white p-4 card-soft sm:p-6">
      <div className="flex items-center justify-between border-b border-solid border-surface-high pb-[5px] pt-1">
        <div className="flex items-center gap-1">
          <span className="flex size-7 items-center justify-center rounded-[4px] bg-brand-accent">
            <ReceiptText className="size-[15px] text-white" strokeWidth={1.75} aria-hidden />
          </span>
          <h2 className="text-[16px] font-semibold leading-6 tracking-[-0.08px] text-ink">Orden en Curso</h2>
        </div>
        <span className="rounded-xl bg-[#fed7cb] px-2 py-[2px] text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-[#795c52]">
          {`${count} ${count === 1 ? "Productos en tu pedido" : "Productos en tu pedido"}`}
        </span>
      </div>

      {count > 0 ? (
        <ul className="flex flex-col">
          {cart.lines.map((line) => (
            <OrderLineRow key={line.productId} line={line} />
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-center gap-1 rounded-lg border border-dashed border-[rgba(144,63,0,0.25)] bg-surface-low p-5 text-center">
          <span className="mb-1 flex size-10 items-center justify-center rounded-xl bg-white">
            <ShoppingBasket className="size-5 text-brand" strokeWidth={1.75} aria-hidden />
          </span>
          <p className="text-[12px] font-semibold leading-4 text-ink">Tu orden está vacía</p>
          <p className="text-[12px] leading-4 text-ink-muted">Agrega productos del catálogo para armar tu pedido.</p>
        </div>
      )}
      <FieldMessage message={checkout.linesError} />

      <AddressBlock address={checkout.address} onChange={checkout.changeAddress} error={checkout.addressError} />

      {cart.distributor && (
        <PaymentSummary total={linesTotal(cart.lines)} percent={cart.distributor.advancePercent} />
      )}

      <FormAlert message={checkout.formError} />

      <Button
        onPress={checkout.confirm}
        isPending={checkout.pending}
        className="w-full gap-2 rounded-lg bg-brand py-3 text-[14px] font-semibold leading-5 text-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]"
      >
        {checkout.pending ? <Spinner size="sm" color="current" /> : <ReceiptText className="size-4" strokeWidth={1.75} aria-hidden />}
        Confirmar Pedido
      </Button>

      <p className="flex items-start gap-1 text-[11px] leading-[14px] text-ink-muted">
        <Info className="mt-[1px] size-3 shrink-0 text-brand" strokeWidth={2} aria-hidden />
        <span>
          Tu pedido podrá ser cancelado mientras permanezca en estatus <strong>PENDIENTE</strong>.
        </span>
      </p>
    </aside>
  );
}
