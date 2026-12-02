import { handleTypedImageUpload } from "@/features/auth/server/authed";

/** Imágenes de producto: el tipo lo fija el servidor, no el navegador. */
export const POST = (request: Request) => handleTypedImageUpload(request, "producto");
