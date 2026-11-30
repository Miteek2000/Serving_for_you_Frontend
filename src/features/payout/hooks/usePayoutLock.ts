"use client";

import { useOwnPayout } from "./useOwnPayout";

/** El distribuidor queda bloqueado en "Datos de Cobro" hasta registrar su cuenta. */
export function usePayoutLock() {
  const { loading, account } = useOwnPayout();
  return !loading && !account;
}
