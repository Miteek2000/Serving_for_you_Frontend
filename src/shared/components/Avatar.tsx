"use client";

import Image from "next/image";
import { useAvatar } from "@/shared/lib/avatar-store";

type AvatarProps = { name: string; size?: number; className?: string };

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

/** Foto de perfil subida en el registro; si no hay, muestra las iniciales. */
export function Avatar({ name, size = 36, className = "" }: AvatarProps) {
  const photo = useAvatar();
  return (
    <div
      style={{ width: size, height: size }}
      className={`relative shrink-0 rounded-xl shadow-[0px_0px_0px_2px_#ffdbca] ${className}`}
    >
      {photo ? (
        <Image src={photo} alt={name} fill unoptimized sizes={`${size}px`} className="rounded-xl object-cover" />
      ) : (
        <span
          aria-label={name}
          className="flex size-full items-center justify-center rounded-xl bg-brand text-[13px] font-bold text-white"
        >
          {initialsOf(name)}
        </span>
      )}
    </div>
  );
}
