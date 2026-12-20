// node busca.mjs <t> <cands.json> : prepara o quadro t (AUDIT) e mede cada câmera candidata (cam.js do scratchpad)
import path from 'path'; import fs from 'fs';
const L = process.env.HOME + '/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/page.mjs';
const { openDemo, closeServer } = await import(L);
const { browser, page } = await openDemo(path.resolve('/Users/meu-box/Desktop/vídeos/motor/historias/145-natanael'), { w: 1080, h: 1920, warnings: true, q: 'teste=nenhum' });
const S = '/private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/v146/';
const code = fs.readFileSync(S + (process.env.CAMJS || 'cam.js'), 'utf8');
for (const [t, cands] of JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))) { await page.evaluate(t => window.AUDIT(t), t);
  const r = await page.evaluate(([c, cs]) => window.__ev(`(()=>{ const CANDS = ${JSON.stringify(cs)}; return ${c}; })()`), [code, cands]);
  for (const x of r) console.log(t, JSON.stringify(x)); }
await browser.close(); closeServer();
