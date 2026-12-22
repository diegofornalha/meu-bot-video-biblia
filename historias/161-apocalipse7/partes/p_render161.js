  // ——— [161] ajudantes do quadro (só câmera, adereços e poses já aprovadas: nenhum recurso novo de desenho, regra 191) ———
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');          // fala séria (129/133/137/139/148/150/159)
  const fA2 = (a, b) => fala(t, a, b, 'falaAlegre', 'alegre');     // fala alegre (regra 30: sorriso aberto)
  const fP = (a, b) => fala(t, a, b, 'falaPerplexo', 'perplexo');  // a pergunta perplexa (133/150)
  const umB = (P, k, sd) => { const A = vai(P, k), n = sd < 0 ? ['armL', 'bendL'] : ['armR', 'bendR']; return { [n[0]]: A[n[0]], [n[1]]: A[n[1]], ...(k > 0.85 && P.concha ? { concha: P.concha } : {}) }; };
  const acenoC = (t0, a = 7, d = 0.45) => (t > t0 && t < t0 + d ? a * Math.sin(Math.PI * (t - t0) / d) : 0);
  const alE = (A, B, y = 1.0) => [(A[0] + B[0]) / 2, y, (A[1] + B[1]) / 2];
  const cm = (al, a, b, y0, y1, d0, d1, dy = 0.1, fov = 36) => camMove(t, a, b, pos(al, y0, d0, dy), pos(al, y1, d1, dy), al, al, fov);
  const um = (k, P, p = {}, y = 0) => P_(k, P[0], P[1], { e: 'serenoN', look: 0, ...SOLTO_O, ...p }, y);
  // a figura de LUZ (anjo ou ser vivente): sem rosto e sem orelhas (Z6), as asas de pena batendo devagar, o brilho ATRÁS do peito (glowPeito de 108: dono = ela, abaixo do topo da cabeça)
  //   (com o SELO na mão, sem o brilho do peito: o selo de ouro passaria NA FRENTE dele e faria borda dura, regra 140)
  const luzF = (k, P, p = {}, y = 0, asa = {}, brilho = true) => { if (SERES.includes(k)) ESC[k] = 1.2; else ESC[k] = 1.12;
    P_(k, P[0], P[1], { e: 'serenoN', look: 0, ...SOLTO_O, semOrelhas: true, ...p }, y); asas(k, t, { aberta: 0, fase: (SEED[k] || 3) * 0.37, vel: 4.5, amp: 6, ...asa });
    // [v164 r3] as ASAS acompanham o CORPO desenhado: de joelhos o corpo desce 210 px (0,42 m) no cartão e o lean gira o desenho no pé (v 975 = 0,05 m) — sem isso as asas ficavam
    //   paradas no alto, soltas acima dos ombros de quem se ajoelha (o 22). De pé e sem lean (todos os outros planos) nada muda
    { const po = _pose[k] || {}, aj = po.aj || 0, th = -(po.lean || 0) * Math.PI / 180; for (const a of ASAS[k]) { const bx = a.s * 0.14, by = 1.06 - 0.42 * aj - 0.05; a.pv.position.x = bx * Math.cos(th) - by * Math.sin(th); a.pv.position.y = 0.05 + bx * Math.sin(th) + by * Math.cos(th); a.pv.rotation.z += th; } }
    if (brilho) glowPeito(k, 0.22, 1.0, 560); };
  const patmos = () => { amb('aurora161'); semNevoa(); };
  const ceuDeus = () => { amb('ceu161'); semNevoa(); _ceu161 = true; };
  // o NASCENTE: uma FAIXA de luz morna deitada no horizonte do mar (peças achatadas: largura ≥ 3× a altura — nunca disco nem sol: NS)
  //   (acesa DEPOIS da câmera do plano: a faixa fica INTEIRA acima da linha do horizonte, nada a esconde atrás do mar — sem borda dura, regra 140)
  let _nascO = 0, _nascSobre = false; const nascente = (o = 1, sobre = false) => { _nascO = o; _nascSobre = sobre; _nasc161 = true; };   // sobre: a faixa soma POR CIMA do anjo e do selo (sem teste de profundidade) — só nos planos sem João
  const CL = (o, k) => { contraluzDe(k, o * CL_F); glowSemChao(); glowSemTopo150(k); };   // o contraluz ATRÁS dos ombros (regra 128) de 150, nada sobre a cabeça
  // o SELO na mão direita de k (pelo botão: o corpo pendurado, a base para baixo) — registrado como SEGURO (regra 16)
  const seloNaMao = (k, rot = 0, sd = 1) => { const W0 = maoW(k, sd); ancora(SELO161, ...SELO_PEGA, W0, L); if (rot) { SELO161.m.rotateZ(rot); const d = W0.clone().sub(ptAdereco(SELO161, ...SELO_PEGA)); SELO161.m.position.add(d); SELO161.m.updateMatrixWorld(); } segura('selo', k, sd, W0, '#e8b838'); };
  // o FIO DE LUZ do selo até a testa (peças 'q' ao longo da reta, sempre À FRENTE do plano do selo; a ponta cresce até tocar; NADA fica desenhado no rosto): k = até onde chegou
  const fioSelo = (S, F, k, o = 1) => { const n = 7; for (let i = 0; i <= n; i++) { const u = 0.2 + 0.8 * i / n, a = clamp((k - u) / 0.1 + 1); if (a <= 0.001) continue; const P = frente(S.clone().lerp(F, u), 0.06 + 0.45 * u); const sz = i < 1 ? 0.12 : lerp(0.2, 0.1, clamp((u - 0.75) / 0.25)), m = glowT('q', P.x, P.y, P.z, sz, 0.3 * o * a, sz); if (m) { m.userData.selo = true; m.material.depthTest = false; m.renderOrder = 20; } } };   // [v164] sem teste de profundidade (o selo cortava as peças: borda dura, regra 140); a ponta afina ao chegar à testa   // (o fio acende aos poucos depois de sair do selo: nada estoura no ouro)   // (peças largas e fracas: degradê suave, sem borda dura)   // [v164] as peças em lugares FIXOS (a 1ª, menor, já fora do ouro do selo: nada estoura nele) acendem quando o fio chega
  const testa = k => frente(rostoCartao(k, 0, -48), 0.03);
  // a multidão na escadaria: quem o plano mostra é decidido pelo grupo() (inteiro ou fora do quadro, regra 26); p = pose de cada um por cima da base
  // (cada GRUPO do plano decide quem aparece com a SUA chave: o visiveisPlano guarda o conjunto pelo nome do plano, e dois grupos no mesmo plano davam o mesmo conjunto)
  const comChave = (sufixo, f) => { const c0 = _cena; _cena = c0 + '#' + sufixo; try { return f(); } finally { _cena = c0; } };
  // quem aparece no plano, para gente em PÉ NUMA ALTURA (as fileiras nas nuvens): a mesma conta do visiveisPlano (7 amostras da câmera do plano; inteiro ou fora, regra 26;
  //   a cabeça fora com o corpo dentro sai, regra 52), medida na altura dos pés de cada um
  const visElev = (P0, ks) => { const key = _cena + '#ve' + ks[0]; if (_visCache[key]) return _visCache[key]; const ok = new Set(ks), spec = _camSpec;
    const viu = new Set();
    for (const tt of [0, 1, 2, 3, 4, 5, 6].map(i => i < 6 ? spec.a + (spec.b - spec.a) * i / 6 : spec.b - 1e-3)) { spec.f(tt); const Rr = camR();
      for (const k of ks) { const [x, z, y = 0] = P0[k]; let den = 0, fora = 0;
        for (const yy of [0.6, 1.34]) for (const sd of [-1, 1]) { const q = proj(x + Rr.x * 0.5 * sd, y + yy, z + Rr.z * 0.5 * sd); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) den++; else fora++; }
        if (den) viu.add(k);
        const qt = proj(x, y + 1.92, z), qc = proj(x, y + 0.76, z); if (den && fora) ok.delete(k); if (qt[2] < 1 && qt[1] > 1 && Math.abs(qc[0]) < 1 && Math.abs(qc[1]) < 1) ok.delete(k); }
      const ext = (x, z, y) => { const xa = proj(x - Rr.x * 0.28, y + 0.88, z - Rr.z * 0.28)[0], xb = proj(x + Rr.x * 0.28, y + 0.88, z + Rr.z * 0.28)[0]; return [Math.min(xa, xb), Math.max(xa, xb)]; };
      for (const k of ks) { if (_foco.includes(k) || !ok.has(k)) continue; const [x, z, y = 0] = P0[k], dk = cam.position.distanceTo(V3(x, y, z)), [o0, o1] = ext(x, z, y), qf = proj(x, y + 1.42, z);
        for (const f of _foco) { const Pf = POS161[f]; if (!Pf || f === k) continue; const [fx, fz, fy = 0] = Pf; if (cam.position.distanceTo(V3(fx, fy, fz)) > dk - 0.05) continue;
          const [f0, f1] = ext(fx, fz, fy), cob = Math.max(0, Math.min(o1, f1) - Math.max(o0, f0)) / Math.max(1e-6, o1 - o0), yt = proj(fx, fy + 1.75, fz)[1], yb = proj(fx, fy, fz)[1];
          if ((qf[0] > f0 && qf[0] < f1 && qf[1] < yt && qf[1] > yb) || (cob > 0.15 && cob < 0.9)) ok.delete(k); } } }
    for (const k of ks) if (!viu.has(k)) ok.delete(k);
    spec.f(_t); _visCache[key] = ok; return ok; };
  const multidao = (base = {}, p = {}, ks = MULT161) => { const v = visElev(MULT_P, ks); for (const k of ks) if (v.has(k)) { const [x, z, y] = MULT_P[k]; P_(k, x, z, { e: 'alegre', look: 0, ...SOLTO_O, ...base, ...(p[k] || {}) }, y); } return v; };
  const anciaos = (ks, base = {}, p = {}) => { const v = visElev(Object.fromEntries(ks.map(k => [k, [AN_P[k][0], AN_P[k][1], 0]])), ks); for (const k of ks) if (v.has(k)) P_(k, AN_P[k][0], AN_P[k][1], { e: 'serenoN', look: 0, ...SOLTO_O, ...base, ...(p[k] || {}) }); return v; };
  // figuras de LUZ em grupo: quem o plano mostra também é decidido por plano (inteiro ou fora: regra 26)
  const luzes = (P0, p = {}, asa = {}, brilho = true) => { const ks = Object.keys(P0), v = visElev(Object.fromEntries(ks.map(k => [k, [P0[k][0], P0[k][1], P0[k][2] || 0]])), ks); for (const k of ks) if (v.has(k)) luzF(k, [P0[k][0], P0[k][1]], p, P0[k][2] || 0.05, asa, brilho); return v; };
  const trono = (o = 1, kd = 1, soPoca = false) => colunaDeus161(o, kd, soPoca);
  const pousa161 = (A, F, Wp) => ancora(A, F[0], F[1], Wp, L);
  // o PANO nas DUAS mãos de quem lava: o meio da barra de cima no ponto C; a cor vai do cinza-pardo ao branco (kb); os braços resolvidos para as pegas (regra 16)
  const lavaPano = (kd, kb, k = 'lv1') => { const cor = mixc(PANO_SUJO, PANO_BRANCO, kb), [u, v] = caminho161(LAVA_U, kd), Wm = poseCartao(k, u, v);   // [v164] o pano na mão DIREITA, preso pelo meio da barra de cima: a mão leva o pano (regra 16)
    const po = _pose[k]; um(k, LAVA_P, { e: po.e, look: po.look, cabeca: po.cabeca, queixo: po.queixo, segura: true, ...SOLTO_O, ...ikRamo(1, u, v, 1) }); const Wh = maoW(k, 1); ancora(PANO161, ...PANO_PEGA, Wh, L, cor); segura('pano', k, 1, Wh, cor); };
  const cordeiro = (cab = 0) => bicho161(CORDEIRO, CORD_P.x, CORD_P.z, 0, t, { s: CORD_S, y: CORD_P.y, cab });
  // a PALMA na mão (lado sd) de k: a haste presa na mão (PALMA_PEGA), o ramo para CIMA, registrada como SEGURA (regra 16)
  const palmaNa = (A, k, sd) => { const W0 = maoW(k, sd); ancora(A, ...PALMA_PEGA, W0, L); segura('palma', k, sd, W0, '#6eae46'); };
  const PALMA_ALTA = sd => ({ ...SOLTO_O, ...ikBaixo(sd, sd > 0 ? 480 : 120, 610) });   // a mão de fora à altura do peito, o cotovelo baixo (regra 3): o ramo sobe AO LADO da cabeça, sem encostar nela
  const PALMA_BAIXA = sd => ({ ...SOLTO_O, ...ikBaixo(sd, sd > 0 ? 462 : 138, 690) });  // a mão de fora ao lado da coxa, o ramo em pé ao lado do corpo
  const palmas = (ks, kk) => { let i = 0; for (const k of ks) { if (!cards[k].m.visible || i >= PALMAS161.length) continue; const sd = 1; palmaNa(PALMAS161[i++], k, sd); } };   // (todos com a mão DIREITA: o mesmo vão entre vizinhos)
  const poseP = (k, kk) => { const sd = 1, A = gesto(PALMA_ALTA(sd), 0), B0 = PALMA_BAIXA(sd), Bt = PALMA_ALTA(sd), M = angMix(B0, Bt, kk), n = sd < 0 ? ['armL', 'bendL'] : ['armR', 'bendR']; return { [n[0]]: M[n[0]], [n[1]]: M[n[1]] }; };

  // a COLUNA de luz de Deus sobre o TRONO VAZIO (só luz: as peças alongadas do feixe de 105/148/159, do chão até FORA do quadro; kd = a frente que desce)
  //   À FRENTE do trono (o trono e o Cordeiro dentro da luz: nada opaco na frente dela, regra 140) e a POÇA no chão diante do estrado: nunca disco, sol ou auréola (TR)
  const COL161 = { c: [TRN[0], TRN[1] + 1.3], faixas: [-0.3, 0.3], larg: 1.0, n: 7, y0: 1.2, passo: 2.4, alto: 4.8, o: 0.1 };   // (até 18 m: sai do quadro também no plano dos anjos, olhando para o alto)
  const colunaDeus161 = (o = 1, kd = 1, soPoca = false) => { const ponta = lerp(9.5, -0.5, kd), ms = [];
    if (!soPoca) for (const dx of COL161.faixas) for (let i = 0; i < COL161.n; i++) { const yc = COL161.y0 + i * COL161.passo, v = clamp((yc + COL161.alto / 2 - ponta) / COL161.alto); if (v <= 0.01) continue;
      const m = glowT('p', COL161.c[0] + dx, yc, COL161.c[1], COL161.larg, COL161.o * v * o, COL161.alto); if (m) { m.userData.trono = true; m.userData.feixe = 'largo'; m.userData.luzDe = 'deus'; ms.push(m); } }
    glowSemChao(); POCA_H.position.set(TRN[0], 0.045, TRN[1] + 1.6); POCA_H.scale.set(2.6, 0.9, 1); POCA_H.visible = kd > 0.98; POCA_H.material.opacity = 0.9 * o;
    _trono161 = soPoca ? null : { ms, o }; return ms; };   // [v164] soPoca: só a poça acesa no estrado (a coluna fica fora do quadro inteira)

  if (t < 3.64) {
    // ——— 01 · "joão tá lá, na dele, só recebendo visão atrás de visão,": PATMOS ao amanhecer (o mar à direita, a faixa morna no horizonte); JOÃO de pé na pedra da praia,
    //      sereno; a LUZ atrás dos ombros dele CRESCE em "visão" (2,61): ele recebe a visão ———
    _cena = '01 visoes'; _foco = ['joaoap']; _alt = 0.40; _fora = true;
    patmos(); nascente(); cm([JOP[0], 1.1, JOP[1]], 0, 3.64, 40, 37, 6.0, 5.7, -0.2);
    const kv = ease(t, ...VISAO01);
    um('joaoap', JOP, { e: t < 2.8 ? 'serenoN' : 'perplexo', look: -0.1, cabeca: 0, ergue: 0.1 * kv });
    CL(0.3 + 0.45 * kv, 'joaoap');
    _muda150 = { k: 'joaoap', a: VISAO01[0], b: VISAO01[1] };
  } else if (t < 5.66) {
    // ——— 02 · "quando do nada ele vê": João de perto; a luz atrás dele cresce de novo em "visão," (3,64) e a cabeça e as pupilas VIRAM para o mar (à direita) em "vê" (5,52) ———
    _cena = '02 ve'; _foco = ['joaoap']; _alt = 0.40; _fora = true;
    patmos(); nascente(); cm([JOP[0], 1.2, JOP[1]], 3.64, 5.66, 28, 31, 3.7, 3.55, -0.45);
    const kl = ease(t, ...VISAO02), kv = ease(t, ...VE02);
    um('joaoap', JOP, { e: 'perplexo', look: lerp(-0.1, 0.6, kv), cabeca: lerp(0, 5, kv), ergue: 0.1 + 0.05 * kv });
    CL(0.75 + 0.25 * kl, 'joaoap');
    _vira150 = { k: 'joaoap', a: VE02[0], b: VE02[1] + 0.03, dir: 1 };
  } else if (t < 7.50) {
    // ——— 03 · "um anjo subindo do oriente": sobre o MAR, contra a faixa morna do nascente (nenhum sol), o ANJO de luz SOBE ≥ 15% da altura da tela (câmera fixa), as asas
    //      batendo; o selo pendurado na mão direita ———
    _cena = '03 sobe'; _foco = ['anjo1']; _alt = 0.25; _fora = true;
    patmos(); nascente(1, true);
    { const al = [ANJO_SOBE[0], 2.1, ANJO_SOBE[1]]; camAt(pos(al, 0, 8.8, -1.0), al, 36); }
    const ks = ease(t, ...SOBE03);
    luzF('anjo1', ANJO_SOBE, { ...SOLTO_O, ...ikBaixo(1, 430, 560) }, lerp(0.35, 2.45, ks), { aberta: 0.2 + 0.4 * Math.sin(Math.PI * ks), vel: 7, amp: 10 }, false);
    seloNaMao('anjo1');
    _sobe161 = { k: 'anjo1', a: SOBE03[0], b: SOBE03[1] };
  } else if (t < 9.05) {
    // ——— 04 · "com um selo do Deus vivo.": o anjo de perto, no alto; a mão direita ERGUE o selo de ouro LISO à frente do peito (nenhuma letra, nenhum símbolo) ———
    _cena = '04 selo'; _foco = ['anjo1']; _alt = 0.40; _fora = true;
    patmos(); nascente(1, true);
    { const al = [ANJO_SOBE[0], 2.45 + 0.95, ANJO_SOBE[1]]; cm(al, 7.50, 9.05, -14, -10, 5.6, 5.45, -0.3); }   // [v164 r2 · bloqueante 6] mais longe: o anjo INTEIRO com as asas (a cabeça ~21% da largura, era 41%, nunca um disco de luz que enche o quadro)
    const ke = ease(t, ...SELO04) * (1 - ease(t, 8.65, 9.0));
    luzF('anjo1', ANJO_SOBE, { ...SOLTO_O, ...angMix({ ...SOLTO_O, ...ikBaixo(1, 430, 560) }, { ...SOLTO_O, ...ikBaixo(1, 452, 470) }, ke), cabeca: 3 * ke, look: 0.3 * ke }, 2.45, { aberta: 0.3 }, false);
    seloNaMao('anjo1', 0.45 * ke);   // [v164 r3] ao subir, o carimbo INCLINA para fora (a face de baixo à vista): nunca pendurado como um sino
    _obj = ['o selo', [SELO161.m]];
  } else if (t < 11.40) {
    // ——— 05 · "aí o anjo chega com voz forte": na PRAIA, o anjo CHEGA voando baixo da direita para a esquerda (câmera fixa, ≥ 1/3 da largura: regra 10) e pousa; em "voz
    //      forte" abre a palma ESQUERDA para a esquerda (para onde estão os quatro) ———
    _cena = '05 chega'; _foco = ['anjo1']; _alt = 0.30; _fora = true;
    patmos(); nascente(1, true);
    { const al = [(CHEGA_X[0] + CHEGA_X[1]) / 2, 1.35, CHEGA_Z]; camAt(pos(al, 0, 8.3, 0.1), al, 36); }
    const k = ease(t, ...CHEGA5T), x = lerp(CHEGA_X[0], CHEGA_X[1], k), kp = ease(t, ...PALMA05);
    luzF('anjo1', [x, CHEGA_Z], { look: -0.45, cabeca: -3, ...SOLTO_O, ...ikBaixo(1, 430, 560), ...umB(FALA_PE161, kp, -1) }, 0.55 * (1 - k) + 0.05, { aberta: 0.2, vel: 6, amp: 9 }, false);
    seloNaMao('anjo1');
    _partida = { anjo1: proj(x, 1.1, CHEGA_Z)[0] };
  } else if (t < 13.47) {
    // ——— 06 · "pros quatro anjos que podem causar dano": os QUATRO anjos de luz em fila na areia (cada um inteiro e separado: regra 134), olhando para a direita (para o
    //      que chegou), as mãos baixas e paradas ———
    _cena = '06 quatro'; _foco = [...ANJOS161]; _alt = 0.25; _fora = true;
    patmos(); nascente();
    { const al = [(QUATRO_P[0][0] + QUATRO_P[3][0]) / 2, 1.3, QUATRO_P[0][1]]; cm(al, 11.40, 13.47, -6, -3, 11.4, 11.2, 0.2); }
    ANJOS161.forEach((k, i) => luzF(k, QUATRO_P[i], { look: 0.45, cabeca: 2 }, 0.05, { aberta: 0.05 }));
    _grupo = { nome: 'os quatro anjos', ks: [...ANJOS161], n: 4, cabecas: true };
  } else if (t < 17.56) {   // [v164 r2] o 07 termina depois de "árvores" (16,80–17,52)
    // ——— 07 · "e manda: 'não encosta na terra, no mar, nem nas árvores,": o anjo do selo na beira da praia, a PALMA do "não" à frente do peito (regra 3); atrás dele, no
    //      mesmo quadro, o MAR (à esquerda), a TERRA e as ÁRVORES (à direita): tudo intacto e calmo ———
    _cena = '07 nao'; _foco = ['anjo1']; _alt = 0.30; _fora = true;
    patmos(); nascente(0.8, true);
    { const al = [NAO7P[0], 1.4, NAO7P[1]]; cm(al, 13.47, 17.56, -84, -80, 8.2, 8.0, 0.35); }
    const kn = ease(t, ...NAO07) * (1 - ease(t, 17.1, 17.5));
    { const M = misturaPose(SOLTO_O, NAO161E, kn); luzF('anjo1', NAO7P, { look: 0, ...SOLTO_O, ...ikBaixo(1, 430, 560), armL: M.armL, bendL: M.bendL, ...(kn > 0.8 ? { palmas: 'e' } : {}) }, 0.05, { aberta: 0.1 }, false); }   // [v164] a palma do "não" na mão ESQUERDA, à frente do peito; a direita fica parada com o selo (o cotovelo dela não troca de lado: regra 48)
    seloNaMao('anjo1');
  } else if (t < 19.035) {   // [v164 r3] o 08 termina DEPOIS do fim de "testa" (a voz até 19,03; era 19,02, no meio do "ta"), antes de "os servos" (19,04)
    // ——— 08 · "até a gente selar na testa": o anjo no ALTO, à esquerda e à frente do primeiro SERVO; do selo sai um FIO DE LUZ que desce na diagonal (de CIMA) e TOCA a
    //      testa dele em "testa" (18,65); ele fecha os olhos sereno, sorri, e a luz cresce atrás dos ombros. Nenhuma marca fica desenhada ———
    _cena = '08 selar'; _foco = ['anjo1', 'sv1']; _alt = 0.40; _fora = true;
    patmos(); nascente(0.6, true);
    const S1 = SV_P.sv1, A8 = [S1[0] + 0.56, S1[1] - 0.35];   // (a câmera olha para a terra: +x fica à ESQUERDA da tela)
    { const al = [S1[0] + 0.36, 1.55, S1[1] - 0.15]; cm(al, 17.56, 19.035, 184, 187, 5.8, 5.65, 0.25); }
    const kf = ease(t, ...SELA08), kt = ease(t, TOCA08, TOCA08 + 0.3);
    um('sv1', S1, { e: t < TOCA08 ? 'serenoN' : (t < TOCA08 + 0.25 ? 'reverente' : 'alegre'), look: -0.4, cabeca: -2, ergue: 0.1 * kt });
    luzF('anjo1', A8, { look: 0.4, cabeca: 3, ...SOLTO_O, ...ikBaixo(1, 470, 520) }, 1.2, { aberta: 0.15 }, false);
    seloNaMao('anjo1', -0.5);
    const S = ptAdereco(SELO161, ...SELO_BASE), F = testa('sv1'); fioSelo(S, F, kf, 1 - 0.4 * kt);
    if (kt > 0.01) CL(0.6 * kt, 'sv1');
    _sela161 = { k: 'sv1', S, F, kf, a: SELA08[0], b: SELA08[1] };
    _obj = ['o selo', [SELO161.m]];
    _grupo = { nome: 'o anjo e o servo', ks: ['anjo1', 'sv1'], n: 2, cabecas: true };
  } else if (t < 20.55) {
    // ——— 09 · "os servos do nosso Deus",": os TRÊS servos (peles e roupas variadas), a luz atrás de cada um acende, um por um (assinalados) ———
    _cena = '09 servos'; _foco = ['sv1', 'sv2', 'sv3']; _alt = 0.25; _fora = true;
    patmos(); nascente(0.6);
    { const al = [SV_P.sv2[0], 1.3, SV_P.sv2[1]]; cm(al, 19.035, 20.55, 186, 184, 8.2, 8.0, 0.3); }
    for (const k of SERVOS) { const s0 = k === 'sv1' ? 1 : ease(t, ...SELA09[k]);
      um(k, SV_P[k], { e: s0 > 0.5 ? 'alegre' : 'serenoN', look: -0.3, cabeca: -1, ergue: 0.1 * s0 }); CL(0.45 * s0, k); }
    _grupo = { nome: 'os servos', ks: [...SERVOS], n: 3, cabecas: true };
  } else if (t < 22.64) {
    // ——— 10 · "e joão ouve o número certinho:": João de perto (do outro lado); a cabeça INCLINA e vira o ouvido para o alto, o rosto erguido, atento (nenhum número na tela) ———
    _cena = '10 ouve'; _foco = ['joaoap']; _alt = 0.40; _fora = true;
    patmos(); nascente();
    cm([JOP[0], 1.2, JOP[1]], 20.55, 22.64, -32, -35, 3.85, 3.7, -0.45);
    const ko = ease(t, ...OUVE10);
    um('joaoap', JOP, { e: 'perplexo', look: lerp(0, -0.35, ko), cabeca: lerp(0, -7, ko), ergue: 0.15 * ko });
    CL(0.6, 'joaoap');
  } else if (t < 26.47) {
    // ——— 11 · "144 mil, de todas as tribos de israel.": na TERRA da ilha, as TRIBOS (12 cores de manto, peles variadas) em três fileiras alternadas, vistas do alto ———
    _cena = '11 tribos'; _foco = ['tb4', 'tb5', 'tb6']; _alt = 0.18; _fora = true;
    patmos(); nascente(0.6);
    { const al = [PT, 1.2, -0.8]; cm(al, 22.64, 26.47, -4, 4, 13.0, 12.6, 0.5); }
    grupo(TRIBO_P, { luz: L, base: { e: 'alegre', look: 0 }, p: {} });
    _grupo = { nome: 'as tribos', ks: ['tb4', 'tb5', 'tb6'], n: 3, cabecas: true };
  } else if (t < 28.18) {   // [v164 r2] o 12 termina depois de "olha" (27,84–28,16)
    // ——— 12 · "depois disso, ele olha": João de perto; a cabeça e as pupilas VIRAM para o ALTO à esquerda (para a visão do céu) em "olha" (27,84) ———
    //      [v164 r2 · bloqueante 1] a LUZ DA VISÃO cresce DENTRO do plano: o céu de Patmos clareia (azul → azul-claro, a mesma família: regra 23) quando ele olha para o alto,
    //      e o corte para o céu de Deus chega sem salto de brilho (regra 15) — nada escurece em lugar nenhum (a ceu161b, que baixava a luz do 13, saiu)
    _cena = '12 olha'; _foco = ['joaoap']; _alt = 0.40; _fora = true;
    patmos(); amb('aurora161', 'visao161', ease(t, 27.3, 28.15)); nascente();
    cm([JOP[0], 1.2, JOP[1]], 26.47, 28.18, 18, 15, 4.3, 4.15, -0.45);
    const ko = ease(t, ...OLHA12);
    um('joaoap', JOP, { e: t < 27.84 ? 'serenoN' : 'perplexo', look: lerp(0.05, -0.6, ko), cabeca: lerp(0, -4, ko), ergue: 0.2 * ko });
    CL(0.6 + 0.25 * ko, 'joaoap');   // (a luz atrás dele cresce um pouco quando ele olha; o que clareia o quadro é o céu da visão — visao161 — sem estourar o branco no contraluz)
    _olha150 = { k: 'joaoap', a: OLHA12[0], b: OLHA12[1] + 0.03, dir: -1 };
  } else if (t < 29.64) {   // [v164 r2] o 13 termina depois de "multidão" (28,96–29,60)
    // ——— 13 · "e aparece uma multidão": o CÉU (o mar de vidro, a escadaria branca); a fileira da frente de BRANCO e, atrás dela, as outras fileiras APARECEM por ESCALA
    //      dentro da luz (regra 14: nada translúcido), uma depois da outra ———
    _cena = '13 aparece'; _foco = ['m3', 'm4']; _alt = 0.25; _fora = true;
    ceuDeus();   // [v164 r2 · bloqueante 1] a MESMA luz do céu desde o 1º quadro (a ceu161b, que escurecia o começo do 13, saiu: o salto se resolve no 12)
    { const al = [CEUX + 4.7, 1.6, -0.4]; cm(al, 28.18, 29.64, -2, 0, 7.7, 7.9, -0.05); }
    const esc = k => { const r = Math.floor(MULT161.indexOf(k) / NCOL); if (r === 0) return 1; const t0 = APARECE13[0] + (r - 1) * 0.25; return 0.55 + 0.45 * ease(t, t0, t0 + 0.35); };
    for (const k of MULT161) { const s = esc(k); if (s < 0.999) ESC[k] = s; }
    multidao({ look: 0 }, {}, MULT161, null);
    for (const k of MULT161) { if (!cards[k].m.visible) continue; const s = esc(k); if (s < 0.999) { const Q = atras(V3(MULT_P[k][0], MULT_P[k][2] + 0.95, MULT_P[k][1]), 0.2); glowT('q', Q.x, Q.y, Q.z, 1.1, 0.35 * Math.sin(Math.PI * (s - 0.55) / 0.45), 1.6); } }   // a luz onde a pessoa SURGE (atrás do cartão, sem dono: some quando ela está inteira)
    _mv161 = { ks: MULT161 };
    _grupo = { nome: 'a multidão', ks: ['m3', 'm4'], n: 2, cabecas: true };
  } else if (t < 31.50) {
    // ——— 14 · "que ninguém consegue nem contar,": do ALTO, a multidão inteira de branco na escadaria (fileira atrás de fileira, até a última), a câmera subindo ———
    _cena = '14 contar'; _foco = ['m4']; _alt = 0.11; _fora = true;
    ceuDeus();
    { const al = [CEUX + 5.75, 2.6, -1.4]; cm(al, 29.64, 31.50, 2, 5, 21.5, 22.5, 1.6); }
    multidao({ look: 0 });
    _mv161 = { ks: MULT161 };
  } else if (t < 33.73) {
    // ——— 15 · "de toda nação, povo e língua,": de perto, rostos de NAÇÕES diferentes lado a lado (peles clara, média e escura, cabelos e véus diferentes), a MESMA veste branca ———
    _cena = '15 nacoes'; _foco = ['m3', 'm4']; _alt = 0.33; _fora = true;
    ceuDeus();
    { const al = [CEUX + 4.7, 1.45, -0.3]; cm(al, 31.50, 33.73, -3, 2, 7.6, 7.5, 0.1); }
    multidao({ look: 0 }, { m3: { look: 0.2 }, m4: { look: -0.2 } });
    _mv161 = { ks: MULT161 };
    _grupo = { nome: 'nações', ks: ['m3', 'm4'], n: 2, cabecas: true };
  } else if (t < 36.05) {   // [v164 r2] o 16 termina no silêncio depois de "mão, em" (36,00–36,16)
    // ——— 16 · "geral de branco, com palmas na mão,": a fileira da frente (e as de trás) de BRANCO; em "palmas" (35,00) as PALMAS sobem na mão de fora de cada um, ao lado do corpo ———
    _cena = '16 palmas'; _foco = ['m3', 'm4']; _alt = 0.25; _fora = true;
    ceuDeus();
    { const al = [CEUX + 4.7, 1.6, -0.4]; cm(al, 33.73, 36.05, 3, 1, 9.6, 9.4, -0.05); }
    const kp = ease(t, ...PALMAS16), P = {}; for (const k of MULT161) P[k] = poseP(k, kp);
    multidao({ look: 0 }, P);
    palmas(MULT161, kp);
    _palmas161 = { ks: ['m3', 'm4'], desde: PALMAS16[1] };
    _obj = ['as palmas', _segura.filter(sg => sg.nome === 'palma' && _foco.includes(sg.dono)).map(sg => PALMAS161.find(A => A.m.visible && ptAdereco(A, ...PALMA_PEGA).distanceTo(sg.P) < 0.02)).filter(Boolean).map(A => A.m)];
    _mv161 = { ks: MULT161 };
    _grupo = { nome: 'de branco', ks: ['m3', 'm4'], n: 2, cabecas: true };
  } else if (t < 38.10) {
    // ——— 17 · "em pé diante do trono e do cordeiro.": o plano geral do CÉU: à esquerda o TRONO de ouro VAZIO com a COLUNA de luz que desce sobre ele (Deus só como luz) e o
    //      CORDEIRO branco no estrado; à direita a multidão DE PÉ na escadaria, todos olhando para o trono ———
    _cena = '17 trono'; _foco = ['m1']; _alt = 0.10; _fora = true;   // (plano de situação: o trono e a multidão INTEIROS no mesmo quadro vertical pedem 25 m de distância; o verbo é estado — "em pé diante")
    ceuDeus();
    { const al = [CEUX - 2.0, 1.8, -1.2]; cm(al, 36.05, 38.10, 0, 3, 24.5, 24.1, 2.2); }   // [v164] mais perto: a fileira da frente ≥ 10% e a coluna a ≥ 15% da borda
    trono(); cordeiro();
    anciaos(ANCIAOS, { look: -0.1 });
    { const P = {}; for (const k of MULT161) P[k] = poseP(k, 1); multidao({ look: -0.6, cabeca: -3 }, P, MULT161); palmas(MULT161, 1); }
    // (o trono e o Cordeiro aqui pequenos, mas INTEIROS: o objeto do verbo de perto é o 19)
    _mv161 = { ks: MULT161 };
    _grupo = { nome: 'de pé', ks: ['m1', 'm8'], n: 2, cabecas: true };
  } else if (t < 41.72) {   // [v164 r2] o 18 termina depois de "Deus," (41,40–41,71), antes de "que" (41,73)
    // ——— 18 · "e eles gritam tipo coro: 'a salvação é do nosso Deus,": a multidão de perto, as PALMAS erguidas, TODOS falando juntos (a mesma boca alegre no mesmo tempo:
    //      o coro), olhando para o trono (à esquerda) ———
    _cena = '18 coro'; _foco = ['m3', 'm4']; _alt = 0.30; _fora = true;
    ceuDeus();
    { const al = [CEUX + 4.7, 1.6, -0.4]; cm(al, 38.10, 41.72, -6, -4, 7.7, 7.5, 0.05); }
    const P = {}; for (const k of MULT161) P[k] = { ...poseP(k, 1), e: t < 38.6 ? 'alegre' : fA2(...CORO18) };
    multidao({ look: -0.5, cabeca: -3 }, P);
    palmas(MULT161, 1);
    _mv161 = { ks: MULT161 };
    _grupo = { nome: 'eles', ks: ['m3', 'm4'], n: 2, cabecas: true };
  } else if (t < 43.62) {
    // ——— 19 · "que tá no trono, e do cordeiro"": o TRONO VAZIO na luz (a coluna desce de fora do quadro sobre ele e a poça acende o estrado) e, à frente, o CORDEIRO branco de
    //      perfil, inteiro, sem ferida (nada vermelho); os anciãos dos lados; a câmera se aproxima do Cordeiro em "cordeiro" (42,92) ———
    _cena = '19 cordeiro'; _foco = ['ser1', 'ser2']; _alt = 0.14; _fora = true;
    BANCOS_MULT161.forEach(m => { m.visible = false; });   // [v164 r3] a multidão não está neste plano: os bancos de nuvem dela, VAZIOS, ficariam cortados pela borda (junto das cabeças): saem inteiros
    ceuDeus();
    { const al = [TRN[0], 1.1, TRN[1] + 0.0]; cm(al, 41.72, 43.62, 0, 2, 16.2, 15.8, 0.6); }
    trono(); cordeiro();
    anciaos(ANCIAOS, { look: 0 }, { an1: { look: -0.4, cabeca: -2 }, an4: { look: 0.4, cabeca: 2 } }); luzes(SER_P, { look: 0 }, { aberta: 0.3 }, false);
    _obj = ['o trono e o cordeiro', [TRONO161, CORDEIRO.G]];
    _grupo = { nome: 'os seres', ks: ['ser1', 'ser2'], n: 2, cabecas: true };
  } else if (t < 45.02) {   // [v164 r2] o 20 termina depois de "anjos," (44,64–45,00), antes de "os anciãos" (45,04)
    // ——— 20 · "e ao redor os anjos,": do ALTO, os ANJOS de luz em roda por trás do trono (asas de pena), o trono na luz no meio ———
    _cena = '20 anjos'; _foco = [...ANJOS161]; _alt = 0.10; _fora = true;
    BANCOS_MULT161.forEach(m => { m.visible = false; });   // [v164 r3] a multidão não está neste plano: os bancos de nuvem dela, VAZIOS, ficariam cortados pela borda (junto das cabeças): saem inteiros
    ceuDeus();
    { const al = [TRN[0], 8.9, TRN[1] - 6.5]; cm(al, 43.62, 45.02, -2, 2, 27.5, 27.0, -4.5); }
    trono(); cordeiro();
    anciaos(ANCIAOS);
    luzes(ANJO_RODA, { look: 0 }, { aberta: 0.4 }, false); luzes(SER_P_CHAO, { look: 0 }, { aberta: 0.3 }, false);   // [v164 r4] o ser3 já no chão (fora deste quadro, embaixo)
    _grupo = { nome: 'os anjos', ks: [...ANJOS161], n: 4, cabecas: true };   // [v164 r2] a checagem das cabeças LIGADA (sem isenção)
  } else if (t < 47.15) {   // [v164 r2] bloqueante 2: o 21 termina depois de "viventes" (46,72–47,12) e ANTES de "se jogam" ("se" 47,20): o verbo inteiro no 22
    // ——— 21 · "os anciãos e os quatro seres viventes": os quatro ANCIÃOS de branco (sem coroa) em volta do trono e, atrás, os quatro SERES VIVENTES (silhuetas de luz maiores,
    //      asas de pena); todos de pé, de frente para o trono ———
    _cena = '21 seres'; _foco = [...ANCIAOS, ...SERES]; _alt = 0.09; _fora = true;
    BANCOS_MULT161.forEach(m => { m.visible = false; });   // [v164 r3] a multidão não está neste plano: os bancos de nuvem dela, VAZIOS, ficariam cortados pela borda (junto das cabeças): saem inteiros
    ceuDeus();
    { const al = [TRN[0], 1.6, TRN[1] - 1.6]; cm(al, 45.02, 47.15, -2, 1, 27.4, 27.0, 3.6); }   // [v164 r3] câmera mais ALTA: com o chão de vidro de volta, o HORIZONTE (linha chão/céu, salto ≈ 55 no RGB) passava na altura das cabeças/queixos; agora fica acima delas (regras 136/139)
    trono(); cordeiro();
    anciaos(ANCIAOS, {}, { an1: { look: -0.4, cabeca: -2 }, an2: { look: -0.4, cabeca: -2 }, an3: { look: 0.4, cabeca: 2 }, an4: { look: 0.4, cabeca: 2 } });
    luzes(SER_P_CHAO, { look: 0 }, { aberta: lerp(0.3, 4, ease(t, 46.2, 47.0)) }, false);   // [v164 r3] em "seres viventes" os quatro RECOLHEM as asas (abaixadas, junto do corpo) antes de se prostrarem no 22   // [v164 r4 · regra 181] o ser3 já NO CHÃO (entre an3 e an4, atrás): no corte 21 → 22 ele fica no MESMO lugar
    _grupo = { nome: 'anciãos e seres', ks: [...ANCIAOS, ...SERES], n: 8, cabecas: true };
  } else if (t < 54.00) {
    // ——— 22 · "se jogam com o rosto no chão e soltam um 'amém' com louvor, glória, sabedoria, ação de graças,": [v164 r4 · bloqueante 1] a PROSTRAÇÃO DE PERFIL (regras 57/74/127):
    //      a câmera DE LADO e mais baixa (de frente para o lado esquerdo do trono), os dois anciãos do lado ESQUERDO do trono (an4 e an3, nos MESMOS lugares do 21) e o ser
    //      vivente ser3 (no chão desde o fim do 21) DESENHADOS DE PERFIL (toon2 drawPerfil), olhando para o trono (à direita, fora do quadro). Em "jogam" (47,40–47,70) ajoelham
    //      (as solas à mostra atrás, regra 53) e o corpo se DOBRA sobre os joelhos (47,50–47,85): as costas arredondadas, o ROSTO virado para o chão com o nariz e a testa
    //      encostados nele e as mãos espalmadas no chão ao lado da cabeça (dobrado, nunca deitado: regra 74) — assim até o "amém" (o PR confere de 47,86 a 49,45, todo o
    //      "rosto no chão" 47,84–48,96); no "amém" (49,50–49,90) o tronco sobe e o rosto se ergue, a boca abre NELE (49,80); louvam falando (an4, o da frente, abre a palma de cá para cima, 50,72) e se
    //      erguem no fim (52,95–53,45). O chão de vidro à vista; a câmera se aproxima enquanto eles descem e se afasta quando se erguem; o estrado (à direita) sai inteiro do quadro.
    //      O cartão desliza junto com o desenho (os pés fixos no chão): de pé o desenho fica no meio do cartão (o mesmo lugar do 21), dobrado ele vai para trás no cartão ———
    _cena = '22 jogam'; _foco = ['an4', 'an3', 'ser3']; _alt = 0.25; _fora = false; _ora = true;
    ceuDeus();
    ESTRADO161.forEach(m => { m.visible = false; }); BANCO_SERES161.forEach(m => { m.visible = false; });   // (como no r3: o estrado, à direita, e o banco de nuvem dos seres, no alto, ficariam
    //   CORTADOS pela borda deste quadro — e o banco VAZIO no lugar de ser1, cuja cabeça sairia pelo alto: a regra 52 o tira do quadro); saem inteiros e voltam no reset
    { const C = CAM22, al = [TRN[0] + C.ax, C.ay, TRN[1] + C.az], PT = pos(al, C.yaw, C.d, C.h), PW = pos(al, C.yaw, C.d * C.w, C.h * C.w);
      const f = tt => { const kz = ease(tt, 47.15, C.z1) * (1 - ease(tt, 52.85, 53.6)); camAt(PW.map((v, i) => lerp(v, PT[i], kz)), al, C.fov, false); };
      f(t); _camSpec = { a: 47.15, b: 54.00, f }; }   // (a câmera do plano INTEIRO para quem decide o que entra no quadro: regra 165)
    const kj = ease(t, ...JOGA22) * (1 - ease(t, ...LEVANTA22)), ka = ease(t, ...AMEM22), kl = ease(t, ...LOUVOR22) * (1 - ease(t, ...LEVANTA22));   // (de pé no fim, as mãos descem junto)
    const kp = ease(t, ...PROSTRA22) * (1 - ka);   // a prostração: dobra até o rosto encostar no chão; no "amém" o tronco e o rosto sobem
    const ef = t < AMEM22[0] ? (t > JOGA22[1] ? 'reverente' : 'serenoN') : fA2(...FALA22), Rr = camR();
    const perf = (k, P0, luz) => { const s = luz ? 1.2 : 1, ax = lerp(292, 60, kj), dr = Math.sign((TRN[0] - P0[0]) * Rr.x + (TRN[1] - P0[1]) * Rr.z) || 1, d = dr * (292 - ax) * 0.002 * s;
      const P = [P0[0] + Rr.x * d, P0[1] + Rr.z * d], pp = { e: luz ? 'serenoN' : ef, ajoelhado: kj, solas: kj > 0.4, perfil: { kj, kp, ka, kl: k === 'an4' ? kl : 0, dir: dr, ax, alvo: [TRN[0], TRN[1]] } };   // (todos louvam erguendo o rosto e falando; a palma aberta para cima só em an4, o da frente: a mão de an3 estendida ia parar junto das do ser atrás, regra 121)
      if (luz) { luzF(k, P, pp, SER3_CHAO[2], { aberta: 4, amp: 0 }, false); ASAS[k].forEach(a => { a.pv.visible = false; }); } else um(k, P, pp); };   // (o ser de perfil tem as asas DESENHADAS, recolhidas nas costas)
    perf('an4', AN_P.an4); perf('an3', AN_P.an3); perf('ser3', SER3_CHAO.slice(0, 2), true);
    if (kj > 0.001) _ajoelha = { k: 'an4', ks: ['an4', 'an3', 'ser3'] };
    _prostra161 = { ks: ['an4', 'an3', 'ser3'], a: PR22[0], b: PR22[1] };
    _grupo = { nome: 'anciãos e seres', ks: ['an4', 'an3', 'ser3'], n: 3, cabecas: true };
  } else if (t < 56.58) {
    // ——— 23 · "honra, poder e força, tudo junto.": [v164 r2] a MULTIDÃO de branco de 3/4 pela esquerda (outro ângulo e outro enquadramento que o 17, o geral com o trono),
    //      as palmas erguidas, todos alegres louvando juntos; o trono fica fora do quadro, à esquerda ———
    _cena = '23 junto'; _foco = ['m3', 'm4']; _alt = 0.10; _fora = true;   // [v164 r2] a fileira da frente no centro (o plano novo é da multidão)
    ceuDeus();
    { const al = [CEUX + 4.7, 2.2, -1.6]; cm(al, 54.00, 56.58, -18, -14, 14.0, 13.6, 1.4); }   // [v164 r2] OUTRO plano que o 17: a MULTIDÃO de branco de 3/4 pela esquerda, as palmas erguidas, todos louvando juntos (o trono fica fora do quadro, à esquerda; o 17 é o geral com o trono)
    // [v164 r2] o trono, a coluna e o Cordeiro ficam FORA deste quadro (à esquerda): não são postos (a coluna fora do quadro não conta perto da borda)
    anciaos(ANCIAOS, { e: 'alegre' });
    luzes(SER_P, { look: 0 }, { aberta: 0.3 }, false); luzes(ANJO_RODA, { look: 0 }, { aberta: 0.4 }, false);
    const P = {}; for (const k of MULT161) P[k] = { ...poseP(k, 1), e: 'alegre' };
    multidao({ look: -0.6, cabeca: -3 }, P);
    palmas(MULT161, 1);
    _mv161 = { ks: MULT161 };
    _grupo = { nome: 'tudo junto', ks: ['m3', 'm4'], n: 2, cabecas: true };
  } else if (t < 59.25) {
    // ——— 24 · "aí um dos anciãos vira pra joão e cutuca:": JOÃO (à esquerda) e o ANCIÃO (an4, à direita) lado a lado; o ancião VIRA a cabeça e as pupilas para João em
    //      "vira" (57,76) e encosta a mão no OMBRO dele em "cutuca" (58,72), com o cotovelo dobrado (regras 154/188/197) ———
    _cena = '24 cutuca'; _foco = ['joaoap', 'an4']; _alt = 0.30; _fora = true;
    ceuDeus();
    ESTRADO161.forEach(m => { m.visible = false; }); BANCO_SERES161.forEach(m => { m.visible = false; });   // [v164 r3 · bloqueante 2] nos closes 24–28 o estrado e o banco VAZIO dos seres só caberiam como FATIAS na borda e junto das cabeças: saem do quadro inteiros (voltam no reset)
    cm(alE(JD, AD, 1.05), 56.58, 59.25, -3, 0, 6.3, 6.15, 1.1);   // [v164 r3] câmera mais ALTA: com o chão de vidro de volta, o HORIZONTE (linha chão/céu, salto ≈ 55 no RGB) passava na altura das cabeças/queixos; agora fica acima delas (regras 136/139)
    const kv = ease(t, ...VIRA24T), kc = ease(t, ...CUTUCA24) * (1 - ease(t, 58.98, 59.25));
    um('joaoap', JD, { e: 'alegre', look: 0.1, cabeca: 0 });
    poe('an4', ...AD); const W0 = poseCartao('joaoap', 380, 476), M0 = bracoPos(SOLTO_O, -1).mao, MT = uvVis('an4', W0);
    const bt = kc > 0.001 ? ikRamo(-1, lerp(M0[0], MT[0], kc), lerp(M0[1], MT[1], kc), 1) : SOLTO_O;   // [v164] o ALVO anda em linha reta (regra 5) com o ramo do cotovelo FIXO (baixo, junto do corpo: regras 48/197); no ombro de João, no alto (v ≤ 490: regra 188)
    um('an4', AD, { e: 'alegre', look: lerp(0.1, -0.6, kv), cabeca: lerp(0, -4, kv), ...SOLTO_O, armL: bt.armL, bendL: bt.bendL });
    if (kc > 0.95) _ombro = { quem: 'an4', sd: -1, outro: 'joaoap' }; if (kc > 0.02) _toques.push(['an4', 'joaoap']);   // (o toque no ombro: a mão encostada não é "mãos dadas")   // o cotovelo BAIXO (ramo fixo de maoNoB: regras 48/197)
    _olha150 = { k: 'an4', a: VIRA24T[0], b: VIRA24T[1] + 0.03, dir: -1 };
    _grupo = { nome: 'os dois', ks: ['joaoap', 'an4'], n: 2, cabecas: true };
  } else if (t < 62.05) {
    // ——— 25 · "'quem é esse povo de branco, e de onde veio?'": o ANCIÃO de perto PERGUNTA, a palma DIREITA aberta para o lado da multidão de branco (à direita, ao fundo) ———
    _cena = '25 quem'; _foco = ['an4']; _alt = 0.40; _fora = true;
    ceuDeus();
    ESTRADO161.forEach(m => { m.visible = false; }); BANCO_SERES161.forEach(m => { m.visible = false; });   // [v164 r3 · bloqueante 2] nos closes 24–28 o estrado e o banco VAZIO dos seres só caberiam como FATIAS na borda e junto das cabeças: saem do quadro inteiros (voltam no reset)
    cm([AD[0], 1.2, AD[1]], 59.25, 62.05, 14, 11, 4.0, 3.85, 1.0);   // [v164 r3] câmera mais ALTA: com o chão de vidro de volta, o HORIZONTE (linha chão/céu, salto ≈ 55 no RGB) passava na altura das cabeças/queixos; agora fica acima delas (regras 136/139)
    const kp = ease(t, ...POVO25) * (1 - ease(t, 61.55, 62.0));
    um('an4', AD, { e: t < 59.45 ? 'alegre' : (t < 61.7 ? fP(59.45, 61.7) : 'perplexo'), look: 0.3, cabeca: 2, ...umB(FALA_PD161, kp, 1) });
  } else if (t < 65.60) {
    // ——— 26 · "e joão fica só: 'meu senhor... tu que sabe.'": João (à esquerda) de outro ângulo, perplexo; FALA e, em "tu" (64,80), a palma para cima estendida para o ancião ———
    _cena = '26 senhor'; _foco = ['joaoap', 'an4']; _alt = 0.30; _fora = true;
    ceuDeus();
    ESTRADO161.forEach(m => { m.visible = false; }); BANCO_SERES161.forEach(m => { m.visible = false; });   // [v164 r3 · bloqueante 2] nos closes 24–28 o estrado e o banco VAZIO dos seres só caberiam como FATIAS na borda e junto das cabeças: saem do quadro inteiros (voltam no reset)
    cm(alE(JD, AD, 1.05), 62.05, 65.60, -7, -4, 6.9, 6.75, 1.1);   // [v164 r3] câmera mais ALTA: com o chão de vidro de volta, o HORIZONTE (linha chão/céu, salto ≈ 55 no RGB) passava na altura das cabeças/queixos; agora fica acima delas (regras 136/139)
    const kp = ease(t, ...TU26) * (1 - ease(t, 65.3, 65.58));
    um('joaoap', JD, { e: t < 63.47 ? 'perplexo' : fP(63.47, 65.39), look: 0.5, cabeca: 3, ...umB(FALA_PD161, kp, 1) });
    um('an4', AD, { e: t < 62.5 ? 'perplexo' : 'serenoN', look: -0.5, cabeca: -3 });
    if (t >= TU26[1] && t < 65.3) _tu150 = { k: 'joaoap', alvo: 'an4', sd: 1, desde: TU26[1] };
    _grupo = { nome: 'os dois', ks: ['joaoap', 'an4'], n: 2, cabecas: true };
  } else if (t < 67.64) {   // [v164 r2] o 27 termina depois de "são os" (67,33–67,60), antes de "que vêm" (67,68)
    // ——— 27 · "e o ancião entrega: 'são os": o ANCIÃO de perto (do outro lado), sereno, começa a responder ———
    _cena = '27 entrega'; _foco = ['an4']; _alt = 0.40; _fora = true;
    ceuDeus();
    ESTRADO161.forEach(m => { m.visible = false; }); BANCO_SERES161.forEach(m => { m.visible = false; });   // [v164 r3 · bloqueante 2] nos closes 24–28 o estrado e o banco VAZIO dos seres só caberiam como FATIAS na borda e junto das cabeças: saem do quadro inteiros (voltam no reset)
    cm([AD[0], 1.2, AD[1]], 65.60, 67.64, 30, 33, 3.7, 3.6, 1.0);   // [v164 r3] câmera mais ALTA: com o chão de vidro de volta, o HORIZONTE (linha chão/céu, salto ≈ 55 no RGB) passava na altura das cabeças/queixos; agora fica acima delas (regras 136/139)
    um('an4', AD, { e: t < 67.3 ? 'serenoN' : fN(67.3, 67.62), look: -0.35, cabeca: -2 });
  } else if (t < 69.40) {   // [v164 r2] o 28 termina no silêncio depois de "tribulação;" (69,23–69,55)
    // ——— 28 · "que vêm da grande tribulação;": uma FILA de gente de branco VEM andando da esquerda (de onde estão as nuvens escuras, longe) para a direita, para a luz (câmera
    //      fixa: ≥ 1/3 da largura) ———
    _cena = '28 vem'; _foco = ['m16', 'm17']; _alt = 0.25; _fora = true;
    ceuDeus();
    ESTRADO161.forEach(m => { m.visible = false; }); BANCO_SERES161.forEach(m => { m.visible = false; });   // [v164 r3 · bloqueante 2] nos closes 24–28 o estrado e o banco VAZIO dos seres só caberiam como FATIAS na borda e junto das cabeças: saem do quadro inteiros (voltam no reset)
    { const al = [(VEM_X.m17[0] - 0.45 + VEM_X.m16[1] + 0.45) / 2, 1.3, VEM_Z]; camAt(pos(al, 0, 8.2, 1.6), al, 36); }   // [v164 r3] câmera mais ALTA: com o chão de vidro de volta, o HORIZONTE (linha chão/céu, salto ≈ 55 no RGB) passava na altura das cabeças/queixos; agora fica acima delas (regras 136/139)
    // [v164 r3 · bloqueante 3] as NUVENS ESCURAS saem do 28 (cortadas pela borda esquerda, liam como tempestade): a fila vem da esquerda, de fora do quadro, para a luz
    const k = clamp((t - VEM28[0]) / (VEM28[1] - VEM28[0])), anda = t > VEM28[0] && t < VEM28[1];
    for (const kk of ['m16', 'm17']) { const [a, b] = VEM_X[kk], x = lerp(a, b, k); um(kk, [x, VEM_Z], { e: 'alegre', look: 0.4, cabeca: 2, ...(anda ? passo(t + SEED[kk] * 0.1, 6.5) : {}) }); }
    _partida = { m17: proj(lerp(...VEM_X.m17, k), 1.0, VEM_Z)[0] };
    _grupo = { nome: 'os que vêm', ks: ['m16', 'm17'], n: 2, cabecas: true };
  } else if (t < 71.56) {   // [v164 r2] o 29 termina depois de "branco" (71,28–71,52): o pano fica branco NA palavra, dentro do 29
    // ——— 29 · "lavaram as roupas e deixaram branco": junto do estrado, quem LAVA mergulha o PANO cinza-pardo na BACIA de água clara (o pano DESCE até a água) e o ergue; as
    //      faíscas de luz saem do brilho atrás do CORDEIRO (no quadro) e chegam ao pano, que fica BRANCO — nada de sangue, nada vermelho ———
    _cena = '29 lavaram'; _foco = ['lv1']; _alt = 0.40; _fora = true;
    ceuDeus();
    BANCO_SERES161.forEach(m => { m.visible = false; });   // [v164 r3] o banco VAZIO dos seres (ninguém nele neste plano) ficaria cortado pela borda esquerda: sai inteiro; o estrado, com o Cordeiro, fica
    { const al = [TRN[0] + 1.45, 0.95, TRN[1] + 1.8]; cm(al, 69.40, 71.56, 14, 17, 5.6, 5.45, 0.0); }   // [v164 r3] câmera mais BAIXA (na altura da cintura; a ALTA tirava o pano da água na projeção): com o chão de vidro de volta, o HORIZONTE (linha chão/céu, salto ≈ 55 no RGB) passava na altura das cabeças/queixos; agora fica acima delas (regras 136/139)
    trono(0.8, 1, true); cordeiro(0.1);
    APOIO161.visible = true; APOIO161.position.set(APOIO_P[0], APOIO_H / 2, APOIO_P[1]); APOIO161.updateMatrixWorld(true);
    pousa161(BACIA161, BACIA_FUNDO, V3(APOIO_P[0], APOIO_H, APOIO_P[1]));
    const kd = ease(t, LAVA29[0], LAVA29[1]) * (1 - ease(t, LAVA29[1] + 0.05, LAVA29[2])), kb = ease(t, ...BRANCO29);
    // as mãos seguram a BARRA de cima do pano: em cima (no peito) → em baixo (o pano dentro da bacia) → em cima de novo
    um('lv1', LAVA_P, { e: 'alegre', look: -0.2, cabeca: -1, queixo: 0.2 * kd });
    lavaPano(kd, kb);   // [v164] a mão no alto do peito → desce pelo meio do corpo até a bacia, o cotovelo junto do corpo (regras 4/197)
    const kl = ease(t, ...LUZ29); if (kl > 0.001 && kl < 0.999 || (t >= LUZ29[0] && t < BRANCO29[1])) { const Q = ptAdereco(PANO161, 110, 40), A0 = V3(TRN[0] + 1.0, 1.1, TRN[1] + 1.35); let chegou = false; for (let i = 0; i < 6; i++) { const u = clamp(kl * 1.15 - i * 0.07); if (u <= 0.01) continue; if (u >= 0.999) { if (chegou) continue; chegou = true; } const P = A0.clone().lerp(Q, u); P.y += 0.25 * Math.sin(Math.PI * u); const Pf = frente(P, 0.6), mf = glowT('q', Pf.x, Pf.y, Pf.z, 0.09, 0.22 * (1 - 0.5 * clamp((u - 0.85) / 0.15)), 0.09);   /* [v164] as que já chegaram ao pano não se empilham (uma só, mais fraca: nada estoura no branco) */ if (mf) { mf.material.depthTest = false; mf.renderOrder = 20; } } }   // [v164] sem teste de profundidade: a bacia e o pano não cortam as faíscas (regra 140)   // (as faíscas passam À FRENTE do pano: nada as esconde)
    _lava161 = { a: LAVA29[0], m: LAVA29[1], b: BRANCO29[1], kb, kd };
    _obj = ['o pano e a bacia', [PANO161.m, BACIA161.m]];
  } else if (t < 72.85) {
    // ——— 30 · "no sangue do cordeiro."": o CORDEIRO branco de perto, de perfil, inteiro e sem ferida, na luz do estrado; quem lavou ao lado, com o pano BRANCO no peito, olha para ele ———
    _cena = '30 sangue'; _foco = ['lv1']; _alt = 0.30; _fora = true;
    BANCOS_MULT161.forEach(m => { m.visible = false; });   // [v164 r3] a multidão não está neste plano: os bancos de nuvem dela, VAZIOS, ficariam cortados pela borda (junto das cabeças): saem inteiros
    BANCO_SERES161.forEach(m => { m.visible = false; });   // (e o banco VAZIO dos seres, cortado à esquerda: ninguém nele neste plano)
    ceuDeus();
    { const al = [TRN[0] + 1.5, 0.85, TRN[1] + 1.7]; cm(al, 71.56, 72.85, -4, -1, 7.0, 6.8, 0.15); }
    trono(0.8, 1, true); cordeiro(0.15);
    APOIO161.visible = true; APOIO161.position.set(APOIO_P[0], APOIO_H / 2, APOIO_P[1]); APOIO161.updateMatrixWorld(true);
    pousa161(BACIA161, BACIA_FUNDO, V3(APOIO_P[0], APOIO_H, APOIO_P[1]));   // [v164] a bacia segue no lugar (regra 181)
    um('lv1', LAVA_P, { e: 'alegre', look: -0.5, cabeca: -3 });
    lavaPano(0, 1);
    _lava161 = { a: 0, m: 0, b: 0, kb: 1, kd: 0 };
    _obj = ['o cordeiro', [CORDEIRO.G]];
  } else {
    // ——— 31 · "fica aquela sensação quieta de vitória depois de atravessar o pior.": o plano final do CÉU: a multidão INTEIRA de branco com as palmas, serena e sorrindo; os
    //      anciãos, os seres e os anjos em volta do trono na luz; João e o ancião à frente; a câmera sobe devagar ———
    _cena = '31 vitoria'; _foco = ['m4']; _alt = 0.10; _fora = true;
    ceuDeus();
    { const al = [CEUX + 5.75, 2.6, -1.4]; cm(al, 72.85, DUR, -3, 2, 21.5, 23.0, 1.8); }
    const P = {}; for (const k of MULT161) P[k] = { ...poseP(k, 1), e: 'alegre' };
    multidao({ look: -0.4, cabeca: -2 }, P);
    palmas(MULT161, 1);
    _mv161 = { ks: MULT161 };
    _grupo = { nome: 'a multidão', ks: ['m4'], n: 1, cabecas: true };
  }
  // [161] o NASCENTE acende DEPOIS da câmera do plano: as duas faixas deitadas inteiras ACIMA da linha do horizonte (a de baixo nasce 1 m acima da altura da câmera, a 156 m)
  if (_nascO) { const yc = cam.position.y; for (const m of [glowT('q', PM, yc + 5.0, PM_MAR - 150, 120, 0.17 * _nascO, 8), glowT('q', PM, yc + 10.5, PM_MAR - 150, 170, 0.08 * _nascO, 15)]) if (m && _nascSobre) { m.material.depthTest = false; m.renderOrder = 20; } }
