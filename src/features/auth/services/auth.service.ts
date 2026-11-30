import { request } from "@/shared/lib/http";
import type { ServiceResult } from "@/shared/lib/http";
import { resetMe, setMe } from "../hooks/useMe";
import type {
  LoginBody,
  Perfil,
  RegistroClienteBody,
  RegistroDistribuidorBody,
  Rol,
} from "../types/auth.types";

async function withFreshProfile<T>(call: Promise<ServiceResult<T>>) {
  const result = await call;
  resetMe();
  return result;
}

function toFormData(body: object, imagen?: File | null) {
  const form = new FormData();
  for (const [key, value] of Object.entries(body)) {
    if (value !== undefined && value !== null && value !== "") form.append(key, String(value));
  }
  if (imagen) form.append("imagen", imagen);
  return form;
}

type Registered = { rol: Rol; sessionStarted: boolean };

export const login = (body: LoginBody) =>
  withFreshProfile(request<{ rol: Rol }>("/api/auth/login", { method: "POST", body }));

export const registerCliente = (body: RegistroClienteBody, imagen?: File | null) =>
  withFreshProfile(request<Registered>("/api/auth/registro/cliente", { method: "POST", body: toFormData(body, imagen) }));

export const registerDistribuidor = (body: RegistroDistribuidorBody, imagen?: File | null) =>
  withFreshProfile(
    request<Registered>("/api/auth/registro/distribuidor", { method: "POST", body: toFormData(body, imagen) }),
  );

export const fetchMe = () => request<Perfil>("/api/auth/me");

export const logout = () => withFreshProfile(request<{ ok: true }>("/api/auth/logout", { method: "POST" }));

export async function changeImage(file: File) {
  const form = new FormData();
  form.append("archivo", file);
  const result = await request<Perfil>("/api/me/imagen", { method: "PUT", body: form });
  if (result.ok) setMe(result.data);
  return result;
}
