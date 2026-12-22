// ═════════ [172] os ADEREÇOS próprios dos TALENTOS (Mt 25,14-30) — só desenhos já aprovados (regra 191): a MOEDA lisa de 133/144 (o disco dourado com o contorno de
//   tinta, sem letra, rosto ou número), o SAQUINHO de pano de toon2.desenhaSaco (k = 0,45: sem moeda na boca), o BURACO, o ANEL de terra revirada e o MONTE de 104 ═════════
// (1) a MOEDA do talento na mão (o mesmo disco de 144, 0,10 m: o MOEDA_R de 144 com o pixel menor) — 14 discos: o punhado de quem recebe (5 / 2 / 1) e a pilha do senhor
const MOEDA172_PX = 0.10 / (2 * MOEDA_R), MOEDA172_D = 0.10;
const MOEDAS172 = Array.from({ length: 14 }, () => mkAdereco(120, 120, desenhaMoeda, MOEDA172_PX));
// o PUNHADO em pirâmide nas DUAS mãos em concha (regras 134/179: cada moeda separada, sem sobreposição; a fileira de baixo pousa nas palmas): as fileiras de cada contagem
const PUNHADO_FIL = { 1: [1], 2: [2], 3: [2, 1], 4: [2, 2], 5: [3, 2] };
const PUNHADO_PASSO = MOEDA172_D + 0.008, PUNHADO_ALT = MOEDA172_D * 0.87 + 0.006;   // (vão de 8 mm entre vizinhas; a fileira de cima encaixa no meio, vão de ~5 mm na diagonal)
// as posições (mundo) das n moedas: B = o meio da fileira de baixo, R0/U0 = a direita e o alto da TELA (os discos ficam de frente para a câmera)
function punhadoPos(n, B, R0, U0) { const fil = PUNHADO_FIL[n], out = [];
  fil.forEach((c, j) => { for (let i = 0; i < c; i++) out.push(B.clone().addScaledVector(R0, (i - (c - 1) / 2) * PUNHADO_PASSO).addScaledVector(U0, j * (fil[j] === fil[0] && j ? PUNHADO_PASSO : PUNHADO_ALT))); });
  return out; }
// (2) as MOEDAS NA MESA do senhor (a escrivaninha de 139 à direita dele, o tampo a 0,8 m): a PILHA dos talentos antes da partilha (8 discos sobrepostos, como a pilha do
//   administrador de 144) e, depois dos inserts 34/44, o que os servos PÕEM na mesa (regras 169/181: fica lá) — os mesmos discos de frente para a câmera, em pilhas
//   sobrepostas pousadas no tampo (o de cinco: duas pilhas de 5, o de dois: duas de 2). A contagem (regras 134/179) é feita no insert, de cima; aqui só a pilha dourada
const MOEDAS_MESA172 = Array.from({ length: 14 }, () => mkAdereco(120, 120, desenhaMoeda, MOEDA172_PX));
// (3) o BURACO no campo (o de 104: o círculo de terra escura, o anel de terra revirada e o monte), em frente da vinha (as videiras acabam em z 3)
const TS172 = V3(CX - 1.6, 0, 4.7);
const TERRA172 = textura('#6a4a2c', g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '160,120,80' : '50,32,18'},${.25 + rnd(i * 3) * .3})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 8, 2 + rnd(i + 1) * 6, 0, 0, 7); g.fill(); } }, 2);
const BURACO172 = new THREE.Mesh(new THREE.CircleGeometry(0.42, 32), toon('#3a2414', { polygonOffset: true, polygonOffsetFactor: -3 })); BURACO172.rotation.x = -Math.PI / 2; BURACO172.scale.set(1.15, 0.85, 1); scene.add(BURACO172); BURACO172.visible = false;
const ANEL172 = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.08, 8, 28), toon('#ffffff', { map: TERRA172 })); ANEL172.rotation.x = -Math.PI / 2; ANEL172.scale.set(1.15, 0.85, 0.7); contornoInfla(ANEL172, 0.01); scene.add(ANEL172); ANEL172.visible = false;
const MONTE172 = new THREE.Mesh(elipG(0.34, 0.17, 0.26, 22, 12), toon('#ffffff', { map: TERRA172 })); contornoInfla(MONTE172, 0.012); scene.add(MONTE172); MONTE172.visible = false;
const buraco172 = () => { BURACO172.visible = ANEL172.visible = MONTE172.visible = true; BURACO172.position.set(TS172.x, 0.035, TS172.z); ANEL172.position.set(TS172.x, 0.03, TS172.z);
  MONTE172.position.set(TS172.x + 0.85, 0.02, TS172.z - 0.15); [BURACO172, ANEL172, MONTE172].forEach(m => m.updateMatrixWorld(true)); };
// (4) o SAQUINHO de viagem do senhor (toon2.desenhaSaco 'pendurado', k = 0,45: sem moeda na boca — não é a bolsa do dinheiro), preso pela boca na mão direita
const SACO172 = mkAdereco(300, 330, g => desenhaSaco(g, 150, 26, 1, 0.45, 'pendurado'), 0.0015);
const SACO172_GRIP = [150, 30], COR_SACO172 = '#e6d2a6';
