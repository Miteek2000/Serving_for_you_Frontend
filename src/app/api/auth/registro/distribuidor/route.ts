import { registroDistribuidorSchema } from "@/features/auth/schemas/api.schema";
import { handleRegister } from "@/features/auth/server/handlers";

export async function POST(request: Request) {
  return handleRegister(request, registroDistribuidorSchema, "/auth/registro/distribuidor", "distribuidor");
}
