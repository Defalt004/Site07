# CLAUDE.md — Torra Lenta (Site07)

@CONTINUIDADE.md
@../AGENTS.md

Responda em português do Brasil, com acentuação correta. Termos técnicos e nomes de código ficam no original.

## O que é

Site de portfólio fictício de uma torrefação de cafés especiais com loja e degustação em Belo Horizonte. Nome provisório e dados fictícios (preços, horários e endereço de bairro são exemplos). Conceito de animação: **a rolagem é a torra**. Quem desce a página vê o grão passar de cru a torra escura, com temperatura e tempo ilustrativos. Ação principal: agendar degustação pelo WhatsApp (link `wa.me`, sem servidor).

Decisões de design e o porquê: `docs/superpowers/specs/2026-11-29-site07-torra-lenta-design.md`. Estado e histórico: `CONTINUIDADE.md`.

## Stack e comandos

- Next 16.4.6 (Pages Router, JavaScript, CSS puro), React 19.3, `gsap` (ScrollTrigger), `lenis`. Exportação estática para `dist/`. Sem three.js.
- `npm run build` (usa `--webpack`), `npm start` (http://127.0.0.1:4180/), `npm test` (lógica pura em `tests/`, `node --test`).
- **Depois de cada build, reiniciar o servidor**: ele guarda a lista de arquivos em memória. No Windows, matar só o processo da porta: `Get-NetTCPConnection -LocalPort 4180 -State Listen | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force }`.
- Testes de navegador: `python -P tests-browser/test_site07.py` com o servidor no ar (desktop 1440, celular 390 com toque, movimento reduzido, sem JavaScript, formulário, fotos carregadas, console).
- Verificador da Taste Skill: `node "~/.claude/skills/design-taste-frontend/scripts/gate.mjs" dist/index.html --root dist`.

## Regras de código

- **CSS global só em `pages/_app.jsx`**.
- Textos e dados em `src/content.js` (`whatsappNumber` é placeholder; `siteUrl` é o endereço provisório). Itens de exemplo são marcados com "(exemplo)".
- Estado puro: `src/lib/roast.js` (`roastState`). Agendamento: `src/lib/booking.js`. Movimento: `src/lib/motion.js` (Lenis + ScrollTrigger; sem movimento reduzido não inicia nada e não liga `data-motion`).
- Animar só `transform`, `opacity`, `translate`, `rotate` e `scale`. Revelação usa `translate` (não `transform`), para não brigar com o hover.
- Toda animação fica sob `html[data-motion="on"]` (`src/styles/motion.css`). Sem JavaScript ou com `prefers-reduced-motion`, o conteúdo fica visível e estático.
- A seção da torra tem duas versões: lista estática (padrão) e trilha com palco fixo (só com movimento ligado).
- Imagens: `public/img/` e `public/share.jpg` vêm do pipeline da skill `carrossel-marketing` (Edicaoimagens, marca `torra-lenta`). Fotos de apoio com licença registrada em `public/img` e em `Edicaoimagens/clientes/torra-lenta/fotos/CREDITOS.md`.
- Fontes próprias (`public/fonts`, EB Garamond e Figtree, OFL). Cache imutável só em `/img`, `/fonts` e `/_next/static`: ao trocar um arquivo, mude o nome.

## Indexação e publicação

- Sem `noindex`: site de portfólio público. Decisão de indexação fica com Nicolas.
- Publicar (push na `main`, deploy automático da Vercel) **só quando Nicolas pedir**. Antes: Docker Desktop (não instalado nesta máquina; registrar o bloqueio), revisar `git status`, conferir o endereço público depois.
- `vercel.json` com CSP e cabeçalhos; `"framework": null`; Node `22.x`. Nunca voltar para `"framework": "nextjs"`.
