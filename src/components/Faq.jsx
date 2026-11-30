import { duvidas, whatsappNumber } from '../content';
import { linkWhatsapp } from '../lib/booking';
import Icone from './Icone';

export default function Faq() {
  return (
    <section id="duvidas" className="secao duvidas" aria-labelledby="duvidas-titulo">
      <div className="wrap duvidas-grid">
        <div className="duvidas-lado" data-reveal>
          <h2 id="duvidas-titulo" className="titulo-secao">{duvidas.titulo}</h2>
          <figure className="duvidas-figura">
            <img src={duvidas.imagem} alt={duvidas.imagemAlt} width="1200" height="1200" loading="lazy" decoding="async" />
          </figure>
          <p className="duvidas-chamada">
            <span className="fato-icone"><Icone nome="duvida" /></span>
            {duvidas.chamada}
          </p>
          <a className="botao botao-secundario" href={linkWhatsapp(whatsappNumber, 'Olá! Tenho uma dúvida sobre os cafés da Torra Lenta.')} target="_blank" rel="noopener noreferrer">{duvidas.acao}</a>
        </div>
        <div className="duvidas-lista" data-reveal>
          {duvidas.itens.map((item, i) => (
            <details key={item.pergunta} className="duvida" open={i === 0}>
              <summary>
                <span>{item.pergunta}</span>
                <span className="duvida-sinal" aria-hidden="true" />
              </summary>
              <p className="duvida-resposta">{item.resposta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
