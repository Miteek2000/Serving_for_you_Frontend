import { array, boolean, number, object, string } from "yup";
import { SAFE_MULTILINE, SAFE_TEXT, SAFE_TEXT_MSG } from "@/shared/lib/safe-text";

const UNIDADES = ["KG", "L", "PZ"];
const TAMANOS = ["PEQUEÑO", "MEDIANO", "GRANDE"];


const correo = string().trim().lowercase().email().required().max(254);
const contrasena = string().required().min(8).max(128);
const telefono = string().matches(/^[0-9]{10}$/, "Debe tener exactamente 10 dígitos").required();

export const loginBodySchema = object({
  correo,
  contrasena: string().required().max(128),
  rol: string().oneOf(["cliente", "distribuidor"]).optional(),
});

export const registroClienteSchema = object({
  nombre: string().trim().required().min(1).max(200).matches(SAFE_TEXT, SAFE_TEXT_MSG),
  correo,
  contrasena,
  telefono,
});

export const registroDistribuidorSchema = object({
  nombre_marca: string().trim().required().max(100).matches(SAFE_TEXT, SAFE_TEXT_MSG),
  nombre_encargado: string().trim().required().max(200).matches(SAFE_TEXT, SAFE_TEXT_MSG),
  correo,
  contrasena,
  telefono,
  direccion_local: string().trim().required().max(500).matches(SAFE_MULTILINE, SAFE_TEXT_MSG),
  terminos_condiciones: boolean().oneOf([true], "Debes aceptar los términos").required(),
  banco: string().trim().max(100).matches(SAFE_TEXT, SAFE_TEXT_MSG).nullable().optional(),
  titular: string().trim().max(200).matches(SAFE_TEXT, SAFE_TEXT_MSG).nullable().optional(),
  clabe: string().matches(/^[0-9]{18}$/, "La CLABE debe tener 18 dígitos").nullable().optional(),
  porcentaje_anticipo: number().moreThan(0).max(100).optional(),
});

export const datosBancariosSchema = object({
  banco: string().trim().required().max(100).matches(SAFE_TEXT, SAFE_TEXT_MSG),
  titular: string().trim().required().max(200).matches(SAFE_TEXT, SAFE_TEXT_MSG),
  clabe: string().matches(/^[0-9]{18}$/, "La CLABE debe tener 18 dígitos").required(),
});

const validDate = (value?: string | null) => !value || !Number.isNaN(Date.parse(value));

export const productoCreateSchema = object({
  nombre: string().trim().required().max(255).matches(SAFE_TEXT, SAFE_TEXT_MSG),
  unidad_medida: string().oneOf(UNIDADES).required(),
  tamano: string().oneOf(TAMANOS).nullable().optional(),
  precio_unitario: number().moreThan(0).max(1_000_000).required(),
  categoria: string().trim().required().max(100),
  descripcion_producto: string().trim().max(1000).matches(SAFE_MULTILINE, SAFE_TEXT_MSG).nullable().optional(),
  imagen_url: string().url().max(2083).matches(/^https:\/\//, "La URL debe usar https").required(),
});

export const productoUpdateSchema = object({
  nombre: string().trim().min(1).max(255).matches(SAFE_TEXT, SAFE_TEXT_MSG).nullable().optional(),
  unidad_medida: string().oneOf(UNIDADES).nullable().optional(),
  tamano: string().oneOf(TAMANOS).nullable().optional(),
  precio_unitario: number().moreThan(0).max(1_000_000).nullable().optional(),
  categoria: string().trim().max(100).nullable().optional(),
  descripcion_producto: string().trim().max(1000).matches(SAFE_MULTILINE, SAFE_TEXT_MSG).nullable().optional(),
  imagen_url: string().url().max(2083).matches(/^https:\/\//, "La URL debe usar https").nullable().optional(),
  activo: boolean().nullable().optional(),
});

export const loteCreateSchema = object({
  id_producto: string().uuid().required(),
  stock: number().integer().moreThan(0).max(1_000_000).required(),
  caducidad: string().required().test("date", "Fecha no válida", validDate),
});

export const loteUpdateSchema = object({
  stock: number().integer().min(0).max(1_000_000).nullable().optional(),
  caducidad: string().nullable().optional().test("date", "Fecha no válida", validDate),
});

const METODOS = ["EFECTIVO", "TRANSFERENCIA"];
const comprobanteUrl = string().url().max(2083).matches(/^https:\/\//, "La URL debe usar https");

const pedidoItem = object({
  id_producto: string().uuid().required(),
  cantidad: number().integer().moreThan(0).max(10_000).required(),
});

const pedidoItems = array().of(pedidoItem.required()).min(1).max(50).required();

export const pedidoCreateSchema = object({
  id_distribuidor: string().uuid().required(),
  direccion_entrega: string().trim().min(1).max(500).matches(SAFE_MULTILINE, SAFE_TEXT_MSG).required(),
  items: pedidoItems,
});

export const pedidoManualSchema = object({
  correo_cliente: string().trim().lowercase().email().max(254).required(),
  direccion_entrega: string().trim().min(1).max(500).matches(SAFE_MULTILINE, SAFE_TEXT_MSG).required(),
  items: pedidoItems,
});

export const pedidoManualCobroUnicoSchema = object({
  correo_cliente: string().trim().lowercase().email().max(254).nullable().optional(),
  direccion_entrega: string().trim().min(1).max(500).matches(SAFE_MULTILINE, SAFE_TEXT_MSG).optional(),
  items: pedidoItems,
  metodo: string().oneOf(METODOS).required(),
  comprobante_url: comprobanteUrl.nullable().optional(),
});

export const cancelarSchema = object({
  motivo: string().trim().max(500).matches(SAFE_MULTILINE, SAFE_TEXT_MSG).nullable().optional(),
  acepto_retencion: boolean().optional(),
});

export const comprobanteSchema = object({ comprobante_url: comprobanteUrl.required() });

export const validarAnticipoSchema = object({
  fecha_entrega_estimada: string().required().test("date", "Fecha no válida", validDate),
});

export const rechazarAnticipoSchema = object({ motivo: string().trim().min(1).max(500).matches(SAFE_MULTILINE, SAFE_TEXT_MSG).required() });

export const liquidacionSchema = object({
  metodo: string().oneOf(METODOS).required(),
  comprobante_url: comprobanteUrl.nullable().optional(),
});

export const cancelarProveedorSchema = object({ motivo: string().trim().min(1).max(500).matches(SAFE_MULTILINE, SAFE_TEXT_MSG).required() });
