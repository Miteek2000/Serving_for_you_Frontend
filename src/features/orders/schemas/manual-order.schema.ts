import { array, number, object, string } from "yup";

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

const lineas = array()
  .of(object({ productId: string().required(), qty: number().required() }))
  .min(1, "Agrega al menos un producto")
  .max(50, "Máximo 50 productos distintos");

export const manualOrderSchema = object({
  correo: string().trim().required("Escribe el correo del cliente").email("Correo no válido").max(254, "Máximo 254 caracteres"),
  direccion: string().trim().required("Escribe la dirección de entrega").max(500, "Máximo 500 caracteres"),
  lineas,
});

export const counterSaleSchema = object({
  correo: string().trim().email("Correo no válido").max(254, "Máximo 254 caracteres").optional(),
  metodo: string().oneOf(["EFECTIVO", "TRANSFERENCIA"], "Selecciona cómo pagó").required("Selecciona cómo pagó"),
  lineas,
});
