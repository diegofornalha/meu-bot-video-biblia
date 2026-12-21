// [170] node partes/sonda170.mjs t1,t2,… [teste]: quem está visível em cada quadro (x do pé e y do topo na tela, NDC) e as caixas da AUDIT
const L = process.env.HOME + '/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/page.mjs';
const { openDemo, closeServer } = await import(L);
const dir = decodeURIComponent(new URL('..', import.meta.url).pathname);
const { browser, page } = await openDemo(dir, { w: 1080, h: 1920, warnings: true, q: process.argv[3] ? 'teste=' + process.argv[3] : '' });
for (const t of process.argv[2].split(',').map(Number)) console.log(t, JSON.stringify(await page.evaluate(t => { const r = window.AUDIT(t);
  const vis = window._ev(`Object.entries(cards).filter(([k,c])=>c.m.visible).map(([k,c])=>{const P=c.m.position,T=topoCartao(k),a=proj(P.x,P.y,P.z),b=proj(T.x,T.y,T.z);return k+'@'+a[0].toFixed(2)+'/'+b[1].toFixed(2)})`);
  return { cena: r.cena, vis, caixas: r.caixas.slice(0, 8), foco: r.foco.map(q => q.k + ':' + (q.alt * 100).toFixed(0) + '% x[' + (q.xmin ?? 0).toFixed(2) + ',' + (q.xmax ?? 0).toFixed(2) + ']') }; }, t)));
await browser.close(); closeServer();
