import "server-only";
import { cookies } from "next/headers";
import { COOKIE_OPTIONS, ROLE_COOKIE, SESSION_COOKIE, SESSION_MAX_AGE, isTokenFresh } from "../lib/cookies";
import type { Rol } from "../types/auth.types";

export async function setSession(token: string, rol: Rol) {
  const store = await cookies();
  store.set(SESSION_COOKIE, token, { ...COOKIE_OPTIONS, maxAge: SESSION_MAX_AGE });
  store.set(ROLE_COOKIE, rol, { ...COOKIE_OPTIONS, maxAge: SESSION_MAX_AGE });
}

export async function clearSession() {
  const store = await cookies();
  store.set(SESSION_COOKIE, "", { ...COOKIE_OPTIONS, maxAge: 0 });
  store.set(ROLE_COOKIE, "", { ...COOKIE_OPTIONS, maxAge: 0 });
}

export async function getToken(): Promise<string | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return isTokenFresh(token) ? (token as string) : null;
}
