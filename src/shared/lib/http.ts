export type ServiceResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; message: string; fields?: Record<string, string> };

/** Llamada a una ruta propia (/api/*): mismo origen, sin caché, con JSON o FormData. */
export async function request<T>(
  path: string,
  init?: { method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"; body?: unknown },
): Promise<ServiceResult<T>> {
  const body = init?.body;
  const isForm = body instanceof FormData;
  try {
    const response = await fetch(path, {
      method: init?.method ?? "GET",
      headers: body !== undefined && !isForm ? { "Content-Type": "application/json" } : undefined,
      body: body === undefined ? undefined : isForm ? body : JSON.stringify(body),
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
