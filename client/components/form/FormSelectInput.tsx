"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Controller, Control } from "react-hook-form";

interface Option {
  label: string;
  value: string;
}

interface SelectInputProps {
  label: string;
  name: string;
  control: Control<any>; // pass your form's control
  options: Option[];
  defaultValue?: string;
}

const SelectInput = ({
  label,
  name,
  control,
  options,
  defaultValue,
}: SelectInputProps) => {
  return (
    <div className="w-full">
      <label className="text-sm font-medium">{label}</label>
      <Controller
        name={name}
        control={control}
        defaultValue={defaultValue || options[0]?.value || ""}
        render={({ field, fieldState }) => (
          <>
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {options.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {fieldState.error && (
              <p className="text-sm text-destructive">
                {fieldState.error.message}
              </p>
            )}
          </>
        )}
      />
    </div>
  );
};

export default SelectInput;
