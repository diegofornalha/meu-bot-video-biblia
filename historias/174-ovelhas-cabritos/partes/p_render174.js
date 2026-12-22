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

  // ——— [165] ajudantes do quadro (só câmera, adereços e poses já aprovadas: nenhum recurso novo de desenho, regra 191) ———
  const monte = () => { amb('tarde'); semNevoa(); };   // o céu azul e a luz quente de 150/159 (o mesmo em todos os planos: nenhum salto de céu, regras 15/23)
  const U165 = (k, P, p = {}, dy = 0) => P_(k, P[0], P[1], { e: 'serenoN', look: 0, ...SOLTO_O, ...p }, hM(P[0], P[1]) + dy);
  const A3 = (P, h = 1.0) => [P[0], hM(P[0], P[1]) + h, P[1]];
  const meio = (A, B, h = 1.0) => { const x = (A[0] + B[0]) / 2, z = (A[1] + B[1]) / 2; return [x, hM(x, z) + h, z]; };
  // o olhar para o alvo NA TELA (a câmera já posta): + = para a direita da tela
  const olhaT = (P, Q, a = 0.45) => { const p = proj(P[0], hM(P[0], P[1]) + 1, P[1])[0], q = proj(Q[0], hM(Q[0], Q[1]) + 1, Q[1])[0]; return q >= p ? a : -a; };
  const jesusSentado = (p = {}) => U165('jesus', JSE, { ajoelhado: 1, solas: true, ...p });
  // a coluna de luz de Deus (as peças alongadas do feixe de 105/148/159, ATRÁS de quem recebe, do chão até fora do quadro); kd = a frente que DESCE (1 = no chão)
  const colunaDeus165 = (cx, cz, kd, faixas = COL165.faixas) => { const ponta = lerp(8.5, -0.5, kd), ms = [];
    for (const dx of faixas) for (let i = 0; i < COL165.n; i++) { const yc = COL165.y0 + i * COL165.passo, v = clamp((yc + COL165.alto / 2 - ponta) / COL165.alto); if (v <= 0.01) continue;
      const R = camR(), m = glowT('p', cx + R.x * dx, yc, cz + R.z * dx, COL165.larg, COL165.o * v, COL165.alto); if (m) { m.userData.paraiso = true; m.userData.feixe = 'largo'; m.userData.luzDe = 'deus'; ms.push(m); } }
    glowSemChao(); return ms; };
  const poca = (x, z, k, sx = 8.0, sz = 2.6) => { if (k <= 0.01) return; POCA_H.position.set(x, 0.045, z); POCA_H.scale.set(sx, sz, 1); POCA_H.visible = true; POCA_H.material.opacity = 1.0 * k; };
  const balanca = (a, W) => { poeAdereco(BALANCA165, W, L, a.toFixed(1)); const M = MESA159.balanca; M.G.visible = true; _bal165 = { a, M, L }; };   // (L: a luz dos adereços, para os casos de teste re-posarem a balança)
  const balNaMesa = a => { const M = MESA159.balanca; balanca(a, V3(0, 0, 0)); ancora(BALANCA165, ...BAL_BASE, V3(M.x, M.h, M.z), L, a.toFixed(1)); };

  const peitoK165 = k => { const g = gesto({ ...PEITO165 }, k); return { armL: g.armL, bendL: g.bendL }; };   // a mão deitada no peito um pouco mais alta (M1 ≥ 2/3, com o rosto erguido)
  // o TOPO do morro (MORRO_M) mais perto de (x, z): o alvo de quem aponta "a terra" (14)
  const morroTopo165 = (x, z) => { let m = null, d = 1e9; for (const o of scene.children) if (o.material === MORRO_M) { const e = Math.hypot(o.position.x - x, o.position.z - z); if (e < d) { d = e; m = o; } }
    if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); return V3(m.position.x, m.position.y + m.geometry.boundingBox.max.y * m.scale.y, m.position.z); };
  const ladoDe = (P, Q) => olhaT(P, Q) > 0 ? 1 : -1;   // o lado da tela em que Q está, visto de P (+1 = direita)
  const palmaPara = (P, Q, k) => { const sd = ladoDe(P, Q); return umB(sd < 0 ? FALA_PE159 : FALA_PD159, k, sd); };


  // ——— [174] ajudantes do quadro (só câmera, adereços e poses já aprovadas: nenhum recurso novo de desenho de personagem, regra 191) ———
  const plan = () => { amb('tarde'); semNevoa(); };   // a PLANÍCIE das lembranças: o MESMO céu e a mesma luz do monte (nenhum salto de céu: regras 15/23/111)
  const U = (k, P, p = {}) => P_(k, P[0], P[1], { e: 'serenoN', look: 0, ...SOLTO_O, ...p });   // na planície (y = 0)
  const sh = (P, dx, dz = 0) => [P[0] + dx, P[1] + dz];
  const andaP = (A, B, T) => { const k = clamp((t - T[0]) / (T[1] - T[0])); return { P: [lerp(A[0], B[0], k), lerp(A[1], B[1], k)], anda: t > T[0] && t < T[1] }; };
  // o REI no trono: o cartão de Jesus com a coroa, os pés no pedestal, SENTADO (sd 1) rente à frente do assento; o trono à vista (TR)
  const rei = (p = {}, sd = 1) => { TRONO174.visible = true; U165('jesus', REI_P, { e: 'serenoN', look: 0, sentado: sd, ...p }, THR_PED); _trono174 = { k: 'jesus' }; };
  const reiA = (y = 0.85) => [REI_P[0], y, REI_P[1]];
  // [rev 1 · regra 196] nos planos das NAÇÕES (04/05b) a câmera inclinada deixa o trono e o Rei ACIMA da borda de cima: ele é posto no lugar (o mesmo de sempre) e, só se
  //   a caixa projetada INTEIRA do trono e do cartão dele cai fora do quadro (nada dele se desenha), sai da lista dos visíveis; se qualquer pedaço entrar no quadro, ele
  //   fica e a A1/S196 confere (de frente e de longe lê em pé = ERRO)
  const foraQ = o => { const c = caixaTela([o]); return !c || c.atras || c.y0 > 1 || c.y1 < -1 || c.x0 > 1 || c.x1 < -1; };
  const reiFora = (p = {}) => { rei(p); if (foraQ(TRONO174) && foraQ(cards.jesus.m)) { cards.jesus.m.visible = false; TRONO174.visible = false; _trono174 = null; } };
  // as nações nos lugares de cada plano
  const DIR_FIM = Object.fromEntries(DIR174.map(k => [k, sh(PAR174[k], -VEM_D)]));      // os benditos depois do "vinde" (08): mais perto do Rei
  const ESQ_FIM = Object.fromEntries(ESQ174.map(k => [k, sh(PAR174[k], -AFASTA_D)]));   // os da esquerda depois do "se afastem" (19): mais longe dele
  const olhaRei = P => olhaT(P, REI_P, 0.45);
  // a palma do "você"/"vem" para o lado do alvo na tela (FALA_PD/PE de 150), k = 0 → 1
  const palmaLado = (sd, k) => umB(sd < 0 ? FALA_PE159 : FALA_PD159, k, sd);
  // o braço do Rei que SEPARA: a palma direita aberta para a DIREITA (LONGE_D de 139) e a mão esquerda BAIXA, para fora e para a esquerda (sem palma para cima)
  const SEPARA_E = { ...SOLTO_O, ...ikBaixo(-1, 70, 640) };
  // o REBANHO no quadro (06): cada bicho na sua fileira; as ovelhas de perfil para a DIREITA, os bodes de perfil para a ESQUERDA
  const rebanho = () => { const ko = clamp((t - OV06_T[0]) / (OV06_T[1] - OV06_T[0])), kb = clamp((t - BD06_T[0]) / (BD06_T[1] - BD06_T[0])), out = [];
    for (const [id, x0, x1, z] of REB06) { const ov = id[0] === 'o', a = ov ? OVELHAS174[+id[1]] : BODES174[+id[1]], k = ov ? ko : kb, T = ov ? OV06_T : BD06_T, anda = t > T[0] && t < T[1];
      const [x, zw] = reb06W(lerp(x0, x1, k), z);   // [rev 1] no referencial da câmera 3/4 do 06 (p_pos174: reb06W); de perfil para ela (+ REB_YAW)
      bicho174(a, x, zw, (ov ? 0 : Math.PI) + REB_YAW * Math.PI / 180, t, { s: REB_S, walk: anda ? t * 7 + x0 * 3 : undefined, cab: anda ? 0 : 0.35 });
      out.push({ a, ov, x0: MTX + x0, x1: MTX + x1, z }); }
    return out; };
  // o VELHO ajoelhado com a TIGELA VAZIA (o 09 de 165, aprovado: câmera alta ≥ 35°, as solas à vista, as duas mãos nas laterais da tigela, a cabeça baixa olhando dentro)
  const tigelaVazia = kq => { const B = LEM.povo1;
    U('povo1', B, { e: 'tristeBaixo', tk: kq, look: 0, queixo: kq, segura: true, ajoelhado: 1, solas: true, ...MAOS_TIG09 }); _ajoelha = { k: 'povo1' };
    const A = maoW('povo1', -1), Bm = maoW('povo1', 1), M = A.clone().lerp(Bm, 0.5), C = cam.position, dM = C.distanceTo(M), P = M.clone().addScaledVector(C.clone().sub(M).normalize(), TIG09_RAIO),
      sc = A.distanceTo(Bm) / 2 * (dM - TIG09_RAIO) / dM / TIG165_R;
    TIG165.visible = true; TIG165.scale.setScalar(sc); TIG165.position.copy(P); TIG165.rotation.set(0, yawDe(TIG165), 0); TIG165.rotateX(lerp(...TIG09_INC, kq));
    TIG165.position.sub(V3(0, TIG165_Y * sc, 0).applyQuaternion(TIG165.quaternion)); TIG165.updateMatrixWorld(true);
    const X = V3(1, 0, 0).applyQuaternion(TIG165.quaternion).multiplyScalar(TIG165_R * sc), G1 = P.clone().add(X), G2 = P.clone().sub(X), [GA, GB] = G1.distanceTo(A) < G2.distanceTo(A) ? [G1, G2] : [G2, G1];
    segura('tigela de madeira', 'povo1', -1, GA, COR_TIG165); segura('tigela de madeira', 'povo1', 1, GB, COR_TIG165);
    _obj = ['a tigela', [TIG165]]; _objMin = TG_ALT; _tigela165 = { k: 'povo1' }; };
  const lemFixa = (C, dy0, d, fov = 36, y = 1.05, dyaw = 0) => { const al = [C[0], y, C[1]]; camAt(pos(al, LEM_Y + dyaw, d, dy0), al, fov); };   // [174] a câmera PARADA dos planos com partida/chegada (regras 10/38/149)
  const lemCam = (C, a, b, dy0, d0, d1, fov = 36, y = 1.05, dyaw = 0) => { const al = [C[0], y, C[1]]; camMove(t, a, b, pos(al, LEM_Y + dyaw, d0, dy0), pos(al, LEM_Y + dyaw - 2, d1, dy0), al, al, fov); };

  // ENQUADRA: a câmera (ângulo yaw, altura dy acima do alvo, fov) que põe TODOS os pontos (as posições de cada um no começo e no fim do plano) dentro do quadro com a
  //   margem m de cada lado (o meio-cartão de 0,45 m incluído); devolve [posição, alvo] — a câmera é FIXA no plano (a mesma conta em todo quadro: função pura de t)
  const enquadra = (pts, yaw, dy, fov, m = 0.1, yAl = 1.0, hw = 0.45) => { const a = yaw * Math.PI / 180, R = [Math.cos(a), -Math.sin(a)], F = [-Math.sin(a), -Math.cos(a)],
      th = Math.tan(fov * Math.PI / 360) * 0.5625 * (1 - m), ls = pts.map(P => P[0] * R[0] + P[1] * R[1]), c = (Math.min(...ls) + Math.max(...ls)) / 2,
      cx = pts.reduce((s, P) => s + P[0], 0) / pts.length, cz = pts.reduce((s, P) => s + P[1], 0) / pts.length, fc = cx * F[0] + cz * F[1];
    let d = 0; pts.forEach((P, i) => { const f = P[0] * F[0] + P[1] * F[1] - fc; d = Math.max(d, (Math.abs(ls[i] - c) + hw) / th - f); });
    const fl = fc, X = c * R[0] + fl * F[0], Z = c * R[1] + fl * F[1], al = [X, yAl, Z]; return [pos(al, yaw, d, dy), al]; };
  const camEnq = (pts, yaw, dy, fov, m, yAl) => { const [p, al] = enquadra(pts, yaw, dy, fov, m, yAl); camAt(p, al, fov); };

  if (t < 2.60) {
    // ——— 01 · "o filho do homem tá ali, chegando em glória,": o TOPO do monte, câmera FIXA e um pouco alta (o horizonte acima da cabeça: atrás do contraluz só o capim);
    //      o REI (Jesus com a coroa) chega ANDANDO da esquerda para a direita (≥ 1/3 da largura: regras 10/38); a GLÓRIA é a luz suave ATRÁS dos ombros (o contraluz de
    //      150: nada sobre a cabeça, nada de disco, sol ou auréola) ———
    _cena = '01 chegando'; _foco = ['jesus']; _alt = 0.30; _fora = true;
    monte(); { const al = [(CHEGA01[0][0] + CHEGA01[1][0]) / 2, 0.95, CHEGA01[0][1]]; camAt(pos(al, 0, 7.0, 1.65), al, 36); }
    const w = andaP(CHEGA01[0], CHEGA01[1], CHEGA01_T);
    U165('jesus', w.P, { look: 0.3, ...(w.anda ? passo(t, 6.5) : {}) });
    _partida = { jesus: proj(w.P[0], 1.0, w.P[1])[0] };
    CL(0.55, 'jesus');
  } else if (t < 4.45) {
    // ——— 02 · "com os anjos todos junto,": o Rei parado, os DOIS ANJOS de luz (sem rosto, sem orelhas, as asas de PENA batendo devagar: regras 20/79) um passo atrás,
    //      um de cada lado ———
    _cena = '02 anjos'; _foco = ['jesus', 'anjo1', 'anjo2']; _alt = 0.25; _fora = true;
    monte(); { const al = [ANJ02.jesus[0], 0.95, 1.0]; cm(al, 2.60, 4.45, -4, -2, 8.1, 7.9, 2.4, 40); }   // [174] dy 2,4: as asas de luz dos anjos menos contra o céu (o branco estourado colado ao céu, ceu.mjs)
    U165('jesus', ANJ02.jesus, { look: 0.0 });
    CL(0.55, 'jesus');
    for (const [k, f] of [['anjo1', 0], ['anjo2', 1.7]]) { P_(k, ANJ02[k][0], ANJ02[k][1], { ...SOLTO_O, semOrelhas: true }); asas(k, t, { aberta: 0.2, fase: f, vel: 5, amp: 6 }); glowPeito(k, 0.22, 1.0, 560); }
    _grupo = { nome: 'os anjos', ks: ['anjo1', 'anjo2'], n: 2, cabecas: true };
  } else if (t < 7.05) {
    // ——— 03 · "e agora ele senta no trono como rei.": o TRONO de ouro no topo, câmera ALTA a três quartos (regras 1/57/196: o assento e os dois braços dele à vista);
    //      o Rei de pé diante do assento SENTA em 0,45 s na palavra "senta" (5,55: regra 2) ———
    _cena = '03 senta'; _foco = ['jesus']; _alt = 0.30; _fora = true;
    monte(); { const al = reiA(0.95); cm(al, 4.45, 7.05, CAM174['03'].y0, CAM174['03'].y1, 4.2, 4.1, CAM174['03'].dy, 36); }   // [rev 1 · regra 196] em 3/4 (≥ 45°) e do alto (≥ 35° sobre o ombro)
    const ks = ease(t, ...SENTA03);
    rei({ look: 0.1 }, ks); _trono174 = { k: 'jesus', a: SENTA03[0], b: SENTA03[1] };
  } else if (t < 9.45) {
    // ——— 04 · "do nada junta todas as nações": o topo visto do alto, câmera FIXA; o Rei no trono lá atrás e as NAÇÕES (quatro pessoas de todo tipo) chegam de trás e
    //      dos lados e se JUNTAM numa fila diante dele ("junta" 7,96), olhando para ele ———
    _cena = '04 junta'; _foco = ['colega', 'fiel']; _alt = 0.25; _fora = true;
    monte(); camAt(CAM04_174.p, CAM04_174.al, CAM04_174.fov);   // [rev 1 · regra 196] a câmera inclinada: o trono e o Rei (de frente, de longe) ACIMA do quadro; as nações ≥ 25% (regra 7)
    reiFora({ look: 0 });
    const k = clamp((t - VEM04_T[0]) / (VEM04_T[1] - VEM04_T[0])), anda = t > VEM04_T[0] && t < VEM04_T[1];
    for (const nm of NACOES174) { const A = VEM04[nm], B = JUNTA174[nm], P = [lerp(A[0], B[0], k), lerp(A[1], B[1], k)];
      U165(nm, P, { look: olhaRei(P), ...(anda ? passo(t + nm.length * 0.37, 6.5) : {}) }); }
    _grupo = { nome: 'todas as nações', ks: [...NACOES174], n: 4, cabecas: true };
  } else if (t < 11.60) {
    // ——— 05a · "na frente dele, e ele começa a separar": o Rei de perto e do alto, olhando as nações (à frente); em "separar" (11,04) a palma DIREITA se abre para a
    //      direita da tela e a mão esquerda desce para fora, para a esquerda — o gesto de dividir (os cotovelos baixos: regras 3/132/173) ———
    _cena = '05a separar'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    monte(); { const al = reiA(0.85); cm(al, 9.45, 11.60, CAM174['05a'].y0, CAM174['05a'].y1, 2.9, 2.8, CAM174['05a'].dy, 36); }   // [rev 1 · regra 196] 3/4 e do alto
    const kd = ease(t, ...SEPARA05.d), ke = ease(t, ...SEPARA05.e);
    rei({ e: 'serenoN', look: 0, ...umB(LONGE_D, kd, 1), ...umB(SEPARA_E, ke, -1) });
  } else if (t < 13.15) {
    // ——— 05b · "geral, bem na vibe pastor:": do alto, câmera FIXA; as nações SE SEPARAM: os da direita andam para a direita da tela, os da esquerda para a esquerda,
    //      abrindo o meio diante do Rei (os braços dele baixam devagar) ———
    _cena = '05b separa'; _foco = ['colega', 'fiel']; _alt = 0.25; _fora = true;
    monte(); camAt(CAM05B_174.p, CAM05B_174.al, CAM05B_174.fov);   // [rev 1 · regra 196] inclinada: o trono e o Rei ACIMA do quadro
    const kb = ease(t, 11.9, 12.9);
    reiFora({ look: 0, ...angMix({ ...SOLTO_O, ...umB(LONGE_D, 1, 1), ...umB(SEPARA_E, 1, -1) }, SOLTO_O, kb), ...(kb < 0.3 ? { concha: 'd' } : {}) });
    const k = clamp((t - ABRE05_T[0]) / (ABRE05_T[1] - ABRE05_T[0])), anda = t > ABRE05_T[0] && t < ABRE05_T[1];
    _partida = {};
    for (const nm of NACOES174) { const A = JUNTA174[nm], B = LADO174[nm], P = [lerp(A[0], B[0], k), lerp(A[1], B[1], k)];
      U165(nm, P, { look: anda ? (B[0] > A[0] ? 0.45 : -0.45) : olhaRei(P), ...(anda ? passo(t + nm.length * 0.37, 6.5) : {}) }); }
    _grupo = { nome: 'as nações', ks: [...NACOES174], n: 4, cabecas: true };
  } else if (t < 15.70) {
    // ——— 06 · "ovelhas pra direita, bodes pra esquerda.": o Rei no trono e, aos pés dele, o REBANHO misturado; câmera FIXA e alta; em "ovelhas" (13,44) a palma direita
    //      do Rei se abre para a direita e as OVELHAS andam de perfil para a DIREITA; em "bodes" (14,56) a palma esquerda para a esquerda e os BODES (chifres, barbicha,
    //      pelo liso e claro) andam de perfil para a ESQUERDA: o rebanho fica separado ———
    _cena = '06 rebanho'; _foco = ['jesus']; _alt = 0.25; _fora = true;
    monte(); { const a = REB_YAW * Math.PI / 180, al = [REI_P[0] + CAM06.fa * REB_FT[0], CAM06.ya, REI_P[1] + CAM06.fa * REB_FT[1]];   // [rev 1 · regra 196] FIXA, em 3/4 (REB_YAW) e do alto
      camAt([REI_P[0] + CAM06.d * Math.sin(a), CAM06.y, REI_P[1] + CAM06.d * Math.cos(a)], al, CAM06.fov); }
    const k1 = ease(t, 13.35, 13.75) * (1 - ease(t, 14.3, 14.6)), k2 = ease(t, 14.45, 14.85) * (1 - ease(t, 15.15, 15.55));
    rei({ look: 0.45 * k1 - 0.45 * k2, ...palmaLado(1, k1), ...palmaLado(-1, k2) });
    const R = rebanho();
    _rebanho174 = { R, ov: OV06_T, bd: BD06_T, pal: { ov: 13.44, bd: 14.56 } };
    _obj = ['o rebanho', R.map(r => r.a.G)]; _objMin = 0.08;
  } else if (t < 17.95) {
    // ——— 07 · "aí ele olha pro lado direito e manda:": o Rei de perto; a cabeça e as pupilas viram para a DIREITA ("olha" 16,40: regra 131) e a palma se abre para lá
    //      ("manda" 17,76) ———
    _cena = '07 olha direita'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    monte(); { const al = reiA(0.85); cm(al, 15.70, 17.95, CAM174['07'].y0, CAM174['07'].y1, 2.8, 2.7, CAM174['07'].dy, 36); }   // [rev 1 · regra 196] 3/4 pela esquerda (o trono virado para a direita da tela, para onde ele olha)
    const ko = ease(t, 16.35, 16.85), kp = ease(t, 17.4, 17.85);
    rei({ e: 'serenoN', look: lerp(0, 0.5, ko), cabeca: lerp(0, 4, ko), ...palmaLado(1, kp) });
    _olha150 = { k: 'jesus', a: 16.35, b: 16.9, dir: 1 };
  } else if (t < 20.45) {
    // ——— 08 · "'vinde, benditos… herdem o reino',": os da DIREITA (os benditos); em "vinde" (18,13) dão um passo para o Rei (à esquerda da tela) e sorriem; em "herdem o
    //      reino" a COLUNA de luz desce de fora do quadro ATRÁS deles até o chão, a poça pousa e eles ERGUEM o rosto (o Reino só como luz: nenhuma figura) ———
    _cena = '08 benditos'; _foco = [...DIR174]; _alt = 0.25; _fora = true;
    monte(); camEnq([PAR174.fiel, PAR174.vizinha, DIR_FIM.fiel, DIR_FIM.vizinha], -12, 1.8, 36, 0.12);   // [174] a câmera do lado de DENTRO (yaw −): o Rei fica FORA do quadro à ESQUERDA, o lado dele nos planos gerais (regras 104/187)
    const kv = clamp((t - VEM08[0]) / (VEM08[1] - VEM08[0])), anda = t > VEM08[0] && t < VEM08[1], kd = ease(t, ...LUZ08), ke = ease(t, ...ERGUE08);
    for (const nm of DIR174) { const P = [PAR174[nm][0] - VEM_D * kv, PAR174[nm][1]];
      U165(nm, P, { e: t < 18.45 ? 'serenoN' : 'alegre', look: -0.45, ergue: 0.14 * ke, ...(anda ? passo(t + nm.length * 0.37, 6.5) : {}) }); }
    // [174] "herdem o Reino": a luz CRESCE atrás dos ombros dos dois (o contraluz aprovado de 150, o mesmo do 16) e eles erguem o rosto, alegres — só luz, nenhuma figura
    //   (a coluna de 165 aqui enchia o quadro: 141 de brilho, nenhum plano vizinho a menos de 30, regra 15; a coluna fica para o "vida eterna" do 28, onde eles ENTRAM nela)
    for (const nm of DIR174) CL(0.7 * kd, nm); if (kd >= 0.999) _luzMente = { ks: [...DIR174] };
    _vem174 = { ks: [...DIR174], a: VEM08[0], b: VEM08[1], dir: -1 };
    _grupo = { nome: 'os benditos', ks: [...DIR174], n: 2, cabecas: true };
  } else if (t < 22.45) {
    // ——— 09 · "e solta a lista sem rodeio:": o Rei de perto, de 3/4 (o trono de través, virado para os da direita: regra 196); FALA (sério, sem sorrir: E9) com a palma aberta para os
    //      da direita ———
    _cena = '09 lista'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    monte(); { const al = reiA(0.85); cm(al, 20.45, 22.45, CAM174['09'].y0, CAM174['09'].y1, 2.8, 2.75, CAM174['09'].dy, 36); }   // [rev 1 · regra 196]
    const kp = ease(t, 20.9, 21.35);
    rei({ e: t < 21.0 ? 'serenoN' : fN(21.0, 22.28), look: 0.3, cabeca: 2, ...palmaLado(1, kp) });
  } else if (t < 24.66) {
    // ——— 10 · "'tive fome e vocês me deram de comer,": a LEMBRANÇA, na planície: o FIEL dá o PÃO ao VELHO (a entrega aprovada de 128/165: as mãos se encontram, o pão troca
    //      de dono em "deram" 23,92); o velho, com fome (triste), recebe e sorri ———
    _cena = '10 comer'; _foco = ['fiel', 'povo1']; _alt = 0.30; _fora = true;
    plan(); lemCam(C10, 22.45, 24.66, 0.35, 6.3, 6.25);
    const A = LEM.fiel, B = LEM.povo1;
    poe('fiel', ...A); poe('povo1', ...B);
    const sa = ladoDe(A, B), sb = -sa, M = V3(C10[0], (1000 - 548) * 0.002, C10[1]);
    const E = entregaPao(t, 'fiel', sa, 'povo1', sb, M, PAO_T0_174, PAO_TP_174);
    U('fiel', A, { e: 'alegre', look: 0.35 * sa, ...E.a, segura: t < PAO_TP_174 });
    const kL = ease(t, PAO_TP_174 + 0.25, PAO_TP_174 + 0.75), G2 = GUARDA2(), mL = angMix(SOLTO_O, G2, kL), kR = ease(t, PAO_T0_174 + 0.1, PAO_T0_174 + 0.5);
    U('povo1', B, { e: t < 24.05 ? 'sad' : t < 24.3 ? 'serenoN' : 'alegre', look: 0.35 * sb, ...E.b, ...(t < PAO_TP_174 && kR < 0.8 ? { concha: false } : {}), armL: mL.armL, bendL: mL.bendL, ...(kL > 0.5 ? { concha: 'd' } : {}), segura: t >= PAO_TP_174 });
    const dono = poePao(t, 'fiel', sa, 'povo1', sb, PAO_TP_174, L);
    if (t >= PAO_T0_174 && t < PAO_TP_174 + 0.3) { const offB = PAO12.m.position.clone().sub(ptAdereco(PAO12, ...PAO12_GRIP)); _dar = { nome: 'pão', obj: PAO12.m, destino: naFrente(M, ['fiel', 'povo1']).add(offB), palavra: PAO_TP_174, desde: PAO_T0_174 + 0.05, dono, recebe: 'povo1', alt: altPao }; }
    _paoReg = { dono }; _borda5.push(['o pão', [PAO12.m]]);
    _grupo = { nome: 'o pão', ks: ['fiel', 'povo1'], n: 2, cabecas: true };
  } else if (t < 26.46) {
    // ——— 11 · "sede e me deram de beber,": a LEMBRANÇA: a VIZINHA dá o COPO D'ÁGUA (o de 159, a água azul à vista na boca) ao HOMEM com sede (a entrega de 133: o copo
    //      troca de dono em "deram" 25,60); ele recebe e sorri ———
    _cena = '11 beber'; _foco = ['vizinha', 'homem']; _alt = 0.30; _fora = true;
    plan(); lemCam(C11, 24.66, 26.46, 0.35, 6.3, 6.25);
    const A = LEM.vizinha, B = LEM.homem;
    poe('vizinha', ...A); poe('homem', ...B);
    const sa = ladoDe(A, B), sb = -sa, M = V3(C11[0], (1000 - 548) * 0.002, C11[1]);
    const E = entrega133(t, 'vizinha', sa, 'homem', sb, M, COPO_T0_174, COPO_TP_174);
    U('vizinha', A, { e: 'alegre', look: 0.35 * sa, ...E.a, segura: t < COPO_TP_174 });
    U('homem', B, { e: t < 25.85 ? 'sad' : t < 26.1 ? 'serenoN' : 'alegre', look: 0.35 * sb, ...E.b, segura: t >= COPO_TP_174 });
    const dono = poeObj(COPO159, COPO_GRIP174, 'copo d\'água', COR_COPO174, t, 'vizinha', sa, 'homem', sb, COPO_TP_174, L);
    if (t >= COPO_T0_174 && t < COPO_TP_174 + 0.3) { const offB = COPO159.m.position.clone().sub(ptAdereco(COPO159, ...COPO_GRIP174)); _dar = { nome: 'copo', obj: COPO159.m, destino: naFrente(M, ['vizinha', 'homem']).add(offB), palavra: COPO_TP_174, desde: COPO_T0_174 + 0.05, dono, recebe: 'homem', alt: altCopo174 }; }
    _borda5.push(['o copo', [COPO159.m]]);
    _grupo = { nome: 'o copo', ks: ['vizinha', 'homem'], n: 2, cabecas: true };
  } else if (t < 29.05) {
    // ——— 12 · "eu era forasteiro e vocês me acolheram…": a LEMBRANÇA: o VIAJANTE (o capuz de estrada) chega andando, cansado; o VIZINHO o recebe com a palma aberta para
    //      ele ("vocês" 27,84, o "você" de 150) e sorri; em "acolheram" (28,32) o viajante sorri também ———
    _cena = '12 acolheram'; _foco = ['jovem2', 'vizinho']; _alt = 0.30; _fora = true;
    plan(); lemFixa(lemR(C12, -0.525), 0.35, 8.25);
    const w = andaP(VIAJA12[0], VIAJA12[1], VIAJA12_T), ka = ease(t, ...ACOLHE12), sv = ladoDe(LEM.vizinho, VIAJA12[1]);
    U('jovem2', w.P, { e: t < SORRI12 ? 'sad' : 'alegre', look: 0.4, ...(w.anda ? passo(t, 6.2) : {}) });
    U('vizinho', LEM.vizinho, { e: 'alegre', look: 0.4 * sv, ...palmaLado(sv, ka) });
    _partida = { jovem2: proj(w.P[0], 1.0, w.P[1])[0] };
    if (t >= ACOLHE12[1]) _tu150 = { k: 'vizinho', alvo: 'jovem2', sd: sv, desde: ACOLHE12[1] };
    _grupo = { nome: 'o viajante e quem acolhe', ks: ['jovem2', 'vizinho'], n: 2, cabecas: true };
  } else if (t < 32.0) {
    // ——— 13 · "e os justos ficam meio sem entender e perguntam:": de volta ao monte, os da DIREITA (os benditos); em "sem entender" (30,48) o rosto PERPLEXO (sem raiva) e
    //      em "perguntam" (31,28) a palma aberta para o Rei ("como assim?") ———
    _cena = '13 justos'; _foco = [...DIR174]; _alt = 0.30; _fora = true;
    monte(); camEnq([DIR_FIM.fiel, DIR_FIM.vizinha], -24, 1.6, 36, 0.16);   // [174] do lado de DENTRO: o Rei fora do quadro à esquerda
    const kp = ease(t, ...PALMAS13);
    for (const nm of DIR174) { const sd = ladoDe(DIR_FIM[nm], REI_P); U165(nm, DIR_FIM[nm], { e: t < PERPLEXO13 ? 'serenoN' : 'perplexo', look: 0.45 * sd, ...palmaLado(sd, kp) }); }
    _grupo = { nome: 'os justos', ks: [...DIR174], n: 2, cabecas: true };
  } else if (t < 34.55) {
    // ——— 14 · "'senhor, quando foi que a gente te viu assim?',": o FIEL de perto pergunta, perplexo (a fala perplexa de 133), a palma aberta para o Rei (à esquerda) ———
    _cena = '14 quando'; _foco = ['fiel']; _alt = 0.40; _fora = true;
    monte(); { const al = A3(DIR_FIM.fiel, 1.15); cm(al, 32.0, 34.55, -34, -30, 3.6, 3.5, 0.3, 36); }
    const sd = ladoDe(DIR_FIM.fiel, REI_P);
    U165('fiel', DIR_FIM.fiel, { e: fala(t, 32.16, 34.36, 'falaPerplexo', 'perplexo'), look: 0.45 * sd, ...palmaLado(sd, 1) });
  } else if (t < 37.20) {
    // ——— 15 · "e ele: 'toda vez que vocês fizeram isso": o Rei de perto, sereno; FALA com a palma aberta para os da direita ———
    _cena = '15 toda vez'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    monte(); { const al = reiA(0.85); cm(al, 34.55, 37.20, CAM174['15'].y0, CAM174['15'].y1, 2.8, 2.7, CAM174['15'].dy, 36); }   // [rev 1 · regra 196]
    const kp = ease(t, 35.0, 35.45);
    rei({ e: t < 35.48 ? 'serenoN' : fN(35.48, 37.1), look: 0.35, cabeca: 2, ...palmaLado(1, kp) });
  } else if (t < 39.12) {
    // ——— 16 · "a um dos menores dos meus irmãos,": o VELHO da lembrança, de perto, de mãos soltas (o pão só existe no 10: não há pão neste plano, nem no 17/18); em "meus irmãos" (38,36) a luz CRESCE atrás dele (o contraluz de
    //      150, atrás dos ombros) e ele ergue o rosto, sereno: o pequenino é irmão do Rei ———
    _cena = '16 menores'; _foco = ['povo1']; _alt = 0.40; _fora = true;
    plan(); lemCam(LEM.povo1, 37.20, 39.12, 0.45, 3.7, 3.6, 36, 1.15, -10);
    const kl = ease(t, ...LUZ16_174);
    // [174] depois do pão (o 10): as mãos soltas, sereno e alegre, SEM pão (o pão só existe no 10; com ele na mão a borda cortava o contraluz: GLOW COM BORDA DURA,
    //   regra 140). [rev 1] No 17 o Rei não tem pão: a palma dele sobe VAZIA, em concha ("a mim": ele recebe)
    U('povo1', LEM.povo1, { e: 'alegre', look: 0, ergue: 0.12 * kl });
    CL(0.15 + 0.55 * kl, 'povo1'); _muda150 = { k: 'povo1', a: LUZ16_174[0], b: LUZ16_174[1] }; if (kl >= 0.999) _luzMente = { ks: ['povo1'] };
  } else if (t < 40.20) {
    // ——— 17 · "fizeram a mim".": o Rei de perto, olhando PARA NÓS, sereno; antes de "mim" (39,68) a palma direita sobe ABERTA, em concha, diante do peito (abaixo da
    //      barba: regra 199): o que fizeram ao pequenino ele RECEBE. [rev 1] sem pão (o pão na mão desde o 1º quadro e levado ao 18 lia "nega o pão") ———
    _cena = '17 a mim'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    monte(); { const al = reiA(0.85); cm(al, 39.12, 40.20, CAM174['17'].y0, CAM174['17'].y1, 2.8, 2.75, CAM174['17'].dy, 36); }   // [rev 1 · regra 196]
    // [rev 1] a CONCHA aprovada de 165 (a mesma palma do 26), pelo caminho do angMix (regra 5), sem pão
    const kq = ease(t, ...PEITO17_174);
    rei({ e: 'serenoN', look: 0, ...angMix(SOLTO_O, CONCHA165, kq), ...(kq > 0.85 ? { concha: 'd' } : {}) });
  } else if (t < 43.15) {
    // ——— 18 · "aí ele vira pro lado esquerdo e a conversa pesa:": o Rei mais de longe e de outro lado; a cabeça e as pupilas viram para a ESQUERDA
    //      ("vira" 40,88) e o rosto fica TRISTE ("pesa": tristeza, nunca raiva) ———
    _cena = '18 vira esquerda'; _foco = ['jesus']; _alt = 0.30; _fora = true;
    monte(); { const al = reiA(0.8); cm(al, 40.20, 43.15, CAM174['18'].y0, CAM174['18'].y1, 4.3, 4.2, CAM174['18'].dy, 36); }   // [rev 1 · regra 196] 3/4 pelo outro lado (o trono virado para a esquerda da tela, para onde ele vira)
    const kv = ease(t, ...VIRA18);
    const kb = ease(t, ...BAIXA18_174);   // [rev 1] começa com a concha VAZIA do fim do 17 (regra 81) e ela desce ANTES de "vira": nenhum pão, ele vira de mãos soltas
    rei({ e: t < PESA18 ? 'serenoN' : 'sad', look: lerp(0, -0.5, kv), cabeca: lerp(0, -4, kv), ...angMix(CONCHA165, SOLTO_O, kb), ...(kb < 0.15 ? { concha: 'd' } : {}) });
    _olha150 = { k: 'jesus', a: VIRA18[0], b: VIRA18[1] + 0.05, dir: -1 };
  } else if (t < 44.60) {
    // ——— 19 · "'se afastem de mim…": os da ESQUERDA; em "afastem" (43,68) RECUAM (para a esquerda, para longe do Rei) e baixam o rosto, tristes — ninguém encosta,
    //      nada de fogo ou castigo: só o afastamento ———
    _cena = '19 afastem'; _foco = [...ESQ174]; _alt = 0.30; _fora = true;
    monte(); camEnq([PAR174.colega, PAR174.pai, ESQ_FIM.colega, ESQ_FIM.pai], 8, 1.6, 36, 0.12);   // [174] do lado de DENTRO: o Rei fora do quadro à direita
    const ka = clamp((t - AFASTA19[0]) / (AFASTA19[1] - AFASTA19[0])), anda = t > AFASTA19[0] && t < AFASTA19[1], kq = ease(t, ...AFASTA19);
    for (const nm of ESQ174) { const P = [PAR174[nm][0] - AFASTA_D * ka, PAR174[nm][1]];
      U165(nm, P, { e: t < 43.7 ? 'serenoN' : 'sad', look: 0.45 * (1 - kq) - 0.2 * kq, queixo: 0.15 * kq, ...(anda ? passo(t + nm.length * 0.37, 6.5) : {}) }); }
    _afasta174 = { ks: [...ESQ174], a: AFASTA19[0], b: AFASTA19[1], dir: -1 };
    _grupo = { nome: 'os da esquerda', ks: [...ESQ174], n: 2, cabecas: true };
  } else if (t < 47.05) {
    // ——— 20 · "porque eu tive fome e vocês não me deram,": a LEMBRANÇA: o VELHO com fome, de pé, a palma aberta para cima VAZIA (a de 165), triste; o COLEGA estava ao
    //      lado dele e SAI andando para a direita, sem olhar, sem parar (o mesmo desenho do 21: quem passa e não dá) ———
    _cena = '20 nao comer'; _foco = ['povo1', 'colega']; _alt = 0.30; _fora = true;
    plan(); lemFixa(lemR(LEM.povo1, 0.9), 0.35, 8.0);
    const w = andaP(PASSA20[0], PASSA20[1], PASSA20_T);
    const kc = ease(t, 44.75, 45.2);
    U('povo1', LEM.povo1, { e: 'sad', look: 0.4, ...angMix(SOLTO_O, CONCHA165, kc), ...(kc > 0.85 ? { concha: 'd' } : {}) });
    U('colega', w.P, { e: 'sad', look: 0.45, ...(w.anda ? passo(t, 6.4) : {}) });
    _partida = { colega: proj(w.P[0], 1.0, w.P[1])[0] };
    _naoDeu174 = { quem: 'colega', pobre: 'povo1', obj: 'pão', T: PASSA20_T };
    _grupo = { nome: 'quem passa', ks: ['povo1', 'colega'], n: 2, cabecas: true };
  } else if (t < 49.50) {
    // ——— 21 · "tive sede e vocês não me deram…": a LEMBRANÇA: o HOMEM com sede, a palma aberta para cima VAZIA; o PAI passa com o COPO D'ÁGUA na mão e vai EMBORA
    //      para a direita, sem dar ———
    _cena = '21 nao beber'; _foco = ['homem', 'pai']; _alt = 0.30; _fora = true;
    plan(); lemFixa(lemR(LEM.homem, 0.9), 0.35, 8.0);
    const w = andaP(PASSA21[0], PASSA21[1], PASSA21_T);
    const kc = ease(t, 47.2, 47.65);
    U('homem', LEM.homem, { e: 'sad', look: 0.4, ...angMix(SOLTO_O, CONCHA165, kc), ...(kc > 0.85 ? { concha: 'd' } : {}) });
    U('pai', w.P, { e: 'serenoN', look: 0.45, ...COPO_LEVA174, segura: true, ...(w.anda ? passo(t, 6.4) : {}) });
    poeObj(COPO159, COPO_GRIP174, 'copo d\'água', COR_COPO174, t, 'pai', 1, 'pai', 1, 99, L);
    _partida = { pai: proj(w.P[0], 1.0, w.P[1])[0] };
    _naoDeu174 = { quem: 'pai', pobre: 'homem', obj: 'copo', T: PASSA21_T };
    _grupo = { nome: 'quem passa', ks: ['homem', 'pai'], n: 2, cabecas: true };
  } else if (t < 50.90) {
    // ——— 22 · "e eles tentam retrucar:": os da ESQUERDA, perplexos (sem raiva), a palma aberta para o Rei em "retrucar" (50,24) ———
    _cena = '22 retrucar'; _foco = [...ESQ174]; _alt = 0.30; _fora = true;
    monte(); camEnq([ESQ_FIM.colega, ESQ_FIM.pai], 22, 1.6, 36, 0.16);
    const kp = ease(t, ...PALMAS22);
    for (const nm of ESQ174) { const sd = ladoDe(ESQ_FIM[nm], REI_P), kk = nm === 'pai' ? 1 : kp;   // (o pai já vem com a palma do copo à frente: no corte a mão fica no lugar, regra 81)
      U165(nm, ESQ_FIM[nm], { e: t < 49.85 ? 'serenoN' : 'perplexo', look: 0.45 * sd, ...(nm === 'pai' ? reta(COPO_LEVA174, { ...SOLTO_O, ...palmaLado(sd, 1) }, kp) : palmaLado(sd, kk)) }); }   // [174] o pai começa com a mão do copo (o fim do 21) e ela vai, PELO ALVO (regra 5), à palma do "você" (regra 81)
    _grupo = { nome: 'eles', ks: [...ESQ174], n: 2, cabecas: true };
  } else if (t < 53.10) {
    // ——— 23 · "'quando a gente te viu e não te serviu?'.": o PAI de perto pergunta, perplexo (nunca raiva), a palma aberta para o Rei (à direita) ———
    _cena = '23 quando nao'; _foco = ['pai']; _alt = 0.40; _fora = true;
    monte(); { const al = A3(ESQ_FIM.pai, 1.15); cm(al, 50.90, 53.10, 34, 30, 3.6, 3.5, 0.3, 36); }
    const sd = ladoDe(ESQ_FIM.pai, REI_P);
    U165('pai', ESQ_FIM.pai, { e: fala(t, 51.08, 52.9, 'falaPerplexo', 'perplexo'), look: 0.45 * sd, ...palmaLado(sd, 1) });
  } else if (t < 55.62) {
    // ——— 24 · "e ele fecha igual antes, só que ao contrário:": o Rei de perto, triste e sereno (nunca raiva), a palma aberta para os da esquerda ———
    _cena = '24 fecha'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    monte(); { const al = reiA(0.85); cm(al, 53.10, 55.62, CAM174['24'].y0, CAM174['24'].y1, 2.8, 2.7, CAM174['24'].dy, 36); }   // [rev 1 · regra 196] 3/4 (o trono virado para os da esquerda)
    const kp = ease(t, 53.7, 54.15);
    rei({ e: 'sad', look: -0.35, cabeca: -2, ...palmaLado(-1, kp) });
  } else if (t < 58.95) {
    // ——— 25 · "'toda vez que vocês não fizeram a um desses menores,": o VELHO sozinho, ajoelhado com a tigela VAZIA, de perto e do alto, triste ———
    _cena = '25 desses menores'; _foco = ['povo1']; _alt = 0.40; _fora = true;
    plan(); lemCam(LEM.povo1, 55.62, 58.95, 2.3, 2.5, 2.4, 36, 0.75, -10);
    tigelaVazia(1);
    _bemav165 = { k: 'povo1', sinal: 'tigela', desde: 55.62 };
  } else if (t < 60.25) {
    // ——— 26 · "não fizeram a mim'.": o Rei de perto, triste, olhando PARA NÓS; em "mim" (59,84) a cabeça baixa devagar, de leve ———
    _cena = '26 nao a mim'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    monte(); { const al = reiA(0.85); cm(al, 58.95, 60.25, CAM174['26'].y0, CAM174['26'].y1, 2.8, 2.75, CAM174['26'].dy, 36); }   // [rev 1 · regra 196] 3/4
    const kq = ease(t, ...PEITO26_174);
    rei({ e: 'sad', look: 0, ...angMix(SOLTO_O, CONCHA165, kq), ...(kq > 0.85 ? { concha: 'd' } : {}) });   // [174] "a mim": a MESMA palma vazia do pequenino (20/21) na mão do Rei
  } else if (t < 62.60) {
    // ——— 27 · "e fica esse corte seco no final:": o Rei no trono, de 3/4 e do alto ([rev 1] regra 196), triste e sereno (nunca raiva); a palma vazia do 26 vai ao gesto de DIVIDIR do 05a ("fecha igual
    //      antes"): a palma direita aberta para a DIREITA (os benditos) e a mão esquerda baixa para a ESQUERDA — a separação fica decidida (nada de castigo) ———
    _cena = '27 final'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    monte(); { const al = reiA(0.85); cm(al, 60.25, 62.60, CAM174['27'].y0, CAM174['27'].y1, 3.8, 3.7, CAM174['27'].dy, 36); }   // [r2] mais LONGE que o 26 (alt 54% → ~43%: ≥ 15% de tamanho, regra 78); [rev 1 · regra 196] 3/4, do outro lado
    const kd = ease(t, ...DIVIDE27_D), ke = ease(t, ...DIVIDE27_E);
    rei({ e: 'sad', look: 0, ...reta(CONCHA165, { ...SOLTO_O, ...umB(LONGE_D, 1, 1) }, kd), ...umB(SEPARA_E, ke, -1), ...(kd < 0.5 ? { concha: 'd' } : kd > 0.85 && LONGE_D.concha ? { concha: LONGE_D.concha } : {}) });
  } else if (t < 64.35) {
    // ——— 28 · "uns vão pra vida eterna,": os da DIREITA, câmera FIXA: andam para a DIREITA (≥ 1/3 da largura) e entram na LUZ: a coluna desce de fora do quadro atrás
    //      deles e a poça pousa; os rostos erguidos, alegres (só luz: nenhuma figura) ———
    _cena = '28 vida eterna'; _foco = [...DIR174]; _alt = 0.25; _fora = true;
    const VAI28 = { fiel: DIR_FIM.fiel, vizinha: [DIR_FIM.fiel[0] + JUNTO28[0], DIR_FIM.fiel[1] + JUNTO28[1]] };
    monte(); camEnq([VAI28.fiel, VAI28.vizinha, sh(VAI28.fiel, VAI_D), sh(VAI28.vizinha, VAI_D)], -4, 1.7, 36, M28);
    const k = clamp((t - VAI28_T[0]) / (VAI28_T[1] - VAI28_T[0])), anda = t > VAI28_T[0] && t < VAI28_T[1], kl = ease(t, ...LUZ28);
    _partida = {};
    for (const nm of DIR174) { const P = [VAI28[nm][0] + VAI_D * k, VAI28[nm][1]];
      U165(nm, P, { e: 'alegre', look: 0.45, ergue: 0.1 * kl, ...(anda ? passo(t + nm.length * 0.37, 6.5) : {}) }); _partida[nm] = proj(P[0], 1.0, P[1])[0]; }
    // [174] "vida eterna": a MESMA luz do "herdem o Reino" (08) cresce atrás dos ombros dos dois enquanto eles vão (o contraluz de 150; só luz, nenhuma figura)
    for (const nm of DIR174) CL(0.7 * kl, nm); if (kl >= 0.999) _luzMente = { ks: [...DIR174] };
    _grupo = { nome: 'uns', ks: [...DIR174], n: 2, cabecas: true };
  } else {
    // ——— 29 · "e outros pro tormento eterno.": os da ESQUERDA, câmera FIXA: vão EMBORA para a ESQUERDA, de cabeça baixa, tristes (o afastamento: NADA de fogo, castigo
    //      ou medo na tela) ———
    _cena = '29 outros'; _foco = [...ESQ174]; _alt = 0.25; _fora = true;
    const VAI29 = { colega: ESQ_FIM.colega, pai: [ESQ_FIM.colega[0] - JUNTO29[0], ESQ_FIM.colega[1] + JUNTO29[1]] };
    monte(); camEnq([VAI29.colega, VAI29.pai, sh(VAI29.colega, -VAI_E), sh(VAI29.pai, -VAI_E)], 4, 1.7, 36, M29);
    const k = clamp((t - VAI29_T[0]) / (VAI29_T[1] - VAI29_T[0])), anda = t > VAI29_T[0] && t < VAI29_T[1];
    _partida = {};
    for (const nm of ESQ174) { const P = [VAI29[nm][0] - VAI_E * k, VAI29[nm][1]];
      U165(nm, P, { e: 'sad', look: -0.45, queixo: 0.15, ...(anda ? passo(t + nm.length * 0.37, 6.0) : {}) }); _partida[nm] = proj(P[0], 1.0, P[1])[0]; }
    _afasta174 = { ks: [...ESQ174], a: VAI29_T[0], b: VAI29_T[1], dir: -1 };
    _grupo = { nome: 'outros', ks: [...ESQ174], n: 2, cabecas: true };
  }
