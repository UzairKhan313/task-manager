"use client";

import { UseFormRegisterReturn } from "react-hook-form";

type FormTextAreaProps = {
  label: string;
  placeholder?: string;
  registration: UseFormRegisterReturn;
  error?: string;
  rows?: number;
};

export function FormTextArea({
  label,
  placeholder,
  registration,
  error,
  rows = 3,
}: FormTextAreaProps) {
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium my-2">{label}</label>

      <textarea
        rows={rows}
        placeholder={placeholder}
        className="w-full mt-1 rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        {...registration}
      />

      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
