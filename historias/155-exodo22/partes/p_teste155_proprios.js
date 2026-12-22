const JC_DD = JC_DD3;   // [155] o deslize de lado do jumpCutAngulo (o deslocamento na tela entre 10% e 15% com a câmera do 13)
// ═════════ [155] os casos das regras próprias (auditoria155), cada uma com o caso no LIMITE EXATO (bissecção na PRÓPRIA medida da regra) ═════════
function testeQuebra155(T, t, em) {
  const mv = (k, x, z) => { const m = cards[k].m; m.position.x = x; if (z !== undefined) m.position.z = z; m.updateMatrixWorld(true); };
  // a nuvem levada NA TELA para o x alvo (o mesmo plano z dela, a mesma altura na tela)
  const nuvemX = xa => { const C = cam.position, z0 = TEMP.position.z, q = proj(TEMP.position.x, TEMP.position.y, TEMP.position.z), d = V3(xa, q[1], 0.5).unproject(cam).sub(C), k = (z0 - C.z) / d.z; TEMP.position.copy(C.clone().addScaledVector(d, k)); TEMP.updateMatrixWorld(true); };
  // LD povo1 À FRENTE de Moisés; no LIMITE: 4,99% da largura atrás dele (bissecção no x do mundo, medida na tela)
  if (em('01') && _lidera155) { const xm = SPx(cards.moises.m.position)[0];
    if (T === 'lideraFrente') mv('povo1', cards.moises.m.position.x + 0.4);
    if (T === 'lideraLimite') { const g = x => { mv('povo1', x); return (xm - SPx(cards.povo1.m.position)[0]) / W; };
      let lo = cards.moises.m.position.x - 2, hi = cards.moises.m.position.x; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (g(md) > 0.0499) lo = md; else hi = md; } g(hi); } }
  // AC a palma do jovem sem a concha no fim; no LIMITE: o estrangeiro que anda só 9,99% da largura
  if (em('04') && _acolhe155 && _acolhe155.kp >= 0.85) {
    if (T === 'acolheSemPalma' && _pose.jovem) _pose.jovem.concha = null;
    if (T === 'acolheLimite' && _ac155[_cena] && _ac155[_cena].x0 !== undefined) { const x0 = _ac155[_cena].x0, g = x => { mv('estr', x); return Math.abs(SPx(cards.estr.m.position)[0] - x0) / W; };
      let lo = E4[0][0], hi = E4[1][0]; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (g(md) < 0.0999) lo = md; else hi = md; } g(lo); } }
  // CL o rosto no LIMITE (ergue 0,2499 < 0,25) e sem as mãos postas no fim; e o rosto JÁ erguido no começo
  if (em('10') && _clama155 && _pose.viuva) { const Pv = _pose.viuva;
    if (T === 'clamaErgueLimite' && _clama155.k >= 0.999) Pv.ergue = 0.2499;
    if (T === 'clamaSemOra' && _clama155.k >= 0.999) Pv.ora = false;
    if (T === 'clamaJaErguido' && _clama155.k <= 1e-6) Pv.ergue = 0.3; }
  // LZ a coluna que não encosta no chão (subida 0,6 m) e no LIMITE (base a 0,1001 m); a que nasce DENTRO do quadro (topo em 0,85) e no LIMITE (topo em 0,999); uma peça NA
  //   FRENTE de Moisés; sem a poça; Moisés FORA da poça (e = 1,4) e no LIMITE (e = 1,0001); outro cartão DENTRO da poça
  if (em('03') && _luz155 && _luz155.chegou) { const ms = _luz155.ms, mexe = dy => ms.forEach(g => { g.position.y += dy; g.updateMatrixWorld(true); });
    const base = () => Math.min(...ms.map(g => g.localToWorld(V3(0, -0.5, 0)).y)), topo = () => Math.max(...ms.map(g => { const P = g.localToWorld(V3(0, 0.5, 0)); return proj(P.x, P.y, P.z)[1]; }));
    if (T === 'colunaAlta') mexe(0.6);
    if (T === 'colunaAltaLimite') mexe(0.1001 - base());
    if (T === 'colunaDentro' || T === 'colunaDentroLimite') { const alvo = T === 'colunaDentro' ? 0.85 : 0.999; let lo = -12, hi = 0; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; mexe(md); const v = topo(); mexe(-md); if (v < alvo) lo = md; else hi = md; } mexe(lo); }
    if (T === 'colunaFrente') { const g = ms[0], M = cards.moises.m.position; g.position.set(M.x, 1.0, M.z + 0.4); g.updateMatrixWorld(true); }
    if (T === 'colunaSemPoca') POCA_H.visible = false;
    if (T === 'luzForaPoca' || T === 'luzForaPocaLimite') { const e = T === 'luzForaPoca' ? 1.4 : 1.0001, rx = 0.75 * POCA_H.scale.x; mv('moises', POCA_H.position.x - rx * e, POCA_H.position.z); }
    if (T === 'luzOutro') P_teste('povo1', POCA_H.position.x + 0.3, POCA_H.position.z); }
  // IR sem a nuvem; a nuvem longe do rico (0,9 na tela) e no LIMITE (0,5001); a viúva no quadro da nuvem — [rev 1] no 15 (no 13 novo, do alto, a nuvem não aparece)
  //   [rev 1 · IR3] a nuvem ESCONDIDA (encolhida a nada: o centro dela segue no quadro, nenhum pixel na tela)
  if (em('15') && _ira155) {
    if (T === 'iraEscondida') { TEMP.scale.setScalar(1e-5); TEMP.updateMatrixWorld(true); }
    if (T === 'iraSemNuvem') TEMP.visible = false;
    if (T === 'iraLonge' || T === 'iraLimite') nuvemX(proj(...cards.rico.m.position.toArray())[0] + (T === 'iraLonge' ? 0.9 : 0.5001));
    if (T === 'iraOutro') P_teste('viuva', RI[0] + 0.9, RI[1]); }
  // OL sem a nuvem; a nuvem no LIMITE (x = o menor x deles − 0,1 + 0,0001)
  if (em('16') && _outroLado155) {
    if (T === 'outroSemNuvem') TEMP.visible = false;
    if (T === 'outroLimite') nuvemX(Math.min(..._outroLado155.ks.map(k => proj(...cards[k].m.position.toArray())[0])) - 0.1 + 0.0001); }
  // DV o manto ainda com o jovem no fim; no LIMITE: só no 1º quadro a partir de DV155_LIM; e (o que NÃO pode acusar) com o jovem só ANTES do limite; fora do pôr do sol
  if (em('21') && _devolve155) {
    if (T === 'devolveTarde' && t >= 50.3) _devolve155.dono = 'jovem';
    if (T === 'devolveLimite' && t >= DV155_LIM && t < DV155_LIM + 1 / 30) _devolve155.dono = 'jovem';
    if (T === 'devolveAntes' && t < DV155_LIM) _devolve155.dono = 'jovem';
    if (T === 'devolveSemSol') _sol = null; }
  // CT não deita (LIMITE: tronco −1,3999); o manto não sobe (LIMITE: cob 0,9899); acordado depois de "dormir"; já deitado no começo (LIMITE: −0,0501)
  if (em('22') && _catre155) { const C = _catre155;
    if (T === 'catreSentado' && t >= DEITA22[1] + 0.05) C.th = -1.3999;
    if (T === 'catreDescoberto' && t >= COBRE22[1] + 0.05) C.cob = 0.9899;
    if (T === 'catreAcordado' && t >= DORME22 + 0.1) C.e = 'serenoN';
    if (T === 'catreJaDeitado' && t < DEITA22[0]) C.th = -0.0501; }
  // MT o manto pequeno (× 0,4) e no LIMITE (5,99% da altura: bissecção na escala, na própria medida)
  if ((em('20') || em('21')) && visivel(MANTO_D.m)) {
    if (T === 'mantoPequeno') { MANTO_D.m.scale.setScalar(0.4); MANTO_D.m.updateMatrixWorld(true); }
    if (T === 'mantoLimite') { const h = s => { MANTO_D.m.scale.setScalar(s); MANTO_D.m.updateMatrixWorld(true); const c = caixaTela([MANTO_D.m]); return (c.y1 - c.y0) / 2; };
      let lo = 0.1, hi = 1; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (h(md) < 0.0599) lo = md; else hi = md; } h(lo); } }
  // P6 a pele do rico bem mais escura (× 0,45 linear) e no LIMITE (a 30,05 abaixo da média dos outros)
  if ((T === 'peleRico' || T === 'peleRicoLimite') && em('09')) { const c0 = window._peleR || (window._peleR = ELENCO.rico.pele), base = new THREE.Color(c0), med = P6_OUT155.map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / P6_OUT155.length;
    const poe = s => { ELENCO.rico.pele = '#' + base.clone().multiplyScalar(s).getHexString(); return lumHex(ELENCO.rico.pele) - med; };
    if (T === 'peleRico') poe(0.45); else { let lo = 0.3, hi = 1; for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; if (poe(md) < -30.05) lo = md; else hi = md; } poe(lo); } }
  // CZ braços cruzados com sorriso; e cruzados em quem não fecha a cara (a viúva)
  if (T === 'cruzaSorri' && em('09') && _pose.rico) _pose.rico.e = 'serenoSorri';
  if (T === 'cruzaOutro' && em('09') && _pose.viuva) { _pose.viuva.cruza = true; _cruz155.push('viuva'); }
  // ═════════ [155 rev 1] os casos do bloqueante 1 e do NB2 (cada regra: o caso que FALHA e o LIMITE EXATO por bissecção na PRÓPRIA medida) ═════════
  // IR2 a nuvem pequena (× 0,5) e no LIMITE (14,99% do quadro); cortada (levada para x 0,6 na tela) e no LIMITE (a caixa 0,0001 da largura FORA); sem a nuvem só no 1º quadro
  //   a partir de "ira" (iraTardeLimite); e o que NÃO pode acusar: sem a nuvem só ANTES de "ira" (iraAntes)
  if (em('12') && _ira155 && _ira155.area && TEMP.visible) { const S0 = TEMP.scale.clone(), esc = f => { TEMP.scale.copy(S0).multiplyScalar(f); TEMP.updateMatrixWorld(true); };
    if (t >= IR155_T - 1e-6) {
      if (T === 'iraPequena') esc(0.5);
      if (T === 'iraAreaLimite') { let lo = 0.2, hi = 1; for (let i = 0; i < 22; i++) { const md = (lo + hi) / 2; esc(md); if (areaPx155(TEMP) < 0.1499) lo = md; else hi = md; } esc(lo); }
      if (T === 'iraCortada') nuvemX(0.6);
      if (T === 'iraCortadaLimite') { const x0 = proj(TEMP.position.x, TEMP.position.y, TEMP.position.z)[0]; let lo = x0, hi = x0 + 1.5; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; nuvemX(md); if (objBorda128(TEMP) > -0.0001) lo = md; else hi = md; } nuvemX(hi); }
      if (T === 'iraTardeLimite' && t < IR155_T + 1 / 30 - 1e-6) TEMP.visible = false; }
    else if (T === 'iraAntes') TEMP.visible = false; }
  // CS a casa pequena (× 0,45 em volta da base) e no LIMITE (14,99%); no 15 a casa cortada (1,6 m para a direita) e no LIMITE (a 4,99% da borda); a casa no quadro da viúva (16)
  if (_casa155 && (em('12') || em('13') || em('15'))) { const Zc = RHZ - RH_D / 2, esc = s => { CASA_RI.scale.setScalar(s); CASA_RI.position.set(RHX * (1 - s), 0, Zc * (1 - s)); CASA_RI.updateMatrixWorld(true); };
    if (T === 'casaPequena') esc(0.45);
    if (T === 'casaAreaLimite') { let lo = 0.2, hi = 1; for (let i = 0; i < 22; i++) { const md = (lo + hi) / 2; esc(md); if (areaPx155(CASA_RI) < 0.1499) lo = md; else hi = md; } esc(lo); }
    if (em('15') && _casa155.inteira) { const mx = dx => { CASA_RI.position.set(dx, 0, 0); CASA_RI.updateMatrixWorld(true); };
      if (T === 'casaCortada') mx(1.6);
      if (T === 'casaBordaLimite') { let lo = 0, hi = 3; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; mx(md); const b = objBorda128(CASA_RI); if (b !== null && b > 0.0499) lo = md; else hi = md; } mx(hi); } } }
  if (T === 'casaNaRua' && em('16')) { CASA_RI.position.set(VI[0] - RHX, 0, -0.3); CASA_RI.updateMatrixWorld(true); }
  // AV o toldo que NÃO vira (fica no ângulo do começo) e no LIMITE (o giro que deixa a ponta a 14,99% da altura: bissecção no ângulo, na própria medida)
  if (em('15') && _avesso155 && t >= _avesso155.t1 - 1e-6) { const a1 = TOLDO_RI.rotation.x, poe = a => { TOLDO_RI.rotation.x = a; TOLDO_RI.updateMatrixWorld(true); };
    if (T === 'avessoParado') poe(_avesso155.a0);
    if (T === 'avessoLimite') { let lo = _avesso155.a0, hi = a1; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; poe(md); if (avessoMov155() < 0.1499) lo = md; else hi = md; } poe(lo); } }
  // CH a chuva quase invisível (opacidade 0,1) e no LIMITE (+39,9: bissecção na opacidade, na própria medida); a chuva sobre a cabeça do rico e no LIMITE (um pingo a 0,9999
  //   do raio da cabeça, na tela)
  if ((em('13') || em('15')) && _chuva155 && visivel(CHUVA155)) { const c0 = new THREE.Color('#3e5a96'), cp = new THREE.Color(COR_CASA_RI), cor = f => GOTAS155.forEach(m => m.material.color.copy(c0).lerp(cp, f));
    const op = f => GOTAS155.forEach(m => { m.material.transparent = f < 1; m.material.opacity = f; m.children.forEach(c => { c.visible = f >= 1; }); });   // a chuva QUASE INVISÍVEL (a queixa da rodada 1)
    if (T === 'chuvaFraca') op(0.1);
    if (T === 'chuvaFracaLimite') { let lo = 0, hi = 1; for (let i = 0; i < 22; i++) { const md = (lo + hi) / 2; op(md); const c = chuvaContraste155(); if (c.med < 39.9) lo = md; else hi = md; } op(lo); }
    if (T === 'chuvaCabeca' || T === 'chuvaCabecaLimite') { const F = rostoCartao('rico'), qf = SPx(F), r = Math.abs(SPx(F.clone().add(V3(0, 0.32, 0)))[1] - qf[1]), m = GOTAS155[0], Rt = camR();
      m.rotation.z = 0; m.visible = true; m.scale.set(1, 1, 1); const at = off => { m.position.copy(F).addScaledVector(Rt, off); m.position.z -= 0.0; m.updateMatrixWorld(true); return Math.hypot(SPx(m.getWorldPosition(V3(0, 0, 0)))[0] - qf[0], SPx(m.getWorldPosition(V3(0, 0, 0)))[1] - qf[1]); };
      if (T === 'chuvaCabeca') at(0); else { let lo = 0, hi = 2; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (at(md) < 0.9999 * r) lo = md; else hi = md; } at(lo); } } }
  // PX a poça do 11 fraca (opacidade × 0,2) e no LIMITE (+39,9 na frente dos pés: bissecção na opacidade, na própria medida)
  if (em('11') && _luz155 && _luz155.chegou && POCA_H.visible) { const o0 = POCA_H.material.opacity, poe = f => { POCA_H.material.opacity = o0 * f; };
    if (T === 'pocaFraca') poe(0.2);
    if (T === 'pocaFracaLimite') { let lo = 0, hi = 1; for (let i = 0; i < 22; i++) { const md = (lo + hi) / 2; poe(md); const c = Object.values(pocaPx155(_luz155.ks)).filter(x => x !== null); if (Math.min(...c) < 39.9) lo = md; else hi = md; } poe(lo); } }
}
