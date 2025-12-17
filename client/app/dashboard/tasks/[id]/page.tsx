"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getTaskDetails, updateTaskAction } from "@/actions/taskActions";

import Loader from "@/components/shared/Loader";
import NotFound from "@/components/shared/NotFound";
import { getErrorMessage } from "@/utils/error";
import { Calendar, User, ArrowLeft } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import SelectInput from "@/components/form/FormSelectInput";
import { FormInput } from "@/components/form/FormInput";
import AssigneeSelect from "@/components/tasks/TaskAssignee";

const statusOptions = [
  { label: "TODO", value: "TODO" },
  { label: "IN PROGRESS", value: "IN_PROGRESS" },
  { label: "REVIEW", value: "REVIEW" },
  { label: "DONE", value: "DONE" },
  { label: "BLOCKED", value: "BLOCKED" },
];

const priorityOptions = [
  { label: "LOW", value: "LOW" },
  { label: "MEDIUM", value: "MEDIUM" },
  { label: "HIGH", value: "HIGH" },
  { label: "URGENT", value: "URGENT" },
];

const taskUpdateSchema = z.object({
  status: z.string(),
  priority: z.string(),
  dueDate: z.string().optional(),
  assignedTo: z.string().optional(),
});

type TaskUpdateInput = z.infer<typeof taskUpdateSchema>;

const TaskDetailsPage = () => {
  const params = useParams();
  const router = useRouter();
  const taskId = params.id as string;
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(false);

  const {
    data: task,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["task", taskId],
    queryFn: () => getTaskDetails(taskId),
    enabled: !!taskId,
    refetchOnWindowFocus: false,
  });

  const { register, handleSubmit, control, setValue } =
    useForm<TaskUpdateInput>({
      resolver: zodResolver(taskUpdateSchema),
      defaultValues: {
        status: task?.status,
        priority: task?.priority,
        dueDate: task?.dueDate
          ? new Date(task.dueDate).toISOString().slice(0, 10)
          : "",
        assignedTo: task?.assignee?.id || "",
      },
    });

  const mutation = useMutation({
    mutationFn: (data: any) => updateTaskAction(taskId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["task", taskId] });
      setEditing(false);
    },
  });

  const onSubmit = (data: TaskUpdateInput) => {
    const payload = {
      ...data,
      dueDate: data.dueDate ? new Date(data.dueDate).toISOString() : null,
    };
    mutation.mutate(payload);
  };

  if (isLoading) return <Loader />;
  if (isError || !task)
    return <NotFound title="Task not found" desc={getErrorMessage(error)} />;

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      {/* Back Button */}
      <Button
        variant="ghost"
        size="sm"
        className="flex items-center gap-2"
        onClick={() => router.back()}
      >
        <ArrowLeft className="h-4 w-4" /> Back
      </Button>

      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">{task.title}</h1>
        <Button size="sm" onClick={() => setEditing(!editing)}>
          {editing ? "Cancel" : "Edit"}
        </Button>
      </div>

      {/* Description */}
      <p className="text-muted-foreground">
        {task.description || "No description provided"}
      </p>

      {/* Task Info Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <SelectInput
          label="Status"
          name="status"
          control={control}
          options={statusOptions}
          defaultValue={task.status}
        />

        <SelectInput
          label="Priority"
          name="priority"
          control={control}
          options={priorityOptions}
          defaultValue={task.priority}
        />

        <FormInput
          label="Due Date"
          type="date"
          registration={register("dueDate")}
          placeholder="Select due date"
        />

        {/* Assignee */}
        <AssigneeSelect
          control={control}
          name="assignedTo"
          defaultValue={task.assignee?.id}
        />

        {editing && (
          <Button type="submit" className="w-full">
            {mutation.isPending ? "Updating..." : "Update Task"}
          </Button>
        )}
      </form>

      {/* Additional Info */}
      <div className="flex flex-wrap gap-4 mt-4 text-sm text-muted-foreground">
        {task.assignee && (
          <span className="flex items-center gap-1">
            <User className="h-4 w-4" />
            {task.assignee.name} ({task.assignee.email})
          </span>
        )}
        {task.dueDate && (
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            {new Date(task.dueDate).toLocaleDateString()}
          </span>
        )}
      </div>

      {/* Activity Logs */}
      {task.logs && task.logs.length > 0 && (
        <div className="mt-6">
          <h2 className="text-lg font-semibold">Activity Logs</h2>
          <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
            {task.logs.map((log: any) => (
              <li key={log.id}>
                <span className="font-medium">{log.user.name}:</span>{" "}
                {log.action} {log.details && `- ${log.details}`} (
                {new Date(log.createdAt).toLocaleString()})
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default TaskDetailsPage;
