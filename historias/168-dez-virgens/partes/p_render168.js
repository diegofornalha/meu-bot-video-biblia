  // ═════════ [168] os PLANOS (efeitos presos a cartões são POSTOS depois do P_ do quadro: W11 / regra 198) ═════════
  const noite = () => { amb('noite168'); _noite168 = true; _fora = true; _ceuLugar = 'noite168'; MESA_LG.visible = false; };
  const dentro8 = () => { amb('festa168'); _dentro168 = true; _fora = false; DENTRO_G.visible = true; MESA_LG.visible = false; };
  const ceu8 = (k = 1, y0 = 0.3) => estrelas113(t, k, y0);
  // as poses das mãos com a lâmpada (as duas mãos embaixo, os braços quase retos: regras 4/133) e com a lâmpada + o potinho (as prudentes)
  const LM2 = { ...SOLTO_O, ...ikBaixo(-1, 250, 680), ...ikBaixo(1, 350, 680) };
  const LJ = { ...SOLTO_O, ...ikBaixo(-1, 236, 672), ...ikBaixo(1, 364, 672) };      // a lâmpada na DIREITA, o potinho na ESQUERDA
  // [168 r3] o potinho erguido ao peito fica no MEIO do corpo (u 305, v 578): mais para o lado o cotovelo abre ('mão na cintura com o cotovelo para fora', regras 4/82, e 'mão no meio', regra 197) e mais alto a mão encosta no véu;
  //   e SOBE por um CAMINHO (a mão passa junto do meio do corpo, v 640 → 600 → 560 em u 290–305), nunca pelo flanco com o cotovelo aberto
  const caminho = (sd, P, s, q) => { const n = P.length - 1, x = Math.min(n - 1e-9, clamp(s) * n), i = Math.floor(x), f = x - i; const u = lerp(P[i][0], P[i + 1][0], f), v = lerp(P[i][1], P[i + 1][1], f); return q ? ikRamo(sd, sd > 0 ? 600 - u : u, v, q) : ikBaixo(sd, sd > 0 ? 600 - u : u, v); };   // q: o ramo do cotovelo FIXO no caminho todo
  const SOBE_J = [[236, 672], [290, 640], [305, 600], [305, 578]], SOBE_M = [[250, 680], [285, 630]], ABRE_E = [[236, 672], [200, 690], [120, 640]], APONTA = [[305, 578], [305, 600], [290, 660], [200, 690], [110, 600]];
  const L2_PEITO = { ...SOLTO_O, ...ikBaixo(-1, 285, 630), ...ikBaixo(1, 315, 630) };   // a lâmpada erguida à frente da barriga, as duas mãos juntas no MEIO (os cotovelos junto do corpo) // a lâmpada erguida à frente do peito baixo (os cotovelos junto do corpo)
  const POTE_SOBE = { ...SOLTO_O, ...ikBaixo(-1, 305, 578), ...ikBaixo(1, 364, 672) };   // o potinho erguido (mostrar o óleo), a lâmpada embaixo
  const LADO_E = { ...SOLTO_O, ...ikBaixo(-1, 120, 640), ...ikBaixo(1, 360, 680) };   // a lâmpada estendida para FORA, do lado esquerdo (olha a chama, longe do corpo)
  const LADO_D = { ...SOLTO_O, ...ikBaixo(-1, 240, 680), ...ikBaixo(1, 480, 640) };   // idem, do lado direito
  const PEDE = { ...SOLTO_O, ...ikBaixo(-1, 60, 660), ...ikBaixo(1, 360, 680) };     // a lâmpada estendida para o lado de quem ela pede (a esquerda dela)
  const prud = k => PRUD.includes(k);
  // o ponto da FOLHA fechada (de fora) no desenho de k: onde a mão bate ou pousa (na folha, perto da borda livre, na altura do peito)
  const naFolha = (k, x, z, y = 0.9) => { poe(k, x, z); return uvVis(k, V3(DX8 - 0.15, y, FZ8 + 0.04)); };
  const BATE = (k, x, z, kb, y) => { const [u, v] = naFolha(k, x, z, y); return { ...SOLTO_O, ...ikBaixo(-1, 250, 680), ...ikBaixo(1, u - 28 * kb, v) }; };
  // uma moça com a lâmpada (e o potinho, se prudente): s = o tamanho da chama; p = a pose (as mãos vêm de 'm', o resto de p)
  //   lsd = a mão da lâmpada (0 = as duas, no meio; 1 = a direita; −1 = a esquerda); as prudentes com o potinho: a lâmpada na DIREITA e o potinho na ESQUERDA
  const moca = (k, x, z, p = {}, m = null, s = 1, lsd = null) => { const mm = m || (prud(k) ? LJ : LM2); const { _pote, ...pp } = p; /* [168 r2] toda prudente leva o potinho (OL), qualquer que seja a pose das mãos */ P_(k, x, z, { e: 'alegre', ...mm, ...pp });
    const comPote = prud(k); lampaEm(k, lsd !== null ? lsd : comPote ? 1 : 0, s); if (comPote) poteEm(k, -1); };
  const grupoM = (LL, pf = () => ({}), sf = () => 1, mf = () => null, lf = () => null) => { for (const k of Object.keys(LL)) moca(k, LL[k][0], LL[k][1], pf(k), mf(k), sf(k), lf(k)); };
  // [168 r2] os GRUPOS em ARCO (um "V" aberto para longe): a do meio mais perto da câmera, as dos lados cada vez mais FUNDAS — no quadro vertical cada cabeça fica ao
  //   lado da vizinha (e as do fundo um pouco mais altas), nunca uma atrás da outra nem sobre a cabeça de outra (regras 188/193). Em fila reta as cinco não cabem com
  //   ≥ 25% da altura (o cartão desenhado tem ~1 m de largura, com as mãos e a barra da túnica); em duas fileiras as de trás ficavam atrás ou "em cima" das da frente.
  //   ks na ordem [esq. de fora, …, meio, …, dir. de fora]; lat/dep: o afastamento lateral e a profundidade de cada uma (dep 0 = a do meio)
  const V5 = { lat: [2.8, 1.05, 0], dep: [10, 3.6, 0], d: 8.2, dy: 0.8, ay: 1.2 };
  const ARC8 = (ks, x0, z0, V = V5) => { const n = ks.length, h = (n - 1) / 2, o = {};
    ks.forEach((k, i) => { const j = Math.round(Math.abs(i - h) * (V.lat.length - 1) / h), sg = Math.sign(i - h); o[k] = [x0 + sg * V.lat[V.lat.length - 1 - j], z0 - V.dep[V.dep.length - 1 - j]]; }); return o; };
  const MEIO3 = ks => [ks[2]];   // o _foco é a do MEIO (a mais perto, ≥ 25% da altura); as outras, mais fundas, inteiras no quadro (_grupo)
  const camV = (x0, z0, a, b, y0, y1, V = V5) => { const al = [x0, V.ay, z0 - 1.0]; camMove(t, a, b, pos(al, y0, V.d + 1.0, V.dy), pos(al, y1, V.d + 0.8, V.dy), al, al, 40); };
  const GX = RUA_X + 1.3;   // os grupos em arco à direita da porta (o batente fora do quadro: regra 109)
  const ZZ = 10.0;   // a do MEIO dos grupos em arco (z): as dos lados, mais fundas, ficam ≥ 0,9 m diante da parede da casa da festa
  const PZ = 2.6;   // os planos de DUAS (e os closes) no meio da rua: a parede baixa fica longe e o céu aparece em cima
  if (t < 1.52) {
    // ——— 01 · "tem um noivo pra chegar": o NOIVO (homem comum, manto vermelho de festa) diante da casa dele, à noite; sorri e olha para a rua (vai chegar) ———
    _cena = '01 noivo'; _foco = ['noivo']; _alt = 0.40; noite(); CASA_N.visible = true; ceu8();
    const Q = [NX8 - 0.6, NZ8 + 4.5]; closeA(Q, 0, 1.52, -6, -3, 3.4, 3.1, 1.55, 38, -0.55);
    const kl = ease(t, 0.55, 0.95);
    P_('noivo', ...Q, { e: 'alegre', look: lerp(0, -0.5, kl), cabeca: -4 * kl, ergue: 0.3 });
  } else if (t < 4.16) {
    // ——— 02 · "e dez virgens tão na rua com as lâmpadas,": as DEZ moças espalhadas pela rua larga, à noite, cada uma com a sua lâmpada acesa; vistas um pouco do
    //      alto: p1 perto (o _foco), as outras nove em três fileiras cada vez mais fundas, nos VÃOS (nenhuma atrás da outra nem "em pé" na cabeça de outra);
    //      em "dez" (1,84) todas inteiras e separadas ———
    _cena = '02 dez'; noite(); ceu8(1, 0.6);
    const F2 = { z0: 21.0, d: 7.46, dy: 3.68, ay: 1.1, fov: 38.9, P: { p1: [0, 0], i1: [-1.98, 6.41], p2: [1.87, 6.35], i2: [-2.03, 12.42], p3: [0.05, 13.05], i3: [2.08, 12.1], p4: [-3.78, 17.57], i4: [-1.3, 18.5], p5: [1.58, 18.38], i5: [3.86, 18.13] } };   // (busca no AUDIT, 2 rodadas: as três fileiras fundas e nos vãos, p1 ≥ 26% da altura)
    const L10 = Object.fromEntries(Object.entries(F2.P).map(([k, [x, dp]]) => [k, [GX + 6 + x, F2.z0 - dp]]));   // longe da porta (os batentes atrás das cabeças: regra 109)
    const al = [GX + 6, F2.ay, F2.z0 - 3]; camMove(t, 1.52, 4.16, pos(al, -1, F2.d + 3, F2.dy), pos(al, 0, F2.d + 2.8, F2.dy), al, al, F2.fov || 40);
    grupoM(L10, k => ({ look: 0.3 * Math.sin(SEED[k]), e: 'alegre' }));
    _foco = ['p1']; _alt = 0.25;
    _grupo = { nome: 'dez virgens', ks: MOCAS, n: 10 }; _conta168 = { ks: MOCAS, a: 1.84, b: 2.56 };
  } else if (t < 6.78) {
    // ——— 03 · "esperando a entrada da festa, vida normal,": três delas na rua diante da casa da festa; olham a RUA (à direita), esperando; em "vida normal"
    //      i1 se vira para p2 e as duas sorriem ———
    _cena = '03 esperando'; _foco = ['p2', 'i1', 'p4']; _alt = 0.30; noite(); ceu8();
    const E3 = { p2: [DX8 + 2.1, 0.2], i1: [DX8 + 3.05, 0.5], p4: [DX8 + 4.0, 0.2] };
    const al = [DX8 + 3.05, 1.05, 0.3]; camMove(t, 4.16, 6.78, pos(al, -1, 7.5, 0.25), pos(al, 0, 7.3, 0.25), al, al, 40);
    const kc = ease(t, 5.85, 6.2);
    grupoM(E3, k => ({ look: k === 'i1' ? lerp(0.6, -0.5, kc) : k === 'p2' ? lerp(0.6, 0.4, kc) : 0.6, e: k === 'i1' && t > 6.0 ? fA(6.16, 6.72) : 'alegre' }));
    _grupo = { nome: 'virgens', ks: Object.keys(E3), n: 3 };
  } else if (t < 8.40) {
    // ——— 04 · "só que metade é prudente": as CINCO prudentes (as do potinho); em "prudente" (7,64) cada uma ergue um pouco o potinho ———
    _cena = '04 prudentes'; const ks = ['p4', 'p1', 'p3', 'p2', 'p5'];   // [168 r2 · V1d] p3 (a pele mais escura) no MEIO, em destaque entre as prudentes
    _foco = MEIO3(ks); _alt = 0.25; noite(); ceu8();
    const P4 = ARC8(ks, GX, ZZ); camV(GX, ZZ, 6.78, 8.40, -1, 0);
    const kp = ease(t, 7.35, 7.8);
    grupoM(P4, k => ({ look: 0.3 * Math.sin(SEED[k] * 3), e: 'alegre' }), () => 1, k => kp > 0.001 && (k === ks[1] || k === ks[2] || k === ks[3]) ? { ...LJ, ...caminho(-1, SOBE_J, kp) } : LJ);   // as duas do fundo (pequenas) não erguem: a mão subiria colada no rosto pequeno
    _grupo = { nome: 'metade prudente', ks: PRUD, n: 5 };
  } else if (t < 10.54) {
    // ——— 05 · "e metade é meio desligada.": [168 r2 · corte 04→05] OUTRO lugar da rua e OUTRA câmera (o 04 é o arco visto de frente e do alto): as cinco imprudentes
    //      num grupo solto mais adiante na rua, vistas em 3/4 pela DIREITA e de cima; i4 mais perto (o _foco), as outras espalhadas para o fundo,
    //      rindo, distraídas; as lâmpadas acesas, nada de potinho ———
    _cena = '05 desligadas'; _foco = ['i4']; _alt = 0.25; noite(); ceu8();
    const F5 = window._F5 || F5_168, al = [F5.x0, 1.2, F5.z0], L5 = {};
    for (const [k, [a, b]] of Object.entries(F5.P)) L5[k] = REL(al, F5.yaw, a, b);
    camMove(t, 8.40, 10.54, pos(al, F5.yaw, F5.d, F5.dy), pos(al, F5.yaw + F5.dyaw, F5.d - 0.2, F5.dy), al, al, 40);
    grupoM(L5, k => ({ look: F5.look[k], e: k === 'i3' ? 'alegre' : fA(8.9, 10.0) }));
    _grupo = { nome: 'metade desligada', ks: IMPR, n: 5 };
  } else if (t < 11.68) {
    // ——— 06 · "cinco levam óleo extra": [168 r2 · corte 05→06, o 06 não repete o 04] as cinco prudentes em OUTRO arranjo e OUTRA câmera: espalhadas para o fundo,
    //      vistas em 3/4 pela ESQUERDA e de cima; p1 mais perto, à direita (o _foco; o 07 é o close dela); as três da frente ERGUEM o potinho de óleo
    //      ("levo óleo"); em "cinco" (10,64) as cinco inteiras ———
    _cena = '06 levam'; _foco = ['p1']; _alt = 0.25; noite(); ceu8();
    const F6 = window._F6 || F6_168, al = [F6.x0, 1.2, F6.z0], L6 = {};
    for (const [k, [a, b]] of Object.entries(F6.P)) L6[k] = REL(al, F6.yaw, a, b);
    camMove(t, 10.54, 11.68, pos(al, F6.yaw, F6.d, F6.dy), pos(al, F6.yaw + F6.dyaw, F6.d - 0.15, F6.dy), al, al, 40);
    const kp = ease(t, 10.8, 11.25);
    grupoM(L6, k => ({ look: F6.look[k], e: 'alegre' }), () => 1, k => F6.ergue.includes(k) ? { ...LJ, ...caminho(-1, SOBE_J, kp) } : LJ);
    _grupo = { nome: 'cinco', ks: PRUD, n: 5 }; _conta168 = { ks: PRUD, a: 10.64, b: 10.96 };
  } else if (t < 12.70) {
    // ——— 07 · "no potinho": de perto, a prudente p1 com o POTINHO erguido à frente do peito (≥ 10% da altura: regra 27), a lâmpada acesa na outra mão ———
    _cena = '07 potinho'; _foco = ['p1']; _alt = 0.40; noite(); ceu8();
    const Q = [RUA_X - 1.1, PZ]; closeA(Q, 11.68, 12.70, 8, 6, 2.6, 2.5, 1.1, 38, -0.2);
    moca('p1', ...Q, { look: 0, e: 'alegre', cabeca: -3 }, POTE_SOBE);
    _obj = ['potinho', [_potes168[_potes168.length - 1].G]];
  } else if (t < 15.08) {
    // ——— 08 · "e cinco saem só com a lâmpada mesmo,": a câmera PARADA (regras 10/38/149: o deslocamento se mede na TELA); as cinco imprudentes, só com a lâmpada
    //      nas mãos (nenhum potinho), em fila diagonal (i1 atrás e perto, as outras à frente e mais fundas, as cabeças separadas); em "cinco" (12,88) as cinco inteiras;
    //      aí SAEM andando para a DIREITA: as da frente saem do quadro pela borda (_sai, como no 131 aprovado), i1 (o _foco) cruza ≥ 1/3 da largura e fica ———
    _cena = '08 saem'; _foco = ['i1']; _alt = 0.25; noite(); ceu8(); _dirKey = 'chega';
    const F8 = window._F8 || F8_168;
    const al = [F8.x0, 1.1, F8.z0 - 1.0]; camAt(pos(al, F8.yaw, F8.d, F8.dy), al, 40);
    const L8 = {}; for (const [k, [x, dp, v, dt = 0]] of Object.entries(F8.P)) { const t0k = F8.t0 + dt; L8[k] = [F8.x0 + x + v * clamp(t - t0k, 0, ((F8.ate || {})[k] || t0k + 3) - t0k), F8.z0 - dp]; }   // (dt: quem começa a andar um pouco depois)   // (cada uma no seu passo, v m/s)
    grupoM(L8, k => ({ look: 0.5, e: 'alegre', ...(t > F8.t0 + (F8.P[k][3] || 0) ? passo(t, 6.5, SEED[k]) : {}) }));
    _partida = Object.fromEntries(Object.entries(L8).map(([k, [x, z]]) => [k, proj(x, 1.0, z)[0]])); _sai = { ks: IMPR.filter(k => k !== 'i1'), desde: F8.t0 };
    if (t < F8.t0 + 0.2) _grupo = { nome: 'cinco', ks: IMPR, n: 5 }; _conta168 = { ks: IMPR, a: 12.88, b: 13.20 };
  } else if (t < 16.40) {
    // ——— 09 · "e como o noivo demora,": o NOIVO ainda diante da casa dele, conversando com dois amigos, sem pressa (ri); as estrelas já altas ———
    _cena = '09 demora'; _foco = ['noivo']; _alt = 0.30; noite(); CASA_N.visible = true; ceu8();
    const N9 = { d1: [NX8 - 1.45, NZ8 + 4.2], noivo: [NX8 - 0.6, NZ8 + 4.5], isaias: [NX8 + 0.3, NZ8 + 4.2] };
    const al = [NX8 - 0.6, 1.3, NZ8 + 4.3]; camMove(t, 15.08, 16.40, pos(al, 8, 7.4, -0.3), pos(al, 6, 7.2, -0.3), al, al, 40);
    grp(N9, { noivo: { e: fA(15.3, 16.3), look: 0.5 }, d1: { e: 'alegre', look: 0.5 }, isaias: { e: 'alegre', look: -0.5 } });
  } else if (t < 18.66) {
    // ——— 10 · "do nada todo mundo fica sonolento": cinco delas, a cabeça CAINDO devagar, os olhos se fechando (sono, nunca "embriagado": sem bochecha vermelha,
    //      sem boca torta, o corpo reto) ———
    _cena = '10 sonolento'; const ks = ['i1', 'p1', 'p3', 'p2', 'i2'];   // [168 r2 · V1d] p3 no meio (i2 na ponta, ao fundo)
    _foco = MEIO3(ks); _alt = 0.25; noite(); ceu8();
    const S = ARC8(ks, GX, ZZ); camV(GX, ZZ, 16.40, 18.66, 0, 0);
    grupoM(S, k => { const k0 = 16.9 + 0.25 * (SEED[k] % 5), kq = ease(t, k0, k0 + 0.6); return { e: kq > 0.7 ? 'sleep' : 'alegre', queixo: 0.45 * kq, look: 0, blink: false }; }, () => 0.8);
    _grupo = { nome: 'todo mundo', ks, n: 5 }; _sono168 = ks;
  } else if (t < 20.36) {
    // ——— 11 · "e apaga ali mesmo.": mais de perto, OUTRAS três dormindo de pé (olhos fechados, a cabeça baixa), as chamas pequenas e acesas ———
    _cena = '11 apaga'; _foco = ['i3', 'p5', 'i4']; _alt = 0.30; noite(); ceu8();
    const S = { i3: [RUA_X - 1.0, PZ - 0.6], p5: [RUA_X, PZ - 0.3], i4: [RUA_X + 1.0, PZ - 0.6] };
    const al = [RUA_X, 1.0, PZ - 0.45]; camMove(t, 18.66, 20.36, pos(al, -1, 7.45, 0.25), pos(al, 0, 7.25, 0.25), al, al, 40);
    grupoM(S, k => ({ e: 'sleep', queixo: 0.5, look: 0, blink: false }), () => 0.75);
    _sono168 = Object.keys(S);
  } else if (t < 22.62) {
    // ——— 12 · "aí meia-noite estoura um clamor:": MEIA-NOITE; o arauto na rua GRITA, o braço apontando para longe, para a rua de onde o noivo vem (a boca em "O",
    //      olhos abertos: regra 36) ———
    _cena = '12 clamor'; _foco = ['homem']; _alt = 0.40; noite(); ceu8();
    const Q = [VX8 + 9.3, 1.5]; closeA([Q[0] + 0.3, Q[1]], 20.36, 22.62, 4, 2, 4.3, 4.1, 1.45, 38, -0.4);
    const ka = ease(t, 21.2, 21.6);
    P_('homem', ...Q, { e: t > 21.45 ? fala(t, 21.48, 22.2, 'falaChoque', 'choque') : 'choque', look: 0.6 * ka, cabeca: 4 * ka, ...reta(SOLTO_O, { ...SOLTO_O, ...ikBaixo(1, 530, 520) }, ka), ...(ka > 0.5 ? { dedo: 'd' } : {}) });
    _aponta = { k: 'homem', sd: 1, alvo: V3(Q[0] + 30, 1.5, Q[1]) };
  } else if (t < 25.24) {
    // ——— 13 · "'eis o noivo! sai ao encontro!',": o NOIVO vem pela rua para a ESQUERDA (a câmera o acompanha) com os dois amigos de lâmpada na mão, sorrindo ———
    _cena = '13 eis'; _foco = ['noivo']; _alt = 0.30; noite(); ceu8(); _dirKey = 'noivoVem';
    const dx = -0.62 * clamp(t - 22.62, 0, 2.7), x0 = RUA_X + 6.0;
    const N13 = { d1: [x0 + 1.0 + dx, PZ - 1.4], noivo: [x0 + dx, PZ - 0.6], isaias: [x0 - 1.0 + dx, PZ - 1.4] };
    const al = [x0 + 0.9 * dx, 1.15, PZ - 1.0]; camAt(pos(al, 2, 7.8, 0.6), al, 40);   // a câmera os acompanha (0,9 da velocidade: o trio desliza devagar no quadro, nenhum chega à borda)
    P_('noivo', ...N13.noivo, { e: 'alegre', look: -0.4, ...passo(t, 6.5, 1) });
    for (const k of ['d1', 'isaias']) { P_(k, ...N13[k], { e: 'alegre', look: -0.4, ...LM2, ...passo(t, 6.5, SEED[k]) }); lampaEm(k, 0, 1); }
  } else if (t < 27.40) {
    // ——— 14 · "e geral acorda no susto": as mesmas cinco do 10; em "acorda" (25,92) os olhos se ABREM e a cabeça SOBE (0,35 s), assustadas (olhos de choque) ———
    _cena = '14 acorda'; const ks = ['i1', 'p1', 'p3', 'p2', 'i2'];   // [168 r2 · V1d] as mesmas do 10, p3 no meio
    _foco = MEIO3(ks); _alt = 0.25; noite(); ceu8();
    const S = ARC8(ks, GX, ZZ); camV(GX, ZZ, 25.24, 27.40, 0, 0);
    const ka = ease(t, 25.6, 25.95);
    grupoM(S, k => ({ e: ka < 0.35 ? 'sleep' : 'choque', queixo: 0.5 * (1 - ka), look: ka > 0.5 ? 0.4 : 0, blink: false }), () => 0.75);
    _grupo = { nome: 'geral', ks, n: 5 };
  } else if (t < 28.93) {
    // ——— 15 · "e começa a ajeitar as lâmpadas.": p1 e i1 de perto; ERGUEM a lâmpada à frente do peito; a chama de p1 (com óleo) CRESCE ———
    _cena = '15 ajeitar'; _foco = ['p1', 'i1']; _alt = 0.30; noite(); ceu8();
    const A = { p1: [RUA_X - 0.6, PZ], i1: [RUA_X + 0.6, PZ] };
    const al = [RUA_X, 1.0, PZ]; camMove(t, 27.40, 28.93, pos(al, -4, 5.6, 0.1), pos(al, -2, 5.4, 0.1), al, al, 40);
    const ke = ease(t, 27.45, 27.9), kx = ease(t, 27.5, 27.9);
    moca('p1', ...A.p1, { e: kx < 0.5 ? 'choque' : 'alegre', look: 0.0, queixo: 0.2, _pote: true }, { ...LJ, ...caminho(1, [[236, 672], [285, 630]], ke) }, lerp(0.75, 1.1, ease(t, 28.0, 28.6)));
    moca('i1', ...A.i1, { e: kx < 0.5 ? 'choque' : 'medo', look: 0.0, queixo: 0.2 }, { ...LJ, ...caminho(1, [[236, 672], [285, 630]], ke) }, 0.7);   // ergue a lâmpada (mão direita) à frente da barriga
  } else if (t < 31.23) {
    // ——— 16 · "as insensatas já entram em pânico:": duas imprudentes; as CHAMAS delas ENCOLHEM até apagar (a lâmpada estendida para fora, longe do corpo),
    //      elas olham a lâmpada, aflitas ———
    _cena = '16 panico'; _foco = ['i5', 'i1']; _alt = 0.30; noite(); ceu8();
    // [168 r2 · V1d] a outra é i5 (nunca a de pele mais escura no rosto do pânico); i1 fica à DIREITA na tela, como no 15 e no 17 (antes trocava de lado duas vezes)
    const P16 = { i5: [RUA_X + 0.45, PZ - 0.1], i1: [RUA_X + 1.6, PZ - 1.4] };   // i1 mais funda que no 15 (o corte 15→16 não pode ser jump cut: tamanho ≥ 15% diferente)
    const al = [RUA_X + 1.15, 1.0, PZ - 0.1]; camMove(t, 28.93, 31.23, pos(al, 17, 6.2, 0.1), pos(al, 16, 6.0, 0.1), al, al, 40);   // de outro ângulo (≥ 15° do 15 e do 17)
    const kl = ease(t, 29.0, 29.4);
    // i1: a mesma coreografia da r1 (sai da pose do fim do 15 e estende a lâmpada com a mão ESQUERDA, ABRE_E; o 17 começa dessa pose: regra 81)
    moca('i1', ...P16.i1, { e: t > 30.2 && t < 30.8 ? 'choque' : 'medo', look: lerp(0, -0.5, kl), queixo: 0.25 }, { ...SOLTO_O, ...caminho(-1, ABRE_E, kl, 1), ...caminho(1, [...SOBE_M].reverse(), kl) }, lerp(0.7, 0.0, ease(t, 29.2, 30.4)), -1);
    moca('i5', ...P16.i5, { e: t > 30.3 && t < 30.9 ? 'choque' : 'medo', look: -0.5, queixo: 0.25 }, LADO_E, lerp(0.7, 0.0, ease(t, 29.4, 30.6)), -1);
    _apaga168.push('i1', 'i5');
  } else if (t < 33.80) {
    // ——— 17 · "'dá um pouco do teu óleo, o meu tá acabando',": i1 (a chama quase apagada) estende a LÂMPADA para p1, pedindo (súplica); p1 segura o potinho ———
    _cena = '17 da oleo'; _foco = ['i1', 'p1']; _alt = 0.30; noite(); ceu8();
    const A = { p1: [RUA_X - 0.43, PZ], i1: [RUA_X + 0.43, PZ] };
    const al = [RUA_X, 1.0, PZ]; camMove(t, 31.23, 33.80, pos(al, -6, 5.6, 0.1), pos(al, -8, 5.4, 0.1), al, al, 40);
    const kp = ease(t, 31.3, 31.8);
    moca('p1', ...A.p1, { e: t > 33.3 ? 'sad' : 'alegre', look: 0.5 }, LJ, 1.1);
    moca('i1', ...A.i1, { e: t > 31.6 ? fT(31.6, 33.6) : 'medo', look: -0.5, cabeca: 3 }, { ...SOLTO_O, ...reta(LADO_E, PEDE, kp) }, 0.12 + 0.05 * Math.sin(t * 23), -1);
    _pede168 = { quem: 'i1', para: 'p1', a: 31.9, b: 33.7 };
  } else if (t < 35.40) {
    // ——— 18 · "e as prudentes ficam tipo,": p1 de perto, com pena (triste), aperta o potinho contra o peito ———
    _cena = '18 tipo'; _foco = ['p1']; _alt = 0.40; noite(); ceu8();
    const Q = [RUA_X - 0.6, PZ]; closeA(Q, 33.80, 35.40, -8, -6, 3.0, 2.85, 1.15, 38, -0.2);
    const kp = ease(t, 34.0, 34.5);
    moca('p1', ...Q, { e: 'sad', look: 0.3, cabeca: -3 * kp, _pote: true }, { ...LJ, ...caminho(-1, SOBE_J, kp) }, 1.1);
  } else if (t < 37.75) {
    // ——— 19 · "'não dá, senão falta pra todo mundo;": p1 BALANÇA A CABEÇA (não), triste e gentil, o potinho junto ao peito; i1 à direita, a lâmpada apagada ———
    _cena = '19 nao da'; _foco = ['p1', 'i1']; _alt = 0.30; noite(); ceu8();
    const A = { p1: [RUA_X - 0.6, PZ], i1: [RUA_X + 0.6, PZ] };
    const al = [RUA_X, 1.0, PZ]; camMove(t, 35.40, 37.75, pos(al, -8, 5.8, 0.1), pos(al, -6, 5.6, 0.1), al, al, 40);
    moca('p1', ...A.p1, { e: fT(35.44, 37.6), look: 0.5, nega: 8 * Math.sin((t - 35.4) * 8) * ease(t, 35.45, 35.7) * (1 - ease(t, 36.4, 36.7)), _pote: true }, POTE_SOBE, 1.1);
    moca('i1', ...A.i1, { e: 'sad', look: -0.5 }, PEDE, 0, -1);
  } else if (t < 39.20) {
    // ——— 20 · "vai comprar pra você'.": mais perto; p1 vira a cabeça e APONTA com a lâmpada a rua (o caminho da vila: "vá por ali"); i1 olha para lá ———
    _cena = '20 comprar'; _foco = ['p1', 'i1']; _alt = 0.30; noite(); ceu8();
    const A = { p1: [RUA_X - 0.6, PZ], i1: [RUA_X + 0.6, PZ] };
    const al = [RUA_X, 1.05, PZ]; const C20 = window._C20 || C20_168; camMove(t, 37.75, 39.20, pos(al, C20.y0, C20.d0, 0.1), pos(al, C20.y1, C20.d1, 0.1), al, al, 40);   // [168 r2] outro ângulo que o 19 (o corte 19→20 era quase um jump cut)
    const kv = ease(t, 37.8, 38.3);
    P_('p1', ...A.p1, { e: fT(37.8, 38.7), look: lerp(0.5, -0.6, kv), cabeca: -6 * kv, ...SOLTO_O, ...ikBaixo(1, 364, 672), ...caminho(-1, APONTA, kv) });   // a mão do potinho APONTA a rua (para a esquerda: para onde elas correm no 21)
    lampaEm('p1', 1, 1.1); poteEm('p1', -1);
    moca('i1', ...A.i1, { e: 'sad', look: lerp(-0.5, -0.7, kv), cabeca: -4 * kv }, { ...SOLTO_O, ...reta(PEDE, LM2, kv) }, 0, -1);
  } else if (t < 41.95) {
    // ——— 21 · "elas saem correndo pra comprar e, enquanto isso,": a câmera PARADA (regras 10/38/149: o deslocamento se mede na TELA); duas imprudentes CORREM para a
    //      ESQUERDA e saem do quadro pela borda (_sai, como a 'maria' aprovada: quem parte sai inteira, nunca fica fatiada no último quadro), as lâmpadas apagadas;
    //      p1 FICA (a lâmpada acesa, o potinho), triste, olhando-as ir: ela é o _foco do plano ———
    _cena = '21 correndo'; _alt = 0.25; noite(); ceu8(); _dirKey = 'compra';
    const F21 = window._F21 || F21_168;
    const al = [DX8 + F21.ax, 1.05, F21.az]; camAt(pos(al, F21.yaw, F21.d, F21.dy), al, 40);
    moca('p1', DX8 + F21.px, F21.pz, { e: 'sad', look: lerp(-0.2, -0.6, ease(t, 39.4, 39.9)) }, { ...SOLTO_O, ...ikBaixo(1, 364, 672), ...caminho(-1, [...APONTA].reverse(), ease(t, 39.3, 39.9)) }, 1.1);   // a mão do potinho que apontava no fim do 20 volta ao peito (regra 81)
    const tw = Math.max(0, t - F21.t0), P21 = {};
    for (const [k, [x, z, v0 = F21.v, t1 = 0, v1 = v0]] of Object.entries(F21.P)) P21[k] = [DX8 + x - (v0 * Math.min(tw, t1) + v1 * Math.max(0, tw - t1)), z];   // (cada uma: v0 m/s até t1 s de corrida, depois v1)
    grupoM(P21, k => ({ look: -0.5, e: 'medo', ...(t > F21.t0 ? passo(t, 9, SEED[k]) : {}) }), () => 0);
    _partida = Object.fromEntries(Object.entries(P21).map(([k, [x, z]]) => [k, proj(x, 1.0, z)[0]])); _sai = { ks: Object.keys(P21), desde: F21.t0 };
    // [168 r2 · b2] quem CORRE está no _foco (≥ 25% da altura) enquanto está inteira no quadro; sai do _foco só ao chegar à borda (como a 'maria' aprovada)
    _foco = ['p1', ...Object.keys(P21).filter(k => t < F21.foco[k])];   // janelas FIXAS: até chegar à borda (a AUDIT confere que até lá ela está inteira e ≥ 25%)
  } else if (t < 43.10) {
    // ——— 22 · "o noivo chega,": o NOIVO chega à casa da festa (de perto), sorrindo, andando para a esquerda, e para ———
    _cena = '22 chega'; _foco = ['noivo']; _alt = 0.40; noite(); ceu8(); _dirKey = 'noivoVem';
    const Q = [DX8 + 1.7, 0.6]; closeA([Q[0] + 0.05, Q[1]], 41.95, 43.10, 4, 3, 4.2, 4.0, 1.25, 38, -0.2);
    const dx = 0.3 * (1 - clamp((t - 41.95) / 0.5));   // 0,6 m/s até parar (o passo só enquanto anda)
    P_('noivo', Q[0] + dx, Q[1], { e: 'alegre', look: -0.3, ...(t < 42.45 ? passo(t, 6.5, 1) : {}) });
  } else if (t < 46.20) {
    // ——— 23 · "e quem tá com tudo pronto entra com ele pras bodas": [168 r2 · b1] de DENTRO do salão, em 3/4 (a câmera do lado da casa SEM a folha: a folha aberta
    //      nunca fica entre ela e o vão; ~33° do 24), a porta ABERTA à esquerda da tela. Um de cada vez, as prudentes p1 e p5 e, por último, o NOIVO ("entra com ELE")
    //      CRUZAM A SOLEIRA e atravessam para a DIREITA da tela (vêm pela rua junto da parede, entram pelo vão e seguem para dentro da festa), com a câmera PARADA:
    //      o deslocamento NA TELA ≥ 1/3 da largura (_partida). Lá fora, junto da parede, quem ainda não chegou ao vão está TODO atrás da parede e não é desenhado.
    //      Cada um está no _foco numa janela FIXA (C23.Q[k][4..5]: de quando já está inteiro no vão até chegar à borda da direita); o noivo termina junto da folha,
    //      a mão esquerda já subindo para ela (no 24 ele a fecha) ———
    _cena = '23 entram'; _alt = 0.25; dentro8(); portaF(PORTA_ABERTA); _dirKey = 'chega';
    const C23 = window._C23 || C23_168;
    const al = [DX8 + C23.ax, 1.1, FZ8 + C23.az]; camAt(pos(al, C23.yaw, C23.d, C23.dy), al, C23.fov);
    // o caminho (polilinha [x − DX8, z − FZ8]) andado a v m/s desde t0; no fim do caminho para (sem passo)
    const naLinha = (P, s) => { for (let i = 0; i < P.length - 1; i++) { const L = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]); if (s <= L || i === P.length - 2) { const f = Math.min(1, s / L); return [lerp(P[i][0], P[i + 1][0], f), lerp(P[i][1], P[i + 1][1], f), s < L || i < P.length - 2]; } s -= L; } };
    const P23 = {}; for (const [k, P, t0, v] of C23.Q) { const [x, z, anda] = naLinha(P, v * Math.max(0, t - t0)); P23[k] = [DX8 + x, FZ8 + z, anda && t > t0]; }
    // os três são desenhados o plano inteiro (nada surge nem some no meio do plano: A1); quem ainda está lá fora, junto da parede, fica escondido por ela (aparece no vão)
    const km = ease(t, C23.mao[0], C23.mao[1]);
    P_('noivo', P23.noivo[0], P23.noivo[1], { e: 'alegre', look: C23.look.noivo, ...(P23.noivo[2] ? passo(t, 6.5, 1) : {}), ...reta(SOLTO_O, { ...SOLTO_O, ...ikBaixo(-1, 150, 600) }, km) });
    for (const k of ['p1', 'p5']) moca(k, P23[k][0], P23[k][1], { e: 'alegre', look: C23.look[k], ...(P23[k][2] ? passo(t, 6.5, SEED[k]) : {}) }, null, 1.1);
    _foco = C23.Q.filter(q => t >= q[4] && t < q[5]).map(q => q[0]);   // janelas FIXAS: a AUDIT confere que dentro delas cada um está inteiro, à vista (PA) e ≥ 25%
    for (const [a, b, ks, nome] of C23.grupos) if (t >= a && t < b) _grupo = { nome, ks, n: ks.length };   // [168 r2c] as duas prudentes juntas; depois p5 com o noivo
    // [168 r2c] a PARTIDA conta só os quadros em que o ROSTO está À VISTA (fora da parede): o caminho escondido atrás dela não vale como deslocamento na tela
    _partida = Object.fromEntries(Object.entries(P23).filter(([k]) => cards[k].m.visible && !atrasDaParede168(rostoCartao(k))).map(([k, [x, z]]) => [k, proj(x, 1.0, z)[0]])); _sai = { ks: ['p1', 'p5', 'noivo'], desde: 43.10 };
    _porta168 = { th: PORTA_ABERTA, movendo: false };
  } else if (t < 47.65) {
    // ——— 24 · "e a porta fecha." (o MOMENTO-TÍTULO): de DENTRO do salão, o noivo põe a mão na folha aberta e a FECHA (a noite lá fora some no vão) ———
    _cena = '24 fecha'; _foco = ['noivo']; _alt = 0.40; dentro8();
    const kf = ease(t, 46.7, 47.32), th = lerp(PORTA_ABERTA, 0, kf);   // a mão chega à folha (46,2–46,55, devagar) e só então a folha gira (46,55–47,2)
    portaF(th);
    const C24 = { qx: -0.55, qz: -1.5, ax: -0.32, az: -0.84, yaw: 179.1, d: 5.0, r: 0.94, y: 1.01, ru: 0, rv: 680, ram: 0, sd: -1, anda: 1, reto: 1, ox: -0.33, oz: -0.23 };
    const Hc = PORTA_F.localToWorld(V3(C24.r, C24.y, -0.04)), Q = C24.anda ? [Hc.x + C24.ox, Hc.z + C24.oz] : [DX8 + C24.qx, FZ8 + C24.qz]; const al = [DX8 + C24.ax, 1.15, FZ8 + C24.az]; camAt(pos(al, C24.yaw, C24.d, 0.1), al, 40);
    poe('noivo', ...Q); const H = PORTA_F.localToWorld(V3(C24.r, C24.y, -0.04)), [u, v] = uvVis('noivo', H);
    const H1 = PORTA_F.localToWorld(V3(C24.r, C24.y, -0.04)), [u1] = uvVis('noivo', H1);   // solta devagar: a mão DESCE reto da folha (nunca passa pelo quadril)
    P_('noivo', ...Q, { e: t > 47.25 ? 'serenoN' : 'alegre', look: -0.4, cabeca: -3, ...(C24.anda && t > 46.73 && t < 47.29 ? passo(t, 6.5, 1) : {}),   /* o passo só enquanto ele anda ≥ 0,5 m/s com a folha */ ...SOLTO_O, ...(() => { const F = { ...SOLTO_O, ...(C24.ram ? ikRamo(C24.sd, u, v, C24.ram) : ikBaixo(C24.sd, u, v)) };   // na folha, o cotovelo sempre do MESMO lado (o ikBaixo trocava de ramo no meio do giro)
      const ka = ease(t, 46.2, 46.7), A0 = { ...SOLTO_O, ...ikBaixo(-1, 150, 600) };   // começa com a mão erguida do fim do 23
      const q = JSON.stringify(ikBaixo(C24.sd, u, v)) === JSON.stringify(ikRamo(C24.sd, u, v, 1)) ? 1 : -1;   // o MESMO ramo do cotovelo da pose na folha (sem troca no caminho)
      if (t < 47.36 && C24.reto) return ka >= 1 ? F : { ...SOLTO_O, ...ikRamo(C24.sd, lerp(150, u, ka), lerp(600, v, ka), q) };
      return t < 47.36 ? reta(A0, F, ka) : reta(F, { ...SOLTO_O, ...ikBaixo(C24.sd, u1 + C24.ru, C24.rv) }, ease(t, 47.36, 47.64)); })() });   // chega do repouso (o do fim do 23) e, ao soltar, desce reto
    _porta168 = { th, movendo: t > 46.7 && t < 47.32 + 0.034, mao: maoW('noivo', C24.sd), folha: H, k: 'noivo' };   /* (o quadro em que ela chega a 0 ainda é giro) */
    _obj = ['porta', [PORTA_F]];
  } else if (t < 49.85) {
    // ——— 25 · "mais tarde as outras voltam batendo:": a porta FECHADA; as imprudentes VOLTAM pela esquerda (as lâmpadas acesas de novo): i1 já na porta, BATE; i2 chegando ———
    _cena = '25 voltam'; _foco = ['i1']; _alt = 0.25; noite(); ceu8(); _dirKey = 'volta';
    // [168 r4 · regras 38/149] "voltam": a câmera PARADA; i1 já chegou à porta (no meio dela: os batentes longe da cabeça) e bate; i2 ENTRA no quadro pela borda da esquerda
    //   (_entra, até 'ate') e anda até perto da porta: cruza ≥ 1/3 da largura NA TELA (_partida); ela entra no _foco quando está inteira (como no 131 aprovado)
    const C25 = window._C25 || C25_168; const al = [DX8 + C25.ax, 1.0, C25.az]; camAt(pos(al, C25.yaw, C25.d, C25.dy), al, 40);
    const kw = clamp((t - 47.7) / C25.T);   // linear (com ease o começo e o fim do passo ficavam < 0,5 m/s)
    const P25 = { i1: [DX8 - 0.05, -1.55], i5: [DX8 + C25.x0 + C25.dx * kw, C25.z] };   // [168 r2 · V1d] i5 (antes i2) é quem chega
    _partida = { i5: proj(P25.i5[0], 1.0, P25.i5[1])[0] }; _entra = { ks: ['i5'], ate: C25.ate };
    const kb = 0.5 + 0.5 * Math.cos((t - 49.0) * 18);   // bate: a mão vai e volta na folha
    grupoM(P25, k => ({ e: 'sad', look: 0.5, ...(k !== 'i1' && t < 47.7 + C25.T && t > 47.7 ? passo(t, 6.5, SEED[k]) : {}) }), () => 0.9,
      k => k === 'i1' ? (t < 48.9 ? LM2 : { ...SOLTO_O, ...reta(LM2, BATE('i1', ...P25.i1, t > 49.05 ? kb : 1, 0.85), ease(t, 48.9, 49.05))   /* bate a 0,85 m: mais alto, a mão encosta no véu; mais baixo, os antebraços cruzam */ }) : null, k => k === 'i1' ? -1 : null);
    if (inteiro168('i5')) _foco = ['i1', 'i5'];
  } else if (t < 51.87) {
    // ——— 26 · "'senhor, senhor, abre!',": i1 de perto diante da porta fechada, a mão batendo na folha, pedindo (súplica: boca triste) ———
    _cena = '26 abre'; _foco = ['i1']; _alt = 0.40; noite(); ceu8();
    const Q = [DX8, -1.55]; closeA([Q[0] - 0.1, Q[1]], 49.85, 51.87, -8, -5, 4.3, 4.15, 1.45, 38, -0.6);
    const kb = 0.5 + 0.5 * Math.cos((t - 49.85) * 16) * (1 - ease(t, 51.2, 51.5));   // continua batendo, devagar para no fim
    moca('i1', ...Q, { e: fT(49.9, 51.4), look: 0.5, ergue: 0.3 }, BATE('i1', ...Q, kb), 0.9, -1);
  } else if (t < 55.92) {
    // ——— 27 · "e ele solta seco: 'de verdade, não conheço vocês'.": DENTRO, o noivo junto da porta fechada, sério (nunca bravo), a cabeça balança devagar ———
    _cena = '27 nao conheco'; _foco = ['noivo']; _alt = 0.40; dentro8();
    const Q = [DX8 + 0.7, FZ8 - 1.1]; closeA(Q, 51.87, 55.92, 192, 188, 3.6, 3.4, 1.3, 38, 0.0);
    P_('noivo', ...Q, { e: t > 53.3 ? fT(53.31, 55.3) : 'sad', look: -0.3, nega: 6 * Math.sin((t - 54.2) * 6) * ease(t, 54.2, 54.45) * (1 - ease(t, 55.0, 55.3)) });
  } else if (t < 58.05) {
    // ——— 28 · "e fica aquele silêncio pesado,": duas delas diante da porta fechada (a porta entre elas), de cabeça baixa, quietas; as lâmpadas acesas ———
    _cena = '28 silencio'; _foco = ['i1', 'i5'];   // [168 r2 · V1d] i5 (antes i2)
    _alt = 0.25; noite(); ceu8();
    const C28 = window._C28 || C28_168, P28 = { i5: [DX8 - C28.sx, C28.z], i1: [DX8 + C28.sx, C28.z] };
    const al = [DX8, 1.05, C28.z]; camMove(t, 55.92, 58.05, pos(al, C28.yaw, C28.d0, C28.dy), pos(al, C28.yaw, C28.d1, C28.dy), al, al, 40);
    grupoM(P28, k => ({ e: 'sad', queixo: 0.35, look: 0 }), () => 0.9);
  } else if (t < 60.90) {
    // ——— 29 · "porque ninguém sabe o dia nem a hora": i4 de perto, a lâmpada acesa, ERGUE o rosto para o céu da noite cheio de estrelas (vigiar) ———
    _cena = '29 hora'; _foco = ['i4']; _alt = 0.40; noite(); ceu8();
    const Q = [DX8 - 0.75, PZ]; closeA(Q, 58.05, 60.90, -6, -9, 2.9, 2.7, 1.5, 40, -0.65);
    const ku = ease(t, 58.3, 58.8);
    moca('i4', ...Q, { e: 'sad', ergue: 1.4 * ku, look: 0 }, LM2, 0.9);
  } else {
    // ——— 30 · "e é aí que a porta fechada fala mais que qualquer discurso.": a PORTA FECHADA, e i1 diante dela, a mão pousada na folha; a câmera se afasta devagar ———
    _cena = '30 porta'; _foco = ['i1']; _alt = 0.30; noite(); ceu8();
    const al = [DX8 + 0.05, 1.3, -1.5]; camMove(t, 60.90, DUR, pos(al, -16, 5.0, -0.25), pos(al, -10, 5.8, -0.1), al, al, 40);
    moca('i1', DX8, -1.55, { e: 'sad', queixo: 0.25, look: 0 }, BATE('i1', DX8, -1.55, 0), 0.9, -1);
    _obj = ['porta', [PORTA_F]];
  }
  // [168 r2] nenhuma ESTRELA junto de uma cabeça (a estrela colada no topo da cabeça vira coroa: regras 116/139): a que cair perto de uma cabeça no quadro não é desenhada
  if (_estrelas.length) { const vk = Object.keys(cards).filter(k => cards[k].m.visible);
    _estrelas = _estrelas.filter(m => { const q = proj(m.position.x, m.position.y, m.position.z); if (q[2] >= 1) return true;
      for (const k of vk) { const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 450, 292), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z), r = Math.abs(qe[0] - qf[0]);
        if (Math.abs(q[0] - qf[0]) < r + 0.09 && q[1] - qt[1] < 0.09 && q[1] > qf[1] - 0.15) { m.visible = false; return false; } }
      return true; }); }
