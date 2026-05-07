import { z } from "zod";

export const loginSchema = z.object({
  email: z.pipe(
    z.string().min(1, "Email is required."),
    z.email("Enter a valid email."),
  ),
  password: z.string().min(1, "Password is required."),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
