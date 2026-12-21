let LUZ_F = [0.70, 0.74];   // [171] calibrar no 14 (36,4–36,8 s): o 1º PRECISA falhar (o lado mais fraco clareia < 40) e o 2º não pode acusar
let _brancoT = null, _cinzaT = null;
// [171] bissecção genérica: acha m em [a, b] onde f(m) cruza o alvo; devolve [abaixo, acima] (f crescente em m)
function bissecta(f, alvo, a, b, n = 50) { for (let i = 0; i < n; i++) { const m = (a + b) / 2; if (f(m) >= alvo) b = m; else a = m; } return [a, b]; }
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const Pp = _pose.paulo, A1 = _pose.a1, Hm = _pose.homem, D1 = _pose.d1, Am = _pose.am1, Fi = _pose.filha;
  // ═════════ os casos gerais herdados (110 … 164), com o estado forçado num plano DESTA história (a regra continua viva) ═════════
  //   mapa: o 07 de 164 (Paulo com a pena no tinteiro) → 16 recado; o 03 (rua com três) → 06 sabem; o 11 (braços) → 08 solta; o 22 → 20 dentro;
  //   o 17→18 (a mesma pessoa nos dois planos) → 17 durmam → 18 vigiem (am1); o 05/06/18 da luz → 14/15
  if (T === 'cortado' && em('16')) { cards.paulo.m.position.x -= 1.0; cards.paulo.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('16') && Pp) Object.assign(Pp.arms, ikRamo(-1, 330, 640, -1), ikRamo(1, 270, 640, 1));
  if (T === 'quadril' && em('08') && Pp) Object.assign(Pp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('16') && Pp && t > 40.5) { Object.assign(Pp.arms, ikRamo(1, 430, 600, 1)); if (Math.round(t * 30) % 2) Object.assign(Pp.arms, ikRamo(1, 430, 600, -1)); }
  if (T === 'piscaChave' && em('16') && Pp && Math.abs(t - 40.5) < 0.05) Pp.blink = true;   // "recado" (40,40–40,80) é palavra-chave
  if (T === 'fala' && em('16')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('20')) { hemi.intensity *= 1 + 4 * ease(t, 50.5, 50.8); key.intensity *= 1 + 4 * ease(t, 50.5, 50.8); }
  if (T === 'brilhoCorte' && em('03')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('06')) camAt([RX, 0.6, 2.2], [RX, 0.3, -1], 40, false);
  if (T === 'palmaVertical' && em('16') && Pp) Pp.palmas = 'e';
  if (T === 'fatia' && em('06') && cards.isaias.m.visible) { _foco = _foco.filter(k => k !== 'isaias'); _grupo = null; cards.isaias.m.position.x += 0.9; cards.isaias.m.updateMatrixWorld(); }
  if (T === 'maosDadas' && em('06')) { const a = _maos.d1, b = _maos.cana; if (a && b) { a[1].y = Math.max(a[1].y, 0.9); b[0] = V3(a[1].x + 0.03, a[1].y, a[1].z); } }
  if (T === 'maoCabeca' && em('06') && D1) { const P = cards.cana.m.position; mv('d1', P.x - 0.7, P.z); Object.assign(D1.arms, ikRamo(1, 610, 330, 1)); }
  if (T === 'bracoT' && em('08') && Pp) Object.assign(Pp.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('06')) cards.cana.m.visible = false;
  if (T === 'ceuFaixa' && em('06')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('16') && Pp) { Object.assign(Pp.arms, ikRamo(1, 340, 470, 1)); Pp.palmas = 'd'; Pp.palmasK = 1; }
  if (T === 'altZero' && em('16')) _alt = 0;
  if (T === 'figRosto' && em('06') && cards.isaias.m.visible) { _foco = _foco.filter(k => k !== 'isaias'); _grupo = null; const P = cards.d1.m.position; mv('isaias', P.x + 0.05, P.z - 0.4); }
  if (T === 'jumpCut' && em('18') && t < 44.5) { const al = [CAX + 0.75, 0.75, -0.4]; camAt(pos(al, 13, 5.4, 2.9), al, 46); }   // a câmera do FIM do 17 no começo do 18 (am1 nos dois)
  if (T === 'maoCai' && em('17') && Am && t > 43.9) Object.assign(Am.arms, ikRamo(-1, 160, 470, -1));   // a mão de am1 ERGUIDA no fim do 17 (no 18 ela está solta)
  if (T === 'jumpCut78' && em('18') && t < 44.5) { const al = [CAX + 0.75, 0.75, -0.4]; camAt(pos(al, 14, 5.3, 2.9), al, 46); }   // QUASE a câmera do fim do 17
  if (T === 'poseSalta' && em('18') && Am && t < 44.5) Object.assign(Am.arms, ikRamo(-1, 250, 600, -1), ikRamo(1, 350, 600, 1));   // am1 entra no 18 com as mãos juntas (no 17 estão soltas)
  if (T === 'surge' && em('06') && t < 12.4 && cards.isaias.m.visible) cards.isaias.m.visible = false;
  if (T === 'citadoEscondido' && em('01')) { const F = rostoCartao('paulo'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'rostoFig' && em('06') && cards.isaias.m.visible) { const F = frente(rostoCartao('isaias'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('06') && cards.isaias.m.visible) cards.isaias.m.material.opacity = 0.5;
  if (T === 'tinge' && em('20') && cards.paulo.m.visible) cards.paulo.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 50.5, 51.2)));
  if (T === 'tingeCorte' && em('18') && cards.am1.m.visible) cards.am1.m.material.color.set('#7a6a70');
  if (T === 'maoBarba' && em('16') && Pp) Object.assign(Pp.arms, ikRamo(1, 440, 360, ramoDe(Pp.arms, 1)));
  if (T === 'cabeca12' && em('06') && cards.isaias.m.visible) { const P = cards.d1.m.position; mv('isaias', P.x + 0.3, P.z - 0.05); }
  if (T === 'rostoTodos' && em('06') && cards.isaias.m.visible) { const P = cards.d1.m.position; mv('isaias', P.x + 0.05, P.z - 0.6); }
  if (T === 'olhar' && em('12') && Pp) { Pp.look = 0; Pp.cabeca = 0; }   // "vira" (o _olhar do 12)
  if (T === 'sentado' && em('04') && Hm) Hm.sd = 1;
  if (T === 'figuraLuz' && em('16') && Pp) Pp.luz = true;
  if (T === 'letra' && em('16') && Pp) Pp.decreto = true;
  if (T === 'maoMeio' && em('08') && Pp && t > 17.5) Object.assign(Pp.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  if (T === 'luzAntes' && em('01')) contraluz('paulo', 1);
  if (T === 'peitoBaixo' && em('20') && Pp && t > 52.0) { _maoPeito = { k: 'paulo', desde: 52.1 }; Object.assign(Pp.arms, ikRamo(-1, 262, 560, -1)); }
  if (T === 'gola' && em('20') && Pp && t > 52.0) { _maoPeito = { k: 'paulo', desde: 52.1 }; Object.assign(Pp.arms, ikBaixo(-1, 285, 457)); }
  if (T === 'barbaPerto' && em('16') && Pp) Object.assign(Pp.arms, ikBaixo(-1, 262, 478));
  if (T === 'cabeloMao' && em('11') && A1 && t < 25.9) { Object.assign(A1.arms, ikBaixo(-1, 120, 470), ikBaixo(1, 480, 470)); A1.concha = true; }
  if (T === 'maoEncosta' && em('06') && D1) { const P = cards.cana.m.position; mv('d1', P.x - 0.62, P.z); Object.assign(D1.arms, ikRamo(1, 540, 560, 1)); }
  if (T === 'bordaV10' && em('06') && cards.isaias.m.visible) { const q = V3(0.92, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.isaias.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('isaias', P.x - 0.05, cards.isaias.m.position.z); }
  if (T === 'sentadoFrente' && em('20') && Pp) Pp.sd = 1;
  if (T === 'arcoCabeca' && em('06')) {   // [171] a câmera SOBE (como a de 164) até o raio câmera → rosto de cana bater no meio do vão do portão, e o portão vem para trás dela
    const F = rostoCartao('cana'), c = cam.position, gz = ARCOS_H[0][1], kz = (gz - c.z) / (F.z - c.z);
    if (kz > 1) { cam.position.y = (1.4 - F.y * kz) / (1 - kz); cam.updateMatrixWorld(true); const Xh = c.x + (F.x - c.x) * kz;
      scene.traverse(m => { if (m.isMesh && !m.userData.arcoMov && m.material && m.material.color && m.material.color.getHex() === 0x4a3020 && Math.abs(m.position.x - GX_H) < 1.5) { m.position.x += Xh - GX_H; m.userData.arcoMov = true; m.updateMatrixWorld(true); } }); ARCOS_H[0][0] = Xh; } }
  if (T === 'estrelaCabeca' && em('09')) { const T0 = topoCartao('d2'), q = proj(T0.x, T0.y + 0.03, T0.z); ESTRELAS.forEach(m => m.visible = false); estrelasEm(t, 19.0, 0, [[q[0], q[1]]], 1); }
  if (T === 'arcoForaPlano' && em('14')) arcoIris(1);
  if (T === 'penaAr' && em('01') && _pena === 'mao') { const rx = V3(1, 0, 0).applyQuaternion(cam.quaternion), dm = () => dTela(maoW('paulo', 1), PENA.localToWorld(V3(0, 0.06, 0)));   // a ponta a 4,2% da mão (limiar 4%)
    for (let i = 0; i < 4; i++) { const P = PENA.getWorldPosition(V3(0, 0, 0)), wM = 2 * cam.position.distanceTo(P) * Math.tan(cam.fov * Math.PI / 360) * W / H; PENA.position.addScaledVector(rx, (0.042 - dm()) * wM); PENA.updateMatrixWorld(true); } }
  if (T === 'penaSolta' && em('16')) { PENA.position.x += 0.032; PENA.updateMatrixWorld(true); }   // 3,2 cm de lado (limiar 3 cm)
  if (T === 'penaSoltaY' && em('16')) { PENA.position.y += 0.022; PENA.updateMatrixWorld(true); }   // 2,2 cm acima (limiar 2 cm)
  if (T === 'luzFora' && em('10')) contraluz('merc', 1);
  if (T === 'faixaMuro' && em('06') && cards.isaias.m.visible && _juntasMuro.length) {
    { const T0 = topoCartao('isaias'), c = cam.position, kz = (MURO_FRENTE - c.z) / (T0.z - c.z); if (kz > 1) { cam.position.y = (MURO_TOPO * 0.5 - T0.y * kz) / (1 - kz); cam.updateMatrixWorld(true); } }   // [171] a câmera sobe até o topo da cabeça cair no MEIO da muralha (as câmeras desta rua são baixas)
    const T0 = topoCartao('isaias'), dir = T0.clone().sub(cam.position), Xh = cam.position.x + dir.x * (MURO_FRENTE - cam.position.z) / dir.z;
    const j = _juntasMuro.reduce((a, x) => Math.abs(x - Xh) < Math.abs(a - Xh) ? x : a), dx = Xh - j;
    if (Math.abs(dx) > 1e-6) { MURO_M.forEach(m => { m.material.map.offset.x -= dx / (MURO_L / 3); }); for (let i = 0; i < _juntasMuro.length; i++) _juntasMuro[i] += dx; } }
  if (T === 'ameiaCabeca' && em('06')) {   // a CÂMERA desce até o raio câmera → topo da cabeça de cana bater na muralha na altura das AMEIAS
    const T0 = topoCartao('cana'), c = cam.position, kz = (MURO_FRENTE - c.z) / (T0.z - c.z), yA = (MURO_TOPO + AMEIA_TOPO) / 2;
    if (kz > 1) { cam.position.y = (yA - T0.y * kz) / (1 - kz); cam.updateMatrixWorld(true); } }
  if (T === 'abracoCabecas' && em('02')) { ESC.servo = 1; abraco('anc2', 'servo', SEG.servo[0], SEG.servo[1], 1, 1, { e: 'alegre' }, { e: 'alegre' }, ambiente(AMB.cafar)); }
  if (T === 'bracoSome' && em('16') && Pp && t > 40.5) Pp.semBraco = 'd';
  if (T === 'maoMesa' && em('08') && Pp) Object.assign(Pp.arms, maoNoB('paulo', 1, V3(ESCR.x - 0.1, ESCR_H - 0.3, PQ[1])));
  if (T === 'maoSalta' && em('16') && Pp && Math.round(t * 30) === 1215) { const [u, v] = bracoPos(Pp.arms, 1).mao, sp = (uu) => { const P = poseCartao('paulo', uu, v), q = proj(P.x, P.y, P.z); return (q[0] + 1) / 2 * W; }, pxU = Math.abs(sp(u + 10) - sp(u)) / 10;
    Object.assign(Pp.arms, ikRamo(1, u - 0.052 * W / pxU, v, ramoDe(Pp.arms, 1))); }   // um quadro com a mão 5,2% da largura para o lado (limiar 5%)
  if (T === 'pupilaAlta' && em('15') && Fi) Fi.cima = 0.31;   // limiar 0,3
  if (T === 'penaSome' && em('16') && Math.round(t * 30) === 1212) PENA.visible = false;   // UM quadro sem a pena
  if (T === 'tinteiroOculto' && em('16') && t > 40.5 && TINT_M) {
    for (let dx = 0; dx < 0.5; dx += 0.004) { TINT_M.position.x = TINT.x + dx; TINT_M.updateMatrixWorld(true); if (tinteiroVisto() < 0.5) break; } }
  if (T === 'antebracoCoberto' && em('08') && Pp && t > 18.0) { const Pc = uvVis('paulo', PRANCHA.localToWorld(V3(-0.21, 0.035, 0.17))); let ok = false;
    for (let du = 20; du <= 160 && !ok; du += 10) for (let v = Pc[1] - 30; v < Pc[1] + 80; v += 1) { Object.assign(Pp.arms, ikBaixo(1, Pc[0] + du, v)); if (antebracoVisto('paulo', 1) < 0.5) { ok = true; break; } } }
  if (T === 'luzVazia' && em('14') && t > 36.4) { luzSobre(CIL_A, POCA_A, 1); CIL_A.G.position.set(cards.cana.m.position.x, 4.5, cards.cana.m.position.z - 0.3); const m = cards.cana.m,   /* uma coluna acesa a 1,03 meia-largura à ESQUERDA de cana (a da ponta) */ a = yawDe(m), y = m.position.y + 0.9, rx = V3(1, 0, 0).applyQuaternion(cam.quaternion); rx.y = 0; rx.normalize();
    for (let i = 0; i < 6; i++) { const cx = proj(m.position.x, y, m.position.z)[0], hw = Math.abs(proj(m.position.x + 0.45 * m.scale.x * Math.cos(a), y, m.position.z - 0.45 * m.scale.x * Math.sin(a))[0] - cx), lx = proj(CIL_A.G.position.x, y, CIL_A.G.position.z)[0];
      const dC = cam.position.distanceTo(V3(CIL_A.G.position.x, y, CIL_A.G.position.z)), wM = 2 * dC * Math.tan(cam.fov * Math.PI / 360) * W / H; CIL_A.G.position.addScaledVector(rx, (cx - 1.03 * hw - lx) / 2 * wM); } }
  if (T === 'penaLonge' && em('01') && _pena === 'mao') { const ry = V3(0, 1, 0).applyQuaternion(cam.quaternion); let n = 0; while (penaFolhaD() <= 0.025 && n++ < 400) { PENA.position.addScaledVector(ry, 0.001); PENA.updateMatrixWorld(true); } }
  // a glória de feixes de 113 acesa no plano da luz PRECISA acusar (lia como sol)
  if (T === 'gloriaVolta' && em('14')) gloriaFeixes(1, cam.position.z + 46, 1);
  // K5 · o rosto erguido para a luz (15, filha): ergue 1 / cabeça −9 PRECISA falhar; o ergue que dá 14,9% falha e o que dá 15,0% passa; e o contraluz a 0,49 em "dia" falha
  if (T === 'olhaR1' && em('15') && Fi && t >= 37.76) { Fi.ergue = 1; Fi.cabeca = -9; }
  if ((T === 'olhaBaixo' || T === 'olhaLimite') && em('15') && Fi && t >= 37.76) { const alvo = T === 'olhaBaixo' ? 0.149 : 0.150; let a = 0, b = 3;
    for (let i = 0; i < 60; i++) { const m = (a + b) / 2; Fi.ergue = m; if (rostoErguido('filha') >= alvo) b = m; else a = m; } Fi.ergue = b; }
  if (T === 'olhaSemLuz' && em('15') && t >= 37.76) _contra164 = { k: 0.49, quem: ['filha'] };
  // K7 · a luz encosta (14): a luz longe do grupo PRECISA acusar; a luz inteira × LUZ_F[0] PRECISA acusar e × LUZ_F[1] não pode acusar
  if (T === 'luzLonge' && em('14') && t > 36.4) { POOLS.p.forEach(m => m.visible = false); CIL_G.G.position.x += 2.5; POCA_G.position.x += 2.5; }
  if ((T === 'luzFraca' || T === 'luzFracaOk') && em('14') && t > 36.4) { const f = LUZ_F[T === 'luzFraca' ? 0 : 1];
    POOLS.p.forEach(m => { if (m.visible) m.material.opacity *= f; }); CIL_G.set(CIL_G.o * f); POCA_G.material.opacity *= f; }
  // ═════════ [171] os casos das regras próprias (K9–K13): um que PRECISA falhar e um no LIMITE EXATO que NÃO pode acusar ═════════
  // K9 · a cortina abre (07, k > 0,02) com d3 a 0,59 m (falha) e a 0,60 m (passa) da área que ela varre; e d3 do lado de FORA da porta (falha)
  if ((T === 'cortina59' || T === 'cortina60') && em('07') && _cortina && _cortina.k > 0.02) { const R = CORT_RET(); mv('d3', R[1] + (T === 'cortina59' ? 0.59 : 0.60), (R[2] + R[3]) / 2); }
  if (T === 'cortinaFora' && em('07') && _cortina && _cortina.k > 0.02) mv('d3', PQ171.x, PQ171.z - 0.5);
  // K10 · o toldo cai (10, k > 0) com merc a 0,59 m (falha) e a 0,60 m (passa) da área dele
  if ((T === 'toldo59' || T === 'toldo60') && em('10') && _toldo && _toldo.k > 0.001) { const R = TOLDO_RET(); mv('merc', R[1] + (T === 'toldo59' ? 0.59 : 0.60), (R[2] + R[3]) / 2); }
  // K11 · a grávida (11): rosto de angústia (falha) e o de surpresa 'choque' (o limite: passa); sem a barriga (falha);
  //   a mão direita levada pela reta a partir do centro da barriga até naBarriga logo ACIMA de 1 (falha) e logo abaixo / igual a 1 (passa)
  if (T === 'gravidaDor' && em('11') && A1 && t >= 26.84) A1.e = 'angustia';
  if (T === 'gravidaChoque' && em('11') && A1 && t >= 26.84) A1.e = 'choque';
  if (T === 'gravidaSemBarriga' && em('11') && A1 && t >= 26.84) A1.barriga = false;
  if ((T === 'gravidaMaoFora' || T === 'gravidaMaoLimite') && em('11') && A1 && t >= 26.84) { const th = 0.35, f = s => { Object.assign(A1.arms, ikBaixo(1, 300 + 148 * s * Math.cos(th), 660 + 128 * s * Math.sin(th))); const [u, v] = bracoPos(A1.arms, 1).mao; return naBarriga(u, v); };
    const [a, b] = bissecta(f, 1 + 1e-9, 0.5, 1.6); f(T === 'gravidaMaoFora' ? b : a); }   // o mesmo limiar da K11 (> 1 + 1e-9 acusa)
  // K12 · quem vigia (18): olho semiaberto (falha), piscada (falha), inclinado 3,01° (falha) e 3,00° (passa)
  if (T === 'vigiaSono' && em('18') && Am) Am.e = 'semi';
  if (T === 'vigiaPisca' && em('18') && Am && Math.abs(t - 45.2) < 0.05) Am.blink = true;
  if ((T === 'vigiaLean301' || T === 'vigiaLean300') && em('18') && Am) Am.lean = T === 'vigiaLean301' ? 3.01 : 3.00;
  // K13 · o catre (17): encolhido até quem dorme ocupar logo abaixo de 15% (falha) e logo acima / igual (passa)
  if ((T === 'catrePequeno' || T === 'catreLimite') && em('17') && CAMA2D.m.visible) { cam.updateMatrixWorld(true); const s0 = CAMA2D.m.userData.s171 || (CAMA2D.m.userData.s171 = CAMA2D.m.scale.clone()), f = m =>   /* a escala ORIGINAL do catre (o desenho do catre fica em cache: a 2ª chamada no mesmo quadro já o acharia encolhido) */ { CAMA2D.m.scale.copy(s0).multiplyScalar(m); CAMA2D.m.updateMatrixWorld(true); return altObj([CAMA2D.m]); };
    const [a, b] = bissecta(f, T === 'catrePequeno' ? 0.15 - 1e-9 : 0.15, 0.2, 1.0); f(T === 'catrePequeno' ? a : b); }   // falha: logo abaixo de 0,15 − 1e-9 (o limiar da K13); limite: exatamente ≥ 15,0%
  // K14 · [171 r2] ARESTA DE CENÁRIO JUNTO AO TOPO DA CABEÇA (regras 109/139):
  //   vergaR1 (13): o enquadramento REPROVADO na r1 (a família no arranjo de r1 e a câmera de baixo, a 0,25 m) PRECISA acusar a verga na cabeça de am1
  if (T === 'vergaR1' && em('13')) { const F = { am1: [CAX - 0.4, -0.6], filha: [CAX + 0.42, 0.75], cana: [CAX + 1.18, -0.6] }; for (const k in F) mv(k, ...F[k]);
    const al = [CAX + 0.94, 1.25, -0.5]; camMove(t, 30.66, 34.58, pos(al, 4, 6.3, -1.0), pos(al, 3, 6.15, -1.0), al, al, 44); cam.updateMatrixWorld(true); }
  //   verga299 / verga300 (07): d3 na frente da porta e a câmera subindo/descendo (bissecção) até a verga ficar a 2,99% (falha) e a 3,00% (passa) da altura acima do topo
  if ((T === 'verga299' || T === 'verga300') && em('07')) { mv('d3', PQ171.x + 0.1, PQ171.z + 1.7); const f = cy => { cam.position.y = cy; cam.updateMatrixWorld(true); const g = arestaGap('d3'); return !g || !g.h || g.h.nome !== 'verga' ? NaN : g.h.gap === Infinity ? -1 : g.h.gap; };
    const y0 = cam.position.y, alvo = T === 'verga299' ? 0.0299 : 0.0300, [a, b] = bissecta(f, alvo, y0 - 1.0, y0 + 2.0); f(T === 'verga299' ? a : b); }
  //   prat299 / prat300 (13): cana logo abaixo da PRATELEIRA da lamparina e a câmera em bissecção até a prateleira ficar a 2,99% (falha) e a 3,00% (passa) acima do topo
  if ((T === 'prat299' || T === 'prat300') && em('13')) { mv('cana', LAMP171.x, -1.6); mv('am1', CAX + 2.3, 0.2); mv('filha', CAX + 2.9, 0.9);   /* os outros dois longe da prateleira */ const f = cy => { cam.position.y = cy; cam.updateMatrixWorld(true); const g = arestaGap('cana'); return !g || !g.h || g.h.nome !== 'prateleira' ? NaN : g.h.gap === Infinity ? -1 : g.h.gap; };
    const y0 = cam.position.y, alvo = T === 'prat299' ? 0.0299 : 0.0300, [a, b] = bissecta(f, alvo, y0 - 3.0, y0 + 1.0); f(T === 'prat299' ? a : b); }
  //   batente199 / batente200 (07): d3 à direita da porta, andando em x (bissecção) até o lado do batente que sobe acima da cabeça ficar a 1,99% (falha) e a 2,00% (passa)
  //   da largura do contorno dela (regra 109: < 2% = fio de marionete)
  if ((T === 'batente199' || T === 'batente200') && em('07')) { const z = PQ171.z + 1.2, f = x => { mv('d3', x, z); const g = arestaGap('d3'); return !g || !g.v || g.v.nome !== 'batente' ? NaN : g.v.gap; };
    const alvo = T === 'batente199' ? 0.0199 : 0.0200, [a, b] = bissecta(f, alvo, PQ171.x + 0.45, PQ171.x + 1.6); f(T === 'batente199' ? a : b); }
  // K15 · [171 r2b] a banca do 10 inteira, a ≥ 5% da largura das bordas de lado:
  //   bancaR1: a banca LARGA de r1 (1,82 m, escala 1/BANCA_F em volta de BAX) com a câmera de r1 PRECISA acusar (era a ponta esquerda em x −1,33);
  //   banca499 / banca500: a câmera anda de LADO (bissecção) até a ponta da banca ficar a 4,99% (falha) e a 5,00% (passa) da borda
  if (T === 'bancaR1' && em('10')) { BANCA171.scale.x = 1 / BANCA_F; BANCA171.position.x = BAX * (1 - 1 / BANCA_F); BANCA171.updateMatrixWorld(true); mv('merc', BAX + 2.2, 0.0);
    const al = [BAX + 1.2, 1.1, -1.0]; camMove(t, 21.40, 25.00, pos(al, 18, 7.1, -0.45), pos(al, 17, 7.0, -0.45), al, al, 44); cam.updateMatrixWorld(true); }
  if ((T === 'banca499' || T === 'banca500') && em('10')) { cam.updateMatrixWorld(true); const P0 = cam.position.clone(), R = V3(1, 0, 0).applyQuaternion(cam.quaternion);
    const f = s => { cam.position.copy(P0).addScaledVector(R, -s); cam.updateMatrixWorld(true); const m = margemTransf(); return m ? m.mx : NaN; };
    const alvo = T === 'banca499' ? 0.0499 : 0.0500, [a, b] = bissecta(f, alvo, -0.6, 0.3); f(T === 'banca499' ? a : b); }
  // K16 · [171 r3] SALTO DE POSE num quadro (regra 2): o código REPROVADO na r2 PRECISA acusar —
  //   voltaR2 / voltaR2b / voltaR2c: a volta do tinteiro antiga (o fim em ikRamo(1, 421, 689, −1) e o salto para SOLTO_O em k = 1) no 03, no 05 e no 12;
  //   queixoR2: o queixo da grávida com o limiar antigo (0,15 · km · (t < 26,84 ? 1 : 0)) no 11. O LIMITE EXATO (salto301/300, piso301/300) fica na própria K16
  if (T.startsWith('voltaR2') && Pp && (em('03') || em('05') || em('12'))) { const [a, b] = em('03') ? [5.0, 5.6] : em('05') ? [9.15, 9.75] : [29.27, 29.85];
    const k = sm(clamp((t - a) / (b - a))); if (k > 0) { let P = SOLTO_O; if (k < 1) { const Wv = [bracoPos({ ...SOLTO_O, ...maoNoB('paulo', 1, tintW()) }, 1).mao, [450, 560], [421, 689]], x = k * 2, j = Math.min(Math.floor(x), 1), f = x - j;
      P = { ...SOLTO_O, ...ikRamo(1, Wv[j][0] + (Wv[j + 1][0] - Wv[j][0]) * f, Wv[j][1] + (Wv[j + 1][1] - Wv[j][1]) * f, -1) }; } Object.assign(Pp.arms, { armR: P.armR, bendR: P.bendR }); } }
  if (T === 'queixoR2' && em('11') && A1) A1.queixo = 0.15 * ease(t, 26.0, 26.5) * (t < 26.84 ? 1 : 0);
}
