import { useEffect, useState } from 'react';
import { marca, menu, agendamento } from '../content';

export default function Header({ inicio = true }) {
  const ancora = (id) => (inicio ? '#' : '/#') + id;
  const [escondido, setEscondido] = useState(false);

  useEffect(() => {
    let ultimo = window.scrollY;
    const ao_rolar = () => {
      const agora = window.scrollY;
      const descendo = agora > ultimo && agora > 160;
      setEscondido(descendo);
      ultimo = agora;
    };
    window.addEventListener('scroll', ao_rolar, { passive: true });
    return () => window.removeEventListener('scroll', ao_rolar);
  }, []);

  return (
    <header className={'site-header' + (escondido ? ' is-hidden' : '')}>
      <div className="wrap site-header-inner">
        <a className="marca" href={inicio ? '#inicio' : '/'} aria-label={marca.nome + ', início'}>
          <svg className="marca-simbolo" viewBox="0 0 22 28" aria-hidden="true" focusable="false">
            <ellipse cx="11" cy="14" rx="10" ry="13" fill="currentColor" />
            <path d="M10 3 C15 10 7 18 12 25" fill="none" stroke="#F4EBDD" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="marca-nome">{marca.nome}</span>
        </a>
        <nav className="menu" aria-label="Principal">
          {menu.map((item) => (
            <a key={item.id} className="menu-link" href={ancora(item.id)}>
              {item.rotulo}
            </a>
          ))}
        </nav>
        <a className="botao botao-pequeno" href={ancora('agendar')}>
          {agendamento.titulo.replace('Agende sua ', 'Agendar ')}
        </a>
      </div>
    </header>
  );
}
