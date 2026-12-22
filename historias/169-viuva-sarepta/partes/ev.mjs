// node ev.mjs <dir> "<expr com t>" t1 t2 ...  (abre com ?teste=dbg; avalia window.__ev depois de render(t))
import path from 'path';
const L = process.env.HOME + '/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/page.mjs';
const { openDemo, closeServer } = await import(L);
const dir = path.resolve(process.argv[2]), ex = process.argv[3], ts = process.argv.slice(4).map(Number);
const { browser, page } = await openDemo(dir, { w: 1080, h: 1920, warnings: false, q: 'teste=dbg' });
for (const t of ts) { const r = await page.evaluate(([t, ex]) => { window.render(t); return window.__ev(ex); }, [t, ex]); console.log(t, JSON.stringify(r)); }
await browser.close(); closeServer();
