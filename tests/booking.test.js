import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validarAgendamento, montarMensagem, linkWhatsapp } from '../src/lib/booking.js';

const ok = { nome: 'Ana', data: '2026-12-10', pessoas: 2, cafe: 'Canastra' };

test('aceita um agendamento completo', () => {
  assert.deepEqual(validarAgendamento(ok), []);
});

test('pede nome, data e cafe', () => {
  const erros = validarAgendamento({ ...ok, nome: '  ', data: '', cafe: '' });
  assert.ok(erros.includes('nome'));
  assert.ok(erros.includes('data'));
  assert.ok(erros.includes('cafe'));
});

test('limita o número de pessoas entre 1 e 12', () => {
  assert.ok(validarAgendamento({ ...ok, pessoas: 0 }).includes('pessoas'));
  assert.ok(validarAgendamento({ ...ok, pessoas: 13 }).includes('pessoas'));
  assert.ok(validarAgendamento({ ...ok, pessoas: 2.5 }).includes('pessoas'));
  assert.deepEqual(validarAgendamento({ ...ok, pessoas: 12 }), []);
});

test('rejeita data em formato inválido', () => {
  assert.ok(validarAgendamento({ ...ok, data: '10/12/2026' }).includes('data'));
});

test('monta a mensagem com os dados e sem quebrar caracteres acentuados', () => {
  const texto = montarMensagem({ ...ok, nome: 'João Pêssego' });
  assert.match(texto, /João Pêssego/);
  assert.match(texto, /2 pessoa/);
  assert.match(texto, /Canastra/);
  assert.match(texto, /10\/12\/2026/);
});

test('monta o link wa.me com o texto codificado', () => {
  const url = linkWhatsapp('5500000000000', 'Oi, tudo bem?');
  assert.equal(url, 'https://wa.me/5500000000000?text=Oi%2C%20tudo%20bem%3F');
});
