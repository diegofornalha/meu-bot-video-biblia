// ═════════ [177] lugares, adereços e efeitos novos (depois dos de 113/164/171) ═════════
// ——— a HORA vista pelo vão da porta da casa (a casa de 171, x = −2500): o pano de fora (NOITE_Q de 171) troca de pintura NA palavra — a MEIA-NOITE (o azul de 171,
//     com as estrelinhas), a MADRUGADA do GALO (céu violeta com a barra rosada embaixo e o GALO em silhueta, cantando em cima de um mourão da cerca) e a MANHÃ
//     (azul-claro com a barra creme e o morro verde). A troca é um cruzamento curto (0,3 s) entre duas pinturas da MESMA família de cor (nada cinza: regras 23/54);
//     cada quadro só depende de t (regra 198). Nada de sol nem disco no céu (regra 28) ———
// [177 r2] as pinturas da HORA na PROPORÇÃO do pano (3,4 × 4,2 m): 680 × 840 px = 2 px por cm (na r1 a pintura 256 × 512 esticava 1,62× na largura e o galo saía achatado).
//   Desenho em CENTÍMETROS do pano: (cx, cy) = (0, 0) no canto de cima à esquerda; no pano, x local = cx/100 − 1,7 e y local = 2,1 − cy/100 (o pano fica em y = 1,6 m)
const HORA_W = 680, HORA_H = 840;
const morro177 = (g, cor) => { g.fillStyle = cor; g.beginPath(); g.moveTo(0, 353); g.quadraticCurveTo(120, 295, 226, 336); g.quadraticCurveTo(292, 361, 340, 328); g.lineTo(340, 420); g.lineTo(0, 420); g.fill(); };
const estrela177 = (g, x, y, r) => { g.beginPath(); g.moveTo(x, y - r * 2); g.quadraticCurveTo(x + 1, y - 1, x + r * 2, y); g.quadraticCurveTo(x + 1, y + 1, x, y + r * 2); g.quadraticCurveTo(x - 1, y + 1, x - r * 2, y); g.quadraticCurveTo(x - 1, y - 1, x, y - r * 2); g.fill(); };
const pintura177 = (stops, f) => { const c = canvas(HORA_W, HORA_H), g = c.getContext('2d'); g.scale(2, 2); const gr = g.createLinearGradient(0, 0, 0, 420); for (const [k, cor] of stops) gr.addColorStop(k, cor); g.fillStyle = gr; g.fillRect(0, 0, 340, 420); f(g); return tex(c); };
const HORA_TX = {};
// o GALO em silhueta (de perfil, virado para a direita, o bico ABERTO para cima: cantando), em pé num mourão de madeira; crista e barbela vermelhas;
//   (gx, gy) = os pés em cm do pano, s = escala (o desenho tem 71 × 65 unidades: com s = 1,15 o galo tem ~75 cm de altura e ~82 cm de largura, sem esticar)
const GALO_P = { x: 160, y: 277, s: 1.15 };
const GALO_ASP = 71 / 65;   // largura / altura da caixa do desenho (K17c: o galo na tela fica nessa proporção, ±5%)
function desenhaGalo(g, gx, gy, s) { g.save(); g.translate(gx, gy); g.scale(s, s); const esc = '#241a36';
  g.fillStyle = '#4a3428'; g.fillRect(-9, 0, 18, 200); g.fillStyle = '#5a4030'; g.fillRect(-9, 0, 18, 4);   // o mourão
  g.strokeStyle = esc; g.lineWidth = 3; g.lineCap = 'round'; for (const dx of [-5, 5]) { g.beginPath(); g.moveTo(dx, -16); g.lineTo(dx + 1, 0); g.stroke(); }   // as pernas
  g.fillStyle = esc;
  for (const [a, b, c] of [[-14, -40, -34], [-18, -48, -26], [-22, -44, -16]]) { g.beginPath(); g.moveTo(-10, -24); g.quadraticCurveTo(a - 16, b, c - 6, b + 2); g.quadraticCurveTo(a - 4, b + 12, -6, -18); g.closePath(); g.fill(); }   // a cauda: penas curvas em leque
  g.beginPath(); g.ellipse(0, -24, 15, 11, -0.15, 0, 7); g.fill();                                     // o corpo
  g.beginPath(); g.moveTo(6, -32); g.quadraticCurveTo(10, -44, 14, -52); g.lineTo(22, -48); g.quadraticCurveTo(16, -38, 14, -24); g.closePath(); g.fill();   // o pescoço erguido
  g.beginPath(); g.arc(18, -53, 6, 0, 7); g.fill();                                                    // a cabeça
  g.beginPath(); g.moveTo(22, -55); g.lineTo(31, -63); g.lineTo(24, -52); g.closePath(); g.fill();     // o bico de cima (aberto)
  g.beginPath(); g.moveTo(23, -51); g.lineTo(31, -52); g.lineTo(22, -49); g.closePath(); g.fill();     // o bico de baixo
  g.fillStyle = '#d83a2a'; for (const [x, y, r] of [[13, -59, 3], [17, -61, 3.4], [21, -60, 3]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }   // a crista
  g.beginPath(); g.ellipse(22, -46, 2.2, 3.4, 0, 0, 7); g.fill();                                     // a barbela
  g.restore(); }
// a MEIA-NOITE (o azul de 171, com as estrelinhas de 4 pontas e o morro escuro)
HORA_TX.meia = pintura177([[0, '#1c2c6c'], [0.62, '#3a58a8'], [1, '#4a6ab8']], g => { morro177(g, '#24304a'); g.fillStyle = '#fffbe8'; for (const [x, y, r] of [[80, 100, 4], [240, 140, 3.5], [160, 222, 3]]) estrela177(g, x, y, r); });
// a MADRUGADA DO GALO (violeta, a barra rosada embaixo, a estrela da manhã pequena, o morro escuro e o GALO no mourão)
HORA_TX.galo = pintura177([[0, '#2a2c72'], [0.5, '#6a4ea6'], [0.78, '#d88aa8'], [1, '#f0b0a0']], g => { g.fillStyle = '#fff6e0'; estrela177(g, 290, 60, 3); morro177(g, '#2a2238'); desenhaGalo(g, GALO_P.x, GALO_P.y, GALO_P.s); });
// a MANHÃ (azul-claro, a barra creme, nuvenzinhas, o morro VERDE; o mourão continua lá, o galo já desceu)
HORA_TX.manha = pintura177([[0, '#4a8ad8'], [0.55, '#a8d4f0'], [0.8, '#f2e4bc'], [1, '#f6e8c4']], g => { g.fillStyle = 'rgba(255,255,255,0.85)'; for (const [x, y, a, b] of [[80, 125, 44, 13], [114, 117, 32, 15], [252, 182, 40, 12]]) { g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); }
  morro177(g, '#6a9a4a'); g.fillStyle = '#5a4030'; g.fillRect(GALO_P.x - 9 * GALO_P.s, GALO_P.y, 18 * GALO_P.s, 200); });
NOITE_Q.material.map = HORA_TX.meia;
// a camada de cima do cruzamento: um pano igual, 1 cm à frente do de 171, com a pintura seguinte e a opacidade k
const HORA_Q2 = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 4.2), new THREE.MeshBasicMaterial({ map: HORA_TX.galo, fog: false, transparent: true, opacity: 0, depthWrite: false }));
HORA_Q2.position.set(PQ171.x, 1.6, PQ171.z - 1.39); CASA171.add(HORA_Q2);
const HORAS177 = ['tarde', 'meia', 'galo', 'manha'];
let _hora177 = null;   // AUDIT K17: { pesos: { meia, galo, manha, tarde } } — o quanto de cada hora está à vista neste quadro
// fase contínua: 1 = meia-noite, 2 = galo, 3 = manhã (frações = o cruzamento entre as duas)
function portaHora(fase) { fase = Math.max(1, Math.min(3, fase)); const i = Math.min(2, Math.floor(fase)), k = fase - i, A = HORAS177[i], Bh = HORAS177[i + 1];
  NOITE_Q.material.map = HORA_TX[A]; HORA_Q2.material.map = HORA_TX[Bh]; HORA_Q2.material.opacity = k; HORA_Q2.visible = k > 0.001;
  _hora177 = { pesos: { [A]: 1 - k, [Bh]: k } }; }
// a hora em cada instante do plano 12 (troca ANTES da palavra: a pintura já está inteira no começo de "galo" e de "manhã")
const faseHora = t => 1 + ease(t, 31.95, 32.25) + ease(t, 32.85, 33.15);
// ——— os lugares das pessoas [177] ———
// [177 r2] O PESSOAL: os três discípulos ficam no MESMO lugar do mundo no 01, no 05 e no 18 (na r1 o d5 surgia no 05 e sumia no 18)
const PESSOAL = { d1: [RX + 0.34, -0.2], d4: [RX + 1.14, -0.05], d5: [RX + 1.97, -0.3] };
const JQ = [RX - 0.5, 0.0];                                              // Jesus (01, 18 e os closes 03, 07, 14, 17): na frente, à esquerda do pessoal
const CAMP177 = { al: [RX + 0.75, 1.15, -0.15], y0: -1, y1: 0, d0: 8.1, d1: 8.0, dy: -0.75 };   // a câmera do 01 e do 18 (aberta: os quatro inteiros, cabeças separadas)
const JES01 = { jesus: JQ, ...PESSOAL };   // 01: Jesus fala com o pessoal (eles à direita dele)
const PASSA02 = { k: 'isaias', x0: RX - 0.7, x1: RX + 0.7, z: 0.5 };   // 02: quem passa na rua (da ESQUERDA para a DIREITA, 1,03 m/s), o ANDA02 de 171
const DISC04 = PESSOAL.d4;                                                // 04: o discípulo que OLHA e vigia (d4, o do meio no 01)
const ORA05 = PESSOAL;   // 05: os três ORAM (os lugares do 01)
const HOMEM06 = [RX + 0.1, 0.2];                                          // 06: "ok, mas quando?" (o HOMEM04 de 171)
const SAI08 = { k: 'merc', x0: RX - 1.6, x1: RX + 0.35, z: 0.2 };   // 08: o DONO sai (da ESQUERDA para a DIREITA, 1,95 m em 2,3 s)
const CASA09 = { merc: [CAX - 1.02, -1.5], servo: [CAX + 0.2, -1.2], d3: [CAX + 1.4, -1.5] };   // 09: o dono e dois servos na sala (r2: mais espaço entre eles: a vassoura e a mesinha do cântaro cabem nos vãos)
const CASA10 = { am1: [CAX + 0.2, -1.6], merc: [CAX + 1.1, -1.25] };   // 10: o porteiro junto da porta (à esquerda) e o dono
const VOLTA11 = { k: 'merc', x0: RX + 0.35, x1: RX - 1.6, z: 0.2 };   // 11: o dono VOLTA (da DIREITA para a ESQUERDA) na tarde
const PORT12 = [CAX + 0.2, -1.6];                                       // 12/13/19: o porteiro de pé junto da porta aberta
const CATRE15 = V3(CAX + 0.7, 0, 0.0);                                    // 15: o catre de quem dorme
const CHEGA15 = { k: 'merc', x: PQ171.x, z0: PQ171.z - 0.1, z1: PQ171.z + 0.6 };   // 15: o dono CHEGA: entra pelo vão da porta (do escuro de fora para a sala)
const ACHA16 = [CAX + 2.0, 0.55];                                         // 16: o dono parado junto do pé do catre, olhando quem dorme
const JES17 = JES01;   // 17: "pra vocês"
const TODOS18 = { a1: [RX - 0.89, -0.1], am2: [RX - 0.07, -0.2], a3: [RX + 0.71, -0.1], jesus: [RX + 1.47, 0.2] };   // 19: Jesus à DIREITA, virado para os três da rua (a câmera do outro lado da do 18)   // 18: "todo mundo"
Object.assign(SEED, { isaias: 31, merc: 73, am1: 19, servo: 41, d3: 43 });
// [177] a casa à noite um pouco MAIS CLARA que a de 171 (hi 1,35 → 1,85; ki 0,8 → 1,1; o quarto de Paulo à noite, aprovado em 164/171, usa 2,3 / 1,5): os closes de Jesus de manto claro na rua dão brilho ~141–146 e a casa de 171
//   (~99–107) passava de 30 no corte (regra 15). A lamparina continua a luz quente da sala; a noite se vê pelo vão da porta. Clarear, nunca escurecer a rua.
Object.assign(AMB, { casa177: { ...AMB.casa171, hi: 1.85, ki: 1.1 } });
let _ora177 = null, _chega177 = null, _galo177 = false;
// ═════════ [177 r2] o plano 09 de verdade: o dono DISTRIBUI o trabalho (a palma vai ao 2º servo; cada servo pega uma coisa DIFERENTE) + a JANELA da noite ═════════
// os dois objetos de tarefa, desenhados 2D (como o cesto de 081): a VASSOURA (cabo de madeira, cerdas de palha amarradas; 140 × 560 px = 0,35 × 1,40 m; a pega no cabo em (70, 180))
//   e o CÂNTARO (barro, uma alça à esquerda, faixa clara; 200 × 240 px, 0,0016 m/px = 0,32 × 0,38 m; a pega na alça em (30, 100)). Sem letra, sem cruz, sem sangue
function desenhaVassoura(g) { g.lineCap = 'round'; g.lineJoin = 'round';
  g.strokeStyle = INK; g.lineWidth = 22; g.beginPath(); g.moveTo(70, 14); g.lineTo(70, 400); g.stroke();
  g.strokeStyle = '#8a5a2e'; g.lineWidth = 12; g.beginPath(); g.moveTo(70, 14); g.lineTo(70, 400); g.stroke();
  g.beginPath(); g.moveTo(48, 392); g.lineTo(92, 392); g.lineTo(124, 546); g.quadraticCurveTo(70, 560, 16, 546); g.closePath(); g.fillStyle = '#dcb45a'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = '#a47a30'; g.lineWidth = 4; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(54 + i * 8, 412); g.lineTo(34 + i * 18, 536); g.stroke(); }
  g.fillStyle = '#5a3e24'; g.fillRect(46, 384, 48, 16); g.lineWidth = 5; g.strokeStyle = INK; g.strokeRect(46, 384, 48, 16); }
function desenhaCantaro(g) { g.lineCap = 'round'; g.lineJoin = 'round';
  const alca = () => { g.beginPath(); g.moveTo(80, 62); g.bezierCurveTo(30, 56, 22, 120, 56, 142); };
  g.strokeStyle = INK; g.lineWidth = 26; alca(); g.stroke(); g.strokeStyle = '#dcae74'; g.lineWidth = 13; alca(); g.stroke();
  const c = () => { g.beginPath(); g.moveTo(78, 30); g.lineTo(78, 66); g.bezierCurveTo(26, 84, 22, 156, 54, 206); g.bezierCurveTo(72, 234, 128, 234, 146, 206); g.bezierCurveTo(178, 156, 174, 84, 122, 66); g.lineTo(122, 30); g.closePath(); };
  c(); g.fillStyle = '#dcae74'; g.fill(); g.save(); c(); g.clip(); g.fillStyle = '#b88850'; g.beginPath(); g.ellipse(150, 150, 34, 90, 0.1, 0, 7); g.fill();
  g.strokeStyle = '#8a5a2e'; g.lineWidth = 7; g.beginPath(); g.moveTo(24, 138); g.quadraticCurveTo(100, 166, 176, 138); g.stroke(); g.restore();
  c(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.ellipse(100, 30, 25, 9, 0, 0, 7); g.fillStyle = '#a8703c'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); }
const VASS = mkAdereco(140, 560, desenhaVassoura, 0.0025), CANT = mkAdereco(200, 240, desenhaCantaro, 0.0016);
// quem pega o quê (a mão ESQUERDA do desenho de cada um, sd −1, a que fica do lado da peça). Posições em METROS relativas ao centro do cartão (dx) e à altura (y) da PEGA:
//   repouso (dx0, y0) = a peça parada (a vassoura de pé, com o pé no chão; o cântaro na mesinha) → leva (dx1, y1) = a peça na mão, junto do corpo. r0–r1 = a mão vai até a peça;
//   l0–l1 = a mão LEVA a peça (dentro da palavra \"trabalho\", 23,24–23,60: regra 32/135 — o objeto VIAJA e chega na palavra, ≥ 8% da largura)
const TAR177 = [
  { k: 'servo', nome: 'vassoura', A: VASS, gr: [70, 180], sd: 1, cor: '#8a5a2e', dx0: 0.55, y0: 0.95, dx1: 0.22, y1: 0.80, r0: 22.95, r1: 23.22, l0: 23.24, l1: 23.62 },
  { k: 'd3', nome: 'cântaro', A: CANT, gr: [30, 100], sd: 1, cor: '#dcae74', dx0: 0.40, y0: 1.05, dx1: 0.08, y1: 0.80, r0: 23.00, r1: 23.28, l0: 23.30, l1: 23.68 }];
// a MESINHA do cântaro (junto de d3, um pouco atrás; o tampo na altura em que o cântaro repousa: y0 − a parte de baixo do desenho abaixo da pega); só existe à vista no 09
const MESINHA177 = new THREE.Group(); CASA171.add(MESINHA177);
{ const T = TAR177[1], base = T.y0 - (T.A.hpx - T.gr[1]) * T.A.pxm, mx = CASA09.d3[0] + T.dx0 + ((T.A.wpx / 2) - T.gr[0]) * T.A.pxm, mz = CASA09.d3[1] - 0.15, mad = toon('#7a5434');
  add(MESINHA177, new THREE.Mesh(box(0.46, 0.05, 0.36), mad), mx, base - 0.025, mz, 0.012);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(MESINHA177, new THREE.Mesh(box(0.05, base - 0.05, 0.05), mad), mx + sx * 0.19, (base - 0.05) / 2, mz + sz * 0.14, 0.01); }
// a JANELA da noite na parede do fundo (o azul de 171 com as estrelinhas; sem lua, sem disco), acima da mesinha da lamparina (CAX + 1,9): o sinal de NOITE nos planos 09 e 10 (e onde o fundo aparece)
const JANELA_X = CAX + 2.0, JANELA_Y = 2.4, JANELA_Z = -2.9;
const JANELA177 = new THREE.Group(); CASA171.add(JANELA177);
{ const cv = canvas(160, 200), g = cv.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 200); gr.addColorStop(0, '#1c2c6c'); gr.addColorStop(0.62, '#3a58a8'); gr.addColorStop(1, '#4a6ab8'); g.fillStyle = gr; g.fillRect(0, 0, 160, 200);
  g.fillStyle = '#fffbe8'; for (const [x, y, r] of [[40, 46, 4], [112, 78, 3.5], [66, 140, 3], [124, 160, 2.5]]) estrela177(g, x, y, r);
  { const pane = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.60), new THREE.MeshBasicMaterial({ map: tex(cv), fog: false })); pane.position.set(JANELA_X, JANELA_Y, JANELA_Z + 0.015); JANELA177.add(pane); }
  const mad = toon('#5a3c22'); for (const [w, h, dx, dy] of [[0.56, 0.06, 0, 0.33], [0.56, 0.06, 0, -0.33], [0.06, 0.72, -0.25, 0], [0.06, 0.72, 0.25, 0]]) add(JANELA177, new THREE.Mesh(box(w, h, 0.06), mad), JANELA_X + dx, JANELA_Y + dy, JANELA_Z + 0.03, 0.008); }
// o gesto de \"você\" do dono (palma para cima, para o lado, cotovelo baixo): a 1ª palma (para o servo em \"distribui\") e a 2ª, mais alta e mais para fora (para d3 em \"cada um\"); no módulo, para a AUDIT medir
const VOCE177 = { ...SOLTO_O, ...ikBaixo(1, 430, 585), concha: 'd' }, VOCE177_2 = { ...SOLTO_O, ...ikBaixo(1, 545, 430), concha: 'd' };
// quem pega: os braços (repouso → mão na peça → peça levada) de cada item, com o cartão já posto e a câmera do quadro. Guarda a pose da mão na peça (P0) no próprio item
function braco177(T, t) { const [x, z] = CASA09[T.k]; poe(T.k, x, z); const al = (dx, y) => V3(x + dx, y, z);
  const [u0, v0] = uvVis(T.k, al(T.dx0, T.y0)), [u1, v1] = uvVis(T.k, al(T.dx1, T.y1)); T.P0 = { ...SOLTO_O, ...ikBaixo(T.sd, u0, v0) }; const P1 = { ...SOLTO_O, ...ikBaixo(T.sd, u1, v1) };
  const kr = ease(t, T.r0, T.r1), kl = ease(t, T.l0, T.l1); return kl > 0 ? reta(T.P0, P1, kl) : reta(SOLTO_O, T.P0, kr); }
// a peça na mão (depois do P_ do quadro): antes de l0 fica PARADA no ponto de repouso (onde a mão chega); depois acompanha a mão. A pega do desenho cai em cima da mão
let _tar177 = null;   // AUDIT K20: { itens: [{ nome, k, sd, A, gr, rest (a pega no repouso, no mundo), l0 }] }
function objetos177(t, luzc) { const itens = [];
  for (const T of TAR177) { if (!cards[T.k].m.visible || !_pose[T.k] || !T.P0) continue;
    const H0 = poseCartao(T.k, ...bracoPos(T.P0, T.sd).mao), Hn = maoW(T.k, T.sd), H = t < T.l0 ? H0 : Hn;
    const Hf = noRaio(H, cam.position.distanceTo(H) - 0.08), Hr = noRaio(H0, cam.position.distanceTo(H0) - 0.08);
    poeAdereco(T.A, Hf, luzc, '', 0); T.A.m.position.add(Hf.clone().sub(ptAdereco(T.A, ...T.gr))); T.A.m.updateMatrixWorld(); if (t >= T.r1) segura(T.nome, T.k, T.sd, H, T.cor);   // a AUDIT A1/A2 (pega a ≤ 2,5% da mão; ≥ 40 de luminância da roupa) vale depois que a mão chegou à peça; cor = a da PEGA (o cabo; o corpo do cântaro)
    itens.push({ nome: T.nome, k: T.k, sd: T.sd, A: T.A, gr: T.gr, rest: Hr, l0: T.l0 }); }
  _tar177 = { itens }; }
