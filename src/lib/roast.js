// Estado puro da torra: o progresso da rolagem (0 a 1) vira estágio, temperatura e minuto.
// Valores de temperatura e tempo são ilustrativos (data-assumed na página).

export const ETAPAS = [
  { id: 'cru', nome: 'Grão cru', cor: '#8E9A6B', texto: 'O grão chega verde, seco e sem cheiro de café. Ainda não tem sabor.' },
  { id: 'secagem', nome: 'Secagem', cor: '#C8B07A', texto: 'A umidade sai devagar. O grão perde a cor verde e fica palha.' },
  { id: 'primeiro-estalo', nome: 'Primeiro estalo', cor: '#B98A4E', texto: 'Um estalo seco anuncia que o açúcar começa a caramelizar.' },
  { id: 'torra-media', nome: 'Torra média', cor: '#8B5A2B', texto: 'Caramelo e chocolate aparecem. Aqui a torra decide o sabor da xícara.' },
  { id: 'torra-escura', nome: 'Torra escura', cor: '#3B2416', texto: 'Corpo e amargor. Paramos antes que o grão perca a origem.' },
];

const T_INICIAL = 25;
const T_FINAL = 225;
const MINUTOS = 12;

function limitar(p) {
  if (typeof p !== 'number' || Number.isNaN(p)) return 0;
  return Math.min(1, Math.max(0, p));
}

export function roastState(progresso) {
  const p = limitar(progresso);
  const indice = Math.min(ETAPAS.length - 1, Math.floor(p * ETAPAS.length));
  return {
    indice,
    etapa: ETAPAS[indice],
    temperatura: Math.round(T_INICIAL + p * (T_FINAL - T_INICIAL)),
    minuto: Math.round(p * MINUTOS),
    progresso: p,
  };
}
