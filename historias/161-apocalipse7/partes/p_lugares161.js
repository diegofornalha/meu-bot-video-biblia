// ═════════ [161] LUGARES e ADEREÇOS próprios (distantes no mundo: um chão nunca invade o outro). Só peças JÁ aprovadas do motor (capim, pedras, palmeira, oliveira, piso de
//   lajes, a ovelha de 043/070) e adereços DESENHADOS no traço dos cartões (mkAdereco de 081): nenhum recurso novo de desenho de personagem (regra 191) ═════════
// ——— PATMOS (x = PM = 6200, longe do tesouro de 159 em 4800 e de todos os herdados): a ilha de pedra e capim seco à beira-mar, ao amanhecer. A terra em z > PM_MAR; o MAR
//   (com ondinhas claras: água sem textura é chão morto, regra 160) para −z, que é o ORIENTE; as palmeiras e oliveiras da terra a oeste (x < PM − 5), as pedras na praia ———
const PM = 6200, PM_MAR = -6.5;
// [v164 c2] as ondinhas CIANO (eram branco-azuladas: sob a luz morna da aurora viravam faixas CINZA no mar, a franja do ceu.mjs) e o mar um pouco mais azul (emissivo 0,16 → 0,3)
const aguaTx161 = textura('#4a98d4', g => { for (let i = 0; i < 70; i++) { g.strokeStyle = `rgba(130,215,255,${.22 + rnd(i) * .3})`; g.lineWidth = 3 + rnd(i * 3) * 4; g.beginPath(); const y = rnd(i * 7) * 512, x = rnd(i * 11) * 512; g.ellipse(x, y, 26 + rnd(i) * 50, 4 + rnd(i * 5) * 5, 0, 0, 7); g.stroke(); } }, 60);
{ const terra = new THREE.Mesh(new THREE.PlaneGeometry(600, 400), toon('#ffffff', { map: capim('#b4a86a', 90) })); terra.rotation.x = -Math.PI / 2; terra.position.set(PM, 0.0, PM_MAR + 200); scene.add(terra);   // (um PLANO: nenhuma aresta de bloco no horizonte, regra 109)
  const mar = new THREE.Mesh(new THREE.PlaneGeometry(900, 500), toon('#ffffff', { map: aguaTx161, emissive: new THREE.Color('#1e5a9a'), emissiveIntensity: 0.3 })); mar.rotation.x = -Math.PI / 2; mar.position.set(PM, -0.05, PM_MAR - 250); scene.add(mar);
  // a faixa de areia da praia (entre o capim e a água)
  { const areia = new THREE.Mesh(new THREE.PlaneGeometry(600, 2.2), toon('#ffffff', { map: chaoTx('#b8ac7c', 30) })); areia.rotation.x = -Math.PI / 2; areia.position.set(PM, 0.015, PM_MAR + 0.6); scene.add(areia); }
  // as pedras da praia (longe das cabeças: só no chão), as árvores da terra
  [[-3.2, PM_MAR + 1.2, 0.45], [4.6, PM_MAR + 1.0, 0.55], [7.5, PM_MAR + 1.6, 0.4], [-7.4, PM_MAR + 1.4, 0.5]].forEach(([dx, z, r], i) => rocha(PM + dx, z, r, i + 3, 0.6));
  // as árvores da terra AO LONGO da praia, a leste do anjo do plano 07 (x PM + 18…31, a 1,2–3 m da areia): na câmera dele elas ficam à DIREITA, o mar à esquerda
  palmeira(PM + 18.0, -4.3, 4.6); palmeira(PM + 22.0, -4.0, 5.0); oliveira(PM + 26.5, -3.5, 1.1); palmeira(PM + 31.0, -3.2, 4.8);
}
// a TERRA das tribos (o capim da mesma ilha, 40 m a leste da praia de João: x = PT; ninguém do mar no quadro)
const PT = PM + 40;
// ——— o CÉU (x = CEUX = 7600): o "mar de vidro" (lajes claras azuladas com veios: nunca chão morto), os DEGRAUS brancos com friso dourado onde a multidão fica de pé (cada fileira
//   0,30 m mais alta que a da frente: nenhuma cabeça sobre a de trás, regras 117/195), o ESTRADO com o TRONO de ouro VAZIO (Deus só como luz: a coluna desce sobre ele) e,
//   à esquerda, longe, as NUVENS ESCURAS da tribulação (de onde a fila de branco vem: plano 25) ———
const CEUX = 7600, TRN = [CEUX - 4.4, -2.2], TRN_H = 0.4, DEG_H = 1.9, DEG_P = 1.6;   // [161] as fileiras sobre BANCOS DE NUVEM, cada uma 1,9 m acima e 1,6 m atrás da da frente: os pés de trás acima das cabeças da frente, as mãos longe das cabeças e das mãos dela (regras 121/185/186)
const FILA_X0 = CEUX + 1.2, FILA_DX = 1.4, NFILAS = 4, NCOL = 7;
const NUV_ESC = [], TRONO161 = new THREE.Group(); scene.add(TRONO161);
// [v164 r3] as peças do ESTRADO (degraus, frisos, laje dourada e o trono) e o BANCO DE NUVEM dos seres, em listas: num plano em que ficariam CORTADAS pela borda (22, 24–28)
//   saem do quadro inteiras (regra 68; o revisor: "tirar ou enquadrar inteiro"); voltam a aparecer em TODO quadro no reset (regra 198)
const ESTRADO161 = [TRONO161], BANCO_SERES161 = [], BANCOS_MULT161 = [];   // [v164 r3] + os bancos da MULTIDÃO: vazios (sem a multidão no plano) saem do quadro
// um BANCO DE NUVEM (as nuvens de luz do motor, achatadas: nada de bloco com aresta) com o topo na altura y, de x0 a x1, centrado em z
const nuvBancoMat = toon('#c8dcff', { emissive: new THREE.Color('#9ab8f0'), emissiveIntensity: 0.35 });   // [v164 c2] nuvem AZULADA de verdade: a #e6f0fe saía CINZA-azulada (200,210,220) sob a luz morna do céu e fazia franja cinza junto ao céu azul (ceu.mjs); agora fica azul-clara e o brilho do céu não sobe (o corte 12 → 13 continua ≤ 30)
function nuvemBanco161(x0, x1, y, z, lista = null) { for (let x = x0, i = 0; x <= x1; x += 0.85, i++) for (const dz of [-0.35, 0.3]) { const r = 0.62 + 0.12 * rnd(i * 3 + dz * 7 + y); const m = add(scene, new THREE.Mesh(nuvem(r), nuvBancoMat), x + 0.2 * rnd(i + y), y - 0.42 * r * 0.9, z + dz, 0); m.scale.set(1.5, 0.42, 1.1); if (lista) lista.push(m); } }
{ const ch = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), toon('#ffffff', { map: pisoTx('#acc6e6', 'rgba(100,140,200,.55)', 170), emissive: new THREE.Color('#2a5cb0'), emissiveIntensity: 0.25 }));   // [v164 c2] o mar de vidro AZUL (emissivo): sem ele saía cinza-azulado (139,153,166) no horizonte e (97,110,121) de cima no 22 — o med.mjs acusava céu cinza
  // [v164 r3] o chão de vidro NÃO entrava na cena (as três instruções abaixo estavam presas no comentário da linha de cima): o céu inteiro ficava sem chão (o 22 "sobre azul liso",
  //   o estrado e as nuvens "soltos no ar" nos 24–28). Agora o mar de vidro está na cena em todos os planos do céu
  ch.rotation.x = -Math.PI / 2; ch.position.set(CEUX, 0.0, -40); scene.add(ch);
  const deg = toon('#ffffff', { map: pisoTx('#f4eee0', 'rgba(200,170,110,.35)', 3) }), friso = toon('#e0b850');
  for (let r = 1; r < NFILAS; r++) nuvemBanco161(FILA_X0 - 1.2, FILA_X0 + (NCOL - 1) * FILA_DX + FILA_DX / 2 + 1.2, DEG_H * r, -r * DEG_P + 0.1, BANCOS_MULT161);
  nuvemBanco161(TRN[0] - 4.2, TRN[0] + 4.2, 1.9, TRN[1] - 3.4, BANCO_SERES161);   // o banco dos quatro SERES, atrás do trono
  // [v164 c2] a LAJE DOURADA sob a poça de luz, diante do estrado (rente ao chão, um plano: ninguém fica dentro dela): a poça dourada sobre o vidro AZUL passava por um anel cáqui/cinza
  //   no degradê (regra 170; a franja do ceu.mjs nos planos 17/19/21/23/30); sobre o ouro o degradê fica morno do centro à borda. Existe em todos os planos do céu (regra 181)
  { const laje = new THREE.Mesh(new THREE.CircleGeometry(0.75, 48), toon('#f2d488')); laje.rotation.x = -Math.PI / 2; laje.position.set(TRN[0], 0.02, TRN[1] + 1.6); laje.scale.set(2.75, 1.0, 1); scene.add(laje); ESTRADO161.push(laje); }
  // o ESTRADO (dois degraus) e o TRONO de ouro (assento, encosto e braços): VAZIO
  const ouro = toon('#c8962c'), ouro2 = toon('#b08424');   // (o ouro mais escuro: a luz da coluna somada não estoura)
  ESTRADO161.push(add(scene, new THREE.Mesh(box(3.6, 0.2, 2.4), deg), TRN[0], 0.1, TRN[1], 0.02), add(scene, new THREE.Mesh(box(2.4, 0.2, 1.6), deg), TRN[0], 0.3, TRN[1] - 0.2, 0.02));
  ESTRADO161.push(add(scene, new THREE.Mesh(box(3.62, 0.05, 0.05), friso), TRN[0], 0.19, TRN[1] + 1.2, 0.006), add(scene, new THREE.Mesh(box(2.42, 0.05, 0.05), friso), TRN[0], 0.39, TRN[1] + 0.6, 0.006));
  add(TRONO161, new THREE.Mesh(box(1.0, 0.45, 0.8), ouro), TRN[0], TRN_H + 0.225, TRN[1] - 0.3, 0.02);
  add(TRONO161, new THREE.Mesh(box(0.92, 0.08, 0.72), toon('#f4ead0')), TRN[0], TRN_H + 0.49, TRN[1] - 0.28, 0.01);
  add(TRONO161, new THREE.Mesh(box(1.05, 1.35, 0.14), ouro), TRN[0], TRN_H + 0.9, TRN[1] - 0.7, 0.02);
  for (const s of [-1, 1]) add(TRONO161, new THREE.Mesh(box(0.12, 0.36, 0.72), ouro2), TRN[0] + s * 0.52, TRN_H + 0.62, TRN[1] - 0.3, 0.012);
  // as NUVENS ESCURAS da tribulação (cinza-azuladas, longe, à ESQUERDA do lugar: o lado de onde a fila vem)
  const nv = toon('#7a7aa0', { emissive: new THREE.Color('#3a3a5a'), emissiveIntensity: 0.2 });
  for (let i = 0; i < 7; i++) { const g = new THREE.Group(); scene.add(g); NUV_ESC.push(g); const s = 3.5 + rnd(i * 5 + 1) * 2.5;
    for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nv), dx * s * .6, dy * s * .6, 0, 0).scale.set(1.3, .7, .8);
    g.position.set(CEUX - 10 - i * 1.0, 2.4 + rnd(i * 3) * 2.5, -28 - rnd(i * 7) * 8); g.visible = false; }
}
// as posições na escadaria: fileira r (0 = a da frente, no chão), coluna c; as fileiras ímpares deslocadas meia vaga (as cabeças de trás caem nos vãos)
const vaga161 = (r, c) => [FILA_X0 + c * FILA_DX + (r % 2) * FILA_DX / 2, -r * DEG_P + 0.1, r * DEG_H];
// ——— o CORDEIRO: a ovelha APROVADA de 043/070 (lã em nuvem, cara escura, orelhas de lado), BRANCA e inteira (nenhuma mancha, nenhuma marca, nada vermelho: CD) ———
const SOMBRA161 = new THREE.MeshBasicMaterial({ color: '#1a1420', transparent: true, opacity: 0.22, depthWrite: false });
function ovelha161(la = '#fbf8f0', cara = '#3a3036') {
  const G = new THREE.Group(); scene.add(G); G.visible = false;
  const L = toon(la), C = toon(cara);
  const sombra = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20), SOMBRA161); sombra.rotation.x = -Math.PI / 2; sombra.position.y = 0.04; sombra.scale.set(1.1, 0.6, 1); G.add(sombra);
  const corpo = new THREE.Group(); G.add(corpo);
  const tufos = [[0, .56, 0, .3], [-.24, .58, .1, .24], [.22, .6, -.08, .24], [-.08, .76, 0, .25], [.14, .74, .1, .22], [-.3, .54, -.1, .22], [.28, .55, .12, .2], [0, .52, -.16, .22], [-.04, .5, .16, .22]];
  tufos.forEach(([dx, dy, dz, r]) => add(corpo, new THREE.Mesh(nuvem(r), L), dx, dy, dz, 0.018));
  const pernas = [];
  for (const [dx, dz] of [[-.22, .12], [-.22, -.12], [.22, .12], [.22, -.12]]) { const p = new THREE.Group(); p.position.set(dx, 0.38, dz); G.add(p);
    add(p, new THREE.Mesh(cil(.045, .04, .34, 7), C), 0, -0.17, 0, 0.012); add(p, new THREE.Mesh(cil(.05, .055, .06, 8), toon('#1e1820')), 0, -0.34, 0, 0.008); pernas.push(p); }
  const Hd = new THREE.Group(); Hd.position.set(0.36, 0.74, 0); G.add(Hd);
  add(Hd, new THREE.Mesh(esfera(.15, 14, 10), C), 0.08, 0, 0, 0.014).scale.set(1.25, 1.05, .95);
  add(Hd, new THREE.Mesh(nuvem(.11), L), -0.02, 0.14, 0, 0.012);
  for (const s of [-1, 1]) {
    const o = add(Hd, new THREE.Mesh(esfera(1, 10, 8), C), 0.0, 0.04, s * 0.19, 0.012); o.scale.set(0.05, 0.035, 0.11); o.rotation.x = s * 0.35;
    add(Hd, new THREE.Mesh(esfera(.048, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.16, 0.04, s * 0.085, 0.008);
    add(Hd, new THREE.Mesh(esfera(.028, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), 0.195, 0.04, s * 0.1, 0);
    add(Hd, new THREE.Mesh(esfera(.009, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.215, 0.055, s * 0.105, 0);
  }
  add(Hd, new THREE.Mesh(esfera(.03, 8, 6), toon('#c8a8a8')), 0.255, -0.06, 0, 0).scale.set(0.6, 0.5, 1.4);   // o focinho rosado-ACINZENTADO (nada vermelho: CD)
  const rabo = add(G, new THREE.Mesh(nuvem(.08), L), -0.4, 0.62, 0, 0.01);
  return { G, H: Hd, pernas, corpo, rabo, sombra };
}
function bicho161(a, x, z, ry, t, q = {}) {
  const { cab = 0, s = 1, y = 0 } = q;
  a.G.visible = true; a.G.position.set(x, y, z); a.G.rotation.set(0, ry, 0); a.G.scale.setScalar(s); a.sombra.visible = true;
  a.pernas.forEach(p => { p.rotation.z = 0; });
  a.H.position.set(0.36, 0.74 - 0.18 * cab, 0); a.H.rotation.set(0, 0, -0.9 * cab + Math.sin(t * 1.3) * 0.04);
  a.rabo.position.y = 0.62 + Math.sin(t * 5) * 0.012; a.G.updateMatrixWorld(true);
}
const CORDEIRO = ovelha161('#fffcf4', '#4a3a40'), CORD_S = 0.85, CORD_P = V3(TRN[0] + 0.9, 0.2, TRN[1] + 0.9);
// ——— ADEREÇOS DESENHADOS (mkAdereco de 081: virados para a câmera, o contorno ameixa dos personagens) ———
// o SELO: um sinete de ouro LISO (o botão de pegar, o corpo e a base chata) — nenhuma letra, nenhum símbolo, nenhum disco; 0,19 × 0,31 m; o botão em px (60, 22), a base em (60, 160)
// [v164 r3 · bloqueante 5] o SELO era um SINO (argola no alto + corpo que alarga em boca aberta): agora é um CARIMBO de selo — CABO curto e reto (sem argola), a PLACA chata
//   de lados retos (o degrau abrupto do cabo para a placa: nada de boca que alarga) e a FACE de baixo à vista (a placa vista um pouco por baixo), com a MARCA em relevo
//   (um anel em relevo: nenhuma letra, nenhum número); o cabo CURTO e grosso de madeira (sem argola). A mão no meio do cabo, px (60, 62); o centro da face em (60, 142)
function desenhaSelo161(g) { const ouro = '#e8b838', esc = '#b07a18', cl = '#ffe08a';
  { g.beginPath(); g.roundRect(45, 40, 30, 58, 14); const gr = g.createLinearGradient(45, 0, 75, 0); gr.addColorStop(0, '#7a4a22'); gr.addColorStop(0.45, '#c08a4a'); gr.addColorStop(1, '#6a3e1c'); g.fillStyle = gr; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); }   // o CABO CURTO e grosso de madeira (sem argola)
  { g.beginPath(); g.roundRect(43, 88, 34, 14, 4); g.fillStyle = ouro; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }   // o colar de ouro
  { g.beginPath(); g.roundRect(8, 100, 104, 40, 6); const gr = g.createLinearGradient(8, 0, 112, 0); gr.addColorStop(0, esc); gr.addColorStop(0.4, cl); gr.addColorStop(1, esc); g.fillStyle = gr; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); }   // a PLACA chata, de lados retos
  _ell(g, 60, 142, 52, 22, ouro, 8);                                                       // a FACE de baixo (vista um pouco por baixo)
  g.strokeStyle = esc; g.lineWidth = 5; g.beginPath(); g.ellipse(60, 142, 32, 12, 0, 0, 7); g.stroke();   // a MARCA: um anel em relevo (nenhuma letra, nenhum número)
  g.strokeStyle = 'rgba(255,250,220,.85)'; g.lineWidth = 5; g.beginPath(); g.moveTo(22, 108); g.lineTo(22, 130); g.stroke(); }
const SELO161 = mkAdereco(120, 172, desenhaSelo161, 0.0024), SELO_PEGA = [60, 62], SELO_BASE = [60, 142];
// a PALMA (o ramo de palmeira na mão): a haste e os folíolos verdes em V para cima; 0,25 × 0,76 m; a mão segura a haste em px (70, 372)
function desenhaPalma161(g) { g.lineCap = 'round';
  for (let i = 0; i < 11; i++) { const y = 46 + i * 28, L = 62 - Math.abs(i - 4) * 4 - (i > 8 ? 14 : 0);
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(70, y + 14); g.quadraticCurveTo(70 + s * L * 0.55, y - 4, 70 + s * L, y - 16); g.quadraticCurveTo(70 + s * L * 0.5, y + 6, 70, y + 20); g.closePath();
      g.fillStyle = (i + (s > 0 ? 1 : 0)) % 2 ? '#5a9a3a' : '#6eae46'; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); } }
  g.beginPath(); g.moveTo(70, 20); g.quadraticCurveTo(74, 200, 70, 408); g.lineWidth = 14; g.strokeStyle = INK; g.stroke(); g.lineWidth = 7; g.strokeStyle = '#8a9a3a'; g.stroke(); }
const PALMAS161 = Array.from({ length: 16 }, () => mkAdereco(140, 420, desenhaPalma161, 0.0018)), PALMA_PEGA = [70, 372];
// o PANO (a veste dobrada na mão, segura pela barra de cima): o estado é a COR (cinza-pardo → branco); 0,40 × 0,34 m; as pegas nos cantos de cima (px 22, 30) e (198, 30)
function desenhaPano161(g, cor) { cor = cor || '#8a8478';
  g.beginPath(); g.moveTo(16, 26); g.lineTo(204, 26); g.quadraticCurveTo(214, 110, 200, 180); g.quadraticCurveTo(110, 196, 20, 180); g.quadraticCurveTo(6, 110, 16, 26); g.closePath();
  g.fillStyle = cor; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(60,50,60,.25)'; g.lineWidth = 6; for (const x of [70, 120, 160]) { g.beginPath(); g.moveTo(x, 34); g.quadraticCurveTo(x + 8, 110, x - 4, 176); g.stroke(); }
  g.beginPath(); g.roundRect(12, 16, 196, 22, 8); g.fillStyle = cor; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); }
const PANO161 = mkAdereco(220, 200, desenhaPano161, 0.0018), PANO_PEGA = [110, 30], PANO_FUNDO = [110, 188];
// a BACIA de barro com ÁGUA CLARA (azul-clara, com o brilho): 0,54 × 0,25 m; o fundo em px (150, 132); a boca (a linha d'água) em py 34
function desenhaBacia161(g) { g.beginPath(); g.moveTo(10, 34); g.lineTo(290, 34); g.quadraticCurveTo(280, 120, 210, 132); g.lineTo(90, 132); g.quadraticCurveTo(20, 120, 10, 34); g.closePath();
  g.fillStyle = '#c98a52'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  _ell(g, 150, 34, 140, 20, '#9ad4f2', 7); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 5; g.beginPath(); g.moveTo(70, 32); g.lineTo(130, 28); g.stroke(); g.beginPath(); g.moveTo(180, 38); g.lineTo(230, 35); g.stroke();
  g.strokeStyle = 'rgba(120,70,30,.45)'; g.lineWidth = 5; g.beginPath(); g.moveTo(30, 80); g.quadraticCurveTo(150, 100, 270, 80); g.stroke(); }
const BACIA161 = mkAdereco(300, 140, desenhaBacia161, 0.0018), BACIA_FUNDO = [150, 132], BACIA_BOCA_PY = 34;
// o apoio da bacia: um bloco BAIXO de pedra clara AO LADO de quem lava (nunca entre a câmera e o corpo: regra 167), só no plano 26
const APOIO161 = add(scene, new THREE.Mesh(box(0.5, 0.3, 0.4), toon('#ffffff', { map: blocoTx('#ece4d2', 1) })), 0, 0.275, -900, 0.02), APOIO_H = 0.3; APOIO161.visible = false;
const ADER161 = [SELO161, ...PALMAS161, PANO161, BACIA161];
