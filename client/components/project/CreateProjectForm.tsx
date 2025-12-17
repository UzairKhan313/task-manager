"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { useMutation } from "@tanstack/react-query";
import { FormInput } from "../form/FormInput";
import { FormTextArea } from "../form/FormTextArea";

import { useAuthStore } from "@/store/authStore";
import { toast } from "sonner";
import { handleApiError } from "@/utils/error";
import { useRouter } from "next/navigation";

import { ProjectFormData, projectSchema } from "@/schema/projectSchema";
import { createWorkspaceProjectAction } from "@/actions/projectActions";

interface CreateProjectFormProps {
  open: boolean;
  onClose: (open: boolean) => void;
  workspaceId: string;
}

export function CreateProjectForm({
  open,
  onClose,
  workspaceId,
}: CreateProjectFormProps) {
  const { token } = useAuthStore((state) => state);
  const router = useRouter();
  const { mutate: handleCreate, isPending } = useMutation({
    mutationFn: async (data: any) => createWorkspaceProjectAction(token!, data),
    onSuccess: (data) => {
      toast.success(data.msg);
      router.push("/dashboard/workspaces");
    },
    onError: handleApiError,
  });
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  const onSubmit = (data: ProjectFormData) => {
    handleCreate({ ...data, workspaceId });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create New Project</DialogTitle>
          <DialogDescription>
            Add a new project to organize tasks and collaborate with your team.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md">
          <FormInput
            label="Workspace Name"
            placeholder="Enter workspace name"
            registration={register("name")}
            error={errors.name?.message}
          />

          <FormTextArea
            label="Description"
            placeholder="Enter workspace description"
            registration={register("description")}
            error={errors.description?.message}
            rows={5}
          />

          <button
            type="submit"
            disabled={isPending}
            className="bg-primary text-white px-4 py-2 rounded disabled:opacity-50"
          >
            {isPending ? "Creating..." : "Create Workspace"}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
