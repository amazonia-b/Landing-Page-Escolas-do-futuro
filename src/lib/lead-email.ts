import nodemailer from "nodemailer";

export interface LeadRecord {
  name: string; company: string; email: string; phone: string; interest: string;
  personal_email: boolean; consent_at: string; source: string;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const digits = (s: string) => s.replace(/\D/g, "");

/** Monta o e-mail de aviso comercial. Todo valor vindo do formulário é escapado (sem injeção de HTML). */
export function buildLeadEmail(l: LeadRecord, siteUrl: string) {
  const when = new Date(l.consent_at).toLocaleString("pt-BR", { timeZone: "America/Manaus", dateStyle: "long", timeStyle: "short" });
  const wa = digits(l.phone);
  const waHref = wa.length >= 10 ? `https://wa.me/${wa.length <= 11 ? "55" + wa : wa}` : "";
  const logo = /^https:\/\//.test(siteUrl) ? `${siteUrl}/brand/logo-branca.png` : "";
  const rows: [string, string][] = [
    ["Nome", esc(l.name)],
    ["Empresa", esc(l.company)],
    ["E-mail", `<a href="mailto:${esc(l.email)}" style="color:#1b4d36;font-weight:700;text-decoration:none">${esc(l.email)}</a>${l.personal_email ? ' <span style="background:#fff3d6;color:#8a5a00;border-radius:99px;padding:2px 8px;font-size:11px;font-weight:700">e-mail pessoal</span>' : ""}`],
    ["Telefone", l.phone ? esc(l.phone) : '<span style="color:#8a9a91">não informado</span>'],
    ["Interesse", `<span style="display:inline-block;background:#e8f4ea;color:#1b4d36;border-radius:99px;padding:4px 12px;font-weight:700">${esc(l.interest)}</span>`],
    ["Recebido em", esc(when)],
  ];
  const tr = rows.map(([k, v], i) => `<tr><td style="padding:14px 24px;width:130px;vertical-align:top;font:700 12px/1.4 Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#3f9a4b;border-top:${i ? "1px solid #e3ece5" : "0"}">${k}</td><td style="padding:14px 24px 14px 0;font:400 16px/1.5 Arial,sans-serif;color:#0d1f17;border-top:${i ? "1px solid #e3ece5" : "0"}">${v}</td></tr>`).join("");
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Novo contato — Escolas do Futuro</title></head>
<body style="margin:0;background:#f7f5ec;padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:24px;overflow:hidden;box-shadow:0 12px 40px -20px rgba(18,56,40,.4)">
  <tr><td style="background:#123828;padding:32px 24px;text-align:left">
    ${logo ? `<img src="${logo}" alt="Escolas do Futuro" width="72" style="display:block;border:0;margin-bottom:18px">` : `<p style="margin:0 0 14px;font:800 18px Arial,sans-serif;color:#5eba64">Escolas do Futuro</p>`}
    <p style="margin:0;font:700 12px Arial,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#5eba64">Novo contato comercial</p>
    <h1 style="margin:8px 0 0;font:800 26px/1.2 Arial,sans-serif;color:#ffffff">${esc(l.name)} quer conversar sobre parceria</h1>
    <p style="margin:8px 0 0;font:400 15px Arial,sans-serif;color:#b9d3c3">${esc(l.company)}</p>
  </td></tr>
  <tr><td style="height:6px;background:linear-gradient(90deg,#5eba64,#ffb224)"></td></tr>
  <tr><td style="padding:12px 0 8px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${tr}</table></td></tr>
  <tr><td style="padding:8px 24px 28px">
    <a href="mailto:${esc(l.email)}?subject=${encodeURIComponent("Escolas do Futuro — retorno ao seu contato")}" style="display:inline-block;background:#ffb224;color:#123828;font:800 15px Arial,sans-serif;text-decoration:none;border-radius:99px;padding:14px 26px;margin:0 8px 8px 0">Responder por e-mail</a>
    ${waHref ? `<a href="${waHref}" style="display:inline-block;background:#123828;color:#ffffff;font:800 15px Arial,sans-serif;text-decoration:none;border-radius:99px;padding:14px 26px;margin:0 0 8px">Chamar no WhatsApp</a>` : ""}
  </td></tr>
  <tr><td style="background:#f2f7f3;padding:18px 24px;font:400 12px/1.6 Arial,sans-serif;color:#5b6f64">Contato enviado pelo formulário da landing page Escolas do Futuro, com consentimento do titular (LGPD). Os dados também estão salvos no banco (tabela edf_leads). Origem: ${esc(l.source)}.</td></tr>
</table></td></tr></table></body></html>`;
  const text = `Novo contato — Escolas do Futuro\n\nNome: ${l.name}\nEmpresa: ${l.company}\nE-mail: ${l.email}${l.personal_email ? " (pessoal)" : ""}\nTelefone: ${l.phone || "não informado"}\nInteresse: ${l.interest}\nRecebido em: ${when}\n`;
  return { subject: `Novo contato — ${l.name} (${l.company})`.replace(/[\r\n]+/g, " ").slice(0, 160), html, text };
}

/** Envia por Resend (RESEND_API_KEY) ou SMTP (SMTP_HOST/PORT/USER/PASS). Retorna true se algum aceitou. */
export async function sendLeadEmail(l: LeadRecord): Promise<boolean> {
  const to = process.env.LEAD_NOTIFY_TO || "bellviga@amzb7.com";
  const from = process.env.LEAD_MAIL_FROM;
  if (!from) return false;
  const { subject, html, text } = buildLeadEmail(l, (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/+$/, ""));
  const recipients = to.split(",").map((s) => s.trim()).filter(Boolean);

  if (process.env.RESEND_API_KEY) {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST", signal: AbortSignal.timeout(10_000),
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: recipients, reply_to: l.email, subject, html, text }),
    });
    if (!r.ok) console.error("[lead] resend status", r.status);
    return r.ok;
  }
  if (process.env.SMTP_HOST) {
    const port = Number(process.env.SMTP_PORT || 587);
    const t = nodemailer.createTransport({ host: process.env.SMTP_HOST, port, secure: port === 465, auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined, connectionTimeout: 8_000, socketTimeout: 10_000 });
    await t.sendMail({ from, to: recipients, replyTo: l.email, subject, html, text });
    return true;
  }
  return false;
}
