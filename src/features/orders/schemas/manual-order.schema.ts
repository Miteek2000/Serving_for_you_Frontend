import { array, number, object, string } from "yup";
import { todayInputValue } from "../services/order.dates";

export const manualLineSchema = object({
  id_producto: string().required("Selecciona el producto"),
  cantidad: number()
    .transform((value, original) => (original === "" || original == null ? undefined : value))
    .typeError("Escribe un número válido")
    .required("Escribe la cantidad")
    .integer("Debe ser un número entero")
    .moreThan(0, "Debe ser mayor a 0")
    .max(10_000, "Máximo 10,000"),
});

export const manualOrderSchema = object({
  cliente: string().trim().required("Escribe el nombre del cliente").max(120, "Máximo 120 caracteres"),
  fecha_entrega: string()
    .required("Selecciona la fecha de entrega en el local")
    .test("valid", "Fecha no válida", (value) => !value || !Number.isNaN(Date.parse(value)))
    .test("not-past", "La fecha no puede ser anterior a hoy", (value) => !value || value >= todayInputValue()),
  lineas: array()
    .of(object({ productId: string().required(), qty: number().required() }))
    .min(1, "Agrega al menos un producto")
    .max(50, "Máximo 50 productos distintos"),
});
