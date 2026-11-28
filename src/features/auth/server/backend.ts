import "server-only";

const API_BASE_URL = (process.env.API_BASE_URL ?? "").replace(/\/+$/, "");
const TIMEOUT_MS = 10_000;
// El backend filtra por cabecera Origin (ALLOWED_ORIGINS). Como la llamada sale desde el servidor de Next,
// declaramos aquí el origen del front; debe estar en la lista permitida del backend.
const APP_ORIGIN = process.env.APP_ORIGIN ?? "http://localhost:3000";

export type BackendResponse = { status: number; data: unknown };

/** Única puerta hacia la API: solo se usa desde Route Handlers (servidor). */
export async function backendFetch(
  path: string,
  init: { method: "GET" | "POST"; body?: unknown; token?: string | null },
): Promise<BackendResponse> {
  if (!API_BASE_URL) {
    console.error("[auth] Falta API_BASE_URL en .env.local");
    return { status: 500, data: { detail: "La conexión con el servidor no está configurada." } };
  }

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      method: init.method,
      headers: {
        Accept: "application/json",
        Origin: APP_ORIGIN,
        ...(init.body !== undefined ? { "Content-Type": "application/json" } : {}),
        ...(init.token ? { Authorization: `Bearer ${init.token}` } : {}),
      },
      body: init.body !== undefined ? JSON.stringify(init.body) : undefined,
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

/** Convierte la respuesta de error de la API en un mensaje para el usuario y errores por campo. */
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
