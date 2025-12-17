import { z } from "zod";

export const createTaskSchema = z.object({
  title: z.string().min(3, "Title is required"),
  description: z.string().optional(),
  status: z.enum(["TODO", "IN_PROGRESS", "DONE"]),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]),
  dueDate: z.date().optional(),
  assignedTo: z.string().min(1, "Task must be assigned to user. "),
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
