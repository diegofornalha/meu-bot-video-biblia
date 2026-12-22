// 189 · Jesus e Zaqueu em Jericó (Lucas 19,1-10) — cenário em 3D (lib/mundo3d.js), personagens 2D (cartões).
// Lugares próprios (nenhum do piloto dos magos nem da 183): o POSTO de impostos junto à porta de Jericó (mesa, moedas, toldo,
// palmeiras), a RUA de Jericó com a multidão e a FIGUEIRA-BRAVA (sicômoro) com o galho baixo onde Zaqueu sobe, e a CASA de
// Zaqueu (a frente com o portão em arco na rua, e o pátio a céu aberto com a mesa baixa, os bancos, a colunata e a parreira).
import { S } from './lib/estado.js';
import { ease, lerp, clamp, sm, rnd } from './lib/math.js';
import { elenco, pessoa, cards, passo, poseCartao, maoNo, maoW, topoCartao, maosEm, poe, uvVis, desceDe, doCartao } from './lib/cast.js';
import { gesto, SOLTO_O, ikG, ikOut, ikRamo, reta, corre } from './lib/arms.js';
import { TU_D, TU_E, PALMAS_C, ABRE_P, PEITO_I, LIVRE, PALMAS_F, CONCHA_P } from './lib/poses.js';
import { B, fala } from './lib/expr.js';
import { camAt, camMove } from './lib/camera.js';
import { proj, cam, W, H, tex, canvas, frente } from './lib/stage.js';
import { tempos } from './lib/timeline.js';
import { contrato } from './lib/audit-page.js';
import * as M from './lib/mundo3d.js';
const { THREE, V3, mat, bloco, parede, poe3, scene } = M;

const TL = await tempos('./159_encontro-jesus-zaqueu_timestamps.json'), P = TL.palavra, F = TL.fim;
TL.chaves(['rico', 'torto', 'atravessando', 'multidao', 'ver', 'enxerga', 'baixinho', 'correndo', 'sobe', 'figueira', 'chega', 'para', ['olha', 2], 'cima', 'manda',
  ['desce', 1], 'depressa', ['casa', 1], ['desce', 2], 'feliz', 'recebe', 'alegria', 'cochichar', 'pecador', 'levanta', 'dar', 'metade', 'pobres', 'devolver', 'quatro',
  'responde', 'salvacao', 'buscar', 'salvar', 'perdido', 'silencio', 'virada']);

elenco({
  zaqueu: { pele: '#dcac84', manto: '#2c6e62', barra: '#f0c040', faixa: '#7a2a6a', cabelo: '#3a2416', estilo: 'curto', barba: '#3a2416', colar: '#f0c040' },
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  d1: { pele: '#d0a078', manto: '#5a6a9a', faixa: '#c8a050', cabelo: '#8a8078', estilo: 'curto', barba: '#9a9088' },
  d2: { pele: '#b88660', manto: '#9a5a3a', faixa: '#e0c070', cabelo: '#2a1c14', estilo: 'curto', barba: '#2a1c14' },
  p1: { pele: '#d6a67c', manto: '#b04a5a', faixa: '#e8d8b0', cabelo: '#3a2418', estilo: 'longo', capuz: '#e8d4b4', cilios: true },
  p2: { pele: '#e2b894', manto: '#6a7a3a', faixa: '#4a3a20', cabelo: '#d8d0c4', estilo: 'curto', barba: '#d8d0c4', rugas: true },
  p3: { pele: '#9a6a46', manto: '#4a7a9a', faixa: '#e0c070', cabelo: '#1a1210', estilo: 'curto', barba: '#1a1210' },
  p4: { pele: '#c49068', manto: '#7a4a8a', faixa: '#c8a050', cabelo: '#2a1c14', estilo: 'curto', barba: '#2a1c14', capuz: '#c8b48c' },
  p5: { pele: '#cc9a70', manto: '#8a7a60', faixa: '#5a4a3a', cabelo: '#2a1c14', estilo: 'longo', capuz: '#b8a888', cilios: true },
}, { zaqueu: 2.4, jesus: 2.4, d1: 1.8, d2: 1.8, p1: 2.0, p2: 2.0, p3: 2.0, p4: 2.0, p5: 2.0 });
M.cartoesNoMundo();
const ZE = .8;   // Zaqueu é baixinho: o cartão dele tem 80% do tamanho dos outros (1,36 m contra 1,70 m)

// ——— o que as regras próprias conferem: arestas verticais, tufos da copa, o galho onde Zaqueu pisa ———
const ARESTAS = {}, COPA = {};   // ARESTAS[lugar] = [{ x, z, r, y0, y1, nome }]; COPA[lugar] = [{ P, r }]
const aresta = (lg, x, z, r, y0, y1, nome) => (ARESTAS[lg] ||= []).push({ x, z, r, y0, y1, nome });
let LUGAR = '', NO_TRONCO = false;   // NO_TRONCO (r3): Zaqueu subindo (06) ou escorregando (11) pelo tronco
const mostra = n => { LUGAR = n; NO_TRONCO = false; M.mostra(n); };
const palma = (g, lg, x, z, h, i, y = 0) => { M.palma3(g, x, z, h, y, i); aresta(lg, x, z, .3, y, y + h * .8, 'tronco da palmeira'); };
const tubo = (pts, r, n = 40) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V3(...p))), n, r, 12, false);
// tufo de folhagem: icosaedro amassado pelo ruído (volume e luz de verdade, sem contorno)
const tufo = (g, lg, x, y, z, r, k, cores = ['#46682f', '#55783a', '#3a5a28']) => { const geo = new THREE.IcosahedronGeometry(r, 3), p = geo.attributes.position;
  for (let q = 0; q < p.count; q++) { const a = p.getX(q), b = p.getY(q), c = p.getZ(q), f = .78 + .42 * M.fbm(a * 3 + k * 3, b * 3 + c * 2 + k, 3); p.setXYZ(q, a * f, b * f * .72, c * f); } geo.computeVertexNormals();
  poe3(g, geo, mat('liso', cores[k % cores.length], { flatShading: true, roughness: .85 }), x, y, z); (COPA[lg] ||= []).push({ P: V3(x, y, z), r: r * 1.05 }); };
const moedas = (g, x, y, z, n, s = 1) => { for (let i = 0; i < n; i++) poe3(g, new THREE.CylinderGeometry(.045 * s, .045 * s, .012 * s, 18), M.ouro(), x + (rnd(i + x * 9) - .5) * .006, y + .006 * s + i * .0125 * s, z + (rnd(i * 3 + z) - .5) * .006, { sombra: i === n - 1 }); };

// ═════════ LUGARES ═════════
// — POSTO de impostos junto à porta de Jericó: a mesa do cobrador com pilhas de moedas, a balança e o baú, o toldo listrado, a muralha com a porta em arco, palmeiras —
const posto = M.lugar('posto');
const MESA_P = [0, 0], YP = .62;    // a mesa do posto (o tampo a 0,62 m)
{ const g = posto, md = mat('madeira', '#7a5232'), bl = mat('blocos', '#c6a274'), bl2 = mat('blocos', '#b89366');
  poe3(g, bloco(70, .2, 60, .02), mat('lajes', '#cdb28c'), 0, -.2, -10);
  poe3(g, parede(46, 6.5, 1.4, [{ x: -4.5, y: 0, w: 3.6, h: 4.8, arco: true }], .06), bl, 0, 0, -7.2);
  for (let x = -22.5; x <= 22.6; x += 1.5) poe3(g, bloco(.9, .8, .6, .04), bl, x, 6.48, -7.7);
  for (const x of [-7.4, -1.6]) poe3(g, bloco(1.6, 1.1, 1.8, .05), bl2, x, 6.2, -7.4);   // os torreões sobre a porta (baixos, por cima da muralha)
  // a mesa do cobrador: tampo, frente de tábuas, moedas em pilhas, o baú aberto, a balança e o rolo das contas
  poe3(g, bloco(2.3, .08, .95, .02), md, MESA_P[0], .54, MESA_P[1]); poe3(g, bloco(2.3, .5, .05, .02), mat('madeira', '#6a4428'), MESA_P[0], .04, MESA_P[1] + .45);
  for (const s of [-1, 1]) poe3(g, bloco(.06, .54, .85, .02), md, MESA_P[0] + s * 1.1, 0, MESA_P[1]);
  [[-.75, .12, 9], [-.6, .2, 13], [-.48, .05, 7], [.45, .15, 11], [.58, .05, 6], [-.32, .25, 5]].forEach(([dx, dz, n], i) => moedas(g, MESA_P[0] + dx, .62, MESA_P[1] + dz, n));
  { const G = new THREE.Group(); G.position.set(-.95, .62, -.15); G.rotation.y = .3; g.add(G); poe3(G, bloco(.42, .22, .3, .02), mat('madeira', '#5a3420'), 0, 0, 0); poe3(G, bloco(.44, .03, .32, .01), M.ouro(), 0, .2, 0);
    for (let k = 0; k < 26; k++) poe3(G, new THREE.CylinderGeometry(.04, .04, .01, 16), M.ouro(), (rnd(k) - .5) * .32, .215 + rnd(k * 3) * .03, (rnd(k * 5) - .5) * .2, { r: [(rnd(k * 7) - .5) * .8, 0, (rnd(k * 9) - .5) * .8], sombra: false });
    const T = poe3(G, bloco(.42, .03, .3, .01), mat('madeira', '#5a3420'), 0, .24, -.15, { r: [-1.2, 0, 0] }); T.position.set(0, .24, -.16); }
  { const x = .95, z = -.1; poe3(g, new THREE.CylinderGeometry(.015, .02, .42, 10), M.ouro(), x, .83, z); poe3(g, new THREE.CylinderGeometry(.01, .01, .44, 8), M.ouro(), x, 1.04, z, { r: [0, 0, Math.PI / 2 + .06] });
    for (const s of [-1, 1]) { poe3(g, new THREE.CylinderGeometry(.002, .002, .16, 4), mat('liso', '#5a4a30'), x + s * .21, .96 + s * -.013, z); poe3(g, M.torno([[0, 0], [.08, .01], [.09, .03], [0, .02]], 20), M.ouro(), x + s * .21, .86 - s * .013, z); } }
  poe3(g, new THREE.CylinderGeometry(.035, .035, .34, 14), mat('liso', '#ece0c0'), .2, .66, -.25, { r: [0, .4, Math.PI / 2] });
  M.toldo(g, MESA_P[0] + .1, 2.85, MESA_P[1] - .4, 2.8, 1.6, '#b03a30', '#f0d8a8', 0); for (const s of [-1, 1]) { poe3(g, new THREE.CylinderGeometry(.05, .05, 2.85, 10), md, MESA_P[0] + .1 + s * 1.2, 1.42, MESA_P[1] - 1.0); aresta('posto', MESA_P[0] + .1 + s * 1.2, MESA_P[1] - 1.0, .05, 0, 2.85, 'poste do toldo'); }
  // atrás da mesa: um banco com sacos e jarros (o que ele recolheu)
  poe3(g, bloco(2.4, .42, .5, .03), bl2, .2, 0, -2.4); M.saco(g, -.6, -2.35, .9, .42); M.saco(g, -.05, -2.4, .8, .42); M.vaso(g, .8, -2.4, .7, '#b8683c', .42); M.vaso(g, 1.25, -2.35, .55, '#a8583a', .42);
  // perto da câmera e dos lados: jarros grandes, sacos, um caixote com tâmaras
  M.vaso(g, -1.9, 2.4, 1.4, '#b06a3a'); M.vaso(g, -2.4, 2.0, 1.0, '#c88850'); M.saco(g, 2.1, 2.6, 1.1); M.caixote(g, 2.6, 1.6, .8, .5, .6, .3);
  for (let k = 0; k < 16; k++) poe3(g, new THREE.SphereGeometry(.05, 10, 8), mat('liso', k % 2 ? '#6a2a18' : '#7a3a1c', { roughness: .45 }), 2.6 + (rnd(k) - .5) * .6, .52, 1.6 + (rnd(k * 3) - .5) * .4, { sombra: false });
  palma(g, 'posto', 4.6, -3.6, 6.4, 1); palma(g, 'posto', 6.8, -9.5, 8, 2); palma(g, 'posto', -11, -10, 8.6, 3); palma(g, 'posto', 2.4, -10.5, 7.4, 4); palma(g, 'posto', -9.5, -2.8, 5.6, 5);
  for (const [x, z, r, h, i] of [[-45, -75, 55, 20, 1], [42, -80, 60, 24, 2], [0, -95, 70, 18, 3]]) M.colina(g, x, z, r, h, '#b8906c', i); }

// — RUA de Jericó: a rua de lajes entre casas de adobe com palmeiras, e a FIGUEIRA-BRAVA (sicômoro) do lado de lá da rua —
const rua = M.lugar('rua');
const TR = [6.0, -2.6];                         // o pé da figueira
const GALHO = [[5.95, 1.8, -2.45], [5.35, 1.98, -1.95], [4.25, 2.04, -1.5]], GR = .16;   // o galho baixo onde Zaqueu pisa
const ZG = [4.55, -1.48];                       // onde Zaqueu fica em pé no galho (logo à frente do eixo)
const PEGA = [4.82, 2.99, -1.56];               // onde a mão direita dele segura o galho de cima
const curvaG = new THREE.CatmullRomCurve3(GALHO.map(p => V3(...p)));
const topoGalho = x => { let best = null; for (let i = 0; i <= 200; i++) { const q = curvaG.getPoint(i / 200); if (!best || Math.abs(q.x - x) < Math.abs(best.x - x)) best = q; } return best.y + GR; };
const YG = topoGalho(ZG[0]);                    // a altura do pé dele no galho
{ const g = rua, lj = mat('lajes', '#c8ab84'), terra = mat('estuque', '#c09a70', { metros: 3 });
  poe3(g, bloco(90, .2, 70, .02), terra, 0, -.21, -5); poe3(g, bloco(90, .02, 7.2, .01), lj, 0, -.008, .6);
  const cs = ['#e2c69a', '#d6b88c', '#e8d2aa', '#cfae84', '#dcc096'];
  for (let k = 0; k < 9; k++) { const x = -19 + k * 4.6 + (rnd(k) - .5) * .8, w = 3.8 + rnd(k * 3) * 1.0; if (Math.abs(x - TR[0]) < 2.6) continue; M.casa3(g, x, -8.6, w, 3.2 + rnd(k * 7) * 2.4, 4, { cor: cs[k % 5], i: k + 3, acesa: false, cupula: k % 4 === 1, escada: k % 3 === 2, lados: false }); }
  for (let k = 0; k < 14; k++) M.casa3(g, -26 + k * 4.2, -15 - (k % 2) * 3, 3.6, 4 + rnd(k * 5) * 4, 3.6, { y: .4 + (k % 2) * .6, cor: cs[k % 5], i: k + 30, acesa: false, lados: false, cupula: k % 3 === 0 });
  for (let k = 0; k < 9; k++) M.casa3(g, -18 + k * 4.8, 10.5, 4.2, 3 + rnd(k * 11) * 2.5, 4, { r: Math.PI, cor: cs[(k + 2) % 5], i: k + 60, acesa: false, lados: false });
  // mureta baixa diante das casas (com vãos), jarros e cestos
  for (const [x0, x1] of [[-21, -4.2], [-2.6, 3.6], [8.6, 22]]) poe3(g, bloco(x1 - x0, .55, .4, .03), mat('blocos', '#bfa078'), (x0 + x1) / 2, 0, -5.4);
  for (const [x, s, c] of [[-3.0, 1.1, '#b8683c'], [-3.6, .8, '#c88850'], [9.2, 1.2, '#a8583a'], [-9.5, 1, '#b8683c']]) M.vaso(g, x, -4.8, s, c);
  M.saco(g, 2.6, -4.8, 1); M.caixote(g, 10.4, -4.7, .8, .5, .6, .2);
  palma(g, 'rua', -8.8, -6.2, 6.6, 1); palma(g, 'rua', 11.6, -6.0, 7, 3); palma(g, 'rua', 15.5, -6.6, 8, 4); palma(g, 'rua', -14, -6.3, 7.4, 5); palma(g, 'rua', 1.2, 7.4, 7, 6); palma(g, 'rua', 9.5, 7.6, 6.4, 7);
  // perto da câmera (do lado de cá da rua): cestos de tâmaras, jarros
  for (const [x, z] of [[-.8, 4.6], [3.0, 4.9], [8.2, 4.4]]) { M.vaso(g, x, z, 1.1, '#b06a3a'); M.saco(g, x + .55, z + .1, .9); }
  // na beira de cá da rua, perto das câmeras: cestos, jarros e um caixote (o primeiro plano)
  for (const [x, z, s] of [[-6.5, 3.4, 1.1], [-3.7, 3.6, .9], [2.75, 2.15, 1.0], [5.75, 1.7, .85]]) M.vaso(g, x, z, s, '#a8603a'); M.saco(g, -6.0, 3.7, 1.0); M.saco(g, 3.2, 2.45, .9); M.caixote(g, 6.2, 2.1, .8, .5, .6, .4);
  for (const [x, z, r, h, i] of [[-50, -70, 50, 22, 1], [40, -78, 64, 26, 2], [-5, -95, 70, 20, 3]]) M.colina(g, x, z, r, h, '#b48a68', i);
  // A FIGUEIRA-BRAVA: tronco grosso e curto, galhos baixos e abertos, copa larga para a direita e para o alto
  const casca = mat('estuque', '#8e8064', { metros: 1.1, bumpScale: 4 });
  poe3(g, M.torno([[0, 0], [.62, 0], [.5, .2], [.42, .7], [.38, 1.4], [.4, 1.9], [.34, 2.35], [0, 2.4]], 36), casca, TR[0], 0, TR[1]); aresta('rua', TR[0], TR[1], .45, 0, 2.4, 'tronco da figueira');
  for (let k = 0; k < 5; k++) { const a = k * 1.3 + .4; poe3(g, tubo([[TR[0] + Math.cos(a) * .3, .25, TR[1] + Math.sin(a) * .3], [TR[0] + Math.cos(a) * .75, .02, TR[1] + Math.sin(a) * .75]], .09, 8), casca); }   // raízes
  poe3(g, tubo(GALHO, GR), casca); poe3(g, tubo([GALHO[2], [4.14, 2.07, -1.46]], .1, 8), casca);   // (r1) a ponta do galho baixo também cabe no quadro do plano 06
  poe3(g, tubo([[5.95, 2.0, -2.45], [5.4, 2.6, -2.3], [4.95, 2.95, -1.8], PEGA, [4.92, 3.5, -1.95], [5.6, 4.1, -2.4], [6.2, 4.2, -2.7]], .1, 80), casca);   // o galho de cima vem por trás (mas a cabeça de quem sobe ou desce passa por trás dele uns 6 quadros)
  poe3(g, tubo([[6.1, 2.2, -2.6], [6.4, 3.3, -2.85], [6.6, 4.2, -3.0]], .2), casca); poe3(g, tubo([[6.0, 2.2, -2.7], [6.2, 3.5, -3.2], [6.4, 4.4, -3.2]], .18), casca);
  poe3(g, tubo([[6.1, 2.1, -2.5], [6.5, 2.8, -2.2], [6.7, 3.2, -2.1]], .14), casca);
  for (const [y, a] of [[.75, -.4], [1.35, .3]]) poe3(g, tubo([[TR[0] - .3, y, TR[1] + .2], [TR[0] - .52 + a * .1, y + .06, TR[1] + .45]], .055, 6), casca);   // tocos onde o pé apoia
  // a copa (r1): baixa e compacta, sobre o tronco e à direita do galho baixo: cabe INTEIRA no quadro com Zaqueu a 25% (regra 182); nunca atrás da cabeça de quem pisa no galho
  [[6.7, 3.8, -3.0, .6], [7.2, 3.6, -2.8, .6], [6.9, 4.4, -3.1, .55], [7.4, 4.3, -3.0, .45], [6.3, 4.4, -3.3, .4]].forEach(([x, y, z, r], k) => tufo(g, 'rua', x, y, z, r, k, ['#4f7a26', '#5e8a2e', '#41691f']));
  for (let k = 0; k < 30; k++) poe3(g, new THREE.SphereGeometry(.035, 8, 6), mat('liso', k % 2 ? '#c8783a' : '#a8582a', { roughness: .5 }), TR[0] + (rnd(k) - .5) * .5, 1.6 + rnd(k * 3) * .9, TR[1] + .3 + rnd(k * 5) * .12, { sombra: false }); }   // os figos no tronco

// — CASA de Zaqueu: a frente na rua (muro alto com o portão em arco, as folhas abertas) e o PÁTIO a céu aberto (a mesa baixa comprida com pão,
//   frutas, o jarro e o baú; dois bancos de pedra de costas para o muro da frente; a bacia de água; vasos). O portão fica de lado (x = GX),
//   para que atrás das cabeças de quem está à mesa fique só o muro na sombra.
const casa = M.lugar('casa');
const GX = -2.6;                                 // o portão (no muro da frente, z = 1,5 a 2,1)
const MESA = [.12, -.95], YM = .3, MW = 2.5;      // a mesa baixa do pátio (tampo a 0,30 m: come-se sentado em banco baixo), entre a câmera e os bancos
const BJ = [-.45, -.25], BZ = [.75, -.25];        // onde Jesus e Zaqueu se sentam (na beira de cada banco, do lado da mesa)
const P5 = [1.95, -.55], P3 = [2.2, 1.0];
const P5F = [.12, 1.15], P3F = [1.8, 1.15], BJF = [-.62, -.25];      // (r3) no fim, os dois ficam do lado dos bancos, atrás de Zaqueu e de Jesus, junto do muro
const FORA = { p4: [-6.37, 4.85], p2: [-4.67, 4.96], p1: [-5.48, 4.79] };   // onde os três cochicham (13/14) e se calam (21), na rua, diante do portão
{ const g = casa, est = mat('estuque', '#e8d2aa'), est2 = mat('estuque', '#d8bc90'), md = mat('madeira', '#6e4a2c'), pd = mat('blocos', '#c8a878');
  poe3(g, bloco(80, .2, 60, .02), mat('lajes', '#c4a67e'), 0, -.2, 4); poe3(g, bloco(9.6, .02, 7.6, .005), mat('lajes', '#d6b890', { metros: 2.2 }), 0, .004, -2.2);
  poe3(g, parede(10.4, 3.6, .5, [], .05), est, 0, 0, -5.8); for (const s of [-1, 1]) poe3(g, bloco(.5, 3.6, 8.2, .05), est, s * 5.0, 0, -2.0);
  poe3(g, parede(10.4, 3.6, .6, [{ x: GX, y: 0, w: 2.3, h: 3.0, arco: true }], .05), est2, 0, 0, 2.1); poe3(g, bloco(10.9, .26, .9, .04), pd, 0, 3.6, 1.8); poe3(g, bloco(10.9, .26, .8, .04), pd, 0, 3.6, -6.05);
  for (const s of [-1, 1]) { poe3(g, bloco(1.12, 2.62, .08, .02), md, GX + s * 1.76, 0, 1.42); for (const y of [.5, 1.3, 2.1]) poe3(g, bloco(1.0, .07, .04, .01), mat('liso', '#4a3a30', { metalness: .6, roughness: .5 }), GX + s * 1.76, y, 1.36); aresta('casa', GX + s * 1.15, 1.8, .05, 0, 2.4, 'batente do portão'); }
  // por fora: janelas altas, banco de pedra, jarros, palmeiras; do outro lado da rua, casas
  for (const x of [.4, 3.0]) { poe3(g, new THREE.PlaneGeometry(.6, .9), mat('liso', '#2a1c14'), x, 2.45, 2.115, { sombra: false }); poe3(g, bloco(.84, .08, .22, .02), md, x, 1.95, 2.2); }
  poe3(g, bloco(1.8, .42, .45, .03), pd, 1.7, 0, 2.5); M.vaso(g, GX + 1.75, 2.55, 1.1, '#b8683c'); M.vaso(g, GX + 2.2, 2.8, .8, '#c88850'); M.saco(g, GX - 1.6, 2.6, .9);
  palma(g, 'casa', -9.0, 5.2, 7.2, 2);
  const cs = ['#e2c69a', '#d6b88c', '#e8d2aa', '#cfae84'];
  for (let k = 0; k < 7; k++) M.casa3(g, -15 + k * 5, 11.5, 4.4, 3 + rnd(k * 3) * 2.4, 4, { r: Math.PI, cor: cs[k % 4], i: k + 80, acesa: false, lados: false });
  M.casa3(g, -6.95, -1, 2.6, 3.6, 4.4, { cor: '#d6b88c', i: 98, acesa: false, lados: false });   // (r1) a casinha no vão ao lado da de Zaqueu (fachada na sombra)
  for (let k = 0; k < 8; k++) if (Math.abs(-16 + k * 4.6) > 7.2) M.casa3(g, -16 + k * 4.6, -1, 4.2, 3.4 + rnd(k * 5) * 2, 4.4, { cor: cs[(k + 1) % 4], i: k + 90, acesa: false, lados: false });
  for (let k = 0; k < 12; k++) M.casa3(g, -24 + k * 4.4, -12 - (k % 2) * 3, 3.8, 4 + rnd(k * 7) * 4, 3.6, { y: .3, cor: cs[k % 4], i: k + 100, acesa: false, lados: false, cupula: k % 3 === 1 });
  for (const [x, z, r, h, i] of [[-48, -72, 52, 22, 4], [44, -80, 62, 25, 5]]) M.colina(g, x, z, r, h, '#b48a68', i);
  // por dentro: nichos com jarros no muro do fundo, a escada para o terraço, o tapete
  for (const x of [-3.2, -1.2, 1.2, 3.2]) { poe3(g, new THREE.PlaneGeometry(.7, .9), mat('liso', '#7a5a3a'), x, 1.6, -5.79, { sombra: false }); M.vaso(g, x, -5.6, .5, '#a8583a', 1.15); poe3(g, bloco(.8, .06, .3, .02), md, x, 1.12, -5.65); }
  for (let k = 0; k < 9; k++) poe3(g, bloco(.9, (k + 1) * .36, .34, .03), est2, 4.3, 0, -4.9 + k * .34);
  // a porta da despensa (madeira escura, fechada) no muro da frente, por dentro
  poe3(g, bloco(1.3, 2.25, .08, .02), mat('madeira', '#4a2e1a'), 2.2, 0, 1.46); poe3(g, bloco(1.5, .14, .16, .02), mat('madeira', '#3a2414'), 2.2, 2.25, 1.44); for (const y of [.5, 1.2, 1.9]) poe3(g, bloco(1.2, .06, .03, .01), mat('liso', '#2a2420', { metalness: .6, roughness: .5 }), 2.2, y, 1.41);
  poe3(g, bloco(MW + .9, .015, 1.9, .005), mat('tapete', '#ffffff', { metros: 2.6 }), MESA[0], .026, MESA[1] + .35);
  // a mesa baixa comprida, os dois bancos, o pão, as frutas, o jarro, o baú aberto (do lado de Zaqueu)
  poe3(g, bloco(MW, .06, .8, .02), md, MESA[0], YM - .06, MESA[1]); for (const sx of [-1, 1]) for (const sz of [-1, 1]) poe3(g, bloco(.07, YM - .06, .07, .01), md, MESA[0] + sx * (MW / 2 - .08), 0, MESA[1] + sz * .33);
  for (const B0 of [BJ, BZ]) poe3(g, bloco(1.15, .25, .42, .03), pd, B0[0], 0, B0[1] + .23);
  for (const [x, z] of [[-.45, .1], [-.15, -.15]]) poe3(g, new THREE.SphereGeometry(.11, 20, 12), mat('liso', '#b87a3c', { roughness: .8 }), MESA[0] + x, YM + .035, MESA[1] + z, { s: [1, .42, 1] });
  for (const [x, z, c] of [[.25, MESA[1] + .15, '#7a2a4a'], [-.85, MESA[1] - .2, '#c8682a']]) { poe3(g, M.torno([[0, 0], [.1, 0], [.15, .06], [.16, .08], [0, .03]], 24), mat('estuque', '#b0703c', { metros: .5, bumpScale: 1 }), MESA[0] + x, YM, z);
    for (let k = 0; k < 9; k++) poe3(g, new THREE.SphereGeometry(.035, 10, 8), mat('liso', k % 3 ? c : '#5a7a2a', { roughness: .5 }), MESA[0] + x + (rnd(k) - .5) * .17, YM + .07 + rnd(k * 3) * .03, z + (rnd(k * 5) - .5) * .17, { sombra: false }); }
  M.vaso(g, MESA[0] - .1, MESA[1] + .2, .5, '#a8583a', YM);
  { const G = new THREE.Group(); G.position.set(MESA[0] + .8, YM, MESA[1] + .12); G.rotation.y = Math.PI + .25; g.add(G); poe3(G, bloco(.4, .2, .28, .02), mat('madeira', '#5a3420')); poe3(G, bloco(.42, .03, .3, .01), M.ouro(), 0, .18, 0);
    for (let k = 0; k < 22; k++) poe3(G, new THREE.CylinderGeometry(.038, .038, .01, 16), M.ouro(), (rnd(k + 40) - .5) * .3, .195 + rnd(k * 3 + 40) * .03, (rnd(k * 5 + 40) - .5) * .18, { r: [(rnd(k * 7) - .5) * .8, 0, (rnd(k * 9) - .5) * .8], sombra: false }); }
  // a bacia de água, vasos com plantas junto do muro da frente, jarros
  poe3(g, new THREE.CylinderGeometry(.16, .22, .55, 20), pd, -3.3, .275, -2.4); poe3(g, M.torno([[0, 0], [.2, 0], [.48, .18], [.52, .3], [.48, .31], [.44, .2], [0, .2]], 36), est2, -3.3, .55, -2.4);
  poe3(g, new THREE.CircleGeometry(.44, 36), mat('liso', '#4a7aa8', { roughness: .1, metalness: .2 }), -3.3, .8, -2.4, { r: [-Math.PI / 2, 0, 0], sombra: false });
  for (const [x, z] of [[-4.4, .9]]) M.vaso(g, x, z, 1.3, '#a8583a');   /* (r1) sem a planta no vaso: no plano final ela ficava atrás da cabeça de p2 */ M.vaso(g, 4.3, .9, 1.3, '#a8583a');
  for (const [x, z, s] of [[3.9, -1.6, 1.2], [4.2, -1.1, .8], [-3.9, .2, 1.1]]) M.vaso(g, x, z, s, '#b8683c'); M.saco(g, -4.2, -.9, 1); }

// ——— o que se move: as moedas que vão para a tigela da pobre, a tigela, a bolsa devolvida, a luz da salvação ———
const tigela = new THREE.Group(); casa.add(tigela);
poe3(tigela, M.torno([[0, 0], [.08, 0], [.15, .045], [.175, .1], [.16, .105], [.14, .06], [0, .02]], 28), mat('estuque', '#9a5a34', { metros: .5, bumpScale: 1 }));
const naTigela = []; for (let i = 0; i < 7; i++) naTigela.push(poe3(tigela, new THREE.CylinderGeometry(.034, .034, .01, 16), M.ouro(), (rnd(i * 3) - .5) * .12, .03 + i * .006, (rnd(i * 5) - .5) * .1, { r: [(rnd(i) - .5) * .5, 0, (rnd(i * 7) - .5) * .5], sombra: false }));
const voo = Array.from({ length: 7 }, (_, i) => poe3(casa, new THREE.CylinderGeometry(.036, .036, .011, 16), M.ouro(), 0, -9, 0, { sombra: false }));
const bolsa = new THREE.Group(); casa.add(bolsa); M.saco(bolsa, 0, 0, .3); poe3(bolsa, new THREE.TorusGeometry(.04, .008, 6, 16), mat('liso', '#7a2a2a'), 0, .19, 0, { r: [Math.PI / 2, 0, 0] });
const pocaTx = (() => { const c = canvas(256, 256), q = c.getContext('2d'), Gd = q.createRadialGradient(128, 128, 6, 128, 128, 128); Gd.addColorStop(0, 'rgba(255,240,190,.95)'); Gd.addColorStop(.55, 'rgba(255,226,160,.5)'); Gd.addColorStop(1, 'rgba(255,214,140,0)'); q.fillStyle = Gd; q.fillRect(0, 0, 256, 256); return tex(c); })();
const pocaGeo = new THREE.PlaneGeometry(1, 1); pocaGeo.rotateX(-Math.PI / 2);
const pocaZ = new THREE.Mesh(pocaGeo, new THREE.MeshBasicMaterial({ map: pocaTx, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, fog: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); casa.add(pocaZ);
const fachoZ = M.facho(casa, .36, .44, 18, '#fff2cc', 0);   // (r1) mais estreita: no plano final ninguém mais fica dentro da faixa dela
S.resets.push(() => { tigela.visible = false; naTigela.forEach(m => m.visible = false); voo.forEach(m => m.visible = false); bolsa.visible = false; pocaZ.visible = false; pocaZ.material.opacity = 0; fachoZ.visible = false; LUGAR = ''; COPA.teste = []; ARESTAS.teste = []; ARESTAS.din = []; LEV = null; GALHO_PE = null; });
let LEV = null, GALHO_PE = null;   // (regras próprias) a subida da cabeça no "se levanta"; o pé de Zaqueu no galho

// ═════════ LUZ ═════════
const TARDE = { top: '#3a74ec', mei: '#7cb4ff', hor: '#b8dcff', hs: '#ffe0c8', hg: '#8a6048', hi: 1.0, kc: '#ffd8a8', ki: 4.0, sol: [-7, 10, -8], fog: '#f0c8a0', fn: 34, ff: 170, luz: '#fff4e6', exp: 1.0, ext: 14 };
const RUA_C = { ...TARDE, sol: [-5, 11, -8], exp: .78 };   // a rua de lajes ao sol: um pouco menos de exposição, para casar com o posto e a casa
const POSTO_C = { ...TARDE, sol: [-4, 10, -8], exp: 1.45, hi: 1.2 };   // no posto o sol vem de trás e do alto: a sombra das pessoas cai para a frente, à vista; a muralha fica na meia-sombra
const CASA_T = { ...TARDE, sol: [2, 20, 5], ki: 3.8, hi: 1.35, exp: 1.12 };
const CASA_FORA = { ...TARDE, sol: [-6, 10, -7] };   // na rua, diante da casa: o sol vem de trás do muro (a fachada fica na sombra)
const CASA_F = { ...CASA_T, kc: '#ffc890', ki: 3.5, sol: [3, 18, 6], hs: '#ffdcc4' };   // o fim da tarde no pátio (o mesmo céu: só a luz esquenta)
let L;
const G = (k, x, z, p, y = 0) => {
  if (k === 'zaqueu') S.esc.zaqueu = ZE; pessoa(k, x, z, { e: 'serenoN', blink: B(S.t, k.length * 7 + x * 3), look: 0, semSombra: true, ...SOLTO_O, ...p }, L, y);
  if (!p.semContato) M.contatoEm(x, p.yc ?? y, z, .95 * (k === 'zaqueu' ? ZE : 1) * (p.sentado ? 1.25 : 1), .6); };
const lugarCard = (k, x, z, y = 0) => { if (k === 'zaqueu') S.esc.zaqueu = ZE; poe(k, x, z, y); };
// a mão num ponto do mundo (o cartão já posto no lugar e virado para a câmera)
const maoEmW = (k, sd, x, z, Wp, y = 0) => { lugarCard(k, x, z, y); return maoNo(k, sd, Wp); };
const SENTA = 220;   // banco baixo (0,25 m): o corpo desce 220 no cartão
const ESPIA = { ...SOLTO_O, ...ikG(-1, 238, 525), ...ikG(1, 362, 525) };   // as mãos no peito, cada uma do seu lado, na ponta dos pés
const ABRE_Z = { ...ikG(-1, 95, 540), ...ikG(1, 505, 540), concha: true };   // "recebe": os braços se abrem, palmas para cima
const CHAMA_J = { ...SOLTO_O, ...ikG(1, 505, 505), concha: 'd' };              // Jesus chama: a mão direita estendida para o alto do galho, palma para cima
const MOSTRA_C = { ...SOLTO_O, ...ikG(1, 462, 538), concha: 'd' };             // a palma aberta, estendida para a casa
const DA_D = { ...SOLTO_O, ...ikG(1, 505, 560) };                              // Zaqueu estende a mão direita com a bolsa
const DA_E = { ...SOLTO_O, ...ikG(-1, 95, 560) };                              // ... ou a esquerda
// Zaqueu em pé no galho, a mão direita no galho de cima
const GALHO_M = ikRamo(1, 470, 500, -1);   // a mão direita no galho de cima, ao lado do ombro (o cotovelo para baixo)
const maoTronco = (x, z, y, W) => { lugarCard('zaqueu', x, z, y); const [u, v] = uvVis('zaqueu', W); return ikRamo(1, u, v, -1); };
const zGalho = p => { const y = YG + (S.teste === 'pesSoltos' ? .04 : 0), arms = GALHO_M; G('zaqueu', ZG[0], ZG[1], { semContato: true, ...p, ...arms }, y); GALHO_PE = true; };
const passoAte = (t, f, t0, t1) => { if (t < t0 || t > t1) return {}; const n = Math.max(1, Math.round((t1 - t0) * f / Math.PI)), w = (t - t0) * n * Math.PI / (t1 - t0); return { walk: w, bob: -Math.abs(Math.sin(w)) * .012 }; };   // (r1) o andar começa e para com as pernas juntas (sin = 0 nas duas pontas): as pernas não saltam
const tPara = P('para') + .2, jk = t => clamp((t - P('quando')) / (tPara - P('quando'))), JX = t => lerp(3.75, 4.15, jk(t)), JZ = t => lerp(.85, -.35, jk(t));   // Jesus vem pela rua, na diagonal, até parar debaixo do galho
// a mão sobe para o cochicho por um arco por fora (longe do ombro: nunca "ombro em T"), até a concha ao lado da boca
const ARCO_C = [[415, 565], [468, 450], [462, 378], [418, 360]];   // (r1e) o começo do arco junto do corpo: a mão não passa rente à mão de quem está ao lado
const sobeCochicho = k => { if (k < .25) return reta(SOLTO_O, { ...SOLTO_O, ...ikRamo(1, 415, 565, -1) }, k / .25); const n = ARCO_C.length - 1, f = Math.min(n - 1e-9, (k - .25) / .75 * n), i = Math.floor(f), u = f - i;
  return { ...SOLTO_O, ...ikRamo(1, lerp(ARCO_C[i][0], ARCO_C[i + 1][0], u), lerp(ARCO_C[i][1], ARCO_C[i + 1][1], u), -1) }; };
// "receber": a mão direita sobe por fora e se abre em concha, palma para cima, à frente do peito (o cotovelo junto do corpo: nem mão no quadril, nem antebraços em X)
const CAM_D = [[421, 690], [505, 600], [470, 560], [450, 545]], MAO_P3 = [450, 545];
const polyl = (pts, k) => { const n = pts.length - 1, f = Math.min(n - 1e-9, clamp(k) * n), i = Math.floor(f), u = f - i; return [lerp(pts[i][0], pts[i + 1][0], u), lerp(pts[i][1], pts[i + 1][1], u)]; };
const recebe = k => k <= 0 ? { ...SOLTO_O } : { ...SOLTO_O, ...ikRamo(1, ...polyl(CAM_D, k), -1), ...(k > .6 ? { concha: 'd' } : {}) };
const ESP = { p2: [-.85, -1.9], p4: [.65, -1.9], p1: [-2.6, -1.6] }, ZB = [-.1, -2.5];   // o povo na beira da rua e Zaqueu atrás deles
const espectadores = (t, a) => { G('p2', ...ESP.p2, { e: 'alegre', look: -.7 }); G('p4', ...ESP.p4, { e: 'maravilha', look: -.7, ...gesto(PEITO_I, 1) }); G('p1', ...ESP.p1, { e: 'alegre', look: -.6 }); };
const topoTela = (x, z, s, sd, sdv = SENTA) => proj(x, (850 - sdv * sd) * .002 * s, z)[1];
// caso de teste 'levantaPouco': o banco mais alto, com a subida da cabeça a 14,9% da tela (logo abaixo do limite de 15% da regra 63)
const SENTA_LEV = () => { if (S.teste !== 'levantaPouco') return SENTA; let lo = 0, hi = SENTA; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2, r = (topoTela(BZ[0], BZ[1], ZE, 0, m) - topoTela(BZ[0], BZ[1], ZE, 1, m)) / 2; if (r < .149) lo = m; else hi = m; } return (lo + hi) / 2; };
// a luz da salvação: vem do alto, de fora do quadro, contínua até a poça no chão, sobre Zaqueu
function luzZ(o) { if (o <= .001) return; const x = BZ[0] + (S.teste === 'colunaBorda' ? COLX_T : 0), z = BZ[1]; fachoZ.visible = true; fachoZ.material.opacity = .2 * o; fachoZ.position.set(x, 9, z);
  pocaZ.visible = true; pocaZ.material.opacity = .8 * o; pocaZ.position.set(x, .035, z); pocaZ.scale.set(1.3, 1, 1.1); M.holofote([x, 12, z], [x, 0, z], '#fff0c8', 320 * o, .06, .5);
  S.perdao = { quem: 'zaqueu', C: { G: fachoZ, o }, outro: 'jesus' }; }
let COLX_T = 0;
// as moedas da tigela e a bolsa (presas ao tempo: nada acumula entre quadros)
function tigelaP5(t, sd = 0, Q = P5) { lugarCard('p5', Q[0], Q[1]); const C = frente(poseCartao('p5', 300, 540), .16); tigela.visible = true; tigela.position.set(C.x, C.y - .06, C.z);
  const ch = P('dar') + .1; naTigela.forEach((m, i) => { m.visible = t >= ch + i * .12 + .8; }); return C; }
function p3Concha(Q = P3) { lugarCard('p3', Q[0], Q[1]); return frente(poseCartao('p3', MAO_P3[0], MAO_P3[1] - 8), .1); }

const desenha = TL.planos([
  // ——— 1. Zaqueu, o cobrador rico ———
  { ate: ['e', 1], cena: '01 zaqueu no posto', foco: ['zaqueu'], alt: .30, fn: (t, { a, b }) => { mostra('posto'); L = M.clima(POSTO_C, [0, 0, 0]);
    camMove(t, a, b, [.89, 1.44, 4.38], [.45, 1.3, 3.0], [.12, .82, -.62], [.12, .95, -.7], 41.7, 44);
    const k = ease(t, P('rico') - .4, P('rico') + .05), conta = { ...SOLTO_O, ...ikG(1, 400, 545) }, ergue = { ...SOLTO_O, ...ikG(1, 445, 520) };
    G('zaqueu', .12, -.72, { e: t < P('rico') - .45 ? 'serenoN' : 'alegre', look: .35 * (1 - ease(t, P('rico') - .75, P('rico') - .3)), queixo: .35 * (1 - k), ...reta(conta, ergue, k), moedas: 'd', bolsaCinto: true }); } },
  { ate: 'jesus', cena: '02 olham torto', foco: ['zaqueu', 'p2'], alt: .25, fn: (t, { a, b }) => { mostra('posto'); L = M.clima(POSTO_C, [0, 0, 0]);
    camAt([2.6, 1.1, 1.2], [-1.5, .92, -1.3], 47.3); const u = (t - a) / (b - a);   // (r1) o fundo atrás da cabeça de Zaqueu mais escuro que o rosto
    G('zaqueu', .12, -.72, { e: 'abatido', look: -.6, bolsaCinto: true, ...SOLTO_O, ...ikG(1, 445, 520), moedas: 'd' });
    G('p2', lerp(-4.34, -3.58, u), lerp(-2.28, -1.90, u), { ...passo(t, 7), e: 'firme', look: .7 });   // (r3) o caminho dos dois passa mais longe do poste do toldo: nada cobre o rosto de p2
    G('p4', lerp(-6.14, -5.32, u), lerp(-2.11, -1.80, u), { ...passo(t, 7, 2), e: 'firme', look: .7, cruza: true }); } },
  // ——— 2. Jesus atravessa Jericó; Zaqueu não consegue ver ———
  { ate: ['e', 2], cena: '03 jesus atravessa', foco: ['jesus'], alt: .25, fn: (t, { a, b }) => { mostra('rua'); L = M.clima(RUA_C, [-5, 0, 0]);
    const u = (t - a) / (b - a), x = lerp(-5.85, -4.3, u);
    if (S.teste === 'cabecasEncostadas') { const CZ = 6.3, CX = -5.1; camAt([CX, 4.0, CZ], [CX, .9, .1], 44); G('jesus', x, .1, { ...passo(t, 6.5), e: 'serenoN', look: .2 });   // (teste) as posições reprovadas na r1
      [['d1', 0, -1.3, .4], ['d2', .05, -2.6, 1.3], ['p3', -.05, -3.8, 2.2]].forEach(([k, o, z, f]) => G(k, CX + (x + o - CX) * (CZ - z) / (CZ - .1), z, { ...passo(t, 6.5, f), e: 'alegre', look: .3 })); return; }
    camAt([x + .1, 4.0, 6.3], [x + .1, .9, .1], 44);   // (r1) a câmera acompanha o passo (1,55 m no plano)
    G('jesus', x, .1, { ...passo(t, 6.5), e: 'serenoN', look: .2 });
    // a multidão colada: dos dois lados e logo atrás dele, espalhada de lado (r1: nenhuma cabeça encostada em outra, regra 195)
    [['d1', .9, -.9, .4], ['d2', -.85, -1.9, 1.3], ['p3', 1.53, -3.19, 2.2]].forEach(([k, o, z, f]) => G(k, x + o, z, { ...passo(t, 6.5, f), e: 'alegre', look: .3 }));
  } },
  { ate: ['ai', 1], cena: '04 querendo ver', foco: ['zaqueu'], alt: .25, fn: (t, { a, b }) => { mostra('rua'); L = M.clima(RUA_C, [0, 0, -2]);
    camMove(t, a, b, [-.1, 1.45, 3.45], [-.1, 1.75, 3.2], [-.1, 1.1, -2.0], [-.1, 1.0, -2.1], 46); const nk = ease(t, P('nada') - .1, P('nada') + .35), pulo = (1 - nk) * .14 * Math.abs(Math.sin((t - a) * 5.2)), dx = (1 - nk) * .06 * Math.sin((t - a) * 2.1);
    G('zaqueu', ZB[0] + dx, ZB[1], { e: t < F('nada') + .35 ? 'confuso' : 'abatido', look: lerp(.6 * Math.sin((t - a) * 2.1), -.4, nk), ...ESPIA, yc: 0 }, pulo); espectadores(t, a); } },
  { ate: ['e', 6], cena: '05 sai correndo', foco: ['zaqueu'], alt: .25, fn: (t, { a, b }) => { mostra('rua'); L = M.clima(RUA_C, [3, 0, -1]);
    camAt([3.5, 1.35, 4.9], [3.5, .85, -.9], 46); const x = lerp(2.65, 4.2, clamp((t - a) / (b - a))), sw = Math.sin(t * 10);
    G('zaqueu', x, -.9, { ...corre(t, 10), armL: .05 + .4 * sw, bendL: -.6, armR: .05 - .4 * sw, bendR: -.6, e: 'firme', look: .5 }); } },
  { ate: 'quando', cena: '06 sobe na figueira', foco: ['zaqueu'], alt: .25, fn: (t, { a, b }) => { mostra('rua'); L = M.clima(RUA_C, [5, 0, -1.5]);
    camAt([3.15, 1.7, 3.99], [5.67, 1.67, -1.87], 46.32);   // (r1) a figueira inteira (copa, tronco e galhos) com Zaqueu subindo, desde o primeiro quadro
    const c = ease(t, P('sobe') - .3, F('brava') - .15), y = YG * c, q = ease(c, .72, 1), x = lerp(5.1, ZG[0], q), z = lerp(-1.75, ZG[1], q);
    if (c >= 1) { zGalho({ e: 'alegre', look: -.3 }); return; }
    NO_TRONCO = c > 0; const mao = V3(5.66, y + .85, -2.32).lerp(V3(...PEGA), ease(c, .7, 1)), arms = maoTronco(x, z, y, mao);
    G('zaqueu', x, z, { e: 'firme', look: .3, ...SOLTO_O, ...arms, semContato: c > .02 }, y); } },
  // ——— 3. Jesus para debaixo da figueira e chama ———
  { ate: ['ele', 5], cena: '07 jesus chega embaixo', foco: ['jesus', 'zaqueu'], alt: .25, fn: (t, { a, b }) => { mostra('rua'); L = M.clima(RUA_C, [4, 0, -1]);
    camMove(t, a, b, [3.42, 1.79, 4.64], [3.5, 1.8, 4.5], [4.26, 1.8, -.92], [4.3, 1.82, -.92], 41.6); const anda = t < tPara;
    G('jesus', JX(t), JZ(t), { ...passoAte(t, 6.5, P('quando'), tPara), e: 'serenoN', look: .3 }); zGalho({ e: 'maravilha', look: -.5, queixo: .3 }); } },
  { ate: ['zaqueu', 3], cena: '08 para e olha pra cima', foco: ['jesus', 'zaqueu'], alt: .25, fn: (t, { a, b }) => { mostra('rua'); L = M.clima(RUA_C, [4, 0, -1]);
    camAt([4.07, 1.65, 2.68], [4.54, 1.65, -.57], 60.58); /* (r1) de frente e na altura dos olhos: a copa não fica atrás da cabeça de Zaqueu */ const anda = t < tPara, ci = ease(t, P('olha', 2) - .15, P('olha', 2) + .35), mk = ease(t, P('manda') - .25, P('manda') + .2);
    G('jesus', JX(t), JZ(t), { ...passoAte(t, 6.5, P('quando'), tPara), e: 'serenoN', cima: ci, look: .25 * ci, ...gesto(CHAMA_J, mk) }); if (ci >= 1) S.cima.push('jesus');
    zGalho({ e: 'maravilha', look: -.5, queixo: .3 }); } },
  { ate: ['hoje', 1], cena: '09 desce depressa', foco: ['jesus', 'zaqueu'], alt: .25, fn: (t, { a, b }) => { mostra('rua'); L = M.clima(RUA_C, [4, 0, -1]);
    camAt([5.6, 1.0, 2.75], [4.2, 2.0, -.9], 54);
    G('jesus', JX(t), JZ(t), { e: fala(t, a, F('depressa'), 'falaAlegre', 'alegre'), cima: 1, look: .25, ...gesto(CHAMA_J, 1) }); S.cima.push('jesus'); S.falam.push('jesus');
    zGalho({ e: 'maravilha', look: -.4, queixo: .3 }); } },
  { ate: ['o', 3], cena: '10 hoje na tua casa', foco: ['zaqueu'], alt: .40, fn: (t, { a, b }) => { mostra('rua'); L = M.clima(RUA_C, [4, 0, -1]);
    camMove(t, a, b, [4.1, 2.45, 1.85], [4.2, 2.5, 1.55], [4.55, 2.85, -1.48], [4.55, 2.85, -1.48], 44); const pk = ease(t, P('tua') - .35, P('tua') + .05);
    zGalho({ e: t < P('ficar') - .2 ? 'maravilha' : 'alegre', look: -.3, ...gesto(PEITO_I, pk) }); } },
  // ——— 4. Desce depressa e recebe Jesus com alegria ———
  { ate: ['e', 8], cena: '11 desce rapidao', foco: ['zaqueu'], alt: .25, fn: (t, { a, b }) => { mostra('rua'); L = M.clima(RUA_C, [4, 0, -1]);
    camAt([4.3, 1.6, 3.1], [4.55, 1.66, -1.11], 52.8);   /* (r1e) um pouco à direita: a cabeça de Zaqueu descendo não encosta na de Jesus */ const T0 = P('desce', 2) - .05, c = ease(t, T0, T0 + .7), land = T0 + .7, w = clamp((t - land - .05) / .8);
    G('jesus', JX(t), JZ(t), { e: 'alegre', look: .4 });
    if (t < T0) { zGalho({ e: 'alegre', look: -.4 }); return; }
    if (c < 1) { NO_TRONCO = c > 0; const q = ease(c, 0, .3), y = YG * (1 - c), x = lerp(ZG[0], 5.1, q), z = lerp(ZG[1], -1.75, q), arms = reta(GALHO_M, maoTronco(x, z, y, V3(5.66, y + .85, -2.32)), ease(c, 0, .3));
      G('zaqueu', x, z, { e: 'alegre', look: -.4, ...SOLTO_O, ...arms, semContato: c < .98 }, y); return; }
    const x = lerp(5.1, 5.0, w), z = lerp(-1.75, -.8, w), pulo = w >= 1 ? .1 * Math.abs(Math.sin((t - land - .85) * 6)) : 0, solta = reta(maoTronco(5.1, -1.75, 0, V3(5.66, .85, -2.32)), SOLTO_O, ease(t, land, land + .35));
    G('zaqueu', x, z, { ...SOLTO_O, ...solta, ...passoAte(t, 8, land + .05, land + .85), e: 'alegre', look: lerp(-.4, -.5, w), yc: 0 }, pulo); } },
  { ate: ['so', 2], cena: '12 recebe com alegria', foco: ['zaqueu', 'jesus'], alt: .25, fn: (t, { a, b }) => { mostra('casa'); L = M.clima(CASA_FORA, [GX, 0, 2]);
    camAt([GX - 1.09, 1.54, 7.53], [GX + .95, 1.23, 2.66], 49); const ab = ease(t, P('recebe') - .25, P('recebe') + .25), w = clamp((t - a + .2) / (P('alegria') - .1 - a + .2));
    G('zaqueu', GX + .5, 2.45, { e: 'alegre', look: .5, ...gesto(ABRE_Z, ab) });
    G('jesus', lerp(GX + 1.2, GX + 1.15, w), lerp(3.6, 2.75, w), { ...passoAte(t, 6.5, a - .2, P('alegria') - .1), e: 'alegre', look: -.4 }); } },
  // ——— 5. O povo cochicha ———
  { ate: 'serio', cena: '13 o povo cochicha', foco: ['p1', 'p2', 'p4'], alt: .25, fn: (t, { a, b }) => { mostra('casa'); L = M.clima(CASA_FORA, [GX, 0, 2]);
    camAt([-7.93, 1.71, 8.48], [-5.14, 1.01, 3.94], 62.18); /* (r1) um pouco mais aberta: os três inteiros, sem cabeças encostadas */ const ck = ease(t, P('cochichar') - .4, P('cochichar') + .05);
    G('p4', -6.37, 4.85, { e: 'firme', look: .6, cruza: true }); G('p2', -4.67, 4.96, { e: 'confuso', look: lerp(.5, -.5, ck) });
    G('p1', -5.48, 4.79, { e: 'confuso', look: .6, ...(ck < 1 ? { ...sobeCochicho(ck), bracoFrente: ck > .6 ? 'd' : undefined } : { cochicha: true }) }); } },
  { ate: ['ai', 2], cena: '14 casa de pecador', foco: ['p2', 'p1'], alt: .30, fn: (t, { a, b }) => { mostra('casa'); L = M.clima(CASA_FORA, [GX, 0, 2]);
    camAt([-5.5, 1.5, 9.2], [-5.5, 1.2, 4.87], 62);   /* (r1e) de frente (do meio da rua, antes das casas do outro lado): os três inteiros, p1 e p2 a ≥ 32% */
    G('p2', -4.67, 4.96, { e: fala(t, P('serio'), F('pecador'), 'falaConfuso', 'confuso'), look: .5, ...gesto(MOSTRA_C, ease(t, P('casa', 2) - .3, P('casa', 2) + .1)) }); S.falam.push('p2');
    G('p1', -5.48, 4.79, { e: 'confuso', look: .6, cochicha: true }); G('p4', -6.37, 4.85, { e: 'firme', look: .6, cruza: true }); } },
  // ——— 6. No pátio: Zaqueu se levanta e promete ———
  { ate: 'senhor', cena: '15 zaqueu se levanta', foco: ['zaqueu'], alt: .40, fn: (t, { a, b }) => { mostra('casa'); L = M.clima(CASA_T, [0, 0, -1]);
    camAt([.95, 1.3, -2.45], [.75, 1.0, -.25], 44); const T0 = P('levanta') - .1, sd = 1 - ease(t, T0, T0 + .5), sv = SENTA_LEV();
    G('jesus', BJ[0], BJ[1], { e: 'serenoN', look: -.5, sentado: 1, sentadoDesce: SENTA });
    G('zaqueu', BZ[0], BZ[1], { e: t < T0 - .42 ? 'serenoN' : 'firme', look: .4, sentado: sd, sentadoDesce: sv, bolsaCinto: true });
    LEV = { ini: topoTela(BZ[0], BZ[1], ZE, 1, sv), fim: topoTela(BZ[0], BZ[1], ZE, 0, sv) }; } },
  { ate: ['e', 10], cena: '16 dar aos pobres', foco: ['zaqueu', 'p5'], alt: .30, fn: (t, { a, b }) => { mostra('casa'); L = M.clima(CASA_T, [0, 0, -1]);
    camAt([2.28, .8, -4.54], [1.43, .77, -.24], 48.2); const da = ease(t, P('dar') - .35, P('dar') + .05);
    G('jesus', BJ[0], BJ[1], { e: 'serenoN', look: -.5, sentado: 1, sentadoDesce: SENTA });
    G('zaqueu', BZ[0], BZ[1], { e: fala(t, P('senhor'), F('pobres'), 'falaFirme', 'firme'), look: -.5, ...gesto(DA_E, da), bolsa: 'e' }); S.falam.push('zaqueu');
    const C = tigelaP5(t); G('p5', P5[0], P5[1], { e: t < P('pobres') - .43 ? 'serenoN' : 'alegre', look: .5, ...SOLTO_O, ...ikG(-1, 215, 540), ...ikG(1, 385, 540) });
    const H0 = S.maos.zaqueu[0].clone(), D = C.clone().add(V3(0, .02, 0)), ch = P('dar') + .1;
    voo.forEach((m, i) => { const f = clamp((t - ch - i * .12) / .8); if (f <= 0 || f >= 1) return; m.visible = true; m.position.copy(H0).lerp(D, f); m.position.y += .3 * Math.sin(Math.PI * f); m.rotation.set(f * 9, 0, f * 5); });
    S.dar = { nome: 'moedas', obj: t < ch + .8 ? voo[0] : naTigela[0], destino: D, palavra: P('pobres'), desde: ch + .02 }; } },
  { ate: ['e', 11], cena: '17 devolver', foco: ['zaqueu', 'p3'], alt: .30, fn: (t, { a, b }) => { mostra('casa'); L = M.clima(CASA_T, [0, 0, -1]);
    camAt([-1.66, 1.41, -4.3], [1.48, 1.07, -.21], 42); const T0 = P('devolver') - .05, dv = ease(t, T0 - .4, T0), f = clamp((t - T0) / (P('quatro') + .1 - T0)), lev = ease(t, F('mais') - .35, F('mais') + .15);
    G('jesus', BJ[0], BJ[1], { e: t < F('mais') + .1 ? 'serenoN' : 'alegre', look: -.5, sentado: 1 - lev, sentadoDesce: SENTA });
    G('zaqueu', BZ[0], BZ[1], { e: fala(t, a, F('mais'), 'falaFirme', 'firme'), look: -.6, ...gesto(DA_E, dv) }); S.falam.push('zaqueu');
    const C3 = p3Concha(), H0 = S.maos.zaqueu[0].clone(); bolsa.visible = true; bolsa.position.copy(f < 1 ? H0.clone().lerp(C3, f).add(V3(0, .18 * Math.sin(Math.PI * f) - .1, 0)) : C3.clone().add(V3(0, -.1, 0)));
    G('p3', P3[0], P3[1], { e: t < F('quatro') + .42 ? 'serenoN' : 'maravilha', look: .5, ...recebe(ease(t, T0 - .5, T0)) });
    const C = tigelaP5(t); G('p5', P5[0], P5[1], { e: 'alegre', look: .4, ...SOLTO_O, ...ikG(-1, 215, 540), ...ikG(1, 385, 540) });
    S.dar = { nome: 'bolsa', obj: bolsa, destino: C3.clone().add(V3(0, -.1, 0)), palavra: P('quatro') + .1, desde: T0 }; } },
  // ——— 7. A resposta de Jesus; a luz da salvação ———
  { ate: ['hoje', 2], cena: '18 jesus responde', foco: ['jesus'], alt: .40, fn: (t, { a, b }) => { mostra('casa'); L = M.clima(CASA_T, [0, 0, -1]);
    camAt([-1.2, 1.6, -2.9], [-.45, 1.15, -.25], 44);
    G('jesus', BJ[0], BJ[1], { e: 'alegre', look: -.55 }); G('zaqueu', BZ[0], BZ[1], { e: 'serenoN', look: .5 }); } },
  { ate: ['eu', 3], cena: '19 salvacao nessa casa', foco: ['zaqueu', 'jesus'], alt: .25, fn: (t, { a, b }) => { mostra('casa'); L = M.clima(CASA_T, [0, 0, -1]);
    camMove(t, a, b, [.1, 2.42, -4.32], [.1, 2.5, -4.5], [.07, .89, -.04], [.07, .89, -.04], 52.1); const o = ease(t, P('salvacao') - .5, P('salvacao') + .1); if (S.teste === 'colunaBorda') testeColuna(); luzZ(o);
    G('jesus', BJ[0], BJ[1], { e: fala(t, P('hoje', 2), F('casa', 3), 'falaAlegre', 'alegre'), look: -.5, ...gesto(TU_E, ease(t, P('salvacao') - .35, P('salvacao') + .05)) }); S.falam.push('jesus');
    G('zaqueu', BZ[0], BZ[1], { e: t < F('salvacao') + .4 ? 'serenoN' : 'alegre', look: .5 }); } },
  { ate: ['e', 13], cena: '20 buscar e salvar', foco: ['jesus'], alt: .40, fn: (t, { a, b }) => { mostra('casa'); L = M.clima(CASA_T, [0, 0, -1]);
    camAt([-.75, 1.6, -2.75], [-.38, 1.2, -.25], 44); luzZ(1);   // (r3) a mão estendida cabe inteira: a ponta dos dedos a 5% ou mais da borda
    G('jesus', BJ[0], BJ[1], { e: fala(t, P('eu', 3), F('perdido'), 'falaAlegre', 'alegre'), look: -.45, ...gesto(TU_E, 1) }); S.falam.push('jesus');
    G('zaqueu', BZ[0], BZ[1], { e: 'alegre', look: .5 }); } },
  // ——— 8. O silêncio ———
  // (r3) o silêncio é de quem murmurava: os três continuam do lado de FORA, diante do portão, onde cochichavam em 13/14, agora calados
  { ate: ['porque', 2], cena: '21 silencio', foco: ['p1', 'p2', 'p4'], alt: .25, fn: (t, { a, b }) => { mostra('casa'); L = M.clima(CASA_FORA, [GX, 0, 2]);
    camAt([-7.48, 2.3, 9.86], [-4.64, 1.17, 2.49], 51.44);
    G('p4', ...FORA.p4, { e: 'perplexo', look: .6, cruza: true }); G('p2', ...FORA.p2, { e: 'perplexo', look: .4 }); G('p1', ...FORA.p1, { e: 'perplexo', look: .6 }); } },
  // (r3) lá dentro, a virada: só Zaqueu, Jesus, o homem prejudicado e a pobre, em leque, cada um com o corpo livre, e a câmera baixa
  { cena: '22 a virada', foco: ['zaqueu', 'jesus'], alt: .25, fn: (t, { a, b }) => { mostra('casa'); L = M.clima(CASA_F, [0, 0, -1]);
    camAt([.06, 1.3, -5.09], [.36, 1.2, .5], 56.5); luzZ(1);
    G('jesus', BJF[0], BJF[1], { e: 'alegre', look: -.5 }); G('zaqueu', BZ[0], BZ[1], { e: 'alegre', look: .5 });
    tigelaP5(t, 0, P5F); G('p5', P5F[0], P5F[1], { e: 'alegre', look: -.4, ...SOLTO_O, ...ikG(-1, 215, 540), ...ikG(1, 385, 540) });
    const C3 = p3Concha(P3F); bolsa.visible = true; bolsa.position.copy(C3).add(V3(0, -.1, 0)); G('p3', P3F[0], P3F[1], { e: 'maravilha', look: .4, ...recebe(1) }); } },
]);

// ═════════ REGRAS PRÓPRIAS DA HISTÓRIA (cada uma com um caso de teste que PRECISA falhar) ═════════
// (1) regra 109 / guia 3D regra 4: aresta vertical (tronco da figueira, palmeira, coluna, poste, torre) a menos de 2% da largura do topo de uma cabeça = ERRO
// (2) regra 174 / guia 3D regra 4: COPA (tufo de folhas) encostada na cabeça de alguém na tela: a borda do tufo a até 2,2 raios de cabeça do centro do rosto = ERRO
//     (a figueira é o centro da história: copa atrás da cabeça lê como cabelo ou chapéu)
// (3) regra 17 / guia 3D regra 5: Zaqueu no galho com os pés soltos: o pé a 4 cm ou mais do alto do galho = ERRO
// (4) regra 63: "se levanta" — o topo da cabeça de Zaqueu sobe menos de 15% da altura da tela entre sentado e em pé = ERRO
// (5) regra 41: a coluna de luz da salvação a menos de 15% da largura da borda = ERRO
// (6) regra 195: cabeças com vão < 1% da largura no contorno desenhado = ERRO (abaixo, contornoCabeca/vaoCabecas)
// (7) regra 74 (r3): o CENÁRIO na frente do rosto (poste, tronco, coluna, tampo): mais de 15% da elipse do rosto coberta = ERRO (abaixo, rostoCoberto)
//     (FORA da regra: Zaqueu enquanto sobe, 06, ou escorrega, 11, pelo tronco: a cabeça passa por trás dos dois galhos, até 83% coberta, 4 a 7 quadros de cada vez; já era assim na r2)
// (8) regras 156/174 (r3): a PONTA dos dedos de quem é foco, com a mão ESTENDIDA para o lado (a mais de 170 unidades do eixo do corpo; a tinta desenhada em volta da mão, não o centro dela), a menos de 5% da borda = ERRO (abaixo, folgaDedos)
const _Rr = () => V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize();
function cabecaTela(k) { const sc = cards[k].m.scale.x, T = topoCartao(k), C = poseCartao(k, 300, 280), Rr = _Rr(), t2 = proj(T.x, T.y, T.z), c2 = proj(C.x, C.y, C.z), e2 = proj(C.x + Rr.x * .26 * sc, C.y, C.z + Rr.z * .26 * sc);
  return { T, C, t2, c2, rH: Math.abs(e2[0] - c2[0]) }; }
function bordasAresta(A, ySc) { const Rr = _Rr(), a0 = proj(A.x, A.y0, A.z), a1 = proj(A.x, A.y1, A.z); if (a0[2] >= 1 || a1[2] >= 1) return null; const lo = Math.min(a0[1], a1[1]), hi = Math.max(a0[1], a1[1]); if (ySc < lo || ySc > hi) return null;
  const y = lerp(A.y0, A.y1, (ySc - a0[1]) / (a1[1] - a0[1])), p0 = proj(A.x - Rr.x * A.r, y, A.z - Rr.z * A.r), p1 = proj(A.x + Rr.x * A.r, y, A.z + Rr.z * A.r); return [Math.min(p0[0], p1[0]), Math.max(p0[0], p1[0])]; }
const rrTufo = T => T.r / cam.position.distanceTo(T.P) / Math.tan(cam.fov * Math.PI / 360) * (H / W);
function folgaTufo(k, T) { const { c2, rH } = cabecaTela(k), q = proj(T.P.x, T.P.y, T.P.z); if (q[2] >= 1 || Math.abs(q[0]) > 1.3 || Math.abs(q[1]) > 1.3) return null; return { d: Math.hypot(q[0] - c2[0], (q[1] - c2[1]) * H / W) - rrTufo(T), rH }; }
function eixoColuna() { if (!fachoZ.visible || fachoZ.material.opacity < .01) return null; const p = fachoZ.position, xs = []; for (const y of [.2, 1.5, 3]) { const q = proj(p.x, y, p.z); if (q[2] < 1 && Math.abs(q[1]) <= 1 && Math.abs(q[0]) <= 1) xs.push(Math.abs(q[0])); } return xs.length ? Math.max(...xs) : null; }
// o tufo escondido atrás de uma parede (o raio da câmera bate em outra malha antes de chegar nele) não encosta em ninguém
const _rc = new THREE.Raycaster();
function escondido(T) { if (T.teste) return false; const d = cam.position.distanceTo(T.P); _rc.set(cam.position, T.P.clone().sub(cam.position).normalize()); _rc.far = d - T.r;
  const g = M.LUGARES[LUGAR]; if (!g) return false; return _rc.intersectObject(g, true).some(h => h.object.isMesh && !h.object.material.transparent && !(h.object.geometry && h.object.geometry.type === 'IcosahedronGeometry')); }
// (6) regra 195 (r1): cabeças medidas no contorno DESENHADO — a tinta do canvas do cartão na caixa da cabeça (cabelo, véu, barba e o que estiver
//     junto da cabeça), projetada em pixels da tela; qualquer par de cartões visíveis com vão < 1% da largura do quadro entre os contornos = ERRO
const CAB_U = [80, 520], CAB_V = [100, 430];
function contornoCabeca(k) { const c = cards[k], q = c.q, po = S.pose[k] || {}, off = desceDe(po) + (po.bob || 0) * 1000;
  const u0 = CAB_U[0], u1 = CAB_U[1], v0 = CAB_V[0] + off, v1 = CAB_V[1] + off;
  const P = (u, v) => { const Q = doCartao(k, u, v), s = proj(Q.x, Q.y, Q.z); return [(s[0] + 1) / 2 * W, (1 - s[1]) / 2 * H, s[2]]; };
  const A = P(u0, v0), Bq = P(u1, v0), Cq = P(u0, v1), D = P(u1, v1); if ([A, Bq, Cq, D].some(p => p[2] >= 1)) return null;
  const x0 = Math.round((u0 + 100) * q), y0 = Math.max(0, Math.round(v0 * q)), w = Math.round((u1 - u0) * q), h = Math.min(Math.round((v1 - v0) * q), Math.round(1000 * q) - y0);
  const d = c.g.getImageData(x0, y0, w, h).data, st = Math.max(1, Math.round(2.5 * q)), pts = [];
  for (let y = 0; y < h; y += st) for (let x = 0; x < w; x += st) if (d[(y * w + x) * 4 + 3] > 128) { const a = x / w, b = y / h;
    const X = (1 - a) * (1 - b) * A[0] + a * (1 - b) * Bq[0] + (1 - a) * b * Cq[0] + a * b * D[0], Y = (1 - a) * (1 - b) * A[1] + a * (1 - b) * Bq[1] + (1 - a) * b * Cq[1] + a * b * D[1];
    if (X >= 0 && X < W && Y >= 0 && Y < H) pts.push([X, Y]); }
  return pts.length ? pts : null; }
// menor distância (px) entre dois contornos (0 quando se sobrepõem); 1e9 quando estão a mais de 12 px
function vaoCabecas(a, b) { const L = 12, M2 = new Map(), key = (i, j) => i * 100003 + j;
  for (const p of b) { const kk = key(Math.floor(p[0] / L), Math.floor(p[1] / L)); if (!M2.has(kk)) M2.set(kk, []); M2.get(kk).push(p); }
  let dmin = 1e9; for (const p of a) { const cx = Math.floor(p[0] / L), cy = Math.floor(p[1] / L);
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const arr = M2.get(key(cx + i, cy + j)); if (arr) for (const q of arr) { const dd = Math.hypot(p[0] - q[0], p[1] - q[1]); if (dd < dmin) dmin = dd; } } }
  return dmin; }
function vaoPar(k1, k2) { const a = contornoCabeca(k1), b = contornoCabeca(k2); return a && b ? vaoCabecas(a, b) : 1e9; }
// caso de teste cabecasLimite: p4 vai na direção de p1 até o vão entre os contornos ficar logo abaixo de 1% da largura (0,99%)
function testeCabecas(k, alvo, lim) { const m = cards[k].m, x0 = m.position.x, z0 = m.position.z, y0 = m.position.y, xa = cards[alvo].m.position.x, za = cards[alvo].m.position.z;
  const em = s => { poe(k, lerp(x0, xa, s), lerp(z0, za, s), y0); return vaoPar(k, alvo); };
  let lo = 0, hi = 1; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (em(md) >= lim * W) lo = md; else hi = md; } em(hi); }
// (7) fração do rosto coberta só pelo cenário: raios da câmera até os pontos da elipse do rosto (no cartão) que estão dentro do quadro; malha transparente não conta
function rostoCoberto(k) { const g = M.LUGARES[LUGAR]; if (!g) return 0; const objs = []; g.traverseVisible(o => { if (o.isMesh && o.geometry && !o.material.transparent) objs.push(o); }); let n = 0, c = 0;
  for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) { if (Math.hypot(i, j) > 5.1) continue; const Pp = poseCartao(k, 300 + i * 14, 292 + j * 20), q = proj(Pp.x, Pp.y, Pp.z); if (q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) continue; n++;
    _rc.set(cam.position, Pp.clone().sub(cam.position).normalize()); _rc.far = cam.position.distanceTo(Pp) - .01; if (_rc.intersectObjects(objs, false).length) c++; }
  return n ? c / n : 0; }
// (8) a menor folga (fração do quadro) entre a tinta em volta de cada mão e a borda do quadro; negativa quando a mão sai
function folgaDedos(k, soEstendida = true) { const c = cards[k], m = c.m, s = m.scale.x, q = c.q, Rr = _Rr(); let f = 9;
  for (const sd of [-1, 1]) { const Hm = maoW(k, sd), hu = 300 + ((Hm.x - m.position.x) * Rr.x + (Hm.z - m.position.z) * Rr.z) / (.002 * s), hv = 1000 - (Hm.y - m.position.y) / (.002 * s), R = 75; if (soEstendida && Math.abs(hu - 300) < 170) continue;
    const x0 = Math.max(0, Math.round((hu - R + 100) * q)), y0 = Math.max(0, Math.round((hv - R) * q)), w = Math.min(c.g.canvas.width - x0, Math.round(2 * R * q)), h = Math.min(c.g.canvas.height - y0, Math.round(2 * R * q)); if (w <= 0 || h <= 0) continue;
    const d = c.g.getImageData(x0, y0, w, h).data, st = Math.max(1, Math.round(2 * q));
    for (let y = 0; y < h; y += st) for (let x = 0; x < w; x += st) { if (d[(y * w + x) * 4 + 3] <= 128 || Math.hypot(x / q - R, y / q - R) > R) continue; const Q = doCartao(k, (x0 + x) / q - 100, (y0 + y) / q), p = proj(Q.x, Q.y, Q.z); f = Math.min(f, (1 - Math.abs(p[0])) / 2, (1 - Math.abs(p[1])) / 2); } }
  return f; }
// casos de teste no limite: um poste entre a câmera e p2, com o rosto coberto no primeiro degrau da grade acima de 15% (21%); a câmera do 20 empurrando Jesus até os dedos ficarem logo abaixo de 5%
function testePoste(k) { const Rr = _Rr(), C = poseCartao(k, 300, 292), D = C.clone().sub(cam.position), g = M.LUGARES[LUGAR]; if (!POSTE_T) POSTE_T = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 4, 12), new THREE.MeshStandardMaterial({ color: '#8a5a30' })); g.add(POSTE_T);
  const em = x => { POSTE_T.position.copy(cam.position).addScaledVector(D, .7).addScaledVector(Rr, x).setY(2); POSTE_T.updateMatrixWorld(true); return rostoCoberto(k); }; let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (em(m) > .15) lo = m; else hi = m; } em(lo); }
function testeDedos(k) { const m = cards[k].m, Rr = _Rr(), P0 = m.position.clone(), em = x => { poe(k, P0.x - Rr.x * x, P0.z - Rr.z * x, P0.y); return folgaDedos(k); }; let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (em(md) >= .05) lo = md; else hi = md; } em(hi); }
let POSTE_T = null;
function extras(res) {
  // os casos de teste que dependem da câmera do quadro (montados aqui, antes das conferências)
  if (S.teste === 'copaCabeca' && S.cena.startsWith('10') && cards.zaqueu.m.visible) { const { C, rH } = cabecaTela('zaqueu'), Rr = _Rr(); let lo = 0, hi = 4;
    for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2, T = { P: C.clone().addScaledVector(Rr, -m), r: .3 }, f = folgaTufo('zaqueu', T); if (!f || f.d > 2.2 * rH) hi = m; else lo = m; }
    COPA.teste = [{ P: C.clone().addScaledVector(Rr, -hi), r: .3, teste: true }]; }
  const vis = Object.keys(cards).filter(k => cards[k].m.visible), ars = [...(ARESTAS[LUGAR] || []), ...(ARESTAS.teste || []), ...(ARESTAS.din || [])], tufos = [...(COPA[LUGAR] || []), ...(COPA.teste || [])];
  for (const k of vis) { const { t2, rH } = cabecaTela(k); if (t2[2] >= 1 || Math.abs(t2[0]) > 1.05 || Math.abs(t2[1]) > 1.05) continue;
    for (const A of ars) { const e = bordasAresta(A, t2[1]); if (!e) continue; const dx = t2[0] < e[0] ? e[0] - t2[0] : t2[0] > e[1] ? t2[0] - e[1] : 0;
      if (dx < .04) res.caixas.push(`ARESTA (${A.nome}) a ${(dx / 2 * 100).toFixed(2)}% da largura do topo da cabeça de ${k} (regra 109: < 2%)`); }
    for (const T of tufos) { const f = folgaTufo(k, T); if (f && f.d <= 2.2 * rH + 1e-9 && !escondido(T)) res.caixas.push(`COPA (${T.P.x.toFixed(1)}, ${T.P.y.toFixed(1)}, ${T.P.z.toFixed(1)}) encostada na cabeça de ${k} (borda do tufo a ${(f.d / rH).toFixed(3)} raios ≤ 2,2)`); } }
  if (GALHO_PE && cards.zaqueu.m.visible) { const m = cards.zaqueu.m, gap = Math.round(Math.abs(m.position.y - topoGalho(m.position.x)) * 1e6) / 1e6; if (gap >= .04) res.caixas.push(`ZAQUEU com o pé solto do galho (${(gap * 100).toFixed(1)} cm ≥ 4 cm)`); }
  if (LEV) { const sobe = (LEV.fim - LEV.ini) / 2; if (sobe < .15) res.caixas.push(`LEVANTA: a cabeça de Zaqueu sobe ${(sobe * 100).toFixed(2)}% da altura da tela (< 15%, regra 63)`); }
  { const cab = {}; for (const k of vis) { const p = contornoCabeca(k); if (p) cab[k] = p; } const ks = Object.keys(cab);
    for (let i = 0; i < ks.length; i++) for (let j = i + 1; j < ks.length; j++) { const d = vaoCabecas(cab[ks[i]], cab[ks[j]]); if (d < .01 * W) res.caixas.push(`CABEÇAS ${ks[i]} × ${ks[j]} com vão de ${(d / W * 100).toFixed(2)}% da largura no contorno desenhado (regra 195: < 1%)`); } }
  for (const k of vis) { if (k === 'zaqueu' && NO_TRONCO) continue; const f = rostoCoberto(k); if (f > .15) res.caixas.push(`ROSTO de ${k} coberto pelo cenário em ${(f * 100).toFixed(0)}% (regra 74: > 15%)`); }
  for (const k of S.foco || []) if (vis.includes(k)) { const f = folgaDedos(k); if (f < .05) res.caixas.push(`DEDOS de ${k} a ${(f * 100).toFixed(2)}% da borda do quadro (regras 156/174: < 5%)`); }
  const xc = eixoColuna(); if (xc !== null && xc > .7) res.caixas.push(`COLUNA de luz a ${((1 - xc) / 2 * 100).toFixed(2)}% da borda (< 15%, regra 41)`); }
// casos que PRECISAM falhar, no limite: uma coluna atrás da cabeça (0%) e a 1,99% da largura; o pé a 4 cm do galho; a cabeça subindo 14,9%;
// um tufo com a borda a 2,2 raios do rosto; a coluna de luz a 14,9% da borda
function testeAresta(k, gap) { const { T, t2 } = cabecaTela(k), zc = -6.0, s = (zc - cam.position.z) / (T.z - cam.position.z), x0 = cam.position.x + s * (T.x - cam.position.x);
  const A = { x: x0, z: zc, r: .3, y0: 0, y1: 9, nome: 'torre de teste' };
  const dxDe = x => { const e = bordasAresta({ ...A, x }, t2[1]); return !e ? 9 : t2[0] < e[0] ? e[0] - t2[0] : t2[0] > e[1] ? t2[0] - e[1] : 0; };   // a mesma conta da regra
  if (gap) { let lo = x0, hi = x0 + 3; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (dxDe(m) < gap) lo = m; else hi = m; } A.x = lo; }   // a borda da coluna a exatamente 'gap' (um pouco abaixo do limite)
  ARESTAS.teste = [A]; }
function testeColuna() { let lo = 0, hi = 6; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2, q = proj(BZ[0] + m, 1.5, BZ[1]); if (Math.abs(q[0]) < .702) lo = m; else hi = m; } COLX_T = hi; }
window.VAOS = t => { window.render(t); const vis = Object.keys(cards).filter(k => cards[k].m.visible), out = []; for (let i = 0; i < vis.length; i++) for (let j = i + 1; j < vis.length; j++) { const d = vaoPar(vis[i], vis[j]); if (d < 1e8) out.push([vis[i] + '-' + vis[j], +(d / W * 100).toFixed(2)]); } return { cena: S.cena, vaos: out }; };
window.DBG = (t, pts) => { window.render(t); return pts.map(p => proj(...p).map(v => +v.toFixed(3))); };
window.PLANOS = desenha.lista;
window.R3 = t => { window.render(t); const vis = Object.keys(cards).filter(k => cards[k].m.visible), o = {}; for (const k of vis) o[k] = [+(rostoCoberto(k) * 100).toFixed(1), +(folgaDedos(k, false) * 100).toFixed(2)]; return { cena: S.cena, foco: S.foco, o }; };   // (medição r3: % do rosto coberta pelo cenário, folga dos dedos em % do quadro)
// (medição, para as conferências do scratch: as folgas reais das regras próprias neste quadro; não mexe no quadro)
window.REGRAS = t => { window.render(t); const vis = Object.keys(cards).filter(k => cards[k].m.visible), tufos = [...(COPA[LUGAR] || [])]; let copa = null, ar = null;
  for (const k of vis) { const { t2, rH } = cabecaTela(k); if (t2[2] >= 1 || Math.abs(t2[0]) > 1.05 || Math.abs(t2[1]) > 1.05) continue;
    for (const T of tufos) { const f = folgaTufo(k, T); if (f && !escondido(T)) copa = Math.min(copa ?? 99, f.d / rH); }
    for (const A of (ARESTAS[LUGAR] || [])) { const e = bordasAresta(A, t2[1]); if (!e) continue; const dx = t2[0] < e[0] ? e[0] - t2[0] : t2[0] > e[1] ? t2[0] - e[1] : 0; ar = Math.min(ar ?? 99, dx / 2 * 100); } }
  const xc = eixoColuna(); return { cena: S.cena, sobe: LEV ? +((LEV.fim - LEV.ini) / 2 * 100).toFixed(2) : null, coluna: xc === null ? null : +((1 - xc) / 2 * 100).toFixed(2), copaRaios: copa === null ? null : +copa.toFixed(2), arestaPct: ar === null ? null : +ar.toFixed(2),
    pe: GALHO_PE && cards.zaqueu.m.visible ? +(Math.abs(cards.zaqueu.m.position.y - topoGalho(cards.zaqueu.m.position.x)) * 100).toFixed(2) : null }; };
window.CARTOES = () => Object.keys(cards).filter(k => cards[k].m.visible).map(k => { const m = cards[k].m, s0 = m.scale.x, T = topoCartao(k), P0 = m.position, xs = [75, 525].flatMap(u => [925, 150].map(v => { const Q = poseCartao(k, u, v); return proj(Q.x, Q.y, Q.z)[0]; }));
  const yt = proj(T.x, T.y, T.z)[1], yp = proj(P0.x, P0.y, P0.z)[1]; return [k, +Math.min(...xs).toFixed(2), +Math.max(...xs).toFixed(2), +yt.toFixed(2), +yp.toFixed(2), +((yt - yp) / 2).toFixed(2)]; });
window.CABECAS = () => Object.keys(cards).filter(k => cards[k].m.visible).map(k => { const h = cabecaTela(k), p = cards[k].m.position; return { k, c: h.c2, t: h.t2, rH: h.rH, pe: proj(p.x, p.y, p.z) }; });
window.PROF = (nx = 18, ny = 32) => { const rc = new THREE.Raycaster(), objs = [], cs = Object.values(cards).map(c => c.m), out = []; scene.traverseVisible(o => { if (o.isMesh && !cs.includes(o) && o.geometry && !o.material.transparent) objs.push(o); });
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { rc.setFromCamera(new THREE.Vector2((i + .5) / nx * 2 - 1, (j + .5) / ny * 2 - 1), cam); const h = rc.intersectObjects(objs, false)[0]; out.push(h ? +h.distance.toFixed(2) : -1); } return out; };
// a mesa do pátio entre a câmera e quem está sentado (regra 9): o raio da câmera até o colo cruza o tampo
const tampoNaFrente = Pp => { if (LUGAR !== 'casa') return false; const C = cam.position; if (C.y <= YM) return false; for (let i = 1; i < 80; i++) { const u = i / 80, x = lerp(C.x, Pp.x, u), z = lerp(C.z, Pp.z, u);
  if (Math.abs(x - MESA[0]) < MW / 2 && Math.abs(z - MESA[1]) < .4) return true; } return false; };   // (na planta: a linha da câmera até quem está sentado passa por cima do tampo)
contrato({ DUR: TL.DUR, render: desenha, extras, nuvensDoPlano: () => {}, tampoNaFrente, mesaAltura: YM,
  teste: (T, t) => { if ((T === 'arestaCabeca' || T === 'arestaLimite') && S.cena.startsWith('01')) testeAresta('zaqueu', T === 'arestaCabeca' ? 0 : .0398); if (T === 'cabecasLimite' && S.cena.startsWith('13')) testeCabecas('p4', 'p1', .0099);
    if (T === 'rostoPoste' && S.cena.startsWith('02')) testePoste('p2'); if (T === 'dedosBorda' && S.cena.startsWith('20')) testeDedos('jesus'); },
  cita: [[P('zaqueu'), F('rico'), ['zaqueu']], [P('jesus'), F('colada'), ['jesus']], [P('zaqueu', 2), F('baixinho'), ['zaqueu']], [P('ele', 4), F('brava'), ['zaqueu']], [P('jesus', 2), F('embaixo'), ['jesus']],
    [P('ele', 5), F('manda'), ['jesus']], [P('zaqueu', 3), F('depressa'), ['zaqueu', 'jesus']], [P('zaqueu', 4), F('feliz'), ['zaqueu']], [P('recebe'), F('alegria'), ['zaqueu', 'jesus']], [P('zaqueu', 5), F('dura'), ['zaqueu']],
    [P('senhor'), F('mais'), ['zaqueu']], [P('jesus', 4), F('responde'), ['jesus']]] });
