"use client";

import { Input } from "@/components/ui/input";
import { FieldError, UseFormRegisterReturn } from "react-hook-form";

type FormInputProps = {
  label: string;
  placeholder?: string;
  type?: string;
  registration: UseFormRegisterReturn;
  error?: string;
  row?: number;
};

export function FormInput({
  label,
  placeholder,
  type = "text",
  registration,
  error,
  row = 3,
}: FormInputProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium ">{label}</label>

      <Input
        className="mt-1"
        type={type}
        placeholder={placeholder}
        {...registration}
      />

      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
