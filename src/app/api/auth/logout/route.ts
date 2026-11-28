import { clearSession } from "@/features/auth/server/handlers";
import { fail, isSameOrigin, json } from "@/features/auth/server/route-utils";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return fail(403, "Solicitud no permitida.");
  await clearSession();
  return json({ ok: true });
}
