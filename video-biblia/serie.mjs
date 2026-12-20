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

/**
 * Lê a série. Devolve { ok, dir, itens, resumo, fila } — ou { ok: false, dir, erro } se a pasta não existe.
 * @param {string} dir a pasta da série
 * @param {{ prontos?: Map, andam?: Map }} [deps] para os testes
 */
export function lerSerie(dir, deps = {}) {
  const D = casa(dir || '~/Desktop/vídeos'), audios = path.join(D, 'audio', 'batepapo'), motor = path.join(D, 'motor');
  if (!fs.existsSync(audios)) return { ok: false, dir: D, erro: `não achei ${audios} neste computador` };
  const prontos = deps.prontos || prontosDoGit(motor), andam = deps.andam || andamentos(motor), hist = deps.historico || historicoDoGit(motor);
  const itens = []; let maisVelho = null;
  for (const f of lista(audios).sort()) {
    const x = /^(\d{1,4})_(.+)\.mp3$/.exec(f); if (!x) continue;
    const n = Number(x[1]), v = `v${n + 4}`;
    const mp4s = lista(path.join(D, 'video', v)).filter(a => a.endsWith('.mp4')), mp4 = mp4s.length > 0;
    for (const a of mp4s) { try { const t = fs.statSync(path.join(D, 'video', v, a)).mtimeMs; if (maisVelho === null || t < maisVelho) maisVelho = t; } catch {} }
    const a = andam.get(v), titulo = prontos.get(v);
    const estado = titulo !== undefined ? 'pronto' : a ? 'andamento' : mp4 ? 'com-video' : 'fila';
    itens.push({ audio: n, video: v, slug: x[2], mp4, estado, titulo: titulo ?? null, historia: a?.historia ?? null, handoff: a ? a.texto.slice(0, 1500) : null });
  }
  // o maior pronto e os buracos abaixo dele (sem commit e sem mp4, ou em andamento); "com-video" são os feitos antes do registro por commit
  const ps = itens.filter(i => i.estado === 'pronto'), topo = ps.length ? itens.indexOf(ps[ps.length - 1]) : -1;
  const buracos = itens.slice(itens.indexOf(ps[0] ?? itens[0]), topo + 1).filter(i => i.estado === 'andamento' || i.estado === 'fila').map(i => i.video);
  const conta = e => itens.filter(i => i.estado === e).length;
  const resumo = { total: itens.length, prontos: conta('pronto'), andamento: conta('andamento'), comVideo: conta('com-video'), fila: conta('fila'),
    ultimoPronto: ps.length ? ps[ps.length - 1].video : null, buracos };
  // feitos = prontos + feitos antes do registro; o início é o mais antigo entre o 1º commit do motor e o 1º mp4 da série
  resumo.feitos = resumo.prontos + resumo.comVideo; resumo.porcento = resumo.total ? Math.round((resumo.feitos / resumo.total) * 1000) / 10 : 0;
  const ini = [hist.inicio ? Date.parse(hist.inicio) : null, maisVelho].filter(x => x !== null && !Number.isNaN(x));
  resumo.inicio = ini.length ? new Date(Math.min(...ini)).toISOString() : null;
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

// pelo terminal: node video-biblia/serie.mjs exportar <pasta-da-série> <saída.json>
if (process.argv[1] && fileURLToPath(import.meta.url) === fs.realpathSync(process.argv[1]) && process.argv[2] === 'exportar') {
  const r = exportar(process.argv[3]); if (!r.ok) { console.error(r.erro); process.exit(1); }
  fs.mkdirSync(path.dirname(process.argv[4]), { recursive: true }); fs.writeFileSync(process.argv[4], JSON.stringify(r, null, 1) + '\n');
  console.log(`${process.argv[4]}: ${r.resumo.prontos} prontos, ${r.resumo.andamento} em andamento, último ${r.resumo.ultimoPronto}`);
}
