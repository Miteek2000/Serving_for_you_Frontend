import { number, object, string } from "yup";
import { MAX_LINES } from "@/features/client-portal";
import { SAFE_MULTILINE, SAFE_TEXT_MSG } from "@/shared/lib/safe-text";

export const checkoutSchema = object({
  direccion: string().trim().required("Ingresa la dirección de entrega").max(500, "Máximo 500 caracteres").matches(SAFE_MULTILINE, SAFE_TEXT_MSG),
  lineas: number()
    .min(1, "Agrega al menos un producto a tu orden")
    .max(MAX_LINES, `Máximo ${MAX_LINES} productos distintos por pedido`),
});
