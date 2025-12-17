"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Controller, Control } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { getAllUsers } from "@/actions/userActions";

interface MemberSelectInputProps {
  label: string;
  name: string;
  control: Control<any>;
  defaultValue?: string;
}

const MemberSelectInput = ({
  label,
  name,
  control,
  defaultValue,
}: MemberSelectInputProps) => {
  // Fetch users from API
  const {
    data: users,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["users"],
    queryFn: getAllUsers,
    refetchOnWindowFocus: false,
  });

  const options =
    users?.map((user: any) => ({
      label: user.name + " (" + user.email + ")",
      value: user.id,
    })) || [];

  if (isLoading) return <p>Loading users...</p>;
  if (isError) return <p>Failed to load users</p>;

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
                {options.map((opt: any) => (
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

export default MemberSelectInput;
