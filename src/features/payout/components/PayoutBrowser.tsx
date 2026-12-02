"use client";

import { useState } from "react";
import { useOwnPayout } from "../hooks/useOwnPayout";
import { PayoutSkeleton } from "./PayoutSkeleton";
import { PayoutForm } from "./PayoutForm";
import { PayoutSummary } from "./PayoutSummary";

export function PayoutBrowser() {
  const { account, save, loading } = useOwnPayout();
  const [editing, setEditing] = useState(false);

  if (loading) return <PayoutSkeleton />;

  return (
    <section className="flex w-full max-w-[720px] flex-col gap-6 self-center">
      <div className="rounded-lg bg-surface-high p-4">
        <p className="text-[12px] leading-[18px] text-ink-muted">
          Tus clientes ven estos datos al subir el comprobante de su anticipo y al liquidar su saldo por transferencia.
          Mientras no registres una cuenta, no podrán confirmar pedidos contigo.
        </p>
      </div>

      <div className="flex w-full flex-col rounded-lg bg-white p-8 card-soft">
        {account && !editing ? (
          <PayoutSummary account={account} onEdit={() => setEditing(true)} />
        ) : (
          <PayoutForm
            key={editing ? "edit" : "new"}
            initial={account}
            onCancel={account ? () => setEditing(false) : undefined}
            onSave={async (data) => {
              const result = await save(data);
              if (result.ok) setEditing(false);
              return result;
            }}
          />
        )}
      </div>
    </section>
  );
}
