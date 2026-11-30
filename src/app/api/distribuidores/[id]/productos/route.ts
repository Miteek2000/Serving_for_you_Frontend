import { forwardAuthed, isUuid } from "@/features/auth/server/authed";
import { fail } from "@/features/auth/server/route-utils";

type Context = { params: Promise<{ id: string }> };

export async function GET(request: Request, { params }: Context) {
  const { id } = await params;
  if (!isUuid(id)) return fail(404, "Distribuidor no encontrado");
  return forwardAuthed(request, {
    path: `/distribuidores/${id}/productos`,
    method: "GET",
    query: ["categoria", "unidad_medida", "tamano", "q", "page", "page_size"],
  });
}
