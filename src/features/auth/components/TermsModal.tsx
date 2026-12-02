"use client";

import { CircleCheck, ScrollText, ShieldCheck, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ModalBackdrop } from "@/shared/components/ModalBackdrop";
import { LEGAL_UPDATED, PRIVACY, TERMS } from "../data/legal";
import type { LegalSection } from "../data/legal";

export type LegalTab = "terminos" | "privacidad";

const TABS: { id: LegalTab; label: string; icon: typeof ScrollText; sections: LegalSection[] }[] = [
  { id: "terminos", label: "Términos y Condiciones", icon: ScrollText, sections: TERMS },
  { id: "privacidad", label: "Aviso de Privacidad", icon: ShieldCheck, sections: PRIVACY },
];

type TermsModalProps = { initialTab: LegalTab; onClose: () => void; onAccept: () => void };

export function TermsModal({ initialTab, onClose, onAccept }: TermsModalProps) {
  const [tab, setTab] = useState<LegalTab>(initialTab);
  const [seen, setSeen] = useState<Record<LegalTab, boolean>>({ terminos: false, privacidad: false });
  const endRef = useRef<HTMLDivElement>(null);
  const current = TABS.find((item) => item.id === tab) ?? TABS[0];
  const ready = seen.terminos && seen.privacidad;

  useEffect(() => {
    const node = endRef.current;
    if (!node) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) setSeen((value) => (value[tab] ? value : { ...value, [tab]: true }));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [tab]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <ModalBackdrop className="bg-[rgba(57,46,44,0.6)] p-3 backdrop-blur-[12px] sm:p-6">
      <div
        aria-labelledby="terms-title"
        className="animate-modal-card motion-reduce:animate-none flex max-h-[92vh] w-full max-w-[720px] flex-col overflow-clip rounded-2xl bg-white shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]"
      >
        <div className="flex w-full shrink-0 items-start justify-between gap-3 bg-[rgba(255,240,237,0.7)] px-4 py-5 sm:px-8">
          <div className="flex min-w-0 flex-col">
            <h2 id="terms-title" className="text-[22px] font-bold leading-7 tracking-[-0.4px] text-ink">
              Términos y Privacidad
            </h2>
            <p className="text-[12px] leading-4 text-ink-muted">{`Última actualización: ${LEGAL_UPDATED}`}</p>
          </div>
          <button
            type="button"
            aria-label="Cerrar"
            onClick={onClose}
            className="flex size-[32px] shrink-0 items-center justify-center rounded-xl bg-surface-high"
          >
            <X className="size-[12px] text-ink" strokeWidth={2} aria-hidden />
          </button>
        </div>

        <div role="tablist" className="flex w-full shrink-0 gap-2 px-4 pt-4 sm:px-8">
          {TABS.map((item) => {
            const Icon = item.icon;
            const active = item.id === tab;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-[12px] font-semibold leading-4 tracking-[0.12px] transition-colors ${
                  active ? "bg-brand text-white" : "bg-surface-high text-ink"
                }`}
              >
                <Icon className="size-[13px]" strokeWidth={1.75} aria-hidden />
                {item.label}
                {seen[item.id] && <CircleCheck className="size-[12px]" strokeWidth={2} aria-label="Leído" />}
              </button>
            );
          })}
        </div>

        <div key={tab} role="tabpanel" className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-4 py-5 sm:px-8">
          {current.sections.map((section) => (
            <section key={section.title} className="flex flex-col gap-2">
              <h3 className="text-[14px] font-bold leading-5 text-ink">{section.title}</h3>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-[13px] leading-5 text-ink-muted">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
          <div ref={endRef} aria-hidden className="h-px shrink-0" />
        </div>

        <div className="flex w-full shrink-0 flex-wrap items-center justify-between gap-3 bg-surface-low px-4 py-4 sm:px-8">
          <p className="min-w-px text-[12px] leading-4 text-ink-muted">
            {ready ? "Gracias por leerlos." : "Lee ambos documentos hasta el final para poder aceptar."}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-white px-4 py-[10px] text-[12px] font-semibold leading-4 tracking-[0.12px] text-ink"
            >
              Cerrar
            </button>
            <button
              type="button"
              disabled={!ready}
              onClick={onAccept}
              className="flex items-center gap-2 rounded-lg bg-brand px-5 py-[10px] text-[12px] font-bold leading-4 tracking-[0.12px] text-white transition-transform active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <CircleCheck className="size-[15px]" strokeWidth={1.75} aria-hidden />
              Aceptar y continuar
            </button>
          </div>
        </div>
      </div>
    </ModalBackdrop>
  );
}
