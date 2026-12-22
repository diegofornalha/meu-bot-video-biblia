// ═════════ [176] as regras próprias desta história (cada uma com um caso que PRECISA falhar e um no LIMITE EXATO que não pode acusar: partes/testes.sh) ═════════
// a projeção na TELA em pixels (x da esquerda, y do alto) e a caixa na tela de um objeto 3D (os 8 cantos da caixa do mundo)
const SP176 = P => { const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; };
function caixaObj176(objs) { const b = new THREE.Box3(); for (const o of [].concat(objs)) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) return null;
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = SP176(V3(x, y, z)); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  return { x0, x1, y0, y1, mx: Math.min(x0, W - x1) / W, my: Math.min(y0, H - y1) / H, alt: (y1 - y0) / H }; }
// a caixa na tela de um PLANO (malha PlaneGeometry) pelos 4 cantos de verdade (o desenho, não a caixa do mundo)
function caixaPlano176(m) { const g = m.geometry.parameters, w = g.width / 2, h = g.height / 2; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (const [a, b] of [[-w, -h], [w, -h], [w, h], [-w, h]]) { const p = SP176(m.localToWorld(V3(a, b, 0))); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  return { x0, x1, y0, y1, mx: Math.min(x0, W - x1) / W, my: Math.min(y0, H - y1) / H, alt: (y1 - y0) / H, larg: (x1 - x0) / W }; }
const rgbHex176 = c => { const h = parseInt(String(c).replace('#', ''), 16); return [(h >> 16) & 255, (h >> 8) & 255, h & 255]; };   // o hex como está na tela (sRGB), sem a conversão linear do THREE.Color
const lumHex176 = c => { const [r, g, b] = rgbHex176(c); return 0.299 * r + 0.587 * g + 0.114 * b; };
// ═════════ [v181 r2] duas checagens de PIXEL no quadro renderizado (os bloqueantes 1 e 2 da revisão r1 passaram pela AUDIT porque ninguém olhava os pixels) ═════════
// (K24) a TINTA dentro da folha: o quadrilátero da folha na tela (os 4 cantos do plano, ampliado 15% em volta do centro); tinta = luminância < 50 com azul ≥ vermelho (o INK do
//   contorno; o castanho do desenho da folha tem vermelho > azul e não conta). inj = quantos pixels (não-tinta, de dentro) os casos de LIMITE pintam de tinta no buffer lido
const K24_MAX = 0.05;
function tintaFolha176(inj = 0) { const gl = R.getContext(), g = FOLHA176.geometry.parameters, w = g.width / 2 * 1.15, h = g.height / 2 * 1.15;
  const P = [[-w, -h], [w, -h], [w, h], [-w, h]].map(([a, b]) => SP176(FOLHA176.localToWorld(V3(a, b, 0))));
  const x0 = Math.max(0, Math.floor(Math.min(...P.map(p => p[0])))), x1 = Math.min(W - 1, Math.ceil(Math.max(...P.map(p => p[0])))), y0 = Math.max(0, Math.floor(Math.min(...P.map(p => p[1])))), y1 = Math.min(H - 1, Math.ceil(Math.max(...P.map(p => p[1]))));
  const bw = x1 - x0 + 1, bh = y1 - y0 + 1; if (bw < 2 || bh < 2) return null; const b = new Uint8Array(bw * bh * 4); gl.readPixels(x0, H - 1 - y1, bw, bh, gl.RGBA, gl.UNSIGNED_BYTE, b);
  const dentro = (x, y) => { let s = 0; for (let i = 0; i < 4; i++) { const [ax, ay] = P[i], [bx, by] = P[(i + 1) % 4], c = (bx - ax) * (y - ay) - (by - ay) * (x - ax); if (c !== 0) { if (s === 0) s = Math.sign(c); else if (Math.sign(c) !== s) return false; } } return true; };
  const tinta = i => 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2] < 50 && b[i + 2] >= b[i];
  let n = 0, N = 0; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (!dentro(x + 0.5, y + 0.5)) continue; N++; const i = ((y1 - y) * bw + (x - x0)) * 4;
    if (tinta(i)) n++; else if (inj > 0) { b[i] = 20; b[i + 1] = 20; b[i + 2] = 40; inj--; n++; } }
  return { n, N }; }
// (K25) a PEÇA SOLTA NO CÉU na borda: nas faixas de 40 px das bordas ESQUERDA e DIREITA, cada coluna desce do topo pelo céu azul (b > r + 30 e b > g); um trecho NÃO azul de ≥ 3 px
//   com céu azul logo ABAIXO (≥ 18 dos 20 px seguintes) é uma peça cortada pela borda flutuando no céu (o beiral da casa da r1: até 3248 px); soma > 100 px = ERRO
//   (100 px = um bloco de 10 × 10 px, o menor pedaço que já se lê como \"tábua\"; inj(b, S) = os casos de LIMITE pintam um bloco no buffer lido da borda esquerda)
const K25_MAX = 100;
function bordaSolta176(inj = null) { const gl = R.getContext(), S = 40, out = { n: 0, onde: [] };
  for (const [lado, xb] of [['esquerda', 0], ['direita', W - S]]) { const b = new Uint8Array(S * H * 4); gl.readPixels(xb, 0, S, H, gl.RGBA, gl.UNSIGNED_BYTE, b);
    if (inj && lado === 'esquerda') inj(b, S);
    const az = (x, y) => { const i = ((H - 1 - y) * S + x) * 4; return b[i + 2] > b[i] + 30 && b[i + 2] > b[i + 1]; };
    let n = 0, ya = 1e9, yb = -1;
    for (let x = 0; x < S; x++) { let y = 0; while (y < H && az(x, y)) y++; if (y >= H || y < 5) continue; let y2 = y; while (y2 < H && !az(x, y2)) y2++; let ab = 0; for (let k = y2; k < Math.min(H, y2 + 20); k++) if (az(x, k)) ab++;
      if (y2 < H && ab >= 18 && y2 - y >= 3) { n += y2 - y; ya = Math.min(ya, y); yb = Math.max(yb, y2); } }
    out.n += n; if (n) out.onde.push(`${lado}: ${n} px em y ${ya}–${yb}`); }
  return out; }
// (casos de LIMITE do K25) um bloco castanho de 10 colunas × 10 linhas (100 px) no céu da borda esquerda em y 300–309 (+1 px na coluna 0 no caso que precisa falhar)
const bloco176 = extra => (b, S) => { const pinta = (x, y) => { const i = ((H - 1 - y) * S + x) * 4; b[i] = 150; b[i + 1] = 100; b[i + 2] = 60; };
  for (let x = 0; x < 10; x++) for (let y = 300; y < 310; y++) pinta(x, y); if (extra) pinta(0, 310); };
let K21_T = 54.00;   // o fim de "vento" (a folha já percorreu 1/3 da largura)
// [v181 r3 · c9] K26 (b) com a coluna à FRENTE do monte: a altura y (no mundo, no eixo da coluna) que aparece na tela na altura MÉDIA dos dois bancos de nuvem (bissecção),
//   e a margem (fração da largura) entre a faixa x da coluna ali (o raio dela nessa altura) e as bordas de dentro dos bancos. A luz sai do rasgo NA TELA.
function rasgoY176(cl, cr) { const L = _luzDesce, cy = (cl.y0 + cl.y1 + cr.y0 + cr.y1) / 4; let a = 0, b = LUZ176_H; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (SP176(V3(L.x, m, L.z))[1] > cy) a = m; else b = m; } return (a + b) / 2; }
function rasgoM176(cl, cr) { const L = _luzDesce, y = rasgoY176(cl, cr), rr = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), rl = raioLuz176(y),
  a = SP176(V3(L.x - rr.x * rl, y, L.z - rr.z * rl)), b = SP176(V3(L.x + rr.x * rl, y, L.z + rr.z * rl)); return Math.min(Math.min(a[0], b[0]) - cl.x1, cr.x0 - Math.max(a[0], b[0])) / W; }
// [v181 r3 · c9 · bloqueante 1a; regras 42/61/91] K27 (b) o CONTRASTE da poça medido nos pixels: a luminância média do chão logo à frente do pé de cada cartão (0,4 m para a câmera,
//   dentro da poça) menos a do chão a UMA LARGURA DE CARTÃO para fora da poça, na mesma linha (x do pé, para a câmera). Tem de ser ≥ 40 com a poça acesa por inteiro.
const K27_MIN = 40;
function lumChao176(P) { const gl = R.getContext(), s = SP176(P), x = Math.round(s[0]), y = Math.round(s[1]), r = 6; if (s[2] >= 1 || x < r || x > W - 1 - r || y < r || y > H - 1 - r) return null;
  const n = 2 * r + 1, b = new Uint8Array(n * n * 4); gl.readPixels(x - r, H - 1 - (y + r), n, n, gl.RGBA, gl.UNSIGNED_BYTE, b); let s2 = 0; for (let i = 0; i < b.length; i += 4) s2 += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; return s2 / (n * n); }
function pocaContraste176(k) { const m = cards[k].m, p = m.position, q = POCA176.position, ex = (p.x - q.x) / POCA176.scale.x; if (Math.abs(ex) >= 1) return null;
  const zb = q.z + POCA176.scale.y * Math.sqrt(1 - ex * ex), w = 0.9 * m.scale.x, li = lumChao176(V3(p.x, 0.05, p.z + 0.4)), lo = lumChao176(V3(p.x, 0.05, zb + w));
  return li == null || lo == null ? null : { li, lo, c: li - lo }; }
function auditoria176(res, vis) {
  // (K17 · regras 20/28/103 e o pedido "a luz que se abre e DESCE, sem sol/disco/auréola") "QUANDO TU DESCE": (a) a ponta de CIMA da coluna fica SEMPRE fora do quadro (a luz
  //   vem de fora: nunca um disco ou um sol dentro dele); (b) a FRENTE da luz começa FORA do quadro, acima da borda de cima; (c) quando chega ao pico, ela DESCEU na tela
  //   ≥ 15% da altura do quadro (da borda de cima, ou de onde começou, até o pico: o verbo "desce" se vê)
  if (_luzDesce && _luzDesce.o > 0.05) { const L = _luzDesce, top = proj(L.x, L.yTopo, L.z), q0 = proj(L.x, L.yb0, L.z), qp = proj(L.x, L.yPico, L.z);
    if (top[2] < 1 && top[1] <= 1) res.caixas.push(`LUZ QUE DESCE com a ponta de cima DENTRO do quadro (y ${top[1].toFixed(2)}: vira disco/sol, K17)`);
    if (q0[2] < 1 && q0[1] < 1 - 1e-9) res.caixas.push(`LUZ QUE DESCE começa DENTRO do quadro (a frente em y ${q0[1].toFixed(3)} < 1: não vem de fora, K17)`);
    if (L.k >= 0.999) { const d = (Math.min(1, q0[1]) - qp[1]) / 2; if (d < 0.15 - 1e-9) res.caixas.push(`LUZ QUE DESCE só ${(d * 100).toFixed(2)}% da altura na tela (< 15%: o "desce" não se vê, K17)`); } }
  // (K18 · conteúdo "sem violência", regras 29/185) "OS MONTES TREMEM": as PEDRAS que rolam ficam a ≥ 8 m (no chão) de qualquer cartão visível (nada cai perto de alguém)
  //   e INTEIRAS no quadro, a ≥ 3% das bordas de lado (o objeto do verbo não fica cortado: aviso de 21/12)
  if (_pedras) { _pedras.ps.forEach((P, i) => { if (!visivel(P)) return; for (const [k, c] of vis) { const d = Math.hypot(P.position.x - c.m.position.x, P.position.z - c.m.position.z);
      if (d < 8 - 1e-9) { res.caixas.push(`PEDRA ${i} rola a ${d.toFixed(3)} m de ${k} (< 8 m: cai perto de alguém, K18)`); break; } }
    if (_cena.startsWith('15')) { const cx = caixaObj176(P); if (cx && cx.mx < 0.03 - 1e-9) res.caixas.push(`PEDRA ${i} a ${(cx.mx * 100).toFixed(2)}% da borda de lado (< 3%: cortada, K18)`); } }); }
  // (K19 · regras 27/50) "FOGO PEGANDO NA MADEIRA": (a) o fogo só existe DEPOIS que a primeira FAÍSCA da luz chega à lenha (a ação divina vem antes da mudança);
  //   (b) no plano do fogo a ORIGEM (o pico com a luz) está no quadro; (c) na palavra "fogo" (37,52–37,84) as chamas têm ≥ 10% da altura do quadro
  if (_fogo176) { const F = _fogo176; if (F.kf > 0.001 && Math.round(_t * 30) < Math.round(F.tChega * 30)) res.caixas.push(`FOGO antes da FAÍSCA: as chamas aparecem em ${_t.toFixed(3)} s, a 1ª faísca chega em ${F.tChega.toFixed(3)} s (K19)`);
    if (_cena.startsWith('16')) { const q = proj(PICO.x, PICO.y, PICO.z); if (!(q[2] < 1 && Math.abs(q[0]) < 1 && Math.abs(q[1]) < 1)) res.caixas.push('FOGO: a ORIGEM da luz (o pico) fora do quadro (regra 50, K19)');
      if (_t >= 37.52 && _t <= 37.84) { const a = altObj(CHAMAS176); if (a < 0.10 - 1e-9) res.caixas.push(`FOGO pequeno na palavra: as chamas têm ${(a * 100).toFixed(2)}% da altura (< 10%, K19)`); } } }
  // (K20 · conteúdo "sem sangue", regras 8/55/107) "COISAS CERTAS MANCHADAS": (a) a cor da mancha nunca é vermelha (r − max(g, b) ≤ 40: barro, cinza, castanho);
  //   (b) a túnica tem ≥ 10% da altura do quadro e fica INTEIRA, a ≥ 5% das bordas; (c) a túnica se destaca da roupa de quem a olha (≥ 40 de luminância: regra 55)
  if (_mancha) { const [r, g, bb] = rgbHex176(_mancha.cor), mx = Math.max(g, bb);
    if (r - mx > 40 + 1e-9) res.caixas.push(`MANCHA avermelhada (r − max(g, b) = ${(r - mx).toFixed(0)} > 40: lê como sangue, K20)`);
    const cx = caixaPlano176(TUN_M); if (cx.alt < 0.10 - 1e-9) res.caixas.push(`TÚNICA pequena: ${(cx.alt * 100).toFixed(2)}% da altura (< 10%, K20)`);
    if (cx.mx < 0.05 - 1e-9 || cx.my < 0.05 - 1e-9) res.caixas.push(`TÚNICA a ${(Math.min(cx.mx, cx.my) * 100).toFixed(2)}% da borda (< 5%: cortada, K20)`);
    const dl = Math.abs(lumHex176(_mancha.fundo) - lumHex176(ELENCO[_mancha.k].manto)); if (dl < 40) res.caixas.push(`TÚNICA da cor da roupa de ${_mancha.k} (Δ luminância ${dl.toFixed(2)} < 40, regra 55, K20)`); }
  // (K21 · regras 10/27/29) "FOLHA NO VENTO": (a) a folha fica INTEIRA no quadro (≥ 2% das bordas) o plano todo; (b) até o fim de "vento" (54,00) ela já foi levada ≥ 1/3 da
  //   LARGURA do quadro, de lado, desde onde estava presa (o vento LEVA: não é só cair)
  if (_folha && FOLHA176.visible) { const cx = caixaPlano176(FOLHA176); if (cx.mx < 0.02 - 1e-9 || cx.my < 0.02 - 1e-9) res.caixas.push(`FOLHA a ${(Math.min(cx.mx, cx.my) * 100).toFixed(2)}% da borda (< 2%: cortada, K21)`);
    if (_t >= K21_T - 1e-9) { const a = proj(_folha.P0.x, _folha.P0.y, _folha.P0.z), b = proj(_folha.P.x, _folha.P.y, _folha.P.z), d = Math.abs(b[0] - a[0]) / 2;
      if (d < 1 / 3 - 1e-9) res.caixas.push(`FOLHA levada só ${(d * 100).toFixed(2)}% da largura (< 33,33%: o vento não a leva, K21)`); } }
  // (K22 · regras 10/38) "SAIR DO CAMINHO": no fim do plano quem anda está FORA do caminho de terra, ≥ 0,30 m além da borda dele (no chão)
  if (_saiCaminho && _saiCaminho.fim) { const d = _saiCaminho.z - _saiCaminho.borda; if (d < _saiCaminho.min - 1e-9) res.caixas.push(`CAMINHO: ${_saiCaminho.k} termina a ${d.toFixed(3)} m da borda (< ${_saiCaminho.min} m: não saiu do caminho, K22)`); }
  // (K23 · regras 13/28/68/132) "TU ESCONDEU TEU ROSTO": enquanto a luz se apaga (o < 0,98) a NUVEM cobre a coluna de lado a lado na tela (a faixa x da coluna DENTRO da
  //   faixa x da nuvem, na altura dela), a nuvem fica INTEIRA no quadro (≥ 2% das bordas) e longe das cabeças (a borda de baixo ≥ 3% da altura acima do topo da cabeça de cada um)
  if (_nuvemLuz && NUV176.visible) { const N = _nuvemLuz, cn = caixaObj176(NUV176);
    if (cn) { if (cn.mx < 0.02 - 1e-9 || cn.my < 0.02 - 1e-9) res.caixas.push(`NUVEM a ${(Math.min(cn.mx, cn.my) * 100).toFixed(2)}% da borda (< 2%: cortada, K23)`);
      for (const [k] of vis) { const T = SP176(topoCartao(k)); if (T[1] - cn.y1 < 0.03 * H - 1e-9) res.caixas.push(`NUVEM a ${((T[1] - cn.y1) / H * 100).toFixed(2)}% da altura do topo da cabeça de ${k} (< 3%, K23)`); }
      if (N.o < 0.98) { const C = CIL_G, P = C.G.position, rr = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), a = SP176(V3(P.x - rr.x * C.r, N.y, P.z - rr.z * C.r)), b = SP176(V3(P.x + rr.x * C.r, N.y, P.z + rr.z * C.r));
        const c0 = Math.min(a[0], b[0]), c1 = Math.max(a[0], b[0]), m = Math.min(c0 - cn.x0, cn.x1 - c1) / W;
        if (m < -1e-9) res.caixas.push(`NUVEM não cobre a luz que se apaga: a coluna passa ${(-m * 100).toFixed(2)}% da largura fora dela (K23)`); } } }
  // (K24 · bloqueante 1 da revisão v181 r1; regras 13/107) "FOLHA NO VENTO" sem CARTÃO ESCURO: a tinta dentro do quadrilátero da folha passa de 5% da área = ERRO
  //   (o casco de contorno de um plano que gira mostrava o verso como uma placa preta em volta da folha: 52 → 1697 px por quadro em 53,37–54,30 s)
  if (_folha && FOLHA176.visible) { let inj = 0; if (TESTE === 'folhaTinta5' || TESTE === 'folhaTinta5mais1') { const m0 = tintaFolha176(); inj = Math.floor(K24_MAX * m0.N) - m0.n + (TESTE === 'folhaTinta5mais1' ? 1 : 0); }
    const m = tintaFolha176(inj); if (m && m.n > Math.floor(K24_MAX * m.N)) res.caixas.push(`FOLHA com CARTÃO ESCURO: ${m.n} px de tinta em ${m.N} (${(m.n / m.N * 100).toFixed(2)}% > ${K24_MAX * 100}%, K24)`); }
  // (K25 · bloqueante 2 da revisão v181 r1; regras 68/138/181) PEÇA DE CENÁRIO SOLTA NO CÉU cortada pela borda (em todo quadro, de todo plano)
  { const inj = TESTE === 'bordaPeca100' ? bloco176(false) : TESTE === 'bordaPeca101' ? bloco176(true) : null, o = bordaSolta176(inj);
    if (o.n > K25_MAX) res.caixas.push(`PEÇA SOLTA NO CÉU na borda: ${o.n} px (> ${K25_MAX}: ${o.onde.join('; ')}) cortada pela borda (K25)`); }
  // (K26 · v181 r2 c6 · bloqueante 3; regras 28/50/103) "AS NUVENS SE ABREM": nos planos 15 e 16 (a) os DOIS bancos de nuvem ficam INTEIROS no quadro (≥ 2% das bordas); (b) quando a luz já passou da altura
  //   delas (a frente abaixo de 24 m), a COLUNA CABE NO RASGO: na altura média dos bancos (NUVL_YM) a faixa x da coluna (o raio da luz ali) fica ENTRE a borda de dentro do banco esquerdo e a do direito
  //   (a luz sai da abertura das nuvens: nunca de trás de uma nuvem, nunca um feixe que nasce do nada). Medido na tela, em pixels
  if (_ceuAbre && NUVL176.visible) { const cl = caixaObj176(NUVL_L), cr = caixaObj176(NUVL_R);
    if (cl && cr) { for (const [nome, c] of [['esquerdo', cl], ['direito', cr]]) if (c.mx < 0.02 - 1e-9 || c.my < 0.02 - 1e-9) res.caixas.push(`NUVEM do rasgo (${nome}) a ${(Math.min(c.mx, c.my) * 100).toFixed(2)}% da borda (< 2%: cortada, K26)`);
      if (_luzDesce && _luzDesce.o > 0.05 && rasgoY176(cl, cr) <= _luzDesce.yf + 1e-9 === false) { const m = rasgoM176(cl, cr);
        if (m < -1e-9) res.caixas.push(`NUVENS não abrem para a luz: a coluna passa ${(-m * 100).toFixed(4)}% da largura sobre a nuvem (a luz não sai do rasgo, K26)`); } } }
  // (K27 · v181 r2 c6 · regra 61) "A LUZ TOCA QUEM A RECEBE": com a poça de luz acesa (planos 15 e 16) cada cartão visível está DENTRO da elipse da poça (a distância normalizada do pé dele ao centro ≤ 1,0): a luz alcança a frente do povo
  if (POCA176.visible && POCA176.material.opacity > 0.05) for (const [k, c] of vis) { const p = c.m.position, q = POCA176.position, d = Math.hypot((p.x - q.x) / POCA176.scale.x, (p.z - q.z) / POCA176.scale.y);
    if (d > 1 + 1e-9) res.caixas.push(`POÇA DE LUZ não alcança ${k} (a ${d.toFixed(4)} do raio da poça: > 1,0: a luz não toca quem a recebe, K27)`);
    if (POCA176.material.opacity >= 0.999 && (_cena.startsWith('15') || _cena.startsWith('16'))) { const C = pocaContraste176(k);
      if (!C) res.caixas.push(`POÇA DE LUZ: o contraste no pé de ${k} não dá para medir (fora da poça ou do quadro, K27b)`);
      else { const c = TESTE === 'pocaContraste40' ? K27_MIN : TESTE === 'pocaContraste3999' ? K27_MIN - 0.01 : C.c; if (TESTE === 'pocaMede') res.caixas.push(`K27b-MEDE ${k} dentro ${C.li.toFixed(1)} fora ${C.lo.toFixed(1)} c ${C.c.toFixed(1)} px ${SP176(V3(cards[k].m.position.x, 0.05, cards[k].m.position.z + 0.4)).slice(0, 2).map(Math.round)}`);   /* só no caso de medida (diagnóstico) */
        if (c < K27_MIN - 1e-9) res.caixas.push(`POÇA DE LUZ sem contraste no pé de ${k}: ${c.toFixed(2)} (< ${K27_MIN}: o chão inteiro clareia, a poça não se vê, K27b)`); } } }
  // (K28 · v181 r2 c6 · regras 14/107) "AS PEDRAS ROLAM INTEIRAS E OPACAS": cada pedra visível dos planos 15/16 tem o material opaco (opacity 1, sem transparent) e NENHUMA poeira (fumaça) passa na frente dela
  //   (mais perto da câmera) sobre o centro dela na tela (a pedra "fantasma", semitransparente, das leituras do estranho)
  if (_pedras) _pedras.ps.forEach((P, i) => { if (!visivel(P)) return; const m = P.material; if (m.transparent || m.opacity < 1) res.caixas.push(`PEDRA ${i} translúcida (opacity ${m.opacity.toFixed(3)}${m.transparent ? ', transparent' : ''}): fantasma, K28`);
    const cP = SP176(P.position), dP = cam.position.distanceTo(P.position);
    for (const [nome, o] of _parts) { if (nome !== 'fumaça' || !visivel(o) || o.material.opacity < 0.05) continue; const w = o.getWorldPosition(new THREE.Vector3()), dq = cam.position.distanceTo(w), q = SP176(w), rpx = o.scale.x / 2 * H / (2 * dq * Math.tan(cam.fov * Math.PI / 360));
      if (dq < dP - 1e-9 && Math.hypot(cP[0] - q[0], cP[1] - q[1]) < rpx) res.caixas.push(`PEDRA ${i} coberta por poeira (fantasma: a fumaça passa na frente dela, K28)`); } });
}
