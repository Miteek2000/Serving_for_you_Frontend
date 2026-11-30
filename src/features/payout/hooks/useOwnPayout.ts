"use client";

import { useMe } from "@/features/auth";
import { usePayout } from "../context/PayoutProvider";
import type { PayoutAccount } from "../types";

/**
 * Cuenta de cobro del distribuidor con sesión iniciada.
 * Se guarda por id de usuario: una cuenta nueva empieza sin datos y no hereda los de otra.
 * Si la API ya trae banco, titular y CLABE (los dio al registrarse), se usan como cuenta registrada.
 */
export function useOwnPayout() {
  const { perfil, loading } = useMe();
  const { accounts, saveAccount } = usePayout();
  const ownId = perfil?.id ?? null;
  const d = perfil?.distribuidor;

  const fromApi: PayoutAccount | undefined =
    d?.banco && d.titular && d.clabe ? { bank: d.banco, holder: d.titular, clabe: d.clabe } : undefined;
  const account = (ownId ? accounts[ownId] : undefined) ?? fromApi;

  return {
    loading,
    account,
    save: (data: PayoutAccount) => {
      if (ownId) saveAccount(ownId, data);
    },
  };
}
