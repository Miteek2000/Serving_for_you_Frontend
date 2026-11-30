import { object, string } from "yup";
import { SAFE_MULTILINE, SAFE_TEXT_MSG } from "@/shared/lib/safe-text";

export const cancelOrderSchema = object({
  motivo: string()
    .trim()
    .required("Escribe el motivo de la cancelación")
    .max(500, "Máximo 500 caracteres").matches(SAFE_MULTILINE, SAFE_TEXT_MSG),
});