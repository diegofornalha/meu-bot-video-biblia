// 182 · A visita dos magos (Mateus 2,1-12) — piloto do CENÁRIO EM 3D: personagens 2D (cartões), mundo com volume, luz e sombra de verdade (lib/mundo3d.js).
import { S } from './lib/estado.js';
import { ease, lerp, clamp, sm, rnd } from './lib/math.js';
import { elenco, pessoa, cards, passo, poe, doCartao, poseCartao, uvVis, segura } from './lib/cast.js';
import { gesto, reta, ikFora, SOLTO_O } from './lib/arms.js';
import { TU_D, TU_E, PEITO_I, PALMAS_C, LIVRE, ORA, APONTA, ESPANTO_P, NAO_J } from './lib/poses.js';
import { B, fala, troca } from './lib/expr.js';
import { cam } from './lib/stage.js';
import { camAt, camMove } from './lib/camera.js';
import { fumo } from './lib/fx.js';
import { tempos } from './lib/timeline.js';
import { contrato } from './lib/audit-page.js';
import * as M from './lib/mundo3d.js';
const { THREE, V3, mat, bloco, parede, poe3, scene } = M;

const TL = await tempos('./184_visita-dos-magos_timestamps.json'), P = TL.palavra;
TL.chaves(['jesus', 'herodes', 'estrela', 'perturbado', ['belem', 2], ['belem', 3], 'mentira', ['estrela', 3], 'alegria', ['menino', 3], 'adoram', 'ouro', 'incenso', 'mirra', 'sonho', ['caminho', 1]]);

elenco({
  gaspar: { pele: '#8a5a3a', manto: '#6a2a8a', barra: '#f0b830', faixa: '#f0b830', cabelo: '#1a1210', estilo: 'curto', barba: '#1a1210', turbante: '#f2e6cc', turbante2: '#c89a30', capa: '#c87a20' },
  melquior: { pele: '#e0b088', manto: '#1f7a6a', barra: '#f0d070', faixa: '#d84a30', cabelo: '#e8e4dc', estilo: 'curto', barba: '#ece8e0', rugas: true, turbante: '#d84a30', turbante2: '#f0d070', capa: '#17486a' },
  baltasar: { pele: '#c08a5c', manto: '#c23a3a', barra: '#f4d480', faixa: '#23407a', cabelo: '#3a2014', estilo: 'curto', barba: '#3a2014', turbante: '#2a4a9a', turbante2: '#f4d480', capa: '#3a2a6a' },
  herodes: { pele: '#dcab82', manto: '#7a1a34', barra: '#f0b830', faixa: '#f0b830', cabelo: '#2a1a14', estilo: 'curto', barba: '#2a1a14', coroa: '#f4c030', capa: '#4a1838' },
  maria: { pele: '#d9a47c', manto: '#3a72b8', barra: '#e8e0cc', faixa: '#e8e0cc', cabelo: '#3a2418', estilo: 'longo', capuz: '#e6eef6', cilios: true },
  sac1: { pele: '#d9a87e', manto: '#ece2c8', barra: '#3a5a9a', faixa: '#3a5a9a', cabelo: '#b8b0a4', estilo: 'curto', barba: '#c4bcb0', turbante: '#f4eedc', turbante2: '#e8b840', turbanteAlto: true, colar: '#e8b840' },
  sac2: { pele: '#c08e66', manto: '#4a6a4a', barra: '#e0c070', faixa: '#e0c070', cabelo: '#2a1c14', estilo: 'curto', barba: '#2a1c14', capuz: '#d8ceb0' },
  mestre: { pele: '#dcae88', manto: '#5a4a7a', barra: '#e0c070', faixa: '#e0c070', cabelo: '#8a7a6a', estilo: 'curto', barba: '#8a7a6a', capuz: '#c8b48c', rugas: true },
  p1: { pele: '#d0a078', manto: '#c87a3a', faixa: '#6a3a20', cabelo: '#2a1a12', estilo: 'curto', barba: '#2a1a12' },
  p2: { pele: '#e0b490', manto: '#a84a6a', faixa: '#e8d8b0', cabelo: '#4a2a1a', estilo: 'longo', capuz: '#e8d0b8', cilios: true },
  p3: { pele: '#b07c54', manto: '#4a7a9a', faixa: '#e0c070', cabelo: '#1a1210', estilo: 'curto' },
  p4: { pele: '#dcae88', manto: '#7a8a3a', faixa: '#5a3a20', cabelo: '#d8d0c4', estilo: 'curto', barba: '#d8d0c4', rugas: true },
}, { gaspar: 2.4, melquior: 2.4, baltasar: 2.4, herodes: 2.4, maria: 2.4, sac1: 2.2, sac2: 1.8, mestre: 1.8, p1: 1.8, p2: 1.8, p3: 1.6, p4: 1.6 });
M.cartoesNoMundo();
const MAGOS = ['melquior', 'gaspar', 'baltasar'];

// ═════════ LUGARES ═════════
// — BELÉM: rua subindo entre casas de adobe até a casa do menino (em z = 0) —
const belem = M.lugar('belem');
{ const g = belem, chao = mat('lajes', '#c0a684');
  M.terreno(120, 120, 90, 90, (x, z) => { const r = Math.max(0, Math.abs(x) - 4), f = Math.max(0, -z - 7); return Math.min(9, f * .24 + (z < 2 ? 0 : 0)) + (r > 14 ? (r - 14) * .12 : 0) + (M.fbm(x * .4 + 50, z * .4 + 50, 2) - .4) * .12 * (r > 1 ? 1 : .2); }, mat('estuque', '#a88c66'), g, 1);
  poe3(g, bloco(6.4, .1, 60, .02), chao, 0, -.03, 24, { r: [0, 0, 0] });
  const cs = ['#e2caa2', '#d8bc92', '#ead8b8', '#cfae84', '#e6d0ac'];
  { const m = mat('estuque', '#ecd6ae'), G0 = M.casa3(g, 0, -3.2, 6.2, 3.7, 4.8, { cor: '#ecd6ae', i: 4, cupula: true, porta: false, soCorpo: true }); poe3(g, parede(6.2, 3.7, .5, [{ x: 0, y: 0, w: 1.7, h: 2.7, arco: true }, { x: -2.15, y: 1.35, w: .7, h: 1.05, arco: true }, { x: 2.15, y: 1.35, w: .7, h: 1.05, arco: true }], .05), m, 0, 0, -.3); poe3(g, bloco(2.3, .14, 1, .03), mat('blocos', '#c8b490'), 0, 0, .1);
    const q = new THREE.MeshBasicMaterial({ color: '#c87a30', toneMapped: false }); for (const [x, y, w, h] of [[0, 1.35, 1.7, 2.7], [-2.15, 1.87, .7, 1.05], [2.15, 1.87, .7, 1.05]]) { poe3(g, new THREE.PlaneGeometry(w, h), q, x, y, -.79, { sombra: false }); M.brilhoFixo(g, x, y, .1, h * 1.5, .22); } for (const s of [-1, 1]) poe3(g, bloco(.98, .1, .3, .02), mat('madeira', '#8a5e38'), s * 2.15, 1.25, -.2); }
  for (let k = 0; k < 6; k++) for (const s of [-1, 1]) { const i = k * 2 + (s > 0), w = 4.4 + rnd(i) * 2, h = 3 + rnd(i * 3) * 3.2; M.casa3(g, s * (4.2 + w / 2 + rnd(i * 7) * .8), 3.2 + k * 6.4, 5.4, h, w, { r: -s * Math.PI / 2, cor: cs[i % 5], i: i + 9, escada: i % 3 === 0, cupula: i % 4 === 1 }); }
  for (let k = 0; k < 26; k++) { const a = rnd(k * 3) * 2 - 1, z = -10 - (k % 5) * 5.2, x = a * (12 + (k % 5) * 5), w = 3.6 + rnd(k) * 3; if (Math.abs(x) < 3 && z > -12) continue; M.casa3(g, x, z, w, 2.8 + rnd(k * 5) * 3, 3.6 + rnd(k * 2), { y: Math.min(9, (-z - 7) * .24) - .4, r: (rnd(k * 9) - .5) * .5, cor: cs[k % 5], i: k + 40, cupula: k % 3 === 0, lados: false }); }
  M.palma3(g, -4.5, .6, 5.4, 0, 1); M.palma3(g, 4.9, -5.8, 7, 0, 2); M.palma3(g, -9, -9, 7.5, .6, 4); M.oliveira3(g, 4.1, 1.0, .85, 0, 3);
  for (const [x, z, s, c] of [[-2.7, .15, 1, '#b8683c'], [-3.2, .5, .7, '#c88850'], [2.8, .2, .85, '#a8583a'], [-3.7, 9.5, 1.1, '#b8683c'], [3.7, 14, 1, '#c07848']]) M.vaso(g, x, z, s, c); M.caixote(g, 3.5, 7.5, .8, .5, .6, .3); M.saco(g, 3.2, 8.4); M.saco(g, -3.4, 14.4, 1.1);
  M.toldo(g, -4.05, 2.5, 11, 3, 1.7, '#b03a30', '#f0e2c4', Math.PI / 2); M.toldo(g, 4.05, 2.4, 17, 3, 1.6, '#2a5a8a', '#f0e2c4', -Math.PI / 2); M.tocha(g, -1.3, 2.35, -.05, .8); M.tocha(g, 1.3, 2.35, -.05, .8);
  for (const [x, z, r, h, i] of [[-50, -60, 48, 16, 1], [40, -66, 56, 20, 2], [0, -80, 60, 15, 3]]) M.colina(g, x, z, r, h, '#7a6a70', i); }
const fachoB = M.facho(belem, .15, 3.4, 13); fachoB.position.set(0, 10.4, -2.6);

// — JERUSALÉM: muralha com portão, torres, a cidade em degraus e o templo ao fundo —
const jeru = M.lugar('jeru');
{ const g = jeru, pd = mat('blocos', '#e2c290'), pd2 = mat('blocos', '#d2ae7c'), H = 8.6;
  M.terreno(150, 90, 60, 40, (x, z) => (M.fbm(x * .2 + 50, z * .2 + 50, 3) - .45) * .5 * clamp((Math.hypot(x, z - 6) - 9) / 14), mat('estuque', '#c8a676'), g); poe3(g, bloco(18, .08, 24, .02), mat('lajes', '#d8ba8c'), 0, -.04, 11.5);
  poe3(g, parede(60, H, 2.4, [{ x: 0, y: 0, w: 4.6, h: 6.2, arco: true }], .06), pd);
  poe3(g, parede(6.4, 7.6, .5, [{ x: 0, y: 0, w: 4.6, h: 6.2, arco: true }], .06), pd2, 0, 0, .42);
  for (let x = -29; x <= 29; x += 1.9) poe3(g, bloco(1.15, 1.1, .7, .05), pd, x, H - .03, -.42);
  for (const s of [-1, 1]) { poe3(g, bloco(4.4, 12, 4.6, .07), pd2, s * 5.6, 0, -.3); poe3(g, bloco(5, .5, 5.2, .06), pd, s * 5.6, 11.9, -.3); for (let k = 0; k < 4; k++) for (const [a, b] of [[-1.9 + k * 1.27, 2.2], [-1.9 + k * 1.27, -2.2]]) poe3(g, bloco(.8, 1, .6, .05), pd, s * 5.6 + a, 12.35, -.3 + b); for (let k = 0; k < 3; k++) for (const e of [-1, 1]) poe3(g, bloco(.6, 1, .7, .05), pd, s * 5.6 + e * 2.15, 12.35, -1.6 + k * 1.3);
    poe3(g, new THREE.PlaneGeometry(.5, 1.5), mat('liso', '#20140f'), s * 5.6, 8.6, 2.02, { sombra: false }); poe3(g, bloco(.9, .14, .3, .02), pd, s * 5.6, 7.7, 2.05); M.cortina(g, s * 5.6, 4.1, 2.12, 1.25, 3, s > 0 ? '#8a2438' : '#24508a', 0, 3); poe3(g, bloco(1.6, .1, .12, .02), mat('madeira', '#6a4426'), s * 5.6, 7.1, 2.12); }
  for (const s of [-1, 1]) { const f = poe3(g, bloco(2.3, 5.6, .16, .03), mat('madeira', '#7a4c2a'), s * 3.25, 0, -3.4, { r: [0, s * 1.35, 0] }); for (const y of [.8, 2.6, 4.4]) poe3(f, bloco(2.2, .16, .22, .02), mat('liso', '#4a3a30', { metalness: .7, roughness: .5 }), 0, y, 0); }
  const cs = ['#ecd0a0', '#e0be8c', '#f2dcb4', '#d6b080', '#e8caa0'];
  for (let k = 0; k < 44; k++) { const f = k % 6, z = -9 - f * 6.4, x = (Math.floor(k / 6) - 3.5) * 6.4 + (rnd(k) - .5) * 3 + (f % 2) * 3; if (Math.abs(x) < 2.6 && f < 2) continue; M.casa3(g, x, z, 3.8 + rnd(k * 3) * 2.4, 3.2 + rnd(k * 7) * 3.8, 4.2, { y: f * 1.7, r: (rnd(k * 5) - .5) * .4, cor: cs[k % 5], i: k + 80, cupula: k % 3 === 0, acesa: k % 2 === 0, lados: false }); poe3(g, bloco(6.6, f * 1.7 + .4, 6.4, .05), pd2, x, -.2, z, { sombra: false }); }
  poe3(g, bloco(34, 12, 14, .1), pd, 8, 0, -56); poe3(g, bloco(13, 13, 9, .1), mat('blocos', '#f6ead0'), 8, 12, -57); for (const x of [-4.4, -1.8, 1.8, 4.4]) poe3(g, new THREE.CylinderGeometry(.62, .7, 10, 24), mat('liso', '#fff4dc'), 8 + x, 17, -52); poe3(g, bloco(14, .9, 10, .08), M.ouro(), 8, 24.8, -57); for (let k = 0; k < 9; k++) poe3(g, new THREE.ConeGeometry(.32, 1.2, 12), M.ouro(), 2 + k * 1.5, 26.2, -52.3); poe3(g, bloco(2.8, 7, .3, .05), M.ouro(), 8, 12.2, -52.3);
  M.palma3(g, -8.8, 5.5, 6.2, 0, 2); M.palma3(g, 9.3, 7, 5.6, 0, 5); M.oliveira3(g, -11, 9, 1.2, 0, 2);
  M.toldo(g, -4.7, 2.9, 3.0, 3.2, 1.9, '#b03a30', '#f0e2c4', 0); poe3(g, bloco(2.6, .9, .9, .03), mat('madeira', '#8a5e38'), -4.7, 0, 4.2); for (let k = 0; k < 14; k++) poe3(g, new THREE.SphereGeometry(.12, 14, 10), mat('liso', ['#d8602a', '#e8b030', '#8a9a30'][k % 3], { roughness: .5 }), -5.7 + (k % 7) * .32, 1.0 + (k > 6 ? .1 : 0), 4.05 + (k > 6 ? .28 : 0));
  M.toldo(g, 5.3, 2.8, 3.0, 3, 1.9, '#2a5a8a', '#f0e2c4', 0); M.caixote(g, 4.6, 4.2, .9, .6, .7, .2); M.saco(g, 5.6, 4.3, 1.1); M.saco(g, 6.2, 4.0, .9); M.vaso(g, 3.6, 3.4, 1.1); M.vaso(g, 3.2, 3.9, .7, '#c88850'); M.vaso(g, -2.9, 3.2, .9, '#c07848');
  for (const [x, z, r, h, i] of [[-60, -80, 56, 20, 4], [62, -84, 60, 24, 5]]) M.colina(g, x, z, r, h, '#c89a78', i); }

// — PALÁCIO de Herodes: salão fundo, colunas, trono no alto dos degraus, arcos para a noite —
const pal = M.lugar('pal');
{ const g = pal, pw = mat('blocos', '#c89a78'), mar = mat('estuque', '#dcc4a4', { roughness: .5, bumpScale: 1 });
  poe3(g, bloco(16, .2, 44, .02), mat('polido', '#d8b090', { roughness: .22 }), 0, -.2, 4);
  poe3(g, parede(16, 10, 1, [-4.6, 0, 4.6].map(x => ({ x, y: x ? 2.4 : 3.6, w: 2.5, h: x ? 5 : 4.6, arco: true })), .05), pw, 0, 0, -12.5);
  for (const s of [-1, 1]) { poe3(g, parede(44, 10, 1, [-16, -10, -4, 2, 8].map(x => ({ x, y: 4.6, w: 1.3, h: 3, arco: true })), .05), pw, s * 7.5, 0, 4, { r: [0, -s * Math.PI / 2, 0] }); for (let z = -9; z < 20; z += 4.4) { M.coluna3(g, s * 4.3, z, 8.6, .52, '#e8cfa6'); if (z < 8) M.tocha(g, s * 3.62, 3.4, z + .1, 1); } }
  for (let z = -9; z < 20; z += 4.4) poe3(g, bloco(16, .7, .9, .05), mat('madeira', '#7a4a2a'), 0, 8.6, z); poe3(g, bloco(16, .4, 44, .02), mat('madeira', '#5a3620'), 0, 9.4, 4);
  for (let k = 0; k < 4; k++) poe3(g, bloco(6.6 - k * .7, .24, 5 - k * .9, .03), mar, 0, k * .24, -9.4 - k * .25);
  poe3(g, bloco(1.7, .012, 22, .003), mat('tapete', '#ffffff', { metros: 1.7 }), 0, .004, 5.2); poe3(g, bloco(1.7, .012, 2.1, .003), mat('tapete', '#ffffff', { metros: 1.7 }), 0, .965, -9.6);
  const T = new THREE.Group(); T.position.set(0, .96, -10.7); g.add(T); poe3(T, bloco(1.9, .5, 1.1, .06), M.ouro()); poe3(T, bloco(1.6, .14, 1, .06), mat('pano', '#8a1f2c'), 0, .5, .02); poe3(T, parede(2, 3.2, .3, [], .05, (s, w, h) => { s.lineTo(w / 2, h - 1); s.absarc(0, h - 1, w / 2, 0, Math.PI, false); }), M.ouro(), 0, 0, -.3); poe3(T, parede(1.5, 2.8, .1, [], .03, (s, w, h) => { s.lineTo(w / 2, h - .8); s.absarc(0, h - .8, w / 2, 0, Math.PI, false); }), mat('pano', '#8a1f2c'), 0, .2, -.24);
  for (const s of [-1, 1]) { poe3(T, bloco(.22, .5, 1.1, .05), M.ouro(), s * .92, .5, 0); poe3(T, new THREE.SphereGeometry(.16, 24, 16), M.ouro(), s * .92, 1.12, .42); poe3(T, new THREE.SphereGeometry(.17, 24, 16), M.ouro(), s * .9, 2.5, -.4); M.cortina(g, s * 2.3, .9, -12, 1.8, 8, '#7a1a34', 0, 5); M.braseiro(g, s * 2.35, -7.6, 1.2, .24); M.vaso(g, s * 6.4, -6.8, 1.7, '#a8583a'); }
  M.colina(g, 0, -60, 60, 14, '#3a3458', 3); }
const muroM = new THREE.Group(); pal.add(muroM); poe3(muroM, bloco(15, 9.5, .5, .04), mat('blocos', '#b88a68'), 0, 0, -5.2); for (const s of [-1, 1]) M.cortina(muroM, s * 3.4, 0, -4.7, 1.8, 9, '#7a1a34', 0, 5);
S.resets.push(() => { muroM.visible = false; });
const raiosP = [-1, 1].flatMap(s => [-4, 2, 8].map(z => { const m = M.facho(pal, .8, 1.8, 11, '#8aa4ff', .05); m.position.set(s * 4.4, 3.4, -z + 4 - .0); m.rotation.z = -s * .75; return m; }));

// — DESERTO: dunas com crista, caravana —
const duna = (x, z) => { const w = x * .055 + .9 * M.ruido(x * .03 + 40, z * .03 + 40) * 2 + z * .075, c = 1 - Math.abs(Math.sin(w)); return (Math.pow(c, 1.7) * 5.2 + M.fbm(x * .06 + 30, z * .06 + 30, 3) * 2) * clamp((Math.abs(z) - 3.5) / 13) * (z > 0 ? .35 : 1) + M.ruido(x * .16 + 9, z * .16 + 9) * .3; };
const des = M.lugar('des');
{ const g = des; M.terreno(220, 190, 240, 210, (x, z) => duna(x, z - 45), mat('areia', '#e6b878'), g).position.z = -45; for (const [x, z, r, h, i] of [[-70, -120, 60, 26, 1], [30, -130, 80, 34, 2], [95, -115, 50, 22, 3]]) M.colina(g, x, z, r, h, '#b07a58', i);
  for (const [x, z, s] of [[-7, -2.4, .8], [-8, -1.9, .45], [8.5, 1.6, .6], [5.6, 3.2, .35], [-4.6, 3.6, .4]]) M.pedra3(g, x, z, s, duna(x, z), '#b88a5a', x); }
// — ACAMPAMENTO: tenda, fogueira (reusa a areia) —
const camp = M.lugar('camp');
{ const g = camp; M.terreno(160, 120, 160, 120, (x, z) => duna(x, z - 30) * .8, mat('areia', '#d8aa70'), g).position.z = -30;
  const tenda = (x, z, r, c1, c2, s) => { const G = new THREE.Group(); G.position.set(x, .1, z); G.rotation.y = r; G.scale.setScalar(s); g.add(G); const n = 48, geo = new THREE.PlaneGeometry(1, 1, n, 16), p = geo.attributes.position, C = new Float32Array(p.count * 3), a = new THREE.Color(c1), b = new THREE.Color(c2); for (let i = 0; i < p.count; i++) { const u = (p.getX(i) + .5), v = p.getY(i) + .5, ang = lerp(.42, Math.PI * 2 - .42, u) + Math.PI / 2, R = lerp(2.3, .08, Math.pow(v, .78)) * (1 + .03 * Math.cos(ang * 10) * (1 - v)); p.setXYZ(i, Math.cos(ang) * R, v * 3.1, Math.sin(ang) * R); const c = Math.floor(u * 12) % 2 ? a : b; C.set([c.r, c.g, c.b], i * 3); } geo.setAttribute('color', new THREE.BufferAttribute(C, 3)); geo.computeVertexNormals(); poe3(G, geo, mat('pano', '#ffffff', { side: THREE.DoubleSide, vertexColors: true })); poe3(G, new THREE.CylinderGeometry(.045, .06, 3.5, 10), mat('madeira', '#7a5230'), 0, 1.75, 0); poe3(G, new THREE.SphereGeometry(.09, 16, 12), M.ouro(), 0, 3.5, 0); };
  tenda(-2.9, -3.8, .45, '#a83a34', '#f0dcb4', 1.15); tenda(3.2, -4.6, -.4, '#2a5a86', '#f0dcb4', 1.1);
  for (let k = 0; k < 9; k++) M.pedra3(g, Math.cos(k * .7) * .62, 2.3 + Math.sin(k * .7) * .5, .17, .12, '#7a6a5e', k); for (let k = 0; k < 5; k++) poe3(g, new THREE.CylinderGeometry(.06, .07, .85, 9), mat('madeira', '#5a3820'), Math.cos(k * 1.25) * .16, .3, 2.3 + Math.sin(k * 1.25) * .16, { r: [Math.sin(k * 1.25) * 1.0, 0, -Math.cos(k * 1.25) * 1.0] }); M.chama(g, 0, .2, 2.3, .95);
  for (const [x, z, c] of [[-1.24, .5, '#8a2438'], [0, .1, '#24508a'], [1.24, .5, '#3a7a5a']]) poe3(g, bloco(1.25, .09, 1.15, .03), mat('pano', c), x, .14, z); M.caixote(g, 2.5, -1.1, .8, .5, .5, .4, .1); M.saco(g, -2.3, -.9, .9, .1); M.vaso(g, 2.0, -.6, .6, '#b8683c', .1); }

// — CASA por dentro: sala de adobe, nichos, lamparina, palha, janela onde a estrela entra —
const sala = M.lugar('sala'), frenteS = new THREE.Group(); sala.add(frenteS); S.resets.push(() => { frenteS.visible = true; });
{ const g = sala, w = mat('estuque', '#dcb888'), md = mat('madeira', '#7a5230');
  poe3(g, bloco(9, .2, 14, .02), mat('lajes', '#b8946c'), 0, -.2, 1); poe3(g, parede(9, 4, .6, [{ x: 1.15, y: 1.75, w: 1.1, h: 1.35, arco: true }, { x: -1.7, y: 1.3, w: .8, h: .95, arco: true }, { x: -2.8, y: 1.3, w: .8, h: .95, arco: true }], .05), w, 0, 0, -3); poe3(g, bloco(3, 1.5, .1, .02), mat('estuque', '#b48c60'), -2.3, 1.1, -3.5);
  for (const s of [-1, 1]) poe3(g, bloco(.6, 4, 9, .05), w, s * 4, 0, -.4); poe3(frenteS, parede(9, 4, .6, [{ x: 0, y: 0, w: 2.1, h: 2.9, arco: true }], .05), w, 0, 0, 4.4); for (let z = -2.6; z < 4; z += 1.15) poe3(frenteS, bloco(8, .24, .26, .03), md, 0, 3.55, z); poe3(frenteS, bloco(9, .2, 4.4, .02), mat('madeira', '#5a3a22'), 0, 3.8, -2.4); poe3(frenteS, bloco(9, .2, 4.6, .02), mat('madeira', '#5a3a22'), 0, 3.8, 2.1);
  for (const [x, s, c] of [[-1.55, .55, '#b8683c'], [-1.85, .42, '#d09858'], [-2.65, .6, '#8a5a3a'], [-2.98, .4, '#c07848']]) M.vaso(g, x, -3.22, s, c, 1.32); poe3(g, bloco(1.2, .46, .5, .05), md, .4, 0, -.93); poe3(g, bloco(2.6, .02, 2.6, .005), mat('tapete', '#ffffff', { metros: 2.6 }), 0, .005, .35);
  M.vaso(g, 2.75, -2.1, 1.1); M.vaso(g, 3.2, -1.5, .7, '#c88850'); M.saco(g, -3.2, -1.9, 1); M.caixote(g, -2.9, -.9, .9, .55, .6, .3); poe3(g, bloco(.7, .06, .5, .02), md, 2.6, 1.55, -2.72); M.vaso(g, 2.6, -2.7, .36, '#b8683c', 1.61);
  for (let k = 0; k < 160; k++) poe3(g, new THREE.CylinderGeometry(.008, .008, .5, 4), mat('liso', k % 2 ? '#e0b858' : '#c89a40'), 2.5 + (rnd(k) - .5) * 1.7, .03 + rnd(k * 3) * .1, .1 + (rnd(k * 5) - .5) * 1.6, { r: [Math.PI / 2 + (rnd(k * 7) - .5) * .4, 0, rnd(k * 9) * 6.3], sombra: k % 3 === 0 }); }
const fachoS = M.facho(sala, .45, 1.15, 5.2, '#ffe6b0', .2); fachoS.position.set(1.08, 1.9, -1.9); fachoS.rotation.x = -.62;
// lamparinas penduradas
for (const [x, z] of [[-1.35, -.9]]) { poe3(sala, new THREE.CylinderGeometry(.01, .01, 1, 6), mat('liso', '#3a2a20'), x, 3.1, z); poe3(sala, M.torno([[0, 0], [.14, .02], [.2, .1], [.14, .16], [0, .14]], 20), mat('liso', '#a8703a', { metalness: .6, roughness: .4 }), x, 2.48, z); M.chama(sala, x, 2.62, z, .3); }

// os três tesouros, em volume
const tes = new THREE.Group(); sala.add(tes); const tampas = [], baus = [], BAU = .64;   // cada baú tem dono, na ordem de MAGOS: ouro do Melquior, incenso do Gaspar, mirra do Baltasar
{ const caixa = (x, z, c, r) => { const G = new THREE.Group(); G.position.set(x, .02, z); G.rotation.y = r; G.scale.setScalar(BAU); baus.push(G); tes.add(G); const m = mat('madeira', c), o = M.ouro(); poe3(G, parede(.74, .36, .05, [], .01), m, 0, 0, .25); poe3(G, bloco(.74, .36, .05, .01), m, 0, 0, -.225); for (const s of [-1, 1]) poe3(G, bloco(.05, .36, .5, .01), m, s * .345, 0, 0); poe3(G, bloco(.7, .05, .46, .01), m); for (const s of [-.25, .25]) poe3(G, bloco(.06, .38, .53, .01), o, s, -.005, .0).scale.z = 1.01; const T = new THREE.Group(); T.position.set(0, .37, -.25); G.add(T); const tg = new THREE.CylinderGeometry(.25, .25, .74, 28, 1, false, 0, Math.PI); tg.rotateZ(Math.PI / 2); tg.rotateX(-Math.PI / 2 + Math.PI / 2); poe3(T, tg, mat('madeira', c, { side: THREE.DoubleSide }), 0, 0, .25, { r: [0, 0, 0] }); for (const s of [-.25, .25]) { const b = new THREE.TorusGeometry(.252, .02, 8, 28, Math.PI); b.rotateY(Math.PI / 2); poe3(T, b, o, s, 0, .25); } poe3(T, new THREE.SphereGeometry(.045, 14, 10), o, 0, .02, .52); for (const s of [-1, 1]) poe3(G, new THREE.TorusGeometry(.06, .018, 8, 20), o, s * .39, .2, 0, { r: [0, Math.PI / 2, 0] }); tampas.push(T); return G; };
  const a = caixa(-.76, 3.4, '#8a3a2a', .12); for (let k = 0; k < 95; k++) { const q = Math.sqrt(rnd(k * 3)), n = rnd(k * 7) * 6.283; poe3(a, new THREE.CylinderGeometry(.05, .05, .012, 20), M.ouro(), Math.cos(n) * q * .28, .2 + (1 - q) * .22 + rnd(k) * .03, Math.sin(n) * q * .17, { r: [(rnd(k * 5) - .5) * 1.4, 0, (rnd(k * 9) - .5) * 1.4] }); }
  const b = caixa(0, 3.95, '#2f5a4a', 0); poe3(b, M.torno([[0, 0], [.09, 0], [.1, .03], [.04, .08], [.14, .18], [.15, .26], [.1, .32], [.11, .34], [.03, .42], [.03, .46], [0, .48]], 28), M.ouro(), 0, .12, 0); for (let k = 0; k < 40; k++) poe3(b, new THREE.DodecahedronGeometry(.032), mat('liso', k % 2 ? '#f0dca8' : '#e0b870', { roughness: .4 }), (rnd(k) - .5) * .56, .18 + rnd(k * 3) * .05, (rnd(k * 5) - .5) * .34);
  const c = caixa(.76, 3.4, '#4a3a7a', -.12); for (const [x, s, k] of [[-.17, 1, '#e8f0e4'], [.05, 1.25, '#f4ead4'], [.23, .9, '#dce6ee']]) { poe3(c, M.torno([[0, 0], [.06, 0], [.085, .06], [.08, .16], [.035, .24], [.03, .29], [.05, .31], [0, .31]], 24), mat('liso', k, { roughness: .18 }), x, .1, 0, { s }); poe3(c, new THREE.SphereGeometry(.03, 14, 10), M.ouro(), x, .1 + .33 * s, 0); } for (let k = 0; k < 30; k++) poe3(c, new THREE.DodecahedronGeometry(.03), mat('liso', '#8a3a20', { roughness: .4 }), (rnd(k) - .5) * .56, .1 + rnd(k * 3) * .05, (rnd(k * 5) - .5) * .34); }
const abreTampas = k => tampas.forEach((T, i) => { T.rotation.x = -1.9 * sm(clamp(k * 1.35 - i * .17)); });

// — CAMELOS (três, com mantas diferentes) —
const caravana = new THREE.Group(); scene.add(caravana); caravana.visible = false; S.resets.push(() => { caravana.visible = false; });
const cam3 = [M.camelo(caravana, '#cc9a60', '#8a2438', '#e0a838'), M.camelo(caravana, '#b8824e', '#24508a', '#e8d8b0'), M.camelo(caravana, '#d8ac74', '#3a7a5a', '#e0a838')];
const camelos = (L) => { caravana.visible = true; cam3.forEach((c, i) => { const l = L[i]; c.visible = !!l; if (l) { c.em(l[0], l[1], l[2], l[3]); c.anda(l[4] || i, l[5] || 0); } }); };

// ═════════ LUZ ═════════
const NOITE = { top: '#2a3a90', mei: '#5a70c0', hor: '#a49cd8', hs: '#8ea2f0', hg: '#4a3a4a', hi: 1.5, kc: '#a8bcff', ki: 2.4, sol: [-9, 15, 9], fog: '#3a4684', fn: 26, ff: 130, est: 1, luz: '#e4e4f6', exp: 1.0, ext: 16 };
const OCASO = { top: '#6a98fa', mei: '#fccf9c', hor: '#ffe6b0', hs: '#ffd8c0', hg: '#8a5a48', hi: 1.15, kc: '#ffb468', ki: 4.6, sol: [-14, 9, 13], fog: '#f0b088', fn: 34, ff: 170, luz: '#fff0e0', exp: 1.0, ext: 20 };
const PALACIO = { top: '#141a50', hor: '#4a4a90', hs: '#d8b0a8', hg: '#5a3020', hi: .72, kc: '#8aa0ff', ki: .35, sol: [-6, 14, 10], fog: '#3a2030', fn: 18, ff: 60, est: 1, luz: '#fff0e2', exp: 1.3, ext: 14 };
const DESERTO = { ...NOITE, top: '#2c3a96', mei: '#6a74c8', hor: '#c8a4d8', hs: '#a4acf4', hg: '#7a5a5a', hi: 1.05, ki: 2.2, sol: [-14, 9, -4], fog: '#5a5a9c', fn: 30, ff: 170, ext: 20 };
const CASA = { top: '#0a1040', hor: '#3a4a90', hs: '#ffd8b0', hg: '#7a4a30', hi: .95, kc: '#a8bcff', ki: 0.0, sol: [3, 9, -8], fog: '#4a2c20', fn: 16, ff: 60, luz: '#fff2e4', exp: 1.12, ext: 9 };
const ALVA = { top: '#8c94ff', mei: '#ffc8b0', hor: '#fff0cc', hs: '#ffe0d0', hg: '#a87858', hi: 1.2, kc: '#ffc07c', ki: 4.4, sol: [16, 7, -6], fog: '#f6c6a0', fn: 34, ff: 180, luz: '#fff2e2', exp: 1.0, ext: 24 };
let L;
const G = (k, x, z, p, y = 0) => { pessoa(k, x, z, { e: 'serenoN', blink: B(S.t, k.length * 7 + x * 3), look: 0, semSombra: true, ...SOLTO_O, ...p }, L, y); M.contatoEm(x, y, z, .95 * (p.ajoelhado ? 1.15 : 1), .6); };
const fogoPal = t => { [[-2.35, 2.2, -7.2], [2.35, 2.2, -7.2], [-3.4, 3.5, -.2], [3.4, 3.5, -.2], [-3.4, 3.5, 4.2], [3.4, 3.5, 4.2]].forEach(([x, y, z], i) => M.acende(i, x, y, z, '#ff9a48', (i < 2 ? 11 : 12) * M.treme(t, i), 16)); };
const YT = .96;   // o piso do trono
const herodes = (p, z = -9.75) => G('herodes', 0, z, p, YT);

const desenha = TL.planos([
  { ate: ['no', 1], cena: '01 belem', foco: ['maria'], alt: .08, fn: (t, { a, b }) => { M.mostra('belem'); L = M.clima({ ...NOITE, exp: lerp(1, .7, sm((t - a) / (b - a))) }, [0, 0, 6]);
    camMove(t, a - .6, b + .5, [3.2, 8.4, 23], [.7, 2.2, 8.6], [-.2, 2.9, -2], [0, 2.0, -1], 48, 46);
    M.acende(0, -1.3, 2.6, .75, '#ff9a48', 6 * M.treme(t)); M.acende(1, 1.3, 2.6, .75, '#ff9a48', 6 * M.treme(t, 3)); M.acende(3, 0, 1.4, .6, '#ffb060', 5, 9); M.estrela(.9, 11.5, -9, 7, t); fachoB.visible = false;
    G('maria', .0, 1.15, { e: 'ternura', obede: true, bebeAcordado: false, armL: .6, bendL: -1.9, armR: .6, bendR: -1.9, blink: false }); } },
  { ate: 'chegam', cena: '02 herodes no trono', foco: ['herodes'], alt: .2, fn: (t, { a, b }) => { M.mostra('pal'); L = M.clima({ ...PALACIO, exp: 1.6 }, [0, 0, -4]); fogoPal(t);
    camMove(t, a - .3, b + .3, [-1.5, 1.5, 3.4], [.5, 1.75, -3.4], [0, 2.6, -10], [0, 2.3, -10], 50, 46); M.holofote([1.5, 7, -2], [0, 2, -10], '#ffd0a0', 60, .5);
    herodes({ e: 'firme', ...gesto(PEITO_I, 0) }); } },
  { ate: 'cade', cena: '03 magos chegam', foco: ['gaspar'], alt: .14, fn: (t, { a, b }) => { M.mostra('jeru'); L = M.clima(OCASO, [0, 1, 6]);
    camMove(t, a, b, [1.2, 1.0, 16.4], [.9, 1.4, 14.6], [-1.7, 3.4, 2], [0, 3.2, 2], 54, 52); const k = (t - a) / (b - a), dx = lerp(-1.75, .1, k);
    camelos([[dx - 1.7, 0, 3.4, -.25, t * 5.2, 1], [dx + 1.3, 0, 1.9, -.25, t * 5.2 + 2, 1], null]);
    MAGOS.forEach((m, i) => G(m, dx + [-.95, 0, .95][i], [6.2, 6.9, 6.2][i], { ...passo(t, 7, i * 2), look: .5, e: 'alegre' })); } },
  { ate: ['a', 1], cena: '04 cade o rei', foco: ['melquior'], alt: .4, fn: (t, { a, b }) => { M.mostra('jeru'); L = M.clima({ ...OCASO, exp: lerp(1, .76, sm((t - a) / (b - a))) }, [0, 1, 6]);
    camMove(t, a, b, [-.75, 1.4, 11.2], [-.2, 1.45, 10.6], [.1, 1.62, 6.9], [.12, 1.55, 6.9], 42);
    camelos([[-2.9, 0, 2.7, -.35, t, .1], [3.3, 0, 2.4, -2.8, t + 2, .1], null]); const k = ease(t, P('cade') - .1, P('cade') + .45);
    G('melquior', .15, 6.9, { e: fala(t, a, P('nascer') + .35, 'falaConfuso', 'confuso'), look: .4, ...gesto(TU_D, k) });  S.falam.push('melquior'); } },
  { ate: 13.35, cena: '05 a estrela surge', foco: ['gaspar'], alt: .13, fn: (t, { a, b }) => { M.mostra('des'); L = M.clima({ ...DESERTO, exp: 1.4 }, [0, 1, 0]); const su = ease(t, P('viu') - .1, P('surgir') + .7);
    camMove(t, a, b, [-2.0, 1.3, 9.9], [1.5, 1.7, 9.1], [.1, 3.0, -4], [.2, 3.9, -4], 50, 54); M.estrela(1.6, lerp(3.5, 17.5, su), -34, lerp(4, 13, su), t); M.acende(0, 1.2, 5.5, -5, '#ffe0a0', 26 * su, 26);
    const y = (x, z) => duna(x, z); camelos([[-2.9, y(-2.9, -1.6), -1.6, .1, t * .9, .12], [3.2, y(3.2, -2.2), -2.2, Math.PI - .2, t * .9 + 2, .12], null]);
    const f = t < P('veio') - .1; G('melquior', -1.05, .9, { e: 'maravilha', cima: 1, ...gesto(PEITO_I, ease(t, 10.4, 10.9)) }, y(-1.05, .9)); G('gaspar', .05, 1.4, { e: f ? 'maravilha' : 'alegre', cima: 1, ...gesto(APONTA, ease(t, P('estrela') - .25, P('estrela') + .25)) }, y(.05, 1.4)); G('baltasar', 1.05, .8, { e: 'alegre', cima: 1, look: 0, ...(t > P('veio') - .3 ? gesto(ORA, ease(t, P('veio') - .3, P('veio') + .3)) : {}) }, y(1.05, .8)); } },
  { ate: ['e', 3], cena: '06 herodes perturbado', foco: ['herodes'], alt: .4, fn: (t, { a, b }) => { M.mostra('pal'); L = M.clima({ ...PALACIO, exp: 1.6 }, [0, 0, -4]); fogoPal(t); M.holofote([2.6, 2.2, -5.2], [0, 2.3, -10.5], '#ffb070', 26, .6);
    camMove(t, a, b, [-1.5, 2.3, -4.9], [.5, 2.45, -5.9], [0, 2.4, -10], [0, 2.42, -10], 42, 40); const T0 = P('perturbado') - .35;
    herodes({ e: t < P('escuta') ? 'firme' : t < T0 ? 'choque' : 'angustia', blink: Math.abs(t - T0) < .06, look: t > T0 ? .5 * Math.sin((t - T0) * 5) : 0, ...gesto(PEITO_I, ease(t, P('escuta') - .1, P('escuta') + .4)) }); } },
  { ate: ['ele', 2], cena: '07 jerusalem inteira', foco: ['p1', 'p3'], alt: .1, fn: (t, { a, b }) => { M.mostra('jeru'); L = M.clima({ ...OCASO, top: '#7488ee', mei: '#f4c4a0', ki: 4, exp: .9 }, [0, 1, 6]);
    camMove(t, a - .2, b + .3, [-.8, 1.9, 13.4], [1.8, 6.4, 19], [0, 2.3, 2], [.8, 4.6, -6], 50, 54); camelos([[-6.6, 0, 7, .4, t, .1], [6.9, 0, 8.4, 2.9, t + 1, .1], null]);
    [['p1', -1.15, 7.8], ['p2', -.35, 6.4], ['p3', .45, 7.7], ['p4', 1.05, 5.9]].forEach(([k, x, z], i) => G(k, x, z, { e: i % 2 ? 'medo' : 'choque', look: Math.sin(t * 3 + i * 2) * .8, ...gesto(i % 2 ? PEITO_I : PALMAS_C, ease(t, a + .1 + i * .08, a + .55 + i * .08)) })); } },
  { ate: ['e', 6], cena: '08 junta os sacerdotes', foco: ['sac1', 'mestre'], alt: .16, fn: (t, { a, b }) => { M.mostra('pal'); L = M.clima(PALACIO, [0, 0, -4]); fogoPal(t); M.holofote([0, 7.5, 1], [0, 1, -6], '#ffd8b0', 62, .7);
    camMove(t, a, b, [-2.6, 2.0, 6.0], [1.9, 2.8, 4.9], [0, 1.8, -7], [0, 1.95, -7], 46); herodes({ e: t > P('pergunta') ? fala(t, P('pergunta'), P('nascer', 2) + .4, 'falaConfuso', 'confuso') : 'firme', ...gesto(LIVRE, ease(t, P('pergunta') - .2, P('pergunta') + .3)) });
    const ch = (d) => clamp((t - a) / (1.45 + d)), w = d => (t < a + 1.45 + d ? passo(t, 7, d * 3) : {});
    G('sac1', lerp(-1.45, -.75, ch(0)), -4.6, { ...w(0), look: .5 }); G('sac2', lerp(-2.1, -1.6, ch(.3)), -5.8, { ...w(.3), look: .6 }); G('mestre', lerp(1.4, .9, ch(.15)), -4.7, { ...w(.15), look: -.5 }); } },
  { ate: ['ai', 1], cena: '09 em belem', foco: ['sac1'], alt: .4, fn: (t, { a, b }) => { M.mostra('pal'); L = M.clima(PALACIO, [0, 0, -4]); fogoPal(t); M.holofote([-1.5, 6, 2], [0, 1.2, -4.6], '#ffd8b0', 52, .5);
    camMove(t, a, b, [1.5, 1.6, .1], [.5, 1.55, -.5], [.1, 1.45, -5], [.05, 1.42, -5], 41); G('sac1', 0, -4.4, { e: fala(t, a, P('isso', 2) + .3, 'falaCalmo', 'calmo'), look: -.2, carta: true, ...gesto({ ...PALMAS_C, concha: false }, 1) });  S.falam.push('sac1'); } },
  { ate: 'descobre', cena: '10 em segredo', foco: ['gaspar', 'herodes'], alt: .16, fn: (t, { a, b }) => { M.mostra('pal'); L = M.clima({ ...PALACIO, hi: .7, hs: '#a8a0d8' }, [0, 0, -4]); [[-3.4, 3.5, 4.2], [3.4, 3.5, 4.2], [-2.35, 2.2, -7.2], [2.35, 2.2, -7.2]].forEach(([x, y, z], i) => M.acende(i, x, y, z, '#ff8a40', 13 * M.treme(t, i), 14)); M.holofote([2.4, 6.4, 3], [0, 1, -3], '#b0b8ff', 55, .6);
    camMove(t, a - .3, b + .3, [2.9, 1.5, 9.4], [.9, 1.7, 6.0], [-.2, 1.9, -3], [-.25, 1.7, -3], 44); const k = clamp((t - a) / 1.9); G('herodes', 1.1, -1.65, { e: 'sorrisoFalso', look: -.6, ...gesto(TU_E, ease(t, P('chama') - .2, P('chama') + .25)) });
    MAGOS.forEach((m, i) => G(m, [-1.0, -.58, -.11][i] - .62 * (1 - k), [-.8, -1.9, -3.0][i] - .98 * (1 - k), { ...(k < 1 ? passo(t, 7, i * 2) : {}), look: .5 })); } },   // em escada, do mais perto ao mais longe: cada um no seu vão, ninguém atrás de ninguém
  { ate: 'tipo', cena: '11 quando a estrela', foco: ['melquior', 'herodes'], alt: .28, fn: (t, { a, b }) => { M.mostra('pal'); L = M.clima({ ...PALACIO, hi: .75, hs: '#b8a8d0' }, [0, 0, -4]); fogoPal(t); M.holofote([-1.8, 6.4, 3], [0, 1, -1.5], '#ffc890', 42, .6);
    camMove(t, a, b, [-1.0, 1.6, 5.8], [.6, 1.7, 5.6], [0, 1.45, -1.5], [0, 1.45, -1.5], 40); const md = P('manda'); G('melquior', -.72, -.8, { look: .7, e: t < md - .4 ? fala(t, P('quando', 2), P('apareceu') + .5, 'falaCalmo', 'calmo') : 'serenoN', ...(t < md ? gesto(TU_D, ease(t, P('estrela', 2) - .3, P('estrela', 2) + .2) * (1 - ease(t, md - .5, md - .1))) : {}) });
    G('herodes', .6, -.8, { look: t < md ? -.7 : -.2, e: t < md ? 'confuso' : 'firme', ...gesto(APONTA, ease(t, md - .15, md + .3)) });  } },
  { ate: ['que', 2], cena: '12 vao la', foco: ['herodes'], alt: .4, fn: (t, { a, b }) => { M.mostra('pal'); L = M.clima(PALACIO, [0, 0, -4]); fogoPal(t); M.holofote([1.4, 5.4, 2.5], [0, 1.3, -1], '#ffd0a0', 36, .5);
    camMove(t, a, b, [-1.0, 1.5, 3.2], [-.3, 1.5, 2.6], [0, 1.4, -1], [0, 1.42, -1], 40); G('herodes', -.14, -1, { e: fala(t, a, b - .1, 'falaCalmo', 'calmo'), look: -.35, ...gesto(TU_D, ease(t, P('procurem') - .2, P('procurem') + .3)) }); S.falam.push('herodes'); } },
  { ate: ['os', 4], cena: '13 mentira', foco: ['herodes'], alt: .3, fn: (t, { a, b }) => { M.mostra('pal'); const m = ease(t, P('so') - .1, P('mentira') + .5); L = M.clima({ ...PALACIO, hi: lerp(.75, .42, m), env: lerp(.3, .16, m) }, [0, 0, -4]); [[-3.4, 3.5, -.2], [3.4, 3.5, -.2]].forEach(([x, y, z], i) => M.acende(i, x, y, z, '#ff7a38', lerp(20, 7, m) * M.treme(t, i), 12));
    // a sombra coroada cresce na parede: a luz desce até o chão, à frente dele
    muroM.visible = true; M.holofote([lerp(1.9, .5, m), lerp(3.2, .35, m), lerp(2.2, -1.1, m)], [lerp(-.3, -.2, m), lerp(1.3, 2.6, m), -4.9], '#ff9450', lerp(20, 15, m), 1.15, .3);
    camMove(t, a, b, [.7, 1.45, 1.4], [1.2, 1.35, 2.9], [0, 1.45, -2.6], [-.3, 2.3, -4], 42, 50); G('herodes', 0, -2.6, { e: t < P('so') ? fala(t, a, P('adorar', 2) + .4, 'falaCalmo', 'calmo') : 'sorrisoFalso', look: lerp(-.3, .7, m), ...gesto(PEITO_I, ease(t, P('eu') - .2, P('eu') + .3)) }); S.falam.push('herodes'); } },
  { ate: ['ate', 1], cena: '14 a estrela vai na frente', foco: ['gaspar'], alt: .13, fn: (t, { a, b }) => { M.mostra('des'); L = M.clima(DESERTO, [0, 1, 0]); const k = (t - a) / (b - a), dx = lerp(-1.5, .9, k), y = duna;
    camMove(t, a, b, [-1.8, 1.1, 9.6], [.4, 1.7, 9.2], [-.4, 2.7, -4], [.7, 3.5, -4], 54); M.estrela(lerp(.2, 4.4, k), lerp(11.5, 13, k), -30, 11, t); M.acende(0, 3, 6, -4, '#ffe0a0', 26, 28);
    camelos([[dx - 1.6, y(dx - 1.6, -1.9), -1.9, -.06, t * 5.4, 1], [dx + 1.5, y(dx + 1.5, -2.7), -2.7, -.06, t * 5.4 + 2, 1], [dx - 4.6, y(dx - 4.6, -2.6), -2.6, -.06, t * 5.4 + 4, 1]]);
    MAGOS.forEach((m, i) => { const x = dx + [-1.2, .1, 1.3][i], z = [1.2, 1.8, 1.1][i]; G(m, x, z, { ...passo(t, 7, i * 2), look: .7, cima: .6, e: 'alegre', ...(i === 1 ? gesto(APONTA, ease(t, P('estrela', 3) - .1, P('estrela', 3) + .4)) : {}) }, y(x, z)); }); } },
  { ate: ['e', 10], cena: '15 para em cima da casa', foco: ['gaspar'], alt: .1, fn: (t, { a, b }) => { M.mostra('belem'); L = M.clima(NOITE, [0, 0, 5]); const k = ease(t, a - .2, P('cima') + .3);
    camMove(t, a, b, [-2.2, 1.3, 19], [1.3, 2.7, 16.5], [.4, 6.4, -2], [0, 4.6, -2], 54, 52); M.estrela(lerp(-5.5, .1, k), lerp(16, 15.4, k), lerp(-14, -4, k), lerp(8, 9.5, k), t); fachoB.visible = k > .9; fachoB.position.y = 8.9; fachoB.material.opacity = .22 * ease(t, P('cima'), P('cima') + .7); M.acende(0, -1.3, 2.6, .75, '#ff9a48', 6 * M.treme(t)); M.acende(1, 1.3, 2.6, .75, '#ff9a48', 6 * M.treme(t, 3)); M.acende(3, 0, 1.4, .6, '#ffb060', 5, 9); M.acende(2, 0, 7.5, 1, '#ffe4a8', 90 * k, 20);
    camelos([[-2.4, 0, 6.6, .9, t, .1], null, null]); MAGOS.forEach((m, i) => G(m, [-.72, .25, 1.25][i], [8.6, 9.2, 8.7][i], { e: 'maravilha', cima: 1,  })); } },
  { ate: 'entram', cena: '16 alegria enorme', foco: ['gaspar', 'melquior', 'baltasar'], alt: .26, fn: (t, { a, b }) => { M.mostra('belem'); L = M.clima(NOITE, [0, 0, 5]); camMove(t, a, b, [-.8, 1.25, 11.9], [.4, 1.35, 11.3], [0, 1.75, 3], [0, 1.75, 3], 48); M.estrela(.1, 15.4, -4, 9.5, t); fachoB.visible = true; fachoB.position.y = 8.9; fachoB.material.opacity = .22; M.acende(0, -1.3, 2.6, .75, '#ff9a48', 6 * M.treme(t)); M.acende(1, 1.3, 2.6, .75, '#ff9a48', 6 * M.treme(t, 3)); M.acende(3, 0, 1.4, .6, '#ffb060', 5, 9); M.acende(2, 0, 3.6, 8, '#ffe0a8', 26, 14);
    const al = ease(t, P('alegria') - .5, P('alegria')); MAGOS.forEach((m, i) => { const q = Math.abs(Math.sin((t - a) * 6 + i * .9)) * .1 * al; G(m, [-.88, 0, .88][i], [5.2, 5.8, 5.2][i], { e: t > a + .25 + i * .06 ? 'falaAlegre' : 'alegre', look: [.4, 0, -.4][i], ...gesto(i === 1 ? ORA : PALMAS_C, al) }, q); }); } },
  { ate: 'se', cena: '17 entram na casa', foco: ['maria'], alt: .12, fn: (t, { a, b }) => { M.mostra('sala'); L = M.clima(CASA); luzSala(t); abreTampas(0); camMove(t, a - .4, b, [.0, 2.5, 9.4], [.05, 2.5, 5.8], [0, 1.05, -.4], [.05, 1.1, -.4], 44, 50); const k = ease(t, a - .2, a + 1.7); mariaSala({ e: 'alegre' });
    MAGOS.forEach((m, i) => { const x = lerp([-.86, -.22, .7][i], REIS[i][0], k), z = lerp([3.0, 4.1, 3.7][i], REIS[i][1], k); const w = k < .97 ? passo(t, 7, i * 2) : {}; G(m, x, z, { ...w, look: i === 2 ? -.5 : .5, e: 'alegre', ...bau(i, x, z, 0, 0, w.bob) }); pega(i); }); } },
  { ate: ['e', 12], cena: '18 ajoelham e adoram', foco: ['maria'], alt: .16, fn: (t, { a, b }) => { M.mostra('sala'); L = M.clima(CASA); luzSala(t); abreTampas(0); frenteS.visible = false; camMove(t, a, b, [.05, 5.2, 5.6], [.05, 5.05, 5.3], [.05, .6, 0], [.05, .6, 0], 44); mariaSala({ e: t < P('ajoelham') ? 'alegre' : 'ternura', blink: false });
    MAGOS.forEach((m, i) => { const c = a + i * .08, k = ease(t, c, c + .6), h = bau(i, ...REIS[i], ease(t, c + .2, c + .7), k, 0, 676, .2), o = clamp((t - c - .65) / .45); G(m, REIS[i][0], REIS[i][1], { ajoelhado: k, solas: true, look: i === 2 ? -.5 : .5, e: t > P('adoram') - .2 ? 'serenoSorri' : 'alegre', queixo: .5 * ease(t, P('adoram') - .2, P('adoram') + .3), ...(o > 0 ? gesto(ORA, o) : reta(h, SOLTO_O, ease(t, c + .4, c + .65))), ora: o > .5 }); if (t < c + .2) pega(i); }); } },
  { ate: ['depois', 2], cena: '19 ouro incenso e mirra', foco: [], alt: 0, fn: (t, { a, b }) => { M.mostra('sala'); L = M.clima(CASA); luzSala(t); frenteS.visible = false; mariaSala({ e: 'ternura' }); const n = ease(t, P('incenso') - .3, P('incenso') + .05), lx = lerp(lerp(REIS[0][0], REIS[1][0], n), REIS[2][0], ease(t, P('mirra') - .4, P('mirra'))); M.acende(2, lx, 1.5, 1.7, '#ffd080', 5 * ease(t, P('abrem'), P('ouro')), 6);   // a luz pousa no baú que a palavra nomeia
    MAGOS.forEach((m, i) => { bau(i, ...REIS[i], 1, 1); const d = ease(t, a, P('abrem') + i * .08), l = ease(t, P('abrem') + .5 + i * .1, P('abrem') + .85 + i * .1); G(m, ...REIS[i], { ajoelhado: true, solas: true, look: i === 2 ? -.5 : .5, e: t > P('abrem') - .1 + i * .05 ? 'alegre' : 'serenoSorri', queixo: .5 * (1 - d), ...(l > 0 ? gesto(PALMAS_C, l) : gesto(ORA, 1 - d)), ora: d < .5 }); });
    abreTampas((t - P('abrem') + .02) / 1.0);
    const u = ease(t, P('ouro') - .55, P('ouro') - .05), v = ease(t, P('mirra') - .4, P('mirra')), mv = (p, q, r) => p.map((n, j) => lerp(lerp(n, q[j], u), r[j], v)); S.insert = (u > 0 && u < 1) || (v > 0 && v < 1);   // só enquanto a câmera passa de um quadro ao outro; nos três quadros parados, todos inteiros
    camAt(mv([.05, 5.05, 5.3], [1, 5, 5.4], [1.8, 4.6, 4.8]), mv([.05, .6, 0], [-.7, .35, 0], [.88, .4, 0]), mv([44], [20.7], [25])[0]);
    for (let k = 0; k < 7; k++) { const q2 = ((t * .32 + k / 7) % 1); fumo(REIS[1][0] + .03 * Math.sin(q2 * 9 + k), .4 + q2 * .25, REIS[1][1] + FRENTE, .05 + q2 * .08, .5 * Math.sin(Math.PI * q2) * ease(t, P('ouro'), P('incenso')), '#fff0d8'); } } },
  { ate: ['eles', 5], cena: '20 avisados em sonho', foco: ['gaspar', 'melquior', 'baltasar'], alt: .16, fn: (t, { a, b }) => { M.mostra('camp'); L = M.clima({ ...DESERTO, sol: [-10, 13, 8], ki: 1.1, hi: .8 }, [0, 0, 0]); camMove(t, a, b, [-.9, 3.7, 9.2], [.7, 3.5, 8.5], [0, 1.3, -.4], [0, 1.35, -.4], 44); M.acende(0, 0, 1.1, 2.5, '#ff9a48', 6 * M.treme(t), 11); const s = ease(t, P('avisados') + .2, P('sonho')); fachoC.material.opacity = .32 * s; M.acende(1, 0, 4.5, .6, '#ffe8b8', 8 * s, 12);
    camelos([[-5.2, duna(-5.2, -4) * .8, -5, .3, t * .6, .05], [5.6, .3, -6, 2.8, t * .6, .05], null]); const ac = P('voltar'); MAGOS.forEach((m, i) => G(m, [-1.22, 0, 1.22][i], [.5, .1, .5][i], { chao: true, e: t < ac + i * .12 ? 'sleep' : 'surprised', cabeca: 0, look: 0 }, .22)); } },
  { cena: '21 outro caminho', foco: ['gaspar'], alt: .1, fn: (t, { a, b }) => { M.mostra('des'); L = M.clima(ALVA, [0, 1, 0]); const k = (t - a) / (b - a), dx = lerp(.42, -1.2, k), y = duna; camMove(t, a, b, [-1.0, 1.3, 9.8], [-3.0, 4.4, 12.6], [.2, 2.4, -4], [0, 2.2, -8], 52, 54);
    camelos([[dx + 1.5, y(dx + 1.5, -1.9), -1.9, Math.PI + .06, t * 5.4, 1], [dx - 1.7, y(dx - 1.7, -2.7), -2.7, Math.PI + .06, t * 5.4 + 2, 1], [dx + 4.6, y(dx + 4.6, -2.8), -2.8, Math.PI + .06, t * 5.4 + 4, 1]]);
    MAGOS.forEach((m, i) => { const x = dx + [1.1, 0, -1.15][i], z = [1.2, 1.8, 1.1][i]; G(m, x, z, { ...passo(t, 7, i * 2), look: -.7, e: 'alegre' }, y(x, z)); }); } },
]);
const fachoC = M.facho(camp, 1.1, 2.6, 12, '#ffeec0', 0); fachoC.position.set(0, 6, 0);
function luzSala(t) { M.acende(0, -1.35, 2.5, -.6, '#ffa858', 17 * M.treme(t), 10); M.acende(1, 1.6, 2.2, 1.6, '#ffc890', 9, 9); M.holofote([1.15, 4.6, -6.4], [.55, .4, -.2], '#ffe8b8', 130, .42, .7); M.estrela(1.5, 4.3, -9.5, 4.2, t); }
function mariaSala(p) { G('maria', .4, -.62, { sentado: true, obede: true, bebeAcordado: true, obedeY: 42, armL: .32, bendL: -1.205, armR: .32, bendR: -1.205, look: -.25, ...p }); }
const REIS = [[-1.0, -.1], [-.34, .45], [1.12, -.1]];   // onde os três param (17) e se ajoelham (18): o mesmo lugar na emenda
// O baú do mago i: nas mãos (q = 0) ou pousado no chão diante dele (q = 1). É sempre o mesmo objeto, do 17 ao 19. Devolve os braços com as mãos nas duas alças.
const FRENTE = .5;
const alca = (i, s) => baus[i].localToWorld(new THREE.Vector3(s * .39, .2, 0));
function bau(i, x, z, q, aj = 0, bob = 0, vb = 715, fr = .27) { const m = MAGOS[i], B = baus[i], desce = 210 * aj + 1000 * (bob || 0); poe(m, x, z); const r = cards[m].m.rotation.y, Q = doCartao(m, 300, vb + desce);
  B.position.set(lerp(Q.x + fr * Math.sin(r), REIS[i][0], q), lerp(Q.y, .02, q), lerp(Q.z + fr * Math.cos(r), REIS[i][1] + FRENTE, q)); B.rotation.y = lerp(r, [.12, 0, -.12][i], q); B.updateMatrixWorld(true);
  return Object.assign({}, ...[-1, 1].map(s => { const [u, v] = uvVis(m, alca(i, s)); return ikFora(s, u, v - desce); })); }
function pega(i) { for (const s of [-1, 1]) segura('baú', MAGOS[i], s, alca(i, s), '#e8b840'); }

// Regras desta história. 10: os três magos à vista (nenhum atrás de outro nem fora do quadro). 17 a 19: cada baú diante do seu dono, inteiro, sem salto e sem tapar Maria nem um rosto.
let bauAnt = null, bauAgora = null;   // baús no quadro anterior e neste (cada quadro é medido duas vezes)
function tapado(k, vis, us, vs) { let n = 0, f = 0; for (const u of us) for (const v of vs) { n++; const W = poseCartao(k, u, v), d = cam.position.distanceTo(W), q = W.clone().project(cam); if (Math.abs(q.x) > 1 || Math.abs(q.y) > 1) { f++; continue; }
  if (vis.some(([o, c]) => { if (o === k || cam.position.distanceTo(c.m.position) > d - .05) return false; const [a, b] = uvVis(o, W); return b > 170 && b < 975 && Math.abs(a - 300) < (b < 420 ? 95 : 150); })) f++; } return f / n; }
function extras(res, { vis }) { const pl = S.cena.slice(0, 2);
  if (pl === '10') for (const m of MAGOS) { const r = tapado(m, vis, [240, 300, 360], [200, 260, 320, 380]), c = tapado(m, vis, [200, 250, 300, 350, 400], [200, 320, 440, 560, 680, 800, 920]); if (r > .1 || c > .25) res.caixas.push(`${m}: encoberto ou fora do quadro (rosto ${Math.round(r * 100)}%, corpo ${Math.round(c * 100)}%)`); }
  if (!['17', '18', '19'].includes(pl)) { bauAnt = bauAgora = null; return; } if (bauAgora && bauAgora.t !== S.t) bauAnt = bauAgora;
  const pos = baus.map(B => B.getWorldPosition(new THREE.Vector3())), ray = new THREE.Raycaster();
  baus.forEach((B, i) => { let v = true; for (let o = B; o; o = o.parent) v = v && o.visible; if (!v) { res.caixas.push(`baú ${i}: não existe na tela`); return; }
    const dist = MAGOS.map(m => Math.hypot(cards[m].m.position.x - pos[i].x, cards[m].m.position.z - pos[i].z)); if (dist[i] > .6 || dist.some((d, j) => j !== i && d < dist[i])) res.caixas.push(`baú ${i}: longe do dono, ${MAGOS[i]} (${dist[i].toFixed(2)} m)`);
    if (bauAnt && Math.abs(S.t - bauAnt.t) < .3 && pos[i].distanceTo(bauAnt.pos[i]) > .12 + 4 * Math.abs(S.t - bauAnt.t)) res.caixas.push(`baú ${i}: saltou de lugar`); });
  if (!S.insert) baus.forEach((B, i) => { let d = 0, n = 0; B.traverse(o => { if (!o.isMesh) return; const A = o.geometry.attributes.position; for (let j = 0; j < A.count; j += 3) { const q = V3().fromBufferAttribute(A, j).applyMatrix4(o.matrixWorld).project(cam); n++; if (Math.abs(q.x) < .97 && Math.abs(q.y) < .97) d++; } }); if (d && d < n) res.caixas.push(`baú ${i}: cortado pela borda`); });
  for (const [k] of vis) for (const [u, v] of k === 'maria' ? [[300, 292], [250, 292], [350, 292], [300, 520], [260, 600], [340, 600]] : [[300, 292], [250, 292], [350, 292]]) { const W = poseCartao(k, u, v), d = W.clone().sub(cam.position); ray.set(cam.position, d.clone().normalize()); ray.far = d.length() - .02; if (ray.intersectObjects(baus, true).length) { res.caixas.push(`baú tapa ${k}`); break; } }
  bauAgora = { t: S.t, pos }; }
function teste(T) { const pl = S.cena.slice(0, 2);   // casos que PRECISAM falhar
  if (T === 'baltasar' && pl === '10') { const M0 = cards.melquior.m.position, d = M0.clone().sub(cam.position); cards.baltasar.m.position.set(M0.x + d.x * .28, 0, M0.z + d.z * .28); }
  if (T === 'bausSemDono' && ['17', '18'].includes(pl)) tes.visible = false;
  if (T === 'bauSalta' && pl === '18' && S.t > P('adoram')) baus[1].position.x += .3;
  if (T === 'bauCortado' && pl === '18') baus[0].position.x -= .3;
  if (T === 'bauLonge' && pl === '19') baus[2].position.z += 2.6;
  if (T === 'bauTapa' && pl === '18') { const F = poseCartao('maria', 300, 292); baus[1].position.copy(F).lerp(cam.position, .2); } }
contrato({ DUR: TL.DUR, render: desenha, extras, teste, nuvensDoPlano: () => {} });
