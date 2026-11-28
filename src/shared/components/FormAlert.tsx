import { CircleAlert } from "lucide-react";

/** Error general del formulario (credenciales, servidor, límite de intentos…). */
export function FormAlert({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <div
      role="alert"
      className="flex w-full items-start gap-2 rounded-[6px] border border-[#ba1a1a]/25 bg-[#ffdad6]/60 px-3 py-2.5 text-[13px] font-medium leading-[18px] text-[#93000a]"
    >
      <CircleAlert className="mt-px size-4 shrink-0" strokeWidth={1.75} aria-hidden />
      <span>{message}</span>
    </div>
  );
}
