import { forwardAuthed } from "@/features/auth/server/authed";

export const GET = (request: Request) =>
  forwardAuthed(request, { path: "/distribuidores", method: "GET", query: ["q", "page", "page_size"] });
