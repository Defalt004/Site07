# CONTINUIDADE — Torra Lenta (Site07)

## Estado atual (2026-11-29)

**Publicado na Vercel:** https://site07-torra-lenta.vercel.app (projeto `site07-torra-lenta`, time Nicolas, ligado a `Defalt004/Site07`, branch `master`). Commit publicado: `7e22ba4`. Testes de lógica (13) e de navegador contra a URL pública passando.

**Aprovado pelo Nicolas em 2026-11-29** ("o site está aprovado"). Gate da Taste Skill **fechado com a palavra dele** (`gate.mjs --done`, status `done`): o gate não rodou nessa fechada e 74 achados seguem abertos, aceitos por ele (lista abaixo).

Pendências antes de dar o site por finalizado: número de WhatsApp (placeholder `5500000000000`), domínio definitivo (o atual é o provisório da Vercel) e Docker Desktop (não instalado nesta máquina; a prévia em contêiner não foi refeita).

## Decisões do Nicolas sobre o gate da Taste Skill

- **`scroll-reveal` (20):** mantido. As seções descem com transição; é o padrão de "transições de descida" do Nicolas (mesma decisão do Alcavo).
- **Palco fixo da torra e rolagem controlada (`pinned`, `effect-kind`, `empty-area`, `sparse`, `moment-none`):** mantidos. É o conceito do site ("a rolagem é a torra").
- **Estrutura de grade e altura das seções (`container-edges`, `section-height`, `one-section`, `split-pair` etc.):** mantida como está no site aprovado.
- **Achados abertos aceitos:** `button-styles`, `cta`, `copy-headings`, `copy-headline`, `copy-buttons`, `copy-actions`, `copy-length`, `hero-fold` (390 px), `hero-enter`, `motion-layer`, `photo-weight` (srcset), `tap-size` (4), `nav`, `nav-family`, `skip-link`, `heading-scale`, `photo-credit` (confirmar que as fotos da biblioteca são de exemplo), `pricing-tiers`, `neighbour-ground`, `off-grid`, `section-gaps`, `section-tile`, `screen-short`, `screen-height`, `row-lines`, `edge-left`, `split-align`, `one-screen`, `no-visual`, `text-only`, `card-visual`. Podem virar correção se o Nicolas pedir.

## Decisões de Nicolas delegadas a mim

Nicolas pediu para eu escolher nicho e tudo do site, a partir dos gostos dele. Escolhas minhas, para corrigir se quiser:

- **Nicho:** torrefação de cafés especiais com loja e degustação, em BH (nicho ainda não existe no portfólio).
- **Conceito de animação:** a rolagem é a torra (cru → torra escura, com temperatura e tempo ilustrativos).
- **Nome:** Torra Lenta (busca em 29/11/2026 sem marca com esse nome; ver `names.json`).
- **Tipo pela Taste Skill:** lugar (`place`). Sem shader nem cena 3D.
- **Stack:** igual ao Confete e ao Site04, sem three.js.
- **Visual:** caminho B da skill `carrossel-marketing` (visual único do projeto, sem três direções de teste). Paleta de torra, EB Garamond e Figtree.
- **Fotos:** três de apoio do Wikimedia Commons (CC BY-SA 4.0, CC BY-SA 3.0, CC BY 2.0; nenhuma NC). Créditos no rodapé.
- **Dados:** preços, horários, endereço de bairro e a frase de "torra semanal" são exemplos, marcados como tal.

## Arquivos principais

- `src/content.js` (todos os textos e dados), `src/Torra.jsx` (seções), `src/components/` (Header, Roast, Booking, Faq).
- `src/lib/roast.js`, `src/lib/booking.js`, `src/lib/motion.js`.
- `src/styles/` (`fonts.css`, `base.css`, `sections.css`, `motion.css`), `pages/` (`_app.jsx`, `_document.jsx`, `index.jsx`).
- `public/` (`img/`, `share.jpg` 1200×630, `fonts/`, `favicon.svg`, `robots.txt`, `sitemap.xml`).
- `vercel.json` (CSP e cabeçalhos), `scripts/serve.mjs` (servidor local com CSP, porta 4180).
- `docs/superpowers/specs/2026-11-29-site07-torra-lenta-design.md` (documento de design), `docs/seguranca-site07.md` (procedimento de segurança).
- `names.json` (busca do nome da marca), `tests/` (13 testes de lógica), `tests-browser/test_site07.py`.

## Referências consultadas

- Skill `design-taste-frontend` (SKILL.md, `references/plan-by-kind.md`), skill `carrossel-marketing` (SKILL.md), skill `superpowers:brainstorming`.
- Guia de Mayk Brito (leitura integral, feita por subagente de leitura em 29/11/2026), `SEGURANCA-WEB.md`.
- Vault: `Regras do vault`, `Mapa`, `Sites - Como o Site04 foi feito...`, `Sites - Stacks e armadilhas`, `Sites - Checklist de publicação`, `Sites - Segurança web`, `Sites - Direção de design e movimento`, `Artcraft - PhotoCraft e FigCraft`.
- Fontes: Google Fonts (EB Garamond e Figtree, OFL 1.1), Wikimedia Commons (licenças nas fotos).

## Testes e resultados (29/11/2026)

- `node --test tests/`: **13 de 13** passam (estado da torra, agendamento e link wa.me).
- `npm run build`: compila e exporta (`/` e `/404`), 1,5 MB em `dist/`.
- `python -P tests-browser/test_site07.py`: **todos passam** (desktop 1440 com a torra mudando de etapa ao rolar; fotos carregadas; celular 390 com toque, formulário que abre o WhatsApp; movimento reduzido; sem JavaScript; console sem erros de página).
- Capturas em `shots/` (ignorado pelo Git): hero, torra (desktop e celular), formulário, movimento reduzido.
- `npm audit --omit=dev`: **0 vulnerabilidades**.
- Varredura do `dist/`: **0 arquivos `.map`**; os dois trechos que casaram com padrões de segredo são código do Next (tipos de input e parser de URL), falso positivo verificado.
- Cabeçalhos no servidor local: `nosniff`, `Referrer-Policy`, `X-Frame-Options: DENY`, `Permissions-Policy`, CSP. Caminhos internos (`/.git/HEAD`, `/vercel.json`, `/.env`) dão 404.
- **Gate da Taste Skill**: rodadas 1, 2 e 3 (limite). 83 → 78 → 74 itens. Corrigidos: contraste do texto secundário (4A3B32), foco visível, preço no primeiro tela, títulos com substantivo, ação nos cards, hero com altura de tela, `data-enter` no hero. Abertos, e por que:
  - `scroll-reveal` (20): a Taste proíbe elementos que aparecem ao rolar; o padrão do Nicolas pede "transições de descida" (no Alcavo, aceito por waiver dele). **Decisão do Nicolas**: manter (waiver) ou remover.
  - `pinned`, `effect-kind`, `empty-area`, `sparse`, `moment-none` (palco fixo da torra e rolagem controlada): é o conceito do site. Conflita com a regra de lugar ("sem movimento de rolagem em lugar"). **Decisão do Nicolas**, como foi feito no Site04.
  - Estrutura de grade (`container-edges`, `edge-left`, `split-pair`, `row-lines`, `section-height`, `screen-short`, `one-section`, `section-air`, `section-gaps`): o gate espera a grade do kit (`assets/layout`) e seções de uma ou duas telas exatas. Não foi reescrito nesta sessão. **Decisão**: adotar o kit ou aceitar.
  - `no-visual`, `text-only`, `card-visual`: seções só de texto (cafés, degustação, agendamento, dúvidas). Faltam fotos reais.
  - `hero-enter`, `motion-layer`: o gate pede a linha `html.m-enter` e o `motion.css` do kit. Aqui a entrada depende de `data-motion`, aplicado por JavaScript, e o movimento é `src/styles/motion.css`.
  - `hero-fold` (390 px): hero com 895 px no celular, acima da tela de 844 px.
  - `button-styles`: inclui o link da marca como se fosse botão.

## Pendências

- [ ] **Decisão do Nicolas** sobre o `scroll-reveal` e o palco fixo da torra (ver gate acima).
- [ ] Decidir se a estrutura de grade segue o kit da Taste Skill (reescrita) ou se aceitamos os FAILs de estrutura com waiver.
- [x] Docker Desktop: prévia feita em 2026-11-29 (ver entrada abaixo).
- [ ] Substituir o número de WhatsApp (`whatsappNumber`, placeholder `5500000000000`) e o e-mail (`.example`).
- [ ] Endereço provisório `https://site07-torra-lenta.vercel.app` (`siteUrl`, `robots.txt`, `sitemap.xml`): confirmar o domínio antes de publicar.
- [ ] Fotos reais da torrefação (as três de apoio são do Wikimedia Commons, com créditos).
- [ ] Node: o projeto pede 22.x e a máquina tem Node 26 (aviso `EBADENGINE` no `npm install`). Build e testes rodaram em 26.
- [ ] Indexação: o site está sem `noindex`. Confirmar com Nicolas antes de publicar.

## Próximo passo

**Decisões sobre os três conflitos com a Taste Skill (registradas em 2026-11-30, a pedido do Nicolas, que pediu para decidir antes de construir):**

1. **`scroll-reveal` (20 achados): manter** como transição de descida (waiver, mesma decisão do Alcavo e do padrão de movimento do Nicolas). Continua valendo só com `html[data-motion="on"]`; sem movimento, o conteúdo fica visível e estático.
2. **Palco fixo da torra e rolagem controlada (`pinned`, `effect-kind`, `empty-area`, `sparse`, `moment-none`): manter** como conceito do site ("a rolagem é a torra"). Waiver registrado; a versão de lista estática segue como padrão sem movimento.
3. **Estrutura de grade e altura das seções (`container-edges`, `section-height`, `one-section`, `split-pair`, `edge-left` etc.): não adotar o kit `assets/layout` da Taste Skill**; manter a estrutura aprovada e aceitar esses FAILs como waiver. Reescrever a grade agora mudaria um site já aprovado e publicado.

Os demais achados abertos (copy, contraste, toque, `hero-fold` em 390 px, `photo-weight`, `skip-link`, nav, `button-styles`, `heading-scale`) são de implementação e entram na correção, exceto os que conflitam com as três decisões acima.

Depois das correções: rodar testes (`node --test tests/`, `python -P tests-browser/test_site07.py`), Docker Desktop (se disponível), revisão final, e só então publicação, se o Nicolas pedir.

---

## Entrada 2026-11-29 — criação do Site07

- **Objetivo:** site de teste 07 seguindo as regras e o conhecimento dos sites anteriores, com nicho e conceito escolhidos por mim.
- **Decisões e motivos:** nicho de torrefação (BH, sem equivalente no portfólio); conceito "a rolagem é a torra" (animação ligada ao negócio, padrão do Site04); lugar pela Taste Skill (fotos e cor chapada, sem shader); stack do Confete/Site04 sem three.js; visual único da skill de imagens (caminho B) porque o Nicolas delegou as escolhas.
- **Imagens (skill `carrossel-marketing`):** marca gerada com `nova_marca.py --direto`, paleta de torra ajustada à mão (`brand.json`, registro de unicidade atualizado). Fotos baixadas do Commons com licença verificada, melhoradas por Real-ESRGAN + PhotoCraft. Imagem de compartilhamento 1200×630 gerada pelo `lote.py` (QA sem falhas).
- **Arquivos alterados:** pasta `Site07/` inteira (nova). Em `Edicaoimagens/`: `clientes/torra-lenta/` (marca, fotos, briefing, projeto `share-site07`), `clientes/_registro.json` (entrada `torra-lenta`). Em `ProjetoSite/`: nada além desta pasta, até o fim desta entrada.
- **Erros meus corrigidos:** rodei `nova_marca.py --help` e ele criou a marca de teste "help" (removida); o lote gravou em pasta com espaço "torra lenta" (removida, corrigido o slug); o produto sem motivo `foto` não desenhou a foto (corrigido); `taskkill /IM node.exe` derrubou todos os processos Node da máquina ao reiniciar o servidor (troquei por matar só a porta 4180).
- **Testes:** 13 de lógica, 21 de navegador, `npm audit` limpo, 0 mapas, cabeçalhos conferidos, gate Taste OPEN 74 (três rodadas).
- **Pendências:** as da seção acima.


---

## Entrada 2026-11-29 (tarde) — vitrine, fichas dos cafés e prévia Docker

- **Vitrine dos cafés** na home (`src/components/Vitrine.jsx`): três cards com foto, processo, torra, notas e preço; setas anterior/próximo e contador; sem troca automática; cada card leva à ficha.
- **Fichas** em `pages/cafes/[slug].jsx` (rotas estáticas `/cafes/canastra/`, `/cafes/sul-de-minas/`, `/cafes/cerrado/`): foto quadrada, ficha (processo, torra, embalagem, indicado para, preço de exemplo), botão de WhatsApp com o café, volta à vitrine. Metadados e `og:image` por café.
- **Trailing slash** ligado em `next.config.mjs`; sitemap com as três fichas.
- **Fotos:** três fotos de grãos com licença verificada (domínio público e CC BY 4.0), passadas pelo acabamento da skill `carrossel-marketing` (Real-ESRGAN + PhotoCraft) e cortadas em 1200×1200. Créditos em `Edicaoimagens/clientes/torra-lenta/fotos/CREDITOS.md`. Não usei embalagem de marca real.
- **Prévia Docker:** `Dockerfile` em dois estágios (Node 22 compila, nginx 1.27 serve o `dist/`), com `docker/nginx.conf` replicando cabeçalhos e CSP do `vercel.json`. Imagem `torra-lenta-site07:previa`, contêiner na porta 8088.
  - Rotas: `/cafes/canastra/` 200; `/cafes/canastra` 301; 404 próprio.
  - Cabeçalhos: CSP, `nosniff`, `Referrer-Policy`, `X-Frame-Options: DENY`, `Permissions-Policy` presentes.
  - `/.git/HEAD` e `/vercel.json` dão 404; zero `.map`; zero arquivos ocultos.
- **Testes contra a prévia (`SITE_URL=http://127.0.0.1:8088`):** `test_site07.py` 21/21 e `test_vitrine.py` 19/19, incluindo desktop 1440, celular 390 com toque, movimento reduzido, sem JavaScript e console sem erros.
- **Correções nesta entrada:** trilho da vitrine não levava o segundo café ao início (recuo à direita no trilho); cabeçalho das fichas com logo apontando para `#inicio` (agora `/`); texto "a torra é feita na semana do pedido" marcado como exemplo.
- **Não publicado.** Falta sua ordem para o push (que já publica pela Vercel) e a decisão sobre os três conflitos da Taste Skill.

---

## Entrada 2026-11-30 — decisões sobre a Taste Skill e correções

- **Decisões (pedidas ao Claude, aprovadas pelo Nicolas em 2026-11-30):** `scroll-reveal`, palco fixo da torra e estrutura de grade mantidos como waiver. Detalhes na seção "Próximo passo".
- **Gate nova rodada (antes das correções):** 71 FAIL. Os de estrutura e movimento caem nas três decisões. Os de implementação corrigidos aqui:
  - `hero-fold` (390 px): figura do hero de 170 px para 120 px no celular, e espaço entre texto e figura de 40 px para 24 px.
  - `cta` (seção de dúvidas): botão "Tirar dúvida no WhatsApp" no fim da seção (`src/components/Faq.jsx`, classe `.duvidas-acao`).
  - `scroll-snap` da vitrine: removido (`src/styles/products.css`), sem snap nos cards.
- **Testes após as correções:** `node --test tests/` 13/13; `npm run build` ok; servidor reiniciado na porta 4180; `python -P tests-browser/test_site07.py` com todos os testes passando (desktop 1440, celular 390, movimento reduzido, sem JS).
- **Não corrigido por decisão:** achados de scroll-reveal, palco fixo, grade e altura de seções (waiver do Nicolas). `button-styles` com a marca contada como botão, `motion-layer` (o kit espera `assets/motion/motion.css`, mas o motion do site está em `src/styles/motion.css` importado pelo `_app`) e `hero-enter` (kit): avaliados como convenção do kit, não como erro de usuário.
- **Segunda leva ("resolva isso tudo", 2026-11-30):**
  - `.wrap` com margem por fora e sem padding: a caixa do container é a linha do conteúdo (120 a 1320 px no desktop).
  - Colunas lado a lado (hero, torrador, loja, agendamento, dúvidas, palco da torra) com `1fr 1fr`, `column-gap: 24px` e `align-items: start`; respiro com `padding-right` na coluna de texto.
  - Ícones Lucide (ISC) inline em `src/components/Icone.jsx` (créditos em `public/icons/icons-credits.json`): passos da degustação, fatos do agendamento (`agendamento.fatos`), chamada das dúvidas.
  - Dúvidas: coluna esquerda com título, foto (`/img/cafes/sul-de-minas.jpg`, já tratada e creditada), chamada e botão de WhatsApp.
  - Símbolo da marca virou SVG de grão (não conta mais como botão); faixa de preço do hero com traço caramelo em vez da bolinha.
  - Waivers em `.taste-skill/waivers.json` (motion-layer, hero-enter, row-lines da vitrine, effect-kind; o de cut-text não casou).
- **Gate:** 71 → 69 → **51 FAIL** (3 rodadas, encerrado como `open`). Restantes: scroll-reveal 17, altura e grade de seções (section-height, section-tile, one-section, screen-short, section-air, section-gaps, neighbour-ground, sparse, empty-area) por decisão; pinned e moment-none (conceito); no-visual na torra, degustação e agendamento (o gate não conta ícone pequeno como visual); container-edges (link "pular" fora do header, hero sem `.hero-text`, torra com duas camadas, títulos na coluna direita); split-pair do torrador (foto à esquerda); off-grid da chamada das dúvidas; vitrine no carrossel (row-lines e cut-text).
- **Testes:** build ok; 13/13 lógica; `test_site07.py` e `test_vitrine.py` todos passando; capturas 1440 e 390 conferidas.
- **Terceira leva ("pode fazer tudo", 2026-11-30):** torrador com texto à esquerda e foto à direita; fotos novas na degustação (`public/img/degustacao-prova.jpg`, Visitor7, CC BY-SA 3.0, recorte só das tigelas, sem o saco da marca Water Avenue) e no agendamento (`public/img/agendar-barista.jpg`, Shixart1985, CC BY 2.0, recorte sem o logo do avental), pela skill `carrossel-marketing` (Real-ESRGAN na degustação, nitidez no PhotoCraft); créditos no rodapé e em `Edicaoimagens/clientes/torra-lenta/fotos/CREDITOS.md`. Waiver do `hero-enter` corrigido (o motivo antigo citava a CSP, mas ela permite `'unsafe-inline'`).
- **Docker Desktop (29.9.3) disponível:** imagem `torra-lenta-site07:previa` na porta 8088; rotas, cabeçalhos, `/.git/HEAD` e `/vercel.json` 404, `test_site07.py` e `test_vitrine.py` passando. Contêiner removido depois.
- **Publicado em 2026-11-30:** commit `e691250` na `master` (push sem force), deploy da Vercel no ar em ~45 s. Conferido em https://site07-torra-lenta.vercel.app: rotas 200, CSP e cabeçalhos, `og:*` com URL absoluta, robots e sitemap; `test_site07.py` e `test_vitrine.py` passando contra a URL pública.
- **Autoria do commit:** o Git desta máquina não tem identidade global; usei `-c user.name/user.email` com a mesma autoria dos commits anteriores do repositório.
- `AGENTS.md` (de outra sessão) segue fora do Git, sem commit.
