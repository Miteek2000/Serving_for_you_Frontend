import "server-only";
import { NextResponse } from "next/server";
import type { Schema } from "yup";
import { ValidationError } from "yup";

const NO_STORE = { "Cache-Control": "no-store" };

export function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: NO_STORE });
}

export function fail(status: number, message: string, fields?: Record<string, string>) {
  return json({ message, ...(fields ? { fields } : {}) }, status);
}

export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** Revisa origen y tipo de contenido, y valida el cuerpo con yup (descarta campos que no esperamos). */
export async function readBody<T>(request: Request, schema: Schema<T>) {
  if (!isSameOrigin(request)) return { error: fail(403, "Solicitud no permitida.") } as const;
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return { error: fail(415, "Formato no soportado.") } as const;
  }

  const raw: unknown = await request.json().catch(() => null);
  if (raw === null || typeof raw !== "object") return { error: fail(400, "Solicitud no válida.") } as const;

  try {
    const body = schema.validateSync(raw, { abortEarly: false, stripUnknown: true }) as T;
    return { body } as const;
  } catch (error) {
    if (!(error instanceof ValidationError)) throw error;
    const fields: Record<string, string> = {};
    for (const issue of error.inner) if (issue.path && !(issue.path in fields)) fields[issue.path] = issue.message;
    return { error: fail(422, "Revisa los campos marcados.", fields) } as const;
  }
}

export async function readForm<T>(request: Request, schema: Schema<T>, imageField: string) {
  if (!isSameOrigin(request)) return { error: fail(403, "Solicitud no permitida.") } as const;
  if (!request.headers.get("content-type")?.includes("multipart/form-data")) {
    return { error: fail(415, "Formato no soportado.") } as const;
  }

  const form = await request.formData().catch(() => null);
  if (!form) return { error: fail(400, "Solicitud no válida.") } as const;

  const raw: Record<string, unknown> = {};
  let file: File | null = null;
  for (const [key, value] of form.entries()) {
    if (value instanceof File) {
      if (key === imageField && value.size > 0) file = value;
    } else {
      raw[key] = value;
    }
  }

  try {
    const body = schema.validateSync(raw, { abortEarly: false, stripUnknown: true }) as T;
    return { body, file } as const;
  } catch (error) {
    if (!(error instanceof ValidationError)) throw error;
    const fields: Record<string, string> = {};
    for (const issue of error.inner) if (issue.path && !(issue.path in fields)) fields[issue.path] = issue.message;
    return { error: fail(422, "Revisa los campos marcados.", fields) } as const;
  }
}
