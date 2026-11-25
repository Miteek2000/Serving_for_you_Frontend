"use client";

import { Button } from "@heroui/react";
import { Info, ReceiptText } from "lucide-react";
import { FieldMessage } from "@/shared/components/FieldMessage";
import { useClientPortal, linesTotal } from "@/features/client-portal";
import { usePayoutAccount } from "@/features/payout";
import { useCheckout } from "../hooks/useCheckout";
import { AddressBlock } from "./AddressBlock";
import { OrderLineRow } from "./OrderLineRow";
import { PaymentSummary } from "./PaymentSummary";

export function OrderPanel() {
  const { cart } = useClientPortal();
  const checkout = useCheckout();
  const account = usePayoutAccount(cart.distributor?.id);
  const noAccount = !!cart.distributor && !account;
  const count = cart.lines.length;

  return (
    <aside className="sticky top-[128px] flex w-full flex-col gap-4 self-start overflow-clip rounded-lg bg-white p-6 shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)]">
      <div className="flex items-center justify-between border-b border-solid border-surface-high pb-[5px] pt-1">
        <div className="flex items-center gap-1">
          <span className="flex size-7 items-center justify-center rounded-[4px] bg-brand-accent">
            <ReceiptText className="size-[15px] text-white" strokeWidth={1.75} aria-hidden />
          </span>
          <h2 className="text-[16px] font-semibold leading-6 tracking-[-0.08px] text-ink">Orden en Curso</h2>
        </div>
        <span className="rounded-xl bg-[#fed7cb] px-2 py-[2px] text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-[#795c52]">
          {`${count} ${count === 1 ? "Línea Seleccionada" : "Líneas Seleccionadas"}`}
        </span>
      </div>

      {count > 0 ? (
        <ul className="flex flex-col">
          {cart.lines.map((line) => (
            <OrderLineRow key={line.productId} line={line} />
          ))}
        </ul>
      ) : (
        <div className="flex flex-col gap-1 rounded-lg bg-surface-low p-4 text-center">
          <p className="text-[12px] font-semibold leading-4 text-ink">Tu orden está vacía</p>
          <p className="text-[12px] leading-4 text-ink-muted">Agrega productos del catálogo para armar tu pedido.</p>
        </div>
      )}
      <FieldMessage message={checkout.linesError} />

      <AddressBlock address={checkout.address} onChange={checkout.changeAddress} error={checkout.addressError} />

      {cart.distributor && (
        <PaymentSummary total={linesTotal(cart.lines)} percent={cart.distributor.advancePercent} />
      )}

      <Button
        onPress={checkout.confirm}
        isDisabled={noAccount}
        className="w-full gap-2 rounded-lg bg-brand py-3 text-[14px] font-semibold leading-5 text-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]"
      >
        <ReceiptText className="size-4" strokeWidth={1.75} aria-hidden />
        Confirmar Pedido
      </Button>

      {noAccount && (
        <p className="rounded-lg bg-[#fff0d6] p-3 text-[11px] leading-[14px] text-ink-muted">
          Este distribuidor aún no registra la cuenta donde recibe el anticipo, por eso no puedes confirmar el pedido
          todavía.
        </p>
      )}

      <p className="flex items-start gap-1 text-[11px] leading-[14px] text-ink-muted">
        <Info className="mt-[1px] size-3 shrink-0 text-brand" strokeWidth={2} aria-hidden />
        <span>
          Tu pedido podrá ser cancelado sin penalización mientras permanezca en estatus <strong>PENDIENTE</strong>.
        </span>
      </p>
    </aside>
  );
}
