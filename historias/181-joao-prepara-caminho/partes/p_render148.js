  // ——— [148] ajudantes do quadro (só câmera, adereços e poses já aprovadas: nenhum recurso novo de desenho, regra 191) ———
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');          // fala séria: olhos do serenoN, boca falaN (129/133/137/139)
  const fT = (a, b) => fala(t, a, b, 'falaTriste', 'sad');         // a fala triste/constrangida (132/137/139): nada de raiva
  const fP = (a, b) => fala(t, a, b, 'falaPerplexo', 'perplexo');  // a pergunta (133 rev 1): as sobrancelhas erguidas, a boca falaN
  const fA2 = (a, b) => fala(t, a, b, 'falaAlegre', 'alegre');     // a fala alegre (regra 30: sorriso aberto, nunca o "o")
  const pulsoAc = (tt, ts, a = 5, d = 0.4) => ts.reduce((s, t0) => s + (tt > t0 && tt < t0 + d ? a * Math.sin(Math.PI * (tt - t0) / d) : 0), 0);   // aceno suave (sobe e volta)
  const oraK = k => ({ ...gesto(ORA_B, k), ...(k > 0.15 ? { ora: true } : {}) });   // as mãos POSTAS (ORA_B de 108, pelo caminho aprovado do gesto)
  const umB = (P, k, sd) => { const A = vai(P, k), n = sd < 0 ? ['armL', 'bendL'] : ['armR', 'bendR']; return { [n[0]]: A[n[0]], [n[1]]: A[n[1]], ...(k > 0.85 && P.concha ? { concha: P.concha } : {}) }; };
  // o "NÃO" é a CABEÇA que balança (a negação de 139: 15 rad/s, a amplitude sobe e desce), com as mãos QUIETAS embaixo (NG de 139)
  const negaC = (t, a, b, amp = 13) => t >= a && t < b ? Math.sin((t - a) * 15) * amp * Math.sin(Math.PI * clamp((t - a) / (b - a))) : 0;
  const estr = () => { amb('tarde'); semNevoa(); };                // a ESTRADA no fim da tarde (a de 139)
  const ruaP = () => { amb('campoL'); parab(); };                   // a RUA da lembrança, no dourado, dentro da MOLDURA (regra 59)
  const vinhaP = () => { amb('campoL'); semNevoa(); parab(); };     // a VINHA da parábola, no dourado, dentro da MOLDURA (regra 59)
  // os de BRAÇOS CRUZADOS (regra 90: desconfiança, o rosto sem sorriso): o p.cruza do toon2 (038/048); as mãos DESENHADAS (372, 566) e (226, 574) vão para _maos
  //   (as checagens de mão no rosto de outro medem o desenho: regra 188)
  const cruz = (k, x, z, p = {}) => { P_(k, x, z, { e: 'serenoN', ...p, cruza: true }); _pose[k].cruza = true; _maos[k] = [poseCartao(k, 372, 566), poseCartao(k, 226, 574)]; _cruzados.push(k); };
  const prim = (L0, p = {}, base = {}) => { for (const k of PRIM) cruz(k, ...L0[k], { ergue: 0.08, ...base, ...(p[k] || {}) }); };
  const PRIM_E = { sac: SAC, sabio: ANC };
  const alE = (A, B, y = 1.0) => [(A[0] + B[0]) / 2, y, (A[1] + B[1]) / 2];
  // [rev 2] a coluna do Reino: peças alongadas 'p' (as do feixe de 105/110) empilhadas do chão até fora do quadro, atrás do trio; glowSemChao apara a de baixo no chão
  const colunaReino = (f = 1) => { const ms = []; for (const dx of COL17.faixas) for (let i = 0; i < COL17.n; i++) { const m = glowT('p', POCA17.c[0] + dx, COL17.y0 + i * COL17.passo, COL17.z, COL17.larg, COL17.o * f, COL17.alto);
      if (m) { m.userData.luzDe = 'povo2'; m.userData.reino = true; m.userData.feixe = 'largo'; ms.push(m); } }
    glowSemChao(); return ms; };
  const linA = (T, A, B) => { const k = clamp((t - T[0]) / (T[1] - T[0])); return [lerp(A[0], B[0], k), lerp(A[1], B[1], k), t > T[0] && t < T[1]]; };

  if (t < 2.40) {
    // ——— 01 · "jesus tá ali, de boa, encarando de frente": a ESTRADA no fim da tarde; JESUS (à esquerda), sereno, VIRA o rosto para o SACERDOTE e o ANCIÃO (à direita),
    //      de braços cruzados ("encarando" 1,30) ———
    _cena = '01 estrada'; _foco = ['jesus', 'sac', 'sabio']; _alt = 0.25; _fora = true;
    estr();
    { const al = alE(JE, ANC); camMove(t, 0, 2.40, pos(al, 3, 9.0, -0.05), pos(al, 1, 8.7, -0.05), al, al, 36); }
    const kv = ease(t, ...ENCARA_T);
    P_('jesus', ...JE, { e: 'serenoN', look: lerp(-0.2, 0.5, kv), cabeca: 3 * kv, ...SOLTO_O });
    prim(PRIM_E, { sac: { look: -0.45 }, sabio: { look: -0.45 } });
    _grupo = { nome: 'os três', ks: ['jesus', 'sac', 'sabio'], n: 3, cabecas: true };
  } else if (t < 6.45) {
    // ——— 02 · "os principais sacerdotes e os anciãos, que tão se achando super certos.": os DOIS de perto, de braços cruzados, o queixo ERGUIDO em "super certos" ———
    _cena = '02 certos'; _foco = ['sac', 'sabio']; _alt = 0.30; _fora = true;
    estr();
    { const al = alE(SAC, ANC, 1.05); camMove(t, 2.40, 6.45, pos(al, 10, 5.6, -0.05), pos(al, 8, 5.4, -0.05), al, al, 36); }
    const ke = ease(t, 5.2, 5.7);
    prim(PRIM_E, {}, { look: -0.45, ergue: 0.08 + 0.1 * ke });
    _grupo = { nome: 'sacerdotes e anciãos', ks: ['sac', 'sabio'], n: 2, cabecas: true };
  } else if (t < 8.45) {
    // ——— 03 · "aí ele chega e manda uma historinha:": os três pela esquerda; JESUS dá um passo para eles ("chega") e abre a palma DIREITA para cima, para eles ———
    _cena = '03 historinha'; _foco = ['jesus', 'sac', 'sabio']; _alt = 0.25; _fora = true;
    estr();
    { const al = alE(JE, ANC); camMove(t, 6.45, 8.45, pos(al, -12, 9.0, -0.05), pos(al, -10, 8.8, -0.05), al, al, 36); }
    const [x, z, anda] = linA(CHEGA03, JE, JE3), kp = ease(t, ...FALA03);
    P_('jesus', x, z, { e: t < 7.15 ? 'serenoN' : fN(7.15, 8.23), look: 0.5, cabeca: 3, ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}), ...umB(FALA_PD148, kp, 1) });
    prim(PRIM_E, {}, { look: -0.45 });
    _grupo = { nome: 'os três', ks: ['jesus', 'sac', 'sabio'], n: 3, cabecas: true };
  } else if (t < 9.95) {
    // ——— 04 · "'um homem tem dois filhos,": a PARÁBOLA na moldura dourada: a clareira ao lado da VINHA; o PAI à direita, os dois filhos à esquerda dele ———
    _cena = '04 familia'; _foco = ['f2', 'f1', 'pai']; _alt = 0.25; _fora = true;
    vinhaP();
    { const al = alE(F2P, PAIP); camMove(t, 8.45, 9.95, pos(al, -4, 9.2, 0.05), pos(al, -2, 9.0, 0.05), al, al, 36); }
    P_('pai', ...PAIP, { e: 'serenoN', look: -0.3, ...SOLTO_O });
    P_('f1', ...F1P, { e: 'serenoN', look: 0.4, ...SOLTO_O });
    P_('f2', ...F2P, { e: 'serenoN', look: 0.4, ...SOLTO_O });
    _grupo = { nome: 'pai e filhos', ks: ['f2', 'pai', 'f1'], n: 3, cabecas: true };
  } else if (t < 11.95) {
    // ——— 05 · "chega no primeiro e fala: 'filho,": o PAI vai até o 1º filho (câmera fixa) e começa a falar com ele ———
    _cena = '05 chega'; _foco = ['pai', 'f1']; _alt = 0.25; _fora = true;
    vinhaP();
    { const al = alE(PAIP, F1P); camAt(pos(al, 6, 7.4, 0.05), al, 36); }
    const [x, z, anda] = linA(CHEGA05, PAIP, PAI5);
    P_('pai', x, z, { e: t < 11.62 ? 'serenoN' : fN(11.62, 11.9), look: -0.45, cabeca: -2, ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}) });
    P_('f1', ...F1P, { e: 'serenoN', look: 0.45, ...SOLTO_O });
    _grupo = { nome: 'pai e filho', ks: ['pai', 'f1'], n: 2, cabecas: true };
  } else if (t < 13.75) {
    // ——— 06 · "vai hoje trabalhar na vinha'": o PAI de perto, de 3/4 pela esquerda, a VINHA atrás dele à direita; a palma DIREITA aponta LONGE, para a vinha (regra 173) ———
    _cena = '06 vai'; _foco = ['pai']; _alt = 0.40; _fora = true;
    vinhaP();
    { const al = [PAI5[0] + 0.25, 1.1, PAI5[1]]; camMove(t, 11.95, 13.75, pos(al, -32, 4.3, 0.0), pos(al, -30, 4.15, 0.0), al, al, 36); }
    const kp = ease(t, ...APONTA06);
    P_('pai', ...PAI5, { e: fN(11.95, 13.44), look: lerp(-0.45, 0.5, kp), cabeca: lerp(-2, 3, kp), ...SOLTO_O, ...umB(LONGE_D148, kp, 1) });
    if (kp > 0.85) _apontaLonge = { k: 'pai', sd: 1, dir: 1 };
  } else if (t < 15.25) {
    // ——— 07 · "e o filho: 'não quero';": o 1º FILHO de perto; o "não" é a CABEÇA que balança (negaC de 139) com a boca falaN e as MÃOS BAIXAS (nunca a palma erguida) ———
    _cena = '07 naoquero'; _foco = ['f1']; _alt = 0.40; _fora = true;
    vinhaP();
    { const al = [F1P[0], 1.15, F1P[1]]; camMove(t, 13.75, 15.25, pos(al, 10, 3.8, -0.1), pos(al, 8, 3.65, -0.1), al, al, 36); }
    _nao139 = { k: 'f1', a: NAO_T148[0], b: NAO_T148[1] };
    P_('f1', ...F1P, { e: t < 14.42 ? 'serenoN' : fN(14.42, 14.91), look: 0.4, nega: negaC(t, ...NAO_T148), ...SOLTO_O });
  } else if (t < 17.95) {
    // ——— 08 · "só que depois ele para, pensa, se arrepende": o 1º filho ia EMBORA andando para a esquerda (câmera fixa); PARA ("para" 16,26), baixa o rosto ("pensa"),
    //      o rosto MUDA para o arrependimento (as sobrancelhas tristes, os olhos abertos: regra 72) e ele olha para TRÁS, para a direita (a vinha) ———
    _cena = '08 arrepende'; _foco = ['f1']; _alt = 0.35; _fora = true;
    vinhaP();
    { const al = [(F1_08[0][0] + F1_08[1][0]) / 2, 1.1, F1_08[0][1]]; camAt(pos(al, 4, 4.9, 0.0), al, 36); }
    const [x, z, anda] = linA(ANDA08, ...F1_08), kq = ease(t, ...PENSA08), ko = ease(t, ...OLHA08);
    P_('f1', x, z, { e: t < ARREP08 ? 'serenoN' : 'sad', look: lerp(-0.45, 0.5, ko), cabeca: lerp(-2, 3, ko), queixo: 0.3 * kq * (1 - 0.5 * ko), ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}) });
    _arrep148 = { k: 'f1', a: ANDA08[0], b: OLHA08[1] };
  } else if (t < 19.25) {
    // ——— 09 · "e vai mesmo.": câmera FIXA; o 1º filho VIRA para a direita e ANDA até a boca do corredor da VINHA (≥ 1/3 da largura: regras 10/38) ———
    _cena = '09 vaimesmo'; _foco = ['f1']; _alt = 0.25; _fora = true;
    vinhaP();
    { const al = [VX + 0.15, 1.0, 4.1]; camAt(pos(al, -8, 8.4, 0.1), al, 36); }
    const [x, z, anda] = linA(ANDA09, ...F1_09), kv = ease(t, ...VIRA09);
    P_('f1', x, z, { e: 'sad', look: lerp(-0.4, 0.45, kv), cabeca: lerp(-2, 2, kv), ...SOLTO_O, ...(anda ? passo(t, 7) : {}) });
    _partida = { f1: proj(x, 1.0, z)[0] };
    _vai148 = { k: 'f1', ka: clamp((t - ANDA09[0]) / (ANDA09[1] - ANDA09[0])), x0: F1_09[0] };
  } else if (t < 21.85) {
    // ——— 10 · "do nada o pai vira pro segundo e fala a mesma coisa,": o PAI VIRA o rosto para o 2º filho (à esquerda) e aponta a vinha com a palma (a do 06) ———
    _cena = '10 segundo'; _foco = ['f2', 'pai']; _alt = 0.25; _fora = true;
    vinhaP();
    { const al = alE(F2P, PAI5); camAt(pos(al, -12, 8.6, 0.05), al, 36); }   // (câmera FIXA: o pai anda até o 2º filho)
    const kv = ease(t, ...VIRA10), kp = ease(t, ...APONTA10) * (1 - ease(t, 21.3, 21.75)), [x, z, anda] = linA(ANDA10, PAI5, PAI10);
    P_('pai', x, z, { e: t < 20.61 ? 'serenoN' : fN(20.61, 21.79), look: lerp(0.4, -0.5, kv), cabeca: lerp(2, -3, kv), ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}), ...umB(LONGE_D148, kp, 1) });
    P_('f2', ...F2P, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O });
    if (kp > 0.85) _apontaLonge = { k: 'pai', sd: 1, dir: 1 };
    _grupo = { nome: 'pai e filho', ks: ['f2', 'pai'], n: 2, cabecas: true };
  } else if (t < 24.50) {
    // ——— 11 · "e ele: 'sim, senhor, eu vou', todo certinho…": pela direita e mais perto, o 2º FILHO sorrindo (falaAlegre) e ASSENTINDO com a cabeça para o PAI ("senhor");
    //      as mãos soltas ———
    _cena = '11 sim'; _foco = ['f2', 'pai']; _alt = 0.30; _fora = true;
    vinhaP();
    { const al = alE(F2P, PAI10, 1.05); camMove(t, 21.85, 24.50, pos(al, 24, 5.4, 0.0), pos(al, 22, 5.2, 0.0), al, al, 36); }
    P_('f2', ...F2P, { e: t < 22.2 ? 'serenoN' : fA2(22.2, 23.25), look: 0.45, cabeca: 2, aceno: pulsoAc(t, SIM11, 9, 0.35), ...SOLTO_O });
    P_('pai', ...PAI10, { e: 'serenoN', look: -0.45, cabeca: -2, ...SOLTO_O });
    _grupo = { nome: 'pai e filho', ks: ['f2', 'pai'], n: 2, cabecas: true };
  } else if (t < 25.55) {
    // ——— 12 · "mas não vai.": câmera FIXA de 3/4 pela esquerda, a VINHA VAZIA ao fundo à direita; o 2º filho ANDA para o lado CONTRÁRIO (esquerda), sem olhar a vinha ———
    _cena = '12 naovai'; _foco = ['f2']; _alt = 0.25; _fora = true;
    vinhaP();
    { const al = [F2P[0] - 0.6, 1.0, F2P[1]]; camAt(pos(al, -20, 7.6, 0.15), al, 36); }
    const [x, z, anda] = linA(ANDA12, ...F2_12);
    P_('f2', x, z, { e: 'alegre', look: -0.45, cabeca: -2, ...SOLTO_O, ...(anda ? passo(t, 9) : {}) });   // (o mesmo sorriso do "sim": vai embora tranquilo)
    _partida = { f2: -proj(x, 1.0, z)[0] };
    _naoVai148 = { k: 'f2', ka: clamp((t - ANDA12[0]) / (ANDA12[1] - ANDA12[0])), x0: F2_12[0] };
  } else if (t < 27.60) {
    // ——— 13 · "jesus olha na cara deles e pergunta:": de volta à ESTRADA (sem moldura); Jesus OLHA para os dois (a cabeça e as pupilas viram: regra 131) ———
    _cena = '13 olha'; _foco = ['jesus', 'sac', 'sabio']; _alt = 0.25; _fora = true;
    estr();
    { const al = alE(JE3, ANC); camMove(t, 25.55, 27.60, pos(al, 8, 8.6, -0.05), pos(al, 6, 8.4, -0.05), al, al, 36); }
    const ko = ease(t, ...OLHA13);
    P_('jesus', ...JE3, { e: 'serenoN', look: lerp(-0.1, 0.5, ko), cabeca: 3 * ko, ...SOLTO_O });
    prim(PRIM_E, {}, { look: -0.45 });
    _grupo = { nome: 'os três', ks: ['jesus', 'sac', 'sabio'], n: 3, cabecas: true };
  } else if (t < 28.75) {
    // ——— 14 · "'qual dos dois fez a vontade do pai?'": JESUS de perto, a pergunta (sobrancelhas erguidas, nada de sorriso), a palma DIREITA para cima, para eles ———
    _cena = '14 qual'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    estr();
    { const al = [JE3[0], 1.15, JE3[1]]; camMove(t, 27.60, 28.75, pos(al, -10, 3.8, -0.15), pos(al, -9, 3.7, -0.15), al, al, 36); }
    const kp = ease(t, ...FALA14);
    P_('jesus', ...JE3, { e: t < 27.74 ? 'serenoN' : fP(27.74, 29.34), look: 0.5, cabeca: 3, ...SOLTO_O, ...umB(FALA_PD148, kp, 1) });
  } else if (t < 29.60) {
    // ——— 14b · [rev 1 · CITA] "…a vontade do PAI?": na MOLDURA, o PAI na clareira ao lado da vinha, de 3/4 (a voz de Jesus continua por cima) ———
    _cena = '14b pai'; _foco = ['pai']; _alt = 0.40; _fora = true;
    vinhaP();
    { const al = [PAI5[0] + 0.25, 1.1, PAI5[1]]; camMove(t, 28.75, 29.60, pos(al, 22, 4.8, 0.35), pos(al, 21, 4.7, 0.35), al, al, 36); }   // [rev 2] pela DIREITA e um pouco do alto (o 06 é pela esquerda)
    P_('pai', ...PAI5, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O });
  } else if (t < 32.00) {
    // ——— 15 · "e eles respondem, meio sem saída: 'o primeiro'.": os DOIS de perto, de braços cruzados, constrangidos (sobrancelhas tristes, sem raiva); em "meio sem saída"
    //      desviam o rosto e baixam o queixo; os dois falam ("o primeiro") ———
    _cena = '15 respondem'; _foco = ['sac', 'sabio']; _alt = 0.30; _fora = true;
    estr();
    { const al = alE(SAC, ANC, 1.05); camMove(t, 29.60, 32.00, pos(al, -8, 5.6, -0.05), pos(al, -6.5, 5.45, -0.05), al, al, 36); }
    const ks = ease(t, ...SEM15);
    const fr = t < 31.0 ? fT(29.76, 30.82) : 'sad';
    prim(PRIM_E, {}, { e: fr, look: lerp(-0.45, 0.3, ks), cabeca: 3 * ks, queixo: 0.2 * ks, ergue: 0.08 * (1 - ks) });
    _grupo = { nome: 'eles', ks: ['sac', 'sabio'], n: 2, cabecas: true };
  } else if (t < 32.95) {
    // ——— 15b · [rev 1 · CITA] "'o PRIMEIRO'.": na MOLDURA, o 1º filho DENTRO do corredor da vinha (onde ele foi no 09), sereno (a voz deles por cima) ———
    _cena = '15b primeiro'; _foco = ['f1']; _alt = 0.30; _fora = true;
    vinhaP();
    { const al = [F1_27[0] + 0.25, 1.05, F1_27[1]]; camMove(t, 32.00, 32.95, pos(al, -9, 4.7, 0.3), pos(al, -8, 4.6, 0.3), al, al, 36); }
    P_('f1', ...F1_27, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O });
  } else if (t < 35.20) {
    // ——— 16 · "aí jesus: 'então pronto:'": JESUS de perto, sereno e firme (os olhos abertos, nada de sorriso), fala ———
    _cena = '16 pronto'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    estr();
    { const al = [JE3[0], 1.15, JE3[1]]; camMove(t, 32.95, 35.20, pos(al, 8, 3.8, -0.15), pos(al, 6, 3.6, -0.15), al, al, 36); }
    P_('jesus', ...JE3, { e: t < 34.30 ? 'serenoN' : fN(34.30, 35.02), look: 0.45, cabeca: 2, ...SOLTO_O });
  } else if (t < 37.20) {
    // ——— 17 · "publicanos e prostitutas tão entrando": câmera FIXA, um pouco do alto (o chão à vista); gente COMUM e humilde (o velho, a mulher de véu, o homem de túnica
    //      simples) vem da frente e ANDA para dentro da LUZ: uma COLUNA larga que desce de fora do quadro ATRÁS deles até a POÇA no chão (o Reino só como luz: nada de disco,
    //      nada no corpo de ninguém) ———
    _cena = '17 entram'; _foco = [...HUMILDES]; _alt = 0.25; _fora = true;
    estr();
    { const al = [MX + 2.95, 0.9, -1.7]; camAt(pos(al, 8, 9.8, 1.4), al, 36); }
    const ka = clamp((t - ANDA17[0]) / (ANDA17[1] - ANDA17[0])), anda = t > ANDA17[0] && t < ANDA17[1];
    HUMILDES.forEach((k, i) => { const x = HUM[k][0] + HUM_IN[0] * (1 - ka), z = HUM17_Z + HUM_IN[1] * (1 - ka); P_(k, x, z, { e: 'serenoN', look: 0.45, ...SOLTO_O, ...(anda ? passo(t + 0.13 * i, 6.5) : {}) }); });
    POCA_H.position.set(POCA17.c[0], 0.045, POCA17.c[1]); POCA_H.scale.set(POCA17.sx, POCA17.sy, 1); POCA_H.visible = true; POCA_H.material.opacity = 0.95;
    colunaReino(0.45 + 0.55 * ka);   // (a luz já está lá quando eles começam a andar e se ACENDE inteira quando eles chegam)
    _luzReino = { ks: HUMILDES, antes: t <= ANDA17[0], dentro: t >= ANDA17[1] + 0.05 };
    if (_luzReino.dentro) _luzMente = { ks: HUMILDES };   // (L1 de 128 · regra 91: a luz medida ATRÁS de cada cartão, ≥ 40)
    _grupo = { nome: 'publicanos e prostitutas', ks: HUMILDES, n: 3, cabecas: true };
  } else if (t < 39.50) {
    // ——— 18 · "na frente de vocês no reino de deus,": os DOIS de braços cruzados de perto, olhando para a direita (para onde os humildes entraram), o queixo erguido;
    //      os humildes e a luz ficam fora do quadro, à direita (os cinco juntos só cabem de lado, com os dois sacerdotes encavalados: testado na rev 2) ———
    _cena = '18 reino'; _foco = ['sac', 'sabio']; _alt = 0.30; _fora = true;
    estr();
    { const c = window._c18 || CAM18, al = alE(SAC, ANC, 1.05); camMove(t, 37.20, 39.50, pos(al, c[0], c[1], c[2]), pos(al, c[0], c[1] - 0.2, c[2]), al, al, 32); }
    prim(PRIM_E, {}, { look: 0.45, cabeca: 3, ergue: 0.12 });
    _grupo = { nome: 'vocês', ks: ['sac', 'sabio'], n: 2, cabecas: true };
  } else if (t < 41.50) {
    // ——— 19 · "porque joão veio no caminho da justiça": a lembrança na MOLDURA (o campo aberto, no dourado); JOÃO VEM andando pelo caminho, da esquerda para a direita (câmera fixa) ———
    _cena = '19 joao'; _foco = ['joao']; _alt = 0.30; _fora = true;
    vinhaP();
    { const al = [(JO[0][0] + JO[1][0]) / 2, 1.0, 4.6]; camAt(pos(al, 0, 8.6, 0.05), al, 36); }
    const [x, z, anda] = linA(JOAO19, ...JO);
    P_('joao', x, z, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}) });
  } else if (t < 42.85) {
    // ——— 20 · "e vocês não acreditaram;": na lembrança, os DOIS de braços cruzados VIRAM o rosto e a cabeça balança (o "não": as mãos ficam cruzadas, baixas) ———
    _cena = '20 naocreem'; _foco = ['sac', 'sabio']; _alt = 0.30; _fora = true;
    vinhaP();
    { const al = alE(PR20.sac, PR20.sabio, 1.05); camMove(t, 41.50, 42.85, pos(al, 8, 5.6, 0.0), pos(al, 6, 5.45, 0.0), al, al, 36); }
    const kv = ease(t, 41.6, 42.0);
    prim(PR20, {}, { look: lerp(0.45, -0.45, kv), cabeca: lerp(2, -3, kv), nega: negaC(t, ...NAO20, 11) });
    _nao139 = { k: 'sac', a: NAO20[0], b: NAO20[1] };
    _grupo = { nome: 'vocês', ks: ['sac', 'sabio'], n: 2, cabecas: true };
  } else if (t < 44.30) {
    // ——— 21 · "eles acreditaram.": na lembrança, os HUMILDES olham para a direita (por onde João foi) e juntam as MÃOS POSTAS (acreditaram), serenos ———
    _cena = '21 creem'; _foco = HUMILDES; _alt = 0.25; _fora = true;
    vinhaP();
    { const al = [HU21.povo2[0], 1.0, 4.62]; camMove(t, 42.85, 44.30, pos(al, -6, 8.4, 0.0), pos(al, -4, 8.2, 0.0), al, al, 36); }
    const ko = ease(t, ...ORA21);
    for (const k of HUMILDES) P_(k, ...HU21[k], { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...gesto(ORA148, ko), ...(ko > 0.15 ? { ora: true } : {}) });
    _grupo = { nome: 'eles', ks: HUMILDES, n: 3, cabecas: true };
  } else if (t < 45.45) {
    // ——— 22 · "e ele ainda fecha:": de volta à ESTRADA; JESUS de perto, sério e sereno ———
    _cena = '22 fecha'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    estr();
    { const al = [JE3[0], 1.15, JE3[1]]; camMove(t, 44.30, 45.45, pos(al, 10, 3.9, -0.15), pos(al, 9, 3.75, -0.15), al, al, 36); }
    P_('jesus', ...JE3, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O });
  } else if (t < 47.20) {
    // ——— 23 · "'e vocês, mesmo vendo isso,": os três; JESUS estende a palma DIREITA para cima para eles ("vocês": regra 58) ———
    _cena = '23 voces'; _foco = ['jesus', 'sac', 'sabio']; _alt = 0.25; _fora = true;
    estr();
    { const al = alE(JE3, ANC); camMove(t, 45.45, 47.20, pos(al, -6, 8.6, -0.05), pos(al, -4, 8.4, -0.05), al, al, 36); }
    const kp = ease(t, ...VOCE23);
    P_('jesus', ...JE3, { e: t < 45.47 ? 'serenoN' : fN(45.47, 47.07), look: 0.5, cabeca: 3, ...SOLTO_O, ...umB(FALA_PD148, kp, 1) });
    prim(PRIM_E, {}, { look: -0.45 });
    _grupo = { nome: 'vocês', ks: ['jesus', 'sac', 'sabio'], n: 3, cabecas: true };
  } else if (t < 49.45) {
    // ——— 24 · "nem assim se arrependem pra crer'.": os DOIS de perto, de braços cruzados; VIRAM o rosto para longe e erguem o queixo (não se arrependem) ———
    _cena = '24 nemassim'; _foco = ['sac', 'sabio']; _alt = 0.30; _fora = true;
    estr();
    { const al = alE(SAC, ANC, 1.05); camMove(t, 47.20, 49.45, pos(al, 6, 5.5, -0.05), pos(al, 4, 5.3, -0.05), al, al, 36); }
    const kv = ease(t, ...VIRA24);
    prim(PRIM_E, {}, { look: lerp(-0.45, 0.45, kv), cabeca: lerp(0, 3, kv), ergue: 0.08 + 0.08 * kv });
    _grupo = { nome: 'vocês', ks: ['sac', 'sabio'], n: 2, cabecas: true };
  } else if (t < 51.45) {
    // ——— 25 · "fica aquele silêncio que pesa,": a ESTRADA aberta, os três parados; Jesus sereno olhando para eles, os dois de braços cruzados com o rosto virado ———
    _cena = '25 silencio'; _foco = ['jesus', 'sac', 'sabio']; _alt = 0.25; _fora = true;
    estr();
    { const al = alE(JE3, ANC); camMove(t, 49.45, 51.45, pos(al, 0, 9.0, 0.1), pos(al, 0, 9.3, 0.1), al, al, 36); }
    P_('jesus', ...JE3, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O });
    prim(PRIM_E, {}, { look: 0.45, cabeca: 3, ergue: 0.16 });
    _grupo = { nome: 'os três', ks: ['jesus', 'sac', 'sabio'], n: 3, cabecas: true };
  } else if (t < 53.95) {
    // ——— 26 · "porque no fim não é o 'eu vou' que conta,": na MOLDURA, o 2º filho PARADO na clareira, a VINHA VAZIA atrás dele; assente sorrindo no "eu vou" — e fica ———
    _cena = '26 euvou'; _foco = ['f2']; _alt = 0.30; _fora = true;
    vinhaP();
    { const al = [F2P[0] + 0.3, 1.05, F2P[1]]; camMove(t, 51.45, 53.95, pos(al, -26, 5.6, 0.1), pos(al, -24, 5.4, 0.1), al, al, 36); }
    P_('f2', ...F2P, { e: t < 52.6 ? 'serenoN' : 'alegre', look: -0.3, aceno: pulsoAc(t, [EUVOU26[0]], 9, 0.35), ...SOLTO_O });
  } else {
    // ——— 27 · "é ir de verdade.": na MOLDURA, o 1º filho DENTRO do corredor da vinha, a mão vai ao CACHO (à altura do peito), sereno ———
    _cena = '27 verdade'; _foco = ['f1']; _alt = 0.30; _fora = true;
    vinhaP();
    { const al = [F1_27[0] + 0.25, 1.05, F1_27[1]]; camAt(pos(al, -9, 4.5, 0.3), al, 36); }   // (câmera FIXA: o alvo da mão no cacho não anda)
    poe('f1', ...F1_27); const C = cachoPerto(F1_27[0] + 0.57, F1_27[1]).clone().add(V3(0, 0.02, 0)), kh = ease(t, ...COLHE27);
    const AR = reta(COLHE_A, { ...SOLTO_O, ...ikBaixo(1, ...uvVis('f1', C)) }, kh);
    P_('f1', ...F1_27, { e: 'serenoN', look: lerp(0.1, 0.45, kh), ...SOLTO_O, armR: AR.armR, bendR: AR.bendR });
  }
