import { handleImageUpload } from "@/features/auth/server/authed";

export const PUT = (request: Request) => handleImageUpload(request);
