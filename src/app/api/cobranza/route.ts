import { forwardAuthed } from "@/features/auth/server/authed";

export const GET = (request: Request) =>
  forwardAuthed(request, { path: "/cobranza", method: "GET", query: ["tab", "q", "page", "page_size"] });
