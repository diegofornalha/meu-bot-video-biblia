// 186 · Jesus aos doze anos no templo (Lucas 2,41-52) — cenário em 3D (lib/mundo3d.js), personagens 2D (cartões).
// Lugares próprios desta história (nenhum copiado do piloto 182): a ESTRADA de Jerusalém entre oliveiras e muros (manhã, tarde e aurora),
// o PÁTIO do templo em dia de festa, o PÓRTICO dos mestres, o ACAMPAMENTO da caravana ao anoitecer e o PÁTIO da casa de Nazaré com a oficina de José.
import { S } from './lib/estado.js';
import { ease, lerp, clamp, sm, rnd } from './lib/math.js';
import { elenco, pessoa, cards, passo, poseCartao, topoCartao, rostoCartao } from './lib/cast.js';
import { gesto, reta, flexiona, ikG, bracoPos, SOLTO_O, corre } from './lib/arms.js';
import { TU_D, TU_E, PEITO_I, PALMAS_C, LIVRE, NAO_J, CONCHA_P, ORA, APONTA, ESPANTO_P } from './lib/poses.js';
import { B, fala } from './lib/expr.js';
import { camAt, camMove, pos } from './lib/camera.js';
import { tempos } from './lib/timeline.js';
import { contrato } from './lib/audit-page.js';
import { proj, cam, W, H, canvas, tex, atras, R as RENDER, yawDe } from './lib/stage.js';
import { glowT, moldura } from './lib/fx.js';
import * as M from './lib/mundo3d.js';
const { THREE, V3, mat, bloco, parede, poe3, scene } = M;

const TL = await tempos('./186_jesus-doze-anos-templo_timestamps.json'), P = TL.palavra, F = TL.fim;
// As ~35 primeiras palavras do JSON (\"todo ano ... percebe\") estão comprimidas em 13,24-15,52 s, mas a fala real vai de 0 a 15,59 s: os planos até 15,78 s usam segundos
// medidos no mp3 (silencedetect); dali em diante tudo vem das palavras do JSON.
TL.chaves(['andam', 'caravana', 'cade', 'nada', 'voltam', 'correndo', 'tres', 'dias', 'acham', 'templo', 'sentado', 'mestres', 'ouvindo', 'perguntas', 'impressionado', 'inteligencia', 'respostas', 'aflita',
  'filho', 'preocupacao', 'responde', 'tranquilo', ['casa', 1], ['pai', 2], 'entendem', 'desce', 'nazare', 'obedece', 'guarda', 'coracao', 'crescendo', 'sabedoria', 'tamanho', 'graca', 'deus', 'pessoas']);

// ═════════ ELENCO ═════════ (Jesus menino de manto claro; Maria de azul com véu; José de castanho; mestres de capuz e barba; peregrinos e parentes variados)
const DEF = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', faixa: '#b5603c', cabelo: '#3a2418', estilo: 'curto' },
  maria: { pele: '#d6a47c', manto: '#2f6cb4', barra: '#e8e0cc', faixa: '#e8e0cc', cabelo: '#3a2418', estilo: 'longo', capuz: '#eaf0f4', cilios: true },
  jose: { pele: '#c8946a', manto: '#9a6a3e', barra: '#e6d2a4', faixa: '#4a3020', cabelo: '#3a2416', estilo: 'curto', barba: '#3a2416' },
  m1: { pele: '#d9a87e', manto: '#5a4a7a', barra: '#e0c070', faixa: '#e0c070', cabelo: '#d8d0c4', estilo: 'curto', barba: '#d8d0c4', capuz: '#c8b48c', rugas: true },
  m2: { pele: '#c08e66', manto: '#3f6a5a', barra: '#e0c070', faixa: '#c8a050', cabelo: '#4a3a30', estilo: 'curto', barba: '#5a4a3a', capuz: '#e0d6b8' },
  m3: { pele: '#dcae88', manto: '#8a4a3a', barra: '#e8d49a', faixa: '#e8d49a', cabelo: '#9a8a7a', estilo: 'curto', barba: '#a89a8a', capuz: '#d8c8a0', rugas: true },
  pg1: { pele: '#d0a078', manto: '#c87a3a', faixa: '#6a3a20', cabelo: '#2a1a12', estilo: 'curto', barba: '#2a1a12' },
  pg2: { pele: '#e0b490', manto: '#a84a6a', faixa: '#e8d8b0', cabelo: '#4a2a1a', estilo: 'longo', capuz: '#e8d0b8', cilios: true },
  pg3: { pele: '#a8744c', manto: '#4a7a9a', faixa: '#e0c070', cabelo: '#1a1210', estilo: 'curto' },
  pg4: { pele: '#dcae88', manto: '#7a8a3a', faixa: '#5a3a20', cabelo: '#d8d0c4', estilo: 'curto', barba: '#d8d0c4', rugas: true },
  pg5: { pele: '#c99a72', manto: '#d8a030', faixa: '#7a4a20', cabelo: '#3a2418', estilo: 'longo', capuz: '#f0e0c0', cilios: true },
  pg6: { pele: '#e2b98f', manto: '#6a3a8a', faixa: '#e8d8b0', cabelo: '#2a1a12', estilo: 'curto', barba: '#2a1a12' },
  gar: { pele: '#c08a5c', manto: '#c23a3a', faixa: '#f4d480', cabelo: '#2a1a12', estilo: 'curto' },
  men: { pele: '#e0b088', manto: '#e0a0b8', faixa: '#f4e8d0', cabelo: '#3a2014', estilo: 'longo', cilios: true },
};
elenco(DEF, { jesus: 2.4, maria: 2.4, jose: 2.4, m1: 2.2, m2: 2.2, m3: 2.2, pg1: 1.8, pg2: 1.8, pg3: 1.8, pg4: 1.8, pg5: 1.8, pg6: 1.8, gar: 1.6, men: 1.6 });
M.cartoesNoMundo();
const ESC = { jesus: .88, gar: .66, men: .64 };
let L;
const G = (k, x, z, p = {}, y = 0) => { if (ESC[k]) S.esc[k] = ESC[k]; pessoa(k, x, z, { e: 'serenoN', blink: B(S.t, k.length * 7 + x * 3), look: 0, semSombra: true, ...SOLTO_O, ...p }, L, y); M.contatoEm(x, y, z, .95 * (ESC[k] || 1) * (p.ajoelhado ? 1.15 : 1), .6 * (ESC[k] || 1)); };

// ═════════ PEÇAS NOVAS (só desta história) ═════════
const arbusto3 = (g, x, z, s = 1, y = 0, i = 1, cor = '#6a7a3a') => { for (let k = 0; k < 4; k++) { const geo = new THREE.IcosahedronGeometry(.34 + .14 * rnd(k + i), 2), p = geo.attributes.position;
  for (let q = 0; q < p.count; q++) { const a = p.getX(q), b = p.getY(q), c = p.getZ(q), f = .75 + .5 * M.fbm(a * 3 + k * 7 + i, b * 3 + c * 2 + 30, 2); p.setXYZ(q, a * f, b * f * .8, c * f); } geo.computeVertexNormals();
  poe3(g, geo, mat('liso', k % 2 ? cor : '#7e8a44', { flatShading: true }), x + Math.cos(k * 2.1 + i) * .3 * s, y + .22 * s, z + Math.sin(k * 2.1 + i) * .28 * s, { s }); } };
const muroPedra = (g, x, y, z, w, h = .7, d = .55, r = 0) => poe3(g, bloco(w, h, d, .06), mat('blocos', '#cdb48a'), x, y, z, { r: [0, r, 0] });

// ═════════ LUGARES ═════════
// — ESTRADA de Jerusalém: caminho de terra subindo para a direita, oliveiras, muros de pedra, arbustos em primeiro plano, a cidade e o templo dourado ao longe na névoa —
const rampa = x => .11 * x;                                           // a estrada sobe para a direita
const alto = (x, z) => { const a = Math.abs(z) - 2.6, ru = M.fbm(x * .15 + 7, z * .15 + 3, 3) - .45, nz = -z - 2.6;
  const lado = z < 0 ? 3.2 * sm(clamp(nz / 15)) + Math.max(0, nz - 15) * .05 : -Math.max(0, z - 2.6) * .1;
  return rampa(x) + lado + (a > 0 ? ru * 1.1 * sm(a / 5) : 0); };
const estrada = M.lugar('estrada');
{ const g = estrada;
  M.terreno(130, 150, 200, 230, (x, z) => alto(x, z + 20), mat('estuque', '#b49a5c', { metros: 2.2, bumpScale: 6 }), g, 1).position.z = 20;
  { const ft = M.terreno(100, 5.8, 220, 14, (x, z) => rampa(x) + .02 - .05 * Math.pow(Math.abs(z) / 2.9, 3) + .025 * Math.sin(x * 1.7) * Math.cos(z * 2.2), mat('areia', '#d8bc8e', { metros: 1.8, bumpScale: 10 }), g, 1); ft.position.z = 0; ft.castShadow = false; }
  for (const s of [-.62, .62]) poe3(g, bloco(100, .004, .12, .001), mat('liso', '#a88a5c'), 0, rampa(0) + .03, s, { sombra: false });
  for (const [x, z, s, i] of [[-9, -5.2, 1.1, 1], [-3.5, -6.6, .9, 2], [3.6, -5.6, 1.05, 3], [10, -6.4, 1.15, 4], [16, -5.4, .9, 5], [-14.5, -5.9, 1, 6], [23, -6.2, 1.1, 10], [-21, -6.6, 1.0, 11], [30, -5.8, 1.2, 12], [-30, -5.9, 1.1, 13]]) M.oliveira3(g, x, z, s, alto(x, z), i);
  for (let k = 0; k < 40; k++) { const x = -34 + k * 1.75 + rnd(k) * 1.4, z = -4.2 - rnd(k * 3) * 2.6; arbusto3(g, x, z, .9 + rnd(k * 7) * .7, alto(x, z) - .05, k, k % 3 ? '#6a7a3a' : '#8a8a48'); }
  for (let k = 0; k < 70; k++) { const x = -36 + k * 1.02 + rnd(k * 11) * .9, z = 3.1 + rnd(k * 5) * 2.2, f = k % 5; if (f < 3) arbusto3(g, x, z, .38 + rnd(k) * .3, alto(x, z) - .04, k + 40, f ? '#6a7a3a' : '#9a9650'); else M.pedra3(g, x, z, .12 + rnd(k * 3) * .2, alto(x, z) - .05, '#b8a07a', k); }   // o primeiro plano: arbustos baixos e pedras junto à câmera
  for (let k = 0; k < 160; k++) { const x = -46 + k * .58 + rnd(k * 13) * .5, z = -2.4 + rnd(k * 17) * 4.8; if (z > -.45 && z < .95) continue; M.pedra3(g, x, z, .05 + rnd(k * 19) * .09, rampa(x) + .02, ['#a89068', '#c0a67c', '#8c7654'][k % 3], k + 100); }   // seixos no caminho (fora da faixa onde as pessoas pisam: OBJETO)
  for (let k = 0; k < 9; k++) { const x = -26 + k * 6.6, z = -3.4 - rnd(k) * .5, w = 2.2 + rnd(k * 3) * 1.4; muroPedra(g, x, alto(x, z) - .05, z, w, .55 + rnd(k * 5) * .3, .5, (rnd(k * 9) - .5) * .25); }
  for (const [x, z, s, i] of [[-7.5, 3.9, .5, 1], [-1.2, 4.2, .35, 2], [5.8, 4.4, .45, 3], [11, 3.8, .6, 4], [-12.5, 4.3, .4, 5], [18, 4.1, .5, 6], [-20, 4, .55, 7]]) M.pedra3(g, x, z, s, alto(x, z) - .05, '#b8a07a', i);
  // morro da cidade: Jerusalém no alto, ao fundo à direita, na névoa (colina com blocos de casas e o templo de cúpula dourada)
  const C = new THREE.Group(); C.position.set(34, 0, 24); g.add(C);
  const mo = (x, z) => 17 * Math.exp(-(((x - 18) / 30) ** 2 + ((z + 96) / 26) ** 2));
  M.terreno(130, 80, 90, 56, (x, z) => mo(x + 18, z - 96) - 2 + M.fbm(x * .12 + 5, z * .12, 3) * 2.4, mat('estuque', '#b89a64', { metros: 6 }), C, 1).position.set(18, 0, -96);
  const pd = mat('blocos', '#ecd2a0'), pd2 = mat('blocos', '#e0c08a');
  for (let k = 0; k < 40; k++) { const f = k % 5, x = -2 + (Math.floor(k / 5)) * 5.4 + (f % 2) * 2 + rnd(k) * 1.5, z = -78 - f * 6.2, w = 3.8 + rnd(k * 3) * 2.4, h = 3.4 + rnd(k * 5) * 3, y = mo(x, z) - 2.2; M.casa3(C, x, z, w, h, 4.2, { y, cor: ['#ecd6ae', '#e4c89a', '#f2dfb8', '#dcbc8c'][k % 4], i: k + 3, acesa: false, lados: false, cupula: k % 4 === 1 });
    poe3(C, bloco(w + .4, 4, 4.8, .05), pd2, x, y - 4, z, { sombra: false }); }
  poe3(C, bloco(30, 11, 12, .1), pd, 20, mo(20, -100) - 4, -100); poe3(C, bloco(15, 9, 8, .1), mat('blocos', '#f6ead0'), 20, mo(20, -100) + 7, -100); poe3(C, bloco(16, .8, 9, .08), M.ouro(), 20, mo(20, -100) + 16, -100);
  for (let k = 0; k < 7; k++) poe3(C, new THREE.ConeGeometry(.3, 1.2, 12), M.ouro(), 13.5 + k * 2.1, mo(20, -100) + 16.8, -96, {});
  for (const [x, z, r, h, i] of [[-70, -110, 56, 22, 1], [100, -120, 60, 28, 2], [-30, -140, 70, 30, 3]]) M.colina(g, x, z, r, h, '#b09468', i); }
// caravana ao fundo da estrada (dois camelos que andam)
const caravana = new THREE.Group(); scene.add(caravana); caravana.visible = false; S.resets.push(() => { caravana.visible = false; });
const cam2 = [M.camelo(caravana, '#c8965a', '#8a2438', '#e0a838'), M.camelo(caravana, '#b8824e', '#24508a', '#e8d8b0')];
const camelos = (Ls) => { caravana.visible = true; cam2.forEach((c, i) => { const l = Ls[i]; c.visible = !!l; if (l) { c.em(l[0], l[1], l[2], l[3]); c.anda(l[4] || i, l[5] || 0); } }); };

// listas para as regras próprias (ARESTA: colunas e postes verticais; LUZ: chamas e janelas acesas)
const ARESTAS = {}, LUZES = {};
const reg = (lugar, a) => (ARESTAS[lugar] ||= []).push(a), regL = (lugar, a) => (LUZES[lugar] ||= []).push(a);
const colReg = (lugar, g, x, z, h, r, cor = '#e8d4aa') => { M.coluna3(g, x, z, h, r, cor); reg(lugar, { x, z, y0: 0, y1: h, r: r * 1.3, nome: `coluna ${x.toFixed(1)},${z.toFixed(1)}` }); };
const BAND = ['#c8442e', '#e8b830', '#2f6cb4', '#3f8a5a', '#e8e0cc', '#a8408a'];
function bandeirolas(g, x0, x1, y, z, sag = .5) { const n = Math.floor(Math.abs(x1 - x0) / .75); poe3(g, new THREE.CylinderGeometry(.012, .012, Math.abs(x1 - x0), 6), mat('liso', '#5a3a20'), (x0 + x1) / 2, y - sag * .5, z, { r: [0, 0, Math.PI / 2], sombra: false });
  for (let i = 0; i < n; i++) { const u = (i + .5) / n, yy = y - sag * (1 - Math.pow(2 * u - 1, 2)) - sag * .05; poe3(g, new THREE.ConeGeometry(.15, .34, 3), mat('liso', BAND[i % 6], { roughness: .8, side: THREE.DoubleSide }), lerp(x0, x1, u), yy - .2, z, { r: [0, i * .3, Math.PI], s: [1, 1, .25] }); } }

// — PÁTIO DO TEMPLO em dia de festa: lajes claras, o santuário dourado ao fundo, pórticos de colunas, toldos e bandeirolas —
const templo = M.lugar('templo');
{ const g = templo, pe = mat('blocos', '#efdcb4'), pe2 = mat('blocos', '#e2c896'), laje = mat('lajes', '#e8d6b0', { metros: 2.0, bumpScale: 9 });
  poe3(g, bloco(46, .3, 66, .02), laje, 0, -.3, -9);
  for (let k = -12; k <= 12; k++) poe3(g, bloco(.09, .012, 66, .002), mat('liso', '#9a7a42'), k * 1.8, .004, -9, { sombra: false });
  for (let k = 0; k < 28; k++) poe3(g, bloco(46, .012, .09, .002), mat('liso', '#9a7a42'), 0, .004, 20 - k * 2.4, { sombra: false });
  for (const [x, z, w, d, c, r] of [[-3.2, 1.8, 1.8, 1.2, '#a8402e', .1], [2.6, 2.6, 2.0, 1.3, '#2f5f9a', -.15], [0, 3.8, 1.6, 1.1, '#c8982e', .05], [-1.2, -.3, 1.6, 1.0, '#3a7a54', .12], [3.8, .2, 1.4, 1.0, '#8a3a7a', -.1], [-4.6, 3.2, 1.3, .9, '#c8642e', .2], [1.2, 5.2, 1.7, 1.1, '#2f8a8a', -.08]]) poe3(g, bloco(w, .02, d, .008), mat('tapete', '#ffffff', { metros: .6 }), x, 0, z, { r: [0, r, 0], sombra: false });
  M.terreno(240, 170, 60, 44, (x, z) => -.4 + M.fbm(x * .05 + 9, z * .05 + 4, 3) * 2.2 * clamp((Math.hypot(x, z - 40) - 34) / 40), mat('estuque', '#c8aa76', { metros: 6 }), g, 1).position.set(0, 0, -50);
  // santuário: muralha com o portal em arco, o segundo piso, o friso dourado
  poe3(g, parede(32, 13, 2.8, [{ x: 0, y: 0, w: 7, h: 9.2, arco: true }], .08), pe, 0, 0, -27);
  poe3(g, bloco(9, 10.5, .5, .05), mat('blocos', '#c8a878'), 0, 0, -31); M.cortina(g, 0, 0, -30.2, 7.4, 9.6, '#4a3f86', 0, 14);   // o véu do santuário (azul-púrpura) no portal
  poe3(g, bloco(21, 5, 7, .08), pe2, 0, 13, -30); poe3(g, bloco(23, .8, 8, .06), M.ouro(), 0, 18, -30); poe3(g, bloco(34, .6, 3.4, .05), M.ouro(), 0, 12.6, -27.2);
  for (let k = 0; k < 11; k++) poe3(g, new THREE.ConeGeometry(.3, 1.3, 12), M.ouro(), -10 + k * 2, 18.8, -27.6);
  for (const s of [-1, 1]) { colReg('templo', g, s * 4.9, -25.7, 9.6, .62); poe3(g, bloco(3, 9, 3, .06), pe2, s * 11, 0, -27); poe3(g, bloco(3.4, .9, 3.4, .05), M.ouro(), s * 11, 9, -27); }
  for (let k = 0; k < 4; k++) poe3(g, bloco(18 - k * 1.6, (k + 1) * .17, 1.0, .03), pe2, 0, 0, -24 - k * .9 - .3);
  // o segundo muro do pátio, com o grande arco aberto para o santuário: dá camadas (primeiro plano, gente, muro, santuário dourado)
  poe3(g, parede(40, 7.6, 1.6, [{ x: 0, y: 0, w: 8, h: 6.2, arco: true }], .07), pe, 0, 0, -12.5); poe3(g, bloco(41, .7, 2.2, .05), pe2, 0, 7.5, -12.9);
  for (const s of [-1, 1]) { colReg('templo', g, s * 5.6, -11.2, 7.2, .5, '#ecd8ae'); colReg('templo', g, s * 11, -11.2, 7.2, .5, '#ecd8ae'); }
  for (let k = 0; k < 14; k++) poe3(g, bloco(1.1, .8, .9, .05), pe, -19 + k * 2.9, 8.2, -12.9);
  // pórticos laterais
  for (const s of [-1, 1]) { for (let z = -21; z <= 9; z += 4.6) colReg('templo', g, s * 11.2, z, 6.6, .46);
    poe3(g, bloco(5.6, .55, 33, .05), mat('madeira', '#7a4e2c'), s * 12.7, 6.6, -6); poe3(g, bloco(.55, .5, 33, .04), pe2, s * 10.5, 7.1, -6);
    poe3(g, parede(33, 8.4, .8, [-21, -15, -9, -3, 3, 9].map(x => ({ x: x - 6 + 6, y: 3.1, w: 1.5, h: 3, arco: true })), .05), pe, s * 15, 0, -6, { r: [0, -s * Math.PI / 2, 0] });
    for (let k = 0; k < 7; k++) poe3(g, bloco(.2, .45, .5, .03), pe2, s * 10.6, 6.6 - .5, -22 + k * 4.6 + 2.3, {}); }
  M.toldo(g, -12.3, 3.3, -3, 3.4, 2.2, '#c8442e', '#f0e2c4', Math.PI / 2); M.toldo(g, 12.3, 3.3, -13, 3.4, 2.2, '#2f6cb4', '#f0e2c4', -Math.PI / 2); M.toldo(g, -12.3, 3.3, -15, 3.4, 2.2, '#e8b830', '#f0e2c4', Math.PI / 2);
  for (const [z, y] of [[-14, 6.4], [-3, 6.6], [7, 6.5]]) bandeirolas(g, -10.6, 10.6, y, z, .7);
  for (const [x, z] of [[-3.7, -21.4], [3.7, -21.4]]) { M.braseiro(g, x, z, 1.2); regL('templo', { P: V3(x, 1.2, z), nome: 'braseiro', quando: () => true }); }
  M.palma3(g, -9.2, 3.5, 6, 0, 1); M.palma3(g, 9.4, -6.5, 6.6, 0, 3); M.palma3(g, -9.6, -17, 6.2, 0, 5);
  for (const [x, z, s, c] of [[-8.2, 1.6, 1.1, '#b8683c'], [8.4, 3.0, .9, '#c88850'], [-8.6, -9.0, 1, '#a8583a'], [8.2, -17, 1.1, '#b8683c'], [-6.6, -22, .8, '#c07848']]) M.vaso(g, x, z, s, c);
  M.caixote(g, 8.4, -9.4, .9, .55, .6, .3); M.saco(g, 8.9, -8.6, 1.1); M.saco(g, -8.7, -3.6, 1);
  poe3(g, M.torno([[0, 0], [1.3, 0], [1.4, .1], [1.2, .75], [1.05, .85], [0, .8]], 40), mat('blocos', '#d8c090'), -5.6, 0, -13.5);   // bacia de água
  for (const [x, z, r, h, i] of [[-70, -90, 56, 20, 1], [80, -96, 60, 24, 2]]) M.colina(g, x, z, r, h, '#bc9a6c', i); }

// tapete escuro de lã (índigo com faixas ocre e vinho e losangos creme): textura feita aqui, não a da lib
const TAP_ESC = (() => { const n = 512, c = canvas(n, n), g = c.getContext('2d'), bb = canvas(n, n), gb = bb.getContext('2d');
  g.fillStyle = '#5c1c2c'; g.fillRect(0, 0, n, n); g.fillStyle = '#b8862e'; g.fillRect(0, 18, n, 10); g.fillRect(0, n - 28, n, 10); g.fillStyle = '#6a2232'; g.fillRect(0, 36, n, 18); g.fillRect(0, n - 54, n, 18);
  for (const x of [n / 4, 3 * n / 4]) { const y = n / 2; g.fillStyle = '#b8862e'; g.beginPath(); g.moveTo(x, y - 110); g.lineTo(x + 80, y); g.lineTo(x, y + 110); g.lineTo(x - 80, y); g.fill(); g.fillStyle = '#a07a4a'; g.beginPath(); g.moveTo(x, y - 60); g.lineTo(x + 44, y); g.lineTo(x, y + 60); g.lineTo(x - 44, y); g.fill(); g.fillStyle = '#6a2232'; g.beginPath(); g.arc(x, y, 16, 0, 6.283); g.fill(); }
  gb.fillStyle = '#808080'; gb.fillRect(0, 0, n, n); gb.fillStyle = 'rgba(0,0,0,.4)'; for (let i = 0; i < n; i += 4) { gb.fillRect(0, i, n, 2); gb.fillRect(i, 0, 1, n); }
  const mk = (cv, srgb) => { const t = new THREE.CanvasTexture(cv); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 16; t.repeat.set(1 / 1.1, 1 / 1.1); return t; };
  return new THREE.MeshStandardMaterial({ map: mk(c, true), bumpMap: mk(bb, false), bumpScale: 3, roughness: .95, metalness: 0 }); })();
// — PÓRTICO DOS MESTRES: salão de colunas com o estrado de pedra no meio, bancos em arco, rolos nas prateleiras, arcos abertos para o jardim —
let BANCO_M = null;                                               // o assento de pedra do pórtico (as regras ASSENTO e SENTA leem a malha)
const ZF = -2.045, ZJ = -2.00, ZM = -2.015;                       // frente do assento; cartão de Jesus sentado; cartões dos mestres (4,5 cm e 3 cm à frente da beira: SENTA e OBJETO)
const portico = M.lugar('portico');
{ const g = portico, pw = mat('blocos', '#e6b878'), pl = mat('lajes', '#d6b98a', { metros: 3 }), pc = mat('estuque', '#efd2a0');
  poe3(g, bloco(20, .2, 28, .02), pl, 0, -.2, -3);
  for (let k = -5; k <= 5; k++) poe3(g, bloco(.05, .006, 28, .001), mat('liso', '#a88a52'), k * 1.8, 0, -3, { sombra: false });
  for (let k = 0; k < 12; k++) poe3(g, bloco(20, .006, .05, .001), mat('liso', '#a88a52'), 0, 0, 10 - k * 2.4, { sombra: false });
  for (const [x, z, w, d, c, r] of [[-3.0, 2.4, 1.7, 1.1, 0, .1], [2.8, 3.2, 1.9, 1.2, 0, -.12], [0, 4.6, 1.5, 1.0, 0, .04], [-1.4, 1.0, 1.5, 1.0, 0, .2]]) poe3(g, bloco(w, .02, d, .008), mat('tapete', '#ffffff', { metros: .6 }), x, 0, z, { r: [0, r, 0], sombra: false });
  M.terreno(120, 80, 60, 40, (x, z) => -.35 + (M.fbm(x * .06 + 2, z * .06 + 8, 3) - .35) * 2.5 * clamp((Math.hypot(x, z - 47) - 22) / 30), mat('estuque', '#b49a5c', { metros: 3, bumpScale: 6 }), g, 1).position.set(0, 0, -50);
  poe3(g, parede(20, 9, 1.1, [-6.4, 6.4].map(x => ({ x, y: 0, w: 2.8, h: 3.7, arco: true })), .06), pw, 0, 0, -13);
  for (const s of [-1, 1]) poe3(g, parede(28, 9, 1.1, [-9, -3, 3, 9].map(x => ({ x, y: 3.4, w: 1.3, h: 2.6, arco: true })), .06), pw, s * 10, 0, -3, { r: [0, -s * Math.PI / 2, 0] });
  for (const [x, z] of [[-5.2, -9], [5.2, -9], [-5.6, -4], [5.6, -4], [-5.8, 1.5], [5.8, 1.5]]) colReg('portico', g, x, z, 8.4, .46, '#ecd8ae');
  for (let z = -10; z < 12; z += 3.2) poe3(g, bloco(20, .42, .55, .04), mat('madeira', '#6a4426'), 0, 8.6, z);
  for (const s of [-1, 1]) { poe3(g, bloco(.5, 2.6, 5.4, .04), mat('madeira', '#7a5230'), s * 9.4, .3, -6); for (let k = 0; k < 11; k++) poe3(g, new THREE.CylinderGeometry(.09, .09, .9, 12), mat('pano', ['#efe4c8', '#e6d4a8', '#dccaa0'][k % 3]), s * 9.2, .62 + (k % 3) * .78, -8 + (k * 5 % 11) * .44, { r: [Math.PI / 2, 0, 0], sombra: false }); }
  // o estrado: lajes no topo na escala do piso (o UV da tampa do cilindro vai de 0 a 1 no diâmetro: metros .3 = lajes de ~0,33 m) e uma fiada de blocos na borda
  { const bl = mat('blocos', '#d2b07e'), lado = bl.clone(); lado.map = bl.map.clone(); lado.bumpMap = bl.bumpMap.clone(); for (const tx of [lado.map, lado.bumpMap]) { tx.repeat.set(7, .125); tx.needsUpdate = true; }
    const topo = mat('lajes', '#dcb682', { metros: .3, bumpScale: 9 }); poe3(g, new THREE.CylinderGeometry(2.7, 2.85, .22, 64), [lado, topo, topo], 0, .11, -1.6); } poe3(g, bloco(3.4, .02, 2.6, .005), mat('tapete', '#ffffff', { metros: .45, bumpScale: 9 }), 0, .222, -1.2, { sombra: false });
  for (const [x, z, w, d, r] of [[0, 3.6, 7.5, 4.6, .03], [-3.6, 7.2, 4.2, 3.0, -.08], [3.8, 6.6, 4.4, 3.2, .1], [-5.2, 0.8, 3.0, 3.6, .05], [5.4, 1.6, 3.0, 3.4, -.06], [0, 9.2, 6.0, 2.6, 0]]) poe3(g, bloco(w, .02, d, .008), mat('tapete', '#ffffff', { metros: .6 }), x, 0, z, { r: [0, r, 0], sombra: false });   // tapetes de primeiro plano
  // juntas largas no piso (textura e linhas de fuga na parte de baixo do quadro)
  for (let k = -5; k <= 5; k++) poe3(g, bloco(.07, .012, 22, .002), mat('liso', '#7a5e3a'), k * 1.8 + .9, .004, 0, { sombra: false });
  for (let k = 0; k < 11; k++) poe3(g, bloco(20, .012, .07, .002), mat('liso', '#7a5e3a'), 0, .004, 9 - k * 2.4, { sombra: false });
  for (const [x, z, r] of [[-2.9, 2.6, .2], [3.0, 2.2, -.25], [-1.6, 4.4, -.1], [1.7, 4.8, .15]]) { poe3(g, bloco(.9, .3, .55, .05), mat('blocos', '#d6bc8c'), x, 0, z, { r: [0, r, 0] }); M.vaso(g, x, z, .6, '#b8683c', .3); }
  // atrás do banco: tapete escuro no estrado (segmento do círculo, atrás do tapete vermelho) e outro no piso, depois do estrado; e a cortina azul na parede do fundo.
  // O fundo atrás das cabeças (câmera alta: o chão logo atrás do banco; câmera na altura dos olhos: a parede do fundo) fica mais escuro e calmo que os rostos (guia, regra 4)
  { const R0 = 2.6, y0 = .95, xa = Math.sqrt(R0 * R0 - y0 * y0), a0 = Math.acos(y0 / R0), sh = new THREE.Shape(); sh.moveTo(-xa, y0); sh.lineTo(xa, y0); sh.absarc(0, 0, R0, Math.PI / 2 - a0, Math.PI / 2 + a0, false);
    const geo = new THREE.ExtrudeGeometry(sh, { depth: .02, bevelEnabled: false, curveSegments: 48 }); geo.rotateX(-Math.PI / 2); poe3(g, geo, TAP_ESC, 0, .222, -1.6, { sombra: false }); }
  poe3(g, bloco(6.2, .02, 3.2, .005), TAP_ESC, 0, 0, -6.2, { sombra: false });
  M.cortina(g, 0, .02, -12.72, 9, 5.3, '#9a3040', 0, 18); poe3(g, new THREE.CylinderGeometry(.06, .06, 9.4, 10), mat('madeira', '#5a3a22'), 0, 5.42, -12.66, { r: [0, 0, Math.PI / 2] });
  // o banco de pedra: a beira do assento (z −2,045, topo 0,66) fica logo atrás do plano de quem senta (Jesus em −2,00, mestres em −2,015), na altura do quadril: o corpo senta NA beira, sem ficar no ar (SENTA).
  // Quina viva (chanfro 2 cm) para a beira não recuar. O cartão girado não entra no banco porque as câmeras de quem senta giram pouco (OBJETO; ver planos 16–20).
  BANCO_M = poe3(g, bloco(4.0, .44, .55, .02), mat('blocos', '#e0c898'), 0, .22, ZF - .275); window._BANCO = BANCO_M;
  poe3(g, bloco(.5, .66, .55, .04), mat('blocos', '#d8bf92'), -2.25, .22, ZF - .275); poe3(g, bloco(.5, .66, .55, .04), mat('blocos', '#d8bf92'), 2.25, .22, ZF - .275);
  for (const [x, z] of [[-3.4, -9.5], [3.4, -9.5]]) { poe3(g, new THREE.CylinderGeometry(.008, .008, 2.2, 5), mat('liso', '#3a2a20'), x, 7.3, z, { sombra: false }); poe3(g, M.torno([[0, 0], [.14, .02], [.21, .1], [.14, .17], [0, .15]], 20), mat('liso', '#a8703a', { metalness: .6, roughness: .4 }), x, 5.1, z); M.chama(g, x, 5.26, z, .34); regL('portico', { P: V3(x, 5.3, z), nome: 'lamparina', quando: () => true }); }
  for (const [x, z, s, c] of [[-8.2, 4.6, 1.1, '#b8683c'], [8.4, 5.4, .9, '#c88850'], [8.3, -11.4, 1.2, '#a8583a']]) M.vaso(g, x, z, s, c);
  M.terreno(120, 80, 60, 40, (x, z) => -.35 + (M.fbm(x * .06 + 2, z * .06 + 8, 3) - .35) * 2.5 * clamp((Math.hypot(x, z + 53) - 22) / 30), mat('estuque', '#b49a5c', { metros: 3, bumpScale: 6 }), g, 1).position.set(0, 0, 50); for (const [x, z, s, i] of [[-9, 14, 1.1, 1], [8, 16, 1.2, 2], [-3, 22, 1.3, 3], [14, 24, 1.1, 5]]) M.oliveira3(g, x, z, s, -.2, i); M.palma3(g, -12, 8, 6.4, 0, 4); M.colina(g, 0, 70, 60, 18, '#bc9a6c', 6);
  M.oliveira3(g, -6, -20, 1.4, -.2, 2); M.oliveira3(g, 7, -22, 1.6, -.2, 4); M.palma3(g, 1, -24, 7, -.2, 2); for (const [x, z, r, h, i] of [[-50, -70, 50, 16, 3], [40, -76, 56, 20, 4]]) M.colina(g, x, z, r, h, '#bc9a6c', i); }

// — ACAMPAMENTO da caravana ao anoitecer: terreno ondulado entre oliveiras, tendas listradas, fogueira, camelos deitados, esteiras e sacos —
const camp = M.lugar('camp');
const chaoC = (x, z) => .5 * (M.fbm(x * .12 + 20, z * .12 + 11, 3) - .45) * clamp((Math.hypot(x, z - 1) - 6) / 8) + .06 * Math.sin(x * .9) * Math.cos(z * .7) * .0;
{ const g = camp;
  M.terreno(130, 110, 150, 130, (x, z) => chaoC(x, z - 25), mat('areia', '#c8a26a', { metros: 3, bumpScale: 9 }), g, 1).position.z = -25;
  const tenda = (x, z, r, c1, c2, s) => { const T = new THREE.Group(); T.position.set(x, .02, z); T.rotation.y = r; T.scale.setScalar(s); g.add(T); const n = 40, geo = new THREE.PlaneGeometry(1, 1, n, 16), p = geo.attributes.position, C = new Float32Array(p.count * 3), a = new THREE.Color(c1), b = new THREE.Color(c2);
    for (let i = 0; i < p.count; i++) { const u = p.getX(i) + .5, v = p.getY(i) + .5, ang = lerp(.42, Math.PI * 2 - .42, u) + Math.PI / 2, Rr = lerp(2.6, .12, Math.pow(v, .95)) * (1 + .05 * Math.cos(ang * 8) * (1 - v)); p.setXYZ(i, Math.cos(ang) * Rr, v * 2.7, Math.sin(ang) * Rr); const c = Math.floor(u * 8) % 2 ? a : b; C.set([c.r, c.g, c.b], i * 3); }
    geo.setAttribute('color', new THREE.BufferAttribute(C, 3)); geo.computeVertexNormals(); poe3(T, geo, mat('pano', '#ffffff', { side: THREE.DoubleSide, vertexColors: true })); poe3(T, new THREE.CylinderGeometry(.045, .06, 3.5, 10), mat('madeira', '#7a5230'), 0, 1.75, 0); poe3(T, new THREE.SphereGeometry(.09, 16, 12), M.ouro(), 0, 3.5, 0); };
  tenda(-6.2, -5.6, .5, '#7a4a2a', '#e2c690', 1.2); tenda(6.4, -6.4, -.5, '#5a3a6a', '#d8c8a8', 1.15); tenda(-1.2, -9.2, .1, '#3f7a5a', '#f0dcb4', 1.0); tenda(12, -2, -1.1, '#c88a30', '#f0dcb4', 1.1);
  // fogueira: anel de pedras, achas em pé, chama
  for (let k = 0; k < 9; k++) M.pedra3(g, Math.cos(k * .7) * .66, -3.1 + Math.sin(k * .7) * .52, .17, .1, '#7a6a5e', k); for (let k = 0; k < 5; k++) poe3(g, new THREE.CylinderGeometry(.06, .07, .85, 9), mat('madeira', '#5a3820'), Math.cos(k * 1.25) * .16, .3, -3.1 + Math.sin(k * 1.25) * .16, { r: [Math.sin(k * 1.25) * 1.0, 0, -Math.cos(k * 1.25) * 1.0] });
  M.chama(g, 0, .2, -3.1, 1.0); regL('camp', { P: V3(0, .5, -3.1), nome: 'fogueira', quando: () => true });
  for (const [x, z, r, c] of [[-2.2, -2.1, .4, '#8a2438'], [2.1, -2.0, -.4, '#24508a'], [0, -5.4, .05, '#3a7a5a'], [-3.6, -4.4, .6, '#c88a30']]) poe3(g, bloco(1.3, .09, 1.1, .03), mat('pano', c), x, .09, z, { r: [0, r, 0] });
  for (const [x, z, r] of [[-3.0, -3.2, .4], [2.9, -3.4, -.3], [.2, -.9, 0]]) poe3(g, new THREE.CylinderGeometry(.2, .22, 1.3, 14), mat('madeira', '#6a4a2a'), x, .22, z, { r: [0, 0, Math.PI / 2 + .1], s: 1 }).rotation.y = r;   // toras para sentar
  M.caixote(g, 3.9, -4.4, .8, .5, .5, .4); M.saco(g, -4.1, -5.2, .9); M.saco(g, 4.4, -5.2, 1.1); M.vaso(g, 3.2, -1.3, .7, '#b8683c'); M.vaso(g, -5.4, -1.8, .8, '#c88850');
  for (const [x, z, s, i] of [[-13, -2, 1.1, 1], [14, -8, 1.2, 2], [-9, -13, 1.2, 3], [3, -16, 1.3, 4], [-16, -9, 1, 5], [18, -2, 1, 6]]) M.oliveira3(g, x, z, s, chaoC(x, z), i);
  for (let k = 0; k < 9; k++) { const x = -14 + k * 3.6, z = -11 - rnd(k) * 5; arbusto3(g, x, z, 1.1, chaoC(x, z) - .05, k + 3, '#5a6a3a'); }
  for (const [x, z, r, h, i] of [[-60, -60, 50, 18, 1], [50, -70, 58, 22, 2], [0, -90, 70, 20, 3]]) M.colina(g, x, z, r, h, '#7a6a68', i);
  poe3(g, new THREE.CylinderGeometry(.05, .06, 1.8, 8), mat('madeira', '#6a4a2a'), 4.9, .9, 1.4); }
const campCam = [M.camelo(scene, '#c8965a', '#8a2438', '#e0a838'), M.camelo(scene, '#b8824e', '#24508a', '#e8d8b0')];
campCam.forEach(c => { c.visible = false; }); S.resets.push(() => campCam.forEach(c => { c.visible = false; }));
const camposC = (a, b) => { [[campCam[0], a], [campCam[1], b]].forEach(([c, l]) => { c.visible = !!l; if (l) { c.em(l[0], chaoC(l[0], l[2] + 0), l[2], l[3]); c.anda(0, 0); c.scale.setScalar(1); } }); };

// — PÁTIO DA CASA EM NAZARÉ: terra batida, a casa de adobe de Maria, a oficina aberta de José com a bancada, a oliveira velha, o muro e o poste onde se marca a altura —
const naz = M.lugar('naz');
const chaoN = (x, z) => (M.fbm(x * .2 + 40, z * .2 + 5, 3) - .45) * .5 * clamp((Math.hypot(x, z - 2) - 7) / 10) + (z < -6 ? (-z - 6) * .12 : 0);
const TESTE_OBJ = new THREE.Group(); naz.add(TESTE_OBJ); M.saco(TESTE_OBJ, 2.6, -3.4, 1); const TESTE_CX = poe3(naz, new THREE.BoxGeometry(.3, .7, .3), mat('liso', '#808080'), 0, 0, 0, { sombra: false });
S.resets.push(() => { TESTE_OBJ.visible = false; TESTE_CX.visible = false; });
const pisoN = (x, z) => (x > -8 && x < 6 && z > -4.5 && z < 7.5 ? Math.max(.04, chaoN(x, z)) : chaoN(x, z));   // o pátio de lajes vai de y −0,01 a 0,04
{ const g = naz;
  M.terreno(120, 100, 130, 110, (x, z) => chaoN(x, z - 20), mat('estuque', '#b89868', { metros: 2.2, bumpScale: 7 }), g, 1).position.z = -20;
  poe3(g, bloco(14, .05, 12, .02), mat('lajes', '#cdb088', { metros: 1.9, bumpScale: 8 }), -1, -.01, 1.5, { sombra: false });
  M.casa3(g, -4.2, -6.2, 6.6, 3.9, 4.8, { cor: '#ecd6ae', i: 4, cupula: false, acesa: false, tipo: 'estuque', porta: true });
  poe3(g, bloco(2.2, .15, 1.2, .03), mat('blocos', '#c8b490'), -4.2 + (rnd(4) > .5 ? 1.58 : -1.58), 0, -3.4);
  // oficina de José: cobertura de vigas e palha aberta na frente, bancada, tábuas, serrote pendurado
  const of = new THREE.Group(); of.position.set(4.6, 0, -5.6); g.add(of);
  for (const [x, z] of [[-2.2, 1.6], [2.2, 1.6], [-2.2, -1.5], [2.2, -1.5]]) poe3(of, new THREE.CylinderGeometry(.11, .13, 3.1, 10), mat('madeira', '#6a4426'), x, 0, z);
  poe3(of, bloco(5.2, .14, 4.2, .03), mat('madeira', '#7a5230'), 0, 3.08, 0, { r: [0, 0, -.06] });
  for (let k = 0; k < 9; k++) poe3(of, new THREE.CylinderGeometry(.05, .05, 4.4, 6), mat('madeira', '#5a3820'), -2 + k * .5, 3.26, 0, { r: [Math.PI / 2, 0, 0], sombra: false });
  poe3(of, bloco(5.2, 3, .3, .04), mat('estuque', '#dcb888'), 0, 0, -1.75);
  poe3(of, bloco(2.6, .12, 1, .03), mat('madeira', '#8a5e38'), -.6, .92, -.9); for (const s of [-1, 1]) poe3(of, bloco(.14, .92, .8, .02), mat('madeira', '#6a4426'), -.6 + s * 1.15, 0, -.9);
  for (let k = 0; k < 5; k++) poe3(of, bloco(.28, .05, 2.2, .01), mat('madeira', k % 2 ? '#a8784a' : '#946438'), 1.8 + (k % 2) * .03, .05 + k * .052, 1.2, { r: [0, .12, 0] });
  poe3(of, bloco(.5, .05, 1.8, .01), mat('madeira', '#9a6a3c'), -1.7, 0, .9, { r: [0, -.3, 0] }); poe3(of, bloco(.7, .1, .06, .01), mat('liso', '#8a8a92', { metalness: .7, roughness: .4 }), -.6, 1.04, -1.3);
  M.oliveira3(g, -10.5, -1.2, 1.5, chaoN(-10.5, -1.2), 2); M.oliveira3(g, 11.6, 2.4, 1.1, chaoN(11.6, 2.4), 5); M.palma3(g, 1.4, -9.4, 6.4, 0, 3); M.palma3(g, -12.5, -8, 6, 0, 6);
  for (let k = 0; k < 8; k++) muroPedra(g, -12 + k * 3.2, chaoN(-12 + k * 3.2, 5.6) - .05, 5.6 + Math.sin(k) * .12, 2.8, .7, .5, Math.sin(k * 2) * .06);
  for (let k = 0; k < 4; k++) muroPedra(g, 14.5, chaoN(14.5, 4.4 - k * 3.2) - .05, 4.4 - k * 3.2, 2.8, .7, .5, Math.PI / 2 + Math.sin(k) * .06);
  for (const [x, z, s, c] of [[-1.5, -3.6, 1.2, '#b8683c'], [-7.8, -3.6, 1, '#c88850'], [-1.0, -3.2, .7, '#a8583a'], [7.9, -2.6, .9, '#b8683c']]) M.vaso(g, x, z, s, c, chaoN(x, z));
  M.saco(g, .9, -3.7, 1); M.caixote(g, 1.8, -3.5, .8, .5, .6, .2);   // o saco fica longe do caminho de Jesus no plano 29 (ele anda de x 2,9 a 3,7 em z −3,4)
  poe3(g, new THREE.PlaneGeometry(1.2, 1.25), mat('liso', '#1c1410'), -4.36, 1.62, -3.78, { sombra: false }); poe3(g, bloco(1.45, .14, .22, .03), mat('madeira', '#6a4426'), -4.36, 2.24, -3.72); poe3(g, bloco(1.4, .1, .26, .03), mat('madeira', '#6a4426'), -4.36, .9, -3.7);   // janela de postigo aberto (escura) na frente da casa: fundo atrás da cabeça de pg1 no plano 33
  for (const [x, z, s, i] of [[-9, 1.6, .9, 1], [8.8, 3.6, .8, 2], [-1.6, 4.4, .7, 3], [12, -6, 1, 4], [-13, 3, 1, 5]]) arbusto3(g, x, z, s, chaoN(x, z) - .04, i, '#7a8a3c');
  poe3(g, new THREE.CylinderGeometry(.07, .09, 1.9, 10), mat('madeira', '#8a5e38'), -1.55, .95, 1.5); for (let k = 0; k < 6; k++) poe3(g, bloco(.28, .03, .06, .005), mat('liso', '#3a2414'), -1.55, .35 + k * .27, 1.5 + .09, { sombra: false });
  for (const [x, z, r, h, i] of [[-60, -70, 50, 16, 1], [55, -80, 58, 22, 2], [0, -96, 70, 18, 3]]) M.colina(g, x, z, r, h, '#a89468', i);
}

// ═════════ LUZ ═════════
const MANHA = { top: '#2f6fe8', mei: '#5aa0ff', hor: '#a8d4ff', hs: '#fff0e0', hg: '#9a7a58', hi: 1.1, kc: '#fff0d8', ki: 4.2, sol: [10, 12, 8], fog: '#f2d8b8', fn: 40, ff: 190, luz: '#fffaf0', exp: 1.0, ext: 22 };
const TEMPLO = { ...MANHA, fn: 16, ff: 85, fog: '#ecd2ac', ext: 20, exp: .7, sol: [14, 9, 8] };
const TARDE = { ...MANHA, top: '#2f6fe8', mei: '#5aa0ff', hor: '#b8d8ff', hs: '#ffd8c0', hg: '#8a5a48', kc: '#ffb468', ki: 3.8, sol: [-14, 7, 9], fog: '#f0b890', luz: '#fff0e0', exp: 1.15 };
const TEMPLO_T = { ...TARDE, fn: 16, ff: 85, fog: '#e8b88c', ext: 20, exp: 1.0 };
const ALVA = { top: '#4a68e8', mei: '#90b4ff', hor: '#c8d8ff', hs: '#ffe0d0', hg: '#a87858', hi: 1.2, kc: '#ffc07c', ki: 4.4, sol: [16, 7, -6], fog: '#f6c6a0', fn: 34, ff: 180, luz: '#fff2e2', exp: 1.12, ext: 24 };
const CREP = { top: '#2a3aa0', mei: '#9a68b8', hor: '#f8a070', hs: '#c8b0d0', hg: '#6a4a40', hi: .95, kc: '#ffa860', ki: 1.8, sol: [-12, 6, 4], fog: '#9a6a78', fn: 26, ff: 120, est: .5, luz: '#ffeede', exp: 1.75, ext: 20 };
const PORT = { top: '#2f6fe8', mei: '#5aa0ff', hor: '#a8d4ff', hs: '#ffe8d0', hg: '#8a6a50', hi: .85, kc: '#fff0d0', ki: 3.4, sol: [9, 11, 7], fog: '#e8d0b0', fn: 26, ff: 110, luz: '#fffaf0', exp: 1.02, ext: 16 };
const NAZ = { top: '#2f6fe8', mei: '#5aa0ff', hor: '#b8d8ff', hs: '#ffe0c4', hg: '#8a5a40', hi: 1.05, kc: '#ffb060', ki: 4.2, sol: [-12, 7, 8], fog: '#f4c090', fn: 30, ff: 160, luz: '#fff0e0', exp: 1.08, ext: 18 };

// ═════════ A LUZ QUE DESCE (Deus só como luz: facho que vem de cima, de FORA do quadro, até quem recebe, com a poça nos pés) ═════════
const pocaTx = (() => { const c = canvas(256, 256), g = c.getContext('2d'), R2 = g.createRadialGradient(128, 128, 6, 128, 128, 128); R2.addColorStop(0, 'rgba(255,232,170,.95)'); R2.addColorStop(.5, 'rgba(255,214,130,.5)'); R2.addColorStop(1, 'rgba(255,200,110,0)'); g.fillStyle = R2; g.fillRect(0, 0, 256, 256); return tex(c); })();
const FACHOS = {};
for (const [nome, g] of [['naz', naz]]) { const f = M.facho(g, .55, .85, 12, '#ffe8b8', 0), geo = new THREE.PlaneGeometry(1, 1); geo.rotateX(-Math.PI / 2);
  const p = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: pocaTx, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); g.add(p); FACHOS[nome] = { f, p }; }
let LUZDE = [];
S.resets.push(() => { LUZDE = []; for (const k in FACHOS) { FACHOS[k].f.visible = false; FACHOS[k].p.visible = false; } });
function luzSobre(lg, quem, o) { if (o <= .01) return; const { f, p } = FACHOS[lg], c = cards[quem].m.position, dx = c.x - cam.position.x, dz = c.z - cam.position.z, Lh = Math.hypot(dx, dz) || 1, d = .9;
  f.visible = true; f.material.opacity = .2 * o; f.position.set(c.x + dx / Lh * d, c.y + 5, c.z + dz / Lh * d);
  p.visible = true; p.material.opacity = .75 * o; p.position.set(c.x, c.y + .03, c.z); p.scale.set(1.6, 1, 1.15); LUZDE.push({ quem, f, p, d }); }

// ═════════ AJUDAS DE PLANO ═════════
const R = (k, x, z, p = {}) => G(k, x, z, p, rampa(x) + .02);            // alguém na estrada (acompanha a subida)
const cx = (t, a, b) => clamp((t - a) / (b - a));
const V = .55, VC = .42;                                                 // velocidade de quem anda (m/s) e da câmera que o acompanha (devagar: no máx. ~2 m por plano)

// ═════════ PLANOS ═════════
const luzPort = t => { M.acende(0, -3.4, 4.8, -9.5, '#ffb868', 7 * M.treme(t, 0), 12); M.acende(1, 3.4, 4.8, -9.5, '#ffb868', 7 * M.treme(t, 2), 12); M.holofote([4.8, 7.4, 2.6], [0, .6, -1.9], '#ffe4bc', 36, .5, .7); };
const SD_J = 200, SD_M = 232, YP = .22, YT = .244, ZB = -2.05;   // YT: topo do tapete vermelho do estrado             // sentado: o corpo desce SD px; o piso do estrado e a linha do banco
const mest = (k, x, p = {}) => G(k, x, ZM, { sentado: true, sentadoDesce: SD_M, ...p }, YT);
const jsent = (p = {}) => G('jesus', 0, ZJ, { sentado: true, sentadoDesce: SD_J, ...p }, YT);
const vista = (alvo, d, dy, yaw, fov = 42) => camAt(pos(alvo, yaw, d, dy), alvo, fov);
const vistaM = (t, a, b, al0, d0, dy0, yaw0, al1, d1, dy1, yaw1, f0 = 42, f1 = f0) => camMove(t, a, b, pos(al0, yaw0, d0, dy0), pos(al1, yaw1, d1, dy1), al0, al1, f0, f1);
// câmera que se aproxima devagar do alvo (d metros no plano): dá paralaxe ao cenário sem tirar ninguém do quadro
const emp = (t, a, b, p, l, fov, d = .45) => { const v = [l[0] - p[0], l[1] - p[1], l[2] - p[2]], n = Math.hypot(...v) || 1; camMove(t, a, b, p, p.map((c, i) => c + v[i] / n * d), l, l, fov); };
const abre = () => { S.aberto = true; };                          // câmera alta sobre quem senta: sem o tampo de mesa (ver ABERTO nas regras próprias)
const estr = (x, y = 1.25) => y + rampa(x);                       // a câmera sobe com a estrada
const lado = (t, a, k, dir = 1, x0 = 0) => x0 + dir * V * (t - a);  // o x de quem anda a V m/s
const trio = (t, a, b, quem) => { luzPort(t); G('maria', -1.05, -1.5, quem.maria || {}, YT); G('jose', 1.05, -1.5, quem.jose || {}, YT); G('jesus', 0, -.1, quem.jesus || {}, YT); };

S.resets.push(() => { S.aberto = false; });                       // o ABERTO vale só no plano que pede
const desenha = TL.planos([
  // ── a ida: Maria e José sobem a estrada para a festa
  { ate: 4.58, cena: '01 sobem pra jerusalem', foco: ['maria', 'jose'], alt: .25, fn: (t, { a, b }) => { M.mostra('estrada'); L = M.clima(MANHA, [0, 0, 0]); const X = lado(t, a, 1, 1, -2.2), Xc = X - 1 * (V - VC) * (t - (a + b) / 2);
    camAt([Xc - 1.0, estr(Xc), 7.5], [Xc, estr(Xc) - .05, 0], 42);
    R('jose', X - .5, .05, { ...passo(t, 3.4, 0), look: .2 }); R('maria', X + .5, .4, { ...passo(t, 3.4, 2.4), e: 'alegre', look: .1 });
    camelos([[X + 3.2, rampa(X + 3.2), -5.4, 0, t * 4.6, 1], [X - 3.6, rampa(X - 3.6), -5.2, 0, t * 4.6 + 2, 1]]); } },
  { ate: 6.58, cena: '02 jesus faz doze anos', foco: ['jesus'], alt: .4, fn: (t, { a, b }) => { M.mostra('templo'); L = M.clima(TEMPLO, [0, 0, -2]); const X = lado(t, a, 1, 1, -.5), Xc = X - 1 * (V - VC) * (t - (a + b) / 2);
    camAt([Xc - .5, 1.0, 4.4], [Xc, 1.05, 0], 42);
    G('jesus', X, 0, { ...passo(t, 3.4, 0), e: 'alegre', look: .3 }); } },
  { ate: 8.78, cena: '03 eles vao de novo', foco: ['jose', 'jesus', 'maria'], alt: .25, fn: (t, { a, b }) => { M.mostra('estrada'); L = M.clima(MANHA, [0, 0, 0]); const X = lado(t, a, 1, 1, 8.0), Xc = X - 1 * (V - VC) * (t - (a + b) / 2);
    vista([Xc, estr(Xc) - .2, 0], 7.6, .35, 25, 44);
    R('jose', X - 1.2, .1, { ...passo(t, 3.4, 0) }); R('jesus', X, .6, { ...passo(t, 3.4, 2.0), e: 'alegre' }); R('maria', X + 1.06, .1, { ...passo(t, 3.4, 4.0), e: 'alegre' }); } },
  // ── a volta: o povo desce a estrada, o menino fica
  { ate: 10.35, cena: '04 terminada a festa o povo', foco: ['pg1', 'pg2', 'pg3'], alt: .25, fn: (t, { a, b }) => { M.mostra('templo'); L = M.clima(TEMPLO_T, [0, 0, -2]); const X = lado(t, a, 1, -1, .6), Xc = X - -1 * (V - VC) * (t - (a + b) / 2);
    camAt([Xc + 1.0, 1.3, 7.8], [Xc, 1.2, 0], 42);
    G('pg3', X - .95, .1, { ...passo(t, 3.4, 2.4), look: -.3, e: 'serenoN' }); G('pg1', X, .55, { ...passo(t, 3.4, 0), look: -.3, e: 'alegre' }); G('pg2', X + .95, .1, { ...passo(t, 3.4, 4.0), look: -.3 }); } },
  { ate: 11.87, cena: '05 pega a estrada de volta', foco: ['maria', 'jose'], alt: .25, fn: (t, { a, b }) => { M.mostra('estrada'); L = M.clima(TARDE, [0, 0, 0]); const X = .65 - .85 * (t - a);
    camAt([.3, 1.25, 7.5], [0, 1.15, 0], 42);
    R('maria', X + .3, .35, { ...passo(t, 5.6, 2.4), look: -.2 }); R('jose', X - .45, -.1, { ...passo(t, 5.6, 0), look: -.2 }); S.partida = { maria: proj(X + .3, 1, .35)[0], jose: proj(X - .45, 1, -.1)[0] };
    camelos([[1.2, rampa(1.2), -5.6, Math.PI, t * 4.6, 1], null]); } },
  { ate: 13.18, cena: '06 o menino fica', foco: ['jesus'], alt: .4, fn: (t, { a, b }) => { M.mostra('templo'); L = M.clima(TEMPLO_T, [0, 0, -2]); const k = cx(t, a, b);
    emp(t, a, b, [.6, 1.0, 4.4], [0, 1.05, 0], 42);
    G('jesus', 0, 0, { e: 'serenoN', look: lerp(-.7, -.3, k) }); } },
  { ate: 15.78, cena: '07 ninguem percebe', foco: ['maria', 'jose'], alt: .25, fn: (t, { a, b }) => { M.mostra('estrada'); L = M.clima(TARDE, [0, 0, 0]); const X = lado(t, a, 1, -1, 3.0), Xc = X - -1 * (V - VC) * (t - (a + b) / 2);
    camAt([Xc + 1.0, estr(Xc), 7.5], [Xc, estr(Xc) - .05, 0], 42);
    R('maria', X - .5, .4, { ...passo(t, 3.4, 2.4), e: 'alegre', look: -.2 }); R('jose', X + .5, .05, { ...passo(t, 3.4, 0), e: fala(t, a + .2, b - .4, 'falaAlegre', 'alegre'), look: .3 }); S.falam.push('jose');
    camelos([[X + 3.4, rampa(X + 3.4), -5.4, Math.PI, t * 4.6, 1], [X - 3.8, rampa(X - 3.8), -5.2, Math.PI, t * 4.6 + 2, 1]]); } },
  { ate: 17.48, cena: '08 andam um dia inteiro', foco: ['maria', 'jose'], alt: .25, fn: (t, { a, b }) => { M.mostra('estrada'); L = M.clima({ ...TARDE, ki: lerp(3.8, 3.5, cx(t, a, b)) }, [0, 0, 0]); const X = lado(t, a, 1, -1, -5.0), Xc = X - -1 * (V - VC) * (t - (a + b) / 2);
    vista([Xc, estr(Xc) - .2, 0], 8.0, .3, -32);
    R('jose', X + .5, .1, { ...passo(t, 3.4, 0), look: -.2 }); R('maria', X - .5, .5, { ...passo(t, 3.4, 2.4), look: -.2 }); } },
  { ate: 18.3, cena: '09 acham que', foco: ['maria', 'jose'], alt: .25, fn: (t, { a, b }) => { M.mostra('estrada'); L = M.clima({ ...TARDE, ki: 3.4, kc: '#ff9a58', sol: [-14, 5, 9], exp: 1.3 }, [0, 0, 0]); const X = lado(t, a, 1, -1, -8.0), Xc = X - -1 * (V - VC) * (t - (a + b) / 2);
    camAt([Xc + 1.0, estr(Xc, 1.1), 7.2], [Xc, estr(Xc, 1.1) - .05, 0], 42);
    R('maria', X + .5, .4, { ...passo(t, 3.4, 2.4), e: 'alegre', look: lerp(-.2, .9, ease(t, a + .3, a + .9)) }); R('jose', X - .55, .05, { ...passo(t, 3.4, 0), look: -.2 });
    camelos([[X + 3.0, rampa(X + 3.0), -5.4, Math.PI, t * 4.6, 1], null]); } },
  { ate: 19.86, cena: '09b ele no meio da caravana (o que pensam)', foco: ['jesus'], alt: .25, fn: (t, { a, b }) => { M.mostra('estrada'); L = M.clima({ ...TARDE, ki: 3.4, kc: '#ffb070', sol: [-14, 5, 9], exp: .98 }, [0, 0, 0]); const X = lado(t, a, 1, -1, -9.2), Xc = X - -1 * (V - VC) * (t - (a + b) / 2); moldura(true);
    vista([Xc, estr(Xc, 1.1) - .2, 0], 7.4, .3, -34);
    R('jesus', X, .4, { ...passo(t, 3.4, 1.2), e: 'alegre', look: -.2 });
    camelos([[X + 2.8, rampa(X + 2.8), -4.6, Math.PI, t * 4.6, 1], [X - 3.0, rampa(X - 3.0), -4.4, Math.PI, t * 4.6 + 2, 1]]); } },
  // ── o acampamento: parentes, o "cadê?"
  { ate: 21.62, cena: '10 parentes e conhecidos', foco: ['maria', 'jose'], alt: .25, fn: (t, { a, b }) => { M.mostra('camp'); L = M.clima(CREP, [0, 0, -3]); const f = M.treme(t, 1); M.acende(0, 0, .8, -3.5, '#ff9a48', 16 * f, 12); M.acende(1, -3, 2.2, -2, '#ffc890', 4, 10);
    emp(t, a, b, [.1, 1.45, 4.4], [0, 1.15, -3], 42); camposC([-7.5, 0, -9.5, .5], [8.5, 0, -8.2, 2.6]); const Y = (x, z) => chaoC(x, z);
    G('maria', -.7, -4.0, { e: 'serenoN', look: .3 }, Y(-.7, -4.0)); G('jose', .7, -4.2, { look: -.3, e: 'calmo' }, Y(.7, -4.2));
    G('pg1', 0, -6.6, { look: -.1, e: fala(t, a + .3, b - .3, 'falaAlegre', 'alegre'), ...gesto(TU_D, ease(t, a + .5, a + 1.0)) }, Y(0, -6.6)); S.falam.push('pg1'); } },
  { ate: 24.44, cena: '11 cade? nada', foco: ['maria', 'jose'], alt: .25, fn: (t, { a, b }) => { M.mostra('camp'); L = M.clima(CREP, [0, 0, -3]); const f = M.treme(t, 1); M.acende(0, 0, .8, -3.5, '#ff9a48', 16 * f, 12); M.acende(1, 3, 2.2, -2, '#ffc890', 4, 10);
    emp(t, a, b, [3.54, 1.4, 1.95], [-.2, 1.15, -4.2], 42); camposC([-7.5, 0, -9.5, .5], [8.5, 0, -8.2, 2.6]); const Y = (x, z) => chaoC(x, z);
    const ca = ease(t, P('cade') - .5, P('cade') + .4), na = ease(t, P('nada') - .3, P('nada') + .5), solta = ease(t, P('cade') - 1.0, P('cade') - .25);   // procurar (mão no peito / mão no ar) → soltar → braços abertos no "cadê?"
    const bus = ease(t, a, a + .9), peito = bus * (1 - solta), abre = ease(t, P('cade') - .25, P('cade') + .6);
    G('maria', -.8, -4.3, { look: Math.sin((t - a) * 3.2) * .7 * (1 - ca), e: t < P('cade') - .1 ? 'angustia' : 'sad', ...(abre < .001 ? gesto(PEITO_I, peito) : gesto(TU_E, abre * (1 - .5 * na))) }, Y(-.8, -4.3));
    G('jose', .25, -4.7, { look: Math.cos((t - a) * 3.0) * .7 * (1 - ca), e: t < P('cade') - .1 ? 'confuso' : 'angustia', ...(abre < .001 ? gesto(TU_E, ease(t, a + .3, a + 1.2) * (1 - solta)) : gesto(TU_D, abre)) }, Y(.25, -4.7)); } },
  // ── a volta correndo e os três dias de busca
  { ate: 26.6, cena: '12 voltam correndo', foco: ['maria', 'jose'], alt: .25, fn: (t, { a, b }) => { M.mostra('estrada'); L = M.clima({ ...ALVA, exp: lerp(.85, 1.12, ease(t, a, a + .5)) }, [0, 0, 0]); const X = -4.0 + 1.85 * (t - a), Xc = X - .6 * (t - (a + b) / 2);
    vista([Xc, estr(Xc) - .2, 0], 8.0, .3, 20);
    R('jose', X - .42, .05, { ...passo(t, 11, 0), lean: 6, e: 'angustia', look: .2 }); R('maria', X + .42, .4, { ...passo(t, 11, 2.4), lean: 6, e: 'angustia', look: .1 });
    camelos([[X + 7, rampa(X + 7), -5.4, Math.PI, 0, 0], null]); } },
  { ate: 27.68, cena: '13 tres dias (manha)', foco: ['maria', 'jose'], alt: .25, fn: (t, { a, b }) => { M.mostra('templo'); L = M.clima({ ...TEMPLO, ki: 3.6, sol: [-12, 9, 6], exp: .9 }, [0, 0, -2]); const k = cx(t, a, b);
    emp(t, a, b, [-1.2, 1.3, 7.6], [0, 1.2, 0], 42);
    G('maria', -.7, .3, { look: Math.sin((t - a) * 2.6) * .8, e: 'angustia', ...gesto(PEITO_I, ease(t, a, a + .5)) }); G('jose', .7, .0, { look: Math.cos((t - a) * 2.3) * .8, e: 'confuso', ...gesto(TU_D, ease(t, a + .3, a + .8)) });
  } },
  { ate: 28.56, cena: '14 procurando (tarde)', foco: ['maria', 'jose'], alt: .25, fn: (t, { a, b }) => { M.mostra('templo'); L = M.clima({ ...TEMPLO_T, ki: 3.4, sol: [14, 5, 6] }, [0, 0, -2]); const k = cx(t, a, b);
    emp(t, a, b, [1.6, 1.15, 7.4], [-.1, 1.2, 0], 42);
    G('maria', -.7, .3, { look: lerp(.6, -.6, k), e: 'angustia', ...gesto(PEITO_I, .9) }); G('jose', .7, .0, { look: lerp(-.6, .5, k), e: 'angustia', ...gesto(TU_D, .8) });
  } },
  // ── o templo: achado entre os mestres (câmera alta sobre quem está sentado)
  { ate: 30.62, cena: '15 acham ele no templo', foco: ['jesus', 'maria', 'jose'], alt: .25, fn: (t, { a, b }) => { M.mostra('portico'); L = M.clima(PORT, [0, 0, -1]); luzPort(t); abre(); const k = cx(t, a, b);
    vista([-.6, .8, ZB], 6.2, 1.6, 0, 36);   // Maria e José chegam pela esquerda; Jesus sentado à direita (no 16 ele fica no centro: 26% de deslocamento, não é jump cut)
    jsent({ e: 'serenoN', look: -.4, queixo: .1 });
    G('maria', -1.15, -1.5, { e: 'maravilha', look: .5, ...gesto(PEITO_I, ease(t, a + .6, a + 1.2)) }, YT); G('jose', -.6, -1.5, { e: 'alegre', look: .5, ...gesto(PALMAS_C, 1) }, YT); } },   // as mãos de José juntas no peito (alívio), longe das de Maria
  { ate: 32.54, cena: '16 sentado no meio dos mestres', foco: ['jesus', 'm1', 'm2'], alt: .25, fn: (t, { a, b }) => { M.mostra('portico'); L = M.clima(PORT, [0, 0, -1]); luzPort(t); abre();
    vistaM(t, a, b, [0, .8, ZB], 5.2, 1.95, 0, [0, .8, ZB], 5.0, 1.9, 0, 41);   // de frente: os mestres giram só ±6° (o cartão girado não entra no banco, OBJETO)
    jsent({ e: 'serenoN', look: .2 }); mest('m1', -.56, { e: fala(t, a, b, 'falaCalmo', 'calmo'), ...gesto(TU_D, .8), look: .4 }); S.falam.push('m1'); mest('m2', .56, { e: 'serenoN', look: -.4 }); } },
  { ate: 33.78, cena: '17 ouvindo', foco: ['jesus'], alt: .4, fn: (t, { a, b }) => { M.mostra('portico'); L = M.clima(PORT, [0, 0, -1]); luzPort(t); abre();
    vistaM(t, a, b, [0, .8, ZB], 2.8, 1.45, 10, [0, .8, ZB], 2.6, 1.4, 13, 42);   // giro pequeno (cartão de Jesus a < 14,8°: não entra no banco); 26° do 18
    jsent({ e: 'serenoN', look: -.6, lean: 3, queixo: .2 }); } },
  { ate: 34.82, cena: '18 fazendo perguntas', foco: ['jesus'], alt: .4, fn: (t, { a, b }) => { M.mostra('portico'); L = M.clima(PORT, [0, 0, -1]); luzPort(t); abre();
    vistaM(t, a, b, [0, .8, ZB], 2.8, 1.4, -13, [0, .8, ZB], 2.6, 1.4, -10, 42);
    jsent({ e: fala(t, a + .1, b - .15, 'falaCalmo', 'calmo'), look: .3, ...gesto(TU_D, ease(t, a + .2, a + .7)) }); S.falam.push('jesus'); } },
  { ate: 37.52, cena: '19 todo mundo impressionado', foco: ['m1', 'm2'], alt: .25, fn: (t, { a, b }) => { M.mostra('portico'); L = M.clima(PORT, [0, 0, -1]); luzPort(t); abre(); const k = ease(t, P('impressionado') - .4, P('impressionado') + .1);
    vistaM(t, a, b, [0, .8, ZB], 5.0, 2.0, 0, [0, .8, ZB], 4.9, 1.95, 0, 42);
    jsent({ e: 'serenoN', look: 0, ...gesto(TU_D, 1 - ease(t, a + .1, a + .6)) }); for (const [n, x] of [['m1', -.56], ['m2', .56]]) mest(n, x, { e: k > .5 ? 'assombro' : 'serenoN', look: x < 0 ? .3 : -.3, ...gesto(x < 0 ? TU_E : TU_D, k * .75) }); } },
  { ate: 40.26, cena: '20 as respostas dele', foco: ['jesus'], alt: .4, fn: (t, { a, b }) => { M.mostra('portico'); L = M.clima(PORT, [0, 0, -1]); luzPort(t); abre();
    vistaM(t, a, b, [0, .8, ZB], 2.85, 1.4, 8, [0, .8, ZB], 2.75, 1.4, 2, 42);
    jsent({ e: fala(t, a + .1, b - .3, 'falaCalmo', 'calmo'), look: 0, ...gesto(TU_D, ease(t, a + .3, a + .9)) }); S.falam.push('jesus'); } },
  // ── Maria chega e fala; Jesus se levanta
  { ate: 42.5, cena: '21 a maria aflita', foco: ['maria'], alt: .4, fn: (t, { a, b }) => { M.mostra('portico'); L = M.clima(PORT, [0, 0, -1]); luzPort(t); abre(); const k = cx(t, a, b), lv = ease(t, b - 1.0, b - .35);
    emp(t, a, b, [-.65, 2.55, 5.2], [-.65, 1.05, .3], 42);
    G('maria', -.9, .3, { e: 'angustia', look: lerp(.3, .8, ease(t, a + .3, a + 1.0)), ...gesto(PEITO_I, ease(t, a + .2, a + .8)) }, YP);
    G('jesus', .3, ZJ, { sentado: 1 - lv, sentadoDesce: SD_J, e: 'serenoN', look: -.5, queixo: .1 * (1 - lv) }, YT); } },
  { ate: 50.1, cena: '22 filho por que fez isso, procurando', foco: ['maria', 'jose', 'jesus'], alt: .25, fn: (t, { a, b }) => { M.mostra('portico'); L = M.clima(PORT, [0, 0, -1]);
    // um plano só, com a câmera andando devagar (antes 22 e 23 eram um jump cut, regras 78/192): começa no enquadramento do 22 e termina no do 23
    camMove(t, a, b, [.2, 1.55, 7.4], [-.7, 1.6, 7.9], [0, 1.0, -.8], [-.1, 1.0, -.8], 38, 38); const T2 = P('eu', 1);
    // Maria: mão no peito (como termina o 21) → solta → estende no "você" → recolhe devagar → mão no peito em "eu e teu pai estávamos procurando"
    const kv = ease(t, P('voce') - .3, P('voce') + .2) * (1 - ease(t, T2 - .8, T2 - .1)), kp = ease(t, T2 + .3, T2 + .8);
    const gm = t < P('voce') - .3 ? gesto(PEITO_I, 1 - ease(t, a + .05, a + .55)) : t < T2 + .3 ? gesto(TU_D, kv) : gesto(PEITO_I, kp);
    trio(t, a, b, { maria: { e: t < T2 ? fala(t, a + .2, P('gente') + .2, 'falaTriste', 'sad') : fala(t, T2 + .3, b - .3, 'falaTriste', 'sad'), look: .5, ...gm }, jose: { e: 'angustia', look: -.4 }, jesus: { e: 'serenoN', look: lerp(0, -.2, ease(t, T2, T2 + .5)), queixo: .1 * (1 - ease(t, T2, T2 + .5)) } }); S.falam.push('maria'); } },
  // ── a resposta do menino
  { ate: 52.0, cena: '24 ele responde tranquilo', foco: ['jesus'], alt: .4, fn: (t, { a, b }) => { M.mostra('portico'); L = M.clima(PORT, [0, 0, -1]); luzPort(t);
    emp(t, a, b, [1.4, 1.25, 2.5], [0, 1.05, -1.9], 40);
    G('jesus', 0, -1.9, { e: 'calmo', look: .4, queixo: .1 }, YT); } },
  { ate: 53.66, cena: '25 por que me procuravam', foco: ['maria', 'jose', 'jesus'], alt: .25, fn: (t, { a, b }) => { M.mostra('portico'); L = M.clima(PORT, [0, 0, -1]);
    emp(t, a, b, [.7, 1.6, 7.9], [.1, 1.0, -.8], 38, .3);
    trio(t, a, b, { maria: { e: 'sad', look: .5 }, jose: { e: 'confuso', look: -.4 }, jesus: { e: fala(t, a + .2, b - .2, 'falaCalmo', 'calmo'), look: 0, ...gesto(TU_D, .6 * ease(t, a + .3, a + 1.0)) } }); S.falam.push('jesus'); } },
  { ate: 56.4, cena: '26 casa do meu pai', foco: ['jesus'], alt: .4, fn: (t, { a, b }) => { M.mostra('templo'); L = M.clima({ ...TEMPLO, ki: 3.6 }, [0, 0, -2]); const k = ease(t, P('casa') - .3, P('casa') + .5);
    emp(t, a, b, [-.5, 1.0, 4.4], [0, 1.1, 0], 42);
    G('jesus', 0, 0, { e: fala(t, a + .1, b - .2, 'falaCalmo', 'calmo'), look: 0, ...gesto(TU_D, k) }); S.falam.push('jesus'); } },
  { ate: 58.38, cena: '27 eles nao entendem', foco: ['maria', 'jose', 'jesus'], alt: .25, fn: (t, { a, b }) => { M.mostra('portico'); L = M.clima(PORT, [0, 0, -1]); const o = ease(t, a + .2, a + .7);
    emp(t, a, b, [-.9, 1.55, 7.4], [0, 1.0, -.8], 38);
    trio(t, a, b, { maria: { e: 'confuso', look: lerp(.5, 0, o) }, jose: { e: 'perplexo', look: lerp(-.4, .5, o) }, jesus: { e: 'serenoN', look: -.2 } }); } },
  // ── a volta para Nazaré
  { ate: 60.7, cena: '28 desce com eles pra nazare', foco: ['jose', 'jesus', 'maria'], alt: .25, fn: (t, { a, b }) => { M.mostra('estrada'); L = M.clima(TARDE, [0, 0, 0]); const X = lado(t, a, 1, -1, 4.0), Xc = X - -1 * (V - .5) * (t - (a + b) / 2);   // a câmera acompanha a 0,5 m/s (1,2 m no plano): o grupo quase não escorrega no quadro
    vista([Xc + .12, estr(Xc) - .2, 0], 7.6, .35, -25, 44);
    R('jose', X - .95, .1, { ...passo(t, 3.4, 0), look: -.2 }); R('maria', X, .1, { ...passo(t, 3.4, 4.0), e: 'serenoN', look: -.2 }); R('jesus', X + .9, .85, { ...passo(t, 3.4, 2.0), e: 'alegre', look: -.2 }); } },   // José à frente, Maria, Jesus atrás: ordem diferente do 27 e do 29 (CORTE entre lugares)
  { ate: 62.76, cena: '29 obedece em tudo', foco: ['jesus', 'jose'], alt: .25, fn: (t, { a, b }) => { M.mostra('naz'); L = M.clima({ ...NAZ, exp: 1.35 }, [0, 0, -3]); const jx = Math.min(3.7, 2.9 + V * Math.max(0, t - a - .9)), anda = t > a + .9 && jx < 3.7 - 1e-6;
    emp(t, a, b, [3.7, 1.3, 3.6], [3.7, 1.1, -3.6], 40);
    G('jose', 4.5, -3.4, { e: 'calmo', look: -.4, ...gesto(TU_E, ease(t, a + .1, a + 1.1)) }, pisoN(4.5, -3.4)); G('jesus', jx, -3.4, { ...(anda ? passo(t, 3.4, 0) : {}), e: 'alegre', look: .4, queixo: .3 * (1 - ease(t, a + .9, a + 1.6)) }, pisoN(jx, -3.4)); } },
  { ate: 65.8, cena: '30 maria guarda no coracao', foco: ['maria'], alt: .4, fn: (t, { a, b }) => { M.mostra('naz'); L = M.clima({ ...NAZ, ki: 3.6, sol: [-12, 5, 8] }, [0, 0, -3]);
    emp(t, a, b, [-1.0, 1.25, 1.9], [-2.4, 1.2, -2.6], 42);
    G('maria', -2.4, -2.6, { e: 'ternura', look: -.2, queixo: .35, ...gesto(PEITO_I, ease(t, a + .2, a + .9)) }, pisoN(-2.4, -2.6)); } },
  { ate: 68.3, cena: '31 jesus vai crescendo', foco: ['jesus'], alt: .4, fn: (t, { a, b }) => { M.mostra('naz'); L = M.clima(NAZ, [0, 0, -1]); const k = ease(t, P('crescendo') - .1, b - .1);
    emp(t, a, b, [.32, 1.37, 5.51], [-.9, 1.2, 1.5], 42); S.esc.jesus = lerp(.84, .96, k);   // a porta escura da casa atrás do rosto
    pessoa('jesus', -.9, 1.5, { e: 'alegre', blink: B(t, 5), look: -.4, semSombra: true, ...SOLTO_O }, L, pisoN(-.9, 1.5)); M.contatoEm(-.9, pisoN(-.9, 1.5), 1.5, .95 * S.esc.jesus, .6 * S.esc.jesus); } },
  { ate: 70.3, cena: '32 tamanho e graca', foco: ['jesus'], alt: .25, fn: (t, { a, b }) => { M.mostra('naz'); L = M.clima({ ...NAZ, ki: 4.4 }, [0, 0, -1]); const X = lado(t, a, 1, 1, -1.6), Xc = X - 1 * (V - VC) * (t - (a + b) / 2);
    camAt([Xc - 1.4, 1.35, 6.5], [Xc, 1.2, 0], 42); S.esc.jesus = .96;
    pessoa('jesus', X, .4, { ...passo(t, 3.4, 0), e: 'alegre', blink: B(t, 3), semSombra: true, ...SOLTO_O }, L, pisoN(X, .4)); M.contatoEm(X, pisoN(X, .4), .4, .95 * .96, .6 * .96); } },
  { cena: '33 diante de deus e das pessoas', foco: ['jesus', 'pg1', 'pg2'], alt: .25, fn: (t, { a, b }) => { M.mostra('naz'); L = M.clima({ ...NAZ, ki: 3.8 }, [0, 0, -1]); const o = ease(t, a + .1, a + 1.0);
    emp(t, a, b, [3.41, 1.63, 6.06], [0, 1.3, .3], 42); S.esc.jesus = .96;   // a porta escura da casa atrás do rosto (a luz que desce se lê sobre fundo escuro, regra 91)
    G('jesus', 0, .3, { e: 'alegre', ...gesto(PEITO_I, 0) }, pisoN(0, .3)); luzSobre('naz', 'jesus', o);
    G('pg1', -1.03, .42, { e: 'alegre', look: .5 }, pisoN(-1.03, .42)); G('pg2', .63, -.52, { e: 'alegre', look: -.5 }, pisoN(.63, -.52)); } },
]);

// ═════════ REGRAS PRÓPRIAS DA HISTÓRIA (cada uma com um caso em teste() que PRECISA falhar, e o limite exato quando há número) ═════════
//  ARESTA   (regra 109): coluna ou poste atrás de uma cabeça a menos de 2% da largura do contorno dela = ERRO
//  LUZ      (regra 4 do guia, "o rosto manda"): chama (braseiro, lamparina, fogueira) a menos de 2,2 raios de cabeça do rosto de QUALQUER cartão = ERRO
//  PULO     (regras 2/81 e aviso de 21/12): entre quadros seguidos do mesmo plano, mão que salta > 60 px no cartão, cabeça/corpo que gira > 3°, sentar/queixo/escala que saltam, cartão que muda de lugar > 0,15 m = ERRO
//  CORTE    (regras 78/130/192): em TODO corte (mesmo lugar ou não), câmera a < 0,5 m e < 10° da anterior = ERRO; a mesma pessoa do foco com < 15% de diferença de tamanho e < 10% de deslocamento = JUMP CUT,
//           a menos que o ângulo visto do centro do foco mude >= 20° (rodada 3 tirou o portão de 1 m / 20° da câmera; rodada 4 tirou o portão "só no mesmo lugar")
//  ABERTO   (o S.aberto da lib desliga "cabeça abaixo de 60%" e a MESA): só com a câmera >= 1,2 m acima do alvo e as cabeças do foco acima de 60% da altura
//  ASSENTO  (regras 89/92/196): quem está sentado (sd > 0,5) tem o banco de pedra à vista, ao lado do corpo, dentro do quadro
//  SENTA    (regras 89/92/196, revisão 3): quem está sentado no pórtico: a beira do assento (frente e topo da malha do banco), projetada na vertical do quadril, a <= 30 px
//           do mesmo ponto no plano do cartão (o corpo senta na beira; acima disso o assento lê atrás e acima do corpo e a pessoa "flutua" na frente dele) = senão ERRO
//  FACHO    (regras 11/28/61/103): a luz que desce cai SOBRE quem recebe (eixo dentro da meia-largura dele na tela), a ponta de cima fica FORA do quadro e a poça está nos pés
//  CRESCE   (continuidade de "vai crescendo"): a escala de Jesus nunca salta mais de 0,004 por quadro, nunca passa de 0,99 e nunca iguala a de um adulto
//  CORRE    ("voltam correndo"): no plano 12 quem corre se desloca a >= 1,8 m/s no mundo
//  OBJETO   (regra 17): ponto do plano do cartão (±0,2 m × escala, de 0,05 a 0,60 m acima do pé) dentro de malha fechada do lugar = ERRO
//  CHAO     (guia, regras 2 e 13): no render, blocos de 6x6 px de um quadro 108x192 com desvio < 1,5: > 15% dos blocos do terço inferior = ERRO; canto inferior (24x24 px) com desvio < 1,0 = ERRO
//  SEMTURB  (aviso de 21/12): nenhum cartão do elenco tem turbante (o nó em disco do turbante2 lê como lanterna de mineiro)
const PX = q => [q[0] * W / 2, q[1] * H / 2];
function cabeca(k) { const T = topoCartao(k), C = rostoCartao(k), t2 = proj(T.x, T.y, T.z), c2 = proj(C.x, C.y, C.z), a = PX(t2), c = PX(c2); return { T, C, t2, c2, a, c, rH: Math.hypot(a[0] - c[0], a[1] - c[1]) }; }
const fw = () => cam.getWorldDirection(new THREE.Vector3()), prof = Q => Q.clone().sub(cam.position).dot(fw());
const lugarAtual = () => Object.keys(M.LUGARES).find(k => M.LUGARES[k].visible) || '';
let TAPA = null, TESTE_CHAO = null; const TESTE_LUZ = [], TESTE_AR = [], RAIO = new THREE.Raycaster();
function escondido(Q) { const L0 = M.LUGARES[lugarAtual()]; if (!L0) return false; const d = Q.distanceTo(cam.position); RAIO.set(cam.position, Q.clone().sub(cam.position).normalize()); RAIO.far = d - .15; RAIO.camera = cam;
  return RAIO.intersectObject(L0, true).filter(h => h.object.isMesh && !(h.object.material && (h.object.material.transparent || h.object.material.blending === THREE.AdditiveBlending))).length > 0; }
const BANCO_BB = new THREE.Box3(), bancoBB = () => { BANCO_M.updateMatrixWorld(true); return BANCO_BB.setFromObject(BANCO_M); };   // o assento como está na cena (os testes podem movê-lo)
const SENTA_PX = 30;
const BUFPX = new Uint8Array(W * H * 4), LUMQ = new Float32Array(108 * 192);
function lisoChao() { const gl = RENDER.getContext(); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, BUFPX); const cw = W / 108, ch = H / 192;
  for (let by = 0; by < 192; by++) for (let bx = 0; bx < 108; bx++) { let s = 0, n = 0; for (let y = 0; y < ch; y += 2) for (let x = 0; x < cw; x += 2) { const i = (((H - 1 - (by * ch + y)) * W) + bx * cw + x) * 4; s += .299 * BUFPX[i] + .587 * BUFPX[i + 1] + .114 * BUFPX[i + 2]; n++; } LUMQ[by * 108 + bx] = s / n; }
  const sd = (x0, y0, w, h) => { let s = 0, q = 0, n = 0; for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { const v = LUMQ[y * 108 + x]; s += v; q += v * v; n++; } const m = s / n; return Math.sqrt(Math.max(0, q / n - m * m)); };
  if (TESTE_CHAO && TESTE_CHAO.canto !== undefined) { const d = TESTE_CHAO.canto; for (let y = 168; y < 192; y++) for (let x = 0; x < 24; x++) LUMQ[y * 108 + x] = 128 + ((x + y) % 2 ? d : -d); }   // xadrez ±d: desvio exatamente d
  if (TESTE_CHAO && TESTE_CHAO.lisos !== undefined) { let ja = 0; const nao = []; for (let by = 128; by + 6 <= 192; by += 6) for (let bx = 0; bx + 6 <= 108; bx += 6) (sd(bx, by, 6, 6) < 1.5 ? ja++ : nao.push([bx, by]));
    for (const [bx, by] of nao.slice(0, Math.max(0, TESTE_CHAO.lisos - ja))) for (let y = by; y < by + 6; y++) for (let x = bx; x < bx + 6; x++) LUMQ[y * 108 + x] = 128; }   // alisa blocos até o total pedido
  let lisos = 0, n = 0; for (let by = 128; by + 6 <= 192; by += 6) for (let bx = 0; bx + 6 <= 108; bx += 6) { n++; if (sd(bx, by, 6, 6) < 1.5) lisos++; }
  return { pct: lisos / n * 100, bl: sd(0, 168, 24, 24), br: sd(84, 168, 24, 24) }; }
let ANT = null, PULO_ANT = null, VEL_ANT = null, ESC_ANT = null; const MEMO = {};
// o AUDIT chama as regras duas vezes no mesmo t (sem e com brilho): cada regra com memória do quadro anterior calcula na 1ª chamada e repete o resultado na 2ª
function unico(res, chave, fn) { const m = MEMO[chave]; if (m && Math.abs(m.t - S.t) < 1e-6) { res.caixas.push(...m.err); return; } const err = []; fn(err); MEMO[chave] = { t: S.t, err }; res.caixas.push(...err); }
const ESCALA_MAX = .99, ANG_CORTE = 20;
// OBJETO: pontos do plano do cartão (5 colunas em ±0,2 m × escala, 6 alturas de 0,05 a 0,60 m acima do pé) dentro de uma malha fechada do lugar = ERRO.
// Dentro = número ímpar de cruzamentos com a malha tanto para cima quanto para baixo (faces dos dois lados). Superfície aberta (PlaneGeometry: chão, cortina, folha) não tem dentro.
const OBJ_RC = new THREE.Raycaster(), OBJ_UP = V3(0, 1, 0), OBJ_DN = V3(0, -1, 0), OBJ_COL = [-1, -.5, 0, .5, 1], OBJ_ALT = [.05, .16, .27, .38, .49, .6], OBJ_W = .2;
const ladoCartao = m => { const a = yawDe(m); return V3(Math.cos(a), 0, -Math.sin(a)); };
const visCadeia = o => { while (o) { if (o.visible === false) return false; o = o.parent; } return true; };
function objeto(res, LUG, vis) { const L0 = M.LUGARES[LUG]; if (!L0) return; const ms = [];
  L0.traverse(o => { if (!o.isMesh || !visCadeia(o) || o.geometry.type === 'PlaneGeometry') return; const mt = Array.isArray(o.material) ? o.material[0] : o.material; if (mt && ((mt.transparent && mt.depthWrite === false) || mt.blending === THREE.AdditiveBlending)) return;
    if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); ms.push([o, o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)]); });
  const lados = new Map(); for (const [o] of ms) for (const mt of (Array.isArray(o.material) ? o.material : [o.material])) if (!lados.has(mt)) { lados.set(mt, mt.side); mt.side = THREE.DoubleSide; }
  try { for (const k of vis) { const m = cards[k].m, P = m.position, r = ladoCartao(m), w = OBJ_W * m.scale.x; let achou = null;
      for (const c of OBJ_COL) { for (const hh of OBJ_ALT) { const Q = V3(P.x + r.x * c * w, P.y + hh, P.z + r.z * c * w);
          for (const [o, bx] of ms) { if (!bx.containsPoint(Q)) continue; OBJ_RC.set(Q, OBJ_UP); const n1 = OBJ_RC.intersectObject(o, false).length; OBJ_RC.set(Q, OBJ_DN); const n2 = OBJ_RC.intersectObject(o, false).length;
            if (n1 % 2 === 1 && n2 % 2 === 1) { achou = `${o.geometry.type} em (${o.getWorldPosition(V3(0, 0, 0)).toArray().map(v => v.toFixed(2)).join('; ')}), ponto a ${(c * w).toFixed(2)} m do eixo e ${hh.toFixed(2)} m do pé`; break; } }
          if (achou) break; } if (achou) break; }
      if (achou) res.caixas.push(`OBJETO: o cartão de ${k} atravessa ${achou}`); } }
  finally { for (const [mt, sd] of lados) mt.side = sd; } }
function extras(res) {
  const vis = Object.keys(cards).filter(k => cards[k].m.visible), LUG = lugarAtual();
  // SEMTURB
  for (const [k, d] of Object.entries(DEF)) if (d.turbante || d.turbante2 || d.turbanteAlto) res.caixas.push(`SEMTURB: ${k} tem turbante (o nó em disco lê como lanterna)`);
  // LUZ e ARESTA (todo cartão visível)
  for (const k of vis) { const h = cabeca(k); if (h.c2[2] >= 1) continue;
    for (const Lz of [...(LUZES[LUG] || []), ...TESTE_LUZ]) { if (!Lz.quando() || (!Lz.teste && escondido(Lz.P))) continue; const q = proj(Lz.P.x, Lz.P.y, Lz.P.z); if (q[2] >= 1 || Math.abs(q[0]) > 1.05 || Math.abs(q[1]) > 1.05) continue;
      const d = Math.hypot(...[0, 1].map(i => PX(q)[i] - h.c[i])); if (d < 2.2 * h.rH) res.caixas.push(`LUZ (${Lz.nome}) a ${(d / h.rH).toFixed(2)} raios do rosto de ${k} (< 2,2)`); }
    for (const A of [...(ARESTAS[LUG] || []), ...TESTE_AR]) { if (A.y1 < h.C.y - .15 || A.y0 > h.T.y + .4) continue; const E = V3(A.x, Math.min(h.T.y, A.y1 - .02), A.z); if (prof(E) < prof(h.T) || (!A.teste && escondido(E))) continue;
      const e = PX(proj(E.x, E.y, E.z)), e1 = PX(proj(E.x + .5, E.y, E.z)), rpx = A.r * Math.abs(e1[0] - e[0]) / .5, gap = Math.abs(e[0] - h.c[0]) - rpx - .95 * h.rH;
      if (gap < .02 * W) res.caixas.push(`ARESTA (${A.nome}) a ${(gap / W * 100).toFixed(1)}% da largura da cabeça de ${k} (< 2%)`); } }
  // ASSENTO
  if (LUG === 'portico') for (const k of vis) { const po = S.pose[k]; if (!po || po.sd <= .5) continue; const P0 = cards[k].m.position, e = cards[k].m.scale.x, bb = bancoBB();
    const lados = [-1, 1].map(s => proj(P0.x + s * .78 * e, bb.max.y, (bb.min.z + bb.max.z) / 2 + .2)).filter(q => q[2] < 1 && Math.abs(q[0]) < 1 && Math.abs(q[1]) < 1);
    if (!lados.length) res.caixas.push(`ASSENTO: ${k} sentado sem o banco de pedra à vista ao lado do corpo`); }
  // SENTA
  if (LUG === 'portico') { const bb = bancoBB(); for (const k of vis) { const po = S.pose[k]; if (!po || po.sd <= .5) continue; const P0 = cards[k].m.position; if (P0.x < bb.min.x || P0.x > bb.max.x) continue;
    const a = PX(proj(P0.x, bb.max.y, bb.max.z)), b = PX(proj(P0.x, bb.max.y, P0.z)), d = Math.hypot(a[0] - b[0], a[1] - b[1]);
    if (d > SENTA_PX) res.caixas.push(`SENTA: a beira do assento fica a ${d.toFixed(1)} px do quadril de ${k} (> ${SENTA_PX}; ${((P0.z - bb.max.z) * 100).toFixed(1)} cm à frente da beira)`); } }
  // FACHO
  for (const { quem, f, p } of LUZDE) { const m = cards[quem].m; if (!m.visible) { res.caixas.push(`FACHO sobre ${quem}, que não está no quadro`); continue; }
    const y = m.position.y + 1.0, c = proj(m.position.x, y, m.position.z)[0], R = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), hw = Math.abs(proj(m.position.x + R.x * .45 * m.scale.x, y, m.position.z + R.z * .45 * m.scale.x)[0] - c), ax = proj(f.position.x, y, f.position.z)[0];
    if (Math.abs(ax - c) > hw) res.caixas.push(`FACHO fora de ${quem} (eixo a ${(Math.abs(ax - c) / hw).toFixed(2)} meias-larguras)`);
    const tp = proj(f.position.x, f.position.y + 6, f.position.z); if (tp[2] < 1 && Math.abs(tp[0]) < 1 && Math.abs(tp[1]) < 1) res.caixas.push('FACHO com a ponta de cima DENTRO do quadro');
    if (!p.visible || Math.hypot(p.position.x - m.position.x, p.position.z - m.position.z) > .3) res.caixas.push(`FACHO sem a poça nos pés de ${quem}`); }
  // PULO (o AUDIT chama duas vezes no mesmo t: repete o resultado)
  if (PULO_ANT && Math.abs(S.t - PULO_ANT.t) < 1e-6) res.caixas.push(...PULO_ANT.err);
  else { const err = [], cur = {};
    for (const k of vis) { const po = S.pose[k]; if (!po) continue; const mL = bracoPos(po.arms, -1).mao, mR = bracoPos(po.arms, 1).mao, Pp = cards[k].m.position;
      cur[k] = { mL, mR, lean: po.lean || 0, cab: po.cabeca || 0, sd: po.sd || 0, aj: po.aj || 0, qx: po.queixo || 0, x: Pp.x, z: Pp.z, y: Pp.y, esc: cards[k].m.scale.x };
      const o = PULO_ANT && PULO_ANT.cena === S.cena && S.t - PULO_ANT.t < .04 ? PULO_ANT.cur[k] : null; if (!o) continue;
      for (const [n, A, Bq] of [['esquerda', o.mL, mL], ['direita', o.mR, mR]]) { const d = Math.hypot(A[0] - Bq[0], A[1] - Bq[1]); if (d > 60) err.push(`PULO: mão ${n} de ${k} salta ${d.toFixed(0)} px num quadro`); }
      if (Math.abs(o.lean - cur[k].lean) > 3 || Math.abs(o.cab - cur[k].cab) > 3) err.push(`PULO: cabeça/corpo de ${k} gira > 3° num quadro`);
      if (Math.abs(o.sd - cur[k].sd) > .2 || Math.abs(o.aj - cur[k].aj) > .2 || Math.abs(o.qx - cur[k].qx) > .25) err.push(`PULO: ${k} senta/ajoelha/baixa a cabeça num quadro`);
      if (Math.hypot(o.x - cur[k].x, o.z - cur[k].z, o.y - cur[k].y) > .15 && Math.abs(o.esc - cur[k].esc) < .2) err.push(`PULO: ${k} muda de lugar num quadro`); }
    res.caixas.push(...err); PULO_ANT = { t: S.t, cena: S.cena, cur, err }; }
  // CORTE / JUMP CUT (em todo corte, no mesmo lugar ou entre lugares: a exceção dos 20° decide)
  unico(res, 'corte', err => { const agora = { t: S.t, cena: S.cena, lugar: LUG, pos: cam.position.clone(), dir: fw(), foco: {}, centro: null };
    const cs = []; for (const k of S.foco) if (cards[k].m.visible) { const h = cabeca(k), pe = proj(cards[k].m.position.x, cards[k].m.position.y, cards[k].m.position.z); agora.foco[k] = { alt: (h.t2[1] - pe[1]) / 2, x: h.c2[0] / 2 }; cs.push(h.C); }
    if (cs.length) agora.centro = cs.reduce((A, c) => A.add(c), V3(0, 0, 0)).multiplyScalar(1 / cs.length);
    if (ANT && S.t - ANT.t < .05 && ANT.cena !== S.cena) { const dp = ANT.pos.distanceTo(agora.pos), ang = Math.acos(clamp(ANT.dir.dot(agora.dir), -1, 1)) * 180 / Math.PI;
      if (dp < .5 && ang < 10) err.push(`CORTE sem mudar a câmera (${ANT.cena} → ${S.cena}: ${dp.toFixed(2)} m, ${ang.toFixed(1)}°)`);
      const C = ANT.centro || agora.centro; let angC = 0; if (C) { const u = ANT.pos.clone().sub(C).normalize(), v = agora.pos.clone().sub(C).normalize(); angC = Math.acos(clamp(u.dot(v), -1, 1)) * 180 / Math.PI; }
      if (angC < ANG_CORTE) for (const [k, q] of Object.entries(agora.foco)) { const o = ANT.foco[k]; if (o && Math.abs(q.alt / o.alt - 1) < .15 && Math.abs(q.x - o.x) < .10) err.push(`JUMP CUT de ${k} (${ANT.cena} → ${S.cena}: ângulo visto do foco ${angC.toFixed(1)}° < ${ANG_CORTE}°, tamanho ${((q.alt / o.alt - 1) * 100).toFixed(0)}%, posição ${((q.x - o.x) * 100).toFixed(0)}%)`); } }
    ANT = agora; });
  // OBJETO
  objeto(res, LUG, vis);
  // CHAO
  unico(res, 'chao', err => { const c = lisoChao(); if (c.pct > 15) err.push(`CHAO: ${c.pct.toFixed(0)}% dos blocos 6x6 do terço inferior estão lisos (> 15%)`); if (c.bl < 1) err.push(`CHAO: canto inferior esquerdo chapado (desvio ${c.bl.toFixed(2)} < 1,0)`); if (c.br < 1) err.push(`CHAO: canto inferior direito chapado (desvio ${c.br.toFixed(2)} < 1,0)`); });
  // ABERTO
  if (S.aberto) { const dy = cam.position.y - S.alvo.y; if (dy < 1.2) res.caixas.push(`ABERTO com a câmera só ${dy.toFixed(2)} m acima do alvo (< 1,2)`);
    for (const q of res.foco) if (!q.invisivel && q.yTopo < -0.2) res.caixas.push(`ABERTO: ${q.k} com a cabeça abaixo de 60% da altura`); }
  // CRESCE
  if (cards.jesus.m.visible) unico(res, 'cresce', err => { const e = cards.jesus.m.scale.x;
    if (e > ESCALA_MAX + 1e-6) err.push(`CRESCE: Jesus com escala ${e.toFixed(3)} > ${ESCALA_MAX}`);
    for (const k of vis) if (k !== 'jesus' && ['maria', 'jose', 'm1', 'm2', 'm3'].includes(k) && cards[k].m.scale.x <= e) err.push(`CRESCE: Jesus (${e.toFixed(2)}) não é menor que ${k}`);
    if (ESC_ANT && ESC_ANT.cena === S.cena && S.t - ESC_ANT.t < .04 && Math.abs(e - ESC_ANT.e) > .004) err.push(`CRESCE: a escala de Jesus salta ${Math.abs(e - ESC_ANT.e).toFixed(4)} num quadro (> 0,004)`);
    ESC_ANT = { t: S.t, cena: S.cena, e }; });
  // CORRE
  if (S.cena.startsWith('12')) unico(res, 'corre', err => { const cur = {}; for (const k of ['maria', 'jose']) cur[k] = cards[k].m.position.clone();
    if (VEL_ANT && VEL_ANT.cena === S.cena && S.t - VEL_ANT.t < .15) for (const k of ['maria', 'jose']) { const v = Math.hypot(cur[k].x - VEL_ANT.cur[k].x, cur[k].z - VEL_ANT.cur[k].z) / (S.t - VEL_ANT.t); if (v < 1.8) err.push(`CORRE: ${k} a ${v.toFixed(2)} m/s no plano 12 (< 1,8)`); }
    VEL_ANT = { t: S.t, cena: S.cena, cur }; });
}
function teste(T, t) {
  TESTE_LUZ.length = 0; TESTE_AR.length = 0; TESTE_CHAO = null;
  if (T === 'chao_lim') TESTE_CHAO = { lisos: 28 }; if (T === 'chao_lim_ok') TESTE_CHAO = { lisos: 27 };   // 180 blocos no terço de baixo: 28 = 15,6% (> 15) falha; 27 = 15,0% passa
  if (T === 'canto_lim') TESTE_CHAO = { canto: .99 }; if (T === 'canto_lim_ok') TESTE_CHAO = { canto: 1.01 };
  const lim = (s, b0, bi, f) => { let lo = b0, hi = bi; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (f(m) < s) lo = m; else hi = m; } return lo; };
  const R3 = () => V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize();
  if ((T === 'aresta' || T === 'aresta_ok') && S.cena.startsWith('22') && cards.jose.m.visible) { const h = cabeca('jose'), Rr = R3(), back = fw().setY(0).normalize(), B0 = h.T.clone().addScaledVector(back, 1.2), r = .05, alvo = (T === 'aresta' ? .019 : .0215) * W;
    const gap = s => { const Q = B0.clone().addScaledVector(Rr, s), e = PX(proj(Q.x, h.T.y, Q.z)), e1 = PX(proj(Q.x + .5, h.T.y, Q.z)); return Math.abs(e[0] - h.c[0]) - r * Math.abs(e1[0] - e[0]) / .5 - .95 * h.rH; };
    const s = lim(alvo, 0, 3, gap), Q = B0.clone().addScaledVector(Rr, s); TESTE_AR.push({ x: Q.x, z: Q.z, y0: 0, y1: 3, r, nome: `poste de teste a ${(alvo / W * 100).toFixed(2)}%`, teste: true }); }
  if ((T === 'luz' || T === 'luz_ok') && S.cena.startsWith('22') && cards.jose.m.visible) { const h = cabeca('jose'), Rr = V3(1, 0, 0).applyQuaternion(cam.quaternion), q1 = PX(proj(h.C.x + Rr.x, h.C.y + Rr.y, h.C.z + Rr.z)), d1 = Math.hypot(q1[0] - h.c[0], q1[1] - h.c[1]), dm = (T === 'luz' ? 2.18 : 2.22) * h.rH / d1;
    TESTE_LUZ.push({ P: V3(h.C.x + Rr.x * dm, h.C.y + Rr.y * dm, h.C.z + Rr.z * dm), nome: `chama de teste a ${T === 'luz' ? '2,18' : '2,22'} raios`, quando: () => true, teste: true }); }
  if (T === 'assento' && S.cena.startsWith('16')) { cam.fov = 9; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
  if (T === 'assento_ok' && S.cena.startsWith('16')) { /* o plano como está: o banco aparece ao lado do corpo */ }
  // SENTA: 'senta' põe o banco da rodada 3 (frente em −2,26) no close 17; 'senta_lim'/'senta_lim_ok' recuam o banco até a beira ficar a 30,1 px (falha) / 29,9 px (passa) do quadril de Jesus
  if (['senta', 'senta_lim', 'senta_lim_ok'].includes(T) && S.cena.startsWith('17') && cards.jesus.m.visible) { const z0 = BANCO_M.position.z, P0 = cards.jesus.m.position; S.resets.push(() => { BANCO_M.position.z = z0; BANCO_M.updateMatrixWorld(true); });
    const dpx = dz => { BANCO_M.position.z = z0 - dz; const bb = bancoBB(), a = PX(proj(P0.x, bb.max.y, bb.max.z)), b = PX(proj(P0.x, bb.max.y, P0.z)); return Math.hypot(a[0] - b[0], a[1] - b[1]); };
    if (T === 'senta') { BANCO_M.position.z = z0 - (ZF - -2.26); bancoBB(); }
    else { const dz = lim(T === 'senta_lim' ? 30.1 : 29.9, 0, .5, dpx); BANCO_M.position.z = z0 - dz; if (T === 'senta_lim') BANCO_M.position.z -= 1e-6; bancoBB(); } }
  if ((T === 'facho' || T === 'facho_ok') && LUZDE.length) { const { quem, f } = LUZDE[0], m = cards[quem].m, Rr = R3(), y = m.position.y + 1.0, c = proj(m.position.x, y, m.position.z)[0], hw = Math.abs(proj(m.position.x + Rr.x * .45 * m.scale.x, y, m.position.z + Rr.z * .45 * m.scale.x)[0] - c), x0 = f.position.x, z0 = f.position.z;
    const off = s => Math.abs(proj(x0 + Rr.x * s, y, z0 + Rr.z * s)[0] - c) / hw; const s = lim(T === 'facho' ? 1.01 : .99, 0, 4, off); f.position.x = x0 + Rr.x * s; f.position.z = z0 + Rr.z * s; }
  if (T === 'pulo' && S.cena.startsWith('21') && t > TL.palavra('aflita') + .2 && t < TL.palavra('aflita') + .25 && S.pose.maria) { const [u, v] = bracoPos(S.pose.maria.arms, -1).mao; Object.assign(S.pose.maria.arms, ikG(-1, u + 61, v)); }
  if (T === 'pulo_ok' && S.cena.startsWith('21') && t > TL.palavra('aflita') + .2 && t < TL.palavra('aflita') + .25 && S.pose.maria) { const [u, v] = bracoPos(S.pose.maria.arms, -1).mao; Object.assign(S.pose.maria.arms, ikG(-1, u + 59, v)); }
  if ((T === 'corte' || T === 'corte_ok') && S.cena.startsWith('22') && ANT && t < S.plano.a + .05) { const Rr = R3(), dd = T === 'corte' ? .49 : .51, alvo = ANT.pos.clone().add(ANT.dir); cam.position.copy(ANT.pos).addScaledVector(Rr, dd); cam.lookAt(alvo.addScaledVector(Rr, dd)); cam.updateMatrixWorld(); }
  if ((T === 'aberto' || T === 'aberto_ok') && S.cena.startsWith('16')) { const p = cam.position; cam.position.set(p.x, S.alvo.y + (T === 'aberto' ? 1.19 : 1.21), p.z); cam.lookAt(S.alvo); cam.updateMatrixWorld(); }
  // CRESCE no limite exato: neste quadro a escala fica a 0,0041 (falha) ou 0,0039 (passa) da escala do quadro anterior
  if ((T === 'cresce' || T === 'cresce_ok') && S.cena.startsWith('31') && t > TL.palavra('crescendo') + .5 && t < TL.palavra('crescendo') + .55 && ESC_ANT && ESC_ANT.cena === S.cena && Math.abs(S.t - ESC_ANT.t) > 1e-6) cards.jesus.m.scale.setScalar(ESC_ANT.e + (T === 'cresce' ? .0041 : .0039));
  if (T === 'corre' && S.cena.startsWith('12')) { cards.jose.m.position.x -= (1.85 - 1.79) * (t - S.plano.a); }
  if (T === 'corre_ok' && S.cena.startsWith('12')) { cards.jose.m.position.x -= (1.85 - 1.81) * (t - S.plano.a); }
  if (['chao', 'chao_ok', 'chao_canto', 'chao_canto_ok'].includes(T)) { if (!TAPA) { TAPA = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: '#808080', toneMapped: false })); scene.add(TAPA); S.resets.push(() => { TAPA.visible = false; }); }
    const d = .5, vh = 2 * d * Math.tan(cam.fov * Math.PI / 360), vw = vh * W / H, g = { chao: [1, 16 / 192], chao_ok: [1, 10 / 192], chao_canto: [24 / 108, 24 / 192], chao_canto_ok: [12 / 108, 12 / 192] }[T], fx = g[0], fy = g[1];
    const cx = -.5 + fx / 2, cy = -.5 + fy / 2; TAPA.visible = true; TAPA.scale.set(fx * vw * (fx === 1 ? 1.1 : 1), fy * vh, 1);
    TAPA.position.copy(cam.position).addScaledVector(fw(), d).addScaledVector(V3(0, 1, 0).applyQuaternion(cam.quaternion), cy * vh).addScaledVector(V3(1, 0, 0).applyQuaternion(cam.quaternion), (fx === 1 ? 0 : cx) * vw); TAPA.quaternion.copy(cam.quaternion); }
  if (T === 'semturb') DEF.m1.turbante2 = '#e8b840';
  // OBJETO: o saco onde estava (2,6; −3,4) com Jesus em x 2,9 precisa falhar; caixa com a face a 0,01 m para dentro (falha) / para fora (passa) da coluna da borda (±0,2 m × escala)
  if (T === 'objeto' && S.cena.startsWith('29')) TESTE_OBJ.visible = true;
  if ((T === 'objeto_lim' || T === 'objeto_lim_ok') && S.cena.startsWith('29')) { const m = cards.jesus.m, a = yawDe(m), r = V3(Math.cos(a), 0, -Math.sin(a)), d = OBJ_W * m.scale.x + (T === 'objeto_lim' ? -.01 : .01) + .15;
    TESTE_CX.visible = true; TESTE_CX.position.set(m.position.x + r.x * d, m.position.y, m.position.z + r.z * d); TESTE_CX.rotation.set(0, a, 0); TESTE_CX.position.y += .35; }
  // JUMP CUT: no 1º quadro do 23, a câmera do 23 de antes (−0,7; 1,6; 7,9 → −0,1; 1,0; −0,8, fov 38) precisa falhar; girada 19,9° (falha) / 20,1° (passa) em volta do centro do foco
  const CORTE_ANTES = 45.7, ehCorteAntes = S.cena.startsWith('22') && t >= CORTE_ANTES - 1e-6 && t < CORTE_ANTES + .03;   // o quadro do corte 22→23 de antes
  if (['jump', 'jump_lim', 'jump_lim_ok'].includes(T) && S.cena.startsWith('22') && t >= CORTE_ANTES - 1e-6) S.cena = '23 (o corte de antes, teste)';
  if (T === 'jump' && ehCorteAntes) { cam.position.set(-.7, 1.6, 7.9); cam.fov = 38; cam.updateProjectionMatrix(); cam.lookAt(-.1, 1.0, -.8); cam.updateMatrixWorld(); }
  if ((T === 'jump_lim' || T === 'jump_lim_ok') && ehCorteAntes && ANT && ANT.centro) { const C = ANT.centro, v = ANT.pos.clone().sub(C), vh = v.clone().normalize(), up = V3(0, 1, 0), eixo = up.clone().sub(vh.clone().multiplyScalar(up.dot(vh))).normalize(), th = (T === 'jump_lim' ? 19.9 : 20.1) * Math.PI / 180;
    cam.position.copy(C).add(v.clone().applyAxisAngle(eixo, th)); cam.fov = 38; cam.updateProjectionMatrix(); cam.lookAt(cam.position.clone().add(ANT.dir.clone().applyAxisAngle(eixo, th))); cam.updateMatrixWorld(); }
}
window.PLANOS = desenha.lista;
contrato({ DUR: TL.DUR, render: desenha, extras, teste, nuvensDoPlano: () => {},
  cita: [[.8, 3.4, ['maria', 'jose']], [4.7, 6.5, ['jesus']], [7.0, 8.6, ['maria', 'jose', 'jesus']], [12.3, 13.1, ['jesus']], [18.45, 19.7, ['jesus']], [29.0, 30.5, ['jesus']], [40.4, 42.4, ['maria']], [42.6, 44.8, ['maria', 'jesus']],
    [46.4, 47.2, ['jose', 'jesus']], [50.3, 51.9, ['jesus']], [52.2, 53.5, ['maria', 'jose', 'jesus']], [56.5, 58.3, ['maria', 'jose', 'jesus']], [58.9, 60.6, ['jesus', 'maria', 'jose']], [61.1, 62.6, ['jesus']],
    [62.95, 65.5, ['maria']], [66.1, 68.0, ['jesus']], [68.4, 70.1, ['jesus']], [70.4, 71.9, ['jesus', 'pg1', 'pg2']]] });
