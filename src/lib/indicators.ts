import { z } from "zod";
import { METRICS, type DashView, type Metric } from "@/content/data";

// Se a tabela edf_indicators estiver publicada no Supabase, ela sobrepõe os números do código.
// Qualquer falha (rede, schema, RLS) cai para o conteúdo estático — a LP nunca quebra por isso.
const row = z.object({
  view: z.enum(["acumulado", "2026", "eneva", "novaera"]),
  metric_id: z.string().max(40),
  label: z.string().max(160),
  value: z.number().finite(),
  decimals: z.number().int().min(0).max(3).nullable().optional(),
  unit: z.string().max(12).nullable().optional(),
  note: z.string().max(240).nullable().optional(),
  grp: z.enum(["educacao", "instalacao", "ambiental"]),
  updated_label: z.string().max(24),
  sort: z.number().int().optional(),
  published: z.boolean().optional(),
});

export async function loadMetrics(): Promise<Record<DashView, Metric[]>> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return METRICS;
  try {
    const r = await fetch(`${url.replace(/\/+$/, "")}/rest/v1/edf_indicators?select=*&published=eq.true&order=sort.asc`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` }, next: { revalidate: 300 }, signal: AbortSignal.timeout(5_000),
    });
    if (!r.ok) return METRICS;
    const rows = z.array(row).parse(await r.json());
    if (!rows.length) return METRICS;
    const out: Record<DashView, Metric[]> = { acumulado: [], "2026": [], eneva: [], novaera: [] };
    for (const x of rows) {
      if (x.view === "novaera" && x.grp === "ambiental") continue; // Nova Era: nunca mostrar cards ambientais
      out[x.view].push({ id: x.metric_id, label: x.label, value: x.value, decimals: x.decimals ?? 0, unit: x.unit ?? undefined, note: x.note ?? undefined, group: x.grp, tone: x.grp === "ambiental" ? "env" : "default", updated: x.updated_label });
    }
    return (Object.keys(out) as DashView[]).every((k) => out[k].length) ? out : METRICS;
  } catch { return METRICS; }
}
