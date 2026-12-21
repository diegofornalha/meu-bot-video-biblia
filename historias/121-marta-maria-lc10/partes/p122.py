# [v122] substituições da CARA PRÓPRIA (executado por montar.py com rep() e s no escopo). O v97 (096) é a mesma passagem: aqui a casa de Marta ganha outro
#   cenário (chão de LADRILHO de barro, parede caiada com a BARRA verde-oliva, janela com as portinholas verdes, esteira de LÃ índigo, o forno de barro no canto
#   da cozinha) e a casa por fora fica caiada com o batente verde e os vasos de manjericão; os enquadramentos da sala mudam (tabela CAM122, por plano NOVO).
# — o CHÃO de ladrilho (quadrados de barro com rejunte claro): nunca chão morto (regra 94)
rep("  add(scene, new THREE.Mesh(box(10, 0.06, 13), toon('#ffffff', { map: madeira })), KX, 0, 2.4, 0);",
    "  const ladrilho = textura('#c47a4e', g => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = ['#c47a4e', '#b86e44', '#cc8656', '#bf7448'][(i * 3 + j) % 4]; g.fillRect(i * 128 + 5, j * 128 + 5, 118, 118); for (let k = 0; k < 18; k++) { g.fillStyle = `rgba(${rnd(i * 31 + j * 7 + k) > .5 ? '255,220,180' : '90,40,20'},.10)`; g.beginPath(); g.ellipse(i * 128 + 10 + rnd(k + i) * 108, j * 128 + 10 + rnd(k * 3 + j) * 108, 6 + rnd(k) * 14, 4 + rnd(k + 2) * 8, 0, 0, 7); g.fill(); } } g.strokeStyle = '#e8cfa8'; g.lineWidth = 8; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 128); g.lineTo(512, i * 128); g.stroke(); } }, 5);\n"
    "  add(scene, new THREE.Mesh(box(10, 0.06, 13), toon('#ffffff', { map: ladrilho })), KX, 0, 2.4, 0);   // [v122] o chão de LADRILHO de barro (o v97 tinha tábuas)")
# — a parede CAIADA (mais clara e amarelada que o barro rosado do v97) com a BARRA verde-oliva de 0,8 m
rep("const reboco = textura('#ecd4ae',", "const reboco = textura('#eedfb8',")
rep("  add(scene, new THREE.Mesh(box(10, 0.3, 13), toon('#7a5638')), KX, 6.65, 2.4, 0.03);",
    "  add(scene, new THREE.Mesh(box(10, 0.3, 13), toon('#7a5638')), KX, 6.65, 2.4, 0.03);\n"
    "  { const barra = toon('#6e7c44'), friso = toon('#4e5a2c');   // [v122] a BARRA verde-oliva (0,8 m) com o friso escuro em cima, no fundo e nas duas paredes do lado\n"
    "    add(scene, new THREE.Mesh(box(8.1, 0.8, 0.02), barra), KX, 0.4, -2.44, 0); (globalThis.FRISO122 ||= []).push(add(scene, new THREE.Mesh(box(8.1, 0.05, 0.03), friso), KX, 0.8, -2.435, 0));\n"
    "    for (const sd of [-1, 1]) { add(scene, new THREE.Mesh(box(0.02, 0.8, 11), barra), KX + sd * 4.04, 0.4, 2.6, 0); globalThis.FRISO122.push(add(scene, new THREE.Mesh(box(0.03, 0.05, 11), friso), KX + sd * 4.035, 0.8, 2.6, 0)); } }")
# — a JANELA com as portinholas VERDES abertas (o v97: moldura marrom simples)
rep("  // a prateleira com os jarros (alta, à direita: longe da cabeça de Marta)",
    "  for (const sd of [-1, 1]) { const p = add(scene, new THREE.Mesh(box(0.46, 0.8, 0.04), toon('#5f7a46')), KX + 1.05 + sd * 0.8, JAN_Y, -2.4, 0.012);   // [v122] as portinholas verdes, abertas\n"
    "    for (const dy of [-0.2, 0.2]) add(p, new THREE.Mesh(box(0.38, 0.03, 0.02), toon('#4a5f34')), 0, dy, 0.025, 0); }\n"
    "  // a prateleira com os jarros (alta, à direita: longe da cabeça de Marta)")
for a,b in [("[[1.12, 0.09, 0, 0.405], [1.12, 0.09, 0, -0.405], [0.09, 0.82, 0.52, 0], [0.09, 0.82, -0.52, 0]]) add(scene, new THREE.Mesh(box(w, h, 0.08), toon('#8a5a34'))", "[[1.12, 0.09, 0, 0.405], [1.12, 0.09, 0, -0.405], [0.09, 0.82, 0.52, 0], [0.09, 0.82, -0.52, 0]]) add(scene, new THREE.Mesh(box(w, h, 0.08), toon('#4e6a38'))")]: rep(a,b)
# — a ESTEIRA de lã índigo com os losangos creme (o v97: creme com listras vermelhas)
rep("toon('#ffffff', { map: textura('#ecdcb4', g => { g.strokeStyle = '#c0583a'; g.lineWidth = 14; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(0, 40 + i * 86); g.lineTo(512, 40 + i * 86); g.stroke(); } }, 1) })), KX - 0.2, 0.035, 0.35, 0);",
    "toon('#ffffff', { map: textura('#3f5a86', g => { g.fillStyle = '#e8d6a8'; for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) { const x = 32 + i * 64, y = 96 + j * 160; g.beginPath(); g.moveTo(x, y - 40); g.lineTo(x + 22, y); g.lineTo(x, y + 40); g.lineTo(x - 22, y); g.closePath(); g.fill(); } g.fillStyle = '#b8483a'; g.fillRect(0, 0, 512, 26); g.fillRect(0, 486, 512, 26); }, 1) })), KX - 0.2, 0.035, 0.35, 0);   // [v122] a esteira de lã ÍNDIGO com losangos")
# — o FORNO de barro (tanur) no canto da cozinha, no lugar da talha: o "girando pela casa com mil afazeres" tem onde girar
rep("  add(scene, new THREE.Mesh(cil(0.26, 0.2, 0.62, 14), toon('#b8743a')), KX + 3.7, 0.31, -2.05, 0.02);",
    "  { const f = add(scene, new THREE.Mesh(cil(0.34, 0.46, 0.7, 18), toon('#b06a3e')), KX + 3.55, 0.35, -1.95, 0.02);   // [v122] o FORNO de barro (tanur) no canto, com a boca escura\n"
    "    add(f, new THREE.Mesh(cil(0.2, 0.2, 0.02, 16), new THREE.MeshBasicMaterial({ color: '#3a2014' })), 0, 0.36, 0, 0);\n"
    "    for (let i = 0; i < 3; i++) add(scene, new THREE.Mesh(box(0.5, 0.07, 0.08), toon('#8a5a32')), KX + 3.0 - i * 0.05, 0.04 + i * 0.075, -2.2 + i * 0.03, 0.01).rotation.y = 0.2 * i; }   // a lenha empilhada")
# — a CASA por fora: caiada, o batente e a verga VERDES, os vasos de manjericão à direita da porta (longe de Jesus, à esquerda)
rep("  casa(PORTA_M.x, -3.9, 4.0, 3.0, 2.8, '#ead6ae');", "  casa(PORTA_M.x, -3.9, 4.0, 3.0, 2.8, '#f2e8d4');   // [v122] a casa de Marta CAIADA (as vizinhas são de barro)")
rep("  add(scene, new THREE.Mesh(box(1.5, 0.16, 0.4), toon('#9a6a3a')), PORTA_M.x, 2.3, -2.38, 0.02);   // a verga",
    "  add(scene, new THREE.Mesh(box(1.5, 0.16, 0.4), toon('#5f7a46')), PORTA_M.x, 2.3, -2.38, 0.02);   // a verga [v122: verde]\n"
    "  for (const sd of [-1, 1]) add(scene, new THREE.Mesh(box(0.1, 2.2, 0.08), toon('#5f7a46')), PORTA_M.x + sd * 0.63, 1.1, -2.46, 0.012);   // [v122] o batente verde\n"
    "  for (const [dx, r] of [[1.55, 0.2], [1.95, 0.16]]) { const v = add(scene, new THREE.Mesh(cil(r, r * 0.75, r * 1.6, 14), toon('#b8643a')), PORTA_M.x + dx, r * 0.8, -2.15, 0.015);   // [v122] os vasos de manjericão\n"
    "    for (let i = 0; i < 5; i++) add(v, new THREE.Mesh(esfera(r * 0.55, 8, 6), toon(['#5a8a3a', '#6a9a44', '#4e7c34'][i % 3])), Math.cos(i * 1.3) * r * 0.45, r * 0.95 + (i % 2) * r * 0.3, Math.sin(i * 1.3) * r * 0.3, 0.008); }")
# — os ENQUADRAMENTOS da sala: CAM122 (por plano NOVO, absoluto: yaw, ângulo de cima, distância, fov, dx, dz) vale no lugar do plano de 096 (CAMOV[BASE_DE]);
#   a busca (partes/busca122.sh) prova cada um com ?teste=cam_PP_yaw_ang_D_fov (zero ✗ da AUDIT no plano). Planos sem CAM122 ficam com a câmera de 096.
rep("const casaCam = (t, a, b, al, y0, y1, d0, d1, dy0, dy1, fov = 40, fov1 = fov) => { const o = CAMOV[BASE_DE[_cena.slice(0, 2)]];",
    "const _CB = (new URLSearchParams(location.search).get('teste') || '').match(/^cam_(\\d\\d)_(-?[\\d.]+)_([\\d.]+)_([\\d.]+)_([\\d.]+)(?:_(-?[\\d.]+))?$/);   // [v122] (só para a busca: ?teste=cam_PP_yaw_ang_D_fov[_dx])\n"
    "const casaCam = (t, a, b, al, y0, y1, d0, d1, dy0, dy1, fov = 40, fov1 = fov) => { const _pp = _cena.slice(0, 2), _o0 = CAMOV[BASE_DE[_pp]], o = (_CB && _CB[1] === _pp) ? { ...(_o0 || {}), yaw: +_CB[2], ang: +_CB[3], D: +_CB[4], fov: +_CB[5], dx: _CB[6] !== undefined ? +_CB[6] : ((CAM122[_pp] || _o0 || {}).dx || 0) } : (CAM122[_pp] || _o0);   // [v122] a câmera NOVA do plano (CAM122) ou a de 096")
rep("const CAMOV = {};", "const CAMOV = {};\nconst CAM122 = {};   // [v122] os enquadramentos próprios (preenchidos abaixo, depois da busca)")
# — os enquadramentos ESCOLHIDOS (busca122.sh: zero ✗ no plano; cada um a ≥ 25° do yaw do v97 no mesmo momento). Os planos a DOIS e os gerais (04, 05, 06, 07, 09, 11, 13, 15,
#   17, 22, 26) ficaram com a câmera de 096: em nenhum dos 15–20 candidatos testados as duas pessoas cabiam inteiras no quadro vertical (busca: scratchpad/v122/busca*)
rep("const CAM122 = {};", "const CAM122 = {\n"
    "  '08': { yaw: 35, ang: 36, D: 2.9, fov: 40, dx: 0, dz: 0 },      // \"prioridade máxima\": Maria pela direita, a janela verde atrás\n"
    "  '10': { yaw: -25, ang: 22, D: 3.7, fov: 40, dx: 0, dz: 0 },     // \"preparando tudo\": a cozinha pela esquerda, o forno de barro à vista\n"
    "  '12': { yaw: 30, ang: 22, D: 2.9, fov: 40, dx: 0, dz: 0 },      // \"sobrecarregada\"\n"
    "  '14': { yaw: -30, ang: 36, D: 3.5, fov: 40, dx: 0.6, dz: 0 },   // \"pera… é sério isso?\"\n"
    "  '16': { yaw: -40, ang: 36, D: 2.9, fov: 40, dx: 0, dz: 0 },     // \"senhor, não te importas\"\n"
    "  '20': { yaw: -35, ang: 36, D: 2.7, fov: 40, dx: -0.1, dz: 0 },  // \"inquieta e preocupada\"\n"
    "  '23': { yaw: 35, ang: 36, D: 2.9, fov: 40, dx: 0, dz: 0 },      // \"maria escolheu a boa parte\"\n"
    "  '24': { yaw: -35, ang: 36, D: 2.7, fov: 40, dx: 0, dz: 0 },     // \"não vai ser tirado dela\"\n"
    "  '25': { yaw: -35, ang: 36, D: 2.9, fov: 40, dx: 0, dz: 0 },     // \"a cena fica no ar\"\n"
    "};   // [v122] os enquadramentos próprios")
# ═════════ [v122] AUDIT própria (auditoria122) e os casos que PRECISAM falhar (testeQuebra122) ═════════
# (regra 109 nas peças NOVAS) as arestas verticais do batente verde, das portinholas e os lados do forno entram na lista da regra 109
rep("  for (const s of [-1, 1]) ARESTAS121.push([KX + 1.05 + s * 0.52, -2.38, JAN_Y - 0.41, JAN_Y + 0.41, 'moldura da janela', 0, 0]); }",
    "  for (const s of [-1, 1]) ARESTAS121.push([KX + 1.05 + s * 0.52, -2.38, JAN_Y - 0.41, JAN_Y + 0.41, 'moldura da janela', 0, 0]);\n"
    "  for (const s of [-1, 1]) for (const e of [0.57, 1.03]) ARESTAS121.push([KX + 1.05 + s * e, -2.38, JAN_Y - 0.4, JAN_Y + 0.4, 'portinhola verde', 0, 0]);   // [v122]\n"
    "  for (const s of [-1, 1]) ARESTAS121.push([PORTA_M.x + s * 0.68, -2.42, 0, 2.2, 'batente verde', 0, 0]);   // [v122]\n"
    "  for (const s of [-1, 1]) ARESTAS121.push([KX + 3.55 + s * 0.46, -1.95, 0, 0.7, 'forno de barro', 0, 0]); }   // [v122] (os lados do forno, como poste)")
# o registro do yaw por plano (casaCam)
rep("  camMove(t, a, b, pos(al, y0, d0, dy0), pos(al, y1, d1, dy1), al, al, fov, fov1); };",
    "  _c122 = { cena: _cena, d: (CAM122[_pp] && o && _o0 && _o0.ang !== undefined && o !== _o0) ? Math.abs(((o.yaw - _o0.yaw + 540) % 360) - 180) : null };   // [v122] V1\n"
    "  camMove(t, a, b, pos(al, y0, d0, dy0), pos(al, y1, d1, dy1), al, al, fov, fov1); };")
rep("const CAM122 = {", "let _c122 = null;   // [v122] V1: o yaw deste plano contra o do v97\nconst CAM122_P = new Set(['08', '10', '12', '14', '16', '20', '23', '24', '25']);   // [v122] V1: os planos com enquadramento PRÓPRIO (a lista não muda com ?teste=)\nconst CAM122 = {")
rep("  auditoria121(res, vis);", "  auditoria121(res, vis); auditoria122(res, vis);")
rep("function auditoria121(res, vis) {", """// [v122] V1 (cara própria, pedido do dono): nos planos de enquadramento PRÓPRIO (CAM122_P) o yaw da câmera fica a ≥ 25° do yaw do v97 (096) no mesmo
//   momento da narração; Δ < 25° = ERRO (o plano volta a ser o do v97). Plano da lista sem câmera própria também = ERRO.
// [v122] V2 (o FRISO escuro da barra verde, regra 70 levada ao cenário): a linha do friso, vista ATRÁS do cartão no x do centro dele, nunca cruza a faixa do
//   PESCOÇO/OMBROS do desenho (v 430–500, entre o queixo e a linha dos ombros): lê como canga ou corte no pescoço. 430 ≤ v ≤ 500 = ERRO (as duas pontas contam)
function frisoV(k) { const F = globalThis.FRISO122 || [], c3 = poseCartao(k, 300, 300), c6 = poseCartao(k, 300, 600), q3 = proj(c3.x, c3.y, c3.z), q6 = proj(c6.x, c6.y, c6.z); if (q3[2] >= 1 || Math.abs(q3[0]) > 1) return null;
  let best = null; const bb = new THREE.Box3();
  for (const m of F) { if (!m.visible) continue; m.updateMatrixWorld(); bb.setFromObject(m); const y = (bb.min.y + bb.max.y) / 2, porX = bb.max.x - bb.min.x > bb.max.z - bb.min.z;
    for (let i = 0; i <= 600; i++) { const f = i / 600, P = porX ? V3(lerp(bb.min.x, bb.max.x, f), y, (bb.min.z + bb.max.z) / 2) : V3((bb.min.x + bb.max.x) / 2, y, lerp(bb.min.z, bb.max.z, f)), q = proj(P.x, P.y, P.z);
      if (q[2] >= 1 || cam.position.distanceTo(P) < cam.position.distanceTo(c3)) continue; const d = Math.abs(q[0] - q3[0]); if (!best || d < best.d) best = { d, q }; } }
  if (!best || best.d > 0.01) return null; return 300 + (best.q[1] - q3[1]) / (q6[1] - q3[1]) * 300; }
function auditoria122(res, vis) {
  if (CAM122_P.has(_cena.slice(0, 2))) { if (!_c122 || _c122.cena !== _cena || _c122.d === null) res.caixas.push(`ENQUADRAMENTO do plano ${_cena} sem a câmera própria (CAM122) [v122 V1]`);
    else if (_c122.d < 25) res.caixas.push(`ENQUADRAMENTO do plano ${_cena} a ${_c122.d.toFixed(1)}° do v97 (< 25°: o mesmo quadro do vídeo de 096) [v122 V1]`); }
  if (_cena >= '04' && _cena < '27') for (const [k] of vis) { const v = frisoV(k); if (v !== null && v >= 430 && v <= 500) { res.caixas.push(`FRISO da barra verde no PESCOÇO de ${k} (v ${v.toFixed(1)} entre 430 e 500) [v122 V2]`); } }
}
function testeQuebra122(T, t, em) {
  // (V2) o friso posto EXATAMENTE em v 430 atrás de Marta no plano 19 (precisa acusar: a ponta conta) e em v 429 (contraprova: não acusa); idem 500 / 501
  const mF = T.match(/^friso(\\d{3})$/); if (mF && em('19') && cards.marta.m.visible) { const alvo = +mF[1], F = globalThis.FRISO122, y0 = F.map(m => m.position.y);
    const vEm = dy => { F.forEach((m, i) => { m.position.y = y0[i] + dy; m.updateMatrixWorld(); }); return frisoV('marta'); };
    let lo = -6, hi = 4; const g = dy => { const v = vEm(dy); return v === null ? NaN : v - alvo; }, glo = g(lo);   /* (bissecção: v é monótono na altura do friso) */
    for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2, gm = g(md); if (Math.sign(gm) === Math.sign(glo)) lo = md; else hi = md; } const quer = alvo >= 430 && alvo <= 500, dentro = v => v !== null && v >= 430 && v <= 500, dyF = [lo, hi].find(d => dentro(vEm(d)) === quer) ?? (lo + hi) / 2; vEm(dyF);   /* (das duas pontas da bissecção, a que cai do lado pedido: 430,000… e não 429,999…) */
    if (TESTE && !window.__friso) { window.__friso = 1; console.log('[v122 friso] alvo', alvo, 'v', frisoV('marta')); } }
  // (regra 109 nas peças novas) a aresta de FORA do BATENTE VERDE a 1,99% do contorno da cabeça de Marta no plano 01 (precisa acusar) e a 2,01% (contraprova):
  //   Marta é deslizada para a ESQUERDA, para fora da porta (o batente escuro de 096, por dentro, fica a ~3% dela)
  const mP = T.match(/^batente(\\d{3})$/); if (mP && em('01') && cards.marta.m.visible) { const alvo = +mP[1] / 10000 * W, m = cards.marta.m, Rr = camR(), x0 = m.position.clone();
    const gapAt = (ex, ez, y0, y1, dd) => { m.position.copy(x0).addScaledVector(Rr, dd); m.updateMatrixWorld(); const T0 = topoCartao('marta'), qt = proj(T0.x, T0.y, T0.z), E = cabecaTela('marta'), qa = proj(ex, y0, ez), qb = proj(ex, y1, ez), xe = qa[0] + (qb[0] - qa[0]) * (qt[1] - qa[1]) / (qb[1] - qa[1]); return Math.abs((xe + 1) / 2 * W - E.px[0]) - E.ax; };
    let best = null; for (const a of ARESTAS121.filter(a => a[4] === 'batente verde')) for (let dd = -0.3; dd >= -3; dd -= 0.01) { const g = gapAt(a[0], a[1], a[2], a[3], dd); if (g > 0 && Math.abs(g - alvo) < 3 && (!best || Math.abs(dd) < Math.abs(best.dd))) best = { a, dd }; }
    if (best) { let lo = best.dd - 0.02, hi = best.dd + 0.02; const f = dd => gapAt(best.a[0], best.a[1], best.a[2], best.a[3], dd) - alvo, sl = f(hi) > f(lo); for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if ((f(md) > 0) === sl) hi = md; else lo = md; } gapAt(best.a[0], best.a[1], best.a[2], best.a[3], (lo + hi) / 2); } else m.position.copy(x0); m.updateMatrixWorld(); }
}
function auditoria121(res, vis) {""")
rep("function testeQuebra(T, t) {\n  const em = n => _cena.startsWith(n);", "function testeQuebra(T, t) {\n  const em = n => _cena.startsWith(n);\n  testeQuebra122(T, t, em);   // [v122]")
s += "\nwindow.__frisoV = k => frisoV(k);   // [v122] (só para conferir a V2 de fora: node partes/sonda122.mjs)"
s += "\nwindow.__cor = () => corRostos(); window.__mat = k => { const m = cards[k].m.material; return [m.type, m.color ? m.color.getHexString() : null]; };   // [v122] (só para a sonda)"
