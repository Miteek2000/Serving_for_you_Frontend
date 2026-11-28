import { loginBodySchema } from "@/features/auth/schemas/api.schema";
import { handleLogin } from "@/features/auth/server/handlers";

export async function POST(request: Request) {
  return handleLogin(request, loginBodySchema);
}
