// [170] node partes/ev170.mjs t 'expr' : avalia expr na página depois de AUDIT(t) (ferramenta de ajuste)
const L = process.env.HOME + '/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/page.mjs';
const { openDemo, closeServer } = await import(L);
const dir = decodeURIComponent(new URL('..', import.meta.url).pathname);
const { browser, page } = await openDemo(dir, { w: 1080, h: 1920, warnings: true, q: '' });
const t = Number(process.argv[2]);
for (const ex of process.argv.slice(3)) console.log(JSON.stringify(await page.evaluate(([t, ex]) => { window.AUDIT(t); return window._ev(ex); }, [t, ex])));
await browser.close(); closeServer();
