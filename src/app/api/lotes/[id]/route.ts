import { loteUpdateSchema } from "@/features/auth/schemas/api.schema";
import { forwardAuthed, isUuid } from "@/features/auth/server/authed";
import { fail } from "@/features/auth/server/route-utils";

type Context = { params: Promise<{ id: string }> };

export async function GET(request: Request, { params }: Context) {
  const { id } = await params;
  if (!isUuid(id)) return fail(404, "Lote no encontrado");
  return forwardAuthed(request, { path: `/lotes/${id}`, method: "GET" });
}

export async function PATCH(request: Request, { params }: Context) {
  const { id } = await params;
  if (!isUuid(id)) return fail(404, "Lote no encontrado");
  return forwardAuthed(request, { path: `/lotes/${id}`, method: "PATCH", schema: loteUpdateSchema as never });
}

export async function DELETE(request: Request, { params }: Context) {
  const { id } = await params;
  if (!isUuid(id)) return fail(404, "Lote no encontrado");
  return forwardAuthed(request, { path: `/lotes/${id}`, method: "DELETE" });
}
