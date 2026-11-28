import { boolean, number, object, string } from "yup";


const correo = string().trim().lowercase().email().required().max(254);
const contrasena = string().required().min(8).max(128);
const telefono = string().matches(/^[0-9]{10}$/, "Debe tener exactamente 10 dígitos").required();

export const loginBodySchema = object({
  correo,
  contrasena: string().required().max(128),
  rol: string().oneOf(["cliente", "distribuidor"]).optional(),
});

export const registroClienteSchema = object({
  nombre: string().trim().required().min(1).max(200),
  correo,
  contrasena,
  telefono,
});

export const registroDistribuidorSchema = object({
  nombre_marca: string().trim().required().max(100),
  nombre_encargado: string().trim().required().max(200),
  correo,
  contrasena,
  telefono,
  direccion_local: string().trim().required(),
  terminos_condiciones: boolean().oneOf([true], "Debes aceptar los términos").required(),
  banco: string().trim().max(100).nullable().optional(),
  titular: string().trim().max(200).nullable().optional(),
  clabe: string().matches(/^[0-9]{18}$/, "La CLABE debe tener 18 dígitos").nullable().optional(),
  porcentaje_anticipo: number().moreThan(0).max(100).optional(),
});
