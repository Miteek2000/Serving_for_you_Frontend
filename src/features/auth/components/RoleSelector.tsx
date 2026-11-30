"use client";

import { CircleCheck, Store, Warehouse } from "lucide-react";
import type { RegisterRole } from "../schemas/register.schema";

type Role = RegisterRole;

const ROLES: { id: Role; title: string; description: string; icon: typeof Store }[] = [
  {
    id: "cafeteria",
    title: "Cafetería / Negocio",
    description: "Compra repostería fina al mayoreo con entregas programadas matutinas para tu sucursal.",
    icon: Store,
  },
  {
    id: "distribuidor",
    title: "Distribuidor / Obrador",
    description: "Gestiona catálogos de producción, pedidos centralizados y despachos logísticos.",
    icon: Warehouse,
  },
];

type RoleSelectorProps = { value: Role; onChange: (role: Role) => void };

export function RoleSelector({ value: selected, onChange }: RoleSelectorProps) {

  return (
    <div className="flex w-full flex-col items-start gap-[14px]">
      <p className="w-full text-[16px] font-normal uppercase leading-[24px] tracking-[0.8px] text-ink-muted">
        TIPO DE MEMBRESÍA OPERATIVA
      </p>
      <div className="flex w-full flex-col items-stretch gap-4 sm:flex-row sm:items-start">
        {ROLES.map((role) => {
          const isSelected = role.id === selected;
          const Icon = role.icon;
          return (
            <button
              key={role.id}
              type="button"
              onClick={() => onChange(role.id)}
              aria-pressed={isSelected}
              className={`flex flex-1 flex-col items-start rounded-lg border border-solid p-4 sm:p-[21px] text-left drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] ${
                isSelected
                  ? "border-[rgba(144,63,0,0.2)] bg-surface-low"
                  : "border-[rgba(221,193,179,0.4)] bg-white"
              }`}
            >
              <div className="flex w-full items-center justify-between pb-2">
                <div className="flex items-center gap-[10px]">
                  <Icon
                    className={`size-[18px] ${isSelected ? "text-brand" : "text-ink"}`}
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  <span
                    className={`text-[16px] font-semibold leading-[24px] ${
                      isSelected ? "text-brand" : "text-ink"
                    }`}
                  >
                    {role.title}
                  </span>
                </div>
                {isSelected && (
                  <CircleCheck className="size-[16.667px] text-brand" strokeWidth={1.75} aria-hidden />
                )}
              </div>
              <p className="w-full text-[16px] font-normal leading-[26px] text-ink-muted">
                {role.description}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
