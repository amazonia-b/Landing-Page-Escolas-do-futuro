import { createHmac } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { leadSchema } from "@/lib/lead-schema";
import { sendLeadEmail } from "@/lib/lead-email";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY = 4_096;
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>(); // melhor esforço por instância; em produção use Upstash/Vercel KV

const FREE_MAIL = /@(gmail|hotmail|outlook|yahoo|live|icloud|bol|uol|msn)\./i;

function ip(req: NextRequest) {
  return (req.headers.get("x-forwarded-for")?.split(",")[0] ?? req.headers.get("x-real-ip") ?? "unknown").trim();
}
function limited(key: string) {
  const now = Date.now();
  const list = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now); hits.set(key, list);
  if (hits.size > 5_000) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  return list.length > MAX_PER_WINDOW;
}
function sameOrigin(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    const host = new URL(origin).host;
    const allowed = new Set([req.headers.get("host") ?? "", process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL).host : ""]);
    return allowed.has(host);
  } catch { return false; }
}
const json = (body: object, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return json({ ok: false, error: "Origem não permitida." }, 403);
  if (!(req.headers.get("content-type") ?? "").includes("application/json")) return json({ ok: false, error: "Formato inválido." }, 415);
  if (limited(ip(req))) return json({ ok: false, error: "Muitas tentativas. Tente novamente em alguns minutos." }, 429);

  const raw = await req.text();
  if (raw.length > MAX_BODY) return json({ ok: false, error: "Requisição muito grande." }, 413);
  let data: unknown;
  try { data = JSON.parse(raw); } catch { return json({ ok: false, error: "JSON inválido." }, 400); }

  const parsed = leadSchema.safeParse(data);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    // honeypot preenchido => responde "sucesso" sem processar
    if (first?.path[0] === "website") return json({ ok: true });
    return json({ ok: false, error: first?.message ?? "Dados inválidos.", field: String(first?.path[0] ?? "") }, 422);
  }
  const { t, website: _w, consent: _c, ...lead } = parsed.data; void _w; void _c;
  if (t && Date.now() - t < 2_500) return json({ ok: true }); // preenchido rápido demais: provável bot

  const record = { ...lead, personal_email: FREE_MAIL.test(lead.email), source: "lp-escolas-do-futuro", consent_at: new Date().toISOString(), user_agent: (req.headers.get("user-agent") ?? "").slice(0, 200) };
  let delivered = false;

  const sbUrl = process.env.NEXT_PUBLIC_SUPABASE_URL, sbKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (sbUrl && sbKey) {
    try {
      const r = await fetch(`${sbUrl.replace(/\/+$/, "")}/rest/v1/edf_leads`, {
        method: "POST", signal: AbortSignal.timeout(8_000),
        headers: { apikey: sbKey, Authorization: `Bearer ${sbKey}`, "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify(record),
      });
      delivered ||= r.ok;
      if (!r.ok) console.error("[lead] supabase status", r.status);
    } catch (e) { console.error("[lead] supabase error", (e as Error).name); }
  }

  const hook = process.env.LEAD_WEBHOOK_URL;
  if (hook && /^https:\/\//.test(hook)) {
    try {
      const body = JSON.stringify(record);
      const secret = process.env.LEAD_WEBHOOK_SECRET;
      const r = await fetch(hook, {
        method: "POST", signal: AbortSignal.timeout(8_000),
        headers: { "Content-Type": "application/json", ...(secret ? { "X-EDF-Signature": createHmac("sha256", secret).update(body).digest("hex") } : {}) },
        body,
      });
      delivered ||= r.ok;
      if (!r.ok) console.error("[lead] webhook status", r.status);
    } catch (e) { console.error("[lead] webhook error", (e as Error).name); }
  }

  try { delivered = (await sendLeadEmail(record)) || delivered; } catch (e) { console.error("[lead] email error", (e as Error).name); }

  if (!delivered && process.env.NODE_ENV !== "production" && !sbUrl && !hook && !process.env.LEAD_MAIL_FROM) { console.warn("[lead] sem destino configurado (modo dev): lead descartado"); return json({ ok: true }); }
  if (!delivered) return json({ ok: false, error: "Não foi possível enviar agora. Tente novamente em instantes." }, 503);
  return json({ ok: true });
}

export function GET() { return json({ ok: false }, 405); }
