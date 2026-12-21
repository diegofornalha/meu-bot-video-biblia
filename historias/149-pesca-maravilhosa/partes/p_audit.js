// ═════════ [111] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…; lista em historias/114-mateus14-22-33/partes/testes.sh) ═════════
//   V1/V1b, V8b (W13p · regra 199), V9 e V10 vêm de 110 (iguais); GR (grupo com _alt, sem isenção 'geral' no plano do verbo), CO (o contorno INTEIRO dos objetos
//   atrás das cabeças, até a ponta da orelha) e os da história (sobre a água, afundar, o punho, o fantasma, o vento que para) são novos
// [revisão v104 · regra 199, de 103] os pixels (na tela) do cabelo, da barba, do véu e do turbante do cartão k: a cor EXATA da peça (± 10 por canal; o contorno de tinta fica de fora)
function pixelsCabelo(k) { const c = cards[k], D = ELENCO[k], q = c.q, cores = [D.cabelo, D.barba, D.capuz, D.turbante].filter(Boolean).map(h => { const x = new THREE.Color(h).getHex(); return [x >> 16 & 255, x >> 8 & 255, x & 255]; });
  if (!cores.length) return []; const u0 = 20, u1 = 580, v0 = 40, v1 = 700, x0 = Math.floor((u0 + 100) * q), y0 = Math.floor(v0 * q), w = Math.ceil((u1 - u0) * q), h = Math.ceil((v1 - v0) * q), img = c.g.getImageData(x0, y0, w, h).data, out = [];
  for (let v = v0; v < v1; v += 4) for (let u = u0; u < u1; u += 4) { const px = Math.min(w - 1, Math.round((u + 100) * q) - x0), py = Math.min(h - 1, Math.round(v * q) - y0), i = (py * w + px) * 4; if (img[i + 3] < 200) continue;
    if (!cores.some(([r, g, b]) => Math.abs(img[i] - r) <= 10 && Math.abs(img[i + 1] - g) <= 10 && Math.abs(img[i + 2] - b) <= 10)) continue;
    const P = doCartao(k, u, v), s = proj(P.x, P.y, P.z); if (s[2] < 1) out.push([(s[0] + 1) / 2 * W, (1 - s[1]) / 2 * H]); }
  return out; }
const _ajH = {}, _afH = {}, _geralE = {}, _geralP = {}, _levH = {}, _ppN = {}, _ppF = {}, _qdN = {}, _qdF = {};   // por QUADRO (round(t·30)): o aj de quem ajoelha e o y de quem afunda (a AUDIT roda auditoria() 2× no mesmo t: compara com o quadro f − 1)
// o plano de t (índice em CORTES) e se há instante de AÇÃO (o verbo) dentro dele
const planoDe = t => { let i = 0; while (i + 1 < CORTES.length && CORTES[i + 1] <= t) i++; return [CORTES[i], i + 1 < CORTES.length ? CORTES[i + 1] : DUR]; };
const planoVerbo = t => { const [a, b] = planoDe(t); return ACOES.some(x => x >= a && x < b); };
// [rev 2] o momento-TÍTULO ("verdadeiramente tu és… o Filho de Deus": de "verdadeiramente", 63,90, ao fim) e as declarações que cada plano PRECISA ter
const TITULO_T = 55.46;   // [149] o momento-TÍTULO: "pescar gente" (55,46 →)
const DECL_REQ = { '03': ['_partida'], '03b': ['_aperta', '_grupo'], '04': ['_olhar'], '05b': ['_partida'], '07': ['_olhar'], '11': ['_lanca', '_grupo'], '12': ['_transf'], '13': ['_obj', '_rasga'], '14': ['_aponta2', '_grupo'],
  '14b': ['_partida'], '15': ['_enche', '_obj', '_afundaB'], '17': ['_olhar'], '17b': ['_ajoelha', '_aosPes'], '18': ['_ajoelha'], '19': ['_grupo'], '19b': ['_grupo'], '20': ['_ajoelha', '_aosPes'], '21b': ['_aponta2'], '22': ['_partida'], '23': ['_larga'], '24': ['_partida'] };   // [149]
// o casco convexo (pixels da tela) de todos os vértices dos meshes VISÍVEIS de um objeto; null se algum vértice está atrás da câmera
function cascoTela(G) { const pts = [], V = V3(); let atras = false; G.updateMatrixWorld(true);
  G.traverse(m => { if (atras || !m.isMesh || !visivel(m) || !m.geometry) return; const pa = m.geometry.attributes.position, st = Math.max(1, Math.floor(pa.count / 400));
    for (let i = 0; i < pa.count; i += st) { V.fromBufferAttribute(pa, i).applyMatrix4(m.matrixWorld); const q = proj(V.x, V.y, V.z); if (q[2] >= 1) { atras = true; return; } pts.push([(q[0] + 1) * W / 2, (1 - q[1]) * H / 2]); } });
  if (atras || pts.length < 3) return null;
  pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
  for (const p of pts) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (const p of [...pts].reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  return lo.slice(0, -1).concat(up.slice(0, -1)); }
const dSeg = (p, a, b) => { const vx = b[0] - a[0], vy = b[1] - a[1], L2 = vx * vx + vy * vy || 1, k = Math.max(0, Math.min(1, ((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / L2)); return Math.hypot(p[0] - a[0] - k * vx, p[1] - a[1] - k * vy); };
// a cabeça desenhada na tela: centro (rosto) e raio até a PONTA DA ORELHA (u 476) ou o topo do cabelo (v 135), o maior (regra 109 · revisão v111 de 110)
function cabecaR(k) { const F = rostoCartao(k), qF = proj(F.x, F.y, F.z); if (qF[2] >= 1) return null; const C = [(qF[0] + 1) * W / 2, (1 - qF[1]) * H / 2];
  const R = Math.max(...[poseCartao(k, 476, 300), poseCartao(k, 124, 300), poseCartao(k, 300, 135)].map(P => { const q = proj(P.x, P.y, P.z); return Math.hypot((q[0] + 1) * W / 2 - C[0], (1 - q[1]) * H / 2 - C[1]); }));
  return { C, R, dentro: Math.abs(qF[0]) <= 1.05 && Math.abs(qF[1]) <= 1.05 }; }
// quem está NO barco (o cartão dentro do retângulo do convés)
const dentroBarco = k => { if (!BARCO.visible) return false; const P = cards[k].m.position; return Math.abs(P.x - _bc.x) < 3.0 && Math.abs(P.z - _bc.z) < 0.8 && P.y > 0.0; };
const dentroBarco2 = k => { if (!BARCO2.visible) return false; const P = cards[k].m.position; return Math.abs(P.x - _bc2.x) < 3.0 && Math.abs(P.z - _bc2.z) < 0.8 && P.y > 0.0; };   // [149] o 2º barco (o convés afundado chega a y ≈ 0,02)
function auditoria111(res, vis) {
  const vk = vis.map(([k]) => k);
  // (V1 · de 106/110, regras 1/53/57/196 + pedido) AJOELHADO só com a câmera a ≥ 35° E com o MARCADOR (as solas à mostra); SENTADO é proibido (de frente lê em pé)
  for (const k of vk) { const po = _pose[k] || {};
    if ((po.sd || 0) > 0.01) res.caixas.push(`${k} SENTADO (regra 196: de frente lê em pé)`);
    if ((po.aj || 0) > 0.5) { const a = angCam(); if (a < 35) res.caixas.push(`${k} AJOELHADO com a câmera a ${a.toFixed(0)}° (< 35°: regras 1/57)`); if (!po.solas) res.caixas.push(`${k} AJOELHADO sem o marcador (as solas à mostra: regra 53)`); } }
  //   (V1b · regra 2) o AJOELHAR é animado: aj muda no máximo 0,25 por quadro; depois de _ajoelha.b todos de joelhos
  if (_ajoelha) { const f = Math.round(_t * 30), cur = {};
    for (const k of _ajoelha.ks) { if (!cards[k].m.visible) continue; const aj = (_pose[k] || {}).aj || 0; cur[k] = aj;
      if (_t > _ajoelha.b + 0.05 && aj < 0.99) res.caixas.push(`AJOELHA: ${k} ainda não está de joelhos depois de ${_ajoelha.b}`);
      const P = _ajH[f - 1]; if (P && P.cena === _cena && P.aj[k] !== undefined && Math.abs(aj - P.aj[k]) > 0.25) res.caixas.push(`AJOELHA de ${k} SALTA ${Math.abs(aj - P.aj[k]).toFixed(2)} num quadro (regra 2)`); }
    _ajH[f] = { cena: _cena, aj: cur }; }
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
  // (GR · regras 7/51/64, de 093 + pedido) PLANO DE GRUPO: o _alt é OBRIGATÓRIO (> 0) e cada pessoa do _grupo à vista tem ≥ max(_alt, 25%) da altura do quadro.
  //   A isenção _grupo.geral ('de longe', 'fim') só vale em plano SEM verbo; no plano de um instante de AÇÃO (ACOES) ela é ERRO
  if (_grupo) { if (!(_alt > 0)) res.caixas.push(`GRUPO "${_grupo.nome}" sem _alt (regra 64: a altura mínima vale para todos do grupo)`);
    const geral = typeof _grupo.geral === 'string' && _grupo.geral.length > 2;
    if (geral && planoVerbo(_t)) res.caixas.push(`GRUPO "${_grupo.nome}" isento como 'geral' num plano de VERBO (regras 7/51: no verbo, todos com ≥ 25%)`);
    if (!geral) { const mn = Math.max(_alt || 0, 0.25);
      for (const k of _grupo.ks) { if (!cards[k].m.visible) continue; const P = cards[k].m.position, T = topoCartao(k), h = (proj(T.x, T.y, T.z)[1] - proj(P.x, P.y, P.z)[1]) / 2;
        if (h < mn - 1e-3) res.caixas.push(`GRUPO "${_grupo.nome}": ${k} com ${(h * 100).toFixed(0)}% < ${(mn * 100).toFixed(0)}% da altura (regras 7/51)`); } } }
  // (CO · regra 109, generaliza a tenda de 093) o CONTORNO INTEIRO de cada objeto de cenário (o barco, pedras, palmeiras, arbustos, a onda grande: o casco convexo dos
  //   vértices projetados) a menos de 2% da largura do contorno da cabeça (até a ponta da ORELHA) de quem está NA FRENTE dele = lê como capuz, chapéu ou fio.
  //   A cabeça inteira dentro da silhueta, longe das arestas, passa; quem está DENTRO do barco não conta para o barco
  if (_fora) { const objs = [['o barco', BARCO], ['o 2º barco', BARCO2], ['a onda grande', ONDA_F], ...CENARIO.filter(c => c.tipo !== 'canga').map(c => [c.tipo, c.g])];
    for (const [nome, G] of objs) { if (!visivel(G)) continue; const bb = new THREE.Box3().setFromObject(G); if (bb.isEmpty()) continue; const cO = bb.getCenter(V3()), dO = cam.position.distanceTo(cO); if (dO > 40) continue;
      let hull = null;
      for (const [k, cc] of vis) { if ((_pose[k] || {}).luz || cam.position.distanceTo(cc.m.position) > dO || (G === BARCO && (dentroBarco(k) || _passa.includes(k))) || (G === BARCO2 && dentroBarco2(k))) continue;   // quem PASSA por cima da borda encosta nela (é o verbo)
        const cb = cabecaR(k); if (!cb || !cb.dentro) continue; if (hull === null) { hull = cascoTela(G) || false; } if (!hull) break;
        let dm = 1e9; for (let i = 0; i < hull.length; i++) dm = Math.min(dm, dSeg(cb.C, hull[i], hull[(i + 1) % hull.length]));
        if (dm < cb.R + 0.02 * W) res.caixas.push(`CONTORNO de ${nome} encosta na cabeça de ${k} (vão ${Math.max(0, dm - cb.R).toFixed(0)} px < ${(0.02 * W).toFixed(0)}: regra 109)`); } } }
  // (A1 · pedido "andando sobre a água, mostrando os pés") quem está SOBRE A ÁGUA tem o cartão na superfície (y entre −0,03 e 0,06); no plano com _pes os PÉS estão no quadro;
  //   e ninguém está no lago (z < SH − 0,5) fora do barco sem estar declarado sobre a água ou afundando
  for (const k of _sobreAgua) { if (!cards[k].m.visible) continue; const P = cards[k].m.position;
    if (P.y < -0.03 || P.y > 0.06) res.caixas.push(`SOBRE A ÁGUA: ${k} fora da superfície (y ${P.y.toFixed(2)})`);
    if (_pes) { const q = proj(P.x, P.y, P.z); if (q[1] < -0.94 || Math.abs(q[0]) > 1) res.caixas.push(`SOBRE A ÁGUA: os PÉS de ${k} fora do quadro (pedido: mostrar os pés na superfície)`); } }
  for (const k of vk) { const P = cards[k].m.position; if (P.z > SH - 0.5 || dentroBarco(k) || dentroBarco2(k) || _sobreAgua.includes(k) || (_afunda && _afunda.k === k) || _passa.includes(k)) continue;   // _passa: passando por cima da borda (0,65 s)
    if (P.y < 0.3) res.caixas.push(`${k} NO LAGO (x ${(P.x - LX).toFixed(1)}, z ${P.z.toFixed(1)}) sem estar no barco nem declarado sobre a água`); }
  // (MEDO · regra 36) quem tem medo: nunca sorriso e nenhum braço erguido acima do ombro (lê como festa) — [149] usado no 16 (quase afundando)
  for (const k of _medo) { if (!cards[k].m.visible) continue; const po = _pose[k] || {};
    if (FAMILIA(po.e) === 'alegre') res.caixas.push(`MEDO de ${k} com SORRISO ('${po.e}': regra 36)`);
    for (const sd of [-1, 1]) if (po.arms && bracoPos(po.arms, sd).mao[1] < 455) { res.caixas.push(`MEDO de ${k} com o braço ERGUIDO acima do ombro (regra 36 lê como festa)`); break; } }
  // (J1 · tom) Jesus nunca bravo nem com desprezo; nunca LUA em disco nem figura de luz (Deus só como luz, e aqui nem isso)
  if (cards.jesus.m.visible && ['raiva', 'trama'].includes(FAMILIA((_pose.jesus || {}).e))) res.caixas.push(`JESUS com cara de ${FAMILIA(_pose.jesus.e)} ('${_pose.jesus.e}')`);
  if (LUA.visible) res.caixas.push('LUA em DISCO no céu da noite (pedido: sem disco)');
  // ═════════ [rev 1 · v112] ═════════
  const SPx = P => { const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; }, fq = Math.round(_t * 30);
  // (R1 · regras 7/51/64/193) GERAL REAGE: num plano "geral" ninguém troca de expressão (a reação pede ≥ 25%; não depende de ACOES escrito à mão)
  if (_grupo && _grupo.geral) for (const k of _grupo.ks) { if (!cards[k].m.visible || !_pose[k]) continue; const id = _cena + '|' + k;
    if (!(id in _geralE)) _geralE[id] = _pose[k].e; else if (_geralE[id] !== _pose[k].e) res.caixas.push(`GERAL REAGE: ${k} troca de expressão ('${_geralE[id]}' → '${_pose[k].e}') no plano geral (reação = plano ≥ 25%)`);
    // [rev 2] e nem de POSE/AÇÃO (remar, ajoelhar, erguer o braço, andar): as mãos no cartão andam ≤ 40, o ajoelhar não muda
    const po = _pose[k], mh = po.arms ? [-1, 1].map(sd => bracoPos(po.arms, sd).mao) : null, aj = po.aj || 0;
    if (!(id in _geralP)) _geralP[id] = { mh, aj }; else { const g = _geralP[id], dm = mh && g.mh ? Math.max(...[0, 1].map(i => Math.hypot(mh[i][0] - g.mh[i][0], mh[i][1] - g.mh[i][1]))) : 0;
      if (dm > 40 || Math.abs(aj - g.aj) > 0.1 || po.walk) res.caixas.push(`GERAL AGE: ${k} muda de pose/ação no plano geral (${dm > 40 ? 'a mão anda ' + dm.toFixed(0) : Math.abs(aj - g.aj) > 0.1 ? 'ajoelha' : 'anda'}: ação = plano ≥ 25%, regras 7/51/64)`); } }
  // [rev 2 · regras 7/51/64] o plano GERAL nunca cobre o momento-TÍTULO ("verdadeiramente tu és… o Filho de Deus": de TITULO_T ao fim)
  if (_grupo && _grupo.geral && _t >= TITULO_T) res.caixas.push(`GERAL no momento-título (${TITULO_T.toFixed(2)} s em diante: o título pede ≥ 25%, regras 7/51/64)`);
  // [rev 2 · regras 7/38/51/112/173] VERBO SEM FOCO: plano com instante de AÇÃO (ACOES) e _foco vazio ou _alt = 0 = escapa de toda a AUDIT de tamanho
  if (planoVerbo(_t) && (!_foco.length || !(_alt > 0))) res.caixas.push(`VERBO SEM FOCO: o plano ${_cena} tem verbo (ACOES) e ${!_foco.length ? '_foco vazio' : '_alt = 0'} (declare _foco/_grupo/_alt)`);
  // [rev 2] DECLARAÇÃO obrigatória: os planos que dependem de uma regra própria declaram o estado dela (apagar a declaração = ERRO, não silêncio)
  { const req = DECL_REQ[_cena.split(' ')[0]] || [], tem = { _obj: !!_obj, _partida: !!_partida, _ajoelha: !!_ajoelha, _olhar: !!_olhar, _grupo: !!_grupo, _transf: !!_transf, _lanca: !!_lanca, _aponta2: !!_aponta2, _afundaB: !!_afundaB, _enche: !!_enche, _aosPes: !!_aosPes, _larga: !!_larga, _aperta: !!_aperta, _rasga: !!_rasga };
    for (const d of req) if (!tem[d]) res.caixas.push(`DECLARAÇÃO FALTANDO: o plano ${_cena} sem ${d}`); }
  // (R2 · regras 7/64) ALTURA VISÍVEL: a altura de quem está no _foco (e no _grupo) medida só na parte que APARECE: fora d'água (o nível 0) e acima da borda do barco do lado da câmera
  if (_alt > 0) for (const k of new Set([..._foco, ...(_grupo ? _grupo.ks : [])])) { if (!cards[k].m.visible || (_pose[k] || {}).luz) continue; const P = cards[k].m.position, T = topoCartao(k), yt = SPx(T)[1];
    let yb = SPx(P)[1]; if (P.y < -0.02) yb = Math.min(yb, SPx(V3(P.x, 0, P.z))[1]);
    for (const [BB, dB] of [[BARCO, dentroBarco], [BARCO2, dentroBarco2]]) if (dB(k) && BB.visible) { const L = BB.worldToLocal(P.clone()), sCam = BB.worldToLocal(cam.position.clone()).z > 0 ? 1 : -1, G = BB.localToWorld(V3(L.x, DECK + 0.5, sCam * 1.1)), g = SPx(G); if (g[2] < 1) yb = Math.min(yb, g[1]); }   // [149] a borda do barco em que a pessoa está
    const av = (yb - yt) / H, lim = Math.max(_alt, _grupo && !_grupo.geral && _grupo.ks.includes(k) ? 0.25 : 0) - 0.004;
    if (av < lim) res.caixas.push(`ALTURA VISÍVEL de ${k} ${(av * 100).toFixed(1)}% < ${(lim * 100 + 0.4).toFixed(0)}% (só a parte fora d'água/do casco conta: regras 7/64)`); }
  // (R6 · regras 68/181/65) FATIA DE CENÁRIO: o barco (e cada peça do cenário) cortado na borda do lado com menos de 12% da largura à vista (lê lâmina/barbatana)
  //   [rev 2] medido pela SILHUETA (os vértices projetados dentro da altura do quadro), não pela caixa alinhada
  for (const [nome, G] of [['o barco', BARCO], ['o 2º barco', BARCO2], ...CENARIO.map(c => [c.tipo, c.g])]) { if (!visivel(G)) continue; let x0 = 9e9, x1 = -9e9, ok = true; const V = V3(); G.updateMatrixWorld(true);
    G.traverse(m => { if (!ok || !m.isMesh || !visivel(m) || !m.geometry) return; const pa = m.geometry.attributes.position, st = Math.max(1, Math.floor(pa.count / 600));
      for (let i = 0; i < pa.count; i += st) { V.fromBufferAttribute(pa, i).applyMatrix4(m.matrixWorld); const q = proj(V.x, V.y, V.z); if (q[2] >= 1) { ok = false; return; } if (q[1] < -1 || q[1] > 1) continue; x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); } });
    if (!ok || x0 > x1) continue; const vis = Math.min(x1, 1) - Math.max(x0, -1);
    if ((x0 < -1 || x1 > 1) && vis > 0 && vis < 0.24) res.caixas.push(`FATIA DE CENÁRIO: ${nome} cortado na borda com só ${(vis / 2 * 100).toFixed(1)}% da largura à vista (regra 68: inteiro ≥ 5% da borda ou fora; < 12% = lâmina)`); }
  // (R7 · regras 4/82/107) MÃO NO QUADRIL: o punho na altura do quadril, junto do corpo, com o cotovelo dobrado (> 55°) = "mão na cintura"/dar de ombros
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms || po.aj > 0.5 || po.luz || po.ora) continue;
    for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), a1 = Math.atan2(b.cot[1] - b.sh[1], b.cot[0] - b.sh[0]), a2 = Math.atan2(b.mao[1] - b.cot[1], b.mao[0] - b.cot[0]);
      let dobra = Math.abs(a2 - a1) * 180 / Math.PI; if (dobra > 180) dobra = 360 - dobra;
      // [v115 · brecha do revisor do v112] SEM isenção de concha/palma: o gestoP marcava 'concha' desde k > 0,001 e isentava o braço inteiro na transição (o punho passava pelo
      //   quadril com a palma "para cima"). E a mão > 40 px para DENTRO não é mais isenta: na faixa do quadril/barriga, com o cotovelo dobrado e PARA FORA (> 45 px além do ombro,
      //   como na Q da base; o braço solto tem 36 e as mãos postas 42), é a "mão na barriga com o cotovelo para fora" (regras 4/197). Casos: ?teste=gestoQuadril2, gestoReto, maoBarriga
      const id = _cena + '|q|' + k + sd, lado = (b.mao[0] - b.sh[0]) * sd, cotFora = (b.cot[0] - b.sh[0]) * sd, faixa = b.mao[1] > 540 && b.mao[1] < 690 && dobra > 55;
      const quadril = faixa && lado > -40 && lado < 70, barriga = faixa && lado <= -40 && cotFora > 45;   /* > 45: o mesmo 'cotovelo para fora' da Q da base (as mãos postas da oração têm 42) */
      if (!quadril && !barriga) { if (_qdF[id] !== fq) { _qdN[id] = 0; _qdF[id] = fq; } continue; }
      if (_qdF[id] !== fq) { _qdN[id] = (_qdN[id] || 0) + 1; _qdF[id] = fq; }   /* [rev 2] 2 quadros seguidos (como a Q da base, regra 96) */
      if (_qdN[id] >= 2) { res.caixas.push(quadril ? `MÃO NO QUADRIL de ${k} (${sd < 0 ? 'esquerda' : 'direita'}: punho em u ${b.mao[0].toFixed(0)}, v ${b.mao[1].toFixed(0)}, cotovelo dobrado ${dobra.toFixed(0)}°)`
        : `MÃO NA BARRIGA de ${k} com o cotovelo para fora (${sd < 0 ? 'esquerda' : 'direita'}: punho em u ${b.mao[0].toFixed(0)}, v ${b.mao[1].toFixed(0)}, cotovelo ${cotFora.toFixed(0)} px para fora do ombro, dobrado ${dobra.toFixed(0)}°)`); break; } } }
}
// ═════════ [149] AUDIT da PESCA (cada regra com casos em testeQuebra que PRECISAM falhar, inclusive no LIMITE EXATO: partes/testes.sh) ═════════
const _p149 = {};   // memória por plano (id = cena|regra): a 1ª medida do plano e o quadro anterior (a AUDIT roda 2× no mesmo t: compara com o quadro f − 1)
const AF_NOM = BARCO_Y + (DECK + 0.5) * BOAT_S;   // a borda livre NORMAL do barco (sem peso, sem onda): 0,58 m
// [149 r2 · regras 68/107/179] as PONTAS de madeira dos cascos (a roda de proa e a de popa: a aresta de dentro, do convés até a ponta, e a curva de fora perto da ponta),
//   nos dois costados e no meio, na TELA (px). O r1 reprovou porque a popa de um barco e a proa do outro, encostados na praia, cruzavam na tela e formavam um X / uma cruz
const _STEM = (() => { const q = (a, c, b, u) => [(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]];
  const proa = [[3.6, DECK], [4.5, 1.55], ...[0.85, 0.7, 0.55].map(u => q([2.3, -0.5], [3.9, -0.4], [4.5, 1.55], u))], popa = [[-3.5, DECK], [-4.3, 1.45], ...[0.15, 0.3, 0.45].map(u => q([-4.3, 1.45], [-3.9, -0.4], [-2.5, -0.5], u))];
  return { proa, popa }; })();
function pontasTela(G) { G.updateMatrixWorld(true); const out = [];
  for (const nome of ['proa', 'popa']) for (const z of [-1.05, 0, 1.05]) { const pl = _STEM[nome].map(([x, y]) => { const P = G.localToWorld(V3(x, y, z)), q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; });
    if (pl.some(p => p[2] >= 1)) continue; out.push({ nome, z, pl }); }
  return out; }
const _segSeg = (a, b, c, d) => { const cr = (o, p, r) => (p[0] - o[0]) * (r[1] - o[1]) - (p[1] - o[1]) * (r[0] - o[0]), d1 = cr(c, d, a), d2 = cr(c, d, b), d3 = cr(a, b, c), d4 = cr(a, b, d);
  if (((d1 > 0) !== (d2 > 0)) && ((d3 > 0) !== (d4 > 0))) return 0; return Math.min(dSeg(a, c, d), dSeg(b, c, d), dSeg(c, a, b), dSeg(d, a, b)); };
// o menor vão (px) entre a ponta de madeira de um casco e a do outro, só com as duas DENTRO do quadro (uma ponta fora do quadro não forma X); Infinity se não há par
function vaoPontas149() { if (!BARCO.visible || !BARCO2.visible) return { d: Infinity }; const A = pontasTela(BARCO), Bp = pontasTela(BARCO2), den = p => p[0] >= 0 && p[0] <= W && p[1] >= 0 && p[1] <= H;
  let best = { d: Infinity };
  for (const a of A) for (const b of Bp) { if (!a.pl.some(den) || !b.pl.some(den)) continue;
    for (let i = 0; i + 1 < a.pl.length; i++) for (let j = 0; j + 1 < b.pl.length; j++) { const d = _segSeg(a.pl[i], a.pl[i + 1], b.pl[j], b.pl[j + 1]); if (d < best.d) best = { d, a: a.nome, b: b.nome }; } }
  return best; }
// [149 r3 · regras 109/132/174 + revisão r2] o menor vão (px) entre o CONTORNO de um objeto de cenário (casco convexo na tela) e o DESENHO da cabeça de k: o círculo até a
//   ponta da orelha/topo do cabelo E os pixels do cabelo, da barba, do véu e do turbante (a barba longa e o cabelo nos ombros ficam fora do círculo). Só objetos ATRÁS de k.
//   O r2 reprovou o 04: a popa do barco encostava na barba e no cabelo de Jesus (o círculo da cabeça passava, a barba não)
function vaoCenarioCabeca149(k) { const c = cards[k]; if (!c.m.visible) return null; const cb = cabecaR(k); if (!cb || !cb.dentro) return null;
  const objs = [['o barco', BARCO], ['o 2º barco', BARCO2], ['a onda grande', ONDA_F], ...CENARIO.filter(o => o.tipo !== 'canga').map(o => [o.tipo, o.g])], dk = cam.position.distanceTo(c.m.position);
  let best = null, pix = null;
  for (const [nome, G] of objs) { if (!visivel(G)) continue; if ((G === BARCO && (dentroBarco(k) || _passa.includes(k))) || (G === BARCO2 && dentroBarco2(k))) continue;
    const bb = new THREE.Box3().setFromObject(G); if (bb.isEmpty()) continue; if (cam.position.distanceTo(bb.getCenter(V3())) < dk) continue; const hull = cascoTela(G); if (!hull) continue;
    const dH = p => { let m = 1e9; for (let i = 0; i < hull.length; i++) m = Math.min(m, dSeg(p, hull[i], hull[(i + 1) % hull.length])); return m; };
    let d = dH(cb.C) - cb.R; if (pix === null) pix = pixelsCabelo(k); for (const p of pix) d = Math.min(d, dH(p));
    if (!best || d < best.d) best = { d, nome }; }
  return best; }
// [149 r3 · regras 117/186 + revisão r2] "EM PÉ NA CABEÇA": um cartão mais LONGE da câmera com os pés (a base do cartão, entre u 200 e 400) por cima da cabeça desenhada de um
//   cartão mais PERTO (na mesma faixa de x da cabeça, u 124–476) e a menos de 5% da altura acima do topo dela (ou já sobre ela, até o queixo) lê como gente de pé na cabeça
function pesNaCabeca149(vis) { const out = [], SPq = P => { const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; };
  for (const [a, ca] of vis) for (const [b, cbb] of vis) { if (a === b) continue; const da = cam.position.distanceTo(ca.m.position), db = cam.position.distanceTo(cbb.m.position); if (da <= db) continue;
    const pe = [SPq(poseCartao(a, 200, 975)), SPq(poseCartao(a, 400, 975))], cab = [SPq(poseCartao(b, 124, 300)), SPq(poseCartao(b, 476, 300))], topo = SPq(topoCartao(b)), queixo = SPq(poseCartao(b, 300, 470));
    if ([...pe, ...cab, topo].some(q => q[2] >= 1)) continue;
    const x0 = Math.max(Math.min(pe[0][0], pe[1][0]), Math.min(cab[0][0], cab[1][0])), x1 = Math.min(Math.max(pe[0][0], pe[1][0]), Math.max(cab[0][0], cab[1][0])); if (x1 <= x0) continue;
    const yp = (pe[0][1] + pe[1][1]) / 2, folga = (topo[1] - yp) / H; if (yp > queixo[1]) continue;
    if (folga < 0.05) out.push({ a, b, folga }); }
  return out; }
function auditoria149(res, vis) {
  const SPx = P => { const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; }, fq = Math.round(_t * 30), mem = (id, v) => { const o = _p149[id], mesmo = o && o.cena === _cena, pv = mesmo && o.f === fq ? o.pv : mesmo && o.f === fq - 1 ? o.v : undefined; _p149[id] = { f: fq, v, pv, ini: mesmo && o.ini !== undefined ? o.ini : v, cena: _cena }; return pv; };   /* [v150 rev] a 2ª passada no MESMO quadro (o AUDIT devolve a 2ª) compara com o mesmo quadro f − 1 que a 1ª: antes ela via o.f === fq e não comparava nada */
  const iniDe = id => _p149[id] && _p149[id].cena === _cena ? _p149[id].ini : undefined;
  const centro = G => { const bb = new THREE.Box3().setFromObject(G); return bb.getCenter(V3()); };
  const maoMeio = (k, po) => { const a = bracoPos(po.arms, -1).mao, b = bracoPos(po.arms, 1).mao; return SPx(poseCartao(k, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2)); };
  // (P1 · regras 32/46/47 + o verbo "lançar") a REDE LANÇADA: antes da soltura ela está DESENHADA nas mãos de quem lança (e o disco 3D escondido); depois, só o disco (um dono só);
  //   no 1º quadro da soltura o disco sai das mãos (≤ 3% da largura); no voo não salta > 5% da largura num quadro; pousa NA ÁGUA (y ≤ 0,05) e pousa até o fim da palavra "lançam"
  if (_lanca) { const { k, obj, solta, pousa } = _lanca, po = _pose[k] || {};
    if (_t < solta) { if (!po.rede) res.caixas.push(`LANÇA: ${k} sem a rede nas mãos antes da soltura`); if (visivel(obj)) res.caixas.push('LANÇA: a rede 3D já voando antes da soltura (dois donos: regra 46)'); }
    else { if (po.rede) res.caixas.push(`LANÇA: a rede ainda DESENHADA nas mãos de ${k} depois da soltura (dois donos: regra 46)`); if (!visivel(obj)) res.caixas.push('LANÇA: a rede sumiu depois da soltura');
      else { const c = SPx(centro(obj)), ant = mem(_cena + '|lanca', c);
        if (_t < solta + 1 / 30 - 1e-6) { const m = maoMeio(k, po), d = Math.hypot(c[0] - m[0], c[1] - m[1]) / W; if (d > 0.03) res.caixas.push(`LANÇA: a rede sai a ${(d * 100).toFixed(1)}% da largura das mãos de ${k} (> 3%)`); }
        if (ant && _t > solta + 1e-6) { const d = Math.hypot(c[0] - ant[0], c[1] - ant[1]) / W; if (d > 0.05) res.caixas.push(`LANÇA: a rede SALTA ${(d * 100).toFixed(1)}% da largura num quadro (> 5%: regra 47)`); }
        if (_t >= pousa - 1e-6 && obj.position.y > 0.05) res.caixas.push(`LANÇA: a rede não pousou na água (y ${obj.position.y.toFixed(2)} m)`); } }
    if (pousa > 30.88 + 1e-6) res.caixas.push(`LANÇA: a rede pousa em ${pousa.toFixed(2)} s, depois de "lançam" (30,88: regra 32, chega na palavra)`); }
  // (P2 · regras 3/173/187) APONTAR / FAZER SINAL para algo longe: depois de 'desde', a mão de cada um fica na linha ombro → alvo (desvio ≤ 30° na TELA) e o alvo está À FRENTE
  //   da câmera (um ponto atrás da câmera inverte o lado: regra 187)
  if (_aponta2 && _t >= _aponta2.desde) { const A = _aponta2.alvo(), qa = SPx(A);
    if (qa[2] >= 1) res.caixas.push('APONTA: o alvo está ATRÁS da câmera (o lado na tela sai invertido: regra 187)');
    else for (const k of _aponta2.ks) { const po = _pose[k]; if (!po || !cards[k].m.visible) continue; const b = bracoPos(po.arms, _aponta2.sd), S = SPx(poseCartao(k, ...b.sh)), M = SPx(poseCartao(k, ...b.mao));
      const a1 = Math.atan2(M[1] - S[1], M[0] - S[0]), a2 = Math.atan2(qa[1] - S[1], qa[0] - S[0]); let d = Math.abs(a1 - a2) * 180 / Math.PI; if (d > 180) d = 360 - d;
      if (d > 30) res.caixas.push(`APONTA: a mão de ${k} a ${d.toFixed(1)}° da linha ombro → alvo (> 30°: regra 173)`); } }
  // (P3 · o verbo "quase afundando" + regra 2) os barcos DESCEM: a borda livre (a borda de cima acima da água) cai a ≤ 2/3 da do 1º quadro do plano (o casco desce ≥ 1/3 do que
  //   estava fora d'água), mas o CONVÉS nunca vai abaixo da água (é QUASE: ninguém com os pés n'água); animado (≤ 0,02 m por quadro)
  if (_afundaB) _afundaB.objs.forEach((G, i) => { if (!G.visible) return; const id = _cena + '|af' + i, fb = bordaLivre(G), ant = mem(id, fb), ini = iniDe(id), deck = G.localToWorld(V3(0, DECK, 0)).y;
    if (ant !== undefined && Math.abs(fb - ant) > 0.02) res.caixas.push(`AFUNDANDO: o barco ${i + 1} SALTA ${Math.abs(fb - ant).toFixed(3)} m num quadro (> 0,02: regra 2)`);
    if (deck < 0) res.caixas.push(`AFUNDANDO: o convés do barco ${i + 1} abaixo da água (${deck.toFixed(3)} m): afundou de vez, não "quase"`);
    if (_t >= _afundaB.b && ini !== undefined && fb > ini * 2 / 3) res.caixas.push(`AFUNDANDO: a borda livre do barco ${i + 1} só caiu para ${(fb / ini * 100).toFixed(1)}% (> 66,7%: não lê "quase afundando")`); });
  //   (continuidade, regra 169) depois do 16 e até eles voltarem à terra (22), os barcos à vista continuam CHEIOS e BAIXOS
  if (_t >= 40.35 && _t < 56.70) [BARCO, BARCO2].forEach((G, i) => { if (!G.visible) return; if (bordaLivre(G) > AF_NOM * 2 / 3 + 0.012) res.caixas.push(`AFUNDADO DESFEITO: o barco ${i + 1} voltou a boiar alto depois de "afundando" (regra 169)`); });
  // (P4 · "tá enchendo tudo" + regra 169) os montes de PEIXE crescem no plano (nunca encolhem) e chegam cheios ao fim; depois do 15, todo barco à vista está CHEIO
  if (_enche) [BARCO, BARCO2].forEach((G, i) => { if (!G.visible) return; const s = G.userData.pilhas[0].visible ? G.userData.pilhas[0].scale.y : 0, ant = mem(_cena + '|en' + i, s);
    if (ant !== undefined && s < ant - 1e-6) res.caixas.push(`ENCHENDO: os peixes do barco ${i + 1} ENCOLHEM (${ant.toFixed(2)} → ${s.toFixed(2)})`);
    if (_t >= _enche.b && s < 0.999) res.caixas.push(`ENCHENDO: o barco ${i + 1} não ficou cheio no fim (${s.toFixed(2)})`); });
  if (_t >= 38.15) [BARCO, BARCO2].forEach((G, i) => { if (!G.visible) return; if (G.userData.pilhas.some(P => !P.visible || P.scale.y < 0.999)) res.caixas.push(`PEIXES SUMIRAM: o barco ${i + 1} sem os peixes depois de "enchendo" (regra 169)`); });
  // (P5 · regra 37 "aos pés") quem desaba AOS PÉS de alguém: de joelhos a ≤ 0,9 m (no chão do barco) de quem está EM PÉ
  if (_aosPes && cards[_aosPes.k].m.visible && cards[_aosPes.de].m.visible) { const a = cards[_aosPes.k].m.position, b = cards[_aosPes.de].m.position, d = Math.hypot(a.x - b.x, a.z - b.z), pa = _pose[_aosPes.k] || {}, pb = _pose[_aosPes.de] || {};
    if ((pa.aj || 0) > 0.5 && d > 0.9) res.caixas.push(`AOS PÉS: ${_aosPes.k} de joelhos a ${d.toFixed(2)} m de ${_aosPes.de} (> 0,9 m: não está aos pés)`);
    if ((pb.aj || 0) > 0.01 || (pb.sd || 0) > 0.01) res.caixas.push(`AOS PÉS: ${_aosPes.de} não está em pé`); }
  // (P6 · regras 46/47/102/119 + "largam tudo") a rede LARGADA: antes da soltura desenhada na mão (o monte 3D escondido); depois só o monte; no 1º quadro o topo dele está
  //   na mão (≤ 3% da largura); cai sem salto (≤ 5% por quadro) e termina NO CHÃO (y ≤ 0,05) e fica lá (nos planos seguintes, sempre no chão)
  if (_larga) { const { k, obj, solta, chao } = _larga, po = _pose[k] || {};
    if (_t < solta) { if (!po.rede) res.caixas.push(`LARGA: ${k} sem a rede na mão antes de largar`); if (visivel(obj)) res.caixas.push('LARGA: a rede 3D já no chão antes de largar (dois donos: regra 46)'); }
    else { if (po.rede) res.caixas.push(`LARGA: a rede ainda desenhada na mão de ${k} depois de largar (dois donos: regra 46)`); if (!visivel(obj)) res.caixas.push('LARGA: a rede largada sumiu');
      else { const bb = new THREE.Box3().setFromObject(obj), top = SPx(V3((bb.min.x + bb.max.x) / 2, bb.max.y, (bb.min.z + bb.max.z) / 2)), c = SPx(centro(obj)), ant = mem(_cena + '|larga', c);
        if (_t < solta + 1 / 30 - 1e-6) { const h = bracoPos(po.arms, 1).mao, M = SPx(poseCartao(k, h[0], h[1])), d = Math.hypot(top[0] - M[0], top[1] - M[1]) / W; if (d > 0.03) res.caixas.push(`LARGA: a rede começa a cair a ${(d * 100).toFixed(1)}% da largura da mão de ${k} (> 3%)`); }
        if (ant && Math.hypot(c[0] - ant[0], c[1] - ant[1]) / W > 0.05) res.caixas.push(`LARGA: a rede SALTA ${(Math.hypot(c[0] - ant[0], c[1] - ant[1]) / W * 100).toFixed(1)}% da largura num quadro (> 5%: regra 47)`);
        if (_t >= chao - 1e-6 && bb.min.y > 0.05) res.caixas.push(`LARGA: a rede largada não chegou ao chão (fundo a ${bb.min.y.toFixed(2)} m: regra 138, sem apoio)`); } } }
  if (_t >= 59.45 && visivel(MONTE_A)) { const bb = new THREE.Box3().setFromObject(MONTE_A); if (bb.min.y > 0.05) res.caixas.push(`LARGA: a rede largada FLUTUA (fundo a ${bb.min.y.toFixed(2)} m) depois de cair`); }
  // (P7 · regra 46) a REDE num dono só: com a rede 3D à vista (o disco, o saco ou o monte), ninguém tem a rede DESENHADA nas mãos
  if ([DISCO, SACO, MONTE_A].some(visivel)) for (const [k] of vis) if ((_pose[k] || {}).rede) res.caixas.push(`REDE DUPLA: ${k} com a rede desenhada e a rede 3D à vista (regra 46)`);
  // (P8 · "a multidão APERTA" + regra 10) quem aperta ANDA para cima do alvo: a distância de cada um até ele cai ≥ 0,5 m entre a e b (≥ 0,5 m/s por ≥ 1 s: regra 10), sem recuar
  if (_aperta) for (const k of _aperta.ks) { if (!cards[k].m.visible) continue; const a = cards[k].m.position, b = cards[_aperta.alvo].m.position, d = Math.hypot(a.x - b.x, a.z - b.z), id = _cena + '|ap' + k, ant = mem(id, d), ini = iniDe(id);
    if (ant !== undefined && d > ant + 0.005) res.caixas.push(`APERTA: ${k} se AFASTA de ${_aperta.alvo}`);
    if (_t >= _aperta.b && ini !== undefined && ini - d < 0.5) res.caixas.push(`APERTA: ${k} chegou só ${(ini - d).toFixed(2)} m mais perto de ${_aperta.alvo} (< 0,5 m: regra 10)`); }
  // (P9 · "a rede começa a RASGAR") o rasgo ACONTECE no plano: antes de a, a rede inteira; depois de b, o buraco aberto e os fios arrebentados à vista
  if (_rasga) { if (_t < _rasga.a && RASGO.visible) res.caixas.push('RASGA: a rede já rasgada antes da palavra');
    if (_t >= _rasga.b && !(RASGO.visible && visivel(SACO) && BURACO.scale.x > 0.2)) res.caixas.push('RASGA: depois de "rasgar" a rede não mostra o buraco aberto'); }
  // (P11 · r1 bloqueante · regras 68/107/179) X DE MADEIRA: com os dois barcos à vista, a ponta (proa/popa) de um nunca chega a < 2% da largura (o limite de aresta da
  //   regra 109) da ponta do outro na tela: duas rodas inclinadas que se cruzam ou se encostam formam um X / uma cruz ao lado de quem está na praia
  { const v = vaoPontas149(); if (v.d < 0.02 * W) res.caixas.push(`X DE MADEIRA: a ${v.a} do barco 1 e a ${v.b} do barco 2 a ${(v.d / W * 100).toFixed(1)}% da largura na tela (< 2%: lê como cruz / letra X; regras 68/107/179)`); }
  // (P8b · r1 bloqueante · regras 10/29/113/149) "a multidão APERTA" medida NA TELA: ≥ n do povo à vista e INTEIROS; a câmera PARADA no plano (câmera que anda
  //   finge o avanço: regra 149); no fim (≥ b) cada um andou ≥ 15% da largura NA DIREÇÃO do alvo; e quem é apertado (recua) termina na BEIRA (≤ 0,35 m da linha d'água)
  if (_aperta && _aperta.povo) { const alvo = cards[_aperta.alvo].m.position, xa = SPx(V3(alvo.x, alvo.y + 1.0, alvo.z))[0], ckey = [...cam.position.toArray(), ...cam.quaternion.toArray(), cam.fov].map(v => v.toFixed(3)).join(','); mem(_cena + '|apcam', ckey); const ck0 = iniDe(_cena + '|apcam');
    if (ck0 !== undefined && ck0 !== ckey) res.caixas.push('APERTA: a câmera se MOVE no plano (o avanço na tela precisa de câmera parada: regra 149)');
    let n = 0; for (const k of _aperta.povo) { const c = cards[k]; if (!c.m.visible) continue; const P = c.m.position, q = SPx(V3(P.x, P.y + 1.0, P.z)), id = _cena + '|apx' + k; mem(id, q[0]); const x0 = iniDe(id);
      let dentro = true; for (const u of [160, 440]) for (const v of [140, 960]) { const Q = SPx(poseCartao(k, u, v)); if (Q[2] >= 1 || Q[0] < 0 || Q[0] > W || Q[1] < 0 || Q[1] > H) dentro = false; } if (dentro) n++;
      if (_t >= _aperta.b && x0 !== undefined) { const av = (q[0] - x0) * Math.sign(xa - x0) / W; if (av < 0.15) res.caixas.push(`APERTA: ${k} avançou só ${(av * 100).toFixed(1)}% da largura na tela para ${_aperta.alvo} (< 15%: regras 10/29)`); } }
    if (n < _aperta.n) res.caixas.push(`APERTA: só ${n} do povo inteiros na tela (< ${_aperta.n}: "a multidão")`);
    if (_aperta.beira !== undefined && _t >= _aperta.fimRecua && alvo.z - _aperta.beira > 0.35) res.caixas.push(`APERTA: ${_aperta.alvo} não chegou à BEIRA (${(alvo.z - _aperta.beira).toFixed(2)} m da água > 0,35)`); }
  // (P12 · r2 bloqueante 1) num CLOSE (_alt ≥ 0,35) nenhuma aresta de cenário a < 3% da largura do contorno desenhado da cabeça, do cabelo ou da barba de quem está à vista
  if (_alt >= 0.35) for (const [k] of vis) { const v = vaoCenarioCabeca149(k); if (v && v.d < 0.03 * W) res.caixas.push(`ARESTA de ${v.nome} a ${(v.d / W * 100).toFixed(1)}% da largura da cabeça/barba/cabelo de ${k} num close (< 3%: regras 109/132/174)`); }
  // (P13 · r2 bloqueante 2) ninguém "de pé na cabeça" de quem está na frente (todos os cartões à vista)
  for (const { a, b, folga } of pesNaCabeca149(vis)) res.caixas.push(`PÉS de ${a} SOBRE a cabeça de ${b} (${(folga * 100).toFixed(1)}% da altura acima do topo < 5%: regras 117/186)`);
  // (P10 · regra 20) Deus não aparece nesta história: nenhuma luz divina, brilho, orbe ou coluna à vista
  if (GLOWS.some(m => m.visible) || ORBES.some(m => m.visible) || CILS.some(C => C.o > 0.01)) res.caixas.push('LUZ à vista (nesta história Deus não aparece: nenhuma luz, coluna ou brilho)');
}
