let LUZ_F = [0.70, 0.74];   // (herdado de 164/171; esta história não tem a luz divina: os casos K5/K7 ficam fora)
let _brancoT = null, _cinzaT = null;
// [171] bissecção genérica: acha m em [a, b] onde f(m) cruza o alvo; devolve [abaixo, acima] (f crescente em m)
function bissecta(f, alvo, a, b, n = 50) { for (let i = 0; i < n; i++) { const m = (a + b) / 2; if (f(m) >= alvo) b = m; else a = m; } return [a, b]; }
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const Pp = _pose.jesus, Hm = _pose.homem, D1 = _pose.d1, D4 = _pose.d4, Am = _pose.am1, A1 = _pose.a1, Mc = _pose.merc;
  // ═════════ os casos gerais herdados (110 … 171), com o estado forçado num plano DESTA história (a regra continua viva) ═════════
  //   mapa (171 → 177): Paulo de perto com a palma (16 recado) → 17 fecha (Jesus, palma de 41,9 a 42,5 s); o 08 (braços) → 03 puxa; o 20 → 17; o 06 (rua com três:
  //   d1, cana, isaias) → 05 orem (d1, d4, d5); o 17→18 (am1 nos dois) → 12 horas → 13 prever (am1); o 12 (vira) → 10 porteiro (merc vira); o 04 (homem) → 06 quando
  if (T === 'cortado' && em('17')) { cards.jesus.m.position.x -= 1.0; cards.jesus.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('17') && Pp) Object.assign(Pp.arms, ikRamo(-1, 330, 640, -1), ikRamo(1, 270, 640, 1));
  if (T === 'quadril' && em('03') && Pp) Object.assign(Pp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('17') && Pp && t > 42.05) { Object.assign(Pp.arms, ikRamo(1, 430, 600, 1)); if (Math.round(t * 30) % 2) Object.assign(Pp.arms, ikRamo(1, 430, 600, -1)); }
  if (T === 'piscaChave' && em('17') && Pp && Math.abs(t - 42.1) < 0.05) Pp.blink = true;   // "enrolar" (42,00–43,04) é palavra-chave
  if (T === 'fala' && em('17')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('17')) { hemi.intensity *= 1 + 4 * ease(t, 41.3, 41.6); key.intensity *= 1 + 4 * ease(t, 41.3, 41.6); }
  if (T === 'brilhoCorte' && em('03')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('05')) camAt([RX + 1.15, 0.6, 2.2], [RX + 1.15, 0.3, -1], 40, false);
  if (T === 'palmaVertical' && em('17') && Pp) Pp.palmas = 'e';
  if (T === 'fatia' && em('05') && cards.d5.m.visible) { _foco = _foco.filter(k => k !== 'd5'); _grupo = null; cards.d5.m.position.x += 0.9; cards.d5.m.updateMatrixWorld(); }
  if (T === 'maosDadas' && em('05')) { const a = _maos.d1, b = _maos.d4; if (a && b) { a[1].y = Math.max(a[1].y, 0.9); b[0] = V3(a[1].x + 0.03, a[1].y, a[1].z); } }
  if (T === 'maoCabeca' && em('05') && D1) { const P = cards.d4.m.position; mv('d1', P.x - 0.7, P.z); Object.assign(D1.arms, ikRamo(1, 610, 330, 1)); }
  if (T === 'bracoT' && em('03') && Pp) Object.assign(Pp.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('05')) cards.d4.m.visible = false;
  if (T === 'ceuFaixa' && em('05')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('17') && Pp) { Object.assign(Pp.arms, ikRamo(1, 340, 470, 1)); Pp.palmas = 'd'; Pp.palmasK = 1; }
  if (T === 'altZero' && em('17')) _alt = 0;
  if (T === 'figRosto' && em('05') && cards.d5.m.visible) { _foco = _foco.filter(k => k !== 'd5'); _grupo = null; const P = cards.d1.m.position; mv('d5', P.x + 0.05, P.z - 0.4); }
  if (T === 'jumpCut' && em('13') && t < 34.1) { const al = [CAX - 0.4, 1.15, -2.0]; camAt(pos(al, 2, 5.8, 0.25), al, 44); }   // a câmera do FIM do 12 no começo do 13 (am1 nos dois)
  if (T === 'maoCai' && em('12') && Am && t > 33.5) Object.assign(Am.arms, ikRamo(-1, 160, 470, -1));   // a mão de am1 ERGUIDA no fim do 12 (no 13 ela está solta)
  if (T === 'jumpCut78' && em('13') && t < 34.1) { const al = [CAX - 0.4, 1.15, -2.0]; camAt(pos(al, 3, 5.7, 0.25), al, 44); }   // QUASE a câmera do fim do 12
  if (T === 'poseSalta' && em('13') && Am && t < 34.1) Object.assign(Am.arms, ikRamo(-1, 250, 600, -1), ikRamo(1, 350, 600, 1));   // am1 entra no 13 com as mãos juntas (no 12 estão soltas)
  if (T === 'surge' && em('05') && t < 8.8 && cards.d5.m.visible) cards.d5.m.visible = false;
  if (T === 'citadoEscondido' && em('01')) { const F = rostoCartao('jesus'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('isaias', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'rostoFig' && em('05') && cards.d5.m.visible) { const F = frente(rostoCartao('d5'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('05') && cards.d5.m.visible) cards.d5.m.material.opacity = 0.5;
  if (T === 'tinge' && em('17') && cards.jesus.m.visible) cards.jesus.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 41.3, 42.0)));
  if (T === 'tingeCorte' && em('13') && cards.am1.m.visible) cards.am1.m.material.color.set('#7a6a70');
  if (T === 'maoBarba' && em('17') && Pp) Object.assign(Pp.arms, ikRamo(1, 440, 360, ramoDe(Pp.arms, 1)));
  if (T === 'cabeca12' && em('05') && cards.d5.m.visible) { const P = cards.d1.m.position; mv('d5', P.x + 0.3, P.z - 0.05); }
  if (T === 'rostoTodos' && em('05') && cards.d5.m.visible) { const P = cards.d1.m.position; mv('d5', P.x + 0.05, P.z - 0.6); }
  if (T === 'olhar' && em('10') && Mc) { Mc.look = 0; Mc.cabeca = 0; }   // "vira" (o _olhar do 10)
  if (T === 'sentado' && em('06') && Hm) Hm.sd = 1;
  if (T === 'figuraLuz' && em('17') && Pp) Pp.luz = true;
  if (T === 'letra' && em('17') && Pp) Pp.decreto = true;
  if (T === 'maoMeio' && em('03') && Pp && t > 4.6) Object.assign(Pp.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  if (T === 'luzAntes' && em('01')) contraluz('jesus', 1);
  if (T === 'peitoBaixo' && em('17') && Pp && t > 42.0) { _maoPeito = { k: 'jesus', desde: 42.1 }; Object.assign(Pp.arms, ikRamo(-1, 262, 560, -1)); }
  if (T === 'gola' && em('17') && Pp && t > 42.0) { _maoPeito = { k: 'jesus', desde: 42.1 }; Object.assign(Pp.arms, ikBaixo(-1, 285, 457)); }
  if (T === 'barbaPerto' && em('17') && Pp) Object.assign(Pp.arms, ikBaixo(-1, 262, 478));
  if (T === 'cabeloMao' && em('19') && A1) { Object.assign(A1.arms, ikBaixo(-1, 120, 470), ikBaixo(1, 480, 470)); A1.concha = true; }
  if (T === 'maoEncosta' && em('05') && D1) { const P = cards.d4.m.position; mv('d1', P.x - 0.62, P.z); Object.assign(D1.arms, ikRamo(1, 540, 560, 1)); }
  if (T === 'bordaV10' && em('05') && cards.d5.m.visible) { const q = V3(0.92, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.d5.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('d5', P.x - 0.05, cards.d5.m.position.z); }
  if (T === 'sentadoFrente' && em('14') && Pp) Pp.sd = 1;
  if (T === 'arcoCabeca' && em('05')) {   // [171] a câmera SOBE até o raio câmera → rosto de d4 bater no meio do vão do portão, e o portão vem para trás dele
    const F = rostoCartao('d4'), c = cam.position, gz = ARCOS_H[0][1], kz = (gz - c.z) / (F.z - c.z);
    if (kz > 1) { cam.position.y = (1.4 - F.y * kz) / (1 - kz); cam.updateMatrixWorld(true); const Xh = c.x + (F.x - c.x) * kz;
      scene.traverse(m => { if (m.isMesh && !m.userData.arcoMov && m.material && m.material.color && m.material.color.getHex() === 0x4a3020 && Math.abs(m.position.x - GX_H) < 1.5) { m.position.x += Xh - GX_H; m.userData.arcoMov = true; m.updateMatrixWorld(true); } }); ARCOS_H[0][0] = Xh; } }
  if (T === 'estrelaCabeca' && em('18')) { const T0 = topoCartao('d1'), q = proj(T0.x, T0.y + 0.03, T0.z); ESTRELAS.forEach(m => m.visible = false); estrelasEm(t, 43.1, 0, [[q[0], q[1]]], 1); }
  if (T === 'arcoForaPlano' && em('14')) arcoIris(1);
  if (T === 'luzFora' && em('09')) contraluz('merc', 1);
  if (T === 'faixaMuro' && em('05') && cards.d5.m.visible && _juntasMuro.length) {
    { const T0 = topoCartao('d5'), c = cam.position, kz = (MURO_FRENTE - c.z) / (T0.z - c.z); if (kz > 1) { cam.position.y = (MURO_TOPO * 0.5 - T0.y * kz) / (1 - kz); cam.updateMatrixWorld(true); } }   // a câmera sobe até o topo da cabeça cair no MEIO da muralha
    const T0 = topoCartao('d5'), dir = T0.clone().sub(cam.position), Xh = cam.position.x + dir.x * (MURO_FRENTE - cam.position.z) / dir.z;
    const j = _juntasMuro.reduce((a, x) => Math.abs(x - Xh) < Math.abs(a - Xh) ? x : a), dx = Xh - j;
    if (Math.abs(dx) > 1e-6) { MURO_M.forEach(m => { m.material.map.offset.x -= dx / (MURO_L / 3); }); for (let i = 0; i < _juntasMuro.length; i++) _juntasMuro[i] += dx; } }
  if (T === 'ameiaCabeca' && em('05')) {   // a CÂMERA desce até o raio câmera → topo da cabeça de d4 bater na muralha na altura das AMEIAS
    const T0 = topoCartao('d4'), c = cam.position, kz = (MURO_FRENTE - c.z) / (T0.z - c.z), yA = (MURO_TOPO + AMEIA_TOPO) / 2;
    if (kz > 1) { cam.position.y = (yA - T0.y * kz) / (1 - kz); cam.updateMatrixWorld(true); } }
  if (T === 'abracoCabecas' && em('02')) { ESC.servo = 1; abraco('anc2', 'servo', SEG.servo[0], SEG.servo[1], 1, 1, { e: 'alegre' }, { e: 'alegre' }, ambiente(AMB.cafar)); }
  if (T === 'bracoSome' && em('17') && Pp && t > 42.05) Pp.semBraco = 'd';
  if (T === 'maoSalta' && em('17') && Pp && Math.round(t * 30) === 1263) { const [u, v] = bracoPos(Pp.arms, 1).mao, sp = (uu) => { const P = poseCartao('jesus', uu, v), q = proj(P.x, P.y, P.z); return (q[0] + 1) / 2 * W; }, pxU = Math.abs(sp(u + 10) - sp(u)) / 10;
    Object.assign(Pp.arms, ikRamo(1, u - 0.052 * W / pxU, v, ramoDe(Pp.arms, 1))); }   // um quadro com a mão 5,2% da largura para o lado (limiar 5%)
  if (T === 'pupilaAlta' && em('06') && Hm) Hm.cima = 0.31;   // limiar 0,3
  // ═════════ [171] as regras herdadas que valem aqui (K12 quem vigia, K13 o catre, K14 a aresta junto da cabeça, K16 o salto de pose) ═════════
  // K12 · quem vigia (12, o porteiro): olho semiaberto (falha), piscada (falha), inclinado 3,01° (falha) e 3,00° (passa)
  if (T === 'vigiaSono' && em('12') && Am) Am.e = 'semi';
  if (T === 'vigiaPisca' && em('12') && Am && Math.abs(t - 31.2) < 0.05) Am.blink = true;
  if ((T === 'vigiaLean301' || T === 'vigiaLean300') && em('12') && Am) Am.lean = T === 'vigiaLean301' ? 3.01 : 3.00;
  // K13 · o catre (16): encolhido até quem dorme ocupar logo abaixo de 15% (falha) e logo acima / igual (passa)
  if ((T === 'catrePequeno' || T === 'catreLimite') && em('16') && CAMA2D.m.visible) { cam.updateMatrixWorld(true); const s0 = CAMA2D.m.userData.s171 || (CAMA2D.m.userData.s171 = CAMA2D.m.scale.clone()), f = m => { CAMA2D.m.scale.copy(s0).multiplyScalar(m); CAMA2D.m.updateMatrixWorld(true); return altObj([CAMA2D.m]); };
    const [a, b] = bissecta(f, T === 'catrePequeno' ? 0.15 - 1e-9 : 0.15, 0.2, 1.0); f(T === 'catrePequeno' ? a : b); }
  // K14 · ARESTA DE CENÁRIO JUNTO AO TOPO DA CABEÇA (regras 109/139):
  //   verga299 / verga300 (12): am1 na frente da porta e a câmera subindo/descendo (bissecção) até a verga ficar a 2,99% (falha) e a 3,00% (passa) da altura acima do topo
  if ((T === 'verga299' || T === 'verga300') && em('12')) { mv('am1', PQ171.x + 0.1, PQ171.z + 1.7); const f = cy => { cam.position.y = cy; cam.updateMatrixWorld(true); const g = arestaGap('am1'); return !g || !g.h || g.h.nome !== 'verga' ? NaN : g.h.gap === Infinity ? -1 : g.h.gap; };
    const y0 = cam.position.y, alvo = T === 'verga299' ? 0.0299 : 0.0300, [a, b] = bissecta(f, alvo, y0 - 1.0, y0 + 2.0); f(T === 'verga299' ? a : b); }
  //   prat299 / prat300 (09): o servo logo abaixo da PRATELEIRA da lamparina e a câmera em bissecção até a prateleira ficar a 2,99% (falha) e a 3,00% (passa) acima do topo
  if ((T === 'prat299' || T === 'prat300') && em('09')) { mv('servo', LAMP171.x, -1.6); mv('merc', CAX + 2.3, 0.2); mv('d3', CAX + 2.9, 0.9);   /* os outros dois longe da prateleira */ const f = cy => { cam.position.y = cy; cam.updateMatrixWorld(true); const g = arestaGap('servo'); return !g || !g.h || g.h.nome !== 'prateleira' ? NaN : g.h.gap === Infinity ? -1 : g.h.gap; };
    const y0 = cam.position.y, alvo = T === 'prat299' ? 0.0299 : 0.0300, [a, b] = bissecta(f, alvo, y0 - 3.0, y0 + 1.0); f(T === 'prat299' ? a : b); }
  //   batente199 / batente200 (12): am1 à direita da porta, andando em x (bissecção) até o lado do batente que sobe acima da cabeça ficar a 1,99% (falha) e a 2,00% (passa)
  if ((T === 'batente199' || T === 'batente200') && em('12')) { const z = PQ171.z + 1.2, f = x => { mv('am1', x, z); const g = arestaGap('am1'); return !g || !g.v || g.v.nome !== 'batente' ? NaN : g.v.gap; };
    const alvo = T === 'batente199' ? 0.0199 : 0.0200, [a, b] = bissecta(f, alvo, PQ171.x + 0.45, PQ171.x + 1.6); f(T === 'batente199' ? a : b); }
  // K16 · o LIMITE EXATO (salto301/300, piso301/300) fica na própria K16 (p_audit171.js: a mão direita de Jesus no quadro 1263)
  // ═════════ [177] os casos das regras próprias (K17–K19): um que PRECISA falhar e um no LIMITE EXATO que NÃO pode acusar ═════════
  // K17 · a hora NA palavra: o galo atrasado 0,3 s (falha); o peso do galo 0,8999 (falha) e 0,90 (passa) dentro de "galo"; a tarde sem céu de tarde (falha); o vão fora do quadro (falha)
  if (T === 'horaGaloAtrasa' && em('12')) portaHora(faseHora(t - 0.3));
  if ((T === 'hora08999' || T === 'hora090') && em('12') && t >= 32.40 && t <= 32.80) portaHora(T === 'hora08999' ? 1.8999 : 1.9);
  if (T === 'horaSemTarde' && em('11')) _hora177 = null;
  if (T === 'vaoFora' && em('12')) { cam.position.x += 2.5; cam.updateMatrixWorld(true); }
  // K17b · o galo inteiro pelo vão: a câmera anda de LADO (bissecção) até a folga do galo ficar a 1,99% (falha) e a 2,00% (passa) do vão
  //   (o pano de fora com o galo anda de LADO atrás da parede: o quadro e a câmera ficam iguais, só muda onde o galo cai no vão)
  if ((T === 'galo199' || T === 'galo200') && em('12') && t >= 32.40 && t <= 32.80) { const X0 = NOITE_Q.position.x, X1 = HORA_Q2.position.x, alvo = T === 'galo199' ? 0.0199 : 0.0200;
    const fS = s => { NOITE_Q.position.x = X0 + s; HORA_Q2.position.x = X1 + s; NOITE_Q.updateMatrixWorld(true); HORA_Q2.updateMatrixWorld(true); return folgaVao177(cantosGalo177()); };
    let ok = 0, ruim = null; for (let i = 1; i <= 300 && ruim === null; i++) for (const s of [i * 0.005, -i * 0.005]) if (fS(s) < alvo) { ruim = s; ok = s - Math.sign(s) * 0.005; break; }   // o deslocamento mais curto em que o galo passa do limite
    const f = m => fS(ruim + m * (ok - ruim)), [a, b] = bissecta(f, alvo, 0, 1); f(T === 'galo199' ? a : b); }   // m: 0 = além do limite … 1 = dentro (f cresce com m)
  // K17c · [177 r2] o galo de verdade: o pano encolhe por igual (bissecção) até o galo ter 9,99% (falha) e 10,00% (passa) da altura do quadro; o pano estica só na
  //   LARGURA até a proporção do galo ficar 1,0501× (falha) e 1,0500× (passa) a do desenho; e o pano da r1 (256 × 512 esticado 1,62×: galoR1) PRECISA acusar
  if ((T === 'galoAlt0999' || T === 'galoAlt1000') && em('12') && t >= 32.40 && t <= 32.80) { const alvo = T === 'galoAlt0999' ? 0.0999 : 0.1000, f = m => { NOITE_Q.scale.set(m, m, 1); HORA_Q2.scale.set(m, m, 1); NOITE_Q.updateMatrixWorld(true); return galoTela177().alt; };
    const [a, b] = bissecta(f, alvo, 0.3, 1.0); f(T === 'galoAlt0999' ? a : b); }
  if ((T === 'galoEstica10501' || T === 'galoEstica10500') && em('12') && t >= 32.40 && t <= 32.80) { const alvo = T === 'galoEstica10501' ? 1.0501 : 1.05, f = m => { NOITE_Q.scale.set(m, 1, 1); HORA_Q2.scale.set(m, 1, 1); NOITE_Q.updateMatrixWorld(true); return galoTela177().estica; };
    const [a, b] = bissecta(f, alvo, 1.0, 1.2); f(T === 'galoEstica10501' ? b : a); }
  if (T === 'galoR1' && em('12')) { NOITE_Q.scale.set(1.62 * 0.78, 0.78, 1); HORA_Q2.scale.set(1.62 * 0.78, 0.78, 1); NOITE_Q.updateMatrixWorld(true); }   // a proporção esticada de r1 (e o galo menor)
  // K18 · quem chega não encosta: o dono andando em x (bissecção) até a mão/cajado ficar a 7,99% (falha) e a 8,00% (passa) da largura de quem dorme
  if ((T === 'chega799' || T === 'chega800') && em('16') && t >= 39.0) { const z = cards.merc.m.position.z, f = x => { mv('merc', x, z); return distChega177(); };
    const alvo = T === 'chega799' ? 0.0799 : 0.0800, [a, b] = bissecta(f, alvo, CATRE15.x, CAX + 3.2); f(T === 'chega799' ? a : b); }
  // K19 · orar: as mãos juntam 0,3 s DEPOIS de "orem" (falha); d4 com as mãos a 24,01 px (falha) e a 24,00 px (passa); as mãos a v 479,99 (falha) e 480 (passa)
  if (T === 'oraTarde' && em('05')) for (const k of ['d1', 'd4', 'd5']) if (_pose[k]) Object.assign(_pose[k].arms, JUNTA(ease(t, 8.8, 9.2)));
  if ((T === 'ora2401' || T === 'ora2400') && em('05') && D4 && t >= 9.0) { const h = (T === 'ora2401' ? 24.01 : 24.0) / 2; Object.assign(D4.arms, ikBaixo(-1, 300 - h, 650), ikBaixo(1, 300 + h, 650)); }
  if ((T === 'ora479' || T === 'ora480') && em('05') && D4 && t >= 9.0) { const v = T === 'ora479' ? 479.99 : 480; Object.assign(D4.arms, ikRamo(-1, 292, v, -1), ikRamo(1, 308, v, 1)); }
  // ═════════ [177 r2] os casos das regras K20 (o plano 09: a palma e as peças) e K21 (o pessoal no mesmo lugar): cada um com um caso que PRECISA falhar e um no LIMITE EXATO que NÃO pode acusar ═════════
  // K20a · a palma de merc fica parada no 1º servo (falha); a palma anda 7,99% (falha) e 8,00% (passa) da largura do lugar da 1ª palma (bissecção no u da mão, v fixo)
  if (T === 'palmaParada' && em('09') && Mc) Object.assign(Mc.arms, ikBaixo(1, 430, 585));
  if ((T === 'palma799' || T === 'palma800') && em('09') && Mc) { const f = u => { Object.assign(Mc.arms, ikBaixo(1, u, 585)); return palmaDesl177().d; };
    const [a, b] = bissecta(f, T === 'palma799' ? 0.0799 : 0.08, 430, 620); f(b); }
  // K20c · a peça de quem pega fica no repouso (falha); percorre 7,99% (falha) e 8,00% (passa) da largura até a mão: a peça anda em linha reta do repouso até onde estaria (bissecção)
  if (T === 'tarefaParada' && em('09') && _tar177 && t >= 23.8) for (const i of _tar177.itens) { i.A.m.position.add(i.rest.clone().sub(ptAdereco(i.A, ...i.gr))); i.A.m.updateMatrixWorld(true); }
  if ((T === 'tarefaPerc799' || T === 'tarefaPerc800') && em('09') && _tar177 && t >= 23.8) { const i = _tar177.itens[0], A = i.A, base = A.m.position.clone(), d0 = i.rest.clone().sub(ptAdereco(A, ...i.gr));
    const f = s => { A.m.position.copy(base).add(d0.clone().multiplyScalar(1 - s)); A.m.updateMatrixWorld(true); return percorrido177(i); }; const [a, b] = bissecta(f, T === 'tarefaPerc799' ? 0.0799 : 0.08, 0, 1); f(b); }
  // K20d · a peça já chegou ANTES da palavra \"trabalho\" (falha: andou 0,6 m para o lado); anda 8,00% da largura antes de 23,24 (falha) e 7,99% (passa)
  if ((T === 'tarefaCedo' || T === 'tarefaCedo800' || T === 'tarefaCedo799') && em('09') && _tar177 && t <= 23.2) { const i = _tar177.itens[0], A = i.A, base = A.m.position.clone(), Rr = camR(); A.m.updateMatrixWorld(true);
    const f = m => { A.m.position.copy(base).addScaledVector(Rr, m); A.m.updateMatrixWorld(true); return percorrido177(i); };
    if (T === 'tarefaCedo') f(0.6); else { const [a, b] = bissecta(f, T === 'tarefaCedo799' ? 0.0799 : 0.08, 0, 1.5); f(b); } }
  // K20e · os dois servos pegam o MESMO desenho (falha)
  if (T === 'tarefaIgual' && em('09') && _tar177 && t >= 23.8 && _tar177.itens.length > 1) _tar177.itens[1] = { ..._tar177.itens[1], A: _tar177.itens[0].A };
  // K20b · a pega da peça a 2,01% (falha) e a 2,00% (passa) da largura da mão (a peça anda de lado, bissecção)
  if ((T === 'tarefaMao201' || T === 'tarefaMao200') && em('09') && _tar177 && t >= 23.8) { const i = _tar177.itens[0], A = i.A, base = A.m.position.clone(), Rr = camR();
    const f = m => { A.m.position.copy(base).addScaledVector(Rr, m); A.m.updateMatrixWorld(true); return naMao177(i); }; const [a, b] = bissecta(f, T === 'tarefaMao201' ? 0.0201 : 0.02, 0, 1.5); f(b); }
  // K21 · o pessoal: d5 some no 01 / no 05 / no 18 (falha: era o defeito da r1); d5 a 1,01 cm do lugar dele (falha) e a 1,00 cm (passa)
  if (T === 'pessoalSome01' && em('01')) cards.d5.m.visible = false;
  if (T === 'pessoalSome05' && em('05')) cards.d5.m.visible = false;
  if (T === 'pessoalSome18' && em('18')) cards.d5.m.visible = false;
  if ((T === 'pessoalTroca' || T === 'pessoal1cm') && em('05')) mv('d5', PESSOAL.d5[0] + (T === 'pessoalTroca' ? 0.0101 : 0.01), PESSOAL.d5[1]);
}
