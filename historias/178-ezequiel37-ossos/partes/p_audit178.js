// ═════════ [178] AUDIT própria do vale dos ossos (cada regra com um caso em partes/testes.sh que PRECISA falhar e outro no LIMITE EXATO que não pode falhar: regra 140) ═════════
const _M4 = new THREE.Matrix4(), _P4 = new THREE.Vector3(), _Q4 = new THREE.Quaternion(), _S4 = new THREE.Vector3();
// as pontas de cada osso À VISTA, lidas da matriz desenhada (a AUDIT mede o desenho, não o alvo: regra 188): [[q da ponta −, q da ponta +] para as alturas do nó]
function ossosTela() { const o = []; if (!OSSO_IM[0].visible) return o;
  OSSOS.forEach((os, idx) => { const m = OSSO_IM[os.cls]; m.getMatrixAt(os.ii, _M4); _M4.decompose(_P4, _Q4, _S4); if (_S4.x < 0.5 || _P4.y < -10) return;   // (o osso escondido do plano fica em y = −50: não conta)
    const ax = V3(1, 0, 0).applyQuaternion(_Q4).multiplyScalar(OSSO_L[os.cls] / 2 + 0.07), pts = [];
    for (const s of [-1, 1]) for (const dy of [-0.05, 0.07]) pts.push(proj(_P4.x + s * ax.x, _P4.y + s * ax.y + dy, _P4.z + s * ax.z));
    o.push({ idx, P: _P4.clone(), pts }); }); return o; }
const dentro178 = q => q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1;
// o limite exato injetado pelos casos de teste (regra 140): o valor MEDIDO vira o limite (não acusa) ou o medido + 0,0001 (acusa)
const lim178 = (nome, medido, lim) => TESTE === nome + 'Exato' ? medido : TESTE === nome + 'Acima' ? medido + 1e-4 : lim;
const _salto178 = {}, SALTO178_R = 3;
function pontosPose178(k) { const po = _pose[k], D = ELENCO[k]; if (!po || !po.arms || !D) return null;
  const SPp = P => { const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H]; }, o = SPp(poseCartao(k, 300, 455));
  const rel = (u, v) => { const p = SPp(poseCartao(k, u, v)); return [p[0] - o[0], p[1] - o[1]]; }, r = {};
  for (const sd of [-1, 1]) { const Bq = bracoPos(po.arms, sd), lado = sd < 0 ? 'esquerdo' : 'direito'; r['cotovelo ' + lado] = rel(...Bq.cot); r['mão ' + (sd < 0 ? 'esquerda' : 'direita')] = rel(...Bq.mao); }
  const top = D.coroa ? 50 : D.capacete ? 70 : D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, dv = (po.aceno || 0) + 58 * Math.min(1, po.queixo || 0);
  r['topo da cabeça'] = rel(...rotCab(po, po.nega || 0, top + dv - 430)); return r; }
// [r8] as linhas desenhadas do cartão k entre v0 e v1 (a cada 6 px do canvas), na tela: [y, x da esquerda, x da direita], só as de dentro do quadro
function linhasPx178(k, v0, v1, u0, u1) { const c = cards[k], q = c.q, X0 = Math.floor((u0 + 100) * q), w = Math.floor((u1 - u0) * q), Y0 = Math.floor(v0 * q), h = Math.min(Math.floor(1000 * q), Math.floor(v1 * q)) - Y0, d = c.g.getImageData(X0, Y0, w, h).data, o = [], st = Math.max(1, Math.round(6 * q));
  for (let j = 0; j < h; j += st) { let a = -1, b = -1; for (let i = 0; i < w; i++) if (d[(j * w + i) * 4 + 3] > 40) { if (a < 0) a = i; b = i; } if (a < 0) continue;
    const v = (Y0 + j) / q, A = SPx(doCartao(k, (X0 + a) / q - 100, v)), B = SPx(doCartao(k, (X0 + b) / q - 100, v)); if (A[2] > 1 || B[2] > 1 || A[1] < 0 || A[1] > H || Math.max(A[0], B[0]) < 0 || Math.min(A[0], B[0]) > W) continue;
    o.push([(A[1] + B[1]) / 2, Math.min(A[0], B[0]), Math.max(A[0], B[0])]); } return o; }
// o menor vão (fração da largura) entre a barra/os pés de um cartão e a cabeça de outro; null se nenhum par está a menos de 15%
function vaoPisa178(vk) { const L = vk.filter(k => cards[k].m.visible).map(k => { const F = SPx(doCartao(k, 300, 292)), T = SPx(doCartao(k, 300, 40)), P = SPx(doCartao(k, 300, 1000)), S = SPx(doCartao(k, 300, 760)); return { k, F, r: Math.hypot(F[0] - T[0], F[1] - T[1]), P, S, ok: F[2] < 1 && P[2] < 1 }; }).filter(o => o.ok), lin = {}; let m = null;
  for (const A of L) for (const B of L) { if (A === B) continue; const y = Math.max(Math.min(A.P[1], A.S[1]), Math.min(Math.max(A.P[1], A.S[1]), B.F[1])); if (Math.abs(y - B.F[1]) > B.r + 0.15 * W || Math.abs(A.P[0] - B.F[0]) > A.r + B.r + 0.15 * W) continue;
    const la = lin['p' + A.k] ||= linhasPx178(A.k, 760, 1000, 60, 540), lb = lin['c' + B.k] ||= linhasPx178(B.k, 40, 400, 130, 470);
    for (const a of la) for (const b of lb) { const g = Math.hypot(Math.max(0, a[1] - b[2], b[1] - a[2]), a[0] - b[0]) / W; if (!m || g < m.g) m = { g, a: A.k, b: B.k }; } }
  return m; }
function auditoria178(res, vis) {
  const vk = vis.map(([k]) => k), f = Math.round(_t * 30), ult = _t + 1 / 30 >= fimPlano178(_t) - 1e-6;
  const OT = ossosTela();
  // (OS1 · regras 8/27: o objeto do verbo à vista na palavra) nas palavras dos OSSOS (_ossosChave: "lotado de ossos", "espalhado", "esses ossos", "barulho/tremor",
  //   "juntando"), o conjunto de ossos À VISTA ocupa na tela ≥ min da ALTURA do quadro (a caixa que vai do osso mais alto ao mais baixo, recortada no quadro)
  if (_ossosChave && _t >= _ossosChave.a - 1e-6 && _t <= _ossosChave.b + 1e-6) { let y0 = 9, y1 = -9;
    for (const o of OT) for (const q of o.pts) if (q[2] < 1) { y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
    const hb = OT.length ? Math.max(0, Math.min(1, y1) - Math.max(-1, y0)) / 2 : 0, mn = lim178('os1', hb, _ossosChave.min);
    if (hb < mn) res.caixas.push(`OSSOS À VISTA: o conjunto ocupa ${(hb * 100).toFixed(2)}% da altura na palavra (< ${(mn * 100).toFixed(2)}%: regras 8/27, OS1)`); }
  // (OS2 · regras 6/68) nenhum OSSO FATIADO pela borda: cada osso desenhado fica INTEIRO dentro do quadro ou INTEIRO fora (lido da matriz desenhada)
  for (const o of OT) { const d = o.pts.filter(dentro178).length; if (d && d < o.pts.length) { res.caixas.push(`OSSO FATIADO na borda: o osso ${o.idx} com ${d} de ${o.pts.length} pontas dentro do quadro (regras 6/68, OS2)`); break; } }
  // (JT1 · regra 29 "o que o versículo transforma se MOVE ≥ 15% da altura na tela") no ÚLTIMO quadro do 16 ("cada um no seu lugar"): todo osso à vista está NO SEU LUGAR
  //   (a menos de 1 cm do alvo) e o maior caminho de um osso (de espalhado até o lugar, na tela deste quadro) é ≥ 15% da altura
  if (_cena.startsWith('16') && ult) { let mx = 0, fora = 0;
    for (const o of OT) { const os = OSSOS[o.idx]; if (Math.hypot(o.P.x - os.T[0], o.P.z - os.T[1]) > 0.01) fora++;
      const a = proj(os.S[0], OSSO_Y, os.S[1]), b = proj(os.T[0], OSSO_Y, os.T[1]); mx = Math.max(mx, Math.hypot((a[0] - b[0]) * W / 2, (a[1] - b[1]) * H / 2) / H); }
    if (fora) res.caixas.push(`JUNTANDO: ${fora} osso(s) à vista fora do lugar no fim do plano (cada um no SEU lugar: JT1)`);
    const mn = lim178('jt1', mx, 0.15); if (mx < mn) res.caixas.push(`JUNTANDO: o maior caminho de osso na tela é ${(mx * 100).toFixed(2)}% da altura (< ${(mn * 100).toFixed(2)}%: regra 29, JT1)`); }
  // (PE1 · "nervos, carne, pele" NA palavra, regras 131/158: nada antes de −0,3 s da palavra) NERVOS antes de 40,90, CARNE antes de 41,62, PELE antes de 42,30 = ERRO;
  //   e depois de OSSO_FIM (43,05) nenhum osso à mostra e a pele de todo corpo à vista INTEIRA (opacidade ≥ 0,99: a luz cobre os ossos, nada "meio carne")
  { const cedo = [['nervos', 40.90], ['carne', 41.62], ['pele', 42.30]];
    for (const F of FIGS) { if (!F.G.visible) continue; for (const [n, a] of cedo) if (_t < a - 1e-6 && F.ms[n].material.opacity > 0.01) { res.caixas.push(`${n.toUpperCase()} antes da palavra (${_t.toFixed(3)} s < ${a.toFixed(2)}: PE1)`); break; }
      if (_t >= OSSO_FIM && _t < CORTES178[22] && F.ms.pele.material.opacity < 0.99) { res.caixas.push(`PELE incompleta depois de ${OSSO_FIM} s (opacidade ${F.ms.pele.material.opacity.toFixed(3)} < 0,99: PE1)`); break; } }
    if (_t >= OSSO_FIM && OT.length) res.caixas.push(`OSSO À MOSTRA depois da pele (${OT.length} osso(s) em ${_t.toFixed(2)} s: PE1)`); }
  // (CO2 · regras 8/29: o que se transforma À VISTA na palavra) nas palavras dos CORPOS DE LUZ (_corposChave: "nervos, carne, pele", "entra", "levantam"), os corpos à vista
  //   ocupam juntos na tela ≥ min da ALTURA do quadro (a caixa dos pontos de todos eles: cabeça, pés, mãos e meio, recortada no quadro)
  if (_corposChave && _t >= _corposChave.a - 1e-6 && _t <= _corposChave.b + 1e-6) { let y0 = 9, y1 = -9, n = 0; const pts = [[0, 0], [0, 1.885], [-0.5, 0.92], [0.5, 0.92], [0, 0.95]].map(([x, y]) => V3(x * FIG_S, y * FIG_S, 0.17));
    for (const F of FIGS) { if (!F.G.visible) continue; F.G.updateMatrixWorld(true); const qs = pts.map(p => { const Wp = F.G.localToWorld(p.clone()); return proj(Wp.x, Wp.y, Wp.z); });
      if (!qs.every(q => q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1)) continue;   // [r3] só conta o corpo que está DENTRO do quadro (antes contava a altura de corpos fora do quadro pelos lados: no 22 nenhum corpo aparecia e CO2 passava)
      n++; for (const q of qs) { y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); } }
    const hb = n ? Math.max(0, Math.min(1, y1) - Math.max(-1, y0)) / 2 : 0, mn = lim178('co2', hb, _corposChave.min);
    if (hb < mn) res.caixas.push(`CORPOS DE LUZ À VISTA: ocupam ${(hb * 100).toFixed(2)}% da altura na palavra (< ${(mn * 100).toFixed(2)}%: regras 8/29, CO2)`); }
  // (CO1 · regras 6/68) nenhum CORPO DE LUZ fatiado pela borda (a cabeça, os pés, as mãos e o meio: inteiro dentro ou inteiro fora)
  { const pts = [[0, 0], [0, 1.885], [-0.5, 0.92], [0.5, 0.92], [0, 0.95]].map(([x, y]) => V3(x * FIG_S, y * FIG_S, 0.17));
    for (const F of FIGS) { if (!F.G.visible) continue; F.G.updateMatrixWorld(true); let d = 0; for (const p of pts) { const Wp = F.G.localToWorld(p.clone()); if (dentro178(proj(Wp.x, Wp.y, Wp.z))) d++; }
      if (d && d < pts.length) { res.caixas.push(`CORPO DE LUZ FATIADO na borda (${d} de ${pts.length} pontos dentro: regras 6/68, CO1)`); break; } } }
  // (CO1 · silhueta inteira, [r5] revisão 2) nenhuma parte da SILHUETA do corpo de luz (com o brilho da pele) cruza a borda do quadro: inteiro dentro ou inteiro fora (a ponta de uma 4ª silhueta no canto do 18)
  { let gm = 1e9, gf = -1; for (const f of _corposVis) { const F = FIGS[f]; if (!F.G.visible) continue; const mb = margemBorda178(corpoPts178(F)); if (mb !== null && mb < gm) { gm = mb; gf = f; } }
    if (gm < 1e8) { const lm = lim178('co1', gm, 0); if (gm < lm) res.caixas.push(`CORPO DE LUZ CORTADO pela borda (silhueta inteira do corpo ${gf}: ${(gm * 100).toFixed(2)}% < ${(lm * 100).toFixed(2)}% da largura: regras 6/68, CO1)`); } }
  // (CC1/CC2 · regras 185/195, revisão 2: "as silhuetas de luz se FUNDEM numa mancha branca com 3 cabeças") quaisquer dois corpos de luz à vista: o vão entre as SILHUETAS (com o brilho da pele) ≥ 1% da LARGURA (o número da regra 195)
  //   e o vão entre as CABEÇAS sólidas ≥ 3% (o mesmo da CO3): cada silhueta com contorno e vão próprios
  if (_corposVis.length > 1) { const L = _corposVis.filter(f => FIGS[f].G.visible).map(f => ({ f, S: corpoPts178(FIGS[f]), h: cabecaPx178(FIGS[f]) })).filter(o => margemBorda178(o.S) !== null); let g1 = 1e9, g2 = 1e9, p1 = '', p2 = '';
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const a = vaoCorpos178(L[i].S, L[j].S), c = L[i].h.z > 1 || L[j].h.z > 1 ? 1e9 : vaoCabecas178(L[i].h, L[j].h); if (a < g1) { g1 = a; p1 = L[i].f + ' e ' + L[j].f; } if (c < g2) { g2 = c; p2 = L[i].f + ' e ' + L[j].f; } }
    if (g1 < 1e8) { const lm = lim178('cc1', g1, 0.01); if (g1 < lm) res.caixas.push(`SILHUETAS DE LUZ FUNDIDAS (corpos ${p1}): vão de ${(g1 * 100).toFixed(2)}% da largura < ${(lm * 100).toFixed(2)}% (CC1: as luzes se juntam numa mancha)`); }
    if (g2 < 1e8) { const lm = lim178('cc2', g2, 0.03); if (g2 < lm) res.caixas.push(`CABEÇAS DE LUZ ENCOSTADAS (corpos ${p2}): vão de ${(g2 * 100).toFixed(2)}% da largura < ${(lm * 100).toFixed(2)}% (CC2: duas cabeças viram uma)`); } }
  // (FT1 · regras 6/68/165, revisão 2: "figura cortada na borda de CIMA") de todo cartão à vista (nomeado ou figurante): se alguma parte dele (topo da cabeça, ombro, joelho, pé, as pontas da barra) está no quadro,
  //   nenhuma parte fica acima da borda de cima (a barra de roupa de um figurante no topo do 26)
  { let gm = 1e9, gk = ''; for (const k of vk) { if (!cards[k].m.visible) continue; const qs = [topoCartao(k), poseCartao(k, 300, 330), poseCartao(k, 300, 700), poseCartao(k, 300, 930), poseCartao(k, 80, 930), poseCartao(k, 520, 930)].map(P => proj(P.x, P.y, P.z));
      if (!qs.some(q => q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1)) continue; const mt = Math.min(...qs.filter(q => q[2] < 1).map(q => (1 - q[1]) / 2)); if (mt < gm) { gm = mt; gk = k; } }
    if (gm < 1e8) { const lm = lim178('ft1', gm, 0); if (gm < lm) res.caixas.push(`FIGURA CORTADA na borda de CIMA: ${gk} com ${(gm * 100).toFixed(2)}% da altura (< ${(lm * 100).toFixed(2)}%: parte dela acima do quadro, FT1)`); } }
  // [r8] (PB1 · regras 186/195, revisão 3: "o homem de azul em pé na cabeça do rapaz de amarelo") em TODO plano, de quaisquer dois cartões à vista: a BARRA e os PÉS desenhados de um (alfa do canvas, v 760–1000)
  //   a ≥ 1% da LARGURA da CABEÇA desenhada do outro (alfa do canvas, v 40–400: cabelo, orelhas, véu, turbante); só conta o que está dentro do quadro
  { const g = vaoPisa178(vk); if (g) { const lm = lim178('pb1', g.g, 0.01); if (g.g < lm) res.caixas.push(`PÉS NA CABEÇA: a barra/os pés de ${g.a} a ${(g.g * 100).toFixed(2)}% da largura da cabeça de ${g.b} (< ${(lm * 100).toFixed(2)}%: lê em pé sobre a cabeça, PB1)`); } }
  // [r7] (DP1) no 23b ("de pé"), em TODO quadro: cada corpo de luz com silhueta à vista está DE PÉ (giro ≤ 0,001 rad), e há pelo menos 2 (a LV1 mede o levantar, no 23a)
  if (_cena.startsWith('23b')) { let n = 0, g = 0; for (const fi of _corposVis) { const F = FIGS[fi]; if (!F.G.visible || margemBorda178(corpoPts178(F)) === null) continue; n++; g = Math.max(g, Math.abs(F.G.rotation.x)); }
    if (g > 0.001) res.caixas.push(`DE PÉ: um corpo de luz inclinado ${(g * 180 / Math.PI).toFixed(2)}° no 23b (DP1)`); if (n < 2) res.caixas.push(`DE PÉ: só ${n} corpo(s) de luz à vista no 23b (DP1)`); }
  // (LV1 · regra 63 "levanta se mede no topo da cabeça: ≥ 15% da altura da TELA") no ÚLTIMO quadro do 23a e do 23b (câmera fixa): cada corpo À VISTA das duas fileiras da frente
  //   está DE PÉ (giro completo) e o topo da cabeça dele subiu ≥ 15% da altura em relação ao mesmo corpo DEITADO
  if (_cena.startsWith('23') && ult) { const Ht = V3(0, 1.885 * FIG_S, 0.17); let mn = 9, n = 0;
    FIGS.forEach((F, fi) => { if (!F.G.visible || F.r > 1) return; n++; const r0 = F.G.rotation.x; F.G.updateMatrixWorld(true); const a = F.G.localToWorld(Ht.clone());
      F.G.rotation.x = -Math.PI / 2; F.G.updateMatrixWorld(true); const b = F.G.localToWorld(Ht.clone()); F.G.rotation.x = r0; F.G.updateMatrixWorld(true);
      if (Math.abs(r0) > 1e-3) res.caixas.push(`LEVANTAM: o corpo ${fi} ainda não está de pé no fim do plano (giro ${(r0 * 180 / Math.PI).toFixed(1)}°: LV1)`);
      mn = Math.min(mn, (proj(a.x, a.y, a.z)[1] - proj(b.x, b.y, b.z)[1]) / 2); });
    if (!n) res.caixas.push('LEVANTAM: nenhum corpo da frente à vista (LV1)');
    else { const lm = lim178('lv1', mn, 0.15); if (mn < lm) res.caixas.push(`LEVANTAM: o topo de um corpo da frente sobe só ${(mn * 100).toFixed(2)}% da tela (< ${(lm * 100).toFixed(2)}%: regra 63, LV1)`); } }
  // (VT2 · "dos QUATRO ventos") enquanto a narração diz "quatro ventos" (49,68–50,48, dentro do 20): riscos de vento à vista vindo das QUATRO direções da tela
  //   (andando para a direita, para a esquerda, para baixo e para cima; o ângulo do risco na tela)
  if (_cena.startsWith('20') && _t >= 49.68 && _t <= 50.48) { const dirs = new Set();
    for (const m of VENTO) { if (!m.visible || m.material.opacity < 0.05) continue; const a = m.userData.ang; if (a === undefined) continue; dirs.add(Math.round((((a + Math.PI / 4) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) / (Math.PI / 2)) % 4); }
    if (dirs.size < 4) res.caixas.push(`QUATRO VENTOS: só ${dirs.size} direção(ões) de vento à vista em "quatro ventos" (VT2)`); }
  // (RL1 · regras 8/29/62/65) a PEDRA que ROLA (28): a pedra inteira no quadro a ≥ 5% de cada borda em todo quadro; no fim (k = 1) ela andou ≥ 15% da LARGURA na tela
  //   e o meio da PORTA de luz ficou DESCOBERTO (fora do disco da pedra na tela)
  if (_rola178) { const pr = []; for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * Math.PI, Wp = PEDRA_G.localToWorld(V3(Math.cos(a) * PEDRA_R, Math.sin(a) * PEDRA_R, 0.2)); pr.push(proj(Wp.x, Wp.y, Wp.z)); }
    const x0 = Math.min(...pr.map(q => q[0])), x1 = Math.max(...pr.map(q => q[0])), y0 = Math.min(...pr.map(q => q[1])), y1 = Math.max(...pr.map(q => q[1])), mg = Math.min(x0 + 1, 1 - x1, y0 + 1, 1 - y1) / 2;
    const mgl = lim178('rl1m', mg, 0.05); if (mg < mgl) res.caixas.push(`PEDRA perto da borda: ${(mg * 100).toFixed(2)}% (< ${(mgl * 100).toFixed(2)}%: regras 8/62, RL1)`);
    if (_rola178.k >= 1) { const c0 = proj(ROCHA_X, PEDRA_R + 0.03, ROCHA_F + 0.24), c1 = proj(PEDRA_G.position.x, PEDRA_G.position.y, PEDRA_G.position.z), dx = Math.abs(c1[0] - c0[0]) / 2;
      const dl = lim178('rl1', dx, 0.15); if (dx < dl) res.caixas.push(`PEDRA rola só ${(dx * 100).toFixed(2)}% da largura (< ${(dl * 100).toFixed(2)}%: regra 29, RL1)`);
      const pc = proj(ROCHA_X, 1.155, ROCHA_F + 0.02), rr = (x1 - x0) / 2, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      if (Math.hypot((pc[0] - cx) * W, (pc[1] - cy) * H) < rr * W) res.caixas.push('PORTA ainda coberta pela pedra no fim (RL1)'); } }
  // (EX1 · pedido "nada macabro": o exército é gente VIVA) depois de virar gente (24, 25, 26, 31, 32): ninguém do exército de olhos fechados, com raiva, desdém ou susto,
  //   sentado, ajoelhado ou deitado
  if (CORTES178.indexOf(inicioPlano178(_t)) >= 24) for (const k of vk) { if (!ARMY_K.includes(k)) continue; const po = _pose[k] || {}, fm = FAMILIA(po.e);
    if (FECHA.includes(po.e) || ['raiva', 'trama', 'choque'].includes(fm) || (po.sd || 0) > 0.01 || (po.aj || 0) > 0.01) { res.caixas.push(`EXÉRCITO: ${k} com '${po.e}' (família ${fm}) ou fora de pé (a multidão viva: EX1)`); break; } }
  // (TR1 · "a esperança acabou" sem raiva: regras 36/39) enquanto a casa de Israel diz que a esperança acabou (_triste178): só tristeza ou dúvida, de olhos abertos
  if (_triste178 && _t >= _triste178.desde) for (const k of _triste178.ks) { if (!cards[k].m.visible) continue; const e = (_pose[k] || {}).e, fm = FAMILIA(e);
    if (!['triste', 'duvida'].includes(fm) || FECHA.includes(e)) res.caixas.push(`ESPERANÇA ACABOU: ${k} com '${e}' (família ${fm}: só tristeza ou dúvida, de olhos abertos — TR1)`); }
  // (BR1 · regras 27/131) o BROTO do recomeço: invisível antes de 78,50 ("recomeço" 78,80 − 0,3); cheio (k = 1) com ≥ 10% da ALTURA do quadro e inteiro no quadro
  if (_cena.startsWith('32')) { if (BROTO_G.visible && _t < 78.50 - 1e-6) res.caixas.push(`BROTO antes da palavra (${_t.toFixed(3)} s: BR1)`);
    if (_broto178 && _broto178.k >= 1) { const b = new THREE.Box3().setFromObject(BROTO_G), qs = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) qs.push(proj(x, y, z));
      const hb = (Math.max(...qs.map(q => q[1])) - Math.min(...qs.map(q => q[1]))) / 2, mn = lim178('br1', hb, 0.10);
      if (!qs.every(dentro178)) res.caixas.push('BROTO cortado pela borda (BR1)'); if (hb < mn) res.caixas.push(`BROTO com ${(hb * 100).toFixed(2)}% da altura (< ${(mn * 100).toFixed(2)}%: regra 27, BR1)`); } }
  // (ER1 · regras 71/131) depois do verbo (_ergue178: a luz chegou "sobre ele" no 02; o espírito em pv2 no 30): o rosto ERGUIDO (≥ 0,2), os olhos abertos, sem raiva
  if (_ergue178 && _t >= (_ergue178.desde || 0) && cards[_ergue178.k].m.visible) { const po = _pose[_ergue178.k] || {};
    if ((po.ergue || 0) < 0.2 - 1e-9) res.caixas.push(`ERGUE O ROSTO: ${_ergue178.k} com ergue ${(po.ergue || 0).toFixed(4)} (< 0,2: ER1)`);
    if (FECHA.includes(po.e) || ['raiva', 'trama'].includes(FAMILIA(po.e))) res.caixas.push(`ERGUE O ROSTO: ${_ergue178.k} com '${po.e}' (ER1)`); }
  // (LZ1 · regra 61) no VALE a luz do Senhor fica SEMPRE no mesmo lugar: a poça no pé dela (LUZ_V) visível e no lugar (≤ 1 cm) em todo quadro dos planos do vale
  if (_amb178 === 'vale' && !/^(28|29|30)/.test(_cena)) { const d = Math.hypot(POCA_H.position.x - LUZ_V.x, POCA_H.position.z - LUZ_V.z - 0.1);
    if (!POCA_H.visible || d > 0.01 + 1e-9) res.caixas.push(`LUZ DO SENHOR fora do lugar no vale (poça ${POCA_H.visible ? 'a ' + d.toFixed(4) + ' m' : 'apagada'}: regra 61, LZ1)`); }
  // (LZ2 · "Deus só como luz, nunca auréola", regras 13/128/194) nenhum BRILHO (as ovais da contraluz, pool 'p', e o glow da porta) fica CENTRADO atrás de uma cabeça:
  //   o centro da cabeça desenhada (rosto) fora da elipse do brilho na tela (distância normalizada d ≥ 1); atrás da cabeça = mais longe da câmera que o rosto
  const cab = []; for (const k of vk) { if (!cards[k].m.visible) continue; const Fw = rostoCartao(k), F = SPx(Fw), T = SPx(topoCartao(k)); if (F[2] > 1) continue;
    cab.push({ k, x: F[0], y: F[1], r: Math.hypot(F[0] - T[0], F[1] - T[1]), dc: cam.position.distanceTo(Fw) }); }
  { const gl = POOLS.p.filter(m => m.visible && m.material.opacity > 0.05); if (_portaGlow && _portaGlow.visible && _portaGlow.material.opacity > 0.05) gl.push(_portaGlow);
    const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), Up = V3(0, 1, 0).applyQuaternion(cam.quaternion); let dm = 1e9, dk = '';
    for (const m of gl) { const c = SPx(m.position), a = Math.max(1, Math.abs(SPx(m.position.clone().addScaledVector(Rt, m.scale.x / 2))[0] - c[0])), b = Math.max(1, Math.abs(SPx(m.position.clone().addScaledVector(Up, m.scale.y / 2))[1] - c[1])), dcm = cam.position.distanceTo(m.position);
      const dono = _feixe && _feixe.k && _feixe.ms.includes(m) ? _feixe.k : null;   // [r4] a peça do feixe DE alguém (feixeDesce, a luz que desce SOBRE ele: L2/regras 98/128) não conta contra a cabeça do PRÓPRIO dono; contra as outras cabeças, sim
      for (const h of cab) { if (dcm < h.dc || h.k === dono) continue; const d = Math.hypot((h.x - c[0]) / a, (h.y - c[1]) / b); if (d < dm) { dm = d; dk = h.k; } } }
    if (dm < 1e8) { const lm = lim178('lz2', dm, 1.0); if (dm < lm) res.caixas.push(`LUZ ATRÁS DA CABEÇA de ${dk}: o brilho cobre o centro da cabeça (d = ${dm.toFixed(3)} do raio do brilho < ${lm.toFixed(3)}: lê auréola, LZ2)`); } }
  // (LZ3 · a PORTA de luz, regras 13/128) a abertura iluminada da rocha (o retângulo e o arco em cima: 1,15 m de largura, o arco de raio 0,574 m centrado em y = 1,53) nunca ATRÁS de uma cabeça:
  //   vão na tela entre o disco da cabeça desenhada e a abertura ≥ 2% da largura (senão o arco emoldura a cabeça, lê nimbo)
  if (/^(28|29|30)/.test(_cena) && cab.length) { const pts = [];
    for (let x = -0.574; x <= 0.5741; x += 0.0574) for (let y = 0.06; y <= 2.11; y += 0.07) { if (y > 1.53 && x * x + (y - 1.53) ** 2 > 0.3295) continue; const q = SPx(V3(ROCHA_X + x, y, ROCHA_F + 0.02)); if (q[2] < 1) pts.push(q); }
    let gm = 1e9, gk = ''; for (const h of cab) for (const q of pts) { const g = (Math.hypot(h.x - q[0], h.y - q[1]) - h.r) / W; if (g < gm) { gm = g; gk = h.k; } }
    if (gm < 1e8) { const lm = lim178('lz3', gm, 0.02); if (gm < lm) res.caixas.push(`PORTA DE LUZ atrás da cabeça de ${gk}: vão de ${(gm * 100).toFixed(2)}% da largura < ${(lm * 100).toFixed(2)}% (a abertura emoldura a cabeça: lê nimbo, LZ3)`); } }
  // (LZ4 · a PEDRA redonda, regras 62/185) o contorno (a borda) do disco da pedra nunca cruza nem encosta numa cabeça: vão na tela entre o disco da cabeça e a borda da pedra ≥ 1% da largura
  if (/^(28|29|30)/.test(_cena) && cab.length) { const rim = []; for (let i = 0; i < 48; i++) { const a = i / 48 * 2 * Math.PI, Wp = PEDRA_G.localToWorld(V3(Math.cos(a) * PEDRA_R, Math.sin(a) * PEDRA_R, 0.2)); rim.push(SPx(Wp)); }
    let gm = 1e9, gk = ''; for (const h of cab) for (let i = 0; i < rim.length; i++) { const A = rim[i], B = rim[(i + 1) % rim.length]; if (A[2] > 1 || B[2] > 1) continue;
      const dx = B[0] - A[0], dy = B[1] - A[1], l2 = dx * dx + dy * dy || 1, u = Math.max(0, Math.min(1, ((h.x - A[0]) * dx + (h.y - A[1]) * dy) / l2)), g = (Math.hypot(h.x - (A[0] + u * dx), h.y - (A[1] + u * dy)) - h.r) / W; if (g < gm) { gm = g; gk = h.k; } }
    if (gm < 1e8) { const lm = lim178('lz4', gm, 0.01); if (gm < lm) res.caixas.push(`BORDA DA PEDRA na cabeça de ${gk}: vão de ${(gm * 100).toFixed(2)}% da largura < ${(lm * 100).toFixed(2)}% (a borda do disco cruza ou encosta na cabeça: LZ4)`); } }
  // (RK1 · regras 6/68 "cenário fatiado", [r5] revisão 2: a tira fixa de céu e capim ao lado da parede) a QUINA vertical da ROCHA (as duas pontas da parede, x = ±9 m da porta, na face da frente), quando aparece no quadro,
  //   fica a ≥ 5% da LARGURA da borda de lado (como a regra 156): ou a parede cobre a borda inteira (a quina fora do quadro), ou a quina e o cenário de fora aparecem com folga; nunca uma faixa de ~2%
  if (/^(28|29|30)/.test(_cena)) { let gm = 1e9;
    for (const sx of [-9, 9]) for (let i = 0; i <= 30; i++) { const q = SPx(V3(ROCHA_X + sx, 7.5 * i / 30, ROCHA_F)); if (q[2] > 1 || q[1] < 0 || q[1] > H || q[0] < 0 || q[0] > W) continue; gm = Math.min(gm, Math.min(q[0], W - q[0]) / W); }
    if (gm < 1e8) { const lm = lim178('rk1', gm, 0.05); if (gm < lm) res.caixas.push(`QUINA DA ROCHA a ${(gm * 100).toFixed(2)}% da borda de lado (< ${(lm * 100).toFixed(2)}%: faixa fina de cenário de fora ao lado da parede, regras 6/68, RK1)`); } }
  // (CO3 · regras 185/186: silhueta de luz nunca sobre/encostada na cabeça de alguém) o CORPO DE LUZ desenhado (cabeça, tronco, braços e pernas, com a espessura do traço)
  //   a ≥ 3% da LARGURA do contorno da cabeça desenhada de cada pessoa à vista (a cabeça = o disco do rosto até o topo); lido da matriz do corpo (F.G) neste quadro
  if (_corposVis.length && cab.length) { let gm = 1e9, gk = '', gf = -1;
    for (const f of _corposVis) { const F = FIGS[f]; if (!F.G.visible) continue; for (const h of cab) { const g = corpoGap178(F, h); if (g < gm) { gm = g; gk = h.k; gf = f; } } }
    if (gm < 1e8) { const lm = lim178('co3', gm, 0.03); if (gm < lm) res.caixas.push(`SILHUETA DE LUZ (corpo ${gf}) encostada na cabeça de ${gk}: vão de ${(gm * 100).toFixed(2)}% da largura < ${(lm * 100).toFixed(2)}% (regras 185/186, CO3)`); } }
  // (OS3 · regras 185/186/189) nenhum OSSO encostado na cabeça de quem está de pé (vão ≥ 3% da largura) nem saindo de trás do corpo dele (vão ≥ 1%): lido da matriz desenhada de cada osso
  if (OT.length && cab.length) { let gm = 1e9, gk = '', go = -1;
    for (const k of vk) { if (!cards[k].m.visible) continue; const pp = pessoaPx178(rostoCartao(k), topoCartao(k), poseCartao(k, 300, 930)); if (!pp) continue;
      for (const o of OT) { if (o.pts.some(q => q[2] > 1)) continue; const g = ossoGap178(o.pts.map(q => [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H]), pp.hz, pp.cp); if (g < gm) { gm = g; gk = k; go = o.idx; } } }
    if (gm < 1e8) { const lm = lim178('os3', gm, 0); if (gm < lm) res.caixas.push(`OSSO ${go} encostado em ${gk}: ${(gm * 100).toFixed(2)}% além do limite (cabeça ≥ 3% da largura, corpo ≥ 1%: regras 185/186, OS3)`); } }
  // (K16 · de 171 r3, regra 2 e o aviso de 21/12) SALTO DE POSE num quadro só: cotovelos, mãos e topo da cabeça, relativos ao ombro do próprio cartão; ERRO quando o
  //   deslocamento de um quadro é > 3× o MAIOR dos dois vizinhos (vizinhos parados contam 1 px). Limite exato (regra 140): no quadro 555 (18,50 s, plano 09) a mão direita
  //   de Ezequiel recebe deslocamentos sintéticos (salto301/salto300: vizinhos 5,4 px; piso301/piso300: vizinhos parados = piso de 1 px)
  for (const [k] of vis) { const Pp = pontosPose178(k); if (!Pp) continue; _salto178[k + '|' + f] = { cena: _cena, P: Pp };
    const Q = [f - 3, f - 2, f - 1, f].map(i => _salto178[k + '|' + i]); if (Q.some(x => !x || x.cena !== _cena)) continue;
    for (const nome in Pp) { let d = [1, 2, 3].map(i => { const a = Q[i - 1].P[nome], b = Q[i].P[nome]; return a && b ? Math.hypot(b[0] - a[0], b[1] - a[1]) : NaN; }); if (d.some(isNaN)) continue;
      if (k === 'ezequiel' && nome === 'mão direita' && f - 1 === 555) { if (TESTE === 'salto301' || TESTE === 'salto300') d = [5.4, (TESTE === 'salto301' ? 3.01 : 3.00) * 5.4, 5.4]; if (TESTE === 'piso301' || TESTE === 'piso300') d = [0, TESTE === 'piso301' ? 3.01 : 3.00, 0]; }
      const viz = Math.max(d[0], d[2], 1);
      if (d[1] > SALTO178_R * viz + 1e-9) { res.caixas.push(`SALTO DE POSE: ${nome} de ${k} anda ${d[1].toFixed(1)} px no quadro ${f - 1} (${((f - 1) / 30).toFixed(3)} s) = ${(d[1] / viz).toFixed(2)}× os vizinhos (> 3×: regra 2, K16)`); break; } } }
}
