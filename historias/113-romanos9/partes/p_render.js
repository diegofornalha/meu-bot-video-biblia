  // efeitos presos a cartões são POSTOS no fim de cada plano, DEPOIS do P_ do quadro (W11 / regra 198)
  const fQ = (a, b) => fala(t, a, b, 'falaTriste', 'sad');
  const quarto = () => { _fora = false; MESA_G.visible = false; amb('quartoN'); };   // o quarto de Paulo À NOITE (paredes altas: nada de céu, regra 89); a mesa da 110 fica fora
  const rua = (a = 'cafar') => { amb(a); };
  // a mão direita de Paulo entre duas poses (ângulos misturados: o braço anda, nunca salta) e o caminho pena → tinteiro → peito
  const mixP = (A, B, k) => ({ ...A, ...angMix(A, B, k) });
  let _contraK = 0;
  if (t < 2.26) {
    // ——— 01 · "Paulo tá aí escrevendo pros romanos,": o QUARTO à noite, a lamparina acesa; PAULO de pé na escrivaninha ESCREVE com a PENA (a mão anda em traços curtos;
    //      a folha fica no plano inclinado, virada para LONGE da câmera: nenhuma letra), os olhos na folha; a câmera se aproxima ———
    _cena = '01 escreve'; _foco = ['paulo']; _alt = 0.40; quarto();
    closeA([PQ[0] + 0.05, PQ[1]], 0, 2.26, -14, -10, 4.5, 4.25, 1.1, 34);
    P_('paulo', ...PQ, paulo({ e: 'serenoN', look: 0.5, queixo: 0.3, ...escrevePose(t) })); penaNaMao(); lamparina();
  } else if (t < 4.46) {
    // ——— 02 · "e por fora ele segura a pose,": do outro lado e mais aberto; em "segura" (3,36) a pena PARA na folha e ele ENDIREITA o corpo: ergue o rosto, composto ———
    _cena = '02 pose'; _foco = ['paulo']; _alt = 0.40; quarto();
    closeA([PQ[0] + 0.05, PQ[1]], 2.26, 4.46, 16, 13, 5.6, 5.4, 1.0, 34);
    const ke = ease(t, 3.3, 3.75);
    P_('paulo', ...PQ, paulo({ e: 'serenoN', look: 0.5 * (1 - ke), queixo: 0.3 * (1 - ke), ergue: 0.15 * ke, ...saiDaMesa(t, 3.38, 4.3) })); penaNaMao(); lamparina();
  } else if (t < 6.04) {
    // ——— 03 · "mas por dentro tá moído": o ROSTO de perto; em "dentro" (5,00) o rosto CAI: triste, a cabeça baixa (a pena parada na folha) ———
    _cena = '03 moido'; _foco = ['paulo']; _alt = 0.40; quarto();
    closeA(PQ, 4.46, 6.04, -3, 0, 3.35, 3.25, 1.42, 34);
    const kd = ease(t, 4.95, 5.4);
    P_('paulo', ...PQ, paulo({ e: t < 5.0 ? 'serenoN' : 'sad', ergue: 0.15 * (1 - kd), queixo: 0.35 * kd })); penaNaMao(); lamparina();
  } else if (t < 8.12) {
    // ——— 04 · "com o que rola com o próprio povo.": a RUA de Israel, de dia: o POVO (quatro, em profundidades diferentes, nada em fila), serenos, a vida seguindo ———
    _cena = '04 povo'; _foco = ['homem', 'a3', 'd4']; _alt = 0.25; rua();
    const al = [RX, 0.95, -0.4]; camMove(t, 6.04, 8.12, pos(al, -6, 8.4, 0.45), pos(al, -4, 8.2, 0.45), al, al, 38);
    grp(POVO, { homem: { e: 'calmo', look: 0.3 }, a3: { e: 'alegre', look: -0.2 }, vend: { look: -0.4 }, d4: { e: 'alegre', look: -0.4 } });
    _grupo = { nome: 'povo', ks: ['homem', 'a3', 'd4'], n: 3 };
  } else if (t < 12.82) {
    // ——— 05 · "ele já chega tipo: 'tô falando a verdade em Cristo, juro que não tô mentindo',": Paulo, plano médio; em "chega" (8,48) ele deixa a PENA no tinteiro
    //      (a mão leva a pena até lá), VIRA o rosto para nós e fala; em "juro" (11,28) a mão direita vai ao PEITO (abaixo da barba: o juramento) ———
    _cena = '05 verdade'; _foco = ['paulo']; _alt = 0.40; quarto();
    closeA([PQ[0] + 0.12, PQ[1]], 8.12, 12.82, 8, 4, 4.0, 3.45, 1.3, 34);
    // [revisão 3] a mão leva a pena por CIMA da prancha e pelo LADO esquerdo dela até o tinteiro (à vista, no canto da frente do tampo), a pena ENTRA no pote
    //   (8,70–8,84) e a mão volta ao corpo; em "juro" é a ESQUERDA que vai ao peito (122/127)
    const Pm = { ...(t < 8.3 ? escrevePose(t) : t < 8.85 ? rumoTinteiro(t, 8.3, 8.72) : voltaDoTinteiro(t, 8.85, 9.45)), ...peitoE(t, 10.98, 12.05) };   // [revisão 3] a mão sai do peito antes do corte (no 06 a câmera é outra: perto da barba)
    P_('paulo', ...PQ, paulo({ e: t < 9.39 ? 'serenoN' : fC(9.39, 12.8), look: 0.5 * (1 - ease(t, 8.45, 8.85)), queixo: 0.3 * (1 - ease(t, 8.45, 8.85)), ergue: 0.3 * peitoK113(t, 10.98, 12.05), ...Pm }));
    penaEntra(ease(t, 8.70, 8.84));
    _falam.push('paulo'); lamparina();
  } else if (t < 17.24) {
    // ——— 06 · "e completa: 'minha consciência no Espírito Santo tá comigo nisso'": [revisão 3] PAULO, de pé no lugar dele, as mãos soltas (como no fim do 05); em "Espírito" (14,80) a LUZ da presença desce de fora do quadro ATRÁS DELE, a poça sob os pés (o MESMO lugar do 08: regra 61) e ele ERGUE o rosto ———
    _cena = '06 espirito'; _foco = ['paulo']; _alt = 0.30; quarto(); _luzPlano = true; MESA_LG.visible = false;
    const al = [PQ[0] - 0.1, 1.0, PQ[1]]; camMove(t, 12.82, 17.24, pos(al, -8, 4.6, 0.3), pos(al, -5, 4.3, 0.3), al, al, 38);   // de frente, um pouco à esquerda: a coluna (0,55 m atrás) cai ATRÁS do corpo dele, não da escrivaninha
    const kl = ease(t, 14.7, 15.4), ke = ease(t, 14.9, 15.35) * (1 - ease(t, 16.55, 16.95));
    P_('paulo', ...PQ, paulo({ e: fC(12.9, 17.2), look: 0, ergue: 0.6 * ke, ...SOLTO_O }));
    _falam.push('paulo'); penaNoTinteiro(); lamparina();
    luzPresenca(kl);
    { const m = cards.paulo.m, a = yawDe(m), y = m.position.y + 0.9, cx = proj(m.position.x, y, m.position.z)[0], hw = Math.abs(proj(m.position.x + 0.45 * m.scale.x * Math.cos(a), y, m.position.z - 0.45 * m.scale.x * Math.sin(a))[0] - cx), lx = proj(CIL_A.G.position.x, y, CIL_A.G.position.z)[0];
      if (Math.abs(lx - cx) <= hw) _perdao = { C: CIL_A, quem: 'paulo' }; }   // a luz é DELE (o eixo da coluna dentro do corpo, a mesma medida da AUDIT)
  } else if (t < 22.40) {
    // ——— 07 · "aí ele solta que tá com uma tristeza enorme e uma dor que não para no coração": Paulo de perto; em "tristeza" (18,88) o rosto cai; em "dor" (20,48)
    //      a mão direita vai ao PEITO e fica (a dor no coração), abaixo da barba ———
    _cena = '07 tristeza'; _foco = ['paulo']; _alt = 0.40; quarto(); _luzPlano = true;
    _contraK = 1.5;   // [revisão 5] mais forte (no r5 quase não se via)   // [revisão 4] a luz da presença NÃO some entre o 06 e o 08 (regras 61/128): o contraluz quente atrás dos ombros de Paulo (atrás do cartão, sem auréola)
    closeA(PQ, 17.24, 22.40, -14, -9, 3.0, 2.75, 1.38, 34);
    const kt = ease(t, 18.6, 19.05);
    P_('paulo', ...PQ, paulo({ e: t < 18.69 ? 'serenoN' : fQ(18.69, 22.2), queixo: 0.15 * kt * (1 - peitoK113(t, 20.3, 21.75)), ergue: 0.3 * peitoK113(t, 20.3, 21.75), ...SOLTO_O, ...peitoE(t, 20.3, 21.75) }));
    penaNoTinteiro(); _falam.push('paulo'); lamparina();
  } else if (t < 27.88) {
    // ——— 08 · "e, do nada, manda: 'eu até queria ser separado de Cristo, virar anátema mesmo',": câmera FIXA; PAULO de pé DENTRO da luz da presença (a coluna ATRÁS
    //      do cartão, a poça sob os pés); em "manda" (23,44) ergue a cabeça, decidido; em "separado" (25,20) dá um PASSO para a ESQUERDA e SAI da luz (≥ 1/3 da largura);
    //      a luz FICA onde está; o rosto triste e decidido, nada sombrio (o "anátema" só pela expressão e pelo afastamento) ———
    _cena = '08 separado'; _foco = ['paulo']; _alt = 0.30; quarto(); _luzPlano = true; MESA_LG.visible = false;
    const al = [PQ[0] - 0.5, 1.0, PQ[1]]; camAt(pos(al, 0, 6.0, 0.25), al, 42);
    const q = clamp((t - 25.181) / 0.9), x = lerp(PS0, PS1, q), anda = q > 0 && q < 1;   // passo LINEAR (≥ 0,5 m/s em todo quadro do andar: regra 10)
    const ku = ease(t, 23.3, 23.7);
    P_('paulo', x, PQ[1], paulo({ e: t < 24.28 ? 'sad' : fQ(24.28, 27.84), queixo: 0.15 * (1 - ku), look: q > 0.02 ? -0.35 : 0, ...(anda ? passo(t, 6.4) : SOLTO_O) }));
    _falam.push('paulo'); penaNoTinteiro();
    luzPresenca(1);
    { const m = cards.paulo.m, a = yawDe(m), y = m.position.y + 0.9, cx = proj(m.position.x, y, m.position.z)[0], hw = Math.abs(proj(m.position.x + 0.45 * m.scale.x * Math.cos(a), y, m.position.z - 0.45 * m.scale.x * Math.sin(a))[0] - cx), lx = proj(CIL_A.G.position.x, y, CIL_A.G.position.z)[0];
      if (Math.abs(lx - cx) <= hw) _perdao = { C: CIL_A, quem: 'paulo' }; }   // a luz é DELE enquanto o eixo da coluna cai dentro do corpo dele (a mesma medida da AUDIT); depois do passo, a luz fica e ele está fora
    _partida = { paulo: proj(x, 1.0, PQ[1])[0] }; _separa = { k: 'paulo', antes: 25.181, desde: 26.6 };
  } else if (t < 31.40) {
    // ——— 09 · "se isso salvasse meus irmãos, meus parentes de sangue": a RUA: a FAMÍLIA de Israel (o tio atrás, a mãe, a menina na frente, o pai), a câmera se aproxima ———
    _cena = '09 irmaos'; _foco = ['a1', 'filha', 'am1']; _alt = 0.25; rua();
    ESC.filha = 0.72;
    const al = [RX - 0.1, 0.85, -0.2]; camMove(t, 27.88, 31.40, pos(al, 4, 7.2, 0.85), pos(al, 2, 6.9, 0.85), al, al, 38);
    grp(FAM, { isaias: { e: 'calmo', look: 0.2 }, a1: { e: 'alegre', look: 0.4 }, filha: { e: 'alegre', look: -0.3 }, am1: { e: 'calmo', look: -0.45 } });
    _grupo = { nome: 'irmãos', ks: ['a1', 'filha', 'am1'], n: 3 };
  } else if (t < 32.58) {
    // ——— 10 · "ele fica lembrando:": Paulo, plano médio, de outro lado; ele ergue os olhos para o ALTO, lembrando ———
    _cena = '10 lembrando'; _foco = ['paulo']; _alt = 0.40; quarto();
    closeA(PQ, 31.40, 32.58, -22, -19, 3.6, 3.45, 1.25, 34);
    const kl = ease(t, 31.55, 31.95);
    P_('paulo', ...PQ, paulo({ e: 'serenoN', look: -0.35 * kl, ergue: 0.3 * kl, cabeca: -3 * kl }));
    penaNoTinteiro(); lamparina();
  } else if (t < 34.02) {
    // ——— 11 · "eles são israelitas,": a RUA de cima: o POVO de Israel, muita gente em grupos e alturas diferentes ———
    _cena = '11 israelitas'; _foco = ['d3', 'cana', 'merc']; _alt = 0.25; rua();
    const al = [RX + 0.1, 0.8, -0.4]; camMove(t, 32.58, 34.02, pos(al, -10, 8.3, 1.1), pos(al, -8, 8.0, 1.1), al, al, 40);
    grp(ISR, { d1: { look: 0.3 }, d3: { e: 'alegre', look: 0.2 }, d5: { e: 'calmo' }, merc: { e: 'alegre', look: -0.3 }, am2: { look: -0.4 }, cana: { e: 'alegre' } });
    _grupo = { nome: 'israelitas', ks: ['d3', 'cana', 'merc'], n: 3 };
  } else if (t < 35.88) {
    // ——— 12 · "tipo, é deles a adoção,": o PAI (o ancião) RECEBE o servo como FILHO: em "adoção" (35,25) o ABRAÇO se fecha (o abraço de 064/088/103, aprovado) ———
    _cena = '12 adocao'; _foco = ['anc2', 'servo']; _alt = 0.30; rua();
    // [revisão 2] sem abraço: o PAI, ao lado e com vão entre as cabeças, pousa a mão no OMBRO do rapaz (maoOmbro de 088, aprovado) e o rapaz ERGUE o rosto para ele
    ESC.servo = 0.9;
    const al = [(ADO.servo[0] + ADO.anc2[0]) / 2, 1.05, 0]; camMove(t, 34.02, 35.88, pos(al, 6, 5.2, 0.85), pos(al, 4, 5.0, 0.85), al, al, 36);
    const ko = ease(t, 34.55, 35.05), ku = ease(t, 35.1, 35.55);
    poe('servo', ...ADO.servo); poe('anc2', ...ADO.anc2);
    P_('servo', ...ADO.servo, { e: 'alegre', look: 0.4, cabeca: 3 * ku, ergue: 0.6 * ku });
    P_('anc2', ...ADO.anc2, { e: 'alegre', look: -0.4, cabeca: -4 * ko, ...SOLTO_O, ...(ko > 0 ? maoOmbro('anc2', 'servo', -1, ko, 0) : {}) });
    _toques = [['anc2', 'servo']];
  } else if (t < 37.70) {
    // ——— 13 · "a glória, as alianças,": três do povo; em "glória" (36,08) a LUZ quente entra pela borda de cima (halo e raios largos, de fora do quadro) e eles
    //      ERGUEM a cabeça e os olhos; antes de "alianças" (36,80) o ARCO-ÍRIS sobe de trás da muralha, à direita, e as cabeças VIRAM para ele ———
    // [revisão 3] o CÉU é o do lugar (o mesmo do 12, nada de virar pôr do sol): a glória são FEIXES largos na diagonal, de fora do quadro, atrás das cabeças
    _cena = '13 gloria'; _foco = ['cana', 'd5', 'am2']; _alt = 0.25; rua(); _luzPlano = true;
    const al = [RX + 0.55, 2.2, -0.3]; camMove(t, 35.88, 37.70, pos(al, -6, 7.2, -0.3), pos(al, -5, 7.0, -0.3), al, al, 46);
    const ku = ease(t, 35.95, 36.35), kv = ease(t, 36.45, 36.85);
    const up = (lk) => ({ e: 'alegre', ergue: ku, cima: 0.25 * ku, look: lerp(lerp(lk, -0.5, ku), 0.55, kv), cabeca: -6 * ku * (1 - kv) + 5 * kv });   // [revisão 3] erguem o rosto, a cabeça inclina e os olhos vão para a LUZ (de cima, à esquerda); depois para o arco   // [revisão 2] a CABEÇA se ergue (ergue), a pupila quase não sobe (≤ 0,3)
    grp(GLO, { cana: up(0.15), d5: up(0), am2: up(-0.15) });
    gloriaFeixes(ease(t, 36.08, 36.62), cam.position.z + 46, ease(t, 36.08, 36.4));   // [revisão 6] a luz do alto e os feixes entram NA palavra "glória" (36,08), mais devagar   // o plano dos feixes ATRÁS da muralha e do arco (z −46): o muro corta o pé deles   // [revisão 4] o LEQUE dourado de fora do quadro
    arcoIris(ease(t, 36.2, 36.78));
    _olhar = { k: 'am2', lado: 1, a: 36.4, b: 36.9 };
  } else if (t < 39.08) {
    // ——— 14 · "a lei, o culto,": o fim da tarde; o ANCIÃO segura as TÁBUAS DA LEI (lisas, sem letra) NAS MÃOS, à frente do peito, sem apoio; em "culto" (38,56) a FUMAÇA do incenso
    //      sobe do incensário atrás deles e a mulher junta as mãos À ALTURA DO PEITO e ora ———
    _cena = '14 lei'; _foco = ['anc1', 'a1']; _alt = 0.30; rua('tarde113');
    const al = [RX + 0.1, 1.0, 0]; camMove(t, 37.70, 39.08, pos(al, -10, 5.7, 0.7), pos(al, -8, 5.5, 0.7), al, al, 38);
    const ko = ease(t, 38.4, 38.75);
    grp(LEI, { anc1: { e: 'alegre', queixo: 0.15, ...TABUAS_P }, a1: { e: ko > 0.5 ? 'reverente' : 'alegre', ...mixP(SOLTO_O, ORA_P, ko), ora: ko > 0.85 } });
    if (cards.anc1.m.visible) tabuasNasMaos('anc1');
    incenso(t, ease(t, 38.4, 38.9));
    if (ko > 0.85) { _ora = true; _orantes.push('a1'); }
  } else if (t < 40.40) {
    // ——— 15 · "as promessas.": a NOITE; ABRAÃO sozinho, de 3/4, ERGUE o rosto para o céu e as ESTRELAS se acendem uma a uma (pequenas, cintilando: "conta as estrelas") ———
    _cena = '15 promessas'; _foco = ['velho']; _alt = 0.40; rua('noite113');
    const al = [ABR[0] - 0.1, 1.35, ABR[1]]; camMove(t, 39.08, 40.40, pos(al, -6, 4.3, -0.35), pos(al, -9, 4.1, -0.35), al, al, 44);
    const ku = ease(t, 39.12, 39.5);
    P_('velho', ...ABR, { e: 'serenoN', look: -0.45, cabeca: -5, ergue: ku, cima: 0.2 * ku });
    estrelas113(t, ease(t, 39.2, 40.3));
  } else if (t < 43.08) {
    // ——— 16 · "e ele vai listando, meio sem acreditar:": Paulo ESCREVE a lista, a pena andando; em "sem acreditar" (41,84) ele BALANÇA a cabeça devagar, maravilhado ———
    _cena = '16 listando'; _foco = ['paulo']; _alt = 0.40; quarto();
    closeA([PQ[0] + 0.12, PQ[1]], 40.40, 43.08, 6, 3, 3.6, 3.45, 1.2, 40);   // [revisão 4] a mão na folha fica mais à direita: o quadro acompanha
    const kn = ease(t, 41.75, 42.05) * (1 - ease(t, 42.75, 43.05));
    P_('paulo', ...PQ, paulo({ e: t < 41.8 ? 'serenoN' : 'perplexo', look: 0.5, queixo: 0.25, nega: 9 * Math.sin((t - 41.75) * 5.2) * kn, ...escrevePose(t, 7) }));
    penaNaMao(); lamparina();
  } else if (t < 45.94) {
    // ——— 17 · "'os patriarcas são deles', e ainda:": a NOITE estrelada; os TRÊS PATRIARCAS (Abraão, Isaque, Jacó) em profundidades diferentes; em "ainda" (45,12)
    //      eles VIRAM a cabeça para a direita (o que vem depois) ———
    _cena = '17 patriarcas'; _foco = ['velho', 'merc', 'homem']; _alt = 0.25; rua('noite113');
    const al = [RX + 0.05, 1.15, 0]; camMove(t, 43.08, 45.94, pos(al, 8, 7.8, 0.75), pos(al, 6, 7.5, 0.75), al, al, 40);
    const kv = ease(t, 45.05, 45.45);
    grp(PAT, { velho: { e: 'alegre', look: lerp(0.3, 0.6, kv), cabeca: 4 * kv }, merc: { e: 'calmo', look: lerp(0, 0.6, kv), cabeca: 4 * kv }, homem: { e: 'alegre', look: lerp(-0.3, 0.6, kv), cabeca: 4 * kv } });
    estrelas113(t, 1);
    _grupo = { nome: 'patriarcas', ks: ['velho', 'merc', 'homem'], n: 3 };
  } else if (t < 47.54) {
    // ——— 18 · "'e deles, quanto à carne,": o fim da tarde: JESUS no meio da família de Israel (um deles); todos olham para ele e sorriem ———
    _cena = '18 carne'; _foco = ['jesus', 'a1', 'am1']; _alt = 0.25; rua('tarde113');
    const al = [RX + 0.1, 0.9, -0.1]; camMove(t, 45.94, 47.54, pos(al, -4, 7.8, 0.9), pos(al, -2, 7.5, 0.9), al, al, 38);
    grp(CRI, { jesus: { e: 'alegre', look: 0.0 }, a1: { e: 'alegre', look: 0.5 }, am1: { e: 'alegre', look: -0.55 } });
    _grupo = { nome: 'deles', ks: ['jesus', 'a1', 'am1'], n: 3 };
  } else if (t < 48.92) {
    // ——— 19 · "vem o Cristo'.": JESUS de perto, sorrindo ———
    _cena = '19 cristo'; _foco = ['jesus']; _alt = 0.40; rua('tarde113');
    closeA(CRI.jesus, 47.54, 48.92, -6, -4, 3.1, 2.95, 1.3, 34, -0.08);
    P_('jesus', ...CRI.jesus, { e: 'alegre', look: 0.0 });
  } else if (t < 51.14) {
    // ——— 20 · "aí ele fecha com a voz firme:": Paulo escrevendo; em "fecha" (49,36) ele leva a PENA ao tinteiro, VIRA para nós, a mão vai ao PEITO e o rosto fica FIRME ———
    _cena = '20 firme'; _foco = ['paulo']; _alt = 0.40; quarto();
    closeA([PQ[0] + 0.12, PQ[1]], 48.92, 51.14, -8, -5, 4.0, 3.5, 1.3, 34);
    const kf = ease(t, 49.6, 50.0);
    const Pm = { ...(t < 49.3 ? escrevePose(t, 7) : t < 49.8 ? rumoTinteiro(t, 49.3, 49.72, 7) : voltaDoTinteiro(t, 49.8, 50.4)), ...peitoE(t, 50.3) };   // [revisão 3] a pena por cima e pelo lado da prancha até o tinteiro (à vista), entra nele; a ESQUERDA ao peito
    P_('paulo', ...PQ, paulo({ e: 'serenoN', look: 0.5 * (1 - kf), queixo: 0.25 * (1 - kf), ergue: 0.3 * peitoK113(t, 50.3), ...Pm }));
    penaEntra(ease(t, 49.70, 49.84));
    lamparina();
  } else if (t < 56.00) {
    // ——— 21 · "'ele tá acima de tudo, Deus bendito pra sempre. amém',": a RUA, de dia: o povo; em "acima" (51,60) a LUZ da glória entra pela borda de cima e todos ERGUEM
    //      a cabeça; em "amém" (55,08) eles baixam a cabeça, em paz ———
    _cena = '21 bendito'; _foco = ['d1', 'cana', 'isaias']; _alt = 0.25; rua(); _luzPlano = true;   // [revisão 4] o céu do LUGAR (a rua de dia, o do 12/13: nada de céu dourado chapado, que lia como pôr do sol) e a MESMA glória do 13
    const al = [RX, 2.1, -0.1]; camMove(t, 51.14, 56.0, pos(al, 4, 7.6, -0.2), pos(al, 2, 7.3, -0.2), al, al, 44);
    const ku = ease(t, 51.6, 52.1) * (1 - ease(t, 55.0, 55.45)), kb = ease(t, 55.0, 55.45);
    const up = lk => ({ e: kb > 0.5 ? 'reverente' : 'alegre', look: lerp(lk, -0.5, ku), ergue: ku, cima: 0.25 * ku, cabeca: -6 * ku, queixo: 0.3 * kb });   // [revisão 4] erguem o rosto e olham para a luz (de cima, à esquerda), como no 13
    grp(LOU, { d1: up(0.3), cana: up(0), isaias: up(-0.3) });
    { const kb2 = 1 - ease(t, 55.0, 55.35), kg2 = 1 - ease(t, 55.3, 55.75); gloriaFeixes(ease(t, 51.55, 52.1) * kb2, cam.position.z + 46, ease(t, 51.55, 51.87) * kg2, [-0.75, -0.1, 0.55]); }   // [revisão 7] no recolher, os feixes FECHAM primeiro (55,0–55,35) e só depois a luz do alto sobe (55,3–55,75): feixe dourado ao lado do topo já azul dava 'topo do quadro cinza' na média   // [revisão 5] a luz do alto DESCE junto com os feixes (eles saem dela: nada de manchas soltas) e, no "amém", os dois RECOLHEM-SE para o alto: o 21 começa e acaba no céu do lugar (os cortes 20→21 e 21→22 sem salto, sem escurecer nada)   // o mesmo leque, 3 feixes (o plano é mais aberto: com 4 o céu quase todo vira dourado)   // a luz FICA no "amém" (eles é que baixam a cabeça)
    if (kb > 0.5) _ora = true;
    _grupo = { nome: 'louvor', ks: ['d1', 'cana', 'isaias'], n: 3 };
  } else {
    // ——— 22 · "e dá pra sentir que é amor doendo, não discurso.": Paulo, plano médio, do outro lado; a mão no PEITO, um sorriso pequeno e triste, os olhos em nós ———
    _cena = '22 amor'; _foco = ['paulo']; _alt = 0.40; quarto(); amb('quartoAmor');
    closeA(PQ, 56.0, DUR, 14, 10, 3.2, 3.0, 1.25, 34);
    P_('paulo', ...PQ, paulo({ e: 'serenoN', cabeca: 3, ergue: 0.3, ...PEITO_PAULO })); _maoPeito = { k: 'paulo', desde: 56.0 };
    penaNoTinteiro(); lamparina();
  }
  // [113 · W11] a luz atrás de Paulo, POSTA depois do P_ do quadro (regra 198)
  if (_contraK > 0.01 && cards.paulo.m.visible) contraluz('paulo', _contraK);
