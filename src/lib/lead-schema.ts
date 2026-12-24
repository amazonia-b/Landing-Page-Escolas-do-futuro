import { z } from "zod";
import { INTERESTS } from "@/content/data";

const clean = (s: string) => s.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();
const text = (min: number, max: number, msg: string) => z.string().transform(clean).pipe(z.string().min(min, msg).max(max, "Texto muito longo."));

export const leadSchema = z.object({
  name: text(2, 120, "Informe seu nome."),
  company: text(2, 160, "Informe a empresa ou instituição."),
  email: z.string().transform((s) => clean(s).toLowerCase()).pipe(z.string().max(254).email("Informe um e-mail válido.")),
  phone: z.string().transform(clean).pipe(z.string().max(30).regex(/^[0-9+()\-.\s]*$/, "Telefone inválido.")).optional().default(""),
  interest: z.enum(INTERESTS, { message: "Escolha um interesse." }),
  consent: z.literal(true, { message: "É preciso concordar com a Política de Privacidade." }),
  website: z.string().max(0).optional().default(""), // honeypot: deve ficar vazio
  t: z.number().int().optional(), // instante em que o formulário foi montado (anti-bot)
});
export type LeadInput = z.infer<typeof leadSchema>;
