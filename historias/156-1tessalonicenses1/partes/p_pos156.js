// ═════════ [156] posições, lugares e adereços próprios (os lugares, as poses e os gestos JÁ aprovados de 143/147/154: nenhum recurso novo de desenho de cartão, regra 191) ═════════
// ——— TESSALÔNICA = a rua de 143/154 (x = AX, o muro liso atrás) ———
const TIM1 = [AX + 1.6, 0.5];                                          // um só de perto (S07: o fiel e a mão no peito) — o lugar do Timóteo sozinho de 154
const S4 = [AX - 0.4, AX + 0.4, AX + 1.2];                              // as vagas do trio (as do RG4 de 128: 0,8 m entre os cartões, aprovadas a ≥ 25%)
const TRIO15 = { onesi: [S4[0], 0.5], sozinho: [S4[1], 0.5], fiel: [S4[2], 0.5] };   // S15/S16: os de FORA (Macedônia = Onesíforo, Acaia = o homem 'sozinho') olham o fiel de Tessalônica
const TRIO20 = { onesi: [S4[0], 0.5], sozinho: [S4[1], 0.5], vizinha: [S4[2], 0.5] }; // S20: "todo mundo comenta" (os de fora e a vizinha)
const PAR156 = { paulo: [AX + 1.15, 0.5], moco: [AX + 2.05, 0.5] };                    // S13: Paulo e o moço que o IMITA (as vagas do PH147, 0,9 m)
const PAO9 = { paulo: [AX + 1.75, 0.5], vizinha: [AX + 2.65, 0.5] };                   // S09: Paulo (à esquerda) REPARTE o pão com a vizinha (a partilha de 133), 0,6 m adiante na rua (a quina das casas longe da cabeça dele: regra 109)
const ROL10 = { paulo: [AX + 1.15, 0.5], povo2: [AX + 2.05, 0.5] };                    // S10: a mulher de véu RECEBE o rolo (a palavra) das mãos de Paulo
const PAO9_T0 = 20.00, PAO9_TP = 20.60;   // o pão troca de dono em "meio" (20,46–20,84)
const ROL_T0 = 24.05, ROL_TP = 24.70;   // o rolo troca de dono em "recebem" (24,32–24,88)
const ROL16_T0 = 42.65, ROL16_TP = 43.35;   // S16: o fiel passa o rolo ao homem de Acaia em "ressoar" (43,39–43,81)
// S19 "a entrada de vocês… acolheram": Paulo ENTRA pela esquerda e para; Lídia, 0,86 m à DIREITA e 0,17 m à FRENTE dele (a geometria do toque da família de 154, T03), põe a mão no ombro dele
const ACO19 = { paulo: [AX + 1.15, 0.5], lidia: [AX + 2.01, 0.67] };
const ENTRA_T = [51.95, 53.05], ENTRA_X = [AX - 0.1, AX + 1.15];
// ——— a ESTRADA da tarde (a de 128/154: MX + DXA) para quem CHEGA e quem PASSA (câmera FIXA, ≥ 1/3 da largura: regras 10/38) ———
const EST_AL = [MX + DXA - 2.3, 1.0, ZE];
const CHEGA_T = [5.20, 6.32], CHEGA_X = [EST_AL[0] - 0.65, EST_AL[0] + 0.45];          // S03: Paulo chega (1,1 m em 1,1 s) e PARA em "mensagem"
const VEM_T = [48.95, 50.62], VEM_X = { onesi: [EST_AL[0] - 1.1, EST_AL[0] - 0.1], sozinho: [EST_AL[0] - 0.3, EST_AL[0] + 0.7] };   // S18: os de outras regiões CHEGAM (da esquerda) e param em "chega"
const VAI_T = [71.55, 73.25], VAI_X = { onesi: [EST_AL[0] - 0.05, EST_AL[0] - 1.15], sozinho: [EST_AL[0] + 0.75, EST_AL[0] - 0.35] };   // S28: os mesmos ATRAVESSAM de volta (para a esquerda: a direção de tela de quem volta)
// ——— o CAMINHO (o de 147/154, JX) ao crepúsculo: os ÍDOLOS (S21) e, sem os ídolos, JESUS (S25–S27) ———
const IDX = JX;                                                          // o lugar do feixe aprovado de 154 (T23/T24): S21
// [r1fix · bloqueante 1] o S21 refeito: "largam" = DEIXAM CAIR. Cada um segura o seu ídolo na mão ESQUERDA (a de FORA da luz, que entra pela DIREITA); em "largam"
//   a mão se afasta um pouco e SOLTA (IDL_TR), o ídolo cai no chão À ESQUERDA do dono e TOMBA de lado (deitado: abandonado, nunca pousado de pé num pedestal) — o do
//   homem de ocre tomba aos pés dele, o do ancião tomba para a esquerda; em "viram" os dois viram a cabeça dos ídolos caídos para a DIREITA (para a luz) e ANDAM para a
//   direita, DANDO AS COSTAS aos ídolos (ANDA21); o homem de ocre anda 0,35 m à FRENTE da linha do ancião (passa NA FRENTE do ídolo caído do ancião). No fim os dois ídolos
//   ficam no chão à ESQUERDA dos dois (o lado OPOSTO à luz: I4).
const IDP0 = { pobre: [IDX[0] - 0.85, ZE + 0.35], povo1: [IDX[0], ZE] };       // onde estão quando largam
const IDP1 = { pobre: [IDX[0] + 0.2, ZE + 0.35], povo1: [IDX[0] + 1.02, ZE] };  // [r1fix2] onde param, já na luz (0,82 m entre eles: as mãos longe, regra 121)
// [r1fix2] a palma direita aberta para a luz é o ACOLHE_D aprovado de 133 (a PALMA21 mais junto do corpo dava o BRAÇO em "<": o cotovelo no meio do peito); no homem de ocre
//   a mesma palma na altura do PEITO (v 510, regra 4), longe da mão caída do ancião (regra 121)
const PALMA_P21 = { ...SOLTO_O, ...ikBaixo(1, 480, 510) };
const IDL_T = [56.95, 57.27], IDL_TR = 57.30, IDL_QUEDA = 0.24, IDL_TOMBA = 0.30, IDL_TOMBA_T0 = 58.45;   // (S21) a mão se afasta em "largam" (57,12–57,68), SOLTA em 57,30; o ídolo cai 0,24 s (no chão em 57,54)
//   e, largado de pé no chão durante "os ídolos" (57,70–58,32: inteiro e grande na palavra, regra 8), TOMBA em 58,45–58,75 quando os dois lhe dão as costas ("viram", 58,56)
const ANDA21 = [58.56, 59.62], ANDA21_F = 4 * Math.PI / (ANDA21[1] - ANDA21[0]);   // a caminhada para a luz (4 passos)
// [r1fix2] a fração do caminho andada (0 → 1): a velocidade começa e termina em ANDA21_V0 = 0,55 m/s (≥ 0,5 em todo quadro, regra 10) e sobe em seno até o meio
//   (com a velocidade constante o arranque saltava de 0 a ~1 m/s num quadro)
const ANDA21_V0 = 0.55;
const andou21 = (t, D) => { const T = ANDA21[1] - ANDA21[0], u = clamp((t - ANDA21[0]) / T), vm = ANDA21_V0 + (D / T - ANDA21_V0) * Math.PI / 2;
  return (ANDA21_V0 * T * u + (vm - ANDA21_V0) * T * (1 - Math.cos(Math.PI * u)) / Math.PI) / D; };
const IDL_DONO = [['pobre', -1], ['povo1', -1]];   // o ídolo na mão ESQUERDA de cada um
// a câmera do S21: [yaw°, distância, elevação°] e o alvo — [r1fix2] a de r1fix (4,4 m) cortava os dois na borda; agora 5,3 m no "largam" e 6,1 m no fim (os dois ≥ 31% da altura),
//   o alvo acompanha a caminhada para a direita (os ídolos caídos ficam inteiros à esquerda)
const AL21 = [[IDX[0] - 0.45, 0.95, ZE + 0.2], [IDX[0] + 0.18, 0.95, ZE + 0.2]], CAM21 = [[6, 5.3, 20], [5, 5.25, 20], [11, 6.1, 23], [11, 6.15, 23]], FOV21 = 44;
const JP156 = { jesus: [JX[0], ZE + 0.17], fiel: [JX[0] + 0.86, ZE] };    // S27: Jesus (à esquerda, 0,17 m à frente) põe a mão no ombro do fiel (a geometria do toque de 143/154), Jesus no MESMO lugar do S25/S26 (0,17 m à frente)
// [r1fix] (a PEDRA dos ídolos saiu: o pedestal no centro lia ALTAR; os ídolos agora caem no chão)
// os ÍDOLOS: estatuetas de barro dourado num pé de pedra (2D, no traço dos adereços: contorno de tinta), redondas e simples — nada de careta, chifre, dente ou olho
//   vazado (nada assustador: os olhos são dois pontinhos e não há boca); 0,52 m de altura (uma estatueta grande, de pé de pedra) (≥ 10% da altura do quadro na palavra: regras 8/27)
const IDL_W = 140, IDL_H = 262, IDL_PXM = 0.0025;   // [r1fix2] 0,655 m (era 0,52: ficava no mínimo exato de 10% na palavra)
const desenhaIdolo = g => { g.lineJoin = 'round'; const tinta = '#3a2a12', ouro = '#d8a838', ouro2 = '#b8862a';
  g.fillStyle = '#8a7a66'; g.strokeStyle = tinta; g.lineWidth = 6; g.beginPath(); g.roundRect(18, 214, 104, 42, 8); g.fill(); g.stroke();   // o pé de pedra
  g.fillStyle = ouro; g.beginPath(); g.moveTo(40, 216); g.quadraticCurveTo(30, 140, 50, 100); g.lineTo(90, 100); g.quadraticCurveTo(110, 140, 100, 216); g.closePath(); g.fill(); g.stroke();   // o corpo (um sino)
  g.fillStyle = ouro2; g.beginPath(); g.ellipse(36, 150, 12, 26, 0.15, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.ellipse(104, 150, 12, 26, -0.15, 0, 7); g.fill(); g.stroke();   // os bracinhos colados
  g.fillStyle = ouro; g.beginPath(); g.arc(70, 66, 36, 0, 7); g.fill(); g.stroke();   // a cabeça redonda
  g.fillStyle = tinta; g.beginPath(); g.arc(57, 64, 4.5, 0, 7); g.fill(); g.beginPath(); g.arc(83, 64, 4.5, 0, 7); g.fill();   // os olhinhos (pontos)
  g.fillStyle = 'rgba(255,240,190,0.6)'; g.beginPath(); g.ellipse(56, 48, 12, 7, -0.4, 0, 7); g.fill(); g.beginPath(); g.ellipse(58, 150, 7, 28, 0, 0, 7); g.fill(); };   // o brilho do barro
const IDOLOS = [mkAdereco(IDL_W, IDL_H, desenhaIdolo, IDL_PXM), mkAdereco(IDL_W, IDL_H, desenhaIdolo, IDL_PXM)];
const IDL_GRIP = [70, 170], IDL_BASE = [70, 256], COR_IDOLO = '#d8a838';
// [r1fix2] a ALTURA do ídolo na tela (a medida de antes, só a vertical: em "os ídolos" ele está DE PÉ no chão; tomba depois da janela da palavra)
const altIdolo = i => () => { const A = IDOLOS[i]; if (!A.m.visible) return 0; const a = ptAdereco(A, 70, 30), b = ptAdereco(A, 70, 256), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z); return Math.abs(qa[1] - qb[1]) / 2; };
const altIdolos = () => Math.min(altIdolo(0)(), altIdolo(1)());   // o MENOR dos dois
// onde cada ídolo pousa no tampo da pedra (o do homem da esquerda à esquerda, o do ancião à direita): o PÉ do ídolo no tampo
// [r1fix] a mão que solta: 0,30 m para FORA (à esquerda) do eixo de quem segura, a 0,64 m do chão, no plano do cartão; o ídolo cai na vertical e tomba para a ESQUERDA
//   girando no canto do pé (IDL_PIVO[i]: o direito para o do homem de ocre, que tomba para a DIREITA, aos pés dele; o esquerdo para o do ancião, que tomba para a ESQUERDA),
//   que fica no chão no ponto pivoIdolo (IDL_DZ[i] à frente do cartão de quem largou)
const IDL_PIVO_I = [[122, 256], [18, 256]], IDL_ROT_I = [-Math.PI / 2, Math.PI / 2], IDL_DZ = [0.25, 0.12], IDL_FORA = 0.24;
const IDL_CONT = [[18, 214], [122, 214], [18, 256], [122, 256], [40, 216], [100, 216], [24, 150], [116, 150], [34, 66], [106, 66], [70, 30]];   // o contorno desenhado (o pé, o corpo, os bracinhos, a cabeça)
const maoIdolo = i => { const k = IDL_DONO[i][0]; return V3(IDP0[k][0] - IDL_FORA, 0.64, IDP0[k][1]); };
const pivoIdolo = i => { const k = IDL_DONO[i][0]; return V3(IDP0[k][0] - IDL_FORA - (IDL_GRIP[0] - IDL_PIVO_I[i][0]) * IDL_PXM, 0, IDP0[k][1] + IDL_DZ[i]); };
const minYIdolo = A => Math.min(...IDL_CONT.map(p => ptAdereco(A, ...p).y));
// o ídolo i girado r (r > 0: anti-horário, visto da câmera) com o canto do pé dele em Pv; nada abaixo do chão
const idoloGirado = (i, r, Pv, luzc) => { const A = IDOLOS[i]; poeAdereco(A, Pv, luzc, '', r); A.m.position.add(Pv.clone().sub(ptAdereco(A, ...IDL_PIVO_I[i]))); A.m.updateMatrixWorld(); const y = minYIdolo(A); if (y < 0) { A.m.position.y -= y; A.m.updateMatrixWorld(); } return A; };
// t = o tempo do vídeo: (1) cai em pé da mão até o chão (aceleração da gravidade, IDL_TR → IDL_TR + IDL_QUEDA), (2) fica de pé no chão, largado, (3) TOMBA de lado
//   em IDL_TOMBA_T0 (o giro no canto do pé, acelerado), (4) fica deitado
function quedaIdolo(i, t, luzc) { const A = IDOLOS[i], k = IDL_DONO[i][0], Pv = pivoIdolo(i), dt = t - IDL_TR;
  if (dt < IDL_QUEDA) { idoloGirado(i, 0, Pv, luzc); const Cg = A.m.position.clone(); ancora(A, ...IDL_GRIP, naFrente(maoIdolo(i), [k]), luzc); const Ch = A.m.position.clone();
    poeAdereco(A, Ch.lerp(Cg, (dt / IDL_QUEDA) ** 2), luzc); return A; }
  return idoloGirado(i, IDL_ROT_I[i] * clamp((t - IDL_TOMBA_T0) / IDL_TOMBA) ** 2, Pv, luzc); }
// marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _idolos156 = null, _deus156 = null, _jesusLuz156 = 0;
// o ROLO (a PALAVRA, em BRANCO e fechado: nenhuma letra), o adereço 2D de 154
const ROLO_W = 300, ROLO_H = 120;
const ROLO156 = mkAdereco(ROLO_W, ROLO_H, g => {
  g.lineJoin = 'round';
  const cor = '#f2e6c6', sombra = '#d8c498', tinta = '#6a4a2a';
  g.fillStyle = cor; g.strokeStyle = tinta; g.lineWidth = 6; g.beginPath(); g.roundRect(40, 30, 220, 70, 30); g.fill(); g.stroke();
  g.fillStyle = sombra; g.beginPath(); g.roundRect(46, 74, 208, 20, 10); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.roundRect(60, 40, 180, 10, 5); g.fill();
  for (const x of [18, 258]) { g.fillStyle = '#7a4a2a'; g.strokeStyle = tinta; g.lineWidth = 5; g.beginPath(); g.roundRect(x, 46, 24, 38, 8); g.fill(); g.stroke(); }
  g.fillStyle = '#b8423a'; g.strokeStyle = '#6a1e1a'; g.lineWidth = 3; g.beginPath(); g.rect(140, 30, 20, 70); g.fill(); g.stroke();
}, PXP * 0.5);
const ROLO156_GRIP = [150, 104], COR_ROLO = '#f2e6c6';
const altRolo = () => { const a = ptAdereco(ROLO156, 150, 30), b = ptAdereco(ROLO156, 150, 100), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z); return Math.abs(qa[1] - qb[1]) / 2; };
let _rolo156 = null;
// (o feixe de 154 não entra: a luz de Deus do S21 é a luz da borda — ver p_render156)
// [r1fix2 · bloqueante 2] a LUZ DE JESUS do S26/S27 ("que deus ressuscita"): a MESMA luz da borda de 143/147 (luzLado: as duas peças alongadas do pool 'p', 1,7 × mais altas
//   que largas, o centro FORA do quadro, 0,9 m atrás dele, a borda chegando até a cabeça), só que BAIXA: o TOPO de cada peça fica em 2 × a altura do OMBRO dele (menos o
//   corte do chão), então, depois do corte no chão (glowSemChao, que guarda o topo), o centro do brilho fica na altura dos OMBROS dele, longe da faixa do horizonte e do céu
//   (na luzLado o topo ia a 4–5 m: a peça cruzava o céu e o pico do quadro ficava no canto de cima, na crista — lia nascer do sol, r1b)
// [r2 · bloqueante 1] a luz de Jesus ALONGADA NA TELA: o centro mais perto da borda (LUZ156.lx, ainda FORA do quadro) e as peças mais ESTREITAS (LUZ156.f × a largura que
//   alcança o rosto), então a parte visível depois do corte no chão é uma faixa alta na borda (a J2V mede a forma desenhada); o centro do brilho na altura da QUINA DO OMBRO
//   na tela (OMBRO_DES, v 478: a altura do ponto atrás dele cuja projeção cai na altura do ombro, achada por bissecção), não do queixo
const CAM26 = { dx: 0.3, d0: 4.7, d1: 4.55 };
const LUZ156 = { lx: 1.05, fi: 0.45, f: 0.75, b: 0.45, bt: 0.3, c: 0.35, cw: 0.8, ct: 1.1, v: 545 };
function luzOmbro156(k, o, lado = -1, atr = 0.3) { if (o <= 0.01) return; const B = atras(poseCartao(k, 300, 520), atr), fw = cam.getWorldDirection(V3(0, 0, 0)), d = B.clone().sub(cam.position).dot(fw);
  const hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); Rt.y = 0; Rt.normalize(); const xc = lado * LUZ156.lx;
  const F = atras(rostoCartao(k), 0.3), qF = proj(F.x, F.y, F.z)[0], P = B.clone().addScaledVector(Rt, (xc - proj(B.x, B.y, B.z)[0]) * hw), D = Math.abs(xc - qF) * hw;
  const S = poseCartao(k, 300, LUZ156.v), qS = proj(S.x, S.y, S.z)[1]; let ya = GLOW_CHAO_Y, yb = 6; for (let i = 0; i < 40; i++) { const ym = (ya + yb) / 2; if (proj(P.x, ym, P.z)[1] < qS) ya = ym; else yb = ym; }
  const w1 = 2.0 * D * LUZ156.f, w2 = 2.9 * D * LUZ156.f, U = V3(0, 1, 0).applyQuaternion(cam.quaternion), topo = 2 * ya - GLOW_CHAO_Y;
  const wi = 2.0 * D * LUZ156.fi;
  // (cada peça, depois do corte no chão, fica com altura < 2,5 × a largura: é brilho da borda, não uma COLUNA de luz junto da borda — regra 41; a largura mínima vem daí)
  const wMin = tp => (tp - GLOW_CHAO_Y) / U.y / 2.4;
  for (let [w, op, sy, tp] of [[wi, 0.75 * o, 0, topo], [w2, 0.4 * o, 0, topo], [w1, LUZ156.b * o, 0, ya + LUZ156.bt], [w1 * LUZ156.cw, LUZ156.c * o, 0, topo + LUZ156.ct]]) {
    w = Math.max(w, wMin(tp)); sy = Math.max(3.6, 1.7 * w);
    const Pc = P.clone().addScaledVector(U, (tp - P.y) / U.y - sy / 2), m = glowT('p', Pc.x, Pc.y, Pc.z, w, op, sy); if (m) m.userData.luzDe = k; } }
// (a luz da r2, REPROVADA por ficar redonda na tela: só para o caso de teste j2vRedonda)
function luzOmbroR2_156(k, o, lado = -1, atr = 0.3) { if (o <= 0.01) return; const B = atras(poseCartao(k, 300, 520), atr), fw = cam.getWorldDirection(V3(0, 0, 0)), d = B.clone().sub(cam.position).dot(fw);
  const hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); Rt.y = 0; Rt.normalize();
  const F = atras(rostoCartao(k), 0.3), qF = proj(F.x, F.y, F.z)[0], P = B.clone().addScaledVector(Rt, (lado * LUZ_X - proj(B.x, B.y, B.z)[0]) * hw), D = Math.abs(lado * LUZ_X - qF) * hw;
  const w1 = 2.0 * D, w2 = 2.9 * D, U = V3(0, 1, 0).applyQuaternion(cam.quaternion), topo = 2 * poseCartao(k, 300, 505).y - GLOW_CHAO_Y;
  for (const [w, op, sy] of [[w1, 0.75 * o, Math.max(3.6, 1.7 * w1)], [w2, 0.4 * o, Math.max(5.6, 1.7 * w2)]]) {
    const Pc = P.clone().addScaledVector(U, (topo - P.y) / U.y - sy / 2), m = glowT('p', Pc.x, Pc.y, Pc.z, w, op, sy); if (m) m.userData.luzDe = k; } }
