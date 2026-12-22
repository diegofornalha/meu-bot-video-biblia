// 188 · O fariseu e o publicano (Lucas 18,9-14) — cenário em 3D (lib/mundo3d.js), personagens 2D (cartões).
// Lugares desta história (nenhum do piloto dos magos): o PÁTIO da aldeia com o terraço de pedra (Jesus e "o pessoal que se acha
// super justo", de pé no alto do terraço), o TEMPLO na luz dourada da parábola (átrio de baixo com a colunata e os candelabros de
// bronze, a escadaria de cinco degraus, o átrio de cima com o cofre das ofertas e a cesta de pães, o santuário com o véu) e o
// CAMINHO de volta para casa (oliveiras, muros de pedra e a casa do publicano). A parábola tem moldura e tom dourado (regra 59).
import { S } from './lib/estado.js';
import { ease, lerp, clamp, sm } from './lib/math.js';
import { elenco, pessoa, cards, passo, poseCartao, uvVis, poe, deslCabeca, maoW, ELENCO, topoCartao } from './lib/cast.js';
import { gesto, SOLTO_O, ikG, ikRamo, bracoPos, flexiona, reta, misturaPose } from './lib/arms.js';
import { TU_D, TU_E, PEITO_I, ORA, PALMA_E } from './lib/poses.js';
import { B, fala, troca } from './lib/expr.js';
import { camAt, camMove } from './lib/camera.js';
import { moldura } from './lib/fx.js';
import { proj, cam, camR, R, W, H } from './lib/stage.js';
import { tempos, norm } from './lib/timeline.js';
import { contrato, lumHex } from './lib/audit-page.js';
import * as M from './lib/mundo3d.js';
const { THREE, V3, mat, bloco, parede, poe3 } = M;

// ═════════ TEMPO ═════════
const TL = await tempos('./153_fariseu-e-publicano_timestamps.json');
// o JSON de tempos traz as 40 primeiras palavras em 0,00 s ("fariseu" vai de 1,00 a 14,58 s): de 0 a 14,6 s os tempos vêm do
// whisper medium sobre o mesmo mp3 (scratch v157/whisper_medium.json); dali em diante, do JSON.
const W0 = { jesus: [.02, .39], falando: [.95, 1.5], pessoal: [1.95, 2.65], justo: [3.68, 4.4], e: [4.4, 4.47], olhando: [4.92, 5.3], outros: [5.44, 5.8],
  cima: [6.06, 6.75], eu: [7.21, 7.36], ne: [8.0, 8.34], ai: [8.34, 8.49], manda: [8.72, 9.1], dois: [9.33, 9.64], homens: [9.64, 10.1], sobem: [10.1, 10.53],
  templo: [10.63, 11.09], orar: [11.32, 11.86], um2: [12.53, 12.74], fariseu: [11.92, 12.47], publicano: [12.74, 13.84], E: [13.84, 13.94] };
const PA = (w, t0) => { const n = norm(w), p = TL.palavras.find(q => q.n === n && q.a >= t0 - 1e-6); if (!p) throw new Error(`palavra "${w}" depois de ${t0} s`); return p; };
const P = (w, t0 = 14) => PA(w, t0).a, F = (w, t0 = 14) => PA(w, t0).b;
const T = { pubN: W0.publicano[0], deus1: P('deus', 17), povo: P('povo', 20), nem1: P('nem', 21), pub2: P('publicano', 22), aiF: F('ai', 22.5), e3: P('e', 23), semana: P('semana', 27), eu3: P('eu', 25.5),
  jejuo: P('jejuo'), dou: P('dou', 28), dizimo: P('dizimo'), tipo2: P('tipo', 31), comp: P('comparacao'), o3: P('o', 34), atras: P('atras'), nem2: P('nem', 37),
  levantar: P('levantar'), so: P('so', 39.5), bate: P('bate'), peitoF: F('peito', 40), deus3: P('deus', 42), miser: P('misericordia'), pecadorF: F('pecador'),
  ai2: P('ai', 46), olha: P('olha'), fala: P('fala', 48.5), quem1: P('quem', 49), justif: P('justificado'), nao2: P('nao', 52.5), outro: P('outro', 53),
  e5: P('e', 54), silencio: P('silencio'), quem2: P('quem', 57), exalta: P('exalta'), humilhado: P('humilhado'), quem3: P('quem', 59), humilha: P('humilha'),
  exaltado: P('exaltado'), no: P('no', 61), sinc: P('sinceridade'), pose: P('pose', 64) };
// palavras-chave: ninguém pisca de início − 0,3 até fim + 0,3 (as de antes de 14,6 s pelo whisper)
TL.chaves([]);
S.chaves = [...['jesus', 'falando', 'justo', 'olhando', 'outros', 'cima', 'eu', 'sobem', 'templo', 'orar', 'fariseu', 'publicano'].map(k => [W0[k][0] - .3, W0[k][1] + .3]),
  ...[['pe', 14.5], ['confiante', 15], ['valeu', 18], ['povo', 20], ['publicano', 22], ['curriculo', 24], ['jejuo', 25], ['duas', 26], ['dizimo', 29], ['ganho', 30],
    ['comparacao', 32], ['atras', 36], ['levantar', 38], ['olhos', 39], ['bate', 40], ['peito', 40], ['misericordia', 43], ['pecador', 45], ['olha', 47],
    ['volta', 49.5], ['casa', 50], ['justificado', 50], ['outro', 53], ['silencio', 55], ['exalta', 57], ['humilhado', 58], ['humilha', 59], ['exaltado', 60],
    ['sinceridade', 62], ['quebrada', 63], ['pose', 64], ['perfeita', 64.5]].map(([w, t]) => { const p = PA(w, t); return [p.a - .3, p.b + .3]; })];

// ═════════ ELENCO ═════════
// nenhum "mau" mais escuro que um "bom" (regra de conteúdo, conferida na AUDIT): fariseu e os que se acham justos ≥ publicano, pobre e Jesus
elenco({
  jesus: { pele: '#c8966c', manto: '#efe7d6', barra: '#b5603c', faixa: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  fariseu: { pele: '#d9ab84', manto: '#2c4f96', barra: '#f0d070', faixa: '#f4efe2', cabelo: '#2a1a12', estilo: 'curto', barba: '#2a1a12', capuz: '#f4eee0' },
  publicano: { pele: '#d2a47c', manto: '#5f6f58', barra: '#3e4a38', faixa: '#3e3428', cabelo: '#3a2618', estilo: 'curto' },
  j1: { pele: '#dcae88', manto: '#5a3a7a', barra: '#e8c860', faixa: '#e8c860', cabelo: '#6a5a4a', estilo: 'curto', barba: '#7a6a5a', capuz: '#e8dcc0', rugas: true },
  j2: { pele: '#e0b490', manto: '#2e6a5a', barra: '#f0dca8', faixa: '#c89a40', cabelo: '#2a1c14', estilo: 'curto' },
  pobre: { pele: '#b98a62', manto: '#8a8a6a', faixa: '#5a4a3a', cabelo: '#2a1c14', estilo: 'curto', barba: '#2a1c14' },
  p1: { pele: '#c49068', manto: '#b8683a', faixa: '#6a3a20', cabelo: '#2a1a12', estilo: 'longo', capuz: '#ead8b8', cilios: true },
  p2: { pele: '#d6a67c', manto: '#4a6a8a', faixa: '#e0c070', cabelo: '#cfc8bc', estilo: 'curto', rugas: true },
  p3: { pele: '#a87a52', manto: '#6a8a4a', faixa: '#4a3a20', cabelo: '#1a1210', estilo: 'curto', barba: '#1a1210' },
  p4: { pele: '#e2b894', manto: '#a84a6a', faixa: '#e8d8b0', cabelo: '#4a2a1a', estilo: 'longo', capuz: '#e8d0b8', cilios: true },
}, { jesus: 2.4, fariseu: 2.4, publicano: 2.4, j1: 2.0, j2: 2.0, pobre: 1.8, p1: 1.6, p2: 1.6, p3: 1.4, p4: 1.4 });
M.cartoesNoMundo();
const MAUS = ['fariseu', 'j1', 'j2'], BONS = ['publicano', 'pobre', 'jesus'];

// ═════════ LUGARES ═════════
let LUGAR = '';
const mostra = n => { LUGAR = n; M.mostra(n); };

// — PÁTIO DA ALDEIA (tarde clara): o terraço de pedra onde ficam os que se acham justos, casas, oliveira, poço com jarros —
const ald = M.lugar('aldeia');
const YT = .64;   // o piso do terraço
{ const g = ald;
  M.terreno(90, 90, 70, 70, (x, z) => (M.fbm(x * .25 + 7, z * .25 + 3, 3) - .45) * .5 * clamp((Math.hypot(x - 1, z - 1) - 7) / 10) + (z < -13 ? (-13 - z) * .14 : 0), mat('estuque', '#b09468'), g);
  poe3(g, bloco(6.6, .6, 4.2, .05), mat('blocos', '#94785a'), -1.7, 0, -1.7);                       // terraço: frente em z = 0,4
  poe3(g, bloco(6.62, .04, 4.22, .01), mat('lajes', '#c4ae88'), -1.7, .6, -1.7);
  for (let i = 0; i < 2; i++) poe3(g, bloco(.42 - .0 * i, .21 * (i + 1), 1.4 - .02 * i, .02), mat('blocos', '#a08464'), 1.85 - .4 * i, 0, -1.2);   // dois degraus no lado
  // casas de adobe atrás, com porta e escada
  M.casa3(g, -2.0, -6.8, 6.2, 4.2, 4.4, { cor: '#cdb38c', i: 3, lados: false, soCorpo: true });
  M.casa3(g, 3.0, -7.6, 4.4, 3.4, 4.2, { cor: '#c2a47c', i: 8, escada: true, lados: false });
  for (const [x, z, w, h, i] of [[-10, -11, 4.6, 3.6, 11], [9.5, -12, 5, 4.4, 12], [-1, -15, 5.4, 5, 13], [-15, -16, 4, 3.4, 14], [15, -17, 4.6, 4, 15]]) M.casa3(g, x, z, w, h, 4, { cor: ['#d6bc94', '#c8aa80', '#dcc4a0'][i % 3], i, cupula: i % 2 === 0, lados: false, soCorpo: true, y: Math.max(0, (-z - 13) * .14) - .1 });
  M.oliveira3(g, 4.6, -2.6, 1.15, 0, 2); M.palma3(g, -7.4, -4.2, 5.6, 0, 3);
  // o poço (pedra, travessa de madeira, balde) e os jarros
  { const pd = mat('blocos', '#9a8466', { metros: 1.4 }); poe3(g, M.torno([[0, 0], [.74, 0], [.76, .05], [.76, .74], [.72, .78], [.6, .78], [.6, .12], [0, .12]], 40), pd, -4.0, 0, .7);
    for (const s of [-1, 1]) poe3(g, bloco(.14, 1.7, .14, .02), mat('madeira', '#6a4a2c'), -4.0 + s * .66, .72, .7); poe3(g, new THREE.CylinderGeometry(.06, .06, 1.5, 10), mat('madeira', '#6a4a2c'), -4.0, 2.36, .7, { r: [0, 0, Math.PI / 2] });
    poe3(g, M.torno([[0, 0], [.13, 0], [.16, .22], [0, .22]], 18), mat('madeira', '#7a5a38'), -4.0, 1.5, .7); }
  for (const [x, z, s, c] of [[-4.9, 1.6, .9, '#b8683c'], [-5.3, 1.9, .65, '#c88850'], [5.4, .8, 1.0, '#a8583a'], [5.0, 1.4, .7, '#c07848']]) M.vaso(g, x, z, s, c);
  // muros baixos de pedra
  poe3(g, bloco(7, .7, .45, .04), mat('blocos', '#8c7458'), 7.4, 0, -4.4); poe3(g, bloco(2.6, .5, .45, .04), mat('blocos', '#8c7458'), 3.6, 0, 6.6); M.vaso(g, 2.1, 6.9, 1.1, '#a8583a'); M.vaso(g, -5.6, 7.4, 1.0, '#b8683c'); M.vaso(g, -5.1, 7.8, .7, '#c88850'); M.vaso(g, -1.7, 5.9, .9, '#a8583a'); poe3(g, bloco(6, .7, .45, .04), mat('blocos', '#8c7458'), -9.2, 0, -3.2);
  for (const [x, z, r, h, i] of [[-45, -62, 52, 20, 1], [40, -70, 60, 24, 2], [0, -85, 60, 18, 3]]) M.colina(g, x, z, r, h, '#9a8a64', i); }

// — TEMPLO (luz dourada da parábola) —
const tem = M.lugar('templo');
const DEGF = i => .4 - .36 * i;                       // a frente do degrau i (0 = o de baixo); 5 degraus de 0,30 m; o átrio de cima começa em z = −1,4 (y 1,5)
const hEsc = z => { let h = 0; for (let i = 0; i < 5; i++) h += .3 * sm((DEGF(i) - z + .07) / .14); return h; };   // a altura do piso para quem anda
const ZS = -11;                                        // a fachada do santuário
const DW = 9.0;                                        // o vão da porta do santuário (o povo reza diante do véu, longe dos batentes: regra (7))
const COF = V3(1.2, 1.5, -2.25);                     // o cofre das ofertas, à direita de onde o fariseu para
// [revisão 2 · ponto 1] a cesta de pães num banco de pedra ENCOSTADO no fariseu, à esquerda dele: em "jejuo" ele a empurra para longe pelo
// banco. BANCO = o banco (centro x/z, largura, altura, fundo); a cesta (raio CES_R) começa em x CES_X0 e desliza CES_DX metros
const BANCO = { x: -.25, z: -2.38, w: 1.1, h: .45, d: .5 }, CES_R = .26, CES_X0 = .04, CES_Z = -2.32, CES_DX = -.52;
const FAR = [.6, -2.1], PUB = [-.7, 3.0];              // onde o fariseu para (átrio de cima) e onde o publicano fica, lá atrás (átrio de baixo)
let cofre, cesto, cesta; const MOEDAS = [];
const ARESTAS = [];   // as peças verticais do templo (colunas, candelabros, pilares, batentes): [x, z, y0, y1, meia-largura] — regra (7) das extras
{ const g = tem, lj = mat('lajes', '#93805f', { metros: 10 }), lj2 = mat('lajes', '#d6c29c'), bl = mat('blocos', '#c2a67e'), bl2 = mat('blocos', '#e2d2b0'), pe = mat('estuque', '#e0cfac', { roughness: .7, bumpScale: 1 });
  const bronze = mat('liso', '#8a5a2a', { metalness: .65, roughness: .42 });
  poe3(g, bloco(46, .2, 36, .02), lj, 0, -.2, 13);                                                    // átrio de baixo
  for (let i = 0; i < 5; i++) { const f = DEGF(i), d = f + 1.4; poe3(g, bloco(6.4 - .03 * i, (i + 1) * .3, d, .025), bl2, 0, 0, f - d / 2); }   // a escadaria
  poe3(g, bloco(36, 1.45, 15, .05), bl, 0, 0, -1.4 - 7.5); poe3(g, bloco(36, .05, 15, .01), lj2, 0, 1.45, -8.9);   // átrio de cima (frente em z = −1,4)
  for (const s of [-1, 1]) poe3(g, bloco(13, .85, .4, .03), bl2, s * 10.25, 1.5, -1.62);             // parapeito do átrio de cima
  // o santuário: fachada clara com a grande porta, o véu azul e a videira de ouro sobre a porta
  poe3(g, parede(18, 12.5, 1.4, [{ x: 0, y: 0, w: DW, h: 7.6 }], .06), bl2, 0, 1.5, ZS);
  poe3(g, new THREE.PlaneGeometry(DW, 7.6), mat('liso', '#120a0e'), 0, 1.5 + 3.8, ZS - 1.3, { sombra: false });
  // a grande porta do santuário (9 m de vão, com o véu num azul legível: a revisão 1 mediu lum 22–49 atrás do fariseu); pilares e batentes longe
  // do meio, para a cabeça do fariseu caber no vão em todos os planos do átrio de cima (regra (7) das extras)
  M.cortina(g, 0, 1.5, ZS - .62, DW - .1, 7.5, '#5a7ed0', 0, 9); M.cortina(g, 0, 1.5 + 6.5, ZS - .45, DW - .1, 1.05, '#7a1f34', 0, 14);
  for (const x of [-8.3, -5.7, 5.7, 8.3]) { poe3(g, bloco(1.0, 11.4, .4, .04), bl2, x, 1.5, ZS + .2); ARESTAS.push([x, ZS + .2, 1.5, 12.9, .5]); }
  for (const s of [-1, 1]) { poe3(g, bloco(.35, 7.9, .3, .03), M.ouro(), s * (DW / 2 + .17), 1.5, ZS + .15); ARESTAS.push([s * (DW / 2 + .17), ZS + .15, 1.5, 9.4, .18], [s * DW / 2, ZS, 1.5, 9.1, .03]); } poe3(g, bloco(DW + .7, .45, .35, .03), M.ouro(), 0, 1.5 + 7.6, ZS + .17);
  for (let k = 0; k < 9; k++) { poe3(g, new THREE.SphereGeometry(.15, 16, 12), M.ouro(), -3.2 + k * .8, 1.5 + 8.35, ZS + .28, { s: [1, 1.3, .7] }); poe3(g, new THREE.SphereGeometry(.12, 12, 8), M.ouro(), -2.8 + k * .8, 1.5 + 8.6, ZS + .26, { s: [1.6, .5, .6] }); }
  poe3(g, bloco(18.8, .6, 2.0, .05), M.ouro(), 0, 1.5 + 12.5, ZS - .7); poe3(g, bloco(12, 6, 8, .1), bl2, 0, 1.5 + 13.1, ZS - 4.2); poe3(g, bloco(18, 12.6, 9, .1), bl2, 0, 1.5, ZS - 5.9);
  // as câmaras dos lados do átrio de cima (paredes com portas fundas)
  for (const s of [-1, 1]) poe3(g, parede(14, 6, .8, [-4, 0, 4].map(x => ({ x, y: 0, w: 1.4, h: 2.8, arco: true })), .05), bl, s * 13, 1.5, -6.5, { r: [0, -s * Math.PI / 2, 0] });
  for (const s of [-1, 1]) for (const zc of [-10.5, -6.5, -2.5]) for (const e of [-.7, .7]) ARESTAS.push([s * 12.6, zc + e, 1.5, 4.3, .03]);   // os batentes das portas das câmaras
  // átrio de baixo: a colunata do fundo (com o portão de bronze) e as dos lados, na sombra do telhado
  { const colunata = (x, z, r, n, passo) => { for (let i = 0; i < n; i++) { const d = (i - (n - 1) / 2) * passo, cx = x + (r ? 0 : d), cz = z + (r ? d : 0); M.coluna3(g, cx, cz, 6.2, .42, '#e2d0ac'); ARESTAS.push([cx, cz, .5, 5.6, .42], [cx, cz, 0, .55, .6], [cx, cz, 5.5, 6.2, .62]); } };
    colunata(0, 15.5, 0, 12, 2.6); poe3(g, bloco(32, .7, 4.6, .04), pe, 0, 6.2, 17.4); poe3(g, bloco(32.4, .3, 5, .02), mat('madeira', '#5a3a22'), 0, 6.9, 17.4);
    poe3(g, parede(32, 7.2, .8, [{ x: 0, y: 0, w: 3.4, h: 5.2, arco: true }], .05), bl, 0, 0, 19.6, { r: [0, Math.PI, 0] });
    for (const s of [-1, 1]) { poe3(g, bloco(1.62, 4.9, .14, .02), bronze, s * .86, 0, 19.75, { r: [0, s * .25, 0] }); ARESTAS.push([s * 1.7, 19.6, 0, 5.2, .03], [s * .075, 19.75, 0, 4.9, .06], [s * 1.645, 19.75, 0, 4.9, .06]); }
    for (const s of [-1, 1]) { colunata(s * 10.5, 7.5, 1, 6, 2.6); poe3(g, bloco(4.6, .7, 16, .04), pe, s * 12.4, 6.2, 7.5); poe3(g, bloco(5, .3, 16.4, .02), mat('madeira', '#5a3a22'), s * 12.4, 6.9, 7.5); poe3(g, parede(16, 7.2, .8, [], .05), bl, s * 14.9, 0, 7.5, { r: [0, -s * Math.PI / 2, 0] }); }
    for (const [x, z] of [[-7, 13.2], [7, 13.2], [-8.6, 9.5], [8.6, 9.5]]) poe3(g, bloco(2.4, .45, .6, .03), bl, x, 0, z); }
  // os candelabros de bronze do átrio de baixo
  for (const s of [-1, 1]) { const x = s * 5.6, z = 8.2; ARESTAS.push([x, z, .5, 5.5, .13], [x, z, 0, .5, .55], [x, z, 5.2, 5.5, .8]); poe3(g, M.torno([[0, 0], [.55, 0], [.5, .2], [.16, .32], [.12, .5], [0, .5]], 32), bronze, x, 0, z); poe3(g, new THREE.CylinderGeometry(.09, .12, 5.0, 16), bronze, x, 2.95, z);
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + .4, bx = x + Math.cos(a) * .55, bz = z + Math.sin(a) * .55; poe3(g, new THREE.CylinderGeometry(.04, .04, .6, 8), bronze, (x + bx) / 2, 5.35, (z + bz) / 2, { r: [0, -a, Math.PI / 2] }); poe3(g, M.torno([[0, 0], [.08, 0], [.22, .14], [.2, .16], [0, .06]], 20), bronze, bx, 5.35, bz); } }
  // [r6] o jarro de (-1,8; 7,3) foi para (-4,4; 6,6): no 14, no 15 e no 16 ele aparecia colado na cabeça do publicano
  for (const [x, z, s, c] of [[-3.9, 1.2, .9, '#a8583a'], [3.9, 1.1, 1.0, '#b8683c'], [-9, 5, 1.1, '#9a5a3a'], [9.2, 5.6, .9, '#b8683c'], [-4.4, 6.6, .9, '#a8583a'], [1.0, 7.5, .75, '#b8683c']]) M.vaso(g, x, z, s, c);
  for (const [x, z, r, h, i] of [[0, 82, 70, 26, 4], [-70, 60, 50, 18, 5], [70, 66, 56, 20, 6], [-60, -80, 60, 24, 7], [60, -90, 70, 22, 8]]) M.colina(g, x, z, r, h, '#a88e66', i);
  // o cofre das ofertas: caixa de madeira com cintas de bronze e a boca em trombeta
  cofre = new THREE.Group(); cofre.position.copy(COF); g.add(cofre);
  { const md = mat('madeira', '#6a4024'), br = mat('liso', '#c08a34', { metalness: .7, roughness: .35 }); poe3(cofre, bloco(.6, .45, .45, .03), md); for (const y of [.06, .34]) poe3(cofre, bloco(.62, .05, .47, .01), br, 0, y, 0);
    poe3(cofre, M.torno([[.05, 0], [.06, .06], [.075, .15], [.11, .24], [.18, .32], [.2, .35], [.16, .35], [.1, .26], [.065, .16], [.048, .07], [.04, 0]], 32), br, 0, .45, 0); }
  // a cesta de pães sobre o banco de pedra (pães achatados, cor de casca, com cortes; sem brilho: regra 137). cesto = o banco com a cesta
  // (o objeto do verbo no plano 10); cesta = só a cesta com os pães, que desliza pelo tampo do banco (posição em função do tempo: desenhaP)
  cesto = new THREE.Group(); cesto.position.set(BANCO.x, 1.5, BANCO.z); g.add(cesto);
  cesta = new THREE.Group(); cesta.position.set(CES_X0 - BANCO.x, BANCO.h, CES_Z - BANCO.z); cesta.scale.setScalar(CES_R / .35); cesto.add(cesta);
  { poe3(cesto, bloco(BANCO.w, BANCO.h, BANCO.d, .04), mat('blocos', '#b49870')); poe3(cesta, M.torno([[0, 0], [.24, 0], [.3, .06], [.34, .18], [.35, .2], [.32, .2], [.28, .08], [0, .04]], 30), mat('madeira', '#a8763a', { metros: .3 }), 0, 0, 0);
    for (const [x, z, r, y] of [[-.12, -.05, .3, 0], [.13, .02, -.4, 0], [0, .1, .9, .02], [-.02, -.08, 1.6, .07]]) { const Lp = new THREE.Group(); Lp.position.set(x, .16 + y, z); Lp.rotation.y = r; cesta.add(Lp);
      poe3(Lp, new THREE.SphereGeometry(.12, 24, 14), mat('liso', '#b8743a', { roughness: .95 }), 0, 0, 0, { s: [1.15, .48, 1] }); for (const q of [-.05, 0, .05]) poe3(Lp, bloco(.014, .012, .13, .003), mat('liso', '#6a3a18', { roughness: 1 }), q, .05, 0, { r: [0, .5, 0] }); } }
  for (let i = 0; i < 7; i++) { const m = poe3(g, new THREE.CylinderGeometry(.05, .05, .014, 24), M.ouro(), 0, -5, 0); m.visible = false; MOEDAS.push(m); } }
S.resets.push(() => MOEDAS.forEach(m => { m.visible = false; }));

// — CAMINHO de volta para casa (luz dourada): o caminho batido, muros de pedra, oliveiras e a casa do publicano à direita —
const cmn = M.lugar('caminho');
{ const g = cmn;
  M.terreno(120, 100, 80, 70, (x, z) => (M.fbm(x * .2 + 11, z * .2 + 5, 3) - .45) * .6 * clamp((Math.abs(z) - 2.6) / 8) + (z < -16 ? (-16 - z) * .1 : 0), mat('estuque', '#a88c62'), g);
  poe3(g, bloco(60, .03, 2.6, .01), mat('lajes', '#bca27a', { metros: 2.5 }), 0, 0, .4);
  poe3(g, bloco(9, .75, .5, .04), mat('blocos', '#8a7256'), -6.2, 0, -2.0); poe3(g, bloco(5, .75, .5, .04), mat('blocos', '#8a7256'), 9.2, 0, -2.0);
  poe3(g, bloco(5, .5, .5, .04), mat('blocos', '#8a7256'), -2.6, 0, 5.6); M.vaso(g, 2.4, 5.4, 1.0, '#a8583a');
  M.oliveira3(g, -5.6, -4.6, 1.2, 0, 1); M.oliveira3(g, -3.65, -7.2, .8, 0, 4); M.oliveira3(g, 8.2, -5.4, 1.0, 0, 6); M.oliveira3(g, -9.5, 6, 1.1, 0, 7);
  // [r6] a oliveira do meio foi para a esquerda (x -1,2 → -3,65; 0,8 do tamanho): a copa ficava assentada na cabeça do publicano no começo do 18
  M.casa3(g, 5.0, -3.9, 4.2, 3.2, 4.0, { cor: '#c8ac84', i: 6, lados: false });   // [r3] 0,8 m à direita: a quina da casa fica longe da cabeça do publicano no fim do 18 (regra (7b))
  for (const [x, z, s, c] of [[2.0, -1.6, .9, '#a8583a'], [6.3, -1.7, .75, '#b8683c']]) M.vaso(g, x, z, s, c);
  // o templo, longe, sobre o monte
  M.colina(g, -26, -70, 40, 14, '#a08860', 9); poe3(g, bloco(14, 5, 10, .1), mat('blocos', '#e6d6b4'), -26, 12.5, -72); poe3(g, bloco(6, 9, 6, .1), mat('blocos', '#f2e6cc'), -26, 16, -72); poe3(g, bloco(6.4, .6, 6.4, .05), M.ouro(), -26, 25, -72);
  for (const [x, z, r, h, i] of [[40, -80, 60, 22, 2], [-70, -90, 60, 20, 3]]) M.colina(g, x, z, r, h, '#9a8460', i); }

// ═════════ LUZ ═════════
const TARDE = { top: '#4a7ee8', mei: '#8cb6f2', hor: '#c8e0fa', hs: '#d4e2ff', hg: '#86704e', hi: 1.1, kc: '#fff0d6', ki: 3.2, sol: [-9, 12, -12], fog: '#cfdcec', fn: 30, ff: 160, luz: '#fff6ee', exp: 1.0, ext: 18 };
const OURO = { top: '#e89a58', mei: '#f6bc76', hor: '#ffe0a6', hs: '#ffdcb4', hg: '#8a5e40', hi: 1.35, kc: '#ffbe6a', ki: 3.6, sol: [14, 8, -5], fog: '#f2c28e', fn: 34, ff: 170, luz: '#fff0dc', exp: 1.0, ext: 22 };
// o caminho aberto (céu dourado e chão claro) com a mesma luz do templo, mas casado em brilho com os planos vizinhos (regras 15/111)
const CAMINHO = { ...OURO, hi: 1.05, exp: .9 };
let L;
const G = (k, x, z, p, y = 0) => { pessoa(k, x, z, { e: 'serenoN', blink: B(S.t, k.length * 7 + x * 3), look: 0, semSombra: true, ...SOLTO_O, ...p }, L, y); M.contatoEm(x, y, z, .95, .6); };
const GT = (k, x, z, p) => G(k, x, z, p, hEsc(z));     // no templo: o piso certo em cada degrau
let PARAB = false;
const parabola = () => { PARAB = true; };             // a moldura dourada da parábola (regra 59): posta DEPOIS da câmera do quadro (regra 198)
// o povo do templo: p1 e p2 rezam JUNTOS diante do véu, num lugar só, e contam como um PAR (regra (13) das extras). [r6] (revisão 5, B1 e B2)
// lado a lado, na mesma fila, longe do banco e do cofre: em 04, 06, 07, 08, 10 e 13 os dois aparecem inteiros dentro da moldura; em 05, 09, 11, 12,
// 14, 15, 16, 19, 21 e 22 o lugar dos dois fica fora do quadro. p3 e p4 ficam no átrio de baixo. Cada um entra no plano só se couber INTEIRO
// do começo ao fim do movimento da câmera (decidido uma vez por plano: regras 26/52)
const POVO = { p1: [-2.32, -10.9], p2: [-1.56, -10.9], p3: [-8.0, 9.4], p4: [7.6, 10.2] }, POSE_POVO = { p1: { e: 'serenoN', queixo: .3, ...ORA }, p2: { e: 'serenoN', queixo: .4, ...ORA }, p3: { e: 'serenoN', look: .3 }, p4: { e: 'serenoN', look: -.3 } };
const _figs = {};
function figurantes(fora = []) { inteiros(Object.fromEntries(Object.entries(POVO).filter(([k]) => !fora.includes(k)).map(([k, [x, z]]) => [k, [x, z, hEsc(z), POSE_POVO[k]]]))); }
function inteiros(L) { let ok = _figs[S.cena];
  if (!ok) { ok = []; const sp = S.camSpec, ts = [0, .5, 1].map(f => Math.min(sp.b - 1e-3, sp.a + (sp.b - sp.a) * f)), LQ = PARAB ? LIM.moldura : .97;   // na parábola, inteiro DENTRO da moldura (regra (10))
    for (const [k, [x, z, y]] of Object.entries(L)) { let dentro = 0, fora = 0;
      for (const tt of ts) { sp.f(tt); const Rr = camR(); for (const h of [.05, .9, 1.75]) for (const s of [-1, 1]) { const Q = V3(x + Rr.x * .45 * s, y + h, z + Rr.z * .45 * s), q = proj(Q.x, Q.y, Q.z), fr = Q.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))); if (fr > .3 && Math.abs(q[0]) <= LQ && Math.abs(q[1]) <= LQ) dentro++; else fora++; } }
      if (dentro && !fora) ok.push(k); }
    sp.f(S.t); _figs[S.cena] = ok; }
  for (const k of ok) G(k, L[k][0], L[k][1], { ...L[k][3] }, L[k][2]); }

// ═════════ GESTOS ═════════
const PEITO_F = { ...SOLTO_O, ...ikRamo(-1, 268, 518, -1) };   // o fariseu (de barba): a mão deitada no peito (v 518, regra 4), abaixo da barba (regra 199)
// a mão num ponto com o cotovelo para BAIXO (dos dois ramos do ik, o de cotovelo mais baixo: nada de asa de galinha)
const cotoveloBaixo = (sd, u, v) => [1, -1].map(q => ikRamo(sd, u, v, q)).sort((x, y) => bracoPos({ ...SOLTO_O, ...y }, sd).cot[1] - bracoPos({ ...SOLTO_O, ...x }, sd).cot[1])[0];
const PEITO_PUB = { ...SOLTO_O, ...ikRamo(-1, 262, 495, -1) };   // a mão esquerda deitada no ALTO do peito (v 495, dentro de 490–520: regra 4)
let DEITADA = {}; S.resets.push(() => { DEITADA = {}; });
// bater no peito: a mão deitada SAI do peito (para fora e para baixo, 96 unidades do cartão) e volta a ele, 1,6 batidas por segundo (regra (9)
// das extras mede na tela: ≥ 1 largura da mão deitada DESENHADA, 85 unidades, por batida); no peito ela fica em (262, 495), dentro de 490–520
// (regra 4); fora, em (182, 548): acima de v 552 (a faixa da "mão na cintura") e com o cotovelo abaixo do ombro no caminho todo
const BAT = { f: 1.6, du: -80, dv: 53 }; let AMP_T = 1; S.resets.push(() => { AMP_T = 1; });   // AMP_T: só o caso de teste batidaLimite mexe
const ampBate = t => (1 - ease(t, T.peitoF + .35, T.peitoF + .7)) * (t > T.bate - .05 ? 1 : 0);
const bate = (t, a) => { const ph = Math.max(0, Math.sin((t - T.bate) * 2 * Math.PI * BAT.f)); return { ...SOLTO_O, ...ikRamo(-1, 262 + BAT.du * ph * a * AMP_T, 495 + BAT.dv * ph * a * AMP_T, -1) }; };
// "jejuo" (plano 10): a cesta fica parada até TS0 e desliza CES_DX pelo banco até TS2; a mão a empurra encostada de TS0 a TSL (até onde o
// braço alcança) e a cesta segue sozinha. TSC = o fim do trecho que a regra (11b) confere (mão encostada)
const TS0 = T.jejuo + .3, TS2 = TS0 + .7, TSC = TS0 + .22, TSL = TS0 + .27;
const empurraX = t => CES_DX * sm(clamp((t - TS0) / (TS2 - TS0)));
const peitoDe = (k, kk) => { const A = flexiona(SOLTO_O, PEITO_PUB, kk); if (kk > .85) DEITADA[k] = true; return kk > .85 ? { ...A, maoDeitada: 'e' } : A; };

// ═════════ PLANOS ═════════
// as câmeras de cada plano: camMove [de, até, alvo de, alvo até, fov] ou camAt [posição, alvo, fov]
const C13_R2 = [[-.4, 1.75, 8.6], [-.4, 1.75, 8.2], [-.4, 2.3, -1.5], [-.4, 2.3, -1.5], 38];   // a câmera do 13 na rodada 2 (o banco sobre a cabeça): só o teste bancoCabeca
const C10 = [[.5, 2.95, 3.6], [.48, 2.95, 3.5], [.13, 2.3, -2.2], [.13, 2.3, -2.2], 38];
const C08_R3 = [[-1.0, 1.75, 7.9], [-.95, 1.8, 7.6], [-.4, 1.7, 0], [-.4, 1.7, 0], 34];   // a câmera do 08 na rodada 3 (o banco com a cesta sobre a cabeça do publicano): só os testes bancoCabeca08 e pecaTopoLimite
const C13_R5 = [[.2, 1.75, 9.2], [.2, 1.75, 8.8], [-.5, 1.85, -1.5], [-.5, 1.85, -1.5], 40], C07_R5 = [[1.0, 2.3, 3.4], [.95, 2.32, 3.2], [.017, 2.7, -3.0], [.017, 2.7, -3.0], 42];   // as câmeras do 13 e do 07 na rodada 5: só os testes parCabeca13 e pesBanco07
// [r6] 0,5 m à direita da r5, com a mira mais à esquerda: o par cai ENTRE a cabeça do publicano e o fariseu, nunca em cima dela
const C13 = [[.72, 1.82, 9.2], [.7, 1.82, 8.9], [-.72, 1.85, -1.5], [-.72, 1.85, -1.5], 40];
const CAM = {
  c01: [[1.6, 2.05, 9.0], [1.6, 1.95, 8.95], [-.6, 1.35, .3], [-.6, 1.3, .3], 36],
  c02: [[-4.4, 2.0, 9.6], [-4.35, 1.95, 9.5], [-2.2, 1.4, .3], [-2.2, 1.4, .3], 34],
  c03: [[.9, 1.7, 7.6], [.95, 1.7, 7.3], [.75, 1.5, 2.4], [.75, 1.5, 2.4], 36],
  // [r6] mais alta, 0,4 m à direita e um pouco mais aberta: o par inteiro à esquerda, com chão à vista entre os pés e o banco
  c04: [[1.46, 3.5, 9.35], [1.36, 3.45, 8.95], [.47, 2.4, -2.03], [.47, 2.6, -2.03], 28.5],
  c05: [[-.94, 2.34, -.57], [-.98, 2.33, -.42], [-.68, 1.52, 3.41], [-.68, 1.52, 3.41], 36.2],
  c06: [[.9, 2.8, 1.9], [.88, 2.78, 1.72], [.47, 2.84, -1.94], [.47, 2.84, -1.94], 38.4],
  // [r5] 0,6 m à esquerda da r4: p1 e p2 à esquerda do fariseu, no lado para onde vai a mão em "esse povo"
  // [r6] (revisão 5, B1) 0,6 m mais alta: aparece o chão entre os pés deles e o banco (a regra (13b) mede)
  c07: [[1.0, 2.9, 3.4], [.95, 2.92, 3.2], [.017, 2.65, -3.0], [.017, 2.65, -3.0], 42],
  // [r5] (revisão 4, B1) o banco com a cesta FICA no quadro do 08, como no 07 e no 09: a câmera foi para a direita e para trás (entre duas colunas do
  // pórtico, fov menor) e, pela paralaxe (publicano a ~14 m, banco a ~19 m), o banco cai ENTRE o publicano e o fariseu, ao lado da cabeça do publicano
  // e nunca acima dela: a regra (12) das extras mede isso em todo quadro
  // [r6] 0,25 m mais baixa: o banco cobre mais de um terço do corpo de p1 e p2, que ficam atrás dele (regra (13b))
  c08: [[2.12, 1.5, 16.8], [2.08, 1.52, 16.8], [-.333, 1.7, 0], [-.333, 1.7, 0], 20.06],
  c09: [[.37, 3.21, 1.61], [.42, 3.19, 1.41], [.71, 2.64, -1.99], [.71, 2.64, -1.99], 38],
  c10: C10,
  c11: [[.58, 2.7, 2.2], [.58, 2.65, 2.0], [.83, 2.3, -2.2], [.83, 2.3, -2.2], 40],
  c12: [[.93, 4.97, -6.65], [.93, 4.92, -6.45], [.6, 2.13, -.47], [.6, 2.13, -.47], 34.8],
  c13: C13,
  c14: [[-.47, 2.66, -.13], [-.52, 2.61, .12], [-.68, 1.26, 2.82], [-.68, 1.26, 2.82], 41.3],
  c15: [[.67, 2.44, -.34], [.59, 2.44, -.24], [-.75, .91, 3.08], [-.75, .91, 3.08], 30.1],
  c16: [[-.55, 2.6, -1.0], [-.62, 2.25, .1], [-.7, 1.4, 3.0], [-.7, 1.4, 3.0], 40],
  c17: [[-.6, 1.7, 7.6], [-.45, 1.7, 7.35], [.6, 1.5, 2.4], [.6, 1.5, 2.4], 36],
  c18: [[0.1, 2.4, 7.6], [0.1, 1.15, 0], 44],
  c19: [[-3.65, 4.52, 9.87], [-.31, 1.13, 5.83], 35.4],
  c20: [[1.6, 2.2, 9.0], [1.6, 2.15, 8.95], [-.6, 1.2, .3], [-.6, 1.25, .3], 36],
  c21: [[2.0, 1.5, 7.2], [1.9, 2.1, -1.0], 34],
  c22: [[-1.6, 4.36, -4.68], [-.6, 1.37, 1.15], 44.7],
  c23: [[1.6, 1.8, 9.0], [1.6, 1.9, 8.95], [-.6, 1.25, .3], [-.6, 1.4, .3], 36],
};
const LJ = { j1: [-1.9, -.2], j2: [-1.0, -.3] }, JES = [.6, 2.4];
const XF21 = 2.2;   // [r3] o fariseu desce a escada à direita do cofre: o banco e o cofre ficam longe da cabeça dele no 21 e no 22 (regra (7b))
const justos = (t, p = {}) => { const base = { j1: { e: 'firme', ergue: .3, cruza: true }, j2: { e: 'sorrisoFalso', look: .4, bracoTras: 'd' } };
  for (const k of Object.keys(LJ)) if (p[k] !== null) G(k, LJ[k][0], LJ[k][1], { ...base[k], ...(p[k] || {}) }, YT); };
// [regra 176 · revisão 1, ponto 3] a pose de agradecer DESTA história: as duas mãos abertas à altura do peito, palmas para cima, com os cotovelos
// junto do corpo e ABAIXO do ombro (cotovelos em v 573; o ombro fica em v 455), o antebraço subindo para a mão (nada pendurado).
// (a LIVRE da biblioteca sai com os cotovelos em v 425, acima do ombro: braço em T. Ela NÃO é usada aqui; a biblioteca não foi mexida.)
const ABRE07 = { ...SOLTO_O, ...ikRamo(-1, 120, 540, 1), ...ikRamo(1, 480, 540, -1), concha: true };
const H07 = { ...ABRE07, ...ikRamo(-1, 100, 585, 1), concha: 'e' };   // "esse povo": a esquerda aberta, palma para cima, estendida para o povo (cotovelo em v 575)
// "esse povo": a mão esquerda vai para o povo; a direita desce pela MESMA reta por onde subiu (mesmo ramo do cotovelo: regra 48)
const povo07 = k => { const E = reta(ABRE07, H07, k), D = reta(ABRE07, SOLTO_O, k); return { armL: E.armL, bendL: E.bendL, armR: D.armR, bendR: D.bendR, concha: k > .5 ? 'e' : true }; };
const FIM07 = povo07(1);   // o fim do plano 07: o 08 começa nele (regra 81)
const doTerraco = () => inteiros({ j1: [...LJ.j1, YT, { e: 'firme', ergue: .3, cruza: true, look: .5 }], j2: [...LJ.j2, YT, { e: 'sorrisoFalso', look: .5, bracoTras: 'd' }] });
const desenha = TL.planos([
  // 01 Jesus fala com o pessoal que se acha super justo (no alto do terraço)
  { ate: W0.e[0], cena: '01 jesus fala', foco: ['jesus', 'j1', 'j2'], alt: .25, fn: (t, { a, b }) => { mostra('aldeia'); L = M.clima(TARDE, [0, 0, 0]);
    camMove(t, a, b, ...CAM.c01);
    G('jesus', ...JES, { e: fala(t, a + .1, b - .2, 'falaCalmo', 'calmo'), look: -.6, ...gesto(TU_E, ease(t, a + .3, a + .8)) }); S.falam.push('jesus');
    justos(t, { j1: { look: .5 }, j2: { look: .6 } }); } },
  // 02 olhando os outros de cima: o pobre passa lá embaixo; "eu sou eu, né": a mão no alto do peito
  { ate: W0.ai[0], cena: '02 de cima', foco: ['j1', 'j2', 'pobre'], alt: .25, fn: (t, { a, b }) => { mostra('aldeia'); L = M.clima(TARDE, [0, 0, 0]);
    camMove(t, a, b, ...CAM.c02);
    G('pobre', -2.9, 2.0, { e: 'serenoN', queixo: .35, look: .2 });
    const olha = ease(t, W0.olhando[0] - .3, W0.olhando[0] + .2);
    justos(t, { j1: { look: -.8 * olha, ergue: .3 }, j2: { look: -.8 * olha, e: 'sorrisoFalso', ...flexiona(SOLTO_O, PEITO_I, ease(t, W0.eu[0] - .45, W0.eu[0] - .05)), ...(t > W0.eu[0] - .1 ? { maoDeitada: 'e' } : {}) } }); } },
  // 03 Jesus conta: "dois homens sobem no templo"
  { ate: W0.sobem[0], cena: '03 jesus conta', foco: ['jesus'], alt: .4, fn: (t, { a, b }) => { mostra('aldeia'); L = M.clima(TARDE, [0, 0, 0]);
    camMove(t, a, b, ...CAM.c03); doTerraco();
    G('jesus', ...JES, { e: fala(t, a, b, 'falaCalmo', 'calmo'), look: -.3, ...gesto(TU_E, 1 - .4 * ease(t, W0.dois[0] - .2, W0.dois[0] + .3)) }); S.falam.push('jesus'); } },
  // 04 a parábola: o fariseu sobe a escadaria do templo, o publicano vem atrás e para lá embaixo
  { ate: W0.um2[0], cena: '04 sobem ao templo', foco: ['fariseu'], alt: .25, fn: (t, { a, b }) => { mostra('templo'); L = M.clima(OURO, [0, 1, 0]); parabola();
    camMove(t, a, b, ...CAM.c04);
    const kf = clamp((t - a) / (11.75 - a)), zf = lerp(-.85, FAR[1], kf); GT('fariseu', FAR[0], zf, { e: 'firme', ergue: .25 * ease(t, 11.6, 12.0), ...(kf < 1 ? passo(t, 7) : {}) });
    const kp = clamp((t - a) / (12.3 - a)), zp = lerp(5.3, PUB[1], kp); GT('publicano', PUB[0], zp, { e: 'abatido', queixo: .6, ...(kp < 1 ? passo(t, 6, 1) : {}) }); figurantes(); } },
  // 05 "e um publicano": lá embaixo, de cabeça baixa
  { ate: W0.E[0], cena: '05 um publicano', foco: ['publicano'], alt: .4, fn: (t, { a, b }) => { mostra('templo'); L = M.clima(OURO, [0, 1, 2]); parabola();
    camMove(t, a, b, ...CAM.c05);
    GT('publicano', ...PUB, { e: 'abatido', queixo: .6 + .15 * ease(t, a, a + .6) }); figurantes(); } },
  // 06 o fariseu fica em pé, todo confiante
  { ate: T.deus1, cena: '06 fica em pe', foco: ['fariseu'], alt: .4, fn: (t, { a, b }) => { mostra('templo'); L = M.clima(OURO, [0, 1, 0]); parabola();
    camMove(t, a, b, ...CAM.c06);
    GT('fariseu', ...FAR, { e: t < P('solta') ? 'sorrisoFalso' : 'firme', ergue: .35, look: .2 });
    GT('publicano', ...PUB, { e: 'abatido', queixo: .75 }); figurantes(); } },
  // 07 "Deus, valeu porque eu não sou igual esse povo": braços abertos para o alto; a mão vai para o povo
  { ate: T.nem1, cena: '07 valeu', foco: ['fariseu'], alt: .25, fn: (t, { a, b }) => { mostra('templo'); L = M.clima(OURO, [0, 1, -3]); parabola();
    camMove(t, a, b, ...CAM.c07);
    const kp = ease(t, T.povo - .35, T.povo + .1), ka = ease(t, a + .05, a + .55);   // começa como o 06 acabou (braços soltos, ergue 0,35, look 0,2) e termina como o 08 começa
    GT('fariseu', ...FAR, { e: fala(t, a, b - .1, 'falaFirme', 'firme'), ergue: .35 - .15 * kp, look: .2 * (1 - ka) - .8 * kp, ...(kp > 0 ? povo07(kp) : reta(SOLTO_O, ABRE07, ka)) }); S.falam.push('fariseu');
    S.ora = true; figurantes(); } },
  // 08 "nem igual esse publicano aí": de cima, a mão ABERTA, palma para cima, estendida para o publicano lá embaixo; depois de "aí" ela volta
  { ate: T.e3, cena: '08 esse publicano', foco: ['fariseu', 'publicano'], alt: .25, fn: (t, { a, b }) => { mostra('templo'); L = M.clima(OURO, [0, 1, 1]); parabola();
    camMove(t, a, b, ...CAM.c08);   // [r5] o banco com a cesta aparece aqui como no 07 e no 09 (continuidade: regra (12)), ao lado da cabeça do publicano
    GT('publicano', ...PUB, { e: 'abatido', queixo: .8 });
    // de cima, o publicano fica embaixo e à ESQUERDA do fariseu na tela (sd = −1; a checagem de ameaça confere o lado em todo quadro): a mão esquerda,
    // que acabou o 07 aberta para o povo, recolhe um pouco em "nem igual esse" e se estende de novo para ele em "publicano", palma para CIMA
    // (regras 3/58), cotovelo abaixo do ombro (v 574) e mão à altura do peito (v 595), longe do corpo (nada de antebraço cruzando a barriga)
    const sd = -1, M08 = { ...FIM07, ...ikRamo(-1, 150, 570, 1), concha: 'e' }, P08 = { ...FIM07, ...ikRamo(-1, 80, 595, 1), concha: 'e' };
    const kr = ease(t, a + .05, a + .35), k = ease(t, T.pub2 - .5, T.pub2), r = ease(t, T.aiF, b - .03);   // depois de "aí" (22,96 s) o braço volta para baixo DENTRO do plano: o 09 começa nele (regras 81/192)
    GT('fariseu', ...FAR, { e: fala(t, a, T.aiF, 'falaFirme', 'firme'), ergue: .2 + .15 * r, look: -.8, ...(r > 0 ? reta(P08, SOLTO_O, r) : k > 0 ? reta(M08, P08, k) : reta(FIM07, M08, kr)) }); S.falam.push('fariseu');
    if (t < T.aiF) S.aponta = { k: 'fariseu', alvo: 'publicano', side: sd, desde: a };   // a checagem de ameaça da biblioteca LIGADA durante todo o gesto
    figurantes(); } },
  // 09 "como se fosse currículo": a mão deitada no peito, nariz empinado
  { ate: T.eu3, cena: '09 curriculo', foco: ['fariseu'], alt: .4, fn: (t, { a, b }) => { mostra('templo'); L = M.clima(OURO, [0, 1, -2]); parabola();
    camMove(t, a, b, ...CAM.c09);
    // começa como o 08 acabou (braços soltos, 'firme', ergue 0,35, look −0,8); o sorriso falso entra com a mão no peito e sai antes do corte
    const k = ease(t, a + .1, a + .55); GT('fariseu', ...FAR, { e: t < a + .6 ? 'firme' : t < b - .3 ? 'sorrisoFalso' : 'firme', ergue: .35, look: lerp(-.8, .3, ease(t, a + .05, a + .55)), ...flexiona(SOLTO_O, PEITO_F, k), ...(k > .85 ? { maoDeitada: 'e' } : {}) }); figurantes(); } },
  // 10 "eu jejuo duas vezes por semana" (revisão 2, ponto 1): mais perto (o fariseu com ≥ 40% da altura) e a cesta de pães ENCOSTADA nele,
  //    inteira no quadro. A mão esquerda sai do peito, encosta na cesta e a EMPURRA para longe em "jejuo": a cesta desliza pelo banco (regra
  //    (11) das extras: ≥ 15% da largura na tela, a mão encostada no empurrão, o olhar para o lado oposto); a cabeça vira para o outro lado, de
  //    nariz empinado. Depois a mão volta ao peito ("duas vezes por semana") e o plano acaba como o 11 começa (regra 81)
  { ate: T.dou, cena: '10 jejum', foco: ['fariseu'], alt: .4, fn: (t, { a, b }) => { mostra('templo'); L = M.clima(OURO, [0, 1, -2]); parabola();
    camMove(t, a, b, ...CAM.c10); S.obj = ['pães', [cesto]]; S.objMin = .10; poe('fariseu', FAR[0], FAR[1], 1.5);
    // o ponto da cesta em que a mão encosta (o lado de fora, à meia altura), no cartão, como a câmera deste quadro o vê
    const encosto = tt => uvVis('fariseu', V3(CES_X0 + empurraX(tt) + .22, 1.5 + BANCO.h + .07, CES_Z));
    const ENC = tt => ({ ...PEITO_F, ...ikRamo(-1, ...encosto(tt), 1) });   // o braço estendido para baixo e para fora, cotovelo baixo (ramo +1)
    // o caminho: do peito a mão desce junto do corpo (flexiona: o cotovelo fica colado, a subida do 09 ao contrário) até o braço solto e de lá vai
    // à cesta (misturaPose: passa pelo braço esticado, sem o cotovelo trocar de lado num quadro); na volta, em reta até o braço solto (o mesmo ramo
    // do braço estendido, cotovelo para dentro) e sobe ao peito como no 09 (regras 4/48/82/199)
    const k1 = ease(t, a + .02, a + .24), k2 = ease(t, a + .24, TS0), v1 = ease(t, TSL + .25, TSL + .5), v2 = ease(t, TSL + .5, TSL + .95), hv = ease(t, TS0 - .2, TS0 + .2) * (1 - ease(t, T.semana + .1, b - .15));
    const braco = v2 > 0 ? flexiona(SOLTO_O, PEITO_F, v2) : v1 > 0 ? reta(ENC(TSL), SOLTO_O, v1) : t >= TS0 ? ENC(Math.min(t, TSL)) : k2 > 0 ? misturaPose(SOLTO_O, ENC(TS0), k2) : flexiona(SOLTO_O, PEITO_F, 1 - k1);
    const noPeito = (k1 < .15 && t < TS0) || v2 > .85;
    GT('fariseu', ...FAR, { e: fala(t, a, b - .1, 'falaFirme', 'firme'), ergue: .35 + .15 * hv, look: lerp(.3, .5, ease(t, T.semana, b - .15)) + .5 * hv, cabeca: 9 * hv, ...braco, ...(noPeito ? { maoDeitada: 'e' } : {}) });
    S.falam.push('fariseu'); figurantes(); } },
  // 11 "e dou o dízimo de tudo que eu ganho": a bolsa sobre a trombeta do cofre, as moedas caem lá dentro
  { ate: T.tipo2, cena: '11 dizimo', foco: ['fariseu'], alt: .4, fn: (t, { a, b }) => { mostra('templo'); L = M.clima(OURO, [0, 1, -2]); parabola();
    camMove(t, a, b, ...CAM.c11); S.obj = ['cofre', [cofre]]; S.objMin = .10;
    const boca = COF.clone().add(V3(0, .8, 0)), cima = boca.clone().add(V3(0, .14, 0)), k = ease(t, a + .05, a + .5);
    poe('fariseu', FAR[0], FAR[1], 1.5); const [u, v] = uvVis('fariseu', cima), A = { ...PEITO_F, ...cotoveloBaixo(1, u, v) }, T0 = T.dizimo - .2, volta = ease(t, T0 + 1.15, T0 + 1.6);
    GT('fariseu', ...FAR, { e: fala(t, a, b - .1, 'falaFirme', 'firme'), ergue: .35, look: .5, ...(volta > 0 ? reta(A, PEITO_F, volta) : reta(PEITO_F, A, k)), maoDeitada: 'e', ...(k > .6 && t < T0 ? { moedas: 'd' } : {}) }); S.falam.push('fariseu');
    if (k > .99 && volta === 0) { const mao = maoW('fariseu', 1);   // as moedas saem da palma (o desenho delas some na mesma hora: um dono só) e caem na trombeta
      MOEDAS.slice(0, 4).forEach((m, i) => { const t0 = T0 + i * .18, q = (t - t0) / .38; if (q < 0 || q > 1) return; m.visible = true; m.position.lerpVectors(mao, boca, q * q); m.rotation.set(q * 6 + i, i, q * 3); }); } figurantes(); } },
  // 12 "fazendo comparação ao vivo": olha para trás, para o publicano, e volta o nariz para cima
  { ate: T.o3, cena: '12 comparacao', foco: ['fariseu'], alt: .4, fn: (t, { a, b }) => { mostra('templo'); L = M.clima(OURO, [0, 1, 0]); parabola();
    camMove(t, a, b, ...CAM.c12);
    const v1 = ease(t, a + .2, a + .6) * (1 - ease(t, T.comp + .2, T.comp + .6));
    // depois de "ao vivo" a mão desce do peito junto do corpo (o caminho da subida do 09 ao contrário): o 13 o mostra pequeno, de braços soltos
    // (com a câmera nova do 13, a mão no peito ficaria a < 3% da largura da barba: regra 199)
    const kd = ease(t, b - .55, b - .1);
    GT('fariseu', ...FAR, { e: v1 > .5 ? 'sorrisoFalso' : 'firme', ergue: .35 * (1 - v1), look: .8 * v1, ...(kd > 0 ? flexiona(SOLTO_O, PEITO_F, 1 - kd) : PEITO_F), ...(kd < .15 ? { maoDeitada: 'e' } : {}) });
    GT('publicano', ...PUB, { e: 'abatido', queixo: .8 }); figurantes(); } },
  // 13 "o publicano, por outro lado, fica lá atrás": de trás dele, o fariseu pequeno lá na frente, junto do santuário. [revisão 2 · ponto 2]
  //    a câmera saiu do eixo publicano → banco (x −0,4 → 0,8): o banco e a cesta ficam longe da cabeça dele (regra (7), agora com TODAS as peças)
  { ate: T.nem2, cena: '13 la atras', foco: ['publicano'], alt: .3, fn: (t, { a, b }) => { mostra('templo'); L = M.clima(OURO, [0, 1, 1]); parabola();
    camMove(t, a, b, ...CAM.c13);
    // [r6] p1 e p2 voltam a este plano: rezam lá no fundo, entre a cabeça do publicano e o fariseu, com os pés cobertos pelo banco (que está na frente)
    GT('publicano', ...PUB, { e: 'abatido', queixo: .8 }); GT('fariseu', ...FAR, { e: 'firme', ergue: .35 }); figurantes(); } },   // o fariseu como o 12 acaba: braços soltos
  // 14 "nem consegue levantar os olhos": tenta erguer o rosto e não consegue; no fim, a mão vai ao peito
  { ate: T.so, cena: '14 olhos', foco: ['publicano'], alt: .4, fn: (t, { a, b }) => { mostra('templo'); L = M.clima(OURO, [0, 1, 2]); parabola();
    camMove(t, a, b, ...CAM.c14);
    const tenta = ease(t, T.levantar - .2, T.levantar + .2) * (1 - ease(t, T.levantar + .45, T.levantar + .85));
    GT('publicano', ...PUB, { e: 'abatido', queixo: .8 - .22 * tenta, ...peitoDe('publicano', ease(t, b - .45, b - .05)) }); figurantes(); } },   // a tentativa vai até queixo 0,58 (o limite da regra é 0,5)
  // 15 "só bate no peito e sai baixinho"
  { ate: T.deus3, cena: '15 bate no peito', foco: ['publicano'], alt: .4, fn: (t, { a, b }) => { mostra('templo'); L = M.clima(OURO, [0, 1, 2]); parabola();
    camMove(t, a, b, ...CAM.c15);
    DEITADA.publicano = true;
    GT('publicano', ...PUB, { e: t < T.peitoF + .58 ? 'abatido' : 'sad', queixo: .8, ...bate(t, ampBate(t)), maoDeitada: 'e' }); figurantes(); } },   // a troca para 'sad' (o rosto do 16) em 41,60 s, fora de ±0,3 s das palavras-chave
  // 16 "Deus, tem misericórdia de mim, eu sou pecador"
  { ate: T.ai2, cena: '16 misericordia', foco: ['publicano'], alt: .4, fn: (t, { a, b }) => { mostra('templo'); L = M.clima(OURO, [0, 1, 2]); parabola();
    camMove(t, a, b, ...CAM.c16); DEITADA.publicano = true;
    GT('publicano', ...PUB, { e: fala(t, a + .05, T.pecadorF, 'falaTriste', 'sad'), queixo: .75, ...PEITO_PUB, maoDeitada: 'e' }); S.falam.push('publicano'); figurantes(); } },
  // 17 Jesus olha a cena e fala
  { ate: T.quem1, cena: '17 jesus olha', foco: ['jesus'], alt: .4, fn: (t, { a, b }) => { mostra('aldeia'); L = M.clima(TARDE, [0, 0, 0]);
    camMove(t, a, b, ...CAM.c17); doTerraco();
    const o = ease(t, T.olha - .35, T.olha + .25);
    G('jesus', ...JES, { e: t > T.fala ? fala(t, T.fala, b, 'falaCalmo', 'calmo') : 'calmo', look: -.75 * o, cabeca: -5 * o, ...gesto(TU_E, ease(t, T.fala - .2, T.fala + .3)) }); S.falam.push('jesus'); } },
  // 18 "quem volta pra casa justificado é esse aqui": o publicano volta para casa de rosto erguido, sereno
  { ate: T.nao2, cena: '18 volta justificado', foco: ['publicano'], alt: .25, fn: (t, { a, b }) => { mostra('caminho'); L = M.clima(CAMINHO, [0, 0, 0]); parabola();
    camAt(...CAM.c18);
    const k = clamp((t - a) / (b - a)), x = lerp(-.72, 1.06, k); G('publicano', x, .5, { e: 'alegre', look: .3, ...passo(t, 6.5) }); S.partida = { publicano: proj(x, 1, .5)[0] };
    // "justificado": uma luz suave, de cima e de fora do quadro, cai SOBRE ele e o acompanha (regra 61; Deus só como luz, nunca disco)
    M.holofote([x + .4, 7.5, 2.4], [x, .8, .5], '#fff2cc', 16 * ease(t, T.justif - .5, T.justif + .4), .3, .9); } },
  // 19 "não o outro": o fariseu sai pelo átrio, o nariz no alto, sem mudar nada
  { ate: T.e5, cena: '19 nao o outro', foco: ['fariseu'], alt: .25, fn: (t, { a, b }) => { mostra('templo'); L = M.clima(OURO, [0, 1, 6]); parabola();
    camAt(...CAM.c19);
    const k = clamp((t - a) / (b - a)), z = lerp(5.4, 6.4, k); GT('fariseu', -.6, z, { e: 'firme', ergue: .35, ...passo(t, 6.5) }); figurantes(); } },
  // 20 "dá silêncio na hora": os que se achavam justos ficam quietos
  { ate: T.quem2, cena: '20 silencio', foco: ['jesus', 'j1', 'j2'], alt: .25, fn: (t, { a, b }) => { mostra('aldeia'); L = M.clima(TARDE, [0, 0, 0]);
    camMove(t, a, b, ...CAM.c20);
    G('jesus', ...JES, { e: t < T.silencio - .3 ? fala(t, a, T.silencio - .3, 'falaCalmo', 'calmo') : 'calmo', look: -.6, ...gesto(TU_E, 1 - ease(t, T.silencio, T.silencio + .5)) }); S.falam.push('jesus');
    const q = ease(t, T.silencio - .2, T.silencio + .4); justos(t, { j1: { e: 'perplexo', ergue: .3 * (1 - q), look: .6 }, j2: { e: q > .5 ? 'perplexo' : 'sorrisoFalso', look: .6 } }); } },
  // 21 "quem se exalta vai ser humilhado": no alto da escada, de nariz empinado, ele desce e abaixa a cabeça
  { ate: T.quem3, cena: '21 exalta', foco: ['fariseu'], alt: .25, fn: (t, { a, b }) => { mostra('templo'); L = M.clima(OURO, [0, 1, 0]); parabola();
    camAt(...CAM.c21);
    const k = clamp((t - 57.75) / 1.4), z = lerp(-1.5, .6, k), h = ease(t, T.humilhado - .3, T.humilhado + .4);
    GT('fariseu', XF21, z, { e: h > .5 ? 'abatido' : 'firme', ergue: .4 * (1 - h), queixo: .6 * h, ...(k > 0 && k < 1 ? passo(t, 7) : {}) }); figurantes(); } },
  // 22 "quem se humilha vai ser exaltado": o publicano sobe a escadaria e ergue o rosto
  { ate: T.no, cena: '22 exaltado', foco: ['publicano'], alt: .25, fn: (t, { a, b }) => { mostra('templo'); L = M.clima(OURO, [0, 1, 0]); parabola();
    camAt(...CAM.c22);
    const k = clamp((t - 59.95) / 1.55), z = lerp(.75, -1.5, k), e = ease(t, T.exaltado - .2, T.exaltado + .4);
    GT('publicano', -1.2, z, { e: e > .5 ? 'alegre' : 'abatido', queixo: .8 * (1 - e), ...(k > 0 && k < 1 ? passo(t, 7) : {}) });
    GT('fariseu', XF21, .6, { e: 'abatido', queixo: .6 }); figurantes(); } },   // no mesmo lugar em que acabou o 21 (z 0,6)
  // 23 "pesa mais a sinceridade quebrada do que a pose perfeita": Jesus e os que ouviram; o nariz desce
  { cena: '23 fim', foco: ['jesus', 'j1', 'j2'], alt: .25, fn: (t, { a, b }) => { mostra('aldeia'); L = M.clima(TARDE, [0, 0, 0]);
    camMove(t, a, b, ...CAM.c23);
    G('jesus', ...JES, { e: 'calmo', look: -.6, ...gesto(TU_E, .6) });
    const q = ease(t, T.sinc - .4, T.sinc + .5); justos(t, { j1: { e: 'sad', ergue: 0, queixo: .35 * q }, j2: { e: 'sad', queixo: .3 * q, look: .5 } }); } },
]);

// ═════════ REGRAS PRÓPRIAS (extras) e os casos que PRECISAM falhar (teste) ═════════
const V = k => cards[k] && cards[k].m.visible;
const lumPele = k => lumHex(ELENCO[k].pele);
// barba: o contorno desenhado (toon2: de (150,290) a (300,448) a (450,290)), no cartão, com o rosto baixado (queixo) e a cabeça inclinada
const BARBA = []; for (let i = 0; i <= 16; i++) { const s = i / 16, u = (1 - s) * (1 - s) * 150 + 2 * (1 - s) * s * 165 + s * s * 300, v = (1 - s) * (1 - s) * 290 + 2 * (1 - s) * s * 440 + s * s * 448; BARBA.push([u, v], [600 - u, v]); }
for (let u = 150; u <= 450; u += 25) BARBA.push([u, 290]);
function distBarba(k) { const po = S.pose[k], ds = deslCabeca(po), rc = (po.cabeca || 0) * Math.PI / 180; let best = 9;
  const bs = BARBA.map(([u, v]) => { const du = u - 300, dv = v + ds - 430; const U = 300 + du * Math.cos(rc) - dv * Math.sin(rc), Vv = 430 + du * Math.sin(rc) + dv * Math.cos(rc); const Bw = poseCartao(k, U, Vv); return proj(Bw.x, Bw.y, Bw.z); });
  for (const sd of [-1, 1]) { const [hu, hv] = bracoPos(po.arms, sd).mao, Hw = poseCartao(k, hu, hv), Hr = poseCartao(k, hu + 19, hv), h = proj(Hw.x, Hw.y, Hw.z), hr = proj(Hr.x, Hr.y, Hr.z), rH = Math.hypot(hr[0] - h[0], (hr[1] - h[1]) * H / W) / 2;
    for (const b of bs) { const d = Math.hypot(h[0] - b[0], (h[1] - b[1]) * H / W) / 2 - rH; if (d < best) best = d; } }
  return best; }
// rosto × fundo (CENARIO-3D regra 4: "o rosto manda"): luminância média do rosto contra a do anel ATRÁS da cabeça (em cima e dos lados), no quadro renderizado
function rostoFundo(k) { const po = S.pose[k] || {}, Fw = poseCartao(k, 300, 292 + deslCabeca(po)), q = proj(Fw.x, Fw.y, Fw.z); if (q[2] >= 1) return null;
  const s = cards[k].m.scale.x, d = cam.position.distanceTo(Fw), r = .25 * s / d / Math.tan(cam.fov * Math.PI / 360) * H / 2, cx = (q[0] + 1) / 2 * W, cy = (q[1] + 1) / 2 * H;
  const R0 = Math.ceil(2.5 * r), x0 = Math.max(0, Math.floor(cx - R0)), y0 = Math.max(0, Math.floor(cy - R0)), x1 = Math.min(W, Math.ceil(cx + R0)), y1 = Math.min(H, Math.ceil(cy + R0)); if (x1 - x0 < 4 || y1 - y0 < 4) return null;
  const w = x1 - x0, h = y1 - y0, buf = new Uint8Array(w * h * 4), gl = R.getContext(); gl.readPixels(x0, y0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, buf);
  const lu = (X, Y) => { X = Math.round(X); Y = Math.round(Y); if (X < x0 || Y < y0 || X >= x1 || Y >= y1) return null; const i = ((Y - y0) * w + (X - x0)) * 4; return .299 * buf[i] + .587 * buf[i + 1] + .114 * buf[i + 2]; };
  let fs = 0, fn = 0; for (let a = 0; a < 6.28; a += .3) for (const rr of [0, .2, .4]) { const v = lu(cx + Math.cos(a) * rr * r, cy + Math.sin(a) * rr * r); if (v !== null) { fs += v; fn++; } }
  const an = []; for (let a = .35; a < 2.8; a += .08) for (const rr of [1.75, 2.05, 2.35]) { const v = lu(cx + Math.cos(a) * rr * r, cy + Math.sin(a) * rr * r); if (v !== null) an.push(v); }
  if (!fn || an.length < 12) return null; return { rosto: fs / fn, fundo: an.reduce((x, y) => x + y, 0) / an.length }; }
const LIM = { moldura: (.47 - .03) * 1.02 / .5, pele: 0, laAtras: 5.0, queixo: .5, peito: [225, 300, 490, 520], contraste: 25, barba: .03, folga: .02, corteTam: .15, corteDesl: .10, batida: 1, empurra: .15, encosta: .025, bancoLado: .08, pes: .02, pesCobre: .30, parCab: .01 };
// (7) CENARIO-3D regra 4 e regra 109: nenhuma coluna ou aresta vertical encostada na cabeça. Cada peça vertical do templo (ARESTAS) vira, na
//     tela, uma faixa com a largura real (meia-largura × foco ÷ profundidade); a cabeça é o contorno DESENHADO (superelipse do toon2, 150 × 140
//     em volta de (300, 275), com o traço e o cabelo: 160 × 150), projetado ponto a ponto. Folga = menor distância entre os dois, em pixels.
const VIRT = [];   // faixas extras na tela (só o caso de teste usa)
function contornoCabeca(k) { const po = S.pose[k] || {}, d = deslCabeca(po), pts = [];
  for (let i = 0; i < 48; i++) { const a = i / 48 * 2 * Math.PI, Wp = poseCartao(k, 300 + 160 * Math.cos(a), 275 + d + 150 * Math.sin(a)), q = proj(Wp.x, Wp.y, Wp.z); if (q[2] >= 1) return null; pts.push([(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H]); }
  return pts; }
function faixasTela() { const dir = cam.getWorldDirection(V3(0, 0, 0)), f = H / 2 / Math.tan(cam.fov * Math.PI / 360), out = [];
  for (const [x, z, y0, y1, hw] of ARESTAS) { const P0 = V3(x, y0, z), P1 = V3(x, y1, z), d0 = P0.clone().sub(cam.position).dot(dir), d1 = P1.clone().sub(cam.position).dot(dir); if (d0 < .3 && d1 < .3) continue;
    const e = [[P0, d0], [P1, d1]].map(([P, d]) => { if (d < .3) { const o = d === d0 ? P1 : P0, od = d === d0 ? d1 : d0; P = P.clone().lerp(o, (.3 - d) / (od - d)); d = .3; } const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, hw * f / d]; });
    out.push(e); }
  return out.concat(VIRT); }
function distFaixa(p, [a, b]) { const dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy || 1e-9, s = clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L2); return Math.hypot(p[0] - a[0] - s * dx, p[1] - a[1] - s * dy) - lerp(a[2], b[2], s); }
// (7b) [revisão 2 · ponto 2] TODAS as peças do lugar, medidas na geometria (não numa lista feita à mão): cada malha visível do grupo do lugar
//      vira, na tela, a caixa projetada dela (as 12 arestas da caixa, cortadas no plano a 0,3 m da câmera); os dois lados verticais dessa caixa são
//      as bordas candidatas. Um ponto da borda conta quando o raio da câmera logo para dentro dela acerta ESSA malha antes de qualquer outra peça
//      do cenário e o raio logo para fora NÃO acerta (r4, revisão 3 B1: o mesmo vale para o topo e a base da caixa das peças SOLTAS, as de caixa
//      na tela até 2× a largura da cabeça e de quina reta (copas e pedras redondas não têm topo/base reto); assim o banco com a cesta logo acima da cabeça conta, e a faixa de um degrau que cruza o quadro não) (é borda de verdade, não o corte da caixa de uma peça que continua; as pessoas não entram
//      no raio: borda escondida atrás da cabeça conta). Folga = a menor distância, com sinal (dentro do contorno
//      é negativa), entre esses pontos e o contorno desenhado da cabeça. Vale em todos os lugares e para todo cartão visível
const REDONDA = /Icosahedron|Sphere|Dodecahedron|Octahedron/;   // [r4] copas, pedras e bolas: o topo/a base da caixa delas é um ponto do contorno, não uma quina reta (a borda vertical continua valendo)
const SOLTA = 2;   // [r4] topo/base contam para as peças soltas: a caixa delas na tela até 2× a largura do contorno da cabeça (o banco do 08: 0,85×)
const RAIO = new THREE.Raycaster(), _bx = new THREE.Box3(), _nd = new THREE.Vector2();
const visivel = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
function retTela(o) { const gm = o.geometry; if (!gm.boundingBox) gm.computeBoundingBox(); _bx.copy(gm.boundingBox).applyMatrix4(o.matrixWorld);
  const dir = cam.getWorldDirection(V3(0, 0, 0)), C = cam.position, mn = _bx.min, mx = _bx.max, P = [], D = [], xs = [], ys = [];
  const pp = Q => { const q = proj(Q.x, Q.y, Q.z); xs.push((q[0] + 1) / 2 * W); ys.push((1 - q[1]) / 2 * H); };
  for (let i = 0; i < 8; i++) { const Q = V3(i & 1 ? mx.x : mn.x, i & 2 ? mx.y : mn.y, i & 4 ? mx.z : mn.z); P.push(Q); D.push(Q.clone().sub(C).dot(dir)); }
  for (let i = 0; i < 8; i++) { if (D[i] >= .3) pp(P[i]); for (const bit of [1, 2, 4]) { const j = i | bit; if (j !== i && (D[i] - .3) * (D[j] - .3) < 0) pp(P[i].clone().lerp(P[j], (.3 - D[i]) / (D[j] - D[i]))); } }
  return xs.length ? [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)] : null; }
function pecasTela() { const g = M.LUGARES[LUGAR], ms = []; if (!g || !g.visible) return { ms, rs: [] }; cam.updateMatrixWorld(); g.updateMatrixWorld(true);
  g.traverse(o => { if (o.isMesh && visivel(o)) ms.push(o); }); return { ms, rs: ms.map(o => [o, retTela(o)]).filter(x => x[1]) }; }
function distContorno(p, pts) { let d = 1e9, dentro = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const a = pts[j], b = pts[i]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) dentro = !dentro;
    const dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy || 1e-9, s = clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L2); d = Math.min(d, Math.hypot(p[0] - a[0] - s * dx, p[1] - a[1] - s * dy)); }
  return dentro ? -d : d; }
const primeiraPeca = (x, y, ms) => { _nd.set(x / W * 2 - 1, 1 - y / H * 2); RAIO.setFromCamera(_nd, cam); const h = RAIO.intersectObjects(ms, false); return h.length ? h[0].object : null; };
function folgaPecas(k, PT) { const pts = contornoCabeca(k); if (!pts || !PT.rs.length) return null; const lim = LIM.folga * W, X = pts.map(p => p[0]), Y = pts.map(p => p[1]);
  const x0 = Math.min(...X) - lim, x1 = Math.max(...X) + lim, y0 = Math.min(...Y) - lim, y1 = Math.max(...Y) + lim; let best = Infinity, qual = null, vert = true;
  for (const [o, r] of PT.rs) { for (const [xl, dd] of [[r[0], 1], [r[1], -1]]) { if (xl < Math.max(x0, 0) || xl > Math.min(x1, W)) continue; const ya = Math.max(r[2], y0, 0), yb = Math.min(r[3], y1, H);
    for (let y = ya; y <= yb + 1e-6; y += 4) { const d = distContorno([xl, y], pts); if (d >= lim || d >= best) continue; if ([1.5, 4].some(e => primeiraPeca(xl + dd * e, y, PT.ms) === o && primeiraPeca(xl - dd * e, y, PT.ms) !== o)) { best = d; qual = o; vert = true; } } }
    // [r4] o TOPO e a BASE da peça (as bordas horizontais da caixa projetada), com o mesmo critério de borda de verdade: o banco com a cesta
    // logo acima da cabeça (base a 0–20 px do topo dela) passava pelas bordas verticais; agora a distância 2D de qualquer parte da peça ao contorno conta
    if (r[1] - r[0] > SOLTA * (Math.max(...X) - Math.min(...X)) || REDONDA.test(o.geometry.type)) continue;   // só peça solta (caixa na tela ≤ SOLTA × a largura da cabeça) e de quina reta
    for (const [yl, dd] of [[r[2], 1], [r[3], -1]]) { if (yl < Math.max(y0, 0) || yl > Math.min(y1, H)) continue; const xa = Math.max(r[0], x0, 0), xb = Math.min(r[1], x1, W);
      for (let x = xa; x <= xb + 1e-6; x += 4) { const d = distContorno([x, yl], pts); if (d >= lim || d >= best) continue; if ([1.5, 4].some(e => primeiraPeca(x, yl + dd * e, PT.ms) === o && primeiraPeca(x, yl - dd * e, PT.ms) !== o)) { best = d; qual = o; vert = false; } } } }
  return { f: best / W, o: qual, vert }; }
const nomePeca = o => { const c = new THREE.Box3().setFromObject(o).getCenter(V3(0, 0, 0)); return `peça em (${c.x.toFixed(2)}, ${c.y.toFixed(2)}, ${c.z.toFixed(2)})`; };
function folgaCabeca(k) { const pts = contornoCabeca(k); if (!pts) return null; let best = 1e9; for (const F of faixasTela()) for (const p of pts) { const d = distFaixa(p, F); if (d < best) best = d; } return best / W; }
// (8) regra 192 (e 78/130): jump cut se audita. Cada nome do foco visível dos dois lados do corte: no último quadro de um plano e no
//     primeiro do seguinte, a altura do cartão na tela muda < 15% E o centro anda < 10% da largura = ERRO.
let CORTE_ANT = null, CORTE_CUR = null;   // o último quadro de t DIFERENTE: a window.AUDIT chama auditoria() duas vezes no mesmo t (com e sem brilho), e só a 2ª vale
const caixaTela = k => { const P = cards[k].m.position, T = topoCartao(k), a = proj(P.x, P.y, P.z), b = proj(T.x, T.y, T.z); return { h: (b[1] - a[1]) / 2, cx: (a[0] + b[0]) / 2 }; };
// (9) "bate no peito" (regra 7 da revisão): em cada batida a mão SAI do peito pelo menos uma largura de mão (na tela) e volta a ele
// a largura da mão DEITADA desenhada (toon2 maoDeitada, mão esquerda: os dedos para dentro): de u − 18,5 a u + 66,5 (x0 + 12 − 26 − 4,5 … x0 + 12 + 50 + 4,5, com o traço)
const larguraMao = (k, u, v) => { const a = poseCartao(k, u - 18.5, v), b = poseCartao(k, u + 66.5, v), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z); return Math.hypot((qb[0] - qa[0]) * W / 2, (qb[1] - qa[1]) * H / 2); };
const pxCartao = (k, u, v) => { const Wp = poseCartao(k, u, v), q = proj(Wp.x, Wp.y, Wp.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H]; };
function batida(k, t) { const n = Math.floor((t - T.bate) * BAT.f), t0 = T.bate + n / BAT.f, tp = T.bate + (n + .25) / BAT.f;
  const c = bracoPos({ ...SOLTO_O, ...bate(t0, ampBate(t0)) }, -1).mao, m = bracoPos({ ...SOLTO_O, ...bate(tp, ampBate(tp)) }, -1).mao, pc = pxCartao(k, c[0], c[1]), pm = pxCartao(k, m[0], m[1]);
  return { n, tp, desl: Math.hypot(pm[0] - pc[0], pm[1] - pc[1]), mao: larguraMao(k, c[0], c[1]) }; }
// (11) "jejuo" (revisão 2, ponto 1; regras 153 e 93): no plano 10, (a) de TS2 (a cesta parou) até o fim de "semana", a cesta andou na tela
//      ≥ 15% da largura desde onde estava (as duas posições projetadas com a câmera do quadro: o desenho, não o alvo); (b) no empurrão (TS0 a
//      TSC) a mão esquerda do fariseu fica a ≤ 2,5% da largura da caixa da cesta na tela (regra 93: a mão encosta); (c) de TSC até o fim de
//      "semana" o olhar do fariseu vai para o lado OPOSTO ao da cesta (o look com o sinal contrário ao do deslocamento dela na tela)
const pxW = P => { const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H]; };
function empurraTela() { cesta.updateMatrixWorld(true); const a = pxW(V3(CES_X0, 1.5 + BANCO.h + .1, CES_Z)), b = pxW(cesta.getWorldPosition(V3(0, 0, 0)).add(V3(0, .1, 0))), bb = new THREE.Box3().setFromObject(cesta), xs = [], ys = [];
  for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) { const q = pxW(V3(x, y, z)); xs.push(q[0]); ys.push(q[1]); }
  const m = pxW(maoW('fariseu', -1)), dx = Math.max(Math.min(...xs) - m[0], 0, m[0] - Math.max(...xs)), dy = Math.max(Math.min(...ys) - m[1], 0, m[1] - Math.max(...ys));
  return { desl: Math.hypot(b[0] - a[0], b[1] - a[1]) / W, lado: Math.sign(b[0] - a[0]), mao: Math.hypot(dx, dy) / W }; }
// (13) [r6] o PAR p1 e p2 (revisão 5, B1 e B2). A caixa de cada um é a do desenho (±0,35 m, dos pés ao topo da cabeça), no lugar do cartão visível ou,
//      se ele não foi desenhado, no lugar dele em POVO. (a) em todo quadro do templo os dois aparecem ou nenhum, e o lugar de quem não foi desenhado
//      não fica à vista; (b) contra o banco, a cesta e o cofre, na mesma faixa de x: os pés ficam ≥ 2% da altura ACIMA do topo da peça (chão à vista
//      entre os dois) ou a peça, que está na frente, cobre ≥ 30% do corpo (está atrás dela, não em cima); (c) ≥ 1% da largura de lado das cabeças
const PARES = ['p1', 'p2'], MEIO_P = .35; let LUGAR_DX = 0;   // LUGAR_DX: só o teste parLugarLimite mexe
function caixaPar(k) { const P = V(k) ? cards[k].m.position : V3(POVO[k][0] + LUGAR_DX, hEsc(POVO[k][1]), POVO[k][1]), Rr = camR(), dir = cam.getWorldDirection(V3(0, 0, 0)), X = [], Y = [];
  for (const s of [-1, 1]) for (const h of [0, 1.75]) { const Q = V3(P.x + Rr.x * MEIO_P * s, P.y + h, P.z + Rr.z * MEIO_P * s); if (Q.clone().sub(cam.position).dot(dir) < .3) return null; const q = pxW(Q); X.push(q[0]); Y.push(q[1]); }
  const mx = (1 - LIM.moldura) / 2 * W, my = (1 - LIM.moldura) / 2 * H, r = [Math.min(...X), Math.max(...X), Math.min(...Y), Math.max(...Y)];
  return { P, r, vista: r[1] > mx && r[0] < W - mx && r[3] > my && r[2] < H - my }; }
function pesPecas(k) { const c = caixaPar(k); if (!c) return null; const dir = cam.getWorldDirection(V3(0, 0, 0)), D = Q => Q.clone().sub(cam.position).dot(dir), h = c.r[3] - c.r[2], pe = pxW(c.P)[1]; let folga = Infinity, cobre = Infinity;
  for (const o of [cesto.children.find(q => q.isMesh), cesta, cofre]) { if (!o || !visivel(o)) continue; o.updateWorldMatrix(true, true); const bb = new THREE.Box3().setFromObject(o), Q = [];
    for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) Q.push(V3(x, y, z)); if (Q.some(q => D(q) < .3) || Math.min(...Q.map(D)) > D(c.P)) continue; const p = Q.map(pxW);
    for (let i = 0; i <= 14; i++) { const x = lerp(c.r[0], c.r[1], i / 14); let topo = Infinity;   // o topo do contorno (convexo) da caixa da peça nesta coluna da tela
      for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) { const A = p[a], Bq = p[b]; if ((A[0] - x) * (Bq[0] - x) > 0 || Math.abs(A[0] - Bq[0]) < 1e-6) continue; topo = Math.min(topo, lerp(A[1], Bq[1], (x - A[0]) / (Bq[0] - A[0]))); }
      if (topo === Infinity) continue; if (topo >= pe) folga = Math.min(folga, (topo - pe) / H); else cobre = Math.min(cobre, (pe - topo) / h); } }
  return { folga, cobre }; }
function parCabecas(k) { const c = caixaPar(k); let best = Infinity, quem = null; if (c) for (const n of Object.keys(cards)) { if (!V(n) || PARES.includes(n)) continue; const pts = contornoCabeca(n); if (!pts) continue; const X = pts.map(p => p[0]), d = Math.max(Math.min(...X) - c.r[1], c.r[0] - Math.max(...X)) / W; if (d < best) { best = d; quem = n; } } return { d: best, quem }; }
// (12) [r5] continuidade do banco com a cesta (revisão 4, B1: ele estava no 07, sumia no 08 e voltava no 09). Nos três planos, em todo quadro, parte
//      dele fica do lado de dentro da moldura (a borda da regra (10)) e o raio da câmera chega a ele antes de qualquer outra peça; no 08, inteiro
//      dentro da moldura e ao LADO da cabeça do publicano: ≥ 8% da largura de folga na horizontal (o pedido da revisão 4)
function bancoTela() { if (!visivel(cesto)) return null; const PT = pecasTela(), meus = []; cesto.traverse(o => { if (o.isMesh) meus.push(o); });
  const rs = PT.rs.filter(([o]) => meus.includes(o)).map(x => x[1]); if (!rs.length) return null; const r = [0, 1, 2, 3].map(i => (i % 2 ? Math.max : Math.min)(...rs.map(q => q[i])));
  const m = (1 - LIM.moldura) / 2, x0 = Math.max(r[0], m * W), x1 = Math.min(r[1], W - m * W), y0 = Math.max(r[2], m * H), y1 = Math.min(r[3], H - m * H), larg = (x1 - x0) / W, alt = (y1 - y0) / H; let vis = false;
  if (larg > 0 && alt > 0) for (let i = 1; i < 12 && !vis; i++) for (let j = 1; j < 12 && !vis; j++) vis = meus.includes(primeiraPeca(x0 + (x1 - x0) * i / 12, y0 + (y1 - y0) * j / 12, PT.ms));
  const pts = V('publicano') ? contornoCabeca('publicano') : null, X = pts && pts.map(p => p[0]);
  return { r, larg, alt, vis, lado: X ? Math.max(r[0] - Math.max(...X), Math.min(...X) - r[1]) / W : null }; }
function extras(res) {
  // (1) conteúdo: nenhum "mau" mais escuro que um "bom"
  for (const m of MAUS) if (V(m)) for (const b of BONS) if (lumPele(m) < lumPele(b) - LIM.pele) res.caixas.push(`PELE: ${m} mais escuro que ${b} (lum ${lumPele(m).toFixed(2)} < ${lumPele(b).toFixed(2)})`);
  // (2) "lá atrás": no templo, depois de "publicano" (12,74 s), o publicano fica a ≥ 5 m do fariseu e mais longe do santuário
  if (LUGAR === 'templo' && S.t >= T.pubN && S.t < T.ai2 && V('fariseu') && V('publicano')) { const a = cards.fariseu.m.position, b = cards.publicano.m.position, d = Math.hypot(a.x - b.x, a.z - b.z);
    if (d < LIM.laAtras || b.z <= a.z) res.caixas.push(`LÁ ATRÁS: publicano a ${d.toFixed(3)} m do fariseu (< ${LIM.laAtras} m) ou à frente dele`); }
  // (3) "nem consegue levantar os olhos": do "publicano" (12,74) até "aí Jesus" (46,54), o rosto do publicano fica baixo
  if (S.t >= T.pubN && S.t < T.ai2 && V('publicano')) { const po = S.pose.publicano; if ((po.queixo || 0) < LIM.queixo || po.ergue > 0 || po.cima > 0) res.caixas.push(`OLHOS: o publicano ergue o rosto (queixo ${(po.queixo || 0).toFixed(4)} < ${LIM.queixo})`); }
  // (4) "bate no peito": da palavra "bate" (−0,1) ao fim de "peito" (+0,3), a mão esquerda DEITADA no peito (u 225–300, v 490–520: regras 4/183)
  //     em todo quadro em que ela está encostada (antes da 1ª batida e na metade de cada ciclo em que a mão volta e fica no peito)
  const naBatida = S.t >= T.bate && Math.sin((S.t - T.bate) * 2 * Math.PI * BAT.f) > 0;
  if (S.t >= T.bate - .1 && S.t <= T.peitoF + .3 && V('publicano') && !naBatida) { const [u, v] = bracoPos(S.pose.publicano.arms, -1).mao, [u0, u1, v0, v1] = LIM.peito;
    if (!(u >= u0 && u <= u1 && v >= v0 && v <= v1) || !DEITADA.publicano) res.caixas.push(`PEITO: a mão do publicano fora do peito (u ${u.toFixed(1)}, v ${v.toFixed(1)})`); }
  // (5) o rosto manda: contraste rosto × fundo atrás da cabeça ≥ 25 de luminância para todo nome do foco
  for (const k of S.foco) { if (!V(k)) continue; const m = rostoFundo(k); if (!m) continue; if (S.teste === 'contrasteLimite') m.fundo = m.rosto - (LIM.contraste - .01);
    if (Math.abs(m.rosto - m.fundo) < LIM.contraste) res.caixas.push(`ROSTO×FUNDO: ${k} rosto ${m.rosto.toFixed(0)} × fundo ${m.fundo.toFixed(0)} (< ${LIM.contraste})`); }
  // (6) barba (regra 199): nenhuma mão a menos de 3% da largura do contorno da própria barba
  for (const k of Object.keys(cards)) if (V(k) && ELENCO[k].barba && S.pose[k]) { const d = distBarba(k); if (d < LIM.barba) res.caixas.push(`BARBA: mão de ${k} a ${(d * 100).toFixed(2)}% da barba (< 3%)`); }
  // (7) coluna × cabeça: no templo, TODO cartão visível (nomeados e o povo) com a cabeça a ≥ 2% da largura de qualquer peça vertical
  //     (7a) as bordas de dentro das paredes (batentes das portas), que não são lado de nenhuma caixa, pela lista ARESTAS; (7b) todas as peças
  { const PT = pecasTela(); for (const k of Object.keys(cards)) { if (!V(k)) continue; const f = LUGAR === 'templo' ? folgaCabeca(k) : null, g = folgaPecas(k, PT);
    if (f !== null && f < LIM.folga) res.caixas.push(`COLUNA×CABEÇA: ${k} a ${(f * 100).toFixed(3)}% de uma peça vertical (< ${LIM.folga * 100}%)`);
    if (g && g.f < LIM.folga) res.caixas.push(`PEÇA×CABEÇA: ${k} a ${(g.f * 100).toFixed(3)}% ${g.vert ? 'da borda vertical' : 'do topo ou da base'} de uma ${nomePeca(g.o)} (< ${LIM.folga * 100}%)`); } }
  // (8) jump cut (regra 192)
  const agora = Object.fromEntries(Object.keys(cards).filter(V).map(k => [k, caixaTela(k)]));
  if (!CORTE_CUR || CORTE_CUR.t !== S.t) { CORTE_ANT = CORTE_CUR; CORTE_CUR = { cena: S.cena, t: S.t, cx: agora }; }
  if (CORTE_ANT && CORTE_ANT.cena !== S.cena && S.t > CORTE_ANT.t && S.t - CORTE_ANT.t < .05) for (const k of S.foco) { const A = CORTE_ANT.cx[k]; let Bx = agora[k]; if (!A || !Bx) continue;
    if (S.teste === 'corteLimite' && S.cena.startsWith('15')) Bx = { h: A.h * (1 - (LIM.corteTam - .0001)), cx: A.cx + 2 * (LIM.corteDesl - .0001) };
    const dh = Math.abs(Bx.h - A.h) / Math.max(A.h, Bx.h), dx = Math.abs(Bx.cx - A.cx) / 2;
    if (dh < LIM.corteTam && dx < LIM.corteDesl) res.caixas.push(`CORTE (regra 192): ${k} muda ${(dh * 100).toFixed(2)}% de tamanho e anda ${(dx * 100).toFixed(2)}% da largura`); }
  // (10) moldura da parábola (revisão 1; regras 6/156/174): a borda de DENTRO da moldura (lib/fx.js: barra de 0,06 centrada em 0,47, escala 1,02)
  //      fica em ±0,8976 NDC. Em todo quadro com a moldura: cada mão de quem está no foco a ≥ 5% da largura de dentro da moldura dessa borda
  //      (|x|, |y| ≤ 0,8976 × 0,9 = 0,8078), e TODO cartão visível (nomeados e povo: regra 52) inteiro (caixa do desenho e topo da cabeça) do lado de dentro da moldura
  if (PARAB) for (const k of Object.keys(cards)) { if (!V(k) || !S.pose[k]) continue; const mm = LIM.moldura * .9;
    if (S.foco.includes(k)) for (const sd of [-1, 1]) { const Hm = poseCartao(k, ...bracoPos(S.pose[k].arms, sd).mao), q = proj(Hm.x, Hm.y, Hm.z); if (q[2] >= 1) continue;
      let hx = Math.abs(q[0]); if (S.teste === 'molduraLimite' && S.cena.startsWith('07') && sd === 1) hx = mm + .0001;
      if (hx > mm || Math.abs(q[1]) > mm) { res.caixas.push(`MOLDURA: mão de ${k} a menos de 5% da moldura (|x| ${hx.toFixed(4)}, y ${q[1].toFixed(3)}; limite ${mm.toFixed(4)})`); break; } }
    const T = topoCartao(k), P = cards[k].m.position, s = cards[k].m.scale.x, Rr = camR(), xs = [75, 525].flatMap(u => [925, 150].map(v => { const Q = poseCartao(k, u, v); return proj(Q.x, Q.y, Q.z)[0]; }))
      .concat([-1, 1].flatMap(q => [.15, T.y - P.y].map(h => proj(P.x + q * .45 * s * Rr.x, P.y + h, P.z + q * .45 * s * Rr.z)[0])));   /* a mesma caixa que a auditoria usa para "cortado" */ let yT = proj(T.x, T.y, T.z)[1], xm = Math.max(...xs.map(Math.abs));
    const yP = proj(P.x, P.y, P.z)[1]; if (proj(P.x, P.y + 1, P.z)[2] >= 1 || Math.max(...xs) < -1 || Math.min(...xs) > 1 || yT < -1 || yP > 1) continue;   // fora do quadro por inteiro (ou atrás da câmera): não aparece, não é corte
    if (S.teste === 'molduraCaixaLimite' && S.cena.startsWith('19')) xm = LIM.moldura + .0001;
    if (xm > LIM.moldura || yT > LIM.moldura) res.caixas.push(`MOLDURA: ${k} cortado pela moldura (x ${xm.toFixed(3)}, topo ${yT.toFixed(3)}; limite ${LIM.moldura.toFixed(4)})`); }
  //      e o objeto-chave do plano (S.obj: a cesta de pães, o cofre) inteiro do lado de dentro da moldura
  if (PARAB && S.obj) for (const o of S.obj[1]) { const bb = new THREE.Box3().setFromObject(o); let xm = 0, ym = 0;
    for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) { const q = proj(x, y, z); xm = Math.max(xm, Math.abs(q[0])); ym = Math.max(ym, Math.abs(q[1])); }
    if (S.teste === 'molduraObjLimite' && S.cena.startsWith('10')) xm = LIM.moldura + .0001;
    if (xm > LIM.moldura || ym > LIM.moldura) res.caixas.push(`MOLDURA: ${S.obj[0]} cortado pela moldura (x ${xm.toFixed(3)}, y ${ym.toFixed(3)}; limite ${LIM.moldura.toFixed(4)})`); }
  // (11) o empurrão da cesta em "jejuo"
  if (S.cena.startsWith('10') && V('fariseu')) { const e = empurraTela(), fimS = F('semana', 27), lk = S.pose.fariseu.look || 0;
    if (S.t >= TS2 && S.t <= fimS && e.desl < LIM.empurra) res.caixas.push(`EMPURRA: a cesta andou ${(e.desl * 100).toFixed(3)}% da largura (< ${LIM.empurra * 100}%)`);
    if (S.t >= TS0 && S.t <= TSC && e.mao > LIM.encosta) res.caixas.push(`EMPURRA: a mão do fariseu a ${(e.mao * 100).toFixed(3)}% da largura da cesta (> ${LIM.encosta * 100}%): não encosta`);
    if (S.t >= TSC && S.t <= fimS && !(lk * e.lado < 0)) res.caixas.push(`EMPURRA: o fariseu não olha para o lado oposto ao da cesta (look ${lk.toFixed(4)}, a cesta foi para ${e.lado < 0 ? 'a esquerda' : 'a direita'})`); }
  // (12) [r5] o banco com a cesta (revisão 4, B1)
  if (/^0[789] /.test(S.cena)) { const b = bancoTela(), mb = LIM.moldura;
    if (!b || !b.vis) res.caixas.push(`BANCO: o banco com a cesta não aparece no ${S.cena.slice(0, 2)} (ele está no 07, no 08 e no 09)${b ? ` (dentro da moldura: ${b.larg.toFixed(4)} × ${b.alt.toFixed(4)})` : ''}`);
    else if (S.cena.startsWith('08')) { if (b.lado !== null && b.lado < LIM.bancoLado) res.caixas.push(`BANCO: a ${(b.lado * 100).toFixed(3)}% da largura, de lado, da cabeça do publicano (< ${LIM.bancoLado * 100}%)`);
      if (Math.max(...b.r.slice(0, 2).map(x => Math.abs(x / W * 2 - 1)), ...b.r.slice(2).map(y => Math.abs(1 - y / H * 2))) > mb) res.caixas.push(`BANCO: cortado pela moldura no 08`); } }
  // (13) [r6] o par p1 e p2 (revisão 5, B1 e B2)
  if (LUGAR === 'templo') { const C = PARES.map(caixaPar), ap = PARES.map((k, i) => V(k) && !!C[i] && C[i].vista);
    if (ap[0] !== ap[1]) res.caixas.push(`PAR: só ${ap[0] ? 'p1' : 'p2'} aparece (os dois ou nenhum)`);
    PARES.forEach((k, i) => { if (!V(k) && C[i] && C[i].vista) res.caixas.push(`PAR: o lugar de ${k} está à vista e vazio (x ${C[i].r[0].toFixed(1)} a ${C[i].r[1].toFixed(1)} px)`); if (!ap[i]) return;
      const p = pesPecas(k), q = parCabecas(k); if (p.folga < LIM.pes) res.caixas.push(`PÉS: ${k} a ${(p.folga * 100).toFixed(3)}% da altura acima do topo de uma peça (< ${LIM.pes * 100}%): parece em cima dela`);
      if (p.cobre < LIM.pesCobre) res.caixas.push(`PÉS: ${k} com só ${(p.cobre * 100).toFixed(3)}% do corpo coberto pela peça da frente (< ${LIM.pesCobre * 100}%): parece em cima dela`);
      if (q.d < LIM.parCab) res.caixas.push(`PAR×CABEÇA: ${k} a ${(q.d * 100).toFixed(3)}% da largura, de lado, da cabeça de ${q.quem} (< ${LIM.parCab * 100}%)`); }); }
  // (9) bater no peito: cada batida tira a mão do peito ≥ 1 largura de mão (na tela), de "bate" até o fim de "peito" (+0,3)
  if (S.t >= T.bate && S.t <= T.peitoF + .3 && V('publicano')) { const b = batida('publicano', S.t); if (b.tp <= T.peitoF + .3) {
    if (b.desl < b.mao * LIM.batida) res.caixas.push(`BATIDA: a mão sai do peito ${b.desl.toFixed(1)} px, menos que uma largura de mão (${b.mao.toFixed(1)} px)`); } }
}
function teste(Tn, t) {
  if (Tn === 'peleLimite') { const h = ELENCO.publicano.pele, g = parseInt(h.slice(3, 5), 16) - 1; ELENCO.fariseu.pele = h.slice(0, 3) + g.toString(16).padStart(2, '0') + h.slice(5); }   // o fariseu UM ponto de verde mais escuro que o publicano
  if (Tn === 'laAtrasLimite' && V('fariseu') && V('publicano')) { const a = cards.fariseu.m.position, b = cards.publicano.m.position, dx = b.x - a.x, dz = b.z - a.z, n = Math.hypot(dx, dz), f = (LIM.laAtras - .001) / n; b.set(a.x + dx * f, b.y, a.z + dz * f); }
  if (Tn === 'olhosLimite' && V('publicano')) S.pose.publicano.queixo = LIM.queixo - .0001;
  if (Tn === 'peitoLimite' && V('publicano') && S.t >= T.bate - .1 && S.t <= T.peitoF + .3) S.pose.publicano.arms = { ...S.pose.publicano.arms, ...ikRamo(-1, 262, LIM.peito[3] + 1, -1) };
  if (Tn === 'barbaLimite' && V('fariseu') && S.cena.startsWith('09')) {   // a mão esquerda do fariseu desce até ficar a 2,99% da barba
    let lo = 470, hi = 680; const pe = () => S.pose.fariseu; for (let i = 0; i < 40; i++) { const v = (lo + hi) / 2; pe().arms = { ...pe().arms, ...ikRamo(-1, 262, v, -1) }; if (distBarba('fariseu') < LIM.barba - .0001) lo = v; else hi = v; }
    pe().arms = { ...pe().arms, ...ikRamo(-1, 262, lo, -1) }; }
  if (Tn === 'colunaLimite' && S.cena.startsWith('14') && V('publicano')) { const pts = contornoCabeca('publicano'); if (pts) { const p = pts.reduce((x, y) => y[0] > x[0] ? y : x), X = p[0] + LIM.folga * W - .01 + 4;
    VIRT.push([[X, p[1] - 200, 4], [X, p[1] + 200, 4]]); } }
  // (7b) o banco e a cesta de volta onde estavam na rodada 2 (x −0,8; z −2,45) e a câmera do 13 da rodada 2: o banco atrás da cabeça
  if (Tn === 'bancoCabeca' && S.cena.startsWith('13')) { const sp = S.camSpec; camMove(t, sp.a, sp.b, ...C13_R2); cesto.position.set(-.8, 1.5, -2.45); cesto.updateMatrixWorld(true); }
  // (7b) [r4] a câmera do 08 da rodada 3 (o banco com a cesta em cima da cabeça do publicano, base a 0–20 px do topo dela)
  if (Tn === 'bancoCabeca08' && S.cena.startsWith('08')) { const sp = S.camSpec; camMove(t, sp.a, sp.b, ...C08_R3); cesto.visible = true; cesto.updateMatrixWorld(true); }
  // (7b) [r4] no limite: com a câmera do 08 da r3, o banco (com a cesta) sobe, a partir do lugar dele, até a folga do TOPO/BASE ficar 0,0001 abaixo de 2%
  if (Tn === 'pecaTopoLimite' && S.cena.startsWith('08') && V('publicano')) { const sp = S.camSpec; camMove(t, sp.a, sp.b, ...C08_R3); cesto.visible = true; const y0 = 1.5,   /* a altura do banco no lugar (a de cada quadro parte dela, não da do quadro anterior) */
      f = dy => { cesto.position.y = y0 + dy; cesto.updateMatrixWorld(true); const g = folgaPecas('publicano', pecasTela()); return g ? g.f : Infinity; }, alvo = LIM.folga - 1e-4;
    let ok = 0, ruim = null; for (let i = 1; i <= 80 && ruim === null; i++) if (f(i * .05) >= alvo) ruim = i * .05;
    if (ruim !== null) { ok = ruim - .05; for (let i = 0; i < 40; i++) { const m = (ok + ruim) / 2; if (f(m) < alvo) ok = m; else ruim = m; } } f(ruim === null ? 0 : ok); }
  // (7b) no limite: o banco (com a cesta) anda de lado, a partir do lugar dele, até a folga da cabeça do publicano ficar 0,0001 abaixo de 2%
  if (Tn === 'pecaLimite' && S.cena.startsWith('13') && V('publicano')) { const x0 = cesto.position.x, f = dx => { cesto.position.x = x0 + dx; cesto.updateMatrixWorld(true); const g = folgaPecas('publicano', pecasTela()); return g ? g.f : Infinity; }, alvo = LIM.folga - 1e-4;
    let ok = 0, ruim = null; for (let i = 1; i <= 60 && ruim === null; i++) for (const sg of [-1, 1]) if (ruim === null && f(sg * i * .05) < alvo) ruim = sg * i * .05;
    if (ruim !== null) { ok = ruim - Math.sign(ruim) * .05; for (let i = 0; i < 40; i++) { const m = (ok + ruim) / 2; if (f(m) < alvo) ruim = m; else ok = m; } } f(ruim === null ? 0 : ruim); }
  // (12) [r5] o caso da rodada 4: o banco some no 08
  if (Tn === 'bancoSome08' && S.cena.startsWith('08')) cesto.visible = false;
  // (12) no limite: no 08 o banco anda para a esquerda, a partir do lugar dele, até ficar 0,0001 abaixo de 8% da largura da cabeça do publicano
  if (Tn === 'bancoLadoLimite' && S.cena.startsWith('08') && V('publicano')) { let lo = 0, hi = -3; const f = dx => { cesto.position.x = BANCO.x + dx; cesto.updateMatrixWorld(true); return bancoTela().lado; };
    for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (f(m) < LIM.bancoLado - 1e-4) hi = m; else lo = m; } f(hi); }
  // (12) no limite: no 09 o banco anda para a esquerda até a borda direita dele ficar 0,0001 da largura para fora da borda de dentro da moldura
  if (Tn === 'bancoBordaLimite' && S.cena.startsWith('09')) { let lo = 0, hi = -3; const f = dx => { cesto.position.x = BANCO.x + dx; cesto.updateMatrixWorld(true); const b = bancoTela(); return b ? b.larg : -1; };
    for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (f(m) < -1e-4) hi = m; else lo = m; } f(hi); }
  // (13) [r6] os casos da rodada 5: 07 (câmera e lugares da r5: a mulher em pé no banco) e 10 (os lugares da r5: p1 não cabia e saía, p2 ficava só)
  const R5 = { p1: [-2.05, -8.9], p2: [-1.35, -9.4] }, noR5 = () => PARES.forEach(k => cards[k] && cards[k].m.position.set(R5[k][0], hEsc(R5[k][1]), R5[k][1]));
  if (Tn === 'pesBanco07' && S.cena.startsWith('07')) { const sp = S.camSpec; camMove(t, sp.a, sp.b, ...C07_R5); noR5(); }
  if (Tn === 'parSo10' && S.cena.startsWith('10') && cards.p1) { noR5(); cards.p1.m.visible = false; }
  // (13c) a câmera do 13 da r5 com o par desenhado: p1 em cima da cabeça do publicano
  if (Tn === 'parCabeca13' && S.cena.startsWith('13')) { const sp = S.camSpec; camMove(t, sp.a, sp.b, ...C13_R5); }
  // (13) no limite: anda de 0 em passos até a medida f passar para baixo de alvo e refina; acaba do lado que falha
  const ate = (f, alvo, passo) => { let ok = 0, ruim = null; for (let i = 1; i <= 120 && ruim === null; i++) if (f(i * passo) < alvo) ruim = i * passo; else ok = i * passo; if (ruim === null) { f(0); return; } for (let i = 0; i < 45; i++) { const m = (ok + ruim) / 2; if (f(m) < alvo) ruim = m; else ok = m; } f(ruim); };
  // (13a) no 11 (os dois fora) o lugar do par anda para a direita até entrar 0,02 px na parte de dentro da moldura
  if (Tn === 'parLugarLimite' && S.cena.startsWith('11')) ate(d => { LUGAR_DX = d; return (1 - LIM.moldura) / 2 * W - caixaPar('p2').r[1]; }, -.02, .02);
  // (13b) no 07 o banco sobe até os pés de um deles ficarem 0,0001 abaixo de 2%; no 08 ele desce até cobrir 0,0001 menos que 30% do corpo
  if (Tn === 'pesLimite' && S.cena.startsWith('07')) ate(d => { cesto.position.y = 1.5 + d; return Math.min(...PARES.map(k => pesPecas(k).folga)); }, LIM.pes - 1e-6, .01);
  if (Tn === 'pesCobreLimite' && S.cena.startsWith('08')) ate(d => { cesto.position.y = 1.5 - d; return Math.min(...PARES.map(k => pesPecas(k).cobre)); }, LIM.pesCobre - 1e-6, .01);
  // (13c) no 13 p1 anda para o publicano até ficar 0,0001 abaixo de 1% da largura da cabeça dele
  if (Tn === 'parCabecaLimite' && S.cena.startsWith('13') && V('p1')) { const x0 = cards.p1.m.position.x; ate(d => { cards.p1.m.position.x = x0 - d; return parCabecas('p1').d; }, LIM.parCab - 1e-6, .01); }
  // (11a) no limite: a cesta só anda até 0,0001 abaixo de 15% da largura
  if (Tn === 'empurraLimite' && S.cena.startsWith('10') && S.t >= TS2) { const x0 = CES_X0 - BANCO.x; let lo = 0, hi = cesta.position.x - x0;
    for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; cesta.position.x = x0 + m; if (empurraTela().desl < LIM.empurra - 1e-4) lo = m; else hi = m; } cesta.position.x = x0 + lo; }
  // (11b) no limite: no empurrão, a cesta afastada da mão até 0,0001 além de 2,5% da largura
  if (Tn === 'contatoLimite' && S.cena.startsWith('10') && S.t >= TS0 && S.t <= TSC) { const x1 = cesta.position.x; let lo = 0, hi = -.6;
    for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; cesta.position.x = x1 + m; if (empurraTela().mao <= LIM.encosta + 1e-4) lo = m; else hi = m; } cesta.position.x = x1 + hi; }
  // (11c) no limite: o olhar no meio (look 0), nem para longe da cesta
  if (Tn === 'olharLimite' && S.cena.startsWith('10') && V('fariseu')) S.pose.fariseu.look = 0;
  // (9) no limite: a amplitude da batida reduzida até o deslocamento ficar 0,0001 abaixo de uma largura de mão (a medida refeita no desenho)
  if (Tn === 'batidaLimite' && V('publicano') && S.t >= T.bate && S.t <= T.peitoF + .3) { let lo = .2, hi = 1;
    for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; AMP_T = m; const b = batida('publicano', S.t); if (b.desl < b.mao * LIM.batida * (1 - 1e-4)) lo = m; else hi = m; } AMP_T = lo; }
  if (Tn === 'rostoFundo' && S.cena.startsWith('06')) { const k = 'fariseu', Fw = poseCartao(k, 300, 292), c = new THREE.Color(ELENCO[k].pele).multiply(new THREE.Color(L));   // um painel da cor do rosto atrás da cabeça
    if (!teste.painel) { teste.painel = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), new THREE.MeshBasicMaterial({ color: c, toneMapped: false })); M.scene.add(teste.painel); }
    const P2 = Fw.clone().add(Fw.clone().sub(cam.position).normalize().multiplyScalar(.6)); teste.painel.position.copy(P2); teste.painel.lookAt(cam.position); }
}
const desenhaP = t => { PARAB = false; LUGAR_DX = 0; VIRT.length = 0; cesto.visible = true; cesta.position.x = CES_X0 - BANCO.x + empurraX(t); desenha(t); if (PARAB) moldura(true); };   // a cesta no lugar DESTE quadro; a moldura acompanha a câmera dele   // a moldura acompanha a câmera DESTE quadro
contrato({ DUR: TL.DUR, render: desenhaP, extras, teste, nuvensDoPlano: () => {},
  cita: [[W0.jesus[0], W0.justo[1], ['jesus', 'j1', 'j2']], [W0.olhando[0], W0.ne[1], ['j1', 'j2', 'pobre']], [W0.manda[0], W0.homens[1], ['jesus']],
    [W0.fariseu[0], W0.fariseu[1], ['fariseu']], [W0.publicano[0], W0.publicano[1], ['publicano']], [W0.E[0], T.deus1, ['fariseu']], [T.povo, T.nem1, ['fariseu']],
    [T.pub2, T.e3, ['fariseu', 'publicano']], [T.e3, T.o3, ['fariseu']], [T.o3, T.ai2, ['publicano']], [T.ai2, T.quem1, ['jesus']], [T.quem1, T.nao2, ['publicano']],
    [T.nao2, T.e5, ['fariseu']], [T.e5, T.quem2, ['jesus']], [T.quem2, T.quem3, ['fariseu']], [T.quem3, T.no, ['publicano']]] });
