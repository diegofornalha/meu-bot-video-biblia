let LUZ_F = [0.70, 0.74];   // [164 r1] calibrado no 05 (9,9–10,3 s, luzCal): 0,70 → o lado mais fraco de cana clareia 38,6–39,3 (falha); 0,72 ainda falha em 10,3 (39,4); 0,74 passa em todos
let _brancoT = null, _cinzaT = null;
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const Pp = _pose.joao, Jp = _pose.jesus, A1 = _pose.a1, Hm = _pose.homem, Cn = _pose.cana;
  // (gerais, herdados de 110/107/105/101/099/095, com o estado forçado num plano DESTA história: a regra continua viva)
  if (T === 'cortado' && em('07')) { cards.joao.m.position.x -= 1.0; cards.joao.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('07') && Pp) Object.assign(Pp.arms, ikRamo(-1, 330, 640, -1), ikRamo(1, 270, 640, 1));
  if (T === 'quadril' && em('11') && Jp) Object.assign(Jp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('07') && Pp && t > 13.5) { Object.assign(Pp.arms, ikRamo(1, 430, 600, 1)); if (Math.round(t * 30) % 2) Object.assign(Pp.arms, ikRamo(1, 430, 600, -1)); }
  if (T === 'piscaChave' && em('07') && Pp && Math.abs(t - 13.3) < 0.05) Pp.blink = true;
  if (T === 'fala' && em('07')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('22')) { hemi.intensity *= 1 + 4 * ease(t, 47.0, 47.3); key.intensity *= 1 + 4 * ease(t, 47.0, 47.3); }
  if (T === 'brilhoCorte' && em('03')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('03')) camAt([RX, 0.6, 2.2], [RX, 0.3, -1], 40, false);
  if (T === 'palmaVertical' && em('07') && Pp) Pp.palmas = 'e';
  if (T === 'fatia' && em('03') && cards.merc.m.visible) { _foco = _foco.filter(k => k !== 'merc'); _grupo = null; cards.merc.m.position.x += 0.9; cards.merc.m.updateMatrixWorld(); }
  if (T === 'maosDadas' && em('03')) { const a = _maos.homem, b = _maos.a3; if (a && b) { a[1].y = Math.max(a[1].y, 0.9); b[0] = V3(a[1].x + 0.03, a[1].y, a[1].z); } }
  if (T === 'maoCabeca' && em('03') && Hm) { const P = cards.a3.m.position; mv('homem', P.x - 0.7, P.z); Object.assign(Hm.arms, ikRamo(1, 610, 330, 1)); }
  if (T === 'bracoT' && em('11') && Jp) Object.assign(Jp.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('03')) cards.a3.m.visible = false;
  if (T === 'ceuFaixa' && em('03')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('07') && Pp) { Object.assign(Pp.arms, ikRamo(1, 340, 470, 1)); Pp.palmas = 'd'; Pp.palmasK = 1; }
  if (T === 'altZero' && em('07')) _alt = 0;
  if (T === 'figRosto' && em('03') && cards.a3.m.visible) { _foco = _foco.filter(k => k !== 'a3'); _grupo = null; const P = cards.homem.m.position; mv('a3', P.x + 0.05, P.z - 0.4); }
  if (T === 'jumpCut' && em('18') && t < 36.8) closeAt([(PAR164.d1[0] + PAR164.cana[0]) / 2, 0], t, -8, 5.0, 1.5, 44, -0.6);   // [164] a câmera do FIM do 17 no começo do 18 (cana nos dois)
  if (T === 'maoCai' && em('17') && Cn && t > 36.0) Object.assign(Cn.arms, ikRamo(-1, 160, 470, -1));   // [164] a mão de cana ERGUIDA no fim do 17 (no 18 ela está na concha baixa)
  if (T === 'jumpCut78' && em('18') && t < 36.8) closeAt([(PAR164.d1[0] + PAR164.cana[0]) / 2 + 0.03, 0], t, -9, 4.8, 1.5, 44, -0.6);   // [164] quase a câmera do fim do 17 (mesmo ângulo, tamanho e deslocamento < 15%)
  if (T === 'poseSalta' && em('18') && Cn && t < 36.6) { Object.assign(Cn.arms, ikRamo(-1, 250, 600, -1), ikRamo(1, 350, 600, 1)); }   // [164] cana entra no 18 com as mãos juntas embaixo (no fim do 17 estão abertas)
  if (T === 'surge' && em('03') && t < 5.4 && cards.a3.m.visible) cards.a3.m.visible = false;
  if (T === 'citadoEscondido' && em('01')) { const F = rostoCartao('joao'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'rostoFig' && em('03') && cards.a3.m.visible) { const F = frente(rostoCartao('a3'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('03') && cards.a3.m.visible) cards.a3.m.material.opacity = 0.5;
  if (T === 'tinge' && em('22') && cards.joao.m.visible) cards.joao.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 47.0, 47.7)));
  if (T === 'tingeCorte' && em('18') && cards.cana.m.visible) cards.cana.m.material.color.set('#7a6a70');   // [164] cana nos planos 17 e 18
  if (T === 'maoBarba' && em('07') && Pp) Object.assign(Pp.arms, ikRamo(1, 440, 360, ramoDe(Pp.arms, 1)));
  if (T === 'cabeca12' && em('03') && cards.a3.m.visible) { const P = cards.homem.m.position; mv('a3', P.x + 0.3, P.z - 0.05); }
  if (T === 'rostoTodos' && em('03') && cards.a3.m.visible) { const P = cards.homem.m.position; mv('a3', P.x + 0.05, P.z - 0.6); }
  if (T === 'olhar' && em('03') && Hm) { Hm.look = 0; Hm.cabeca = 0; }
  if (T === 'sentado' && em('03') && Hm) Hm.sd = 1;
  if (T === 'figuraLuz' && em('07') && Pp) Pp.luz = true;
  if (T === 'letra' && em('07') && Pp) Pp.decreto = true;
  if (T === 'maoMeio' && em('11') && Jp && t > 21.3) Object.assign(Jp.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  if (T === 'luzAntes' && em('01')) contraluz('joao', 1);   // [revisão 4] o 07 agora é plano da luz: o caso vai para o 03
  if (T === 'peitoBaixo' && em('11') && Jp && t > 21.3) { _maoPeito = { k: 'jesus', desde: 21.0 }; Object.assign(Jp.arms, ikRamo(-1, 262, 560, -1)); }
  if (T === 'gola' && em('11') && Jp && t > 21.3) { _maoPeito = { k: 'jesus', desde: 21.0 }; Object.assign(Jp.arms, ikBaixo(-1, 285, 457)); }
  if (T === 'barbaPerto' && em('07') && Pp) Object.assign(Pp.arms, ikBaixo(-1, 262, 478));
  if (T === 'cabeloMao' && em('13') && A1) { Object.assign(A1.arms, ikBaixo(-1, 120, 470), ikBaixo(1, 480, 470)); A1.concha = true; }
  if (T === 'maoEncosta' && em('03') && Hm) { const P = cards.a3.m.position; mv('homem', P.x - 0.62, P.z); Object.assign(Hm.arms, ikRamo(1, 540, 560, 1)); }
  if (T === 'bordaV10' && em('03') && cards.a3.m.visible) { const q = V3(0.92, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.a3.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('a3', P.x - 0.05, cards.a3.m.position.z); }
  if (T === 'sentadoFrente' && em('22') && Pp) Pp.sd = 1;
  if (T === 'jesusBravo' && em('11') && Jp) Jp.e = 'angry';
  if (T === 'arcoCabeca' && em('03')) { scene.traverse(m => { if (m.isMesh && !m.userData.arcoMov && m.material && m.material.color && m.material.color.getHex() === 0x4a3020 && Math.abs(m.position.x - GX_H) < 1.5) { m.position.x += RX - GX_H; m.userData.arcoMov = true; } }); ARCOS_H[0][0] = RX; }   // o PORTÃO da muralha atrás das cabeças do povo
  if (T === 'estrelaCabeca' && em('14')) { const T0 = topoCartao('filha'), q = proj(T0.x, T0.y + 0.03, T0.z); ESTRELAS.forEach(m => m.visible = false); estrelasEm(t, 27.7, 0, [[q[0], q[1]]], 1); }
  // [113] os casos novos
  if (T === 'arcoForaPlano' && em('14')) arcoIris(1);   // [164] qualquer arco-íris aceso acusa
  if (T === 'penaAr' && em('01') && _pena === 'mao') { const rx = V3(1, 0, 0).applyQuaternion(cam.quaternion), dm = () => dTela(maoW('joao', 1), PENA.localToWorld(V3(0, 0.06, 0)));   // [revisão 3] a ponta a 4,2% da mão (limiar 4%)
    for (let i = 0; i < 4; i++) { const P = PENA.getWorldPosition(V3(0, 0, 0)), wM = 2 * cam.position.distanceTo(P) * Math.tan(cam.fov * Math.PI / 360) * W / H; PENA.position.addScaledVector(rx, (0.042 - dm()) * wM); PENA.updateMatrixWorld(true); } }
  if (T === 'penaSolta' && em('07')) { PENA.position.x += 0.032; PENA.updateMatrixWorld(true); }   // [revisão 3] 3,2 cm de lado (limiar 3 cm)
  if (T === 'penaSoltaY' && em('07')) { PENA.position.y += 0.022; PENA.updateMatrixWorld(true); }   // 2,2 cm acima (limiar 2 cm)
  if (T === 'luzFora' && em('10')) contraluz('joao', 1);
  if (T === 'estrelaGrande' && em('14')) ESTR113.forEach(m => { if (m.visible) { m.scale.multiplyScalar(4); m.updateMatrixWorld(true); } });
  if (T === 'ceuClaroEstrelas' && em('14')) skyMat.uniforms.top.value.setRGB(100 / 255, 113 / 255, 136 / 255);   // [revisão 3] luminância 111,7 (limiar 110)
  if (T === 'faixaMuro' && em('03') && cards.a3.m.visible && _juntasMuro.length) {   // a textura de BLOCOS volta (p_pos) e uma junta cai sobre a3
    const T0 = topoCartao('a3'), dir = T0.clone().sub(cam.position), Xh = cam.position.x + dir.x * (MURO_FRENTE - cam.position.z) / dir.z, passo = MURO_L / 3 / 8;
    const j = _juntasMuro.reduce((a, x) => Math.abs(x - Xh) < Math.abs(a - Xh) ? x : a), dx = Xh - j;
    if (Math.abs(dx) > 1e-6) { MURO_M.forEach(m => { m.material.map.offset.x -= dx / (MURO_L / 3); }); for (let i = 0; i < _juntasMuro.length; i++) _juntasMuro[i] += dx; } }
  if (T === 'ameiaCabeca' && em('13')) {   // a CÂMERA desce até o raio câmera → topo da cabeça de a1 bater na muralha na altura das AMEIAS (meio da faixa 4,2–4,75 m)
    const T0 = topoCartao('a1'), c = cam.position, kz = (MURO_FRENTE - c.z) / (T0.z - c.z), yA = (MURO_TOPO + AMEIA_TOPO) / 2;
    if (kz > 1) { cam.position.y = (yA - T0.y * kz) / (1 - kz); cam.updateMatrixWorld(true); } }
  // ——— [revisão 2] ———
  if (T === 'abracoCabecas' && em('02')) { ESC.servo = 1; abraco('anc2', 'servo', SEG.servo[0], SEG.servo[1], 1, 1, { e: 'alegre' }, { e: 'alegre' }, ambiente(AMB.cafar)); }   // o abraço SEM isenção: as cabeças sobrepostas acusam
  if (T === 'bracoSome' && em('07') && Pp && t > 13.5) Pp.semBraco = 'd';
  if (T === 'maoMesa' && em('07') && Pp) Object.assign(Pp.arms, maoNoB('joao', 1, V3(ESCR.x - 0.1, ESCR_H - 0.3, PQ[1])));
  if (T === 'maoSalta' && em('07') && Pp && Math.round(t * 30) === 405) { const [u, v] = bracoPos(Pp.arms, 1).mao, sp = (uu) => { const P = poseCartao('joao', uu, v), q = proj(P.x, P.y, P.z); return (q[0] + 1) / 2 * W; }, pxU = Math.abs(sp(u + 10) - sp(u)) / 10;
    Object.assign(Pp.arms, ikRamo(1, u - 0.052 * W / pxU, v, ramoDe(Pp.arms, 1))); }   // [revisão 3] um quadro com a mão 5,2% da largura para o lado (limiar 5%)
  if (T === 'pupilaAlta' && em('14') && _pose.filha) _pose.filha.cima = 0.31;   // [revisão 3] limiar 0,3
  // ——— [revisão 3] os casos das regras novas ———
  if (T === 'penaSome' && em('07') && Math.round(t * 30) === 400) PENA.visible = false;   // UM quadro sem a pena (o teletransporte, no limite)
  if (T === 'tinteiroOculto' && em('07') && t > 13.5 && TINT_M) { const x0 = TINT_M.position.x;   // o pote anda para trás da prancha até a boca ficar logo abaixo de 50% à vista (limite)
    for (let dx = 0; dx < 0.5; dx += 0.004) { TINT_M.position.x = TINT.x + dx; TINT_M.updateMatrixWorld(true); if (tinteiroVisto() < 0.5) break; } }
  if (T === 'antebracoCoberto' && em('07') && Pp && t > 13.5) { const Pc = uvVis('joao', PRANCHA.localToWorld(V3(-0.21, 0.035, 0.17))); let ok = false;   // a mão desce atrás da borda alta da prancha até o antebraço ficar logo abaixo de 50% à vista (o espinho da r3)
    for (let du = 20; du <= 160 && !ok; du += 10) for (let v = Pc[1] - 30; v < Pc[1] + 80; v += 1) { Object.assign(Pp.arms, ikBaixo(1, Pc[0] + du, v)); if (antebracoVisto('joao', 1) < 0.5) { ok = true; break; } } }
  if (T === 'luzVazia' && em('05') && t > 9.6) { luzSobre(CIL_A, POCA_A, 1); CIL_A.G.position.set(cards.cana.m.position.x, 4.5, cards.cana.m.position.z - 0.3); const m = cards.cana.m,   /* [164] uma coluna acesa a 1,03 meia-largura à ESQUERDA de cana (a da ponta) */ a = yawDe(m), y = m.position.y + 0.9, rx = V3(1, 0, 0).applyQuaternion(cam.quaternion); rx.y = 0; rx.normalize();   // o eixo a 1,03 meia-largura (limiar 1)
    for (let i = 0; i < 6; i++) { const cx = proj(m.position.x, y, m.position.z)[0], hw = Math.abs(proj(m.position.x + 0.45 * m.scale.x * Math.cos(a), y, m.position.z - 0.45 * m.scale.x * Math.sin(a))[0] - cx), lx = proj(CIL_A.G.position.x, y, CIL_A.G.position.z)[0];
      const dC = cam.position.distanceTo(V3(CIL_A.G.position.x, y, CIL_A.G.position.z)), wM = 2 * dC * Math.tan(cam.fov * Math.PI / 360) * W / H; CIL_A.G.position.addScaledVector(rx, (cx - 1.03 * hw - lx) / 2 * wM); } }
  if (T === 'penaLonge' && em('01') && _pena === 'mao') { const ry = V3(0, 1, 0).applyQuaternion(cam.quaternion); let n = 0; while (penaFolhaD() <= 0.025 && n++ < 400) { PENA.position.addScaledVector(ry, 0.001); PENA.updateMatrixWorld(true); } }   // a pena sobe até a ponta ficar logo além de 2,5% da folha (limite)
  // ═════════ [164 r1] os casos das regras da rodada 1 ═════════
  // R4 · a glória de feixes/faixa de 113 acesa de novo no 05 (lia como sol) PRECISA acusar
  if (T === 'gloriaVolta' && em('05')) gloriaFeixes(1, cam.position.z + 46, 1);
  // K5 · o rosto erguido medido no desenho: o estado do r1 no 18 (ergue 1, cabeca −9: 10% da cabeça) PRECISA falhar; o ergue que dá 14,9% falha e o que dá 15,0% passa
  //   (bissecção do ergue com a mesma conta da AUDIT); e o contraluz apagado (0,49) no 06 em "filho" PRECISA falhar (olhar para o alto sem luz)
  if (T === 'olhaR1' && em('18') && Cn && t >= 37.04) { Cn.ergue = 1; Cn.cabeca = -9; }
  if ((T === 'olhaBaixo' || T === 'olhaLimite') && em('18') && Cn && t >= 37.04) { const alvo = T === 'olhaBaixo' ? 0.149 : 0.150; let a = 0, b = 3;
    for (let i = 0; i < 60; i++) { const m = (a + b) / 2; Cn.ergue = m; if (rostoErguido('cana') >= alvo) b = m; else a = m; } Cn.ergue = b; }
  if (T === 'olhaSemLuz' && em('06') && t >= 11.44) _contra164 = { k: 0.49, quem: ['filha'] };
  // K6 · a palma: a2 posto ENTRE a palma de Jesus e o rapaz (a3) (à frente) PRECISA acusar (chega na comunidade); o rapaz afastado até a concha ficar a 5,1% dele
  //   PRECISA acusar e a 4,9% não pode acusar (bissecção da posição do homem na direção da tela)
  if (T === 'palmaMeio' && em('11') && t > 21.25) { const P = cards.a3.m.position, J = cards.jesus.m.position; mv('a2', (P.x + J.x) / 2 + 0.1, P.z + 0.45); }
  // [164 r2] K8: a troca frente→perfil de a3 no 08 (16,32 s) SECA (sem giro nem estreita, como na r1), com a cabeça estreita só até 0,79 / 0,80 (limite),
  //   e com a virada começando 8 / 9 quadros antes da troca (limite: 9 quadros = 0,3 s)
  if (em('08') && _pose.a3) { const A3 = _pose.a3, fq = Math.round(t * 30), fT = Math.round(16.32 * 30 + 0.5);   // fT = 1º quadro de perfil (16,333 s)
    if (T === 'viraSeca') { A3.estreita = 0; A3.gira = 0; }
    if (T === 'vira79' || T === 'vira80') A3.estreita = Math.min(A3.estreita, T === 'vira79' ? 0.79 : 0.80);
    if ((T === 'vira8q' || T === 'vira9q') && !A3.perfil && fq < fT - (T === 'vira8q' ? 8 : 9)) A3.gira = 0; }
  if ((T === 'palma51' || T === 'palma49') && em('08') && t > 15.8 && cards.a3.m.visible) { const alvo = T === 'palma51' ? 0.051 : 0.049, x0 = cards.a3.m.position.x, z0 = cards.a3.m.position.z; let a = 0, b = 1.2;
    for (let i = 0; i < 40; i++) { const m = (a + b) / 2; mv('a3', x0 + m, z0); if (palmaDestino('a1').d >= alvo) b = m; else a = m; } mv('a3', x0 + (T === 'palma51' ? b : a), z0); }
  // K7 · a luz encosta: a luz do 05 longe do grupo (o contraluz apagado e a coluna 2,5 m para o lado, como os raios do r1 que acabavam na muralha) PRECISA acusar;
  //   a luz inteira (contraluz, coluna e poça) com a força multiplicada por LUZ_F[0] (o lado mais fraco clareia < 40) PRECISA acusar e por LUZ_F[1] (≥ 40) não pode acusar
  if (T === 'luzLonge' && em('05') && t > 9.6) { POOLS.p.forEach(m => m.visible = false); CIL_G.G.position.x += 2.5; POCA_G.position.x += 2.5; }
  if ((T === 'luzFraca' || T === 'luzFracaOk' || T === 'luzCal') && em('05') && t > 9.6) { const f = T === 'luzCal' ? window.__f : LUZ_F[T === 'luzFraca' ? 0 : 1];
    POOLS.p.forEach(m => { if (m.visible) m.material.opacity *= f; }); CIL_G.set(CIL_G.o * f); POCA_G.material.opacity *= f; }
  // ═════════ [164] os casos das regras próprias (K1, K3, K4, K5): um que PRECISA falhar e um no LIMITE EXATO que NÃO pode acusar ═════════
  // K1 · a pele de quem é "de fora": a do rapaz de fora (a3) trocada (só na conta da AUDIT) pela de a1 (a da comunidade no 08) = EMPATE (passa);
  //   com 1 unidade a menos no verde (luminância −0,587) PRECISA acusar
  if ((T === 'peleIgual' || T === 'peleEscura') && em('08')) ELENCO.a3.pele = T === 'peleIgual' ? ELENCO.a1.pele : '#c99972';   // [164 r1] no 08 só a1 é da comunidade: a pele dela (empate) passa; 1 unidade a menos no verde PRECISA acusar
  if (T === 'foraBravo' && em('08') && _pose.a3) _pose.a3.e = 'bravo';
  // K3 · a água: na palavra "purificando" o fio cai na PIA (falha); o fim do fio a 2,6% da mão (falha) e a 2,4% (passa), deslocado na tela para a direita da mão
  if (T === 'aguaPia' && em('21') && t >= 43.84) jatoAte(V3(BICO.x, PIA_H, BICO.z), t, true);
  if ((T === 'agua26' || T === 'agua24') && em('21') && _jato && !_jato.naPia) { const Hm3 = maoW('d3', 1), d = cam.position.distanceTo(_jato.P), P0 = noRaio(Hm3, d), rx = V3(1, 0, 0).applyQuaternion(cam.quaternion);
    const wM = 2 * d * Math.tan(cam.fov * Math.PI / 360) * W / H, alvo = T === 'agua26' ? 0.026 : 0.024; let P = P0.clone().addScaledVector(rx, alvo * wM);
    for (let i = 0; i < 4; i++) { const e = alvo - dTela(P, Hm3); P.addScaledVector(rx, e * wM); } jatoAte(P, t, false); }
  // K4 · a lamparina: da base à chama com 9,9% da altura (falha) e 10,1% (passa); a mão esquerda a 2,6% dela (falha) e a 2,4% (passa)
  if ((T === 'lampa99' || T === 'lampa101') && em('20') && visivel(LAMPA_H)) { const alvo = T === 'lampa99' ? 0.099 : 0.101, SPy = P => (1 - proj(P.x, P.y, P.z)[1]) / 2 * H;
    for (let i = 0; i < 5; i++) { LAMPA_H.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(LAMPA_H), hb = SPy(V3((bb.min.x + bb.max.x) / 2, bb.min.y, (bb.min.z + bb.max.z) / 2)), ht = SPy(CHAMA_H.localToWorld(V3(0, 0.05, 0)));
      LAMPA_H.scale.multiplyScalar(alvo / (Math.abs(hb - ht) / H)); } LAMPA_H.updateMatrixWorld(true); }
  if ((T === 'lampaMao26' || T === 'lampaMao24') && em('20') && visivel(LAMPA_H) && _pose.anc1) { const alvo = T === 'lampaMao26' ? 0.026 : 0.024, rx = V3(1, 0, 0).applyQuaternion(cam.quaternion), SPx = P => { const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H]; };
    for (let i = 0; i < 6; i++) { LAMPA_H.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(LAMPA_H), pts = []; for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) pts.push(SPx(V3(x, y, z)));
      const x0 = Math.min(...pts.map(p => p[0])), m = SPx(poseCartao('anc1', ...bracoPos(_pose.anc1.arms, -1).mao)), wM = 2 * cam.position.distanceTo(LAMPA_H.position) * Math.tan(cam.fov * Math.PI / 360) * W / H;
      LAMPA_H.position.addScaledVector(rx, (m[0] + alvo * W - x0) / W * wM); } LAMPA_H.updateMatrixWorld(true); }
  // K5 · o rosto erguido para a luz em "ver" (mín. 0,9): 0,89 falha e 0,9 passa; e a luz apagada na palavra "filho" falha
}
