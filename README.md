<div align="center">

# Torra Lenta · Cafés Especiais

**Site de uma torrefação em Belo Horizonte em que a rolagem é a torra: o grão começa cru e escurece etapa por etapa enquanto você desce a página.**

[![Ver o site](https://img.shields.io/badge/ver_o_site-site07--torra--lenta.vercel.app-6B3A1E?style=for-the-badge)](https://site07-torra-lenta.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js-000?logo=nextdotjs&logoColor=fff)
![GSAP](https://img.shields.io/badge/GSAP_ScrollTrigger-0AE448?logo=greensock&logoColor=000)
![Lenis](https://img.shields.io/badge/Lenis-smooth_scroll-111)
![Docker](https://img.shields.io/badge/Docker-nginx-2496ED?logo=docker&logoColor=fff)
![Testes](https://img.shields.io/badge/testes-Node_+_Playwright-2EAD33?logo=playwright&logoColor=fff)

<img src="public/share.jpg" alt="Capa do site Torra Lenta com grãos de café torrados" width="820">

</div>

## O que é

Projeto conceitual de portfólio: uma torrefação de cafés especiais com loja e degustação em Belo Horizonte. Nome, preços, horários e endereço são fictícios.

**Conceito de animação: "a rolagem é a torra".** Um palco fixo mostra a torra em cinco etapas, do grão cru à torra escura, com temperatura e tempo ilustrativos que avançam com a rolagem. Voltar a página "destorra" o café, porque o estado depende só da posição.

## Seções e funcionalidades

- **A torra em cinco etapas**, com o palco fixo controlado pela rolagem (`src/components/Roast.jsx`).
- **Vitrine** com três cafés de três origens.
- **Como acontece uma degustação** e o torrador de tambor.
- **Agendamento de degustação**: nome, data, café e número de pessoas (1 a 12), validados no navegador e enviados como mensagem pronta no WhatsApp. Nenhum dado sai do navegador além do link `wa.me`.
- **Dúvidas frequentes** e visita à loja.
- Versão estática com `prefers-reduced-motion`.

## Destaques técnicos

- **Estado puro:** `src/lib/roast.js` transforma o progresso de 0 a 1 na etapa, cor, temperatura e tempo da torra. A validação e a mensagem do agendamento ficam em `src/lib/booking.js`. Ambos têm testes em Node.
- Sem 3D nem shader: a torra é feita com camadas de imagem, cor e tipografia (EB Garamond e Figtree).
- Cabeçalhos de segurança e CSP no `vercel.json` e no nginx do contêiner.

## Como rodar

```bash
npm install
npm run dev        # desenvolvimento
npm run build      # gera dist/
npm start          # serve em http://127.0.0.1:4180/
```

### Com Docker

```bash
docker build -t torra-lenta .
docker run --rm -d -p 8087:80 torra-lenta     # http://127.0.0.1:8087
```

## Testes

```bash
npm test                                  # lógica
python -P tests-browser/test_site07.py    # navegador, com o servidor no ar
```

## Créditos

Três fotos de apoio do Wikimedia Commons (CC BY-SA 4.0, CC BY-SA 3.0 e CC BY 2.0), com autor e licença no rodapé do site e em `src/content.js`.

## Licença

O código está sob a [licença MIT](LICENSE). Fotos e fontes mantêm as licenças próprias.
