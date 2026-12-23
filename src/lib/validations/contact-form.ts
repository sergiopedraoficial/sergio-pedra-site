import { z } from "zod";
import type { ContactFormData } from "@/types/content";

export const contactFormSchema = z.object({
  name: z.string().min(2, { error: "Informe seu nome" }),
  email: z.email({ error: "Email inválido" }),
  message: z.string().min(10, { error: "Mensagem muito curta" }),
  consent: z.literal(true, { error: "É preciso concordar com a Política de Privacidade" }),
}) satisfies z.ZodType<ContactFormData>;
