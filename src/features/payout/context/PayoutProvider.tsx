"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import type { PayoutAccount } from "../types";

type Accounts = Record<string, PayoutAccount>;

type PayoutContextValue = {
  accounts: Accounts;
  saveAccount: (distributorId: string, account: PayoutAccount) => void;
};

const KEY = "sfy:payout";
const EMPTY: Accounts = {};
const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cached: Accounts = EMPTY;

function getSnapshot(): Accounts {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    return cached;
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      cached = raw ? (JSON.parse(raw) as Accounts) : EMPTY;
    } catch {
      cached = EMPTY;
    }
  }
  return cached;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

const PayoutContext = createContext<PayoutContextValue | null>(null);

/** Cuentas de cobro guardadas en el navegador mientras no exista backend. */
export function PayoutProvider({ children }: { children: ReactNode }) {
  const accounts = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);

  const saveAccount = useCallback((distributorId: string, account: PayoutAccount) => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...getSnapshot(), [distributorId]: account }));
    } catch {
      /* sin almacenamiento disponible */
    }
    listeners.forEach((listener) => listener());
  }, []);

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
