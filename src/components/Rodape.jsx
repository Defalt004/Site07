import { marca, rodape } from '../content';

export default function Rodape() {
  return (
    <footer className="rodape">
      <div className="wrap rodape-grid">
        <p className="rodape-marca">{marca.nome}</p>
        <p>{rodape.aviso}</p>
        <p className="rodape-creditos">{rodape.creditos}</p>
        <p className="rodape-creditos">{rodape.feitoPor}</p>
      </div>
    </footer>
  );
}
