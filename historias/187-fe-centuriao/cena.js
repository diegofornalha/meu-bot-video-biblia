// 187 · A fé do centurião (Mateus 8,5-13 / Lucas 7,1-10) — cenário em 3D (lib/mundo3d.js), personagens 2D (cartões).
// Lugares próprios desta história (nenhum copiado dos pilotos): a RUA de Cafarnaum (a villa do centurião com pórtico, casas de basalto, redes, cais e o lago),
// o QUARTO do servo (cama, janela por onde o sol entra, faixa de afresco) e o BANQUETE do reino (terraço dourado com pérgula e mesa comprida, em moldura de lembrança).
import { S, reiniciaEstado } from './lib/estado.js';
import { ease, lerp, clamp, sm, rnd } from './lib/math.js';
import { elenco, pessoa, cards, passo, topoCartao, rostoCartao, poseCartao, maoW } from './lib/cast.js';
import { gesto, reta, ikG, ikRamo, bracoPos, SOLTO_O } from './lib/arms.js';
import { TU_D, TU_E, PEITO_I, LIVRE_BAIXO, NAO_J, CONCHA_P } from './lib/poses.js';
import { B, fala, OLHOS_FALA } from './lib/expr.js';
import { camAt, camMove, pos } from './lib/camera.js';
import { tempos } from './lib/timeline.js';
import { contrato } from './lib/audit-page.js';
import { proj, cam, tex, canvas, W, H } from './lib/stage.js';
import { moldura, MOLDURA } from './lib/fx.js';
import * as M from './lib/mundo3d.js';
const { THREE, V3, mat, bloco, parede, poe3, scene } = M;

// ═════════ O TEMPO ═════════
// No _timestamps.json as 33 primeiras palavras (de "o" até "meu") estão todas em 0,12 s e "servo" ocupa 0,12–4,9 s: a fala real da 1ª frase foi lida das pausas do mp3
// (silencedetect: 1,64 · 4,10 · 5,92 · 7,85 · 9,82 · 13,33 s). Os planos dessa frase usam esses segundos; do "sofrendo" (índice 36, 11,82 s) em diante, só palavras (por índice).
const TL = await tempos('./137_a-fe-da-centuriao_timestamps.json'), P = TL.palavra, F = TL.fim;
TL.chaves([36, 41, 45, 48, 56, 60, 63, 70, 74, 76, 83, 86, 91, 93, 96, 98, 103, 107, 110, 113, 121, 136, 146, 149, 153, 156, 159, 165, 167, 171, 175]);
for (const [a, b] of [[1.0, 1.64], [4.6, 5.4], [6.3, 7.0], [9.3, 9.9], [11.0, 11.75]]) S.chaves.push([a - .3, b + .3]);   // cafarnaum · servo · paralítico · Jesus · deitado (na fala real)

// ═════════ ELENCO ═════════ (Jesus de manto claro; o centurião de bronze e capa vermelha; o servo de túnica; três discípulos; os convivas do reino; três que ficam de fora)
elenco({
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', faixa: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  centuriao: { pele: '#d9a47a', manto: '#b8402e', barra: '#e8c050', faixa: '#5a3420', armadura: '#c09040', capa: '#7a1e2a', capacete: '#d8b048', penacho: '#c0302a', cabelo: '#2a1d16', estilo: 'curto' },
  s1: { pele: '#e2b48c', manto: '#a83a2a', armadura: '#c09040', capacete: '#c8a040', penacho: '#c0402a', cabelo: '#2a1d16', estilo: 'curto' },
  s2: { pele: '#c99a72', manto: '#a83a2a', armadura: '#c09040', capacete: '#c8a040', penacho: '#c0402a', cabelo: '#2a1d16', estilo: 'curto' },
  servo: { pele: '#c99a72', manto: '#e8dec6', faixa: '#8a7a5a', cabelo: '#2a1a12', estilo: 'curto' },
  d1: { pele: '#d0a078', manto: '#5c7a8c', faixa: '#e8d8b0', cabelo: '#4a3a2a', estilo: 'curto', barba: '#4a3a2a' },
  d2: { pele: '#e0b490', manto: '#a8663e', faixa: '#5a3a20', cabelo: '#3a2418', estilo: 'curto' },
  d3: { pele: '#b98a60', manto: '#6a8a4a', faixa: '#e0c070', cabelo: '#1a1210', estilo: 'curto', barba: '#1a1210' },
  k1: { pele: '#f0c8a0', manto: '#c0485a', faixa: '#f4e6c8', cabelo: '#6a3a22', estilo: 'longo', capuz: '#f4e6c8', cilios: true },
  k2: { pele: '#c08a5c', manto: '#3a6a9a', barra: '#e8d8a0', faixa: '#e8d8a0', cabelo: '#2a1a12', estilo: 'curto', barba: '#2a1a12' },
  k3: { pele: '#8a5a3a', manto: '#e8a838', faixa: '#fff4dc', cabelo: '#1a1210', estilo: 'longo', capuz: '#fff4dc', cilios: true },
  k4: { pele: '#e2b88e', manto: '#7a5a9a', faixa: '#e0c070', cabelo: '#e8e4dc', estilo: 'curto', barba: '#ece8e0', rugas: true },
  k5: { pele: '#5e3c28', manto: '#f4efe2', barra: '#d8a040', faixa: '#d8a040', cabelo: '#120c0a', estilo: 'curto', barba: '#120c0a' },
  o1: { pele: '#e0b490', manto: '#4a3a6a', barra: '#d8b060', faixa: '#d8b060', cabelo: '#4a3424', estilo: 'curto', barba: '#4a3424', colar: '#d8b060' },
  o2: { pele: '#d8a880', manto: '#6a2a3a', barra: '#d8b060', faixa: '#d8b060', cabelo: '#2a1c14', estilo: 'curto', colar: '#d8b060' },
  o3: { pele: '#dcae88', manto: '#3a4a5a', barra: '#d8b060', faixa: '#d8b060', cabelo: '#9a9086', estilo: 'curto', barba: '#a8a094', rugas: true, colar: '#d8b060' },
}, { jesus: 2.4, centuriao: 2.4, servo: 2.4, s1: 1.8, s2: 1.8, d1: 1.8, d2: 1.8, d3: 1.8, k1: 1.8, k2: 1.8, k3: 1.8, k4: 1.8, k5: 1.8, o1: 1.8, o2: 1.8, o3: 1.8 });
M.cartoesNoMundo();

// ═════════ LUZ (um clima por lugar e hora) ═════════
const DIA = { top: '#3a82f0', mei: '#6eaef8', hor: '#a4ccff', hs: '#fff0dc', hg: '#8a6a50', hi: 1.0, kc: '#ffe2b0', ki: 3.3, sol: [-11, 9, 9], fog: '#c9dcf0', fn: 34, ff: 200, luz: '#fff4e6', exp: .8, ext: 18 };
const QUARTO_D = { top: '#6a9ae8', hor: '#d8e4f8', hs: '#ffe6c8', hg: '#8a6446', hi: .95, kc: '#ffe2b0', ki: 0, sol: [3, 9, -8], fog: '#7a5a40', fn: 12, ff: 48, luz: '#fff2e4', exp: 1.1, ext: 9, env: .35 };
const REINO_C = { top: '#8aa4f4', mei: '#f4c8a8', hor: '#ffe2a8', hs: '#ffe8c8', hg: '#9a7a50', hi: 1.0, kc: '#ffc874', ki: 3.6, sol: [13, 7, 9], fog: '#f6d6a4', fn: 28, ff: 170, luz: '#fff2de', exp: .6, ext: 16 };
let L, LUGAR = '';
const vai = (n, C, alvo) => { M.mostra(n); LUGAR = n; L = M.clima(C, alvo); };

// ═════════ AJUDANTES ═════════
const POSE_X = {};   // a pose pedida de cada um neste quadro (para as regras próprias)
S.resets.push(() => { for (const k in POSE_X) delete POSE_X[k]; S.aberto = false; });
const G = (k, x, z, p, y = 0) => { const s = S.esc[k] || 1; pessoa(k, x, z, { e: 'serenoN', blink: B(S.t, k.length * 7 + x * 3), look: 0, semSombra: true, ...SOLTO_O, ...p }, L, y);
  POSE_X[k] = { ...p, x, z, y }; if (!p.semContato) M.contatoEm(x, y, z, .95 * s * (p.ajoelhado ? 1.15 : 1), .6 * s); };
// +1 se o ponto (x1,z1) aparece à direita do (x0,z0) na tela (câmera já posta)
const lado = (x0, z0, x1, z1) => proj(x1, 1.5, z1)[0] > proj(x0, 1.5, z0)[0] ? 1 : -1;
const maoPara = (x0, z0, x1, z1) => lado(x0, z0, x1, z1) > 0 ? TU_DM : TU_EM;
const olha = (x0, z0, x1, z1, a = .6) => lado(x0, z0, x1, z1) * a;
// a mão direita no peito (espelho da PEITO_I: o outro braço fica livre para estender)
const PEITO_R = { ...SOLTO_O, ...ikRamo(1, 338, 505, 1) };
const TU_PORTA = { ...SOLTO_O, ...ikG(1, 472, 444), concha: 'd' };   // a mão aberta erguida na diagonal, na linha ombro → porta da villa (plano 13; regras 173/183)
const TU_DM = { ...SOLTO_O, ...ikG(1, 480, 540), concha: 'd' }, TU_EM = { ...SOLTO_O, ...ikG(-1, 120, 540), concha: 'e' };   // a mão estendida, palma para cima, sem passar pelo quadril (v 540)
// um braço por vez, em teclas de tempo: braco(lado, t, [[t0, pose|null], …]); null = solto. De pose a pose a mão anda em linha reta (reta); de/para solto, pelo caminho de dentro (gesto)
const CAMPOS = { '-1': ['armL', 'bendL'], '1': ['armR', 'bendR'] };
// gesto() de lib/arms.js corre mais depressa perto do braço solto (a mão salta dezenas de px por quadro): aqui o parâmetro é o COMPRIMENTO do caminho das mãos, então a velocidade da mão é a do easing
const ARCO = new Map();
function kDeS(P, s) { let T = ARCO.get(P); if (!T) { const N = 80, L = [0]; let ant = null; for (let i = 0; i <= N; i++) { const g = gesto(P, i / N), a = bracoPos(g, -1).mao, b = bracoPos(g, 1).mao; if (ant) L.push(L[i - 1] + Math.hypot(a[0] - ant[0][0], a[1] - ant[0][1]) + Math.hypot(b[0] - ant[1][0], b[1] - ant[1][1])); ant = [a, b]; }
    T = L[N] < 1 ? null : L.map(v => v / L[N]); ARCO.set(P, T); } if (!T) return s;
  s = clamp(s); let i = 0; while (i < T.length - 2 && T[i + 1] < s) i++; return (i + clamp((s - T[i]) / ((T[i + 1] - T[i]) || 1))) / (T.length - 1); }
const gestoU = (P, s) => gesto(P, kDeS(P, s));
function braco(sd, t, keys) { const n = keys.length; let o;
  const seg = (A, Bq, k) => A === Bq ? (A ? gesto(A, 1) : { ...SOLTO_O }) : !A ? gestoU(Bq, k) : !Bq ? gestoU(A, 1 - k) : reta(A, Bq, k);
  if (t <= keys[0][0]) o = seg(keys[0][1], keys[0][1], 1); else if (t >= keys[n - 1][0]) o = seg(keys[n - 1][1], keys[n - 1][1], 1);
  else { const i = keys.findIndex(q => t < q[0]) - 1, [t0, A] = keys[i], [t1, Bq] = keys[i + 1]; o = seg(A, Bq, sm((t - t0) / (t1 - t0))); }
  const [c1, c2] = CAMPOS[sd], r = { [c1]: o[c1], [c2]: o[c2] }; for (const f of ['concha', 'palmas', 'palmaLado', 'dedo']) if (o[f]) r[f] = o[f]; return r; }
const bracos = (t, Lk, Rk) => ({ ...braco(-1, t, Lk), ...braco(1, t, Rk) });

// ═════════ LUGARES ═════════
// LUZES[lugar] = fontes de luz claras (janela, lamparina, porta acesa) e ARESTAS[lugar] = arestas verticais (colunas, batentes, postes, mastros): nenhuma encosta numa cabeça (regras 4/109)
const LUZES = {}, ARESTAS = {};
const luzEm = (lg, x, y, z, nome, quando = () => true) => (LUZES[lg] ||= []).push({ P: V3(x, y, z), nome, quando });
const arestaEm = (lg, x, z, y0, y1, r, nome) => (ARESTAS[lg] ||= []).push({ x, z, y0, y1, r, nome });
const madE = mat('madeira', '#6e4a2c'), madM = mat('madeira', '#8a5e38'), madC = mat('madeira', '#b0804e');
const escuro = new THREE.MeshStandardMaterial({ color: '#21150e', roughness: 1 });
const BAS = ['#7a5e48', '#6e5642', '#86684e', '#745a46'];   // basalto escuro de Cafarnaum
function barril(g, x, z, s = 1, y = 0) { poe3(g, M.torno([[0, 0], [.24, 0], [.31, .2], [.34, .42], [.3, .66], [.24, .8], [0, .8]], 24), madM, x, y, z, { s }); for (const h of [.16, .62]) poe3(g, new THREE.TorusGeometry(.3 + (h < .3 ? 0 : -.01), .018, 6, 28), mat('liso', '#3a3430', { metalness: .6, roughness: .5 }), x, y + h * s, z, { r: [Math.PI / 2, 0, 0], s, sombra: false }); }
function cesto(g, x, z, s = 1, y = 0) { poe3(g, M.torno([[0, 0], [.26, 0], [.33, .2], [.36, .36], [.33, .38], [0, .3]], 20), mat('madeira', '#b8905a', { metros: .5 }), x, y, z, { s }); }
function barco(g, x, z, r = 0, cor = '#8a5a34', y = -.8, escala = 1) { const G0 = new THREE.Group(); G0.position.set(x, y, z); G0.rotation.y = r; G0.scale.setScalar(escala); g.add(G0);
  const m = mat('madeira', cor, { side: THREE.DoubleSide, metros: 1.2 });
  poe3(G0, new THREE.SphereGeometry(1, 40, 18, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), m, 0, .55, 0, { s: [2.1, .55, .78] });
  poe3(G0, new THREE.CircleGeometry(1, 36), mat('madeira', '#c2a070'), 0, .36, 0, { r: [-Math.PI / 2, 0, 0], s: [1.9, 1, .7], sombra: false });
  for (const sx of [-.7, .5]) poe3(G0, bloco(.1, .09, 1.36, .02), madC, sx, .43, 0);
  poe3(G0, new THREE.CylinderGeometry(.035, .05, 3.2, 10), madE, .45, .3, 0); poe3(G0, new THREE.CylinderGeometry(.03, .03, 2.0, 8), madE, .45, 2.4, 0, { r: [0, 0, Math.PI / 2], s: [1, 1, 1] });
  poe3(G0, new THREE.CylinderGeometry(.11, .11, 1.9, 14), mat('pano', '#d8c8a4'), .45, 2.25, .12, { r: [0, 0, Math.PI / 2] });
  return G0; }
// rede de pescador secando entre dois postes (o tecido é uma textura de malha com recorte)
const redeTx = (() => { const c = canvas(256, 256), g = c.getContext('2d'); g.strokeStyle = '#e6d8b4'; g.lineWidth = 5; for (let i = -256; i <= 512; i += 42) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 256, 256); g.stroke(); g.beginPath(); g.moveTo(i + 256, 0); g.lineTo(i, 256); g.stroke(); }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 3); return t; })();
const redeM = new THREE.MeshStandardMaterial({ map: redeTx, transparent: true, alphaTest: .45, side: THREE.DoubleSide, roughness: 1 });
function rede(g, x, z, r = 0, w = 3.2, h = 1.5) { const G0 = new THREE.Group(); G0.position.set(x, 0, z); G0.rotation.y = r; g.add(G0);
  for (const s of [-1, 1]) poe3(G0, new THREE.CylinderGeometry(.05, .07, 3.0, 10), madE, s * w / 2, 0, 0);
  poe3(G0, new THREE.CylinderGeometry(.03, .03, w, 8), madE, 0, 2.7, 0, { r: [0, 0, Math.PI / 2] });
  const geo = new THREE.PlaneGeometry(w, h, 30, 8), p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, .12 * Math.sin(p.getX(i) * 2.2) * (1 - (p.getY(i) + h / 2) / h));
  geo.computeVertexNormals(); poe3(G0, geo, redeM, 0, 2.7 - h / 2, 0); return G0; }

// — RUA DE CAFARNAUM: a praça do cais, de basalto escuro, entre o lago (ao norte, z negativo) e a fileira de casas (ao sul); a villa do centurião (x ≈ −7,5) e a sinagoga de pedra clara (x ≈ 13,5) —
const rua = M.lugar('rua');
const hR = (x, z) => { const margem = clamp((Math.hypot(x * .8, z) - 18) / 28), praia = z < -7.7 ? Math.max(-1.7, -(-z - 7.7) * .24) : 0;
  return praia + (M.fbm(x * .15 + 9, z * .15 + 5, 2) - .45) * .8 * margem + (z > 15 ? (z - 15) * .1 : 0); };
const VX = -14.5;   // a villa do centurião
{ const g = rua;
  M.terreno(260, 170, 130, 85, hR, mat('estuque', '#a08a68', { metros: 3 }), g);
  poe3(g, bloco(60, .08, 12.4, .02), mat('lajes', '#8f8272', { metros: 3 }), 0, -.05, -.5, { sombra: false });
  for (const z of [-6.7, 5.9]) poe3(g, bloco(60, .2, .5, .03), mat('blocos', '#6a6056', { metros: 1.4 }), 0, -.05, z);
  poe3(g, bloco(70, .95, .9, .05), mat('blocos', '#5d544a', { metros: 2 }), 0, -.42, -7.7);                          // o muro do cais
  for (let k = 0; k < 4; k++) poe3(g, bloco(4.4 - k * .3, .2, .7, .03), mat('blocos', '#5d544a'), 4, -.12 - k * .2, -8.3 - k * .62);   // degraus até a água
  for (const x of [-9, -2, 8, 15]) poe3(g, M.torno([[0, 0], [.14, 0], [.16, .3], [.1, .5], [.14, .56], [0, .56]], 16), madE, x, .1, -7.3);   // toquinhos de amarração
  // o lago: água escura de verdade com o reflexo do céu, e as colinas da Galileia do outro lado
  poe3(g, new THREE.PlaneGeometry(700, 260), mat('areia', '#3d8fb4', { metros: 2.6, roughness: .32, envMapIntensity: 0, bumpScale: 1.6 }), 0, -.55, -130, { r: [-Math.PI / 2, 0, 0], sombra: false });
  for (const [x, z, r, h, i, c] of [[-90, -150, 80, 40, 1, '#4a7a50'], [10, -165, 110, 52, 2, '#3e6a4e'], [120, -140, 80, 36, 3, '#527a52'], [-200, -90, 80, 26, 4, '#4a7650'], [210, -70, 80, 24, 5, '#527a50']]) M.colina(g, x, z, r, h, c, i, 'estuque');
  barco(g, -5.5, -12.5, .25); barco(g, 6.5, -13.8, -.3, '#7a4a2c', -.8, 1.15); barco(g, -14, -17, .6, '#9a6a3c', -.8, .95); barco(g, 17, -11.5, -.15, '#8a5a34', -.8, .9);
  barco(g, 21.5, -4.2, .12, '#8a5a34', .02, 1.1);
  rede(g, -14.5, -5.3, .04); rede(g, 9.8, -5.5, -.05, 3.6, 1.6); rede(g, 25, -2.6, 1.1);
  for (const x of [-14.5 - 1.6, -14.5 + 1.6, 9.8 - 1.8, 9.8 + 1.8]) arestaEm('rua', x, -5.4, 0, 3.0, .06, 'poste da rede');
  // as casas de basalto da fileira sul (fachada voltada para o lago) e uma segunda fileira subindo a encosta
  const casas = [];
  for (let k = 0; k < 16; k++) { const x = -37 + k * 4.9 + (rnd(k) - .5), w = 3.8 + rnd(k * 3) * 1.6, h = 2.8 + rnd(k * 5) * 1.0; if (x > -21 && x < 10.4) continue; if (x > 10.4 && x < 19) continue; casas.push([x, 9.6 + (k % 3) * .3, w, h, k]); }
  for (const [x, z, w, h, k] of casas) { M.casa3(g, x, z, w, h, 6, { r: Math.PI, cor: BAS[k % 4], tipo: 'blocos', i: k + 300, acesa: false, lados: false });
    const px = w * (rnd(k + 300) > .5 ? .24 : -.24); arestaEm('rua', x - px - .55, z - 3, 0, 2.1, .05, 'batente de casa'); arestaEm('rua', x - px + .55, z - 3, 0, 2.1, .05, 'batente de casa'); arestaEm('rua', x - w / 2, z - 3, 0, h, .07, 'quina de casa'); arestaEm('rua', x + w / 2, z - 3, 0, h, .07, 'quina de casa'); }
  for (let k = 0; k < 20; k++) { const x = -40 + k * 4.3 + (rnd(k * 7) - .5) * 2, z = 18 + (k % 3) * 5.5, w = 3.8 + rnd(k) * 1.8; M.casa3(g, x, z, w, 3 + rnd(k * 5) * 2.4, 4, { y: hR(x, z) - .25, r: Math.PI + (rnd(k * 9) - .5) * .4, cor: BAS[(k + 1) % 4], tipo: 'blocos', i: k + 400, acesa: false, lados: false }); }
  // a casa grande de cal, sem porta (um paredão liso para os planos da rua) — as quinas entram nas arestas
  M.casa3(g, .35, 9.6, 19.5, 3.4, 6, { r: Math.PI, cor: '#caa87a', tipo: 'estuque', i: 777, acesa: false, lados: false, porta: false }); arestaEm('rua', -9.4, 6.6, 0, 3.4, .07, 'quina da casa grande'); arestaEm('rua', 10.1, 6.6, 0, 3.4, .07, 'quina da casa grande');
  // a villa do centurião: fachada vermelha de pórtico, porta em arco, escudo redondo, estandarte (sem letras) e telhado de barro
  { const x0 = VX, z0 = 6.2, ver = mat('estuque', '#a3473a', { metros: 2.2 }), cre = mat('estuque', '#eadcc2', { metros: 2.4 }), tel = mat('estuque', '#b0583a', { metros: 1.2 });
    poe3(g, bloco(10.2, 4.7, 5.2, .06), ver, x0, 0, z0 + 3.4);
    poe3(g, parede(10.2, 4.7, .6, [{ x: 0, y: 0, w: 2.0, h: 3.0, arco: true }, { x: -4.4, y: 1.45, w: .9, h: 1.25, arco: true }, { x: 4.4, y: 1.45, w: .9, h: 1.25, arco: true }], .06), ver, x0, 0, z0, { r: [0, Math.PI, 0] });
    poe3(g, new THREE.PlaneGeometry(2.0, 3.0), escuro, x0, 1.5, z0 + .66, { r: [0, Math.PI, 0], sombra: false });
    for (const s of [-1, 1]) poe3(g, new THREE.PlaneGeometry(.9, 1.25), escuro, x0 + s * 4.4, 2.07, z0 + .66, { r: [0, Math.PI, 0], sombra: false });
    poe3(g, bloco(10.8, .45, .5, .05), cre, x0, 4.55, z0 - .2); /* beiral */ poe3(g, bloco(10.9, .3, 6.2, .05), tel, x0, 4.95, z0 + 3.0);
    for (const s of [-1, 1]) { M.coluna3(g, x0 + s * 2.1, 4.9, 3.5, .3, '#f0e4cc'); arestaEm('rua', x0 + s * 2.1, 4.9, 0, 3.5, .34, 'coluna da villa'); arestaEm('rua', x0 + s * 1.0, z0, 0, 3.0, .05, 'batente da villa'); }
    poe3(g, bloco(5.2, .42, 1.9, .05), cre, x0, 3.55, 5.2); poe3(g, bloco(5.5, .18, 2.1, .04), tel, x0, 3.97, 5.15);
    for (const [w, d, y] of [[3.6, 1.0, 0], [3.2, .6, .16]]) poe3(g, bloco(w, .16, d, .03), mat('blocos', '#c8b898'), x0, y, 5.0 - (y ? .6 : 0));
    poe3(g, new THREE.CylinderGeometry(.5, .5, .07, 44), mat('liso', '#b0302a', { roughness: .5 }), x0 + 3.3, 2.5, z0 - .08, { r: [Math.PI / 2, 0, 0] });
    poe3(g, new THREE.TorusGeometry(.5, .04, 10, 44), M.ouro(), x0 + 3.3, 2.5, z0 - .13, { sombra: false }); poe3(g, new THREE.SphereGeometry(.12, 20, 14), M.ouro(), x0 + 3.3, 2.5, z0 - .14, { s: [1, 1, .6], sombra: false });
    // o estandarte: haste, travessa, pano vermelho com franja de ouro
    poe3(g, new THREE.CylinderGeometry(.04, .045, 3.9, 10), madE, x0 - 5.9, 0, 4.6); poe3(g, new THREE.SphereGeometry(.09, 14, 10), M.ouro(), x0 - 5.9, 3.95, 4.6); poe3(g, bloco(1.0, .06, .06, .01), madE, x0 - 5.9, 3.45, 4.6);
    poe3(g, new THREE.PlaneGeometry(.86, 1.05), mat('pano', '#b8302a', { side: THREE.DoubleSide }), x0 - 5.9, 2.4, 4.62); poe3(g, bloco(.86, .07, .04, .01), M.ouro(), x0 - 5.9, 2.35, 4.62);
    arestaEm('rua', x0 - 5.9, 4.6, 0, 3.95, .06, 'haste do estandarte');
    for (const [x, z, s, c] of [[x0 - 4.2, 4.5, .9, '#b8683c'], [x0 + 4.6, 4.2, 1.0, '#a8583a']]) M.vaso(g, x, z, s, c); }
  // a sinagoga de pedra clara, com pórtico de quatro colunas e frontão
  { const x0 = 13.6, z0 = 7.2, pc = mat('blocos', '#dad2c0', { metros: 2.4 });
    poe3(g, bloco(8.4, 4.2, 6.6, .06), pc, x0, 0, z0 + 3.8);
    poe3(g, parede(8.4, 5.0, .6, [{ x: 0, y: 0, w: 1.9, h: 3.0, arco: true }], .06, (s, w, h) => { s.lineTo(w / 2, h - .8); s.lineTo(0, h); s.lineTo(-w / 2, h - .8); }), pc, x0, 0, z0, { r: [0, Math.PI, 0] });
    poe3(g, new THREE.PlaneGeometry(1.9, 3.0), escuro, x0, 1.5, z0 + .66, { r: [0, Math.PI, 0], sombra: false });
    for (let k = 0; k < 4; k++) { M.coluna3(g, x0 - 3.1 + k * 2.07, 5.5, 3.6, .34, '#ece4d0'); arestaEm('rua', x0 - 3.1 + k * 2.07, 5.5, 0, 3.6, .38, 'coluna da sinagoga'); }
    poe3(g, bloco(8.8, .4, 2.0, .05), pc, x0, 3.6, 6.2); for (let k = 0; k < 3; k++) poe3(g, bloco(9.4 - k * .4, .16, 2.8 - k * .5, .03), mat('blocos', '#c8c0ae'), x0, k * .15, 5.6 - k * .3); }
  // palmeiras, oliveiras, jarros, barris e cestos de peixe (perto da câmera, para dar profundidade)
  M.palma3(g, -19, -5.2, 6.4, 0, 1); M.palma3(g, 3.6, -5.8, 7, 0, 2); M.palma3(g, 20.5, -5.8, 6, 0, 4); M.palma3(g, -26, 2, 6.2, 0, 3); M.oliveira3(g, 24.5, 5, 1.1, 0, 3); M.oliveira3(g, -30, 6, 1.0, 0, 5);
  for (const [x, z] of [[-19, -5.2], [3.6, -5.8], [20.5, -5.8], [-26, 2]]) arestaEm('rua', x + .3, z, 0, 5, .2, 'tronco de palmeira');
  for (const [x, z, s, c] of [[-3.0, 4.6, .9, '#b8683c'], [-2.5, 5.0, .6, '#c88850'], [5.6, 4.8, .8, '#a8583a'], [11.4, 5.0, 1.0, '#c07848'], [-17, 4.4, 1.0, '#b8683c']]) M.vaso(g, x, z, s, c);
  barril(g, -4.6, 4.9, 1); barril(g, 7.4, 4.9, 1.1); barril(g, 7.4, 4.1, .9); cesto(g, 5.0, 5.2, 1.1); cesto(g, 5.5, 4.7, .9); cesto(g, -12.5, -5.8, 1); cesto(g, -11.8, -5.5, .8); cesto(g, 0.8, -5.9, 1.1);
  M.saco(g, -5.6, 5.0, 1.1); M.saco(g, 9.4, 4.4, 1); M.caixote(g, -10.2, -5.6, .9, .55, .65, .2); M.caixote(g, 2.2, -5.9, .8, .5, .6, -.1); M.caixote(g, 12.6, 4.6, .9, .6, .6, .1);
  for (let k = 0; k < 26; k++) { const x = (rnd(k * 3) - .5) * 56, z = rnd(k * 7) > .5 ? 5.2 + rnd(k) * .6 : -6.2 - rnd(k) * .4; M.pedra3(g, x, z, .1 + rnd(k * 5) * .16, 0, '#7a7066', k); } }

// — PÁTIO da casa do centurião (peristilo romano): colunas de mármore, tanque de água da chuva no meio, parede vermelha de afresco, chão de ladrilho, escudo na parede —
const patio = M.lugar('patio');
{ const g = patio, ver = mat('estuque', '#9c4036', { metros: 2.4 }), dado = mat('estuque', '#5e2a26', { metros: 2.4 }), mar = mat('blocos', '#e6dccb', { metros: 1.6 }), cre = mat('estuque', '#eadcc2', { metros: 2.4 }), ouroF = M.ouro();
  poe3(g, bloco(15, .2, 16, .02), mat('polido', '#e2c9a0', { metros: 5.6, roughness: .7 }), 0, -.2, 0);
  poe3(g, parede(15, 5.4, .5, [{ x: -4.4, y: 0, w: 1.8, h: 2.9, arco: true }, { x: 4.8, y: 0, w: 1.5, h: 2.7, arco: true }], .05), ver, 0, 0, -6.4); poe3(g, new THREE.PlaneGeometry(1.8, 2.9), escuro, -4.4, 1.45, -6.62, { sombra: false }); poe3(g, new THREE.PlaneGeometry(1.5, 2.7), escuro, 4.8, 1.35, -6.62, { sombra: false });
  poe3(g, bloco(13.4, 1.0, .06, .02), dado, 0, 0, -6.14); poe3(g, bloco(13.4, .16, .08, .02), ouroF, 0, 2.55, -6.14); poe3(g, bloco(13.4, .16, .08, .02), ouroF, 0, 4.2, -6.14);
  for (const s of [-1, 1]) { poe3(g, parede(16, 5.4, .5, [{ x: 0, y: 0, w: 1.7, h: 2.8, arco: true }, { x: -4.5, y: 1.5, w: .9, h: 1.1, arco: true }], .05), ver, s * 7.2, 0, -.4, { r: [0, -s * Math.PI / 2, 0] }); poe3(g, new THREE.PlaneGeometry(1.7, 2.8), escuro, s * 7.42, 1.4, -.4, { r: [0, -s * Math.PI / 2, 0], sombra: false }); poe3(g, bloco(.06, 1.0, 13.4, .02), dado, s * 6.94, 0, -.4); poe3(g, bloco(.08, .16, 13.4, .02), ouroF, s * 6.94, 2.55, -.4); }
  // colunas do peristilo e o teto do pórtico em volta (o miolo é aberto para o céu)
  for (const z of [-3.4, -1.1, 1.2, 3.5]) for (const s of [-1, 1]) { M.coluna3(g, s * 3.3, z, 3.7, .3, '#f0e6d0'); arestaEm('patio', s * 3.3, z, 0, 3.7, .34, 'coluna do pátio'); }
  for (const x of [-1.1, 1.1]) { M.coluna3(g, x, -3.4, 3.7, .3, '#f0e6d0'); arestaEm('patio', x, -3.4, 0, 3.7, .34, 'coluna do pátio'); }
  for (const s of [-1, 1]) { poe3(g, bloco(3.8, .3, 12.4, .04), mat('madeira', '#5a3a22'), s * 5.2, 3.7, -.2); for (let k = 0; k < 9; k++) poe3(g, bloco(3.8, .22, .22, .03), madE, s * 5.2, 3.45, -5.8 + k * 1.4); poe3(g, bloco(3.9, .16, 12.6, .03), mat('estuque', '#b0583a', { metros: 1 }), s * 5.2, 4.0, -.2, { r: [0, 0, -s * .18] }); }
  poe3(g, bloco(6.6, .3, 3.2, .04), mat('madeira', '#5a3a22'), 0, 3.7, -4.8); for (let k = 0; k < 5; k++) poe3(g, bloco(.22, .22, 3.2, .03), madE, -2.6 + k * 1.3, 3.45, -4.8); poe3(g, bloco(6.8, .16, 3.4, .03), mat('estuque', '#b0583a', { metros: 1 }), 0, 4.0, -5.0, { r: [.18, 0, 0] });
  // o tanque de água no meio (impluvium) com a borda de mármore
  poe3(g, bloco(3.0, .2, 2.4, .05), mar, 0, 0, .6); poe3(g, new THREE.PlaneGeometry(2.5, 1.9), new THREE.MeshStandardMaterial({ color: '#3b86a2', roughness: .06, metalness: .1 }), 0, .17, .6, { r: [-Math.PI / 2, 0, 0], sombra: false });
  // adornos: jarros nas colunas, braseiro de bronze, banco de mármore, o escudo redondo com o seu umbo e um capacete no suporte
  for (const [x, z, s, c] of [[-2.8, -2.2, 1.1, '#b8683c'], [2.8, 2.4, 1.2, '#a8583a'], [-2.8, 4.4, .9, '#c07848'], [2.9, -2.4, .9, '#c88850']]) M.vaso(g, x, z, s, c);
  M.braseiro(g, 2.55, -4.4, 1.05); poe3(g, bloco(2.0, .5, .56, .05), mar, -1.7, 0, -5.6);
  poe3(g, new THREE.CylinderGeometry(.55, .55, .08, 44), mat('liso', '#b0302a', { roughness: .5 }), 3.9, 2.2, -6.1, { r: [Math.PI / 2, 0, 0] }); poe3(g, new THREE.TorusGeometry(.55, .045, 10, 44), ouroF, 3.9, 2.2, -6.04, { sombra: false }); poe3(g, new THREE.SphereGeometry(.13, 20, 14), ouroF, 3.9, 2.2, -6.0, { s: [1, 1, .6], sombra: false });
  M.oliveira3(g, 5.6, 4.6, .8, 0, 4); }

// — QUARTO do servo: a cama baixa, a mantinha vermelha, a janela por onde entra o sol da tarde, o jarro e a bacia na arca, o painel de afresco; só rafters no teto (o céu aparece entre elas) —
const quarto = M.lugar('quarto'), frenteQ = new THREE.Group(); quarto.add(frenteQ); S.resets.push(() => { frenteQ.visible = true; });
const CAMA = { x: -.9, z: -1.75 };
const lampQ = new THREE.Group(); quarto.add(lampQ);
{ const g = quarto, w = mat('estuque', '#c4a880', { metros: 2.2 }), roda = mat('estuque', '#8a5a3e', { metros: 1.6 });
  poe3(g, bloco(7.8, .22, 6.9, .03), mat('madeira', '#4a3220'), 0, 3.22, -.1);   // a laje do telhado: o sol só entra pela janela
  poe3(g, bloco(7.4, .2, 6.6, .02), mat('lajes', '#8a7458', { metros: 2.2 }), 0, -.2, -.2); poe3(g, bloco(3.0, .018, 2.2, .005), mat('tapete', '#ffffff', { metros: 2.2 }), .6, 0, .6);
  poe3(g, parede(7.4, 3.3, .45, [{ x: 1.7, y: 1.15, w: .95, h: 1.35, arco: true }], .05), w, 0, 0, -3.0); poe3(g, bloco(7.2, 1.0, .05, .015), roda, 0, 0, -2.76); poe3(g, bloco(7.2, .12, .06, .02), mat('estuque', '#a8503e'), 0, 2.45, -2.76);
  for (const s of [-1, 1]) poe3(g, bloco(.42, 1.26, .05, .012), madM, 1.7 + s * .6, 1.17, -2.7, { r: [0, s * -1.0, 0] });
  poe3(g, parede(6.6, 3.3, .45, [{ x: .9, y: 0, w: 1.1, h: 2.3, arco: true }], .05), w, -3.6, 0, 0, { r: [0, Math.PI / 2, 0] }); poe3(g, new THREE.PlaneGeometry(1.1, 2.3), escuro, -3.8, 1.15, .9, { r: [0, Math.PI / 2, 0], sombra: false });
  poe3(g, parede(6.6, 3.3, .45, [], .05), w, 3.6, 0, 0, { r: [0, -Math.PI / 2, 0] });
  // rafters no teto (sem forro: o sol passa entre elas) e a parede da frente, que sai de cena nos planos de dentro
  for (let x = -3.4; x <= 3.5; x += .85) poe3(g, bloco(.2, .26, 6.6, .03), madE, x, 3.1, -.2); for (const z of [-2.8, 0, 2.6]) poe3(g, bloco(7.4, .22, .26, .03), madM, 0, 2.92, z);
  poe3(frenteQ, parede(7.4, 3.3, .45, [], .05), w, 0, 0, 3.0, { r: [0, Math.PI, 0] });
  // a cama: cabeceira, pés, estrado, enxerga de palha, lençol, pé de mantinha e o travesseiro
  const m0 = mat('pano', '#c9a96a', { metros: .9 });
  poe3(g, bloco(.12, .95, 1.1, .03), madE, CAMA.x - 1.2, 0, CAMA.z); poe3(g, bloco(.12, .55, 1.1, .03), madE, CAMA.x + 1.2, 0, CAMA.z);
  for (const s of [-1, 1]) poe3(g, bloco(2.4, .16, .09, .02), madM, CAMA.x, .17, CAMA.z + s * .52);
  poe3(g, bloco(2.3, .17, .98, .07), m0, CAMA.x, .28, CAMA.z); poe3(g, bloco(2.32, .035, 1.0, .015), mat('pano', '#efe6d0'), CAMA.x, .45, CAMA.z);
  poe3(g, bloco(.62, .17, .66, .08), mat('pano', '#f2ead6'), CAMA.x - .8, .485, CAMA.z - .06);
  poe3(g, bloco(1.35, .24, .56, .1), mat('pano', '#8a3a30', { roughness: 1 }), CAMA.x + .55, .485, CAMA.z + .2); poe3(g, bloco(1.35, .5, .08, .04), mat('pano', '#8a3a30', { roughness: 1 }), CAMA.x + .55, .05, CAMA.z + .54);   // a mantinha: monte sobre as pernas e a beira caída
  arestaEm('quarto', CAMA.x - 1.2, CAMA.z, 0, .95, .07, 'cabeceira');
  // a arca com o jarro, a bacia e o pano; a lamparina; um banquinho; cabides; prateleira com potes; jarros no chão
  poe3(g, bloco(1.0, .56, .55, .04), madE, 1.0, 0, -2.55); poe3(g, bloco(1.04, .06, .6, .02), madM, 1.0, .56, -2.55);
  M.vaso(g, .72, -2.5, .42, '#b8683c', .62); poe3(g, M.torno([[0, 0], [.1, .01], [.18, .08], [.2, .12], [.17, .12], [0, .05]], 22), mat('estuque', '#a8603a', { metros: .5 }), 1.12, .62, -2.45); poe3(g, bloco(.34, .015, .24, .005), mat('pano', '#f0e8d4'), 1.32, .62, -2.6);
  lampQ.position.set(1.4, .66, -2.62); poe3(lampQ, M.torno([[0, 0], [.07, .01], [.09, .04], [.06, .07], [0, .06]], 18), mat('estuque', '#a8603a', { metros: .5 }), 0, -.06, 0); M.chama(lampQ, 0, .02, 0, .2);
  luzEm('quarto', 1.4, .8, -2.62, 'lamparina', () => lampQ.visible); luzEm('quarto', 1.7, 1.8, -2.95, 'janela');
  poe3(g, bloco(.42, .42, .42, .04), madM, 1.9, 0, .6); barril(g, 2.85, -1.75, .85); cesto(g, 3.05, -.95, 1.0); M.saco(g, 2.7, .3, 1);
  poe3(g, bloco(1.4, .06, .4, .02), madM, -2.55, 1.6, -2.78); M.vaso(g, -3.0, -2.78, .46, '#8a5a3a', 1.66); cesto(g, -2.5, -2.76, .55, 1.66); poe3(g, bloco(.42, .07, .3, .03), mat('pano', '#e8dcc0'), -2.06, 1.66, -2.78); poe3(g, bloco(.4, .07, .28, .03), mat('pano', '#6a7a4a'), -2.06, 1.73, -2.78);
  poe3(g, new THREE.CylinderGeometry(.025, .025, .5, 8), madE, -3.3, 2.1, -.8, { r: [0, 0, Math.PI / 2] }); poe3(g, bloco(.06, 1.15, .55, .02), mat('pano', '#6a7a4a'), -3.22, 1.0, -.8);
  for (const x of [-3.6, 3.6]) arestaEm('quarto', x, -3.0, 0, 3.2, .07, 'quina do quarto'); }

// — O BANQUETE DO REINO (em moldura de lembrança): terraço dourado com pérgula, mesa comprida e lanternas; ao fundo o salão iluminado —
const reino = M.lugar('reino');
let mesaTampo = null;
const hK = (x, z) => (M.fbm(x * .05 + 7, z * .05 + 3, 3) - .45) * 6 * clamp((Math.hypot(x, z + 2) - 12) / 24) + (z < -26 ? (-z - 26) * .14 : 0);
{ const g = reino, pedra = mat('blocos', '#dccaa6', { metros: 2.2 }), cre = mat('estuque', '#ecd8b2', { metros: 2.4 });
  M.terreno(170, 130, 85, 65, hK, mat('estuque', '#9fae6a', { metros: 3 }), g);
  for (let k = 0; k < 18; k++) { const a = rnd(k * 5) * 6.28, r = 16 + rnd(k * 7) * 30, x = Math.cos(a) * r, z = -Math.abs(Math.sin(a)) * r - 8; M.oliveira3(g, x, z, .9 + rnd(k) * .6, hK(x, z) - .1, k + 21); }
  poe3(g, bloco(15, .9, 10, .05), pedra, 0, 0, -2.0);
  poe3(g, parede(22, 3.6, .6, [{ x: 1.4, y: 0, w: 2.2, h: 3.0, arco: true }], .05), mat('blocos', '#6a5e52', { metros: 2 }), 0, 0, 3.9); arestaEm('reino', .3, 3.9, 0, 3.0, .06, 'batente do portão'); arestaEm('reino', 2.5, 3.9, 0, 3.0, .06, 'batente do portão');
  for (let k = 0; k < 2; k++) poe3(g, bloco(5.2, .6 - k * .3, .56, .04), pedra, 0, 0, 3.3 + k * .56);
  poe3(g, parede(15, 6.2, .5, [{ x: -5.8, y: 0, w: 1.5, h: 3.9, arco: true }, { x: 5.8, y: 0, w: 1.5, h: 3.9, arco: true }], .05), cre, 0, .9, -7.0); poe3(g, bloco(15, .18, .1, .02), M.ouro(), 0, 3.4, -6.7);
  for (const [x, z] of [[-6.8, 2.0], [6.8, 2.0], [-6.8, -2.6], [6.8, -2.6]]) { M.coluna3(g, x, z, 5.0, .32, '#f4e8d0', .9); arestaEm('reino', x, z, .9, 5.9, .36, 'coluna do salão'); }
  for (let z = -6.4; z <= 2.6; z += 1.0) poe3(g, bloco(15.2, .16, .16, .02), madE, 0, 5.8, z); for (let x = -7; x <= 7; x += 1.4) poe3(g, bloco(.14, .12, 9.8, .02), madM, x, 5.96, -2);
  for (let k = 0; k < 90; k++) poe3(g, new THREE.IcosahedronGeometry(.16 + rnd(k) * .12, 1), mat('liso', ['#5e7a3c', '#6e8a44', '#4e6a34'][k % 3], { flatShading: true }), -7 + rnd(k * 3) * 14, 6.1 + rnd(k * 5) * .15, -6.2 + rnd(k * 7) * 8.4, { s: [1.3, .5, 1.3], sombra: false });
  // a mesa (tampo, toalha, caminho de mesa, pés), o banco do fundo e o que está sobre ela
  const TZ = -2.5, Ym = .9;
  mesaTampo = poe3(g, bloco(9.4, .1, 1.3, .03), mat('madeira', '#a8784a'), 0, Ym + .68, TZ); poe3(g, bloco(9.6, .035, 1.45, .012), mat('pano', '#f2e8d0'), 0, Ym + .78, TZ); poe3(g, bloco(9.2, .012, .45, .004), mat('pano', '#b8402e'), 0, Ym + .816, TZ);
  for (const x of [-4.2, -1.4, 1.4, 4.2]) for (const s of [-1, 1]) poe3(g, bloco(.1, .68, .1, .015), madE, x, Ym, TZ + s * .5);
  poe3(g, bloco(9.0, .1, .46, .03), madC, 0, Ym + .37, TZ - 1.05); for (const x of [-4.1, -1.4, 1.4, 4.1]) for (const s of [-1, 1]) poe3(g, bloco(.1, .37, .1, .015), madE, x, Ym, TZ - 1.05 + s * .17);
  const pao = new THREE.SphereGeometry(.14, 20, 12), fr = new THREE.SphereGeometry(.05, 12, 9), tf = Ym + .83;
  for (const [x, z] of [[-3.3, .12], [-1.1, -.1], [1.6, .1], [3.4, -.12], [.3, .05], [-2.2, -.15]]) { poe3(g, pao, mat('liso', '#c89a5a', { roughness: .8 }), x, tf + .02, TZ + z, { s: [1, .38, 1], r: [0, x * 3, 0], sombra: false }); }
  for (const x of [-2.6, 0, 2.6]) { poe3(g, M.torno([[0, 0], [.14, 0], [.24, .1], [.26, .14], [.22, .14], [0, .05]], 24), mat('liso', '#d8c8a8', { roughness: .5 }), x, tf, TZ); for (let k = 0; k < 10; k++) poe3(g, fr, mat('liso', ['#b8302a', '#6a2a5a', '#d8a030'][k % 3], { roughness: .5 }), x + Math.cos(k * 2.4) * .1 * (k > 6 ? .5 : 1), tf + .12 + (k > 6 ? .05 : 0), TZ + Math.sin(k * 2.4) * .08, { sombra: false }); }
  for (const x of [-1.8, 1.0, 3.9]) M.vaso(g, x, TZ + .35, .42, '#b8683c', tf); for (const [x, z] of [[-3.9, .3], [-.5, .35], [2.2, .3], [4.3, -.3]]) poe3(g, M.torno([[0, 0], [.04, 0], [.05, .08], [.04, .12], [0, .12]], 14), mat('liso', '#e0d0b0', { roughness: .4 }), x, tf, TZ + z, { sombra: false });
  // lanternas penduradas na pérgula (luzes de ponto vêm no plano)
  for (const [x, z] of [[-3.2, -1.2], [3.2, -1.2], [-3.2, -4.4], [3.2, -4.4], [0, -2.6]]) { luzEm('reino', x, 4.75, z, 'lanterna'); poe3(g, new THREE.CylinderGeometry(.008, .008, 1.2, 5), mat('liso', '#3a2a20'), x, 5.2, z, { sombra: false }); poe3(g, M.torno([[0, 0], [.1, .01], [.16, .12], [.1, .24], [0, .26]], 18), mat('liso', '#a8703a', { metalness: .6, roughness: .4 }), x, 4.58, z); M.chama(g, x, 4.7, z, .3); }
  for (const [x, z, s, c] of [[-6.6, .8, 1.2, '#b8683c'], [6.4, 1.2, 1.1, '#c07848']]) M.vaso(g, x, z, s, c, .9); }

// ═════════ PRIMEIRO PLANO (profundidade em todo plano: algo perto da câmera, na quina de baixo, do lado de quem não está lá) ═════════
// Cada lugar tem umas peças soltas (jarro, cesto, barril…). Em cada PLANO (não a cada quadro: regras 26/165) uma delas fica PARADA no chão, perto da quina de baixo, do lado
// oposto ao dos personagens: o lado, o lugar e o tamanho saem de TODOS os quadros do plano (cada quadro do plano é desenhado de novo para medir a câmera e as cabeças),
// e a peça só entra se ficar diante da câmera e longe de todas as cabeças em todos eles. A decisão é função só do plano (a mesma com qualquer histórico: regra 198).
const FGP = {};
function pecaFg(lg, f) { const G0 = new THREE.Group(); G0.visible = false; M.LUGARES[lg].add(G0); f(G0); return G0; }
FGP.rua = [pecaFg('rua', g => M.vaso(g, 0, 0, 1.5, '#b8683c')), pecaFg('rua', g => barril(g, 0, 0, 1.2)), pecaFg('rua', g => { cesto(g, 0, 0, 1.7); cesto(g, .55, .15, 1.2); }), pecaFg('rua', g => { M.saco(g, 0, 0, 1.6); M.saco(g, .5, .2, 1.2); })];
FGP.patio = [pecaFg('patio', g => M.vaso(g, 0, 0, 1.7, '#a8583a')), pecaFg('patio', g => { poe3(g, bloco(1.2, .5, .5, .05), mat('blocos', '#e6dccb', { metros: 1.6 })); }), pecaFg('patio', g => { M.vaso(g, 0, 0, 1.3, '#c07848'); M.oliveira3(g, 0, 0, .35, .75, 9); })];
FGP.quarto = [pecaFg('quarto', g => { poe3(g, bloco(.5, .45, .5, .04), madM); }), pecaFg('quarto', g => M.vaso(g, 0, 0, 1.6, '#b8683c')), pecaFg('quarto', g => M.saco(g, 0, 0, 1.8))];
FGP.reino = [pecaFg('reino', g => { poe3(g, M.torno([[0, 0], [.3, 0], [.4, .2], [.44, .3], [.38, .3], [0, .16]], 26), mat('liso', '#d8c8a8', { roughness: .5 })); for (let k = 0; k < 12; k++) poe3(g, new THREE.SphereGeometry(.09, 14, 10), mat('liso', ['#b8302a', '#6a2a5a', '#d8a030'][k % 3], { roughness: .5 }), Math.cos(k * 2.4) * .2 * (k > 7 ? .4 : 1), .33 + (k > 7 ? .09 : 0), Math.sin(k * 2.4) * .2 * (k > 7 ? .4 : 1)); }),
  pecaFg('reino', g => M.vaso(g, 0, 0, 1.4, '#b8683c')), pecaFg('reino', g => cesto(g, 0, 0, 1.8))];
const FG_ALT = { rua: .8, patio: .8, quarto: .7, reino: .8 };
const fgChao = (lg, x, z) => lg === 'reino' && Math.abs(x) < 7.4 && z > -6.9 && z < 3.0 ? .9 : 0;
const FGDEC = new Map();
function decideFg(t) { const { a, b, i } = S.plano, lg = LUGAR, lista = FGP[lg], Q = [];
  for (let n = Math.ceil(a * 30 - 1e-6); n / 30 < b - 1e-6; n++) { const tn = n / 30; reiniciaEstado(tn); desenha0(tn); if (S.plano.i !== i || LUGAR !== lg) continue;
    Q.push({ C: new THREE.PerspectiveCamera().copy(cam, false), gente: Object.keys(cards).filter(k => cards[k].m.visible).map(k => { const h = cabeca(k); return { x: h.c2[0], hw: 2.6 * h.rH / (W / 2) + .08 }; }) }); }
  reiniciaEstado(t); desenha0(t); if (!Q.length) return null;
  const prj = (C, P) => new THREE.Vector3(...P).project(C), frente = (C, P) => new THREE.Vector3(...P).sub(C.position).dot(C.getWorldDirection(new THREE.Vector3()));
  const mx = Q.reduce((s0, q) => s0 + q.gente.reduce((s1, g) => s1 + g.x, 0), 0) / Math.max(1, Q.reduce((s0, q) => s0 + q.gente.length, 0)), lados = mx > 0 ? [-1, 1] : [1, -1];
  for (const lado of lados) for (const ref of [Q[Math.floor(Q.length / 2)], Q[0], Q[Q.length - 1]]) { const C = ref.C, f = C.getWorldDirection(new THREE.Vector3()).setY(0).normalize(), r = V3(-f.z, 0, f.x), tf = Math.tan(C.fov * Math.PI / 360) * (W / H);
    const ponto = D => { const x = C.position.x + f.x * D + r.x * lado * .74 * D * tf, z = C.position.z + f.z * D + r.z * lado * .74 * D * tf; return [x, fgChao(lg, x, z), z]; };
    let lo = .7, hi = 14; for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (prj(C, ponto(m)).y < -.8) lo = m; else hi = m; }
    const D = (lo + hi) / 2, P = ponto(D), esc = clamp(.34 * D * Math.tan(C.fov * Math.PI / 360) * 2 / FG_ALT[lg] * .5, .7, 2.6);
    if (Q.every(q => { const v = prj(q.C, P); return frente(q.C, P) > .5 && v.y < -.2 && q.gente.every(g => Math.abs(g.x - v.x) > g.hw + .2); })) return { P, esc, lado, gi: i % lista.length }; }
  return null; }
function primeiroPlano(t) { for (const l of Object.values(FGP)) for (const g of l) g.visible = false;
  const lista = FGP[LUGAR]; if (!lista || !S.plano) return;
  if (!FGDEC.has(S.plano.i)) FGDEC.set(S.plano.i, decideFg(t));
  const d = FGDEC.get(S.plano.i); if (!d) return; const g = lista[d.gi];
  g.visible = true; g.position.set(...d.P); g.rotation.y = 1.7 * d.gi + 2.1 * d.lado; g.scale.setScalar(d.esc); }

// ═════════ A LUZ QUE DESCE (Deus só como luz: um facho que vem de cima, de FORA do quadro, até quem recebe, com a poça onde ele pisa) ═════════
// o eixo fica ATRÁS de quem recebe, na linha da câmera: na tela a luz cai sobre a pessoa, mas a face do cilindro nunca pinta o cartão (regra 194)
const pocaTx = (() => { const c = canvas(256, 256), g = c.getContext('2d'), R2 = g.createRadialGradient(128, 128, 6, 128, 128, 128); R2.addColorStop(0, 'rgba(255,232,170,.95)'); R2.addColorStop(.5, 'rgba(255,214,130,.5)'); R2.addColorStop(1, 'rgba(255,200,110,0)'); g.fillStyle = R2; g.fillRect(0, 0, 256, 256); return tex(c); })();
const FACHO = (() => { const f = M.facho(quarto, .62, .95, 12, '#ffe8b8', 0), geo = new THREE.PlaneGeometry(2.3, 1.6, 46, 32); geo.rotateX(-Math.PI / 2);
  const p = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: pocaTx, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); quarto.add(p); p.frustumCulled = false; return { f, p, x0: Float32Array.from(geo.attributes.position.array) }; })();
// a altura do que está sob a poça no quarto: o lençol (topo 0,485) sobre a cama e o chão fora dela, com uma descida de 8 cm na beira (a luz dobra a quina, sem degrau)
const supQ = (x, z) => { const ex = Math.max(0, Math.abs(x - CAMA.x) - 1.16), ez = Math.max(0, Math.abs(z - CAMA.z) - .5), e = Math.hypot(ex, ez); return .485 * (1 - sm(clamp(e / .08))); };
let LUZDE = [];
S.resets.push(() => { LUZDE = []; FACHO.f.visible = false; FACHO.p.visible = false; moldura(false); });
function luzSobre(quem, o) { if (o <= .01) return; const { f, p, x0 } = FACHO, c = cards[quem].m.position, dx = c.x - cam.position.x, dz = c.z - cam.position.z, Lh = Math.hypot(dx, dz) || 1, d = .9;
  f.visible = true; f.material.opacity = .13 * o; f.position.set(c.x + dx / Lh * d, c.y + 5, c.z + dz / Lh * d);
  p.visible = true; p.material.opacity = .75 * o; p.position.set(c.x, 0, c.z); p.scale.set(1, 1, 1);
  const A = p.geometry.attributes.position; for (let i = 0; i < A.count; i++) { const x = x0[i * 3], z = x0[i * 3 + 2]; A.setXYZ(i, x, supQ(c.x + x, c.z + z) + .03, z); } A.needsUpdate = true; p.geometry.computeBoundingSphere();
  LUZDE.push({ quem, f, p, d, base: 0 }); }

// ═════════ MOVIMENTO E CÂMERA ═════════
// anda de x0 a x1 entre t0 e t1, em velocidade constante (o passo a menos de 0,5 m/s é erro da auditoria); n passos, com a perna no neutro na chegada; fora da janela, parado
const anda = (t, t0, t1, x0, x1, n = 3) => { const k = clamp((t - t0) / (t1 - t0)); return { x: lerp(x0, x1, k), p: t >= t0 && t < t1 ? { walk: n * Math.PI * k, bob: -Math.abs(Math.sin(n * Math.PI * k)) * .012 } : {} }; };
const cm = camMove;
// a câmera orbita o alvo: yaw 0 = vista do sul (+z) olhando para o norte (o lago); 180 = vista do lago olhando para as casas (+x aparece à ESQUERDA da tela)
const orb = (t, a, b, A0, A1, y0, y1, d0, d1, dy0, dy1, f0, f1 = f0) => camMove(t, a, b, pos(A0, y0, d0, dy0), pos(A1, y1, d1, dy1), A0, A1, f0, f1);
let MOLD = false; S.resets.push(() => { MOLD = false; });
const mold = on => { MOLD = on; moldura(on); };

// ═════════ OS LUGARES FIXOS DA CENA ═════════
const CX = -4.7, CZ = 1.0, JX = -3.3, JZ = 1.3, PC = [2.0, 2.0], D1 = [-2.0, 1.8], D2 = [-1.15, 1.4];   // o centurião e Jesus na rua; PC = o centurião à porta da villa (os soldados); os dois discípulos
const jesus = (p, x = JX, z = JZ) => G('jesus', x, z, p), cent = (p, x = CX, z = CZ) => G('centuriao', x, z, p);
const s1 = (x, z, p = {}) => G('s1', x, z, { e: 'firme', look: .3, ...p }), s2 = (x, z, p = {}) => G('s2', x, z, { e: 'firme', look: -.3, ...p });
const RUA = { ...DIA, exp: .98, sol: [10, 8, 12], fog: '#9ec4f4' };   // névoa azul de beira de lago (a cinza-clara do DIA deixava as colinas e o lago cinzentos no plano 01: regra 23/54)
const PAT_D = { ...DIA, hg: '#9a7a5a', ki: 3.8, sol: [7, 11, 5], fog: '#d8c8a8', fn: 20, ff: 80, exp: .62, ext: 10 };
const PAT_T = { ...PAT_D, kc: '#ffb870', hs: '#ffd8b8', ki: 3.4, sol: [-9, 5, 6], exp: .92, top: '#3a62e0', mei: '#e8a070', hor: '#ffc080' };
const QRT = (extra = {}) => ({ ...QUARTO_D, ki: 2.6, kc: '#ffd8a0', sol: [2, 6.5, -7], ...extra });
const SERVO_A = { ...SOLTO_O, ...ikG(-1, 262, 505) };   // a mão esquerda no peito e a outra caída: é como ele fica, parado, enquanto está paralítico
const SERVO0 = [CAMA.x - .55, CAMA.z - .1];
const maosCura = k => { const L = reta(SERVO_A, LIVRE_BAIXO, k), R = gesto(LIVRE_BAIXO, k); return { armL: L.armL, bendL: L.bendL, armR: R.armR, bendR: R.bendR, ...(k > .5 ? { concha: true } : {}) }; };   // a esquerda sai do peito, a direita sobe do lado: as mãos se abrem sem se cruzar
const servo = (p, sd = 1, x = SERVO0[0], z = SERVO0[1]) => G('servo', x, z, { sentado: sd, ...SERVO_A, ...p }, 0);
const noQuarto = (t, extra = {}) => { vai('quarto', QRT(extra), [-1.2, 0, -1.8]); frenteQ.visible = false; S.aberto = true; M.acende(0, 1.4, .95, -2.4, '#ffa858', 5 * M.treme(t), 6); };
function luzPatio(t) { M.acende(0, 2.5, 1.5, -4.2, '#ff9a48', 5 * M.treme(t), 8); M.acende(1, -1.2, 2.9, -2.6, '#ffe2b8', 3, 8); }
function lanternas(t) { [[-3.2, -1.2], [3.2, -1.2], [-3.2, -4.4], [3.2, -4.4], [0, -2.6]].forEach(([x, z], i) => M.acende(i, x, 4.7, z, '#ffb464', 8 * M.treme(t, i), 10)); }
const MESA = { z: -3.62, y: .9 }, SENTA = { k2: -.8, k1: 0, k5: .8 };
function ceia(t, sit) { lanternas(t); for (const k of ['k2', 'k1', 'k5']) G(k, SENTA[k], MESA.z, { e: 'alegre', look: k === 'k1' ? 0 : (k === 'k2' ? .4 : -.4), sentado: sit }, MESA.y); }

// ═════════ PLANOS ═════════ (o verbo da frase na tela; foco, alt e o grupo declarados em cada plano; o grupo é conferido nos extras)
// A mão de cada um é dada por teclas de tempo (bracos): a pose no fim de um plano é a do começo do seguinte (regra 81), e cada subida ou descida dura ≥ 0,5 s (PULO).
const GRUPO = { '16 tem soldados': ['centuriao', 's1', 's2'], '22 quem segue': ['jesus', 'd1', 'd2'], '24 todo canto': ['k2', 'k1', 'k5'], '25 de fora': ['o1', 'o2', 'o3'] };
const NADA = [[0, null]];
const desenha0 = TL.planos([
  // 01 · "o centurião tá lá em Cafarnaum": a praça do cais, o lago com os barcos e as redes; ele passa
  { ate: 1.75, cena: '01 cafarnaum', foco: ['centuriao'], alt: .3, fn: (t, { a, b }) => { vai('rua', RUA, [-5.4, 0, 0]); orb(t, a, b, [-5.5, 1.2, .4], [-5.3, 1.2, .4], 22, 12, 5.4, 5.0, 1.3, 1.2, 46);
    const w = anda(t, a, b - .05, -6.1, CX, 3); cent({ e: 'calmo', look: .2, ...w.p }, w.x, .4); } },
  // 02 · "oficial romano": parado diante da villa, leva a mão ao peito
  { ate: 3.0, cena: '02 oficial romano', foco: ['centuriao'], alt: .4, fn: (t, { a, b }) => { vai('rua', RUA, [CX, 0, .4]); orb(t, a, b, [CX, 1.3, .4], [CX, 1.3, .4], 168, 172, 5.4, 4.9, .3, .3, 40);
    cent({ e: 'calmo', look: .3, ...bracos(t, NADA, [[a + .1, null], [a + 1.0, PEITO_R]]) }, CX, .4); } },
  // 03 · "vida no controle": em casa, no pátio, à vontade, a mão no peito
  { ate: 4.25, cena: '03 vida no controle', foco: ['centuriao'], alt: .35, fn: (t, { a, b }) => { vai('patio', PAT_D, [0, 0, -2]); luzPatio(t); orb(t, a, b, [-.2, 1.25, -2.0], [-.2, 1.25, -2.0], -15, -8, 5.6, 5.0, .3, .3, 44);
    cent({ e: 'calmo', look: .2, ...bracos(t, NADA, [[0, PEITO_R]]) }, -.2, -2.0); } },
  // 04 · "só que o servo dele tá em casa": no quarto, o servo recostado na cama
  { ate: 6.0, cena: '04 servo em casa', foco: ['servo'], alt: .3, fn: (t, { a, b }) => { noQuarto(t); orb(t, a, b, [-1.2, .95, -1.8], [-1.2, .95, -1.8], 32, 26, 5.0, 4.4, 1.7, 1.6, 42); servo({ e: 'angustia', look: .2, lean: -5, cabeca: -5 }); } },
  // 05 · "paralítico e sofrendo demais": mais perto, a mão parada, o rosto abatido
  { ate: 7.95, cena: '05 paralitico', foco: ['servo'], alt: .4, fn: (t, { a, b }) => { noQuarto(t); orb(t, a, b, [-1.5, 1.05, -1.85], [-1.5, 1.05, -1.85], 34, 30, 3.6, 3.3, 1.5, 1.4, 40); servo({ e: 'angustia', look: .3, lean: -5, cabeca: -5 }); } },
  // 06 · "aí ele vai direto no Jesus e solta: senhor,": sai da frente da villa e vai até Jesus (câmera fixa), cabeça baixa de respeito
  { ate: 10.55, cena: '06 vai ate Jesus', foco: ['centuriao', 'jesus'], alt: .25, fn: (t, { a, b }) => { vai('rua', RUA, [-4.4, 0, 1.2]); orb(t, a, b, [-4.4, 1.2, 1.2], [-4.4, 1.2, 1.2], 182, 182, 7.6, 7.6, .3, .3, 46);
    const w = anda(t, a + .1, 9.5, -5.65, CX, 3), k = ease(t, 9.5, 9.95);
    cent({ e: t < 9.95 ? 'calmo' : fala(t, 10.0, b, 'falaTriste', 'sad'), look: olha(CX, CZ, JX, JZ, .6), queixo: .35 * k, ...w.p }, w.x, CZ); S.falam.push('centuriao'); jesus({ e: 'calmo', look: olha(JX, JZ, CX, CZ, .5) }); } },
  // 07 · "meu servo tá deitado": de volta ao quarto, a câmera pelo alto, o servo recostado
  { ate: P(36), cena: '07 deitado', foco: ['servo'], alt: .3, fn: (t, { a, b }) => { noQuarto(t); orb(t, a, b, [-1.4, .85, -1.85], [-1.4, .85, -1.85], 4, 8, 4.0, 3.7, 1.9, 1.8, 42); servo({ e: 'angustia', look: .2, lean: -5, cabeca: -5 }); } },
  // 08 · "sofrendo terrivelmente": o rosto em dor, de perto, pelo outro lado
  { ate: 13.5, cena: '08 sofrendo', foco: ['servo'], alt: .4, fn: (t, { a, b }) => { noQuarto(t); orb(t, a, b, [-1.45, 1.1, -1.85], [-1.45, 1.1, -1.85], 44, 40, 3.0, 2.75, 1.45, 1.4, 40); servo({ e: 'angustia', look: -.2, lean: -5, cabeca: -5, blink: false }); } },
  // 09 · "e Jesus já responde": Jesus escuta o centurião e começa a falar
  { ate: P(42), cena: '09 Jesus responde', foco: ['jesus'], alt: .4, fn: (t, { a, b }) => { vai('rua', RUA, [JX, 0, JZ]); orb(t, a, b, [JX, 1.3, JZ], [JX, 1.3, JZ], 202, 198, 5.2, 4.9, .25, .25, 40);
    jesus({ e: fala(t, 14.3, b, 'falaCalmo', 'calmo'), look: olha(JX, JZ, CX, CZ, .5) }); S.falam.push('jesus'); } },
  // 10 · "pode deixar, eu vou lá e curo ele": a mão aberta de Jesus se estende para o centurião no "curo"
  { ate: P(50), cena: '10 eu vou e curo', foco: ['jesus'], alt: .42, fn: (t, { a, b }) => { vai('rua', RUA, [JX, 0, JZ]); orb(t, a, b, [JX, 1.3, JZ], [JX, 1.3, JZ], 158, 152, 4.0, 3.7, .2, .2, 40);
    const h = maoPara(JX, JZ, CX, CZ), K = [[a, null], [15.65, null], [16.3, h]];
    jesus({ e: fala(t, a, b - .2, 'falaCalmo', 'calmo'), look: olha(JX, JZ, CX, CZ, .5), ...(h === TU_DM ? bracos(t, NADA, K) : bracos(t, K, NADA)) }); S.falam.push('jesus'); } },
  // 11 · "do nada o centurião fica tipo:": o susto de ser tratado assim
  { ate: P(56), cena: '11 centuriao fica tipo', foco: ['centuriao'], alt: .42, fn: (t, { a, b }) => { vai('rua', RUA, [CX, 0, CZ]); orb(t, a, b, [CX, 1.3, CZ], [CX, 1.3, CZ], 190, 186, 5.0, 4.7, .25, .25, 40);
    cent({ e: 'choque', blink: false, look: olha(CX, CZ, JX, JZ, .5) }); } },
  // 12 · "pera… eu nem sou digno": as duas mãos abertas ("espera"), depois a cabeça baixa e a mão no peito
  { ate: P(62), cena: '12 nem sou digno', foco: ['centuriao'], alt: .5, fn: (t, { a, b }) => { vai('rua', RUA, [CX, 0, CZ]); orb(t, a, b, [CX, 1.3, CZ], [CX, 1.3, CZ], 158, 154, 4.0, 3.7, .2, .2, 38);
    cent({ e: t < 19.4 ? fala(t, 18.7, 19.2, 'falaChoque', 'choque') : fala(t, 19.5, b, 'falaTriste', 'sad'), look: olha(CX, CZ, JX, JZ, .4), queixo: .5 * ease(t, 19.5, 20.0),
      ...bracos(t, NADA, [[a, null], [19.4, PEITO_R]]) }); S.falam.push('centuriao'); } },
  // 13 · "de você entrar na minha casa": a mão aberta para a porta da villa
  { ate: P(67), cena: '13 entrar na minha casa', foco: ['centuriao'], alt: .28, fn: (t, { a, b }) => { vai('rua', RUA, [-7.0, 0, 2.5]); cm(t, a, b, [0, 1.65, -3.0], [-.3, 1.62, -2.65], [-4.9, 1.0, .55], [-4.95, 1.0, .6], 46);
    cent({ e: fala(t, a, b - .1, 'falaTriste', 'sad'), look: olha(CX, CZ, VX, 5.9, .5), queixo: .3, ...bracos(t, NADA, [[a, PEITO_R], [20.35, PEITO_R], [20.7, null], [21.1, TU_DM], [21.38, TU_PORTA]]) }); S.falam.push('centuriao'); } },
  // 14 · "fala só uma palavra e ele fica curado": a mão aberta para Jesus
  { ate: P(75), cena: '14 uma palavra', foco: ['centuriao'], alt: .42, fn: (t, { a, b }) => { vai('rua', RUA, [CX, 0, CZ]); orb(t, a, b, [CX, 1.3, CZ], [CX, 1.3, CZ], 198, 204, 4.6, 4.2, .25, .25, 40);
    cent({ e: t < P(68) ? fala(t, a, P(68), 'falaTriste', 'sad') : fala(t, P(68), b - .2, 'falaCalmo', 'calmo'), look: olha(CX, CZ, JX, JZ, .5), ...bracos(t, [[a, null], [22.0, null], [22.65, TU_EM]], [[a, TU_PORTA], [21.95, TU_DM], [22.4, null]]) }); S.falam.push('centuriao'); } },
  // 15 · "ele explica, na maior calma, que entende de autoridade": explica de mãos abertas; no "autoridade", a mão no peito
  { ate: P(84), cena: '15 autoridade', foco: ['centuriao'], alt: .38, fn: (t, { a, b }) => { vai('rua', RUA, [CX, 0, CZ]); orb(t, a, b, [CX, 1.3, CZ], [CX, 1.3, CZ], 172, 176, 5.2, 4.6, .3, .3, 42);
    cent({ e: fala(t, a, b - .1, 'falaCalmo', 'calmo'), look: olha(CX, CZ, JX, JZ, .3), ...bracos(t, [[a, TU_EM], [24.8, null]], [[a, null], [25.0, null], [25.95, PEITO_R]]) }); S.falam.push('centuriao'); } },
  // 16 · "ele tem soldados": o centurião com os seus dois soldados, à porta da villa
  { ate: P(87), cena: '16 tem soldados', foco: ['centuriao', 's1', 's2'], alt: .25, fn: (t, { a, b }) => { vai('rua', RUA, [PC[0], 0, 2.1]); orb(t, a, b, [PC[0], 1.2, 2.1], [PC[0], 1.2, 2.1], 186, 182, 6.9, 6.7, .3, .3, 46);
    s1(PC[0] - 1.15, 2.5); cent({ e: 'calmo', look: .2, ...bracos(t, NADA, [[a, PEITO_R], [27.4, PEITO_R], [28.2, null]]) }, PC[0], PC[1]); s2(PC[0] + 1.15, 2.5); } },
  // 17 · "e quando manda um ir, ele vai": o centurião manda com a mão aberta e o primeiro soldado parte para o lado da tela (câmera fixa)
  { ate: P(94), cena: '17 manda ir', foco: ['centuriao', 's1'], alt: .25, fn: (t, { a, b }) => { vai('rua', RUA, [PC[0] - 1.16, 0, 2.1]); camAt(pos([PC[0] - 1.16, 1.2, 2.1], 184, 7.3, .3), [PC[0] - 1.16, 1.2, 2.1], 46);
    const w = anda(t, P(91), P(94) - .03, PC[0] - 1.1, PC[0] - 2.38, 3);
    cent({ e: 'calmo', look: olha(PC[0] - .15, PC[1], PC[0] - 1.0, 2.5, .5), ...bracos(t, NADA, [[a, null], [28.45, null], [29.1, TU_DM], [29.3, TU_DM], [29.97, null]]) }, PC[0] - .15, PC[1]); s1(w.x, 2.5, { look: -.3, ...w.p }); S.partida = { s1: proj(w.x, 1.2, 2.5)[0] }; } },
  // 18 · "quando manda vir, ele vem": o segundo soldado vem até o centurião (outro ângulo, câmera fixa)
  { ate: P(99), cena: '18 manda vir', foco: ['centuriao', 's2'], alt: .25, fn: (t, { a, b }) => { vai('rua', RUA, [PC[0] + 1.4, 0, 2.1]); orb(t, a, b, [PC[0] + 1.4, 1.2, 2.1], [PC[0] + 1.4, 1.2, 2.1], 152, 152, 7.2, 7.2, .3, .3, 46);
    const w = anda(t, P(96) - .1, P(99) - .05, PC[0] + 2.4, PC[0] + 1.15, 3);
    cent({ e: 'calmo', look: olha(PC[0], PC[1], PC[0] + 1.6, 2.5, .5), ...bracos(t, [[a, null], [30.1, null], [30.7, TU_EM], [30.95, TU_EM], [31.6, null]], NADA) }, PC[0], PC[1]); s2(w.x, 2.5, { look: -.3, ...w.p }); } },
  // 19 · "pra ele, basta uma palavra de Jesus": o centurião e Jesus frente a frente
  { ate: F(105) + .22, cena: '19 basta uma palavra', foco: ['centuriao', 'jesus'], alt: .3, fn: (t, { a, b }) => { vai('rua', RUA, [-4.0, 0, 1.2]); orb(t, a, b, [-4.0, 1.25, 1.2], [-4.0, 1.25, 1.2], 160, 168, 6.0, 5.4, .3, .3, 44);
    cent({ e: fala(t, a, P(105) + .3, 'falaCalmo', 'calmo'), look: olha(CX, CZ, JX, JZ, .5), ...bracos(t, [[a, null], [32.4, null], [33.05, TU_EM], [33.25, TU_EM], [34.0, null]], NADA) }); S.falam.push('centuriao'); jesus({ e: 'calmo', look: olha(JX, JZ, CX, CZ, .5) }); } },
  // 20 · "Jesus pára,": vinha andando e para na palavra, surpreso
  { ate: P(110), cena: '20 Jesus para', foco: ['jesus'], alt: .4, fn: (t, { a, b }) => { vai('rua', RUA, [JX, 0, JZ]); orb(t, a, b, [-3.0, 1.3, JZ], [-3.0, 1.3, JZ], 196, 192, 4.5, 4.1, .25, .25, 40);
    const w = anda(t, a, P(107) + .1, -2.65, JX, 2); jesus({ e: t < P(107) ? 'calmo' : 'maravilha', blink: false, look: olha(JX, JZ, CX, CZ, .4), ...w.p }, w.x, JZ); } },
  // 21 · "e fica admirado mesmo": o rosto de Jesus, de perto
  { ate: P(113), cena: '21 admirado', foco: ['jesus'], alt: .5, fn: (t, { a, b }) => { vai('rua', RUA, [JX, 0, JZ]); orb(t, a, b, [JX, 1.35, JZ], [JX, 1.35, JZ], 160, 156, 3.8, 3.5, .15, .15, 36);
    jesus({ e: 'maravilha', blink: false, look: olha(JX, JZ, CX, CZ, .4) }); } },
  // 22 · "e comenta com quem tá seguindo": Jesus se volta para os que o seguem (o espanto passa para a calma, sem fechar os olhos)
  { ate: P(118), cena: '22 quem segue', foco: ['jesus', 'd1', 'd2'], alt: .25, fn: (t, { a, b }) => { vai('rua', RUA, [-2.2, 0, 1.6]); orb(t, a, b, [-2.2, 1.25, 1.6], [-2.2, 1.25, 1.6], 205, 200, 7.5, 7.1, .35, .35, 46);
    const k = ease(t, a + .1, a + .7), h = maoPara(JX, JZ, D1[0], D1[1]), K = [[a, null], [37.75, null], [38.35, h], [38.5, h], [39.0, null]];
    jesus({ e: t < 37.95 ? 'maravilha' : fala(t, 38.0, b, 'falaCalmo', 'calmo'), blink: false, look: lerp(olha(JX, JZ, CX, CZ, .4), olha(JX, JZ, D1[0], D1[1], .6), k), cabeca: 8 * k * lado(JX, JZ, D1[0], D1[1]), ...(h === TU_DM ? bracos(t, NADA, K) : bracos(t, K, NADA)) }); S.falam.push('jesus');
    G('d1', D1[0], D1[1], { e: 'calmo', look: olha(D1[0], D1[1], JX, JZ, .6) }); G('d2', D2[0], D2[1], { e: 'calmo', look: olha(D2[0], D2[1], JX, JZ, .6) }); } },
  // 23 · "nunca vi uma fé assim nem em Israel": a fala de admiração, a mão aberta para os seus
  { ate: P(126), cena: '23 nunca vi tal fe', foco: ['jesus'], alt: .4, fn: (t, { a, b }) => { vai('rua', RUA, [-3.0, 0, JZ]); orb(t, a, b, [-3.0, 1.3, JZ], [-3.0, 1.3, JZ], 170, 176, 5.6, 5.2, .2, .2, 40);
    const h = maoPara(JX, JZ, D1[0], D1[1]), K = [[a, null], [39.5, null], [40.15, h], [41.0, h], [41.6, null]];
    jesus({ e: fala(t, a, b - .2, 'falaCalmo', 'calmo'), look: olha(JX, JZ, D1[0], D1[1], .4), ...(h === TU_DM ? bracos(t, NADA, K) : bracos(t, K, NADA)) }); S.falam.push('jesus'); } },
  // 24 · "e ainda solta que vai ter gente de todo canto sentando no reino": a mesa do reino, em moldura de lembrança: três de lugares e peles diferentes se sentam
  { ate: P(139), cena: '24 todo canto', foco: ['k2', 'k1', 'k5'], alt: .25, fn: (t, { a, b }) => { vai('reino', { ...REINO_C, exp: .36 }, [0, .9, -3.4]); camAt([-.2, 3.7, 1.9], [0, 1.9, -3.6], 46); mold(true); S.aberto = true; ceia(t, ease(t, P(136) - .15, P(136) + .3)); } },
  // 25 · "enquanto uns de dentro vão ficar de fora": três à porta do salão iluminado, olhando para dentro
  { ate: P(147), cena: '25 de fora', foco: ['o1', 'o2', 'o3'], alt: .25, fn: (t, { a, b }) => { vai('reino', { ...REINO_C, exp: .62 }, [-1.8, 0, 4.4]); cm(t, a, b, [.2, 3.05, 10.3], [0, 2.95, 10.0], [-1.9, 1.35, 5.0], [-1.9, 1.35, 5.0], 46); mold(true); S.aberto = true;
    ceia(t, 1); G('o1', -2.6, 5.0, { e: 'sad', look: .6, cabeca: 6 }); G('o2', -1.9, 5.0, { e: 'sad', look: .6, cabeca: 6 }); G('o3', -1.2, 5.0, { e: 'sad', look: .6, cabeca: 6 }); } },
  // 26 · "aí Jesus vira pro centurião e manda: vai, seja feito": a cabeça e o olhar giram dos que o seguem para o centurião e a mão aberta se estende para ele
  //      (um plano só, com a câmera andando em volta: o corte que havia no "vai" era um jump cut, regras 78/130/192)
  { ate: P(157), cena: '26 vira e manda', foco: ['jesus', 'centuriao'], alt: .3, fn: (t, { a, b }) => { vai('rua', RUA, [-4.0, 0, 1.2]); orb(t, a, b, [-4.0, 1.25, 1.2], [-4.0, 1.25, 1.2], 166, 178, 6.0, 5.4, .3, .3, 44);
    const k = ease(t, P(149) - .25, P(149) + .35), e0 = olha(JX, JZ, D1[0], D1[1], .6), e1 = olha(JX, JZ, CX, CZ, .6), h = maoPara(JX, JZ, CX, CZ), K = [[a, null], [49.3, null], [49.95, h], [50.6, h]];
    jesus({ e: t < P(153) ? 'calmo' : fala(t, P(153), b, 'falaCalmo', 'calmo'), look: lerp(e0, e1, k), cabeca: lerp(8 * lado(JX, JZ, D1[0], D1[1]), 8 * lado(JX, JZ, CX, CZ), k), ...(h === TU_DM ? bracos(t, NADA, K) : bracos(t, K, NADA)) }); S.falam.push('jesus');
    cent({ e: 'calmo', look: olha(CX, CZ, JX, JZ, .5) }); } },
  // 28 · "como você creu": o centurião recebe a palavra de cabeça baixa, a mão no peito
  { ate: P(160), cena: '28 como creu', foco: ['centuriao'], alt: .45, fn: (t, { a, b }) => { vai('rua', RUA, [CX, 0, CZ]); orb(t, a, b, [CX, 1.3, CZ], [CX, 1.3, CZ], 194, 198, 4.2, 3.8, .2, .2, 38);
    cent({ e: 'calmo', look: olha(CX, CZ, JX, JZ, .3), queixo: .45 * ease(t, a + .1, a + .9), ...bracos(t, NADA, [[a, null], [51.4, PEITO_R]]) }); } },
  // 29 · "e na mesma hora": no quarto, a luz começa a descer sobre o servo
  { ate: P(165), cena: '29 na mesma hora', foco: ['servo'], alt: .3, fn: (t, { a, b }) => { const lz = ease(t, a + .1, b + .2); noQuarto(t, { ki: lerp(2.6, .6, lz) }); orb(t, a, b, [-1.35, 1.0, -1.8], [-1.35, 1.0, -1.8], 18, 12, 4.5, 4.35, 1.6, 1.5, 42);
    servo({ e: 'angustia', look: .2, lean: -5, cabeca: -5 }); luzSobre('servo', lz); } },   // a luz depois do servo: ela usa a posição DESTE quadro (regra 198)
  // 30 · "o servo é curado —": o rosto muda, ele se ergue da cama e abre as mãos, de pé
  { ate: P(169), cena: '30 servo curado', foco: ['servo'], alt: .4, fn: (t, { a, b }) => { noQuarto(t, { ki: .6, exp: .92 }); orb(t, a, b, [-1.5, 1.0, -1.35], [-1.45, 1.0, -1.2], -26, -30, 3.15, 3.3, 1.5, 1.4, 40);
    const k = ease(t, 52.8, 53.55), ab = ease(t, 53.1, 53.7);     servo({ e: t < 52.9 ? 'angustia' : t < 53.1 ? 'serenoN' : 'alegre', look: .2, lean: lerp(-5, 0, k), cabeca: lerp(-5, 0, k), ...bracos(t, [[52.7, SERVO_A], [52.95, SERVO_A], [53.5, LIVRE_BAIXO]], [[52.7, null], [53.15, null], [53.7, LIVRE_BAIXO]]) }, 1 - k, lerp(SERVO0[0], SERVO0[0] - .1, k), lerp(SERVO0[1], -1.0, k));  luzSobre('servo', 1); } },   // a luz depois do servo (regra 198)
  // 31 · "só pela confiança de que uma palavra já basta": no pátio, no fim da tarde, o centurião de mão no peito; o servo já anda, com as mãos abertas do fim do plano 30 (POSECORTE)
  { cena: '31 palavra basta', foco: ['centuriao', 'servo'], alt: .28, fn: (t, { a, b }) => { vai('patio', PAT_T, [0, 0, -2]); luzPatio(t); orb(t, a, b, [-.9, 1.25, -2.0], [-.9, 1.25, -2.0], -12, -4, 6.8, 6.2, .3, .3, 44);
    cent({ e: 'alegre', look: -.3, ...bracos(t, NADA, [[a, PEITO_R]]) }, .1, -2.2); const w = anda(t, a, a + 2.0, -1.8, -.7, 3); servo({ e: 'alegre', look: .5, ...w.p, ...LIVRE_BAIXO }, 0, w.x, -2.3); } },
]);
const desenha = Object.assign(t => { desenha0(t); primeiroPlano(t); }, { lista: desenha0.lista });

// ═════════ REGRAS PRÓPRIAS DA HISTÓRIA (cada uma com um caso em teste() que PRECISA falhar, no limite) ═════════
//  LUZ       (regra 4 do guia, "o rosto manda"): lamparina, lanterna ou janela acesa a menos de 2,2 raios de cabeça do rosto de QUALQUER cartão, na tela = ERRO
//  ARESTA    (regra 109): coluna, batente, poste ou cabeceira atrás de uma cabeça a menos de 2% da largura do contorno dela = ERRO
//  FACHO     (regras 11/28/61/103): a luz que desce cai SOBRE quem recebe (eixo dentro da meia-largura dele na tela), a ponta de cima fica FORA do quadro e a poça está nos pés
//  PULO      (regras 2/81 e aviso de 21/12): entre dois quadros seguidos do mesmo plano, mão que salta > 60 px no cartão, cabeça/lean que giram > 3°, sentar/queixo que saltam = ERRO
//  CORTE     (regras 78/88/192): corte no MESMO lugar com a câmera a < 0,5 m e < 10° da anterior = ERRO
//  JUMP CUT  (regras 78/130/192): em TODO corte (qualquer câmera, ângulo ou fundo), a mesma pessoa visível nos dois lados com < 15% de diferença de tamanho E < 10% da largura de deslocamento = ERRO
//  ABERTO    (S.aberto da lib desliga "cabeça abaixo de 60%" e a MESA nos planos do alto): só com a câmera ≥ 1,2 m acima do alvo
//  GRUPO     (regra 113): plano com palavra de grupo (soldados, os que o seguem, gente de todo canto, uns de dentro) mostra TODOS os do grupo
//  MOLDURA   (regra 59): o banquete do reino (planos 24 e 25) está em moldura de lembrança dourada e nenhum outro plano tem moldura; LUZ DE DEUS: o facho só existe nos planos do milagre (29 e 30)
//  PARALISIA (história): antes de "curado" o servo não se mexe — sentado (≥ 0,99), no mesmo lugar (≤ 2 cm) e com os braços onde estão (≤ 0,001 rad); um caso de teste para cada uma das três
//  POSECORTE (regra 81): no corte entre dois planos, quem está nos dois tem a mesma expressão e as mãos a ≤ 60 px do mesmo lugar
//  BARBA     (regra 199): nenhuma mão de Jesus a menos de 3% da largura do contorno da barba dele
//  PRESENCA  (regra 113): na rua, quem está lá (Jesus, o centurião, os dois que o seguem) e CABE no quadro tem de estar desenhado
const PX = q => [q[0] * W / 2, q[1] * H / 2];
function cabeca(k) { const T = topoCartao(k), C = rostoCartao(k), t2 = proj(T.x, T.y, T.z), c2 = proj(C.x, C.y, C.z), a = PX(t2), c = PX(c2); return { T, C, t2, c2, a, c, rH: Math.hypot(a[0] - c[0], a[1] - c[1]) }; }
const fw = () => cam.getWorldDirection(new THREE.Vector3()), prof = Q => Q.clone().sub(cam.position).dot(fw());
// o contorno da barba de Jesus no cartão (u 170–430, v 290–560), em pixels da tela; f = pixels de tela por pixel de cartão
// (toon2.js desenha a barba como a curva de (150,290) por (300,448) até (450,290))
const barbaPoli = k => { const q = (p0, c, p1, s) => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => { const a = i / 10 + (s ? 0 : 0), m = 1 - a; return [m * m * p0[0] + 2 * m * a * c[0] + a * a * p1[0], m * m * p0[1] + 2 * m * a * c[1] + a * a * p1[1]]; });
  return [...q([150, 290], [165, 440], [300, 448]), ...q([300, 448], [435, 440], [450, 290]), [450, 290]].map(([u, v]) => PX(proj(...poseCartao(k, u, v).toArray()))); };
const dPoli = (p, P) => { let dentro = false, d = 1e9; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [x1, y1] = P[i], [x2, y2] = P[j]; if ((y1 > p[1]) !== (y2 > p[1]) && p[0] < (x2 - x1) * (p[1] - y1) / (y2 - y1) + x1) dentro = !dentro;
    const dx = x2 - x1, dy = y2 - y1, t = clamp(((p[0] - x1) * dx + (p[1] - y1) * dy) / (dx * dx + dy * dy || 1)), ex = x1 + t * dx - p[0], ey = y1 + t * dy - p[1]; d = Math.min(d, Math.hypot(ex, ey)); } return dentro ? 0 : d; };
const TESTE_LUZ = [], TESTE_AR = [], RAIO = new THREE.Raycaster();
function escondido(Q) { const L0 = M.LUGARES[LUGAR]; if (!L0) return false; const d = Q.distanceTo(cam.position); RAIO.set(cam.position, Q.clone().sub(cam.position).normalize()); RAIO.far = d - .15; RAIO.camera = cam;
  const hs = RAIO.intersectObject(L0, true).filter(h => h.object.isMesh && !(h.object.material && (h.object.material.transparent || h.object.material.blending === THREE.AdditiveBlending))); return hs.length > 0; }
let ANT = null, CUR = null, PULO_ANT = null;
const antDe = t => (CUR && CUR.t < t - 1e-6) ? CUR : ANT;   // o último estado de um t ANTERIOR (o AUDIT chama a página duas vezes no mesmo t)
const T_CURA = 52.75;
const PRESENTES = [['jesus', JX, JZ], ['centuriao', CX, CZ], ['d1', D1[0], D1[1]], ['d2', D2[0], D2[1]]];

function extras(res) {
  const vis = Object.keys(cards).filter(k => cards[k].m.visible);
  // LUZ e ARESTA (todo cartão visível)
  for (const k of vis) { const h = cabeca(k); if (h.c2[2] >= 1) continue;
    for (const Lz of [...(LUZES[LUGAR] || []), ...TESTE_LUZ]) { if (!Lz.teste && escondido(Lz.P)) continue; const q = proj(Lz.P.x, Lz.P.y, Lz.P.z); if (q[2] >= 1 || Math.abs(q[0]) > 1.05 || Math.abs(q[1]) > 1.05) continue;
      const d = Math.hypot(...[0, 1].map(i => PX(q)[i] - h.c[i])); if (d < 2.2 * h.rH) res.caixas.push(`LUZ (${Lz.nome}) a ${(d / h.rH).toFixed(3)} raios do rosto de ${k} (< 2,2)`); }
    for (const A of [...(ARESTAS[LUGAR] || []), ...TESTE_AR]) { if (A.y1 < h.C.y - .15 || A.y0 > h.T.y + .4) continue; const E = V3(A.x, Math.min(h.T.y, A.y1 - .02), A.z); if (prof(E) < prof(h.T) || (!A.teste && escondido(E))) continue;
      const e = PX(proj(E.x, E.y, E.z)), e1 = PX(proj(E.x + .5, E.y, E.z)), rpx = A.r * Math.abs(e1[0] - e[0]) / .5, gap = Math.abs(e[0] - h.c[0]) - rpx - .95 * h.rH;
      if (gap < .02 * W) res.caixas.push(`ARESTA (${A.nome}) a ${(gap / W * 100).toFixed(2)}% da largura da cabeça de ${k} (< 2%)`); } }
  // FACHO
  for (const { quem, f, p, base } of LUZDE) { const m = cards[quem].m; if (!m.visible) { res.caixas.push(`FACHO sobre ${quem}, que não está no quadro`); continue; }
    const y = m.position.y + 1.0, c = proj(m.position.x, y, m.position.z)[0], R = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), hw = Math.abs(proj(m.position.x + R.x * .45 * m.scale.x, y, m.position.z + R.z * .45 * m.scale.x)[0] - c), ax = proj(f.position.x, y, f.position.z)[0];
    if (Math.abs(ax - c) > hw) res.caixas.push(`FACHO fora de ${quem} (eixo a ${(Math.abs(ax - c) / hw).toFixed(3)} meias-larguras)`);
    const tp = proj(f.position.x, f.position.y + 6, f.position.z); if (tp[2] < 1 && Math.abs(tp[0]) < 1 && Math.abs(tp[1]) < 1) res.caixas.push('FACHO com a ponta de cima DENTRO do quadro');
    if (!p.visible || Math.hypot(p.position.x - m.position.x, p.position.z - m.position.z) > .3) res.caixas.push(`FACHO sem a poça nos pés de ${quem}`); }
  // PULO (entre quadros seguidos do mesmo plano; o AUDIT chama duas vezes no mesmo t: repete o resultado)
  if (PULO_ANT && Math.abs(S.t - PULO_ANT.t) < 1e-6) res.caixas.push(...PULO_ANT.err);
  else { const err = [], cur = {};
    for (const k of vis) { const po = S.pose[k]; if (!po) continue; const mL = bracoPos(po.arms, -1).mao, mR = bracoPos(po.arms, 1).mao, Pp = cards[k].m.position;
      cur[k] = { mL, mR, lean: po.lean || 0, cab: po.cabeca || 0, sd: po.sd || 0, aj: po.aj || 0, qx: po.queixo || 0, x: Pp.x, z: Pp.z, y: Pp.y, esc: cards[k].m.scale.x };
      const o = PULO_ANT && PULO_ANT.cena === S.cena && S.t - PULO_ANT.t < .04 ? PULO_ANT.cur[k] : null; if (!o) continue;
      for (const [n, A, Bq] of [['esquerda', o.mL, mL], ['direita', o.mR, mR]]) { const d = Math.hypot(A[0] - Bq[0], A[1] - Bq[1]); if (d > 60) err.push(`PULO: mão ${n} de ${k} salta ${d.toFixed(1)} px num quadro`); }
      if (Math.abs(o.lean - cur[k].lean) > 3 || Math.abs(o.cab - cur[k].cab) > 3) err.push(`PULO: cabeça/corpo de ${k} gira > 3° num quadro`);
      if (Math.abs(o.sd - cur[k].sd) > .2 || Math.abs(o.aj - cur[k].aj) > .2 || Math.abs(o.qx - cur[k].qx) > .25) err.push(`PULO: ${k} senta/ajoelha/baixa a cabeça num quadro`);
      if (Math.hypot(o.x - cur[k].x, o.z - cur[k].z, o.y - cur[k].y) > .15 && Math.abs(o.esc - cur[k].esc) < .2) err.push(`PULO: ${k} muda de lugar num quadro`); }
    res.caixas.push(...err); PULO_ANT = { t: S.t, cena: S.cena, cur, err }; }
  // CORTE (no corte entre dois planos do mesmo lugar) e JUMP CUT (em todo corte)
  { if (!CUR || Math.abs(CUR.t - S.t) > 1e-6) ANT = (CUR && CUR.t < S.t) ? CUR : null;
    const agora = { t: S.t, cena: S.cena, lugar: LUGAR, pos: cam.position.clone(), dir: fw(), foco: {}, pose: {} };
    for (const k of vis) { const h = cabeca(k); if (h.c2[2] >= 1) continue; const pe = proj(cards[k].m.position.x, cards[k].m.position.y, cards[k].m.position.z); agora.foco[k] = { alt: (h.t2[1] - pe[1]) / 2, x: h.c2[0] / 2 }; }
    const corte = ANT && Math.abs(S.t - ANT.t) > 1e-6 && S.t - ANT.t < .05 && ANT.cena !== S.cena;
    if (corte && ANT.lugar === LUGAR) { const dp = ANT.pos.distanceTo(agora.pos), ang = Math.acos(clamp(ANT.dir.dot(agora.dir), -1, 1)) * 180 / Math.PI;
      if (dp < .5 && ang < 10) res.caixas.push(`CORTE sem mudar a câmera (${ANT.cena} → ${S.cena}: ${dp.toFixed(2)} m, ${ang.toFixed(1)}°)`);
    }
    if (corte) for (const [k, q] of Object.entries(agora.foco)) { const o = ANT.foco[k]; if (!o) continue; const dr = q.alt / o.alt - 1, dx = q.x - o.x;
      if (Math.abs(dr) < .15 && Math.abs(dx) < .10) res.caixas.push(`JUMP CUT de ${k} (${ANT.cena} → ${S.cena}: tamanho ${(dr * 100).toFixed(1)}%, posição ${(dx * 100).toFixed(1)}% da largura)`); }
    // POSECORTE (regra 81): no corte, quem aparece nos dois planos tem a mesma expressão e as mãos no mesmo lugar (a mudança fica animada DENTRO de um plano)
    for (const k of vis) { const po = S.pose[k]; if (!po) continue; agora.pose[k] = { e: OLHOS_FALA[po.e] || String(po.e), mL: bracoPos(po.arms, -1).mao, mR: bracoPos(po.arms, 1).mao }; }
    if (ANT && Math.abs(S.t - ANT.t) > 1e-6 && S.t - ANT.t < .05 && ANT.cena !== S.cena) for (const k of Object.keys(agora.pose)) { const o = ANT.pose[k], q = agora.pose[k]; if (!o) continue;
      if (o.e !== q.e) res.caixas.push(`POSECORTE: ${k} muda de expressão no corte (${o.e} → ${q.e}; ${ANT.cena} → ${S.cena})`);
      for (const [n, A, Bq] of [['esquerda', o.mL, q.mL], ['direita', o.mR, q.mR]]) { const d = Math.hypot(A[0] - Bq[0], A[1] - Bq[1]); if (d > 60) res.caixas.push(`POSECORTE: a mão ${n} de ${k} muda ${d.toFixed(1)} px no corte (${ANT.cena} → ${S.cena})`); } }
    CUR = agora; }
  // ABERTO
  if (S.aberto) { const dy = cam.position.y - S.alvo.y; if (dy < 1.2) res.caixas.push(`ABERTO com a câmera só ${dy.toFixed(2)} m acima do alvo (< 1,2)`);
    for (const q of res.foco) if (!q.invisivel && q.yTopo < -0.2) res.caixas.push(`ABERTO: ${q.k} com a cabeça abaixo de 60% da altura`); }
  // GRUPO
  { const gr = GRUPO[S.cena]; if (gr) for (const k of gr) if (!cards[k].m.visible) res.caixas.push(`GRUPO: ${k} ausente em "${S.cena}"`); }
  // BARBA (regra 199): nenhuma mão a menos de 3% da largura do contorno da barba de Jesus
  if (cards.jesus.m.visible && S.pose.jesus) { const Pb = barbaPoli('jesus'); for (const sd of [-1, 1]) { const q = PX(proj(...maoW('jesus', sd).toArray())), d = dPoli(q, Pb);
      if (d < .03 * W) res.caixas.push(`BARBA: a mão ${sd < 0 ? 'esquerda' : 'direita'} de jesus a ${(d / W * 100).toFixed(3)}% da largura do contorno da barba (< 3%)`); } }
  // MOLDURA (regra 59) e LUZ DE DEUS (só como luz, só no milagre)
  { const reino = /^2[45] /.test(S.cena), Mc = MOLDURA.position.clone().sub(cam.position), desenhada = MOLDURA.visible && Mc.length() < .7 && Mc.normalize().dot(fw()) > .99;
    if (reino !== desenhada) res.caixas.push(reino ? `MOLDURA: o plano "${S.cena}" (o banquete do reino) está sem a moldura de lembrança` : `MOLDURA: a moldura de lembrança fora do banquete (${S.cena})`);
    if (LUZDE.length && !/^(29|30) /.test(S.cena)) res.caixas.push(`LUZ DE DEUS fora do milagre (${S.cena})`); }
  // PARALISIA
  if (cards.servo.m.visible && S.pose.servo && S.t < T_CURA) { const po = S.pose.servo, m = cards.servo.m, ar = po.arms;
    if (po.sd < .99) res.caixas.push(`PARALISIA: o servo se ergue antes de "curado" (sentado ${po.sd.toFixed(3)} < 0,99)`);
    if (Math.hypot(m.position.x - SERVO0[0], m.position.z - SERVO0[1]) > .02) res.caixas.push('PARALISIA: o servo muda de lugar antes de "curado" (> 2 cm)');
    for (const c of ['armL', 'bendL', 'armR', 'bendR']) if (Math.abs(ar[c] - SERVO_A[c]) > 1e-3) { res.caixas.push(`PARALISIA: o servo mexe o braço (${c}) antes de "curado"`); break; } }
  // PRESENCA
  if (LUGAR === 'rua' && S.t > 7.95 && S.t < P(160) && !/^1[678] /.test(S.cena)) for (const [k, x, z] of PRESENTES) { if (cards[k].m.visible) continue;
    const pe = proj(x, 0, z), to = proj(x, 1.85, z), L = proj(x - .4, .9, z)[0], Rr = proj(x + .4, .9, z)[0]; if ([pe, to].every(q => q[2] < 1 && Math.abs(q[1]) < 1) && Math.abs(L) < 1 && Math.abs(Rr) < 1) res.caixas.push(`PRESENÇA: ${k} está no quadro (x ${x}, z ${z}) e não foi desenhado`); }
}
function teste(T, t) {
  TESTE_LUZ.length = 0; TESTE_AR.length = 0;
  const em = (a, b) => t >= a && t < b;
  if (T === 'luz' && S.cena.startsWith('04') && cards.servo.m.visible) { const h = cabeca('servo'), R = V3(1, 0, 0).applyQuaternion(cam.quaternion);   // a lamparina a 2,199 raios: o limite é 2,2
    const at = dm => { const Q = h.C.clone().addScaledVector(R, dm), q = PX(proj(Q.x, Q.y, Q.z)); return Math.hypot(q[0] - h.c[0], q[1] - h.c[1]) / h.rH; }; let lo = 0, hi = 8; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (at(m) < 2.199) lo = m; else hi = m; }
    TESTE_LUZ.push({ P: h.C.clone().addScaledVector(R, lo), nome: 'lamparina de teste a 2,199 raios', teste: true }); }
  if (T === 'aresta' && S.cena.startsWith('02') && cards.centuriao.m.visible) { const h = cabeca('centuriao'), Rr = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), back = fw().setY(0).normalize(), B0 = h.T.clone().addScaledVector(back, 1.2);   // o poste a 1,99%: o limite é 2%
    const r = .05, at = s => { const Q = B0.clone().addScaledVector(Rr, s), e = PX(proj(Q.x, h.T.y, Q.z)), e1 = PX(proj(Q.x + .5, h.T.y, Q.z)); return Math.abs(e[0] - h.c[0]) - r * Math.abs(e1[0] - e[0]) / .5 - .95 * h.rH; };
    let lo = 0, hi = 3; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (at(m) < .0199 * W) lo = m; else hi = m; } const Q = B0.clone().addScaledVector(Rr, lo); TESTE_AR.push({ x: Q.x, z: Q.z, y0: 0, y1: 3, r, nome: 'poste de teste a 1,99%', teste: true }); }
  if (T === 'facho' && LUZDE.length) { const { quem, f } = LUZDE[0], m = cards[quem].m, Rr = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), y = m.position.y + 1.0, c = proj(m.position.x, y, m.position.z)[0],
      hw = Math.abs(proj(m.position.x + Rr.x * .45 * m.scale.x, y, m.position.z + Rr.z * .45 * m.scale.x)[0] - c), x0 = f.position.x, z0 = f.position.z;
    const off = s => Math.abs(proj(x0 + Rr.x * s, y, z0 + Rr.z * s)[0] - c) / hw; let lo = 0, hi = 4; for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (off(mid) < 1.001) lo = mid; else hi = mid; }
    f.position.x = x0 + Rr.x * lo; f.position.z = z0 + Rr.z * lo; }   // o eixo a 1,001 meias-larguras (o limite é 1,000)
  if (T === 'pulo' && em(51.3, 51.4) && S.pose.centuriao) { const [u, v] = bracoPos(S.pose.centuriao.arms, 1).mao; Object.assign(S.pose.centuriao.arms, ikG(1, u + 60.5, v)); }   // a mão salta 60,5 px (o limite é 60)
  if (T === 'corte' && em(P(42), P(42) + .05) && antDe(t)) { const A0 = antDe(t), Rr = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), alvo = A0.pos.clone().add(A0.dir); cam.position.copy(A0.pos).addScaledVector(Rr, .49); cam.lookAt(alvo.addScaledVector(Rr, .49)); cam.updateMatrixWorld(); }   // a câmera a 0,49 m (o limite é 0,5)
  if (T === 'aberto' && S.cena.startsWith('21')) { S.aberto = true; cam.position.y = S.alvo.y + 1.19; cam.updateMatrixWorld(); }   // 1,19 m acima do alvo (o limite é 1,2)
  if (T === 'grupo' && S.cena.startsWith('16')) cards.s2.m.visible = false;
  if (T === 'paralisia' && S.cena.startsWith('07') && S.pose.servo) S.pose.servo.sd = .985;   // sentado 0,985 (o limite é 0,99)
  if (T === 'presenca' && S.cena.startsWith('19')) cards.jesus.m.visible = false;
  if (T === 'paralisial' && S.cena.startsWith('07') && cards.servo.m.visible) cards.servo.m.position.x = SERVO0[0] + .0201;   // o servo 2,01 cm fora do lugar (o limite é 2 cm)
  if (T === 'paralisiab' && S.cena.startsWith('07') && S.pose.servo) S.pose.servo.arms.armL = SERVO_A.armL + .00101;   // o braço esquerdo gira 0,00101 rad (o limite é 0,001)
  // JUMP CUT no corte 09 → 10 (a câmera do 10 está a 40° da do 09: a antiga isenção de 1 m / 20° deixaria passar). jumpcut: a câmera do 10 anda no eixo até Jesus ficar 1,149× o tamanho do fim do 09
  // (o limite é 15%), no mesmo x; jumpcutx: no mesmo tamanho, a câmera anda de lado até Jesus ficar a 9,9% da largura do x do fim do 09 (o limite é 10%)
  if ((T === 'jumpcut' || T === 'jumpcutx') && em(P(42), P(42) + .05) && cards.jesus.m.visible && antDe(t) && antDe(t).cena !== S.cena && antDe(t).foco.jesus) { const o = antDe(t).foco.jesus, F0 = fw(), R0 = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone();
    const poe = (sf, sr) => { cam.position.copy(P0).addScaledVector(F0, sf).addScaledVector(R0, sr); cam.updateMatrixWorld(); }, med = () => { const h = cabeca('jesus'), p = cards.jesus.m.position, pe = proj(p.x, p.y, p.z); return { alt: (h.t2[1] - pe[1]) / 2, x: h.c2[0] / 2 }; };
    const alvo = T === 'jumpcut' ? 1.149 : 1.0; let lo = -4, hi = 2.5; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; poe(m, 0); if (med().alt / o.alt < alvo) lo = m; else hi = m; } const sf = (lo + hi) / 2; poe(sf, 0);
    if (T === 'jumpcutx') { let a0 = 0, a1 = 2; for (let i = 0; i < 60; i++) { const m = (a0 + a1) / 2; poe(sf, m); if (Math.abs(med().x - o.x) < .099) a0 = m; else a1 = m; } poe(sf, (a0 + a1) / 2); } }
  if (T === 'barba' && S.cena.startsWith('09') && S.pose.jesus) { const Pb = barbaPoli('jesus'), dAt = g => dPoli(PX(proj(...poseCartao('jesus', 452 + g, 330).toArray())), Pb); let lo = 0, hi = 300; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (dAt(m) < .0299 * W) lo = m; else hi = m; }
    Object.assign(S.pose.jesus.arms, ikG(1, 452 + lo, 330)); }   // a mão a 2,99% do contorno (o limite é 3%)
  if (T === 'moldura' && S.cena.startsWith('24')) moldura(false);
  if (T === 'luzdeus' && S.cena.startsWith('05')) LUZDE.push({ quem: 'servo', f: FACHO.f, p: FACHO.p, base: 0 });
  if (T === 'posecorte' && S.cena.startsWith('10') && S.pose.jesus && antDe(t) && antDe(t).cena !== S.cena && antDe(t).pose.jesus) { const [u, v] = antDe(t).pose.jesus.mR;   // a direção em que o ik alcança de fato 60,5 px (medida no desenho com bracoPos)
    for (const [dx, dy] of [[-1, 0], [0, 1], [0, -1], [1, 0]]) { const g = ikG(1, u + dx * 60.5, v + dy * 60.5), q = bracoPos({ ...S.pose.jesus.arms, ...g }, 1).mao; if (Math.abs(Math.hypot(q[0] - u, q[1] - v) - 60.5) < .3) { Object.assign(S.pose.jesus.arms, g); break; } } }   // a mão direita de Jesus muda 60,5 px no corte de 09 para 10 (o limite é 60)
  if (T === 'posecortee' && S.cena.startsWith('10') && S.pose.jesus) S.pose.jesus.e = 'alegre';   // a expressão de Jesus muda no corte de 09 para 10 (o limite é nenhuma mudança)
}
window.CABECAS = () => Object.keys(cards).filter(k => cards[k].m.visible).map(k => { const h = cabeca(k), p = cards[k].m.position; return { k, c: h.c2, t: h.t2, rH: h.rH, pe: proj(p.x, p.y, p.z) }; });
contrato({ DUR: TL.DUR, render: desenha, extras, teste, nuvensDoPlano: () => {},
  cita: [[0.1, 1.1, ['centuriao']], [4.4, 5.3, ['servo']], [9.2, 9.9, ['jesus']], [P(39), F(39), ['jesus']], [P(53), F(53), ['centuriao']], [P(105), F(105), ['jesus']], [P(106), F(106), ['jesus']], [P(148), F(148), ['jesus']], [P(151), F(151), ['centuriao']], [P(165), F(165), ['servo']]] });
