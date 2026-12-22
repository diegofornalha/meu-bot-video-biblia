// node sonda.mjs <dir> t1 t2 ... : AUDIT(t) resumido (cena, foco com x e altura, caixas, objChave) — [169] diagnóstico
import path from 'path';
const L = process.env.HOME + '/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/page.mjs';
const { openDemo, closeServer } = await import(L);
const dir = path.resolve(process.argv[2]), ts = process.argv.slice(3).map(Number);
const { browser, page } = await openDemo(dir, { w: 1080, h: 1920, warnings: true, q: process.env.TESTE ? 'teste=' + process.env.TESTE : '' });
for (const t of ts) { let r; try { r = await page.evaluate(t => window.AUDIT(t), t); } catch (e) { console.log(`${t.toFixed(2)} ERRO ${String(e.message).split("\n")[0]}`); continue; }
  const foco = (r.foco || []).map(q => q.invisivel ? `${q.k}:INV` : `${q.k}[${q.xmin.toFixed(2)},${q.xmax.toFixed(2)}] ${(q.alt * 100).toFixed(0)}%${q.bloq ? ' bloq ' + q.bloq : ''}${q.yTopo > 1 ? ' CABEÇA' : ''}`).join(' ');
  const cx = [...new Set([...(r.caixas || []), ...(r.particulas || []), ...(r.dentro || [])])];
  console.log(`${t.toFixed(2)} ${r.cena} | ${foco}${r.objChave ? ` | obj ${r.objChave.nome} ${(r.objChave.alt * 100).toFixed(0)}%` : ''}\n     ${cx.join(' | ') || '-'}`); }
await browser.close(); closeServer();
