import { object, string } from "yup";

export const cancelOrderSchema = object({
  motivo: string()
    .trim()
    .required("Escribe el motivo de la cancelación")
    .max(500, "Máximo 500 caracteres"),
});