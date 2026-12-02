import "server-only";
import { isIP } from "node:net";
import { headers } from "next/headers";

const API_BASE_URL = (process.env.API_BASE_URL ?? "").replace(/\/+$/, "");
const TIMEOUT_MS = 10_000;
const APP_ORIGIN = process.env.APP_ORIGIN ?? "";

export type BackendResponse = { status: number; data: unknown };

/**
 * IP real de quien hace la petición. Caddy la pone en X-Forwarded-For (sobrescribe lo que mande el
 * cliente). Se reenvía al backend: sin esto, todas las peticiones llegan con la IP de este servidor
 * y el límite de peticiones (login, registros, listados…) se agota entre todos los usuarios juntos.
 * Se toma la última IP de la cadena: es la que añadió el proxy más cercano, no la que inventa el cliente.
 */
async function clientIp(): Promise<string | null> {
  try {
    const forwarded = (await headers()).get("x-forwarded-for");
    const last = forwarded?.split(",").pop()?.trim();
    return last && isIP(last) ? last : null;
  } catch {
    return null; // fuera de una petición (compilación, pruebas): no hay IP que reenviar
  }
}

export async function backendFetch(
  path: string,
  init: { method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"; body?: unknown; token?: string | null },
): Promise<BackendResponse> {
  if (!API_BASE_URL) {
    console.error("[auth] Falta API_BASE_URL en .env.local");
    return { status: 500, data: { detail: "La conexión con el servidor no está configurada." } };
  }

  const ip = await clientIp();

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      method: init.method,
      headers: {
        Accept: "application/json",
        ...(ip ? { "X-Forwarded-For": ip } : {}),
        ...(APP_ORIGIN ? { Origin: APP_ORIGIN } : {}),
        ...(init.body !== undefined && !(init.body instanceof FormData) ? { "Content-Type": "application/json" } : {}),
        ...(init.token ? { Authorization: `Bearer ${init.token}` } : {}),
      },
      body:
        init.body === undefined ? undefined : init.body instanceof FormData ? init.body : JSON.stringify(init.body),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const data: unknown = await response.json().catch(() => null);
    return { status: response.status, data };
  } catch {
    return { status: 503, data: { detail: "No pudimos conectar con el servidor. Inténtalo de nuevo en un momento." } };
  }
}

type ValidationIssue = { loc?: unknown[]; msg?: unknown };

export function toErrorPayload(status: number, data: unknown) {
  const detail = (data as { detail?: unknown } | null)?.detail;

  if (status === 422 && Array.isArray(detail)) {
    const fields: Record<string, string> = {};
    for (const issue of detail as ValidationIssue[]) {
      const key = String(issue.loc?.[issue.loc.length - 1] ?? "");
      if (key && !(key in fields)) fields[key] = String(issue.msg ?? "Valor no válido");
    }
    return { message: "Revisa los campos marcados.", fields };
  }
  if (status === 429) return { message: "Demasiados intentos. Espera un minuto e inténtalo de nuevo." };
  if (typeof detail === "string" && status < 500) return { message: detail };
  return { message: "Ocurrió un problema en el servidor. Inténtalo más tarde." };
}
