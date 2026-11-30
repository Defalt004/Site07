# Site07 · Torra Lenta: documento de design

Data: 2026-11-29. Pedido de Nicolas: criar o site de teste 07 seguindo as regras e o conhecimento dos outros sites, com nicho e tudo escolhidos por mim, a partir dos gostos dele. Escolhas marcadas como **decisão minha** podem ser corrigidas por Nicolas.

## Intenção e porquê
Portfólio fictício para mostrar a Nicolas (e a clientes reais, depois) um site de **lugar** (torrefação com loja e degustação), com uma animação ligada ao negócio: **a rolagem é a torra**. Quem desce a página vê o grão passar de cru a torra escura, com temperatura e tempo, como a torra acontece de verdade. Continua o padrão do Site04: animação com conceito, rolagem fluida, versão estática e movimento reduzido.

## Escolhas (decisão minha)
- **Nicho:** torrefação de cafés especiais com loja e balcão de degustação, em Belo Horizonte (Nicolas prospecta BH; Minas é terra de café; nicho ainda não existe no portfólio: Alcavo, Véspera, Confete, Site04, Site00).
- **Nome:** Torra Lenta. Busca na web em 29/11/2026 sem marca com esse nome encontrada; registrado em `names.json`.
- **Tipo pela Taste Skill:** lugar (`place`), porque as pessoas vão até a loja. Sem shader, cena 3D nem efeito de tecnologia. Fotos, cor chapada, tipografia e um momento marcante de rolagem.
- **Stack:** igual ao Confete e ao Site04: Next 16 Pages Router, JavaScript, CSS puro, exportação estática para `dist/`, Lenis e GSAP (ScrollTrigger). Sem three.js.
- **Marca e imagens:** visual único do projeto (caminho B da skill `carrossel-marketing`), gerado em `Edicaoimagens/clientes/torra-lenta/`. Paleta de torra: tinta `#2B1B14`, creme `#F4EBDD`, caramelo `#B9692E`, linho `#E8D9C3`.
- **Tipografia:** EB Garamond (títulos) e Figtree (texto), próprias em `public/fonts`, OFL.
- **Fotos:** três de apoio do Wikimedia Commons (CC BY-SA 4.0, CC BY-SA 3.0, CC BY 2.0; nenhuma NC), com créditos em `public/` e no rodapé. Substituir por fotos da torrefação real antes de uso comercial.
- **Dados:** preços, horários e endereço de bairro são **ilustrativos** e marcados como tal (`data-assumed` no conteúdo). Telefone e e-mail em `.example`.

## Objetivos
1. Uma página de uma tela por seção, lida em celular (390 px) e computador (1440 px).
2. Ação principal: **agendar uma degustação pelo WhatsApp** (link `wa.me`, sem servidor).
3. Momento marcante: "Da torra à xícara", rolagem controla a torra (cinco estágios, temperatura e tempo).
4. Movimento reduzido: tudo estático e visível; sem JavaScript, o conteúdo continua visível.

## Não objetivos
- Carrinho, pagamento ou loja online.
- Backend, login ou banco de dados.
- Fotos reais da torrefação (fica como pendência).

## Antimetas
- Animação que atrasa a leitura ou esconde conteúdo sem JavaScript.
- Efeitos de tecnologia (shaders, cena 3D) num café.
- Números, avaliações ou clientes inventados sem marcação de exemplo.

## Restrições
- Só `transform`, `opacity`, `translate`, `rotate` e `scale` animados.
- CSS global só em `pages/_app.jsx`.
- CSP em `vercel.json` (sem `frame-ancestors` por meta); `unsafe-inline` aceito para a exportação estática (mesmo risco do Site04).
- Sem `noindex`: site de portfólio público; decisão de indexação fica para Nicolas.

## Abordagens consideradas
1. **Rolagem da torra com seção fixa (escolhida):** progresso por ScrollTrigger, estado puro (`src/lib/roast.js`), testável sem navegador. Combina com o padrão do Site04.
2. Vídeo de torra controlado pela rolagem: pesado, depende de um vídeo que não temos.
3. Animação só de entrada (sem rolagem): mais simples, mas não usa o conceito do negócio.

## Parte do como
- Seções: cabeçalho fixo, hero, torra (momento), cafés (três lotes), degustação (como acontece), torrador (foto), loja (horário, endereço de bairro, WhatsApp), agendamento (formulário que monta a mensagem), dúvidas (accordion), rodapé com créditos.
- Estado da torra: `roastState(progresso)` devolve estágio, temperatura e texto. A seção fixa só entrega o progresso.
- Testes de lógica com `node --test`; testes de navegador com Playwright (`python -P`) em 390 px e 1440 px, com toque e movimento reduzido; console sem erros.

## O que fica para o construtor
- Redação final dos textos, dentro da voz do projeto (acolhedora, direta).
- Ajuste fino de tempos e curvas do movimento.
