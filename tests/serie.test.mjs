// O andamento da série (video-biblia/serie.mjs) numa pasta falsa: áudios, vídeos, commits "vN:" e passagens (ESTADO-HANDOFF.md).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { linhaDoQueFalta, lerSerie, prontosDoGit, andamentos, exportar, limpar, urlDaCopia, historicoDoGit, ritmo, marcarPostado, lerPostados, horariosLivres, dataPostagem, marcarEtapa, lerEtapas, etapaDosArquivos, ETAPAS } from '../video-biblia/serie.mjs';

function serieFalsa() {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'serie-')), a = path.join(d, 'audio', 'batepapo'), motor = path.join(d, 'motor');
  fs.mkdirSync(a, { recursive: true }); fs.mkdirSync(path.join(motor, 'historias', '012-davi'), { recursive: true });
  for (const n of [10, 11, 12, 13, 14]) fs.writeFileSync(path.join(a, `0${n}_hist${n}.mp3`), '');
  fs.writeFileSync(path.join(a, 'nota.txt'), '');
  for (const v of ['v14', 'v18']) { fs.mkdirSync(path.join(d, 'video', v), { recursive: true }); fs.writeFileSync(path.join(d, 'video', v, 'x.mp4'), ''); }
  fs.writeFileSync(path.join(motor, 'historias', '012-davi', 'ESTADO-HANDOFF.md'), '# v16 — Davi\nreprovado na r1');
  fs.writeFileSync(path.join(d, 'ESTADO-FILA.md'), '# fila');
  return { d, motor };
}

test('lerSerie: estados, resumo, último pronto e buracos', () => {
  const { d } = serieFalsa();
  const agora = new Date('2026-01-10T12:00:00Z'), historico = { inicio: '2026-01-01T00:00:00Z', datas: new Map([['v17', '2026-01-09T00:00:00Z'], ['v15', '2025-12-20T00:00:00Z']]) };
  for (const v of ['v14', 'v18']) fs.utimesSync(path.join(d, 'video', v, 'x.mp4'), new Date('2026-01-05T00:00:00Z'), new Date('2026-01-05T00:00:00Z'));
  const s = lerSerie(d, { prontos: new Map([['v15', 'Um'], ['v17', 'Três']]), historico, agora });
  assert.equal(s.ok, true);
  assert.deepEqual(s.itens.map(i => [i.audio, i.video, i.estado]), [[10, 'v14', 'com-video'], [11, 'v15', 'pronto'], [12, 'v16', 'andamento'], [13, 'v17', 'pronto'], [14, 'v18', 'com-video']]);
  assert.equal(s.itens[2].historia, '012-davi'); assert.match(s.itens[2].handoff, /reprovado/);
  assert.deepEqual(s.resumo, { total: 5, prontos: 2, andamento: 1, comVideo: 2, fila: 0, ultimoPronto: 'v17', buracos: ['v16'],
    feitos: 4, porcento: 80, inicio: '2026-01-01T00:00:00.000Z', ritmo: { ultimos7: 1, porDia: 0.1, diasParaAcabar: 10 },
    youtube: { total: 0, publicados: 0, programados: 0, removidos: [], proximo: null, ate: null, livres: horariosLivres(new Map(), 2, agora), faltam: 5, aProgramar: ['v14', 'v15', 'v17', 'v18'] } });
  fs.utimesSync(path.join(d, 'video', 'v14', 'x.mp4'), new Date('2025-12-01T00:00:00Z'), new Date('2025-12-01T00:00:00Z'));
  assert.equal(lerSerie(d, { prontos: new Map(), historico, agora }).resumo.inicio, '2025-12-01T00:00:00.000Z', 'o mp4 mais antigo vem antes do 1º commit');
  assert.equal(s.fila, '# fila');
});

test('lerSerie sem a pasta: ok false com o motivo', () => {
  const s = lerSerie(path.join(os.tmpdir(), 'nao-existe-serie-xyz'));
  assert.equal(s.ok, false); assert.match(s.erro, /não achei/);
});

test('prontosDoGit lê "vN: título" (o mais recente vence) e andamentos lê o primeiro vNNN da passagem', () => {
  const { motor } = serieFalsa(), g = (...a) => spawnSync('git', ['-C', motor, ...a], { encoding: 'utf8' });
  if (g('init', '-q').status !== 0) return;
  for (const msg of ['v15: antigo', 'outra coisa', 'v15: Um aprovado', 'v17: Três']) g('-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '-q', '--allow-empty', '-m', msg);
  assert.deepEqual([...prontosDoGit(motor)], [['v17', 'Três'], ['v15', 'Um aprovado']]);
  assert.deepEqual([...andamentos(motor).keys()], ['v16']);
  assert.equal(prontosDoGit(path.join(motor, 'nada')).size, 0);
  const h = historicoDoGit(motor); assert.ok(h.inicio); assert.deepEqual([...h.datas.keys()], ['v17', 'v15']);
});

test('exportar: a cópia pública sai sem caminhos da máquina e com a hora', () => {
  const { d, motor } = serieFalsa();
  fs.writeFileSync(path.join(motor, 'historias', '012-davi', 'ESTADO-HANDOFF.md'), `# v16\nlogs em ${os.homedir()}/Desktop/x e /private/tmp/claude-1/abc/rev`);
  const c = exportar(d, { prontos: new Map([['v15', 'Um']]), agora: new Date('2026-01-02T03:04:05Z') });
  assert.equal(c.fonte, 'copia'); assert.equal(c.geradoEm, '2026-01-02T03:04:05.000Z'); assert.equal(c.dir, '~/Desktop/vídeos');
  const t = JSON.stringify(c); assert.ok(!t.includes(os.homedir()), 'caminho da casa na cópia'); assert.ok(!t.includes('/private/tmp'), 'rascunho na cópia');
  assert.match(c.itens[2].handoff, /~\/Desktop\/x e <rascunho>/);
  assert.equal(limpar('/Us' + 'ers/fulano/a /home/beltrano/b'), '~/a ~/b');
});

test('urlDaCopia: do endereço do repositório à URL crua do serie/andamento.json', () => {
  assert.equal(urlDaCopia('https://github.com/dono/repo.git'), 'https://raw.githubusercontent.com/dono/repo/main/serie/andamento.json');
  assert.equal(urlDaCopia('git@github.com:dono/repo'), 'https://raw.githubusercontent.com/dono/repo/main/serie/andamento.json');
  assert.equal(urlDaCopia('https://exemplo.com/x'), null); assert.equal(urlDaCopia(null), null);
});

test('ritmo: sem pronto na semana não há previsão', () => {
  assert.deepEqual(ritmo(new Map(), 5, new Date('2026-01-10T00:00:00Z')), { ultimos7: 0, porDia: 0, diasParaAcabar: null });
  const ds = new Map(Array.from({ length: 14 }, (_, i) => [`v${i}`, new Date(Date.parse('2026-01-09T00:00:00Z') - i * 0.5 * 864e5).toISOString()]));
  assert.deepEqual(ritmo(ds, 20, new Date('2026-01-10T00:00:00Z')), { ultimos7: 13, porDia: 1.9, diasParaAcabar: 11 });
});

test('postado é feito: sem o mp4 na pasta, o vídeo que já foi para o YouTube não volta para a fila', () => {
  const { d } = serieFalsa();
  fs.rmSync(path.join(d, 'video', 'v14'), { recursive: true });
  const historico = { inicio: '2026-01-01T00:00:00Z', datas: new Map() }, agora = new Date('2026-01-10T12:00:00Z');
  const sem = lerSerie(d, { prontos: new Map(), historico, agora });
  assert.equal(sem.itens[0].estado, 'fila', 'sem mp4 e sem registro: fila');
  const postados = new Map([['v14', { quando: '2026-01-08T15:00:00.000Z', estado: 'publicado', historico: [] }], ['v17', { quando: '2026-02-01T15:00:00.000Z', estado: 'removido', historico: [] }]]);
  const com = lerSerie(d, { prontos: new Map(), historico, agora, postados });
  assert.deepEqual(com.itens.map(i => [i.video, i.estado, i.mp4]), [['v14', 'com-video', false], ['v15', 'fila', false], ['v16', 'andamento', false], ['v17', 'com-video', false], ['v18', 'com-video', true]]);
  assert.equal(com.resumo.feitos, 3);
});

test('postados: programar, publicar sozinho na data, remover e programar de novo (com histórico)', () => {
  const { d, motor } = serieFalsa(), agora = new Date(2026, 0, 10, 15, 0);
  marcarPostado(motor, 'v15', '2026-01-08 12:00', 'programado', agora);   // já passou: conta como publicado
  marcarPostado(motor, 'v17', '2026-01-11 12:00', 'programado', agora);
  marcarPostado(motor, 'v14', '2026-01-09 19:00', 'publicado', agora);
  let r = lerSerie(d, { prontos: new Map([['v15', 'Um'], ['v17', 'Três']]), agora }).resumo.youtube;
  assert.equal(r.total, 3); assert.equal(r.publicados, 2); assert.equal(r.programados, 1); assert.deepEqual(r.proximo, { video: 'v17', quando: dataPostagem('2026-01-11 12:00') });
  assert.deepEqual(r.livres, [new Date(2026, 0, 10, 19, 0).toISOString(), new Date(2026, 0, 11, 19, 0).toISOString()], 'o 11 às 12:00 já está ocupado');
  marcarPostado(motor, 'v15', null, 'removido', agora);
  r = lerSerie(d, { prontos: new Map(), agora }).resumo.youtube;
  assert.deepEqual(r.removidos, ['v15']); assert.equal(r.total, 2);
  // falta programar: os sem registro e o removido; prontos para programar são só os feitos (o v16 ainda está em produção)
  assert.equal(r.faltam, 3); assert.deepEqual(r.aProgramar, ['v15', 'v18']);
  assert.equal(linhaDoQueFalta(d, { prontos: new Map(), agora }), 'faltam programar: 3 de 5 (no YouTube: 2) · prontos para programar (2): v15, v18 · ainda em produção ou na fila: 1');
  assert.equal(linhaDoQueFalta(path.join(d, 'nao-existe')), null);
  marcarPostado(motor, 'v15', '2026-01-10 19:00', 'programado', agora);
  const v15 = lerPostados(motor).get('v15');
  assert.equal(v15.estado, 'programado'); assert.deepEqual(v15.historico.map(h => h.estado), ['programado', 'removido']);
  const it = lerSerie(d, { prontos: new Map(), agora }).itens.find(i => i.video === 'v15');
  assert.equal(it.youtube.vezes, 2); assert.deepEqual(lerSerie(d, { prontos: new Map(), agora }).resumo.youtube.removidos, []);
  marcarPostado(motor, 'v14', null, 'desmarcar', agora); assert.equal(lerPostados(motor).has('v14'), false);
  assert.throws(() => marcarPostado(motor, 'x1', '2026-01-01 12:00'), /vídeo inválido/);
  assert.throws(() => marcarPostado(motor, 'v1', 'amanhã'), /data inválida/);
  assert.throws(() => marcarPostado(motor, 'v1', '2026-01-01 12:00', 'apagado'), /estado inválido/);
});

test('etapas: marcada vale; sem marcação sai dos arquivos; pronto some da produção', () => {
  const { d, motor } = serieFalsa(), agora = new Date('2026-01-10T12:00:00Z');
  marcarEtapa(motor, 'v16', 'revisao', `rodada 1 em ${os.homedir()}/x`, agora);
  marcarEtapa(motor, 'v18', 'auditoria', '', agora);   // sem passagem: entra em produção pela marcação
  const s = lerSerie(d, { prontos: new Map([['v15', 'Um']]), agora });
  const p = v => s.itens.find(i => i.video === v);
  assert.deepEqual([p('v16').producao.etapa, p('v16').producao.porcento, p('v16').producao.marcada], ['revisao', 80, true]);
  assert.ok(!p('v16').producao.nota.includes(os.homedir()), 'a nota sai sem caminho da máquina');
  assert.equal(p('v18').estado, 'andamento'); assert.equal(p('v18').producao.porcento, 40);
  assert.equal(p('v15').producao, null);
  marcarEtapa(motor, 'v16', 'limpar'); assert.equal(lerEtapas(motor).has('v16'), false);
  assert.throws(() => marcarEtapa(motor, 'v16', 'pronta'), /etapa inválida/);
  assert.equal(etapaDosArquivos({ handoff: 'REPROVADO r1' }), 'correcao');
  assert.equal(etapaDosArquivos({ handoff: 'APROVADO' }), 'aprovado');
  assert.equal(etapaDosArquivos({ temMain: true, mainMs: 2, mp4Ms: 3 }), 'render');
  assert.equal(etapaDosArquivos({ temMain: true, mainMs: 3, mp4Ms: 2 }), 'construindo');
  assert.deepEqual(Object.values(ETAPAS), [...Object.values(ETAPAS)].sort((a, b) => a - b), 'as porcentagens crescem com as etapas');
});
