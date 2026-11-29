import type { VercelRequest, VercelResponse } from "@vercel/node";
import { z } from "zod";
import { supabaseAdmin } from "./_supabase.js";

const schema = z.object({
  full_name:     z.string().trim().min(2),
  age:           z.coerce.number().int().min(4).max(110),
  email:         z.string().trim().email(),
  whatsapp:      z.string().trim().min(8),
  guardian_name: z.string().optional().default(""),
  level:         z.string().min(1),
  modality:      z.string().min(1),
  goal:          z.string().trim().min(2),
  availability:  z.string().trim().min(2),
  notes:         z.string().optional().default(""),
  consent_lgpd:  z.literal(true, { errorMap: () => ({ message: "Consentimento obrigatório." }) }),
});

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método não permitido." });
  }

  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Dados inválidos.", details: parsed.error.flatten() });
  }

  const { error } = await supabaseAdmin.from("pre_enrollments").insert(parsed.data);

  if (error) {
    console.error("[api/pre-enrollment] Supabase error:", error.message);
    return res.status(500).json({ error: "Erro ao salvar. Tente novamente." });
  }

  return res.status(201).json({ ok: true });
}
