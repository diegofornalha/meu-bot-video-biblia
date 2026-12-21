  // ——— [150] ajudantes do quadro (só câmera, adereços e poses já aprovadas: nenhum recurso novo de desenho, regra 191) ———
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');          // fala séria: olhos do serenoN, boca falaN (129/133/137/139/148)
  const fT = (a, b) => fala(t, a, b, 'falaTriste', 'sad');         // a súplica / a culpa (132/137/139): boca falaN, nada de raiva
  const fP = (a, b) => fala(t, a, b, 'falaPerplexo', 'perplexo');  // a pergunta (133 rev 1): as sobrancelhas erguidas, a boca falaN — a indignação do bom SEM raiva (A5/R1)
  const fZ = (a, b) => fala(t, a, b, 'falaFalso', 'sorrisoFalso');  // [rev 1] a ZOMBARIA que fala: os olhos do sorriso torto FIXOS (regra 11), a boca abre no riso e fecha no sorriso torto
  const umZ = k => { const A = vai(ZOMBA150, k); return { armL: A.armL, bendL: A.bendL, ...(k > 0.5 ? { dedoE: true } : {}) }; };   // [rev 1] o dedo de quem zomba (ZOMBA_E de 127), pelo caminho aprovado; o dedo só depois da metade do caminho
  const morro = () => { amb('tarde'); semNevoa(); };              // o MORRO no fim da tarde (o céu azul e a luz quente e baixa de 108/139/148: nunca azul→laranja, regra 23)
  const jardim = () => { amb('tarde'); semNevoa(); };             // o JARDIM: o MESMO céu e a mesma luz (o corte morro ↔ jardim sem salto de brilho, regra 15); o paraíso é a LUZ e as flores
  const umB = (P, k, sd) => { const A = vai(P, k), n = sd < 0 ? ['armL', 'bendL'] : ['armR', 'bendR']; return { [n[0]]: A[n[0]], [n[1]]: A[n[1]], ...(k > 0.85 && P.concha ? { concha: P.concha } : {}) }; };
  const peitoK = (k, q = 0) => { const g = gesto({ ...PEITO150, ...ikRamo(-1, 250, 488, -1) }, k); return { armL: g.armL, bendL: g.bendL }; };   // a mão ESQUERDA deitada no peito (pelo caminho aprovado do gesto) (q fica na assinatura: a mão NÃO desce com o queixo — W12, regra 197)
  // o BOM: a esquerda no peito (kp) e a direita com a palma para cima para o lado direito (kd); com a mão no peito a checagem dela fica LIGADA (regras 82/183)
  const bomA = (kp, kd, q = 0) => ({ ...SOLTO_O, ...peitoK(kp, q), ...umB(FALA_PD150, kd, 1) });
  const peito = desde => { _maoPeito = { k: 'bom', desde }; };
  const alE = (A, B, y = 1.0) => [(A[0] + B[0]) / 2, y, (A[1] + B[1]) / 2];
  // as câmeras do morro (todas da ENCOSTA, abaixo da crista: os três contra o céu): os TRÊS (d 9,3–9,6), A DOIS (d 6,3–7,0) e UM (d 3,4–3,6)
  const cTres = (a, b, y0, y1, d0, d1, dy = -1.3) => { const al = alE(BOM, MAU, 1.25); camMove(t, a, b, pos(al, y0, d0, dy), pos(al, y1, d1, dy), al, al, 36); };
  const cDois = (A, B, a, b, y0, y1, d0, d1) => { const al = alE(A, B, 1.1); camMove(t, a, b, pos(al, y0, d0, -0.75), pos(al, y1, d1, -0.75), al, al, 36); };
  const cUm = (P, a, b, y0, y1, d0, d1) => { const al = [P[0], 1.2, P[1]]; camMove(t, a, b, pos(al, y0, d0, -0.45), pos(al, y1, d1, -0.45), al, al, 36); };
  // os três no morro: quem o plano mostra é desenhado (null = fora do quadro, inteiro: a câmera foi escolhida para isso — nada de fatia, regra 6)
  const tres = (pb, pj, pm) => { if (pb) P_('bom', ...BOM, { e: 'serenoN', look: 0, ...SOLTO_O, ...pb }); if (pj) P_('jesus', ...JES, { e: 'serenoN', look: 0, ...SOLTO_O, ...pj }); if (pm) P_('mau', ...MAU, { e: 'serenoN', look: 0, ...SOLTO_O, ...pm }); };
  // a COLUNA de luz do paraíso: as peças alongadas 'p' (as do feixe de 105/110/148) empilhadas do chão até fora do quadro, ATRÁS dos dois; glowSemChao apara a de baixo no chão
  const colunaParaiso = (f = 1) => { const ms = []; for (const dx of COL150.faixas) for (let i = 0; i < COL150.n; i++) { const m = glowT('p', POCA150.c[0] + dx, COL150.y0 + i * COL150.passo, COL150.z, COL150.larg, COL150.o * f, COL150.alto);
      if (m) { m.userData.reino = true; m.userData.paraiso = true; m.userData.feixe = 'largo'; m.userData.luzDe = 'paraiso'; ms.push(m); } }
    glowSemChao(); return ms; };
  const CL = (o, k = 'bom') => { contraluzDe(k, o * CL_F); glowSemChao(); glowSemTopo150(k); };   // o contraluz ATRÁS dos ombros (regra 128), aparado na crista (sem borda dura no chão) e [rev 1 · regra 13] na linha das orelhas (nada sobre a cabeça)
  const JP = { look: -0.55, cabeca: -3, ...SOLTO_O };               // Jesus olhando para o bom (à esquerda)

  if (t < 2.95) {
    // ——— 01 · "tem um criminoso ali na cruz, do lado de jesus,": o ALTO DO MORRO no fim da tarde, os três contra o céu; os TRÊS de pé, sérios e serenos (nenhuma cruz
    //      no quadro); o BOM (à esquerda) vira o rosto para JESUS, ao lado dele ("do lado de jesus") ———
    _cena = '01 morro'; _foco = ['bom', 'jesus', 'mau']; _alt = 0.25; _fora = true;
    morro(); cTres(0, 2.95, 3, 1, 9.6, 9.3);
    const kl = ease(t, ...LADO01);
    tres({ e: 'sad', look: lerp(-0.1, 0.5, kl), cabeca: 3 * kl }, { look: 0.1, queixo: 0.12 }, { look: 0.25 });
    _grupo = { nome: 'os três', ks: ['bom', 'jesus', 'mau'], n: 3, cabecas: true };
  } else if (t < 5.40) {
    // ——— 02 · "já condenado e só esperando o fim, sabe?": o BOM de perto, sério e triste (sem dor), o olhar BAIXA devagar (esperando) ———
    _cena = '02 espera'; _foco = ['bom']; _alt = 0.40; _fora = true;
    morro(); cUm(BOM, 2.95, 5.40, -10, -8, 3.6, 3.45);
    const kb = ease(t, ...BAIXA02);
    tres({ e: 'sad', look: lerp(0.5, -0.1, kb), cabeca: lerp(3, 0, kb), queixo: 0.3 * kb }, null, null);
  } else if (t < 8.25) {
    // ——— 03 · "do nada o outro criminoso, pendurado do outro lado,": JESUS e o OUTRO (à direita de Jesus); o outro VIRA o rosto para Jesus ———
    _cena = '03 outro'; _foco = ['jesus', 'mau']; _alt = 0.30; _fora = true;
    morro(); cDois(JES, MAU, 5.40, 8.25, 6, 4, 6.9, 6.7);
    const kv = ease(t, ...VIRA03);
    tres(null, { look: 0.1, queixo: 0.12 }, { look: lerp(0.25, -0.5, kv), cabeca: -3 * kv });
    _grupo = { nome: 'os dois', ks: ['jesus', 'mau'], n: 2, cabecas: true };
  } else if (t < 9.90) {
    // ——— 04 · "começa a provocar e manda:": o OUTRO de perto; o SORRISO TORTO (sorrisoFalso: zombaria sem raiva), a cabeça vai para TRÁS com o queixo erguido, e o DEDO
    //      aponta JESUS (à esquerda) à altura do peito — [rev 1] era a palma para cima (o gesto de Jesus) ———
    _cena = '04 provoca'; _foco = ['mau']; _alt = 0.40; _fora = true;
    morro(); cUm(MAU, 8.25, 9.90, 8, 6, 3.6, 3.45);
    const kp = ease(t, ...PALMA04), kt = ease(t, ...TRAS04);
    tres(null, null, { e: t < ZOMBA04 ? 'serenoN' : 'sorrisoFalso', look: -0.5, cabeca: lerp(-3, ZB_CAB, kt), ergue: ZB_ERGUE * kt, ...SOLTO_O, ...umZ(kp) });
    _zomba150 = { k: 'mau', alvo: 'jesus', sd: -1, desde: ZOMBA04, firme: PALMA04[1] };
  } else if (t < 13.45) {
    // ——— 05 · "'ué, você não é o cristo? se salva aí e salva a gente também'.": os DOIS; o outro FALA caçoando: o rosto do SORRISO TORTO o plano inteiro (falaFalso ↔
    //      sorrisoFalso, os mesmos olhos: regra 11, nada de raiva), a cabeça para TRÁS, o queixo erguido e o DEDO apontando Jesus; JESUS calado, sereno, o rosto um pouco baixo ———
    _cena = '05 zomba'; _foco = ['jesus', 'mau']; _alt = 0.30; _fora = true;
    morro(); cDois(JES, MAU, 9.90, 13.45, -4, -2, 6.6, 6.4);
    tres(null, { look: 0.15, queixo: 0.15 }, { e: t < 9.95 ? 'sorrisoFalso' : fZ(9.95, 13.18), look: -0.5, cabeca: ZB_CAB, ergue: ZB_ERGUE, ...SOLTO_O, ...umZ(1) });
    _zomba150 = { k: 'mau', alvo: 'jesus', sd: -1, desde: 9.90, firme: 9.90 };
    _grupo = { nome: 'os dois', ks: ['jesus', 'mau'], n: 2, cabecas: true };
  } else if (t < 16.40) {
    // ——— 06 · "aí esse criminoso aqui vira a cara, indignado,": o BOM de perto; a cabeça e as pupilas VIRAM para a direita (para o outro: regra 131) e o rosto fica
    //      INDIGNADO (as sobrancelhas erguidas do perplexo: nunca raiva, A5/R1) ———
    _cena = '06 vira'; _foco = ['bom']; _alt = 0.40; _fora = true;
    morro(); cUm(BOM, 13.45, 16.40, -14, -12, 3.6, 3.45);
    const kv = ease(t, ...VIRA06);
    tres({ e: t < INDIG06 ? 'sad' : 'perplexo', look: lerp(-0.1, 0.6, kv), cabeca: 3 * kv, queixo: 0.3 * (1 - kv) }, null, null);
    _vira150 = { k: 'bom', a: VIRA06[0], b: VIRA06[1] + 0.3, dir: 1, rosto: 'duvida' };   // (dir +1: para a direita da tela, o outro; o rosto indignado SEM raiva = a família 'duvida' do perplexo)
  } else if (t < 19.50) {
    // ——— 07 · "e corta na hora: 'pera… você nem teme a deus?": os TRÊS; o bom FALA para o outro, por cima de Jesus, com a palma para cima estendida para ele ("você") ———
    _cena = '07 corta'; _foco = ['bom', 'jesus', 'mau']; _alt = 0.25; _fora = true;
    morro(); cTres(16.40, 19.50, -3, -1, 9.6, 9.35);
    const kp = ease(t, ...PALMA07);
    tres({ e: t < 17.46 ? 'perplexo' : fP(17.46, 19.31), look: 0.6, cabeca: 3, ...bomA(0, kp) }, { look: 0.15, queixo: 0.15 }, { e: 'sorrisoFalso', look: -0.5, cabeca: -3 });
    _tu150 = { k: 'bom', alvo: 'mau', sd: 1, desde: PALMA07[1] };
    _grupo = { nome: 'os três', ks: ['bom', 'jesus', 'mau'], n: 3, cabecas: true };
  } else if (t < 22.45) {
    // ——— 08 · "a gente tá aqui pagando o que fez, mas ele não fez nada'.": o BOM e JESUS; a palma recolhe, a mão ESQUERDA DEITADA no peito ("a gente"), o rosto de
    //      culpa (sobrancelhas tristes); em "ele" a palma DIREITA se abre para cima para JESUS ———
    _cena = '08 culpa'; _foco = ['bom', 'jesus']; _alt = 0.30; _fora = true;
    morro(); cDois(BOM, JES, 19.50, 22.45, -6, -4, 6.7, 6.5);
    const kd = 1 - ease(t, ...SOLTA08) + ease(t, ...ELE08), kp = ease(t, ...PEITO08), kv = ease(t, ...SOLTA08);
    tres({ e: t < 19.66 ? 'perplexo' : fT(19.66, 22.22), look: lerp(0.6, 0.45, kv), cabeca: lerp(3, 2, kv), ...bomA(kp, kd) }, { look: -0.3, cabeca: -2, queixo: 0.1 }, null);
    peito(PEITO08[1]);
    if (t >= ELE08[1]) _tu150 = { k: 'bom', alvo: 'jesus', sd: 1, desde: ELE08[1] };
    _grupo = { nome: 'os dois', ks: ['bom', 'jesus'], n: 2, cabecas: true };
  } else if (t < 24.15) {
    // ——— 09 · "ele fica quieto um segundo,": o BOM de perto, calado; a palma recolhe e o rosto BAIXA (a mão esquerda continua no peito) ———
    _cena = '09 quieto'; _foco = ['bom']; _alt = 0.40; _fora = true;
    morro(); cUm(BOM, 22.45, 24.15, 10, 8, 3.6, 3.45);
    const kr = ease(t, ...RECOLHE09), kq = ease(t, ...QUIETO09);
    tres({ e: 'sad', look: lerp(0.45, -0.1, kq), cabeca: lerp(2, 0, kq), queixo: 0.2 * kq, ...bomA(1, 1 - kr) }, null, null);
    peito(22.45);
  } else if (t < 29.45) {
    // ——— 10 · "olha pra jesus e solta bem simples: 'jesus, lembra de mim quando você entrar no teu reino'.": o BOM e JESUS num plano CONTÍNUO (a câmera se aproxima);
    //      a cabeça do bom SOBE e as pupilas viram para Jesus (regra 131); depois ele PEDE, a mão no peito ("de mim"), a boca da súplica (falaTriste: nunca o sorriso do talk) ———
    _cena = '10 lembra'; _foco = ['bom', 'jesus']; _alt = 0.30; _fora = true;
    morro(); cDois(BOM, JES, 24.15, 29.45, -8, 4, 7.0, 6.3);
    const ko = ease(t, ...OLHA10);
    tres({ e: t < 26.60 ? 'sad' : fT(26.60, 29.18), look: lerp(-0.1, 0.55, ko), cabeca: 3 * ko, queixo: 0.12 * (1 - ko), ...bomA(1, 0) }, { look: lerp(-0.3, -0.5, ko), cabeca: -2 }, null);
    peito(24.15);
    _olha150 = { k: 'bom', a: OLHA10[0], b: OLHA10[1] + 0.3, dir: 1 };   // (dir +1: Jesus à direita dele)
    _grupo = { nome: 'os dois', ks: ['bom', 'jesus'], n: 2, cabecas: true };
  } else if (t < 32.05) {
    // ——— 12 · "na mesma hora, jesus responde sem enrolar:": JESUS de perto; VIRA o rosto para o bom (à esquerda) e abre a palma ESQUERDA para cima para ele ———
    _cena = '12 responde'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    morro(); cUm([JES[0] - 0.1, JES[1]], 29.45, 32.05, 10, 8, 3.6, 3.45);
    const kv = ease(t, ...VIRA12), kp = ease(t, ...PALMA12);
    tres(null, { look: lerp(-0.45, -0.55, kv), cabeca: lerp(-2, -3, kv), ...SOLTO_O, ...umB(FALA_PE150, kp, -1) }, null);
  } else if (t < 34.22) {
    // ——— 13 · "'de verdade: hoje você vai estar": JESUS e o BOM; Jesus FALA com a palma para cima estendida para ele ("você": regra 58); o rosto do bom se ILUMINA ———
    _cena = '13 hoje'; _foco = ['bom', 'jesus']; _alt = 0.30; _fora = true;
    morro(); cDois(BOM, JES, 32.05, 34.22, -4, -2, 6.5, 6.3);
    tres({ e: t < ALEGRA13 ? 'sad' : 'alegre', look: 0.55, cabeca: 3, ...bomA(1, 0) }, { ...JP, e: t < 32.16 ? 'serenoN' : fN(32.16, 34.26), ...umB(FALA_PE150, 1, -1) }, null);
    peito(32.05);
    _tu150 = { k: 'jesus', alvo: 'bom', sd: -1, desde: 32.05 };
    _grupo = { nome: 'os dois', ks: ['bom', 'jesus'], n: 2, cabecas: true };
  } else if (t < 36.00) {
    // ——— 14 · "comigo no paraíso'.": o JARDIM (luz e jardim: o paraíso só como LUZ — a poça no chão e a coluna larga que desce de fora do quadro, atrás dos dois;
    //      nada de disco, sol ou auréola); o bom e Jesus lado a lado DENTRO da luz, o bom sorrindo com a mão no peito, Jesus com a palma para ele ———
    _cena = '14 paraiso'; _foco = ['bom', 'jesus']; _alt = 0.30; _fora = true;
    jardim();
    { const al = alE(PBOM, PJES, 1.1); camMove(t, 34.22, 36.00, pos(al, 4, 7.8, 0.5), pos(al, 2, 7.5, 0.5), al, al, 36); }
    const kb = 1 - ease(t, ...BAIXA14);
    P_('bom', ...PBOM, { e: 'alegre', look: 0.55, cabeca: 3, ...bomA(kb, 0) });
    P_('jesus', ...PJES, { ...JP, e: t < 34.26 ? 'serenoN' : fN(34.26, 35.25), ...umB(FALA_PE150, 1, -1) });
    peito(t < BAIXA14[0] ? 34.22 : 1e9);   // (na descida a checagem do peito sai, como na subida do 08: desde = fim da subida)
    POCA_H.position.set(POCA150.c[0], 0.045, POCA150.c[1]); POCA_H.scale.set(POCA150.sx, POCA150.sy, 1); POCA_H.visible = true; POCA_H.material.opacity = 0.8;
    colunaParaiso(0.6);
    _paraiso = { ks: ['bom', 'jesus'] };
    _grupo = { nome: 'os dois', ks: ['bom', 'jesus'], n: 2, cabecas: true };
  } else if (t < 38.35) {
    // ——— 15 · "e fica esse contraste absurdo no ar:": de volta ao MORRO, os TRÊS; o bom sereno olhando para Jesus, a mão no peito; o outro com o ROSTO VIRADO para longe,
    //      o sorriso torto (o contraste); a palma de Jesus recolhe ———
    _cena = '15 contraste'; _foco = ['bom', 'jesus', 'mau']; _alt = 0.25; _fora = true;
    morro(); cTres(36.00, 38.35, 0, 0, 9.6, 9.35);
    const kr = ease(t, ...RECOLHE15);
    tres({ e: 'alegre', look: 0.55, cabeca: 3, ...SOLTO_O }, { ...JP, ...umB(FALA_PE150, 1 - kr, -1) }, { e: 'sorrisoFalso', look: 0.5, cabeca: 3, ergue: 0.12 });
    _grupo = { nome: 'os três', ks: ['bom', 'jesus', 'mau'], n: 3, cabecas: true };
  } else if (t < 39.90) {
    // ——— 16 · "um insultando até o fim,": o OUTRO de perto; as pupilas viram para Jesus, a cabeça CONTINUA para trás (o queixo sobe mais) e ele caçoa com o rosto do
    //      SORRISO TORTO (falaFalso ↔ sorrisoFalso: sem raiva) e o DEDO apontando Jesus — [rev 1] era o falaPerplexo com a palma ———
    _cena = '16 insulta'; _foco = ['mau']; _alt = 0.40; _fora = true;
    morro(); cUm(MAU, 38.35, 39.90, 14, 12, 3.6, 3.45);
    const kv = ease(t, ...VIRA16), kp = ease(t, ...PALMA16);
    tres(null, null, { e: t < 38.43 ? 'sorrisoFalso' : fZ(38.43, 39.81), look: lerp(0.5, -0.5, kv), cabeca: lerp(3, ZB_CAB, kv), ergue: lerp(0.12, ZB_ERGUE, kv), ...SOLTO_O, ...umZ(kp) });
    _zomba150 = { k: 'mau', alvo: 'jesus', sd: -1, desde: 38.35, firme: PALMA16[1] };
  } else if (t < 42.95) {
    // ——— 17 · "e o outro reconhecendo a própria culpa e sendo acolhido ali,": o BOM e JESUS; a mão no peito, o rosto BAIXA de culpa ("culpa"); Jesus abre a palma
    //      para ele e a LUZ cresce ATRÁS dos ombros do bom (o contraluz: "acolhido"); o rosto dele se ergue e sorri ———
    _cena = '17 acolhido'; _foco = ['bom', 'jesus']; _alt = 0.30; _fora = true;
    morro(); cDois(BOM, JES, 39.90, 42.95, -8, -6, 6.8, 6.5);
    const kc = ease(t, ...CULPA17), ka = ease(t, ...ACOLHE17), kp = ease(t, ...PALMA17), kq = ease(t, ...PEITO17);
    tres({ e: t < 40.30 ? 'alegre' : t < ALEGRA17 ? 'sad' : 'alegre', look: lerp(0.55, -0.1, kc * (1 - ka)), cabeca: lerp(3, 0, kc * (1 - ka)), ...bomA(kq, 0) },
      { ...JP, ...umB(FALA_PE150, kp, -1) }, null);
    peito(PEITO17[1]);
    CL(0.25 + 0.75 * ka);
    _acolhe150 = { k: 'bom', a: ACOLHE17[0], b: ACOLHE17[1] };
    if (ka >= 0.999) _luzMente = { ks: ['bom'] };
    _grupo = { nome: 'os dois', ks: ['bom', 'jesus'], n: 2, cabecas: true };
  } else if (t < 44.25) {
    // ——— 18 · "no último respiro.": o BOM de perto, sereno e sorrindo de olhos abertos, a mão no peito, a luz ATRÁS dos ombros (a mesma do 17) ———
    _cena = '18 respiro'; _foco = ['bom']; _alt = 0.40; _fora = true;
    morro(); cUm(BOM, 42.95, 44.25, 12, 10, 3.6, 3.45);
    const kb = Math.pow(1 - clamp((t - BAIXA18[0]) / (BAIXA18[1] - BAIXA18[0])), 2.5);   // (o fim do caminho do gesto, k → 0, é o trecho rápido: a potência freia ali — o ease dava salto de 5%)
    tres({ e: 'alegre', look: 0.55, cabeca: 3, ...bomA(kb, 0) }, null, null);
    peito(t < BAIXA18[0] ? 42.95 : 1e9);
    CL(1);
    _luzMente = { ks: ['bom'] };
  } else if (t < 46.40) {
    // ——— 19 · "tipo… no meio da pior cena,": o MORRO aberto contra o céu, os três de pé (o outro de rosto virado, o bom olhando para Jesus); SEM luz atrás dele: a luz volta no 20, em "muda" ———
    _cena = '19 cena'; _foco = ['bom', 'jesus', 'mau']; _alt = 0.25; _fora = true;
    morro(); cTres(44.25, 46.40, 4, 2, 9.35, 9.6, -1.5);
    tres({ e: 'alegre', look: 0.55, cabeca: 3, ...SOLTO_O }, { ...JP, ...umB(FALA_PE150, 1, -1) }, { e: 'sorrisoFalso', look: 0.5, cabeca: 3, ergue: 0.12 });
    _grupo = { nome: 'os três', ks: ['bom', 'jesus', 'mau'], n: 3, cabecas: true };
  } else {
    // ——— 20 · "uma frase muda tudo.": o BOM e JESUS; em "muda" a LUZ atrás do bom CRESCE (o contraluz atrás dos ombros), ele sorri olhando para Jesus ———
    _cena = '20 muda'; _foco = ['bom', 'jesus']; _alt = 0.30; _fora = true;
    morro(); cDois(BOM, JES, 46.40, DUR, 6, 4, 6.8, 6.4);
    const km = ease(t, ...MUDA20);
    tres({ e: 'alegre', look: 0.55, cabeca: 3, ...SOLTO_O }, { ...JP, ...umB(FALA_PE150, 1, -1) }, null);
    CL(0.2 + 0.8 * km);   // (a luz começa fraca e CRESCE em "muda": a MD mede a subida; SÓ o contraluz, como no 17/18 — com a luz atrás do peito somada o branco estourava junto ao céu, ceu.mjs: 49 quadros)
    _muda150 = { k: 'bom', a: MUDA20[0], b: MUDA20[1] };
    if (km >= 0.999) _luzMente = { ks: ['bom'] };
    _grupo = { nome: 'os dois', ks: ['bom', 'jesus'], n: 2, cabecas: true };
  }
