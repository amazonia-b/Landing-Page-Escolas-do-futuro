# Escolas do Futuro — Landing Page

Next.js 16 (App Router) + Tailwind 4 + Framer Motion. Conteúdo conforme o briefing de 17/12/2026.

## Rodar
```bash
npm install
cp .env.example .env.local   # preencha o que for usar
npm run dev                  # http://localhost:3000
npm run build && npm start
```

## Onde editar
| O quê | Arquivo |
|---|---|
| Textos, números, escolas, clipping, galeria | `src/content/data.ts` |
| Indicadores do dashboard sem novo deploy | tabela `edf_indicators` (Supabase) |
| Seções | `src/components/sections/*` |
| Formulário (servidor) | `src/app/api/lead/route.ts` |

## Mídia
Fotos/vídeos já otimizados estão em `public/media` (WebP 1920/720 px; reels 540 px; filme 720p, 11 MB).
Para servir pelo Supabase Storage: rode `supabase/edf_setup.sql`, depois
`SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... node scripts/upload-media.mjs` e defina `NEXT_PUBLIC_MEDIA_BASE_URL`.
Scripts de origem: `optimize-images.mjs`, `encode-videos.sh`, `process-brand.mjs`, `heic-to-jpg.mjs`, `build-map.mjs`, `gen-sql.mjs`.

## Segurança
CSP restritiva e demais cabeçalhos em `next.config.ts`; rota de lead com checagem de origem, validação (zod), honeypot, tempo mínimo, limite de taxa, limite de corpo e HMAC opcional no webhook. Segredos só no servidor.
Atenção: o limite de taxa é em memória (por instância). Em produção com tráfego, use Upstash/Vercel KV.

## Aviso de novo lead por e-mail

Cada lead é salvo em `edf_leads` e enviado em HTML para `LEAD_NOTIFY_TO` (padrão `bellviga@amzb7.com`, aceita vários separados por vírgula).
Configure **uma** opção: `RESEND_API_KEY` ou `SMTP_HOST/PORT/USER/PASS`, mais `LEAD_MAIL_FROM` (remetente de um domínio verificado).
O lead só é considerado entregue se o banco OU o e-mail aceitar; todo dado do formulário é escapado no HTML.

## Vídeos de depoimento
`scripts/encode-depoimentos.sh <pasta>` converte os originais para `public/media/depoimentos/` (720p). `upload-media.mjs` envia ao bucket `edf-media`.
