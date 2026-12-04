import { z } from "zod";

/** Usado no formulário (cliente) e em functions/api/contact.ts (servidor). */
export const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.email().trim().max(254),
  message: z.string().trim().min(10).max(2000),
  // Honeypot: humanos não veem este campo; bots costumam preencher.
  website: z.string().max(0).optional(),
  turnstileToken: z.string().max(2048).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
