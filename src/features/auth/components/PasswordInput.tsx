"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState, type ReactNode } from "react";

type PasswordInputProps = {
  name: string;
  id?: string;
  onChange?: () => void;
  invalid?: boolean;
  autoComplete?: string;
  placeholder: string;
  /** Icono a la izquierda del campo (posicionado por quien lo usa) */
  leadingIcon: ReactNode;
  inputClassName: string;
  toggleClassName: string;
  toggleLabel: string;
};

export function PasswordInput({
  name,
  id,
  onChange,
  invalid,
  autoComplete,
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
        id={id ?? name}
        name={name}
        onChange={onChange}
        aria-invalid={invalid || undefined}
        autoComplete={autoComplete}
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
