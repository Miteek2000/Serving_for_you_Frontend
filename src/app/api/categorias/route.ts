import { forwardAuthed } from "@/features/auth/server/authed";

export const GET = (request: Request) => forwardAuthed(request, { path: "/categorias", method: "GET" });
