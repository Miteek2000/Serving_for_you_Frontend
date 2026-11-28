import { registroClienteSchema } from "@/features/auth/schemas/api.schema";
import { handleRegister } from "@/features/auth/server/handlers";

export async function POST(request: Request) {
  return handleRegister(request, registroClienteSchema, "/auth/registro/cliente", "cliente");
}
