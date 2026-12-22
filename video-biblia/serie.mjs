// O andamento da série de vídeos, lido só do disco (nada é escrito). A pasta da série (opção SERIE_DIR, padrão
// ~/Desktop/vídeos) tem audio/batepapo/NNN_slug.mp3, video/vN/*.mp4 e o motor (repositório git). O áudio NNN vira o
// vídeo v(NNN+4). Um vídeo está "pronto" quando o motor tem um commit cuja mensagem começa com "vN:". Está "em andamento"
// quando alguma história do motor tem um ESTADO-HANDOFF.md que cita o vN. O ESTADO-FILA.md da série vem junto, como texto.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const casa = p => String(p).replace(/^~(?=$|\/)/, os.homedir());
const ler = (f, max = 20000) => { try { return fs.readFileSync(f, 'utf8').slice(0, max); } catch { return null; } };
const lista = d => { try { return fs.readdirSync(d); } catch { return []; } };

/** Os commits "vN: título" do motor: Map vN → título (o mais recente de cada vN). */
export function prontosDoGit(motor) {
  const r = spawnSync('git', ['-C', motor, 'log', '--format=%s', '-n', '5000'], { encoding: 'utf8', timeout: 8000 });
  const m = new Map(); if (r.status !== 0) return m;
  for (const l of r.stdout.split('\n')) { const x = /^v(\d+):\s*(.*)$/.exec(l); if (x && !m.has(`v${x[1]}`)) m.set(`v${x[1]}`, x[2]); }
  return m;
}

/** As datas do motor: { inicio (1º commit), datas: Map vN → data do commit "vN:" mais recente }, em ISO. */
export function historicoDoGit(motor) {
  const r = spawnSync('git', ['-C', motor, 'log', '--format=%cI%x09%s', '-n', '5000'], { encoding: 'utf8', timeout: 8000 });
  const datas = new Map(); let inicio = null; if (r.status !== 0) return { inicio, datas };
  for (const l of r.stdout.split('\n')) { const [d, sub = ''] = l.split('\t'); if (!d) continue; inicio = d; const x = /^v(\d+):/.exec(sub); if (x && !datas.has(`v${x[1]}`)) datas.set(`v${x[1]}`, d); }
  return { inicio, datas };
}

/** O ritmo: prontos nos últimos 7 dias, por dia, e a previsão para o que falta (em dias), a partir de "agora". */
export function ritmo(datas, faltam, agora = new Date()) {
  const semana = [...datas.values()].filter(d => agora - new Date(d) <= 7 * 864e5 && new Date(d) <= agora).length;
  const porDia = Math.round((semana / 7) * 10) / 10;
  return { ultimos7: semana, porDia, diasParaAcabar: porDia > 0 ? Math.ceil(faltam / porDia) : null };
}

/** As histórias com ESTADO-HANDOFF.md: Map vN → { historia, texto }. O vN é o primeiro "vNNN" do arquivo. */
export function andamentos(motor) {
  const m = new Map(), hs = path.join(motor, 'historias');
  for (const h of lista(hs).sort()) {
    const t = ler(path.join(hs, h, 'ESTADO-HANDOFF.md'), 6000); if (!t) continue;
    const v = /\bv(\d{2,4})\b/.exec(t); if (v && !m.has(`v${v[1]}`)) m.set(`v${v[1]}`, { historia: h, texto: t });
  }
  return m;
}

// ——— o que já foi para o YouTube: serie/postados.json no motor ———
//   { "vN": { "quando": ISO, "estado": "programado"|"publicado"|"removido", "historico": [{ "quando", "estado", "ate" }] } }
// Quem posta (o chat da agenda) marca pelo terminal (veja o fim deste arquivo). Um vídeo removido do canal fica "removido"
// até ser programado de novo; a postagem anterior vai para o histórico. Sem link do vídeo: o repositório é público e o
// programado ainda é privado no canal.
export const ESTADOS_YT = ['programado', 'publicado', 'removido'];
export const HORARIOS = ['12:00', '19:00'];
const arqPostados = motor => path.join(motor, 'serie', 'postados.json');
const valido = x => x && !Number.isNaN(Date.parse(x.quando)) && ESTADOS_YT.includes(x.estado);
export function lerPostados(motor) {
  try { const j = JSON.parse(fs.readFileSync(arqPostados(motor), 'utf8')); return new Map(Object.entries(j).filter(([v, x]) => /^v\d+$/.test(v) && valido(x)).map(([v, x]) => [v, { ...x, historico: Array.isArray(x.historico) ? x.historico : [] }])); } catch { return new Map(); }
}
/** "AAAA-MM-DD HH:MM" (hora local desta máquina) ou ISO → ISO; null se não for data. */
export function dataPostagem(t) {
  const m = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{1,2}):(\d{2})$/.exec(String(t ?? '').trim());
  const d = m ? new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]) : new Date(String(t ?? ''));
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}
/**
 * Marca um vídeo no postados.json. estado: programado | publicado (com a data) | removido (a data é quando saiu do canal;
 * sem data, agora) | desmarcar (apaga o registro, para engano). Trocar a data ou o estado guarda o anterior no histórico.
 */
export function marcarPostado(motor, v, quando, estado = 'programado', agora = new Date()) {
  if (!/^v\d+$/.test(v || '')) throw new Error(`vídeo inválido: ${v} (use vNNN)`);
  const todos = Object.fromEntries(lerPostados(motor));
  if (estado === 'desmarcar') delete todos[v];
  else {
    if (!ESTADOS_YT.includes(estado)) throw new Error(`estado inválido: ${estado} (programado, publicado, removido ou desmarcar)`);
    const iso = quando ? dataPostagem(quando) : estado === 'removido' ? agora.toISOString() : null;
    if (!iso) throw new Error(`data inválida: ${quando} (use "AAAA-MM-DD HH:MM")`);
    const ant = todos[v], historico = ant ? [...ant.historico] : [];
    if (ant && (ant.quando !== iso || ant.estado !== estado)) historico.push({ quando: ant.quando, estado: ant.estado, ate: agora.toISOString() });
    todos[v] = { quando: iso, estado, ...(historico.length ? { historico } : {}) };
  }
  const ord = Object.fromEntries(Object.entries(todos).sort((a, b) => Number(a[0].slice(1)) - Number(b[0].slice(1))).map(([k, x]) => [k, x.historico?.length ? x : { quando: x.quando, estado: x.estado }]));
  fs.mkdirSync(path.dirname(arqPostados(motor)), { recursive: true }); fs.writeFileSync(arqPostados(motor), JSON.stringify(ord, null, 1) + '\n');
  return todos[v] ?? null;
}
/** Os próximos n horários livres (12:00 e 19:00, hora local), depois de agora e sem repetir um horário já usado. */
export function horariosLivres(postados, n = 1, agora = new Date()) {
  const usados = new Set([...postados.values()].filter(x => x.estado !== 'removido').map(x => new Date(x.quando).getTime()));
  const fora = []; const d = new Date(agora); d.setHours(0, 0, 0, 0);
  for (let i = 0; fora.length < n && i < 3650; i++) {
    for (const h of HORARIOS) { const [hh, mm] = h.split(':').map(Number), t = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i, hh, mm); if (t > agora && !usados.has(t.getTime()) && fora.length < n) fora.push(t.toISOString()); }
  }
  return fora;
}

// ——— a etapa de cada vídeo em produção: serie/etapas.json no motor, { "vN": { "etapa", "nota", "em" } } ———
// Quem produz marca com: node video-biblia/serie.mjs etapa vN <etapa> ["nota"]. Sem marcação, a etapa sai dos arquivos.
export const ETAPAS = { planos: 10, construindo: 25, auditoria: 40, render: 55, conferencias: 65, correcao: 70, revisao: 80, aprovado: 95 };
const arqEtapas = motor => path.join(motor, 'serie', 'etapas.json');
export function lerEtapas(motor) {
  try { return new Map(Object.entries(JSON.parse(fs.readFileSync(arqEtapas(motor), 'utf8'))).filter(([v, x]) => /^v\d+$/.test(v) && x && x.etapa in ETAPAS)); } catch { return new Map(); }
}
/** Marca a etapa (ou "limpar" para tirar). A nota é curta (rodada, o que falta) e vai para um repositório público. */
export function marcarEtapa(motor, v, etapa, nota = '', agora = new Date()) {
  if (!/^v\d+$/.test(v || '')) throw new Error(`vídeo inválido: ${v} (use vNNN)`);
  if (etapa !== 'limpar' && !(etapa in ETAPAS)) throw new Error(`etapa inválida: ${etapa} (${Object.keys(ETAPAS).join(', ')} ou limpar)`);
  const todos = Object.fromEntries(lerEtapas(motor));
  if (etapa === 'limpar') delete todos[v]; else todos[v] = { etapa, nota: limpar(String(nota || '')).slice(0, 160), em: agora.toISOString() };
  const ord = Object.fromEntries(Object.entries(todos).sort((a, b) => Number(a[0].slice(1)) - Number(b[0].slice(1))));
  fs.mkdirSync(path.dirname(arqEtapas(motor)), { recursive: true }); fs.writeFileSync(arqEtapas(motor), JSON.stringify(ord, null, 1) + '\n');
  return todos[v] ?? null;
}
/** Sem marcação: a etapa pelos arquivos (o texto da passagem, o main.js e o mp4). */
export function etapaDosArquivos({ handoff = '', temMain = false, mainMs = 0, mp4Ms = 0 }) {
  if (/\bAPROVADO\b/.test(handoff) && !/REPROVADO/.test(handoff)) return 'aprovado';
  if (/REPROVADO/i.test(handoff)) return 'correcao';
  if (mp4Ms && mainMs && mp4Ms >= mainMs) return 'render';
  if (temMain) return 'construindo';
  return 'planos';
}

/**
 * Lê a série. Devolve { ok, dir, itens, resumo, fila } — ou { ok: false, dir, erro } se a pasta não existe.
 * @param {string} dir a pasta da série
 * @param {{ prontos?: Map, andam?: Map }} [deps] para os testes
 */
export function lerSerie(dir, deps = {}) {
  const D = casa(dir || '~/Desktop/vídeos'), audios = path.join(D, 'audio', 'batepapo'), motor = path.join(D, 'motor');
  if (!fs.existsSync(audios)) return { ok: false, dir: D, erro: `não achei ${audios} neste computador` };
  const etapas = deps.etapas || lerEtapas(motor);
  const postados = deps.postados || lerPostados(motor), agoraYt = deps.agora || new Date();
  const prontos = deps.prontos || prontosDoGit(motor), andam = deps.andam || andamentos(motor), hist = deps.historico || historicoDoGit(motor);
  const itens = []; let maisVelho = null;
  for (const f of lista(audios).sort()) {
    const x = /^(\d{1,4})_(.+)\.mp3$/.exec(f); if (!x) continue;
    const n = Number(x[1]), v = `v${n + 4}`;
    const mp4s = lista(path.join(D, 'video', v)).filter(a => a.endsWith('.mp4')), mp4 = mp4s.length > 0;
    for (const a of mp4s) { try { const t = fs.statSync(path.join(D, 'video', v, a)).mtimeMs; if (maisVelho === null || t < maisVelho) maisVelho = t; } catch {} }
    const a = andam.get(v), titulo = prontos.get(v);
    // Postado é feito: depois de ir para o YouTube a pasta do mp4 pode ser movida ou apagada sem o vídeo voltar para a fila.
    const p = postados.get(v);
    const estado = titulo !== undefined ? 'pronto' : a ? 'andamento' : mp4 || p ? 'com-video' : 'fila';
    const youtube = p ? { quando: p.quando, estado: p.estado === 'programado' && new Date(p.quando) <= agoraYt ? 'publicado' : p.estado, vezes: p.historico.filter(h => h.estado !== 'removido').length + 1, historico: p.historico } : null;
    let producao = null;
    if (titulo === undefined && (a || etapas.has(v))) {
      const e = etapas.get(v), mt = f => { try { return fs.statSync(f).mtimeMs; } catch { return 0; } };
      const mainMs = a ? mt(path.join(motor, 'historias', a.historia, 'main.js')) : 0, mp4Ms = Math.max(0, ...mp4s.map(f => mt(path.join(D, 'video', v, f))));
      const etapa = e ? e.etapa : etapaDosArquivos({ handoff: a?.texto || '', temMain: mainMs > 0, mainMs, mp4Ms });
      producao = { etapa, porcento: ETAPAS[etapa], nota: e?.nota || '', em: e?.em || new Date(Math.max(mainMs, mp4Ms) || Date.now()).toISOString(), marcada: !!e };
    }
    itens.push({ audio: n, video: v, slug: x[2], mp4, estado: producao && estado !== 'andamento' ? 'andamento' : estado, producao, titulo: titulo ?? null, historia: a?.historia ?? null, handoff: a ? a.texto.slice(0, 1500) : null, youtube });
  }
  // o maior pronto e os buracos abaixo dele (sem commit, sem mp4 e não postado, ou em andamento); "com-video" são os feitos antes do registro por commit
  const ps = itens.filter(i => i.estado === 'pronto'), topo = ps.length ? itens.indexOf(ps[ps.length - 1]) : -1;
  const buracos = itens.slice(itens.indexOf(ps[0] ?? itens[0]), topo + 1).filter(i => i.estado === 'andamento' || i.estado === 'fila').map(i => i.video);
  const conta = e => itens.filter(i => i.estado === e).length;
  const resumo = { total: itens.length, prontos: conta('pronto'), andamento: conta('andamento'), comVideo: conta('com-video'), fila: conta('fila'),
    ultimoPronto: ps.length ? ps[ps.length - 1].video : null, buracos };
  // feitos = prontos + feitos antes do registro; o início é o mais antigo entre o 1º commit do motor e o 1º mp4 da série
  resumo.feitos = resumo.prontos + resumo.comVideo; resumo.porcento = resumo.total ? Math.round((resumo.feitos / resumo.total) * 1000) / 10 : 0;
  const ini = [hist.inicio ? Date.parse(hist.inicio) : null, maisVelho].filter(x => x !== null && !Number.isNaN(x));
  resumo.inicio = ini.length ? new Date(Math.min(...ini)).toISOString() : null;
  // o YouTube: quantos já saíram, quantos esperam a data, o próximo a sair e o último dia já marcado
  // (os removidos esperam data nova: entram antes dos vídeos novos, nos próximos horários livres)
  const yt = itens.filter(i => i.youtube), no = e => yt.filter(i => i.youtube.estado === e), prog = no('programado').sort((a, b) => a.youtube.quando.localeCompare(b.youtube.quando));
  const rem = no('removido').map(i => i.video), vivos = yt.filter(i => i.youtube.estado !== 'removido');
  // o que ainda falta ir para o YouTube: os sem registro e os removidos; "aProgramar" são os já feitos (dá para programar hoje),
  // o resto de "faltam" ainda está em produção ou na fila
  const semData = itens.filter(i => !i.youtube || i.youtube.estado === 'removido'), aProgramar = semData.filter(i => i.estado === 'pronto' || i.estado === 'com-video').map(i => i.video);
  resumo.youtube = { total: no('publicado').length + prog.length, publicados: no('publicado').length, programados: prog.length, removidos: rem, proximo: prog.length ? { video: prog[0].video, quando: prog[0].youtube.quando } : null,
    ate: vivos.length ? vivos.map(i => i.youtube.quando).sort().pop() : null, livres: horariosLivres(postados, Math.max(2, rem.length), agoraYt), faltam: semData.length, aProgramar };
  resumo.ritmo = ritmo(hist.datas, resumo.andamento + resumo.fila, deps.agora || new Date());
  return { ok: true, dir: D, itens, resumo, fila: ler(path.join(D, 'ESTADO-FILA.md')) };
}

// ——— a cópia pública (serie/andamento.json no repositório): para ver o andamento numa máquina sem a pasta da série ———
const HOME_RE = new RegExp(`${os.homedir().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=/|$)`, 'g');
/** Tira caminhos e nomes da máquina de um texto (a cópia vai para um repositório público). */
export function limpar(t) {
  return String(t ?? '').replace(/\/(?:private\/)?tmp\/claude-\d+\/\S*/g, '<rascunho>').replace(HOME_RE, '~').replace(/\/Users\/[^/\s]+/g, '~').replace(/\/home\/[^/\s]+/g, '~');
}
/** O retrato da série para publicar: o mesmo de lerSerie, sem caminhos da máquina, com a hora. */
export function exportar(dir, deps = {}) {
  const s = lerSerie(dir, deps); if (!s.ok) return s;
  return { ...s, dir: '~/Desktop/vídeos', fonte: 'copia', geradoEm: (deps.agora || new Date()).toISOString(),
    itens: s.itens.map(i => ({ ...i, handoff: i.handoff === null ? null : limpar(i.handoff) })), fila: s.fila === null ? null : limpar(s.fila) };
}
/** A URL crua do serie/andamento.json no GitHub, a partir do endereço do repositório (o origem.json do módulo). */
export function urlDaCopia(repoUrl) {
  const m = /github\.com[/:]([\w.-]+)\/([\w.-]+?)(?:\.git)?\/?$/.exec(String(repoUrl || ''));
  return m ? `https://raw.githubusercontent.com/${m[1]}/${m[2]}/main/serie/andamento.json` : null;
}

// pelo terminal:
//   node video-biblia/serie.mjs exportar <pasta-da-série> <saída.json>
//   node video-biblia/serie.mjs postado vN "AAAA-MM-DD HH:MM" [programado|publicado]   (no motor desta cópia)
//   node video-biblia/serie.mjs postado vN removido ["AAAA-MM-DD HH:MM"]            (saiu do canal; espera data nova)
//   node video-biblia/serie.mjs postado vN desmarcar                                (apaga o registro, para engano)
//   node video-biblia/serie.mjs etapa vN <planos|construindo|auditoria|render|conferencias|correcao|revisao|aprovado|limpar> ["nota"]
//   node video-biblia/serie.mjs postados                                            (a lista, os removidos e os próximos horários livres)
//   node video-biblia/serie.mjs faltam                                              (quantos faltam programar no YouTube e quais já estão prontos)
const naLinha = process.argv[1] && fileURLToPath(import.meta.url) === fs.realpathSync(process.argv[1]);
const MOTOR_AQUI = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
if (naLinha && process.argv[2] === 'postado') {
  try {
    const [, , , v, a3, a4] = process.argv, [quando, estado] = ['removido', 'desmarcar'].includes(a3) ? [a4, a3] : [a3, a4 || 'programado'];
    const r = marcarPostado(MOTOR_AQUI, v, quando, estado);
    console.log(r ? `${v}: ${r.estado} em ${new Date(r.quando).toLocaleString('pt-BR')}${r.historico ? ` (antes: ${r.historico.map(h => `${h.estado} ${new Date(h.quando).toLocaleString('pt-BR')}`).join('; ')})` : ''}` : `${v}: desmarcado`);
  } catch (e) { console.error(e.message); process.exit(2); }
}
if (naLinha && process.argv[2] === 'etapa') {
  try { const [, , , v, etapa, nota] = process.argv, r = marcarEtapa(MOTOR_AQUI, v, etapa, nota); console.log(r ? `${v}: ${r.etapa} (${ETAPAS[r.etapa]}%)${r.nota ? ` · ${r.nota}` : ''}` : `${v}: etapa tirada`); }
  catch (e) { console.error(e.message); process.exit(2); }
}
/** A linha do que falta ir para o YouTube (a mesma conta do painel), ou null se a pasta da série não está nesta máquina. */
export function linhaDoQueFalta(dir, deps = {}) {
  const s = lerSerie(dir, deps); if (!s.ok) return null;
  const y = s.resumo.youtube, resto = y.faltam - y.aProgramar.length;
  return `faltam programar: ${y.faltam} de ${s.resumo.total} (no YouTube: ${y.total}) · prontos para programar (${y.aProgramar.length}): ${y.aProgramar.join(', ') || 'nenhum'} · ainda em produção ou na fila: ${resto}`;
}
if (naLinha && process.argv[2] === 'faltam') {
  const l = linhaDoQueFalta(process.env.VIDEOS_DIR || path.dirname(MOTOR_AQUI)); if (l === null) { console.error('não achei a pasta da série nesta máquina'); process.exit(1); }
  console.log(l);
}
if (naLinha && process.argv[2] === 'postados') {
  const ps = lerPostados(MOTOR_AQUI), rem = [...ps].filter(([, x]) => x.estado === 'removido').map(([v]) => v);
  for (const [v, x] of ps) console.log(`${v}\t${x.estado}\t${new Date(x.quando).toLocaleString('pt-BR')}${x.historico.length ? `\t(${x.historico.length} antes)` : ''}`);
  console.log(`removidos esperando data nova: ${rem.join(', ') || 'nenhum'}`);
  console.log(`próximos horários livres: ${horariosLivres(ps, Math.max(4, rem.length)).map(t => new Date(t).toLocaleString('pt-BR')).join(' · ')}`);
  const falta = linhaDoQueFalta(process.env.VIDEOS_DIR || path.dirname(MOTOR_AQUI)); if (falta !== null) console.log(falta);
}
if (naLinha && process.argv[2] === 'exportar') {
  const r = exportar(process.argv[3]); if (!r.ok) { console.error(r.erro); process.exit(1); }
  fs.mkdirSync(path.dirname(process.argv[4]), { recursive: true }); fs.writeFileSync(process.argv[4], JSON.stringify(r, null, 1) + '\n');
  console.log(`${process.argv[4]}: ${r.resumo.prontos} prontos, ${r.resumo.andamento} em andamento, último ${r.resumo.ultimoPronto}`);
}
