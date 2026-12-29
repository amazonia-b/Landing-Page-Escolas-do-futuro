"use client";
import { useEffect, useRef, useState } from "react";
import { Section, Heading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { INTERESTS, PARTNER_VALUES } from "@/content/data";
import { WHATSAPP_URL } from "@/lib/media";

type State = "idle" | "sending" | "ok" | "error";
const inp = "w-full rounded-2xl border border-forest/15 bg-white px-4 py-3.5 text-base text-ink outline-none transition placeholder:text-ink/35 focus:border-forest-3 focus:ring-4 focus:ring-leaf/30 aria-[invalid=true]:border-red-500";

export function Partner() {
  const [state, setState] = useState<State>("idle");
  const [msg, setMsg] = useState("");
  const [bad, setBad] = useState("");
  const started = useRef(0);
  useEffect(() => { started.current = Date.now(); }, []);
  const formRef = useRef<HTMLFormElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const fd = new FormData(e.currentTarget);
    setState("sending"); setMsg(""); setBad("");
    try {
      const r = await fetch("/api/lead", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"), company: fd.get("company"), email: fd.get("email"), phone: fd.get("phone") ?? "",
          interest: fd.get("interest"), consent: fd.get("consent") === "on", website: fd.get("website") ?? "", t: started.current,
        }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) { setState("error"); setMsg(j.error ?? "Não foi possível enviar agora."); setBad(j.field ?? ""); return; }
      setState("ok"); formRef.current?.reset();
    } catch { setState("error"); setMsg("Sem conexão. Verifique a internet e tente novamente."); }
  }

  return (
    <Section id="parceiro" tone="mint">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <Heading eyebrow="Oportunidade de parceria" title="Vamos transformar mais escolas em laboratórios vivos da sustentabilidade?" lead="Investir no Escolas do Futuro é fortalecer a educação, aproximar jovens de soluções ambientais e criar condições para que práticas sustentáveis permaneçam no cotidiano escolar." />
          <ul className="mt-10 grid gap-4">
            {PARTNER_VALUES.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.08}>
                <div className="flex gap-4 rounded-3xl bg-white p-5 shadow-card"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-forest text-leaf"><Icon name={v.icon} /></span><div><h3 className="font-bold text-forest">{v.title}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{v.text}</p></div></div>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal delay={0.1}>
          <form ref={formRef} onSubmit={onSubmit} noValidate={false} className="rounded-[2rem] bg-white p-7 shadow-soft sm:p-9" aria-describedby="form-status">
            <h3 className="font-display text-2xl font-bold text-forest">Quero ser parceiro</h3>
            <p className="mt-1 text-sm text-muted">Nossa equipe comercial retorna em breve.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-semibold text-forest">Nome *<input name="name" required minLength={2} maxLength={120} autoComplete="name" className={inp} aria-invalid={bad === "name"} /></label>
              <label className="grid gap-1.5 text-sm font-semibold text-forest">Empresa *<input name="company" required minLength={2} maxLength={160} autoComplete="organization" className={inp} aria-invalid={bad === "company"} /></label>
              <label className="grid gap-1.5 text-sm font-semibold text-forest">E-mail profissional *<input name="email" type="email" required maxLength={254} autoComplete="email" inputMode="email" className={inp} aria-invalid={bad === "email"} /></label>
              <label className="grid gap-1.5 text-sm font-semibold text-forest">Telefone <span className="font-normal text-muted">(opcional)</span><input name="phone" type="tel" maxLength={30} autoComplete="tel" inputMode="tel" className={inp} aria-invalid={bad === "phone"} /></label>
            </div>
            <label className="mt-4 grid gap-1.5 text-sm font-semibold text-forest">Interesse *
              <select name="interest" required defaultValue="" className={inp} aria-invalid={bad === "interest"}><option value="" disabled>Selecione…</option>{INTERESTS.map((i) => <option key={i}>{i}</option>)}</select>
            </label>
            {/* honeypot: invisível para pessoas */}
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><label>Não preencha<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
            <label className="mt-5 flex items-start gap-3 text-sm text-muted"><input name="consent" type="checkbox" required className="mt-1 h-5 w-5 shrink-0 accent-forest" />
              <span>Concordo com o uso dos meus dados para contato comercial, conforme a <a href="/privacidade" className="font-semibold text-forest underline">Política de Privacidade</a>.</span></label>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="submit" disabled={state === "sending"} className="inline-flex min-h-14 flex-[1_1_16rem] items-center justify-center gap-2 rounded-full border-2 border-forest bg-forest px-6 py-3 text-center text-sm font-bold text-white transition hover:bg-forest-3 disabled:opacity-60">
                {state === "sending" ? "Enviando…" : "Quero ser parceiro"} <Icon name="arrow" size={18} />
              </button>
              <button type="button" onClick={() => { const s = formRef.current?.elements.namedItem("interest") as HTMLSelectElement | null; if (s) s.value = "Solicitar apresentação institucional"; formRef.current?.requestSubmit(); }} className="inline-flex min-h-14 flex-[1_1_16rem] items-center justify-center rounded-full border-2 border-forest/20 px-6 py-3 text-center text-sm font-bold text-forest transition hover:bg-mint">Solicitar apresentação institucional</button>
            </div>
            <div id="form-status" role="status" aria-live="polite" className="mt-4 min-h-6 text-sm">
              {state === "ok" && <p className="flex items-center gap-2 rounded-2xl bg-mint px-4 py-3 font-semibold text-forest-2"><Icon name="check" size={18} />Recebemos seu contato. Obrigado!</p>}
              {state === "error" && <p className="rounded-2xl bg-red-50 px-4 py-3 font-semibold text-red-700">{msg}</p>}
            </div>
            {WHATSAPP_URL && <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-forest-3 hover:underline"><Icon name="whats" size={18} />Prefere falar pelo WhatsApp comercial?</a>}
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
