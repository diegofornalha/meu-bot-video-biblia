// ═════════ [160] os casos das regras próprias (auditoria160), cada uma com o caso que PRECISA falhar e o caso no LIMITE EXATO (bissecção na PRÓPRIA medida da regra) ═════════
function testeQuebra160(T, t, em) {
  const bis = (f, alvo, lo, hi, n = 50) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  // FP: o fariseu 2 bem mais escuro (× 0,45 linear) e no LIMITE (a −30,05 da média dos outros); o GRUPO todo mais escuro (× 0,8) e no LIMITE (a média do grupo a −10,05)
  if (em('03') && ['peleFar', 'peleFarLimite', 'grupoFar', 'grupoFarLimite'].includes(T)) { const base = window._peleF || (window._peleF = Object.fromEntries(FP_KS.map(k => [k, ELENCO[k].pele])));
    const Lh = k => lumHex(ELENCO[k].pele), poeF = (ks, f) => ks.forEach(k => ELENCO[k].pele = '#' + new THREE.Color(base[k]).multiplyScalar(f).getHexString());
    const medO = () => FP_OUT.map(Lh).reduce((a, b) => a + b, 0) / FP_OUT.length, medG = () => FP_KS.map(Lh).reduce((a, b) => a + b, 0) / FP_KS.length;
    if (T === 'peleFar') poeF(['far2'], 0.45);
    if (T === 'peleFarLimite') { const [lo] = bis(f => { poeF(['far2'], f); return Lh('far2') - medO(); }, -30.05, 0.2, 1); poeF(['far2'], lo); }
    if (T === 'grupoFar') poeF(FP_KS, 0.8);
    if (T === 'grupoFarLimite') { const [lo] = bis(f => { poeF(FP_KS, f); return medG() - medO(); }, -10.05, 0.4, 1); poeF(FP_KS, lo); } }
  // VE "vem pro meio" (06: a palma direita de Jesus para o homem, à direita): a palma recolhida para dentro do ombro; no LIMITE (o punho a 29,99 além do ombro, bissecção no
  //   próprio bracoPos); sem a concha; e o homem posto do OUTRO lado (2 m para a esquerda, na direção lateral da câmera)
  if (em('06') && _ver160 && _pose.jesus) { const P = _pose.jesus;
    if (T === 'verDentro') Object.assign(P.arms, ikBaixo(1, 380, 560));
    if (T === 'verLimite') { const fora = u => bracoPos({ ...P.arms, ...ikBaixo(1, u, 560) }, 1).mao[0] - OMBRO[1]; const [lo] = bis(fora, OI_FORA - 0.01, 386, 500); Object.assign(P.arms, ikBaixo(1, lo, 560)); }
    if (T === 'verSemConcha') P.concha = false;
    if (T === 'verLado') { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), J = cards.jesus.m.position; _ver160.P = [J.x - 2 * Rt.x, J.z - 2 * Rt.z]; } }
  // MS a mão seca: aberta (maoSeca 0) e no LIMITE (0,999) no 02; com a palma em concha no 02; e de VOLTA no 23 (depois da cura)
  if (em('02') && _pose.seco) { if (T === 'secaAberta') _pose.seco.maoSeca = 0; if (T === 'secaLimite') _pose.seco.maoSeca = 0.999; if (T === 'secaPalma') _pose.seco.concha = 'e'; }
  if (em('23') && _pose.seco && T === 'secaVolta') _pose.seco.maoSeca = 1;
  // ES "estende" (18): a mão que não chega estendida (u 100) e no LIMITE (o punho a 199,99 além do ombro); já começa estendida (a pose final no começo) e no LIMITE (60,01)
  if (em('18') && _mao160 && _pose.seco) { const P = _pose.seco, M = _mao160, foraDe = (u, v) => OMBRO[-1] - bracoPos({ ...P.arms, ...ikBaixo(-1, u, v) }, -1).mao[0];
    if (t >= M.estende[1] && t < M.ate) {
      if (T === 'estendeCurto') Object.assign(P.arms, ikBaixo(-1, 100, 525));
      if (T === 'estendeLimite') { const [, hi] = bis(u => -foraDe(u, 525), -(ES_FORA - 0.01), -30, 214); Object.assign(P.arms, ikBaixo(-1, hi, 525)); } }
    if (t <= M.estende[0]) {
      if (T === 'estendeJa') Object.assign(P.arms, { armL: QEST_E.armL, bendL: QEST_E.bendL });
      if (T === 'estendeJaLimite') { const [lo] = bis(u => -foraDe(u, 600), -(ES_INI + 0.01), 60, 214); Object.assign(P.arms, ikBaixo(-1, lo, 600)); } } }
  // LM a luz: a coluna 0,6 m acima da mão e no LIMITE (a ponta a 3,01% da largura); a coluna que nasce DENTRO do quadro (2,5 m abaixo) e no LIMITE (o topo em 0,999); a mão
  //   que abre antes da luz chegar (kd 0,9) e no LIMITE (kd 0,998)
  if (em('18') && _luz160 && _mao160) { const L = _luz160, [a, b] = _mao160.luz;
    if (t >= a && t <= b) {
      const mexe = (dy, ponta = true) => { L.ms.forEach(m => { m.position.addScaledVector(L.U, dy); m.updateMatrixWorld(true); }); if (ponta) L.ponta = L.ponta.clone().addScaledVector(L.U, dy); };
      const dPx = () => { const qh = SPx(maoW('seco', -1)), qp = SPx(L.ponta); return Math.hypot(qh[0] - qp[0], qh[1] - qp[1]) / W; };
      const topo = () => Math.max(...L.ms.map(m => { const P = m.localToWorld(V3(0, 0.5, 0)); return proj(P.x, P.y, P.z)[1]; }));
      if (T === 'luzLonge') mexe(0.6);
      if (T === 'luzLongeLimite') { const [, hi] = bis(dy => { mexe(dy); const v = dPx(); mexe(-dy); return v; }, LM_PX + 0.0001, 0, 1); mexe(hi); }
      if (T === 'luzDentro') mexe(-3.6, false);
      if (T === 'luzDentroLimite') { const [lo] = bis(dy => { mexe(dy, false); const v = topo(); mexe(-dy, false); return v; }, 0.9995, -4, 0); mexe(lo, false); } }
    if (t >= _mao160.abre[0] && t < _mao160.abre[0] + 0.2) { if (T === 'abreAntes') L.kd = 0.9; if (T === 'abreAntesLimite') L.kd = 0.998; } }
  // AB a mão que não se abre inteira (conchaKe 0,5) e no LIMITE (0,998); o rosto que continua triste
  if (em('18') && _mao160 && _pose.seco && t >= _mao160.abre[1] + 0.1 && t < 48.1) { const P = _pose.seco;
    if (T === 'abreNao') P.conchaKe = 0.5; if (T === 'abreLimite') P.conchaKe = 0.998; if (T === 'abreRosto') P.e = 'sad'; }
  // DU as duas mãos: só uma em concha; e os LIMITES (a direita 20,005 mais baixa; e fora do espelho por 30,005, puxada para dentro)
  if (em('18') && _mao160 && _pose.seco && t >= _mao160.duas) { const P = _pose.seco, A0 = { ...P.arms }, [uD, vD] = bracoPos(A0, 1).mao;
    if (T === 'duasUma') P.concha = 'e';
    if (T === 'duasAlturaLimite') { const f = dv => { Object.assign(P.arms, A0, ikBaixo(1, uD, vD + dv)); return Math.abs(bracoPos(P.arms, -1).mao[1] - bracoPos(P.arms, 1).mao[1]); }; const [, hi] = bis(f, DU_ALT + 0.005, 0, 60); f(hi); }
    if (T === 'duasSimLimite') { const f = du => { Object.assign(P.arms, A0, ikBaixo(1, uD - du, vD)); const [uE] = bracoPos(P.arms, -1).mao, [u2] = bracoPos(P.arms, 1).mao; return Math.abs((uE - 300) + (u2 - 300)); }; const [, hi] = bis(f, DU_SIM + 0.005, 0, 80); f(hi); } }
  if (em('19') && _alegra160 && _pose.seco && t >= _alegra160.desde && T === 'abreRosto') _pose.seco.e = 'sad';   // [r3] AL: o rosto que continua triste no 19
  // [r3] TR a travessia do 07: o homem posto, no fim, só a 40% do caminho (< 1/3 da largura) e no LIMITE (33,33% − 0,001%: bissecção na própria medida); um fariseu fora da sala
  if (em('07') && _trav07 && _pose.seco) { const P0 = _trav07.de || S07, Mf = M160, dx = () => { const P = cards.seco.m.position; return Math.abs(proj(P.x, 1, P.z)[0] - proj(P0[0], 1, P0[1])[0]) / 2; }, ao = s => poe('seco', lerp(P0[0], Mf[0], s), lerp(P0[1], Mf[1], s));
    if (_trav07.de && t >= _trav07.fim && T === 'travPouco') ao(0.4);
    if (_trav07.de && t >= _trav07.fim && T === 'travLimite') { const [lo] = bis(s => { ao(s); return dx(); }, 1 / 3 - 0.00001, 0, 1); ao(lo); }
    if ((T === 'travSozinho' && _trav07.de) || (T === 'travSozinhoB' && !_trav07.de)) cards[_trav07.ks[_trav07.ks.length - 1]].m.visible = false; }   // [4ª retomada] 07a: Jesus fora; 07b: o último de ks (far2) fora
  // [r3] PO a porta: a câmera 3 m para a direita (o montante sai do quadro) e no LIMITE (o montante a −0,0001 da borda: bissecção no deslocamento lateral da câmera); PF o fariseu
  //   1 andando com a cabeça de frente
  if (em('21') && _sai21) { const [x, z] = _sai21.porta, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), C0 = cam.position.clone(), mv = s => { cam.position.copy(C0).addScaledVector(Rt, s); cam.updateMatrixWorld(true); return Math.min(...[0, SG_PH].map(y => Math.min(1 - Math.abs(proj(x, y, z)[0]), 1 - Math.abs(proj(x, y, z)[1])))); };
    if (T === 'portaFora') mv(3); if (T === 'portaLimite') { const [lo] = bis(s => -mv(s), 0.0001, 0, 6); mv(lo); }
    if (T === 'perfilNao' && _sai21.pf) _sai21.pf.far1 = 0; }
  if (T === 'citaIns' && _insert && t > 5.5 && t < 6.42) _ins160 = null;   // [r3] CI: o insert sem a mão dele na palavra
  // SAEM (regra 38, a PARTIDA do audit.mjs): os fariseus andando devagar demais (0,3 m/s: < 1/3 da largura na tela)
  // SA "saem" (21): os fariseus andando devagar demais (0,3 m/s) e no LIMITE (o fariseu 1 posto, no fim, a 33,33% da largura do lugar de onde saiu: bissecção na própria medida)
  if (em('21') && _sai160 && (T === 'saemPouco' || T === 'saemLimite')) { const D0 = _sai160.de, dx = k => Math.abs(proj(cards[k].m.position.x, 1, cards[k].m.position.z)[0] - proj(D0[k][0], 1, D0[k][1])[0]) / 2;
    if (T === 'saemPouco') for (const k of ['far1', 'far2']) poe(k, D0[k][0] - 0.3 * clamp(t - QSAI21[0], 0, 2), D0[k][1]);
    else if (t >= _sai160.fim - 0.05) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), ao = s => poe('far2', D0.far2[0] - Rt.x * s, D0.far2[1] - Rt.z * s), [lo] = bis(s => { ao(s); return dx('far2'); }, 1 / 3 - 0.00001, 0, 4); ao(lo); } }
  // C1 o COCHICHO (de 137, valendo no 22): o herodiano 0,5 m mais longe e no LIMITE (a razão 1,3001, bissecção na própria medida da C1)
  if (em('22') && _cochicho && (T === 'cochichoLonge' || T === 'cochichoLimite')) { const H0 = PAT160.her1, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion);
    const razao = s => { poe('her1', H0[0] - Rt.x * s, H0[1] - Rt.z * s); const qa = SPx(rostoCartao('far1')), qb = SPx(rostoCartao('her1')), raio = k => { const a = SPx(rostoCartao(k)), b = SPx(rostoCartao(k, 150, 0)); return Math.hypot(a[0] - b[0], a[1] - b[1]); };
      return Math.hypot(qa[0] - qb[0], qa[1] - qb[1]) / (raio('far1') + raio('her1')); };
    if (T === 'cochichoLonge') razao(0.5); else { const [, hi] = bis(razao, COCHICHO_MAX + 0.0001, 0, 0.5); razao(hi); } }
}
