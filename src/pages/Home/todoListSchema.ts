import { z } from "zod";

export const todoListSchema = z.object({
  title: z.string().trim().min(1, "List title is required."),
});

export type TodoListFormValues = z.infer<typeof todoListSchema>;
