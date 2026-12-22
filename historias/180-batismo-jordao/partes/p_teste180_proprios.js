// ═════════ [180] os casos das regras PRÓPRIAS (auditoria180): um caso grosseiro e um no LIMITE EXATO de cada ═════════
//   (o limite de medida contínua é achado por bissecção na PRÓPRIA medida da regra; o de contagem/categoria é o vizinho imediato que a regra acusa)
const APONTA_RAMO180 = -1;
function testeQuebra180(T, t, em) {
  const bis = (f, alvo, lo, hi, n = 50) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  const Rt = () => { const r = V3(1, 0, 0).applyQuaternion(cam.quaternion); r.y = 0; return r.normalize(); };
  // EL — um figurante (fiel) no 03 (só João) e, no LIMITE, entrando pela borda ESQUERDA com a borda direita do desenho 1 px dentro do quadro (a regra conta ≥ 1 px)
  if (T === 'elencoFigura' && _cena.startsWith('03')) { const R = Rt(), J = cards.joao.m.position; P_teste('fiel', J.x - R.x * 0.7, J.z - R.z * 0.7); }
  if (T === 'elencoLimite' && _cena.startsWith('03')) { const R = Rt(), J = cards.joao.m.position; P_teste('fiel', J.x - R.x * 0.7, J.z - R.z * 0.7); const X1 = cards.fiel.m.position.clone();
    const f = s => { cards.fiel.m.position.copy(X1).addScaledVector(R, s); cards.fiel.m.updateMatrixWorld(true); return caixaCartao180('fiel').x1; };   // x1 cresce com s
    const [, hi] = bis(f, -1 + 2 / W + 1e-7, -8, 0); f(hi); }
  // QA — quem mergulha com a cabeça 0,3 m mais fundo (no 05, no fundo do mergulho) e, no LIMITE, a menor descida que deixa o ponto abaixo da barba DENTRO da água
  const povo = cards.povo1, y0 = povo.m.position.y;
  const desce = s => { povo.m.position.y = y0 - s; povo.m.updateMatrixWorld(true); return -folgaQueixo180('povo1'); };
  if (T === 'queixoAgua' && em('05') && naAgua180('povo1')) desce(0.3);
  if (T === 'queixoAguaLimite' && em('05') && naAgua180('povo1')) { const [, hi] = bis(desce, 1e-9, 0, 1); desce(hi); }
  // BT — o mergulho SEM a mão de João no ombro (05 e 15); no LIMITE da condição (km = 0,05 + 1e-6, logo acima de 0,05) e, para a inclinação, PARA João / 0 / o menor erro de sinal
  if (T === 'batismoSemMao' && em('05') && _mergulho180) _ombro = null;
  if (T === 'batismoSemMaoLimite' && em('05') && _mergulho180) { _ombro = null; _mergulho180.km = 0.05 + 1e-6; }
  if (T === 'batismoSemMaoJesus' && em('15') && _mergulho180) _ombro = null;
  const lado = () => Math.sign(SPx(cards.joao.m.position)[0] - SPx(cards.povo1.m.position)[0]);
  if (T === 'batismoLean' && em('05') && _pose.povo1 && _mergulho180) _pose.povo1.lean = lado() * MERG_LEAN;
  if (T === 'batismoLeanZero' && em('05') && _pose.povo1 && _mergulho180) _pose.povo1.lean = 0;
  if (T === 'batismoLeanLimite' && em('05') && _pose.povo1 && _mergulho180) _pose.povo1.lean = lado() * 1e-6;
  // MA — o machado MEXENDO (o topo do cabo 0,2 m fora; no LIMITE MACHADO_MEXE + 1e-9) e NO AR (a lâmina 0,3 m acima do chão; no LIMITE 0,08 + 1e-9), no 08 depois da descida da câmera
  if ((T === 'machadoMexe' || T === 'machadoMexeLimite') && em('08') && visivel(MACHADO180)) { const x0 = MACHADO180.position.x, f = s => { MACHADO180.position.x = x0 + s; MACHADO180.updateMatrixWorld(true); return machadoTopo180().distanceTo(MACHADO180.userData.topo0); };
    if (T === 'machadoMexe') f(0.2); else { const [, hi] = bis(f, MACHADO_MEXE + 1e-9, 0, 1); f(hi); } }
  if ((T === 'machadoAr' || T === 'machadoArLimite') && em('08') && visivel(MACHADO180)) { const y1 = MACHADO180.position.y, tp0 = MACHADO180.userData.topo0.clone(), f = s => { MACHADO180.position.y = y1 + s; MACHADO180.updateMatrixWorld(true); MACHADO180.userData.topo0 = machadoTopo180(); return machadoBaixo180(); };   // (topo0 refeito: só o NO AR dispara)
    if (T === 'machadoAr') f(0.3); else { const [, hi] = bis(f, 0.08 + 1e-9, 0, 1); f(hi); } }
  // PF — a pele de fa1 bem escura (grosseiro) e, no LIMITE, o primeiro passo inteiro de 1 unidade RGB (escurecendo ou clareando) que passa de PELE_FAIXA da média
  const h0 = ELENCO.fa1.pele, c0 = [1, 3, 5].map(i => parseInt(h0.slice(i, i + 2), 16)), hex = (d) => '#' + c0.map(v => Math.max(0, Math.min(255, v + d)).toString(16).padStart(2, '0')).join('');
  const dPele = () => lumPele180('fa1') - PELE_REF180.reduce((a, k) => a + lumPele180(k), 0) / PELE_REF180.length;
  if (T === 'peleEscura') ELENCO.fa1.pele = '#2a1a12';
  if (T === 'peleEscuraLimite') { for (let d = 0; d >= -200; d--) { ELENCO.fa1.pele = hex(d); if (Math.abs(dPele()) > PELE_FAIXA) break; } }
  if (T === 'peleClaraLimite') { for (let d = 0; d <= 200; d++) { ELENCO.fa1.pele = hex(d); if (Math.abs(dPele()) > PELE_FAIXA) break; } }
  // RV — João com 'firme' (família raiva) no 07a e fa1 com 'choque' (na lista RAIVA, o vizinho que a regra acusa) / 'panico' no 07b
  if (T === 'raivaJoao' && em('07a') && _pose.joao) _pose.joao.e = 'firme';
  if (T === 'raivaChoque' && em('07b') && _pose.fa1) _pose.fa1.e = 'choque';
  if (T === 'raivaPanico' && em('07b') && _pose.fa1) _pose.fa1.e = 'panico';
  // PO — a pomba 1 m mais baixa (na cabeça) e, no LIMITE, a menor descida com a folga abaixo de POMBA_FOLGA; a pomba 2 m para o lado (fora da luz) e no LIMITE logo além da meia-largura;
  //      e a pomba que NÃO desceu (y0 = onde está) e, no LIMITE, a descida 1e-6 da altura abaixo de POMBA_DESCE
  if (_cena.startsWith('17') && POMBA180.visible && _feixe) { const P1 = POMBA180.position.clone(), R = Rt();
    const baixa = s => { POMBA180.position.copy(P1); POMBA180.position.y -= s; POMBA180.updateMatrixWorld(true); return -(SPx(topoCartao('jesus'))[1] - pombaBaixo180()[1]) / H; };
    if (T === 'pombaCabeca') baixa(1.0);
    if (T === 'pombaCabecaLimite') { const [, hi] = bis(baixa, -POMBA_FOLGA + 1e-9, 0, 2); baixa(hi); }
    const lado2 = s => { POMBA180.position.copy(P1).addScaledVector(R, s); POMBA180.updateMatrixWorld(true); return Math.abs(SPx(POMBA180.position)[0] - SPx(_feixe.P)[0]); };
    const half = Math.abs(SPx(poseCartao('jesus', 430, 700))[0] - SPx(poseCartao('jesus', 300, 700))[0]);
    if (T === 'pombaFora') lado2(2.0);
    if (T === 'pombaForaLimite') { const [, hi] = bis(lado2, half + 1e-6, 0, 3); lado2(hi); }
    if (T === 'pombaNaoDesce' && _pomba180 && _pomba180.y0 !== undefined) _pomba180.y0 = SPx(POMBA180.position)[1];
    if (T === 'pombaNaoDesceLimite' && _pomba180 && _pomba180.y0 !== undefined) _pomba180.y0 = SPx(POMBA180.position)[1] - (POMBA_DESCE - 1e-6) * H; }
  // AN — [v185 rev 1] a AURÉOLA NO QUADRO: no 18, um brilho quente REDONDO atrás da cabeça de Jesus (o ponto mais claro da luz em volta da cabeça, como a coroa de areia +
  //      coluna da rodada 1) e, no LIMITE, a força dele achada por bissecção na PRÓPRIA medida (a menor que deixa o anel acima da coluna)
  if (em('18') && _feixe && _feixe.kd >= 0.999 && (T === 'aureolaAnel' || T === 'aureolaLimite')) { const P = atrasCam(rostoCartao('jesus'), 'jesus', 0.1), m = glowT('q', P.x, P.y, P.z, 1.0, 0.8, 1.0);
    if (m && T === 'aureolaLimite') { const f = o => { m.material.opacity = o; const a = aureola180('jesus'); return a ? a.anel - a.col : -99; }; const [, hi] = bis(f, 1e-6, 0, 0.8, 30); f(hi); } }
  //    e com a POMBA À VISTA (regra 151: a pomba fica fora das medidas da luz; o defeito de luz escondido ATRÁS dela ainda tem de ser pego): um pico de luz centrado atrás da
  //      pomba que paira acima da cabeça (dentro da faixa da PICO NA CABEÇA) e, no LIMITE, a força dele por bissecção na própria medida da PICO (cab − col ≥ 0,1)
  if (em('18') && _feixe && _feixe.kd >= 0.999 && POMBA180.visible && (T === 'picoPomba' || T === 'picoPombaLimite')) { const Q = atrasCam(POMBA180.position, 'jesus', FX180.atras), m = glowT('p', Q.x, Q.y, Q.z, 0.6, 0.5, 0.6);
    if (m) { m.userData.feixe = 'largo'; _feixe.ms.push(m); if (T === 'picoPombaLimite') { const f = o => { m.material.opacity = o; const pc = feixePico145(); return pc ? +(pc.cab - pc.col).toFixed(1) : -99; }; const [, hi] = bis(f, 0.1, 0, 0.5, 24); f(hi); } } }
  // MD — [v185 rev 1] MÃOS DADAS NA ÁGUA (o caso grosseiro é o maosDadas herdado, na altura REAL das mãos no 13: v 560, 0,88 m acima do pé do cartão); no LIMITE de distância,
  //      as duas mãos afastadas na tela até 1e-6 abaixo de MAOS_DIST180 (bissecção na própria medida) na mesma altura real; no LIMITE de altura, o ponto comum logo acima de
  //      MAOS_ALT180 do pé do cartão (bissecção na altura medida das mãos desenhadas)
  if (em('13') && _pose.joao && _pose.jesus && t > 55.9 && (T === 'maosDadasLimite' || T === 'maosDadasAlturaLimite')) { const Pa = _pose.joao, Pq = _pose.jesus, yp = cards.jesus.m.position.y, R = Rt();
    const poe = (Mj, Mq) => { const [u1, v1] = noDesenho('joao', Mj, 0, 0), [u2, v2] = noDesenho('jesus', Mq, 0, 0); Object.assign(Pa.arms, ikBaixo(-1, u1, v1)); Object.assign(Pq.arms, ikBaixo(1, u2, v2)); for (const k of ['joao', 'jesus']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); };
    const dist = () => { const a = _maos.joao[0], b = _maos.jesus[1], qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z); return Math.hypot(qa[0] - qb[0], (qa[1] - qb[1]) * H / W) / 2; };
    const M = cards.joao.m.position.clone().lerp(cards.jesus.m.position, 0.5);
    if (T === 'maosDadasLimite') { M.y = yp + (1000 - 560) * 0.002 * cards.jesus.m.scale.x; const f = s => { poe(M.clone().addScaledVector(R, s), M.clone().addScaledVector(R, -s)); return dist(); }; const [lo] = bis(f, MAOS_DIST180 - 1e-6, 0, 0.5); f(lo); }
    if (T === 'maosDadasAlturaLimite') { const f = h => { const Mh = M.clone(); Mh.y = yp + h; poe(Mh, Mh); return Math.max(_maos.joao[0].y - cards.joao.m.position.y, _maos.jesus[1].y - yp); }; const [, hi] = bis(f, MAOS_ALT180 + 1e-4, 0.5, 1.0); f(hi); } }
  // PQ — [v185 r3] a pomba FORA DO QUADRO: 2 m mais alta (na palavra \"pomba\", 66,8–67,0: fora da tela, o defeito da r2) e, no LIMITE, a menor subida que deixa o desenho dela abaixo de POMBA_BORDA (5%) da borda de cima;
  //      e para o lado (2 m) e, no LIMITE, a menor volta lateral que deixa a borda do desenho abaixo de POMBA_BORDA da borda esquerda
  if (POMBA180.visible && (_cena.startsWith('17') || _cena.startsWith('18'))) { const P2 = POMBA180.position.clone(), R2 = Rt();
    const margem = () => { const ys = [], xs = []; for (const sx of [-0.4, 0.4]) for (const sy of [-0.3, 0.3]) { const q = SPx(POMBA180.localToWorld(V3(sx, sy, 0))); xs.push(q[0]); ys.push(q[1]); } return { t: Math.min(...ys) / H, l: Math.min(...xs) / W }; };
    const sobe = s => { POMBA180.position.copy(P2); POMBA180.position.y += s; POMBA180.updateMatrixWorld(true); return -margem().t; };
    const lado3 = s => { POMBA180.position.copy(P2).addScaledVector(R2, -s); POMBA180.updateMatrixWorld(true); return -margem().l; };
    if (T === 'pombaQuadro') sobe(2.0);
    if (T === 'pombaQuadroLimite') { const [, hi] = bis(sobe, -POMBA_BORDA + 1e-9, 0, 4); sobe(hi); }
    if (T === 'pombaQuadroLado') lado3(2.0);
    if (T === 'pombaQuadroLadoLimite') { const [, hi] = bis(lado3, -POMBA_BORDA + 1e-9, 0, 4); lado3(hi); } }
  // NB — [v185 r3 · regra 68] NUVEM180 CORTADA NA BORDA (a checagem N da base não vê NUV180): aberta (k = 1, no 18) com a metade da direita empurrada 2 m para dentro do quadro e, no LIMITE, a menor volta
  //      que leva a borda de dentro da caixa ao ≤ 1 (NDC); e fechada (k = 0, no 16 antes de \"abre\") com a metade da esquerda 8 m mais para fora e, no LIMITE, o menor passo que leva a borda de fora a ≤ −1
  if (_abre180 && (T === 'nuvemCorta180' || T === 'nuvemCorta180Limite' || T === 'nuvemFechadaCorta180' || T === 'nuvemFechadaCorta180Limite')) { const R3 = Rt(), xsN = G => { const b = new THREE.Box3().setFromObject(G), xs = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) xs.push(proj(x, y, z)[0]); return [Math.min(...xs), Math.max(...xs)]; };
    const aberta = _cena.startsWith('18') && _abre180.k >= 0.999, fechada = _cena.startsWith('16') && _abre180.k <= 0.001;
    const G1 = NUV180[1], G0 = NUV180[0], p1 = G1.position.clone(), p0 = G0.position.clone();
    const dentro = s => { G1.position.copy(p1).addScaledVector(R3, -s); G1.updateMatrixWorld(true); return -xsN(G1)[0]; };   // a borda de DENTRO da metade da direita (cresce com s; corta quando xmin ≤ 1)
    const fora0 = s => { G0.position.copy(p0).addScaledVector(R3, -s); G0.updateMatrixWorld(true); return -xsN(G0)[0]; };   // a borda de FORA da metade da esquerda (corta quando xmin ≤ −1)
    if (aberta && T === 'nuvemCorta180') dentro(2.0);
    if (aberta && T === 'nuvemCorta180Limite') { const [, hi] = bis(dentro, -1, 0, 8); dentro(hi); }
    if (fechada && T === 'nuvemFechadaCorta180') fora0(8.0);
    if (fechada && T === 'nuvemFechadaCorta180Limite') { const [, hi] = bis(fora0, 1, 0, 20); fora0(hi); } }
  // NA — as nuvens já abertas ANTES de "abre" (k = 1) e, no LIMITE, o menor k com a distância logo acima de NUV_FECHA; as nuvens fechadas DEPOIS (k = 0) e, no LIMITE, o maior k com a distância logo abaixo de NUV_ABRE
  if (_cena.startsWith('16') && _abre180) { const f = k => { nuvens180(k); return nuvGap180(); };
    if (T === 'nuvensCedo' && t < ABRE16_T[0] - 0.05) f(1);
    if (T === 'nuvensCedoLimite' && t < ABRE16_T[0] - 0.05) { const [, hi] = bis(f, NUV_FECHA + 1e-9, 0, 1); f(hi); }
    if (T === 'nuvensFechadas' && t >= ABRE16_T[1] + 0.05) f(0);
    if (T === 'nuvensFechadasLimite' && t >= ABRE16_T[1] + 0.05) { const [lo] = bis(f, NUV_ABRE, 0, 1); f(lo); } }
  // PE — a palha SEM voar (nenhuma lasca), com 2 lascas (o vizinho de 3) e, no LIMITE, a mais longe logo abaixo de PALHA_LONGE; os grãos: nenhum e 3 (o vizinho de 4); a peneira com o aro 1,6× maior (mãos soltas) e no LIMITE ARO_MAO + 1e-9
  if (em('11') && _peneira180 && _palha180) { const pl = _palha180.palha, c = SPx(_peneira180.P), R = Rt(), b0 = pl.map(m => m.position.clone());
    if (T === 'palhaNaoVoa') _palha180 = { graos: _palha180.graos, palha: [] };
    if (T === 'palhaDuas') _palha180 = { graos: _palha180.graos, palha: pl.slice(0, 2) };
    if (T === 'palhaPertoLimite') { const f = s => { pl.forEach((m, i) => { m.position.copy(b0[i]).addScaledVector(R, -s); m.updateMatrixWorld(true); }); return -Math.max(-1, ...pl.map(m => (SPx(m.position)[0] - c[0]) / W)); }; const [, hi] = bis(f, -PALHA_LONGE + 1e-9, 0, 3); f(hi); }
    if (T === 'graosNenhum') _palha180 = { graos: [], palha: pl };
    if (T === 'graosTres') _palha180 = { graos: _palha180.graos.slice(0, 3), palha: pl };
    const aro = f => { PENEIRA180.scale.setScalar(s0 * f); PENEIRA180.updateMatrixWorld(true); const k = _peneira180.k, c2 = SPx(PENEIRA180.position), r = Math.abs(SPx(PENEIRA180.localToWorld(V3(0.23, 0, 0)))[0] - c2[0]);
      return Math.max(...[-1, 1].map(sd => { const h = SPx(maoW(k, sd)); return Math.abs(Math.hypot(h[0] - c2[0], h[1] - c2[1]) - r) / W; })); };
    const s0 = PENEIRA180.scale.x;
    if (T === 'peneiraSolta') aro(1.6);
    if (T === 'peneiraSoltaLimite') { const [, hi] = bis(aro, ARO_MAO + 1e-9, 1, 3); aro(hi); } }
}
