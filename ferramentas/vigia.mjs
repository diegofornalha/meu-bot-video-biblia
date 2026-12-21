#!/usr/bin/env node
// Vigia da produção: uma linha no stdout para cada coisa que pede atenção (ou que anda), para quem acompanha de fora.
// Não manda nada ao app e não mexe em arquivo nenhum: só lê o diário do maestro, o git, as pastas de trabalho e o
// controle local do app (endereço e chave lidos de ~/.claude.json na hora, nunca impressos).
//
//   node ferramentas/vigia.mjs            vigia até ser encerrado
//   node ferramentas/vigia.mjs --uma      uma passada e sai (para conferir)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const MOTOR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHAT = path.join(os.homedir(), '.cache', 'videos-biblia-chat');
const DIARIO = path.join(CHAT, 'maestro.log');
const ESTADO = path.join(CHAT, 'maestro.json');
const MCP = 'meu-bot-compartilhado-staging';
const UMA = process.argv.includes('--uma');

const PASSO_MS = 60_000;          // uma passada por minuto
const PARADO_MS = 20 * 60_000;    // nenhum arquivo mudou nesse tempo: avisa
const MAESTRO_MS = 8 * 60_000;    // o maestro roda de 3 em 3 min: mais que isso sem rodar, avisa
const SEM_CONVERSA = 4;           // passadas seguidas sem nenhuma conversa de vídeo trabalhando

const hora = () => new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
const diz = (t) => process.stdout.write(`${hora()} ${t}\n`);
const min = (ms) => Math.round(ms / 60000);

/* ---------- controle do app ---------- */
let SRV = null;
function servidor() {
  const cfg = JSON.parse(fs.readFileSync(path.join(os.homedir(), '.claude.json'), 'utf8'));
  let s = (cfg.mcpServers || {})[MCP];
  if (!s) for (const p of Object.values(cfg.projects || {})) { if (p.mcpServers && p.mcpServers[MCP]) { s = p.mcpServers[MCP]; break; } }
  if (!s || !s.url) throw new Error('controle do app não configurado');
  return s;
}
async function app(nome, argumentos = {}) {
  SRV = SRV || servidor();
  const r = await fetch(SRV.url, {
    method: 'POST', signal: AbortSignal.timeout(20000),
    headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream', ...(SRV.headers || {}) },
    body: JSON.stringify({ jsonrpc: '2.0', id: Date.now(), method: 'tools/call', params: { name: nome, arguments: argumentos } }),
  });
  const j = await r.json();
  if (j.error || j.result.isError) throw new Error('o app recusou');
  const texto = (j.result.content || []).map((c) => c.text || '').join('');
  try { return JSON.parse(texto); } catch (_) { return texto; }
}

/* ---------- o que mudou desde a passada anterior ---------- */
let lido = fs.existsSync(DIARIO) ? fs.statSync(DIARIO).size : 0;
function diarioNovo() {
  if (!fs.existsSync(DIARIO)) return [];
  const tam = fs.statSync(DIARIO).size;
  if (tam < lido) lido = 0;
  if (tam === lido) return [];
  const fd = fs.openSync(DIARIO, 'r'); const buf = Buffer.alloc(tam - lido);
  fs.readSync(fd, buf, 0, buf.length, lido); fs.closeSync(fd); lido = tam;
  return buf.toString('utf8').split('\n').map((l) => l.trim()).filter(Boolean).map((l) => l.replace(/^\S+Z\s+/, ''));
}

const prontosVistos = new Set(prontos());
function prontos() {
  try {
    const out = execFileSync('git', ['-C', MOTOR, 'log', '-400', '--format=%s'], { encoding: 'utf8' });
    return out.split('\n').filter((s) => /^v\d+:/.test(s));
  } catch (_) { return []; }
}

/** O arquivo mais novo nas pastas de trabalho (dois níveis): quando foi mexido. */
function ultimaMexida() {
  let novo = 0;
  for (const raiz of [CHAT, path.join(MOTOR, 'historias')]) {
    let dirs = []; try { dirs = fs.readdirSync(raiz, { withFileTypes: true }); } catch (_) { continue; }
    for (const d of dirs) {
      const p = path.join(raiz, d.name);
      if (/^maestro\./.test(d.name)) continue; // o próprio maestro não conta como produção
      try {
        const st = fs.statSync(p); if (st.mtimeMs > novo) novo = st.mtimeMs;
        if (!d.isDirectory()) continue;
        for (const f of fs.readdirSync(p)) { try { const m = fs.statSync(path.join(p, f)).mtimeMs; if (m > novo) novo = m; } catch (_) { /* sumiu */ } }
      } catch (_) { /* sumiu */ }
    }
  }
  return novo;
}

/* ---------- a passada ---------- */
const ep = { parado: false, maestro: false, pausado: false, limite: false, app: 0, semConversa: 0, avisouSemConversa: false };
let versao = null;

async function passada() {
  const agora = Date.now();
  for (const l of diarioNovo()) diz(`maestro: ${l}`);

  for (const s of prontos()) { if (!prontosVistos.has(s)) { prontosVistos.add(s); diz(`PRONTO ${s}`); } }

  const mexida = ultimaMexida();
  if (mexida > 0 && agora - mexida > PARADO_MS) { if (!ep.parado) { ep.parado = true; diz(`PARADO: nenhum arquivo dos vídeos muda há ${min(agora - mexida)} min`); } }
  else if (ep.parado) { ep.parado = false; diz('voltou a andar: os arquivos dos vídeos estão mudando de novo'); }

  let st = null; try { st = JSON.parse(fs.readFileSync(ESTADO, 'utf8')); } catch (_) { /* sem estado */ }
  if (st) {
    const rodada = Date.parse(st.ultimaRodada || '') || 0;
    if (rodada && agora - rodada > MAESTRO_MS) { if (!ep.maestro) { ep.maestro = true; diz(`MAESTRO PARADO: não roda há ${min(agora - rodada)} min`); } }
    else if (ep.maestro) { ep.maestro = false; diz('o maestro voltou a rodar'); }
    if (Boolean(st.pausado) !== ep.pausado) { ep.pausado = Boolean(st.pausado); diz(ep.pausado ? 'MAESTRO PAUSADO depois de erro de envio' : 'o maestro saiu da pausa'); }
    if (Boolean(st.limite) !== ep.limite) { ep.limite = Boolean(st.limite); diz(ep.limite ? 'LIMITE: as contas do app bateram o limite; o maestro vai sondando' : 'o limite das contas liberou'); }
  }

  try {
    const a = await app('app');
    if (ep.app >= 2) diz('o app voltou a responder');
    ep.app = 0;
    if (versao !== null && a.versao !== versao) diz(`APP ATUALIZOU: ${versao} -> ${a.versao}`);
    versao = a.versao;
    const cs = ((await app('conversas_listar')).conversas || []).filter((c) => /^Vídeo v\d+ /.test(c.titulo || '') && !c.arquivada);
    const ocupadas = cs.filter((c) => c.ocupada).length;
    if (ocupadas === 0) { if (++ep.semConversa >= SEM_CONVERSA && !ep.avisouSemConversa) { ep.avisouSemConversa = true; diz(`NENHUMA CONVERSA de vídeo trabalhando há ${ep.semConversa} min (${cs.length} abertas)`); } }
    else { if (ep.avisouSemConversa) diz(`as conversas voltaram a trabalhar (${ocupadas})`); ep.semConversa = 0; ep.avisouSemConversa = false; }
    return { versao, conversas: cs.length, ocupadas };
  } catch (_) {
    if (++ep.app === 2) diz('APP FORA DO AR: o controle do app não responde');
    return { versao, conversas: null, ocupadas: null };
  }
}

if (UMA) {
  const r = await passada();
  diz(`conferência: app ${r.versao || '?'}, ${r.ocupadas ?? '?'} de ${r.conversas ?? '?'} conversas de vídeo trabalhando, última mexida há ${min(Date.now() - ultimaMexida())} min`);
} else {
  for (;;) { try { await passada(); } catch (e) { diz(`vigia: passada falhou (${String(e.message).slice(0, 80)})`); } await new Promise((r) => setTimeout(r, PASSO_MS)); }
}
