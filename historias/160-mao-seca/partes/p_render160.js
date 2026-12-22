  // ——— [160] ajudantes do quadro (só câmera, adereços e poses já aprovadas; o recurso novo é o da mão: maoSeca/conchaK do toon2.js desta história) ———
  const fN6 = (a, b) => fala(t, a, b, 'falaN', 'serenoN');          // fala séria: olhos do serenoN, boca falaN (129/133/137/139/148/150)
  const sala6 = () => { amb('salao160'); };   // [r3 retomada] (o salão de 139 12% mais claro: ver AMB.salao160)                            // a SINAGOGA por dentro: a luz quente e baixa do salão de 139 (teto fechado: nada de céu)
  const patio6 = () => { amb('dia'); };                             // o PÁTIO lá fora, de dia, encostado na parede alta (o céu fica fora do quadro)                           // o PÁTIO lá fora, encostado na parede alta (o céu fica fora do quadro): a mesma luz (o corte sem salto de brilho, regra 15)
  const cAt6 = (al, a, b, y0, y1, d0, d1, dy, fov = 36) => camMove(t, a, b, pos(al, y0, d0, dy), pos(al, y1, d1, dy), al, al, fov);
  const umB6 = (P, k, sd) => { const A = vai(P, k), n = sd < 0 ? ['armL', 'bendL'] : ['armR', 'bendR']; return { [n[0]]: A[n[0]], [n[1]]: A[n[1]], ...(k > 0.85 && P.concha ? { concha: P.concha } : {}) }; };
  const anda6 = (A, B, T, tt) => { const k = clamp((tt - T[0]) / (T[1] - T[0])); return [lerp(A[0], B[0], k), lerp(A[1], B[1], k)]; };
  const passoEm6 = (T, F = QPASSO_F) => t > T[0] && t < T[1] ? { walk: (t - T[0]) * F, bob: -Math.abs(Math.sin((t - T[0]) * F)) * 0.012 } : {};
  // [4ª retomada] no 07 cada um olha para o HOMEM: o lado decidido NA TELA (a câmera fixa do plano), nunca pelo mundo (regra 187)
  const olha07 = k => { const a = LUGAR6('seco', t), b = LUGAR6(k, t); return proj(a[0], 1.5, a[1])[0] >= proj(b[0], 1.5, b[1])[0] ? 0.45 : -0.45; };
  // [r3 · regra 38] os fariseus no 21: cada um parte do seu lugar (S21: já um pouco à frente do lugar de antes, no caminho da porta) e anda até a PORTA da parede da esquerda
  //   (PORTA21_P, no vão) e dali reto para FORA (−x); antes do 21 eles ficam no lugar de sempre (LUG160)
  const posF6 = (k, tt) => { if (tt < 52.1) return LUG160[k]; const Wk = W21[k]; let d = SAI21_X.v * SAI21_V2[k] * clamp(tt - SAI21_T[k], 0, 9);   // [4ª retomada] pela POLILINHA W21
    for (let i = 0; i < Wk.length - 1; i++) { const A = Wk[i], B = Wk[i + 1], L = Math.hypot(B[0] - A[0], B[1] - A[1]); if (d <= L || i === Wk.length - 2) { const q = Math.min(1, d / L); return [A[0] + (B[0] - A[0]) * q, A[1] + (B[1] - A[1]) * q]; } d -= L; } };   // [r3 retomada] em linha reta, atravessando o vão da porta (sai pela porta, para fora do quadro à esquerda)
  const LUGAR6 = (k, tt) => k === 'jesus' ? anda6(QJE0, J160, QANDA01, tt) : k === 'seco' ? (tt < QANDA07[0] ? anda6(QS0, S07, QANDA06, tt) : anda6(S07, M160, QANDA07, tt)) : (k === 'far1' || k === 'far2') ? posF6(k, tt) : LUG160[k];
  const SALA_KS6 = ['jesus', 'seco', 'far1', 'far2', 'povo1', 'povo2'];
  // [r3 · regras 2/38] a VIRADA de 164 (aprovada) para a ESQUERDA: 0,38 s girando (os traços e as pupilas para a esquerda) até T0; nos 4 quadros de cada lado de T0 a cabeça
  //   estreita e a troca frente → perfil acontece no meio, com a cabeça estreita; depois, a cabeça de PERFIL virada para a porta
  const vira21 = (tt, T0, sd = -1) => { const perf = tt >= T0, gira = ease(tt, T0 - 0.38, T0); return { look: perf ? 0 : lerp(0, 0.9 * sd, gira), gira: perf ? 0 : gira, giraLado: sd, estreita: perf ? 1 - ease(tt, T0, T0 + 0.13) : ease(tt, T0 - 0.13, T0), ...(perf ? { perfil: sd } : {}) }; };   // [4ª retomada] (sd: o lado; a de 164 é sd −1)
  const passoF21 = k => t > SAI21_T[k] ? { walk: (t - SAI21_T[k]) * 6 * SAI21_X.v * SAI21_V2[k], bob: -Math.abs(Math.sin((t - SAI21_T[k]) * 6 * SAI21_X.v * SAI21_V2[k])) * 0.014 } : {};
  // a sala6 inteira: cada um no seu lugar (quem o plano mostra inteiro é desenhado; quem ficaria fatiado na borda ou meio escondido sai do plano inteiro: visiveisPlano)
  const todos6 = (p = {}, ks = SALA_KS6) => grupo(Object.fromEntries(ks.map(k => [k, LUGAR6(k, t)])), { luz: L, posFn: (k, tt) => LUGAR6(k, tt), base: { e: 'serenoN', look: 0, ...SOLTO_O }, p });
  // o homem ANTES da cura: a mão seca junto do peito (fechada e encolhida), o rosto triste (sem dor: nada de choro)
  const SECO6 = (p = {}) => ({ e: 'sad', ...SOLTO_O, maoSeca: 1, ...p });   // (a mão seca CAÍDA ao lado do corpo, fechada e encolhida; ela sobe ao peito só no close do 02)
  const peito6 = desde => { _maoPeito = { k: 'seco', desde }; };   // a checagem da mão no peito LIGADA para o homem enquanto a mão seca está no peito (M1/P: a mão esquerda)
  // a LUZ que desce até a mão (a luz de Deus: só luz, peças ALONGADAS do pool 'p', ATRÁS do cartão — regra 13 —, vindas de FORA do quadro por cima — regras 28/50 — e que
  //   TOCAM a mão: a ponta de baixo da coluna fica na mão; nada de disco, sol ou auréola). kd 0 → 1: a coluna desce de fora do quadro até a mão; o = força
  const LUZ_L6 = 0.26, LUZ_H6 = 1.3, LUZ_N6 = 5, LUZ_ALTO6 = 4.5, LUZ_PASSO6 = 0.5;   // [r2] as peças a meia altura uma da outra (antes 0,8: o brilho caía a ~40% entre duas peças)
  const maoE6 = k => poseCartao(k, ...bracoPos(_pose[k].arms, -1).mao);
  const LUZ_O6 = 0.34;   // a força de cada peça da coluna (sobre a parede clara a 0,42 ela saturava e a borda dos blocos dava degrau: G2)
  const luzMao6 = (k, kd, o) => { if (o <= 0.01 || !_pose[k] || !cards[k].m.visible) return []; const H = maoE6(k), P = H.clone().addScaledVector(H.clone().sub(cam.position).normalize(), 0.15),   /* [r2] atrás da mão NO RAIO da câmera: na tela o eixo da coluna passa NA mão (o atras() horizontal deslocava ~38 px para o centro) */ U = V3(0, 1, 0).applyQuaternion(cam.quaternion), dz = (1 - kd) * LUZ_ALTO6, ms = [];
    for (let i = 0; i < LUZ_N6; i++) { const Q = P.clone().addScaledVector(U, LUZ_H6 * LM_ALFA_V + i * LUZ_H6 * LUZ_PASSO6 + dz), m = glowT('p', Q.x, Q.y, Q.z, LUZ_L6, LUZ_O6 * o, LUZ_H6); if (m) { m.userData.feixe = 'mao'; m.userData.maoLuz = k; ms.push(m); } }
    _luz160 = { k, ms, H, U, kd, ponta: P.clone().addScaledVector(U, dz) }; return ms; };
  // as GOTAS de luz que descem pela coluna e CHEGAM à mão antes de ela abrir (regras 46/50: douradas, com contorno; nenhuma passa no rosto) — ATRÁS da coluna (a coluna soma luz por cima
  //   delas: nenhuma borda dura na luz, G2) e atrás do cartão (a gota some DENTRO da mão ao chegar)
  const GOTA_LADO6 = [-0.17, -0.29, -0.21, -0.32, -0.19];   // [r2] o lado de cada gota: TODAS do lado de FORA (longe do rosto, que fica à direita da mão), em zigue-zague de distâncias (nada de fila reta: regra 35)
  const gotasMao6 = (k, a, b) => { if (t < a || t > b || !_pose[k] || !cards[k].m.visible) return; const H = ((M) => M.clone().addScaledVector(M.clone().sub(cam.position).normalize(), 0.22))(maoE6(k)), U = V3(0, 1, 0).applyQuaternion(cam.quaternion);   // [r2] ATRÁS da coluna (0,15) e do cartão: a coluna soma luz por cima delas (nenhuma borda dura, G2) e a gota some atrás da mão
    const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = (b - a) * 0.55;
    for (let i = 0; i < 5; i++) { const t0 = a + i * (b - a) * 0.45 / 4, q = (t - t0) / d; if (q < 0 || q > 1) continue; const h = 1.6 * (1 - q), s = 0.75 * clamp(Math.min(q / 0.15, (1 - q) / 0.3));
      { const Q = H.clone().addScaledVector(U, h).addScaledVector(Rt, Math.sign(GOTA_LADO6[i]) * (0.06 + (Math.abs(GOTA_LADO6[i]) - 0.06) * clamp(h / 0.6))), m = glowT('q', Q.x, Q.y, Q.z, 0.14 * s / 0.75, 0.34 * s / 0.75);   /* [4ª retomada · G2] 0,11/0,45 → 0,14/0,34: a borda ainda saltava 12,2–14,4 (≥ 12); maior e mais suave, o declive do brilho cai ~40% */   /* [r3 retomada] força 0,85 → 0,45: com a sala 12% mais clara a faísca estourava e dava borda dura (G2: 12,1–29,1) */ if (m) { m.userData.faisca = true; _parts.push(['luz', m]); } } } };   // [r3] FAÍSCAS de luz sem contorno, da cor quente da coluna (as bolinhas laranja com contorno liam como moedas: regra 107); entram em _parts (nunca no rosto)   // [r2] (a gota chega RENTE à mão, a 0,06 m do eixo: fora do miolo da coluna, onde o brilho somado sobre a gota estoura o amarelo e dá borda dura, G2)   // [r2] cada gota CRESCE ao surgir no alto, desce, se junta à coluna e ENCOLHE até sumir NA mão (a última termina em b, quando a mão começa a abrir)

  if (t < 4.16) {
    // ——— 01 · "jesus tá só entrando de novo na sinagoga, vida seguindo,": a SINAGOGA por dentro (a sala6 de pedra, o banco do fundo, a porta clara à esquerda); JESUS ENTRA
    //      pela porta da esquerda ANDANDO e pára (a câmera FIXA); os fariseus, o povo e o homem do canto já estão lá; depois ele olha a sala6 ("vida seguindo") ———
    _cena = '01 entrada'; _foco = ['jesus']; _alt = 0.25; _fora = false;   // (a câmera FIXA: Jesus anda da porta do fundo até a frente)
    sala6(); { const al = [SG - 3.5, 1.1, 0.42]; camAt(pos(al, 88, 7.6, 0.9), al, 36); }   // (a câmera no prolongamento do caminho dele, junto da parede da direita: ele vem DE FRENTE da porta, o vão sempre dos dois lados da cabeça — regra 109)
    const ko = ease(t, ...QOLHA01);
    todos6({ jesus: { ...passoEm6(QANDA01), look: lerp(0, 0.45, ko), cabeca: 3 * ko }, far1: { look: 0.45 }, far2: { look: 0.45 }, seco: SECO6({ look: -0.3, queixo: 0.3 }), povo1: { look: -0.45 }, povo2: { look: -0.45 } });
  } else if (t < 5.35) {
    // ——— 02a · "e tem um homem lá com uma": o HOMEM no canto do fundo à direita (a parede), de perto; ele ERGUE a mão SECA (fechada e encolhida) até o peito e OLHA
    //      para ela; o corte vai para o INSERT da mão logo antes de "mão" (5,50) ———
    _cena = '02 canto'; _foco = ['seco']; _alt = 0.40; _fora = false;
    sala6(); cAt6([QS0[0], 1.12, QS0[1]], 4.16, 5.35, -22, -20, 3.6, 3.52, 0.15);
    const kl = t < QLEVA02_M ? 0.5 * ease(t, QLEVA02[0], QLEVA02_M) : 0.5 + 0.5 * ease(t, QLEVA02_M, QLEVA02[1]);   // [4ª retomada] (ver QLEVA02_M)
    peito6(QLEVA02[1]);   // (a checagem da mão no peito ligada depois que a mão chega)
    todos6({ seco: SECO6({ ...gesto(QSECA_E, kl), look: lerp(-0.15, -0.45, kl), queixo: lerp(0.15, 0.3, kl) }) }, ['seco', 'povo1', 'povo2']);
  } else if (t < 6.45) {
    // ——— 02b · "mão ressequida,": [r3 · regras 8/27/29/127/177] o INSERT 2D DESENHADO das DUAS mãos dele (p_ins160): a SECA (a da esquerda da tela) erguida junto do peito,
    //      encolhida, os dedos curvos dobrados sobre a palma, fina e de cor apagada; a SÃ embaixo, à direita, aberta. Cada mão ≥ 15% da altura (IN), a seca ≤ 85% da sã (IS).
    //      Nenhum cartão no quadro (regra 76); o _foco é ELE, medido no desenho (as mãos e os antebraços dele, do alto das mãos até a borda de baixo) ———
    _cena = '02b ressequida (insert)'; _foco = []; _alt = 0; _insert = true; _fora = false;   // [r3 retomada] insert 2D SEM cartão (como os aprovados 147 14b/20b e 119 17/20): quem é medido é a MÃO dele, no desenho (IN/IS/CI em p_audit160: ≥ 15% da altura, ≥ 5% das bordas)
    sala6(); cAt6([QS0[0], 1.12, QS0[1]], 4.16, 5.35, -22, -20, 3.6, 3.52, 0.15);
    insRessequida160(t); insertPoe();
  } else if (t < 8.16) {
    // ——— 02c · "quieto no canto.": o HOMEM no canto, um pouco mais aberto (a parede e o canto à vista); a mão seca ainda junto do peito; em "quieto" ele BAIXA a cabeça e fica
    //      parado ———
    _cena = '02c quieto'; _foco = ['seco']; _alt = 0.40; _fora = false;
    sala6(); cAt6([QS0[0], 1.12, QS0[1]], 6.45, 8.16, -12, -10, 4.15, 4.05, 0.15);
    const kb = ease(t, ...QBAIXA02);
    peito6(6.45);
    todos6({ seco: SECO6({ ...gesto(QSECA_E, 1), look: lerp(-0.45, -0.2, kb), queixo: 0.3 + 0.1 * kb }) }, ['seco', 'povo1', 'povo2']);
  } else if (t < 11.82) {
    // ——— 03 · "o clima tá estranho porque tem gente observando cada passo,": os dois FARISEUS no fundo, perto da porta, de pé, sérios; os olhos deles VIRAM para Jesus
    //      ("observando") e SEGUEM o passo dele ———
    _cena = '03 observam'; _foco = ['far1', 'far2']; _alt = 0.30; _fora = false;
    sala6(); { const al = [(LUG160.far1[0] + LUG160.far2[0]) / 2, 1.1, (LUG160.far1[1] + LUG160.far2[1]) / 2]; cAt6(al, 8.16, 11.82, 2, -2, 6.4, 6.2, 0.4); }
    const ko = ease(t, ...QOLHAM03), ks = ease(t, ...QSEGUE03);
    todos6({ far1: { look: lerp(-0.1, 0.45, ko) + 0.12 * ks, cabeca: 3 * ko }, far2: { look: lerp(0.0, 0.4, ko) + 0.12 * ks, cabeca: 3 * ko } }, ['far1', 'far2']);
    _grupo = { nome: 'gente', ks: ['far1', 'far2'], n: 2, cabecas: true };
  } else if (t < 16.23) {
    // ——— 04 · "tipo esperando ele fazer algo no sábado pra ter do que acusar. ai ele chama": JESUS de perto, sereno; ele PERCEBE e olha para os fariseus (à esquerda, no
    //      fundo); depois VIRA para o homem do canto (à direita) e o CHAMA com a palma para cima estendida para ele ———
    _cena = '04 percebe'; _foco = ['jesus']; _alt = 0.40; _fora = false;
    sala6(); cAt6([J160[0], 1.15, J160[1]], 11.82, 16.23, 18, 14, 3.5, 3.35, 0.1);
    const ko = ease(t, ...QOLHA04), kv = ease(t, ...QVIRA05), kp = ease(t, ...QCHAMA05);
    todos6({ jesus: { look: lerp(lerp(0.3, -0.5, ko), 0.55, kv), cabeca: lerp(lerp(2, -3, ko), 3, kv), ...umB6(FALA_PD160, kp, 1) } }, ['jesus']);
    if (t >= QCHAMA05[1]) _ver160 = { k: 'jesus', alvo: 'seco', sd: 1, desde: QCHAMA05[1], P: LUGAR6('seco', t) };
  } else if (t < 18.21) {
    // ——— 05 · "o cara no meio de todo mundo:": o HOMEM no canto, com o povo ali perto; ele ERGUE a cabeça e olha para Jesus (à esquerda, fora do quadro), surpreso ———
    _cena = '05 o cara'; _foco = ['seco']; _alt = 0.30; _fora = false;
    sala6(); { const al = [(QS0[0] + LUG160.povo2[0]) / 2, 1.05, (QS0[1] + LUG160.povo2[1]) / 2]; cAt6(al, 16.23, 18.21, -27, -25, 8.4, 8.2, 0.5); }
    const ke = ease(t, 16.35, 16.8);
    todos6({ seco: SECO6({ e: t < 16.6 ? 'sad' : 'perplexo', look: lerp(-0.15, -0.55, ke), queixo: lerp(0.3, 0, ke) }), povo1: { look: lerp(-0.45, 0.3, ke) }, povo2: { look: lerp(-0.45, 0.4, ke) } }, ['seco', 'povo1', 'povo2']);
    _grupo = { nome: 'todo mundo', ks: ['seco', 'povo1', 'povo2'], n: 2, cabecas: true };
  } else if (t < 19.62) {
    // ——— 06 · "'levanta e vem pro meio',": JESUS de perto, FALA com a palma para cima estendida para o homem (à direita) ———
    _cena = '06 vem'; _foco = ['jesus']; _alt = 0.40; _fora = false;
    sala6(); cAt6([J160[0], 1.15, J160[1]], 18.21, 19.62, -16, -13, 3.55, 3.45, 0.1);
    todos6({ jesus: { e: fN6(18.21, 19.30), look: 0.55, cabeca: 3, ...umB6(FALA_PD160, 1, 1) } }, ['jesus']);
    _ver160 = { k: 'jesus', alvo: 'seco', sd: 1, desde: 18.21, P: LUGAR6('seco', t) };
  } else if (t < CORTE07) {
    // ——— 07a · "e o homem vai,": [r3 · regras 10/38/113 · 4ª retomada] a câmera FIXA: JESUS à esquerda, parado, olhando para ele; o HOMEM vem da direita e ATRAVESSA DE LADO
    //      (≥ 1/3 da largura na tela) até o MEIO, ao lado de Jesus, e PÁRA com as pernas juntas antes do corte (o 07 aberto com Jesus, a travessia ≥ 1/3 a ≥ 25% e os fariseus
    //      não cabe num quadro vertical: v162/r5/busca07*.py — a decisão do orquestrador: dois planos de câmera fixa, cortados no fim do silêncio) ———
    _cena = '07 vai'; _foco = ['seco']; _alt = 0.25; _fora = false;
    sala6(); camAt(CAM07A.P, CAM07A.L, CAM07A.fov);
    const kv = ease(t, QANDA07[1] - 0.15, QANDA07[1]);
    todos6({ seco: SECO6({ ...passoEm6(QANDA07, QPASSO07_F), look: lerp(-0.4, -0.25, kv) }), jesus: { look: olha07('jesus'), cabeca: 3, ...umB6(FALA_PD160, 1 - ease(t, 19.7, 20.2), 1) }, far1: { look: olha07('far1'), cabeca: 2 }, far2: { look: olha07('far2'), cabeca: 2 }, povo1: { look: olha07('povo1') }, povo2: { look: olha07('povo2') } });
    _trav07 = { k: 'seco', de: S07, fim: QANDA07[1], ks: CAM07A.ks };
  } else if (t < 22.0) {
    // ——— 07b · "fica ali exposto,": [4ª retomada · regras 105/113] a câmera FIXA, mais aberta e de outro ângulo: o HOMEM parado NO MEIO (a mão seca caída), JESUS de um lado e os
    //      FARISEUS do outro, inteiros, TODOS com os olhos (e a cabeça) nele ———
    _cena = '07b fica'; _foco = ['seco']; _alt = 0.25; _fora = false;
    sala6(); camAt(CAM07B.P, CAM07B.L, CAM07B.fov);
    todos6({ seco: SECO6({ look: -0.3, queixo: 0.15 }), jesus: { look: olha07('jesus'), cabeca: 3 * Math.sign(olha07('jesus')) }, far1: { look: olha07('far1'), cabeca: 3 * Math.sign(olha07('far1')) }, far2: { look: olha07('far2'), cabeca: 3 * Math.sign(olha07('far2')) }, povo1: { look: olha07('povo1'), cabeca: 2 * Math.sign(olha07('povo1')) }, povo2: { look: olha07('povo2'), cabeca: 2 * Math.sign(olha07('povo2')) } });
    _trav07 = { k: 'seco', de: null, fim: CORTE07, ks: CAM07B.ks };
  } else if (t < 23.48) {
    // ——— 08 · "todo mundo olhando.": o POVO no fundo (o ancião e a mulher) com os olhos no homem, que está no meio (fora do quadro, à frente deles) ———
    _cena = '08 olhando'; _foco = ['povo1', 'povo2']; _alt = 0.30; _fora = false;
    sala6(); { const al = [(LUG160.povo1[0] + LUG160.povo2[0]) / 2, 1.05, (LUG160.povo1[1] + LUG160.povo2[1]) / 2]; cAt6(al, 22.0, 23.48, 2, 0, 6.6, 6.4, 0.4); }
    todos6({ povo1: { look: -0.45, cabeca: -2 }, povo2: { look: -0.5, cabeca: -3 } }, ['povo1', 'povo2']);
    _grupo = { nome: 'todo mundo', ks: ['povo1', 'povo2'], n: 2, cabecas: true };
  } else if (t < 25.48) {
    // ——— 09 · "jesus vira pra galera e manda:": JESUS de perto; a cabeça e as pupilas VIRAM do homem (à direita) para a galera (os fariseus, à esquerda no fundo) ———
    _cena = '09 vira'; _foco = ['jesus']; _alt = 0.40; _fora = false;
    sala6(); cAt6([J160[0], 1.15, J160[1]], 23.48, 25.48, -4, -2, 3.55, 3.45, 0.1);
    const kv = ease(t, ...QVIRA09);
    todos6({ jesus: { look: lerp(0.5, -0.55, kv), cabeca: lerp(3, -3, kv) } }, ['jesus']);
    _vira150 = { k: 'jesus', a: QVIRA09[0], b: QVIRA09[1] + 0.3, dir: -1 };
  } else if (t < 29.0) {
    // ——— 10 · "'pera… no sábado pode fazer o bem ou o mal?": JESUS fala para a galera com a palma para cima estendida para ELES (à esquerda) ———
    _cena = '10 pergunta'; _foco = ['jesus']; _alt = 0.40; _fora = false;
    sala6(); cAt6([J160[0], 1.15, J160[1]], 25.48, 29.0, 20, 16, 4.6, 4.4, 0.1);
    const kp = ease(t, ...QPALMA10);
    todos6({ jesus: { e: t < 25.48 ? 'serenoN' : fN6(25.48, 28.61), look: -0.55, cabeca: -3, ...umB6(FALA_PE160, kp, -1) } }, ['jesus']);
    if (t >= QPALMA10[1]) _ver160 = { k: 'jesus', alvo: 'far1', sd: -1, desde: QPALMA10[1], P: LUGAR6('far1', t) };
  } else if (t < 31.44) {
    // ——— 11 · "salvar uma vida ou matar?'": JESUS e o HOMEM (no meio); a palma de Jesus vai para ELE ("uma vida") ———
    _cena = '11 vida'; _foco = ['jesus', 'seco']; _alt = 0.30; _fora = false;
    sala6(); { const al = [(J160[0] + M160[0]) / 2, 1.05, (J160[1] + M160[1]) / 2]; cAt6(al, 29.0, 31.44, -38, -36, 7.2, 7.0, 0.5); }   // [r3 retomada] (com o meio em SG − 0,9 a câmera de −45° ficava DENTRO da parede da esquerda)
    const kp = ease(t, ...QPALMA11);
    todos6({ jesus: { e: fN6(29.0, 30.80), look: lerp(-0.4, 0.55, kp), cabeca: lerp(-3, 3, kp), ...umB6(FALA_PE160, 1 - kp, -1), ...umB6(FALA_PD160, kp, 1) }, seco: SECO6({ look: -0.5 }) }, ['jesus', 'seco']);
    if (t >= QPALMA11[1]) _ver160 = { k: 'jesus', alvo: 'seco', sd: 1, desde: QPALMA11[1], P: LUGAR6('seco', t) };
    _grupo = { nome: 'os dois', ks: ['jesus', 'seco'], n: 2, cabecas: true };
  } else if (t < 33.79) {
    // ——— 12 · "e geral fica num silêncio seco,": os dois FARISEUS calados, a boca fechada, olhando para Jesus sem reação ———
    _cena = '12 silencio'; _foco = ['far1', 'far2']; _alt = 0.30; _fora = false;
    sala6(); { const al = [(LUG160.far1[0] + LUG160.far2[0]) / 2, 1.1, (LUG160.far1[1] + LUG160.far2[1]) / 2]; cAt6(al, 31.44, 33.79, 12, 9, 6.4, 6.2, 0.4); }
    todos6({ far1: { look: 0.5, cabeca: 3, ergue: 0.1 }, far2: { look: 0.45, cabeca: 3, ergue: 0.1 } }, ['far1', 'far2']);
    _grupo = { nome: 'geral', ks: ['far1', 'far2'], n: 2, cabecas: true };
  } else if (t < 35.46) {
    // ——— 13 · "ninguém responde.": o POVO (o ancião e a mulher) também calado; os olhos BAIXAM ———
    _cena = '13 ninguem'; _foco = ['povo1', 'povo2']; _alt = 0.30; _fora = false;
    sala6(); { const al = [(LUG160.povo1[0] + LUG160.povo2[0]) / 2, 1.05, (LUG160.povo1[1] + LUG160.povo2[1]) / 2]; cAt6(al, 33.79, 35.46, -12, -9, 6.4, 6.2, 0.4); }
    const kd = ease(t, ...QDESVIA13);
    todos6({ povo1: { look: lerp(-0.45, -0.1, kd), queixo: 0.3 * kd }, povo2: { look: lerp(-0.5, -0.1, kd), queixo: 0.3 * kd } }, ['povo1', 'povo2']);
    _grupo = { nome: 'ninguém', ks: ['povo1', 'povo2'], n: 2, cabecas: true };
  } else if (t < 37.60) {
    // ——— 14 · "ele olha em volta com indignação": JESUS de perto; a cabeça e as pupilas PERCORREM a sala6 da esquerda para a direita ("olha em volta") e o rosto fica
    //      INDIGNADO (as sobrancelhas erguidas do perplexo: indignação SEM raiva) ———
    _cena = '14 olha'; _foco = ['jesus']; _alt = 0.40; _fora = false;
    sala6(); cAt6([J160[0], 1.15, J160[1]], 35.46, 37.60, -8, -6, 3.55, 3.45, 0.1);
    const ko = ease(t, ...QOLHA14);
    todos6({ jesus: { e: t < 36.74 ? 'serenoN' : 'perplexo', look: lerp(-0.55, 0.55, ko), cabeca: lerp(-3, 3, ko) } }, ['jesus']);
    _olha150 = { k: 'jesus', a: QOLHA14[0], b: QOLHA14[1] + 0.3, dir: 1 };
  } else if (t < 40.53) {
    // ——— 15 · "e, ao mesmo tempo, dá pra sentir que fica triste": JESUS mais de perto, de outro ângulo; o rosto passa da indignação para a TRISTEZA ("triste") ———
    _cena = '15 triste'; _foco = ['jesus']; _alt = 0.40; _fora = false;
    sala6(); cAt6([J160[0], 1.2, J160[1]], 37.60, 40.53, -24, -22, 4.7, 4.5, 0.05);
    todos6({ jesus: { e: t < QTRISTE15 ? 'perplexo' : 'sad', look: lerp(0.55, 0.3, ease(t, 37.7, 38.2)), cabeca: 3, queixo: 0.15 * ease(t, QTRISTE15, QTRISTE15 + 0.5) } }, ['jesus']);
  } else if (t < 41.97) {
    // ——— 16 · "com a dureza deles, sabe?": os FARISEUS duros: o queixo erguido e o rosto VIRADO para longe ———
    _cena = '16 dureza'; _foco = ['far1', 'far2']; _alt = 0.30; _fora = false;
    sala6(); { const al = [(LUG160.far1[0] + LUG160.far2[0]) / 2, 1.1, (LUG160.far1[1] + LUG160.far2[1]) / 2]; cAt6(al, 40.53, 41.97, -15, -12, 6.4, 6.2, 0.35); }
    const kd = ease(t, 40.6, 41.1);
    todos6({ far1: { look: lerp(0.5, -0.4, kd), cabeca: lerp(3, -5, kd), ergue: 0.1 + 0.2 * kd }, far2: { look: lerp(0.45, -0.4, kd), cabeca: lerp(3, -5, kd), ergue: 0.1 + 0.2 * kd } }, ['far1', 'far2']);
    _grupo = { nome: 'deles', ks: ['far1', 'far2'], n: 2, cabecas: true };
  } else if (t < 44.62) {
    // ——— 17 · "aí ele fala pro homem: 'estende a mão',": JESUS e o HOMEM; Jesus vira para ele e, em "estende", a palma para cima estendida para ele ———
    _cena = '17 estende'; _foco = ['jesus', 'seco']; _alt = 0.30; _fora = false;
    sala6(); { const al = [(J160[0] + M160[0]) / 2, 1.05, (J160[1] + M160[1]) / 2]; cAt6(al, 41.97, 44.62, 45, 42, 7.2, 7.0, 0.5); }
    const kv = ease(t, ...QVIRA17), kp = ease(t, ...QPALMA17);
    todos6({ jesus: { e: t < 43.35 ? 'sad' : fN6(43.35, 44.07), look: lerp(0.3, 0.55, kv), cabeca: 3, ...umB6(FALA_PD160, kp, 1) }, seco: SECO6({ look: -0.5 }) }, ['jesus', 'seco']);
    if (t >= QPALMA17[1]) _ver160 = { k: 'jesus', alvo: 'seco', sd: 1, desde: QPALMA17[1], P: LUGAR6('seco', t) };
    _grupo = { nome: 'os dois', ks: ['jesus', 'seco'], n: 2, cabecas: true };
  } else if (t < 46.55) {
    // ——— 18a · "o homem estende e do nada": o HOMEM de perto (a câmera chega devagar); ele ESTENDE a mão seca para Jesus (à esquerda, fora do quadro) e a LUZ desce de fora do
    //      quadro até a mão (as faíscas, sem contorno, chegam antes); o corte vai para o INSERT da mão logo antes de "a mão" (46,73) ———
    _cena = '18 estende'; _foco = ['seco']; _alt = 0.40; _fora = false;
    sala6(); { const a0 = [M160[0] - 0.25, 1.1, M160[1]], a1 = [M160[0], 1.12, M160[1]]; camMove(t, 44.62, 49.96, pos(a0, -8, 4.6, 0.05), pos(a1, -2, 4.6, 0.05), a0, a1, 36); }   // (a câmera desliza devagar)
    const ke = ease(t, ...QESTENDE18), kl = ease(t, ...QLUZ18);
    todos6({ seco: { e: 'sad', look: t < QLUZ18[0] ? -0.5 : -0.4, queixo: 0.1 * kl, ...SOLTO_O, ...reta(SOLTO_O, QEST_E, ke), maoSeca: 1 } }, ['seco']);
    if (t >= QLUZ18[0]) luzMao6('seco', kl, 1);
    gotasMao6('seco', QLUZ18[0], 46.55);
    _mao160 = { k: 'seco', estende: QESTENDE18, ate: 46.55, luz: [QLUZ18[1], 46.55], abre: QABRE18 };
  } else if (t < 49.47) {
    // ——— 18b · "a mão tá restaurada, saudável como a outra.": [r3 · regras 8/27/29/50/127/177] o INSERT 2D DESENHADO (p_ins160): a mesma mão seca, no MESMO enquadramento do
    //      02b; a LUZ (vinda de fora do quadro, por cima) já TOCA a palma e as faíscas chegam; NA palavra a mão se ABRE (os dedos se esticam, ela cresce até o tamanho da outra
    //      e a cor volta); a luz se recolhe para cima; em "saudável como a outra" a outra mão SOBE e as duas ficam lado a lado, em espelho, IGUAIS ———
    _cena = '18b cura (insert)'; _foco = []; _alt = 0; _insert = true; _fora = false;   // [r3 retomada] (idem: a mão dele medida no desenho — IN/IS/LZ/AB/DU/CI)
    sala6(); { const a0 = [M160[0] - 0.25, 1.1, M160[1]], a1 = [M160[0], 1.12, M160[1]]; camMove(t, 44.62, 49.96, pos(a0, -8, 4.6, 0.05), pos(a1, -2, 4.6, 0.05), a0, a1, 36); }
    insCura160(t); insertPoe();
  } else if (t < 50.55) {
    // ——— 19 · (o silêncio depois de "outra" e "e o mais"): o HOMEM curado de perto, as DUAS mãos abertas em concha à frente do peito (como no fim do insert); ele olha para
    //      elas e o rosto se ALEGRA — a troca passa pela sobrancelha NEUTRA (regra 72: triste → sereno → alegre, nunca num quadro só, nunca por raiva) ———
    _cena = '19 alegria'; _foco = ['seco']; _alt = 0.40; _fora = false;
    sala6(); cAt6([M160[0], 1.14, M160[1]], 49.47, 50.55, 8, 6, 3.7, 3.55, 0.08);
    const ku = ease(t, 49.95, 50.4);
    todos6({ seco: { e: t < QNEUTRO19 ? 'serenoN' : 'alegre', look: lerp(-0.1, 0.1, ku), queixo: 0.25 * (1 - ku), ...SOLTO_O, ...QDUAS19, concha: true, maoSeca: 0 } }, ['seco']);
    _alegra160 = { k: 'seco', desde: QNEUTRO19 + 0.1 };
  } else if (t < 52.1) {
    // ——— 20 · "e o mais pesado é que, em vez de comemorar,": o POVO SORRI olhando para o homem curado (a festa que os fariseus não fazem: eles saem no 21) ———
    _cena = '20 comemorar'; _foco = ['povo1', 'povo2']; _alt = 0.30; _fora = false;
    sala6(); { const al = [(LUG160.povo1[0] + LUG160.povo2[0]) / 2, 1.05, (LUG160.povo1[1] + LUG160.povo2[1]) / 2]; cAt6(al, 50.55, 52.1, 14, 16, 6.4, 6.2, 0.4); }
    todos6({ povo1: { e: 'alegre', look: -0.45, cabeca: -2 }, povo2: { e: 'alegre', look: -0.5, cabeca: -3 } }, ['povo1', 'povo2']);
    _grupo = { nome: 'comemorar', ks: ['povo1', 'povo2'], n: 2, cabecas: true };
  } else if (t < 54.74) {
    // ——— 21 · "(em vez de comemorar,) os fariseus saem na hora": [r3 · regra 38] a câmera FIXA, de lado, com a PORTA clara da parede da esquerda à vista; os dois FARISEUS
    //      (já no caminho da porta) VIRAM a cabeça de PERFIL para ela (a virada animada aprovada de 164, em "comemorar") e SAEM andando para a esquerda; o primeiro chega ao vão
    //      e SAI do quadro pela porta antes do corte; o outro vai atrás (≥ 1/3 da largura na tela) ———
    _cena = '21 saem'; _foco = t < SAI21_X.borda ? ['far1', 'far2'] : ['far2']; _alt = 0.30; _fora = false;   // (como no 18 de 106: quem SAI pela borda deixa o _foco quando começa a cruzar a borda)
    sala6(); camAt(CAM21.P, CAM21.L, CAM21.fov);
    const pf21 = {}; for (const k of ['far1', 'far2']) { const pp = { e: 'serenoN', ...vira21(t, SAI21_VIRA[k], SAI21_LADO), look: 0, gira: 0, ergue: 0.15, ...SOLTO_O, ...passoF21(k) }; P_(k, ...LUGAR6(k, t), pp); pf21[k] = pp.perfil || 0; }   // [r3] (o perfil É o que vai para o desenho: a AUDIT PF lê pf21)   // (desenhados um a um: quem SAI pela borda não pode ser tirado do plano pela escolha do visiveisPlano)
    _partida = Object.fromEntries(['far1', 'far2'].map(k => { const Q = LUGAR6(k, t); return [k, proj(Q[0], 1, Q[1])[0]]; }));   // [4ª retomada · regra 198] pelo LUGAR do quadro (o far1 que já saiu não é desenhado)
    _sai = { ks: ['far1'], desde: SAI21_X.borda };
    _sai160 = { ks: ['far1', 'far2'], de: S21, fim: 54.74 };
    _sai21 = { ks: ['far1', 'far2'], porta: PORTA21_M, fim: 54.74, perfil: SAI21_VIRA, anda: SAI21_T, pf: pf21 };
    if (t < 53.93) _grupo = { nome: 'os fariseus', ks: ['far1', 'far2'], n: 2, cabecas: true };
  } else if (t < 57.92) {
    // ——— 22 · "e já começam a conspirar com os herodianos pra dar um jeito": LÁ FORA, junto da parede da sinagoga; o fariseu COCHICHA ao ouvido do HERODIANO (as cabeças
    //      com vão), o outro fariseu ao lado, sérios; o herodiano vira os olhos para quem cochicha ———
    _cena = '22 conspiram'; _foco = ['her1', 'far1']; _alt = 0.30; _fora = false;
    patio6(); cAt6(CAM22.al, 54.74, 57.92, CAM22.y0, CAM22.y1, CAM22.d0, CAM22.d1, CAM22.dy, CAM22.fov);
    const kc = ease(t, ...QCOCH22), kh = ease(t, ...QOLHA22);
        P_('her1', ...PAT160.her1, { e: 'serenoN', look: lerp(-0.2, 0.45, kh), queixo: 0.1, ...SOLTO_O });
    P_('far1', ...PAT160.far1, { e: t > 55.47 && t < 57.6 ? fN6(55.47, 57.6) : 'serenoN', look: -0.5, cabeca: -8 * kc, ...SOLTO_O });
    _cochicho = { de: 'far1', para: 'her1' };
    _grupo = { nome: 'conspiram', ks: ['her1', 'far1'], n: 2, cabecas: true };
  } else {
    // ——— 23 · "de matar jesus.": de volta à SALA: JESUS sereno, ao lado do homem curado (as mãos soltas, sãs), olhando para a porta por onde eles saíram ———
    _cena = '23 jesus'; _foco = ['jesus', 'seco']; _alt = 0.30; _fora = false;
    sala6(); { const al = [(J160[0] + M160[0]) / 2, 1.05, (J160[1] + M160[1]) / 2]; cAt6(al, 57.92, DUR, -42, -39, 6.6, 6.4, 0.5); }   // [r3 retomada] (a −50° a câmera ficava dentro da parede da esquerda)
    todos6({ jesus: { e: 'serenoN', look: -0.45, cabeca: -2 }, seco: { e: 'serenoN', look: -0.5, ...SOLTO_O } }, ['jesus', 'seco', 'povo1', 'povo2']);
    _grupo = { nome: 'os dois', ks: ['jesus', 'seco'], n: 2, cabecas: true };
  }
