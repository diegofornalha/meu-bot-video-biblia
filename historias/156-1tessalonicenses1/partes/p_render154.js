  // ——— [154] ajudantes do quadro (os de 147/143/138/133, aprovados: nenhum recurso novo de desenho, regra 191) ———
  fachada143();
  _ceuOuro = false; _aParte = null; _anciao = null; _ombros143 = []; _filipos = false; _carta143 = null; _joelho147 = null; _lava147 = null; _ins147 = null; _rolo154 = null; _grade154 = false; GRADE.position.set(GRADE_X, GRADE_Y, -2.44); GRADE.scale.set(1, 1, 1); GRADE.updateMatrixWorld(true); GRADE.visible = true; ROLO154.m.visible = false; INS147.m.visible = false; POCA_H.scale.set(1.15, 0.75, 1); PEDRA14.visible = false; PEDRA14.scale.set(1, 1, 1); POOLS.p.forEach(m => { m.userData.raz0 = null; });
  const semChao = () => { for (const m of POOLS.p) if (m.visible && m.userData.luzDe && m.userData.raz0 == null) m.userData.raz0 = m.scale.y / m.scale.x; if (!globalThis.GLOW_NO_CHAO) glowSemChao(); };   // [147] J2 mede a proporção da peça ANTES do corte no chão (o corte só tira a parte abaixo do piso)   // (o caso 'glowChao' desliga isto e PRECISA acusar L5)
  const penaMao = kr => { const Hm = maoW('paulo', 1), P = noRaio(Hm, cam.position.distanceTo(Hm) - 0.06); PENA.visible = true; PENA.position.copy(P); PENA.rotation.set(0, lerp(yawDe(PENA), 0, kr), lerp(-0.45, -0.3, kr)); PENA.translateY(-0.06); PENA.updateMatrixWorld(true); segura('pena', 'paulo', 1, Hm, '#f2eee6'); _escreve = true; };
  const TINT_PEGA = V3(TINT.x, ESCR_H + 0.012 + 0.06, TINT.z);
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');
  const fT = (a, b) => fala(t, a, b, 'falaTriste', 'sad');   // [de 132] a fala PREOCUPADA de olhos ABERTOS
  const fP = (a, b) => fala(t, a, b, 'falaPerplexo', 'perplexo');   // [de 133] a pergunta PERPLEXA (sobrancelhas erguidas e simétricas)
  const alP = [PQ[0] + 0.25, 1.2, PQ[1]];
  const pulsoAc = (tt, ts, a = 5, d = 0.4) => ts.reduce((s, t0) => s + (tt > t0 && tt < t0 + d ? a * Math.sin(Math.PI * (tt - t0) / d) : 0), 0);
  const pulsoNg = (tt, a0, a1, amp = 6) => tt > a0 && tt < a1 ? amp * Math.sin((tt - a0) * 2 * Math.PI / 0.5) * Math.sin(Math.PI * (tt - a0) / (a1 - a0)) : 0;   // o balançar do "não" (o de 128/133), sobe e some
  // a MÃO NO OMBRO de 143 (aprovada, com o du de 143)
  const maoOmbro = (quem, outro, sd, k, lean, pat = 0, du = 22) => { const OD = OMBRO_DES[sd > 0 ? 0 : 1], P = poseCartao(outro, OD[0] + sd * du, OD[1] - 4).add(V3(0, TESTE === 'ombro10' ? -0.26 * (ESC[outro] || 1) : 0, 0)), [u, v] = noDesenho(quem, P, 0, lean), alvo = { ...SOLTO_O, ...ikBaixo(sd, u, v + pat) };
    const s0 = bracoPos(SOLTO_O, sd).mao, mid = [300 + sd * 150, 535], k1 = sm(clamp(k / 0.45)), k2 = sm(clamp((k - 0.45) / 0.55));
    const uu = k < 0.45 ? lerp(s0[0], mid[0], k1) : lerp(mid[0], u, k2), vv = k < 0.45 ? lerp(s0[1], mid[1], k1) : lerp(mid[1], v + pat, k2);
    const D = k >= 1 ? alvo : { ...SOLTO_O, ...ikBaixo(sd, uu, vv) }; if (k >= 1) { _ombro = { quem, sd, P, outro }; _consolo = { quem, outro }; _ombros143.push({ quem, sd, outro }); } return sd > 0 ? { armR: D.armR, bendR: D.bendR } : { armL: D.armL, bendL: D.bendL }; };
  // a luz que ENTRA PELA BORDA (a de 143, revisão 1: nunca auréola, nunca disco) e a casa escurecendo junto
  const luzP = (kl, kd, lado = LUZ_LADO) => { hemi.intensity *= 1 - CASA_ESCURO * kd; key.intensity *= 1 - CASA_ESCURO * kd; if (kl > 0.01) { luzLado('paulo', kl, lado); semChao(); } if (kl >= 0.999) _luzMente = { ks: ['paulo'] }; };
  // [147] a MESMA luz da borda para JESUS (Deus só como luz que entra de fora do quadro: nunca disco, sol ou auréola — L3 confere)
  const luzJ = kl => { if (kl > 0.01) { luzLado('jesus', kl, LUZ_LADO, LUZ_ATR_J); semChao(); } if (kl >= 0.999) _luzMente = { ks: ['jesus'] }; };
  const pena5 = () => _borda5.push(['a pena', [PENA]], ['o pergaminho', [PERG]]);
  // FILIPOS (a): Lídia e as duas crianças (a escala 0,72 das crianças: a régua E1)
  const trio = (p = {}, base = {}) => { amb('roma'); ESC.crianca = 0.72; ESC.crianca2 = 0.72;
    P_('lidia', ...FIL_L.lidia, { e: 'serenoN', look: 0.35, ...base, ...(p.lidia || {}) });
    P_('crianca', ...FIL_L.crianca, { e: 'serenoN', look: -0.35, ...base, ...(p.crianca || {}) });
    P_('crianca2', ...FIL_L.crianca2, { e: 'serenoN', look: 0.35, ...base, ...(p.crianca2 || {}) });
    _grupo = { nome: 'a comunidade (Lídia e as crianças)', ks: [...LID_KS], n: 3, cabecas: true }; };
  // FILIPOS (b): a comunidade em ARCO (as posições de 143: regras 105/113/156)
  const roda = (p = {}, base = {}) => { amb('roma'); ESC.crianca = 0.72; ESC.crianca2 = 0.72;
    for (const k of FIL_KS) P_(k, ...FIL[k], { e: 'serenoN', look: OLHA_LEITOR[k], ...base, ...juntaDe(k), ...(p[k] || {}) });
    _grupo = { nome: 'a comunidade', ks: [...FIL_KS], n: FIL_KS.length, cabecas: true }; _filipos = true; };
  const alL = (y = 0.8) => [LID_C[0], y, LID_C[1]];
  // o caminho de Jesus: o céu limpo de 138 (a nuvem lilás junto da luz lia franja neutra no ceu.mjs)
  const caminho = (a, b, k) => { amb(a, b, k); NUVENS.forEach(g => g.visible = false); };
  // a ENTREGA (a de 133: entrega133 + poeTig / poeObj) num par qualquer
  const tigela = (A, sa, Bk, sb, PA, PB, t0, tP, eA, eB) => { poe(A, ...PA); poe(Bk, ...PB);
    const M = V3((PA[0] + PB[0]) / 2, (1000 - 548) * 0.002 * cards[A].m.scale.x, (PA[1] + PB[1]) / 2);
    const E = entrega133(t, A, sa, Bk, sb, M, t0, tP);
    P_(A, ...PA, { ...eA, ...SOLTO_O, ...E.a, segura: t < tP });
    P_(Bk, ...PB, { ...eB, ...SOLTO_O, ...E.b, segura: t >= tP });
    const dono = poeTig(t, A, sa, Bk, sb, tP);
    if (t >= t0 && t < tP + 0.3) _dar = { nome: 'tigela', obj: TIG, destino: naFrente(M, [A, Bk]).add(V3(0, 0.02, 0)), palavra: tP, desde: t0 + 0.05, dono, recebe: Bk, alt: altTig };
    _borda5.push(['a tigela', [TIG]]);
    _grupo = { nome: 'cuidado', ks: [A, Bk], n: 2, cabecas: true }; };
  const pao = (A, sa, Bk, sb, PA, PB, t0, tP, eA, eB) => { poe(A, ...PA); poe(Bk, ...PB);
    const M = V3((PA[0] + PB[0]) / 2, (1000 - 548) * 0.002 * cards[A].m.scale.x, (PA[1] + PB[1]) / 2);
    const E = entrega133(t, A, sa, Bk, sb, M, t0, tP);
    P_(A, ...PA, { ...eA, ...SOLTO_O, ...E.a, segura: t < tP });
    P_(Bk, ...PB, { ...eB, ...SOLTO_O, ...E.b, segura: t >= tP });
    const dono = poeObj(PAO12, PAO12_GRIP, 'pão', COR_PAO, t, A, sa, Bk, sb, tP, L);
    if (t >= t0 && t < tP + 0.3) { const offB = PAO12.m.position.clone().sub(ptAdereco(PAO12, ...PAO12_GRIP)); _dar = { nome: 'pão', obj: PAO12.m, destino: naFrente(M, [A, Bk]).add(offB), palavra: tP, desde: t0 + 0.05, dono, recebe: Bk, alt: altPao }; }
    _paoReg = { dono }; _borda5.push(['o pão', [PAO12.m]]);
    _grupo = { nome: 'partilha', ks: [A, Bk], n: 2, cabecas: true }; };
  // [r1] (o antigo 'joelhos' dos cartões saiu: os de joelhos da 147 são só os INSERTS de p_insert147.js)
  // ——— [154] ajudantes próprios ———
  // a MESMA luz da borda (a de 143/147: Deus só como LUZ que entra de fora do quadro, nunca disco, sol ou auréola) agora atrás de TIMÓTEO
  // [v155 · revisão 1, bloqueante 1] a luz de Deus no T23/T24 deixa de entrar pela BORDA (lia nascer do sol na crista do morro): é o FEIXE que desce do ALTO, de fora do quadro,
  //   ATRÁS do cartão de Timóteo (0,7 m) e centrado nele, até a POÇA nos pés dele (feixeLargo154 = o feixeDesce de 128 em escala: regras 28/98/103/128); sem o halo do
  //   peito do feixeSobre (lia brilho NA FRENTE); a cor é a do feixe de 128 (branco-azulado), não o amarelo do sol
  const luzT = a => { const F = F154, du = F.du, kd = F.k1 * ease(t, a, a + F.d1) + (1 - F.k1) * ease(t, a + 0.1, a + du), kp = ease(t, a + du - 0.05, a + du + 0.35); feixeLargo154("moco", F.o, kd, F.larg, F.atr); semChao(); if (_feixe) _feixe.tPoca = a + du + 0.4;
    POCA_H.position.set(JX[0], 0.045, JX[1] + 0.1); POCA_H.visible = kp > 0.01; POCA_H.material.opacity = 0.75 * kp; };
  // o ROLO das decisões (em branco) passa de mão em mão: a entrega de 133 (entrega133 + poeObj), o mesmo caminho do pão
  const rolo = (A, sa, Bk, sb, PA, PB, t0, tP, eA, eB) => { poe(A, ...PA); poe(Bk, ...PB);
    const M = V3((PA[0] + PB[0]) / 2, (1000 - 548) * 0.002 * cards[A].m.scale.x, (PA[1] + PB[1]) / 2);
    const E = entrega133(t, A, sa, Bk, sb, M, t0, tP);
    P_(A, ...PA, { ...eA, ...SOLTO_O, ...E.a, segura: t < tP });
    P_(Bk, ...PB, { ...eB, ...SOLTO_O, ...E.b, segura: t >= tP });
    const dono = poeObj(ROLO154, ROLO154_GRIP, 'rolo', COR_ROLO, t, A, sa, Bk, sb, tP, L);
    if (t >= t0 && t < tP + 0.3) { const offB = ROLO154.m.position.clone().sub(ptAdereco(ROLO154, ...ROLO154_GRIP)); _dar = { nome: 'rolo', obj: ROLO154.m, destino: naFrente(M, [A, Bk]).add(offB), palavra: tP, desde: t0 + 0.05, dono, recebe: Bk, alt: altRolo }; }
    _rolo154 = { dono }; _borda5.push(['o rolo', [ROLO154.m]]);
    _grupo = { nome: 'entrega', ks: [A, Bk], n: 2, cabecas: true }; };
  // andar de A para B entre t0 e t1 (x na tela registrado para a PARTIDA: regra 38)
  const andaX = (X, T) => lerp(X[0], X[1], clamp((t - T[0]) / (T[1] - T[0])));
  const anda = (T, f = 7) => t > T[0] && t < T[1] ? passo(t, f) : {};
  const al2 = Q => [(Q[0][0] + Q[1][0]) / 2, 1.05, Q[0][1]];
  const al3 = Q => [Q[1][0], 1.0, Q[1][1]];
  if (t < 1.80) {
    // ——— T01 · "timóteo tá ali de boa em listra,": LISTRA (a rua de 143), TIMÓTEO sozinho, tranquilo; sorri em "boa" (0,91) ———
    _cena = 'T01 de boa'; _foco = ['moco']; _alt = 0.40; _fora = true;
    amb('roma');
    closeA(TIM1, 0, 1.80, 8, 5, 4.7, 4.5, 1.1, 36, 0.3);
    P_('moco', ...TIM1, { e: t < 0.95 ? 'serenoN' : 'alegre', look: 0, aceno: pulsoAc(t, [1.25], 4, 0.4) });
  } else if (t < 4.00) {
    // ——— T02 · "discípulo bem falado por todo mundo,": a COMUNIDADE em arco em volta dele (o 19 de 143), todos OLHANDO para Timóteo; em "falado" (2,71) o pai (o fiel) e
    //      a mãe (Lídia) abrem a palma PARA CIMA para o lado dele e FALAM sorrindo; as crianças acenam em "todo mundo" (3,31) ———
    _cena = 'T02 falado'; _foco = [...FIL_FOCO]; _alt = 0.25; _fora = true;
    const al = AL19;
    camMove(t, 1.80, 4.00, CAM19[0](al), CAM19[1](al), al, al, 40);
    const kp = ease(t, 2.5, 2.95) * (1 - ease(t, 3.5, 3.95)), fl = fA(2.71, 3.4);
    const FE = { ...SOLTO_O, ...ikBaixo(1, 480, 560) }, LE = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };
    roda({ fiel: { e: t < 2.71 ? 'alegre' : fl, ...vai(FE, kp), concha: kp > 0.9 ? 'd' : null }, lidia: { e: t < 2.71 ? 'alegre' : fl, ...vai(LE, kp), concha: kp > 0.9 ? 'e' : null },
      crianca: { aceno: pulsoAc(t, [3.35], 5, 0.4) }, crianca2: { aceno: pulsoAc(t, [3.35], 5, 0.4) }, moco: { look: 0, ...SOLTO_O } }, { e: 'alegre' });
    if (t >= 2.71 && t < 3.4) _falam.push('fiel', 'lidia');
  } else if (t < 5.85) {
    // ——— T03 · "com a mãe judia crente e o pai grego,": a FAMÍLIA de frente: o PAI (o fiel) à esquerda, TIMÓTEO no meio e a MÃE Eunice (Lídia) à direita (v155 · r1: a MESMA ordem do T02); em "mãe"
    //      (4,14) ela põe a mão no OMBRO dele (a maoOmbro de 143); em "pai" (5,20) o pai acena sorrindo ———
    _cena = 'T03 mae pai'; _foco = ['lidia', 'moco', 'fiel']; _alt = 0.25; _fora = true;
    amb('roma');
    { const Y = 16, Dd = 6.9, al = [(FAM3.lidia[0] + FAM3.fiel[0]) / 2, 1.6, 0.5]; const E = 22; camMove(t, 4.00, 5.85, cAng(al, Y, Dd, E), cAng(al, Y + 2, Dd - 0.15, E), al, al, 40); }   // [v155 · r1] o alvo a 1,6 m (era 1,0): com a MESMA ordem do T02 a família desce no quadro (o muro e a cidade por cima): sem o JUMP CUT do pai nos cortes T02→T03 e T03→T04 (regra 78)
    const ko = ease(t, 4.12, 4.6) * (1 - ease(t, 5.3, 5.75));
    P_('fiel', FAM3.fiel[0], FAM3.fiel[1], { e: 'alegre', look: 0.35, aceno: pulsoAc(t, [5.25], 6, 0.4) });   // [v155] espelhado: o pai à ESQUERDA olha para a direita (Timóteo)
    P_('moco', ...FAM3.moco, { e: 'alegre', look: 0.2 });
    P_('lidia', ...FAM3.lidia, { e: 'alegre', look: -0.35, ...maoOmbro('lidia', 'moco', -1, ko, 0, TOQUE_PAT, TOQUE_DU) });   // a mão do lado de Timóteo (sd −1: o toque espelhado)
    _grupo = { nome: 'a família', ks: ['lidia', 'moco', 'fiel'], n: 3, cabecas: true };
  } else if (t < 7.70) {
    // ——— T04 · "vida tranquila e certinha.": a comunidade em arco de novo (o 08 de 147, a câmera ao contrário), todos serenos e sorrindo; acenam juntos em "certinha" (6,88) ———
    _cena = 'T04 tranquila'; _foco = [...FIL_FOCO]; _alt = 0.25; _fora = true;
    const al = AL19;
    camMove(t, 5.85, 7.70, CAM19[1](al), CAM19[0](al), al, al, 40);
    roda({ lidia: { ...SOLTO_O }, moco: { ...SOLTO_O } }, { e: 'alegre', aceno: pulsoAc(t, [6.95], 4, 0.4) });
  } else if (t < 9.40) {
    // ——— T05 · "aí paulo chega em derbe e listra,": a ESTRADA da tarde (a de 128), câmera FIXA; PAULO CHEGA andando da esquerda para a direita (≥ 1/3 da largura) e PARA em "listra" ———
    _cena = 'T05 chega'; _foco = ['paulo']; _alt = 0.25; _fora = true;
    amb('tarde');
    camAt(pos(EST_AL, 19, 5.6, 1.0), EST_AL, 40);
    const x = andaX(CHEGA_X, CHEGA_T);
    P_('paulo', x, ZE, { e: 'serenoN', look: 0.3, ...anda(CHEGA_T, 7.5) });
    _partida = { paulo: proj(x, 1.0, ZE)[0] };
  } else if (t < 11.50) {
    // ——— T06 · "ouve os irmãos elogiando e já solta:": LISTRA; PAULO (à esquerda) OUVE: vira o rosto para os irmãos e acena; o FIEL e a VIZINHA FALAM sorrindo com a palma
    //      PARA CIMA para o lado dele (elogiando Timóteo) ———
    _cena = 'T06 ouve'; _foco = ['paulo', 'fiel', 'vizinha']; _alt = 0.25; _fora = true;
    amb('roma');
    { const al = al3([IRM3.paulo, IRM3.fiel]); camMove(t, 9.40, 11.50, pos(al, -6, 6.6, 0.45), pos(al, -4, 6.45, 0.45), al, al, 40); }
    const kp = ease(t, 9.6, 10.05) * (1 - ease(t, 10.9, 11.35)), fl = fA(9.82, 10.8);
    const LE = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };
    P_('paulo', ...IRM3.paulo, { e: 'serenoN', look: 0.4, aceno: pulsoAc(t, [9.55, 11.05], 5, 0.4) });
    P_('fiel', ...IRM3.fiel, { e: t < 9.82 ? 'alegre' : fl, look: -0.35, ...vai(LE, kp), concha: kp > 0.9 ? 'e' : null });
    P_('vizinha', ...IRM3.vizinha, { e: t < 9.82 ? 'alegre' : fl, look: -0.35 });
    if (t >= 9.82 && t < 10.8) _falam.push('fiel', 'vizinha');
    _grupo = { nome: 'os irmãos', ks: ['fiel', 'vizinha'], n: 2, cabecas: true };
  } else if (t < 13.30) {
    // ——— T07 · "'quero você comigo na viagem',": PAULO (à esquerda) FALA para TIMÓTEO com a palma PARA CIMA estendida para ele ("você": regra 58); Timóteo olha para ele ———
    _cena = 'T07 quero voce'; _foco = ['paulo', 'moco']; _alt = 0.40; _fora = true;
    amb('roma');
    { const al = al2([PAR154.paulo, PAR154.moco]); camMove(t, 11.50, 13.30, pos(al, 7, 5.4, 0.4), pos(al, 5, 5.25, 0.4), al, al, 36); }
    const kv = ease(t, 11.52, 11.85) * (1 - ease(t, 12.95, 13.28));
    P_('paulo', ...PAR154.paulo, { e: fN(11.62, 13.09), look: 0.4, ...vai(ACOLHE_D, kv), ...(kv > 0.9 ? { concha: 'd' } : {}) });
    if (t >= 11.62 && t < 13.09) _falam.push('paulo');
    P_('moco', ...PAR154.moco, { e: 'serenoN', look: -0.4 });
  } else if (t < 16.00) {
    // ——— T08 · "e timóteo fica tipo: 'pera… eu?'": TIMÓTEO de perto, SURPRESO (as sobrancelhas erguidas, sem deboche); em "eu" (15,47) PERGUNTA com a palma aberta para cima (a pergunta do fiel no 08 de 147) ———
    _cena = 'T08 eu'; _foco = ['moco']; _alt = 0.40; _fora = true;
    amb('roma');
    closeA(TIM1, 13.30, 16.00, -8, -5, 4.5, 4.35, 1.1, 36, 0.3);
    const kc = ease(t, 15.0, 15.45);
    P_('moco', ...TIM1, { e: t < 14.1 ? 'serenoN' : t < 14.66 ? 'perplexo' : fP(14.66, 15.65), look: 0, ergue: 0.08 * ease(t, 14.1, 14.4), ...vai(FALA_E, kc), concha: kc > 0.97 ? 'e' : null });
    if (t >= 14.66 && t < 15.65) _falam.push('moco');
  } else if (t < 18.08) {
    // ——— T09 · "do nada, paulo decide circuncidar ele": PAULO DECIDE: acena firme (sem raiva) em "decide" (16,88) e estende a palma PARA CIMA para Timóteo em "circuncidar" (17,25: "é você, vem");
    //      Timóteo (a palma ainda aberta do plano anterior) baixa a mão e aceita, sereno. (O rito em si NÃO é mostrado: público infantil — só a decisão e o acordo dos dois.) ———
    _cena = 'T09 decide'; _foco = ['paulo', 'moco']; _alt = 0.40; _fora = true;
    amb('roma');
    { const al = al2([PAR154.paulo, PAR154.moco]); camMove(t, 16.00, 18.08, pos(al, -2, 5.6, 0.4), pos(al, 0, 5.45, 0.4), al, al, 36); }
    const ko = ease(t, 17.2, 17.7), kc = 1 - ease(t, 16.05, 16.5);
    P_('paulo', ...PAR154.paulo, { e: 'serenoN', look: 0.4, aceno: pulsoAc(t, [16.95], 6, 0.4), ...vai(ACOLHE_D, ko), concha: ko > 0.97 ? 'd' : null });
    P_('moco', ...PAR154.moco, { e: t < 16.3 ? 'perplexo' : 'serenoN', look: -0.4, ...vai(FALA_E, kc), concha: kc > 0.97 ? 'e' : null, aceno: pulsoAc(t, [17.75], 4, 0.35) });
  } else if (t < 19.45) {
    // ——— T10 · "por causa dos judeus dali,": os JUDEUS de Listra (o ancião e a mulher de véu, sem nenhum adereço étnico ou religioso) OLHAM para os dois e ACENAM que sim
    //      em "judeus" (18,79) ———
    _cena = 'T10 judeus'; _foco = ['povo1', 'povo2']; _alt = 0.40; _fora = true;
    amb('roma');
    { const al = al2([JUD2.povo1, JUD2.povo2]); camMove(t, 18.08, 19.45, pos(al, 3, 5.4, 0.4), pos(al, 1, 5.25, 0.4), al, al, 36); }
    P_('povo1', ...JUD2.povo1, { e: 'serenoN', look: 0.25, aceno: pulsoAc(t, [18.85], 5, 0.4) });
    P_('povo2', ...JUD2.povo2, { e: 'serenoN', look: 0.25, aceno: pulsoAc(t, [18.95], 5, 0.4) });
    _grupo = { nome: 'os judeus dali', ks: ['povo1', 'povo2'], n: 2, cabecas: true };
  } else if (t < 22.10) {
    // ——— T11 · "porque geral sabe que o pai dele é grego, e é tipo…": os dois judeus conversam ("geral sabe", 19,86) e OLHAM para o PAI grego (o fiel, à direita) em "pai"
    //      (20,70); ele sorri e acena em "grego" (21,28) ———
    _cena = 'T11 geral sabe'; _foco = ['povo1', 'povo2', 'fiel']; _alt = 0.25; _fora = true;
    amb('roma');
    { const al = al3([JUD3.povo1, JUD3.povo2]); camMove(t, 19.45, 22.10, pos(al, -4, 6.6, 0.45), pos(al, -2, 6.45, 0.45), al, al, 40); }
    const kl = ease(t, 20.5, 20.9), fl = fN(19.86, 20.52);
    P_('povo1', ...JUD3.povo1, { e: t < 19.86 ? 'serenoN' : fl, look: lerp(0.3, 0.45, kl) });
    P_('povo2', ...JUD3.povo2, { e: 'serenoN', look: lerp(-0.35, 0.4, kl), aceno: pulsoAc(t, [20.2], 4, 0.4) });
    P_('fiel', ...JUD3.fiel, { e: t < 21.2 ? 'serenoN' : 'alegre', look: -0.35, aceno: pulsoAc(t, [21.35], 5, 0.4) });
    if (t >= 19.86 && t < 20.52) _falam.push('povo1');
    _grupo = { nome: 'geral', ks: ['povo1', 'povo2'], n: 2, cabecas: true };
  } else if (t < 24.95) {
    // ——— T12 · "ok, vamos evitar treta antes de começar.": PAULO e TIMÓTEO de frente; Paulo fala calmo e sorri ("ok", 22,19), Timóteo CONCORDA acenando em "evitar" (22,87)
    //      e os dois acenam juntos em "começar" (24,26): tudo em paz ———
    _cena = 'T12 evitar treta'; _foco = ['paulo', 'moco']; _alt = 0.40; _fora = true;
    amb('roma');
    { const al = al2([PAR154.paulo, PAR154.moco]); camMove(t, 22.10, 24.95, cAng(al, 1, 5.3, 6), cAng(al, -1, 5.15, 6), al, al, 36); }
    P_('paulo', ...PAR154.paulo, { e: fA(22.19, 24.81), look: 0.35, aceno: pulsoAc(t, [24.35], 5, 0.4) });
    if (t >= 22.19 && t < 24.81) _falam.push('paulo');
    P_('moco', ...PAR154.moco, { e: t < 22.8 ? 'serenoN' : 'alegre', look: -0.35, aceno: pulsoAc(t, [22.95, 24.35], 5, 0.4) });
  } else if (t < 26.63) {
    // ——— T13 · "eles saem de cidade em cidade": a ESTRADA da tarde, câmera FIXA; PAULO e TIMÓTEO SAEM andando juntos para a direita (≥ 1/3 da largura) ———
    _cena = 'T13 saem'; _foco = ['paulo', 'moco']; _alt = 0.25; _fora = true;
    amb('tarde');
    { const al = [EST_AL[0] - 0.2, 1.0, ZE]; camAt(pos(al, 8, 6.8, 0.9), al, 40); }
    const xp = andaX(SAEM_X.paulo, SAEM_T), xm = andaX(SAEM_X.moco, SAEM_T);
    P_('paulo', xp, ZE, { e: 'alegre', look: 0.3, ...anda(SAEM_T, 7) });
    P_('moco', xm, ZE, { e: 'alegre', look: 0.3, ...anda(SAEM_T, 7) });
    _partida = { paulo: proj(xp, 1.0, ZE)[0], moco: proj(xm, 1.0, ZE)[0] };
    _grupo = { nome: 'eles', ks: ['paulo', 'moco'], n: 2, cabecas: true };
  } else if (t < 29.52) {
    // ——— T14 · "entregando as decisões de jerusalém pra serem seguidas,": noutra cidade, TIMÓTEO ENTREGA o ROLO (as decisões, em BRANCO) à irmã de lá (a mulher de véu): troca
    //      de dono em "decisões" (27,31–27,77); ela acena que sim em "seguidas" (28,90) ———
    _cena = 'T14 entregando'; _foco = ['moco', 'povo2']; _alt = 0.40; _fora = true;
    amb('roma');
    { const al = al2([ROL2.moco, ROL2.povo2]); camMove(t, 26.63, 29.52, pos(al, 4, 5.3, 0.4), pos(al, 2, 5.15, 0.4), al, al, 36); }
    rolo('moco', 1, 'povo2', -1, ROL2.moco, ROL2.povo2, ROL_T0, ROL_TP, { e: 'alegre', look: 0.35 }, { e: t < 27.9 ? 'serenoN' : 'alegre', look: -0.35, aceno: pulsoAc(t, [29.0], 5, 0.4) });
  } else if (t < 31.39) {
    // ——— T15 · "e o resultado é que as igrejas vão": a COMUNIDADE inteira do ALTO (o 19 de 143), todos sorrindo; acenam juntos em "igrejas" (30,69) ———
    _cena = 'T15 igrejas'; _foco = [...FIL_FOCO]; _alt = 0.25; _fora = true;
    const al = AL19;
    camMove(t, 29.52, 31.39, CAM19[0](al), CAM19[1](al), al, al, 40);
    roda({ moco: conchaDe(SOLTO_O, ease(t, 29.6, 30.1), { ...SOLTO_O, ...juntaDe('moco') }) }, { e: 'alegre', aceno: pulsoAc(t, [30.75], 5, 0.4) });
  } else if (t < 34.05) {
    // ——— T16 · "ficando mais firmes e crescendo todo dia.": a comunidade de PERTO (o 20 de 143); em "firmes" (32,19) o FIEL põe a mão no OMBRO do moço (firmes, juntos)
    //      e todos acenam juntos em "crescendo" (32,79) ———
    _cena = 'T16 firmes'; _foco = [...FOCO20]; _alt = 0.25; _fora = true;
    const al = AL20;
    camMove(t, 31.39, 34.05, CAM20[0](al), CAM20[1](al), al, al, 40);
    const ko = ease(t, 31.75, 32.25), ac = pulsoAc(t, [32.95], 5, 0.4);
    for (const k of FIL_KS) poe(k, ...FIL[k]);
    roda({ fiel: { ...maoOmbro('fiel', 'moco', 1, ko, 0, TOQUE_PAT, TOQUE_DU) } }, { e: 'alegre', aceno: ac });
    _grupo = { nome: 'a igreja', ks: [...G20], n: G20.length, cabecas: true };
  } else if (t < 37.85) {
    // ——— T17 · "aí corta pra depois: paulo tá preso e escreve pra timóteo": a CELA à noite (a sala de Paulo com a janela ALTA de GRADES); PAULO ESCREVE na folha EM BRANCO ———
    _cena = 'T17 preso escreve'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); _grade154 = true;
    { const a17 = [PQ[0] + 0.05, 1.35, PQ[1]]; const Y = 8, Dd = 5.5, E = 12; camMove(t, 34.05, 37.85, cAng(a17, Y, Dd, E), cAng(a17, Y + 3, Dd - 0.3, E - 3), a17, a17, 40); }   // [154] de 8° pela direita: a janela de grades INTEIRA no quadro (G1)
    P_('paulo', ...PQ, { e: 'serenoN', look: 0.45, queixo: 0.3, ...escrevePose(t, 8) });
    penaNaMao(); pena5();
  } else if (t < 39.32) {
    // ——— T18 · "como 'meu filho amado',": PAULO de perto, ainda ESCREVENDO, olha a folha com TERNURA (o rosto para baixo, regra 39) e sorri em "amado" (38,91);
    //      no fim a mão de escrever volta para o lado ———
    _cena = 'T18 filho amado'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); _grade154 = true;
    { const a6 = [PQ[0] + 0.28, 1.25, PQ[1]]; camMove(t, 37.85, 39.32, pos(a6, 14, 4.9, -0.05), pos(a6, 11, 4.7, -0.05), a6, a6, 36); }
    // [v155 · revisão 1] a PENA volta ao TINTEIRO DENTRO do plano (ela sumia atrás do rolo em 38,97 e reaparecia no tinteiro no T19): a mão LEVA a pena até o tinteiro
    //   (38,50–38,82), a pena fica em pé nele (penaPousada) e só então o braço volta para o lado (38,90–39,28)
    const kt = ease(t, 38.50, 38.82), kb = ease(t, 38.90, 39.28), E = escrevePose(t, 8);
    const [ut, vt] = noDesenho('paulo', TINT_PEGA, 0, 0), TINTA = { ...SOLTO_O, ...ikBaixo(1, ut, vt) };
    P_('paulo', ...PQ, { e: t < 38.45 ? 'serenoN' : 'ternura', look: 0.45, queixo: 0.3, ...(kb > 0 ? reta(TINTA, SOLTO_O, kb) : kt > 0 ? reta(E, TINTA, kt) : E) });
    if (t < 38.85) penaNaMao(); else penaPousada();
    pena5();
  } else if (t < 41.24) {
    // ——— T19 · "'eu oro por você dia e noite,": PAULO ORA: as mãos postas (as de 108), o rosto erguido; a LUZ suave entra pela borda (a de 143) em "oro" (39,68) ———
    _cena = 'T19 oro'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada(); _grade154 = true;
    camMove(t, 39.32, 41.24, pos(alP, 13, 6.0, 0.35), pos(alP, 12, 5.6, 0.32), alP, alP, 38);   // [v155 · regra 68] parte de 13° (era 16°): o vão escuro da porta, à esquerda, ficava cortado na borda no começo do plano
    const ko = ease(t, 39.35, 39.8), kd = ease(t, 39.5, 40.4), kl = ease(t, 39.6, 40.6);
    P_('paulo', ...PQ, { e: t < 39.6 ? 'ternura' : 'serenoN', look: 0, ergue: 0.2 * ease(t, 39.45, 39.85), ...conchaDe(SOLTO_O, ko, ORA_B), ...(ko > 0.5 ? { ora: true } : {}) });
    luzP(kl, kd, 1); pena5();   // [v155 · revisão 1] a luz entra pela borda DIREITA (do lado da escrivaninha): pela esquerda ela passava sobre a janela de grades e lia sol entrando pela janela (regra 87)
  } else if (t < 43.62) {
    // ——— T20 · "lembro das suas lágrimas, tô com saudade',": TIMÓTEO sozinho no caminho ao entardecer, TRISTE (de olhos abertos); as LÁGRIMAS saem do canto do olho em
    //      "lágrimas" (42,06) (a função aprovada de 085); em "saudade" ele baixa o rosto ———
    _cena = 'T20 lagrimas'; _foco = ['moco']; _alt = 0.40; _fora = true;
    caminho('crepus');
    closeA(JX, 41.24, 43.62, 10, 7, 4.4, 4.25, 1.15, 34, 0.3);
    P_('moco', ...JX, { e: t < 43.3 ? 'sad' : 'serenoN', look: 0, queixo: 0.15 + 0.1 * ease(t, 42.7, 43.1) });
    lagrimas(t, 'moco', [41.95, 42.25]);
  } else if (t < 47.05) {
    // ——— T21 · "e puxa a fé sincera que veio da vó lóide e da mãe eunice.": LISTRA, a AVÓ Lóide (a vizinha), a MÃE Eunice (Lídia) e TIMÓTEO: a fé passa de mão em ombro —
    //      a avó põe a mão no ombro da mãe em "vó" (45,42) e a mãe no ombro dele em "mãe" (46,20) ———
    _cena = 'T21 vo mae'; _foco = ['vizinha', 'lidia', 'moco']; _alt = 0.25; _fora = true;
    amb('roma');
    { const Y = -16, Dd = 6.9, al = [(AVO3.vizinha[0] + AVO3.moco[0]) / 2 - 0.04, 1.0, 0.5]; const E = 22; camMove(t, 43.62, 47.05, cAng(al, Y, Dd, E), cAng(al, Y + 2, Dd - 0.15, E), al, al, 40); }
    const k1 = ease(t, 45.0, 45.45), k2 = ease(t, 45.75, 46.2);
    P_('moco', ...AVO3.moco, { e: t < 46.3 ? 'serenoN' : 'alegre', look: -0.35 });   // na ordem de quem é tocado primeiro (a maoOmbro lê o cartão do outro JÁ posto)
    P_('lidia', ...AVO3.lidia, { e: 'alegre', look: 0.35, ...maoOmbro('lidia', 'moco', 1, k2, 0, TOQUE_PAT, TOQUE_DU) });
    P_('vizinha', ...AVO3.vizinha, { e: 'alegre', look: 0.35, ...maoOmbro('vizinha', 'lidia', 1, k1, 0, TOQUE_PAT, TOQUE_DU) });
    _grupo = { nome: 'a família', ks: ['vizinha', 'lidia', 'moco'], n: 3, cabecas: true };
  } else if (t < 49.80) {
    // ——— T22 · "ele encosta firme: 'reaviva esse dom aí…": PAULO de frente, SÉRIO (sem raiva): acena firme em "firme" (47,86) e abre a palma PARA CIMA em "reaviva" (48,53) ———
    _cena = 'T22 reaviva'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada(); _grade154 = true;
    { const a9 = [PQ[0] + 0.3, 1.2, PQ[1]]; camMove(t, 47.05, 49.80, pos(a9, -10, 5.0, 0.05), pos(a9, -7, 4.8, 0.05), a9, a9, 34); }   // [v155 · G2/regra 68] de −10° (era −5°): a janela de grades TODA fora do quadro (com −5° ela ficava cortada ao meio na borda esquerda)
    const kp = ease(t, 48.3, 48.75);
    P_('paulo', ...PQ, { e: t < 48.53 ? 'serenoN' : fN(48.53, 49.63), look: 0, ergue: 0.1, aceno: pulsoAc(t, [47.95], 6, 0.35), ...SOLTO_O, armL: vai(FALA_E, kp).armL, bendL: vai(FALA_E, kp).bendL, ...(kp > 0.85 ? { concha: 'e' } : {}) });
    if (t >= 48.53 && t < 49.63) _falam.push('paulo');
    pena5();
  } else if (t < 51.21) {
    // ——— T23 · "Deus não deu covardia,": TIMÓTEO no caminho, ENCOLHIDO de medo (o rosto baixo); em "Deus" (49,94) a LUZ DESCE do alto, atrás do cartão, até a
    //      poça nos pés dele (luzT: nunca disco, sol, auréola ou entrada pela borda) e em "não" (50,08) ele balança a cabeça: o medo vai embora ———
    _cena = 'T23 covardia'; _foco = ['moco']; _alt = 0.40; _fora = true;
    caminho('crepus', 'noiteM', 0.35);   // [v155] um pouco mais escuro (a mesma família azul do crepúsculo: regra 23): o feixe e a poça com ≥ 40 sobre o fundo (regras 42/91)
    { const al = [JX[0], 1.0, JX[1]]; camMove(t, 49.80, 51.21, cAng(al, 10, 5.0, 24), cAng(al, 7, 4.85, 24), al, al, 38); }   // [v155 · r1] [v155 · r2] _alt de volta a 0,40 (baixar o mínimo é afrouxar: regra 64): câmera a 5,0 m, Timóteo a 44–46%; o FEIXE continua (mais largo que os ombros, a poça à vista); câmera alta (sem céu) e o morro fora do quadro (H1)
    P_('moco', ...JX, { e: t < 50.55 ? 'medo' : 'serenoN', look: 0, queixo: 0.3 * (1 - ease(t, 50.5, 50.95)), nega: pulsoNg(t, 50.08, 50.55) });
    luzT(F154.a);
  } else if (t < 53.32) {
    // ——— T24 · "deu poder, amor e equilíbrio'.": TIMÓTEO na luz, de outro lado: ERGUE o rosto em "poder" (51,52), abre a palma para cima, para o lado (o acolher de 143: o dom que recebe), em "amor" (52,02) e sorri sereno
    //      em "equilíbrio" (52,52) ———
    _cena = 'T24 poder amor'; _foco = ['moco']; _alt = 0.40; _fora = true;
    caminho('crepus', 'noiteM', 0.35);   // [v155] um pouco mais escuro (a mesma família azul do crepúsculo: regra 23): o feixe e a poça com ≥ 40 sobre o fundo (regras 42/91)
    { const al = [JX[0] + 0.3, 0.8, JX[1]]; camMove(t, 51.21, 53.32, cAng(al, -18, 4.9, 22), cAng(al, -15, 4.7, 22), al, al, 38); }   // [v155 · r1] idem, do outro lado; o alvo 0,35 m ao lado: Timóteo à esquerda do quadro (a palma abre para a direita) e sem JUMP CUT do T23 centrado (regra 78)   // [v155 · r2] alvo a 0,8 m (era 1,0): Timóteo sobe no quadro e entra mais chão (o mesmo caminho) — o feixe fica no alto e a poça à vista; o brilho médio do fim do T24 cai de 154 para 149 (a variação no corte T24→T25 era 29,9, rente aos 30)
    const ku = ease(t, 51.45, 51.85), kb = ease(t, 51.7, 52.15);
    P_('moco', ...JX, { e: t < 52.5 ? 'serenoN' : 'alegre', look: 0, ergue: 0.22 * ku, ...vai(ACOLHE_D, kb), concha: kb > 0.97 ? 'd' : null });
    luzT(F154.a);
  } else if (t < 56.83) {
    // ——— T25 · "e ainda: 'não fica com vergonha do testemunho nem de mim preso;": PAULO na cela (a janela de grades atrás); balança a cabeça no "não" (53,99) e em "mim preso"
    //      (56,22) VIRA o rosto para a janela de grades ———
    _cena = 'T25 vergonha'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada(); _grade154 = true;
    { const a12 = [PQ[0] + 0.3, 1.25, PQ[1]], Y = 10, Dd = 5.6; camMove(t, 53.32, 56.83, pos(a12, Y, Dd, 0.05), pos(a12, Y + 3, Dd - 0.3, 0.05), a12, a12, 36); }   // [154] de 10° pela direita: a janela de grades INTEIRA no quadro (G1)
    const kv = ease(t, 55.85, 56.25);
    P_('paulo', ...PQ, { e: t < 53.99 ? 'serenoN' : fN(53.99, 56.79), look: -0.55 * kv, ergue: 0.1 + 0.1 * kv, nega: pulsoNg(t, 53.99, 54.6) });
    if (t >= 53.99 && t < 56.79) _falam.push('paulo');
    pena5();
  } else if (t < 58.90) {
    // ——— T26 · "vem sofrer junto pelo evangelho'.": PAULO de perto, pela direita; volta o rosto da janela e abre a palma PARA CIMA, estendida ("vem": regra 58), sereno ———
    _cena = 'T26 vem'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada(); _grade154 = true;
    { const a5 = [PQ[0] + 0.3, 1.2, PQ[1]]; camMove(t, 56.83, 58.90, pos(a5, 12, 4.35, 0.05), pos(a5, 12, 4.25, 0.05), a5, a5, 36); }   // [v155 · G2/regra 68] o yaw fica em 12° (ia a 10°: no fim a janela saía pela borda esquerda)
    const kv = ease(t, 56.85, 57.3);
    P_('paulo', ...PQ, { e: fN(56.87, 58.65), look: -0.55 * (1 - ease(t, 56.85, 57.2)), ergue: 0.2 - 0.1 * ease(t, 56.85, 57.2), ...vai(FALA_E, kv), concha: kv > 0.97 ? 'e' : null });
    if (t >= 56.87 && t < 58.65) _falam.push('paulo');
    pena5();
  } else if (t < 61.80) {
    // ——— T27 · "e mesmo falando que foi abandonado por gente da ásia,": a rua de Roma, câmera FIXA; DOIS da Ásia viram o rosto e SAEM andando para a esquerda em "abandonado"
    //      (60,20) (≥ 1/3 da largura). Nenhum "mau" marcado pela pele: os dois de pele clara ———
    _cena = 'T27 abandonado'; _foco = ['pobre', 'sozinho']; _alt = 0.25; _fora = true;
    amb('roma');
    { const al = [AX + 0.83, 1.0, 0.5]; camAt(pos(al, 0, 7.0, 0.5), al, 40); }
    const xp = andaX(ABA_X.pobre, ABA_T), xs = andaX(ABA_X.sozinho, ABA_T), kv = ease(t, 59.4, 59.8);
    P_('pobre', xp, 0.5, { e: 'serenoN', look: lerp(0, -0.5, kv), ...anda(ABA_T, 7) });
    P_('sozinho', xs, 0.5, { e: 'serenoN', look: lerp(0, -0.5, kv), ...anda(ABA_T, 7) });
    _partida = { pobre: proj(xp, 1.0, 0.5)[0], sozinho: proj(xs, 1.0, 0.5)[0] };
    _grupo = { nome: 'gente da ásia', ks: ['pobre', 'sozinho'], n: 2, cabecas: true };
  } else if (t < 64.08) {
    // ——— T28 · "ele lembra do onesíforo que procurou ele em roma": ONESÍFORO anda pela rua de Roma (câmera FIXA, ≥ 1/3 da largura) e PROCURA: vira o rosto de um lado para o outro ———
    _cena = 'T28 procurou'; _foco = ['onesi']; _alt = 0.30; _fora = true;
    amb('roma');
    { const al = [MW, 1.0, PROC_Z]; camAt(pos(al, 0, 7.0, 0.6), al, 40); }   // câmera FIXA (regra 10), o portão inteiro no quadro; [v155 · r2] o giro da cabeça maior (nega 7→16 px, olhar 0,8→1,0); a câmera a 6,2 m deixava o portão escuro tomar o quadro (BRILHO salta 132→100→134 nos dois cortes): fica 7,0 m, Onesíforo a 33% (acima dos ~30% da regra 175)
    const x = andaX(PROC_X, PROC_T), fase = Math.sin((t - 61.95) * 2 * Math.PI / 1.6);
    // PROCURA (regras 131/175): a cabeça (nega = o deslocamento lateral da cabeça, o de 128/133) e as pupilas giram JUNTAS para um lado e para o outro enquanto ele anda
    P_('onesi', x, PROC_Z, { e: 'serenoN', look: 1.0 * fase, nega: 16 * fase, ...anda(PROC_T, 7) });
    _partida = { onesi: proj(x, 1.0, PROC_Z)[0] };
  } else if (t < 64.95) {
    // ——— T29 · "até achar,": a CELA; ONESÍFORO ENTRA pela esquerda e para ao lado de Paulo; os dois se olham e SORRIEM em "achar" (64,36) ———
    _cena = 'T29 achar'; _foco = ['paulo', 'onesi']; _alt = 0.30; _fora = false;
    casa(); penaPousada(); _grade154 = true;
    { const al = [PQ2[0] - 0.63, 1.1, PQ[1]]; camAt(cAng(al, -14, 6.0, 10), al, 40); }
    const x = andaX(ACHA_X, ACHA_T), kv = ease(t, 64.12, 64.42);
    P_('onesi', x, ONE_P[1], { e: t < 64.36 ? 'serenoN' : 'alegre', look: 0.4, ...anda(ACHA_T, 7) });
    P_('paulo', ...PQ2, { e: t < 64.36 ? 'serenoN' : 'alegre', look: lerp(0.3, -0.45, kv) });
  } else if (t < 67.10) {
    // ——— T30 · "e no fim fica essa sensação de lealdade": na cela, ONESÍFORO põe a mão no OMBRO de Paulo em "lealdade" (66,55); os dois sorriem ———
    _cena = 'T30 lealdade'; _foco = ['onesi', 'paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada(); _grade154 = true;
    { const Y = -14, Dd = 5.0, al = [PQ2[0] - 0.43, 1.1, PQ[1]]; const E = 9; camMove(t, 64.95, 67.10, cAng(al, Y, Dd, E), cAng(al, Y + 2, Dd - 0.1, E), al, al, 40); }   // [v155 · G2/regra 68] E 9 (era 14: a janela de grades encostava na borda de cima)
    const ko = ease(t, 66.0, 66.5);
    P_('paulo', ...PQ2, { e: 'alegre', look: -0.45 });   // Paulo ANTES (a maoOmbro lê a pose do cartão dele)
    P_('onesi', ...ONE_P, { e: 'alegre', look: 0.4, ...maoOmbro('onesi', 'paulo', 1, ko, 0, TOQUE_PAT, TOQUE_DU) });
    _grupo = { nome: 'lealdade', ks: ['onesi', 'paulo'], n: 2, cabecas: true };
  } else {
    // ——— T31 · "que segura a gente quando todo o resto solta.": a COMUNIDADE de Listra de perto (o 24 de 147): o FIEL SEGURA o ombro de TIMÓTEO em "segura" (67,21);
    //      todos sorriem e acenam juntos no fim ———
    _cena = 'T31 segura'; _foco = [...FOCO20]; _alt = 0.25; _fora = true;
    const al = AL20;
    camMove(t, 67.10, DUR, CAM20[1](al), CAM20[0](al), al, al, 40);
    const ko = ease(t, 67.2, 67.75), ac = pulsoAc(t, [69.3], 5, 0.4);
    for (const k of FIL_KS) poe(k, ...FIL[k]);
    roda({ fiel: { ...maoOmbro('fiel', 'moco', 1, ko, 0, TOQUE_PAT, TOQUE_DU) } }, { e: 'alegre', aceno: ac });
    _grupo = { nome: 'a gente', ks: [...G20], n: G20.length, cabecas: true };
  }
