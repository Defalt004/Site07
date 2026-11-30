import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ETAPAS, roastState } from '../src/lib/roast.js';

test('começa no grão cru, a 25 °C e no minuto zero', () => {
  const s = roastState(0);
  assert.equal(s.indice, 0);
  assert.equal(s.etapa.id, 'cru');
  assert.equal(s.temperatura, 25);
  assert.equal(s.minuto, 0);
});

test('termina na torra escura, a 225 °C e no minuto doze', () => {
  const s = roastState(1);
  assert.equal(s.indice, ETAPAS.length - 1);
  assert.equal(s.etapa.id, 'torra-escura');
  assert.equal(s.temperatura, 225);
  assert.equal(s.minuto, 12);
});

test('progresso fora de 0 a 1 é limitado (sem salto de rolagem)', () => {
  assert.equal(roastState(-3).indice, 0);
  assert.equal(roastState(9).indice, ETAPAS.length - 1);
  assert.equal(roastState(-3).temperatura, 25);
  assert.equal(roastState(9).temperatura, 225);
});

test('valor inválido cai para o início', () => {
  assert.equal(roastState(Number.NaN).indice, 0);
  assert.equal(roastState(undefined).indice, 0);
});

test('temperatura e minuto crescem sem recuar', () => {
  let anteriorT = -Infinity;
  let anteriorM = -Infinity;
  for (let p = 0; p <= 1; p += 0.01) {
    const s = roastState(p);
    assert.ok(s.temperatura >= anteriorT, `temperatura recuou em ${p}`);
    assert.ok(s.minuto >= anteriorM, `minuto recuou em ${p}`);
    anteriorT = s.temperatura;
    anteriorM = s.minuto;
  }
});

test('cada etapa aparece em ordem e cobre a rolagem toda', () => {
  const visto = new Set();
  for (let p = 0; p <= 1; p += 0.01) visto.add(roastState(p).etapa.id);
  assert.deepEqual([...visto], ETAPAS.map((e) => e.id));
});

test('cada etapa tem nome, texto e cor em hexadecimal', () => {
  for (const e of ETAPAS) {
    assert.ok(e.nome.length > 0);
    assert.ok(e.texto.length > 0);
    assert.match(e.cor, /^#[0-9A-F]{6}$/);
  }
});
