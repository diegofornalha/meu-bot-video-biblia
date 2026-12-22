  // ——— [155] ajudantes do quadro (só câmera, adereços e poses já aprovadas: nenhum recurso novo de desenho de cartão, regra 191) ———
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');          // fala séria: olhos do serenoN, boca falaN (129/133/137/139/148)
  const fT = (a, b) => fala(t, a, b, 'falaTriste', 'sad');         // a fala triste (o clamor): nada de raiva
  const pulsoAc = (tt, ts, a = 5, d = 0.4) => ts.reduce((s, t0) => s + (tt > t0 && tt < t0 + d ? a * Math.sin(Math.PI * (tt - t0) / d) : 0), 0);   // aceno suave (sobe e volta)
  const umB = (P, k, sd) => { const A = vai(P, k), n = sd < 0 ? ['armL', 'bendL'] : ['armR', 'bendR']; return { [n[0]]: A[n[0]], [n[1]]: A[n[1]], ...(k > 0.85 && P.concha ? { concha: P.concha } : {}) }; };
  // o "NÃO" é a CABEÇA que balança (a negação de 139/148), as mãos quietas embaixo
  const negaC = (t, a, b, amp = 13) => t >= a && t < b ? Math.sin((t - a) * 15) * amp * Math.sin(Math.PI * clamp((t - a) / (b - a))) : 0;
  const estr = () => { amb('tarde'); semNevoa(); };                // a ESTRADA no fim da tarde (a de 139/148: céu e chão de luminância próxima, a luz atrás não faz degrau)
  const rua = () => { amb('roma'); };                              // a RUA da aldeia de dia (a de 128/133)
  const linA = (T, A, B) => { const k = clamp((t - T[0]) / (T[1] - T[0])); return [lerp(A[0], B[0], k), lerp(A[1], B[1], k), t > T[0] && t < T[1]]; };
  const alE = (A, B, y = 1.0) => [(A[0] + B[0]) / 2, y, (A[1] + B[1]) / 2];
  // os de BRAÇOS CRUZADOS (regra 90: o rico que fecha a cara, o rosto sem sorriso): o p.cruza do toon2 (038/048/148); as mãos DESENHADAS vão para _maos (regra 188)
  const cruz = (k, x, z, p = {}) => { P_(k, x, z, { e: 'serenoN', ...p, cruza: true }); _pose[k].cruza = true; _maos[k] = [poseCartao(k, 372, 566), poseCartao(k, 226, 574)]; _cruz155.push(k); };
  // a LUZ que toca quem a recebe em CLOSE (regra 128: em close, o contraluz atrás dos ombros e o brilho atrás do peito; a coluna só nos planos abertos)
  const luzClose = (k, o, cl = true) => { luzAtras(k, 0.47 * LUZ_CLOSE * o); if (cl) contraluzDe(k, 0.39 * LUZ_CLOSE * o); glowSemChao(); };   // (as forças de 139)
  // a ENTREGA de A (lado sa) para B (lado sb) — a entrega133 (aprovada); quem RECEBE baixa a mão com o objeto ao lado do corpo (sem a concha no quadril: D2)
  const entrega155 = (A, sa, Bk, sb, M, t0, tP) => { const E = entrega133(t, A, sa, Bk, sb, M, t0, tP);
    if (t >= tP + 0.25) { const nB = sb < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'], uB = uvVis(Bk, M), finB = { ...SOLTO_O, ...ikBaixo(sb, uB[0], uB[1]) }, k = ease(t, tP + 0.25, tP + 0.7), Ab = angMix(finB, SOLTO_O, k);
      E.b = { [nB[0]]: Ab[nB[0]], [nB[1]]: Ab[nB[1]] }; }
    return E; };
  const pocaEm = (X, Z, o, sx = 1.15, sy = 0.75) => { POCA_H.position.set(X, 0.045, Z); POCA_H.scale.set(sx, sy, 1); POCA_H.visible = o > 0.01; POCA_H.material.opacity = 0.9 * o; };
  const luzMoises = () => { coluna155('moises', MO[0], MO[1], 1, 1); pocaEm(MO[0], MO[1] + 0.1, 1); _luz155.chegou = true; };   // a luz que já desceu no 03: a coluna atrás dele e a poça nos pés
  // a NUVEM escura (a tempestade de 108) no céu, LONGE (no plano z = zc, atrás das casas), na linha da câmera até o ponto T: na tela ela fica acima de T (chamar DEPOIS da câmera)
  const nuvemTela = (xs, ys, zc, chuva, s = 0.9) => { const C = cam.position, d = V3(xs, ys, 0.5).unproject(cam).sub(C), k = (zc - C.z) / d.z; tempestade(C.clone().addScaledVector(d, k), t, s, chuva); };
  const xTela = k => proj(...cards[k].m.position.toArray())[0];
  const camF = (al, a, b, y0, y1, d0, d1, dy = 0.1, fov = 36) => camMove(t, a, b, pos(al, y0, d0, dy), pos(al, y1, d1, dy), al, al, fov);
  // [rev 1 · B1] a nuvem da ira com a LARGURA fixa NA TELA (fr da largura do quadro) no ponto (xs, ys) da tela, no plano z = NUV_Z (atrás da casa do rico)
  const nuvem155 = (xs, ys, fr, sy = NUV_SY) => { nuvemTela(xs, ys, NUV_Z, 0, 1); TEMP.scale.set(1, sy, 1); TEMP.updateMatrixWorld(true); const c = cenaTela128([TEMP]), s = c ? fr * W / Math.max(1, c.x1 - c.x0) : 1;
    nuvemTela(xs, ys, NUV_Z, 0, s); TEMP.scale.set(s, s * sy, s); TEMP.updateMatrixWorld(true); };   // [rev 2] sy: a altura da nuvem (× a largura) por plano

  if (t < 2.45) {
    // ——— 01 · "moisés tá ali no rolê de liderar o povo,": a ESTRADA de dia; câmera FIXA; MOISÉS (barba e cabelo brancos) ANDA à FRENTE e o POVO vem atrás dele, no mesmo passo ———
    _cena = '01 lidera'; _foco = ['moises', 'povo1', 'povo2']; _alt = 0.25; _fora = true;
    estr();
    { const a0 = [MX - 1.68, 0.95, 0.57], a1 = [MX - 1.05, 0.95, 0.57]; camMove(t, 0, 2.45, pos(a0, 0, 9.9, 0.15), pos(a1, 0, 9.9, 0.15), a0, a1, 36); }   // (a câmera anda MEIO passo junto: eles avançam na tela e cabem)
    const ks = ['moises', 'povo1', 'povo2'], kA = clamp((t - ANDA01[0]) / (ANDA01[1] - ANDA01[0])), anda = t > ANDA01[0] && t < ANDA01[1];
    ks.forEach((k, i) => { const x = lerp(LID0[k][0], LID1[k][0], kA), z = lerp(LID0[k][1], LID1[k][1], kA); P_(k, x, z, { e: 'serenoN', look: 0.45, ...SOLTO_O, ...(anda ? passo(t + 0.21 * i, 6.5) : {}) }); });
    _lidera155 = { lider: 'moises', povo: ['povo1', 'povo2'], ka: kA };
    _grupo = { nome: 'o povo', ks, n: 3, cabecas: true };
  } else if (t < 6.64) {
    // ——— 02 · "e a vida segue com um monte de regra nova pingando o tempo todo.": pelo outro lado; MOISÉS fala com o povo, a palma ESQUERDA para cima para eles; cada um
    //      ACENA com a cabeça numa regra ("regra" 4,54 · "pingando" 5,24 · "tempo" 5,93): as regras chegando uma a uma ———
    _cena = '02 regras'; _foco = ['moises', 'povo1', 'povo2']; _alt = 0.25; _fora = true;
    estr();
    { const al = [MX - 0.85, 1.0, 0.57]; camF(al, 2.45, 6.64, 18, 16, 7.2, 7.0, 0.1, 40); }
    const kp = ease(t, 2.7, 3.2) * (1 - ease(t, 6.0, 6.5));
    P_('moises', ...LID1.moises, { e: t < 2.84 ? 'serenoN' : fN(2.84, 6.31), look: lerp(0.45, -0.45, ease(t, 2.5, 2.9)), cabeca: -2 * ease(t, 2.5, 2.9), ...SOLTO_O, ...umB(FALA_PE155, kp, -1) });
    P_('povo1', ...LID1.povo1, { e: 'serenoN', look: 0.45, cabeca: 2, aceno: pulsoAc(t, [ACENO02[0], ACENO02[2]], 7, 0.4), ...SOLTO_O });
    P_('povo2', ...LID1.povo2, { e: 'serenoN', look: 0.45, cabeca: 2, aceno: pulsoAc(t, [ACENO02[1]], 7, 0.4), ...SOLTO_O });
    _grupo = { nome: 'o povo', ks: ['moises', 'povo1', 'povo2'], n: 3, cabecas: true };
  } else if (t < 9.26) {
    // ——— 03 · "aí o senhor chega e manda, bem direto:": MOISÉS adiante, sozinho; a LUZ desce de fora do quadro ATRÁS dele até o chão (o feixe aprovado de 105/108/118:
    //      Deus só como luz, nunca disco) e o toca; ele ergue o rosto e acena em "manda" (7,95) ———
    _cena = '03 senhor'; _foco = ['moises']; _alt = 0.30; _fora = true;
    estr();
    { const al = [MO[0], 1.0, MO[1]]; camF(al, 6.64, 9.26, -10, -8, 5.8, 5.6, 1.6, 38); }
    const ke = ease(t, 7.3, 7.9);
    P_('moises', ...MO, { e: 'serenoN', look: 0, ergue: 0.2 * ke, aceno: pulsoAc(t, MANDA03, 6, 0.45), ...SOLTO_O });
    { const kd = ease(t, LUZ03, LUZ03 + 1.0), kp = ease(t, LUZ03 + 0.95, LUZ03 + 1.35); coluna155('moises', MO[0], MO[1], 1, kd);
      POCA_H.position.set(MO[0], 0.045, MO[1] + 0.1); POCA_H.scale.set(1.15, 0.75, 1); POCA_H.visible = kp > 0.01; POCA_H.material.opacity = 0.9 * kp; if (kp > 0.99) _luz155.chegou = true; }
    if (t > LUZ03 + 1.5) _luzMente = { ks: ['moises'] };
  } else if (t < 11.73) {
    // ——— 04 · "'não oprime nem maltrata o estrangeiro,": a RUA da aldeia; o ESTRANGEIRO (o viajante de alforje) CHEGA andando pela esquerda (câmera fixa) e o JOVEM do povo
    //      o ACOLHE: em "estrangeiro" (10,85) abre a palma ESQUERDA para cima para ele (o contrário de oprimir) ———
    _cena = '04 estrangeiro'; _foco = ['estr', 'jovem']; _alt = 0.25; _fora = true;
    rua();
    { const al = [AX - 1.35, 1.0, 0.55]; camAt(pos(al, -4, 8.1, 0.2), al, 36); }
    const [x, z, anda] = linA(ANDA04, ...E4), kp = ease(t, ...ACOLHE04);
    P_('estr', x, z, { e: 'serenoN', look: 0.45, ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}) });
    P_('jovem', ...J4, { e: t < 10.9 ? 'serenoN' : 'alegre', look: -0.45, cabeca: -2, ...SOLTO_O, ...umB(FALA_PE155, kp, -1) });
    _acolhe155 = { k: 'jovem', sd: -1, de: 'estr', kp, anda: { ini: E4[0], fim: E4[1], ka: clamp((t - ANDA04[0]) / (ANDA04[1] - ANDA04[0])) } };
    _grupo = { nome: 'estrangeiro e jovem', ks: ['estr', 'jovem'], n: 2, cabecas: true };
  } else if (t < 14.35) {
    // ——— 05 · "porque vocês já foram estrangeiros no egito,": a LEMBRANÇA na MOLDURA dourada (regra 59): a MURALHA alta com o portão (o Egito); o POVO passa CARREGANDO
    //      sacos contra o PEITO (regra 152: o fardo na frente, o corpo curvado), cansado ———
    _cena = '05 egito'; _foco = ['povo1', 'povo2']; _alt = 0.25; _fora = true;
    amb('campoL'); parab();
    { const al = [MW - 12.25, 1.1, 0.92]; camAt(pos(al, 0, 9.5, 0.3), al, 36); }
    const kA = clamp((t - ANDA05[0]) / (ANDA05[1] - ANDA05[0])), anda = t > ANDA05[0] && t < ANDA05[1];
    ['povo1', 'povo2'].forEach((k, i) => { const x = lerp(EG[k][0][0], EG[k][1][0], kA), z = lerp(EG[k][0][1], EG[k][1][1], kA);
      P_(k, x, z, { e: 'sad', look: 0.3, lean: 4, queixo: 0.2, ...SOLTO_O, segura: true, ...(anda ? passo(t + 0.3 * i, 6.0) : {}) });
      const Hm = maoW(k, 1); ancora(SACO155[i], ...SACO155_GRIP, naFrente(Hm, [k]), L); segura('saco', k, 1, ptAdereco(SACO155[i], ...SACO155_GRIP), COR_SACO155); });
    _borda5.push(['os sacos', SACO155.map(A => A.m)]);
    _grupo = { nome: 'vocês', ks: ['povo1', 'povo2'], n: 2, cabecas: true };
  } else if (t < 15.77) {
    // ——— 06 · "vocês sabem como é'.": de volta à rua, mais perto; o JOVEM leva a mão ao PEITO ("eu sei como é") e acena; o estrangeiro sorri ———
    _cena = '06 sabem'; _foco = ['jovem', 'estr']; _alt = 0.30; _fora = true;
    rua();
    { const al = alE(E4[1], J4, 1.05); camF(al, 14.35, 15.77, 20, 18, 6.3, 6.1, 0.1); }
    const kq = ease(t, 14.45, 15.05);
    P_('jovem', ...J4, { e: 'alegre', look: -0.45, cabeca: -2, aceno: pulsoAc(t, [15.38], 6, 0.4), ...gesto(PEITO155, kq) });
    if (t >= 14.45) _maoPeito = { k: 'jovem', desde: 15.05 };
    P_('estr', ...E4[1], { e: 'alegre', look: 0.45, cabeca: 2, ...SOLTO_O });
    _grupo = { nome: 'vocês', ks: ['jovem', 'estr'], n: 2, cabecas: true };
  } else if (t < 18.19) {
    // ——— 07 · "e não para por aí, ele emenda tipo:": MOISÉS de perto na LUZ (o contraluz atrás dos ombros: regra 128), escutando; acena em "emenda" (17,28) ———
    _cena = '07 emenda'; _foco = ['moises']; _alt = 0.30; _fora = true;
    estr();
    { const al = [MO[0], 1.0, MO[1]]; camF(al, 15.77, 18.19, 16, 14, 5.4, 5.2, 1.6, 38); }
    P_('moises', ...MO, { e: 'serenoN', look: 0, ergue: 0.2, aceno: pulsoAc(t, EMENDA07, 6, 0.45), ...SOLTO_O });
    luzMoises(); _luzMente = { ks: ['moises'] };
  } else if (t < 20.41) {
    // ——— 08 · "'não encosta na viúva nem no órfão',": a VIÚVA (véu escuro) e o ÓRFÃO, juntos e quietos na rua; ela olha para ele, ele olha para ela ———
    _cena = '08 viuva'; _foco = ['viuva', 'orfao']; _alt = 0.30; _fora = true;
    rua(); ESC.orfao = 0.72;
    { const al = [AX + 0.04, 0.85, 0.6]; camF(al, 18.19, 20.41, -8, -6, 5.1, 4.95, 0.15); }
    P_('viuva', ...VI, { e: 'sad', look: 0.35, queixo: 0.2, ...SOLTO_O });
    P_('orfao', ...OR, { e: 'sad', look: -0.35, ergue: 0.15, ...SOLTO_O });
    _grupo = { nome: 'viúva e órfão', ks: ['viuva', 'orfao'], n: 2, cabecas: true };
  } else if (t < 21.70) {
    // ——— 09 · "e se alguém faz mal": o RICO diante da casa dele, de BRAÇOS CRUZADOS (regra 90), VIRA o rosto para longe da viúva e do órfão, que olham para ele ———
    _cena = '09 fazmal'; _foco = ['rico', 'viuva', 'orfao']; _alt = 0.25; _fora = true;
    rua(); ESC.orfao = 0.72;
    { const al = [AX - 0.45, 0.95, 0.6]; camAt(pos(al, 6, 7.6, 0.2), al, 36); }
    const kv = ease(t, ...OLHA09);
    cruz('rico', ...RI9, { look: lerp(0.45, -0.45, kv), cabeca: lerp(2, -3, kv), ergue: 0.12 * kv });
    P_('viuva', ...VI, { e: 'sad', look: -0.45, ...SOLTO_O });
    P_('orfao', ...OR, { e: 'sad', look: -0.45, ...SOLTO_O });
    _grupo = { nome: 'alguém e eles', ks: ['rico', 'viuva', 'orfao'], n: 3, cabecas: true };
  } else if (t < 22.78) {
    // ——— 10 · "e eles clamam,": de perto e de baixo; a viúva e o órfão ERGUEM o rosto e juntam as mãos (o clamor), a boca da fala triste ———
    _cena = '10 clamam'; _foco = ['viuva', 'orfao']; _alt = 0.30; _fora = true;
    rua(); ESC.orfao = 0.72;
    { const al = [AX + 0.08, 0.9, 0.6]; camF(al, 21.70, 22.78, 10, 9, 4.5, 4.4, -0.1); }
    const kc = ease(t, ...CLAMA10);
    for (const k of ['viuva', 'orfao']) P_(k, ...(k === 'viuva' ? VI : OR), { e: t < 22.08 ? 'sad' : fT(22.08, 22.62), look: 0, ergue: 0.3 * kc, ...SOLTO_O, ...gestoOra155(ORA155, kc), ...(kc > 0.15 ? { ora: true } : {}) });
    _clama155 = { ks: ['viuva', 'orfao'], k: kc };
    _grupo = { nome: 'eles', ks: ['viuva', 'orfao'], n: 2, cabecas: true };
  } else if (t < 24.25) {
    // ——— 11 · "ele: 'eu vou ouvir,": pelo outro lado; a LUZ cresce ATRÁS dos dois (o brilho atrás do peito e o contraluz dos ombros: Deus só como luz) e o rosto se acalma ———
    _cena = '11 ouvir'; _foco = ['viuva', 'orfao']; _alt = 0.25; _fora = true;
    rua(); ESC.orfao = 0.72;
    { const al = [AX + 0.1, 1.0, 0.6]; camF(al, 22.78, 24.25, -38, -40, 6.0, 5.85, -0.6); }   // [rev 2 · B1] mais de LADO e de BAIXO (a câmera a 0,4 m): a coluna ocupa menos do quadro
    //   (a parede da rua, o céu e a porta da casa entram ao lado dela) — o corte 11 → 12 (regra 15) resolvido pela câmera, não pelo tom; o mesmo lugar e o mesmo céu do 16
    const kl = ease(t, ...LUZ11), kp = ease(t, ...POCA11);
    for (const k of ['viuva', 'orfao']) P_(k, ...(k === 'viuva' ? VI : OR), { e: t < 23.9 ? 'sad' : 'serenoN', look: 0, ergue: 0.3, ...SOLTO_O, ...ORA155, ora: true });
    coluna155(['viuva', 'orfao'], (VI[0] + OR[0]) / 2, 0.55, 1, kl, [-0.45, 0.45]); pocaEm(POCA_VO[0], POCA_VO[1], kp, POCA_VO[2], POCA_VO[3]); if (kp > 0.99) _luz155.chegou = true;   // [rev 1 · NB1] a luz CHEGA dentro do plano
    if (t >= POCA11[1]) _luzMente = { ks: ['viuva', 'orfao'] };
    _grupo = { nome: 'eles', ks: ['viuva', 'orfao'], n: 2, cabecas: true };
  } else if (t < 28.53) {
    // ——— 12 · "e minha ira vai acender'. tipo, a consequência é pesada mesmo:": [rev 3 · B1] UM SÓ PLANO com UM movimento contínuo de câmera (o 12 e o 13 da r3 juntos: o corte de 26,00
    //      e o jump cut sumiram). De frente e de baixo, a NUVEM ESCURA entra desde o corte e em "ira" (24,68) cobre ≥ 15% do quadro, inteira (a câmera do 12 da r3, igual até 26,00);
    //      a rua esfria em "acender"; de 26,00 a 28,53 a câmera ABRE devagar (dolly para TRÁS de 0,6 m no MESMO eixo e na mesma direção: sm, velocidade zero nas pontas, pico
    //      ~0,36 m/s, sem giro nem inclinação): a casa molhada aparece mais, a cabeça do rico fica sempre contra o meio liso da parede (nenhuma aresta passa por ela), a nuvem fica
    //      PARADA no céu (posta com a câmera de 26,00) e inteira no alto; a CHUVA começa em 26,00 (cada pingo NASCE no alto da queda, na linha do telhado) e cai na casa inteira, atrás
    //      e em volta do rico; ele baixa a cabeça antes de "pesada" (27,66); o toldo começa a balançar com o vento. (A grua até o 13 da r3, de cima, fazia o rodapé e o chão cruzarem a
    //      cabeça dele — regra 109 — e deixava o corte 12 → 14 com salto de brilho de 30; aproximar escurecia o fim do plano: 112 contra 142 do 14) ———
    _cena = '12 ira'; _foco = ['rico']; _alt = 0.35; _fora = true;   // (o 0,35 do 12 no plano inteiro: o rico cresce com a aproximação)
    const CHUVA12 = 26.00, P12 = pos(A12, 1, 4.55, 0.38), DOL12 = -0.6, BAIXA12 = 0.0, DIR12 = V3(...A12).sub(V3(...P12)).normalize().multiplyScalar(DOL12), P12B = V3(...P12).add(DIR12).toArray(), L12B = V3(...A12).add(DIR12).add(V3(0, -BAIXA12, 0)).toArray();
    const kn = ease(t, ...NUVEM12); amb('roma', 'romaN', TEMP155 * kn);
    const c12 = tt => camMove(tt, 24.25, 26.00, pos(A12, 0, 4.7, 0.38), pos(A12, 1, 4.55, 0.38), A12, A12, 47, 47, false);
    const cam12 = tt => tt <= 26.00 ? c12(tt) : camMove(tt, 26.00, 28.53, P12, P12B, A12, L12B, 47, 47, false);
    c12(Math.min(t, 26.00));   // a nuvem posta com a câmera do 12 (até 26,00 ela anda junto, como na r3; depois fica parada no céu)
    nuvem155(lerp(-1.35, NUV12[0], ease(t, ...ENTRA12)), NUV12[1], NUV12[2], NUV12_SY);   // a nuvem ENTRA pela esquerda e para sobre a casa dele
    cam12(t); _camSpec = { a: 24.25, b: 28.53, f: cam12 };   // (o plano inteiro: quem aparece e o cenário cortado se decidem com a câmera do plano todo)
    P_('rico', ...RI, { e: t < 25.2 ? 'serenoN' : t < 26.7 ? 'medo' : 'sad', look: 0, queixo: 0.35 * ease(t, 26.1, 26.7), ergue: 0.22 * ease(t, 25.1, 25.6) * (1 - ease(t, 26.05, 26.5)), ...SOLTO_O });
    toldo155(t, 0); if (t > 25.9) { TOLDO_RI.rotation.x = TOLDO_A0 + 0.05 * Math.sin(t * 9) * ease(t, 25.9, 26.5); TOLDO_RI.updateMatrixWorld(true); }   // o vento chega aos poucos
    if (t >= CHUVA12) chuva155(t, CHUVA12);
    _ira155 = { k: 'rico', chuva: t >= CHUVA12, chegou: t >= IR155_T, area: t < 26.00 };   // (≥ 15% e inteira de "ira" ao fim de "acender", como na r3; depois: à vista, no alto e sobre o rico)
    _casa155 = { k: 'rico', inteira: false };
    if (t >= CHUVA12 + 0.55) _chuva155 = { k: 'rico' };   // (o contraste se mede com a chuva CHEGADA ao chão, 0,55 s depois de começar; a CH da cabeça vale desde o 1º pingo: ver a auditoria)
  } else if (t < 30.69) {
    // ——— 14 · "ele fala que vai agir com espada,": MOISÉS de perto na LUZ, sério, fala (nenhuma arma na tela: a palavra vem de Deus pela boca de Moisés) ———
    _cena = '14 agir'; _foco = ['moises']; _alt = 0.30; _fora = true;
    estr();
    { const al = [MO[0], 1.0, MO[1]]; camF(al, 28.53, 30.69, -26, -24, 5.4, 5.2, 1.6, 38); }
    P_('moises', ...MO, { e: t < 28.76 ? 'serenoN' : fN(...FALA14), look: 0.2, ergue: 0.05, ...SOLTO_O });
    luzMoises(); _luzMente = { ks: ['moises'] };
  } else if (t < 33.98) {
    // ——— 15 · "e aí as casas de quem oprime viram do avesso,": [rev 1 · B1] a CASA DO RICO INTEIRA no quadro, de frente, sob a nuvem e a chuva; em "quem oprime" ele VIRA o
    //      rosto para a casa; em "viram do avesso" (32,92) o VENTO VIRA o TOLDO DO AVESSO (de caído para a frente a virado para cima, a ponta sobe ≥ 15% da altura: regra 29)
    //      e ele fica tremulando — a consequência NA CASA, sem violência (nada cai em ninguém) ———
    _cena = '15 avesso'; _foco = ['rico']; _alt = 0.25; _fora = true;
    amb('roma', 'romaN', TEMP155);
    { const al = A15; camF(al, 30.69, 33.98, Y15[0], Y15[1], D15[0], D15[1], DY15, FOV15); }   // [rev 2 · NB3] mais perto do rico e mais aberta: ele maior, a casa inteira com mais folga
    const kv = ease(t, ...VIRA15);
    P_('rico', ...RI, { e: 'sad', look: lerp(0, -0.55, kv), cabeca: -4 * kv, queixo: 0.25, ...SOLTO_O });   // vira para a PORTA e o toldo (à esquerda dele)
    toldo155(t, 2); chuva155(t);
    nuvem155(NUV15[0], NUV15[1], NUV15[2]);
    _ira155 = { k: 'rico', chuva: true, chegou: true };
    _casa155 = { k: 'rico', inteira: true }; _chuva155 = { k: 'rico' }; _avesso155 = { t1: AVESSO15[1], a0: toldoAng(30.69, 2) };
  } else if (t < 37.20) {
    // ——— 16 · "com viúva e órfão do outro lado.": do OUTRO lado da rua, no sol: a viúva e o órfão na LUZ (atrás deles), sorrindo; a nuvem fica longe, à esquerda ———
    _cena = '16 outrolado'; _foco = ['viuva', 'orfao']; _alt = 0.25; _fora = true;
    amb('roma', 'romaN', 0.35 * (1 - ease(t, 34.0, 35.0))); ESC.orfao = 0.72;
    { const al = [AX + 0.1, 1.0, 0.6]; camF(al, 33.98, 37.20, -18, -16, 6.0, 5.85, -0.5, 38); }
    nuvemTela(-0.62, NUVEM_Y, -40, 0, 0.7);   // a nuvem LONGE, à esquerda, do outro lado
    const ka = ease(t, 34.3, 34.8);
    for (const k of ['viuva', 'orfao']) P_(k, ...(k === 'viuva' ? VI : OR), { e: t < 34.5 ? 'serenoN' : 'alegre', look: k === 'viuva' ? 0.3 * ka : -0.3 * ka, ...SOLTO_O });
    coluna155(['viuva', 'orfao'], (VI[0] + OR[0]) / 2, 0.55, LUZ16, 1, [-0.45, 0.45]); pocaEm(POCA_VO[0], POCA_VO[1], 1, POCA_VO[2], POCA_VO[3]); _luz155.chegou = true; _luzMente = { ks: ['viuva', 'orfao'] };   // [rev 1] a mesma poça do 11
    _outroLado155 = { ks: ['viuva', 'orfao'] };
    _grupo = { nome: 'viúva e órfão', ks: ['viuva', 'orfao'], n: 2, cabecas: true };
  } else if (t < 40.22) {
    // ——— 17 · "daí ele muda pro assunto de dinheiro e solta:": o JOVEM com a BOLSA de moedas na mão (a de 133: ≥ 10% da altura, moedas ≥ 3% da largura) diante do POBRE ———
    _cena = '17 dinheiro'; _foco = ['jovem']; _alt = 0.45; _fora = true;
    rua();
    { const al = [J17[0] + 0.08, 1.0, J17[1]]; camF(al, 37.20, 40.22, 14, 12, 3.7, 3.6, 0.1); }
    const ko = ease(t, 38.6, 39.0) * (1 - ease(t, 39.7, 40.05));
    P_('jovem', ...J17, { e: 'serenoN', look: lerp(0.45, 0.2, ko), cabeca: 2, queixo: 0.22 * ko, ...SOLTO_O, segura: true });
    poeObj(BOLSA, BOLSA_GRIP, 'bolsa', COR_BOLSA, t, 'jovem', 1, 'pobre', -1, 1e9, L);
    _bolsaReg = { dono: 'jovem' }; _borda5.push(['a bolsa', [BOLSA.m]]);
  } else if (t < 42.37) {
    // ——— 18 · "'se emprestar pro pobre do meu povo,": o JOVEM EMPRESTA: a bolsa vai da mão dele à palma do POBRE e troca de dono em "pobre" (41,18); os dois sorriem ———
    _cena = '18 empresta'; _foco = ['jovem', 'pobre']; _alt = 0.40; _fora = true;
    rua();
    const al = [(J17[0] + PO[0]) / 2, 1.05, 0.5];
    camF(al, 40.22, 42.37, -6, -4, 5.1, 4.95, 0.3);
    poe('jovem', ...J17); poe('pobre', ...PO);
    const M = V3(al[0], (1000 - 548) * 0.002, 0.5);
    const E = entrega155('jovem', 1, 'pobre', -1, M, BOL155_T0, BOL155_TP);
    P_('jovem', ...J17, { e: t < 41.5 ? 'serenoN' : 'alegre', look: 0.45, cabeca: 2, ...SOLTO_O, ...E.a, segura: t < BOL155_TP });
    P_('pobre', ...PO, { e: t < 41.6 ? 'sad' : 'alegre', look: -0.45, cabeca: -2, queixo: 0.15 * (1 - ease(t, 41.3, 41.7)), ...SOLTO_O, ...E.b, segura: t >= BOL155_TP });
    const dono = poeObj(BOLSA, BOLSA_GRIP, 'bolsa', COR_BOLSA, t, 'jovem', 1, 'pobre', -1, BOL155_TP, L);
    if (t >= BOL155_T0 && t < BOL155_TP + 0.3) { const offB = BOLSA.m.position.clone().sub(ptAdereco(BOLSA, ...BOLSA_GRIP)); _dar = { nome: 'bolsa', obj: BOLSA.m, destino: naFrente(M, ['jovem', 'pobre']).add(offB), palavra: BOL155_TP, desde: BOL155_T0 + 0.05, dono, recebe: 'pobre', alt: altObj133(BOLSA) }; }
    _bolsaReg = { dono }; _borda5.push(['a bolsa', [BOLSA.m]]);
    _grupo = { nome: 'jovem e pobre', ks: ['jovem', 'pobre'], n: 2, cabecas: true };
  } else if (t < 45.38) {
    // ——— 19 · "não vira credor sem coração, não cobra juros'.": pelo outro lado; o JOVEM leva a mão ao PEITO em "coração" (43,44), baixa, e BALANÇA a cabeça em "não cobra"
    //      (o não de 139/148: as mãos quietas embaixo), sorrindo; o pobre com a bolsa, grato ———
    _cena = '19 juros'; _foco = ['jovem']; _alt = 0.45; _fora = true;
    rua();
    { const al = [J17[0] + 0.08, 1.0, J17[1]]; camF(al, 42.37, 45.38, -16, -18, 4.2, 4.1, 0.1); }
    const kq = ease(t, ...PEITO19) * (1 - ease(t, ...SOLTA19));
    P_('jovem', ...J17, { e: t < 45.12 ? 'alegre' : 'serenoN', look: 0.45, cabeca: 2, nega: negaC(t, ...NAO19, 14), ...gesto(PEITO155, kq) });
    if (t >= PEITO19[0] && t < SOLTA19[0]) _maoPeito = { k: 'jovem', desde: PEITO19[1] }; else if (t >= SOLTA19[0] && t < SOLTA19[1]) _maoPeito = { k: 'jovem', desde: 1e9 };   // (a mão vai ao peito e volta pelo caminho: a checagem ligada, o "dentro do peito" só na pose)
    _nao139 = { k: 'jovem', a: NAO19[0], b: NAO19[1] };
  } else if (t < 47.88) {
    // ——— 20 · "e se alguém pega o manto como garantia,": noutro ponto da rua, outro dia; o POBRE estende o MANTO dobrado (o pano de 069) e o JOVEM o PEGA em "manto" (46,48) ———
    _cena = '20 garantia'; _foco = ['jovem', 'pobre']; _alt = 0.40; _fora = true;
    rua();
    const JG = [AX - 2.5, 0.5], PG = [AX - 1.7, 0.5], al = [(JG[0] + PG[0]) / 2, 1.05, 0.5];
    camF(al, 45.38, 47.88, -2, 0, 5.0, 4.85, 0.3);
    poe('jovem', ...JG); poe('pobre', ...PG);
    const M = V3(al[0], (1000 - 548) * 0.002, 0.5);
    const E = entrega155('pobre', -1, 'jovem', 1, M, MAN_T0, MAN_TP);
    P_('pobre', ...PG, { e: 'sad', look: -0.45, cabeca: -2, ...SOLTO_O, ...E.a, segura: t < MAN_TP });
    P_('jovem', ...JG, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...E.b, segura: t >= MAN_TP });
    const dono = poeObj(MANTO_D, MANTO_GRIP, 'manto', COR_MANTO, t, 'pobre', -1, 'jovem', 1, MAN_TP, L);
    if (t >= MAN_T0 && t < MAN_TP + 0.3) { const offB = MANTO_D.m.position.clone().sub(ptAdereco(MANTO_D, ...MANTO_GRIP)); _dar = { nome: 'manto', obj: MANTO_D.m, destino: naFrente(M, ['pobre', 'jovem']).add(offB), palavra: MAN_TP, desde: MAN_T0 + 0.05, dono, recebe: 'jovem', alt: altObj133(MANTO_D) }; }
    _manto155 = { dono }; _borda5.push(['o manto', [MANTO_D.m]]);
    _grupo = { nome: 'jovem e pobre', ks: ['jovem', 'pobre'], n: 2, cabecas: true };
  } else if (t < 50.72) {
    // ——— 21 · "ele corta: 'devolve antes do sol se pôr,": a ESTRADA no PÔR DO SOL (o céu de 137 acima das cabeças, o horizonte no quadro); o JOVEM DEVOLVE o manto ao pobre
    //      em "devolve" (48,88) ———
    _cena = '21 devolve'; _foco = ['jovem', 'pobre']; _alt = 0.35; _fora = true;
    amb('porDoSol'); semNevoa(); hemi.intensity *= SOL_LUZ; key.intensity *= SOL_LUZ; skyMat.uniforms.top.value.lerp(skyMat.uniforms.hor.value, CEU_SOL);
    const al = alE(DV.jovem, DV.pobre, 1.1);
    camF(al, 47.88, 50.72, 6, 4, 6.6, 6.4, -0.1, 38);
    poe('jovem', ...DV.jovem); poe('pobre', ...DV.pobre);
    const M = V3(al[0], (1000 - 548) * 0.002, 0.55);
    const E = entrega155('jovem', 1, 'pobre', -1, M, DEV_T0, DEV_TP);
    P_('jovem', ...DV.jovem, { e: t < 49.4 ? 'serenoN' : 'alegre', look: 0.45, cabeca: 2, ...SOLTO_O, ...E.a, segura: t < DEV_TP });
    P_('pobre', ...DV.pobre, { e: t < 49.5 ? 'sad' : 'alegre', look: -0.45, cabeca: -2, ...SOLTO_O, ...E.b, segura: t >= DEV_TP });
    const dono = poeObj(MANTO_D, MANTO_GRIP, 'manto', COR_MANTO, t, 'jovem', 1, 'pobre', -1, DEV_TP, L);
    if (t >= DEV_T0 && t < DEV_TP + 0.3) { const offB = MANTO_D.m.position.clone().sub(ptAdereco(MANTO_D, ...MANTO_GRIP)); _dar = { nome: 'manto', obj: MANTO_D.m, destino: naFrente(M, ['jovem', 'pobre']).add(offB), palavra: DEV_TP, desde: DEV_T0 + 0.05, dono, recebe: 'pobre', alt: altObj133(MANTO_D) }; }
    _manto155 = { dono }; _borda5.push(['o manto', [MANTO_D.m]]); _devolve155 = { dono, tP: DEV_TP };
    _sol = { ks: ['pobre'] };
    _grupo = { nome: 'jovem e pobre', ks: ['jovem', 'pobre'], n: 2, cabecas: true };
  } else if (t < 54.22) {
    // ——— 22 · "porque é o que cobre o corpo; com que essa pessoa vai dormir?'": à NOITE, na casa; o POBRE no CATRE (o 2D aprovado de 084/110/120, visto do alto); em "cobre"
    //      (51,32) ele DEITA e o MANTO dele sobe até o peito; em "dormir" (53,72) os olhos fecham ———
    _cena = '22 dormir'; _foco = []; _alt = 0; _fora = false; _insert = true;
    amb('paulo'); hemi.intensity *= NOITE22; key.intensity *= NOITE22; PERG.visible = false;   // (sem o brilho da lamparina do nicho: o glow cortado pela parede, G2)
    { const al = [CAMA_P.x, 0.6, CAMA_P.z + 0.05]; camF(al, 50.72, 54.22, 0, 0, 4.5, 4.48, 1.0, 40); }
    const th = lerp(0, -1.47, ease(t, ...DEITA22)), cob = ease(t, ...COBRE22);
    catre({ th, cob, p: { e: t < DORME22 ? 'serenoN' : 'sleep', blink: false, look: 0, ...SOLTO_O } }, L);
    _catre155 = { th, cob, e: t < DORME22 ? 'serenoN' : 'sleep' };
    _obj = ['o catre', [CAMA2D.m]]; _objMin = 0.3;
  } else if (t < 55.38) {
    // ——— 23 · "e fecha nisso:": MOISÉS de perto na LUZ, sereno ———
    _cena = '23 fecha'; _foco = ['moises']; _alt = 0.30; _fora = true;
    amb('tarde'); semNevoa();
    { const al = [MO[0], 1.0, MO[1]]; camF(al, 54.22, 55.38, 4, 2, 5.4, 5.3, 1.6, 38); }
    P_('moises', ...MO, { e: 'serenoN', look: 0, ergue: 0.15, ...SOLTO_O });
    luzMoises(); _luzMente = { ks: ['moises'] };
  } else if (t < 57.38) {
    // ——— 24 · "'se clamar a mim, eu ouço,": o POBRE na rua junta as mãos e ergue o rosto (o clamor); a LUZ desce de fora do quadro atrás dele e o toca em "ouço" (56,80) ———
    _cena = '24 ouco'; _foco = ['pobre']; _alt = 0.30; _fora = true;
    rua();
    { const al = [PO[0], 1.2, PO[1]]; camF(al, 55.38, 57.38, -8, -6, 5.8, 5.6, 0.45, 38); }
    const kc = ease(t, ...CLAMA24);
    P_('pobre', ...PO, { e: t < 56.9 ? 'sad' : 'serenoN', look: 0, ergue: 0.3 * kc, ...SOLTO_O, ...gestoOra155(ORA155, kc), ...(kc > 0.15 ? { ora: true } : {}) });
    { const kd = ease(t, LUZ24, LUZ24 + 0.8), kp = ease(t, LUZ24 + 0.75, LUZ24 + 1.1); coluna155('pobre', PO[0], PO[1], 1, kd);
      POCA_H.position.set(PO[0], 0.045, PO[1] + 0.1); POCA_H.scale.set(1.15, 0.75, 1); POCA_H.visible = kp > 0.01; POCA_H.material.opacity = 0.9 * kp; if (kp > 0.99) _luz155.chegou = true; }
    if (t > LUZ24 + 1.2) _luzMente = { ks: ['pobre'] };
    _clama155 = { ks: ['pobre'], k: kc };
  } else {
    // ——— 25 · "porque eu sou misericordioso'.": a RUA aberta; o ESTRANGEIRO, a VIÚVA, o ÓRFÃO e o POBRE juntos, cada um com a LUZ atrás de si, sorrindo ———
    _cena = '25 misericordia'; _foco = ['estr', 'viuva', 'orfao', 'pobre']; _alt = 0.25; _fora = true;
    rua(); ESC.orfao = 0.72;
    { const al = [AX + 0.0, 0.95, 0.9]; camF(al, 57.38, DUR, 0, 0, 8.8, 8.7, 0.25); }
    const T25 = { estr: [AX - 1.15, 0.5], viuva: [AX - 0.3, 0.5], orfao: [AX + 0.3, 2.4], pobre: [AX + 1.15, 0.5] }, kl = ease(t, 57.5, 58.4);
    const ko = 1 - ease(t, 57.45, 58.05);
    for (const k of ['estr', 'viuva', 'orfao', 'pobre']) P_(k, ...T25[k], { e: t < 58.1 ? 'serenoN' : 'alegre', look: 0, ...SOLTO_O, ...(k === 'pobre' ? { ...gestoOra155(ORA155, ko), ...(ko > 0.15 ? { ora: true } : {}) } : {}) });
    coluna155(['estr', 'viuva', 'orfao', 'pobre'], AX, 0.55, kl, 1, [-0.84, 0, 0.84]); pocaEm(AX, 1.65, kl, 3.6, 2.6); /* [rev 1] a poça maior e à frente: chega aos pés dos QUATRO (o órfão um passo à frente), medida no pixel (PX) */ if (kl > 0.99) _luz155.chegou = true;
    if (t > 58.4) _luzMente = { ks: ['estr', 'viuva', 'orfao', 'pobre'] };
    _grupo = { nome: 'os quatro', ks: ['estr', 'viuva', 'orfao', 'pobre'], n: 4, cabecas: true };
  }
