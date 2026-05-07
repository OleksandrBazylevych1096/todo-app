import { z } from "zod";

export const collaboratorSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  role: z.enum(["admin", "viewer"]),
});

export type CollaboratorFormValues = z.infer<typeof collaboratorSchema>;
