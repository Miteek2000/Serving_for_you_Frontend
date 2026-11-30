import { loteCreateSchema } from "@/features/auth/schemas/api.schema";
import { forwardAuthed } from "@/features/auth/server/authed";

export const GET = (request: Request) =>
  forwardAuthed(request, { path: "/lotes", method: "GET", query: ["estado", "q", "page", "page_size"] });
export const POST = (request: Request) =>
  forwardAuthed(request, { path: "/lotes", method: "POST", schema: loteCreateSchema as never });
