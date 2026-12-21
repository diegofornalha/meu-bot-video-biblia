  // ═════════ [170] os PLANOS nos tempos de 168_livro-dos-proverbios-31-10-13-19-20-30-31.mp3 (tempos do _timestamps.json, conferidos com o silencedetect).
  //   Cada plano mostra o VERBO do trecho; em cada corte a mesma pessoa tem as mãos no mesmo lugar e a mesma família de expressão (regra 81). ═════════
  const casa0 = (rocaSim = true) => { if (rocaSim) pousaEm(ROCA, ROCA_BASE, ROCA_P, L); };
  const fusoNoCopo = () => { COPO.visible = true; pousaEm(FUSO, FUSO_BASE, FUSO_COPO, L); _apoio170.push(['fuso', FUSO, FUSO_BASE, BANQ.h + 0.03]); };
  const fioRoca = () => fioRF(ptAdereco(ROCA, ...ROCA_LA), ptAdereco(FUSO, ...FUSO_TOPO));
  const lalNaMesa = () => { pousaEm(LALINHO, LAL_BASE, LAL_MESA, L); _apoio170.push(['lã e linho', LALINHO, LAL_BASE, MESA_T.h]); };
  // [170 r2] a MECHA que ela puxou no 11 fica pendurada do fardo, sobre a beira da mesa (de 11 em diante, onde o fardo aparece)
  const MECHA_R = V3(LAL_MESA.x - 0.36, 0.62, MESA_T.z + MESA_T.d / 2 + 0.02), mechaNaMesa = () => mecha(ptAdereco(LALINHO, ...LAL_FIO), MECHA_R, L);
  const fardoDepois = () => { lalNaMesa(); mechaNaMesa(); };
  // [r2 · 2º] só o braço ESQUERDO da mão no peito (14–16: a mão esquerda longe do fuso no copinho; a direita dá o pão / o cesto)
  const peitoE = k => { const p = peitoA(k); return { armL: p.armL, bendL: p.bendL }; };
  // a mulher FIANDO em MK (12, 13, 20, 21): a mão esquerda na roca, a direita com o fuso; kE/kD = quanto cada mão já chegou (0 solta … 1 no lugar),
  //   up = quanto o fuso subiu do copinho (0 no copinho … 1 fiando), gira = fase do fuso
  const fiando = (kE, kD, up, gira) => {
    poe('mulher', ...MK); casa0(); COPO.visible = true;
    const gR = ptAdereco(ROCA, ...ROCA_PEGA), HE = { ...SOLTO_O, ...maoNoB('mulher', -1, gR) };
    pousaEm(FUSO, FUSO_BASE, FUSO_COPO, L); const Gc = ptAdereco(FUSO, ...FUSO_PEGA), Ph = Gc.clone().addScaledVector(camR(), 0.05).add(V3(0, 0.08, 0)), G = Gc.clone().lerp(Ph, sm(up));   // [r2] o fuso sobe 8 cm e sai 5 cm para fora do copinho (era erguido à altura do ombro: o braço fazia "Z")
    ancora(FUSO, FUSO_PEGA[0], FUSO_PEGA[1], G, L, String(Math.round(gira * 2) / 2));
    const HD = { ...SOLTO_O, ...maoNoB('mulher', 1, G) };
    const arms = { ...SOLTO_O, ...(kE > 0 ? { armL: reta(SOLTO_O, HE, kE).armL, bendL: reta(SOLTO_O, HE, kE).bendL } : {}), ...(kD > 0 ? { armR: reta(SOLTO_O, HD, kD).armR, bendR: reta(SOLTO_O, HD, kD).bendR } : {}) };
    if (kE >= 1) segura('roca', 'mulher', -1, gR, COR_ROCA);
    if (kD >= 1) segura('fuso', 'mulher', 1, G, COR_FUSO); else _apoio170.push(['fuso', FUSO, FUSO_BASE, BANQ.h + 0.03]);
    fioRoca(); return arms; };
  if (t < 3.30) {
    // ——— 01 · "tem uma mulher aí que tá na dela, vivendo a rotina,": a ESTRADA; a mulher ATRAVESSA da esquerda para a direita com o cesto de pães nas duas mãos,
    //      baixo, à frente das coxas (câmera FIXA: regra 10) — a rotina dela ———
    _cena = '01 rotina'; _foco = ['mulher']; _alt = 0.25;
    amb('estrada');
    const al = [GX - 0.78, 1.0, ME[1]];
    camAt(pos(al, 0, 7.8, 0.55), al, 36);
    const xm = lerp(GX - 1.66, ME[0] - 0.08, clamp(t / 3.3));
    poe('mulher', xm, ME[1]); const N = cestoNoPeito('mulher', CESTO_H, centroCesto('mulher', 650), L);
    P_('mulher', xm, ME[1], { e: 'alegre', look: 0.35, ...passo(t, 6.0), ...N.arms, segura: true });
    segura('cesto', 'mulher', -1, N.pegas[0], '#b07838'); segura('cesto', 'mulher', 1, N.pegas[1], '#b07838');
  } else if (t < 6.86) {
    // ——— 02 · "e do nada vira aquela referência de 'mulher virtuosa'": a mulher para na estrada com o cesto; a vizinha, à esquerda, VIRA a cabeça
    //      para ela em "vira" (4,32) e sorri ———
    _cena = '02 vira'; _foco = ['mulher', 'a1']; _alt = 0.25;
    amb('estrada');
    const al = [(ME[0] + LE.a1[0]) / 2, 1.0, 0.1];
    ccFit(t, 3.30, 6.86, al, 20, 20, 9, 38, [ME, LE.a1], 0.86, 0.9, 0.9);   // [r2] (era 1,0: o corte 01→02 ficava no limite da regra 78)
    poe('mulher', ...ME); const N = cestoNoPeito('mulher', CESTO_H, centroCesto('mulher', 650), L);
    P_('mulher', ...ME, { e: 'alegre', look: -0.2, ...N.arms, segura: true });
    segura('cesto', 'mulher', -1, N.pegas[0], '#b07838'); segura('cesto', 'mulher', 1, N.pegas[1], '#b07838');
    const ko = ease(t, 4.3, 4.65), k3 = ease(t, 4.45, 4.85);
    _olhar = { k: 'a1', a: 4.3, b: 4.7, lado: 1 };
    elenco({ a1: LE.a1 }, { a1: { e: 'alegre', look: lerp(-0.2, 0.6, ko), cabeca: 6 * ko } });
  } else if (t < 8.40) {
    // ——— 03 · "que todo mundo comenta.": a RODA de três vizinhos na estrada conversa (dois na frente, o terceiro atrás, no vão);
    //      a vizinha fala com a palma para cima, os outros riem ———
    _cena = '03 comenta'; _foco = ['a1', 'v1']; _alt = 0.25;
    amb('estrada');
    const al = [GX + 0.02, 0.95, 0.0];
    ccFit(t, 6.86, 8.40, al, -6, -8, 14, 40, Object.values(LR));
    _grupo = { nome: 'todo mundo', ks: ['a1', 'v1', 'a2'], n: 3, cabecas: true };
    const kp = ease(t, 6.95, 7.3) * (1 - ease(t, 7.9, 8.3));
    elenco(LR, { a1: { e: fA(6.9, 8.25), look: 0.45, ...reta(SOLTO_O, PALMA_ME, kp) }, v1: { e: 'alegre', look: -0.5, cabeca: -4 }, a2: { e: fA(7.45, 7.9), look: 0.1 } }, { e: 'alegre' });
    _falam.push('a1', 'a2');
  } else if (t < 12.50) {
    // ——— 04 · "e a pergunta já vem na lata: 'uma mulher assim, quem acha?',": a vizinha de perto FAZ A PERGUNTA: a palma para cima em "pergunta" (8,72) e as
    //      duas palmas abertas para os lados (a pergunta no ar) em "quem acha" (11,48) ———
    _cena = '04 pergunta'; _foco = ['a1']; _alt = 0.40;
    amb('estrada');
    const al = [LR.a1[0], 1.3, LR.a1[1]];
    cc(t, 8.40, 12.50, al, -8, -4, 3.0, 2.85, 8, 8, 38);
    const kp = ease(t, 8.5, 8.85) * (1 - ease(t, 9.9, 10.25)), kq = ease(t, 11.15, 11.48) * (1 - ease(t, 12.05, 12.45));
    const arms = t < 10.6 ? reta(SOLTO_O, PALMA_MD, kp) : reta(SOLTO_O, PERG2, kq);
    elenco(LR, { a1: { e: fA(8.45, 12.3), look: 0.35, ...arms } }, { e: 'alegre', look: -0.4 });
    _falam.push('a1');
  } else if (t < 15.95) {
    // ——— 05 · "porque o valor dela 'passa de rubi', não é pouca coisa.": a CASA; a caixinha de RUBIS aberta no banquinho, em primeiro plano, e a mulher atrás dela,
    //      dobrando um pano, sorrindo; em "rubi" (14,12) as pedras brilham ———
    _cena = '05 rubi'; _foco = ['mulher']; _alt = 0.25; _fora = false;
    amb('casaDia'); casa0(); fusoNoCopo(); flor(0, 0);   // [r2 · 2º] o copinho com o fuso e o vaso no banquinho no banquinho desde o 1º plano da casa (regra 181)
    RUBIS.visible = true; RUBIS.position.copy(RUBIS_P); RUBIS.rotation.y = Math.atan2(cam.position.x - RUBIS_P.x, cam.position.z - RUBIS_P.z);
    const al = [MK[0], 0.85, MK[1] + 0.1];
    cc(t, 12.50, 15.95, al, 6, 2, 3.0, 2.85, 27, 27, 40);
    RUBIS.rotation.y = Math.atan2(cam.position.x - RUBIS_P.x, cam.position.z - RUBIS_P.z); RUBIS.updateMatrixWorld(true);
    sala({ mulher: [...MK, 0] }, { mulher: { e: 'alegre', look: 0.1, ...dobra(t), pano: true } });
    const kb = pulso(t, 14.05, 0.8); if (kb > 0) { const G = RUBIS.localToWorld(V3(0.0, 0.16, 0.03)); glowT('q', G.x, G.y, G.z, 0.26 * kb, 0.75 * kb); }
    _obj170 = ['rubis', RUBIS];
  } else if (t < 18.85) {
    // ——— 06 · "o marido olha pra vida com ela e fica tranquilo,": o MARIDO, à direita, OLHA para a mulher (vira a cabeça em "olha", 16,64) e sorri, tranquilo ———
    _cena = '06 olha'; _foco = ['marido', 'mulher']; _alt = 0.25; _fora = false;
    amb('casaDia'); casa0(); fusoNoCopo(); flor(0, 0);
    const al = [(MK[0] + MR[0]) / 2, 1.0, -0.95];
    ccFit(t, 15.95, 18.85, al, -4, -2, 27, 40, [MK, MR]);
    const ko = ease(t, 16.5, 16.9);
    _olhar = { k: 'marido', a: 16.5, b: 16.95, lado: -1 };
    sala({ mulher: [...MK, 0], marido: [...MR, 0] }, { mulher: { e: 'alegre', look: 0.3, ...dobra(t), pano: true }, marido: { e: t < 18.0 ? 'serenoN' : 'alegre', look: lerp(0.1, -0.6, ko), cabeca: -6 * ko } });
  } else if (t < 20.10) {
    // ——— 07 · "'confio em você',": o marido de perto fala, com a palma para cima na direção da mulher (fora do quadro, à esquerda) em "você" (19,52) ———
    _cena = '07 confio'; _foco = ['marido']; _alt = 0.40; _fora = false;
    amb('casaDia'); casa0(); fusoNoCopo(); flor(0, 0);
    const al = [MR[0], 1.2, MR[1]];
    cc(t, 18.85, 20.10, al, 10, 12, 2.9, 2.8, 27, 27, 38);
    const kv = ease(t, 19.2, 19.5) * (1 - ease(t, 19.72, 20.05));
    sala({ marido: [...MR, 0] }, { marido: { e: fA(18.9, 20.0), look: -0.6, cabeca: -6, ...reta(SOLTO_O, PALMA_ME, kv) } });
    _falam.push('marido');
  } else if (t < 22.08) {
    // ——— 08 · "e é isso: não falta ganho,": a mulher MOSTRA a panela cheia nas duas mãos, diante da mesa farta (pães, frutas, jarros):
    //      a fartura da casa ———
    _cena = '08 ganho'; _foco = ['mulher']; _alt = 0.40; _fora = false;
    amb('casaDia'); casa0(); fusoNoCopo(); flor(0, 0);
    const al = [MK[0], 1.0, MK[1]];
    cc(t, 20.10, 22.08, al, -6, -8, 3.0, 2.9, 27, 27, 38);   // [r2 · 2º] (era yaw 14 → 12: vista da direita, a lã da roca encostava na cabeça dela)
    poe('mulher', ...MK);
    const N = noPeito('mulher', PANELA, PANELA_PEGA, PANELA_BASE, L, 660), a = ptAdereco(PANELA, ...PANELA_PEGA[0]), b = ptAdereco(PANELA, ...PANELA_PEGA[1]);   // a panela CHEIA nas mãos, diante da mesa farta
    sala({ mulher: [...MK, 0] }, { mulher: { e: 'alegre', look: 0.2, ...N.arms, segura: true } });
    segura('panela', 'mulher', -1, a, COR_PANELA); segura('panela', 'mulher', 1, b, COR_PANELA);
    _obj = ['panela', altDesenho(PANELA, PANELA_TOPO, PANELA_BASE)]; _objMin = 0.10;
    pousaEm(PRATOS, PRATOS_BASE, PRATOS_MESA0, L); _apoio.push(['pratos', PRATOS, PRATOS_BASE, MESA_Y]);
  } else if (t < 24.80) {
    // ——— 09 · "porque ela só faz bem pra ele, todo dia.": a mulher pega um pãozinho da mesa e o DÁ ao marido: o pão chega à mão dele em "bem" (23,08) ———
    _cena = '09 bem'; _foco = ['mulher', 'marido']; _alt = 0.25; _fora = false;
    amb('casaDia'); casa0(); fusoNoCopo(); flor(0, 0);
    const al = [(MK[0] + MR2[0]) / 2, 1.0, -0.95];
    ccFit(t, 22.08, 24.80, al, 4, 2, 27, 40, [MK, MR2]);
    pousaEm(PANELA, PANELA_BASE, PANELA_MESA, L); _apoio.push(['panela', PANELA, PANELA_BASE, BANQ_Y]);
    poe('mulher', ...MK); poe('marido', ...MR2); _pose.mulher = {}; _pose.marido = {};
    const P0 = V3(MK[0] + 0.45, MESA_T.h + 0.085, -1.55);   // o pãozinho no FUNDO da ponta esquerda da mesa (longe do ponto da entrega: regra do DAR)
    const Pm = frente(poseCartao('mulher', 480, 560), 0.12), Pe = frente(poseCartao('marido', 120, 560), 0.12), Meio = Pm.clone().lerp(Pe, 0.5);   // [r2 · 2º] (era v 600: a mão ia ao comprimento do braço, cotovelo para fora na altura do quadril)
    const kg = ease(t, 22.12, 22.5), kd = ease(t, 22.55, 23.08), kb = ease(t, 23.12, 23.6), naMar = t >= 23.08;
    const Pb = frente(poseCartao('marido', 150, 610), 0.13);
    const Pp = t < 22.55 ? P0 : !naMar ? P0.clone().lerp(Meio, kd).add(V3(0, 0.06 * Math.sin(Math.PI * kd), 0)) : Meio.clone().lerp(Pb, kb);
    poeAdereco(PAOZ, Pp, L);
    const pega = Pp.clone().add(V3(0, -0.03, 0)), uvM = W0 => uvVis('mulher', W0), uvH = W0 => uvVis('marido', W0);
    const RM = ramoDe({ ...SOLTO_O, ...maoNoB('mulher', 1, Meio.clone().add(V3(0, -0.03, 0))) }, 1), mD = W0 => ({ ...SOLTO_O, ...ikBaixo(1, ...uvM(W0)) });
    const armM = t < 22.55 ? reta(SOLTO_O, mD(pega), kg) : !naMar ? mD(pega) : reta(mD(Meio.clone().add(V3(0, -0.03, 0))), SOLTO_O, ease(t, 23.1, 23.3));
    const recebe = { ...SOLTO_O, ...maoNoB('marido', -1, Meio.clone().add(V3(0, -0.03, 0))), concha: 'e' }, RH = ramoDe(recebe, -1);
    const armH = !naMar ? reta(SOLTO_O, recebe, ease(t, 22.35, 22.7)) : { ...SOLTO_O, ...ikRamo(-1, ...uvH(pega), RH), ...(kb > 0.5 ? { bracoFrente: 'e' } : {}) };
    sala({ mulher: [...MK, 0], marido: [...MR2, 0] }, { mulher: { e: 'alegre', look: 0.5, cabeca: 3, ...armM, segura: t >= 22.5 && !naMar }, marido: { e: 'alegre', look: -0.5, cabeca: -3, ...armH, segura: naMar } });
    if (t >= 22.5 && !naMar) segura('pão', 'mulher', 1, pega, '#d89a4a'); if (naMar) segura('pão', 'marido', -1, pega, '#d89a4a');
    if (t >= 22.55 && t < 23.3) _dar = { nome: 'pão', obj: PAOZ.m, destino: Meio, palavra: 23.08, desde: 22.55, dono: naMar ? 'marido' : 'mulher', recebe: 'marido', alt: () => altObj([PAOZ.m]) };
  } else if (t < 26.98) {
    // ——— 10 · "ela vai lá, pega lã e linho": a mulher VAI do banquinho até a mesa (24,85–25,55); o fardo de lã e linho está na mesa, à DIREITA dela;
    //      em "pega" (25,84) a mão DIREITA pega o fardo pela borda, tira-o da mesa e o leva AO LADO do corpo, baixo (cada mão do seu lado, nada erguido: r2) ———
    _cena = '10 pega'; _foco = ['mulher']; _alt = 0.25; _fora = false;
    amb('casaDia'); casa0(); fusoNoCopo(); flor(0, 0);   // [r2] o fio só aparece quando ela fia (12, 13, 20, 21)
    const al = [(MK[0] + LAL_MESA.x) / 2, 0.95, -1.05];
    ccFit(t, 24.80, 26.98, al, 8, 8, 18, 40, [MK, MW10, [LAL_MESA.x, LAL_MESA.z]], 0.86, 1.08, 1.08);   // [r2 · 2º] câmera mais baixa (18°) e mais aberta que o 09 (o corte 09→10 deixa de ser jump cut; a mesa fica ATRÁS dela)
    const c10 = tt => { const q = clamp((tt - 24.85) / 0.7); return [lerp(MK[0], MW10[0], q), lerp(MK[1], MW10[1], q), 0]; };   // [r2 · 2º] velocidade constante (passo nunca < 0,5 m/s)
    const kw = clamp((t - 24.85) / 0.7), anda = kw > 0 && kw < 1, [xm, zm] = c10(t);
    poe('mulher', xm, zm); _pose.mulher = {};
    pousaEm(LALINHO, LAL_BASE, LAL_MESA, L); const g0 = ptAdereco(LALINHO, ...LAL_PEGA[0]), up0 = g0.clone().add(V3(0, 0.08, 0));
    const Hc = frente(poseCartao('mulher', 488, 640), 0.12);   // a mão levando o fardo: do lado direito, baixa (o fardo pendurado ao lado da coxa)
    const kl = ease(t, 25.55, 25.84), ku = clamp((t - 25.88) / 0.55);
    const G = ku <= 0 ? g0 : ku < 0.35 ? g0.clone().lerp(up0, sm(ku / 0.35)) : up0.clone().lerp(Hc, sm((ku - 0.35) / 0.65));   // sobe da mesa e vem para o lado dela
    if (ku > 0) ancora(LALINHO, LAL_PEGA[0][0], LAL_PEGA[0][1], G, L);
    const HG = { ...SOLTO_O, ...maoNoB('mulher', 1, g0) };
    const arms = kl < 1 ? reta(SOLTO_O, HG, kl) : { ...SOLTO_O, ...maoNoB('mulher', 1, G) };
    sala({ mulher: [xm, zm, 0] }, { mulher: { e: 'alegre', look: 0.3, ...(anda ? passo(t, 6.0) : {}), ...arms } }, (k, tt) => k === 'mulher' ? c10(tt) : null);
    if (kl >= 1) segura('lã e linho', 'mulher', 1, G, COR_LAL); else _apoio170.push(['lã e linho', LALINHO, LAL_BASE, MESA_T.h]);
  } else if (t < 30.35) {
    // ——— 11 · "e trabalha com vontade; e na prática é mão na roda mesmo,": de perto, ela POUSA o fardo na mesa com a mão (27,0–27,45) e TRABALHA a lã
    //      (desfia): a mão direita pinça a borda do fardo e PUXA dele uma MECHA comprida, com fios, em três puxões, até o lado direito dela; no fim deixa a
    //      mecha pendurada na beira da mesa e solta a mão ———
    _cena = '11 trabalha'; _foco = ['mulher']; _alt = 0.40; _fora = false;
    amb('casaDia'); casa0(); fusoNoCopo(); flor(0, 0);
    const al = [(MW10[0] + LAL_MESA.x) / 2 - 0.05, 1.0, -1.1];
    ccFit(t, 26.98, 30.35, al, 10, 6, 22, 38, [MW10, [LAL_MESA.x, LAL_MESA.z]], 0.86, 0.92, 0.88);   // [r2 · 2º] ela INTEIRA no quadro, com o fardo ao lado
    poe('mulher', ...MW10); _pose.mulher = {};
    pousaEm(LALINHO, LAL_BASE, LAL_MESA, L); const g0 = ptAdereco(LALINHO, ...LAL_PEGA[0]), up0 = g0.clone().add(V3(0, 0.08, 0));
    const Hc = frente(poseCartao('mulher', 488, 640), 0.12);   // (a mão como no fim do 10)
    const kp = ease(t, 26.98, 27.45);
    if (kp < 1) { const G = kp < 0.6 ? Hc.clone().lerp(up0, sm(kp / 0.6)) : up0.clone().lerp(g0, sm((kp - 0.6) / 0.4)); ancora(LALINHO, LAL_PEGA[0][0], LAL_PEGA[0][1], G, L); }
    const A = ptAdereco(LALINHO, ...LAL_FIO), Gp = A.clone().add(V3(0, -0.02, 0.04)), Pf = frente(poseCartao('mulher', 460, 650), 0.12);
    // a mão: pousa o fardo (até 27,45) → pinça a borda dele (27,45–27,75) → PUXA a mecha em 3 puxões (27,75–29,76: 0,45 s puxando e 0,22 s parada; a mão nunca
    //   solta a ponta, a mecha cresce de 0 a 40%, 70% e 100% do caminho, da borda do fardo até o lado direito dela) → SOLTA a ponta (29,8), que cai e fica pendurada do
    //   fardo na beira da mesa (até 30,1), e a mão volta ao lado do corpo (29,82–30,15)
    const FR = [0, 0.4, 0.7, 1.0], Pk = q => Gp.clone().lerp(Pf, q);
    let W0 = null;
    if (t < 27.45) W0 = kp < 0.6 ? Hc.clone().lerp(up0, sm(kp / 0.6)) : up0.clone().lerp(g0, sm((kp - 0.6) / 0.4));
    else if (t < 27.75) W0 = g0.clone().lerp(Gp, ease(t, 27.45, 27.75));
    else if (t < 29.8) { const i = Math.min(2, Math.floor((t - 27.75) / 0.67)), u = t - 27.75 - 0.67 * i; W0 = Pk(lerp(FR[i], FR[i + 1], ease(u, 0, 0.45))); }
    const B = t >= 29.8 ? Pf.clone().lerp(MECHA_R, ease(t, 29.8, 30.1)) : t >= 27.75 ? W0.clone() : null;   // [r2 · 2º] a ponta solta cai até ficar pendurada do fardo
    if (B) mecha(A, B, L);
    const HW = W0 ? { ...SOLTO_O, ...maoNoB('mulher', 1, W0) } : null;
    const arms = t < 29.8 ? HW : reta({ ...SOLTO_O, ...maoNoB('mulher', 1, Pf) }, SOLTO_O, ease(t, 29.82, 30.15));
    sala({ mulher: [...MW10, 0] }, { mulher: { e: 'alegre', look: 0.35, cabeca: 3, ...arms } });
    if (t < 27.45) segura('lã e linho', 'mulher', 1, W0, COR_LAL); else _apoio170.push(['lã e linho', LALINHO, LAL_BASE, MESA_T.h]);
    if (t >= 27.75 && t < 29.8 && W0) segura('mecha de lã', 'mulher', 1, W0, COR_LAL);
  } else if (t < 31.90) {
    // ——— 12 · "'segura a roca',": a mulher, de volta ao banquinho, SEGURA a roca com a mão esquerda em "segura" (30,76) ———
    _cena = '12 roca'; _foco = ['mulher']; _alt = 0.40; _fora = false;
    amb('casaDia'); fardoDepois(); flor(0, 0);
    const al = [MK[0], 1.05, MK[1]];
    cc(t, 30.35, 31.90, al, -14, -12, 4.0, 3.95, 27, 27, 38);   // [r2] (era 3,5 m: o 13 ficou mais aberto e o corte 12→13 virava jump cut)
    const arms = fiando(ease(t, 30.42, 30.76), 0, 0, 0);
    sala({ mulher: [...MK, 0] }, { mulher: { e: 'alegre', look: -0.3, ...arms } });
  } else if (t < 34.58) {
    // ——— 13 · "'pega o fuso', sem drama.": a mão direita PEGA o fuso no copinho em "pega" (31,95) e ela fia: o fuso gira preso ao fio da lã da roca; "sem drama",
    //      ela sorri; no fim devolve o fuso ao copinho e solta as mãos ———
    _cena = '13 fuso'; _foco = ['mulher']; _alt = 0.40; _fora = false;
    amb('casaDia'); fardoDepois(); flor(0, 0);
    const al = [MK[0], 1.0, MK[1]];
    cc(t, 31.90, 34.58, al, -4, -6, 3.1, 3.05, 27, 27, 38);   // [r2] (era yaw 10 → 8)
    const kD = ease(t, 31.92, 32.2) * (1 - ease(t, 34.05, 34.42)), up = ease(t, 32.22, 32.6) * (1 - ease(t, 33.65, 34.0)), kE = 1 - ease(t, 34.05, 34.42);
    const arms = fiando(kE, kD, up, t > 32.6 && t < 33.65 ? (t - 32.6) * 9 : 0);
    sala({ mulher: [...MK, 0] }, { mulher: { e: 'alegre', look: 0.15, ...arms } });
  } else if (t < 37.70) {
    // ——— 14 · "e o mais forte é que ela não fecha a mão pra ninguém:": na sala, o AFLITO (idoso, triste) parado à DIREITA dela; a mulher, com um pãozinho na
    //      mão direita, ABRE a palma para cima na direção dele em "não fecha" (36,0–36,4) (r2 · 2º: o aflito passou para a direita — ela fica à esquerda da tela
    //      no 14, 15, 16 e 17, sem salto no corte 15→16; e longe do vaso da flor) ———
    _cena = '14 naoFecha'; _foco = ['mulher', 'pobre']; _alt = 0.25; _fora = false;
    amb('casaDia'); casa0(); fusoNoCopo(); flor(0, 0); fardoDepois();
    const al = [(M14[0] + POBRE_P[0]) / 2, 1.0, -0.55];
    ccFit(t, 34.58, 37.70, al, 0, 0, 27, 40, [M14, POBRE_P], 0.86, 1.12, 1.1);
    poe('mulher', ...M14); _pose.mulher = {};
    const ka = ease(t, 35.95, 36.4), Pp0 = poseCartao('mulher', ...bracoPos(_angPad(SOLTO_O), 1).mao).add(V3(0, 0.03, 0)), Pp1 = frente(poseCartao('mulher', 480, 575), 0.08), Pp = Pp0.clone().lerp(Pp1, ka);
    poeAdereco(PAOZ, Pp, L); const pega = Pp.clone().add(V3(0, -0.03, 0));
    sala({ mulher: [...M14, 0], pobre: [...POBRE_P, 0] }, { mulher: { e: 'alegre', look: lerp(0, 0.5, ease(t, 35.0, 35.4)), cabeca: 3 * ease(t, 35.0, 35.4), ...SOLTO_O, ...peitoE(ease(t, 34.9, 35.3)), ...maoNoB('mulher', 1, pega), ...(ka > 0.5 ? { concha: 'd' } : {}), segura: true },
      pobre: { e: 'sad', look: -0.45, cabeca: -3, ergue: 0.2 * ease(t, 36.2, 36.7) } });
    segura('pão', 'mulher', 1, pega, '#d89a4a');
  } else if (t < 39.30) {
    // ——— 15 · "'abre a mão ao aflito'": o pão vai da palma dela à mão em concha do aflito (chega em "aflito", 38,6); ele sorri ———
    _cena = '15 aflito'; _foco = ['mulher', 'pobre']; _alt = 0.30; _fora = false;
    amb('casaDia'); casa0(); fusoNoCopo(); flor(0, 0); fardoDepois();
    const al = [(M14[0] + POBRE_P[0]) / 2, 1.05, -0.55];
    ccFit(t, 37.70, 39.30, al, 12, 12, 27, 40, [M14, POBRE_P], 0.86, 0.86, 0.84);
    poe('mulher', ...M14); poe('pobre', ...POBRE_P); _pose.mulher = {}; _pose.pobre = {};
    const Pp1 = frente(poseCartao('mulher', 480, 575), 0.08), Meio = frente(poseCartao('pobre', 100, 500), 0.1);   // a palma dela (como no fim do 14) → a concha DELE, à altura do peito [r2 · 2º]
    const kd = ease(t, 38.0, 38.6), naP = t >= 38.6;
    const Pp = !naP ? Pp1.clone().lerp(Meio, kd) : Meio.clone();
    poeAdereco(PAOZ, Pp, L); const pega = Pp.clone().add(V3(0, -0.03, 0));
    const RM = ramoDe({ ...SOLTO_O, ...maoNoB('mulher', 1, Pp1.clone().add(V3(0, -0.03, 0))) }, 1), mM = W0 => ({ ...SOLTO_O, ...ikRamo(1, ...uvVis('mulher', W0), RM), concha: 'd' });   // [r2 · 2º] o ramo da pose do COMEÇO (fixo)
    const recebe = { ...SOLTO_O, ...maoNoB('pobre', -1, Meio.clone().add(V3(0, -0.03, 0))), concha: 'e' };
    const armM = !naP ? mM(pega) : reta(mM(Meio.clone().add(V3(0, -0.03, 0))), SOLTO_O, ease(t, 38.62, 38.82));
    const P0p = poseCartao('pobre', ...bracoPos(SOLTO_O, -1).mao), PwP = frente(poseCartao('pobre', 95, 615), 0.05), kP = ease(t, 37.95, 38.35), armP = kP <= 0 ? { ...SOLTO_O } : { ...SOLTO_O, ...maoNoB('pobre', -1, kP < 0.5 ? P0p.clone().lerp(PwP, 2 * kP) : PwP.clone().lerp(Meio.clone().add(V3(0, -0.03, 0)), 2 * kP - 1)), concha: 'e' };   // [r2 · 3º] a mão vai até a concha passando por FORA, em (95, 615) (IK do cotovelo baixo a cada quadro): com os ângulos interpolados o cotovelo entrava 37 px no tronco
    sala({ mulher: [...M14, 0], pobre: [...POBRE_P, 0] }, { mulher: { e: 'alegre', look: 0.5, cabeca: 3, ...armM, ...peitoE(1), segura: !naP }, pobre: { e: t < 38.75 ? 'sad' : 'alegre', look: -0.45, cabeca: -3, ergue: 0.2, ...armP, segura: naP } });
    segura('pão', naP ? 'pobre' : 'mulher', naP ? -1 : 1, pega, '#d89a4a');
    if (t >= 37.9 && t < 38.85) _dar = { nome: 'pão', obj: PAOZ.m, destino: Meio, palavra: 38.6, desde: 37.95, dono: naP ? 'pobre' : 'mulher', recebe: 'pobre', alt: () => altObj([PAOZ.m]) };
  } else if (t < 41.48) {
    // ——— 16 · "e 'estende as mãos ao necessitado',": a mulher, com o cesto de pães pela ALÇA, o ESTENDE à viúva (o braço
    //      estendido); a mão da viúva pega a alça em "necessitado" (40,6) e ela o leva para o lado dela ———
    _cena = '16 estende'; _foco = ['mulher', 'viuva']; _alt = 0.30; _fora = false;
    amb('casaDia'); casa0(); fusoNoCopo(); flor(0, 0); fardoDepois();
    const al = [(MW[0] + V16[0]) / 2, 1.0, -0.9];
    ccFit(t, 39.30, 41.48, al, 6, 6, 27, 40, [MW, V16], 0.86, 1.12, 1.12);
    poe('mulher', ...MW); poe('viuva', ...V16); _pose.mulher = {}; _pose.viuva = {};
    const Rr = camR(), A0 = frente(poseCartao('mulher', 425, 682), 0.1), A1 = frente(poseCartao('mulher', 537, 545), 0.1), Av = frente(poseCartao('viuva', 170, 690), 0.1);
    const ke = ease(t, 39.7, 40.6), kv = ease(t, 40.75, 41.25), naV = t >= 40.6;
    const Al = !naV ? A0.clone().lerp(A1, ke) : A1.clone().lerp(Av, kv);   // a ALÇA do cesto: na mão dela, estendida até a viúva, e depois ao lado da viúva
    ancora(CESTO_H, CESTO_ALCA[0], CESTO_ALCA[1], Al, L, 'c');
    const gM = Al.clone().addScaledVector(Rr, -0.045), gV = Al.clone().addScaledVector(Rr, 0.045);   // as duas mãos lado a lado na alça
    const RM = ramoDe({ ...SOLTO_O, ...maoNoB('mulher', 1, A1) }, 1), mM = W0 => ({ ...SOLTO_O, ...ikRamo(1, ...uvVis('mulher', W0), RM) });
    const armM = !naV ? mM(Al) : reta(mM(A1.clone().addScaledVector(Rr, -0.045)), SOLTO_O, ease(t, 40.62, 40.85));
    const RV = ramoDe({ ...SOLTO_O, ...maoNoB('viuva', -1, A1.clone().addScaledVector(Rr, 0.045)) }, -1), mV = W0 => ({ ...SOLTO_O, ...ikRamo(-1, ...uvVis('viuva', W0), RV) });
    const kr = ease(t, 40.05, 40.5), armV = !naV ? { ...reta(SOLTO_O, mV(gV), kr), ...(t >= 40.05 ? { concha: 'e' } : {}) } : mV(gV);
    sala({ mulher: [...MW, 0], viuva: [...V16, 0] }, { mulher: { e: 'alegre', look: 0.5, cabeca: 3, ...(!naV ? mM(gM) : armM), ...peitoE(1 - ease(t, 40.95, 41.35)), segura: !naV }, viuva: { e: 'alegre', look: -0.5, cabeca: -3, ...armV, segura: naV || kr >= 1 } });
    if (!naV) segura('cesto (alça)', 'mulher', 1, gM, '#b07838');
    if (naV || kr >= 1) segura('cesto (alça)', 'viuva', -1, gV, '#b07838');
    if (t >= 39.6 && t < 40.85) _dar = { nome: 'cesto', obj: CESTO_H.m, destino: A1.clone().add(CESTO_H.m.position).sub(Al), palavra: 40.6, desde: 39.7, dono: naV ? 'viuva' : 'mulher', recebe: 'viuva', alt: () => altObj([CESTO_H.m]) };
  } else if (t < 44.30) {
    // ——— 17 · "como quem fala 'vem cá, deixa eu ajudar'.": a mulher CHAMA a viúva para perto (a palma para cima balançando para si em "vem cá", 42,48) e leva a
    //      mão ao peito em "eu" (43,32): deixa EU ajudar ———
    _cena = '17 vemCa'; _foco = ['mulher', 'viuva']; _alt = 0.30; _fora = false;
    amb('casaDia'); casa0(); fusoNoCopo(); flor(0, 0); fardoDepois();
    const al = [(MW[0] + V16[0]) / 2, 1.05, -0.9];
    ccFit(t, 41.48, 44.30, al, 8, 6, 27, 40, [MW, V16], 0.86, 0.9, 0.88);
    poe('viuva', ...V16); _pose.viuva = {}; const Rr = camR(), Av = frente(poseCartao('viuva', 170, 690), 0.1), gV = Av.clone().addScaledVector(Rr, 0.045);
    ancora(CESTO_H, CESTO_ALCA[0], CESTO_ALCA[1], Av, L, 'c'); const N = { arms: { ...SOLTO_O, ...maoNoB('viuva', -1, gV) } };
    const kc = ease(t, 42.2, 42.45) * (1 - ease(t, 42.98, 43.22)), kp = ease(t, 43.1, 43.42) * (1 - ease(t, 43.95, 44.25));
    const CHAMA_D = { ...SOLTO_O, ...ikBaixo(1, 512 - 34 * Math.max(0, Math.sin((t - 42.45) * 9)) * (t > 42.45 && t < 42.98 ? 1 : 0), 550), concha: 'd' };   // [r2] (era 452 → 404: o cotovelo entrava no tronco)
    const armM = kp > 0 ? peitoA(kp) : reta(SOLTO_O, CHAMA_D, kc);
    if (t >= 43.42 && t < 43.95) _maoPeito = { k: 'mulher', desde: 43.42 };
    sala({ mulher: [...MW, 0], viuva: [...V16, 0] }, { mulher: { e: fA(41.6, 44.2), look: 0.5, ...armM }, viuva: { e: 'alegre', look: -0.5, ...N.arms, segura: true } });
    segura('cesto (alça)', 'viuva', -1, gV, '#b07838');
    _falam.push('mulher');
  } else if (t < 46.62) {
    // ——— 18 · "aí alguém solta: 'muitas fazem bem,": na roda da rua, a vizinha FALA (em "solta", 44,88) e mostra, com a palma para cima, as outras mulheres que
    //      trabalham ali (uma dobra um pano, a outra segura um chumaço de lã) em "muitas" (45,55) ———
    _cena = '18 muitas'; _foco = ['a1', 'v1', 'v2']; _alt = 0.25;
    amb('estrada');
    const al = [GX, 0.95, 0.15];
    ccFit(t, 44.30, 46.62, al, 6, 8, 14, 40, Object.values(L18), 0.86, 0.92, 0.92);
    _grupo = { nome: 'muitas', ks: ['a1', 'v1', 'v2'], n: 3, cabecas: true };
    const kp = ease(t, 45.3, 45.6) * (1 - ease(t, 46.1, 46.5));
    elenco({ a1: L18.a1, v1: L18.v1, v2: L18.v2 }, { a1: { e: t < 44.88 ? 'alegre' : fA(44.88, 46.5), look: 0.45, ...reta(SOLTO_O, PALMA_MD, kp) }, v1: { e: 'alegre', look: 0.1, ...dobra(t), pano: true }, v2: { e: 'alegre', look: -0.2, ...LA_M, la: 'seca' } });
    _falam.push('a1');
  } else if (t < 48.80) {
    // ——— 19 · "mas você passa geral',": a vizinha estende a palma para cima para a MULHER em "você" (46,96); ela sorri, sem jeito, e leva a mão ao peito ———
    _cena = '19 voce'; _foco = ['a1', 'mulher']; _alt = 0.30;
    amb('estrada');
    const M19 = L19.mulher, al = [(L19.a1[0] + M19[0]) / 2, 1.05, 0.1];
    ccFit(t, 46.62, 48.80, al, -6, -4, 10, 38, Object.values(L19), 0.86, 1.0, 0.96);
    const kv = ease(t, 46.66, 46.96) * (1 - ease(t, 48.2, 48.6)), kp = ease(t, 47.2, 47.52) * (1 - ease(t, 48.25, 48.7));
    if (t >= 47.52 && t < 48.25) _maoPeito = { k: 'mulher', desde: 47.52 };
    elenco({ a1: L19.a1, mulher: M19 }, { a1: { e: fA(46.66, 48.3), look: 0.5, cabeca: 4, ...reta(SOLTO_O, PALMA_MD, kv) }, mulher: { e: 'ternura', look: -0.45, cabeca: -6, ...peitoA(kp) } });
    _falam.push('a1');
  } else if (t < 51.95) {
    // ——— 20 · "porque não é charme nem aparência que segura essa história.": de volta à roca; ela balança a cabeça de leve em "não" (49,07), SEGURA a roca e
    //      pega o fuso: fia ("segura", 50,88) ———
    _cena = '20 segura'; _foco = ['mulher']; _alt = 0.40; _fora = false;
    amb('casaDia'); fardoDepois(); flor(0, 0);
    const al = [MK[0], 1.05, MK[1]];
    cc(t, 48.80, 51.95, al, -16, -12, 3.55, 3.45, 27, 27, 38);   // [r2 · 2º] (era 3,0 m: o corte 20→21 virava jump cut)
    const ng = 6 * Math.sin((t - 49.0) * 8) * pulso(t, 49.0, 0.8);
    const arms = fiando(ease(t, 49.0, 49.4), ease(t, 49.45, 49.75), ease(t, 49.8, 50.2), t > 50.2 ? (t - 50.2) * 9 : 0);
    sala({ mulher: [...MK, 0] }, { mulher: { e: 'alegre', look: 0.1, nega: ng, ...arms } });
  } else if (t < 54.55) {
    // ——— 21 · "'graça engana, formosura passa',": em primeiro plano, a FLOR do vaso no banquinho murcha (52,5–53,9) e as pétalas caem em "passa" (53,84); atrás,
    //      a mulher segue fiando; no fim ela devolve o fuso e solta as mãos ———
    _cena = '21 passa'; _foco = ['mulher']; _alt = 0.25; _fora = false;
    amb('casaDia'); fardoDepois();
    const al = [MK[0] + C21.dx, C21.y, MK[1] + C21.dz];
    cc(t, 51.95, 54.55, al, C21.y0, C21.y1, C21.D0, C21.D1, C21.g, C21.g, C21.fov);   // [r2 · 2º] (era yaw −28: com a roca mais perto, de tão de lado a mão não alcançava a pega)   // [r2] (era x −0,21 e 3,0 m: com o copinho mais à direita a mão do fuso ia a < 5% da borda)
    const k = ease(t, 52.4, 53.7), q = ease(t, 53.55, 54.35);
    flor(k, q);
    const kD = 1 - ease(t, 54.0, 54.4), up = 1 - ease(t, 53.6, 53.95), kE = 1 - ease(t, 54.0, 54.4);
    const arms = fiando(kE, kD, up, t < 53.6 ? (t - 50.2) * 9 : 0);
    sala({ mulher: [...MK, 0] }, { mulher: { e: 'alegre', look: 0.1, ...arms } });
    _transf = { nome: 'flor', objs: [FLOR], P0: _florP0(), P: petalasC(), naPalavra: t >= 53.84 && t < 54.3, fim: t > 54.35 };
  } else if (t < 56.05) {
    // ——— 22 · "mas quem teme ao Senhor": a mulher, de perto, junta as mãos e ORA, os olhos fechados (reverente, "teme" 55,12); a LUZ cresce ATRÁS dela (contraluz,
    //      nunca disco nem sobre a cabeça); no fim ela abre os olhos e sorri ———
    _cena = '22 teme'; _foco = ['mulher']; _alt = 0.40; _fora = false;
    amb('casaDia'); fardoDepois();   // [r2] sem o fio: nada cruza o corpo dela na oração   // [r2 · 3º] e sem vaso, roca, fuso e copinho: só apareciam fatiados nos cantos de baixo (regra 68; revisão r2)
    const al = [MK[0], 1.3, MK[1]];
    cc(t, 54.55, 56.05, al, 6, 4, 2.5, 2.45, 15, 15, 38);   // [r2] a câmera de r1 (o contraluz aprovado); a haste murcha cai para FORA e o fio sai do quadro
    const ko = ease(t, 54.6, 54.98) * (1 - ease(t, 55.62, 56.0));
    _ora = t >= 54.98 && t < 55.62;
    sala({ mulher: [...MK, 0] }, { mulher: { e: t >= 55.0 && t < 55.68 ? 'reverente' : 'alegre', look: 0, ...oraK(ko) } });
    contraluz170('mulher', ease(t, 54.9, 55.5) * (1 - 0.5 * ease(t, 55.7, 56.0)));
  } else if (t < 57.95) {
    // ——— 23 · "é louvada — e no fim,": na ESTRADA, de perto, o MARIDO estende a palma para cima, aberta para ela, em "louvada" (56,16): o louvor (Pv 31,28);
    //      ela, com o cesto de pães pela alça, sorri para ele (r2: fora da sala, sem roca, fio e vaso no quadro) ———
    _cena = '23 louvada'; _foco = ['mulher', 'marido']; _alt = 0.30;
    amb('estrada');
    const al = [GX, 1.0, L23.mulher[1]];
    ccFit(t, 56.05, 57.95, al, 0, 0, 10, 38, Object.values(L23), 0.86, 1.0, 0.95);
    poe('mulher', ...L23.mulher); _pose.mulher = {}; const Al = frente(poseCartao('mulher', 425, 682), 0.1); ancora(CESTO_H, CESTO_ALCA[0], CESTO_ALCA[1], Al, L, 'c');
    const kl = ease(t, 56.08, 56.4);
    elenco(L23, { mulher: { e: 'alegre', look: -0.45, cabeca: -4, ...SOLTO_O, ...maoNoB('mulher', 1, Al), segura: true }, marido: { e: 'alegre', look: 0.5, cabeca: 4, ...reta(SOLTO_O, LOUVA_D, kl) } });
    segura('cesto (alça)', 'mulher', 1, Al, '#b07838');
  } else if (t < 59.95) {
    // ——— 24 · "o que ela faz fala tão alto": de perto, na estrada, ela ERGUE pela alça o cesto de pães que ela FAZ (em "faz", 58,40) até o peito e o baixa de novo
    //      ao lado do corpo: o trabalho das mãos dela ———
    _cena = '24 faz'; _foco = ['mulher']; _alt = 0.40;
    amb('estrada');
    const M = L23.mulher, al = [M[0] + C24.dx, 1.05, M[1]];
    cc(t, 57.95, 59.95, al, C24.y0, C24.y1, C24.D0, C24.D1, 12, 12, 38);
    poe('mulher', ...M); _pose.mulher = {};
    const Al2 = frente(poseCartao('mulher', 425, 682), 0.1), Al1 = frente(poseCartao('mulher', 480, 520), 0.1);
    const Alm = frente(poseCartao('mulher', 505, 610), 0.1), via = (A, B, k) => k < 0.5 ? A.clone().lerp(Alm, 2 * k) : Alm.clone().lerp(B, 2 * k - 1);   // [r2 · 3º] o caminho da mão passa por FORA, em (505, 610): em linha reta o cotovelo entrava 39 px no tronco (o "Z")
    const ku = ease(t, 58.05, 58.4), kd = ease(t, 59.1, 59.6), Al = kd <= 0 ? via(Al2, Al1, ku) : via(Al1, Al2, kd);
    ancora(CESTO_H, CESTO_ALCA[0], CESTO_ALCA[1], Al, L, 'c');
    elenco({ mulher: M, marido: L23.marido }, { mulher: { e: 'alegre', look: 0.25, ...SOLTO_O, ...maoNoB('mulher', 1, Al), segura: true }, marido: { e: 'alegre', look: 0.5, cabeca: 4 } });
    segura('cesto (alça)', 'mulher', 1, Al, '#b07838');
  } else {
    // ——— 25 · "que o público inteiro reconhece.": na estrada, a mulher NA FRENTE com o cesto pela alça; em volta e atrás dela, PERTO, a RODA de seis (o aflito,
    //      o marido, a vizinha, a viúva e as duas vizinhas), todos virados para ela; em "reconhece" (61,04) quatro estendem a palma aberta para cima para ela
    //      (acima da cintura) e as duas do fundo põem a mão no peito, sorrindo (r2: eram 4 pessoas pequenas, lá atrás, com as palmas baixas) ———
    _cena = '25 reconhece'; _foco = ['mulher']; _alt = 0.25;
    amb('estrada');
    const al = [GX, 0.9, 2.2];
    ccFit(t, 59.95, DUR, al, 0, 0, G25, 40, [ME25, ...Object.values(LV25)], 0.93, 1.02, 1.0, { yL: 0.05, yH: 1.78, hw: 0.46, mv: 0.94 });   // [r2] o envelope do cartão de verdade (u 80–520 = ±0,44 m; v 150–960 = 0,08–1,70 m) com folga
    poe('mulher', ...ME25); _pose.mulher = {}; const Al = frente(poseCartao('mulher', 425, 682), 0.1); ancora(CESTO_H, CESTO_ALCA[0], CESTO_ALCA[1], Al, L, 'c');   // o cesto pela alça, ao lado dela (como no fim do 24)
    _grupo = { nome: 'público inteiro', ks: Object.keys(LV25), n: Object.keys(LV25).length, cabecas: true };   // TODOS da roda inteiros no quadro
    const kl = ease(t, 60.62, 61.0);
    const olha = k => (LV25[k][0] < ME25[0] ? 0.5 : -0.5);
    const pp = {}; for (const k of Object.keys(LV25)) pp[k] = { e: 'alegre', look: olha(k), cabeca: 5 * Math.sign(olha(k)), ...(EXT25.includes(k) ? reta(SOLTO_O, LV25[k][0] < ME25[0] ? LOUVA_D : LOUVA_E, kl) : peitoA(kl)) };   // a palma para cima estendida para ela, acima da cintura (EXT25); os outros: a mão no peito
    elenco({ mulher: ME25, ...LV25 }, { mulher: { e: 'alegre', look: 0, ...SOLTO_O, ...maoNoB('mulher', 1, Al), segura: true }, ...pp });
    segura('cesto (alça)', 'mulher', 1, Al, '#b07838');
  }
