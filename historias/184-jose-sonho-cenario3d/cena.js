// 184 · José e o sonho do anjo (Mateus 1,18-25) — cenário em 3D (lib/mundo3d.js), personagens 2D (cartões).
// Lugares próprios desta história (nenhum copiado do piloto 182): a RUELA de Nazaré com a oficina de José e o pátio da casa de Maria (manhã e noite),
// a OFICINA de carpinteiro por dentro, o QUARTO de José à noite, a VISÃO dourada (o prado do sonho) e o MORRO do profeta ao entardecer.
import { S } from './lib/estado.js';
import { ease, lerp, clamp, sm, rnd } from './lib/math.js';
import { elenco, pessoa, cards, passo, poseCartao, topoCartao, rostoCartao, maoNo } from './lib/cast.js';
import { gesto, reta, flexiona, ikG, bracoPos, SOLTO_O } from './lib/arms.js';
import { TU_D, TU_E, PEITO_I, PALMAS_C, LIVRE, NAO_J, CONCHA_P } from './lib/poses.js';
import { B, fala, FECHA } from './lib/expr.js';
import { camAt, camMove } from './lib/camera.js';
import { tempos } from './lib/timeline.js';
import { contrato } from './lib/audit-page.js';
import { proj, cam, tex, canvas, atras, W, H } from './lib/stage.js';
import { glowT } from './lib/fx.js';
import * as M from './lib/mundo3d.js';
const { THREE, V3, mat, bloco, parede, poe3, scene } = M;

const TL = await tempos('./183_jose-sonho-do-anjo_timestamps.json'), P = TL.palavra, F = TL.fim;
TL.chaves(['prometida', 'casamento', 'morar', 'gravida', 'chao', 'sabe', 'justo', 'expor', 'mundo', 'decide', 'segredo', 'quietinho', 'noite', 'pensando', 'pega', 'sono',
  ['anjo', 1], ['aparece', 2], 'sonho', 'fala', 'davi', 'medo', 'receber', ['esposa', 1], 'espirito', ['filho', 3], 'nome', 'jesus', 'salvar', 'povo', 'pecados', 'profeta', 'dito',
  'virgem', ['gravida', 2], ['filho', 4], 'chamar', 'emanuel', 'deus', 'gente', 'acorda', 'discutindo', 'prova', 'levanta', 'faz', 'mandou', 'recebe', ['esposa', 2], 'silencio', 'obedecer', 'barulho', 'continua', 'andando']);

// ═════════ ELENCO ═════════ (José carpinteiro de túnica castanha; Maria de azul com véu claro; o anjo de branco, com asas de pena; Isaías idoso, roxo)
elenco({
  jose: { pele: '#c8946a', manto: '#9a6a3e', barra: '#e6d2a4', faixa: '#4a3020', cabelo: '#3a2416', estilo: 'curto', barba: '#3a2416' },
  maria: { pele: '#d6a47c', manto: '#2f6cb4', barra: '#e8e0cc', faixa: '#e8e0cc', cabelo: '#3a2418', estilo: 'longo', capuz: '#eaf0f4', cilios: true },
  anjo: { pele: '#e2bc94', manto: '#fbf5e6', barra: '#e8b84a', faixa: '#e8b84a', cabelo: '#b07c44', estilo: 'curto' },
  profeta: { pele: '#c99a72', manto: '#6a3a7a', barra: '#e0c070', faixa: '#e0c070', cabelo: '#ece8e0', estilo: 'curto', barba: '#f0ece4', rugas: true, capuz: '#d8c8a4' },
  p1: { pele: '#c89a70', manto: '#b8662e', faixa: '#5a3a20', cabelo: '#2a1a12', estilo: 'curto', barba: '#2a1a12' },
  p2: { pele: '#dcae88', manto: '#a24a6a', faixa: '#e8d8b0', cabelo: '#4a2a1a', estilo: 'longo', capuz: '#e8d0b8', cilios: true },
  p3: { pele: '#b98a60', manto: '#3f7a5a', faixa: '#e0c070', cabelo: '#1a1210', estilo: 'curto' },
  p4: { pele: '#d8aa84', manto: '#7a6a9a', faixa: '#4a3a5a', cabelo: '#d8d0c4', estilo: 'curto', barba: '#d8d0c4', rugas: true },
}, { jose: 2.4, maria: 2.4, anjo: 2.4, profeta: 2.4, p1: 1.8, p2: 1.8, p3: 1.8, p4: 1.8 });
M.cartoesNoMundo();
const POVO = ['p1', 'p2', 'p3', 'p4'];

// ═════════ ASAS DE PENA do anjo (regra 79: contorno arredondado, penas sobrepostas; as de 145/175, filhas do cartão, atrás dele) ═════════
const ASA_TX = (() => { const c = canvas(512, 256), g = c.getContext('2d'), raiz = [24, 120];
  const pena = (a, L, w, cor) => { g.save(); g.translate(...raiz); g.rotate(a); g.beginPath(); g.moveTo(0, -w * 0.5); g.quadraticCurveTo(L * 0.55, -w * 1.05, L - w * 0.5, -w * 0.45);
    g.arc(L - w * 0.5, 0, w * 0.5, -Math.PI / 2, Math.PI / 2); g.quadraticCurveTo(L * 0.55, w * 1.05, 0, w * 0.5); g.closePath(); g.fillStyle = cor; g.fill(); g.lineWidth = 7; g.strokeStyle = '#b8862a'; g.stroke();
    g.beginPath(); g.moveTo(L * 0.15, 0); g.lineTo(L - w * 0.7, 0); g.lineWidth = 3; g.strokeStyle = 'rgba(190,140,60,.6)'; g.stroke(); g.restore(); };
  for (let i = 0; i < 7; i++) pena(-0.36 + i * 0.12, 470 - i * 42, 44, i % 2 ? '#fff4dc' : '#ffeccc');
  for (let i = 0; i < 5; i++) pena(-0.3 + i * 0.13, 260 - i * 22, 52, '#fff8ec');
  g.beginPath(); g.ellipse(70, 112, 70, 44, -0.2, 0, 7); g.fillStyle = '#fffaf2'; g.fill(); g.lineWidth = 7; g.strokeStyle = '#b8862a'; g.stroke();
  return tex(c); })();
const asaMat = new THREE.MeshBasicMaterial({ map: ASA_TX, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, fog: false, toneMapped: false });
const ASAS = [-1, 1].map(s => { const pv = new THREE.Object3D(), L = 0.62, geo = new THREE.PlaneGeometry(L, L / 2); geo.translate(L / 2 - L * 24 / 512, L / 2 * (8 / 256), 0);
  const m = new THREE.Mesh(geo, asaMat); pv.position.set(s * 0.14, 1.04, -0.03); pv.scale.x = s; pv.add(m); cards.anjo.m.add(pv); return { s, pv, L }; });
const asas = (t, aberta = 0.5) => { const bate = Math.sin(t * 2.6); for (const a of ASAS) { const ang = (lerp(48, 30, aberta) + 5 * bate) * Math.PI / 180; a.pv.rotation.z = a.s > 0 ? ang : -ang; } };

// ═════════ LUZ (um clima por lugar e hora) ═════════
const MANHA = { top: '#5a94ee', mei: '#a6cbf6', hor: '#cfe0f8', hs: '#fff0dc', hg: '#8a6a50', hi: 1.05, kc: '#ffe0ac', ki: 3.4, sol: [12, 7, 4], fog: '#eed8bc', fn: 30, ff: 170, luz: '#fff4e6', exp: .78, ext: 16 };
const NOITE_R = { top: '#26388e', mei: '#4a62ba', hor: '#9490d4', hs: '#8ea2f0', hg: '#3a3040', hi: 1.35, kc: '#a8bcff', ki: 2.0, sol: [-8, 14, 10], fog: '#34407c', fn: 22, ff: 120, est: 1, luz: '#e2e4f6', exp: 1.0, ext: 14 };
const OFIC_D = { top: '#4a78d0', hor: '#c8d8f0', hs: '#ffe8cc', hg: '#6a4a30', hi: .85, kc: '#ffd8a0', ki: 0.0, sol: [6, 8, 4], fog: '#5a3c28', fn: 14, ff: 50, luz: '#fff2e4', exp: 1.15, ext: 9, env: .35 };
const OFIC_T = { ...OFIC_D, hs: '#ffd2a8', hi: .95, luz: '#ffeedc', exp: 1.3 };   // fim de tarde
const OFIC_N = { top: '#101a58', hor: '#3a4a96', hs: '#ffc8a0', hg: '#6a4028', hi: .62, kc: '#a8bcff', ki: 0.0, sol: [3, 9, -8], fog: '#3a2418', fn: 12, ff: 50, luz: '#ffe8d4', exp: 1.1, ext: 9 };
const QUARTO = { top: '#12205e', hor: '#3e52a0', hs: '#ffcca4', hg: '#5a3826', hi: .7, kc: '#a8bcff', ki: .0, sol: [3, 9, -8], fog: '#3a2418', fn: 12, ff: 60, est: 1, luz: '#ffeedd', exp: 1.15, ext: 8 };
const ALVOR = { top: '#6a6ad8', mei: '#c8b0e0', hor: '#ffc8c0', hs: '#e8d8f4', hg: '#6a4a3a', hi: .95, kc: '#ffc890', ki: 0.0, sol: [3, 9, -8], fog: '#4a3448', fn: 12, ff: 60, luz: '#fff0e6', exp: 1.15, ext: 8 };
const VISAO = { top: '#8c7ce8', mei: '#f6bccc', hor: '#ffc8d0', hs: '#ffe6d4', hg: '#8a6a5a', hi: 1.0, kc: '#ffd490', ki: 2.6, sol: [-9, 7, -12], fog: '#eec4b8', fn: 14, ff: 90, luz: '#fff2e4', exp: .9, ext: 16 };
const VISAO13 = { ...VISAO, top: '#5a4cb0', mei: '#c86c9c', hor: '#c8707c', fog: '#b86a78', hs: '#f0c8c0' };   // o prado no começo do sonho: céu mais fundo e névoa mais escura atrás de Maria e do anjo (o rosto manda)
const ANTIGO = { top: '#e8945a', mei: '#f8c080', hor: '#ffe0a0', hs: '#ffe0c0', hg: '#8a5a3a', hi: 1.0, kc: '#ffb06a', ki: 3.6, sol: [-13, 7, 7], fog: '#f0c090', fn: 30, ff: 160, luz: '#fff0dc', exp: .95, ext: 18 };
let L, LUGAR = '';
const EXPF = { '01': .7, '02': .85, '04': .6, '08': .8, '10': .8, '11': .85, '12': .85, '16': .7, '22': .85, '23': .85, '24': .85, '25': .7, '26': .7, '28': .5 };   // exposição do mundo por plano (os cartões não passam pelo tone mapping: baixar o `exp` escurece o fundo e deixa o rosto como está)
const vai = (n, C, alvo) => { M.mostra(n); LUGAR = n; const f = EXPF[S.cena.slice(0, 2)] ?? 1; L = M.clima(f === 1 ? C : { ...C, exp: (C.exp ?? 1.12) * f }, alvo); S.fora = !['oficina', 'quarto'].includes(n); };

// ═════════ AJUDANTES ═════════
const POSE_X = {};   // a pose inteira de cada um neste quadro (para as regras próprias: barriga, bebê, olhos)
S.resets.push(() => { for (const k in POSE_X) delete POSE_X[k]; S.aberto = false; });   // (a lib não zera o S.aberto: zera aqui, a cada quadro)
const G = (k, x, z, p, y = 0) => { const s = S.esc[k] || 1; pessoa(k, x, z, { e: 'serenoN', blink: B(S.t, k.length * 7 + x * 3), look: 0, semSombra: true, ...SOLTO_O, ...p }, L, y);
  POSE_X[k] = p; if (!p.semContato) M.contatoEm(x, y, z, .95 * s * (p.ajoelhado ? 1.15 : 1), .6 * s); };
const PEITO_M = { ...SOLTO_O, ...ikG(-1, 262, 505) };                                   // a mão esquerda deitada no peito (regra 183)
const BARRIGA = { ...ikG(-1, 275, 655), ...ikG(1, 325, 655) };                          // as duas mãos pousadas na barriga, cotovelos junto do corpo (nunca "mão no quadril": regra 4)
const BEBE = { obede: true, bebeAcordado: true, ...ikG(-1, 232, 548), ...ikG(1, 368, 548) };   // o bebê no colo, os braços em volta da manta (a pose do piloto dava "mão no quadril")
const TU_DM = { ...SOLTO_O, ...ikG(1, 480, 540), concha: 'd' };                       // a mão direita estendida para quem está à direita, palma para cima (o caminho do gesto não passa pelo quadril)

// ═════════ LUGARES ═════════
// LUZES[lugar] = fontes de luz claras (chama, janela/porta acesa) e ARESTAS[lugar] = arestas verticais (batentes, postes): nenhuma encosta numa cabeça (regras 4/109)
const LUZES = {}, ARESTAS = {};
const luzEm = (lg, x, y, z, nome, quando = () => true) => (LUZES[lg] ||= []).push({ P: V3(x, y, z), nome, quando });
const arestaEm = (lg, x, z, y0, y1, r, nome) => (ARESTAS[lg] ||= []).push({ x, z, y0, y1, r, nome });
const escuro = new THREE.MeshStandardMaterial({ color: '#21150e', roughness: 1 });
const acesoM = new THREE.MeshBasicMaterial({ color: '#ffb35a', toneMapped: false });
const madE = mat('madeira', '#6e4a2c'), madM = mat('madeira', '#8a5e38'), madC = mat('madeira', '#b0804e');
// cavalete de carpinteiro (duas pernas em A e a trave), com uma tábua por cima
function cavalete(g, x, z, r = 0, tabua = true) { const C = new THREE.Group(); C.position.set(x, 0, z); C.rotation.y = r; g.add(C);
  poe3(C, bloco(1.3, .1, .14, .02), madM, 0, .6, 0); for (const s of [-1, 1]) for (const q of [-1, 1]) poe3(C, bloco(.07, .66, .07, .015), madE, s * .52, 0, q * .14, { r: [-q * .26, 0, 0] });
  if (tabua) poe3(C, bloco(1.9, .05, .3, .015), madC, .15, .7, 0); return C; }
// lasca de madeira (aparas em espiral, claras): volume de verdade no chão e na bancada
const APARA = new THREE.TorusGeometry(.045, .01, 6, 14, Math.PI * 1.6), aparaM = mat('liso', '#ecd09a', { roughness: .8 });
const aparas = (g, cx, cz, n, raio, y = 0, s0 = 1) => { for (let k = 0; k < n; k++) { const a = rnd(k * 3 + cx) * 6.28, q = Math.sqrt(rnd(k * 7 + cz)) * raio; poe3(g, APARA, aparaM, cx + Math.cos(a) * q, y + .012, cz + Math.sin(a) * q * .7, { r: [rnd(k) * 3, rnd(k * 5) * 6, rnd(k * 9) * 3], s: s0 * (.7 + .6 * rnd(k * 11)), sombra: false }); } };

// — RUELA de Nazaré: a oficina de José (esquerda, x −11…−3), a rua de pedra com o poço, o pátio da casa de Maria (direita, x 3…12) e o morro em socalcos —
const ruela = M.lugar('ruela'), noiteR = new THREE.Group(); ruela.add(noiteR); S.resets.push(() => { noiteR.visible = false; });
const hR = (x, z) => { const s = Math.max(0, -z - 13); return s * .34 + (M.fbm(x * .3 + 20, z * .3 + 20, 2) - .45) * (s > 0 ? .9 : .1) + Math.max(0, z - 10) * .12; };
{ const g = ruela, muJ = mat('estuque', '#e0caa2'), muM = mat('estuque', '#ecdab6'), pd = mat('blocos', '#c2a882', { metros: 3 });
  M.terreno(140, 120, 70, 60, hR, mat('estuque', '#b29874'), g, 1);
  poe3(g, bloco(46, .06, 6.4, .02), mat('lajes', '#c6ae8c', { metros: 3.4 }), 0, -.03, 1.4);
  // a casa-oficina de José: porta larga da oficina, janela, platibanda, vigas, tábuas encostadas, cavalete e toras
  poe3(g, parede(8, 3.4, .45, [{ x: -1.5, y: 0, w: 2.2, h: 2.4 }], .05), muJ, -7, 0, -2);
  poe3(g, bloco(8, 3.4, 5.2), muJ, -7, 0, -5.15);
  for (const [x, y, w, h] of [[-8.5, 1.2, 2.2, 2.4]]) { poe3(g, new THREE.PlaneGeometry(w, h), escuro, x, y, -2.52, { sombra: false }); }

  poe3(g, bloco(8.1, .42, .32, .04), muJ, -7, 3.36, -2.14); for (let k = 0; k < 12; k++) poe3(g, new THREE.CylinderGeometry(.07, .08, .5, 10), madE, -10.6 + k * .65, 3.0, -1.85, { r: [Math.PI / 2, 0, 0] });
  poe3(g, bloco(1.05, 2.3, .08, .02), madM, -10.05, 0, -1.55, { r: [0, -1.15, 0] });
  for (let i = 0; i < 6; i++) poe3(g, bloco(.24, 2.5 + rnd(i) * .5, .05, .015), mat('madeira', ['#a8784a', '#946638', '#b88a58'][i % 3]), -10.75 + i * .2, 0, -1.55, { r: [-.19, 0, (rnd(i * 3) - .5) * .06] });
  cavalete(g, -8.2, -.5, .1); for (let k = 0; k < 3; k++) poe3(g, new THREE.CylinderGeometry(.17, .17, 1.5, 16), mat('madeira', '#6a4a30'), -4.3 + (k === 2 ? .17 : k * .34), .17 + (k === 2 ? .29 : 0), -1.4, { r: [0, 0, Math.PI / 2] });
  aparas(g, -8.2, -.3, 40, .7);
  arestaEm('ruela', -9.6, -2, 0, 2.4, .05, 'batente da oficina'); arestaEm('ruela', -7.4, -2, 0, 2.4, .05, 'batente da oficina');
  // o pátio da casa de Maria: muro com portão em arco, chão de lajes, forno de barro, tear, figueira, jarros, e a casa no fundo
  poe3(g, parede(9, 2.3, .4, [{ x: -2.5, y: 0, w: 1.5, h: 2.05, arco: true }], .05), muM, 7.5, 0, -2);
  for (const x of [3.2, 11.8]) poe3(g, bloco(.4, 2.3, 9.0), muM, x, 0, -6.5);
  poe3(g, bloco(8.4, .05, 8.6, .02), mat('lajes', '#cdb48e', { metros: 2.4 }), 7.5, -.02, -6.7);
  poe3(g, parede(9, 3.6, .45, [{ x: 2.0, y: 0, w: 1.0, h: 2.1, arco: true }, { x: -1.6, y: 1.4, w: .6, h: .8, arco: true }], .05), muM, 7.5, 0, -11);
  poe3(g, bloco(9, 3.6, 3.5), muM, 7.5, 0, -13.2); for (const [x, y, w, h] of [[9.5, 1.05, 1.0, 2.1], [5.9, 1.8, .6, .8]]) poe3(g, new THREE.PlaneGeometry(w, h), escuro, x, y, -11.43, { sombra: false });
  poe3(g, bloco(9.1, .4, .3, .04), muM, 7.5, 3.58, -11.15); poe3(g, bloco(.78, 1.9, .06, .02), madM, 4.0, 0, -2.75, { r: [0, 1.3, 0] });
  poe3(g, M.torno([[0, 0], [.56, 0], [.6, .3], [.52, .62], [.34, .84], [.2, .9], [.12, .9], [.12, .86], [0, .86]], 30), mat('estuque', '#b8724a', { metros: .8 }), 10.6, 0, -9.6);
  { const T = new THREE.Group(); T.position.set(4.2, 0, -10.6); g.add(T); for (const s of [-1, 1]) poe3(T, bloco(.09, 1.9, .09, .015), madE, s * .62, 0, 0); poe3(T, bloco(1.4, .1, .1, .015), madE, 0, 1.85, 0); poe3(T, bloco(1.4, .1, .1, .015), madE, 0, .35, 0);
    for (let k = 0; k < 18; k++) poe3(T, new THREE.CylinderGeometry(.004, .004, 1.45, 4), mat('liso', '#efe4cc'), -.55 + k * .065, 1.12, .02, { sombra: false }); poe3(T, bloco(1.15, .55, .012, .004), mat('pano', '#c24a3a'), 0, .42, .03); }
  M.oliveira3(g, 10.7, -5.0, .95, 0, 7);
  for (const [x, z, s, c] of [[5.6, -10.8, .9, '#b8683c'], [6.2, -10.9, .65, '#c88850'], [8.1, -10.85, 1.0, '#a8583a'], [3.8, -3.0, .8, '#c07848']]) M.vaso(g, x, z, s, c);
  M.saco(g, 11.2, -9.6, .9);
  arestaEm('ruela', 4.25, -2, 0, 2.05, .05, 'batente do portão'); arestaEm('ruela', 5.75, -2, 0, 2.05, .05, 'batente do portão'); arestaEm('ruela', 3.58, -10.6, 0, 1.9, .05, 'poste do tear'); arestaEm('ruela', 4.82, -10.6, 0, 1.9, .05, 'poste do tear');
  // o poço na rua: anel de pedra, água escura, as duas forquilhas, a trave, a corda e o balde
  poe3(g, M.torno([[.5, 0], [.74, 0], [.76, .74], [.66, .82], [.56, .76], [.5, .1]], 36), mat('blocos', '#b8a080', { metros: 1.2 }), 3.1, 0, 4.4);
  poe3(g, new THREE.CircleGeometry(.5, 28), mat('liso', '#1e2a30', { roughness: .2 }), 3.1, .45, 4.4, { r: [-Math.PI / 2, 0, 0], sombra: false });
  for (const s of [-1, 1]) poe3(g, bloco(.09, 1.7, .09, .015), madE, 3.1 + s * .7, 0, 4.4); poe3(g, new THREE.CylinderGeometry(.04, .04, 1.6, 10), madE, 3.1, 1.62, 4.4, { r: [0, 0, Math.PI / 2] });
  poe3(g, new THREE.CylinderGeometry(.008, .008, .7, 5), mat('liso', '#9a8060'), 3.1, 1.27, 4.4); poe3(g, M.torno([[0, 0], [.12, 0], [.15, .22], [.13, .24], [0, .1]], 18), madM, 3.1, .7, 4.4);
  arestaEm('ruela', 2.4, 4.4, 0, 1.7, .05, 'forquilha do poço'); arestaEm('ruela', 3.8, 4.4, 0, 1.7, .05, 'forquilha do poço');
  // coisas perto da câmera (profundidade): jarros, cestos e tábuas na rua
  for (const [x, z, s, c] of [[-2.6, 4.6, .9, '#b8683c'], [-2.1, 4.9, .6, '#c88850'], [4.6, 5.2, .8, '#a8583a'], [-6.2, 3.6, 1.0, '#c07848']]) M.vaso(g, x, z, s, c);
  M.saco(g, 5.2, 4.8, 1); M.caixote(g, -5.4, 4.2, .8, .5, .6, .3); M.caixote(g, -.25, 5.0, .8, .45, .55, .35); M.vaso(g, .95, 5.15, .8, '#a8583a'); poe3(g, bloco(2.2, .05, .26, .015), madC, -7.4, .02, 3.4, { r: [0, .2, 0] });
  // do outro lado da rua (z ≥ 9) e o morro em socalcos com casas e oliveiras; colinas da Galileia ao longe
  poe3(g, bloco(34, 1.0, .7, .05), pd, 0, 0, 11.6);
  const cs = ['#e2caa2', '#d8bc92', '#ead8b8', '#cfae84', '#e6d0ac'];
  for (let k = 0; k < 22; k++) { const f = k % 4, z = -17 - f * 5.5, x = (Math.floor(k / 4) - 2.6) * 7.2 + (rnd(k) - .5) * 3 + (f % 2) * 3.4; const w = 3.6 + rnd(k * 3) * 2.2, y = hR(x, z) - .3;
    M.casa3(g, x, z, w, 2.6 + rnd(k * 5) * 1.8, 3.8, { y, r: (rnd(k * 7) - .5) * .4, cor: cs[k % 5], i: k + 120, acesa: false, cupula: k % 5 === 0, lados: false });
    if (k % 3 === 0 && x > 2) { const wx = x + (rnd(k * 9) - .5) * w * .5, wy = y + 1.45, wz = z + 1.92; poe3(noiteR, new THREE.PlaneGeometry(.5, .7), acesoM, wx, wy, wz, { sombra: false }); luzEm('ruela', wx, wy, wz, 'janela acesa no morro', () => noiteR.visible); } }
  for (let k = 0; k < 14; k++) { const x = (rnd(k * 13) - .5) * 44, z = -15 - rnd(k * 17) * 22; if (Math.abs(x - 7.5) < 6 && z > -18) continue; M.oliveira3(g, x, z, .8 + rnd(k) * .5, hR(x, z) - .1, k + 3); }
  M.palma3(g, 13.2, -1.2, 5.6, 0, 3); M.palma3(g, -12.4, -1.0, 6.2, 0, 5);
  for (const [x, z, r, h, i] of [[-48, -86, 62, 20, 1], [44, -92, 70, 24, 2], [0, -110, 80, 18, 3]]) M.colina(g, x, z, r, h, '#8e9a6c', i, 'estuque'); }

// — OFICINA de José por dentro: bancada com plaina e aparas, painel de ferramentas, tábuas encostadas, cavalete, a cama de casal pela metade (a casa que ele prepara) —
const ofi = M.lugar('oficina'), frenteO = new THREE.Group(), lampO = new THREE.Group(); ofi.add(frenteO, lampO); S.resets.push(() => { frenteO.visible = true; lampO.visible = false; lampO.scale.setScalar(1); });
{ const g = ofi, w = mat('estuque', '#c4a47a');
  poe3(g, bloco(8.4, .2, 7.4, .02), mat('lajes', '#a08668', { metros: 2.2 }), 0, -.2, 0);
  poe3(g, parede(8.4, 3.6, .4, [{ x: 2.4, y: 1.55, w: 1.0, h: .95 }], .05), w, 0, 0, -3.5);
  poe3(g, parede(7.4, 3.6, .4, [], .05), w, -4.0, 0, 0, { r: [0, Math.PI / 2, 0] });
  poe3(g, parede(7.4, 3.6, .4, [{ x: .7, y: 0, w: 1.6, h: 2.5 }], .05), w, 4.0, 0, 0, { r: [0, -Math.PI / 2, 0] });
  poe3(g, new THREE.PlaneGeometry(2.2, 3), new THREE.MeshBasicMaterial({ color: '#f4dcb0', toneMapped: false }), 4.9, 1.5, .7, { r: [0, -Math.PI / 2, 0], sombra: false });   // a rua clara lá fora, pela porta
  poe3(frenteO, parede(8.4, 3.6, .4, [], .05), w, 0, 0, 3.5, { r: [0, Math.PI, 0] });
  for (let x = -3.6; x <= 3.7; x += .8) poe3(g, bloco(.18, .2, 7.4, .02), madE, x, 3.45, 0); poe3(g, bloco(8.4, .12, 7.4, .02), mat('madeira', '#5a3a22'), 0, 3.65, 0);
  // bancada
  poe3(g, bloco(2.6, .12, .8, .02), madM, -1.3, .8, -1.9); for (const sx of [-1.15, 1.15]) for (const sz of [-.3, .3]) poe3(g, bloco(.1, .8, .1, .015), madE, -1.3 + sx, 0, -1.9 + sz); poe3(g, bloco(2.3, .08, .06, .015), madE, -1.3, .25, -1.9);
  poe3(g, bloco(1.2, .06, .26, .015), madC, -1.0, .92, -1.85); poe3(g, bloco(.28, .09, .08, .015), madE, -.55, .98, -1.85); poe3(g, new THREE.CylinderGeometry(.03, .03, .14, 8), madC, -.55, 1.1, -1.85);
  poe3(g, new THREE.CylinderGeometry(.06, .06, .22, 12), madE, -2.15, .98, -1.75, { r: [0, 0, Math.PI / 2] }); poe3(g, new THREE.CylinderGeometry(.018, .018, .32, 8), madC, -1.9, .95, -1.75, { r: [0, 0, Math.PI / 2] });
  aparas(g, -1.1, -1.9, 22, .45, .92, .8); aparas(g, -1.2, -1.2, 70, 1.0);
  // painel de ferramentas na parede do fundo: serrote, esquadro, formões e martelo
  poe3(g, bloco(2.4, .9, .04, .01), mat('madeira', '#5e3e24'), -1.3, 1.3, -3.46); const ferro = mat('liso', '#b4b2aa', { metalness: .6, roughness: .45 });
  poe3(g, bloco(.72, .2, .012, .003), ferro, -2.0, 1.75, -3.41); poe3(g, bloco(.2, .16, .04, .01), madC, -1.58, 1.77, -3.41);
  poe3(g, bloco(.5, .05, .02, .005), madC, -1.0, 1.5, -3.41); poe3(g, bloco(.05, .5, .02, .005), madC, -1.23, 1.5, -3.41);
  for (let k = 0; k < 4; k++) poe3(g, new THREE.CylinderGeometry(.015, .015, .3, 8), ferro, -.6 + k * .1, 1.5, -3.41);
  // tábuas encostadas na parede da esquerda, cavalete, a cama pela metade, toras perto da câmera
  for (let i = 0; i < 6; i++) poe3(g, bloco(.05, 2.6 + rnd(i) * .4, .26, .015), mat('madeira', ['#a8784a', '#946638', '#b88a58'][i % 3]), -3.72, 0, -2.6 + i * .3, { r: [0, 0, -.17] });
  cavalete(g, 1.3, -.4, -.25);
  { const C = new THREE.Group(); C.position.set(2.3, 0, -2.25); g.add(C); for (const s of [-1, 1]) poe3(C, bloco(1.95, .12, .08, .02), madM, 0, .34, s * .5); for (const sx of [-1, 1]) for (const s of [-1, 1]) poe3(C, bloco(.1, sx < 0 ? .95 : .55, .1, .015), madE, sx * .95, 0, s * .5);
    poe3(C, bloco(.08, .1, 1.0, .015), madM, -.95, .82, 0); for (let k = 0; k < 4; k++) poe3(C, bloco(.12, .03, 1.0, .01), madC, -.6 + k * .32, .41, 0); }
  for (let k = 0; k < 3; k++) poe3(g, new THREE.CylinderGeometry(.16, .16, 1.2, 16), mat('madeira', '#6a4a30'), -3.0 + (k === 2 ? .16 : k * .32), .16 + (k === 2 ? .27 : 0), 2.4, { r: [Math.PI / 2, 0, 0] });
  M.vaso(g, 3.3, -3.0, .9, '#b8683c'); M.saco(g, 3.5, -2.3, .9);
  // a lamparina de barro na ponta da bancada (só à noite; lampO escala a chama)
  poe3(g, M.torno([[0, 0], [.07, .01], [.09, .04], [.06, .07], [0, .06]], 18), mat('estuque', '#a8603a', { metros: .5 }), -.1, .86, -1.75); lampO.position.set(0, .93, -1.75); M.chama(lampO, 0, 0, 0, .2);
  luzEm('oficina', 0, 1.0, -1.75, 'lamparina da bancada', () => lampO.visible && lampO.scale.x > .2); luzEm('oficina', 4.9, 1.5, .7, 'porta clara da rua', () => true);
  arestaEm('oficina', 4.0, -.1, 0, 2.5, .05, 'batente da porta'); arestaEm('oficina', 4.0, 1.5, 0, 2.5, .05, 'batente da porta'); }

// — QUARTO de José à noite: cama de madeira com colchão de palha e manta, janela pequena com folhas abertas, arca com a lamparina, jarros, manto no cabide, esteira —
const quarto = M.lugar('quarto'), frenteQ = new THREE.Group(), lampQ = new THREE.Group(); quarto.add(frenteQ, lampQ); S.resets.push(() => { frenteQ.visible = true; lampQ.visible = true; lampQ.scale.setScalar(1); });
const CAMA = { x: -1.85, z: -2.4, topo: .46 }, JQ = [-1.2, -1.78];   // a cama e o lugar onde José senta (na beira, de frente)
{ const g = quarto, w = mat('estuque', '#c09c72');
  poe3(g, bloco(6.6, .2, 6.6, .02), mat('lajes', '#9a7e60', { metros: 2 }), 0, -.2, 0); poe3(g, bloco(3.2, .015, 2.2, .005), mat('pano', '#b89a5e'), -.2, .0, -.2);
  poe3(g, parede(6.6, 3.2, .4, [{ x: 1.55, y: 1.3, w: .75, h: .9 }], .05), w, 0, 0, -3);
  poe3(g, parede(6.6, 3.2, .4, [], .05), w, -3, 0, 0, { r: [0, Math.PI / 2, 0] }); poe3(g, parede(6.6, 3.2, .4, [], .05), w, 3, 0, 0, { r: [0, -Math.PI / 2, 0] });
  for (const s of [-1, 1]) poe3(g, bloco(.38, .9, .04, .01), madM, 1.55 + s * .58, 1.3, -2.82, { r: [0, s * -.9, 0] });
  poe3(frenteQ, parede(6.6, 3.2, .4, [], .05), w, 0, 0, 3, { r: [0, Math.PI, 0] }); for (let x = -2.8; x <= 2.9; x += .7) poe3(frenteQ, bloco(.16, .18, 6.6, .02), madE, x, 3.05, 0); poe3(frenteQ, bloco(6.6, .1, 6.6, .02), mat('madeira', '#4e3420'), 0, 3.23, 0);
  // a cama
  poe3(g, bloco(2.1, .3, 1.0, .03), madM, CAMA.x, .06, CAMA.z); for (const sx of [-1, 1]) for (const sz of [-1, 1]) poe3(g, bloco(.1, .36, .1, .015), madE, CAMA.x + sx * 1.0, 0, CAMA.z + sz * .45);
  poe3(g, bloco(.1, .85, 1.0, .02), madE, CAMA.x - 1.05, 0, CAMA.z); poe3(g, bloco(2.0, .09, .92, .03), mat('pano', '#d8c49a'), CAMA.x, .37, CAMA.z);
  poe3(g, bloco(1.05, .05, .96, .02), mat('pano', '#8e3e2c'), CAMA.x - .45, .45, CAMA.z); poe3(g, bloco(.42, .12, .7, .05), mat('pano', '#ece2c8'), CAMA.x - .78, .47, CAMA.z);
  // arca com a lamparina (à direita), jarros, manto no cabide, banquinho
  poe3(g, bloco(.9, .52, .5, .03), madE, 1.9, 0, -2.6); poe3(g, bloco(.94, .06, .54, .02), madM, 1.9, .52, -2.6);
  poe3(g, M.torno([[0, 0], [.07, .01], [.09, .04], [.06, .07], [0, .06]], 18), mat('estuque', '#a8603a', { metros: .5 }), 1.75, .58, -2.55); lampQ.position.set(1.85, .65, -2.55); M.chama(lampQ, 0, 0, 0, .22);
  luzEm('quarto', 1.85, .72, -2.55, 'lamparina do quarto', () => lampQ.visible && lampQ.scale.x > .2); luzEm('quarto', 1.55, 1.75, -3.0, 'janela clara da madrugada', () => !lampQ.visible);
  for (const [x, z, s, c] of [[2.55, -1.6, .9, '#b8683c'], [2.6, -.9, .6, '#c88850']]) M.vaso(g, x, z, s, c);
  poe3(g, new THREE.CylinderGeometry(.03, .03, .25, 8), madE, -2.95, 1.9, -.6, { r: [0, 0, Math.PI / 2] }); poe3(g, bloco(.06, 1.1, .55, .02), mat('pano', '#5a6a3a'), -2.88, .9, -.6);
  poe3(g, bloco(.4, .42, .4, .03), madM, .9, 0, 1.6);
  arestaEm('quarto', CAMA.x - 1.05, CAMA.z, 0, .85, .05, 'cabeceira'); arestaEm('quarto', 1.17, -3, 1.3, 2.2, .04, 'batente da janela'); arestaEm('quarto', 1.93, -3, 1.3, 2.2, .04, 'batente da janela'); }

// — VISÃO: o prado dourado do sonho (colinas macias, oliveiras, flores, muro baixo de pedras, névoa rosada) —
const visao = M.lugar('visao');
const hV = (x, z) => (M.fbm(x * .045 + 7, z * .045 + 3, 3) - .45) * 5 * clamp((Math.hypot(x, z + 2) - 6) / 22) + (z < -30 ? (-z - 30) * .12 : 0);
{ const g = visao;
  M.terreno(170, 150, 85, 75, hV, mat('estuque', '#9cae6c', { metros: 3 }), g, 1);
  for (let k = 0; k < 16; k++) { const a = rnd(k * 5) * 6.28, r = 9 + rnd(k * 7) * 26, x = Math.cos(a) * r, z = -Math.abs(Math.sin(a)) * r - 3; M.oliveira3(g, x, z, .9 + rnd(k) * .6, hV(x, z) - .1, k + 11); }
  const flor = new THREE.SphereGeometry(1, 10, 8), cores = ['#fff8ec', '#ffe27a', '#f8b8c8', '#e8d0ff'].map(c => mat('liso', c, { roughness: .6 }));
  for (let k = 0; k < 260; k++) { const a = rnd(k * 3 + 1) * 6.28, r = 1.4 + Math.sqrt(rnd(k * 7 + 2)) * 10, x = Math.cos(a) * r, z = Math.sin(a) * r * .8 - 1; poe3(g, flor, cores[k % 4], x, hV(x, z) + .05, z, { s: .03 + rnd(k) * .025, sombra: false }); }
  for (let k = 0; k < 22; k++) { const x = -7 + k * .66, z = -4.6 + Math.sin(k * .5) * .4; if (Math.abs(x) < .9) continue; M.pedra3(g, x, z, .28 + rnd(k) * .12, hV(x, z), '#c8b4a0', k); }
  for (const [x, z, r, h, i] of [[-50, -80, 60, 20, 4], [48, -88, 70, 26, 5], [0, -120, 90, 30, 6]]) M.colina(g, x, z, r, h, '#b09aa4', i, 'estuque'); }

// — MORRO do profeta ao entardecer: encosta de pedra, rochas grandes, terebinto, altar de pedras empilhadas, a Jerusalém antiga lá longe no vale —
const morro = M.lugar('morro');
const hM = (x, z) => clamp((-x - 1) / 9) * 1.4 + Math.max(0, -z - 6) * .18 + (M.fbm(x * .25 + 3, z * .25 + 9, 3) - .45) * .5;
{ const g = morro;
  M.terreno(140, 120, 70, 60, hM, mat('estuque', '#c09c6c', { metros: 3 }), g, 1);
  for (let k = 0; k < 26; k++) { const x = (rnd(k * 3) - .5) * 30, z = -2 - rnd(k * 5) * 24; if (Math.abs(x) < 2.5 && z > -5) continue; M.pedra3(g, x, z, .5 + rnd(k * 7) * 2.2, hM(x, z) - .2, '#a88a66', k + 5); }
  for (const [x, z, s] of [[-2.6, 2.4, .7], [2.4, 2.8, .55], [-1.4, 3.4, .35]]) M.pedra3(g, x, z, s, hM(x, z) - .1, '#9c7e5c', x * 7);
  { const T = new THREE.Group(), y0 = hM(-3.4, -2.6); T.position.set(-3.4, y0, -2.6); g.add(T); const m = mat('madeira', '#6a5444', { metros: .5 });
    poe3(T, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0, 0, 0), V3(.15, 1.0, 0), V3(-.1, 2.0, .1), V3(.2, 2.9, 0)]), 16, .26, 10), m);
    for (let k = 0; k < 11; k++) { const geo = new THREE.IcosahedronGeometry(.8 + .3 * rnd(k), 3); poe3(T, geo, mat('liso', ['#5e7040', '#6e8048', '#4e6236'][k % 3], { flatShading: true }), Math.cos(k * 2.3) * (k ? 1.3 : 0), 3.1 + .6 * rnd(k * 3), Math.sin(k * 2.3) * (k ? .9 : 0), { s: [1.2, .7, 1.2] }); } }
  { const y0 = hM(2.4, -1.6); for (let k = 0; k < 4; k++) poe3(g, bloco(1.0 - k * .14, .28, .8 - k * .1, .05), mat('blocos', '#b49470', { metros: 1.4 }), 2.4, y0 + k * .28 - .05, -1.6); }
  const cs = ['#e8d0a8', '#dcc094', '#f0dcb8'];
  for (let k = 0; k < 16; k++) { const x = 18 + (k % 6) * 4.2 + (rnd(k) - .5) * 2, z = -70 - Math.floor(k / 6) * 5; M.casa3(g, x, z, 3.4, 2.6 + rnd(k * 3) * 2, 3.4, { y: 2 + Math.floor(k / 6) * 1.8, cor: cs[k % 3], i: k + 200, acesa: false, lados: false, cupula: k % 4 === 0 }); }
  for (const [x, z, r, h, i] of [[30, -74, 30, 4, 7], [-60, -90, 70, 26, 8], [70, -110, 80, 30, 9]]) M.colina(g, x, z, r, h, '#b8906a', i, 'estuque'); }

// ═════════ A LUZ QUE DESCE (Deus/Espírito só como luz: um facho que vem de cima, de FORA do quadro, até quem recebe, com a poça nos pés) ═════════
// o eixo fica ATRÁS de quem recebe, na linha da câmera: na tela a luz cai sobre a pessoa, mas a face do cilindro nunca pinta o cartão (regra 194)
const pocaTx = (() => { const c = canvas(256, 256), g = c.getContext('2d'), R2 = g.createRadialGradient(128, 128, 6, 128, 128, 128); R2.addColorStop(0, 'rgba(255,232,170,.95)'); R2.addColorStop(.5, 'rgba(255,214,130,.5)'); R2.addColorStop(1, 'rgba(255,200,110,0)'); g.fillStyle = R2; g.fillRect(0, 0, 256, 256); return tex(c); })();
const FACHOS = {};
for (const [nome, g] of [['quarto', quarto], ['visao', visao]]) { const f = M.facho(g, .5, .78, 12, '#ffe8b8', 0), geo = new THREE.PlaneGeometry(1, 1); geo.rotateX(-Math.PI / 2);
  const p = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: pocaTx, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); g.add(p); FACHOS[nome] = { f, p }; }
let LUZDE = [];
S.resets.push(() => { LUZDE = []; for (const k in FACHOS) { FACHOS[k].f.visible = false; FACHOS[k].p.visible = false; } });
function luzSobre(lg, quem, o) { if (o <= .01) return; const { f, p } = FACHOS[lg], c = cards[quem].m.position, dx = c.x - cam.position.x, dz = c.z - cam.position.z, Lh = Math.hypot(dx, dz) || 1, d = .9;
  f.visible = true; f.material.opacity = (lg === 'quarto' ? .13 : .22) * o; f.position.set(c.x + dx / Lh * d, c.y + 5, c.z + dz / Lh * d);
  p.visible = true; p.material.opacity = .75 * o; p.position.set(c.x, c.y + .03, c.z); p.scale.set(1.6, 1, 1.15); LUZDE.push({ quem, f, p, d }); }
// o brilho do anjo: baixo e largo, ATRÁS do cartão (nunca auréola: apaga antes do alto da cabeça)
function brilhoAnjo(o) { if (o <= .01) return; const s = cards.anjo.m.scale.x; for (const [v, w, h, op] of [[820, 2.0, 1.5, .5], [900, 2.8, 1.3, .3]]) { const Q = atras(poseCartao('anjo', 300, v), .35); glowT('q', Q.x, Q.y, Q.z, w * s, op * o, h * s); } }
// o anjo: surge por ESCALA dentro da luz (regra 14), o peito no meio do brilho; em ka = 1 os pés pousam no chão
function anjo(x, z, p, ka = 1) { S.esc.anjo = lerp(.12, 1, ka); const y = ka < 1 ? lerp(1.05, .72, ka) - S.esc.anjo * .72 : 0; brilhoAnjo(1); G('anjo', x, z, { semContato: ka < .98, ...p }, y); asas(S.t, .45); }
const joseCama = p => G('jose', JQ[0], JQ[1], { sentado: true, ...p });
const nod = (t, t0, d = .6) => t > t0 && t < t0 + d ? 24 * Math.sin(Math.PI * (t - t0) / d) : 0;   // aceno de cabeça (sim)
const nega = (t, a, b) => t > a && t < b ? 14 * Math.sin((t - a) * 11) * Math.sin(Math.PI * (t - a) / (b - a)) : 0;   // balança a cabeça (não)

// ═════════ PLANOS ═════════
const cm = camMove;
const desenha = TL.planos([
  // 01 · "a Maria tá prometida em casamento pro José": na rua, diante do muro da casa dela; ele estende a palma para ela, ela põe a mão no peito, os dois sorriem
  { ate: 'so', cena: '01 prometida', foco: ['jose', 'maria'], alt: .28, fn: (t, { a, b }) => { vai('ruela', MANHA, [5.6, 0, -1]);
    cm(t, a, b, [4.15, 1.55, 4.7], [4.5, 1.5, 4.15], [5.65, 1.05, -1.1], [5.65, 1.05, -1.1], 46);
    G('jose', 5.0, -.9, { e: 'alegre', look: .5, ...gesto(TU_DM, ease(t, P('prometida') - .1, P('prometida') + .4)) }); G('maria', 6.3, -1.25, { e: 'alegre', look: -.5, ...flexiona(SOLTO_O, PEITO_M, ease(t, P('casamento') - .2, P('casamento') + .3)) }); } },
  // 02 · "só que antes deles irem morar juntos": na oficina, José mostra a cama que está fazendo para a casa dos dois
  { ate: ['ela', 1], cena: '02 prepara a casa', foco: ['jose'], alt: .3, fn: (t, { a, b }) => { vai('oficina', OFIC_D, [0, 0, -1]); M.holofote([3.7, 2.4, .9], [.4, 0, -.5], '#ffe2b8', 60, .42, .6);
    cm(t, a, b, [-.9, 1.7, 2.6], [-.5, 1.65, 2.1], [1.4, 1.0, -1.9], [1.4, 1.0, -1.9], 48);
    G('jose', .75, -1.1, { e: 'alegre', look: .5, ...gesto(TU_DM, ease(t, P('morar') - .3, P('morar') + .2)) }); } },
  // 03 · "ela aparece grávida": no pátio, Maria com a barriga redonda, as mãos pousadas nela, olhando para baixo com ternura
  { ate: ['e', 1], cena: '03 gravida', foco: ['maria'], alt: .4, fn: (t, { a, b }) => { vai('ruela', MANHA, [6.4, 0, -7]);
    cm(t, a, b, [5.7, 1.5, -2.75], [5.85, 1.48, -3.05], [6.4, 1.0, -7.2], [6.4, 1.0, -7.2], 42);
    G('maria', 6.4, -7.2, { e: 'ternura', barriga: true, ...gesto(BARRIGA, 1) }); } },
  // 04 · "e o José fica sem chão": José no pátio, o choque; recua o corpo e leva a mão ao peito
  { ate: ['porque', 1], cena: '04 sem chao', foco: ['jose'], alt: .4, fn: (t, { a, b }) => { vai('ruela', MANHA, [4.3, 0, -4]);
    cm(t, a, b, [7.0, 1.55, -7.2], [6.8, 1.52, -6.95], [4.3, 1.12, -4.0], [4.3, 1.12, -4.0], 42); const k = ease(t, P('fica') - .15, P('fica') + .35);
    G('jose', 4.3, -4.0, { e: t < P('chao') - .05 ? 'choque' : 'angustia', look: .55, lean: -5 * k, ...flexiona(SOLTO_O, PEITO_M, k) }); } },
  // 05 · "porque ele sabe que o filho não é dele": na oficina, fim de tarde, cabeça baixa, a mão no peito
  { ate: ['ele', 2], cena: '05 sabe', foco: ['jose'], alt: .4, fn: (t, { a, b }) => { vai('oficina', OFIC_T, [0, 0, -1]); M.holofote([3.7, 2.3, .9], [-.9, 0, -.5], '#ffc890', 55, .42, .6);
    cm(t, a, b, [1.9, 1.6, 1.7], [1.6, 1.56, 1.3], [-1.0, 1.05, -1.2], [-1.0, 1.05, -1.2], 42);
    G('jose', -1.0, -1.15, { e: 'sad', look: .2, queixo: .5 * ease(t, a + .1, a + .6), ...PEITO_M }); } },
  // 06 · "ele é um homem justo e não quer": outro ângulo; ergue o rosto sereno e firme; no "não quer" balança a cabeça
  { ate: 'expor', cena: '06 homem justo', foco: ['jose'], alt: .4, fn: (t, { a, b }) => { vai('oficina', OFIC_T, [0, 0, -1]); M.holofote([3.7, 2.3, .9], [-.9, 0, -.5], '#ffc890', 55, .42, .6);
    cm(t, a, b, [-3.0, 1.7, 1.1], [-2.7, 1.66, .8], [-.7, 1.1, -1.3], [-.7, 1.1, -1.3], 44);
    G('jose', -.8, -1.15, { e: t < P('justo') - .4 ? 'sad' : 'serenoN', look: -.2, queixo: .5 * (1 - ease(t, a + .2, P('justo') - .2)), nega: nega(t, P('nao', 2), F('quer')), ...PEITO_M }); } },
  // 07 · "expor a Maria na frente de todo mundo": na rua, Maria grávida passa; duas vizinhas cochicham; José, na frente, faz o "não" com a palma
  { ate: 'entao', cena: '07 expor', foco: ['jose', 'maria'], alt: .27, fn: (t, { a, b }) => { vai('ruela', MANHA, [.4, 0, 0]);
    cm(t, a, b, [.4, 1.62, 6.9], [.4, 1.6, 6.55], [.4, 1.05, 0], [.4, 1.05, 0], 50); const k = ease(t, P('expor') + .2, P('expor') + .7);
    G('jose', -.3, 1.8, { e: 'firme', look: .55, nega: nega(t, P('na') - .1, F('mundo')), ...gesto(NAO_J, k) });
    G('maria', 1.15, .3, { e: 'sad', look: -.4, barriga: true, ...gesto(BARRIGA, 1) });
    G('p1', .2, -2.6, { e: 'confuso', look: .6 }); G('p2', .55, -2.75, { e: 'confuso', look: .3 }); } },
  // 08 · "então decide deixar ela em segredo, bem quietinho": à noite, na oficina; decide (acena com a mão no peito) e apaga a lamparina com um sopro
  { ate: 'ai', cena: '08 decide em segredo', foco: ['jose'], alt: .4, fn: (t, { a, b }) => { const apaga = ease(t, P('quietinho') + .15, P('quietinho') + 1.35); vai('oficina', { ...OFIC_N, hi: lerp(.62, .52, apaga) }, [0, 0, -1]);
    lampO.visible = true; lampO.scale.setScalar(lerp(1, .02, apaga)); M.acende(0, 0, 1.05, -1.75, '#ffa858', 9 * (1 - apaga) * M.treme(t), 7); M.holofote([0, 1.0, -1.75], [1.4, 0, -.6], '#ffb070', 30 * (1 - apaga), .9, .6); M.acende(1, 3.2, 2.2, 2.0, '#8090d0', 3, 9);
    cm(t, a, b, [.05, 1.6, 2.8], [.2, 1.57, 2.45], [.7, 1.05, -1.3], [.7, 1.05, -1.3], 42); const sop = ease(t, P('quietinho') - .15, P('quietinho') + .1) * (1 - ease(t, P('quietinho') + .9, P('quietinho') + 1.2));
    G('jose', .85, -1.15, { e: sop > .5 ? 'sopra' : t < P('decide') - .1 ? 'sad' : 'firme', look: -.5, aceno: nod(t, P('decide')), lean: -5 * sop, ...flexiona(SOLTO_O, PEITO_M, ease(t, P('decide') - .3, P('decide') + .2)) }); } },
  // 09 · "aí, numa noite": José do lado de fora da casa escura, sob as estrelas, olha para o céu, pensativo
  { ate: 'enquanto', cena: '09 numa noite', foco: ['jose'], alt: .35, fn: (t, { a, b }) => { vai('ruela', NOITE_R, [-6, 0, -1]); noiteR.visible = true;
    cm(t, a, b, [-5.2, .95, 3.6], [-5.4, 1.0, 3.2], [-6.0, 1.85, -1.0], [-6.0, 1.85, -1.0], 46);
    G('jose', -6.1, -1.0, { e: 'sad', look: .15, cima: .7 * ease(t, a + .2, a + .9), ...PEITO_M }); } },
  // 10 · "enquanto ele tá pensando nisso tudo, ele pega no sono": no quarto, sentado na beira da cama; boceja, os olhos fecham, a cabeça pende para a parede
  { ate: ['um', 2], cena: '10 pega no sono', foco: ['jose'], alt: .3, fn: (t, { a, b }) => { vai('quarto', QUARTO, [-1, 0, -1.5]); frenteQ.visible = false;
    M.acende(0, 1.85, .9, -2.4, '#ffa858', 6 * M.treme(t), 7); M.holofote([1.75, .95, -2.3], [-1.6, 0, -1.2], '#ffb070', 45, .8, .5);
    cm(t, a, b, [.5, 2.95, 1.3], [.3, 2.85, 1.0], [-1.2, .85, -1.9], [-1.2, .85, -1.85], 44); const dorme = ease(t, P('sono') - .1, P('sono') + .5);
    joseCama({ e: t < P('pega') - .1 ? 'sad' : t < P('sono') - .05 ? 'boceja' : 'sleep', look: .1, cabeca: -8 * dorme, lean: -4 * dorme, ...PEITO_M }); if (t > P('sono')) S.ora = true; S.aberto = true; } },
  // 11 · "e um anjo do Senhor aparece no sonho e fala": a luz cresce ao lado da cama, o anjo surge nela e, no "fala", estende a palma para José; a luz desce sobre José
  { ate: ['jose', 3], cena: '11 anjo aparece', foco: ['jose'], alt: .25, fn: (t, { a, b }) => { const ka = ease(t, P('anjo') - .1, F('aparece', 2) + .3), lz = ease(t, P('anjo') - .3, P('sonho'));
    vai('quarto', { ...QUARTO, hi: lerp(.7, .8, lz), exp: lerp(1.15, 1.1, lz) }, [-.5, 0, -1.5]); frenteQ.visible = false; S.aberto = true;
    M.acende(0, 1.85, .9, -2.4, '#ffa858', 6 * M.treme(t), 7); M.acende(1, .2, 1.0, -1.1, '#ffe2b0', 4 * lz, 5);
    cm(t, a, b, [1.7, 3.05, 2.3], [1.55, 3.0, 2.05], [-.5, .9, -1.6], [-.5, .9, -1.6], 46);
    M.holofote([1.0, 2.9, -.4], [-1.2, 0, -1.2], '#ffe0b0', 34 * lz, .4, .6); joseCama({ e: 'sleep', cabeca: -8, lean: -4, ...PEITO_M }); S.ora = true; luzSobre('quarto', 'jose', lz);
    anjo(.12, -1.35, { e: fala(t, P('fala'), b, 'falaCalmo', 'calmo'), look: -.5, ...gesto(TU_E, ease(t, P('fala') - .45, P('fala') + .45)) }, ka);
    if (t > F('aparece', 2) + .3) S.foco = ['jose', 'anjo']; } },
  // 12 · "José, filho de Davi": mais perto, o anjo fala para José, que dorme na luz
  { ate: ['nao', 3], cena: '12 jose filho de davi', foco: ['jose', 'anjo'], alt: .27, fn: (t, { a, b }) => { vai('quarto', { ...QUARTO, hi: .8, exp: 1.1 }, [-.5, 0, -1.5]); frenteQ.visible = false; S.aberto = true;
    M.acende(0, 1.85, .9, -2.4, '#ffa858', 6 * M.treme(t), 7); M.acende(1, .2, 1.0, -1.1, '#ffe2b0', 4, 5);
    cm(t, a, b, [-1.85, 2.78, 3.8], [-1.72, 2.73, 3.5], [-.62, 1.0, -1.55], [-.62, 1.0, -1.55], 44);
    M.holofote([1.0, 2.9, -.4], [-1.2, 0, -1.2], '#ffe0b0', 34, .4, .6); joseCama({ e: 'sleep', cabeca: -8, lean: -4, ...PEITO_M }); S.ora = true; luzSobre('quarto', 'jose', 1);
    anjo(-.1, -1.35, { e: fala(t, a, F('davi'), 'falaCalmo', 'calmo'), look: -.5, ...TU_E }); S.falam.push('anjo'); } },
  // 13 · "não tenha medo de receber a Maria como tua esposa": no sonho (o prado dourado), o anjo mostra Maria com a palma aberta
  { ate: ['porque', 2], cena: '13 receber maria', foco: ['anjo', 'maria'], alt: .3, fn: (t, { a, b }) => { vai('visao', { ...VISAO13, exp: lerp(.82, .9, ease(t, a, a + 1)) }, [0, 0, 0]);
    cm(t, a, b, [.2, 1.6, 6.2], [.05, 1.56, 5.8], [.05, 1.0, 0], [.05, 1.0, 0], 44);
    anjo(-.68, .15, { e: fala(t, a, F('esposa', 1), 'falaCalmo', 'calmo'), look: .5, ...gesto(TU_DM, ease(t, P('receber') - .3, P('receber') + .2)) }); S.falam.push('anjo');
    G('maria', .8, -.2, { e: 'alegre', look: -.4, barriga: true, ...gesto(BARRIGA, 1) }, hV(.8, -.2)); } },
  // 14 · "porque o que foi gerado nela vem do Espírito Santo": a luz desce de cima, de fora do quadro, sobre Maria; ela olha a barriga com ternura
  { ate: ['ela', 3], cena: '14 espirito santo', foco: ['maria'], alt: .4, fn: (t, { a, b }) => { vai('visao', VISAO, [0, 0, 0]); const lz = ease(t, P('gerado') - .3, P('espirito'));
    cm(t, a, b, [1.7, 1.5, 3.7], [1.4, 1.46, 3.1], [.3, 1.0, -.4], [.3, 1.0, -.4], 42);
    G('maria', .3, -.4, { e: 'ternura', barriga: true, cabeca: 4 * lz, ...gesto(BARRIGA, 1) }, hV(.3, -.4)); luzSobre('visao', 'maria', lz); } },
  // 15 · "ela vai ter um filho, e você vai dar a ele o nome de Jesus": Maria com o bebê no colo; José, ao lado, estende a palma para o menino e diz o nome
  { ate: ['porque', 3], cena: '15 nome jesus', foco: ['maria', 'jose'], alt: .3, fn: (t, { a, b }) => { vai('visao', VISAO, [0, 0, 0]);
    cm(t, a, b, [-.2, 1.55, 5.6], [-.1, 1.52, 5.2], [-.05, 1.0, -.2], [-.05, 1.0, -.2], 44);
    G('maria', .45, -.3, { e: 'ternura', cabeca: -5, ...BEBE }, hV(.45, -.3)); G('jose', -.6, -.1, { e: fala(t, P('nome') - .1, F('jesus'), 'falaAlegre', 'alegre'), look: .5, ...gesto(TU_DM, ease(t, P('dar') - .3, P('dar') + .2)) }, hV(-.6, -.1)); S.falam.push('jose'); } },
  // 16 · "porque ele vai salvar o povo dos seus pecados": o povo de cabeça baixa; a luz sobre o menino se espalha e, um a um, eles erguem o rosto, alegres
  { ate: ['e', 8], cena: '16 salvar o povo', foco: ['maria', 'p1', 'p2', 'p3', 'p4'], alt: .25, fn: (t, { a, b }) => { vai('visao', VISAO, [0, 0, -.5]);
    cm(t, a, b, [0, 3.6, 5.7], [0, 3.55, 5.45], [0, .9, -.4], [0, .9, -.4], 50); G('maria', 0, -.3, { e: 'ternura', cabeca: -5, ...BEBE }, hV(0, -.3)); luzSobre('visao', 'maria', 1);
    [['p1', -1.0, -.35], ['p2', -.55, .7], ['p4', .55, .7], ['p3', 1.0, -.35]].forEach(([k, x, z], i) => { const tk = P('salvar') + .15 + i * .35, al = ease(t, tk, tk + .4);
      const Q = atras(V3(x, hV(x, z) + .5, z), .4); glowT('q', Q.x, Q.y, Q.z, 1.6, .38 * al, 1.1);   // o brilho fica no corpo, abaixo do rosto (o rosto manda)
      G(k, x, z, { e: al > .5 ? 'alegre' : 'sad', look: -x * .3, queixo: .45 * (1 - al), cima: .4 * al }, hV(x, z)); }); } },
  // 17 · "e tudo isso acontece pra cumprir o que o profeta tinha dito lá atrás": o profeta Isaías no morro, ao entardecer, com o rolo aberto, proclama
  { ate: ['a', 5], cena: '17 profeta', foco: ['profeta'], alt: .4, fn: (t, { a, b }) => { const y = hM(0, .6); vai('morro', ANTIGO, [0, y, 0]);
    cm(t, a, b, [1.5, y + 1.5, 4.3], [1.1, y + 1.45, 3.7], [0, y + 1.1, .6], [0, y + 1.1, .6], 42);
    G('profeta', 0, .6, { e: t < P('profeta') ? 'serenoN' : fala(t, P('dito'), F('atras'), 'falaCalmo', 'calmo'), cima: .4 * ease(t, P('profeta') - .2, P('profeta') + .4), carta: true, ...gesto({ ...PALMAS_C, concha: false }, 1) }, y); S.falam.push('profeta'); } },
  // 18 · "a virgem vai ficar grávida": Maria no pátio, grávida, as mãos na barriga
  { ate: ['e', 9], cena: '18 virgem gravida', foco: ['maria'], alt: .4, fn: (t, { a, b }) => { vai('ruela', MANHA, [8, 0, -7.6]);
    cm(t, a, b, [6.3, 1.55, -4.1], [6.45, 1.52, -4.35], [8.0, 1.0, -7.6], [8.0, 1.0, -7.6], 42);
    G('maria', 8.0, -7.6, { e: 'ternura', barriga: true, ...gesto(BARRIGA, 1) }); } },
  // 19 · "e vai ter um filho": no prado do sonho, Maria com o menino no colo
  { ate: ['e', 10], cena: '19 ter um filho', foco: ['maria'], alt: .4, fn: (t, { a, b }) => { vai('visao', VISAO, [0, 0, 0]);
    cm(t, a, b, [.7, 1.45, 3.9], [.6, 1.43, 3.6], [.2, 1.05, -.3], [.2, 1.05, -.3], 42);
    G('maria', .2, -.3, { e: 'ternura', cabeca: -5, ...BEBE }, hV(.2, -.3)); } },
  // 20 · "e vão chamar ele de Emanuel": o povo chega e, alegre, chama o menino pelo nome, com as palmas abertas para ele
  { ate: ['que', 5], cena: '20 emanuel', foco: ['p1', 'p2', 'maria', 'jose'], alt: .25, fn: (t, { a, b }) => { vai('visao', VISAO, [0, 0, 0]);
    cm(t, a, b, [0, 3.5, 5.25], [0, 3.45, 5.0], [0, .9, -.5], [0, .9, -.5], 48);
    G('maria', .3, -.95, { e: 'alegre', cabeca: -5, ...BEBE }, hV(.3, -.95)); G('jose', -.45, -1.1, { e: 'alegre', look: .5 }, hV(-.45, -1.1));
    G('p1', -.62, .45, { e: fala(t, P('vao'), F('emanuel'), 'falaAlegre', 'alegre'), look: .6, ...gesto(TU_DM, ease(t, P('vao') - .5, P('vao') + .3)) }, hV(-.62, .45));
    G('p2', .62, .45, { e: fala(t, P('chamar'), F('emanuel'), 'falaAlegre', 'alegre'), look: -.6, ...gesto(TU_E, ease(t, P('chamar') - .5, P('chamar') + .3)) }, hV(.62, .45)); S.falam.push('p1', 'p2'); } },
  // 21 · "que quer dizer Deus com a gente": Maria e José com o menino; a luz desce de cima sobre eles
  { ate: ['o', 8], cena: '21 deus com a gente', foco: ['maria', 'jose'], alt: .4, fn: (t, { a, b }) => { vai('visao', { ...VISAO, exp: lerp(.9, .72, ease(t, b - 1.2, b)) }, [0, 0, 0]); const lz = ease(t, P('deus') - .4, P('deus') + .3);
    cm(t, a, b, [.1, 1.5, 4.5], [.12, 1.47, 4.15], [-.05, 1.05, -.3], [-.05, 1.05, -.3], 44);
    G('maria', .3, -.3, { e: 'ternura', cabeca: -5, ...BEBE }, hV(.3, -.3)); G('jose', -.45, -.45, { e: 'alegre', look: .5, cabeca: 4 }, hV(-.45, -.45)); luzSobre('visao', 'maria', lz); } },
  // 22 · "o José acorda": madrugada no quarto; os olhos abrem e a cabeça se endireita
  { ate: ['e', 11], cena: '22 acorda', foco: ['jose'], alt: .3, fn: (t, { a, b }) => { vai('quarto', { ...ALVOR, exp: 1.22 }, [-1, 0, -1.5]); frenteQ.visible = false; lampQ.visible = false; S.aberto = true;
    M.holofote([1.45, 1.95, -2.75], [-1.3, 0, -1.4], '#ffc8b0', 40, .75, .5); M.acende(1, 1.6, 1.8, -2.4, '#ffd8c0', 4, 6);
    cm(t, a, b, [1.0, 2.8, .7], [.9, 2.76, .55], [-1.2, .85, -1.85], [-1.2, .85, -1.85], 40); const ac = ease(t, P('acorda') + .05, P('acorda') + .5);
    joseCama({ e: t < P('acorda') ? 'sleep' : 'maravilha', cabeca: -8 * (1 - ac), lean: -4 * (1 - ac), ...PEITO_M }); if (t < P('acorda')) S.ora = true; } },
  // 23 · "e não fica discutindo nem pedindo prova nenhuma": sereno, mão no peito, acena que sim
  { ate: ['ele', 8], cena: '23 nao discute', foco: ['jose'], alt: .4, fn: (t, { a, b }) => { vai('quarto', { ...ALVOR, exp: 1.22 }, [-1, 0, -1.5]); frenteQ.visible = false; lampQ.visible = false; S.aberto = true;
    M.holofote([1.45, 1.95, -2.75], [-1.3, 0, -1.4], '#ffc8b0', 40, .75, .5); M.acende(1, 1.6, 1.8, -2.4, '#ffd8c0', 4, 6);
    cm(t, a, b, [1.5, 2.3, -.75], [1.4, 2.28, -.9], [-1.2, 1.0, -1.8], [-1.2, 1.0, -1.8], 40);
    joseCama({ e: 'serenoN', look: .1, aceno: nod(t, P('prova') - .1, .7), ...PEITO_M }); } },
  // 24 · "ele simplesmente levanta": câmera parada; José se levanta da cama
  { ate: 'faz', cena: '24 levanta', foco: ['jose'], alt: .4, fn: (t, { a, b }) => { vai('quarto', { ...ALVOR, hi: lerp(.95, 1.25, ease(t, a, b)), exp: lerp(1.22, 1.6, ease(t, a, b)) }, [-1, 0, -1.5]); frenteQ.visible = false; lampQ.visible = false; S.aberto = true;
    M.holofote([1.45, 1.95, -2.75], [-1.3, 0, -1.4], '#ffd0b4', lerp(40, 55, ease(t, a, b)), .75, .5); M.acende(1, 1.6, 1.8, -2.4, '#ffd8c0', 4, 6);
    camAt([.02, 2.45, .4], [-1.2, 1.1, -1.78], 40); let k = ease(t, P('levanta') - .05, P('levanta') + .5);
    if (S.teste === 'levanta') k *= levKmax();
    G('jose', JQ[0], JQ[1], { e: 'serenoN', look: .1, sentado: 1 - k, sentadoDesce: 170, ...flexiona(SOLTO_O, PEITO_M, 1 - ease(t, P('levanta') + .2, P('levanta') + .7)) }); LEV.k = k; } },
  // 25 · "faz exatamente o que o anjo mandou": de manhã, José sai de casa e vai pela rua (câmera parada; da esquerda para a direita)
  { ate: ['e', 12], cena: '25 faz o que mandou', foco: ['jose'], alt: .3, fn: (t, { a, b }) => { vai('ruela', MANHA, [-4.6, 0, 1]);
    camAt([-4.6, 1.5, 6.4], [-4.6, 1.05, 1.0], 44); const x = lerp(-5.25, -3.95, clamp((t - a) / (b - a)));
    G('jose', x, 1.0, { e: 'serenoN', look: .4, ...passo(t, 7) }); S.partida = { jose: proj(x, 1, 1.0)[0] }; S.dirKey = 'segue'; S.dir.segue = 1; } },
  // 26 · "e recebe a Maria como esposa": no pátio dela; José estende a palma, Maria põe a mão na dele; os dois sorriem
  { ate: ['e', 13], cena: '26 recebe maria', foco: ['jose', 'maria'], alt: .3, fn: (t, { a, b }) => { vai('ruela', MANHA, [6.4, 0, -8]);
    cm(t, a, b, [6.4, 1.55, -2.75], [6.4, 1.52, -3.1], [6.4, 1.0, -8.0], [6.4, 1.0, -8.0], 48); const k = ease(t, P('recebe') - .55, P('recebe') + .3), km = ease(t, P('recebe') + (-.1), P('recebe') + (.65));
    const Pm = V3(6.4, .98, -7.78); G('jose', 5.85, -8.0, { e: 'alegre', look: .5, ...gesto({ ...SOLTO_O, ...maoNoAqui('jose', 1, 5.85, -8.0, Pm) }, k), concha: 'd' });
    G('maria', 6.95, -7.86, { e: 'alegre', look: -.5, barriga: S.teste !== 'barriga', ...gesto({ ...SOLTO_O, ...maoNoAqui('maria', -1, 6.95, -7.86, Pm) }, km) });
    if (k > .9) S.toques = [['maria', 'jose']]; } },
  // 27 · "e é nesse silêncio dele, de obedecer sem fazer barulho": na oficina, de dia, José trabalha quieto na bancada; Maria, grávida, perto da porta, sorri
  { ate: ['que', 7], cena: '27 silencio', foco: ['jose', 'maria'], alt: .3, fn: (t, { a, b }) => { vai('oficina', OFIC_D, [0, 0, -1]); M.holofote([3.7, 2.4, .9], [-.4, 0, -.5], '#ffe2b8', 60, .45, .6); frenteO.visible = false;
    cm(t, a, b, [-3.6, 1.75, 4.0], [-3.4, 1.72, 3.7], [.1, 1.05, -.9], [.1, 1.05, -.9], 46); const s = Math.sin((t - a) * 2.2) * 14;
    G('jose', -.6, -1.15, { e: 'serenoN', look: .2, queixo: .25, ...ikG(-1, 236 + s, 548), ...ikG(1, 364 + s, 548) }); G('maria', 1.0, -.6, { e: 'alegre', look: -.5, barriga: true, ...gesto(BARRIGA, 1) }); } },
  // 28 · "que a história da salvação continua andando": José e Maria vão juntos pela rua, da esquerda para a direita (câmera parada)
  { cena: '28 continua andando', foco: ['jose', 'maria'], alt: .25, fn: (t, { a, b }) => { vai('ruela', MANHA, [1.6, 0, .8]);
    camAt([1.6, 1.55, 7.6], [1.6, 1.05, .8], 48); const k = clamp((t - a) / (b - a)), xj = lerp(.4, 2.2, k), xm = xj + .4;
    G('jose', xj, .55, { e: 'alegre', look: .4, ...passo(t, 6.6) }); G('maria', xm, 1.1, { e: 'alegre', look: -.3, barriga: true, ...passo(t, 6.6, 1.3) });
    S.partida = { jose: proj(xj, 1, .55)[0], maria: proj(xm, 1, 1.1)[0] }; S.dirKey = 'segue'; S.dir.segue = 1; } },
]);

// a mão de k (lado sd) num ponto do mundo, com o cartão JÁ no lugar (x, z) deste quadro
function maoNoAqui(k, sd, x, z, Wp) { cards[k].m.position.set(x, 0, z); return maoNo(k, sd, Wp); }
// [24] quanto da subida (k) dá EXATAMENTE 14,9% da altura da tela no topo da cabeça (o caso que precisa falhar da LEVANTA)
const LEV = { k: 0 };
function levKmax() { const yAt = sd => proj(JQ[0], (850 - 170 * sd) * .002, JQ[1])[1], yA = yAt(1); let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if ((yAt(1 - m) - yA) / 2 < .149) lo = m; else hi = m; } return lo; }

// ═════════ REGRAS PRÓPRIAS DA HISTÓRIA (cada uma com um caso em teste() que PRECISA falhar, no limite) ═════════
//  LUZ      (regra 4 do guia, "o rosto manda"): chama, porta ou janela acesa a menos de 2,2 raios de cabeça do rosto de QUALQUER cartão, na tela = ERRO
//  ARESTA   (regra 109): batente, poste ou cabeceira atrás de uma cabeça a menos de 2% da largura do contorno dela = ERRO
//  FACHO    (regras 11/28/61/103): a luz que desce cai SOBRE quem recebe (eixo dentro da meia-largura dele na tela), a ponta de cima fica FORA do quadro e a poça está nos pés
//  PULO     (regras 2/81 e aviso de 21/12): entre dois quadros seguidos do mesmo plano, mão que salta > 60 px no cartão, cabeça/lean que giram > 3°, sentar/queixo que saltam = ERRO
//  CORTE    (regras 78/88/192): corte no MESMO lugar com a câmera a < 0,5 m e < 10° da anterior = ERRO; e, com câmera parecida (< 1 m e < 20°), a mesma pessoa com < 15% de diferença de tamanho e < 10% de deslocamento = JUMP CUT
//  LEVANTA  (regra 63): no plano "24 levanta", o topo da cabeça de José sobe ≥ 15% da altura da tela (câmera parada)
//  SONO     ("pega no sono" / "acorda"): S.ora (olhos fechados permitidos) só no quarto com José dormindo ('sleep'); no quarto, entre o sono e o acordar, José só dorme; fora disso nunca 'sleep'
//  BARRIGA  (continuidade de "ela aparece grávida"): Maria antes da frase sem barriga; depois, sempre com a barriga ou com o bebê no colo
//  ABERTO   (o S.aberto da lib desliga "cabeça abaixo de 60%" e a MESA nos planos do alto): só com a câmera ≥ 1,2 m acima do alvo e as cabeças do foco acima de 60% da altura
const PX = q => [q[0] * W / 2, q[1] * H / 2];
function cabeca(k) { const T = topoCartao(k), C = rostoCartao(k), t2 = proj(T.x, T.y, T.z), c2 = proj(C.x, C.y, C.z), a = PX(t2), c = PX(c2); return { T, C, t2, c2, a, c, rH: Math.hypot(a[0] - c[0], a[1] - c[1]) }; }
const fw = () => cam.getWorldDirection(new THREE.Vector3()), prof = Q => Q.clone().sub(cam.position).dot(fw());
const TESTE_LUZ = [], TESTE_AR = [], RAIO = new THREE.Raycaster();
function escondido(Q) { const L0 = M.LUGARES[LUGAR]; if (!L0) return false; const d = Q.distanceTo(cam.position); RAIO.set(cam.position, Q.clone().sub(cam.position).normalize()); RAIO.far = d - .15; RAIO.camera = cam;
  const hs = RAIO.intersectObject(L0, true).filter(h => h.object.isMesh && !(h.object.material && (h.object.material.transparent || h.object.material.blending === THREE.AdditiveBlending))); return hs.length > 0; }
// OCLU (regras 74/189): nenhuma peça opaca do lugar (poste, poço, parede, jarro) entre a câmera e o rosto de QUALQUER cartão visível: 9 pontos do rosto (centro, ±0,6 e ±0,5 do raio da cabeça, 4 diagonais); 1 ponto coberto = ERRO
const OCLU_PT = [[0, 0], [-.6, 0], [.6, 0], [0, .5], [0, -.5], [-.3, .2], [.3, .2], [-.3, -.2], [.3, -.2]];
const POSTE_T = new THREE.Mesh(new THREE.BoxGeometry(.1, 4, .1), new THREE.MeshBasicMaterial({ color: '#6e4a2c' })); POSTE_T.visible = false; S.resets.push(() => { POSTE_T.visible = false; });
const visivelAteARaiz = o => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
function ocluDe(k) { const L0 = M.LUGARES[LUGAR]; if (!L0) return { n: 0, nome: '' }; const C = rostoCartao(k), T = topoCartao(k), rw = Math.max(.08, T.distanceTo(C) * .8), Rr = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(); let n = 0, nome = '';
  for (const [dx, dy] of OCLU_PT) { const Q = C.clone().addScaledVector(Rr, dx * rw).add(V3(0, dy * rw, 0)), d = Q.distanceTo(cam.position); RAIO.set(cam.position, Q.clone().sub(cam.position).normalize()); RAIO.far = d - .05; RAIO.camera = cam;
    const hs = RAIO.intersectObject(L0, true).filter(h => h.object.isMesh && visivelAteARaiz(h.object) && !(h.object.material && (h.object.material.transparent || h.object.material.blending === THREE.AdditiveBlending))); if (hs.length) { n++; nome ||= `${hs[0].object.geometry.type} em (${hs[0].point.x.toFixed(1)}; ${hs[0].point.y.toFixed(1)}; ${hs[0].point.z.toFixed(1)})`; } }
  return { n, nome }; }
let ANT = null, PULO_ANT = null, OCLU_ANT = null;
function extras(res) {
  const vis = Object.keys(cards).filter(k => cards[k].m.visible);
  // LUZ e ARESTA (todo cartão visível)
  for (const k of vis) { const h = cabeca(k); if (h.c2[2] >= 1) continue;
    for (const Lz of [...(LUZES[LUGAR] || []), ...TESTE_LUZ]) { if (!Lz.quando() || (!Lz.teste && escondido(Lz.P))) continue; const q = proj(Lz.P.x, Lz.P.y, Lz.P.z); if (q[2] >= 1 || Math.abs(q[0]) > 1.05 || Math.abs(q[1]) > 1.05) continue;
      const d = Math.hypot(...[0, 1].map(i => PX(q)[i] - h.c[i])); if (d < 2.2 * h.rH) res.caixas.push(`LUZ (${Lz.nome}) a ${(d / h.rH).toFixed(2)} raios do rosto de ${k} (< 2,2)`); }
    for (const A of [...(ARESTAS[LUGAR] || []), ...TESTE_AR]) { if (A.y1 < h.C.y - .15 || A.y0 > h.T.y + .4) continue; const E = V3(A.x, Math.min(h.T.y, A.y1 - .02), A.z); if (prof(E) < prof(h.T) || (!A.teste && escondido(E))) continue;
      const e = PX(proj(E.x, E.y, E.z)), e1 = PX(proj(E.x + .5, E.y, E.z)), rpx = A.r * Math.abs(e1[0] - e[0]) / .5, gap = Math.abs(e[0] - h.c[0]) - rpx - .95 * h.rH;
      if (gap < .02 * W) res.caixas.push(`ARESTA (${A.nome}) a ${(gap / W * 100).toFixed(1)}% da largura da cabeça de ${k} (< 2%)`); } }
  // OCLU (replay no mesmo t: o AUDIT chama duas vezes)
  if (OCLU_ANT && Math.abs(S.t - OCLU_ANT.t) < 1e-6) res.caixas.push(...OCLU_ANT.err);
  else { const err = []; for (const k of vis) { const h = cabeca(k); if (h.c2[2] >= 1 || Math.abs(h.c2[0]) > 1.1 || Math.abs(h.c2[1]) > 1.1) continue; const o = ocluDe(k); if (o.n) err.push(`OCLU: ${o.n} de 9 pontos do rosto de ${k} cobertos por ${o.nome}`); } res.caixas.push(...err); OCLU_ANT = { t: S.t, err }; }
  // FACHO
  for (const { quem, f, p } of LUZDE) { const m = cards[quem].m; if (!m.visible) { res.caixas.push(`FACHO sobre ${quem}, que não está no quadro`); continue; }
    const y = m.position.y + 1.0, c = proj(m.position.x, y, m.position.z)[0], R = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), hw = Math.abs(proj(m.position.x + R.x * .45 * m.scale.x, y, m.position.z + R.z * .45 * m.scale.x)[0] - c), ax = proj(f.position.x, y, f.position.z)[0];
    if (Math.abs(ax - c) > hw) res.caixas.push(`FACHO fora de ${quem} (eixo a ${(Math.abs(ax - c) / hw).toFixed(2)} meias-larguras)`);
    const tp = proj(f.position.x, f.position.y + 6, f.position.z); if (tp[2] < 1 && Math.abs(tp[0]) < 1 && Math.abs(tp[1]) < 1) res.caixas.push('FACHO com a ponta de cima DENTRO do quadro');
    if (!p.visible || Math.hypot(p.position.x - m.position.x, p.position.z - m.position.z) > .3) res.caixas.push(`FACHO sem a poça nos pés de ${quem}`); }
  // PULO (entre quadros seguidos do mesmo plano; o AUDIT chama duas vezes no mesmo t: repete o resultado)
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
  // CORTE / JUMP CUT (no corte entre dois planos do mesmo lugar). O AUDIT chama o render e a auditoria duas vezes no mesmo t: o erro é guardado em ANT.err e repetido (como no PULO)
  { if (ANT && Math.abs(S.t - ANT.t) < 1e-6) res.caixas.push(...ANT.err);
    else { const agora = { t: S.t, cena: S.cena, lugar: LUGAR, pos: cam.position.clone(), dir: fw(), foco: {}, err: [] }, err = agora.err;
      for (const k of S.foco) if (cards[k].m.visible) { const h = cabeca(k), pe = proj(cards[k].m.position.x, cards[k].m.position.y, cards[k].m.position.z); agora.foco[k] = { alt: (h.t2[1] - pe[1]) / 2, x: h.c2[0] / 2 }; }
      if (ANT && S.t - ANT.t < .05 && ANT.cena !== S.cena && ANT.lugar === LUGAR) { const dp = ANT.pos.distanceTo(agora.pos), ang = Math.acos(clamp(ANT.dir.dot(agora.dir), -1, 1)) * 180 / Math.PI;
        if (dp < .5 && ang < 10) err.push(`CORTE sem mudar a câmera (${ANT.cena} → ${S.cena}: ${dp.toFixed(2)} m, ${ang.toFixed(1)}°)`);
        if (dp < 1 && ang < 20) for (const [k, q] of Object.entries(agora.foco)) { const o = ANT.foco[k]; if (o && Math.abs(q.alt / o.alt - 1) < .15 && Math.abs(q.x - o.x) < .10) err.push(`JUMP CUT de ${k} (${ANT.cena} → ${S.cena})`); } }
      res.caixas.push(...err); ANT = agora; } }
  // LEVANTA
  if (S.cena.startsWith('24') && cards.jose.m.visible) { const y = cabeca('jose').t2[1]; if (S.t - S.plano.a < .04 || !LEV.y0 || LEV.cena !== S.cena) Object.assign(LEV, { y0: y, cena: S.cena });
    if (S.t > P('levanta') + .7 && (y - LEV.y0) / 2 < .15) res.caixas.push(`LEVANTA: o topo da cabeça subiu ${((y - LEV.y0) / 2 * 100).toFixed(1)}% da altura (< 15%)`); }
  // SONO
  { const pj = POSE_X.jose, dorme = cards.jose.m.visible && pj && pj.e === 'sleep';
    if (S.ora && !(LUGAR === 'quarto' && dorme)) res.caixas.push('SONO: olhos fechados liberados (S.ora) sem José dormindo no quarto');
    if (LUGAR === 'quarto' && cards.jose.m.visible && S.t > F('sono') && S.t < P('acorda') && !dorme) res.caixas.push('SONO: José acordado no meio do sonho');
    if (dorme && (S.t < P('pega') || S.t > F('acorda'))) res.caixas.push('SONO: José dormindo fora do "pega no sono … acorda"'); }
  // ABERTO
  if (S.aberto) { const dy = cam.position.y - S.alvo.y; if (dy < 1.2) res.caixas.push(`ABERTO com a câmera só ${dy.toFixed(2)} m acima do alvo (< 1,2)`);
    for (const q of res.foco) if (!q.invisivel && q.yTopo < -0.2) res.caixas.push(`ABERTO: ${q.k} com a cabeça abaixo de 60% da altura`); }
  // BARRIGA
  if (cards.maria.m.visible && POSE_X.maria) { const pm = POSE_X.maria;
    if (S.t < P('ela', 1) && pm.barriga) res.caixas.push('BARRIGA: Maria grávida antes de "grávida"');
    if (S.t >= P('ela', 1) && !pm.barriga && !pm.obede) res.caixas.push('BARRIGA: Maria sem a barriga depois de "grávida"'); }
}
function teste(T, t) {
  TESTE_LUZ.length = 0; TESTE_AR.length = 0;
  const em = (a, b) => t >= a && t < b;
  if (T === 'luz' && S.cena.startsWith('10') && cards.jose.m.visible) { const h = cabeca('jose'), R = V3(1, 0, 0).applyQuaternion(cam.quaternion), q1 = PX(proj(h.C.x + R.x, h.C.y + R.y, h.C.z + R.z)), d1 = Math.hypot(q1[0] - h.c[0], q1[1] - h.c[1]), dm = 2.18 * h.rH / d1;
    TESTE_LUZ.push({ P: V3(h.C.x + R.x * dm, h.C.y + R.y * dm, h.C.z + R.z * dm), nome: 'chama de teste a 2,18 raios', quando: () => true, teste: true }); }
  if (T === 'aresta' && S.cena.startsWith('05') && cards.jose.m.visible) { const h = cabeca('jose'), Rr = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), back = fw().setY(0).normalize(), B0 = h.T.clone().addScaledVector(back, 1.2);
    const r = .05, at = s => { const Q = B0.clone().addScaledVector(Rr, s), e = PX(proj(Q.x, h.T.y, Q.z)), e1 = PX(proj(Q.x + .5, h.T.y, Q.z)); return Math.abs(e[0] - h.c[0]) - r * Math.abs(e1[0] - e[0]) / .5 - .95 * h.rH; };
    let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (at(m) < .019 * W) lo = m; else hi = m; } const Q = B0.clone().addScaledVector(Rr, lo); TESTE_AR.push({ x: Q.x, z: Q.z, y0: 0, y1: 3, r, nome: 'poste de teste a 1,9%', teste: true }); }
  if (T === 'facho' && LUZDE.length) { const { quem, f } = LUZDE[0], m = cards[quem].m, Rr = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), y = m.position.y + 1.0, c = proj(m.position.x, y, m.position.z)[0],
      hw = Math.abs(proj(m.position.x + Rr.x * .45 * m.scale.x, y, m.position.z + Rr.z * .45 * m.scale.x)[0] - c), x0 = f.position.x, z0 = f.position.z;
    const off = s => Math.abs(proj(x0 + Rr.x * s, y, z0 + Rr.z * s)[0] - c) / hw; let lo = 0, hi = 4; for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (off(mid) < 1.01) lo = mid; else hi = mid; }
    f.position.x = x0 + Rr.x * lo; f.position.z = z0 + Rr.z * lo; }   // o eixo a 1,01 meias-larguras (o limite é 1,00)
  if (T === 'pulo' && em(P('pensando'), P('pensando') + .1) && S.pose.jose) { const [u, v] = bracoPos(S.pose.jose.arms, -1).mao; Object.assign(S.pose.jose.arms, ikG(-1, u + 61, v)); }
  if (T === 'oclu' && S.cena.startsWith('10') && cards.jose.m.visible) { const L0 = M.LUGARES[LUGAR], h = cabeca('jose'), Rr = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), B0 = cam.position.clone().lerp(h.C, .5); L0.add(POSTE_T); POSTE_T.visible = true;
    const poe = s => { POSTE_T.position.copy(B0).addScaledVector(Rr, s); POSTE_T.position.y = h.C.y; POSTE_T.updateMatrixWorld(true); return ocluDe('jose').n; };
    let lo = 0, hi = 1.5; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (poe(m) > 0) lo = m; else hi = m; } poe(lo); }   // o poste a meia distância, no ponto em que cobre 1 (e só 1) dos 9 pontos do rosto
  if (T === 'corte' && S.cena.startsWith('23') && t - S.plano.a < .05 && ANT && ANT.cena !== S.cena) { cam.position.copy(ANT.pos).addScaledVector(ANT.dir, .499); cam.lookAt(cam.position.clone().add(ANT.dir)); cam.updateMatrixWorld(); }   // a câmera do fim do 22, 0,499 m mais perto, mesma direção (0,001 m abaixo do limite de 0,5)
  if (T === 'sono' && S.cena.startsWith('06')) S.ora = true;
  if (T === 'aberto' && S.cena.startsWith('06')) S.aberto = true;
}
window.PLANOS = desenha.lista;
window.CABECAS = () => Object.keys(cards).filter(k => cards[k].m.visible).map(k => { const h = cabeca(k), p = cards[k].m.position; return { k, c: h.c2, t: h.t2, rH: h.rH, pe: proj(p.x, p.y, p.z) }; });
contrato({ DUR: TL.DUR, render: desenha, extras, teste, nuvensDoPlano: () => {},
  cita: [[P('maria', 1), F('jose', 1), ['maria', 'jose']], [P('jose', 2), F('chao'), ['jose']], [P('maria', 2), F('mundo'), ['maria']], [F('aparece', 2) + .3, F('fala'), ['anjo']], [P('jose', 3), F('davi'), ['jose', 'anjo']],
    [P('maria', 3), F('esposa', 1), ['maria']], [P('profeta'), F('atras'), ['profeta']], [P('jose', 4), F('acorda'), ['jose']], [P('maria', 4), F('esposa', 2), ['maria', 'jose']]] });
