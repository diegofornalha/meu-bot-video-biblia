  // ═════════ [121] os PLANOS nos tempos de 118_maria-e-marta-recebem-jesus.mp3 (tempos conferidos: partes/tempos_121.json). Cada plano é o plano APROVADO de 096
  //   indicado em BASE_DE (mesma câmera, mesmas poses e posições), com os instantes da ação levados para a palavra nova. ═════════
  if (t < 2.66) {
    // ——— 01 · "marta tá na vida dela, recebendo visita em casa,": a ALDEIA, a porta de Marta (o 02 de 096, com a câmera DE FRENTE para a porta: de lado, o batente
    //      caía sobre a cabeça dela, regra 109); Marta está NO LIMIAR, no meio do vão escuro (mais à frente, o batente encostava no véu: regra 109), sorrindo, e olha
    //      para a rua, à esquerda, por onde a visita vai chegar (1,25–1,75) ———
    _cena = '01 portaM'; _foco = ['marta']; _alt = 0.25;
    amb('aldeia');
    const pf = k => k === 'marta' ? [PORTA_M.x, -2.08, 0] : null;
    const al = [AX + 0.12, 1.0, -1.35];
    casaCam(t, 0, 2.66, al, 0, 0, 9.0, 9.0, 0.75, 0.75, 38);   // (câmera fixa)
    sala({ marta: [0, 0] }, { marta: { e: 'alegre', look: lerp(0.1, -0.5, ease(t, 1.25, 1.75)), cabeca: -4 * ease(t, 1.25, 1.75) } }, pf);
  } else if (t < 5.55) {
    // ——— 02 · "e aí do nada jesus entra na aldeia com os discípulos": a ESTRADA (o 01 de 096); Jesus anda à frente e dois discípulos vêm logo atrás,
    //      da esquerda para a direita, câmera FIXA (regra 10) ———
    _cena = '02 estrada'; _foco = ['jesus']; _alt = 0.25;
    amb('estrada');
    const pf = pos01;
    const al = [GX + CAM01[4], 1.0, CAM01[5]];
    camAt(pos(al, CAM01[0], CAM01[1], CAM01[2]), al, CAM01[3]);
    _grupo = { nome: 'discípulos', ks: ['jesus', 'd1', 'd2'], n: 3, cabecas: true };
    elenco({ jesus: [0, 0], d1: [0, 0], d2: [0, 0] }, { jesus: { e: 'alegre', look: 0.35, ...passo(t, 4.3) }, d1: { look: 0.35, ...passo(t, 4.3, 1.3) }, d2: { look: 0.35, ...passo(t, 4.3, 2.2) } }, { e: 'alegre' }, pf);
  } else if (t < 6.85) {
    // ——— 03 · "e ela já puxa pra dentro,": a porta de Marta (o 02 de 096, a câmera de frente como no 01); Jesus já chegou (a chegada é o plano 02) e está diante
    //      dela, à esquerda; Marta, no limiar, estende a palma para cima na direção dele em "puxa" (6,01): o convite para entrar; a mão volta antes do corte (regra 81) ———
    _cena = '03 porta'; _foco = ['jesus', 'marta']; _alt = 0.25;
    amb('aldeia');
    const pf = k => k === 'marta' ? [PORTA_M.x, -2.08, 0] : [AX - 0.35, -1.05, 0];   // (Marta no limiar, como no 01; Jesus longe da quina da casa: regra 109)
    const al = [AX + 0.12, 1.0, -1.35];
    casaCam(t, 5.55, 6.85, al, 0, 0, 9.0, 9.0, 0.75, 0.75, 38);   // (câmera fixa)
    sala({ jesus: [0, 0], marta: [0, 0] }, {
      jesus: { e: 'alegre', look: 0.45, ...reta(SOLTO_O, { ...SOLTO_O, ...ikBaixo(-1, 250, 685), ...ikBaixo(1, 350, 685) }, ease(t, 6.32, 6.78)) },   /* (parado, junta as mãos baixas à frente: perto da pose do colo no plano 04, regra 81) */
      marta: { e: 'alegre', look: -0.5, ...gb(SOLTO_O, TU_ME3, ease(t, 5.75, 6.12) * (1 - ease(t, 6.38, 6.78))) } }, pf);
  } else if (t < 7.86) {
    // ——— 04 · "toda no modo anfitriã.": dentro da casa (o 03 de 096); Jesus já SENTADO NO CHÃO, na esteira do estrado, e Marta, sorrindo, mostra o lugar com a palma
    //      para cima (6,95–7,3, antes de "anfitriã" 7,45); a mão volta antes do corte (regra 81). Câmera alta (regra 1) ———
    _cena = '04 recebe'; _aberto = true; _foco = ['marta']; _alt = 0.25; _fora = false;
    amb('casaDia');
    const al = [KX - 0.45, 0.95, -0.05];
    casaCam(t, 6.85, 7.86, al, 10, 8, 5.4, 5.2, 2.3, 2.25, 42);
    const km = ease(t, 6.95, 7.3) * (1 - ease(t, 7.45, 7.82));
    sala({ jesus: SJ, marta: [KX + 0.6, 0.45, 0] }, { jesus: { e: 'alegre', look: 0.35, chao: true }, marta: { e: 'alegre', look: -0.55, ...gb(SOLTO_O, TU_ME3, km) } });
  } else if (t < 8.70) {
    // ——— 05 · "maria vê": as duas IRMÃS em pé (o 04 de 096); Maria, que olhava para a frente, VIRA a cabeça e os olhos para Jesus (8,25–8,6, em "vê" 8,58), à
    //      esquerda da tela, no estrado (regra 131); Marta olha para a irmã. ("jesus" já cai no plano 06, onde ele tem ≥ 25% da altura) ———
    _cena = '05 ve'; _aberto = true; _foco = ['maria']; _alt = 0.25; _fora = false;
    amb('casaDia');
    const al = [(MP4[0] + MT4[0]) / 2, 1.25, (MP4[1] + MT4[1]) / 2];
    casaCam(t, 7.86, 8.70, al, 32, 30, 4.7, 4.55, 0.55, 0.55, 38);
    const ko = ease(t, 8.25, 8.6);
    _olhar = { k: 'maria', a: 8.25, b: 8.62, lado: -1 };
    sala({ jesus: SJ, maria: [...MP4, 0], marta: [...MT4, 0] }, { jesus: { chao: true, e: 'alegre', look: 0.4 }, maria: { e: 'alegre', look: lerp(0.1, -0.6, ko), cabeca: -6 * ko }, marta: { e: 'alegre', look: -0.5 } });
  } else if (t < 11.10) {
    // ——— 06 · "jesus, senta aos pés dele e fica ali,": de cima (≥ 35°: regras 1/57; o 05 de 096), Maria anda até o degrau e AJOELHA aos pés de Jesus (9,75–10,25, em "pés"),
    //      com as solas à vista; Jesus sorri para ela ———
    _cena = '06 senta'; _aberto = true; _foco = ['maria', 'jesus']; _alt = 0.25; _fora = false;
    amb('casaDia');
    const al = [(JP[0] + MP4[0]) / 2, 0.6, -0.2];
    casaCam(t, 8.70, 11.10, al, -8, -10, 4.9, 4.7, 3.6, 3.5, 44);
    const kw = clamp((t - 9.18) / 0.6), anda = kw > 0 && kw < 1, ks = ease(t, 9.75, 10.25);
    const M0 = [lerp(MP4[0], MP[0], 0.45), lerp(MP4[1], MP[1], 0.45)];   // (o plano começa com ela já a caminho)
    const pm = (k, tt) => { if (k !== 'maria') return null; const q = clamp((tt - 9.18) / 0.6); return [lerp(M0[0], MP[0], q), lerp(M0[1], MP[1], q), 0]; };
    sala({ jesus: SJ, maria: [MP[0], MP[1], 0] }, { jesus: { chao: true, e: 'alegre', look: 0.4 }, maria: { e: 'alegre', look: -0.45, ajoelhado: ks, solas: true, ...(anda ? passo(t, 6.0) : {}) } }, pm);
  } else if (t < 13.70) {
    // ——— 07 · "quietinha, só ouvindo cada coisa que ele fala,": do lado esquerdo e de cima (o 06 de 096), Maria ajoelhada ERGUE o rosto para Jesus; ele fala com a
    //      palma para cima, para ela ———
    _cena = '07 ouvindo'; _aberto = true; _foco = ['maria', 'jesus']; _alt = 0.25; _fora = false;
    amb('casaDia');
    const al = [(JP[0] + MP[0]) / 2, 0.75, (JP[1] + MP[1]) / 2];
    casaCam(t, 11.10, 13.70, al, -30, -28, 4.1, 3.95, 2.9, 2.8, 40);
    sala({ jesus: SJ, maria: [...MP, 0] }, { jesus: { chao: true, e: t < 11.5 ? 'alegre' : fC(11.85, 13.6), look: 0.45, ...jgL(ease(t, 11.25, 11.8)) }, maria: { ajoelhado: 1, solas: true, e: 'alegre', look: -0.55, ergue: 0.35 } });   /* [121] ouvindo com um sorriso (o 'serenoN' de olhar erguido lia como desconfiança) */
    _falam.push('jesus'); _jesusCalmo = true;
  } else if (t < 15.45) {
    // ——— 08 · "tipo prioridade máxima.": Maria de perto (de cima; o 07 de 096); em "prioridade" (13,92) a mão vai ao PEITO, deitada, e ela sorri ———
    _cena = '08 prioridade'; _aberto = true; _foco = ['maria']; _alt = 0.40; _fora = false;
    amb('casaDia');
    const al = [MP[0], 0.72, MP[1]];
    casaCam(t, 13.70, 15.45, al, -40, -38, 2.55, 2.45, 1.85, 1.8, 38);
    _maoPeito = { k: 'maria', desde: 14.45 };
    sala({ jesus: SJ, maria: [...MP, 0] }, { jesus: { chao: true, e: 'calmo', look: 0.45 }, maria: { ajoelhado: 1, solas: true, e: 'alegre', look: -0.45, ergue: 0.3, ...peitoA(ease(t, 14.0, 14.45)) } });
  } else if (t < 18.10) {
    // ——— 09 · "só que marta tá girando pela casa com mil afazeres,": Marta ATRAVESSA a sala com a PANELA à frente do peito, da esquerda para a direita, até ficar atrás
    //      da mesa (câmera fixa: regra 10; o 08 de 096) ———
    _cena = '09 girando'; _foco = ['marta']; _alt = 0.25; _fora = false;
    amb('casaDia');
    const kx = clamp((t - 15.6) / 2.0), xm = lerp(MK[0] - 1.05, MK[0], kx), anda = kx > 0 && kx < 1;
    const al = [MK[0] - 0.52, 1.0, MK[1] + 0.3];
    casaCam(t, 15.45, 18.10, al, 0, 0, 3.9, 3.9, 1.35, 1.35, 40);   // (câmera FIXA: regra 10)
    poe('marta', xm, MK[1]); const N = noPeito('marta', PANELA, PANELA_PEGA, PANELA_BASE, L);
    P_('marta', xm, MK[1], { e: 'serenoN', look: 0.35, ...(anda ? passo(t, 6.2) : {}), ...N.arms });
    segura('panela', 'marta', -1, N.pegas[0], COR_PANELA); segura('panela', 'marta', 1, N.pegas[1], COR_PANELA);
    _obj = ['panela', altDesenho(PANELA, PANELA_TOPO, PANELA_BASE)]; _objMin = 0.10;
    pousaEm(PRATOS, PRATOS_BASE, PRATOS_MESA0, L); _apoio.push(['pratos', PRATOS, PRATOS_BASE, MESA_Y]);
  } else if (t < 19.55) {
    // ——— 10 · "preparando tudo sozinha,": Marta POUSA a panela no banquinho (18,4–18,9, pelas duas mãos nas alças: regra 16; o 09 de 096); o rosto cansa em "sozinha" ———
    _cena = '10 panela'; _foco = ['marta']; _alt = 0.40; _fora = false;
    amb('casaDia');
    const al = [MK[0] + 0.1, 1.05, MK[1] + 0.35];
    casaCam(t, 18.10, 19.55, al, 12, 10, 2.9, 2.8, 1.25, 1.2, 38);
    poe('marta', ...MK);
    const kp = ease(t, 18.4, 18.9);
    noPeito('marta', PANELA, PANELA_PEGA, PANELA_BASE, L); const C0 = ptAdereco(PANELA, ...PANELA_BASE), Cp = C0.clone().lerp(PANELA_MESA, kp);   // (a base sai de onde estava no plano 09)
    pousaEm(PANELA, PANELA_BASE, Cp, L);
    const a = ptAdereco(PANELA, ...PANELA_PEGA[0]), b = ptAdereco(PANELA, ...PANELA_PEGA[1]), H0 = noPeito('marta', PANELA, PANELA_PEGA, PANELA_BASE, L).arms, H = { ...SOLTO_O, ...maoNoR('marta', -1, a, ramoDe(_angPad(H0), -1)), ...maoNoR('marta', 1, b, ramoDe(_angPad(H0), 1)) };
    pousaEm(PANELA, PANELA_BASE, Cp, L);   // (o noPeito acima só mede o ramo; a panela volta para onde está agora)
    P_('marta', ...MK, { e: t < 18.75 ? 'serenoN' : 'abatido', look: -0.1, queixo: 0.15 * ease(t, 18.75, 19.1), ...H });
    segura('panela', 'marta', -1, a, COR_PANELA); segura('panela', 'marta', 1, b, COR_PANELA); if (kp >= 1) _apoio.push(['panela', PANELA, PANELA_BASE, BANQ_Y]);
    _obj = ['panela', altDesenho(PANELA, PANELA_TOPO, PANELA_BASE)]; _objMin = 0.10;
    pousaEm(PRATOS, PRATOS_BASE, PRATOS_MESA0, L); _apoio.push(['pratos', PRATOS, PRATOS_BASE, MESA_Y]);
  } else if (t < 20.62) {
    // ——— 11 · "e começa a ficar": mais perto (o 10 de 096), a mão DIREITA de Marta pousa em cima da pilha de PRATOS e a puxa para perto dela (19,85–20,2) ———
    _cena = '11 pratos'; _foco = ['marta']; _alt = 0.45; _fora = false;
    amb('casaDia');
    const al = [MK[0] + 0.2, 1.0, MK[1] + 0.45];
    casaCam(t, 19.55, 20.62, al, -14, -15, 2.35, 2.3, 1.1, 1.1, 38);
    poe('marta', ...MK);
    pousaEm(PANELA, PANELA_BASE, PANELA_MESA, L); _apoio.push(['panela', PANELA, PANELA_BASE, BANQ_Y]);
    const kv = ease(t, 19.6, 19.82), kd = ease(t, 19.85, 20.2), kr = ease(t, 20.22, 20.58);
    const Pp = PRATOS_MESA0.clone().lerp(PRATOS_MESA1, kd); pousaEm(PRATOS, PRATOS_BASE, Pp, L); _apoio.push(['pratos', PRATOS, PRATOS_BASE, MESA_Y]);
    const g = ptAdereco(PRATOS, ...PRATOS_PEGA[0]), Hd = { ...SOLTO_O, ...maoNoB("marta", 1, g) };   /* (a pilha à direita: o braço vai para o LADO, sem cruzar o peito) */
    const arms = kr > 0 ? reta(Hd, SOLTO_O, kr) : reta(SOLTO_O, Hd, kv);
    P_('marta', ...MK, { e: 'abatido', look: 0.35, ...arms });
    if (kv >= 1 && kr <= 0) segura('pratos', 'marta', 1, g, COR_PRATOS);
    _obj = ['pratos', altDesenho(PRATOS, PRATOS_TOPO, PRATOS_BASE)]; _objMin = 0.10;
  } else if (t < 21.84) {
    // ——— 12 · "bem sobrecarregada, olhando": Marta de perto (o 11 de 096), CANSADA em "sobrecarregada" (20,54: o queixo desce); em 21,25 as sobrancelhas ficam firmes e,
    //      em "olhando" (21,58), ela olha de lado, para a irmã (nunca raiva: regra TRETA) ———
    _cena = '12 sobrecarga'; _foco = ['marta']; _alt = 0.45; _fora = false;
    amb('casaDia');
    const al = [MK[0], 1.35, MK[1]];
    casaCam(t, 20.62, 21.84, al, 4, 2, 2.4, 2.25, 0.35, 0.35, 36);
    pousaEm(PANELA, PANELA_BASE, PANELA_MESA, L); _apoio.push(['panela', PANELA, PANELA_BASE, BANQ_Y]);
    pousaEm(PRATOS, PRATOS_BASE, PRATOS_MESA1, L); _apoio.push(['pratos', PRATOS, PRATOS_BASE, MESA_Y]);
    P_('marta', ...MK, { e: t < 21.25 ? 'abatido' : 'firme', look: lerp(0, -0.6, ease(t, 21.4, 21.8)), queixo: 0.3 * ease(t, 20.68, 21.05) * (1 - ease(t, 21.2, 21.6)) });
    _serio = true;
  } else if (t < 23.02) {
    // ——— 13 · "pra maria tipo": o que Marta vê (o enquadramento do 15 de 096): MARIA ajoelhada aos pés de Jesus, sorrindo, ouvindo; Jesus fala com a palma para ela ———
    _cena = '13 maria'; _aberto = true; _foco = ['maria', 'jesus']; _alt = 0.25; _fora = false;
    amb('casaDia');
    const al = [(JP[0] + MP[0]) / 2, 0.75, (JP[1] + MP[1]) / 2];
    casaCam(t, 21.84, 23.02, al, 4, 6, 4.0, 3.9, 3.1, 3.05, 44);
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MK, 0] }, { jesus: { chao: true, e: fC(21.9, 22.95), look: 0.4, ...TU_JB }, maria: { ajoelhado: 1, solas: true, e: 'alegre', look: -0.5, ergue: 0.35 }, marta: { e: 'firme', look: -0.7, cabeca: -6 } });
    _falam.push('jesus'); _jesusCalmo = true;
  } else if (t < 24.78) {
    // ——— 14 · "'pera… é sério isso?'": de cima, Marta atrás da mesa (o 12 de 096) olha FIRME para o lado de Jesus e Maria (fora do quadro, à esquerda); no corte
    //      seguinte ela já deu a volta na mesa e chega ———
    _cena = '14 pera'; _aberto = true; _foco = ['marta']; _alt = 0.25; _fora = false;
    amb('casaDia');
    const al = [(MK[0] + MC[0]) / 2, 0.9, -0.7];
    casaCam(t, 23.02, 24.78, al, 0, 0, 4.6, 4.5, 3.0, 2.95, 44);
    pousaEm(PANELA, PANELA_BASE, PANELA_MESA, L); _apoio.push(['panela', PANELA, PANELA_BASE, BANQ_Y]);
    pousaEm(PRATOS, PRATOS_BASE, PRATOS_MESA1, L); _apoio.push(['pratos', PRATOS, PRATOS_BASE, MESA_Y]);
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MK, 0] }, { jesus: { chao: true, e: 'calmo', look: 0.45, ...TU_JB }, maria: { ajoelhado: 1, solas: true, e: 'ternura', look: -0.5, ergue: 0.35 }, marta: { e: 'firme', look: -0.7, cabeca: -6 } });   /* [121 · regra 23] 'ternura' (mesma família do sorriso do 13, sem sorrir no aperto de Marta) */
    _serio = true;
  } else if (t < 26.60) {
    // ——— 15 · "ela chega em jesus, meio aflita, e": de cima (o 13 de 096), Marta termina a caminhada (24,85–25,30, em "chega") e PARA diante do estrado, à direita
    //      de Jesus; Jesus olha para ela ———
    _cena = '15 chega'; _aberto = true; _foco = ['marta', 'jesus']; _alt = 0.25; _fora = false;
    amb('casaDia');
    const al = [(MC[0] + JP[0]) / 2, 1.0, -0.6];
    casaCam(t, 24.78, 26.60, al, -4, -4, 5.0, 4.9, 3.9, 3.85, 46);
    pousaEm(PANELA, PANELA_BASE, PANELA_MESA, L); _apoio.push(['panela', PANELA, PANELA_BASE, BANQ_Y]);
    pousaEm(PRATOS, PRATOS_BASE, PRATOS_MESA1, L); _apoio.push(['pratos', PRATOS, PRATOS_BASE, MESA_Y]);
    const caminho = tt => { const k = clamp((tt - 24.85) / 0.45); return [lerp(MC[0], MS[0], k), lerp(MC[1], MS[1], k)]; };
    const anda = t > 24.85 && t < 25.3;
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MS, 0] }, { jesus: { chao: true, look: lerp(0.3, 0.6, ease(t, 25.4, 25.95)), ...jgL(1 - ease(t, 25.4, 25.9)) }, maria: { ajoelhado: 1, solas: true, e: 'alegre', look: -0.5, ergue: 0.35 }, marta: { e: 'firme', look: -0.5, ...(anda ? passo(t, 7.0) : {}) } },
      (k, tt) => k === 'marta' ? [...caminho(tt), 0] : null);
    _serio = true;
  } else if (t < 30.35) {
    // ——— 16 · "manda: 'senhor, não te importas que minha irmã me deixe servir sozinha?": Marta de perto (de cima; o 14 de 096); a palma para cima na direção de
    //      Jesus em "senhor" (27,37) e, em "me deixe servir sozinha" (29,08), a mão vai ao PEITO, deitada; sobrancelhas firmes, nunca dedo em riste nem raiva ———
    _cena = '16 senhor'; _aberto = true; _foco = ['marta']; _alt = 0.40; _fora = false;
    amb('casaDia');
    const al = [MS[0], 1.25, MS[1]];
    casaCam(t, 26.60, 30.35, al, 14, 12, 2.5, 2.35, 1.35, 1.3, 38);
    const kt = ease(t, 27.15, 27.55) * (1 - ease(t, 28.25, 28.55)), kpe = ease(t, 28.6, 29.0) * (1 - ease(t, 29.9, 30.28));
    const arms = t < 28.6 ? gb(SOLTO_O, TU_ME, kt) : peitoA(kpe);
    if (t >= 29.0 && t < 29.9) _maoPeito = { k: 'marta', desde: 29.0 };
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MS, 0] }, { jesus: { chao: true, look: 0.6 }, maria: { ajoelhado: 1, solas: true, look: 0.5, e: t < 28.2 ? 'ternura' : 'perplexo' }   /* (perplexa já no fim do 16: a cara no corte para o 17 é a mesma, regra 81) */, marta: { e: fF(26.65, 30.25), look: -0.45, ...arms } });
    _falam.push('marta'); _serio = true; _treta.push('marta');
  } else if (t < 31.60) {
    // ——— 17 · "fala pra ela me ajudar'.": de cima (o 15 de 096), MARIA ajoelhada aos pés de Jesus ouve o pedido da irmã; a palma de Marta (de pé, à direita) vai
    //      para Maria e SOBE em "ajudar" (30,98: "levanta"); Maria, perplexa, ergue o rosto para a irmã e depois olha para Jesus, que segue calmo ———
    _cena = '17 ajudar'; _aberto = true; _foco = ['maria']; _alt = 0.25; _fora = false;
    amb('casaDia');
    const al = [(JP[0] + MP[0]) / 2, 0.75, (JP[1] + MP[1]) / 2];
    casaCam(t, 30.35, 31.60, al, 6, 6, 4.0, 4.0, 3.1, 3.1, 44);   // (fixa)
    const kpe = ease(t, 30.45, 30.8), kl = ease(t, 30.92, 31.2), kd = ease(t, 31.25, 31.57);
    const arms = kd > 0 ? gb(TU_MEA, SOLTO_O, kd) : kpe < 1 ? gb(SOLTO_O, TU_MEB, kpe) : gb(TU_MEB, TU_MEA, kl);
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MS, 0] }, { jesus: { chao: true, look: 0.55 }, maria: { ajoelhado: 1, solas: true, e: 'perplexo', look: t < 31.0 ? 0.6 : lerp(0.6, 0.2, ease(t, 31.0, 31.4)), ergue: 0.3 }, marta: { e: fF(30.4, 31.5), look: -0.5, ...arms } });
    if (cards.marta.m.visible) _falam.push('marta'); _serio = true; _treta.push('marta');
  } else if (t < 34.05) {
    // ——— 18 · "e jesus olha pra ela com calma e solta:": Jesus de perto (o 16 de 096); estava olhando para Maria e, em "olha" (31,96), vira a cabeça para MARTA;
    //      sereno, sem raiva; em "solta" (33,30) começa a falar ———
    _cena = '18 olha'; _aberto = true; _foco = ['jesus']; _alt = 0.40; _fora = false;
    amb('casaDia');
    const al = [JP[0], 1.15, JP[1]];
    casaCam(t, 31.60, 34.05, al, 8, 6, 2.45, 2.35, 1.4, 1.35, 38);
    const ko = ease(t, 31.9, 32.35);
    _olhar = { k: 'jesus', a: 31.9, b: 32.4, lado: 1 };
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MS, 0] }, { jesus: { chao: true, e: t < 33.25 ? 'serenoN' : fC(33.3, 34.0), look: lerp(0.2, 0.62, ko), cabeca: 7 * ko, queixo: 0.25 * (1 - ko), ergue: 0.15 * ko } });
    _falam.push('jesus'); _jesusCalmo = true;
  } else if (t < 36.15) {
    // ——— 19 · "'marta, marta…": Marta de perto (o 17 de 096) ouve o próprio nome (Jesus fala fora do quadro, à esquerda) e o rosto amolece no 2º "marta" (35,0) ———
    _cena = '19 martaMarta'; _aberto = true; _foco = ['marta']; _alt = 0.40; _fora = false;
    amb('casaDia');
    const al = [MS[0], 1.25, MS[1]];
    casaCam(t, 34.05, 36.15, al, -14, -12, 2.5, 2.4, 1.3, 1.3, 38);
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MS, 0] }, { jesus: { chao: true, e: fC(34.15, 35.5), look: 0.62, cabeca: 7, ergue: 0.15, ...TU_JB }, maria: { ajoelhado: 1, solas: true, look: -0.5, ergue: 0.3 }, marta: { e: t < 35.0 ? 'firme' : 'abatido', look: -0.6, cabeca: -4 } });
    _jesusCalmo = true;
  } else if (t < 37.98) {
    // ——— 20 · "você tá inquieta e preocupada": Jesus de perto, pela esquerda (o 18 de 096); fala calmo, a palma para cima para Marta ———
    _cena = '20 inquieta'; _aberto = true; _foco = ['jesus']; _alt = 0.40; _fora = false;
    amb('casaDia');
    const al = [JP[0] + 0.1, 1.12, JP[1]];
    casaCam(t, 36.15, 37.98, al, -14, -12, 2.6, 2.5, 1.45, 1.4, 38);
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MS, 0] }, { jesus: { chao: true, e: fC(36.25, 37.9), look: 0.55, cabeca: 6, ergue: 0.12, ...TU_J } });
    _falam.push('jesus'); _jesusCalmo = true;
  } else if (t < 39.25) {
    // ——— 21 · "com muitas coisas;": a MESA cheia (a panela, a pilha de pratos, os jarros, os pães e as frutas; o 19 de 096); a câmera passa devagar por ela ———
    _cena = '21 coisas'; _foco = []; _alt = 0; _fora = false;
    amb('casaDia');
    const a19 = [MESA_T.x - 0.3, 0.6, MESA_T.z + 0.2];
    camMove(t, 37.98, 39.25, pos(a19, CAM19[0], CAM19[1], CAM19[2]), pos(a19, CAM19[0] + 6, CAM19[1] * 0.96, CAM19[2] * 0.96), a19, a19, CAM19[3]);
    pousaEm(PANELA, PANELA_BASE, PANELA_MESA, L); _apoio.push(['panela', PANELA, PANELA_BASE, BANQ_Y]);
    pousaEm(PRATOS, PRATOS_BASE, PRATOS_MESA1, L); _apoio.push(['pratos', PRATOS, PRATOS_BASE, MESA_Y]);
    _obj = ['panela', altDesenho(PANELA, PANELA_TOPO, PANELA_BASE)]; _objMin = 0.10;
  } else if (t < 42.05) {
    // ——— 22 · "uma só é necessária'. aí ele fecha com": de cima, o trio (o 20 de 096); Jesus estende a palma para cima na direção de MARIA, ajoelhada aos pés
    //      dele (a única coisa: ouvir); Maria ergue o rosto e sorri; Marta olha para a irmã ———
    _cena = '22 soUma'; _aberto = true; _foco = ['jesus', 'maria']; _alt = 0.25; _fora = false;
    amb('casaDia');
    const al = [TRIO[0], 0.7, TRIO[1]];
    casaCam(t, 39.25, 42.05, al, -6, -6, 4.0, 3.85, 3.1, 3.0, 44);
    const kj = ease(t, 39.35, 39.9);
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MS, 0] }, { jesus: { chao: true, e: fC(39.35, 40.55), look: lerp(0.62, 0.4, kj), cabeca: lerp(7, 3, kj), queixo: 0.2 * kj, ...jgL(kj) }, maria: { ajoelhado: 1, solas: true, e: 'alegre', look: -0.5, ergue: 0.4 }, marta: { e: 'abatido', look: -0.6 } });
    _falam.push('jesus'); _jesusCalmo = true;
  } else if (t < 43.80) {
    // ——— 23 · "'maria escolheu a boa parte,": Maria de perto (o 21 de 096: Jesus todo fora do quadro), sorri e leva a mão ao PEITO em "escolheu" (42,66), o rosto
    //      erguido para Jesus ———
    _cena = '23 escolheu'; _aberto = true; _foco = ['maria']; _alt = 0.40; _fora = false;
    amb('casaDia');
    const al = [MP[0], 0.72, MP[1]];
    casaCam(t, 42.05, 43.80, al, -24, -22, 2.45, 2.35, 1.8, 1.75, 38);
    _maoPeito = { k: 'maria', desde: 42.7 };
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MS, 0] }, { jesus: { chao: true, e: 'calmo', look: 0.4, queixo: 0.2, cabeca: 3, ...TU_JB }, maria: { ajoelhado: 1, solas: true, e: 'alegre', look: -0.5, ergue: 0.45, ...peitoA(ease(t, 42.25, 42.7)) } });
  } else if (t < 45.75) {
    // ——— 24 · "e isso não vai ser tirado dela'": Jesus de perto (o 22 de 096), balança a cabeça devagar em "não vai" (44,28), a palma para Maria; sorri no fim ———
    _cena = '24 tirado'; _aberto = true; _foco = ['jesus']; _alt = 0.40; _fora = false;
    amb('casaDia');
    const al = [JP[0], 1.1, JP[1]];
    casaCam(t, 43.80, 45.75, al, 24, 22, 2.5, 2.4, 1.45, 1.4, 38);
    const ng = 6 * Math.sin((t - 44.25) * 8) * pulso(t, 44.25, 0.9);
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MS, 0] }, { jesus: { chao: true, e: t < 45.6 ? fC(43.85, 45.6) : 'alegre', look: 0.4, nega: ng, ...TU_JB } });
    _falam.push('jesus'); _jesusCalmo = true;
  } else if (t < 48.95) {
    // ——— 25 · "e a cena fica no ar, porque não diz o que marta faz depois,": Marta de perto (o 23 de 096); ninguém fala; ela BAIXA um pouco o rosto, devagar
    //      (46,3–47,6) e fica assim: nada mostra o que ela faz depois ———
    _cena = '25 noAr'; _aberto = true; _foco = ['marta']; _alt = 0.40; _fora = false;
    amb('casaDia');
    const al = [MS[0], 1.3, MS[1]];
    casaCam(t, 45.75, 48.95, al, -10, -12, 2.45, 2.3, 1.3, 1.3, 36);
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MS, 0] }, { jesus: { chao: true }, maria: { ajoelhado: 1, solas: true }, marta: { e: 'abatido', look: -0.2, queixo: 0.4 * ease(t, 46.3, 47.6) } });
  } else {
    // ——— 26 · "só deixa aquela pausa que pega por dentro.": de cima, o trio PARADO (o enquadramento do 26 de 096, com Marta EM PÉ onde estava): Jesus olha para Marta com
    //      calma, Maria ajoelhada aos pés dele, Marta com o rosto baixo; a câmera só se aproxima devagar. Ninguém se move: a pausa ———
    _cena = '26 pausa'; _aberto = true; _foco = ['jesus', 'marta', 'maria']; _alt = 0.20; _fora = false;
    amb('casaDia');
    const al = [TRIO[0], 0.65, TRIO[1]];
    casaCam(t, 48.95, DUR, al, 4, 2, 4.2, 4.05, 3.3, 3.2, 44);
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MS25, 0] }, { jesus: { chao: true, e: 'calmo', look: 0.55, cabeca: 4 }, maria: { ajoelhado: 1, solas: true, e: 'serenoN', look: -0.5, ergue: 0.35 }, marta: { e: 'abatido', look: -0.2, queixo: 0.4 } });
    _jesusCalmo = true;
  }

