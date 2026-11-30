// Agendamento de degustação: valida no navegador e monta a mensagem para o WhatsApp.
// Nenhum dado sai do navegador além do link wa.me.

const DATA = /^\d{4}-\d{2}-\d{2}$/;

export function validarAgendamento({ nome, data, pessoas, cafe }) {
  const erros = [];
  if (!nome || !String(nome).trim()) erros.push('nome');
  if (!data || !DATA.test(data)) erros.push('data');
  const n = Number(pessoas);
  if (!Number.isInteger(n) || n < 1 || n > 12) erros.push('pessoas');
  if (!cafe || !String(cafe).trim()) erros.push('cafe');
  return erros;
}

function dataBr(iso) {
  const [a, m, d] = iso.split('-');
  return `${d}/${m}/${a}`;
}

export function montarMensagem({ nome, data, pessoas, cafe }) {
  const n = Number(pessoas);
  const gente = n === 1 ? '1 pessoa' : `${n} pessoas`;
  return `Olá, sou ${String(nome).trim()}. Quero agendar uma degustação na Torra Lenta em ${dataBr(data)} para ${gente}, provando o café ${String(cafe).trim()}.`;
}

export function linkWhatsapp(numero, texto) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
}
