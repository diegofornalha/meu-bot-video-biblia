  // efeitos presos a cartões são POSTOS no fim de cada plano, DEPOIS do P_ do quadro (W11 / regra 198)
  const quarto = () => { _fora = false; MESA_G.visible = false; amb('quarto167'); };   // o quarto de Paulo À NOITE (paredes altas: nada de céu, regra 89)
  _ceuLugar = 'cafar';
  const rua = (a = 'cafar') => { amb(a); _ceuLugar = a; };
  // [164 r1 · regra 71] erguem o ROSTO para a luz que desce do ALTO (a cabeça, com as pupilas no centro): amp × 26 px do desenho
  const up = (lk, ku, amp = 1.8) => ({ e: 'alegre', look: lerp(lk, 0, ku), ergue: amp * ku, cima: 0.25 * ku });
  const VOCE = { ...SOLTO_O, ...ikBaixo(1, 445, 575), concha: 'd' };   // o gesto de "você" (regra 58): a palma da DIREITA para cima, o cotovelo baixo
  // [167] o andar com o passo inteiro: a fase da perna começa e termina em 0 (sem salto da perna ao parar: regra 2); f = m·π / duração
  const anda167 = (t, a, b, m) => { const f = m * Math.PI / (b - a); return t > a && t < b ? passo(t, f, -a * f) : {}; };
  let _contraK = 0, _contraQuem = 'paulo';
  if (t < 2.68) {
    // ——— 01 · "paulo tá ali escrevendo pros tessalonicenses,": o QUARTO à noite, a lamparina acesa; PAULO de pé na escrivaninha ESCREVE com a PENA
    //      (traços curtos na folha em branco: nenhuma letra), os olhos na folha; a câmera se aproxima ———
    _cena = '01 escreve'; _foco = ['paulo']; _alt = 0.40; quarto();
    closeA([PQ[0] + 0.05, PQ[1]], 0, 2.68, -14, -10, 4.5, 4.25, 1.1, 34);
    P_('paulo', ...PQ, paulo({ e: 'serenoN', look: 0.5, queixo: 0.3, ...escrevePose(t) })); penaNaMao(); lamparina();
  } else if (t < 5.58) {
    // ——— 02 · "e o clima tá meio pesado porque tem gente morrendo": a RUA de dia; a FILHA do avô ao lado do BANCO VAZIO dele (o manto azul DOBRADO e um raminho
    //      de flores: a ausência, sem caixão, corpo ou túmulo); ela olha o banco e, em "morrendo" (5,00), BAIXA a cabeça, triste ———
    _cena = '02 vazio'; _foco = ['a1']; _alt = 0.25; rua(); bancoAvo();
    const al = [(VAZIO.a1[0] + BANCO_AP[0]) / 2 + 0.12, 1.0, -0.2]; camMove(t, 2.68, 5.58, pos(al, -10, 6.5, -0.25), pos(al, -7, 6.2, -0.25), al, al, 38);
    const kl = ease(t, 3.0, 3.5), kb = ease(t, 4.75, 5.25);
    P_('a1', ...VAZIO.a1, { e: 'sad', look: 0.55 * kl, cabeca: 4 * kl, queixo: 0.35 * kb });
    _obj = ['o banco vazio', [BANCO_A]]; _objMin = 0.10;
  } else if (t < 8.70) {
    // ——— 03 · "e o pessoal fica sem chão, achando que acabou tudo.": três da comunidade, tristes; em "sem chão" (6,40) os ombros e as cabeças CAEM (o queixo desce) ———
    _cena = '03 sem chao'; _foco = ['anc2', 'servo', 'd1']; _alt = 0.25; rua();
    const al = [RX, 1.0, 0.1]; camMove(t, 5.58, 8.70, pos(al, 8, 7.0, 0.5), pos(al, 5, 6.8, 0.5), al, al, 40);
    const kc = ease(t, 6.3, 6.8), kt = ease(t, 7.3, 7.8);
    grp(SEMCHAO, { anc2: { e: 'sad', look: 0.3, queixo: 0.35 * kc, cabeca: -3 * kc }, servo: { e: 'sad', look: 0, queixo: 0.4 * kc + 0.1 * kt }, d1: { e: 'sad', look: -0.3, queixo: 0.35 * kc, cabeca: 3 * kc } });
    _grupo = { nome: 'pessoal', ks: ['anc2', 'servo', 'd1'], n: 3 };
  } else if (t < 13.42) {
    // ——— 04 · "aí ele chega bem direto e manda: 'não fica na ignorância sobre os que dormem, não;": Paulo; em "chega" (9,08) leva a PENA ao tinteiro, VIRA o rosto
    //      para nós e fala, firme e calmo; em "não;" (12,88) BALANÇA a cabeça (o "não") ———
    _cena = '04 chega'; _foco = ['paulo']; _alt = 0.40; quarto();
    closeA([PQ[0] + 0.12, PQ[1]], 8.70, 13.42, 8, 3, 4.0, 3.4, 1.3, 34);
    const Pm = t < 9.0 ? escrevePose(t) : t < 9.5 ? rumoTinteiro(t, 9.0, 9.42) : voltaDoTinteiro(t, 9.5, 10.1);
    const kn = ease(t, 12.82, 12.97) * (1 - ease(t, 13.2, 13.38));
    P_('paulo', ...PQ, paulo({ e: t < 10.1 ? 'serenoN' : fC(10.16, 13.40), look: 0.5 * (1 - ease(t, 9.05, 9.45)), queixo: 0.3 * (1 - ease(t, 9.05, 9.45)), nega: 9 * Math.sin((t - 12.85) * 14) * kn, ...Pm }));
    penaEntra(ease(t, 9.40, 9.54));
    _falam.push('paulo'); lamparina();
  } else if (t < 16.34) {
    // ——— 05 · "não se entristece como quem não tem esperança." (o MOMENTO-TÍTULO): a filha do avô, triste; o ancião da comunidade POUSA a mão no ombro dela em "entristece"
    //      (13,76: maoOmbro de 088/164, aprovada) e ela ERGUE o rosto para ele e sorri um pouco em "esperança" (15,28) ———
    _cena = '05 consolo'; _foco = ['a1', 'anc2']; _alt = 0.40; rua();
    const al = [(CONS.a1[0] + CONS.anc2[0]) / 2 - 0.05, 1.05, -0.05]; camMove(t, 13.42, 16.34, pos(al, 6, 5.3, 0.55), pos(al, 3, 5.1, 0.55), al, al, 38);
    const ko = ease(t, 13.55, 14.0), ku = ease(t, 15.0, 15.45);
    poe('a1', ...CONS.a1); poe('anc2', ...CONS.anc2);
    P_('a1', ...CONS.a1, { e: t < 15.1 ? 'sad' : 'alegre', look: 0.45 * ku, queixo: 0.3 * (1 - ku), cabeca: 3 * ku, ergue: 0.5 * ku });
    P_('anc2', ...CONS.anc2, { e: 'ternura', look: -0.4, cabeca: -4 * ko, ...SOLTO_O, ...(ko > 0 ? maoOmbro('anc2', 'a1', -1, ko, 0, 10) : {}) });
    _toques = [['anc2', 'a1']];
  } else if (t < 17.90) {
    // ——— 06 · "e ele: 'se a gente crê": Paulo de perto, do outro lado; ergue o rosto e fala ———
    _cena = '06 e ele'; _foco = ['paulo']; _alt = 0.40; quarto();
    closeA(PQ, 16.34, 17.90, -12, -9, 3.3, 3.15, 1.36, 34);
    P_('paulo', ...PQ, paulo({ e: fC(16.52, 17.88), look: 0, ergue: 0.25 * ease(t, 16.6, 16.95) }));
    _falam.push('paulo'); penaNoTinteiro(); lamparina();
  } else if (t < 19.74) {
    // ——— 07 · "que jesus morreu e ressuscitou,": JESUS de perto, a cabeça BAIXA e o olhar no chão (o "morreu", sem cruz, sem túmulo, sem sangue); em "ressuscitou" (18,84)
    //      a LUZ do Pai chega por trás dele (contraluz, regra 128), ele ERGUE o rosto para o alto e ABRE as mãos, alegre: vivo ———
    _cena = '07 ressuscitou'; _foco = ['jesus']; _alt = 0.40; rua(); _luzPlano = true;
    // [167 · revisão r1, bloqueante 2] o MORRO DA CRUZ VAZIA: lá atrás, no alto do morro, a cruz vazia (a morte, de longe: regra 20); Jesus de pé no capim,
    //   de OLHOS FECHADOS e cabeça baixa ("morreu", 18,24); em "ressuscitou" (18,84) a luz do Pai chega por trás dele, ele ABRE os olhos, ERGUE o rosto e abre as mãos
    const al = [JES7[0], 1.3, JES7[1]]; camMove(t, 17.90, 19.74, pos(al, 10, 3.6, -0.55), pos(al, 10, 3.4, -0.55), al, al, 40);
    const ku = ease(t, 18.7, 19.1), ka = ease(t, 18.85, 19.3);
    P_('jesus', ...JES7, { e: t < 18.80 ? 'reverente' : 'alegre', blink: false, look: 0, queixo: 0.4 * (1 - ku), ergue: 1.8 * ku, cima: 0.25 * ku, ...reta(SOLTO_O, CONCHA_J, ka) });
    _contraK = ease(t, 18.6, 19.1); _contraQuem = ['jesus'];
    _olhaLuz = { k: 'jesus', a: 19.1, b: 19.7, min: 0.15 }; _luzGrupo = { ks: ['jesus'], a: 19.1, b: 19.7, min: 40 };
  } else if (t < 22.78) {
    // ——— 08 · "então deus também vai trazer com jesus quem já dormiu",": JESUS e o AVÔ (o manto azul do banco do 02) ANDAM JUNTOS da esquerda para a direita, na luz
    //      (o contraluz atrás dos dois), Jesus com a palma estendida para ele ("vem comigo"); a câmera parada (regra 10: cruzam ≥ 1/3 da largura) ———
    _cena = '08 trazer'; _foco = ['jesus', 'velho']; _alt = 0.25; rua(); _luzPlano = true;
    const xa = TRAZ_X0, xb = TRAZ_X1, kx = clamp((t - 19.95) / 2.4), xj = lerp(xa, xb, kx), xv = xj + TRAZ_SEP;
    const al = [(TRAZ_X0 + TRAZ_X1) / 2 + TRAZ_SEP / 2, 1.05, TRAZ_Z - 0.12]; camAt(pos(al, 4, 9.0, 0.5), al, 40);
    const W8 = anda167(t, 19.95, 22.35, 5), km = ease(t, 19.76, 20.2);   // [regra 81] Jesus entra com as mãos ABERTAS (como acabou o 07) e a direita vai ao ombro do avô
    poe('jesus', xj, TRAZ_Z); poe('velho', xv, TRAZ_Z - 0.25);
    P_('velho', xv, TRAZ_Z - 0.25, { e: 'alegre', look: -0.35, cabeca: -3, ...SOLTO_O, ...ikBaixo(-1, 118, 675), ...ikBaixo(1, 492, 672), ...W8 });   // as mãos um pouco para fora da faixa clara (o contraluz deixa a faixa da cor da barba: regra 199)
    P_('jesus', xj, TRAZ_Z, { e: 'alegre', look: 0.4, cabeca: 3, ...W8, ...reta(CONCHA_J, { ...SOLTO_O, ...ikBaixo(1, 450, 590) }, km), concha: km < 0.5 ? true : 'd' });   // a esquerda desce, a DIREITA fica estendida para ele com a palma para cima (o "vem comigo", regra 58)
    _contraK = 0.8; _contraQuem = ['jesus', 'velho'];
  } else if (t < 25.54) {
    // ——— 09 · "tipo assim, não é fim, é espera.": o CREPÚSCULO; a filha do avô SEGURA a LAMPARINA acesa com as duas mãos (a esperança que espera);
    //      em "espera" (24,68) ela ergue o rosto, serena, e sorri ———
    _cena = '09 espera'; _foco = ['a1']; _alt = 0.40; rua('crepusculo164');
    closeA(ESPERA_P, 22.78, 25.54, 8, 6, 2.7, 2.55, 1.25, 38, -0.1);
    const ku = ease(t, 24.3, 24.75);
    P_('a1', ...ESPERA_P, { e: t < 24.4 ? 'serenoN' : 'alegre', look: 0, ergue: 1.2 * ku, cima: 0.15 * ku, ...lampaPose(1) });
    lampadaNasMaos('a1'); estrelas113(t, ease(t, 22.9, 24.2), 0.72);   // as primeiras estrelas no crepúsculo (a noite que ainda não acabou: a espera)
  } else if (t < 28.44) {
    // ——— 10 · "e ele ainda corta a ansiedade de quem tá vivo agora:": Paulo de perto, do outro lado; fala com calma ———
    _cena = '10 corta'; _foco = ['paulo']; _alt = 0.40; quarto();
    closeA(PQ, 25.54, 28.44, 14, 11, 3.4, 3.3, 1.3, 34);
    P_('paulo', ...PQ, paulo({ e: fC(25.64, 28.40), look: 0, ergue: 0.2, cabeca: 3 * ease(t, 26.1, 26.5) }));
    _falam.push('paulo'); penaNoTinteiro(); lamparina();
  } else if (t < 31.32) {
    // ——— 11 · "'pera, a gente que ficar vivo até a vinda do senhor": três da comunidade, VIVOS, na rua; em "vinda" (30,48) ERGUEM o rosto para o céu, esperando
    //      (o céu ainda sem luz: a vinda é depois) ———
    _cena = '11 vivos'; _foco = ['d1', 'servo', 'am1']; _alt = 0.30; rua();
    const al = [RX, 1.2, 0.1]; camMove(t, 28.44, 31.32, pos(al, -8, 6.4, -0.6), pos(al, -6, 6.2, -0.6), al, al, 44);
    const ku = ease(t, 30.2, 30.7);
    grp(VIVOS, { d1: { e: 'alegre', look: lerp(0.3, 0, ku), ergue: 1.2 * ku, cima: 0.2 * ku }, servo: { e: 'alegre', look: 0, ergue: 1.2 * ku, cima: 0.2 * ku }, am1: { e: 'alegre', look: lerp(-0.3, 0, ku), ergue: 1.2 * ku, cima: 0.2 * ku } });
    _grupo = { nome: 'a gente', ks: ['d1', 'servo', 'am1'], n: 3 };
  } else if (t < 33.50) {
    // ——— 12 · "não passa na frente deles, tá?": o rapaz VEM andando (da esquerda) e PARA atrás do avô (que está na luz, o contraluz atrás dele), sem passar
    //      à frente; em "deles" (32,40) estende a PALMA para cima para o avô (o "você primeiro", regra 58); o avô olha para ele e sorri. Câmera parada ———
    _cena = '12 nao passa'; _foco = ['servo', 'velho']; _alt = 0.25; rua(); _luzPlano = true;
    const al = [(PASSA_S0 + PASSA_V[0]) / 2 + 0.1, 1.0, 0.1]; camAt(pos(al, -4, 9.0, 0.5), [al[0], al[1] + 0.9, al[2]], 40);   // [r2 · C1] a câmera no mesmo lugar, só INCLINADA para cima: as cabeças ~260 px mais BAIXAS na tela que as do 11 (o rapaz continua: o avô não cai onde estava am1)
    const xs = lerp(PASSA_S0, PASSA_S1, clamp((t - 31.40) / 1.1)), kv = ease(t, 32.5, 32.95), kl = ease(t, 32.4, 32.8);
    P_('velho', ...PASSA_V, { e: 'alegre', look: -0.5 * kl, cabeca: -3 * kl });
    P_('servo', xs, PASSA_Z, { e: 'alegre', look: 0.4, ...anda167(t, 31.40, 32.50, 2), ...reta(SOLTO_O, VOCE, kv), ...(kv > 0.5 ? { concha: 'd' } : {}) });
    _contraK = 0.7; _contraQuem = ['velho'];
    _passa167 = { k: 'servo', alvo: 'velho', fim: 32.50, x0: PASSA_S0, z: PASSA_Z };   // P1: ele para ATRÁS do avô, depois de andar ≥ 1/3 da largura
  } else if (t < 36.04) {
    // ——— 13 · "a cena que ele descreve é intensa:": Paulo de perto; em "intensa" (34,96) ergue o rosto, maravilhado ———
    _cena = '13 intensa'; _foco = ['paulo']; _alt = 0.40; quarto();
    closeA(PQ, 33.50, 36.04, -20, -17, 3.5, 3.35, 1.25, 34);
    P_('paulo', ...PQ, paulo({ e: t < 34.9 ? fC(33.52, 34.75) : 'alegre', look: 0, ergue: 0.9 * ease(t, 34.85, 35.3), cima: 0.15 * ease(t, 34.85, 35.3) }));
    _falam.push('paulo'); penaNoTinteiro(); lamparina();
  } else if (t < 38.30) {
    // ——— 14 · "o senhor desce do céu com brado,": três na rua; a COLUNA de luz DESCE do alto (o pé dela vem da borda de cima até o chão em "desce", 36,10–36,80;
    //      a poça nasce quando encosta) atrás deles; eles ERGUEM o rosto para ela e, em "brado" (37,60), abrem as mãos ———
    _cena = '14 desce'; _foco = ['a1', 'cana', 'servo']; _alt = 0.25; rua(); _luzPlano = true;
    const al = [RX, 1.25, 0.1]; camMove(t, 36.04, 38.30, pos(al, -5, 7.8, -0.75), pos(al, -3, 7.6, -0.75), al, al, 44);
    const ku = ease(t, 36.2, 36.65);
    grp(DESCE, { a1: { ...up(0.3, ku), ...SOLTO_O }, cana: { ...up(0, ku), ...SOLTO_O }, servo: { ...up(-0.3, ku), ...SOLTO_O } });   // [r2 · regra 85] RECEBER de braços abertos (ABRE167), não o "W"
    _desce167Fim = 36.85; colunaDesce(['a1', 'cana', 'servo'], 'cana', ease(t, 36.10, 36.80), ease(t, 36.06, 36.95));
    _luzGrupo = { ks: ['a1', 'cana', 'servo'], a: 37.0, b: 38.25, min: 40 };
    _grupo = { nome: 'eles', ks: ['a1', 'cana', 'servo'], n: 3 };
  } else if (t < 41.30) {
    // ——— 15 · "voz de arcanjo, trombeta de deus,": as duas de perto, na luz (a coluna atrás de cana); em "voz" (38,32), "trombeta" (39,44) e "deus" (40,16)
    //      uma ONDA de luz dourada nasce da poça e se abre pelo CHÃO (o chamado, sem anjo, sem instrumento, sem letra); elas olham para o alto, maravilhadas ———
    _cena = '15 voz'; _foco = ['a1', 'cana']; _alt = 0.30; rua(); _luzPlano = true;
    const al = [RX - 0.02, 1.2, 0.2], lo = [al[0], al[1] - 0.75, al[2]]; camMove(t, 38.30, 41.30, pos(al, -14, 6.0, -0.55), pos(al, -12, 5.8, -0.55), lo, lo, 44);   // [r2 · C1] a câmera inclinada para BAIXO: as cabeças ~300 px mais altas na tela que as do 14
    const kA = ease(t, 38.35, 38.8); grp(VOZ, { a1: { ...up(0.2, 1), ...ABRE167(kA) }, cana: { ...up(-0.2, 1), ...ABRE167(kA) } });   // [r2 · regra 85] na "voz" as duas abrem as mãos para RECEBER (ABRE167, não o "W")
    luzNoGrupo(['a1', 'cana'], 1, 'cana'); ondasChao(t, POCA_G.position, [38.25, 39.38, 40.10]);
    _luzGrupo = { ks: ['a1', 'cana'], a: 38.35, b: 41.25, min: 40 };
    _grupo = { nome: 'elas', ks: ['a1', 'cana'], n: 2 };
  } else if (t < 44.26) {
    // ——— 16 · "e 'os mortos em cristo ressuscitam primeiro'.": o AVÔ e o outro ancião, DENTRO da luz, de olhos fechados e a cabeça baixa (os que "dormem");
    //      em "ressuscitam" (42,64) ACORDAM: abrem os olhos, erguem o rosto e abrem as mãos, alegres (nada de túmulo, corpo ou caixão) ———
    // [167 · revisão r1, bloqueante 3] o AVÔ (o do banco vazio do 02) DEITADO na padiola, envolto no lençol claro, de olhos fechados (o morto "dormindo", sem
    //   caixão nem túmulo: a padiola aprovada de 135), visto do ALTO; a filha de pé atrás dele, triste, olhando para ele. Em "ressuscitam" (42,64) — e só aí — a LUZ
    //   do Pai desce sobre o peito dele (luzCura + brilhoCama de 110/135), ele ABRE os olhos e SENTA (o tronco gira no quadril: a cabeça sobe ≥ 15% da tela, regras
    //   63/178); a filha se espanta e sorri; em "primeiro" (43,44) ele sorri para ela
    _cena = '16 acordam'; _foco = ['filha']; _alt = 0.30; rua(); _luzPlano = true;
    const al = [PAD16.x + 0.04, 0.95, PAD16.z - 0.3]; camMove(t, 41.30, 44.26, pos(al, 0, 6.9, 2.6), pos(al, 0, 6.8, 2.6), al, al, 38);
    const aberto = t >= 42.62, ks = ease(t, 42.85, 43.35), oL = ease(t, 42.64, 42.95);
    catre({ th: lerp(-1.47, -0.04, ks), p: { e: aberto ? (t < 43.5 ? 'serenoN' : 'alegre') : 'reverente', blink: false, look: aberto ? -0.25 * ease(t, 43.45, 43.8) : 0, ...SOLTO_O }, P: PAD16 }, '#ffffff');
    const kv = ease(t, 42.75, 43.1), kr = ease(t, 43.4, 43.8);
    P_('filha', ...FILHA16, { e: t < 42.8 ? 'sad' : t < 43.4 ? 'perplexo' : 'alegre', look: 0.2, queixo: 0.3 * (1 - kv), ergue: 0.3 * kr, ...SOLTO_O });
    _luzK = oL; brilhoCama(oL);
    _acorda167 = { a: 42.64, b: 43.28, fim: 43.35, luz: oL };
    _obj = ['a padiola do avô', [CAMA2D.m]]; _objMin = 0.10;   // OB: a padiola INTEIRA a ≥ 5% das bordas   // A1: dormindo (olhos fechados) e SEM luz antes da palavra; olhos abertos nela; sentado (a cabeça subiu ≥ 15% da tela) do fim do sentar em diante
  } else if (t < 45.42) {
    // ——— 17 · "depois ele fala:": Paulo de perto, fala ———
    _cena = '17 fala'; _foco = ['paulo']; _alt = 0.40; quarto();
    closeA(PQ, 44.26, 45.42, 6, 3, 4.0, 3.9, 1.3, 34);   // [r2 · regra 15] Paulo um pouco mais aberto (entra mais da parede clara do quarto): o corte da rua clara do 16 não salta de brilho
    P_('paulo', ...PQ, paulo({ e: fC(44.30, 45.38), look: 0, ergue: 0.25 }));
    _falam.push('paulo'); penaNoTinteiro(); lamparina();
  } else if (t < 47.46) {
    // ——— 18 · "'aí nós, os que estiverem vivos,": os três VIVOS na luz que já desceu (a coluna atrás de cana, a poça sob os pés); em "vivos" (46,80) abrem as mãos e sorriem ———
    _cena = '18 nos vivos'; _foco = ['a1', 'cana']; _alt = 0.30; rua(); _luzPlano = true;
    // [167 · revisão r1, bloqueante 1] só as DUAS vivas, nos MESMOS lugares do 19 (a filha à esquerda, a amiga à direita); o lugar do MEIO fica vazio: no 19 é o avô
    //   que chega ali (ninguém "vira" outro no corte: regra C1); a luz do Pai por trás de cada uma (contraluz, regra 128), sem a coluna (ela cairia no lugar vazio)
    const al = [RX, 1.2, 0.1]; camMove(t, 45.42, 47.46, pos(al, 7, 6.3, -0.75), pos(al, 6, 6.15, -0.75), al, al, 44);
    const ka = ease(t, 46.35, 46.85);
    grp(VIVOS18, { a1: { ...up(0.3, 1, 1.2 * ka), ...SOLTO_O }, cana: { ...up(-0.3, 1, 1.2 * ka), ...SOLTO_O } });   // os braços SOLTOS (como no 19: nenhuma pose salta no corte, regra 81)
    _contraK = 1; _contraQuem = ['a1', 'cana'];
    _luzGrupo = { ks: ['a1', 'cana'], a: 45.45, b: 47.4, min: 40 };
    _grupo = { nome: 'nós', ks: ['a1', 'cana'], n: 2 };
  } else if (t < 50.02) {
    // ——— 19 · "somos arrebatados junto com eles nas nuvens,": a filha, o AVÔ e a amiga JUNTOS na luz; em "arrebatados" (47,76) uma NUVEM fofa sob os pés deles
    //      os ERGUE (câmera parada: sobem ≥ 15% da altura da tela); em "junto com eles" (48,64) a filha e o avô se olham, alegres ———
    _cena = '19 nuvem'; _foco = ['a1', 'velho', 'cana']; _alt = 0.25; rua(); _luzPlano = true;
    const al = [RX + 0.05, 2.0, 0.1]; camAt(pos(al, -8, 8.3, -1.6), al, 42);
    const y = NUV_Y * ease(t, 47.70, 48.70), kj = ease(t, 48.55, 48.95);
    grp(NUV, { a1: { ...up(0.3, 1, 1), look: lerp(0.3, 0.5, kj) }, velho: { ...up(0, 1, 1), look: lerp(0, -0.45, kj) }, cana: { ...up(-0.3, 1, 1) } }, {}, (k) => [NUV[k][0], NUV[k][1], y]);
    nuvemSob(RX, 0.15, y, 0.66); Object.assign(_nuvem167, { ks: ['a1', 'velho', 'cana'], fim: 48.70 });   // N1: sobem ≥ 15% da tela, os pés na nuvem, a nuvem inteira no quadro
    luzNoGrupo(['a1', 'velho', 'cana'], 1, 'velho');
    _luzGrupo = { ks: ['a1', 'velho', 'cana'], a: 47.5, b: 49.95, min: 40 };
    _grupo = { nome: 'nós junto com eles', ks: ['a1', 'velho', 'cana'], n: 3 };
  } else if (t < 51.92) {
    // ——— 20 · "pra encontrar o senhor nos ares",": a filha de perto, no alto (a nuvem fica abaixo do quadro); a luz do Senhor por trás dela (contraluz); em "encontrar"
    //      (50,16) ela ERGUE MAIS o rosto para a luz, maravilhada (nenhum rosto de Deus: só a luz) ———
    _cena = '20 encontro'; _foco = ['a1']; _alt = 0.40; rua(); _luzPlano = true;
    closeA([NUV.a1[0], NUV.a1[1]], 50.02, 51.92, 8, 5, 3.2, 3.0, 1.4 + NUV_Y, 40, -0.3);
    const kv = ease(t, 50.05, 50.45);
    P_('a1', NUV.a1[0], NUV.a1[1], { e: 'alegre', look: 0, ergue: lerp(1, 2.3, kv), cima: 0.25, cabeca: -5 * kv, ...SOLTO_O }, NUV_Y);
    _contraK = 1; _contraQuem = ['a1'];
    _olhaLuz = { k: 'a1', a: 50.45, b: 51.88, min: 0.15 }; _luzGrupo = { ks: ['a1'], a: 50.05, b: 51.88, min: 40 };
  } else if (t < 53.92) {
    // ——— 21 · "e pronto, todo mundo junto.": TODOS juntos na luz, no alto (os vivos e os que acordaram), sorrindo; a coluna atrás do do meio ———
    _cena = '21 todos'; _foco = ['a1', 'velho', 'anc1', 'cana']; _alt = 0.25; rua(); _luzPlano = true;
    const al = [RX - 0.04, 1.55 + NUV_Y, 0.1]; camMove(t, 51.92, 53.92, pos(al, 6, 8.7, -1.0), pos(al, 4, 8.5, -1.0), al, al, 42);   // câmera BAIXA: as cabeças acima da muralha (regra 139)
    const kj = ease(t, 52.6, 53.0);
    grp(TODOS, { a1: { e: 'alegre', look: 0.4 }, velho: { e: 'alegre', look: -0.3 }, anc1: { e: 'alegre', look: 0, ergue: 0.6 * kj }, cana: { e: 'alegre', look: -0.4 } }, {}, (k) => [TODOS[k][0], TODOS[k][1], NUV_Y]);
    nuvemSob(RX, 0.12, NUV_Y, 0.74); _nuvem167.ks = ['a1', 'velho', 'anc1', 'cana'];
    luzNoGrupo(['a1', 'velho', 'anc1', 'cana'], 1, 'anc1');
    _luzGrupo = { ks: ['a1', 'velho', 'anc1', 'cana'], a: 51.95, b: 53.88, min: 40 };
    _grupo = { nome: 'todo mundo', ks: ['a1', 'velho', 'anc1', 'cana'], n: 4 };
  } else if (t < 56.44) {
    // ——— 22 · "e ele fecha quase como um abraço:": Paulo escrevendo; em "fecha" (54,24) leva a PENA ao tinteiro, VIRA para nós e a mão vai ao PEITO, sorrindo ———
    _cena = '22 fecha'; _foco = ['paulo']; _alt = 0.40; quarto();
    closeA([PQ[0] + 0.12, PQ[1]], 53.92, 56.44, -8, -5, 4.0, 3.5, 1.3, 34);
    const kf = ease(t, 54.5, 54.9);
    const Pm = { ...(t < 54.25 ? escrevePose(t, 7) : t < 54.75 ? rumoTinteiro(t, 54.25, 54.67, 7) : voltaDoTinteiro(t, 54.75, 55.35)), ...peitoE(t, 55.25) };
    P_('paulo', ...PQ, paulo({ e: t < 55.0 ? 'serenoN' : fA(55.28, 56.40), look: 0.5 * (1 - kf), queixo: 0.25 * (1 - kf), ergue: 0.3 * peitoK113(t, 55.25), ...Pm }));
    penaEntra(ease(t, 54.668, 54.735));
    _falam.push('paulo'); lamparina();
  } else if (t < 59.98) {
    // ——— 23 · "'então se consolem e se animem com essas palavras'": a RUA; o ancião POUSA a mão no ombro do rapaz triste em "consolem" (56,88) e o rapaz ERGUE o rosto
    //      para ele e SORRI em "animem" (58,12) (o 02 aprovado de 164) ———
    _cena = '23 consolem'; _foco = ['anc2', 'servo']; _alt = 0.30; rua();
    ESC.servo = 0.9;
    const al = [(CONS2.servo[0] + CONS2.anc2[0]) / 2 - 0.05, 1.0, -0.2]; camMove(t, 56.44, 59.98, pos(al, 8, 5.9, 0.7), pos(al, 5, 5.6, 0.7), al, al, 38);
    const ko = ease(t, 56.6, 57.05), ku = ease(t, 57.85, 58.3);
    poe('servo', ...CONS2.servo); poe('anc2', ...CONS2.anc2);
    P_('servo', ...CONS2.servo, { e: t < 57.95 ? 'sad' : 'alegre', look: 0.4 * ku, queixo: 0.3 * (1 - ku), cabeca: 3 * ku, ergue: 0.5 * ku });
    P_('anc2', ...CONS2.anc2, { e: 'ternura', look: -0.4, cabeca: -4 * ko, ...SOLTO_O, ...(ko > 0 ? maoOmbro('anc2', 'servo', -1, ko, 0) : {}) });
    _toques = [['anc2', 'servo']];
  } else {
    // ——— 24 · "— porque esperança também é coisa de segurar um ao outro.": o consolo PASSA adiante: o ancião continua com a mão no ombro do rapaz (do 23, no mesmo lugar) e,
    //      em "segurar" (62,00), o rapaz, já sorrindo, POUSA a mão no ombro do amigo à esquerda (um segura o outro); outro ângulo (câmera ~17° mais à direita) ———
    _cena = '24 um ao outro'; _foco = ['anc2', 'servo', 'd4']; _alt = 0.30; rua();
    ESC.servo = 0.9; ESC.d4 = 0.9;   // o amigo da mesma altura do rapaz (o toque com o cotovelo dobrado, como o 02 de 164: regra 197)
    const al = [RX - 0.32, 1.55, -0.15]; camMove(t, 59.98, DUR, pos(al, 4, 7.1, 0.6), pos(al, 3, 6.9, 0.6), al, al, 38);   // [revisão r1 · C1] mirando mais ALTO: as cabeças ficam mais BAIXAS na tela que no 23 (nenhuma cai onde estava a de outro)   // do lado DIREITO: quem toca fica mais perto da câmera
    const k2 = ease(t, 61.55, 62.05);
    for (const k of ['anc2', 'servo', 'd4']) poe(k, ...UNS[k]);
    P_('d4', ...UNS.d4, { e: t < 62.0 ? 'serenoN' : 'alegre', look: 0.35, cabeca: 3 * k2 });
    P_('servo', ...UNS.servo, { e: 'alegre', look: lerp(0.4, -0.55, k2), cabeca: lerp(3, -5, k2), ergue: 0.5, ...SOLTO_O, ...(k2 > 0 ? maoOmbro('servo', 'd4', -1, k2, 0) : {}) });
    P_('anc2', ...UNS.anc2, { e: 'ternura', look: -0.4, cabeca: -4, ...SOLTO_O, ...maoOmbro('anc2', 'servo', -1, 1, 0) });
    _toques = [['anc2', 'servo'], ['servo', 'd4']];
    _olhar = { k: 'servo', lado: -1, a: 61.55, b: 62.05 };   // [regra 131] o rapaz VIRA a cabeça e as pupilas para o amigo em "segurar"
    _grupo = { nome: 'um ao outro', ks: ['anc2', 'servo', 'd4'], n: 3 };
  }
  // [164 · W11] a luz atrás de quem a recebe, POSTA depois do P_ do quadro (regra 198)
  if (_contraK > 0.01) for (const k of [].concat(_contraQuem)) if (cards[k] && cards[k].m.visible) contraluz(k, _contraK);
  _contra164 = { k: _contraK, quem: [].concat(_contraQuem) };
  if (_olhaLuz) _olhaLuz.ergue = (_pose[_olhaLuz.k] || {}).ergue || 0;
