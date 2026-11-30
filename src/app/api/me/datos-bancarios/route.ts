import { datosBancariosSchema } from "@/features/auth/schemas/api.schema";
import { handleAuthedJson } from "@/features/auth/server/authed";

export const POST = (request: Request) => handleAuthedJson(request, datosBancariosSchema, "/me/datos-bancarios", "POST");
export const PUT = (request: Request) => handleAuthedJson(request, datosBancariosSchema, "/me/datos-bancarios", "PUT");
