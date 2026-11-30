// Textos e dados do Site07 (Torra Lenta). Projeto conceitual de portfólio: nomes, preços,
// horários e endereço são fictícios. Itens marcados como "exemplo" são ilustrativos.

export const siteUrl = 'https://site07-torra-lenta.vercel.app';
// Número de teste (placeholder): trocar pelo WhatsApp real antes de qualquer uso comercial.
export const whatsappNumber = '5500000000000';

export const marca = {
  nome: 'Torra Lenta',
  descricao: 'Torrefação de cafés especiais em lotes pequenos, com loja e degustação em Belo Horizonte. Projeto de portfólio fictício.',
};

export const menu = [
  { id: 'cafes', rotulo: 'Cafés' },
  { id: 'torra', rotulo: 'A torra' },
  { id: 'degustacao', rotulo: 'Degustação' },
  { id: 'loja', rotulo: 'Loja' },
  { id: 'duvidas', rotulo: 'Dúvidas' },
];

export const hero = {
  etiqueta: 'Torrefação e loja · Belo Horizonte',
  titulo: 'Cafés especiais torrados em lotes pequenos, em Belo Horizonte.',
  texto: 'Torra é tempo e calor transformando o grão verde em café. A gente faz esse processo devagar, para cada origem, e conta o que aconteceu em cada lote.',
  fato: 'Torra semanal, em pacotes de 250 g a partir de R$ 58 (exemplo).',
  primario: 'Agendar degustação',
  secundario: 'Ver os cafés',
  imagem: '/img/hero-graos.jpg',
  imagemAlt: 'Grãos de café torrados em close, em uma colher de metal',
};

export const torra = {
  titulo: 'A torra em cinco etapas',
  texto: 'Role para acompanhar uma torra. Temperatura e minutos são ilustrativos (exemplo).',
  rotuloTemperatura: 'Temperatura',
  rotuloTempo: 'Tempo de torra',
  aviso: 'Valores ilustrativos (exemplo).',
};

export const cafes = {
  titulo: 'Três cafés, três origens',
  texto: 'Cada lote tem a sua torra. Toque em um café para ver a ficha completa. Preços de exemplo.',
  itens: [
    {
      id: 'canastra',
      origem: 'Serra da Canastra',
      processo: 'Natural',
      notas: 'Caramelo, castanha e doçura',
      tamanho: '250 g',
      preco: 'R$ 62 (exemplo)',
      torra: 'Torra média',
      foto: '/img/cafes/canastra.jpg',
      fotoAlt: 'Cinco grãos torrados de café natural sobre fundo claro',
      descricao: 'Processo natural: a cereja seca inteira sobre o grão, e o açúcar da fruta entra na xícara. Corpo cremoso e doçura de caramelo.',
      para: 'Coado e prensa francesa',
    },
    {
      id: 'sul-de-minas',
      origem: 'Sul de Minas',
      processo: 'Cereja descascada',
      notas: 'Chocolate ao leite e laranja',
      tamanho: '250 g',
      preco: 'R$ 58 (exemplo)',
      torra: 'Torra média clara',
      foto: '/img/cafes/sul-de-minas.jpg',
      fotoAlt: 'Tigela branca cheia de grãos de café torrados em tom claro',
      descricao: 'Cereja descascada: a polpa sai antes da secagem. Acidez de cítrico e chocolate ao leite, com corpo leve e limpo.',
      para: 'Espresso e coado',
    },
    {
      id: 'cerrado',
      origem: 'Cerrado Mineiro',
      processo: 'Honey',
      notas: 'Mel, amêndoa e corpo redondo',
      tamanho: '250 g',
      preco: 'R$ 60 (exemplo)',
      torra: 'Torra média escura',
      foto: '/img/cafes/cerrado.jpg',
      fotoAlt: 'Grãos escuros de café torrado sobre fundo bege',
      descricao: 'Processo honey: parte da polpa fica no grão durante a secagem. Mel, amêndoa e corpo redondo.',
      para: 'Espresso e prensa francesa',
    },
  ],
};

export const degustacao = {
  titulo: 'Como acontece uma degustação',
  texto: 'Quarenta minutos, em balcão, com três xícaras lado a lado (exemplo).',
  imagem: '/img/degustacao-prova.jpg',
  imagemAlt: 'Duas tigelas brancas de prova de café com a crosta de pó ainda na superfície',
  passos: [
    { titulo: 'Você escolhe as origens', texto: 'Três xícaras, uma de cada lote, lado a lado.', icone: 'grao' },
    { titulo: 'A gente conta a torra', texto: 'Mostramos a curva de cada lote: temperatura, tempo e cor.', icone: 'chama' },
    { titulo: 'Você prova e decide', texto: 'Se gostar de um café, leva o pacote para casa.', icone: 'xicara' },
  ],
};

export const torrador = {
  titulo: 'O torrador de tambor',
  texto: 'Trabalhamos num torrador de tambor. Cada lote tem uma ficha com temperatura, tempo e cor, para repetir o que deu certo.',
  imagem: '/img/torrador.jpg',
  imagemAlt: 'Torrador de tambor de café, em aço, visto de frente',
};

export const loja = {
  titulo: 'Visite a loja',
  texto: 'Balcão de degustação e venda de grãos e moídos.',
  endereco: 'Savassi, Belo Horizonte, MG',
  enderecoAviso: 'Bairro apenas, sem número (exemplo).',
  horario: 'Terça a sábado, das 8h às 19h. Domingo e segunda fechado (exemplo).',
  email: 'contato@torralenta.example',
  whatsapp: 'Falar no WhatsApp',
  imagem: '/img/cafeteria.jpg',
  imagemAlt: 'Balcão de uma cafeteria com cadeiras de madeira e luz natural',
};

export const agendamento = {
  titulo: 'Agende sua degustação',
  texto: 'Preencha os dados e a gente abre uma conversa no WhatsApp com eles já escritos.',
  imagem: '/img/agendar-barista.jpg',
  imagemAlt: 'Máquina de espresso soltando vapor no balcão, com xícaras empilhadas e jarras de leite coloridas',
  fatos: [
    { icone: 'relogio', titulo: 'Quarenta minutos', texto: 'Três xícaras, em balcão (exemplo).' },
    { icone: 'pessoas', titulo: 'De 1 a 12 pessoas', texto: 'Grupos maiores, por conversa.' },
    { icone: 'calendario', titulo: 'Terça a sábado', texto: 'Sábado de manhã com o torrador ligado.' },
  ],
  campos: {
    nome: { rotulo: 'Seu nome', ajuda: 'Como devemos chamar você.' },
    data: { rotulo: 'Dia da degustação', ajuda: 'Atendemos de terça a sábado.' },
    pessoas: { rotulo: 'Quantas pessoas', ajuda: 'De 1 a 12 pessoas.' },
    cafe: { rotulo: 'Café para começar', opcoes: ['Serra da Canastra', 'Sul de Minas', 'Cerrado Mineiro'] },
  },
  enviar: 'Enviar pelo WhatsApp',
  erros: {
    nome: 'Escreva o seu nome.',
    data: 'Escolha um dia.',
    pessoas: 'Informe um número de 1 a 12.',
    cafe: 'Escolha um café para começar.',
  },
};

export const duvidas = {
  titulo: 'Dúvidas sobre o café e a loja',
  imagem: '/img/cafes/sul-de-minas.jpg',
  imagemAlt: 'Tigela branca cheia de grãos de café torrados em tom claro',
  chamada: 'Não achou a sua dúvida? A gente responde no WhatsApp.',
  acao: 'Tirar dúvida no WhatsApp',
  itens: [
    { pergunta: 'Vocês vendem o grão moído?', resposta: 'Vendemos. Moemos na hora do pedido, no método que você usa: coado, prensa ou espresso.' },
    { pergunta: 'Vocês entregam?', resposta: 'Entregamos em Belo Horizonte. Frete e prazo: a confirmar (exemplo).' },
    { pergunta: 'Dá para ver a torra acontecer?', resposta: 'Sim, nas degustações de sábado de manhã, com o torrador ligado.' },
    { pergunta: 'Toda torra é igual?', resposta: 'Não. Cada origem tem o seu perfil, e a mesma origem pode mudar de um lote para outro.' },
  ],
};

export const rodape = {
  aviso: 'Torra Lenta é um projeto conceitual de portfólio. Nomes, preços, horários e endereço são fictícios.',
  creditos: 'Fotos de apoio do Wikimedia Commons: Jameswasswa (CC BY-SA 4.0), Øristeriet (CC BY-SA 3.0), Bex Walton (CC BY 2.0), Visitor7 (CC BY-SA 3.0), Shixart1985 (CC BY 2.0), Alorin (CC BY 4.0) e Jon Sullivan (domínio público). Substituir por fotos da torrefação antes de uso comercial.',
  feitoPor: 'Projeto de portfólio da Alcavo.',
};
