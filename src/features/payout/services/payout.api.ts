import { setMe } from "@/features/auth";
import type { Perfil } from "@/features/auth";
import { request } from "@/shared/lib/http";
import type { PayoutAccount } from "../types";

/** Primera vez: POST /me/datos-bancarios. Si ya hay cuenta: PUT. Devuelve el perfil actualizado. */
export async function saveBankData(account: PayoutAccount, alreadyRegistered: boolean) {
  const result = await request<Perfil>("/api/me/datos-bancarios", {
    method: alreadyRegistered ? "PUT" : "POST",
    body: { banco: account.bank, titular: account.holder, clabe: account.clabe },
  });
  if (result.ok) setMe(result.data);
  return result;
}
