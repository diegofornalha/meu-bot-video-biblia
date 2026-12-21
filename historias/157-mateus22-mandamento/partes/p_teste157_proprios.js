// ═════════ [157] os casos das regras que valem aqui com os planos da 157: VC/OL/PZ/SF de 150 (REMAPEADOS) e as regras próprias CH/JT/AP/LF/PE (auditoria157), cada uma
//   com o caso que PRECISA falhar e o caso no LIMITE EXATO (bissecção na PRÓPRIA medida da regra: regra 140)
//   (retirados por falta de cena: PL a pele do que zomba, TU o "você", ZB a zombaria, AC o acolhido, MD o "muda" — não há ladrões, zombaria nem contraluz nesta
//   história; as regras ficam na AUDIT)
function testeQuebra157(T, t, em) {
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  // VC "vira o rosto" (Jesus no 11, para a ESQUERDA: dir −1): não vira; no LIMITE (look·dir 0,299 < 0,3); já começa virado e no LIMITE (look·dir 0,001 > 0)
  if (em('11') && _vira150 && _pose.jesus) { const P = _pose.jesus, M = _vira150;
    if (T === 'viraNao' && t >= M.b) P.look = 0.1;
    if (T === 'viraLimite' && t >= M.b) P.look = -0.299;
    if (T === 'viraJa' && t <= M.a) P.look = -0.6;
    if (T === 'viraJaLimite' && t <= M.a) P.look = -0.001; }
  // OL "acaba de ver" (o ancião da galera no 02, para a DIREITA): não olha; no LIMITE (0,299); já começa olhando, no LIMITE (0,001)
  if (em('02') && _olha150 && _pose.povo1) { const P = _pose.povo1, M = _olha150;
    if (T === 'olhaNao' && t >= M.b) P.look = -0.1;
    if (T === 'olhaLimite' && t >= M.b) P.look = 0.299;
    if (T === 'olhaJaLimite' && t <= M.a) P.look = 0.001; }
  // PZ a luz de "amar a Deus" só como luz (no 14, a galera dentro dela): uma peça REDONDA acesa no céu; a luz no corpo do ancião; a coluna com uma peça a menos; a coluna
  //   que não encosta no chão (+0,6 m) e no LIMITE (base a 0,1001); a que nasce DENTRO do quadro (topo 0,85) e no LIMITE (0,999); o ancião fora da parte cheia (e 0,8) e no
  //   LIMITE (0,6001); a poça fraca (× 0,2) e no LIMITE (a menor das medidas logo abaixo de 40); sem a poça
  if (em('14') && _paraiso) {
    if (T === 'paraisoDisco') glowT('q', POCA157.c[0], 3.2, -1.2, 0.9, 0.5);
    if (T === 'paraisoCorpo') luzAtras('povo1', 0.47);
    const col = POOLS.p.filter(g => g.visible && g.userData.paraiso), mexe = dy => col.forEach(g => { g.position.y += dy; g.updateMatrixWorld(true); });
    const base = () => Math.min(...col.map(g => g.localToWorld(V3(0, -0.5, 0)).y)), topo = () => Math.max(...col.map(g => { const P = g.localToWorld(V3(0, 0.5, 0)); return proj(P.x, P.y, P.z)[1]; }));
    if (col.length && T === 'paraisoFalta') col[col.length - 1].visible = false;
    if (col.length && T === 'paraisoAlta') mexe(0.6);
    if (col.length && T === 'paraisoAltaLimite') mexe(0.1001 - base());
    if (col.length && (T === 'paraisoDentro' || T === 'paraisoDentroLimite')) { const alvo = T === 'paraisoDentro' ? 0.85 : 0.999; let lo = -8, hi = 0; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; mexe(md); const v = topo(); mexe(-md); if (v < alvo) lo = md; else hi = md; } mexe(hi); if (topo() > alvo) mexe(lo - hi); }
    const naE = e => { const rx = 0.75 * POCA_H.scale.x, rz = 0.75 * POCA_H.scale.y, a = Math.PI / 2 + 0.25; poe('povo1', POCA_H.position.x + rx * e * Math.cos(a), POCA_H.position.z + rz * e * Math.sin(a)); };
    if (T === 'paraisoFora') naE(0.8);
    if (T === 'paraisoForaLimite') naE(0.6001);
    const o0 = POCA_H.material.opacity;
    if (T === 'paraisoFraca') POCA_H.material.opacity = o0 * 0.2;
    if (T === 'paraisoFracaLimite') { const mn = () => Math.min(...GALERA157.map(k => pocaNaFrente(k) ?? 999)); let lo = 0, hi = 1;
      for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; POCA_H.material.opacity = o0 * md; if (mn() < POCA_CONTRASTE) lo = md; else hi = md; } POCA_H.material.opacity = o0 * lo; }
    if (T === 'paraisoSemPoca') POCA_H.visible = false; }
  // SF sofrimento à vista: Jesus chorando no 03; no LIMITE: o mais brando da lista ('abatido')
  if (T === 'sofre' && em('03') && _pose.jesus) _pose.jesus.e = 'chora';
  if (T === 'sofreLimite' && em('03') && _pose.jesus) _pose.jesus.e = 'abatido';
  // CH "chega" (06): o doutor termina onde começou (0%); no LIMITE: posto no fim da ação de modo que a travessia NA TELA fique em 33,32% (< 1/3), bissecção na própria medida
  if (em('06') && _chega157 && t >= _chega157.b && _pose.doutor) { const z = _ch157[_cena], P0 = DOU07q[0], P1 = DOU07q[1], m = cards.doutor.m;
    if (T === 'chegaParado') poe('doutor', ...P0);
    if (T === 'chegaLimite' && z && z.ini !== null) { const g = k => { poe('doutor', lerp(P0[0], P1[0], k), lerp(P0[1], P1[1], k)); return (z.ini - SPx(m.position)[0]) / W; };
      const [lo] = bis(g, CH_MIN - 0.0001, 0, 1); g(lo); } }
  // JT "se juntam" (04): o sacerdote e o ancião ficam onde estavam; no LIMITE: o sacerdote chega só 3,99% mais perto (< 4%), bissecção na própria medida
  if (em('04') && _junta157 && t >= _junta157.b && _pose.sac) { const z = _jt157[_cena];
    if (T === 'juntaParado') { poe('sac', ...FAR0q.sac); poe('sabio', ...FAR0q.sabio); }
    if (T === 'juntaLimite' && z && z.sac !== undefined) { const xa = SPx(cards.doutor.m.position)[0], g = k => { poe('sac', lerp(FAR0q.sac[0], FAR1q.sac[0], k), lerp(FAR0q.sac[1], FAR1q.sac[1], k)); return z.sac - Math.abs(SPx(cards.sac.m.position)[0] - xa) / W; };
      const [lo] = bis(g, JT_MIN - 0.0001, 0, 1); g(lo); } }
  // AP "mandam" (04, o 05 da r2): o sacerdote com o braço caído (a mão longe da linha ombro → Jesus); no LIMITE: o punho deslizado (u, mesma v da pose aprovada) até o desvio ficar em
  //   30,01° (> 30), bissecção na própria medida
  // [r3] o "mandam" está no 04 (o 05 da r2 fundido nele)
  if (em('04') && _aponta157 && t >= _aponta157.desde && _pose.sac) { const P = _pose.sac, A = _aponta157;
    const desvio = arms => { const b = bracoPos(arms, A.sd), S = SPx(poseCartao('sac', ...b.sh)), M = SPx(poseCartao('sac', ...b.mao)), Tt = SPx(V3(A.alvo[0], 1.45, A.alvo[1]));
      return Math.abs(((Math.atan2(M[1] - S[1], M[0] - S[0]) - Math.atan2(Tt[1] - S[1], Tt[0] - S[0])) * 180 / Math.PI + 540) % 360 - 180); };
    if (T === 'apontaBaixo') Object.assign(P.arms, { armL: SOLTO_O.armL, bendL: SOLTO_O.bendL });
    if (T === 'apontaLimite') { const f = v => desvio({ ...P.arms, ...ikBaixo(-1, 55, v) }); const [, hi] = bis(f, AP_DESVIO + 0.01, 505, 640); Object.assign(P.arms, ikBaixo(-1, 55, hi)); } }
  // LF a luz FICA (12): sem a poça; a poça deslocada 1,01 cm (o LIMITE: > 1 cm); a coluna com uma peça a menos (o limite da contagem é inteiro: 11 de 12)
  if (em('12') && t >= LUZ10q[1]) { const col = POOLS.p.filter(g => g.visible && g.userData.luzDe === 'deus');
    if (T === 'luzFicaSem') POCA_H.visible = false;
    if (T === 'luzFicaLimite') POCA_H.position.x += 0.0101;
    if (T === 'luzFicaColuna' && col.length) col[0].visible = false; }
  // PE pele: os que testam todos mais escuros (× 0,6 linear); no LIMITE: o fator achado por bissecção até a diferença das médias ficar logo abaixo de 0 (o hex de 8 bits); o sad1 o mais moreno do
  //   elenco (× 0,6) e no LIMITE (o sad1 0,01 abaixo do fiel, o mais moreno da galera)
  if (em('03') && /^pele(Testam|Moreno)/.test(T)) { const base = window._pe157 || (window._pe157 = Object.fromEntries(PE_TODOS.map(k => [k, ELENCO[k].pele])));
    const poeF = (ks, f) => ks.forEach(k => ELENCO[k].pele = '#' + new THREE.Color(base[k]).multiplyScalar(f).getHexString());
    const med = ks => ks.reduce((a, k) => a + lumHex(ELENCO[k].pele), 0) / ks.length;
    if (T === 'peleTestam') poeF(PE_TESTAM, 0.6);
    if (T === 'peleTestamLimite') { let lo = 0.5, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeF(PE_TESTAM, md); if (med(PE_TESTAM) - med(PE_GALERA) < 0) lo = md; else hi = md; } poeF(PE_TESTAM, lo); }   // (o hex de 8 bits: o valor mais perto de zero que ainda fica abaixo dele)
    if (T === 'peleMoreno') poeF(['sad1'], 0.6);
    if (T === 'peleMorenoLimite') { const alvo = lumHex(ELENCO.fiel.pele) - 0.01; let lo = 0.3, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeF(['sad1'], md); if (lumHex(ELENCO.sad1.pele) < alvo) lo = md; else hi = md; } poeF(['sad1'], lo); } }
  // TL troca de lugar no corte 04 → 06 (r3; era 05 → 06; a câmera quase igual: Δ 14°): o doutor TROCADO com o sacerdote no fim do 04 (o doutor à esquerda da tela, como a falha do r1: ele pula
  //   para a direita no 06); no LIMITE: no 1º quadro do 06 o doutor deslizado para a esquerda até o x dele na tela ficar EXATAMENTE 15% da largura longe do x do fim do 05
  //   (bissecção na PRÓPRIA medida da regra, o lado ≥ 15%: precisa falhar); e o de 14,99% (trocaLugarDentro) que NÃO pode acusar
  // [r3] o 05 da r2 foi fundido no 04: o corte é 04 → 06 (13,70; a mesma câmera de antes dos dois lados: Δ 14°). A troca vale no fim do 04 (≥ 13,0)
  const TL_TROCA = ['trocaLugar', 'trocaLugarAngulo', 'trocaLugarAnguloLimite', 'trocaLugarTamanho'];
  if (TL_TROCA.includes(T) && em('04') && t >= 13.0 && _pose.sac && _pose.doutor) { poe('doutor', ...FAR1q.sac); poe('sac', ...FAR1q.doutor); }
  // [r3 · regra 140] os PORTÕES que isentam a TL no limite exato, com a troca do r1 (o doutor pula ~57% da largura): no 1º quadro do 06 a câmera dele girada em volta
  //   do alvo até o Δ de ângulo ficar em 14,99° (trocaLugarAngulo) e no MAIOR valor abaixo de 15° (trocaLugarAnguloLimite: o log mostra 15.00°), ou afastada até o
  //   Δ de tamanho do doutor ficar no MAIOR valor abaixo de 1/3 (trocaLugarTamanho: 33.33%) — bissecção na PRÓPRIA medida da TL (snapJC). Os três PRECISAM falhar.
  if (TL_TROCA.slice(1).includes(T) && em('06') && _snapA157 && _snapA157.cena.startsWith('04') && _snapA157.ks.doutor) {
    const A = _snapA157, al = CAM06q.al, dAng = () => Math.abs(((snapJC().cy - A.cy + 540) % 360) - 180), dAlt = () => { const a = A.ks.doutor, b = snapJC().ks.doutor; return Math.abs(b.alt - a.alt) / Math.max(1e-6, Math.max(a.alt, b.alt)); };
    if (T === 'trocaLugarTamanho') { const g = d => { camAt(pos(al, 0, d, -0.05), al, 36, false); return dAlt(); }; const [lo] = bis(g, TL_ESC, CAM06q.d, 30); g(lo); }
    else { const y0 = -A.cy, g = d => { camAt(pos(al, y0 - d, CAM06q.d, -0.05), al, 36, false); return dAng(); }; const [lo] = bis(g, T === 'trocaLugarAngulo' ? 14.99 : TL_ANG, 0, 30); g(lo); } }
  if ((T === 'trocaLugarLimite' || T === 'trocaLugarDentro') && em('06') && _snapA157 && _snapA157.cena.startsWith('04') && _snapA157.ks.doutor && _pose.doutor) {
    const A = _snapA157.ks.doutor, x0 = cards.doutor.m.position.clone(), f = d => { poe('doutor', x0.x - d, x0.z); const M = poseCartao('doutor', 300, 560), q = proj(M.x, M.y, M.z); return tlDx157(A, { x: q[0] }); };
    const [lo, hi] = bis(f, T === 'trocaLugarLimite' ? TL_MAX : TL_MAX - 0.0001, 0, 2.5); f(T === 'trocaLugarLimite' ? hi : lo); }
}
