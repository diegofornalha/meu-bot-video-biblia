  // ——— [152] ajudantes do quadro (só câmera, adereços e poses já aprovadas: nenhum recurso novo de desenho, regra 191) ———
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');          // fala séria (129/133/137/139/148)
  const fM = (a, b) => fala(t, a, b, 'falaMedo', 'medo');          // a fala com medo (035/139): olhos de medo fixos, boca falaN
  const fP = (a, b) => fala(t, a, b, 'falaPerplexo', 'perplexo');  // a pergunta (133 rev 1)
  const fA2 = (a, b) => fala(t, a, b, 'falaAlegre', 'alegre');     // a fala alegre (regra 30)
  const fCe = (a, b) => fala(t, a, b, 'falaCego', 'abrindoCego');  // a fala do cego (055)
  const pulsoAc = (tt, ts, a = 5, d = 0.4) => ts.reduce((s, t0) => s + (tt > t0 && tt < t0 + d ? a * Math.sin(Math.PI * (tt - t0) / d) : 0), 0);
  const umB = (P, k, sd) => { const A = vai(P, k), n = sd < 0 ? ['armL', 'bendL'] : ['armR', 'bendR']; return { [n[0]]: A[n[0]], [n[1]]: A[n[1]], ...(k > 0.85 && P.concha ? { concha: P.concha } : {}) }; };
  const alE = (A, B, y = 1.0) => [(A[0] + B[0]) / 2, y, (A[1] + B[1]) / 2];
  const linA = (T, A, B) => { const k = clamp((t - T[0]) / (T[1] - T[0])); return [lerp(A[0], B[0], k), lerp(A[1], B[1], k), t > T[0] && t < T[1]]; };
  // Tobit CEGO (o 'abrindoCego' de 055: olhos abertos de pupila cinza e desfocada; ve 0 → 1 = volta a ver), o CAJADO na esquerda
  const tobit = (x, z, p = {}) => { P_('tobit', x, z, { e: 'abrindoCego', abre: 0.8, ve: 0, blink: false, look: 0, ...SOLTO_O, ...p }); _cego152 = { k: 'tobit', ve: p.ve ?? 0 }; };
  const praca = () => { amb('praca'); };
  const estr = () => { amb('campo'); semNevoa(); };
  const rio = () => { amb('campo'); PEDRA152.visible = true; PEDRA152.position.copy(PEDRA_P); scene.fog.near = RIO_NEVOA[0]; scene.fog.far = RIO_NEVOA[1]; { const h = new THREE.Color(AMB.campo.hor); scene.fog.color.setRGB(h.r, h.g, h.b, THREE.SRGBColorSpace); } RIO_M.material.map.offset.x = (t * 0.035) % 1; };   // (o rio olha ao longo da água até a PONTA do terreno: a névoa da cor do horizonte fecha ANTES dela, sem a faixa cinza da borda do mundo)
  // [r1 · bloqueante 4] a névoa do rio na cor que o CÉU MOSTRA no horizonte: o shader do céu escreve a cor linear sem converter (hor #cfe2ec sai 159,194,214) e a névoa saía 207,226,236 (a faixa clara com degrau)
  const quarto = () => { amb('casaQ'); casaLuz(); JANELA152.visible = true; };
  const lembra = () => { amb('lembra'); parab(); };
  // a FUMAÇA ESCURA (o espírito: só uma sombra de fumaça, sem rosto nem forma de gente) ao longo de um caminho (P0 → P1), k = 0..1
  const sombra = (P0, P1, k, n = 6, s = 0.38, o = 0.8) => { for (let i = 0; i < n; i++) { const q = clamp(k - i * 0.06), P = P0.clone().lerp(P1, q); P.y += 0.12 * Math.sin(t * 5 + i); fumo(P.x, P.y, P.z, s * (1 - 0.08 * i), o * (1 - 0.1 * i), '#3a3048'); } _espirito152 = { k }; };
  const fumacaSobe = (P, o = 0.7, n = 5) => { for (let i = 0; i < n; i++) { const a = ((t * 0.55 + i / n) % 1); fumo(P.x + 0.08 * Math.sin(t * 2 + i * 1.7), P.y + 0.1 + a * 1.1, P.z, 0.22 + 0.35 * a, o * (1 - a), '#e8e0d4'); } };

  if (t < 1.65) {
    // ——— 01 · "o tobias tá de boa em casa,": diante da casa (a praça de dia), TOBIAS tranquilo, sorrindo ———
    _cena = '01 tobias'; _foco = ['tobias']; _alt = 0.40; _fora = true;
    praca();
    { const al = [TOBIAS_H[0], 1.1, TOBIAS_H[1]]; camMove(t, 0, 1.65, pos(al, -14, 4.6, 0.0), pos(al, -12, 4.4, 0.0), al, al, 36); }
    P_('tobias', ...TOBIAS_H, { e: 'alegre', look: 0.2, ...SOLTO_O });
  } else if (t < 4.45) {
    // ——— 02 · "só que o pai dele, o tobit, tá cego do nada": TOBIT de perto, os olhos de CEGO (pupila cinza, desfocada), a esquerda no cajado, a direita TATEIA ———
    _cena = '02 cego'; _foco = ['tobit']; _alt = 0.40; _fora = true;
    praca();
    { const al = [TOBIT_H[0], 1.1, TOBIT_H[1]]; camMove(t, 1.65, 4.45, pos(al, 16, 4.4, 0.0), pos(al, 13, 4.2, 0.0), al, al, 36); }
    tobit(...TOBIT_H, { ...umB(TATEIA_D(t), ease(t, 1.8, 2.3) * (1 - ease(t, 3.85, 4.35)), 1) });
  } else if (t < 7.15) {
    // ——— 03 · "depois daquele acidente nojento com cocô de passarinho": a LEMBRANÇA na MOLDURA dourada; Tobit (ainda vendo) diante da casa; um PASSARINHO voa por cima dele,
    //      Tobit se assusta (choque) e a pupila dele fica CINZA (a cegueira começa) — nada de sujeira desenhada (elipse) ———
    _cena = '03 passarinho'; _foco = ['tobit']; _alt = 0.30; _fora = true;
    lembra();
    { const al = [TOBIT_H[0], 1.35, TOBIT_H[1]]; camAt(pos(al, -6, 5.6, 0.25), al, 36); }
    const kp = clamp((t - PASS_T[0]) / (PASS_T[1] - PASS_T[0])), kv = ease(t, ...PERDE_T);
    { const G = PASS[0]; G.visible = true; G.position.set(TOBIT_H[0] - 0.85 + 1.7 * kp, 2.25 - 0.2 * Math.sin(Math.PI * kp), TOBIT_H[1] + 0.2); G.rotation.set(0, 0, 0); G.scale.setScalar(2.2); G.userData.asa.rotation.x = 0.8 * Math.sin(t * 22); _passaros.push(G); }
    if (t < PERDE_T[0]) P_('tobit', ...TOBIT_H, { e: t < 5.9 ? 'serenoN' : 'surprised', look: 0.1, ...SOLTO_O });
    else tobit(...TOBIT_H, { abre: 0.8, ve: 1 - kv, ...SOLTO_O });
  } else if (t < 8.95) {
    // ——— 04 · "e fica preocupado com o futuro.": Tobit de perto, CEGO, o rosto baixa (preocupado: a boca de preocupação do cego), a mão tateando quieta ———
    _cena = '04 preocupado'; _foco = ['tobit']; _alt = 0.40; _fora = true;
    praca();
    { const al = [TOBIT_H[0], 1.15, TOBIT_H[1]]; camMove(t, 7.15, 8.95, pos(al, -18, 3.9, -0.05), pos(al, -16, 3.75, -0.05), al, al, 36); }
    const kq = ease(t, 7.5, 8.0);
    tobit(...TOBIT_H, { queixo: 0.3 * kq, cabeca: -2 * kq, ...umB(TATEIA_D(t), ease(t, 7.3, 7.8) * (1 - ease(t, 8.35, 8.85)), 1) });
  } else if (t < 10.20) {
    // ——— 05 · "aí o tobit chama o filho": Tobit CHAMA com a palma direita para si; TOBIAS vem andando da esquerda (câmera fixa) ———
    _cena = '05 chama'; _foco = ['tobias', 'tobit']; _alt = 0.30; _fora = true;
    praca();
    { const al = alE(TOBIAS_05[0], TOBIT_H, 1.0); camAt(pos(al, 6, 8.7, 0.05), al, 36); }
    const kc = ease(t, CHAMA_T_152[0], CHAMA_T_152[0] + 0.3), [x, z, anda] = linA(VEM_T, ...TOBIAS_05);
    const kc2 = kc * (1 - ease(t, 9.72, 10.12)), Ch = kc2 > 0.01 ? umB(CHAMA_D(t), kc2, 1) : {};
    tobit(...TOBIT_H, { ...(kc2 > 0.01 ? { ...SOLTO_O, ...Ch, concha: kc2 > 0.9 ? 'd' : undefined } : {}), ...(t > 9.52 ? { e: fCe(9.52, 10.17) } : {}) });
    P_('tobias', x, z, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...(anda ? passo(t, 7) : {}) });
    _grupo = { nome: 'pai e filho', ks: ['tobias', 'tobit'], n: 2, cabecas: true };
  } else if (t < 13.90) {
    // ——— 06 · "e manda: 'vai lá em rages buscar a prata que deixei com o gabael'": os dois; Tobit fala e APONTA LONGE com a direita (regra 173) ———
    _cena = '06 manda'; _foco = ['tobias', 'tobit']; _alt = 0.30; _fora = true;
    praca();
    { const al = alE(TOBIAS_H, [TOBIT_H[0] + 0.45, TOBIT_H[1]], 1.05); camMove(t, 10.20, 13.90, pos(al, 22, 6.9, 0.0), pos(al, 19, 6.7, 0.0), al, al, 36); }
    const kp = ease(t, ...APONTA_T) * (1 - ease(t, 13.2, 13.7));
    tobit(...TOBIT_H, { e: fCe(10.23, 13.61), ...umB(LONGE_D152, kp, 1) });
    if (kp > 0.85) _apontaLonge = { k: 'tobit', sd: 1, dir: 1 };
    P_('tobias', ...TOBIAS_H, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O });
    _grupo = { nome: 'pai e filho', ks: ['tobias', 'tobit'], n: 2, cabecas: true };
  } else if (t < 15.80) {
    // ——— 07 · "e o tobias fica tipo 'pera…'": TOBIAS de perto, PERPLEXO (as sobrancelhas erguidas) ———
    _cena = '07 pera'; _foco = ['tobias']; _alt = 0.40; _fora = true;
    praca();
    { const al = [TOBIAS_H[0], 1.15, TOBIAS_H[1]]; camMove(t, 13.90, 15.80, pos(al, -10, 3.8, -0.05), pos(al, -8, 3.65, -0.05), al, al, 36); }
    P_('tobias', ...TOBIAS_H, { e: t < 14.72 ? 'serenoN' : t < 15.46 ? 'perplexo' : fP(15.46, 15.66), look: 0.3, cabeca: 2 * ease(t, 14.75, 15.1), ...SOLTO_O });
  } else if (t < 18.40) {
    // ——— 08 · "e eu vou com quem, como é que acha o caminho?": Tobias pergunta, a palma direita para cima, o rosto vira para a esquerda (a rua) ———
    _cena = '08 comquem'; _foco = ['tobias']; _alt = 0.35; _fora = true;
    praca();
    { const al = [TOBIAS_H[0], 1.1, TOBIAS_H[1]]; camMove(t, 15.80, 18.40, pos(al, 18, 4.6, 0.1), pos(al, 16, 4.45, 0.1), al, al, 36); }
    const kp = ease(t, 16.1, 16.5) * (1 - ease(t, 17.85, 18.3)), kv = ease(t, 17.3, 17.75);
    P_('tobias', ...TOBIAS_H, { e: t < 16.03 ? 'perplexo' : fP(16.03, 18.22), look: lerp(0.3, -0.45, kv), cabeca: lerp(2, -2, kv), ...SOLTO_O, ...umB(FALA_PD152, kp, 1) });
  } else if (t < 20.62) {
    // ——— 09 · "do nada aparece um jovem super normal,": câmera FIXA; RAFAEL (um moço comum, túnica de viagem) ENTRA andando pela esquerda; Tobias vira o rosto para ele ———
    _cena = '09 aparece'; _foco = ['rafael', 'tobias']; _alt = 0.30; _fora = true;
    praca();
    { const al = alE(RAF_H0, TOBIAS_H, 1.0); camAt(pos(al, 4, 8.4, 0.05), al, 36); }
    const [x, z, anda] = linA(ANDA09_152, RAF_H0, RAF_H), kv = ease(t, ...OLHA09);
    P_('rafael', x, z, { e: 'alegre', look: 0.45, cabeca: 2, ...SOLTO_O, ...(anda ? passo(t, 7) : {}) });
    P_('tobias', ...TOBIAS_H, { e: t < 19.4 ? 'perplexo' : 'surprised', look: lerp(0.2, -0.45, kv), cabeca: lerp(0, -2, kv), ...SOLTO_O });
    _grupo = { nome: 'os dois', ks: ['rafael', 'tobias'], n: 2, cabecas: true };
  } else if (t < 24.35) {
    // ——— 10 · "dizendo 'eu sou azarias, filho de ananias, eu sei o caminho',": RAFAEL de perto, sorrindo; em "eu sou" ele se APRESENTA com a palma esquerda aberta para cima
    //      (o gesto de fala aprovado de 15/23: nada de mão no peito com caminho pela caixa do peito); a palma desce e em "eu sei o caminho" a direita APONTA o caminho ———
    _cena = '10 azarias'; _foco = ['rafael']; _alt = 0.40; _fora = true;
    praca();
    { const al = [RAF_H[0], 1.15, RAF_H[1]]; camMove(t, 20.62, 24.35, pos(al, 14, 3.9, -0.05), pos(al, 11, 3.75, -0.05), al, al, 36); }
    const kp = ease(t, ...PALMA10) * (1 - ease(t, ...SAI10)), ka = ease(t, ...APONTA10_152) * (1 - ease(t, 23.85, 24.3));
    const br = { ...umB(FALA_PE152, kp, -1), ...(ka > 0 ? umB(LONGE_D152, ka, 1) : {}) };
    P_('rafael', ...RAF_H, { e: fA2(21.32, 24.06), look: 0.3, ...SOLTO_O, ...br });
    if (ka > 0.85) _apontaLonge = { k: 'rafael', sd: 1, dir: 1 };
  } else if (t < 26.70) {
    // ——— 11 · "e ninguém percebe que é o rafael, anjo mesmo,": os três; Tobias e o pai conversam entre si (não olham para ele); ATRÁS de Rafael cresce uma luz quente
    //      (só o espectador vê: a luz fica atrás do cartão, nada muda nele — regra 194) ———
    _cena = '11 ninguem'; _foco = ['rafael', 'tobias', 'tobit']; _alt = 0.25; _fora = true;
    praca();
    { const al = alE(RAF_H, TOBIT_H, 1.0); camMove(t, 24.35, 26.70, pos(al, -4, 10.0, 0.1), pos(al, -2, 9.8, 0.1), al, al, 36); }
    const kl = ease(t, ...LUZ11);
    P_('rafael', ...RAF_H, { e: 'alegre', look: 0.3, ...SOLTO_O });
    P_('tobias', ...TOBIAS_H, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O });
    tobit(...TOBIT_H, { e: fCe(24.6, 25.4) });
    contraluzDe('rafael', 0.9 * kl); glowSemChao();
    _grupo = { nome: 'ninguém', ks: ['tobias', 'tobit'], n: 2, cabecas: true };
  } else if (t < 29.75) {
    // ——— 12 · "e ele vai junto até com o cachorro da família.": a ESTRADA; câmera FIXA; Rafael e Tobias ANDAM para a direita, o CACHORRO trota junto (≥ 1/3 da largura) ———
    _cena = '12 viagem'; _foco = ['rafael', 'tobias']; _alt = 0.28; _fora = true;
    estr();
    { const al = [MX - 0.4, 0.95, 0.6]; camAt(pos(al, 0, 8.0, 0.15), al, 36); }   // (Rafael, que sabe o caminho, vai NA FRENTE; os dois e o cachorro inteiros do 1º ao último quadro)
    const ka = clamp((t - ANDA12_152[0]) / (ANDA12_152[1] - ANDA12_152[0])), x = MX - 0.5 + 1.05 * ka, anda = t > ANDA12_152[0] && t < ANDA12_152[1];
    P_('rafael', x, EST_Z.rafael, { e: 'alegre', look: 0.45, ...SOLTO_O, ...(anda ? passo(t, 7) : {}) });
    P_('tobias', x - 0.85, EST_Z.tobias, { e: t < 27.3 ? 'serenoN' : 'alegre', look: 0.45, ...SOLTO_O, ...(anda ? passo(t, 7, 1.3) : {}) });
    cachorro(t, x - 0.4, EST_Z.cao, 1, anda);
    _partida = { tobias: proj(x - 0.85, 1.0, EST_Z.tobias)[0] };
    _grupo = { nome: 'os dois', ks: ['rafael', 'tobias'], n: 2, cabecas: true };
  } else if (t < 30.62) {
    // ——— 13 · "no rio tigre,": o RIO (a outra margem com palmeiras); Tobias na beira da água, Rafael e o cachorro na areia ———
    _cena = '13 rio'; _foco = ['tobias', 'rafael']; _alt = 0.25; _fora = true;
    rio();
    { const al = [MAR + 0.1, 1.0, 0.2]; camAt(pos(al, -70, 9.4, -0.3), al, 36); }
    P_('tobias', ...RIO_T, { e: 'alegre', look: -0.3, ...SOLTO_O });
    P_('rafael', ...RIO_R13, { e: 'alegre', look: -0.3, ...SOLTO_O });
    cachorro(t, RIO_C13[0], RIO_C13[1], -1, false);
    _grupo = { nome: 'os dois', ks: ['tobias', 'rafael'], n: 2, cabecas: true };
  } else if (t < 32.90) {
    // ——— 14 · "um peixe enorme tenta pegar o tobias,": câmera de LADO (a água à esquerda); um PEIXE ENORME pula da água na direção de Tobias, que RECUA assustado (choque) ———
    _cena = '14 peixe'; _foco = ['tobias']; _alt = 0.30; _fora = true;
    rio();
    { const al = [MAR, 0.95, -1.95]; camAt(pos(al, -90, 8.4, 0.35), al, 36); }
    const [a, b, c] = PULO14, k1 = clamp((t - a) / (b - a)), k2 = clamp((t - b) / (c - b));
    const P = t < b ? PEIXE_A.clone().lerp(PEIXE_B, k1) : PEIXE_B.clone().lerp(PEIXE_N, k2); P.y = t < b ? 0.55 * Math.sin(Math.PI / 2 * k1) + 0.05 : 0.55 * Math.cos(Math.PI / 2 * k2) + 0.05;
    PEIXE.visible = t > a; PEIXE.position.copy(P); PEIXE.position.x -= 0.25; PEIXE.rotation.set(0, -Math.PI / 2, t < b ? 0.5 * (1 - k1) : -0.5 * k2); PEIXE.updateMatrixWorld(true);
    respingo(PEIXE_A, t - a, 1.6); respingo(PEIXE_N, t - c, 1.6);
    const kr = ease(t, ...RECUA14), z = lerp(RIO_T16[0][1], RIO_T16[0][1] + 0.55, kr);
    P_('tobias', RIO_T16[0][0], z, { e: t < 31.0 ? 'alegre' : t < 31.75 ? 'serenoN' : 'surprised', look: -0.45, cabeca: -2, lean: 4 * kr, ...SOLTO_O });
    _peixe152 = { fase: 'pulo', vis: PEIXE.visible };
  } else if (t < 34.15) {
    // ——— 15 · "e o rafael já corta:": RAFAEL de perto, firme e calmo, a palma direita para cima na direção do rio ———
    _cena = '15 corta'; _foco = ['rafael']; _alt = 0.40; _fora = true;
    rio();
    { const al = [RIO_R[0], 1.15, RIO_R[1]]; camMove(t, 32.90, 34.15, pos(al, -66, 3.9, -0.05), pos(al, -64, 3.75, -0.05), al, al, 36); }
    const kp = ease(t, 33.3, 33.7);
    P_('rafael', ...RIO_R, { e: t < 33.62 ? 'serenoN' : fN(33.62, 33.96), look: -0.45, cabeca: -2, ...SOLTO_O, ...umB(FALA_PE152, kp, -1) });
  } else if (t < 35.95) {
    // ——— 16 · "'agarra e puxa pra margem',": câmera de LADO, de perto; [r1 · bloqueante 3] as DUAS mãos de Tobias fecham no DORSO do peixe ("agarra" 34,21) e ele PUXA:
    //      o corpo inclina para TRÁS (para a areia) e ele anda de costas para a margem; o peixe vai PRESO às mãos (a posição e o giro dele saem das mãos-alvo DESENHADAS); na
    //      areia as mãos soltam e o peixe cai deitado no chão; os braços voltam ao lado do corpo antes do corte ———
    _cena = '16 puxa'; _foco = ['tobias']; _alt = 0.30; _fora = true;
    rio();
    { const al = [MAR, 1.05, CAM16[0]]; camAt(pos(al, -90, CAM16[1], 0.2), al, 36); }
    const kg = ease(t, ...AGARRA16), kl = ease(t, ...LEAN16) * (1 - ease(t, ...ENDIREITA16)), ks = clamp((t - SOLTA16[0]) / (SOLTA16[1] - SOLTA16[0])), kv = ease(t, ...VOLTA16);
    const [x, z, anda] = linA(PUXA16, RIO_T16[0], RIO_T16P), kp = clamp((t - PUXA16[0]) / (PUXA16[1] - PUXA16[0]));
    const PEGA = { ...SOLTO_O, ...ikBaixo(-1, ...PEGA16[0]), ...ikBaixo(1, ...PEGA16[1]) }, FIM = { ...SOLTO_O, ...ikBaixo(1, ...FOLHA_MAO17B) }, AR = kv > 0 ? reta(PEGA, FIM, kv) : reta(SOLTO_O, PEGA, lerp(0.45, 1, kg));   // (no fim a mão esquerda ao lado do corpo e a direita baixa à frente: a pose do 17, que já tem a folha nela)   // (no corte as mãos já descem para o peixe)
    P_('tobias', x, z, { e: 'serenoN', look: -0.45, cabeca: -2, lean: LEAN16_G * kl, ...AR, ...(anda ? passo(t, 6.5) : {}) });
    // o peixe: as duas PEGAS (no dorso: PX_PEGA no corpo do peixe) nas mãos-alvo; o eixo do peixe = a linha entre as mãos; 0,12 m à frente do cartão (para a câmera)
    { const GL = poseCartao('tobias', ...PEGA16[0]), GR = poseCartao('tobias', ...PEGA16[1]), F = cam.position.clone().sub(cards.tobias.m.position); F.y = 0; F.normalize();
      const X = GR.clone().sub(GL).normalize(), Z = F.clone().addScaledVector(X, -F.dot(X)).normalize(), Y = Z.clone().cross(X);
      PEIXE.visible = true; PEIXE.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)); PEIXE.position.set(0, 0, 0); PEIXE.updateMatrixWorld(true);
      const o = PEIXE.localToWorld(V3(0, PX_PEGA[1], 0)), C = GL.clone().add(GR).multiplyScalar(0.5).addScaledVector(F, 0.12).sub(o);
      if (ks > 0) C.copy(C.clone().lerp(PEIXE_17, ks));   // (solto: fica DEITADO na pedra chata, onde as mãos o puseram)
      PEIXE.position.copy(C); PEIXE.updateMatrixWorld(true); }
    folhaNaPedra152();   // (a FOLHA larga na pedra, ao lado de onde ele põe o peixe: no 17 ela já está na mão dele)
    respingo(V3(PEIXE.position.x, 0.02, RIO_T16[0][1] - 0.35), t - CORTES[15], 1.4);   // (a água de onde ele o tirou)
    if (kg >= 1 && ks <= 0) for (const sd of [-1, 1]) segura('peixe', 'tobias', sd, PEIXE.localToWorld(V3(sd * PX_PEGA[0], PX_PEGA[1], 0)), '#7a9fd0');
    _peixe152 = { fase: 'puxa', vis: true, mao: kg >= 1 && ks <= 0 ? maoW('tobias', -1) : null, P: PEIXE.localToWorld(V3(-PX_PEGA[0], PX_PEGA[1], 0)), kp };
  } else if (t < CORTE17B) {
    // ——— 17 · "aí ele ainda orienta": o PEIXE INTEIRO na areia (nada é cortado na tela); Rafael explica com a palma; Tobias escuta ———
    _cena = '17 orienta'; _foco = ['rafael', 'tobias']; _alt = 0.28; _fora = true;
    rio();
    { const al = [MAR + 0.1, 0.95, AL17_Z]; camMove(t, 35.95, CORTE17B, pos(al, -80, AL17_D[0], 2.0), pos(al, -78, AL17_D[1], 2.0), al, al, 36); }
    PEIXE.visible = true; PEIXE.position.copy(PEIXE_17); PEIXE.rotation.set(0, -Math.PI / 2, 0); PEIXE.updateMatrixWorld(true);
    const kp = ease(t, 36.3, 36.7);
    P_('rafael', ...RIO_R17, { e: fN(36.62, 37.05), look: -0.45, cabeca: -2, ...SOLTO_O, ...umB(FALA_J, kp, 1) });   // (a mão de FORA, longe da mão de Tobias)
    P_('tobias', ...RIO_T16[1], { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...ikBaixo(1, ...FOLHA_MAO17B) }); folhaNaMao152();   // (a FOLHA larga já na mão: é nela que as partes vão)
    _peixe152 = { fase: 'inteiro', vis: true };
    _grupo = { nome: 'os dois', ks: ['rafael', 'tobias'], n: 2, cabecas: true };
  } else if (t < 41.80) {
    // ——— 17b · "a separar coração, fígado e fel" + 18 "porque isso vai servir pra curar e expulsar espírito.": [r1 · bloqueante 2] de PERTO, Tobias AJOELHADO junto do peixe (inteiro, sem corte nem sangue); a mão ESQUERDA tira do lado
    //      do peixe o CORAÇÃO ("coração" 37,45), o FÍGADO ("fígado" 37,98) e o FEL ("fel" 38,33) — cada um sai do peixe na mão e vai para a FOLHA larga que a mão direita segura
    //      (a mesma folha que, fechada, é a TROUXINHA do 24 e do 28) ———
    _cena = '17b separa'; _foco = ['tobias']; _alt = 0.40; _fora = true;
    rio();
    PEIXE.visible = true; PEIXE.position.copy(PEIXE_17); PEIXE.rotation.set(0, -Math.PI / 2, 0); PEIXE.updateMatrixWorld(true);
    { const al = [PEIXE_17.x, CAM17B[0], PEIXE_17.z + CAM17B[1]]; camMove(t, CORTE17B, 41.80, pos(al, -80, CAM17B[2], CAM17B[3]), pos(al, -77, CAM17B[2] - 0.35, CAM17B[3]), al, al, 36); }   // (UM plano só, a câmera chega devagar: o 18 de antes virou o fim deste)
    const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); Rt.y = 0; Rt.normalize(); const Fw = V3(0, 0, 1).applyQuaternion(cam.quaternion); Fw.y = 0; Fw.normalize();   // (Fw: para a câmera)
    const TK = V3(T17B[0], 0, T17B[1]);   // (= PEIXE_17 + SEP17B[0] para a direita na tela + SEP17B[1] para a câmera, medido nesta câmera)   // (junto do peixe: PEIXE_17 + 0,55 m para a direita na tela + 0,15 m para a câmera, medido)
    const sideF = [1, -1].map(sz => PEIXE.localToWorld(V3(PEGA17B[0], PEGA17B[1], sz * 0.02))).sort((a, b) => a.distanceTo(cam.position) - b.distanceTo(cam.position))[0];   // (no alto do lado do peixe VOLTADO para a câmera, junto da cabeça)
    // a folha na mão DIREITA (o cabo na mão, a folha para a esquerda, diante do corpo), deitada e um pouco virada para a câmera
    const R_UV = FOLHA_MAO17B; P_('tobias', TK.x, TK.z, { e: 'serenoN', look: -0.3, cabeca: -2, ...SOLTO_O, ...ikBaixo(1, ...R_UV) }); folhaNaMao152();
    // as três viagens da mão esquerda: [chega no peixe, a parte saiu (cresce do peixe), pousa na folha, x na folha]
    const P0 = poseCartao('tobias', ...MAO_E17B0); let H = P0, dono = null;
    SEPARA17B.forEach(([a, b, c, sx], i) => { const M = Object.values(PARTES)[i], nome = Object.keys(PARTES)[i], S = naFolha152(i), prev = i ? naFolha152(i - 1) : P0, ida = i ? SEPARA17B[i - 1][2] : CORTE17B;
      if (t >= ida && t < a) H = prev.clone().lerp(sideF, ease(t, ida, a));
      else if (t >= a && t < b) H = sideF.clone();
      else if (t >= b && t < c) { const k = ease(t, b, c); H = sideF.clone().lerp(S, k); H.y += 0.03 * Math.sin(Math.PI * k); }
      else if (t >= c && (i === 2 || t < SEPARA17B[i + 1][0])) H = S.clone();
      if (t >= a) { M.visible = true; M.scale.setScalar(Math.max(0.05, t < b ? ease(t, a, b) : 1)); M.position.copy(t < b ? sideF : t < c ? H : S); if (t >= b && t < c) dono = nome; M.updateMatrixWorld(true); } });
    // [ex-18] depois do fel: a mão esquerda volta para o lado do corpo (gira no ombro), ele olha a folha e ASSENTE ("servir" ~40,0, alegre) e a folha se FECHA na trouxinha
    const kv = ease(t, ...VOLTA18), L = { ...SOLTO_O, ...ikRamo(-1, ...uvVis('tobias', H), -1) }, AL = kv > 0 ? giraOmbro(L, SOLTO_O, -1, kv) : L;
    P_('tobias', TK.x, TK.z, { e: t < 40.0 ? 'serenoN' : 'alegre', look: -0.3, cabeca: -2, aceno: pulsoAc(t, [40.0, 40.6], 7, 0.35), ...SOLTO_O, armL: AL.armL, bendL: AL.bendL, ...ikBaixo(1, ...R_UV) });
    { const kf = ease(t, ...FECHA18);
      if (kf > 0) { folhaNaMao152(); FOLHA152.scale.set(1, 1, 1 - 0.8 * kf); FOLHA152.visible = kf < 1; FOLHA152.updateMatrixWorld(true); Object.values(PARTES).forEach((M, i) => { M.visible = kf < 0.6; M.scale.setScalar(Math.max(0.05, 1 - kf)); M.position.copy(naFolha152(i)); M.updateMatrixWorld(true); }); trouxaNaMao152(kf); } }
    if (dono) segura(dono, 'tobias', -1, PARTES[dono].position, '#' + PARTES[dono].material.color.getHexString());
    _obj = ['coração, fígado e fel', [PEIXE, FOLHA152, ...Object.values(PARTES).filter(m => m.visible)]]; _objMin = OBJ17B;
    _peixe152 = { fase: 'inteiro', vis: true };
  } else if (t < 43.72) {
    // ——— 19 · "no meio da estrada o rafael solta:": a ESTRADA; câmera FIXA; andam para a direita; Rafael VIRA o rosto para Tobias ———
    _cena = '19 estrada'; _foco = ['rafael', 'tobias']; _alt = 0.28; _fora = true;
    estr();
    { const al = [MX + 29.9, 0.95, 0.6]; camAt(pos(al, 0, 9.0, 0.15), al, 36); }
    const ka = clamp((t - ANDA19[0]) / (ANDA19[1] - ANDA19[0])), x = MX + 29.65 + 1.4 * ka, anda = t > ANDA19[0] && t < ANDA19[1], kv = ease(t, ...VIRA19);
    P_('rafael', x - 0.8, EST_Z.rafael, { e: 'serenoN', look: 0.45, cabeca: 2 * kv, ...SOLTO_O, ...(anda ? passo(t, 7) : {}) });
    P_('tobias', x, EST_Z.tobias, { e: 'alegre', look: 0.45, ...SOLTO_O, ...ikBaixo(1, ...FOLHA_MAO17B), ...(anda ? passo(t, 7, 1.3) : {}) }); trouxaNaMao152();   // [r1] a TROUXINHA na mão (a do 17b/18)
    cachorro(t, x - 0.4, EST_Z.cao, 1, anda);
    _grupo = { nome: 'os dois', ks: ['rafael', 'tobias'], n: 2, cabecas: true };
  } else if (t < 44.85) {
    // ——— 20 · "'quando chegar": Rafael de perto, sereno, aponta ADIANTE com a direita ———
    _cena = '20 quando'; _foco = ['rafael']; _alt = 0.40; _fora = true;
    estr();
    { const al = [MX + 30.25, 1.15, EST_Z.rafael]; camMove(t, 43.72, 44.85, pos(al, -10, 3.9, -0.05), pos(al, -9, 3.8, -0.05), al, al, 36); }
    const kp = ease(t, ...APONTA20);
    P_('rafael', MX + 30.25, EST_Z.rafael, { e: fN(43.81, 44.87), look: 0.45, ...SOLTO_O, ...umB(LONGE_D152, kp, 1) });
    if (kp > 0.85) _apontaLonge = { k: 'rafael', sd: 1, dir: 1 };
  } else if (t < 46.62) {
    // ——— 20b · "na casa do raguel, pede a sara em casamento'": na MOLDURA dourada (o que Rafael descreve), RAGUEL e SARA diante da casa deles, serenos ———
    _cena = '20b raguel'; _foco = ['sara', 'raguel']; _alt = 0.30; _fora = true;
    lembra();
    { const al = alE(SARA_Q, RAG, 1.05); camMove(t, 44.85, 46.62, pos(al, -6, 5.6, 0.05), pos(al, -4, 5.4, 0.05), al, al, 36); }
    P_('raguel', ...RAG, { e: 'serenoSorri', look: -0.2, ...SOLTO_O });
    P_('sara', ...SARA_Q, { e: 'serenoN', look: 0.2, ...SOLTO_O });
    _grupo = { nome: 'raguel e sara', ks: ['sara', 'raguel'], n: 2, cabecas: true };
  } else if (t < 47.60) {
    // ——— 21 · "e o tobias trava:": de volta à ESTRADA, câmera FIXA; Tobias ia andando e PARA de repente, o rosto em CHOQUE ———
    _cena = '21 trava'; _foco = ['tobias']; _alt = 0.32; _fora = true;
    estr();
    { const al = [MX + 31.9, 1.0, EST_Z.tobias]; camAt(pos(al, -14, 5.6, 0.1), al, 36); }
    const [x, z, anda] = linA([46.62, 47.2], [MX + 31.5, EST_Z.tobias], [MX + 31.9, EST_Z.tobias]);
    P_('tobias', x, z, { e: t < 47.2 ? 'serenoN' : 'medo', look: -0.3, ...SOLTO_O, ...(anda ? passo(t, 7) : {}) });
  } else if (t < 51.28) {
    // ——— 22 · "'como assim, se sete caras já morreram na noite de núpcias?'": Tobias de perto, com MEDO (falaMedo), a palma direita para cima (a pergunta) ———
    _cena = '22 comoassim'; _foco = ['tobias']; _alt = 0.40; _fora = true;
    estr();
    { const al = [MX + 31.9, 1.15, EST_Z.tobias]; camMove(t, 47.60, 51.28, pos(al, -10, 3.8, -0.05), pos(al, -7, 3.65, -0.05), al, al, 36); }
    const kp = ease(t, ...PALMA22);
    P_('tobias', MX + 31.9, EST_Z.tobias, { e: t < 47.63 ? 'medo' : fM(47.63, 50.78), look: -0.4, ...SOLTO_O, ...umB(FALA_PD152, kp, 1) });
  } else if (t < 53.85) {
    // ——— 23 · "e o rafael: 'queima o coração e o fígado,": Rafael de perto, sereno, a palma esquerda para cima (calma) ———
    _cena = '23 queima'; _foco = ['rafael']; _alt = 0.40; _fora = true;
    estr();
    { const al = [MX + 30.25, 1.15, EST_Z.rafael]; camMove(t, 51.28, 53.85, pos(al, -16, 3.9, -0.05), pos(al, -14, 3.75, -0.05), al, al, 36); }
    const kp = ease(t, ...CALMA23);
    P_('rafael', MX + 30.25, EST_Z.rafael, { e: t < 52.27 ? 'serenoN' : fN(52.27, 53.68), look: 0.45, cabeca: 2, ...SOLTO_O, ...umB(FALA_PE152, kp, -1) });
  } else if (t < 55.70) {
    // ——— 24 · "a fumaça espanta o asmodeu'.": na MOLDURA dourada (o que Rafael ensina): TOBIAS ao lado do BRASEIRO; a fumaça clara SOBE e uma SOMBRA de fumaça escura FOGE
    //      para o alto, para o lado OPOSTO ao dele, até sair do quadro; Tobias acompanha com o rosto (a sombra nunca passa por ele) ———
    _cena = '24 fumaca'; _foco = ['tobias']; _alt = 0.30; _fora = true;
    lembra();
    { const al = [lerp(QT[0], BRAS_P.x, 0.5), 1.0, 0.3]; camAt(pos(al, -6, 4.9, 0.3), al, 36); }
    P_('tobias', ...QT, { e: t < FOGE24[0] ? 'serenoN' : t < 55.15 ? 'surprised' : 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O });   // (o espanto volta ao sereno DENTRO do plano: o corte 24 → 25 com o mesmo olho, regra 81)
    BRASEIRO.visible = true; BRASEIRO.position.copy(BRAS_P); BRASEIRO.updateMatrixWorld(true);
    TROUXA.visible = true; TROUXA.position.set(BRAS_P.x, BRAS_H + 0.035, BRAS_P.z); TROUXA.updateMatrixWorld(true);   // [r1] a MESMA trouxinha (a folha fechada do 17b) sobre as brasas
    fumacaSobe(V3(BRAS_P.x, BRAS_H, BRAS_P.z), 0.75 * ease(t, FUMA24[0], FUMA24[0] + 0.4));
    const kf = clamp((t - FOGE24[0]) / (FOGE24[1] - FOGE24[0]));
    if (kf > 0 && kf < 1) sombra(V3(BRAS_P.x, 1.1, BRAS_P.z), V3(BRAS_P.x + 1.7, 3.4, BRAS_P.z - 0.5), kf);
    _obj = ['o braseiro', [BRASEIRO]]; _brasa152 = { cena: '24' };
  } else if (t < 56.85) {
    // ——— 25 · "chega lá,": a casa de RAGUEL (de dia); câmera FIXA; Tobias e Rafael CHEGAM andando pela direita; Raguel e Sara diante da casa ———
    _cena = '25 chega'; _foco = ['raguel', 'tobias', 'rafael']; _alt = 0.25; _fora = true;
    praca();
    { const al = [AX - 14.4, 1.0, 0.4]; camAt(pos(al, 4, 9.8, 0.1), al, 36); }
    const [x, z, anda] = linA(CHEGA25, CHEGA_Q.tobias, TOB_Q), [x2, z2] = linA(CHEGA25, CHEGA_Q.rafael, RAF_Q);
    P_('tobias', x, z, { e: 'serenoN', look: -0.45, ...SOLTO_O, ...(anda ? passo(t, 7) : {}) });
    P_('rafael', x2, z2, { e: 'alegre', look: -0.45, ...SOLTO_O, ...(anda ? passo(t, 7, 1.3) : {}) });
    P_('raguel', ...RAG, { e: 'serenoN', look: 0.45, ...SOLTO_O });
    _grupo = { nome: 'os três', ks: ['raguel', 'tobias', 'rafael'], n: 3, cabecas: true };
  } else if (t < 58.20) {
    // ——— 26 · "o raguel reconhece o parentesco,": Raguel e Tobias; o rosto de Raguel vai da surpresa à ALEGRIA e ele abre os braços (palmas para cima) ———
    _cena = '26 reconhece'; _foco = ['raguel', 'tobias']; _alt = 0.32; _fora = true;
    praca();
    { const al = alE(RAG, TOB_Q, 1.05); camMove(t, 56.85, 58.20, pos(al, 10, 5.4, 0.0), pos(al, 12, 5.2, 0.0), al, al, 36); }
    const ka = ease(t, ...ABRE26) * (1 - ease(t, 57.7, 58.1));
    P_('raguel', ...RAG, { e: t < 57.0 ? 'serenoN' : t < 57.4 ? 'surprised' : 'alegre', look: 0.45, cabeca: 2, ...vai(FESTA_A, ka), ...(ka > 0.85 ? { concha: true } : {}) });
    P_('tobias', ...TOB_Q, { e: t < 57.2 ? 'serenoN' : 'serenoSorri', look: -0.45, cabeca: -2, ...SOLTO_O });
    _grupo = { nome: 'raguel e tobias', ks: ['raguel', 'tobias'], n: 2, cabecas: true };
  } else if (t < 59.65) {
    // ——— 27 · "hesita mas aceita,": Raguel e Sara; Raguel BAIXA o rosto (hesita), depois ASSENTE sorrindo ("aceita") ———
    _cena = '27 aceita'; _foco = ['sara', 'raguel']; _alt = 0.32; _fora = true;
    praca();
    { const al = alE(SARA_Q, RAG, 1.05); camMove(t, 58.20, 59.65, pos(al, 14, 5.9, 0.0), pos(al, 12, 5.7, 0.0), al, al, 36); }
    const kh = ease(t, ...HESITA27) * (1 - ease(t, 58.85, 59.1));
    P_('raguel', ...RAG, { e: t < 58.28 ? 'alegre' : t < 58.95 ? 'perplexo' : 'alegre', look: 0.3, queixo: 0.25 * kh, cabeca: -2 * kh, aceno: pulsoAc(t, ACEITA27, 9, 0.4), ...SOLTO_O });
    P_('sara', ...SARA_Q, { e: t < 59.0 ? 'serenoN' : 'serenoSorri', look: 0.45, ...SOLTO_O });
    _grupo = { nome: 'raguel e sara', ks: ['sara', 'raguel'], n: 2, cabecas: true };
  } else if (t < 61.20) {
    // ——— 28 · "o tobias faz o combinado,": o QUARTO de noite; Tobias põe a TROUXINHA no BRASEIRO com a mão; a fumaça clara começa a subir ———
    _cena = '28 combinado'; _foco = ['tobias']; _alt = 0.32; _fora = true;
    quarto();
    { const al = [lerp(QT[0], BRAS_P.x, 0.5), 0.95, 0.45]; camAt(pos(al, 6, 4.6, 0.25), al, 36); }
    BRASEIRO.visible = true; BRASEIRO.position.copy(BRAS_P); BRASEIRO.updateMatrixWorld(true);
    const kp = ease(t, ...POE28), D0 = V3(BRAS_P.x - 0.3, 0.98, BRAS_P.z + 0.15), D1 = V3(BRAS_P.x, BRAS_H, BRAS_P.z), Tp = D0.clone().lerp(D1, kp);
    poe('tobias', ...QT);
    const AT0 = { ...SOLTO_O, ...maoNoB('tobias', 1, Tp) }, kr = ease(t, ...VOLTA28), AT = kr > 0 ? giraOmbro(AT0, SOLTO_O, 1, kr) : AT0;   // (depois de pôr, a mão VOLTA ao lado do corpo DENTRO do plano: o corte 28 → 29 com a mesma pose, regra 81;
    //  o braço quase esticado GIRA no ombro, o cotovelo no meio do braço: nunca a mão no quadril com o cotovelo aberto)
    P_('tobias', ...QT, { e: 'serenoN', look: 0.45, cabeca: 2, ...AT });
    TROUXA.visible = true; TROUXA.position.copy(Tp); TROUXA.updateMatrixWorld(true); if (kp < 0.98) segura('trouxinha', 'tobias', 1, maoW('tobias', 1), '#9cc46a');
    fumacaSobe(V3(BRAS_P.x, BRAS_H, BRAS_P.z), 0.7 * ease(t, POE28[1], POE28[1] + 0.5));
    _brasa152 = { cena: '28', mao: kp < 0.98 };
  } else if (t < 62.20) {
    // ——— 29 · "o espírito foge": o quarto mais aberto; da fumaça sai a SOMBRA escura (sem rosto) e FOGE pela porta escura; Tobias e Sara olham, em choque ———
    _cena = '29 foge'; _foco = ['sara', 'tobias']; _alt = 0.28; _fora = true;
    quarto();
    { const al = [KX - 0.45, 1.0, 0.3]; camAt(pos(al, 0, 7.4, 0.2), al, 36); }
    BRASEIRO.visible = true; BRASEIRO.position.copy(BRAS_P); BRASEIRO.updateMatrixWorld(true);
    TROUXA.visible = false;
    fumacaSobe(V3(BRAS_P.x, BRAS_H, BRAS_P.z), 0.6);
    const kf = clamp((t - FOGE29[0]) / (FOGE29[1] - FOGE29[0]));
    if (kf < 1) sombra(V3(BRAS_P.x, 2.75, BRAS_P.z), V3(PORTA_Q.x, 2.25, PORTA_Q.z), kf, 6, 0.34, 0.85);   // (a fumaça escura foge POR CIMA das cabeças até o alto do vão da porta: nunca alinhada com uma cabeça, regra 147)
    P_('tobias', ...QT, { e: t < 61.45 ? 'serenoN' : 'medo', look: 0.45, ...SOLTO_O });
    P_('sara', ...QS, { e: t < 61.45 ? 'serenoN' : 'medo', look: 0.45, ...SOLTO_O });
    _grupo = { nome: 'os dois', ks: ['sara', 'tobias'], n: 2, cabecas: true };
  } else if (t < 64.40) {
    // ——— 30 · "e o rafael vai lá e prende ele no egito,": o DESERTO de noite clara, as PIRÂMIDES ao fundo; a sombra escura desce no JARRO e a mão de Rafael põe a TAMPA ———
    _cena = '30 egito'; _foco = ['rafael']; _alt = 0.32; _fora = true;
    amb('noiteE'); semNevoa();
    { const al = [lerp(EG_R[0], EG_J.x, 0.4), 1.0, 0.45]; camAt(pos(al, -6, 4.8, -0.35), al, 36); }   // (a câmera BAIXA: o horizonte passa na altura dos joelhos, as pirâmides atrás, nunca na cabeça)
    JARRO.visible = true; JARRO.position.copy(EG_J); JARRO.updateMatrixWorld(true);
    const ks = clamp((t - PRENDE30[0]) / (PRENDE30[1] - PRENDE30[0])), kt = ease(t, ...TAMPA30);
    if (ks < 1) sombra(V3(EG_J.x + 1.3, 2.5, EG_J.z - 0.3), V3(EG_J.x, EG_J.y + JARRO_H + 0.05, EG_J.z), ks, 5, 0.3, 0.85);
    const T0 = V3(EG_J.x - 0.1, 1.0, EG_J.z + 0.05), T1 = V3(EG_J.x, EG_J.y + JARRO_H + 0.02, EG_J.z), Tp = T0.clone().lerp(T1, kt);
    poe('rafael', ...EG_R);
    P_('rafael', ...EG_R, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...maoNoB('rafael', 1, Tp.clone().add(V3(0, 0.03, 0))) });
    TAMPA_J.position.copy(JARRO.worldToLocal(Tp.clone())); JARRO.updateMatrixWorld(true);
    _jarro152 = { kt, ks, mao: maoW('rafael', 1), tampa: TAMPA_J.getWorldPosition(V3(0, 0, 0)) };
  } else if (t < 68.30) {
    // ——— 31 · "enquanto tobias e sara oram juntinhos naquela noite.": o quarto; os dois EM PÉ lado a lado, as MÃOS POSTAS, os olhos ABERTOS erguidos (nada de cabeças juntas: regra 37) ———
    _cena = '31 oram'; _foco = ['sara', 'tobias']; _alt = 0.30; _fora = true;
    quarto();
    { const al = alE(QS31, QT31, 1.05); camMove(t, 64.40, 68.30, pos(al, -10, 7.6, 0.15), pos(al, -12, 7.3, 0.15), al, al, 36); }
    const ko = ease(t, ...ORA31) * (1 - ease(t, 67.75, 68.2));
    for (const [k, Q] of [['tobias', QT31], ['sara', QS31]]) P_(k, ...Q, { e: 'serenoN', look: 0, cima: 0.35 * ko, ...SOLTO_O, ...gesto(ORA152, ko), ...(ko > 0.15 ? { ora: true } : {}) });
    _ora = ko > 0.15; _casal152 = { ks: ['sara', 'tobias'] };
    _grupo = { nome: 'tobias e sara', ks: ['sara', 'tobias'], n: 2, cabecas: true };
  } else if (t < 69.40) {
    // ——— 32 · "depois tem festa,": de dia na casa de Raguel; todos ALEGRES de braços abertos (festa), os vizinhos atrás ———
    _cena = '32 festa'; _foco = ['sara', 'raguel', 'tobias']; _alt = 0.25; _fora = true;
    praca();
    { const al = [AX - 15.3, CAM32[0], 0.4]; camAt(pos(al, 0, CAM32[1], CAM32[2]), al, 36); }   // ([r1] menos céu vazio: o muro com o varal de BANDEIRINHAS da festa no alto)
    FESTAO.visible = true;
    const ka = ease(t, 68.45, 68.85);
    P_('raguel', ...FESTA32.raguel, { e: 'alegre', look: 0.45, ...SOLTO_O, ...umB(FESTA_RG, ka, -1) });
    P_('sara', ...FESTA32.sara, { e: t < 68.6 ? 'serenoN' : 'alegre', look: 0.45, ...SOLTO_O });
    P_('tobias', ...FESTA32.tobias, { e: t < 68.6 ? 'serenoN' : 'alegre', look: -0.45, ...SOLTO_O });
    P_('povo1', ...FESTA32.povo1, { e: 'alegre', look: -0.45, ...SOLTO_O, ...umB(FESTA_PV, ka, 1) });
    _grupo = { nome: 'festa', ks: ['sara', 'raguel', 'tobias'], n: 3, cabecas: true };
  } else if (t < 71.70) {
    // ——— 33 · "o rafael corre em rages buscar o dinheiro,": a ESTRADA; câmera FIXA; Rafael CORRE para a direita com a BOLSA de moedas na mão ———
    _cena = '33 corre'; _foco = ['rafael']; _alt = 0.28; _fora = true;
    estr();
    { const al = [MX - 20.0, 0.95, 0.5]; camAt(pos(al, 0, 7.6, 0.15), al, 36); }
    const ka = clamp((t - CORRE33[0]) / (CORRE33[1] - CORRE33[0])), x = MX - 20.8 + 1.6 * ka, anda = t > CORRE33[0] && t < CORRE33[1];
    P_('rafael', x, EST_Z.rafael, { e: 'alegre', look: 0.45, ...SOLTO_O, ...(anda ? passo(t, 11) : {}), bolsa: true });
    _partida = { rafael: proj(x, 1.0, EST_Z.rafael)[0] };
  } else if (t < 72.55) {
    // ——— 34 · "eles voltam,": a ESTRADA; câmera FIXA; Tobias, Sara, Rafael e o cachorro ANDAM para a ESQUERDA (a volta: a direção oposta à ida) ———
    _cena = '34 voltam'; _foco = ['sara', 'tobias', 'rafael']; _alt = 0.25; _fora = true;
    estr();
    const ka = clamp((t - VOLTA34[0]) / (VOLTA34[1] - VOLTA34[0])), x = MX - 40.2 - 1.6 * ka, anda = t > VOLTA34[0] && t < VOLTA34[1];
    { const al = [x + 0.95, 0.95, 0.55]; camAt(pos(al, -8, 9.4, 0.15), al, 36); }   // (a câmera ACOMPANHA o grupo: o chão e as árvores passam)
    P_('sara', x, EST_Z.sara, { e: 'serenoSorri', look: -0.45, ...SOLTO_O, ...(anda ? passo(t, 8) : {}) });
    P_('tobias', x + 0.95, EST_Z.tobias, { e: 'serenoN', look: -0.45, ...SOLTO_O, ...(anda ? passo(t, 8, 1.3) : {}) });
    P_('rafael', x + 1.9, EST_Z.rafael, { e: 'alegre', look: -0.45, ...SOLTO_O, ...(anda ? passo(t, 8, 0.6) : {}) });
    cachorro(t, x + 0.5, EST_Z.cao, -1, anda);
    _grupo = { nome: 'eles', ks: ['sara', 'tobias', 'rafael'], n: 3, cabecas: true };
  } else if (t < 74.50) {
    // ——— 35 · "o tobias passa o fel nos olhos do pai": a casa de Tobit; Tobias leva o FRASQUINHO até junto dos olhos do pai (a mão para FORA do contorno do rosto: regra 185) ———
    _cena = '35 fel'; _foco = ['tobias', 'tobit']; _alt = 0.34; _fora = true;
    praca();
    { const al = alE(TOBIAS_H, TOBIT_H, 1.2); camMove(t, 72.55, 74.50, pos(al, 6, 6.0, 0.0), pos(al, 4, 5.8, 0.0), al, al, 36); }
    tobit(...TOBIT_H, {});
    const kf = ease(t, ...FEL35);   // (a mão fica junto dos olhos do pai até o corte: Tobias não está no 36)
    P_('tobias', ...TOBIAS_H, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O });
    const Fe = rostoCartao('tobit', -78, 0);
    const W35 = { ...SOLTO_O, ...ikBaixo(1, 520, 500) }, A35 = { ...SOLTO_O, ...ikBaixo(1, ...uvVis('tobias', Fe)) }, q35 = 0.45;   // (o caminho em DOIS trechos: primeiro a mão sobe rente ao lado do corpo, o cotovelo baixo; depois vai aos olhos do pai)
    const T35 = uvVis('tobias', Fe), B35 = kf < q35 ? umB(W35, kf / q35, 1) : (r => ({ armR: r.armR, bendR: r.bendR }))(ikBaixo(1, lerp(520, T35[0], (kf - q35) / (1 - q35)), lerp(500, T35[1], (kf - q35) / (1 - q35))));   // (no 2º trecho, o ramo do cotovelo BAIXO a cada quadro: nunca em T)
    P_('tobias', ...TOBIAS_H, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...B35, ...(kf > 0.1 ? { frasco: 0.6 } : {}) });
    _fel152 = { kf, mao: maoW('tobias', 1) };
  } else if (t < 76.20) {
    // ——— 36 · "e o tobit volta a enxergar,": TOBIT de perto; a pupila cinza ESCURECE e cresce, os olhos se arregalam, o SORRISO abre; ele vira o rosto para o filho ———
    _cena = '36 enxerga'; _foco = ['tobit']; _alt = 0.40; _fora = true;
    praca();
    { const al = [TOBIT_H[0], 1.15, TOBIT_H[1]]; camMove(t, 74.50, 76.20, pos(al, 10, 3.8, -0.05), pos(al, 8, 3.65, -0.05), al, al, 36); }
    const kv = ease(t, ...VE36), ko = ease(t, 75.5, 75.95);
    tobit(...TOBIT_H, { ve: kv, look: -0.45 * ko, cabeca: -2 * ko });
  } else if (t < 77.75) {
    // ——— 37 · "e aí o rafael revela": os três; a LUZ cresce ATRÁS de Rafael (o contraluz atrás dos ombros: nada sobre a cabeça); pai e filho viram e se espantam.
    //      Rafael é o anjo em FORMA HUMANA (Tb 5): ele continua o mesmo moço, sem asas nem figura de luz ———
    _cena = '37 revela'; _foco = ['tobias', 'tobit']; _alt = 0.25; _fora = true;
    praca();
    { const al = alE([RAF_H[0] - 0.1, RAF_H[1]], TOBIT_H, 1.1); camAt(pos(al, -4, 9.2, 0.2), al, 36); }
    const kl = ease(t, ...LUZ37);
    P_('rafael', ...RAF_H, { e: t < 77.02 ? 'alegre' : 'serenoN', look: 0.3, ...SOLTO_O }); _foco.push('rafael');
    contraluzDe('rafael', 0.9 * kl); glowSemChao();
    P_('tobias', ...TOBIAS_H, { e: t > 77.1 ? 'surprised' : 'serenoN', look: -0.45, cabeca: -2, ...SOLTO_O });
    tobit(...TOBIT_H, { ve: 1, look: -0.45, cabeca: -2 });
    _grupo = { nome: 'os dois', ks: ['tobias', 'tobit'], n: 2, cabecas: true };
  } else if (t < 80.25) {
    // ——— 38 · "'eu sou rafael, enviado por Deus'": RAFAEL (o mesmo moço, o contraluz atrás dele) FALA a Tobias; em "Deus" a COLUNA de luz desce de fora do quadro ATRÁS dele
    //      até a poça a seus pés (Deus só como luz: coluna contínua, nunca disco, sol ou auréola) ———
    _cena = '38 enviado'; _foco = ['rafael', 'tobias']; _alt = 0.30; _fora = true;
    praca();
    { const al = alE([RAF_H[0] - 0.25, RAF_H[1]], TOBIAS_H, 1.15); camMove(t, 77.75, 80.25, pos(al, -8, 7.0, 0.0), pos(al, -6, 6.8, 0.0), al, al, 36); }
    const kc = ease(t, ...COLUNA38);
    P_('rafael', ...RAF_H, { e: fN(77.84, 79.83), look: 0.45, cabeca: 2, ...SOLTO_O });
    contraluzDe('rafael', 0.9); glowSemChao();
    if (kc > 0.01) colunaSobre('rafael', kc);
    P_('tobias', ...TOBIAS_H, { e: 'surprised', look: -0.45, cabeca: -2, cima: 0.3, ...SOLTO_O });
    _anjo152 = { ks: 1, kg: 1 };
    _grupo = { nome: 'os dois', ks: ['rafael', 'tobias'], n: 2, cabecas: true };
  } else if (t < CORTE40) {
    // ——— 39 · "e simplesmente some.": os três; RAFAEL DIMINUI dentro da própria luz (por ESCALA: nada translúcido, regra 14) e a luz se apaga: o lugar fica VAZIO; pai e filho olham ———
    _cena = '39 some'; _foco = ['tobias', 'tobit']; _alt = 0.25; _fora = true;
    praca();
    { const al = alE([RAF_H[0] - 0.2, RAF_H[1]], TOBIT_H, 1.1); camAt(pos(al, -4, 9.6, 0.2), al, 36); }
    const ks = ease(t, ...SOME39);
    const es = 1 - 0.8 * ks;   // ("e some": Rafael ENCOLHE dentro da própria luz e sobe um pouco; o cartão fica até o corte, nunca some no meio do plano)
    ESC.rafael = es; P_('rafael', ...RAF_H, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O }, SOBE39 * ks);   // (ele SOBE dentro da luz: "subo para Aquele que me enviou", Tb 12,20) if (t < SOME39[0]) _foco.push('rafael');
    luzRafael39(t, es);   // [r1] a luz ENVOLVE Rafael e fica MAIS FORTE enquanto ele encolhe (nunca menor que LUZ39_G); na frente dele ela cresce por último: ele se dissolve nela
    P_('tobias', ...TOBIAS_H, { e: 'surprised', look: -0.45, cabeca: -2, ...SOLTO_O });
    tobit(...TOBIT_H, { ve: 1, look: -0.45, cabeca: -2 });
    _anjo152 = { ks, kg: 1 - ks };
    _grupo = { nome: 'os dois', ks: ['tobias', 'tobit'], n: 2, cabecas: true };
  } else {
    // ——— 40 · "fica aquele silêncio de quem percebe que foi cuidado o tempo todo sem nem notar.": pai e filho (e o cachorro) quietos, o lugar vazio ao lado; Tobias põe a
    //      mão no PEITO (a palma deitada: regra 183), sereno; a câmera se afasta devagar ———
    _cena = '40 silencio'; _foco = ['tobias', 'tobit']; _alt = 0.25; _fora = true;
    praca();
    { const al = alE([RAF_H[0] + 0.2, RAF_H[1]], TOBIT_H, 1.05); camMove(t, CORTE40, DUR, pos(al, 2, CAM40[0], 0.1), pos(al, 0, CAM40[1], 0.2), al, al, 36); }   // [r1] o lugar VAZIO à esquerda dentro do quadro
    { const ka = 1 - ease(t, ...FICA40); if (ka > 0) luzRafael39(t, 0.2, LUZ40_C(), ka); }   // [r1] a luz que ficou onde ele estava só se apaga agora, depois que ele sumiu
    const kp = ease(t, ...PEITO40); if (kp > 0) _maoPeito = { k: 'tobias', desde: PEITO40[1] };   // (a checagem da mão no peito LIGADA desde que o gesto começa a chegar; [r1] a mão chega em 83,0, regra 168)
    P_('tobias', ...TOBIAS_H, { e: t < 82.4 ? 'surprised' : 'serenoN', look: -0.3, ...SOLTO_O, ...gesto(PEITO_R152, kp) });
    tobit(...TOBIT_H, { ve: 1, look: -0.3, sorri: true });
    cachorro(t, TOBIAS_H[0] + 0.5, 1.1, 1, false);
    _grupo = { nome: 'os dois', ks: ['tobias', 'tobit'], n: 2, cabecas: true };
  }
