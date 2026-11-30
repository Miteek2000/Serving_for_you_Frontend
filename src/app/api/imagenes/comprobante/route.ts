import { handleTypedImageUpload } from "@/features/auth/server/authed";

export const POST = (request: Request) => handleTypedImageUpload(request, "comprobante");
