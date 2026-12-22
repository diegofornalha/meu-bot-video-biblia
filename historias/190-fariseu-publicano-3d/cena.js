// 190 · O fariseu e o publicano (Lucas 18,9-14) — cenário em 3D (lib/mundo3d.js), personagens 2D (cartões).
// Lugares novos (nenhum do piloto 182 nem de outra história):
//  · a ENCOSTA do monte das Oliveiras no fim da tarde: Jesus e os ouvintes, a laje de pedra onde os "certos demais" ficam no
//    alto (com o degrau na frente), a mureta de pedra seca, as oliveiras e Jerusalém do outro lado do vale, na névoa;
//  · a parábola, no tom dourado da manhã e com moldura (regra 59): a ESCADARIA monumental do sul do templo (degraus, muro de
//    silhares, as portas de Hulda, o pórtico lá no alto) e o PÁTIO do templo (lajes, colunata à esquerda, o muro da direita com
//    beiral e sombra larga, a escadaria em meia-lua da porta de Nicanor com as folhas de bronze, o santuário ao fundo e as caixas
//    de oferta em forma de trombeta).
import { S } from './lib/estado.js';
import { ease, lerp, clamp, sm, rnd } from './lib/math.js';
import { elenco, pessoa, cards, passo, poseCartao, topoCartao, doCartao, maoNo, maoW, ELENCO, poe } from './lib/cast.js';
import { gesto, SOLTO_O, flexiona, ikG, ikFora, ikRamo, _angPad } from './lib/arms.js';
import { TU_D, TU_E, PEITO_I, PEITO_R, PALMAS_C, LIVRE, ORA } from './lib/poses.js';
import { B, fala, troca } from './lib/expr.js';
import { camAt, camMove } from './lib/camera.js';
import { moldura, mkCil, mkPoca, luzSobre } from './lib/fx.js';
import { proj, cam, camR } from './lib/stage.js';
import { tempos } from './lib/timeline.js';
import { contrato } from './lib/audit-page.js';
import * as M from './lib/mundo3d.js';
const { THREE, V3, mat, bloco, parede, poe3 } = M;

const TL = await tempos('./167_fariseu-e-publicano-lucas-18_timestamps.json'), P = TL.palavra, F = TL.fim;
TL.chaves(['jesus', 'pessoal', 'certo', 'olhando', 'cima', 'historia', 'sobem', 'templo', 'orar', 'fariseu', 'publicano', ['fariseu', 2], 'pe', 'seguro',
  ['deus', 1], 'resto', 'ladrao', 'injusto', 'adultero', ['publicano', 2], 'jejuo', 'dou', 'dizimo', ['publicano', 3], 'atras', 'levanta', 'olhos', 'bate', 'peito',
  ['deus', 2], 'misericordia', 'pecador', ['jesus', 2], 'vira', 'crava', 'justificado', ['publicano', 4], ['outro', 2], 'exalta', 'cai', 'humilha', 'levantado',
  'silencio', 'comparacao', 'oracao']);

// ═════════ ELENCO ═════════ (quem a história mostra como orgulhoso nunca tem a pele mais escura que o humilde: extras/PELE)
elenco({
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  fariseu: { pele: '#e4bc94', manto: '#2c4f86', barra: '#e8c25a', faixa: '#e8c25a', cabelo: '#2a1c14', estilo: 'curto', barba: '#2a1c14', capuz: '#f4eedc' },
  publicano: { pele: '#c8966c', manto: '#7a5e44', barra: '#9a8060', faixa: '#4a3828', cabelo: '#2e2016', estilo: 'curto', barba: '#2e2016', capuz: '#a88e6c' },
  org1: { pele: '#e6c4a0', manto: '#6a3a78', barra: '#e0c070', faixa: '#e0c070', cabelo: '#9a8a7a', estilo: 'curto', barba: '#a89a8a', capuz: '#efe4cc', rugas: true },
  org2: { pele: '#dfb68e', manto: '#2f6a5a', barra: '#e8d090', faixa: '#c89a40', cabelo: '#2a1a14', estilo: 'curto', barba: '#2a1a14' },
  pobre: { pele: '#b88660', manto: '#a8916e', faixa: '#5a4a3a', cabelo: '#24180f', estilo: 'curto', barba: '#24180f' },
  p1: { pele: '#d6a67c', manto: '#c8783a', faixa: '#6a3a20', cabelo: '#3a2414', estilo: 'longo', capuz: '#e8d4b4', cilios: true },
  f1: { pele: '#d9a47c', manto: '#8a3a4a', faixa: '#e8d8b0', cabelo: '#3a2418', estilo: 'longo', capuz: '#e6d6c0', cilios: true },
  f2: { pele: '#c49068', manto: '#5a6a3a', faixa: '#d0b070', cabelo: '#d8d0c4', estilo: 'curto', barba: '#d8d0c4', rugas: true },
}, { jesus: 2.4, fariseu: 2.4, publicano: 2.4, org1: 2.4, pobre: 2.4, org2: 1.8, p1: 1.8, f1: 1.6, f2: 1.6 });
M.cartoesNoMundo();

// ——— o que as regras próprias conferem: arestas verticais de cada lugar (regra 109) ———
const ARESTAS = {}; let LUGAR = '';
const aresta = (lg, x, z, r, y0, y1, nome) => (ARESTAS[lg] ||= []).push({ x, z, r, y0, y1, nome });
const mostra = n => { LUGAR = n; M.mostra(n); };

// ═════════ LUGARES ═════════
// — ENCOSTA do monte das Oliveiras: capim seco, a laje de pedra e o degrau, a mureta, oliveiras, o vale e Jerusalém na névoa —
const enc = M.lugar('enc');
const hE = (x, z) => { const a = Math.max(0, -z - 3.4), r = Math.hypot(x, z); return -15 * sm(a / 34) + 13 * sm((-z - 72) / 30) + (M.fbm(x * .3 + 11, z * .3 + 5, 3) - .45) * .6 * clamp((r - 5) / 6); };
const den = (a, b, v, w = .1) => sm((v - a) / w) * sm((b - v) / w);
const HL = .6, HD = .3;   // a laje (o lugar alto) e o degrau
const hBanco = (x, z) => Math.max(HL * den(.2, 2.6, x) * den(-1.9, -.15, z), HD * den(.55, 1.45, x) * den(-.4, .35, z), HD * den(1.75, 2.65, x) * den(-.4, .35, z));
// r2 · as câmeras da encosta, escolhidas com TODOS nos seus lugares (scratch/v171/r2/lay.mjs + opt3.mjs): quem está no foco inteiro e com a altura
//   mínima; cada um dos outros inteiro DENTRO ou inteiro FORA do quadro (nada de fatia); cabeças separadas; ninguém tapando o foco
const CE = { '01': [[-2.02, 1.42, 8.10], [-.32, 1.09, -.95], 39], '02': [[-1.33, 1.12, 6.92], [1.15, 1.21, -.59], 35.5], '03': [[-1.68, 1.23, 3.60], [-.94, 1.27, -1.61], 45.7],
  '15': [[-1.77, 1.70, 4.22], [-1.29, 1.67, .81], 40.1], '18': [[3.63, 2.11, 8.45], [2.14, 1.90, 1.38], 31.4], '19': [[-2.80, 2.03, 5.80], [.50, 1.66, .20], 27.0],
  '20': [[8.28, 6.56, 3.96], [1.13, 1.24, .36], 26.6], '21': [[4.48, 1.63, 7.02], [1.53, 1.60, -.83], 34.2] };
window.CE = CE;   // (r3) a sonda de raios troca a camera de um plano por aqui
const CAMS_ENC = Object.values(CE).map(([C]) => [C[0], C[2]]);
{ const g = enc, capim = mat('estuque', '#a39a68', { bumpScale: 4 }), rocha = mat('estuque', '#b4a688', { bumpScale: 6 });
  M.terreno(160, 180, 80, 90, (x, z) => hE(x, z - 66), capim, g).position.z = -66;
  poe3(g, bloco(2.4, HL, 1.75, .1), rocha, 1.4, 0, -1.025);    // a laje: x .2..2.6, z -1.9..-.15
  poe3(g, bloco(.9, HD, .75, .07), rocha, 1.0, 0, -.025);      // o degrau: x .55..1.45, z -.4..+.35
  poe3(g, bloco(.9, HD, .75, .07), rocha, 2.2, 0, -.025);      // o 2º degrau (r2: por onde o 2º orgulhoso desce no 18): x 1.75..2.65, z -.4..+.35
  M.pedra3(g, 2.95, -1.05, .55, 0, '#a8987a', 3); M.pedra3(g, -.05, -1.75, .45, 0, '#a8987a', 5); M.pedra3(g, 2.6, -2.1, .4, 0, '#b0a284', 7);
  const pedras = ['#a89878', '#b8a888', '#9c8c6c'].map(c => mat('estuque', c, { bumpScale: 5 }));
  for (let i = 0; i < 28; i++) for (let j = 0; j < 2; j++) { const x = -8.4 + i * .62 + (j ? .31 : 0) + (rnd(i * 3 + j) - .5) * .06; poe3(g, bloco(.56 + rnd(i * 7 + j) * .12, .34, .48, .06), pedras[(i + j) % 3], x, j * .34 + hE(x, -3.0) - .02, -3.0 + (rnd(i * 5 + j) - .5) * .1, { r: [0, (rnd(i + j * 9) - .5) * .14, 0] }); }
  for (const [x, z, s, i] of [[-3.0, -6.6, 1.15, 1], [9.0, -6.0, 1.05, 2], [-6.8, 1.0, .95, 3], [11.5, 4.5, .85, 4], [-14, 9, 1.2, 5], [22, -21, 1.1, 6]]) { M.oliveira3(g, x, z, s, hE(x, z), i); aresta('enc', x, z, .22 * s, hE(x, z), hE(x, z) + 1.9 * s, 'tronco'); }
  const folha = ['#8a9a4a', '#a8a860', '#9a9450'].map(c => mat('liso', c)), cone = new THREE.ConeGeometry(.025, .45, 5);
  for (let k = 0; k < 40; k++) { const x = (rnd(k * 3 + 1) - .5) * 9, z = 1.2 + rnd(k * 7 + 2) * 7.5; if (CAMS_ENC.some(([cx, cz]) => Math.hypot(x - cx, z - cz) < 1.4) || (Math.abs(x - .6) < 1.6 && z < 1.6)) continue;
    for (let q = 0; q < 8; q++) poe3(g, cone, folha[(k + q) % 3], x + (rnd(k * 11 + q) - .5) * .3, .2 + hE(x, z), z + (rnd(k * 13 + q) - .5) * .3, { r: [(rnd(k + q * 7) - .5) * .7, 0, (rnd(k * 5 + q) - .5) * .7], s: .8 + rnd(k + q) * .6 }); }
  for (const [x, z, s, i] of [[-2.6, 4.4, .32, 11], [2.9, 3.9, .28, 12], [-3.3, 1.9, .4, 13], [3.6, 1.2, .35, 14], [-1.2, 6.6, .25, 15]]) M.pedra3(g, x, z, s, hE(x, z), '#a89a7c', i);
  // Jerusalém do outro lado do vale (na névoa): muralha, torres, casas e o monte do templo
  const yc = hE(0, -100), muro = mat('blocos', '#dcc49a', { metros: 8 });
  poe3(g, bloco(80, 8, 3, .1), muro, -19, yc - 1, -94); for (let k = 0; k < 6; k++) poe3(g, bloco(4, 11, 4, .1), muro, -48 + k * 12, yc - 1, -94); poe3(g, bloco(4, 11, 4, .1), muro, 20, yc - 1, -94);   // r2: a cidade acaba em x 21 (a muralha clara saía atrás da cabeça do pobre no 19)
  for (let k = 0; k < 22; k++) { if (k % 11 > 7) continue; const x = -44 + (k % 11) * 8 + (rnd(k) - .5) * 3, z = -102 - Math.floor(k / 11) * 9; M.casa3(g, x, z, 4 + rnd(k * 3) * 2.5, 3 + rnd(k * 7) * 3, 4.5, { y: hE(x, z) - .3, cor: ['#e8d4b0', '#dcc49c', '#f0dcbc'][k % 3], i: k + 200, cupula: k % 4 === 0, lados: false, acesa: false }); }
  poe3(g, bloco(40, 6, 26, .1), mat('blocos', '#d8c49c', { metros: 7 }), 14, yc - 1, -124); poe3(g, bloco(5, 7.5, 4.5, .06), mat('estuque', '#e6dccb'), 16, yc + 5, -126); poe3(g, bloco(5.3, .5, 4.8, .03), M.ouro(), 16, yc + 12.5, -126);   // o monte do templo, pequeno e na névoa (não pode virar um bloco branco atrás das cabeças)
  M.colina(g, -70, -150, 60, 22, '#a8907a', 1); M.colina(g, 60, -160, 70, 26, '#b09880', 2); }

// — ESCADARIA do sul do templo: a praça, 15 degraus largos, o terraço, o muro de silhares com as portas de Hulda —
const esc = M.lugar('esc');
const NE = 15, RE = .22, PE = .7, Z0 = 12, ZT = Z0 - NE * PE, YT = NE * RE, ZW = ZT - 4.5;
const yEsc = z => { const q = (Z0 - z) / PE; if (q < -.25) return 0; if (q < 0) return RE * sm((q + .25) / .25); const i = Math.floor(q), f = q - i; return Math.min(YT, RE * (i + 1 + sm((f - .75) / .25))); };
{ const g = esc, pd = mat('estuque', '#e4d0a8', { roughness: .8, bumpScale: 2 }), pd2 = mat('blocos', '#d6bc8e', { metros: 4 }), muro = mat('blocos', '#e8d0a0', { metros: 9 }), escuro = mat('liso', '#21160f');
  poe3(g, bloco(100, .1, 60, .02), mat('lajes', '#d2ba92'), 0, -.1, Z0 + 30);
  for (let i = 0; i < NE; i++) poe3(g, bloco(26, (i + 1) * RE, PE + .01, .02), pd, 0, 0, Z0 - (i + .5) * PE);
  for (const s of [-1, 1]) for (let i = 0; i < NE; i++) poe3(g, bloco(.7, (i + 1) * RE + .45, PE + .01, .03), pd2, s * 13.35, 0, Z0 - (i + .5) * PE);
  poe3(g, bloco(100, YT, ZT - ZW + .01, .03), pd, 0, 0, (ZT + ZW) / 2);
  const portas = [-3.6, -.4, 6, 9.2, 12.4];
  poe3(g, parede(100, 24, 3, portas.map(x => ({ x, y: 0, w: 2.8, h: 5.2, arco: true })), .06), muro, 0, YT, ZW);
  poe3(g, bloco(7, 5.4, .5, .02), escuro, -2, YT, ZW - 3.4); poe3(g, bloco(10, 5.4, .5, .02), escuro, 9.2, YT, ZW - 3.4);
  for (const x of portas) { poe3(g, bloco(3.6, .6, .5, .05), pd2, x, YT + 5.4, ZW + .25); for (const s of [-1, 1]) aresta('esc', x + s * 1.4, ZW, .04, YT, YT + 4.6, 'batente'); }
  poe3(g, bloco(100, .4, .4, .04), pd2, 0, YT + 11, ZW + .2);
  for (let k = 0; k < 14; k++) M.coluna3(g, -32.5 + k * 5, ZW - 1.6, 9, .55, '#f0e4c8', YT + 24);
  poe3(g, bloco(80, .9, 5, .05), pd, 0, YT + 33, ZW - 1.6);
  for (const [x, z, h, i] of [[-9.5, 17, 6.5, 1], [10.5, 19, 7, 3]]) { M.palma3(g, x, z, h, 0, i); aresta('esc', x, z, .2, 0, h * .8, 'palmeira'); }
  poe3(g, bloco(2.2, .45, .6, .04), pd2, -6, 0, 15.5); poe3(g, bloco(2.2, .45, .6, .04), pd2, 7.5, 0, 15.8); M.vaso(g, -4.2, 14.6, 1.1, '#b8683c'); M.vaso(g, -4.7, 14.9, .8, '#c88850'); M.vaso(g, 2.2, 12.5, 1.25, '#b8683c'); M.vaso(g, 1.65, 12.95, .85, '#c88850'); poe3(g, bloco(1.6, .42, .55, .04), pd2, 3.3, 0, 12.7);
  M.casa3(g, -17, 19, 6, 3.4, 5, { cor: '#dcc49c', i: 31, lados: false, r: .3 }); M.casa3(g, 18, 21, 7, 4, 5, { cor: '#e2caa0', i: 33, lados: false, r: -.3 }); }

// — PÁTIO do templo: lajes, colunata, muro com beiral, a porta de Nicanor (meia-lua de degraus, folhas de bronze), o santuário e as trombetas —
const pat = M.lugar('pat');
const ZG = -16.4, bronze = mat('liso', '#c8903a', { metalness: .8, roughness: .35 });
function trombeta(g, x, z) { const G = new THREE.Group(); G.position.set(x, 0, z); g.add(G);
  poe3(G, bloco(.5, .32, .5, .04), mat('madeira', '#6a4426'), 0, 0, 0);
  poe3(G, M.torno([[0, 0], [.07, 0], [.06, .12], [.07, .26], [.11, .36], [.17, .44], [.19, .46], [.15, .46], [0, .43]], 32), bronze, 0, .32, 0);
  poe3(G, new THREE.CircleGeometry(.14, 24), mat('liso', '#1a120c'), 0, .772, 0, { r: [-Math.PI / 2, 0, 0], sombra: false }); return G; }
const FP = [.6, -3.2], PB = [7.4, 6.0], PB2 = [7.4, 7.2], CH = [1.0, -2.97], BOCA = V3(CH[0], .78, CH[1]), RBOCA = .17;
{ const g = pat, pedra = mat('blocos', '#dcc498', { metros: 6 }), cal = mat('estuque', '#ece0c4', { roughness: .75, bumpScale: 1.5 });
  poe3(g, bloco(36, .1, 48, .02), mat('lajes', '#e0cca2'), 0, -.1, -1);
  for (let z = -13.5; z <= 18; z += 3.5) { M.coluna3(g, -11.6, z, 7.2, .42, '#ece0c4'); aresta('pat', -11.6, z, .42, 0, 7.2, 'coluna'); }
  poe3(g, bloco(1, .7, 33, .04), cal, -11.6, 7.2, 2.3); poe3(g, bloco(6, .35, 33, .03), mat('madeira', '#5a3a22'), -14.4, 7.9, 2.3);
  poe3(g, bloco(1.2, 10, 48, .05), pedra, -17.4, 0, -1); poe3(g, bloco(1.2, 10, 48, .05), pedra, 15.6, 0, -1);
  poe3(g, bloco(3.4, .32, 44, .03), mat('madeira', '#5e3e24'), 13.4, 6.6, -1);
  for (let z = -20; z <= 18; z += 4) poe3(g, bloco(.28, .7, .26, .03), mat('madeira', '#6e4a2c'), 14.85, 5.9, z);
  for (const z of [-11, -7, -3, 1]) trombeta(g, 13.8, z);
  trombeta(g, CH[0], CH[1]);
  poe3(g, parede(36, 10, 1.2, [{ x: 0, y: 0, w: 4.2, h: 6.6, arco: true }], .05), pedra, 0, 0, 23.6);
  poe3(g, parede(36, 11, 1.2, [{ x: 0, y: 1.54, w: 4.4, h: 6.6, arco: true }], .05), pedra, 0, 0, ZG);
  for (const s of [-1, 1]) aresta('pat', s * 2.2, ZG, .05, 1.54, 8.1, 'batente');
  poe3(g, bloco(9.6, 5, 1.2, .08), pedra, 0, 11, ZG - .6); poe3(g, bloco(10.4, .5, 1.8, .05), cal, 0, 16, ZG - .6);
  for (const s of [-1, 1]) { aresta('pat', s * 4.8, ZG - .6, .05, 11, 16, 'torre'); const Fo = new THREE.Group(); Fo.position.set(s * 2.2, 1.54, ZG - 1.2); Fo.rotation.y = -s * 1.25; g.add(Fo); poe3(Fo, bloco(2.15, 6.2, .14, .02), bronze, -s * 1.08, 0, 0); }
  for (let i = 0; i < 7; i++) poe3(g, new THREE.CylinderGeometry(7 - i * .5, 7 - i * .5, .22, 72, 1, false, -Math.PI / 2, Math.PI), cal, 0, i * .22 + .11, ZG + .002);
  poe3(g, bloco(36, 1.54, 30, .03), cal, 0, 0, ZG - 16.2);
  poe3(g, bloco(22, 26, 10, .1), mat('estuque', '#f4ecdc', { roughness: .6 }), 0, 1.54, ZG - 30); poe3(g, bloco(8, 14, .6, .03), mat('liso', '#2a1c12'), 0, 4.5, ZG - 24.75);
  poe3(g, bloco(22.6, 1, 10.6, .05), M.ouro(), 0, 27.5, ZG - 30); for (let k = 0; k < 11; k++) poe3(g, new THREE.ConeGeometry(.25, 1.1, 10), M.ouro(), -10 + k * 2, 28.5, ZG - 25.3); }
// a luz de Deus (só luz: coluna que desce de fora do quadro até a poça, sobre o publicano) e as moedas do dízimo
const luzD = mkCil(.55, 16, '#ffe0a0', '#fff6dc'), poca = mkPoca(); luzD.G.position.set(PB2[0] + .55, 8, PB2[1]); poca.position.set(PB2[0] + .3, .02, PB2[1]);   // o eixo meio metro atrás dele (a câmera olha para +x): a luz cai sobre ele sem lavar o rosto (regra 13)
const moedas3 = Array.from({ length: 3 }, () => { const m = poe3(pat, new THREE.CylinderGeometry(.032, .032, .008, 20), M.ouro(), 0, -5, 0, { sombra: false }); m.visible = false; return m; });
S.resets.push(() => { moldura(false); luzSobre(luzD, poca, 0); moedas3.forEach(m => { m.visible = false; }); ARESTAS.teste = []; S.sobe = null; S.moedas = null; });

// ——— PRIMEIRO PLANO de cada plano (regra 2: algo perto da câmera): pedras e capim na encosta, jarros de pedra e banco no templo.
//     Cada grupo é preso ao seu plano e fica escondido em todos os outros (regra 138); nada a menos de 1 m de quem está no plano.
const PERTO = {}, PERTO_LOG = [];
const tufo = (g, x, z, y, s = 1, sem = 1) => { const folha = ['#8a9a4a', '#a8a860', '#9a9450'].map(c => mat('liso', c)), cone = new THREE.ConeGeometry(.03, .5, 5); for (let q = 0; q < 11; q++) poe3(g, cone, folha[(sem + q) % 3], x + (rnd(sem * 11 + q) - .5) * .32 * s, y + .22 * s, z + (rnd(sem * 13 + q) - .5) * .32 * s, { r: [(rnd(sem + q * 7) - .5) * .8, 0, (rnd(sem * 5 + q) - .5) * .8], s: s * (.8 + rnd(sem + q) * .6) }); };
// cada item: [x na tela, y do TOPO na tela, tipo, escala, altura do topo em m]: a peça fica no chão, na distância em que o topo aparece nesse ponto (a base sai pela borda de baixo)
function perto(lg, nome, C, Lk, fov, itens, gente, hFn = () => 0, dMax = 7) { const G = new THREE.Group(); lg.add(G); G.visible = false; PERTO[nome] = G;
  const c = new THREE.PerspectiveCamera(fov, 1080 / 1920, .05, 900); c.position.set(...C); c.lookAt(...Lk); c.updateMatrixWorld(); const yaw = Math.atan2(C[0] - Lk[0], C[2] - Lk[2]);
  itens.forEach(([sx, sy, tipo, s, hT], i) => { const d = V3(sx, sy, .5).unproject(c).sub(c.position).normalize(); if (d.y > -.02) return; const hz = Math.hypot(d.x, d.z);
    let D = 2, y = 0; for (let k = 0; k < 6; k++) { y = hFn(C[0] + d.x / hz * D, C[2] + d.z / hz * D); D = (C[1] - (y + hT)) / (-d.y / hz); }
    const x = C[0] + d.x / hz * D, z = C[2] + d.z / hz * D; if (D < 1.3 || D > dMax || gente.some(([px, pz]) => Math.hypot(px - x, pz - z) < 1.0)) return; PERTO_LOG.push(`${nome} ${tipo} ${D.toFixed(1)} m`);
    if (tipo === 'pedra') M.pedra3(G, x, z, s, y, '#a2937a', i + 3); else if (tipo === 'tufo') tufo(G, x, z, y, s, i + 5); else if (tipo === 'vaso') M.vaso(G, x, z, s, ['#a8785a', '#b88a66'][i % 2], y);
    else if (tipo === 'banco') { const B = new THREE.Group(); B.position.set(x, y, z); B.rotation.y = yaw; G.add(B); const pd = mat('estuque', '#d6c4a0', { bumpScale: 3 }); poe3(B, bloco(1.4 * s, .1, .5 * s, .03), pd, 0, .4 * s, 0); for (const e of [-1, 1]) poe3(B, bloco(.22 * s, .4 * s, .42 * s, .03), pd, e * .5 * s, 0, 0); } }); }
const IT_E = [[-.74, -.78, 'pedra', .75, .6], [-.5, -.86, 'tufo', 1.7, 1.0], [.76, -.74, 'tufo', 1.9, 1.15], [.55, -.86, 'pedra', .6, .48]], IT_T = [[-.76, -.72, 'vaso', 1.3, 1.04], [-.52, -.84, 'vaso', .85, .68], [.72, -.8, 'banco', 1.1, .5]];
const IT_20 = [[-.74, -.74, 'pedra', .75, .6], [-.46, -.84, 'tufo', 1.7, 1.0], [.78, -.8, 'tufo', 1.9, 1.15]];   // r4: a câmera do 20 fica longe e no alto, a pedra e os tufos ficam a até 16 m dela (as pessoas estão a mais de 16)
const GE = Object.values({ jesus: [-.95, -.35], org1: [.95, -.55], org2: [2.3, -.8], pobre: [.05, .45], p1: [-1.65, -1.1], p1d: [-1.8, .1], o1m: [1.5, .48], o1f: [2.0, .9], pd: [1.0, .05], pc: [.7, -.55], o2a: [2.2, -.35], o2d: [2.2, .05], o2f: [2.7, .4] });
for (const [n, [C, Lk, f]] of Object.entries(CE)) perto(enc, n, C, Lk, f, n === '20' ? IT_20 : IT_E, GE, (x, z) => hE(x, z), n === '20' ? 16 : 7);
const GT = [FP, PB, PB2, CH, [-7.13, -8.93], [-8.1, -8.71], [3.0, 1.4], [2.6, .6], [7.5, 6.9], [1.0, -2.2]];
for (const [n, C, Lk, f] of [['05a', [-.97, 1.56, -2.37], [2.45, 1.32, .68], 37], ['05b', [7.78, 1.7, 2.43], [7.34, 1.3, 6.59], 40.5], ['06', [2.35, .95, 2.5], [.65, 1.48, -2.91], 33.7], ['07', [1.2, 1.34, .6], [.6, 1.68, -3.2], 37.8], ['08', [3.95, 1.84, .35], [-2.65, 1.33, -5.88], 31.1],
  ['10', [.49, 1.52, 2.54], [.86, 1.21, -2.89], 38.6], ['11', [2.6, 2.25, 11.8], [8.5, 1.33, 3.44], 35.9], ['12', [5.2, 1.48, 9.6], [7.62, 1.3, 5.59], 35.4], ['13', [2.14, 1.11, 7.09], [6.58, 1.18, 6.26], 39.8], ['14', [6.7, 1.64, 9.4], [7.52, 1.45, 5.08], 36.5],
  ['16', [-.38, 1.4, 9.69], [8.1, 1.4, 6.84], 36.5], ['17', [-2.21, 1.54, 1.0], [.45, 1.42, -3.12], 33.9]]) perto(pat, n, C, Lk, f, IT_T, GT);
perto(esc, '04', [6.28, 3.1, 17.38], [.76, 1.92, 8.83], 28.5, [[-.8, -.9, 'vaso', 1.25, 1.04], [-.58, -.95, 'vaso', .85, .68]], [[-.3, 8.93], [-.3, 7.03], [1.1, 9.53], [1.1, 7.63]], (x, z) => yEsc(z));   // r2: com a altura dos degraus (antes nada cabia no canto de baixo do 04)
S.resets.push(() => { for (const k in PERTO) PERTO[k].visible = false; });
const vePerto = () => { const n = S.cena.split(' ')[0]; if (PERTO[n]) PERTO[n].visible = true; };
window.PERTO_LOG = PERTO_LOG;

// ═════════ LUZ ═════════
const TARDE = { top: '#4c88ec', hor: '#b4d0f2', hs: '#ffe4c8', hg: '#6a5a40', hi: 1.1, kc: '#ffc27e', ki: 4.0, sol: [-12, 7.5, 3], fog: '#e6c6a6', fn: 28, ff: 175, luz: '#fff2e2', exp: .95, ext: 12 };
const OURO = { top: '#eeb466', hor: '#ffe8bc', hs: '#ffe6c4', hg: '#8a6a48', hi: 1.05, kc: '#ffd494', ki: 4.2, sol: [13, 10, 3], fog: '#f2d6a6', fn: 30, ff: 190, luz: '#fff4e2', exp: .78, ext: 16 };
const PATIO = { ...OURO, sol: [13, 11, -5], exp: 1.0, ext: 16 };

let L;
const G = (k, x, z, p, y = 0, yc = y) => { pessoa(k, x, z, { e: 'serenoN', blink: B(S.t, k.length * 7 + x * 3), look: 0, semSombra: true, ...SOLTO_O, ...p }, L, y); M.contatoEm(x, yc, z, .95, .6); };
// caminho por pontos [x, z], k = 0..1 pelo comprimento
const caminho = (pts, k) => { const ls = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), tot = ls.reduce((a, b) => a + b, 0); let d = clamp(k) * tot;
  for (let i = 0; i < ls.length; i++) { if (d <= ls[i] || i === ls.length - 1) { const q = clamp(d / ls[i]); return [lerp(pts[i][0], pts[i + 1][0], q), lerp(pts[i][1], pts[i + 1][1], q)]; } d -= ls[i]; } };
const anda = (t, a, b, f = 7, ph = 0) => (t > a && t < b ? passo(t, f, ph) : {});
// os lugares da encosta (r2: TODOS aparecem em todo plano da encosta em que o lugar cabe; o org2 e Jesus têm lugar fixo do 01 ao 21; a p1, do 01 ao 15 e do 18 ao 21)
const EN = { jesus: [-.95, -.35, 0], org1: [.95, -.55, HL], org2: [2.3, -.8, HL], pobre: [.05, .45, 0], p1: [-1.65, -1.1, 0] };
// r5 · do 18 ao 21 (depois da história) a mulher está do outro lado de Jesus, mais à frente: um lugar SÓ nos quatro planos. No 18, no 19 e no 21 ela e Jesus
//   ficam totalmente fora do quadro; no 20 os cinco aparecem com chão entre cada um. Jesus não muda de lugar no vídeo inteiro.
const EN2 = { ...EN, p1: [-1.8, .1, 0] };
// no 18 os DOIS orgulhosos descem da laje (cada um pelo seu degrau) e ficam embaixo; no 19 o pobre sobe para o lugar alto
const ORG1_C = [[.95, -.55], [1.0, .05], [2.0, .9]], ORG2_C = [[2.3, -.8], [2.2, -.35], [2.2, .05], [2.7, .4]], POBRE_C = [[.05, .45], [1.0, .05], [.7, -.55]];
const PEITO_D = { ...SOLTO_O, ...ikRamo(1, 338, 505, 1) };   // a mão DIREITA deitada no peito (espelho do PEITO_I)
const KD = t => clamp((t - P('cai') + .55) / 1.0), KD2 = t => clamp((t - P('cai') + .55) / .9);   // a descida dos dois (do 18), em função do tempo (o org2 um pouco mais rápido: chega embaixo antes do corte)
// r3 · a altura dos pés na descida é função do TEMPO: cada degrau desce em DESCE_S s (smoothstep), começando no instante em que o pé chega
//   à borda (onde o hBanco começa a cair). O pé nunca fica abaixo do degrau (a rampa é mais lenta que a borda) e não há pulo de um quadro.
const DESCE_S = .4;
const degraus = (pts, t0, dur) => { const hs = [], N = 2000; for (let i = 0; i <= N; i++) { const [x, z] = caminho(pts, i / N); hs.push(hBanco(x, z)); }
  const out = [], tt = i => t0 + i / N * dur; let i = 1;
  while (i <= N) { const d = hs[i] - hs[i - 1]; if (Math.abs(d) < 1e-9) { i++; continue; } const sg = Math.sign(d); let j = i; while (j < N && Math.sign(hs[j + 1] - hs[j]) === sg) j++;
    const dh = hs[j] - hs[i - 1]; if (Math.abs(dh) > .01) out.push(sg < 0 ? [tt(i - 1), dh] : [tt(j) - DESCE_S, dh]); i = j + 1; }   // descida: começa quando o pé chega à borda; subida: termina quando o pé chega em cima
  return { h0: hs[0], out }; };
const yDesce = (D, t) => D.out.reduce((y, [te, dh]) => y + dh * ease(t, te, te + DESCE_S), D.h0);
const D_ORG1 = degraus(ORG1_C, P('cai') - .55, 1.0), D_ORG2 = degraus(ORG2_C, P('cai') - .55, .9), D_POBRE = degraus(POBRE_C, P('levantado') - .5, F('levantado') + .2 - (P('levantado') - .5));
window.DEGRAUS = { org1: D_ORG1, org2: D_ORG2, pobre: D_POBRE };
window.CAMINHOS = { ORG1_C, ORG2_C, POBRE_C, DEP: EN2 };
// quem está na encosta e não é o assunto do plano: cada um no seu lugar, na pose que tinha (fase: 'antes' do 18, 'depois' do 19)
function ouvintes(t, fase, sem = [], LG = EN) { const dep = fase === 'depois', sob = fase !== 'antes';
  const Q = { jesus: () => G('jesus', ...LG.jesus.slice(0, 2), { e: 'calmo', look: .3, ...(dep ? {} : gesto(TU_D2, 1)) }),
    org1: () => (sob ? G('org1', ORG1_C[2][0], ORG1_C[2][1], { e: 'abatido', queixo: .35, look: -.3 }) : G('org1', EN.org1[0], EN.org1[1], { e: 'sorrisoFalso', ergue: .5, look: -.75, ...ORGULHO() }, HL)),
    org2: () => (sob ? G('org2', ORG2_C[3][0], ORG2_C[3][1], { e: 'abatido', queixo: .35, look: -.3, cruza: true }) : G('org2', EN.org2[0], EN.org2[1], { e: 'firme', ergue: .4, look: -.7, cruza: true }, HL)),
    pobre: () => (dep ? G('pobre', POBRE_C[2][0], POBRE_C[2][1], { e: 'alegre', look: .2 }, HL) : G('pobre', EN.pobre[0], EN.pobre[1], { e: 'sad', queixo: .4, look: .5 })),
    p1: () => G('p1', ...LG.p1.slice(0, 2), { e: 'serenoN', look: .3, ...(dep ? PEITO_D : {}) }) };   // no silêncio (20) a mulher leva a mão ao peito (a mão longe da do pobre)
  for (const [k, f] of Object.entries(Q)) if (!sem.includes(k)) f(); }
const enc_ = (C = TARDE, alvo = [.4, 0, 0]) => { mostra('enc'); L = M.clima(C, alvo); vePerto(); };
const pat_ = (alvo) => { mostra('pat'); L = M.clima(PATIO, alvo); vePerto(); };
const ORGULHO = (k = 1) => gesto(PEITO_R, k);
// "tu": a palma para cima estendida na direção de quem é citado (regra 58), o braço quase esticado e o cotovelo ABAIXO do ombro (v 472).
//   O caminho do gesto() sobe por dentro (o cotovelo parado junto do corpo, a mão rente ao peito até v 535) e depois vai para fora a v 535:
//   a mão só passa de v 552 já a 286 px do meio (a conta Q da auditoria pede < 200) e o fim fica 25 px acima da faixa do quadril (v 585).
//   (r2: o alvo antigo, (503, 572), ficava 3 px além do limite da conta Q; quadro a quadro em scratch/v171/r2/caminho_tu.txt)
const TU_D2 = { ...SOLTO_O, ...ikFora(1, 586, 560), concha: 'd' }, TU_E2 = { ...SOLTO_O, ...ikFora(-1, 14, 560), concha: 'e' };
// troca de pose segura (regras 4/48/82): cada braço que muda desce pelo caminho do gesto até o solto e sobe pelo caminho do gesto até B
const vai = (Ap, Bp, k) => { k = clamp(k); const o = { ...Ap }; for (const sd of [-1, 1]) { const [a, b] = sd < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'], pa = _angPad(Ap), pb = _angPad(Bp); if (Math.abs(pa[a] - pb[a]) < 1e-3 && Math.abs(pa[b] - pb[b]) < 1e-3) continue; const q = k < .5 ? gesto(Ap, 1 - 2 * k) : gesto(Bp, 2 * k - 1); o[a] = q[a]; o[b] = q[b]; }
  for (const f of ['concha', 'palmas', 'dedo']) { delete o[f]; if (k > .5 && Bp[f]) o[f] = Bp[f]; if (k <= .5 && Ap[f]) o[f] = Ap[f]; } return o; };   // a mão no ALTO do peito, o queixo para cima: "me acho muito certo"
// troca de expressão ANIMADA de olhos abertos (regra 72): A → [T, e] em passos; o do meio é 'serenoN' (olhos abertos, sem sobrancelha),
//   nenhuma piscada forçada e nenhum quadro de olho fechado com sobrancelha em V (r2: as trocas do 16 e do 18 caíam num quadro só, na palavra)
const passa = (t, A, passos) => passos.reduce((e, [T, E]) => (t >= T ? E : e), A);
const COINS_A = () => P('dizimo') - .05, COINS_B = () => P('dizimo') + .3;

const desenha = TL.planos([
  // 01 · Jesus fala com o pessoal (os "certos" no alto da laje; o pobre embaixo; a mulher atrás, do lado de Jesus; o 2º orgulhoso fica fora do quadro, no lugar dele)
  { ate: ['que', 1], cena: '01 jesus fala ao pessoal', foco: ['jesus', 'org1', 'pobre', 'p1'], alt: .25, fn: (t, { a, b }) => { enc_(TARDE, [.2, 0, -.3]);
    const r4 = S.teste === 'cabecasR4'; camAt(...(r4 ? [[-1.90, 1.39, 7.93], [-.20, 1.06, -.84], 39.2] : CE['01']));
    G('jesus', EN.jesus[0], EN.jesus[1], { e: fala(t, .08, 1.55, 'falaCalmo', 'calmo'), look: .45, ...gesto(TU_D2, ease(t, .25, .75)) });
    G('org1', EN.org1[0], EN.org1[1], { e: 'sorrisoFalso', ergue: .35, look: -.5, ...ORGULHO() }, EN.org1[2]);
    G('org2', EN.org2[0], EN.org2[1], { e: 'firme', ergue: .4, look: 0, cruza: true }, EN.org2[2]);
    G('pobre', EN.pobre[0], EN.pobre[1], { e: 'sad', queixo: .25, look: -.4 });
    G('p1', r4 ? -1.4 : EN.p1[0], r4 ? -1.3 : EN.p1[1], { e: 'serenoN', look: .3 }); } },
  // 02 · "se acha muito certo e fica olhando os outros de cima" (câmera baixa, do lado do pobre; Jesus e a mulher ficam fora do quadro)
  { ate: ['ai', 1], cena: '02 olhando de cima', foco: ['org1', 'org2', 'pobre'], alt: .25, fn: (t, { a, b }) => { enc_(TARDE, [.8, 0, -.4]);
    camAt(...CE['02']);
    const ol = ease(t, P('olhando') - .3, P('olhando') + .2);
    G('org1', EN.org1[0], EN.org1[1], { e: 'sorrisoFalso', ergue: lerp(.35, .5, ease(t, P('certo') - .2, P('certo') + .3)), look: lerp(-.5, -.75, ol), ...ORGULHO() }, EN.org1[2]);
    G('org2', EN.org2[0], EN.org2[1], { e: 'firme', ergue: .4, look: lerp(0, -.7, ol), cruza: true }, EN.org2[2]);
    G('pobre', EN.pobre[0], EN.pobre[1], { e: 'sad', queixo: lerp(.25, .4, ol), look: lerp(-.4, .5, ol) });
    G('jesus', EN.jesus[0], EN.jesus[1], { e: 'calmo', look: .3 });   // r5: totalmente fora do quadro, com o braço ABAIXADO (estendido, a mão entrava pela borda da esquerda)
    ouvintes(t, 'antes', ['org1', 'org2', 'pobre', 'jesus']); } },
  // 03 · "aí ele manda uma história" (a mulher atrás, à esquerda; os outros fora do quadro, à direita)
  { ate: 'dois', cena: '03 jesus conta', foco: ['jesus'], alt: .4, fn: (t, { a, b }) => { enc_(TARDE, [-1, 0, -.6]);
    camAt(...CE['03']);
    G('jesus', EN.jesus[0], EN.jesus[1], { e: fala(t, a, b - .1, 'falaCalmo', 'calmo'), look: .45, ...vai(TU_D2, PALMAS_C, ease(t, P('historia') - .35, P('historia') + .05)) });
    ouvintes(t, 'antes', ['jesus']); } },
  // 04 · (parábola) "dois homens sobem no templo pra orar"
  { ate: ['um', 2], cena: '04 sobem a escadaria', foco: ['fariseu', 'publicano'], alt: .25, fn: (t, { a, b }) => { mostra('esc'); L = M.clima(OURO, [.4, 1.5, 8.5]); vePerto();
    camAt([6.28, 3.1, 17.38], [.76, 1.92, 8.83], 28.5); moldura(true); const k = (t - a) / (b - a);
    const zf = lerp(8.93, 7.03, k), zp = zf + .6;   // r5: sobem LADO A LADO (o publicano meio passo atrás), com vão entre os dois do começo ao fim
    G('fariseu', -.3, zf, { e: 'sorrisoFalso', ergue: .3, bolsaCinto: true, ...passo(t, 7) }, yEsc(zf));
    G('publicano', 1.1, zp, { e: 'sad', queixo: .3, ...passo(t, 6.4, 1.3) }, yEsc(zp)); } },
  // 05a · "um fariseu" (entra no pátio de queixo erguido)
  { ate: ['um', 3], cena: '05a um fariseu', foco: ['fariseu'], alt: .4, fn: (t, { a, b }) => { pat_([2.4, 0, .8]);
    camAt([-.97, 1.56, -2.37], [2.45, 1.32, .68], 37); moldura(true); const [x, z] = caminho([[3.0, 1.4], [2.6, .6]], (t - a) / (b - a));
    G('fariseu', x, z, { e: 'sorrisoFalso', ergue: .3, bolsaCinto: true, ...passo(t, 7) }); } },
  // 05b · "e um publicano" (para lá atrás, perto da entrada, e baixa a cabeça)
  { ate: ['o', 1], cena: '05b um publicano', foco: ['publicano'], alt: .4, fn: (t, { a, b }) => { pat_([7.4, 0, 6.2]);
    camAt([7.78, 1.70, 2.43], [7.34, 1.30, 6.59], 40.5); moldura(true); const k = clamp((t - a) / .6), [x, z] = caminho([[7.5, 6.9], PB], k);
    G('publicano', x, z, { e: 'sad', queixo: lerp(.25, .45, ease(t, a + .6, a + 1.0)), ...anda(t, a - 1, a + .6, 6.4, 1.3) }); } },
  // 06 · "o fariseu fica em pé, bem seguro de si, e solta:"
  { ate: ['deus', 1], cena: '06 fica em pe', foco: ['fariseu'], alt: .4, fn: (t, { a, b }) => { pat_([.6, 0, -3]);
    camMove(t, a, b, [2.5, .94, 2.7], [2.35, .95, 2.5], [.67, 1.46, -2.91], [.65, 1.48, -2.91], 33.7); moldura(true); const k = clamp((t - a) / (P('pe') - a)), [x, z] = caminho([[1.0, -2.2], FP], k);
    G('fariseu', x, z, { ...troca(t, P('solta') + .35, 'sorrisoFalso', 'firme'), ergue: lerp(.3, .5, ease(t, P('seguro') - .2, P('seguro') + .3)), bolsaCinto: true, ...anda(t, a - 1, P('pe'), 7), ...flexiona(SOLTO_O, PEITO_I, ease(t, P('seguro') - .3, P('seguro') + .3)) }); } },
  // 07 · "Deus, valeu porque eu não sou como o resto:"
  { ate: 'ladrao', cena: '07 deus valeu', foco: ['fariseu'], alt: .4, fn: (t, { a, b }) => { pat_([.6, 0, -3]);
    camMove(t, a, b, [1.27, 1.32, .87], [1.2, 1.34, .6], [.6, 1.68, -3.2], [.6, 1.68, -3.2], 37.8); moldura(true);
    const ab = ease(t, a + .05, a + .45), re = ease(t, P('resto') - .3, P('resto') + .1);
    G('fariseu', FP[0], FP[1], { e: fala(t, a, b - .05, 'falaFirme', 'firme'), ergue: lerp(.5, .55, ab), look: lerp(0, -.55, re), bolsaCinto: true, ...(re > 0 ? vai(LIVRE, TU_E2, re) : vai(PEITO_I, LIVRE, ab)) }); } },
  // 08 · "ladrão, injusto, adúltero..." (o olhar e a palma para o grupo dos outros que oram, lá atrás: ninguém em particular)
  { ate: ['nem', 1], cena: '08 ladrao injusto', foco: ['fariseu'], alt: .4, fn: (t, { a, b }) => { pat_([-.6, 0, -4]);
    camMove(t, a, b, [4.11, 1.85, .51], [3.95, 1.84, .35], [-2.63, 1.33, -5.88], [-2.65, 1.33, -5.88], 31.1); moldura(true);
    G('fariseu', FP[0], FP[1], { e: fala(t, a, b - .1, 'falaFirme', 'firme'), ergue: .55, look: -.55, bolsaCinto: true, ...TU_E2 });
    G('f1', -8.1, -8.71, { e: 'serenoN', queixo: .3, ...ORA, ora: true }); G('f2', -7.13, -8.93, { e: 'serenoN', queixo: .3, ...ORA, ora: true }); } },   // o velho (pele mais escura) fica onde o fundo atrás da cabeça é mais escuro   // a palma e o olhar vão para o GRUPO que ora (a mulher e o velho), não para uma pessoa só
  // 09 · "nem como esse publicano aí;" (lá atrás, longe)
  { ate: ['eu', 2], cena: '09 esse publicano', foco: ['fariseu', 'publicano'], alt: .25, fn: (t, { a, b }) => { pat_([3.5, 0, 1]);
    camAt([-7.18, 1.94, -11.35], [3.964, 1.15, .6925], 15.6); moldura(true);   // r2: 0,35° para a esquerda (a mão estendida do fariseu fica a ≥ 5% da borda); r5: a moldura tinha ficado dentro deste comentário
    G('fariseu', FP[0], FP[1], { e: fala(t, a, b - .1, 'falaFirme', 'firme'), ergue: .55, look: lerp(-.55, .7, ease(t, a + .1, a + .5)), bolsaCinto: true, ...vai(TU_E2, TU_D2, ease(t, a + .1, a + .5)) });
    G('publicano', PB[0], PB[1], { e: 'sad', queixo: .45 }); } },
  // 10 · "eu jejuo duas vezes por semana e dou dízimo de tudo" (a mão no peito; as moedas caem na boca da trombeta)
  { ate: ['do', 1], cena: '10 dou o dizimo', foco: ['fariseu'], alt: .4, fn: (t, { a, b }) => { pat_([.8, 0, -3]);
    camAt([.49, 1.52, 2.54], [.86, 1.21, -2.89], 38.6); moldura(true);
    poe('fariseu', FP[0], FP[1]); const alvoB = (S.teste === 'moedaFora' ? BOCA.clone().add(V3(RBOCA + .001, 0, 0)) : BOCA.clone());
    const SOBRE = { ...SOLTO_O, ...maoNo('fariseu', 1, alvoB.clone().add(V3(0, .14, 0))), concha: 'd' }, BOLSA = { ...SOLTO_O, ...ikG(1, 392, 690) };
    const t1 = P('dou') - .55, t2 = t1 + .3, t3 = t2 + .05, tc = COINS_A(), td = COINS_B(), t4 = td + .35, t5 = t4 + .4;
    let pose; if (t < t1) pose = vai(TU_D2, PEITO_I, ease(t, a + .05, a + .45)); else if (t < t2) pose = vai(PEITO_I, BOLSA, ease(t, t1, t2)); else if (t < t3) pose = BOLSA; else if (t < t4) pose = vai(BOLSA, SOBRE, ease(t, t3, tc - .02)); else pose = vai(SOBRE, SOLTO_O, ease(t, t4, t5));
    const temMoedas = t >= t2 + .05 && t < tc;
    G('fariseu', FP[0], FP[1], { e: t < P('dou') ? fala(t, a, P('semana') + .4, 'falaFirme', 'firme') : 'sorrisoFalso', ergue: .55, look: t > t3 ? .4 : lerp(.7, .1, ease(t, a + .05, a + .45)), bolsaCinto: true, ...pose, ...(temMoedas ? { moedas: 'd' } : {}) });
    if (t >= tc && t < td + .02) { const H = maoW('fariseu', 1), q = ease(t, tc, td); moedas3.forEach((m, i) => { const qq = clamp(q * 1.1 - i * .05); m.visible = qq < 1; m.position.set(lerp(H.x, alvoB.x, qq) + (i - 1) * .02, lerp(H.y + .05, alvoB.y - .02, qq * qq), lerp(H.z, alvoB.z, qq)); m.rotation.set(qq * 3 + i, i, qq * 2); }); }
    if (t >= tc) S.moedas = { P: alvoB, boca: BOCA, r: RBOCA }; } },
  // 11 · "do outro lado, o publicano fica lá atrás," (na sombra do beiral)
  { ate: ['nem', 2], cena: '11 la atras', foco: ['publicano'], alt: .3, fn: (t, { a, b }) => { pat_([6, 0, 4]);
    camMove(t, a, b, [2.37, 2.32, 12.24], [2.6, 2.25, 11.8], [8.57, 1.33, 3.44], [8.5, 1.33, 3.44], 35.9); moldura(true);
    G('publicano', PB[0], PB[1], { e: 'sad', queixo: .45 }); } },
  // 12 · "nem levanta os olhos,"
  { ate: 'bate', cena: '12 olhos baixos', foco: ['publicano'], alt: .4, fn: (t, { a, b }) => { pat_([7.4, 0, 5.6]);
    camMove(t, a, b, [5.1, 1.5, 9.9], [5.2, 1.48, 9.6], [7.64, 1.32, 5.59], [7.62, 1.3, 5.59], 35.4); moldura(true);
    G('publicano', PB[0], PB[1], { e: 'sad', queixo: lerp(.45, .6, ease(t, P('levanta') - .1, P('olhos'))) }); } },
  // 13 · "bate no peito e só fala:"
  { ate: ['deus', 2], cena: '13 bate no peito', foco: ['publicano'], alt: .4, fn: (t, { a, b }) => { pat_([7.4, 0, 5.6]);
    camAt([2.14, 1.11, 7.09], [6.58, 1.18, 6.26], 39.8); moldura(true);
    const ent = ease(t, a, a + .3), bat = t > a + .3 && t < a + .3 + 2.5 / 1.9 ? .45 * Math.max(0, Math.sin((t - a - .3) * Math.PI * 2 * 1.9)) : 0;   // r2: TRÊS batidas (a mão sai ~50 px do peito e volta em 30,90 / 31,40 / 31,93 s; o cotovelo fica junto do corpo)
    G('publicano', PB[0], PB[1], { e: 'sad', queixo: .6, ...flexiona(SOLTO_O, PEITO_I, ent * (1 - bat)) }); } },
  // 14 · "Deus, tem misericórdia de mim, eu sou pecador"
  { ate: ['e', 6], cena: '14 misericordia', foco: ['publicano'], alt: .4, fn: (t, { a, b }) => { pat_([7.4, 0, 5.6]);
    camMove(t, a, b, [6.64, 1.67, 9.76], [6.7, 1.64, 9.4], [7.54, 1.47, 5.08], [7.52, 1.45, 5.08], 36.5); moldura(true);
    G('publicano', PB[0], PB[1], { e: fala(t, a, F('pecador') - .05, 'falaTriste', 'sad'), queixo: .6, ...PEITO_I }); } },
  // 15 · "e Jesus vira e crava:"
  { ate: ['quem', 1], cena: '15 jesus vira', foco: ['jesus'], alt: .4, fn: (t, { a, b }) => { enc_(TARDE, [-1, 0, -.6]);
    camAt(...CE['15']);
    const v = ease(t, P('vira') - .15, F('vira') + .1);
    G('jesus', EN.jesus[0], EN.jesus[1], { e: 'calmo', look: lerp(-.45, .6, v), cabeca: lerp(-4, 5, v), ...gesto(TU_D2, ease(t, P('crava') - .2, P('crava') + .3)) });
    ouvintes(t, 'antes', ['jesus']); } },
  // 16 · "quem sai daqui justificado é esse publicano," (sai na direção da porta e a luz cai sobre ele)
  { ate: ['nao', 2], cena: '16 justificado', foco: ['publicano'], alt: .3, fn: (t, { a, b }) => { pat_([7.4, 0, 6.6]);
    camAt([-.38, 1.4, 9.69], [8.1, 1.4, 6.84], 36.5); moldura(true);
    const k = clamp((t - a) / 1.05), [x, z] = caminho([PB, PB2], k), o = ease(t, P('justificado') + .16, P('justificado') + .6);   // acende quando ele já entrou na poça (eixo dentro da meia-largura)
    luzSobre(luzD, poca, o); S.perdao = { quem: 'publicano', C: luzD };
    G('publicano', x, z, { e: passa(t, 'sad', [[P('justificado') - .36, 'serenoN'], [F('justificado') + .33, 'alegre']]), queixo: lerp(.45, .1, ease(t, P('justificado') + .2, P('justificado') + .8)), ...anda(t, a - .5, a + 1.05, 6.4, 1.3) }); } },
  // 17 · "não o outro."
  { ate: ['porque', 2], cena: '17 nao o outro', foco: ['fariseu'], alt: .4, fn: (t, { a, b }) => { pat_([.6, 0, -3]);
    camAt([-2.21, 1.54, 1.0], [.45, 1.42, -3.12], 33.9); moldura(true);
    G('fariseu', FP[0], FP[1], { e: 'firme', ergue: .45, look: .3, bolsaCinto: true, cruza: true }); } },
  // 18 · "porque no fim, quem se exalta cai," (os DOIS orgulhosos descem da laje, cada um pelo seu degrau, e baixam a cabeça)
  { ate: ['e', 9], cena: '18 quem se exalta cai', foco: ['org1'], alt: .3, fn: (t, { a, b }) => { enc_(TARDE, [1.8, 0, .2]);
    camAt(...CE['18']);
    const k = KD(t), k2 = KD2(t), [x, z] = caminho(ORG1_C, k), [x2, z2] = caminho(ORG2_C, k2), cab = ease(t, P('cai') + .1, P('cai') + .5);
    G('org1', x, z, { e: passa(t, 'sorrisoFalso', [[P('fim') + .3, 'serenoN'], [F('cai') + .37, 'abatido']]), ergue: lerp(.5, 0, k), queixo: lerp(0, .35, cab), look: lerp(-.75, 0, ease(t, a, a + .5)), ...ORGULHO(1 - ease(t, P('cai') - .1, P('cai') + .35)), ...anda(t, P('cai') - .55, P('cai') + .45, 7) }, yDesce(D_ORG1, t), hBanco(x, z));
    G('org2', x2, z2, { e: passa(t, 'firme', [[P('fim') + .3, 'serenoN'], [F('cai') + .37, 'abatido']]), ergue: lerp(.4, 0, k2), queixo: lerp(0, .35, cab), look: lerp(-.7, -.3, ease(t, a, a + .5)), cruza: true, ...anda(t, P('cai') - .55, P('cai') + .35, 7, 1.1) }, yDesce(D_ORG2, t), hBanco(x2, z2));
    ouvintes(t, 'antes', ['org1', 'org2'], EN2); } },
  // 19 · "e quem se humilha é levantado." (o humilde sobe para o lugar alto; os outros ficam fora do quadro, nos seus lugares)
  { ate: ['fica', 4], cena: '19 levantado', foco: ['pobre'], alt: .4, fn: (t, { a, b }) => { enc_(TARDE, [.6, 0, 0]);
    camAt(...CE['19']);
    const T0 = P('levantado') - .5, T1 = F('levantado') + .2, pos = tt => { const k = clamp((tt - T0) / (T1 - T0)), [x, z] = caminho(POBRE_C, k); return [x, z, yDesce(D_POBRE, tt)]; };
    let [x, z, y] = pos(t); if (S.teste === 'levantaLimite') y *= S.escTeste || 1;
    const top = (tt, e = 1) => { const [x1, z1, y1] = pos(tt); return proj(x1, y1 * e + 1.7, z1)[1]; };
    if (S.teste === 'levantaLimite' && !S.escTeste) { let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; ((top(b, m) - top(a, m)) / 2 < .1495 ? lo = m : hi = m); } S.escTeste = lo; [x, z, y] = pos(t); y *= lo; }
    S.sobe = { k: 'pobre', y0: top(a, S.escTeste || 1), y1: top(b, S.escTeste || 1) };
    G('pobre', x, z, { e: troca(t, F('levantado') + .45, 'sad', 'alegre').e, blink: troca(t, F('levantado') + .45, 'sad', 'alegre').blink, queixo: lerp(.45, 0, ease(t, T0, T1)), look: .2, ...anda(t, T0, T1, 6.5) }, y, hBanco(x, z));
    ouvintes(t, 'meio', ['pobre', 'p1'], EN2); } },   // r5: a mulher fica a 686 px do quadro; sem o cartão dela, a SOMBRA não entra no canto de baixo ao lado do pobre (como na r4)
  // 20 · "fica aquele silêncio interno que dá quando a gente percebe" (o plano final do lugar: TODOS, cada um no seu lugar)
  { ate: ['que', 3], cena: '20 silencio', foco: ['jesus', 'org1', 'pobre'], alt: .25, fn: (t, { a, b }) => { enc_(TARDE, [.6, 0, 0]);
    camAt(...CE['20']);
    ouvintes(t, 'depois', [], EN2); } },
  // 21 · "que a comparação entrega mais do que a oração." (quem comparava junta as mãos e ora; o pobre no alto; o outro orgulhoso embaixo)
  { cena: '21 a oracao', foco: ['org1', 'pobre'], alt: .3, fn: (t, { a, b }) => { enc_(TARDE, [1.6, 0, 0]);
    camAt(...CE['21']);
    const o = ease(t, P('oracao') - .6, P('oracao') - .1);
    G('org1', ORG1_C[2][0], ORG1_C[2][1], { ...troca(t, P('oracao') - .35, 'abatido', 'reverente'), queixo: .35, look: lerp(-.3, 0, o), ...gesto(ORA, o), ...(o > .3 ? { ora: true } : {}) });
    ouvintes(t, 'depois', ['org1'], EN2); } },
]);

// ═════════ REGRAS PRÓPRIAS (cada uma com um caso em teste que PRECISA falhar) ═════════
const lumHex = h => { const n = parseInt(h.slice(1), 16); return .299 * (n >> 16 & 255) + .587 * (n >> 8 & 255) + .114 * (n & 255); };
const PARES = [['fariseu', 'publicano'], ['org1', 'pobre'], ['org2', 'pobre']];   // o "orgulhoso" e o humilde da mesma cena
function cabecaTela(k) { const sc = cards[k].m.scale.x, T = topoCartao(k), C = poseCartao(k, 300, 280), Rr = camR(), t2 = proj(T.x, T.y, T.z), c2 = proj(C.x, C.y, C.z), e2 = proj(C.x + Rr.x * .26 * sc, C.y, C.z + Rr.z * .26 * sc); return { T, C, t2, c2, rH: Math.abs(e2[0] - c2[0]) }; }
function bordasAresta(A, ySc) { const Rr = camR(), a0 = proj(A.x, A.y0, A.z), a1 = proj(A.x, A.y1, A.z); if (a0[2] >= 1 || a1[2] >= 1) return null; const lo = Math.min(a0[1], a1[1]), hi = Math.max(a0[1], a1[1]); if (ySc < lo || ySc > hi) return null;
  const y = lerp(A.y0, A.y1, (ySc - a0[1]) / (a1[1] - a0[1])), p0 = proj(A.x - Rr.x * A.r, y, A.z - Rr.z * A.r), p1 = proj(A.x + Rr.x * A.r, y, A.z + Rr.z * A.r); return [Math.min(p0[0], p1[0]), Math.max(p0[0], p1[0])]; }
// caso de teste da aresta: uma coluna 1,5 m atrás da cabeça, com a borda a exatamente 1,99% da largura do topo da cabeça (o limite é 2%)
function testeAresta(k, gapNdc) { const { T, t2 } = cabecaTela(k), fw = V3(0, 0, -1).applyQuaternion(cam.quaternion), Q = T.clone().addScaledVector(fw, 1.5), q = proj(Q.x, Q.y, Q.z), r = .3;
  const meio = (xn) => V3(xn, q[1], q[2]).unproject(cam), A = { x: 0, z: 0, r, y0: 0, y1: 9, nome: 'coluna de teste' };
  let lo = t2[0], hi = t2[0] + .6; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2, W0 = meio(m); A.x = W0.x; A.z = W0.z; const e = bordasAresta(A, t2[1]); if (!e) return; (e[0] - t2[0] < gapNdc ? lo = m : hi = m); }
  ARESTAS.teste = [A]; }
// r5 · regra 195: o vão entre os contornos DESENHADOS (alfa do cartão) de duas cabeças, em px do quadro de 1080 (negativo = uma cobre a outra)
function linhasCabeca(k) { const im = cards[k].m.material.map.image, q = im.width / 800, x0 = Math.floor(179 * q), w = Math.ceil(443 * q), h = Math.ceil(417 * q), D = im.getContext('2d').getImageData(x0, 0, w, h).data, L = [];
  for (let v = 40; v <= 416; v += 4) { const r = Math.floor(v * q); let a = -1, b = -1; for (let x = 0; x < w; x++) if (D[(r * w + x) * 4 + 3] > 120) { if (a < 0) a = x; b = x; } if (a < 0) continue;
    const [A, B2] = [a, b + 1].map(x => { const W0 = doCartao(k, (x + x0) / q - 100, v), n = proj(W0.x, W0.y, W0.z); return [(n[0] + 1) * 540, (1 - n[1]) * 960]; }); L.push([A[1], Math.min(A[0], B2[0]), Math.max(A[0], B2[0])]); } return L; }
function vaoCabecas(k1, k2) { const A = linhasCabeca(k1), B2 = linhasCabeca(k2), ps = Math.max(...[A, B2].map(L => (L.length > 1 ? Math.abs(L[1][0] - L[0][0]) : 0))); let m = 1e9;
  for (const [y, l, r] of A) for (const [y2, l2, r2] of B2) { const dy = Math.abs(y - y2), dx = Math.max(l2 - r, l - r2); m = Math.min(m, dy <= ps ? dx : Math.hypot(Math.max(dx, 0), dy)); } return m; }
function paresPerto() { const V = Object.keys(cards).filter(k => cards[k].m.visible).map(k => ({ k, ...cabecaTela(k) })).filter(h => h.c2[2] < 1 && Math.abs(h.c2[0]) - h.rH < 1 && Math.abs(h.c2[1]) < 1), out = [];
  for (let i = 0; i < V.length; i++) for (let j = i + 1; j < V.length; j++) if (Math.abs(V[i].c2[0] - V[j].c2[0]) < (V[i].rH + V[j].rH) * 1.75 + .03) out.push([V[i].k, V[j].k]); return out; }
window.VAO_CABECAS = () => paresPerto().map(([a, b]) => [a, b, vaoCabecas(a, b)]);
function extras(res) {
  // (1) conteúdo: quem a história mostra como orgulhoso nunca tem a pele mais escura que o humilde da mesma cena
  for (const [a, b] of PARES) if (cards[a].m.visible || cards[b].m.visible) { const la = lumHex(ELENCO[a].pele), lb = lumHex(ELENCO[b].pele); if (la < lb) res.caixas.push(`PELE: ${a} (${la.toFixed(2)}) mais escuro que ${b} (${lb.toFixed(2)})`); }
  // (2) regra 109: aresta vertical do cenário (coluna, batente, tronco) a < 2% da largura do topo de qualquer cabeça visível
  const vis = Object.keys(cards).filter(k => cards[k].m.visible), ars = [...(ARESTAS[LUGAR] || []), ...(ARESTAS.teste || [])];
  for (const k of vis) { const { T, t2 } = cabecaTela(k); if (t2[2] >= 1 || Math.abs(t2[0]) > 1 || Math.abs(t2[1]) > 1) continue;   // (r2) só as cabeças dentro do quadro: quem fica fora do quadro, no seu lugar, também é desenhado
    for (const A of ars) { if (cam.position.distanceTo(V3(A.x, T.y, A.z)) < cam.position.distanceTo(T) - .3) continue; const e = bordasAresta(A, t2[1]); if (!e) continue; const dx = t2[0] < e[0] ? e[0] - t2[0] : t2[0] > e[1] ? t2[0] - e[1] : 0;
      if (dx < .04) res.caixas.push(`ARESTA (${A.nome}) a ${(dx / 2 * 100).toFixed(2)}% da largura do topo da cabeça de ${k} (regra 109: < 2%)`); } }
  // (3) regra 63: "levantado" — o topo da cabeça sobe ≥ 15% da altura da tela entre o começo e o fim do plano
  if (S.sobe) { const d = (S.sobe.y1 - S.sobe.y0) / 2; if (d < .15) res.caixas.push(`LEVANTADO: o topo da cabeça de ${S.sobe.k} sobe ${(d * 100).toFixed(2)}% da altura (< 15%)`); }
  // (4) regra 32: as moedas do dízimo chegam DENTRO da boca da trombeta
  if (S.moedas) { const { P: Pm, boca, r } = S.moedas, d = Math.hypot(Pm.x - boca.x, Pm.z - boca.z); if (d > r) res.caixas.push(`MOEDAS caem fora da boca da caixa (${(d * 100).toFixed(1)} cm > ${(r * 100).toFixed(1)} cm)`); }
  // (5) regra 195 (r5): entre as cabeças de duas pessoas do quadro há fundo à vista: ≥ 1% da largura entre os contornos desenhados
  for (const [a, b] of paresPerto()) { const g = vaoCabecas(a, b); if (g < 10.8) res.caixas.push(`CABEÇAS: ${g < 0 ? 'uma cobre a outra' : 'vão de ' + (g / 10.8).toFixed(2) + '% da largura'} entre ${a} e ${b} (regra 195: < 1%)`); } }
function teste(T, t) {
  if (T === 'peleLimite') { const lb = lumHex(ELENCO.publicano.pele), n = parseInt(ELENCO.publicano.pele.slice(1), 16); let r = n >> 16 & 255, g = n >> 8 & 255, b2 = n & 255; b2 = Math.max(0, b2 - 1); ELENCO.fariseu.pele = '#' + [r, g, b2].map(v => v.toString(16).padStart(2, '0')).join(''); }   // 0,11 abaixo do publicano
  if (T === 'arestaLimite' && S.cena.startsWith('07')) testeAresta('fariseu', .0398);
  // a mulher à esquerda de Jesus com 0,99% da largura entre as cabeças (o limite é 1%); 'cabecasR4' usa o lugar e a câmera reprovados (no próprio 01)
  if (T === 'cabecasLimite' && S.cena.startsWith('01')) { const P0 = cards.p1.m.position, R0 = camR(), x = P0.x, z = P0.z; let lo = 0, hi = .6; for (let i = 0; i < 22; i++) { const m = (lo + hi) / 2; P0.x = x + R0.x * m; P0.z = z + R0.z * m; (vaoCabecas('jesus', 'p1') > (S.vaoTeste || 10.69) ? lo = m : hi = m); } } }
window.PLANOS = desenha.lista;
window.CABECAS = () => Object.keys(cards).filter(k => cards[k].m.visible).map(k => { const h = cabecaTela(k), p = cards[k].m.position; return { k, c: h.c2, t: h.t2, rH: h.rH, pe: proj(p.x, p.y, p.z) }; });
contrato({ DUR: TL.DUR, render: desenha, extras, teste, nuvensDoPlano: () => {},
  cita: [[P('jesus'), F('pessoal'), ['jesus']], [P('fariseu'), F('fariseu'), ['fariseu']], [P('publicano'), F('publicano'), ['publicano']], [P('fariseu', 2), F('si'), ['fariseu']],
    [P('publicano', 2), F('ai', 2), ['fariseu', 'publicano']], [P('publicano', 3), F('olhos'), ['publicano']], [P('jesus', 2), F('crava'), ['jesus']], [P('publicano', 4), F('publicano', 4), ['publicano']], [P('outro', 2), F('outro', 2), ['fariseu']]] });
