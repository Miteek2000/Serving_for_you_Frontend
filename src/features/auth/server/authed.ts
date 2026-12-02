import "server-only";
import type { Schema } from "yup";
import { backendFetch, toErrorPayload } from "./backend";
import { isAllowedImage } from "./image";
import { fail, isSameOrigin, json, readBody } from "./route-utils";
import { clearSession, getToken } from "./session";

type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

async function sendWithToken(path: string, method: Method, body: unknown, okStatus: number) {
  const token = await getToken();
  if (!token) {
    await clearSession();
    return fail(401, "Tu sesión terminó. Inicia sesión de nuevo.");
  }
  const result = await backendFetch(path, { method, body, token });
  if (result.status === 204 && okStatus === 204) return json({ ok: true });
  if (result.status === okStatus && result.data && typeof result.data === "object") {
    return json(result.data, okStatus === 204 ? 200 : okStatus);
  }

  if (result.status === 401) await clearSession();
  const { message, fields } = toErrorPayload(result.status, result.data);
  return fail(result.status === okStatus ? 502 : result.status, message, fields);
}

export async function handleAuthedJson<T>(request: Request, schema: Schema<T>, path: string, method: "POST" | "PUT") {
  const parsed = await readBody(request, schema);
  if ("error" in parsed) return parsed.error;
  return sendWithToken(path, method, parsed.body, method === "POST" ? 201 : 200);
}

export async function handleImageUpload(request: Request) {
  if (!isSameOrigin(request)) return fail(403, "Solicitud no permitida.");
  const form = await request.formData().catch(() => null);
  const file = form?.get("archivo");
  if (!(file instanceof File) || !(await isAllowedImage(file))) {
    return fail(422, "Usa una imagen JPG, PNG o WebP de máximo 5 MB.");
  }
  const outgoing = new FormData();
  outgoing.append("archivo", file);
  return sendWithToken("/me/imagen", "PUT", outgoing, 200);
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const isUuid = (value: string) => UUID.test(value);

type ForwardOptions = {
  path: string;
  method: Method;
  /** Solo se reenvían estos parámetros de la URL. */
  query?: readonly string[];
  /** Si existe, el cuerpo JSON se valida con este esquema antes de reenviarlo. */
  schema?: Schema<unknown>;
  okStatus?: number;
};

/** Reenvía una petición propia a la API con el token de la cookie (catálogo, lotes…). */
export async function forwardAuthed(request: Request, options: ForwardOptions) {
  const { method, query = [], schema, okStatus = method === "POST" ? 201 : method === "DELETE" ? 204 : 200 } = options;

  if (method !== "GET" && !schema && !isSameOrigin(request)) return fail(403, "Solicitud no permitida.");

  let body: unknown;
  if (schema) {
    const parsed = await readBody(request, schema);
    if ("error" in parsed) return parsed.error;
    body = parsed.body;
  }

  const search = new URLSearchParams();
  const incoming = new URL(request.url).searchParams;
  for (const key of query) {
    const value = incoming.get(key);
    if (value !== null && value !== "") search.set(key, value);
  }
  const suffix = search.size > 0 ? `?${search.toString()}` : "";
  return sendWithToken(`${options.path}${suffix}`, method, body, okStatus);
}

/** Sube una imagen (multipart: archivo) a POST /imagenes con un tipo fijo decidido por el servidor. */
export async function handleTypedImageUpload(request: Request, tipo: "producto" | "comprobante") {
  if (!isSameOrigin(request)) return fail(403, "Solicitud no permitida.");
  const form = await request.formData().catch(() => null);
  const file = form?.get("archivo");
  if (!(file instanceof File) || !(await isAllowedImage(file))) {
    return fail(422, "Usa una imagen JPG, PNG o WebP de máximo 5 MB.", { imagen: "Usa una imagen JPG, PNG o WebP de máximo 5 MB." });
  }
  if (tipo === "comprobante" && file.type === "image/webp") {
    return fail(422, "El comprobante debe ser JPG o PNG.", { imagen: "El comprobante debe ser JPG o PNG." });
  }
  const outgoing = new FormData();
  outgoing.append("tipo", tipo);
  outgoing.append("archivo", file);
  return sendWithToken("/imagenes", "POST", outgoing, 201);
}
