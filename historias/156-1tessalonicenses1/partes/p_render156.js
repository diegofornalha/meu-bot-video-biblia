  // ——— [156] (de 154) ajudantes do quadro (os de 147/143/138/133, aprovados: nenhum recurso novo de desenho, regra 191) ———
  fachada143();
  _ceuOuro = false; _aParte = null; _anciao = null; _ombros143 = []; _filipos = false; _carta143 = null; _joelho147 = null; _lava147 = null; _ins147 = null; _rolo156 = null; _idolos156 = null; _deus156 = null; _jesusLuz156 = 0; ROLO156.m.visible = false; IDOLOS.forEach(A => A.m.visible = false); IDOLOS.forEach(A => A.m.scale.set(1, 1, 1)); INS147.m.visible = false; POCA_H.scale.set(1.15, 0.75, 1); PEDRA14.visible = false; PEDRA14.scale.set(1, 1, 1); POOLS.p.forEach(m => { m.userData.raz0 = null; });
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
  // o ROLO das decisões (em branco) passa de mão em mão: a entrega de 133 (entrega133 + poeObj), o mesmo caminho do pão
  const rolo = (A, sa, Bk, sb, PA, PB, t0, tP, eA, eB) => { poe(A, ...PA); poe(Bk, ...PB);
    const M = V3((PA[0] + PB[0]) / 2, (1000 - 548) * 0.002 * cards[A].m.scale.x, (PA[1] + PB[1]) / 2);
    const E = entrega133(t, A, sa, Bk, sb, M, t0, tP);
    P_(A, ...PA, { ...eA, ...SOLTO_O, ...E.a, segura: t < tP });
    P_(Bk, ...PB, { ...eB, ...SOLTO_O, ...E.b, segura: t >= tP });
    const dono = poeObj(ROLO156, ROLO156_GRIP, 'rolo', COR_ROLO, t, A, sa, Bk, sb, tP, L);
    if (t >= t0 && t < tP + 0.3) { const offB = ROLO156.m.position.clone().sub(ptAdereco(ROLO156, ...ROLO156_GRIP)); _dar = { nome: 'rolo', obj: ROLO156.m, destino: naFrente(M, [A, Bk]).add(offB), palavra: tP, desde: t0 + 0.05, dono, recebe: Bk, alt: altRolo }; }
    _rolo156 = { dono }; _borda5.push(['o rolo', [ROLO156.m]]);
    _grupo = { nome: 'entrega', ks: [A, Bk], n: 2, cabecas: true }; };
  // andar de A para B entre t0 e t1 (x na tela registrado para a PARTIDA: regra 38)
  const andaX = (X, T) => lerp(X[0], X[1], clamp((t - T[0]) / (T[1] - T[0])));
  const anda = (T, f = 7) => t > T[0] && t < T[1] ? passo(t, f) : {};
  const al2 = Q => [(Q[0][0] + Q[1][0]) / 2, 1.05, Q[0][1]];
  const al3 = Q => [Q[1][0], 1.0, Q[1][1]];
  // ——— [156] ajudantes próprios ———
  const LE156 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };   // a palma ESQUERDA para cima, para o lado (o espelho do ACOLHE_D; a do fiel no T06 de 154)
  // a luz de Deus no S21: a LUZ QUE ENTRA PELA BORDA DIREITA (a de 143/147/154: Deus só como luz, nunca disco, sol ou auréola; atrás do cartão, 0,9 m como a de Jesus no caminho
  //   de 147) no ANCIÃO; os dois se viram para ela. (O feixe de 154 foi tentado: num plano a dois, a amostra de fundo da borda do feixe caía no outro cartão e acusava
  //   "borda marrom"; o feixe mais estreito não dava os 40 de contraste — a luz da borda é a aprovada para um no plano a dois)
  const luzJ156 = kl => { if (kl > 0.01) { luzOmbro156('jesus', kl, LUZ_LADO, LUZ_ATR_J); semChao(); } if (kl >= 0.999) _luzMente = { ks: ['jesus'] }; };   // [r1fix2] a luz de Jesus BAIXA (luzOmbro156)
  const luzD = a => { const kl = ease(t, a, a + 0.9); if (kl > 0.01) { luzLado('povo1', kl, 1, LUZ_ATR_J); semChao(); } if (kl >= 0.999) _luzMente = { ks: ['povo1'] }; return kl; };
  // [r1fix] os ÍDOLOS (S21) num trecho SÓ, do 1º ao último quadro do plano (nenhum ramo de código que troca no meio: o salto de 58,45 vinha da troca idolos() → else):
  //   a mão ESQUERDA segura o ídolo, se afasta (reta, o cotovelo do mesmo lado: regras 5/48) e SOLTA em IDL_TR; o ídolo cai e tomba (quedaIdolo); a mão volta;
  //   em "viram" a cabeça vai dos ídolos caídos (à esquerda, o rosto baixo) para a luz (à direita, o rosto erguido); os dois ANDAM para a direita (ANDA21);
  //   em "vivo" a palma DIREITA se abre para a luz (PALMA21, do lado da luz: nunca passa pelos ídolos); sorriem em "verdadeiro"
  //   [r1fix2] a virada: de 57,40 os dois OLHAM para os ídolos que caíram (as pupilas à esquerda, o rosto baixo); em "viram" (58,45–58,85) a cabeça vai para a DIREITA
  //   (as pupilas, o rosto deslocado e erguido: regra 131) e eles ANDAM para a luz em velocidade constante, de costas para os ídolos
  const idolos21 = () => { const kb = ease(t, 57.35, 57.65), kv = ease(t, 58.45, 58.85), kp = ease(t, 59.55, 60.0);
    IDL_DONO.forEach(([k, sd], i) => { poe(k, ...IDP0[k]); const [u, v] = uvVis(k, maoIdolo(i)), fin = { ...SOLTO_O, ...ikBaixo(sd, u, v) };
      const A = t < IDL_TR ? reta(SOLTO_O, fin, ease(t, IDL_T[0], IDL_T[1])) : reta(fin, SOLTO_O, ease(t, IDL_TR + 0.1, IDL_TR + 0.55)), B = vai(k === 'pobre' ? PALMA_P21 : ACOLHE_D, kp);
      const fa = andou21(t, IDP1[k][0] - IDP0[k][0]), x = lerp(IDP0[k][0], IDP1[k][0], fa), z = IDP0[k][1], anda = t > ANDA21[0] && t < ANDA21[1] ? passo(fa * (ANDA21[1] - ANDA21[0]), ANDA21_F) : {};   // [r2] a fase do passo segue o CAMINHO andado (a cadência acompanha a velocidade: o pé não desliza)
      const look = t < 58.45 ? lerp(-0.3, -0.6, kb) : lerp(-0.6, 0.7, kv);
      P_(k, x, z, { e: t < 60.15 ? 'serenoN' : 'alegre', look, queixo: 0.15 * kb * (1 - kv), ergue: 0.2 * kv, nega: -4 * kb * (1 - kv) + 10 * kv, ...SOLTO_O, armL: A.armL, bendL: A.bendL, armR: B.armR, bendR: B.bendR, ...anda, segura: t < IDL_TR, concha: kp > 0.9 ? 'd' : null });
      const I = IDOLOS[i]; if (t < IDL_TR) { const Hm = maoW(k, sd); ancora(I, ...IDL_GRIP, naFrente(Hm, [k]), L); segura('ídolo', k, sd, ptAdereco(I, ...IDL_GRIP), COR_IDOLO); }
      else quedaIdolo(i, t, L); });
    _idolos156 = { solto: t >= IDL_TR }; _borda5.push(['os ídolos', IDOLOS.map(A => A.m)]); };
  const rodaPorTodos = () => { for (const k of FIL_KS) poe(k, ...FIL[k]); };
  if (t < 3.10) {
    // ——— S01 · "paulo tá ali na dele, escrevendo pros tessalonicenses,": a sala de Paulo (a de 143/147/154, SEM a janela de grades: aqui ele não está preso); PAULO ESCREVE
    //      na folha EM BRANCO (a mão em traços curtos, nenhuma letra) ———
    _cena = 'S01 escreve'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa();
    { const a17 = [PQ[0] + 0.05, 1.35, PQ[1]]; const Y = 8, Dd = 5.5, E = 12; camMove(t, 0, 3.10, cAng(a17, Y, Dd, E), cAng(a17, Y + 3, Dd - 0.3, E - 3), a17, a17, 40); }
    P_('paulo', ...PQ, { e: 'serenoN', look: 0.45, queixo: 0.3, ...escrevePose(t, 8) });
    penaNaMao(); pena5();
  } else if (t < 5.10) {
    // ——— S02 · "lembrando como tudo começa": PAULO de perto; LEVA a pena ao tinteiro (a mão de 154 T18), ERGUE o rosto e olha para o lado, LEMBRANDO; sorri em "começa" (4,58) ———
    _cena = 'S02 lembrando'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa();
    { const a6 = [PQ[0] + 0.28, 1.25, PQ[1]]; camMove(t, 3.10, 5.10, pos(a6, 14, 4.9, -0.05), pos(a6, 11, 4.7, -0.05), a6, a6, 36); }
    const kt = ease(t, 3.20, 3.52), kb = ease(t, 3.60, 3.98), ku = ease(t, 3.55, 4.0), E = escrevePose(t, 8);
    const [ut, vt] = noDesenho('paulo', TINT_PEGA, 0, 0), TINTA = { ...SOLTO_O, ...ikBaixo(1, ut, vt) };
    P_('paulo', ...PQ, { e: t < 4.45 ? 'serenoN' : 'alegre', look: lerp(0.45, -0.3, ku), queixo: 0.3 * (1 - ku), ergue: 0.12 * ku, ...(kb > 0 ? reta(TINTA, SOLTO_O, kb) : kt > 0 ? reta(E, TINTA, kt) : E) });
    if (t < 3.55) penaNaMao(); else penaPousada();
    pena5();
  } else if (t < 6.80) {
    // ——— S03 · "quando ele chega com a mensagem": a ESTRADA da tarde (a de 128/154), câmera FIXA; PAULO CHEGA andando da esquerda para a direita (≥ 1/3 da largura) e PARA
    //      antes de "mensagem" (6,39) ———
    _cena = 'S03 chega'; _foco = ['paulo']; _alt = 0.25; _fora = true;
    amb('tarde');
    camAt(pos(EST_AL, 19, 5.6, 1.0), EST_AL, 40);
    const x = andaX(CHEGA_X, CHEGA_T);
    P_('paulo', x, ZE, { e: 'alegre', look: 0.3, ...anda(CHEGA_T, 7.5) });
    _partida = { paulo: proj(x, 1.0, ZE)[0] };
  } else if (t < 10.20) {
    // ——— S04 · "e a galera tá vivendo no meio de pressão e confusão.": a COMUNIDADE de Tessalônica em arco (a de 143/154); em "pressão" (8,68) todos ficam PREOCUPADOS (de olhos
    //      abertos) e em "confusão" (9,51) a cabeça vai de um lado para o outro ———
    _cena = 'S04 pressao'; _foco = [...FIL_FOCO]; _alt = 0.25; _fora = true;
    const al = AL19;
    camMove(t, 6.80, 10.20, CAM19[1](al), CAM19[0](al), al, al, 40);
    const kc = Math.sin((t - 9.45) * 2 * Math.PI / 0.9) * ease(t, 9.45, 9.65) * (1 - ease(t, 9.95, 10.15));
    roda({ lidia: { ...SOLTO_O }, moco: { ...SOLTO_O } }, { e: t < 8.55 ? 'serenoN' : 'sad', nega: 8 * kc });
  } else if (t < 12.65) {
    // ——— S05 · "ele fala tipo: 'não foi só papo, não…'": PAULO de frente, pela esquerda (a câmera do T22 de 154), FALA firme e sereno e balança a cabeça no "não" (11,56) e no
    //      "não" do fim (12,46) ———
    _cena = 'S05 nao foi papo'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    { const a9 = [PQ[0] + 0.3, 1.2, PQ[1]]; camMove(t, 10.20, 12.65, pos(a9, -10, 5.0, 0.05), pos(a9, -7, 4.8, 0.05), a9, a9, 34); }
    P_('paulo', ...PQ, { e: t < 11.56 ? 'serenoN' : fN(11.56, 12.50), look: 0, ergue: 0.1, nega: pulsoNg(t, 11.56, 12.1) + pulsoNg(t, 12.12, 12.6) });
    if (t >= 11.56 && t < 12.50) _falam.push('paulo');
    pena5();
  } else if (t < 15.70) {
    // ——— S06 · "veio com poder, com o espírito santo": PAULO FALA, abre a palma para cima e ERGUE o rosto; a LUZ suave ENTRA PELA BORDA direita (a de 143/154: Deus só como
    //      luz, nunca disco, sol ou auréola) em "poder" (13,61) e fica plena ———
    _cena = 'S06 poder'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    camMove(t, 12.65, 15.70, pos(alP, 13, 6.0, 0.35), pos(alP, 12, 5.6, 0.32), alP, alP, 38);
    const kp = ease(t, 13.3, 13.75), kd = ease(t, 13.5, 14.4), kl = ease(t, 13.6, 14.6);
    P_('paulo', ...PQ, { e: t < 12.84 ? 'serenoN' : fN(12.84, 15.32), look: 0, ergue: 0.1 + 0.1 * ease(t, 13.55, 13.95), ...vai(FALA_E, kp), concha: kp > 0.97 ? 'e' : null });
    if (t >= 12.84 && t < 15.32) _falam.push('paulo');
    luzP(kl, kd, 1); pena5();
  } else if (t < 17.55) {
    // ——— S07 · "e uma certeza que dava pra sentir": na rua de Tessalônica, o FIEL de perto (quem ouviu); em "certeza" (15,81) ACENA FIRME que sim, e em "sentir" (16,97)
    //      o rosto se ilumina: ergue o rosto e sorri (a mão no peito ficou fora: nesta linhagem ela sempre cai na M1 ou na ASA, como em 154) ———
    _cena = 'S07 sentir'; _foco = ['fiel']; _alt = 0.40; _fora = true;
    amb('roma');
    closeA(TIM1, 15.70, 17.55, 8, 5, 4.7, 4.5, 1.1, 36, 0.3);
    P_('fiel', ...TIM1, { e: t < 16.85 ? 'serenoN' : 'alegre', look: 0, ergue: 0.14 * ease(t, 16.85, 17.25), aceno: pulsoAc(t, [15.95], 7, 0.45), ...SOLTO_O });
  } else if (t < 19.75) {
    // ——— S08 · "e ainda: 'vocês viram como a gente": PAULO de perto (a câmera do T25 de 154), sereno; acena em "ainda" (17,80) e abre a palma PARA CIMA para nós em "vocês"
    //      (18,35); a palma volta antes do corte ———
    _cena = 'S08 voces viram'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    { const a12 = [PQ[0] + 0.12, 1.25, PQ[1]], Y = 10, Dd = 5.6; camMove(t, 17.55, 19.75, pos(a12, Y, Dd, 0.05), pos(a12, Y + 3, Dd - 0.3, 0.05), a12, a12, 36); }
    const kp = ease(t, 18.1, 18.5) * (1 - ease(t, 19.2, 19.6));
    P_('paulo', ...PQ, { e: t < 18.35 ? 'serenoN' : fN(18.35, 19.55), look: 0, ergue: 0.1, aceno: pulsoAc(t, [17.85], 6, 0.35), ...vai(FALA_E, kp), concha: kp > 0.97 ? 'e' : null });
    if (t >= 18.35 && t < 19.55) _falam.push('paulo');
    pena5();
  } else if (t < 22.50) {
    // ——— S09 · "viveu aí no meio de vocês, por amor mesmo'.": na rua, PAULO REPARTE o PÃO com a VIZINHA (a partilha de 133/147): o pão troca de dono em "meio" (20,46);
    //      os dois sorriem e Paulo acena em "amor" (21,82) ———
    _cena = 'S09 viveu'; _foco = ['paulo', 'vizinha']; _alt = 0.40; _fora = true;
    amb('roma');
    { const al = al2([PAO9.paulo, PAO9.vizinha]); camMove(t, 19.75, 22.50, pos(al, 8, 5.3, 0.4), pos(al, 6, 5.15, 0.4), al, al, 36); }   // a câmera da partilha de 147 (15 humilha)
    pao('paulo', 1, 'vizinha', -1, PAO9.paulo, PAO9.vizinha, PAO9_T0, PAO9_TP, { e: t < 21.6 ? 'serenoN' : 'alegre', look: 0.35, aceno: pulsoAc(t, [21.9], 5, 0.4) }, { e: t < 20.8 ? 'serenoN' : 'alegre', look: -0.35 });
  } else if (t < 25.70) {
    // ——— S10 · "aí vem o mais doido: eles recebem essa palavra": PAULO ENTREGA o ROLO (a palavra, em branco) à mulher de véu de Tessalônica; troca de dono em "recebem"
    //      (24,32–24,88); ela sorri em "palavra" (25,19) ———
    _cena = 'S10 recebem'; _foco = ['paulo', 'povo2']; _alt = 0.40; _fora = true;
    amb('roma');
    { const al = al2([ROL10.paulo, ROL10.povo2]); al[0] += 0.15; al[1] -= 0.35; camMove(t, 22.50, 25.70, pos(al, 4, 6.3, 0.4), pos(al, 2, 6.15, 0.4), al, al, 36); }   // (o par fora do centro: Paulo em outro lugar da tela que no S09, sem JUMP CUT, regra 78)
    rolo('paulo', 1, 'povo2', -1, ROL10.paulo, ROL10.povo2, ROL_T0, ROL_TP, { e: 'alegre', look: 0.35 }, { e: t < 24.95 ? 'serenoN' : 'alegre', look: -0.35 });
  } else if (t < 28.45) {
    // ——— S11 · "em plena tribulação e mesmo assim,": a COMUNIDADE em arco, do ALTO (o 19 de 143); em "tribulação" (26,33) ficam PREOCUPADOS (de olhos abertos) e olham em volta ———
    _cena = 'S11 tribulacao'; _foco = [...FIL_FOCO]; _alt = 0.25; _fora = true;
    const al = AL19;
    camMove(t, 25.70, 28.45, CAM19[0](al), CAM19[1](al), al, al, 40);
    const kc = Math.sin((t - 26.4) * 2 * Math.PI / 0.9) * ease(t, 26.4, 26.6) * (1 - ease(t, 27.3, 27.5));
    roda({}, { e: t < 26.15 ? 'serenoN' : 'sad', nega: 7 * kc });
  } else if (t < 30.60) {
    // ——— S12 · "com uma alegria que não faz sentido,": a comunidade de PERTO (o 20 de 143); ainda preocupados no corte, SORRIEM em "alegria" (28,84) e acenam; o FIEL põe a
    //      mão no OMBRO do moço (juntos, alegres) ———
    _cena = 'S12 alegria'; _foco = [...FOCO20]; _alt = 0.25; _fora = true;
    const al = AL20;
    camMove(t, 28.45, 30.60, CAM20[0](al), CAM20[1](al), al, al, 40);
    const ko = ease(t, 29.0, 29.5), ac = pulsoAc(t, [29.1], 5, 0.4);
    rodaPorTodos();
    const JMo = { ...SOLTO_O, ...juntaDe('moco') };   // as mãos juntas do moço se soltam DENTRO da roda, antes do corte (o S13 o mostra com as mãos caídas: regra 81), para BAIXO e para fora
    //   pelos ÂNGULOS (os dois braços já colados ao corpo nas duas poses: o cotovelo não sai para fora no caminho — Q; e as mãos não sobem acima de v 640 juntas — X2)
    roda({ fiel: { ...maoOmbro('fiel', 'moco', 1, ko, 0, TOQUE_PAT, TOQUE_DU) }, moco: { ...SOLTO_O, ...angMix(JMo, SOLTO_O, ease(t, 29.85, 30.25)) } }, { e: t < 28.7 ? 'sad' : 'alegre', aceno: ac });
    _grupo = { nome: 'a alegria', ks: [...G20], n: G20.length, cabecas: true };
  } else if (t < 34.05) {
    // ——— S13 · "e paulo: 'vocês viram imitadores da gente e do senhor'.": PAULO e o MOÇO de Tessalônica lado a lado; Paulo abre a palma PARA CIMA (31,6) e o moço FAZ O MESMO
    //      logo depois, em "imitadores" (32,03) — o mesmo gesto, com a mesma mão; em "senhor" (33,65) os dois ERGUEM o rosto ———
    _cena = 'S13 imitadores'; _foco = ['paulo', 'moco']; _alt = 0.40; _fora = true;
    amb('roma');
    { const al = al2([PAR156.paulo, PAR156.moco]); camMove(t, 30.60, 34.05, pos(al, 7, 5.4, 0.4), pos(al, 5, 5.25, 0.4), al, al, 36); }
    const kd = 1 - ease(t, 33.55, 34.0), kp = ease(t, 31.45, 31.9) * kd, km = ease(t, 32.05, 32.5), ku = ease(t, 33.55, 33.95);   // a palma de Paulo volta antes do corte (o S14 o abre de mão caída: regra 81)
    P_('paulo', ...PAR156.paulo, { e: t < 31.2 ? 'serenoN' : 'alegre', look: 0.4 * (1 - ku), ergue: 0.2 * ku, ...vai(ACOLHE_D, kp), concha: kp > 0.97 ? 'd' : null });
    P_('moco', ...PAR156.moco, { e: 'alegre', look: -0.4 * (1 - ku), ergue: 0.2 * ku, ...vai(ACOLHE_D, km), concha: km > 0.97 ? 'd' : null });
  } else if (t < 36.50) {
    // ——— S14 · "e não para aí, porque ele solta que": PAULO de perto (a câmera do T26 de 154), sorrindo; acena em "aí" (34,72) e abre a palma em "solta" (35,88) ———
    _cena = 'S14 solta'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    { const a5 = [PQ[0] + 0.3, 1.2, PQ[1]]; camMove(t, 34.05, 36.50, pos(a5, 12, 4.35, 0.05), pos(a5, 12, 4.25, 0.05), a5, a5, 36); }
    const kp = ease(t, 35.55, 35.95);
    P_('paulo', ...PQ, { e: 'alegre', look: 0, ergue: 0.1, aceno: pulsoAc(t, [34.75], 5, 0.4), ...vai(FALA_E, kp), concha: kp > 0.97 ? 'e' : null });
    pena5();
  } else if (t < 41.30) {
    // ——— S15 · "eles viram referência pra macedônia e acaia, tipo exemplo vivo,": na rua, os de FORA — ONESÍFORO (da Macedônia) e o homem da ACAIA — OLHAM para o FIEL de
    //      Tessalônica e acenam que sim (em "macedônia" 38,38 e em "acaia" 39,11); o fiel sorri e acena em "exemplo vivo" (40,26); na mão esquerda, o rolo da mensagem ———
    _cena = 'S15 referencia'; _foco = ['onesi', 'sozinho', 'fiel']; _alt = 0.25; _fora = true;
    amb('roma');
    { const al = al3([TRIO15.onesi, TRIO15.sozinho]); camMove(t, 36.50, 41.30, pos(al, -4, 6.6, 0.45), pos(al, -2, 6.45, 0.45), al, al, 40); }
    P_('onesi', ...TRIO15.onesi, { e: t < 38.3 ? 'serenoN' : 'alegre', look: 0.45, aceno: pulsoAc(t, [38.45], 5, 0.4) });
    rolo('fiel', -1, 'sozinho', 1, TRIO15.fiel, TRIO15.sozinho, 99, 100, { e: t < 40.2 ? 'serenoN' : 'alegre', look: -0.35, aceno: pulsoAc(t, [40.35], 5, 0.4) }, { e: t < 39.05 ? 'serenoN' : 'alegre', look: 0.4, aceno: pulsoAc(t, [39.2], 5, 0.4) });
    _grupo = { nome: 'eles', ks: ['onesi', 'sozinho', 'fiel'], n: 3, cabecas: true };
  } else if (t < 45.40) {
    // ——— S16 · "e a mensagem começa a ressoar pra todo canto.": o FIEL PASSA o ROLO (a mensagem) ao homem da Acaia — troca de dono em "ressoar" (43,39); os dois de fora acenam
    //      em "todo canto" (44,14) ———
    _cena = 'S16 ressoar'; _foco = ['onesi', 'sozinho', 'fiel']; _alt = 0.25; _fora = true;
    amb('roma');
    { const al = al3([TRIO15.onesi, TRIO15.sozinho]); camMove(t, 41.30, 45.40, pos(al, -3, 8.0, 0.45), pos(al, -2, 7.85, 0.45), al, al, 40); }
    P_('onesi', ...TRIO15.onesi, { e: 'alegre', look: 0.45, aceno: pulsoAc(t, [44.3], 5, 0.4) });
    rolo('fiel', -1, 'sozinho', 1, TRIO15.fiel, TRIO15.sozinho, ROL16_T0, ROL16_TP, { e: 'alegre', look: -0.35 }, { e: 'alegre', look: 0.4, aceno: pulsoAc(t, [44.3], 5, 0.4) });
    _grupo = { nome: 'todo canto', ks: ['onesi', 'sozinho', 'fiel'], n: 3, cabecas: true };
  } else if (t < 48.80) {
    // ——— S17 · "paulo fica tipo: 'sério, nem preciso ficar contando…'": PAULO de perto, SORRINDO; balança a cabeça em "nem preciso" (47,16) e abre a palma ———
    _cena = 'S17 nem preciso'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    { const a9 = [PQ[0] + 0.3, 1.2, PQ[1]]; camMove(t, 45.40, 48.80, pos(a9, -10, 5.0, 0.05), pos(a9, -7, 4.8, 0.05), a9, a9, 34); }
    const kp = ease(t, 47.75, 48.2);
    P_('paulo', ...PQ, { e: t < 46.5 ? 'serenoN' : fA(46.5, 48.69), look: 0, ergue: 0.1, nega: pulsoNg(t, 47.16, 47.7), ...vai(FALA_E, kp), concha: kp > 0.97 ? 'e' : null });
    if (t >= 46.5 && t < 48.69) _falam.push('paulo');
    pena5();
  } else if (t < 51.80) {
    // ——— S18 · "o povo de outras regiões já chega falando": a ESTRADA da tarde, câmera FIXA; ONESÍFORO e o homem da ACAIA CHEGAM andando (da esquerda, ≥ 1/3 da largura) e
    //      PARAM em "chega" (50,60); Onesíforo fala em "falando" (51,0) ———
    _cena = 'S18 chega falando'; _foco = ['onesi', 'sozinho']; _alt = 0.25; _fora = true;
    amb('tarde');
    { const al = [EST_AL[0] - 0.2, 1.0, ZE]; camAt(pos(al, 8, 6.8, 0.9), al, 40); }
    const xo = andaX(VEM_X.onesi, VEM_T), xs = andaX(VEM_X.sozinho, VEM_T);
    P_('onesi', xo, ZE, { e: t < 51.0 ? 'serenoN' : fA(51.0, 51.54), look: 0.3, ...anda(VEM_T, 7) });
    P_('sozinho', xs, ZE, { e: 'alegre', look: 0.3, ...anda(VEM_T, 7) });
    if (t >= 51.0 && t < 51.54) _falam.push('onesi');
    _partida = { onesi: proj(xo, 1.0, ZE)[0], sozinho: proj(xs, 1.0, ZE)[0] };
    _grupo = { nome: 'o povo de outras regiões', ks: ['onesi', 'sozinho'], n: 2, cabecas: true };
  } else if (t < 55.20) {
    // ——— S19 · "'a entrada de vocês foi assim, vocês acolheram assim'": a rua de Tessalônica, câmera FIXA; PAULO ENTRA pela esquerda em "entrada" (51,91) e PARA junto de
    //      LÍDIA; ela o ACOLHE com a mão no OMBRO dele (a de 143/154) em "acolheram" (54,07) e os dois sorriem ———
    _cena = 'S19 acolheram'; _foco = ['paulo', 'lidia']; _alt = 0.25; _fora = true;
    amb('roma');
    { const al = [(ACO19.lidia[0] + ENTRA_X[0]) / 2 + 0.05, 1.3, 0.55]; camAt(cAng(al, 16, 7.4, 18), al, 40); }
    const x = andaX(ENTRA_X, ENTRA_T), ko = ease(t, 53.85, 54.35);
    P_('paulo', x, ACO19.paulo[1], { e: t < 53.1 ? 'serenoN' : 'alegre', look: 0.35, ...anda(ENTRA_T, 7) });
    P_('lidia', ...ACO19.lidia, { e: 'alegre', look: -0.35, ...maoOmbro('lidia', 'paulo', -1, ko, 0, TOQUE_PAT, TOQUE_DU) });
    _partida = { paulo: proj(x, 1.0, ACO19.paulo[1])[0] };
  } else if (t < 56.80) {
    // ——— S20 · "e todo mundo comenta como": os de FORA e a VIZINHA conversam animados: falam sorrindo, a palma para cima ———
    _cena = 'S20 comenta'; _foco = ['onesi', 'sozinho', 'vizinha']; _alt = 0.25; _fora = true;
    amb('roma');
    { const al = al3([TRIO20.onesi, TRIO20.sozinho]); camMove(t, 55.20, 56.80, pos(al, -2, 6.6, 0.45), pos(al, 0, 6.45, 0.45), al, al, 40); }
    const kp = ease(t, 55.45, 55.9);
    P_('onesi', ...TRIO20.onesi, { e: 'alegre', look: 0.45, aceno: pulsoAc(t, [56.1], 5, 0.4) });
    P_('sozinho', ...TRIO20.sozinho, { e: t < 55.49 ? 'alegre' : fA(55.49, 56.52), look: 0.4, ...vai(ACOLHE_D, kp), concha: kp > 0.9 ? 'd' : null });
    P_('vizinha', ...TRIO20.vizinha, { e: t < 56.05 ? 'alegre' : fA(56.05, 56.80), look: -0.35 });
    if (t >= 55.49 && t < 56.52) _falam.push('sozinho');
    if (t >= 56.05) _falam.push('vizinha');
    _grupo = { nome: 'todo mundo', ks: ['onesi', 'sozinho', 'vizinha'], n: 3, cabecas: true };
  } else if (t < 61.05) {
    // ——— S21 · "eles largam os ídolos e se viram pro deus vivo e verdadeiro.": no CAMINHO ao entardecer, UM plano só. [r1fix] O ANCIÃO (à direita) e o homem de ocre
    //      (à esquerda, um pouco à frente) seguram cada um um ÍDOLO (a estatueta dourada, nada assustador) na mão esquerda; em "largam" (57,12) DEIXAM CAIR: os ídolos caem no
    //      chão à ESQUERDA e tombam de lado; a câmera abre e sobe; em "viram" (58,56) os dois viram o rosto dos ídolos para a DIREITA e ANDAM para lá, dando as costas aos
    //      ídolos caídos; em "deus" (59,22) a LUZ entra pela borda DIREITA sobre o ancião (a de 143/147/154: Deus só como luz), do lado OPOSTO aos ídolos; em "vivo"
    //      (59,56) os dois abrem a palma direita para a luz e sorriem em "verdadeiro" ———
    _cena = 'S21 largam e se viram'; _foco = ['pobre', 'povo1']; _alt = 0.30; _fora = true;
    caminho('crepus', 'noiteM', 0.45);   // (um pouco mais escuro que o 0,35 de 154, a mesma família azul: a luz da borda com ≥ 40 sobre o fundo, regras 42/91)
    { const [a0, a1] = AL21, [c0, c1, c2, c3] = CAM21;
      if (t < 58.4) camMove(t, 56.80, 58.4, cAng(a0, ...c0), cAng(a0, ...c1), a0, a0, FOV21);
      else if (t < 59.62) camMove(t, 58.4, 59.62, cAng(a0, ...c1), cAng(a1, ...c2), a0, a1, FOV21);   // (chega com a caminhada: ninguém na borda no fim do passo)
      else camMove(t, 59.62, 61.05, cAng(a1, ...c2), cAng(a1, ...c3), a1, a1, FOV21); }
    idolos21(); if (t < 58.4) { _obj = ['o ídolo', altIdolos]; _objMin = 0.10; }
    luzD(L1_T0);
    _grupo = { nome: 'eles', ks: ['pobre', 'povo1'], n: 2, cabecas: true };
  } else if (t < 62.40) {
    // ——— S23 · "e ele fecha dizendo que": a sala de Paulo; PAULO ESCREVE o fim da carta (a pena de novo na mão) ———
    _cena = 'S23 fecha'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa();
    { const a17 = [PQ[0] + 0.05, 1.35, PQ[1]]; const Y = 8, Dd = 5.5, E = 12; camMove(t, 61.05, 62.40, cAng(a17, Y + 3, Dd - 0.3, E - 3), cAng(a17, Y + 4, Dd - 0.4, E - 4), a17, a17, 40); }
    P_('paulo', ...PQ, { e: 'serenoN', look: 0.45, queixo: 0.3, ...escrevePose(t, 8) });
    penaNaMao(); pena5();
  } else if (t < 64.95) {
    // ——— S24 · "agora eles tão esperando do céu": a comunidade em arco; em "esperando" (63,72) todos ERGUEM o rosto para o alto (as pupilas no centro: regra 71), serenos, e sorriem ———
    _cena = 'S24 esperando'; _foco = [...FIL_FOCO]; _alt = 0.25; _fora = true;
    const al = AL19;
    camMove(t, 62.40, 64.95, CAM19[0](al), CAM19[1](al), al, al, 40);
    const ku = ease(t, 63.5, 63.95);
    roda({}, { e: t < 64.0 ? 'serenoN' : 'alegre', ergue: 0.25 * ku });
  } else if (t < 66.40) {
    // ——— S25 · "o filho de deus — jesus,": JESUS de perto no caminho ao entardecer (o de 147), sereno, olhando para nós; depois de "jesus" a noite cai devagar (o crepúsculo vira
    //      a noite azul: a mesma família, regra 23 — o 16 de 147) e ele BAIXA o rosto ———
    _cena = 'S25 jesus'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    caminho('crepus', 'noiteM', 0.6 * ease(t, 65.4, 66.4));
    closeA(JX, 64.95, 66.40, 10, 7, 4.6, 4.4, 1.3, 34, 1.7);
    P_('jesus', ...JX, { e: 'serenoN', look: 0, queixo: 0.22 * ease(t, 65.95, 66.35) });
  } else if (t < 68.35) {
    // ——— S26 · "que deus ressuscita dos mortos": JESUS no caminho escuro, o rosto baixo; em "deus" (66,66) a LUZ entra pela borda (a de 147: Deus só como luz) e o céu clareia;
    //      em "ressuscita" (67,11) ele ERGUE o rosto e sorri em "mortos" (67,90) ———
    _cena = 'S26 ressuscita'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    caminho('crepus', 'noiteM', 0.6 * (1 - ease(t, 66.7, 68.1)));
    { const a17 = [JX[0] + CAM26.dx, 1.05, JX[1]]; camMove(t, 66.40, 68.35, cAng(a17, -10, CAM26.d0, 16), cAng(a17, -8, CAM26.d1, 14), a17, a17, 36); }   // [r2] mais perto e com Jesus à ESQUERDA (o lado da luz): a luz alongada alcança o rosto dele
    const kl = ease(t, 66.66, 67.6), ku = ease(t, 67.1, 67.55);
    P_('jesus', ...JX, { e: t < 67.75 ? 'serenoN' : 'alegre', look: 0, queixo: 0.22 * (1 - ku), ergue: 0.22 * ku });
    luzJ156(kl); _jesusLuz156 = kl;
  } else if (t < 70.85) {
    // ——— S27 · "e que é ele quem livra do que tá pra vir.": JESUS e o FIEL no caminho; o fiel olha PREOCUPADO para longe ("o que tá pra vir"); em "livra" (69,32) Jesus põe a mão
    //      no OMBRO dele (a de 143/154) e o fiel se acalma e sorri ———
    _cena = 'S27 livra'; _foco = ['jesus', 'fiel']; _alt = 0.40; _fora = true;
    caminho('crepus');
    { const al = [JP156.jesus[0] + 0.43, 1.1, ZE]; camMove(t, 68.35, 70.85, cAng(al, -16, 5.7, 20), cAng(al, -14, 5.55, 20), al, al, 36); }   // do ALTO (o chão atrás das cabeças) e pela esquerda: o espelho da câmera do toque da família de 154 (T03)
    const ko = ease(t, 69.0, 69.5);
    P_('fiel', ...JP156.fiel, { e: t < 69.6 ? 'sad' : 'alegre', look: lerp(0.45, -0.4, ease(t, 69.35, 69.8)) });
    P_('jesus', ...JP156.jesus, { e: 'alegre', look: 0.4 * ease(t, 68.4, 68.85), ergue: 0.22 * (1 - ease(t, 68.45, 68.9)), ...maoOmbro('jesus', 'fiel', 1, ko, 0, TOQUE_PAT, TOQUE_DU) });
    luzJ156(1 - ease(t, 69.9, 70.8));   // a luz de Jesus continua (o S26 acaba com ela plena: só ele dentro dela, regra 80) e se recolhe devagar depois do toque (o corte para a estrada da tarde sem salto de brilho, regra 15)
  } else if (t < 74.55) {
    // ——— S28 · "no fim, a fé deles vira um eco que atravessa lugares,": a ESTRADA da tarde, câmera FIXA; os dois de FORA voltam para as terras deles: ATRAVESSAM a estrada (para a
    //      esquerda, ≥ 1/3 da largura) em "atravessa" (73,02), sorrindo ———
    _cena = 'S28 atravessa'; _foco = ['onesi', 'sozinho']; _alt = 0.25; _fora = true;
    amb('tarde');
    { const al = [EST_AL[0] - 0.2, 1.0, ZE]; camAt(pos(al, -8, 7.3, 0.9), al, 40); }
    const xo = andaX(VAI_X.onesi, VAI_T), xs = andaX(VAI_X.sozinho, VAI_T);
    P_('onesi', xo, ZE, { e: 'alegre', look: -0.3, ...anda(VAI_T, 7) });
    P_('sozinho', xs, ZE, { e: 'alegre', look: -0.3, ...anda(VAI_T, 7) });
    _partida = { onesi: proj(xo, 1.0, ZE)[0], sozinho: proj(xs, 1.0, ZE)[0] };
    _grupo = { nome: 'eles', ks: ['onesi', 'sozinho'], n: 2, cabecas: true };
  } else if (t < 77.95) {
    // ——— S29 · "e fica aquela sensação de que quando algo pega de verdade,": a comunidade inteira do ALTO, todos sorrindo; acenam juntos em "pega" (76,98) ———
    _cena = 'S29 pega'; _foco = [...FIL_FOCO]; _alt = 0.25; _fora = true;
    const al = AL19;
    camMove(t, 74.55, 77.95, CAM19[1](al), CAM19[0](al), al, al, 40);
    roda({}, { e: 'alegre', aceno: pulsoAc(t, [77.05], 5, 0.4) });
  } else {
    // ——— S30 · "ninguém consegue abafar.": a comunidade de PERTO (o 20 de 143); o FIEL põe a mão no OMBRO do moço (juntos, firmes) e todos acenam em "abafar" (79,08) ———
    _cena = 'S30 abafar'; _foco = [...FOCO20]; _alt = 0.25; _fora = true;
    const al = AL20;
    camMove(t, 77.95, DUR, CAM20[0](al), CAM20[1](al), al, al, 40);
    const ko = ease(t, 78.3, 78.8);
    rodaPorTodos();
    roda({ fiel: { ...maoOmbro('fiel', 'moco', 1, ko, 0, TOQUE_PAT, TOQUE_DU) } }, { e: 'alegre', aceno: pulsoAc(t, [79.2], 5, 0.4) });
    _grupo = { nome: 'ninguém', ks: [...G20], n: G20.length, cabecas: true };
  }
