  // ——— [153] os casos próprios (A1–A8): os "no LIMITE" passam do limite por POUCO (a medida achada por bisseção, com o mesmo cálculo da AUDIT) ———
  const LD = _luzDeus;
  if ((T === 'luzRedonda' || T === 'luzRedondaLimite') && em('03') && LD && t > 7.2) { const r = T === 'luzRedonda' ? 1.0 : LUZ_ALONG * 0.99; LD.pcs.forEach(m => { m.scale.y = m.scale.x * r; m.updateMatrixWorld(); }); }   // [A1 no LIMITE] 1,98× a largura (limite 2×)
  if ((T === 'luzDentro' || T === 'luzDentroLimite') && em('03') && LD && t > 7.2) LD.S = V3(T === 'luzDentro' ? 0.5 : 0.99, 0.9, LD.S.clone().project(cam).z).unproject(cam);   // [A1 no LIMITE] a origem 1% DENTRO da borda
  if ((T === 'luzFrente' || T === 'luzFrenteLimite') && em('03') && LD && t > 7.2) { const F = cam.getWorldDirection(V3(0, 0, 0)), dk = profCam(cards.abrao.m.position), alvo = T === 'luzFrente' ? -0.2 : 0.099;
    LD.pcs.forEach(m => { m.position.addScaledVector(F, alvo - (profCam(m.position) - dk)); m.updateMatrixWorld(); }); }   // [A1 no LIMITE] as peças 0,099 m atrás do cartão (limite 0,1)
  if ((T === 'semReacao' || T === 'semReacaoLimite') && em('03') && Jp && t > 7.5) Jp.look = T === 'semReacao' ? 0 : REAGE_LOOK - 0.01;   // [A2 no LIMITE] look 0,39 para o lado da luz (limite 0,4)
  if ((T === 'luzFraca153' || T === 'luzFraca153Limite') && em('03') && LD && t > 7.2) { const o0 = LD.pcs.map(m => m.material.opacity), set = f => { LD.pcs.forEach((m, i) => m.material.opacity = o0[i] * f); return f; };
    if (T === 'luzFraca153') set(0.15); else bis(set, () => deltaPool('d'), LUZ_GANHO - 0.9, 0.02, 1.0); }   // [A3 no LIMITE] a luz apagada até o ganho ficar em ~39,1 (limite 40; com 39,5 o log arredondava para "40 < 40")
  if (T === 'altarDesce' && em('16') && t > 43.0 && _altar) { altar(ALTAR1, 7); _altar.n = 7; }   // [A4] o altar perde duas pedras depois de pronto
  const medPedra = () => { const k = _pedra.k, a = mTela(k, -1), b = mTela(k, 1), p = SPx(_pedra.P); return Math.hypot((a[0] + b[0]) / 2 - p[0], (a[1] + b[1]) / 2 - p[1]) / W; };
  if (T === 'pedraLonge' && em('16') && _pedra) { const P0 = _pedra.P.clone(); bis(dx => { _pedra.P = ndc(P0, dx); PEDRA_MAO.position.copy(_pedra.P); return dx; }, medPedra, MAO_PEDRA + 0.001, 0, 0.3); }   // [A4 no LIMITE] a pedra a 3,1% do meio das mãos (limite 3%)
  if (T === 'altarDesceLimite' && em('16') && t > 43.0 && _altar) { altar(ALTAR1, 8); _altar.n = 8; }   // [A4 no LIMITE] o altar perde UMA pedra só (a menor queda possível: 9 → 8)
  if (T === 'pedraMuito' && em('16') && _pedra) { _pedra.P = ndc(_pedra.P, 0.12); PEDRA_MAO.position.copy(_pedra.P); }   // [A4] a pedra bem longe das mãos (~6% da largura)
  if (T === 'pedraMuito19' && em('19') && _pedra) { _pedra.P = ndc(_pedra.P, 0.12); PEDRA_MAO.position.copy(_pedra.P); }   // [A4 no 19 refeito] a pedra longe das mãos no 2º altar
  if (T === 'pedraLonge19' && em('19') && _pedra) { const P0 = _pedra.P.clone(); bis(dx => { _pedra.P = ndc(P0, dx); PEDRA_MAO.position.copy(_pedra.P); return dx; }, medPedra, MAO_PEDRA + 0.001, 0, 0.3); }   // [A4 no LIMITE, 19] 3,1% (limite 3%)
  // [A9 · revisão 1] os altares e a pilha INTEIROS a ≥ 5% das bordas: a câmera do plano deslocada de lado (o objeto vai para a borda)
  const camLado = m0 => { const R = camR(), P0 = cam.position.clone(); return m => { cam.position.copy(P0).addScaledVector(R, m); cam.updateMatrixWorld(); return m; }; };
  if (T === 'altarBorda' && em('16')) camLado()(-0.6);   // [A9] o 1º altar cortado pela borda direita
  if (T === 'altarBordaLimite' && em('16')) bis(camLado(), () => { const m = margemObj(ALTAR1.G); return m === null ? -1 : m; }, OBJ_BORDA - 0.001, 0, -1.0);   // [A9 no LIMITE] o altar a 4,9% da borda (limite 5%)
  if (T === 'pilhaBorda' && em('16')) camLado()(0.6);   // [A9] a PILHA cortada pela borda esquerda
  if (T === 'altar2Borda' && em('20')) camLado()(-0.9);   // [A9] o 2º altar cortado pela borda no 20
  if (T === 'tendaDesce' && em('18') && t > 47.6) { TENDA.scale.y = 1 - 0.3 * ease(t, 47.6, 47.9); TENDA.updateMatrixWorld(true); }   // [A5] a tenda BAIXA depois de armada
  if (T === 'tendaDesceLimite' && em('18') && t > 47.6) { TENDA.scale.y = 1 - 1e-5 * (Math.round(t * 30) - 1428); TENDA.updateMatrixWorld(true); }   // [A5 no LIMITE] baixa 0,00001 por quadro (a tolerância é 0,000001)
  const medCorda = () => { const a = mTela(_tenda.dono, _tenda.sd), p = SPx(_tenda.mao); return Math.hypot(a[0] - p[0], a[1] - p[1]) / W; };
  if (T === 'cordaLonge' && em('18') && _tenda) { const M0 = _tenda.mao.clone(); bis(dx => { _tenda.mao = ndc(M0, dx); corda(TOPO_MASTRO(), _tenda.mao); return dx; }, medCorda, MAO_CORDA + 0.001, 0, 0.3); }   // [A5 no LIMITE] a ponta da corda a 3,1% da mão (limite 3%)
  if (T === 'cordaMuito' && em('18') && _tenda && _tenda.mao) { _tenda.mao = ndc(_tenda.mao, 0.12); corda(TOPO_MASTRO(), _tenda.mao); }   // [A5] a ponta da corda bem longe da mão (~6% da largura)
  if ((T === 'andaNoLugar' || T === 'andaNoLugarLimite') && em('22')) { const v = T === 'andaNoLugar' ? 0 : ANDA_MIN - 0.01, P = fim22(57.86).p; mv('abrao', P[0] + v * (t - 57.86), P[1]); }   // [A6 no LIMITE] 0,39 m/s com o passo (limite 0,4)
  if (T === 'peleIgual' && em('13')) _peles = { cn1: ELENCO.cn2.pele, cn3: ELENCO.cn2.pele };   // [A7] os três cananeus com a MESMA pele
  if (T === 'peleIgualLimite' && em('13')) { const l2 = lumaHex(ELENCO.cn2.pele); _peles = { cn1: new THREE.Color(ELENCO.cn2.pele).multiplyScalar((l2 - (PELE_DIF - 0.1)) / l2) }; }   // [A7 no LIMITE] a pele de cn1 só 11,9 mais escura que a de cn2 (limite 12)
  if ((T === 'luzNaoChega' || T === 'luzNaoChegaLimite') && em('15') && _luzChao && t > 40.4) { const P = cards.abrao.m.position, d = T === 'luzNaoChega' ? 1.5 : LUZ_PES + 0.01; _luzChao.P = V3(P.x - d, 0.06, P.z); }   // [A8 no LIMITE] a frente da luz a 0,31 m dos pés (limite 0,3)
