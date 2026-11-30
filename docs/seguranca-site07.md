# Segurança do Site07 (Torra Lenta) — registro de 2026-11-29

Procedimento: `SEGURANCA-WEB.md` (ProjetoSite) e leitura integral do guia de Mayk Brito (resumo fiel feito por subagente de leitura, 29/11/2026).

## O que se aplica (site estático, sem backend)
- **Segredos:** nenhuma chave, token ou senha no código, no `dist/` ou nos logs. Os trechos de `dist/_next/static/chunks/` que casaram com padrões de segredo são código do Next (tipos de input, parser de URL): falso positivo verificado.
- **Dados no bundle:** só conteúdo público (textos, links `wa.me`, números de exemplo). Nenhuma informação pessoal além de placeholders `.example`.
- **Source maps:** `productionBrowserSourceMaps: false`; `dist/` tem 0 arquivos `.map`.
- **Arquivos internos:** `.gitignore` cobre `.env*`, `*.map`, `*.key`, `*.pem`, `*.log`, `node_modules/`, `dist/`, `.next/`, `shots/`. Nada fora de `dist/` é publicado (`outputDirectory: dist`).
- **Dependências:** `npm audit --omit=dev`: 0 vulnerabilidades (29/11/2026). Versões fixadas (Next 16.4.6, React 19.3.0, gsap 3.15.1, lenis 1.3.27).
- **Cabeçalhos:** `vercel.json` com CSP (`default-src 'self'`, `script-src 'self' 'unsafe-inline'` aceito para a exportação estática, como no Site04), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `X-Frame-Options: DENY`, `Permissions-Policy` (câmera, microfone e localização bloqueados), `frame-ancestors 'none'`, `form-action 'none'`, `object-src 'none'`. Servidor local (`scripts/serve.mjs`) envia os mesmos cabeçalhos e a CSP com hashes.
- **Caminhos internos:** `/.git/HEAD`, `/vercel.json` e `/.env` dão 404 no servidor local. **Confirmar no endereço público depois da publicação** (`curl -I`).
- **Formulário:** não envia nada ao servidor. Valida no navegador e abre um link `wa.me` com `noopener,noreferrer`. `form-action 'none'` bloqueia a submissão nativa.
- **Links externos:** só `wa.me` (com `rel="noopener noreferrer"`) e `mailto:`.
- **Mídia:** fotos de apoio com licença registrada (`public/img`, créditos no rodapé); Commons não é servido a partir de domínio externo.

## O que não se aplica
Autenticação, sessão, cookies, CSRF, RLS, webhooks, preço no servidor, limite de requisições, upload, IA, sanitização de HTML rico, app móvel.

## Pendências de ambiente
- Publicação: confirmar cabeçalhos no endereço público e console sem violação de CSP.
- Docker Desktop indisponível: a prévia em contêiner antes de publicar está bloqueada (ver `CONTINUIDADE.md`).
- Substituir o número de WhatsApp placeholder por um número real antes de uso comercial.
