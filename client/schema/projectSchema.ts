import z from "zod";

export const projectSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  description: z
    .string()
    .min(5, "Project description must be at least 5 character long.")
    .max(500),
});

export type ProjectFormData = z.infer<typeof projectSchema>;
