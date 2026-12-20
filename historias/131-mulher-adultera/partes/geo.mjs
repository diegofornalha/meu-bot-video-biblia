// node partes/geo.mjs <dir> t1,t2,...  → por plano: quem está desenhado e, de cada um do LUG, a extensão na tela (x de −0,5 a +0,5 m, y do pé e do topo 1,92) [131: ajuste de câmera]
import path from 'path';
const L = process.env.HOME + '/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/page.mjs';
const { openDemo, closeServer } = await import(L);
const { browser, page } = await openDemo(path.resolve(process.argv[2]), { w: 1080, h: 1920, warnings: true, q: 'teste=geo' });
for (const t of process.argv[3].split(',').map(Number)) { await page.evaluate(t => window.render(t), t);
  console.log(await page.evaluate(t => window.__ev(`(()=>{ const Rr = camR(), o = [_cena + ' @' + ${t} + ' ang ' + angCam().toFixed(0) + ' vis ' + Object.keys(cards).filter(k => cards[k].m.visible).join(',')];
    for (const k of Object.keys(LUG)) { const [x, z] = posTodos(k, _t); const a = proj(x - Rr.x * 0.5, 0.9, z - Rr.z * 0.5), b = proj(x + Rr.x * 0.5, 0.9, z + Rr.z * 0.5), h = proj(x, 1.92, z), f = proj(x, 0, z);
      const xa = Math.min(a[0], b[0]), xb = Math.max(a[0], b[0]); if (xb < -1.2 || xa > 1.2 || a[2] >= 1) continue; o.push('   ' + k + ' x ' + xa.toFixed(2) + '..' + xb.toFixed(2) + ' pé ' + f[1].toFixed(2) + ' topo ' + h[1].toFixed(2)); }
    return o.join('\\n'); })()`), t)); }
await browser.close(); closeServer();
