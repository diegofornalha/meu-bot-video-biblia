const TENDA_ESC = 1.5;   // as tendas de pé: 1,5 × o modelo (de longe, na planície, elas precisam ler)
// ═════════ [159] LUGARES e ADEREÇOS próprios (distantes no mundo: um chão nunca invade o outro). Só peças JÁ aprovadas do motor (capim, morros, cidade() sem casas,
//   blocos de pedra, piso de lajes) e adereços DESENHADOS no traço dos cartões (mkAdereco de 081: o cesto, o pão): nenhum recurso novo de desenho de personagem (regra 191).
//   NADA de ídolo, estátua ou rosto: o "tesouro do deus dele" é só o TESOURO (vasos de ouro, baús e prateleiras). Nenhuma letra: tábuas de barro LISAS e rolos FECHADOS ═════════
// ——— a PLANÍCIE diante de JERUSALÉM (x = JX = 4300, longe do morro de 150 em GX = 3000 e do jardim em 3400): o capim, a muralha da cidade (cidade() SEM casas: as
//   janelas "III" liam como letras, regra 179) e os morros ao fundo; as TENDAS da Babilônia (cones listrados de azul e ouro) em volta dela: elas SURGEM por escala ("cerca", regra 14).
//   Nenhuma arma, soldado, fogo ou fumaça: o cerco é só o anel de tendas ———
const JX = 4300, JZ = -46;
const TENDAS = [];
{ add(scene, new THREE.Mesh(box(420, 0.06, 420), toon('#ffffff', { map: capim('#a2b862', 64) })), JX, 0, -120, 0);
  morros(JX, -150, 7, 260);
  cidade(JX, JZ, 1.25, 30, false);
  const lona = (c1, c2) => textura(c1, g => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? c2 : 'rgba(255,255,255,0)'; g.fillRect(i * 64, 0, 32, 512); } g.fillStyle = c2; g.fillRect(0, 440, 512, 72); }, 1);
  const LONAS = [lona('#3f5f9a', '#e8c060'), lona('#e8d8b0', '#3f5f9a')];
  // o ANEL: 9 tendas à frente da muralha (z JZ + 9, em arco) e 3 de cada lado (x ± 22, junto dos flancos): da tela, um cordão que abraça a cidade
  const P = [];
  for (let i = 0; i < 9; i++) { const a = (i - 4) / 4; P.push([JX + a * 19, JZ + 9 + 3 * (1 - a * a)]); }
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) P.push([JX + s * (23 + i * 1.5), JZ + 4 - i * 6]);
  P.forEach(([x, z], i) => { const G = new THREE.Group(); scene.add(G); G.position.set(x, 0, z);
    add(G, new THREE.Mesh(new THREE.ConeGeometry(1.7, 2.8, 18), toon('#ffffff', { map: LONAS[i % 2] })), 0, 1.4, 0, 0.05);
    add(G, new THREE.Mesh(cil(0.05, 0.05, 0.7, 6), toon('#5a3a22')), 0, 3.1, 0, 0.02);
    add(G, new THREE.Mesh(box(0.5, 0.3, 0.02), toon('#e8c060')), 0.27, 3.3, 0, 0.015);   // a flâmula (lisa: nenhum desenho)
    G.userData.ordem = Math.abs(x - JX) > 20 ? 0 : 3 - Math.min(3, Math.floor(Math.abs(x - JX) / 5));   // os dos FLANCOS surgem primeiro, os do meio por último (o anel se fecha)
    TENDAS.push(G); });
}
// ——— o TESOURO (x = TX = 4800): a sala de pedra com PRATELEIRAS de vasos e pratos de ouro, dois BAÚS e o APARADOR de madeira onde o rei pousa o vaso. Sem ídolo,
//   sem estátua, sem altar: o "tesouro do deus dele" se lê só pelo ouro guardado ———
const TX = 4800;
const TES_AP = V3(TX + 0.62, 0, 0.32), TES_AP_H = 0.86;   // o aparador (à DIREITA do rei, na MESMA profundidade: a mão alcança o tampo, regra 16)
{ add(scene, new THREE.Mesh(box(16, 0.06, 12), toon('#ffffff', { map: pisoTx('#d8c4a0', 'rgba(130,100,60,.35)', 6) })), TX, 0, 0, 0);
  const pedra = toon('#ffffff', { map: blocoTx('#d6c09a', 3) });
  add(scene, new THREE.Mesh(box(16, 5.2, 0.4), pedra), TX, 2.6, -3.2, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.4, 5.2, 12), pedra), TX + s * 8, 2.6, 0, 0.04);
  add(scene, new THREE.Mesh(box(16, 0.3, 12), toon('#6a4a30')), TX, 5.25, 0, 0.03);
  const mad = toon('#7a5434'), ouro = toon('#e0b040'), ouro2 = toon('#c89a30');
  // as prateleiras (duas tábuas na parede do fundo, de ponta a ponta do quadro) com vasos, taças e pratos de ouro
  for (const y of [0.95, 2.7]) { add(scene, new THREE.Mesh(box(7.0, 0.07, 0.45), mad), TX, y, -2.75, 0.015);
    for (let i = 0; i < 11; i++) { const x = TX - 3.2 + i * 0.64 + (rnd(i * 3 + y) - 0.5) * 0.1, tipo = (i + Math.round(y * 2)) % 3;
      if (tipo === 0) { add(scene, new THREE.Mesh(esfera(0.13, 14, 10), ouro), x, y + 0.16, -2.75, 0.01); add(scene, new THREE.Mesh(cil(0.05, 0.08, 0.14, 12), ouro2), x, y + 0.33, -2.75, 0.008); }
      else if (tipo === 1) { add(scene, new THREE.Mesh(cil(0.09, 0.05, 0.12, 12), ouro), x, y + 0.2, -2.75, 0.008); add(scene, new THREE.Mesh(cil(0.015, 0.015, 0.12, 6), ouro2), x, y + 0.08, -2.75, 0.006); add(scene, new THREE.Mesh(cil(0.06, 0.06, 0.02, 12), ouro2), x, y + 0.045, -2.75, 0.006); }
      else { const pr = add(scene, new THREE.Mesh(cil(0.17, 0.17, 0.025, 18), ouro), x, y + 0.2, -2.88, 0.008); pr.rotation.x = Math.PI / 2 - 0.25; } } }
  // dois baús (madeira com cantos de ouro) no chão, junto da parede
  for (const [dx, w] of [[-2.6, 1.0], [2.9, 0.9]]) { add(scene, new THREE.Mesh(box(w, 0.55, 0.55), toon('#8a5a30')), TX + dx, 0.275, -2.2, 0.02); add(scene, new THREE.Mesh(box(w + 0.04, 0.08, 0.59), ouro), TX + dx, 0.5, -2.2, 0.012); }
  // o APARADOR (tampo 0,9 × 0,5, 0,86 m) com dois vasos de ouro já guardados (o lugar do terceiro, o que o rei traz, fica vazio à esquerda deles)
  const tp = add(scene, new THREE.Mesh(box(0.9, 0.05, 0.5), mad), TES_AP.x, TES_AP_H - 0.025, TES_AP.z, 0.015);
  for (const [dx, dz] of [[-0.38, -0.2], [0.38, -0.2], [-0.38, 0.2], [0.38, 0.2]]) add(scene, new THREE.Mesh(box(0.05, TES_AP_H - 0.05, 0.05), mad), TES_AP.x + dx, (TES_AP_H - 0.05) / 2, TES_AP.z + dz, 0.01);
  add(scene, new THREE.Mesh(esfera(0.12, 14, 10), ouro), TES_AP.x + 0.2, TES_AP_H + 0.12, TES_AP.z - 0.08, 0.01); add(scene, new THREE.Mesh(cil(0.045, 0.07, 0.12, 12), ouro2), TES_AP.x + 0.2, TES_AP_H + 0.28, TES_AP.z - 0.08, 0.008);
  add(scene, new THREE.Mesh(cil(0.1, 0.06, 0.13, 12), ouro), TES_AP.x + 0.36, TES_AP_H + 0.21, TES_AP.z + 0.05, 0.008); add(scene, new THREE.Mesh(cil(0.016, 0.016, 0.13, 6), ouro2), TES_AP.x + 0.36, TES_AP_H + 0.08, TES_AP.z + 0.05, 0.006);
  OBST.push({ m: tp, o: 'aparador do tesouro' }); }
// ——— ADEREÇOS DESENHADOS (mkAdereco de 081: cartões virados para a câmera, o contorno ameixa dos personagens) ———
// o VASO DE OURO do templo (0,35 × 0,48 m): o bojo, o gargalo, a boca e a ALÇA; as pegas nas laterais do bojo (px 18 e 142, py 150); o fundo em py 214
function desenhaVaso159(g) { const ouro = '#e8b838', esc = '#b07a18';
  g.beginPath(); g.moveTo(52, 58); g.bezierCurveTo(-10, 110, 0, 200, 46, 210); g.lineTo(114, 210); g.bezierCurveTo(160, 200, 170, 110, 108, 58); g.closePath();
  const gr = g.createLinearGradient(10, 0, 150, 0); gr.addColorStop(0, esc); gr.addColorStop(0.35, '#ffe08a'); gr.addColorStop(0.6, ouro); gr.addColorStop(1, esc); g.fillStyle = gr; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.roundRect(58, 22, 44, 40, 8); g.fillStyle = ouro; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  _ell(g, 80, 22, 34, 10, '#f2cc58', 7);
  g.beginPath(); g.moveTo(104, 40); g.bezierCurveTo(150, 30, 152, 90, 124, 96); g.lineWidth = 14; g.strokeStyle = INK; g.stroke(); g.lineWidth = 7; g.strokeStyle = ouro; g.stroke();
  for (const y of [120, 160]) { g.strokeStyle = 'rgba(150,100,20,.55)'; g.lineWidth = 6; g.beginPath(); g.moveTo(14, y); g.quadraticCurveTo(80, y + 14, 146, y); g.stroke(); }
  g.strokeStyle = 'rgba(255,250,220,.85)'; g.lineWidth = 7; g.beginPath(); g.moveTo(40, 100); g.quadraticCurveTo(30, 140, 42, 178); g.stroke(); }
const VASO159 = mkAdereco(160, 222, desenhaVaso159, 0.0028), VASO159_PEGA = [[18, 150], [142, 150]], VASO159_FUNDO = [80, 212], VASO159_ALCA = [140, 62];   // 0,45 × 0,62 m; a ALÇA (o ponto onde a mão segura) em px 140, 62
// a BANDEJA DE OURO das IGUARIAS (0,66 × 0,40 m): o cacho de uvas (as bolinhas com contorno de 144/148), dois pães achatados com cortes (regra 137), a romã e a TAÇA de
//   ouro com o VINHO ESCURO à vista (regra 93); as pegas nas pontas da bandeja (px 14 e 286, py 160)
function desenhaBandeja159(g) {
  _ell(g, 150, 160, 140, 22, '#e0b040', 8); _ell(g, 150, 154, 118, 13, '#f0cc60', 0);
  for (const [x, y] of [[70, 128], [96, 132]]) { _ell(g, x, y, 34, 20, '#d0904a', 7); g.strokeStyle = 'rgba(120,70,30,.7)'; g.lineWidth = 5; for (const d of [-12, 0, 12]) { g.beginPath(); g.moveTo(x + d - 6, y - 12); g.lineTo(x + d + 4, y + 2); g.stroke(); } }
  const uvas = [[150, 96], [168, 96], [186, 96], [159, 112], [177, 112], [168, 128], [141, 112], [195, 112]];
  for (const [x, y] of uvas) _ell(g, x, y, 11, 11, '#6a2a6a', 5); g.strokeStyle = '#4a7a2a'; g.lineWidth = 6; g.beginPath(); g.moveTo(168, 84); g.lineTo(172, 70); g.stroke();
  _ell(g, 128, 136, 20, 18, '#c8343a', 6); _ell(g, 128, 120, 5, 4, '#7a1a1a', 4);
  // a taça: o pé, a haste, o bojo e a boca com o vinho escuro
  g.beginPath(); g.moveTo(222, 150); g.lineTo(262, 150); g.lineTo(250, 140); g.lineTo(246, 108); g.lineTo(238, 108); g.lineTo(234, 140); g.closePath(); g.fillStyle = '#e0b040'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.moveTo(214, 62); g.quadraticCurveTo(216, 108, 242, 110); g.quadraticCurveTo(268, 108, 270, 62); g.closePath(); g.fillStyle = '#e8b838'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  _ell(g, 242, 62, 28, 9, '#5a1028', 6); }
const BANDEJA159 = mkAdereco(300, 186, desenhaBandeja159, 0.0026), BANDEJA159_PEGA = [[14, 160], [286, 160]], BANDEJA159_FUNDO = [150, 182], BANDEJA159_SEGURA = [[66, 168], [234, 168]];   // (as mãos POR BAIXO da bandeja, junto do corpo: os cotovelos colados, regra 133)
// a TIGELA DE LEGUMES (barro claro, 0,46 × 0,32 m): folhas verdes, vagens, cenouras e rabanetes por cima (nenhuma carne, nenhum doce); o fundo em py 140
function desenhaTigela159(g) {
  for (const [x, y, rx, ry, c] of [[70, 58, 34, 22, '#5a9a3a'], [150, 54, 36, 24, '#6aaa44'], [110, 48, 40, 26, '#4a8a34']]) _ell(g, x, y, rx, ry, c, 6);
  for (const [x, y, r] of [[80, 70, -0.5], [128, 66, 0.4], [168, 72, -0.2]]) { g.save(); g.translate(x, y); g.rotate(r); g.beginPath(); g.moveTo(-22, -6); g.lineTo(22, 0); g.lineTo(-22, 6); g.closePath(); g.fillStyle = '#ee8a2a'; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); g.restore(); }
  for (const [x, y] of [[104, 76], [146, 80], [60, 82]]) _ell(g, x, y, 11, 10, '#d8384a', 5);
  g.beginPath(); g.moveTo(8, 82); g.lineTo(222, 82); g.bezierCurveTo(214, 132, 170, 146, 115, 146); g.bezierCurveTo(60, 146, 16, 132, 8, 82); g.closePath(); g.fillStyle = '#e2aa6a'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(150,90,40,.5)'; g.lineWidth = 5; g.beginPath(); g.moveTo(20, 100); g.quadraticCurveTo(115, 118, 210, 100); g.stroke(); }
const TIGELA159 = mkAdereco(230, 150, desenhaTigela159, 0.002), TIGELA159_FUNDO = [115, 146];
// o COPO DE ÁGUA (barro, 0,18 × 0,24 m) com a água AZUL-CLARA à vista na boca
function desenhaCopo159(g) { g.beginPath(); g.moveTo(14, 28); g.lineTo(76, 28); g.lineTo(68, 112); g.lineTo(22, 112); g.closePath(); g.fillStyle = '#d89a5a'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  _ell(g, 45, 28, 31, 9, '#7ac4ea', 6); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 4; g.beginPath(); g.moveTo(30, 27); g.lineTo(50, 25); g.stroke(); }
const COPO159 = mkAdereco(90, 120, desenhaCopo159, 0.002), COPO159_FUNDO = [45, 112];
const COPO159B = mkAdereco(90, 120, desenhaCopo159, 0.002);   // o 2º copo da mesa dos quatro
// o JARRO DE VINHO da mesa do rei (barro escuro com a boca larga e o VINHO ESCURO à vista, 0,30 × 0,42 m)
function desenhaJarro159(g) { g.beginPath(); g.moveTo(40, 40); g.bezierCurveTo(-4, 90, 4, 176, 40, 186); g.lineTo(110, 186); g.bezierCurveTo(146, 176, 154, 90, 110, 40); g.closePath(); g.fillStyle = '#a8603a'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  _ell(g, 75, 38, 42, 13, '#c47a4a', 7); _ell(g, 75, 38, 32, 8, '#4a0e22', 0);
  g.strokeStyle = 'rgba(255,220,180,.55)'; g.lineWidth = 6; g.beginPath(); g.moveTo(28, 90); g.quadraticCurveTo(22, 130, 34, 164); g.stroke(); }
const JARRO159 = mkAdereco(150, 192, desenhaJarro159, 0.0022), JARRO159_FUNDO = [75, 186];
// a TÁBUA DE BARRO LISA da escola (sem nenhuma marca: regra 20) e o ROLO FECHADO (sem letra), 3 cópias de cada para a mesa da aula
function desenhaTabua159(g) { g.beginPath(); g.roundRect(8, 8, 104, 134, 16); g.fillStyle = '#c8945a'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.strokeStyle = 'rgba(255,230,190,.5)'; g.lineWidth = 6; g.beginPath(); g.moveTo(22, 24); g.lineTo(22, 120); g.stroke(); }
function desenhaRolo159(g) { g.beginPath(); g.roundRect(14, 22, 132, 40, 18); g.fillStyle = '#ece0bc'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); for (const x of [14, 146]) _ell(g, x, 42, 10, 24, '#9a6a3a', 6); g.strokeStyle = '#a0402a'; g.lineWidth = 7; g.beginPath(); g.moveTo(80, 22); g.lineTo(80, 62); g.stroke(); }
const TABUAS159 = [0, 1].map(() => mkAdereco(120, 150, desenhaTabua159, 0.0018)), ROLOS159 = [0, 1].map(() => mkAdereco(160, 84, desenhaRolo159, 0.0018));
const ADER159 = [VASO159, BANDEJA159, TIGELA159, COPO159, COPO159B, JARRO159, ...TABUAS159, ...ROLOS159];
// ——— as MESAS do palácio (no salão de 139, SL): a MESA DO REI (o banquete: longa, de pé, 0,95 m) e a MESA DOS QUATRO (simples, a mesma altura); e a mesa da AULA.
//   Cada uma só aparece nos SEUS planos (regras 138/181: escondida em todos os outros — as posições do salão mudam de plano para plano) ———
const MESA159 = {};
function mesa159(nome, x, z, w, d, h, cor, toalha) { const G = new THREE.Group(); scene.add(G); G.visible = false; const mad = toon(cor);
  const tp = add(G, new THREE.Mesh(box(w, 0.06, d), toalha ? toon(toalha) : mad), x, h - 0.03, z, 0.015);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(G, new THREE.Mesh(box(0.06, h - 0.06, 0.06), mad), x + sx * (w / 2 - 0.08), (h - 0.06) / 2, z + sz * (d / 2 - 0.08), 0.01);
  if (toalha) add(G, new THREE.Mesh(box(w + 0.02, 0.22, d + 0.02), toon(toalha)), x, h - 0.13, z, 0.012);
  const o = { G, tp, x, z, w, d, h }; MESA159[nome] = o; OBST.push({ m: tp, o: 'mesa ' + nome }); tp.visible = true; return o; }
// as mesas (cada uma só nos seus planos): a do BANQUETE (toalha creme, 2,0 × 0,7, 0,95 m), a dos QUATRO (simples, 2,9 × 0,55), a pequena do encarregado (30), a da tigela (26/28) e a da AULA (09)
mesa159('rei', SL + 1.6, 0.15, 1.0, 0.6, 0.78, '#7a5434', '#efe4c8');
mesa159('quatro', SL + 1.52, 1.3, 2.9, 0.55, 0.78, '#8a6a44');
mesa159('p30', SL + 1.33, 0.42, 0.75, 0.5, 0.78, '#8a6a44');
mesa159('tigela', SL + 1.05, 1.55, 0.8, 0.5, 0.78, '#8a6a44');
mesa159('aula', SL + 2.3, 0.45, 0.6, 0.5, 0.92, '#7a5434');   // [r1] ENTRE Daniel e o mestre, inteira no quadro
