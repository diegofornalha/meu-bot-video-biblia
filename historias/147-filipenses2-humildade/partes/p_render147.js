  // ——— [147] ajudantes do quadro (os de 143/138/133, aprovados: nenhum recurso novo de desenho, regra 191) ———
  fachada143();
  _ceuOuro = false; _aParte = null; _anciao = null; _ombros143 = []; _filipos = false; _carta143 = null; _joelho147 = null; _lava147 = null; _ins147 = null; INS147.m.visible = false; POCA_H.scale.set(1.15, 0.75, 1); PEDRA14.visible = false; PEDRA14.scale.set(1, 1, 1); POOLS.p.forEach(m => { m.userData.raz0 = null; });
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
  const luzP = (kl, kd) => { hemi.intensity *= 1 - CASA_ESCURO * kd; key.intensity *= 1 - CASA_ESCURO * kd; if (kl > 0.01) { luzLado('paulo', kl, LUZ_LADO); semChao(); } if (kl >= 0.999) _luzMente = { ks: ['paulo'] }; };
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
  if (t < 1.80) {
    // ——— 01 · "paulo tá escrevendo pros filipenses,": a casa à noite; a câmera DESCE do alto pela direita; PAULO escreve na folha EM BRANCO ———
    _cena = '01 escreve'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa();
    camMove(t, 0, 1.80, cAng(alP, 12, 5.1, 21), cAng(alP, 14, 4.8, 17), alP, alP, 38);
    P_('paulo', ...PQ, { e: 'serenoN', look: 0.45, queixo: 0.3, ...escrevePose(t, 8) });
    penaNaMao(); pena5();
  } else if (t < 4.60) {
    // ——— 02 · "tipo, tentando segurar a galera unida e com o coração no lugar": FILIPOS (o plano fechado de 143-20: a criança 2, o fiel e o moço inteiros); em "segurar"
    //      (2,57) o FIEL põe a mão no OMBRO do moço e em "unida" (3,29) todos sorriem e acenam juntos ———
    _cena = '02 unida'; _foco = [...FOCO20]; _alt = 0.25; _fora = true;
    const al = AL20;
    camMove(t, 1.80, 4.60, CAM20[0](al), CAM20[1](al), al, al, 40);
    const ko = ease(t, 2.55, 3.15) * (1 - ease(t, 3.85, 4.4)), ac = pulsoAc(t, [3.45], 5, 0.4);   // a mão volta para o lado antes do corte (o 03 é o plano aberto: regra 81)
    for (const k of FIL_KS) poe(k, ...FIL[k]);
    roda({ fiel: { ...maoOmbro('fiel', 'moco', 1, ko, 0, TOQUE_PAT, TOQUE_DU) } }, { e: t < 3.25 ? 'serenoN' : 'alegre', aceno: ac });
    _grupo = { nome: 'a galera (a criança 2, o fiel e o moço)', ks: [...G20], n: G20.length, cabecas: true };
  } else if (t < 6.98) {
    // ——— 03 · "antes que o ego vire o chefe da comunidade.": a COMUNIDADE inteira em arco, de frente e do alto (o 19 de 143), quieta e junta, todos se olhando ———
    _cena = '03 comunidade'; _foco = [...FIL_FOCO]; _alt = 0.25; _fora = true;
    const al = AL19;
    camMove(t, 4.60, 6.98, CAM19[0](al), CAM19[1](al), al, al, 40);
    roda({}, { e: 'alegre' });
  } else if (t < 8.30) {
    // ——— 04 · "ele chega e manda:": Paulo de perto, pela ESQUERDA; acena FIRME (sem raiva) em "chega" (7,40) e em "manda" (7,90) ———
    _cena = '04 manda'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    { const a5 = [PQ[0] + 0.34, 1.2, PQ[1]]; camMove(t, 6.98, 8.30, pos(a5, -14, 4.9, 0.05), pos(a5, -12, 4.75, 0.05), a5, a5, 36); }
    P_('paulo', ...PQ, { e: 'serenoN', look: 0, ergue: 0.1, aceno: pulsoAc(t, [7.42, 7.92], 6, 0.32) });
    pena5();
  } else if (t < 11.48) {
    // ——— 05 · "'se tem mesmo encorajamento em cristo e comunhão do espírito,": mais ABERTO e pela direita; Paulo fala com a palma ESQUERDA para cima; a casa escurece um
    //      pouco e a LUZ SUAVE entra pela borda em "cristo" (9,88) (a de 143: nunca disco, nunca auréola) ———
    _cena = '05 encoraja'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    camMove(t, 8.30, 11.48, pos(alP, 16, 6.0, 0.35), pos(alP, 12, 5.6, 0.32), alP, alP, 38);
    const kd = ease(t, 8.5, 9.7), kl = ease(t, 9.6, 10.6), kp = ease(t, 8.5, 8.95);
    const esq = vai(FALA_E, kp);
    P_('paulo', ...PQ, { e: fN(8.42, 11.40), look: 0, ergue: 0.1 + 0.12 * ease(t, 9.85, 10.3), ...SOLTO_O, armL: esq.armL, bendL: esq.bendL, ...(kp > 0.85 ? { concha: 'e' } : {}) });
    if (t >= 8.42 && t < 11.40) _falam.push('paulo');
    luzP(kl, kd); pena5();
  } else if (t < 12.92) {
    // ——— 06 · "completa minha alegria:": de PERTO, pela ESQUERDA; a palma continua aberta e ele SORRI falando (a fala alegre: falaAlegre) ———
    _cena = '06 alegria'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    { const a6 = [PQ[0] + 0.28, 1.25, PQ[1]]; camMove(t, 11.48, 12.92, pos(a6, -14, 4.9, -0.05), pos(a6, -11, 4.7, -0.05), a6, a6, 36); }
    P_('paulo', ...PQ, { e: t < 12.1 ? fN(11.56, 12.1) : fA(12.1, 12.76), look: 0, ergue: 0.22, ...FALA_E, concha: 'e' });
    if (t >= 11.56 && t < 12.76) _falam.push('paulo');
    luzP(1, 1); pena5();
  } else if (t < 15.55) {
    // ——— 07 · "pensa igual, ama igual, fica unido'": FILIPOS, LÍDIA e as duas CRIANÇAS de frente; as três acenam JUNTAS em "pensa" (13,15) e em "ama" (14,0) — o mesmo
    //      passo —, e em "unido" (15,01) Lídia abre a palma para cima para o lado da criança (o acolher de 143) ———
    _cena = '07 igual'; _foco = [...LID_KS]; _alt = 0.25; _fora = true;
    const al = alL(0.75);
    camMove(t, 12.92, 15.55, cAng(al, -4, 6.3, 3), cAng(al, -1, 6.1, 3), al, al, 40);
    const ac = pulsoAc(t, [13.15, 14.0], 5, 0.4), ka = ease(t, 14.55, 15.0) * (1 - ease(t, 15.1, 15.5));   // a palma volta antes do corte (o 08 começa com as mãos caídas)
    trio({ lidia: { e: 'alegre', look: 0.4, aceno: ac, ...vai(ACOLHE_D, ka), ...(ka > 0.9 ? { concha: 'd' } : {}) }, crianca: { e: 'alegre', aceno: ac, ergue: 0.15 }, crianca2: { e: 'alegre', aceno: ac, ergue: 0.15 } });
  } else if (t < 18.85) {
    // ——— 08 · "e geral fica tipo: 'tá, mas como assim na prática?'": a COMUNIDADE em arco (do alto); em "geral" (15,75) todos ficam PERPLEXOS (sobrancelhas erguidas,
    //      sem deboche) e o FIEL pergunta com a palma aberta para cima ———
    _cena = '08 pratica'; _foco = [...FIL_FOCO]; _alt = 0.25; _fora = true;
    const al = AL19;
    camMove(t, 15.55, 18.85, CAM19[1](al), CAM19[0](al), al, al, 40);
    const kp = ease(t, 16.75, 17.2);
    roda({ fiel: { e: t < 16.70 ? 'perplexo' : fP(16.70, 18.36), ...vai(FALA_E, kp), concha: kp > 0.85 ? 'e' : null }, lidia: { ...SOLTO_O } }, { e: t < 15.95 ? 'alegre' : 'perplexo' });   // Lídia com as mãos caídas (as do fim do 07)
    if (t >= 16.70 && t < 18.36) _falam.push('fiel');
  } else if (t < 21.80) {
    // ——— 09 · "aí ele: 'não faz nada por ambição ou vaidade não;": Paulo de FRENTE; responde sério e BALANÇA A CABEÇA (o "não") no 1º "não" (19,45) e no último (21,42) ———
    _cena = '09 nao'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    { const a9 = [PQ[0] + 0.3, 1.2, PQ[1]]; camMove(t, 18.85, 21.80, pos(a9, -5, 5.0, 0.05), pos(a9, -2, 4.8, 0.05), a9, a9, 34); }
    P_('paulo', ...PQ, { e: fN(19.45, 21.63), look: 0, ergue: 0.1, nega: pulsoNg(t, 19.45, 20.2) + pulsoNg(t, 21.35, 21.75) });
    if (t >= 19.45 && t < 21.63) _falam.push('paulo');
    pena5();
  } else if (t < 24.28) {
    // ——— 10 · "na humildade, considera o outro acima de você": FILIPOS; o FIEL ABAIXA A CABEÇA em "humildade" (22,04) e estende a palma para CIMA para a VIZINHA idosa
    //      (a palma do "vem/você" de 138, regra 58) em "considera" (22,73): ela primeiro; ela sorri ———
    _cena = '10 humildade'; _foco = ['fiel', 'vizinha']; _alt = 0.40; _fora = true;
    amb('roma');
    const al = [(PH147.fiel[0] + PH147.vizinha[0]) / 2, 1.05, 0.5];
    camMove(t, 21.80, 24.28, pos(al, 7, 5.4, 0.4), pos(al, 5, 5.25, 0.4), al, al, 36);
    const kq = ease(t, 22.05, 22.5), kv = ease(t, 22.7, 23.2);
    P_('fiel', ...PH147.fiel, { e: 'serenoN', look: 0.4, queixo: 0.25 * kq, ...vai(ACOLHE_D, kv), ...(kv > 0.9 ? { concha: 'd' } : {}) });
    P_('vizinha', ...PH147.vizinha, { e: t < 23.3 ? 'serenoN' : 'alegre', look: -0.35 });
    _grupo = { nome: 'o outro primeiro', ks: ['fiel', 'vizinha'], n: 2, cabecas: true };
  } else if (t < 26.35) {
    // ——— 11 · "e cuida do interesse dos outros também": noutro trecho da rua, o MOÇO OFERECE à VIZINHA a tigela de ÁGUA (a de 133): troca de dono em "outros" (25,50) ———
    _cena = '11 cuida'; _foco = ['vizinha', 'moco']; _alt = 0.40; _fora = true;
    amb('roma');
    const al = [(PAR_A.vizinha[0] + PAR_A.moco[0]) / 2, 1.05, 0.5];
    camMove(t, 24.28, 26.35, pos(al, 2, 5.4, 0.35), pos(al, 0, 5.2, 0.35), al, al, 36);
    tigela('moco', -1, 'vizinha', 1, PAR_A.moco, PAR_A.vizinha, AGU_T0c, AGU_TPc, { e: 'alegre', look: -0.35 }, { e: 'alegre', look: 0.35 });
  } else if (t < 27.75) {
    // ——— 12 · "e o mais doido é que ele puxa": Paulo de perto, pela direita; ergue o rosto, ADMIRADO e alegre, e abre a palma para cima em "puxa" (27,66) ———
    _cena = '12 puxa'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    { const a12 = [PQ[0] + 0.3, 1.25, PQ[1]]; camMove(t, 26.35, 27.75, pos(a12, 14, 5.95, 0.05), pos(a12, 12, 5.6, 0.05), a12, a12, 36); }
    const kp = ease(t, 27.05, 27.5), ku = ease(t, 26.6, 27.05);
    const esq = vai(FALA_E, kp);
    P_('paulo', ...PQ, { e: t < 26.8 ? 'serenoN' : 'alegre', look: 0, ergue: 0.1 + 0.15 * ku, ...SOLTO_O, armL: esq.armL, bendL: esq.bendL, ...(kp > 0.85 ? { concha: 'e' } : {}) });
    pena5();
  } else if (t < 32.36) {
    // ——— 13 · "jesus como exemplo: 'ele sendo como Deus, não se agarra nisso; ele se esvazia,": o CAMINHO de longe e de LADO (o chão atrás: a luz nunca sobre o céu);
    //      JESUS à esquerda, na LUZ que entra pela borda em "Deus" (29,90); em "não se agarra" (30,56) a palma se ABRE (solta); em "esvazia" (31,84) a luz SE AFASTA (some
    //      pela borda) e ele CAMINHA para a direita, até o FIEL que espera no caminho ———
    _cena = '13 esvazia'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    caminho('crepus');
    { const a13 = [JX[0] - 0.05, 1.0, ZE]; camMove(t, 27.75, 32.36, pos(a13, 10, 6.1, 1.8), pos(a13, 7, 5.95, 1.8), a13, a13, 34); }
    const kl = ease(t, 29.4, 30.2) * (1 - ease(t, 31.6, 32.3)), ka = ease(t, 30.4, 30.85) * (1 - ease(t, 31.3, 31.65)), kw = clamp((t - 31.98) / 0.36), anda = t > 31.98;
    const esq = vai(FALA_E, ka), XJ = [JX[0] - 0.5 + 0.25 * kw, ZE];
    P_('jesus', ...XJ, { e: 'serenoN', look: anda ? 0.5 : 0, ergue: 0.12 * ease(t, 29.85, 30.25) * (1 - ease(t, 31.3, 31.65)), ...SOLTO_O, armL: esq.armL, bendL: esq.bendL, ...(ka > 0.85 ? { concha: 'e' } : {}), ...(anda ? passo(t, 6.5) : {}) });
    P_('fiel', JX[0] + 0.5, ZE - 0.12, { e: 'serenoN', look: -0.4, ...SOLTO_O });
    if (kl > 0.01) { luzLado('jesus', kl, LUZ_LADO, LUZ_ATR_J); semChao(); }
  } else if (t < LAVA_I.a) {
    // ——— 14a · "vira servo,": no caminho, JESUS (≥ 40%) chega ao fiel e, em "servo" (32,76), CURVA-SE (o rosto e o corpo inclinados): vai servir ———
    _cena = '14a servo'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    caminho('crepus');
    { const a14 = [JX[0], 1.1, JX[1]]; camMove(t, 32.36, LAVA_I.a, pos(a14, 20, 4.4, 0.35), pos(a14, 18, 4.25, 0.35), a14, a14, 36); }
    const kq = ease(t, 32.7, 33.05);
    P_('jesus', ...JX, { e: 'serenoN', look: -0.25, queixo: 0.35 * kq, lean: 5 * kq, ...SOLTO_O });   // (curva-se, o servo: a bacia vem do chão, no insert — regra 127)
  } else if (t < 34.20) {
    // ——— 14b · "fica humano'.": o INSERT BAIXO E DE LADO (regra 127, o de 072): os pés do fiel (sentado fora do quadro) DENTRO da bacia e JESUS de joelhos, de PERFIL,
    //      as DUAS mãos em volta do pé, o rosto voltado para os pés; a água brilha e escorre sobre os pés; ele sorri em "humano" (33,55). Nenhum cartão no quadro ———
    _cena = '14b lava-pés (insert)'; _foco = []; _alt = 0; _insert = true; _fora = true;
    caminho('crepus');
    camAt([JX[0] + 0.2, 0.42, JX[1] + 2.6], [JX[0] + 0.2, 0.36, JX[1]], 40);
    poeIns147(desenhaLava, t);
    _obj = ['a bacia com os pés', altBacia147]; _objMin = 0.10;
  } else if (t < 37.15) {
    // ——— 15 · "e não para aí: 'ele se humilha de verdade,": JESUS, agora à esquerda, REPARTE o pão com o POBRE (a partilha de 133); em "humilha" (35,81) ele INCLINA o rosto
    //      para o pobre e o pão troca de dono em "verdade" (36,55); o pobre sorri ———
    _cena = '15 humilha'; _foco = ['jesus', 'pobre']; _alt = 0.40; _fora = true;
    caminho('crepus');
    const al = [(JP.jesus[0] + JP.pobre[0]) / 2, 1.05, ZE];
    camMove(t, 34.20, 37.15, pos(al, 8, 5.3, 0.4), pos(al, 6, 5.15, 0.4), al, al, 36);
    const kq = ease(t, 35.8, 36.25);
    pao('jesus', 1, 'pobre', -1, JP.jesus, JP.pobre, PAO_T0j, PAO_TPj, { e: 'alegre', look: 0.35, queixo: 0.25 * kq }, { e: t < 36.75 ? 'serenoN' : 'alegre', look: -0.35 });
  } else if (t < 40.18) {
    // ——— 16 · "obediente até a morte... e morte de cruz'": JESUS sozinho no caminho, de perto; em "obediente" (37,23) ergue o rosto para a LUZ que entra pela borda;
    //      em "morte" (38,21) a luz DIMINUI devagar e o céu escurece (o crepúsculo vira noite azul: a mesma família, regra 23); ele baixa o rosto, SERENO. Nenhuma cruz,
    //      nenhuma dor: só a luz que diminui ———
    _cena = '16 obediente'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    caminho('crepus', 'noiteM', ease(t, 38.2, 40.18));
    closeA(JX, 37.15, 40.18, 10, 7, 4.6, 4.4, 1.3, 34, 1.7);   // [ceu] (a mesma câmera acima do 13: a luz da borda sobre o chão, nunca sobre o céu)   // (pela esquerda a oliveira saía atrás da cabeça; de frente, uma casa da aldeia fatiada na borda direita: regra 68)
    const kl = ease(t, 37.3, 38.25) * (1 - ease(t, 38.3, 39.9)),   // (sobe devagar: com o chão claro atrás, a luz entrando 0,7 s depois do corte saltava 31 de brilho em 0,5 s)
      ku = ease(t, 37.25, 37.7) * (1 - ease(t, 38.9, 39.5)), kq = ease(t, 38.9, 39.5);
    P_('jesus', ...JX, { e: t < 37.6 ? 'alegre' : 'serenoN', look: 0, ergue: 0.25 * ku, queixo: 0.22 * kq });
    luzJ(kl);
  } else if (t < 42.30) {
    // ——— 17 · "tipo, o fundo do fundo.": a NOITE azul no caminho, de longe e do ALTO: a câmera DESCE devagar; Jesus quieto, o rosto baixo, sereno (de olhos abertos) ———
    _cena = '17 fundo'; _foco = ['jesus']; _alt = 0.30; _fora = true;
    caminho('noiteM');
    { const a17 = [JX[0], 1.0, JX[1]]; camMove(t, 40.18, 42.30, cAng(a17, 10, 6.4, 24), cAng(a17, 8, 6.2, 16), a17, a17, 36); }
    P_('jesus', ...JX, { e: 'serenoN', look: 0, queixo: 0.22 });
  } else if (t < 43.80) {
    // ——— 18 · "daí paulo vira a chave:": Paulo pela ESQUERDA, olhando a folha; em "vira" (42,90) ergue o rosto para nós e SORRI, e acena firme em "chave" (43,35) ———
    _cena = '18 chave'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    { const a2 = [PQ[0] + 0.36, 1.2, PQ[1]]; camMove(t, 42.30, 43.80, pos(a2, -24, 4.6, 0.05), pos(a2, -21, 4.45, 0.05), a2, a2, 38); }
    const ku = ease(t, 42.85, 43.3);
    P_('paulo', ...PQ, { e: t < 43.25 ? 'serenoN' : 'alegre', look: 0.45 * (1 - ku), queixo: 0.3 * (1 - ku), ergue: 0.1 * ku, aceno: pulsoAc(t, [43.4], 6, 0.35) });
    pena5();
  } else if (t < 47.05) {
    // ——— 19 · "deus exalta": [r4] a ELEVAÇÃO acontece NO plano (regra 29) com a câmera PARADA (regra 149), baixa, olhando para cima: Jesus de pé no caminho; em "exalta"
    //      (44,86) ele SE ELEVA (≥ 15% da altura do quadro: J7) e a LUZ DE DEUS é a MESMA já aprovada neste vídeo (13/16/22): a luz que ENTRA PELA BORDA (luzLado, pool 'p'
    //      atrás do cartão), aqui pela DIREITA (o fiel fica à esquerda: a luz não acende o rosto dele), CRESCENDO junto com a subida e PLENA até o corte; o quanto ela clareia
    //      o céu é medido no pixel (≥ +40: J9). O FIEL, no chão, ERGUE A CABEÇA para ele (as pupilas no centro). Corpo inteiro a ≥ 40% (_alt 0,40) ———
    _cena = '19 exalta'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    caminho('noiteM', 'crepus', 0.85 + 0.15 * ease(t, 43.8, 45.6));   // [r3] abre no céu um pouco mais claro: a câmera rente ao chão mostra mais céu que o 18
    { const a = [X19[0] - 0.4, CAMX19[0], X19[1]]; camAt(pos(a, CAMX19[1], CAMX19[2], CAMX19[3]), a, 40); }   // (spec = true: o plano registra a câmera em _camSpec — as nuvens e quem fica no plano; sem ela a 1ª renderização numa página nova herdava a câmera de outro plano)
    const ks = ease(t, 44.86, 45.95), kl = ks, ku = ease(t, 44.9, 45.35), kc = ease(t, 45.0, 45.6);   // a luz cresce JUNTO com a subida
    P_('jesus', ...X19, { e: t < 46.3 ? 'serenoN' : 'alegre', look: 0, ergue: 0.25 * ku }, SOBE19 * ks);
    P_('fiel', X19[0] - 0.85, X19[1] - 0.6, { e: 'alegre', look: 0.5, queixo: -0.6 * kc, ergue: 0.2 * kc, ...SOLTO_O });
    _grupo = null;
    if (kl > 0.01) { luzLado('jesus', LUZ19_K * kl, LUZ19_LADO, LUZ_ATR_J); semChao(); } if (kl >= 0.999) _luzMente = { ks: ['jesus'] };
  } else if (t < JOE_I.a) {
    // ——— 20a · "nome, pra todo joelho": FILIPOS, LÍDIA e a VIZINHA de PÉ, de frente para nós; em "joelho" (48,32) baixam o rosto (o ajoelhar vem no insert) ———
    _cena = '20a joelho'; _foco = ['lidia', 'vizinha']; _alt = 0.40; _fora = true;
    amb('roma');
    { const al = [(PH147.fiel[0] + PH147.vizinha[0]) / 2, 1.05, 0.5]; camMove(t, 47.05, JOE_I.a, pos(al, -4, 5.4, 0.4), pos(al, -3, 5.3, 0.4), al, al, 36); }
    const kq = ease(t, 48.05, 48.38);
    P_('lidia', ...PH147.fiel, { e: 'serenoN', look: 0.3, queixo: 0.25 * kq, ...SOLTO_O });
    P_('vizinha', ...PH147.vizinha, { e: 'serenoN', look: -0.3, queixo: 0.25 * kq, ...SOLTO_O });
    _grupo = { nome: 'todo joelho', ks: ['lidia', 'vizinha'], n: 2, cabecas: true };
  } else if (t < 49.20) {
    // ——— 20b · "dobrar": o INSERT BAIXO E DE LADO (regras 127/196): LÍDIA e a VIZINHA de JOELHOS, de PERFIL, eretas (a coxa em pé, as solas atrás), as mãos postas;
    //      em "dobrar" (48,68) as cabeças se inclinam. Nenhum cartão no quadro ———
    _cena = '20b dobrar (insert)'; _foco = []; _alt = 0; _insert = true; _fora = true;
    amb('roma');
    camAt([PH147.vizinha[0] - 0.6, 0.42, 3.4], [PH147.vizinha[0] - 0.6, 0.38, 0.5], 40);
    poeIns147(desenhaJoelho, t);
  } else if (t < 51.05) {
    // ——— 21 · "e toda língua confessar": na rua, o FIEL e o MOÇO DE PÉ, LOUVANDO: abrem os braços com as palmas para cima, erguem o rosto e FALAM juntos, sorrindo,
    //      em "confessar" (50,12) (louvor: o rosto alegre e erguido, nunca a dúvida do 08: regra 142) ———
    _cena = '21 confessa'; _foco = ['fiel', 'moco']; _alt = 0.40; _fora = true;
    amb('roma');
    const P21 = { fiel: [JO.moco[0] - 0.1, JO.moco[1]], moco: [JO.vizinha[0] + 0.1, JO.vizinha[1]] };
    { const al = [(P21.fiel[0] + P21.moco[0]) / 2, 1.0, P21.fiel[1]]; camMove(t, 49.20, 51.05, pos(al, 4, 6.0, 0.9), pos(al, 2, 5.85, 0.9), al, al, 36); }
    const ku = ease(t, 49.35, 49.8), kb = ease(t, 49.6, 50.1), fl = fA(50.12, 50.85);
    for (const [k, lk, L] of [['fiel', 0.25, LOUVA_E], ['moco', -0.25, LOUVA_D]]) P_(k, ...P21[k], { e: t < 50.12 ? (t < 49.55 ? 'serenoN' : 'alegre') : fl, look: lk, ergue: 0.25 * ku, ...vai(L, kb), concha: kb > 0.97 ? L.concha : null });   // cada um abre a palma do lado de FORA (as mãos nunca se encontram no meio)
    if (t >= 50.12 && t < 50.85) _falam.push('fiel', 'moco');
    _grupo = { nome: 'toda língua', ks: ['fiel', 'moco'], n: 2, cabecas: true };
  } else if (t < 52.80) {
    // ——— 22 · "que jesus cristo é o senhor'.": JESUS de perto (≥ 40%), o caminho claro (o chão atrás); a LUZ da borda CRESCE depois do corte e fica PLENA até o fim
    //      (nada escurece antes de "senhor": o salto para o 23 é resolvido do lado do 23, que abre claro); abre a palma para cima em "senhor" (52,13) e sorri, o rosto erguido ———
    _cena = '22 senhor'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    caminho('crepus');
    closeA(JX, 51.05, 52.80, -14, -10, 4.2, 4.0, 1.25, 36, 1.55);
    const ka = ease(t, 51.6, 52.05), kl = ease(t, 51.3, 52.0);
    P_('jesus', ...JX, { e: t < 52.1 ? 'serenoN' : 'alegre', look: 0, ergue: 0.1 + 0.15 * ka, ...vai(FALA_E, ka), concha: ka > 0.85 ? 'e' : null });
    luzJ(kl);
  } else if (t < 55.65) {
    // ——— 23 · "no fim fica aquela sensação quieta de que unidade": Paulo de perto, pela esquerda, a luz suave da borda; olha a carta, QUIETO e sereno, e ergue o rosto
    //      em "unidade" (55,2). [r2] ABRE com a luz de Paulo já acesa e a casa ainda clara (o brilho perto do fim do 22); a casa escurece até o normal em CASA23_ABRE ———
    _cena = '23 quieta'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    { const a23 = [PQ[0] + 0.3, 1.2, PQ[1]]; camMove(t, 52.80, 55.65, pos(a23, -16, 4.7, 0.05), pos(a23, -13, 4.5, 0.05), a23, a23, 36); }
    const ku = ease(t, 55.1, 55.55);
    P_('paulo', ...PQ, { e: 'serenoN', look: 0.45 * (1 - ku), queixo: 0.2 * (1 - ku), ergue: 0.1 * ku });
    luzP(1, 0.6 * ease(t, ...CASA23_ABRE)); pena5();
  } else {
    // ——— 24 · "e humildade não é discurso bonito, é jeito de viver.": a COMUNIDADE de perto (a criança 2, o fiel e o moço inteiros); o FIEL põe a mão no ombro do MOÇO em "humildade" (55,9) e todos
    //      sorriem e acenam juntos em "viver" (58,5) ———
    _cena = '24 viver'; _foco = [...FOCO20]; _alt = 0.25; _fora = true;
    const al = AL20;
    camMove(t, 55.65, DUR, CAM20[1](al), CAM20[0](al), al, al, 40);   // o plano FECHADO do toque (o de 143-20, achado por busca contra a AUDIT)
    const ko = ease(t, 55.8, 56.4), ac = pulsoAc(t, [58.5], 5, 0.4);
    for (const k of FIL_KS) poe(k, ...FIL[k]);
    roda({ fiel: { ...maoOmbro('fiel', 'moco', 1, ko, 0, TOQUE_PAT, TOQUE_DU) } }, { e: 'alegre', aceno: ac });   // [r1] (variar o 24 ficou pendente: câmeras pela direita/mais altas fatiavam a criança e Lídia ou punham o braço em barra; o toque invertido deu mão na barriga)
    _grupo = { nome: 'a comunidade (a criança 2, o fiel e o moço)', ks: [...G20], n: G20.length, cabecas: true };
  }
