import test from 'node:test';
import assert from 'node:assert/strict';
import { CFG, classificar, decidir, ordenarFila } from './maestro-core.mjs';

const MIN = 60e3;
const T = 1e12;
const v = (o) => ({ v: 'v168', conv: 'c1', ocupada: false, pronto: false, travado: false, classe: 'fim', ultimoEnvio: T - 60 * MIN, envios: 0, ...o });

test('classificar', () => {
  assert.equal(classificar(null), 'vazia');
  assert.equal(classificar({ de: 'pessoa', texto: 'Continue' }), 'falhou');
  assert.equal(classificar({ de: 'agente', texto: 'ok\n\n[erro agente: limite de uso da conta (five_hour)]' }), 'limite');
  assert.equal(classificar({ de: 'agente', texto: 'x [erro agente: todas as contas do Claude estão no limite; a próxima volta às 08:20]\n' }), 'limite');
  assert.equal(classificar({ de: 'agente', texto: 'x\n[erro agente: a CLI caiu]' }), 'erro');
  assert.equal(classificar({ de: 'agente', texto: 'Terminei o plano 3. [erro antigo] e segui.' }), 'fim');
});

test('ocupada: não mexe', () => {
  const r = decidir({ agora: T, videos: [v({ ocupada: true })] });
  assert.deepEqual(r.acoes, []);
});

test('pronto libera a vaga e abre o próximo', () => {
  const r = decidir({ agora: T, videos: [v({ pronto: true })], fila: ['v177'] });
  assert.deepEqual(r.acoes.map((a) => [a.tipo, a.v]), [['abrir', 'v177']]);
});

test('parou sem terminar: continua depois da espera, não antes', () => {
  assert.equal(decidir({ agora: T, videos: [v({ ultimoEnvio: T - 14 * MIN })] }).acoes.length, 0);
  const r = decidir({ agora: T, videos: [v({ ultimoEnvio: T - 15 * MIN })] });
  assert.deepEqual(r.acoes.map((a) => a.tipo), ['continuar']);
});

test('teto de envios sem progresso trava o vídeo', () => {
  const r = decidir({ agora: T, videos: [v({ envios: CFG.maxEnvios })] });
  assert.deepEqual(r.acoes.map((a) => a.tipo), ['travar']);
});

test('limite: uma sonda só, e nada de conversa nova', () => {
  const vs = [v({ v: 'v166', conv: 'a', classe: 'limite' }), v({ v: 'v167', conv: 'b', classe: 'limite', ultimoEnvio: T - 90 * MIN })];
  const r = decidir({ agora: T, videos: vs, fila: ['v177'] });
  assert.deepEqual(r.acoes.map((a) => [a.tipo, a.v]), [['continuar', 'v167']]);
  assert.equal(r.limite.ultimaSonda, T);
});

test('limite: antes de 20 min da última sonda, espera', () => {
  const vs = [v({ classe: 'falhou', ultimoEnvio: T - 10 * MIN }), v({ v: 'v167', conv: 'b', classe: 'limite' })];
  const r = decidir({ agora: T, videos: vs, limite: { vistoEm: T - 30 * MIN, ultimaSonda: T - 10 * MIN } });
  assert.deepEqual(r.acoes, []);
});

test('limite: a sonda está respondendo, então libera as outras', () => {
  const vs = [
    v({ v: 'v166', conv: 'a', ocupada: true, ultimoEnvio: T - 5 * MIN }),
    v({ v: 'v167', conv: 'b', classe: 'limite' }), v({ v: 'v168', conv: 'c', classe: 'limite' }), v({ v: 'v172', conv: 'd', classe: 'limite' }),
  ];
  const r = decidir({ agora: T, videos: vs, limite: { vistoEm: T - 30 * MIN, ultimaSonda: T - 5 * MIN } });
  assert.equal(r.acoes.length, CFG.maxAcoes);
  assert.ok(r.acoes.every((a) => a.tipo === 'continuar'));
});

test('sem conversa em limite, o registro de limite some', () => {
  const r = decidir({ agora: T, videos: [v({ ocupada: true })], limite: { vistoEm: 1, ultimaSonda: 1 } });
  assert.equal(r.limite, null);
});

test('com a conversa antiga trabalhando, não abre nada', () => {
  assert.deepEqual(decidir({ agora: T, legadoAtivo: true, fila: ['v177'] }).acoes, []);
  assert.equal(decidir({ agora: T, legadoAtivo: false, fila: ['v177'] }).acoes[0].tipo, 'abrir');
});

test('respeita o número de vagas', () => {
  const vs = ['a', 'b', 'c', 'd'].map((c, i) => v({ v: `v16${i}`, conv: c, ocupada: true }));
  assert.deepEqual(decidir({ agora: T, videos: vs, fila: ['v177'] }).acoes, []);
});

test('logo depois de um envio, dá o respiro antes de julgar', () => {
  const r = decidir({ agora: T, videos: [v({ classe: 'falhou', ultimoEnvio: T - 1 * MIN })] });
  assert.deepEqual(r.acoes, []);
  assert.equal(r.limite, null);
});

test('ordem da fila: perto do fim primeiro, novos depois, repetidos por último', () => {
  const etapas = { v169: { etapa: 'planos' }, v168: { etapa: 'correcao' }, v159: { etapa: 'revisao' } };
  assert.deepEqual(ordenarFila(['v171', 'v180', 'v169', 'v177', 'v168', 'v159'], etapas), ['v159', 'v168', 'v169', 'v177', 'v180', 'v171']);
});
