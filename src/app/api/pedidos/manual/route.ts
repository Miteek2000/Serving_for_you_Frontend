import { pedidoManualSchema } from "@/features/auth/schemas/api.schema";
import { forwardAuthed } from "@/features/auth/server/authed";

export const POST = (request: Request) =>
  forwardAuthed(request, { path: "/pedidos/manual", method: "POST", schema: pedidoManualSchema as never });
