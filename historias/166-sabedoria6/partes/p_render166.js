  // ——— [159 → 166] ajudantes do quadro (só câmera, adereços e poses já aprovadas: nenhum recurso novo de desenho, regra 191) ———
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

  // ——— [166] ajudantes próprios ———
  const lampA = (k = 1, fc = 1, gl = 1) => lamparina166(t, LAMP_A166, k, fc, Math.PI / 2, gl);   // no canto do girassol: o bico (a chama) para a FRENTE (o brilho longe da cabeça dele: AU)
  const lampP = (k = 1, fc = 1, gl = 1) => lamparina166(t, LAMP_P166, k, fc, 0, gl);   // à porta: o bico (a chama) para a DIREITA, diante do vão escuro
  const lampC = (k = 1, fc = 1, gl = 1) => lamparina166(t, LAMP_C166, k, fc, Math.PI, gl);
  const sab = nome => { _sab166 = { nome }; if (LAMP166.visible) _obj = ['a lamparina (a Sabedoria)', [LAMP166]]; };
  const peitoV = k => { const g = gesto({ ...SOLTO_O, ...ikBaixo(-1, 290, 530) }, k); return { armL: g.armL, bendL: g.bendL }; };   // a mão no peito da vizinha: abaixo do véu (≥ 3% do contorno) com o cotovelo BAIXO e para dentro (regra 197; PEITO_A de 090 mais baixo)
  const flor = m => { FLOR166.visible = true; FLOR166.position.copy(FLOR_A166); FLOR166.rotation.y = Math.atan2(cam.position.x - FLOR_A166.x, cam.position.z - FLOR_A166.z) - 0.2; florMurcha(m); };   // a haste verga para a CÂMERA (a cabeça desce na tela sem correr de lado)
  const amb166 = (a, b, k) => { amb(a, b, k); semNevoa(); _dia166 = a === 'tarde166' || a === 'manha166'; };


  if (t < 2.90) {
    // ——— 01 · "a sabedoria tá de boa, brilhando quietinha,": a tarde clara na praça; a LAMPARINA no pedestal ACESA ao lado da mureta (a flor viva no vaso); o buscador,
    //      de pé à direita, olha para ela, sereno e sorrindo ———
    _cena = '01 brilha'; _foco = ['buscador']; _alt = 0.30; _fora = true;
    amb166('tarde166'); cm([AX - 1.15, 1.5, -0.05], 0, 2.90, -6, -4, 7.3, 7.1, -0.6);
    flor(0); lampA(); sab('brilha'); _flor166 = { borda: true };   // [r1] a borda da flor conferida também no 01 (MU)
    um('buscador', BA166, { e: 'alegre', look: -0.55, cabeca: -3 });
  } else if (t < 7.62) {
    // ——— 02 · "e a vida dela é tipo: não murcha nunca, só fica ali, constante.": de outro ângulo: a FLOR MURCHA ("murcha" 4,60: a haste tomba, a pétala perde a cor)
    //      e a chama da lamparina continua do MESMO tamanho ("constante"); o buscador olha da flor para a lamparina ———
    _cena = '02 constante'; _foco = ['buscador']; _alt = 0.30; _fora = true;
    amb166('tarde166'); cm([AX - 1.34, 1.3, -0.1], 2.90, 7.62, -30, -28, 8.2, 8.1, -0.5);
    const km = ease(t, 4.55, 5.6), ko = ease(t, 6.0, 6.5);
    flor(km); lampA(); sab('constante'); _flor166 = { a: 4.55, b: 5.6 };
    um('buscador', BA166, { e: t < 4.0 ? 'alegre' : 'serenoN', look: lerp(-0.7, -0.45, ko), cabeca: -3 });
  } else if (t < 11.36) {
    // ——— 03 · "ela é bem assim: quem ama ela já consegue ver de cara,": o buscador de perto; a mão no PEITO ("ama"), a cabeça e as pupilas VIRAM para a lamparina ("ver")
    //      e ele sorri; a mão volta antes do corte (regra 81) ———
    _cena = '03 ver'; _foco = ['buscador']; _alt = 0.40; _fora = true;
    amb166('tarde166'); cm([AX - 0.72, 1.3, 0.0], 7.62, 11.36, -12, -15, 5.4, 5.3, 0.0);
    flor(1); lampA(); sab('ver');
    const kv = ease(t, ...VER03), kp = ease(t, ...AMA03) * (1 - ease(t, 10.55, 11.3));
    um('buscador', BA166, { e: t < VER03[1] ? 'serenoN' : 'alegre', look: lerp(0.35, -0.6, kv), cabeca: lerp(2, -3, kv), ...peitoK(kp) });
    if (kp > 0.05) _maoPeito = { k: 'buscador', desde: 99 };
    _olha150 = { k: 'buscador', a: VER03[0], b: VER03[1] + 0.15, dir: -1 };
  } else if (t < 14.30) {
    // ——— 04 · "e quem tá buscando de verdade acaba encontrando.": câmera FIXA; o buscador ANDA da direita para a lamparina olhando para os lados (procura), PARA junto
    //      dela e abre a palma para ela ("encontrando"), alegre; a palma volta antes do corte ———
    _cena = '04 encontra'; _foco = ['buscador']; _alt = 0.30; _fora = true;
    amb166('tarde166'); { const al = [AX - 0.3, 1.5, 0.0]; camAt(pos(al, -3, 7.4, -0.6), al, 36); }
    flor(1); lampA(); sab('encontra');
    const k = clamp((t - ANDA04[0]) / (ANDA04[1] - ANDA04[0])), x = lerp(AX + 0.45, AX - 0.5, k), anda = t > ANDA04[0] && t < ANDA04[1];
    um('buscador', [x, 0.2], { e: t < 11.75 ? 'alegre' : t < ACHA04[0] ? 'serenoN' : 'alegre', look: anda ? -0.45 * Math.sin((t - ANDA04[0]) * 3.2) - 0.1 : -0.55, cabeca: -2, ...(anda ? passo(t, 6.5) : {}), ...umB(FALA_PE159, ease(t, ...ACHA04) * (1 - ease(t, 13.85, 14.25)), -1) });
    _partida = { buscador: proj(x, 1.0, 0.2)[0] };
  } else if (t < 17.55) {
    // ——— 05 · "e o mais doido? ela nem espera chamarem muito:": a NOITE na mesma praça (o céu azul-escuro); o canto VAZIO (nem lamparina, nem flor); o buscador CHAMA,
    //      a palma aberta para o lado onde ela ficava ———
    _cena = '05 chama'; _foco = ['buscador']; _alt = 0.30; _fora = true;
    amb166('noite166'); cm([AX - 0.85, 1.5, 0.0], 14.30, 17.55, 18, 16, 7.0, 6.9, -0.6);
    um('buscador', BA166, { e: fA2(16.36, 17.4), look: -0.55, cabeca: -3, ...umB(FALA_PE159, ease(t, ...CHAMA05), -1) });
  } else if (t < 21.40) {
    // ——— 06 · "ela se antecipa, aparece sozinha pra quem tá desejando ela.": mais perto; ANTES de ele terminar, a luz acende e a lamparina SURGE por escala dentro dela
    //      no canto da mureta ("antecipa, aparece"); ele sorri e põe a mão no peito ("desejando"); a mão volta antes do corte ———
    _cena = '06 aparece'; _foco = ['buscador']; _alt = 0.40; _fora = true;
    amb166('noite166'); cm([AX - 0.72, 1.3, 0.0], 17.55, 21.40, -14, -16, 5.3, 5.2, 0.0);
    const sg = surge166(ease(t, ...SURGE06)); lampA(sg.s, 1, sg.g); sab('aparece');
    const kp = 1 - ease(t, 17.6, 18.1), kc = ease(t, ...PEITO06) * (1 - ease(t, 20.58, 21.38));
    um('buscador', BA166, { e: 'alegre', look: -0.6, cabeca: -3, ...umB(FALA_PE159, kp, -1), ...(t > 18.2 ? peitoK(kc) : {}) });
    if (kc > 0.05) _maoPeito = { k: 'buscador', desde: 99 };
  } else if (t < 26.05) {
    // ——— 07 · "aí a pessoa madruga atrás dela e ela fica tipo: relaxa, nem cansa,": a MADRUGADA (o céu rosado); o buscador SAI da porta de casa e
    //      anda para a ESQUERDA (câmera fixa) — vai longe procurar; atrás dele a luz acende e a lamparina SURGE no degrau da porta ("relaxa") e ele vira a cabeça ("cansa") ———
    _cena = '07 madruga'; _foco = ['buscador']; _alt = 0.30; _fora = true;
    amb166('madrugada166'); { const al = [DEG166.x - 1.2, 1.4, -0.1]; camAt(pos(al, 4, 7.0, -0.5), al, 36); }
    const k = clamp((t - ANDA07[0]) / (ANDA07[1] - ANDA07[0])), x = lerp(DEG166.x - 0.95, BP166, k), anda = t > ANDA07[0] && t < ANDA07[1];
    const sg = surge166(ease(t, ...SURGE07)); lampP(sg.s, 1, sg.g); sab('surge à porta');
    const kv = ease(t, ...VIRA07);
    um('buscador', [x, -0.1], { e: t < 22.2 ? 'alegre' : t < VIRA07[1] ? 'serenoN' : 'alegre', look: lerp(-0.4, 0.65, kv), cabeca: lerp(-2, 3, kv), ...(anda ? passo(t, 6.5) : {}) });
    _partida = { buscador: proj(x, 1.0, -0.1)[0] };
    _vira150 = { k: 'buscador', a: VIRA07[0], b: VIRA07[1] + 0.15, dir: 1 };
  } else if (t < 29.40) {
    // ——— 08 · "e do nada tá lá: tô aqui, sentada na tua porta.": (o MOMENTO-TÍTULO) do lado esquerdo, em profundidade: ele, de pé onde parou, VIRADO para a porta,
    //      sorri e abre a palma para a lamparina pousada no DEGRAU da porta, ao lado do vão escuro; a chama clareia em "tô aqui" ———
    _cena = '08 porta'; _foco = ['buscador']; _alt = 0.40; _fora = true;
    amb166('madrugada166'); cm([DEG166.x - 1.4, 1.4, -0.3], 26.05, 29.40, -35, -33, 5.8, 5.6, -0.5);
    lampP(1, 1 + 0.15 * ease(t, 27.45, 27.9)); sab('sentada à porta');
    um('buscador', [BP166, -0.1], { e: 'alegre', look: 0.6, cabeca: 3, ...umB(FALA_PD159, ease(t, ...PALMA08), 1) });
    _porta166 = { k: 'buscador' };
  } else if (t < 33.00) {
    // ——— 09 · "na mente rola aquele papo curto: vou meditar nisso,": de frente e de perto, só ele: a mão no PEITO, fecha os olhos e abaixa um pouco o rosto (MEDITA) ———
    _cena = '09 medita'; _foco = ['buscador']; _alt = 0.40; _fora = true;
    amb166('madrugada166'); cm([BP166 + 0.05, 1.4, -0.1], 29.40, 33.00, 2, 0, 4.2, 4.1, -0.4);
    lampP(1, 1.15);
    const kd = 1 - ease(t, 29.45, 29.9);
    um('buscador', [BP166, -0.1], { e: t < 30.0 ? 'alegre' : t < FECHA09 ? 'serenoN' : 'sereno', look: t < FECHA09 ? 0.3 : 0, cabeca: 1, ergue: -0.06 * ease(t, FECHA09, FECHA09 + 0.4), ...umB(FALA_PD159, kd, 1), ...(t > 29.6 ? peitoK(ease(t, ...PEITO09)) : {}) });
    if (t > 29.6) _maoPeito = { k: 'buscador', desde: 99 };
  } else if (t < 37.15) {
    // ——— 10 · "e a sabedoria: então pronto, isso já é prudência de verdade.": de novo ele e a lamparina à porta (em profundidade); a CHAMA CRESCE e clareia ("então pronto":
    //      a resposta dela); ele abre os olhos, olha para ela, sorri e ASSENTE ("prudência"); a mão do peito volta antes do corte ———
    _cena = '10 prudencia'; _foco = ['buscador']; _alt = 0.40; _fora = true;
    amb166('madrugada166'); cm([DEG166.x - 1.4, 1.4, -0.3], 33.00, 37.15, -22, -24, 6.3, 6.2, -0.5);
    lampP(1, 1.15 + 0.3 * ease(t, ...CRESCE10)); sab('prudência');
    const ka = ease(t, ABRE10, ABRE10 + 0.3), kp = 1 - ease(t, 36.4, 37.1);
    um('buscador', [BP166, -0.1], { e: t < ABRE10 ? 'sereno' : t < 35.0 ? 'serenoN' : 'alegre', look: lerp(0, 0.6, ka), cabeca: lerp(1, 3, ka), ergue: -0.06 * (1 - ka), aceno: acenoC(ACENO10[0], 8, 0.45), ...peitoK(kp) });
    if (kp > 0.05) _maoPeito = { k: 'buscador', desde: 99 };
  } else if (t < 40.65) {
    // ——— 11 · "e quem fica velando por ela, tipo mantendo isso vivo,": a NOITE; ele de pé junto da lamparina à porta (agora à DIREITA dela), acordado, a mão esquerda em
    //      concha ao lado da chama (protege a chama), olhando para ela com ternura ———
    _cena = '11 vela'; _foco = ['buscador']; _alt = 0.40; _fora = true;
    amb166('noite166'); cm([DEG166.x - 0.75, 1.4, -0.1], 37.15, 40.65, 10, 12, 4.7, 4.6, -0.45);
    const F = lampP(1, 1.15); sab('velando');
    const B = [DEG166.x - 1.0, -0.05];
    um('buscador', B, { e: t < 37.6 ? 'alegre' : t < 40.1 ? 'ternura' : 'serenoN', look: 0.55, cabeca: 3 });
    if (F) { const kc = ease(t, 37.4, 37.9) * (1 - ease(t, 40.15, 40.6)), Wm = F.clone().add(V3(-0.12, 0.04, 0.08)) /* [r1] a concha AO LADO da chama (era sobre o bojo: lia "segura") */, A1 = { ...SOLTO_O, ...maoNoB('buscador', 1, Wm), concha: 'd' };
      um('buscador', B, { e: _pose.buscador.e, look: 0.55, cabeca: 3, ...reta(SOLTO_O, A1, kc), ...(kc > 0.85 ? { concha: 'd' } : {}) }); }
  } else if (t < 45.20) {
    // ——— 12 · "logo tá livre de preocupações, como se o peso saísse do peito.": à noite, junto da mureta da porta; ele segura uma PEDRA pesada nas mãos caídas, abatido;
    //      em "livre" ele SOLTA e a pedra cai no chão; o peito sobe e o rosto se ergue, sorrindo ———
    _cena = '12 livre'; _foco = ['buscador']; _alt = 0.40; _fora = true;
    amb166('noite166'); cm([MUR_B166.x - 0.8, 1.5, -0.1], 40.65, 45.20, -8, -6, 6.0, 5.9, -0.45);   // [r1] a MESMA noite do 11 (sem rampa de dia: 11 noite → 12 noite → 13 anoitecer; o brilho do corte 12→13 com folga, regra 111)
    const B = [MUR_B166.x - 0.86, -0.15], e = t < 40.9 ? 'serenoN' : t < 42.45 ? 'abatido' : t < 42.8 ? 'serenoN' : 'alegre', eg = t < 42.45 ? -0.08 * ease(t, 40.9, 41.2) : lerp(-0.08, 0.14, ease(t, ...ERGUE12));
    // a pedra BAIXA, pesada, nas duas mãos caídas (a mesma pose do fim do 11: nada salta no corte, regra 81); em "livre" (41,52) as mãos SOLTAM e ela cai ao CHÃO,
    //   à frente dos pés (0,3 s, acelerando); depois o PEITO sobe (ergue) com o sorriso. Os braços não se mexem: erguida ao peito ou levada à mureta, a mão caía
    //   no "meio" com o cotovelo para fora ou em "<" (regras 197/48)
    um('buscador', B, { e, look: 0.2, ergue: eg, ...SOLTO_O });   // [r1] o cartão posto ANTES de ler as mãos (no 1º quadro do plano as mãos eram lidas no lugar do 11: a pedra surgia fora da câmera)
    const mS = sd => { const [u, v] = bracoPos(SOLTO_O, sd).mao; return poseCartao('buscador', u, v); }, HE = mS(-1), HD = mS(1);
    const C0 = frente(HE.clone().lerp(HD, 0.5), 0.12), T0 = LIVRE12[0], kf = clamp((t - T0) / 0.3), solta = t >= T0 ? 1 : 0;
    PEDRA166.visible = true; PEDRA166.position.copy(C0); PEDRA166.updateMatrixWorld(true);
    const b0 = new THREE.Box3().setFromObject(PEDRA166).min.y, C = frente(C0, 0.2 * kf).add(V3(0, -(b0 - 0.0) * kf * kf, 0));   // [r1] cai 0,2 m À FRENTE dos pés
    PEDRA166.position.copy(C); PEDRA166.updateMatrixWorld(true);
    if (!solta) { segura('pedra', 'buscador', -1, HE, '#c8c4bc'); segura('pedra', 'buscador', 1, HD, '#c8c4bc'); }
    _pedra166 = { k: 'buscador', solta, kl: solta, pousa: kf };
  } else if (t < 48.45) {
    // ——— 13 · "no fim, ela mesma vai atrás de quem é digno,": o anoitecer, no caminho à direita da casa; a VIZINHA idosa anda para a direita (câmera fixa) e a LUZ quente da
    //      lamparina vem pelo chão ATRÁS dela até os pés dela ("vai atrás") ———
    _cena = '13 vai'; _foco = ['vizinha']; _alt = 0.30; _fora = true;
    amb166('anoitecer166'); { const al = [AX + 7.95, 1.5, 0.55]; camAt(pos(al, -14, 6.4, -0.9), al, 36); }   // (a câmera BAIXA, 0,6 m: as casas longe ficam abaixo da cabeça dela, regra 109)
    const k = clamp((t - ANDA13[0]) / (ANDA13[1] - ANDA13[0])), x = lerp(AX + 7.4, AX + 8.65, k), anda = t > ANDA13[0] && t < ANDA13[1];
    um('vizinha', [x, 0.55], { e: 'serenoN', look: 0.35, cabeca: 2, ...(anda ? passo(t, 6.5) : {}) });
    _partida = { vizinha: proj(x, 1.0, 0.55)[0] };
    const kl = ease(t, ...LUZ13), xl = lerp(AX + 7.15, x - 0.05, kl);
    if (kl > 0.001) for (const [s, o] of [[1.0, 0.55], [1.8, 0.25]]) { const m = glowT('q', xl, 0.07 + s * 0.15, 0.15, s, o * GLOW166_DIA * Math.min(1, kl * 3), s * 0.3); if (m) { m.userData.luzDe = 'sabedoria'; _lampGlows166.push(m); } }   // a poça INTEIRA acima do chão (o chão cortava a metade de baixo: borda dura, regra 140); [r1] em z 0,15, 0,4 m ATRÁS dela (z 0,55): chega por trás e pelo lado, o manto não acende (MA)
    _sab166 = { nome: 'vai atrás', chao: true };
  } else if (t < 50.15) {
    // ——— 14 · "aparece bondosa no caminho": mais perto; à frente dela, no caminho, a luz acende e a lamparina SURGE por escala dentro dela; ela sorri e põe a mão no peito ———
    _cena = '14 caminho'; _foco = ['vizinha']; _alt = 0.40; _fora = true;
    amb166('anoitecer166'); cm([AX + 9.2, 1.5, 0.45], 48.45, 50.15, 10, 12, 6.1, 6.0, -0.9);
    const sg = surge166(ease(t, ...SURGE14)); lampC(sg.s, 1, sg.g); sab('no caminho');
    const kc = ease(t, ...PEITO14);
    um('vizinha', [AX + 8.65, 0.55], { e: t < 49.1 ? 'serenoN' : 'alegre', look: 0.6, cabeca: 3, ...peitoV(kc) });
    if (kc > 0.05) _maoPeito = { k: 'vizinha', desde: 99 };
  } else {
    // ——— 15 · "e encontra a pessoa até nos pensamentos.": a vizinha de perto fecha os olhos num sorriso tranquilo (e os abre de novo); a luz quente CRESCE atrás dos
    //      ombros dela ([r1] na cor da chama, aparada na altura dos olhos: nada em volta do alto da cabeça, nenhuma auréola) ———
    _cena = '15 pensamentos'; _foco = ['vizinha']; _alt = 0.40; _fora = true;
    amb166('anoitecer166'); cm([AX + 8.7, 1.55, 0.55], 50.15, DUR, 8, 10, 3.8, 3.65, -1.05);   // de BAIXO: atrás dela só o céu da noite e o morro (a linha do chão sob a luz desenhava borda dura, regra 140)
    const kl = ease(t, ...LUZ15);
    um('vizinha', [AX + 8.65, 0.55], { e: t < FECHA15 ? 'alegre' : t < ABRE15 ? 'serenoSorri' : 'alegre', look: 0, cabeca: 1, ergue: 0.1 * ease(t, 51.0, 51.5), ...peitoV(1) });
    _maoPeito = { k: 'vizinha', desde: 99 };
    contraluzQuente166('vizinha', (0.35 + 0.65 * kl) * CL_F);   // [r1] quente (a cor da chama) e baixo (atrás dos ombros, até a altura dos olhos)
    _muda150 = { k: 'vizinha', a: LUZ15[0], b: LUZ15[1] };
    if (kl >= 0.999) _luzMente = { ks: ['vizinha'] };
  }
