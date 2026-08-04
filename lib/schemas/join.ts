import { z } from "zod";

export const joinFormSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter").max(80),
  whatsappNumber: z
    .string()
    .min(9, "Nomor WhatsApp tidak valid")
    .max(15, "Nomor WhatsApp tidak valid")
    .regex(/^[0-9+]+$/, "Hanya boleh angka dan tanda +"),
  email: z.string().email("Email tidak valid").optional().or(z.literal("")),
  experienceLevel: z.enum(["pemula", "menengah", "lanjutan"]),
  message: z.string().max(500).optional().or(z.literal("")),
});

export type JoinFormValues = z.infer<typeof joinFormSchema>;
