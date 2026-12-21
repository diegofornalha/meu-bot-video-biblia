  // [153] os planos. Efeitos presos a cartões (a luz da borda, a coluna) são POSTOS DEPOIS do P_/grp do quadro (W11 / regra 198): nada usa a posição de outro quadro.
  //   Quem está no lugar entra pelo grp com a posição em função do tempo (pf): quem cairia MEIO dentro do quadro em alguma amostra sai do plano inteiro.
  const G3 = (LL, p, pf) => grp(LL, p, {}, pf || ((k, tt) => LL[k]));
  ALTAR1.G.visible = ALTAR2.G.visible = PILHA1.G.visible = PILHA2.G.visible = false; PEDRA_MAO.visible = false; TENDA.visible = false; MASTRO.visible = false; CORDA.visible = false; ESTACA.visible = false;
  CHAO_LUZ.forEach(m => m.visible = false);
  // [153] o ALTAR: k pega a pedra de cima da pilha com as DUAS mãos (T[0]), levanta (T[1]), dá o passo até atrás do altar (T[2]) e a POUSA no alto (T[3]); solta as mãos depois
  const altarCena = (t, A, Pp, P0, P1, Z, T, k, xf = null, dk = 0.45, ex = null) => { altar(A, t < T[3] ? 8 : 9); if (Pp) Pp.G.visible = true;
    const e = ease(t, T[1], T[2]), x = xf ?? lerp(Pp.C.x, A.C.x + 0.15, e), Q = [x, Z], w = { p: Q, k: xf == null ? 4 * e * (1 - e) : 0 }; poe(k, ...Q);
    const pe = pedraEm(t, T, P0, P1), segura = t < T[3] + 0.05, kp = ease(t, T[0] - dk, T[0] - 0.04), ks = 1 - ease(t, T[3] + 0.05, T[3] + 0.3);
    if (t < T[3]) { PEDRA_MAO.visible = true; PEDRA_MAO.position.copy(pe); PEDRA_MAO.updateMatrixWorld(); }
    const M = maosBaixo(k, pe, PEDRA_W), braco = t < T[0] ? arco(SOLTO_O, { ...SOLTO_O, ...M }, kp) : t < T[3] + 0.05 ? { ...SOLTO_O, ...M } : arco(SOLTO_O, { ...SOLTO_O, ...M }, ks);
    G3({ [k]: Q }, { [k]: { e: ex ? ex(t) : t > T[3] + 0.3 ? 'alegre' : 'serenoN', look: t > T[3] + 0.3 ? 0.2 : 0.0, queixo: 0.35, ...braco, ...passoDe(k, t, w) } });
    if (t >= T[0] && t < T[3]) _pedra = { k, P: pe }; _altar = { A, n: t < T[3] ? 8 : 9 }; };
  // [153] 15 · "essa terra eu DOU": a luz desce pela borda esquerda até um ponto do chão longe, à esquerda, e as manchas de luz CORREM pelo chão até os pés de Abrão (39,0–40,2)
  const terraDada = t => { const P = cards.abrao.m.position, G0 = V3(P.x - 1.8, 0.06, P.z - 3.0), o = ease(t, 38.2, 38.5),   /* [rev 1] a luz já está inteira no 1º quadro do 15 (ela vem do 14, pela mesma borda) */ kv = ease(t, 39.0, 40.2), pts = [];
    luzAte(-1, G0, o, 0.9);
    for (let i = 0; i < 6; i++) { const f = kv * (i + 1) / 6, Q = G0.clone().lerp(V3(P.x, 0.06, P.z + 0.15), f); pts.push([Q.x, Q.z, 2.2 - 0.15 * i, 1.1, 0.85]); }
    pts.push([P.x, P.z + 0.15, 2.4 * ease(t, 40.0, 40.6) + 0.01, 1.3 * ease(t, 40.0, 40.6) + 0.01, 0.9 * ease(t, 40.0, 40.4)]);
    luzNoChao(pts, o); const C = G0.clone().lerp(V3(P.x, 0.06, P.z + 0.15), kv); _luzChao = { k: 'abrao', P: C, o, ate: 40.4 }; };
  // [153] a câmera da CARAVANA (11/17/21): de frente pela direita, ACOMPANHA a 0,85 da velocidade (W1: eles andam para a direita na tela)
  const caravCam = (fn, a, b) => { const x0 = fn('abrao', a).p[0], f = tt => { const al = [x0 + A_XC + 0.85 * (fn('abrao', tt).p[0] - x0), 1.0, A_ZC]; camAt(pos(al, A_YAWC, A_DC, A_DYC), al, F_ABERTO, false); }; f(t); _camSpec = { a, b, f }; };
  let luzFn = null;   // a luz de Deus do plano, posta no FIM (depois dos cartões)
  if (t < 2.44) {
    // ——— 01 · "abrão tá lá em harã, vida encaminhada,": ABRÃO de perto (o momento-título: ≥ 40%), na frente da casa do pai em Harã, tranquilo ———
    _cena = '01 hara'; _foco = ['abrao']; _alt = 0.40;
    amb('dia');
    closeA(AH, 0, 2.44, -8, -3, 5.6, 5.3, 1.15, 34, 0.25);
    G3({ abrao: AH, sarai: SH, lo: LH }, { abrao: { e: 'serenoN', look: 0.1 }, sarai: { e: 'alegre', look: 0.4 }, lo: { e: 'serenoN', look: 0.3 } });
  } else if (t < 5.86) {
    // ——— 02 · "família por perto, bens juntados… normalzinho.": a FAMÍLIA (Sarai e Ló) junto de Abrão e, na frente, os BENS juntados (jarros, tapetes, o baú); em "bens"
    //      Abrão olha para eles ———
    _cena = '02 familia'; _foco = ['abrao', 'sarai', 'lo']; _alt = 0.25; _grupo = { nome: 'família', ks: ['abrao', 'sarai', 'lo'], n: 3 };
    amb('dia');
    const al = [HAR + A_X02, 1.0, -0.6]; camMove(t, 2.44, 5.86, pos(al, 4, A_D02, 1.5), pos(al, 4, A_D02 - 0.3, 1.5), al, al, F_ABERTO);
    const kb = ease(t, 3.25, 3.7) * (1 - ease(t, 4.9, 5.35));
    G3({ abrao: AH, sarai: SH, lo: LH }, { abrao: { e: 'serenoN', look: lerp(0.1, 0.5, kb), queixo: 0.15 * kb }, sarai: { e: 'alegre', look: 0.45 }, lo: { e: 'serenoN', look: 0.4 } });
  } else if (t < 7.94) {
    // ——— 03 · "ai do nada o senhor chega e manda:": Abrão de perto; a LUZ de Deus ENTRA PELA BORDA de cima à direita (6,55–7,15: "chega" 7,13), em diagonal, atrás dele;
    //      ele vira a cabeça e os olhos para ela e ergue o rosto (7,0–7,45), com espanto ('surprised': nada de medo) ———
    _cena = '03 chega'; _foco = ['abrao']; _alt = 0.40;
    amb('dia');
    closeA(AH, 5.86, 7.94, 8, 12, 4.3, 4.05, 1.35, 34, 0.3);
    const kr = ease(t, 7.0, 7.45);
    G3({ abrao: AH, sarai: SH, lo: LH }, { abrao: { e: t < 7.05 ? 'serenoN' : 'surprised', look: lerp(0.05, 0.55, kr), ergue: 0.22 * kr, cabeca: 4 * kr } });
    luzFn = () => luzBorda('abrao', 1, ease(t, 6.55, 7.15)); _reage = { k: 'abrao', lado: 1, desde: 7.45 };
  } else if (t < 10.23) {
    // ——— 04 · "sai da tua terra, da casa do teu pai,": de outro lado (da esquerda), Abrão com a CASA DO PAI atrás; a luz continua entrando pela borda da direita;
    //      em "casa" (9,21) ele olha para a casa (a cabeça e os olhos para a esquerda) ———
    _cena = '04 sai'; _foco = ['abrao']; _alt = 0.30;
    amb('dia');
    closeA(AH, 7.94, 10.23, -30, -26, 6.6, 6.3, 1.2, 34, 0.6);
    const kc = ease(t, 9.0, 9.45);
    G3({ abrao: AH, sarai: SH, lo: LH }, { abrao: { e: t < 8.45 ? 'surprised' : 'serenoN', look: lerp(0.5, -0.55, kc), ergue: 0.22 * (1 - kc), cabeca: lerp(4, -5, kc) } });
    _olhar = { k: 'abrao', lado: -1, a: 9.0, b: 9.45 };   // (O1 · regra 131: o verbo de olhar — "casa" — vira a cabeça e as pupilas)
    luzFn = () => luzBorda('abrao', 1, 1);
  } else if (t < 12.43) {
    // ——— 05 · "e vai pra uma terra que eu vou te mostrar;": aberto: Abrão à esquerda olhando para a DIREITA, longe; a luz da borda desce até as terras ao longe e, em
    //      "mostrar" (11,91), ACENDE a terra (a faixa de luz deitada no chão, larga e baixa: nunca um disco) ———
    _cena = '05 mostrar'; _foco = ['abrao']; _alt = 0.25;
    amb('dia');
    const al = [HAR + 1.07, 1.2, -1.14]; camMove(t, 10.23, 12.43, pos(al, -24, 9.9, 0.8), pos(al, -24, 9.6, 0.8), al, al, F_ABERTO);   // (de trás da quina da casa, à esquerda: a terra longe aparece à direita, depois da casa)
    const kl = ease(t, 10.5, 11.0);
    G3({ abrao: AH, sarai: SH, lo: LH }, { abrao: { e: 'serenoN', look: lerp(-0.2, 0.6, kl), cabeca: 3 * kl, ergue: 0.1 * kl } });
    const ko = ease(t, 11.55, 12.05);
    luzFn = () => { luzAte(1, TERRA05, 1, 3.0); luzNoChao([[TERRA05.x, TERRA05.z, 18, 7, 0.95 * ko], [TERRA05.x + 5, TERRA05.z - 6, 14, 6, 0.7 * ko]], 1); _luzChao = { k: null, P: TERRA05, o: ko }; };
  } else if (t < 14.87) {
    // ——— 06 · "vou te abençoar e fazer teu nome grande": Deus fala: a luz LARGA entra pela borda de cima à direita e fica atrás de Abrão (nunca disco); ele vira o rosto
    //      para ela, erguido, e recebe com a palma direita para cima; sorri em "nome grande" ———
    _cena = '06 abencoa'; _foco = ['abrao']; _alt = 0.30;
    amb('dia');
    const al = [HAR, 1.0, -0.4]; camMove(t, 12.43, 14.87, pos(al, 8, A_D06, 1.0), pos(al, 8, A_D06 - 0.3, 1.0), al, al, F_ABERTO);
    const kp = ease(t, 12.55, 13.05) * (1 - ease(t, 14.35, 14.82)), ke = ease(t, 12.6, 13.1) * (1 - ease(t, 14.4, 14.82));
    G3({ abrao: AH, sarai: SH, lo: LH }, { abrao: { e: t > 13.3 && t < 14.5 ? 'alegre' : 'serenoN', look: lerp(0.1, 0.5, ke), ergue: 0.25 * ke, ...arco(SOLTO_O, PALMA_DA, kp), concha: kp > 0.85 ? 'd' : null } });
    const oc = ease(t, 12.45, 12.95) * (1 - ease(t, 13.95, 14.55));
    luzFn = () => { luzBorda('abrao', 1, oc, 0.75); };   // (Deus FALA: a luz entra pela borda de cima, larga, e fica atrás dele; a mesma luz do 03/04, mais larga)
    _reage = { k: 'abrao', lado: 1, desde: 13.1, ate: 14.4 };
  } else if (t < 18.06) {
    // ——— 07 · "abrão fica tipo 'pera… sair assim?'": Abrão bem de perto: em "tipo" (15,7) as sobrancelhas sobem (perplexo: sem entender, nada de medo); em "pera" (16,3)
    //      inclina a cabeça; em "sair assim" (16,9) olha para trás, para a casa (à esquerda) ———
    _cena = '07 pera'; _foco = ['abrao']; _alt = 0.40;
    amb('dia');
    closeA(AH, 14.87, 18.06, -12, -8, 3.6, 3.45, 1.4, 34, 0.15);
    G3({ abrao: AH, sarai: SH, lo: LH }, { abrao: { e: t < 15.62 || t > 17.5 ? 'serenoN' : 'perplexo', cabeca: 6 * ease(t, 16.2, 16.6), look: lerp(0.1, -0.5, ease(t, 16.8, 17.25)) } });
  } else if (t < 21.93) {
    // ——— 08 · "mas ele simplesmente parte como foi ordenado, com 75 anos,": a câmera FIXA; Abrão (o velho de barba branca) PARTE andando para a direita, deixando a casa
    //      do pai para trás: na tela ele cruza bem mais de 1/3 da largura (regra 38) ———
    _cena = '08 parte'; _foco = ['abrao']; _alt = 0.25;
    amb('dia');
    const al = [HAR + A_X08, 1.0, -0.4], camF = () => camAt(pos(al, 0, A_D08, 0.8), al, F_ABERTO, false); camF(); _camSpec = { a: 18.06, b: 21.93, f: camF };
    const pf = (k, tt) => k === 'abrao' ? abraoH(tt).p : k === 'lo' ? loH(tt).p : SH;
    G3({ abrao: AH, sarai: SH, lo: LH }, { abrao: { e: 'serenoN', look: 0.35, ergue: 0.08, ...passoDe('abrao', t, abraoH(t)) }, lo: { e: 'serenoN', look: 0.5, ...passoDe('lo', t, loH(t)) }, sarai: { e: 'alegre', look: 0.5 } }, pf);
    _anda = { ks: ['abrao', 'lo'], dir: 1 }; const P = abraoH(t).p; _partida = { abrao: proj(P[0], 1.0, P[1])[0] };
  } else if (t < 23.01) {
    // ——— 09 · "e ló vai junto;": de outro ângulo, LÓ vem andando depressa atrás de Abrão e o alcança; os dois seguem para a direita ———
    _cena = '09 lo'; _foco = ['lo', 'abrao']; _alt = 0.25;
    amb('dia');
    const al = [HAR + A_X09, 1.0, -0.7]; camMove(t, 21.93, 23.01, pos(al, A_YAW09, A_D09, 1.2), pos(al, A_YAW09, A_D09, 1.2), [al[0] - 0.05, al[1], al[2]], [al[0] + 0.25, al[1], al[2]], F_ABERTO);
    const pf = (k, tt) => k === 'abrao' ? abraoH(tt).p : k === 'lo' ? loH(tt).p : SH;
    G3({ abrao: AH, lo: LH }, { abrao: { e: 'serenoN', look: -0.3, ...passoDe('abrao', t, abraoH(t)) }, lo: { e: 'alegre', look: 0.45, ...passoDe('lo', t, loH(t)) } }, pf);
    _anda = { ks: ['abrao', 'lo'], dir: 1 };
  } else if (t < 23.92) {
    // ——— 10 · "ele leva sarai,": na estrada, Abrão e SARAI lado a lado, andando para a direita; ele olha para ela; a câmera acompanha MAIS DEVAGAR que eles ———
    _cena = '10 sarai'; _foco = ['abrao', 'sarai']; _alt = 0.30;
    amb('dia');
    const camL = tt => { const al = [RD + A_X10 + 0.85 * V_EST * (tt - 23.01), 1.1, -0.6]; camAt(pos(al, 6, A_D10, 0.7), al, F_ABERTO, false); }; camL(t); _camSpec = { a: 23.01, b: 23.92, f: camL };
    const pf = (k, tt) => naEstrada(k, tt).p;
    G3({ abrao: 0, sarai: 0 }, { abrao: { e: 'serenoN', look: -0.4, ...passoDe('abrao', t, naEstrada('abrao', t)) }, sarai: { e: 'alegre', look: 0.45, ...passoDe('sarai', t, naEstrada('sarai', t)) } }, pf);
    _anda = { ks: ['abrao', 'sarai'], dir: 1 };
  } else if (t < 26.14) {
    // ——— 10b · "os bens e as pessoas que tinham adquirido": os dois SERVOS andando atrás, cada um com o SACO dos bens nos braços, junto do peito (regra 133) ———
    _cena = '10b bens'; _foco = ['sv1', 'sv2']; _alt = 0.25; _grupo = { nome: 'as pessoas', ks: ['sv1', 'sv2'], n: 2 };
    amb('dia');
    const camL = tt => { const al = [RD + A_X10B + 0.85 * V_EST * (tt - 23.92), 1.0, A_Z10B]; camAt(pos(al, -6, A_D10B, 0.9), al, F_ABERTO, false); }; camL(t); _camSpec = { a: 23.92, b: 26.14, f: camL };
    const pf = (k, tt) => naEstrada(k, tt).p;
    G3({ sv1: 0, sv2: 0, lo: 0 }, { sv1: { e: 'serenoN', look: 0.3, ...SACO_P, ...passoDe('sv1', t, naEstrada('sv1', t)) }, sv2: { e: 'alegre', look: 0.3, ...SACO_P, ...passoDe('sv2', t, naEstrada('sv2', t)) },
      lo: { e: 'serenoN', look: 0.3, ...passoDe('lo', t, naEstrada('lo', t)) } }, pf);
    _anda = { ks: ['sv1', 'sv2', 'lo'], dir: 1 };
  } else if (t < 28.12) {
    // ——— 11 · "e pega a estrada rumo a canaã.": a CARAVANA inteira na estrada, a câmera acompanha (mais devagar que eles): Abrão na frente, a fila em diagonal; os morros de Canaã ao longe ———
    _cena = '11 estrada'; _foco = ['abrao']; _alt = 0.25;
    amb('dia');
    caravCam(naEstrada, 26.14, 28.12);
    const pf = (k, tt) => naEstrada(k, tt).p, P = {};
    for (const k of CARAV) P[k] = { e: k === 'sarai' ? 'alegre' : 'serenoN', look: 0.3, ...(k[0] === 's' && k !== 'sarai' ? SACO_P : {}), ...passoDe(k, t, naEstrada(k, t)) };
    G3(Object.fromEntries(CARAV.map(k => [k, 0])), P, pf);
    _anda = { ks: CARAV, dir: 1 };
  } else if (t < 31.08) {
    // ——— 12 · "chegando ali, ele atravessa até siquém, no carvalho de moré,": SIQUÉM: a câmera FIXA; Abrão atravessa da esquerda e PARA junto do grande CARVALHO
    //      (inteiro no quadro: regra 182); em "carvalho" (30,2) ergue o rosto para a árvore ———
    _cena = '12 carvalho'; _foco = ['abrao']; _alt = 0.25;
    amb('dia');
    const al = [SIQ + A_X12, A_Y12, A_Z12], camF = () => camAt(pos(al, A_YAW12, A_D12, A_DY12), al, F_ABERTO, false); camF(); _camSpec = { a: 28.12, b: 31.08, f: camF };
    const ka = ease(t, 30.05, 30.5);
    G3({ abrao: 0 }, { abrao: { e: 'serenoN', look: lerp(0.3, -0.35, ka), ergue: 0.3 * ka, ...passoDe('abrao', t, chega12(t)) } }, (k, tt) => chega12(tt).p);
    _anda = { ks: ['abrao'], dir: 1 };
  } else if (t < 33.22) {
    // ——— 13 · "e ainda tem cananeu morando na região,": a ALDEIA dos cananeus: a mulher na porta de casa, o homem de turbante conversando com ela (a palma para cima)
    //      e o outro ouvindo: gente comum, em paz (nunca "maus"), com peles diferentes ———
    _cena = '13 cananeus'; _foco = ['cn1', 'cn2', 'cn3']; _alt = 0.25; _grupo = { nome: 'cananeu', ks: ['cn1', 'cn2', 'cn3'], n: 3 };
    amb('dia');
    const al = [SIQ + A_X13, 1.0, A_Z13]; camMove(t, 31.08, 33.22, pos(al, -6, A_D13, 1.0), pos(al, -6, A_D13 - 0.25, 1.0), al, al, F_ABERTO);
    const kp = ease(t, 31.5, 31.9) * (1 - ease(t, 32.75, 33.1));
    G3({ cn1: CN1, cn3: CN3, cn2: CN2 }, { cn1: { e: 'alegre', look: 0.45 }, cn3: { e: 'alegre', look: -0.45, ...arco(SOLTO_O, PALMA_EA, kp), concha: kp > 0.85 ? 'e' : null }, cn2: { e: 'alegre', look: -0.4 } });
  } else if (t < 36.53) {
    // ——— 13v · "então não tá aquele clima 'terreno vazio' não.": Abrão e Ló junto do carvalho olham para a direita, para a aldeia (as casas e os cananeus ao fundo):
    //      a terra já tem gente; Ló mostra com a palma para cima ———
    _cena = '13v vazio'; _foco = ['abrao', 'lo']; _alt = 0.25;   // [rev 1 · regra 193] Ló gesticula: entra no _foco
    amb('dia');
    const al = [SIQ + A_X13V, 1.2, A_Z13V]; camMove(t, 33.22, 36.53, pos(al, A_YAW13V, A_D13V, 1.1), pos(al, A_YAW13V, A_D13V - 0.3, 1.1), al, al, F_ABERTO);
    const kp = ease(t, 33.9, 34.35) * (1 - ease(t, 35.9, 36.35));
    G3({ abrao: AS, lo: LS, cn1: CN1, cn3: CN3 }, { abrao: { e: t < 34.5 ? 'serenoN' : 'perplexo', look: 0.55, cabeca: 3 }, lo: { e: 'serenoN', look: 0.55, ...arco(SOLTO_O, PALMA_DA, kp), concha: kp > 0.85 ? 'd' : null },
      cn1: { e: 'alegre', look: -0.3 }, cn3: { e: 'alegre', look: -0.3 } });
  } else if (t < 38.51) {
    // ——— 14 · "aí o senhor aparece de novo e solta:": Abrão de perto; a luz ENTRA de novo pela borda, agora pela de cima à ESQUERDA; ele vira para ela (37,2–37,6) ———
    _cena = '14 aparece'; _foco = ['abrao']; _alt = 0.40;
    amb('dia');
    closeA(AS, 36.53, 38.51, A_YAW14, A_YAW14 + 4, 4.3, 4.05, 1.35, 34, 0.3);
    const kr = ease(t, 37.2, 37.65);
    G3({ abrao: AS, lo: LS }, { abrao: { e: t < 37.25 ? 'perplexo' : 'surprised', look: lerp(0.5, -0.55, kr), ergue: 0.22 * kr, cabeca: lerp(3, -4, kr) } });
    luzFn = () => luzBorda('abrao', -1, ease(t, 36.75, 37.3)); _reage = { k: 'abrao', lado: -1, desde: 37.65 };
  } else if (t < 41.27) {
    // ——— 15 · "essa terra eu dou pra tua descendência,": aberto: a luz desce pela borda da esquerda até o chão e CORRE pela terra até os pés de Abrão, chegando em
    //      "descendência" (40,0–40,4) e se espalhando em volta dele; ele acompanha com os olhos, olha para o chão e sorri ———
    _cena = '15 dou'; _foco = ['abrao']; _alt = 0.25;
    amb('dia');
    const al = [AS[0] + A_X15, 1.0, A_Z15]; camMove(t, 38.51, 41.27, pos(al, A_YAW15, A_D15, A_DY15), pos(al, A_YAW15, A_D15 - 0.3, A_DY15), al, al, F_ABERTO);
    const kv = ease(t, 39.0, 40.2);
    G3({ abrao: AS, lo: LS }, { abrao: { e: t < 40.45 ? 'surprised' : 'alegre', look: lerp(-0.5, 0.0, kv), queixo: 0.3 * kv * (1 - ease(t, 40.6, 41.0)), ergue: 0.15 * ease(t, 40.6, 41.0) },
      lo: { e: t < 40.45 ? 'serenoN' : 'alegre', look: 0.4 } });
    luzFn = () => terraDada(t);
  } else if (t < 44.19) {
    // ——— 16 · "e abrão, sem enrolar, ergue um altar ali mesmo.": o 1º ALTAR (pedras empilhadas) na frente dele: Abrão pega a pedra de cima da pilha com as DUAS mãos,
    //      levanta, dá o passo até o altar e a POUSA no alto dele em "altar" (42,95); depois olha para o altar pronto ———
    _cena = '16 altar'; _foco = ['abrao']; _alt = 0.30;
    amb('dia');
    const A = ALTAR1, Pp = PILHA1, P0 = Pp.topo.clone().setY(Pp.topo.y + 0.14), P1 = slotW(A, 8), Z = A.C.z - 0.55;
    const al = [(Pp.C.x + A.C.x) / 2 + 0.11, 1.0, Z + 0.2]; camMove(t, 41.27, 44.19, pos(al, 3, A_D16R, 0.6), pos(al, 3, A_D16R - 0.12, 0.6), al, al, F_PERTO);   // [rev 1 · regras 8/65/122] recuada e centrada entre a borda da pilha e a do altar: os dois INTEIROS, a ≥ 5% das bordas (A9)
    altarCena(t, A, Pp, P0, P1, Z, T16, 'abrao', null, 0.32, tt => tt < 43.9 ? 'alegre' : 'serenoN');   // (alegre como no fim do 15; sereno antes do corte para o 17)
  } else if (t < 46.72) {
    // ——— 17 · "depois ele segue pras montanhas a leste de betel,": as MONTANHAS; a câmera acompanha; a caravana segue para a direita, Abrão na frente ———
    _cena = '17 montanhas'; _foco = ['abrao']; _alt = 0.25;
    amb('dia');
    caravCam(montes, 44.19, 46.72);
    const pf = (k, tt) => montes(k, tt).p, P = {};
    for (const k of CARAV) P[k] = { e: k === 'sarai' ? 'alegre' : 'serenoN', look: 0.3, ...(k[0] === 's' && k !== 'sarai' ? SACO_P : {}), ...passoDe(k, t, montes(k, t)) };
    G3(Object.fromEntries(CARAV.map(k => [k, 0])), P, pf);
    _anda = { ks: CARAV, dir: 1 };
  } else if (t < 49.11) {
    // ——— 18 · "arma a tenda com betel de um lado e ai do outro,": Abrão, à esquerda do mastro, ergue a mão direita até a corda e PUXA: a TENDA sobe (46,9–47,45); BETEL fica ao longe à
    //      esquerda e AI à direita; em "betel" (47,6) ele olha para a esquerda e em "ai" (48,5) para a direita ———
    _cena = '18 tenda'; _foco = ['abrao']; _alt = 0.25;
    amb('dia');
    const al = [TENDA_C.x + A_X18, 1.4, TENDA_C.z + A_Z18]; camMove(t, 46.72, 49.11, pos(al, 0, A_D18, A_DY18), pos(al, 0, A_D18 - 0.3, A_DY18), al, al, F_ABERTO);
    const kt = ease(t, 46.97, 47.45); tenda(kt); ESTACA.visible = true;
    poe('abrao', ...AT); const T0 = TOPO_MASTRO(), H0 = poseCartao('abrao', ...bracoPos(SOLTO_O, 1).mao), ES = ESTACA_TOPO.clone();
    // a mão parte do lado do corpo (como no 17: nada salta no corte), sobe até a corda (46,72–46,97), PUXA (46,97–47,45), leva a ponta até a ESTACA e a amarra (47,45–47,65); solta e volta (47,7–47,95)
    const mao = t < 46.97 ? H0.lerp(cordaMao(46.97), ease(t, 46.72, 46.97)) : t < 47.45 ? cordaMao(t) : cordaMao(47.45).lerp(ES, ease(t, 47.45, 47.65)), presa = t >= 47.65;
    const bD = { ...SOLTO_O, ...maoNoB('abrao', 1, mao) }, braco = t < 47.7 ? bD : arco(bD, SOLTO_O, ease(t, 47.7, 47.95));
    const look = t < 47.55 ? lerp(-0.2, -0.5, ease(t, 47.45, 47.6)) : lerp(-0.5, 0.55, ease(t, 48.3, 48.75));
    G3({ abrao: AT, lo: LT }, { abrao: { e: 'serenoN', look, cabeca: look * 6, ...braco, ...(TESTE === 'tendaSolta' ? SOLTO_O : {}) }, lo: { e: 'alegre', look: 0.4 } });
    corda(T0, mao); _tenda = { k: kt, mao: presa ? null : mao, dono: 'abrao', sd: 1 };   // (amarrada: a ponta fica na estaca, a mão já não precisa estar nela)
  } else if (t < 50.11) {
    // ——— 19 · "faz outro altar": junto da tenda, o 2º ALTAR: Abrão leva a última pedra da pilha até o alto dele e a pousa em "altar" (49,81) ———
    _cena = '19 outro altar'; _foco = ['abrao']; _alt = 0.30;
    amb('dia');
    const A = ALTAR2, P1 = slotW(A, 8), Z = A.C.z - 0.55, xf = P1.x;
    const al = [A.C.x + 0.1, 1.0, Z + 0.2]; camMove(t, 49.11, 50.11, pos(al, -5, A_D16, 0.6), pos(al, -5, A_D16 - 0.1, 0.6), al, al, F_PERTO);
    // (ele já está atrás do altar com a última pedra nas mãos, baixa, à frente do corpo: as mãos quase onde estavam no fim do 18; ergue, leva à frente e POUSA em "altar")
    poe('abrao', xf, Z); const ha = poseCartao('abrao', ...bracoPos(SOLTO_O, -1).mao), hb = poseCartao('abrao', ...bracoPos(SOLTO_O, 1).mao), P0 = ha.add(hb).multiplyScalar(0.5).add(V3(0, 0.02, 0.12));
    tenda(1); altarCena(t, A, null, P0, P1, Z, T19, 'abrao', xf);
  } else if (t < 54.43) {
    // ——— 20 · "e invoca o nome do senhor como quem tá marcando 'foi aqui que aconteceu'.": atrás do 2º altar, Abrão abre os braços com as palmas para cima e ergue o rosto;
    //      a luz entra pela borda de cima à direita, atrás dele; em "marcando" (52,1) pousa a mão direita na pedra do alto do altar ("foi aqui") ———
    _cena = '20 invoca'; _foco = ['abrao']; _alt = 0.30;
    amb('dia');
    const A = ALTAR2, Z = A.C.z - 0.55, Q = [slotW(A, 8).x + 0.14, Z];   /* [rev 1] (com a câmera mais da esquerda, ele fica um pouco à direita da última pedra: a mão pousa nela sem abrir o cotovelo) */ tenda(1); altar(A, 9);
    { const al = [A.C.x + 0.05, 1.0, Z + 0.2]; camMove(t, 50.11, 54.43, pos(al, A_YAW20, A_D20, 0.6), pos(al, A_YAW20 + 4, A_D20 - 0.2, 0.6), al, al, F_PERTO); }   // [rev 1] de OUTRO ângulo (mais da esquerda, ≥ 15° do 19, e mais aberto) e recuada: o altar inteiro a ≥ 5% das bordas (A9)
    poe('abrao', ...Q); const ka0 = ease(t, 50.15, 50.6), km = ease(t, 51.95, 52.4), kd = ease(t, 53.6, 54.1), ka = ka0 * (1 - km);
    // a mão pousa no alto da última pedra, um pouco para o lado do corpo (o braço de fora, o cotovelo para FORA e baixo: nada de "<" nem de mão no quadril, C1/Q)
    const topo = slotW(A, 8).clone().setY(slotW(A, 8).y + 0.12).addScaledVector(camR(), -0.06), TOQ = { ...SOLTO_O, ...ikOut(1, ...uvVis('abrao', topo)) };
    // palma para a luz → mão na pedra pelo caminho do motor (misturaPose: passa pelo braço ESTICADO, onde os dois ramos coincidem) → solta (os dois ramos de fora)
    //   (da palma até o braço esticado W pelo misturaPose; de W até a pedra girando os ÂNGULOS: o cotovelo fica junto do ombro, nada de cotovelo aberto na altura do quadril)
    const WP = { ...SOLTO_O, ...misturaPose(ABRE_P, TOQ, 0.5) }, mao = t < 51.95 ? arco(SOLTO_O, ABRE_P, ka0) : t < 53.6 ? (km < 0.5 ? { ...SOLTO_O, ...misturaPose(ABRE_P, TOQ, km) } : arco(WP, TOQ, km * 2 - 1)) : arco(TOQ, SOLTO_O, kd);
    G3({ abrao: Q }, { abrao: { e: 'serenoN', look: lerp(0.0, 0.5, ka), ergue: 0.28 * ka, queixo: 0.25 * km * (1 - kd), ...mao, concha: t < 51.95 && ka0 > 0.97 ? 'd' : null } });
    luzFn = () => luzBorda('abrao', 1, ease(t, 50.35, 50.95)); _reage = { k: 'abrao', lado: 1, desde: 50.95, ate: 52.0 };
    if (km > 0.98 && t < 53.6) _pedra = { k: 'abrao', sd: 1, P: topo };
  } else if (t < 57.86) {
    // ——— 21 · "e ele continua a jornada, avançando aos poucos pro neguebe,": o DESERTO do Neguebe; a câmera acompanha; a caravana segue para a direita ———
    _cena = '21 neguebe'; _foco = ['abrao']; _alt = 0.25;
    amb('dia');
    caravCam(deserto, 54.43, 57.86);
    const pf = (k, tt) => deserto(k, tt).p, P = {};
    for (const k of CARAV) P[k] = { e: k === 'sarai' ? 'alegre' : 'serenoN', look: 0.3, ...(k[0] === 's' && k !== 'sarai' ? SACO_P : {}), ...passoDe(k, t, deserto(k, t)) };
    G3(Object.fromEntries(CARAV.map(k => [k, 0])), P, pf);
    _anda = { ks: CARAV, dir: 1 };
  } else {
    // ——— 22 · "tipo… só indo, confiando no que foi dito.": Abrão de perto, andando para a direita (a câmera vai junto, mais devagar); em "confiando" (58,8) sorri, sereno;
    //      a luz suave entra pela borda de cima à direita, atrás dele ———
    _cena = '22 confiando'; _foco = ['abrao']; _alt = 0.35;
    amb('dia');
    const camL = tt => { const x = fim22(tt).p[0], al = [fim22(57.86).p[0] + 0.12 + 0.9 * (x - fim22(57.86).p[0]), 1.2, -0.4]; camAt(pos(al, -8, A_D22, 0.4), al, F_PERTO, false); }; camL(t); _camSpec = { a: 57.86, b: DUR, f: camL };
    G3({ abrao: 0 }, { abrao: { e: t < 58.55 ? 'serenoN' : 'alegre', look: 0.35, ergue: 0.12 * ease(t, 58.6, 59.1), ...passoDe('abrao', t, fim22(t)) } }, (k, tt) => fim22(tt).p);
    _anda = { ks: ['abrao'], dir: 1 };
    luzFn = () => luzBorda('abrao', 1, 0.75 * ease(t, 58.3, 59.0));
  }
  if (luzFn) luzFn();
