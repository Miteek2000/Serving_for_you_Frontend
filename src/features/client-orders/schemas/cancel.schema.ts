import { object, string } from "yup";

export const cancelSchema = object({
  motivo: string().trim().max(500, "Máximo 500 caracteres"),
});
