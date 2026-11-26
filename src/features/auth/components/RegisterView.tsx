import { Croissant } from "lucide-react";
import Link from "next/link";
import type { Route } from "next";
import { AuthBackdrop } from "./AuthBackdrop";
import { RegisterForm } from "./RegisterForm";

/** Vista "Crear cuenta" */
export function RegisterView() {
  return (
    <AuthBackdrop>
      <main className="flex min-w-px max-w-[768px] flex-1 flex-col items-start py-10">
        <div className="flex w-full flex-col items-center justify-center">
          <div className="relative flex w-full flex-col items-start gap-[30px] overflow-clip rounded-xl border border-solid border-[rgba(221,193,179,0.4)] bg-white p-[57px] shadow-[0px_24px_48px_-12px_rgba(144,63,0,0.25),0px_4px_10px_rgba(35,25,23,0.06)]">
            <div aria-hidden className="absolute inset-x-0 top-0 h-[5px] bg-gradient-to-r from-[#903f00] via-[#b45309] to-[#e0914f]" />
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


            <RegisterForm />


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
    </AuthBackdrop>
  );
}
