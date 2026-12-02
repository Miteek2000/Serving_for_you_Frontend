import { forwardAuthed, isUuid } from "@/features/auth/server/authed";
import { fail } from "@/features/auth/server/route-utils";

type Context = { params: Promise<{ id: string }> };

export async function GET(request: Request, { params }: Context) {
  const { id } = await params;
  if (!isUuid(id)) return fail(404, "Producto no encontrado");
  return forwardAuthed(request, {
    path: `/productos/${id}/lotes`,
    method: "GET",
    query: ["estado", "page", "page_size"],
  });
}
