import { ArrowRight, Croissant, Lock, Mail, MapPin, Phone, ShieldCheck, Store, User } from "lucide-react";
import Link from "next/link";
import type { Route } from "next";
import type { ReactNode } from "react";
import { PasswordInput } from "./PasswordInput";
import { AvatarPicker } from "./AvatarPicker";
import { RoleSelector } from "./RoleSelector";

const INPUT_CLASS =
  "min-w-px flex-1 rounded-[4px] border border-transparent bg-surface-low pb-[15px] pl-[45px] pr-[17px] pt-[14px] text-[16px] text-ink outline-none placeholder:text-placeholder";
const PASSWORD_INPUT_CLASS =
  "min-w-px flex-1 rounded-[4px] border border-transparent bg-surface-low px-[45px] pb-[15px] pt-[14px] text-[16px] text-ink outline-none placeholder:text-placeholder";
const LABEL_CLASS = "w-full text-[16px] font-normal leading-[24px] text-ink-muted";
const ICON_CLASS = "pointer-events-none absolute text-ink-muted";

type FieldProps = {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
  icon: ReactNode;
};

function Field({ label, name, placeholder, type = "text", icon }: FieldProps) {
  return (
    <div className="flex min-w-px flex-1 flex-col items-start gap-2">
      <label htmlFor={name} className={LABEL_CLASS}>
        {label}
      </label>
      <div className="relative flex w-full items-center">
        <input id={name} name={name} type={type} placeholder={placeholder} className={INPUT_CLASS} />
        {icon}
      </div>
    </div>
  );
}

/** Vista "Crear cuenta" */
export function RegisterView() {
  return (
    <div className="flex min-h-screen flex-1 items-center justify-center bg-surface p-4">
      <main className="flex min-w-px max-w-[768px] flex-1 flex-col items-start py-10">
        <div className="flex w-full flex-col items-center justify-center">
          <div className="relative flex w-full flex-col items-start gap-[30px] overflow-clip rounded-lg border border-solid border-[rgba(221,193,179,0.3)] bg-white p-[57px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]">
            <div className="absolute right-[-96px] top-[-96px] size-[224px] rounded-xl bg-[rgba(144,63,0,0.05)] blur-[32px]" />

            {/* 1. Cabecera */}
            <div className="relative flex w-full flex-col items-center">
              <div className="flex h-[84px] w-[64px] flex-col items-start pb-5">
                <div className="relative flex size-[64px] items-center justify-center rounded-xl bg-surface-high">
                  <div className="absolute left-1/2 top-0 size-[64px] -translate-x-1/2 rounded-xl shadow-[0px_0px_0px_4px_#fff0ed,0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
                  <Croissant className="size-[24px] text-brand" strokeWidth={2} aria-hidden />
                </div>
              </div>
              <p className="whitespace-nowrap pb-2 text-center text-[16px] font-normal uppercase leading-[24px] tracking-[1.6px] text-brand">
                PORTAL MAYORISTA
              </p>
              <h1 className="whitespace-nowrap pb-3 text-center text-[30px] font-bold leading-[36px] tracking-[-0.75px] text-ink">
                Crear Cuenta en Serving for You
              </h1>
              <p className="max-w-[512px] px-[1.38px] text-center text-[16px] font-normal leading-[26px] text-ink-muted">
                Únete a la red mayorista entre obradores artesanales y cafeterías de especialidad
              </p>
            </div>

            {/* 2. Selector de rol */}
            <RoleSelector />

            <AvatarPicker name="" />

            {/* 3. Formulario */}
            <form className="relative h-[640px] w-full">
              <div className="absolute left-0 right-0 top-0 flex h-[81px] items-start justify-center gap-6">
                <Field
                  label="Nombre de tu negocio"
                  name="negocio"
                  placeholder="Ej. Café Ritual Roma Norte"
                  icon={
                    <Store
                      className={`${ICON_CLASS} left-[15.65px] top-[17.5px] size-[16.745px]`}
                      strokeWidth={1.75}
                      aria-hidden
                    />
                  }
                />
                <div className="flex min-w-px flex-1 flex-col pb-6">
                  <Field
                    label="Encargado o Titular responsable *"
                    name="titular"
                    placeholder="Nombre y Apellidos"
                    icon={
                      <User
                        className={`${ICON_CLASS} left-[17.33px] top-[18.33px] size-[13.333px]`}
                        strokeWidth={1.75}
                        aria-hidden
                      />
                    }
                  />
                </div>
              </div>

              <div className="absolute left-0 right-0 top-[118px] flex items-start justify-center gap-6">
                <Field
                  label="Correo electrónico comercial *"
                  name="correo"
                  type="email"
                  placeholder="pedidos@tucafe.com"
                  icon={
                    <Mail
                      className={`${ICON_CLASS} left-[15.67px] top-[18.33px] size-[16.667px]`}
                      strokeWidth={1.75}
                      aria-hidden
                    />
                  }
                />
                <Field
                  label="Numero para confirmación de rutas *"
                  name="telefono"
                  type="tel"
                  placeholder="+34 612 345 678"
                  icon={
                    <Phone
                      className={`${ICON_CLASS} left-[16.5px] top-[17.5px] size-[15px]`}
                      strokeWidth={1.75}
                      aria-hidden
                    />
                  }
                />
              </div>

              <div className="absolute left-[6px] right-[-6px] top-[230px] flex flex-col items-start gap-2">
                <label htmlFor="direccion" className={LABEL_CLASS}>
                  Dirección principal de entrega / Obrador central *
                </label>
                <div className="relative flex w-full items-center">
                  <input
                    id="direccion"
                    name="direccion"
                    type="text"
                    placeholder="Calle, número, código postal y zona"
                    className={INPUT_CLASS}
                  />
                  <MapPin
                    className={`${ICON_CLASS} left-[17.33px] top-[16.67px] size-[16.667px]`}
                    strokeWidth={1.75}
                    aria-hidden
                  />
                </div>
              </div>

              <div className="absolute left-0 right-0 top-[342px] flex items-start justify-center gap-6">
                <div className="flex min-w-px flex-1 flex-col items-start gap-[6px]">
                  <label htmlFor="password" className={LABEL_CLASS}>
                    Contraseña de acceso *
                  </label>
                  <div className="relative flex w-full items-center pb-1 pt-[2px]">
                    <PasswordInput
                      name="password"
                      placeholder="••••••••••••"
                      inputClassName={PASSWORD_INPUT_CLASS}
                      leadingIcon={
                        <Lock
                          className={`${ICON_CLASS} left-[17.33px] top-[17.83px] size-[13.333px]`}
                          strokeWidth={1.75}
                          aria-hidden
                        />
                      }
                      toggleClassName="absolute right-[11.67px] top-[21px] flex flex-col items-center justify-center pb-[2px]"
                      toggleLabel="Alternar visibilidad de contraseña"
                    />
                  </div>
                  <p className="w-full text-[16px] font-normal leading-[24px] text-placeholder">
                    Mínimo 8 caracteres, números y símbolos
                  </p>
                </div>
                <div className="flex min-w-px flex-1 flex-col items-start gap-2 pb-[46px]">
                  <label htmlFor="confirmar" className={LABEL_CLASS}>
                    Confirmar contraseña *
                  </label>
                  <div className="relative flex w-full items-center">
                    <PasswordInput
                      name="confirmar"
                      placeholder="••••••••••••"
                      inputClassName={PASSWORD_INPUT_CLASS}
                      leadingIcon={
                        <ShieldCheck
                          className={`${ICON_CLASS} left-[17.33px] top-[16.67px] size-[16.667px]`}
                          strokeWidth={1.75}
                          aria-hidden
                        />
                      }
                      toggleClassName="absolute right-[11.67px] top-[19px] flex flex-col items-center justify-center pb-[2px]"
                      toggleLabel="Alternar visibilidad de contraseña"
                    />
                  </div>
                </div>
              </div>

              {/* 4. Términos */}
              <div className="absolute left-0 right-0 top-[494px] flex flex-col items-start border-t border-solid border-[rgba(221,193,179,0.3)] pt-[13px]">
                <label className="flex w-full items-start gap-3">
                  <span className="flex h-[20px] w-[13px] shrink-0 flex-col items-start pt-1">
                    <input
                      type="checkbox"
                      className="size-[13px] rounded-[2.5px] border border-[#767676] bg-white"
                    />
                  </span>
                  <span className="w-[629px] text-[16px] font-normal leading-[26px] text-ink-muted">
                    Acepto los{" "}
                    <span className="font-semibold text-brand">Términos de Servicio Mayorista</span> y la
                    normativa de{" "}
                    <span className="font-semibold text-brand">Inocuidad Alimentaria &amp; Cadena de Frío</span>{" "}
                    de la plataforma.
                  </span>
                </label>
              </div>

              {/* 5. CTA */}
              <button
                type="submit"
                className="absolute left-0 right-0 top-[584px] flex items-center justify-center gap-2 rounded-[4px] bg-brand-accent px-6 py-[14px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)]"
              >
                <span className="whitespace-pre text-center text-[18px] font-semibold leading-[28px] text-white">
                  {" Crear Cuenta"}
                </span>
                <ArrowRight className="size-[13.333px] text-white" strokeWidth={2} aria-hidden />
              </button>
            </form>

            {/* 6. Pie */}
            <div className="relative h-[14px] w-full border-t border-solid border-[rgba(221,193,179,0.3)]">
              <p className="whitespace-nowrap pt-[5.5px] text-center text-[16px] font-normal leading-[24px] text-ink">
                {"¿Ya tienes una cuenta registrada? "}
                <Link href={"/iniciar-sesion" as Route} className="font-semibold text-brand">
                  Iniciar Sesión en el Portal
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
