// Cliente Supabase com service-role — NUNCA importar no browser.
// Usado apenas pelas Vercel Functions em /api/.
import { createClient } from "@supabase/supabase-js";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !key) {
  throw new Error("[api/_supabase] Variáveis SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY não definidas.");
}

export const supabaseAdmin = createClient(url, key, {
  auth: { persistSession: false },
});
