  // efeitos presos a cartões são POSTOS no fim de cada plano, DEPOIS do P_ do quadro (W11 / regra 198)
  MESA_G.visible = false; REBANHO.forEach(a => a.G.visible = false); OVELHA_P.G.visible = false; CAJADO3.visible = false; PATAS.visible = false; MAO3.forEach(m => m.g.visible = false); _pernasP = null; _kpPega = 0;
  // [122/127/132/142] o estado do quadro (nada vem do quadro anterior: regra 198); as peças do salão de 122 nunca aparecem nesta história
  MANTO.m.visible = false; MANTO.m.material.opacity = 1; _mantoDe = null; _mantoMao = null; _mantoMesa = false; CHAVE_G.visible = false; _chaveDe = null; _chaveMesa = false; _faiscas = [];
  TRONO_G.visible = false; ESTACA.visible = false; ESTACA_W.visible = false; estaca(1); portaAbre(-1, 0); portaAbre(1, 0);
  _faiscaArgs = null; _feixe = null; _luzFala = false; _luzPara = null; _tira = null; _veste = null; _pegaChave = null; _portaG = null; _estacaK = null; _cabisbaixo = null; _confia = null; _ombroK = null; _peito122 = null;
  // [146] o estado próprio do quadro; as BANCAS da praça só nos planos em que ficam INTEIRAS (bancasDoPlano)
  _ergue146 = null; _volta146 = null; _alivio146 = null; _pera146 = null; _dedo146 = null; _longe146 = null; _novo146 = null; BANCAS.visible = false; POCA_H.visible = false; POCA_A.visible = false; POCA_C.visible = false; POCA_A.rotation.set(-Math.PI / 2, 0, 0); POCA_C.rotation.set(-Math.PI / 2, 0, 0);
  amb('rua');
  const C6 = CORTES146;
  const luzVe = (a, b) => { if (t >= a && t < b) _luzFala = true; };   // a luz do Senhor À VISTA (a AUDIT L1 mede o ganho dela no pixel: ≥ 40, regra 42)
  const fT2 = (a, b) => fala(t, a, b, 'falaTriste', 'sad');
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');
  // a luz do Senhor (o feixe de fora do quadro até a poça), o = força, kp = a poça
  let luzFeita = false;
  // [v147 · revisão 1 · regra 103] o feixe desce até o CHÃO: o ponto de apoio dele fica 0,5 m mais baixo (FEIXE_DY146), e a ponta visível encosta na poça (a AUDIT CB1 mede)
  const LG146 = 1.1, luzEm = (P, o, kp) => { luzFeita = true; if (luzNoPlano(P)) feixeEm(V3(P.x, P.y - FEIXE_DY146, P.z), FEIXE_O * o, 1, null, LG146); POCA_H.position.set(P.x, 0.045, P.z + 0.1); POCA_H.scale.set(1.15, 0.75, 1); POCA_H.visible = kp > 0.01; POCA_H.material.opacity = 0.75 * kp * Math.min(1, o); };
  // [146 · regra 61] a luz da praça cresce no 20 ("convertam") e a poça se ALONGA até os pés do povo: daí em diante fica assim em todos os planos da praça.
  //   [v147 · revisão 1 · regra 103] a poça da BASE (POCA_H) nunca sai do pé da coluna; o que cresce é um RIO de luz (POCA_C, alongado de LUZ_P até o povo, a ponta
  //   avança com kc) e, quando ele chega, a poça NOS PÉS do povo (POCA_A). Tudo função de kc (regra 198)
  const pocaCresce = kc => { if (kc <= 0.001) return; pocaRio146(POCA_C, POCA_A, kc); };
  const luzP = (kc = 0) => { luzEm(LUZ_P, 1 + 0.3 * kc, 1); if (kc > 0) pocaCresce(kc); };
  const luzE = (o = 1, kp = 1) => luzEm(LUZ_E, o, kp);
  // o POVO na praça (grupo: quem ficaria fatiado na borda sai do plano INTEIRO, regras 26/105/165)
  const povo = (p = {}, base = {}) => grupo(POVO, { luz: L, base: { e: 'serenoN', look: 0.4, ...base }, p });
  const EZ = p => P_('ezequiel', ...EZP, p);
  // o JUSTO (homem) e o ÍMPIO no caminho (s = metros desde a bifurcação; s < 0 = no caminho reto, para a luz)
  const noS = (k, s, p) => { const [x, z] = noCaminho(s); P_(k, x, z, p); return [x, z]; };
  const sAnda = (s0, s1, ta, d) => { const q = clamp((t - ta) / d); return { s: lerp(s0, s1, q), q, passo: q > 0 && q < 1 }; };
  const S_JUSTO = 19.0;                                 // onde o justo está, LONGE no caminho torto, sozinho, nos planos do caminho depois do 08 (seguiu por ele)
  const IMP_A = noCaminho(7.4), IMP_B = noCaminho(-3.0);   // o ímpio: onde ele PARA no torto (11) e onde ele chega no caminho reto (13), cortando pelo capim
  const justoLonge = () => { noS('homem', S_JUSTO, { e: 'sad', look: 0.5, queixo: 0.25 }); _longe146 = { k: 'homem', luz: LUZ_E }; };
  const praca = !/^(07|08|11|12|13|23|24)/.test(_cena);
  if (t < C6[1]) {
    // ——— 01 · "deus tá ali falando direto com a casa de israel,": a PRAÇA (a muralha ao fundo); em "deus" (0,02) a LUZ do Senhor acende INTEIRA, em fade, no chão da praça,
    //      atrás, à direita do povo; a casa de Israel (cort2, cort1, pv2) de frente, ouvindo. Câmera ALTA (o alto do quadro é a muralha, nunca o céu) ———
    _cena = '01 deus'; _foco = [...PK, 'ezequiel']; _alt = 0.17;   // plano GERAL de abertura (corta em 1,69, antes de "a casa de israel", que já cai no 02 com o grupo a ≥25%) (só situa, regra 7): a luz, a casa de Israel e o profeta
    const al = [B146 + 0.79, 1.0, -0.4]; camMove(t, 0, C6[1], pos(al, 4.5, 12.8, 4.3), pos(al, 4.5, 12.75, 4.25), al, al, 38);
    // [v147 · revisão 1 · regra 103] a POÇA acende primeiro (0,02–0,2 s, em "deus") e a coluna desce nela a partir de 0,12 s: nunca um quadro de coluna sem a poça
    if (t >= 0.02) { const kp = ease(t, 0.02, 0.2); luzEm(LUZ_P, t >= 0.12 ? ease(t, 0.12, 0.8) : 0, kp); POCA_H.visible = kp > 0.01; POCA_H.material.opacity = 0.75 * kp; luzVe(0.8, 99); } else luzFeita = true;   // (antes de "deus": nenhuma luz, nem a poça)
    povo({}, { look: 0.45, cabeca: 3 });
    EZ({ e: 'serenoN', look: -0.4, cabeca: -3 });
  } else if (t < C6[2]) {
    // ——— 02 · "e o povo tá na maior, apontando o dedo e dizendo que o jeito dele 'não é justo'.": o POVO de perto, à vontade; em "apontando" (4,08) pv2 (o da ponta direita:
    //      nenhum vizinho na linha do dedo) APONTA o dedo para Ezequiel e a luz (à direita, fora do quadro) com o braço DOBRADO, sem raiva (perplexo); depois baixa o dedo
    //      e reclama "não é justo" (a fala triste). cort2 e cort1 olham para lá, perplexos ———
    _cena = '02 aponta'; _foco = [...PK]; _alt = 0.25; _grupo = { nome: 'o povo', ks: PK, n: 3 };
    const al = [B146 + 0.0, 1.0, -0.3]; camMove(t, C6[1], C6[2], pos(al, 24, 9.0, 2.6), pos(al, 23, 8.9, 2.5), al, al, 38);
    const kd = ease(t, 4.05, 4.5), kp = ease(t, 5.6, 6.1);
    const bracoPv2 = kp > 0 ? { ...angCaminho(DEDO_D, SOLTO_O, kp) } :   // (baixa o dedo; sem abrir as palmas aqui: a mão esquerda encostaria em cort1, V9)
      { ...angCaminho(SOLTO_O, DEDO_D, kd), ...(kd > 0.5 ? { dedo: true } : {}) };
    povo({ pv2: { e: t < 4.3 ? 'serenoN' : t < 6.14 ? 'perplexo' : fT2(6.14, 6.73), look: 0.5, cabeca: 3, ...bracoPv2 } }, { e: t < 4.3 ? 'serenoN' : 'perplexo', look: 0.5, cabeca: 3 });
    if (t >= 6.14) _falam.push('pv2');
    if (t >= 4.5 && t < 5.6) _dedo146 = { ks: ['pv2'], alvo: 1 };
    luzP();
  } else if (t < C6[3]) {
    // ——— 03 · "aí ele vira, bem calmo, e manda:": EZEQUIEL de meio corpo (o profeta que leva a palavra; a luz atrás dele fica fora do quadro, à esquerda); ele estava
    //      com o rosto erguido para a luz e em "vira" (7,50) VIRA para o povo (à esquerda, a cabeça e as pupilas), sereno; em "manda" (8,98) a palma PARA CIMA para o povo ———
    _cena = '03 vira'; _foco = ['ezequiel']; _alt = 0.30;
    const al = [EZP[0], 1.1, EZP[1]]; camMove(t, C6[2], C6[3], pos(al, -48, 5.8, 0.3), pos(al, -46, 5.5, 0.3), al, al, 38);
    const kv = ease(t, 7.45, 7.95), kp = ease(t, 8.85, 9.35);
    EZ({ e: 'serenoN', look: lerp(0.1, -0.5, kv), cabeca: -4 * kv, ergue: 0.2 * (1 - kv), ...angCaminho(SOLTO_O, FALA_E, kp), ...(kp > 0.5 ? { concha: 'e' } : {}) });
    _olhar = { k: 'ezequiel', lado: -1, a: 7.45, b: 7.95 };
  } else if (t < C6[4]) {
    // ——— 04 · "pera… é o meu caminho que tá errado?": Ezequiel de perto (≥ 40%), CALMO, a palma aberta para o povo (à esquerda), a fala serena de olhos abertos ———
    _cena = '04 pera'; _foco = ['ezequiel']; _alt = 0.40; _prot = 'ezequiel';
    closeA(EZP, C6[3], C6[4], -28, -31, 3.6, 3.4, 1.3, 36, 0.05);
    EZ({ e: fN(9.86, 11.95), look: -0.5, cabeca: -4, ...FALA_E }); _falam.push('ezequiel');
  } else if (t < C6[5]) {
    // ——— 05 · "ou são vocês que tão andando torto?": o contraplano: o POVO (vocês) ouve, PERPLEXO; os braços descem; a luz atrás deles, no meio ———
    _cena = '05 voces'; _foco = [...PK]; _alt = 0.25; _grupo = { nome: 'vocês', ks: PK, n: 3 };
    const al = [B146 - 0.1, 1.0, -0.3]; camMove(t, C6[4], C6[5], pos(al, 20, 9.2, 2.4), pos(al, 21, 8.9, 2.3), al, al, 38);
    povo({}, { e: 'perplexo', look: 0.5, cabeca: 3 });
    _pera146 = { ks: PK, desde: C6[4], ate: C6[5] };
    luzP();
  } else if (t < C6[6]) {
    // ——— 06 · "e ele solta o ponto que pega:": Ezequiel de meio corpo, por outro ângulo; a palma ainda aberta para o povo, sereno ———
    _cena = '06 ponto'; _foco = ['ezequiel']; _alt = 0.30;
    const al = [EZP[0], 1.1, EZP[1]]; camMove(t, C6[5], C6[6], pos(al, -56, 5.2, 0.6), pos(al, -54, 4.9, 0.6), al, al, 38);
    EZ({ e: 'serenoN', look: -0.5, cabeca: -4, ...FALA_E });
  } else if (t < C6[7]) {
    // ——— 07 · "se o justo": o CAMINHO aberto (plano geral: só SITUA e corta antes do verbo, regra 7): à esquerda a LUZ do Senhor na ponta do caminho RETO; da bifurcação
    //      sai o caminho TORTO, em zigue-zague para o fundo à direita. O JUSTO está no caminho reto, de frente para a luz, sereno ———
    _cena = '07 justo'; _foco = ['homem']; _alt = 0.08;
    const al = [CWX + 0.0, 1.0, -6.0]; camAt(pos(al, 0, 15.0, 5.0), al, 40);
    noS('homem', -1.5, { e: 'serenoN', look: -0.5, cabeca: -3 });
    luzE(); luzVe(C6[6], 99);
  } else if (t < C6[8]) {
    // ——— 07b · "larga a justiça e começa a fazer mal,": câmera FIXA, mais perto (≥ 25%): o justo, de frente para a luz (à esquerda, fora do quadro), em "larga" (16,76)
    //      VIRA o rosto para longe dela e anda para a DIREITA, sai do caminho reto pela bifurcação e entra no caminho TORTO ———
    _cena = '07b larga'; _foco = ['homem']; _alt = 0.25; _dirKey = 'afasta';
    const al = [CWX + 0.5, 1.0, -1.5]; camAt(pos(al, 0, 8.0, 2.4), al, 38);
    const kv = ease(t, 16.8, 17.2), w = sAnda(-1.5, 1.6, 17.15, 1.5);
    const [x, z] = noS('homem', w.s, { e: t < 17.0 ? 'serenoN' : 'abatido', look: lerp(-0.5, 0.55, kv), cabeca: lerp(-3, 4, kv), ...(w.passo ? passo(t, 6.4) : {}) });
    _partida = { homem: proj(x, 1.0, z)[0] };
    _olhar = { k: 'homem', lado: 1, a: 16.8, b: 17.2 };
    if (t >= 18.0) _longe146 = { k: 'homem', luz: LUZ_E };
  } else if (t < C6[9]) {
    // ——— 08 · "ele morre por causa do mal que fez,": o caminho torto (câmera FIXA, de outro ângulo): o justo SEGUE para longe da luz, PARA, sozinho, e baixa o rosto,
    //      TRISTE. Nada mórbido: nenhuma queda, nenhum corpo — só ele longe da luz ———
    _cena = '08 longe'; _foco = ['homem']; _alt = 0.30; _dirKey = 'afasta';
    const al = [CWX + 1.9, 1.0, -1.9]; camAt(pos(al, 22, 7.0, 2.0), al, 38);
    const w = sAnda(1.8, 3.3, C6[8] + 0.05, 1.5), kq = ease(t, 19.6, 20.2);
    const [x, z] = noS('homem', w.s, { e: t < 19.4 ? 'abatido' : 'sad', look: 0.5, queixo: 0.25 * kq, ...(w.passo ? passo(t, 6.0) : {}) });
    _partida = { homem: proj(x, 1.0, z)[0] };
    _longe146 = { k: 'homem', luz: LUZ_E };
  } else if (t < C6[10]) {
    // ——— 09 · "tipo assim, não tem escudo de reputação.": Ezequiel de perto; em "não tem" (21,60) balança a cabeça devagar (não), sereno, a palma aberta ———
    _cena = '09 escudo'; _foco = ['ezequiel']; _alt = 0.40;
    closeA(EZP, C6[9], C6[10], -40, -37, 3.5, 3.3, 1.3, 36, 0.05);
    EZ({ e: fN(20.91, 22.99), look: -0.45, cabeca: -3, nega: 5 * Math.sin((t - 21.6) * 9) * pulso(t, 21.6, 0.9), ...FALA_E }); _falam.push('ezequiel');
  } else if (t < C6[11]) {
    // ——— 10 · "mas do nada ele também fala:": Ezequiel de meio corpo, mais alto e de outro lado; a palma ainda aberta para o povo (à esquerda), sereno ———
    _cena = '10 tambem'; _foco = ['ezequiel']; _alt = 0.30;
    const al = [EZP[0], 1.1, EZP[1]]; camMove(t, C6[10], C6[11], pos(al, -42, 6.4, 1.0), pos(al, -40, 6.1, 1.0), al, al, 38);
    EZ({ e: 'serenoN', look: -0.5, cabeca: -4, ...FALA_E });
  } else if (t < C6[12]) {
    // ——— 11 · "e se o ímpio para com a maldade e passa a fazer o que é direito,": o CAMINHO TORTO lá no fundo (câmera FIXA): o ÍMPIO vem por ele, se AFASTANDO da luz;
    //      em "para" (25,41) ele PARA; em "fazer o que é direito" (26,8) VIRA o rosto para trás, para a luz (à esquerda) ———
    _cena = '11 impio'; _foco = ['impio']; _alt = 0.25;
    const al = [IMP_A[0] - 0.4, 0.9, IMP_A[1]]; camAt(pos(al, -20, 7.0, 2.4), al, 38);
    const w = sAnda(6.2, 7.4, C6[11] + 0.05, 0.5), kv = ease(t, 26.8, 27.3);
    noS('impio', w.s, { e: t < 25.5 ? 'abatido' : 'perplexo', look: lerp(0.4, -0.5, kv), cabeca: lerp(2, -4, kv), queixo: 0.12 * (1 - ease(t, 25.4, 25.9)), ...(w.passo ? passo(t, 6.0) : {}) });
    _olhar = { k: 'impio', lado: -1, a: 26.8, b: 27.3 };
  } else if (t < C6[13]) {
    // ——— 12 · "ele vive, porque ele olha, considera,": o ímpio de perto (≥ 40%); em "vive" (28,71) a LUZ chega por TRÁS dele (a contraluz, atrás do cartão: regra 13)
    //      e ele ERGUE o rosto para ela (à esquerda); em "olha" (29,68) olha mais para lá; em "considera" (30,07) baixa um pouco o queixo, pensando (perplexo, olhos abertos) ———
    _cena = '12 vive'; _foco = ['impio']; _alt = 0.40;
    closeA(IMP_A, C6[12], C6[13], -32, -28, 3.6, 3.4, 1.3, 36, 0.05);
    const ku = ease(t, 28.6, 29.1), ko = ease(t, 29.6, 30.0), kc = ease(t, 30.05, 30.5);
    noS('impio', 7.4, { e: t < 28.65 ? 'perplexo' : t < 30.1 ? 'serenoN' : 'perplexo', look: lerp(-0.5, -0.6, ko), cabeca: lerp(-4, -6, ko), ergue: (0.26 - 0.04 * kc) * ku, queixo: 0.12 * kc });
    contraluz('impio', 0.9 * ease(t, 28.55, 29.2));
    if (t >= 29.1) _ergue146 = { k: 'impio', luz: LUZ_E };
  } else if (t < C6[14]) {
    // ——— 13 · "se afasta das transgressões e muda de rumo de verdade.": câmera FIXA e alta: o ímpio DÁ MEIA-VOLTA, sai do caminho torto e anda pelo capim, DIRETO para
    //      o caminho reto (à esquerda, para a luz); o justo continua parado lá atrás, no torto, sozinho (o mesmo lugar do 08) ———
    _cena = '13 rumo'; _foco = ['impio']; _alt = 0.25; _dirKey = 'volta';
    const al = [CWX + 0.23, 1.0, -4.27]; camAt(pos(al, -26, 7.2, 2.2), al, 38);
    const q = clamp((t - 31.0) / 2.9), kv = ease(t, 30.8, 31.2), x = lerp(IMP_A[0], IMP_B[0], q), z = lerp(IMP_A[1], IMP_B[1], q), anda = t > 31.0 && t < 33.9;
    P_('impio', x, z, { e: t < 31.0 ? 'perplexo' : 'serenoN', queixo: 0.12 * (1 - kv), look: lerp(-0.5, -0.55, kv), cabeca: -3,   // (continua 'perplexo' do fim do 12 e se decide DENTRO do plano, regra 81)
      ...(anda ? passo(t, 6.2) : {}) });
    _partida = { impio: proj(x, 1.0, z)[0] };
    _volta146 = { k: 'impio', luz: LUZ_E, desde: 31.0 };
    justoLonge();
  } else if (t < C6[15]) {
    // ——— 14 · "e o povo ainda insiste 'não,": a praça: o povo (os mesmos) INSISTE: pv2 balança a cabeça (não) com as palmas abertas, cort1 e pv4 perplexos ———
    _cena = '14 insiste'; _foco = [...PK]; _alt = 0.25; _grupo = { nome: 'o povo', ks: PK, n: 3 };
    const al = [B146 - 0.1, 1.0, -0.3]; camMove(t, C6[14], C6[15], pos(al, 25, 9.0, 2.8), pos(al, 23, 8.7, 2.7), al, al, 38);
    povo({ pv2: { e: t < 35.6 ? 'perplexo' : fT2(35.61, 35.82), look: 0.5, cabeca: 3, nega: 5 * Math.sin((t - 35.6) * 9) * pulso(t, 35.6, 0.9), ...SOLTO_O } }, { e: 'perplexo', look: 0.5, cabeca: 3 });   // (sem abrir os braços aqui: a mão esquerda de pv2 ia encostar em cort1, V9; as palmas vêm no close 15)
    _pera146 = { ks: PK, desde: C6[14], ate: C6[15] };
    luzP();
  } else if (t < C6[16]) {
    // ——— 15 · "teu caminho não é correto,": pv2 de perto (≥ 40%), as palmas abertas para cima ("como assim?", aprovado de 122/127/132/142), a fala triste, sem raiva ———
    _cena = '15 correto'; _foco = ['pv2']; _alt = 0.40;
    closeA(POVO.pv2, C6[15], C6[16], -42, -38, 3.5, 3.3, 1.25, 36, 0.05);
    P_('pv2', ...POVO.pv2, { e: fT2(36.05, 37.71), look: 0.45, cabeca: 3, ...angCaminho(SOLTO_O, SERIO, ease(t, 36.0, 36.5)) });   // (as palmas abrem DENTRO do plano: no 14 os braços estão soltos, regra 81)
    _falam.push('pv2');   // [v147 · revisão 1 · regra 112] fora do comentário
    _pera146 = { ks: ['pv2'], desde: C6[15], ate: 99, triste: true };
  } else if (t < C6[17]) {
    // ——— 16 · "e ele: 'meus caminhos são corretos,": Ezequiel de perto, sereno, a palma aberta para o povo ———
    _cena = '16 corretos'; _foco = ['ezequiel']; _alt = 0.40;
    closeA(EZP, C6[16], C6[17], -30, -27, 3.5, 3.3, 1.3, 36, 0.05);
    const kp = ease(t, 38.2, 38.7);
    EZ({ e: fN(38.49, 40.25), look: -0.5, cabeca: -4, ...angCaminho(SOLTO_O, FALA_E, kp), ...(kp > 0.5 ? { concha: 'e' } : {}) }); _falam.push('ezequiel');
  } else if (t < C6[18]) {
    // ——— 17 · "os de vocês é que não.": o contraplano: o POVO ouve, olhando para Ezequiel (fora do quadro, à direita), o rosto erguido ———
    _cena = '17 voces'; _foco = [...PK]; _alt = 0.25; _grupo = { nome: 'vocês', ks: PK, n: 3 };
    const al = [B146 - 0.1, 1.0, -0.3]; camMove(t, C6[17], C6[18], pos(al, 21, 9.2, 2.2), pos(al, 23, 8.9, 2.2), al, al, 38);
    povo({}, { e: 'perplexo', look: 0.55, cabeca: 4, ergue: 0.2 });
    _ouve = { ks: ['pv2', 'cort1'], desde: C6[17], alvo: 'ezequiel' };
    luzP();
  } else if (t < C6[19]) {
    // ——— 18 · "aí vem o apelo mais íntimo:": Ezequiel de meio corpo; a palma desce, o rosto fica TERNO e sério ———
    _cena = '18 apelo'; _foco = ['ezequiel']; _alt = 0.30;
    const al = [EZP[0], 1.1, EZP[1]]; camMove(t, C6[18], C6[19], pos(al, -50, 5.6, 0.3), pos(al, -52, 5.3, 0.3), al, al, 38);
    const kd = ease(t, 42.0, 42.5);
    EZ({ e: 'serenoN', look: -0.5, cabeca: -4, ...angCaminho(FALA_E, SOLTO_O, kd), ...(kd < 0.5 ? { concha: 'e' } : {}) });
  } else if (t < C6[20]) {
    // ——— 19 · "eu não tenho prazer na morte de ninguém…": Ezequiel de perto, a fala TRISTE de olhos abertos (a boca triste, nunca o sorriso), a palma aberta ———
    _cena = '19 prazer'; _foco = ['ezequiel']; _alt = 0.40;
    closeA(EZP, C6[19], C6[20], -34, -31, 3.3, 3.1, 1.3, 36, 0.05);
    const kp = ease(t, 43.9, 44.4);
    EZ({ e: t < 43.82 ? 'serenoN' : fT2(43.82, 45.70), look: -0.5, cabeca: -4, ...angCaminho(SOLTO_O, FALA_E, kp), ...(kp > 0.5 ? { concha: 'e' } : {}) }); _falam.push('ezequiel');
  } else if (t < C6[21]) {
    // ——— 20 · "se convertam, larguem as transgressões,": a praça de FRENTE, câmera FIXA. [v147 · revisão 1 · regras 50/61/103/131] a LUZ do Senhor fica DENTRO do
    //      quadro (à direita de pv2), a coluna inteira de fora do alto até a poça no chão. O povo começa CABISBAIXO (ouviu "morte" no 19: o rosto baixo, virado para o
    //      chão à esquerda); em "convertam" (46,30) VIRA a cabeça e as pupilas para a LUZ (à direita) e em "larguem" (47,08) ERGUE o rosto para ela, ALIVIADO (olhos
    //      abertos, a boca serena). A luz CRESCE: o RIO de luz sai da poça da base e chega aos pés deles ———
    _cena = '20 convertam'; _foco = [...PK]; _alt = 0.25; _grupo = { nome: 'o povo', ks: PK, n: 3 };
    { const al = [B146 + CAM20[0], 1.0, CAM20[1]]; camAt(pos(al, CAM20[2], CAM20[3], CAM20[4]), al, CAM20[5]); }
    const kv = ease(t, 46.3, 46.9), ku = ease(t, 47.0, 47.6), kc = ease(t, 46.2, 48.2);
    const vira = { look: lerp(-0.45, 0.7, kv), cabeca: lerp(-5, 8, kv), queixo: 0.3 * (1 - kv), ergue: 0.3 * ku };   // do chão (à esquerda, cabisbaixo) para a LUZ (à direita): a cabeça gira e o rosto se ERGUE
    povo({ cort2: vira, cort1: vira, pv2: vira }, { e: t < 46.4 ? 'perplexo' : 'serenoN' });
    luzP(kc); luzVe(C6[20], 99);   // (a coluna DENTRO do quadro, encostada na poça; o rio cresce até os pés do povo)
    if (t >= 47.6) _alivio146 = { ks: PK, luz: LUZ_P };
  } else if (t < C6[22]) {
    // ——— 21 · "façam um coração novo e um espírito novo": pv2 de perto (≥ 40%), virado para a luz (à esquerda, fora do quadro, como no 20); em "coração" (49,30) a luz
    //      chega por TRÁS dele (a contraluz: atrás do cartão, nunca pintada nele, regras 13/194) e ele ERGUE mais o rosto, sereno, de olhos abertos. Nenhum coração desenhado ———
    _cena = '21 novo'; _foco = ['pv2']; _alt = 0.40;
    closeA(POVO.pv2, C6[21], C6[22], -47, -46, 3.6, 3.55, 1.25, 36, 0.05);   // [v147 · revisão 1 · regras 6/68] o ângulo em que nem o rio de luz no chão nem a contraluz ficam fatiados na borda (GB1)
    const ku = ease(t, 49.3, 49.9);
    P_('pv2', ...POVO.pv2, { e: 'serenoN', look: -0.55, cabeca: -4, ergue: 0.22 + 0.08 * ku });
    contraluz('pv2', 0.95 * ease(t, 49.2, 49.9));
    if (t >= 49.9) _novo146 = { k: 'pv2' };
  } else if (t < C6[23]) {
    // ——— 22 · "no fim, fica esse peso simples:": a praça aberta, TODOS (o povo e Ezequiel), a luz crescida no meio, os pés do povo na poça (regras 61/156) ———
    _cena = '22 fim praca'; _foco = [...PK, 'ezequiel']; _alt = 0.17;   // plano GERAL do fim (só situa, regra 7: nenhum verbo; todos os da praça, regra 156)   // [v147 · revisão 1 · regra 112] (o _grupo que estava preso neste comentário saiu: a fala do 22 não tem palavra de grupo, e o plano geral é de 17%)
    const al = [B146 + 0.79, 1.0, -0.4]; camMove(t, C6[22], C6[23], pos(al, 4.5, 12.8, 4.3), pos(al, 4.5, 12.75, 4.25), al, al, 38);
    povo({}, { e: 'serenoN', look: 0.6, cabeca: 5, ergue: 0.22 });
    EZ({ e: 'serenoN', look: -0.5, cabeca: -3 });
    luzP(1); luzVe(C6[22], 99);
  } else if (t < C6[24]) {
    // ——— 23 · "ninguém se salva pelo passado nem cai pelo sobrenome —": o CAMINHO inteiro: o justo LONGE, no torto, sozinho e triste; o ímpio já no caminho reto, andando
    //      para a luz (à esquerda). Câmera FIXA e alta ———
    _cena = '23 caminhos'; _foco = ['impio', 'homem']; _alt = 0.10;   // plano geral (só situa, regra 7: nenhum verbo novo; o mesmo enquadramento do 07)
    const al = [CWX - 0.84, 0.6, -4.22]; camAt(pos(al, -2, 11.2, 4.0), al, 40);   // [v147 · revisão 1 · regra 68] o alvo 0,4 m mais baixo (a câmera na mesma altura): o céu entre os morros sai do alto do quadro
    const w = sAnda(-3.0, -5.6, C6[23] + 0.2, 2.6);   // (anda até s −5,6; no 24 ele já está mais adiante, em −9,5: o tempo passa no corte de lugar do mesmo caminho)
    noS('impio', w.s, { e: 'serenoN', look: -0.5, cabeca: -3, ...(w.passo ? passo(t, 5.6) : {}) });
    justoLonge();
    luzE(); luzVe(C6[23], 99);
  } else {
    // ——— 24 · "é o que a pessoa escolhe fazer agora.": o fim; câmera FIXA: o ímpio dá os últimos passos pelo caminho reto e PARA na poça da luz, ergue o rosto para ela;
    //      lá atrás, o justo no torto ———
    _cena = '24 agora'; _foco = ['impio']; _alt = 0.30; _dirKey = 'volta';
    const al = [CWX - 2.48, 0.75, -9.91]; camAt(pos(al, -10, 6.9, 2.15), al, 38);   // [v147 · revisão 1 · regra 68] o alvo 0,25 m mais baixo (a câmera na mesma altura): sem os triângulos de céu no alto
    const w = sAnda(-9.5, S_FIM24, C6[24] + 0.1, 1.1), ku = ease(t, 57.62, 58.0);
    const [x, z] = noS('impio', w.s, { e: 'serenoN', look: lerp(-0.5, -0.4, ku), cabeca: -3, ergue: 0.25 * ku, ...(w.passo ? passo(t, 5.6) : {}) });
    luzE(); luzVe(C6[24], 99);
    { const kc = ease(t, 56.8, 57.8); if (kc > 0.001) pocaRio146(POCA_C, null, kc, LUZ_E, V3(x, 0, z)); }   // [v147 · revisão 1 · regra 103] a poça da BASE fica no pé da coluna; o RIO de luz vai dela até os pés dele
    justoLonge();
    if (t >= 58.0) _ergue146 = { k: 'impio', luz: LUZ_E };
  }
  // [146 · regra 61] a luz do Senhor fica NO MESMO LUGAR da praça em TODOS os planos da praça, sempre desenhada (o quadro a corta ou não: nunca omitida por plano);
  //   depois do 20 ela fica CRESCIDA até os pés do povo. No caminho, a mesma coisa com a luz da ponta do caminho reto
  if (!luzFeita) { if (praca) luzP(_cena >= '21' ? 1 : 0); else luzE(); }   // (o plano que já pôs a luz dele — o 20 com a poça crescendo — não é refeito aqui)
