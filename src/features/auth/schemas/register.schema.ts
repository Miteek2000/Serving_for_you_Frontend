import { boolean, object, ref, string } from "yup";

export const REGISTER_ROLES = ["cafeteria", "distribuidor"] as const;
export type RegisterRole = (typeof REGISTER_ROLES)[number];

/** Orden visual de los campos: sirve para enfocar el primero con error. */
export const REGISTER_FIELD_ORDER = [
  "negocio",
  "titular",
  "correo",
  "telefono",
  "direccion",
  "password",
  "confirmar",
  "terminos",
] as const;

const NAME_PATTERN = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ'.\- ]+$/;

export const registerSchema = object({
  rol: string().oneOf([...REGISTER_ROLES], "Selecciona el tipo de membresía").required("Selecciona el tipo de membresía"),
  negocio: string()
    .trim()
    .required("Escribe el nombre de tu negocio")
    .min(2, "Escribe al menos 2 caracteres")
    .max(120, "Máximo 120 caracteres"),
  titular: string()
    .trim()
    .required("Escribe el nombre del responsable")
    .max(120, "Máximo 120 caracteres")
    .matches(NAME_PATTERN, "Usa solo letras, sin números ni símbolos")
    .test("full-name", "Escribe nombre y apellidos", (value) => !value || value.split(/\s+/).filter(Boolean).length >= 2),
  correo: string()
    .trim()
    .lowercase()
    .required("Escribe tu correo electrónico")
    .email("Escribe un correo válido, por ejemplo pedidos@tucafe.com")
    .max(254, "Máximo 254 caracteres"),
  telefono: string()
    .transform((value) => String(value ?? "").replace(/[\s()-]/g, ""))
    .required("Escribe un número de contacto")
    .matches(/^\+?\d+$/, "Usa solo números (puede iniciar con +)")
    .test("length", "El número debe tener entre 10 y 15 dígitos", (value) => {
      const digits = (value ?? "").replace(/\D/g, "").length;
      return !value || /\D/.test(value.replace(/^\+/, "")) || (digits >= 10 && digits <= 15);
    }),
  direccion: string()
    .trim()
    .required("Escribe la dirección de entrega")
    .min(10, "Incluye calle, número, código postal y zona")
    .max(500, "Máximo 500 caracteres"),
  password: string()
    .required("Escribe una contraseña")
    .min(8, "Mínimo 8 caracteres")
    .matches(/\d/, "Incluye al menos un número")
    .matches(/[^A-Za-z0-9\s]/, "Incluye al menos un símbolo, por ejemplo ! # $ %"),
  confirmar: string()
    .required("Confirma tu contraseña")
    .oneOf([ref("password")], "Las contraseñas no coinciden"),
  terminos: boolean().oneOf([true], "Debes aceptar los términos para crear tu cuenta").required(),
});
