import { duvidas } from '../content';

export default function Faq() {
  return (
    <section id="duvidas" className="secao duvidas" aria-labelledby="duvidas-titulo">
      <div className="wrap duvidas-grid">
        <h2 id="duvidas-titulo" className="titulo-secao" data-reveal>{duvidas.titulo}</h2>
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
