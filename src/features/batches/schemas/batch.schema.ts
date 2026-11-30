import { number, object, string } from "yup";
import type { InferType } from "yup";
import { todayInputValue } from "../services/batch.dates";

export const createBatchSchema = object({
  id_producto: string().required("Selecciona el producto"),
  stock: number()
    .transform((value, original) => (original === "" || original == null ? undefined : value))
    .typeError("Escribe un número válido")
    .required("Escribe la cantidad inicial")
    .integer("Debe ser un número entero")
    .moreThan(0, "Debe ser mayor a 0")
    .max(1_000_000, "Máximo 1,000,000"),
  caducidad: string()
    .required("Selecciona la fecha de caducidad")
    .test("valid", "Fecha no válida", (value) => !value || !Number.isNaN(Date.parse(value)))
    .test("not-past", "La fecha no puede ser anterior a hoy", (value) => !value || value >= todayInputValue()),
});

export const editBatchSchema = object({
  stock: number()
    .transform((value, original) => (original === "" || original == null ? undefined : value))
    .typeError("Escribe un número válido")
    .required("Escribe las existencias")
    .integer("Debe ser un número entero")
    .min(0, "No puede ser negativo")
    .max(1_000_000, "Máximo 1,000,000"),
  caducidad: string()
    .required("Selecciona la fecha de caducidad")
    .test("valid", "Fecha no válida", (value) => !value || !Number.isNaN(Date.parse(value))),
});

export type CreateBatchValues = InferType<typeof createBatchSchema>;