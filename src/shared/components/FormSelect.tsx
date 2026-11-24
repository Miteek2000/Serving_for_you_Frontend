import { Label, ListBox, Select } from "@heroui/react";
import type { Key } from "@heroui/react";
import { FieldMessage } from "./FieldMessage";
import { INVALID, LABEL } from "./form-styles";

export type SelectOption = { value: string; label: string };

type FormSelectProps = {
  label: string;
  required?: boolean;
  name: string;
  placeholder: string;
  options: SelectOption[];
  value: Key | null;
  onChange: (value: Key | null) => void;
  triggerClassName: string;
  error?: string;
};


export function FormSelect({
  label,
  required = false,
  name,
  placeholder,
  options,
  value,
  onChange,
  triggerClassName,
  error,
}: FormSelectProps) {
  return (
    <div className="flex w-full flex-col items-start">
      <Select
        className="w-full"
        fullWidth
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      >
        <Label className={LABEL}>
          {label}
          {required && <span className="text-[#ba1a1a]">{" *"}</span>}
        </Label>
        <Select.Trigger className={`${triggerClassName} ${error ? INVALID : ""}`}>
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>
        <Select.Popover className="z-[60]">
          <ListBox>
            {options.map((option) => (
              <ListBox.Item key={option.value} id={option.value} textValue={option.label}>
                <Label>{option.label}</Label>
                <ListBox.ItemIndicator />
              </ListBox.Item>
            ))}
          </ListBox>
        </Select.Popover>
      </Select>
      <FieldMessage message={error} />
    </div>
  );
}