let LUZ_F = [0.60, 0.64];   // [176] calibrado no 05 (11,4–11,8 s; × 0,50 → 32,6, × 0,35 → 22,8): o 1º PRECISA falhar (o lado mais fraco clareia < 40) e o 2º não pode acusar
let _brancoT = null, _cinzaT = null;
// [171] bissecção genérica: acha m em [a, b] onde f(m) cruza o alvo; devolve [abaixo, acima] (f crescente em m)
function bissecta(f, alvo, a, b, n = 50) { for (let i = 0; i < n; i++) { const m = (a + b) / 2; if (f(m) >= alvo) b = m; else a = m; } return [a, b]; }
// [176] o "momento" da regra: as variáveis de teste das regras próprias são ajustadas ANTES do render (testePre), o resto depois (testeQuebra)
function testePre176(T) {
  if (T === 'pocaGrande') { POCA176_C = [MMX, -27]; POCA176_R = [9, 26]; }   // [c9] K27b: a poça GRANDE da r2 (o chão inteiro clareia por igual) PRECISA acusar
  if (T === 'luzDentro') LUZ176_Y0 = 4;   // [c9] 4 m: abaixo da borda de cima na distância da lenha        // K17: a frente da luz começa DENTRO do quadro do 15
  if (T === 'fogoAntes') FOGO_T0 = FAISCA_T0 + FAISCA_V - 2 / 30;   // K19: a 1ª chama aparece UM quadro antes da 1ª faísca chegar (falha)
  if (T === 'fogoNaHora') FOGO_T0 = FAISCA_T0 + FAISCA_V - 1 / 30;  // K19: o LIMITE: a 1ª chama aparece no MESMO quadro em que ela chega (passa)
  if (T === 'manchaSangue') { MANCHA_COR = '#795050'; MANCHA_M.material.map = manchaTx(MANCHA_COR); }   // K20: r − max(g, b) = 121 − 80 = 41 (> 40: falha)
  if (T === 'folhaContorno') { contorno(FOLHA176, 0.002); FOLHA_GIRO_VELHO = true; }   // K24: o casco de contorno e o giro da r1 de volta (a placa preta): PRECISA acusar
  if (T === 'beiralVolta') ISA07_YAW = [12, 9];   // K25: a câmera do 07 da r1 (o beiral solto na borda esquerda): PRECISA acusar
  if (T === 'manchaLimite') { MANCHA_COR = '#785050'; MANCHA_M.material.map = manchaTx(MANCHA_COR); }   // K20: 120 − 80 = 40 (o limite: passa)
}
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const Pi = _pose.isaias, Am = _pose.am1, Ca = _pose.cana, D5 = _pose.d5, A1 = _pose.a1;
  // ═════════ os casos gerais herdados (110 … 171), com o estado forçado num plano DESTA história (a regra continua viva) ═════════
  //   mapa: o 16 de 171 (Paulo de perto, falando) → 18 entrega (Isaías de perto); o 06 (rua com três) → 02 largado (am1, cana, d5); o 01 (o citado) → 01 falando;
  //   o 20 → 24 admite; o 17→18 (a mesma pessoa nos dois planos) → 12 dominou → 13 chamado (am1) e 04 vira → 05 pai (Isaías); a luz (14/15) → 05 pai e 28 pedindo
  if (T === 'cortado' && em('18')) { cards.isaias.m.position.x -= 1.0; cards.isaias.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('18') && Pi) Object.assign(Pi.arms, ikRamo(-1, 330, 640, -1), ikRamo(1, 270, 640, 1));
  if (T === 'quadril' && em('18') && Pi) Object.assign(Pi.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('18') && Pi && t > 41.5) { Object.assign(Pi.arms, ikRamo(1, 430, 600, 1)); if (Math.round(t * 30) % 2) Object.assign(Pi.arms, ikRamo(1, 430, 600, -1)); }
  if (T === 'piscaChave' && em('18') && Pi && Math.abs(t - 41.4) < 0.05) Pi.blink = true;   // "entrega" (41,28–41,60) é palavra-chave
  if (T === 'fala' && em('18')) _falaErr.push('fala(falaTriste ↔ alegre)');
  if (T === 'brilho' && em('27')) { hemi.intensity *= 1 + 4 * ease(t, 61.0, 61.3); key.intensity *= 1 + 4 * ease(t, 61.0, 61.3); }
  if (T === 'brilhoCorte' && em('04')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('02')) camAt([RX + 1.1, 0.6, 1.0], [RX + 1.1, 0.3, -2.2], 40, false);
  if (T === 'palmaVertical' && em('18') && Pi) Pi.palmas = 'e';
  if (T === 'fatia' && em('02') && cards.d5.m.visible) { _foco = _foco.filter(k => k !== 'd5'); _grupo = null; cards.d5.m.position.x += 0.75; cards.d5.m.updateMatrixWorld(); }
  if (T === 'maosDadas' && em('02')) { const a = _maos.am1, b = _maos.cana; if (a && b) { a[1].y = Math.max(a[1].y, 0.9); b[0] = V3(a[1].x + 0.03, a[1].y, a[1].z); } }
  if (T === 'maoCabeca' && em('02') && Am) { const P = cards.cana.m.position; mv('am1', P.x - 0.7, P.z); Object.assign(Am.arms, ikRamo(1, 610, 330, 1)); }
  if (T === 'bracoT' && em('18') && Pi) Object.assign(Pi.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('02')) cards.cana.m.visible = false;
  if (T === 'ceuFaixa' && em('02')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('18') && Pi) { Object.assign(Pi.arms, ikRamo(1, 340, 470, 1)); Pi.palmas = 'd'; Pi.palmasK = 1; }
  if (T === 'altZero' && em('18')) _alt = 0;
  if (T === 'figRosto' && em('01') && cards.am1.m.visible) { const F = rostoCartao('isaias'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) + 3.0); mv('am1', Q.x, Q.z); }
  if (T === 'jumpCut' && em('05') && t < 10.3) closeAt(ISA, t, -7, 3.2, 1.25, 36, -0.45);   // a câmera do FIM do 04 no começo do 05 (Isaías nos dois)
  if (T === 'maoCai' && em('12') && Am && t > 28.6) Object.assign(Am.arms, ikRamo(-1, 160, 470, -1));   // a mão de am1 ERGUIDA no fim do 12 (no 13 ela está solta)
  if (T === 'jumpCut78' && em('05') && t < 10.3) closeAt(ISA, t, -7.6, 3.3, 1.25, 36, -0.45);   // QUASE a câmera do fim do 04
  if (T === 'poseSalta' && em('13') && Am && t < 29.2) Object.assign(Am.arms, ikRamo(-1, 250, 600, -1), ikRamo(1, 350, 600, 1));   // am1 entra no 13 com as mãos juntas (no 12 estão soltas)
  if (T === 'surge' && em('02') && t < 2.5 && cards.d5.m.visible) cards.d5.m.visible = false;
  if (T === 'citadoEscondido' && em('01')) { const F = rostoCartao('isaias'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d4', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'rostoFig' && em('01') && cards.am1.m.visible) { const F = frente(rostoCartao('am1'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('01') && cards.am1.m.visible) cards.am1.m.material.opacity = 0.5;
  if (T === 'tinge' && em('24') && cards.isaias.m.visible) cards.isaias.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 55.0, 55.7)));
  if (T === 'tingeVira' && em('15') && cards.d3.m.visible) cards.d3.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 34.05, 34.4)));   // [c10] a cor do rosto NA VIRADA para a esquerda (gira < 0) PRECISA acusar
  if (T === 'tingeCorte' && em('13') && cards.am1.m.visible) cards.am1.m.material.color.set('#7a6a70');
  if (T === 'maoBarba' && em('18') && Pi) Object.assign(Pi.arms, ikRamo(1, 440, 360, ramoDe(Pi.arms, 1)));
  if (T === 'cabeca12' && em('02') && cards.d5.m.visible) { const P = cards.cana.m.position; mv('d5', P.x + 0.3, P.z - 0.05); }
  if (T === 'rostoTodos' && em('01') && cards.am1.m.visible) { const F = rostoCartao('isaias'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) + 1.2); mv('am1', Q.x, Q.z); }
  if (T === 'olhar' && em('04') && Pi) { Pi.look = 0; Pi.cabeca = 0; }   // "vira" (o _olhar do 04)
  if (T === 'sentado' && em('09') && D5) D5.sd = 1;
  if (T === 'figuraLuz' && em('18') && Pi) Pi.luz = true;
  if (T === 'letra' && em('18') && Pi) Pi.decreto = true;
  if (T === 'maoMeio' && em('18') && Pi && t > 41.0) Object.assign(Pi.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  if (T === 'luzAntes' && em('01')) contraluz('isaias', 1);
  if (T === 'peitoBaixo' && em('19') && Am && t > 44.5) { _maoPeito = { k: 'am1', desde: 44.5 }; Object.assign(Am.arms, ikRamo(-1, 262, 560, -1)); }
  if (T === 'gola' && em('19') && Am && t > 44.5) { _maoPeito = { k: 'am1', desde: 44.5 }; Object.assign(Am.arms, ikBaixo(-1, 285, 457)); }
  if (T === 'barbaPerto' && em('18') && Pi) Object.assign(Pi.arms, ikBaixo(-1, 262, 478));
  if (T === 'cabeloMao' && em('21') && A1) { Object.assign(A1.arms, ikBaixo(-1, 120, 470), ikBaixo(1, 480, 470)); A1.concha = true; }
  if (T === 'maoEncosta' && em('02') && Am) { const P = cards.cana.m.position; mv('am1', P.x - 0.62, P.z); Object.assign(Am.arms, ikRamo(1, 540, 560, 1)); }
  if (T === 'bordaV10' && em('02') && cards.d5.m.visible) { const q = V3(0.92, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.d5.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('d5', P.x - 0.05, cards.d5.m.position.z); }
  if (T === 'sentadoFrente' && em('24') && Pi) Pi.sd = 1;
  if (T === 'arcoCabeca' && em('02')) {   // a câmera SOBE até o raio câmera → rosto de cana bater no meio do vão do portão, e o portão vem para trás dela
    const F = rostoCartao('cana'), c = cam.position, gz = ARCOS_H[0][1], kz = (gz - c.z) / (F.z - c.z);
    if (kz > 1) { cam.position.y = (1.4 - F.y * kz) / (1 - kz); cam.updateMatrixWorld(true); const Xh = c.x + (F.x - c.x) * kz;
      scene.traverse(m => { if (m.isMesh && !m.userData.arcoMov && m.material && m.material.color && m.material.color.getHex() === 0x4a3020 && Math.abs(m.position.x - GX_H) < 1.5) { m.position.x += Xh - GX_H; m.userData.arcoMov = true; m.updateMatrixWorld(true); } }); ARCOS_H[0][0] = Xh; } }
  if (T === 'arcoForaPlano' && em('18')) arcoIris(1);
  if (T === 'luzFora' && em('02')) contraluz('am1', 1);
  if (T === 'faixaMuro' && em('02') && cards.cana.m.visible && _juntasMuro.length) {
    { const T0 = topoCartao('cana'), c = cam.position, kz = (MURO_FRENTE - c.z) / (T0.z - c.z); if (kz > 1) { cam.position.y = (MURO_TOPO * 0.5 - T0.y * kz) / (1 - kz); cam.updateMatrixWorld(true); } }
    const T0 = topoCartao('cana'), dir = T0.clone().sub(cam.position), Xh = cam.position.x + dir.x * (MURO_FRENTE - cam.position.z) / dir.z;
    const j = _juntasMuro.reduce((a, x) => Math.abs(x - Xh) < Math.abs(a - Xh) ? x : a), dx = Xh - j;
    if (Math.abs(dx) > 1e-6) { MURO_M.forEach(m => { m.material.map.offset.x -= dx / (MURO_L / 3); }); for (let i = 0; i < _juntasMuro.length; i++) _juntasMuro[i] += dx; } }
  if (T === 'ameiaCabeca' && em('02')) {   // a CÂMERA desce até o raio câmera → topo da cabeça de cana bater na muralha na altura das AMEIAS
    const T0 = topoCartao('cana'), c = cam.position, kz = (MURO_FRENTE - c.z) / (T0.z - c.z), yA = (MURO_TOPO + AMEIA_TOPO) / 2;
    if (kz > 1) { cam.position.y = (yA - T0.y * kz) / (1 - kz); cam.updateMatrixWorld(true); } }
  if (T === 'abracoCabecas' && em('02')) { const P = cards.cana.m.position; ESC.d5 = 1; abraco('am1', 'd5', P.x - 0.4, P.z, 1, 1, { e: 'alegre' }, { e: 'alegre' }, ambiente(AMB.cafar)); }
  if (T === 'bracoSome' && em('18') && Pi && t > 41.5) Pi.semBraco = 'd';
  if (T === 'maoSalta' && em('18') && Pi && Math.round(t * 30) === 1245) { const [u, v] = bracoPos(Pi.arms, 1).mao, sp = (uu) => { const P = poseCartao('isaias', uu, v), q = proj(P.x, P.y, P.z); return (q[0] + 1) / 2 * W; }, pxU = Math.abs(sp(u + 10) - sp(u)) / 10;
    Object.assign(Pi.arms, ikRamo(1, u - 0.052 * W / pxU, v, ramoDe(Pi.arms, 1))); }   // um quadro com a mão 5,2% da largura para o lado (limiar 5%)
  if (T === 'pupilaAlta' && em('28') && Pi && t > 64.7) Pi.cima = 0.31;   // limiar 0,3
  if (T === 'luzVazia' && em('05') && t > 11.0) { const m = cards.isaias.m,   /* a coluna a 1,03 meia-largura à ESQUERDA de Isaías */ a = yawDe(m), y = m.position.y + 0.9, rx = V3(1, 0, 0).applyQuaternion(cam.quaternion); rx.y = 0; rx.normalize();
    for (let i = 0; i < 6; i++) { const cx = proj(m.position.x, y, m.position.z)[0], hw = Math.abs(proj(m.position.x + 0.45 * m.scale.x * Math.cos(a), y, m.position.z - 0.45 * m.scale.x * Math.sin(a))[0] - cx), lx = proj(CIL_G.G.position.x, y, CIL_G.G.position.z)[0];
      const dC = cam.position.distanceTo(V3(CIL_G.G.position.x, y, CIL_G.G.position.z)), wM = 2 * dC * Math.tan(cam.fov * Math.PI / 360) * W / H; CIL_G.G.position.addScaledVector(rx, (cx - 1.03 * hw - lx) / 2 * wM); } CIL_G.G.updateMatrixWorld(true); }
  // a glória de feixes de 113 acesa no plano da luz PRECISA acusar (lia como sol)
  if (T === 'gloriaVolta' && em('05')) gloriaFeixes(1, cam.position.z + 46, 1);
  // K5 · o rosto erguido para a luz (28, Isaías): ergue 1 / cabeça −9 PRECISA falhar; o ergue que dá 14,9% falha e o que dá 15,0% passa; e o contraluz a 0,49 falha
  if (T === 'olhaR1' && em('28') && Pi && t >= 65.6) { Pi.ergue = 1; Pi.cabeca = -9; }
  if ((T === 'olhaBaixo' || T === 'olhaLimite') && em('28') && Pi && t >= 65.6) { const alvo = T === 'olhaBaixo' ? 0.149 : 0.150; let a = 0, b = 3;
    for (let i = 0; i < 60; i++) { const m = (a + b) / 2; Pi.ergue = m; if (rostoErguido('isaias') >= alvo) b = m; else a = m; } Pi.ergue = b; }
  if (T === 'olhaSemLuz' && em('28') && t >= 65.6) _contra164 = { k: 0.49, quem: ['isaias'] };
  // K7 · a luz encosta (05): a luz longe de Isaías PRECISA acusar; a luz inteira × LUZ_F[0] PRECISA acusar e × LUZ_F[1] não pode acusar
  if (T === 'luzLonge' && em('05') && t > 11.0) { POOLS.p.forEach(m => m.visible = false); CIL_G.G.position.x += 2.5; POCA_G.position.x += 2.5; CIL_G.G.updateMatrixWorld(true); }
  if ((T === 'luzFraca' || T === 'luzFracaOk') && em('05') && t > 11.0) { const f = LUZ_F[T === 'luzFraca' ? 0 : 1];
    POOLS.p.forEach(m => { if (m.visible) m.material.opacity *= f; }); CIL_G.set(CIL_G.o * f); POCA_G.material.opacity *= f; }
  // K15 · o objeto que se transforma (os montes do 15) inteiro, a ≥ 5% da largura: a câmera anda de LADO (bissecção) até a ponta ficar a 4,99% (falha) e a 5,00% (passa)
  if ((T === 'montes499' || T === 'montes500') && em('15')) { cam.updateMatrixWorld(true); const P0 = cam.position.clone(), R = V3(1, 0, 0).applyQuaternion(cam.quaternion);
    const f = s => { cam.position.copy(P0).addScaledVector(R, -s); cam.updateMatrixWorld(true); const m = margemTransf(); return m ? m.mx : NaN; };
    const alvo = T === 'montes499' ? 0.0499 : 0.0500, [a, b] = bissecta(f, alvo, -6, 2); f(T === 'montes499' ? a : b); }
  // K16 · SALTO DE POSE: a troca de pose por LIMIAR (as mãos de Isaías vão de soltas à concha num quadro, em 41,5 s) PRECISA acusar; o limite exato fica na própria K16
  if (T === 'poseLimiar' && em('18') && Pi) Object.assign(Pi.arms, t >= 41.5 ? ikRamo(1, 460, 560, 1) : SOLTO_O);
  // ═════════ [176] os casos das regras próprias (K17–K23): um que PRECISA falhar e um no LIMITE EXATO que não pode acusar ═════════
  // R20 [176] (a luz sobre o OBJETO declarado): a coluna do monte deslocada de lado 1,03 meia-largura do pico (falha) e 1,00 (o limite: passa)
  if ((T === 'luzAlvoFora' || T === 'luzAlvoLimite') && (em('15') || em('16')) && _luzAlvo && t > 34.5) { const A = _luzAlvo, rr = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), f = T === 'luzAlvoFora' ? 1.03 : 1.0;
    for (const k of ['anc1', 'd3']) if (cards[k]) cards[k].m.visible = false;   /* [v181 r3 · c10] o povo fora (nos DOIS casos): só o ramo do ALVO da R20 decide (com a coluna na lenha, d3 a 0,92 m recebia a luz deslocada) */
    const cx = proj(A.x, A.y, A.z)[0], hw = Math.abs(proj(A.x + rr.x * A.r, A.y, A.z + rr.z * A.r)[0] - cx); let s = 0;
    for (let i = 0; i < 40; i++) { CIL176.G.position.set(A.x + rr.x * s, CIL176.G.position.y, A.z + rr.z * s); CIL176.G.updateMatrixWorld(true); const lx = proj(CIL176.G.position.x, A.y, CIL176.G.position.z)[0]; s += (f * hw - (lx - cx)) / hw * A.r * 0.9; }
    CIL176.G.position.set(A.x + rr.x * s, CIL176.G.position.y, A.z + rr.z * s); CIL176.G.updateMatrixWorld(true); }
  // K17 · a luz que desce: começa DENTRO do quadro (luzDentro, falha); desce só 14,99% (falha) e 15,00% (passa) — a câmera sobe/desce (bissecção) até o pico ficar a essa distância
  //   da borda de cima (a frente começa acima dela)
  if ((T === 'desce1499' || T === 'desce1500') && em('15') && _luzDesce) { const L = _luzDesce, alvo = T === 'desce1499' ? 0.1499 : 0.1500, P0 = cam.position.clone(), R = V3(0, 1, 0);
    const f = s => { cam.position.copy(P0).addScaledVector(R, s); cam.updateMatrixWorld(true); const q0 = proj(L.x, L.yb0, L.z), qp = proj(L.x, L.yPico, L.z); return (Math.min(1, q0[1]) - qp[1]) / 2; };
    const [a, b] = bissecta(f, alvo, -40, 40); f(T === 'desce1499' ? a : b); }
  // K18 · as pedras: um cartão (d4) a 7,99 m (falha) e a 8,00 m (passa) da pedra mais perto, no 15, enquanto elas rolam
  if ((T === 'pedraPerto' || T === 'pedraLimite') && em('15') && _pedras && t > 35.0) { const P = _pedras.ps[0].position, d = T === 'pedraPerto' ? 7.99 : 8.0; pessoa('d4', P.x - d, P.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  // K19 · o fogo pequeno na palavra: as chamas encolhidas até 9,99% da altura (falha) e 10,00% (passa)
  if ((T === 'fogoPequeno' || T === 'fogoLimite') && em('16') && _fogo176 && t >= 37.52) { const s0 = CHAMAS176.map(m => m.scale.clone()), alvo = T === 'fogoPequeno' ? 0.0999 : 0.1000;
    const f = k => { CHAMAS176.forEach((m, i) => { m.scale.copy(s0[i]).multiplyScalar(k); m.updateMatrixWorld(true); }); return altObj(CHAMAS176); };
    const [a, b] = bissecta(f, alvo, 0.05, 1.0); f(T === 'fogoPequeno' ? a : b); }
  // K20 · a túnica cortada pela borda: a câmera anda de lado até a túnica ficar a 4,99% (falha) e a 5,00% (passa) da borda
  if ((T === 'tunica499' || T === 'tunica500') && em('21') && _mancha) { cam.updateMatrixWorld(true); const P0 = cam.position.clone(), R = V3(1, 0, 0).applyQuaternion(cam.quaternion);
    const f = s => { cam.position.copy(P0).addScaledVector(R, -s); cam.updateMatrixWorld(true); const c = caixaPlano176(TUN_M); return Math.min(c.mx, c.my); };
    const alvo = T === 'tunica499' ? 0.0499 : 0.0500, [a, b] = bissecta(f, alvo, -1.5, 0); f(T === 'tunica499' ? a : b); }
  if (T === 'tunicaCor' && em('21') && _mancha) _mancha.fundo = ELENCO.a1.manto;   // a túnica da cor da roupa dela (regra 55: falha)
  // K21 · a folha: levada só 33,32% (falha) e 33,34% (passa) até o fim de "vento" — a amplitude do vento em bissecção; e a folha saindo pela borda (falha)
  if ((T === 'folha3332' || T === 'folha3334') && em('23') && _folha && t >= K21_T) { const alvo = T === 'folha3332' ? 0.3332 : 0.3334, a0 = _folha.a;
    const f = amp => { FOLHA_AMP = amp; folhaVento(t); const a = proj(_folha.P0.x, _folha.P0.y, _folha.P0.z), b = proj(_folha.P.x, _folha.P.y, _folha.P.z); return Math.abs(b[0] - a[0]) / 2; };
    const [a, b] = bissecta(f, alvo, 0.05, 0.6); f(T === 'folha3332' ? a : b); }
  if (T === 'folhaFora' && em('23') && _folha && t > 53.5) { FOLHA_AMP = 0.6; folhaVento(t); }
  // K22 · o caminho: no fim do 08 quem anda termina a 0,29 m (falha) e a 0,30 m (passa) da borda
  if ((T === 'caminho29' || T === 'caminho30') && em('08') && _saiCaminho && _saiCaminho.fim) { const z = _saiCaminho.borda + (T === 'caminho29' ? 0.29 : 0.30); mv('d4', cards.d4.m.position.x, z); _saiCaminho.z = z; }
  // K23 · a nuvem: deslocada de lado até a coluna passar 0,01% da largura fora dela (falha) e ficar exatamente na borda (passa); e a nuvem encostada na cabeça (falha)
  if ((T === 'nuvemFora' || T === 'nuvemLimite') && em('26') && _nuvemLuz && _nuvemLuz.o < 0.98) { const M = CIL_G.G.position, alvo = T === 'nuvemFora' ? -0.0001 : 0;
    const f = dx => { NUV176_DX = dx; nuvemEsconde(t, 58.75, 59.3, M, 2.5, M.z + CIL_G.r + 0.05); const cn = caixaObj176(NUV176), rr = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), C = CIL_G,
      a = SP176(V3(M.x - rr.x * C.r, 2.5, M.z - rr.z * C.r)), b = SP176(V3(M.x + rr.x * C.r, 2.5, M.z + rr.z * C.r)); return Math.min(Math.min(a[0], b[0]) - cn.x0, cn.x1 - Math.max(a[0], b[0])) / W; };
    const [a, b] = bissecta(s => -f(s), -alvo, 0, 2.0); f(T === 'nuvemFora' ? b : a); }
  if (T === 'nuvemCabeca' && em('26') && _nuvemLuz) { const M = CIL_G.G.position; nuvemEsconde(t, 58.75, 59.3, M, 1.95, M.z + CIL_G.r + 0.05); }
  // ═════════ [176 · etapa c] o LIMITE EXATO das partes das regras próprias que ainda não tinham par (regra 140): cada par = 1 caso logo do lado errado (PRECISA acusar) e 1 no limite (não pode acusar) ═════════
  //   limite176(f, alvo, a, b) → [s abaixo, s acima] com f(abaixo) < alvo ≤ f(acima), para f crescente OU decrescente em [a, b]
  const limite176 = (f, alvo, a, b, n = 60) => { const up = f(b) >= f(a); let lo = a, hi = b; for (let i = 0; i < n; i++) { const m = (lo + hi) / 2; if ((f(m) >= alvo) === up) hi = m; else lo = m; } return up ? [lo, hi] : [hi, lo]; };
  const camDesloca = (R, s, P0) => { cam.position.copy(P0).addScaledVector(R, s); cam.updateMatrixWorld(true); };
  // K17 (a) · a PONTA DE CIMA da coluna: a câmera sobe até a ponta ficar em y de NDC logo abaixo de 1 (dentro: falha) e em 1 + 1e-7 (fora: passa; a regra acusa y ≤ 1)
  if ((T === 'topoDentro' || T === 'topoLimite') && em('15') && _luzDesce && _luzDesce.o > 0.05) { const L = _luzDesce, P0 = cam.position.clone(), R = V3(0, 1, 0);
    const f = s => { camDesloca(R, s, P0); return proj(L.x, L.yTopo, L.z)[1]; }; const [a, b] = limite176(f, T === 'topoDentro' ? 1 : 1 + 1e-7, 0, 400); f(T === 'topoDentro' ? a : b); }   // a regra acusa y ≤ 1: o limite que passa fica 1e-7 acima (a 1ª posição FORA)
  // K17 (b) · a FRENTE da luz começa em y de NDC 0,9999 (dentro: falha) e em 1 (o limite: passa) — a câmera sobe até a frente baixar a esse ponto
  if ((T === 'frente9999' || T === 'frente10000') && em('15') && _luzDesce && _luzDesce.o > 0.05) { const L = _luzDesce, P0 = cam.position.clone(), R = V3(0, 1, 0);
    const f = s => { camDesloca(R, s, P0); return proj(L.x, L.yb0, L.z)[1]; }; const alvo = T === 'frente9999' ? 0.9999 : 1.0, [a, b] = limite176(f, alvo, 0, 60); f(T === 'frente9999' ? a : b); }
  // K18 (b) · as PEDRAS inteiras: a câmera anda de lado até a pedra mais perto da borda ficar a 2,99% (falha) e a 3,00% (passa)
  if ((T === 'pedraBorda299' || T === 'pedraBorda300') && em('15') && _pedras && t > 35.3) { cam.updateMatrixWorld(true); const P0 = cam.position.clone(), R = V3(1, 0, 0).applyQuaternion(cam.quaternion);
    const m = () => Math.min(..._pedras.ps.filter(p => visivel(p)).map(p => { const c = caixaObj176(p); return c ? c.mx : 1; }));
    const f = s => { camDesloca(R, s, P0); return m(); }, S = f(8) < f(-8) ? 8 : -8, alvo = T === 'pedraBorda299' ? 0.0299 : 0.0300, [a, b] = limite176(f, alvo, 0, S); f(T === 'pedraBorda299' ? a : b); }
  // K19 (b) · a ORIGEM (o pico) no quadro do fogo: a câmera anda de lado até o pico ficar em x de NDC 1 (fora: falha; a regra pede |x| < 1) e logo abaixo de 1 (o limite: passa)
  if ((T === 'origemFora' || T === 'origemLimite') && em('16')) { cam.updateMatrixWorld(true); const P0 = cam.position.clone(), R = V3(1, 0, 0).applyQuaternion(cam.quaternion);
    const f = s => { camDesloca(R, s, P0); return proj(PICO.x, PICO.y, PICO.z)[0]; }; const [a, b] = limite176(f, 1, 0, -40); f(T === 'origemFora' ? b : a); }
  // K20 (b) · a TÚNICA com ≥ 10% da altura: a câmera recua até ela ter 9,99% (falha) e 10,00% (passa)
  if ((T === 'tunicaPeq' || T === 'tunicaAlt10') && em('21') && _mancha) { cam.updateMatrixWorld(true); const P0 = cam.position.clone(), F = V3(0, 0, -1).applyQuaternion(cam.quaternion);
    const f = s => { camDesloca(F, s, P0); return caixaPlano176(TUN_M).alt; }; const alvo = T === 'tunicaPeq' ? 0.0999 : 0.1000, [a, b] = limite176(f, alvo, -40, 0); f(T === 'tunicaPeq' ? a : b); }
  // K20 (c) · a TÚNICA contra a roupa de a1: Δ luminância logo abaixo de 40 (falha) e ≥ 40 com a menor sobra possível em hex (o limite: passa)
  if ((T === 'tunicaCor3999' || T === 'tunicaCor4000') && em('21') && _mancha) { const L = lumHex176(ELENCO[_mancha.k].manto), dir = L + 40 <= 255 ? 1 : -1, hx = v => v.toString(16).padStart(2, '0');
    let abaixo = null, acima = null; for (let v = 0; v < 256; v++) for (let dr = -3; dr <= 3; dr++) for (let dg = -3; dg <= 3; dg++) for (let db = -3; db <= 3; db++) { const r = v + dr, g = v + dg, b = v + db; if ([r, g, b].some(c => c < 0 || c > 255)) continue;
      const c = '#' + hx(r) + hx(g) + hx(b), d = (lumHex176(c) - L) * dir; if (d < 0) continue; if (d < 40 && (!abaixo || d > abaixo[1])) abaixo = [c, d]; if (d >= 40 && (!acima || d < acima[1])) acima = [c, d]; }
    _mancha.fundo = (T === 'tunicaCor3999' ? abaixo : acima)[0]; }
  // K21 (a) · a FOLHA inteira: o vento mais forte até a folha ficar a 1,99% (falha) e a 2,00% (passa) da borda
  if ((T === 'folhaBorda199' || T === 'folhaBorda200') && em('23') && _folha && t > 53.5) { const alvo = T === 'folhaBorda199' ? 0.0199 : 0.0200;
    const f = amp => { FOLHA_AMP = amp; folhaVento(t); FOLHA176.updateMatrixWorld(true); const c = caixaPlano176(FOLHA176); return Math.min(c.mx, c.my); }; const [a, b] = limite176(f, alvo, 0.34, 0.8); f(T === 'folhaBorda199' ? a : b); }
  // K23 · a NUVEM inteira: a câmera desce até a nuvem ficar a 1,99% (falha) e a 2,00% (passa) da borda; e a nuvem baixa até 2,99% (falha) e 3,00% (passa) da altura acima da cabeça
  if ((T === 'nuvemBorda199' || T === 'nuvemBorda200') && em('26') && _nuvemLuz && NUV176.visible) { cam.updateMatrixWorld(true); const P0 = cam.position.clone(), R = V3(0, 1, 0).applyQuaternion(cam.quaternion), M = CIL_G.G.position;
    const f = s => { camDesloca(R, s, P0); nuvemEsconde(t, 58.75, 59.3, M, 2.5, M.z + CIL_G.r + 0.05); NUV176.updateMatrixWorld(true); const c = caixaObj176(NUV176); return Math.min(c.mx, c.my); };
    const alvo = T === 'nuvemBorda199' ? 0.0199 : 0.0200, [a, b] = limite176(f, alvo, 0, -6); f(T === 'nuvemBorda199' ? a : b); }
  if ((T === 'nuvemCab299' || T === 'nuvemCab300') && em('26') && _nuvemLuz && NUV176.visible) { const M = CIL_G.G.position;
    const f = y => { nuvemEsconde(t, 58.75, 59.3, M, y, M.z + CIL_G.r + 0.05); NUV176.updateMatrixWorld(true); const c = caixaObj176(NUV176); let d = 1e9; for (const k of Object.keys(cards)) if (cards[k].m.visible) d = Math.min(d, (SP176(topoCartao(k))[1] - c.y1) / H); return d; };
    const alvo = T === 'nuvemCab299' ? 0.0299 : 0.0300, [a, b] = limite176(f, alvo, 1.9, 3.2); f(T === 'nuvemCab299' ? a : b); }
  // X2 herdada (regra 77, mãos JUNTAS como pose > 6 quadros) com o ora que agora começa no meio do giro (juntaDe): am1 nas mãos postas SEM o ora por 7 quadros (falha) e por 6 (o limite: passa)
  //   [v181 r2 · construtor 4] am1 no 19 agora junta as mãos BAIXAS (juntaB, ORA_B em V: fora da X2, que só conta as duas mãos ERGUIDAS), então o par vai para a1 no 21,
  //   que ainda usa o juntaDe (mãos postas no peito com o ora começando no meio do giro): 7 quadros sem ora de 49,90 s (falha) e 6 (o limite: passa)
  if ((T === 'juntas7' || T === 'juntas6') && em('21') && A1 && t >= 49.9 - 1e-4 && t < 49.9 + (T === 'juntas7' ? 7 : 6) / 30 - 1e-4) delete A1.ora;
  // [v181 r2 · construtor 4] o ora do juntaB (am1 no 19) não isenta nada: sem ele no plano INTEIRO a AUDIT não pode acusar mãos juntas, X nem regra 197
  if (T === 'semOraB' && em('19') && Am) delete Am.ora;
  // ═════════ [v181 r2 · c6] os casos das regras K26–K28 (um que PRECISA falhar e um no LIMITE EXATO que não pode acusar) ═════════
  // K26 (b) · as NUVENS abertas para a luz: o banco esquerdo anda de lado até a coluna passar 0,0001% da largura sobre ele (falha) e até ficar exatamente na borda (o limite: passa)
  if ((T === 'rasgoFora' || T === 'rasgoLimite') && (em('15') || em('16')) && _ceuAbre && _luzDesce && rasgoY176(caixaObj176(NUVL_L), caixaObj176(NUVL_R)) > _luzDesce.yf) {   // [c9] a mesma medida da K26 (rasgoM176: na altura da tela das nuvens)
    const f = dx => { NUVL_DX = dx; ceuAbre176(t); return rasgoM176(caixaObj176(NUVL_L), caixaObj176(NUVL_R)); };
    const [a, b] = limite176(f, T === 'rasgoFora' ? -0.0001 : 0, 0, 3); f(T === 'rasgoFora' ? a : b); }
  // K26 (a) · os bancos de nuvem INTEIROS: a câmera anda de lado até o mais perto da borda ficar a 1,99% (falha) e a 2,00% (passa)
  if ((T === 'rasgoBorda199' || T === 'rasgoBorda200') && (em('15') || em('16')) && _ceuAbre) { cam.updateMatrixWorld(true); const P0 = cam.position.clone(), R = V3(1, 0, 0).applyQuaternion(cam.quaternion);
    const f = s => { camDesloca(R, s, P0); const l = caixaObj176(NUVL_L), r = caixaObj176(NUVL_R); return Math.min(l.mx, r.mx, l.my, r.my); }, S = f(8) < f(-8) ? 8 : -8, alvo = T === 'rasgoBorda199' ? 0.0199 : 0.0200, [a, b] = limite176(f, alvo, 0, S); f(T === 'rasgoBorda199' ? a : b); }
  // K27 · a poça de luz alcançando o povo: a poça anda para trás até o pé do mais longe ficar a 1,0001 do raio dela (falha) e a 1,0 (o limite: passa)
  if ((T === 'pocaLonge' || T === 'pocaLimite') && (em('15') || em('16')) && POCA176.visible) { const z0 = POCA176.position.z;
    const f = dz => { POCA176.position.z = z0 + dz; POCA176.updateMatrixWorld(true); let d = 0; for (const k of Object.keys(cards)) if (cards[k].m.visible) { const p = cards[k].m.position, q = POCA176.position; d = Math.max(d, Math.hypot((p.x - q.x) / POCA176.scale.x, (p.z - q.z) / POCA176.scale.y)); } return d; };
    const [a, b] = limite176(f, T === 'pocaLonge' ? 1.0001 : 1.0, 0, -40); f(T === 'pocaLonge' ? b : a); }
  // [v181 r3 · c9] K27 (b) · o CONTRASTE da poça: a poça de luz GRANDE da r2 (9 × 26 m, o chão inteiro clareia) PRECISA acusar; os limites 40 e 39,99 ficam na própria K27b (TESTE)
  // K28 · a pedra opaca: opacity 0,999 (falha) e 1,000 (o limite: passa); a pedra translúcida de verdade (falha); a poeira NA FRENTE dela (falha) e à MESMA distância (o limite: passa)
  if ((T === 'pedra999' || T === 'pedra1000') && em('15') && _pedras) { const m = _pedras.ps[0].material; m.transparent = false; m.opacity = T === 'pedra999' ? 0.999 : 1; }
  if (T === 'pedraFantasma' && em('15') && _pedras) { const m = _pedras.ps[0].material; m.transparent = true; m.opacity = 0.6; }
  if ((T === 'pedraPoeira' || T === 'pedraPoeiraLimite') && em('15') && _pedras) { const P = _pedras.ps[0], d = cam.position.distanceTo(P.position), v = P.position.clone().sub(cam.position).normalize(), Q = T === 'pedraPoeira' ? cam.position.clone().addScaledVector(v, d - 0.5) : P.position.clone(); fumo(Q.x, Q.y, Q.z, T === 'pedraPoeira' ? 3.0 : 0.4, 0.6); }
}
if (TESTE) testePre176(TESTE);
