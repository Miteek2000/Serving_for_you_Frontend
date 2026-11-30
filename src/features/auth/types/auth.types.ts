export type Rol = "cliente" | "distribuidor";

export type SessionInfo = { rol: Rol };

export type DistribuidorPerfil = {
  nombre_encargado: string;
  direccion_local: string;
  banco: string | null;
  titular: string | null;
  clabe: string | null;
  porcentaje_anticipo: number;
};

export type Perfil = {
  id: string;
  rol: Rol;
  nombre: string;
  negocio: string;
  correo: string;
  telefono: string;
  imagen_url?: string | null;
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

export type { ServiceResult } from "@/shared/lib/http";
