import type {
  LoginBody,
  Perfil,
  RegistroClienteBody,
  RegistroDistribuidorBody,
  Rol,
  ServiceResult,
} from "../types/auth.types";
import { resetMe } from "../hooks/useMe";

/** El navegador solo habla con /api/auth/* (mismo origen); el token vive en una cookie httpOnly. */
async function request<T>(path: string, init?: { method?: "GET" | "POST"; body?: unknown }): Promise<ServiceResult<T>> {
  try {
    const response = await fetch(path, {
      method: init?.method ?? "GET",
      headers: init?.body !== undefined ? { "Content-Type": "application/json" } : undefined,
      body: init?.body !== undefined ? JSON.stringify(init.body) : undefined,
      credentials: "same-origin",
      cache: "no-store",
    });
    const data = (await response.json().catch(() => null)) as
      | (T & { message?: string; fields?: Record<string, string> })
      | null;

    if (response.ok && data) return { ok: true, data };
    return {
      ok: false,
      status: response.status,
      message: data?.message ?? "No pudimos completar la solicitud. Inténtalo de nuevo.",
      fields: data?.fields,
    };
  } catch {
    return { ok: false, status: 0, message: "Sin conexión. Revisa tu internet e inténtalo de nuevo." };
  }
}

/** Después de entrar, registrarse o salir, el perfil guardado en memoria ya no sirve. */
async function withFreshProfile<T>(call: Promise<ServiceResult<T>>) {
  const result = await call;
  resetMe();
  return result;
}

export const login = (body: LoginBody) =>
  withFreshProfile(request<{ rol: Rol }>("/api/auth/login", { method: "POST", body }));

export const registerCliente = (body: RegistroClienteBody) =>
  withFreshProfile(
    request<{ rol: Rol; sessionStarted: boolean }>("/api/auth/registro/cliente", { method: "POST", body }),
  );

export const registerDistribuidor = (body: RegistroDistribuidorBody) =>
  withFreshProfile(
    request<{ rol: Rol; sessionStarted: boolean }>("/api/auth/registro/distribuidor", { method: "POST", body }),
  );

export const fetchMe = () => request<Perfil>("/api/auth/me");

export const logout = () => withFreshProfile(request<{ ok: true }>("/api/auth/logout", { method: "POST" }));
