export type Rol = "cliente" | "distribuidor";

/** Respuesta de POST /auth/login ya filtrada: el token NUNCA llega al navegador. */
export type SessionInfo = { rol: Rol };

export type DistribuidorPerfil = {
  nombre_encargado: string;
  direccion_local: string;
  banco: string | null;
  titular: string | null;
  clabe: string | null;
  porcentaje_anticipo: number;
};

/** Respuesta de GET /me. */
export type Perfil = {
  id: string;
  rol: Rol;
  nombre: string;
  negocio: string;
  correo: string;
  telefono: string;
  distribuidor?: DistribuidorPerfil | null;
};

export type LoginBody = { correo: string; contrasena: string; rol?: Rol };

export type RegistroClienteBody = {
  nombre: string;
  correo: string;
  contrasena: string;
  telefono: string;
};

export type RegistroDistribuidorBody = {
  nombre_marca: string;
  nombre_encargado: string;
  correo: string;
  contrasena: string;
  telefono: string;
  direccion_local: string;
  terminos_condiciones: boolean;
  banco?: string | null;
  titular?: string | null;
  clabe?: string | null;
  porcentaje_anticipo?: number;
};

/** Resultado uniforme de los servicios del cliente. */
export type ServiceResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; message: string; fields?: Record<string, string> };
