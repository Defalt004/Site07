import Head from 'next/head';
import Header from '../../src/components/Header';
import Rodape from '../../src/components/Rodape';
import { cafes, marca, siteUrl, whatsappNumber } from '../../src/content';
import { linkWhatsapp } from '../../src/lib/booking';

export function getStaticPaths() {
  return {
    paths: cafes.itens.map((c) => ({ params: { slug: c.id } })),
    fallback: false,
  };
}

export function getStaticProps({ params }) {
  const cafe = cafes.itens.find((c) => c.id === params.slug);
  return { props: { cafe } };
}

export default function Cafe({ cafe }) {
  const titulo = `${cafe.origem} · ${marca.nome}`;
  const descricao = `${cafe.origem}: ${cafe.processo.toLowerCase()}, ${cafe.torra.toLowerCase()}. ${cafe.notas}. Ficha do café da ${marca.nome}.`;
  const url = `${siteUrl}/cafes/${cafe.id}/`;
  const imagem = siteUrl + cafe.foto;
  const pedir = linkWhatsapp(whatsappNumber, `Olá! Quero pedir o café ${cafe.origem} (${cafe.tamanho}).`);
  return (
    <>
      <Head>
        <title>{titulo}</title>
        <meta name="description" content={descricao} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="product" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:site_name" content={marca.nome} />
        <meta property="og:title" content={titulo} />
        <meta property="og:description" content={descricao} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={imagem} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={titulo} />
        <meta name="twitter:image" content={imagem} />
      </Head>
      <a className="pular" href="#principal">Pular para o conteúdo</a>
      <Header inicio={false} />
      <main id="principal" className="produto">
        <nav className="wrap migalhas" aria-label="Caminho">
          <a href="/#cafes">Cafés</a>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{cafe.origem}</span>
        </nav>
        <div className="wrap produto-grid">
          <figure className="produto-foto">
            <img src={cafe.foto} alt={cafe.fotoAlt} width="1200" height="1200" fetchPriority="high" decoding="async" />
          </figure>
          <div className="produto-texto">
            <p className="etiqueta">{cafe.processo} · {cafe.torra}</p>
            <h1>{cafe.origem}</h1>
            <p className="produto-notas">{cafe.notas}</p>
            <p className="produto-descricao">{cafe.descricao}</p>
            <dl className="produto-ficha">
              <div><dt>Processo</dt><dd>{cafe.processo}</dd></div>
              <div><dt>Torra</dt><dd>{cafe.torra}</dd></div>
              <div><dt>Embalagem</dt><dd>{cafe.tamanho}</dd></div>
              <div><dt>Indicado para</dt><dd>{cafe.para}</dd></div>
              <div><dt>Preço</dt><dd>{cafe.preco}</dd></div>
            </dl>
            <div className="produto-acoes">
              <a className="botao botao-principal" href={pedir} target="_blank" rel="noopener noreferrer">Pedir este café pelo WhatsApp</a>
              <a className="botao botao-secundario" href="/#cafes">Ver os outros cafés</a>
            </div>
            <p className="aviso-pequeno">Preço e tamanho de exemplo. A torra é feita na semana do pedido.</p>
          </div>
        </div>
      </main>
      <Rodape />
    </>
  );
}
