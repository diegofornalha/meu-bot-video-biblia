// 191 · Os dez leprosos (Lucas 17,11-19) — cenário em 3D (lib/mundo3d.js), personagens 2D (cartões).
// Lugares próprios (nenhum do piloto dos magos): o ERMO onde o samaritano vive isolado (encosta pedregosa, o abrigo de pedra seca com o pano,
// o povoado lá longe), a ESTRADA entre a Samaria e a Galileia (colinas em socalcos, oliveiras, muretas de pedra seca) e a ENTRADA DO POVOADO
// (muro de pedra com o portão em arco, as casas atrás, o barranco de pedras onde os dez param de longe).
// Leprosos: túnica cinza gasta com manchas de sujeira e o pano cinza na cabeça (nada de ferida, nada no rosto). A cura: a luz chega ATRÁS de cada um
// (Deus só como luz: o facho que desce de fora do quadro e o brilho atrás do peito), as manchas somem uma a uma, a túnica e o pano ganham cor limpa e o
// rosto se abre. A pele nunca muda (regra 194).
import { S } from './lib/estado.js';
import { ease, lerp, clamp, sm, rnd } from './lib/math.js';
import { elenco, pessoa, cards, passo, poseCartao, rostoCartao, topoCartao, ELENCO, visiveisPlano, desceDe, doCartao, uvVis, poe } from './lib/cast.js';
import { gesto, SOLTO_O, ikRamo, angMix, flexiona, conchaDe, bracoPos, misturaPose } from './lib/arms.js';
import { ORA, PEITO_I } from './lib/poses.js';
import { B, fala } from './lib/expr.js';
import { camAt, camMove } from './lib/camera.js';
import { glowPeito, glowT, moldura } from './lib/fx.js';
import { proj, cam, W, H, R, mixc, atras, camR, visivel } from './lib/stage.js';
import { tempos } from './lib/timeline.js';
import { contrato, atrasDeCartao } from './lib/audit-page.js';
import * as M from './lib/mundo3d.js';
const { THREE, V3, mat, bloco, parede, poe3, scene } = M;

const TL = await tempos('./171_dez-leprosos-lucas-17_timestamps.json'), P = TL.palavra, F = TL.fim;
TL.chaves(['samaritano', 'leproso', 'isolado', 'ninguem', 'longe', 'passando', 'entra', 'aldeia', 'aparecem', 'dez', 'leprosos', 'parados', 'distancia', 'gritando',
  'compaixao', 'olha', 'vao', 'mostrem', 'sacerdotes', 'encostar', 'manda', 'irem', 'andando', 'caminho', 'some', ['dez', 2], 'limpos', 'obedecem', 'percebe',
  'meiavolta', 'glorificando', 'alta', 'joga', 'pes', 'obrigado', ['samaritano', 2], 'estrangeiro', 'olhando', 'pergunta', ['dez', 3], 'nove', ['estrangeiro', 2],
  'voltou', 'gloria', 'levanta', 'vai', 'fe', 'salvou', 'silencio', 'gratidao']);

// ═════════ ELENCO ═════════
// os dez: a pele varia entre os nove e o samaritano fica no MEIO da faixa (nem o que volta nem os que não voltam são marcados pela pele)
const LEP = ['sam', 'lp1', 'lp2', 'lp3', 'lp4', 'lp5', 'lp6', 'lp7', 'lp8', 'lp9'];
// [r2 · contraste do rosto] a túnica e o pano de quem está doente são ESCUROS (luminância ~75–90) e a roupa limpa tem cor funda (~76–87): os dois ficam a ≥ 30
// da pele MAIS escura do grupo (lp4, ~116) e mais longe ainda das claras; atrás de cada cabeça fica a roupa do vizinho, nunca um tom igual ao da pele
const DOENTE = { sam: '#58534a', lp1: '#5e594f', lp2: '#55504a', lp3: '#5c5850', lp4: '#57524a', lp5: '#5f5a50', lp6: '#534e46', lp7: '#5d584d', lp8: '#56514a', lp9: '#5b564c' };
const PANO = { sam: '#4f4b44', lp1: '#534e46', lp2: '#4c4842', lp3: '#524d45', lp4: '#4e4a43', lp5: '#544f47', lp6: '#4b4741', lp7: '#514c44', lp8: '#4d4943', lp9: '#504b44' };
const LIMPO = { sam: '#1f6b55', lp1: '#2d4f8e', lp2: '#8a4a12', lp3: '#7a3470', lp4: '#8e3a22', lp5: '#2f5f78', lp6: '#4f6420', lp7: '#8a2f4a', lp8: '#52428a', lp9: '#8c4018' };
const PANO_L = '#f2ead6';
elenco({
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  sam: { pele: '#c99a72', manto: DOENTE.sam, faixa: '#c0402a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', capuz: PANO.sam },
  lp1: { pele: '#e0b490', manto: DOENTE.lp1, faixa: '#6a5a48', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a', capuz: PANO.lp1 },
  lp2: { pele: '#b0805c', manto: DOENTE.lp2, faixa: '#6a5a48', cabelo: '#141018', estilo: 'curto', capuz: PANO.lp2 },
  lp3: { pele: '#d9a87e', manto: DOENTE.lp3, faixa: '#6a5a48', cabelo: '#2a1d16', estilo: 'longo', capuz: PANO.lp3, cilios: true },
  lp4: { pele: '#9c6c4a', manto: DOENTE.lp4, faixa: '#6a5a48', cabelo: '#141018', estilo: 'curto', barba: '#141018', capuz: PANO.lp4 },
  lp5: { pele: '#e2b48c', manto: DOENTE.lp5, faixa: '#6a5a48', cabelo: '#ece8e0', estilo: 'curto', barba: '#ece8e0', capuz: PANO.lp5, rugas: true },
  lp6: { pele: '#b98a62', manto: DOENTE.lp6, faixa: '#6a5a48', cabelo: '#2a1d16', estilo: 'curto', capuz: PANO.lp6 },
  lp7: { pele: '#d0a07a', manto: DOENTE.lp7, faixa: '#6a5a48', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418', capuz: PANO.lp7 },
  lp8: { pele: '#c08a62', manto: DOENTE.lp8, faixa: '#6a5a48', cabelo: '#1e1612', estilo: 'longo', capuz: PANO.lp8, cilios: true },
  lp9: { pele: '#a87a56', manto: DOENTE.lp9, faixa: '#6a5a48', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612', capuz: PANO.lp9 },
}, { jesus: 2.4, sam: 2.4, lp1: 1.8, lp2: 1.8, lp3: 1.8, lp4: 1.8, lp5: 1.8, lp6: 1.8, lp7: 1.8, lp8: 1.8, lp9: 1.8 });
M.cartoesNoMundo();

// ——— a CURA de cada um: função SÓ do tempo (o mesmo figurino em todo plano). TC[k] = o instante em que a luz chega a k (a luz passa pela fila de frente
// para trás entre "some" e "limpos"); em 0,6 s as manchas somem uma a uma e a túnica e o pano passam do cinza à cor limpa (rampa, nada de troca num quadro) ———
const T_SOME = P('some'), T_LIMPOS = P('limpos');
const ORDEM = ['lp1', 'lp7', 'lp2', 'lp6', 'lp8', 'lp3', 'lp5', 'lp9', 'lp4', 'sam'];   // de quem vai na frente para quem vai atrás (o samaritano por último: "limpos")
const TC = Object.fromEntries(ORDEM.map((k, i) => [k, lerp(T_SOME + .15, T_LIMPOS - .05, i / 9)]));
const cura = (k, t) => LEP.includes(k) ? sm(clamp((t - TC[k]) / .6)) : 1;
function figurino(k, t) { const c = cura(k, t), D = ELENCO[k]; D.manto = mixc(DOENTE[k], LIMPO[k], c); D.capuz = mixc(PANO[k], PANO_L, c); return c; }
const sujo = (k, t) => 1 - clamp((t - TC[k] - .05) / .5);

// ═════════ LUGARES ═════════
const ARESTAS = {}, LUGAR_DE = {};   // arestas verticais por lugar (regra 109) e o lugar do plano (CORTE)
const aresta = (lg, x, z, r, y0, y1, nome) => (ARESTAS[lg] ||= []).push({ x, z, r, y0, y1, nome });
let LUGAR = '';
const mostra = n => { LUGAR = n; M.mostra(n); };
const CHAOS = {};   // o chão de cada lugar (CHAO: o piso tem de ir até atrás da câmera)
const tufos = (g, n, x0, x1, z0, z1, h, s, cor = '#7a7a3a') => { const geo = new THREE.ConeGeometry(.09, .34, 5); for (let k = 0; k < n; k++) { const x = lerp(x0, x1, rnd(k * 3 + s)), z = lerp(z0, z1, rnd(k * 7 + s)); poe3(g, geo, mat('liso', k % 3 ? cor : '#9a8a48', { roughness: 1 }), x, h(x, z) + .12, z, { r: [(rnd(k + s) - .5) * .5, rnd(k * 5) * 6, (rnd(k * 9) - .5) * .5], s: .7 + rnd(k * 11 + s) * .9, sombra: false }); } };

// — ERMO: encosta pedregosa fora do povoado; o abrigo de pedra seca com o pano esticado em duas varas; o povoado lá longe, no outro morro —
const ermo = M.lugar('ermo');
const hErmo = (x, z) => { const r = Math.hypot(x + .5, z + .5); return (M.fbm(x * .22 + 11, z * .22 + 7, 3) - .45) * .7 * clamp((r - 3.5) / 6) + Math.max(0, -z - 7) * .22 + Math.max(0, x - 9) * .08; };
{ const g = ermo;
  CHAOS.ermo = M.terreno(170, 170, 120, 120, hErmo, mat('estuque', '#4c4029', { metros: 3 }), g);
  // o abrigo (atrás e à esquerda de quem mora nele): mureta em meia-lua de pedras empilhadas, duas varas e o pano gasto por cima
  for (let k = 0; k < 30; k++) { const a = -.3 + (k % 15) / 14 * 3.6, cam2 = k < 15 ? 0 : 1, x = -2.7 + Math.cos(a + Math.PI * .5) * 1.45, z = -2.6 - Math.sin(a + Math.PI * .5) * 1.05; M.pedra3(g, x, z, .34 - cam2 * .06, hErmo(x, z) + cam2 * .3, cam2 ? '#a39478' : '#8e826c', k); }
  M.toldo(g, -2.7, 1.75, -3.7, 2.9, 2.1, '#8a7c62', '#7c6f58', 0);
  M.vaso(g, -1.35, -1.25, .75, '#9a6a44', hErmo(-1.35, -1.25)); M.vaso(g, -1.0, -1.7, .5, '#8a5a3a', hErmo(-1.0, -1.7));
  poe3(g, bloco(.9, .06, .5, .02), mat('pano', '#6e6252'), -2.4, hErmo(-2.4, -2.2) + .02, -2.2);   // a esteira no chão do abrigo
  // perto da câmera: pedras grandes e capim
  for (const [x, z, s, i] of [[2.5, 4.6, .9, 1], [-2.6, 5.2, .7, 2], [3.6, 6.6, 1.2, 3], [-3.9, 7.4, 1.1, 4], [1.0, 9.5, .8, 5]]) M.pedra3(g, x, z, s, hErmo(x, z) - .1, '#9c8a6e', i);
  for (const [x, z, s, i] of [[4.4, -4.2, .95, 1], [-7.5, -6.5, 1.15, 2], [8.5, -11, 1.05, 3], [-12, -14, 1.2, 4], [13, -3, .9, 5]]) M.oliveira3(g, x, z, s, hErmo(x, z), i);
  tufos(g, 160, -9, 9, -8, 12, hErmo, 1);
  // o povoado lá longe, no morro em frente (de onde ele não pode chegar perto)
  for (let k = 0; k < 16; k++) { const x = 14 + (k % 6) * 3.6 + rnd(k) * 1.5, z = -42 - Math.floor(k / 6) * 4.5; M.casa3(g, x, z, 3 + rnd(k * 3) * 1.6, 2.6 + rnd(k * 5) * 1.6, 3.2, { y: hErmo(x, z) - .3, cor: ['#d8c098', '#cdb48a', '#e0caa4'][k % 3], i: k + 20, acesa: false, lados: false, cupula: k % 5 === 2 }); }
  for (const [x, z, r, h, i] of [[-70, -120, 70, 24, 1], [60, -130, 80, 30, 2], [5, -150, 60, 20, 3]]) M.colina(g, x, z, r, h, '#9a8a78', i); }

// — ESTRADA entre a Samaria e a Galileia: o caminho de terra corre de um lado ao outro; ao norte, a encosta com oliveiras e muretas de pedra seca;
//   ao sul (do lado da câmera), capim, pedras e a mureta baixa —
const estr = M.lugar('estr');
const hEstr = (x, z) => { const n = M.fbm(x * .12 + 31, z * .12 + 17, 3) - .45; return z < -2.6 ? (-z - 2.6) * .3 + n * 1.1 * clamp((-z - 2.6) / 3) : z > 3.2 ? (z - 3.2) * .035 + n * .35 * clamp((z - 3.2) / 4) : 0; };
{ const g = estr;
  CHAOS.estr = M.terreno(220, 190, 150, 130, hEstr, mat('estuque', '#6a6840', { metros: 3 }), g);
  poe3(g, bloco(200, .05, 5.0, .01), mat('estuque', '#7e694a', { metros: 2.2, bumpScale: 2 }), 0, -.03, 0, { sombra: false });   // o caminho de terra batida
  for (let k = 0; k < 40; k++) poe3(g, new THREE.CylinderGeometry(.06, .08, .03, 7), mat('liso', '#8a7350'), -60 + k * 3.1 + rnd(k) * 1.5, .01, (rnd(k * 3) - .5) * 4.0, { sombra: false });   // pedrinhas no caminho
  const pd = mat('blocos', '#a69a80', { metros: 1.1 });
  for (let x = -60; x < 60; x += 7.5) { const w = 5.2 + rnd(x) * 1.6; poe3(g, bloco(w, .55, .5, .05), pd, x + w / 2, 0, -2.95); }   // mureta do lado norte (com vãos)
  for (let x = -58; x < 60; x += 9) { const w = 4 + rnd(x * 3) * 2; poe3(g, bloco(w, .42, .45, .05), pd, x + w / 2, hEstr(x, 3.3), 3.35); }   // mureta baixa do lado sul
  for (let k = 0; k < 26; k++) { const x = -40 + (k % 9) * 9.5 + rnd(k) * 3, z = -6 - Math.floor(k / 9) * 5.5 - rnd(k * 3) * 2; M.oliveira3(g, x, z, .95 + rnd(k * 5) * .35, hEstr(x, z), k); }
  for (let k = 0; k < 3; k++) for (let x = -50; x < 50; x += 6) { const z = -9 - k * 5.5; poe3(g, bloco(5.4, .6, .4, .05), pd, x + 3, hEstr(x + 3, z) - .25, z); }   // socalcos na encosta
  for (const [x, z, s, i] of [[-7, 9, 1.0, 1], [5.5, 10.5, 1.2, 2], [-1.5, 13, .8, 3], [9, 13.5, 1.0, 4], [-10, 12, 1.3, 5], [14, 9.5, .9, 6], [-15, 9.5, 1.0, 7]]) M.pedra3(g, x, z, s, hEstr(x, z) - .1, '#9a8a6e', i);
  tufos(g, 220, -30, 30, 3.8, 18, hEstr, 2, '#6f7434'); tufos(g, 90, -30, 30, -8, -3.2, hEstr, 3, '#6f7434');
  for (let k = 0; k < 9; k++) { const x = -70 + k * 17, z = -46 - rnd(k) * 10; M.casa3(g, x, z, 3, 2.5, 3, { y: hEstr(x, z) - .4, cor: '#d4bc94', i: k + 50, acesa: false, lados: false }); }
  for (const [x, z, r, h, i] of [[-80, -120, 80, 32, 1], [40, -140, 90, 36, 2], [110, -110, 60, 24, 3]]) M.colina(g, x, z, r, h, '#8a8a7a', i); }

// — ENTRADA DO POVOADO: o muro de pedra com o portão em arco e as duas torres; as casas de terraço atrás; a figueira, o poço;
//   o caminho sai do portão e vira para o leste; o BARRANCO de pedras a leste, onde os dez param de longe (três degraus de pedra: 0 / 0,35 / 0,70 m) —
const ald = M.lugar('ald');
const hAld = (x, z) => { const n = M.fbm(x * .15 + 5, z * .15 + 9, 3) - .45; let h = z < -1 ? (-z - 1) * .1 + n * .3 : z > 9 ? (z - 9) * .05 + n * .3 * clamp((z - 9) / 4) : 0;
  if (x > 8.6 && x < 16.2 && z < .8) h = Math.max(h, (1.85 + (.8 - z) * .5) * clamp((x - 8.6) / 1.2) * clamp((16.2 - x) / 1.2) + n * .4); return h; };
const GATE = [0, 0], JP = [.35, 3.1];   // o portão; o lugar de Jesus diante dele
const BANCO = { y: [0, .6, 1.2, 1.8], z: [4.6, 3.65, 2.7, 1.75], x0: 12.3 };   // os quatro degraus do barranco (altura, z) e o meio deles (degraus de 0,6 m: cada fileira com a cabeça inteira acima da da frente, regra 195)
{ const g = ald;
  CHAOS.ald = M.terreno(200, 180, 150, 130, hAld, mat('estuque', '#86764d', { metros: 3 }), g);
  const chao = mat('estuque', '#b09268', { metros: 2.2, bumpScale: 2 });
  poe3(g, bloco(2.8, .05, 5.2, .01), chao, 0, -.03, 2.6, { sombra: false }); poe3(g, bloco(120, .05, 3.4, .01), chao, 0, -.031, 6.6, { sombra: false });   // o caminho: sai do portão e corre para o leste
  const pd = mat('blocos', '#bc9a70', { metros: 1.3 }), pd2 = mat('blocos', '#a8845a', { metros: 1.3 });
  poe3(g, parede(52, 3.1, .8, [{ x: 20, y: 0, w: 2.3, h: 2.85, arco: true }], .04), pd, -20, 0, .4);   // muro de x = −46 a 6 (o portão em x = 0)
  for (let x = -45.5; x < 6; x += .9) poe3(g, bloco(.62, .34, .9, .05), pd2, x, 3.1, 0);   // pedras do coroamento
  for (const s of [-1, 1]) { poe3(g, bloco(1.5, 4.1, 1.5, .06), pd2, s * 1.95, 0, .1); poe3(g, bloco(1.8, .3, 1.8, .05), pd, s * 1.95, 4.1, .1); aresta('ald', s * 1.2, .85, .05, 0, 4.4, 'torre do portão'); }
  poe3(g, bloco(2.4, .04, .9, .01), mat('liso', '#2a1e16'), 0, 0, -.05, { sombra: false });
  for (const s of [-1, 1]) poe3(g, bloco(1.05, 2.5, .08, .02), mat('madeira', '#6a4426'), s * 1.62, 0, -.75, { r: [0, s * 1.2, 0] });   // as folhas do portão, abertas
  for (let k = 0; k < 22; k++) { const f = k % 4, x = -15 + Math.floor(k / 4) * 5.6 + rnd(k) * 1.6 - (f % 2) * 2.2, z = -5 - f * 4.6; M.casa3(g, x, z, 3.6 + rnd(k * 3) * 1.8, 2.8 + rnd(k * 7) * 2.2, 3.6, { y: hAld(x, z) - .3, cor: ['#e0b884', '#d6a874', '#e8c494', '#cc9c6a'][k % 4], i: k + 70, acesa: false, lados: false, cupula: k % 6 === 3 }); }
  poe3(g, bloco(4.6, .04, 3.6, .01), mat('lajes', '#7e6e5a', { metros: 2.4 }), .5, -.012, 2.6, { sombra: false });   // o lajeado diante do portão (pedra escura e gasta)
  M.oliveira3(g, -3.7, 2.3, 1.05, 0, 7); aresta('ald', -3.7, 2.3, .22, 0, 2.2, 'tronco da figueira');
  // o poço, à esquerda do portão
  poe3(g, M.torno([[0, 0], [.75, 0], [.78, .6], [.62, .62], [.6, .05], [0, .05]], 36), mat('blocos', '#a89878', { metros: .9 }), -6.4, 0, 4.4);
  for (const s of [-1, 1]) poe3(g, new THREE.CylinderGeometry(.06, .07, 1.7, 8), mat('madeira', '#6a4a2c'), -6.4 + s * .7, .85, 4.4); poe3(g, new THREE.CylinderGeometry(.05, .05, 1.6, 8), mat('madeira', '#6a4a2c'), -6.4, 1.66, 4.4, { r: [0, 0, Math.PI / 2] });
  // o BARRANCO dos dez: dois degraus de pedra e o morro de pedras atrás deles
  const rk = mat('estuque', '#958670', { metros: 1.6, bumpScale: 4 });
  for (let l = 1; l < 4; l++) poe3(g, bloco(3.9 - l * .1, BANCO.y[l], .95 + (l === 3 ? .5 : 0), .07), rk, BANCO.x0, 0, BANCO.z[l] - (l === 3 ? .25 : 0));
  for (const [x, z, s, y, i] of [[10.0, 3.9, .5, 0, 1], [10.0, 2.9, .6, .3, 2], [14.6, 3.8, .55, 0, 3], [14.7, 2.6, .7, .45, 4], [10.1, 1.6, .75, .8, 5], [14.6, 1.4, .8, .9, 6], [16.4, 4.7, .5, 0, 8], [8.9, 4.5, .45, 0, 9]]) M.pedra3(g, x, z, s, y, '#9a8a70', i);
  for (const [x, z, s, i] of [[17.5, -3, 1.0, 8], [7.6, -4, .9, 9], [21, 1, 1.1, 10], [-10, 7.5, 1.0, 11], [26, 12, 1.1, 12]]) M.oliveira3(g, x, z, s, hAld(x, z), i);
  for (const [x, z, s, i] of [[-2.8, 9.6, .8, 1], [3.6, 10.6, .9, 2], [6.5, 12.8, 1.1, 3], [-6, 12.5, 1.0, 4], [10.5, 10.5, .7, 5], [18, 11, 1.0, 6]]) M.pedra3(g, x, z, s, hAld(x, z) - .1, '#9c8c70', i);
  tufos(g, 200, -14, 26, 8.4, 20, hAld, 4); tufos(g, 60, 8, 22, -2, 1.6, hAld, 5);
  for (const [x, z, r, h, i] of [[-80, -110, 80, 30, 1], [50, -120, 90, 34, 2], [120, -60, 60, 22, 3]]) M.colina(g, x, z, r, h, '#8e8a7a', i); }

// ═════════ LUZ, POSIÇÕES E AJUDANTES ═════════
// tarde: o sol ATRÁS e alto (as sombras dos cartões caem para a câmera e o lado do cenário que a câmera vê fica na sombra, calmo atrás dos rostos);
// a névoa azulada de longe (as colinas somem no ar, nunca num cinza)
const TARDE = { top: '#3f78e0', mei: '#8fb6f0', hor: '#c8dcf4', hs: '#fff0d8', hg: '#5a4a32', hi: 1.1, kc: '#ffdcaa', ki: 5.2, sol: [-9, 7, -4.5], fog: '#a9bbd8', fn: 40, ff: 210, luz: '#fff4e4', exp: 1.0, ext: 24 };
const MEMO = { ...TARDE, top: '#f0b870', mei: '#f8d8a0', hor: '#fff0cc', hs: '#ffe6c0', hg: '#7a5a30', kc: '#ffc878', fog: '#f0d0a0', luz: '#fff0d4' };   // a lembrança: tudo mais dourado
let L;
// o sol de cada lugar: no ERMO e na ESTRADA baixo, de trás e da esquerda (sombras compridas para a direita e para a câmera); na ENTRADA DO POVOADO mais alto, para o muro
// não jogar a sombra dele em cima de quem está diante do portão
const TARDE_A = { ...TARDE, sol: [-6, 9, -4], ki: 4.4 };
let SOLH = [TARDE.sol[0], TARDE.sol[2]];
const climaDe = (alvo, C0) => { const C = C0 || (LUGAR === 'ald' ? TARDE_A : TARDE); SOLH = [C.sol[0], C.sol[2]]; return M.clima(C, alvo); };
// a SOMBRA LONGA no chão, na direção do sol: o cartão é um plano fino e a sombra projetada dele é uma faixa magra; esta é a sombra de uma pessoa de verdade (comprida e
// suave, escura junto dos pés e some na ponta). Só no chão plano (y = 0); quem está no barranco ou na encosta usa só a sombra do cartão e a de contato
const sombraTx = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 64; const g = c.getContext('2d'), im = g.createImageData(256, 64);
  for (let y = 0; y < 64; y++) for (let x = 0; x < 256; x++) { const u = x / 255, v = (y - 31.5) / 32, f = Math.max(0, 1 - v * v), a = Math.pow(1 - u, .9) * Math.pow(f, 1.3) * (u < .04 ? u / .04 : 1), i = (y * 256 + x) * 4;
    im.data[i] = 20; im.data[i + 1] = 12; im.data[i + 2] = 8; im.data[i + 3] = Math.round(255 * .66 * a); }
  g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const sombraGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), sombraMat = new THREE.MeshBasicMaterial({ map: sombraTx, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
const sombras = Array.from({ length: 12 }, () => { const o = new THREE.Mesh(sombraGeo, sombraMat); o.visible = false; scene.add(o); return o; }); let nSom = 0; window.__SOMBRAS = sombras; window.__SOMBRAMAT = sombraMat;
S.resets.push(() => { nSom = 0; sombras.forEach(o => o.visible = false); });
function sombraLonga(x, y, z, esc, aj) { const o = sombras[nSom++]; if (!o) return; const [dx, dz] = SOLH, n = Math.hypot(dx, dz), ux = -dx / n, uz = -dz / n, len = (aj ? .62 : 1) * 3.6 * esc, wid = 1.05 * esc * (aj ? 1.1 : 1);
  o.visible = true; o.position.set(x + ux * len * .46, y + .03, z + uz * len * .46); o.rotation.set(0, Math.atan2(-uz, ux), 0); o.scale.set(len, 1, wid); }
// (os dez: o figurino e as manchas vêm SEMPRE do tempo do quadro, em qualquer plano: regra 198)
const G = (k, x, z, p, y = 0) => { const lep = LEP.includes(k); if (lep) figurino(k, S.t);
  pessoa(k, x, z, { e: 'serenoN', blink: B(S.t, k.length * 7 + x * 3), look: 0, semSombra: true, ...SOLTO_O, ...(lep ? { sujo: sujo(k, S.t) } : {}), ...p }, L, y); M.contatoEm(x, y, z, .95 * (p.ajoelhado ? 1.15 : 1), .6); if (y === 0) sombraLonga(x, y, z, cards[k].m.scale.x, p.ajoelhado); };
// um dos dez: o rosto do instante (triste → maravilhado → alegre)
const rostoLep = (k, t) => { const c = cura(k, t); return c < .02 ? 'sad' : t < TC[k] + 1.0 ? 'maravilha' : 'alegre'; };
const LG = (k, x, z, p = {}, y = 0) => G(k, x, z, { e: rostoLep(k, S.t), ...p }, y);
// a formação dos dez: [fileira, deslocamento]; quatro fileiras (3, 2, 3, 2) desencontradas; o samaritano é o último da 1ª fileira (quando para, ninguém passa por ele)
const FORM = { lp1: [0, .8], lp4: [0, 0], sam: [0, -.8], lp9: [1, .4], lp2: [1, -.4], lp8: [2, .8], lp7: [2, 0], lp6: [2, -.8], lp3: [3, .4], lp5: [3, -.4] };   // [r5] lp9 (pele escura) sai da última fileira, onde o rosto dele caía sobre o morro do mesmo tom (Δlum 0–3); a última fileira fica com as peles claras (lp3, lp5); lp4 (a pele mais escura) vai para a 1ª fileira, diante das túnicas escuras
const FORM_R1 = { lp1: [0, .8], lp2: [0, 0], sam: [0, -.8], lp5: [1, .4], lp4: [1, -.4], lp8: [2, .8], lp7: [2, 0], lp6: [2, -.8], lp3: [3, .4], lp9: [3, -.4] };   // (a formação da rodada 1: o caso de teste 'cabecas')
const posBanco = k => { const [l, dx] = FORM[k]; return [BANCO.x0 + dx, BANCO.z[l], BANCO.y[l]]; };
const LANEZ = [2.1, .7, -.7, -2.1], VG = .6, TG0 = P('e', 6), XG0 = -1.5;
const xg = t => XG0 + VG * (t - TG0);
const posEstr = (k, t) => { const [l, dx] = FORM[k]; return [xg(t) + dx, LANEZ[l]]; };
const fase = k => LEP.indexOf(k) * 1.7;
// câmera para o grupo: alvo c, de que lado (yaw), quanto de cima (pitch), a que distância (D) e a largura do quadro no alvo (larg, em metros)
const camG = (c, yaw, pitch, D, larg) => { const r = Math.PI / 180, ds = D / Math.cos(pitch * r); return { p: [c[0] + Math.sin(yaw * r) * D, c[1] + Math.tan(pitch * r) * D, c[2] + Math.cos(yaw * r) * D], l: c, f: 2 * Math.atan(larg / 2 / .5625 / ds) / r }; };
const camGMove = (t, a, b, A, Bc) => camMove(t, a, b, A.p, Bc.p, A.l, Bc.l, A.f, Bc.f);
// câmera que acompanha a fila em velocidade constante (a mesma dos passos: ninguém escorrega no quadro)
const camLin = (t, a, b, fA) => { const f = tt => { const c = fA(tt); camAt(c.p, c.l, c.f, false); }; f(t); S.camSpec = { a, b, f }; };
// a luz que chega a cada um na hora da cura: brilho ATRÁS do peito (nunca por cima do cartão)
function luzCura(t) { for (const k of LEP) { if (!cards[k].m.visible) continue; const o = .9 * ease(t, TC[k] - .4, TC[k] + .05) * (1 - ease(t, TC[k] + .8, TC[k] + 1.9));
  if (o > .01) { glowPeito(k, o, 1.0, 560); } } }
// o FACHO da cura (Deus só como luz: regras 28, 41, 42, 50, 103, 128): uma coluna larga e suave que desce de fora do quadro, pelo alto, e chega ao chão
// logo ATRÁS da última fileira (os cartões ficam sempre na frente dela: nada de luz por cima de um rosto), com uma poça no chão encostada na fila.
// Sem disco, sem borda dura; mais larga que os ombros; ≥ 15% da largura longe das bordas. (r1: o cone do mundo3d ficava atrás da encosta e somava 3 níveis)
const FACHO_Z = -2.55, FACHO_W = 2.0, FACHO_H = 34;
const fachoTx = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 256; const g = c.getContext('2d'), im = g.createImageData(128, 256);
  for (let y = 0; y < 256; y++) { const hw = .62 + .38 * y / 255; for (let x = 0; x < 128; x++) { const s = Math.abs(x - 63.5) / 63.5 / hw, raio = .86 + .14 * Math.sin(x * .37 + 1.3) * Math.sin(x * .11 + .4);
    const a = s >= 1 ? 0 : Math.pow(Math.cos(s * Math.PI / 2), 1.3) * raio, i = (y * 128 + x) * 4; im.data[i] = 255; im.data[i + 1] = 247; im.data[i + 2] = 222; im.data[i + 3] = Math.round(255 * a); } }
  g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const fachoE = new THREE.Mesh(new THREE.PlaneGeometry(FACHO_W, FACHO_H), new THREE.MeshBasicMaterial({ map: fachoTx, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false }));
estr.add(fachoE); fachoE.visible = false;
const pocaTx = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), G = g.createRadialGradient(64, 64, 0, 64, 64, 63); G.addColorStop(0, 'rgba(255,247,222,1)'); G.addColorStop(.55, 'rgba(255,240,205,.55)'); G.addColorStop(1, 'rgba(255,235,190,0)'); g.fillStyle = G; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const pocaE = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: pocaTx, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false }));
estr.add(pocaE); pocaE.visible = false;
S.resets.push(() => { moldura(false); fachoE.visible = false; pocaE.visible = false; });
window.__FACHO = [fachoE, pocaE];
const facho = (t, o) => { const x = xg(t); fachoE.visible = pocaE.visible = o > .01; fachoE.material.opacity = .34 * o; pocaE.material.opacity = .3 * o;
  fachoE.position.set(x, FACHO_H / 2, FACHO_Z); fachoE.rotation.set(0, Math.atan2(cam.position.x - x, cam.position.z - FACHO_Z), 0);
  pocaE.position.set(x, .025, FACHO_Z); pocaE.scale.set(FACHO_W * 1.5, 1, 1.5); };
// ——— braços desta história [r6 · regras 132/176]: o cotovelo fica BAIXO, junto do corpo, e o antebraço vai para fora e para cima (nunca o cotovelo na altura do ombro com o
// antebraço pendurado). braco(u, v, lado) = ombro → mão com o cotovelo por baixo; mistoB vai de uma pose à outra pelos ângulos (o cotovelo não salta) ———
const braco = (u, v, sd = 1) => ikRamo(sd, sd > 0 ? u : 600 - u, v, sd > 0 ? -1 : 1);
const mistoB = (A, B, k) => { k = clamp(k); const Q = k > .5 ? B : A; return { ...angMix(A, B, k), ...(Q.concha ? { concha: Q.concha } : {}) }; };
const FALA_D = { ...SOLTO_O, ...braco(488, 512), concha: 'd' };   // quem fala: a palma para cima, à altura do peito
const VAI_D = { ...SOLTO_O, ...braco(508, 506), concha: 'd' };   // "vão": a mesma mão, mais estendida para o lado deles
const OLHA_D = { ...SOLTO_O, ...braco(452, 478), concha: 'd' };   // olha a própria mão limpa
const DUAS = { ...ikRamo(-1, 240, 482, -1), ...ikRamo(1, 360, 482, 1), concha: true };   // olha as duas mãos limpas: as palmas diante do peito e os cotovelos BAIXOS (a concha da biblioteca abre os cotovelos na altura do ombro)
const MEIO_G = { ...braco(480, 500, -1), ...braco(480, 500), concha: true }, GLORIA = { ...braco(500, 258, -1), ...braco(500, 258), concha: true };   // glorificar: as mãos sobem pela frente e os braços vão ao alto, em V
const gloria = (t, a) => mistoB(mistoB(SOLTO_O, MEIO_G, ease(t, a, a + .3)), GLORIA, ease(t, a + .18, a + .55));
// mãos postas DE VERDADE (as palmas a menos de 40 px uma da outra): só aí a pose é oração (ora: true)
const postas = P => bracoPos(P, 1).mao[0] - bracoPos(P, -1).mao[0] < 40 ? { ...P, ora: true } : P;
// [r7 · regras 192/81] no fim do 16 as mãos descem do alto (GLORIA) até o peito (DUAS), a pose em que o 17 abre. DUAS_V é a mesma DUAS com a dobra dada pela outra volta (+2π):
// assim a mão desce quase em reta por fora do rosto e passa pela frente do ombro, com o cotovelo caindo junto do corpo
const DUAS_V = { ...DUAS, bendL: DUAS.bendL + 2 * Math.PI, bendR: DUAS.bendR + 2 * Math.PI };
// caso --teste maos (o limite exato): a descida para com a mão a 60,6 px do cartão de onde o 17 a põe (a regra MAOS aceita até 60)
const K_MAOS = (() => { const g = bracoPos(DUAS, 1).mao; let lo = .5, hi = 1; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2, q = bracoPos(mistoB(GLORIA, DUAS_V, m), 1).mao; if (Math.hypot(q[0] - g[0], q[1] - g[1]) > 60.6) lo = m; else hi = m; } return lo; })();
const desceMaos = k => { if (S.teste === 'maos') k = Math.min(k, K_MAOS); return k >= 1 ? DUAS : mistoB(GLORIA, DUAS_V, k); };
// diante de Jesus: as mãos, que já desceram até o peito no fim do 16 (DUAS), se juntam em ORA numa reta
const juntaMaos = k => postas(misturaPose(DUAS, ORA, clamp(k)));
// a reação de cada curado, a partir do instante DELE (TC): quatro gestos diferentes; as mãos descem uma pessoa de cada vez enquanto seguem andando
const REACAO = { lp1: 'ora', lp7: 'concha', lp2: 'peito', lp6: 'peito', lp8: 'concha', lp3: 'olha', lp5: 'ora', lp9: 'olha', lp4: 'concha', sam: 'peito' };
const reacao = (k, t) => { const i = ORDEM.indexOf(k), d0 = P('assim') + .35 + i * .12, q = ease(t, TC[k] + .1, TC[k] + .5) * (1 - ease(t, d0, d0 + .5)); if (q <= 0) return {};
  return { ora: postas(conchaDe(SOLTO_O, q, ORA)), concha: conchaDe(SOLTO_O, q, DUAS), peito: flexiona(SOLTO_O, PEITO_I, q), olha: mistoB(SOLTO_O, OLHA_D, q) }[REACAO[k]]; };
const vozGrupo = (t, a, b) => fala(t, a, b, 'falaTriste', 'sad');
// quem fica no plano (decidido uma vez por plano: regra 26): ninguém fatiado na borda nem meio escondido
const quem = (posFn, ks, ab) => visiveisPlano(posFn, ks, ab);
const GA = [BANCO.x0, 1.8, 3.2], C06 = { c: [GA[0] - .16, GA[1] - .19, GA[2]], yaw: 14, pit: 13, D: 18, w: 3.25 };   // C06: a câmera do começo do 06 (o corte 05 → 06 muda a posição ou o tamanho de todos: regra 192)
// câmeras da estrada (fileiras a 1,4 m: as cabeças separadas na tela), [dx, y do alvo, yaw, pitch, D, largura]
const C10 = [0, -.3, -14, 12, 30, 3.61], CAM = { c20: [.14, .8, -8, 33, 30, 3.08], c21: [.12, .76, 10, 33, 30, 2.6] };
// 11 a 13 num plano só [r6 · regras 78/130/192]: a câmera acompanha a fila sem nunca parar, dá a volta devagar em torno dela e abre um pouco; sobe com a luz e desce com eles
const CF = { a: [0, .72, 0, 31, 33, 2.69], b: [.2, .75, -12, 30, 33, 3.2] };
const camFila = (tt, a, b) => { const k = clamp((tt - a) / (b - a)), q = i => lerp(CF.a[i], CF.b[i], k); return camG([xg(tt) + q(0), q(1), 0], q(2), q(3), q(4), q(5)); };
// os NOVE (plano 21, "cadê os nove?"): no presente, na estrada, seguindo o caminho sem o samaritano (o lugar dele na 1ª fileira vazio), alegres, sem olhar
// para trás; a câmera acompanha a fila como nos planos 11–13, mas de outro lado (CORTE com a lembrança do plano 20)
const NOVE = LEP.filter(k => k !== 'sam');
// 14 e 15 [r6 · regra 113]: a câmera fica do lado de TRÁS da fila (oeste) e olha pela estrada: ele perto, e os outros nove adiante, indo embora para o fundo, inteiros e
// separados. FILA2 = onde cada um está em "só" (dx a partir do samaritano, z), e seguem no mesmo passo (VG); C14/C15: p e l = [dx, y, z] a partir de onde ele parou
const FILA2 = { lp4: [1.33, 1.2], lp2: [3.5, -2.0], lp3: [4.7, -2.0] }, FILA3 = { lp4: [1.0, 1.4], lp2: [4.7, -1.4], lp3: [6.2, -1.4] };
const posIdo = F2 => (k, t) => [posEstr('sam', P('so', 2))[0] + F2[k][0] + (F2 === FILA2 ? .55 : VG) * (t - P('so', 2)), F2[k][1]];
const C14 = { p: [-1.505, 2.828, 5.049], q: [-1.47, 2.80, 4.99], l: [.54, 1.3, 2.1], f: 51.5 }, C15 = { p: [-5.036, 3.424, 5.957], l: [-.44, 1.0, 2.1], f: 47.5, vel: .98 };
const C01 = { p0: [2.4, 2.75, 6.4], p1: [1.5, 2.45, 4.8], l0: [-.4, .95, -.5], l1: [-.3, 1.0, -.4], f: 40 }, C02 = { p0: [-.95, 1.8, 4.75], p1: [-.9, 1.81, 4.6], l0: [4.2, 2.4, -12], l1: [4.2, 2.45, -12], f: 52 };   // [r5] o povoado lá longe À DIREITA dele, no quadro (antes ficava fora); o fundo atrás da cabeça é o morro escuro
const SK = [1.45, 3.35];   // onde o samaritano se ajoelha, diante de Jesus (a 1,1 m dele)

// ═════════ PLANOS ═════════
const desenha = TL.planos([
  // 01 · "tem um samaritano leproso que tá vivendo isolado, na dele, sem poder chegar perto de ninguém,"
  { ate: ['e', 1], cena: '01 isolado no ermo', foco: ['sam'], alt: .30, fn: (t, { a, b }) => { mostra('ermo'); L = climaDe([0, 0, 0]);
    { const Q = C01; camMove(t, a - .3, b + .3, Q.p0, Q.p1, Q.l0, Q.l1, Q.f); }
    LG('sam', 0, 0, { look: -.55, ...flexiona(SOLTO_O, PEITO_I, ease(t, P('ninguem') - .45, P('ninguem') + .05)) }); } },
  // 02 · "e a vida já tá nesse modo 'de longe' faz tempo." — ele vira o rosto para o povoado lá longe, no outro morro (à direita, no quadro)
  { ate: ['ai', 1], cena: '02 de longe', foco: ['sam'], alt: .25, fn: (t, { a, b }) => { mostra('ermo'); L = climaDe([0, 0, 0]);
    { const Q = C02; camMove(t, a, b + .3, Q.p0, Q.p1, Q.l0, Q.l1, Q.f); }
    LG('sam', 0, 0, { look: lerp(-.2, .7, ease(t, a + .1, a + .9)), ...PEITO_I }); } },
  // 03 · "aí jesus tá passando entre a galileia e a samaria," — Jesus atravessa a estrada (câmera parada, ≥ 1/3 da largura)
  { ate: 'entra', cena: '03 jesus na estrada', foco: ['jesus'], alt: .26, fn: (t, { a, b }) => { mostra('estr'); L = climaDe([0, 0, 0]); facho(t, 0);
    camAt([0, 2.4, 9.6], [0, 1.0, 0], 36); const x = lerp(-.9, .9, (t - a) / (b - a));
    G('jesus', x, .5, { ...passo(t, 6.5), look: .5 }); S.partida = { jesus: proj(x, 1, .5)[0] }; } },
  // 04 · "entra numa aldeia," — chega ao portão do povoado
  { ate: ['e', 3], cena: '04 entra na aldeia', foco: ['jesus'], alt: .26, fn: (t, { a, b }) => { mostra('ald'); L = climaDe([0, 0, 2]);
    camAt([-4.6, 2.2, 10.2], [-.6, 1.45, 2.0], 42); const k = (t - a) / (b - a);
    G('jesus', lerp(-2.7, -1.2, k), lerp(4.4, 3.7, k), { ...passo(t, 6.5), look: .45 }); } },
  // 05 + 06 · "e do nada aparecem dez leprosos parados à distância, gritando: 'jesus, mestre, tem compaixão da gente!'" — um só plano, câmera lenta sobre o grupo: os dez
  //          no barranco de pedras (cada um inteiro e separado: CONTA), parados; em "gritando" clamam de longe (boca de súplica, mãos à frente do peito)
  { ate: ['jesus', 3], cena: '05 dez parados, gritando', foco: LEP, alt: .25, fn: (t, { a, b }) => { mostra('ald'); L = climaDe([10, 0, 3]);
    camGMove(t, a, b, camG([GA[0] + .14, GA[1] - .3, GA[2]], -12, 12, 19, 3.15), camG([GA[0] + .14, GA[1] - .3, GA[2]], -10, 12, 17.8, 3.05)); const G6 = P('gritando');
    for (const [i, k] of LEP.entries()) { const [x, z, y] = posBanco(k), d = i * .04; LG(k, x, z, { look: -.6, ...(t < G6 ? {} : { e: vozGrupo(t, G6 + .15 + d, b - .1) }), ...conchaDe(SOLTO_O, ease(t, G6 + .05 + d, G6 + .45 + d), DUAS) }, y); } if (t >= G6) S.falam.push(...LEP); } },
  // 07 · "jesus olha pra eles e solta bem direto:" — Jesus diante do portão vira o rosto para eles
  { ate: 'vao', cena: '07 jesus olha', foco: ['jesus'], alt: .40, fn: (t, { a, b }) => { mostra('ald'); L = climaDe([0, 0, 2]);
    camMove(t, a, b, [1.9, 1.6, 7.0], [1.6, 1.6, 6.5], [.15, 1.2, 3.1], [.2, 1.2, 3.1], 40);
    G('jesus', JP[0], JP[1], { e: t < P('solta') ? 'serenoN' : 'calmo', look: lerp(0, .75, ease(t, P('olha') - .2, P('olha') + .3)) }); } },
  // 08 · "'vão e se mostrem aos sacerdotes'," — a palma estendida para o lado deles
  { ate: ['sem', 2], cena: '08 vao', foco: ['jesus'], alt: .40, fn: (t, { a, b }) => { mostra('ald'); L = climaDe([0, 0, 2]);
    camMove(t, a, b, [-1.7, 1.45, 7.0], [-1.5, 1.45, 6.6], [.5, 1.15, 3.1], [.5, 1.15, 3.1], 38);
    G('jesus', JP[0], JP[1], { look: .75, e: fala(t, a + .05, b - .25, 'falaCalmo', 'calmo'), ...mistoB(SOLTO_O, VAI_D, ease(t, P('vao') - .1, P('vao') + .35)) }); S.falam.push('jesus'); } },
  // 09 · "sem encostar, sem fazer cena," — Jesus fica onde está, sereno, as mãos descem: nenhum passo na direção deles
  { ate: ['so', 1], cena: '09 sem encostar', foco: ['jesus'], alt: .30, fn: (t, { a, b }) => { mostra('ald'); L = climaDe([0, 0, 2]);
    camMove(t, a, b, [-.6, 2.3, 10.6], [-.5, 2.3, 10.2], [.6, 1.2, 3.1], [.6, 1.2, 3.1], 34);
    G('jesus', JP[0], JP[1], { look: .7, e: 'calmo', ...mistoB(SOLTO_O, VAI_D, 1 - ease(t, a + .2, a + .8)) }); } },
  // 10 · "só manda eles irem." — os dez se viram e começam a andar (para a direita, o caminho dos sacerdotes)
  { ate: ['e', 6], cena: '10 eles vao', foco: LEP, alt: .25, fn: (t, { a, b }) => { mostra('ald'); L = climaDe([10, 0, 3]);
    camLin(t, a, b, tt => camG([GA[0] + C10[0] + Math.max(0, tt - a - .2) * .6, GA[1] + C10[1], GA[2]], ...C10.slice(2)));
    const k0 = ease(t, a, a + .35); for (const k of LEP) { const [x, z, y] = posBanco(k), dx = Math.max(0, t - a - .2) * .6; LG(k, x + dx, z, { look: lerp(-.6, .6, k0), ...(t > a + .2 ? passo(t, 6.5, fase(k)) : {}), armL: .2, armR: .2 }, y); } } },
  // 11 a 13 · "e é andando mesmo, no caminho, que a lepra some — os dez ficam limpos, assim, acontecendo enquanto eles obedecem." — um plano só: a fila na estrada; o facho desce
  //           atrás deles em "some"; a luz passa pela fila (as manchas somem, a roupa e o pano ficam limpos, cada um reage do seu jeito); limpos e alegres, seguem pelo caminho
  { ate: ['so', 2], cena: '11 andando ficam limpos', foco: LEP, alt: .25, fn: (t, { a, b }) => { mostra('estr'); L = climaDe([xg(t), 0, 0]);
    camLin(t, a, b, tt => camFila(tt, a, b));
    for (const k of LEP) { const [x, z] = posEstr(k, t); LG(k, x, z, { look: .6, ...passo(t, 6.5, fase(k)), ...reacao(k, t) }); }
    facho(t, ease(t, P('some') - .5, P('some') + .4) * (1 - ease(t, P('assim'), P('assim') + 1.2))); luzCura(t); } },
  // 14 · "só que um deles percebe," — o samaritano para e olha para si (as mãos limpas, a roupa limpa); os outros seguem
  { ate: ['da', 2], cena: '14 um percebe', foco: ['sam'], alt: .40, fn: (t, { a, b }) => { mostra('estr'); L = climaDe([0, 0, 0]);
    const xs = posEstr('sam', a)[0]; camMove(t, a, b, [xs + C14.p[0], C14.p[1], C14.p[2]], [xs + C14.q[0], C14.q[1], C14.q[2]], [xs + C14.l[0], C14.l[1], C14.l[2]], [xs + C14.l[0], C14.l[1], C14.l[2]], C14.f);
    LG('sam', xs, LANEZ[0], { e: t < P('percebe') - .1 ? 'alegre' : 'maravilha', look: .2, queixo: .2 * ease(t, a + .1, a + .5), ...conchaDe(SOLTO_O, ease(t, a + .1, a + .6), DUAS) });
    const vis = quem(posIdo(FILA2), Object.keys(FILA2)); for (const k of Object.keys(FILA2)) if (vis.has(k)) { const [x, z] = posIdo(FILA2)(k, t); LG(k, x, z, { look: .6, ...passo(t, 6.5, fase(k)) }); } } },
  // 15 · "dá meia-volta na hora," — de trás e do alto, câmera parada: ele vira e volta (para a esquerda na tela); os outros seguem pela
  //      estrada (para a direita, se afastando): entram no quadro só os que cabem inteiros (regra 113)
  { ate: 'vem', cena: '15 meia volta', foco: ['sam'], alt: .25, fn: (t, { a, b }) => { mostra('estr'); const xs = posEstr('sam', P('so', 2))[0]; L = climaDe([xs, 0, 0]);
    const Q = C15; camAt([xs + Q.p[0], Q.p[1], Q.p[2]], [xs + Q.l[0], Q.l[1], Q.l[2]], Q.f);
    const T0 = P('meiavolta'), k = Math.max(0, t - T0 + .15);
    const x = xs - k * C15.vel; LG('sam', x, LANEZ[0], { e: t < T0 ? 'maravilha' : 'alegre', look: lerp(.2, -.7, ease(t, T0 - .2, T0 + .15)), queixo: .2 * (1 - ease(t, a, a + .3)), ...(k > 0 ? passo(t, 9, 1) : {}), lean: -5 * ease(t, T0 - .1, T0 + .3), ...conchaDe(SOLTO_O, 1 - ease(t, a, a + .35), DUAS) }); S.partida = { sam: proj(x, 1, LANEZ[0])[0] };
    const vis = quem(posIdo(FILA3), Object.keys(FILA3)); for (const k2 of Object.keys(FILA3)) if (vis.has(k2)) { const [x2, z2] = posIdo(FILA3)(k2, t); LG(k2, x2, z2, { look: .6, ...passo(t, 6.5, fase(k2)) }); } } },
  // 16 · "vem glorificando a deus em voz alta" — de volta ao povoado, os braços erguidos ao alto, em V, e o rosto para cima; no fim de "voz alta" as mãos descem até o peito
  { ate: ['e', 8], cena: '16 glorificando', foco: ['sam'], alt: .30, fn: (t, { a, b }) => { mostra('ald'); L = climaDe([4, 0, 6]);
    camAt([4.15, 2.1, 13.2], [4.15, 1.25, 6.6], 44); const x = lerp(5.0, 3.3, (t - a) / (b - a)), up = ease(t, a + .1, a + .6), dsc = ease(t, b - .40, b - .035);
    G('sam', x, 6.6, { e: fala(t, a + .1, b - .3, 'falaAlegre', 'alegre'), ergue: .55 * up * (1 - dsc), look: -.5, ...passo(t, 7.5, 2), ...(dsc > 0 ? desceMaos(dsc) : gloria(t, a)) }); S.falam.push('sam'); } },
  // 17 · "e se joga aos pés de jesus: 'obrigado'," — ajoelha diante de Jesus (câmera alta, de lado), as mãos postas
  { ate: ['e', 9], cena: '17 aos pes', foco: ['sam', 'jesus'], alt: .25, fn: (t, { a, b }) => { mostra('ald'); L = climaDe([0, 0, 3]);
    camMove(t, a, b, [2.8, 3.3, 5.8], [2.75, 3.28, 5.72], [1.05, .85, 3.3], [1.05, .85, 3.3], 51.5); const J = P('joga');
    G('jesus', JP[0], JP[1], { look: .6, queixo: .3 * ease(t, J, J + .5), e: 'ternura' });
    const xr = SK[0] + .08 * (1 - ease(t, J - .15, J + .3)); G('sam', xr, SK[1], { lean: -7 * ease(t, a + .05, J) * (1 - ease(t, J + .1, J + .5)), e: t < P('obrigado') - .05 ? 'alegre' : fala(t, P('obrigado') - .05, F('obrigado') + .1, 'falaAlegre', 'alegre'), look: -.6,
      ajoelhado: ease(t, J - .1, J + .35), solas: true, queixo: .22 * ease(t, J, J + .4) * (1 - .5 * ease(t, P('obrigado') - .3, P('obrigado'))), ...juntaMaos(ease(t, J, J + .3)) }); S.falam.push('sam'); } },
  // 18 · "e é justamente o samaritano, o 'estrangeiro' da história." — de perto e do alto: o samaritano ajoelhado olha para cima, feliz (Jesus fica à esquerda, fora do quadro)
  { ate: ['jesus', 5], cena: '18 o samaritano', foco: ['sam'], alt: .40, fn: (t, { a, b }) => { mostra('ald'); L = climaDe([0, 0, 3]);
    camMove(t, a, b, [SK[0], 3.05, 6.1], [SK[0], 2.95, 5.95], [SK[0], .93, SK[1]], [SK[0], .95, SK[1]], 34);
    G('sam', SK[0], SK[1], { ajoelhado: 1, solas: true, e: 'alegre', look: -.3, queixo: .11 * (1 - ease(t, a + .1, a + .5)), ergue: .6 * ease(t, a + .3, a + .9), ...ORA }); } },
  // 19 · "jesus fica olhando e pergunta:" — Jesus de perto, na altura dos olhos: olha a estrada vazia e se volta (o samaritano fica à direita, fora do quadro)
  { ate: 'nao', cena: '19 jesus pergunta', foco: ['jesus'], alt: .40, fn: (t, { a, b }) => { mostra('ald'); L = climaDe([0, 0, 3]);
    camMove(t, a, b, [-.15, 1.45, 6.7], [-.1, 1.45, 6.55], [.3, 1.05, 3.1], [.3, 1.05, 3.1], 35);
    G('jesus', JP[0], JP[1], { look: lerp(.85, .35, ease(t, P('pergunta') - .3, P('pergunta') + .2)), e: t < P('pergunta') ? 'serenoN' : 'calmo' }); } },
  // 20 · "'não eram dez?" — a lembrança (dourada, com moldura): os dez curados na estrada
  { ate: 'cade', cena: '20 eram dez', foco: LEP, alt: .25, fn: (t, { a, b }) => { mostra('estr'); L = climaDe([xg(35), 0, 0], MEMO); const tm = 35.6 + (t - a);
    camLin(t, a, b, tt => camG([xg(35.6 + (tt - a)) + CAM.c20[0], CAM.c20[1], 0], ...CAM.c20.slice(2))); moldura(true); facho(t, 0);
    for (const k of LEP) { const [x, z] = posEstr(k, tm); LG(k, x, z, { look: .6, e: 'alegre', ...passo(t, 6.5, fase(k)) }); } } },
  // 21 · "cadê os nove?" — os nove, AGORA, seguem pela estrada para a direita, alegres, sem olhar para trás; o lugar do samaritano na fileira está vazio
  //      (CONTA na palavra "nove": os 9 legíveis, cada um inteiro e separado). Jesus pergunta fora do quadro (a voz dele vem do plano 19)
  { ate: ['so', 3], cena: '21 cade os nove', foco: NOVE, alt: .25, fn: (t, { a, b }) => { mostra('estr'); L = climaDe([xg(t), 0, 0]); facho(t, 0);
    camLin(t, a, b, tt => camG([xg(tt) + CAM.c21[0], CAM.c21[1], 0], ...CAM.c21.slice(2)));
    for (const k of NOVE) { const [x, z] = posEstr(k, t); LG(k, x, z, { look: .6, ...passo(t, 6.5, fase(k)) }); } } },
  // 22 · "só esse estrangeiro voltou pra dar glória a deus?'" — o samaritano, de perto, ouvindo (Jesus fala, fora do quadro)
  { ate: ['ai', 2], cena: '22 so esse voltou', foco: ['sam'], alt: .40, fn: (t, { a, b }) => { mostra('ald'); L = climaDe([0, 0, 3]);
    camMove(t, a, b, [SK[0], 3.1, 6.05], [SK[0], 3.08, 6.0], [SK[0], 1.12, SK[1]], [SK[0], 1.12, SK[1]], 34);
    G('sam', SK[0], SK[1], { ajoelhado: 1, solas: true, e: 'alegre', look: -.3, ergue: .6, ...ORA }); } },
  // 23 · "aí ele fala pro cara:" — Jesus de perto olha para ele e estende a palma
  { ate: 'levanta', cena: '23 fala pro cara', foco: ['jesus'], alt: .40, fn: (t, { a, b }) => { mostra('ald'); L = climaDe([0, 0, 3]);
    camMove(t, a, b, [-.9, 1.6, 7.2], [-.85, 1.6, 7.05], [.25, 1.0, 3.1], [.25, 1.0, 3.1], 34);
    G('jesus', JP[0], JP[1], { look: .7, queixo: .25, e: fala(t, P('fala'), b, 'falaAlegre', 'alegre'), ...mistoB(SOLTO_O, FALA_D, ease(t, a + .1, a + .5)) }); S.falam.push('jesus'); } },
  // 24 · "'levanta e vai;" — de perto e do alto: o samaritano se levanta (a cabeça sobe ≥ 15% da tela: LEVANTA); Jesus fica à esquerda, fora do quadro
  { ate: 'tua', cena: '24 levanta', foco: ['sam'], alt: .40, fn: (t, { a, b }) => { mostra('ald'); L = climaDe([0, 0, 3]);
    camAt([SK[0], 2.95, 5.95], [SK[0], .95, SK[1]], 34); let kmax = 1;
    if (S.teste === 'levanta') { const yT = aj => proj(SK[0], (850 - 210 * aj) * .002 * cards.sam.m.scale.y, SK[1])[1], e0 = ease(a + .01, P('levanta') - .05, P('levanta') + .55); let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if ((yT(1 - m) - yT(1 - m * e0)) / 2 < .149) lo = m; else hi = m; } kmax = lo; }
    const k = kmax * ease(t, P('levanta') - .05, P('levanta') + .55);
    G('sam', SK[0], SK[1], { ajoelhado: 1 - k, solas: true, e: 'alegre', look: -.3, ergue: .6 * (1 - k), ...gesto(ORA, 1 - k), ora: k < .99 }); } },
  // 24 · "tua fé te salvou'," — os dois de pé, Jesus sorri e estende a palma; o samaritano com a mão no peito
  { ate: ['e', 13], cena: '25 tua fe', foco: ['jesus', 'sam'], alt: .40, fn: (t, { a, b }) => { mostra('ald'); L = climaDe([0, 0, 3]);
    camMove(t, a, b, [1.0, 1.55, 9.0], [.95, 1.55, 8.75], [.9, 1.05, 3.25], [.9, 1.05, 3.25], 38);
    G('jesus', JP[0], JP[1], { look: .5, e: fala(t, a + .05, b - .1, 'falaAlegre', 'alegre'), ...FALA_D }); S.falam.push('jesus');
    G('sam', SK[0], SK[1], { e: 'alegre', look: -.35, ...flexiona(SOLTO_O, PEITO_I, ease(t, a + .1, a + .55)) }); } },
  // 26 · "e fica no ar esse silêncio estranho" — o samaritano vai pela estrada (para a direita, câmera parada: ≥ 1/3 da largura); atrás, o barranco vazio
  { ate: 'gratidao', cena: '26 vai embora', foco: ['sam'], alt: .25, fn: (t, { a, b }) => { mostra('ald'); L = climaDe([3, 0, 6]);
    camAt([2.75, 1.9, 13.2], [2.75, 1.1, 6.6], 44); const x = lerp(2.0, 3.35, (t - a) / (b - a));
    G('sam', x, 6.6, { e: 'alegre', look: .6, ...passo(t, 6.5, 2), ...flexiona(SOLTO_O, PEITO_I, 1 - ease(t, a, a + .4)) }); S.partida = { sam: proj(x, 1, 6.6)[0] }; } },
  // 27 · "de gratidão que quase ninguém lembra de ter." — Jesus fica no portão, olhando o caminho, sereno
  { cena: '27 silencio', foco: ['jesus'], alt: .40, fn: (t, { a, b }) => { mostra('ald'); L = climaDe([0, 0, 3]);
    camMove(t, a, b, [1.5, 1.7, 7.6], [1.35, 1.68, 7.2], [.35, 1.0, 3.1], [.35, 1.0, 3.1], 38);
    G('jesus', JP[0], JP[1], { look: .6, e: 'serenoN' }); } },
]);

// ═════════ REGRAS PRÓPRIAS DA HISTÓRIA (extras) — cada uma com um caso em teste() que PRECISA falhar ═════════
// CONTA    (regras 134/179): na palavra "dez" (as três vezes) há 10 leprosos LEGÍVEIS no quadro (inteiros, ≥ 3% da altura, o rosto sem ninguém na frente),
//          e na palavra "nove" os 9 que não voltaram; rosto coberto pelo cenário NÃO é legível;   testes: conta (um dos dez some na 1ª palavra "dez": 9 < 10),
//          nove (um dos nove some: 8 < 9) e tapado (um bloco de pedra entre a câmera e o rosto de lp9 na palavra "nove": 8 < 9)
// CABECAS  (regras 186/189/195): entre os contornos DESENHADOS (alfa do canvas do cartão: cabeça + capuz) de quaisquer dois cartões na tela, um vão ≥ 1% da largura;
//          e nenhum rosto com um pedaço de outro cartão (mais perto) por cima.   testes: cabecas (as posições do plano 05 reprovadas na rodada 1)
//          e cabecas1 (o limite exato: lp9 encosta em lp2, na mesma fileira, até o vão ficar em 0,99%)
// CHAO     (CENARIO-3D, regra 13): a parte de baixo do quadro (cantos e meio) e as laterais baixas caem no chão do lugar, nunca no céu.   teste: chao
// CORTE    (regra 192): em TODO corte, no mesmo lugar ou de um lugar para outro, quem aparece dos dois lados muda ≥ 10% de posição ou ≥ 15% de tamanho (as mesmas pessoas do mesmo
//          tamanho pulam na tela ainda que o fundo mude).   testes: corte (14 → 15, mesmo lugar, 9,9%) e corte2 (10 → 11, da aldeia para a estrada, 9,9%)
// MAOS     (regras 192/81): em TODO corte, as mãos e os cotovelos de quem aparece dos dois lados ficam no mesmo ponto do CARTÃO, do último quadro de um plano ao primeiro do outro:
//          até 60 px (12 cm, meio antebraço). É o que o gesto mais rápido do vídeo anda em um quadro (62 px, medido em r7/mede_antes.txt): mais que isso é pulo, não movimento.
//          teste: maos (a descida do 16 para com a mão a 60,6 px de onde o 17 a põe)
// OCLU     (regra 74/76): nenhum pedaço do cenário na frente do rosto de quem está no foco.          teste: oclu (a borda de um bloco 5 mm além do centro do rosto)
// LEVANTA  (regra 63): no "levanta", o topo da cabeça do samaritano sobe ≥ 15% da altura da tela.       teste: levanta (sobe 14,9%)
const RC = new THREE.Raycaster(), RAIO_CAB = k => (ELENCO[k].capuz ? .28 : .23) * cards[k].m.scale.x;
const pxDe = q => [(q[0] + 1) / 2 * W, (q[1] + 1) / 2 * H];
function cabeca(k) { const C = poseCartao(k, 300, 285), d = cam.position.distanceTo(C), q = proj(C.x, C.y, C.z); return { px: pxDe(q), rp: RAIO_CAB(k) / d / Math.tan(cam.fov * Math.PI / 360) * H / 2, z: q[2] }; }
// CABECAS pelo contorno DESENHADO (regra 195, nunca um raio em metros): o alfa do canvas do cartão na região da cabeça com o capuz (v de 100 a 430 no
// cartão, mais a descida da pose), a BORDA projetada em pixels; o vão é a menor distância na tela entre as bordas de dois cartões (uma dentro da outra = −1)
const CAB_V = [100, 430], CAB_SC = 4, CAB_W = 200, CAB_H = 250, _cabCv = document.createElement('canvas'); _cabCv.width = CAB_W; _cabCv.height = CAB_H;
const _cabG = _cabCv.getContext('2d', { willReadFrequently: true });
function contornoCab(k) { const c = cards[k], po = S.pose[k] || {}, desce = desceDe(po) + (po.bob || 0) * 1000;
  _cabG.clearRect(0, 0, CAB_W, CAB_H); _cabG.drawImage(c.g.canvas, 0, 0, CAB_W, CAB_H); const d = _cabG.getImageData(0, 0, CAB_W, CAB_H).data;
  const y0 = Math.max(0, Math.floor((CAB_V[0] + desce) / CAB_SC)), y1 = Math.min(CAB_H, Math.ceil((CAB_V[1] + desce) / CAB_SC));
  const tudo = (x, y) => x >= 0 && x < CAB_W && y >= 0 && y < CAB_H && d[(y * CAB_W + x) * 4 + 3] > 40, den = (x, y) => y >= y0 && y < y1 && tudo(x, y);
  const borda = [], bb = [1e9, 1e9, -1e9, -1e9], rosto = [];
  for (let y = y0; y < y1; y++) for (let x = 0; x < CAB_W; x++) { if (!den(x, y)) continue; const u = x * CAB_SC - 100 + CAB_SC / 2, v = y * CAB_SC + CAB_SC / 2;
    if (Math.abs(u - 300) < 70 && v - desce > 240 && v - desce < 350 && !(x % 2) && !(y % 2)) rosto.push(doCartao(k, u, v));
    if (den(x - 1, y) && den(x + 1, y) && den(x, y - 1) && den(x, y + 1)) continue;
    const Wp = doCartao(k, u, v), q = proj(Wp.x, Wp.y, Wp.z); if (q[2] >= 1) continue;
    const p = [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, Wp]; borda.push(p); bb[0] = Math.min(bb[0], p[0]); bb[1] = Math.min(bb[1], p[1]); bb[2] = Math.max(bb[2], p[0]); bb[3] = Math.max(bb[3], p[1]); }
  const em = (f, Wp) => { const [u, v] = uvVis(k, Wp); return f(Math.floor((u + 100) / CAB_SC), Math.floor(v / CAB_SC)); };
  return { k, borda, bb, rosto, naCab: Wp => em(den, Wp), noCartao: Wp => em(tudo, Wp), dist: cam.position.distanceTo(c.m.position), naTela: borda.length > 0 && bb[2] >= 0 && bb[0] <= W && bb[3] >= 0 && bb[1] <= H }; }
function vaoCont(A, B) { if (!A.borda.length || !B.borda.length) return Infinity;
  const fx = Math.max(0, A.bb[0] - B.bb[2], B.bb[0] - A.bb[2]), fy = Math.max(0, A.bb[1] - B.bb[3], B.bb[1] - A.bb[3]); if (Math.hypot(fx, fy) > .03 * W) return Math.hypot(fx, fy);
  if (B.naCab(A.borda[0][2]) || A.naCab(B.borda[0][2])) return -1;
  let m = Infinity; for (const a of A.borda) for (const b of B.borda) { const dd = (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2; if (dd < m) m = dd; } return Math.sqrt(m); }
// fração do rosto de A (pontos do rosto desenhado) que cai no desenho de um cartão MAIS PERTO da câmera
function rostoCob(A, cs) { if (!A.rosto.length) return null; let n = 0; const quem = new Set();
  for (const Wp of A.rosto) for (const B of cs) { if (B.k === A.k || B.dist > A.dist - .05) continue; if (B.noCartao(Wp)) { n++; quem.add(B.k); break; } }
  return n ? { f: n / A.rosto.length, quem: [...quem] } : null; }
const contornos = () => visiveis().map(contornoCab).filter(c => c.naTela);
function vaos() { const cs = contornos(), out = [];
  for (let i = 0; i < cs.length; i++) for (let j = i + 1; j < cs.length; j++) out.push([cs[i].k, cs[j].k, vaoCont(cs[i], cs[j])]);
  return { cs, pares: out.sort((p, q) => p[2] - q[2]) }; }
const visiveis = () => Object.keys(cards).filter(k => cards[k].m.visible);
const naTela = k => { const p = cards[k].m.position, q = proj(p.x, p.y + .9, p.z); return q[2] < 1 && Math.abs(q[0]) < 1.15 && Math.abs(q[1]) < 1.15; };
function legivel(k) { const c = cards[k]; if (!c.m.visible) return false; const P0 = c.m.position, s = c.m.scale.x, Rr = camR(), T = topoCartao(k);
  const a = proj(P0.x - Rr.x * .3 * s, P0.y, P0.z - Rr.z * .3 * s), b = proj(P0.x + Rr.x * .3 * s, P0.y, P0.z + Rr.z * .3 * s), tp = proj(T.x, T.y, T.z), pe = proj(P0.x, P0.y, P0.z);
  if (a[2] >= 1 || Math.min(a[0], b[0]) < -1 || Math.max(a[0], b[0]) > 1 || tp[1] > 1 || pe[1] < -1 || (tp[1] - pe[1]) / 2 < .03) return false;
  if (rostoCoberto(k)) return false;   // [r5] o rosto coberto pelo CENÁRIO (morro, mureta, árvore) também não conta: o 21 da r4 tinha 7 dos nove atrás do morro
  return !atrasDeCartao(rostoCartao(k), Object.entries(cards).filter(([o, oc]) => o !== k && oc.m.visible)); }
const CONTAS = [[P('dez', 1), F('dez', 1), 10, 'dez'], [P('dez', 2), F('dez', 2), 10, 'dez'], [P('dez', 3), F('dez', 3), 10, 'dez'], [P('nove'), F('nove'), 9, 'nove']];
const visCena = o => visivel(o) && !(o.material && (o.material.transparent || o.material.blending === THREE.AdditiveBlending));
const PTS_CHAO = [[-.98, -.98], [0, -.98], [.98, -.98], [-.98, -.6], [.98, -.6]];
function chaoFalta() { const g = M.LUGARES[LUGAR]; if (!g) return []; const out = []; RC.far = 2000;
  for (const [x, y] of PTS_CHAO) { RC.setFromCamera(new THREE.Vector2(x, y), cam); if (!RC.intersectObject(g, true).some(i => visCena(i.object))) out.push(`(${x}, ${y})`); } return out; }
function rostoCoberto(k) { const g = M.LUGARES[LUGAR]; if (!g) return null; const F0 = rostoCartao(k), d = cam.position.distanceTo(F0); RC.set(cam.position.clone(), F0.clone().sub(cam.position).normalize()); RC.far = d - .12;
  const h = RC.intersectObject(g, true).find(i => visCena(i.object)); RC.far = Infinity; return h ? h.object : null; }
// CORTE e LEVANTA: medidos uma vez, ao carregar (os dois lados do corte), com o mesmo ?teste
const CORTES = {}; let LEV = null;
function medeCartoes() { const o = {}; for (const k of visiveis()) { const P0 = cards[k].m.position, T = topoCartao(k), a = proj(P0.x, P0.y, P0.z), b = proj(T.x, T.y, T.z); o[k] = { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, h: (b[1] - a[1]) / 2, top: b[1] }; } return { lugar: LUGAR, o }; }
// MAOS: a mão e o cotovelo dos dois lados, em px do cartão (a pose, sem a câmera), nos quadros que o render desenha
const MAOS_MAX = 60;
const medeMaos = () => { const o = {}; for (const k of visiveis().filter(naTela)) { const P = { ...SOLTO_O, ...((S.pose[k] || {}).arms || {}) }; o[k] = [-1, 1].map(sd => bracoPos(P, sd)); } return o; };
function saltoMaos(A, B) { const out = []; for (const k in B) if (A[k]) for (const i of [0, 1]) for (const [n, w] of [['mao', 'mão'], ['cot', 'cotovelo']]) { const p = A[k][i][n], q = B[k][i][n], d = Math.hypot(p[0] - q[0], p[1] - q[1]);
  if (d > MAOS_MAX) out.push([k, `${w} ${i ? 'direit' : 'esquerd'}${w === 'mão' ? 'a' : 'o'}`, d]); } return out; }
const ANTES = [];   // o último quadro de cada plano, medido (o caso de teste do CORTE parte dele)
function prepara(render) { const LS = desenha.lista;
  for (let i = 1; i < LS.length; i++) { const b = LS[i].a; render(b - 1 / 60); const A = medeCartoes(); ANTES[i] = A; render(b + 1e-3); const Bm = medeCartoes(), err = [];
    for (const k in Bm.o) if (A.o[k]) { const dx = Math.hypot((Bm.o[k].x - A.o[k].x) / 2, (Bm.o[k].y - A.o[k].y) / 2), ds = Math.abs(Bm.o[k].h / A.o[k].h - 1);
      if (dx < .10 && ds < .15) err.push(`CORTE ${LS[i - 1].cena} → ${LS[i].cena}: ${k} quase no mesmo ponto e tamanho da tela (desloca ${(dx * 100).toFixed(1)}% < 10%, Δtam ${(ds * 100).toFixed(1)}% < 15%: regra 192)`); }
    const q1 = Math.ceil(b * 30 - 1e-6) / 30; render(q1 - 1 / 30); const Ma = medeMaos(); render(q1);
    for (const [k, w, d] of saltoMaos(Ma, medeMaos())) err.push(`MÃOS NO CORTE ${LS[i - 1].cena} → ${LS[i].cena}: ${w} de ${k} salta ${d.toFixed(1)} px do cartão num quadro (> ${MAOS_MAX}: regras 192/81)`);
    CORTES[i] = err; }
  const i22 = LS.findIndex(p => p.cena.startsWith('24')); render(LS[i22].a + .01); const y0 = medeCartoes().o.sam.top; render(P('levanta') + .65); const y1 = medeCartoes().o.sam.top; LEV = { i: i22, sobe: (y1 - y0) / 2 };
  render(0); }
function extras(res) { const t = S.t, vis = visiveis().filter(naTela);
  for (const [a, b, n, w] of CONTAS) if (t >= a && t <= b) { const ks = LEP.filter(k => (w === 'nove' ? k !== 'sam' : true) && legivel(k)); if (ks.length !== n) res.caixas.push(`CONTA na palavra "${w}": ${ks.length} leprosos legíveis (precisa ${n})`); }
  { const { cs, pares } = vaos(); for (const [p, q, v] of pares) if (v < .01 * W) res.caixas.push(`CABEÇAS: contornos de ${p} e ${q} ${v < 0 ? 'um dentro do outro' : 'a ' + (v / W * 100).toFixed(2) + '% da largura'} (< 1%: regra 195)`);
    for (const A of cs) { const r = rostoCob(A, cs); if (r) res.caixas.push(`ROSTO de ${A.k} ${(r.f * 100).toFixed(0)}% coberto por ${r.quem.join(',')} (regra 189)`); } }
  const cf = chaoFalta(); if (cf.length) res.caixas.push(`CHÃO acaba antes da câmera: ${cf.join(' ')} sem chão (só céu)`);
  for (const k of S.foco) if (cards[k] && cards[k].m.visible) { const o = rostoCoberto(k); if (o) res.caixas.push(`OCLU: cenário na frente do rosto de ${k}`); }
  if (S.plano && S.plano.i > 0 && t - S.plano.a < 1 / 30 + 1e-3) res.caixas.push(...(CORTES[S.plano.i] || []));
  if (LEV && S.plano && S.plano.i === LEV.i && t >= P('levanta') + .65 && LEV.sobe < .15) res.caixas.push(`LEVANTA: a cabeça do samaritano sobe só ${(LEV.sobe * 100).toFixed(1)}% da tela (< 15%: regra 63)`); }
// os casos que PRECISAM falhar (?teste=…)
const blocoTeste = new THREE.Mesh(new THREE.BoxGeometry(.4, .4, .05), new THREE.MeshStandardMaterial({ color: '#808080' })); ermo.add(blocoTeste); blocoTeste.visible = false; S.resets.push(() => { blocoTeste.visible = false; });
const blocoTeste2 = new THREE.Mesh(new THREE.BoxGeometry(.4, .4, .05), new THREE.MeshStandardMaterial({ color: '#808080' })); estr.add(blocoTeste2); blocoTeste2.visible = false; S.resets.push(() => { blocoTeste2.visible = false; });
function teste(T, t) { const c = S.cena;
  if (T === 'conta' && c.startsWith('05')) cards.lp9.m.visible = false;
  if (T === 'cabecas' && c.startsWith('05')) {   // as posições e a câmera do plano 05 reprovadas na rodada 1 (degraus de 0,45 m a cada 0,95 m, câmera a 12° de cima, yaw −12°)
    const Y1 = [0, .45, .9, 1.35], Z1 = [4.6, 3.65, 2.7, 1.75], X1 = 12.3, cg = camG([X1 + .14, 1.2, 3.2], -12, 12, 19, 3.15); camAt(cg.p, cg.l, cg.f, false);
    for (const k of LEP) { const [l, dx] = FORM_R1[k]; poe(k, X1 + dx, Z1[l], Y1[l]); } }
  if (T === 'cabecas1' && c.startsWith('05')) {   // o limite exato: lp9 desliza na tela para a esquerda, na direção de lp2 (o vizinho de fileira), até o menor vão dele ficar em 0,99% da largura
    const m = cards.lp9.m, x0 = m.position.x, z0 = m.position.z, Rr = camR(), outros = contornos().filter(o => o.k !== 'lp9');
    const vao = s => { m.position.x = x0 - Rr.x * s; m.position.z = z0 - Rr.z * s; const A = contornoCab('lp9'); return Math.min(...outros.map(o => vaoCont(A, o))); };
    let lo = 0, hi = .8; for (let i = 0; i < 30; i++) { const mid = (lo + hi) / 2; if (vao(mid) > .0099 * W) lo = mid; else hi = mid; } vao(hi); }
  // CORTE no limite exato: o plano novo começa com a câmera do FIM do anterior, só empurrada de lado até o samaritano mudar 9,9% de posição (o tamanho quase não muda)
  const quaseIgual = (p, l, f, lado) => { const mede = s => { camAt(p, l, f, false); const Rr = camR(); if (s) camAt([p[0] + Rr.x * s, p[1], p[2] + Rr.z * s], [l[0] + Rr.x * s, l[1], l[2] + Rr.z * s], f, false); return medeCartoes().o.sam; };
    if (!ANTES[S.plano.i]) return; const o0 = ANTES[S.plano.i].o.sam; let lo = 0, hi = 1.5 * lado; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2, o = mede(m); if (Math.hypot((o.x - o0.x) / 2, (o.y - o0.y) / 2) < .099) lo = m; else hi = m; } mede(lo); };
  if (T === 'corte' && c.startsWith('15')) { const xs = posEstr('sam', P('so', 2))[0]; quaseIgual([xs + C14.q[0], C14.q[1], C14.q[2]], [xs + C14.l[0], C14.l[1], C14.l[2]], C14.f, -1); }
  if (T === 'corte2' && c.startsWith('11') && t < S.plano.a + .2) { const L10 = desenha.lista.find(p => p.cena.startsWith('10')), dx = Math.max(0, L10.b - L10.a - .2) * .6, Q = camG([GA[0] + C10[0] + dx, GA[1] + C10[1], GA[2]], ...C10.slice(2));
    const [xa, za, ya] = posBanco('sam'), [xb, zb] = posEstr('sam', t), D = [xb - xa - dx, -ya, zb - za]; quaseIgual(Q.p.map((v, i) => v + D[i]), Q.l.map((v, i) => v + D[i]), Q.f, 1); }
  if (T === 'nove' && c.startsWith('21')) cards.lp9.m.visible = false;   // um dos nove some na palavra "nove": 8 < 9
  if (T === 'tapado' && c.startsWith('21')) { const F0 = rostoCartao('lp9'), dir = F0.clone().sub(cam.position).normalize();   // [r5] uma pedra entre a câmera e o rosto de lp9 (a 1 m dele): CONTA "nove" 8 < 9
    blocoTeste2.visible = true; blocoTeste2.position.copy(F0).addScaledVector(dir, -1.0); blocoTeste2.lookAt(cam.position); }
  if (T === 'chao' && c.startsWith('01')) CHAOS.ermo.visible = false;
  if (T === 'oclu' && c.startsWith('01')) { const F0 = rostoCartao('sam'), dir = F0.clone().sub(cam.position).normalize(), Pb = F0.clone().addScaledVector(dir, -1.0), Rr = camR();
    blocoTeste.visible = true; blocoTeste.position.copy(Pb).addScaledVector(Rr, .2 - .005); blocoTeste.lookAt(cam.position); }
}

// medidas para as conferências do scratch (não mexem no quadro)
window.PLANOS = desenha.lista;
window.VAOS = () => { const { cs, pares } = vaos(); return { pares: pares.filter(p => p[2] < .05 * W).map(([p, q, v]) => `${p}-${q} ${v < 0 ? 'DENTRO' : (v / W * 100).toFixed(2) + '%'}`), cob: cs.map(A => { const r = rostoCob(A, cs); return r ? `${A.k} ${(r.f * 100).toFixed(0)}% por ${r.quem}` : ''; }).filter(Boolean), n: cs.length }; };
window.CABECAS = () => visiveis().map(k => { const h = cabeca(k), p = cards[k].m.position, T = topoCartao(k); return { k, c: h.px.map(v => Math.round(v)), r: Math.round(h.rp), pe: proj(p.x, p.y, p.z).map(v => +v.toFixed(3)), topo: proj(T.x, T.y, T.z).map(v => +v.toFixed(3)) }; });
window.PROF = (nx = 18, ny = 32) => { const objs = [], cs = Object.values(cards).map(c => c.m), out = []; scene.traverseVisible(o => { if (o.isMesh && !cs.includes(o) && o.geometry && !o.material.transparent) objs.push(o); });
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { RC.setFromCamera(new THREE.Vector2((i + .5) / nx * 2 - 1, (j + .5) / ny * 2 - 1), cam); RC.far = 2000; const h = RC.intersectObjects(objs, false)[0]; out.push(h ? +h.distance.toFixed(2) : -1); } return out; };
const render = contrato({ DUR: TL.DUR, render: desenha, extras, teste, nuvensDoPlano: () => {},
  cita: [[P('samaritano'), F('isolado'), ['sam']], [P('jesus'), F('samaria'), ['jesus']], [P('dez'), F('distancia'), LEP], [P('gritando'), F('gente'), LEP],
    [P('jesus', 3), F('direto'), ['jesus']], [P('manda'), F('irem'), LEP], [P('dez', 2), F('obedecem'), LEP], [P('um', 2), F('percebe'), ['sam']], [P('vem'), F('alta'), ['sam']],
    [P('joga'), F('jesus', 4), ['sam', 'jesus']], [P('samaritano', 2), F('historia'), ['sam']], [P('jesus', 5), F('pergunta'), ['jesus']], [P('esse'), F('estrangeiro', 2), ['sam']], [P('nao'), F('dez', 3), LEP], [P('levanta'), F('vai'), ['sam']], [P('tua'), F('salvou'), ['jesus', 'sam']]] });
prepara(render);
// as mãos e os cotovelos de quem está na tela: no cartão (u, v) e na tela (NDC); arms = outra pose de braços, só para medir
window.MAOS = (so, arms) => { const o = {}; for (const k of visiveis().filter(naTela)) { if (so && k !== so) continue; const P = arms || (S.pose[k] || {}).arms; if (!P) continue;
  o[k] = [-1, 1].map(sd => { const b = bracoPos({ ...SOLTO_O, ...P }, sd), nd = q => { const X = poseCartao(k, ...q), n = proj(X.x, X.y, X.z); return [+n[0].toFixed(3), +n[1].toFixed(3)]; }; return { mao: b.mao.map(Math.round), cot: b.cot.map(Math.round), nm: nd(b.mao), nc: nd(b.cot) }; }); } return o; };
window.CORTES = CORTES; window.LEV = LEV;
