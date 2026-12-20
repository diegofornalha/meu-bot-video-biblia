// ═════════ [110] AUDIT de 110/119 (a parte GERAL, que vale para esta história: ajoelhado, mão × cabelo/barba desenhado, mão encostada em outro cartão, margem da borda,
//   Jesus nunca bravo, arco do portão atrás da cabeça). As regras só da cananeia (migalhas, cachorrinho, clamor, silêncio, despacho, fé, cura) saíram junto com a cena.
//   Cada regra com um caso em testeQuebra que PRECISA falhar: lista em historias/124-mateus16-chaves/partes/testes.sh ═════════
// [revisão v104 · regra 199, de 103] os pixels (na tela) do cabelo, da barba, do véu e do turbante do cartão k: a cor EXATA da peça (± 10 por canal; o contorno de tinta fica de fora)
function pixelsCabelo(k) { const c = cards[k], D = ELENCO[k], q = c.q, cores = [D.cabelo, D.barba, D.capuz, D.turbante].filter(Boolean).map(h => { const x = new THREE.Color(h).getHex(); return [x >> 16 & 255, x >> 8 & 255, x & 255]; });
  if (!cores.length) return []; const u0 = 20, u1 = 580, v0 = 40, v1 = 700, x0 = Math.floor((u0 + 100) * q), y0 = Math.floor(v0 * q), w = Math.ceil((u1 - u0) * q), h = Math.ceil((v1 - v0) * q), img = c.g.getImageData(x0, y0, w, h).data, out = [];
  for (let v = v0; v < v1; v += 4) for (let u = u0; u < u1; u += 4) { const px = Math.min(w - 1, Math.round((u + 100) * q) - x0), py = Math.min(h - 1, Math.round(v * q) - y0), i = (py * w + px) * 4; if (img[i + 3] < 200) continue;
    if (!cores.some(([r, g, b]) => Math.abs(img[i] - r) <= 10 && Math.abs(img[i + 1] - g) <= 10 && Math.abs(img[i + 2] - b) <= 10)) continue;
    const P = doCartao(k, u, v), s = proj(P.x, P.y, P.z); if (s[2] < 1) out.push([(s[0] + 1) / 2 * W, (1 - s[1]) / 2 * H]); }
  return out; }
// [revisão v111] o ponto Pw do vão do portão é VISTO pela câmera? (o primeiro objeto visível no raio, fora os cartões e o céu, é o próprio vão escuro)
const _rcA = new THREE.Raycaster(), _cardSet = new Set();
function arcoVisto(Pw) { if (!_cardSet.size) Object.values(cards).forEach(c => _cardSet.add(c.m)); const o = cam.position, dir = Pw.clone().sub(o), L = dir.length(); _rcA.set(o, dir.normalize()); _rcA.far = L + 0.05;
  for (const h of _rcA.intersectObjects(scene.children, true)) { const m = h.object; if (!m.isMesh || _cardSet.has(m) || m === ceu || (m.material && m.material.transparent)) continue;
    let v = true; for (let p = m; p; p = p.parent) if (!p.visible) { v = false; break; } if (!v) continue;
    return !!(m.material && m.material.color && m.material.color.getHex() === 0x4a3020); }
  return false; }
const _migAnt = {}, _ajH = {};   // por QUADRO (round(t·30)): a altura de cada migalha e o aj de quem ajoelha (a AUDIT roda auditoria() 2× no mesmo t: compara com o quadro f − 1, nunca com o mesmo)
function auditoria110(res, vis) {
  const vk = vis.map(([k]) => k);
  // (V1 · de 106, regras 1/53/57/196 + pedido) AJOELHADA só com a câmera a ≥ 35° E com o MARCADOR (as solas à mostra); SENTADO é proibido (de frente lê em pé)
  for (const k of vk) { const po = _pose[k] || {};
    if ((po.sd || 0) > 0.01) res.caixas.push(`${k} SENTADO (regra 196: de frente lê em pé)`);
    if ((po.aj || 0) > 0.5) { const a = angCam(); if (a < 35) res.caixas.push(`${k} AJOELHADO com a câmera a ${a.toFixed(0)}° (< 35°: regras 1/57)`); if (!po.solas) res.caixas.push(`${k} AJOELHADO sem o marcador (as solas à mostra: regra 53)`); } }
  //   (V1b · regra 2) o AJOELHAR é animado: aj muda no máximo 0,25 por quadro (nada de troca por limiar); antes de _ajoelha.a ela está de pé, depois de _ajoelha.b de joelhos
  if (_ajoelha && cards[_ajoelha.k].m.visible) { const aj = (_pose[_ajoelha.k] || {}).aj || 0, f = Math.round(_t * 30);
    if (_t > _ajoelha.b + 0.05 && aj < 0.99) res.caixas.push(`AJOELHA: ${_ajoelha.k} ainda não está de joelhos depois de ${_ajoelha.b}`);
    const P = _ajH[f - 1]; if (P && P.cena === _cena && Math.abs(aj - P.aj) > 0.25) res.caixas.push(`AJOELHA de ${_ajoelha.k} SALTA ${Math.abs(aj - P.aj).toFixed(2)} num quadro (regra 2)`);
    _ajH[f] = { cena: _cena, aj }; }
  // (V8b · regra 199 · W13p de 103) a MÃO a ≥ 3% da largura do cabelo/barba/véu DESENHADO (os pixels da cor exata da peça, lidos no canvas), em pixels da TELA, para TODOS os cartões
  for (const [k] of vis) { const po = _pose[k], D = ELENCO[k]; if (!po || !po.arms || po.luz || po.frente || !D) continue; const pts = pixelsCabelo(k); if (!pts.length) continue;
    const s0 = poseCartao(k, 300, 400), s1 = poseCartao(k, 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao, Hm = poseCartao(k, u, v), q = proj(Hm.x, Hm.y, Hm.z), hx = (q[0] + 1) / 2 * W, hy = (1 - q[1]) / 2 * H;
      const rH = po.palmas === true || po.palmas === (sd < 0 ? 'e' : 'd') ? 64 * (po.palmasK ?? 1) : (po.concha === true || po.concha === (sd < 0 ? 'e' : 'd')) ? 40 : 19;
      let dm = 1e9; for (const [x, y] of pts) { const dd = (x - hx) ** 2 + (y - hy) ** 2; if (dd < dm) dm = dd; }
      const d = Math.sqrt(dm) - (rH + 8) * esc; if (d < 0.03 * W) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(d / W * 100).toFixed(1)}% do cabelo/barba DESENHADO (< 3%: regra 199)`); break; } } }
  // (V9 · de 106, regras 154/185/195) MÃO ENCOSTADA EM OUTRO CARTÃO: qualquer ponto da mão DESENHADA a menos de 3% da largura do contorno DESENHADO de outro cartão (alfa do canvas)
  { const SP = (Pw) => { const q = proj(Pw.x, Pw.y, Pw.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; }, LIM = 0.03 * W;
    const mapa = o => { const s0 = SP(doCartao(o, 300, 500)), su = SP(doCartao(o, 400, 500)), sv = SP(doCartao(o, 300, 600)), a = [su[0] - s0[0], su[1] - s0[1]], b = [sv[0] - s0[0], sv[1] - s0[1]], det = a[0] * b[1] - a[1] * b[0];
      return { fwd: (u, v) => [s0[0] + a[0] * (u - 300) / 100 + b[0] * (v - 500) / 100, s0[1] + a[1] * (u - 300) / 100 + b[1] * (v - 500) / 100],
        inv: (x, y) => { const dx = x - s0[0], dy = y - s0[1]; return [300 + 100 * (dx * b[1] - dy * b[0]) / det, 500 + 100 * (a[0] * dy - a[1] * dx) / det]; }, pxu: Math.hypot(...a) / 100 }; };
    const dist = (o, M, x, y, R) => { const c = cards[o], q = c.q, [u, v] = M.inv(x, y), ru = R / M.pxu + 2, cx0 = Math.max(0, Math.floor((u - ru + 100) * q)), cy0 = Math.max(0, Math.floor((v - ru) * q)),
        cx1 = Math.min(800 * q, Math.ceil((u + ru + 100) * q)), cy1 = Math.min(1000 * q, Math.ceil((v + ru) * q)); if (cx1 <= cx0 || cy1 <= cy0) return R;
      const st = Math.max(1, Math.floor(q)), d = c.g.getImageData(cx0, cy0, cx1 - cx0, cy1 - cy0).data, wdt = cx1 - cx0; let dIn = R, dOut = R, dentro = false;
      { const iu = Math.floor((u + 100) * q) - cx0, iv = Math.floor(v * q) - cy0; if (iu >= 0 && iv >= 0 && iu < wdt && iv < cy1 - cy0) dentro = d[(iv * wdt + iu) * 4 + 3] > 40; }
      for (let j = 0; j < cy1 - cy0; j += st) for (let i = 0; i < wdt; i += st) { const op = d[(j * wdt + i) * 4 + 3] > 40, [px, py] = M.fwd((cx0 + i) / q - 100, (cy0 + j) / q), e = Math.hypot(px - x, py - y);
        if (op) dIn = Math.min(dIn, e); else dOut = Math.min(dOut, e); }
      return dentro ? -dOut : dIn; };
    for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
      for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao, lado = sd < 0 ? 'e' : 'd', pal = po.palmas === true || po.palmas === lado, con = po.concha === true || po.concha === lado;
        const pts = pal ? [[0, 0], [-19, 0], [19, 0], [0, -64 * (po.palmasK ?? 1)], [-19, -32], [19, -32]] : con ? [[0, 0], [-48, -12], [48, -12], [0, 30], [0, -24], [-24, 14], [24, 14]] : [[0, 0], [-23, 0], [23, 0], [0, -23], [0, 23]];
        const S = pts.map(([du, dv]) => SP(poseCartao(k, u + du, v + dv))); if (S.some(s => s[2] >= 1) || S.every(s => s[0] < 0 || s[0] > W || s[1] < 0 || s[1] > H)) continue;
        const bx = [Math.min(...S.map(s => s[0])), Math.max(...S.map(s => s[0]))], by = [Math.min(...S.map(s => s[1])), Math.max(...S.map(s => s[1]))];
        for (const [o] of vis) { if (o === k || (_pose[o] || {}).luz || _toques.some(([a, b]) => (a === k && b === o) || (a === o && b === k))) continue;
          const M = mapa(o), cs = [[-100, 0], [700, 0], [-100, 1000], [700, 1000]].map(([cu, cv]) => M.fwd(cu, cv));
          if (bx[1] < Math.min(...cs.map(c => c[0])) - LIM || bx[0] > Math.max(...cs.map(c => c[0])) + LIM || by[1] < Math.min(...cs.map(c => c[1])) - LIM || by[0] > Math.max(...cs.map(c => c[1])) + LIM) continue;
          const ds = S.map(s => dist(o, M, s[0], s[1], LIM * 1.5)), frenteO = cam.position.distanceTo(cards[o].m.position) < cam.position.distanceTo(cards[k].m.position);
          if (frenteO && ds.every(x => x <= -LIM)) continue;
          const dmin = Math.min(...ds);
          if (dmin < LIM) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(dmin / W * 100).toFixed(1)}% (${dmin.toFixed(0)} px) do contorno de ${o} (< 3%: encostando nele)`); break; } } } } }
  // (V10 · de 106, regras 6/156) MARGEM DA BORDA: o contorno DESENHADO (alfa do canvas, linhas a cada 20 px) de quem está no _foco ou no _grupo a ≥ 5% da largura
  //   das bordas de LADO, em todo quadro (uma fatia de 4% junto da borda lê como cortado). Fora do quadro inteiro (não desenhado na tela) não conta (isso é a regra 113)
  { const nom = new Set([..._foco, ...(_grupo ? _grupo.ks : [])]);
    for (const k of nom) { const c = cards[k]; if (!c || !c.m.visible) continue; const q = c.q; let x0 = 1e9, x1 = -1e9;
      for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let a = -1, b = -1;
        for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { if (a < 0) a = i; b = i; } if (a < 0) continue;
        for (const ci of [a, b]) { const P = doCartao(k, ci / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] >= 1) continue; const x = (r[0] + 1) / 2, y = (1 - r[1]) / 2; if (y < 0 || y > 1) continue; x0 = Math.min(x0, x); x1 = Math.max(x1, x); } }
      if (x1 < 0 || x0 > 1 || x0 > x1) continue;
      if (x0 < 0.05 || x1 > 0.95) res.caixas.push(`${k} a ${(Math.min(x0, 1 - x1) * 100).toFixed(1)}% (${(Math.min(x0, 1 - x1) * W).toFixed(0)} px) da borda ${x0 < 0.05 ? 'esquerda' : 'direita'} (< 5%: nomeado ou do grupo)`); } }
  // (J1 · tom) Jesus nunca bravo nem com desprezo ("frase pesada" dita com calma): família raiva/trama = ERRO
  if (cards.jesus.m.visible && ['raiva', 'trama'].includes(FAMILIA((_pose.jesus || {}).e))) res.caixas.push(`JESUS com cara de ${FAMILIA(_pose.jesus.e)} ('${_pose.jesus.e}')`);
  // (A1 · revisão v111 · regra 109) o ARCO ESCURO do portão da muralha (o vão de 2,0 × 2,3 m com o semicírculo em cima) nunca atrás da CABEÇA de ninguém:
  //   lê como capuz/cabelo. Amostra o vão em pontos de 10 cm e mede a distância, na tela, até o disco da cabeça desenhada (rosto ↔ topo) + 1% da largura
  //   (só conta o ponto do vão que a câmera VÊ: um raio da câmera até ele não bate antes em parede, casa ou muro — os cartões não contam)
  if (_fora) for (const [gx, gz] of ARCOS_H) { const pts = [];
    for (let x = -1.0; x <= 1.0001; x += 0.1) for (let y = 0.1; y <= 3.3; y += 0.1) { if (y > 2.3 && x * x + (y - 2.3) ** 2 > 1.0) continue; const q = proj(gx + x, y, gz); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) pts.push([(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, V3(gx + x, y, gz - 0.02)]); }
    if (!pts.length) continue;
    for (const [k] of vis) { if (!cards[k].m.visible) continue; const F = rostoCartao(k), T = topoCartao(k), f = proj(F.x, F.y, F.z), tq = proj(T.x, T.y, T.z); if (f[2] > 1) continue;
      const fx = (f[0] + 1) / 2 * W, fy = (1 - f[1]) / 2 * H, r = Math.hypot(fx - (tq[0] + 1) / 2 * W, fy - (1 - tq[1]) / 2 * H);
      let dm = 1e9; for (const [x, y, Pw] of pts) { const d = Math.hypot(x - fx, y - fy); if (d >= dm || d > r + 0.03 * W) continue; if (arcoVisto(Pw)) dm = d; }
      if (dm < r + 0.01 * W) { res.caixas.push(`ARCO escuro do portão atrás da cabeça de ${k} (regra 109: lê como capuz; a ${((dm - r) / W * 100).toFixed(1)}% do contorno)`); break; } } }
}

const JC2_ALT = 0.15, JC2_X = 0.10, JC2_Y = 0.20;   // [rev 1 v132] o JC2 (jump cut no rosto: montar.py)
const AMEIA_MIN = 0.03, COTOVELO_DENTRO = 20, _cotDentro = {}, T2S_COT = 525, _t2s = {};   // (C1 tolera a PASSAGEM: ≤ 6 quadros seguidos, como a W12 herdada; a pose PARADA em "<" é ERRO)
// o ponto Pw do muro é VISTO pela câmera? nada opaco (fora os cartões e o céu) no raio antes de chegar a ele (o arcoVisto herdado só responde pelo vão escuro do portão)
function muroVisto(Pw) { if (!_cardSet.size) Object.values(cards).forEach(c => _cardSet.add(c.m)); const o = cam.position, dir = Pw.clone().sub(o), L = dir.length(); _rcA.set(o, dir.normalize()); _rcA.far = L;
  for (const h of _rcA.intersectObjects(scene.children, true)) { const m = h.object; if (!m.isMesh || _cardSet.has(m) || m === ceu || (m.material && m.material.transparent)) continue;
    let v = true; for (let p = m; p; p = p.parent) if (!p.visible) { v = false; break; } if (!v) continue; return false; } return true; }
// ═════════ [131] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e, onde há número, um caso no LIMITE: regra 140) ═════════
//   + as regras de 128 portadas (K3 o objeto segurado medido no desenho, M1 a mão no peito, N1 a direção na tela, C2 o "<" sobre o peito, T2 a copa atrás da cabeça)
const BORDA_OBJ = 0.05, C2_QUADROS = 6, COPA_FOLGA = 0.6, LINHA_MIN = 0.03, PEDRA_V = 600, QUEDA_XZ = 0.10, TR_RAIO = 0.02, TR_RETO = 0.12, TR_DEDO = 0.025, TR_TELA = 0.10, LV_SOBE = 0.15, TR_CONT = 0.03, TR_DEDO_LIVRE = 0.08, TR_PE_V = 860, TR_PE_MAO = 40, TR_PE_BRACO = 28, TR_PE_DEDO = 40;   // [rev 4] (TR4) o PÉ de quem escreve: canvas v ≥ 860 (pés e barra no chão), a > 40 u do centro da mão e a > 28 u do antebraço e do dedo desenhados (cotovelo → mão → ponta)
let _n1hist = {}, _c2m = {}, _pdAnt = {}, _lvHist = {};
const SPx = P => { const q = P.clone().project(cam); return [(q.x + 1) / 2 * W, (1 - q.y) / 2 * H, q.z]; };
// a menor distância do objeto DESENHADO às bordas (fração da largura); null = fora do quadro inteiro (ou escondido)
function objBorda128(O) { if (!visivel(O)) return null; const c = cenaTela128([O]); if (!c || c.x1 < 0 || c.x0 > W || c.y1 < 0 || c.y0 > H) return null; return Math.min(c.x0, W - c.x1, c.y0, H - c.y1) / W; }
// [de 122 · revisão 2] os VÉRTICES desenhados de um conjunto de objetos na tela (px): a caixa deles, ou null se nada está à vista ou algo está atrás da câmera
function cenaTela128(objs) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, n = 0, atras = false;
  for (const O of objs) { if (!visivel(O)) continue; O.updateMatrixWorld(true); O.traverse(m => { if (!m.isMesh || !m.visible || !m.geometry.attributes.position) return; const p = m.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) { const q = SPx(V3(p.getX(i), p.getY(i), p.getZ(i)).applyMatrix4(m.matrixWorld)); if (q[2] >= 1) atras = true; x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); n++; } }); }
  return n && !atras ? { x0, x1, y0, y1 } : null; }
// a luminância que a luz de cada um soma (12×12 px) no halo ao lado da cabeça (o melhor dos dois lados não cobertos por outro cartão): o quadro SEM e COM as luzes de TODOS da lista
function luzContraste128(ks) { const luz = Object.values(POOLS).flat().filter(g => g.visible && ks.some(k => g.userData.dono === k || g.userData.luzDe === k || g.userData.ondaDe === k));
  const gl = R.getContext(), n = 12, bb = new Uint8Array(4 * n * n), pts = {};
  const lum = q => { const x = Math.round((q[0] + 1) / 2 * W) - n / 2, y = Math.round((q[1] + 1) / 2 * H) - n / 2; gl.readPixels(x, y, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); let s = 0; for (let i = 0; i < bb.length; i += 4) s += 0.299 * bb[i] + 0.587 * bb[i + 1] + 0.114 * bb[i + 2]; return s / (n * n); };
  const dentro = q => q[2] < 1 && Math.abs(q[0]) < 0.95 && Math.abs(q[1]) < 0.95;
  const coberto = (q, k) => Object.keys(cards).some(o => { if (o === k || !cards[o].m.visible) return false; const a = poseCartao(o, 120, 150), b = poseCartao(o, 480, 960), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z);
    return q[0] > Math.min(qa[0], qb[0]) && q[0] < Math.max(qa[0], qb[0]) && q[1] > Math.min(qa[1], qb[1]) && q[1] < Math.max(qa[1], qb[1]); });
  for (const k of ks) { if (!cards[k].m.visible) { pts[k] = []; continue; } const F0 = rostoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qe = proj(E0.x, E0.y, E0.z), r = Math.abs(qe[0] - qf[0]);
    const T0 = topoCartao(k), qt = proj(T0.x, T0.y, T0.z);   // + o ponto ACIMA da cabeça (0,6 raio acima do topo): quem está no meio da fileira tem os dois lados cobertos pelos vizinhos
    pts[k] = [...[-1, 1].map(s => [qf[0] + s * 1.5 * r, qf[1], qf[2]]), [qt[0], qt[1] + 0.6 * r * W / H, qt[2]]].filter(q => dentro(q) && !coberto(q, k)); }
  luz.forEach(m => m.visible = false); R.render(scene, cam); const a = {}; for (const k of ks) a[k] = pts[k].map(lum);
  luz.forEach(m => m.visible = true); R.render(scene, cam); const out = {}; for (const k of ks) out[k] = pts[k].length ? +Math.max(...pts[k].map((q, i) => lum(q) - a[k][i])).toFixed(1) : null;
  return out; }

// [rev 1 v129] (T2) a folga, em raios da cabeça DESENHADA de k, entre o contorno da cabeça e uma peça de folhagem m (esfera/cone do CENARIO) mais LONGE que o cartão;
//   null = a cabeça fora do quadro, a peça na frente do cartão, atrás da câmera ou não é folhagem (o tronco é cilindro: a regra do tronco é outra)
function copaFolga128(k, m) { if (!m.isMesh || !m.visible || m.geometry.type === 'CylinderGeometry') return null;
  const F0 = rostoCartao(k), E0 = poseCartao(k, 450, 292), qf = SPx(F0), qe = SPx(E0), r = Math.abs(qe[0] - qf[0]), dK = cam.position.distanceTo(F0);
  if (qf[2] >= 1 || qf[0] < -r || qf[0] > W + r || qf[1] < -r || qf[1] > H + r) return null;
  if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere(); m.updateMatrixWorld(true);
  const C = m.geometry.boundingSphere.center.clone().applyMatrix4(m.matrixWorld), sc = m.getWorldScale(V3(0, 0, 0)), R0 = m.geometry.boundingSphere.radius * Math.max(sc.x, sc.y, sc.z) * 0.9, d = cam.position.distanceTo(C);
  if (d <= dK) return null; const q = SPx(C); if (q[2] >= 1) return null;
  const rp = R0 * (H / 2) / Math.tan(cam.fov * Math.PI / 360) / d; return (Math.hypot(q[0] - qf[0], q[1] - qf[1]) - rp - r) / r; }
// (TR1) os traços como POLILINHAS reamostradas a cada 1 cm: o menor raio de curvatura (circunraio de três pontos a ±1 cm), os cruzamentos entre segmentos não vizinhos
//   (no mesmo traço e entre traços) e o risco RETO CURTO (corda ≤ 0,35 m e o maior desvio da corda < 12% dela): cada um vira traço de LETRA (regras 20/179)
function reamostra(p, d = 0.01) { const o = [p[0]]; let acc = 0; for (let i = 1; i < p.length; i++) { let a = p[i - 1]; const b = p[i]; let L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    while (acc + L >= d) { const r = (d - acc) / L, q = [a[0] + (b[0] - a[0]) * r, a[1] + (b[1] - a[1]) * r]; o.push(q); a = q; L = Math.hypot(b[0] - a[0], b[1] - a[1]); acc = 0; } acc += L; } return o; }
function tracosLetra(TR) { const err = [], R = TR.map(T => reamostra(T.p));
  const cr = (a, b, c) => { const A = Math.hypot(b[0] - c[0], b[1] - c[1]), B = Math.hypot(a[0] - c[0], a[1] - c[1]), C = Math.hypot(a[0] - b[0], a[1] - b[1]), s2 = Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])); return s2 < 1e-12 ? 1e9 : A * B * C / (2 * s2); };
  R.forEach((p, i) => { let m = 1e9; for (let j = 1; j < p.length - 1; j++) m = Math.min(m, cr(p[j - 1], p[j], p[j + 1])); if (m < TR_RAIO) err.push(`TRAÇO ${i + 1} com QUINA (raio ${(m * 100).toFixed(1)} cm < ${TR_RAIO * 100} cm: lê letra)`);
    const a = p[0], b = p[p.length - 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); let dv = 0; for (const q of p) dv = Math.max(dv, Math.abs((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])) / (L || 1));
    if (L <= 0.35 && dv / (L || 1) < TR_RETO) err.push(`TRAÇO ${i + 1} RETO e curto (desvio ${(dv / (L || 1) * 100).toFixed(0)}% da corda < ${TR_RETO * 100}%: lê traço de letra)`); });
  const xs = (p, q, r, s) => { const d = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); return d(p, q, r) * d(p, q, s) < 0 && d(r, s, p) * d(r, s, q) < 0; };
  for (let i = 0; i < R.length; i++) for (let j = i; j < R.length; j++) { let hit = false; for (let a = 0; a < R[i].length - 1 && !hit; a++) for (let b = (i === j ? a + 2 : 0); b < R[j].length - 1; b++) if (xs(R[i][a], R[i][a + 1], R[j][b], R[j][b + 1])) { hit = true; break; }
    if (hit) err.push(i === j ? `TRAÇO ${i + 1} se CRUZA (laço: lê letra)` : `TRAÇOS ${i + 1} e ${j + 1} se CRUZAM (lê letra/sinal)`); }
  return err; }
// (TR4 · revisão 2 do v132) a distância, NA TELA (px), de cada ponto JÁ RISCADO e visto até o contorno DESENHADO (alfa do canvas) de cada cartão à vista; negativa = dentro
//   do desenho. O ponto ESCONDIDO atrás de um cartão (dentro dele, mais longe da câmera, a ≥ 3% da borda) não conta; o pedaço junto da PONTA DO DEDO de quem escreve
//   (8% da largura) também não (o dedo toca o risco). Devolve { d, k, t: [u, w] } do pior ponto, ou null
function tracoContorno(LIM = TR_CONT * W) { if (!RISCO.visible) return null;
  const SP = Pw => { const q = proj(Pw.x, Pw.y, Pw.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; };
  const mapa = o => { const s0 = SP(doCartao(o, 300, 500)), su = SP(doCartao(o, 400, 500)), sv = SP(doCartao(o, 300, 600)), a = [su[0] - s0[0], su[1] - s0[1]], b = [sv[0] - s0[0], sv[1] - s0[1]], det = a[0] * b[1] - a[1] * b[0];
    return { fwd: (u, v) => [s0[0] + a[0] * (u - 300) / 100 + b[0] * (v - 500) / 100, s0[1] + a[1] * (u - 300) / 100 + b[1] * (v - 500) / 100],
      inv: (x, y) => { const dx = x - s0[0], dy = y - s0[1]; return [300 + 100 * (dx * b[1] - dy * b[0]) / det, 500 + 100 * (a[0] * dy - a[1] * dx) / det]; }, pxu: Math.hypot(...a) / 100 }; };
  const dist = (o, M, x, y, R, filt = null) => { const c = cards[o], q = c.q, [u, v] = M.inv(x, y), ru = R / M.pxu + 2, cx0 = Math.max(0, Math.floor((u - ru + 100) * q)), cy0 = Math.max(0, Math.floor((v - ru) * q)),
      cx1 = Math.min(800 * q, Math.ceil((u + ru + 100) * q)), cy1 = Math.min(1000 * q, Math.ceil((v + ru) * q)); if (cx1 <= cx0 || cy1 <= cy0) return R;
    const st = Math.max(1, Math.floor(q)), d = c.g.getImageData(cx0, cy0, cx1 - cx0, cy1 - cy0).data, wdt = cx1 - cx0; let dIn = R, dOut = R, dentro = false;
    { const iu = Math.floor((u + 100) * q) - cx0, iv = Math.floor(v * q) - cy0; if (iu >= 0 && iv >= 0 && iu < wdt && iv < cy1 - cy0) dentro = d[(iv * wdt + iu) * 4 + 3] > 40 && (!filt || filt(u, v)); }
    for (let j = 0; j < cy1 - cy0; j += st) for (let i = 0; i < wdt; i += st) { const op = d[(j * wdt + i) * 4 + 3] > 40 && (!filt || filt((cx0 + i) / q - 100, (cy0 + j) / q)), [px, py] = M.fwd((cx0 + i) / q - 100, (cy0 + j) / q), e = Math.hypot(px - x, py - y);
      if (op) dIn = Math.min(dIn, e); else dOut = Math.min(dOut, e); }
    return dentro ? -dOut : dIn; };
  const ks = Object.keys(cards).filter(k => cards[k].m.visible && _pose[k]), dedos = ks.filter(k => _pose[k].dedo).map(k => SP(pontaDedo(k))), Ms = {}; let pior = null;
  //   o BRAÇO (ombro → cotovelo → ponta do dedo) de quem está com a mão no chão (_maoChao) passa por cima da poeira: o ponto a menos de (meia largura do braço + 3%) dele não conta
  const ante = _maoChao && _pose[_maoChao] && cards[_maoChao].m.visible ? (() => { const { cot, sh } = bracoPos(_pose[_maoChao].arms, 1), o = SP(poseCartao(_maoChao, sh[0], sh[1] + 60)), a = SP(poseCartao(_maoChao, cot[0], cot[1])), b = SP(pontaDedo(_maoChao)), M = mapa(_maoChao); return { o, a, b, r: 40 * M.pxu + LIM }; })() : null;
  const seg = (a, b, s, r) => { const vx = b[0] - a[0], vy = b[1] - a[1], L2 = vx * vx + vy * vy || 1, k = clamp(((s[0] - a[0]) * vx + (s[1] - a[1]) * vy) / L2); return Math.hypot(a[0] + vx * k - s[0], a[1] + vy * k - s[1]) < r; };
  const pertoAnte = s => !!ante && (seg(ante.a, ante.b, s, ante.r) || seg(ante.o, ante.a, s, ante.r));   // (o braço inteiro: do ombro, 60 abaixo da quina, ao cotovelo e à ponta do dedo)
  TRACOS.forEach(T => { const n = clamp((_t - T.a) / (T.b - T.a)), m = Math.floor(n * (T.p.length - 1)); if (m < 1) return;
    for (let j = 0; j <= m; j += 2) { const P = tracoW(T.p[j]), s = SP(P); if (s[2] >= 1 || s[0] < 0 || s[0] > W || s[1] < 0 || s[1] > H) continue;
      const s2 = SP(P.clone().add(V3(0.011, 0, 0))), meia = Math.hypot(s2[0] - s[0], s2[1] - s[1]);   // (meia largura do sulco, na tela)
      if (dedos.some(f => Math.hypot(f[0] - s[0], f[1] - s[1]) < TR_DEDO_LIVRE * W) || pertoAnte(s)) {
        // [rev 4 v132] junto do dedo/braço o ponto NÃO é mais isento de tudo: o contorno dos PÉS e da barra no chão (v ≥ TR_PE_V do canvas, longe da mão e da ponta do dedo
        //   desenhadas) de QUEM ESCREVE continua medido, e o de todos os OUTROS cartões também (só a mão e o braço que tocam o risco ficam de fora)
        for (const o of ks) { const M = Ms[o] || (Ms[o] = mapa(o)), escreve = _pose[o].dedo || o === _maoChao, R = LIM * 2 + meia;
          let filt = null; if (escreve) { const { cot, mao } = bracoPos(_pose[o].arms, 1), uv = (a, b) => M.inv(...SP(poseCartao(o, a, b))), tip = M.inv(...SP(pontaDedo(o))), mw = uv(mao[0], mao[1]), cw = uv(cot[0], cot[1]);
            const Ld = Math.hypot(tip[0] - mw[0], tip[1] - mw[1]) || 1, tipX = [tip[0] + TR_PE_DEDO * (tip[0] - mw[0]) / Ld, tip[1] + TR_PE_DEDO * (tip[1] - mw[1]) / Ld];   // (o dedo DESENHADO, com unha e contorno, passa ~35 u da ponta medida)
            const dSeg = (u, v, A, B) => { const vx = B[0] - A[0], vy = B[1] - A[1], k = clamp(((u - A[0]) * vx + (v - A[1]) * vy) / (vx * vx + vy * vy || 1)); return Math.hypot(A[0] + vx * k - u, A[1] + vy * k - v); };
            filt = (u, v) => v >= TR_PE_V && Math.hypot(u - mw[0], v - mw[1]) > TR_PE_MAO && dSeg(u, v, cw, mw) > TR_PE_BRACO && dSeg(u, v, mw, tipX) > TR_PE_BRACO; }
          const d0 = dist(o, M, s[0], s[1], R, filt); if (d0 >= R) continue; if (d0 <= -LIM && cam.position.distanceTo(cards[o].m.position) < cam.position.distanceTo(P)) continue;
          const d = d0 - meia; if (!pior || d < pior.d) pior = { d, k: escreve ? o + ' (o pé, junto do dedo)' : o, t: T.p[j] }; }
        continue; }
      for (const o of ks) { const M = Ms[o] || (Ms[o] = mapa(o)), cs = [[-100, 0], [700, 0], [-100, 1000], [700, 1000]].map(([cu, cv]) => M.fwd(cu, cv));
        if (s[0] < Math.min(...cs.map(c => c[0])) - 2 * LIM || s[0] > Math.max(...cs.map(c => c[0])) + 2 * LIM || s[1] < Math.min(...cs.map(c => c[1])) - 2 * LIM || s[1] > Math.max(...cs.map(c => c[1])) + 2 * LIM) continue;
        const R = LIM * 2 + meia, d0 = dist(o, M, s[0], s[1], R); if (d0 >= R) continue;   /* [rev 3] nada no raio de busca = sem contato (antes: o teto 2·LIM − meia virava um falso contato de perto) */ if (d0 <= -LIM && cam.position.distanceTo(cards[o].m.position) < cam.position.distanceTo(P)) continue;
        const d = d0 - meia; if (!pior || d < pior.d) pior = { d, k: o, t: T.p[j] }; } } });
  return pior; }
// [rev 2 · M1, regra 188] o TOPO DESENHADO da cabeça (com turbante, véu, capuz ou chapéu): a 1ª linha do canvas com tinta (alfa > 40) na faixa da cabeça (u 200–400), no mundo.
//   O topoCartao (v 150) é o topo SEM chapéu: o turbante alto de fa1 sobe ~90 acima dele e a faixa dourada passava rente ao turbante sem a M1 ver
function topoDesenho(k) { const c = cards[k], q = c.q, x0 = Math.floor(300 * q), w = Math.ceil(200 * q), h = Math.ceil(600 * q), d = c.g.getImageData(x0, 0, w, h).data;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i += 2) if (d[(j * w + i) * 4 + 3] > 40) return doCartao(k, 300, j / q);
  return topoCartao(k); }
let _trCache = null;
function auditoria131(res, vis) {
  const vk = vis.map(([k]) => k);
  // (T2S · revisão 1 do v132, regras 4/132) BRAÇO EM T de quem está SENTADO/de joelhos (aj > 0,5): o cartão desce 210·aj, o tronco desenhado fica curto e a quina do ombro
  //   desenhado (OMBRO_DES, v 478) é a referência; o cotovelo a menos de 47 abaixo dela (v < 525, no braço) com o antebraço caído (mão ≥ 15 abaixo do cotovelo) por
  //   mais de 3 quadros = ERRO (a T2 herdada, v < 470, deixava passar o braço da escrita do v132 com o cotovelo a ~20 da quina)
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz || !cards[k].m.visible) continue; const sentado = (po.aj || 0) > 0.5;
    for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), em = sentado && b.cot[1] < T2S_COT && b.mao[1] > b.cot[1] + 15, id = k + sd, f = Math.round(_t * 30), A = _t2s[id];
      const n = em ? (A && A.cena === _cena && A.f === f ? A.n : A && A.cena === _cena && A.f === f - 1 ? A.n + 1 : 1) : 0; _t2s[id] = { cena: _cena, f, n };
      if (n > 3) { res.caixas.push(`BRAÇO EM T SENTADO: braço ${sd < 0 ? 'esquerdo' : 'direito'} de ${k} com o cotovelo em v ${b.cot[1].toFixed(0)} (< ${T2S_COT}: a < 47 da quina do ombro) e o antebraço caído, ${n} quadros`); break; } } }
  // (H1) nada assustador: ninguém com cara de MEDO (nem a mulher: ela está envergonhada, triste — nunca apavorada)
  for (const k of vk) if (['choque', 'falaChoque', 'medo', 'falaMedo', 'panico', 'grita'].includes((_pose[k] || {}).e)) { res.caixas.push(`${k} com cara de MEDO ('${_pose[k].e}'): nada de medo nesta história`); break; }
  // (M1 · de 124, regras 139/109) as linhas HORIZONTAIS do templo (o topo do pódio, a faixa dourada, o topo do teto) nunca rentes ao topo de uma cabeça: na faixa da
  //   largura da cabeça, a ≥ 3% da altura do quadro do TOPO, acima OU abaixo (a linha que passa rente ao contorno de cima lê como chapéu/coroa). Só o ponto VISTO conta
  { const linhas = TEMPLO_LINHAS.map(([y, z, x0, x1]) => { const o = []; for (let i = 0; i <= 120; i++) { const P = V3(lerp(x0, x1, i / 120), y, z + 0.15); o.push([proj(P.x, P.y, P.z), P]); } return o; });
    fora: for (const [k] of vis) { if (!cards[k].m.visible) continue; const T = topoDesenho(k), F = rostoCartao(k), E = poseCartao(k, 476, 300), qt = proj(T.x, T.y, T.z), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z), r = Math.abs(qe[0] - qf[0]) + 0.02;
      if (qf[2] >= 1) continue;
      for (const L of linhas) for (const [q, Pw] of L) if (q[2] < 1 && Math.abs(q[0] - qf[0]) < r && q[1] > qf[1] && Math.abs(q[1] - qt[1]) / 2 < LINHA_MIN && muroVisto(Pw)) {
        res.caixas.push(`LINHA do templo rente ao topo da cabeça de ${k} (a ${((q[1] - qt[1]) / 2 * 100).toFixed(1)}% da altura do topo; precisa ≥ ${LINHA_MIN * 100}%, acima ou abaixo: regra 139)`); break fora; } } }
  // (C1 · revisão v125 2 · lição "braço em <") COTOVELO PARA DENTRO: no braço que DESCE (a reta ombro→mão mais vertical que horizontal), o cotovelo desenhado,
  //   medido na perpendicular dessa reta, nunca mais de 20 px do lado do CORPO (dobra para dentro com a mão para fora = "<", quebrado); para fora não conta.
  //   O "<" é o braço com os DOIS pedaços descendo (a mão ≥ 40 px abaixo do cotovelo); o antebraço na horizontal (a palma que apresenta, de 119) não é "<"
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || !cards[k].m.visible) continue;
    for (const sd of [-1, 1]) { const { sh, cot, mao } = bracoPos(po.arms, sd), Lx = mao[0] - sh[0], Ly = mao[1] - sh[1], Ln = Math.hypot(Lx, Ly); if (Ln < 60 || Math.abs(Ly) < Math.abs(Lx) || mao[1] - cot[1] < 40) continue;   // (só o braço que DESCE nos dois pedaços: com o antebraço na horizontal, a palma que apresenta, o cotovelo junto do corpo é o natural)
      let nx = -Ly / Ln, ny = Lx / Ln; if (nx * -sd < 0) { nx = -nx; ny = -ny; } const dev = (cot[0] - sh[0]) * nx + (cot[1] - sh[1]) * ny;
      const id = k + sd, f = Math.round(_t * 30), A = _cotDentro[id], n = dev > COTOVELO_DENTRO ? (A && A.cena === _cena && A.f === f ? A.n : A && A.cena === _cena && A.f === f - 1 ? A.n + 1 : 1) : 0;   /* (o mesmo quadro auditado de novo reaproveita a conta) */ _cotDentro[id] = { cena: _cena, f, n };
      if (n > 6) { res.caixas.push(`COTOVELO PARA DENTRO: braço ${sd < 0 ? 'esquerdo' : 'direito'} de ${k} em "<" (${dev.toFixed(0)} px > ${COTOVELO_DENTRO}) por ${n} quadros`); break; } } }
  // (K3 · de 128/122, regras 65/156/188) a PEDRA na mão MEDIDA NO DESENHO: cada vértice projetado; ou inteira fora do quadro, ou a ≥ 5% da largura de TODAS as bordas
  //   (quem ENTRA ou SAI pela borda — _entra antes de 'ate', _sai depois de 'desde' — leva a pedra junto: a mesma dispensa da FATIA herdada, só para o dono que passa pela borda)
  for (const P of _pedra) if (P.estado === 'mao' && !(_entra && _entra.ks.includes(P.dono) && _t < _entra.ate) && !(_sai && _sai.ks.includes(P.dono) && _t >= _sai.desde)) { const m = objBorda128(PEDRAS[P.i]); if (m !== null && m < BORDA_OBJ) res.caixas.push(`PEDRA na mão de ${P.dono} a ${(m * 100).toFixed(1)}% da borda, medida no desenho (< 5%: regras 65/156)`); }
  // (PD1 · pedido "pedra nunca erguida") a pedra na mão fica BAIXA: a mão desenhada de quem segura com v ≥ 600 (abaixo da cintura, ao lado da coxa) e a pedra, na TELA,
  //   abaixo do OMBRO dele; mão erguida com pedra = ameaça de atirar (ERRO). E pedra à vista nunca no AR sem mão (no ar só a queda: PD2)
  for (const P of _pedra) { if (P.estado !== 'mao') continue; const po = _pose[P.dono]; if (!po || !po.arms) continue; const [u, v] = bracoPos(po.arms, P.sd).mao;
    if (v < PEDRA_V) res.caixas.push(`PEDRA ERGUIDA: a mão de ${P.dono} com a pedra em v ${v.toFixed(0)} (< ${PEDRA_V}: lê ameaça de atirar)`);
    const S = poseCartao(P.dono, OMBRO[P.sd], 455), qs = proj(S.x, S.y, S.z), qp = proj(P.P.x, P.P.y, P.P.z); if (qp[1] >= qs[1]) res.caixas.push(`PEDRA acima do ombro de ${P.dono} na tela (lê ameaça de atirar)`); }
  for (let i = 0; i < PEDRAS.length; i++) if (visivel(PEDRAS[i]) && !_pedra.some(P => P.i === i)) res.caixas.push(`PEDRA ${i + 1} à vista sem estado (solta no ar?)`);
  // (PD2 · regras 2/138) a pedra LARGADA só DESCE (nunca sobe num quadro) e cai RETO: na queda, a distância no chão (xz) até o ponto onde pousa ≤ 0,10 m; no chão, ela é
  //   a MESMA pedra no MESMO lugar (nada de pedra que anda)
  for (const P of _pedra) { const f = Math.round(_t * 30), A = _pdAnt[P.i + '|' + (f - 1)];
    if (P.estado === 'cai' || P.estado === 'chao') { if (A && A.estado !== 'mao' && P.P.y > A.y + 1e-4) res.caixas.push(`PEDRA ${P.i + 1} SOBE na queda (+${((P.P.y - A.y) * 100).toFixed(1)} cm num quadro)`);
      const G = pedraChao(P.i), dxz = Math.hypot(P.P.x - G.x, P.P.z - G.z); if (dxz > QUEDA_XZ + 1e-6) res.caixas.push(`PEDRA ${P.i + 1} não cai reto: a ${(dxz * 100).toFixed(1)} cm (no chão) de onde pousa (> ${QUEDA_XZ * 100} cm)`); }
    _pdAnt[P.i + '|' + f] = { estado: P.estado, y: P.P.y }; }
  // (TR1 · regras 20/179) os TRAÇOS no chão não formam LETRA (nada de quina, cruzamento ou risco reto curto); o conjunto é conferido sempre que o decalque está à vista
  if (RISCO.visible) { const key = JSON.stringify(TRACOS.map(T => [T.p.length, T.p[0], T.p[T.p.length - 1], T.p[Math.floor(T.p.length / 2)]])); if (!_trCache || _trCache.key !== key) _trCache = { key, err: tracosLetra(TRACOS) }; for (const e of _trCache.err) res.caixas.push(e); }
  // (TR4 · revisão 2 do v132) o traço nunca SAI DE BAIXO de ninguém (de pé, lia RABO preso ao calcanhar; sentado, pau/corda saindo do pé): o que já foi riscado, visto, a ≥ 3%
  //   da largura do contorno desenhado de TODO cartão à vista (a ponta junto do dedo que risca não conta)
  { const r = tracoContorno(); if (r && r.d < TR_CONT * W) res.caixas.push(`TRAÇO no chão a ${(r.d / W * 100).toFixed(1)}% (${r.d.toFixed(0)} px) do contorno de ${r.k} (< ${TR_CONT * 100}%: lê rabo/pau saindo dele)`); }
  // (TR2 · regras 46/198) enquanto um traço é riscado, a PONTA DO DEDO desenhada (mão + 50 na direção do antebraço) está sobre a ponta do traço: ≤ 2,5% da largura na tela
  if (_escreve && cards[_escreve.k].m.visible && _pose[_escreve.k]) { const Pt = pontaTraco(_t), riscando = TRACOS.some(T => _t >= T.a && _t <= T.b);
    if (riscando && Pt) { const d = pontaDedo(_escreve.k), a = proj(d.x, d.y, d.z), b = proj(Pt.x, Pt.y, Pt.z), dd = Math.hypot((a[0] - b[0]) / 2 * W, (a[1] - b[1]) / 2 * H) / W;
      if (dd > TR_DEDO) res.caixas.push(`ESCREVE: a ponta do dedo de ${_escreve.k} a ${(dd * 100).toFixed(1)}% da ponta do traço (> ${TR_DEDO * 100}%: o risco aparece sem o dedo)`);
      if (!_pose[_escreve.k].dedo) res.caixas.push(`ESCREVE sem o dedo indicador (${_escreve.k})`); } }
  //   (TR3 · regras 8/27) no fim de "escrevendo" (21,99) e até o fim do plano o que já foi riscado tem ≥ 10% da largura do quadro (o gesto se LÊ)
  if (_escreve && RISCO.visible && _t >= 21.99 && _cena.startsWith('10')) { let x0 = 9, x1 = -9; TRACOS.forEach(T => { const n = clamp((_t - T.a) / (T.b - T.a)); if (n <= 0) return; T.p.slice(0, Math.max(1, Math.floor(n * (T.p.length - 1))) + 1).forEach(q => { const P = tracoW(q), r = proj(P.x, P.y, P.z); x0 = Math.min(x0, r[0]); x1 = Math.max(x1, r[0]); }); });
    if ((x1 - x0) / 2 < TR_TELA) res.caixas.push(`TRAÇOS pequenos: ${((x1 - x0) / 2 * 100).toFixed(1)}% da largura (< ${TR_TELA * 100}%: o "escrevendo" não se lê)`); }
  // (LV1 · regras 2/63) "levanta": entre _levantaJ.a e .b o topo da cabeça SOBE ≥ 15% da altura da tela (câmera fixa) e depois de .b ele está DE PÉ (aj 0)
  if (_levantaJ && cards[_levantaJ.k].m.visible) { const T = topoCartao(_levantaJ.k), q = proj(T.x, T.y, T.z), f = Math.round(_t * 30), fa = Math.round(_levantaJ.a * 30), fb = Math.round(_levantaJ.b * 30);
    _lvHist[_cena + '|' + f] = q[1];
    if (f === fb) { const ya = _lvHist[_cena + '|' + fa]; if (ya === undefined) res.caixas.push('LEVANTA: o topo da cabeça não foi medido no começo (rode a AUDIT desde o começo do plano)');
      else if ((q[1] - ya) / 2 < LV_SOBE) res.caixas.push(`LEVANTA: o topo da cabeça de ${_levantaJ.k} sobe só ${((q[1] - ya) / 2 * 100).toFixed(1)}% da tela (< ${LV_SOBE * 100}%: regra 63)`); }
    if (f >= fb && ((_pose[_levantaJ.k] || {}).aj || 0) > 0.01) res.caixas.push(`LEVANTA: ${_levantaJ.k} ainda ajoelhado depois de ${_levantaJ.b}`); }
  // (CL1 · pedido "climão") do climão em diante os acusadores não têm raiva, trama nem sorriso (a vergonha: perplexos/abatidos, cabeça baixa)
  if (_climao && _t >= _climao.desde) for (const k of _climao.ks) { if (!cards[k].m.visible) continue; const fm = FAMILIA((_pose[k] || {}).e); if (['raiva', 'trama', 'alegre'].includes(fm)) { res.caixas.push(`CLIMÃO: ${k} com '${_pose[k].e}' (lê ${fm}, não vergonha)`); break; } }
  // (P1 · pedido "não te condeno") no perdão Jesus nunca é duro nem irônico (nada de raiva/trama, nada de 'calmo' — o sorriso de canto) e a mão dele está ABERTA
  //   (palma para cima: concha); o alívio da mulher (depois de .alivio.desde) é o rosto ERGUIDO (≥ 0,2) e sem tristeza
  if (_perdoa && _t >= _perdoa.desde && cards[_perdoa.k].m.visible) { const po = _pose[_perdoa.k] || {}, fm = FAMILIA(po.e);
    if (['raiva', 'trama'].includes(fm) || /calmo/i.test(po.e || '')) res.caixas.push(`PERDÃO: ${_perdoa.k} com '${po.e}' (lê ${fm}: duro/irônico)`);
    if (!po.concha) res.caixas.push(`PERDÃO sem a palma aberta de ${_perdoa.k}`); }
  if (_perdoa && _perdoa.alivio && _t >= _perdoa.alivio.desde && cards[_perdoa.alivio.k].m.visible) { const po = _pose[_perdoa.alivio.k] || {};
    if ((po.ergue || 0) < 0.2 || FAMILIA(po.e) === 'triste') res.caixas.push(`ALÍVIO: ${_perdoa.alivio.k} ainda de cabeça baixa/triste ('${po.e}', ergue ${(po.ergue || 0).toFixed(2)})`); }
  // (N1 · de 128, regra 104) quem ANDA (_anda131) anda para o lado do verbo, MEDIDO NA TELA (px do cartão desenhado entre dois quadros seguidos): dir −1 = para a esquerda
  if (_anda131 && _anda131.ks.length) { const xs = {}; for (const k of _anda131.ks) if (cards[k].m.visible) xs[k] = SPx(cards[k].m.position)[0];
    const fq = Math.round(_t * 30); if (Math.abs(_t * 30 - fq) < 0.05) { _n1hist[_cena + '|' + fq] = xs; const P = _n1hist[_cena + '|' + (fq - 1)];
      if (P) for (const k of Object.keys(xs)) if (P[k] !== undefined && (xs[k] - P[k]) * _anda131.dir <= 0) res.caixas.push(`${k} anda para o lado CONTRÁRIO na tela (Δx ${(xs[k] - P[k]).toFixed(2)} px em 1/30 s; devia ${_anda131.dir < 0 ? 'para a esquerda' : 'para a direita'})`); } }
  // (M1 · lição "mão no peito baixa com _maoPeito desligado") NINGUÉM põe a mão no peito nesta história sem a checagem dela ligada: mão na caixa do peito (u 235–365,
  //   v 440–540) sem as mãos postas (ora) e sem _maoPeito daquele personagem = ERRO
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz || po.ora || (po.segura && _segura.some(sg => sg.dono === k))) continue;   // [rev 1 v129] o pão SEGURO nas duas mãos à frente do peito não é "mão no peito" (o braço é medido por W12/C1)
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (u >= 235 && u <= 365 && v >= 440 && v <= 540 && !(_maoPeito && _maoPeito.k === k)) { res.caixas.push(`MÃO NO PEITO de ${k} (u ${u.toFixed(0)}, v ${v.toFixed(0)}) sem a checagem _maoPeito ligada`); break; } } }
  // (C2 · revisão 1 do v129: o braço do pão em "<", regras 4/133/197) o COTOVELO para DENTRO do peito: o cotovelo desenhado ≥ 40 para o meio além da linha do ombro e a mão
  //   ≥ 40 para FORA do cotovelo (o antebraço volta para fora: um "<" sobre o peito) = ERRO
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
    for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), id = k + sd, A = _c2m[id], dentro = sd * (OMBRO[sd] - b.cot[0]) >= 40 && sd * (b.mao[0] - b.cot[0]) >= 40;
      if (A && Math.abs(_t - A.t) <= 0.001) { if (A.err) res.caixas.push(A.err); continue; }   // a AUDIT pode chamar 2× no mesmo t: repete o veredito
      const n = dentro ? ((A && A.cena === _cena && _t - A.t > 0.001 && _t - A.t < 0.05) ? A.n + 1 : 1) : 0;
      const err = n > C2_QUADROS ? `BRAÇO em "<" de ${k}: o cotovelo ${sd < 0 ? 'esquerdo' : 'direito'} no meio do peito (u ${b.cot[0].toFixed(0)}, ombro ${OMBRO[sd]}) e a mão voltando para fora (u ${b.mao[0].toFixed(0)}) por ${n} quadros` : null; _c2m[id] = { t: _t, cena: _cena, n, err }; if (err) res.caixas.push(err); } }   // o PASSAR de um gesto (≤ 0,2 s, como W12) não conta; PARADO em "<" conta
  // (T2 · revisão 1 do v129, regra 174) COPA de árvore/arbusto ATRÁS de uma cabeça lê cabelo verde ou capuz: nenhuma folhagem (as esferas/cones verdes do CENARIO visível),
  //   projetada na tela, mais LONGE que o cartão e a menos de 0,6 raio do CONTORNO da cabeça desenhada de quem está no quadro
  for (const [k] of vis) { for (const c of CENARIO) { if (!['oliveira', 'palmeira', 'arbusto'].includes(c.tipo)) continue; let vv = true, p = c.g; while (p) { if (!p.visible) vv = false; p = p.parent; } if (!vv) continue;
      let pior = null; for (const m of c.g.children) { const f = copaFolga128(k, m); if (f !== null && (pior === null || f < pior)) pior = f; }
      if (pior !== null && pior < COPA_FOLGA) { res.caixas.push(`COPA de ${c.tipo} atrás da cabeça de ${k} (folga ${pior.toFixed(2)} raio < ${COPA_FOLGA}: lê cabelo/capuz, regra 174)`); break; } } }
}
