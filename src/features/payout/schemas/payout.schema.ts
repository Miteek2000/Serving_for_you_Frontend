import { object, string } from "yup";
import { isValidClabe } from "../services/clabe";
import { SAFE_TEXT, SAFE_TEXT_MSG } from "@/shared/lib/safe-text";

export const payoutSchema = object({
  titular: string().trim().required("Escribe el nombre del titular").max(120, "Máximo 120 caracteres").matches(SAFE_TEXT, SAFE_TEXT_MSG),
  banco: string().required("Selecciona el banco"),
  clabe: string()
    .transform((value) => String(value ?? "").replace(/\s/g, ""))
    .required("Escribe la CLABE interbancaria")
    .matches(/^\d+$/, "Solo números")
    .length(18, "La CLABE debe tener 18 dígitos")
    .test("check", "La CLABE no es válida, revisa los dígitos", (value) => !value || value.length !== 18 || isValidClabe(value)),
});
