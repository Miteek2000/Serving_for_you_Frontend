"use client";

import { useMe } from "@/features/auth";
import { saveBankData } from "../services/payout.api";
import type { PayoutAccount } from "../types";

/**
 * Cuenta de cobro del distribuidor con sesión: viene de GET /me (banco, titular y CLABE).
 * Si falta alguno de los tres, la cuenta aún no está registrada.
 */
export function useOwnPayout() {
  const { perfil, loading } = useMe();
  const d = perfil?.distribuidor;
  const account: PayoutAccount | undefined =
    d?.banco && d.titular && d.clabe ? { bank: d.banco, holder: d.titular, clabe: d.clabe } : undefined;

  return {
    loading,
    account,
    /** POST la primera vez y PUT al editar; actualiza el perfil en memoria al terminar. */
    save: (data: PayoutAccount) => saveBankData(data, Boolean(account)),
  };
}
