  // ——— [151] ajudantes do quadro (só câmera, adereços e poses já aprovados: regra 191) ———
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');          // fala séria e calma: olhos do serenoN, boca falaN (129/133/137/139/145)
  // o "NÃO" de Jesus é a CABEÇA que balança com o rosto sério e as mãos QUIETAS embaixo (o gesto aprovado na v140, 139-mateus18-servo: negaC); a palma erguida lia
  //   "oi/tchau" para os revisores de 137 e o caminho da mão até o peito passava pelo quadril com o cotovelo aberto (regra 82)
  const negaC = (t, a, b, amp = 13) => t >= a && t < b ? Math.sin((t - a) * 15) * amp * Math.sin(Math.PI * clamp((t - a) / (b - a))) : 0;
  const longeD = k => { const A = vai(LONGE_D, k); return { armR: A.armR, bendR: A.bendR, ...(k > 0.85 ? { concha: 'd' } : {}) }; };  // "longe" para a direita (139/145)
  const deserto = () => { amb('deserto151'); semNevoa(); };
  const templo = () => { amb('templo151'); semNevoa(); };
  const vale = () => { amb('vale'); semNevoa(); };
  const PJ = (x, z, p) => P_('jesus', x, z, { e: 'serenoN', look: 0, ...SOLTO_O, ...p });

  if (t < 2.0) {
    // ——— 01 · "jesus tá ali na dele e, do nada,": JESUS sereno no MONTE (o capim, a estrada de terra), de corpo quase inteiro, olhando a paisagem ———
    _cena = '01 na dele'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    amb('monte'); semNevoa();
    { const al = [J_M[0], 1.15, J_M[1]]; camMove(t, 0, 2.0, pos(al, 10, 4.6, 0.15), pos(al, 8, 4.4, 0.15), al, al, 36); }
    PJ(...J_M, { look: 0.25 });
  } else if (t < 3.84) {
    // ——— 02 · "o espírito leva ele pro deserto,": o DESERTO, câmera FIXA; a COLUNA de luz suave (Deus só como luz) já está à direita, no chão do deserto; Jesus ANDA da
    //      esquerda até ela (≥ 1/3 da largura) e PARA dentro dela: o Espírito o leva ———
    _cena = '02 leva'; _foco = ['jesus']; _alt = 0.25; _fora = true;
    deserto();
    { const al = [J_D[0] - 0.55, 1.0, J_D[1]]; camAt(pos(al, 0, 7.6, 0.2), al, 38); }
    const k = clamp((t - T_ANDA02[0]) / (T_ANDA02[1] - T_ANDA02[0])), ka = ease(t, T_ANDA02[0], T_ANDA02[1]) * 0.35 + k * 0.65, x = lerp(J_D0[0], J_D[0], ka), anda = t > T_ANDA02[0] && t < T_ANDA02[1] - 0.04;
    PJ(x, J_D[1], { look: 0.3, ...(anda ? passo(t, 6.5) : {}) });
    feixe145('jesus', LUZ02_K * ease(t, 2.0, 2.56));   // a luz do Espírito acende sobre ele até "leva" (2,56) e o acompanha
    { const kp2 = ease(t, 2.4, 2.75); POCA_H.position.set(x, 0.045, J_D[1] + 0.1); POCA_H.visible = kp2 > 0.01; POCA_H.material.opacity = 0.95 * kp2; if (_feixe) _feixe.tPoca = 2.8; }
    _anda145 = { k: 'jesus', x0: J_D0, fim: t >= 3.84 - 1 / 30 - 1e-6 };
  } else if (t < 6.67) {
    // ——— 03 · "e ele fica quarenta dias e quarenta noites sem comer": Jesus sozinho no deserto, parado, de cabeça um pouco baixa; as NUVENS correm pelo céu (o tempo
    //      passando, sem trocar dia e noite: regras 15/23) ———
    _cena = '03 quarenta'; _foco = ['jesus']; _alt = 0.30; _fora = true;
    // [r1 · bloq. 3] "quarenta dias e quarenta NOITES": o céu passa de dia para NOITE (estrelas) e volta ao dia DENTRO do plano, com a câmera mais baixa (o céu
    //   ocupa a metade de cima: as estrelas no quadro). A rampa de cor do céu fica azul em todo quadro (regra 23) e o brilho varia ≤ 30 em 0,5 s (regra 15)
    const kN = KN_MAX * Math.min(clamp((t - QUARENTA_T[0]) / (QUARENTA_T[1] - QUARENTA_T[0])), 1 - clamp((t - QUARENTA_T[2]) / (QUARENTA_T[3] - QUARENTA_T[2]))); _noite151 = { kN };
    amb('deserto151', 'noite151', kN); semNevoa();
    { const al = [J_D[0] + 0.2, 1.15, J_D[1]]; camMove(t, 3.84, 6.67, pos(al, -14, 4.9, 0.12), pos(al, -10, 4.7, 0.12), al, al, 38); }
    { const ke = clamp((kN - 0.35) / (KN_MAX - 0.35)); NUVENS.forEach(g => g.visible = false);
      ESTRELAS.forEach((m, i) => { if (ke <= 0.01 || i >= ESTR03.length) return; const d = V3(ESTR03[i][0], ESTR03[i][1], 0.5).unproject(cam).sub(cam.position).normalize();
        m.position.copy(cam.position).addScaledVector(d, 90); m.visible = true; m.scale.setScalar(ke * 1.6); _estrelas.push(m); }); }   // (só o ponto: o quad de brilho 'b' cortava no horizonte/céu — GLOW COM BORDA DURA)
    PJ(...J_D, { e: t < 5.7 ? 'serenoN' : 'abatido', look: 0.2, queixo: 0.15 });   // o cansaço chega DENTRO do plano (os 40 dias sem comer): o 04 já começa abatido (regra 81)
  } else if (t < 8.6) {
    // ——— 04 · "até bater aquela fome real.": Jesus de perto, ABATIDO; em "fome" a mão esquerda vai à BARRIGA e a cabeça baixa ———
    _cena = '04 fome'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    deserto();
    closeA(J_D, 6.67, 8.6, 12, 10, 3.6, 3.45, 1.2, 36, 0.1);
    const kf = ease(t, ...FOME_T);
    PJ(...J_D, { e: 'abatido', look: 0.1, queixo: 0.15 + 0.15 * kf, ...fomeK(kf) });
    _fome151 = { k: 'jesus', kf };
  } else if (t < 11.11) {
    // ——— 05 · "aí o tentador chega bem liso e manda:": o tentador é VOZ fora do quadro: o VENTO DE AREIA claro e baixo entra pela ESQUERDA até perto de Jesus;
    //      Jesus vira a cabeça e os olhos para a esquerda, para quem chega (regra 131) ———
    _cena = '05 chega'; _foco = ['jesus']; _alt = 0.30; _fora = true;
    deserto();
    { const al = [J_D[0] - 0.6, 1.1, J_D[1]]; camMove(t, 8.6, 11.11, pos(al, 6, 6.0, 0.5), pos(al, 5, 5.8, 0.5), al, al, 38); }
    const ko = ease(t, ...OLHA05_T), u = clamp((t - CHEGA_T[0]) / (CHEGA_T[1] - CHEGA_T[0]));
    const kv = ease(t, 8.75, 9.25);
    PJ(...J_D, { e: t < 8.95 ? 'abatido' : 'serenoN', look: lerp(0.1, -0.6, ko), cabeca: -6 * ko, queixo: 0.3 * (1 - kv), ...fomeK(1 - kv) });
    _vento151 = { ps: ventoAreia(t, J_D[0] + CHEGA_X[0], J_D[0] + CHEGA_X[1], J_D[1] + 0.3, Math.min(u, 0.999), t > CHEGA_T[0] ? 1 : 0), dir: 1 };
    _olhar = { k: 'jesus', lado: -1, a: OLHA05_T[0], b: OLHA05_T[1] };
  } else if (t < 14.16) {
    // ——— 06 · "'se tu é filho de deus, transforma essas pedras em pão'": de BAIXO, as PEDRAS redondas que lembram pães em primeiro plano (≥ 10% da altura), Jesus atrás
    //      delas; em "transforma" ele baixa os olhos para as pedras ———
    _cena = '06 pedras'; _foco = ['jesus']; _alt = 0.30; _fora = true;
    deserto();
    { const al = [PP.x - 0.3, 0.8, PP.z - 0.4]; camMove(t, 11.11, 14.16, pos(al, 8, 4.5, -0.2), pos(al, 7, 4.35, -0.2), al, al, 40); }
    const kp = ease(t, ...PEDRA_OLHA_T);
    PJ(...J_D, { look: lerp(-0.3, 0.35, kp), cabeca: -4 * (1 - kp), queixo: 0.3 * kp });
    _obj = ['as pedras', [PEDRAS_PAO]]; _objMin = 0.10; _inteiros.push(['as pedras', [PEDRAS_PAO]]); _pedras151 = true;
    // [r1 · bloq. 4] o VENTO do tentador RODEIA as pedras em "transforma essas pedras em pão" (12,24–13,56): ele liga as pedras ao pão, sem figura
    { const kr = clamp((t - RODEIA_T[0]) / (RODEIA_T[1] - RODEIA_T[0])); if (kr > 0 && kr < 1) _vento151 = { ps: ventoRodeia(t, PP, RODEIA_R, kr), dir: 1 }; }
  } else if (t < 16.53) {
    // ——— 07 · "e jesus só responde tipo firme: 'tá escrito:'": Jesus de perto, FIRME e calmo (o rosto sério, nada de raiva): a cabeça balança o "não" (negaC), as mãos quietas ———
    _cena = '07 responde'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    deserto();
    closeA(J_D, 14.16, 16.53, -12, -10, 3.5, 3.4, 1.25, 36, 0.05);
    PJ(...J_D, { e: t < 15.74 ? 'serenoN' : fN(15.74, 16.24), look: -0.35, nega: negaC(t, ...NAO07_T) });
  } else if (t < 21.18) {
    // ——— 08 · "'nem só de pão vive a pessoa, mas de toda palavra que sai da boca de deus'": Jesus fala sereno; em "toda palavra" ERGUE o rosto para o alto e a luz
    //      suave acende ATRÁS dele, vinda de fora do quadro (Deus só como luz) ———
    _cena = '08 palavra'; _foco = ['jesus']; _alt = 0.30; _fora = true;
    deserto();
    { const al = [J_D[0], 1.15, J_D[1]]; camMove(t, 16.53, 21.18, pos(al, 4, 7.0, 0.2), pos(al, 2, 6.7, 0.2), al, al, 38); }
    const ke = ease(t, ...ERGUE08_T);
    PJ(...J_D, { e: t < 16.6 ? 'serenoN' : fN(16.6, 20.9), look: -0.2 * (1 - ke), ergue: 0.45 * ke, cima: ke > 0.9 ? 1 : 0 });
    const kd8 = t < LUZ08_T ? 0 : 0.15 + 0.85 * ease(t, LUZ08_T, LUZ08_T + 1.0),   /* a luz ACENDE fraca (0,15) e cresce: abaixo de ~0,12 a soma sobre o céu é de 4–7 níveis e o arredondamento de 8 bits dá ΔG/ΔR 0,5–0,7 (medido: o feixe é 0,85–0,93 de 19,43 em diante) */ kp8 = ease(t, LUZ08_T + 0.95, LUZ08_T + 1.35);
    feixe145('jesus', kd8); if (_feixe) _feixe.tPoca = LUZ08_T + 1.4;
    POCA_H.position.set(J_D[0], 0.045, J_D[1] + 0.1); POCA_H.visible = kp8 > 0.01; POCA_H.material.opacity = 0.95 * kp8;
  } else if (t < 23.14) {
    // ——— 09 · "aí ele leva jesus pra cidade santa,": o ALTO DO TEMPLO; Jesus de pé na plataforma de pedra, a CIDADE SANTA lá embaixo, atrás dele (a câmera um pouco
    //      acima, olhando para baixo: o pátio e as casas pequenos lá no fundo) ———
    _cena = '09 cidade'; _foco = ['jesus']; _alt = 0.30; _fora = true;
    templo();
    { const al = [J_T[0], 0.6, J_T[1]]; camMove(t, 21.18, 23.14, pos(al, 200, 5.2, 2.4), pos(al, 196, 5.0, 2.4), al, al, 40); }
    PJ(...J_T, { look: -0.25 });
  } else if (t < 25.5) {
    // ——— 10 · "bota lá no alto do templo e vem com outra:": de LADO e de BAIXO, a muralha do templo subindo e Jesus em cima, na beira, contra o céu ———
    _cena = '10 alto'; _foco = ['jesus']; _alt = 0.25; _fora = true;
    templo();
    { const al = [J_T[0], -0.4, J_T[1] + 0.6]; camMove(t, 23.14, 25.5, pos(al, 24, 5.6, -0.9), pos(al, 22, 5.4, -0.9), al, al, 42); }
    PJ(...J_T, { look: 0.3 });
    _beira151 = { k: 'jesus' };
  } else if (t < 29.68) {
    // ——— 11 · "'se tu é filho de deus, se joga, porque tá escrito que os anjos te seguram'": Jesus na BEIRA, de cima e de lado: o PÁTIO lá embaixo, ele olha para a
    //      queda, sério, e NÃO pula ———
    _cena = '11 joga'; _foco = ['jesus']; _alt = 0.25; _fora = true;
    templo();
    // [r1 · bloq. 5] a câmera NO AR, além da beira, alta e ao lado dele, olhando para baixo: Jesus de pé na plataforma (em cima), a cornija e a MURALHA caindo, e embaixo
    //   à esquerda o PÁTIO com os telhados das casas, 15 m abaixo. Em "se joga" a cabeça e as pupilas DESCEM para o vazio (esquerda e baixo: regra 131) — e ele não pula (BR)
    camMove(t, 25.5, 29.68, C11[0], C11[1], L11[0], L11[1], 62);
    const kb = ease(t, ...OLHA11_T);
    PJ(...J_T, { look: lerp(0.1, -0.85, kb), cabeca: -7 * kb, queixo: 0.45 * kb, cima: -0.6 * kb });
    _beira151 = { k: 'jesus' }; _olhar = { k: 'jesus', lado: -1, a: OLHA11_T[0], b: OLHA11_T[1] }; _altura151 = true;
  } else if (t < 34.4) {
    // ——— 12 · "e jesus: 'também tá escrito: não põe o senhor teu deus à prova'": Jesus de perto no alto do templo, firme: a cabeça balança o "não" em "não põe" ———
    _cena = '12 prova'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    templo();
    closeA(J_T, 29.68, 34.4, -150, -153, 3.6, 3.45, 1.2, 36, 0.4);
    PJ(...J_T, { e: t < 30.42 ? 'serenoN' : fN(30.42, 33.5), look: -0.3, nega: negaC(t, ...NAO12_T) });
  } else if (t < 37.7) {
    // ——— 13 · "e não satisfeito, ele arrasta jesus pra um monte bem alto,": o MONTE ALTO (o penhasco de 108): câmera FIXA, do lado do vale; Jesus ANDA pela beira do
    //      rochedo até o alto e para; o vale lá embaixo ———
    _cena = '13 monte'; _foco = ['jesus']; _alt = 0.25; _fora = true;
    vale();
    { const al = [(J_P0[0] + J_P[0]) / 2, 0.2, J_P[1]]; camAt(pos(al, 6, 6.6, 0.2), al, 42); }
    const k = clamp((t - T_ANDA13[0]) / (T_ANDA13[1] - T_ANDA13[0])), ka = ease(t, T_ANDA13[0], T_ANDA13[1]) * 0.35 + k * 0.65, x = lerp(J_P0[0], J_P[0], ka), anda = t > T_ANDA13[0] && t < T_ANDA13[1] - 0.04;
    PJ(x, J_P[1], { look: 0.3, ...(anda ? passo(t, 6.5) : {}) });
    _anda145 = { k: 'jesus', x0: J_P0, fim: t >= 37.7 - 1 / 30 - 1e-6 };
  } else if (t < 40.56) {
    // ——— 14 · "mostra todos os reinos do mundo e a glória deles,": do alto do monte, Jesus à direita e o VALE com os REINOS (cidades de muralha com cúpulas douradas);
    //      em "mostra" as cúpulas acendem uma a uma; em "glória" brilham. Jesus olha para elas ———
    _cena = '14 reinos'; _foco = ['jesus']; _alt = 0.25; _fora = true;
    vale();
    // [r1 · bloq. 6] Jesus à ESQUERDA do quadro e os reinos à DIREITA e embaixo (um reino INTEIRO no quadro): em "mostra" a cabeça e as pupilas GIRAM para eles
    camMove(t, 37.7, 40.56, C14[0], C14[1], L14[0], L14[1], 45); _reinoInteiro151 = true;
    const ko = ease(t, ...OLHA_REINO_T);
    PJ(...J_P, { look: lerp(-0.1, 0.9, ko), cabeca: 6 * ko, queixo: 0.3 * ko, cima: -0.4 * ko });
    gloriaReinos(t, ease(t, ...MOSTRA_T), ease(t, ...GLORIA_T));
    _olhar = { k: 'jesus', lado: 1, a: OLHA_REINO_T[0], b: OLHA_REINO_T[1] };
    _obj = ['os reinos', [REINOS[0][0], REINOS[1][0]]]; _objMin = 0.10;
  } else if (t < 44.5) {
    // ——— 15 · "e solta: 'eu te dou tudo isso se tu se prostrar e me adorar'": Jesus de perto, sério, os reinos brilhando lá embaixo atrás dele; ele não se mexe ———
    _cena = '15 dou'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    vale();
    closeA([J_P[0], J_P[1]], 40.56, 44.5, 172, 168, 4.9, 4.7, 1.1, 38, 1.7);   // a câmera ALTA (2,8 m), de costas para o vale: os reinos dourados lá embaixo, ATRÁS dele
    PJ(...J_P, { look: -0.4, cabeca: -3 });
    gloriaReinos(t, 1, 1);
  } else if (t < 47.52) {
    // ——— 16 · "jesus já corta na hora: 'sai daqui, satanás;'": Jesus de perto, firme; o braço DIREITO aponta para LONGE (para fora, à direita: "sai daqui") ———
    _cena = '16 sai'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    vale();
    closeA([J_P[0], J_P[1]], 44.5, 47.52, 20, 18, 3.7, 3.55, 1.15, 38, -0.45);
    const ks = ease(t, ...SAI_T) * (1 - ease(t, ...SAI_B));
    PJ(...J_P, { e: t < 46.08 ? 'serenoN' : fN(46.08, 47.3), look: lerp(-0.2, 0.45, ks), ...longeD(ks) });
    if (ks > 0.85) _apontaLonge = { k: 'jesus', sd: 1 };
  } else if (t < 51.2) {
    // ——— 17 · "tá escrito: adora o senhor teu deus e só a ele serve": Jesus ergue o rosto e junta as MÃOS POSTAS; a COLUNA de luz suave desce atrás dele até o chão (a poça) ———
    _cena = '17 adora'; _foco = ['jesus']; _alt = 0.30; _fora = true;
    vale();
    { const al = [J_P[0], 1.0, J_P[1]]; camMove(t, 47.52, 51.2, pos(al, -6, 7.8, -0.3), pos(al, -4, 7.6, -0.3), al, al, 38); }
    const ko = ease(t, ...ORA17_T);
    const ko2 = ko * (1 - ease(t, 50.75, 51.15));
    PJ(...J_P, { e: t < 47.6 ? 'serenoN' : fN(47.6, 50.78), look: 0, ergue: 0.35 * ko, ...gesto(ORA_B, ko2), ...(ko2 > 0.15 ? { ora: true } : {}) });
    const kd = ease(t, LUZ17_T, LUZ17_T + 1.0), kp = ease(t, LUZ17_T + 0.95, LUZ17_T + 1.35);
    feixe145('jesus', kd); if (_feixe) _feixe.tPoca = LUZ17_T + 1.4;
    POCA_H.position.set(J_P[0], 0.045, J_P[1] + 0.1); POCA_H.visible = kp > 0.01; POCA_H.material.opacity = 0.75 * kp;
  } else if (t < 53.84) {
    // ——— 18 · "aí o diabo simplesmente larga mão e vai embora,": câmera FIXA; o VENTO DE AREIA passa por Jesus e SAI pela direita; o brilho dos reinos se apaga ———
    _cena = '18 embora'; _foco = ['jesus']; _alt = 0.30; _fora = true;
    vale();
    { const al = [J_P[0] + 0.6, 1.0, J_P[1]]; camAt(pos(al, 4, 6.8, 1.8), al, 38); }   // a câmera ALTA (2,8 m): o horizonte acima da cabeça e os tufos (≤ 1,2 m) contra o chão do planalto, nunca contra o céu
    const u = clamp((t - VAI_T[0]) / (VAI_T[1] - VAI_T[0])), kl = ease(t, VAI_T[0], VAI_T[1]);
    PJ(...J_P, { look: lerp(-0.1, 0.55, kl), cabeca: 5 * kl });
    _vento151 = { ps: ventoAreia(t, J_P[0] + 0.8, J_P[0] + 2.6, J_P[1] - 0.6,   /* ATRÁS de Jesus e saindo pela DIREITA (nunca na frente do corpo: regra 13) */ Math.min(u, 0.999), t > VAI_T[0] - 0.4 && u < 1 ? 1 : 0), dir: 1 };
  } else if (t < 56.52) {
    // ——— 19 · "e aparecem anjos e começam a servir jesus ali mesmo.": os ANJOS (luz, asas de pena) SURGEM por escala dentro do brilho claro, dos dois lados de Jesus;
    //      o da direita estende o PÃO e ele passa para a mão de Jesus em "servir" ———
    _cena = '19 anjos'; _foco = ['jesus', 'anjo1', 'anjo2']; _alt = 0.25; _fora = true;
    vale();
    { const al = [J_P[0] + 0.12, 1.0, J_P[1]]; camMove(t, 53.84, 56.52, pos(al, 0, 7.1, -0.3), pos(al, 0, 6.9, -0.3), al, al, 38); }
    const ka = ease(t, ...APARECE_T), kl = ease(t, ...LUZ_ANJO_T) * (1 - ease(t, 54.9, 55.6));   // [r1 · bloq. 2] o brilho acende (53,86–54,05) e os anjos CRESCEM nele (53,95–54,40)
    const M = V3((AN1[0] + J_P[0]) / 2, (1000 - 548) * 0.002 * cards.jesus.m.scale.x, (AN1[1] + J_P[1]) / 2 + 0.12);   // a altura da entrega de 128 (aprovada), na escala de quem RECEBE (Jesus: palma à frente da cintura, nunca no quadril)
    poe('jesus', ...J_P); ESC.anjo1 = ANJO_ESC151; poe('anjo1', ...AN1);
    const E = entregaPao(t, 'anjo1', -1, 'jesus', 1, M, PAO_T0151, PAO_TP151);
    if (t < PAO_TP151 && ease(t, PAO_T0151 + 0.1, PAO_T0151 + 0.5) < 0.85) delete E.b.concha;   // a concha só abre quando a mão já chegou à frente da cintura (no meio da subida ela lê "dar de ombros")
    // [r1 · bloq. 1 · regras 16/55/135/177] o anjo1 SEGURA o pão desde que aparece, com a mão FORA do próprio corpo de luz (u ≤ 128: o braço e a mão se leem com o
    //   contorno dourado contra o fundo, nunca somem no brilho do corpo); em PAO_T0151 o ALVO da mão (regra 5) vai dessa pega até o meio M, e ali Jesus o recebe
    const uA = uvVis('anjo1', M), kE = ease(t, PAO_T0151, PAO_T0151 + 0.55), alvoA = [lerp(ANJO_PEGA[0], uA[0], kE), lerp(ANJO_PEGA[1], uA[1], kE)];
    const armsA = t < PAO_TP151 ? { ...SOLTO_O, ...ikBaixo(-1, ...alvoA) } : angMix({ ...SOLTO_O, ...ikBaixo(-1, ...uA) }, SOLTO_O, ease(t, PAO_TP151 + 0.05, PAO_TP151 + 0.45));
    anjosServem(t, ka, P_, { armL: armsA.armL, bendL: armsA.bendL, segura: t < PAO_TP151 }, kl);
    PJ(...J_P, { e: 'serenoN', look: 0.4, ...E.b, segura: t >= PAO_TP151 });
    _prot = 'jesus';
    { const dono = poePao(t, 'anjo1', -1, 'jesus', 1, PAO_TP151, L);
      if (t < APARECE_T[1]) { const G0 = ptAdereco(PAO12, ...PAO12_GRIP), ks = lerp(ANJO_K0, 1, ka); PAO12.m.scale.setScalar(ks); PAO12.m.updateMatrixWorld(true); PAO12.m.position.add(G0.sub(ptAdereco(PAO12, ...PAO12_GRIP))); PAO12.m.updateMatrixWorld(true); }   // o pão cresce JUNTO com o anjo, preso pela pega à mão dele
      if (t >= PAO_T0151 && t < PAO_TP151 + 0.3) { const offB = PAO12.m.position.clone().sub(ptAdereco(PAO12, ...PAO12_GRIP)); _dar = { nome: 'pão', obj: PAO12.m, destino: naFrente(M, ['anjo1', 'jesus']).add(offB), palavra: PAO_TP151, desde: PAO_T0151 + 0.05, dono, recebe: 'jesus', alt: altPao }; }
      _paoReg = { dono }; _borda5.push(['o pão', [PAO12.m]]); if (dono === 'anjo1') _maoLuz151 = { k: 'anjo1', sd: -1 }; }
    if (t < APARECE_T[1]) _foco = ['jesus'];   // [r1 · bloq. 2] os anjos entram no _foco (e o _grupo vale) quando terminam de crescer (54,40), antes de "anjos" (54,42: CITA)
    else _grupo = { nome: 'os anjos', ks: ['anjo1', 'anjo2'], n: 2, cabecas: true };
  } else if (t < 60.22) {
    // ——— 20 · "e fica aquela sensação de que, no auge da fome e da solidão,": Jesus de perto, sereno, com o pão na mão (os anjos ficaram fora deste quadro) ———
    _cena = '20 auge'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    vale();
    closeA([J_P[0], J_P[1]], 56.52, 60.22, -18, -15, 3.7, 3.5, 1.15, 38, -0.4);
    PJ(...J_P, { look: 0.15, queixo: 0.12, ...GUARDA2() });
    poePao(t, 'anjo1', -1, 'jesus', 1, 0, L);
  } else {
    // ——— 21 · "ele não negocia nem um milímetro.": Jesus de FRENTE, firme e sereno; a câmera chega devagar (o momento-título ≥ 40%) ———
    _cena = '21 milimetro'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    vale();
    closeA([J_P[0], J_P[1]], 60.22, DUR, 22, 21, 2.9, 2.8, 1.3, 38, -0.35);
    PJ(...J_P, { look: 0, ...GUARDA2() });
    poePao(t, 'anjo1', -1, 'jesus', 1, 0, L);
  }
