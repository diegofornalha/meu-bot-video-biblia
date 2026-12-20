  // ——— [143] ajudantes do quadro (de 138/133/132, aprovados: nenhum recurso novo de desenho, regra 191) ———
  fachada143();
  _ceuOuro = false; _aParte = null; _anciao = null; _ombros143 = []; _filipos = false; _carta143 = null;
  const semChao = () => { if (!globalThis.GLOW_NO_CHAO) glowSemChao(); };   // (o caso 'glowChao' desliga isto e PRECISA acusar L5)
  const penaMao = kr => { const Hm = maoW('paulo', 1), P = noRaio(Hm, cam.position.distanceTo(Hm) - 0.06); PENA.visible = true; PENA.position.copy(P); PENA.rotation.set(0, lerp(yawDe(PENA), 0, kr), lerp(-0.45, -0.3, kr)); PENA.translateY(-0.06); PENA.updateMatrixWorld(true); segura('pena', 'paulo', 1, Hm, '#f2eee6'); _escreve = true; };
  const TINT_PEGA = V3(TINT.x, ESCR_H + 0.012 + 0.06, TINT.z);
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');
  const fT = (a, b) => fala(t, a, b, 'falaTriste', 'sad');   // [de 132] a fala PREOCUPADA de olhos ABERTOS (os olhos e as sobrancelhas do 'sad' fixos, a boca falaN)
  const alP = [PQ[0] + 0.25, 1.2, PQ[1]];
  const pulsoAc = (tt, ts, a = 5, d = 0.4) => ts.reduce((s, t0) => s + (tt > t0 && tt < t0 + d ? a * Math.sin(Math.PI * (tt - t0) / d) : 0), 0);
  // a MÃO NO OMBRO de 091/088/133/138 (aprovada): o caminho da mão pelo ALVO (sobe junto do próprio corpo e só depois vai ao ombro desenhado do outro); [143] cada par entra
  //   em _ombros143 (a T1 herdada mede só o último _ombro: a auditoria143 mede TODOS, com a mesma conta); [143 · revisão 1, ponto 4] du = onde, na largura do ombro do
  //   outro, a mão pousa (22 = o de 138, para o lado do pescoço; o toque do 20 usa TOQUE_DU, para o lado de FORA do ombro, longe do contorno da cabeça)
  const maoOmbro = (quem, outro, sd, k, lean, pat = 0, du = 22) => { const OD = OMBRO_DES[sd > 0 ? 0 : 1], P = poseCartao(outro, OD[0] + sd * du, OD[1] - 4).add(V3(0, TESTE === 'ombro10' ? -0.26 * (ESC[outro] || 1) : 0, 0)), [u, v] = noDesenho(quem, P, 0, lean), alvo = { ...SOLTO_O, ...ikBaixo(sd, u, v + pat) };
    const s0 = bracoPos(SOLTO_O, sd).mao, mid = [300 + sd * 150, 535], k1 = sm(clamp(k / 0.45)), k2 = sm(clamp((k - 0.45) / 0.55));
    const uu = k < 0.45 ? lerp(s0[0], mid[0], k1) : lerp(mid[0], u, k2), vv = k < 0.45 ? lerp(s0[1], mid[1], k1) : lerp(mid[1], v + pat, k2);
    const D = k >= 1 ? alvo : { ...SOLTO_O, ...ikBaixo(sd, uu, vv) }; if (k >= 1) { _ombro = { quem, sd, P, outro }; _consolo = { quem, outro }; _ombros143.push({ quem, sd, outro }); } return sd > 0 ? { armR: D.armR, bendR: D.bendR } : { armL: D.armL, bendL: D.bendL }; };
  // a luz suave ATRÁS de Paulo (a de 133/138: luzAtras + contraluz, sem corte no chão) e a casa escurecendo junto (o mesmo CASA_ESCURO de 133/138)
  // [143 · revisão 1, ponto 6] a luz NÃO é mais a de trás dos ombros (lia auréola concêntrica à cabeça): ela ENTRA PELA BORDA ESQUERDA do quadro, como luz de uma janela fora
  //   de cena — duas peças alongadas do pool 'p' (as mesmas do contraluz: nenhum recurso novo) ATRÁS do plano de Paulo, com o centro FORA do quadro (nunca disco, nunca sol);
  //   o lado mais claro é a borda, não o contorno da cabeça (L3 confere). A casa escurece junto (o mesmo CASA_ESCURO de 133/138).
  const luzP = (kl, kd) => { hemi.intensity *= 1 - CASA_ESCURO * kd; key.intensity *= 1 - CASA_ESCURO * kd; if (kl > 0.01) { luzLado('paulo', kl, LUZ_LADO); semChao(); } if (kl >= 0.999) _luzMente = { ks: ['paulo'] }; };
  // a câmera do 01 num instante (para o braço do último quadro do 01 visto por ela: o corte 01 → 02) e o cálculo com a câmera posta lá (só a POSIÇÃO: é o que noDesenho/uvVis usam)
  const CAM01 = [cAng(alP, 12, 5.1, 21), cAng(alP, 14, 4.8, 17)], cam01 = tt => { const k = sm(tt / 3.85); return CAM01[0].map((v, i) => lerp(v, CAM01[1][i], k)); };
  const naCam = (P, fn) => { const C0 = cam.position.clone(); cam.position.set(...P); const r = fn(); cam.position.copy(C0); return r; };
  const pena5 = () => _borda5.push(['a pena', [PENA]], ['o pergaminho', [PERG]]);
  // FILIPOS (a): Lídia e as duas crianças (a escala 0,72 das crianças: a régua E1)
  const trio = (p = {}, base = {}) => { amb('roma'); ESC.crianca = 0.72; ESC.crianca2 = 0.72;
    P_('lidia', ...FIL_L.lidia, { e: 'serenoN', look: 0.35, ...base, ...(p.lidia || {}) });
    P_('crianca', ...FIL_L.crianca, { e: 'serenoN', look: -0.35, ...base, ...(p.crianca || {}) });
    P_('crianca2', ...FIL_L.crianca2, { e: 'serenoN', look: 0.35, ...base, ...(p.crianca2 || {}) });
    _grupo = { nome: 'vocês (Lídia e as crianças)', ks: [...LID_KS], n: 3, cabecas: true }; };
  // FILIPOS (b): a comunidade em ARCO em volta do leitor (as mesmas posições nos dois planos: regras 105/113/156)
  const roda = (p = {}, base = {}) => { amb('roma'); ESC.crianca = 0.72; ESC.crianca2 = 0.72;
    for (const k of FIL_KS) P_(k, ...FIL[k], { e: 'serenoN', look: OLHA_LEITOR[k], ...base, ...juntaDe(k), ...(p[k] || {}) });
    _grupo = { nome: 'a comunidade (todos de 09/14/17 também)', ks: [...FIL_KS], n: FIL_KS.length, cabecas: true }; _filipos = true; };
  const alF = (y = 0.9) => [FIL_C[0], y, FIL_C[1]], alL = (y = 0.8) => [LID_C[0], y, LID_C[1]];
  // o olhar de Paulo no fim do 13 (para o contraplano do 14: E2 confere com este mesmo valor, sem depender de quadros anteriores — regra 198)
  const lookP13 = tt => lerp(-0.45, 0.45, ease(tt, 30.25, 30.7));
  // a carta aberta do fiel (a de 076/086), à altura da barriga (CARTA_V)
  const leCarta = () => ({ ...SOLTO_O, ...cartaPose(CARTA_AB, CARTA_V, CARTA_DU), carta: true, look: 0, ...LE_ROSTO });

  if (t < 3.85) {
    // ——— 01 · "paulo tá ali escrevendo pros filipenses, com o coração pegando fogo, tipo": a casa à noite; a câmera DESCE do alto pela direita e se aproxima;
    //      PAULO escreve com vontade (a pena mais rápida) na folha em branco ———
    _cena = '01 escreve'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa();
    camMove(t, 0, 3.85, CAM01[0], CAM01[1], alP, alP, 38);
    P_('paulo', ...PQ, { e: 'serenoN', look: 0.45, queixo: 0.3, ...escrevePose(t, 8) });
    penaNaMao(); pena5();
  } else if (t < 6.0) {
    // ——— 02 · "decidido a não passar vergonha em nada.": de PERTO, pela ESQUERDA; a mão PARA sobre a folha, o rosto se ergue para nós em "decidido" (3,90) e acena firme
    //      (sem raiva) em "decidido" e em "nada" (5,60) ———
    _cena = '02 decidido'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa();
    { const a2 = [PQ[0] + 0.36, 1.2, PQ[1]]; camMove(t, 3.85, 6.0, pos(a2, -24, 4.6, 0.05), pos(a2, -21, 4.45, 0.05), a2, a2, 38); }
    const ku = ease(t, 3.95, 4.4), kw = ease(t, 3.85, 4.3);
    // (a mão no CORTE: o último quadro do 01 visto pela câmera do 01 — o mesmo braço desenhado, regra 81 — e daí a mão anda em reta até o ponto de parada visto daqui)
    const W1 = naCam(cam01(3.85 - 1 / 30), () => escrevePose(3.85 - 1 / 30, 8)), W2 = escrevePose(3.95, 8);
    P_('paulo', ...PQ, { e: 'serenoN', look: 0.45 * (1 - ku), queixo: 0.3 * (1 - ku), ergue: 0.1 * ku, aceno: pulsoAc(t, [4.45, 5.62], 6, 0.35), ...reta(W1, W2, kw) });
    penaNaMao(); pena5();
  } else if (t < 8.45) {
    // ——— 03 · "ele solta: 'seja vivendo ou morrendo,": de FRENTE; a pena vai ao tinteiro (6,15–6,6), a mão volta para o lado e a palma ESQUERDA se abre para cima em
    //      "seja" (7,0), falando ———
    _cena = '03 solta'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa();
    { const a3 = [PQ[0] + 0.5, 1.2, PQ[1]]; camMove(t, 6.0, 8.45, pos(a3, -5, 5.6, 0.15), pos(a3, -8, 5.3, 0.15), a3, a3, 38); }
    const kt = ease(t, 6.15, 6.6), kb = ease(t, 6.65, 7.1), kp = ease(t, 6.85, 7.3);
    const W0 = escrevePose(3.95, 8), NO = { ...SOLTO_O, ...maoNoB('paulo', 1, TINT_PEGA) }, A = t < 6.65 ? reta(W0, NO, kt) : angMix(NO, SOLTO_O, kb);
    P_('paulo', ...PQ, { e: fN(7.0, 8.31), look: 0, ergue: 0.1, ...SOLTO_O, armR: A.armR, bendR: A.bendR, armL: vai(FALA_E, kp).armL, bendL: vai(FALA_E, kp).bendL, ...(kp > 0.85 ? { concha: 'e' } : {}) });
    if (t >= 7.0 && t < 8.31) _falam.push('paulo');
    if (t < 6.6) penaMao(kt); else penaPousada();
    pena5();
  } else if (t < 10.75) {
    // ——— 04 · "cristo vai ser engrandecido no meu corpo",": mais ABERTO e pela direita; a casa escurece um pouco e a LUZ SUAVE cresce ATRÁS dele de "cristo" (8,53) até
    //      "engrandecido" (9,2–10,0) (nunca disco, nunca na frente: regras 13/28); o rosto se ergue, sereno; a palma desce no fim ———
    _cena = '04 engrandecido'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    camMove(t, 8.45, 10.75, pos(alP, 16, 6.0, 0.35), pos(alP, 12, 5.6, 0.32), alP, alP, 38);
    const kd = ease(t, 8.45, 9.6), kl = ease(t, ...LUZ4_T), ku = ease(t, 9.2, 9.7) * (1 - ease(t, 10.25, 10.7)), kx = ease(t, 10.1, 10.55);
    const esq = angMix(FALA_E, SOLTO_O, kx);
    P_('paulo', ...PQ, { e: fN(8.53, 10.53), look: 0, ergue: 0.1 + 0.15 * ku, ...SOLTO_O, armL: esq.armL, bendL: esq.bendL, ...(kx < 0.15 ? { concha: 'e' } : {}) });
    if (t >= 8.53 && t < 10.53) _falam.push('paulo');
    luzP(kl, kd); pena5();
  } else if (t < 12.1) {
    // ——— 05 · "e aí manda na lata:": de perto, pela ESQUERDA, a luz atrás; acena FIRME (sem raiva) em "manda" (11,11) e em "lata" (11,74) ———
    _cena = '05 manda'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    { const a5 = [PQ[0] + 0.34, 1.2, PQ[1]]; camMove(t, 10.75, 12.1, pos(a5, -14, 4.9, 0.05), pos(a5, -12, 4.75, 0.05), a5, a5, 36); }
    P_('paulo', ...PQ, { e: 'serenoN', look: 0, ergue: 0.1, aceno: pulsoAc(t, [11.15, 11.78], 6, 0.32) });
    luzP(1, 1); pena5();
  } else if (t < 15.4) {
    // ——— 06 · "'pra mim, viver é cristo; morrer é lucro'.": de PERTO, de frente e um pouco de baixo, a luz atrás; a palma ESQUERDA se abre em "viver" (12,85), o rosto se
    //      ergue em "cristo" (13,32), SERENO (nada de morte encenada: só o rosto em paz e a luz); a palma desce depois de "lucro" ———
    _cena = '06 viver'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    { const a6 = [PQ[0] + 0.28, 1.25, PQ[1]]; camMove(t, 12.1, 15.4, pos(a6, 8, 6.15, -0.05), pos(a6, 4, 5.8, -0.05), a6, a6, 36); }
    const kp = ease(t, 12.55, 13.0) * (1 - ease(t, 14.95, 15.35)), ku = ease(t, 13.3, 13.75) * (1 - ease(t, 14.9, 15.3));
    const esq = vai(FALA_E, kp);
    P_('paulo', ...PQ, { e: fN(12.24, 15.2), look: 0, ergue: 0.1 + 0.15 * ku, ...SOLTO_O, armL: esq.armL, bendL: esq.bendL, ...(kp > 0.85 ? { concha: 'e' } : {}) });
    if (t >= 12.24 && t < 15.2) _falam.push('paulo');
    luzP(1, 1); pena5();
  } else if (t < 18.2) {
    // ——— 07 · "só que do nada ele trava, porque ele fica tipo:": do ALTO, pela esquerda; a LUZ se apaga devagar (15,6–16,6) e a casa volta; em "trava" (16,54) o rosto
    //      desce para a folha e fica PENSATIVO (o 'sad' de olhos abertos de 132, quieto: sem mão no queixo, sem cabeça tombada) ———
    _cena = '07 trava'; _foco = ['paulo']; _alt = 0.40; _fora = false;   // (a câmera quase na altura dele: do alto a luz atrás que se apaga subia acima da cabeça e lia disco)
    casa(); penaPousada();
    camMove(t, 15.4, 18.2, pos(alP, -20, 4.45, 0.35), pos(alP, -17, 4.25, 0.3), alP, alP, 38);
    const kf = 1 - ease(t, 15.6, 16.6), kq = ease(t, 16.55, 17.0);
    P_('paulo', ...PQ, { e: t < 16.85 ? 'serenoN' : 'sad', look: 0.45 * kq, queixo: 0.25 * kq, ergue: 0.1 * (1 - kq) });
    luzP(kf, kf); pena5();
  } else if (t < 20.05) {
    // ——— 08 · "'pera… se eu continuo vivo,": de PERTO pela direita; pensativo, olha a folha; em "se eu continuo vivo" (18,91) ergue o rosto e fala, preocupado, de olhos
    //      abertos ———
    _cena = '08 pera'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    { const a8 = [PQ[0] + 0.3, 1.25, PQ[1]]; camMove(t, 18.2, 20.05, pos(a8, 14, 5.95, 0.05), pos(a8, 12, 5.6, 0.05), a8, a8, 36); }
    const ku = ease(t, 18.7, 19.15);
    P_('paulo', ...PQ, { e: t < 18.7 ? fT(18.31, 18.52) : fT(18.91, 20.02), look: 0.45 * (1 - ku), queixo: 0.25 * (1 - ku) });
    if ((t >= 18.31 && t < 18.52) || (t >= 18.91 && t < 20.02)) _falam.push('paulo');
    pena5();
  } else if (t < 22.4) {
    // ——— 09 · "meu trabalho dá fruto por vocês…": FILIPOS; LÍDIA com as duas CRIANÇAS; ela abre a palma para cima para o lado da criança em "fruto" (21,26): o acolher;
    //      as crianças olham para ela e as três sorriem ———
    _cena = '09 fruto'; _foco = [...LID_KS]; _alt = 0.25; _fora = true;
    const al = alL(0.8);
    camMove(t, 20.05, 22.4, cAng(al, -10, 6.5, 8), cAng(al, -7, 6.3, 8), al, al, 40);
    const ka = ease(t, 20.85, 21.3), ks = tt => t < tt ? 'serenoN' : 'alegre';
    trio({ lidia: { e: ks(21.35), look: 0.4, ...vai(ACOLHE_D, ka), ...(ka > 0.9 ? { concha: 'd' } : {}) }, crianca: { e: ks(21.45), ergue: 0.2 * ease(t, 21.2, 21.6) }, crianca2: { e: ks(21.5), ergue: 0.2 * ease(t, 21.25, 21.65) } });
  } else if (t < 25.25) {
    // ——— 10 · "então como é que eu escolho?' aí ele mesmo admite,": Paulo pela ESQUERDA, um pouco do alto; preocupado, de olhos abertos, pergunta e depois olha para baixo,
    //      quieto ———
    _cena = '10 escolho'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    camMove(t, 22.4, 25.25, pos(alP, -28, 5.0, 0.25), pos(alP, -24, 4.6, 0.2), alP, alP, 36);
    // [revisão 1, ponto 5] OS DOIS LADOS no quadro: a LUZ entra pela borda esquerda (partir e estar com Cristo) e a CARTA está na mesa à direita (ficar por eles);
    //   ele olha a luz e, em "escolho" (23,30), vira para a carta; depois baixa o rosto, quieto
    const kx = ease(t, 23.3, 23.7), kq = ease(t, 23.85, 24.3);
    P_('paulo', ...PQ, { e: fT(22.39, 23.67), look: lerp(lerp(-0.45, 0.45, kx), 0.35, kq), queixo: 0.3 * kq });
    if (t >= 22.39 && t < 23.67) _falam.push('paulo');
    luzP(1, 0.6); pena5();
  } else if (t < 27.05) {
    // ——— 11 · "'tô pressionado dos dois lados:": de FRENTE, mais aberto; o rosto sobe e olha para um lado (25,5) e para o OUTRO em "dois lados" (26,33): dividido ———
    _cena = '11 lados'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    { const a11 = [PQ[0] + 0.28, 1.2, PQ[1]]; camMove(t, 25.25, 27.05, pos(a11, 0, 5.85, 0.12), pos(a11, 0, 5.5, 0.12), a11, a11, 38); }
    const ku = ease(t, 25.35, 25.75), kv = ease(t, 26.3, 26.75);
    // [revisão 1, ponto 5] em "pressionado"/"dois" ele olha a LUZ (borda esquerda) e em "lados" (26,33–26,89) vira para a CARTA na mesa (à direita): os dois lados no quadro
    P_('paulo', ...PQ, { e: fT(25.36, 26.89), look: lerp(0.35 * (1 - ku) - 0.45 * ku, 0.45, kv), queixo: 0.3 * (1 - ku) });
    if (t >= 25.36 && t < 26.89) _falam.push('paulo');
    luzP(1, 0.6); pena5();
  } else if (t < 29.95) {
    // ——— 12 · "eu queria partir e estar com cristo, que é muito melhor…": de BAIXO, pela direita; a casa escurece e a LUZ SUAVE cresce ATRÁS dele em "partir" (27,58)
    //      até "cristo" (28,45); ele ergue o rosto para ela e fica SERENO (a vontade de estar com Cristo: só luz, nada de morte encenada) ———
    _cena = '12 partir'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    camMove(t, 27.05, 29.95, pos(alP, 18, 4.55, -0.3), pos(alP, 15, 4.3, -0.28), alP, alP, 36);
    // [revisão 1] a luz já está no quadro desde o 10 (os dois lados): aqui a casa escurece mais (0,6 → 1) e ele vira o rosto para a LUZ (à esquerda) e o ergue
    const kd = lerp(0.6, 1, ease(t, 27.1, 28.3)), kl = 1, ku = ease(t, 27.55, 28.05);
    P_('paulo', ...PQ, { e: t < 28.0 ? fT(27.16, 27.93) : fN(28.0, 29.78), look: lerp(0.45, -0.45, ku), ergue: 0.3 * ku });
    if (t >= 27.16 && t < 29.78) _falam.push('paulo');
    luzP(kl, kd); pena5();
  } else if (t < 31.25) {
    // ——— 13 · "mas ficar aqui é mais": pela ESQUERDA, de perto; a luz se apaga devagar e, em "ficar" (30,26), o rosto desce e se VIRA para o lado (o lado da comunidade,
    //      no contraplano do 14) ———
    _cena = '13 ficar'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    { const a13 = [PQ[0] + 0.34, 1.2, PQ[1]]; camMove(t, 29.95, 31.25, pos(a13, -11, 6.3, 0.1), pos(a13, -10, 6.0, 0.1), a13, a13, 36); }
    const kf = 1 - ease(t, 30.1, 31.05), kd = ease(t, 30.25, 30.7);
    P_('paulo', ...PQ, { e: fN(30.10, 31.27), look: lookP13(t), ergue: 0.3 * (1 - kd) });
    if (t >= 30.10) _falam.push('paulo');
    luzP(kf, kf); pena5();
  } else if (t < 32.95) {
    // ——— 14 · "necessário por causa de vocês'.": o CONTRAPLANO: Filipos, Lídia e as crianças olham para o lado de Paulo (o lado oposto ao olhar dele no 13) e sorriem
    //      em "vocês" (32,72) ———
    _cena = '14 voces'; _foco = [...LID_KS]; _alt = 0.25; _fora = true;
    const al = alL(0.85);
    camMove(t, 31.25, 32.95, cAng(al, 14, 6.1, 18), cAng(al, 11, 5.95, 17), al, al, 40);
    trio({}, { e: t < 32.55 ? 'serenoN' : 'alegre', look: -0.4 });
    _contra133 = { ks: [...LID_KS], de: 'paulo', look: lookP13(31.25 - 1 / 30) };
  } else if (t < 35.2) {
    // ——— 15 · "e ele vai afinando a ideia:": do ALTO, pela direita; Paulo olha a folha, pensando, sereno, e ergue o rosto em "ideia" (34,58) ———
    _cena = '15 afinando'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    camMove(t, 32.95, 35.2, cAng(alP, 16, 5.4, 22), cAng(alP, 13, 5.0, 20), alP, alP, 38);
    const ku = ease(t, 34.3, 34.75);
    P_('paulo', ...PQ, { e: 'serenoN', look: 0.45 * (1 - ku), queixo: 0.3 * (1 - ku), ergue: 0.1 * ku });
    pena5();
  } else if (t < 37.65) {
    // ——— 16 · "'tá, então minha permanência acaba sendo mais útil": de PERTO, de frente; acena em "tá" (35,26), DECIDE e SORRI sereno, de olhos abertos (sem presunção),
    //      falando ———
    _cena = '16 decide'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    { const a16 = [PQ[0] + 0.3, 1.25, PQ[1]]; camMove(t, 35.2, 37.65, pos(a16, -2, 4.6, 0.05), pos(a16, 0, 4.4, 0.05), a16, a16, 36); }
    P_('paulo', ...PQ, { e: t < 35.6 ? fN(35.26, 35.38) : fA(35.73, 37.74), look: 0, ergue: 0.1, aceno: pulsoAc(t, [35.3], 5, 0.35) });
    if ((t >= 35.26 && t < 35.38) || t >= 35.73) _falam.push('paulo');
    pena5();
  } else if (t < 40.45) {
    // ——— 17 · "pro progresso e pra alegria de vocês na fé'.": Filipos, Lídia e as crianças de FRENTE e de baixo (a câmera na altura delas; pela esquerda/direita a quina da casa caía sobre a cabeça das crianças — regra 109); em "alegria" (39,11) as três sorriem e as
    //      crianças acenam com a cabeça ———
    _cena = '17 alegria'; _foco = [...LID_KS]; _alt = 0.25; _fora = true;
    const al = alL(0.75);
    camMove(t, 37.65, 40.45, cAng(al, -4, 6.3, 3), cAng(al, -1, 6.1, 3), al, al, 40);
    const ks = tt => t < tt ? 'serenoN' : 'alegre', ac = pulsoAc(t, [39.2, 39.75]);
    trio({ lidia: { e: ks(39.1), look: 0.35 }, crianca: { e: ks(39.0), aceno: ac, ergue: 0.15 }, crianca2: { e: ks(39.05), aceno: ac, ergue: 0.15 } });
  } else if (t < 42.7) {
    // ——— 18 · "no fim, ele puxa a responsabilidade pra": Paulo do ALTO, pela esquerda, sorrindo; a mão vai ao tinteiro (40,6–41,05), pega a pena e VOLTA A ESCREVER ———
    _cena = '18 escreve'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa();
    camMove(t, 40.45, 42.7, cAng(alP, -24, 5.2, 20), cAng(alP, -20, 4.9, 18), alP, alP, 38);
    const kh = ease(t, 40.6, 41.05), kw = ease(t, 41.1, 41.6), kq = ease(t, 40.95, 41.4);
    const NO = { ...SOLTO_O, ...maoNoB('paulo', 1, TINT_PEGA) }, W0 = escrevePose(41.6, 6), A = t < 41.1 ? angMix(SOLTO_O, NO, kh) : t < 41.6 ? reta(NO, W0, kw) : escrevePose(t, 6);
    P_('paulo', ...PQ, { e: t < 41.9 ? 'alegre' : 'serenoN', look: 0.45 * kq, queixo: 0.3 * kq, ergue: 0.1 * (1 - kq), ...SOLTO_O, armR: A.armR, bendR: A.bendR });
    if (t < 41.1) penaPousada(); else if (t < 41.6) penaMao(1 - kw); else penaNaMao();
    pena5();
  } else if (t < 46.6) {
    // ——— 19 · "eles: 'o que importa é vocês viverem de um jeito digno do evangelho,": Filipos, de FRENTE e do ALTO (o ARCO à vista, as cinco pessoas); o MOÇO, no fundo do arco,
    //      LÊ a carta aberta (o rolo EM BRANCO de 076/086), o rosto e os olhos NELA; todos olham para ele; em "digno" (45,58) sorriem (ele também, lendo) ———
    _cena = '19 digno'; _foco = [...FIL_FOCO]; _alt = 0.25; _fora = true;
    const al = AL19;
    camMove(t, 42.7, 46.6, CAM19[0](al), CAM19[1](al), al, al, 40);
    const ks = tt => t < tt ? 'serenoN' : 'alegre';
    roda({ moco: { ...leCarta() } }, { e: ks(45.75) });
    _carta143 = 'moco';
  } else if (t < 49.75) {
    // ——— 20 · "firmes num só espírito, lutando juntos pela fé,": [revisão 2] MAIS PERTO e pela ESQUERDA: a criança 2, o fiel e o moço (o fiel e o moço ≥ 1,25× do 19: regra 78);
    //      em "firmes" (46,72) o FIEL põe a mão no ombro do MOÇO que lê (o cotovelo abaixo do ombro, o antebraço subindo ≥ 25°: T1c); em "juntos" (48,81) todos acenam ———
    _cena = '20 firmes'; _foco = [...FOCO20]; _alt = 0.25; _fora = true;
    const al = AL20;
    camMove(t, 46.6, 49.75, CAM20[0](al), CAM20[1](al), al, al, 40);
    const ko = ease(t, 46.7, 47.3), ac = pulsoAc(t, [48.85], 5, 0.4);
    for (const k of FIL_KS) poe(k, ...FIL[k]);   // os cartões no lugar ANTES do alvo da mão (regra 198: nada do quadro anterior)
    roda({ moco: { ...leCarta() }, fiel: { ...maoOmbro('fiel', 'moco', 1, ko, 0, TOQUE_PAT, TOQUE_DU) } }, { e: 'alegre', aceno: ac });
    _grupo = { nome: 'o toque (a criança 2, o fiel e o moço)', ks: [...G20], n: G20.length, cabecas: true };   // [revisão 2] o plano fechado: estes três INTEIROS (Lídia entra inteira na ponta; a outra criança fica fora do quadro)
    _carta143 = 'moco';
  } else if (t < 51.5) {
    // ——— 21 · "eu estando aí ou longe'.": Paulo de LONGE, escrevendo, a luz suave atrás; em "longe" (50,87) ergue o rosto, sereno ———
    _cena = '21 longe'; _foco = ['paulo']; _alt = 0.30; _fora = false;
    casa();
    camMove(t, 49.75, 51.5, pos(alP, 4, 6.4, 0.35), pos(alP, 2, 6.2, 0.33), alP, alP, 40);
    const ku = ease(t, 50.6, 51.05);
    P_('paulo', ...PQ, { e: 'serenoN', look: 0.45 * (1 - ku), queixo: 0.3 * (1 - ku), ergue: 0.1 * ku, ...escrevePose(Math.min(t, 50.6), 6) });
    penaNaMao(); luzP(1, 0.6); pena5();
  } else if (t < 54.3) {
    // ——— 22 · "e fica essa sensação de que ele tá dividido por amor,": de PERTO, pela esquerda; a pena volta ao tinteiro (51,7–52,15) e ele olha a carta com TERNURA
    //      (o olhar para baixo da 'ternura', regra 39) ———
    _cena = '22 amor'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa();
    { const a22 = [PQ[0] + 0.3, 1.2, PQ[1]]; camMove(t, 51.5, 54.3, pos(a22, -16, 4.7, 0.05), pos(a22, -13, 4.5, 0.05), a22, a22, 36); }
    const kt = ease(t, 51.7, 52.15), kb = ease(t, 52.2, 52.65), kq = ease(t, 52.6, 53.05);
    const W0 = escrevePose(50.6, 6), NO = { ...SOLTO_O, ...maoNoB('paulo', 1, TINT_PEGA) }, A = t < 52.2 ? reta(W0, NO, kt) : angMix(NO, SOLTO_O, kb);
    // [revisão 1, pontos 5 e não bloqueante] "dividido" (53,28): ele olha a LUZ (borda esquerda) e em "amor" (53,98) volta para a CARTA, o rosto baixo e sereno (sem a 'ternura', que lia surpresa)
    const kl22 = ease(t, 52.75, 53.15), kc22 = ease(t, 53.75, 54.15);
    P_('paulo', ...PQ, { e: 'serenoN', look: lerp(lerp(0.45 * kq, -0.45, kl22), 0.45, kc22), queixo: 0.2 * kq * (1 - kl22) + 0.2 * kc22, ergue: 0.1 * (1 - kq), ...SOLTO_O, armR: A.armR, bendR: A.bendR });
    if (t < 52.15) penaMao(kt); else penaPousada();
    luzP(1, 0.6); pena5();
  } else {
    // ——— 23 · "mas não solta a mão do propósito.": pela DIREITA; a mão direita vai ao rolo e FECHA a carta (55,0–55,6) e fica nela ("não solta a mão", 55,08); em
    //      "propósito" ergue o rosto, sereno, e sorri ———
    _cena = '23 proposito'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    { const a23 = [PQ[0] + 0.32, 1.2, PQ[1]]; camMove(t, 54.3, DUR, pos(a23, 14, 5.85, 0.1), pos(a23, 11, 5.5, 0.1), a23, a23, 36); }
    const ka = ease(t, 55.0, 55.6); pergaminho(1 - 0.82 * ka);
    const Rw = roloD().add(V3(0, 0.05, 0)), ki = ease(t, 54.45, 54.9), ku = ease(t, 55.45, 55.9);
    const NO = { ...SOLTO_O, ...maoNoB('paulo', 1, Rw) }, MID = { ...SOLTO_O, ...ikRamo(1, 450, 600, -1) }, Pd = ki < 0.5 ? reta(SOLTO_O, MID, 2 * ki) : reta(MID, NO, 2 * ki - 1);
    P_('paulo', ...PQ, { e: t < 56.1 ? 'serenoN' : 'alegre', look: 0.45 * (1 - ku), queixo: 0.2 * (1 - ku), ergue: 0.12 * ku, ...Pd });
    if (t >= 55.0) segura('rolo', 'paulo', 1, maoW('paulo', 1), '#e8d4a4');
    _fechaRolo = { ativo: t >= 55.0, P: Rw };
    luzP(1, 0.6); pena5();
  }
