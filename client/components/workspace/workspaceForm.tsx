"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useMutation } from "@tanstack/react-query";

import { toast } from "sonner";
import { WorkspaceInput, workspaceSchema } from "@/schema/workspaceSchema";
import { FormInput } from "../form/FormInput";
import { FormTextArea } from "../form/FormTextArea";
import { handleApiError } from "@/utils/error";
import { createWorkspace } from "@/actions/workspaceActions";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";

function WorkspaceForm() {
  const { token } = useAuthStore((state) => state);
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<WorkspaceInput>({
    resolver: zodResolver(workspaceSchema),
  });

  const { mutate: handleCreate, isPending } = useMutation({
    mutationFn: async (data: WorkspaceInput) => createWorkspace(token!, data),
    onSuccess: () => {
      toast.success("Workspace created successfully!");
      router.push("/dashboard/workspaces");
      reset();
    },
    onError: handleApiError,
  });

  const onSubmit = (data: WorkspaceInput) => {
    handleCreate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md">
      <FormInput
        label="Workspace Name"
        placeholder="Enter workspace name"
        registration={register("name")}
        error={errors.name?.message}
      />

      <Button
        type="submit"
        disabled={isPending}
        className="bg-primary text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {isPending ? "Creating..." : "Create Workspace"}
      </Button>
    </form>
  );
}

export default WorkspaceForm;
