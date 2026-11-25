"use client";

import { useState } from "react";
import { OWN_DISTRIBUTOR_ID } from "../data/banks";
import { usePayout } from "../context/PayoutProvider";
import { PayoutForm } from "./PayoutForm";
import { PayoutSummary } from "./PayoutSummary";

export function PayoutBrowser() {
  const { accounts, saveAccount } = usePayout();
  const account = accounts[OWN_DISTRIBUTOR_ID];
  const [editing, setEditing] = useState(false);

  return (
    <section className="flex w-full max-w-[720px] flex-col gap-6 self-center">
      <div className="rounded-lg bg-surface-high p-4">
        <p className="text-[12px] leading-[18px] text-ink-muted">
          Tus clientes ven estos datos al subir el comprobante de su anticipo y al liquidar su saldo por transferencia.
          Mientras no registres una cuenta, no podrán confirmar pedidos contigo.
        </p>
      </div>

      <div className="flex w-full flex-col rounded-lg bg-white p-8 drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
        {account && !editing ? (
          <PayoutSummary account={account} onEdit={() => setEditing(true)} />
        ) : (
          <PayoutForm
            key={editing ? "edit" : "new"}
            initial={account}
            onCancel={account ? () => setEditing(false) : undefined}
            onSave={(data) => {
              saveAccount(OWN_DISTRIBUTOR_ID, data);
              setEditing(false);
            }}
          />
        )}
      </div>
    </section>
  );
}
