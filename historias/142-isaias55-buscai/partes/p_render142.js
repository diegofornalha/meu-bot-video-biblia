  // efeitos presos a cartões são POSTOS no fim de cada plano, DEPOIS do P_ do quadro (W11 / regra 198)
  MESA_G.visible = false; REBANHO.forEach(a => a.G.visible = false); OVELHA_P.G.visible = false; CAJADO3.visible = false; PATAS.visible = false; MAO3.forEach(m => m.g.visible = false); _pernasP = null; _kpPega = 0;
  // [122/127/132] o estado do quadro (nada vem do quadro anterior: regra 198); as peças do salão de 122 nunca aparecem nesta história
  MANTO.m.visible = false; MANTO.m.material.opacity = 1; _mantoDe = null; _mantoMao = null; _mantoMesa = false; CHAVE_G.visible = false; _chaveDe = null; _chaveMesa = false; _faiscas = [];
  TRONO_G.visible = false; ESTACA.visible = false; ESTACA_W.visible = false; estaca(1); portaAbre(-1, 0); portaAbre(1, 0);
  _faiscaArgs = null; _feixe = null; _luzFala = false; _luzPara = null; _tira = null; _veste = null; _pegaChave = null; _portaG = null; _estacaK = null; _cabisbaixo = null; _confia = null; _ombroK = null; _peito122 = null;
  // [142] o estado próprio do quadro; as BANCAS da praça só nos planos em que ficam INTEIRAS (bancasDoPlano, no fim de cada plano da praça)
  _ergue142 = null; _volta142 = null; _alivio142 = null; _pera142 = null; _povoLonge142 = null; BANCAS.visible = false; POCA_H.visible = false;
  amb('rua');
  const luzVe = (a, b) => { if (t >= a && t < b) _luzFala = true; };   // a luz do Senhor À VISTA (a AUDIT L1 mede o ganho dela no pixel: ≥ 40, regra 42)
  const fT2 = (a, b) => fala(t, a, b, 'falaTriste', 'sad');
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');
  const fCf = (a, b) => fala(t, a, b, 'falaConfuso', 'confuso');
  // a luz do Senhor na PRAÇA e no CAMINHO (a presença no chão de 122: o feixe de fora do quadro até a poça), o = força, kp = a poça
  //   (o feixe com a largura LG = 1,1 do próprio feixeEm de 122 — a de 108 era 1,0 —, para caber no vão entre as cabeças sem ficar atrás de nenhuma: F1/L2)
  const LG142 = 1.0, luzEm = (P, o, kp) => { feixeEm(P, FEIXE_O * o, 1, null, LG142); POCA_H.position.set(P.x, 0.045, P.z + 0.1); POCA_H.scale.set(1.15, 0.75, 1); POCA_H.visible = kp > 0.01; POCA_H.material.opacity = 0.75 * kp * Math.min(1, o); };
  const luzP = (o = 1, kp = 1) => luzEm(LUZ_P, o, kp);
  // a poça se ALONGA até os pés do povo (12, e fica assim depois: regra 61)
  const pocaCresce = kc => { const C = LUZ_P.clone().lerp(V3(LUZ_P.x, 0, -3.0), kc); POCA_H.position.set(C.x, 0.045, C.z + 0.1); POCA_H.scale.set(1.15 + 1.45 * kc, 0.75 + 2.65 * kc, 1); POCA_H.material.opacity = 0.75 - 0.2 * kc; };
  const luzE = (o = 1, kp = 1) => luzEm(LUZ_E, o, kp);
  // o POVO na praça (grupo: quem ficaria fatiado na borda sai do plano INTEIRO, regras 26/105/165)
  // [revisão v143 r2] os FIGURANTES (FIG142) ficam PARADOS dentro de cada plano (menores que 25%: regra 193, PEQUENO REAGE): fig = { e, olha (+1 para o lado da luz,
  //   −1 para longe dela), ergue, cabeca }; d3, na frente e no meio (a luz atrás dele), olha para o lado de 'ladoD3'
  // [revisão v143 r3] a câmera do povo JUNTADO (09, 12, 15): [yaw0, D0, yaw1, D1, elevação, z do alvo, x do alvo a partir da luz] — a luz a ~19% da borda esquerda
  const CAM_B142 = [0, 60.1, 0, 59.6, 36, -2.3, 0.95];
  const ladoFig = (k, LL = POVO) => Math.sign(LUZ_P.x - LL[k][0]);
  const povo = (p = {}, base = {}, posFn = null, fig = { e: 'serenoN', olha: -1 }, LL = POVO) => { const pp = { ...p };
    for (const k in FIG142) pp[k] = { e: fig.e || 'serenoN', look: fig.look ?? 0.5 * (fig.olha ?? -1) * ladoFig(k, LL), cabeca: fig.cabeca ?? 4 * (fig.olha ?? -1) * ladoFig(k, LL), ergue: fig.ergue || 0 };
    for (const k of POVO_K) pp[k] = { ...OCUP142[k], ...(pp[k] || {}), ...(p[k] || {}) };   // [revisão v143 r3 · B2] o adereço de cada um (OCUP142) em todos os planos; p[k] por cima
    const vis = grupo(LL, { luz: L, base: { e: 'serenoN', look: 0.35, ...base }, p: pp, posFn });
    // [revisão v143 r3] quem fica INTEIRO FORA do quadro no plano todo (1º, meio e último quadro: regra 26) não é desenhado (as checagens de mão e cabeça na tela
    //   mediam pares fora da tela, no 03 e no 18)
    const fora = foraDoPlano(LL, posFn); for (const k of POVO_K) if (fora.has(k)) cards[k].m.visible = false;
    return vis; };
  const andaX = (x0, x1, ta, d, tt = t) => { const q = clamp((tt - ta) / d); return { x: lerp(x0, x1, q), q, passo: q > 0 && q < 1 }; };
  // o HOMEM no caminho (s = metros desde o começo do caminho, junto da luz)
  const homemS = (s, p) => { const [x, z] = noCaminho(s); P_('homem', x, z, p); return [x, z]; };
  const sAnda = (s0, s1, ta, d) => { const q = clamp((t - ta) / d); return { s: lerp(s0, s1, q), q, passo: q > 0 && q < 1 }; };
  // o POVO ocupado (01/02/05): cort1 (à esquerda da luz) e pv2 (à direita) olham para LONGE dela, cada um para o seu lado (a feira, as bancas)
  const OCUPADO = { cort1: { look: -0.5, cabeca: -3 }, pv2: { look: 0.5, cabeca: 3 } };
  if (t < CORTES142[2]) {
    // ——— 01 · "o senhor tá ali, bem perto, e o povo tá vivendo como se desse pra deixar pra depois, sabe?" [revisão v143 r2: o 01 e o 02 viraram UM plano — o
    //      POVO inteiro (seis, em três fileiras) só cabe nesta câmera, e dois planos seguidos com ela seriam jump cut]: a PRAÇA vista de LONGE e de CIMA (o alto do
    //      quadro é o chão, nunca o céu: a luz não vira sol); em "senhor" (0,08) a LUZ do Senhor acende em fade no vão do meio, entre cort1 e pv2 (a fileira de trás);
    //      o povo OCUPADO, cada um olhando para LONGE da luz (para o seu lado: a feira); a câmera chega perto devagar ———
    _cena = '01 perto'; _foco = ['cort1', 'pv2']; _alt = 0.25; _grupo = { nome: 'o povo', ks: POVO_K, n: N_POVO, cabecas: true };
    // [revisão v143 r3 · B2] o povo FAZ a feira (nada de foto de turma): cort1 pega um pão da cesta e olha para ele, pv2 negocia com alguém à direita (a palma para cima, falando),
    //   am2 conta as moedas na palma (a cabeça baixa), merc estende o pão para a direita (vendendo), cort2 ergue o fruto que comprou, vend
    //   olha a bolsinha de moedas; todos de costas para a luz (cada um olha para o seu lado, para LONGE dela). A câmera desce e chega mais perto
    { const C = [0, 60.1, 0, 59.5, 36, -2.3], A = camPovo(C[0], C[1], 4.92, [0, 0, C[5] + 2.5], C[4]), B = camPovo(C[2], C[3], 4.92, [0, 0, C[5] + 2.5], C[4]); camMove(t, 0, CORTES142[2], A.P, B.P, A.al, B.al, A.fov); }
    if (t >= 0.08) { luzP(ease(t, 0.08, 0.9), ease(t, 0.08, 0.9)); luzVe(0.9, 99); }
    const kpv = ease(t, 0.35, 0.85), kme = ease(t, 1.3, 1.8), kam = 0.5 - 0.5 * Math.cos(Math.max(0, t - 0.4) * 2.6), kc2 = ease(t, 2.2, 2.7);
    povo({
      cort1: { look: -0.45, cabeca: -3, queixo: 0.15 * kc2, ...angCaminho({ ...SOLTO_O }, { ...SOLTO_O, ...ikBaixo(1, 480, 588) }, kc2), paoMao: 'd' },
      pv2: { e: fala(t, 0.9, 4.5, 'falaN', 'serenoN'), look: 0.5, cabeca: 3, ...angCaminho(SOLTO_O, FALA_D, kpv), ...(kpv > 0.5 ? { concha: 'd' } : {}) },
      am2: { look: 0.35, cabeca: 2, queixo: 0.22 + 0.1 * kam },
      merc: { e: 'alegre', look: 0.5, cabeca: 3, ...angCaminho({ ...SOLTO_O }, { ...SOLTO_O, ...ikBaixo(1, 478, 577) }, kme), paoMao: 'd' },
      cort2: { look: -0.5, cabeca: -3, ...angCaminho({ ...SOLTO_O }, { ...SOLTO_O, ...ikBaixo(1, 482, 586) }, ease(t, 1.0, 1.5)), fruta: 'd' },
      vend: { look: -0.5, cabeca: -3, queixo: 0.12 * ease(t, 2.9, 3.4), bolsa: 'd' },
    }, {});
    _povoLonge142 = { ks: POVO_K, luz: LUZ_P };
    bancasDoPlano();
  } else if (t < CORTES142[3]) {
    // ——— 03 · "aí ele chega e manda:": câmera FIXA; ISAÍAS (o manto azul de 073/085/107) chega andando pela praça, vindo da direita, e PARA; em "manda" (5,99)
    //      estende a palma PARA CIMA para o povo, à esquerda (regras 58/75) ———
    _cena = '03 chega'; _foco = ['isaias']; _alt = 0.30; _dirKey = 'chega';
    const al = [ISP[0] + 0.3, 1.0, ISP[1]]; camAt(pos(al, -10, 6.4, 0.6), al, 38);
    const w = andaX(ISP[0] + 0.95, ISP[0], CORTES142[2] + 0.05, 1.05);
    P_('isaias', w.x, ISP[1], { e: t < 6.1 ? 'serenoN' : 'sad', look: -0.4, ...(w.passo ? passo(t, 6.5) : {}), ...angCaminho(SOLTO_O, FALA_E, ease(t, 5.85, 6.3)), ...(ease(t, 5.85, 6.3) > 0.5 ? { concha: 'e' } : {}) });
    _partida = { isaias: proj(w.x, 1.0, ISP[1])[0] };
    povo({ cort1: { look: 0.4 }, pv2: { look: 0.5 } }, {});
  } else if (t < CORTES142[4]) {
    // ——— 04 · "me busca agora, enquanto dá pra me achar;": Isaías de perto (≥ 40%), a palma PARA CIMA estendida para o povo (à esquerda), a fala PREOCUPADA de olhos
    //      abertos (a boca triste, nunca o sorriso) ———
    _cena = '04 busca'; _foco = ['isaias']; _alt = 0.40; _prot = 'isaias';
    closeA(ISP, CORTES142[3], CORTES142[4], -4, -7, 3.7, 3.45, 1.3, 36, 0.05);
    P_('isaias', ...ISP, { e: fT2(6.66, 8.79), look: -0.45, ...FALA_E }); _falam.push('isaias');
  } else if (t < CORTES142[5]) {
    // ——— 05 · "me chama enquanto eu tô perto": [revisão v143 r3 · B1] a PRAÇA do alto (a lente do 01, deslocada para a esquerda): a LUZ do Senhor NO QUADRO (o eixo a
    //      ≥ 15% da borda, regra 41), o povo da esquerda ocupado ao lado dela, e o HOMEM, à esquerda deles, vem andando para a frente (para LONGE da luz, de costas para
    //      ela); em "chama" (9,19) ele PARA e, em "enquanto" (9,45), VIRA a cabeça e as pupilas para a luz (à direita, no alto do quadro) e ERGUE o rosto para ela
    //      (as pupilas no centro: regra 71). Só ele a vê: o povo continua olhando para o outro lado ———
    _cena = '05 chama'; _foco = ['homem']; _alt = 0.25;
    { const C = [0, 42, 36, -0.58, -3.25], A = camPovo(C[0], C[1], 4.92, [C[3], 0, C[4] + 2.5], C[2]); camAt(A.P, A.al, A.fov); luzVe(CORTES142[4] + 0.1, 99); }
    const w = andaX(HP[1] - 0.55, HP[1], CORTES142[4], 0.6), kv = ease(t, 9.45, 9.95), ku = ease(t, 9.8, 10.3);
    P_('homem', HP[0], w.x, { e: t < 9.5 ? 'serenoN' : 'perplexo', look: lerp(-0.45, 0.6, kv), cabeca: 5 * kv, ergue: 0.25 * ku, ...(w.passo ? passo(t, 6.4) : {}) });
    povo({ ...OCUPADO }, {}, null, undefined, POVO_B);   // [revisão v143 r3 · B1] o povo já se juntou do lado de Isaías (à direita, fora do quadro)
    if (t >= 10.3) _ergue142 = { k: 'homem', luz: LUZ_P };
    _olhar = { k: 'homem', lado: 1, a: 9.45, b: 9.95 };   // (regra 131) VIRA para a luz dentro do plano
    bancasDoPlano();
  } else if (t < CORTES142[6]) {
    // ——— 06 · "e do nada vem o puxão:": o homem de perto (≥ 40%), o rosto erguido para a luz (à direita, fora do quadro: o olhar casado com o 05); em "puxão" (11,77)
    //      ele abre os olhos (choque contido: as pupilas no centro) ———
    _cena = '06 puxao'; _foco = ['homem']; _alt = 0.40;
    closeA(HP, CORTES142[5], CORTES142[6], 20, 24, 3.6, 3.4, 1.3, 36, 0.05);
    P_('homem', ...HP, { e: t < 11.7 ? 'perplexo' : 'surprised', look: 0.6, cabeca: 5, ergue: 0.25 });
    _ergue142 = { k: 'homem', luz: LUZ_P };
  } else if (t < CORTES142[7]) {
    // ——— 07 · "larga esse caminho torto,": o CAMINHO fora da cidade, que serpenteia e se afasta para o fundo à direita; câmera FIXA; o homem anda por ele para a DIREITA,
    //      se afastando (de costas para a luz, que fica atrás dele, fora do quadro, à esquerda) ———
    _cena = '07 torto'; _foco = ['homem']; _alt = 0.25; _dirKey = 'afasta';
    const al = [CWX + 0.05, -0.1, -2.0]; camAt(pos(al, -25, 8.6, 4.2), al, 40);   // [revisão v143 r1] câmera ALTA, olhando o caminho que SERPENTEIA para o fundo (as curvas à vista)
    const w = sAnda(4.95, 6.0, CORTES142[6], 1.4), [x, z] = homemS(w.s, { e: t < 12.75 ? 'surprised' : 'abatido', look: 0.4, queixo: 0.1, ...(w.passo ? passo(t, 6.2) : {}) });
    _partida = { homem: proj(x, 1.0, z)[0] };
  } else if (t < CORTES142[8]) {
    // ——— 08 · "para com esses pensamentos ruins e volta pra mim": câmera FIXA, de outro ângulo; em "para" (13,92) o homem PARA no caminho, olha para trás (para a
    //      luz, à esquerda: a cabeça e as pupilas, regra 131) e, em "volta" (15,28), DÁ MEIA-VOLTA e anda para a ESQUERDA, em direção à luz ———
    _cena = '08 volta'; _foco = ['homem']; _alt = 0.30; _dirKey = 'volta';
    const P1 = noCaminho(5.6), al = [P1[0] - 0.1, 1.0, P1[1]]; camAt(pos(al, -18, 6.4, 0.5), al, 38);
    const kv = ease(t, 14.0, 14.5), w = sAnda(6.0, 5.0, 15.2, 1.0);
    const s = w.s;
    const [x, z] = homemS(s, { e: t < 14.6 ? 'abatido' : 'perplexo', look: lerp(0.4, -0.6, kv), cabeca: -5 * kv, queixo: 0.1 * (1 - kv), ...(w.passo ? passo(t, 6.4) : {}) });
    _partida = { homem: proj(x, 1.0, z)[0] };
    if (t >= 15.3) _volta142 = { k: 'homem', luz: LUZ_E, desde: 15.3 };
  } else if (t < CORTES142[9]) {
    // ——— 09 · "e o povo fica tipo": a praça; o POVO (os seis do 01, com os mesmos adereços) já JUNTO do lado de Isaías (POVO_B: as duas colunas à direita da luz, que
    //      fica a ~19% da borda esquerda; o 01 tinha a luz no MEIO: o quadro não se repete) para o que fazia e se vira para Isaías (à direita), perplexo ———
    _cena = '09 povo fica'; _foco = ['cort1', 'pv2']; _alt = 0.25; _grupo = { nome: 'o povo', ks: POVO_K, n: N_POVO, cabecas: true };
    { const C = CAM_B142, A = camPovo(C[0], C[1], 4.92, [C[6], 0, C[5] + 2.5], C[4]), B = camPovo(C[2], C[3], 4.92, [C[6], 0, C[5] + 2.5], C[4]); camMove(t, CORTES142[8], CORTES142[9], A.P, B.P, A.al, B.al, A.fov); }   // [revisão v143 r2] o povo inteiro
    const kv = ease(t, 16.4, 16.9);
    povo({}, { e: t < 16.6 ? 'serenoN' : 'perplexo', look: lerp(0.0, 0.55, kv), cabeca: 4 * kv }, null, { e: 'perplexo', look: 0.5, cabeca: 4 }, POVO_B);   // (os figurantes já perplexos, olhando para Isaías, à direita)
    _pera142 = { ks: PK, desde: 16.9, ate: 99 };
  } else if (t < CORTES142[10]) {
    // ——— 10 · "pera… mesmo depois de tudo?": pv2 de perto (≥ 40%), pela direita; ele abre as duas palmas para cima (o "como assim?" aprovado de 122/127/132) e pergunta,
    //      PERPLEXO (a fala confusa, sobrancelhas erguidas, nada de sorriso) ———
    _cena = '10 pera'; _foco = ['pv2']; _alt = 0.40;
    closeA(POVO_B.pv2, CORTES142[9], CORTES142[10], -20, -24, 3.5, 3.3, 1.25, 36, 0.05);
    const kp = ease(t, 17.65, 18.15);
    P_('pv2', ...POVO_B.pv2, { e: 'perplexo', look: 0.45, cabeca: 3, ...angCaminho(SOLTO_O, SERIO, kp), ...(kp > 0.5 ? { concha: true } : {}) });
    grupo({ cort1: POVO_B.cort1 }, { luz: L, base: { e: 'perplexo', look: 0.5, cabeca: 4 }, p: { cort1: { ...OCUP142.cort1 } } });   // o outro (pv2 já desenhado acima)
    _pera142 = { ks: PK, desde: CORTES142[9], ate: 99 };
  } else if (t < CORTES142[11]) {
    // ——— 11 · "ele: 'volta, porque eu tenho compaixão…": Isaías de perto, do outro lado; a palma PARA CIMA para o povo (à esquerda), a fala serena de olhos abertos ———
    _cena = '11 compaixao'; _foco = ['isaias']; _alt = 0.40;
    closeA(ISP, CORTES142[10], CORTES142[11], -6, -9, 3.3, 3.15, 1.3, 36, 0.05);
    const kp = ease(t, 20.0, 20.5);
    P_('isaias', ...ISP, { e: t < 20.56 ? 'serenoN' : fN(20.56, 22.41), look: -0.45, ...angCaminho(SOLTO_O, FALA_E, kp), ...(kp > 0.5 ? { concha: 'e' } : {}) }); _falam.push('isaias');
  } else if (t < CORTES142[12]) {
    // ——— 12 · "eu perdoo, e não é pouco, é generoso": a praça; a LUZ do Senhor CRESCE devagar (o feixe mais forte e a POÇA que se alarga no chão até os pés do povo:
    //      regra 61) e o povo se VIRA para ela (à esquerda) e ergue o rosto, ALIVIADO (olhos abertos, a boca serena) ———
    _cena = '12 perdoo'; _foco = ['cort1', 'pv2']; _alt = 0.25; _grupo = { nome: 'o povo', ks: POVO_K, n: N_POVO, cabecas: true };
    { const C = CAM_B142, A = camPovo(C[0], C[1], 4.92, [C[6], 0, C[5] + 2.5], C[4]), B = camPovo(C[2], C[3], 4.92, [C[6], 0, C[5] + 2.5], C[4]); camMove(t, CORTES142[11], CORTES142[12], A.P, B.P, A.al, B.al, A.fov); }
    const kv = ease(t, 22.75, 23.3), ku = ease(t, 23.4, 24.0), kc = ease(t, 22.8, 24.6);
    const vira = s => ({ look: lerp(0.55, 0.6 * s, kv), cabeca: lerp(4, 4 * s, kv), ergue: 0.22 * ku });   // s = o lado da luz para cada um (cort1 à esquerda dela, os outros à direita)
    povo({ cort1: vira(ladoFig('cort1', POVO_B)), pv2: vira(ladoFig('pv2', POVO_B)) }, { e: t < 22.9 ? 'perplexo' : 'serenoN' }, null, { e: 'serenoN', olha: 1, ergue: 0.2 }, POVO_B);
    luzP(1 + 0.3 * kc, 1); luzVe(CORTES142[11], 99);
    pocaCresce(kc);   // a poça se ALONGA até os pés do povo (regra 61)
    if (t >= 24.0) _alivio142 = { ks: POVO_K, luz: LUZ_P };
    bancasDoPlano();
  } else if (t < CORTES142[13]) {
    // ——— 13 · "só que ele já corta a expectativa:": Isaías de meio corpo, mais aberto; a palma desce e ele fica SÉRIO e sereno (a boca fechada) ———
    _cena = '13 corta'; _foco = ['isaias']; _alt = 0.30;
    const al = [ISP[0], 1.1, ISP[1]]; camMove(t, CORTES142[12], CORTES142[13], pos(al, -20, 5.6, 0.25), pos(al, -23, 5.3, 0.25), al, al, 38);
    const kd = ease(t, 25.45, 25.95);
    P_('isaias', ...ISP, { e: 'serenoN', look: lerp(-0.45, -0.2, kd), ...angCaminho(FALA_E, SOLTO_O, kd), ...(kd < 0.5 ? { concha: 'e' } : {}) });
  } else if (t < CORTES142[14]) {
    // ——— 14 · "meu jeito de pensar não é o de vocês,": Isaías de perto, SERENO, a palma ABERTA para cima estendida para o povo ———
    _cena = '14 pensar'; _foco = ['isaias']; _alt = 0.40;
    closeA(ISP, CORTES142[13], CORTES142[14], -17, -14, 3.2, 3.05, 1.3, 36, 0.05);
    const kp = ease(t, 27.25, 27.75);
    P_('isaias', ...ISP, { e: t < 27.33 ? 'serenoN' : fN(27.33, 29.27), look: lerp(-0.2, -0.45, kp), ...angCaminho(SOLTO_O, FALA_E, kp), ...(kp > 0.5 ? { concha: 'e' } : {}) }); _falam.push('isaias');
  } else if (t < CORTES142[15]) {
    // ——— 15 · "e meu caminho não é o de vocês": o contraplano aberto: Isaías (à direita) fala ao POVO (à esquerda), que escuta olhando para ele ———
    // (o contraplano: o POVO escuta, olhando para Isaías, que fala fora do quadro à direita)
    _cena = '15 caminho'; _foco = ['cort1', 'pv2']; _alt = 0.25; _grupo = { nome: 'vocês', ks: POVO_K, n: N_POVO, cabecas: true };
    { const C = CAM_B142, A = camPovo(C[0], C[1], 4.92, [C[6], 0, C[5] + 2.5], C[4]), B = camPovo(C[2], C[3], 4.92, [C[6], 0, C[5] + 2.5], C[4]); camMove(t, CORTES142[14], CORTES142[15], A.P, B.P, A.al, B.al, A.fov); }
    povo({}, { e: 'perplexo', look: 0.55, cabeca: 4 }, null, { e: 'perplexo', look: 0.5, cabeca: 4 }, POVO_B);
    bancasDoPlano();
  } else if (t < CORTES142[16]) {
    // ——— 16 · "tipo assim, não tenta encaixar ele na lógica de sempre.": Isaías de perto, pelo outro lado; em "não tenta" (32,19) balança a cabeça devagar (não), sereno,
    //      a palma ainda aberta ———
    _cena = '16 logica'; _foco = ['isaias']; _alt = 0.40;
    closeA(ISP, CORTES142[15], CORTES142[16], -20, -17, 3.05, 2.9, 1.3, 36, 0.05);
    P_('isaias', ...ISP, { e: fN(31.48, 34.40), look: -0.35, nega: 5 * Math.sin((t - 32.25) * 9) * pulso(t, 32.25, 0.9), ...FALA_E }); _falam.push('isaias');
  } else if (t < CORTES142[17]) {
    // ——— 17 · "e ele fecha com uma comparação bem direta:": Isaías de meio corpo; a palma desce e ele ERGUE o rosto para o céu (pupilas no centro: regra 71) ———
    _cena = '17 comparacao'; _foco = ['isaias']; _alt = 0.30;
    const al = [ISP[0], 1.1, ISP[1]]; camMove(t, CORTES142[16], CORTES142[17], pos(al, -10, 5.6, 0.2), pos(al, -8, 5.3, 0.2), al, al, 38);
    const kd = ease(t, 35.0, 35.5), ku = ease(t, 36.3, 36.9);
    P_('isaias', ...ISP, { e: 'serenoN', look: lerp(-0.35, 0, kd), ergue: 0.3 * ku, ...angCaminho(FALA_E, SOLTO_O, kd), ...(kd < 0.5 ? { concha: 'e' } : {}) });
  } else if (t < CORTES142[18]) {
    // ——— 18 · "como o céu é mais alto que a terra,": câmera BAIXA olhando para CIMA: o céu amplo em cima e, embaixo, Isaías e o povo (≥ 25% da altura); a câmera
    //      sobe o olhar devagar para o céu em "céu" e "alto" ———
    _cena = '18 ceu'; _foco = ['isaias']; _alt = 0.25;
    const al = [ISP[0] - 0.2, 1.2, ISP[1]]; camMove(t, CORTES142[17], CORTES142[18], pos(al, -25, 5.0, -0.85), pos(al, -25, 5.0, -0.85), [al[0], 1.45, al[2]], [al[0], 1.95, al[2]], 44);
    P_('isaias', ...ISP, { e: 'serenoN', look: 0, ergue: 0.3 });
    povo({}, { e: 'serenoN', look: 0.4, ergue: 0.2 });   // (no 18 o povo fica fora do quadro, à esquerda: foraDoPlano não o desenha)
  } else if (t < CORTES142[19]) {
    // ——— 19 · "meus caminhos e meus pensamentos são mais altos que os de vocês": Isaías de perto, sereno, a palma ABERTA de novo para o povo ———
    _cena = '19 altos'; _foco = ['isaias']; _alt = 0.40;
    closeA(ISP, CORTES142[18], CORTES142[19], -13, -17, 3.4, 3.2, 1.3, 36, 0.05);
    const kp = ease(t, 39.75, 40.25);
    P_('isaias', ...ISP, { e: fN(39.62, 42.75), look: lerp(0, -0.4, kp), ergue: 0.3 * (1 - kp), ...angCaminho(SOLTO_O, FALA_E, kp), ...(kp > 0.5 ? { concha: 'e' } : {}) }); _falam.push('isaias');
  } else if (t < CORTES142[20]) {
    // ——— 20 · "no fim, fica aquele silêncio de entender que ainda dá tempo de voltar,": o CAMINHO; o homem anda de VOLTA para a esquerda, para a luz (fora do quadro,
    //      à esquerda); a câmera acompanha DEVAGAR (bem mais devagar que o passo: ele cruza a tela) ———
    _cena = '20 voltar'; _foco = ['homem']; _alt = 0.30; _dirKey = 'volta';
    const w = sAnda(5.6, 3.3, 43.3, 2.9), Pc = noCaminho(5.1 + (w.s - 5.6) * 0.5), alc = [Pc[0], 1.0, Pc[1]];   // [142 · audit V2] a câmera anda METADE do que ele anda, no mesmo instante
    camAt(pos(alc, 10, 7.0, 1.4), alc, 38);
    const [x, z] = homemS(w.s, { e: 'serenoN', look: -0.5, ...(w.passo ? passo(t, 6.2) : {}) });
    _volta142 = { k: 'homem', luz: LUZ_E, desde: CORTES142[19] };
  } else {
    // ——— 21 · "só que não do nosso jeito.": o fim; câmera FIXA: o homem chega à LUZ do Senhor na beira do caminho torto (que serpenteia atrás, para o fundo), para e
    //      ergue o rosto para ela; a poça da luz se abre até os pés dele (regra 61) ———
    _cena = '21 fim'; _foco = ['homem']; _alt = 0.25; _dirKey = 'chega';
    const Pf = noCaminho(S_LUZ), al = [Pf[0] - 0.15, 1.0, Pf[1]]; camAt(pos(al, 0, 6.4, 2.4), al, 38);
    const w = sAnda(3.1, S_LUZ, CORTES142[20] + 0.05, 1.1), ku = ease(t, 48.5, 49.0), kc = ease(t, 48.4, 49.3);
    const [x, z] = homemS(w.s, { e: 'serenoN', look: lerp(-0.5, -0.6, ku), cabeca: -4 * ku, ergue: 0.22 * ku, ...(w.passo ? passo(t, 6.2) : {}) });
    luzE(1, 1); luzVe(CORTES142[20], 99);
    { const C = LUZ_E.clone().lerp(V3(Pf[0], 0, Pf[1]), 0.5 * kc); POCA_H.position.set(C.x, 0.045, C.z + 0.1); POCA_H.scale.set(1.15 + 1.4 * kc, 0.75 + 0.2 * kc, 1); }
    if (t >= 49.0) _ergue142 = { k: 'homem', luz: LUZ_E };
  }
  // [142 · regra 61] a presença do Senhor fica NO MESMO LUGAR da praça em todos os planos da praça (à vista onde o quadro a alcança)
  //   (decidido por PLANO, regra 26: o eixo da luz projetado no 1º, no meio e no último quadro; fora do quadro nos três = não se desenha, nenhuma fatia na borda)
  //   [revisão v143 r1 · regras 14/61] a POÇA é do lugar: em todo plano da praça ela existe (fora do quadro ou não); depois do 12 ela fica CRESCIDA até os pés do povo
  if (!_feixe && !/^(01|07|08|20|21)/.test(_cena)) { const kc = _cena >= '13' ? 1 : 0;
    if (luzNoPlano(LUZ_P)) luzP(1 + 0.3 * kc, 1); else { POCA_H.position.set(LUZ_P.x, 0.045, LUZ_P.z + 0.1); POCA_H.scale.set(1.15, 0.75, 1); POCA_H.visible = true; POCA_H.material.opacity = 0.75; }   // (a coluna fora do quadro: só a poça)
    if (kc) pocaCresce(1); }
