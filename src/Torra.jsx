import { useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import Roast from './components/Roast';
import Booking from './components/Booking';
import Faq from './components/Faq';
import Vitrine from './components/Vitrine';
import Rodape from './components/Rodape';
import Icone from './components/Icone';
import { iniciarMovimento } from './lib/motion';
import { linkWhatsapp } from './lib/booking';
import {
  hero, cafes, degustacao, torrador, loja, whatsappNumber,
} from './content';

export default function Torra() {
  const [progresso, setProgresso] = useState(0);
  const trilhaRef = useRef(null);

  useEffect(() => {
    let desligar = () => {};
    let ativo = true;
    iniciarMovimento({ onProgressoTorra: (p) => ativo && setProgresso(p), trilha: trilhaRef.current })
      .then((fn) => { desligar = fn; });
    return () => {
      ativo = false;
      desligar();
    };
  }, []);

  const linkLoja = linkWhatsapp(whatsappNumber, 'Olá! Quero saber mais sobre a Torra Lenta.');

  return (
    <>
      <a className="pular" href="#principal">Pular para o conteúdo</a>
      <Header />
      <main id="principal">
        <section id="inicio" className="secao hero" aria-labelledby="hero-titulo" data-enter>
          <div className="wrap hero-grid">
            <div className="hero-texto">
              <p className="etiqueta" data-enter style={{ '--i': 0 }}>{hero.etiqueta}</p>
              <h1 id="hero-titulo" data-enter style={{ '--i': 1 }}>{hero.titulo}</h1>
              <p className="hero-lead" data-enter style={{ '--i': 2 }}>{hero.texto}</p>
              <p className="hero-fato" data-enter style={{ '--i': 3 }}>{hero.fato}</p>
              <div className="hero-acoes" data-enter style={{ '--i': 4 }}>
                <a className="botao botao-principal" href="#agendar">{hero.primario}</a>
                <a className="botao botao-secundario" href="#cafes">{hero.secundario}</a>
              </div>
            </div>
            <figure className="hero-figura" data-enter style={{ '--i': 2 }}>
              <img src={hero.imagem} alt={hero.imagemAlt} width="2000" height="1333" fetchPriority="high" decoding="async" />
            </figure>
          </div>
        </section>

        <section id="cafes" className="secao cafes" aria-labelledby="cafes-titulo">
          <div className="wrap">
            <h2 id="cafes-titulo" className="titulo-secao" data-reveal>{cafes.titulo}</h2>
            <p className="texto-secao" data-reveal>{cafes.texto}</p>
            <Vitrine itens={cafes.itens} />
          </div>
        </section>

        <Roast progresso={progresso} trilhaRef={trilhaRef} />

        <section id="degustacao" className="secao degustacao" aria-labelledby="degustacao-titulo">
          <div className="wrap">
            <h2 id="degustacao-titulo" className="titulo-secao" data-reveal>{degustacao.titulo}</h2>
            <p className="texto-secao" data-reveal>{degustacao.texto}</p>
            <figure className="degustacao-figura" data-reveal>
              <img src={degustacao.imagem} alt={degustacao.imagemAlt} width="1500" height="1000" loading="lazy" decoding="async" />
            </figure>
            <ol className="passos">
              {degustacao.passos.map((p, i) => (
                <li key={p.titulo} className="passo" data-reveal style={{ '--d': i }}>
                  <span className="passo-icone"><Icone nome={p.icone} /></span>
                  <p className="etiqueta passo-etiqueta">Passo {i + 1}</p>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="torrador" className="secao torrador" aria-labelledby="torrador-titulo">
          <div className="wrap torrador-grid">
            <div className="torrador-texto" data-reveal>
              <h2 id="torrador-titulo" className="titulo-secao">{torrador.titulo}</h2>
              <p className="texto-secao">{torrador.texto}</p>
            </div>
            <figure className="torrador-figura" data-reveal>
              <img src={torrador.imagem} alt={torrador.imagemAlt} width="1200" height="1600" loading="lazy" decoding="async" />
            </figure>
          </div>
        </section>

        <section id="loja" className="secao loja" aria-labelledby="loja-titulo">
          <div className="wrap loja-grid">
            <div className="loja-texto" data-reveal>
              <h2 id="loja-titulo" className="titulo-secao">{loja.titulo}</h2>
              <p className="texto-secao">{loja.texto}</p>
              <dl className="loja-dados">
                <div>
                  <dt>Endereço</dt>
                  <dd>{loja.endereco}<small className="aviso-pequeno">{loja.enderecoAviso}</small></dd>
                </div>
                <div>
                  <dt>Horário</dt>
                  <dd>{loja.horario}</dd>
                </div>
                <div>
                  <dt>E-mail</dt>
                  <dd><a className="link-sublinhado" href={'mailto:' + loja.email}>{loja.email}</a></dd>
                </div>
              </dl>
              <a className="botao botao-principal" href={linkLoja} target="_blank" rel="noopener noreferrer">{loja.whatsapp}</a>
            </div>
            <figure className="loja-figura" data-reveal>
              <img src={loja.imagem} alt={loja.imagemAlt} width="2000" height="1500" loading="lazy" decoding="async" />
            </figure>
          </div>
        </section>

        <Booking />
        <Faq />
      </main>

      <Rodape />
    </>
  );
}
