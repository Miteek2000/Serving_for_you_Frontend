import { object, string } from "yup";

export const LOGIN_FIELD_ORDER = ["email", "password"] as const;

export const loginSchema = object({
  email: string()
    .trim()
    .lowercase()
    .required("Escribe tu correo")
    .email("Escribe un correo válido, por ejemplo gerencia@tucafe.com")
    .max(254, "Máximo 254 caracteres"),
  // En el inicio de sesión no se exige complejidad: solo que no esté vacía.
  password: string().required("Escribe tu contraseña").max(128, "Máximo 128 caracteres"),
});
