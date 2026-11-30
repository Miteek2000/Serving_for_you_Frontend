import { productoCreateSchema } from "@/features/auth/schemas/api.schema";
import { forwardAuthed } from "@/features/auth/server/authed";

const LIST_QUERY = ["categoria", "unidad_medida", "tamano", "q", "activo", "page", "page_size"] as const;

export const GET = (request: Request) => forwardAuthed(request, { path: "/mis-productos", method: "GET", query: LIST_QUERY });
export const POST = (request: Request) =>
  forwardAuthed(request, { path: "/productos", method: "POST", schema: productoCreateSchema as never });
