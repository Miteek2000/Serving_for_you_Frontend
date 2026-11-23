"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState, type ReactNode } from "react";

type PasswordInputProps = {
  name: string;
  placeholder: string;
  /** Icono a la izquierda del campo (posicionado por quien lo usa) */
  leadingIcon: ReactNode;
  inputClassName: string;
  toggleClassName: string;
  toggleLabel: string;
};

export function PasswordInput({
  name,
  placeholder,
  leadingIcon,
  inputClassName,
  toggleClassName,
  toggleLabel,
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <input
        name={name}
        type={visible ? "text" : "password"}
        placeholder={placeholder}
        className={inputClassName}
      />
      {leadingIcon}
      <button
        type="button"
        aria-label={toggleLabel}
        onClick={() => setVisible((v) => !v)}
        className={toggleClassName}
      >
        {visible ? (
          <EyeOff className="size-[18.333px] text-placeholder" strokeWidth={1.75} aria-hidden />
        ) : (
          <Eye className="size-[18.333px] text-placeholder" strokeWidth={1.75} aria-hidden />
        )}
      </button>
    </>
  );
}
