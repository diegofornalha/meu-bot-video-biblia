// ═════════ [168] testeQuebra: cada regra com um caso que PRECISA falhar (partes/testes.sh, lista de cima) e, nas regras próprias, um no LIMITE EXATO que NÃO pode acusar ═════════
//   (os casos herdados de 164/113/110 remapeados para os planos DESTA história: 07 = p1 de perto, 03 = três moças, 18/19 = o corte p1 → p1 e i1, 27 = o noivo dentro, 29 = i4 e o céu)
let _cam18 = null;
// bissecção: aplica(m) e mede() crescente em m; devolve o estado logo ACIMA do limite (alto = true: acusa) ou no limite (alto = false: mede ≤ lim, não acusa)
function bis168(aplica, mede, lim, alto, a = 0, b = 1, n = 60) { for (let i = 0; i < n; i++) { const m = (a + b) / 2; aplica(m); if (mede() > lim) b = m; else a = m; } aplica(alto ? b : a); }
const rx168 = () => V3(1, 0, 0).applyQuaternion(cam.quaternion);
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const P1 = _pose.p1, Nv = _pose.noivo, I4 = _pose.i4;
  // ——— (gerais, herdados) ———
  if (T === 'cortado' && em('07')) { cards.p1.m.position.x -= 1.0; cards.p1.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('07') && P1) Object.assign(P1.arms, ikRamo(-1, 330, 640, -1), ikRamo(1, 270, 640, 1));
  if (T === 'cotoveloVira' && em('07') && P1 && t > 12.1) { Object.assign(P1.arms, ikRamo(1, 430, 600, 1)); if (Math.round(t * 30) % 2) Object.assign(P1.arms, ikRamo(1, 430, 600, -1)); }
  if (T === 'fala' && em('07')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('22')) { hemi.intensity *= 1 + 4 * ease(t, 42.4, 42.7); key.intensity *= 1 + 4 * ease(t, 42.4, 42.7); }
  if (T === 'brilhoCorte' && em('03')) { hemi.intensity *= 4; key.intensity *= 4; skyMat.uniforms.top.value.multiplyScalar(4); skyMat.uniforms.hor.value.multiplyScalar(4); }
  if (T === 'cabecaFora' && em('03')) camAt([DX8 + 3.05, 0.6, 2.2], [DX8 + 3.05, 0.3, -1], 40, false);
  if (T === 'palmaVertical' && em('07') && P1) { _falam = ['p1']; P1.palmas = 'e'; }   // (nesta história ninguém tem fala marcada: p1 posta como falante)
  if (T === 'fatia' && em('03') && cards.p4.m.visible) { _foco = _foco.filter(k => k !== 'p4'); _grupo = null; cards.p4.m.position.x += 0.9; cards.p4.m.updateMatrixWorld(); }
  if (T === 'maosDadas' && em('03')) { const a = _maos.i1, b = _maos.p4; if (a && b) { a[1].y = Math.max(a[1].y, 0.9); b[0] = V3(a[1].x + 0.03, a[1].y, a[1].z); } }
  if (T === 'maoCabeca' && em('03') && _pose.i1) { const P = cards.p4.m.position; mv('i1', P.x - 0.7, P.z); Object.assign(_pose.i1.arms, ikRamo(1, 610, 330, 1)); }
  if (T === 'bracoT' && em('18') && P1) Object.assign(P1.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('03')) { _foco = _foco.filter(k => k !== 'p4'); cards.p4.m.visible = false; }
  if (T === 'ceuFaixa' && em('03')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'altZero' && em('07')) _alt = 0;
  if (T === 'figRosto' && em('03') && cards.p4.m.visible) { _foco = _foco.filter(k => k !== 'p4'); _grupo = null; const P = cards.i1.m.position; mv('p4', P.x + 0.05, P.z - 0.4); }
  if (T === 'surge' && em('03') && t < 5.4) { _foco = _foco.filter(k => k !== 'p4'); cards.p4.m.visible = false; }
  if (T === 'citadoEscondido' && em('01')) { const F = rostoCartao('noivo'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'rostoFig' && em('03') && cards.p4.m.visible) { const F = frente(rostoCartao('p4'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('03') && cards.p4.m.visible) cards.p4.m.material.opacity = 0.5;
  if (T === 'tinge' && em('22') && cards.noivo.m.visible) cards.noivo.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 42.4, 42.9)));
  if (T === 'cabeca12' && em('03') && cards.p4.m.visible) { const P = cards.i1.m.position; mv('p4', P.x + 0.3, P.z - 0.05); }
  if (T === 'sentado' && em('03') && _pose.p2) _pose.p2.sd = 1;
  if (T === 'figuraLuz' && em('07') && P1) P1.luz = true;
  if (T === 'letra' && em('07') && P1) P1.decreto = true;
  if (T === 'luzFora' && em('07')) contraluz('p1', 1);   // a "luz de Deus" (contraluz) num plano que não é da luz: nesta história não há luz divina
  if (T === 'maoBarba' && em('27') && Nv) Object.assign(Nv.arms, ikRamo(1, 440, 360, ramoDe(Nv.arms, 1)));
  if (T === 'cabeloMao' && em('18') && P1) { Object.assign(P1.arms, ikBaixo(-1, 120, 470), ikBaixo(1, 480, 470)); P1.concha = true; }
  if (T === 'bordaV10' && em('03') && cards.p4.m.visible) { const q = V3(0.92, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.p4.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('p4', P.x - 0.05, cards.p4.m.position.z); }
  if (T === 'sentadoFrente' && em('22') && Nv) Nv.sd = 1;
  if (T === 'estrelaCabeca' && em('29')) { const T0 = topoCartao('i4'), q = proj(T0.x, T0.y + 0.03, T0.z); ESTR113.forEach(m => m.visible = false); estrelasEm(t, 58.0, 0, [[q[0], q[1]]], 1); }
  if (T === 'arcoForaPlano' && em('29')) arcoIris(1);
  if (T === 'estrelaGrande' && em('29')) ESTR113.forEach(m => { if (m.visible) { m.scale.multiplyScalar(4); m.updateMatrixWorld(true); } });
  if (T === 'ceuClaroEstrelas' && em('29')) skyMat.uniforms.top.value.setRGB(100 / 255, 113 / 255, 136 / 255);
  if (T === 'bracoSome' && em('07') && P1 && t > 12.1) P1.semBraco = 'd';
  if (T === 'pupilaAlta' && em('29') && I4) I4.cima = 0.31;
  if (T === 'gloriaVolta' && em('29')) gloriaFeixes(1, cam.position.z + 46, 1);
  if (T === 'sonoTonto' && em('11') && _pose.i3) _pose.i3.e = 'tonto';
  // o corte 18 → 19 (p1 nos dois): a câmera e o lugar de p1 do FIM do 18 no começo do 19 (jump cut / teleporte / pose / mão erguida)
  if (['jumpCut', 'tp101', 'tp100', 'maoCai', 'poseSalta', 'tingeCorte'].includes(T) && em('18')) { _cam18 = { p: cam.position.clone(), q: cam.quaternion.clone(), fov: cam.fov, P: cards.p1.m.position.clone(), s: cards.p1.m.scale.x };
    if (T === 'maoCai' && P1 && t > 35.2) Object.assign(P1.arms, ikRamo(-1, 160, 470, -1)); }
  if (T === 'jumpCut' && em('19') && t < 35.45 && _cam18) { cam.position.copy(_cam18.p); cam.quaternion.copy(_cam18.q); cam.fov = _cam18.fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
    cards.p1.m.position.copy(_cam18.P); cards.p1.m.scale.setScalar(_cam18.s); cards.p1.m.updateMatrixWorld(true); }
  // (TP) no 1º quadro do 19 (a câmera do 19: Δ ângulo 2° do 18) p1 vai para o MESMO tamanho e altura de tela que tinha no fim do 18 (anda no raio da câmera e na vertical)
  //   e desliza de lado até mudar exatamente 10% de lugar (passa) / logo além (acusa)
  if ((T === 'tp101' || T === 'tp100') && em('19') && t < 35.445 && _tp168 && _tp168.cena.startsWith('18') && _tp168.ks.p1) { const A = _tp168.ks.p1, m = cards.p1.m, f = () => tpFoto168().ks.p1;
    const up = V3(0, 1, 0).applyQuaternion(cam.quaternion), r = rx168();
    for (let it = 0; it < 4; it++) { const P0 = m.position.clone(), dir = P0.clone().sub(cam.position).normalize(), d0 = cam.position.distanceTo(P0);
      let a = 0.2, b = d0 * 1.5; for (let i = 0; i < 50; i++) { const dd = (a + b) / 2; m.position.copy(cam.position).addScaledVector(dir, dd); m.updateMatrixWorld(true); if (f().alt > A.alt) a = dd; else b = dd; }
      const P1 = m.position.clone(), wM = 2 * cam.position.distanceTo(P1) * Math.tan(cam.fov * Math.PI / 360);
      let c = -1, e = 1; for (let i = 0; i < 50; i++) { const k = (c + e) / 2; m.position.copy(P1).addScaledVector(up, k * wM); m.updateMatrixWorld(true); if (f().y > A.y) e = k; else c = k; } }
    const P2 = m.position.clone(), wX = 2 * cam.position.distanceTo(P2) * Math.tan(cam.fov * Math.PI / 360) * W / H, x0 = f().x;
    bis168(k => { m.position.copy(P2).addScaledVector(r, (A.x - x0) / 2 * wX + k * wX); m.updateMatrixWorld(true); }, () => { const b = f(); return Math.hypot((b.x - A.x) / 2, (b.y - A.y) / 2); }, TP_POS168, T === 'tp101', 0, 0.4); }
  if (T === 'poseSalta' && em('19') && P1 && t < 35.6) for (const sd of [-1, 1]) { const [u, v] = bracoPos(P1.arms, sd).mao; Object.assign(P1.arms, ikBaixo(sd, u + 150 * sd, v - 20)); }   // as duas mãos 150 px para fora na mesma altura
  if (T === 'tingeCorte' && em('19') && cards.p1.m.visible) cards.p1.m.material.color.set('#7a6a70');
  // ═════════ [168] as regras próprias: um caso que PRECISA falhar e um no LIMITE EXATO que NÃO pode acusar ═════════
  // V1 · pele: no 03 (p2, i1, p4) i1 e p4 com a MESMA pele (#c99a72: empate, passa; as médias das metades continuam iguais) e i1 1 unidade de verde mais escura (#c99972) PRECISA acusar
  if ((T === 'v1Empate' || T === 'v1Escura') && em('03')) { ELENCO.p4.pele = '#c99a72'; ELENCO.i1.pele = T === 'v1Empate' ? '#c99a72' : '#c99972'; }
  // LP · a lâmpada de p1 no 07 desliza (na tela) para longe da mão até a mão ficar a 2,5% dela: no limite passa, logo acima acusa
  const lpD = L => Math.max(...(L.sd === 0 ? [-1, 1] : [L.sd]).map(sd => dCaixa168(caixaPx168(L.G), SPx168(poseCartao(L.k, ...bracoPos(_pose[L.k].arms, sd).mao)))));
  if ((T === 'lp251' || T === 'lp250') && em('07')) { const L = _lampas168.find(x => x.k === 'p1'), P0 = L && L.G.position.clone(), r = rx168();
    if (L) bis168(m => { L.G.position.copy(P0).addScaledVector(r, m); L.G.updateMatrixWorld(true); }, () => lpD(L), LP_MAO, T === 'lp251', 0, 1.5); }
  if (T === 'lpCone' && em('07')) { const L = _lampas168.find(x => x.k === 'p1'); if (L) L.G.userData.F.geometry = new THREE.ConeGeometry(0.03, 0.08, 12); }
  if (T === 'lpNoivo' && em('22') && Nv) lampaEm('noivo', 1);
  // AP · a chama: a da prudente p1 (07) em 0,7 (passa) e logo abaixo (acusa); a de i1 no 05 (fora do pânico) em 0,5 (passa) e logo abaixo (acusa) — só na conta
  if ((T === 'apPrud' || T === 'apPrudOk') && em('07')) { const L = _lampas168.find(x => x.k === 'p1'); if (L) L.s = T === 'apPrud' ? AP_MIN_PRUD - 1e-9 : AP_MIN_PRUD; }
  if ((T === 'apImpr' || T === 'apImprOk') && em('05')) { const L = _lampas168.find(x => IMPR.includes(x.k)); if (L) L.s = T === 'apImpr' ? 0.5 - 1e-9 : 0.5; }
  // OL · o potinho: o de p1 no 07 desliza até a mão ficar a 2,5% (passa) / logo acima (acusa); o potinho na mão de uma imprudente (acusa); o de p1 some (acusa)
  if ((T === 'ol251' || T === 'ol250') && em('07')) { const Pt = _potes168.find(x => x.k === 'p1'), P0 = Pt && Pt.G.position.clone(), r = rx168();
    if (Pt) bis168(m => { Pt.G.position.copy(P0).addScaledVector(r, -m); Pt.G.updateMatrixWorld(true); }, () => dCaixa168(caixaPx168(Pt.G), SPx168(poseCartao('p1', ...bracoPos(P1.arms, Pt.sd).mao))), LP_MAO, T === 'ol251', 0, 1.5); }
  if (T === 'olImpr' && em('05')) { const k = IMPR.find(k => cards[k].m.visible && _pose[k]); if (k) poteEm(k, -1); }
  if (T === 'olSome' && em('07')) { const Pt = _potes168.find(x => x.k === 'p1'); if (Pt) Pt.G.visible = false; }
  // OB · o objeto do verbo (o potinho no 07) desliza para a direita até a caixa tocar x = 0,9 (passa) / logo além (acusa)
  if ((T === 'ob901' || T === 'ob900') && em('07') && _obj) { const G = _obj[1][0], P0 = G.position.clone(), r = rx168();
    bis168(m => { G.position.copy(P0).addScaledVector(r, m); G.updateMatrixWorld(true); }, () => caixaTela(_obj[1]).x1, OB_BORDA168, T === 'ob901', 0, 2); }
  // PT · a porta: (a) no 24 a mão do noivo longe do ponto da folha: a 3% (passa) / logo acima (acusa); (b) a folha gira sem a mão (movendo = false: acusa);
  //   (c) no 23 (porta ABERTA e parada) p1 posta no ângulo da folha a exatamente R da dobradiça (passa) / logo dentro (acusa)
  if ((T === 'pt301' || T === 'pt300') && em('24') && _porta168 && _porta168.movendo) { const F0 = _porta168.folha.clone(), r = rx168(), d = cam.position.distanceTo(F0), wM = 2 * d * Math.tan(cam.fov * Math.PI / 360) * W / H;
    bis168(m => { _porta168.folha = F0.clone().addScaledVector(r, m * wM); }, () => dTela(_porta168.mao, _porta168.folha), PT_MAO, T === 'pt301', 0, 0.3); }
  if (T === 'ptSemMao' && em('24') && _porta168) _porta168.movendo = false;
  if ((T === 'ptRaio' || T === 'ptRaioOk') && em('23') && cards.p1.m.visible) { const th = PORTA_F.rotation.y, R = DW8 * 0.96 + 0.1, pos = dd => mv('p1', HINGE_F.x + dd * Math.cos(th), HINGE_F.z - dd * Math.sin(th));
    let a = R - 0.3, b = R + 0.3; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; pos(m); const P = cards.p1.m.position; if (Math.hypot(P.x - HINGE_F.x, HINGE_F.z - P.z) < R) a = m; else b = m; } pos(T === 'ptRaio' ? a : b); }
  // QN · a noite: o alto do céu (cinza) com luminância 90 (passa) / logo acima (acusa); 5 estrelas à vista (passa) / 4 (acusa) — no 03
  if ((T === 'qnLum' || T === 'qnLumOk') && em('03')) { const top = skyMat.uniforms.top.value, lum = () => { const c = top.clone().convertLinearToSRGB(); return 255 * (0.299 * c.r + 0.587 * c.g + 0.114 * c.b); };
    bis168(g => top.setRGB(g, g, g).convertSRGBToLinear(), lum, QN_LUM, T === 'qnLum', 0.2, 0.5); }
  if ((T === 'qn4' || T === 'qn5') && em('03')) ESTR113.filter(m => m.visible && vistoAte(m.position)).slice(T === 'qn4' ? QN_N - 1 : QN_N).forEach(m => m.visible = false);
  // CT · a contagem no 02 ("dez"): i4 (a mais funda) encolhida até 3% da altura (passa) / logo abaixo (acusa); e i5 empurrada para fora do quadro (acusa)
  if ((T === 'ct299' || T === 'ct300') && em('02') && _conta168 && t >= _conta168.a && t <= _conta168.b) { const m = cards.i4.m, s0 = m.scale.x, h = () => (SPx168(m.position)[1] - SPx168(topoCartao('i4'))[1]) / H;
    let a = 0.05, b = 1; for (let i = 0; i < 60; i++) { const f = (a + b) / 2; m.scale.setScalar(s0 * f); m.updateMatrixWorld(true); if (h() < CT_ALT) a = f; else b = f; } m.scale.setScalar(s0 * (T === 'ct299' ? a : b)); m.updateMatrixWorld(true); }
  if (T === 'ctFora' && em('02') && _conta168) { cards.i5.m.position.x += 6; cards.i5.m.updateMatrixWorld(true); }
  // SO · o sono no 11: i3 dormindo com o queixo 0,3 (passa) / logo abaixo (acusa); i3 com cara 'tonto' (acusa: caso sonoTonto, acima)
  if ((T === 'soQueixo' || T === 'soQueixoOk') && em('11') && _pose.i3 && _pose.i3.e === 'sleep') _pose.i3.queixo = T === 'soQueixo' ? SO_QUEIXO - 1e-9 : SO_QUEIXO;
  // NB · o noivo no 01: um brilho junto da cabeça com opacidade 0,05 (passa) / logo acima (acusa); uma coluna de luz acesa (acusa)
  if ((T === 'nbBrilho' || T === 'nbBrilhoOk') && em('01')) { const T0 = topoCartao('noivo'), g = glowT('q', T0.x, T0.y + 0.1, T0.z, 0.6, 1); if (g) g.material.opacity = T === 'nbBrilho' ? 0.05 + 1e-9 : 0.05; }
  if (T === 'nbColuna' && em('01') && CILS[0]) { CILS[0].G.visible = true; CILS[0].o = 0.5; }
  // PD · o pedido no 17: a lâmpada de i1 desliza para longe de p1 até 6% (passa) / logo acima (acusa); e o pedido "para" quem não está ao lado (acusa)
  const pdD = L => { const c = caixaPx168(L.G), m = [(c.x0 + c.x1) / 2, (c.y0 + c.y1) / 2], ps = [[170, 430], [430, 430], [170, 980], [430, 980]].map(([u, v]) => SPx168(poseCartao('p1', u, v)));
    return dCaixa168({ x0: Math.min(...ps.map(p => p[0])), x1: Math.max(...ps.map(p => p[0])), y0: Math.min(...ps.map(p => p[1])), y1: Math.max(...ps.map(p => p[1])) }, m); };
  if ((T === 'pd601' || T === 'pd600') && em('17') && _pede168) { const L = _lampas168.find(x => x.k === _pede168.quem), P0 = L && L.G.position.clone(), r = rx168();
    if (L) bis168(m => { L.G.position.copy(P0).addScaledVector(r, m); L.G.updateMatrixWorld(true); }, () => pdD(L), PD_MAX, T === 'pd601', 0, 1.5); }
  if (T === 'pdOutra' && em('17') && _pede168) _pede168 = { ..._pede168, para: 'p2' };
  // [168 r4] a PARTIDA medida na tela (regras 10/38/149): no 08 o deslocamento encolhido a 30% (acusa); no 21 a câmera andando (acusa); no 25 i2 andando só 20% (acusa);
  //   no 21 uma das que saem ainda na borda no ÚLTIMO quadro (o _sai não vale ali: acusa); no 25 o 'ate' da entrada antes de i2 estar inteira (acusa)
  // [168 r2 · regra 140] PARTIDA no LIMITE EXATO: no 08, i1 com a velocidade em que o deslocamento NA TELA do 1º ao último quadro dá 1/3 da largura (0,667 em NDC + 1e-9, a folga
  //   do arredondamento) e parando antes do fim do plano: NÃO acusa (partidaLim); a mesma velocidade parando 2 QUADROS antes: PRECISA acusar (partida2q). Idem no 25 com i5 (volta*)
  if ((T === 'partidaLim' || T === 'partida2q') && em('08') && !window._F8) { const F = JSON.parse(JSON.stringify(F8_168)), ate = F.t0 + 1.9, [x, dp] = F.P.i1,
      X = v => proj(F.x0 + x + v * (ate - F.t0), 1.0, F.z0 - dp)[0], x0 = proj(F.x0 + x, 1.0, F.z0 - dp)[0];
    let a = 0, b = 5; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (Math.abs(X(m) - x0) > 0.667 + 1e-9) b = m; else a = m; }
    F.P.i1[2] = b; F.ate = { i1: T === 'partidaLim' ? ate : ate - 2 / 30 }; window._F8 = F; }
  if ((T === 'voltaLim' || T === 'volta2q') && em('25') && !window._C25) { const C = { ...C25_168 }, X = dx => proj(DX8 + C.x0 + dx, 1.0, C.z)[0], x0 = proj(DX8 + C.x0, 1.0, C.z)[0];
    let a = 0, b = 6; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (Math.abs(X(m) - x0) > 0.667 + 1e-9) b = m; else a = m; }
    C.dx = b; if (T === 'volta2q') { C.dx = b * (C.T - 2 / 30) / C.T; C.T -= 2 / 30; } window._C25 = C; }
  // a câmera do 21 anda 1 mm só no ÚLTIMO quadro (o menor passo do _camKey): PRECISA acusar
  if (T === 'partidaCam' && em('21') && Math.round(t * 30) === Math.ceil(41.95 * 30 - 1e-6) - 1) camAt([cam.position.x + 0.001, cam.position.y, cam.position.z], [_alvo.x, _alvo.y, _alvo.z], cam.fov);
  // [168 r2 · regra 140] _sai no LIMITE: no 21 i1 posta FATIADA na borda da esquerda: no PENÚLTIMO quadro do plano o _sai vale (NÃO acusa: saiPenult), no ÚLTIMO PRECISA acusar
  //   (saiUlt); no 1º quadro a partir de 'desde' vale (NÃO acusa: saiDesde), no quadro logo ANTES de 'desde' PRECISA acusar (saiAntes)
  { const fr = Math.round(t * 30), F21 = window._F21 || F21_168, ult = Math.ceil(41.95 * 30 - 1e-6) - 1, des = Math.ceil(F21.t0 * 30 - 1e-6);
    if (em('21') && cards.i1.m.visible && ((T === 'saiUlt' && fr === ult) || (T === 'saiPenult' && fr === ult - 1) || (T === 'saiDesde' && fr === des) || (T === 'saiAntes' && fr === des - 1))) {
      const q = V3(-1.0, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.i1.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('i1', P.x, cards.i1.m.position.z); } }
  // [168 r2 · regra 140] _entra no LIMITE: o 1º quadro em que i5 está INTEIRA (a mesma conta da R3, com o cartão posto no lugar de cada quadro do plano): 'ate' nele NÃO acusa
  //   (entraLim); 'ate' 2 QUADROS antes PRECISA acusar (entra2q)
  if ((T === 'entraLim' || T === 'entra2q') && em('25') && _entra) { if (window._tW25 === undefined) { const C = window._C25 || C25_168, m = cards.i5.m, P0 = m.position.clone(); let tw = null;
      for (let f = Math.ceil(47.65 * 30 - 1e-6); f < Math.ceil(49.85 * 30 - 1e-6) && tw === null; f++) { const tt = f / 30, kw = clamp((tt - 47.7) / C.T); m.position.set(DX8 + C.x0 + C.dx * kw, P0.y, C.z); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(true);
        let fora = false; for (const u of [80, 520]) for (const v of [150, 960]) { const Q = poseCartao('i5', u, v), q = proj(Q.x, Q.y, Q.z); if (q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) fora = true; } if (!fora) tw = tt; }
      m.position.copy(P0); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(true); window._tW25 = tw; }
    _entra = { ..._entra, ate: T === 'entraLim' ? window._tW25 : window._tW25 - 2 / 30 }; }
  // [168 r2 · V1d] DESTAQUE no vídeo inteiro: (a) as posições REPROVADAS na r1 (p5 no meio do 04; i2 no meio do 05, do 10 e do 14 e no lugar de i5 no 16, 25 e 28) PRECISAM
  //   acusar (v1Destaque); (b) as dez com a MESMA pele (#c99a72): empate exato, NÃO acusa (v1DestEmpate); (c) idem com i1 (imprudente em destaque) 1 unidade de verde mais
  //   escura (#c99972): PRECISA acusar (v1DestUm)
  if (T === 'v1Destaque') { const tr = (a, b) => { const A = cards[a].m.position.clone(), B = cards[b].m.position.clone(); mv(a, B.x, B.z); mv(b, A.x, A.z); _foco = _foco.map(k => k === a ? b : k === b ? a : k); };   // troca o lugar E o papel (o _foco da r1)
    if (em('04')) tr('p3', 'p5'); if (em('05')) tr('i4', 'i2'); if (em('10') || em('14')) tr('p3', 'i2');
    if ((em('16') || em('25') || em('28')) && cards.i5.m.visible) { const A = cards.i5.m.position.clone(); cards.i2.m.visible = true; mv('i2', A.x, A.z); cards.i5.m.visible = false; _foco = _foco.map(k => k === 'i5' ? 'i2' : k); } }
  if (T === 'v1DestEmpate' || T === 'v1DestUm') { for (const k of MOCAS) ELENCO[k].pele = '#c99a72'; if (T === 'v1DestUm') ELENCO.i1.pele = '#c99972'; }
  // [168 r2] PA · o ROSTO de quem está no _foco atrás da parede: no 23, p1 (no _foco, ainda lá fora, no vão) deslizada de lado (para a rua) até o raio câmera → rosto cruzar
  //   a casa (parede/batente) EXATAMENTE na borda: 1 passo (bissecção, 2^-60) para dentro do vão NÃO acusa (pa000); 1 passo para fora PRECISA acusar (pa001)
  if ((T === 'pa000' || T === 'pa001') && em('23') && cards.p1.m.visible && cards.p1.m.position.z > FZ8) { const m = cards.p1.m, x0 = m.position.x, z0 = m.position.z;
    bis168(d => mv('p1', x0 + d, z0), () => atrasDaParede168(rostoCartao('p1')) ? 1 : 0, 0.5, T === 'pa001', 0, 3); if (!_foco.includes('p1')) _foco = [..._foco, 'p1']; }
}
