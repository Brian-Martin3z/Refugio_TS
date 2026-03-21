import { z } from "zod";

export const adoptionSchema = z.object({
  animalId: z.number().int().positive(),
  fullName: z.string().min(3, "Nombre completo requerido"),
  email: z.string().email("Email inválido"),
  phone: z.string().regex(/^\d{10}$/, "Teléfono debe tener 10 dígitos"),
  address: z.string().min(5, "Dirección requerida"),
  message: z.string().max(300).optional(),
});

export const donationSchema = z.object({
  fullName: z.string().min(3, "Nombre completo requerido"),
  email: z.string().email("Email inválido"),
  amount: z.number().min(10, "Monto mínimo $10"),
  message: z.string().max(300).optional(),
  anonymous: z.boolean().optional(),
});

export type AdoptionInput = z.infer<typeof adoptionSchema>;
export type DonationInput = z.infer<typeof donationSchema>;
