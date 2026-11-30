import Head from 'next/head';
import Torra from '../src/Torra';
import { marca, siteUrl } from '../src/content';

export default function Home() {
  const titulo = 'Torra Lenta · Cafés especiais em Belo Horizonte';
  const descricao = marca.descricao;
  const imagem = siteUrl + '/share.jpg';
  return (
    <>
      <Head>
        <title>{titulo}</title>
        <meta name="description" content={descricao} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={siteUrl + '/'} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:site_name" content={marca.nome} />
        <meta property="og:title" content={titulo} />
        <meta property="og:description" content={descricao} />
        <meta property="og:url" content={siteUrl + '/'} />
        <meta property="og:image" content={imagem} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={titulo} />
        <meta name="twitter:description" content={descricao} />
        <meta name="twitter:image" content={imagem} />
      </Head>
      <Torra />
    </>
  );
}
