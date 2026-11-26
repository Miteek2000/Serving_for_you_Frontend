import { Croissant } from "lucide-react";
import { LoginForm } from "./LoginForm";

export function LoginView() {
  return (
    <div className="flex min-h-screen flex-1 items-center justify-center bg-surface p-4">
      <main className="flex min-w-px max-w-[448px] flex-1 flex-col items-start">
        <div className="flex w-full flex-col items-start justify-center">
          <div className="flex w-full max-w-[448px] flex-col items-center">
            <div className="relative flex w-full flex-col items-start rounded-lg bg-white p-8 shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]">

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


              <LoginForm />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
