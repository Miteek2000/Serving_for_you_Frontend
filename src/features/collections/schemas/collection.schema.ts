import { mixed, object, string } from "yup";
import { todayInputValue } from "../services/collection.format";
import { SAFE_MULTILINE, SAFE_TEXT_MSG } from "@/shared/lib/safe-text";

export const PROOF_TYPES = ["image/png", "image/jpeg"];
export const PROOF_MAX_BYTES = 5 * 1024 * 1024;

const pedido = string().required("Selecciona el pedido");

export const validateAdvanceSchema = object({
  id_pedido: pedido,
  fecha_entrega_estimada: string()
    .required("Selecciona la fecha estimada de entrega")
    .test("valid", "Fecha no válida", (value) => !value || !Number.isNaN(Date.parse(value)))
    .test("not-past", "La fecha no puede ser anterior a hoy", (value) => !value || value >= todayInputValue()),
});

export const rejectAdvanceSchema = object({
  id_pedido: pedido,
  motivo: string().trim().required("Escribe el motivo del rechazo").max(500, "Máximo 500 caracteres").matches(SAFE_MULTILINE, SAFE_TEXT_MSG),
});

export const settleSchema = object({
  metodo: string()
    .required("Selecciona el método de pago")
    .oneOf(["EFECTIVO", "TRANSFERENCIA"] as const, "Selecciona el método de pago"),
  comprobante: mixed<File>().when("metodo", {
    is: "TRANSFERENCIA",
    then: (schema) =>
      schema
        .required("Adjunta el comprobante de la transferencia")
        .test("type", "Solo PNG o JPG", (file) => !file || PROOF_TYPES.includes(file.type))
        .test("size", "El archivo no debe pasar de 5 MB", (file) => !file || file.size <= PROOF_MAX_BYTES),
  }),
});