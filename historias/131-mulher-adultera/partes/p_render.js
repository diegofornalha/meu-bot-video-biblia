  // [131] efeitos presos a cartões (as pedras na mão, a ponta do dedo nos traços) são POSTOS DEPOIS do P_ do quadro (W11 / regra 198): nada usa a posição de outro quadro
  const LL = ks => Object.fromEntries(ks.map(k => [k, LUG[k]]));
  // [131 · lição "personagens que somem"] quem ESTÁ no pátio entra no plano mesmo sem ser o assunto (a visiveisPlano herdada só deixa quem cabe inteiro e não cobre o foco):
  //   Jesus (fora dos planos baixos enquanto está no chão: V1), o povo, a mulher e os acusadores depois de "colocam" (até cada um sair), com a pose de fundo de cada um
  const noQuadro = k => { const [x, z] = posTodos(k, t), Rr = camR(); return [-1, 1].every(sg => { const q = proj(x + Rr.x * 0.3 * sg, 0.9, z + Rr.z * 0.3 * sg); return q[2] < 1 && Math.abs(q[0]) < 1; }); };   // (quem está fora do quadro não é desenhado)
  const inteiro = k => { if (!cards[k].m.visible) return false; const A = poseCartao(k, 120, 150), Bq = poseCartao(k, 480, 900), a = proj(A.x, A.y, A.z), b = proj(Bq.x, Bq.y, Bq.z); return Math.max(Math.abs(a[0]), Math.abs(b[0])) < 0.85; };   // (o cartão desenhado a ≥ 5% das bordas)
  const presentes = () => ['jesus', 'am1', 'homem', 'am2', ...(t >= 8.38 ? ['mulher', ...ACUS.filter(k => !(SAI[k] !== undefined && t > SAI[k]))] : [])].filter(k => (k !== 'jesus' || AJ_J(t) < 0.01 || angCam() >= 35) && noQuadro(k));
  const fundo = k => k === 'jesus' ? { ...JN, e: 'serenoN', look: 0.3, ...(AJ_J(t) > 0.5 && t > 20.9 ? { queixo: 0.33 } : {}) } : k === 'mulher' ? { e: t < 50.6 ? 'sad' : 'alegre', queixo: t < 50.6 ? 0.45 : 0, look: -0.3 }
    : ACUS.includes(k) ? { e: t < 33.6 ? 'serenoN' : 'abatido', look: -0.4, queixo: t > 34 ? 0.25 : 0 } : { look: 0.45 };
  const gT = (ks, p = {}, posFn = posTodos, fora = []) => { const todos = [...new Set([...ks, ...presentes().filter(k => !fora.includes(k))])], pp = { ...p }; for (const k of todos) if (!ks.includes(k)) pp[k] = fundo(k); return grp(LL(todos), pp, {}, posFn); };
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');          // fala de olhos abertos, boca reta (falaN ↔ serenoN: os mesmos olhos, regra 11; nada do 'calmo' de canto)
  const fF = (a, b) => fala(t, a, b, 'falaN', 'serenoN');            // o fariseu que acusa (rosto sério e neutro: a AUDIT herdada não deixa ninguém com raiva)
  const aj = AJ_J(t), JN = { ajoelhado: aj, solas: aj > 0.01 };   // Jesus no chão (as solas à mostra: regra 53)
  // o braço direito de Jesus que ESCREVE: a ponta do dedo no ponto G do chão; kk 0..1 = do braço solto (ao lado) até o chão (a mão anda em reta, o ramo do cotovelo
  //   para FORA fixo: regras 5/48)
  const escreve = (G, kk, lean = 0) => { poe('jesus', ...LJ); const E = bracoNoChao('jesus', G, aj, lean); if (kk >= 1) return { ...SOLTO_O, ...E };
    // o caminho da mão (regras 4/82, AUDIT Q/T2): 1º um ARCO com o braço quase ESTICADO, do lado do corpo até o ponto do chão (o cotovelo no meio do braço:
    //   nunca para fora da mão, nunca na altura do ombro), 2º o braço DOBRA até o dedo no traço, no ramo do cotovelo do bracoNoChao (o mesmo do fim: sem troca de ramo)
    const sh = [OMBRO[1], 455], a = bracoPos(SOLTO_O, 1).mao, b = bracoPos({ ...SOLTO_O, ...E }, 1).mao, ang = q => Math.atan2(q[0] - sh[0], q[1] - sh[1]);
    const R = 0.999 * 240, M = [sh[0] + R * Math.sin(ang(b)), sh[1] + R * Math.cos(ang(b))], k1 = clamp(kk / 0.6), k2 = clamp((kk - 0.6) / 0.4);
    let h; if (k2 <= 0) { const r0 = Math.min(R, Math.hypot(a[0] - sh[0], a[1] - sh[1])), r = lerp(r0, R, k1), f = lerp(ang(a), ang(b), k1); h = [sh[0] + r * Math.sin(f), sh[1] + r * Math.cos(f)]; }
    else h = [lerp(M[0], b[0], k2), lerp(M[1], b[1], k2)];
    const op = [1, -1].map(s => ikRamo(1, h[0], h[1], s)).sort((x, y) => (bracoPos({ ...SOLTO_O, ...y }, 1).cot[0] - bracoPos({ ...SOLTO_O, ...x }, 1).cot[0]) * (k2 > 0 ? 1 : -1))[0];   // (no arco, o ramo de DENTRO; dobrando, o de fora: no ponto M, braço esticado, os dois coincidem)
    return { ...SOLTO_O, ...op, ...(kk > 0.5 ? { dedo: true } : {}) }; };
  // onde o dedo está no chão (o traço sendo riscado, ou o fim do último já riscado)
  const dedoEm = tt => pontaTraco(tt) || (() => { const f = TRACOS.filter(T => T.b <= tt).pop() || TRACOS[0]; return tracoW(f.p[f.p.length - 1]); })();
  if (t < 2.30) {
    // ——— 01 · "jesus tá de boa no templo de manhã cedo,": [rev 1] o TEMPLO de manhã visto do pátio, câmera BAIXA (Jesus ainda de PÉ: ele só se senta no 02, em
    //      "sentado"): a fachada dourada e o céu azul atrás, Jesus no pátio, tranquilo, olhando em volta (regras 7/64: ≥ 25%) ———
    _cena = '01 templo'; _foco = ['jesus']; _alt = 0.25;
    amb('manhaA');
    const al = [OX + K01[0], K01[1], K01[2]]; camMove(t, 0, 2.30, pos(al, K01[3], K01[4], K01[5]), pos(al, K01[3] + 2, K01[4] - 0.15, K01[5]), al, al, K01[6]);
    gT(['jesus'], { jesus: { e: 'serenoN', look: lerp(-0.3, 0.2, ease(t, 0.9, 1.4)), cabeca: lerp(-3, 2, ease(t, 0.9, 1.4)) } });
  } else if (t < 3.85) {
    // ——— 02 · "sentado, ensinando,": [rev 1] do ALTO, em 3/4, de perto: em "sentado" (2,37) Jesus SE SENTA sobre os calcanhares (0,5 s: regra 2) e, em "ensinando"
    //      (3,04), ensina com a palma ESQUERDA estendida para o povo (à esquerda, fora do quadro), a boca falando ———
    _cena = '02 ensina'; _foco = ['jesus']; _alt = 0.25;
    amb('manhaC');
    const al = [OX + K02[0], K02[1], K02[2]]; camMove(t, 2.30, 3.85, pos(al, K02[3], K02[4], K02[5]), pos(al, K02[3] + 2, K02[4] - 0.1, K02[5]), al, al, K02[6]);
    gT(['jesus'], { jesus: { ...JN, e: fN(3.04, 3.80), look: -0.4, cabeca: -2, ...arco(SOLTO_O, TU_JE, ease(t, 2.95, 3.35)), ...(t > 3.15 ? { concha: 'e' } : {}) } });
    _falam.push('jesus');
    _ajoelha = { k: 'jesus', a: 2.40, b: 2.90 };
  } else if (t < 5.65) {
    // ——— 02b · "e o povo só chegando pra ouvir.": [rev 1] o POVO, câmera baixa (Jesus fora do quadro, à direita): am1 e homem já ouvem, olhando para Jesus; am2 CHEGA
    //      andando pela esquerda e para junto deles em "ouvir" (5,15) ———
    _cena = '02b povo'; _foco = ['am1', 'homem']; _alt = 0.25;
    amb('manha');
    const al = [OX + K02B[0], K02B[1], K02B[2]]; camMove(t, 3.85, 5.65, pos(al, K02B[3], K02B[4], K02B[5]), pos(al, K02B[3] - 1.5, K02B[4] - 0.15, K02B[5]), al, al, K02B[6]);
    // am2 ENTRA pela borda esquerda (desenhado com P_: a visiveisPlano tiraria do plano quem cruza a borda; o _entra confere a chegada)
    const anda2 = t > 3.25 && t < 5.0 ? 1 - ease(t, 4.88, 5.0) : 0;
    P_('am2', POVO.am2[0] - 1.45 * clamp(1 - (t - 3.25) / 1.75), POVO.am2[1], { look: 0.5, ...andaK(t, 0.4, anda2) });
    gT(['am1', 'homem'], { am1: { look: 0.45 }, homem: { look: 0.45 } }, posTodos, ['am2']);
    _grupo = { nome: 'o povo', ks: ['am1', 'homem'], n: 2 };
    if (t < 5.0) _anda131 = { ks: ['am2'], dir: 1 };
    _entra = { ks: ['am2'], ate: 5.0 };   // (am2 para no lugar em 5,0: antes disso a borda ainda o corta)
    if (t >= 5.0 && inteiro('am2')) _foco = ['am1', 'homem', 'am2'];
  } else if (t < 8.38) {
    // ——— 03 · "aí os escribas e fariseus entram puxando uma mulher,": [rev 1] câmera FIXA e baixa, mais perto: a MULHER, fa1 e fa2 ENTRAM andando da direita para a
    //      esquerda (cruzam > 1/3 da largura: regra 10), ela no meio deles, de VÉU e cabeça BAIXA (nada sensual); ninguém encosta nela nem a arrasta (fa1 só aponta no
    //      04). anc1 e o velho vêm atrás e param fora deste quadro, à direita (entram em cena no 04) ———
    _cena = '03 entram'; _alt = 0.25; _dirKey = 'entra';
    amb('manha');
    camAt(pos([OX + K03[0], K03[1], K03[2]], K03[3], K03[4], K03[5]), [OX + K03[0], K03[1], K03[2]], K03[6]);
    const w = (k, ph) => andaK(t, ph, andando(4.9, 7.9, t));
    for (const k of ['mulher', 'fa1', 'fa2']) { const [x, z] = posTodos(k, t);
      P_(k, x, k === 'mulher' ? z - 0.35 : z, { e: k === 'mulher' ? 'sad' : 'serenoN', look: -0.45, ...(k === 'mulher' ? { queixo: 0.45, look: -0.3 } : {}), ...w(k, { mulher: 0, fa1: 1.3, fa2: 2.1 }[k]) }); }
    _entra = { ks: ['mulher', 'fa1', 'fa2'], ate: 7.9 };
    if (t < 7.9) _anda131 = { ks: ['mulher', 'fa1', 'fa2'], dir: -1 };
    _foco = ['mulher', 'fa1'].filter(k => inteiro(k));   // (quem ainda entra pela borda não é foco: o _entra cuida dele)
    if (t >= 7.9) _grupo = { nome: 'os escribas e fariseus', ks: ['fa1', 'mulher'], n: 2 };
    _partida = { mulher: proj(posTodos('mulher', t)[0], 1.0, LMU[1] - 0.35)[0] };   // (a travessia da entrada medida como a partida: ≥ 1/3 da largura, câmera fixa)
  } else if (t < 10.25) {
    // ——— 04 · "colocam ela bem no meio e mandam:": do ALTO (Jesus no chão, à esquerda): a mulher dá o último passo para o MEIO, diante de Jesus (8,45–8,9);
    //      fa1 APONTA o lugar (8,45–8,9) e baixa o braço (9,35–9,8); ela fica de cabeça baixa, as mãos caídas ao lado do corpo ———
    _cena = '04 no meio'; _foco = ['mulher', 'fa1']; _alt = 0.25;   // [rev 1] câmera baixa e PERTO, em 3/4: a mulher e fa1 (≥ 25%); Jesus, sentado, fica fora do quadro à esquerda (fa1 aponta o lugar diante dele)
    amb('manhaA');
    const al = [OX + K04[0], K04[1], K04[2]]; camMove(t, 8.38, 10.25, pos(al, K04[3], K04[4], K04[5]), pos(al, K04[3], K04[4], K04[5]), al, al, K04[6]);
    const anM = t > 8.45 && t < 8.9 ? 1 - ease(t, 8.78, 8.9) : 0;   // (o passo a 0,78 m/s constante; a passada morre nos últimos 0,12 s)
    gT(['mulher', 'fa1', 'fa2'], { mulher: { e: 'sad', queixo: 0.45, look: -0.3, ...andaK(t, 0, anM) },
      fa1: { e: 'serenoN', look: -0.45, ...(t < 9.35 ? arco(SOLTO_O, APONTA_F1, ease(t, 8.45, 8.9)) : arco(APONTA_F1, SOLTO_O, ease(t, 9.35, 9.8))), ...(t > 8.65 && t < 9.55 ? { dedoE: true } : {}) }, fa2: { e: 'serenoN', look: -0.4 } },
      (k, tt) => k === 'mulher' ? [LMU[0], LMU[1] - 0.35 * (1 - clamp((tt - 8.45) / 0.45))] : LUG[k], ['jesus']);
    _grupo = { nome: 'colocam (os fariseus)', ks: ['fa1'], n: 1 };
  } else if (t < 12.75) {
    // ——— 05 · "“mestre, pegamos ela em adultério…": fa1 de perto (≥ 40%), fala FIRME com a palma ESQUERDA para cima, para Jesus (à esquerda, fora do quadro);
    //      nenhuma imagem do pecado: só a acusação no rosto dele ———
    _cena = '05 mestre'; _foco = ['fa1']; _alt = 0.40;
    amb('manhaC');
    closeA(LF1, 10.25, 12.75, 14, 12, 3.55, 3.4, 1.3, 34, 0.5);   // [rev 2] (a câmera mais ALTA: a faixa dourada fica bem ACIMA do topo do TURBANTE — ~9% —, R1/M1 medida no contorno desenhado)
    const kb = ease(t, 12.35, 12.7);
    gT(['fa1'], { fa1: { e: fF(10.45, 12.52), look: -0.5, ...(kb > 0 ? arco(FALA_FE, SOLTO_O, kb) : arco(SOLTO_O, FALA_FE, ease(t, 10.35, 10.75))), ...(t > 10.55 && kb < 0.5 ? { concha: 'e' } : {}) } });
    _falam.push('fa1');
  } else if (t < 14.42) {
    // ——— 06 · "moisés manda apedrejar;": o mais velho (anc1) de perto, sério; a PEDRA na mão direita BAIXA, caída ao lado da coxa (nunca erguida: AUDIT PD1),
    //      com ≥ 10% da altura (regras 8/27); ele olha para ela, de lado. Nada é atirado ———
    _cena = '06 apedrejar'; _foco = ['anc1']; _alt = 0.40;
    amb('manhaC');
    closeA(LA1, 12.75, 14.42, 10, 8, 3.55, 3.4, 1.25, 34, 0.25);
    gT(['anc1'], { anc1: { e: 'serenoN', look: 0.2, queixo: 0.12 * ease(t, 13.0, 13.4) } });
    _obj = ['pedra', [PEDRAS[0]]]; _objMin = 0.10;
  } else if (t < 15.50) {
    // ——— 07a · "e aí, o que…": [rev 4] quem PERGUNTA em quadro: fa1 de perto (≥ 40%, no _foco), virado para Jesus (à esquerda, fora do quadro, como no 04/05), em "e aí"
    //      (14,53) estende a palma ESQUERDA para CIMA, para a frente e para baixo, na direção de Jesus sentado (regra 58), a cabeça inclinada para ele ———
    _cena = '07a e ai'; _foco = ['fa1']; _alt = 0.40;
    amb('manhaC');
    closeA([LF1[0] - 0.12, LF1[1]], 14.42, 15.50, 6, 5, 3.7, 3.6, 1.2, 34, 0.55);
    const ko = ease(t, 14.50, 14.95);
    gT(['fa1'], { fa1: { e: fF(14.53, 14.85), look: -0.55, queixo: 0.12 * ko, cabeca: -4 * ko, ...arco(SOLTO_O, FALA_F1TU, ko), ...(ko > 0.5 ? { concha: 'e' } : {}) } });
    _falam.push('fa1');
  } else if (t < 16.35) {
    // ——— 07b · "…o que TU diz?": [rev 4] do ALTO (41°), 3/4 pela direita: Jesus no chão (o "tu") e a mulher, grandes (Jesus 28% MEDIDO). Jesus olhava o chão; em "o que"
    //      ERGUE a cabeça e vira o rosto e as pupilas para fa1 (à direita, fora do quadro, de onde vem a pergunta: regra 131); ela de olhos baixos ———
    _cena = '07b o que tu diz'; _foco = ['jesus', 'mulher']; _alt = 0.25;
    amb('manhaA');
    const al = [OX + K07[0], K07[1], K07[2]]; camMove(t, 15.50, 16.35, pos(al, K07[3], K07[4], K07[5]), pos(al, K07[3] + 1, K07[4] - 0.05, K07[5]), al, al, K07[6]);
    const ko = ease(t, 15.55, 15.95);
    gT(['jesus', 'mulher'], { jesus: { ...JN, e: 'serenoN', look: lerp(0.0, 0.65, ko), cabeca: 9 * ko, queixo: 0.33 * (1 - ko) }, mulher: { e: 'sad', queixo: 0.45, look: -0.3 } });
    _falam.push('fa1');
    _olhar = { k: 'jesus', lado: 1, a: 15.55, b: 15.95 };
    _grupo = { nome: 'Jesus e a mulher', ks: ['jesus', 'mulher'], n: 2 };   // os dois INTEIROS no quadro e a ≥ 5% das bordas
  } else if (t < 18.85) {
    // ——— 08 · "e eles tão perguntando isso só pra armar pra cima dele,": os acusadores de perto (Jesus fora do quadro, à esquerda): trocam um OLHAR de lado e um
    //      sorriso torto (o 'sorrisoFalso' de 027: a armadilha), sem gesto nenhum ———
    _cena = '08 armar'; _foco = ['fa1', 'fa2', 'anc1']; _alt = 0.25;
    amb('manha');
    const al = [OX + 2.3, 1.15, -0.85]; camMove(t, 16.35, 18.85, pos(al, -2, 8.95, 0.5), pos(al, 0, 8.8, 0.5), al, al, 38);
    const ko = ease(t, 16.75, 17.15);
    gT(['fa1', 'fa2', 'anc1'], { fa1: { e: t < 17.2 ? 'serenoN' : 'sorrisoFalso', look: lerp(-0.5, 0.55, ko), cabeca: 5 * ko }, fa2: { e: t < 17.3 ? 'serenoN' : 'sorrisoFalso', look: lerp(-0.4, -0.45, ko) },
      anc1: { e: t < 17.4 ? 'serenoN' : 'sorrisoFalso', look: lerp(0.2, -0.5, ko), cabeca: -3 * ko } });
    _grupo = { nome: 'eles', ks: ['fa1', 'fa2', 'anc1'], n: 3 };
    _olhar = { k: 'fa1', lado: 1, a: 16.7, b: 17.2 };
  } else if (t < 23.12) {
    // ——— 09+10 · "mas jesus não compra a treta: ele abaixa e fica escrevendo no chão, em silêncio,": [rev 1] UM plano só (o corte 09 → 10 era jump cut: o mesmo
    //      cartão, no mesmo lugar). Jesus de perto, do ALTO (no chão: ≥ 35°); a câmera gira devagar de 3/4 pela esquerda para 3/4 pela direita (−4° → 16°) e PARA em
    //      21,2, antes do primeiro traço. Em "não compra" tira os olhos deles e olha para o chão; em "abaixa" (20,72) o queixo desce e a mão direita vai ao chão;
    //      em "escrevendo" (21,38) o DEDO risca UMA onda longa na poeira, ao lado do joelho direito (nenhuma letra: TR1) ———
    _cena = '10 escreve'; _foco = ['jesus']; _alt = 0.40;   // (o nome '10' fica: os casos de teste e a TR3 leem o plano da escrita por ele)
    amb('manhaC');
    const a0 = [LJ[0], 0.8, LJ[1]], a1 = [LJ[0] + CAM_ESC[0], CAM_ESC[1], LJ[1]];
    camMove(t, 18.85, 21.20, pos(a0, -4, 2.62, 2.3), pos(a1, CAM_ESC[2], CAM_ESC[3], CAM_ESC[4]), a0, a1, 36);
    _camSpec = { a: 18.85, b: 23.12, f: tt => camMove(tt, 18.85, 21.20, pos(a0, -4, 2.62, 2.3), pos(a1, CAM_ESC[2], CAM_ESC[3], CAM_ESC[4]), a0, a1, 36, 36, false) };   // (o plano inteiro: a câmera fica parada de 21,2 a 23,12)
    const kd = ease(t, 19.55, 20.0), kk = ease(t, 20.75, 21.25);
    const lt = leanTraco(t);   // [rev 2] o balanço de leve enquanto risca
    gT(['jesus'], { jesus: { ...JN, e: 'serenoN', lean: lt, look: t < 20.6 ? lerp(0.45, 0.1, kd) : lerp(0.1, 0.25, kk), queixo: 0.22 * kd + 0.13 * ease(t, 20.72, 21.1), nega: 5 * pulso(t, 19.6, 0.6) * Math.sin(t * 11),
      ...(kk > 0 ? escreve(dedoEm(Math.max(t, TRACOS[0].a)), kk, lt) : {}) } });
    if (t >= TRACOS[0].a) _escreve = { k: 'jesus', desde: TRACOS[0].a };
    if (kk > 0) _maoChao = 'jesus';   // [rev 2] (a TR4 não conta o antebraço de quem escreve: a mão passa por cima da poeira)
  } else if (t < 24.78) {
    // ——— 11 · "tipo “pera”.": a MULHER de perto, de cabeça baixa, envergonhada; os olhos vão para o chão onde ele escreve (à esquerda e embaixo) ———
    _cena = '11 pera'; _foco = ['mulher']; _alt = 0.40;
    amb('manhaC');
    closeA(LMU, 23.12, 24.78, -8, -10, 3.55, 3.4, 1.25, 34, 0.3);
    gT(['mulher'], { mulher: { e: 'sad', queixo: 0.45, look: lerp(-0.3, -0.55, ease(t, 23.5, 23.9)) } });
  } else if (t < 26.45) {
    // ——— 12 · "eles insistem, insistem,": fa1 e fa2 de perto: em "insistem" (25,05) fa1 abre a palma para cima para Jesus (fora do quadro, à esquerda) e,
    //      no segundo "insistem" (25,77), fa2 também (cada um UMA vez, em 0,4 s: nada de mão que se debate); as caras impacientes, firmes ———
    _cena = '12 insistem'; _foco = ['fa1', 'fa2']; _alt = 0.30;
    amb('manha');
    const al = [OX + 1.83, 1.15, -0.85]; camMove(t, 24.78, 26.45, pos(al, 12, 6.35, 0.5), pos(al, 10, 6.2, 0.5), al, al, 38);
    gT(['fa1', 'fa2'], { fa1: { e: fF(25.05, 25.63), look: -0.5, ...arco(SOLTO_O, FALA_FE, ease(t, 24.9, 25.3)), ...(t > 25.1 ? { concha: 'e' } : {}), aceno: 6 * pulso(t, 25.75, 0.5) },
      fa2: { e: fF(25.77, 26.35), look: -0.5, ...arco(SOLTO_O, FALA_FE, ease(t, 25.6, 26.0)), ...(t > 25.8 ? { concha: 'e' } : {}) } });
    _falam.push('fa1', 'fa2');
    _grupo = { nome: 'eles', ks: ['fa1', 'fa2'], n: 2 };
  } else if (t < 27.95) {
    // ——— 13 · "e ele levanta e solta:": do ALTO, câmera FIXA: a mão sai do chão (26,5–26,8) e, em "levanta" (26,78), Jesus SE LEVANTA (0,5 s: regra 2) e
    //      olha para eles (à direita), sereno; o topo da cabeça sobe ≥ 15% da tela (regra 63, LV1) ———
    _cena = '13 levanta'; _foco = ['jesus']; _alt = 0.40;
    amb('manhaC');
    camAt(pos([LJ[0], 1.0, LJ[1]], 18, 2.45, 2.15), [LJ[0], 1.0, LJ[1]], 34);
    const kk = 1 - ease(t, 26.5, 26.8);
    gT(['jesus'], { jesus: { ...JN, e: 'serenoN', look: lerp(0.25, 0.45, ease(t, 26.9, 27.3)), queixo: 0.35 * (1 - ease(t, 26.6, 27.1)), ...(kk > 0 ? escreve(tracoW(TRACOS[0].p[Math.floor(TRACOS[0].p.length * 0.45)]), kk) : SOLTO_O) } });   // [rev 1] (o dedo parado no MEIO do traço, enquanto ouvia: com ele na ponta, o braço esticado ia a 3% da borda)
    _levantaJ = { k: 'jesus', a: 26.75, b: 27.35 };
    if (kk > 0) _maoChao = 'jesus';
  } else if (t < 29.45) {
    // ——— 14 · "“quem aí tiver sem pecado,": Jesus DE PÉ, de perto, sereno e sério (falaN: boca reta, nenhum sorriso de canto); em "quem" (28,11) a palma DIREITA para
    //      cima, para eles (regras 58/75) ———
    _cena = '14 sem pecado'; _foco = ['jesus']; _alt = 0.40;
    amb('manhaC');
    closeA(LJ, 27.95, 29.45, -10, -8, 3.55, 3.4, 1.3, 34, 0.25);
    gT(['jesus'], { jesus: { e: fN(28.11, 29.38), look: 0.45, cabeca: 2, ...arco(SOLTO_O, FALA_JD, ease(t, 28.0, 28.4)), ...(t > 28.2 ? { concha: 'd' } : {}) } });
    _falam.push('jesus');
  } else if (t < 30.82) {
    // ——— 15 · "joga a primeira pedra”,": por cima do ombro de Jesus (à esquerda, de pé, a palma ainda para eles): fa1 e anc1 com a PEDRA na mão BAIXA, ao lado da
    //      coxa; em "pedra" (30,39) anc1 baixa os olhos para a pedra dele. Ninguém ergue nada ———
    _cena = '15 primeira pedra'; _foco = ['fa1', 'anc1']; _alt = 0.25;
    amb('manha');
    const al = [OX + 2.3, 1.15, -0.85]; camMove(t, 29.45, 30.82, pos(al, -2, 9.15, 0.5), pos(al, 0, 9.0, 0.5), al, al, 38);   // [rev 1] (yaw −12 mostrava o FIM do muro e o campo verde à direita)
    gT(['fa1', 'anc1', 'mulher', 'fa2', 'velho'], { velho: { e: 'serenoN', look: -0.4 }, fa1: { e: 'serenoN', look: -0.45 }, anc1: { e: 'serenoN', look: lerp(-0.4, 0.15, ease(t, 30.2, 30.55)), queixo: 0.2 * ease(t, 30.2, 30.55) },
      mulher: { e: 'sad', queixo: 0.45, look: -0.3 }, fa2: { e: 'serenoN', look: -0.4 } });
    _grupo = { nome: 'vocês (quem tiver pedra)', ks: ['fa1', 'anc1'], n: 2 };
  } else if (t < 33.55) {
    // ——— 16 · "e volta a escrever no chão como se nada.": do ALTO, 3/4 pela direita (outro ângulo que o 10): em "volta" (30,98) Jesus se ABAIXA de novo (0,5 s), a mão vai
    //      ao chão e risca mais ondas, sereno ———
    _cena = '16 volta'; _foco = ['jesus']; _alt = 0.40;
    amb('manhaC');
    const al = [LJ[0] + CAM_ESC[0] - 0.03, CAM_ESC[1], LJ[1]]; camMove(t, 30.82, 31.50, pos(al, CAM_ESC[2] + 3, CAM_ESC[3] + 0.12, CAM_ESC[4] + 0.1), pos(al, CAM_ESC[2], CAM_ESC[3], CAM_ESC[4]), al, al, 36);   // [rev 1] para em 31,5 na MESMA câmera da escrita do 10 (o traço novo ao alcance, do mesmo jeito)
    _camSpec = { a: 30.82, b: 33.55, f: tt => camMove(tt, 30.82, 31.50, pos(al, CAM_ESC[2] + 3, CAM_ESC[3] + 0.12, CAM_ESC[4] + 0.1), pos(al, CAM_ESC[2], CAM_ESC[3], CAM_ESC[4]), al, al, 36, 36, false) };
    // [rev 4] a mão DESCE ao chão em 0,34 s (31,28–31,62; era 0,26 s)
    const kk = ease(t, 31.28, 31.62) * (1 - ease(t, 33.15, 33.45)), ka = ease(t, 30.86, 31.2);   // (a mão sai do chão no fim: no 20/21 ela está solta)
    const ln = (LEAN_ESC * ease(t, 31.28, 31.62) + leanTraco(t)) * (1 - ease(t, 33.15, 33.45));   // [rev 1] ele se INCLINA um pouco para o lado da mão: o traço novo cai AO LADO do primeiro (o braço esticado alcança um arco só)
    gT(['jesus'], { jesus: { ...JN, e: 'serenoN', lean: ln, look: lerp(0.45, 0.2, ease(t, 31.0, 31.4)), queixo: 0.33 * ease(t, 31.1, 31.6), ...(kk > 0 ? escreve(dedoEm(Math.max(t, TRACOS[1].a)), kk, ln) : t > 32 ? SOLTO_O : reta(FALA_JD, SOLTO_O, ka)) } });
    if (t >= TRACOS[1].a) _escreve = { k: 'jesus', desde: TRACOS[1].a };
    if (kk > 0) _maoChao = 'jesus';
  } else if (t < 35.00) {
    // ——— 17 · "do nada, começa um climão,": os acusadores de perto: o sorriso some; perplexos, se olham e baixam os olhos (o "climão" só no rosto; ninguém bravo) ———
    _cena = '17 climao'; _foco = ['fa1', 'anc1']; _alt = 0.25;
    amb('manha');
    const al = [OX + 2.3, 1.15, -0.85]; camMove(t, 33.55, 35.00, pos(al, 10, 9.35, 0.5), pos(al, 8, 9.2, 0.5), al, al, 38);
    const kq = ease(t, 34.3, 34.8);
    gT(['fa1', 'anc1', 'fa2'], { fa1: { e: t < 33.75 ? 'serenoN' : t < 34.55 ? 'perplexo' : 'abatido', look: lerp(-0.45, 0.3, ease(t, 33.8, 34.2)), queixo: 0.25 * kq },
      anc1: { e: t < 33.85 ? 'serenoN' : t < 34.6 ? 'perplexo' : 'abatido', look: lerp(-0.4, -0.2, ease(t, 33.9, 34.3)), queixo: 0.3 * kq }, fa2: { e: t < 33.95 ? 'serenoN' : 'perplexo', look: -0.2, queixo: 0.2 * kq } });
    _climao = { ks: ['fa1', 'anc1', 'fa2'], desde: 34.0 };
    _grupo = { nome: 'climão (eles)', ks: ['fa1', 'anc1'], n: 2 };
  } else if (t < 37.45) {
    // ——— 18 · "e eles vão saindo um por um, primeiro os mais velhos,": câmera FIXA; o mais velho (anc1) LARGA a pedra (cai reta no chão) e sai andando para a DIREITA,
    //      de lado (regra 38: ≥ 1/3 da largura); depois o velho. Cabeças baixas, sem pressa de briga ———
    _cena = '18 saindo'; _alt = 0.25; _dirKey = 'sai';
    amb('manha');
    camAt(pos([OX + 3.4, 1.0, -1.0], 0, 8.0, 0.6), [OX + 3.4, 1.0, -1.0], 40);   // [rev 1] (medido: os dois mais velhos com ≥ 28%; o templo inteiro no alto, com céu)
    for (const k of ['anc1', 'velho', 'fa2']) { const [x, z] = posTodos(k, t), s = SAI[k], an = t > s ? 1 : 0;   // (fa2 começa a sair no fim do plano, 37,3: segue andando no 19)
      P_(k, x, z, { e: 'abatido', look: t > s - 0.25 ? 0.45 : k === 'fa2' ? 0.3 : -0.2, queixo: k === 'fa2' ? 0.2 : 0.3, ...andaK(t, { anc1: 0.3, velho: 1.7, fa2: 2.3 }[k], an) }); }
    gT([], {}, posTodos, ['fa2']);   // (e quem ainda fica e cabe no quadro)
    _climao = { ks: ['anc1', 'velho', 'fa2'], desde: 35.0 };
    _sai = { ks: ['anc1', 'velho', ...(t > SAI.fa2 ? ['fa2'] : [])], desde: SAI.velho };
    _partida = Object.fromEntries(['anc1', 'velho'].map(k => [k, proj(posTodos(k, t)[0], 1.0, posTodos(k, t)[1])[0]]));
    _anda131 = { ks: ['anc1', 'velho', 'fa2'].filter(k => t > SAI[k]), dir: 1 };
    _foco = ['anc1', 'velho'].filter(k => inteiro(k));   // (quem já passa pela borda, saindo, deixa de ser foco: o _sai cuida dele)
    if (t < SAI.velho + 0.2) _grupo = { nome: 'os mais velhos', ks: ['anc1', 'velho'], n: 2 };
  } else if (t < 38.30) {
    // ——— 19 · "até sobrar só": câmera FIXA, de perto: fa2 sai pela direita e, logo atrás, fa1 LARGA a pedra e sai também (os dois últimos; a mulher, à esquerda fora do quadro, fica: o 20 mostra) ———
    _cena = '19 sobrar'; _alt = 0.30; _dirKey = 'sai';
    amb('manha');
    camAt(pos([OX + 1.75, 1.0, -0.9], 0, 5.8, 0.9), [OX + 1.75, 1.0, -0.9], 38);
    for (const k of ['fa1', 'fa2']) { const [x, z] = posTodos(k, t), s = SAI[k], an = t > s ? 1 : 0;
      P_(k, x, z, { e: 'abatido', look: t > s - 0.25 ? 0.45 : 0.1, queixo: 0.28, ...andaK(t, k === 'fa1' ? 0.9 : 2.3, an) }); }
    _foco = ['fa1', 'fa2'].filter(k => inteiro(k));
    _sai = { ks: ['fa1', 'fa2'], desde: SAI.fa2 }; _climao = { ks: ['fa1', 'fa2'], desde: 37.45 };
    _partida = Object.fromEntries(['fa1', 'fa2'].map(k => [k, proj(posTodos(k, t)[0], 1.0, posTodos(k, t)[1])[0]]));
    _anda131 = { ks: ['fa1', 'fa2'].filter(k => t > SAI[k]), dir: 1 };
  } else if (t < 40.60) {
    // ——— 20 · "jesus e ela ali no meio.": do ALTO, o pátio quase vazio: só Jesus (no chão, o dedo nos traços) e a mulher no MEIO; o povo, longe, à esquerda;
    //      (as pedras largadas ficam onde eles estavam, fora deste quadro: aparecem no 19) ———
    _cena = '20 no meio'; _foco = ['jesus', 'mulher']; _alt = 0.25;   // [rev 4] Jesus sentado 28% MEDIDO na tela (sem conversão); câmera FIXA (K20). Os sulcos ficam quase todos atrás da mulher; o pedaço à vista a ~5,3% de Jesus (TR4)
    amb('manhaA');
    const al = [OX + K20[0], K20[1], K20[2]]; camMove(t, 38.30, 40.60, pos(al, K20[3], K20[4], K20[5]), pos(al, K20[3], K20[4], K20[5]), al, al, K20[6]);
    // (fa1 e fa2, que saíam pela direita no 19, já estão FORA deste quadro, à direita: medido, a cabeça de fa1 em x ≥ 1,87 da tela desde 38,30; não são desenhados)
    gT(['jesus', 'mulher'], { jesus: { ...JN, e: 'serenoN', look: 0.2, queixo: 0.33 }, mulher: { e: 'sad', queixo: 0.45, look: -0.3 } }, posTodos, ['am1', 'homem', 'am2']);   // [rev 1] (o povo, longe, fica fora: de cima, a mão de um caía na cabeça do outro)
  } else if (t < 42.25) {
    // ——— 21 · "ele olha e pergunta:": Jesus de perto, do ALTO (câmera fixa): em "olha" (41,08) ergue o rosto PARA ELA (à direita: a cabeça e as pupilas, regra 131),
    //      a mão sai do chão e ele SE LEVANTA (41,45–41,95) ———
    _cena = '21 olha'; _foco = ['jesus']; _alt = 0.40;
    amb('manhaC');
    const cam21 = tt => { const q = posJesus(tt); camAt(pos([q[0], 1.0, q[1]], 12, 2.45, 2.15), [q[0], 1.0, q[1]], 34, false); };   // [rev 2] parada até ele ficar de pé; no passo (42,0→) ela ACOMPANHA ele
    cam21(t); _camSpec = { a: 40.60, b: 42.25, f: cam21 };
    const ko = ease(t, 40.95, 41.35);
    gT(['jesus'], { jesus: { ...JN, e: 'serenoN', look: lerp(0.2, 0.55, ko), cabeca: 5 * ko, queixo: 0.33 * (1 - ko), ...andaK(t, 0, andando(PASSO_J[0], PASSO_J[1], t)) } });   // [rev 2] o passo começa aqui (a câmera acompanha: na tela ele fica no lugar, o chão é que corre — sem N1)   // (a mão já saiu do chão no fim do 16: solta, sem salto no corte)
    _olhar = { k: 'jesus', lado: 1, a: 40.95, b: 41.4 };
    _levantaJ = { k: 'jesus', a: 41.40, b: 42.0 };
  } else if (t < 44.45) {
    // ——— 22 · "“cadê todo mundo? ninguém te condenou?”": Jesus (de pé) e a mulher; em "cadê" ele olha para onde eles foram (à direita, longe) e volta para ela;
    //      em "te condenou" a palma DIREITA para cima, para ela (regras 58/75), gentil ———
    _cena = '22 ninguem condenou'; _foco = ['jesus', 'mulher']; _alt = 0.30;
    amb('manha');
    const al = [OX - 0.42, 1.15, -1.2]; camMove(t, 42.25, 44.45, pos(al, -14, 7.05, 0.45), pos(al, -17, 6.9, 0.45), al, al, 38);
    const kr = ease(t, 42.3, 42.7) * (1 - ease(t, 43.05, 43.45));
    gT(['jesus', 'mulher'], { jesus: { e: fN(42.33, 44.13), look: lerp(0.55, 0.65, kr), cabeca: 5 + 2 * kr, ...andaK(t, 0, andando(PASSO_J[0], PASSO_J[1], t)), ...arco(SOLTO_O, FALA_JD, ease(t, 43.45, 43.85)), ...(t > 43.65 ? { concha: 'd' } : {}) },
      mulher: { e: 'sad', queixo: 0.45 - 0.15 * ease(t, 43.95, 44.35), look: -0.35 } });
    if (t < PASSO_J[1]) _anda131 = { ks: ['jesus'], dir: -1 };   // [rev 2] o passo para a esquerda (N1)
    _falam.push('jesus');
  } else if (t < 46.50) {
    // ——— 23 · "e ela: “ninguém, senhor”,": a MULHER de perto: ergue um pouco o rosto, olha para ele (à esquerda) e responde baixinho (falaTriste: olhos tristes, boca de fala) ———
    _cena = '23 ninguem senhor'; _foco = ['mulher']; _alt = 0.40;
    amb('manhaC');
    closeA(LMU, 44.45, 46.50, -6, -8, 3.55, 3.4, 1.3, 34, 0.25);
    gT(['mulher'], { mulher: { e: fT(45.57, 46.29), queixo: 0.3 - 0.15 * ease(t, 44.7, 45.2), look: -0.45 } });
    _falam.push('mulher');
  } else if (t < 49.35) {
    // ——— 24 · "aí ele: “eu também não te condeno; vai,": Jesus de perto, com ternura (olhos abertos, fala alegre: nenhum riso); em "condeno" a palma DIREITA para cima,
    //      para ela, e em "vai" a mão se estende um pouco mais (o caminho à frente), gentil ———
    _cena = '24 nao te condeno'; _foco = ['jesus']; _alt = 0.40;
    amb('manhaC');
    closeA([LJ2[0] + 0.06, LJ2[1]], 46.50, 49.35, -10, -8, 3.7, 3.55, 1.3, 34, 0.25);
    gT(['jesus'], { jesus: { e: t < 46.95 ? 'serenoN' : fN(47.56, 48.90), look: 0.45, cabeca: 2, ...(t < 48.45 ? arco(SOLTO_O, FALA_JD, ease(t, 47.5, 47.95)) : reta(FALA_JD, TU_JD, ease(t, 48.45, 48.85))), ...(t > 47.75 ? { concha: 'd' } : {}) } });
    _falam.push('jesus'); _perdoa = { k: 'jesus', desde: 47.8 };
  } else if (t < 51.25) {
    // ——— 25 · "e de agora em diante não peca mais”.": os dois; Jesus fala com a palma estendida para ela; ela ERGUE o rosto, ALIVIADA (o triste passa pelo sereno de
    //      olhos abertos: regra 72; nada de sorriso aberto) ———
    _cena = '25 nao peca'; _foco = ['jesus', 'mulher']; _alt = 0.30;
    amb('manha');
    const al = [OX - 0.42, 1.15, -1.2]; camMove(t, 49.35, 51.25, pos(al, -16, 7.15, 0.45), pos(al, -14, 7.0, 0.45), al, al, 38);   // (yaw −20 punha o pódio dourado no alto do quadro, liso e acinzentado: o ceu.mjs lia 'céu cinza')
    const ke = ease(t, 50.0, 50.5);
    gT(['jesus', 'mulher'], { jesus: { e: fN(49.52, 51.04), look: 0.45, cabeca: 2, ...TU_JD },
      mulher: { e: t < 50.05 ? 'sad' : t < 50.95 ? 'serenoN' : 'alegre', queixo: 0.15 * (1 - ke), ergue: 0.25 * ke, look: -0.45 } });
    _falam.push('jesus'); _perdoa = { k: 'jesus', desde: 49.35, alivio: { k: 'mulher', desde: 50.6 } };
  } else {
    // ——— 26 · "e fica aquele silêncio que parece um recomeço acontecendo na frente de todo mundo.": o pátio de manhã, a luz quente e suave; Jesus e a mulher no meio
    //      (ela de rosto erguido), o povo à volta olhando (todo mundo); as pedras largadas no chão; a câmera se afasta e sobe devagar ———
    _cena = '26 recomeco'; _foco = ['jesus', 'mulher']; _alt = 0.25;   // [rev 1] câmera FIXA, baixa, pela direita: os dois na frente (≥ 25%), o povo ATRÁS deles (do alto: acima deles no quadro), olhando, desde o 1º quadro
    amb('manhaF');
    const al = [OX + K26[0], K26[1], K26[2]]; camMove(t, 51.25, DUR, pos(al, K26[3], K26[4], K26[5]), pos(al, K26[3], K26[4], K26[5]), al, al, K26[6]);
    gT(['jesus', 'mulher', 'am1', 'homem', 'am2'], { jesus: { e: 'serenoN', look: 0.45, cabeca: 2, ...arco(TU_JD, SOLTO_O, ease(t, 51.4, 51.85)), ...(t < 51.6 ? { concha: 'd' } : {}) },
      mulher: { e: 'alegre', ergue: 0.25, look: -0.45 }, am1: { look: 0.35 }, homem: { look: 0.1 }, am2: { look: -0.35 } }, (k, tt) => POVO_FIM[k] || posTodos(k, tt));   // (o povo chegou mais perto, atrás deles: fora de quadro desde o 20)
  }
  // [131 · W11] as PEDRAS (na mão, caindo ou no chão) e os TRAÇOS no chão, POSTOS depois do P_ do quadro (regra 198: tudo função de t)
  for (let i = 0; i < PEDRAS.length; i++) pedraQuadro(i, t);
  desenhaRiscos(t);
