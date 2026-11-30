import { pedidoCreateSchema } from "@/features/auth/schemas/api.schema";
import { forwardAuthed } from "@/features/auth/server/authed";

export const GET = (request: Request) =>
  forwardAuthed(request, { path: "/pedidos", method: "GET", query: ["tab", "q", "page", "page_size"] });
export const POST = (request: Request) =>
  forwardAuthed(request, { path: "/pedidos", method: "POST", schema: pedidoCreateSchema as never });
