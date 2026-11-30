import { productoUpdateSchema } from "@/features/auth/schemas/api.schema";
import { forwardAuthed, isUuid } from "@/features/auth/server/authed";
import { fail } from "@/features/auth/server/route-utils";

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Context) {
  const { id } = await params;
  if (!isUuid(id)) return fail(404, "Producto no encontrado");
  return forwardAuthed(request, { path: `/productos/${id}`, method: "PATCH", schema: productoUpdateSchema as never });
}

export async function DELETE(request: Request, { params }: Context) {
  const { id } = await params;
  if (!isUuid(id)) return fail(404, "Producto no encontrado");
  return forwardAuthed(request, { path: `/productos/${id}`, method: "DELETE" });
}
