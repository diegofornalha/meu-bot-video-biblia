  // ——— [158] ajudantes do quadro (só câmera, adereços e poses já aprovadas: nenhum recurso novo de desenho, regra 191) ———
  // [v161 r1 · regra 2 / aviso 21/12] o PASSO com RAMPA: a amplitude da passada (e o balanço, e a inclinação de quem sobe) sai de ZERO no começo do trecho e volta a ZERO no
  //   fim (rampa suave de min(0,25 s, metade do trecho)): o corpo nunca troca de pose num quadro (antes, passo() valia só enquanto 'anda' era verdadeiro e a perna pulava
  //   de ±26 px para 0 no último quadro e de 0 para sin(t·f) no primeiro). sin(walk) = e·sin(t·f + ph): a perna desenhada (toon2: sin(walk)·26) escala exatamente por e
  const rampaPasso = (t, a, b) => { const r = Math.min(0.25, (b - a) / 2); return t <= a || t >= b ? 0 : ease(t, a, a + r) * (1 - ease(t, b - r, b)); };
  const passoR = (t, a, b, f = 6.5, ph = 0, lean = 0) => { if (t <= a || t >= b) return {}; const e = rampaPasso(t, a, b), s = Math.sin(t * f + ph);
    return { walk: Math.asin(clamp(e * s, -1, 1)), bob: -e * Math.abs(s) * 0.012, ...(lean ? { lean: lean * e } : {}) }; };
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');          // fala séria (129/133/137/139/148/150/159)
  const umB = (P, k, sd) => { const A = vai(P, k), n = sd < 0 ? ['armL', 'bendL'] : ['armR', 'bendR']; return { [n[0]]: A[n[0]], [n[1]]: A[n[1]], ...(k > 0.85 && P.concha ? { concha: P.concha } : {}) }; };
  const oraK = k => ({ ...gesto(ORA148, k), ...(k > 0.15 ? { ora: true } : {}) });   // as mãos POSTAS (ORA148: abaixo da ponta da barba, W13 também nos planos abertos)
  const acenoC = (t0, a = 7, d = 0.45) => (t > t0 && t < t0 + d ? a * Math.sin(Math.PI * (t - t0) / d) : 0);
  const acenos = (a, b, n = 2, amp = 7) => { let s = 0; for (let i = 0; i < n; i++) s += acenoC(a + i * (b - a) / n, amp, (b - a) / n); return s; };
  const cm = (al, a, b, y0, y1, d0, d1, dy = 0.1, fov = 36) => camMove(t, a, b, pos(al, y0, d0, dy), pos(al, y1, d1, dy), al, al, fov);
  const um = (k, P, p = {}) => P_(k, P[0], P[1], { e: 'serenoN', look: 0, ...SOLTO_O, ...p });
  const umM = (k, P, p = {}) => P_(k, P[0], P[1], { e: 'serenoN', look: 0, ...SOLTO_O, ...p }, yM(P[0], P[1]));   // no MORRO: os pés na superfície
  const alM = (x, z, h = 1.0) => [x, yM(x, z) + h, z];
  // o ENQUADRAMENTO pelo que tem de caber (a câmera FIXA do plano, função só das posições: regra 198): P = os pés [x, z] de quem entra no quadro, em TODAS as posições do
  //   plano (começo e fim de quem anda); a câmera olha do yaw dado, na altura dy, e se afasta até o mais largo ficar a |x| ≤ m na tela (o corpo ±0,36 m e a cabeça a 1,8 m)
  const enq = (P, yaw, dy, m = 0.82, h = 0.95, chao = yM) => { const a = yaw * Math.PI / 180, R = [Math.cos(a), -Math.sin(a)], u = ([x, z]) => x * R[0] + z * R[1];
    const us = P.map(u), uc = (Math.min(...us) + Math.max(...us)) / 2, cx = P.reduce((s, p) => s + p[0], 0) / P.length, cz = P.reduce((s, p) => s + p[1], 0) / P.length, du = uc - u([cx, cz]);
    const al = [cx + du * R[0], chao(cx, cz) + h, cz + du * R[1]];
    const larg = d => { camAt(pos(al, yaw, d, dy), al, 36, false); let mx = 0; for (const [x, z] of P) for (const s of [-0.45, 0.45]) for (const y of [0, 1.8]) { const q = proj(x + s * R[0], chao(x, z) + y, z + s * R[1]); mx = Math.max(mx, Math.abs(q[0])); } return mx; };
    let lo = 2, hi = 30; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (larg(md) > m) lo = md; else hi = md; }
    camAt(pos(al, yaw, hi, dy), al, 36); return hi; };
  const chaoE = () => 0;   // a planície (chão em y 0)
  const fora = () => { amb('tarde'); semNevoa(); };
  const ceuA = (a, b, k) => { amb(a, b, k); semNevoa(); _L158 = L; };
  const DIA = () => ceuA('aurora158');   // a luz do começo da manhã (08–27)
  // a fila dos doze no MORRO (cada um no seu lugar, olhando para Jesus à direita)
  const filaM = (ks, p = {}, base = {}) => { for (const k of ks) umM(k, FILA_8[k], { look: 0.35, cabeca: 2, ...base, ...(p[k] || {}) }); };
  const ja = (ks, p = {}) => { for (const k of ks) umM(k, [FILA_8[k][0], FILA_8[k][1] + PASSO_Z_8], { look: 0.45, cabeca: 2, e: 'alegre', ...p }); };   // os já chamados (um passo à frente)
  // o PASSO À FRENTE de quem ouve o próprio nome (o de 159): 0,32 m para a câmera em 0,5 s, o sorriso depois do nome, o olhar para Jesus (à direita)
  const chamado = k => { const t0 = NOME_8[k] + 0.05, kk = clamp((t - t0) / PASSO_D_8), anda = t > t0 && t < t0 + PASSO_D_8, P = FILA_8[k];
    umM(k, [P[0], P[1] + PASSO_Z_8 * kk], { e: t < t0 + 0.2 ? 'serenoN' : 'alegre', look: lerp(0.15, 0.45, kk), cabeca: lerp(0, 2, kk), ...passoR(t, t0, t0 + PASSO_D_8, 6.5) }); };
  // as ESTRELAS só de BRILHO (pontos de luz macios, sem a esfera: a esfera branca com o brilho somado por cima satura e deixa um degrau de 130 na borda dela, regra 140);
  //   presas ao céu da câmera (as posições de 087/091 trocadas por pontos no ALTO, longe da cabeça e do morro)
  const estrelas158 = (t0, dt, n = 7) => { NUVENS.forEach(g => g.visible = false); ESTR_158.forEach((p, i) => { const k = ease(t, t0 + i * dt, t0 + i * dt + 0.35); if (i >= n || k <= 0.01) return;
    const d = V3(p[0], p[1], 0.5).unproject(cam).sub(cam.position).normalize(), G = cam.position.clone().addScaledVector(d, 88), m = glowT('b', G.x, G.y, G.z, 2.6 * k, 0.85 * k); if (m) m.userData.estrela158 = true; }); };
  const ESTR_158 = [[-0.7, 0.86], [0.62, 0.8], [-0.45, 0.66], [0.76, 0.6], [-0.82, 0.62], [0.12, 0.9], [0.42, 0.72]];   // as estrelas no ALTO do céu, longe da cabeça e do morro (regra 140)

  if (t < 3.90) {
    // ——— 01 · "jesus tá com uma galera enorme seguindo ele, tudo acontecendo,": a PLANÍCIE no fim da tarde, o monte ao fundo; JESUS anda para a direita e a GALERA vem atrás
    //      em duas fileiras, no mesmo passo (câmera FIXA: o "seguir" se lê na tela, regra 149) ———
    _cena = '01 galera'; _foco = ['jesus']; _alt = 0.25; _fora = true;
    fora(); camAt(...CAM01_8);   // [v161 r1] a câmera fixa da galera ENORME (p_pos158)
    const k = clamp((t - ANDA01_8[0]) / (ANDA01_8[1] - ANDA01_8[0])), x = lerp(JP0_8[0], JP1_8[0], k), anda = t > ANDA01_8[0] && t < ANDA01_8[1];
    um('jesus', [x, JP0_8[1]], { look: 0.3, cabeca: 2, ...passoR(t, ...ANDA01_8, 6.5) });
    MUITOS.forEach((g, i) => um(g, [x + GAL_8[g][0], JP0_8[1] + GAL_8[g][1]], { look: 0.35, cabeca: 2, e: i % 2 ? 'alegre' : 'serenoN', ...passoR(t, ...ANDA01_8, 6.5, 0.37 * (i + 1) * 6.5) }));
    _segue158 = true;
    _grupo = { nome: 'a galera', ks: [...MUITOS], n: MUITOS.length, cabecas: true };
  } else if (t < 5.17) {
    // ——— 02 · "e aí ele some": de outro ângulo, a galera PARA e Jesus segue SOZINHO para a direita, afastando-se dela 1/3 da largura (câmera fixa, regra 38) ———
    _cena = '02 some'; _foco = ['jesus']; _alt = 0.25; _fora = true;
    fora(); enq([JP1_8, JP2_8, [JP1_8[0] + GAL_8.homem[0], JP1_8[1] + GAL_8.homem[1]]], -44, 1.2, 0.86, 0.9, chaoE);
    const k = clamp((t - SOME02_8[0]) / (SOME02_8[1] - SOME02_8[0])), x = lerp(JP1_8[0], JP2_8[0], k), anda = t > SOME02_8[0] && t < SOME02_8[1];
    um('jesus', [x, JP0_8[1]], { look: 0.3, cabeca: 2, ...passoR(t, ...SOME02_8, 7.5) });
    MUITOS.forEach((g, i) => um(g, [JP1_8[0] + GAL_8[g][0], JP0_8[1] + GAL_8[g][1]], { look: 0.45, cabeca: 2, e: i % 2 ? 'alegre' : 'serenoN' }));
    _partida = { jesus: proj(x, 1.0, JP0_8[1])[0] }; _segue158 = true;
    _grupo = { nome: 'a galera', ks: ['homem'], n: 1, cabecas: true };   // (de 3/4 pela esquerda: o homem logo atrás; a vizinha e o fundo ficam INTEIROS fora do quadro, à esquerda)
  } else if (t < 7.00) {
    // ——— 03 · "e sobe um monte pra orar,": a ENCOSTA do morro vista de lado; Jesus SOBE andando, o chão subindo para a direita (câmera fixa) ———
    _cena = '03 sobe'; _foco = ['jesus']; _alt = 0.25; _fora = true;
    fora(); { const al = [GX, -0.25, 3.15]; camAt([al[0] + 9.9, al[1] + 0.55, al[2]], al, 36); }
    const k = clamp((t - SOBE03_8[0]) / (SOBE03_8[1] - SOBE03_8[0])), z = lerp(4.4, 2.05, k), anda = t > SOBE03_8[0] && t < SOBE03_8[1];
    P_('jesus', GX, z, { e: 'serenoN', look: 0.3, cabeca: 2, ...SOLTO_O, ...passoR(t, ...SOBE03_8, 6.5, 0, 4) }, yM(GX, z));
    _partida = { jesus: proj(GX, yM(GX, z) + 1.0, z)[0] };
  } else if (t < 9.63) {
    // ——— 04 · "tipo pra pensar sério no próximo passo.": no alto, de perto: as MÃOS se juntam (orar), os olhos FECHAM e a cabeça baixa (pensar sério) ———
    _cena = '04 orar'; _foco = ['jesus']; _alt = 0.40; _fora = true; _ora = true;
    fora(); cm(alM(JM_8[0], JM_8[1], 1.15), 7.00, 9.63, 10, 6, 5.2, 5.0, -0.1);
    const ko = ease(t, ...ORA04_8), kb = ease(t, ...BAIXA04_8);
    umM('jesus', JM_8, { e: t < FECHA04_8 ? 'serenoN' : 'sereno', look: 0, queixo: 0.12 * kb, ...oraK(ko) });
  } else if (t < 11.71) {
    // ——— 05 · "ele passa a noite inteira nisso,": o alto do morro de longe; o céu ESCURECE (o azul da tarde até o azul da noite: regra 23) e as ESTRELAS se acendem;
    //      Jesus de pé, as mãos postas, os olhos fechados ———
    _cena = '05 noite'; _foco = ['jesus']; _alt = 0.25; _fora = true; _ora = true;
    ceuA('tarde', 'noite158', ease(t, ...NOITE05_8)); cm(alM(JM_8[0] - 0.3, JM_8[1], 1.0), 9.63, 11.71, -14, -11, 8.6, 8.3, 0.5);
    umM('jesus', JM_8, { e: 'sereno', look: 0, queixo: 0.12, ...ORA148 });
    estrelas158(ESTR05_8, 0.14);
  } else if (t < 13.86) {
    // ——— 06 · "silêncio, intensidade,": de perto, à noite: o rosto baixo e quieto, as mãos postas (o céu de estrelas atrás) ———
    _cena = '06 silencio'; _foco = ['jesus']; _alt = 0.40; _fora = true; _ora = true;
    ceuA('noite158'); cm(alM(JM_8[0], JM_8[1], 1.15), 11.71, 13.86, 8, 5, 5.0, 4.8, 0.0);
    umM('jesus', JM_8, { e: 'sereno', look: 0, queixo: 0.12, ...oraK(1 - ease(t, ...SOLTA06_8)) });
    estrelas158(ESTR06_8 - 2, 0.0);
  } else if (t < 15.23) {
    // ——— 07 · "e quando amanhece": de longe, do outro lado: o céu CLAREIA (o azul da noite → o azul da manhã, as estrelas se apagam: nenhum sol); os olhos abrem e o
    //      rosto se ergue ———
    _cena = '07 amanhece'; _foco = ['jesus']; _alt = 0.25; _fora = true; _ora = t < ABRE07_8;
    ceuA('noite158', 'aurora158', ease(t, ...DIA07_8));
    cm(alM(JM_8[0] + 0.2, JM_8[1], 1.0), 13.86, 15.23, 16, 13, 7.9, 7.7, 0.5);
    const ke = ease(t, ...ERGUE07_8);
    umM('jesus', JM_8, { e: t < ABRE07_8 ? 'sereno' : 'serenoN', look: 0, queixo: 0.12 * (1 - ke), ergue: 0.1 * ke });
    if (t < DIA07_8[0] + 0.45) estrelas158(ESTR06_8 - 4, 0.0, Math.round(7 * (1 - clamp((t - DIA07_8[0]) / 0.45))));
  } else if (t < 17.19) {
    // ——— 08 · "ele chama os discípulos pra perto": a manhã; Jesus (à direita) abre a palma CHAMANDO e os três primeiros CHEGAM subindo de trás do alto, para perto dele ———
    _cena = '08 chama'; _foco = ['jesus', 'pedro', 'andre']; _alt = 0.25; _fora = true;
    DIA(); enq([JM_8, ...['pedro', 'andre'].flatMap(q => [[ESPERA_8[q][0], ESPERA_8[q][1] - 0.7], ESPERA_8[q]])], YAW_8.c08, 0.45, 0.88);
    const kc = ease(t, ...CHAMA08_8) * (1 - ease(t, 16.75, 17.1)), k = clamp((t - CHEGA08_8[0]) / (CHEGA08_8[1] - CHEGA08_8[0])), anda = t > CHEGA08_8[0] && t < CHEGA08_8[1];
    umM('jesus', JM_8, { look: lerp(0, -0.55, ease(t, ...VIRA08_8)), cabeca: -3, ...umB(FALA_PE150, kc, -1) });
    VEM3_8.forEach((q, i) => umM(q, [ESPERA_8[q][0], ESPERA_8[q][1] - 0.7 * (1 - k)], { look: 0.4, cabeca: 2, ...passoR(t, ...CHEGA08_8, 6.5, 0.3 * i * 6.5) }));
    if (t >= CHAMA08_8[1] && t < 16.75) _tu150 = { k: 'jesus', alvo: 'pedro', sd: -1, desde: CHAMA08_8[1] };
    _vira150 = { k: 'jesus', a: VIRA08_8[0], b: VIRA08_8[1] + 0.3, dir: -1 };   // (o rosto VIRA para os discípulos dentro do plano: regra 131)
    _grupo = { nome: 'os discípulos', ks: ['pedro', 'andre'], n: 2, cabecas: true };   // (Tiago chega também, inteiro fora do quadro à esquerda)
  } else if (t < 20.30) {
    // ——— 09 · "e fica todo mundo tipo 'pera… agora vai?'": os três de perto, PERPLEXOS: se entreolham e depois olham para Jesus (à direita) ———
    _cena = '09 pera'; _foco = [...VEM3_8]; _alt = 0.25; _fora = true;
    DIA(); enq(VEM3_8.map(q => ESPERA_8[q]), YAW_8.c09, 0.2, 0.9);
    const k1 = ease(t, ...OLHA09_8[0]), k2 = ease(t, ...OLHA09_8[1]);
    const P = { pedro: { look: lerp(lerp(0.4, -0.5, k1), 0.5, k2), cabeca: lerp(lerp(2, -2, k1), 3, k2) }, andre: { look: lerp(lerp(0.4, 0.5, k1), 0.5, k2) }, tiago: { look: lerp(lerp(0.4, 0.55, k1), 0.5, k2), cabeca: 3 } };
    VEM3_8.forEach(q => umM(q, ESPERA_8[q], { look: 0.4, cabeca: 2, e: t < 17.35 ? 'serenoN' : 'perplexo', ...P[q] }));
    _grupo = { nome: 'todo mundo', ks: [...VEM3_8], n: 3, cabecas: true };
  } else if (t < T10B_8) {
    // ——— 10 · "do nada ele começa a": Jesus de perto: o OLHAR corre a fila (à esquerda); as mãos ainda soltas (a palma abre no 10b, em "escolher") ———
    _cena = '10 nada'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    DIA(); cm(alM(JM_8[0], JM_8[1], 1.1), 20.30, 23.01, 12, 9, 5.6, 5.4, 0.05);   // (o mesmo movimento de antes, só que o plano termina em T10B_8)
    const ko = ease(t, ...OLHA10_8);
    umM('jesus', JM_8, { look: lerp(-0.25, -0.6, ko), cabeca: lerp(-1, -3, ko), e: t < 21.4 ? 'serenoN' : fN(21.40, 22.85) });
  } else if (t < T11_8) {
    // ——— 10b · "escolher doze,": [v161 r2 · regras 134/179] JESUS e os DOZE no MESMO quadro: a câmera atrás e à direita de Jesus, no alto; Jesus grande à direita, olhando
    //      para eles, abre a palma PARA ELES em "escolher"; os três que chegaram primeiro (perplexos, olhando para ele) e os nove da fila morro abaixo, cada cabeça separada
    //      e contável em "doze" (DZ ligada no plano inteiro); a palma desce antes do corte para o close do 11 ———
    _cena = '10b escolher'; _foco = ['jesus']; _alt = 0.25; _fora = true;
    DIA(); camAt(...CAM10B_8);
    const kp = ease(t, ...PALMA10_8) * (1 - ease(t, ...FECHA10_8));
    umM('jesus', JM_8, { look: -0.6, cabeca: -3, ergue: 0.25 * kp, e: fN(21.40, 22.85), ...escolhe10_8(kp) });   // [r4] o rosto SOBE junto com a palma (o grupo está acima, à esquerda); a palma vai por FORA (escolhe10_8)   // [r3] a palma ERGUIDA na diagonal para o grupo (longe de todos: MV) e o rosto sobe junto
    _maoVerbo158 = { k: 'jesus', sd: -1, ...(kp > 0.85 ? { grupo: [...DOZE] } : {}) };   // [r4] com a palma aberta, o antebraço aponta para o meio dos doze (MV, regra 173)
    if (kp > 0.85) _apontaLonge = { k: 'jesus', sd: -1, dir: -1 };   // [r4] a AL de 139 (regra 173): o cotovelo abaixo do ombro, ombro → mão ≤ 30° da horizontal, a mão ≥ 5% da borda, a palma aberta
    VEM3_8.forEach(q => umM(q, ESPERA10B_8[q], { look: 0.5, cabeca: 3, e: 'perplexo' }));
    for (const [k, P] of Object.entries(NOVE10_8)) umM(k, P, { look: 0.45, cabeca: 2, e: 'serenoN' });
    _doze158 = { ks: [...DOZE] };
    _grupo = { nome: 'os doze', ks: [...DOZE], n: 12, cabecas: true };
  } else if (t < 24.42) {
    // ——— 11 · "e manda algo tipo:": Jesus mais de perto, FALANDO, sério e sereno ———
    _cena = '11 manda'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    DIA(); cm(alM(JM_8[0], JM_8[1], 1.25), T11_8, 24.42, -6, -8, 4.0, 3.9, 0.0);   // [v161 r3] de novo centrado: no lugar de ESPERA novo Pedro já fica INTEIRO fora (c3/ferr/visall.mjs)
    umM('jesus', JM_8, { look: -0.6, cabeca: -3, e: fN(23.15, 24.30) });
  } else if (t < 27.26) {
    // ——— 12 · "'vem comigo… vocês vão ser apóstolos',": Jesus FALA com a palma para eles ("vocês": regra 58) e os três dão UM PASSO para ele ———
    _cena = '12 vem'; _foco = ['jesus', 'pedro', 'andre']; _alt = 0.25; _fora = true;
    DIA(); enq([JM_8, ...['pedro', 'andre'].flatMap(q => [ESPERA10B_8[q], FILA_8[q]])], YAW_8.c12, CAM_R4_8.c12dy, CAM_R4_8.c12);   // [r4] margem 0,88 → 0,94; de ESPERA10B
    const kp = ease(t, ...VEM12_8) * (1 - ease(t, 26.75, 27.2));   // [v161 r2] cada um do lugar de ESPERA ao lugar na FILA no seu tempo (PASSO12_8: 0,55–0,72 m/s)
    umM('jesus', JM_8, { look: -0.6, cabeca: -3, e: t < 24.48 ? 'serenoN' : fN(24.48, 27.10), ...umB(FALA_PE150, kp, -1) });
    VEM3_8.forEach(q => { const [a, b] = PASSO12_8[q], kk = clamp((t - a) / (b - a)); umM(q, [lerp(ESPERA10B_8[q][0], FILA_8[q][0], kk), lerp(ESPERA10B_8[q][1], FILA_8[q][1], kk)], { look: 0.5, cabeca: 3, e: 'perplexo', ...passoR(t, a, b, 6.5) }); });
    if (t >= VEM12_8[1] && t < 26.75) _tu150 = { k: 'jesus', alvo: 'pedro', sd: -1, desde: VEM12_8[1] };
    _grupo = { nome: 'vocês', ks: ['pedro', 'andre'], n: 2, cabecas: true };
  } else if (t < 29.84) {
    // ——— 13 · "como quem tá oficializando uma missão mesmo.": os três de perto ACEITAM: o rosto se abre, se ergue e a cabeça ASSENTE ———
    _cena = '13 missao'; _foco = [...VEM3_8]; _alt = 0.25; _fora = true;
    DIA(); enq(VEM3_8.map(q => FILA_8[q]), CAM_R4_8.c13[0], 0.2, CAM_R4_8.c13[1]);   // [r4] (10°, 0,9) → (8°, 0,96): Jesus (a 1 m de Pedro) INTEIRO fora
    const ka = acenos(...ACENO13_8, 2, 7), ke = ease(t, ...PEITO13_8);
    VEM3_8.forEach(q => umM(q, FILA_8[q], { look: 0.5, cabeca: 3, e: t < 27.75 ? 'perplexo' : 'alegre', aceno: ka, ergue: 0.1 * ke }));
    _grupo = { nome: 'os três', ks: [...VEM3_8], n: 3, cabecas: true };
  } else if (t < 32.32) {
    // ——— 14 · "aí ele olha pra simão e já solta:": Jesus e SIMÃO; Jesus VIRA a cabeça e as pupilas para ele (regra 131) ———
    _cena = '14 olha'; _foco = ['jesus', 'pedro']; _alt = 0.30; _fora = true;
    const PS = FILA_8.pedro;
    DIA(); enq([JM_8, PS], CAM_R4_8.c14[0], 0.1, CAM_R4_8.c14[1]);   // [r4] (−9°, 0,64) → (6°, 0,75)
    const ko = ease(t, ...OLHA14_8);
    umM('jesus', JM_8, { look: lerp(0.1, -0.6, ko), cabeca: lerp(1, -3, ko), e: t < 31.7 ? 'serenoN' : fN(31.70, 32.20) });
    umM('pedro', PS, { look: 0.5, cabeca: 3, e: 'alegre', ergue: 0.1 });
    _olha150 = { k: 'jesus', a: OLHA14_8[0], b: OLHA14_8[1] + 0.3, dir: -1 };
    _grupo = { nome: 'os dois', ks: ['jesus', 'pedro'], n: 2, cabecas: true };
  } else if (t < 34.11) {
    // ——— 15 · "'seu nome agora é pedro',": mais de perto; Jesus FALA com a palma para cima estendida para Simão ("você": regra 58) e Simão ouve, surpreso ———
    _cena = '15 pedro'; _foco = ['jesus', 'pedro']; _alt = 0.30; _fora = true;
    const PS = FILA_8.pedro;
    DIA(); enq([JM_8, PS], CAM_R4_8.c15[0], 0.05, CAM_R4_8.c15[1], 1.05);   // [r4] (3°, 0,8) → (−6°, 0,94)
    const kp = ease(t, ...PALMA15_8) * (1 - ease(t, 33.65, 34.05));
    umM('jesus', JM_8, { look: -0.6, cabeca: -3, e: fN(32.42, 33.95), ...umB(FALA_PE150, kp, -1) });
    umM('pedro', PS, { look: 0.5, cabeca: 3, e: t < 32.6 ? 'alegre' : 'perplexo', ergue: 0.1 * (1 - ease(t, 32.5, 33.0)) });
    if (t >= PALMA15_8[1] && t < 33.65) _tu150 = { k: 'jesus', alvo: 'pedro', sd: -1, desde: PALMA15_8[1] };
    _grupo = { nome: 'os dois', ks: ['jesus', 'pedro'], n: 2, cabecas: true };
  } else if (t < 35.36) {
    // ——— 16 · "e o clima muda,": Pedro de perto: o rosto passa do espanto a um sorriso aberto e se ERGUE ———
    _cena = '16 clima'; _foco = ['pedro']; _alt = 0.40; _fora = true;
    const PS = FILA_8.pedro;
    DIA(); cm(alM(PS[0], PS[1], 1.2), 34.11, 35.36, -10, -12, ...CAM_R4_8.d16, 0.0);   // [r4] 4,4/4,3 m → 2,75/2,7 m
    const ke = ease(t, ...ERGUE16_8);
    umM('pedro', PS, { look: 0.5, cabeca: 3, e: t < MUDA16_8 ? 'perplexo' : 'alegre', ergue: 0.12 * ke });
  } else if (t < 39.13) {
    // ——— 17 · "porque parece que aquilo marca um papel diferente ali.": Pedro dá um passo À FRENTE da fila, ao lado de Jesus, e ASSENTE de rosto erguido; os outros olham para ele ———
    _cena = '17 papel'; _foco = ['jesus', 'pedro', 'andre']; _alt = 0.25; _fora = true;
    DIA(); enq([JM_8, FILA_8.pedro, PEDRO17_8, FILA_8.andre], CAM_R4_8.c17[0], 0.45, CAM_R4_8.c17[1]);   // [r4] (−2°, 0,88) → (−20°, 0,94)
    const kk = clamp((t - PASSO17_8[0]) / (PASSO17_8[1] - PASSO17_8[0])), anda = t > PASSO17_8[0] && t < PASSO17_8[1];
    umM('jesus', JM_8, { look: -0.5, cabeca: -2 });
    umM('pedro', [FILA_8.pedro[0], lerp(FILA_8.pedro[1], PEDRO17_8[1], kk)], { look: 0.45, cabeca: 2, e: 'alegre', ergue: 0.12, aceno: acenoC(PEITO17_8[0], 8, 0.5), ...passoR(t, ...PASSO17_8, 6.5) });
    filaM(['andre', 'tiago'], { andre: { look: lerp(0.4, 0.55, kk) }, tiago: { look: lerp(0.4, 0.6, kk) } }, { look: 0.45 });
    _grupo = { nome: 'os da fila', ks: ['pedro', 'andre'], n: 2, cabecas: true };
  } else if (t < 41.62) {
    // ——— 18 · "ele vai chamando um por um:": Jesus abre a palma para a fila e o olhar corre de um a outro ———
    _cena = '18 chamando'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    DIA(); cm(alM(JM_8[0], JM_8[1], 1.1), 39.13, 41.62, 16, 13, ...CAM_R4_8.d18, 0.05);   // [r4] 5,6/5,4 m → 2,75/2,65 m (Pedro, à frente da fila, INTEIRO fora)
    const kp = ease(t, ...CHAMA18_8), ko = ease(t, ...OLHA18_8);
    umM('jesus', JM_8, { look: lerp(-0.4, -0.65, ko), cabeca: lerp(-2, -4, ko), e: t < 39.75 ? 'serenoN' : fN(39.75, 41.40), ...umB(FALA_PE150, kp, -1) });
  } else if (t < 43.95) {
    // ——— 19 · "andré, tiago, joão,": os três na fila; cada um dá UM PASSO À FRENTE no próprio nome, sorri e olha para Jesus (à direita, fora do quadro) ———
    _cena = '19 andre'; _foco = ['andre', 'tiago', 'joaoAp']; _alt = 0.25; _fora = true;
    DIA(); enq([FILA_8.andre, [FILA_8.andre[0], FILA_8.andre[1] + PASSO_Z_8], FILA_8.tiago, [FILA_8.tiago[0], FILA_8.tiago[1] + PASSO_Z_8], FILA_8.joaoAp, [FILA_8.joaoAp[0], FILA_8.joaoAp[1] + PASSO_Z_8]], CAM_R4_8.c19[0], 0.25, CAM_R4_8.c19[1]);   // [r4] (0°, 0,88) → (12°, 0,94)
    for (const k of ['andre', 'tiago', 'joaoAp']) chamado(k);
    filaM(['filipe']);
    _nome158 = { ks: ['andre', 'tiago', 'joaoAp'] };
    _grupo = { nome: 'os chamados', ks: ['andre', 'tiago', 'joaoAp'], n: 3, cabecas: true };
  } else if (t < 46.68) {
    // ——— 20 · "filipe, bartolomeu, mateus," ———
    _cena = '20 filipe'; _foco = ['filipe', 'bart', 'mateus']; _alt = 0.25; _fora = true;
    DIA(); enq([FILA_8.filipe, [FILA_8.filipe[0], FILA_8.filipe[1] + PASSO_Z_8], FILA_8.bart, [FILA_8.bart[0], FILA_8.bart[1] + PASSO_Z_8], FILA_8.mateus, [FILA_8.mateus[0], FILA_8.mateus[1] + PASSO_Z_8]], 8, 0.25, 0.88);
    for (const k of ['filipe', 'bart', 'mateus']) chamado(k);
    ja(['joaoAp']); filaM(['tome']);
    _nome158 = { ks: ['filipe', 'bart', 'mateus'] };
    _grupo = { nome: 'os chamados', ks: ['filipe', 'bart', 'mateus'], n: 3, cabecas: true };
  } else if (t < 48.90) {
    // ——— 21 · "tomé, tiago filho de alfeu," ———
    _cena = '21 tome'; _foco = ['tome', 'tiagoA']; _alt = 0.35; _fora = true;
    DIA(); enq([FILA_8.tome, [FILA_8.tome[0], FILA_8.tome[1] + PASSO_Z_8], FILA_8.tiagoA, [FILA_8.tiagoA[0], FILA_8.tiagoA[1] + PASSO_Z_8]], -7, 0.15, 0.88);
    for (const k of ['tome', 'tiagoA']) chamado(k);
    ja(['mateus']); filaM(['simaoZ']);
    _nome158 = { ks: ['tome', 'tiagoA'] };
    _grupo = { nome: 'os chamados', ks: ['tome', 'tiagoA'], n: 2, cabecas: true };
  } else if (t < 52.06) {
    // ——— 22 · "simão zelote, judas filho de tiago…" ———
    _cena = '22 simao'; _foco = ['simaoZ', 'judasT']; _alt = 0.35; _fora = true;
    DIA(); enq([FILA_8.simaoZ, [FILA_8.simaoZ[0], FILA_8.simaoZ[1] + PASSO_Z_8], FILA_8.judasT, [FILA_8.judasT[0], FILA_8.judasT[1] + PASSO_Z_8]], 7, 0.15, 0.88);
    for (const k of ['simaoZ', 'judasT']) chamado(k);
    ja(['tiagoA']); filaM(['judasI']);
    _nome158 = { ks: ['simaoZ', 'judasT'] };
    _grupo = { nome: 'os chamados', ks: ['simaoZ', 'judasT'], n: 2, cabecas: true };
  } else if (t < 53.76) {
    // ——— 23 · "e judas iscariotes,": JUDAS é chamado COMO OS OUTROS: o passo à frente, o sorriso, o olhar para Jesus ———
    _cena = '23 judas'; _foco = ['judasI']; _alt = 0.35; _fora = true;
    DIA(); cm(alM(FILA_8.judasI[0], 0.6, 1.05), 52.06, 53.76, -5, -3, 5.6, 5.5, 0.1);
    chamado('judasI');
    ja(['judasT']);
    _nome158 = { ks: ['judasI'] };
  } else if (t < 56.52) {
    // ——— 24 · "que mais pra frente vai ser o traidor.": Judas de perto: o sorriso sai (olhos abertos, sobrancelha neutra) e o rosto BAIXA e DESVIA de Jesus — só isso:
    //      nada de sorriso torto, sombra, roupa escura ou pele mais escura (JD) ———
    _cena = '24 traidor'; _foco = ['judasI']; _alt = 0.40; _fora = true;
    const PJ = [FILA_8.judasI[0], FILA_8.judasI[1] + PASSO_Z_8];
    DIA(); cm(alM(PJ[0], PJ[1], 1.2), 53.76, 56.52, 8, 10, 4.4, 4.3, 0.0);
    const kb = ease(t, ...BAIXA24_8);
    umM('judasI', PJ, { e: t < SERIO24_8 ? 'alegre' : t < BAIXA24_8[0] + 0.25 ? 'serenoN' : 'sad', look: lerp(0.45, -0.45, kb), cabeca: lerp(2, -3, kb), queixo: 0.14 * kb });
    _traidor158 = { k: 'judasI', a: BAIXA24_8[0], b: BAIXA24_8[1] };
  } else if (t < 57.85) {
    // ——— 25 · "na hora é só isso:": Jesus de perto, sereno, ASSENTE ———
    _cena = '25 hora'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    DIA(); cm(alM(JM_8[0], JM_8[1], 1.2), 56.52, 57.85, -12, -10, ...CAM_R4_8.d25, 0.0);   // [r4] 4,4/4,3 m → 2,75/2,7 m
    umM('jesus', JM_8, { look: -0.4, cabeca: -2, aceno: acenoC(ACENO25_8[0], 8, ACENO25_8[1] - ACENO25_8[0]) });
  } else if (t < 60.13) {
    // ——— 26 · "doze nomes no meio de muitos,": [v161 r1] OS DOZE juntos, cada cabeça separada e contável (regras 134/179), em cinco fileiras na crista do morro, e a
    //      GALERA do começo atrás deles, menor, com o horizonte e o céu da manhã no alto (a câmera ao longo da crista: nada de parede de capim) ———
    _cena = '26 muitos'; _foco = ['filipe', 'mateus', 'tome']; _alt = 0.25; _fora = true;
    DIA(); { const [p, l] = cam26_8(); camAt(p, l, CAM26_8[2]); }
    for (const [k, d, s] of DOZE26_8) umM(k, pos26_8(d, s), { e: 'alegre', look: 0, cabeca: 0 });
    GAL26_8.forEach(([k, d, s], i) => umM(k, pos26_8(d, s), { e: i % 2 ? 'alegre' : 'serenoN', look: 0 }));
    _doze158 = { ks: [...DOZE] };
    _grupo = { nome: 'muitos', ks: GAL26_8.map(g => g[0]), n: GAL26_8.length, cabecas: true };
  } else if (t < 63.29) {
    // ——— 27 · "escolhidos depois de uma noite inteira de oração.": Jesus com dois dos escolhidos (Pedro à esquerda dele, como no 14–17); as MÃOS de Jesus se juntam como na noite ———
    _cena = '27 escolhidos'; _foco = ['joaoAp', 'pedro', 'jesus']; _alt = 0.30; _fora = true;
    DIA(); enq([JO27_8, PE27_8, JM_8], 4, 0.15, 0.88);
    umM('jesus', JM_8, { look: -0.2, cabeca: -1, e: 'serenoN', ...oraK(ease(t, ...ORA27_8) * (1 - ease(t, 62.8, 63.25))) });
    umM('pedro', PE27_8, { e: 'alegre', look: 0.45, cabeca: 2 }); umM('joaoAp', JO27_8, { e: 'alegre', look: 0.45, cabeca: 2 });
    _grupo = { nome: 'os escolhidos', ks: ['joaoAp', 'pedro'], n: 2, cabecas: true };
  } else if (t < 66.98) {
    // ——— 28 · "e fica aquela sensação de que um amanhecer": de longe e de outro lado; as mãos de Jesus descem e a luz da MANHÃ cresce (o céu clareia, sem sol) ———
    _cena = '28 amanhecer'; _foco = ['joaoAp', 'pedro', 'jesus']; _alt = 0.25; _fora = true;
    ceuA('aurora158', 'manha158', ease(t, ...DIA28_8)); enq([JO27_8, PE27_8, JM_8], -20, 1.5, 0.72);
    umM('jesus', JM_8, { look: -0.2, cabeca: -1, e: 'serenoN' });
    umM('pedro', PE27_8, { e: 'alegre', look: 0.45, cabeca: 2 }); umM('joaoAp', JO27_8, { e: 'alegre', look: 0.45, cabeca: 2 });
    _grupo = { nome: 'os escolhidos', ks: ['joaoAp', 'pedro'], n: 2, cabecas: true };
  } else if (t < 69.83) {
    // ——— 29 · "pode reorganizar a vida de todo mundo": Jesus e Pedro PARTEM juntos para a direita, no mesmo passo (câmera fixa: 1/3 da largura, regra 38); João (que
    //      estava com eles no 27–28) voltou para junto dos outros (lugar158: o lugar dele no 26, longe do quadro) ———
    _cena = '29 vida'; _foco = ['pedro', 'jesus']; _alt = 0.25; _fora = true;
    ceuA('manha158'); enq([PE27_8, JM_8, [PE27_8[0] + 1.5, PE27_8[1]], [JM_8[0] + 1.5, JM_8[1]]], 4, 0.4, 0.88);
    const k = clamp((t - ANDA29_8[0]) / (ANDA29_8[1] - ANDA29_8[0])), dx = lerp(0, 1.5, k), anda = t > ANDA29_8[0] && t < ANDA29_8[1];
    const P = { pedro: PE27_8, jesus: JM_8 };
    Object.keys(P).forEach((q, i) => umM(q, [P[q][0] + dx, P[q][1]], { e: q === 'jesus' ? 'serenoN' : 'alegre', look: 0.4, cabeca: 2, ...passoR(t, ...ANDA29_8, 6.5, 0.3 * i * 6.5) }));
    _partida = { jesus: proj(JM_8[0] + dx, 1.0, JM_8[1])[0] };
    _grupo = { nome: 'todo mundo', ks: ['pedro', 'jesus'], n: 2, cabecas: true };
  } else {
    // ——— 30 · "num instante.": Jesus e Pedro de perto; Jesus OLHA para Pedro, que sorri ———
    _cena = '30 instante'; _foco = ['pedro', 'jesus']; _alt = 0.35; _fora = true;
    const PJ2 = [JM_8[0] + 1.5, JM_8[1]], PP = [PE27_8[0] + 1.5, PE27_8[1]];
    ceuA('manha158'); enq([PJ2, PP], -5, 0.1, 0.8, 1.05);
    const ko = ease(t, ...OLHA30_8);
    const fimAberto = t > 71.6 ? { blink: false } : {};   // [v161 r1] nenhuma piscada no fim: o último quadro (congelado pelo render.sh até 72,07 s) fica de olhos ABERTOS
    umM('jesus', PJ2, { look: lerp(0.1, -0.55, ko), cabeca: lerp(1, -3, ko), ...fimAberto });
    umM('pedro', PP, { look: 0.5, cabeca: 3, e: 'alegre', ...fimAberto });
    _olha150 = { k: 'jesus', a: OLHA30_8[0], b: OLHA30_8[1] + 0.3, dir: -1 };
    _grupo = { nome: 'os dois', ks: ['jesus', 'pedro'], n: 2, cabecas: true };
  }
  // [v161] nada ALÉM da cúpula do céu (raio 600 m em volta da câmera): as caixas de chão de lugares a 800–1000 m (de outras histórias) passavam por cima do céu e viravam
  //   RETÂNGULOS chapados da cor da névoa no horizonte (o 03 "sobe" mostrava dois). Só some a peça INTEIRA fora da cúpula (centro − raio da esfera envolvente > 590 m),
  //   decidido pela câmera final deste quadro (a matriz de cada peça atualizada aqui: nada do quadro anterior, regra 198); nada dentro da cúpula muda
  { const C = cam.position, Sf = new THREE.Sphere();
    for (const o of scene.children) { if (o === ceu || !o.isMesh || !o.visible || !o.geometry) continue; if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
      o.updateMatrixWorld(); Sf.copy(o.geometry.boundingSphere).applyMatrix4(o.matrixWorld); if (C.distanceTo(Sf.center) - Sf.radius > 590) { o.visible = false; o.userData.longe158 = true; } } }
