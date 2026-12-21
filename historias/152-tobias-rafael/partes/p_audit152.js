// ═════════ [152] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE EXATO: regra 140) ═════════
//   CE o CEGO: fora da lembrança (moldura), antes da cura (VE36[0]) Tobit tem SEMPRE os olhos de cego ('abrindoCego'/'falaCego') com ve = 0; depois dela (VE36[1]) ve = 1
//   PX o PEIXE: inteiro no quadro e ≥ PX_TAM da largura; no "puxa" (16) ele ANDA ≥ PX_MOVE da largura na tela e, com a mão fechada nele, a mão fica a ≤ PX_MAO do ponto de pega
//   PM (revisão r1, bloqueante 3) MEDIDO NO DESENHO, no 16: de "agarra" (PX_AGARRA) até SOLTA16[0] as DUAS mãos desenhadas de Tobias (a pose → bracoPos → poseCartao)
//      a ≤ PX_MAO das duas PEGAS do peixe (PX_PEGA no corpo dele); e o peixe nunca ANDA (> PX_PASSO de um quadro ao seguinte, na horizontal ou para cima) sem as duas mãos
//   AN o ANJO EM FORMA HUMANA (Tb 5): nenhum cartão de anjo de LUZ (anjo1/anjo2, com asas e cabeça de luz que leem auréola) em quadro algum; Rafael só muda de escala (some
//      por ESCALA dentro da luz, regra 14) a partir de SOME39[0]: escala < 1 antes disso = ERRO
//   JR o JARRO (30): com a tampa andando (0 < kt < 1) a mão de Rafael a ≤ JR_MAO da tampa; a tampa só FECHA (kt = 1) com a fumaça escura toda dentro (ks = 1)
//   FE o FEL (35): com o frasco junto dos olhos (kf ≥ FE_K) a mão fica FORA do contorno da cabeça de Tobit (≥ 3%: regra 185) e PERTO dela (≤ FE_PERTO): o gesto se lê
//   CA o CACHORRO (12, "até com o cachorro"): inteiro no quadro
//   L39 a LUZ de Rafael no "some" (39, regra 42) MEDIDA NO PIXEL: de SOME39[0] ao corte, num ponto AO LADO do corpo desenhado (meia altura, 0,25·escala + 0,10 m
//      para o lado de fora), o quadro COM e SEM as luzes dele soma ≥ LUZ39_MIN de luminância; e ela nunca ENFRAQUECE de um quadro para o seguinte (> LUZ39_CAI)
//   CS o CASAL (31, regra 37): o VÃO entre as cabeças desenhadas de Tobias e Sara ≥ 25% da largura
const PX_PEGA = [0.04, 0.066];   // as duas PEGAS do peixe (no corpo dele, antes da escala 3,4): ±0,04 ao longo do corpo, no dorso, um pouco ACIMA dele (A = 0,058: a mão desenhada aparece sobre o dorso, não atrás do peixe)
const PX_TAM = 0.10, PX_MOVE = 0.15, PX_MAO = 0.03, JR_MAO = 0.03, FE_K = 0.95, FE_FORA = 0.03, FE_PERTO = 0.08, CS_MIN = 0.25;
const _px152 = {};
const PX_AGARRA = 34.21, PX_PASSO = 0.005; let _pxAnt = null;
const LUZ39_MIN = 40, LUZ39_CAI = 3; let _luz39Ant = null;
function luz39Contraste() { const s = cards.rafael.m.scale.x, C = poseCartao('rafael', 300, 640), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); Rt.y = 0; Rt.normalize();
  const Q = C.clone().addScaledVector(Rt, -(0.25 * s + 0.10)), q = proj(Q.x, Q.y, Q.z); if (q[2] >= 1 || Math.abs(q[0]) > 0.95 || Math.abs(q[1]) > 0.95) return null;
  const gl = R.getContext(), n = 12, x = Math.round((q[0] + 1) / 2 * W) - n / 2, y = Math.round((q[1] + 1) / 2 * H) - n / 2, bb = new Uint8Array(4 * n * n);
  const lum = () => { gl.readPixels(x, y, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); let v = 0; for (let i = 0; i < bb.length; i += 4) v += 0.299 * bb[i] + 0.587 * bb[i + 1] + 0.114 * bb[i + 2]; return v / (n * n); };
  const ms = POOLS.p.filter(m => m.visible && m.userData.luzDe === 'rafael'); ms.forEach(m => m.visible = false); R.render(scene, cam); const a = lum(); ms.forEach(m => m.visible = true); R.render(scene, cam); return lum() - a; }
const _dTela = (A, B) => { const a = proj(A.x, A.y, A.z), b = proj(B.x, B.y, B.z); return Math.hypot((b[0] - a[0]) / 2, (b[1] - a[1]) / 2 * H / W); };   // em frações da LARGURA
function auditoria152(res, vis) {
  const visK = k => cards[k] && cards[k].m.visible;
  // (CE · pedido "a cegueira sem nada gráfico; a cura só no fim") — a lembrança (moldura dourada do 03) é o passado: ali ele ainda vê
  if (visK('tobit') && !MOLDURA.visible) { const po = _pose.tobit || {}, ve = _cego152 ? _cego152.ve : null; res.ve = ve;
    if (_t < VE36[0]) { if (!_cego152 || !['abrindoCego', 'falaCego'].includes(po.e)) res.caixas.push(`CEGO: Tobit sem os olhos de cego antes da cura ('${po.e}')`);
      else if (ve > 0) res.caixas.push(`CEGO: Tobit já VÊ antes da cura (ve ${ve} > 0)`); }
    if (_t >= VE36[1] && (ve === null || ve < 1)) res.caixas.push(`CURA incompleta: Tobit ainda cego depois de "volta a enxergar" (ve ${ve} < 1)`); }
  // (PX · pedido "o peixe sem sangue, inteiro") inteiro, grande, e no puxa ele anda na tela e a mão está nele
  if (_peixe152 && _peixe152.vis && visivel(PEIXE)) { const c = caixaTela([PEIXE]);
    if (c) { const inteiro = !c.atras && c.x0 >= -1 && c.x1 <= 1 && c.y0 >= -1 && c.y1 <= 1, w = (c.x1 - c.x0) / 2; res.peixe = [+c.x0.toFixed(3), +c.x1.toFixed(3), +w.toFixed(4)];
      if (!inteiro) res.caixas.push(`PEIXE cortado pela borda (x ${c.x0.toFixed(3)}..${c.x1.toFixed(3)}, y ${c.y0.toFixed(3)}..${c.y1.toFixed(3)}): inteiro no quadro`);
      if (w < PX_TAM) res.caixas.push(`PEIXE pequeno: ${(w * 100).toFixed(2)}% da largura (< ${PX_TAM * 100}%)`);
      if (_peixe152.fase === 'puxa') { const xc = (c.x0 + c.x1) / 4; if (_peixe152.kp <= 1e-6) _px152[_cena] = xc;
        if (_peixe152.kp >= 0.999 && _px152[_cena] !== undefined) { const g = Math.abs(xc - _px152[_cena]); res.peixeAnda = +g.toFixed(4);
          if (g < PX_MOVE) res.caixas.push(`PEIXE PUXADO anda só ${(g * 100).toFixed(2)}% da largura (< ${PX_MOVE * 100}%)`); } } }
    if (_peixe152.mao) { const d = _dTela(_peixe152.mao, _peixe152.P); res.maoPeixe = +d.toFixed(4); if (d > PX_MAO) res.caixas.push(`MÃO de Tobias a ${(d * 100).toFixed(2)}% do peixe que ela segura (> ${PX_MAO * 100}%)`); } }
  // (PM · revisão r1, bloqueante 3) o peixe levado PELAS mãos (regra 16), medido nas mãos DESENHADAS
  if (_cena.startsWith('16') && visK('tobias') && visivel(PEIXE) && _pose.tobias) {
    const dm = sd => _dTela(poseCartao('tobias', ...bracoPos(_pose.tobias.arms, sd).mao), PEIXE.localToWorld(V3(sd * PX_PEGA[0], PX_PEGA[1], 0)));
    const d = [dm(-1), dm(1)], ok = d.every(v => v <= PX_MAO); res.maosPeixe = d.map(v => +v.toFixed(4));
    if (_t >= PX_AGARRA && _t < SOLTA16[0] && !ok) res.caixas.push(`PEIXE sem as DUAS mãos de Tobias no "agarra/puxa" (esquerda ${(d[0] * 100).toFixed(2)}%, direita ${(d[1] * 100).toFixed(2)}% > ${PX_MAO * 100}%)`);
    const C = PEIXE.getWorldPosition(V3(0, 0, 0)), A0 = _pxAnt && Math.abs(_t - _pxAnt.t) <= 0.001 ? _pxAnt.ant : _pxAnt, A = A0;   // (a AUDIT roda 2× no mesmo t: compara com o quadro ANTERIOR)
    if (A && A.cena === _cena && _t - A.t > 0.001 && _t - A.t < 0.05) { const dh = Math.hypot(C.x - A.C.x, C.z - A.C.z), up = C.y - A.C.y;
      if ((dh > PX_PASSO || up > PX_PASSO) && !ok) res.caixas.push(`PEIXE ANDA SOZINHO: ${(Math.max(dh, up) * 100).toFixed(2)} cm num quadro sem as duas mãos nele (> ${PX_PASSO * 100} cm, regra 16)`); }
    _pxAnt = { t: _t, cena: _cena, C, ant: A0 ? { t: A0.t, cena: A0.cena, C: A0.C } : null }; }
  // (AN · pedido "Rafael é um moço comum até a revelação; nunca dois") o anjo só depois de "revela"; nunca o moço e o anjo inteiros juntos
  for (const k of ANJOS) if (visK(k)) res.caixas.push(`ANJO DE LUZ ${k} visível em ${_t.toFixed(2)}: Rafael é anjo em FORMA HUMANA (Tb 5), sem figura de luz nem asas`);
  if (visK('rafael') && (ESC.rafael ?? 1) < 1 && _t < SOME39[0]) res.caixas.push(`RAFAEL ENCOLHE antes de "some" (escala ${ESC.rafael.toFixed(3)} < 1 em ${_t.toFixed(3)} < ${SOME39[0]})`);
  // (L39 · revisão r1, bloqueante 1) a luz envolve Rafael e fica mais forte enquanto ele encolhe: medida no pixel
  if (visK('rafael') && _t >= SOME39[0] && _cena.startsWith('39') && !_semBrilho) { const c = luz39Contraste(); res.luz39 = c == null ? null : +c.toFixed(1);
    if (c == null) res.caixas.push('LUZ DE RAFAEL: o ponto ao lado dele fora do quadro (não se mede)');
    else { if (c < LUZ39_MIN) res.caixas.push(`LUZ DE RAFAEL fraca no "some": só +${c.toFixed(1)} de luminância ao lado dele (< ${LUZ39_MIN}: regra 42)`);
      const A = _luz39Ant; if (A && A.cena === _cena && _t - A.t > 0.001 && _t - A.t < 0.05 && c < A.c - LUZ39_CAI) res.caixas.push(`LUZ DE RAFAEL ENFRAQUECE enquanto ele encolhe (+${A.c.toFixed(1)} → +${c.toFixed(1)}, queda > ${LUZ39_CAI})`);
      _luz39Ant = { t: _t, cena: _cena, c }; } }
  // (JR · pedido "prende ele no Egito") a mão leva a tampa; a tampa só fecha com a fumaça dentro
  if (_jarro152) { const { kt, ks, mao, tampa } = _jarro152;
    if (kt > 0 && kt < 1) { const d = _dTela(mao, tampa); res.maoTampa = +d.toFixed(4); if (d > JR_MAO) res.caixas.push(`TAMPA solta: a mão de Rafael a ${(d * 100).toFixed(2)}% dela (> ${JR_MAO * 100}%)`); }
    if (kt >= 1 && ks < 1) res.caixas.push(`JARRO fechado com a fumaça escura ainda fora (ks ${ks} < 1)`); }
  // (FE · pedido "a cura sem nada gráfico", regra 185) o frasco junto dos olhos: fora do contorno da cabeça, mas perto
  if (_fel152 && _fel152.kf >= FE_K && visK('tobit')) { const C = cabecaTela('tobit'), q = proj(_fel152.mao.x, _fel152.mao.y, _fel152.mao.z), px = [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H];
    const dx = px[0] - C.px[0], dy = px[1] - C.px[1], e = Math.hypot(dx / C.ax, dy / C.ay), g = (e - 1) * Math.hypot(dx, dy) / e / W; res.felGap = +g.toFixed(4);
    if (g < FE_FORA) res.caixas.push(`FEL: a mão a ${(g * 100).toFixed(2)}% do contorno da cabeça de Tobit (< ${FE_FORA * 100}%: regra 185)`);
    else if (g > FE_PERTO) res.caixas.push(`FEL: a mão LONGE dos olhos de Tobit (${(g * 100).toFixed(2)}% > ${FE_PERTO * 100}%): o gesto não se lê`); }
  // (CA) o cachorro inteiro no plano "até com o cachorro"
  if (_cao && _cena.startsWith('12')) { const c = caixaTela([CAO.G]); if (!c || c.atras || c.x0 < -1 || c.x1 > 1 || c.y0 < -1 || c.y1 > 1) res.caixas.push(`CACHORRO cortado ou fora do quadro no "até com o cachorro"${c ? ` (x ${c.x0.toFixed(3)}..${c.x1.toFixed(3)})` : ''}`); }
  // (CS · regra 37) Tobias e Sara à noite: as cabeças a ≥ 25% da largura
  if (_casal152 && _casal152.ks.every(visK)) { const [a, b] = _casal152.ks.map(cabecaTela), d = (Math.abs(a.px[0] - b.px[0]) - a.ax - b.ax) / W; res.casal = +d.toFixed(4);   // o VÃO entre os contornos (não entre os centros)
    if (d < CS_MIN) res.caixas.push(`CASAL: as cabeças de ${_casal152.ks.join(' e ')} a ${(d * 100).toFixed(2)}% da largura (< 25%: regra 37)`); }
}
