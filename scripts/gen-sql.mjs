// Gera supabase/edf_setup.sql a partir de src/content/data.ts. Uso: node scripts/gen-sql.mjs
import ts from "typescript";
import { readFileSync, writeFileSync } from "node:fs";
const src = readFileSync("src/content/data.ts", "utf8");
const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
const m = { exports: {} }; new Function("module", "exports", "require", js)(m, m.exports, () => ({}));
const { METRICS } = m.exports;
const q = (s) => (s == null ? "null" : `'${String(s).replace(/'/g, "''")}'`);
const rows = [];
for (const [view, list] of Object.entries(METRICS)) list.forEach((x, i) => rows.push(`  (${q(view)}, ${q(x.id)}, ${q(x.label)}, ${x.value}, ${x.decimals ?? 0}, ${q(x.unit)}, ${q(x.note)}, ${q(x.group)}, ${q(x.updated)}, ${i + 1}, true)`));

const sql = `-- =====================================================================
-- Escolas do Futuro (LP) — setup do Supabase
-- Gerado por scripts/gen-sql.mjs. SEGURO PARA RODAR MAIS DE UMA VEZ.
--
-- Escopo: cria/altera SOMENTE objetos com prefixo "edf_" e o bucket "edf-media".
-- Não faz DROP, não altera tabelas, políticas ou buckets de outros projetos.
-- =====================================================================

begin;

-- 1) Leads do formulário de parceria ------------------------------------------
create table if not exists public.edf_leads (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  name          text not null check (char_length(name) between 2 and 120),
  company       text not null check (char_length(company) between 2 and 160),
  email         text not null check (char_length(email) <= 254),
  phone         text not null default '' check (char_length(phone) <= 30),
  interest      text not null check (char_length(interest) <= 80),
  personal_email boolean not null default false,
  source        text not null default 'lp-escolas-do-futuro',
  consent_at    timestamptz not null,
  user_agent    text
);
alter table public.edf_leads enable row level security;
-- Sem nenhuma policy para anon/authenticated: só a service role (rota /api/lead) grava e lê.
revoke all on public.edf_leads from anon, authenticated;
create index if not exists edf_leads_created_idx on public.edf_leads (created_at desc);

-- 2) Indicadores do dashboard (editáveis sem novo deploy) ----------------------
create table if not exists public.edf_indicators (
  id            bigint generated always as identity primary key,
  view          text not null check (view in ('acumulado','2026','eneva','novaera')),
  metric_id     text not null,
  label         text not null,
  value         numeric not null,
  decimals      smallint not null default 0 check (decimals between 0 and 3),
  unit          text,
  note          text,
  grp           text not null check (grp in ('educacao','instalacao','ambiental')),
  updated_label text not null,
  sort          int not null default 0,
  published     boolean not null default true,
  updated_at    timestamptz not null default now(),
  unique (view, metric_id),
  -- Regra do briefing: a edição Nova Era nunca exibe cards ambientais.
  constraint edf_indicators_novaera_sem_ambiental check (not (view = 'novaera' and grp = 'ambiental'))
);
alter table public.edf_indicators enable row level security;
revoke all on public.edf_indicators from anon, authenticated;
grant select on public.edf_indicators to anon, authenticated;
drop policy if exists "edf_indicators_leitura_publica" on public.edf_indicators;
create policy "edf_indicators_leitura_publica" on public.edf_indicators for select to anon, authenticated using (published);

insert into public.edf_indicators (view, metric_id, label, value, decimals, unit, note, grp, updated_label, sort, published) values
${rows.join(",\n")}
on conflict (view, metric_id) do nothing;

-- 3) Bucket público de mídia (fotos WebP e vídeos MP4 otimizados) ---------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('edf-media', 'edf-media', true, 52428800, array['image/webp','image/jpeg','image/png','video/mp4'])
on conflict (id) do nothing;
-- Leitura pública é dada pelo próprio bucket público. Escrita: apenas service role (script scripts/upload-media.mjs).

commit;

-- Verificação rápida (opcional):
--   select view, count(*) from public.edf_indicators group by 1 order by 1;
--   select id, public from storage.buckets where id = 'edf-media';
`;
writeFileSync("supabase/edf_setup.sql", sql);
console.log("ok", rows.length, "indicadores");
