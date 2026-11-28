import { backendFetch, toErrorPayload } from "@/features/auth/server/backend";
import { fail, json } from "@/features/auth/server/route-utils";
import { clearSession, getToken } from "@/features/auth/server/session";

export async function GET() {
  const token = await getToken();
  if (!token) {
    await clearSession();
    return fail(401, "Inicia sesión para continuar.");
  }

  const result = await backendFetch("/me", { method: "GET", token });
  if (result.status === 200 && result.data && typeof result.data === "object") return json(result.data);

  if (result.status === 401) await clearSession(); // token vencido o inválido
  const { message } = toErrorPayload(result.status, result.data);
  return fail(result.status === 200 ? 502 : result.status, message);
}
