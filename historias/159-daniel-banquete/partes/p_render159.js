  // ——— [159] ajudantes do quadro (só câmera, adereços e poses já aprovadas: nenhum recurso novo de desenho, regra 191) ———
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');          // fala séria (129/133/137/139/148/150)
  const fA2 = (a, b) => fala(t, a, b, 'falaAlegre', 'alegre');     // fala alegre (regra 30: sorriso aberto)
  const fM = (a, b) => fala(t, a, b, 'falaMedo', 'medo');          // o medo de Aspenaz (os mesmos olhos do 'medo': regra 11; nada de grito)
  const umB = (P, k, sd) => { const A = vai(P, k), n = sd < 0 ? ['armL', 'bendL'] : ['armR', 'bendR']; return { [n[0]]: A[n[0]], [n[1]]: A[n[1]], ...(k > 0.85 && P.concha ? { concha: P.concha } : {}) }; };
  const peitoK = k => { const g = gesto({ ...PEITO159 }, k); return { armL: g.armL, bendL: g.bendL }; };   // a mão ESQUERDA deitada no peito, pelo caminho aprovado do gesto
  const oraK = k => ({ ...gesto(ORA_B, k), ...(k > 0.15 ? { ora: true } : {}) });
  const negaC = (a, b, amp = 11) => t >= a && t < b ? Math.sin((t - a) * 15) * amp * Math.sin(Math.PI * clamp((t - a) / (b - a))) : 0;
  const acenoC = (t0, a = 7, d = 0.45) => (t > t0 && t < t0 + d ? a * Math.sin(Math.PI * (t - t0) / d) : 0);
  const alE = (A, B, y = 1.0) => [(A[0] + B[0]) / 2, y, (A[1] + B[1]) / 2];
  const cm = (al, a, b, y0, y1, d0, d1, dy = 0.1, fov = 36) => camMove(t, a, b, pos(al, y0, d0, dy), pos(al, y1, d1, dy), al, al, fov);
  const um = (k, P, p = {}) => P_(k, P[0], P[1], { e: 'serenoN', look: 0, ...SOLTO_O, ...p });
  const fila = (L0, p = {}, base = {}) => { for (const k of Object.keys(L0)) um(k, L0[k], { ...base, ...(p[k] || {}) }); };
  const salao = () => { amb('salao'); _L159 = L; };   // (_L159: a luz dos adereços, para os casos de teste da bandeja)
  const fora = () => { amb('tarde'); semNevoa(); };
  // o adereço DESENHADO pousado: o pixel do fundo sobre o ponto W (o tampo)
  const pousa = (A, F, W) => ancora(A, F[0], F[1], W, L);
  // o adereço seguro com as DUAS mãos à frente do peito (o cesto de 081: cotovelos baixos, regra 133); C = o centro; devolve os braços
  const duasMaos = (k, A, PEGA, C, nome, cor) => { poeAdereco(A, C, L); const a = ptAdereco(A, ...PEGA[0]), b = ptAdereco(A, ...PEGA[1]);
    segura(nome, k, -1, a, cor); segura(nome, k, 1, b, cor); return { ...SOLTO_O, ...maoNo(k, -1, a), ...maoNo(k, 1, b) }; };
  // as mãos JUNTAS à frente do peito, no MESMO lugar das pegas do vaso (03 → 04: a pose não salta no corte, regra 81), sem o vaso
  const VASO_V = 468;   // o centro do vaso: as pegas (39 px abaixo do centro do desenho) caem em v ≈ 510, à frente do peito (regra 133)
  const PAO_BOCA = { ...SOLTO_O, ...ikBaixo(1, 360, 488) };   // o pão junto da boca (mastigar), abaixo do queixo
  // o pão pequeno na mão direita (paoMao de 047), registrado como SEGURO (regra 16)
  const paoSeguro = k => { const [u, v] = bracoPos(_pose[k].arms, 1).mao; segura('pão', k, 1, poseCartao(k, u, v), '#d89a4a'); };
  // a coluna de luz de Deus (só luz: as peças alongadas do feixe de 105/148, ATRÁS dos quatro, do chão até fora do quadro); kd = a frente que DESCE (1 = no chão)
  const COL31 = { c: [LN_C, 0.35], z: -1.0, faixas: [-0.9, 0, 0.9], larg: 1.5, n: 4, y0: 1.0, passo: 1.55, alto: 3.2, o: 0.26 };
  const colunaDeus = kd => { const ponta = lerp(8.5, -0.5, kd), ms = [];
    for (const dx of COL31.faixas) for (let i = 0; i < COL31.n; i++) { const yc = COL31.y0 + i * COL31.passo, v = clamp((yc + COL31.alto / 2 - ponta) / COL31.alto); if (v <= 0.01) continue;
      const m = glowT('p', COL31.c[0] + dx, yc, COL31.z, COL31.larg, COL31.o * v, COL31.alto); if (m) { m.userData.paraiso = true; m.userData.feixe = 'largo'; m.userData.luzDe = 'deus'; ms.push(m); } }
    glowSemChao(); return ms; };
  const CL = (o, k) => { contraluzDe(k, o * CL_F); glowSemChao(); glowSemTopo150(k); };   // o contraluz ATRÁS dos ombros (regra 128) de 150, nada sobre a cabeça

  if (t < 2.90) {
    // ——— 01 · "daniel tá de boa ali em judá, da tribo de judá,": o alto do MORRO no fim da tarde, a muralha de Jerusalém lá embaixo; DANIEL de pé, tranquilo, sorrindo ———
    _cena = '01 juda'; _foco = ['daniel']; _alt = 0.40; _fora = true;
    fora(); { const al = [DJ[0], 1.1, DJ[1]]; cm(al, 0, 2.90, -8, -5, 5.6, 5.3, -0.5); }
    um('daniel', DJ, { e: 'alegre', look: -0.15, cabeca: -2 });
  } else if (t < 4.92) {
    // ——— 02 · "e do nada a vida vira": Daniel de perto; o rosto fica perplexo e a cabeça e as pupilas VIRAM para a direita (para a planície: regra 131) ———
    _cena = '02 vira'; _foco = ['daniel']; _alt = 0.40; _fora = true;
    fora(); { const al = [DJ[0], 1.2, DJ[1]]; cm(al, 2.90, 4.92, 6, 8, 3.7, 3.55, -0.45); }
    const kv = ease(t, ...VIRA02_9);
    um('daniel', DJ, { e: t < PERPL02_9 ? 'alegre' : 'perplexo', look: lerp(-0.15, 0.6, kv), cabeca: lerp(-2, 4, kv) });
    _vira150 = { k: 'daniel', a: VIRA02_9[0], b: VIRA02_9[1] + 0.03, dir: 1 };   // (o fim medido DENTRO do plano: o 02 corta em 4,92)
  } else if (t < 7.30) {
    // ——— 03 · "quando a babilônia cerca jerusalém": a planície diante da muralha; o REI (à direita) abre a palma para a cidade e as TENDAS listradas surgem em volta dela,
    //      dos flancos para o portão (o cerco SEM violência: nenhum soldado, nenhuma arma); a palma recolhe antes do corte (regra 81) ———
    _cena = '03 cerca'; _foco = ['rei']; _alt = 0.25; _fora = true;
    fora(); { const al = [NAB03[0] - 0.95, 1.3, NAB03[1]]; cm(al, 4.92, 7.30, 3, 1, 10.6, 10.4, 1.4); }   // [r1] mais aberto que o 04 (8,6: TELEPORTE do rei com a mesma câmera)
    const kp = ease(t, ...PALMA03_9) * (1 - ease(t, 6.75, 7.15));
    um('rei', NAB03, { look: -0.5, cabeca: -3, ...umB(FALA_PE159, kp, -1) });
    TENDAS.forEach(G => { const t0 = TENDA03_9[0] + G.userData.ordem * (TENDA03_9[1] - TENDA03_9[0] - 0.55) / 3, k = ease(t, t0, t0 + 0.55); G.scale.set(TENDA_ESC * (0.15 + 0.85 * k), TENDA_ESC * Math.max(0.02, k), TENDA_ESC * (0.15 + 0.85 * k)); });
    _cerco159 = { a: TENDA03_9[0], b: TENDA03_9[1] };
  } else if (t < 10.66) {
    // ——— 04 · "e nabucodonosor leva até uns utensílios do templo": o REI anda para a direita (câmera fixa, regra 10) levando ELE MESMO o VASO DE OURO do templo pendurado
    //      pela ALÇA na mão de trás, o braço caído (como se leva um jarro pesado). [r1] sem o servo: com ele atrás, rei + servo + vaso não cabiam no quadro andando 1/3 da
    //      largura (PARTIDA) sem o vaso sair pela borda; e o quadro 7,0 m (03 a 10,6 m) muda o tamanho do rei no corte 03 → 04 (TELEPORTE) ———
    _cena = '04 leva'; _foco = ['rei']; _alt = 0.40; _fora = true;
    fora(); { const al = [(NAB04[0][0] + NAB04[1][0]) / 2 - 0.08, 1.0, 7.0]; camAt(pos(al, 0, 7.0, 1.4), al, 36); }
    const k = clamp((t - ANDA04_9[0]) / (ANDA04_9[1] - ANDA04_9[0])), x = lerp(NAB04[0][0], NAB04[1][0], k), anda = t > ANDA04_9[0] && t < ANDA04_9[1];
    um('rei', [x, 7.0], { look: 0.35, cabeca: 2, ...(anda ? passo(t, 6.5) : {}) });
    { const [u, v] = bracoPos(_pose.rei.arms, -1).mao, W = poseCartao('rei', u, v); ancora(VASO159, ...VASO159_ALCA, W, L); segura('vaso de ouro', 'rei', -1, W, '#e8b838'); }
    _partida = { rei: proj(x, 1.0, 7.0)[0] }; _obj = ['o vaso de ouro', [VASO159.m]];
  } else if (t < 12.62) {
    // ——— 05 · "pro tesouro do deus dele.": o TESOURO (prateleiras de ouro e baús, NENHUM ídolo, nenhuma letra); o vaso já no aparador ao lado do rei, e o rei abre a
    //      palma para ele (é dele, o tesouro), e a recolhe antes do corte ———
    _cena = '05 tesouro'; _foco = ['rei']; _alt = 0.40; _fora = true;
    salao(); { const al = [TX + 0.15, 1.0, 0.32]; cm(al, 10.66, 12.62, 6, 3, 5.4, 5.2, 0.3); }
    pousa(VASO159, VASO159_FUNDO, V3(VASO_SPOT.x, TES_AP_H, VASO_SPOT.z));
    const kp = ease(t, ...PALMA05_9) * (1 - ease(t, 12.05, 12.5));
    um('rei', NABT, { look: 0.4, cabeca: 2, ...umB(FALA_PD159, kp, 1) });
    _obj = ['o vaso de ouro', [VASO159.m]];
  } else if (t < 14.62) {
    // ——— 06 · "aí ele manda o chefe aspenaz": o SALÃO; o rei (à direita) abre a palma para ASPENAZ ("manda": o "você" da regra 58) e Aspenaz assente ———
    _cena = '06 manda'; _foco = ['rei', 'aspenaz']; _alt = 0.30; _fora = true;
    salao(); { const P = [SL + 2.2, 0.42], Q = [SL + 1.2, 0.5]; cm(alE(Q, P, 1.0), 12.62, 14.62, 10, 7, 6.6, 6.4, 0.1);
      const km = ease(t, ...MANDA06_9);
      um('aspenaz', Q, { look: 0.5, cabeca: 3, aceno: acenoC(ACENA06_9[0], 9, 0.45) });
      um('rei', P, { look: -0.5, cabeca: -3, e: t < 13.10 ? 'serenoN' : fN(13.10, 14.46), ...umB(FALA_PE159, km, -1) }); }
    if (t >= MANDA06_9[1]) _tu150 = { k: 'rei', alvo: 'aspenaz', sd: -1, desde: MANDA06_9[1] };
    _grupo = { nome: 'os dois', ks: ['rei', 'aspenaz'], n: 2, cabecas: true };
  } else if (t < 17.25) {
    // ——— 07 · "catar uns jovens da linhagem real e nobre,": ASPENAZ (à direita) com a palma para os JOVENS em fila; o olhar dele corre a fila ———
    _cena = '07 jovens'; _foco = ['jovem1', 'daniel', 'jovem2', 'aspenaz']; _alt = 0.25; _fora = true;
    salao(); cm([SL + 1.59, 0.9, 0.5], 14.62, 17.25, -3, -1, 9.75, 9.7, 0.1);
    const kp = ease(t, ...PALMA07_9), ko = ease(t, ...OLHA07_9);
    fila({ jovem1: [SL + 0.33, 0.5], daniel: [SL + 1.11, 0.56], jovem2: [SL + 1.89, 0.5] }, {}, { look: 0.35, cabeca: 2 });
    um('aspenaz', [SL + 2.85, 0.5], { look: lerp(-0.25, -0.6, ko), cabeca: -3, ...umB(FALA_PE159, kp, -1) });
    _grupo = { nome: 'jovens', ks: ['jovem1', 'daniel', 'jovem2'], n: 3, cabecas: true };
  } else if (t < 19.25) {
    // ——— 08 · "bonitos, inteligentes,": [r1] DANIEL e HANANIAS mais de perto (o tamanho muda ≥ 15% do 07 e do 09: nada de teletransporte, regras 78/130/192), Daniel
    //      no MESMO lado da tela do 07; sorrindo, o rosto se ergue um pouco ———
    _cena = '08 bonitos'; _foco = ['daniel', 'hananias']; _alt = 0.40; _fora = true;
    salao(); cm([SL + 1.5, 1.0, 0.53], 17.25, 19.25, 6, 4, 5.8, 5.6, 0.3);
    const ke = ease(t, ...ERGUE08_9);
    fila({ daniel: [SL + 1.1, 0.5], hananias: [SL + 1.9, 0.56] }, {}, { e: t < 17.39 ? 'serenoN' : 'alegre', ergue: 0.12 * ke });
    _grupo = { nome: 'os dois', ks: ['daniel', 'hananias'], n: 2, cabecas: true };
  } else if (t < 22.88) {
    // ——— 09 · "pra aprender a língua e a literatura dos caldeus": [r1] a mesa com as TÁBUAS LISAS e os ROLOS FECHADOS (nenhuma letra)
    //      INTEIRA no meio do quadro, entre DANIEL (à esquerda) e o MESTRE (mago1, à direita); a palma do mestre mostra as tábuas e Daniel olha e assente (aprende) ———
    _cena = '09 aprender'; _foco = ['daniel', 'mago1']; _alt = 0.30; _fora = true;
    salao(); cm([SL + 2.3, 0.95, 0.48], 19.25, 22.88, -4, -2, 7.0, 6.9, 0.35);
    const M = MESA159.aula; M.G.visible = true;
    pousa(TABUAS159[0], [60, 142], V3(M.x - 0.14, M.h, M.z + 0.05)); pousa(TABUAS159[1], [60, 142], V3(M.x + 0.04, M.h, M.z - 0.02));
    pousa(ROLOS159[0], [80, 66], V3(M.x + 0.1, M.h, M.z + 0.16)); pousa(ROLOS159[1], [80, 66], V3(M.x - 0.06, M.h, M.z + 0.2));
    const kp = ease(t, ...PALMA09_9);
    um('daniel', [SL + 1.6, 0.5], { look: 0.55, cabeca: 3, e: 'alegre', aceno: ACENO09_9.reduce((s, a) => s + acenoC(a, 7), 0) });
    um('mago1', [SL + 3.0, 0.45], { look: lerp(-0.2, -0.5, kp), cabeca: lerp(-1, -3, kp), e: t < 19.54 ? 'serenoN' : fN(19.54, 22.87), ...umB(FALA_PE159, kp, -1) });
    _obj = ['as tábuas e os rolos', [M.G, ...TABUAS159.map(a => a.m), ...ROLOS159.map(a => a.m)]];
    _grupo = { nome: 'o mestre e o aluno', ks: ['daniel', 'mago1'], n: 2, cabecas: true };
  } else if (t < 26.10) {
    // ——— 10 · "e ainda comer todo dia as iguarias e o vinho": a MESA DO REI (a toalha creme, a bandeja de ouro com uvas, pães e romã, a taça e o jarro com o VINHO ESCURO à
    //      vista: regra 93); os OUTROS dois jovens atrás dela; um COME o pão (a mão leva o pão da mesa ao peito e ele mastiga) — sem embriaguez: rostos serenos e alegres ———
    _cena = '10 comer'; _foco = ['jovem1', 'jovem2']; _alt = 0.30; _fora = true;
    salao(); { const al = [SL + 1.6, 1.0, 0.2]; cm(al, 22.88, 26.10, -4, 2, 7.2, 7.0, 0.35); }
    const M = MESA159.rei; M.G.visible = true;
    pousa(BANDEJA159, BANDEJA159_FUNDO, V3(M.x - 0.2, M.h, M.z + 0.1)); pousa(JARRO159, JARRO159_FUNDO, V3(M.x + 0.38, M.h, M.z + 0.05));
    const kp = ease(t, ...PAO10_9);
    um('jovem1', [M.x - 0.75, 0.3], { e: t < PAO10_9[1] ? 'alegre' : fA2(PAO10_9[1] + 0.1, 25.95), look: 0.2, ...gesto(PAO_BOCA, kp), paoMao: 'd' }); paoSeguro('jovem1');
    um('jovem2', [M.x + 0.75, 0.36], { e: 'alegre', look: -0.3, cabeca: -2 });
    _vinho159 = true; _obj = ['as iguarias', [BANDEJA159.m]];
    _grupo = { nome: 'os outros', ks: [...OUTROS], n: 2, cabecas: true };
  } else if (t < 28.98) {
    // ——— 11 · "da mesa do rei por três anos.": o REI à ponta da mesa (a mesa é dele) olha os jovens e ASSENTE; o pão segue na mão de quem come; a câmera se aproxima devagar ———
    _cena = '11 mesa'; _foco = ['rei', 'jovem1', 'jovem2']; _alt = 0.25; _fora = true;
    salao(); { const al = [SL + 2.0, 0.95, 0.3]; cm(al, 26.10, 28.98, 2, 3, 9.9, 9.6, 0.35); }
    const M = MESA159.rei; M.G.visible = true;
    pousa(BANDEJA159, BANDEJA159_FUNDO, V3(M.x - 0.2, M.h, M.z + 0.1)); pousa(JARRO159, JARRO159_FUNDO, V3(M.x + 0.38, M.h, M.z + 0.05));
    um('jovem1', [M.x - 0.75, 0.3], { e: 'alegre', look: 0.3, cabeca: 0, ...PAO_BOCA, paoMao: 'd' }); paoSeguro('jovem1');
    um('jovem2', [M.x + 0.75, 0.36], { e: 'alegre', look: 0.45, cabeca: 2 });
    um('rei', [M.x + 1.62, 0.3], { look: -0.45, cabeca: -2, aceno: acenoC(ACENO11_9) });
    _vinho159 = true;
    _grupo = { nome: 'a mesa', ks: ['rei', ...OUTROS], n: 3, cabecas: true };
  } else if (t < 33.74) {
    // ——— 12 · "e nisso daniel, hananias, misael e azarias entram na lista,": os QUATRO em fila; cada um dá UM PASSO À FRENTE no próprio nome (entra na lista) e sorri ———
    _cena = '12 lista'; _foco = [...QUATRO]; _alt = 0.25; _fora = true;
    salao(); cm([LN_C, 0.9, 0.7], 28.98, 33.74, -2, 0, 9.9, 9.9, 0.25);
    for (const k of QUATRO) { const t0 = PASSO12_9[k], kk = clamp((t - t0) / PASSO_D_9), anda = t > t0 && t < t0 + PASSO_D_9;
      um(k, [LN4[k][0], LN4[k][1] + PASSO_Z_9 * kk], { e: t < t0 ? 'serenoN' : 'alegre', ...(anda ? passo(t, 6.5) : {}) }); }
    _grupo = { nome: 'os quatro', ks: [...QUATRO], n: 4, cabecas: true };
  } else if (t < 36.70) {
    // ——— 13 · "e aspenaz já chega trocando os nomes:": ASPENAZ CHEGA andando da direita até Daniel (câmera fixa) ———
    _cena = '13 chega'; _foco = ['daniel', 'aspenaz']; _alt = 0.30; _fora = true;
    salao(); { const al = [SL + 1.35, 1.0, 0.5]; camAt(pos(al, -6, 7.4, 0.1), al, 36); }
    const k = clamp((t - CHEGA13_9[0]) / (CHEGA13_9[1] - CHEGA13_9[0])), x = lerp(SL + 2.15, ASP[0], k), anda = t > CHEGA13_9[0] && t < CHEGA13_9[1];
    um('daniel', DAN, { e: 'alegre', look: 0.45, cabeca: 2 });
    um('aspenaz', [x, 0.5], { look: -0.5, cabeca: -3, ...(anda ? passo(t, 6.5) : {}) });
    _grupo = { nome: 'os dois', ks: ['daniel', 'aspenaz'], n: 2, cabecas: true };
  } else if (t < 45.88) {
    // ——— 14–17 · os NOMES novos: Aspenaz, com a palma para cima estendida para cada um ("você": regra 58), dá o nome novo; quem recebe assente. Cada plano a dois de um
    //      ângulo e de um lado diferentes (regra 78); Aspenaz fica do lado de quem recebe a palma ———
    const P4 = [[36.70, 38.94, 'daniel', 1, PALMA14_9, ACENO14_9, 8, 5.6, '14 beltesazar', 36.72, 38.91], [38.94, 40.88, 'hananias', -1, PALMA15_9, ACENO15_9, -14, 6.3, '15 sadraque', 39.12, 40.80],
      [40.88, 42.88, 'misael', 1, PALMA16_9, ACENO16_9, 16, 6.6, '16 mesaque', 41.04, 42.68], [42.88, 45.88, 'azarias', -1, PALMA17_9, ACENO17_9, -10, 5.5, '17 abedenego', 42.96, 44.74]];
    const [a, b, k, lado, PAL, AC, yaw, d, nome, fa, fb] = P4.find(p => t < p[1]);
    _cena = nome; _foco = [k, 'aspenaz']; _alt = 0.30; _fora = true;
    const J = lado > 0 ? [SL + 0.6, 0.5] : [SL + 1.6, 0.5], A = lado > 0 ? [SL + 1.6, 0.5] : [SL + 0.6, 0.5];   // lado +1: o jovem à ESQUERDA, Aspenaz à direita (a palma vai para a esquerda)
    salao(); cm(alE(J, A, 1.0), a, b, yaw, yaw + 2 * Math.sign(yaw), d, d - 0.15, 0.1);
    const kr = ease(t, b - 0.5, b - 0.08), kp = ease(t, ...PAL) * (1 - kr), sd = lado > 0 ? -1 : 1;
    um(k, J, { e: 'alegre', look: 0.5 * lado, cabeca: 3 * lado, aceno: acenoC(AC, 8) });
    um('aspenaz', A, { look: -0.5 * lado, cabeca: -3 * lado, e: t < fa || t >= fb ? 'serenoN' : fA2(fa, fb), ...umB(sd < 0 ? FALA_PE159 : FALA_PD159, kp, sd) });
    if (t >= PAL[1] && t < b - 0.5) { _tu150 = { k: 'aspenaz', alvo: k, sd, desde: PAL[1] }; _troca159 = { k: 'aspenaz', alvo: k, sd, desde: PAL[1] }; }
    _grupo = { nome: 'os dois', ks: [k, 'aspenaz'], n: 2, cabecas: true };
  } else if (t < 47.90) {
    // ——— 18 · "só que daniel decide por dentro": Daniel de perto; a mão ESQUERDA deitada no peito (por dentro), sereno e firme (sem raiva: regra 39) ———
    _cena = '18 decide'; _foco = ['daniel']; _alt = 0.40; _fora = true;
    salao(); cm([DAN[0], 1.15, DAN[1]], 45.88, 47.90, -6, -4, 3.9, 3.7, 0.05);
    const kp = ease(t, ...PEITO18_9);
    um('daniel', DAN, { look: 0.1, queixo: 0.1 * kp, ...peitoK(kp) });
    _maoPeito = { k: 'daniel', desde: PEITO18_9[1] };
  } else if (t < 50.92) {
    // ——— 19 · "que não vai se contaminar com a comida e o vinho do rei": Daniel AO LADO da mesa do rei (a bandeja e o jarro com o vinho escuro à vista); a mão
    //      CONTINUA no peito (vem do 18: a decisão) e a cabeça BALANÇA o "não"; a mão fica no peito até o 20, onde vira as mãos postas do pedido ———
    _cena = '19 nao'; _foco = ['daniel']; _alt = 0.40; _fora = true;
    salao(); { const al = [SL + 1.25, 1.0, 0.3]; cm(al, 47.90, 50.92, 4, 2, 6.0, 5.9, 0.3); }   // [r1] o jarro INTEIRO no quadro
    const M = MESA159.rei; M.G.visible = true;
    pousa(BANDEJA159, BANDEJA159_FUNDO, V3(M.x - 0.22, M.h, M.z + 0.1)); pousa(JARRO159, JARRO159_FUNDO, V3(M.x + 0.26, M.h, M.z + 0.05));
    um('daniel', [M.x - 0.82, 0.3], { look: 0.4, cabeca: 2, queixo: 0.1, nega: negaC(...NEGA19_9), ...peitoK(1) });
    _maoPeito = { k: 'daniel', desde: PEITO18_9[1] };
    _vinho159 = true; _obj = ['a comida e o vinho', [BANDEJA159.m, JARRO159.m]];
  } else if (t < 52.26) {
    // ——— 20 · "e pede permissão,": Daniel e Aspenaz; Daniel junta as mãos (o pedido) olhando para ele ———
    _cena = '20 pede'; _foco = ['daniel', 'aspenaz']; _alt = 0.30; _fora = true;
    salao(); cm(alE(DAN, ASP, 1.0), 50.92, 52.26, -22, -20, 7.2, 7.1, 0.1);
    const ko = ease(t, ...PEDE20_9);
    { const G = gesto(ORA_B, ko), Lm = angMix(PEITO159, ORA_B, ko); um('daniel', DAN, { look: 0.5, cabeca: 3, queixo: 0.1 * (1 - ko), ...G, armL: Lm.armL, bendL: Lm.bendL, ...(ko > 0.06 ? { ora: true } : {}) }); }
    if (ko <= 0.06) _maoPeito = { k: 'daniel', desde: 0 };
    um('aspenaz', ASP, { look: -0.5, cabeca: -3 });
    _grupo = { nome: 'os dois', ks: ['daniel', 'aspenaz'], n: 2, cabecas: true };
  } else if (t < 53.80) {
    // ——— 21 · "e o chefe fica tenso:": Aspenaz de perto; o rosto de MEDO (sem grito, sem raiva) ———
    _cena = '21 tenso'; _foco = ['aspenaz']; _alt = 0.40; _fora = true;
    salao(); cm([ASP[0], 1.15, ASP[1]], 52.26, 53.80, 10, 8, 3.9, 3.75, 0.05);
    um('aspenaz', ASP, { e: t < TENSO21_9 ? 'serenoN' : 'medo', look: -0.35, cabeca: -2, queixo: t < TENSO21_9 ? 0 : 0.08 });
  } else if (t < 55.10) {
    // ——— 22 · "'eu tenho medo do rei…": Aspenaz FALA com medo e OLHA para o REI, de pé à direita dele ———
    _cena = '22 rei'; _foco = ['aspenaz', 'rei']; _alt = 0.30; _fora = true;
    const R = [SL + 2.8, 0.4];
    salao(); cm(alE(ASP, R, 1.0), 53.80, 55.10, -8, -6, 6.9, 6.8, 0.1);
    const ko = ease(t, ...VIRA22_9);
    um('aspenaz', ASP, { e: t < 53.86 ? 'medo' : fM(53.86, 54.92), look: lerp(-0.35, 0.55, ko), cabeca: lerp(-2, 3, ko) });
    um('rei', R, { look: -0.3, cabeca: -2 });
    _olha150 = { k: 'aspenaz', a: VIRA22_9[0], b: VIRA22_9[1] + 0.3, dir: 1 };
    _grupo = { nome: 'os dois', ks: ['aspenaz', 'rei'], n: 2, cabecas: true };
  } else if (t < 56.76) {
    // ——— 23a · "se vocês ficarem com cara ruim,": os QUATRO ouvem, sérios (Aspenaz fala de fora do quadro) ———
    _cena = '23 voces'; _foco = [...QUATRO]; _alt = 0.25; _fora = true;
    salao(); cm([LN_C, 0.9, 0.53], 55.10, 56.76, -5, -4, 9.6, 9.5, 0.2);
    fila(LN4, {}, { e: 'perplexo', look: 0.5, cabeca: 2 });
    _grupo = { nome: 'vocês', ks: [...QUATRO], n: 4, cabecas: true };
  } else if (t < 58.40) {
    // ——— 23b · "eu perco a cabeça'.": Aspenaz de perto, com medo, a mão ESQUERDA deitada no peito ("eu"); nada no pescoço ———
    _cena = '23 perco'; _foco = ['aspenaz']; _alt = 0.40; _fora = true;
    salao(); cm([ASP[0], 1.15, ASP[1]], 56.76, 58.40, -6, -8, 3.8, 3.65, 0.05);
    const kp = ease(t, ...PEITO23_9);
    um('aspenaz', ASP, { e: t < 57.12 ? 'medo' : fM(57.12, 58.08), look: -0.3, cabeca: -2, ...peitoK(kp) });
    _maoPeito = { k: 'aspenaz', desde: PEITO23_9[1] };
  } else if (t < 61.44) {
    // ——— 24 · "daniel vira pro encarregado e solta tipo assim:": Daniel e o ENCARREGADO (o guarda de 139, SEM arma); Daniel VIRA a cabeça e as pupilas para ele ———
    _cena = '24 encarregado'; _foco = ['daniel', 'guarda']; _alt = 0.30; _fora = true;
    const G2 = [SL + 1.65, 0.45];
    salao(); cm(alE(DAN, G2, 1.0), 58.40, 61.44, -10, -8, 7.6, 7.5, 0.1);
    const kv = ease(t, ...VIRA24_9);
    um('daniel', DAN, { e: 'serenoN', look: lerp(-0.35, 0.55, kv), cabeca: lerp(-2, 3, kv) });
    um('guarda', G2, { look: -0.45, cabeca: -2 });
    _vira150 = { k: 'daniel', a: VIRA24_9[0], b: VIRA24_9[1] + 0.3, dir: 1 };
    _grupo = { nome: 'os dois', ks: ['daniel', 'guarda'], n: 2, cabecas: true };
  } else if (t < 63.44) {
    // ——— 25 · "'faz um teste dez dias:": Daniel FALA com a palma para cima estendida para o encarregado ("você": regra 58) ———
    _cena = '25 teste'; _foco = ['daniel', 'guarda']; _alt = 0.30; _fora = true;
    const G2 = [SL + 1.65, 0.45];
    salao(); cm(alE(DAN, G2, 1.0), 61.44, 63.44, 14, 15, 5.7, 5.6, 0.1);
    const kp = ease(t, ...PALMA25_9) * (1 - ease(t, 62.95, 63.38));
    um('daniel', DAN, { e: t < 61.53 ? 'serenoN' : fN(61.53, 63.06), look: 0.55, cabeca: 3, ...umB(FALA_PD159, kp, 1) });
    um('guarda', G2, { look: -0.45, cabeca: -2 });
    if (t >= PALMA25_9[1] && t < 62.95) _tu150 = { k: 'daniel', alvo: 'guarda', sd: 1, desde: PALMA25_9[1] };
    _grupo = { nome: 'os dois', ks: ['daniel', 'guarda'], n: 2, cabecas: true };
  } else if (t < 65.12) {
    // ——— 26 · "dá só legumes e água,": a TIGELA DE LEGUMES e o COPO DE ÁGUA na mesinha, em primeiro plano; Daniel atrás FALA com a palma para cima ———
    _cena = '26 legumes'; _foco = ['daniel']; _alt = 0.40; _fora = true;
    const M = MESA159.tigela; M.G.visible = true;
    salao(); { const al = [SL + 1.05, 1.0, 0.55]; cm(al, 63.44, 65.12, -10, -8, 4.4, 4.2, 0.55); }   // [r1] do outro lado do 25 (14°→−10°: TELEPORTE)
    pousa(TIGELA159, TIGELA159_FUNDO, V3(M.x - 0.12, M.h, M.z + 0.05)); pousa(COPO159, COPO159_FUNDO, V3(M.x + 0.25, M.h, M.z));
    const kp = ease(t, ...PALMA26_9) * (1 - ease(t, 64.65, 65.08));
    um('daniel', [SL + 1.05, -0.45], { e: t < 63.52 ? 'serenoN' : fN(63.52, 64.90), look: -0.1, queixo: 0.15, ...umB(FALA_PD159, kp, 1) });
    _obj = ['os legumes e a água', [TIGELA159.m, COPO159.m]];
  } else if (t < 67.50) {
    // ——— 27 · "depois compara com os outros e decide'.": o ENCARREGADO entre Daniel (à esquerda) e os OUTROS dois (à direita); o olhar dele vai de um lado ao outro ———
    _cena = '27 compara'; _foco = ['daniel', 'guarda', 'jovem1', 'jovem2']; _alt = 0.25; _fora = true;
    salao(); cm([SL + 1.4, 0.9, 0.5], 65.12, 67.50, 3, 5, 9.6, 9.5, 0.2);
    const k1 = ease(t, ...COMPARA27_9[0]), k2 = ease(t, ...COMPARA27_9[1]);
    um('daniel', [SL + 0.25, 0.5], { e: t < ALEGRA27_9 ? 'serenoN' : 'alegre', look: 0.4, cabeca: 2 });
    um('guarda', [SL + 1.03, 0.45], { look: lerp(lerp(0.1, -0.6, k1), 0.6, k2), cabeca: lerp(lerp(0, -3, k1), 3, k2) });
    um('jovem1', [SL + 1.81, 0.5], { look: -0.35, cabeca: -2 }); um('jovem2', [SL + 2.59, 0.56], { look: -0.4, cabeca: -2 });
    _compara159 = { k: 'guarda', a: COMPARA27_9[0][0], m: COMPARA27_9[0][1], b: COMPARA27_9[1][1] };
    _grupo = { nome: 'os outros', ks: ['daniel', 'guarda', ...OUTROS], n: 4, cabecas: true };
  } else if (t < 69.00) {
    // ——— 28 · "dez dias passam": (corta NA palavra: regra 131) a mesinha com os legumes e a água, Daniel e Hananias atrás, mastigando contentes ———
    _cena = '28 dias'; _foco = ['daniel', 'hananias']; _alt = 0.30; _fora = true;
    const M = MESA159.tigela; M.G.visible = true;
    salao(); { const al = [M.x, 1.0, M.z]; cm(al, 67.50, 69.00, -6, -4, 7.4, 7.1, 0.4); }
    pousa(TIGELA159, TIGELA159_FUNDO, V3(M.x - 0.12, M.h, M.z + 0.05)); pousa(COPO159, COPO159_FUNDO, V3(M.x + 0.25, M.h, M.z)); pousa(COPO159B, COPO159_FUNDO, V3(M.x - 0.33, M.h, M.z - 0.05));
    um('daniel', [M.x - 0.72, M.z - 0.05], { e: fA2(67.7, 68.9), look: 0.3, cabeca: 2 }); um('hananias', [M.x + 0.72, M.z - 0.02], { e: fA2(67.85, 68.9), look: -0.3, cabeca: -2 });
    _grupo = { nome: 'os dois', ks: ['daniel', 'hananias'], n: 2, cabecas: true };
  } else if (t < 71.28) {
    // ——— 29a · "e pera, eles tão com aparência melhor": os QUATRO, corados e sorrindo; o peito sobe e o rosto se ergue (sem exagero: nada muda de tamanho) ———
    _cena = '29 melhor'; _foco = [...QUATRO]; _alt = 0.25; _fora = true;
    salao(); cm([LN_C, 0.9, 0.53], 69.00, 71.28, 4, 3, 9.6, 9.5, 0.6);
    const ke = ease(t, ...ERGUE29_9);
    fila(LN4, {}, { e: 'alegre', ergue: 0.14 * ke });
    _robusto159 = { ks: [...QUATRO], desde: ERGUE29_9[1] };
    _grupo = { nome: 'eles', ks: [...QUATRO], n: 4, cabecas: true };
  } else if (t < 72.88) {
    // ——— 29b · "e mais robustos,": [r1] mais de perto (o tamanho muda ≥ 15% do 29a e do 30): DANIEL (à esquerda, no MESMO lado do 29a) sorrindo de rosto erguido ao
    //      lado de um dos OUTROS, sério e neutro (sem pálpebra caída: nada que leia sono ou ressaca): a comparação lado a lado ———
    _cena = '29 robustos'; _foco = ['daniel', 'jovem1']; _alt = 0.30; _fora = true;
    salao(); cm([SL + 1.6, 1.0, 0.53], 71.28, 72.88, -4, -3, 5.5, 5.4, 0.3);   // [r1] mais perto que o 30 (6,9: TELEPORTE/JUMP CUT)
    um('daniel', [SL + 1.2, 0.5], { e: 'alegre', ergue: 0.14, look: 0.15 }); um('jovem1', [SL + 2.0, 0.56], { e: 'serenoN', look: -0.2, cabeca: -1 });
    _robusto159 = { ks: ['daniel'], desde: 71.28, outros: ['jovem1'] };
    _grupo = { nome: 'os dois', ks: ['daniel', 'jovem1'], n: 2, cabecas: true };
  } else if (t < 77.20) {
    // ——— 30 · "então o encarregado mantém legumes no lugar das iguarias e do vinho,": na mesa entre os dois, a tigela de LEGUMES
    //      do lado de Daniel e a bandeja de ouro das iguarias do lado do encarregado; ele ASSENTE e abre a palma para a TIGELA (é ela que fica) ———
    _cena = '30 mantem'; _foco = ['daniel', 'guarda']; _alt = 0.30; _fora = true;
    const M = MESA159.p30, Gd = [SL + 2.05, 0.45]; M.G.visible = true;
    salao(); cm(alE(DAN, Gd, 1.0), 72.88, 77.20, -4, -2, 6.9, 6.8, 0.45);
    pousa(TIGELA159, TIGELA159_FUNDO, V3(M.x - 0.2, M.h, M.z + 0.08));
    um('daniel', DAN, { e: 'alegre', look: 0.45, cabeca: 2 });
    pousa(BANDEJA159, BANDEJA159_FUNDO, V3(M.x + 0.2, M.h, M.z - 0.1));
    const kp = ease(t, PALMA30_9[0], PALMA30_9[1]) * (1 - ease(t, PALMA30_9[2], PALMA30_9[3]));
    um('guarda', Gd, { look: -0.45, cabeca: -2, aceno: acenoC(ACENO30_9), ...umB(FALA_PE159, kp, -1) });
    _vinho159 = true; _obj = ['os legumes e as iguarias', [TIGELA159.m, BANDEJA159.m]];
    _grupo = { nome: 'os dois', ks: ['daniel', 'guarda'], n: 2, cabecas: true };
  } else if (t < 80.72) {
    // ——— 31 · "e deus dá pros quatro conhecimento e inteligência,": Deus SÓ COMO LUZ: a COLUNA larga DESCE de fora do quadro, ATRÁS dos quatro, até o chão; a POÇA pousa e
    //      eles erguem o rosto e sorriem (nada de disco, sol ou auréola: regra 28) ———
    _cena = '31 deus'; _foco = [...QUATRO]; _alt = 0.25; _fora = true;
    salao(); cm([LN_C, 0.9, 0.53], 77.20, 80.72, -3, -1, 9.6, 9.55, 0.3);
    const kd = ease(t, ...DESCE31_9), kq = ease(t, ...POCA31_9), ko = ease(t, ...OLHA31_9);
    fila(LN4, { daniel: { e: 'alegre' } }, { e: t < ALEGRA31_9 ? 'serenoN' : 'alegre', ergue: 0.15 * ko });
    colunaDeus(kd);
    if (kq > 0.01) { POCA_H.position.set(COL31.c[0], 0.045, COL31.c[1] + 0.4); POCA_H.scale.set(8.0, 2.6, 1); POCA_H.visible = true; POCA_H.material.opacity = 1.0 * kq; }
    if (t >= POCA31_9[1]) _paraiso = { ks: [...QUATRO] };
    _grupo = { nome: 'os quatro', ks: [...QUATRO], n: 4, cabecas: true };
  } else if (t < 85.90) {
    // ——— 32 · "e pra daniel ainda entendimento de visões e sonhos.": Daniel de perto; a LUZ atrás dos ombros dele CRESCE ("entendimento") e o rosto se ergue ("visões") ———
    _cena = '32 visoes'; _foco = ['daniel']; _alt = 0.40; _fora = true;
    salao(); cm([DAN[0], 1.05, DAN[1]], 80.72, 85.90, 10, 6, 4.7, 4.4, 0.4);
    const kl = ease(t, ...LUZ32_9), ke = ease(t, ...ERGUE32_9);
    um('daniel', DAN, { e: 'alegre', look: -0.1, ergue: 0.15 * ke });
    CL(0.45 + 0.55 * kl, 'daniel');
    _muda150 = { k: 'daniel', a: LUZ32_9[0], b: LUZ32_9[1] };
    if (kl >= 0.999) _luzMente = { ks: ['daniel'] };
  } else if (t < 87.96) {
    // ——— 33 · "quando chegam pra serem apresentados,": Daniel e Hananias ANDAM para a direita (para o rei; câmera fixa, regra 10) ———
    _cena = '33 chegam'; _foco = ['daniel', 'hananias']; _alt = 0.30; _fora = true;
    salao(); { const al = [SL + 1.62, 1.0, 0.5]; camAt(pos(al, 0, 8.4, 0.15), al, 36); }
    const k = clamp((t - ANDA33_9[0]) / (ANDA33_9[1] - ANDA33_9[0])), dx = lerp(0, 1.12, k), anda = t > ANDA33_9[0] && t < ANDA33_9[1];
    um('hananias', [SL + 0.7 + dx, 0.56], { e: 'alegre', look: 0.4, cabeca: 2, ...(anda ? passo(t + 0.15, 6.5) : {}) });
    um('daniel', [SL + 1.5 + dx, 0.5], { e: 'alegre', look: 0.4, cabeca: 2, ...(anda ? passo(t, 6.5) : {}) });
    _partida = { daniel: proj(SL + 1.5 + dx, 1.0, 0.5)[0] };
    _grupo = { nome: 'os dois', ks: ['daniel', 'hananias'], n: 2, cabecas: true };
  } else if (t < 89.62) {
    // ——— 34 · "nabucodonosor conversa": o REI de perto FALA, com a palma para cima para os jovens (à esquerda) ———
    _cena = '34 conversa'; _foco = ['rei']; _alt = 0.40; _fora = true;
    const R = [SL + 3.0, 0.4];
    salao(); cm([R[0], 1.15, R[1]], 87.96, 89.62, -10, -8, 4.4, 4.3, 0.05);
    const kp = ease(t, ...PALMA34_9);
    um('rei', R, { e: t < 88.84 ? 'serenoN' : fN(88.84, 89.54), look: -0.5, cabeca: -3, ...umB(FALA_PE159, kp, -1) });
  } else if (t < 91.48) {
    // ——— 35 · "com eles e não acha ninguém igual,": os QUATRO respondem, alegres (Daniel fala) ———
    _cena = '35 eles'; _foco = [...QUATRO]; _alt = 0.25; _fora = true;
    salao(); cm([LN_C, 0.9, 0.53], 89.62, 91.48, -5, -4, 9.6, 9.5, 0.2);
    fila(LN4, { daniel: { e: fA2(89.9, 91.3) } }, { e: 'alegre', look: 0.5, cabeca: 2 });
    _grupo = { nome: 'eles', ks: [...QUATRO], n: 4, cabecas: true };
  } else if (t < 93.10) {
    // ——— 36 · "e em tudo ele vê": o REI de perto OLHA para eles (à esquerda) e ergue o rosto (sem sorriso: a E9 herdada proíbe o rei alegre) ———
    _cena = '36 ve'; _foco = ['rei']; _alt = 0.40; _fora = true;
    const R = [SL + 3.0, 0.4];
    salao(); cm([R[0], 1.05, R[1]], 91.48, 93.10, 12, 10, 4.9, 4.8, 0.6);
    const ko = ease(t, ...OLHA36_9);
    um('rei', R, { e: 'serenoN', ergue: 0.1 * ease(t, ALEGRA36_9, ALEGRA36_9 + 0.4), look: lerp(0.15, -0.55, ko), cabeca: lerp(1, -3, ko) });
    _olha150 = { k: 'rei', a: OLHA36_9[0], b: OLHA36_9[1] + 0.15, dir: -1 };   // (o fim medido DENTRO do plano: o 36 corta em 93,10)
  } else if (t < 94.58) {
    // ——— 37 · "que eles são dez vezes mais sábios": os QUATRO, serenos e sorrindo, de outro ângulo ———
    _cena = '37 sabios'; _foco = [...QUATRO]; _alt = 0.25; _fora = true;
    salao(); cm([LN_C, 0.9, 0.53], 93.10, 94.58, 4, 5, 9.6, 9.5, 0.6);
    fila(LN4, {}, { e: 'alegre', look: 0.4, ergue: 0.08 });
    _grupo = { nome: 'eles', ks: [...QUATRO], n: 4, cabecas: true };
  } else if (t < 97.22) {
    // ——— 38 · "que os magos e encantadores do reino…": os dois MAGOS, perplexos (os dois o mesmo rosto: [r1] o 'confuso' lia desconfiança), se entreolham (nenhum símbolo, nenhuma letra) ———
    _cena = '38 magos'; _foco = [...MAGOS]; _alt = 0.30; _fora = true;
    const A1 = [SL + 1.05, 0.45], A2 = [SL + 2.05, 0.5];
    salao(); cm(alE(A1, A2, 1.0), 94.58, 97.22, 6, 3, 6.6, 6.4, 0.1);
    const ko = ease(t, ...OLHA38_9);
    um('mago1', A1, { e: 'perplexo', look: lerp(0, 0.55, ko), cabeca: 3 * ko });
    um('mago2', A2, { e: 'perplexo', look: lerp(0, -0.55, ko), cabeca: -3 * ko });
    _grupo = { nome: 'os magos', ks: [...MAGOS], n: 2, cabecas: true };
  } else if (t < 98.62) {
    // ——— 39 · "e daniel segue ali": Daniel no palácio, sereno, sorrindo ———
    _cena = '39 segue'; _foco = ['daniel']; _alt = 0.40; _fora = true;
    salao(); cm([DAN[0], 1.1, DAN[1]], 97.22, 98.62, -4, -6, 5.0, 5.3, 0.1);
    um('daniel', DAN, { e: 'alegre', look: 0.1 });
  } else {
    // ——— 40 · "até o tempo do rei ciro.": (corta NA palavra: regra 131, anos depois) DANIEL já VELHO (o mesmo manto azul, cabelo e barba brancos) ao lado do REI CIRO,
    //      que abre a palma para ele ———
    _cena = '40 ciro'; _foco = ['danielV', 'ciro']; _alt = 0.30; _fora = true;
    const V = [SL + 0.7, 0.5], C = [SL + 1.75, 0.45];
    salao(); cm(alE(V, C, 1.0), 98.62, DUR, -6, -3, 6.2, 6.6, 0.1);
    const kp = ease(t, ...PALMA40_9);
    um('danielV', V, { e: 'alegre', look: 0.5, cabeca: 3 });
    um('ciro', C, { e: 'alegre', look: -0.5, cabeca: -3, ...umB(FALA_PE159, kp, -1) });
    if (t >= PALMA40_9[1]) _tu150 = { k: 'ciro', alvo: 'danielV', sd: -1, desde: PALMA40_9[1] };
    _grupo = { nome: 'os dois', ks: ['danielV', 'ciro'], n: 2, cabecas: true };
  }
