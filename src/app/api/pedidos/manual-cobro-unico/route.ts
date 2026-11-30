import { pedidoManualCobroUnicoSchema } from "@/features/auth/schemas/api.schema";
import { forwardAuthed } from "@/features/auth/server/authed";

export const POST = (request: Request) =>
  forwardAuthed(request, {
    path: "/pedidos/manual-cobro-unico",
    method: "POST",
    schema: pedidoManualCobroUnicoSchema as never,
  });
