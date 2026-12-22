// 183 · Nicodemos vem de noite (João 3,1-21) — cenário em 3D (lib/mundo3d.js), personagens 2D (cartões).
// Lugares novos (nenhum do piloto dos magos): o PÓRTICO do templo ao pôr do sol, a RUELA em degraus de Jerusalém à noite,
// o TERRAÇO da casa à noite (lamparina, bacia de água, parreira, roupa no varal, a cidade lá embaixo e a lua) e a
// LEMBRANÇA dourada do deserto (a serpente de bronze erguida na haste, com moldura: regra 59).
import { S } from './lib/estado.js';
import { ease, lerp, clamp, sm, rnd } from './lib/math.js';
import { elenco, pessoa, cards, passo, poseCartao, maoNo, topoCartao, poe } from './lib/cast.js';
import { gesto, SOLTO_O, ikG, reta } from './lib/arms.js';
import { TU_D, TU_E, PALMAS_C, ABRE_P, ESPANTO_P, CONCHA_P, PALMAS_F, ORA } from './lib/poses.js';
import { B, fala } from './lib/expr.js';
import { camAt, camMove } from './lib/camera.js';
import { glowPeito, moldura } from './lib/fx.js';
import { proj, cam, atras, R, W, H, tex, brilhoCv, canvas } from './lib/stage.js';
import { LUA } from './lib/sky.js';
import { tempos } from './lib/timeline.js';
import { contrato } from './lib/audit-page.js';
import * as M from './lib/mundo3d.js';
const { THREE, V3, mat, bloco, parede, poe3, scene } = M;

const TL = await tempos('./182_encontro-jesus-nicodemos_timestamps.json'), P = TL.palavra, F = TL.fim;
TL.chaves(['nicodemos', 'fariseu', 'chefe', 'vendo', 'fazer', 'sinais', 'noite', 'chega', 'miuda', 'rabi', 'faz', 'corta', 'nascer', 'novo', ['nicodemos', 2], 'confuso', 'velho', 'ventre',
  'explica', 'agua', 'espirito', ['carne', 2], 'vento', 'ouve', 'controla', ['onde', 1], ['onde', 2], 'pergunta', 'mestre', 'sabe', 'puxa', 'levantado', 'cre', 'perecer', 'vida',
  'amou', 'mundo', 'deu', ['filho', 2], 'condenar', 'salvar', 'clima', 'luz', ['chega', 2], 'gente', 'prefere', 'escuro']);

elenco({
  nicodemos: { pele: '#dcaa80', manto: '#7a2a3a', barra: '#f0dca8', faixa: '#d0a040', cabelo: '#cfc8bc', estilo: 'curto', barba: '#dcd6ca', rugas: true, capuz: '#eee4cc' },
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  far1: { pele: '#c99a72', manto: '#2e5a8a', barra: '#f0dca8', faixa: '#e0c070', cabelo: '#2a1c14', estilo: 'curto', barba: '#2a1c14', capuz: '#d8ceb0' },
  far2: { pele: '#e2b894', manto: '#3e6a4a', barra: '#f0dca8', faixa: '#c89a40', cabelo: '#8a7a6a', estilo: 'curto', barba: '#9a8a7a', capuz: '#e6dabe', rugas: true },
  cego: { pele: '#b88660', manto: '#9a8462', faixa: '#5a4a3a', cabelo: '#2a1c14', estilo: 'curto', barba: '#2a1c14' },
  p1: { pele: '#d6a67c', manto: '#c8783a', faixa: '#6a3a20', cabelo: '#2a1a12', estilo: 'longo', capuz: '#e8d4b4', cilios: true },
  p2: { pele: '#9a6a46', manto: '#4a7a9a', faixa: '#e0c070', cabelo: '#1a1210', estilo: 'curto', barba: '#1a1210' },
  moises: { pele: '#d6a67c', manto: '#8a5a32', barra: '#e0c070', faixa: '#4a3020', cabelo: '#eeeae2', estilo: 'curto', barba: '#f2eee6', rugas: true, capuz: '#c8b08a' },
  isr1: { pele: '#a87a52', manto: '#6a8a4a', faixa: '#4a3a20', cabelo: '#1a1210', estilo: 'curto', barba: '#1a1210' },
  isr2: { pele: '#e2b894', manto: '#3a6a9a', faixa: '#e8d8b0', cabelo: '#4a2a1a', estilo: 'longo', capuz: '#ecd6b8', cilios: true },
  g1: { pele: '#8a5a3a', manto: '#c86a3a', faixa: '#f0d070', cabelo: '#1a1210', estilo: 'longo', capuz: '#f0dcb8', cilios: true },
  g2: { pele: '#e4bc98', manto: '#3a7a6a', faixa: '#e0c070', cabelo: '#6a4a2a', estilo: 'curto', barba: '#6a4a2a' },
  g3: { pele: '#c49068', manto: '#5a4a7a', faixa: '#c8a050', cabelo: '#2a1c14', estilo: 'curto', barba: '#2a1c14', capuz: '#9a8aa8' },
}, { nicodemos: 2.4, jesus: 2.4, cego: 2.0, moises: 2.0, isr1: 2.0, isr2: 1.8, far1: 1.8, far2: 1.8, p1: 1.6, p2: 1.6, g1: 1.8, g2: 1.8, g3: 1.8 });
M.cartoesNoMundo();

// ——— o que a regra própria da história confere: arestas verticais (colunas, postes) e fontes de luz de cada lugar ———
const ARESTAS = {}, LUZES = {};   // ARESTAS[lugar] = [{ x, z, r, y0, y1, nome }]; LUZES[lugar] = [{ P, nome }]
const aresta = (lg, x, z, r, y0, y1, nome) => (ARESTAS[lg] ||= []).push({ x, z, r, y0, y1, nome });
const fonte = (lg, P, nome) => { (LUZES[lg] ||= []).push({ P, nome }); return LUZES[lg][LUZES[lg].length - 1]; };
let LUGAR = '';
const mostra = n => { LUGAR = n; M.mostra(n); };

// ═════════ LUGARES ═════════
// — PÓRTICO do templo ao pôr do sol: pátio de lajes, a colunata coberta com teto de cedro, o muro com portas e o santuário alto ao fundo —
const port = M.lugar('port');
const COLX = [-12.6, -9, -5.4, -1.8, 1.8, 5.4, 9, 12.6];
{ const g = port, lj = mat('lajes', '#d6c09a'), pe = mat('estuque', '#eadcc0', { roughness: .65, bumpScale: 1 }), bl = mat('blocos', '#a08262');
  poe3(g, bloco(70, .2, 60, .02), lj, 0, -.2, -6);
  const colunaP = (x, z) => { poe3(g, bloco(.95, .3, .95, .03), pe, x, 0, z); poe3(g, new THREE.CylinderGeometry(.3, .34, 4.3, 32), pe, x, 2.45, z); poe3(g, M.torno([[0, 0], [.32, 0], [.46, .2], [.5, .3], [0, .3]], 28), pe, x, 4.6, z); poe3(g, bloco(1.05, .14, 1.05, .02), pe, x, 4.88, z); aresta('port', x, z, .34, 0, 5.0, 'coluna'); };
  for (const x of COLX) colunaP(x, -4.6);
  poe3(g, bloco(30, .5, .8, .04), pe, 0, 5.0, -4.6);   // arquitrave
  for (let x = -14.4; x <= 14.5; x += .9) poe3(g, bloco(.22, .26, 4.4, .02), mat('madeira', '#5a3a22'), x, 5.25, -6.8);   // vigas de cedro
  poe3(g, bloco(30.4, .25, 4.6, .02), mat('madeira', '#4a2e1a'), 0, 5.52, -6.8);
  poe3(g, parede(30, 5.6, .6, [{ x: 0, y: 0, w: 1.2, h: 2.8, arco: true }, ...[-6.4, 6.4].map(x => ({ x, y: 0, w: 1.6, h: 3.2, arco: true }))], .05), bl, 0, 0, -9.0);
  poe3(g, bloco(1.15, 2.75, .06, .01), mat('madeira', '#4a2e1a'), 0, 0, -9.45); for (const x of [-.6, .6]) aresta('port', x, -9.0, .04, 0, 2.8, 'batente da porta');
  for (const x of [-2.6, 2.6]) { poe3(g, parede(.7, .8, .25, [], .02, (q, w, h) => { q.lineTo(w / 2, h - .35); q.absarc(0, h - .35, w / 2, 0, Math.PI, false); }), mat('liso', '#3a2a20'), x, 2.3, -8.98); M.vaso(g, x, -8.86, .45, '#a8683c', 2.3); }
  for (const x of [-4.2, 4.2]) { poe3(g, bloco(1.6, .45, .5, .03), bl, x, 0, -8.65); M.vaso(g, x + .4, -8.6, .8, '#b8683c', .45); }
  // o santuário, alto e claro, por cima do pórtico
  poe3(g, bloco(60, 6, 8, .1), bl, 0, 0, -24); poe3(g, bloco(18, 26, 12, .1), mat('blocos', '#efe2c6'), 3, 0, -36); poe3(g, bloco(18.6, .9, 12.6, .05), M.ouro(), 3, 26, -36);
  poe3(g, bloco(6, 13, .4, .05), mat('liso', '#3a2a24'), 3, 6, -29.8); for (let k = 0; k < 11; k++) poe3(g, new THREE.ConeGeometry(.3, 1.1, 10), M.ouro(), -4.5 + k * 1.5, 27.4, -30.2);
  for (const [x, z, r, h, i] of [[-70, -90, 60, 22, 1], [60, -95, 70, 26, 2]]) M.colina(g, x, z, r, h, '#b88a78', i);
  // perto da câmera: a bacia grande de pedra (à esquerda) e uma mureta baixa com vasos (à direita)
  poe3(g, M.torno([[0, 0], [.5, 0], [.55, .1], [.3, .35], [.28, .6], [.75, .8], [.85, .95], [.8, 1.0], [.7, .92], [0, .9]], 40), pe, -3.3, 0, 2.6);
  poe3(g, bloco(3.2, .6, .5, .03), bl, 3.6, 0, 2.9); M.vaso(g, 2.6, 2.9, .9, '#b8683c', .6); M.vaso(g, 4.4, 2.95, 1.1, '#a8583a', .6); }

// — RUELA em degraus (à noite): a rua sobe para a direita entre casas de adobe, com um arco no alto e nichos com lamparina —
const rua = M.lugar('rua');
const DEG = [-1.2, -.35, .5, 1.35, 2.2, 3.05, 3.9];
const hRua = x => DEG.reduce((s, x0) => s + .15 * sm((x - x0 + .1) / .2), 0);
{ const g = rua, lj = mat('lajes', '#a8906c'), bl = mat('blocos', '#9a8466');
  poe3(g, bloco(40, .2, 4.4, .02), lj, 0, -.2, 0);
  poe3(g, bloco(40, .2, 9, .02), lj, 0, -.205, 6.6);   // o chão segue até atrás da câmera (sem isso o fundo do céu aparecia embaixo do quadro)
  DEG.forEach((x0, i) => poe3(g, bloco(14 - x0, .15, 4.25, .02), lj, (x0 + 14) / 2, i * .15 + .002 * i, -.125));
  const cs = ['#c0a27c', '#b89670', '#c8ae88', '#b08e68', '#c4a682'];
  let x = -12; for (let i = 0; x < 13; i++) { const w = 3.2 + rnd(i * 3) * 1.6, h = 3.6 + rnd(i * 7) * 2.8; M.casa3(g, x + w / 2, -2.2 - 2, w, h, 4, { y: hRua(x) - .02, cor: cs[i % 5], i: i + 7, acesa: true, cupula: i % 4 === 2, lados: false }); x += w + .06; }
  for (let k = 0; k < 18; k++) M.casa3(g, -16 + k * 2.3 + rnd(k) * .6, -11 - (k % 3) * 3.5, 3, 4 + rnd(k * 5) * 4, 3, { y: 1 + (k % 3), cor: cs[k % 5], i: k + 60, acesa: k % 2 === 0, lados: false });
  // o arco por cima da rua, no alto dos degraus
  { const a = poe3(g, parede(4.6, 4.8, .7, [{ x: 0, y: 0, w: 3.2, h: 3.7, arco: true }], .05), bl, 5.4, hRua(5.4), 0, { r: [0, Math.PI / 2, 0] }); aresta('rua', 5.4, -2.0, .35, 0, 5, 'arco'); aresta('rua', 5.4, 2.0, .35, 0, 5, 'arco'); }
  // perto da câmera: mureta baixa com vasos e um poço
  poe3(g, bloco(2.8, .55, .4, .03), bl, -3.4, 0, 2.6); poe3(g, bloco(2.4, .55, .4, .03), bl, 4.2, hRua(4.2), 2.6); M.vaso(g, -2.5, 2.6, .9, '#a8583a', .55); M.vaso(g, -4.4, 2.55, .7, '#b8683c', .55);
  // nichos com lamparina nas fachadas
  for (const [x, y] of [[-3.1, 1.7], [3.6, 1.8 + hRua(3.6)]]) { poe3(g, bloco(.5, .55, .2, .02), mat('liso', '#2a1a14'), x, y, -2.15); M.chama(g, x, y + .1, -2.1, .2); fonte('rua', V3(x, y + .2, -2.1), 'lamparina do nicho'); }
  M.vaso(g, -.35, 4.7, 1.0, '#9a5a34'); M.vaso(g, -.75, 4.95, .7, '#b0683a'); M.saco(g, 1.15, 4.9, 1.0); M.caixote(g, 1.75, 5.2, .7, .45, .5, .4);
  M.palma3(g, -6.5, -2.6, 6.2, 0, 3); for (const [x, z, r, h, i] of [[-50, -70, 50, 18, 2], [45, -75, 60, 22, 4]]) M.colina(g, x, z, r, h, '#3a3a5a', i); }
// a poça de luz que desce na ruela (o fim)
const pocaTx = (() => { const c = canvas(256, 256), q = c.getContext('2d'), G = q.createRadialGradient(128, 128, 6, 128, 128, 128); G.addColorStop(0, 'rgba(255,228,160,.9)'); G.addColorStop(.55, 'rgba(255,212,130,.5)'); G.addColorStop(1, 'rgba(255,200,110,0)'); q.fillStyle = G; q.fillRect(0, 0, 256, 256); return tex(c); })();
const pocaGeo = new THREE.PlaneGeometry(1, 1); pocaGeo.rotateX(-Math.PI / 2);
const mkPocaChao = g => { const m = new THREE.Mesh(pocaGeo, new THREE.MeshBasicMaterial({ map: pocaTx, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, fog: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); m.visible = false; g.add(m); return m; };
const pocaRua = [0, 1, 2].map(() => mkPocaChao(rua));
const fachoRua = M.facho(rua, .15, .3, 22, '#ffe6b0', 0);

// — TERRAÇO da casa (à noite): piso de barro batido, mureta, parreira com varal, a lamparina no pedestal, a bacia de água; lá embaixo a cidade —
const ter = M.lugar('ter');
const LAMP = [.05, .42, -.75];                   // a lamparina de barro num banquinho baixo, na esteira, à frente dos dois (sempre abaixo das cabeças)
const BAC = [1.38, -1.9], YAG = 1.08;              // a bacia de pedra (a água a 1,0 m: a mão chega na altura do peito)
const JT = [.75, -1.8], NT = [-.55, -1.25];      // os lugares do diálogo
const JP = [.3, -3.4], NP = [-.85, -3.25];       // junto da mureta (o fim)
const PANOS = [], FOLHAS = [], ONDAS = [];
let lampF;
{ const g = ter, piso = mat('lajes', '#a08a6c', { metros: 1.8, bumpScale: 3 }), bl = mat('blocos', '#b09878'), md = mat('madeira', '#6a4628');
  poe3(g, bloco(13, .4, 12, .03), piso, 0, -.4, -.5);
  poe3(g, bloco(2.6, .015, 1.7, .005), mat('pano', '#a88a50', { metros: .5 }), .1, 0, -1.45);
  poe3(g, bloco(13, .95, .32, .04), bl, 0, 0, -4.2); for (let x = -6.2; x <= 6.3; x += 1.55) poe3(g, bloco(.5, .1, .4, .02), mat('blocos', '#c0a884'), x, .95, -4.2);
  for (const s of [-1, 1]) poe3(g, bloco(.32, .95, 9.4, .04), bl, s * 6.34, 0, -.5);
  // banquinho de madeira com a lamparina de barro
  poe3(g, bloco(.5, .06, .36, .015), md, LAMP[0], LAMP[1] - .06, LAMP[2]); for (const [dx, dz] of [[-.2, -.13], [.2, -.13], [-.2, .13], [.2, .13]]) poe3(g, bloco(.05, LAMP[1] - .06, .05, .01), md, LAMP[0] + dx, 0, LAMP[2] + dz); poe3(g, M.torno([[0, 0], [.07, 0], [.1, .03], [.09, .06], [.03, .07], [0, .07]], 20), mat('estuque', '#b0703c', { metros: .4, bumpScale: 1 }), LAMP[0], LAMP[1], LAMP[2], { s: [1.4, 1, 1] });
  M.chama(g, LAMP[0] + .1, LAMP[1] + .06, LAMP[2], .22); lampF = fonte('ter', V3(LAMP[0] + .1, LAMP[1] + .2, LAMP[2]), 'lamparina');
  // a bacia de pedra num pé, com água
  poe3(g, new THREE.CylinderGeometry(.13, .2, .72, 20), bl, BAC[0], .36, BAC[1]); poe3(g, M.torno([[0, 0], [.18, 0], [.36, .16], [.4, .3], [.37, .32], [.33, .2], [0, .2]], 36), mat('estuque', '#b8a688', { bumpScale: 1 }), BAC[0], YAG - .3, BAC[1]);
  poe3(g, new THREE.CircleGeometry(.345, 40), mat('liso', '#20406e', { roughness: .06, metalness: .35 }), BAC[0], YAG - .02, BAC[1], { r: [-Math.PI / 2, 0, 0], sombra: false });
  for (let i = 0; i < 3; i++) { const o = poe3(g, new THREE.TorusGeometry(1, .012, 6, 48), new THREE.MeshBasicMaterial({ color: '#cfe0ff', transparent: true, opacity: 0, depthWrite: false }), BAC[0], YAG - .015, BAC[1], { r: [-Math.PI / 2, 0, 0], sombra: false }); o.visible = false; ONDAS.push(o); }
  // a parreira: dois postes, a trave, folhagem e cachos; o varal com dois panos
  for (const x of [-4.65, -3.0]) { poe3(g, new THREE.CylinderGeometry(.07, .08, 2.5, 10), md, x, 1.25, -3.6); aresta('ter', x, -3.6, .08, 0, 2.5, 'poste da parreira'); }
  poe3(g, bloco(2.0, .14, .16, .02), md, -3.83, 2.42, -3.68); poe3(g, new THREE.CylinderGeometry(.008, .008, 1.6, 5), mat('liso', '#d8c8a0'), -3.83, 2.3, -3.55, { r: [0, 0, Math.PI / 2] });
  for (let k = 0; k < 9; k++) { const geo = new THREE.IcosahedronGeometry(.32 + .12 * rnd(k), 3), p = geo.attributes.position; for (let q = 0; q < p.count; q++) { const a = p.getX(q), b = p.getY(q), c = p.getZ(q), f = .75 + .5 * M.fbm(a * 4 + k * 3, b * 4 + c * 3, 3); p.setXYZ(q, a * f, b * f * .7, c * f); } geo.computeVertexNormals();
    poe3(g, geo, mat('liso', ['#4c6a34', '#5a7a3a', '#3e5a2c'][k % 3], { flatShading: true }), -4.85 + k * .23, 2.6 + .08 * rnd(k * 3), -3.75 - .12 * rnd(k * 5)); }
  for (let k = 0; k < 4; k++) for (let j = 0; j < 7; j++) poe3(g, new THREE.SphereGeometry(.035, 8, 6), mat('liso', '#4a2a5a', { roughness: .4 }), -4.5 + k * .42 + (j % 2) * .04, 2.38 - j * .045, -3.82 + (j % 3) * .03, { sombra: false });
  [[-4.25, '#e8dcc0', '#b04a3a'], [-3.6, '#c8d4e0', '#3a5a8a']].forEach(([x, c1, c2], i) => { const geo = new THREE.PlaneGeometry(.6, 1.0, 8, 12); geo.translate(0, -.5, 0); const C = new Float32Array(geo.attributes.position.count * 3), A = new THREE.Color(c1), Bc = new THREE.Color(c2);
    for (let q = 0; q < geo.attributes.position.count; q++) { const y = geo.attributes.position.getY(q), c = (Math.floor((-y) * 6) % 3 === 1) ? Bc : A; C.set([c.r, c.g, c.b], q * 3); } geo.setAttribute('color', new THREE.BufferAttribute(C, 3));
    const m = poe3(g, geo, mat('pano', '#ffffff', { side: THREE.DoubleSide, vertexColors: true }), x, 2.29, -3.55); m.userData = { base: Float32Array.from(geo.attributes.position.array), f: i * 2.1 }; PANOS.push(m); });
  // jarros, saco, banco de pedra; perto da câmera um jarro grande e um vaso com planta
  poe3(g, bloco(2.4, .42, .46, .03), bl, 3.6, 0, -3.78); M.vaso(g, 3.0, -3.7, .55, '#a8583a', .42); M.vaso(g, 4.4, -3.55, 1.25, '#b8683c'); M.vaso(g, 4.95, -3.3, .8, '#c88850'); M.saco(g, -4.4, -3.5, 1.05); M.caixote(g, -5.2, -3.3, .8, .5, .55, .3);
  M.vaso(g, -3.9, 1.7, 1.5, '#9a5a34'); M.vaso(g, 4.1, 1.5, 1.3, '#b0683a');
  { const q = M.oliveira3(g, 4.9, -2.2, .55, 0, 4); }
  const fol = new THREE.PlaneGeometry(.1, .055); for (let i = 0; i < 16; i++) { const m = poe3(g, fol, mat('liso', i % 3 ? '#6a8a3a' : '#8aa04a', { side: THREE.DoubleSide, roughness: .7 }), 0, -40, 0, { sombra: false }); m.visible = false; FOLHAS.push(m); }
  // a cidade lá embaixo (7,5 m abaixo do terraço), o monte do templo aceso e os morros
  M.terreno(240, 170, 60, 44, (x, z) => -7.6 + (M.fbm(x * .04 + 9, z * .04 + 9, 2) - .5) * 2 + Math.max(0, -z - 60) * .06, mat('estuque', '#5e5048'), g).position.z = -62;
  const cs = ['#d8bc92', '#cfae84', '#e2caa2', '#c8a47a', '#dcc29a'];
  for (let k = 0; k < 64; k++) { const fila = k % 8, x = -46 + Math.floor(k / 8) * 12 + (rnd(k) - .5) * 6 + (fila % 2) * 5, z = -9 - fila * 6.5 - rnd(k * 3) * 2; if (Math.abs(x) < 7 && z > -11) continue; M.casa3(g, x, z, 4 + rnd(k * 7) * 3, 3 + rnd(k * 5) * 3, 4, { y: -7.6 + fila * .25, r: (rnd(k * 9) - .5) * .5, cor: cs[k % 5], i: k + 120, cupula: k % 5 === 0, acesa: k % 3 !== 0, lados: false }); }
  poe3(g, bloco(46, 8, 30, .1), mat('blocos', '#b8a07e'), 18, -7.6, -66); poe3(g, bloco(9, 5, 8, .1), mat('blocos', '#efe2c6'), 18, .4, -64); poe3(g, bloco(9.4, .7, 8.4, .05), M.ouro(), 18, 5.4, -64);   // o monte e o templo baixos: ficam no horizonte da cidade, nunca um bloco de borda dura atrás da cabeça
  for (const [x, y] of [[12, 1], [24, 1], [18, 3]]) M.brilhoFixo(g, x, y, -50.5, 3.5, .35);
  for (const [x, z, r, h, i] of [[-60, -110, 60, 20, 2], [50, -120, 70, 24, 5]]) M.colina(g, x, z, r, h, '#2c2c4c', i); }
const pertoTer = {};   // adereços perto da câmera, um grupo por plano do terraço
for (const [n, itens] of Object.entries({ '04': [[1.75, 2.75, 1.1], [2.2, 2.55, .7]], '22': [[.55, 1.75, 1.2], [.1, 1.95, .8]] })) { const G0 = new THREE.Group(); ter.add(G0); itens.forEach(([x, z, s2], i) => M.vaso(G0, x, z, s2, i ? '#b0683a' : '#9a5a34')); pertoTer[n] = G0; }
S.resets.push(() => Object.values(pertoTer).forEach(G0 => G0.visible = false));
const ROPE = new THREE.CylinderGeometry(.012, .012, 1, 6); ROPE.translate(0, .5, 0);

// — DESERTO (a lembrança, dourada): chão de pedra e areia, penhascos avermelhados, tendas, e a haste com a serpente de bronze —
const des = M.lugar('des');
const hDes = (x, z) => (M.fbm(x * .12 + 3, z * .12 + 7, 3) - .45) * .9 * clamp((Math.hypot(x, z + 1) - 3) / 7) + Math.max(0, -z - 14) * .12;
const BASE = [-.3, .24, -1.6], HASTE = 2.6;
const haste = new THREE.Group(); haste.position.set(...BASE); des.add(haste);
const serp = new THREE.Group(); haste.add(serp);
let corda;
{ const g = des; M.terreno(150, 110, 150, 110, hDes, mat('areia', '#c89468'), g);
  for (const [x, z, s, i] of [[-.3, -1.6, .42, 1], [-.05, -1.4, .3, 2], [-.6, -1.45, .3, 3], [-.25, -1.9, .32, 4], [2.6, -2.8, .5, 5], [-3.2, -2.4, .6, 6], [3.6, .8, .35, 7], [-2.4, 1.2, .3, 8]]) M.pedra3(g, x, z, s, hDes(x, z), '#9a7458', i);
  for (const [x, z, s, i] of [[-26, -34, 9, 11], [-12, -40, 12, 12], [8, -44, 14, 13], [26, -36, 10, 14], [40, -48, 16, 15]]) M.pedra3(g, x, z, s, hDes(x, z) - s * .2, '#a8644a', i);
  const tenda = (x, z, r, c) => { const G = new THREE.Group(); G.position.set(x, hDes(x, z), z); G.rotation.y = r; g.add(G); poe3(G, new THREE.ConeGeometry(1.7, 2.1, 4, 1, true), mat('pano', c, { side: THREE.DoubleSide }), 0, 1.05, 0); poe3(G, new THREE.PlaneGeometry(.7, 1.1), mat('liso', '#2a1a14'), 0, .55, 1.2, { r: [-.5, 0, 0], sombra: false }); };
  tenda(-5, -7, .7, '#8a5a3a'); tenda(5.6, -8.5, -.5, '#d8c09a'); tenda(-9.5, -12, .3, '#b07a4a'); tenda(10, -13, .9, '#8a5a3a'); tenda(1.5, -15, .2, '#c8a87a');
  for (let k = 0; k < 10; k++) { const x = (rnd(k) - .5) * 16, z = -3 - rnd(k * 3) * 10; if (Math.abs(x) < 2.5 && z > -5) continue; poe3(g, new THREE.IcosahedronGeometry(.25 + .15 * rnd(k * 5), 1), mat('liso', '#7a7a3a', { flatShading: true }), x, hDes(x, z) + .15, z, { s: [1, .6, 1] }); }
  // a haste (pivô na base, em cima do monte de pedras) e a serpente enrolada no alto, de perfil, sem nada assustador
  const bz = mat('liso', '#c08038', { metalness: .75, roughness: .32 });
  poe3(haste, new THREE.CylinderGeometry(.045, .055, HASTE, 12), mat('madeira', '#7a5230'), 0, HASTE / 2, 0);
  const pts = []; for (let i = 0; i <= 60; i++) { const u = i / 60, a = u * Math.PI * 2 * 1.6; pts.push(V3(Math.cos(a) * .17, HASTE - 1.25 + u * 1.05, Math.sin(a) * .17)); }
  pts.push(V3(.2, HASTE - .05, .02), V3(.34, HASTE + .06, .03));
  poe3(serp, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, .065, 12), bz);
  poe3(serp, new THREE.SphereGeometry(.09, 20, 14), bz, .4, HASTE + .07, .03, { s: [1.5, .8, 1] });
  for (const z of [-.06, .1]) poe3(serp, new THREE.SphereGeometry(.018, 8, 6), mat('liso', '#2a1a10'), .45, HASTE + .11, .03 + z * .4);
  poe3(serp, new THREE.CylinderGeometry(.07, .07, .1, 12), bz, 0, HASTE - 1.28, 0);
  corda = poe3(g, ROPE, mat('liso', '#c8b088'), 0, 0, 0, { sombra: false });
  for (const [x, z, r, h, i] of [[-70, -100, 60, 24, 1], [60, -110, 70, 30, 2]]) M.colina(g, x, z, r, h, '#b07a60', i); }
const poeCorda = (A, Bp) => { const d = Bp.clone().sub(A); corda.position.copy(A); corda.scale.set(1, d.length(), 1); corda.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); };
const topoHaste = () => { haste.updateMatrixWorld(true); return V3(0, HASTE - .35, 0).applyMatrix4(haste.matrixWorld); };

// ═════════ LUZ ═════════
const NOITE = { top: '#1c2a86', mei: '#2e44b4', hor: '#5a58c4', hs: '#7484d8', hg: '#3a2e3e', hi: 1.0, kc: '#b8c8ff', ki: 3.0, sol: [-6, 9, -7], fog: '#2a3270', fn: 24, ff: 120, est: 1, luz: '#efe4d6', exp: 1.0, ext: 9 };
const OCASO = { top: '#3c6cf4', mei: '#ffa868', hor: '#ffc888', hs: '#ffd8c0', hg: '#8a5a48', hi: .8, kc: '#ffb468', ki: 4.6, sol: [-9, 6, 11], fog: '#f0b088', fn: 40, ff: 180, luz: '#fff0e0', exp: .95, ext: 14 };
const CREPUS = { top: '#3048c0', mei: '#c070b0', hor: '#ff9a78', hs: '#c0a8d8', hg: '#5a3a40', hi: 1.1, kc: '#ffb080', ki: 2.6, sol: [-4, 11, -4.5], fog: '#7a5a8a', fn: 26, ff: 130, est: .3, luz: '#f4e6dc', exp: 1.0, ext: 9 };
const MEMO = { top: '#4a50c8', mei: '#ff9a60', hor: '#ffc070', hs: '#ffd0a8', hg: '#7a4a38', hi: .85, kc: '#ffb060', ki: 3.2, sol: [-12, 6, 8], fog: '#b86e50', fn: 30, ff: 170, luz: '#fff0d8', exp: .72, ext: 14 };
const NOITE_T = { ...NOITE, fn: 12, ff: 85 };   // terraço: o monte do templo e a cidade ficam na névoa (sem bloco de borda dura atrás da cabeça)
const NOITE_R = { ...NOITE, sol: [-3, 12, -4.5] };   // na ruela a lua vem de trás e alta: a sombra das casas fica curta e a dos cartões cai para a frente, à vista
const _ca = new THREE.Color(), _cb = new THREE.Color();
const mixC = (A, Bc, k) => { const o = {}; for (const key of new Set([...Object.keys(A), ...Object.keys(Bc)])) { const a = A[key] ?? Bc[key], b = Bc[key] ?? A[key];
  o[key] = typeof a === 'string' ? '#' + _ca.set(a).lerp(_cb.set(b), k).getHexString() : Array.isArray(a) ? a.map((v, i) => lerp(v, b[i], k)) : lerp(a, b, k); } return o; };
const haloLua = M.brilhoFixo(scene, 0, -99, 0, 1, .3, '#c8d4ff');
S.resets.push(() => { haloLua.visible = false; moldura(false); FOLHAS.forEach(m => m.visible = false); ONDAS.forEach(m => m.visible = false); pocaRua.forEach(m => { m.visible = false; m.material.opacity = 0; }); fachoRua.visible = false; LUGAR = '';
  if (lampF) lampF.P.set(LAMP[0] + .1, LAMP[1] + .2, LAMP[2]); ARESTAS.teste = []; ARESTAS.din = []; });
const luaEm = (x, y, z, s = 1) => { LUA.visible = true; LUA.position.set(x, y, z); LUA.scale.setScalar(s); LUA.lookAt(cam.position); haloLua.visible = true; haloLua.position.set(x, y, z); haloLua.scale.setScalar(26 * s); };
M.pontos[0].castShadow = true; M.pontos[0].shadow.mapSize.set(1024, 1024); M.pontos[0].shadow.bias = -.004; M.pontos[0].shadow.camera.near = .05;
let L;
const G = (k, x, z, p, y = 0) => { pessoa(k, x, z, { e: 'serenoN', blink: B(S.t, k.length * 7 + x * 3), look: 0, semSombra: true, ...SOLTO_O, ...p }, L, y); M.contatoEm(x, y, z, .95, .6); };
function luzTer(t, k = 1) { M.acende(0, LAMP[0] + .1, LAMP[1] + .3, LAMP[2], '#ffa448', 6 * k * M.treme(t), 6.5); }
function luzRua(t) { M.acende(0, -3.1, 2.0, -1.8, '#ff9a48', 4.5 * M.treme(t, 1), 6); M.acende(1, 3.6, 2.1 + hRua(3.6), -1.8, '#ff9a48', 4.5 * M.treme(t, 2), 6); }
// o vento: os panos do varal se enchem e as folhas atravessam da esquerda para a direita (tudo função de t: nada acumulado)
function panos(t, f) { for (const c of PANOS) { const p = c.geometry.attributes.position, b = c.userData.base;
  for (let i = 0; i < p.count; i++) { const x = b[i * 3], y = b[i * 3 + 1], d = -y, o = Math.sin(t * 7 + x * 6 + c.userData.f + d * 3);
    p.setXYZ(i, x + f * d * (.42 + .06 * o), y + f * d * d * .22, f * d * .16 * o + .03 * Math.sin(t * 2 + x * 5) * d); } p.needsUpdate = true; c.geometry.computeVertexNormals(); } }
function folhas(t, t0, n = 16, z0 = -2.9) { FOLHAS.forEach((m, i) => { if (i >= n) return; const u = (t - t0 - i * .13) / 2.2; if (u < 0 || u > 1) return; m.visible = true;
  m.position.set(lerp(-4.4, 4.8, u) + .3 * Math.sin(i * 1.7), .75 + .4 * rnd(i) + .22 * Math.sin(u * 6 + i), z0 + .9 * rnd(i * 3)); m.rotation.set(u * 9 + i, u * 6 + i * .5, u * 4); }); }
function ondas(t, t0) { ONDAS.forEach((o, i) => { const u = (t - t0 - i * .22) / 1.1; if (u < 0 || u > 1) return; o.visible = true; o.scale.setScalar(.04 + .28 * u); o.material.opacity = .7 * (1 - u); }); }

// faíscas do sinal (da palma de Jesus até o peito do cego) e o brilho da lanterna: criados no carregamento, postos a cada quadro
const brTx = tex(brilhoCv(255, 230, 160));
const FAISCAS = Array.from({ length: 7 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: brTx, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false })); s.visible = false; port.add(s); return s; });
S.resets.push(() => FAISCAS.forEach(s => s.visible = false));
const RAIOS = [-5.4, -1.8, 1.8].map(x => { const m = M.facho(port, .5, 1.1, 9, '#ffd8a0', 0); m.position.set(x + 1.6, 3.0, -6.4); m.rotation.set(-.55, 0, -.75); return m; });
function raiosPort(t) { RAIOS.forEach((m, i) => { m.visible = true; m.material.opacity = .05 + .01 * Math.sin(t * .7 + i); }); }
S.resets.push(() => RAIOS.forEach(m => m.visible = false));
const fachoTer = M.facho(ter, 1.6, 2.6, 80, '#ffe8b8', 0); fachoTer.position.set(-7, -7.6 + 40, -34);
const brilhoCid = M.brilhoFixo(ter, -7, -4.5, -34, 16, 0, '#ffe2a0');
S.resets.push(() => { fachoTer.visible = false; brilhoCid.material.opacity = 0; });
const ESPANTO1 = { ...SOLTO_O, ...ikG(1, 445, 545), concha: 'd' };   // uma mão aberta, palma para cima, à frente do corpo (o cego que passa a ver)
const PUXA0 = { ...SOLTO_O, ...ikG(1, 470, 525) }, PUXA1 = { ...SOLTO_O, ...ikG(1, 405, 550) };   // Moisés puxando a corda: a mão vai do alto (perto da corda) ao peito
const LIVRE2 = { ...ikG(-1, 110, 535), ...ikG(1, 490, 535), concha: true };
const TU_E2 = { ...ikG(-1, 62, 548), ...ikG(1, 490, 535), concha: true };   // "pra salvar": a mão esquerda estendida para Nicodemos, palma para cima; a outra continua aberta   // "deu": os braços se abrem, palmas para cima, longe da barba

const desenha = TL.planos([
  // ——— 1. Quem é Nicodemos ———
  { ate: ['e', 2], cena: '01 nicodemos fariseu', foco: ['nicodemos'], alt: .40, fn: (t, { a, b }) => { mostra('port'); L = M.clima(OCASO, [0, 0, -6.5]); raiosPort(t);
    camMove(t, a, b, [0, 1.6, -1.75], [0, 1.58, -2.05], [0, 1.25, -7], [0, 1.25, -7], 46);
    const kc = ease(t, P('chefe') - .15, P('chefe') + .15), tx = S.teste === 'arestaCabeca' || S.teste === 'arestaLimite';
    G('nicodemos', 0, -6.6, { e: fala(t, P('chefe'), F('judeus'), 'falaCalmo', 'calmo'), look: .2, ...gesto(PALMAS_F, kc) }); S.falam.push('nicodemos');
    G('far1', -1.0, -8.5, { e: 'serenoN', look: .6, queixo: .3 * ease(t, a + .3, a + .8) }); G('far2', 1.0, -8.5, { e: 'serenoN', look: -.6, queixo: .3 * ease(t, a + .4, a + .9) });
    if (tx) testeAresta('nicodemos', S.teste === 'arestaCabeca' ? 0 : .035); } },
  { ate: 'ai', cena: '02 jesus faz sinais', foco: ['nicodemos', 'jesus', 'cego'], alt: .25, fn: (t, { a, b }) => { mostra('port'); L = M.clima({ ...OCASO, exp: lerp(.95, .8, ease(t, b - 1.4, b)) }, [-2.6, 0, -6.5]); raiosPort(t);
    camMove(t, a, b, [-3.95, 1.65, -1.2], [-3.95, 1.64, -1.4], [-2.75, 1.2, -7.3], [-2.75, 1.2, -7.3], 50);
    const kj = ease(t, P('fazer') - .35, P('fazer') + .1), T0 = P('sinais') + .12, ab = t >= T0;
    G('nicodemos', -3.7, -7.0, { e: 'perplexo', look: .7 });
    G('jesus', -2.6, -7.25, { e: 'calmo', look: .5, ...gesto(TU_D, kj) });
    G('cego', -1.55, -7.5, { e: ab ? 'maravilha' : 'sereno', blink: false, cajado: true, cajadoTopo: 380, queixo: ab ? 0 : .3, look: ab ? .6 * Math.sin((t - T0) * 2.4) : 0, ...gesto(ESPANTO1, ease(t, T0 + .1, T0 + .5)) });
    // as faíscas saem da palma de Jesus e chegam ao peito do cego antes de ele abrir os olhos (regra 50)
    const A0 = S.maos.jesus[1], A1 = poseCartao('cego', 300, 540);
    FAISCAS.forEach((s, i) => { const u = (t - (P('fazer') + .05) - i * .05) / .5; if (u < 0 || u > 1.15) return; const q = Math.min(1, u); s.visible = true; s.position.copy(A0.clone().lerp(A1, q)).add(V3(0, .12 * Math.sin(q * Math.PI), 0)); s.position.z += .15; s.scale.setScalar(.22 * (1 - .4 * q) * (u > 1 ? 1 - (u - 1) / .15 : 1)); }); } },
  // ——— 2. De noite, Nicodemos vai até Jesus ———
  { ate: ['e', 3], cena: '03 de noite chega', foco: ['nicodemos'], alt: .25, fn: (t, { a, b }) => { mostra('rua'); const k = ease(t, P('noite') - .6, P('noite') + 1.0); L = M.clima({ ...mixC(CREPUS, NOITE_R, k), exp: lerp(.92, 1, k) }, [0, 0, 0]); luzRua(t); luaEm(-34, 38, -90, 1.1);
    camAt([.3, 1.85, 7.4], [.3, 1.1, 0], 46);
    const u = clamp((t - a) / 2.3), x = lerp(-.85, 1.2, u), anda = u < 1;
    G('nicodemos', x, .2, { e: 'serenoN', look: -.7 * ease(t, P('miuda') - .25, P('miuda') + .1), ...(anda ? passo(t, 7) : {}) }, hRua(x)); } },
  { ate: 'ninguem', cena: '04 chega a jesus', foco: ['nicodemos', 'jesus'], alt: .25, fn: (t, { a, b }) => { mostra('ter'); L = M.clima(NOITE_T, [0, 0, -1.5]); luzTer(t); panos(t, .12); luaEm(-42, 46, -110);
    camMove(t, a, b, [3.1, 2.1, 5.0], [2.9, 2.05, 4.7], [-.3, .95, -1.5], [-.3, .95, -1.5], 46); pertoTer['04'].visible = true;
    const u = clamp((t - a) / .8), x = lerp(-1.05, NT[0], u), z = lerp(-1.17, NT[1], u);
    G('nicodemos', x, z, { e: fala(t, P('rabi'), F('deus'), 'falaCalmo', 'calmo'), look: .6, ...(u < 1 ? passo(t, 7) : {}), ...gesto(TU_D, ease(t, P('rabi') - .15, P('rabi') + .25)) }); S.falam.push('nicodemos');
    G('jesus', JT[0], JT[1], { e: 'serenoN', look: lerp(.5, -.7, ease(t, a + .3, a + .75)) }); } },
  { ate: 'do', cena: '05 rabi tu vens de deus', foco: ['nicodemos'], alt: .40, fn: (t, { a, b }) => { mostra('ter'); L = M.clima(NOITE_T, [0, 0, -1.5]); luzTer(t); panos(t, .12); luaEm(-42, 46, -110);
    camMove(t, a, b, [.35, 1.5, 2.25], [.3, 1.5, 2.0], [-.55, 1.2, -1.25], [-.55, 1.2, -1.25], 42);
    const arms = t < a + .6 ? gesto(TU_D, 1 - ease(t, a + .15, a + .55)) : gesto(PALMAS_C, ease(t, P('faz') - .2, P('faz') + .1));
    G('nicodemos', NT[0], NT[1], { e: fala(t, a, F('ele', 2), 'falaCalmo', 'calmo'), look: .6, ...arms }); S.falam.push('nicodemos');
    if (S.teste === 'luzCabeca') testeLuz('nicodemos', 2.1); } },
  // ——— 3. "Nascer de novo" ———
  { ate: ['se', 2], cena: '06 jesus corta reto', foco: ['jesus'], alt: .40, fn: (t, { a, b }) => { mostra('ter'); L = M.clima(NOITE_T, [0, 0, -1.5]); luzTer(t); panos(t, .12); luaEm(-42, 46, -110);
    camMove(t, a, b, [-.15, 1.5, 1.6], [-.1, 1.52, 1.35], [.75, 1.25, -1.8], [.75, 1.25, -1.8], 42);
    G('jesus', JT[0], JT[1], { e: fala(t, P('jesus', 2), b, 'falaCalmo', 'calmo'), look: -.6, ...gesto(TU_E, ease(t, P('corta') - .2, P('corta') + .25)) }); S.falam.push('jesus'); } },
  { ate: ['nicodemos', 2], cena: '07 nascer de novo', foco: ['nicodemos', 'jesus'], alt: .25, fn: (t, { a, b }) => { mostra('ter'); L = M.clima(NOITE_T, [0, 0, -1.5]); luzTer(t); panos(t, .12); luaEm(-42, 46, -110);
    camMove(t, a, b, [-2.4, 1.65, 3.0], [-2.2, 1.62, 2.7], [.15, 1.2, -1.5], [.15, 1.2, -1.5], 44);
    G('jesus', JT[0], JT[1], { e: fala(t, a, F('deus', 3), 'falaCalmo', 'calmo'), look: -.6, ...gesto(TU_E, 1) }); S.falam.push('jesus');
    G('nicodemos', NT[0], NT[1], { e: 'confuso', look: .6 });
    glowPeito('nicodemos', .7 * ease(t, P('nascer') - .1, F('novo')) * (1 - ease(t, F('deus', 3) - .6, F('deus', 3))), .95, 560, 'q'); } },
  { ate: 'como', cena: '08 fica confuso', foco: ['nicodemos'], alt: .40, fn: (t, { a, b }) => { mostra('ter'); L = M.clima(NOITE_T, [0, 0, -1.5]); luzTer(t); panos(t, .12); luaEm(-42, 46, -110);
    camMove(t, a, b, [-.2, 1.5, 2.35], [-.2, 1.5, 2.15], [-.55, 1.15, -1.25], [-.55, 1.15, -1.25], 40);
    G('nicodemos', NT[0], NT[1], { e: 'confuso', look: .5, ...gesto(PALMAS_C, ease(t, P('confuso') - .15, P('confuso') + .15)) }); } },
  { ate: ['jesus', 3], cena: '09 ventre da mae', foco: ['nicodemos', 'jesus'], alt: .25, fn: (t, { a, b }) => { mostra('ter'); L = M.clima(NOITE_T, [0, 0, -1.5]); luzTer(t); panos(t, .12); luaEm(-42, 46, -110);
    camMove(t, a, b, [.15, 1.6, 4.0], [.1, 1.58, 3.7], [.05, 1.15, -1.5], [.05, 1.15, -1.5], 44);
    const vl = P('velho'), vt = P('ventre');
    const arms = t < vl - .4 ? gesto(PALMAS_C, 1 - ease(t, vl - .9, vl - .6)) : t < vt - .45 ? gesto(ABRE_P, ease(t, vl - .2, vl + .1) * (1 - ease(t, vt - .85, vt - .55))) : gesto(CONCHA_P, ease(t, vt - .3, vt));
    G('nicodemos', NT[0], NT[1], { e: fala(t, a, F('mae'), 'falaConfuso', 'confuso'), look: .5, ...arms }); S.falam.push('nicodemos');
    G('jesus', JT[0], JT[1], { e: 'calmo', look: -.6 }); } },
  { ate: ['o', 3], cena: '10 agua e espirito', foco: ['jesus'], alt: .40, fn: (t, { a, b }) => { mostra('ter'); L = M.clima(NOITE_T, [0, 0, -1.5]); luzTer(t); luaEm(-42, 46, -110);
    camMove(t, a, b, [1.6, 1.5, 2.0], [1.55, 1.5, 1.8], [1.0, 1.2, -1.7], [1.0, 1.2, -1.7], 42);
    const ag = P('agua'), kk = ease(t, ag - .3, ag - .05);   // a mão fica na água até o fim do plano (a volta pelo caminho de dentro cruzava o "ombro em T")
    poe('jesus', JT[0], JT[1]); const alvo = maoNo('jesus', 1, V3(BAC[0] - .18, YAG + .02, BAC[1] + .02));
    G('jesus', JT[0], JT[1], { e: fala(t, P('explica'), F('espirito'), 'falaCalmo', 'calmo'), look: t < ag - .7 ? -.5 : .5, ...gesto({ ...SOLTO_O, ...alvo }, kk) }); S.falam.push('jesus');
    ondas(t, ag + .02); folhas(t, P('espirito') - .3, 16, -2.9); } },
  { ate: ['e', 7], cena: '11 carne e carne', foco: ['nicodemos'], alt: .40, fn: (t, { a, b }) => { mostra('ter'); L = M.clima(NOITE_T, [0, 0, -1.5]); luzTer(t); panos(t, .3); luaEm(-42, 46, -110);
    camMove(t, a, b, [.05, 1.45, 1.85], [0, 1.45, 1.6], [-.55, 1.15, -1.25], [-.55, 1.15, -1.25], 42);
    G('nicodemos', NT[0], NT[1], { e: 'perplexo', look: 0, queixo: .45 * ease(t, a + .1, a + .6), ...gesto(CONCHA_P, ease(t, a + .05, a + .35)) }); folhas(t, a - 1.2, 16, -2.9); } },
  // ——— 4. O vento ———
  { ate: 'mas', cena: '12 o vento', foco: ['nicodemos'], alt: .25, fn: (t, { a, b }) => { mostra('ter'); L = M.clima(NOITE_T, [0, 0, -1.5]); luzTer(t); luaEm(-42, 46, -110);
    camMove(t, a, b, [0, 1.8, 5.0], [-.1, 1.78, 4.8], [-2.0, 1.1, -3.0], [-2.0, 1.1, -3.0], 50);
    const f = .3 + .7 * ease(t, P('vento') - .3, P('vento') + .3); panos(t, f); folhas(t, P('vento') - .5, 16, -3.0);
    G('nicodemos', NT[0], NT[1], { e: 'perplexo', look: lerp(0, -.8, ease(t, P('ouve') - .25, P('ouve') + .15)), queixo: .45 * (1 - ease(t, a + .1, a + .5)), ...gesto(CONCHA_P, 1 - ease(t, a + .15, a + .45)) });
    G('jesus', JT[0], JT[1], { e: 'calmo', look: -.5 }); } },
  { ate: ['e', 10], cena: '13 nao controla', foco: ['nicodemos'], alt: .40, fn: (t, { a, b }) => { mostra('ter'); L = M.clima(NOITE_T, [0, 0, -1.5]); luzTer(t); panos(t, .8); luaEm(-42, 46, -110);
    camMove(t, a, b, [.45, 1.5, 2.05], [.4, 1.5, 1.85], [-.55, 1.2, -1.25], [-.55, 1.2, -1.25], 42);
    const vai = P('vai'); folhas(t, a - .6, 16, -1.05, .7, .3);
    G('nicodemos', NT[0], NT[1], { e: 'perplexo', look: lerp(-.8, .8, ease(t, vai - .2, vai + .2)), ...gesto(TU_D, ease(t, P('controla') - .2, P('controla') + .15) * (1 - ease(t, F('controla') + .3, F('controla') + .7))) }); } },
  // ——— 5. "Tu és mestre de Israel e não sabes isso?" ———
  { ate: ['e', 12], cena: '14 mestre de israel', foco: ['nicodemos', 'jesus'], alt: .25, fn: (t, { a, b }) => { mostra('ter'); L = M.clima(NOITE_T, [0, 0, -1.5]); luzTer(t); panos(t, .2); luaEm(-42, 46, -110);
    camMove(t, a, b, [2.1, 1.6, 3.9], [1.95, 1.58, 3.65], [.1, 1.15, -1.5], [.1, 1.15, -1.5], 46);
    G('jesus', JT[0], JT[1], { e: fala(t, P('pergunta'), F('disso'), 'falaCalmo', 'calmo'), look: -.6, ...gesto(TU_E, ease(t, P('tu', 2) - .25, P('tu', 2) + .15)) }); S.falam.push('jesus');
    G('nicodemos', NT[0], NT[1], { e: 'perplexo', look: .8 }); } },
  { ate: ['e', 13], cena: '15 nao sabe', foco: ['nicodemos'], alt: .40, fn: (t, { a, b }) => { mostra('ter'); L = M.clima(NOITE_T, [0, 0, -1.5]); luzTer(t); panos(t, .15); luaEm(-42, 46, -110);
    camMove(t, a, b, [-1.1, 1.5, 2.45], [-1.05, 1.5, 2.25], [-.55, 1.15, -1.25], [-.55, 1.15, -1.25], 40);
    const T0 = F('sabe') + .35; G('nicodemos', NT[0], NT[1], { e: t < T0 ? 'perplexo' : 'abatido', blink: Math.abs(t - T0) < .07, look: lerp(.8, -.2, ease(t, a + .2, a + .6)), queixo: .4 * ease(t, a + .2, a + .7) }); } },
  { ate: ['o', 6], cena: '16 puxa pro essencial', foco: ['nicodemos', 'jesus'], alt: .25, fn: (t, { a, b }) => { mostra('ter'); L = M.clima(NOITE_T, [0, 0, -1.5]); luzTer(t); panos(t, .15); luaEm(-42, 46, -110);
    camMove(t, a, b, [-2.0, 1.6, 3.6], [-1.85, 1.58, 3.3], [.1, 1.15, -1.5], [.1, 1.15, -1.5], 44);
    G('jesus', JT[0], JT[1], { e: fala(t, P('puxa'), b, 'falaCalmo', 'calmo'), look: -.6, ...gesto(PALMAS_C, ease(t, P('puxa') - .15, P('puxa') + .15)) }); S.falam.push('jesus');
    const T0 = F('essencial') - .6; G('nicodemos', NT[0], NT[1], { e: t < T0 ? 'abatido' : 'serenoN', blink: Math.abs(t - T0) < .07, look: lerp(-.2, .7, ease(t, a + .2, a + .6)), queixo: .4 * (1 - ease(t, a + .2, a + .7)) }); } },
  // ——— 6. A lembrança: a serpente de bronze levantada no deserto (dourado, com moldura) ———
  { ate: ['pra', 3], cena: '17 levantado', foco: ['moises'], alt: .25, fn: (t, { a, b }) => { mostra('des'); L = M.clima(MEMO, [0, 0, -1]); moldura(true);
    camMove(t, a, b, [.3, 1.6, 6.2], [.2, 1.62, 5.9], [-.1, 1.65, -1.3], [-.1, 1.68, -1.3], 50);
    const k = ease(t, P('levantado') - .3, P('levantado') + .6); haste.rotation.set(-lerp(1.05, 0, k), 0, 0); if (k > .97) ARESTAS.din = [{ x: BASE[0], z: BASE[2], r: .07, y0: BASE[1], y1: BASE[1] + HASTE, nome: 'haste' }];
    G('moises', -.85, -.6, { e: 'firme', look: .5, ...reta(PUXA0, PUXA1, k) }, hDes(-.85, -.6)); poeCorda(S.maos.moises[1], topoHaste());
    for (const [kk, x, z, l] of [['isr1', .75, -.2, -.5], ['isr2', 1.25, -1.3, -.6]]) G(kk, x, z, { e: 'serenoN', look: l }, hDes(x, z));
    S.obj = ['serpente de bronze', [serp]]; } },
  { ate: ['deus', 4], cena: '18 quem cre', foco: ['isr1', 'isr2'], alt: .25, fn: (t, { a, b }) => { mostra('des'); L = M.clima(MEMO, [0, 0, -1]); moldura(true); haste.rotation.set(0, 0, 0);
    camMove(t, a, b, [.2, 1.45, 5.0], [.15, 1.47, 4.85], [-.2, 2.0, -1.2], [-.2, 2.0, -1.2], 50); ARESTAS.din = [{ x: BASE[0], z: BASE[2], r: .07, y0: BASE[1], y1: BASE[1] + HASTE, nome: 'haste' }];
    G('moises', -2.6, -.9, { e: 'serenoN', look: .6, cima: 0, ...PUXA1 }, hDes(-2.6, -.9)); poeCorda(S.maos.moises[1], topoHaste());
    const cr = P('cre'), up = ease(t, cr - .2, cr + .15), vi = ease(t, P('perecer') - .1, P('perecer') + .35);
    G('isr1', .45, .25, { e: t < cr ? 'tired' : vi > .5 ? 'alegre' : 'maravilha', cima: up, lean: 5 * (1 - vi), queixo: .4 * (1 - up), ...gesto(PALMAS_C, ease(t, P('vida') - .2, P('vida') + .1)) }, hDes(.45, .25));
    G('isr2', -1.0, -.3, { e: t < cr + .1 ? 'serenoN' : 'maravilha', cima: ease(t, cr - .1, cr + .25), ...gesto(PALMAS_C, ease(t, cr + .1, cr + .4)) }, hDes(-1.0, -.3));
    for (const k of ['isr1', 'isr2']) if (S.pose[k].cima >= 1) S.cima.push(k);
    glowPeito('isr1', .6 * ease(t, P('vida') - .2, P('vida') + .4), .95, 560, 'q'); S.obj = ['serpente de bronze', [serp]]; } },
  // ——— 7. "Deus amou o mundo assim: deu o seu Filho" ———
  { ate: 'deu', cena: '19 deus amou o mundo', foco: ['jesus', 'nicodemos'], alt: .25, fn: (t, { a, b }) => { mostra('ter'); L = M.clima(NOITE_T, [0, 0, -3]); luzTer(t); panos(t, .12); luaEm(-42, 46, -110);
    camMove(t, a, b, [2.6, 1.9, 2.0], [2.45, 1.95, 1.7], [-2.6, .2, -9], [-2.6, .2, -9], 50);
    const o = ease(t, P('amou') - .5, P('mundo') + .3); fachoTer.visible = true; fachoTer.material.opacity = .2 * o; brilhoCid.material.opacity = .5 * o; M.acende(2, -7, -3, -32, '#ffdca0', 90 * o, 26);
    G('jesus', JP[0], JP[1], { e: 'serenoN', look: -.4 }); G('nicodemos', NP[0], NP[1], { e: 'maravilha', look: .5 }); } },
  { ate: ['mas', 3], cena: '20 deu seu filho', foco: ['jesus'], alt: .40, fn: (t, { a, b }) => { mostra('ter'); L = M.clima(NOITE_T, [0, 0, -3]); luzTer(t); panos(t, .12); luaEm(-42, 46, -110);
    camMove(t, a, b, [JP[0] + .8, 1.5, JP[1] + 3.9], [JP[0] + .75, 1.5, JP[1] + 3.7], [JP[0], 1.25, JP[1]], [JP[0], 1.25, JP[1]], 42);
    glowPeito('jesus', .85 * ease(t, P('filho', 2) - .4, P('filho', 2) + .3), 1.25, 560, 'q');
    const cd = P('condenar'), env = ease(t, cd - .1, cd + .1) * (1 - ease(t, F('condenar') - .15, F('condenar') + .05));
    G('jesus', JP[0], JP[1], { e: 'serenoN', look: -.3, nega: 10 * Math.sin((t - cd) * 11) * env, ...gesto(LIVRE2, ease(t, P('deu') - .05, P('deu') + .25)) }); } },
  { ate: 'no', cena: '21 pra salvar', foco: ['nicodemos', 'jesus'], alt: .25, fn: (t, { a, b }) => { mostra('ter'); L = M.clima(NOITE_T, [0, 0, -3]); luzTer(t); panos(t, .12); luaEm(-42, 46, -110);
    camMove(t, a, b, [2.1, 1.6, 1.0], [1.95, 1.58, .75], [-.25, 1.15, -3.35], [-.25, 1.15, -3.35], 46);
    G('jesus', JP[0], JP[1], { e: 'serenoN', look: -.6, ...reta(LIVRE2, TU_E2, ease(t, P('salvar') - .15, P('salvar') + .15)) });
    G('nicodemos', NP[0], NP[1], { e: 'alegre', look: .6 }); } },
  { ate: ['a', 2], cena: '22 no fim', foco: ['nicodemos', 'jesus'], alt: .25, fn: (t, { a, b }) => { mostra('ter'); L = M.clima(NOITE_T, [0, 0, -3]); luzTer(t); panos(t, .12); luaEm(-42, 46, -110);
    camMove(t, a, b, [1.4, 2.2, 3.4], [1.6, 2.45, 4.0], [-.3, 1.0, -3.0], [-.3, 1.05, -3.0], 46); pertoTer['22'].visible = true;
    G('jesus', JP[0], JP[1], { e: 'serenoN', look: -.6, ...gesto(TU_E2, 1 - ease(t, a + .4, a + .7)) });
    G('nicodemos', NP[0], NP[1], { e: 'alegre', look: lerp(.6, -.4, ease(t, a + .5, a + 1.0)), queixo: .3 * ease(t, a + .5, a + 1.0) }); } },
  // ——— 8. A luz chega; muita gente prefere o escuro ———
  { cena: '23 a luz chega', foco: ['g1', 'g3'], alt: .25, fn: (t, { a, b }) => { mostra('rua'); L = M.clima(NOITE_R, [0, 0, 0]); luzRua(t); luaEm(-34, 38, -90, 1.1);
    camAt([-.05, 1.75, 6.4], [-.05, 1.2, 0], 56);
    const o = ease(t, P('luz') - .1, F('chega', 2)), LX = .55; fachoRua.visible = true; fachoRua.material.opacity = .22 * o; fachoRua.position.set(LX, hRua(LX) + 11, -.2); ARESTAS.din = [{ x: LX, z: -.2, r: .3, y0: 0, y1: 22, nome: 'coluna de luz' }];
    M.holofote([.6, 9, 1.4], [.6, hRua(.6), .2], '#ffe2a8', 260 * o, .16, .55);
    const ol = ease(t, F('chega', 2) - .2, F('chega', 2) + .2), pr = P('prefere');
    for (const [k, x, z, p] of [['g1', 1.1, .55, PALMAS_C]]) G(k, x, z, { e: ol > .5 ? 'maravilha' : 'serenoN', cima: ol, look: k === 'g1' ? -.3 : .3, ...gesto(p, ease(t, F('chega', 2), F('chega', 2) + .3)) }, hRua(x));
    if (S.pose.g1.cima >= 1) S.cima.push('g1');
    const u = clamp((t - (pr + .05)) / 1.3), x3 = lerp(-.05, -1.32, u);
    G('g3', x3, .45, { e: t < pr ? 'serenoN' : 'confuso', look: lerp(.4, -.8, ease(t, pr - .15, pr + .2)), ...(u > 0 && u < 1 ? passo(t, 7) : {}) }, hRua(x3));
    S.partida = { g3: proj(x3, 1.0, .45)[0] }; } },
]);

// ═════════ REGRAS PRÓPRIAS DA HISTÓRIA ═════════
// (1) regra 109 / guia 3D regra 4: aresta vertical do cenário (coluna, poste, pilar do arco) a menos de 2% da largura do topo de uma cabeça, ou atrás dela = ERRO
// (2) guia 3D regra 4: fonte de luz do cenário (lamparina, nicho aceso, a lua) encostada na cabeça: o centro dela a menos de 2,2 raios de cabeça do centro do rosto,
//     na tela (o contorno da cabeça com capuz ou cabelo vai até ~1,2 raio; "encostada" = menos de 1 raio de folga além dele) = ERRO
const _Rr = () => V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize();
function cabecaTela(k) { const sc = cards[k].m.scale.x, T = topoCartao(k), C = poseCartao(k, 300, 280), Rr = _Rr(), t2 = proj(T.x, T.y, T.z), c2 = proj(C.x, C.y, C.z), e2 = proj(C.x + Rr.x * .26 * sc, C.y, C.z + Rr.z * .26 * sc);
  return { T, C, t2, c2, rH: Math.abs(e2[0] - c2[0]) }; }
function bordasAresta(A, ySc) { const Rr = _Rr(), a0 = proj(A.x, A.y0, A.z), a1 = proj(A.x, A.y1, A.z); if (a0[2] >= 1 || a1[2] >= 1) return null; const lo = Math.min(a0[1], a1[1]), hi = Math.max(a0[1], a1[1]); if (ySc < lo || ySc > hi) return null;
  const y = lerp(A.y0, A.y1, (ySc - a0[1]) / (a1[1] - a0[1])), p0 = proj(A.x - Rr.x * A.r, y, A.z - Rr.z * A.r), p1 = proj(A.x + Rr.x * A.r, y, A.z + Rr.z * A.r); return [Math.min(p0[0], p1[0]), Math.max(p0[0], p1[0])]; }
function extras(res) {
  const vis = Object.keys(cards).filter(k => cards[k].m.visible), ars = [...(ARESTAS[LUGAR] || []), ...(ARESTAS.teste || []), ...(ARESTAS.din || [])], lzs = [...(LUZES[LUGAR] || [])];
  if (LUA.visible) { const d = LUA.position.distanceTo(cam.position), rr = 4.2 * LUA.scale.x / d / Math.tan(cam.fov * Math.PI / 360) * (H / W); lzs.push({ P: LUA.position, nome: 'lua', extra: rr }); }
  for (const k of vis) { const { t2, c2, rH } = cabecaTela(k); if (t2[2] >= 1) continue;
    for (const A of ars) { const e = bordasAresta(A, t2[1]); if (!e) continue; const dx = t2[0] < e[0] ? e[0] - t2[0] : t2[0] > e[1] ? t2[0] - e[1] : 0;
      if (dx < .04) res.caixas.push(`ARESTA (${A.nome}) a ${(dx / 2 * 100).toFixed(1)}% da largura do topo da cabeça de ${k} (regra 109: < 2%)`); }
    for (const Lz of lzs) { const q = proj(Lz.P.x, Lz.P.y, Lz.P.z); if (q[2] >= 1 || Math.abs(q[0]) > 1.1 || Math.abs(q[1]) > 1.1) continue; const d = Math.hypot(q[0] - c2[0], (q[1] - c2[1]) * H / W) - (Lz.extra || 0);
      if (d < 2.2 * rH) res.caixas.push(`LUZ (${Lz.nome}) encostada na cabeça de ${k} (${(d / rH).toFixed(2)} raios < 2,2)`); } } }
// casos que PRECISAM falhar (no limite): uma coluna atrás da cabeça (0) e a 1,75% da largura (0,035 em NDC); a lamparina a 2,1 raios do rosto
function testeAresta(k, gap) { const { T, t2 } = cabecaTela(k), zc = -8.9, s = (zc - cam.position.z) / (T.z - cam.position.z), x0 = cam.position.x + s * (T.x - cam.position.x);
  const A = { x: x0, z: zc, r: .34, y0: 0, y1: 5, nome: 'coluna de teste' }; if (gap) { const e = bordasAresta(A, t2[1]), hw = (e[1] - e[0]) / 2, B1 = bordasAresta({ ...A, x: x0 + 1 }, t2[1]), por = (B1[0] + B1[1]) / 2 - (e[0] + e[1]) / 2; A.x = x0 + (gap + hw) / por; }
  ARESTAS.teste = [A]; }
function testeLuz(k, f) { const sc = cards[k].m.scale.x, C = poseCartao(k, 300, 280), Rr = _Rr(); lampF.P.set(C.x + Rr.x * .26 * sc * f, C.y, C.z + Rr.z * .26 * sc * f); }
window.DBG = (t, pts) => { window.render(t); return pts.map(p => proj(...p).map(v => +v.toFixed(3))); };
window.PLANOS = desenha.lista;
// (medição, para as conferências do scratch: cabeças na tela e profundidade por raios; não mexe no quadro)
window.CABECAS = () => Object.keys(cards).filter(k => cards[k].m.visible).map(k => { const h = cabecaTela(k), p = cards[k].m.position; return { k, c: h.c2, t: h.t2, rH: h.rH, pe: proj(p.x, p.y, p.z) }; });
window.PROF = (nx = 18, ny = 32) => { const rc = new THREE.Raycaster(), objs = [], cs = Object.values(cards).map(c => c.m), out = []; scene.traverseVisible(o => { if (o.isMesh && !cs.includes(o) && o.geometry && !o.material.transparent) objs.push(o); });
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { rc.setFromCamera(new THREE.Vector2((i + .5) / nx * 2 - 1, (j + .5) / ny * 2 - 1), cam); const h = rc.intersectObjects(objs, false)[0]; out.push(h ? +h.distance.toFixed(2) : -1); } return out; };
contrato({ DUR: TL.DUR, render: desenha, extras, teste: () => {}, nuvensDoPlano: () => {},
  cita: [[P('nicodemos'), F('judeus'), ['nicodemos']], [P('jesus'), F('comum'), ['jesus']], [P('ele'), F('miuda'), ['nicodemos']], [P('rabi'), F('deus'), ['jesus', 'nicodemos']], [P('ninguem'), F('ele', 2), ['nicodemos']],
    [P('jesus', 2), F('reto'), ['jesus']], [P('nicodemos', 2), F('mae'), ['nicodemos']], [P('jesus', 3), F('explica'), ['jesus']], [P('pergunta'), F('pergunta'), ['jesus']], [P('tu', 2), F('disso'), ['nicodemos']],
    [P('ele', 3), F('essencial'), ['jesus']], [P('filho', 2), F('filho', 2), ['jesus']]] });
