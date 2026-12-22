// O andamento da série (video-biblia/serie.mjs) numa pasta falsa: áudios, vídeos, commits "vN:" e passagens (ESTADO-HANDOFF.md).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { lerRodada, lerRodadasFechadas, novaRodada, linhaDoQueFalta, lerSerie, prontosDoGit, andamentos, exportar, limpar, urlDaCopia, historicoDoGit, ritmo, marcarPostado, lerPostados, horariosLivres, dataPostagem, marcarEtapa, lerEtapas, etapaDosArquivos, ETAPAS } from '../video-biblia/serie.mjs';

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

// ——— as rodadas da série ———
/** A série falsa com tudo feito e com data no YouTube (a rodada completa). */
function serieCompleta() {
  const { d, motor } = serieFalsa(), prontos = new Map([14, 15, 16, 17, 18].map(n => [`v${n}`, `Título ${n}`]));
  fs.rmSync(path.join(motor, 'historias', '012-davi', 'ESTADO-HANDOFF.md'));
  for (const [i, n] of [14, 15, 16, 17, 18].entries()) marcarPostado(motor, `v${n}`, `2026-01-${10 + i} 12:00`);
  return { d, motor, deps: { prontos, historico: { inicio: '2026-01-01T00:00:00Z', datas: new Map([...prontos.keys()].map(v => [v, '2026-01-09T00:00:00Z'])) } } };
}

test('rodada: sem serie/rodada.json é a rodada 1 desde o áudio 0, e arquivo estragado não derruba', () => {
  const { d, motor } = serieFalsa();
  assert.deepEqual(lerRodada(motor), { numero: 1, inicio: null, deAudio: 0, producaoDesde: null });
  const s = lerSerie(d, { prontos: new Map(), historico: { inicio: null, datas: new Map() } });
  assert.deepEqual({ numero: s.rodada.numero, deAudio: s.rodada.deAudio, proximoAudio: s.rodada.proximoAudio }, { numero: 1, deAudio: 0, proximoAudio: 15 });
  assert.deepEqual(s.anteriores, []);
  fs.mkdirSync(path.join(motor, 'serie', 'rodadas'), { recursive: true });
  fs.writeFileSync(path.join(motor, 'serie', 'rodada.json'), '{ quebrado'); fs.writeFileSync(path.join(motor, 'serie', 'rodadas', '01.json'), 'x'); fs.writeFileSync(path.join(motor, 'serie', 'rodadas', 'nota.txt'), '');
  assert.equal(lerRodada(motor).numero, 1); assert.deepEqual(lerRodadasFechadas(motor), []);
  fs.writeFileSync(path.join(motor, 'serie', 'rodada.json'), JSON.stringify({ numero: 2, inicio: 'ontem', deAudio: -1 }));
  assert.equal(lerRodada(motor).numero, 1, 'deAudio inválido: vale a rodada 1');
});

test('rodada: o andamento mostra só os áudios da rodada atual, com o início e o ritmo dela', () => {
  const { d, motor } = serieFalsa(), agora = new Date('2026-01-10T12:00:00Z');
  fs.mkdirSync(path.join(motor, 'serie'), { recursive: true });
  fs.writeFileSync(path.join(motor, 'serie', 'rodada.json'), JSON.stringify({ numero: 2, inicio: '2026-01-08T00:00:00Z', deAudio: 13 }));
  const s = lerSerie(d, { prontos: new Map([['v15', 'Um'], ['v17', 'Três']]), historico: { inicio: '2026-01-01T00:00:00Z', datas: new Map([['v17', '2026-01-09T00:00:00Z'], ['v15', '2026-01-09T00:00:00Z']]) }, agora });
  assert.deepEqual(s.itens.map(i => [i.audio, i.video, i.estado]), [[13, 'v17', 'pronto'], [14, 'v18', 'com-video']]);
  assert.equal(s.resumo.total, 2); assert.equal(s.resumo.inicio, '2026-01-09T00:00:00.000Z', 'o tempo conta do primeiro sinal de produção da rodada (o commit do v17), não do 1º commit do motor');
  assert.equal(s.resumo.ritmo.ultimos7, 1, 'o pronto da rodada anterior (v15) não entra no ritmo');
  assert.deepEqual(s.rodada, { numero: 2, inicio: '2026-01-08T00:00:00.000Z', deAudio: 13, proximoAudio: 15, pendencias: ['2 sem data no YouTube'] });
  fs.writeFileSync(path.join(motor, 'serie', 'rodada.json'), JSON.stringify({ numero: 3, inicio: '2026-01-09T00:00:00Z', deAudio: 15 }));
  const z = lerSerie(d, { prontos: new Map([['v15', 'Um']]), historico: { inicio: '2026-01-01T00:00:00Z', datas: new Map() }, agora });
  assert.equal(z.itens.length, 0);
  assert.deepEqual({ ...z.resumo, youtube: null, ritmo: null }, { total: 0, prontos: 0, andamento: 0, comVideo: 0, fila: 0, ultimoPronto: null, buracos: [], feitos: 0, porcento: 0, inicio: null, youtube: null, ritmo: null });
  assert.equal(z.rodada.inicio, '2026-01-09T00:00:00.000Z', 'a rodada sabe quando foi aberta, mas sem vídeo em produção o tempo não conta');
  assert.deepEqual(z.resumo.youtube.aProgramar, []); assert.equal(z.resumo.youtube.faltam, 0);
  assert.deepEqual(z.rodada.pendencias, ['ainda não tem narrações']); assert.equal(z.rodada.proximoAudio, 15);
});

test('rodada nova: recusa a que não acabou; --forcar fecha assim mesmo', () => {
  const { d, motor } = serieFalsa(), deps = { prontos: new Map([['v15', 'Um']]), historico: { inicio: null, datas: new Map() } };
  assert.throws(() => novaRodada(d, deps), /ainda não acabou \(1 em andamento; 1 na fila; 5 sem data no YouTube\)/);
  assert.equal(fs.existsSync(path.join(motor, 'serie', 'rodada.json')), false, 'a recusa não escreve nada');
  assert.equal(fs.readFileSync(path.join(d, 'ESTADO-FILA.md'), 'utf8'), '# fila');
  const r = novaRodada(d, { ...deps, forcar: true });
  assert.equal(r.rodada.numero, 2); assert.deepEqual(lerRodadasFechadas(motor)[0].resumo, { total: 5, prontos: 1, comVideo: 2, andamento: 1, fila: 1, feitos: 3 });
  assert.throws(() => novaRodada(path.join(os.tmpdir(), 'nao-existe-serie-xyz')), /não achei/);
});

test('rodada nova: guarda o retrato, zera o andamento, continua a numeração e não apaga nada', () => {
  const { d, motor, deps } = serieCompleta(), agora = new Date('2026-01-12T15:00:00Z');   // v14 e v15 já saíram; v16 sai às 12:00 locais deste dia
  marcarEtapa(motor, 'v16', 'revisao', 'sobrou');
  const antes = lerSerie(d, { ...deps, agora, etapas: new Map() }); assert.deepEqual(antes.rodada.pendencias, []); assert.equal(antes.resumo.total, 5);
  assert.throws(() => novaRodada(d, { ...deps, agora, etapas: new Map(), fecha: 7 }), /a rodada atual é a 1, não a 7/);
  const postadosAntes = fs.readFileSync(path.join(motor, 'serie', 'postados.json'), 'utf8'), arquivos = fs.readdirSync(path.join(d, 'audio', 'batepapo')).length;
  const r = novaRodada(d, { ...deps, agora, etapas: new Map(), fecha: 1 });
  assert.deepEqual(r, { fechada: { numero: 1, total: 5, de: 'v14', ate: 'v18', arquivo: 'serie/rodadas/01.json' }, rodada: { numero: 2, inicio: agora.toISOString(), deAudio: 15 } });
  // o que ficou no disco
  const f = JSON.parse(fs.readFileSync(path.join(motor, 'serie', 'rodadas', '01.json'), 'utf8'));
  assert.deepEqual({ numero: f.numero, inicio: f.inicio, fim: f.fim, deAudio: f.deAudio, ateAudio: f.ateAudio, resumo: f.resumo }, { numero: 1, inicio: '2026-01-01T00:00:00.000Z', fim: agora.toISOString(), deAudio: 10, ateAudio: 14, resumo: { total: 5, prontos: 5, comVideo: 0, andamento: 0, fila: 0, feitos: 5 } });
  assert.deepEqual(f.itens[0], { audio: 10, video: 'v14', slug: 'hist10', titulo: 'Título 14', estado: 'pronto' });
  assert.deepEqual(lerRodada(motor), { numero: 2, inicio: agora.toISOString(), deAudio: 15, producaoDesde: null });
  assert.equal(fs.readFileSync(path.join(motor, 'serie', 'etapas.json'), 'utf8'), '{}\n', 'as etapas da rodada fechada saem');
  assert.equal(fs.readFileSync(path.join(motor, 'serie', 'postados.json'), 'utf8'), postadosAntes, 'o registro do YouTube não muda');
  assert.equal(fs.readdirSync(path.join(d, 'audio', 'batepapo')).length, arquivos, 'nenhum áudio é apagado');
  assert.equal(fs.readFileSync(path.join(d, 'ESTADO-FILA-rodada-01.md'), 'utf8'), '# fila', 'a passagem antiga fica guardada');
  const passagem = fs.readFileSync(path.join(d, 'ESTADO-FILA.md'), 'utf8');
  assert.match(passagem, /^# Estado da fila: rodada 2 da série/); assert.match(passagem, /a partir do número 015/); assert.match(passagem, /primeiro vídeo desta rodada é o v19/);
  assert.match(passagem, /fechou com 5 vídeos \(v14 a v18\)/); assert.ok(!passagem.includes(os.homedir()), 'sem caminho da máquina');
  // o andamento depois: zero, com a rodada 1 em "anteriores" e o YouTube dela de agora
  const s = lerSerie(d, { ...deps, agora });
  assert.equal(s.itens.length, 0); assert.equal(s.resumo.total, 0); assert.equal(s.resumo.porcento, 0); assert.equal(s.resumo.inicio, null, 'rodada vazia: o tempo fica parado');
  assert.deepEqual(s.rodada, { numero: 2, inicio: agora.toISOString(), deAudio: 15, proximoAudio: 15, pendencias: ['ainda não tem narrações'] });
  assert.equal(s.anteriores.length, 1);
  const a = s.anteriores[0], prog = a.itens.filter(i => i.youtube.estado === 'programado').map(i => i.video);
  assert.deepEqual({ numero: a.numero, total: a.total, feitos: a.feitos, publicados: a.youtube.publicados, programados: a.youtube.programados, removidos: a.youtube.removidos }, { numero: 1, total: 5, feitos: 5, publicados: 5 - prog.length, programados: prog.length, removidos: [] });
  assert.ok(prog.includes('v18') && !prog.includes('v14'), 'a agenda da rodada fechada continua saindo');
  assert.equal(a.youtube.proximo.video, prog[0]); assert.equal(a.youtube.ate, a.itens[4].youtube.quando);
  // os horários livres pulam o que a rodada fechada já ocupou
  assert.ok(!s.resumo.youtube.livres.includes(a.youtube.ate));
  // a rodada vazia não fecha; com narração nova, ela entra sozinha na fila com o número seguinte
  assert.throws(() => novaRodada(d, { ...deps, agora }), /a rodada 2 ainda não tem narrações/);
  fs.writeFileSync(path.join(d, 'audio', 'batepapo', '015_nova.mp3'), '');
  const n = lerSerie(d, { ...deps, agora });
  assert.deepEqual(n.itens.map(i => [i.audio, i.video, i.estado]), [[15, 'v19', 'fila']]); assert.equal(n.rodada.proximoAudio, 16);
  // a cópia pública leva a rodada e as anteriores
  const c = exportar(d, { ...deps, agora }); assert.equal(c.rodada.numero, 2); assert.equal(c.anteriores[0].itens.length, 5);
});

test('rodada nova: o tempo só conta quando o primeiro vídeo entra em produção, e a hora fica gravada uma vez', () => {
  const { d, motor, deps } = serieCompleta(), aberta = new Date('2026-01-12T15:00:00Z'), le = () => JSON.parse(fs.readFileSync(path.join(motor, 'serie', 'rodada.json'), 'utf8'));
  // rodada 1 (sem rodada.json): marcar etapa não cria o arquivo
  marcarEtapa(motor, 'v16', 'revisao', '', aberta); assert.equal(fs.existsSync(path.join(motor, 'serie', 'rodada.json')), false);
  novaRodada(d, { ...deps, agora: aberta, etapas: new Map() });
  for (const n of [15, 16]) fs.writeFileSync(path.join(d, 'audio', 'batepapo', `0${n}_nova${n}.mp3`), '');
  const parado = lerSerie(d, { ...deps, agora: new Date('2026-01-20T00:00:00Z') });
  assert.equal(parado.resumo.total, 2); assert.equal(parado.resumo.inicio, null, 'narrações na fila ainda não são produção'); assert.equal(parado.rodada.inicio, aberta.toISOString());
  // etapa de um vídeo da rodada anterior não liga o contador; "limpar" também não
  marcarEtapa(motor, 'v18', 'correcao', 'refazendo um antigo', new Date('2026-01-20T01:00:00Z')); marcarEtapa(motor, 'v19', 'limpar', '', new Date('2026-01-20T02:00:00Z'));
  assert.equal(le().producaoDesde, undefined);
  // a primeira etapa de um vídeo desta rodada liga, e as seguintes não mexem na hora
  marcarEtapa(motor, 'v19', 'planos', 'maestro', new Date('2026-01-21T10:00:00Z')); marcarEtapa(motor, 'v20', 'planos', '', new Date('2026-01-22T10:00:00Z')); marcarEtapa(motor, 'v19', 'render', '', new Date('2026-01-23T10:00:00Z'));
  assert.deepEqual(le(), { numero: 2, inicio: aberta.toISOString(), deAudio: 15, producaoDesde: '2026-01-21T10:00:00.000Z' });
  const s = lerSerie(d, { ...deps, agora: new Date('2026-01-24T00:00:00Z') });
  assert.equal(s.resumo.inicio, '2026-01-21T10:00:00.000Z'); assert.equal(s.rodada.inicio, aberta.toISOString()); assert.equal(s.resumo.andamento, 2);
  // sem a hora gravada (etapas marcadas por um motor antigo), vale a etapa marcada mais antiga dos vídeos da rodada
  fs.writeFileSync(path.join(motor, 'serie', 'rodada.json'), JSON.stringify({ numero: 2, inicio: aberta.toISOString(), deAudio: 15 }));
  assert.equal(lerSerie(d, { ...deps, agora: new Date('2026-01-24T00:00:00Z') }).resumo.inicio, '2026-01-22T10:00:00.000Z');
  // e a rodada fechada guarda quando foi aberta
  marcarEtapa(motor, 'v19', 'limpar'); marcarEtapa(motor, 'v20', 'limpar');
  for (const n of [19, 20]) marcarPostado(motor, `v${n}`, `2026-02-${n} 12:00`);
  const r3 = novaRodada(d, { ...deps, prontos: new Map([...deps.prontos, ['v19', 'A'], ['v20', 'B']]), agora: new Date('2026-01-25T00:00:00Z') });
  assert.equal(r3.rodada.numero, 3); assert.equal(lerRodadasFechadas(motor)[1].inicio, aberta.toISOString());
});
