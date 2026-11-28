/**
 * Nombres y reglas de las cookies de sesión. Sin "server-only" porque también las usa proxy.ts.
 * En producción llevan el prefijo __Host-: solo se aceptan con Secure, path "/" y sin Domain.
 */
const PROD = process.env.NODE_ENV === "production";

export const SESSION_COOKIE = PROD ? "__Host-sfy_session" : "sfy_session";
export const ROLE_COOKIE = PROD ? "__Host-sfy_role" : "sfy_role";

/** El token de la API dura 60 min (info.description de /openapi.json). */
export const SESSION_MAX_AGE = 60 * 60;

export const COOKIE_OPTIONS = {
  httpOnly: true, // JavaScript del navegador no puede leerla (protege contra XSS)
  secure: PROD, // solo por HTTPS en producción
  sameSite: "lax" as const, // no se envía en POST desde otros sitios (protege contra CSRF)
  path: "/",
};

/** Lee el vencimiento (exp, en segundos) del JWT sin verificar la firma. Solo para decidir redirecciones. */
export function jwtExpiry(token: string): number | null {
  try {
    const payload = token.split(".")[1];
    if (!payload) return null;
    const json = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
    const exp = (JSON.parse(json) as { exp?: unknown }).exp;
    return typeof exp === "number" ? exp : null;
  } catch {
    return null;
  }
}

export function isTokenFresh(token: string | undefined): boolean {
  if (!token) return false;
  const exp = jwtExpiry(token);
  return exp === null || exp * 1000 > Date.now();
}

/** Pantalla inicial de cada rol. */
export const HOME_BY_ROLE = {
  cliente: "/distribuidores",
  distribuidor: "/pedidos",
} as const;
