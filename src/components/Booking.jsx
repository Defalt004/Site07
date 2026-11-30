import { useState } from 'react';
import { agendamento, whatsappNumber } from '../content';
import { validarAgendamento, montarMensagem, linkWhatsapp } from '../lib/booking';
import Icone from './Icone';

const INICIAL = { nome: '', data: '', pessoas: '2', cafe: '' };

export default function Booking() {
  const [dados, setDados] = useState(INICIAL);
  const [erros, setErros] = useState([]);
  const [aviso, setAviso] = useState('');

  function alterar(campo, valor) {
    setDados((d) => ({ ...d, [campo]: valor }));
  }

  function enviar(ev) {
    ev.preventDefault();
    const achados = validarAgendamento(dados);
    setErros(achados);
    if (achados.length) {
      setAviso('Revise os campos marcados.');
      return;
    }
    const url = linkWhatsapp(whatsappNumber, montarMensagem(dados));
    window.open(url, '_blank', 'noopener,noreferrer');
    setAviso('Abrimos o WhatsApp com a sua mensagem pronta.');
  }

  const c = agendamento.campos;
  const erroDe = (campo) => (erros.includes(campo) ? agendamento.erros[campo] : null);

  return (
    <section id="agendar" className="secao agendar" aria-labelledby="agendar-titulo">
      <div className="wrap agendar-grid">
        <div className="agendar-texto" data-reveal>
          <h2 id="agendar-titulo" className="titulo-secao">{agendamento.titulo}</h2>
          <p className="texto-secao">{agendamento.texto}</p>
          <ul className="fatos">
            {agendamento.fatos.map((f) => (
              <li key={f.titulo} className="fato">
                <span className="fato-icone"><Icone nome={f.icone} /></span>
                <span>
                  <strong className="fato-titulo">{f.titulo}</strong>
                  <span className="fato-texto">{f.texto}</span>
                </span>
              </li>
            ))}
          </ul>
          <figure className="agendar-figura">
            <img src={agendamento.imagem} alt={agendamento.imagemAlt} width="1600" height="1200" loading="lazy" decoding="async" />
          </figure>
        </div>

        <form className="agendar-form" onSubmit={enviar} noValidate data-reveal>
          <div className="campo">
            <label htmlFor="nome">{c.nome.rotulo}</label>
            <input id="nome" name="nome" type="text" autoComplete="name" value={dados.nome}
              onChange={(e) => alterar('nome', e.target.value)} aria-invalid={erros.includes('nome')}
              aria-describedby="nome-ajuda nome-erro" />
            <small id="nome-ajuda">{c.nome.ajuda}</small>
            {erroDe('nome') && <small id="nome-erro" className="erro">{erroDe('nome')}</small>}
          </div>

          <div className="campo">
            <label htmlFor="data">{c.data.rotulo}</label>
            <input id="data" name="data" type="date" value={dados.data}
              onChange={(e) => alterar('data', e.target.value)} aria-invalid={erros.includes('data')}
              aria-describedby="data-ajuda data-erro" />
            <small id="data-ajuda">{c.data.ajuda}</small>
            {erroDe('data') && <small id="data-erro" className="erro">{erroDe('data')}</small>}
          </div>

          <div className="campo">
            <label htmlFor="pessoas">{c.pessoas.rotulo}</label>
            <input id="pessoas" name="pessoas" type="number" min="1" max="12" inputMode="numeric" value={dados.pessoas}
              onChange={(e) => alterar('pessoas', e.target.value)} aria-invalid={erros.includes('pessoas')}
              aria-describedby="pessoas-ajuda pessoas-erro" />
            <small id="pessoas-ajuda">{c.pessoas.ajuda}</small>
            {erroDe('pessoas') && <small id="pessoas-erro" className="erro">{erroDe('pessoas')}</small>}
          </div>

          <div className="campo">
            <label htmlFor="cafe">{c.cafe.rotulo}</label>
            <select id="cafe" name="cafe" value={dados.cafe} onChange={(e) => alterar('cafe', e.target.value)}
              aria-invalid={erros.includes('cafe')} aria-describedby="cafe-erro">
              <option value="">Escolha um café</option>
              {c.cafe.opcoes.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
            {erroDe('cafe') && <small id="cafe-erro" className="erro">{erroDe('cafe')}</small>}
          </div>

          <button type="submit" className="botao botao-principal">{agendamento.enviar}</button>
          <p className="aviso-form" role="status" aria-live="polite">{aviso}</p>
        </form>
      </div>
    </section>
  );
}
