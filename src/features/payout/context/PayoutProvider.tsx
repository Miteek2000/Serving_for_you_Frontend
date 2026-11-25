"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { PayoutAccount } from "../types";

type PayoutContextValue = {
  accounts: Record<string, PayoutAccount>;
  saveAccount: (distributorId: string, account: PayoutAccount) => void;
};

const PayoutContext = createContext<PayoutContextValue | null>(null);

export function PayoutProvider({ children }: { children: ReactNode }) {
  const [accounts, setAccounts] = useState<Record<string, PayoutAccount>>({});

  const saveAccount = useCallback(
    (distributorId: string, account: PayoutAccount) => setAccounts((current) => ({ ...current, [distributorId]: account })),
    [],
  );

  const value = useMemo(() => ({ accounts, saveAccount }), [accounts, saveAccount]);

  return <PayoutContext.Provider value={value}>{children}</PayoutContext.Provider>;
}

export function usePayout() {
  const context = useContext(PayoutContext);
  if (!context) throw new Error("usePayout debe usarse dentro de <PayoutProvider>");
  return context;
}

export function usePayoutAccount(distributorId?: string | null) {
  const { accounts } = usePayout();
  return distributorId ? accounts[distributorId] : undefined;
}
