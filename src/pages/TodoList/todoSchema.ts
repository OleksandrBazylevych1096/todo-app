import { z } from "zod";

export const todoSchema = z.object({
  title: z.string().trim().min(1, "Task title is required."),
  description: z.string().trim(),
});

export type TodoFormValues = z.infer<typeof todoSchema>;
