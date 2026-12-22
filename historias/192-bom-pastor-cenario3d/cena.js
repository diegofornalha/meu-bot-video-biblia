// 192 · O Bom Pastor e a Porta das Ovelhas (João 10,1-18) — cenário em 3D (lib/mundo3d.js), personagens 2D (cartões).
// Lugares próprios desta história (nenhum do piloto 182): a ENCOSTA de pasto onde Jesus fala ao povo, com um aprisco de campo (muro redondo de pedra
// seca: a abertura é a "porta"), o CURRAL da aldeia com portão de madeira, a casinha do porteiro e a aldeia atrás (a parábola, no tom dourado da
// lembrança), e o PASTO em colinas com o caminho (a parábola; ao entardecer, o lobo passa LÁ LONGE na crista, sem ataque).
import { S } from './lib/estado.js';
import { ease, lerp, clamp, sm, rnd } from './lib/math.js';
import { elenco, pessoa, cards, passo, poseCartao, topoCartao, rostoCartao, maoNo } from './lib/cast.js';
import { gesto, reta, flexiona, ikG, bracoPos, SOLTO_O, PERGUNTA, corre, conchaDe } from './lib/arms.js';
import { TU_D, TU_E, PEITO_I, PALMAS_C, LIVRE, CONCHA_P, ABRE_P, NAO_J, conchaDoPeito } from './lib/poses.js';
import { B, fala } from './lib/expr.js';
import { camAt, camMove } from './lib/camera.js';
import { tempos } from './lib/timeline.js';
import { contrato } from './lib/audit-page.js';
import { proj, cam, key, W, H } from './lib/stage.js';
import * as M from './lib/mundo3d.js';
const { THREE, V3, mat, bloco, parede, poe3, scene } = M;

const TL = await tempos('./172_bom-pastor-porta-ovelhas_timestamps.json'), P = TL.palavra, F = TL.fim;
TL.chaves(['falando', 'galera', 'bancar', 'guia', 'ninguem', 'entende', 'solta', 'porta', 'curral', 'subindo', 'canto', 'ladrao', 'torto', ['pastor', 1], ['entra', 2], ['porta', 2], 'porteiro', 'abre',
  'chama', 'nome', 'frente', 'seguem', 'reconhecem', 'voz', 'estranho', 'acompanham', 'correm', 'boia', 'parabola', 'chega', ['porta', 3], ['ovelhas', 2], ['entra', 3], 'salvo', ['entra', 4], 'sai', 'pasto',
  'contrasta', ['ladrao', 2], 'roubar', 'matar', 'destruir', 'vim', ['vida', 1], 'abundancia', 'fundo', ['pastor', 2], ['vida', 3], 'mercenario', 'lobo', ['chegando', 2], 'larga', 'tudo', 'importa',
  'outras', 'aprisco', 'conduzir', 'rebanho', ['pastor', 4], 'coragem', 'calma', 'tira', ['vida', 4], 'dou', 'retomo', 'estranha', 'cuidado', ['pessoal', 2], 'fim']);

// ═════════ ELENCO ═════════ (Jesus de túnica clara com a barra cor de telha, como na série; ninguém "mau" marcado pela pele: o ladrão, o estranho e o mercenário têm a pele dos demais)
elenco({
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', faixa: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  g1: { pele: '#dcae88', manto: '#34488a', barra: '#e0c070', faixa: '#e0c070', cabelo: '#2a1a14', estilo: 'curto', barba: '#2a1a14', capuz: '#d8ceb0' },
  g2: { pele: '#d8a880', manto: '#7a3a5a', barra: '#e8d8b0', faixa: '#e8d8b0', cabelo: '#8a7a6a', estilo: 'curto', barba: '#9a8a7a', rugas: true, capuz: '#c8b48c' },
  p1: { pele: '#c89a70', manto: '#b8662e', faixa: '#5a3a20', cabelo: '#2a1a12', estilo: 'curto', barba: '#2a1a12' },
  p2: { pele: '#dcae88', manto: '#a24a6a', faixa: '#e8d8b0', cabelo: '#4a2a1a', estilo: 'longo', capuz: '#e8d0b8', cilios: true },
  p3: { pele: '#c49468', manto: '#3f7a5a', faixa: '#e0c070', cabelo: '#1a1210', estilo: 'curto' },
  p4: { pele: '#d8aa84', manto: '#7a6a9a', faixa: '#4a3a5a', cabelo: '#d8d0c4', estilo: 'curto', barba: '#d8d0c4', rugas: true },
  p5: { pele: '#c8966c', manto: '#c8a040', faixa: '#6a3a20', cabelo: '#2a1c14', estilo: 'longo', capuz: '#5a7aa0', cilios: true },
  p6: { pele: '#e0b490', manto: '#5a8aa8', faixa: '#e8d8b0', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  p7: { pele: '#c8986c', manto: '#8a5a9a', faixa: '#e0c070', cabelo: '#2a1a12', estilo: 'curto', barba: '#2a1a12' },
  p8: { pele: '#e0b490', manto: '#4a8a6a', faixa: '#e8d8b0', cabelo: '#5a3a24', estilo: 'longo', capuz: '#d8b8a0', cilios: true },
  p9: { pele: '#d0a078', manto: '#c86a5a', faixa: '#5a3a20', cabelo: '#d8d0c4', estilo: 'curto', barba: '#d8d0c4', rugas: true },
  pastor: { pele: '#c8946a', manto: '#9a6a3e', barra: '#e6d2a4', faixa: '#4a3020', cabelo: '#3a2416', estilo: 'curto', barba: '#3a2416', capuz: '#ece2c8' },
  porteiro: { pele: '#dcae88', manto: '#6a7a4a', barra: '#e0c070', faixa: '#e0c070', cabelo: '#d8d0c4', estilo: 'curto', barba: '#e0dad0', rugas: true },
  ladrao: { pele: '#d6a880', manto: '#6a6470', barra: '#4a4450', faixa: '#3a3440', cabelo: '#3a2a20', estilo: 'curto', capuz: '#58525e' },
  estranho: { pele: '#e0b490', manto: '#c86a3a', barra: '#f0d070', faixa: '#f0d070', cabelo: '#2a1a12', estilo: 'curto', barba: '#2a1a12', capuz: '#e8c860' },
  mercenario: { pele: '#d8aa84', manto: '#8a7a5a', faixa: '#5a4a30', cabelo: '#6a4a2a', estilo: 'curto', barba: '#6a4a2a' },
}, { jesus: 2.4, g1: 2.0, g2: 2.0, p1: 2.0, p2: 2.0, p3: 2.0, p4: 1.8, p5: 1.8, p6: 1.8, p7: 1.8, p8: 1.8, p9: 1.8, pastor: 2.2, porteiro: 2.0, ladrao: 2.2, estranho: 2.2, mercenario: 2.2 });
M.cartoesNoMundo();
const POVO = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'];

// ═════════ LUZ (um clima por lugar e hora) ═════════
// ENCOSTA: manhã clara (céu azul, capim verde-dourado). A PARÁBOLA: o dourado da lembrança (céu de mel, névoa âmbar). O fim: tarde quente.
const DIA = { top: '#5a92ec', mei: '#9cc4f4', hor: '#d6e6f6', hs: '#fff2dc', hg: '#6a7440', hi: 1.0, kc: '#fff0d4', ki: 3.3, sol: [9, 12, 9], fog: '#a8ccf4', fn: 34, ff: 190, luz: '#fff6ea', exp: .76, ext: 16 };
const OURO = { top: '#e0965a', mei: '#f6c47e', hor: '#ffe4ae', hs: '#ffe4c0', hg: '#8a6a3a', hi: 1.0, kc: '#ffc47c', ki: 3.6, sol: [-12, 8, 9], fog: '#f0c690', fn: 30, ff: 170, luz: '#fff2dc', exp: .88, ext: 16 };
const OCASO = { top: '#a07ccc', mei: '#f2a68a', hor: '#ffcc98', hs: '#f4ccb4', hg: '#7a5a46', hi: 1.15, kc: '#ffa868', ki: 3.4, sol: [-14, 5, 7], fog: '#e8a88a', fn: 30, ff: 170, luz: '#fff0e2', exp: 1.2, ext: 18 };
const TARDE = { top: '#5a86de', mei: '#8ab4ee', hor: '#cfe2f6', hs: '#ffe4c8', hg: '#7a5e3a', hi: 1.0, kc: '#ffbe7a', ki: 3.4, sol: [-13, 7, 8], fog: '#e8c8a0', fn: 34, ff: 190, luz: '#fff2e4', exp: .9, ext: 16 };
let L, LUGAR = '';
const OUROS = ['curral', 'pasto'];   // os lugares da parábola (o tom dourado da lembrança: regra 59)
// exposição do MUNDO por plano (os cartões não passam pelo mapa de tons: baixar o exp escurece só o fundo atrás do rosto — regra 4 do guia, "o rosto manda")
const EXPF = { '01': .75, '02': .85, '03': .8, '06': .8, '08': .75, '09': .8, '10': .75, '14': .85, '19': .8, '21': .85, '23': .7, '24': .72, '25': .72, '26': .72, '28': .85, '29': .75, '33': .9 };
let CLIMA = null;
const vai = (n, C, alvo) => { M.mostra(n); LUGAR = n; const f = EXPF[S.cena.slice(0, 2)] ?? 1; CLIMA = C; L = M.clima(f === 1 ? C : { ...C, exp: C.exp * f }, alvo); S.fora = true; };
// o sol vai para trás do que se filma, um pouco de lado: a sombra de cada um cai para a frente e para o lado, à vista (regra 3 do guia)
const SOL_LADO = { '06': -1, '19': -1, '20': -1, '22': -1, '24': -1, '25': -1, '26': -1, '32': 1.6 };
// no pôr do sol do pasto o sol baixo ficava atrás da crista e o capim da frente inteiro na sombra: o sol um pouco mais alto nesses planos
const SOL_ALT = { '24': 1.8, '25': 1.8, '26': 1.8 };
function ajustaSol() { if (!CLIMA) return; const f = cam.getWorldDirection(new THREE.Vector3()).setY(0).normalize(), a = (SOL_LADO[S.cena.slice(0, 2)] ?? 1) * .65, c = Math.cos(a), s = Math.sin(a);
  const d = V3(f.x * c - f.z * s, 0, f.x * s + f.z * c), dh = Math.hypot(CLIMA.sol[0], CLIMA.sol[2]); key.position.copy(key.target.position).addScaledVector(d, dh).add(V3(0, CLIMA.sol[1] * (SOL_ALT[S.cena.slice(0, 2)] ?? 1), 0)); key.updateMatrixWorld(); }

// ═════════ AJUDANTES ═════════
const POSE_X = {};   // a pose inteira de cada um neste quadro (para as regras próprias)
S.resets.push(() => { for (const k in POSE_X) delete POSE_X[k]; });
const G = (k, x, z, p, y = 0) => { const s = S.esc[k] || 1; pessoa(k, x, z, { e: 'serenoN', blink: B(S.t, k.length * 7 + x * 3), look: 0, semSombra: true, ...SOLTO_O, ...p }, L, y);
  POSE_X[k] = p; if (!p.semContato) M.contatoEm(x, y, z, .95 * s, .6 * s); };
const nod = (t, t0, d = .6) => t > t0 && t < t0 + d ? 24 * Math.sin(Math.PI * (t - t0) / d) : 0;   // aceno de cabeça (sim)
const nega = (t, a, b) => t > a && t < b ? 14 * Math.sin((t - a) * 11) * Math.sin(Math.PI * (t - a) / (b - a)) : 0;   // balança a cabeça (não)
// poses aprovadas da lib: TU_D/TU_E (a mão estendida, palma PARA CIMA: regras 58/75), PEITO_I (a mão no peito, alta: regras 4/82/183), CONCHA_P/conchaDoPeito, ABRE_P, LIVRE
const PEITO_M = PEITO_I, PALMA_D = TU_D, PALMA_E = TU_E, CHAMA_D = TU_D;
const peitoA = k => flexiona(SOLTO_O, PEITO_I, k);                 // sobe ao peito pelo caminho aprovado (o cotovelo junto do corpo)
const doPeitoPara = (Bp, k1, k2) => k2 > 0 ? gesto(Bp, k2) : flexiona(SOLTO_O, PEITO_I, 1 - k1);   // do peito, desce (flexiona ao contrário) e sobe ao gesto (gesto)
const deGestoPara = (A, Bp, k1, k2) => k2 > 0 ? gesto(Bp, k2) : gesto(A, 1 - k1);                  // de um gesto a outro, passando pelo braço solto
// andar com velocidade constante: o passo só com o deslocamento (a regra do "passo parado" mede ≥ 0,5 m/s)
const lin = (t, a, b) => clamp((t - a) / (b - a));

// ═════════ OVELHAS em 3D (lã em tufos com relevo, cara, orelhas e olhos; sem contorno de tinta) ═════════
const TUFO = new THREE.IcosahedronGeometry(1, 2);
{ const p = TUFO.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), f = 1 + .1 * Math.sin(x * 9.1 + y * 7.3) * Math.cos(z * 8.7 - y * 3.1); p.setXYZ(i, x * f, y * f, z * f); } TUFO.computeVertexNormals(); }
const OLHO_B = new THREE.MeshBasicMaterial({ color: '#f2eee6' }), OLHO_P = new THREE.MeshBasicMaterial({ color: '#16121a' });
const PATA = new THREE.CylinderGeometry(.045, .038, .36, 8), CASCO = new THREE.CylinderGeometry(.048, .054, .06, 8), CABECA_OV = new THREE.SphereGeometry(.15, 20, 14), ESF = new THREE.SphereGeometry(1, 12, 8);
function ovelha3(la, cara) { const G0 = new THREE.Group(); G0.visible = false; scene.add(G0);
  const mL = mat('estuque', la, { metros: .3, bumpScale: 5 }), mC = mat('liso', cara, { roughness: .75 }), mP = mat('liso', '#2a2226', { roughness: .6 });
  const corpo = new THREE.Group(); G0.add(corpo);
  for (const [x, y, z, r] of [[0, .56, 0, .3], [-.24, .58, .1, .25], [.22, .6, -.08, .25], [-.08, .74, 0, .26], [.15, .72, .1, .23], [-.3, .54, -.1, .23], [.28, .55, .12, .21], [0, .52, -.16, .23], [-.04, .5, .16, .23]]) poe3(corpo, TUFO, mL, x, y, z, { s: r });
  poe3(corpo, TUFO, mL, -.42, .62, 0, { s: .09 });
  const pernas = []; for (const [x, z] of [[-.22, .12], [-.22, -.12], [.22, .12], [.22, -.12]]) { const Pq = new THREE.Group(); Pq.position.set(x, .4, z); G0.add(Pq); poe3(Pq, PATA, mC, 0, -.18, 0); poe3(Pq, CASCO, mP, 0, -.37, 0); pernas.push(Pq); }
  const Hd = new THREE.Group(); G0.add(Hd);
  poe3(Hd, CABECA_OV, mC, .08, 0, 0, { s: [1.3, 1.0, .92] }); poe3(Hd, TUFO, mL, -.02, .13, 0, { s: .11 });
  for (const s of [-1, 1]) { poe3(Hd, ESF, mC, -.01, .05, s * .17, { s: [.05, .03, .11], r: [s * .35, 0, 0] });
    poe3(Hd, ESF, OLHO_B, .15, .05, s * .088, { s: .042, sombra: false }); poe3(Hd, ESF, OLHO_P, .182, .05, s * .1, { s: .024, sombra: false }); }
  poe3(Hd, ESF, mat('liso', '#c88a8a'), .27, -.05, 0, { s: [.018, .015, .04], sombra: false });
  const o = { G: G0, Hd, pernas, corpo };
  o.em = (x, y, z, r) => { G0.position.set(x, y, z); G0.rotation.y = r; return o; };
  o.pose = (fase = 0, k = 0, cab = 0, ergue = 0) => { pernas.forEach((Pq, i) => { Pq.rotation.z = .4 * k * Math.sin(fase + [0, Math.PI, Math.PI, 0][i]); }); corpo.position.y = .015 * k * Math.abs(Math.sin(fase));
    Hd.position.set(.36 + .07 * cab, .72 - .34 * cab + .06 * ergue + corpo.position.y, 0); Hd.rotation.z = -1.0 * cab + .25 * ergue; };
  o.pose(); return o; }
const REB_A = Array.from({ length: 26 }, (_, i) => ovelha3(['#f6f1e6', '#f2ecdf', '#faf6ee'][i % 3], ['#4a4248', '#5a4e4a', '#3e383e'][i % 3]));   // o rebanho de Jesus / do pastor
const REB_B = Array.from({ length: 12 }, (_, i) => ovelha3(['#f2e2c2', '#eedcb8'][i % 2], ['#9a7454', '#8a6a4c'][i % 2]));                     // "outras ovelhas": lã cor de creme, cara castanha clara
const OVELHAS = [...REB_A, ...REB_B];
S.resets.push(() => { for (const o of OVELHAS) o.G.visible = false; });
let OV_VIS = [];   // as ovelhas deste quadro (posição no chão, para as regras próprias)
S.resets.push(() => { OV_VIS = []; });
// ov(o, x, z, giro, { fase, k, cab, ergue }): põe a ovelha com os cascos no chão do lugar
// ov(o, x, z, giro, { fase, k, cab, ergue, s }): a ovelha com os quatro cascos no chão do lugar (a altura é a média do chão sob os cascos; o corpo inclina com o terreno)
const ov = (o, x, z, r, q = {}) => { const h = hDe(LUGAR), s = q.s || 1, fx = Math.cos(r), fz = -Math.sin(r), sx = Math.sin(r), sz = Math.cos(r), a = .22 * s, c = .12 * s;
  const hf = h(x + fx * a, z + fz * a), hb = h(x - fx * a, z - fz * a), hl = h(x + sx * c, z + sz * c), hr = h(x - sx * c, z - sz * c), y = (hf + hb + hl + hr) / 4;
  o.G.rotation.order = 'YXZ'; o.em(x, y, z, r); o.G.rotation.z = Math.atan2(hf - hb, 2 * a); o.G.rotation.x = -Math.atan2(hl - hr, 2 * c); o.G.scale.setScalar(s);
  o.pose(q.fase || 0, q.k || 0, q.cab || 0, q.ergue || 0); o.G.visible = true; o.G.updateMatrixWorld(true);
  const g = Math.min(...o.pernas.map(Pq => { const c = Pq.localToWorld(V3(0, -.4, 0)); return c.y - h(c.x, c.z); })); o.G.position.y -= g; o.G.updateMatrixWorld(true);   // o casco mais baixo encosta no chão (andando, as patas que balançam sobem)
  OV_VIS.push({ o, x, y: o.G.position.y, z }); return o; };
const rumo = (dx, dz) => Math.atan2(-dz, dx);   // o giro que faz a ovelha olhar para (dx, dz)

// ═════════ O LOBO (cinza, de perfil, rabo baixo, boca fechada; só passa LÁ LONGE: sem ataque) ═════════
const LOBO = (() => { const G0 = new THREE.Group(); G0.visible = false; scene.add(G0);
  const m = mat('estuque', '#8c8892', { metros: .4, bumpScale: 3 }), mb = mat('estuque', '#d8d2c8', { metros: .4, bumpScale: 2 }), mE = mat('liso', '#2e2a30');
  poe3(G0, new THREE.SphereGeometry(1, 28, 18), m, -.04, .64, 0, { s: [.5, .2, .18] }); poe3(G0, new THREE.SphereGeometry(1, 20, 14), m, .3, .68, 0, { s: [.25, .23, .19] }); poe3(G0, new THREE.SphereGeometry(1, 16, 12), mb, .38, .56, 0, { s: [.15, .12, .13] });
  const Hd = new THREE.Group(); Hd.position.set(.54, .84, 0); G0.add(Hd);
  poe3(Hd, new THREE.SphereGeometry(.13, 18, 14), m, 0, 0, 0, { s: [1.1, .95, .9] }); poe3(Hd, new THREE.ConeGeometry(.068, .2, 14), m, .17, -.035, 0, { r: [0, 0, -Math.PI / 2] }); poe3(Hd, ESF, mE, .27, -.035, 0, { s: .024 });
  for (const s of [-1, 1]) { poe3(Hd, new THREE.ConeGeometry(.05, .13, 10), m, -.03, .14, s * .06, { r: [s * .2, 0, .15] }); poe3(Hd, ESF, mE, .09, .04, s * .07, { s: .018, sombra: false }); }
  const pernas = []; for (const [x, z] of [[.3, .08], [.3, -.08], [-.34, .08], [-.34, -.08]]) { const Pq = new THREE.Group(); Pq.position.set(x, .56, z); G0.add(Pq); poe3(Pq, new THREE.CylinderGeometry(.042, .032, .56, 8), m, 0, -.28, 0); pernas.push(Pq); }
  poe3(G0, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(-.5, .68, 0), V3(-.64, .52, 0), V3(-.7, .32, 0)]), 10, .055, 8), m);
  G0.scale.setScalar(1.15);   // um lobo grande (≈ 1,1 m até as orelhas): visto de longe, ≥ 10% da altura da tela (regra 8)
  const o = { G: G0, Hd, pernas, x: 0, z: 0, r: 0 };

  o.em = (x, y, z, r, fase = 0, k = 0, tz = 0) => { G0.rotation.order = 'YXZ'; G0.position.set(x, y, z); G0.rotation.y = r; G0.rotation.z = tz; o.x = x; o.y = y; o.z = z; o.r = r; pernas.forEach((Pq, i) => { Pq.rotation.z = .42 * k * Math.sin(fase + [0, Math.PI, Math.PI, 0][i]); }); G0.visible = true; return o; };
  return o; })();
S.resets.push(() => { LOBO.G.visible = false; });

// ═════════ PEÇAS ═════════
// capim: lâminas em volta de cada ponto (InstancedMesh: volume e sombra recebida, leve)
function capim(g, n, ponto, h, cores, alto = 1) { const geo = new THREE.ConeGeometry(.026, .3, 3); geo.translate(0, .15, 0); const o = new THREE.Object3D();
  cores.forEach((cor, ci) => { const im = new THREE.InstancedMesh(geo, mat('liso', cor, { roughness: .95 }), n); let i = 0;
    for (let k = 0; i < n && k < n * 3; k++) { const q = ponto(k * 7 + ci * 9973); if (!q) continue; const [x, z] = q; o.position.set(x, h(x, z) - .02, z); o.rotation.set((rnd(k * 3 + ci) - .5) * .7, rnd(k * 5 + ci) * 6.3, (rnd(k * 7 + ci) - .5) * .7); o.scale.set(1, alto * (.5 + .9 * rnd(k * 11 + ci)), 1); o.updateMatrix(); im.setMatrixAt(i++, o.matrix); }
    im.count = i; im.receiveShadow = true; im.castShadow = false; g.add(im); }); }
// flores miúdas (brancas, amarelas, lilases) no capim
function flores(g, n, ponto, h, cores) { const ms = cores.map(c => mat('liso', c, { roughness: .6 })); for (let k = 0; k < n; k++) { const q = ponto(k * 13 + 5); if (!q) continue; const [x, z] = q; poe3(g, ESF, ms[k % ms.length], x, h(x, z) + .07, z, { s: .035 + rnd(k) * .02, sombra: false }); } }
// galhos de espinheiro em cima do muro (a cerca viva do aprisco)
const espM = mat('madeira', '#4e3a2a', { metros: .4 });
function espinhos(g, x, y, z, comp, giro = 0, n = 5, sem = 1) { const G0 = new THREE.Group(); G0.position.set(x, y, z); G0.rotation.y = giro; g.add(G0);
  for (let k = 0; k < n; k++) { const a = (rnd(k * 3 + sem) - .5) * comp, pts = [V3(a, 0, (rnd(k * 5 + sem) - .5) * .2)]; for (let j = 1; j < 5; j++) { const u = pts[j - 1]; pts.push(V3(u.x + (rnd(k * 7 + j + sem) - .5) * .45, u.y + .05 + rnd(k + j * 3 + sem) * .08, u.z + (rnd(k * 11 + j + sem) - .5) * .3)); }
    poe3(G0, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, .018, 5), espM); }
  return G0; }
// terreno com a cor por lugar (vértice): capim seco, capim verde, terra batida, o caminho
const _ca = new THREE.Color(), _cb = new THREE.Color();
const CORES = {}; const cor = h => CORES[h] || (CORES[h] = new THREE.Color(h));
function terrenoCor(w, d, nx, nz, h, corDe, g, metros = 2.6) { const m = M.terreno(w, d, nx, nz, h, mat('estuque', '#ffffff', { metros, vertexColors: true, bumpScale: 2 }), g, 1); const p = m.geometry.attributes.position, C = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { corDe(p.getX(i), p.getZ(i), _ca); C.set([_ca.r, _ca.g, _ca.b], i * 3); } m.geometry.setAttribute('color', new THREE.BufferAttribute(C, 3)); return m; }
const mistura = (c, a, b, k) => c.copy(cor(a)).lerp(cor(b), clamp(k));

// ═════════ LUGARES ═════════
// ARESTAS[lugar] = arestas verticais (pilares, cantos de casa, batentes, troncos): nenhuma encosta numa cabeça (regras 109/120)
const ARESTAS = {};
const arestaEm = (lg, x, z, y0, y1, r, nome) => (ARESTAS[lg] ||= []).push({ x, z, y0, y1, r, nome });

// — ENCOSTA: o pasto onde Jesus fala ao povo; o aprisco de campo (muro redondo de pedra seca, a abertura virada para o povo); o pasto verde a leste; o morro das "outras ovelhas" a noroeste —
const FX = 7.6, FZ = -4.6, FR = 3.3, FA = .26;   // centro e raio do aprisco; meia-abertura (rad) da "porta"
const PE = [FX - FR, FZ];                          // o meio da abertura (a "porta" do aprisco)
const hE = (x, z) => { const b = Math.max(0, -z - 9) * .2 + Math.max(0, x - 17) * .16 + Math.max(0, -x - 15) * .12, n = (M.fbm(x * .16 + 5, z * .16 + 9, 3) - .45) * .8,
  q = clamp((Math.hypot(x - FX, z - FZ) - FR - 1.4) / 3) * clamp((Math.hypot(x, z + 1) - 5.5) / 4) * clamp((Math.hypot(x - 13.5, z + 5.5) - 4) / 4); return b + n * q; };
const encosta = M.lugar('encosta');
{ const g = encosta;
  terrenoCor(170, 160, 120, 110, hE, (x, z, c) => { const df = Math.hypot(x - FX, z - FZ), verde = Math.max(clamp((x - 9.5) / 4) * clamp((-z + 1) / 3), df > FR ? clamp(1 - (df - FR) / 3.5) : 0, clamp(1 - Math.hypot(x + 13, z + 17) / 7));
    mistura(c, '#c4b676', '#a6a462', .5 + .5 * M.fbm(x * .3, z * .3, 2)); c.lerp(cor('#78a24a'), clamp(verde * 1.2)); if (df < FR - .1) c.lerp(cor('#8a6a48'), .8); }, g);
  // o aprisco: muro redondo de pedra seca (volume e relevo), a abertura com dois pilares, pedras de coroamento e o espinheiro por cima
  const y0 = hE(FX, FZ), mw = mat('blocos', '#bcae90', { metros: 1 }).clone(); mw.map = mw.map.clone(); mw.bumpMap = mw.bumpMap.clone(); mw.map.repeat.set(16, 1.2); mw.bumpMap.repeat.set(16, 1.2); mw.map.needsUpdate = mw.bumpMap.needsUpdate = true;
  const pr = [[-.34, 0], [.34, 0], [.3, .86], [.22, 1.04], [-.22, 1.04], [-.3, .86], [-.34, 0]].map(([d, y]) => new THREE.Vector2(FR + d, y));
  poe3(g, new THREE.LatheGeometry(pr, 80, -Math.PI / 2 + FA, Math.PI * 2 - 2 * FA), mw, FX, y0 - .08, FZ);
  for (const s of [-1, 1]) { const a = -Math.PI / 2 + s * FA, x = FX + FR * Math.sin(a), z = FZ + FR * Math.cos(a); poe3(g, bloco(.46, 1.08, .78, .06), mat('blocos', '#b0a284', { metros: 1.2 }), x, y0 - .08, z, { r: [0, a, 0] });
    arestaEm('encosta', x, z, y0, y0 + 1.0, .25, 'pilar da porta do aprisco'); }
  for (let k = 0; k < 20; k++) { const a = -Math.PI / 2 + FA + .2 + k * (Math.PI * 2 - 2 * FA - .4) / 19; M.pedra3(g, FX + FR * Math.sin(a), FZ + FR * Math.cos(a), .2 + rnd(k) * .07, y0 + .94, '#b4a688', k); if (k % 2) espinhos(g, FX + FR * Math.sin(a), y0 + 1.02, FZ + FR * Math.cos(a), .9, a, 4, k); }
  for (let k = 0; k < 120; k++) { const a = rnd(k * 3) * 6.28, r = Math.sqrt(rnd(k * 5)) * (FR - .6); poe3(g, new THREE.CylinderGeometry(.008, .008, .45, 4), mat('liso', k % 2 ? '#d8b860' : '#c0a050'), FX + Math.cos(a) * r, y0 + .02, FZ + Math.sin(a) * r, { r: [Math.PI / 2, 0, rnd(k * 7) * 6.3], sombra: false }); }
  // pedras, oliveiras e arbustos (algo perto da câmera em todo plano); o murinho de socalco atrás do povo
  for (const [x, z, s] of [[-2.9, -3.9, .45], [2.5, -4.4, .35], [-5.6, -1.2, .7], [5.0, 1.6, .55], [-3.8, 4.6, .5], [2.8, 5.4, .6], [-1.2, 6.2, .4], [6.2, -.6, .4], [10.5, -1.5, .5], [15.5, -7.5, .8], [1.5, -7.5, .6], [-7.5, -6.5, .9], [12.5, -11.5, .7], [-9.5, -13.5, .8]]) M.pedra3(g, x, z, s, hE(x, z) - .1, '#a8a08a', x * 3 + z);
  for (let k = 0; k < 18; k++) { const x = -8 + k * .62, z = 4.0 + Math.sin(k * .7) * .25; M.pedra3(g, x, z, .24 + rnd(k * 3) * .12, hE(x, z) - .04, '#b0a48c', k + 50); }
  for (const [x, z, s, i] of [[-7.9, -6.7, 1.1, 1], [-9.5, 1.5, 1.0, 2], [4.2, -10.5, .95, 3], [13.0, 2.8, 1.0, 4], [-11, -11, 1.2, 5], [9, -14, 1.1, 6], [20, -9, 1.3, 7], [-4, -16, 1.1, 8], [16, 6, 1.0, 9]]) { M.oliveira3(g, x, z, s, hE(x, z) - .1, i); arestaEm('encosta', x, z, hE(x, z), hE(x, z) + 1.5 * s, .2 * s, 'tronco de oliveira'); }
  for (const [x, z, i] of [[-4.6, 2.4, 1], [3.9, 3.6, 2], [-7.5, -2.5, 3], [11.5, -10.5, 4], [-1.5, -10, 5]]) M.oliveira3(g, x, z, .45, hE(x, z) - .05, i + 20);
  for (const [x, z, s] of [[-16, -15, .7], [-10, -19, .9], [-14.5, -21, .5]]) M.pedra3(g, x, z, s, hE(x, z) - .1, '#a8a08a', x + z);
  const cs = ['#e8d6b0', '#dcc49a', '#f0e0c0'];
  for (let k = 0; k < 14; k++) { const x = -46 + (k % 7) * 4.4 + (rnd(k) - .5) * 2, z = -74 - Math.floor(k / 7) * 5; M.casa3(g, x, z, 3.4, 2.4 + rnd(k * 3) * 1.6, 3.4, { y: hE(x, z) + 1 + Math.floor(k / 7) * 1.5, cor: cs[k % 3], i: k + 300, acesa: false, lados: false, cupula: k % 4 === 0 }); }
  for (const [x, z, r, h, i] of [[-50, -80, 40, 9, 1], [40, -96, 70, 22, 2], [-10, -130, 90, 30, 3], [70, -40, 40, 12, 4]]) M.colina(g, x, z, r, h, '#7f9cb0', i, 'estuque');   // os morros lá longe azulados (perspectiva aérea): verde-oliva misturado à névoa azul dava cinza no horizonte (regra 23)
  capim(g, 15000, k => { const x = (rnd(k) - .5) * 46, z = 9 - rnd(k + 1) * 34, d = Math.hypot(x - FX, z - FZ); return Math.abs(d - FR) < .45 ? null : [x, z]; }, hE, ['#8a9a48', '#a8a858', '#6e9440']);
  flores(g, 420, k => { const x = (rnd(k) - .5) * 40, z = 6 - rnd(k + 2) * 26; return Math.abs(Math.hypot(x - FX, z - FZ) - FR) < .6 ? null : [x, z]; }, hE, ['#fff6e8', '#ffe070', '#e8c8f0', '#f8b0b8']); }

// — CURRAL da aldeia (a parábola): muro de pedra com o portão de madeira, a casinha do porteiro, a aldeia atrás, o caminho de terra —
const hC = (x, z) => Math.max(0, -z - 15) * .1 + (M.fbm(x * .1 + 4, z * .1 + 2, 3) - .45) * 1.4 * clamp((Math.hypot(x + .5, z + 4.5) - 13) / 10);
const HG = [-.67, -.98];   // a dobradiça do portão (no pilar da esquerda); fechada, a folha vai até x = +0,63; abre para fora (para +z)
const PW = 1.3;           // largura da folha
const curral = M.lugar('curral'), FOLHA = new THREE.Group();
{ const g = curral, pd = mat('blocos', '#c6b08a', { metros: 1.5 }), pd2 = mat('blocos', '#b49e7a', { metros: 1.2 }), md = mat('madeira', '#7a5434'), md2 = mat('madeira', '#946a40');
  terrenoCor(150, 140, 100, 90, hC, (x, z, c) => { mistura(c, '#c8a878', '#b0a060', clamp((Math.hypot(x, z + 4) - 7) / 8) * (.6 + .4 * M.fbm(x * .3, z * .3, 2)));
    if (Math.abs(x) < 4.4 && z < -1.1 && z > -8.1) c.lerp(cor('#9a7650'), .7); if (Math.abs(z - .9 - .25 * Math.sin(x * .5)) < 1.1 && z > -1.2) c.lerp(cor('#d6bc90'), .5); }, g);
  for (const s of [-1, 1]) { poe3(g, bloco(3.84, 1.0, .5), pd, s * 2.68, 0, -1); poe3(g, bloco(.5, 1.35, 7.3), pd, s * 4.6, 0, -4.65); poe3(g, bloco(.4, 1.02, .62, .05), pd2, s * .87, 0, -1);
    arestaEm('curral', s * .67, -.69, 0, 1.02, .03, 'pilar do portão'); arestaEm('curral', s * 1.07, -.69, 0, 1.02, .03, 'pilar do portão'); }
  poe3(g, bloco(9.7, 1.35, .5), pd, 0, 0, -8.3);
  for (let k = 0; k < 9; k++) { if (k < 4 || k > 5) espinhos(g, 4.6, 1.33, -1.6 - k * .8, .8, Math.PI / 2, 4, k + 5); espinhos(g, -4.6, 1.33, -1.6 - k * .8, .8, Math.PI / 2, 4, k + 25); espinhos(g, -4.2 + k * 1.05, 1.33, -8.3, .9, 0, 4, k + 45); }
  // o portão (folha de tábuas com travessas e mão-francesa), na dobradiça do pilar da esquerda
  FOLHA.position.set(HG[0], .04, HG[1]); g.add(FOLHA);
  for (let k = 0; k < 6; k++) poe3(FOLHA, bloco(.2, .96 - (k % 2) * .03, .05, .015), k % 2 ? md : md2, .12 + k * .21, 0, 0);
  for (const y of [.16, .72]) poe3(FOLHA, bloco(1.26, .1, .05, .015), md, .64, y, .05);
  poe3(FOLHA, bloco(1.06, .08, .04, .01), md, .64, .26, .06, { r: [0, 0, -.42] });
  // dentro: o cocho de pedra, a manjedoura de varas, palha
  poe3(g, bloco(2.2, .45, .6, .05), pd2, -1.6, 0, -7.6); poe3(g, bloco(1.9, .06, .4, .01), mat('liso', '#40505a', { roughness: .2 }), -1.6, .4, -7.6, { sombra: false });
  for (let k = 0; k < 160; k++) poe3(g, new THREE.CylinderGeometry(.008, .008, .45, 4), mat('liso', k % 2 ? '#d8b860' : '#c0a050'), (rnd(k) - .5) * 8, .03, -4.6 + (rnd(k * 3) - .5) * 6.4, { r: [Math.PI / 2, 0, rnd(k * 7) * 6.3], sombra: false });
  // o chão de terra batida do curral com pedrinhas, torrões e mais palha (sem trecho liso perto da câmera nos planos de dentro: regras 13 do guia / 94)
  { const geo = new THREE.IcosahedronGeometry(1, 1), mp = mat('estuque', '#8a6c4c', { metros: .3 }), mp2 = mat('estuque', '#b09a7a', { metros: .3 }); for (let k = 0; k < 320; k++) { const x = (rnd(k * 3 + 7) - .5) * 8.4, z = -1.4 - rnd(k * 5 + 11) * 6.6, s = .025 + rnd(k + 13) * .05; poe3(g, geo, k % 3 ? mp : mp2, x, s * .25, z, { s: [s * 1.3, s * .6, s], r: [0, rnd(k * 7 + 3) * 6, 0], sombra: false }); }
    for (let k = 0; k < 260; k++) poe3(g, new THREE.CylinderGeometry(.007, .007, .4, 4), mat('liso', k % 2 ? '#c8a850' : '#b09040'), (rnd(k * 11 + 5) - .5) * 8.4, .025, -1.4 - rnd(k * 13 + 1) * 6.6, { r: [Math.PI / 2, 0, rnd(k * 17) * 6.3], sombra: false }); }
  // degraus de pedra encostados no muro da direita, do lado de fora (por onde o ladrão sobe)
  poe3(g, bloco(.62, .26, .8, .04), pd2, 5.58, 0, -5.3); poe3(g, bloco(.42, .5, .72, .04), pd2, 5.06, 0, -5.3);
  // a casinha do porteiro (pedra, porta escura, teto de vigas), banco e jarros
  poe3(g, bloco(3.0, 2.3, 2.8), mat('blocos', '#cdb898', { metros: 1.6 }), -6.8, 0, -2.6); poe3(g, new THREE.PlaneGeometry(.8, 1.7), mat('liso', '#2a1c14'), -6.8, .85, -1.19, { sombra: false });
  poe3(g, bloco(3.3, .16, 3.1, .03), mat('madeira', '#6a4a2c'), -6.8, 2.3, -2.6); for (let k = 0; k < 5; k++) poe3(g, new THREE.CylinderGeometry(.07, .07, .4, 8), md, -8.0 + k * .6, 2.2, -1.1, { r: [Math.PI / 2, 0, 0] });
  poe3(g, bloco(1.2, .42, .4, .04), md2, -5.0, 0, -.7); M.vaso(g, -5.9, -.9, .8, '#b8683c'); M.vaso(g, -8.6, -.9, .9, '#a8583a');
  for (const x of [-8.3, -5.3]) arestaEm('curral', x, -1.2, 0, 2.3, .03, 'canto da casinha'); for (const x of [-7.2, -6.4]) arestaEm('curral', x, -1.19, 0, 1.7, .02, 'batente da casinha');
  // a aldeia atrás (casas de pedra clara em degraus), árvores, o caminho chegando pela esquerda
  const cs = ['#e8d0a8', '#dcc094', '#f0dcb8', '#d8b88c'];
  for (let k = 0; k < 20; k++) { const f = k % 3, x = (Math.floor(k / 3) - 3) * 5.6 + (rnd(k) - .5) * 2.4 + f * 1.8, z = -15 - f * 6; M.casa3(g, x, z, 3.6 + rnd(k * 3) * 1.8, 2.6 + rnd(k * 5) * 1.6, 3.6, { y: hC(x, z) - .2, r: (rnd(k * 7) - .5) * .4, cor: cs[k % 4], i: k + 400, acesa: false, lados: false, cupula: k % 4 === 0 }); }
  for (const [x, z, s, i] of [[-9.5, -8, 1.1, 1], [8.4, -10.5, 1.0, 2], [-12, 4, 1.2, 3], [11, 3, 1.0, 4]]) { M.oliveira3(g, x, z, s, hC(x, z) - .1, i + 40); arestaEm('curral', x, z, 0, 1.8 * s, .2 * s, 'tronco de oliveira'); }
  M.palma3(g, 8.6, -2.4, 5.6, 0, 3); arestaEm('curral', 8.6, -2.4, 0, 5.6, .15, 'tronco da palmeira');
  for (const [x, z, s] of [[-3.0, 3.8, .55], [2.6, 4.4, .45], [6.2, 1.2, .6], [-2.2, -9.6, .6], [6.6, -6.6, .5], [-10, -1, .7]]) M.pedra3(g, x, z, s, hC(x, z) - .1, '#b8a484', x * 5 + z);
  M.saco(g, -4.4, .6, 1); M.caixote(g, 3.6, 1.4, .8, .5, .6, .3); M.vaso(g, 4.3, 1.0, .8, '#c07848');
  capim(g, 11000, k => { const x = (rnd(k) - .5) * 36, z = 8.5 - rnd(k + 1) * 26; return Math.abs(x) < 5.2 && z < -.5 && z > -8.8 ? null : [x, z]; }, hC, ['#a8a058', '#c0b068', '#8a9448']);
  { const geo = new THREE.IcosahedronGeometry(1, 1), mp = mat('estuque', '#b8a688', { metros: .3 }); for (let k = 0; k < 220; k++) { const x = (rnd(k * 3 + 1) - .5) * 14, z = 1 + rnd(k * 5 + 2) * 7.5, s = .03 + rnd(k) * .05; poe3(g, geo, mp, x, hC(x, z) + s * .3, z, { s: [s * 1.3, s * .7, s], r: [0, rnd(k * 7) * 6, 0], sombra: false }); } }   // pedrinhas no chão de terra perto da câmera
  for (const [x, z, r, h, i] of [[-50, -80, 50, 14, 6], [44, -90, 60, 20, 7], [0, -130, 90, 28, 8]]) M.colina(g, x, z, r, h, '#c89a70', i, 'estuque'); }
S.resets.push(() => { FOLHA.rotation.y = 0; });

// — PASTO em colinas (a parábola): o caminho entre o capim, arbustos e pedras, a crista lá atrás (por onde o lobo passa ao longe) —
const CRISTA = (x, z) => 1.4 * Math.exp(-Math.pow((z + 13) / 3.4, 2)) * clamp((x + 6) / 6);
const hP = (x, z) => (M.fbm(x * .07 + 3, z * .07 + 7, 3) - .45) * 2.6 * clamp((Math.hypot(x, z) - 8) / 14) + Math.max(0, -z - 17) * .14 + CRISTA(x, z);
const caminhoP = x => .9 * Math.sin(x * .2) - x * .15;
const pasto = M.lugar('pasto');
{ const g = pasto;
  terrenoCor(170, 160, 120, 110, hP, (x, z, c) => { mistura(c, '#a6aa5c', '#82a04c', .5 + .5 * M.fbm(x * .25, z * .25, 2)); if (Math.abs(z - caminhoP(x)) < .55) c.lerp(cor('#cdb68a'), .7); }, g);
  for (const [x, z, s, i] of [[-7, -6, 1.1, 1], [9, -4.5, 1.0, 2], [-12, 3, 1.2, 3], [6, -20, 1.2, 4], [-5.5, -10.5, 1.4, 5], [14, -9, 1.1, 6]]) { M.oliveira3(g, x, z, s, hP(x, z) - .1, i + 60); arestaEm('pasto', x, z, 0, hP(x, z) + 1.8 * s, .2 * s, 'tronco de árvore'); }
  for (const [x, z, i] of [[-3.4, 3.6, 1], [3.8, 4.2, 2], [-4.8, -2.4, 3], [5.5, -1.5, 4], [1.5, 6.5, 5]]) M.oliveira3(g, x, z, .45, hP(x, z) - .05, i + 70);
  for (const [x, z, s] of [[-2.4, 4.8, .5], [2.2, 5.6, .55], [-1.4, -3.4, .4], [3.2, -2.8, .35], [-6.5, 1.2, .6], [7.2, 2.2, .5], [.6, 7.2, .4], [-8.5, -3.5, .8], [10.5, -12, .9], [2.5, -13.5, .7]]) M.pedra3(g, x, z, s, hP(x, z) - .1, '#a89c86', x * 7 + z);
  for (let k = 0; k < 14; k++) { const x = -6 + k * .9, z = caminhoP(x) + (k % 2 ? .75 : -.75); M.pedra3(g, x, z, .12 + rnd(k) * .08, hP(x, z) - .03, '#b4a68c', k + 90); }
  capim(g, 15000, k => { const x = (rnd(k) - .5) * 44, z = 9 - rnd(k + 1) * 34; return Math.abs(z - caminhoP(x)) < .5 ? null : [x, z]; }, hP, ['#8a9a48', '#a6a656', '#6e9440']);
  flores(g, 380, k => { const x = (rnd(k) - .5) * 36, z = 7 - rnd(k + 2) * 22; return Math.abs(z - caminhoP(x)) < .6 ? null : [x, z]; }, hP, ['#fff6e8', '#ffe070', '#e8c8f0']);
  for (const [x, z, r, h, i] of [[-46, -84, 50, 14, 9], [40, -92, 64, 22, 10], [0, -136, 90, 30, 11]]) M.colina(g, x, z, r, h, '#a89a6c', i, 'estuque'); }
const hDe = n => ({ encosta: hE, curral: hC, pasto: hP }[n] || (() => 0));

// ═════════ AJUDANTES DOS PLANOS ═════════
const J0 = [0, -3.4], YJ = hE(0, -3.4) + .23;   // a laje de pedra onde Jesus fala ao povo
poe3(encosta, bloco(1.5, .25, 1.1, .05), mat('blocos', '#b0a48c', { metros: 1.2 }), J0[0], YJ - .25, J0[1]);
const LA = { p1: [-2.3, -2.2], p2: [-.6, -1.0], p3: [0, -1.3], p4: [2.3, -2.3], p5: [.62, -1.05], p6: [1.6, 1.3] };   // o povo diante de Jesus (lugares fixos)
const olhaP = (x, y, z, X, Y, Z) => { const a = proj(x, y, z), b = proj(X, Y, Z); return a[2] < 1 && b[2] < 1 ? clamp((b[0] - a[0]) * 2.4, -.9, .9) : 0; };
const yE = (x, z) => hE(x, z);
function povo(ks, f = () => ({}), alvo = [J0[0], 1.6, J0[1]]) { for (const k of ks) { const [x, z] = LA[k], y = yE(x, z); G(k, x, z, { look: olhaP(x, y + 1.4, z, ...alvo), ...f(k) }, y); } }
const jesusE = p => G('jesus', J0[0], J0[1], { look: 0, ...p }, YJ);
// o galho de espinheiro que o ladrão arranca do muro
const RAMO = new THREE.Group(); scene.add(RAMO); { const pts = [V3(-.35, 0, 0), V3(-.1, .06, .05), V3(.15, -.02, -.04), V3(.38, .05, .02)]; poe3(RAMO, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 14, .022, 6), espM); for (let k = 0; k < 5; k++) { const u = -.25 + k * .13; poe3(RAMO, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(u, .02, 0), V3(u + .06, .14, (k % 2 - .5) * .1), V3(u + .1, .22, (k % 2 - .5) * .16)]), 8, .012, 5), espM); } }
S.resets.push(() => { RAMO.visible = false; });
const RAMO_M = V3(4.45, 1.40, -5.38);   // onde o galho fica, em cima do muro
let PORTA = null; S.resets.push(() => { PORTA = null; });
const pontoFolha = (r, y) => { const th = -FOLHA.rotation.y; return V3(HG[0] + Math.cos(th) * r, y, HG[1] + Math.sin(th) * r); };
const abrePortao = th => { FOLHA.rotation.y = -th; FOLHA.updateMatrixWorld(true); };
const CORDEIRO = REB_A[25];
const GRUPOS = ['01', '02', '03', '13'];   // planos com palavra de grupo (galera, monte de gente, ninguém, o pessoal): figurantes à vista (regra 113)
const PORTEIRO = [-.88, -.42];

// ═════════ PLANOS ═════════
const cm = camMove;
const desenha0 = TL.planos([
  // 01 · "Jesus tá ali falando com a galera": na encosta, de pé na laje de pedra; o povo diante dele, de olho nele
  { ate: ['e', 1], cena: '01 jesus e a galera', foco: ['jesus'], alt: .28, fn: (t, { a, b }) => { vai('encosta', DIA, [0, 0, -2]);
    cm(t, a, b, [.27, 2.17, 4.72], [.15, 2.15, 4.55], [0, 1.3, -3.0], [0, 1.3, -3.0], 40);
    jesusE({ e: fala(t, a + .2, b, 'falaCalmo', 'calmo'), look: .1, ...gesto(TU_D, ease(t, a + .3, a + .9)) }); S.falam.push('jesus');
    povo(['p1', 'p2', 'p3', 'p4', 'p5', 'p6'], k => ({ e: k === 'p3' ? 'alegre' : 'serenoN' })); } },
  // 02 · "tem um monte de gente tentando bancar guia espiritual": dois "guias" falam alto, cada um puxando o povo para um lado (palmas abertas para lados opostos); o povo atrás, sem saber para onde ir
  { ate: 'mas', cena: '02 bancar guia', foco: ['g1', 'g2'], alt: .28, fn: (t, { a, b }) => { vai('encosta', DIA, [-4.7, 0, -3]);
    camAt([-4.4, 2.72, 4.4], [-4.75, 1.0, -2.2], 42);
    const k1 = ease(t, P('bancar') - .6, P('bancar')), k2 = ease(t, P('guia') - .55, P('guia') + .05);
    G('g1', -5.4, -1.6, { e: fala(t, a + .3, b, 'falaFirme', 'firme'), look: -.6, ...gesto(TU_E, k1) }, yE(-5.4, -1.6)); G('g2', -4.1, -1.7, { e: fala(t, a + .5, b, 'falaFirme', 'firme'), look: .6, ...gesto(TU_D, k2) }, yE(-4.1, -1.7)); S.falam.push('g1', 'g2');
    for (const [k, x, z, l] of [['p7', -5.6, -12.5, 1], ['p8', -4.8, -5.2, -1], ['p9', -3.9, -12.8, -1]]) G(k, x, z, { e: 'confuso', look: l * .6 * Math.sin((t - a) * 2.2 + x) }, yE(x, z)); } },
  // 03 · "mas ninguém entende direito o que ele quer dizer": o povo de perto, cara de dúvida, as palmas para cima, um olhando para o outro; Jesus lá atrás
  { ate: ['ai', 1], cena: '03 ninguem entende', foco: ['p2', 'p3'], alt: .3, fn: (t, { a, b }) => { vai('encosta', DIA, [0, 0, -1.5]);
    camAt([.1, 2.0, 4.0], [0, 1.2, -1.15], 42);
    const k = ease(t, P('entende') - .45, P('entende') + .05), k2 = ease(t, P('direito') - .4, P('direito') + .1);
    G('p2', -.6, -1.0, { e: 'confuso', look: .55, cabeca: -4 * k, ...conchaDe(SOLTO_O, k) }, yE(-.6, -1.0)); G('p3', 0, -1.3, { e: 'confuso', look: -.55, cabeca: 4 * k2, ...peitoA(k2) }, yE(0, -1.3));
    G('p5', .62, -1.05, { e: 'confuso', look: -.4 }, yE(.62, -1.05)); povo(['p1', 'p4']); } },
  // 04 · "aí ele solta:": Jesus de perto (até as mãos), começa a contar
  { ate: ['quem', 1], cena: '04 ele solta', foco: ['jesus'], alt: .4, fn: (t, { a, b }) => { vai('encosta', DIA, [0, 0, -3]);
    cm(t, a, b, [-.95, 1.5, -.15], [-.8, 1.5, -.3], [0, 1.5, -3.4], [0, 1.5, -3.4], 40);
    jesusE({ e: fala(t, P('solta') - .1, b, 'falaCalmo', 'calmo'), look: .35, ...gesto(TU_D, ease(t, P('solta') - .4, P('solta') + .2)) }); S.falam.push('jesus'); } },
  // 05 · (a parábola, no dourado da lembrança) "quem não entra pela porta do curral": o curral de pedra com o portão de madeira fechado, as ovelhas lá dentro, o porteiro ao lado
  { ate: ['e', 3], cena: '05 a porta do curral', foco: ['porteiro'], alt: .28, fn: (t, { a, b }) => { vai('curral', OURO, [0, 0, -2]);
    cm(t, a, b, [-2.4, 1.75, 5.6], [-2.15, 1.74, 5.25], [-.4, .9, -1.6], [-.4, .9, -1.6], 42);
    G('porteiro', -1.35, -.25, { e: 'serenoN', look: .3 }, hC(-1.35, -.25)); ovelhasCurral(t); } },
  // 06 · "e fica subindo por outro canto... é ladrão": por trás, no muro do lado, um homem sobe pelos degraus de pedra e aparece por cima do muro; as ovelhas se afastam dele
  { ate: ['e', 5], cena: '06 subindo por outro canto', foco: ['ladrao'], alt: .28, fn: (t, { a, b }) => { vai('curral', OURO, [3, 0, -4.5]);
    cm(t, a, b, [-1.1, 1.95, -2.3], [-1.3, 1.95, -2.1], [4.9, 1.45, -5.3], [4.9, 1.5, -5.3], 40);
    const k1 = ease(t, P('subindo') - .3, P('subindo') + .4), k2 = ease(t, P('outro') - .25, P('canto') + .2), x = lerp(lerp(6.0, 5.58, k1), 5.12, k2), y = lerp(.26 * k1, .5, k2);
    G('ladrao', x, -5.3, { e: t < P('ladrao') - .2 ? 'serenoN' : 'disfarca', look: t > P('ladrao') - .2 ? .5 * Math.sin((t - P('ladrao')) * 4) : -.4, semContato: true }, y);
    ovelhasFogem(t, ease(t, P('canto') - .2, P('ladrao') + .3)); RAMO.visible = true; RAMO.position.copy(RAMO_M); RAMO.rotation.set(0, .6, 0); } },
  // 07 · "e já deixa no ar que tem gente chegando torto": de volta à encosta: Jesus, sério, aponta com a palma; um dos "guias" chega de fininho por trás
  { ate: ['o', 3], cena: '07 chegando torto', foco: ['jesus'], alt: .28, fn: (t, { a, b }) => { vai('encosta', DIA, [0, 0, -3]);
    cm(t, a, b, [-1.05, 2.42, 4.5], [-.9, 2.4, 4.2], [-.5, 1.2, -3.2], [-.5, 1.2, -3.2], 40);
    jesusE({ e: fala(t, a + .1, P('ele', 3) + .5, 'falaFirme', 'firme'), look: -.45, ...gesto(TU_E, ease(t, P('chegando') - .5, P('chegando') + .1)) }); S.falam.push('jesus');
    const k = lin(t, a + .5, a + 2.6), xg = lerp(-1.75, -.95, k), zg = lerp(-4.75, -5.5, k); G('g1', xg, zg, { ...(k > 0 && k < 1 ? passo(t, 6, 1) : {}), e: 'disfarca', look: .5 }, yE(xg, zg));
    povo(['p2', 'p3']); } },
  // 08 · (a parábola) "o pastor de verdade": o pastor, de cajado, chega ao portão e cumprimenta; o porteiro o reconhece e põe a mão no portão
  { ate: ['entra', 2], cena: '08 o pastor de verdade', foco: ['pastor'], alt: .28, fn: (t, { a, b }) => { vai('curral', OURO, [0, 0, -.5]);
    camAt([.9, 1.75, 7.0], [-.3, 1.0, -.6], 42);
    G('pastor', .15, .6, { e: 'alegre', look: -.6, cajado: true, cajadoTopo: 300, aceno: nod(t, a + .2, .7) }, hC(.15, .6));
    const th = .25 * ease(t, a + .95, b), th0 = .25 * ease(t - 1 / 30, a + .95, b); abrePortao(th); const Pm = pontoFolha(.33, .93);
    G('porteiro', ...PORTEIRO, { e: 'alegre', look: .6, ...gesto({ ...SOLTO_O, ...maoAqui('porteiro', 1, PORTEIRO[0], hC(...PORTEIRO), PORTEIRO[1], Pm) }, ease(t, a + .1, a + .9)) }, hC(...PORTEIRO));
    if (th > 0) PORTA = { th, th0, quem: 'porteiro', sd: 1, P: Pm }; ovelhasCurral(t); } },
  // 09 · "entra pela porta, o porteiro abre": a mão do porteiro na folha, o portão abre para fora; o pastor passa pela porta e entra
  { ate: ['ele', 4], cena: '09 entra pela porta', foco: ['pastor', 'porteiro'], alt: .26, fn: (t, { a, b }) => { vai('curral', OURO, [0, 0, -1]);
    camAt([.1, 1.65, 5.6], [-.1, 1.0, -1.0], 44); const th = lerp(.25, 1.45, ease(t, a + .05, a + 1.0)), th0 = lerp(.25, 1.45, ease(t - 1 / 30, a + .05, a + 1.0)); abrePortao(th);
    const Pm = pontoFolha(.33, .93), k1 = lin(t, a + .75, a + 1.55), k2 = lin(t, a + 1.55, b - .1), x = k2 > 0 ? lerp(0, .65, k2) : lerp(.15, 0, k1), z = k2 > 0 ? lerp(-.9, -2.1, k2) : lerp(.6, -.9, k1);
    G('porteiro', ...PORTEIRO, { e: 'alegre', look: .5, ...SOLTO_O, ...maoAqui('porteiro', 1, PORTEIRO[0], hC(...PORTEIRO), PORTEIRO[1], Pm) }, hC(...PORTEIRO));
    G('pastor', x, z, { ...(t > a + .75 && t < b - .1 ? passo(t, 6.5) : {}), e: 'alegre', look: -.2, cajado: true, cajadoTopo: 300 }, hC(x, z));
    PORTA = { th, th0, quem: 'porteiro', sd: 1, P: Pm }; ovelhasCurral(t); } },
  // 10 · "ele chama as ovelhas pelo nome": lá dentro, o pastor fala com a mão aberta; uma ovelha ergue a cabeça e vem até ele
  { ate: ['vai', 1], cena: '10 chama pelo nome', foco: ['pastor'], alt: .3, fn: (t, { a, b }) => { vai('curral', OURO, [0, 0, -4]);
    cm(t, a, b, [-3.7, 1.85, -1.6], [-3.5, 1.83, -1.8], [-.35, 1.0, -3.9], [-.35, 1.0, -3.9], 42);
    G('pastor', -.6, -3.6, { e: fala(t, P('chama'), F('nome'), 'falaAlegre', 'alegre'), look: .5, cajado: true, cajadoTopo: 300, ...gesto(TU_D, (r0 => ease(t, r0, r0 + .6))(Math.max(a, P('chama') - .5))) }, hC(-.6, -3.6));   // a rampa começa no plano (o 09 termina de braço solto: regra 81)
    const kv = ease(t, P('nome') - .2, b), xo = lerp(1.7, .55, kv), zo = lerp(-5.7, -4.4, kv); ov(REB_A[0], xo, zo, rumo(-.6 - xo, -3.6 - zo), { fase: t * 7, k: kv > 0 && kv < 1 ? 1 : 0, ergue: ease(t, P('ovelhas') - .2, P('ovelhas') + .3) });
    for (const [i, x, z, r, c] of [[1, 2.6, -6.8, 2.6, 1], [2, 1.2, -7.2, .4, 0], [3, 3.2, -4.8, 3.6, 1], [4, -1.8, -6.9, .2, 1], [5, -2.9, -5.4, 1.2, 0], [6, .2, -6.6, -.4, 1]]) ov(REB_A[i], x, z, r, { cab: c ? 1 - ease(t, P('ovelhas') - .2 + i * .08, P('ovelhas') + .3 + i * .08) : 0, ergue: c ? 0 : ease(t, P('nome') - .2, P('nome') + .3) }); } },
  // 11 · "vai na frente, e elas seguem porque reconhecem a voz": no pasto, o pastor vai na frente e as ovelhas atrás dele, em fila (câmera parada)
  { ate: 'estranho', cena: '11 vai na frente', foco: ['pastor'], alt: .26, fn: (t, { a, b }) => { vai('pasto', OURO, [0, 0, 0]);
    camAt([2.6, 1.95, 5.6], [-.3, 1.0, -.8], 44); const k = clamp((t - a) / (b - a)), xp = lerp(-1.0, .75, k), zp = lerp(-1.3, .35, k), dx = 1.75, dz = 1.65, n = Math.hypot(dx, dz);
    G('pastor', xp, zp, { ...passo(t, 6.5), e: t > P('voz') - .3 ? fala(t, P('voz') - .2, b, 'falaAlegre', 'alegre') : 'alegre', look: -.5, cajado: true, cajadoTopo: 300, ...gesto(TU_D, 1 - ease(t, a, a + .55)) }, hP(xp, zp));
    for (let i = 0; i < 6; i++) { const s = 1.05 + i * .75, xo = xp - dx / n * s + (i % 2 ? .22 : -.18), zo = zp - dz / n * s + (i % 2 ? -.2 : .16); ov(REB_A[i], xo, zo, rumo(dx, dz), { fase: t * 8 + i, k: 1, ergue: .3 }); }
    S.dirKey = 'segue'; S.dir.segue = 1; } },
  // 12 · "estranho elas nem acompanham, elas correm": um estranho chama com a mão; as ovelhas olham, não vão, e saem correndo para o outro lado
  { ate: ['so', 1], cena: '12 estranho', foco: ['estranho'], alt: .28, fn: (t, { a, b }) => { vai('pasto', OURO, [0, 0, -1]);
    camAt([.4, 1.8, 6.4], [.1, .95, -1.4], 44);
    G('estranho', -.75, -.9, { e: fala(t, a + .1, P('correm') - .2, 'falaCalmo', 'calmo'), look: .5, ...gesto(TU_D, ease(t, a + .1, a + .7)) }, hP(-.75, -.9)); S.falam.push('estranho');
    const kc = ease(t, P('correm') - .15, P('correm') + .1), d = Math.max(0, t - P('correm') + .15) * 2.3;
    for (const [i, x, z] of [[0, .55, -1.9], [1, 1.25, -.8], [2, 1.7, -2.5], [3, .7, -3.2], [4, 2.2, -1.4]]) { const r0 = rumo(-.75 - x, -.9 - z), r = lerp(r0, rumo(1, -.55), kc); ov(REB_A[i], x + d * .88, z - d * .48, r, { fase: t * 13 + i, k: kc, ergue: .5 * (1 - kc) }); } } },
  // 13 · "só que o pessoal boia na parábola": de volta ao povo: caras de dúvida, as mãos abertas; Jesus lá atrás
  { ate: ['ai', 2], cena: '13 o pessoal boia', foco: ['p3', 'p5', 'p2'], alt: .3, fn: (t, { a, b }) => { vai('encosta', DIA, [0, 0, -1.5]);
    cm(t, a, b, [2.1, 2.3, -5.75], [1.95, 2.28, -5.6], [.05, 1.15, -1.1], [.05, 1.15, -1.1], 42);   // do lado de Jesus (fora do quadro), olhando o povo
    const k = ease(t, P('boia') - .4, P('boia') + .1), k2 = ease(t, P('parabola') - .4, P('parabola') + .1);
    G('p3', 0, -1.3, { e: 'confuso', look: .45, cabeca: 5 * k }, yE(0, -1.3)); G('p5', .62, -1.05, { e: 'confuso', look: -.5, cabeca: -4 * k2, ...conchaDe(SOLTO_O, k2) }, yE(.62, -1.05));
    G('p2', -.6, -1.0, { e: 'confuso', look: .4 }, yE(-.6, -1.0)); } },
  // 14 · "aí ele chega e manda:": Jesus anda até a abertura do aprisco
  { ate: ['eu', 1], cena: '14 ele chega', foco: ['jesus'], alt: .3, fn: (t, { a, b }) => { vai('encosta', DIA, [3, 0, -4]);
    camAt([1.0, 1.85, 2.0], [2.9, 1.1, -4.3], 42); const k = lin(t, a, b - .25), x = lerp(2.15, 3.55, k), z = lerp(-3.6, -4.45, k);
    G('jesus', x, z, { ...(k < .99 ? passo(t, 6.5) : {}), e: 'calmo', look: .3 }, yE(x, z)); ovelhasAprisco(t); } },
  // 15 · "eu sou a porta das ovelhas", e completa: Jesus de pé NA abertura do aprisco, a mão no peito; as ovelhas lá dentro, atrás dele
  { ate: ['quem', 2], cena: '15 eu sou a porta', foco: ['jesus'], alt: .4, fn: (t, { a, b }) => { vai('encosta', DIA, [4, 0, -4.6]);
    cm(t, a, b, [1.25, 1.8, -3.75], [1.45, 1.78, -3.9], [4.3, 1.35, -4.6], [4.3, 1.35, -4.6], 40);
    const r0 = Math.max(a, P('eu') - .4), k1 = ease(t, r0, r0 + .5);   // a rampa ao peito começa DENTRO do plano: o 14 termina de braços soltos e o 15 começa igual (regra 81)
    G('jesus', PE[0], PE[1], { e: fala(t, P('eu'), F('ovelhas', 2), 'falaCalmo', 'calmo'), look: -.25, ...(t < P('completa') - .45 ? peitoA(k1) : doPeitoPara(TU_D, ease(t, P('completa') - .45, P('completa') - .1), ease(t, P('completa') - .1, P('completa') + .45))) }, yE(...PE)); S.falam.push('jesus'); ovelhasAprisco(t); } },
  // 16 · "quem entra por mim é salvo": Jesus dá um passo de lado; uma ovelha passa rente a ele e entra no aprisco, onde as outras descansam
  { ate: ['entra', 4], cena: '16 entra por mim', foco: ['jesus'], alt: .3, fn: (t, { a, b }) => { vai('encosta', DIA, [4, 0, -4.6]);
    camAt([1.7, 1.6, -2.7], [4.35, 1.0, -4.45], 42);
    const kj = ease(t, a, a + .6), xj = PE[0], zj = lerp(PE[1], PE[1] + .35, kj);
    G('jesus', xj, zj, { e: t > P('salvo') - .2 ? 'alegre' : 'calmo', look: -.3, ...deGestoPara(TU_D, TU_E, ease(t, a + .05, a + .65), ease(t, a + .65, a + 1.35)) }, yE(xj, zj));
    const ko = clamp((t - P('entra', 3) + .5) / 2.2), xo = lerp(2.2, 5.6, ko), zo = -4.95; ov(REB_A[0], xo, zo, rumo(1, 0), { fase: t * 7, k: ko > 0 && ko < 1 ? 1 : 0 });
    ovelhasAprisco(t); } },
  // 17 · "entra, sai e acha pasto": mais aberto: uma ovelha entra, duas saem pela abertura e vão pastar no capim verde lá fora
  { ate: ['do', 2], cena: '17 entra sai e acha pasto', foco: ['jesus'], alt: .28, fn: (t, { a, b }) => { vai('encosta', DIA, [3.5, 0, -4.5]);
    cm(t, a, b, [.6, 2.0, -1.2], [.75, 1.98, -1.35], [4.05, .85, -4.45], [4.05, .85, -4.45], 42);
    G('jesus', PE[0], PE[1] + .35, { e: 'alegre', look: -.35, ...gesto(TU_E, 1 - ease(t, a + .05, a + .75)) }, yE(PE[0], PE[1] + .35));
    const ke = ease(t, P('entra', 4) - .2, P('sai') + .2), xe = lerp(2.5, 5.4, ke); ov(REB_A[1], xe, -4.95, rumo(1, 0), { fase: t * 7, k: ke > 0 && ke < 1 ? 1 : 0 });
    for (const [i, d] of [[2, 0], [3, .35]]) { const ks = ease(t, P('sai') - .3 + d, P('acha') + .1 + d), xs = lerp(5.3, 2.2 - d * 1.6, ks), zs = lerp(-4.7, -5.6 - d * 1.5, ks), pa = ease(t, P('pasto') - .1 + d, P('pasto') + .4 + d);
      ov(REB_A[i], xs, zs, lerp(rumo(-1, -.2), rumo(-1, .4), pa), { fase: t * 7 + i, k: ks > 0 && ks < 1 ? 1 : 0, cab: pa }); }
    for (const [i, x, z, r] of [[4, 1.4, -6.6, .6], [5, 2.6, -7.4, 2.4]]) ov(REB_A[i], x, z, r, { cab: 1 });
    ovelhasAprisco(t); } },
  // 18 · "do nada ele contrasta:": Jesus de perto, sério
  { ate: ['o', 6], cena: '18 ele contrasta', foco: ['jesus'], alt: .4, fn: (t, { a, b }) => { vai('encosta', DIA, [4, 0, -4]);
    cm(t, a, b, [1.9, 1.55, -3.0], [2.0, 1.55, -3.1], [4.3, 1.3, -4.25], [4.3, 1.3, -4.25], 40);
    G('jesus', PE[0], PE[1] + .35, { e: t > P('contrasta') - .3 ? fala(t, P('contrasta'), b, 'falaFirme', 'firme') : 'alegre', look: -.3 }, yE(PE[0], PE[1] + .35)); S.falam.push('jesus'); } },
  // 19 · (a parábola) "o ladrão vem pra roubar, matar e destruir": por cima do muro, o ladrão estica a mão chamando as ovelhas (elas fogem para o canto, longe dele); depois arranca o galho de espinheiro do alto do muro e o joga lá dentro (sem tocar em nenhuma ovelha)
  { ate: ['eu', 2], cena: '19 roubar e destruir', foco: ['ladrao'], alt: .3, fn: (t, { a, b }) => { vai('curral', OURO, [3, 0, -4.5]);
    cm(t, a, b, [.2, 2.0, -1.9], [.35, 1.98, -2.1], [4.7, 1.35, -5.4], [4.7, 1.4, -5.4], 42);
    const kr = ease(t, P('roubar') - .5, P('roubar') + .1), kg = ease(t, P('roubar') + .25, P('matar') - .05), kp = ease(t, P('matar') - .05, P('matar') + .4), kq = ease(t, P('destruir') - .1, P('destruir') + .75), kv = ease(t, P('destruir') + .1, P('destruir') + .6);
    const Ph = V3(4.2, 1.57, -5.21), Pd = V3(3.3, .06, -4.6), ys = .5, xs = 5.12, zs = -5.3;
    const R = kq > 0 ? Ph.clone().lerp(Pd, kq).add(V3(0, .55 * Math.sin(Math.PI * kq), 0)) : RAMO_M.clone().lerp(Ph, kp);
    const naMao = { ...SOLTO_O, ...maoAqui('ladrao', -1, xs, ys, zs, kq > 0 ? Ph : R) };
    G('ladrao', xs, zs, { e: 'serenoN', look: -.5, semContato: true, ...(kq > 0 ? reta(naMao, TU_E, kv) : kg > 0 ? reta(TU_E, naMao, kg) : gesto(TU_E, kr)) }, ys);   // depois de jogar, a mão segue aberta para a frente
    RAMO.visible = true; RAMO.position.copy(R); RAMO.rotation.set(0, .6, -2.4 * kq);
    ovelhasFogem(t, 1, ease(t, P('roubar') - .3, P('roubar') + .4)); } },
  // 20 · "eu vim pra terem vida, e vida em abundância": no pasto verde, Jesus abre os braços no meio de muitas ovelhas; cordeiros brincando
  { ate: ['e', 13], cena: '20 vida em abundancia', foco: ['jesus'], alt: .3, fn: (t, { a, b }) => { vai('encosta', DIA, [13, 0, -5]);
    cm(t, a, b, [11.1, 2.3, -.4], [11.3, 2.32, -.7], [13.4, 1.05, -5.4], [13.4, 1.05, -5.4], 44);
    G('jesus', 13.4, -5.4, { e: fala(t, a, b, 'falaAlegre', 'alegre'), look: -.1, ...gesto(LIVRE, ease(t, P('vida') - .5, P('vida'))) }, yE(13.4, -5.4)); S.falam.push('jesus');
    rebanhoFarto(t); } },
  // 21 · "e ele vai mais fundo:": Jesus de perto, sereno, no meio do rebanho; os braços descem
  { ate: ['eu', 3], cena: '21 mais fundo', foco: ['jesus'], alt: .4, fn: (t, { a, b }) => { vai('encosta', DIA, [13, 0, -5]);
    cm(t, a, b, [15.7, 1.75, -3.1], [15.55, 1.74, -3.25], [13.4, 1.25, -5.4], [13.4, 1.25, -5.4], 40);
    G('jesus', 13.4, -5.4, { e: t < a + .3 ? 'alegre' : 'calmo', blink: Math.abs(t - a - .3) < .07, look: -.35, ...gesto(LIVRE, 1 - ease(t, a + .05, a + .55)) }, yE(13.4, -5.4)); rebanhoFarto(t); } },
  // 22 · "eu sou o bom pastor": Jesus com a mão no peito, as ovelhas juntinhas aos pés dele
  { ate: ['porque', 2], cena: '22 eu sou o bom pastor', foco: ['jesus'], alt: .4, fn: (t, { a, b }) => { vai('encosta', DIA, [13, 0, -5]);
    cm(t, a, b, [11.4, 1.75, -2.6], [11.55, 1.74, -2.75], [13.4, 1.25, -5.4], [13.4, 1.25, -5.4], 40);
    G('jesus', 13.4, -5.4, { e: fala(t, P('eu', 3), F('pastor', 2), 'falaCalmo', 'calmo'), look: -.2, ...peitoA((r0 => ease(t, r0, r0 + .6))(Math.max(a, P('eu', 3) - .4))) }, yE(13.4, -5.4)); S.falam.push('jesus');   // a rampa começa no plano (o 21 termina de braços soltos: regra 81)
    for (const [i, x, z, r] of [[0, 12.45, -4.75, -.3], [1, 14.35, -4.85, 3.4], [2, 12.6, -6.2, .4], [3, 14.3, -6.3, 2.7], [4, 13.5, -7.0, 1.6]]) ov(REB_A[i], x, z, r, { ergue: .6 }); } },
  // 23 · "porque o bom pastor dá a vida pelas ovelhas": Jesus fica na abertura do aprisco, de braços abertos, entre as ovelhas e o lado de fora: guarda a porta com o próprio corpo
  { ate: 'enquanto', cena: '23 da a vida', foco: ['jesus'], alt: .3, fn: (t, { a, b }) => { vai('encosta', DIA, [4, 0, -4.6]);
    cm(t, a, b, [1.0, 1.5, -6.1], [1.2, 1.5, -5.95], [4.3, 1.2, -4.6], [4.3, 1.2, -4.6], 42);
    G('jesus', PE[0], PE[1], { e: 'calmo', look: .2, ...doPeitoPara(ABRE_P, ease(t, a + .1, a + .5), ease(t, P('da') - .4, P('da') + .1)) }, yE(...PE)); ovelhasAprisco(t); } },
  // 24 · (a parábola, ao entardecer) "enquanto o mercenário vê o lobo chegando": no pasto, o mercenário vira a cabeça; lá longe, na encosta abaixo da crista (a ≥ 6 m de todos), o lobo passa de perfil
  { ate: ['e', 14], cena: '24 ve o lobo', foco: ['mercenario'], alt: .28, fn: (t, { a, b }) => { vai('pasto', OCASO, [0, 0, -2]);
    camAt([-2.4, 1.75, 6.6], [1.0, 1.55, -6.0], 44); const kv = ease(t, P('ve') - .3, P('ve') + .2);
    G('mercenario', -1.35, .7, { e: t < P('lobo') - .1 ? 'serenoN' : 'choque', look: lerp(-.2, .8, kv), cabeca: 6 * kv }, hP(-1.35, .7));
    const kl = clamp((t - a) / (b - a)); loboEm(lerp(3.2, 1.6, kl), -9.0, Math.PI, t * 7, 1);   // mais perto do que antes (≥ 10% da altura, regra 8), ainda a ≥ 6 m de toda ovelha e pessoa, e inteiro no quadro desde o 1º quadro
    rebanhoPasto(t, 0); } },
  // 25 · "e larga tudo,": o mercenário larga as ovelhas e sai correndo para a esquerda (câmera parada)
  { ate: ['porque', 3], cena: '25 larga tudo', foco: ['mercenario'], alt: .28, fn: (t, { a, b }) => { vai('pasto', OCASO, [0, 0, 0]);
    camAt([-.9, 1.7, 6.9], [-.9, 1.05, -.4], 44); const k = (t - a) / (b - a), x = lerp(-.25, -1.75, k), z = .7;
    const kb = ease(t, a, a + .3); G('mercenario', x, z, { ...passo(t, 10), lean: 8 * kb, cabeca: 6 * (1 - ease(t, a, a + .4)), e: 'choque', look: -.6 }, hP(x, z));   // a cabeça sai virada como no fim do 24 e volta DENTRO do plano
    S.partida = { mercenario: proj(x, hP(x, z) + .9, z)[0] }; rebanhoPasto(t, 1); } },
  // 26 · "porque no fundo não se importa.": ele vai embora andando, sem olhar para trás; as ovelhas ficam olhando
  { ate: ['jesus', 2], cena: '26 nao se importa', foco: ['mercenario'], alt: .28, fn: (t, { a, b }) => { vai('pasto', OCASO, [-1, 0, 0]);
    camAt([1.7, 1.55, 5.1], [-2.6, 1.0, .1], 42); const k = clamp((t - a) / (b - a)), x = lerp(-2.0, -3.55, k), z = lerp(.62, .1, k);
    G('mercenario', x, z, { ...passo(t, 6), lean: 8 * (1 - ease(t, a, a + .6)), e: t < a + .5 ? 'choque' : 'tired', blink: Math.abs(t - a - .5) < .07, look: -.7 }, hP(x, z)); rebanhoPasto(t, 2); S.dirKey = 'parte'; S.dir.parte = -1; } },   // sai do 25 ainda inclinado da corrida (8°) e se endireita DENTRO do plano (o corpo não gira no corte)
  // 27 · "Jesus ainda fala que tem 'outras ovelhas' fora daquele aprisco": ao lado do aprisco, Jesus estende o braço (palma para cima) para o morro, onde pasta outro rebanho
  { ate: ['e', 15], cena: '27 outras ovelhas', foco: ['jesus'], alt: .3, fn: (t, { a, b }) => { vai('encosta', DIA, [-4, 0, -9]);
    cm(t, a, b, [5.7, 2.05, .9], [5.5, 2.06, .7], [-1.0, 1.25, -8.0], [-1.0, 1.25, -8.0], 44);
    G('jesus', 3.25, -2.55, { e: fala(t, a + .1, b, 'falaCalmo', 'calmo'), look: -.7, ...gesto(TU_E, ease(t, P('outras') - .6, P('outras'))) }, yE(3.25, -2.55)); S.falam.push('jesus');
    rebanhoB(t, 0); ovelhasAprisco(t); } },
  // 28 · "e que vai conduzir também": no morro, Jesus vai na frente e o outro rebanho segue atrás dele (câmera parada)
  { ate: ['pra', 3], cena: '28 conduzir tambem', foco: ['jesus'], alt: .28, fn: (t, { a, b }) => { vai('encosta', DIA, [-13, 2, -16]);
    const yb = yE(-13.9, -16.4); camAt([-12.2, yb + 1.85, -10.6], [-13.95, yb + 1.0, -16.6], 44); const k = clamp((t - a) / (b - a)), x = lerp(-14.55, -13.1, k), z = lerp(-16.1, -16.7, k);
    G('jesus', x, z, { ...passo(t, 6.5), e: t < a + 1.32 ? 'calmo' : 'alegre', blink: Math.abs(t - a - 1.32) < .07, look: -.5, ...gesto(TU_E, 1 - ease(t, a, a + .7)) }, yE(x, z)); rebanhoB(t, 1, x, z); S.dirKey = 'conduz'; S.dir.conduz = 1; } },
  // 29 · "pra virar 'um só rebanho e um só pastor'": as ovelhas claras e as de cara castanha chegam de dois lados e viram um só rebanho em volta de Jesus
  { ate: ['e', 17], cena: '29 um so rebanho', foco: ['jesus'], alt: .28, fn: (t, { a, b }) => { vai('encosta', DIA, [-3, 0, -7.5]);
    cm(t, a, b, [-3.1, 3.3, -1.2], [-3.0, 3.25, -1.5], [-3.0, .9, -7.7], [-3.0, .9, -7.7], 44);
    G('jesus', -3.0, -7.5, { e: fala(t, P('um', 2), F('pastor', 4), 'falaAlegre', 'alegre'), look: 0, ...gesto(LIVRE, ease(t, P('rebanho') - .5, P('rebanho'))) }, yE(-3.0, -7.5)); S.falam.push('jesus');
    umRebanho(t); } },
  // 30 · "e fecha com uma coragem calma:": a tarde; Jesus de perto, sereno e firme; os braços descem
  { ate: ['ninguem', 2], cena: '30 coragem calma', foco: ['jesus'], alt: .4, fn: (t, { a, b }) => { vai('encosta', TARDE, [-3, 0, -7.5]);
    cm(t, a, b, [-1.35, 1.4, -4.75], [-1.5, 1.4, -4.85], [-3.0, 1.3, -7.5], [-3.0, 1.3, -7.5], 40);
    G('jesus', -3.0, -7.5, { e: t < a + .35 ? 'alegre' : 'calmo', blink: Math.abs(t - a - .35) < .07, look: .35, aceno: nod(t, P('calma') - .1, .7), ...gesto(LIVRE, 1 - ease(t, a + .05, a + .55)) }, yE(-3.0, -7.5)); rebanhoTarde(t); } },
  // 31 · "'ninguém tira minha vida;": o outro lado; Jesus balança a cabeça (não) e leva a mão ao peito
  { ate: ['eu', 4], cena: '31 ninguem tira', foco: ['jesus'], alt: .4, fn: (t, { a, b }) => { vai('encosta', TARDE, [-3, 0, -7.5]);
    cm(t, a, b, [-4.75, 1.4, -4.95], [-4.6, 1.4, -5.05], [-3.0, 1.3, -7.5], [-3.0, 1.3, -7.5], 40);
    G('jesus', -3.0, -7.5, { e: fala(t, P('ninguem', 2), F('vida', 4), 'falaCalmo', 'calmo'), look: -.35, nega: nega(t, P('ninguem', 2), F('tira')), ...peitoA(ease(t, P('minha') - .45, P('minha') + .1)) }, yE(-3.0, -7.5)); S.falam.push('jesus'); rebanhoTarde(t); } },
  // 32 · "eu mesmo dou e depois retomo'.": as mãos se abrem para a frente (dou) e voltam ao peito (retomo)
  { ate: ['fica', 2], cena: '32 dou e retomo', foco: ['jesus'], alt: .35, fn: (t, { a, b }) => { vai('encosta', TARDE, [-3, 0, -7.5]);
    cm(t, a, b, [-2.35, 1.45, -3.7], [-2.45, 1.45, -3.85], [-3.0, .95, -7.5], [-3.0, .95, -7.5], 42);   // a câmera olha um pouco mais para baixo: o chão em volta dos pés (e a sombra dele) à vista

    const kd = ease(t, P('dou') - .35, P('dou') + .15), kr = ease(t, P('retomo') - .3, P('retomo') + .25);
    G('jesus', -3.0, -7.5, { e: fala(t, P('eu', 4), F('retomo'), 'falaCalmo', 'calmo'), look: 0, ...conchaDoPeito(kd * (1 - kr)) }, yE(-3.0, -7.5)); S.falam.push('jesus'); rebanhoTarde(t); } },
  // 33 · "fica aquela sensação de que, no meio de tanta voz estranha,": dois "guias" falam alto, um de cada lado, com um moço no meio; ele vira o rosto para longe deles
  { ate: ['ele', 8], cena: '33 voz estranha', foco: ['g1', 'g2', 'p3'], alt: .28, fn: (t, { a, b }) => { vai('encosta', TARDE, [0, 0, -2]);
    cm(t, a, b, [.15, 1.9, 4.35], [.05, 1.88, 4.1], [0, 1.1, -2.1], [0, 1.1, -2.1], 42);   // um pouco mais longe: g1 e g2 com margem das bordas até o fim do plano

    G('g1', -.7, -1.8, { e: fala(t, a + .1, b, 'falaFirme', 'firme'), look: .6, ...peitoA(ease(t, a + .1, a + .6)) }, yE(-.7, -1.8)); G('g2', .72, -1.9, { e: fala(t, a + .4, b, 'falaFirme', 'firme'), look: -.6, ...peitoA(ease(t, a + .4, a + .9)) }, yE(.72, -1.9)); S.falam.push('g1', 'g2');
    const kv = ease(t, P('estranha') - .2, P('estranha') + .5); G('p3', 0, -2.7, { e: kv > .5 ? 'serenoN' : 'confuso', look: lerp(-.6 * Math.sin((t - a) * 2.4), .9, kv), cabeca: 6 * kv }, yE(0, -2.7)); } },
  // 34 · "ele tá dizendo que o cuidado dele é pessoal e vai até o fim.": Jesus pousa a mão na cabeça de um cordeiro e olha para ele com ternura; depois segue o caminho, o cordeiro ao lado e o rebanho atrás
  { cena: '34 cuidado pessoal', foco: ['jesus'], alt: .3, fn: (t, { a, b }) => { vai('encosta', TARDE, [-1, 0, -5]);
    camAt([1.3, 1.4, -.2], [-.9, 1.15, -4.6], 42); const tv = P('vai', 4), k = lin(t, tv - .3, b - .2), x = lerp(-1.0, -1.5, k), z = lerp(-4.05, -6.0, k), Rr = camRt(), an = k > 0 && k < 1;
    const r0 = rumo(-Rr.x, -Rr.z), dr = ((rumo(-.25, -1.95) - r0) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI, kt = ease(t, tv - .35, tv + .25);   // o cordeiro vira devagar para o caminho
    const xl = x + Rr.x * .66, zl = z + Rr.z * .66; ov(CORDEIRO, xl, zl, r0 + dr * kt, { s: .72, ergue: .7, fase: t * 9, k: an ? 1 : 0 });
    const Hw = CORDEIRO.Hd.localToWorld(V3(.04, .13, 0)), kh = ease(t, P('cuidado') - .45, P('cuidado') + .05) * (1 - ease(t, tv - .8, tv - .4)), y = yE(x, z);
    // a mão desce ao cordeiro num ARCO com o braço quase esticado (o alvo da mão anda pelo arco: o cotovelo não abre na cintura, regras 4/82)
    const Tm = bracoPos({ ...SOLTO_O, ...maoAqui('jesus', 1, x, y, z, Hw) }, 1).mao, S0 = bracoPos(SOLTO_O, 1).mao, O = [386, 455], ang = q => Math.atan2(q[0] - O[0], q[1] - O[1]), rr = q => Math.hypot(q[0] - O[0], q[1] - O[1]);
    const an2 = lerp(ang(S0), ang(Tm), kh), r2 = lerp(rr(S0), rr(Tm), kh), braco = kh > 0 ? { ...SOLTO_O, ...ikG(1, O[0] + r2 * Math.sin(an2), O[1] + r2 * Math.cos(an2)) } : SOLTO_O;
    G('jesus', x, z, { ...(an ? passo(t, 6.5) : {}), e: t < tv + .12 ? 'ternura' : 'alegre', blink: Math.abs(t - tv - .12) < .07, look: .3, ...braco }, y);
    for (let i = 0; i < 3; i++) { const xo = x - Rr.x * (1.0 + i * .55) + .5 + i * .35, zo = z - Rr.z * (1.0 + i * .55) + .9 + i * .6; ov(REB_A[i], xo, zo, rumo(-.25, -1.95), { fase: t * 8 + i, k: an ? 1 : 0, ergue: .4, cab: an ? 0 : (i % 2) }); } } },
]);
const desenha = t => { desenha0(t); ajustaSol(); }; desenha.lista = desenha0.lista;


// ═════════ AJUDANTES DAS OVELHAS E DAS MÃOS ═════════
const maoAqui = (k, sd, x, y, z, Wp) => { const m = cards[k].m; m.position.set(x, y, z); m.scale.setScalar(S.esc[k] || 1); return maoNo(k, sd, Wp); };   // a mão num ponto do mundo, com o cartão JÁ no lugar deste quadro (regra 198)
// as duas mãos apoiadas no alto do muro do lado (de 1,35 m), na frente do peito, cada uma do seu lado: no cartão, a altura do alto do muro + 12 cm
function maosNoMuro(y, kk) { const v = clamp(1000 - (1.47 - y) / .002, 480, 640), P2 = { ...SOLTO_O, ...ikG(-1, 236, v), ...ikG(1, 364, v) }; return kk >= 1 ? P2 : reta(SOLTO_O, P2, kk); }
const LIVRE_D = k => reta(SOLTO_O, LIVRE, k);
function loboEm(x, z, r, fase, k) { const h = hDe(LUGAR), fx = Math.cos(r), fz = -Math.sin(r), hf = h(x + fx * .32, z + fz * .32), hb = h(x - fx * .34, z - fz * .34); LOBO.em(x, (hf + hb) / 2, z, r, fase, k, Math.atan2(hf - hb, .66)); LOBO.G.updateMatrixWorld(true);
  const g = Math.min(...LOBO.pernas.map(Pq => { const c = Pq.localToWorld(V3(0, -.56, 0)); return c.y - h(c.x, c.z); })); LOBO.G.position.y -= g; LOBO.y -= g; LOBO.G.updateMatrixWorld(true); }
const OVC = [[-2.6, -3.0, .4], [-1.2, -5.2, 2.2], [.9, -3.9, -.6], [2.4, -6.4, 3.0], [-3.2, -6.6, .9], [1.9, -2.3, 2.6], [3.4, -4.4, 1.6], [-.4, -6.9, -.2]];
function ovelhasCurral(t) { OVC.forEach(([x, z, r], i) => ov(REB_A[i], x, z, r, { cab: i % 3 ? 1 : 0 })); }
const OVF = [[2.6, -4.2], [3.4, -6.3], [1.6, -5.5], [2.9, -2.6], [.9, -6.9], [1.5, -3.3]];
function ovelhasFogem(t, k, k2 = 0) { OVF.forEach(([x, z], i) => { const kk = clamp(k * 1.25 - i * .05), xx = lerp(x, x - 3.4 - (i % 3) * .45, kk) - .7 * k2, zz = z + .35 * k2 * (i % 2 ? 1 : -1);
  ov(REB_A[i], xx, zz, rumo(-1, (i % 2 - .5) * .5), { fase: t * 10 + i, k: (kk > 0 && kk < 1) || (k2 > 0 && k2 < 1) ? 1 : 0, ergue: .4 }); }); }
const OVA = [[1.2, .6, 2.0], [-.6, 1.4, .3], [.4, -1.5, 3.4], [-1.4, -.4, 1.2], [1.8, -.8, 2.6], [-.2, .2, -.5], [.9, 2.0, 4.0], [-1.6, 1.5, .8]];
function ovelhasAprisco(t) { OVA.forEach(([dx, dz, r], i) => ov(REB_A[8 + i], FX + dx, FZ + dz, r, { cab: i % 2 })); }
function rebanhoFarto(t) { for (let i = 0; i < 16; i++) { const a = i * 2.39 + .4, r = 1.4 + (i % 5) * .75, x = 13.4 + Math.cos(a) * r, z = -5.4 + Math.sin(a) * r * .9; if (z > -3.4 && Math.abs(x - 12.6) < 1.1) continue; ov(REB_A[i], x, z, a * 1.3 + i, { cab: i % 3 ? 1 : 0, ergue: i % 3 ? 0 : .3 }); }
  for (let i = 0; i < 3; i++) { const c = [[11.4, -7.6], [15.6, -4.0], [14.6, -8.0]][i], w = t * .9 + i * 2.1, x = c[0] + Math.cos(w) * .55, z = c[1] + Math.sin(w) * .45; ov(REB_A[16 + i], x, z, rumo(-Math.sin(w) * .55, Math.cos(w) * .45), { s: .62, fase: t * 11 + i, k: 1, ergue: .4 }); } }
const OVP = [[.4, -.7, .3], [1.5, .3, 2.6], [2.3, -1.4, 1.2], [.7, 1.55, -.8], [2.9, .2, 3.3], [1.6, -2.3, .6]];
function rebanhoPasto(t, m) { OVP.forEach(([x, z, r], i) => { const rr = m === 2 ? rumo(-2.8 - x, .2 - z) : r; ov(REB_A[i], x, z, rr, { cab: m === 2 ? 0 : i % 2, ergue: m === 2 ? .5 : 0 }); }); }
function rebanhoB(t, m, jx = 0, jz = 0) { for (let i = 0; i < 7; i++) { if (m === 0) { const a = i * 2.39, r = .8 + (i % 4) * .5; ov(REB_B[i], -13.4 + Math.cos(a) * r, -17.6 + Math.sin(a) * r * .7, a * 1.7, { cab: i % 3 ? 1 : 0 }); }
  else { const x = jx - 1.0 - i * .56, z = jz + .2 + .3 * Math.sin(i * 1.9) + (i % 2 ? .25 : -.25); ov(REB_B[i], x, z, rumo(1, -.25), { fase: t * 8 + i, k: 1, ergue: .3 }); } } }
const UM = Array.from({ length: 14 }, (_, i) => { const a = -Math.PI * .95 + i * (Math.PI * 1.25) / 13 + (i % 2) * .08, r = 1.25 + (i % 3) * .5; return [-3 + Math.cos(a) * r, -7.5 + Math.sin(a) * r * .85]; });   // a roda final (sem ovelha entre a câmera e Jesus)
function umRebanho(t, fixo = false) { const k = fixo ? 1 : ease(t, P('virar') - .7, P('so', 3) - .1); let ia = 0, ib = 0;
  UM.forEach(([x, z], i) => { const A = x > -3, o = A ? REB_A[ia++] : REB_B[ib++], sx = A ? 5.4 : -5.4, sz = A ? -1.2 : -1.6, kk = clamp(k * 1.15 - (i % 4) * .05);
    ov(o, x + sx * (1 - kk), z + sz * (1 - kk), A ? rumo(-1, .22) : rumo(1, .3), { fase: t * 8 + i, k: kk > 0 && kk < 1 ? 1 : 0, cab: fixo && i % 3 === 0 ? 1 : 0, ergue: fixo ? 0 : .3 }); }); }
const rebanhoTarde = t => umRebanho(t, true);

// ═════════ REGRAS PRÓPRIAS DA HISTÓRIA (cada uma com um caso em teste() que PRECISA falhar, no limite exato) ═════════
//  ARESTA   (regras 109/120): pilar, canto de casa, batente ou tronco atrás de uma cabeça a menos de 2% da largura do contorno dela = ERRO
//  OCLU     (regras 74/189): peça opaca do lugar (muro, pilar, pedra, árvore) entre a câmera e o rosto de QUALQUER cartão: 1 dos 9 pontos do rosto coberto = ERRO
//  PULO     (regras 2/81 e aviso de 21/12): entre quadros seguidos do mesmo plano, mão que salta > 60 px, cabeça/corpo que gira > 3°, ou quem muda de lugar > 0,15 m = ERRO;
//           e NO CORTE (último quadro de um plano x primeiro do seguinte, a mesma pessoa à vista nos dois): mão (no cartão) que salta > 60 px ou cabeça/corpo que gira > 3° = ERRO (regra 81)
//  CORTE    (regras 78/192): corte no MESMO lugar com a câmera a < 0,5 m e < 10° da anterior = ERRO; com câmera parecida (< 1 m e < 20°), a mesma pessoa com < 15% de diferença de tamanho e < 10% de deslocamento = JUMP CUT
//  PES      (regra 5 do guia, "pés no chão"): todo casco de ovelha e todo pé do lobo a no máximo 3 cm do chão (nem flutua nem afunda) = senão ERRO
//  DENTRO   (regra 17): nenhuma ovelha no chão a menos de 0,45 m (na horizontal) de uma pessoa (a ovelha atravessaria o cartão)
//  LOBO     (sem violência; regras 182/186): o lobo fica SEMPRE a ≥ 6 m de toda ovelha e de toda pessoa; de "lobo" ao fim de "chegando", de perfil (60°–120° do olhar da câmera) e inteiro, a ≥ 5% das bordas
//  ROUBO    (sem violência): a mão do ladrão nunca chega a menos de 0,6 m (na horizontal) de uma ovelha
//  PORTA    (regras 16/24/164): a folha só gira com a mão do porteiro a ≤ 3% da largura (na tela) do ponto da folha; ninguém (gente ou ovelha) no setor que a folha ainda vai varrer
//  MOLDURA  (regra 59): plano da parábola (o dourado do curral e do pasto) só depois de um plano com Jesus à vista; ao sair da parábola, o plano seguinte tem Jesus ou o povo à vista
//  GRUPO    (regra 113): plano com palavra de grupo (galera, monte de gente, ninguém, o pessoal) tem ≥ 3 figurantes à vista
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
const cascos = o => o.pernas.map(Pq => Pq.localToWorld(V3(0, -.4, 0)));
const pePessoa = k => cards[k].m.position;
let ANT = null, PULO_ANT = null, OCLU_ANT = null, MOLD = null;
const FIGS = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9', 'g1', 'g2'];
function extras(res) {
  const vis = Object.keys(cards).filter(k => cards[k].m.visible), mesmo = (X) => X && Math.abs(S.t - X.t) < 1e-6;
  // ARESTA (todo cartão visível)
  for (const k of vis) { const h = cabeca(k); if (h.c2[2] >= 1 || Math.abs(h.c2[0]) > 1.05 || Math.abs(h.c2[1]) > 1.05) continue;
    for (const A of [...(ARESTAS[LUGAR] || []), ...TESTE_AR]) { const yc = Math.min(A.y1 - .02, Math.max(A.y0, h.C.y)), E = V3(A.x, yc, A.z); if (prof(E) < prof(h.T) || (!A.teste && escondido(V3(A.x, A.y1 - .02, A.z)))) continue;
      const top = PX(proj(A.x, A.y1, A.z)), bot = PX(proj(A.x, A.y0, A.z)); if (top[1] < h.c[1] - h.rH || bot[1] > h.a[1] + .5 * h.rH) continue;   // a aresta na tela não chega à faixa da cabeça (do queixo ao alto)
      const e = PX(proj(E.x, E.y, E.z)), e1 = PX(proj(E.x + .5, E.y, E.z)), rpx = A.r * Math.abs(e1[0] - e[0]) / .5, gap = Math.abs(e[0] - h.c[0]) - rpx - .95 * h.rH;
      if (gap < .02 * W) res.caixas.push(`ARESTA (${A.nome}) a ${(gap / W * 100).toFixed(1)}% da largura da cabeça de ${k} (< 2%)`); } }
  // OCLU (o AUDIT chama duas vezes no mesmo t: repete o resultado)
  if (mesmo(OCLU_ANT)) res.caixas.push(...OCLU_ANT.err);
  else { const err = []; for (const k of vis) { const h = cabeca(k); if (h.c2[2] >= 1 || Math.abs(h.c2[0]) > 1.1 || Math.abs(h.c2[1]) > 1.1) continue; const o = ocluDe(k); if (o.n) err.push(`OCLU: ${o.n} de 9 pontos do rosto de ${k} cobertos por ${o.nome}`); } res.caixas.push(...err); OCLU_ANT = { t: S.t, err }; }
  // PULO
  if (mesmo(PULO_ANT)) res.caixas.push(...PULO_ANT.err);
  else { const err = [], cur = {};
    for (const k of vis) { const po = S.pose[k]; if (!po) continue; const mL = bracoPos(po.arms, -1).mao, mR = bracoPos(po.arms, 1).mao, Pp = cards[k].m.position;
      cur[k] = { mL, mR, lean: po.lean || 0, cab: po.cabeca || 0, sd: po.sd || 0, aj: po.aj || 0, qx: po.queixo || 0, x: Pp.x, z: Pp.z, y: Pp.y, esc: cards[k].m.scale.x };
      const o = PULO_ANT && S.t - PULO_ANT.t < .04 ? PULO_ANT.cur[k] : null; if (!o) continue;
      const corte = PULO_ANT.cena !== S.cena, onde = corte ? `no corte (${PULO_ANT.cena.slice(0, 2)} → ${S.cena.slice(0, 2)})` : 'num quadro';   // no corte a câmera muda: compara a pose (a mão no cartão), não o lugar
      for (const [n, A, Bq] of [['esquerda', o.mL, mL], ['direita', o.mR, mR]]) { const d = Math.hypot(A[0] - Bq[0], A[1] - Bq[1]); if (d > 60) err.push(`PULO: mão ${n} de ${k} salta ${d.toFixed(0)} px ${onde}`); }
      if (Math.abs(o.lean - cur[k].lean) > 3 || Math.abs(o.cab - cur[k].cab) > 3) err.push(`PULO: cabeça/corpo de ${k} gira > 3° ${onde}`);
      if (Math.abs(o.sd - cur[k].sd) > .2 || Math.abs(o.aj - cur[k].aj) > .2 || Math.abs(o.qx - cur[k].qx) > .25) err.push(`PULO: ${k} senta/ajoelha/baixa a cabeça ${onde}`);
      if (!corte && Math.hypot(o.x - cur[k].x, o.z - cur[k].z, o.y - cur[k].y) > .15 && Math.abs(o.esc - cur[k].esc) < .2) err.push(`PULO: ${k} muda de lugar num quadro`); }
    res.caixas.push(...err); PULO_ANT = { t: S.t, cena: S.cena, cur, err }; }
  // CORTE / JUMP CUT
  { if (mesmo(ANT)) res.caixas.push(...ANT.err);
    else { const agora = { t: S.t, cena: S.cena, lugar: LUGAR, pos: cam.position.clone(), dir: fw(), foco: {}, err: [] }, err = agora.err;
      for (const k of S.foco) if (cards[k].m.visible) { const h = cabeca(k), pe = proj(cards[k].m.position.x, cards[k].m.position.y, cards[k].m.position.z); agora.foco[k] = { alt: (h.t2[1] - pe[1]) / 2, x: h.c2[0] / 2 }; }
      if (ANT && S.t - ANT.t < .05 && ANT.cena !== S.cena && ANT.lugar === LUGAR) { const dp = ANT.pos.distanceTo(agora.pos), ang = Math.acos(clamp(ANT.dir.dot(agora.dir), -1, 1)) * 180 / Math.PI;
        if (dp < .5 && ang < 10) err.push(`CORTE sem mudar a câmera (${ANT.cena} → ${S.cena}: ${dp.toFixed(2)} m, ${ang.toFixed(1)}°)`);
        if (dp < 1 && ang < 20) for (const [k, q] of Object.entries(agora.foco)) { const o = ANT.foco[k]; if (o && Math.abs(q.alt / o.alt - 1) < .15 && Math.abs(q.x - o.x) < .10) err.push(`JUMP CUT de ${k} (${ANT.cena} → ${S.cena})`); } }
      res.caixas.push(...err); ANT = agora; } }
  // PES (cascos das ovelhas e pés do lobo no chão: |folga| ≤ 3 cm)
  { const h = hDe(LUGAR), folga = cs => { const g = cs.map(c => c.y - h(c.x, c.z)); return [Math.min(...g), Math.min(...g.map(Math.abs))]; };
    for (const q of OV_VIS) { const [mn, ab] = folga(cascos(q.o)); if (ab > .03) res.caixas.push(`PÉS: ovelha flutuando (casco mais baixo a ${(ab * 100).toFixed(1)} cm do chão, > 3 cm)`); if (mn < -.03) res.caixas.push(`PÉS: casco de ovelha afundado ${(-mn * 100).toFixed(1)} cm (> 3 cm)`); }
    if (LOBO.G.visible) { const [mn, ab] = folga(LOBO.pernas.map(Pq => Pq.localToWorld(V3(0, -.56, 0)))); if (ab > .03 || mn < -.03) res.caixas.push(`PÉS: pé do lobo fora do chão (${(ab * 100).toFixed(1)} / ${(mn * 100).toFixed(1)} cm)`); } }
  // DENTRO (ovelha no chão a < 0,45 m de uma pessoa)
  for (const k of vis) { const p = pePessoa(k); for (const q of OV_VIS) { const d = Math.hypot(q.x - p.x, q.z - p.z); if (d < .45) res.caixas.push(`DENTRO: ovelha a ${d.toFixed(3)} m de ${k} (< 0,45)`); } }
  // LOBO
  if (LOBO.G.visible) { for (const q of OV_VIS) { const d = Math.hypot(q.x - LOBO.x, q.z - LOBO.z); if (d < 6) res.caixas.push(`LOBO a ${d.toFixed(2)} m de uma ovelha (< 6)`); }
    for (const k of vis) { const p = pePessoa(k), d = Math.hypot(p.x - LOBO.x, p.z - LOBO.z); if (d < 6) res.caixas.push(`LOBO a ${d.toFixed(2)} m de ${k} (< 6)`); }
    if (S.t >= P('lobo') && S.t <= F('chegando', 2)) { const f = V3(Math.cos(LOBO.r), 0, -Math.sin(LOBO.r)), c = fw().setY(0).normalize(), ang = Math.acos(clamp(f.dot(c), -1, 1)) * 180 / Math.PI;
      if (ang < 60 || ang > 120) res.caixas.push(`LOBO fora de perfil (${ang.toFixed(1)}° do olhar da câmera)`);
      const bx = new THREE.Box3().setFromObject(LOBO.G); let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (const X of [bx.min.x, bx.max.x]) for (const Y of [bx.min.y, bx.max.y]) for (const Z of [bx.min.z, bx.max.z]) { const q = proj(X, Y, Z); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
      const mg = Math.min(x0 + 1, 1 - x1, y0 + 1, 1 - y1) / 2; if (mg < .05) res.caixas.push(`LOBO a ${(mg * 100).toFixed(1)}% da borda (< 5%) na palavra`); } }
  // ROUBO
  if (cards.ladrao.m.visible && S.maos.ladrao) for (const Mw of S.maos.ladrao) for (const q of OV_VIS) { const d = Math.hypot(q.x - Mw.x, q.z - Mw.z); if (d < .6) res.caixas.push(`ROUBO: mão do ladrão a ${d.toFixed(3)} m de uma ovelha (< 0,6)`); }
  // PORTA
  if (PORTA) { const { th, th0, quem, sd, P: Pf } = PORTA;
    if (Math.abs(th - th0) > 1e-4) { const Mw = S.maos[quem] && S.maos[quem][sd < 0 ? 0 : 1]; if (!Mw) res.caixas.push('PORTA: a folha gira sem a mão na folha'); else { const A = PX(proj(Mw.x, Mw.y, Mw.z)), Bq = PX(proj(Pf.x, Pf.y, Pf.z)), d = Math.hypot(A[0] - Bq[0], A[1] - Bq[1]) / W; if (d > .03) res.caixas.push(`PORTA: a mão do ${quem} a ${(d * 100).toFixed(1)}% da largura da folha (> 3%)`); } }
    const noCaminho = (x, z) => { const dx = x - HG[0], dz = z - HG[1], d = Math.hypot(dx, dz), ph = Math.atan2(dz, dx); return d < PW + .1 && ph > th + .02 && ph < 1.6; };
    for (const k of vis) { const p = pePessoa(k); if (noCaminho(p.x, p.z)) res.caixas.push(`PORTA: ${k} no caminho da folha`); } for (const q of OV_VIS) if (noCaminho(q.x, q.z)) res.caixas.push('PORTA: ovelha no caminho da folha'); }
  // MOLDURA
  { if (mesmo(MOLD)) res.caixas.push(...MOLD.err);
    else { const agora = { t: S.t, cena: S.cena, lugar: LUGAR, jesus: vis.includes('jesus'), povo: vis.some(k => FIGS.includes(k)), err: [] };
      if (MOLD && S.t - MOLD.t < .05 && MOLD.cena !== S.cena) { const ia = OUROS.includes(MOLD.lugar), ib = OUROS.includes(LUGAR);
        if (ib && !ia && !MOLD.jesus) agora.err.push(`MOLDURA: a parábola (${S.cena}) começa sem Jesus no plano anterior (${MOLD.cena})`);
        if (ia && !ib && !agora.jesus && !agora.povo) agora.err.push(`MOLDURA: a volta da parábola (${S.cena}) sem Jesus nem o povo`); }
      res.caixas.push(...agora.err); MOLD = agora; } }
  // GRUPO
  if (GRUPOS.includes(S.cena.slice(0, 2))) { const n = vis.filter(k => FIGS.includes(k) && (q => q[2] < 1 && Math.abs(q[0]) < 1 && Math.abs(q[1]) < 1)(cabeca(k).c2)).length; if (n < 3) res.caixas.push(`GRUPO: só ${n} figurantes à vista com palavra de grupo (< 3)`); }
}
function teste(T0, t) {
  // cada caso <nome> fica logo ALÉM do limite (PRECISA falhar); <nome>ok fica logo AQUÉM do mesmo limite (não pode dar o erro): o limite exato da regra 140
  TESTE_AR.length = 0; const c2 = S.cena.slice(0, 2), OK = T0.endsWith('ok'), T = OK ? T0.slice(0, -2) : T0, lim = (fora, dentro) => OK ? dentro : fora;
  if (T === 'aresta' && c2 === '04' && cards.jesus.m.visible) { const h = cabeca('jesus'), Rr = camRt(), back = fw().setY(0).normalize(), B0 = h.T.clone().addScaledVector(back, 1.2);
    const r = .05, at = s => { const Q = B0.clone().addScaledVector(Rr, s), e = PX(proj(Q.x, h.T.y, Q.z)), e1 = PX(proj(Q.x + .5, h.T.y, Q.z)); return Math.abs(e[0] - h.c[0]) - r * Math.abs(e1[0] - e[0]) / .5 - .95 * h.rH; };
    let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (at(m) < lim(.0199, .0201) * W) lo = m; else hi = m; } const Q = B0.clone().addScaledVector(Rr, lo); TESTE_AR.push({ x: Q.x, z: Q.z, y0: 0, y1: 4, r, nome: `poste de teste a ${lim('1,99', '2,01')}%`, teste: true }); }
  if (T === 'oclu' && c2 === '04' && cards.jesus.m.visible) { const L0 = M.LUGARES[LUGAR], h = cabeca('jesus'), Rr = camRt(), B0 = cam.position.clone().lerp(h.C, .5); L0.add(POSTE_T); POSTE_T.visible = true;
    const poe = s => { POSTE_T.position.copy(B0).addScaledVector(Rr, s); POSTE_T.position.y = h.C.y; POSTE_T.updateMatrixWorld(true); return ocluDe('jesus').n; };
    let lo = 0, hi = 1.5; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (poe(m) > 0) lo = m; else hi = m; } poe(lim(lo, hi)); }   // o poste a meia distância, no ponto em que cobre 1 (e só 1) dos 9 pontos do rosto
  if (T === 'pulo' && t >= P('solta') && t < P('solta') + .1 && S.pose.jesus) { const [u, v] = bracoPos(S.pose.jesus.arms, -1).mao; Object.assign(S.pose.jesus.arms, ikG(-1, u + lim(61, 59), v)); }   // a mão salta 61 px (59 no ok; o limite é 60)
  if (T === 'pulocorte' && c2 === '18' && t - S.plano.a < 1 / 30 && S.pose.jesus) { const [u, v] = bracoPos(S.pose.jesus.arms, -1).mao; Object.assign(S.pose.jesus.arms, ikG(-1, u + lim(61, 59), v)); }   // no 1º quadro do 18 a mão de Jesus fica 61 px (59 no ok) longe de onde estava no último do 17 (o limite é 60)
  if (T === 'corte' && c2 === '18' && t - S.plano.a < .05 && ANT && ANT.cena !== S.cena) { cam.position.copy(ANT.pos).addScaledVector(ANT.dir, lim(.499, .501)); cam.lookAt(cam.position.clone().add(ANT.dir)); cam.updateMatrixWorld(); }   // a câmera do fim do 17, 0,499 m adiante na mesma direção
  if (T === 'pes' && c2 === '05' && OV_VIS.length) { const q = OV_VIS[0], h = hDe(LUGAR); q.o.G.position.y += lim(.0305, .0295) - Math.min(...cascos(q.o).map(c => c.y - h(c.x, c.z))); q.o.G.updateMatrixWorld(true); }   // a ovelha erguida: o casco mais baixo a 3,05 cm do chão (o limite é 3)
  if (T === 'dentro' && c2 === '16' && cards.jesus.m.visible) { const p = pePessoa('jesus'), o = REB_A[20]; ov(o, p.x + lim(.449, .451), p.z, 0); }
  if (T === 'lobo' && c2 === '24' && LOBO.G.visible) { ov(REB_A[20], LOBO.x - lim(5.99, 6.01), LOBO.z, 0); }
  if (T === 'loboperfil' && c2 === '24' && LOBO.G.visible) { const c = fw().setY(0).normalize(), a = Math.atan2(-c.z, c.x) + lim(59.9, 60.1) * Math.PI / 180; loboEm(LOBO.x, LOBO.z, a, t * 7, 1); }   // girado e de novo com os pés no chão
  if (T === 'lobomargem' && c2 === '24' && LOBO.G.visible) { const Rr = camRt(), x0 = LOBO.x, z0 = LOBO.z, r0 = LOBO.r, mg = s => { loboEm(x0 + Rr.x * s, z0 + Rr.z * s, r0, t * 7, 1); const bx = new THREE.Box3().setFromObject(LOBO.G); let x1 = -9; for (const X of [bx.min.x, bx.max.x]) for (const Y of [bx.min.y, bx.max.y]) for (const Z of [bx.min.z, bx.max.z]) x1 = Math.max(x1, proj(X, Y, Z)[0]); return (1 - x1) / 2; };
    let lo = 0, hi = 15; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (mg(m) > lim(.049, .051)) lo = m; else hi = m; } mg(lo); LOBO.x = LOBO.G.position.x; LOBO.z = LOBO.G.position.z; }   // a borda direita do lobo a 4,9% (o limite é 5%)
  if (T === 'roubo' && c2 === '19' && S.maos.ladrao) { const [M0, M1] = S.maos.ladrao, d = V3(M1.x - M0.x, 0, M1.z - M0.z), n = d.length() > 1e-6 ? d.normalize() : V3(1, 0, 0); ov(REB_A[20], M1.x + n.x * lim(.599, .601), M1.z + n.z * lim(.599, .601), 0); }   // a ovelha do lado de fora da mão 1 (a outra mão fica mais longe)
  if (T === 'porta' && PORTA && Math.abs(PORTA.th - PORTA.th0) > 1e-4) { const Mw = S.maos[PORTA.quem][PORTA.sd < 0 ? 0 : 1], A = PX(proj(Mw.x, Mw.y, Mw.z)), Rr = camRt(); const dd = s => { const Q = Mw.clone().addScaledVector(Rr, s), q = PX(proj(Q.x, Q.y, Q.z)); return Math.hypot(q[0] - A[0], q[1] - A[1]) / W; };
    let lo = 0, hi = 2; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (dd(m) < lim(.031, .029)) lo = m; else hi = m; } PORTA.P = Mw.clone().addScaledVector(Rr, lo); }   // o ponto da folha a 3,1% da mão (o limite é 3%)
  if (T === 'portacaminho' && PORTA) { const ph = PORTA.th + .1, d = PW + .1 + lim(-.005, .005); ov(REB_A[20], HG[0] + Math.cos(ph) * d, HG[1] + Math.sin(ph) * d, 0); }
  if (T === 'moldura' && c2 === '04' && (OK ? t < S.plano.b - 2 / 30 : true)) cards.jesus.m.visible = false;   // sem Jesus no fim do 04, antes da parábola (no ok ele some do 04 mas volta nos 2 últimos quadros: é o último quadro que conta)
  if (T === 'molduravolta' && c2 === '07' && t - S.plano.a < 1 / 30) { cards.jesus.m.visible = false; for (const k of FIGS) if (OK ? k !== 'p3' : true) cards[k].m.visible = false; }   // a volta da parábola (06 → 07) sem Jesus nem o povo (no ok fica só o p3: o povo à vista basta)
  if (T === 'grupo' && c2 === '01') { const vs = FIGS.filter(k => cards[k].m.visible && (q => q[2] < 1 && Math.abs(q[0]) < 1 && Math.abs(q[1]) < 1)(cabeca(k).c2)); vs.slice(lim(2, 3)).forEach(k => { cards[k].m.visible = false; }); }   // só 2 figurantes no quadro (3 no ok; o mínimo é 3)
}
window.PLANOS = desenha.lista;
window.CABECAS = () => Object.keys(cards).filter(k => cards[k].m.visible).map(k => { const h = cabeca(k), p = cards[k].m.position, Rr = camRt(), s = cards[k].m.scale.x, y = p.y + 1.0;
  const xa = proj(p.x - Rr.x * .42 * s, y, p.z - Rr.z * .42 * s)[0], xb = proj(p.x + Rr.x * .42 * s, y, p.z + Rr.z * .42 * s)[0]; return { k, c: h.c2, t: h.t2, rH: h.rH, pe: proj(p.x, p.y, p.z), x0: Math.min(xa, xb), x1: Math.max(xa, xb) }; });
window.LUGAR = () => LUGAR;
window.LOBO = LOBO;   // para as medidas em pixels (ferramentas do scratch)

contrato({ DUR: TL.DUR, render: desenha, extras, teste, nuvensDoPlano: () => {},
  cita: [[P('jesus', 1), F('galera'), ['jesus']], [P('ele', 2), F('solta'), ['jesus']], [P('ladrao', 1), F('ladrao', 1), ['ladrao']], [P('ele', 3), F('explica'), ['jesus']], [P('pastor', 1), F('verdade'), ['pastor']],
    [P('porteiro'), F('abre'), ['porteiro']], [P('ele', 4), F('nome'), ['pastor']], [P('estranho'), F('estranho'), ['estranho']], [P('ele', 5), F('manda'), ['jesus']], [P('ele', 6), F('contrasta'), ['jesus']],
    [P('ladrao', 2), F('destruir'), ['ladrao']], [P('ele', 7), F('fundo', 1), ['jesus']], [P('eu', 3), F('pastor', 2), ['jesus']], [P('bom', 2), F('ovelhas', 3), ['jesus']], [P('mercenario'), F('importa'), ['mercenario']],
    [P('jesus', 2), F('aprisco'), ['jesus']], [P('pastor', 4) - .4, F('pastor', 4), ['jesus']], [P('ele', 8), F('fim'), ['jesus']]] });
