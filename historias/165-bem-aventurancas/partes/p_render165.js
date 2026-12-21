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

  if (t < 2.92) {
    // ——— 01 · "jesus tá com uma multidão colada nele,": o PÉ do monte (o monte atrás dele); JESUS de pé no meio, a MULTIDÃO em volta (três fileiras desencontradas), todos
    //      olhando para ele ———
    _cena = '01 multidao'; _foco = ['jesus']; _alt = 0.25; _fora = true;
    monte(); { const al = A3(PE0, 2.0); cm(al, 0, 2.92, 90, 90, 5.0, 4.85, 2.0, 46); }   // [r1] câmera alta: as fileiras sobem na tela, nenhum pé na cabeça (FP)
    U165('jesus', PE0, { look: 0 });
    for (const k of Object.keys(PE01)) U165(k, PE01[k], { look: olhaT(PE01[k], PE0) });
    _grupo = { nome: 'multidão', ks: Object.keys(PE01), n: 10, cabecas: true };
  } else if (t < 6.30) {
    // ——— 02 · "e a vida tá naquele caos de gente seguindo pra todo lado.": a planície, câmera FIXA e alta; gente andando para os DOIS lados, em três profundidades ———
    _cena = '02 vaivem'; _foco = ['azarias']; _alt = 0.25; _fora = true;
    monte(); { const al = [PE2[0] + 1.6, -MT_H + 0.9, PE2[1]]; camAt(pos(al, 90, 6.5, 3.6), al, 40); }
    const k = clamp((t - VAI02_T[0]) / (VAI02_T[1] - VAI02_T[0])), anda = t > VAI02_T[0] && t < VAI02_T[1];
    _partida = {};
    for (const [nm, x0, x1, z0, z1] of VAI02) { const P = [PE2[0] + lerp(x0, x1, k), PE2[1] + lerp(z0, z1, k)];
      U165(nm, P, { look: z1 !== z0 ? (z1 > z0 ? -1 : 1) * 0.45 : (z0 > 0 ? -0.3 : 0.3), ...(anda ? passo(t + x0, 6.5) : {}) }); if (z1 !== z0) _partida[nm] = proj(P[0], -MT_H + 1, P[1])[0]; }
    _grupo = { nome: 'gente', ks: VAI02.map(v => v[0]), n: 3, cabecas: true };
  } else if (t < 7.40) {
    // ——— 03 · "aí ele vê todo": JESUS de perto, o monte atrás; a cabeça e as pupilas CORREM da esquerda para a direita (vê todo mundo: regra 131) ———
    _cena = '03 ve'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    monte(); { const al = A3(PE0, 1.25); cm(al, 6.30, 7.40, 84, 87, 3.6, 3.45, 0.1, 36); }
    const ko = ease(t, 6.55, 7.05);
    U165('jesus', PE0, { look: lerp(-0.5, 0.5, ko), cabeca: lerp(-3, 3, ko) });   // (a multidão fica atrás da câmera: o contraplano do 01)
    _olha150 = { k: 'jesus', a: 6.55, b: 7.1, dir: 1 };
  } else if (t < 8.94) {
    // ——— 04 · "mundo, sobe a montanha,": a ENCOSTA de lado, câmera FIXA; Jesus SOBE andando da direita para a esquerda, o chão subindo com ele (regras 10/38) ———
    _cena = '04 sobe'; _foco = ['jesus']; _alt = 0.25; _fora = true;
    monte(); { const xm = (SOBE04[0][0] + SOBE04[1][0]) / 2, al = [xm, hM(xm, MTZ) + 0.9, MTZ]; camAt(pos(al, 0, 8.4, 0.4), al, 36); }
    const k = clamp((t - SOBE04_T[0]) / (SOBE04_T[1] - SOBE04_T[0])), P = [lerp(SOBE04[0][0], SOBE04[1][0], k), MTZ], anda = t > SOBE04_T[0] && t < SOBE04_T[1];
    U165('jesus', P, { look: -0.4, cabeca: -2, ...(anda ? passo(t, 6.5) : {}) });
    _partida = { jesus: proj(P[0], hM(P[0], P[1]) + 1, P[1])[0] }; _sobe165 = { k: 'jesus', y: hM(P[0], P[1]), a: SOBE04_T[0], b: SOBE04_T[1] };
  } else if (t < 10.30) {
    // ——— 05 · "senta bem de boa,": o TOPO, câmera ALTA (≥ 35°, regras 1/57); Jesus SENTA sobre os calcanhares em 0,46 s (regra 2), as solas à vista, sereno ———
    _cena = '05 senta'; _foco = ['jesus']; _alt = 0.30; _fora = true;
    monte(); { const al = A3(JSE, 0.65); cm(al, 8.94, 10.30, 18, 14, 3.5, 3.4, 2.75, 36); }
    const ks = ease(t, ...SENTA05);
    U165('jesus', JSE, { ajoelhado: ks, solas: true, look: 0.1 });
    _ajoelha = { k: 'jesus' }; _senta165 = { k: 'jesus', aj: ks, a: SENTA05[0], b: SENTA05[1] };
  } else if (t < 12.62) {
    // ——— 06 · "e os discípulos chegam mais perto pra ouvir.": câmera ALTA e FIXA; PEDRO e JOÃO chegam andando da direita até perto de Jesus sentado ———
    _cena = '06 chegam'; _foco = ['pedro', 'joao']; _alt = 0.25; _fora = true;
    monte(); { const al = [MTX + 1.08, 0.55, 0.0]; camAt(pos(al, 0, 6.4, 4.7), al, 39); }
    jesusSentado({ look: 0.45, cabeca: 2 });
    const k = clamp((t - CHEGA06_T[0]) / (CHEGA06_T[1] - CHEGA06_T[0])), anda = t > CHEGA06_T[0] && t < CHEGA06_T[1];
    for (const nm of ['pedro', 'joao']) { const [A, B] = CHEGA06[nm], P = [lerp(A[0], B[0], k), lerp(A[1], B[1], k)];
      U165(nm, P, { look: -0.45, cabeca: -2, ...(anda ? passo(t + (nm === 'joao' ? 0.2 : 0), 6.5) : {}) }); }
    _ajoelha = { k: 'jesus' }; _senta165 = { k: 'jesus', aj: 1 };
    _grupo = { nome: 'discípulos', ks: ['pedro', 'joao'], n: 2, cabecas: true };
  } else if (t < 15.10) {
    // ——— 07 · "do nada ele começa a soltar umas paradas": Jesus sentado, de perto e do alto; FALA (sério, sem sorrir: E9) com a palma direita para cima ———
    _cena = '07 comeca'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    monte(); { const al = A3(JSE, 0.55); cm(al, 12.62, 15.10, 16, 12, 2.7, 2.6, 2.1, 36); }
    const kp = ease(t, 13.55, 14.0) * (1 - ease(t, 14.6, 15.0));
    jesusSentado({ e: t < 13.72 ? 'serenoN' : fN(13.72, 14.80), look: 0.35, cabeca: 2, ...umB(FALA_PD159, kp, 1) });
    _ajoelha = { k: 'jesus' }; _senta165 = { k: 'jesus', aj: 1 };
  } else if (t < 16.30) {
    // ——— 08 · "que viram a cabeça:": PEDRO e JOÃO de perto; os olhos se abrem (perplexos) e o rosto se ERGUE — e logo se alegram ———
    _cena = '08 cabeca'; _foco = ['pedro', 'joao']; _alt = 0.30; _fora = true;
    monte(); { const al = meio(DSC.pedro, DSC.joao, 1.05); cm(al, 15.10, 16.30, 4, 7, 6.0, 5.9, 0.2, 36); }
    const ke = ease(t, 15.3, 15.65);
    for (const k of ['pedro', 'joao']) U165(k, DSC[k], { e: t < 15.3 ? 'serenoN' : t < 15.95 ? 'perplexo' : 'alegre', look: -0.45, ergue: 0.12 * ke });
    _grupo = { nome: 'discípulos', ks: ['pedro', 'joao'], n: 2, cabecas: true };
  } else if (t < 18.70) {
    // ——— 09 · "feliz quem é pobre em espírito…": o VELHO de túnica simples (sem remendos: nenhum estereótipo) de perto; as duas mãos SEGURAM
    //      uma TIGELA DE MADEIRA VAZIA à frente do peito ([r2]: "pobre", nada a oferecer, tudo a receber); na palavra a cabeça BAIXA olhando para dentro dela e a tigela inclina ———
    _cena = '09 pobre'; _foco = ['povo1']; _alt = 0.40; _fora = true;
    monte(); { const al = A3(ARCO.povo1, 0.75); cm(al, 16.30, 18.70, 196, 192, 2.5, 2.4, 2.3, 36); }   // [r2] de cima (≥ 35°): o velho ajoelhado e o VAZIO da tigela à vista
    const kq = ease(t, ...HUMILDE09);
    U165('povo1', ARCO.povo1, { e: 'tristeBaixo', tk: kq, look: 0, queixo: kq, segura: true, ajoelhado: 1, solas: true, ...MAOS_TIG09 }); _ajoelha = { k: 'povo1' };   // [r3] em "pobre" a cabeça BAIXA, as pupilas descem para a tigela, a boca fecha triste. [r3 · conferência] SEM troca de rosto num quadro
    //   (regra 72): o plano inteiro é o 'tristeBaixo' com tk = kq, a passagem contínua neutro → triste junto com a cabeça (17,0–17,45)
    { // [r3] a tigela NA FRENTE do cartão: o meio da BORDA vai para a linha câmera → meio das mãos, TIG09_RAIO mais perto da câmera (na tela continua entre as mãos,
      //   no mundo sai do corpo: a borda de trás não é cortada pelo cartão); a escala põe os dois lados da borda EM CIMA das mãos (as pegas de verdade, A1 ≤ 2,5%)
      const A = maoW('povo1', -1), B = maoW('povo1', 1), M = A.clone().lerp(B, 0.5), C = cam.position, dM = C.distanceTo(M), P = M.clone().addScaledVector(C.clone().sub(M).normalize(), TIG09_RAIO),
        sc = A.distanceTo(B) / 2 * (dM - TIG09_RAIO) / dM / TIG165_R;
      TIG165.visible = true; TIG165.scale.setScalar(sc); TIG165.position.copy(P); TIG165.rotation.set(0, yawDe(TIG165), 0); TIG165.rotateX(lerp(...TIG09_INC, kq));
      TIG165.position.sub(V3(0, TIG165_Y * sc, 0).applyQuaternion(TIG165.quaternion)); TIG165.updateMatrixWorld(true);
      const X = V3(1, 0, 0).applyQuaternion(TIG165.quaternion).multiplyScalar(TIG165_R * sc), G1 = P.clone().add(X), G2 = P.clone().sub(X), [GA, GB] = G1.distanceTo(A) < G2.distanceTo(A) ? [G1, G2] : [G2, G1];
      segura('tigela de madeira', 'povo1', -1, GA, COR_TIG165); segura('tigela de madeira', 'povo1', 1, GB, COR_TIG165); }
    _obj = ['a tigela', [TIG165]]; _objMin = TG_ALT; _tigela165 = { k: 'povo1' };
    _bemav165 = { k: 'povo1', sinal: 'tigela', desde: 17.0 };
  } else if (t < 19.70) {
    // ——— 10 · "quem chora…": a MULHER mais velha de perto, chorando (o rosto do choro de 135, a cabeça baixa, as mãos quietas) ———
    _cena = '10 chora'; _foco = ['vizinha']; _alt = 0.40; _fora = true;
    monte(); { const al = A3(ARCO.vizinha, 1.15); cm(al, 18.70, 19.70, 168, 166, 3.4, 3.3, 0.1, 36); }
    U165('vizinha', ARCO.vizinha, { e: 'chora', queixo: 0.2, look: 0 });
    _bemav165 = { k: 'vizinha', sinal: 'chora', desde: 18.84 };
  } else if (t < 20.94) {
    // ——— 11 · "quem é manso…": o homem de turbante de perto; a mão DEITADA no peito e a cabeça que se inclina devagar (a mansidão), sereno ———
    _cena = '11 manso'; _foco = ['vizinho']; _alt = 0.40; _fora = true;
    monte(); { const al = A3(ARCO.vizinho, 1.15); cm(al, 19.70, 20.94, 184, 180, 3.5, 3.4, 0.1, 36); }
    const kp = ease(t, 19.75, 20.75);   // [rev] 1 s (em 0,75 s a mão saltava 5,4% num quadro no close)
    U165('vizinho', ARCO.vizinho, { look: -0.1, queixo: 0.14 * kp, ...peitoK165(kp) });
    _maoPeito = { k: 'vizinho', desde: 20.75 }; _bemav165 = { k: 'vizinho', sinal: 'peito', desde: 20.75 };
  } else if (t < 23.30) {
    // ——— 12 · "quem tem fome e sede de justiça…": o HOMEM ao lado da BALANÇA DESEQUILIBRADA (22°: um prato bem mais baixo), o rosto triste; a palma se estende para
    //      ela (quer que ela se acerte) ———
    _cena = '12 justica'; _foco = ['homem']; _alt = 0.30; _fora = true;
    monte(); { const al = meio(ARCO.homem, BAL_P, 1.0); cm(al, 20.94, 23.30, 172, 170, 6.4, 6.3, 0.15, 36); }
    const kp = ease(t, 21.5, 21.95);
    U165('homem', ARCO.homem, { e: 'sad', look: olhaT(ARCO.homem, BAL_P), ...palmaPara(ARCO.homem, BAL_P, kp) });
    balNaMesa(BAL_ANG0);
    _obj = ['a balança', [BALANCA165.m, MESA159.balanca.G]]; _bemav165 = { k: 'homem', sinal: 'balanca', desde: 22.32 };
  } else if (t < 24.78) {
    // ——— 13 · "porque vai ser consolado,": a mulher que chorava (ainda triste, os olhos ABERTOS); a AMIGA chega andando, para ao lado dela e abre a palma ("você");
    //      ela VIRA para a amiga e o rosto se abre num sorriso (consolada) — sem toque ———
    _cena = '13 consolado'; _foco = ['vizinha', 'povo2']; _alt = 0.30; _fora = true;
    const V = ARCO.vizinha, A0 = [V[0] + 1.25, V[1] + 0.05], A1 = [V[0] + 0.95, V[1] + 0.05];
    monte(); { const al = meio(V, A1, 1.0); camAt(pos(al, 172, 7.0, 0.15), al, 36); }
    const ka = clamp((t - 23.32) / 0.5)   /* 0,30 m em 0,5 s = 0,6 m/s */, anda = t > 23.32 && t < 23.82, P = [lerp(A0[0], A1[0], ka), lerp(A0[1], A1[1], ka)], kv = ease(t, 24.0, 24.4), kp = ease(t, 24.0, 24.4);
    const dV = ladoDe(V, A1);
    U165('vizinha', V, { e: t < 24.05 ? 'sad' : t < 24.4 ? 'serenoN' : 'alegre', queixo: 0.15 * (1 - kv), look: lerp(-0.2 * dV, 0.45 * dV, kv) });
    U165('povo2', P, { e: 'alegre', look: -0.45 * dV, ...(anda ? passo(t, 6.5) : {}), ...palmaPara(A1, V, kp) });
    _vira150 = { k: 'vizinha', a: 24.0, b: 24.45, dir: dV };
    if (t >= 24.4) _tu150 = { k: 'povo2', alvo: 'vizinha', sd: -dV, desde: 24.4 };
    _bemav165 = { k: 'vizinha', sinal: 'consolo', desde: 24.45, outro: 'povo2' };
    _grupo = { nome: 'as duas', ks: ['vizinha', 'povo2'], n: 2, cabecas: true };
  } else if (t < 25.74) {
    // ——— 14 · "vai herdar,": o homem manso diante da TERRA lá embaixo; o braço aponta o MORRO que aparece no quadro: o cotovelo baixo, o antebraço na diagonal subindo
    //      para ele, a palma aberta (regra 173; [r1] a câmera na altura do ombro: o morro fica a ~35° acima dele na tela) e ele sorri ———
    _cena = '14 herdar'; _foco = ['vizinho']; _alt = 0.30; _fora = true;
    monte(); { const al = A3(ARCO.vizinho, 1.2); cm(al, 24.78, 25.74, 186, 190, 4.8, 4.7, 0.2, 40); }
    const kp = ease(t, 24.9, 25.3);
    U165('vizinho', ARCO.vizinho, { e: 'alegre', look: lerp(0, 0.5, kp), cabeca: 3 * kp, ...umB(HERDA14, kp, 1) });
    if (kp > 0.999) { _apontaLonge = { k: 'vizinho', sd: 1, dir: 1 }; _aponta165 = { k: 'vizinho', sd: 1, alvo: morroTopo165(...MORRO14) }; }
    _bemav165 = { k: 'vizinho', sinal: 'herda', desde: 25.3 };
  } else if (t < 27.30) {
    // ——— 15 · "vai ser saciado".": o homem e a balança, de outro ângulo; o travessão se ACERTA (os pratos no mesmo nível) e ele sorri, a mão deitada no peito ———
    _cena = '15 saciado'; _foco = ['homem']; _alt = 0.30; _fora = true;
    monte(); { const al = meio(ARCO.homem, BAL_P, 1.0); cm(al, 25.74, 27.30, 150, 154, 6.3, 6.2, 0.5, 36); }
    const kb = ease(t, ...BAL_T14), kp = ease(t, 26.6, 27.2);
    U165('homem', ARCO.homem, { e: t < 26.5 ? 'serenoN' : 'alegre', look: olhaT(ARCO.homem, BAL_P), ergue: 0.1 * kp });   // [rev] sem a mão no peito (a barba dele ficava a < 3% da mão: W13): o sorriso e o rosto erguido
    balNaMesa(BAL_ANG0 * (1 - kb));
    _obj = ['a balança', [BALANCA165.m, MESA159.balanca.G]]; _bemav165 = { k: 'homem', sinal: 'saciado', desde: BAL_T14[1] };
  } else if (t < 29.20) {
    // ——— 16 · "ele olha pra geral e manda tipo:": Jesus sentado, do alto; a cabeça e as pupilas CORREM por todos (regra 131) e ele começa a falar ———
    _cena = '16 olha'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    monte(); { const al = A3(JSE, 0.55); cm(al, 27.30, 29.20, -14, -10, 2.7, 2.6, 2.1, 36); }
    const ko = ease(t, 27.55, 28.2);
    jesusSentado({ e: t < 28.40 ? 'serenoN' : fN(28.40, 29.0), look: lerp(-0.5, 0.5, ko), cabeca: lerp(-3, 3, ko) });
    _olha150 = { k: 'jesus', a: 27.55, b: 28.25, dir: 1 };
    _ajoelha = { k: 'jesus' }; _senta165 = { k: 'jesus', aj: 1 };
  } else if (t < 30.45) {
    // ——— 17 · "misericordioso": o homem de manto azul PARTILHA o pão com o velho (a entrega aprovada de 128: as mãos se encontram e o pão troca de dono) ———
    _cena = '17 misericordia'; _foco = ['fiel', 's1']; _alt = 0.30; _fora = true;
    monte(); const al = meio(ARCO.fiel, ARCO.s1, 1.05); cm(al, 29.20, 30.45, 172, 170, 6.3, 6.25, 0.35, 36);
    poe('fiel', ARCO.fiel[0], ARCO.fiel[1], hM(...ARCO.fiel)); poe('s1', ARCO.s1[0], ARCO.s1[1], hM(...ARCO.s1));
    const sa = ladoDe(ARCO.fiel, ARCO.s1), sb = -sa, M = V3(al[0], hM(al[0], al[2]) + (1000 - 548) * 0.002, al[2]);
    const E = entregaPao(t, 'fiel', sa, 's1', sb, M, PAO_T0_165, PAO_TP_165);
    U165('fiel', ARCO.fiel, { e: 'alegre', look: 0.35 * sa, ...E.a, segura: t < PAO_TP_165 });
    const kL = ease(t, PAO_TP_165 + 0.25, PAO_TP_165 + 0.75), G2 = GUARDA2(), mL = angMix(SOLTO_O, G2, kL);
    const kR = ease(t, PAO_T0_165 + 0.1, PAO_T0_165 + 0.5);   // [rev] a palma só vira para cima com a mão já em cima (no meio da subida ela lia 'palma no quadril': D2)
    U165('s1', ARCO.s1, { e: t < 30.1 ? 'serenoN' : 'alegre', look: 0.35 * sb, ...E.b, ...(t < PAO_TP_165 && kR < 0.8 ? { concha: false } : {}), armL: mL.armL, bendL: mL.bendL, ...(kL > 0.5 ? { concha: 'd' } : {}), segura: t >= PAO_TP_165 });
    const dono = poePao(t, 'fiel', sa, 's1', sb, PAO_TP_165, L);
    if (t >= PAO_T0_165 && t < PAO_TP_165 + 0.3) { const offB = PAO12.m.position.clone().sub(ptAdereco(PAO12, ...PAO12_GRIP)); _dar = { nome: 'pão', obj: PAO12.m, destino: naFrente(M, ['fiel', 's1']).add(offB), palavra: PAO_TP_165, desde: PAO_T0_165 + 0.05, dono, recebe: 's1', alt: altPao }; }
    _paoReg = { dono }; _borda5.push(['o pão', [PAO12.m]]);
    _grupo = { nome: 'partilha', ks: ['fiel', 's1'], n: 2, cabecas: true };
  } else if (t < 31.80) {
    // ——— 17b · "recebe misericórdia,": QUEM DEU, sozinho e de perto (o velho com o pão fica atrás dele, escondido pelo corpo dele: o pão não passa na frente da luz); a LUZ
    //      atrás dele CRESCE e ele ergue o rosto, sorrindo ———
    _cena = '17b recebe'; _foco = ['fiel']; _alt = 0.40; _fora = true;
    monte(); { const al = A3(ARCO.fiel, 1.15); cm(al, 30.45, 31.80, 268, 272, 3.7, 3.6, 0.45, 36); }   // a câmera a ~2,1 m: o horizonte ACIMA da cabeça (atrás do contraluz só o capim: G2)
    const kl = ease(t, ...LUZ16);
    U165('fiel', ARCO.fiel, { e: 'alegre', look: 0, ergue: 0.12 * kl });
    CL(0.15 + 0.6 * kl, 'fiel');
    _muda150 = { k: 'fiel', a: LUZ16[0], b: LUZ16[1] }; if (kl >= 0.999) _luzMente = { ks: ['fiel'] };
    _bemav165 = { k: 'fiel', sinal: 'misericordia', desde: LUZ16[1] };
  } else if (t < 34.25) {
    // ——— 18 · "puro de coração vai ver a deus,": o MOÇO; a mão deitada no peito ("coração"); a COLUNA de luz desce de fora do quadro ATRÁS dele até o chão, a poça pousa e
    //      ele ERGUE o rosto para a luz (vê a Deus: Deus SÓ COMO LUZ, nenhuma figura) ———
    _cena = '18 deus'; _foco = ['moco']; _alt = 0.30; _fora = true;
    monte(); { const al = A3(ARCO.moco, 1.0); cm(al, 31.80, 34.25, 172, 168, 6.0, 5.9, 2.2, 36); }   // [rev] câmera alta (20°: a coluna e a poça sobre o capim, sem a faixa clara do horizonte atrás)
    const kp = ease(t, ...PEITO17_165), kd = ease(t, ...DESCE17_165), kq = ease(t, ...POCA17_165), ke = ease(t, ...ERGUE17_165);
    U165('moco', ARCO.moco, { e: t < ERGUE17_165[1] ? 'serenoN' : 'alegre', ergue: ke, ...peitoK165(kp) });
    _maoPeito = { k: 'moco', desde: PEITO17_165[1] };
    { const C = cards.moco.m.position, D = C.clone().sub(cam.position).setY(0).normalize(); colunaDeus165(C.x + D.x * 1.2, C.z + D.z * 1.2, kd, COL165.um); poca(C.x + D.x * 0.2, C.z + D.z * 0.2, kq, 2.0, 1.0); }
    if (t >= POCA17_165[1]) _paraiso = { ks: ['moco'] };
    _deus165 = { ks: ['moco'] }; _bemav165 = { k: 'moco', sinal: 'deus', desde: POCA17_165[1] };
  } else if (t < 37.20) {
    // ——— 19 · "e quem faz paz vai ser chamado filho de deus.": dois homens de rostos virados para LONGE um do outro (tristes, sem raiva); o moço entre eles abre as palmas
    //      ("faz paz"); os dois se VIRAM um para o outro e sorriem; a luz atrás do pacificador cresce ("filho de deus") ———
    _cena = '19 paz'; _foco = ['falador', 'f2', 'misael']; _alt = 0.25; _fora = true;
    monte(); { const al = A3(ARCO.f2, 1.0); cm(al, 34.25, 37.20, 174, 174, 8.0, 7.8, 2.2, 36); }   // [rev] a câmera a ~2,3 m: o horizonte ACIMA das cabeças (G2, como no 17)
    const ka = ease(t, ...PAZ18_ABRE) * (1 - ease(t, 36.0, 36.4)), kv = ease(t, ...PAZ18_VIRA), kl = ease(t, ...PAZ18_LUZ);
    const dF = ladoDe(ARCO.falador, ARCO.misael);
    U165('falador', ARCO.falador, { e: t < PAZ18_SORRI ? 'sad' : 'alegre', look: lerp(-0.5, 0.5, kv) * dF, cabeca: lerp(-3, 3, kv) * dF });
    U165('misael', ARCO.misael, { e: t < PAZ18_SORRI ? 'sad' : 'alegre', look: lerp(-0.5, 0.5, kv) * -dF, cabeca: lerp(-3, 3, kv) * -dF });
    const k1 = ease(t, 34.45, 34.85) * (1 - ease(t, 34.95, 35.35)), k2 = ease(t, 35.35, 35.75) * (1 - ease(t, 36.0, 36.4));
    U165('f2', ARCO.f2, { e: 'alegre', look: t < 35.35 ? olhaT(ARCO.f2, ARCO.falador) : olhaT(ARCO.f2, ARCO.misael), ergue: 0.1 * kl, ...(t < 35.35 ? palmaPara(ARCO.f2, ARCO.falador, k1) : palmaPara(ARCO.f2, ARCO.misael, k2)) });
    CL(0.15 + 0.5 * kl, 'f2'); _muda150 = { k: 'f2', a: PAZ18_LUZ[0], b: PAZ18_LUZ[1] }; if (kl >= 0.999) _luzMente = { ks: ['f2'] };
    _paz165 = { ks: ['falador', 'misael'], meio: 'f2', a: PAZ18_VIRA[0], b: PAZ18_VIRA[1] };
    _grupo = { nome: 'os três', ks: ['falador', 'f2', 'misael'], n: 3, cabecas: true };
  } else if (t < 41.40) {
    // ——— 20 · "e aí vem a complicação, porque ele não passa pano pro perrengue:": Jesus sentado, de perto, sério; a cabeça BALANÇA o "não" em "não passa pano" ———
    _cena = '20 complicacao'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    monte(); { const al = A3(JSE, 0.55); cm(al, 37.20, 41.40, 6, 2, 2.9, 2.65, 2.2, 36); }
    jesusSentado({ queixo: 0.06, look: 0.05, nega: negaC(39.48, 40.32) });
    _ajoelha = { k: 'jesus' }; _senta165 = { k: 'jesus', aj: 1 };
  } else if (t < 42.88) {
    // ——— 21 · "e quando insultarem e": o outro lado do topo; JOÃO diante de dois do povoado (figurinos que não repetem nenhum bem-aventurado): o colega de BRAÇOS CRUZADOS
    //      (regra 90) e o outro BALANÇA a cabeça, os dois de cenho FECHADO e boca fechada (o insulto sem palavra, sem palma para cima, sem sorriso) — ninguém encosta ———
    _cena = '21 rejeitado'; _foco = ['joao', 'colega', 'pai']; _alt = 0.25; _fora = true;
    monte(); { const al = [(RJ.joao[0] + RJ.pai[0]) / 2, 0.95, -5.6]; camAt(pos(al, 0, 8.6, 0.35), al, 36); }
    const fecha = t >= REJ21_E;
    U165('joao', RJ.joao, { e: t < REJ21_E ? 'serenoN' : 'sad', look: 0.45, cabeca: 2 });
    U165('colega', RJ.colega, { e: fecha ? REJ21_CARA : 'serenoN', look: -0.45, cabeca: -2, cruza: true, queixo: 0.05 });
    _pose.colega.cruza = true; _maos.colega = [poseCartao('colega', 372, 566), poseCartao('colega', 226, 574)]; _cruzados.push('colega');
    U165('pai', RJ.pai, { e: fecha ? REJ21_CARA : 'serenoN', look: -0.45, cabeca: -2, nega: negaC(...NEGA21) });
    _rej165 = { alvo: 'joao', ks: ['colega', 'pai'] };
    _grupo = { nome: 'vocês e os do povoado', ks: ['joao', 'colega', 'pai'], n: 3, cabecas: true };
  } else if (t < 44.86) {
    // ——— 22 · "perseguirem vocês por minha causa,": JOÃO vira e SAI andando para a esquerda, triste (câmera FIXA, ≥ 1/3 da largura); ninguém vai atrás dele ———
    _cena = '22 sai'; _foco = ['joao']; _alt = 0.30; _fora = true;
    monte(); { const al = [(RJ_SAI[0][0] + RJ_SAI[1][0]) / 2, 0.95, -5.6]; camAt(pos(al, 4, 6.4, 0.35), al, 36); }
    const ks = clamp((t - SAI20[0]) / (SAI20[1] - SAI20[0])), anda = t > SAI20[0] && t < SAI20[1], P = [lerp(RJ_SAI[0][0], RJ_SAI[1][0], ks), RJ_SAI[0][1]];
    U165('joao', P, { e: 'sad', look: lerp(0.45, -0.45, ease(t, 42.9, 43.1)), cabeca: lerp(2, -2, ease(t, 42.9, 43.1)), ...(anda ? passo(t, 6.5) : {}) });
    _partida = { joao: proj(P[0], 1, P[1])[0] };
    _rej165 = { alvo: 'joao', ks: ['colega', 'pai'] };
  } else if (t < 46.20) {
    // ——— 23 · "e inventarem mentira,": os dois do povoado de perto; um COCHICHA no ouvido do outro (o cochicho de 137, sem encostar) com o sorriso torto ———
    _cena = '23 mentira'; _foco = ['colega', 'pai']; _alt = 0.40; _fora = true;
    const C = [RJ.pai[0] - 0.77, RJ.pai[1] + 0.05];
    monte(); { const al = meio(C, RJ.pai, 1.2); cm(al, 44.86, 46.20, 8, 5, 5.4, 5.25, 0.0, 36); }
    const kl = ease(t, 44.95, 45.4);
    U165('pai', RJ.pai, { e: 'sorrisoFalso', look: 0.2, queixo: 0.05 });
    U165('colega', C, { e: t > 45.0 && t < 46.1 ? fala(t, 45.0, 46.1, 'falaFalso', 'sorrisoFalso') : 'sorrisoFalso', look: 0.5, cabeca: 8 * kl });
    _cochicho = { de: 'colega', para: 'pai' };
    _grupo = { nome: 'cochicho', ks: ['colega', 'pai'], n: 2, cabecas: true };
  } else if (t < 48.60) {
    // ——— 24 · "vocês ainda são bem-aventurados".": JOÃO sozinho, ainda triste; a LUZ atrás dele cresce e o rosto se abre num sorriso, erguido ———
    _cena = '24 bemaventurados'; _foco = ['joao']; _alt = 0.40; _fora = true;
    monte(); { const al = A3(RJ_FIM, 1.15); cm(al, 46.20, 48.60, -10, -6, 3.9, 3.75, 0.45, 36); }   // [rev] a câmera a ~1,95 m: o horizonte ACIMA da cabeça (G2)
    const kl = ease(t, ...LUZ22), ke = ease(t, ALEGRA22, ALEGRA22 + 0.4);
    U165('joao', RJ_FIM, { e: t < 47.15 ? 'sad' : t < ALEGRA22 ? 'serenoN' : 'alegre', look: 0.1, ergue: 0.12 * ke });
    CL(0.15 + 0.55 * kl, 'joao'); _muda150 = { k: 'joao', a: LUZ22[0], b: LUZ22[1] }; if (kl >= 0.999) _luzMente = { ks: ['joao'] };
    _bemav165 = { k: 'joao', sinal: 'bemav', desde: LUZ22[1] };
  } else if (t < 50.55) {
    // ——— 25 · "a galera fica em silêncio,": três da multidão de frente, quietos, a boca fechada, olhando para Jesus (fora do quadro) ———
    _cena = '25 silencio'; _foco = ['povo2', 'vizinho', 'fiel']; _alt = 0.30; _fora = true;
    const F = { povo2: ARCO.povo2, vizinho: ARCO.vizinho, fiel: ARCO.fiel };
    monte(); { const al = meio(F.povo2, F.fiel, 1.05); cm(al, 48.60, 50.55, 176, 178, 7.6, 7.5, 0.6, 36); }
    for (const k of Object.keys(F)) U165(k, F[k], { e: 'serenoN', look: olhaT(F[k], JSE, 0.3), queixo: 0.04 });
    _grupo = { nome: 'a galera', ks: Object.keys(F), n: 3, cabecas: true };
  } else if (t < 51.90) {
    // ——— 26 · "e ele: "alegra": Jesus sentado, de perto e do alto; fala com a palma ESQUERDA para cima, para a multidão (sem sorrir: E9) ———
    _cena = '26 alegra'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    monte(); { const al = A3(JSE, 0.55); cm(al, 50.55, 51.90, -20, -24, 2.7, 2.6, 2.1, 36); }
    const kp = ease(t, 50.75, 51.2);
    jesusSentado({ e: t < 51.17 ? 'serenoN' : fN(51.17, 51.84), look: -0.3, cabeca: -2, ...umB(FALA_PE159, kp, -1) });
    _ajoelha = { k: 'jesus' }; _senta165 = { k: 'jesus', aj: 1 };
  } else if (t < 53.04) {
    // ——— 27 · "e fica firme,": os TRÊS discípulos de perto; o sorriso e o rosto que se ERGUE (firmes) ———
    _cena = '27 firme'; _foco = [...DISC3]; _alt = 0.30; _fora = true;
    const F = TRIO165;
    monte(); { const al = meio(F.hananias, F.joao, 1.05); cm(al, 51.90, 53.04, 8, 6, 7.6, 7.5, 0.2, 36); }
    const ke = ease(t, 52.35, 52.8);
    for (const k of DISC3) U165(k, F[k], { e: 'alegre', ergue: 0.14 * ke, look: 0.1 });
    _grupo = { nome: 'vocês', ks: [...DISC3], n: 3, cabecas: true };
  } else if (t < 55.30) {
    // ——— 28 · "porque a recompensa no céu é grande".": os três, mais de longe; a COLUNA de luz desce do céu, de fora do quadro, ATRÁS deles até o chão, a poça pousa e eles
    //      ERGUEM o rosto para o alto (a recompensa: só luz, nenhuma figura) ———
    _cena = '28 ceu'; _foco = [...DISC3]; _alt = 0.25; _fora = true;
    const F = TRIO165;
    monte(); { const al = meio(F.hananias, F.joao, 0.9); cm(al, 53.04, 55.30, -6, -4, 7.6, 7.5, 3.7, 36); }   // [rev] câmera ALTA (26°: G2)
    const kd = ease(t, ...DESCE27_165), kq = ease(t, ...POCA27_165), ke = ease(t, ...ERGUE27_165);
    for (const k of DISC3) U165(k, F[k], { e: 'alegre', ergue: 0.14 + 0.06 * ke, look: 0.1 });
    { const C = V3((F.hananias[0] + F.joao[0]) / 2, 0, F.pedro[1]), D = C.clone().sub(cam.position).setY(0).normalize(); colunaDeus165(C.x + D.x * 1.2, C.z + D.z * 1.2, kd); poca(C.x + D.x * 0.4, C.z + D.z * 0.4, kq, 3.6, 1.6); }
    if (t >= POCA27_165[1]) _paraiso = { ks: [...DISC3] };
    _deus165 = { ks: [...DISC3] };
    _grupo = { nome: 'vocês', ks: [...DISC3], n: 3, cabecas: true };
  } else if (t < 59.90) {
    // ——— 29 · "no fim, fica aquela sensação esquisita e bonita de que a felicidade": três da multidão de perto; o rosto PERPLEXO ("esquisita") que se abre num sorriso ("bonita") ———
    _cena = '29 sensacao'; _foco = ['povo2', 'vizinho', 'fiel']; _alt = 0.30; _fora = true;
    const F = { povo2: ARCO.povo2, vizinho: ARCO.vizinho, fiel: ARCO.fiel };
    monte(); { const al = meio(F.povo2, F.fiel, 1.05); cm(al, 55.30, 59.90, 184, 180, 7.6, 7.4, 1.3, 36); }
    for (const k of Object.keys(F)) U165(k, F[k], { e: t < 57.4 ? 'serenoN' : t < 58.45 ? 'perplexo' : 'alegre', look: 0.1 });
    _grupo = { nome: 'a galera', ks: Object.keys(F), n: 3, cabecas: true };
  } else if (t < 62.20) {
    // ——— 30 · "que ele tá falando não é de status,": Jesus sentado, de perto; a cabeça balança o "não" ("não é de status"), sereno (E9) ———
    _cena = '30 status'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    monte(); { const al = A3(JSE, 0.55); cm(al, 59.90, 62.20, 14, 10, 2.7, 2.6, 2.1, 36); }
    jesusSentado({ look: 0, nega: negaC(60.88, 61.85) });
    _ajoelha = { k: 'jesus' }; _senta165 = { k: 'jesus', aj: 1 };
  } else {
    // ——— 31 · "é de coração mesmo.": o MOÇO do "puro de coração" (18) de perto; a mão DEITADA no peito ("coração") e o sorriso ———
    _cena = '31 coracao'; _foco = ['moco']; _alt = 0.40; _fora = true;
    monte(); { const al = A3(ARCO.moco, 1.15); cm(al, 62.20, DUR, 176, 172, 3.6, 3.5, 0.1, 36); }
    const kp = ease(t, 62.3, 63.3);
    U165('moco', ARCO.moco, { e: 'alegre', look: 0, ergue: 0.06 * kp, ...peitoK165(kp) });
    _maoPeito = { k: 'moco', desde: 63.3 };
  }
