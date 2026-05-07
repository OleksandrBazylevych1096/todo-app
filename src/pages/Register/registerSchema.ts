import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(1, "Name is required."),
  email: z.pipe(
    z.string().min(1, "Email is required."),
    z.email("Enter a valid email."),
  ),
  password: z
    .string()
    .min(1, "Password is required.")
    .min(6, "Password must be at least 6 characters."),
});

export type RegisterFormValues = z.infer<typeof registerSchema>;
