// node p150.mjs <dir> <teste|nenhum> a b [passo] : imprime os campos [150] e as caixas
import path from 'path';
const L = process.env.HOME + '/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/page.mjs';
const { openDemo, closeServer } = await import(L);
const [, , d, T, a, b, p] = process.argv, st = +(p || 1 / 30);
const { browser, page } = await openDemo(path.resolve(d), { w: 1080, h: 1920, warnings: true, q: T && T !== 'nenhum' ? 'teste=' + T : '' });
for (let t = +a; t < +b; t += st) { const r = await page.evaluate(t => window.AUDIT(t), t);
  const o = {}; for (const k of ['cena', 'pele150', 'tu150', 'colunaParaiso', 'poca150', 'muda150']) if (r[k] !== undefined) o[k] = r[k];
  const cx = (r.caixas || []).filter(s => /PELE|VIRA|OLHA|VOCÊ|PARAÍSO|ACOLHIDO|MUDA|SOFRIMENTO/.test(s));
  console.log(t.toFixed(3), JSON.stringify(o), cx.join(' | ')); }
await browser.close(); closeServer();
