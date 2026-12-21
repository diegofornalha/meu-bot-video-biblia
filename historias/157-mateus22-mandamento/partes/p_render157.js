  // ——— [157] ajudantes do quadro (só câmera, adereços e poses já aprovadas: nenhum recurso novo de desenho, regra 191) ———
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');          // fala séria: olhos do serenoN, boca falaN (129/133/137/139/148/150)
  const fP = (a, b) => fala(t, a, b, 'falaPerplexo', 'perplexo');  // a pergunta (133 rev 1): as sobrancelhas erguidas, a boca falaN — a pergunta de quem testa, sem raiva
  const pulsoAc = (tt, ts, a = 5, d = 0.4) => ts.reduce((s, t0) => s + (tt > t0 && tt < t0 + d ? a * Math.sin(Math.PI * (tt - t0) / d) : 0), 0);   // aceno suave (sobe e volta: 133/148)
  const umB = (P, k, sd) => { const A = vai(P, k), n = sd < 0 ? ['armL', 'bendL'] : ['armR', 'bendR']; return { [n[0]]: A[n[0]], [n[1]]: A[n[1]], ...(k > 0.85 && P.concha ? { concha: P.concha } : {}) }; };
  const alE = (A, B, y = 1.0) => [(A[0] + B[0]) / 2, y, (A[1] + B[1]) / 2];
  const linA = (T, A, B) => { const k = clamp((t - T[0]) / (T[1] - T[0])); return [lerp(A[0], B[0], k), lerp(A[1], B[1], k), t > T[0] && t < T[1]]; };
  // a ESTRADA no fim da tarde (a de 139/148)
  const estr = () => { amb('tarde'); semNevoa(); };
  const cam157 = (al, a, b, y0, y1, d0, d1, dy = -0.05) => camMove(t, a, b, pos(al, y0, d0, dy), pos(al, y1, d1, dy), al, al, 36);
  // as mãos POSTAS (ORA148, pelo caminho aprovado do gesto) e a COLUNA de luz de "amar a Deus" (a do paraíso de 150: as peças alongadas 'p' do chão até fora do quadro, ATRÁS da galera)
  const oraK = k => ({ ...gesto(ORA148, k), ...(k > 0.15 ? { ora: true } : {}) });
  const colunaDeus = (f = 1) => { for (const dx of COL157.faixas) for (let i = 0; i < COL157.n; i++) { const m = glowT('p', POCA157.c[0] + dx, COL157.y0 + i * COL157.passo, COL157.z, COL157.larg, COL157.o * f, COL157.alto);
      if (m) { m.userData.reino = true; m.userData.paraiso = true; m.userData.feixe = 'largo'; m.userData.luzDe = 'deus'; } }
    glowSemChao(); };
  // a luz de "amar a Deus" FICA no mesmo lugar depois que se acende (regra 61): em todo plano que mostra a galera depois do 09
  const luzDeus = (kl = 1) => { poca(kl); colunaDeus(0.25 + 0.75 * kl); if (kl >= 0.999) _paraiso = { ks: [...GALERA157] }; };
  const poca = o => { POCA_H.position.set(POCA157.c[0], 0.045, POCA157.c[1]); POCA_H.scale.set(POCA157.sx, POCA157.sy, 1); POCA_H.visible = o > 0.01; POCA_H.material.opacity = 0.85 * o; };
  // a MÃO NO OMBRO de 091/133/137 (aprovada): sobe junto do PRÓPRIO corpo e vai ao OMBRO DESENHADO do outro (OMBRO_DES, regra 188); o cotovelo baixo
  const maoOmbro = (quem, outro, sd, k, lean, pat = 0) => { const OD = OMBRO_DES[sd > 0 ? 0 : 1], P = poseCartao(outro, OD[0] + sd * 22, OD[1] - 4).add(V3(0, TESTE === 'ombro10' ? -0.26 * (ESC[outro] || 1) : 0, 0)), [u, v] = noDesenho(quem, P, 0, lean), alvo = { ...SOLTO_O, ...ikBaixo(sd, u, v + pat) };
    const s0 = bracoPos(SOLTO_O, sd).mao, mid = [300 + sd * 150, 535], k1 = sm(clamp(k / 0.45)), k2 = sm(clamp((k - 0.45) / 0.55));
    const uu = k < 0.45 ? lerp(s0[0], mid[0], k1) : lerp(mid[0], u, k2), vv = k < 0.45 ? lerp(s0[1], mid[1], k1) : lerp(mid[1], v + pat, k2);
    const D = k >= 1 ? alvo : { ...SOLTO_O, ...ikBaixo(sd, uu, vv) }; if (k >= 1) { _ombro = { quem, sd, P, outro }; _consolo = { quem, outro }; } return sd > 0 ? { armR: D.armR, bendR: D.bendR } : { armL: D.armL, bendL: D.bendL }; };
  const peitoK = k => { const g = gesto(PEITO150, k); return { armL: g.armL, bendL: g.bendL }; };   // a mão ESQUERDA deitada no peito (a PEITO150 aprovada, pelo caminho aprovado do gesto)
  const J = (p = {}) => P_('jesus', ...JE157, { e: 'serenoN', look: 0.5, cabeca: 2, ...SOLTO_O, ...p });
  const D_ = (p = {}) => P_('doutor', ...DOU157, { e: 'serenoN', look: -0.5, cabeca: -2, ...SOLTO_O, ...p });

  if (t < 1.75) {
    // ——— 01 · "jesus tá ali, de boa,": a ESTRADA no fim da tarde; JESUS de perto, sereno, olhando para o lado dos saduceus (à esquerda) ———
    _cena = '01 jesus'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    estr(); cam157([JE157[0], 1.2, JE157[1]], 0, 1.75, 5, 3, 3.3, 3.2);
    J({ look: -0.35, cabeca: -2 });
  } else if (t < 3.0) {
    // ——— 02 · "e a galera acaba de ver ele fazer os": a GALERA (a mulher de véu, o ancião e o fiel) VIRA o rosto para Jesus (à direita, fora do quadro) ———
    _cena = '02 galera'; _foco = [...GALERA157]; _alt = 0.30; _fora = true;
    estr(); cam157(alE(GAL157.povo2, GAL157.fiel, 1.0), 1.75, 3.0, -3, -1, 7.9, 7.8);
    const ko = ease(t, ...OLHA02q);
    for (const k of GALERA157) P_(k, ...GAL157[k], { e: 'serenoN', look: lerp(-0.2, 0.5, ko), cabeca: 3 * ko, ...SOLTO_O });
    _olha150 = { k: 'povo1', a: OLHA02q[0], b: OLHA02q[1] + 0.3, dir: 1 };
    _grupo = { nome: 'a galera', ks: [...GALERA157], n: 3, cabecas: true };
  } else if (t < 5.9) {
    // ——— 03 · "ele fazer os saduceus ficarem sem resposta.": JESUS e os dois SADUCEUS diante dele; Jesus com a palma aberta para eles; os saduceus, perplexos, DESVIAM o
    //      olhar e BAIXAM o rosto (sem resposta: nada de raiva) ———
    _cena = '03 sem resposta'; _foco = ['sad2', 'sad1', 'jesus']; _alt = 0.25; _fora = true;
    estr(); cam157(alE(SAD157.sad2, JE157, 1.0), 3.0, 5.9, 3, 1, 8.4, 8.3);
    const ks = ease(t, ...SEM03q);
    J({ look: -0.5, cabeca: -3, ...umB(FALA_PE157, 1, -1) });
    for (const k of ['sad1', 'sad2']) P_(k, ...SAD157[k], { e: t < SEM03q[0] ? 'serenoN' : 'perplexo', look: lerp(0.5, -0.25, ks), cabeca: lerp(2, -1, ks), queixo: 0.3 * ks, ...SOLTO_O });
    _grupo = { nome: 'os saduceus', ks: ['sad1', 'sad2'], n: 2, cabecas: true };
  } else if (t < 13.7) {
    // ——— 04 · "os fariseus ouvem isso e, do nada, se juntam em grupo, tipo 'tá, agora é com a gente', e mandam um doutor da Lei pra testar.": UM plano só
    //      [r3 · regras 78/192] o 04 e o 05 da r2 eram a MESMA câmera (Δ 4°, +17% de tamanho, os três no mesmo lugar da tela): jump cut. Agora a aproximação é
    //      ANIMADA dentro do plano. Longe, à direita, os três FARISEUS VIRAM o rosto para o lado de Jesus ("ouvem") e, com a câmera FIXA, o sacerdote e o ancião ANDAM
    //      até o doutor ("se juntam"); a câmera então se APROXIMA (APROX04q, no fim do passo e em "grupo") e gira devagar em volta deles; o ANCIÃO fala e os
    //      outros dois assentem; o SACERDOTE aponta LONGE, para o lado de Jesus (à esquerda: o antebraço na diagonal, regra 173: "mandam"); o DOUTOR vira o rosto
    //      para lá e ASSENTE ("pra testar"). O doutor na PONTA DIREITA o tempo todo (rev 1 · TL: no corte para o 06 ele continua do mesmo lado da tela)
    _cena = '04 fariseus'; _foco = ['sac', 'sabio', 'doutor']; _alt = t < APROX04q[1] ? 0.25 : 0.30; _fora = true;   // (0,30 a partir de onde começava o 05 da r2: nada baixado)
    estr();
    const A04 = [(FAR0q.sac[0] + FAR0q.doutor[0]) / 2, 1.0, 0.35], A05 = [FAR1q.sabio[0] - 0.16, 1.05, 0.37], C04 = pos(A04, 0, 10.0, -0.05), C05 = pos(A05, 4, 8.3, -0.05), C05b = pos(A05, 14, 8.2, -0.05);
    // a câmera do plano INTEIRO numa função só (o _camSpec dela decide nuvens, cenário e figurantes do plano com o caminho todo: regras 68/165)
    const camF = tt => { if (tt < APROX04q[0]) camAt(C04, A04, 36, false);   // FIXA: "ouvem" e "se juntam" (regra 10)
      else if (tt < APROX04q[1]) camMove(tt, APROX04q[0], APROX04q[1], C04, C05, A04, A05, 36, 36, false);   // a APROXIMAÇÃO animada (regra 78)
      else camMove(tt, APROX04q[1], 13.7, C05, C05b, A05, A05, 36, 36, false); };   // o giro lento do diálogo (o mesmo do 05 da r2)
    camF(t); _camSpec = { a: 5.9, b: 13.7, f: camF };
    // [r3 · regra 68/165] nuvem cortada na borda em QUALQUER quadro do caminho da câmera sai do plano INTEIRO (o nuvensDoPlano só olha 3 quadros; o caminho aqui
    //   tem a aproximação e o giro). Decidido só pela câmera de 5,9 a 13,7 a cada 1/30 s: o mesmo resultado com qualquer histórico (regra 198)
    if (!_nuv04r3) { const fora = new Set(); for (let i = 0; 5.9 + i / 30 < 13.7; i++) { camF(5.9 + i / 30); NUVENS.forEach((n, j) => { if (cortado(n)) fora.add(j); }); } camF(t); _nuv04r3 = [...fora]; }
    _nuv04r3.forEach(j => NUVENS[j].visible = false);
    if (t < 9.35) {
      const ko = ease(t, ...OUVE04q), kj = ease(t, ...JUNTA04q);
      for (const k of FARISEUSq) { const [x, z, anda] = k === 'doutor' ? [...FAR0q.doutor, false] : linA(JUNTA04q, FAR0q[k], FAR1q[k]);
        const lj = 0.5;   // [rev 1] na caminhada os dois olham para o doutor, à DIREITA deles (o doutor na ponta direita do grupo)
        P_(k, x, z, { e: 'serenoN', look: lerp(lerp(0.2, -0.5, ko), lj, k === 'doutor' ? 0 : kj), cabeca: lerp(0, -3, ko), ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}) }); }
      _olha150 = { k: 'doutor', a: OUVE04q[0], b: OUVE04q[1] + 0.3, dir: -1 };
      _junta157 = { ks: ['sac', 'sabio'], alvo: 'doutor', a: JUNTA04q[0], b: JUNTA04q[1] };
      _grupo = { nome: 'os fariseus', ks: [...FARISEUSq], n: 3, cabecas: true };
    } else {
      const ac = pulsoAc(t, [ACENO05q[0]], 5, 0.45), kp = ease(t, ...APONTA06q), kv = ease(t, ...VIRA06q), kb = ease(t, ...VOLTA04q);   // [r3] kb: o rosto e o olhar do fim do passo (o 04 da r2) para os do diálogo, ANIMADOS (nada num quadro só)
      P_('sac', ...FAR1q.sac, { e: 'serenoN', look: lerp(0.5, -0.6, kp), cabeca: lerp(lerp(-3, 2, kb), -3, kp), aceno: ac, ...SOLTO_O, ...umB(LONGE_E157, kp, -1) });
      P_('doutor', ...FAR1q.doutor, { e: 'serenoN', look: lerp(lerp(-0.5, -0.4, kb), -0.65, kv), cabeca: lerp(lerp(-3, -2, kb), -3, kv), aceno: ac + pulsoAc(t, [ACENO06q], 6, 0.45), ...SOLTO_O });   // [rev 1] olha para o ancião que fala (à esquerda dele) e depois mais longe, para o lado de Jesus
      P_('sabio', ...FAR1q.sabio, { e: t < FALA05q[0] ? 'serenoN' : fN(...FALA05q), look: lerp(lerp(0.5, 0.45, kb), -0.6, kp), cabeca: lerp(lerp(-3, 2, kb), -2, kp), ...SOLTO_O });   // [rev 1] fala para o doutor (à direita dele) e vira para onde o sacerdote aponta
      if (t < FALA05q[1] + 0.1) _falam.push('sabio');
      _aponta157 = { k: 'sac', sd: -1, alvo: JE157, desde: APONTA06q[1] };
      _grupo = { nome: 'os fariseus', ks: [...FARISEUSq], n: 3, cabecas: true };
    }
  } else if (t < 16.2) {
    // ——— 06 · "ele chega todo certinho e pergunta:": a câmera FIXA e aberta; o DOUTOR vem pela direita ANDANDO até Jesus ("chega"),
    //      para "certinho" (o queixo erguido) e abre a palma para cima para ele ("pergunta"); Jesus olha para ele ———
    _cena = '06 chega'; _foco = ['jesus', 'doutor']; _alt = 0.25; _fora = true;
    estr(); cam157(CAM06q.al, 13.7, 16.2, 0, 0, CAM06q.d, CAM06q.d);   // [r3] d 10,8 → 10,4: Jesus e o doutor com folga acima dos 25% (eram 25,0%)
    const [x, z, anda] = linA(ANDA07q, ...DOU07q), kc = ease(t, ...CERTO07q), kp = ease(t, ...PALMA07q);
    J({ look: 0.5, cabeca: 2 });
    P_('doutor', x, z, { e: t < 15.67 ? 'serenoN' : 'perplexo', look: -0.5, cabeca: -2, ergue: 0.12 * kc, ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}), ...umB(FALA_PE157, kp, -1) });
    _chega157 = { k: 'doutor', a: ANDA07q[0], b: ANDA07q[1], x0: DOU07q[0] };
  } else if (t < 19.0) {
    // ——— 07 · "'mestre, qual é o maior mandamento da Lei?'": os DOIS mais de perto; o doutor PERGUNTA (as sobrancelhas erguidas, a palma para cima para Jesus); Jesus escuta ———
    _cena = '07 pergunta'; _foco = ['jesus', 'doutor']; _alt = 0.30; _fora = true;
    estr(); cam157(alE(JE157, DOU157, 1.05), 16.2, 19.0, -10, -8, 6.0, 5.9);
    J({ look: 0.5, cabeca: 2 });
    D_({ e: t < 16.33 ? 'perplexo' : fP(16.33, 18.60), ergue: 0.12, ...umB(FALA_PE157, 1, -1) });
    _falam.push('doutor');
  } else if (t < 20.95) {
    // ——— 08 · "e jesus nem titubeia:": JESUS de perto, olhando para o doutor (à direita, fora do quadro), ASSENTE firme, sem demora ———
    _cena = '08 titubeia'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    estr(); cam157([JE157[0], 1.2, JE157[1]], 19.0, 20.95, 4, 2, 3.3, 3.2);
    J({ look: 0.5, cabeca: 2, aceno: pulsoAc(t, [ACENO09q], 6, 0.45) });
  } else if (t < 25.6) {
    // ——— 09 · "'amar a Deus com todo o coração, toda a alma e todo o entendimento.'": a GALERA junta as MÃOS POSTAS e ergue o rosto; a LUZ (só luz: a poça no chão onde
    //      eles estão e a COLUNA larga que desce de fora do quadro ATRÁS deles — nunca disco, sol ou auréola; nada pintado no corpo) se acende e TOCA os três ———
    _cena = '09 amar a deus'; _foco = [...GALERA157]; _alt = 0.30; _fora = true;
    estr(); cam157(alE(GAL157.povo2, GAL157.fiel, 1.05), 20.95, 25.6, 3, 1, 8.0, 7.85);
    const ko = ease(t, ...ORA10q), ke = ease(t, ...ERGUE10q), kl = ease(t, ...LUZ10q);
    for (const k of GALERA157) P_(k, ...GAL157[k], { e: 'serenoN', look: lerp(0.3, 0, ke), cabeca: lerp(2, 0, ke), ergue: 0.25 * ke, ...SOLTO_O, ...oraK(ko) });
    luzDeus(kl);
    _grupo = { nome: 'a galera', ks: [...GALERA157], n: 3, cabecas: true };
  } else if (t < 27.5) {
    // ——— 10 · "aí ele emenda, bem direto:": JESUS e o DOUTOR, de frente; Jesus abre a palma DIREITA para cima, para o doutor ("emenda") ———
    _cena = '10 emenda'; _foco = ['jesus', 'doutor']; _alt = 0.30; _fora = true;
    estr(); cam157(alE(JE157, DOU157, 1.05), 25.6, 27.5, 2, 4, 6.0, 5.9);
    J({ look: 0.5, cabeca: 2, ...umB(FALA_PD157, ease(t, ...PALMA11q), 1) });
    D_({ e: 'serenoN' });
  } else if (t < 29.3) {
    // ——— 11 · "'e o segundo é parecido:'": JESUS de perto FALA e VIRA o rosto para o lado da galera (à esquerda), a palma recolhendo ———
    _cena = '11 segundo'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    estr(); cam157([JE157[0], 1.2, JE157[1]], 27.5, 29.3, -5, -3, 3.3, 3.2);
    const kv = ease(t, ...OLHA12q);
    J({ e: t < 27.60 ? 'serenoN' : fN(27.60, 29.06), look: lerp(0.3, -0.55, kv), cabeca: lerp(2, -3, kv), ...umB(FALA_PD157, 1 - ease(t, 27.6, 28.1), 1) });
    _vira150 = { k: 'jesus', a: OLHA12q[0], b: OLHA12q[1] + 0.3, dir: -1 };
  } else if (t < 31.5) {
    // ——— 12 · "'amar o próximo como a si mesmo.'": DENTRO da mesma luz, o FIEL põe a mão no OMBRO do ANCIÃO ao lado dele (a acolhida aprovada de 133) e os dois SORRIEM ———
    _cena = '12 proximo'; _foco = ['povo1', 'fiel']; _alt = 0.40; _fora = true;
    estr(); cam157(alE(GAL157.povo1, GAL157.fiel, 1.05), 29.3, 31.5, 5, 3, 4.9, 4.8);
    const ko = ease(t, ...OMB13q);
    P_('povo1', ...GAL157.povo1, { e: t < ALEGRE13q ? 'serenoN' : 'alegre', look: lerp(0, 0.5, ko), cabeca: 1.5 * ko, ...SOLTO_O });
    P_('fiel', ...GAL157.fiel, { e: t < ALEGRE13q ? 'serenoN' : 'alegre', look: -0.6, cabeca: -2, ...SOLTO_O, ...maoOmbro('fiel', 'povo1', -1, ko, 0, 10) });
    luzDeus(1);   // a luz de "amar a Deus" continua ali (regra 61)
  } else if (t < 33.7) {
    // ——— 13 · "e ele fecha a conta: 'é desses dois": JESUS e o DOUTOR em 3/4 pela direita; Jesus assente e abre a palma para ele ———
    _cena = '13 fecha'; _foco = ['jesus', 'doutor']; _alt = 0.30; _fora = true;
    estr(); cam157(alE(JE157, DOU157, 1.1), 31.5, 33.7, 20, 18, 6.0, 5.9);
    J({ e: t < 32.80 ? 'serenoN' : fN(32.80, 33.58), aceno: pulsoAc(t, [ACENO14q], 5, 0.45), ...umB(FALA_PD157, ease(t, ...PALMA14q), 1) });
    D_({ e: 'serenoN' });
  } else if (t < 38.1) {
    // ——— 14 · "que dependem toda a Lei e os Profetas', tipo assim, tudo se apoia nisso.": os DOIS mandamentos juntos numa imagem: a GALERA dentro da LUZ de "amar a
    //      Deus" (a mesma poça e a mesma coluna, no mesmo lugar), a mulher de mãos postas e o fiel com a mão APOIADA no ombro do ancião ("amar o próximo"), os
    //      dois sorrindo (a câmera se aproxima devagar) ———
    _cena = '14 dependem'; _foco = [...GALERA157]; _alt = 0.30; _fora = true;
    estr(); cam157(alE(GAL157.povo2, GAL157.fiel, 1.05), 33.7, 38.1, 5, 3, 8.0, 7.8);
    P_('povo2', ...GAL157.povo2, { e: 'serenoN', look: 0, ergue: 0.25, ...SOLTO_O, ...oraK(1) });
    P_('povo1', ...GAL157.povo1, { e: 'alegre', look: 0.5, cabeca: 1.5, ...SOLTO_O });
    P_('fiel', ...GAL157.fiel, { e: 'alegre', look: -0.6, cabeca: -2, ...SOLTO_O, ...maoOmbro('fiel', 'povo1', -1, 1, 0, 10) });
    luzDeus(1);
    _grupo = { nome: 'a galera', ks: [...GALERA157], n: 3, cabecas: true };
  } else if (t < 41.7) {
    // ——— 15 · "e fica aquele silêncio com gosto de verdade simples, sabe,": JESUS e o DOUTOR parados e calados, a boca fechada; a câmera se afasta devagar ———
    _cena = '15 silencio'; _foco = ['jesus', 'doutor']; _alt = 0.30; _fora = true;
    estr(); cam157(alE(JE157, DOU157, 1.05), 38.1, 41.7, 7, 9, 6.4, 6.8);
    J({ look: 0.5, cabeca: 2 });
    D_({ look: -0.4, cabeca: -1 });
  } else {
    // ——— 16 · "que pega a pessoa inteira por dentro.": o DOUTOR de perto; o rosto se ABRE (sereno → sorriso de quem entendeu) e a mão ESQUERDA pousa DEITADA no peito
    //      (a PEITO150 aprovada: "por dentro") ———
    _cena = '16 por dentro'; _foco = ['doutor']; _alt = 0.40; _fora = true;
    estr(); cam157([DOU157[0], 1.2, DOU157[1]], 41.7, DUR, -6, -4, 3.4, 3.3);
    const kp = ease(t, ...PEITO18q);
    D_({ e: t < ABRE18q ? 'serenoN' : 'alegre', look: -0.4, cabeca: -1, ...peitoK(kp) });
    _maoPeito = { k: 'doutor', desde: PEITO18q[1] };
  }
