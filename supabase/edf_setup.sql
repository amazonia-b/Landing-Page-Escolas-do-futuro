-- =====================================================================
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
  ('2026', 'part', 'Participações em oficinas', 2326, 0, null, '1.900 Eneva + 426 Nova Era. Não necessariamente pessoas únicas.', 'educacao', 'dez/2026', 1, true),
  ('2026', 'inst', 'Biodigestores instalados (Eneva)', 9, 0, null, '9 instalações em 9 escolas', 'instalacao', 'dez/2026', 2, true),
  ('2026', 'lanc', 'Escolas com lançamento realizado (Eneva)', 5, 0, null, null, 'instalacao', 'dez/2026', 3, true),
  ('2026', 'mun', 'Municípios no recorte educacional', 4, 0, null, 'Manaus, Rio Preto da Eva, Itapiranga e Silves', 'educacao', 'dez/2026', 4, true),
  ('2026', 'cap', 'Pessoas capacitadas para operação (Eneva)', 55, 0, null, null, 'educacao', 'dez/2026', 5, true),
  ('2026', 'res', 'Resíduos tratados (Eneva)', 98.5, 1, 'kg', null, 'ambiental', 'nov/2026', 6, true),
  ('2026', 'bio', 'Biofertilizante (Eneva)', 202, 0, 'L', null, 'ambiental', 'nov/2026', 7, true),
  ('2026', 'co2', 'CO₂ evitados (Eneva)', 49.3, 1, 'kg', null, 'ambiental', 'nov/2026', 8, true),
  ('acumulado', 'part', 'Participações em oficinas', 2326, 0, null, '1.900 Eneva + 426 Nova Era. Não necessariamente pessoas únicas.', 'educacao', 'dez/2026', 1, true),
  ('acumulado', 'inst', 'Biodigestores instalados (Eneva)', 9, 0, null, '9 instalações em 9 escolas', 'instalacao', 'dez/2026', 2, true),
  ('acumulado', 'lanc', 'Escolas com lançamento realizado (Eneva)', 5, 0, null, null, 'instalacao', 'dez/2026', 3, true),
  ('acumulado', 'mun', 'Municípios no recorte educacional', 4, 0, null, 'Manaus, Rio Preto da Eva, Itapiranga e Silves', 'educacao', 'dez/2026', 4, true),
  ('acumulado', 'cap', 'Pessoas capacitadas para operação (Eneva)', 55, 0, null, null, 'educacao', 'dez/2026', 5, true),
  ('acumulado', 'res', 'Resíduos tratados (Eneva)', 98.5, 1, 'kg', null, 'ambiental', 'nov/2026', 6, true),
  ('acumulado', 'bio', 'Biofertilizante (Eneva)', 202, 0, 'L', null, 'ambiental', 'nov/2026', 7, true),
  ('acumulado', 'co2', 'CO₂ evitados (Eneva)', 49.3, 1, 'kg', null, 'ambiental', 'nov/2026', 8, true),
  ('eneva', 'part', 'Participações em oficinas', 1900, 0, null, 'Não necessariamente pessoas únicas.', 'educacao', 'dez/2026', 1, true),
  ('eneva', 'inst', 'Biodigestores instalados', 9, 0, null, '9 instalações em 9 escolas em 2026', 'instalacao', 'dez/2026', 2, true),
  ('eneva', 'lanc', 'Escolas com lançamento realizado', 5, 0, null, null, 'instalacao', 'dez/2026', 3, true),
  ('eneva', 'mun', 'Municípios no recorte educacional', 4, 0, null, null, 'educacao', 'dez/2026', 4, true),
  ('eneva', 'cap', 'Pessoas capacitadas para operação', 55, 0, null, null, 'educacao', 'dez/2026', 5, true),
  ('eneva', 'res', 'Resíduos tratados', 98.5, 1, 'kg', null, 'ambiental', 'nov/2026', 6, true),
  ('eneva', 'bio', 'Biofertilizante', 202, 0, 'L', null, 'ambiental', 'nov/2026', 7, true),
  ('eneva', 'co2', 'CO₂ evitados', 49.3, 1, 'kg', null, 'ambiental', 'nov/2026', 8, true),
  ('novaera', 'part', 'Participações em oficinas', 426, 0, null, 'Não necessariamente pessoas únicas.', 'educacao', 'dez/2026', 1, true),
  ('novaera', 'esc', 'Escola atendida', 1, 0, null, null, 'educacao', 'dez/2026', 2, true),
  ('novaera', 'mun', 'Município', 1, 0, null, 'Manaus', 'educacao', 'dez/2026', 3, true)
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
