import { Croissant, Lock, Mail } from "lucide-react";
import Link from "next/link";
import type { Route } from "next";
import { PasswordInput } from "./PasswordInput";

/** Vista "Iniciar Sesion" */
export function LoginView() {
  return (
    <div className="flex min-h-screen flex-1 items-center justify-center bg-surface p-4">
      <main className="flex min-w-px max-w-[448px] flex-1 flex-col items-start">
        <div className="flex w-full flex-col items-start justify-center">
          <div className="flex w-full max-w-[448px] flex-col items-center">
            <div className="relative flex w-full flex-col items-start rounded-lg bg-white p-8 shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]">
              {/* Identidad de marca */}
              <div className="flex w-full flex-col items-center">
                <div className="flex size-[56px] items-center justify-center rounded-xl bg-surface-high drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
                  <Croissant className="size-[24px] text-brand" strokeWidth={2} aria-hidden />
                </div>
                <div className="flex flex-col items-center pt-2">
                  <p className="whitespace-nowrap text-center text-[16px] font-normal uppercase leading-[24px] tracking-[1.6px] text-brand">
                    PORTAL MAYORISTA
                  </p>
                  <h1 className="whitespace-nowrap pt-[2px] text-center text-[32px] font-bold leading-[40px] tracking-[-0.8px] text-ink">
                    Serving for You
                  </h1>
                  <p className="max-w-[280px] px-[21.17px] pt-1 text-center text-[16px] font-normal leading-[22px] text-ink-muted">
                    Plataforma de Repostería y Panadería Artesanal
                  </p>
                </div>
              </div>

              {/* Formulario */}
              <form className="flex w-full flex-col items-start pt-6">
                <div className="flex w-full flex-col items-start">
                  <div className="flex w-full items-center justify-between">
                    <label
                      htmlFor="email"
                      className="whitespace-nowrap text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink"
                    >
                      Correo Institucional
                    </label>
                    <span className="whitespace-nowrap text-[12px] font-normal leading-[16px] tracking-[0.12px] text-[#75584e]">
                      sucursal@cacaoygrano.com
                    </span>
                  </div>
                  <div className="relative flex w-full items-center pt-[6px]">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="gerencia@cacaoygrano.com"
                      className="min-w-px flex-1 rounded-[4px] bg-surface-low py-[9px] pl-[40px] pr-3 text-[14px] text-ink outline-none placeholder:text-[rgba(86,67,56,0.5)]"
                    />
                    <Mail
                      className="pointer-events-none absolute left-[13.67px] top-[17.33px] size-[16.667px] text-ink-muted"
                      strokeWidth={1.75}
                      aria-hidden
                    />
                  </div>
                </div>

                <div className="flex w-full flex-col items-start pt-4">
                  <label
                    htmlFor="password"
                    className="w-full text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink"
                  >
                    Contraseña de Operación
                  </label>
                  <div className="relative flex w-full items-center pt-[6px]">
                    <PasswordInput
                      name="password"
                      placeholder="••••••••••••"
                      inputClassName="min-w-px flex-1 rounded-[4px] bg-surface-low px-[40px] py-[10px] font-mono text-[14px] tracking-[0.7px] text-ink outline-none placeholder:text-[rgba(86,67,56,0.5)]"
                      leadingIcon={
                        <Lock
                          className="pointer-events-none absolute left-[15.33px] top-[14.83px] size-[13.333px] text-ink-muted"
                          strokeWidth={1.75}
                          aria-hidden
                        />
                      }
                      toggleClassName="absolute right-[10px] top-[10px] flex items-center justify-center rounded-[2px] p-1"
                      toggleLabel="Alternar visibilidad de contraseña"
                    />
                  </div>
                </div>

                <div className="flex w-full items-center justify-between pt-[18px]">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="size-4 shrink-0 appearance-none rounded-[2.5px] border border-[#767676] bg-white checked:border-brand-accent checked:bg-brand-accent"
                    />
                    <span className="whitespace-nowrap pl-2 text-[12px] font-normal leading-[16px] text-ink-muted">
                      Recordar sucursal
                    </span>
                  </label>
                  <Link
                    href={"#" as Route}
                    className="whitespace-nowrap text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-brand"
                  >
                    ¿Olvidaste tu contraseña?
                  </Link>
                </div>

                <div className="flex w-full flex-col items-start pt-4">
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center rounded-[4px] bg-brand-accent px-4 py-3 drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]"
                  >
                    <span className="whitespace-pre text-center text-[16px] font-semibold leading-[24px] tracking-[-0.08px] text-white">
                      Iniciar Sesión{" "}
                    </span>
                  </button>
                  <p className="flex h-[37px] w-full items-center justify-center pt-1 text-center text-[12px] font-normal leading-[16px] text-ink-muted">
                    ¿Aún no tienes cuenta comercial?
                    <Link
                      href={"/crear-cuenta" as Route}
                      className="pl-[6px] text-[12px] font-semibold leading-[16px] text-brand"
                    >
                      Regístrate aquí
                    </Link>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
