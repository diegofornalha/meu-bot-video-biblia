
  // ——— [145] ajudantes do quadro (só câmera, adereços e poses já aprovadas: nenhum recurso novo de desenho, regra 191) ———
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');          // fala séria: olhos do serenoN, boca falaN (129/133/137/139)
  const fP = (a, b) => fala(t, a, b, 'falaPerplexo', 'perplexo');  // a pergunta (133 rev 1 / 139): as sobrancelhas erguidas e SIMÉTRICAS (sem deboche), a boca falaN
  const pulsoAc = (tt, ts, a = 5, d = 0.4) => ts.reduce((s, t0) => s + (tt > t0 && tt < t0 + d ? a * Math.sin(Math.PI * (tt - t0) / d) : 0), 0);   // aceno suave (sobe e volta)
  const falaE = k => { const A = vai(FALA_PE, k); return { armL: A.armL, bendL: A.bendL, ...(k > 0.85 ? { concha: 'e' } : {}) }; };   // a palma ESQUERDA para cima (139)
  const falaD = k => { const A = vai(FALA_P, k); return { armR: A.armR, bendR: A.bendR, ...(k > 0.85 ? { concha: 'd' } : {}) }; };   // a palma DIREITA para cima (139)
  const longeD = k => { const A = vai(LONGE_D, k); return { armR: A.armR, bendR: A.bendR, ...(k > 0.85 ? { concha: 'd' } : {}) }; };  // "longe" para a direita (139)
  const longeE = k => { const A = vai(LONGE_E, k); return { armL: A.armL, bendL: A.bendL, ...(k > 0.85 ? { concha: 'e' } : {}) }; };  // o espelho, para a esquerda
  const longeEA = k => { const A = vai(LONGE_EA, k); return { armL: A.armL, bendL: A.bendL, ...(k > 0.85 ? { concha: 'e' } : {}) }; };  // a mesma, mais alta (11b: para a copa)
  const voceE = k => { const A = vai(VOCE_E, k); return { armL: A.armL, bendL: A.bendL, ...(k > 0.85 ? { concha: 'e' } : {}) }; };    // o "você" de 139
  const ora9K = k => ({ ...gesto(ORA_9, k), ...(k > 0.15 ? { ora: true } : {}), ...(k > 0.4 ? { palmas: true, palmasK: ORA_K * clamp((k - 0.4) / 0.5, 0, 1) } : {}) });   // as mãos POSTAS (o caminho aprovado do gesto, 139); as palmas abrem os dedos em rampa (palmasK de 087) no fim da subida
  const estr = () => { amb('tarde'); semNevoa(); };                // a ESTRADA no fim de tarde (a de 139)
  const alB = [(NB[0] + JS[0]) / 2, 1.0, (NB[1] + JS[1]) / 2];      // o meio do par no lugar B

  if (t < 2.45) {
    // ——— 01 · "natanael tá na dele, bem desconfiado,": a FIGUEIRA inteira (tronco, galhos e a copa larga) à beira da estrada; NATANAEL de pé debaixo da copa, os braços
    //      soltos; DESCONFIADO sem raiva: as sobrancelhas erguidas e simétricas do 'perplexo', a boca reta, e os olhos que DESVIAM para o lado ("desconfiado" 1,46) ———
    _cena = '01 figueira'; _foco = ['natanael']; _alt = 0.25; _fora = true;
    estr();
    { const al = [NA[0] - 0.7, 2.45, NA[1] - 1.4]; camMove(t, 0, 2.45, pos(al, -4, 11.45, -1.45), pos(al, -4, 11.3, -1.45), al, al, 36); }   // [rev 1] o alvo 0,15 m mais alto e 0,1 m mais longe: a copa com a esfera nova da frente cabe inteira   // câmera BAIXA (0,85 m) olhando para cima: a árvore inteira cabe e a cabeça fica acima do meio
    const kd = ease(t, ...DESCONF_T);
    P_('natanael', ...NA, { e: 'perplexo', look: lerp(0, 0.45, kd), queixo: 0.08, ...SOLTO_O });
    _desconf145 = { k: 'natanael' };
    NUVENS.forEach(g => g.visible = false);   // [folha f6] a única nuvem do 01 aparecia RENTE à copa (um tufo claro grudado na árvore, lido como parte dela): o céu do 01 fica limpo
    _obj = ['a figueira', [FIGUEIRA]]; _objMin = 0.25; _inteiros.push(['a figueira', [FIGUEIRA]]); _figueira145 = { k: 'natanael' };
  } else if (t < 3.7) {
    // ——— 02 · "vivendo a vida normal,": NATANAEL de perto (a copa fica ACIMA do quadro), o mesmo rosto desconfiado, os olhos para o lado ———
    _cena = '02 desconfiado'; _foco = ['natanael']; _alt = 0.40; _fora = true;
    estr();
    { const al = [NA[0], 1.2, NA[1]]; camMove(t, 2.45, 3.7, pos(al, -10, 3.9, 0.55), pos(al, -8, 3.75, 0.55), al, al, 36); }
    P_('natanael', ...NA, { e: 'perplexo', look: 0.45, queixo: 0.08, ...SOLTO_O });
    _desconf145 = { k: 'natanael' };
  } else if (t < 6.52) {
    // ——— 03 · "quando filipe aparece todo acelerado com uma novidade.": câmera FIXA, a figueira fora do quadro (à esquerda e acima); FILIPE entra correndo pela DIREITA e
    //      para ao lado de Natanael, ALEGRE (olhos abertos); Natanael vira o rosto para ele em "aparece" ———
    _cena = '03 corre'; _foco = ['filipe', 'natanael']; _alt = 0.25; _fora = true;
    estr();
    { const al = [NA[0] + 1.2, 1.0, NA[1] + 0.1]; camAt(pos(al, 0, 8.9, 1.3), al, 38); }
    const ka = ease(t, ...CORRE_T) * 0.25 + clamp((t - CORRE_T[0]) / (CORRE_T[1] - CORRE_T[0])) * 0.75, x = lerp(FA0[0], FA[0], ka), z = lerp(FA0[1], FA[1], ka), corre = t > CORRE_T[0] && t < CORRE_T[1] - 0.05;
    P_('filipe', x, z, { e: 'alegre', look: -0.5, ...SOLTO_O, ...(corre ? passo(t, 11) : {}) });
    const kv = ease(t, ...VIRA_N_T);
    P_('natanael', ...NA, { e: 'perplexo', look: lerp(-0.2, 0.5, kv), queixo: 0.08 * (1 - kv), ...SOLTO_O });
    _corre145 = { k: 'filipe', ka, x0: FA0 };
    _grupo = { nome: 'os dois', ks: ['natanael', 'filipe'], n: 2, cabecas: true };
  } else if (t < 10.55) {
    // ——— 04 · "ele chega e manda: 'achamos o cara que moisés e os profetas falaram:'": os dois mais perto, pela direita; FILIPE fala animado (a fala alegre), com a PALMA
    //      ESQUERDA para cima para Natanael (regra 58); Natanael escuta, desconfiado (as sobrancelhas erguidas, sem raiva) ———
    _cena = '04 achamos'; _foco = ['natanael', 'filipe']; _alt = 0.30; _fora = true;
    estr();
    { const al = [(NA[0] + FA[0]) / 2, 1.1, (NA[1] + FA[1]) / 2]; camMove(t, 6.52, 10.55, pos(al, 14, 6.6, 0.75), pos(al, 12, 6.4, 0.75), al, al, 36); }
    const kp = ease(t, ...FALA_F_T);
    P_('filipe', ...FA, { e: t < 8.05 ? 'alegre' : fA(8.05, 10.46), look: -0.5, ...SOLTO_O, ...falaE(kp), aceno: pulsoAc(t, [8.9, 9.44], 4, 0.35) });
    P_('natanael', ...NA, { e: 'perplexo', look: 0.5, ...SOLTO_O });
    _grupo = { nome: 'os dois', ks: ['natanael', 'filipe'], n: 2, cabecas: true };
  } else if (t < 12.95) {
    // ——— 05 · "jesus de nazaré, filho de josé",": JESUS, de quem Filipe fala, de pé na ESTRADA mais adiante (o lugar do encontro), sereno de olhos abertos, olhando o
    //      caminho para o lado de onde eles virão ———
    _cena = '05 jesus'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    estr();
    { const al = [JS[0], 1.15, JS[1]]; camMove(t, 10.55, 12.95, pos(al, 8, 3.9, 0.2), pos(al, 6, 3.75, 0.2), al, al, 36); }
    P_('jesus', ...JS, { e: 'serenoN', look: -0.35, ...SOLTO_O });
  } else if (t < 17.45) {
    // ——— 06 · "e natanael fica tipo: 'pera… pode vir alguma coisa boa de nazaré?'": NATANAEL de perto, pela direita; pergunta desconfiado (a fala perplexa: sobrancelhas
    //      erguidas e simétricas, nada de raiva nem deboche) com a palma DIREITA aberta para cima, para Filipe (à direita) ———
    _cena = '06 nazare'; _foco = ['natanael']; _alt = 0.40; _fora = true;
    estr();
    { const al = [NA[0] + 0.1, 1.2, NA[1]]; camMove(t, 12.95, 17.45, pos(al, 12, 3.85, 0.5), pos(al, 10, 3.7, 0.5), al, al, 36); }
    const kp = ease(t, ...PERG_N_T) - ease(t, 16.95, 17.35);   // a palma desce depois da pergunta, ANTES do corte (regra 81)
    P_('natanael', ...NA, { e: t < 14.6 ? 'perplexo' : fP(14.6, 16.96), look: 0.5, ...SOLTO_O, ...falaD(kp) });
    _desconf145 = { k: 'natanael' };
  } else if (t < 20.45) {
    // ——— 07 · "filipe nem discute, só solta: 'vem e vê.'": os dois pela ESQUERDA; Filipe sorri (olhos abertos) e, em "vem", a palma DIREITA aponta para LONGE, para a
    //      direita (para onde Jesus está: regras 173/183); Natanael olha para ele ———
    _cena = '07 vem'; _foco = ['filipe', 'natanael']; _alt = 0.30; _fora = true;
    estr();
    { const al = [(NA[0] + FA[0]) / 2 + 0.1, 1.1, (NA[1] + FA[1]) / 2]; camMove(t, 17.45, 20.45, pos(al, -12, 6.6, 0.75), pos(al, -10, 6.4, 0.75), al, al, 36); }
    const kp = ease(t, ...VEM_T) - ease(t, ...VEM_B);
    P_('filipe', ...FA, { e: t < 19.8 ? 'alegre' : fA(19.8, 20.27), look: lerp(-0.5, 0.3, kp), ...SOLTO_O, ...longeD(kp) });
    P_('natanael', ...NA, { e: 'perplexo', look: 0.5, ...SOLTO_O });
    if (kp > 0.85) _apontaLonge = { k: 'filipe', sd: 1 };
    _grupo = { nome: 'os dois', ks: ['natanael', 'filipe'], n: 2, cabecas: true };
  } else if (t < 21.9) {
    // ——— 08a · "quando natanael tá chegando,": câmera FIXA, de frente para a estrada; NATANAEL (na frente) e FILIPE (logo atrás) ATRAVESSAM da esquerda para a direita,
    //      andando (~1 m/s), rumo a Jesus, que ainda está FORA do quadro, à direita (inteiro fora: nada de fatia) ———
    _cena = '08a chega'; _foco = ['natanael', 'filipe']; _alt = 0.25; _fora = true;
    estr();
    { const al = [NB0[0] + 0.3, 1.0, NB[1] - 0.2]; camAt(pos(al, 0, 10.0, 0.35), al, 36); }
    const ka = clamp((t - ANDA_T[0]) / (ANDA_T[1] - ANDA_T[0]));
    P_('natanael', lerp(NB0[0], NB[0], ka), NB[1], { e: 'perplexo', look: 0.5, ...SOLTO_O, ...passo(t, 6.5) });
    { const kf = clamp((t - ANDA_FI[0]) / (ANDA_FI[1] - ANDA_FI[0])); P_('filipe', lerp(FB0[0], FB[0], kf), FB[1], { e: 'alegre', look: 0.5, ...SOLTO_O, ...(t < ANDA_FI[1] ? passo(t + 0.1, 6.5) : {}) }); }
    _anda145 = { k: 'natanael', x0: NB0, fim: t >= 21.9 - 1 / 30 - 1e-6 };
    _grupo = { nome: 'os dois', ks: ['natanael', 'filipe'], n: 2, cabecas: true };
  } else if (t < 23.42) {
    // ——— 08b · "jesus olha e já crava:": de frente, um pouco pela esquerda, JESUS parado à direita; Natanael dá os últimos passos e para diante dele, Filipe ao lado, um pouco atrás;
    //      Jesus vira o rosto para Natanael em "olha" ———
    _cena = '08b olha'; _foco = ['natanael', 'jesus']; _alt = 0.25; _fora = true;
    estr();
    { const al = [(FB[0] + JS[0]) / 2 - 0.22, 1.0, 0.85]; camAt(pos(al, -19, 9.55, 0.35), al, 36); }   // [rev 1] yaw −15 → −19 (d 9,55, alvo 0,22 m à esquerda): o corte 08a → 08b tinha EXATAMENTE 15° (sem margem); com −22 a palmeira ficava atrás de Jesus
    const ka = clamp((t - ANDA_T[0]) / (ANDA_T[1] - ANDA_T[0])), anda = t < ANDA_T[1];
    P_('natanael', lerp(NB0[0], NB[0], ka), NB[1], { e: 'perplexo', look: 0.5, ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}) });
    { const kf = clamp((t - ANDA_FI[0]) / (ANDA_FI[1] - ANDA_FI[0])); P_('filipe', lerp(FB0[0], FB[0], kf), FB[1], { e: 'alegre', look: 0.5, ...SOLTO_O, ...(t < ANDA_FI[1] ? passo(t + 0.1, 6.5) : {}) }); }
    const ko = ease(t, ...OLHA_T);
    P_('jesus', ...JS, { e: 'serenoN', look: lerp(0.1, -0.5, ko), ...SOLTO_O });
    _grupo = { nome: 'os três', ks: ['filipe', 'natanael', 'jesus'], n: 3, cabecas: true };
  } else if (t < 24.45) {
    // ——— 09 · "'aí, aqui vem…": JESUS de perto, a alegria de OLHOS ABERTOS (a fala alegre, regra 30: nada de olhos fechados),
    //      a palma ESQUERDA estendida para Natanael (à esquerda), para cima (regra 58) ———
    _cena = '09 israelita'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    estr();
    { const al = [JS[0] + 0.05, 1.15, JS[1]]; camMove(t, 23.42, 24.45, pos(al, 14, 3.9, 0.2), pos(al, 13.5, 3.85, 0.2), al, al, 36); }
    const kv = ease(t, ...VOCE_T);
    P_('jesus', ...JS, { e: t < 23.48 ? 'serenoN' : fA(23.48, 27.07), look: -0.5, ...SOLTO_O, ...voceE(kv) });
  } else if (t < 29.5) {
    // ——— 10 · "…um israelita de verdade, sem falsidade.' e natanael: 'de onde tu me conhece?'": NATANAEL de perto (é DELE que Jesus fala: regra 6, ele à vista em
    //      "um israelita"), pela esquerda; ouve o elogio perplexo, e pergunta surpreso e ainda desconfiado (a fala perplexa), a palma DIREITA aberta para Jesus ———
    _cena = '10 onde'; _foco = ['natanael']; _alt = 0.40; _fora = true;
    estr();
    { const al = [NB[0], 1.2, NB[1]]; camMove(t, 24.45, 29.5, pos(al, 30, 3.7, -0.35), pos(al, 25, 3.5, -0.35), al, al, 36); }   // [rev 1] BAIXA e pela direita (os closes 06/10/12/16 eram quase iguais)
    const kp = ease(t, ...ONDE_T) - ease(t, 29.07, 29.45);   // a palma desce no fim da pergunta, ANTES do corte (regra 81)
    P_('natanael', ...NB, { e: t < 28.02 ? 'perplexo' : fP(28.02, 29.07), look: 0.5, ...SOLTO_O, ...falaD(kp) });
  } else if (t < 32.57) {
    // ——— 11a · "jesus responde, bem direto: 'antes do filipe te chamar,'": os três, de frente; Jesus fala SÉRIO e direto (a fala séria, olhos abertos), Natanael e Filipe
    //      olham para ele ———
    _cena = '11a antes'; _foco = ['jesus', 'natanael', 'filipe']; _alt = 0.25; _fora = true;
    estr();
    { const al = [(FB[0] + JS[0]) / 2 + 0.07, 0.9, (FB[1] + JS[1]) / 2 + 0.2]; camMove(t, 29.5, 32.57, pos(al, 21, 9.5, 2.0), pos(al, 19, 9.3, 2.0), al, al, 36); }   // um pouco do ALTO: os três em ARCO no chão (Natanael à frente), não em fila (regra 35)
    P_('jesus', ...JS, { e: t < 31.12 ? 'serenoN' : fN(31.12, 32.51), look: -0.5, ...SOLTO_O });
    P_('natanael', ...NB, { e: 'perplexo', look: 0.5, ...SOLTO_O });
    { const kf = clamp((t - ANDA_FI[0]) / (ANDA_FI[1] - ANDA_FI[0])); P_('filipe', lerp(FB0[0], FB[0], kf), FB[1], { e: 'alegre', look: 0.5, ...SOLTO_O, ...(t < ANDA_FI[1] ? passo(t + 0.1, 6.5) : {}) }); }
    _grupo = { nome: 'os três', ks: ['filipe', 'natanael', 'jesus'], n: 3, cabecas: true };
  } else if (t < 34.45) {
    // ——— 11b · "'eu te vi debaixo da figueira',": pela DIREITA, ao longo da estrada: Jesus na frente, Natanael diante dele e a FIGUEIRA inteira ao fundo, à esquerda; em
    //      "debaixo da figueira" a palma ESQUERDA de Jesus aponta para LONGE, para ela (regras 173/183) ———
    _cena = '11b figueira'; _foco = ['jesus', 'natanael']; _alt = 0.25; _fora = true;
    estr();
    { const al = [MX - 3.8, 2.1, 0.9]; camAt(pos(al, 73.5, 9.8, -0.9), al, 36); }   // câmera FIXA a 1,2 m (o tronco cai no vão entre as duas cabeças) (abaixo das cabeças: o horizonte fica longe delas, regra 109)
    const kp = ease(t, ...FIG_T);
    P_('jesus', ...JS, { e: fN(32.64, 34.14), look: lerp(-0.5, -0.6, kp), ...SOLTO_O, ...longeEA(kp) });
    P_('natanael', ...NB, { e: 'perplexo', look: 0.5, ...SOLTO_O });
    if (kp > 0.85) _apontaLonge = { k: 'jesus', sd: -1 };
    _obj = ['a figueira', [FIGUEIRA]]; _objMin = 0.25; _inteiros.push(['a figueira', [FIGUEIRA]]);
    _grupo = { nome: 'os dois', ks: ['natanael', 'jesus'], n: 2, cabecas: true };
  } else if (t < 36.45) {
    // ——— 12 · "e natanael na hora vira a chave:": NATANAEL de perto; em "vira" o rosto desconfiado vira ESPANTO: os olhos arregalados e a boca em "o" pequeno do
    //      'surprised' (a surpresa que se abre, não o susto: o 'choque' tem os olhos do MEDO e é RAIVA na lista A5 desta base) ———
    _cena = '12 chave'; _foco = ['natanael']; _alt = 0.40; _fora = true;
    estr();
    { const al = [NB[0], 1.45, NB[1]]; camMove(t, 34.45, 36.45, pos(al, 0, 3.35, 0.1), pos(al, 0, 2.95, 0.1), al, al, 36); }   // [rev 1] de FRENTE e mais PERTO (empurra devagar): o rosto grande, o espanto se lê sem som; e diferente dos closes 06/10/16
    P_('natanael', ...NB, { e: t < CHAVE_T[0] ? 'perplexo' : 'surprised', look: 0.5, ...SOLTO_O });
    _chave145 = { k: 'natanael', t0: CHAVE_T[0] };
  } else if (t < 38.72) {
    // ——— 13a · "'rabi, tu és o filho de deus,": os dois de PERTO, Natanael na frente (≥ 40% da altura: a confissão se lê no rosto), Jesus um passo atrás, à direita;
    //      em "rabi" o espanto ('surprised': olhos arregalados, boca em "O") se desfaz, as MÃOS POSTAS sobem (palma contra palma, dedos para cima) e o rosto se ERGUE
    //      para Jesus: o espanto virou REVERÊNCIA. [rev 1] o 13 antigo (de longe, 26%) foi partido: de joelhos só no 13b, visto do alto ———
    _cena = '13a rabi'; _foco = ['natanael', 'jesus']; _alt = 0.25; _fora = true;
    estr();
    { const al = AL13A; camMove(t, 36.45, 38.72, pos(al, CAM13A[0], CAM13A[1], CAM13A[2]), pos(al, CAM13A[3], CAM13A[4], CAM13A[2]), al, al, 40); }
    const ko = ease(t, ...POSTA_T);
    P_('jesus', ...JS, { e: 'serenoN', look: -0.5, ...SOLTO_O });
    P_('natanael', ...NB, { e: t < REVER_T ? 'surprised' : fN(37.34, 38.70), look: 0.5, ergue: 0.3 * ko, ...ora9K(ko) });
    _chave145 = { k: 'natanael', t0: CHAVE_T[0], rever: REVER_T, close: [37.76, 38.70] };
    _grupo = { nome: 'os dois', ks: ['natanael', 'jesus'], n: 2, cabecas: true };
  } else if (t < 40.4) {
    // ——— 13b · "tu és o rei de israel.'": de CIMA e em 3/4 pela esquerda (≥ 35°, as solas à vista: regras 1/53/57), JESUS de pé diante dele; NATANAEL AJOELHA em
    //      "tu és o rei" com as mãos postas e o rosto erguido ———
    _cena = '13b rei'; _foco = ['natanael', 'jesus']; _alt = 0.25; _fora = true;
    estr();
    { const al = [(NB[0] + JS[0]) / 2 + 0.05, 0.7, (NB[1] + JS[1]) / 2]; camMove(t, 38.72, 40.4, pos(al, -32, 4.55, 3.4), pos(al, -47, 3.3, 2.95), al, al, 40); }   // [rev 3] fecha até 3,3 m no fim (Natanael 26% → 30%): no corte para o 14 (25%) o tamanho muda 17% (o revisor via um pulo leve com 26 → 25%)
    const kj = ease(t, ...JOELHO_T);
    P_('jesus', ...JS, { e: 'serenoN', look: -0.5, queixo: 0.2 * kj, ...SOLTO_O });
    P_('natanael', ...NB, { e: fN(38.92, 40.09), look: 0.5, ergue: 0.3 - 0.18 * kj, ajoelhado: kj, solas: kj > 0.4, ...ora9K(1) });
    _ajoelha = { k: 'natanael' }; _chave145 = { k: 'natanael', t0: CHAVE_T[0], rever: REVER_T };
    _grupo = { nome: 'os dois', ks: ['natanael', 'jesus'], n: 2, cabecas: true };
  } else if (t < CORTE14) {
    // ——— 14 · "jesus fala: 'só porque eu disse isso tu já crê? tu ainda vai ver coisa maior',": do alto e de FRENTE (o ângulo gira 30° do 13); Jesus estende a palma para ele
    //      e NATANAEL se LEVANTA; Jesus fala com a alegria de olhos abertos ———
    _cena = '14 maior'; _foco = ['natanael', 'jesus']; _alt = 0.25; _fora = true;
    estr();
    { const al = [(NB[0] + JS[0]) / 2 - 0.1, 0.8, (NB[1] + JS[1]) / 2]; camMove(t, 40.4, 45.35, pos(al, -15, 4.2, 3.4), pos(al, -12, 5.3, 3.0), al, al, 40); }   // também do alto (ainda ajoelhado), mas de FRENTE: o ângulo gira 30° do 13; recua quando ele já está de pé
    const kv = ease(t, ...MAO_J_T) * (1 - ease(t, 44.6, 45.1)), kl = ease(t, ...LEVANTA_T), ko = 1 - ease(t, 40.45, 41.05);
    P_('jesus', ...JS, { e: t < 41.52 ? 'serenoN' : fA(41.52, 45.18), look: -0.5, queixo: 0.2 * (1 - kl), ...SOLTO_O, ...voceE(kv) });
    P_('natanael', ...NB, { e: 'serenoN', look: 0.5, ergue: 0.12 * (1 - kl), ajoelhado: 1 - kl, solas: kl < 0.6, ...ora9K(ko) });
    _levanta145 = { k: 'natanael', a: LEVANTA_T[0], b: LEVANTA_T[1] };
    if (kl < 0.999) _ajoelha = { k: 'natanael' };
    _grupo = { nome: 'os dois', ks: ['natanael', 'jesus'], n: 2, cabecas: true };
  } else if (t < 50.17) {
    // ——— 15 · "e completa que eles vão ver o céu aberto e os anjos subindo e descendo sobre o filho do homem.": 15a JESUS de perto ("e completa"); 15b os TRÊS, Jesus no
    //      MEIO (Natanael de um lado, Filipe do outro: "eles vão ver"), a câmera BAIXA (o céu atrás deles); de "eles vão ver" a "céu aberto" uma COLUNA de luz suave e quente
    //      (feixe145: do alto, fora do quadro, ATRÁS do cartão, até o chão, sem máximo na cabeça) ACENDE sobre JESUS e pousa a poça nos pés dele; dentro da coluna dois ANJOS
    //      pequenos (a figura aprovada: cartão de luz com asas de pena) — um desce, pousa e SOBE, o outro DESCE; Natanael ergue o rosto para o alto, espantado ———
    //      [rev 3] em DOIS planos: 15a ("e completa", CORTE14–CORTE15) JESUS de perto, sem luz; 15b ("eles vão ver o céu aberto…", CORTE15–50,17) os três, aberto e
    //      baixo, com o feixe e os anjos — os anjos estão no quadro do 1º quadro do 15b até o corte 50,17 (nada surge dentro do plano: regras 2/14)
    const _15a = t < CORTE15;
    _cena = _15a ? '15a completa' : '15b ceu'; _foco = _15a ? ['jesus'] : ['jesus', 'natanael', 'filipe']; _alt = _15a ? 0.40 : 0.25; _fora = true;
    estr();
    NUVENS.forEach(g => g.visible = false);   // o céu ABERTO sem nuvem: a nuvem que passava atrás cortava o feixe com uma borda dura (G2, regra 140)
    if (_15a) camMove(t, CORTE14, CORTE15, pos(AL15A, CAM15A[0], CAM15A[1], CAM15A[2]), pos(AL15A, CAM15A[3], CAM15A[4], CAM15A[2]), AL15A, AL15A, 36);
    else camMove(t, CORTE15, 50.17, pos(AL15, CAM15[0], CAM15[1], CAM15[2]), pos(AL15, CAM15[3], CAM15[4], CAM15[2]), AL15, AL15, 36);
    const ke = ease(t, ...ERGUE_T), up = t >= OLHA_CEU_T[0] && t < OLHA_CEU_T[1];
    P_('jesus', ...JS, { e: 'alegre', look: -0.35, ...SOLTO_O });   // a alegria de olhos abertos do fim do 14 (regra 81: o mesmo rosto no corte)
    P_('natanael', ...NB, { e: up ? 'surprised' : 'serenoN', look: 0.15, cima: up ? 1 : 0, ergue: 0.5 * ke, ...SOLTO_O });   // [rev 1] o rosto para o CÉU, espantado (troca longe dos cortes)
    P_('filipe', ...FC, { e: 'alegre', look: -0.3, ergue: 0.45 * ke, ...SOLTO_O });   // [rev 1] do outro lado de Jesus ("ELES vão ver")
    const kd = ease(t, CEU_T, CEU_T + CEU_D), kp = ease(t, CEU_T + CEU_D - 0.05, CEU_T + CEU_D + 0.35);
    if (!_15a) { feixe145('jesus', kd); if (_feixe) _feixe.tPoca = CEU_T + CEU_D + 0.4; }
    POCA_H.position.set(JS[0], 0.045, JS[1] + 0.1); POCA_H.visible = kp > 0.01; POCA_H.material.opacity = 0.75 * kp;
    // [rev 3] os ANJOS (a figura aprovada: cartão de luz + asas de pena) sobem e descem DENTRO da coluna, atrás do cartão de Jesus, nascendo e sumindo pela escala
    const ka = _15a ? 0 : 1, ms = ka ? anjosNaColuna(t, 'jesus', ka, P_) : [];   // (o tamanho é sempre o mesmo, do corte ao corte)
    _anjos145 = { k: 'jesus', ms, ka };
    if (!_15a) _grupo = { nome: 'os três', ks: ['natanael', 'jesus', 'filipe'], n: 3, cabecas: true };
  } else if (t < 53.8) {
    // ——— 16 · "e fica aquele clima de 'ok, não é só conversa'…": NATANAEL de perto, quieto, sereno de olhos abertos (nada de sorriso), olhando para Jesus; o rosto baixa um
    //      pouco e volta ———
    _cena = '16 clima'; _foco = ['natanael']; _alt = 0.40; _fora = true;
    estr();
    { const al = [NB[0], 1.2, NB[1]]; camMove(t, 50.17, 53.8, pos(al, -28, 4.0, 2.2), pos(al, -24, 3.85, 2.2), al, al, 36); }   // [rev 1] do ALTO e pela esquerda: o silêncio depois da visão (variado dos outros closes)
    const kq = ease(t, 51.0, 51.6) * (1 - ease(t, 52.8, 53.4));
    P_('natanael', ...NB, { e: 'serenoN', look: 0.5, queixo: 0.25 * kq, ...SOLTO_O });
  } else {
    // ——— 17 · "tem encontros que desmontam a gente sem fazer barulho.": os três na estrada, de longe, a câmera se afasta devagar; Jesus e Natanael frente a frente, Filipe ao
    //      lado; nada de efeito: o silêncio do encontro ———
    _cena = '17 encontro'; _foco = ['natanael', 'jesus', 'filipe']; _alt = 0.25; _fora = true;
    estr();
    { const al = [JS[0] - 0.2, 0.9, JS[1] + 0.45]; camMove(t, 53.8, DUR, pos(al, -10, 9.0, 2.0), pos(al, -4, 9.3, 2.2), al, al, 36); }   // [rev 2] com Filipe no lugar do 15: os três a ≥ 5% das bordas (busca)   // do ALTO, pela esquerda: o ARCO dos três no chão (regra 35)
    P_('jesus', ...JS, { e: 'serenoN', look: -0.5, ...SOLTO_O });
    P_('natanael', ...NB, { e: 'serenoN', look: 0.5, ...SOLTO_O });
    P_('filipe', ...FC, { e: 'serenoN', look: -0.4, ...SOLTO_O });   // [rev 1] onde estava no 15 (do outro lado de Jesus)
    _grupo = { nome: 'os três', ks: ['filipe', 'natanael', 'jesus'], n: 3, cabecas: true };
  }
