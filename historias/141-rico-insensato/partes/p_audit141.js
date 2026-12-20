// ═════════ [141] as regras próprias da história (cada uma com casos que PRECISAM falhar em p_teste141.js, os de LIMITE inclusive) ═════════
const MOSTRA_U = 100, JANELA_ACESA = 150, JANELA_APAGADA = 80, QUIETO_V = 30;
const FEIXE_RAMPA = 40, FEIXE_BORDA = 0.15, FEIXE_ARESTA = 25, OI_FORA = 30, OI_V = 560, NG_AMP = 8, NG_V = 560, OBRA_SALTO = 0.25, DERR_MIN = 0.15, DERR_AR = 0.02, EMP_MAX = 0.03, COLHE_LEAN = 10, COLHE_SOBE = 0.20, GIRO_MIN = 15, GIRO_PASSO = 4, MESA_LONGE = 1.0, COME_R = 25;
const _lumC = c => 255 * (0.299 * c.r + 0.587 * c.g + 0.114 * c.b);
const _ng141 = {}, _obraAnt141 = {}, _giroAnt141 = {}, _derrAnt141 = {};
// J1: quem TAPA o meio da janela (a caixa do cartão desenhado, u 120–480 × v 150–960, como em luzContraste128, mais perto da câmera que a janela); null = ninguém
function tapaJanela141() { const P = JANELA.position, q = proj(P.x, P.y, P.z), fw = cam.getWorldDirection(V3(0, 0, 0)), dJ = P.clone().sub(cam.position).dot(fw);
  return Object.keys(cards).find(o => { if (!cards[o].m.visible || cards[o].m.position.clone().sub(cam.position).dot(fw) >= dJ) return false; const a = poseCartao(o, 120, 150), b = poseCartao(o, 480, 960), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z);
    return q[0] > Math.min(qa[0], qb[0]) && q[0] < Math.max(qa[0], qb[0]) && q[1] > Math.min(qa[1], qb[1]) && q[1] < Math.max(qa[1], qb[1]); }) || null; }
// L2 (revisão 1: "a coluna cai na parede, a 9% da borda, com borda dura na quina da casa") o PERFIL da luz de Deus MEDIDO NO PIXEL numa faixa horizontal acima da cabeça
//   (topo + 0,35 m, o ponto do eixo de feixeContraste): o quadro renderizado SEM e COM a luz (as peças do feixe e os brilhos dele/do halo); a diferença, alisada em 7 px, dá
//   o EIXO (o máximo), as RAMPAS (de 90% a 10% do máximo, de cada lado), as BORDAS (o ponto de 10%) e o MEIO da rampa (50%), onde o fundo SEM a luz não pode ter aresta
function perfilFeixe141() { const F = _feixe; if (!F || !F.ms.length) return null; const k = F.k, T = topoCartao(k), q = proj(F.P.x, T.y + 0.35, F.P.z); if (q[2] >= 1 || Math.abs(q[1]) > 0.97) return null;
  const gl = R.getContext(), y = Math.round((q[1] + 1) / 2 * H) - 2, n = 5, bb = new Uint8Array(4 * W * n);
  const linha = () => { gl.readPixels(0, y, W, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); const L = new Float32Array(W); for (let x = 0; x < W; x++) { let s = 0; for (let r = 0; r < n; r++) { const i = 4 * (r * W + x); s += 0.299 * bb[i] + 0.587 * bb[i + 1] + 0.114 * bb[i + 2]; } L[x] = s / n; } return L; };
  const luz = [...F.ms, ...Object.values(POOLS).flat().filter(g => g.visible && (g.userData.dono === k || g.userData.luzDe === k))].filter(m => m.visible);
  luz.forEach(m => m.visible = false); R.render(scene, cam); const L0 = linha(); luz.forEach(m => m.visible = true); R.render(scene, cam); const L1 = linha();
  const d = new Float32Array(W); for (let x = 0; x < W; x++) { let s = 0, c = 0; for (let j = -3; j <= 3; j++) { const xx = x + j; if (xx < 0 || xx >= W) continue; s += L1[xx] - L0[xx]; c++; } d[x] = s / c; }
  let xm = 0; for (let x = 1; x < W; x++) if (d[x] > d[xm]) xm = x; const Dm = d[xm];
  const lado = sd => { let x90 = null, x50 = null, x10 = null; for (let x = xm; x >= 0 && x < W; x += sd) { if (x90 === null && d[x] < 0.9 * Dm) x90 = x; if (x50 === null && d[x] < 0.5 * Dm) x50 = x; if (d[x] < 0.1 * Dm) { x10 = x; break; } }
    const ar = x50 === null ? null : Math.abs(L0[Math.min(W - 1, x50 + 6)] - L0[Math.max(0, x50 - 6)]); return { x90, x50, x10, rampa: x10 === null || x90 === null ? null : Math.abs(x10 - x90), aresta: ar }; };
  const A = poseCartao(k, 120, 500), B = poseCartao(k, 480, 500), qa = proj(A.x, A.y, A.z), qb = proj(B.x, B.y, B.z), xc = ((qa[0] + qb[0]) / 2 + 1) / 2 * W, hw = Math.abs(qb[0] - qa[0]) / 2 * W / 2;
  return { xm, Dm, xc, hw, e: lado(-1), d: lado(1) }; }
function auditoria141(res, vis) {
  const vk = vis.map(([k]) => k), f = Math.round(_t * 30);
  // (M1 · regras 58/173/183) MOSTRAR o celeiro: depois do instante, a mão declarada fica, NA TELA, do mesmo lado do alvo em relação ao rosto, o braço ESTENDIDO (a mão
  //   ≥ 100 do ombro para fora, no desenho: a mão solta fica a 36) e a palma aberta
  if (_mostra141 && _t >= _mostra141.desde) { const M = _mostra141, po = _pose[M.k];
    if (po && cards[M.k].m.visible) { const F = SPx(rostoCartao(M.k)), Hm = SPx(maoW(M.k, M.sd)), A = SPx(M.alvo), ext = (bracoPos(po.arms, M.sd).mao[0] - OMBRO[M.sd]) * M.sd;
      if (Math.sign(Hm[0] - F[0]) !== Math.sign(A[0] - F[0])) res.caixas.push(`MOSTRA: a mão de ${M.k} está do outro lado de ${M.nome} na tela`);
      if (ext < MOSTRA_U) res.caixas.push(`MOSTRA: o braço de ${M.k} encolhido para mostrar ${M.nome} (a mão a ${ext.toFixed(0)} do ombro, no desenho: < ${MOSTRA_U})`);
      if (po.concha !== true && po.concha !== (M.sd < 0 ? 'e' : 'd')) res.caixas.push(`MOSTRA: ${M.k} mostra ${M.nome} sem a palma aberta`); } }
  // (L2 · revisão 1, regras 41/50/140) a LUZ DE DEUS sobre o rico (_feixe141), depois que o feixe CHEGA: o EIXO dentro da meia-largura do cartão dele; de CADA lado uma RAMPA
  //   ≥ 40 px (90% → 10%) sem aresta do cenário no meio dela (o fundo sem a luz varia < 25 de luminância em ±6 px) e a BORDA (10%) a ≥ 15% da largura da borda do quadro.
  //   E ele OLHA para ela (o rosto erguido e as pupilas para cima)
  if (_feixe141 && _feixe && _feixe.k === _feixe141.k && _feixe.kd >= 0.999 && !_semBrilho) { const p = perfilFeixe141(); res.feixe141 = p && { xm: p.xm, xc: +p.xc.toFixed(0), hw: +p.hw.toFixed(0), e: p.e, d: p.d };
    if (!p) res.caixas.push('LUZ DE DEUS: o perfil acima da cabeça fora do quadro (não se mede)');
    else { if (Math.abs(p.xm - p.xc) > p.hw) res.caixas.push(`LUZ DE DEUS fora do cartão de ${_feixe.k}: o eixo a ${Math.abs(p.xm - p.xc).toFixed(0)} px do meio dele (> meia-largura ${p.hw.toFixed(0)} px: regra 50)`);
      for (const [nome, L] of [['esquerda', p.e], ['direita', p.d]]) {
        if (L.x10 === null) { res.caixas.push(`LUZ DE DEUS: a borda ${nome} não acaba dentro do quadro (regra 41)`); continue; }
        if (L.rampa < FEIXE_RAMPA) res.caixas.push(`LUZ DE DEUS com a borda ${nome} DURA: rampa de ${L.rampa} px (< ${FEIXE_RAMPA} px: regra 140)`);
        if (L.aresta >= FEIXE_ARESTA) res.caixas.push(`LUZ DE DEUS com a borda ${nome} sobre uma ARESTA do cenário (o fundo salta ${L.aresta.toFixed(0)} em 12 px no meio da rampa: ≥ ${FEIXE_ARESTA})`);
        const db = (nome === 'esquerda' ? L.x10 : W - 1 - L.x10) / W; if (db < FEIXE_BORDA) res.caixas.push(`LUZ DE DEUS perto da borda ${nome} do quadro: ${(db * 100).toFixed(1)}% (< ${FEIXE_BORDA * 100}%: regra 41)`); } }
    const po = _pose[_feixe.k] || {}; if (_t >= _feixe141.olha && ((po.cima || 0) < 0.5 || (po.ergue || 0) < 0.1)) res.caixas.push(`LUZ DE DEUS: ${_feixe.k} não olha para ela (cima ${(po.cima || 0).toFixed(2)}, ergue ${(po.ergue || 0).toFixed(2)})`); }
  // (J1) a JANELA declarada: no quadro, SEM ninguém na frente do meio dela, ACESA (lum ≥ 150) ou APAGADA (lum ≤ 80) como o roteiro pede
  if (_janela141) { const q = proj(JANELA.position.x, JANELA.position.y, JANELA.position.z), l = _lumC(JANELA.material.color);
    if (!(q[2] < 1 && Math.abs(q[0]) < 1 && Math.abs(q[1]) < 1)) res.caixas.push('JANELA declarada e fora do quadro');
    else { const k = tapaJanela141(); if (k) res.caixas.push(`JANELA declarada e escondida atrás de ${k}`); }
    if (_janela141.acesa && l < JANELA_ACESA) res.caixas.push(`JANELA declarada acesa e escura (lum ${l.toFixed(0)} < ${JANELA_ACESA})`);
    if (!_janela141.acesa && l > JANELA_APAGADA) res.caixas.push(`JANELA declarada apagada e clara (lum ${l.toFixed(0)} > ${JANELA_APAGADA})`); }
  // (Q1 · o "silêncio pesado") o rico QUIETO: não fala, sem sorriso, sem aceno, sem palma aberta, as mãos caídas (a ≤ 30 da pose solta, no desenho)
  if (_quieto141 && _t >= _quieto141.desde) { const k = _quieto141.k, po = _pose[k];
    if (po) { if (_falam.includes(k) || /^fala/.test(po.e || '') || ['alegre', 'serenoSorri', 'riso'].includes(po.e)) res.caixas.push(`QUIETO: ${k} falando ou sorrindo no silêncio ('${po.e}')`);
      if (po.aceno || po.concha) res.caixas.push(`QUIETO: ${k} com gesto no silêncio`);
      for (const sd of [-1, 1]) { const a = bracoPos(po.arms, sd).mao, b = bracoPos(SOLTO_O, sd).mao, d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d > QUIETO_V) { res.caixas.push(`QUIETO: a mão ${sd < 0 ? 'esquerda' : 'direita'} de ${k} fora do repouso (${d.toFixed(0)} > ${QUIETO_V})`); break; } } } }
  // (C1 · "vai ficar pra quem?") o celeiro cheio SEM NINGUÉM: nenhum cartão no quadro
  if (_celeiro141 && _celeiro141.vazio && vk.length) res.caixas.push(`CELEIRO SEM NINGUÉM com gente no quadro (${vk.join(', ')})`);
  // (T1 · revisão 1: "atrás da mesa, só o busto, lê vendedor") o rico AO LADO da mesa: os PÉS desenhados fora da caixa da mesa na tela e o cartão a ≤ 1 m da ponta dela
  if (_mesa141) { const k = _mesa141.k, c = caixaTela([MESA_G]), Pp = poseCartao(k, 300, 960), q = proj(Pp.x, Pp.y, Pp.z), m = cards[k].m.position;
    if (!MESA_G.visible || !c) res.caixas.push('MESA declarada e escondida');
    else if (q[0] > c.x0 && q[0] < c.x1 && q[1] > c.y0 && q[1] < c.y1) res.caixas.push(`MESA: ${k} atrás da mesa (os pés escondidos pelo tampo: lê vendedor)`);
    const dx = Math.max(0, Math.abs(m.x - M41.x) - M41_W / 2), dz = Math.max(0, Math.abs(m.z - M41.z) - M41_D / 2), dd = Math.hypot(dx, dz); if (dd > MESA_LONGE) res.caixas.push(`MESA: ${k} longe da mesa (${dd.toFixed(2)} m > ${MESA_LONGE} m)`); }
  // (C2 · "comer", de 107-isaias55 COME) com _come141: o pão NA MÃO do plano inteiro; na palavra (± 0,08 s) o pão (22 px acima da mão) a ≤ 25 da BOCA desenhada e o braço
  //   desenhado POR CIMA do rosto (bracoFrente do mesmo lado); fora da janela da boca, o braço volta para trás do rosto
  if (_come141 && cards[_come141.k].m.visible) { const C = _come141, po = _pose[C.k] || {}, [u, v] = bracoPos(po.arms, C.sd).mao, bv = BOCA_UV[1] + 58 * Math.min(1, po.queixo || 0) - 26 * (po.ergue || 0);
    if (!po.segura) res.caixas.push(`COME: ${C.k} sem o pão na mão`);
    if (Math.abs(_t - C.palavra) < 0.08 && (Math.hypot(u - BOCA_UV[0], v - 22 - bv) > COME_R || po.frente !== (C.sd < 0 ? 'e' : 'd'))) res.caixas.push(`COME: o pão de ${C.k} longe da boca na palavra (u ${u.toFixed(0)}, v ${(v - 22).toFixed(0)}; boca em v ${bv.toFixed(0)}${po.frente ? '' : ', o braço atrás do rosto'})`); }
  // (NG · de 139, regra 3: o "não" de Jesus) na janela declarada (_nao141 a..b) a CABEÇA balança — |nega| máx. ≥ 8 e ≥ 2 trocas de lado (cada lado com |nega| ≥ 2) — e
  //   NENHUMA mão sobe (o punho abaixo de v 560: mão erguida no "não" lê aceno/"oi"); conferido no 1º quadro depois de b
  if (_nao141 && cards[_nao141.k].m.visible) { const { k, a, b } = _nao141, po = _pose[k], z = _ng141[_cena] || (_ng141[_cena] = { m: 0, tr: 0, s: 0, ok: false });
    if (_t >= a && _t <= b) { const n = po.nega || 0; z.m = Math.max(z.m, Math.abs(n)); const sg = n >= 2 ? 1 : n <= -2 ? -1 : 0; if (sg && z.s && sg !== z.s) z.tr++; if (sg) z.s = sg; z.ok = true;
      for (const sd of [-1, 1]) { const v = bracoPos(po.arms, sd).mao[1]; if (v < NG_V) res.caixas.push(`NÃO com a mão ${sd < 0 ? 'esquerda' : 'direita'} de ${k} ERGUIDA (v ${v.toFixed(2)} < ${NG_V}: lê aceno/"oi")`); } }
    if (_t > b && z.ok && (z.m < NG_AMP || z.tr < 2)) res.caixas.push(`NÃO sem a negação de cabeça: ${k} (nega máx. ${z.m.toFixed(2)}, ${z.tr} trocas de lado: precisa ≥ ${NG_AMP} e ≥ 2)`); }
  // (OI · de 139, regra 3) uma palma DE PÉ com o punho > 30 para fora da linha do ombro e acima de v 560 lê "oi"/tchau; (P2 · revisão 1: "a palma vertical abaixo da barba lê
  //   juro/oi") e nesta história NENHUMA palma de pé à frente do peito (u 200–400, v 380–600): o "não" é a cabeça
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || !po.palmas || (po.palmasK ?? 1) <= 0.5) continue;
    for (const sd of [-1, 1]) { if (!(po.palmas === true || po.palmas === (sd < 0 ? 'e' : 'd'))) continue; const [u, v] = bracoPos(po.arms, sd).mao, fora = sd * (u - OMBRO[sd]);
      if (fora > OI_FORA && v < OI_V) res.caixas.push(`PALMA "OI": a palma de pé de ${k} ${fora.toFixed(1)} unidades para fora do ombro (u ${u.toFixed(1)}, v ${v.toFixed(0)}: > ${OI_FORA}, acima de v ${OI_V}): o "não" é à frente do peito (regra 3)`);
      else if (u >= 200 && u <= 400 && v >= 380 && v <= 600) res.caixas.push(`PALMA DE PÉ à frente do peito de ${k} (u ${u.toFixed(0)}, v ${v.toFixed(0)}, palmasK ${(po.palmasK ?? 1).toFixed(2)}: lê "juro"/"oi"; o "não" é a cabeça)`); } }
  // (OB · regra 169 "construir acontece na tela") o celeiro GRANDE: antes do 11 ele NÃO existe no quadro; o estado da obra (altura das paredes h, telhado tel) nunca volta
  //   atrás e não salta mais de 0,25 num quadro — nem dentro do plano nem no corte (o 1º quadro do 12 é o último do 11: pronto)
  { const st = _obra141 || (_t < OBRA_T[0][0] - 0.1 ? { h: 0, tel: 0 } : { h: 1, tel: 1 }), A = _obraAnt141[f - 1];
    const naTela = visivel(CEL_G) && (() => { const c = caixaTela([CEL_G]); return c && !c.atras && c.x1 > -1 && c.x0 < 1 && c.y1 > -1 && c.y0 < 1; })();
    if (st.h === 0 && naTela) res.caixas.push('OBRA: o celeiro grande no quadro ANTES do "faço outros maiores" (regra 169)');
    if (A) for (const key of ['h', 'tel']) { const dd = st[key] - A[key]; if (dd < -1e-6) res.caixas.push(`OBRA desfeita: ${key === 'h' ? 'as paredes' : 'o telhado'} do celeiro grande voltam de ${A[key].toFixed(3)} a ${st[key].toFixed(3)} (regra 169)`);
      else if (dd > OBRA_SALTO) res.caixas.push(`OBRA salta: ${key === 'h' ? 'as paredes' : 'o telhado'} do celeiro grande sobem ${dd.toFixed(2)} num quadro (> ${OBRA_SALTO}: regras 2/169)`); }
    _obraAnt141[f] = st; }
  // (DE · revisões 2/3: "derrubo meus celeiros", regras 29/169) o celeiro PEQUENO TOMBA NA TELA no 10: k (0 de pé .. 1 deitado) só AUMENTA, nunca salta mais de OBRA_SALTO
  //   num quadro; depois de DERR_FIM ele está deitado (k = 1) ou fora do quadro; durante o tombo, INTEIRO no quadro (≥ 5% das bordas: 0,9 em NDC); na palavra "derrubo"
  //   (DERR_VERBO), com ≥ DERR_MIN da altura do quadro (regra 29: o que o versículo transforma)
  { const st = CEL_P.visible ? { k: clamp(CEL_P.rotation.z / (Math.PI / 2)) } : { k: _t < DERR_T[0][0] ? 0 : 1 }, A = _derrAnt141[f - 1];   // (o k MEDIDO na rotação do grupo, não o declarado)
    if (_t > DERR_FIM && CEL_P.visible && st.k < 1) res.caixas.push(`DERRUBA: o celeiro pequeno ainda de pé depois do "derrubo" (k ${st.k.toFixed(3)} < 1: regra 169)`);
    if (_cena.startsWith('10') && _t >= DERR_T[0][0] && _t <= DERR_FIM && CEL_P.visible) { const c = caixaTela([CEL_P]);
      if (!c || c.atras || c.x0 < -0.9 || c.x1 > 0.9 || c.y1 > 0.9 || c.y0 < -0.9) res.caixas.push(`DERRUBA fora do quadro: o celeiro pequeno a menos de 5% da borda (x ${c ? c.x0.toFixed(3) : '-'}..${c ? c.x1.toFixed(3) : '-'}, y ${c ? c.y0.toFixed(3) : '-'}..${c ? c.y1.toFixed(3) : '-'}: regras 8/65)`); }
    // (o TAMANHO da regra 29, "ocupa ≥ 15% do quadro": medido como no bloco [regra 29] do próprio motor (_transf → altObj), a ALTURA na tela da caixa do objeto ÷ a altura
    //   do quadro; o "se MOVE ≥ 15% da altura" é o _transf do 10b, conferido pelo motor no fim do plano)
    if (_cena.startsWith('10') && _t >= DERR_VERBO[0] && _t <= DERR_VERBO[1]) { const c = CEL_P.visible && caixaTela([CEL_P]), hh = c ? (Math.min(c.y1, 1) - Math.max(c.y0, -1)) / 2 : 0;
      if (hh < DERR_MIN) res.caixas.push(`DERRUBA pequeno: o celeiro pequeno com ${(hh * 100).toFixed(2)}% da altura do quadro na palavra (a altura da caixa na tela, a medida do motor para a regra 29: < ${DERR_MIN * 100}%)`); }
    // (NA · revisão 3: "solto no ar") durante o tombo a BASE do celeiro (o ponto mais baixo dele, medido nos vértices) fica no chão: ≤ DERR_AR acima de y = 0
    if (CEL_P.visible && _cena.startsWith('10')) { const y0 = new THREE.Box3().setFromObject(CEL_P, true).min.y;
      if (y0 > DERR_AR) res.caixas.push(`DERRUBA no ar: a base do celeiro pequeno ${y0.toFixed(3)} m acima do chão no 10 (> ${DERR_AR.toFixed(3)} m: regras 16/138)`); }
    if (A) { const dd = st.k - A.k; if (dd < -1e-6) res.caixas.push(`DERRUBA desfeita: o celeiro pequeno volta a se erguer (k ${A.k.toFixed(4)} → ${st.k.toFixed(4)}: regra 169)`);
      else if (dd > OBRA_SALTO) res.caixas.push(`DERRUBA salta: o celeiro pequeno tomba ${dd.toFixed(3)} num quadro (> ${OBRA_SALTO}: regras 2/169)`); }
    _derrAnt141[f] = st; }
  // (CO · revisão 3: "colher" — "abaixar até o trigo em pé, puxar o feixe") no 08: na PEGA (COL_T[1] ± 1 quadro) o corpo do rico inclinado ≥ COLHE_LEAN (o lean MEDIDO na pose
  //   desenhada); depois do PUXÃO (≥ COL_T[2]) o pé do feixe (o ponto mais baixo dele, nos vértices) ≥ COLHE_SOBE acima do chão: o feixe SAIU do trigo
  if (_cena.startsWith('08') && cards.rico.m.visible) { const po = _pose.rico || {};
    if (Math.abs(_t - COL_T[1]) <= 0.034 && Math.abs(po.lean || 0) < COLHE_LEAN) res.caixas.push(`COLHE: o rico mal se abaixa na pega (lean ${Math.abs(po.lean || 0).toFixed(1)}° < ${COLHE_LEAN}°)`);
    if (_t >= COL_T[2] && FEIXE_C.visible) { const y0 = new THREE.Box3().setFromObject(FEIXE_C, true).min.y; if (y0 < COLHE_SOBE) res.caixas.push(`COLHE: o feixe não sai do trigo (o pé a ${y0.toFixed(3)} m do chão < ${COLHE_SOBE.toFixed(3)} m)`); } }
  // (EP · revisão 3: "o rico faz a ação") enquanto empurra, a(s) mão(s) declarada(s) fica(m) NA fachada (a ≤ 3% da largura do ponto, na tela: a medida do _maosTampa de 104)
  if (_empurra141 && cards[_empurra141.k].m.visible) { const k = _empurra141.k; for (const [sd, Wp] of _empurra141.maos) { const Hm = poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao), a = proj(Hm.x, Hm.y, Hm.z), b = proj(Wp.x, Wp.y, Wp.z), dd = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
    if (dd > EMP_MAX) res.caixas.push(`EMPURRA: a mão ${sd < 0 ? 'esquerda' : 'direita'} de ${k} longe da fachada (${(dd * 100).toFixed(2)}% > ${EMP_MAX * 100}%)`); } }
  // (G1 · revisão 1: "vira pra geral") no giro declarado (_giroD141) o CARTÃO gira (o corpo) PARA o alvo: depois de b, ≥ 15° a partir da posição de frente para a câmera, sem saltar
  //   mais de 4° num quadro
  if (_giroD141 && cards[_giroD141.k].m.visible) { const G = _giroD141, m = cards[G.k].m, off = (m.rotation.y - yawDe(m)) * 180 / Math.PI, n0 = yawDe(m), d = V3(G.alvo[0] - m.position.x, 0, G.alvo[1] - m.position.z);
    const dot = a => Math.sin(a) * d.x + Math.cos(a) * d.z, para = dot(n0 + off * Math.PI / 180) >= dot(n0) ? Math.abs(off) : -Math.abs(off), A = _giroAnt141[f - 1];
    if (A && A.cena === _cena && Math.abs(off - A.off) > GIRO_PASSO) res.caixas.push(`GIRO de ${G.k} salta ${Math.abs(off - A.off).toFixed(1)}° num quadro (> ${GIRO_PASSO}°: regra 2)`);
    if (_t >= G.b && para < GIRO_MIN) res.caixas.push(`GIRO: ${G.k} vira só ${para.toFixed(1)}° para o povo (< ${GIRO_MIN}°)`);
    _giroAnt141[f] = { cena: _cena, off }; }
}
