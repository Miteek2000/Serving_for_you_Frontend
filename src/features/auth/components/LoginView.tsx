import { Croissant } from "lucide-react";
import { AuthBackdrop } from "./AuthBackdrop";
import { LoginForm } from "./LoginForm";

export function LoginView() {
  return (
    <AuthBackdrop>
      <main className="flex min-w-px max-w-[448px] flex-1 flex-col items-start">
        <div className="flex w-full flex-col items-start justify-center">
          <div className="flex w-full max-w-[448px] flex-col items-center">
            <div className="relative flex w-full flex-col items-start overflow-clip rounded-xl border border-solid border-[rgba(221,193,179,0.4)] bg-white p-5 pt-8 sm:p-8 sm:pt-9 shadow-[0px_24px_48px_-12px_rgba(144,63,0,0.25),0px_4px_10px_rgba(35,25,23,0.06)]">
              <div aria-hidden className="absolute inset-x-0 top-0 h-[5px] bg-gradient-to-r from-[#903f00] via-[#b45309] to-[#e0914f]" />
              <div aria-hidden className="absolute -right-16 -top-16 size-[160px] rounded-full bg-[rgba(144,63,0,0.06)] blur-[24px]" />

              <div className="flex w-full flex-col items-center">
                <div className="flex size-[56px] items-center justify-center rounded-xl bg-surface-high shadow-[0px_0px_0px_4px_#fff0ed,0px_4px_10px_rgba(144,63,0,0.18)]">
                  <Croissant className="size-[24px] text-brand" strokeWidth={2} aria-hidden />
                </div>
                <div className="flex flex-col items-center pt-2">
                  <p className="text-center text-[14px] font-normal uppercase sm:text-[16px]  leading-[24px] tracking-[1.6px] text-brand">
                    PORTAL MAYORISTA
                  </p>
                  <h1 className="pt-[2px] text-center text-[26px] font-bold leading-[34px] sm:text-[32px] sm:leading-[40px] tracking-[-0.8px] text-ink">
                    Serving for You
                  </h1>
                  <p className="max-w-[280px] px-[21.17px] pt-1 text-center text-[16px] font-normal leading-[22px] text-ink-muted">
                    Plataforma de Repostería y Panadería Artesanal
                  </p>
                </div>
              </div>


              <LoginForm />
            </div>
          </div>
        </div>
      </main>
    </AuthBackdrop>
  );
}
