  // ——— [172] ajudantes do quadro (de 144: só câmera, adereços e poses já aprovadas — regra 191) ———
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');          // fala séria e calma (129/133/137/139/144)
  const fM = (a, b) => fala(t, a, b, 'falaMedo', 'medo');          // fala com medo (olhos de medo fixos, boca falaN: regra 11)
  const fT = (a, b) => fala(t, a, b, 'falaTriste', 'sad');
  const pulsoAc = (tt, ts, a = 5, d = 0.4) => ts.reduce((s, t0) => s + (tt > t0 && tt < t0 + d ? a * Math.sin(Math.PI * (tt - t0) / d) : 0), 0);
  const umB = (P, k, sd) => { const A = vai(P, k), n = sd < 0 ? ['armL', 'bendL'] : ['armR', 'bendR']; return { [n[0]]: A[n[0]], [n[1]]: A[n[1]], ...(k > 0.85 && P.concha ? { concha: P.concha } : {}) }; };
  const linA = (T, A, B) => { const k = clamp((t - T[0]) / (T[1] - T[0])); return [lerp(A[0], B[0], k), lerp(A[1], B[1], k), t > T[0] && t < T[1]]; };
  const entra = (k, x, z) => { if (dentroX(k, x, z)) return true; _foco = _foco.filter(q => q !== k); _entra = { ks: [k], ate: t + 1 }; return false; };
  const subeDesce = T => ease(t, T[0], T[1]) * (1 - ease(t, T[2], T[3]));
  const apontaPara = (k, sd, Wp) => { const sh = bracoPos(SOLTO_O, sd).sh, [u, v] = uvVis(k, Wp), dx = u - sh[0], dy = v - sh[1], n = Math.hypot(dx, dy) || 1;
    return { ...SOLTO_O, ...ikBaixo(sd, sh[0] + dx / n * 205, sh[1] + dy / n * 205), concha: sd < 0 ? 'e' : 'd' }; };
  // o LUGAR e a HORA de cada plano (regras 15/111/160: a mesma luz em todos os planos do mesmo lugar e hora; a passagem do tempo se lê no CÉU)
  const EXP_V172 = 1.3;   // (a exposição do campo aberto de 144, em todos os planos da vinha)
  const hora172 = (lugar, h, k = 0) => {
    if (lugar === 'salao') { if (k > 0) amb('salao172', 'salaoFecha172', k); else amb('salao172'); }
    else if (h === 'manha') { amb('manha'); semNevoa(); }
    else if (h === 'tarde') { amb('campo', 'porDoSol', 0.8); semNevoa(); }
    else if (h === 'dia') { amb('campo'); semNevoa(); }
    else if (h === 'fim') { amb('porDoSol'); semNevoa(); }
    if (lugar === 'vinha') { hemi.intensity *= EXP_V172; key.intensity *= EXP_V172; }
    _hora172 = { lugar, h, k, top: skyMat.uniforms.top.value.clone(), hor: skyMat.uniforms.hor.value.clone() }; };
  const camP = (al, C0, C1, t0, t1, fov = 36) => camMove(t, t0, t1, pos(al, C0[0], C0[1], C0[2]), pos(al, C1[0], C1[1], C1[2]), al, al, fov);
  // a câmera de cada plano (CAM172: [dx, dy, dz do alvo, yaw0, dist0, alt0, yaw1, dist1, alt1]) somada ao alvo de base do plano
  const camS = (id, al0, t0, t1) => { const c = CAM172[id], al = [al0[0] + c[0], al0[1] + c[1], al0[2] + c[2]];
    if (c.length > 10) { const al1 = [al0[0] + c[10], al0[1] + c[11], al0[2] + c[12]], P0 = pos(al, c[3], c[4], c[5]), P1 = pos(al1, c[6], c[7], c[8]);   // (o alvo também anda, junto com a câmera)
      // [v174 · regra 198] a câmera do plano como FUNÇÃO do tempo, registrada em _camSpec (como o camMove faz): antes o camAt(..., false) deixava o _camSpec do plano
      //   ANTERIOR, e o 1º quadro do 02 (4,00) saía com a câmera do 01 e os servos por cima (visiveisPlano/nuvensDoPlano restauravam a câmera velha)
      const f = tt => { const k = sm((tt - t0) / (t1 - t0)); camAt(P0.map((v, i) => lerp(v, P1[i], k)), al.map((v, i) => lerp(v, al1[i], k)), c[9] || 36, false); };
      f(t); _camSpec = { a: t0, b: t1, f }; return; }
    camP(al, [c[3], c[4], c[5]], [c[6], c[7], c[8]], t0, t1, c[9] || 36); };
  // as pilhas na mesa (regras 169/181): a do senhor até ele pegar (9,42); as dos servos a partir do pouso no insert
  const mesa172 = () => { if (t < PEGA03[1]) pilhaMesa172(PILHA172, 8, 0, L);
    let i0 = 0; for (const [dx, dz, n, g] of MESA_PILHAS172) if (t >= MESA_TEMPO172[g]) { pilhaMesa172(V3(MESA172.x + dx, MESA172_TOPO, MESA172.z + dz), n, i0, L); i0 += n; } };
  const sacoChao172 = () => { if (t >= 28.85) ancora(SACO172A, 150, 262, SACO172_CHAO, L); };
  const sacoMao172 = k => { ancora(SACO172, ...SACO172_GRIP, naFrente(maoW(k, -1), [k]), L); segura('saco', k, -1, maoW(k, -1), COR_SACO172); };

  if (t < 4.0) {
    // ——— 01 · "tem um senhor rico que tá de malas prontas pra uma viagem longa e,": o SALÃO da casa dele (as cortinas roxas, as colunas); o SENHOR, um homem comum de
    //      túnica verde-oliva (sem coroa, sem luz), com o SAQUINHO de viagem pendurado na mão esquerda; na mesa à frente dele a PILHA dourada dos talentos (rico); em
    //      "viagem" ele vira o rosto para a porta, à esquerda ———
    _cena = '01 senhor'; _foco = ['dono']; _alt = 0.40; _fora = false;
    hora172('salao');
    camS('01', [SH[0] + 0.12, 1.05, SH[1] + 0.3], 0, 4.0);
    const kv = ease(t, ...OLHA01);
    P_('dono', ...SH, { e: 'serenoN', look: lerp(0.1, -0.45, kv), cabeca: lerp(0, -3, kv), ...SOLTO_O });
    sacoMao172('dono'); mesa172(); _obj = ['o saquinho de viagem', [SACO172.m]]; _objMin = 0.10;
  } else if (t < 7.85) {
    // ——— 02 · "antes de sumir, decide deixar tudo encaminhado com os servos.": o senhor atrás da mesa e os TRÊS SERVOS diante dela, em diagonal; ele olha a pilha
    //      ("deixar tudo encaminhado") e, em "com os servos", abre a palma direita para eles (regra 58) ———
    _cena = '02 servos'; _foco = ['dono', 'a2', 'e1', 'a1']; _alt = 0.25; _fora = false;
    hora172('salao');
    camS('02', [SH[0] + 1.25, 1.0, SH[1] + 0.9], 4.0, 9.0);   // (02 e 03 são UM plano contínuo: a câmera gira devagar, sem corte — regra 78)
    const kp = ease(t, ...SERVOS02) * (1 - ease(t, 7.5, 7.8)), kl = ease(t, 5.4, 5.8) * (1 - ease(t, 6.6, 6.9));
    P_('dono', ...SH, { e: t < 5.19 ? 'serenoN' : fN(5.19, 7.55), look: lerp(0.45, 0.2, kl), queixo: 0.25 * kl, ...SOLTO_O, ...umB(FALA_PD, kp, 1) });
    sacoMao172('dono');
    for (const k of SERVOS172) P_(k, ...SV172[k], { e: 'serenoN', look: -0.45, cabeca: -2, ...SOLTO_O });
    mesa172();
    _grupo = { nome: 'os servos', ks: [...SERVOS172], n: 3, cabecas: true };
  } else if (t < 11.85) {
    // ——— 02 (cont.) · "aí ele chama os três e distribui os talentos conforme a capacidade:": o MESMO plano (a câmera continua girando); em "chama" a palma "você" para os três, que dão um
    //      PASSO para a mesa; em "distribui" a mão direita PEGA a pilha da mesa e a ergue na palma; em "capacidade" ele olha cada um ———
    _cena = '02 servos'; _foco = ['dono', 'a2', 'e1', 'a1']; _alt = 0.25; _fora = false;
    hora172('salao');
    camS('02', [SH[0] + 1.25, 1.0, SH[1] + 0.9], 4.0, 9.0);
    const kc = subeDesce(CHAMA03), kch = ease(t, 8.3, 8.6), kg = ease(t, PEGA03[0], PEGA03[1]), ku = ease(t, PEGA03[2], PEGA03[3]);
    const PG = { ...SOLTO_O, ...ikBaixo(1, ...uvVis('dono', PILHA172.clone().add(V3(0, 0.03, 0)))), concha: 'd' };
    poe('dono', ...SH);
    const PGM = { ...SOLTO_O, ...ikBaixo(1, 470, 520) };   // (o caminho da mão até a pilha passa pelo lado, alto: nunca pelo quadril com o cotovelo para fora)
    const AR = t < PEGA03[0] ? umB(FALA_PD, kc, 1) : t < PEGA03[2] ? (() => { const A = kg < 0.5 ? reta(SOLTO_O, PGM, kg * 2) : reta(PGM, PG, kg * 2 - 1); return { armR: A.armR, bendR: A.bendR }; })() : (() => { const A = reta(PG, PILHA_D172, ku); return { armR: A.armR, bendR: A.bendR, ...(ku > 0.85 ? { concha: 'd' } : {}) }; })();
    const ol = t < 10.4 ? 0.45 : lerp(0.25, 0.45, Math.cos((t - 10.4) * 4) * 0.5 + 0.5);   // [v174 · aviso 21/12] cosseno: começa em 0,45 (sem salto do olhar num quadro em 10,4)
    P_('dono', ...SH, { e: t < 8.08 ? 'serenoN' : fN(8.08, 11.6), look: ol, ...SOLTO_O, ...AR });
    sacoMao172('dono');
    // (antes do chamado os três conversam entre si; em "chama" viram o rosto para o senhor e acenam: o chamado se lê na resposta deles)
    const LK0 = { a2: 0.4, e1: -0.4, a1: -0.4 };
    for (const k of SERVOS172) P_(k, ...SV172[k], { e: 'serenoN', look: lerp(LK0[k], -0.45, kch), cabeca: lerp(LK0[k] > 0 ? 2 : -2, -2, kch), aceno: pulsoAc(t, [8.75 + SERVOS172.indexOf(k) * 0.08], 5), ...SOLTO_O });
    if (t < PEGA03[1]) mesa172(); else pilhaMao172('dono', 1, 8, 0, L);
    _grupo = { nome: 'os três', ks: [...SERVOS172], n: 3, cabecas: true };
  } else if (t < 15.45) {
    // ——— 04 · "pra um dá cinco, pro outro dois, e pro último só um,": o INSERT 2D (regras 127/177): a mão do senhor (a manga verde-oliva, por cima) leva o leque de
    //      moedas e põe CINCO nas mãos em concha do de cinco (a manga azul), DOIS nas do de dois (amora) e UMA nas do de um (marrom), cada contagem pousada e separada
    //      NA palavra (regras 134/179). Nenhum cartão no quadro ———
    _cena = '04 distribui (insert)'; _foco = []; _alt = 0; _insert = true; _fora = false;
    hora172('salao');
    camAt(pos([SH[0] + 0.5, 0.85, SH[1] + 0.6], 0, 2.0, 1.2), [SH[0] + 0.5, 0.85, SH[1] + 0.6], 36);
    poeIns172('distribui', t);
  } else if (t < 17.7) {
    // ——— 05 · "e do nada já parte pra longe.": a PRAÇA de manhã (a parede lisa da casa); câmera FIXA; o senhor SAI andando para a direita com o saquinho (regra 38) ———
    _cena = '05 parte'; _foco = ['dono']; _alt = 0.30; _fora = true;
    hora172('praca', 'manha');
    { const al = [AX - 0.05, 0.95, PZ172 - 0.1]; camAt(pos(al, 0, 8.3, 0.25), al, 36); }
    const [x, z, anda] = linA(ANDA05_172, ...PARTE172);
    P_('dono', x, z, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}) });
    sacoMao172('dono');
    _partida = { dono: proj(x, 1.0, z)[0] };
  } else if (t < 18.62) {
    // ——— 06 · "o de cinco": o INSERT das mãos do de cinco (a manga azul, por baixo) em concha com as CINCO moedas separadas (regra 179: a contagem NA palavra "cinco") ———
    _cena = '06 o de cinco (insert)'; _foco = []; _alt = 0; _insert = true; _fora = true;
    hora172('praca', 'manha');
    camAt(pos([S5P[0], 0.9, S5P[1]], 0, 2.0, 1.2), [S5P[0], 0.9, S5P[1]], 36);
    poeIns172('punhado5', t);
  } else if (t < 19.45) {
    // ——— 06b · "não perde tempo,": câmera FIXA na praça; o de cinco, com a pilha de moedas na palma direita, já sai ANDANDO DEPRESSA para a direita (regra 38) ———
    _cena = '06b sai'; _foco = ['a2']; _alt = 0.30; _fora = true;
    hora172('praca', 'manha');
    { const al = [S5P[0] + 0.45, 1.0, S5P[1]]; camAt(pos(al, 0, 5.4, 0.2), al, 36); }
    const [x, z, anda] = linA(ANDA06, [S5P[0] - 0.02, S5P[1]], [S5P[0] + 0.92, S5P[1]]);
    P_('a2', x, z, { e: 'serenoN', look: 0.45, cabeca: 2, ...MOEDA_D172, ...(anda ? passo(t, 7.5) : {}) });
    pilhaMao172('a2', 1, 5, 0, L);
    _partida = { a2: proj(x, 1.0, z)[0] };
  } else if (t < 20.45) {
    // ——— 07 · "sai negociando": no MERCADO da praça, o de cinco ESTENDE o punhado ao COMERCIANTE (b2), que responde com a palma aberta (conversa de negócio) ———
    _cena = '07 negocia'; _foco = ['a2', 'b2']; _alt = 0.30; _fora = true;
    hora172('praca', 'manha');
    { const al = [AX + 0.1, 1.0, PZ172 - 0.1]; camS('07', al, 19.45, 20.45); }
    const ko = ease(t, ...OFERTA07);
    P_('a2', ...MERC172.a2, { e: 'serenoN', look: 0.45, cabeca: 2, ...reta(MOEDA_D172, DA_D172, ko), concha: 'd' });
    pilhaMao172('a2', 1, 5, 0, L);
    P_('b2', ...MERC172.b2, { e: t < 19.79 ? 'serenoN' : fN(19.79, 20.4), look: -0.45, cabeca: -2, ...SOLTO_O, ...umB(FALA_PD, ease(t, 19.6, 19.95), 1), aceno: pulsoAc(t, [20.1], 4) });
  } else if (t < 21.9) {
    // ——— 08 · "e volta com mais cinco;": o INSERT do BALCÃO: as mãos do de cinco põem as suas CINCO e a mão do comerciante (manga laranja, por cima) põe MAIS CINCO ao
    //      lado — as duas pirâmides separadas em "mais cinco" ———
    _cena = '08 mais cinco (insert)'; _foco = []; _alt = 0; _insert = true; _fora = true;
    hora172('praca', 'manha');
    camAt(pos([AX + 0.1, 0.9, PZ172], 0, 2.0, 1.2), [AX + 0.1, 0.9, PZ172], 36);
    poeIns172('cinco+', t);
  } else if (t < 23.25) {
    // ——— 08b · [v174 r2 · regras 78/88/192] "o de dois faz igual": um close 3D do DE DOIS no mercado (como o 10 para o de um), entre os dois inserts do balcão (sem ele,
    //      08 → 09 era jump cut: o mesmo balcão e o mesmo enquadramento); as DUAS moedas lado a lado na palma direita (a A2_MOEDA de 144; separadas, regra 134) em "dois"
    //      (22,32: a contagem, regra 179); em "faz igual" (22,64) ele estende a palma para o lado do comerciante (à direita, fora do quadro: o insert 09 mostra a mão dele) e
    //      olha para lá. (Uma moeda em cada palma lia "punhos em W" no alto do peito e "dar de ombros" na cintura: as regras B2b/D2 acusaram) ———
    _cena = '08b o de dois'; _foco = ['e1']; _alt = 0.40; _fora = true;
    hora172('praca', 'manha');
    { const al = [MERC172.a2[0] + 0.1, 1.12, MERC172.a2[1]]; camS('08b', al, 21.9, 23.25); }
    const ko = ease(t, ...OFERTA08B);
    P_('e1', ...MERC172.a2, { e: 'serenoN', look: lerp(0.1, 0.45, ko), cabeca: lerp(0, 2, ko), ...reta(MOEDA_D172, DA_D172, ko), concha: 'd' });
    moedasPalma172('e1', 1, 2, 0, L);
  } else if (t < 24.75) {
    // ——— 09 · "e consegue mais dois,": o BALCÃO de novo (depois do 08b): as mãos do de DOIS (manga amora) põem as DUAS dele (23,47) e o comerciante põe MAIS DUAS ao
    //      lado (23,85), as mãos fora de cima antes de "mais dois" (24,16) ———
    _cena = '09 mais dois (insert)'; _foco = []; _alt = 0; _insert = true; _fora = true;
    hora172('praca', 'manha');
    camAt(pos([AX + 0.1, 0.9, PZ172], 0, 2.0, 1.2), [AX + 0.1, 0.9, PZ172], 36);
    poeIns172('dois+', t);
  } else if (t < 26.45) {
    // ——— 10 · "mas o de um fica com medo,": a VINHA (o campo dele); o DE UM de perto com a UMA moeda na palma (≥ 3% da altura em "um"); olha em volta e o rosto fica
    //      com MEDO ———
    _cena = '10 medo'; _foco = ['a1']; _alt = 0.40; _fora = true;
    hora172('vinha', 'dia');
    { const al = [S1V[0] + 0.1, 1.12, S1V[1]]; camS('10', al, 24.75, 26.45); }
    const kl = ease(t, OLHA09[0], OLHA09[0] + 0.3), kr = ease(t, OLHA09[0] + 0.35, OLHA09[1]);
    P_('a1', ...S1V, { e: t < 25.9 ? 'sad' : 'medo', look: lerp(lerp(0, -0.45, kl), 0.45, kr), cabeca: lerp(lerp(0, -3, kl), 3, kr), ...MOEDA_E172 });
    moedaNaMao172(0, 'a1', -1, L);
  } else if (t < 28.85) {
    // ——— 11 · "cava um buraco e enterra o dinheiro.": o INSERT da TERRA (o de 104): as mãos do de um (manga marrom) CAVAM — o buraco cresce e a terra sobe dos lados —,
    //      pegam a moeda do chão, a põem no FUNDO e puxam a terra por cima (a moeda some depois de "dinheiro") ———
    _cena = '11 enterra (insert)'; _foco = []; _alt = 0; _insert = true; _fora = true;
    hora172('vinha', 'dia');
    camAt(pos([S1V[0], 0.9, S1V[1]], 0, 2.0, 1.2), [S1V[0], 0.9, S1V[1]], 36);
    poeIns172('enterra', t);
  } else if (t < 31.85) {
    // ——— 12 · "depois de muito tempo o senhor volta e manda a real:": a MESMA praça no FIM DA TARDE (o céu laranja: o tempo passou); câmera FIXA; o senhor VOLTA
    //      andando para a esquerda com o saquinho, para e fala, sério ———
    _cena = '12 volta'; _foco = ['dono']; _alt = 0.30; _fora = true;
    hora172('praca', 'tarde');
    { const al = [AX + 0.05, 0.95, PZ172 - 0.1]; camAt(pos(al, 0, 8.3, 0.25), al, 36); }
    const [x, z, anda] = linA(ANDA11_172, ...VOLTA172), km = subeDesce(MANDA11);
    P_('dono', x, z, { e: t < 31.11 ? 'serenoN' : fN(31.11, 31.71), look: -0.45, cabeca: -2, ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}), ...umB(FALA_PD, km, 1) });
    sacoMao172('dono');
    _partida = { dono: proj(x, 1.0, z)[0] };
    _sol = { ks: ['dono'] };   // (S1 de 137: o céu do fim da tarde acima da cabeça MEDIDO no pixel: quente e com cor)
  } else if (t < 34.05) {
    // ——— 13 · "'e aí, vamos acertar as contas',": o SALÃO; o senhor atrás da mesa (o saquinho no chão), os três diante dela; em "acertar" a palma aponta a MESA ———
    _cena = '13 contas'; _foco = ['dono', 'a2', 'e1', 'a1']; _alt = 0.25; _fora = false;
    hora172('salao');
    camS('13', [SH[0] + 1.25, 1.0, SH[1] + 0.9], 31.85, 34.05);
    const ka = subeDesce(ACERTA12);
    poe('dono', ...SH); const AM = apontaPara('dono', 1, MESA172.clone().add(V3(0.1, MESA172_TOPO + 0.05, 0)));
    P_('dono', ...SH, { e: t < 32.03 ? 'serenoN' : fN(32.03, 33.95), look: 0.45, ...SOLTO_O, ...umB(AM, ka, 1) });
    for (const k of SERVOS172) P_(k, ...SV172[k], { e: 'serenoN', look: -0.45, cabeca: -2, ...SOLTO_O });
    mesa172(); sacoChao172();
    _grupo = { nome: 'vamos (os servos)', ks: [...SERVOS172], n: 3, cabecas: true };
  } else if (t < 38.25) {
    // ——— 14 · "e o de cinco chega: 'tu me deu cinco, tá aqui mais cinco que eu ganhei',": o INSERT da MESA do senhor (de cima): as mãos do de cinco chegam com as moedas
    //      e põem CINCO ("cinco", 36,06) e depois MAIS CINCO ao lado ("cinco", 37,17) ———
    _cena = '14 cinco (insert)'; _foco = []; _alt = 0; _insert = true; _fora = false;
    hora172('salao');
    camAt(pos([MESA172.x, 0.9, MESA172.z], 0, 2.0, 1.2), [MESA172.x, 0.9, MESA172.z], 36);
    poeIns172('contas5', t);
  } else if (t < 43.0) {
    // ——— 15 · "e o senhor: 'muito bem, servo bom e fiel; entra na minha alegria'.": o senhor e o de cinco diante da mesa (as duas pilhas de 5 no tampo); em "muito bem"
    //      o senhor SORRI e abre a palma para ele; em "entra na minha alegria" abre as DUAS palmas, acolhendo; o de cinco sorri ———
    _cena = '15 bom e fiel'; _foco = ['dono', 'a2']; _alt = 0.30; _fora = false;
    hora172('salao');
    camS('15', [SH[0] + 0.4, 1.05, SH[1] + 0.55], 38.25, 43.0);
    const kb = ease(t, ...BEM15), ka = subeDesce(ALEGRIA15);
    const AR = ka > 0 ? reta(VOCE_D, LONGE_D144, ka) : vai(VOCE_D, kb);
    // [v174 r2] o sorriso NA palavra oficial "muito bem" (39,28; era 39,64)
    P_('dono', ...SH, { e: t < 39.22 ? 'serenoN' : t < 39.28 ? 'alegre' : fA(39.28, 42.95), look: 0.45, cabeca: 2 * ka, ...SOLTO_O, armR: AR.armR, bendR: AR.bendR, ...(kb > 0.85 ? { concha: 'd' } : {}) });
    P_('a2', ...FRENTE172, { e: t < 39.9 ? 'serenoN' : 'alegre', look: -0.45, cabeca: -2, aceno: pulsoAc(t, [40.5, 42.1], 4), ...SOLTO_O });
    mesa172(); sacoChao172();
  } else if (t < 47.1) {
    // ——— 16 · "o de dois vem na mesma linha: 'tu me deu dois, tá aqui mais dois',": o INSERT da MESA: as cinco + cinco do de cinco já estão lá; as mãos do de dois
    //      chegam e põem DUAS ("dois", 45,53) e MAIS DUAS ("dois", 46,65) ———
    _cena = '16 dois (insert)'; _foco = []; _alt = 0; _insert = true; _fora = false;
    hora172('salao');
    camAt(pos([MESA172.x, 0.9, MESA172.z], 0, 2.0, 1.2), [MESA172.x, 0.9, MESA172.z], 36);
    poeIns172('contas2', t);
  } else if (t < 52.2) {
    // ——— 17 · "e ele repete: 'muito bem, fiel no pouco, vou te colocar sobre o muito'.": o senhor e o de dois; a palma "você" em "repete"; o sorriso em "muito bem";
    //      em "colocar sobre o muito" a palma vai LONGE, para a casa toda (regras 173/183) ———
    _cena = '17 sobre o muito'; _foco = ['dono', 'e1']; _alt = 0.30; _fora = false;
    hora172('salao');
    camS('17', [SH[0] + 0.4, 1.05, SH[1] + 0.55], 47.1, 52.2);
    const kr = ease(t, ...REPETE18), km = subeDesce(MUITO18);
    const AR = km > 0 ? reta(VOCE_D, LONGE_D144, km) : vai(VOCE_D, kr);
    P_('dono', ...SH, { e: t < 48.34 ? (t < 47.52 ? 'serenoN' : fN(47.52, 48.0)) : t < 48.4 ? 'alegre' : fA(48.4, 51.95), look: 0.45, ...SOLTO_O, armR: AR.armR, bendR: AR.bendR, ...(kr > 0.85 ? { concha: 'd' } : {}) });
    P_('e1', ...FRENTE172, { e: t < 48.7 ? 'serenoN' : 'alegre', look: -0.45, cabeca: -2, aceno: pulsoAc(t, [49.3, 51.2], 4), ...SOLTO_O });
    mesa172(); sacoChao172();
  } else if (t < 54.2) {
    // ——— 18 · "aí aparece o último e solta:": o DE UM se APROXIMA, vindo de trás e da esquerda (já estava no salão, regra 113), devagar, com a moeda na palma direita, e para à esquerda do senhor; o rosto
    //      com medo ———
    _cena = '18 aparece'; _foco = ['dono', 'a1']; _alt = 0.30; _fora = false;
    hora172('salao');
    { const al = [SH[0] - 0.5, 1.0, SH[1] + 0.3]; camAt(pos(al, 12, 6.4, 0.4), al, 36); }
    // [v174 r2 · continuidade com o 13] ele já estava no salão: no 1º quadro está no quadro, ATRÁS e à esquerda (onde esperava), e se APROXIMA do senhor (não entra pela porta)
    const [x, z, anda] = linA(ENTRA19, [FRENTE1_172[0] - 0.5, FRENTE1_172[1] - 0.7], FRENTE1_172);
    const kd18 = ease(t, 52.25, 52.7);
    // [v174 r3 · regra 72 / parecer r2] o senhor fica 'alegre' o plano INTEIRO (continua o sorriso do fim do 17 e recebe com ele o último que chega): a troca alegre → serenoN por
    //   limiar em 52,85 (no meio do giro da cabeça, a 0,27 s de "último") SAIU. Aqui todas as palavras de 52,40 a 54,32 são chave (KEYS_I), sem janela livre de ±0,3 s no plano;
    //   ele volta a aparecer só no 20 (o 19 é o close do de um, sem o senhor no quadro), já sério depois de ouvir "tive medo… escondi": a mudança fica fora da tela
    P_('dono', ...SH, { e: 'alegre', look: lerp(0.45, -0.45, ease(t, 52.5, 52.9)), cabeca: lerp(2, -2, ease(t, 52.5, 52.9)), ...SOLTO_O, ...umB(VOCE_D, 1 - kd18, 1) });
    // [v174 r2 · regra 72] o de um entra com medo desde o 1º quadro (a troca sad → medo em 53,00 ficava a 0,12 s de "último", com a imagem parada)
    P_('a1', x, z, { e: 'medo', look: 0.45, cabeca: 2, queixo: 0.15, ...MOEDA_D172, ...(anda ? passo(t, 6.5) : {}) });
    moedaNaMao172(0, 'a1', 1, L);
    entra('a1', x, z);
    mesa172(); sacoChao172();
  } else if (t < 56.75) {
    // ——— 19 · "'eu sei que tu é severo… tive medo,": o de um de perto, falando com MEDO (os olhos de medo fixos, a boca falaN: regra 11), a moeda na palma ———
    _cena = '19 tive medo'; _foco = ['a1']; _alt = 0.40; _fora = false;
    hora172('salao');
    { const al = [FRENTE1_172[0] + 0.05, 1.12, FRENTE1_172[1]]; camS('19', al, 54.2, 56.75); }
    P_('a1', ...FRENTE1_172, { e: t < 54.37 ? 'medo' : fM(54.37, 56.68), look: 0.45, cabeca: 2, queixo: lerp(0.15, 0.3, ease(t, 56.0, 56.4)), ...MOEDA_D172 });
    moedaNaMao172(0, 'a1', 1, L);
  } else if (t < 58.95) {
    // ——— 20 · "escondi, tá aqui o que é teu',": o senhor e o de um; em "escondi" ele baixa os olhos para a moeda; em "tá aqui o que é teu" ESTENDE a palma com a moeda
    //      para o senhor (a moeda inteira à vista) ———
    _cena = '20 o que e teu'; _foco = ['dono', 'a1']; _alt = 0.30; _fora = false;
    hora172('salao');
    camS('20', [SH[0] - 0.42, 1.05, SH[1] + 0.2], 56.75, 58.95);
    const ko = ease(t, ...OFERTA21), kq = ease(t, 56.85, 57.15) * (1 - ease(t, 57.6, 57.9));
    P_('dono', ...SH, { e: 'serenoN', look: -0.45, cabeca: -2, ...SOLTO_O });
    P_('a1', ...FRENTE1_172, { e: t < 56.96 ? 'medo' : fM(56.96, 58.7), look: lerp(0.45, 0.2, kq), cabeca: 2, queixo: 0.15 + 0.25 * kq, ...reta(MOEDA_D172, DA_D172, ko), concha: 'd' });
    moedaNaMao172(0, 'a1', 1, L);
    if (ko >= 0.999) _da172 = { k: 'a1', sd: 1, para: 'dono' };   // (a oferta ARMADA: a palma já estendida)
    mesa172(); sacoChao172();
  } else if (t < 60.75) {
    // ——— 21 · "e o senhor corta seco:": o SENHOR de perto, sério (olhos abertos, a boca reta: nunca raiva); em "corta" ele vira o rosto para o de um e ergue a palma
    //      esquerda para ele (o "você" da regra 58, firme) ———
    _cena = '21 corta'; _foco = ['dono']; _alt = 0.40; _fora = false;
    hora172('salao');
    { const al = [SH[0] + 0.1, 1.15, SH[1]]; camS('21', al, 58.95, 60.75); }
    const kc = ease(t, ...CORTA22), kd = kc * (1 - ease(t, 60.3, 60.68));   // (a palma sobe em "corta" e desce antes do corte: regra 81)
    P_('dono', ...SH, { e: 'serenoN', look: lerp(-0.2, -0.45, kc), cabeca: -2 * kc, ergue: 0.1 * kc, ...SOLTO_O, ...umB(VOCE_E144, kd, -1) });
    mesa172();
  } else if (t < 64.95) {
    // ——— 22 · "'servo mau e preguiçoso; era pra pelo menos ter posto no banco pra render'.": o senhor fala, sério e calmo, e o de um baixa a cabeça (a moeda na palma);
    //      em "banco" a palma do senhor aponta as pilhas que os outros puseram na mesa ———
    _cena = '22 mau e preguicoso'; _foco = ['dono', 'a1']; _alt = 0.30; _fora = false;
    hora172('salao');
    camS('22', [SH[0] - 0.3, 1.0, SH[1] + 0.1], 60.75, 64.95);
    // [v174 · regra 2 / aviso 21/12] o rosto do senhor gira para a mesa JUNTO com a palma (lerp em kb), nunca por limiar (cabeça pulando num quadro)
    const kb = subeDesce(BANCO23); poe('dono', ...SH); const AB = apontaPara('dono', 1, MESA172.clone().add(V3(0, MESA172_TOPO + 0.08, -0.1)));
    P_('dono', ...SH, { e: t < 60.92 ? 'serenoN' : fN(60.92, 65.55), look: lerp(-0.45, 0.3, kb), cabeca: lerp(-2, 1, kb), ...SOLTO_O, ...(kb > 0 ? umB(AB, kb, 1) : {}) });
    P_('a1', ...FRENTE1_172, { e: 'sad', look: 0.3, cabeca: 2, queixo: lerp(0.25, 0.4, ease(t, 61.2, 61.7)), ...MOEDA_D172 });
    moedaNaMao172(0, 'a1', 1, L);
    mesa172(); sacoChao172();
  } else if (t < 65.85) {
    // ——— 23 · "(pra) render'. ele manda": [v174 r2] o senhor termina a fala, sério, e em "ele manda" (65,68) COMEÇA a estender a mão esquerda para a palma do de um (a
    //      moeda nela, na frente dos dois cartões: naFrente172); o "tirar" (66,08) é no insert 24, que vem logo depois, contínuo com o "dar" ———
    _cena = '23 manda'; _foco = ['dono', 'a1']; _alt = 0.30; _fora = false;
    hora172('salao');
    camS('23', [SH[0] - 0.42, 1.05, SH[1] + 0.2], 64.95, 65.85);
    poe('dono', ...SH); poe('a1', ...FRENTE1_172);
    P_('a1', ...FRENTE1_172, { e: 'sad', look: 0.3, cabeca: 2, queixo: 0.3, ...MOEDA_D172, segura: true });
    const Hc = maoW('a1', 1), kt = ease(t, ...ALCANCA23), PT = { ...SOLTO_O, ...ikBaixo(-1, ...uvVis('dono', Hc.clone().add(V3(0, 0.02, 0)))), concha: 'e' }, AT = reta(SOLTO_O, PT, kt);
    P_('dono', ...SH, { e: t < 65.6 ? fN(60.92, 65.55) : 'serenoN', look: -0.45, cabeca: -2, ...SOLTO_O, armL: AT.armL, bendL: AT.bendL });
    moedaNaMao172(0, 'a1', 1, L, ['dono', 'a1']);
    mesa172(); sacoChao172();
  } else if (t < 68.95) {
    // ——— 24 · "tirar o talento desse e dar pra quem tem dez,": [v174 r2] UM insert da MESA (sem corte entre o tirar e o dar): a mão do senhor tira a moeda da palma do de
    //      um em "tirar" (66,08; os dedos fecham sobre ela em 66,10–66,70), a ergue e a põe na palma em concha do de cinco (a manga azul) em 68,05; as DEZ dele à vista em
    //      "dez" (68,52) ———
    _cena = '24 tirar e dar (insert)'; _foco = []; _alt = 0; _insert = true; _fora = false;
    hora172('salao');
    camAt(pos([MESA172.x, 0.9, MESA172.z], 0, 2.0, 1.2), [MESA172.x, 0.9, MESA172.z], 36);
    poeIns172('dez', t);
  } else if (t < 72.0) {
    // ——— 25 · "e o clima fecha de um jeito pesado —": o de um SOZINHO, de mãos vazias e a cabeça baixa, sai devagar para a esquerda, para a porta; a luz do salão BAIXA
    //      devagar ("fecha", ≤ 30 de brilho em 0,5 s): sóbrio, ninguém o empurra ———
    _cena = '25 fecha'; _foco = ['a1']; _alt = 0.30; _fora = false;
    hora172('salao', '', ease(t, ...FECHA26));
    { const al = [FRENTE1_172[0] - 0.6, 1.0, FRENTE1_172[1]]; camAt(pos(al, 2, 7.0, 0.35), al, 36); }
    const [x, z, anda] = linA(SAI26, FRENTE1_172, [FRENTE1_172[0] - 1.2, FRENTE1_172[1]]);
    P_('a1', x, z, { e: 'sad', look: -0.45, cabeca: -2, queixo: 0.35, ...SOLTO_O, ...(anda ? passo(t, 5.5) : {}) });
    _partida = { a1: proj(x, 1.0, z)[0] };
  } else {
    // ——— 26 · "fica aquela sensação de que responsabilidade enterrada vira perda mesmo.": a VINHA no fim do dia; o BURACO vazio onde ele enterrou o talento (o anel de
    //      terra revirada e o monte ao lado) e o de um parado ao lado, a cabeça baixa; a câmera chega devagar ———
    _cena = '26 perda'; _foco = ['a1']; _alt = 0.30; _fora = true;
    hora172('vinha', 'fim');
    { const al = [TS172.x + 0.45, 0.8, TS172.z]; camS('26', al, 72.0, DUR); }
    buraco172(); _obj = ['o buraco vazio do talento', [BURACO172, ANEL172, MONTE172]]; _objMin = 0.10;
    P_('a1', TS172.x + 0.95, TS172.z - 0.35, { e: 'sad', look: -0.3, cabeca: -3, queixo: 0.4, ...SOLTO_O });
  }
