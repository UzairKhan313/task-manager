"use client";

import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { zodResolver } from "@hookform/resolvers/zod";
import MemberSelectInput from "./MemberSelectInput";
import { AddMemberInput, addMemberSchema } from "@/schema/workspaceSchema";
import { addMemberToWorkspace } from "@/actions/workspaceActions";
import SelectInput from "../form/FormSelectInput";

interface Props {
  workspaceId: string;
  onClose: () => void;
}

export default function AddMemberForm({ workspaceId, onClose }: Props) {
  const queryClient = useQueryClient();

  const { handleSubmit, control } = useForm<AddMemberInput>({
    resolver: zodResolver(addMemberSchema),
    defaultValues: { userId: "", role: "MEMBER" },
  });

  const mutation = useMutation({
    mutationFn: (data: any) => addMemberToWorkspace(workspaceId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["workspace", workspaceId] });
      onClose();
    },
  });

  const onSubmit = (data: AddMemberInput) => mutation.mutate(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-4">
      <MemberSelectInput label="Select User" name="userId" control={control} />

      <SelectInput
        label="Role"
        name="role"
        control={control}
        options={[
          { label: "OWNER", value: "OWNER" },
          { label: "ADMIN", value: "ADMIN" },
          { label: "MEMBER", value: "MEMBER" },
          { label: "VIEWER", value: "VIEWER" },
        ]}
      />

      <Button type="submit" className="w-full" disabled={mutation.isPending}>
        {mutation.isPending ? "Adding..." : "Add Member"}
      </Button>
    </form>
  );
}
