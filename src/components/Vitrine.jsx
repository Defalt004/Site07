import { useEffect, useRef, useState } from 'react';

// Apresentação dos cafés: trilho com rolagem por toque e setas (sem troca automática).
// Sem JavaScript, o trilho continua rolável e os cards continuam levando à ficha de cada café.
export default function Vitrine({ itens }) {
  const trilho = useRef(null);
  const [atual, setAtual] = useState(0);
  const [pronto, setPronto] = useState(false);

  useEffect(() => { setPronto(true); }, []);

  useEffect(() => {
    const el = trilho.current;
    if (!el) return undefined;
    const ao_rolar = () => {
      const largura = el.firstElementChild ? el.firstElementChild.offsetWidth + 20 : 1;
      setAtual(Math.min(itens.length - 1, Math.round(el.scrollLeft / largura)));
    };
    el.addEventListener('scroll', ao_rolar, { passive: true });
    return () => el.removeEventListener('scroll', ao_rolar);
  }, [itens.length]);

  function ir(i) {
    const el = trilho.current;
    if (!el || !el.children[i]) return;
    el.scrollTo({ left: el.children[i].offsetLeft - el.offsetLeft, behavior: 'smooth' });
  }

  return (
    <div className="vitrine">
      <ol className="vitrine-trilho" ref={trilho} aria-label="Cafés da torrefação">
        {itens.map((c, i) => (
          <li key={c.id} className="vitrine-slide">
            <a className="vitrine-link" href={`/cafes/${c.id}/`}>
              <span className="vitrine-foto">
                <img src={c.foto} alt={c.fotoAlt} width="1200" height="1200" loading="lazy" decoding="async" />
              </span>
              <span className="vitrine-info">
                <span className="etiqueta">{i + 1} de {itens.length} · {c.processo} · {c.torra}</span>
                <span className="vitrine-origem">{c.origem}</span>
                <span className="vitrine-notas">{c.notas}</span>
                <span className="vitrine-rodape">
                  <span className="vitrine-preco">{c.preco}</span>
                  <span className="vitrine-ver">Ver o café</span>
                </span>
              </span>
            </a>
          </li>
        ))}
      </ol>
      {pronto && (
        <div className="vitrine-controles">
          <button type="button" className="vitrine-seta" aria-label="Café anterior" disabled={atual === 0} onClick={() => ir(atual - 1)}>←</button>
          <span className="vitrine-contador" aria-live="polite">{atual + 1} de {itens.length}</span>
          <button type="button" className="vitrine-seta" aria-label="Próximo café" disabled={atual === itens.length - 1} onClick={() => ir(atual + 1)}>→</button>
        </div>
      )}
    </div>
  );
}
