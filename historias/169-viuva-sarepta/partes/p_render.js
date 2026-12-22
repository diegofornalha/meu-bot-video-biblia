  // [135] efeitos presos a cartões ou à padiola (a luz sobre o jovem) são POSTOS DEPOIS do P_ e do catre() do quadro (W11 / regra 198): nada usa a posição de outro quadro
  // [135] TODOS os planos da rua põem todo mundo pelo grp com a MESMA linha do tempo ONDE (p_pos): quem cai MEIO dentro do quadro em alguma amostra sai do plano inteiro (visiveisPlano)
  // [135] Jesus fala com o rosto sério de 129 (os olhos abertos do serenoN + boca falaN) e, com a mãe, de COMPAIXÃO (os olhos do 'sad' + boca falaN: nunca sorriso)
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');
  ESC.am2 = ESC.homem = ESC_CARREG;   // [135 rev. 1] os dois carregadores um pouco mais altos (homens feitos: 1,06), em TODOS os planos
  const CORT = ['am2', 'homem', 'viuva', 'a1', 'velho'], TODOS = ['jesus', 'am2', 'homem', 'viuva'];   // (só quem está na cena do plano: os de fora do quadro também entram na AUDIT)
  const VI = {}, VL = { ...ikBaixo(-1, VLU[0], VLV), ...ikBaixo(1, VLU[1], VLV) };   /* [135 rev. 1] as MÃOS JUNTAS na frente da cintura (o luto), do 01 ao 08: nenhuma mão caída junto da cabeça de am2, que fica mais baixo na tela */   // (VL: do 05 ao 08 a mão esquerda da mãe fica baixa NA FRENTE do corpo: no 05 a mão caída ficava junto da mão de am2 na vara)   // a mãe: as mãos soltas, caídas (o véu escuro #2c3a5a não se confunde com as dobras do manto: regra 199)
  const D09 = 4.4, Y09 = -20, DY09 = 1.1, X09 = 0;   // [135] o 09: Jesus de perto, de 20° pela esquerda e do alto (a padiola baixa na frente dele; o rosto do jovem fica fora do quadro)
  const gT = (p = {}, ks = TODOS) => grp(Object.fromEntries(ks.map(k => [k, ONDEp(k, t)])), Object.fromEntries(ks.map(k => [k, { ...ando(k, t), ...(k === 'viuva' ? VI : {}), ...(p[k] || {}) }])), {}, ONDEp);
  // a câmera que ACOMPANHA o cortejo a 0,92 da velocidade dele (nunca mais rápida que quem anda: W1), a partir de t0
  const segue = (t0, f = 0.92) => tt => f * (padX(tt) - padX(t0));
  // a PADIOLA no lugar do instante e as mãos dos carregadores nas pontas da vara (os cartões postos ANTES, para o uvVis): devolve as poses deles
  //   (VAZIA, do 11 em diante: posta no CHÃO e as mãos dos carregadores soltas)
  const padiola = (est = {}) => { catre({ th: -1.47, p: { e: 'reverente', blink: false, look: 0, ...SOLTO_O }, P: padP(t, !!est.vazio), ...est }, L);
    if (est.vazio || t >= T_CHAO) return { am2: {}, homem: {} };   // (no chão, do 09 em diante: as mãos dos carregadores soltas)
    for (const k of ['am2', 'homem']) poe(k, ...ONDEp(k, t)); const m = maosVara(); _padiola = { PE: m.PE, PD: m.PD }; return m; };
  // [135 retomada] 16/17: quem estava na rua, depois do milagre, olha para a mãe e o filho (sereno ou alegre; nada de choro)
  //   (as mãos juntas na frente, VL: nenhuma mão junto de quem está ao lado)
  const RUA17p = { am2: { e: 'alegre', look: 0.3, ...VL }, homem: { e: 'alegre', look: -0.3, ...VL }, a1: { e: 'alegre', look: 0.4, ...VL }, velho: { e: 'serenoN', look: 0.4, ...VL },
    pedro: { e: 'serenoN', look: -0.4, ...VL }, d3: { e: 'alegre', look: -0.4, ...VL }, am1: { e: 'alegre', look: 0.4, ...VL }, anc1: { e: 'serenoN', look: 0.4, ...VL }, a2: { e: 'alegre', look: 0.3, ...VL } };
  const tristes = { am2: { e: 'sad', look: 0.2, queixo: 0.15 }, homem: { e: 'sad', look: -0.2, queixo: 0.15 }, a1: { e: 'sad', look: 0.3, queixo: 0.2 }, velho: { e: 'sad', look: 0.3, queixo: 0.2 } };
  if (t < 3.55) {
    // ——— 01 · "a viúva de naim tá só tentando sobreviver, já sem marido,": a VIÚVA de perto, de véu, andando no cortejo, triste (a cabeça um pouco baixa);
    //      a câmera acompanha a 0,92 da velocidade dela (anda para a direita na tela, nunca "de costas": W1) ———
    _cena = '01 viuva'; _foco = ['viuva', 'am2']; _alt = 0.30;
    amb('cafarC');
    const sg = segue(0, 0.96), camL = tt => { const al = [padX(0) - 1.18 - 0.14 + 0.045 + sg(tt), 1.2, -0.45]; camAt(pos(al, YAW01, D01, DY01), al, 34, false); };   // de frente: am2 com a ponta da vara e a mãe atrás do filho (o rosto dele, sereno, na altura da cintura dela); a outra ponta fica fora
    camL(t); _camSpec = { a: 0, b: 3.55, f: camL };
    const m = padiola();
    gT({ ...tristes, viuva: { e: 'sad', look: 0.15, queixo: 0.18, ...VL }, am2: { ...tristes.am2, ...m.am2 }, homem: { ...tristes.homem, ...m.homem } }, CORT);
    _anda = { ks: ['viuva', 'am2'], dir: 1 };
  } else if (t < 7.00) {
    // ——— 02 · "e agora tá indo no cortejo do filho único dela, destruída.": o CORTEJO inteiro: os dois carregadores com a PADIOLA (o filho deitado, envolto no lençol
    //      claro, o rosto sereno de olhos fechados, como dormindo), a mãe ao lado, do lado de lá; a câmera acompanha devagar (W1) ———
    _cena = '02 cortejo'; _foco = ['viuva', 'am2']; _alt = 0.25;
    amb('cafar');
    const sg = segue(3.55, 0.95), camL = tt => { const al = [padX(3.55) - 0.95 + 0.055 + sg(tt), 0.95, -0.45]; camAt(pos(al, 5, D02, DY02), [al[0], al[1] + SOBE02, al[2]], 38, false); };   // o cortejo de am2 até a frente da padiola (homem e a ponta da vara da frente ficam fora); [135 retomada] a câmera INCLINA para cima (SOBE02): o alto do quadro fica todo no CÉU azul, nada da faixa morro+céu+ameias que dava média cinza (regra 33); para baixo, o 02 ficava igual ao 01 (jump cut)
    camL(t); _camSpec = { a: 3.55, b: 7.0, f: camL };
    const m = padiola();
    gT({ ...tristes, viuva: { e: 'sad', look: 0.3, queixo: 0.2, ...VL }, am2: { ...tristes.am2, ...m.am2 }, homem: { ...tristes.homem, ...m.homem } }, CORT);
    _anda = { ks: ['viuva', 'am2'], dir: 1 };
  } else if (t < 10.55) {
    // ——— 03 · "jesus tá chegando na porta da cidade com os discípulos e uma galera,": JESUS, Pedro e d3 (os discípulos) lado a lado e, atrás deles, a GALERA (a2, am1,
    //      anc1) chegam andando para a ESQUERDA; a câmera, de frente e do alto, acompanha a 0,98 da velocidade deles. [135 retomada] a porta da cidade não cabe junto
    //      dos seis inteiros e dos três citados ≥ 25%: ela sai deste plano ———
    _cena = '03 chegando'; _foco = ['jesus', 'pedro', 'd3']; _alt = 0.25;
    amb('cafar');
    const xJ = tt => ONDEp('jesus', tt)[0], camL = tt => { const al = [xJ(7.0) + X03 + CF03 * (xJ(tt) - xJ(7.0)), 1.0, -1.45]; camAt(pos(al, YAW03, D03, DY03), al, 38, false); };   // CF03 da velocidade deles (W1)
    camL(t); _camSpec = { a: 7.0, b: 10.55, f: camL };
    gT({ jesus: { e: 'serenoN', look: -0.45 }, pedro: { e: 'serenoN', look: -0.45 }, d3: { e: 'serenoN', look: -0.45 }, am1: { e: 'serenoN', look: -0.4, ...VL }, anc1: { e: 'serenoN', look: -0.4, ...VL }, a2: { e: 'serenoN', look: -0.4, ...VL } }, ['jesus', 'pedro', 'd3', 'am1', 'anc1', 'a2']);   // (a galera, atrás, com as mãos juntas na frente: nenhuma mão junto das cabeças da frente; os três da frente com as mãos SOLTAS, como no 04: a pose não salta no corte, regra 81)
    _anda = { ks: ['jesus', 'pedro', 'd3'], dir: -1 }; _grupo = { nome: 'os discípulos e uma galera', ks: ['jesus', 'pedro', 'd3', 'am1', 'anc1', 'a2'], n: N03 };
  } else if (t < 12.35) {
    // ——— 04 · "e bate de frente com aquela cena,": Jesus de perto: termina a passada, PARA (11,25) e, em "frente" (11,04), olha para a esquerda, para o cortejo
    //      que vem (a cabeça e as pupilas viram: regra 131), sério ———
    _cena = '04 frente'; _foco = ['jesus']; _alt = 0.40;
    amb('cafarC');
    closeA(JS, 10.55, 12.35, -14, -12, 3.4, 3.25, 1.3, 34, -0.06);
    const kv = ease(t, 10.95, 11.4);
    gT({ jesus: { e: t < 12.30 ? 'serenoN' : 'sad', look: lerp(-0.2, -0.6, kv), cabeca: -4 * kv } }, ['jesus', 'pedro', 'd3', 'am1', 'anc1']);   // [135 retomada] a COMPAIXÃO (os olhos do 'sad') nasce aqui, na pausa 12,26–12,44, e segue no 05/06 (regra 81)
    _olhar = { k: 'jesus', lado: -1, a: 10.9, b: 11.45 }; _serioJ = { k: 'jesus', a: 10.55, b: 12.35 };
    _anda = { ks: ['jesus'], dir: -1 };
  } else if (t < 14.45) {
    // ——— 05 · "todo mundo chorando e carregando o esquife.": o CORTEJO INTEIRO de frente e do alto: a PADIOLA INTEIRA (as duas pontas das varas a ≥ 5% das bordas: regra 62)
    //      com os DOIS carregadores, a mãe, a1 e o velho atrás, chorando (a1 de olhos fechados no choro até 14,0), já PARADOS diante de Jesus (12,2); a câmera FIXA ———
    _cena = '05 chorando'; _foco = ['am2', 'homem']; _alt = 0.25;   // (o verbo da palavra 13,36, "carregando": os DOIS carregadores ≥ 25%; "todo mundo" é o _grupo)
    amb('cafar');
    const camL = () => { const al = [B1 + X05, 0.9, -0.6]; camAt(pos(al, 0, D05, DY05), al, 38, false); };   // (a câmera FIXA: o cortejo já parou diante de Jesus, em 12,2)
    camL(t); _camSpec = { a: 12.35, b: 14.45, f: camL };
    const m = padiola();
    gT({ ...tristes, a1: { e: t < 14.0 ? 'chora' : 'sad', look: 0.3, queixo: 0.2 }, velho: { e: t < 14.1 ? 'chora' : 'sad', look: 0.3, queixo: 0.25 },   /* [135 retomada] o velho também abre os olhos (14,1): o choro de olhos fechados do plano inteiro passava de 2 s */ viuva: { e: 'sad', look: 0.3, queixo: 0.15, ...VL }, am2: { ...tristes.am2, ...m.am2 }, homem: { ...tristes.homem, ...m.homem },
      jesus: { e: 'sad', look: -0.6, cabeca: -4 }, pedro: { e: 'serenoN', look: -0.5 }, d3: { e: 'serenoN', look: -0.5 }, am1: { e: 'serenoN', look: -0.5 }, anc1: { e: 'serenoN', look: -0.5 } },
      [...CORT, 'jesus', 'pedro', 'd3', 'am1', 'anc1']);
    _grupo = { nome: 'todo mundo', ks: ['am2', 'homem', 'viuva', 'a1'], n: 4 }; _padInteira = true;   // (o velho vem mais atrás, fora deste quadro)
  } else if (t < 17.90) {
    // ——— 06 · "aí ele olha pra ela e manda, bem direto: 'não chora.'": o cortejo parado; a mãe do lado de lá, à esquerda; Jesus do lado de lá, à direita; entre eles,
    //      na frente, o filho na padiola. Em "olha" (14,94) Jesus vira a cabeça e os olhos para ELA (regra 131), com COMPAIXÃO (os olhos do 'sad', nunca sorriso);
    //      em "não chora" (17,12) a palma ESQUERDA para cima, suave, para ela (o "você": regras 58/75) ———
    _cena = '06 nao chora'; _foco = ['jesus', 'viuva']; _alt = 0.30;
    amb('cafar');
    const al = [B1, 1.0, -0.6]; camMove(t, 14.45, 17.90, pos(al, 0, D06, 1.45), pos(al, 0, D06, 1.45), al, al, 38);   // Jesus e a mãe, o filho entre eles; os carregadores e as PONTAS da vara ficam fora (cortadas pela borda)
    const m = padiola(), kv = ease(t, 14.85, 15.3), kp = ease(t, 16.75, 17.15) * (1 - ease(t, 17.62, 17.86));   // a palma desce antes do corte (no 07 ela está caída)
    gT({ ...tristes, am2: { ...tristes.am2, ...m.am2 }, homem: { ...tristes.homem, ...m.homem },
      jesus: { e: fT(17.12, 17.66), look: lerp(-0.3, -0.62, kv), cabeca: -5 * kv, queixo: 0.1, ...arco(SOLTO_O, FALA_JE, kp), concha: kp > 0.85 ? 'e' : null },
      viuva: { e: 'sad', look: lerp(0.1, 0.55, ease(t, 15.2, 15.7)), queixo: 0.18 * (1 - ease(t, 15.2, 15.7)), ...VL } });
    _olhar = { k: 'jesus', lado: -1, a: 14.8, b: 15.35 }; _falam.push('jesus');
  } else if (t < 20.70) {
    // ——— 07 · "e ela fica tipo... 'pera, como assim?'": a MÃE de perto, olhando para Jesus (à direita): em "tipo" (18,4) as sobrancelhas sobem (perplexo: sem entender,
    //      nada de deboche) e, em "pera" (19,3), inclina a cabeça ———
    _cena = '07 pera'; _foco = ['viuva', 'am2']; _alt = 0.30;
    amb('cafarC');
    const al = [B1 - 1.18 - 0.14, 1.25, -0.45]; camMove(t, 17.90, 20.70, pos(al, YAW07, D07, DY07), pos(al, YAW07, D07 - 0.15, DY07), al, al, 34);   // a mãe (o filho na frente dela) e am2 com a ponta da vara; Jesus fica fora
    const m = padiola();
    gT({ ...tristes, am2: { ...tristes.am2, ...m.am2 }, homem: { ...tristes.homem, ...m.homem }, jesus: { e: 'sad', look: -0.62, cabeca: -5, queixo: 0.1, ...SOLTO_O, concha: null },
      viuva: { e: t < 18.35 ? 'sad' : 'perplexo', look: 0.55, cabeca: 4 * ease(t, 19.2, 19.6), ...VL } });
  } else if (t < 24.20) {
    // ——— 08 · "do nada ele encosta no esquife e quem tá carregando para na hora,": (08a, até 22,33) o cortejo VOLTA A ANDAR (21,0); Jesus vai junto, do lado de lá; o quadro
    //      do 06 (a mãe, o jovem deitado e Jesus; as pontas das varas e os carregadores fora), um pouco mais alto: em "encosta" (21,35) a mão ESQUERDA de Jesus POUSA sobre
    //      o lençol, na borda de LÁ do tampo (a mão à vista, por cima da borda: V14; nenhuma vara sobre o tronco dele: V13). (08b, de 22,33) "quem tá carregando para":
    //      a padiola INTEIRA de novo, com os dois carregadores (regra 62); eles PARAM (22,2) e, em "para" (23,66), olham para Jesus, sem entender; a mão dele sai da padiola (23,75–24,15) ———
    const B = t < 22.33;
    _cena = B ? '08 encosta' : '08 para'; _foco = B ? ['jesus'] : ['am2', 'homem']; _alt = B ? 0.30 : 0.25; if (!B) _padInteira = true;
    amb('cafar');
    if (B) { const sg = segue(20.70, 1), camL = tt => { const al = [B1 + sg(tt), 1.0, -0.6]; camAt(pos(al, 0, D06, DY08A), al, 38, false); }; camL(t); _camSpec = { a: 20.70, b: 22.33, f: camL }; }
    else { const al = [B2 + X08B, 1.0, -0.6]; camMove(t, 22.33, 24.20, pos(al, YAW08B, D08B, DY08B), pos(al, YAW08B, D08B, DY08B), al, al, 38); }
    const m = padiola(), ke = ease(t, 21.3, 21.75) * (1 - ease(t, 23.75, 24.15)), kc = ease(t, 23.55, 23.95);   // a mão pousa em "encosta" e sai depois que eles param
    poe('jesus', ...ONDEp('jesus', t)); const borda = ptAdereco(CAMA2D, ...(B ? ENCOSTA_PX : ENCOSTA_PXB)), mj = { ...SOLTO_O, ...maoNoB('jesus', -1, borda) };
    gT({ ...tristes, am2: { ...tristes.am2, ...m.am2, look: lerp(0.2, 0.55, kc), e: t < 23.6 ? 'sad' : 'perplexo' }, homem: { ...tristes.homem, ...m.homem, look: lerp(-0.2, -0.55, kc), e: t < 23.6 ? 'sad' : 'perplexo' },
      jesus: { e: 'sad', look: lerp(-0.62, -0.3, ease(t, 21.3, 21.75)), cabeca: -5 * (1 - ease(t, 21.3, 21.75)), queixo: 0.1 + 0.2 * ease(t, 21.3, 21.75), ...arco(SOLTO_O, mj, ke) }, viuva: { e: 'perplexo', look: 0.55, ...VL },
      pedro: { e: 'serenoN', look: -0.5 }, d3: { e: 'serenoN', look: -0.5 }, am1: { e: 'serenoN', look: -0.5 }, anc1: { e: 'serenoN', look: -0.5 }, a2: { e: 'serenoN', look: -0.5 } }, [...CORT, 'jesus', 'pedro', 'd3', 'am1', 'anc1', 'a2']);
    if (ke > 0.98) _encosta = { k: 'jesus', sd: -1, P: borda.clone(), desde: 21.75 };
    _anda = { ks: B ? ['jesus'] : ['homem', 'jesus'], dir: 1 };
  } else if (t < 28.85) {
    // ——— 09 · "um silêncio pesado, e ele fala: 'jovem, eu te digo, levanta.'": Jesus de perto, olhando para o jovem (para baixo, à esquerda), em silêncio; em "jovem"
    //      (26,70) a palma ESQUERDA, para cima, vai para o jovem (o "você", regras 58/75) e ele fala FIRME e calmo (o rosto sério de 129: nada de raiva nem sorriso).
    //      (fora deste quadro fechado os carregadores PÕEM A PADIOLA NO CHÃO: T_CHAO = 24,2; ela não aparece no 09) ———
    _cena = '09 levanta'; _foco = ['jesus']; _alt = 0.40;
    amb('cafarC');
    closeA([ONDEp('jesus', 24.2)[0] - X09, ONDEp('jesus', 24.2)[1]], 24.20, 28.85, Y09, Y09 + 2, D09, D09 - 0.15, 1.3, 34, DY09);
    const kp = ease(t, 26.3, 26.7), kq = ease(t, 28.4, 28.85);   // a palma sobe em "jovem" e desce no fim de "levanta"
    gT({ ...tristes, am2: { ...tristes.am2, e: 'perplexo', look: 0.55 }, homem: { ...tristes.homem, e: 'perplexo', look: -0.55 }, viuva: { e: 'perplexo', look: 0.55 },
      jesus: { e: t < 25.8 ? 'sad' : fN(26.70, 28.72), look: -0.35, queixo: lerp(0.3, 0.12, ease(t, 25.5, 25.9)), ...arco(SOLTO_O, FALA_JE, kp * (1 - kq)), concha: kp > 0.85 && kq < 0.02 ? 'e' : null } });
    for (const k of ['am2', 'homem', 'viuva']) cards[k].m.visible = false;   // (os dois carregadores e a mãe ficam inteiros FORA deste quadro fechado: não entram no retrato do corte)
    _falam.push('jesus'); _serioJ = { k: 'jesus', a: 25.8, b: 28.85 };
  } else if (t < 33.10) {
    // ——— 10 · "e imediatamente o menino senta e começa a falar, tipo, vivo mesmo,": um INSERT BAIXO da padiola NO CHÃO (o tampo inteiro a ≥ 5% das bordas: regra 63),
    //      com a mãe e Jesus de pé atrás: a LUZ suave (Deus só como luz: um feixe de fora do quadro, ATRÁS do desenho, até o peito dele) desce em 28,9–29,4; ele ABRE OS
    //      OLHOS (29,5) e, em "senta" (30,51), SENTA (o tronco gira no quadril, 0,5 s: a cabeça SOBE ≥ 15% da altura da tela e ele sentado ocupa ≥ 25%: regras 7/63);
    //      em "começa a falar" (30,93) fala e, em "vivo mesmo" (32,2), sorri e DESCE da padiola (32,35–32,95: fica de pé atrás dela, do lado de lá) ———
    _cena = '10 senta'; _foco = ['jesus', 'viuva']; _alt = 0.30;
    amb('cafar');
    const al = [B2 + X10, Y10, -0.4]; camMove(t, 28.85, 33.10, pos(al, 0, D10, DY10), pos(al, 0, D10 - 0.1, DY10), al, al, 38);
    const ks = ease(t, 30.38, 30.88), ki = 0,   /* [135 retomada] ele fica SENTADO até o fim do 10 (de pé atrás da padiola ele tinha a MESMA silhueta de sentado: o "senta" não lia) */ olho = t >= 29.45, fj = t < 30.95 ? (olho ? 'serenoN' : 'reverente') : t < 32.15 ? fN(30.95, 32.1) : 'alegre';
    padiola({ th: lerp(-1.47, -0.04, ks), ergue: ki, p: { e: fj, blink: false, look: olho ? 0.25 * ease(t, 29.5, 29.9) : 0, ...SOLTO_O } });
    gT({ ...tristes, am2: { ...tristes.am2, e: 'perplexo', look: 0.55, queixo: 0 }, homem: { ...tristes.homem, e: 'perplexo', look: -0.55, queixo: 0 },
      viuva: { e: 'perplexo', look: 0.5, ergue: 0.1 * ease(t, 30.5, 31.0) }, jesus: { e: 'serenoN', look: -0.4, queixo: 0.12 } });
    _luzJovem = { o: ease(t, 28.9, 29.4) * (1 - ease(t, 31.9, 32.6)) }; _senta = { a: 30.38, b: 30.88 };
  } else if (t < 36.10) {
    // ——— 11 · "e jesus só pega e entrega ele de volta pra mãe.": mais ABERTO e de outro ângulo que o 10 (regra 78): a padiola no chão, os dois carregadores de pé nas
    //      pontas; [135 · revisão 2] o JOVEM começa SENTADO no tampo, como acabou o 10 (o cartão com o quadril no pivô do desenho, logo atrás do plano da padiola: a tábua
    //      cobre do quadril para baixo), SE LEVANTA (33,15–33,55) enquanto o lençol se desfaz e fica achatado na tábua, e recua até o lugar de pé, entre a mãe e Jesus
    //      (33,20–33,95); em "pega" (33,64) Jesus estende a mão e, já com ele de pé (34,0), segura a mão dele; em "entrega" (34,09) leva a mão dele para a mãe e, em
    //      "volta pra mãe" (35,0), a mão direita dela pega a outra mão do filho e Jesus solta; ela SORRI em "mãe" (35,61) ———
    _cena = '11 entrega'; _foco = ['jesus', 'jovem', 'viuva']; _alt = 0.25;
    amb('cafar');
    const al = [B2 + X11, 0.95, Z11]; camMove(t, 33.10, 36.10, pos(al, YAW11, D11, DY11), pos(al, YAW11, D11 - 0.15, DY11), al, al, 38);
    const kup = TESTE === 'jovemSalta' ? 1 : ease(t, T_SOBE[0], T_SOBE[1]), PJ = TESTE === 'jovemSalta' ? J11 : ONDEp('jovem', t);   // (o caso jovemSalta: já de pé no lugar no 1º quadro do 11)
    padiola({ vazio: true, lencol: kup }); ESC.jovem = ESC_JOVEM;
    for (const k of ['jesus', 'viuva']) poe(k, ...ONDEp(k, t)); poe('jovem', ...PJ);
    const W0 = ptAdereco(CAMA2D, ...camaPx(300, 700, 0, 0)), yS = W0.y - poseCartao('jovem', 300, 700).y;   // sentado: o quadril do cartão (v 700) na altura do quadril desenhado no 10 (o pivô do tampo)
    const MJ = V3((ONDEp('jesus', t)[0] + J11[0]) / 2, 0.80, (ONDEp('jesus', t)[1] + J11[1]) / 2 + 0.05), MV = V3((ONDEp('viuva', t)[0] + J11[0]) / 2, 0.80, (ONDEp('viuva', t)[1] + J11[1]) / 2 + 0.05), VB = { ...SOLTO_O, ...VI };
    const kj = ease(t, 34.0, 34.4) * (1 - ease(t, 35.35, 35.75)), kv = ease(t, 34.75, 35.2), kl = ease(t, 34.1, 34.55);
    const jv1 = { ...SOLTO_O, ...(kj > 0 ? arco(SOLTO_O, { ...SOLTO_O, ...maoNoB('jovem', 1, MJ) }, kj) : {}) }, jv = kv > 0 ? { ...jv1, ...arco(jv1, { ...jv1, ...maoNoB('jovem', -1, MV) }, kv) } : jv1;   // a mão de lá (Jesus) e, por cima, a de cá (a mãe): uma não desfaz a outra
    gT({ ...tristes, am2: { ...tristes.am2, e: 'perplexo', look: 0.4, queixo: 0 }, homem: { ...tristes.homem, e: 'perplexo', look: -0.4, queixo: 0 },
      jesus: { e: 'serenoN', look: -0.4, ...(kj > 0 ? arco(SOLTO_O, { ...SOLTO_O, ...maoNoB('jesus', -1, MJ) }, kj) : {}) },
      viuva: { e: t < 35.6 ? 'perplexo' : 'alegre', look: 0.45, ...(kv > 0 ? arco(VB, { ...VB, ...maoNoB('viuva', 1, MV) }, kv) : {}) } });
    P_('jovem', ...PJ, { ...ando('jovem', t), e: 'alegre', look: lerp(0.3, -0.45, kl), ...jv, ...(t < T_RECUA[1] ? misturaPose({ ...SOLTO_O, ...VL }, SOLTO_O, ease(t, 33.6, T_RECUA[1])) : {}) }, yS * (1 - kup));   // (sentado e levantando, as mãos juntas no colo, na frente: nenhuma mão junto da mãe ou de Jesus; soltas ao chegar)
    if (kj > 0.05) _toques.push(['jesus', 'jovem']); if (kv > 0.05) _toques.push(['viuva', 'jovem']);
    _maosDadas = { pares: [...(kj > 0.98 ? [['jesus', -1, 'jovem', 1]] : []), ...(kv > 0.98 ? [['viuva', 1, 'jovem', -1]] : [])] };
  } else if (t < 38.70) {
    // ——— 12 · "a multidão fica tomada de temor e começa:": a MULTIDÃO de Jesus (Pedro, d3, am1, anc1 e a2), em GRUPO (três profundidades: nada de fila), de cima: tomados de
    //      TEMOR (o 'assombro' reverente de 083: sobrancelhas erguidas, boca em "O", o rosto que se ergue; nada de medo, nada de riso) ———
    _cena = '12 multidao'; _foco = ['pedro', 'd3']; _alt = 0.25;
    amb('cafar');
    const al = [J2X + X12, 1.0, Z12]; camMove(t, 36.10, 38.70, pos(al, 0, D12, DY12), pos(al, 0, D12 - 0.1, DY12), al, al, 38);
    const ke = ease(t, 36.9, 37.5), aw = k => ({ e: t < 36.85 ? 'serenoN' : 'assombro', look: -0.5, ergue: 0.2 * ke, ...VL });   /* (as mãos juntas na frente: nenhuma mão junto de quem está ao lado) */
    gT({ pedro: aw('pedro'), d3: aw('d3'), am1: aw('am1'), anc1: aw('anc1'), a2: aw('a2') }, MULT135);
    _grupo = { nome: 'a multidão', ks: MULT135, n: 5 }; _temor = { ks: MULT135 };
  } else if (t < 41.25) {
    // ——— 13 · "'um grande profeta apareceu entre nós'": a mulher do cortejo (a1) e o velho, de perto, falam com ASSOMBRO (os olhos do perplexo, a boca em "O" e a de
    //      falar: nada de queixa), a palma DIREITA para cima, para Jesus (à direita) ———
    _cena = '13 profeta'; _foco = ['a1', 'velho']; _alt = 0.30;
    amb('cafar');
    const al = [B2 + X13, 1.05, -1.2]; camMove(t, 38.70, 41.25, pos(al, 0, 6.5, 0.5), pos(al, 0, 6.4, 0.5), al, al, 38);
    const kp = ease(t, 39.0, 39.4) * (1 - ease(t, 40.7, 41.1));
    gT({ a1: { e: fala(t, 38.80, 41.10, 'assombro', 'perplexo'), look: 0.55, ergue: 0.15, ...arco(SOLTO_O, FALA_JD, kp), concha: kp > 0.85 ? 'd' : null }, velho: { e: 'assombro', look: 0.55, ergue: 0.15 } },
      ['a1', 'velho']);
    _falam.push('a1'); _temor = { ks: ['a1', 'velho'] };
  } else if (t < 43.20) {
    // ——— 14 · "e 'deus visitou o seu povo',": Pedro e d3, de outro lado: erguem o rosto para o alto (o assombro reverente) ———
    _cena = '14 visitou'; _foco = ['pedro', 'd3']; _alt = 0.30;
    amb('cafar');
    const al = [J2X + X14, 1.05, Z14]; camMove(t, 41.25, 43.20, pos(al, YAW14, D14, 0.35), pos(al, YAW14, D14 - 0.1, 0.35), al, al, 38);
    const ke = ease(t, 41.6, 42.1);
    gT({ pedro: { e: 'assombro', look: -0.3, ergue: 0.2 + 0.25 * ke }, d3: { e: 'assombro', look: -0.3, ergue: 0.25 + 0.2 * ke } }, MULT135);
    _temor = { ks: ['pedro', 'd3'] };
  } else if (t < 46.75) {
    // ——— 15 · "e essa notícia sai correndo pela judeia e tudo em volta.": a ESTRADA da Judeia (o monte de 091/099), com a CÂMERA FIXA: a3 (que não estava em Naim) vai a
    //      PASSO RÁPIDO (≥ 0,8 m/s) da frente à esquerda para a direita e para o FUNDO, rumo à aldeia ao longe ([135 · revisão 2] ele SAI: nada de vir para a câmera,
    //      que lia "chegando"): na tela anda ≥ 1/3 da largura (a partida medida pela AUDIT: regra 38) ———
    _cena = '15 noticia'; _foco = ['a3']; _alt = 0.25;
    amb('monte');
    const al = [MX + X15, 0.95, Z15], camF = () => camAt(pos(al, 0, D15, DY15), al, 40, false); camF(); _camSpec = { a: 43.20, b: 46.75, f: camF };
    gT({ a3: { e: 'serenoN', look: 0.4 } }, ['a3']);
    _anda = { ks: ['a3'], dir: 1 }; _corre = { ks: ['a3'], a: 43.20, b: 46.75 }; const P3 = ONDEp('a3', t); _partida = { a3: proj(P3[0], 1.0, P3[1])[0] };
  } else if (t < 49.80) {
    // ——— 16 · "no fim, fica aquela sensação de que a dor dela foi vista": a MÃE e o FILHO de perto, de mãos dadas; ela olha para ele e sorri (ternura, sem sorriso
    //      maroto); ele olha para ela. [135 retomada] a padiola vazia continua NO CHÃO, na frente deles, e quem estava na rua continua nela (regra 113): todos entram
    //      no grp (quem cai meio dentro do quadro sai do plano inteiro) ———
    _cena = '16 vista'; _foco = ['viuva', 'jovem']; _alt = 0.35;
    amb('cafarW');
    const al = [(ONDEp('viuva', 47)[0] + JOV[0]) / 2, 1.0, -1.35]; camMove(t, 46.75, 49.80, pos(al, 0, 5.8, 1.0), pos(al, 0, 5.65, 1.0), al, al, 34);   // [135 · revisão 2] a câmera a 1,0 m (era 0,45): a padiola, mais perto, desce até a altura dos pés deles (não cobre mais as pernas; a 1,2 m o alto do quadro pegava a faixa céu+ameias, a 1,4 m a mão de d3 caía na cabeça de Pedro, atrás)
    padiola({ vazio: true }); ESC.jovem = ESC_JOVEM;
    for (const k of ['jovem', 'viuva']) poe(k, ...ONDEp(k, t));
    const MV = V3((ONDEp('viuva', t)[0] + JOV[0]) / 2 - 0.02, 0.80, (ONDEp('viuva', t)[1] + JOV[1]) / 2 + 0.05);
    gT({ ...RUA17p, viuva: { e: 'alegre', look: 0.5, queixo: 0.12, ...maoNoB('viuva', 1, MV) }, jesus: { e: 'serenoN', look: -0.4 } }, RUA17);
    P_('jovem', ...JOV, { e: 'alegre', look: -0.45, ...SOLTO_O, ...maoNoB('jovem', -1, MV) });
    _toques.push(['viuva', 'jovem']); _maosDadas = { pares: [['viuva', 1, 'jovem', -1]] };
  } else {
    // ——— 17 · "de verdade, bem ali, no meio da rua.": [135 retomada] o PLANO DE CONJUNTO final da rua (regras 113/156), com a câmera FIXA e alta: a mãe e o filho de
    //      mãos dadas no meio, Jesus ao lado deles, a padiola VAZIA no chão com os dois carregadores e, em volta, TODOS os que foram vistos aqui (a1, o velho, Pedro,
    //      d3, am1, anc1 e a2); ninguém parte (a narração não fala em partida) ———
    _cena = '17 rua'; _foco = ['viuva', 'jovem']; _alt = A17;
    amb('cafarW');
    const al = [B2 + X17, 0.6, Z17], camF = () => camAt(pos(al, 0, D17, DY17), al, F17, false); camF(); _camSpec = { a: 49.8, b: DUR, f: camF };
    padiola({ vazio: true }); ESC.jovem = ESC_JOVEM;
    for (const k of ['jovem', 'viuva']) poe(k, ...ONDEp(k, t));
    const MV = V3((ONDEp('viuva', t)[0] + JOV[0]) / 2 - 0.02, 0.80, (ONDEp('viuva', t)[1] + JOV[1]) / 2 + 0.05);
    gT({ ...RUA17p, viuva: { e: 'alegre', look: 0.5, ...maoNoB('viuva', 1, MV) }, jesus: { e: 'serenoN', look: -0.4, ...VL } }, RUA17);
    P_('jovem', ...JOV, { e: 'alegre', look: -0.45, ...SOLTO_O, ...maoNoB('jovem', -1, MV) });
    _toques.push(['viuva', 'jovem']); _maosDadas = { pares: [['viuva', 1, 'jovem', -1]] };
    _fimLugar = { ks: [...RUA17, 'jovem'], padiola: true };
  }
  // [135 · W11] a LUZ sobre o jovem (o feixe suave de 105/110, de fora do quadro até o peito desenhado, ATRÁS da padiola + o brilho atrás do peito), POSTA depois do catre() do quadro
  if (_luzJovem && CAMA2D.m.visible && _luzJovem.o > 0.01) { const oL = _luzJovem.o * (TESTE === 'luzFraca135' ? 0.2 : 1);   /* (o caso luzFraca135 no LIMITE: a 20% o ganho medido é 39 < 40 [135 retomada: a 19% caiu para 38 com a câmera nova do 10]; a 100% é 110–123) */ luzCura(oL); brilhoCama(oL); }
