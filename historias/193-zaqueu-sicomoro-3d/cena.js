// 193 · Zaqueu sobe no sicômoro (Lucas 19,1-10) — cenário em 3D (lib/mundo3d.js), personagens 2D (cartões).
// Lugares próprios desta história (nada do piloto 182 nem da 189): a ARCADA da coletoria na saída do palmeiral (manhã cedo, sol baixo do leste),
// a ESTRADA do palmeiral com o canal de rega, os muretes de pedra e o SICÔMORO na curva (manhã), a PORTA da casa de Zaqueu numa rua de Jericó
// (tarde clara, parreira sobre o portal de verga reta) e o TERRAÇO no telhado da casa (pôr do sol, pérgola, mesa baixa, a cidade lá embaixo).
import { S } from './lib/estado.js';
import { ease, lerp, clamp, sm, rnd } from './lib/math.js';
import { elenco, pessoa, cards, passo, poseCartao, topoCartao, rostoCartao, maoNo, maoW, segura } from './lib/cast.js';
import { gesto, reta as retaLib, misturaPose, flexiona, ikG, ikRamo, OMBRO, bracoPos, SOLTO_O, corre, conchaDe } from './lib/arms.js';
// a mão de A até B sem o cotovelo trocar de lado no primeiro quadro (misturaPose: nas pontas devolve exatamente A e B)
const reta = (A, B, k) => k <= 0 ? { ...A } : k >= 1 ? { ...B } : misturaPose(A, B, k);
import { TU_D, TU_E, PEITO_I, PALMAS_C, LIVRE, ABRE_P, CONCHA_P } from './lib/poses.js';
import { B, fala } from './lib/expr.js';
import { camAt, camMove } from './lib/camera.js';
import { mkCil, mkPoca, luzSobre, glowPeito } from './lib/fx.js';
import { tempos } from './lib/timeline.js';
import { contrato } from './lib/audit-page.js';
import { proj, cam, key, W, H, R } from './lib/stage.js';
import * as M from './lib/mundo3d.js';
const { THREE, V3, mat, bloco, parede, poe3, scene } = M;

const TL = await tempos('./175_zaqueu-encontra-jesus_timestamps.json'), P = TL.palavra, F = TL.fim;
TL.chaves(['chefe', 'publicanos', 'rico', 'marcada', 'ver', ['jesus', 1], 'passando', 'multidao', 'tampa', 'baixinho', 'corre', 'frente', 'sobe', 'arvore', 'figueira', 'enxergar',
  ['jesus', 2], 'chega', 'embaixo', ['olha', 1], 'cima', 'manda', ['zaqueu', 2], ['desce', 1], 'logo', ['hoje', 1], ['casa', 1], ['desce', 2], 'hora', 'recebe', 'feliz', 've', 'cochichar',
  'serio', 'hospedar', 'pecador', 'levanta', 'direto', 'dar', 'metade', 'pobres', 'enganei', 'devolvo', 'quatro', 'vezes', 'responde', ['hoje', 2], 'salvacao', ['casa', 2], 'filho', 'abraao',
  ['olha', 2], 'riscado', 'lista']);

// ═════════ ELENCO ═════════
// os que olham torto e cochicham (m1, m2, m3) têm pele clara: nenhum "mau" marcado por pele mais escura (a pobre, o lavrador e Pedro são os mais morenos)
elenco({
  zaqueu: { pele: '#d6a27a', manto: '#7a2450', barra: '#f0c040', faixa: '#f0c040', cabelo: '#2e1c12', estilo: 'curto', barba: '#2e1c12', colar: '#f0c040' },
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', faixa: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  pedro: { pele: '#8e5c3c', manto: '#3a6a9a', barra: '#e0c070', faixa: '#6a4020', cabelo: '#1e1410', estilo: 'curto', barba: '#1e1410' },
  joao: { pele: '#c89870', manto: '#c8783a', barra: '#f0dca8', faixa: '#5a3a20', cabelo: '#4a2a18', estilo: 'curto' },
  cob: { pele: '#c89a72', manto: '#5a6a3a', barra: '#e0c070', faixa: '#e0c070', cabelo: '#1a1210', estilo: 'curto', barba: '#1a1210' },
  m1: { pele: '#e4b892', manto: '#4a5a8a', barra: '#d8c8a0', faixa: '#8a6a3a', cabelo: '#8a8070', estilo: 'curto', barba: '#8a8070', rugas: true, capuz: '#d8ccb0' },
  m2: { pele: '#e8c09a', manto: '#9a4a3a', barra: '#e8d8b0', faixa: '#e8d8b0', cabelo: '#3a2418', estilo: 'longo', capuz: '#c8b8d8', cilios: true },
  m3: { pele: '#dfb28a', manto: '#3a7a6a', barra: '#d8b060', faixa: '#d8b060', cabelo: '#2a1a12', estilo: 'curto', barba: '#2a1a12' },
  p1: { pele: '#b07c54', manto: '#c87a3a', faixa: '#6a3a20', cabelo: '#2a1a12', estilo: 'curto', barba: '#2a1a12' },
  p2: { pele: '#d0a078', manto: '#6a4a8a', faixa: '#e0c070', cabelo: '#4a2a1a', estilo: 'longo', capuz: '#e8d0b8', cilios: true },
  p3: { pele: '#c08e66', manto: '#4a7a4a', faixa: '#e0c070', cabelo: '#1a1210', estilo: 'curto', barba: '#1a1210' },
  p4: { pele: '#dcae88', manto: '#a84a5a', faixa: '#e8d8b0', cabelo: '#d8d0c4', estilo: 'curto', barba: '#d8d0c4', rugas: true },
  pobre: { pele: '#9a6844', manto: '#8a7a5a', barra: '#c8b890', faixa: '#6a5a40', cabelo: '#1a1210', estilo: 'longo', capuz: '#b8a888', cilios: true },
  lavrador: { pele: '#a87450', manto: '#7a6a4a', barra: '#c8b890', faixa: '#4a3a2a', cabelo: '#2a1a12', estilo: 'curto', barba: '#2a1a12' },
}, { zaqueu: 2.4, jesus: 2.4, pedro: 2, joao: 2, cob: 1.8, m1: 2.2, m2: 2.2, m3: 2.2, p1: 1.6, p2: 1.6, p3: 1.8, p4: 1.6, pobre: 2.2, lavrador: 2.2 });
M.cartoesNoMundo();
// Zaqueu é baixinho: o cartão dele é 0,84 do tamanho dos outros (em TODOS os planos); o homem alto da multidão (p4) é 1,06
const ESC = { zaqueu: .84, p4: 1.06, m2: .96, p2: .96, pobre: .96 };

// ═════════ LUZ ═════════
// a manhã cedo de Jericó (sol baixo do leste, céu azul-claro que desce ao pêssego), a tarde clara na rua da casa, o pôr do sol no terraço
const MANHA = { top: '#4f8ae8', mei: '#86b8f2', hor: '#cfe4fb', hs: '#ffe6d2', hg: '#8a6a50', hi: 1.05, kc: '#ffcc98', ki: 4.4, sol: [14, 6, 6], fog: '#f2d2bc', fn: 34, ff: 180, luz: '#fff4ea', exp: .95, ext: 18 };
const TARDE = { top: '#4a84e2', mei: '#86bcf2', hor: '#d6ecfc', hs: '#fff0e0', hg: '#8a6a4a', hi: 1.0, kc: '#ffe2bc', ki: 4.0, sol: [-8, 12, 7], fog: '#e8dccc', fn: 34, ff: 170, luz: '#fff6ec', exp: .92, ext: 16 };
const POENTE = { top: '#7a5ac8', mei: '#e89a9a', hor: '#ffc88a', hs: '#ffd8c0', hg: '#7a5040', hi: 1.1, kc: '#ffaa64', ki: 3.6, sol: [-14, 5, -7], fog: '#e8a888', fn: 30, ff: 160, luz: '#fff0e2', exp: 1.0, ext: 14 };
let L, LUGAR = '', CLIMA = null;
// exposição só do MUNDO por plano (os cartões não passam pelo mapa de tons: o fundo atrás do rosto fica mais calmo que o rosto — regra 4 do guia)
const EXPF = { '01': .9, '02': 1.1, '04': .85, '05': .92, '06': .85, '07': .78, '10': .8, '11': .75, '12': .78, '13': .85, '14': .8, '20': .85 };
const vai = (n, C, alvo) => { M.mostra(n); LUGAR = n; const f = EXPF[S.cena.slice(0, 2)] ?? 1; CLIMA = C; L = M.clima(f === 1 ? C : { ...C, exp: C.exp * f }, alvo); S.fora = true; };
// o sol vai para trás do que se filma, um pouco de lado: a sombra de cada um cai para a frente e para o lado, à vista (regra 3 do guia)
const SOL_LADO = {};
// lê a câmera e o SOL_LADO do plano: roda UMA vez por quadro, em desenha(), DEPOIS da função do plano (dentro do vai() pegava a câmera do quadro anterior: regra 198)
const dirSol = () => { const f = cam.getWorldDirection(new THREE.Vector3()).setY(0).normalize(), a = (SOL_LADO[S.cena.slice(0, 2)] ?? 1) * .65, c = Math.cos(a), s = Math.sin(a); return V3(f.x * c - f.z * s, 0, f.x * s + f.z * c); };
function ajustaSol() { if (!CLIMA) return; const d = dirSol(), dh = Math.hypot(CLIMA.sol[0], CLIMA.sol[2]); key.position.copy(key.target.position).addScaledVector(d, dh).add(V3(0, CLIMA.sol[1], 0)); key.updateMatrixWorld(); }

// ═════════ AJUDANTES ═════════
const POSE_X = {};
S.resets.push(() => { for (const k in POSE_X) delete POSE_X[k]; });
const G = (k, x, z, p, y = 0) => { if (ESC[k]) S.esc[k] = ESC[k]; const s = S.esc[k] || 1; pessoa(k, x, z, { e: 'serenoN', blink: B(S.t, k.length * 7 + x * 3), look: 0, semSombra: true, ...SOLTO_O, ...p }, L, y);
  POSE_X[k] = p; if (!p.semContato) M.contatoEm(x, y, z, .95 * s, .6 * s); };
const k01 = (t, a, b) => ease(t, a, b);

// ═════════ LUGARES ═════════
// ARESTAS[lugar] = arestas verticais (pilares, batentes, troncos, postes): nenhuma encosta numa cabeça (regras 109/120/174)
const ARESTAS = {};
const arestaEm = (lg, x, z, y0, y1, r, nome) => (ARESTAS[lg] ||= []).push({ x, z, y0, y1, r, nome });
const pedrinhas = (g, n, x0, x1, z0, z1, cor, s0 = .05, sem = 1, y = 0) => { for (let k = 0; k < n; k++) M.pedra3(g, lerp(x0, x1, rnd(k * 3 + sem)), lerp(z0, z1, rnd(k * 7 + sem)), s0 * (.6 + rnd(k * 11 + sem)), y, cor, k + sem); };
const tufo = (g, x, z, s = 1, cor = '#7a8a3a', y = 0, i = 1) => { const m = mat('liso', cor, { side: THREE.DoubleSide, roughness: .8 }); for (let k = 0; k < 7; k++) { const a = k * 2.4 + i, h = (.28 + .2 * rnd(k + i * 5)) * s; poe3(g, new THREE.ConeGeometry(.025 * s, h, 4), m, x + Math.cos(a) * .06 * s, y + h / 2, z + Math.sin(a) * .06 * s, { r: [Math.cos(a) * .35, 0, Math.sin(a) * .35], sombra: false }); } };

// — ARCADA da coletoria: três arcos de pedra calcária, o balcão de pedra com tampo de madeira, pilhas de moedas, o baú, jarros; fora, a estrada e o palmeiral —
const posto = M.lugar('posto');
{ const g = posto, pc = mat('blocos', '#e4cca0'), pc2 = mat('blocos', '#d4b688');
  M.terreno(170, 150, 85, 75, (x, z) => { const r = Math.hypot(x, (z - 3) * .8); return r < 12 ? 0 : (M.fbm(x * .1 + 7, z * .1 + 3, 3) - .35) * 1.6 * clamp((r - 12) / 12); }, mat('areia', '#d8b688'), g);
  poe3(g, bloco(10.4, .06, 4.6, .02), mat('lajes', '#cfb48c'), 0, -.05, -2.25);
  poe3(g, parede(10.6, 4.3, .55, [-3.45, 0, 3.45].map(x => ({ x, y: 0, w: 2.5, h: 3.3, arco: true })), .05), pc, 0, 0, 0);
  poe3(g, bloco(11, .28, .9, .04), pc2, 0, 4.3, -.2); poe3(g, bloco(10.6, .3, 4.9, .04), pc2, 0, 4.25, -2.5);
  poe3(g, parede(10.6, 4.3, .5, [{ x: 2.8, y: 0, w: 1.1, h: 2.3 }, { x: -2.6, y: 1.9, w: .7, h: .9, arco: true }], .05), pc, 0, 0, -4.4);
  for (const s of [-1, 1]) poe3(g, bloco(.5, 4.3, 4.4, .05), pc, s * 5.05, 0, -2.4);
  poe3(g, new THREE.PlaneGeometry(1.1, 2.3), mat('liso', '#2a1a12'), 2.8, 1.15, -4.62, { sombra: false });
  for (const x of [-5.2, -1.72, 1.72, 5.2]) arestaEm('posto', x, 0, 0, 3.3, .35, 'pilar da arcada');
  // o balcão (pedra + tampo de madeira), as pilhas de moedas, a bolsa, o baú aberto com moedas, os jarros
  poe3(g, bloco(2.3, .9, .7, .04), mat('blocos', '#c8ae84'), -1.0, 0, -2.3); poe3(g, bloco(2.5, .07, .86, .02), mat('madeira', '#7a5230'), -1.0, .9, -2.3);
  for (let k = 0; k < 9; k++) { const h = .04 + rnd(k * 3) * .12; poe3(g, new THREE.CylinderGeometry(.055, .055, h, 20), M.ouro(), -1.8 + k * .17 + (rnd(k) - .5) * .05, .97 + h / 2, -2.25 + (rnd(k * 5) - .5) * .3); }
  M.saco(g, -.25, -2.3, .45, .97); M.caixote(g, .2, -3.6, .9, .55, .6, .2);
  for (let k = 0; k < 30; k++) poe3(g, new THREE.CylinderGeometry(.05, .05, .012, 16), M.ouro(), .2 + (rnd(k) - .5) * .7, .56 + rnd(k * 3) * .05, -3.6 + (rnd(k * 5) - .5) * .4, { r: [(rnd(k * 7) - .5) * .6, 0, (rnd(k * 9) - .5) * .6] });
  for (const [x, z, s, c] of [[-4.3, -3.9, 1.1, '#b8683c'], [-3.8, -4.0, .8, '#c88850'], [4.4, -3.8, 1.0, '#a8583a'], [4.0, -1.0, .7, '#c07848']]) M.vaso(g, x, z, s, c);
  // fora: a estrada que passa na frente (de lado), o palmeiral, muretes, a cidade no morro e as montanhas
  poe3(g, bloco(90, .03, 4.2, .01), mat('estuque', '#c4a67c'), 0, -.02, 6.5);
  for (const [x, z, h, i] of [[-6.8, 2.6, 6.2, 1], [7.4, 3.4, 7, 2], [-9.5, -2.5, 5.6, 3], [10, -3, 6.5, 4], [-13, 10, 7.5, 5], [12, 11, 6.8, 6], [-4, 12, 7.2, 7], [5, 13.5, 6, 8], [-18, 4, 7, 9], [17, 6, 7.4, 10], [0, 16, 8, 11], [-8, 17, 6.4, 12], [9, 18, 7.2, 13]]) M.palma3(g, x, z, h, 0, i);
  for (const s of [-1, 1]) for (let k = 0; k < 7; k++) poe3(g, bloco(2.2, .55 + rnd(k + s) * .2, .45, .08), mat('blocos', '#bfa07a'), s * (7 + k * 2.4), 0, 9.1 + rnd(k * 3) * .2, { r: [0, (rnd(k * 5) - .5) * .1, 0] });
  for (const [x, z, s, c] of [[2.6, 1.3, 1.1, '#b8683c'], [3.1, 1.6, .75, '#c88850'], [-3.0, 1.5, .9, '#a8583a']]) M.vaso(g, x, z, s, c); M.saco(g, -2.4, 1.9, 1.1); M.saco(g, -2.0, 2.3, .9); M.caixote(g, 3.4, 2.4, .8, .5, .6, .4);
  pedrinhas(g, 110, -6, 7, .6, 9, '#b89a74', .05, 3); for (let k = 0; k < 40; k++) tufo(g, (rnd(k * 5) - .5) * 14, 1 + rnd(k * 9) * 8, .9, k % 2 ? '#8a8a3a' : '#6a7a34', 0, k);
  for (let k = 0; k < 40; k++) poe3(g, new THREE.CylinderGeometry(.1 + rnd(k) * .12, .14 + rnd(k) * .12, .02, 9), mat('estuque', '#bc9a70'), (rnd(k * 29) - .5) * 12, .0, .8 + rnd(k * 31) * 8, { sombra: false, r: [0, rnd(k) * 3, 0] });
  for (let k = 0; k < 10; k++) { const x = -20 + k * 4.4, h = 3 + rnd(k) * 2.4; M.casa3(g, x, 46 + rnd(k * 3) * 4, 4, h, 4, { y: 2.6, r: Math.PI + (rnd(k * 7) - .5) * .3, cor: ['#e6cfa6', '#dcc094', '#ecd6b0'][k % 3], i: k + 30, lados: false, cupula: k % 4 === 1 }); }
  poe3(g, bloco(48, 3.2, 3, .1), mat('blocos', '#d2b088'), -2, 0, 43, { sombra: false });
  for (const [x, z, r, h, i] of [[-60, 80, 60, 22, 1], [40, 90, 70, 26, 2], [0, -70, 60, 18, 3], [-70, -40, 50, 20, 4]]) M.colina(g, x, z, r, h, '#c8a088', i); }

// — ESTRADA do palmeiral: chão de terra com sulcos, muretes de pedra, canal de rega, tamareiras em fileiras, as casas da cidade a oeste, o SICÔMORO na curva —
const estrada = M.lugar('estrada');
const SIC = { x: 2.6, z: -2.9 };   // o pé do sicômoro (lado norte da estrada)
const COPA = [];                   // tufos da copa no mundo {P, r} (regra própria COPA)
let PISO_GALHO = null;             // o ponto onde Zaqueu pisa, no galho que sai para a estrada
{ const g = estrada;
  M.terreno(200, 170, 100, 85, (x, z) => { const r = Math.max(0, Math.abs(z) - 7); return r ? (M.fbm(x * .08 + 3, z * .08 + 9, 3) - .3) * 2.2 * clamp(r / 14) : 0; }, mat('areia', '#d4b080'), g);
  poe3(g, bloco(120, .03, 4.4, .01), mat('estuque', '#c6a274'), 0, -.02, .2);
  for (let k = 0; k < 40; k++) poe3(g, bloco(1.4 + rnd(k) * 2, .012, .08, .004), mat('estuque', '#a8845c'), -30 + k * 1.6, .0, .2 + (k % 2 ? .55 : -.6) + (rnd(k * 3) - .5) * .2, { sombra: false });
  // muretes (com uma brecha no pé da árvore) e o canal de rega com bordas de pedra
  for (const [z, s] of [[-2.35, 1], [2.75, 2]]) for (let k = 0; k < 22; k++) { const x = -26 + k * 2.5; if (z < 0 && Math.abs(x - SIC.x) < 2.4) continue; poe3(g, bloco(2.3, .5 + rnd(k * s) * .18, .42, .08), mat('blocos', '#bfa07c'), x, 0, z + (rnd(k * 7) - .5) * .08, { r: [0, (rnd(k * 3 + s) - .5) * .06, 0] }); }
  poe3(g, bloco(120, .02, .55, .005), mat('liso', '#4a7a9a', { roughness: .12, metalness: .1 }), 0, -.1, -4.6); for (const dz of [-.36, .36]) poe3(g, bloco(120, .16, .18, .04), mat('blocos', '#a8906c'), 0, -.06, -4.6 + dz);
  // tamareiras em fileiras dos dois lados, mais perto e mais longe
  for (let k = 0; k < 18; k++) for (const s of [-1, 1]) { const x = -22 + k * 3.6 + (s > 0 ? 1.8 : 0), z = s * (6 + (k % 3) * 3.2) + (rnd(k * 9 + s) - .5); if (Math.abs(x - SIC.x) < 3.5 && s < 0 && z > -9) continue; M.palma3(g, x, z, 5.4 + rnd(k * 3 + s) * 2.6, 0, k + (s > 0 ? 20 : 0)); }
  // a cidade a oeste: casas de adobe dos dois lados da estrada, a muralha no morro
  for (let k = 0; k < 7; k++) for (const s of [-1, 1]) { const w = 4 + rnd(k * 2 + s) * 1.6, h = 3 + rnd(k * 5 + s) * 3; M.casa3(g, -26 - k * 5.2, s * (5.2 + w / 2 * 0), w, h, 4, { r: s > 0 ? Math.PI : 0, cor: ['#e8d0a8', '#dcc094', '#efdcb6', '#d6b688'][k % 4], i: k * 2 + (s > 0) + 60, cupula: k % 3 === 1, escada: k % 4 === 2 }); }
  poe3(g, bloco(4, 9, 60, .1), mat('blocos', '#d0ae84'), -64, 0, 0); for (const z of [-24, -8, 8, 24]) poe3(g, bloco(6, 12, 6, .1), mat('blocos', '#c8a47a'), -64, 0, z);
  for (const [x, z, r, h, i] of [[-120, -60, 70, 26, 5], [-40, -110, 80, 30, 6], [60, -120, 70, 24, 7], [120, 40, 60, 20, 8], [30, 110, 70, 22, 9]]) M.colina(g, x, z, r, h, '#cc9e8a', i);
  pedrinhas(g, 70, -14, 16, -2, 2.4, '#b89a74', .05, 7); for (let k = 0; k < 40; k++) tufo(g, -16 + rnd(k * 5) * 32, (k % 2 ? 3.2 : -3.0) + (rnd(k * 9) - .5) * 1.4, .9, k % 3 ? '#8a8a3a' : '#6a7a34', 0, k);
  for (let k = 0; k < 18; k++) tufo(g, -8 + rnd(k * 13) * 20, 4.5 + rnd(k * 17) * 4, 1.1, '#7a8a3a', 0, k + 50);
  pedrinhas(g, 140, -10, 9, -3.6, 7.5, '#a88c68', .04, 77); for (let k = 0; k < 60; k++) tufo(g, -10 + rnd(k * 19) * 19, -3.5 + rnd(k * 23) * 11, .8, k % 2 ? '#8a8a3a' : '#7a7030', 0, k + 90);
  for (let k = 0; k < 50; k++) poe3(g, new THREE.CylinderGeometry(.1 + rnd(k) * .12, .14 + rnd(k) * .12, .02, 9), mat('estuque', '#b8946a'), -10 + rnd(k * 29) * 19, .0, -3.4 + rnd(k * 31) * 11, { sombra: false, r: [0, rnd(k) * 3, 0] });
  // o SICÔMORO: tronco curto e grosso de casca cinza-amarelada, a pernada grossa que sai de LADO (para o leste, por baixo e para fora da copa: é nela que ele pisa),
  //   a copa larga em domo, mais alta, e os figos colados no tronco e nas pernadas
  const T = new THREE.Group(); T.position.set(SIC.x, 0, SIC.z); g.add(T); const casca = mat('madeira', '#a89a74', { metros: .7, bumpScale: 3 });
  poe3(T, M.torno([[0, 0], [.95, 0], [.7, .12], [.52, .45], [.46, 1.0], [.48, 1.5], [.55, 1.75], [.3, 1.95], [0, 1.95]], 40), casca);
  const galho = (pts, r0, r1) => { const c = new THREE.CatmullRomCurve3(pts.map(p => V3(...p))), geo = new THREE.TubeGeometry(c, 30, 1, 14), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.floor(i / 15) / 30, C = c.getPointAt(a), r = lerp(r0, r1, a); p.setXYZ(i, C.x + (p.getX(i) - C.x) * r, C.y + (p.getY(i) - C.y) * r, C.z + (p.getZ(i) - C.z) * r); } geo.computeVertexNormals(); poe3(T, geo, casca); return c; };
  const ESTR = galho([[.1, 1.55, .05], [.6, 1.85, .22], [1.2, 2.0, .42], [1.9, 2.1, .62], [2.65, 2.32, .78]], .27, .11);   // a pernada de lado (onde ele pisa)
  galho([[0, 1.7, 0], [-.6, 2.6, -.2], [-1.0, 3.6, -.2], [-1.1, 4.6, -.1]], .3, .1); galho([[0, 1.75, 0], [.5, 2.8, -.5], [.75, 3.8, -.6], [.8, 4.6, -.5]], .28, .1);
  galho([[0, 1.8, 0], [.1, 2.9, -.2], [0, 3.9, -.1], [.1, 4.6, 0]], .3, .12); galho([[0, 1.7, 0], [-.3, 2.8, -.8], [-.5, 4.0, -1.0]], .22, .09); galho([[0, 1.7, 0], [-.5, 2.8, -.3], [-.85, 4.0, -.2]], .22, .09);
  const APOIO = galho([[2.5, 2.25, .76], [2.62, 2.85, .79], [2.72, 3.3, .81], [2.8, 3.6, .83]], .07, .045);   // o raminho que sobe da pernada: onde a mão direita dele segura
  for (let k = 0; k < 6; k++) { const a = k * 1.05 + .3; galho([[0, .25, 0], [Math.cos(a) * .65, .12, Math.sin(a) * .65], [Math.cos(a) * 1.05, -.02, Math.sin(a) * 1.05]], .16, .05); }
  const folhas = ['#5a9a3a', '#6aa846', '#4a8a34', '#78b452'];
  const tufoCopa = (x, y, z, r, i) => { const geo = new THREE.IcosahedronGeometry(r, 3), p = geo.attributes.position; for (let q = 0; q < p.count; q++) { const a = p.getX(q), b = p.getY(q), c = p.getZ(q), f = .76 + .5 * M.fbm(a * 2.6 / r + i * 5 + 40, b * 2.6 / r + c * 2 / r + 30, 3); p.setXYZ(q, a * f, b * f * .8, c * f); } geo.computeVertexNormals();
    poe3(T, geo, mat('liso', folhas[i % 4], { flatShading: true, roughness: .8, emissive: '#22420f', emissiveIntensity: .5 }), x, y, z); COPA.push({ P: V3(SIC.x + x, y, SIC.z + z), r: r * 1.1 }); };
  // a copa: tufos na metade de cima de uma casca de elipsoide (centro (−0,1; 5,05; −0,15), raios 1,65 × 0,85 × 1,15) e um tufo grande no meio:
  //   a copa começa a ~4 m, acima da cabeça de Zaqueu na pernada (3,65 m) — nada de folhagem atrás da cabeça (regra 174)
  for (let i = 0; i < 30; i++) { const u = (i + .5) / 30, th = Math.acos(1 - 2 * u), ph = i * 2.39996, x = 1.15 * Math.sin(th) * Math.cos(ph) - .15, y = 4.8 + .7 * Math.cos(th), z = .85 * Math.sin(th) * Math.sin(ph) + .05; if (y < 4.7) continue; tufoCopa(x, y, z, .6 + rnd(i * 3) * .18, i); }
  tufoCopa(-.15, 4.9, 0, .9, 40); for (const [x, z, i] of [[-.85, -.05, 41], [.5, -.4, 42], [-.45, .7, 43], [.3, .6, 44]]) tufoCopa(x, 4.65, z, .66, i);
  const figo = mat('liso', '#d88a4a', { roughness: .5 }); for (let k = 0; k < 46; k++) { const y = .9 + rnd(k * 3) * .9, a = 2.0 + rnd(k * 7) * 4.0, r = .5; poe3(T, new THREE.SphereGeometry(.045, 10, 8), figo, Math.cos(a) * r, y, Math.sin(a) * r, { sombra: false }); }
  for (let k = 0; k < 14; k++) { const q = ESTR.getPointAt(.4 + rnd(k * 5) * .4), a = rnd(k * 9) * 6.28; poe3(T, new THREE.SphereGeometry(.04, 10, 8), figo, q.x, q.y - .18 + Math.sin(a) * .04, q.z - .2, { sombra: false }); }
  poe3(g, new THREE.CylinderGeometry(2.4, 3.2, .3, 40), mat('areia', '#c8a070'), SIC.x, -.17, SIC.z); pedrinhas(g, 18, SIC.x - 2.4, SIC.x + 2.4, SIC.z - 2, SIC.z + .6, '#a89070', .07, 31, .1);
  const q = ESTR.getPointAt(.9); PISO_GALHO = V3(SIC.x + q.x, q.y + lerp(.27, .11, .9), SIC.z + q.z);
  const a2 = APOIO.getPointAt(.55); estrada.userData.apoio = V3(SIC.x + a2.x, a2.y, SIC.z + a2.z); estrada.userData.estr = ESTR; estrada.userData.T = T;
  arestaEm('estrada', SIC.x, SIC.z, 0, 1.9, .5, 'tronco do sicômoro'); }

// — PORTA da casa de Zaqueu: sobrado de pedra rebocada, portal de verga reta com degrau, as duas folhas abertas para dentro, parreira na pérgola, vasos; a rua de lajes e as casas da frente —
const porta = M.lugar('porta');
{ const g = porta, rb = mat('estuque', '#ecd8b4'), pd = mat('blocos', '#d6bc92');
  M.terreno(160, 140, 60, 50, (x, z) => 0, mat('areia', '#ccae84'), g); poe3(g, bloco(60, .05, 9.5, .02), mat('lajes', '#cbb08a'), 0, -.04, 3.2);
  poe3(g, parede(9, 6.2, .5, [{ x: 0, y: 0, w: 1.7, h: 2.5 }, { x: -2.9, y: 1.4, w: .8, h: 1.0, arco: true }, { x: 2.9, y: 1.4, w: .8, h: 1.0, arco: true }, { x: -2.0, y: 4.0, w: .7, h: .9, arco: true }, { x: 2.0, y: 4.0, w: .7, h: .9, arco: true }], .05), rb, 0, 0, 0);
  poe3(g, bloco(9, 6.2, 6, .05), rb, 0, 0, -3.5); poe3(g, bloco(9.4, .35, 6.6, .05), pd, 0, 6.2, -3.2);
  for (const s of [-1, 1]) poe3(g, bloco(.32, 2.75, .62, .04), pd, s * 1.02, 0, .12); poe3(g, bloco(2.5, .36, .66, .04), pd, 0, 2.62, .12); poe3(g, bloco(2.3, .14, .9, .03), pd, 0, 0, .35);
  poe3(g, new THREE.PlaneGeometry(1.7, 2.5), mat('liso', '#3a2418'), 0, 1.25, -.6, { sombra: false });
  for (const s of [-1, 1]) { const f = poe3(g, bloco(.82, 2.4, .08, .02), mat('madeira', '#6e4426'), s * .86, 0, -.5, { r: [0, s * 1.2, 0] }); }
  for (const s of [-1, 1]) { arestaEm('porta', s * 1.02, .12, 0, 2.75, .2, 'batente'); arestaEm('porta', s * 2.4, 2.5, 0, 2.7, .08, 'poste da parreira'); poe3(g, new THREE.CylinderGeometry(.08, .1, 2.7, 12), mat('madeira', '#7a5230'), s * 2.4, 1.35, 2.5); }
  for (const z of [.4, 1.2, 2.0]) poe3(g, bloco(5.2, .12, .14, .02), mat('madeira', '#7a5230'), 0, 2.72, z); poe3(g, bloco(.14, .14, 2.4, .02), mat('madeira', '#7a5230'), -2.4, 2.84, 1.3); poe3(g, bloco(.14, .14, 2.4, .02), mat('madeira', '#7a5230'), 2.4, 2.84, 1.3);
  for (let k = 0; k < 14; k++) { const x = -2.3 + (k % 7) * .77, z = .5 + Math.floor(k / 7) * 1.4 + rnd(k) * .3; const geo = new THREE.IcosahedronGeometry(.42 + rnd(k * 3) * .15, 2); poe3(g, geo, mat('liso', ['#6aa846', '#5a9a3a', '#78b452'][k % 3], { flatShading: true, emissive: '#22420f', emissiveIntensity: .5 }), x, 3.0 + rnd(k * 5) * .2, z, { s: [1.2, .55, 1] }); }
  for (const [x, z] of [[-1.6, .9], [1.6, .9]]) { M.vaso(g, x, z, 1.0, '#b8683c'); tufo(g, x, z, 1.6, '#4e7a38', .55, x > 0 ? 3 : 4); }
  for (const s of [-1, 1]) M.casa3(g, s * 9.6, -1.2, 10, 4.8 + (s > 0 ? 1 : 0), 5, { cor: s > 0 ? '#e2c69a' : '#d8bc90', i: s > 0 ? 71 : 72, lados: false, acesa: false });
  for (let k = 0; k < 5; k++) M.casa3(g, -14 + k * 7, 10.5, 6.4, 4 + rnd(k) * 2.4, 5, { r: Math.PI, cor: ['#e6cfa6', '#dcc094', '#ecd6b0'][k % 3], i: k + 80, lados: false, acesa: false, cupula: k % 2 === 1 });
  M.palma3(g, 6.4, 3.0, 6.4, 0, 3); M.palma3(g, -6.6, 8.0, 6.8, 0, 6); M.palma3(g, 7.6, 8.4, 5.8, 0, 7);
  for (const [x, z, s, c] of [[5.0, 7.3, 1.0, '#b8683c'], [5.5, 7.6, .7, '#c88850'], [-4.6, 7.4, 1.1, '#a8583a']]) M.vaso(g, x, z, s, c); M.caixote(g, -5.4, 7.0, .9, .55, .6, .3); M.saco(g, 4.2, 1.6, 1);
  pedrinhas(g, 30, -6, 6, .8, 7, '#a89070', .04, 41); for (const [x, y, z, r, h, i] of [[-60, 0, -80, 60, 20, 1], [50, 0, -90, 60, 24, 2]]) M.colina(g, x, z, r, h, '#c8a088', i); }

// — TERRAÇO no telhado: lajes, parapeito no fundo e dos lados, mesa baixa de madeira, almofadas, pão, uvas, jarros, a pérgola com parreira só no lado leste;
//   lá embaixo os telhados de Jericó, as tamareiras e as montanhas ao poente —
const terraco = M.lugar('terraco');
const MESA = { x: 0, z: -1.0, w: 2.9, d: 1.0, h: .36 };   // banco atrás da mesa: z de −2,22 a −1,86 (quem senta fica em z −1,8)   // a mesa baixa (o tampo fica ENTRE a câmera e quem está sentado: regra 9)
const BOLSA = new THREE.Group(), METADE = new THREE.Group(), FIO = [], BANDEJA = new THREE.Group(), PILHAS = [];
{ const g = terraco, pd = mat('estuque', '#e2c49a'), lj = mat('lajes', '#c8a47e');
  poe3(g, bloco(16, .3, 16, .02), lj, 0, -.3, 1);
  poe3(g, parede(10, 1.0, .32, [], .04), pd, 0, 0, -3.4); for (const s of [-1, 1]) poe3(g, bloco(.32, 1.0, 8.6, .04), pd, s * 5.0, 0, 1.0); for (let k = 0; k < 12; k++) poe3(g, bloco(.42, .1, .42, .02), pd, -4.6 + k * .84, 1.0, -3.4 + .16);
  poe3(g, bloco(MESA.w, .06, MESA.d, .02), mat('madeira', '#7a4e2c'), MESA.x, MESA.h - .06, MESA.z); for (const sx of [-1, 1]) for (const sz of [-1, 1]) poe3(g, bloco(.1, MESA.h - .06, .1, .02), mat('madeira', '#5a3820'), MESA.x + sx * (MESA.w / 2 - .12), 0, MESA.z + sz * (MESA.d / 2 - .1));
  poe3(g, bloco(MESA.w - .3, .05, .05, .01), mat('madeira', '#5a3820'), MESA.x, .1, MESA.z + MESA.d / 2 - .1);
  poe3(g, bloco(3.0, .26, .36, .06), mat('pano', '#8a2438'), -.15, 0, -2.04); poe3(g, bloco(3.0, .34, .14, .04), mat('pano', '#6a1a2a'), -.15, .26, -2.18);
  poe3(g, bloco(2.4, .012, 1.8, .003), mat('tapete', '#ffffff', { metros: 2.4 }), 0, .004, .4);
  // a comida: pães achatados, cacho de uvas, jarro, tigelas
  for (const [x, z] of [[.35, -1.0], [.62, -.85]]) poe3(g, new THREE.CylinderGeometry(.13, .14, .04, 20), mat('estuque', '#c88a48', { metros: .4, bumpScale: 2 }), x, MESA.h + .02, z);
  for (let k = 0; k < 14; k++) poe3(g, new THREE.SphereGeometry(.035, 10, 8), mat('liso', '#5a2a6a', { roughness: .4 }), 1.0 + (rnd(k) - .5) * .14, MESA.h + .04 + (k % 3) * .02, -1.1 + (rnd(k * 3) - .5) * .12);
  M.vaso(g, -.05, -1.25, .32, '#b8683c', MESA.h); poe3(g, M.torno([[0, 0], [.1, 0], [.16, .05], [.17, .08], [0, .06]], 20), mat('estuque', '#c07848', { metros: .5 }), 1.2, MESA.h, -.8);
  // o chão da cidade lá embaixo (4 m abaixo do terraço), telhados, tamareiras, a muralha e as montanhas
  M.terreno(220, 200, 80, 70, (x, z) => -4.2 + (Math.max(0, Math.hypot(x, z) - 40) * .05) * M.fbm(x * .05, z * .05, 2), mat('areia', '#c8a47c'), g);
  for (let k = 0; k < 26; k++) { const a = rnd(k * 3) * Math.PI - Math.PI, d = 9 + (k % 6) * 5 + rnd(k) * 3, x = Math.cos(a) * d * 1.2, z = Math.sin(a) * d - 4; if (z > -5 && Math.abs(x) < 7) continue; M.casa3(g, x, z, 4 + rnd(k * 5) * 2, 2.8 + rnd(k * 7) * 2.2, 4, { y: -4.2, r: (rnd(k * 9) - .5) * .6, cor: ['#e6cfa6', '#dcc094', '#ecd6b0', '#d4b484'][k % 4], i: k + 100, lados: false, acesa: k % 3 === 0, cupula: k % 4 === 1 }); }
  // (nenhum tronco nem copa atrás de cabeça nos planos 19 a 25: tronco a mais de 0,8 raio de cabeça, copa a mais de 0,7; regras 109/120/174)
  for (const [x, z, h, i] of [[-6, -13, 8.8, 1], [-3, -10, 9.4, 2], [26, -14, 9, 3], [-15, -29, 8.4, 4], [-8, -18, 9.6, 5], [16, -6, 8.2, 6], [17, -29, 9.2, 7]]) M.palma3(g, x, z, h, -4.2, i);
  for (const [x, z, r, h, i] of [[-90, -110, 80, 30, 1], [10, -130, 90, 36, 2], [100, -100, 70, 26, 3]]) M.colina(g, x, z, r, h, '#9a6a7a', i);
  M.vaso(g, 4.25, -2.4, 1.0, '#b8683c'); M.vaso(g, -4.25, -.65, 1.1, '#a8583a'); M.saco(g, -4.3, 1.2, 1); M.caixote(g, -4.2, 2.2, .9, .55, .6, .2);   // os jarros junto dos parapeitos de lado, longe de cabeças em todos os planos
  // a bolsa de couro claro com as moedas (contrasta com o manto vinho de Zaqueu e o pardo da pobre: regra 55) e a travessa de latão com as quatro pilhas
  poe3(BOLSA, M.torno([[0, 0], [.07, .005], [.095, .05], [.09, .11], [.055, .15], [.035, .17], [.05, .19], [.03, .2], [0, .19]], 18), mat('pano', '#d8b878'), 0, -.1, 0); poe3(BOLSA, new THREE.TorusGeometry(.038, .008, 6, 16), mat('liso', '#7a4a20'), 0, .075, 0, { r: [Math.PI / 2, 0, 0] });
  for (let k = 0; k < 4; k++) poe3(BOLSA, new THREE.CylinderGeometry(.028, .028, .008, 14), M.ouro(), (k - 1.5) * .012, .1 + k * .004, 0, { r: [.4 + k * .3, 0, .2] });
  g.add(BOLSA);
  for (let k = 0; k < 6; k++) poe3(METADE, new THREE.CylinderGeometry(.03, .03, .008, 14), M.ouro(), (rnd(k) - .5) * .03, k * .012, (rnd(k * 3) - .5) * .02, { r: [(rnd(k * 5) - .5) * 1.2, 0, (rnd(k * 7) - .5) * 1.2], sombra: false });
  g.add(METADE); for (let k = 0; k < 7; k++) { const m = poe3(g, new THREE.CylinderGeometry(.026, .026, .007, 12), M.ouro(), 0, 0, 0, { r: [k * .7, 0, k * 1.3], sombra: false }); FIO.push(m); }
  poe3(BANDEJA, bloco(.54, .025, .3, .01), M.ouro()); poe3(BANDEJA, M.torno([[0, 0], [.02, 0], [.02, .03], [0, .03]], 12), M.ouro(), -.27, 0, 0, { s: [1, 1, 3] }); poe3(BANDEJA, M.torno([[0, 0], [.02, 0], [.02, .03], [0, .03]], 12), M.ouro(), .27, 0, 0, { s: [1, 1, 3] });
  for (let i = 0; i < 4; i++) { const S0 = new THREE.Group(); S0.position.set(-.195 + i * .13, .025, (i % 2 ? .05 : -.05)); BANDEJA.add(S0); for (let k = 0; k < 13; k++) poe3(S0, new THREE.CylinderGeometry(.042, .042, .014, 16), M.ouro(), (rnd(k + i * 9) - .5) * .008, .007 + k * .015, 0, { sombra: false }); PILHAS.push(S0); }
  g.add(BANDEJA); }
const fachoT = (() => { const C = mkCil(.62, 9, '#fff0c8', '#ffffff', .55, .42); const p = mkPoca(); return { C, p }; })();

// ═════════ O QUE SE MOVE ═════════
S.resets.push(() => { luzSobre(fachoT.C, fachoT.p, 0); BOLSA.visible = METADE.visible = BANDEJA.visible = false; FIO.forEach(m => { m.visible = false; }); });
const olha = (xa, za, xb, zb, m = .7) => { const a = proj(xa, 1.3, za)[0], b = proj(xb, 1.3, zb)[0]; return Math.sign(b - a) * m; };   // o olhar de quem está em (xa, za) para quem está em (xb, zb), do lado certo da TELA
// o sicômoro: o ponto da pernada (u de 0 a 1) com o pé em cima dela
const ptG = u => { const q = estrada.userData.estr.getPointAt(u); return V3(SIC.x + q.x, q.y + lerp(.27, .11, u), SIC.z + q.z); };
const PE_TR = V3(SIC.x + .78, 0, SIC.z + .75), BASE_G = ptG(.22), PISO = ptG(.9);
const noGalho = k => { const a = clamp(k / .6), b = clamp((k - .6) / .4); if (b <= 0) return V3(lerp(PE_TR.x, BASE_G.x, a * a), lerp(0, BASE_G.y, a), lerp(PE_TR.z, BASE_G.z, a * a)); return ptG(lerp(.22, .9, b)); };
// os braços de Zaqueu na árvore, contínuos em k (subindo: as mãos alternam no tronco; na pernada: a direita no raminho, a esquerda solta)
function bracosGalho(k) { const a = clamp(k / .6), b = sm(clamp((k - .6) / .4)), s1 = Math.sin(a * 12), s2 = Math.sin(a * 12 + Math.PI);
  return { ...ikG(1, lerp(470, 500, b), lerp(250 + 40 * s1, 430, b)), ...ikG(-1, lerp(130, 120, b), lerp(300 + 40 * s2, 520, b)) }; }
let ZAQ_K = -1; S.resets.push(() => { ZAQ_K = -1; });
function zaqGalho(k, p = {}) { ZAQ_K = k; const Q = noGalho(k); G('zaqueu', Q.x, Q.z, { ...p, ...bracosGalho(k), semContato: true }, Q.y); if (Q.y > .05) M.contatoEm(Q.x, Q.y, Q.z, .45, .3); else M.contatoEm(Q.x, 0, Q.z, .8, .5); }
const MB_P = [5.35, -1.6];   // onde Jesus para, "bem embaixo" da pernada (de lado: ninguém fica logo acima da cabeça dele na tela, regra 186)
// terraço: os lugares
const ZS = [-1.1, -1.8], JS = [.15, -1.8], POB = [-1.95, -1.55], LAV = [-.45, -2.55], PED = [.95, -2.5];
const POB_F = [-1.54, -2.8], LAV_F = [-.38, -2.55], PED_F = [1.10, -2.5];   // o último plano (25): a pobre um passo atrás de Zaqueu, junto do parapeito (no 24 ela está fora do quadro): os cinco lado a lado, nenhuma cabeça em cima de outra
const terraFig = (t, ks = ['pobre', 'lavrador', 'pedro'], pz = {}, onde = {}) => { const L0 = { pobre: POB, lavrador: LAV, pedro: PED, ...onde }, base = { pobre: { ...GUARDA_P, concha: 'd' }, lavrador: { ...SEGURA_W, segura: true }, pedro: {} };
  for (const k of ks) G(k, L0[k][0], L0[k][1], { e: 'alegre', look: olha(...L0[k], ...ZS, .5), ...base[k], ...(pz[k] || {}) });
  if (ks.includes('pobre')) { METADE.visible = true; METADE.position.copy(maoW('pobre', 1)).addScaledVector(cam.getWorldDirection(new THREE.Vector3()), -.12).add(V3(0, .03, 0)); }
  if (ks.includes('lavrador') && !(pz.lavrador && pz.lavrador.semTravessa)) travessaLav(); };
function travessaLav() { const fw0 = cam.getWorldDirection(new THREE.Vector3()), Rr = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), C = maoW('lavrador', -1).lerp(maoW('lavrador', 1), .5).addScaledVector(fw0, -.08);
  BANDEJA.visible = true; BANDEJA.position.copy(C).add(V3(0, -.03, 0)); BANDEJA.rotation.set(0, Math.atan2(-Rr.z, Rr.x), 0); }
const NAMESA0 = { ...ikG(-1, 236, 505), ...ikG(1, 364, 505) };
const jesusSent = (p = {}, sd = 1) => G('jesus', JS[0], JS[1], { sentado: sd, sentadoDesce: 300, ...reta(NAMESA0, JPAL, 1 - sd), ...p });
// dar metade: a bolsa na mão esquerda de Zaqueu; o punhado de moedas cai da boca da bolsa na mão em concha da pobre (de cima para baixo, regra 146)
const JPAL = { ...ikG(-1, 226, 500), ...ikG(1, 374, 500) }, JTU = { ...JPAL, armL: TU_E.armL, bendL: TU_E.bendL }, jesusMao = k => ({ ...reta(JPAL, JTU, k), ...(k > .5 ? { concha: 'e' } : {}) });
const SEGURA_T = { ...ikG(-1, 232, 530), ...ikG(1, 368, 530) }, MOEDA_Z = { ...SOLTO_O, ...ikG(1, 415, 535) }, ORA_Z = { ...ikG(-1, 286, 505), ...ikG(1, 314, 505), ora: true };
// corrida com as mãos altas (punhos à altura do peito, acima da faixa do quadril) balançando no plano do cartão
// caminhos da mão (u, v do cartão) por pontos, no comprimento de arco: vaiG usa o ramo do cotovelo dos gestos (ikG); vaiR mantém o ramo da pose de partida
//   (o cotovelo nunca troca de lado no caminho); antebraco = só o antebraço gira, o cotovelo fica onde está no braço solto (junto do corpo: regras 4/82/132)
const trilha = (pts, k) => { k = clamp(k); const Lc = [0]; for (let i = 1; i < pts.length; i++) Lc.push(Lc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); const s = k * Lc[Lc.length - 1]; let i = 1; while (i < pts.length - 1 && Lc[i] < s) i++; const f = (s - Lc[i - 1]) / Math.max(1e-9, Lc[i] - Lc[i - 1]); return [lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]; };
const maoUV = (P0, sd) => bracoPos({ ...SOLTO_O, ...P0 }, sd).mao;
const vaiG = (A0, sd, pts, k) => ({ ...A0, ...ikG(sd, ...trilha([maoUV(A0, sd), ...pts], k)) });
const vaiR = (A0, sd, pts, k) => { const B0 = { ...SOLTO_O, ...A0 }, m0 = bracoPos(B0, sd).mao, e0 = bracoPos(B0, sd).cot, ss = [1, -1].map(s => { const e = bracoPos({ ...B0, ...ikRamo(sd, m0[0], m0[1], s) }, sd).cot; return [Math.hypot(e[0] - e0[0], e[1] - e0[1]), s]; }).sort((p, q) => p[0] - q[0])[0][1];
  return { ...A0, ...ikRamo(sd, ...trilha([m0, ...pts], k), ss) }; };
const antebraco = (sd, u, v) => { const r = [1, -1].map(s => ikRamo(sd, u, v, s)), e0 = bracoPos(SOLTO_O, sd).cot, d = r.map(x => { const e = bracoPos({ ...SOLTO_O, ...x }, sd).cot; return Math.hypot(e[0] - e0[0], e[1] - e0[1]); }); return { ...SOLTO_O, ...r[d[0] < d[1] ? 0 : 1] }; };
const dois = (Pd, Pe) => ({ ...Pd, armL: Pe.armL, bendL: Pe.bendL });   // braço direito de Pd, esquerdo de Pe
// corrida: cotovelos junto do corpo, antebraços para cima balançando (nada de cotovelo na altura do ombro: regra 132/176)
const COT_S = { '-1': bracoPos(SOLTO_O, -1).cot, '1': bracoPos(SOLTO_O, 1).cot }, antAng = (sd, a) => antebraco(sd, COT_S[sd][0] + sd * 120 * Math.sin(a), COT_S[sd][1] + 120 * Math.cos(a));
const RUN = (t, k = 1) => { const s1 = Math.sin(t * 9); return dois(antAng(1, k * (2.55 - .3 * s1)), antAng(-1, k * (2.55 + .3 * s1))); };
// da corrida para as mãos no tronco (bracosGalho(0)): o braço se estica para o alto pelo ramo da corrida e só então dobra até a casca, sem passar junto do ombro
const esticaP = (sd, u, v) => { const o = OMBRO[sd], dx = u - o, dv = v - 455, d = Math.hypot(dx, dv); return [o + dx * 239.5 / d, 455 + dv * 239.5 / d]; };
const sobeUm = (R, sd, tg, k) => { const E = esticaP(sd, ...tg); return k < .7 ? vaiR(R, sd, [E], k / .5) : vaiG({ ...R, ...ikG(sd, ...E) }, sd, [tg], (k - .7) / .3); };
// a pobre estende a mão em concha na direção de Zaqueu (antebraço primeiro, cotovelo junto do corpo) e depois guarda as moedas na palma, junto do ombro
const MPOB = antebraco(1, 520, 502), RECEBE_P = vaiR(MPOB, 1, [[560, 530]], 1), GUARDA_P = antebraco(1, 490, 480);
const recebeP = k => k <= 0 ? { ...SOLTO_O } : k < .55 ? flexiona(SOLTO_O, MPOB, k / .55) : vaiR(MPOB, 1, [[560, 530]], (k - .55) / .45);
// as mãos de Zaqueu se juntam para orar em duas fases: chegam perto (a 124 px) e só então se fecham em 0,2 s (a passagem pelo meio não vira pose)
const MEIO_Z = { ...ikG(-1, 238, 505), ...ikG(1, 362, 505) };
const oraZ = (t, t0) => { const k2 = ease(t, t0 + .5, t0 + .7); return k2 > 0 ? reta(MEIO_Z, ORA_Z, k2) : reta(JPAL, MEIO_Z, ease(t, t0, t0 + .5)); };
const desoraZ = (t, t0) => { const k1 = ease(t, t0, t0 + .2); return k1 < 1 ? reta(ORA_Z, MEIO_Z, k1) : reta(MEIO_Z, { ...JPAL, concha: true }, ease(t, t0 + .2, t0 + .7)); };
// o lavrador: mãos abertas de lado, palmas para cima (cotovelos junto do corpo), e depois a travessa segura pelas duas alças, junto do corpo
const LAV_ABRE = dois(antebraco(1, 520, 520), antebraco(-1, 80, 520)), SEGURA_W = dois(vaiR(LAV_ABRE, 1, [[435, 530]], 1), vaiR(LAV_ABRE, -1, [[165, 530]], 1));
// Jesus fala com a mão direita aberta de lado, palma para cima (a esquerda desce junto do corpo, longe das mãos do lavrador)
const JFALA = k => ({ ...dois(vaiR(JPAL, 1, [[380, 550], [530, 520]], k), flexiona(SOLTO_O, JPAL, 1 - k)), ...(k > .5 ? { concha: 'd' } : { concha: true }) });
const sobeTronco = (R, k) => k <= 0 ? R : dois(sobeUm(R, 1, [470, 250], k), sobeUm(R, -1, [130, 300], k));
const kPour = t => ease(t, P('metade') - .1, P('pobres') - .05), DESP = { boca: V3(0, 0, 0), palma: V3(0, 0, 0) };
function bolsaEm(t, maoZ) { BOLSA.visible = true; const fw0 = cam.getWorldDirection(new THREE.Vector3()); BOLSA.position.copy(maoZ).addScaledVector(fw0, -.1); BOLSA.rotation.set(0, 0, 1.0 * ease(t, P('metade') - .4, P('metade') - .1)); }
// a travessa de latão com as quatro pilhas, nas duas mãos de Zaqueu, até as mãos do lavrador
const kTrav = t => ease(t, P('devolvo') - .2, P('quatro') + .1);
const M2A = antebraco(1, 470, 470), cochicha = k => k <= 0 ? { ...SOLTO_O } : k < .5 ? flexiona(SOLTO_O, M2A, k / .5) : vaiR(M2A, 1, [[470, 400], [440, 362]], (k - .5) / .5);
const M1Q = antebraco(1, 530, 520);   // "sério isso?": uma mão aberta de lado, palma para cima, cotovelo junto do corpo

const desenhaPlano = TL.planos([
  // ——— ARCADA (manhã) ———
  { ate: 'rico', cena: '01 chefe dos publicanos', foco: ['zaqueu'], alt: .25, fn: (t, { a, b }) => { vai('posto', MANHA, [0, 0, -1]);
    camMove(t, a, b, [1.0, 1.45, 4.4], [.85, 1.42, 3.9], [.2, 1.05, -2.1], [.25, 1.05, -2.1], 40);
    G('zaqueu', .78, -2.05, { e: 'serenoN', look: -.5, ...gesto(TU_E, ease(t, a + .3, a + 1.0) * (1 - ease(t, b - .75, b - .1))) }); G('cob', -.75, -2.95, { e: 'serenoN', look: .5 }); } },
  { ate: 'mas', cena: '02 rico e marcado', foco: ['zaqueu'], alt: .40, fn: (t, { a, b }) => { vai('posto', MANHA, [0, 0, -2]);
    camMove(t, a, b, [4.28, 1.53, -2.56], [4.2, 1.52, -2.5], [-1.13, 1.41, -2.54], [-1.13, 1.41, -2.54], 51); const m = ease(t, P('marcada') - .6, P('marcada'));
    G('zaqueu', .78, -2.05, { e: t < P('marcada') - .3 ? 'alegre' : 'sad', look: lerp(.3, olha(.78, -2.05, -1.6, -3.1), m), moedas: 'd', moedasK: 1.6, ...flexiona(SOLTO_O, MOEDA_Z, ease(t, a + .1, a + .7) * (1 - ease(t, b - .7, b - .1))) });
    G('m1', -1.6, -3.1, { e: 'confuso', look: olha(-1.6, -3.1, .78, -2.05), cruza: true }); G('m2', -2.9, -3.95, { e: 'confuso', look: olha(-2.9, -3.95, .78, -2.05), cochicha: true }); } },
  { ate: ['jesus', 1], cena: '03 quer ver', foco: ['zaqueu'], alt: .40, fn: (t, { a, b }) => { vai('posto', MANHA, [0, 0, -1]);
    camMove(t, a, b, [4.34, 1.01, 1.15], [4.3, 1.03, 1.05], [.92, 1.14, -1.60], [.92, 1.16, -1.60], 30); const v = ease(t, P('ver') - .5, P('ver'));
    G('zaqueu', .78, -2.05, { e: v > .5 ? 'maravilha' : 'serenoN', look: lerp(0, .9, v), ...flexiona(SOLTO_O, PEITO_I, ease(t, a + .2, a + .7)) }, .04 * v); } },
  // ——— ESTRADA (manhã) ———
  { ate: 'o', cena: '04 jesus passando', foco: ['jesus'], alt: .25, fn: (t, { a, b }) => { vai('estrada', MANHA, [-22, 0, 1]); const dx = .7 * (t - a);
    camMove(t, a, b, [-21.71, 3.95, 5.02], [-20.4, 3.9, 4.9], [-22.37, 1.39, 1.64], [-21.0, 1.39, 1.6], 48);
    G('jesus', -23.2 + dx, .3, { ...passo(t, 6.2), e: 'alegre', look: .3 }); G('joao', -22.8 + dx, -1.5, { ...passo(t, 6.2, 2), e: 'alegre', look: -.3 });
    G('p2', -22.0 + dx, -.9, { ...passo(t, 6.2, 3), e: 'maravilha', look: .6 }); } },
  { ate: P('ele', 2) - .12, cena: '05 a multidao tampa tudo', foco: ['zaqueu', 'p1', 'p3', 'p4'], alt: .25, fn: (t, { a, b }) => { vai('estrada', MANHA, [-6, 0, -1]);
    camMove(t, a, b, [-2.27, .76, 4.05], [-2.3, .78, 3.95], [-5.95, 1.05, -1.59], [-5.95, 1.05, -1.59], 45); const pul = Math.max(0, Math.sin((t - a) * 7.5)) * .12 * ease(t, a + .3, a + .6);
    G('p3', -7.25, -1.45, { e: 'maravilha', look: -.3 }); G('p1', -6.5, -1.65, { e: 'alegre', look: -.2 }); G('p4', -5.65, -1.5, { e: 'maravilha', look: -.3 });
    G('zaqueu', -4.95, -2.0, { e: 'confuso', look: -.7 }, pul); } },
  { ate: ['ai', 1], cena: '06 ele e baixinho', foco: ['zaqueu', 'p4'], alt: .25, fn: (t, { a, b }) => { vai('estrada', MANHA, [-6, 0, -1.8]); SOL_LADO['06'] = -1;
    camMove(t, a, b, [-3.22, .79, 2.81], [-3.2, .8, 2.75], [-6.56, 1.33, -2.69], [-6.56, 1.33, -2.69], 56); const pul = Math.max(0, Math.sin((t - a - .25) * 6.5)) * .14 * ease(t, a + .25, a + .5);
    G('p1', -6.5, -1.65, { e: 'alegre', look: -.2 }); G('p4', -5.65, -1.5, { e: 'maravilha', look: -.3 }); G('zaqueu', -4.95, -2.0, { e: 'confuso', look: olha(-4.95, -2.0, -5.65, -1.5, .6) }, pul); } },
  { ate: 'sobe', cena: '07 corre na frente', foco: ['zaqueu'], alt: .25, fn: (t, { a, b }) => { vai('estrada', MANHA, [-1, 0, 0]);
    camAt([-.7, 1.3, 6.2], [-.7, 1.0, .5], 46); const x = lerp(-1.5, -.15, (t - a) / (b - a)); S.dirKey = 'zaqueu'; S.dir.zaqueu = 1;
    const c0 = ease(t, a, a + .4), c1 = ease(t, b - .55, b - .05), cr = corre(t, 9);
    G('zaqueu', x, .65, { walk: cr.walk, bob: cr.bob, ...sobeTronco(RUN(t, c0), c1), lean: 10 * c0 * (1 - c1), e: 'alegre', look: .5 }); } },
  { ate: 16.62, cena: '08 sobe na arvore', foco: ['zaqueu'], alt: .25, fn: (t, { a, b }) => { vai('estrada', MANHA, [SIC.x, 1, SIC.z]);
    camAt([.71, 1.71, 1.10], [3.8, 1.6, -2.23], 53); zaqGalho(.8 * clamp((t - a) / (b - a - .02)), { e: 'alegre', look: .3 }); } },
  { ate: 'do', cena: '09 a figueira para enxergar', foco: ['zaqueu'], alt: .25, fn: (t, { a, b }) => { vai('estrada', MANHA, [SIC.x, 2, SIC.z]);
    camMove(t, a, b, [7.54, 4.23, .19], [7.5, 4.22, .17], [1.59, 2.87, -3.73], [1.59, 2.87, -3.73], 62); const v = ease(t, P('enxergar') - .5, P('enxergar') + .1);
    zaqGalho(.8 + .2 * clamp((t - a) / .6), { e: v > .5 ? 'maravilha' : 'alegre', look: lerp(.2, -.9, v) }); } },
  { ate: 'olha', cena: '10 jesus chega embaixo', foco: ['jesus', 'zaqueu'], alt: .25, fn: (t, { a, b }) => { vai('estrada', MANHA, [4.6, 1, -1.8]); const k = clamp((t - a) / 1.1);
    camMove(t, a, a + 1.3, [2.6, 2.08, 2.74], [2.56, 2.08, 2.68], [4.63, 1.89, -1.48], [4.61, 1.89, -1.48], 53, 52.3);
    G('jesus', lerp(MB_P[0] + .4, MB_P[0], k), lerp(MB_P[1] - .5, MB_P[1], k), { ...(k < 1 ? passo(t, 6.4) : {}), e: 'serenoN', look: olha(MB_P[0], MB_P[1], PISO.x, PISO.z, .5) }); zaqGalho(1, { e: 'choque', look: olha(PISO.x, PISO.z, MB_P[0], MB_P[1], .6) }); } },
  { ate: 'manda', cena: '11 olha pra cima', foco: ['jesus'], alt: .40, fn: (t, { a, b }) => { vai('estrada', MANHA, [5.3, 1, -1.6]); SOL_LADO['11'] = -1;
    camMove(t, a, b, [4.4, 1.8, .55], [4.45, 1.82, .48], [5.35, 1.35, -1.6], [5.35, 1.38, -1.6], 44); const c = ease(t, a + .05, P('cima') + .1);
    G('jesus', MB_P[0], MB_P[1], { e: 'serenoN', look: olha(MB_P[0], MB_P[1], PISO.x, PISO.z, .4) * c, cima: c > .5 ? 1 : 0, ergue: c }); } },
  { ate: ['hoje', 1], cena: '12 desce logo', foco: ['jesus', 'zaqueu'], alt: .25, fn: (t, { a, b }) => { vai('estrada', MANHA, [4.8, 1, -1.8]); SOL_LADO['12'] = -1;
    camMove(t, a, b, [1.09, 1.17, .19], [1.15, 1.18, .15], [4.51, 1.53, -1.63], [4.51, 1.55, -1.63], 56.7);
    G('jesus', MB_P[0], MB_P[1], { e: fala(t, P('zaqueu', 2), F('logo'), 'falaAlegre', 'alegre'), cima: 1, look: olha(MB_P[0], MB_P[1], PISO.x, PISO.z, .5), ergue: 1, ...gesto(TU_D, ease(t, P('desce', 1) - .6, P('desce', 1) + .15)) }); S.falam.push('jesus');
    zaqGalho(1, { e: 'surprised', look: olha(PISO.x, PISO.z, MB_P[0], MB_P[1], .6) }); } },
  { ate: P('ele', 4) - .13, cena: '13 ficar na tua casa', foco: ['jesus', 'zaqueu'], alt: .25, fn: (t, { a, b }) => { vai('estrada', MANHA, [4.8, 1, -1.8]);
    camMove(t, a, b, [3.4, 2.9, 3.2], [3.45, 2.88, 3.1], [4.9, 1.8, -1.8], [4.9, 1.81, -1.8], 50);
    G('jesus', MB_P[0], MB_P[1], { e: fala(t, a, F('casa', 1), 'falaAlegre', 'alegre'), cima: 1, look: olha(MB_P[0], MB_P[1], PISO.x, PISO.z, .5), ergue: 1, ...gesto(TU_D, 1 - ease(t, P('casa', 1) + .1, b - .08)) }); S.falam.push('jesus');
    zaqGalho(1, { e: 'alegre', look: olha(PISO.x, PISO.z, MB_P[0], MB_P[1], .6) }); } },
  { ate: 'recebe', cena: '14 desce na hora', foco: ['zaqueu', 'jesus'], alt: .25, fn: (t, { a, b }) => { vai('estrada', MANHA, [4.3, 1, -2]); const k = 1 - clamp((t - P('desce', 2) + .2) / 1.1);
    camMove(t, a, b, [-3.05, 1.0, -.19], [-3.0, 1.02, -.15], [3.99, 1.5, -2.25], [3.99, 1.45, -2.25], 35);
    G('jesus', MB_P[0], MB_P[1], { e: 'alegre', look: olha(MB_P[0], MB_P[1], PISO.x, PISO.z, .5), cima: k > .5 ? 1 : 0, ergue: k }); zaqGalho(k, { e: 'alegre', look: olha(PISO.x, PISO.z, MB_P[0], MB_P[1], .5) });
    const ab = ease(t, P('desce', 2) + .6, b - .03); if (ab > 0) { const Q = noGalho(k); G('zaqueu', Q.x, Q.z, { e: 'alegre', look: olha(PISO.x, PISO.z, MB_P[0], MB_P[1], .5), ...reta(bracosGalho(k), LIVRE, ab), concha: ab > .5, semContato: true }, Q.y); } } },
  // ——— PORTA da casa (tarde) ———
  { ate: ['so', 3], cena: '15 recebe com alegria', foco: ['zaqueu', 'jesus'], alt: .25, fn: (t, { a, b }) => { vai('porta', TARDE, [0, 0, 1.5]); const k = ease(t, a + .1, P('feliz') - .1), w = ease(t, a, a + 1.2);
    camMove(t, a, b, [1.2, 1.45, 7.0], [1.05, 1.43, 6.7], [.1, 1.05, 1.2], [.1, 1.05, 1.2], 44);
    G('zaqueu', -.55, 1.15, { e: fala(t, P('feliz') - .1, b, 'falaAlegre', 'alegre'), look: olha(-.55, 1.15, .7, 1.75, .6), ...gesto(LIVRE, 1 - .35 * Math.sin(Math.PI * ease(t, P('recebe') - .1, F('feliz')))), concha: true }); G('jesus', .7, 1.75, { e: 'alegre', look: olha(.7, 1.75, -.55, 1.15, .5), ...gesto(TU_E, .7 * ease(t, a + .3, a + .9) * (1 - ease(t, b - .6, b - .1))) }); } },
  { ate: 'serio', cena: '16 o povo cochicha', foco: ['m1', 'm2', 'm3'], alt: .25, fn: (t, { a, b }) => { SOL_LADO['16'] = -1;
    camMove(t, a, b, [.5, 2.46, .61], [.52, 2.45, .7], [.22, .98, 6.43], [.22, .98, 6.43], 47.9); vai('porta', TARDE, [0, 0, 5]); const c = ease(t, P('cochichar') - 1.0, P('cochichar') - .05);
    G('m1', -.8, 6.6, { e: 'confuso', look: .6, lean: -1.5 * c }); G('m2', 0, 6.9, { e: 'confuso', look: -.5, ...cochicha(c) }); G('m3', 1.05, 6.55, { e: 'confuso', look: -.6, lean: 1.5 * c }); } },
  { ate: ['ele', 5], cena: '17 serio isso', foco: ['m1', 'm2'], alt: .40, fn: (t, { a, b }) => { vai('porta', TARDE, [0, 0, 5]); SOL_LADO['17'] = -1;
    camMove(t, a, b, [-.55, .92, 2.79], [-.52, .93, 2.9], [-.55, .92, 8.44], [-.55, .92, 8.44], 48.3);
    G('m1', -.8, 6.6, { e: fala(t, a, F('isso'), 'falaConfuso', 'confuso'), look: .4, lean: -1.5, ...flexiona(SOLTO_O, M1Q, ease(t, a + .1, a + .55)), ...(ease(t, a + .1, a + .55) > .5 ? { concha: 'd' } : {}) }); G('m2', 0, 6.9, { e: fala(t, a + .1, F('isso'), 'falaConfuso', 'confuso'), look: -.3, ...cochicha(1 - ease(t, a, a + .8)) }); G('m3', 1.05, 6.55, { e: 'confuso', look: -.5, lean: 1.5 });
    S.falam.push('m1', 'm2'); } },
  { ate: ['ai', 2], cena: '18 hospedar com pecador', foco: ['zaqueu', 'jesus'], alt: .25, fn: (t, { a, b }) => { vai('porta', TARDE, [0, 0, 1]);
    camMove(t, a, b, [2.4, 1.5, 5.4], [2.3, 1.5, 5.2], [.1, 1.2, .9], [.1, 1.2, .9], 46); const w = clamp((t - a - .3) / 1.0), anda = w > 0 && w < 1;
    G('zaqueu', -.45, lerp(1.35, .75, w), { ...(anda ? passo(t, 6.2) : {}), e: 'alegre', look: olha(-.45, .85, .35, 1.0, .5), ...flexiona(SOLTO_O, JPAL, ease(t, b - .55, b - .17)) }); G('jesus', .35, lerp(1.6, 1.0, w), { ...(anda ? passo(t, 6.2, 1) : {}), e: 'alegre', look: olha(.35, 1.0, -.45, .85, .4), ...flexiona(SOLTO_O, JPAL, ease(t, b - .55, b - .17)) }); } },
  // ——— TERRAÇO (pôr do sol) ———
  { ate: 'senhor', cena: '19 zaqueu se levanta', foco: ['zaqueu'], alt: .25, fn: (t, { a, b }) => { vai('terraco', POENTE, [-1, 0, -1.8]);
    camMove(t, a, b, [-2.03, 1.79, .88], [-2.0, 1.79, .8], [-.96, .90, -2.14], [-.96, .93, -2.14], 30.3); const lv = ease(t, P('levanta') - .1, P('levanta') + .45);
    const NAMESA = { ...ikG(-1, 236, 505), ...ikG(1, 364, 505) }, solta = ease(t, P('levanta') - .1, P('levanta') + .3);
    G('zaqueu', ZS[0], ZS[1], { sentado: 1 - lv, sentadoDesce: 300, e: lv > .5 ? 'firme' : 'alegre', look: .5, ...reta(reta(JPAL, NAMESA, ease(t, a + .05, a + .5)), JPAL, solta), concha: solta > .5 });
    jesusSent({ e: 'serenoN', look: -.5, ...reta(JPAL, NAMESA0, ease(t, a + .05, a + .5)) }); } },
  { ate: P('se', 3) - .08, cena: '20 metade aos pobres', foco: ['zaqueu', 'pobre'], alt: .25, fn: (t, { a, b }) => { vai('terraco', POENTE, [-1.4, 0, -1.7]);
    camMove(t, a, b, [1.28, 1.36, 1.59], [1.2, 1.37, 1.45], [-1.53, 1.32, -1.15], [-1.53, 1.32, -1.15], 56); terraFig(t, ['lavrador', 'pedro'], { lavrador: { ...LAV_ABRE, segura: false, semTravessa: true } }); jesusSent({ e: 'serenoN', look: olha(...JS, ...ZS, .5) });
    const pe = { ...JPAL, concha: true }, rp = ease(t, P('dar') - .55, P('dar') + .05), k = kPour(t);
    G('pobre', POB[0], POB[1], { e: k > .5 ? 'alegre' : 'maravilha', look: olha(...POB, ...ZS, .5), ...recebeP(rp), concha: 'd' });
    const mP = maoW('pobre', 1), mPR = (() => { const sv = S.pose.pobre.arms; Object.assign(S.pose.pobre.arms, { armL: RECEBE_P.armL, bendL: RECEBE_P.bendL, armR: RECEBE_P.armR, bendR: RECEBE_P.bendR }); const w = maoW('pobre', 1); Object.assign(S.pose.pobre.arms, sv); return w; })();
    G('zaqueu', ZS[0], ZS[1], { e: fala(t, a, F('pobres'), 'falaAlegre', 'alegre'), look: olha(...ZS, ...POB, .6), segura: true, ...pe }); S.falam.push('zaqueu');
    const alvoZ = mPR.clone().add(V3(0, .2, 0)), mz = maoNo('zaqueu', -1, alvoZ), bz = ease(t, P('dar') - .45, P('dar') - .05) * (1 - ease(t, b - .55, b - .1));
    G('zaqueu', ZS[0], ZS[1], { e: fala(t, a, F('pobres'), 'falaAlegre', 'alegre'), look: olha(...ZS, ...POB, .6), segura: true, ...vaiG(pe, -1, [[240, 545], [130, 545], maoUV({ ...pe, ...mz }, -1)], bz) }); window.__uvZ = maoUV({ ...pe, ...mz }, -1);
    const mZ = maoW('zaqueu', -1); bolsaEm(t, mZ); segura('bolsa', 'zaqueu', -1, mZ, '#d8b878');
    const fw0 = cam.getWorldDirection(new THREE.Vector3()), boca = BOLSA.position.clone().add(V3(0, -.02, 0)), palma = mP.clone().addScaledVector(fw0, -.12).add(V3(0, .03, 0));
    DESP.boca = boca; DESP.palma = palma; METADE.visible = true; METADE.position.copy(DESP.boca).lerp(DESP.palma, k); S.dar = { nome: 'metade das moedas', obj: METADE, destino: palma, palavra: F('pobres'), desde: P('dar') - .3, dono: 'zaqueu', recebe: 'pobre' };
    if (k > .02 && k < .98) FIO.forEach((m, i) => { const q = clamp(k - (i + 1) * .07); m.visible = q > 0; m.position.copy(DESP.boca).lerp(DESP.palma, q); });
    terraFig(t, ['lavrador', 'pedro'], { lavrador: { ...LAV_ABRE, segura: false, semTravessa: true } }); jesusSent({ e: 'serenoN', look: olha(...JS, ...ZS, .5) }); } },
  { ate: P('jesus', 4) - .13, cena: '21 devolve quatro vezes', foco: ['zaqueu', 'lavrador'], alt: .25, fn: (t, { a, b }) => { vai('terraco', POENTE, [-.8, 0, -2.1]);
    camMove(t, a, b, [3.12, 2.71, -.27], [3.0, 2.7, -.35], [-2.28, 1.18, -2.73], [-2.28, 1.18, -2.73], 51); terraFig(t, ['pobre'], { pobre: vaiR(RECEBE_P, 1, [[490, 480]], ease(t, a + .1, a + .8)) });
    const fw0 = cam.getWorldDirection(new THREE.Vector3()), Rr = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize();
    // Zaqueu pega a travessa (à direita dele, na altura do peito: regra 133) e a estende; o lavrador, de mãos abertas, segura a alça de lá; na palavra
    // "mais" o lavrador a puxa para si com as duas mãos e Zaqueu solta: em todo quadro a travessa tem UM dono que a segura (regra 46)
    G('zaqueu', ZS[0], ZS[1], { e: 'firme', segura: true, ...JPAL }); G('lavrador', LAV[0], LAV[1], { e: 'confuso', ...LAV_ABRE });
    const ini = poseCartao('zaqueu', 470, 500).addScaledVector(fw0, -.45).addScaledVector(Rr, .27), meet = ini.clone().addScaledVector(Rr, .12);
    const C2 = poseCartao('lavrador', 300, 530).addScaledVector(fw0, -.08).add(V3(0, -.01, 0));
    const k = kTrav(t), hold = ease(t, P('mais') - .1, P('mais') + .4), solta = ease(t, P('mais') - .1, P('mais') + .3), up = ease(t, a, a + .45);
    const C = ini.clone().lerp(meet, k).lerp(C2, hold), hZ = C.clone().addScaledVector(Rr, -.27), hL = C.clone().addScaledVector(Rr, .27);
    const uvZ = maoUV({ ...JPAL, ...maoNo('zaqueu', 1, hZ) }, 1);
    G('zaqueu', ZS[0], ZS[1], { e: fala(t, a, F('mais'), 'falaAlegre', 'alegre'), look: olha(...ZS, ...LAV, .6), segura: solta < .5, ...vaiG(JPAL, 1, [[380, 545], [470, 530], uvZ], up * (1 - solta)) }); S.falam.push('zaqueu');
    if (up > .98 && solta < .02) segura('travessa', 'zaqueu', 1, hZ, '#e8b830');
    // a travessa estendida por Zaqueu já fica à frente do corpo do lavrador: ele pega a alça de lá com a mão DIREITA e, na palavra, as duas alças
    const r = ease(t, P('quatro') - .2, P('vezes')), uvL = maoUV({ ...LAV_ABRE, ...maoNo('lavrador', 1, hL) }, 1), alvoD = [lerp(uvL[0], 435, hold), lerp(uvL[1], 530, hold)];
    G('lavrador', LAV[0], LAV[1], { e: ease(t, P('quatro'), P('vezes')) > .5 ? 'maravilha' : 'confuso', look: olha(...LAV, ...ZS, .5), ...dois(vaiR(LAV_ABRE, 1, [alvoD], r), vaiR(LAV_ABRE, -1, [[165, 530]], hold)), ...(r > .2 && r < .95 ? { concha: 'd' } : {}), segura: r >= .95 });
    if (hold > .98) { segura('travessa', 'lavrador', -1, hZ, '#e8b830'); segura('travessa', 'lavrador', 1, hL, '#e8b830'); } else if (r > .98 && hold < .02) segura('travessa', 'lavrador', 1, hL, '#e8b830');
    BANDEJA.visible = true; BANDEJA.position.copy(C).add(V3(0, -.02, 0)); BANDEJA.rotation.set(0, Math.atan2(-Rr.z, Rr.x), 0);
    const passou = t >= P('mais') - .1;
    S.dar = { nome: 'travessa', obj: BANDEJA, destino: passou ? C.clone() : meet, palavra: P('mais'), desde: P('devolvo') - .2, dono: passou ? 'lavrador' : 'zaqueu', recebe: 'lavrador' }; } },
  { ate: ['hoje', 2], cena: '22 jesus responde', foco: ['jesus'], alt: .40, fn: (t, { a, b }) => { vai('terraco', POENTE, [0, 0, -1.8]);
    camMove(t, a, b, [-1.54, 1.12, -.27], [-1.5, 1.13, -.3], [-.72, 1.15, -.97], [-.72, 1.17, -.97], 47.3); terraFig(t, ['pobre', 'lavrador']);
    const lv = ease(t, P('responde') - .15, P('responde') + .4); G('zaqueu', ZS[0], ZS[1], { e: 'alegre', look: olha(...ZS, ...JS, .4), ...JPAL, concha: true });
    jesusSent({ e: 'alegre', look: lerp(.2, olha(...JS, ...ZS, .8), ease(t, P('responde') - .2, P('responde') + .3)) }, 1 - lv); } },
  { ate: ['ele', 6], cena: '23 salvacao nesta casa', foco: ['zaqueu'], alt: .40, fn: (t, { a, b }) => { vai('terraco', POENTE, [-1.1, 0, -1.8]);
    // Zaqueu de perto (a pobre ao lado, com as moedas); Jesus fala de fora do quadro, à direita, para onde Zaqueu olha
    camMove(t, a, b, [1.53, 2.13, 1.46], [1.49, 2.11, 1.40], [-1.75, .78, -1.91], [-1.75, .79, -1.91], 38.2); terraFig(t); const o = ease(t, P('salvacao') - .6, P('salvacao') + .3);
    G('zaqueu', ZS[0], ZS[1], { e: 'alegre', look: olha(...ZS, ...JS, .4), ...oraZ(t, a + .1) }); G('jesus', JS[0], JS[1], { e: fala(t, a, F('casa', 2), 'falaAlegre', 'alegre'), look: olha(...JS, ...ZS, .6), ...JFALA(ease(t, a + .3, a + 1.2)) }); S.falam.push('jesus');
    // a salvação: brilho quente ATRÁS do peito de Zaqueu (em plano fechado, contraluz atrás dos ombros; nada de coluna: regra 128)
    glowPeito('zaqueu', .8 * o, .95, 560, 'q'); } },
  { ate: 'no', cena: '24 filho de abraao', foco: ['zaqueu', 'jesus'], alt: .25, fn: (t, { a, b }) => { vai('terraco', POENTE, [-.5, 0, -1.8]);
    camMove(t, a, b, [-.63, .75, 4.08], [-.61, .76, 4.0], [-.01, .76, -3.12], [-.01, .77, -3.12], 47.2); terraFig(t);
    G('zaqueu', ZS[0], ZS[1], { e: 'ternura', look: olha(...ZS, ...JS, .4), ...ORA_Z }); G('jesus', JS[0], JS[1], { e: fala(t, a, F('abraao'), 'falaAlegre', 'alegre'), look: olha(...JS, ...ZS, .6), ...JFALA(1 - ease(t, b - .75, b - .05)) }); S.falam.push('jesus'); } },
  { cena: '25 olha pra quem foi riscado', foco: ['zaqueu', 'jesus'], alt: .25, fn: (t, { a, b }) => { vai('terraco', POENTE, [-.5, 0, -1.8]);
    camMove(t, a, b, [-2.02, 1.86, 4.34], [-2.03, 1.90, 4.41], [-.417, 1.13, -2.0], [-.417, 1.13, -2.0], 47); terraFig(t, ['pobre', 'lavrador', 'pedro'], {}, { pobre: POB_F, lavrador: LAV_F, pedro: PED_F }); const v = ease(t, P('olha', 2) - .3, P('olha', 2) + .4);
    G('zaqueu', ZS[0], ZS[1], { e: 'alegre', look: olha(...ZS, ...JS, .4), ...desoraZ(t, a + .1) }); G('jesus', JS[0], JS[1], { e: v > .5 ? 'ternura' : 'alegre', look: lerp(.2, olha(...JS, ...ZS, .8), v), ...JFALA(0) }); } },
]);
// o quadro: a função do plano (lugar, clima, câmera, SOL_LADO, pessoas) e só então o sol, com a câmera deste quadro
const desenha = t => { desenhaPlano(t); ajustaSol(); };

// ═════════ REGRAS PRÓPRIAS (extras) — cada uma com casos em teste(): <nome> logo ALÉM do limite (PRECISA falhar), <nome>ok logo AQUÉM (não pode dar o erro) ═════════
//  ARESTA  (regras 109/120/174): aresta vertical (pilar, batente, tronco, poste) a < 2% da largura da cabeça de qualquer cartão visível
//  OCLU    (regras 74/189): ponto do rosto de qualquer cartão coberto pelo cenário (9 pontos)
//  CABECAS (regras 189/195): contornos de cabeça de dois cartões visíveis com vão < 1% da largura
//  PULO    (regras 2/81/192/198): mão salta > 60 px num quadro ou no corte; cabeça/corpo gira > 3° num quadro ou no corte; senta/ajoelha num quadro (ou no corte dentro do mesmo lugar); muda de lugar num quadro
//  CORTE   (regras 78/130/192): corte no mesmo lugar sem mudar a câmera (< 0,5 m e < 10°) ou jump cut de quem está no foco (tamanho < 15% e posição < 10%)
//  COPA    (regra 174): tufo da copa do sicômoro, atrás da cabeça de Zaqueu, a menos de meio raio de cabeça do contorno dela, na tela
//  GALHO   (regras 5/17): Zaqueu em pé no galho com os pés a mais de 4 cm do topo da pernada; ou dentro do tronco
//  ACIMA   (regra 186): Zaqueu no alto (galho) com o corpo, na tela, logo acima da cabeça de alguém
//  ALTURA  (regras 29/63): "sobe", "desce" e "se levanta": o topo da cabeça de Zaqueu anda < 15% da altura da tela dentro do plano
//  DESPEJA (regra 146): as moedas que caem da bolsa na mão da pobre descem pelo menos 70% na vertical, na tela (o resto de "dar" é o S.dar da biblioteca: dono, chegada na palavra, concha, salto)
//  QUATRO  (regras 134/179): na palavra "quatro", as quatro pilhas à vista, cada uma ≥ 3% da altura e sem sobreposição
//  GRUPO   (regras 113/173): plano com palavra de grupo (multidão, povo, todo mundo) com < 3 figurantes à vista
//  FINAL   (regra 156): o último plano do terraço (25) sem algum figurante visto nos planos do terraço
//  SOL     (regra 198): o sol a mais de 1° da direção pedida pela câmera e pelo SOL_LADO do PRÓPRIO quadro (medido na 1ª das duas renderizações do AUDIT: a 2ª já teria a câmera certa e esconderia o erro)
const PX = q => [q[0] * W / 2, q[1] * H / 2];
function cabeca(k) { const T = topoCartao(k), C = rostoCartao(k), t2 = proj(T.x, T.y, T.z), c2 = proj(C.x, C.y, C.z), a = PX(t2), c = PX(c2); return { T, C, t2, c2, a, c, rH: Math.hypot(a[0] - c[0], a[1] - c[1]) }; }
const fw = () => cam.getWorldDirection(new THREE.Vector3()), prof = Q => Q.clone().sub(cam.position).dot(fw());
const camRt = () => V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize();
const TESTE_AR = [], RAIO = new THREE.Raycaster();
const visivelAteARaiz = o => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
const opaca = h => h.object.isMesh && visivelAteARaiz(h.object) && !(h.object.material && (h.object.material.transparent || h.object.material.blending === THREE.AdditiveBlending));
function escondido(Q) { const L0 = M.LUGARES[LUGAR]; if (!L0) return false; const d = Q.distanceTo(cam.position); RAIO.set(cam.position, Q.clone().sub(cam.position).normalize()); RAIO.far = d - .15; RAIO.camera = cam; return RAIO.intersectObject(L0, true).filter(opaca).length > 0; }
const OCLU_PT = [[0, 0], [-.6, 0], [.6, 0], [0, .5], [0, -.5], [-.3, .2], [.3, .2], [-.3, -.2], [.3, -.2]];
const POSTE_T = new THREE.Mesh(new THREE.BoxGeometry(.1, 4, .1), new THREE.MeshStandardMaterial({ color: '#6e4a2c' })); POSTE_T.visible = false; S.resets.push(() => { POSTE_T.visible = false; if (POSTE_T.parent) POSTE_T.parent.remove(POSTE_T); });
function ocluDe(k) { const L0 = M.LUGARES[LUGAR]; if (!L0) return { n: 0, nome: '' }; const C = rostoCartao(k), T = topoCartao(k), rw = Math.max(.08, T.distanceTo(C) * .8), Rr = camRt(); let n = 0, nome = '';
  for (const [dx, dy] of OCLU_PT) { const Q = C.clone().addScaledVector(Rr, dx * rw).add(V3(0, dy * rw, 0)), d = Q.distanceTo(cam.position); RAIO.set(cam.position, Q.clone().sub(cam.position).normalize()); RAIO.far = d - .05; RAIO.camera = cam;
    const hs = RAIO.intersectObject(L0, true).filter(opaca); if (hs.length) { n++; nome ||= `${hs[0].object.geometry.type} em (${hs[0].point.x.toFixed(1)}; ${hs[0].point.y.toFixed(1)}; ${hs[0].point.z.toFixed(1)})`; } }
  return { n, nome }; }
const naTela = h => h.c2[2] < 1 && Math.abs(h.c2[0]) < 1.05 && Math.abs(h.c2[1]) < 1.05;
const FIGS = ['cob', 'm1', 'm2', 'm3', 'p1', 'p2', 'p3', 'p4', 'pobre', 'lavrador', 'pedro', 'joao'];
const GRUPOS = ['05', '16', '25'];
const ALTURA = { '08': 'sobe', '14': 'desce', '19': 'levanta' };
// a pernada onde ele pisa: o topo dela no ponto mais perto (x, z) de Zaqueu
function topoPernada(x, z) { const c = estrada.userData.estr; let best = null; for (let i = 0; i <= 120; i++) { const u = i / 120, Q = c.getPointAt(u), wx = SIC.x + Q.x, wz = SIC.z + Q.z, d = Math.hypot(wx - x, wz - z); if (!best || d < best.d) best = { d, y: Q.y + lerp(.27, .11, u), u }; } return best; }
let ANT = null, PULO_ANT = null, OCLU_ANT = null, ALT_MEM = {}, VISTOS_T = new Set(), SOL_ANT = null;
function extras(res) {
  const vis = Object.keys(cards).filter(k => cards[k].m.visible), mesmo = X => X && Math.abs(S.t - X.t) < 1e-6, c2 = S.cena.slice(0, 2);
  // ARESTA
  for (const k of vis) { const h = cabeca(k); if (!naTela(h)) continue;
    for (const A of [...(ARESTAS[LUGAR] || []), ...TESTE_AR]) { const yc = Math.min(A.y1 - .02, Math.max(A.y0, h.C.y)), E = V3(A.x, yc, A.z); if (prof(E) < prof(h.T) || (!A.teste && escondido(V3(A.x, A.y1 - .02, A.z)))) continue;
      const top = PX(proj(A.x, A.y1, A.z)), bot = PX(proj(A.x, A.y0, A.z)); if (top[1] < h.c[1] - h.rH || bot[1] > h.a[1] + .5 * h.rH) continue;
      const e = PX(proj(E.x, E.y, E.z)), e1 = PX(proj(E.x + .5, E.y, E.z)), rpx = A.r * Math.abs(e1[0] - e[0]) / .5, gap = Math.abs(e[0] - h.c[0]) - rpx - .95 * h.rH;
      if (gap < .02 * W) res.caixas.push(`ARESTA (${A.nome}) a ${(gap / W * 100).toFixed(2)}% da largura da cabeça de ${k} (< 2%)`); } }
  // OCLU (o AUDIT chama duas vezes no mesmo t: repete o resultado)
  if (mesmo(OCLU_ANT)) res.caixas.push(...OCLU_ANT.err);
  else { const err = []; for (const k of vis) { const h = cabeca(k); if (!naTela(h)) continue; const o = ocluDe(k); if (o.n) err.push(`OCLU: ${o.n} de 9 pontos do rosto de ${k} cobertos por ${o.nome}`); } res.caixas.push(...err); OCLU_ANT = { t: S.t, err }; }
  // CABECAS (contorno desenhado ≈ círculo de raio rH em volta do centro do rosto)
  { const hs = vis.map(k => [k, cabeca(k)]).filter(([, h]) => naTela(h));
    for (let i = 0; i < hs.length; i++) for (let j = i + 1; j < hs.length; j++) { const [ka, A] = hs[i], [kb, Bq] = hs[j], gap = Math.hypot(A.c[0] - Bq.c[0], A.c[1] - Bq.c[1]) - A.rH - Bq.rH;
      if (gap < .01 * W) res.caixas.push(`CABECAS de ${ka} e ${kb} com vão de ${(gap / W * 100).toFixed(2)}% da largura (< 1%)`); } }
  // PULO
  if (mesmo(PULO_ANT)) res.caixas.push(...PULO_ANT.err);
  else { const err = [], cur = {};
    for (const k of vis) { const po = S.pose[k]; if (!po) continue; const mL = bracoPos(po.arms, -1).mao, mR = bracoPos(po.arms, 1).mao, Pp = cards[k].m.position;
      cur[k] = { mL, mR, lean: po.lean || 0, cab: po.cabeca || 0, sd: po.sd || 0, aj: po.aj || 0, qx: po.queixo || 0, x: Pp.x, z: Pp.z, y: Pp.y };
      const o = PULO_ANT && S.t - PULO_ANT.t < .04 ? PULO_ANT.cur[k] : null; if (!o) continue;
      const corte = PULO_ANT.cena !== S.cena, onde = corte ? `no corte (${PULO_ANT.cena.slice(0, 2)} → ${c2})` : 'num quadro';
      for (const [n, A, Bq] of [['esquerda', o.mL, mL], ['direita', o.mR, mR]]) { const d = Math.hypot(A[0] - Bq[0], A[1] - Bq[1]); if (d > 60) err.push(`PULO: mão ${n} de ${k} salta ${d.toFixed(0)} px ${onde}`); }
      if (Math.abs(o.lean - cur[k].lean) > 3 || Math.abs(o.cab - cur[k].cab) > 3) err.push(`PULO: cabeça/corpo de ${k} gira > 3° ${onde}`);
      if ((!corte || PULO_ANT.lugar === LUGAR) && (Math.abs(o.sd - cur[k].sd) > .2 || Math.abs(o.aj - cur[k].aj) > .2 || Math.abs(o.qx - cur[k].qx) > .25)) err.push(`PULO: ${k} senta/ajoelha/baixa a cabeça ${onde}`);   // sentar/levantar no corte só conta dentro do mesmo lugar (troca de lugar = outra cena, outra hora); as mãos e o giro contam em TODO corte (regra 81)
      if (!corte && Math.hypot(o.x - cur[k].x, o.z - cur[k].z, o.y - cur[k].y) > .15) err.push(`PULO: ${k} muda de lugar num quadro`); }
    res.caixas.push(...err); PULO_ANT = { t: S.t, cena: S.cena, lugar: LUGAR, cur, err }; }
  // CORTE / JUMP CUT
  if (mesmo(ANT)) res.caixas.push(...ANT.err);
  else { const agora = { t: S.t, cena: S.cena, lugar: LUGAR, pos: cam.position.clone(), dir: fw(), foco: {}, err: [] }, err = agora.err;
    for (const k of S.foco) if (cards[k].m.visible) { const h = cabeca(k), Pp = cards[k].m.position, pe = proj(Pp.x, Pp.y, Pp.z); agora.foco[k] = { alt: (h.t2[1] - pe[1]) / 2, x: h.c2[0] / 2 }; }
    if (ANT && S.t - ANT.t < .05 && ANT.cena !== S.cena && ANT.lugar === LUGAR) { const dp = ANT.pos.distanceTo(agora.pos), ang = Math.acos(clamp(ANT.dir.dot(agora.dir), -1, 1)) * 180 / Math.PI;
      if (dp < .5 && ang < 10) err.push(`CORTE sem mudar a câmera (${ANT.cena} → ${S.cena}: ${dp.toFixed(2)} m, ${ang.toFixed(1)}°)`);
      if (dp < 1 && ang < 20) for (const [k, q] of Object.entries(agora.foco)) { const o = ANT.foco[k]; if (o && Math.abs(q.alt / o.alt - 1) < .15 && Math.abs(q.x - o.x) < .10) err.push(`JUMP CUT de ${k} (${ANT.cena} → ${S.cena})`); } }
    res.caixas.push(...err); ANT = agora; }
  // COPA
  if (LUGAR === 'estrada' && cards.zaqueu.m.visible) { const h = cabeca('zaqueu');
    if (naTela(h)) for (const c of [...COPA, ...TESTE_COPA]) { if (prof(c.P) < prof(h.C)) continue; const q = proj(c.P.x, c.P.y, c.P.z); if (q[2] >= 1) continue; const e = PX(q), e1 = PX(proj(c.P.x, c.P.y + c.r, c.P.z)), rc = Math.abs(e1[1] - e[1]);
      const gap = Math.hypot(e[0] - h.c[0], e[1] - h.c[1]) - rc - h.rH; if (gap < .5 * h.rH) { res.caixas.push(`COPA: tufo do sicômoro a ${(gap / h.rH).toFixed(3)} raio de cabeça da cabeça de Zaqueu (< 0,5)`); break; } } }
  // GALHO
  if (LUGAR === 'estrada' && cards.zaqueu.m.visible) { const Pz = cards.zaqueu.m.position, dTr = Math.hypot(Pz.x - SIC.x, Pz.z - SIC.z);
    if (Pz.y < 1.7 && dTr < .5 + .05) res.caixas.push(`GALHO: Zaqueu dentro do tronco (${dTr.toFixed(3)} m do eixo, < 0,55)`);
    if (Pz.y > .05 && ZAQ_K >= .999) { const tp = topoPernada(Pz.x, Pz.z), d = Pz.y - tp.y; if (Math.abs(d) > .04) res.caixas.push(`GALHO: os pés de Zaqueu a ${(d * 100).toFixed(1)} cm do topo da pernada (> 4 cm)`); } }
  // ACIMA
  if (cards.zaqueu.m.visible && cards.zaqueu.m.position.y > .5) { const Pz = cards.zaqueu.m.position, Rr = camRt(), s = cards.zaqueu.m.scale.x, xa = PX(proj(Pz.x - Rr.x * .25 * s, Pz.y, Pz.z - Rr.z * .25 * s))[0], xb = PX(proj(Pz.x + Rr.x * .25 * s, Pz.y, Pz.z + Rr.z * .25 * s))[0], yp = PX(proj(Pz.x, Pz.y, Pz.z))[1];
    for (const k of vis) { if (k === 'zaqueu') continue; const h = cabeca(k); if (!naTela(h)) continue; if (yp > h.a[1] && Math.max(xa, xb) > h.c[0] - h.rH && Math.min(xa, xb) < h.c[0] + h.rH) res.caixas.push(`ACIMA: Zaqueu no alto, logo acima da cabeça de ${k}`); } }
  // ALTURA (o topo da cabeça de Zaqueu, em NDC, do 1º ao último quadro do plano)
  if (ALTURA[c2] && cards.zaqueu.m.visible) { const y = cabeca('zaqueu').t2[1], m = ALT_MEM[S.cena] ||= { y0: null, a: S.plano.a };
    if (S.t - S.plano.a < 1 / 30 - 1e-6) m.y0 = y; if (m.y0 !== null && S.t >= S.plano.b - 1 / 30 - 1e-6) { const d = Math.abs(y - m.y0) / 2; if (d < .15) res.caixas.push(`ALTURA: "${ALTURA[c2]}" com o topo da cabeça de Zaqueu andando ${(d * 100).toFixed(2)}% da altura (< 15%)`); } }
  // DESPEJA (regra 146): o punhado de moedas desce da boca da bolsa até a mão da pobre pelo menos 70% na vertical (na tela)
  if (METADE.visible && c2 === '20') { const k = kPour(S.t); if (k > .02 && k < .98) { const b0 = PX(proj(DESP.boca.x, DESP.boca.y, DESP.boca.z)), p0 = PX(proj(DESP.palma.x, DESP.palma.y, DESP.palma.z)), dx = p0[0] - b0[0], dy = p0[1] - b0[1], v = Math.abs(dy) / Math.max(1e-6, Math.hypot(dx, dy));
    if (v < .70 || dy > 0) res.caixas.push(`DESPEJA: as moedas descem só ${(v * 100).toFixed(2)}% na vertical (< 70%)`); } }
  // QUATRO
  if (BANDEJA.visible && S.t >= P('quatro') - 1e-6 && S.t <= F('quatro') + 1e-6) { const cx = []; for (const S0 of PILHAS) { const a = S0.localToWorld(V3(0, 0, 0)), b = S0.localToWorld(V3(0, .14, 0)), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z), r = S0.localToWorld(V3(.045, 0, 0)), qr = proj(r.x, r.y, r.z);
      const al = Math.abs(qb[1] - qa[1]) / 2, w = Math.abs(qr[0] - qa[0]); if (qa[2] >= 1 || Math.abs(qa[0]) > 1 || Math.abs(qa[1]) > 1 || Math.abs(qb[1]) > 1) { res.caixas.push('QUATRO: uma pilha fora do quadro na palavra'); continue; }
      if (al < .03) res.caixas.push(`QUATRO: pilha com ${(al * 100).toFixed(2)}% da altura (< 3%)`); cx.push([qa[0], w]); }
    cx.sort((p, q) => p[0] - q[0]); for (let i = 1; i < cx.length; i++) if (cx[i][0] - cx[i][1] < cx[i - 1][0] + cx[i - 1][1]) res.caixas.push('QUATRO: duas pilhas sobrepostas na tela'); }
  // GRUPO
  if (GRUPOS.includes(c2)) { const n = vis.filter(k => FIGS.includes(k) && naTela(cabeca(k))).length; if (n < 3) res.caixas.push(`GRUPO: só ${n} figurantes à vista com palavra de grupo (< 3)`); }
  // FINAL (regra 156)
  if (LUGAR === 'terraco') { for (const k of vis) if (FIGS.includes(k)) VISTOS_T.add(k);
    if (c2 === '25' && S.t >= S.plano.b - 1 / 30 - 1e-6) for (const k of VISTOS_T) if (!vis.includes(k) || !naTela(cabeca(k))) res.caixas.push(`FINAL: ${k} foi visto no terraço e falta no último plano`); }
  // SOL
  if (!mesmo(SOL_ANT)) { const q = key.position.clone().sub(key.target.position).setY(0), g = q.angleTo(dirSol()) * 180 / Math.PI; SOL_ANT = { t: S.t, err: g > 1 ? [`SOL girado ${g.toFixed(2)}° da câmera do quadro (> 1°)`] : [] }; }
  res.caixas.push(...SOL_ANT.err);
}
const TESTE_COPA = [];
// memória das fixtures que se movem ao longo do plano (só com ?teste=)
const TST = {};
const joaoT = () => { S.esc.joao = .6; G('joao', -.6, 0, { e: 'alegre', look: olha(-.6, 0, ...ZS, .5) }); };   // o figurante de teste no terraço: do tamanho de um menino, à frente da fila, inteiro no quadro e sem encostar em ninguém (a fila de cinco ocupa a largura toda)
function teste(T0, t) {
  TESTE_AR.length = 0; TESTE_COPA.length = 0; const c2 = S.cena.slice(0, 2), OK = T0.endsWith('ok'), T = OK ? T0.slice(0, -2) : T0, lim = (fora, dentro) => OK ? dentro : fora;
  // aresta: um poste de teste atrás de Jesus, posto onde o vão fica em 1,99% (2,01% no ok)
  if (T === 'aresta' && c2 === '04' && cards.jesus.m.visible) { const h = cabeca('jesus'), Rr = camRt(), back = fw().setY(0).normalize(), B0 = h.T.clone().addScaledVector(back, 1.2);
    const r = .05, yE = Math.min(3.98, Math.max(0, h.C.y)), at = s => { const Q = B0.clone().addScaledVector(Rr, s), e = PX(proj(Q.x, yE, Q.z)), e1 = PX(proj(Q.x + .5, yE, Q.z)); return Math.abs(e[0] - h.c[0]) - r * Math.abs(e1[0] - e[0]) / .5 - .95 * h.rH; };
    let lo = 0, hi = 3; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (at(m) < lim(.0199, .0201) * W) lo = m; else hi = m; } const Q = B0.clone().addScaledVector(Rr, lo); TESTE_AR.push({ x: Q.x, z: Q.z, y0: 0, y1: 4, r, nome: `poste de teste a ${lim('1,99', '2,01')}%`, teste: true }); }
  // oclu: um poste a meia distância que cobre 1 (e só 1) dos 9 pontos do rosto de Jesus (no ok, logo ao lado: 0 pontos)
  if (T === 'oclu' && c2 === '04' && cards.jesus.m.visible) { const L0 = M.LUGARES[LUGAR], h = cabeca('jesus'), Rr = camRt(), B0 = cam.position.clone().lerp(h.C, .5); L0.add(POSTE_T); POSTE_T.visible = true;
    const poe = s => { POSTE_T.position.copy(B0).addScaledVector(Rr, s); POSTE_T.position.y = h.C.y; POSTE_T.updateMatrixWorld(true); return ocluDe('jesus').n; };
    let lo = 0, hi = 1.5; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (poe(m) > 0) lo = m; else hi = m; } poe(lim(lo, hi)); }
  // cabecas: o p1 andando de lado até o vão entre as cabeças dele e do p4 ficar em 0,99% da largura (1,01% no ok)
  if (T === 'cabecas' && c2 === '05' && cards.p1.m.visible && cards.p4.m.visible) { const Rr = camRt(), m = cards.p1.m, x0 = m.position.x, z0 = m.position.z, gapDe = s => { m.position.set(x0 + Rr.x * s, m.position.y, z0 + Rr.z * s); m.updateMatrixWorld(true); const A = cabeca('p1'), Bq = cabeca('p4'); return (Math.hypot(A.c[0] - Bq.c[0], A.c[1] - Bq.c[1]) - A.rH - Bq.rH) / W; };
    let lo = 0, hi = 1.2; for (let i = 0; i < 50; i++) { const s = (lo + hi) / 2; if (gapDe(s) < lim(.0099, .0101)) hi = s; else lo = s; } gapDe(OK ? lo : hi); }
  // pulo: a mão esquerda de Zaqueu salta 61 px (59 no ok) num quadro do 15
  if (T === 'pulo' && c2 === '15' && t >= P('feliz') && t < P('feliz') + .1 && S.pose.zaqueu) { const [u, v] = bracoPos(S.pose.zaqueu.arms, -1).mao, pv = PULO_ANT && PULO_ANT.t < t - 1e-6 && PULO_ANT.cur.zaqueu ? PULO_ANT.cur.zaqueu.mL : null;   // a régua é o quadro anterior (o check mede o salto contra ele)
    if (pv) { const n = Math.hypot(u - pv[0], v - pv[1]) || 1, ux = n > 1e-9 ? (u - pv[0]) / n : 1, uy = n > 1e-9 ? (v - pv[1]) / n : 0, d = lim(61, 59); Object.assign(S.pose.zaqueu.arms, ikG(-1, pv[0] + d * ux, pv[1] + d * uy)); } }
  // pulocorte: a mão DIREITA (livre) de Zaqueu abre o 20 a 61 px (59 no ok) de onde estava no último quadro do 19 e volta em 0,4 s; o salto é para o lado de dentro (para baixo a mão parava no quadril, para fora o cotovelo subia)
  if (T === 'pulocorte' && c2 === '20' && t - S.plano.a < .5 && S.pose.zaqueu) { const [u, v] = bracoPos(S.pose.zaqueu.arms, 1).mao;
    if (PULO_ANT && PULO_ANT.t < t - 1e-6 && PULO_ANT.cena !== S.cena && PULO_ANT.cur.zaqueu) { const pv = PULO_ANT.cur.zaqueu.mR, g = Math.PI; TST.pc = [pv[0] + lim(61, 59) * Math.cos(g) - u, pv[1] + lim(61, 59) * Math.sin(g) - v]; }
    if (TST.pc) { const k = 1 - ease(t, S.plano.a + .034, S.plano.a + .45); Object.assign(S.pose.zaqueu.arms, ikG(1, u + TST.pc[0] * k, v + TST.pc[1] * k)); S.maos.zaqueu[1] = maoW('zaqueu', 1); } }
  // corte: o 1º quadro do 06 com a câmera do fim do 05, 0,499 m adiante (0,501 no ok) na mesma direção
  if (T === 'corte' && c2 === '06' && t - S.plano.a < .05 && ANT && ANT.cena !== S.cena) { cam.position.copy(ANT.pos).addScaledVector(ANT.dir, lim(.499, .501)); cam.lookAt(cam.position.clone().add(ANT.dir)); cam.updateMatrixWorld(); }
  // copa: um tufo de teste atrás da cabeça de Zaqueu com o vão em 0,499 raio (0,501 no ok)
  if (T === 'copa' && c2 === '09' && cards.zaqueu.m.visible) { const h = cabeca('zaqueu'), back = fw(), Rr = camRt(), C0 = h.C.clone().addScaledVector(back, 3), r = .5;
    const at = s => { const Q = C0.clone().addScaledVector(Rr, s), e = PX(proj(Q.x, Q.y, Q.z)), e1 = PX(proj(Q.x, Q.y + r, Q.z)); return (Math.hypot(e[0] - h.c[0], e[1] - h.c[1]) - Math.abs(e1[1] - e[1]) - h.rH) / h.rH; };
    let lo = 0, hi = 6; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (at(m) < lim(.499, .501)) lo = m; else hi = m; } TESTE_COPA.push({ P: C0.clone().addScaledVector(Rr, lo), r }); }
  // galho: Zaqueu 4,1 cm acima do topo da pernada (3,9 no ok)
  if (T === 'galho' && c2 === '09' && cards.zaqueu.m.visible) { const m = cards.zaqueu.m, tp = topoPernada(m.position.x, m.position.z); m.position.y = tp.y + lim(.041, .039); m.updateMatrixWorld(true); }
  // tronco: no 08 a subida se aproxima aos poucos do tronco até 0,549 m do eixo (0,551 no ok), a ~1,6 m de altura, e volta aos poucos para a pernada
  if (T === 'tronco' && c2 === '08' && cards.zaqueu.m.visible) { const m = cards.zaqueu.m, { a, b } = S.plano, tY = y => a + (b - a - .02) * .6 * y / (BASE_G.y * .8), w = ease(t, tY(1.0), tY(1.5)) * (1 - ease(t, tY(1.66), b - .03)), d1 = lim(.549, .551);
    m.position.x = lerp(m.position.x, SIC.x + d1 * .8, w); m.position.z = lerp(m.position.z, SIC.z + d1 * .6, w); m.updateMatrixWorld(true);
    cam.position.addScaledVector(camRt(), -.08); cam.updateMatrixWorld(); }   // a câmera do teste fica 8 cm para o lado o plano inteiro (nos dois casos): junto do tronco a mão dele encostava na borda
  // acima: Jesus levado para baixo de Zaqueu na tela (a borda da cabeça dele encosta 1 px dentro da faixa do corpo de Zaqueu; 1 px fora no ok)
  if (T === 'acima' && c2 === '10' && cards.jesus.m.visible) { const m = cards.jesus.m, Rr = camRt(), x0 = m.position.x, z0 = m.position.z, Pz = cards.zaqueu.m.position, s = cards.zaqueu.m.scale.x;
    const xs = [PX(proj(Pz.x - Rr.x * .25 * s, Pz.y, Pz.z - Rr.z * .25 * s))[0], PX(proj(Pz.x + Rr.x * .25 * s, Pz.y, Pz.z + Rr.z * .25 * s))[0]], xmin = Math.min(...xs);
    const f = d => { m.position.set(x0 + Rr.x * d, m.position.y, z0 + Rr.z * d); m.updateMatrixWorld(true); const h = cabeca('jesus'); return h.c[0] + h.rH - xmin; };
    let lo = -2, hi = 3; for (let i = 0; i < 50; i++) { const d = (lo + hi) / 2; if (f(d) < lim(1, -1)) lo = d; else hi = d; } f(hi); }
  // altura: a subida INTEIRA do 08 encolhida por um fator só (o mesmo caminho, do pé da árvore para cima), até o topo da cabeça andar 14,9% da altura da tela (15,1% no ok)
  if (T === 'altura' && c2 === '08' && cards.zaqueu.m.visible) { const m = cards.zaqueu.m, { a, b } = S.plano, r = clamp((t - a) / (b - a - .04)), P0 = noGalho(0); if (t - a < 1 / 30 - 1e-6) TST.r1 = r;
    const poe = (q, s) => { m.position.copy(noGalho(.8 * q)).sub(P0).multiplyScalar(s).add(P0); m.updateMatrixWorld(true); return cabeca('zaqueu').t2[1]; };
    let lo = 0, hi = 1; for (let i = 0; i < 50; i++) { const s = (lo + hi) / 2; if (Math.abs(poe(1, s) - poe(TST.r1 || 0, s)) / 2 < lim(.149, .151)) lo = s; else hi = s; } poe(r, lo); }
  // despeja: o conjunto inteiro (mão esquerda de Zaqueu + bolsa + moedas) chega mais para o lado de lá da pobre, na mesma altura (para o lado dele o cotovelo subia até o ombro), desde o começo do gesto, até as moedas caírem 69,9% na vertical (70,1% no ok); volta com a mão
  if (T === 'despeja' && c2 === '20' && METADE.visible && t >= P('dar') - .45) { const DIR = camRt().negate(), m0 = maoW('zaqueu', -1), B0 = BOLSA.position.clone(), b0 = DESP.boca.clone(), b = S.plano.b, sg = S.segura.find(q => q.nome === 'bolsa'), g0 = sg && sg.P.clone(), k = kPour(t), fz = fw();
    const razao = (bo, pa) => { const p = PX(proj(pa.x, pa.y, pa.z)), q = PX(proj(bo.x, bo.y, bo.z)); return Math.abs(p[1] - q[1]) / Math.hypot(p[0] - q[0], p[1] - q[1]); };
    const mao = Q => { Object.assign(S.pose.zaqueu.arms, maoNo('zaqueu', -1, Q)); return maoW('zaqueu', -1); };
    const leva = s => { const d = mao(m0.clone().addScaledVector(DIR, s)).sub(m0); BOLSA.position.copy(B0).add(d); DESP.boca = b0.clone().add(d); if (sg) sg.P.copy(g0).add(d); return razao(DESP.boca, DESP.palma); };
    const acha = f => { let lo = 0, hi = .3; for (let i = 0; i < 60; i++) { const s = (lo + hi) / 2; if (f(s) > lim(.699, .701)) lo = s; else hi = s; } return lo; };
    // antes de despejar, a medida vem da pose de chegada (a palma da pobre já estendida); despejando, da pose do quadro
    if (k <= .02) { const W0 = poseCartao('pobre', ...bracoPos({ ...SOLTO_O, ...RECEBE_P }, 1).mao), pa = W0.clone().addScaledVector(fz, -.12).add(V3(0, .03, 0)); TST.s = acha(s => razao(mao(W0.clone().add(V3(0, .2, 0)).addScaledVector(DIR, s)).addScaledVector(fz, -.1).add(V3(0, -.02, 0)), pa)); }
    else if (k < .98) TST.s = acha(leva);
    leva((TST.s || 0) * ease(t, P('dar') - .45, P('metade') - .1) * (1 - ease(t, b - .55, b - .1))); S.maos.zaqueu[0] = maoW('zaqueu', -1); METADE.position.copy(DESP.boca).lerp(DESP.palma, k); FIO.forEach((m, i) => { m.position.copy(DESP.boca).lerp(DESP.palma, clamp(k - (i + 1) * .07)); }); }
  // quatro: uma pilha encolhida a 2,99% da altura (3,01% no ok) na palavra
  if (T === 'quatro' && BANDEJA.visible && t >= P('quatro') && t <= F('quatro')) { const S0 = PILHAS[2], f = s => { S0.scale.y = s; S0.updateMatrixWorld(true); const a = S0.localToWorld(V3(0, 0, 0)), b = S0.localToWorld(V3(0, .14, 0)); return Math.abs(proj(b.x, b.y, b.z)[1] - proj(a.x, a.y, a.z)[1]) / 2; };
    let lo = 0, hi = 1; for (let i = 0; i < 50; i++) { const s = (lo + hi) / 2; if (f(s) < lim(.0299, .0301)) lo = s; else hi = s; } f(lo); }
  if (T === 'quatrojunto' && BANDEJA.visible && t >= P('quatro') && t <= F('quatro')) { const A = PILHAS[1], Bq = PILHAS[2], f = s => { Bq.position.x = A.position.x + s; Bq.updateMatrixWorld(true); const a = A.localToWorld(V3(0, 0, 0)), b = Bq.localToWorld(V3(0, 0, 0)), ra = A.localToWorld(V3(.045, 0, 0)), rb = Bq.localToWorld(V3(.045, 0, 0)), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z);
      return (qb[0] - Math.abs(proj(rb.x, rb.y, rb.z)[0] - qb[0])) - (qa[0] + Math.abs(proj(ra.x, ra.y, ra.z)[0] - qa[0])); };
    let lo = 0, hi = .2; for (let i = 0; i < 50; i++) { const s = (lo + hi) / 2; if (f(s) < 0) lo = s; else hi = s; } f(OK ? hi + 1e-4 : lo - 1e-4); }
  // grupo: o 25 com um figurante a mais (João, em pé no terraço) e sem Pedro: ficam 3 (o mínimo) no ok; no caso que falha João também não está: ficam 2
  if (T === 'grupo' && c2 === '25') { cards.pedro.m.visible = false; if (OK) joaoT(); }
  // final: um figurante a mais (João, em pé no terraço) no 25 inteiro: some no ÚLTIMO quadro (falha) ou só no PENÚLTIMO (ok)
  if (T === 'final' && c2 === '25') { joaoT(); const n = Math.ceil((S.plano.b - t) * 30 - 1e-3); if (n === lim(1, 2)) cards.joao.m.visible = false; }
  // sol: no 09, o sol girado 1,01° em volta do alvo (0,99° no ok); antes, o sol acompanha a câmera dos casos que a movem (corte, tronco)
  ajustaSol(); if (T === 'sol' && c2 === '09') { key.position.sub(key.target.position).applyAxisAngle(V3(0, 1, 0), lim(1.01, .99) * Math.PI / 180).add(key.target.position); key.updateMatrixWorld(); }
}
window.PLANOS = desenhaPlano.lista;
window.CABECAS = () => Object.keys(cards).filter(k => cards[k].m.visible).map(k => { const h = cabeca(k), p = cards[k].m.position; return { k, c: h.c2, t: h.t2, rH: h.rH, pe: proj(p.x, p.y, p.z), y: p.y }; });
window.LUGAR = () => LUGAR;
window.DBG = { cards, proj, cam, rostoCartao, topoCartao, S, M, R, scene, COPA, cabeca };
// o tampo da mesa baixa fica ENTRE a câmera e quem está sentado (a linha da câmera até os joelhos dele cruza o tampo)
const tampoNaFrente = Pp => { if (LUGAR !== 'terraco') return false; const C = cam.position, D = V3(Pp.x, .15, Pp.z), s = (C.y - MESA.h) / (C.y - D.y); if (s < 0 || s > 1) return false; const x = lerp(C.x, D.x, s), z = lerp(C.z, D.z, s);
  return Math.abs(x - MESA.x) < MESA.w / 2 && Math.abs(z - MESA.z) < MESA.d / 2; };

contrato({ DUR: TL.DUR, render: desenha, extras, teste, nuvensDoPlano: () => {}, tampoNaFrente, mesaAltura: MESA.h,
  cita: [[P('zaqueu', 1), F('jerico'), ['zaqueu']], [P('jesus', 1), F('passando'), ['jesus']], [P('ele', 2), F('baixinho'), ['zaqueu']], [P('ele', 3), F('frente'), ['zaqueu']],
    [P('jesus', 2), F('embaixo'), ['jesus']], [P('zaqueu', 2), F('logo'), ['zaqueu']], [P('tua'), F('casa', 1), ['zaqueu']], [P('ele', 4), F('hora'), ['zaqueu']], [P('recebe'), F('feliz'), ['jesus', 'zaqueu']],
    [P('povo'), F('cochichar'), ['m1', 'm2', 'm3']], [P('serio'), F('isso'), ['m1', 'm2']], [P('ele', 5), F('hospedar'), ['jesus']], [P('pecador'), F('pecador'), ['zaqueu']], [P('zaqueu', 3), F('direto'), ['zaqueu']],
    [P('pobres'), F('pobres'), ['pobre']], [P('alguem'), F('alguem'), ['lavrador']], [P('jesus', 4), F('responde'), ['jesus']], [P('ele', 6), F('abraao'), ['zaqueu']],
    [P('jesus', 5), F('lista'), ['jesus']], [P('quem', 2), F('lista'), ['zaqueu']]] });
