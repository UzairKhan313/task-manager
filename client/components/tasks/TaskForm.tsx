"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { CreateTaskInput, createTaskSchema } from "@/schema/taskSchema";
import { createTaskAction } from "@/actions/taskActions";
import { FormInput } from "../form/FormInput";
import { FormTextArea } from "../form/FormTextArea";
import SelectInput from "../form/FormSelectInput";
import AssigneeSelect from "./TaskAssignee";

const AddTaskDialog = ({ projectId }: { projectId: string }) => {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<CreateTaskInput>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      status: "TODO",
      priority: "MEDIUM",
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (data: CreateTaskInput) =>
      createTaskAction({ projectId, ...data }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["project", projectId],
      });
      reset();
      setOpen(false);
    },
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm">+ Add Task</Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add Task</DialogTitle>
        </DialogHeader>

        <form
          onSubmit={handleSubmit((data) => mutate(data))}
          className="space-y-4"
        >
          {/* Title */}
          <FormInput
            label="Title"
            placeholder="Task title"
            registration={register("title")}
            error={errors.title?.message}
          />

          {/* Description */}
          <FormTextArea
            label="Description"
            placeholder="Enter workspace description"
            registration={register("description")}
            error={errors.description?.message}
            rows={5}
          />

          <div className="flex  gap-6 justify-between">
            <SelectInput
              label="Status"
              name="status"
              control={control}
              options={[
                { label: "TODO", value: "TODO" },
                { label: "IN PROGRESS", value: "IN_PROGRESS" },
                { label: "DONE", value: "DONE" },
              ]}
            />

            {/* Priority */}
            <SelectInput
              label="Priority"
              name="priority"
              control={control}
              options={[
                { label: "LOW", value: "LOW" },
                { label: "MEDIUM", value: "MEDIUM" },
                { label: "HIGH", value: "HIGH" },
              ]}
            />
          </div>

          <div>
            <AssigneeSelect control={control} name="assignedTo" />
          </div>

          <Button type="submit" disabled={isPending} className="w-full">
            {isPending ? "Creating..." : "Create Task"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddTaskDialog;
