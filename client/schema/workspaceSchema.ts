// schemas/workspaceSchema.ts
import { z } from "zod";

export const workspaceSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
});

export type WorkspaceInput = z.infer<typeof workspaceSchema>;

export const workspaceProjectSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
});

export type WorkspaceProjectInput = z.infer<typeof workspaceProjectSchema>;

export const addMemberSchema = z.object({
  userId: z.string().min(1, "User is required"),
  role: z.enum(["OWNER", "ADMIN", "MEMBER", "VIEWER"]),
});

export type AddMemberInput = z.infer<typeof addMemberSchema>;
