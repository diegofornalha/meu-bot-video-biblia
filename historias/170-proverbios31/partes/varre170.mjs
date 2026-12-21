// [170] node partes/varre170.mjs a b passo 'expr' [teste] : avalia expr depois de AUDIT(t) em cada quadro de a a b (ferramenta de ajuste)
const L = process.env.HOME + '/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/page.mjs';
const { openDemo, closeServer } = await import(L);
const dir = decodeURIComponent(new URL('..', import.meta.url).pathname);
const [a, b, p, ex, te] = process.argv.slice(2);
const { browser, page } = await openDemo(dir, { w: 1080, h: 1920, warnings: true, q: te ? 'teste=' + te : '' });
const out = await page.evaluate(([a, b, p, ex]) => { const o = []; for (let t = a; t < b - 1e-9; t += p) { window.AUDIT(t); o.push(t.toFixed(3) + ' ' + JSON.stringify(window._ev(ex))); } return o; }, [+a, +b, +p, ex]);
console.log(out.join('\n'));
await browser.close(); closeServer();
