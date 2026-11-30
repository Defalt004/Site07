import { ETAPAS, roastState } from '../lib/roast';
import { torra } from '../content';

// Um grão de café em forma de elipse com a fenda central. A cor vem de --cor.
function Grao({ x, y, rot, escala = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${escala})`}>
      <ellipse rx="46" ry="60" className="grao-corpo" />
      <path d="M-4,-54 C10,-22 -10,22 4,54" className="grao-fenda" />
    </g>
  );
}

// Cinco montes de grãos, um por etapa: a camada da etapa atual fica visível (opacidade).
const MONTE = [
  [-120, -70, -18, 0.9], [-20, -90, 12, 1], [90, -60, -8, 0.92],
  [-70, 30, 24, 0.95], [40, 40, -26, 1.05], [140, 20, 6, 0.85],
  [0, 105, 0, 0.95],
];

export default function Roast({ progresso, trilhaRef }) {
  const s = roastState(progresso);

  return (
    <section id="torra" className="secao torra" aria-labelledby="torra-titulo">
      {/* Versão estática: lista das cinco etapas (visível sem JavaScript e com movimento reduzido). */}
      <div className="wrap torra-lista-wrap">
        <h2 id="torra-titulo" className="titulo-secao" data-reveal>{torra.titulo}</h2>
        <p className="texto-secao" data-reveal>{torra.texto}</p>
        <ol className="torra-lista">
          {ETAPAS.map((e, i) => (
            <li key={e.id} className="torra-item" data-reveal style={{ '--cor': e.cor, '--d': i }}>
              <span className="torra-item-cor" aria-hidden="true" />
              <div>
                <h3 className="torra-item-nome">{e.nome}</h3>
                <p>{e.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Versão com rolagem: a trilha é alta e o palco fica fixo na tela enquanto ela passa. */}
      <div className="torra-trilha" ref={trilhaRef}>
        <div className="torra-palco" style={{ '--p': s.progresso }}>
          <div className="wrap torra-palco-grid">
            <div className="torra-visual" aria-hidden="true">
              {ETAPAS.map((e, i) => (
                <svg
                  key={e.id}
                  className="torra-monte"
                  viewBox="-230 -190 460 380"
                  style={{ '--cor': e.cor, opacity: i === s.indice ? 1 : 0 }}
                >
                  {MONTE.map(([x, y, rot, esc], k) => (
                    <Grao key={k} x={x} y={y} rot={rot} escala={esc} />
                  ))}
                </svg>
              ))}
            </div>
            <div className="torra-texto">
              <p className="etiqueta">Estágio {s.indice + 1} de {ETAPAS.length}</p>
              <h3 className="torra-etapa" aria-live="polite">{s.etapa.nome}</h3>
              <p className="torra-descricao">{s.etapa.texto}</p>
              <dl className="torra-medidas">
                <div>
                  <dt>{torra.rotuloTemperatura}</dt>
                  <dd><span className="numero">{s.temperatura}</span> °C</dd>
                </div>
                <div>
                  <dt>{torra.rotuloTempo}</dt>
                  <dd><span className="numero">{s.minuto}</span> min</dd>
                </div>
              </dl>
              <div className="torra-termometro" aria-hidden="true">
                <span className="torra-termometro-fill" />
              </div>
              <p className="aviso-pequeno">{torra.aviso}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
