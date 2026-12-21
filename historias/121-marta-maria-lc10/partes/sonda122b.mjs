const L = process.env.HOME + '/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/page.mjs';
const { openDemo, closeServer } = await import(L);
const dir = decodeURIComponent(new URL('..', import.meta.url).pathname);
const { browser, page } = await openDemo(dir, { w: 1080, h: 1920, warnings: true, q: process.argv[3] ? 'teste=' + process.argv[3] : '' });
for (const t of process.argv[2].split(',').map(Number)) console.log(t, JSON.stringify(await page.evaluate(t => { const r = window.AUDIT(t); return { cena: r.cena, cor: window.__cor(), mat: window.__mat('marta') }; }, t)));
await browser.close(); closeServer();
