  // [169] os planos. Efeitos e objetos presos a cartões são POSTOS DEPOIS do P_/grp do quadro (W11 / regra 198): nada usa a posição de outro quadro.
  const G3 = (LL, p, pf) => grp(LL, p, {}, pf || ((k, tt) => LL[k]));
  ESC.filho = 0.72;   // o menino (a escala de criança de 104/110)
  for (const G of [POTE, BOTIJA, TIGELA_V, LENHA]) G.visible = false; PAO3.visible = false; FIO.visible = false; FOGO_F.visible = false; AZEITE_T.visible = false;
  // os objetos PARADOS no banco (o pote, a botija, a tigela e, de 28,4 a 56,46, o feixe deitado); 'fora' = os que estão nas mãos neste plano
  const nivelPote = tt => tt >= 59.95 ? 1.0 : 0.12;   // (S4) um PUNHADO até o pão do 21; CHEIO depois dos dias que passam
  const bancoProps = (fora = []) => { const lista = [];
    if (!fora.includes('pote')) { poteNivel(nivelPote(t)); poeObj(POTE, POTE_P.clone().setY(BANCO_H9 + POTE_HT / 2), POTE_HT); lista.push(['pote', POTE, BANCO_H9]); }
    if (!fora.includes('botija')) { poeObj(BOTIJA, BOTIJA_P.clone().setY(BANCO_H9 + BOTIJA_HT / 2), BOTIJA_HT); lista.push(['botija', BOTIJA, BANCO_H9]); }
    if (!fora.includes('tigela')) { TIGELA_V.visible = true; TIGELA_V.position.copy(TIGELA_P); TIGELA_V.updateMatrixWorld(true); lista.push(['tigela', TIGELA_V, BANCO_H9]); if (t >= 66.0) { AZEITE_T.visible = true; AZEITE_T.position.y = 0.07; } }   // [v170 rev] o nível do fim do 24 (0,035 + 0,035)
    if (!fora.includes('lenha') && t >= 28.4 && t < 56.46) { poeLenha(LENHA_P, 1); lista.push(['lenha', LENHA, BANCO_H9]); }
    // (regra 68, como o cenário herdado em nuvensDoPlano) o objeto PARADO no banco que ficaria CORTADO pela borda em alguma amostra do plano sai do plano INTEIRO; o que fica é conferido pela S2/S3
    const key = _cena; if (!_propCache[key] && _camSpec) { const fora2 = new Set(); for (const tt of [_camSpec.a, (_camSpec.a + _camSpec.b) / 2, _camSpec.b - 1e-3]) { _camSpec.f(tt); for (const [n, G] of lista) if (cortado(G)) fora2.add(n); } _camSpec.f(t); _propCache[key] = fora2; }
    for (const [n, G, y] of lista) { if (_propCache[key] && _propCache[key].has(n) && TESTE !== 'propCortado') { G.visible = false; if (n === 'tigela') AZEITE_T.visible = false; continue; } _pousa.push({ nome: n, G, y }); } };
  // segura o objeto G (meio em C) com as duas mãos de k: devolve as poses dos braços; registra a S1
  const segura2 = (k, C, w, dv = 8) => { const M = maosBaixo(k, C, w, dv); _segObj = { k, C: C.clone() }; return { ...SOLTO_O, ...M }; };
  const ida = (A, B, k) => arco(A, B, k);
  if (t < 2.77) {
    // ——— 01 · "a viúva de sarepta tá no limite:": a VIÚVA de perto (o momento-título: ≥ 40%), junto da casa, preocupada: o olhar baixo, sem lágrima ———
    _cena = '01 limite'; _foco = ['viuva']; _alt = 0.40;
    amb('dia');
    closeA(H_R, 0, 2.77, -6, -3, 3.3, 3.15, 1.3, 34, 0.1);
    bancoProps();
    G3({ viuva: H_R }, { viuva: { e: 'sad', look: -0.1, queixo: 0.2 * ease(t, 1.6, 2.2) } });
  } else if (t < 5.07) {
    // ——— 02 · "seca pegando forte,": aberto e baixo: o chão RACHADO, os arbustos secos, o céu limpo sem nuvem de chuva; a viúva olha para o céu ———
    _cena = '02 seca'; _foco = ['viuva']; _alt = 0.25;
    amb('dia');
    const al = [SAR - 1.95, 1.05, -4.2]; camMove(t, 2.77, 5.07, pos(al, -24, 6.4, -0.05), pos(al, -20, 6.1, -0.05), al, al, F_ABERTO);
    bancoProps();
    const ke = ease(t, 3.2, 3.7);
    G3({ viuva: H_R }, { viuva: { e: 'sad', look: lerp(0.0, 0.15, ke), ergue: 0.9 * ke, cima: 0.25 * ke } });
  } else if (t < 9.5) {
    // ——— 03 · "ela e o filho com praticamente nada pra comer.": a mãe ergue o CESTO e olha dentro: VAZIO (o fundo escuro); o filho ao lado olha também; os dois tristes ———
    _cena = '03 nada'; _foco = ['viuva', 'filho']; _alt = 0.25;
    amb('dia');
    const al = [SAR - 1.4, 0.95, -4.1]; camMove(t, 5.07, 9.5, pos(al, 0, 5.35, 0.35), pos(al, 0, 5.3, 0.35), al, al, F_ABERTO);
    bancoProps();
    const kt = ease(t, 5.6, 6.1);
    G3({ viuva: H_R, filho: rel(-1.89, -4.05) }, { viuva: { e: 'sad', look: 0.5 * kt, cabeca: 4 * kt, queixo: 0.3 * kt, ...arco(SOLTO_O, CESTO_SOBE, kt), segura: true }, filho: { e: 'sad', look: 0.55, queixo: 0.2 } });
    if (_pose.viuva) cestoVazio169('viuva', 0, L);
    _obj = ['cesto vazio', [CESTO_E.m]]; _objMin = 0.10; _cestoVazio = { k: 'viuva' };
  } else if (t < 12.5) {
    // ——— 04 · "aí o elias chega na porta da cidade": a câmera FIXA diante da muralha; ELIAS (o profeta: manto de pelo, turbante de pano) atravessa da esquerda e PARA
    //      diante da PORTA DA CIDADE (o arco escuro atrás) ———
    _cena = '04 chega'; _foco = ['elias']; _alt = 0.25;
    amb('dia');
    const al = [SAR - 7.4, 1.0, -3.0], camF = () => camAt(pos(al, 0, 8.6, -0.2), al, F_ABERTO, false); camF(); _camSpec = { a: 9.5, b: 12.5, f: camF };
    const w = eliasP(t);
    G3({ elias: E1 }, { elias: { e: 'serenoN', look: 0.25, ...passoDe('elias', t, w) } }, (k, tt) => eliasP(tt).p);
    _anda = { ks: ['elias'], dir: 1 };
  } else if (t < 14.15) {
    // ——— 05 · "e vê ela catando lenha,": Elias, parado à esquerda, VIRA a cabeça para ela; a viúva, à direita, PEGA o FEIXE de lenha encostado no monte e o ergue nas mãos ———
    _cena = '05 lenha'; _foco = ['elias', 'viuva']; _alt = 0.25;
    amb('dia');
    const al = [SAR - 5.45, 0.95, -3.4]; camMove(t, 12.5, 14.15, pos(al, 18, 8.4, 0.0), pos(al, 18, 8.2, 0.0), al, al, F_ABERTO);   // (a câmera BAIXA: as cabeças ficam acima do vão da porta da cidade — regra 109)
    poe('viuva', ...VP);
    const P0 = V3(PILHA_L.x + 0.16, PILHA_H + LENHA_HT / 2 * Math.cos(0.35) + 0.012, PILHA_L.z), Pm = naFrente('viuva', 660, 0.1), T = [12.95, 13.35], C = objEm(t, [T[0], T[1], 99, 99], P0, P0, Pm);
    const kp = ease(t, 12.6, T[0] - 0.02), M = segura2('viuva', C, 0.12);
    poeLenha(C, 0); if (t < T[0]) { _segObj = null; _pousa.push({ nome: 'lenha', G: LENHA, y: PILHA_H }); }   // (o feixe amarrado EM PÉ em cima do monte; ela o tira dali e o traz à frente do corpo)
    const kv = ease(t, 12.55, 12.9);
    G3({ elias: E1, viuva: VP }, { elias: { e: 'serenoN', look: lerp(0.0, 0.6, kv), cabeca: 4 * kv }, viuva: { e: 'serenoN', look: 0.0, queixo: 0.25, ...(t < T[0] ? alcanca('viuva', M, kp) : M) } });
    _olhar = { k: 'elias', lado: 1, a: 12.55, b: 12.9 };   // (O1 · regra 131: "vê" vira a cabeça e as pupilas)
    _obj = ['lenha', [LENHA]]; _objMin = 0.10;
  } else if (t < 16.7) {
    // ——— 06 · "e manda na maior calma:": Elias de perto, tranquilo, um sorriso leve; a mão direita começa a se abrir para ela ———
    _cena = '06 calma'; _foco = ['elias']; _alt = 0.40;
    amb('dia');
    closeA(E1, 14.15, 16.7, -10, -7, 3.85, 3.7, 1.3, 34, 0.1);   // [v170 rev] um pouco mais aberto: a palma que se abre no fim fica a ≥ 8% da borda direita
    const k6 = ease(t, 16.05, 16.5);   // [v170 rev] a mão direita de Elias se abre para ela AINDA no close (de perto o caminho fica longe do cabelo comprido; no 07, pequeno, ele já a tem aberta: regras 81/199)
    G3({ elias: E1 }, { elias: { e: t < 14.55 ? 'serenoN' : 'alegre', look: 0.55, cabeca: 3, ...viaFora(SOLTO_O, VOCE_D, k6), concha: k6 > 0.85 ? 'd' : null } });   // (o sorriso nasce DENTRO do plano: regra 81)
  } else if (t < 19.6) {
    // ——— 07 · "'me traz um pouco de água pra eu beber?'": os dois: Elias pede com a PALMA PARA CIMA estendida para ela; ela, com o feixe nas mãos, olha para ele ———
    _cena = '07 agua'; _foco = ['elias', 'viuva']; _alt = 0.25;
    amb('dia');
    const al = [SAR - 5.45, 0.95, -3.4]; camMove(t, 16.7, 19.6, pos(al, 6, 8.3, 0.1), pos(al, 6, 8.1, 0.1), al, al, F_ABERTO);
    poe('viuva', ...VP); const C = naFrente('viuva', 660, 0.1), M = segura2('viuva', C, 0.12); poeLenha(C, 0);
    G3({ elias: E1, viuva: VP }, { elias: { e: fala(t, 17.2, 19.08, 'falaAlegre', 'alegre'), look: 0.6, cabeca: 3, ...VOCE_D, concha: 'd' }, viuva: { e: 'serenoN', look: -0.55, ...M } });   // [v170 rev] a palma PARA CIMA estendida para ela o plano todo (aberta no fim do 06): pequeno no quadro, o caminho do repouso até ela passava a 2,8% do cabelo comprido (regra 199)
    _falam.push('elias'); _obj = ['lenha', [LENHA]]; _objMin = 0.10;
  } else if (t < 21.4) {
    // ——— 08 · "quando ela vai,": a câmera FIXA; ela PARTE para a direita (para casa) com o feixe nas mãos, cruzando ≥ 1/3 da largura (regra 38) ———
    _cena = '08 vai'; _foco = ['viuva']; _alt = 0.25;
    amb('dia');
    const al = [SAR - 3.9, 1.0, -3.9], camF = () => camAt(pos(al, 0, 6.6, 0.6), al, F_ABERTO, false); camF(); _camSpec = { a: 19.6, b: 21.4, f: camF };
    const w = viuvaP(t); poe('viuva', ...w.p); const C = naFrente('viuva', 660, 0.1), M = segura2('viuva', C, 0.12); poeLenha(C, 0);
    G3({ viuva: VP }, { viuva: { e: 'serenoN', look: 0.35, ...M, ...passoDe('viuva', t, w) } }, (k, tt) => viuvaP(tt).p);
    _anda = { ks: ['viuva'], dir: 1 }; _partida = { viuva: proj(w.p[0], 1.0, w.p[1])[0] };
    _obj = ['lenha', [LENHA]]; _objMin = 0.10;
  } else if (t < 25.65) {
    // ——— 09 · "ele ainda puxa: 'e traz também um pedaço de pão'.": Elias, de outro lado, estende a palma para ela (que vai, à direita) e pede ———
    _cena = '09 puxa'; _foco = ['elias']; _alt = 0.30;
    amb('dia');
    closeA(E1, 21.4, 25.65, -14, -17, 4.3, 4.1, 1.2, 34, 0.15);
    const kp = ease(t, 21.5, 21.95) * (1 - ease(t, 25.0, 25.5));
    G3({ elias: E1 }, { elias: { e: fala(t, 23.06, 25.11, 'falaAlegre', 'alegre'), look: 0.6, cabeca: 3, ...arco(SOLTO_O, CHAMA_D, kp), concha: kp > 0.85 ? 'd' : null } });
    _falam.push('elias');
  } else if (t < 29.3) {
    // ——— 10 · "ela vira e solta a real, sem rodeio:": parada atrás da ponta do banco, ela VIRA a cabeça e os olhos para Elias (à esquerda) e, séria, POUSA o feixe deitado no banco ———
    _cena = '10 vira'; _foco = ['viuva']; _alt = 0.30;
    amb('dia');
    const al = [H_R[0] + 0.15, 1.0, -4.1]; camMove(t, 25.65, 29.3, pos(al, -14, 5.2, 0.5), pos(al, -14, 5.0, 0.5), al, al, F_ABERTO);
    bancoProps(['lenha']);
    poe('viuva', ...H_R);
    const T = [27.55, 28.3], Pm = naFrente('viuva', 660, 0.1), P1 = LENHA_P.clone(), C = t < T[0] ? Pm : Pm.clone().lerp(P1, ease(t, T[0], T[1])), dk = ease(t, T[0], T[1]);
    poeLenha(C, dk); const M = segura2('viuva', C, 0.12), kr = ease(t, 26.25, 26.65), ks = ease(t, 28.35, 28.75);
    if (t >= T[1]) { _segObj = null; _pousa.push({ nome: 'lenha', G: LENHA, y: BANCO_H9 }); }
    G3({ viuva: H_R }, { viuva: { e: 'serenoN', look: lerp(0.3, -0.6, kr), cabeca: lerp(2, -5, kr), queixo: 0.2 * dk * (1 - ks), ...(t < T[1] ? M : arco(M, SOLTO_O, ks)) } });
    _olhar = { k: 'viuva', lado: -1, a: 26.25, b: 26.65 };
    if (dk < 0.6) { _obj = ['lenha', [LENHA]]; _objMin = 0.10; }   // (o objeto do VERBO enquanto está nas mãos; deitado no banco ele já é cenário do 11)
  } else if (t < 30.93) {
    // ——— 11 · "'não tenho pão,": ela dá o passo até o pote e diz que não, com a PALMA à frente do peito e a cabeça balançando, triste ———
    _cena = '11 nao'; _foco = ['viuva']; _alt = 0.30;
    amb('dia');
    const al = [SAR - 0.75, 1.15, -4.2], camF = () => camAt(pos(al, -6, 6.3, 0.3), al, F_ABERTO, false); camF(); _camSpec = { a: 29.3, b: 30.93, f: camF };
    bancoProps();
    const w = viuvaP(t), ng = 8 * Math.sin((t - 30.2) * 9) * pulso(t, 30.2, 0.65);
    G3({ viuva: H_B }, { viuva: { e: t < 29.55 ? 'serenoN' : fala(t, 29.71, 30.61, 'falaTriste', 'sad'), look: -0.5, cabeca: -3, nega: ng, ...passoDe('viuva', t, w) } }, (k, tt) => viuvaP(tt).p);
    _anda = { ks: ['viuva'], dir: 1 }; _falam.push('viuva');
  } else if (t < 34.3) {
    // ——— 12 · "só um punhado de farinha e um pouco de azeite…": ela PEGA o POTE do banco, ergue e INCLINA a boca para nós: lá no fundo, só um PUNHADO de farinha;
    //      em "azeite" olha para a BOTIJA no banco ———
    _cena = '12 punhado'; _foco = ['viuva']; _alt = 0.30;
    amb('dia');
    const al = [SAR - 0.1, 0.95, -4.0]; camMove(t, 30.93, 34.3, pos(al, 8, 4.85, 0.75), pos(al, 8, 4.7, 0.75), al, al, F_PERTO);   // [v170 rev] 10% mais longe: a botija a ≥ 8% da borda (estava a 5,1%)
    bancoProps(['pote']); poe('viuva', ...H_B);
    const P0 = POTE_P.clone().setY(BANCO_H9 + POTE_HT / 2), Pm = naFrente('viuva', 660, 0.1), T = [31.25, 31.65], C = objEm(t, [T[0], T[1], 99, 99], P0, P0, Pm), inc = 0.75 * ease(t, 31.7, 32.1);
    poteNivel(nivelPote(t)); poeObj(POTE, C, POTE_HT, inc); const M = segura2('viuva', C, 0.13), kp = ease(t, 30.95, T[0] - 0.02);
    if (t < T[0]) { _segObj = null; _pousa.push({ nome: 'pote', G: POTE, y: BANCO_H9 }); }
    const ka = ease(t, 32.9, 33.25);
    G3({ viuva: H_B }, { viuva: { e: fala(t, 31.26, 33.9, 'falaTriste', 'sad'), look: lerp(-0.2, 0.55, ka), queixo: 0.3 * (1 - ka), ...(t < T[0] ? alcanca('viuva', M, kp) : M) } });
    _falam.push('viuva'); _obj = ['pote', [POTE]]; _objMin = 0.10; _pote = { nivel: POTE.userData.nivel };
  } else if (t < 38.75) {
    // ——— 13 · "tô pegando lenha pra fazer a última comida pra mim e pro meu filho,": ela devolve o pote ao banco; em "filho" vira para o MENINO, que está ao lado, e abre a palma para ele ———
    _cena = '13 filho'; _foco = ['viuva', 'filho']; _alt = 0.25;
    amb('dia');
    const al = [SAR + 0.35, 0.95, -4.3]; camMove(t, 34.3, 38.75, pos(al, -4, 6.4, 0.4), pos(al, -4, 6.2, 0.4), al, al, F_ABERTO);
    bancoProps(['pote']); poe('viuva', ...H_B);
    const P1 = POTE_P.clone().setY(BANCO_H9 + POTE_HT / 2), Pm = naFrente('viuva', 660, 0.1), T = [34.45, 34.95], C = t < T[0] ? Pm : Pm.clone().lerp(P1, ease(t, T[0], T[1])), inc = 0.75 * (1 - ease(t, 34.35, 34.7));
    poteNivel(nivelPote(t)); poeObj(POTE, C, POTE_HT, inc); const M = segura2('viuva', C, 0.13), ks = ease(t, T[1] + 0.05, T[1] + 0.45);
    if (t >= T[1]) { _segObj = null; _pousa.push({ nome: 'pote', G: POTE, y: BANCO_H9 }); }
    const kf = ease(t, 37.35, 37.8), kp = ease(t, 37.5, 37.95) * (1 - ease(t, 38.3, 38.7));
    const braco = t < T[1] ? M : t < 37.5 ? arco(M, SOLTO_O, ks) : arco(SOLTO_O, PALMA_DA, kp);
    G3({ viuva: H_B, filho: rel(0.95, -4.6) }, { viuva: { e: fala(t, 34.7, 38.43, 'falaTriste', 'sad'), look: lerp(-0.4, 0.55, kf), cabeca: lerp(-2, 4, kf), ...braco, concha: t >= 37.5 && kp > 0.85 ? 'd' : null }, filho: { e: 'sad', look: -0.5 } });
    _olhar = { k: 'viuva', lado: 1, a: 37.35, b: 37.8 }; _falam.push('viuva');
  } else if (t < 40.6) {
    // ——— 14 · "e depois é isso'.": ela de perto, triste, o olhar baixo (o fim da comida) ———
    _cena = '14 isso'; _foco = ['viuva']; _alt = 0.40;
    amb('dia');
    closeA(H_B, 38.75, 40.6, -4, -2, 3.65, 3.55, 1.25, 34, 0.12);   // [v170 rev] o pote a ≥ 8% da borda de baixo
    bancoProps();
    G3({ viuva: H_B }, { viuva: { e: fala(t, 39.07, 40.06, 'falaTriste', 'sad'), look: 0.0, queixo: 0.35 * ease(t, 39.4, 39.9) } });
    _falam.push('viuva');
  } else if (t < 43.69) {
    // ——— 15 · "e ele: 'não fica com medo;": Elias de perto, junto da casa, sorriso calmo, a palma PARA CIMA para ela ———
    _cena = '15 medo'; _foco = ['elias']; _alt = 0.40;
    amb('dia');
    closeA(E2, 40.6, 43.69, 10, 8, 4.5, 4.4, 1.3, 34, 0.1);   // [v170 rev] um pouco mais aberto: o brilho no corte 15 → 16 (o manto escuro enchia o quadro: 133 → 163)
    bancoProps();
    const kp = ease(t, 41.3, 41.75);
    G3({ elias: E2 }, { elias: { e: fala(t, 42.46, 43.42, 'falaAlegre', 'alegre'), look: 0.55, cabeca: 3, ...arco(SOLTO_O, PALMA_DA, kp), concha: kp > 0.85 ? 'd' : null } });
    _falam.push('elias');
  } else if (t < 45.92) {
    // ——— 16 · "faz do jeito que você falou,": os dois; em "você" a palma de Elias, PARA CIMA, vai estendida para ela (regra 58) ———
    _cena = '16 voce'; _foco = ['elias', 'viuva']; _alt = 0.25;
    amb('dia');
    const al = [SAR - 0.92, 0.95, -3.7]; camMove(t, 43.69, 45.92, pos(al, 6, 7.6, 0.4), pos(al, 6, 7.45, 0.4), al, al, F_ABERTO);   // [v170 rev] a mira 20 cm à esquerda: a botija (a 5,6% da borda) e a tigela saem do quadro inteiras (regra 68); a distância de antes (o brilho do corte 15 → 16)
    bancoProps();
    const kv = ease(t, 44.5, 44.95);
    G3({ elias: E2, viuva: H_B }, { elias: { e: fala(t, 43.96, 45.65, 'falaAlegre', 'alegre'), look: 0.6, cabeca: 3, ...arco(PALMA_DA, VOCE_D, kv), concha: 'd' }, viuva: { e: 'serenoN', look: -0.55, cabeca: -3 } });
    _falam.push('elias');
  } else if (t < 48.65) {
    // ——— 17 · "só que primeiro faz um bolinho pra mim…": Elias, sorrindo; em "pra mim" a palma DEITADA no peito, abaixo da barba ———
    _cena = '17 bolinho'; _foco = ['elias']; _alt = 0.35;
    amb('dia');
    closeA(E2, 45.92, 48.65, 10, 12, 3.9, 3.8, 1.25, 34, 0.12);
    bancoProps();
    const kv = ease(t, 46.0, 46.4), km = ease(t, 47.9, 48.25) * (1 - ease(t, 48.3, 48.6));   // ("pra mim": a cabeça inclina, o sorriso; sem a mão no peito: a barba longa, regra 199)
    G3({ elias: E2 }, { elias: { e: fala(t, 46.19, 48.37, 'falaAlegre', 'alegre'), look: 0.5, cabeca: 2, ...arco(VOCE_D, PALMA_DA, kv), concha: 'd', cabeca: 2 + 4 * km } });
    _falam.push('elias');
  } else if (t < 50.7) {
    // ——— 18 · "depois você faz pra vocês,": a mãe e o FILHO: em "vocês" ela olha para o menino e os dois sorriem (há esperança) ———
    _cena = '18 voces'; _foco = ['viuva', 'filho']; _alt = 0.25;
    amb('dia');
    const al = [SAR + 0.35, 0.95, -4.3]; camMove(t, 48.65, 50.7, pos(al, 12, 6.6, 0.45), pos(al, 12, 6.4, 0.45), al, al, F_ABERTO);
    bancoProps();
    const kf = ease(t, 49.6, 50.0);
    G3({ viuva: H_B, filho: rel(0.95, -4.6) }, { viuva: { e: t < 49.75 ? 'serenoN' : 'alegre', look: lerp(-0.5, 0.55, kf), cabeca: lerp(-3, 3, kf) }, filho: { e: t < 49.9 ? 'serenoN' : 'alegre', look: -0.55 } });
  } else if (t < 54.77) {
    // ——— 19 · "porque a farinha não vai acabar e o azeite não vai faltar": de perto, o POTE e a BOTIJA no banco, e ela atrás: em "farinha" olha para o pote, em "azeite" para a botija ———
    _cena = '19 promessa'; _foco = ['viuva']; _alt = 0.30;
    amb('dia');
    const al = [SAR - 0.1, 0.95, -4.0]; camMove(t, 50.7, 54.77, pos(al, -6, 5.0, 0.8), pos(al, -6, 4.8, 0.8), al, al, F_PERTO);   // [v170 rev] a botija estava a 3,5% da borda (S2)
    bancoProps();
    const kpo = ease(t, 51.0, 51.4), kbo = ease(t, 52.7, 53.1);
    G3({ viuva: H_B }, { viuva: { e: 'alegre', look: lerp(lerp(0.0, -0.2, kpo), 0.5, kbo), queixo: 0.3 * kpo } });
    _obj = ['o pote e a botija', [POTE, BOTIJA]]; _objMin = 0.10;
  } else if (t < 56.46) {
    // ——— 20 · "até voltar a chover'.": Elias ergue o rosto para o céu limpo, a palma para cima ———
    _cena = '20 chover'; _foco = ['elias']; _alt = 0.35;
    amb('dia');
    closeA(E2, 54.77, 56.46, -26, -24, 3.8, 3.65, 1.3, 34, -0.15);
    bancoProps();
    const ke = ease(t, 54.95, 55.4);
    G3({ elias: E2 }, { elias: { e: 'alegre', look: lerp(0.5, 0.1, ke), ergue: 1.1 * ke, cima: 0.25 * ke, ...arco(SOLTO_O, CEU_P, ke), concha: ke > 0.85 ? 'd' : null } });
  } else if (t < 59.95) {
    // ——— 21 · "do nada ela acredita e faz,": junto do FORNO aceso, ela segura o BOLINHO de frente; em "acredita" faz que sim e sorri; em "faz" DEITA o pão na chapa ———
    _cena = '21 faz'; _foco = ['viuva']; _alt = 0.30;
    amb('dia');
    const al = [H_F[0], 0.82, -4.0]; camMove(t, 56.46, 59.95, pos(al, -8, 3.8, 0.65), pos(al, -8, 3.7, 0.65), al, al, F_PERTO);   // [v170 rev] mais perto: o pão a ≥ 11% da altura (estava a 10%)
    bancoProps(); FOGO_F.visible = true;
    poe('viuva', ...H_F);
    const T = [58.6, 59.15], Pm = naFrente('viuva', 690, 0.2).add(V3(0, 0.08, 0)), P1 = V3(FORNO_C.x, FORNO_H + 0.05 + 0.035, FORNO_C.z), C = t < T[0] ? Pm : Pm.clone().lerp(P1, ease(t, T[0], T[1])), dk = ease(t, T[0], T[1]);
    PAO3.visible = true; PAO3.quaternion.setFromAxisAngle(camR(), Math.PI / 2 * (1 - dk)); PAO3.position.copy(C); PAO3.updateMatrixWorld();
    const M = segura2('viuva', C, PAO_PERTO / 2 + 0.03, 20), ks = ease(t, T[1] + 0.05, T[1] + 0.45);   // [v170 rev] as mãos um pouco abaixo do meio do pão: os braços quase retos na descida (o cotovelo direito abria 45 px: mão no quadril, regra 82)
    if (t >= T[1]) { _segObj = null; _pousa.push({ nome: 'pão', G: PAO3, y: FORNO_H + 0.05, raio: 0.035 }); }
    const sim = 5 * Math.sin((t - 57.9) * 10) * pulso(t, 57.9, 0.6);
    G3({ viuva: H_F }, { viuva: { e: t < 57.85 ? 'serenoN' : 'alegre', look: 0.0, cabeca: sim, queixo: 0.15 + 0.15 * dk, ...(t < T[1] ? M : arco(M, SOLTO_O, ks)) } });
    if (t < T[0]) { _obj = ['pão', [PAO3]]; _objMin = 0.10; }
  } else if (t < 61.95) {
    // ——— 22 · "e aí os dias vão passando": a câmera FIXA na casa; o DIA passa no céu só por tons CLAROS (regras 15/23): dia parado → azul-claro → creme → TARDE DOURADA
    //      parada → creme da manhã → azul-claro da manhã → dia parado (a manhã seguinte, a do 23). Sem lilás nem magenta; a luz no rosto só esquenta um pouco ———
    //      [v170 rev 2] o plano começa em 59,95 (o pão já está na chapa desde 59,15) e vai até 61,95 ("a panela" começa em 61,97): três estados PARADOS de ≥ 0,3 s
    _cena = '22 dias'; _foco = ['viuva']; _alt = 0.25;
    const R22 = [['dia', 60.3], ['ceuClaro', 60.47], ['ceuCreme', 60.62], ['ceuDourado', 60.8], ['ceuDourado', 61.15], ['manhaCreme', 61.32], ['manhaClaro', 61.47], ['dia', 61.65]];
    if (t < R22[0][1] || t >= R22[R22.length - 1][1]) amb('dia'); else { let i = 0; while (t >= R22[i + 1][1]) i++; amb(R22[i][0], R22[i + 1][0], (t - R22[i][1]) / (R22[i + 1][1] - R22[i][1])); }
    _diaCeu = { k: 1 };
    const al = [SAR + 0.8, 1.15, -4.4], camF = () => camAt(pos(al, 0, 9.0, 0.5), al, F_ABERTO, false); camF(); _camSpec = { a: 59.95, b: 61.95, f: camF };
    bancoProps(); FOGO_F.visible = true;
    G3({ viuva: H_F, filho: F_PORTA }, { viuva: { e: 'alegre', look: 0.4 }, filho: { e: 'alegre', look: -0.4 } });
  } else if (t < 64.04) {
    // ——— 23 · "e a panela continua com farinha,": OUTRA MANHÃ: ela pega o pote de novo e inclina a boca para nós: CHEIO de farinha ———
    _cena = '23 cheio'; _foco = ['viuva']; _alt = 0.30;
    amb('dia');
    const al = [SAR - 0.02, 0.95, -4.0]; camMove(t, 61.95, 64.04, pos(al, -9, 4.75, 0.75), pos(al, -9, 4.6, 0.75), al, al, F_PERTO);   // [v170 rev] a botija estava a 2,4% da borda (S2): 8 cm de mira para a direita e 8% mais longe
    bancoProps(['pote']); poe('viuva', ...H_B);
    const P0 = POTE_P.clone().setY(BANCO_H9 + POTE_HT / 2), Pm = naFrente('viuva', 660, 0.1), T = [62.2, 62.6], C = objEm(t, [T[0], T[1], 99, 99], P0, P0, Pm), inc = 0.75 * ease(t, 62.65, 63.05);
    poteNivel(nivelPote(t)); poeObj(POTE, C, POTE_HT, inc); const M = segura2('viuva', C, 0.13), kp = ease(t, 61.98, T[0] - 0.02);
    if (t < T[0]) { _segObj = null; _pousa.push({ nome: 'pote', G: POTE, y: BANCO_H9 }); }
    G3({ viuva: H_B }, { viuva: { e: 'alegre', look: 0.0, queixo: 0.25 * ease(t, 62.6, 63.0), ...(t < T[0] ? alcanca('viuva', M, kp) : M) } });
    _obj = ['pote', [POTE]]; _objMin = 0.10; _pote = { nivel: POTE.userData.nivel };
  } else if (t < 66.65) {
    // ——— 24 · "a botija continua com azeite,": ela dá o passo até a botija, pega e INCLINA sobre a tigela: o fio de AZEITE desce na vertical e a tigela enche ———
    _cena = '24 azeite'; _foco = ['viuva']; _alt = 0.30;
    amb('dia');
    const al = [SAR + 0.12, 0.95, -4.0]; camMove(t, 64.04, 66.65, pos(al, 8, 6.1, 0.65), pos(al, 8, 5.95, 0.65), al, al, F_PERTO);   // [v170 rev] mais aberto que o 23 (regra 78: tamanho ≥ 15% diferente)
    bancoProps(['botija']);
    const w = viuvaP(t); poe('viuva', ...w.p);
    const P0 = BOTIJA_P.clone().setY(BANCO_H9 + BOTIJA_HT / 2), Pm = V3(TIGELA_P.x - 0.24, BANCO_H9 + 0.18, TIGELA_P.z - 0.02), T = [64.9, 65.2, 66.12, 66.36], C = objEm(t, T, P0, P0, Pm), inc = 1.75 * ease(t, 65.15, 65.45) * (1 - ease(t, 65.92, 66.12));
    poeObj(BOTIJA, C, BOTIJA_HT, 0, inc); const M = segura2('viuva', C, 0.13, 18), kp = ease(t, 64.65, T[0] - 0.02), ks = ease(t, T[3] + 0.02, T[3] + 0.27);
    if (t < T[0] || t >= T[3]) { _segObj = null; _pousa.push({ nome: 'botija', G: BOTIJA, y: BANCO_H9 }); }   // (no banco antes de pegar e depois de devolver)
    const ko = ease(t, 65.38, 65.53), kr = ease(t, 65.9, 66.02), nv = 0.035 + 0.035 * ease(t, 65.45, 66.0);   // (o fio desce do bico, a tigela enche NA palavra "azeite" 65,68–66,29; ao endireitar a botija o fio cai inteiro para a tigela)
    if (ko - kr > 0.01) { const Bw = BOTIJA.localToWorld(BICO_L.clone()), E = V3(Bw.x, BANCO_H9 + nv, Bw.z), L2 = Math.max(0.01, Bw.y - E.y), top = Bw.y - L2 * kr, bot = Bw.y - L2 * ko;
      FIO.visible = true; FIO.position.set(Bw.x, (top + bot) / 2, Bw.z); FIO.scale.set(1, top - bot, 1); FIO.updateMatrixWorld();
      _fio = { k: 'viuva', bico: V3(Bw.x, top, Bw.z), fim: V3(Bw.x, bot, Bw.z), alvo: E, chega: ko >= 0.99 }; }
    if (t >= 65.45) { AZEITE_T.visible = true; AZEITE_T.position.y = nv; TIGELA_V.updateMatrixWorld(true); }
    const braco = t < T[0] ? alcanca('viuva', M, kp) : t < T[3] ? M : reta(M, SOLTO_O, ks);   // (pega, despeja, devolve e SOLTA: as mãos caídas antes do corte)
    G3({ viuva: H_B }, { viuva: { e: 'alegre', look: 0.35, queixo: 0.3 * ease(t, 65.1, 65.5) * (1 - ease(t, 66.1, 66.4)), ...braco, ...passoDe('viuva', t, w) } }, (k, tt) => viuvaP(tt).p);
    _anda = { ks: ['viuva'], dir: 1 }; _obj = ['a botija', [BOTIJA]]; _objMin = 0.10;
  } else if (t < 69.63) {
    // ——— 25 · "e os três comem por muito tempo.": Elias, a viúva e o menino, juntos diante do banco, cada um com o seu pão; em "comem" o menino MORDE o dele; todos sorriem ———
    _cena = '25 comem'; _foco = ['elias', 'viuva', 'filho']; _alt = 0.25; _grupo = { nome: 'os três', ks: ['elias', 'viuva', 'filho'], n: 3 };
    amb('dia');
    const al = [SAR - 0.41, 0.9, -3.1]; camMove(t, 66.65, 69.63, pos(al, 0, 7.05, 0.35), pos(al, 0, 6.95, 0.35), al, al, F_ABERTO);   // [v170 rev] mais perto e o menino mais à frente: ele estava com 24% (< 25%)
    bancoProps();
    const kb = ease(t, 67.05, 67.29), kb2 = lin(t, 67.295, 2 / 30), kd2 = lin(t, 67.8, 2 / 30), kd = ease(t, 67.87, 68.15), vai = t < 67.8, k2 = vai ? kb2 : 1 - kd2, arms = bocaCaminho2(PAO_D, BOCA_PAO, vai ? kb : 1 - kd, k2), mord = t >= 67.46;
    G3({ elias: rel(-1.15, -3.2), viuva: rel(-0.3, -3.25), filho: rel(0.27, -2.5) }, { elias: { e: 'alegre', look: 0.45, ...PAO_E, paoMao: 'e' }, viuva: { e: 'alegre', look: 0.45, ...angCaminho(SOLTO_O, PAO_E, ease(t, 66.75, 67.2)), paoMao: 'e' },   // [v170 rev] das mãos soltas do fim do 24 (regra 81) ao pão na mão ESQUERDA (a direita estendida encostava no menino: 3%)
      filho: { e: t < 67.8 ? 'serenoN' : 'alegre', look: 0, queixo: 0.3 * k2, ...arms, paoMao: 'd', paoMordido: mord, ...(kb > 0.3 && kd < 0.7 ? { bracoFrente: 'd' } : {}) } });
    if (_pose.filho) _pose.filho.paoMordido = mord;
    _come = { k: 'filho', palavra: 67.46 };
    if (_pose.filho) segura('pão', 'filho', 1, maoW('filho', 1), '#d89a4a');   // (o pão SEGURO na mão do menino a caminho da boca: as checagens de objeto na mão — a pega e a cor contra a roupa — valem)
  } else if (t < 72.07) {
    // ——— 26 · "no começo era despedida,": ela de perto, lembrando: o rosto sério, o olhar baixo ———
    _cena = '26 despedida'; _foco = ['viuva']; _alt = 0.40;
    amb('dia');
    closeA(rel(-0.3, -3.25), 69.63, 72.07, 8, 6, 3.45, 3.35, 1.35, 34, 0.1);
    bancoProps();
    G3({ viuva: rel(-0.3, -3.25) }, { viuva: { e: t < 69.95 ? 'alegre' : 'sad', look: -0.1, queixo: 0.3 * ease(t, 70.2, 70.7), ...PAO_E, paoMao: 'e' } });   // (o pão do 25 continua na mão: regra 81)
  } else {
    // ——— 27 · "mas vira sustento diário.": a mãe e o filho de perto, com o pão de cada dia nas mãos, sorrindo um para o outro; atrás, no banco, o pote e a botija ———
    _cena = '27 sustento'; _foco = ['viuva', 'filho']; _alt = 0.40;
    amb('dia');
    const al = [SAR - 0.07, 1.0, -3.05]; camMove(t, 72.07, DUR, pos(al, -16, 4.8, 0.35), pos(al, -16, 4.7, 0.35), al, al, F_PERTO);   // [v170 rev] a câmera mais de lado (−16°): o menino, mais perto da câmera, se afasta dela na tela (a mão dele encostava no contorno da mãe, as cabeças a 10 px)
    bancoProps();
    const kr = ease(t, 72.5, 72.95);
    G3({ viuva: rel(-0.3, -3.3), filho: rel(0.15, -2.85) }, { viuva: { e: t < 72.35 ? 'sad' : 'alegre', look: lerp(0.0, 0.5, kr), cabeca: 3 * kr, ...PAO_E, paoMao: 'e' }, filho: { e: 'alegre', look: -0.5, ...PAO_D, paoMao: 'd', paoMordido: true } });
  }
