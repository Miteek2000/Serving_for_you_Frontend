"use client";

import { useIsClient } from "@/shared/hooks/useIsClient";
import { OWN_DISTRIBUTOR_ID } from "../data/banks";
import { usePayoutAccount } from "../context/PayoutProvider";

/** El distribuidor queda bloqueado en "Datos de Cobro" hasta registrar su cuenta. */
export function usePayoutLock() {
  const isClient = useIsClient();
  const account = usePayoutAccount(OWN_DISTRIBUTOR_ID);
  return isClient && !account;
}
