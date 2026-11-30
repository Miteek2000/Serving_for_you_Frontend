import { forwardAuthed } from "@/features/auth/server/authed";

export const GET = (request: Request) =>
  forwardAuthed(request, { path: "/mis-pedidos", method: "GET", query: ["tab", "page", "page_size"] });
