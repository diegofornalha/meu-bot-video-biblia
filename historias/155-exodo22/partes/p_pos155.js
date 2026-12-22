// ═════════ [155] posições, tempos, poses e adereços próprios (só lugares, adereços e poses JÁ aprovados; o CATRE 2D de 084/110/120 e o MANTO de 069 copiados) ═════════
Object.assign(SEED, { moises: 101, estr: 103, viuva: 107, orfao: 109, rico: 113, jovem: 127, pobre: 131 });
// ——— a ESTRADA (MX): MOISÉS à frente e o POVO atrás (01/02); o ENCONTRO com a luz um pouco adiante, sozinho (03/07/14/23: o lugar do feixe aprovado de 108/118)
const LID0 = { moises: [MX - 1.05, 0.55], povo1: [MX - 2.0, 0.55], povo2: [MX - 2.9, 0.6] };
const LID1 = { moises: [MX + 0.0, 0.55], povo1: [MX - 0.95, 0.55], povo2: [MX - 1.85, 0.6] };
const ANDA01 = [0.15, 2.12];                                   // 01: os três andam 1,05 m em 1,97 s (0,53 m/s: passo de verdade, regra 10)
const MO = [MX - 1.6, -2.9];                                   // Moisés sozinho diante da luz, FORA da estrada (no capim: atrás dele nenhuma borda reta de chão), o povo fora do quadro
// ——— a RUA (AX): a casa comprida de 099 ao fundo (fachada em z −0,9); o porta-vão em AX + 2,1
const J4 = [AX - 0.35, 0.5];                                   // o JOVEM do povo na porta (04/06)
const E4 = [[AX - 2.3, 0.62], [AX - 1.4, 0.52]];             // o ESTRANGEIRO chega pela esquerda (0,9 m em 1,5 s = 0,6 m/s) e para diante dele
const ANDA04 = [9.45, 10.95], ACOLHE04 = [10.85, 11.3];         // anda; a palma do jovem se abre para ele em "estrangeiro" (10,85)
const VI = [AX - 0.3, 0.5], OR = [AX + 0.5, 0.72];            // a VIÚVA e o ÓRFÃO (a criança um passo à frente, ao lado dela)
const RI9 = [AX - 1.25, 0.45];                                  // o RICO na rua da viúva e do órfão (09: vira o rosto para longe deles)
// [155 rev 1 · B1] a CASA DO RICO noutro ponto da rua (à ESQUERDA da casa comprida: nunca no quadro de outro cartão) e o rico 5 m À FRENTE dela, diante do trecho LISO da parede
const RHX = AX - 6.4, RHZ = -0.6;                               // o meio da fachada (x) e a face da frente (z)
const RI = [RHX + 0.0, RHZ + 5.0];                             // o RICO diante da casa DELE (12/13/15), na frente do MEIO liso da fachada (entre a porta e a janela)
const PO = [AX + 0.55, 0.5], PO0 = [AX + 1.45, 0.62];          // o POBRE (17: chega da direita até diante do jovem)
const J17 = [AX - 0.3, 0.5];                                   // o JOVEM com a bolsa (17–20)
const ANDA17 = [37.55, 39.05];                                 // o pobre chega (0,9 m em 1,5 s)
const BOL155_T0 = 40.45, BOL155_TP = 41.25;                    // "emprestar" (40,46): as mãos sobem; a bolsa troca de dono em "pobre" (41,18)
const PEITO19 = [42.6, 43.5], SOLTA19 = [43.55, 44.4], NAO19 = [44.38, 45.3];   // a mão no peito em "coração" (43,44); desce; o NÃO de cabeça em "não cobra juros" (44,24–44,98)
const MAN_T0 = 45.6, MAN_TP = 46.4;                            // "pega o manto" (45,96–46,74): o jovem pega o manto dobrado da palma do pobre
// ——— o PÔR DO SOL na estrada (o lugar do sábio de 137, SS): o jovem devolve o manto ao pobre
const DV = { jovem: [MX + 0.15, 0.55], pobre: [MX + 1.0, 0.55] };
const DEV_T0 = 48.45, DEV_TP = 49.15;                          // "devolve" (48,88–49,28)
// ——— a LEMBRANÇA do Egito (na MOLDURA, no dourado): a MURALHA alta com o portão (MW); o povo carrega os sacos ao longo dela
const EG = { povo1: [[MW - 12.65, 0.9], [MW - 11.3, 0.9]], povo2: [[MW - 13.5, 0.95], [MW - 12.15, 0.95]] }, ANDA05 = [11.85, 14.25];   // ao longo do MURO liso (longe das torres e do portão: nenhuma aresta atrás das cabeças), 1,35 m em 2,4 s   // VÊM na direção da câmera, carregando (1,35 m em 2,4 s = 0,56 m/s): entre a torre e o portão, longe das arestas (regra 109)
// ——— o CATRE à noite (a casa de 086, x = KX): longe da escrivaninha
const CAMA_P = V3(KX - 2.4, 0, 2.6);
const DEITA22 = [51.32, 51.8], COBRE22 = [51.4, 52.1], DORME22 = 53.72;   // deita em "cobre" (51,32), o manto sobe até o peito, os olhos fecham em "dormir" (53,72)
// ——— os TEMPOS das ações (palavras conferidas em partes/tempos_155.json)
const LUZ03 = 7.0;                                             // o feixe desce de 7,0 a 8,0 ("chega" 7,44) e a poça pousa
const ACENO02 = [4.6, 5.3, 6.0], MANDA03 = [8.0], EMENDA07 = [17.3], FALA14 = [28.76, 30.48];
const OLHA09 = [20.9, 21.3];                                   // o rico vira o rosto em "faz mal" (20,94)
const CLAMA10 = [21.72, 22.5];                                // "clamam" (22,08): erguem o rosto e juntam as mãos
const LUZ11 = [23.2, 23.75], POCA11 = [23.7, 23.95];          // [rev 1 · NB1] "ouvir" (23,78): a coluna DESCE e chega ao chão; a poça pousa DENTRO do plano (até 23,95; o plano vai a 24,25)
const NUVEM12 = [24.9, 25.9], ENTRA12 = [24.25, 24.62];        // "ira vai acender" (24,68–25,86): a rua escurece; [rev 1] a nuvem ENTRA desde o corte e já está inteira antes de "ira"
const VIRA15 = [32.0, 32.7];                                   // "quem oprime" (32,2–32,92): ele vira para a casa
const CLAMA24 = [55.45, 56.1], LUZ24 = 56.05;                   // "clamar" (55,60): as mãos postas; "ouço" (56,80): o feixe chega
// [155] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _lidera155 = null, _acolhe155 = null, _clama155 = null, _ira155 = null, _outroLado155 = null, _devolve155 = null, _catre155 = null, _manto155 = null, _cruz155 = [], _luz155 = null;
// a palma de quem FALA (de 139/148: o braço baixo, a palma para cima, a mão longe da barba) — a esquerda e a direita
const FALA_PE155 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560), concha: 'e' };
const FALA_PD155 = { ...SOLTO_O, ...ikBaixo(1, 480, 560), concha: 'd' };
// as mãos POSTAS de 148 (ORA148: v 565, longe do véu e da barba)
const ORA155 = { ...ikRamo(-1, 291, 530, -1), ...ikRamo(1, 309, 530, 1), ora: true };   // [rev 1 · NB4] v 530: na faixa das poses aprovadas (ORA v 505, ORA_B v 540), não mais na cintura
// [155 retomada] o caminho das mãos POSTAS sem passar do alvo: o gesto() de 077 gira o antebraço até a mão ficar em v 535 e só no fim (20% do caminho, ~0,1 s) DESCE
//   até v 565 — a mão sobe além do peito, para e cai de repente (o salto de 22,33 s no saltos.txt). Aqui o MESMO caminho por dentro (o cotovelo parado, o antebraço gira em
//   volta dele: regras 4/48/82), mas o giro termina na altura do ALVO (v 565), então a mão só sobe e chega; o resto é o mesmo ikRamo com o ramo do cotovelo do giro.
//   (com q1 = 0,42 a subida do pobre no 24 levava 0,27 s e o saltos.mjs a marcava em 55,63 s; com 0,6 ela leva ~0,4 s)
function gestoOra155(Bp, k) { k = clamp(k); const o = { ...SOLTO_O }, pb = _angPad(Bp);
  for (const sd of [-1, 1]) { const ba = bracoPos(SOLTO_O, sd), Bh = bracoPos(pb, sd).mao;
    if (Math.hypot(Bh[0] - ba.mao[0], Bh[1] - ba.mao[1]) < 2) continue;
    const vA = Math.max(535, Bh[1]);
    const E = ba.cot, a1 = Math.atan2(E[0] - OMBRO[sd], E[1] - 455), f0 = Math.atan2(ba.mao[0] - E[0], ba.mao[1] - E[1]), f1 = -sd * Math.acos(clamp((vA - E[1]) / 120, -1, 1));
    const P1 = { ...SOLTO_O, ...angDe(sd, a1, f1) }, H1 = bracoPos(P1, sd).mao, r1 = ramoDe(P1, sd), q1 = 0.6;   // o giro leva 60% do gesto (~0,4 s nos planos 10 e 24: regra 2), o ajuste final (8 px para o meio) os outros 40%
    if (k < q1) Object.assign(o, angDe(sd, a1, lerp(f0, f1, sobeCubo(k / q1))));
    else { const q = sm((k - q1) / (1 - q1)); Object.assign(o, ikRamo(sd, lerp(H1[0], Bh[0], q), lerp(H1[1], Bh[1], q), r1)); } }
  if (k > 0.5) for (const f of ['concha', 'palmas', 'palmaLado', 'dedo']) if (Bp[f]) o[f] = Bp[f];
  return o; }
// o SACO pesado PENDURADO na mão direita (o saco de pano cru de toon2.desenhaSaco, o mesmo da bolsa de 088/104, maior e cheio, sem moedas): o braço reto ao lado do corpo
//   (nada de cotovelo para fora nem de fardo nos ombros: regras 133/152/197), o corpo curvado (lean) e a cabeça baixa: o peso
const SACO155 = [0, 1].map(() => mkAdereco(300, 380, g => desenhaSaco(g, 150, 40, 1, 1.0, 'pendurado'), 0.0019)), SACO155_GRIP = [150, 30], COR_SACO155 = '#e6d2a6';
// ——— o MANTO DOBRADO (o pano de 069: marrom-escuro com a FRANJA clara por dentro da borda e as fibras): adereço 2D que passa de mão em mão (o mecanismo da bolsa de 133)
const MANTO_PANO = '#22306a', MANTO_FRANJA = '#e0c890';   // o manto de lã AZUL-ESCURO com a FRANJA clara por dentro da borda (o pano de 069 noutra cor: distinto da juta parda do pobre, do verde do jovem, da parede e do céu do pôr do sol; Δ lum ≥ 40 das duas roupas, regra 55)
const MANTO_D = mkAdereco(460, 300, g => {
  const camada = (x0, y0, w, h) => { g.beginPath(); g.roundRect(x0, y0, w, h, 26); g.fillStyle = MANTO_PANO; g.fill();
    g.save(); g.clip(); g.lineWidth = 22; g.strokeStyle = MANTO_FRANJA; g.stroke();
    for (let i = 0; i < 40; i++) { const x = x0 + rnd(i * 3.1 + x0) * w, y = y0 + rnd(i * 5.7 + y0) * h; g.strokeStyle = i % 2 ? '#18204a' : '#3a4a8a'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 5, y + 6, x + 2, y + 13); g.stroke(); }
    g.restore(); g.beginPath(); g.roundRect(x0, y0, w, h, 26); g.lineWidth = 9; g.lineJoin = 'round'; g.strokeStyle = INK; g.stroke(); };
  camada(30, 150, 400, 130); camada(46, 86, 368, 92); camada(62, 30, 336, 84); }, 0.00125);
const MANTO_GRIP = [230, 285], COR_MANTO = MANTO_PANO;
// ——— o CATRE 2D (CAMA2D de 084/101/110/120, aprovado): o estrado, o colchão, o travesseiro creme e QUEM está deitado (o POBRE, desenhado pelo drawRobed, o tronco gira
//   em torno do QUADRIL: sentado 0 → deitado −1,47); a COBERTA é o MANTO dele (as cores do manto dobrado) e SOBE até o peito em "cobre" (cob 0 → 1)
const CAMA_OFF = canvas(1600, 2000), CAMA_PX = 0.00062;
const PEITO155 = { ...SOLTO_O, ...ikRamo(-1, 292, 490, -1) };   // a mão DEITADA no peito, alta (≥ 2/3 do cinto ao queixo: regra 82), sem barba perto
function desenhaCama155(g, est) { const { th, p, cob } = est;
  g.clearRect(0, 0, 2600, 2200); g.lineJoin = 'round';
  const leito = () => { g.beginPath(); g.moveTo(140, 1240); g.lineTo(2460, 1240); g.lineTo(2380, 1760); g.lineTo(220, 1760); g.closePath(); };
  g.beginPath(); g.moveTo(220, 1760); g.lineTo(2380, 1760); g.lineTo(2380, 1900); g.lineTo(220, 1900); g.closePath(); g.fillStyle = '#9a6a3a'; g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.stroke();
  for (const x of [300, 2300]) { g.beginPath(); g.roundRect(x - 50, 1900, 100, 150, 20); g.fillStyle = '#7a4e28'; g.fill(); g.stroke(); }
  g.beginPath(); g.roundRect(60, 1000, 200, 880, 40); g.fillStyle = '#8a5a30'; g.fill(); g.stroke();
  leito(); g.fillStyle = '#f4ecdc'; g.fill(); g.stroke();
  g.beginPath(); g.ellipse(470, 1430, 230, 120, 0, 0, 7); { const gr = g.createRadialGradient(420, 1385, 20, 470, 1430, 250); gr.addColorStop(0, '#fffaf0'); gr.addColorStop(0.55, '#f3e6cc'); gr.addColorStop(1, '#d9c6a0'); g.fillStyle = gr; }
  g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(140,112,70,.5)'; g.lineWidth = 8; g.beginPath(); g.moveTo(300, 1470); g.quadraticCurveTo(470, 1500, 640, 1462); g.stroke();
  g.beginPath(); g.moveTo(340, 1395); g.quadraticCurveTo(380, 1420, 360, 1450); g.stroke();
  const o = CAMA_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, 1600, 2000); o.scale(2, 2); o.translate(100, 0); drawRobed(o, { ...p, semSombra: true }, ELENCO.pobre); o.setTransform(1, 0, 0, 1, 0, 0);
  g.save(); g.translate(1330, 1500); g.rotate(th); g.beginPath(); g.rect(-900, -1500, 1800, 1500 + 40); g.clip(); g.drawImage(CAMA_OFF, -800, -1400); g.restore();
  // a COBERTA = o MANTO (marrom-escuro, a franja clara por dentro da borda): sobre as pernas (cob 0) e, deitado, até o PEITO (cob 1: a borda de cima chega a x 1210 → 760)
  const xe = 1210 - 450 * cob, ye = 1330 - 20 * cob;
  const forma = () => { g.beginPath(); g.moveTo(xe, ye); g.quadraticCurveTo(1800, 1230, 2380, 1300); g.lineTo(2330, 1730); g.quadraticCurveTo(1800, 1800, xe - 10, 1720); g.quadraticCurveTo(xe - 80, 1530, xe, ye); g.closePath(); };
  forma(); g.fillStyle = MANTO_PANO; g.fill(); g.save(); g.clip(); g.lineWidth = 40; g.strokeStyle = MANTO_FRANJA; forma(); g.stroke();
  g.strokeStyle = 'rgba(10,14,40,.45)'; g.lineWidth = 10; for (const [a, b] of [[xe + 240, 1350], [1780, 1320], [2080, 1330]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(a + 60, 1520, a + 20, 1700); g.stroke(); }
  g.restore(); forma(); g.lineWidth = 16; g.strokeStyle = INK; g.stroke(); }
const CAMA2D = mkAdereco(2600, 2200, () => {}, CAMA_PX);   // (CAMA_PX menor que o de 120: o catre inteiro cabe no quadro vertical)
const camaPx = (u, v, th) => { const ox = 2 * (u + 100) - 800, oy = 2 * v - 1400; return [1330 + ox * Math.cos(th) - oy * Math.sin(th), 1500 + ox * Math.sin(th) + oy * Math.cos(th)]; };
let _cama = null;
function catre(est, luzc) { const A = CAMA2D, key = JSON.stringify([+est.th.toFixed(3), +est.cob.toFixed(3), est.p.e, est.p.blink, +(est.p.look || 0).toFixed(2), +(est.p.armL || 0).toFixed(3), +(est.p.armR || 0).toFixed(3), +(est.p.bendL || 0).toFixed(3), +(est.p.bendR || 0).toFixed(3)]);
  if (A.key !== key) { desenhaCama155(A.g, est); A.t.needsUpdate = true; A.key = key; }
  const U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), C = CAMA_P.clone().addScaledVector(U0, A.hpx / 2 * A.pxm);
  A.m.visible = true; A.m.position.copy(C); A.m.quaternion.copy(cam.quaternion); A.m.material.color.set(luzc); A.m.updateMatrixWorld(); _cama = { th: est.th, cob: est.cob, p: est.p }; }
const ptCatre = (u, v) => ptAdereco(CAMA2D, ...camaPx(u, v, _cama ? _cama.th : 0));
const NOITE22 = 1.0;   // a noite do catre: o fator da luz da casa (casado com o pôr do sol do 21 e a tarde do 23: regra 15)
// a COLUNA de luz de Deus (a coluna do Reino de 148, aprovada: peças alongadas 'p' do feixe de 105/110 somadas ATRÁS de quem a recebe, do chão até FORA do quadro em cima,
//   mais larga que os ombros: regras 28/41/103/128) — aqui ela DESCE: kd = 0 → 1 leva as peças de 6 m acima até o lugar; a POÇA (POCA_H de 081/124) pousa quando ela chega
const COL155 = { faixas: [-0.42, 0.42], larg: 1.25, n: 4, y0: 1.0, passo: 1.55, alto: 3.2, o: 0.25, dz: -0.55 };
function coluna155(k, X, Z, f = 1, kd = 1, faixas = COL155.faixas) { if (f <= 0.01) return []; const ms = [], dy = (1 - kd) * 6, ks = [].concat(k); k = ks[0];
  for (const dx of faixas) for (let i = 0; i < COL155.n; i++) { const m = glowT('p', X + dx, COL155.y0 + i * COL155.passo + dy, Z + COL155.dz, COL155.larg, COL155.o * f, COL155.alto);
    if (m) { m.userData.luzDe = k; m.userData.coluna155 = true; m.userData.feixe = 'largo'; ms.push(m); } }
  glowSemChao(); _luz155 = { k, ks, X, Z, kd, ms }; return ms; }
const LUZ_CLOSE = 1.6, LUZ_PAR = 2.0;   // a força da luz atrás nos closes (luzAtras 0,47 e contraluz 0,39 de 139, × este fator: o halo ≥ 40 medido no pixel, L1)
const TEMP155 = 0.6;   // o quanto a rua escurece sob a nuvem (12/13/15): casado com a luz do 16 (regra 15: ≤ 30 em 0,5 s no corte)
const LUZ16 = 0.75;   // a coluna do 16 um pouco mais fraca (o corte 16 → 17 com ≤ 30 de brilho: regra 15)
const NUVEM_Y = 0.8;   // a altura da nuvem na TELA (acima dos telhados, dentro do quadro)
// ═════════ [155 rev 1 · B1] a CASA DO RICO, a NUVEM da ira, a CHUVA e o TOLDO que o vento vira do avesso (sem violência: nada cai em ninguém, nenhum raio) ═════════
//   A casa é SÓ do rico (noutro ponto da rua, à esquerda da casa comprida da viúva e do órfão; nunca no quadro de outro cartão: CS da auditoria): reboco ROSA-CORAL claro (o muro da rua
//   é areia amarela; branco puro lia cinza junto ao céu, a franja neutra do ceu.mjs), rodapé de pedra, a EMPENA em triângulo com as abas de telha VERMELHA (a silhueta de casa, regra 107), a PORTA de tábuas com batente claro (sempre FECHADA: regra 16),
//   a JANELA com o vão escuro e o peitoril, e o TOLDO listrado sobre a porta. Fica no lugar em TODO o vídeo (regra 181): fora dos planos 12/13/15 nenhuma câmera a enquadra.
const RH_W = 4.2, RH_H = 2.3, RH_D = 2.6, RH_EMP = 0.6;          // largura, altura da parede, fundo, altura da empena (a cumeeira a 2,9 m: o céu da nuvem cabe acima dela)
const COR_CASA_RI = '#ffe6da', COR_TELHA_RI = '#8e2f24', COR_PORTA_RI = '#5c3420', COR_BATENTE_RI = '#f2e6c8';
const PORTA_RI = [RHX - 1.45, 0.8, 2.0], JANELA_RI = [RHX + 1.45, 1.75, 0.6, 0.55];   // a porta à esquerda (x, largura, altura); a janela à direita (x, y do meio, largura, altura do vão); o MEIO liso (atrás do rico)
const CASA_RI = new THREE.Group(); scene.add(CASA_RI);
const TOLDO_RI = new THREE.Group(), TOLDO_W = 1.1, TOLDO_P = 1.3, TOLDO_A0 = 0.44, TOLDO_A1 = -1.45;   // o toldo: largura, fundo; caído 25° para a frente → virado 80° para CIMA
{ const reboco = textura(COR_CASA_RI, g => { for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd(i * 1.7) > .5 ? '255,232,222' : '150,80,60'},${.05 + rnd(i * 2.3) * .07})`; g.beginPath(); g.ellipse(rnd(i * 5.1) * 512, rnd(i * 9.3) * 512, 8 + rnd(i) * 24, 5 + rnd(i + 2) * 12, 0, 0, 7); g.fill(); } }, 2);
  const parede = toon('#ffffff', { map: reboco }),   // [rev 2] SEM brilho próprio (o emissive #6a4a40 da rodada 1 saiu: a parede tem só a luz da cena)
    telha = toon(COR_TELHA_RI), Z0 = RHZ - RH_D / 2;
  add(CASA_RI, new THREE.Mesh(box(RH_W, RH_H, RH_D), parede), RHX, RH_H / 2, Z0, 0.04);
  add(CASA_RI, new THREE.Mesh(box(RH_W + 0.08, 0.4, RH_D + 0.08), toon('#a09a8e')), RHX, 0.2, Z0, 0.03);   // o rodapé de pedra
  const sh = new THREE.Shape(); sh.moveTo(-RH_W / 2, 0); sh.lineTo(RH_W / 2, 0); sh.lineTo(0, RH_EMP); sh.closePath();
  const emp = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: RH_D, bevelEnabled: false }), parede); emp.position.set(RHX, RH_H, RHZ - RH_D); CASA_RI.add(emp); contorno(emp, 0.03);
  const a = Math.atan2(RH_EMP, RH_W / 2), L = Math.hypot(RH_W / 2, RH_EMP) + 0.26;
  for (const s of [-1, 1]) { const n = [s * Math.sin(a), Math.cos(a)], d = [s * Math.cos(a), -Math.sin(a)];
    const m = add(CASA_RI, new THREE.Mesh(box(L, 0.2, RH_D + 0.5), telha), RHX + s * RH_W / 4 + n[0] * 0.1 + d[0] * 0.04, RH_H + RH_EMP / 2 + n[1] * 0.1 + d[1] * 0.04, Z0, 0.035); m.rotation.z = -s * a; }
  const tabuas = textura(COR_PORTA_RI, g => { g.strokeStyle = 'rgba(30,16,8,.55)'; g.lineWidth = 10; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.stroke(); } }, 1);
  add(CASA_RI, new THREE.Mesh(box(PORTA_RI[1] + 0.2, PORTA_RI[2] + 0.12, 0.06), toon(COR_BATENTE_RI)), PORTA_RI[0], (PORTA_RI[2] + 0.12) / 2, RHZ + 0.03, 0.02);
  add(CASA_RI, new THREE.Mesh(box(PORTA_RI[1], PORTA_RI[2], 0.08), toon('#ffffff', { map: tabuas })), PORTA_RI[0], PORTA_RI[2] / 2, RHZ + 0.06, 0.02);
  add(CASA_RI, new THREE.Mesh(esfera(0.045, 10, 8), toon('#e8c060')), PORTA_RI[0] - 0.27, 1.0, RHZ + 0.12, 0.012);
  const [jx, jy, jw, jh] = JANELA_RI;
  add(CASA_RI, new THREE.Mesh(box(jw + 0.18, jh + 0.18, 0.06), toon(COR_BATENTE_RI)), jx, jy, RHZ + 0.03, 0.02);
  add(CASA_RI, new THREE.Mesh(box(jw, jh, 0.07), toon('#2c2630')), jx, jy, RHZ + 0.04, 0);
  add(CASA_RI, new THREE.Mesh(box(jw + 0.32, 0.08, 0.18), toon(COR_BATENTE_RI)), jx, jy - jh / 2 - 0.1, RHZ + 0.09, 0.02);
  // o TOLDO listrado (vermelho e creme) preso pelo VARÃO na parede, sobre a porta: gira em volta do varão (rotation.x: + caído para a frente, − virado para cima)
  CASA_RI.add(TOLDO_RI); TOLDO_RI.position.set(PORTA_RI[0], 2.2, RHZ + 0.05);
  const listras = textura('#c8402e', g => { g.fillStyle = '#f4ead2'; for (let i = 0; i < 4; i++) g.fillRect(i * 128 + 64, 0, 64, 512); }, 1);
  add(TOLDO_RI, new THREE.Mesh(box(TOLDO_W, 0.04, TOLDO_P), toon('#ffffff', { map: listras })), 0, 0, TOLDO_P / 2, 0.02);
  add(TOLDO_RI, new THREE.Mesh(cil(0.035, 0.035, TOLDO_W + 0.12, 8), toon('#3a2a20')), 0, 0, 0, 0.012).rotation.z = Math.PI / 2;
  TOLDO_RI.rotation.x = TOLDO_A0; }
// o toldo no tempo (função PURA de t, regra 198): parado (vento 0); balançando na chuva (1); no 15 o VENTO o VIRA DO AVESSO em "viram do avesso" e ele fica tremulando lá em cima (2)
const AVESSO15 = [32.92, 33.4];                                 // "viram do avesso" (32,92–33,82)
const toldoAng = (t, vento) => vento <= 0 ? TOLDO_A0 : vento === 1 ? TOLDO_A0 + 0.05 * Math.sin(t * 9) : (() => { const k = ease(t, ...AVESSO15);
  return lerp(TOLDO_A0 + 0.05 * Math.sin(t * 9), TOLDO_A1 + 0.06 * Math.sin((t - AVESSO15[1]) * 13), k); })();
function toldo155(t, vento) { TOLDO_RI.rotation.x = toldoAng(t, vento); TOLDO_RI.updateMatrixWorld(true); }
// a CHUVA (risquinhos AZUIS com contorno: regra 42, contraste no pixel) — [rev 3 · B2] sobre a casa INTEIRA (de ponta a ponta da fachada), na frente dela e EM VOLTA do rico (a casa
//   atrás dele) e na frente dela, no chão até 2,6 m antes do rico: NENHUM pingo é escondido inteiro (100 pingos atrás do rico + 16 na frente e dos lados dele, sobre ele). Cada pingo nasce no alto da queda JUNTO DO
//   TELHADO (na linha da empena e das abas de telha acima dele, + 0,1 m: a água cai do telhado, nunca do meio do céu) e some no chão
const CH155 = { x0: RHX - 2.35, x1: RHX + 2.35, z0: RHZ + 0.3, z1: RHZ + 2.4, y0: 0.05, y1: 3.0, v: 6.5, n: 116, nf: 16, dx: 0.55, L: 0.46 };   // [rev 3] os 16 últimos caem NA FRENTE e dos lados do rico (z de RI + 0,15 a RI + 1,1; mais finos), nascendo a 4,5 m (acima do quadro)
const CHUVA155 = new THREE.Group(); scene.add(CHUVA155); CHUVA155.visible = false;
const GOTAS155 = Array.from({ length: CH155.n }, (_, i) => { const m = add(CHUVA155, new THREE.Mesh(i < CH155.n - CH155.nf ? box(0.035, 0.46, 0.035) : box(0.022, 0.46, 0.022), new THREE.MeshBasicMaterial({ color: '#3e5a96', fog: false })), 0, -9, 0, 0.012);
  m.userData.x = CH155.x0 + rnd(i * 4.3 + 1) * (CH155.x1 - CH155.x0); m.userData.z = CH155.z0 + rnd(i * 2.9 + 3) * (CH155.z1 - CH155.z0); m.userData.ph = rnd(i * 6.1 + 2); m.rotation.z = 0.12; m.userData.y1 = RH_H + RH_EMP * Math.max(0, 1 - Math.abs(m.userData.x - RHX) / (RH_W / 2)) + 0.1;
  if (i >= CH155.n - CH155.nf) { m.userData.x = RI[0] - 1.6 + rnd(i * 7.7 + 5) * 3.2; m.userData.z = RI[1] + 0.15 + rnd(i * 3.7 + 9) * 0.95; m.userData.y1 = 4.5; m.userData.frente = true; }   // [rev 3] na frente do rico
  return m; });   // [rev 3] o alto da queda: a linha do telhado acima do pingo (atrás do rico) ou 4,5 m (na frente dele, acima do quadro)
const GOTAS155B = GOTAS155.map(m => { const g = add(CHUVA155, new THREE.Mesh(m.geometry, m.material), 0, -9, 0, 0.012); g.rotation.z = m.rotation.z; g.visible = false; return g; });   // [rev 3] o pedaço de baixo do pingo recortado pela cabeça
//   [rev 3 · B2] (chamar DEPOIS da câmera e dos cartões) por pingo e por quadro, só o TRECHO do risco que cairia junto da CABEÇA de um cartão visível não é desenhado: dentro do
//   círculo da CH (0,32 m na tela, + 0,6% da largura), da caixa da cabeça do VÃO ESCURO (meia-largura do rosto × do rosto ao topo, + 2,5% da largura: o vão de 1% + a grossura do risco; o pingo escuro encostado na
//   cabeça leria coque/capuz) ou, na parte de CIMA da cabeça, da elipse da A13 (regra 109, + 5,5% da largura: os 4% + a grossura do risco; o risco junto do topo leria fio de marionete): o risco é recortado na borda do círculo (24 amostras + bissecção ao longo dele); se sobra um pedaço de cada lado, o de baixo vai
//   no pingo-gêmeo (GOTAS155B). Pedaço < 8% do risco (encostado na cabeça) não se desenha. Com t0, o pingo só aparece depois de NASCER no alto da queda em t ≥ t0 (o começo da chuva no 12):
//   nenhum pingo surge nem some no meio do ar fora do círculo da cabeça. Função pura de t e da câmera (regra 198)
function chuva155(t, t0 = -1e9) { CHUVA155.visible = true; const C = CH155, hl = C.L / 2;
  const cab = Object.keys(cards).filter(k => cards[k].m.visible).map(k => { const F = rostoCartao(k), q = SPx(F); if (q[2] >= 1) return null;
    return [q, Math.abs(SPx(F.clone().add(V3(0, 0.32, 0)))[1] - q[1]) + 0.006 * W, Math.abs(SPx(poseCartao(k, 450, 292))[0] - q[0]) + 0.025 * W, Math.abs(SPx(topoCartao(k))[1] - q[1]) + 0.025 * W, Math.abs(SPx(poseCartao(k, 450, 292))[0] - q[0]), Math.abs(SPx(topoCartao(k))[1] - q[1])]; }).filter(Boolean);
  let atras = true;   // (a caixa do VÃO e a elipse da A13 só valem para o pingo ATRÁS do cartão, como na auditoria; na frente dele, só o círculo da CH)
  const dentro = P => { const q = SPx(P); return q[2] < 1 && cab.some(([c, r, bx, by, ex, ey]) => Math.hypot(q[0] - c[0], q[1] - c[1]) < r || atras && (Math.abs(q[0] - c[0]) < bx && Math.abs(q[1] - c[1]) < by) || atras &&
    (q[1] <= c[1] + 0.3 * ey + 0.02 * W && (Math.hypot((q[0] - c[0]) / ex, (q[1] - c[1]) / ey) - 1) * Math.min(ex, ey) < 0.055 * W)); };
  const edge = (sIn, sOut, P) => { for (let j = 0; j < 30; j++) { const md = (sIn + sOut) / 2; if (dentro(P(md))) sIn = md; else sOut = md; } return sOut; };
  GOTAS155.forEach((m, i) => { const u = m.userData, Hh = u.y1 - C.y0, f = (t * C.v / Hh + u.ph) % 1, g = GOTAS155B[i]; g.visible = false;
    m.scale.set(1, 1, 1); m.position.set(u.x + C.dx * Hh / 3 * f, u.y1 - f * Hh, u.z); m.visible = t - f * Hh / C.v >= t0;
    if (!m.visible || !cab.length) return; atras = !u.frente;
    m.updateMatrixWorld(true); const A = m.localToWorld(V3(0, hl, 0)), B = m.localToWorld(V3(0, -hl, 0)), P = s => A.clone().lerp(B, s);
    const N = 24, inn = Array.from({ length: N + 1 }, (_, j) => dentro(P(j / N)));
    const pcs = []; for (let j = 0; j <= N; ) { if (inn[j]) { j++; continue; } let e = j; while (e < N && !inn[e + 1]) e++;
      const a = j > 0 ? edge((j - 1) / N, j / N, P) : 0, b = e < N ? edge((e + 1) / N, e / N, P) : 1; if (b - a >= 0.08) pcs.push([a, b]); j = e + 1; }
    const tk = 0.008 * W, cx = cab.map(([c, , , , ex, ey]) => [c[0] - ex - 0.012 * W, c[0] + ex + 0.012 * W, c[1] - ey - 0.012 * W, c[1] + ey + 0.012 * W]);
    const ruim = (a, b) => { const pa = SPx(P(a)), pb = SPx(P(b)), x0 = Math.min(pa[0], pb[0]) - tk, x1 = Math.max(pa[0], pb[0]) + tk, y0 = Math.min(pa[1], pb[1]) - tk, y1 = Math.max(pa[1], pb[1]) + tk;
      return atras && cx.some(([h0, h1, v0, v1]) => x1 > h0 && x0 < h1 && y1 > v0 && y0 < v1); };
    const perto = s0 => { const q = SPx(P(s0)); return Math.min(...cab.map(([c]) => Math.hypot(q[0] - c[0], q[1] - c[1]))); };
    for (const pc of pcs) for (let j = 0; j < 30 && pc[1] - pc[0] >= 0.08 && ruim(pc[0], pc[1]); j++) { const cima = pc[0] > 0, baixo = pc[1] < 1; if (cima !== baixo ? cima : perto(pc[0]) < perto(pc[1])) pc[0] += 0.03; else pc[1] -= 0.03; }   // (encurta pelo lado da cabeça)
    for (let j = pcs.length - 1; j >= 0; j--) if (pcs[j][1] - pcs[j][0] < 0.08 || ruim(pcs[j][0], pcs[j][1])) pcs.splice(j, 1);
    const poe = (o, [a, b]) => { o.visible = true; o.position.copy(P((a + b) / 2)); o.scale.set(1, b - a, 1); };
    if (!pcs.length) { m.visible = false; return; }
    poe(m, pcs[0]); if (pcs[1]) poe(g, pcs[1]); });
  CHUVA155.updateMatrixWorld(true); }
// a NUVEM da ira (a tempestade de 108, a mesma cor e o mesmo contorno), mais PERTO (atrás da casa, z = RHZ − 9) e mais ALTA (× NUV_SY na vertical): na palavra "ira" ela já cobre
//   ≥ 15% do quadro (IR2 da auditoria, medida no pixel) e fica inteira na tela (regra 65)
const NUV_Z = RHZ - 9, NUV_SY = 1.5;
const IR155_T = 24.68;                                          // "ira" (24,68)
let _casa155 = null, _avesso155 = null, _chuva155 = null;
// as câmeras e as nuvens de 12/13/15 (12: de baixo, pela direita; 13: pela esquerda, mais alto e aberto; 15: de frente, a casa inteira) — [x, y, fração da largura] da nuvem na tela
const NUV12 = [0.0, 0.585, 0.86], NUV12_SY = 1.95, NUV13 = [0.0, 0.72, 0.55], NUV15 = [0.0, 0.66, 0.6], A12 = [RI[0], 1.66, RI[1]];   // [rev 2] a nuvem do 12 MAIOR (≥ 17% na palavra, folga sobre os 15%), no tom final;
//   [rev 2 · céu] 86% da largura e mais alta (1,95): com 90% ela tomava a largura toda e a faixa de 25% da altura era só a base escura dela (max−min 22–25 no ceu.mjs, 24,60–25,07);
//   assim o céu azul aparece dos dois lados da nuvem (o tom dela é o MESMO 0,35 — nada recolorido)
const A13 = [RI[0], 1.0, RI[1] - 2.0], Y13 = [2, 1], D13 = [6.0, 5.9], DY13 = 2.3, FOV13 = 50;   // [rev 2 · NB2] o 13 de CIMA (a 3,3 m) e de frente: a casa com o telhado inteiro e só as pontas lisas da parede
//   aparadas, a chuva no chão entre ela e o rico; o rico ≥ 33%; o corte 12 → 13 muda a altura da câmera (de baixo → de cima), o fundo (céu e nuvem → chão molhado) e o tamanho (> 15%)
const A15 = [RHX + 0.0, 1.4, RI[1] - 1.5], Y15 = [0, 0], D15 = [8.0, 7.85], DY15 = 1.02, FOV15 = 47;   // [rev 2 · NB3] mais perto do rico e mais aberta (a câmera na MESMA altura, 2,42 m, olhando
//   um pouco mais para baixo: menos céu escuro, mais chão molhado): rico ≥ 28,5%, a casa inteira a ≥ 6% da borda e ≥ 18% do quadro
// [rev 1 · NB1/NB2] a POÇA de luz com o miolo mais CLARO (creme-dourado: sobre a terra de areia ela soma ≥ 40 medido no pixel, PX da auditoria; a borda continua com alfa
//   zero, regra 140) — a mesma poça em todos os planos da luz; e, na rua da viúva e do órfão (11/16, o MESMO lugar: regra 61), maior e à frente dos dois
{ const c = canvas(256, 256), g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, 'rgba(255,248,214,1)'); gr.addColorStop(0.6, 'rgba(255,232,150,.9)'); gr.addColorStop(0.85, 'rgba(255,214,100,.4)'); gr.addColorStop(1, 'rgba(255,210,80,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256); POCA_H.material.map = tex(c); POCA_H.material.needsUpdate = true; }
const POCA_VO = [(VI[0] + OR[0]) / 2, 0.85, 2.0, 1.1];   // a poça da viúva e do órfão (x, z, escala x, escala z)
// [rev 2] a nuvem da ira tem SEMPRE o tom aprovado de 108 (brilho próprio 0,35), desde o primeiro quadro em que aparece: nenhuma rampa de tom (a rampa clara da rodada 1 saiu).
//   O corte 11 → 12 (regra 15) se resolve pela COMPOSIÇÃO (ver o 11 e o 12 em p_render155.js). O reset põe 0,35 em TODO quadro (regra 198)
const NUV_E0 = 0.35;
const nuvemTom = e => TEMP.children.forEach(m => { if (m.isMesh && m.geometry.type === 'SphereGeometry' && m.material.emissive) m.material.emissiveIntensity = e; });
