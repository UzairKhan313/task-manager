"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import SelectInput from "@/components/form/FormSelectInput";
import { getAllUsers } from "@/actions/userActions";

interface AssigneeSelectProps {
  control: any;
  name: string;
  defaultValue?: string;
}

const AssigneeSelect = ({
  control,
  name,
  defaultValue,
}: AssigneeSelectProps) => {
  const { data: users, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: getAllUsers,
    refetchOnWindowFocus: false,
  });

  const options =
    users?.map((user: any) => ({ label: user.name, value: user.id })) || [];

  return (
    <SelectInput
      label="Assignee"
      name={name}
      control={control}
      options={options}
      defaultValue={defaultValue}
    />
  );
};

export default AssigneeSelect;
