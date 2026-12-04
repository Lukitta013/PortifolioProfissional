# Portfólio Profissional · Lucas Inácio de Carvalho

Portfólio estático e bilíngue (PT-BR / EN) com linha do tempo de projetos, construído com **Next.js (App Router, export estático)**, **Tailwind CSS v4** e **shadcn/ui**, pronto para deploy na **Cloudflare Pages**.

Os 7 projetos da linha do tempo têm capturas reais em `public/images/projects/<slug>/` (WebP 1440x900, proporção 16:10).

## Stack

| Camada | Tecnologia |
| --- | --- |
| Framework | Next.js 16 (App Router), `output: "export"` (SSG puro), TypeScript estrito |
| UI | Tailwind CSS v4, shadcn/ui (Radix UI), Embla Carousel, Lucide, Sonner |
| Tema | `next-themes` (segue o sistema, alternância manual, sem flash) |
| Fontes | Inter (texto) + JetBrains Mono (badges, datas, metadados) via `next/font` (self-hosted) |
| Qualidade | Biome (lint + format), CI no GitHub Actions, Dependabot |
| Backend | Cloudflare Pages Function `functions/api/contact.ts` (Zod + Turnstile + Resend + rate limit) |

## Estrutura

```
app/
  (pt)/            layout + página em português (rota /)
  (en)/en/         layout + página em inglês (rota /en/)
  sitemap.ts       sitemap.xml estático com hreflang
  robots.ts        robots.txt
components/        seções do site + ui/ (componentes shadcn/ui no próprio código)
content/           dados tipados: perfil, projetos, dicionário PT/EN
functions/api/     Cloudflare Pages Functions (formulário de contato)
lib/               utilitários, schema Zod compartilhado, metadados/SEO
public/
  _headers         cabeçalhos HTTP de segurança (Cloudflare Pages)
  docs/            Curriculo_Lucas_Inacio_PT.pdf, Resume_Lucas_Inacio_EN.pdf
  images/          profile/perfil.webp e projects/<slug>/
scripts/           geração da imagem Open Graph (public/og.png)
styles/            globals.css com tokens de tema (claro/escuro)
```

Os textos ficam em objetos TypeScript tipados (`content/`), o que facilita uma futura migração para um Headless CMS (Sanity, Keystatic).

## Desenvolvimento

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint       # Biome
npm run typecheck  # site + Pages Functions
npm run build      # gera out/
npm run preview    # serve out/ com Functions e _headers (wrangler pages dev)
npm run og         # regenera public/og.png
```

## Capturas dos projetos

As telas foram geradas com Playwright (headless) rodando cada projeto localmente, fora deste repositório. Nenhum código dos projetos é versionado aqui.

| Projeto | Como foi capturado | Prints |
| --- | --- | --- |
| Sistema de Controle de Estoque (C#) | Windows Forms não roda em Linux: diagramas de telas e do modelo de dados gerados a partir do código e do script SQL | 2 |
| Buffast | Rodou com PHP + MariaDB e dados de exemplo; CDNs servidos localmente | 5 |
| Comércio Exterior Paulista (KayTrack) | Rodou com Flask + MariaDB usando o dump real do repositório | 4 |
| NeweLog | Rodou completo (API Node/TypeORM + React) com MariaDB e dados de exemplo | 4 |
| Apontamento de Horas | Front-end React com Keycloak e API simulados (dados fictícios) | 4 |
| Pulso Urbano | Front-end React com o modo mock do próprio projeto | 5 |
| Ordena | App rodando no navegador em viewport mobile (390x844) | 2 |

Para trocar uma captura, substitua o arquivo `.webp` e ajuste a legenda em `content/projects.ts`.

## Segurança

- **Sem servidor nem banco expostos:** as páginas são HTML pré-renderizado servido pela CDN.
- **Formulário de contato** (`functions/api/contact.ts`):
  - validação com o **mesmo schema Zod** no cliente e na função;
  - **Cloudflare Turnstile** (anti-bot invisível) verificado no servidor;
  - **rate limit** por IP (5 envios / 10 min) via binding KV `RATE_LIMIT_KV`, além de honeypot, checagem de `Origin`, `Content-Type` e tamanho;
  - envio pela API do **Resend**; nenhuma chave chega ao navegador; HTML do e-mail escapado.
- **Cabeçalhos HTTP** em `public/_headers`: CSP restritiva com `frame-ancestors 'none'`, HSTS, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` e COOP.
  - A CSP usa `'unsafe-inline'` em `script-src` porque o export estático do Next.js injeta scripts inline de hidratação e não permite nonce sem servidor. Não há conteúdo de terceiros nem entrada de usuário renderizada na página.
- **Privacidade:** telefone e bairro não aparecem no HTML; a localização pública é só "São José dos Campos, SP".
- **Dependabot** semanal para npm e GitHub Actions. `.env` nunca é versionado (veja `.env.example`).

## Deploy na Cloudflare Pages

1. Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git** e escolha este repositório.
2. Build: framework **Next.js (Static HTML Export)**, comando `npm run build`, saída `out`. Variável `NODE_VERSION=22`.
3. Em **Settings → Variables and Secrets**, configure:

| Variável | Tipo | Uso |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | texto | URL final (canonical, OG, sitemap) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | texto | site key do Turnstile (pública) |
| `TURNSTILE_SECRET_KEY` | **secret** | validação do Turnstile na função |
| `RESEND_API_KEY` | **secret** | envio de e-mail |
| `CONTACT_TO_EMAIL` | texto | destinatário (padrão: lucasinacio8000@gmail.com) |
| `CONTACT_FROM_EMAIL` | texto | remetente de domínio verificado no Resend |
| `ALLOWED_ORIGIN` | texto | origem permitida no POST (ex.: `https://seu-dominio`) |

4. Em **Settings → Bindings**, crie um namespace KV e vincule como `RATE_LIMIT_KV`.
5. No Turnstile, crie um widget para o domínio do site e copie site key e secret.
6. Opcional: uma regra de **Rate Limiting do WAF** para `/api/contact` reforça o limite do KV.

## Direitos

Fotos, currículo e textos pessoais pertencem a Lucas Inácio de Carvalho.
