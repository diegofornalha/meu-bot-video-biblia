// node probe.mjs <t,t,...> <expr>  → render(t) com ?teste=nenhum e avalia expr (window.__ev)
import path from 'path';
const L = process.env.HOME + '/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/page.mjs';
const { openDemo, closeServer } = await import(L);
const { browser, page } = await openDemo(path.resolve('/Users/meu-box/Desktop/vídeos/motor/historias/145-natanael'), { w: 1080, h: 1920, warnings: true, q: 'teste=nenhum' });
for (const t of process.argv[2].split(',').map(Number)) { const r = await page.evaluate(t => window.AUDIT(t), t); console.log(t, r.cena, JSON.stringify(r.foco.map(q => [q.k, q.xmin && +q.xmin.toFixed(2), q.xmax && +q.xmax.toFixed(2), q.alt && +q.alt.toFixed(3)])), (r.caixas || []).slice(0, 6).join(' | ').slice(0, 600)); if (process.argv[3]) console.log('   ', await page.evaluate(e => JSON.stringify(window.__ev(e)), process.argv[3])); }
await browser.close(); closeServer();
