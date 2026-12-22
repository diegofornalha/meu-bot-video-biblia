  // ——— [144] ajudantes do quadro (só câmera, adereços e poses já aprovadas: nenhum recurso novo de desenho, regra 191) ———
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');          // fala séria e calma: olhos do serenoN, boca falaN (129/133/137/139)
  const fT = (a, b) => fala(t, a, b, 'falaTriste', 'sad');         // a fala triste (132/137/139): sem raiva
  const fP = (a, b) => fala(t, a, b, 'falaPerplexo', 'perplexo');  // a QUEIXA e a pergunta: as sobrancelhas ERGUIDAS (133 rev 1), a boca falaN — nunca a raiva
  const pulsoAc = (tt, ts, a = 5, d = 0.4) => ts.reduce((s, t0) => s + (tt > t0 && tt < t0 + d ? a * Math.sin(Math.PI * (tt - t0) / d) : 0), 0);   // aceno de cabeça suave
  const maoNoF = (k, sd, Wp) => { const [u, v] = uvVis(k, Wp); return ikFora(sd, u, v); };   // a mão num ponto do mundo com o cotovelo para FORA (de 139)
  const umB = (P, k, sd) => { const A = vai(P, k), n = sd < 0 ? ['armL', 'bendL'] : ['armR', 'bendR']; return { [n[0]]: A[n[0]], [n[1]]: A[n[1]], ...(k > 0.85 && P.concha ? { concha: P.concha } : {}) }; };
  // as horas do dia (regras 15/111/160: cada lugar e hora com a MESMA luz em todos os planos; a passagem do tempo se lê no CÉU, nunca apagando a luz para mascarar)
  const HORA = { madrugada: 'crepusculo', nove: 'manha', meio: 'campo', tres: 'campo', cinco: 'porDoSol', noite: 'noiteL' };
  // [144 · regras 15/160] a luz é de cada LUGAR e HORA, igual em todos os planos daquele lugar e hora. A VINHA (o campo aberto, a terra arada escura e a copa verde) tem a
  //   exposição do campo aberto (EXP_VINHA) em TODAS as horas — o mesmo ajuste nos planos de madrugada, de tarde e de noite: nunca um plano só
  const EXP_VINHA = 1.3;
  const hora = (h, vinha = h === 'noite', kn = 1) => { if (h === 'noite' && kn < 1) { if (kn < 1 / 3) amb('cinco144', 'crepusculo', 3 * kn); else if (kn < 2 / 3) amb('crepusculo', 'azul144', 3 * kn - 1); else amb('azul144', 'noite144', 3 * kn - 2); L = AMB.noite144.luz; } else if (h === 'madrugada') amb('ceuN', 'crepusculo', 0.6); else if (h === 'cinco') amb('campo', 'porDoSol', 0.8); else amb(h === 'noite' ? 'noite144' : HORA[h]); semNevoa();
    if (vinha) { hemi.intensity *= EXP_VINHA; key.intensity *= EXP_VINHA; }
    if (h === 'noite') noiteCena144(kn, true);
    _hora144 = { h, top: skyMat.uniforms.top.value.clone(), hor: skyMat.uniforms.hor.value.clone() }; };   // a marca da HORA (regra HR da auditoria144)
  // o DONO e os que esperam na praça (o par se olha: regra 35)
  const roda = (LL, p = {}, base = {}) => { for (const k of Object.keys(LL)) P_(k, ...LL[k], { e: 'serenoN', ...base, ...(p[k] || {}) }); };
  // andar em LINHA RETA de A a B no intervalo T, a passo constante (o passo desenhado só enquanto anda: ≥ 0,5 m/s, nunca o "passo parado")
  const linA = (T, A, B) => { const k = clamp((t - T[0]) / (T[1] - T[0])); return [lerp(A[0], B[0], k), lerp(A[1], B[1], k), t > T[0] && t < T[1]]; };
  // quem ENTRA pela borda: fora do _foco (e com a fatia permitida, _entra) SÓ enquanto ainda não está inteiro no quadro; inteiro, volta ao _foco e a fatia volta a ser ERRO
  const entra = (k, x, z) => { if (dentroX(k, x, z)) return true; _foco = _foco.filter(q => q !== k); _entra = { ks: [k], ate: t + 1 }; return false; };
  // a pilha de moedas na palma esquerda do administrador (as três moedas sobrepostas, diante do peito) — o mesmo braço de quem segura a moeda (o cotovelo para fora)
  const pilhaAdm = (n = 3, sd = 1) => { const H = maoW('adm', sd), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), R0 = camR(), P = naFrente(H, ['adm']);
    for (let i = 0; i < n; i++) { ancora(MOEDAS144[9 + i], ...MOEDA_GRIP, P.clone().addScaledVector(U0, MOEDA_DV - 0.005 + 0.035 * i).addScaledVector(R0, (i - 1) * 0.03), L); _moedas144.push({ A: MOEDAS144[9 + i], k: 'adm', sd }); }
    segura('moedas', 'adm', sd, H, COR_MOEDA); };
  // a FILA à noite (os que ainda não receberam, fora do quadro à direita, cada um a 1,2 m: nenhum fatiado na borda)
  const fila = (ks, i0 = 0) => ks.forEach((k, i) => P_(k, ...filaPos(i0 + i), { e: 'serenoN', look: -0.4, ...SOLTO_O }));
  const subeDesce = (T) => ease(t, T[0], T[1]) * (1 - ease(t, T[2], T[3]));   // um gesto que sobe na palavra e desce antes do corte
  const E18 = [PAGA[0] + 0.7, PAGA[1] + 0.3];   // 18/22: quem recebeu dá um passo para a direita, para olhar a moeda (longe do administrador: o close não fatia ninguém)

  // [144 rev 2] a NOITE depois do pagamento (20–25, nos planos ABERTOS; nos closes 18/21/22/24 só quem está no foco, como nos closes do dia): todos no lugar de espera, cada um com a SUA moeda na palma (quem está no quadro inteiro, quem não cabe inteiro fora):
  //   o dono em VD, o administrador em AD, a1 em A1F (depois da queixa), a2 em L2, e1 em G1, e2 em G2 — quem o plano já desenhou (ja) não é posto de novo
  const noiteResto = ja => { const tarde = t >= T23B; const P0 = { dono: [VD, { look: 0.45, cabeca: 2, ...SOLTO_O }], adm: [t >= 51.2 ? AD2 : AD, { look: 0.45, ...SOLTO_O }], a1: [A1F, { look: -0.45, ...CONCHA_E144 }, 1, -1],
      a2: [A2F, { look: -0.45, ...A2_MOEDA }, 2, 1], e1: [tarde ? G1B : G1, { e: 'alegre', look: -0.45, ...CONCHA_E144 }, 0, -1], e2: [tarde ? G2B : G2, { e: 'alegre', look: -0.45, ...CONCHA_E144 }, 3, -1] };
    for (const [k, [Pp, po, im, sd]] of Object.entries(P0)) { if (ja.includes(k)) continue; P_(k, ...Pp, { e: 'serenoN', ...po }); if (im !== undefined) moedaNaMao(im, k, sd, L); } };
  // a palma que APONTA um alvo (regra 173): a mão na LINHA do ombro ao alvo NA TELA (o ponto do cartão onde o raio da câmera ao alvo o atravessa), o braço quase esticado
  const apontaPara = (k, sd, Wp) => { const sh = bracoPos(SOLTO_O, sd).sh, [u, v] = uvVis(k, Wp), dx = u - sh[0], dy = v - sh[1], n = Math.hypot(dx, dy) || 1;
    return { ...SOLTO_O, ...ikBaixo(sd, sh[0] + dx / n * 205, sh[1] + dy / n * 205), concha: sd < 0 ? 'e' : 'd' }; };

  if (t < 3.75) {
    // ——— 01 · "o dono da vinha tá de boa com o negócio dele, aí de madrugada ele resolve sair": a VINHA de MADRUGADA (o céu azul-escuro com a barra rosada no horizonte),
    //      câmera FIXA; o DONO, homem comum, na boca de um corredor (as fileiras de videiras com os cachos dos dois lados, sumindo no fundo); olha a vinha e, em "resolve
    //      sair", SAI andando para a direita (≥ 1/3 da largura: regra 38) ———
    _cena = '01 vinha'; _foco = ['dono']; _alt = 0.30; _fora = true;
    hora('madrugada', true);
    { const al = [V01[0] + 0.75, 1.0, V01[1]]; camAt(pos(al, -16, 8.6, 1.2), al, 36); }
    const [x, z, anda] = linA(ANDA01, V01, V01b), kv = ease(t, 2.0, 2.4);
    P_('dono', x, z, { e: 'serenoN', look: lerp(lerp(-0.3, 0.05, ease(t, 0.8, 1.4)), 0.45, kv), cabeca: lerp(-2, 2, kv), ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}) });
    _partida = { dono: proj(x, 1.0, z)[0] };
  } else if (t < 5.6) {
    // ——— 02 · "pra contratar gente e já fecha logo:": a PRAÇA de madrugada, câmera FIXA; os PRIMEIROS (a1 e a2) esperam diante da parede, um de frente para o outro; o
    //      DONO entra pela esquerda andando (o mesmo sentido do 01) e para diante deles; eles se viram para ele ———
    _cena = '02 praca'; _foco = ['dono', 'a1', 'a2']; _alt = 0.25; _fora = true;
    hora('madrugada');
    { const al = [AX + 0.08, 0.95, PZ - 0.2], ky = ease(t, 3.75, 4.6), l = [al[0], lerp(1.75, al[1], ky), al[2]]; camAt(pos(al, 0, 9.0, 0.25), l, 36); }   // a câmera DESCE do céu da madrugada para a praça (o brilho casa com a vinha do 01)
    const [x, z, anda] = linA(ANDA02, [DN02, DNh[1]], DNh), kv = ease(t, 4.7, 5.1);
    P_('dono', x, z, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}) });
    entra('dono', x, z);
    roda(PRACA_A, { a1: { look: lerp(0.4, -0.45, kv), cabeca: lerp(2, -2, kv) }, a2: { look: -0.4, cabeca: -2 } });
    _grupo = { nome: 'os primeiros', ks: ['a1', 'a2'], n: 2, cabecas: true };
  } else if (t < 8.0) {
    // ——— 03 · "'um denário pelo dia, fechado?'": o CLOSE do DENÁRIO na palavra (regra 27: ≥ 10% da altura): a palma ESQUERDA do dono abre diante do peito com o disco
    //      dourado liso (sem letra nem rosto) e ele o mostra a a1 (fora do quadro, à direita); o rosto sereno logo acima; antes do corte a mão fecha sobre a moeda e desce ———
    //      (o close é do OBJETO: o dono passa das bordas de lado — ninguém no _foco; o topo da cabeça fica dentro: regra 109)
    _cena = '03 denario'; _foco = ['dono']; _alt = 0.40; _fora = true;
    hora('madrugada');
    { const al = [DNh[0], 1.3, DNh[1]]; camMove(t, 5.6, 8.0, pos(al, 18, 2.5, 0.3), pos(al, 16, 2.5, 0.3), al, al, 36); }   // o dono INTEIRO na largura (nada fatiado) e a moeda a ≥ 5% da borda (MB), ≥ 10% da altura
    const km = ease(t, MOEDA03[0], MOEDA03[1]) * (1 - ease(t, MOEDA03b[0], MOEDA03b[1]));
    P_('dono', ...DNh, { e: t < 6.13 ? 'serenoN' : fN(6.13, 7.55), look: 0.45, cabeca: 2, ...SOLTO_O, ...(km > 0 ? { armL: sobeMoeda(km).armL, bendL: sobeMoeda(km).bendL } : {}), ...(km > 0.85 ? { concha: 'e' } : {}) });
    if (km > 0.85) { moedaNaMao(0, 'dono', -1, L); _obj = ['o denário', [MOEDAS144[0].m]]; _objMin = 0.10; }
  } else if (t < 10.55) {
    // ——— 04 · "e o pessoal: 'fechado' e vai. ele volta": o DONO e os primeiros; a mão do dono e a de a1 se encontram no meio e se APERTAM em "fechado" (os cotovelos
    //      baixos e dobrados); a1 responde sorrindo e, em "vai", a1 e a2 se viram e saem andando para a direita (para a vinha) ———
    _cena = '04 fechado'; _foco = ['dono', 'a1', 'a2']; _alt = 0.25; _fora = true;
    hora('madrugada');
    const al = [AX + 0.2, 0.95, PZ - 0.2]; camMove(t, 8.0, 10.55, pos(al, -10, 9.2, 0.25), pos(al, -9, 9.0, 0.25), al, al, 36);
    const [x1, z1, anda] = linA(VAI04, P1, [P1[0] + 0.33, P1[1]]), [x2, z2] = linA(VAI04, P2, [P2[0] + 0.33, P2[1]]);
    poe('dono', ...DNh); poe('a1', x1, z1);
    const M = V3((DNh[0] + P1[0]) / 2, (1000 - 560) * 0.002, PZ + 0.02), Ap = aperto144(t, 'dono', 1, 'a1', -1, M, ...APERTO);
    const kv = ease(t, VAI04[0] - 0.15, VAI04[0] + 0.2);
    P_('dono', ...DNh, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...Ap.a, aceno: pulsoAc(t, [9.0], 4) });
    P_('a1', x1, z1, { e: t < 8.94 ? 'serenoN' : fA(8.94, 9.54), look: lerp(-0.45, 0.45, kv), cabeca: lerp(-2, 2, kv), ...SOLTO_O, ...Ap.b, aceno: pulsoAc(t, [9.0], 4), ...(anda ? passo(t, 6.5) : {}) });
    P_('a2', x2, z2, { e: t < 9.2 ? 'serenoN' : 'alegre', look: lerp(-0.45, 0.45, kv), cabeca: lerp(-2, 2, kv), aceno: pulsoAc(t, [9.1], 4), ...SOLTO_O, ...(anda ? passo(t + 0.2, 6.5) : {}) });
    if (Ap.junto) _aperto = { a: 'dono', sa: 1, b: 'a1', sb: -1, M: Ap.M };
    if (t > APERTO[0] && t < APERTO[3]) _toques.push(['dono', 'a1']);
    _grupo = { nome: 'os primeiros', ks: ['a1', 'a2'], n: 2, cabecas: true };
  } else if (t < 11.5) {
    // ——— 05 · "lá pras nove,": a PRAÇA às NOVE (o céu azul da manhã), câmera FIXA; os das NOVE (b1 e b2) PARADOS diante da parede, o rosto baixo; o DONO volta, entrando
    //      pela esquerda ———
    _cena = '05 volta'; _foco = ['dono', 'b1', 'b2']; _alt = 0.25; _fora = true;
    hora('nove');
    { const al = [AX - 0.06, 0.95, PZ - 0.2]; camAt(pos(al, 0, 9.8, 0.25), al, 36); }
    const [x, z, anda] = linA(ANDA05, [DN05, DN[1]], DN);
    P_('dono', x, z, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}) });
    entra('dono', x, z);
    roda(PRACA_B, { b1: { look: 0.35, cabeca: 4, queixo: 0.25 }, b2: { look: -0.25, queixo: 0.2 } });   // (b1 PARADO, o rosto para longe e baixo: o Q1 do 06 começa aqui igual)
    _grupo = { nome: 'os das nove', ks: ['b1', 'b2'], n: 2, cabecas: true };
  } else if (t < 13.05) {
    // ——— 06 · "vê mais gente parada na praça": os das NOVE de perto, pela direita: PARADOS, sem trabalho (os braços caídos, o rosto baixo); levantam o rosto para o dono ———
    _cena = '06 parados'; _foco = ['b1', 'b2']; _alt = 0.30; _fora = true;
    hora('nove');
    { const al = [AX + 0.66, 1.1, PZ - 0.2]; camMove(t, 11.5, 13.05, pos(al, 10, 6.8, 0.1), pos(al, 8, 6.6, 0.1), al, al, 36); }
    const kl = ease(t, 12.35, 12.75);
    roda(PRACA_B, { b1: { look: lerp(0.35, -0.45, kl), cabeca: lerp(4, -2, kl), queixo: 0.25 * (1 - kl) }, b2: { look: lerp(-0.25, -0.45, kl), queixo: 0.2 * (1 - kl) } });
    _parados = { ks: ['b1', 'b2'] };
    if (t < 12.35) _quieto = { k: 'b1', longe: 1 };   // (Q1 de 137: b1 PARADO, sem trabalho — não fala, as mãos soltas, o rosto para longe e baixo — até levantar o rosto para o dono)
    _grupo = { nome: 'os das nove', ks: ['b1', 'b2'], n: 2, cabecas: true };
  } else if (t < 16.55) {
    // ——— 07 · "e manda: 'vai pra minha vinha também, depois eu pago o que for justo'": o DONO e os das nove; a palma DIREITA APONTA a vinha, LONGE, à direita (regra 173),
    //      e depois se abre PARA CIMA para eles em "pago o que for justo" (regra 58); eles escutam e acenam ———
    _cena = '07 manda'; _foco = ['dono', 'b1', 'b2']; _alt = 0.25; _fora = true;
    hora('nove');
    { const al = [AX - 0.06, 1.0, PZ - 0.2]; camMove(t, 13.05, 16.55, pos(al, -6, 9.8, 0.25), pos(al, -4, 9.6, 0.25), al, al, 36); }
    const kl = ease(t, MANDA07[0], MANDA07[1]), kp = ease(t, MANDA07[2], MANDA07[3]);
    const AR = kp > 0 ? reta(LONGE_D144, VOCE_D, kp) : vai(LONGE_D144, kl);
    P_('dono', ...DN, { e: t < 13.81 ? 'serenoN' : fN(13.81, 16.35), look: 0.45, cabeca: 2, ...SOLTO_O, armR: AR.armR, bendR: AR.bendR, ...((kl > 0.85 || kp > 0) ? { concha: 'd' } : {}) });
    roda(PRACA_B, { b1: { look: -0.45, cabeca: -2, aceno: pulsoAc(t, [16.0], 5) }, b2: { look: -0.45, aceno: pulsoAc(t, [16.1], 5) } });
    if (kl > 0.85 && kp < 0.15) _manda144 = { k: 'dono', sd: 1 };
    _grupo = { nome: 'os das nove', ks: ['b1', 'b2'], n: 2, cabecas: true };
  } else if (t < 18.55) {
    // ——— 08 · "e eles vão sem nem discutir muito.": câmera FIXA; os das NOVE ANDAM para a direita (para a vinha), ≥ 1/3 da largura (regra 38); o dono ficou à esquerda,
    //      fora do quadro ———
    _cena = '08 vao'; _foco = ['b1', 'b2']; _alt = 0.25; _fora = true;
    hora('nove');
    { const al = [AX + 1.22, 0.95, PZ - 0.2]; camAt(pos(al, 0, 9.6, 0.25), al, 36); }
    const [x1, z1, anda] = linA(VAO08, P1, [P1[0] + VAO_D, P1[1]]), [x2, z2] = linA(VAO08, P2, [P2[0] + VAO_D, P2[1]]);
    P_('b1', x1, z1, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}) });
    P_('b2', x2, z2, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...(anda ? passo(t + 0.1, 6.5) : {}) });
    _partida = { b1: proj(x1, 1.0, z1)[0] };
    _grupo = { nome: 'os das nove', ks: ['b1', 'b2'], n: 2, cabecas: true };
  } else if (t < 20.75) {
    // ——— 09 · "ao meio-dia e às três ele repete a mesma coisa,": a PRAÇA ao MEIO-DIA (o céu azul mais forte); o dono e c1; ele REPETE o gesto (a palma para a vinha) ———
    _cena = '09 repete'; _foco = ['dono', 'c1']; _alt = 0.30; _fora = true;
    hora('meio');
    { const al = [AX - 0.33, 1.75, PZ - 0.05]; camMove(t, 18.55, 20.75, pos(al, 8, 5.7, -0.45), pos(al, 6, 5.55, -0.45), al, al, 36); }   // câmera à altura do peito: a linha do muro passa ACIMA das cabeças (regra 109)
    const kl = subeDesce(MANDA09);
    P_('dono', ...DNh, { e: t < 19.9 ? 'serenoN' : fN(19.9, 20.7), look: 0.45, cabeca: 2, ...SOLTO_O, ...umB(LONGE_D144, kl, 1) });
    P_('c1', ...PRACA_C.c1, { e: 'serenoN', look: -0.45, cabeca: -2, aceno: pulsoAc(t, [20.3], 5), ...SOLTO_O });
    if (kl > 0.85) _manda144 = { k: 'dono', sd: 1 };
  } else if (t < 24.8) {
    // ——— 10 · "tipo assim, só catando quem tá sobrando e colocando pra trabalhar.": a VINHA às TRÊS (a luz mais quente da tarde), câmera FIXA; o DONO entra pela esquerda
    //      trazendo c2 pela frente das fileiras; c2 entra num corredor, ao lado de um pé; em "colocando" o dono mostra o pé com a palma e, em "trabalhar", c2 põe a mão no
    //      CACHO (à altura do peito) ———
    _cena = '10 trabalhar'; _foco = ['dono', 'c2']; _alt = 0.25; _fora = true;
    hora('tres', true);   // (as três: a luz ainda de DIA na vinha)
    { const al = [VX - 1.5, 1.0, 3.3]; camAt(pos(al, -6, 8.8, 0.3), al, 36); }   // câmera FIXA na vinha (o brilho já casa com o meio-dia do 09: 137 → 132)
    const [xd, zd, andaD] = linA(ANDA10, ...TARDE_DN);
    const kc = clamp((t - ANDA10[0]) / (ANDA10[1] - ANDA10[0])), meio = [TARDE_C2[1][0], TARDE_C2[0][1]];   // c2 anda pela frente da fileira e entra no corredor (sem atravessar as copas)
    const [xc, zc] = kc < 0.72 ? [lerp(TARDE_C2[0][0], meio[0], kc / 0.72), meio[1]] : [meio[0], lerp(meio[1], TARDE_C2[1][1], (kc - 0.72) / 0.28)], andaC = t > ANDA10[0] && t < ANDA10[1];
    const kp = subeDesce(POE10), kh = ease(t, ...COLHE10);
    P_('dono', xd, zd, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...(andaD ? passo(t, 6.5) : {}), ...umB(VOCE_D, kp, 1) });
    poe('c2', xc, zc); const C = cachoPerto(xc + 0.57, zc).clone().add(V3(0, 0.02, 0));
    P_('c2', xc, zc, { e: 'serenoN', look: kc < 0.72 ? 0.4 : lerp(0.1, 0.45, kh), ...SOLTO_O, ...(andaC ? passo(t + 0.15, 6.5) : {}), ...umB({ ...SOLTO_O, ...ikBaixo(1, ...uvVis('c2', C)) }, kh, 1) });
    entra('dono', xd, zd); entra('c2', xc, zc);
    _partida = { dono: proj(xd, 1.0, zd)[0] };
  } else if (t < 28.45) {
    // ——— 11 · "aí quase cinco da tarde ele encontra uns que ainda tão lá e solta:": a PRAÇA às CINCO (o céu do fim da tarde, laranja no horizonte), câmera FIXA; os
    //      ÚLTIMOS (e1 e e2), cansados de esperar (o rosto baixo, tristes); o DONO entra pela esquerda e os ENCONTRA; eles erguem o rosto ———
    _cena = '11 cinco'; _foco = ['dono', 'e1', 'e2']; _alt = 0.25; _fora = true;
    hora('cinco');
    { const al = [AX - 0.06, 0.95, PZ - 0.2]; camAt(pos(al, 4, 9.8, 0.25), al, 36); }
    const [x, z, anda] = linA(ANDA11, [DN11, DN[1]], DN), kl = ease(t, 26.6, 27.0);
    P_('dono', x, z, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}) });
    entra('dono', x, z);
    roda(PRACA_E, { e1: { e: 'sad', look: lerp(0.3, -0.45, kl), cabeca: lerp(2, -2, kl), queixo: 0.25 * (1 - kl) }, e2: { e: 'sad', look: lerp(-0.3, -0.45, kl), queixo: 0.3 * (1 - kl) } });
    _grupo = { nome: 'os últimos', ks: ['e1', 'e2'], n: 2, cabecas: true };
    _sol = { ks: ['e1'] };   // (S1 de 137: o céu das cinco acima da cabeça MEDIDO no pixel: quente e com cor)
  } else if (t < 30.45) {
    // ——— 12 · "'como assim vocês tão aqui o dia todo?'": o DONO de perto, a pergunta com as sobrancelhas erguidas (nunca raiva) e a palma DIREITA para cima, para eles ———
    _cena = '12 voces'; _foco = ['dono']; _alt = 0.40; _fora = true;
    hora('cinco');
    { const al = [DN[0] - 0.02, 1.15, DN[1]]; camMove(t, 28.45, 30.45, pos(al, -10, 3.9, 0.05), pos(al, -8, 3.8, 0.05), al, al, 36); }
    const kv = ease(t, ...VOCES12);
    P_('dono', ...DN, { e: t < 28.58 ? 'serenoN' : fP(28.58, 30.33), look: 0.45, cabeca: 2, ...SOLTO_O, ...umB(VOCE_D, kv, 1) });
  } else if (t < 32.45) {
    // ——— 13 · "e eles: 'ninguém contratou'": os ÚLTIMOS de perto, pela direita; e1 responde, triste, com a palma aberta para cima à altura do peito; e2 concorda ———
    _cena = '13 ninguem'; _foco = ['e1', 'e2']; _alt = 0.30; _fora = true;
    hora('cinco');
    { const al = [AX + 0.66, 1.1, PZ - 0.2]; camMove(t, 30.45, 32.45, pos(al, -10, 6.8, 0.1), pos(al, -8, 6.6, 0.1), al, al, 36); }
    const kp = subeDesce(NINGUEM13);
    roda(PRACA_E, { e1: { e: t < 31.56 ? 'sad' : fT(31.56, 32.21), look: -0.45, cabeca: -2, ...umB(FALA_PD, kp, 1) }, e2: { e: 'sad', look: -0.45, aceno: pulsoAc(t, [32.0], 4) } });
    _grupo = { nome: 'os últimos', ks: ['e1', 'e2'], n: 2, cabecas: true };
  } else if (t < 35.1) {
    // ——— 14 · "e ele: 'então vai pra vinha também'.": o DONO e os últimos; a palma DIREITA aponta a vinha, LONGE (regra 173); o rosto deles se ABRE (sorriso, de olhos abertos) ———
    _cena = '14 vinha tambem'; _foco = ['dono', 'e1', 'e2']; _alt = 0.25; _fora = true;
    hora('cinco');
    { const al = [AX - 0.06, 1.0, PZ - 0.2], ky = ease(t, 34.6, 35.1), l = [al[0], lerp(al[1], 2.15, ky), al[2]]; camMove(t, 32.45, 35.1, pos(al, -6, 9.8, 0.25), pos(al, -4, 9.6, 0.25), l, l, 36); }   // no fim a câmera SOBE para o céu do fim da tarde (a hora passa no céu: corta para a noite)
    const kl = subeDesce(MANDA14), ks = ease(t, ...ALEGRA14);
    P_('dono', ...DN, { e: t < 33.56 ? 'serenoN' : fN(33.56, 34.95), look: 0.45, cabeca: 2, ...SOLTO_O, ...umB(LONGE_D144, kl, 1) });
    const ef = () => ks < 0.5 ? (ks > 0.01 ? 'serenoN' : 'sad') : 'alegre';
    roda(PRACA_E, { e1: { e: ef(), look: -0.45, cabeca: -2 }, e2: { e: ef(), look: -0.45 } });
    if (kl > 0.85) _manda144 = { k: 'dono', sd: 1 };
    _grupo = { nome: 'os últimos', ks: ['e1', 'e2'], n: 2, cabecas: true };
    _sol = { ks: ['dono'] };
  } else if (t < 37.5) {
    // ——— 15 · "de noite ele vira pro administrador e fala": a VINHA de NOITE (o céu azul-noite, a luz fria e baixa); a câmera DESCE do céu (onde o 14 terminou: o brilho
    //      passa em rampa, regra 15) para o DONO e o ADMINISTRADOR (a pilha de moedas na palma); o dono VIRA o rosto para ele em "vira" e fala, sério e calmo. Os
    //      trabalhadores ainda não chegaram da vinha (a fila se forma no 16) ———
    _cena = '15 noite'; _foco = ['dono', 'adm']; _alt = 0.30; _fora = true;
    hora('noite', true, lerp(NOITE15[0], 1, clamp((t - NOITE15[1]) / (NOITE15[2] - NOITE15[1]))));   // a noite CAI no começo do plano (o pôr do sol do plano 14 escurece até a noite, sem salto de brilho)
    { const al = [(VD[0] + AD[0]) / 2, 1.1, (VD[1] + AD[1]) / 2], km = clamp((t - 35.1) / 2.4), l = al;
      camAt(pos(al, lerp(-28, -27, km), lerp(CAM15D[0], CAM15D[1], km), 0.15), [al[0] + CAM15D[2], al[1], al[2]], 36); }
    const kv = ease(t, ...VIRA15);
    P_('dono', ...VD, { e: t < 37.15 ? 'serenoN' : fN(37.15, 37.5), look: lerp(-0.2, 0.45, kv), cabeca: lerp(-2, 2, kv), ...SOLTO_O });
    P_('adm', ...AD, { e: 'serenoN', look: lerp(0.1, -0.45, ease(t, 36.3, 36.7)), ...SOLTO_O, armL: ADM_PILHA_E.armL, bendL: ADM_PILHA_E.bendL, concha: 'e' });
    pilhaAdm(3, -1);
  } else if (t < 38.55) {
    // ——— 16 · "pra pagar todo mundo": a FILA inteira vista de longe e do alto (o plano que SITUA: regra 7 — o pagamento acontece no 16b): o administrador com a pilha de
    //      moedas na palma e a fila em DIAGONAL atrás do lugar de pagar, cada um atrás do outro (e1, e2, a2, a1: começando pelos últimos); o dono, à parte, inteiro fora ———
    _cena = '16 fila'; _foco = ['adm', ...FILA]; _alt = 0.18; _fora = true;
    hora('noite');
    { const al = [VX + 1.08, 1.25, 5.58]; camMove(t, 37.5, 38.55, pos(al, 2.97, 15.75, 0.77), pos(al, 2.6, 15.7, 0.77), al, al, 30); }   // [rev 4] de longe e à altura dos olhos: a fila inteira e a faixa de céu da noite
    P_('dono', ...VD, { e: t < 37.61 ? 'serenoN' : fN(37.61, 38.5), look: 0.45, cabeca: 2, ...SOLTO_O });
    P_('adm', ...AD, { e: 'serenoN', look: 0.45, ...SOLTO_O, armL: ADM_PILHA_E.armL, bendL: ADM_PILHA_E.bendL, concha: 'e' });
    pilhaAdm(3, -1);
    FILA.forEach((k, i) => P_(k, ...filaPos(i), { e: 'serenoN', look: -0.45, cabeca: -2, ...SOLTO_O }));
    _fila144 = { ks: [...FILA] };
    _grupo = { nome: 'todo mundo (a fila)', ks: [...FILA], n: 4, cabecas: true };
  } else if (t < 40.0) {
    // ——— 16b · "começando pelos últimos,": o ADMINISTRADOR paga e1 — o primeiro da fila, um dos ÚLTIMOS — NA MÃO em "últimos": a direita tira a moeda da pilha (na palma
    //      esquerda) e a leva até a palma dele; e2, o seguinte, espera logo atrás ———
    _cena = '16b paga'; _foco = ['adm', 'e1', 'e2']; _alt = 0.25; _fora = true;
    hora('noite');
    { const al = [VX + CAM16B[0], CAM16B[1], CAM16B[2]]; camMove(t, 38.55, 40.0, pos(al, CAM16B[3], CAM16B[4], CAM16B[5]), pos(al, CAM16B[3] + 0.5, CAM16B[4] - 0.05, CAM16B[5]), al, al, 36); }
    P_('dono', ...VD, { e: fN(38.55, 39.91), look: 0.45, cabeca: 2, ...SOLTO_O });
    poe('adm', ...AD); poe('e1', ...filaPos(0));
    const M = V3((AD[0] + PAGA[0]) / 2, (1000 - 505) * 0.002, PAGA[1]), E = paga144(t, 'adm', 1, 'e1', -1, M, ...PAGA16, 0, L, SOLTO_O);
    P_('adm', ...AD, { e: 'serenoN', look: 0.45, ...SOLTO_O, armL: ADM_PILHA_E.armL, bendL: ADM_PILHA_E.bendL, concha: 'e', ...E.a, segura: t < PAGA16[1] });
    P_('e1', ...filaPos(0), { e: t < PAGA16[1] + 0.15 ? 'serenoN' : 'alegre', look: -0.45, cabeca: -2, ...SOLTO_O, ...E.b, segura: t >= PAGA16[1] });
    FILA.slice(1).forEach((k, i) => P_(k, ...filaPos(i === 0 ? 1 : i + FILA_FOLGA), { e: 'serenoN', look: -0.45, cabeca: -2, ...SOLTO_O }));   // [rev 4] a2 e a1 esperam mais atrás (fora do quadro do 16b)
    pilhaAdm(3, -1);
    if (t >= PAGA16[0]) { const dono = t < PAGA16[1] ? 'adm' : 'e1', sd = t < PAGA16[1] ? 1 : -1, A = moedaNaMao(0, dono, sd, L, ['adm', 'e1']);
      if (t < PAGA16[1] + 0.3) _dar = { nome: 'moeda', obj: A.m, destino: naFrente(maoW('e1', -1), ['adm', 'e1']).addScaledVector(V3(0, 1, 0).applyQuaternion(cam.quaternion), MOEDA_DV), palavra: PAGA16[1], desde: PAGA16[0] + 0.05, dono, recebe: 'e1', alt: altMoeda(A) }; }
    _paga144 = { de: 'adm', para: 'e1', sa: 1, sb: -1, tP: PAGA16[1] };
    _grupo = { nome: 'os últimos', ks: ['e1', 'e2'], n: 2, cabecas: true };
  } else if (t < 41.7) {
    // ——— 17 · "e do nada os das cinco recebem": e1 já pago deu um passo à frente e segura a SUA moeda na palma; o administrador paga e2 NA MÃO em "recebem" (a mesma moeda
    //      de todos); a fila andou (a2 e a1 atrás, fora do quadro) ———
    _cena = '17 recebem'; _foco = ['adm', 'e1', 'e2']; _alt = 0.30; _fora = true;   // [rev 2] três no quadro (e1 citado em "os das cinco"): 0,40 não cabe com três (medido: 0,33 no melhor)
    hora('noite');
    { const al = [VX - 0.42, 1.21, 6.41]; camMove(t, 40.0, 41.7, pos(al, 0.52, 7.36, 0.18), pos(al, 0.1, 7.4, 0.18), al, al, 36); }   // [rev 4] à altura dos olhos: a faixa de céu da noite no alto
    P_('dono', ...VD, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O });
    poe('adm', ...AD); poe('e2', ...PAGA);
    const M = V3((AD[0] + PAGA[0]) / 2, (1000 - 505) * 0.002, PAGA[1]), E = paga144(t, 'adm', 1, 'e2', -1, M, ...PAGA17, 3, L, SOLTO_O);
    P_('adm', ...AD, { e: 'serenoN', look: 0.45, ...SOLTO_O, armL: ADM_PILHA_E.armL, bendL: ADM_PILHA_E.bendL, concha: 'e', ...E.a, segura: t < PAGA17[1] });
    P_('e2', ...PAGA, { e: t < PAGA17[1] + 0.15 ? 'serenoN' : 'alegre', look: -0.45, cabeca: -2, ...SOLTO_O, ...E.b, segura: t >= PAGA17[1] });
    P_('e1', ...E1P, { e: 'alegre', look: lerp(-0.1, -0.45, ease(t, 40.6, 41.0)), queixo: 0.1, ...CONCHA_E144 }); moedaNaMao(0, 'e1', -1, L);
    if (!SO17) { P_('a2', ...filaPos(1 + FILA_FOLGA), { e: 'serenoN', look: -0.45, ...SOLTO_O }); P_('a1', ...filaPos(2 + FILA_FOLGA), { e: 'serenoN', look: -0.45, ...SOLTO_O }); }
    pilhaAdm(2, -1);
    if (t >= PAGA17[0]) { const dono = t < PAGA17[1] ? 'adm' : 'e2', sd = t < PAGA17[1] ? 1 : -1, A = moedaNaMao(3, dono, sd, L, ['adm', 'e2']);
      if (t < PAGA17[1] + 0.3) _dar = { nome: 'moeda', obj: A.m, destino: naFrente(maoW('e2', -1), ['adm', 'e2']).addScaledVector(V3(0, 1, 0).applyQuaternion(cam.quaternion), MOEDA_DV), palavra: PAGA17[1], desde: PAGA17[0] + 0.05, dono, recebe: 'e2', alt: altMoeda(A) }; }
    _paga144 = { de: 'adm', para: 'e2', sa: 1, sb: -1, tP: PAGA17[1] };
    _grupo = { nome: 'os das cinco', ks: ['e1', 'e2'], n: 2, cabecas: true };
  } else if (t < 43.05) {
    // ——— 18 · "um denário inteiro.": o CLOSE do DENÁRIO na palma de e1 (≥ 10% da altura: regra 27), diante do peito, ISOLADO (ninguém a menos de 0,9 m dele); ele olha a
    //      moeda e sorri, surpreso de alegria ———
    _cena = '18 inteiro'; _foco = ['e1']; _alt = 0.40; _fora = true;
    hora('noite');
    { const al = [E1P[0], 1.3, E1P[1]]; camMove(t, 41.7, 43.05, pos(al, 14, 2.5, 0.3), pos(al, 12, 2.5, 0.3), al, al, 36); }
    P_('e1', ...E1P, { e: 'alegre', look: lerp(-0.1, -0.3, ease(t, 42.4, 42.8)), queixo: 0.12, ...CONCHA_E144 });
    moedaNaMao(0, 'e1', -1, L); _obj = ['o denário', [MOEDAS144[0].m]]; _objMin = 0.10;
  } else if (t < 44.5) {
    // ——— 19 · "os primeiros ficam tipo:": os PRIMEIROS recebem AO MESMO TEMPO, um de cada lado: o administrador paga com as DUAS mãos (a esquerda na palma de a2, a direita
    //      na de a1) — a MESMA moeda de todos; as sobrancelhas de a1 sobem: esperava mais ———
    _cena = '19 primeiros'; _foco = ['adm', 'a1', 'a2']; _alt = 0.30; _fora = true;   // [rev 2] três no quadro (os dois pagos ao mesmo tempo): 0,40 não cabe com três (medido: 0,33)
    hora('noite');
    { const al = [VX - 0.47, 1.15, 6.32]; camMove(t, 43.05, 44.5, pos(al, -11.18, 7.45, 0.47), pos(al, -11.4, 7.48, 0.47), al, al, 36); }
    poe('adm', ...AD); poe('a1', ...PAGA); poe('a2', ...L2);
    const M1 = V3((AD[0] + PAGA[0]) / 2, (1000 - 555) * 0.002, PAGA[1]), M2 = V3((AD[0] + L2[0]) / 2, (1000 - 555) * 0.002, L2[1]);
    const E1 = paga144(t, 'adm', 1, 'a1', -1, M1, ...PAGA19, 1, L, SOLTO_O), E2 = paga144(t, 'adm', -1, 'a2', 1, M2, ...PAGA19, 2, L, SOLTO_O);
    P_('adm', ...AD, { e: 'serenoN', look: lerp(-0.2, 0.2, ease(t, 43.9, 44.3)), ...SOLTO_O, ...E1.a, ...E2.a, segura: t < PAGA19[1] });
    P_('a1', ...PAGA, { e: t < PAGA19[1] + 0.15 ? 'serenoN' : 'perplexo', look: -0.45, cabeca: -2, ...SOLTO_O, ...E1.b, segura: t >= PAGA19[1] });
    P_('a2', ...L2, { e: t < PAGA19[1] + 0.25 ? 'serenoN' : 'perplexo', look: 0.45, cabeca: 2, ...SOLTO_O, ...E2.b, segura: t >= PAGA19[1] });
    P_('e1', ...G1, { e: 'alegre', look: -0.3, ...CONCHA_E144 }); moedaNaMao(0, 'e1', -1, L);
    P_('e2', ...G2, { e: 'alegre', look: -0.3, ...CONCHA_E144 }); moedaNaMao(3, 'e2', -1, L);
    P_('dono', ...VD, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O });
    if (t >= PAGA19[0]) { const dono = t < PAGA19[1] ? 'adm' : 'a1', sd = t < PAGA19[1] ? 1 : -1, A = moedaNaMao(1, dono, sd, L, ['adm', 'a1']);
      moedaNaMao(2, t < PAGA19[1] ? 'adm' : 'a2', t < PAGA19[1] ? -1 : 1, L, ['adm', 'a2']);
      if (t < PAGA19[1] + 0.3) _dar = { nome: 'moeda', obj: A.m, destino: naFrente(maoW('a1', -1), ['adm', 'a1']).addScaledVector(V3(0, 1, 0).applyQuaternion(cam.quaternion), MOEDA_DV), palavra: PAGA19[1], desde: PAGA19[0] + 0.05, dono, recebe: 'a1', alt: altMoeda(A) }; }
    _paga144 = [{ de: 'adm', para: 'a1', sa: 1, sb: -1, tP: PAGA19[1] }, { de: 'adm', para: 'a2', sa: -1, sb: 1, tP: PAGA19[1] }];
    _grupo = { nome: 'os primeiros', ks: ['a1', 'a2'], n: 2, cabecas: true };
  } else if (t < 46.95) {
    // ——— 20 · "'pera, a gente aguentou o dia e o calor,": a QUEIXA. a1 dá dois passos à frente, VIRADO para o administrador, e ESTENDE para ele a palma com a moeda (o
    //      "só isto?"), o rosto AFLITO (as sobrancelhas de dentro erguidas, a boca falaN: queixa, nunca raiva); recolhe a moeda ao peito antes do corte ———
    _cena = '20 queixa'; _foco = ['a1', 'adm']; _alt = 0.25; _fora = true;
    hora('noite');
    { const al = [VX + CAM20[0], CAM20[1], CAM20[2]]; camMove(t, 44.5, 46.95, pos(al, CAM20[3], CAM20[4], CAM20[5]), pos(al, CAM20[3] + 0.4, CAM20[4] - 0.04, CAM20[5]), al, al, 36); }
    const [x, z, anda] = linA(PASSO20, PAGA, A1F), kE = subeDesce(ESTENDE20);
    P_('adm', ...AD, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O });
    P_('e1', ...G1, { e: 'alegre', look: -0.45, cabeca: -2, ...CONCHA_E144 }); moedaNaMao(0, 'e1', -1, L);
    P_('e2', ...G2, { e: 'alegre', look: -0.45, cabeca: -2, ...CONCHA_E144 }); moedaNaMao(3, 'e2', -1, L);
    P_('a2', ...L2, { e: 'perplexo', look: 0.45, cabeca: 2, aceno: pulsoAc(t, [46.4], 4), ...A2_MOEDA }); moedaNaMao(2, 'a2', 1, L);
    P_('dono', ...VD, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O });
    poe('a1', x, z);
    const ESTENDE = { ...SOLTO_O, ...ikBaixo(-1, 48, 525), concha: 'e' };   // a palma com a moeda ESTENDIDA para o administrador (à esquerda), à altura do peito
    const armsL = reta(t < ESTENDE20[1] ? MOEDA_E : MOEDA_EB, ESTENDE, kE);   // depois da queixa a moeda desce à cintura (o 20b aponta com a direita: as duas altas liam W)
    P_('a1', x, z, { e: t < 44.6 ? 'perplexo' : fala(t, 44.6, 46.92, 'falaAngustia', 'angustia'), look: -0.45, cabeca: -3, ...SOLTO_O, armL: armsL.armL, bendL: armsL.bendL, concha: 'e', ...(anda ? passo(t, 6.5) : {}) });
    moedaNaMao(1, 'a1', -1, L);
    _queixa = { k: 'a1', sd: -1, a: ESTENDE20[1], b: ESTENDE20[2], para: 'adm' };
  } else if (t < 48.35) {
    // ——— 20b · "e eles só uma hora',": a1, ainda aflito, aponta com a palma direita os das CINCO — e1 e e2, no mesmo quadro, com a moeda deles na mão (a mão na linha do
    //      ombro ao alvo, quase na horizontal: regra 173); desce antes do corte ———
    _cena = '20b eles'; _foco = ['a1', 'e1', 'e2']; _alt = 0.25; _fora = true;
    hora('noite');
    { const al = [VX + CAM20B[0], CAM20B[1], CAM20B[2]]; camMove(t, 46.95, 48.35, pos(al, CAM20B[3], CAM20B[4], CAM20B[5]), pos(al, CAM20B[3] - 0.5, CAM20B[4] + 0.06, CAM20B[5]), al, al, 36); }
    const kP = subeDesce(ELES20);
    P_('adm', ...AD, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O });
    P_('e1', ...G1, { e: 'alegre', look: -0.45, cabeca: -2, ...CONCHA_E144 }); moedaNaMao(0, 'e1', -1, L);
    P_('e2', ...G2, { e: 'alegre', look: -0.45, cabeca: -2, ...CONCHA_E144 }); moedaNaMao(3, 'e2', -1, L);
    P_('a2', ...L2, { e: 'perplexo', look: 0.45, cabeca: 2, ...A2_MOEDA }); moedaNaMao(2, 'a2', 1, L);
    P_('dono', ...VD, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O });
    poe('a1', ...A1F);
    let AP = SOLTO_O; if (kP > 0) { const F = rostoCartao('e1').add(rostoCartao('e2')).multiplyScalar(0.5); AP = apontaPara('a1', 1, F); }
    const armsR = reta(SOLTO_O, AP, kP);
    P_('a1', ...A1F, { e: fala(t, 46.95, 48.05, 'falaAngustia', 'angustia'), look: kP > 0.3 ? 0.45 : -0.2, cabeca: kP > 0.3 ? 2 : -2, ...MOEDA_EB, armR: armsR.armR, bendR: armsR.bendR, concha: kP > 0.85 ? true : 'e' });
    moedaNaMao(1, 'a1', -1, L);
    if (kP > 0.97) _aponta144 = { k: 'a1', sd: 1, alvos: ['e1', 'e2'] };
    _grupo = { nome: 'eles (os das cinco)', ks: ['e1', 'e2'], n: 2, cabecas: true };
  } else if (t < 49.95) {
    // ——— 21 · "e o dono corta: 'não foi um…": o DONO de perto, CALMO e FIRME (os olhos abertos, a boca séria, nada de sorriso): a palma DIREITA para cima, para a1 ———
    _cena = '21 corta'; _foco = ['dono']; _alt = 0.40; _fora = true;
    hora('noite');
    { const al = [VD[0] + 0.02, 1.2, VD[1]]; camMove(t, 48.35, 49.95, pos(al, 18, 3.9, 0.05), pos(al, 16, 3.8, 0.05), al, al, 36); }
    const kc = ease(t, ...CORTA21);
    P_('dono', ...VD, { e: t < 48.68 ? 'serenoN' : fN(48.68, 49.95), look: 0.45, cabeca: 2, ...SOLTO_O, ...umB(VOCE_D, kc, 1) });
    _resp144 = { k: 'dono' };
  } else if (t < 51.2) {
    // ——— 22 · "…denário que a gente combinou?'": o CLOSE da MOEDA na palma de a1 (≥ 10% da altura: regra 27); ele olha a moeda (o trato era esse) ———
    _cena = '22 combinou'; _foco = ['a1']; _alt = 0.40; _fora = true;
    hora('noite');
    { const al = [A1F[0], 1.3, A1F[1]]; camMove(t, 49.95, 51.2, pos(al, -14, 2.5, 0.3), pos(al, -12, 2.5, 0.3), al, al, 36); }
    P_('a1', ...A1F, { e: 'perplexo', look: lerp(-0.1, -0.25, ease(t, 50.5, 50.9)), queixo: lerp(0.05, 0.2, ease(t, 50.5, 50.9)), ...CONCHA_E144 });
    moedaNaMao(1, 'a1', -1, L); _obj = ['o denário', [MOEDAS144[1].m]]; _objMin = 0.10;
  } else if (t < T23B) {
    // ——— 23 · "pega o teu e vai;": o DONO e a1; a palma direita do dono ESTENDIDA para a1 ("pega o teu"), calma; a voz calma ———
    _cena = '23 o teu'; _foco = ['dono', 'a1']; _alt = 0.25; _fora = true;
    hora('noite');
    { const al = [VX + CAM23[0], CAM23[1], CAM23[2]]; camMove(t, 51.2, T23B, pos(al, CAM23[3], CAM23[4], CAM23[5]), pos(al, CAM23[3] + 0.4, CAM23[4] - 0.03, CAM23[5]), al, al, 36); }
    const kt = ease(t, ...PEGA23), kd = ease(t, 51.95, 52.2);
    const AR = reta(SOLTO_O, VOCE_D, kt * (1 - kd));
    P_('dono', ...VD, { e: t < 51.32 ? 'serenoN' : fN(51.32, 52.15), look: 0.45, cabeca: 2, ...SOLTO_O, armR: AR.armR, bendR: AR.bendR, ...(kt > 0.85 && kd < 0.15 ? { concha: 'd' } : {}) });
    P_('a1', ...A1G, { e: 'perplexo', look: -0.45, cabeca: -2, ...CONCHA_E144 });   // [rev 4] a1 veio até o dono (o par cabe no quadro à altura dos olhos)
    moedaNaMao(1, 'a1', -1, L);
    noiteResto(['dono', 'a1', 'a2']);
    if (kt > 0.97 && kd < 0.03) _manda144 = { k: 'dono', sd: 1 };
    _resp144 = { k: 'dono' };
  } else if (t < 53.6) {
    // ——— 23b · "eu quero dar o mesmo pra eles,": o DONO e os das CINCO (e1 e e2, com a moeda na palma); em "pra eles" a palma direita do dono aponta para eles, na linha
    //      do ombro até os rostos (regra 173); o administrador, atrás, fora da linha do gesto ———
    _cena = '23b eles'; _foco = ['dono', 'e1', 'e2']; _alt = 0.25; _fora = true;
    hora('noite');
    { const al = [VX + CAM23B[0], CAM23B[1], CAM23B[2]]; camMove(t, T23B, 53.6, pos(al, CAM23B[3], CAM23B[4], CAM23B[5]), pos(al, CAM23B[3] + 0.4, CAM23B[4] - 0.03, CAM23B[5]), al, al, 36); }
    const kP = ease(t, ELES23[0], ELES23[1]);   // a palma fica no "pra eles" até o corte (o 24 começa com ela ainda estendida)
    const AP = APONTA_D23;   // a palma estendida para a direita, na linha do ombro até os das cinco (a AL confere ≤ 30°); é a mesma com que o 24 começa
    const AR = reta(SOLTO_O, AP, kP);
    P_('dono', ...VD, { e: fN(T23B + 0.07, 53.56), look: 0.45, cabeca: 2, ...SOLTO_O, armR: AR.armR, bendR: AR.bendR, ...(kP > 0.85 ? { concha: 'd' } : {}) });
    P_('e1', ...G1B, { e: 'alegre', look: -0.45, cabeca: -2, ...CONCHA_E144 }); moedaNaMao(0, 'e1', -1, L);
    P_('e2', ...G2B, { e: 'alegre', look: -0.45, cabeca: -2, ...CONCHA_E144 }); moedaNaMao(3, 'e2', -1, L);
    noiteResto(['dono', 'e1', 'e2', 'a2', ...(SO23B ? ['a1', 'adm'] : [])]);
    if (kP > 0.97) _aponta144 = { k: 'dono', sd: 1, alvos: ['e1', 'e2'] };
    _grupo = { nome: 'eles (os das cinco)', ks: ['e1', 'e2'], n: 2, cabecas: true };
    _resp144 = { k: 'dono' };
  } else if (t < 55.8) {
    // ——— 24 · "não posso fazer o que eu quero com o que é meu?": o DONO de perto, pela esquerda; a mão do "pra eles" desce e as DUAS palmas se abrem para cima À ALTURA DO
    //      PEITO (a vinha dele atrás), calmo e firme; descem antes do corte ———
    _cena = '24 meu'; _foco = ['dono']; _alt = 0.40; _fora = true;
    hora('noite');
    { const al = [VD[0] + 0.02, 1.2, VD[1]]; camMove(t, 53.6, 55.8, pos(al, -18, 3.6, 0.05), pos(al, -16, 3.5, 0.05), al, al, 36); }
    const k1 = ease(t, MEU24[0], MEU24[1]), k2 = ease(t, MEU24[2], MEU24[3]), k3 = ease(t, MEU24[4], MEU24[5]);
    const AR = k3 > 0 ? reta(LONGE_D144, SOLTO_O, k3) : k2 > 0 ? reta(VOCE_D, LONGE_D144, k2) : reta(APONTA_D23, VOCE_D, k1);
    P_('dono', ...VD, { e: t < 53.67 ? 'serenoN' : fN(53.67, 55.54), look: 0.45, cabeca: 2, ...SOLTO_O, armR: AR.armR, bendR: AR.bendR, ...(k3 < 0.15 ? { concha: 'd' } : {}) });
    _resp144 = { k: 'dono' };
  } else if (t < 59.15) {
    // ——— 25 · "e fica esse silêncio meio atravessado, porque no fim": os PRIMEIROS com a moeda na palma, quietos (a1 olha a própria moeda; a2 também); ninguém fala ———
    _cena = '25 silencio'; _foco = ['a1', 'a2']; _alt = 0.25; _fora = true;
    hora('noite');
    { const al = [VX + CAM25[0], CAM25[1], CAM25[2]]; camMove(t, 55.8, 59.15, pos(al, CAM25[3], CAM25[4], CAM25[5]), pos(al, CAM25[3] - 0.6, CAM25[4] - 0.05, CAM25[5]), al, al, 36); }
    const kq = ease(t, 56.4, 56.9);
    P_('a1', ...A1F, { e: 'serenoN', look: lerp(-0.45, -0.1, kq), queixo: 0.2 * kq, ...CONCHA_E144 });
    P_('a2', ...A2F, { e: 'serenoN', look: lerp(-0.45, -0.1, kq), queixo: 0.2 * kq, ...A2_MOEDA });
    moedaNaMao(1, 'a1', -1, L); moedaNaMao(2, 'a2', 1, L);
    noiteResto(['a1', 'a2']);
    _grupo = { nome: 'os primeiros', ks: ['a1', 'a2'], n: 2, cabecas: true };
  } else if (t < 61.42) {
    // ——— 26 · "das contas, o jeito dele de ser justo parece generosidade": na frente da vinha, o DONO, o administrador e a1 lado a lado; em "generosidade" o dono
    //      abre a palma, calmo; a1 ergue o rosto da moeda e o rosto se desarma ———
    _cena = '26 generosidade'; _foco = ['dono', 'adm', 'a1']; _alt = 0.25; _fora = true;
    hora('noite');
    { const al = [VX + CAM26[0], CAM26[1], CAM26[2]]; camMove(t, 59.15, 61.42, pos(al, CAM26[3], CAM26[4], CAM26[5]), pos(al, CAM26[3] + 1.0, CAM26[4] - 0.09, CAM26[5]), al, al, 36); }
    const kg = ease(t, ...GENER26), ku = ease(t, 60.9, 61.3);
    P_('dono', ...F26.dono, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...umB(FALA_J, kg, 1) });
    P_('adm', ...F26.adm, { e: 'serenoN', look: -0.3, ...SOLTO_O });
    P_('a1', ...F26.a1, { e: 'serenoN', look: lerp(-0.1, -0.45, ku), queixo: lerp(0.2, 0, ku), ...CONCHA_E144 }); moedaNaMao(1, 'a1', -1, L);
  } else {
    // ——— 26b · "que desmonta a conta de todo mundo.": TODO MUNDO que trabalhou lado a lado, à altura dos olhos — a2 e a1 (os primeiros), e1 e e2 (os das cinco) —
    //      cada um com a MESMA moeda na palma; a1 olha a moeda de e1 e depois a sua: a conta desmontada ———
    _cena = '26b todo mundo'; _foco = ['a2', 'a1', 'e1', 'e2']; _alt = 0.25; _fora = true;
    hora('noite');
    { const al = [VX + CAM26B[0], CAM26B[1], CAM26B[2]]; camMove(t, 61.42, DUR, pos(al, CAM26B[3], CAM26B[4], CAM26B[5]), pos(al, CAM26B[3] + 0.2, CAM26B[4] + 0.1, CAM26B[5]), al, al, 36); }
    const kl = ease(t, 62.2, 62.6);
    P_('a2', ...F26B.a2, { e: 'serenoN', look: 0.3, ...MOEDA_26B }); moedaNaMao(2, 'a2', -1, L);
    P_('a1', ...F26B.a1, { e: 'serenoN', look: lerp(0.45, -0.1, kl), queixo: 0.15, ...MOEDA_26B }); moedaNaMao(1, 'a1', -1, L);
    P_('e1', ...F26B.e1, { e: 'alegre', look: -0.3, queixo: 0.1, blink: B(t + 0.45, SEED.e1 || 3), ...MOEDA_26B }); moedaNaMao(0, 'e1', -1, L);   // [rev 4 · regra 37] a piscada de e1 desencontrada da de a1
    P_('e2', ...F26B.e2, { e: 'alegre', look: -0.3, ...MOEDA_26B }); moedaNaMao(3, 'e2', -1, L);
    _grupo = { nome: 'todo mundo', ks: ['a2', 'a1', 'e1', 'e2'], n: 4, cabecas: true };
  }
