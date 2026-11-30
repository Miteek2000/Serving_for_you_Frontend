import "server-only";
import type { Schema } from "yup";
import { backendFetch, toErrorPayload } from "./backend";
import { isAllowedImage } from "./image";
import { fail, json, readBody, readForm } from "./route-utils";
import { clearSession, setSession } from "./session";
import type { Rol } from "../types/auth.types";

type LoginPayload = { correo: string; contrasena: string; rol?: string };

async function loginWith(payload: LoginPayload) {
  const result = await backendFetch("/auth/login", { method: "POST", body: payload });
  const data = result.data as { access_token?: unknown; rol?: unknown } | null;
  if (result.status === 200 && typeof data?.access_token === "string" && (data.rol === "cliente" || data.rol === "distribuidor")) {
    await setSession(data.access_token, data.rol);
    return { ok: true, rol: data.rol } as const;
  }
  return { ok: false, result } as const;
}

export async function handleLogin<T extends LoginPayload>(request: Request, schema: Schema<T>) {
  const parsed = await readBody(request, schema);
  if ("error" in parsed) return parsed.error;

  const attempt = await loginWith(parsed.body);
  if (attempt.ok) return json({ rol: attempt.rol });
  const { message, fields } = toErrorPayload(attempt.result.status, attempt.result.data);
  return fail(attempt.result.status === 200 ? 502 : attempt.result.status, message, fields);
}

export async function handleRegister<T extends { correo: string; contrasena: string }>(
  request: Request,
  schema: Schema<T>,
  path: string,
  rol: Rol,
) {
  const parsed = await readForm(request, schema, "imagen");
  if ("error" in parsed) return parsed.error;

  let payload: FormData | T = parsed.body;
  if (parsed.file) {
    if (!(await isAllowedImage(parsed.file))) {
      return fail(422, "Revisa los campos marcados.", { imagen: "Usa una imagen JPG, PNG o WebP de máximo 5 MB." });
    }
    const form = new FormData();
    for (const [key, value] of Object.entries(parsed.body)) {
      if (value !== undefined && value !== null) form.append(key, String(value));
    }
    form.append("imagen", parsed.file);
    payload = form;
  }

  const created = await backendFetch(path, { method: "POST", body: payload });
  if (created.status !== 201) {
    const { message, fields } = toErrorPayload(created.status, created.data);
    return fail(created.status, message, fields);
  }

  const attempt = await loginWith({ correo: parsed.body.correo, contrasena: parsed.body.contrasena, rol });
  return json({ rol, sessionStarted: attempt.ok }, 201);
}

export { clearSession };
