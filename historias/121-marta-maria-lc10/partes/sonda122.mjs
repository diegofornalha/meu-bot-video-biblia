// [v122] node partes/sonda122.mjs t [teste]: o v do friso atrás de cada cartão visível no quadro t
const L = process.env.HOME + '/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/page.mjs';
const { openDemo, closeServer } = await import(L);
const dir = decodeURIComponent(new URL('..', import.meta.url).pathname);
const { browser, page } = await openDemo(dir, { w: 1080, h: 1920, warnings: true, q: process.argv[3] ? 'teste=' + process.argv[3] : '' });
for (const t of process.argv[2].split(',').map(Number)) console.log(t, JSON.stringify(await page.evaluate(t => { const r = window.AUDIT(t); return { cena: r.cena, v: ['marta', 'maria', 'jesus'].map(k => [k, window.__frisoV(k)]) }; }, t)));
await browser.close(); closeServer();
