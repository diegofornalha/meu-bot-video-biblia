// 174 · Mateus 25,31-46 — O FILHO DO HOMEM NO TRONO: OVELHAS E BODES (narração 174_mateus-25-31-46.mp3, 66,64 s; a última palavra termina em 66,32) — estilo Cartoon 3D.
//   Entrega: video/v178.
// CONTEÚDO SENSÍVEL: o REI (o Filho do Homem) é uma figura humana gentil (o cartão de Jesus com a coroa), sentado num TRONO de ouro; a GLÓRIA é só a luz suave ATRÁS
//   dos ombros (o contraluz de 150: nunca disco, sol ou auréola); Deus/o Reino SÓ COMO LUZ (a coluna de peças alongadas que desce de fora do quadro ATRÁS de quem a
//   recebe e a poça no chão); os anjos são silhuetas de luz com asas de pena, sem rosto. NENHUMA letra. NADA de fogo, castigo ou medo: "se afastem" e "tormento
//   eterno" = os da esquerda RECUAM e vão EMBORA, tristes, de cabeça baixa — nada mais. Os da ESQUERDA (e os bodes) NUNCA mais escuros que os da direita (e as
//   ovelhas): regra CB. Os PEQUENINOS (o velho com fome, o homem com sede, o viajante) com dignidade: túnicas simples sem remendo, nenhum estereótipo.
// Base: 165-bem-aventurancas (APROVADA, v166: a montagem 104 → … → 150 → 159 → 165, com todas as AUDITs herdadas) — partes copiadas, pasta de origem intacta.
//   Nenhum recurso novo de desenho de personagem (regra 191): os cartões de 139/148/159/165, a entrega do pão de 128/165, a entrega de 133 com o copo d'água de 159,
//   o cajado de toon2, a tigela vazia de 165, a palma do "você" de 150, a mão no peito de 104 (PEITO_B), a coluna e a poça de 165, o contraluz de 150, o trono de
//   139, a ovelha de 043/070/161. O BODE é o único desenho novo (as mesmas peças 3D da ovelha).
//   Casos que PRECISAM falhar: testeQuebra() (?teste=…), em partes/testes.sh. A montagem: partes/montar.py. Os tempos: partes/corrigir_tempos.py.

import * as THREE from './vendor/three.module.js';
import { drawRobed, INK, desenhaSaco } from './toon2.js';

const W = 1080, H = 1920, DUR = 67.44;   // [174] áudio (66,64) + respiro de 0,8 s do render.sh

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
const talk = (t, a, b) => t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2;
const _c1 = new THREE.Color(), _c2 = new THREE.Color();
const mixc = (a, b, k) => '#' + _c1.set(a).lerp(_c2.set(b), clamp(k)).getHexString();
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

const R = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(W, H, false); R.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog('#f0dcc0', 60, 260);
const cam = new THREE.PerspectiveCamera(42, W / H, 0.05, 900); scene.add(cam);
const grad3 = (() => { const d = new Uint8Array([95, 95, 95, 255, 175, 175, 175, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 3, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const toon = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: grad3, ...extra });
const inkMat = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide });
function contorno(m, th = 0.035, mat = inkMat) {
  m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox, s = new THREE.Vector3(); b.getSize(s);
  const o = new THREE.Mesh(m.geometry, mat); o.scale.set(1 + 2 * th / Math.max(s.x, .01), 1 + 2 * th / Math.max(s.y, .01), 1 + 2 * th / Math.max(s.z, .01)); m.add(o); return m;
}
const add = (parent, m, x, y, z, th) => { m.position.set(x, y, z); parent.add(m); if (th !== 0) contorno(m, th ?? 0.035); return m; };
const tex = cv => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const textura = (cor, pinta, rep) => { const c = canvas(512, 512), g = c.getContext('2d'); g.fillStyle = cor; g.fillRect(0, 0, 512, 512); pinta(g); const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); return t; };
const brilhoCv = (r, g2, b) => { const c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, `rgba(${r},${g2},${b},1)`); gr.addColorStop(1, `rgba(${r},${g2},${b},0)`); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c; };
const glowMat = (cv, o = 0) => new THREE.MeshBasicMaterial({ map: tex(cv), transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const esfera = (r, ws = 18, hs = 12) => new THREE.SphereGeometry(r, ws, hs);
const cil = (r0, r1, h, n = 12) => new THREE.CylinderGeometry(r0, r1, h, n);

// ——— céu (segue a câmera) ———
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() } },
  vertexShader: `varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor; varying vec3 vd;
    void main(){ vec3 v = normalize(vd); float y = clamp(v.y,0.,1.); gl_FragColor = vec4(mix(hor, top, pow(y, .55)),1.); }`,
});
const ceu = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat); ceu.renderOrder = -10; scene.add(ceu);
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);
const nuvMat = toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false });
const NUVENS = [];
for (let i = 0; i < 20; i++) {
  const g = new THREE.Group(); scene.add(g); NUVENS.push(g); const s = 6 + rnd(i * 5) * 5, base = [0, -200, 200, 400][i % 4];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + ((i / 4 | 0) - 2) * 45 + rnd(i) * 10, 40 + rnd(i * 7) * 14, -120 - rnd(i * 3) * 40);
}
// a lua (só aparece nas noites; acesa desde o início do plano)
const LUA = add(scene, new THREE.Mesh(new THREE.CircleGeometry(4.2, 32), new THREE.MeshBasicMaterial({ color: '#fff4d0', fog: false })), -14, 24, -130, 0);
const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const pedraMat = [toon('#b89c7a'), toon('#a88c6c'), toon('#c4a888'), toon('#9c8468')];
// [077 revisão · regras 68/109] todo elemento de cenário (pedra, arbusto, árvore) vai num GRUPO registrado em CENARIO, com os TRONCOS (eixo e raio):
//   o plano tira do quadro o que ficaria cortado na borda (cenarioDoPlano) e a AUDIT acusa tronco atrás de uma cabeça e cenário cortado em QUALQUER quadro
const CENARIO = [];
const grupoCen = (tipo, troncos = []) => { const g = new THREE.Group(); scene.add(g); CENARIO.push({ g, tipo, troncos }); return g; };
function rocha(x, z, r, i = 0, sy = 0.7, y0 = 0) { const m = add(grupoCen('pedra'), new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), pedraMat[Math.abs(i) % 4]), x, y0 + r * sy * 0.55, z, 0.03); m.scale.set(1.25, sy, 1); m.rotation.y = rnd(i * 3.3) * 3; return m; }
function arbusto(x, z, s = 1) { const G = grupoCen('arbusto'); for (let k = 0; k < 3; k++) add(G, new THREE.Mesh(esfera(0.28 * s, 10, 8), toon(['#6a8a3a', '#5a7a34', '#7a9a4a'][k])), x + (k - 1) * 0.22 * s, 0.2 * s + (k % 2) * 0.08, z + (k % 2) * 0.1, 0.02); }
function palmeira(x, z, h, y0 = 0) { const G = grupoCen('palmeira', [[V3(x, y0, z), V3(x + Math.sin(1.2) * 0.25, y0 + h, z), 0.2]]);
  for (let i = 0; i < 6; i++) { const k = i / 6; add(G, new THREE.Mesh(cil(0.16, 0.2, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, y0 + h * k + h / 12, z, 0.02); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(G, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon('#4f8a3a')), x + 0.25 + Math.cos(a) * 0.8, y0 + h + 0.1, z + Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
}
function oliveira(x, z, s = 1) { const G = grupoCen('oliveira', [[V3(x - 0.1 * s, 0, z), V3(x + 0.1 * s, 1.6 * s, z), 0.22 * s]]);
  add(G, new THREE.Mesh(cil(0.14 * s, 0.22 * s, 1.6 * s, 8), toon('#7a5a3a')), x, 0.8 * s, z, 0.025).rotation.z = 0.12;
  for (const [dx, dy, r] of [[0, 2.0, 0.9], [-0.7, 1.7, 0.65], [0.7, 1.75, 0.7], [0.1, 2.5, 0.6]]) add(G, new THREE.Mesh(esfera(r * s, 14, 10), toon('#7a9a5a')), x + dx * s, dy * s, z, 0.03).scale.set(1.2, 0.8, 1);
}
const janelas = textura('#e8d8b0', g => { g.fillStyle = 'rgba(90,60,30,.6)'; for (let i = 0; i < 3; i++) g.fillRect(80 + i * 140, 200, 50, 70); }, 1);
function casa(x, z, w, h, d, cor, y0 = 0) {
  add(scene, new THREE.Mesh(box(w, h, d), toon(cor, { map: janelas })), x, y0 + h / 2, z, 0.04);
  add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, y0 + h + 0.1, z, 0.03);
}
const barro = textura('#e2c89a', g => { for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,220' : '160,120,80'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 2);


const nuvem = r => new THREE.IcosahedronGeometry(r, 1);
const capim = (cor = '#9aae5a', rep = 10) => textura(cor, g => { for (let i = 0; i < 1400; i++) { g.strokeStyle = `rgba(${rnd(i) > .5 ? '230,240,170' : '70,100,40'},${.12 + rnd(i * 3) * .15})`; g.lineWidth = 2; const x = rnd(i * 7) * 512, y = rnd(i * 13) * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd(i) - .5) * 6, y - 6 - rnd(i * 5) * 10); g.stroke(); } }, rep);


const OBST = [];                   // caixas sólidas perto de quem anda (AUDIT: cartão dentro de objeto)
const pedraTx = textura('#b8a688', g => { for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '240,230,210' : '110,90,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 8 + rnd(i) * 26, 5 + rnd(i + 1) * 12, rnd(i * 5) * 3, 0, 7); g.fill(); } }, 1);

const ARESTAS = [], CASAS_M = [];
const BANCO = [0, -900], BANCO_H = 0.55;   // (081: o banco da praça; aqui não existe — fica longe e invisível, só para a AUDIT herdada)
{ const b = add(scene, new THREE.Mesh(box(0.7, BANCO_H, 0.3), toon('#ffffff', { map: pedraTx })), BANCO[0], BANCO_H / 2, BANCO[1], 0.03); b.visible = false; OBST.push({ m: b, o: 'banco' }); }
// ═════════ [081] a CANGA (o jugo): viga de madeira escura (1,3 m) com DOIS PARES de pinos PARA CIMA (regra 62: pinos para baixo parecem mesa) ═════════
const CANGA = new THREE.Group(); scene.add(CANGA);
const CANGA_L = 1.15, CANGA_PINOS = [-0.52, -0.37, 0.37, 0.52];   // [081] 1,15 m: as pontas não encostam nos figurantes do fundo
{ const mad = toon('#7a4a24');
  add(CANGA, new THREE.Mesh(box(CANGA_L, 0.1, 0.13), mad), 0, 0, 0, 0.02);
  for (const x of CANGA_PINOS) add(CANGA, new THREE.Mesh(cil(0.022, 0.026, 0.16, 8), mad), x, 0.13, 0, 0.012); }
const CANGA_CEN = { g: CANGA, tipo: 'canga', troncos: [], fixo: false }; CENARIO.push(CANGA_CEN);
const CANGA_CHAO = V3(-0.78, 0.05, 0.62);   // [v82 rev] onde ela fica, deitada no chão AO LADO dele (0,4 m do corpo), um pouco à frente: nunca entre os pés
// ═════════ [081] ADEREÇOS DESENHADOS (cesto de pães, pão grande e as duas metades): cartões virados para a câmera, no traço e na paleta dos personagens (contorno ameixa) ═════════
const PXM = 0.0016;   // metros por pixel dos adereços
const _ell = (g, x, y, rx, ry, cor, w = 7, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, 7); g.fillStyle = cor; g.fill(); if (w) { g.lineWidth = w; g.strokeStyle = INK; g.stroke(); } };
function mkAdereco(wpx, hpx, desenha, pxm = PXM) { const cv = canvas(wpx, hpx), g = cv.getContext('2d'), t = tex(cv);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(wpx * pxm, hpx * pxm), new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.05, side: THREE.DoubleSide }));
  m.visible = false; m.renderOrder = 2; scene.add(m); return { m, g, t, key: null, desenha, wpx, hpx, pxm }; }
function poeAdereco(A, P, luzc, estado = '', rot = 0) { if (A.key !== estado) { A.g.clearRect(0, 0, A.wpx, A.hpx); A.desenha(A.g, estado); A.t.needsUpdate = true; A.key = estado; }
  A.m.visible = true; A.m.scale.set(1, 1, 1); A.m.position.copy(P); A.m.quaternion.copy(cam.quaternion); if (rot) A.m.rotateZ(rot); A.m.material.color.set(luzc); A.m.updateMatrixWorld(); return A; }
// ponto do adereço (em pixels do desenho) no mundo
const ptAdereco = (A, px, py) => A.m.localToWorld(V3((px - A.wpx / 2) * A.pxm, (A.hpx / 2 - py) * A.pxm, 0));
// o CESTO DE PÃES: 0,40 m × 0,29 m; o corpo trançado em baixo, três pães por cima. Pegas: as laterais do corpo (px 22 e 228, py 150); o fundo em py 172
function desenhaCesto(g) {
  _ell(g, 82, 66, 52, 30, '#e0a858'); _ell(g, 168, 62, 50, 28, '#d8984a'); _ell(g, 125, 62, 46, 26, '#e8b868');
  for (const [x, y] of [[70, 56], [158, 52], [116, 54]]) { g.strokeStyle = 'rgba(255,240,200,.75)'; g.lineWidth = 6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 22, y - 4); g.stroke(); }
  const body = () => { g.beginPath(); g.moveTo(14, 84); g.lineTo(236, 84); g.lineTo(206, 172); g.lineTo(44, 172); g.closePath(); };
  body(); g.fillStyle = '#b07838'; g.fill(); g.save(); g.clip(); for (let i = 0; i < 5; i++) { g.strokeStyle = '#7a4a20'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 100 + i * 18); g.lineTo(250, 100 + i * 18); g.stroke(); }
  for (let i = 0; i < 9; i++) { g.strokeStyle = 'rgba(122,74,32,.6)'; g.lineWidth = 4; g.beginPath(); g.moveTo(30 + i * 24, 84); g.lineTo(48 + i * 19, 172); g.stroke(); } g.restore();
  body(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.roundRect(8, 76, 234, 20, 9); g.fillStyle = '#c48a44'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); }
const CESTO_PEGA = [[22, 132], [228, 132]], CESTO_FUNDO = [125, 172], CESTO_ALCA = [125, 36];
const PXC = 0.0018;   // o cesto: 0,45 m × 0,33 m
const CESTO_E = mkAdereco(250, 182, desenhaCesto, PXC), CESTO_H = mkAdereco(250, 182, desenhaCesto, PXC);
// o PÃO GRANDE (0,50 m × 0,30 m): inteiro, ou as duas METADES com a borda rasgada e o MIOLO claro virados para a câmera (regra 44)
const PAO_W = 312, PAO_H = 188, PAO_C = [156, 96];
function cascaPao(g, lado, emenda = false) {   // lado: 0 inteiro, −1 metade esquerda, +1 metade direita (a borda rasgada em x ≈ 156)
  const cx = PAO_C[0], cy = PAO_C[1], rx = 146, ry = 84, zig = [];
  for (let i = 0; i <= 16; i++) zig.push([cx + 7 * Math.sin(i * 2.3) + 4 * (rnd(i * 5.7) - 0.5), cy - ry + 4 + i * (2 * ry - 8) / 16]);   // borda rasgada IRREGULAR e macia (o zigue-zague regular lia como dentes)
  const forma = () => { g.beginPath(); if (!lado) { g.ellipse(cx, cy, rx, ry, 0, 0, 7); return; }
    const a0 = lado < 0 ? -Math.PI / 2 : Math.PI / 2; g.ellipse(cx, cy, rx, ry, 0, a0, a0 - Math.PI, true);   // o arco de fora (de cima para baixo pelo lado de fora)
    if (lado < 0) for (let i = zig.length - 1; i >= 0; i--) g.lineTo(zig[i][0], zig[i][1]); else for (const p of zig) g.lineTo(p[0], p[1]); g.closePath(); };
  forma(); const gr = g.createLinearGradient(0, cy - ry, 0, cy + ry); gr.addColorStop(0, '#eab060'); gr.addColorStop(1, '#b8722e'); g.fillStyle = gr; g.fill();
  g.save(); forma(); g.clip();
  for (const [x, y] of [[70, 70], [130, 58], [192, 60], [246, 76]]) { g.strokeStyle = '#f6d898'; g.lineWidth = 9; g.beginPath(); g.moveTo(x - 18, y + 14); g.lineTo(x + 18, y - 10); g.stroke(); }
  if (lado) { g.beginPath(); for (const [i, p] of zig.entries()) i ? g.lineTo(p[0] + lado * 34, p[1]) : g.moveTo(p[0] + lado * 34, p[1]); for (let i = zig.length - 1; i >= 0; i--) g.lineTo(zig[i][0], zig[i][1]); g.closePath(); g.fillStyle = '#fbeccb'; g.fill();
    for (let i = 0; i < 12; i++) _ell(g, cx + lado * (10 + rnd(i) * 20), cy - 66 + i * 12, 2.5 + rnd(i * 3) * 3.5, 2 + rnd(i * 5) * 2.5, '#e2c48e', 0); }
  g.restore(); forma(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  if (emenda) { g.beginPath(); zig.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.lineWidth = 3.5; g.strokeStyle = INK; g.stroke(); } }   // [v82 rev] rejuntado: UMA linha fina de emenda
const PXP = 0.0021;   // o pão: 0,66 m × 0,39 m (≥ 10% da altura no plano da briga)
const PAO = mkAdereco(PAO_W, PAO_H, (g, e) => cascaPao(g, 0, e === 'e'), PXP);
const MEIA = [mkAdereco(PAO_W, PAO_H, g => cascaPao(g, -1), PXP), mkAdereco(PAO_W, PAO_H, g => cascaPao(g, 1), PXP)];   // [0] a metade ESQUERDA (fica com quem está à esquerda), [1] a DIREITA
// as MIGALHAS que caem quando o pão rasga: miolo claro, com volume, e ficam no chão (regra 112)
const MIGALHAS = Array.from({ length: 16 }, (_, i) => { const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.018 + rnd(i * 7) * 0.012, 0), toon(i % 3 ? '#f4e0b4' : '#e2b46a')), 0, -9, 0, 0.006); m.visible = false; return m; });
let _migReg = [];
// t0 = o instante do rasgo; P0 = o ponto do rasgo (no mundo); chao = altura do chão (ou do banco) onde elas param
function migalhas(t, t0, P0) { _migReg = []; MIGALHAS.forEach((m, i) => { const a = t - t0 - i * 0.012; if (a < 0) return; const dx = (rnd(i) - 0.5) * 0.5, dz = (rnd(i * 3) - 0.5) * 0.25 + 0.12;
  const xf = P0.x + dx, zf = P0.z + dz, chao = Math.abs(xf - BANCO[0]) < 0.34 && Math.abs(zf - BANCO[1]) < 0.14 ? BANCO_H + 0.012 : 0.02;   // param no banco ou no chão
  const y = Math.max(chao, P0.y - 0.02 - 4.9 * a * a); const k = Math.min(1, a / Math.sqrt(Math.max(0.01, (P0.y - chao) / 4.9)));
  m.visible = true; m.position.set(P0.x + dx * k, y, P0.z + dz * k); m.rotation.set(i, i * 2, i * 3); _migReg.push(m); }); }
// a moldura dourada da metáfora (presa à câmera, cobrindo a borda do quadro; de 072/075)
const MOLDURA = new THREE.Group(); scene.add(MOLDURA);
{ const mold = new THREE.MeshBasicMaterial({ color: '#d8a640', fog: false });   // [rev v105] a moldura dourada com o MESMO tom em todos os planos (sem luz da cena)
  for (const [w, h, x, y] of [[1, 0.035, 0, 0.4825], [1, 0.035, 0, -0.4825], [0.035, 1, 0.4825, 0], [0.035, 1, -0.4825, 0]]) add(MOLDURA, new THREE.Mesh(box(w, h, 0.03), mold), x, y, 0, 0.004); }
function moldura(on) { MOLDURA.visible = on; if (!on) return; const d = 0.6, hh = 2 * d * Math.tan(cam.fov * Math.PI / 360);
  MOLDURA.position.copy(cam.position).add(new THREE.Vector3(0, 0, -d).applyQuaternion(cam.quaternion)); MOLDURA.quaternion.copy(cam.quaternion); MOLDURA.scale.set(hh * W / H * 1.02, hh * 1.02, 1); }
const GOTA_AGUA = [];   // (não há água nesta história)
// ═════════ as GOTAS DE LUZ (o espírito derramado): douradas saturadas, com contorno (regra 46), descem de fora do quadro e chegam às mãos em concha ═════════
const ORBES = Array.from({ length: 48 }, () => { const m = add(scene, new THREE.Mesh(esfera(0.055, 14, 10), toon('#ffc21a', { emissive: new THREE.Color('#ff9a00'), emissiveIntensity: 0.55 })), 0, -9, 0, 0.012); m.visible = false; return m; });
let _oi = 0;
const ORB_LEAD = new THREE.Object3D(); scene.add(ORB_LEAD);
function orbe(P, s = 1) { const m = ORBES[_oi++]; if (!m || s <= 0.02) return null; m.visible = true; m.position.copy(P); m.scale.setScalar(s); _parts.push(['luz', m]); return m; }

// ——— brilhos aditivos (pools): q = quente (lamparinas, peito, contas douradas), b = branco (contas do fio, peito do Espírito),
//     p = luz do PAI (coluna dourada), e = luz do ESPÍRITO (coluna branco-azulada). Só p e e são "luz divina" (regra 28 na AUDIT). ———
const mkPool = (n, cor) => { const cv = brilhoCv(...cor); return Array.from({ length: n }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(cv)); m.visible = false; scene.add(m); return m; }); };
const POOLS = { q: mkPool(70, [255, 214, 140]), b: mkPool(70, [236, 244, 255]), p: mkPool(14, [255, 236, 170]), e: mkPool(14, [214, 232, 255]) };
const _gi = { q: 0, b: 0, p: 0, e: 0 };
let _parts = [];
function glowT(tipo, x, y, z, s, o, sy) { const m = POOLS[tipo][_gi[tipo]++]; if (!m || o <= 0.001) return null; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.set(s, sy ?? s, 1); m.material.opacity = Math.min(1, o); return m; }
const glow = (x, y, z, s, o, sy) => glowT('q', x, y, z, s, o, sy);
// [regra 28] luz divina = COLUNA que desce de FORA do quadro: peças alongadas (sy ≥ 3·s) e uma poça achatada embaixo; nunca uma peça redonda no quadro
function coluna(tipo, x, z, y0, o, larg = 0.8, alto = 9) {
  if (o <= 0.001) return;
  const n = 4, h = alto / n;
  for (let i = 0; i < n; i++) glowT(tipo, x, y0 + h * (i + 0.5), z, larg, 0.5 * o, h * 1.7);
  glowT(tipo, x, y0 + alto / 2, z, larg * 0.42, 0.55 * o, alto * 1.05);            // o miolo, fino e comprido
  glowT(tipo, x, y0 + 0.03, z, larg * 1.9, 0.35 * o, larg * 0.42);                 // a poça no chão (achatada)
}
// o fio de luz (a "mensagem"): contas pequenas andando sempre pela curva; k = até onde o fio já chegou (0..1). Entram em _parts (AUDIT de partícula no rosto)
// [revisão v63] nome ≠ null: o fio é uma TRANSFERÊNCIA da metáfora (Pai → Jesus → Espírito → eles) e entra na AUDIT (contas à vista ≥ 60% e destino no quadro)
let _fios = [];
function fio(tipo, curva, t, k, o = 1, n = 14, vel = 0.5, s = 0.13, nome = null) {
  if (o <= 0.001 || k <= 0.001) return;
  const reg = nome ? { nome, contas: [], destino: curva.getPointAt(1) } : null; if (reg) _fios.push(reg);
  const pos = []; for (let i = 0; i < n; i++) pos.push((i / n + t * vel) % 1); if (k < 1) pos.push(k);
  let ponta = null;
  for (const u of pos) { if (u > k) continue; const P = curva.getPointAt(u), m = glowT(tipo, P.x, P.y, P.z, s * (u === k ? 1.35 : 1), o * (0.75 + 0.25 * Math.sin(u * 40 + t * 5))); if (m) { _parts.push(['fio', m]); if (reg) reg.contas.push(m); if (u === k) ponta = m; } }
  if (k >= 1) { const P = curva.getPointAt(1); ponta = glowT(tipo, P.x, P.y, P.z, s * 1.35, o * 0.9); if (ponta) { _parts.push(['fio', ponta]); if (reg) reg.contas.push(ponta); } }   // [regra 32] a conta da frente fica no destino depois que chega
  return ponta;
}
const curva = pts => new THREE.CatmullRomCurve3(pts.map(p => V3(...p)), false, 'centripetal');
const pulso = (t, t0, d = 0.6) => t > t0 && t < t0 + d ? Math.sin(Math.PI * (t - t0) / d) : 0;   // pulso suave na palavra (≥0,5 s: nunca pisca)
// ——— personagens: PAULO (o manto vinho de 071/076), o HOMEM liberto (túnica azul-clara: a canga escura e o cesto têm ≥ 40 de luminância de diferença, regra 55),
//     o POBRE (túnica crua clara), o EGOÍSTA (manto roxo-escuro), os dois que BRIGAM pelo pão (azul-escuro e vinho-escuro: o pão dourado se destaca), o ESCRIBA da lembrança
//     (manto escuro com o xale claro) e cinco figurantes da praça ———

// ═════════ [091] ajudantes de lugar (de 087) ═════════
const MX = 0;
function elipG(rx, ry, rz, ws = 18, hs = 12) { const g = new THREE.SphereGeometry(1, ws, hs); g.scale(rx, ry, rz); return g; }
const pisoTx = (cor, linha, rep) => textura(cor, g => { g.strokeStyle = linha; g.lineWidth = 4; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); }
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,250,235' : '120,90,60'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 5, 0, 0, 7); g.fill(); } }, rep);
const blocoTx = (cor, rep = 1) => textura(cor, g => { g.strokeStyle = 'rgba(90,60,40,.40)'; g.lineWidth = 5; for (let r = 0; r < 8; r++) { g.beginPath(); g.moveTo(0, r * 64); g.lineTo(512, r * 64); g.stroke(); for (let i = 0; i < 4; i++) { const x = i * 128 + (r % 2) * 64; g.beginPath(); g.moveTo(x, r * 64); g.lineTo(x, r * 64 + 64); g.stroke(); } }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,225' : '120,90,60'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 4 + rnd(i) * 12, 3 + rnd(i + 1) * 6, 0, 0, 7); g.fill(); } }, rep);
// uma CIDADE de muralha (de 085): muro com ameias, duas torres e a porta em arco (vão escuro, sem folha: regra 114); com casas por cima do muro se completa
function cidade(x, z, s = 1, larg = 34, completa = true) {
  const muro = toon('#ffffff', { map: blocoTx('#e6cc94', Math.max(1, Math.round(3 * s))) }), muro2 = toon('#ffffff', { map: blocoTx('#dcc088', 1) });
  add(scene, new THREE.Mesh(box(larg * s, 4.2 * s, 1.4 * s), muro), x, 2.1 * s, z, 0.04 * s);
  for (let i = 0; i * 1.05 * s <= larg * s / 2 - 0.3 * s; i++) for (const sg of i ? [-1, 1] : [1]) add(scene, new THREE.Mesh(box(0.62 * s, 0.55 * s, 1.4 * s), muro2), x + sg * i * 1.05 * s, 4.47 * s, z, 0.025 * s);
  for (const sg of [-1, 1]) { add(scene, new THREE.Mesh(box(2.6 * s, 6.0 * s, 2.6 * s), muro), x + sg * 4.2 * s, 3.0 * s, z + 0.2 * s, 0.04 * s);
    for (const [dx, dz] of [[-0.95, -0.95], [0, -0.95], [0.95, -0.95], [-0.95, 0.95], [0, 0.95], [0.95, 0.95], [-0.95, 0], [0.95, 0]]) add(scene, new THREE.Mesh(box(0.55 * s, 0.5 * s, 0.55 * s), muro2), x + sg * 4.2 * s + dx * s, 6.25 * s, z + 0.2 * s + dz * s, 0.02 * s); }
  const esc = new THREE.MeshBasicMaterial({ color: '#4a3020' });
  add(scene, new THREE.Mesh(box(2.0 * s, 2.3 * s, 0.06 * s), esc), x, 1.15 * s, z + 0.72 * s, 0);
  add(scene, new THREE.Mesh(new THREE.CircleGeometry(1.0 * s, 24, 0, Math.PI), esc), x, 2.3 * s, z + 0.76 * s, 0);
  if (!completa) return;
  const cores = ['#efe0c0', '#e8d4ac', '#f2e6cc', '#e2caa0'];
  for (let i = 0; i < 7; i++) { const cx = x + (i - 3) * 3.4 * s + (rnd(i * 3) - 0.5) * s, h = (4.6 + rnd(i * 7) * 2.2) * s, cz = z - (3 + rnd(i * 5) * 4) * s;
    if (Math.abs(cx - x) < 2.5 * s) continue; casa(cx, cz, 2.6 * s, h, 2.4 * s, cores[i % 4]); }
}
// aldeia pequena ao longe (casinhas de barro com teto plano), centro (x, z), escala s
function aldeia(x, z, s = 1, n = 7) { const cores = ['#efe0c0', '#e8d4ac', '#f2e6cc', '#e2caa0'];
  for (let i = 0; i < n; i++) casa(x + (i - (n - 1) / 2) * 3.0 * s + (rnd(i * 3 + x) - 0.5) * s, z - rnd(i * 5 + x) * 3 * s, 2.4 * s, (2.4 + rnd(i * 7) * 1.4) * s, 2.2 * s, cores[i % 4]); }
// morros ao fundo (verde-oliva saturado, nunca azul-acinzentado: lição 080)
const MORRO_M = toon('#86a45c');   // [087 revisão] uma só cor e sem contorno: as emendas entre os morros não viram degrau
function morros(x, z, n = 5, larg = 140) { for (let i = 0; i < n; i++) add(scene, new THREE.Mesh(elipG(18 + rnd(i * 3 + x) * 10, 7 + rnd(i * 5 + x) * 5, 10), MORRO_M), x + (i - (n - 1) / 2) * larg / n, 0, z - rnd(i * 7) * 15, 0); }
const terraTx = (cor = '#c8a46c', rep = 6) => textura(cor, g => { for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,232,190' : '130,95,55'},${.10 + rnd(i * 3) * .12})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 10, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
// a ESTRADA de terra (faixa ao longo de x, 1 cm acima do chão + polygonOffset: regra 49)
function estrada(x0, x1, z, larg = 2.6) { const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, larg), toon('#ffffff', { map: terraTx('#d2b07a', 1), polygonOffset: true, polygonOffsetFactor: -2 }));
  m.material.map.repeat.set((x1 - x0) / 5, larg / 5); m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2, 0.042, z); scene.add(m); return m; }

// ——— MONTE (x = 0): o capim da encosta, oliveiras, os morros e uma aldeia ao longe à direita (para onde as duplas vão) ———
{ add(scene, new THREE.Mesh(box(160, 0.06, 160), toon('#ffffff', { map: capim('#a2b862', 40) })), MX, 0, -30, 0);
  morros(MX, -95, 6, 190); aldeia(MX + 34, -70, 1.1, 6);
  oliveira(MX - 9.5, -9.5, 1.1); oliveira(MX + 9.0, -11.0, 1.15); oliveira(MX - 15.0, -3.0, 1.0); oliveira(MX + 15.5, -4.0, 1.05);
  arbusto(MX - 5.2, -4.4, 1.2); arbusto(MX + 6.0, -5.0, 1.1);
  // [091] o lado direito do monte (x ≈ MX + 20), o plano 06 "tudo": oliveiras, palmeiras, arbustos, pedras e a aldeia mais perto (fora da vista dos outros planos do monte)
  oliveira(MX + 15.5, -16, 1.2); oliveira(MX + 25.5, -19, 1.25); oliveira(MX + 18.5, -27, 1.1); oliveira(MX + 23.0, -31, 1.15); palmeira(MX + 21.0, -12, 4.2); palmeira(MX + 17.0, -38, 4.6);
  /* [099] a aldeia perto do lado direito do monte saiu: aparecia cortada na borda do plano da multidão (regra 68) */
}
// ═════════ [099] LUGARES (distantes no mundo: um chão nunca invade o outro) ═════════
const KX = -200, AX = 800, CX = 400;
// ——— CASA (x = −200, de 086/091/095): interior de barro, lamparina num nicho, prateleira com jarros, a porta (vão escuro) à esquerda — onde Jesus explica aos discípulos ———
const LAMP = V3(KX - 3.25, 1.62, -2.25);   // [099] o nicho da lamparina no CANTO esquerdo (o brilho fica longe das cabeças: regras 13/116)
{ const madeira = textura('#a8784a', g => { for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? 'rgba(90,50,20,.18)' : 'rgba(255,230,190,.10)'; g.fillRect(0, i * 43, 512, 41); } for (let i = 0; i < 300; i++) { g.strokeStyle = `rgba(80,45,20,${.08 + rnd(i) * .12})`; g.lineWidth = 2; const y = rnd(i * 7) * 512, x = rnd(i * 3) * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 30 + rnd(i) * 50, y + (rnd(i * 5) - 0.5) * 4); g.stroke(); } }, 3);
  add(scene, new THREE.Mesh(box(10, 0.06, 22), toon('#ffffff', { map: madeira })), KX, 0, 7.0, 0);   // [v100 rev] o piso vai até a câmera do plano aberto (sem faixa escura embaixo)
  const reboco = textura('#e4c8a0', g => { for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,240,220' : '150,110,70'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 2);
  add(scene, new THREE.Mesh(box(10, 3.6, 0.3), toon('#ffffff', { map: reboco })), KX, 1.8, -2.6, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.3, 3.6, 7), toon('#ffffff', { map: reboco })), KX + s * 4.2, 1.8, 0.6, 0.04);
  add(scene, new THREE.Mesh(box(10, 0.3, 9), toon('#6a4a30')), KX, 3.65, 0.5, 0.03);   // o teto (nada de céu dentro da sala: regra 89)
  add(scene, new THREE.Mesh(box(1.2, 2.2, 0.05), new THREE.MeshBasicMaterial({ color: '#3a2418' })), KX - 2.7, 1.1, -2.43, 0);   // a porta (vão escuro, sem folha) — por onde os discípulos chegam (21)
  add(scene, new THREE.Mesh(box(0.7, 0.5, 0.18), toon('#c8a478')), LAMP.x, LAMP.y - 0.2, -2.38, 0.02);   // o nicho
  add(scene, new THREE.Mesh(elipG(0.12, 0.05, 0.07), toon('#b8743a')), LAMP.x, LAMP.y - 0.02, -2.32, 0.012);   // a lamparina de barro do nicho
  add(scene, new THREE.Mesh(box(1.8, 0.07, 0.32), toon("#7a5434")), KX + 1.6, 2.4, -2.32, 0.02);   // a prateleira
  for (let i = 0; i < 4; i++) add(scene, new THREE.Mesh(cil(0.09 + 0.02 * (i % 2), 0.12, 0.32 + 0.06 * (i % 3), 10), toon(['#c06a3a', '#b8885a', '#a85a30', '#d0a070'][i])), KX + 0.95 + i * 0.42, 2.6, -2.3, 0.015);
  add(scene, new THREE.Mesh(box(2.4, 0.03, 1.4), toon('#b84a3a', { map: textura('#b84a3a', g => { g.strokeStyle = '#e8c070'; g.lineWidth = 14; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(0, 40 + i * 86); g.lineTo(512, 40 + i * 86); g.stroke(); } }, 1) })), KX + 0.4, 0.04, 0.9, 0);   // a esteira
}
// (095) o banquinho, o alqueire e a lamparina de mão ficam definidos (a auditoria herdada os conhece), mas não aparecem nesta história
const BQ = V3(KX + 3.4, 0, -900), BQ_H = 0.70;
const LAMPA = new THREE.Group(); scene.add(LAMPA);
const CHAMA_L = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.055, 12), new THREE.MeshBasicMaterial({ color: '#ffb83a', fog: false }));
{ const barro = toon('#b8743a'); add(LAMPA, new THREE.Mesh(elipG(0.075, 0.032, 0.055), barro), 0, 0.032, 0, 0.008); CHAMA_L.position.set(0.098, 0.088, 0); LAMPA.add(CHAMA_L); }
LAMPA.visible = false;
const chamaW = () => CHAMA_L.getWorldPosition(V3(0, 0, 0));
const ALQ = new THREE.Group(); scene.add(ALQ); const ALQ_H = 0.26; ALQ.visible = false;
const ALQ_PEGA = () => ALQ.localToWorld(V3(0, ALQ_H + 0.03, 0));
// [v96 rev · regras 109/120] as casas da praça ficam numa lista: a AUDIT confere as ARESTAS verticais delas contra o topo das cabeças
//   [099] + a casa PERTO (onde Jesus entra, 20) com a porta escura
const CASA_J = [AX + 1.0, -2.4, 10.0, 2.9, 3.0, '#ead6b0'];   // larga: as quinas ficam FORA do quadro (nenhuma aresta passa atrás da cabeça de Jesus: regras 109/120)
const CASAS_P = [[AX - 13.0, -29.0, 3.0, 2.8, 2.6, '#efe0c0'], [AX - 9.8, -31.0, 3.2, 3.3, 2.6, '#e8d4ac'], [AX + 12.6, -30.0, 3.0, 3.0, 2.6, '#e2caa0'], [AX + 15.8, -32.0, 3.0, 3.6, 2.6, '#f2e6cc'], CASA_J];
const CASAS_LOOP = CASAS_P.slice(0, 4);
const PORTA_J = [AX + 3.1, -0.88];   // [118 rev 1] 1 m mais à direita (regra 109: longe do turbante do moço)   // o vão da porta da casa perto (x, z da face da frente)
// ——— PRAÇA da aldeia (x = 800, de 087/091/095): terra batida, casas de barro, oliveiras; à esquerda (AX − 16) o QUINTAL da mulher (muro baixo, mesa, gamela) ———
{ add(scene, new THREE.Mesh(box(60, 0.06, 60), toon('#ffffff', { map: terraTx('#d8bc88', 12) })), AX, 0, -6, 0);
  for (const [x, z, w, h, d, c] of CASAS_LOOP) casa(x, z, w, h, d, c);
  { const [x, z, w, h, d] = CASA_J; add(scene, new THREE.Mesh(box(w, h, d), toon('#ffffff', { map: barro })), x, h / 2, z, 0.04); add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, h + 0.1, z, 0.03); }   // [099] a casa perto: parede lisa (nenhuma janela encostando na cabeça)
  add(scene, new THREE.Mesh(box(0.9, 2.1, 0.05), new THREE.MeshBasicMaterial({ color: '#3a2418' })), PORTA_J[0], 1.05, PORTA_J[1] + 0.03, 0);   // a porta da casa perto (vão escuro, sem folha: regra 114)
  morros(AX, -80, 6, 170); oliveira(AX - 9.5, -2.2, 1.0); oliveira(AX + 10.5, -2.8, 1.05);
}
const MU = [AX - 16.0, 0.4];   // a MULHER (17)
const MESA = V3(MU[0] + 0.48, 0, MU[1] + 0.30), MESA_H = 0.74;   // a mesinha à DIREITA dela, um pouco à frente (a mão vai à gamela pelo lado de fora do corpo, nunca na cintura)
const GAM = new THREE.Group(); scene.add(GAM);   // a GAMELA de barro (boca 0,36 m), com a FARINHA e a MASSA que cresce
const MASSA = new THREE.Mesh(elipG(0.15, 1, 0.15, 20, 12), toon('#f0dcae'));
const FERM = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.03, 1), toon('#c8a060')), 0, -9, 0, 0.008);   // o FERMENTO (um bocado de massa velha, mais escuro)
{ const quintal = textura('#e2c89a', g => { for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,220' : '160,120,80'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 2);
  add(scene, new THREE.Mesh(box(9, 2.7, 0.35), toon('#ffffff', { map: quintal })), MU[0], 1.35, MU[1] - 2.4, 0.04);   // o muro do quintal (alto: o topo bem acima da cabeça no close, regra 139)
  const mad = toon('#8a5a34');
  add(scene, new THREE.Mesh(box(0.56, 0.05, 0.46), mad), MESA.x, MESA_H - 0.025, MESA.z, 0.015);
  for (const [dx, dz] of [[-0.24, -0.19], [0.24, -0.19], [-0.24, 0.19], [0.24, 0.19]]) add(scene, new THREE.Mesh(box(0.05, MESA_H - 0.05, 0.05), mad), MESA.x + dx, (MESA_H - 0.05) / 2, MESA.z + dz, 0.01);
  const perfil = [[0.08, 0], [0.13, 0.01], [0.17, 0.05], [0.185, 0.12], [0.19, 0.135], [0.175, 0.135], [0.165, 0.06], [0.12, 0.025], [0, 0.025]].map(([x, y]) => new THREE.Vector2(x, y));
  add(GAM, new THREE.Mesh(new THREE.LatheGeometry(perfil, 28), toon('#b8743a', { side: THREE.DoubleSide })), 0, 0, 0, 0.01);
  add(GAM, new THREE.Mesh(cil(0.165, 0.165, 0.02, 24), toon('#f6eedc')), 0, 0.085, 0, 0.006);   // a farinha
  GAM.add(MASSA); MASSA.position.set(0, 0.09, 0); MASSA.scale.set(1, 0.02, 1); contornoInfla(MASSA, 0.008);
  GAM.position.set(MESA.x, MESA_H, MESA.z); }
// ═════════ [099] o CAMPO (x = 400): terra arada com SULCOS, o TRIGO e o JOIO (instanciados, com contorno), a casa do dono, o celeiro, a mostardeira e o monte de joio ═════════
// geometria única a partir de peças (mesma luz, uma malha só)
function mergeGeo(parts) { const pos = [], nor = [];
  for (const [g0, M] of parts) { const g = g0.index ? g0.toNonIndexed() : g0.clone(); g.applyMatrix4(M); pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); }
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); return G; }
const MZ = (x, y, z, rz = 0, ry = 0, rx = 0) => new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).setPosition(x, y, z);
// contorno por INFLAR a malha ao longo da normal (peças finas: o contorno por escala da caixa engrossaria só um lado)
function infla(G, th) { const g = G.clone(), p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + n.getX(i) * th, p.getY(i) + n.getY(i) * th, p.getZ(i) + n.getZ(i) * th); p.needsUpdate = true; return g; }
function contornoInfla(m, th) { const o = new THREE.Mesh(infla(m.geometry, th), inkMat); m.add(o); return m; }
const sulcoTx = textura('#94683e', g => { for (let i = 0; i < 8; i++) { g.fillStyle = 'rgba(70,42,20,.42)'; g.fillRect(0, i * 64 + 4, 512, 20); g.fillStyle = 'rgba(214,170,116,.30)'; g.fillRect(0, i * 64 + 34, 512, 12); }
  for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '230,200,150' : '80,50,25'},${.10 + rnd(i * 3) * .12})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 2 + rnd(i) * 7, 1.5 + rnd(i + 1) * 3, 0, 0, 7); g.fill(); } }, 1);
{ const m = add(scene, new THREE.Mesh(box(28, 0.06, 26), toon('#ffffff', { map: sulcoTx })), CX, 0, -4, 0); m.material.map.repeat.set(7, 6.5);
  add(scene, new THREE.Mesh(box(220, 0.06, 220), toon('#ffffff', { map: capim('#9cb25e', 55) })), CX, -0.02, -30, 0);   // o capim em volta (2 cm abaixo da terra arada: regra 49)
  morros(CX, -95, 6, 190); aldeia(CX - 34, -62, 1.1, 6); aldeia(CX + 30, -70, 1.0, 5);
  oliveira(CX - 16, -12, 1.1); oliveira(CX + 17, -14, 1.15); }
// o TRIGO: haste reta, duas folhas largas e a ESPIGA CHEIA (grãos em pares cerrados, verde → dourada); o JOIO: haste fina e verde-azulada, folhas estreitas e compridas,
//   e no alto um ZIGUE-ZAGUE RALO de grãos ESCUROS (roxo-preto) — formas e cores diferentes, legíveis sem som
const GEO_T = mergeGeo([[cil(0.007, 0.010, 0.84, 6), MZ(0, 0.42, 0)], [box(0.032, 0.34, 0.006), MZ(0.07, 0.30, 0, -0.55)], [box(0.03, 0.30, 0.006), MZ(-0.06, 0.46, 0.01, 0.6, 1.2)]]);
const GEO_TE = mergeGeo([...Array.from({ length: 8 }, (_, i) => [elipG(0.017, 0.025, 0.015, 6, 4), MZ((i % 2 ? 1 : -1) * 0.013, 0.86 + i * 0.022, 0, (i % 2 ? -1 : 1) * 0.35)]), [elipG(0.012, 0.024, 0.012, 6, 4), MZ(0, 1.05, 0)]]);
const ZZ = [[0, 0.70], [0.04, 0.75], [-0.035, 0.80], [0.04, 0.85], [-0.03, 0.90], [0.035, 0.95], [0, 1.0]];
const GEO_J = mergeGeo([[cil(0.005, 0.008, 0.72, 6), MZ(0, 0.36, 0, 0.05)], [box(0.016, 0.44, 0.005), MZ(0.10, 0.30, 0, -0.8)], [box(0.016, 0.42, 0.005), MZ(-0.10, 0.36, 0.01, 0.85, 1.0)], [box(0.014, 0.36, 0.005), MZ(0.05, 0.52, -0.02, -0.55, 2.1)],
  ...ZZ.slice(1).map((p, i) => { const a = ZZ[i], dx = p[0] - a[0], dy = p[1] - a[1]; return [cil(0.0035, 0.0035, Math.hypot(dx, dy), 5), MZ((a[0] + p[0]) / 2, (a[1] + p[1]) / 2, 0, -Math.atan2(dx, dy))]; })]);
const GEO_JE = mergeGeo(ZZ.slice(1).map(([x, y]) => [esfera(0.017, 6, 5), MZ(x + (x >= 0 ? 0.016 : -0.016), y, 0)]));
const COR = { tB: ['#6f9a3a', '#c8a24a'], tE: ['#a8c050', '#e8b844'], jB: ['#3c6450', '#50664a'], jE: '#3a2848' };
const PL_T = [], PL_J = [];
for (let ix = -20; ix <= 20; ix++) for (let iz = -16; iz <= 5; iz++) { const s = ix * 31 + iz * 7 + 500;
  PL_T.push([CX + ix * 0.34 + (rnd(s) - 0.5) * 0.1, iz * 0.5 + (rnd(s + 1) - 0.5) * 0.08, 0.86 + 0.24 * rnd(s + 2), rnd(s + 3) * 6.28]);
  if (rnd(s + 4) < 0.24) PL_J.push([CX + ix * 0.34 + 0.17 + (rnd(s + 5) - 0.5) * 0.08, iz * 0.5 + 0.25 + (rnd(s + 6) - 0.5) * 0.06, 0.95 + 0.2 * rnd(s + 7), rnd(s + 8) * 6.28]); }
function mkInst(geo, cor, n) { const m = new THREE.InstancedMesh(geo, toon(cor), n); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m);
  const o = new THREE.InstancedMesh(infla(geo, 0.0045), inkMat, n); o.instanceMatrix = m.instanceMatrix; scene.add(o); m.userData.ink = o; m.frustumCulled = o.frustumCulled = false;
  for (let i = 0; i < n; i++) m.setColorAt(i, new THREE.Color().setScalar(0.88 + 0.24 * rnd(i * 3.7))); m.visible = o.visible = false; return m; }
const T_B = mkInst(GEO_T, COR.tB[0], PL_T.length), T_E = mkInst(GEO_TE, COR.tE[0], PL_T.length), J_B = mkInst(GEO_J, COR.jB[0], PL_J.length), J_E = mkInst(GEO_JE, COR.jE, PL_J.length);
const _mI = new THREE.Matrix4(), _mH = new THREE.Matrix4(), _mS = new THREE.Matrix4(), _q4 = new THREE.Quaternion(), _vS = new THREE.Vector3(), _vP = new THREE.Vector3(), _eY = new THREE.Euler();
let _campo = null;   // estado do campo neste quadro (AUDIT: trigo e joio distinguíveis)
// gT, gJ = altura (0..1) do trigo e do joio; mad = 0..1 (maduro: o trigo doura, o joio continua escuro). A espiga e os grãos só aparecem a partir de g ≈ 0,5
function campo(gT, gJ, mad = 0, livre = null) {   // livre = [[x0, x1, z0], …]: a TRILHA na frente de quem está de perto (nenhum pé na frente da mão: v100 rev)
  const fora = (x, z) => livre && livre.some(([x0, x1, z0]) => x > x0 && x < x1 && z > z0);
  for (const [m, L, g, yc] of [[T_B, PL_T, gT, 0], [T_E, PL_T, gT, 0.95], [J_B, PL_J, gJ, 0], [J_E, PL_J, gJ, 0.85]]) {
    m.visible = m.userData.ink.visible = g > 0.005; if (!m.visible) continue;
    const kh = yc ? sm((g - 0.5) / 0.3) : 1;
    L.forEach(([x, z, h, r], i) => { if (fora(x, z)) { _mI.makeScale(0, 0, 0); m.setMatrixAt(i, _mI); return; } _q4.setFromEuler(_eY.set(0, r, 0)); _mI.compose(_vP.set(x, 0.03, z), _q4, _vS.set(0.7 + 0.3 * g, Math.max(0.02, g) * h, 0.7 + 0.3 * g));
      if (yc) { if (kh < 0.01) _mI.makeScale(0, 0, 0); else { _mH.makeTranslation(0, yc, 0).multiply(_mS.makeScale(kh, kh, kh)); _mH.multiply(_mS.makeTranslation(0, -yc, 0)); _mI.multiply(_mH); } }
      m.setMatrixAt(i, _mI); });
    m.instanceMatrix.needsUpdate = true; }
  T_B.material.color.set(mixc(COR.tB[0], COR.tB[1], mad)); T_E.material.color.set(mixc(COR.tE[0], COR.tE[1], mad)); J_B.material.color.set(mixc(COR.jB[0], COR.jB[1], mad));
  _campo = { gT, gJ, mad, livre, fora, cabT: T_E.material.color.getHex(), cabJ: J_E.material.color.getHex(), espiga: sm((gT - 0.5) / 0.3), graos: sm((gJ - 0.5) / 0.3) }; }
// um ESPÉCIME avulso (para os closes): a mesma geometria do campo, com contorno
function especime(tipo) { const G = new THREE.Group(); scene.add(G); const J = tipo === 'J';
  const b = new THREE.Mesh(J ? GEO_J : GEO_T, toon(J ? COR.jB[0] : COR.tB[0])), e = new THREE.Mesh(J ? GEO_JE : GEO_TE, toon(J ? COR.jE : COR.tE[0]));
  for (const m of [b, e]) { G.add(m); contornoInfla(m, 0.005); } G.visible = false; G.userData = { b, e, tipo }; return G; }
const JOIO_X = especime('J'), TRIGO_X = especime('T'), JOIO_X2 = especime('J'), TRIGO_X2 = especime('T');
// as SEMENTES (douradas = trigo; roxo-escuras = joio): saem da mão e caem nos sulcos
const SEMS = Array.from({ length: 48 }, (_, i) => { const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.024, 0), toon("#e8c860")), 0, -9, 0, 0.008); m.visible = false; return m; });
let _si = 0, _sems = [];
// a casa do DONO (de noite: a janela acesa se apaga em "dorme") e o celeiro
const CD = [CX - 12.5, -19.5];   // fora da terra arada (z −17)
casa(CD[0], CD[1], 4.4, 2.9, 3.6, '#e8d4ac');
add(scene, new THREE.Mesh(box(1.0, 2.0, 0.05), new THREE.MeshBasicMaterial({ color: '#3a2418' })), CD[0] - 1.1, 1.0, CD[1] + 1.82, 0);
const JANELA = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.5), new THREE.MeshBasicMaterial({ color: '#ffcf70', fog: false })), CD[0] + 0.9, 1.75, CD[1] + 1.83, 0);
const CB = [CX + 30, -3.0];   // o CELEIRO: tábuas, telhado de duas águas, o vão largo da porta com os FEIXES de trigo dourado dentro
const tabuas = textura('#a8784a', g => { for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? 'rgba(90,50,20,.22)' : 'rgba(255,230,190,.10)'; g.fillRect(i * 51, 0, 49, 512); g.fillStyle = 'rgba(60,30,10,.5)'; g.fillRect(i * 51 + 48, 0, 3, 512); } }, 2);
{ add(scene, new THREE.Mesh(box(6.0, 3.0, 4.4), toon('#ffffff', { map: tabuas })), CB[0], 1.5, CB[1], 0.04);
  const tel = toon('#9a4a32'); for (const s of [-1, 1]) { const r = add(scene, new THREE.Mesh(box(3.6, 0.14, 4.9), tel), CB[0] + s * 1.5, 3.62, CB[1], 0.03); r.rotation.z = -s * 0.42; }
  const fr = new THREE.Shape(); fr.moveTo(-3.0, 0); fr.lineTo(3.0, 0); fr.lineTo(0, 1.3); fr.closePath();
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(new THREE.ShapeGeometry(fr), toon('#ffffff', { map: tabuas, side: THREE.DoubleSide })), CB[0], 3.0, CB[1] + s * 2.2, 0);
  add(scene, new THREE.Mesh(box(2.1, 2.5, 0.05), new THREE.MeshBasicMaterial({ color: '#2e1c10' })), CB[0] + 0.7, 1.25, CB[1] + 2.21, 0); }
// o FEIXE 3D (amarrado no meio com a corda): 'T' = trigo dourado, espigas cheias; 'J' = joio escuro, grãos roxos ralos. A pega (a corda) fica na origem do grupo
function feixe(tipo) { const G = new THREE.Group(); scene.add(G); const J = tipo === 'J', c1 = J ? '#4a6c50' : '#d8b04a', c2 = J ? '#3a2848' : '#ecc254', n = J ? 11 : 14, parts = [], heads = [];
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + rnd(i) * 0.3, rt = J ? 0.085 : 0.095, T = V3(Math.cos(a) * rt, 0.42 + rnd(i * 3) * 0.05, Math.sin(a) * rt * 0.55), Bt = V3(Math.cos(a) * 0.065, -0.32, Math.sin(a) * 0.036), M0 = V3(Math.cos(a) * 0.03, 0, Math.sin(a) * 0.017);
    for (const [P, Q] of [[M0, T], [M0, Bt]]) { const d = Q.clone().sub(P); parts.push([cil(0.006, 0.006, d.length(), 5), new THREE.Matrix4().compose(P.clone().add(Q).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), d.normalize()), V3(1, 1, 1))]); }
    if (J) for (let j = 0; j < 3; j++) heads.push([esfera(0.017, 6, 5), MZ(T.x + (j % 2 ? 0.016 : -0.016), T.y - 0.02 - j * 0.045, T.z)]);
    else heads.push([elipG(0.019, 0.046, 0.017, 6, 4), MZ(T.x, T.y + 0.025, T.z, -Math.cos(a) * 0.2)]); }
  const b = new THREE.Mesh(mergeGeo(parts), toon(c1)), h = new THREE.Mesh(mergeGeo(heads), toon(c2)); G.add(b); G.add(h); contornoInfla(b, 0.004); contornoInfla(h, 0.004);
  add(G, new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.013, 6, 16), toon('#7a4a24')), 0, 0, 0, 0.006).rotation.x = Math.PI / 2;
  G.visible = false; return G; }
const FEIXE_T = feixe('T'), FEIXE_J = feixe('J');
const CELEIRO_F = [0, 1, 2, 3].map(i => { const f = feixe('T'); f.userData.p = V3(CB[0] + 0.05 + i * 0.42, 0.33, CB[1] + 2.32); return f; });   // os feixes já guardados, na porta do celeiro
const PILHA = [0, 1, 2].map(i => { const f = feixe('J'); return f; });   // o MONTE de feixes de joio deitados, na beira do campo (27)
const PILHA_P = V3(CX + 13.0, 0, -1.2);
// a FOGUEIRA pequena e DISTANTE (46 m), sem ninguém perto: três chamas emissivas e um fio de fumaça
const FOGO = new THREE.Group(); scene.add(FOGO); FOGO.position.set(CX + 15.5, 0, -46);
const CHAMAS = [[0, 1.0], [-0.22, 0.75], [0.24, 0.8]].map(([x, h]) => add(FOGO, new THREE.Mesh(new THREE.ConeGeometry(0.22, h, 10), new THREE.MeshBasicMaterial({ color: '#ff8a2a', fog: false })), x, h / 2, 0, 0));
add(FOGO, new THREE.Mesh(cil(0.5, 0.55, 0.12, 12), toon('#6a5040')), 0, 0.06, 0, 0.02);
FOGO.visible = false;
// a MOSTARDEIRA (16): tronco, galhos e a copa larga; cresce do chão (escala com a base fixa no chão: nada de fade)
const MT = [CX - 22.0, 0.6];
const TERRA_TX = textura('#b08860', g => { for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '210,170,120' : '90,60,34'},${.25 + rnd(i * 3) * .3})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 2 + rnd(i) * 6, 2 + rnd(i + 1) * 5, 0, 0, 7); g.fill(); } }, 1);
const ARV = new THREE.Group(); scene.add(ARV); ARV.position.set(MT[0], 0, MT[1]);
{ const tc = new THREE.Mesh(new THREE.CircleGeometry(0.9, 32), toon('#ffffff', { map: TERRA_TX.clone(), polygonOffset: true, polygonOffsetFactor: -2 })); tc.material.map.repeat.set(3, 3); tc.material.map.needsUpdate = true; tc.rotation.x = -Math.PI / 2; tc.position.set(MT[0], 0.025, MT[1]); scene.add(tc); }   // [v100 rev] a mesma terra da macro (15)
{ const casca = toon('#7a5a3a'), folha = [toon('#5f9a3c'), toon('#6aa646'), toon('#548c36')];
  add(ARV, new THREE.Mesh(cil(0.11, 0.2, 1.7, 10), casca), 0, 0.85, 0, 0.02);
  for (const [x, y, rz, L] of [[-0.35, 1.75, 0.7, 1.0], [0.38, 1.85, -0.75, 1.0], [0.05, 2.1, -0.1, 0.9]]) add(ARV, new THREE.Mesh(cil(0.05, 0.08, L, 8), casca), x, y, 0, 0.015).rotation.z = rz;
  for (const [x, y, r, i] of [[0, 2.85, 0.95, 0], [-0.95, 2.45, 0.7, 1], [0.95, 2.5, 0.72, 2], [-0.5, 3.3, 0.62, 2], [0.55, 3.35, 0.6, 0], [0, 3.7, 0.5, 1]]) add(ARV, new THREE.Mesh(esfera(r, 16, 12), folha[i]), x, y, 0, 0.03).scale.set(1.15, 0.85, 1); }
ARV.visible = false;
const GALHOS = [V3(-0.95, 2.95, 0.55), V3(0.98, 3.0, 0.55), V3(0.0, 3.62, 0.48)];   // onde os pássaros pousam (no grupo, antes da escala)
// os PÁSSAROS (3), vistos de PERFIL (o lado do corpo virado para a câmera): corpo, cabeça, bico, rabo e asa que bate
const PASS = [0, 1, 2].map(i => { const G = new THREE.Group(); scene.add(G); const pena = toon(['#8a5a3a', '#6a4a8a', '#9a6a3a'][i]), barriga = toon('#f0dcb8');
  add(G, new THREE.Mesh(elipG(0.13, 0.075, 0.07), pena), 0, 0, 0, 0.012); add(G, new THREE.Mesh(elipG(0.08, 0.04, 0.05), barriga), 0.02, -0.03, 0.02, 0);
  add(G, new THREE.Mesh(esfera(0.055, 12, 10), pena), 0.13, 0.05, 0, 0.01);
  const bico = add(G, new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.06, 8), toon('#f0a830')), 0.2, 0.045, 0, 0.006); bico.rotation.z = -Math.PI / 2;
  add(G, new THREE.Mesh(esfera(0.011, 6, 5), new THREE.MeshBasicMaterial({ color: INK })), 0.15, 0.065, 0.045, 0);
  const rabo = add(G, new THREE.Mesh(box(0.12, 0.02, 0.05), pena), -0.17, 0.025, 0, 0.008); rabo.rotation.z = 0.35;
  const asa = new THREE.Group(); G.add(asa); asa.position.set(0.0, 0.03, 0.05); add(asa, new THREE.Mesh(elipG(0.1, 0.022, 0.06), toon(['#6a4228', '#4a3270', '#7a4e28'][i])), -0.04, 0, 0.02, 0.008);
  G.scale.setScalar(1.8); G.userData.asa = asa; G.visible = false; return G; });
// a MACRO da semente de mostarda (15): um torrão de terra escura com pedrinhas, longe de tudo (x = 600)
const SX = 600;
const SEM_M = add(scene, new THREE.Mesh(esfera(0.0028, 14, 10), toon('#f2dca0')), SX, 0.0318, 0, 0);   /* sem contorno: lê como grão, não como moeda */   // [v100 rev] 5,6 mm, clara, contorno fino: menor que as pedrinhas
const BROTO = new THREE.Group(); scene.add(BROTO); BROTO.position.set(SX, 0.033, 0);
const PEDRINHAS = [];
{ const tm = add(scene, new THREE.Mesh(box(1.2, 0.06, 1.2), toon('#ffffff', { map: TERRA_TX.clone() })), SX, 0, 0, 0); tm.material.map.repeat.set(40, 40); tm.material.map.needsUpdate = true;
  for (let i = 0; i < 16; i++) { const a = i / 16 * 6.28 + rnd(i * 5.1) * 0.3, r = 0.013 + rnd(i * 2.3) * 0.022, rr = 0.0034 + rnd(i) * 0.0018; if (-0.85 * Math.cos(a) + 0.52 * Math.sin(a) * 0.8 > 0.72) continue; PEDRINHAS.push(rr);   /* nenhuma pedrinha em cima da folha */ add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(rr, 0), toon(['#9a7a58', '#7a5c40', '#b89a78'][i % 3])), SX + Math.cos(a) * r, 0.03, Math.sin(a) * r * 0.8 - 0.005, 0.0007); }
  // a FOLHA de trigo caída ao lado (verde, nervura clara): a régua de escala da semente
  const fs = new THREE.Shape(); fs.moveTo(0, 0); fs.quadraticCurveTo(-0.06, 0.0045, -0.14, 0.0035); fs.lineTo(-0.14, -0.0035); fs.quadraticCurveTo(-0.06, -0.0045, 0, 0);   // a PONTA afilada na origem
  const fol = new THREE.Mesh(new THREE.ShapeGeometry(fs, 16), toon('#7aa040', { side: THREE.DoubleSide })); fol.rotation.set(-Math.PI / 2, 0, 0.55); fol.position.set(SX + 0.0035, 0.0312, 0.0035); scene.add(fol);   // a ponta da folha encosta na semente, o resto desce para a esquerda
  const nerv = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.0006), new THREE.MeshBasicMaterial({ color: '#d8e8a0', side: THREE.DoubleSide })); nerv.position.set(-0.07, 0, 0.0002); fol.add(nerv);
  const fo2 = new THREE.Mesh(new THREE.ShapeGeometry(fs, 16), new THREE.MeshBasicMaterial({ color: INK, side: THREE.DoubleSide })); fo2.scale.set(1.02, 1.4, 1); fo2.position.set(0.001, 0, -0.0002); fol.add(fo2);
  add(BROTO, new THREE.Mesh(cil(0.0006, 0.0008, 0.009, 6), toon('#7ab84a')), 0, 0.0045, 0, 0.0003);
  for (const s of [-1, 1]) add(BROTO, new THREE.Mesh(elipG(0.0028, 0.001, 0.0017), toon('#8ac85a')), s * 0.0024, 0.0095, 0, 0.0003); }
BROTO.visible = false;
// as duas coisas da "duas" (14): a TROUXINHA de sementes e a TIGELINHA de massa, numa pedra chata ao lado de Jesus
const PEDRA14 = new THREE.Group(); scene.add(PEDRA14);
const TIGELA = new THREE.Group();
// [v100 rev] o SAQUINHO de pano (desenho 2D de toon2.desenhaSaco, já aprovado: corpo torto, dobras, boca franzida e amarrada com cordão; k = 0,45: nada de moeda na boca)
const SACO14 = mkAdereco(300, 270, g => desenhaSaco(g, 150, 22, 1, 0.45, 'apoiado'), 0.00095);
{ add(PEDRA14, new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.52, 0.30, 9), pedraMat[2]), 0, 0.15, 0, 0.025);
  PEDRA14.add(TIGELA); add(TIGELA, new THREE.Mesh(new THREE.LatheGeometry([[0.05, 0], [0.1, 0.015], [0.125, 0.08], [0.115, 0.08], [0.09, 0.02], [0, 0.02]].map(([x, y]) => new THREE.Vector2(x, y)), 20), toon('#b8743a', { side: THREE.DoubleSide })), 0, 0, 0, 0.008);
  add(TIGELA, new THREE.Mesh(elipG(0.105, 0.06, 0.105), toon('#f0dcae')), 0, 0.075, 0, 0.008);
  TIGELA.position.set(0.2, 0.30, 0.06); }
PEDRA14.visible = false;
// ═════════ [108] LUGARES NOVOS (distantes no mundo: um chão nunca invade o outro) e ADEREÇOS 3D (nenhum recurso novo de desenho de personagem: regra 191) ═════════
const PH = 2000, MW = 1200;
// ——— MONTE (x = 0, de 099): a ESTRADA de terra onde o fiel fica (e anda em "futuro"), a FORTALEZA ao longe ("poderes") e o MURINHO velho de pedra que DESABA no fim ———
estrada(MX - 70, MX + 70, 0.55, 2.4);
cidade(MX - 62, -74, 1.0, 30, true);   // [rev 1] a fortaleza bem à esquerda e longe: nenhuma torre/quina atrás das cabeças na estrada (regra 109)
const MURINHO = V3(MX + 1.9, 0, -1.6), MURINHO_H = 0.9;
const PEDRAS_M = [];   // as pedras de cima do murinho (caem em "desaba", sem ninguém perto)
{ const m = add(scene, new THREE.Mesh(box(1.6, MURINHO_H, 0.45), toon('#ffffff', { map: blocoTx('#b8a07a', 1) })), MURINHO.x, MURINHO_H / 2, MURINHO.z, 0.03); OBST.push({ m, o: 'murinho' });
  for (let i = 0; i < 4; i++) { const p = add(scene, new THREE.Mesh(box(0.34, 0.26, 0.38), pedraMat[i % 4]), 0, 0, 0, 0.02); p.userData.P0 = V3(MURINHO.x - 0.57 + i * 0.38, MURINHO_H + 0.13, MURINHO.z); p.userData.r0 = (rnd(i * 4.1) - 0.5) * 0.3; PEDRAS_M.push(p); } }
// as pedras no lugar (y0) ou caindo desde t0: cada uma cai com um pequeno atraso, gira e PARA no chão (nada parado no ar: regra 112); para fora (z +) e para a direita
function pedrasMurinho(t, t0 = 1e9) { PEDRAS_M.forEach((p, i) => { const P = p.userData.P0, a = t - t0 - i * 0.11;
  if (a <= 0) { p.position.copy(P); p.rotation.set(0, p.userData.r0, 0); return; }
  const tq = Math.sqrt((P.y - 0.13) / 4.9), k = Math.min(1, a / tq), y = Math.max(0.13, P.y - 4.9 * a * a);
  p.position.set(P.x + 0.35 * k * (i % 2 ? 1 : 0.6), y, P.z + 0.55 * k + 0.1 * i * k); p.rotation.set(1.2 * k * (i % 2 ? 1 : -1), p.userData.r0 + 0.6 * k, 0.9 * k); }); }
// ——— a TEMPESTADE que passa (tribulação): uma nuvem CINZA-AZULADA escura com contorno e a CHUVA em risquinhos embaixo; sempre longe das pessoas (no céu) ———
const TEMP = new THREE.Group(); scene.add(TEMP); TEMP.visible = false;
{ const m1 = toon('#5c6684', { emissive: new THREE.Color('#2a3050'), emissiveIntensity: 0.35, fog: false }), m2 = toon('#4c5474', { emissive: new THREE.Color('#222842'), emissiveIntensity: 0.35, fog: false });
  [[0, 0, 3.2], [-3.4, -0.6, 2.4], [3.5, -0.5, 2.6], [-1.6, 1.4, 2.3], [1.8, 1.3, 2.2], [-5.6, -1.0, 1.6], [5.8, -1.1, 1.7]].forEach(([x, y, r], i) => add(TEMP, new THREE.Mesh(esfera(r, 16, 12), i % 2 ? m1 : m2), x, y, 0, 0.12).scale.set(1.25, 0.7, 0.8)); }
const CHUVA = Array.from({ length: 26 }, (_, i) => { const m = new THREE.Mesh(cil(0.045, 0.045, 1.5, 5), new THREE.MeshBasicMaterial({ color: '#a8bce0', fog: false })); TEMP.add(m); m.userData.x0 = (rnd(i * 3.1) - 0.5) * 11; m.userData.ph = rnd(i * 7.7); m.rotation.z = 0.18; return m; });
// a nuvem no ponto P (mundo), escala s, virada para a câmera; a chuva cai em ciclo (função PURA de t)
function tempestade(P, t, s = 1, chuva = 1) { TEMP.visible = true; TEMP.position.copy(P); TEMP.scale.setScalar(s); TEMP.rotation.set(0, yawDe(TEMP), 0);
  CHUVA.forEach(m => { const f = (t * 1.1 + m.userData.ph) % 1; m.visible = chuva > 0.5; m.position.set(m.userData.x0 + 0.27 * f * 3, -1.4 - f * 3.2, 0.4); }); TEMP.updateMatrixWorld(true); }
// ——— a MURALHA (x = 1200: "espada" e "nudez" sem arma nem corpo): a muralha alta com torres e o PORTÃO de madeira FECHADO; terra batida, morros ao fundo ———
{ add(scene, new THREE.Mesh(box(80, 0.06, 80), toon('#ffffff', { map: terraTx('#cfb27e', 14) })), MW, 0, -10, 0);
  { const n0 = scene.children.length; cidade(MW, -4.0, 1.3, 46, false);   // [rev 1] sem as casas atrás do muro (nenhuma quina atrás da cabeça em 23)
  scene.children.slice(n0).forEach(m => { if (m.isMesh && m.material.isMeshBasicMaterial && !m.material.map) m.visible = false; }); }   // o vão escuro da cidade fica ATRÁS do portão de madeira: não é desenhado (nem conta como vão)
  morros(MW, -95, 6, 170);
  const tab = textura('#7a4e2a', g => { for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? 'rgba(60,30,12,.25)' : 'rgba(255,220,170,.08)'; g.fillRect(i * 57, 0, 55, 512); g.fillStyle = 'rgba(40,20,8,.6)'; g.fillRect(i * 57 + 53, 0, 4, 512); } }, 1);
  const zP = -4.0 + 0.72 * 1.3 + 0.07, mad = toon('#ffffff', { map: tab });
  add(scene, new THREE.Mesh(box(2.6, 2.99, 0.08), mad), MW, 1.495, zP, 0.02);
  add(scene, new THREE.Mesh(new THREE.CircleGeometry(1.3, 24, 0, Math.PI), mad), MW, 2.99, zP + 0.041, 0);
  const ferro = toon('#3a3434'); for (const y of [0.28, 2.66]) add(scene, new THREE.Mesh(box(2.62, 0.12, 0.1), ferro), MW, y, zP + 0.02, 0.012);   // [rev 1] as faixas de ferro na canela e ACIMA da cabeça (nunca cruzando olhos/tronco: regra 70)
  add(scene, new THREE.Mesh(cil(0.07, 0.07, 0.06, 10), ferro), MW - 0.45, 1.3, zP + 0.07, 0.01).rotation.x = Math.PI / 2; }
const MURALHA_A = [[MW - 4.2 * 1.3, -4.0 + 0.26, 3.38, 7.8, 3.38], [MW + 4.2 * 1.3, -4.0 + 0.26, 3.38, 7.8, 3.38]];   // as TORRES (arestas verticais: regra 109)
// ——— o PENHASCO (x = 2000: "perigo", "altura" e "profundidade"): a parede de ROCHA alta, a BEIRADA estreita onde o fiel fica e o VALE lá embaixo (18 m), com um rio ———
{ // [rev 1] ROCHA (não madeira): pedras irregulares com junta escura e um realce claro; nenhum risco comprido vertical
  // [rev 2] a pedra EMENDÁVEL (cada pedra desenhada também deslocada ±512: nenhuma costura no ladrilho) e com UV em METROS por face (uvMundo): pedras do mesmo tamanho em toda face,
  //   nada esticado (lia taco de madeira)
  const rochaTx = () => textura('#b4a080', g => { for (let i = 0; i < 70; i++) { const cx = rnd(i * 7.3) * 512, cy = rnd(i * 13.1) * 512, R = 26 + rnd(i * 3.7) * 34, n = 6 + (i % 3);
      for (const ox of [-512, 0, 512]) for (const oy of [-512, 0, 512]) { if (cx + ox < -100 || cx + ox > 612 || cy + oy < -100 || cy + oy > 612) continue;
        g.beginPath(); for (let k = 0; k < n; k++) { const a = k / n * 6.283 + rnd(i + k) * 0.5, rr = R * (0.7 + 0.3 * rnd(i * 5 + k)); const x = cx + ox + Math.cos(a) * rr, y = cy + oy + Math.sin(a) * rr * 0.8; k ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath();
        g.fillStyle = ['#cdb898', '#c2ac8c', '#d8c4a4', '#bca688'][i % 4]; g.fill(); g.lineWidth = 5; g.strokeStyle = 'rgba(58,44,32,.75)'; g.stroke();
        g.beginPath(); g.arc(cx + ox - R * 0.2, cy + oy - R * 0.25, R * 0.45, 3.6, 5.2); g.lineWidth = 4; g.strokeStyle = 'rgba(236,222,196,.45)'; g.stroke(); } } }, 1);
  const uvMundo = (geo, lado) => { const p = geo.parameters, uv = geo.attributes.uv, dims = [[p.depth, p.height], [p.depth, p.height], [p.width, p.depth], [p.width, p.depth], [p.width, p.height], [p.width, p.height]];
    for (let f = 0; f < 6; f++) for (let v = 0; v < 4; v++) { const i = f * 4 + v; uv.setXY(i, uv.getX(i) * dims[f][0] / lado, uv.getY(i) * dims[f][1] / lado); } uv.needsUpdate = true; return geo; };
  const pedra = (w, h, d) => uvMundo(box(w, h, d), 2.4);
  // [rev 2] o PENHASCO é o alto de um ROCHEDO: o fiel em cima, na BEIRA (z 1,3), terra batida atrás até o horizonte e a face de pedra caindo 26 m até o vale. Sem parede subindo
  //   atrás dele (lia prateleira de madeira) e sem beirada solta (a linha de trás dela encostava na cabeça)
  const rochedo = add(scene, new THREE.Mesh(pedra(400, 28, 100), toon('#ffffff', { map: rochaTx() })), PH, -14.02, 1.3 - 50, 0.05);   // comprido: as pontas ficam longe de toda vista
  add(scene, new THREE.Mesh(uvMundo(box(400, 0.1, 100), 5.7), toon('#ffffff', { map: terraTx('#b8a46a', 1) })), PH, -0.05, 1.3 - 50 - 0.01, 0);   // [rev 3] UV em metros: grão redondo, sem esticar (não lê palha)
  // [rev 1] o VALE fundo (26 m abaixo): campos em retalhos, um RIO paralelo à parede (atravessa as duas vistas de lado) e muitas árvores pequenas — a escala que lê "profundidade"
  // [rev 3] campos em RETALHOS SUAVES (manchas de borda esfumada, emendáveis ±512): nenhuma linha reta nem divisa dura (regra 107)
  const campos = textura('#7a9a52', g => { for (let i = 0; i < 46; i++) { const cx = rnd(i * 7) * 512, cy = rnd(i * 13) * 512, rx = 40 + rnd(i) * 70, ry = 30 + rnd(i * 3) * 50, c = ['138,170,90', '106,138,68', '160,168,90', '124,156,76', '176,168,104'][i % 5];
      for (const ox of [-512, 0, 512]) for (const oy of [-512, 0, 512]) { const gr = g.createRadialGradient(cx + ox, cy + oy, 0, cx + ox, cy + oy, 1); g.save(); g.translate(cx + ox, cy + oy); g.scale(rx, ry); g.translate(-(cx + ox), -(cy + oy));
        gr.addColorStop(0, `rgba(${c},.9)`); gr.addColorStop(0.55, `rgba(${c},.6)`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.beginPath(); g.arc(cx + ox, cy + oy, 1, 0, 7); g.fill(); g.restore(); } } }, 10);
  add(scene, new THREE.Mesh(box(300, 0.1, 300), toon('#ffffff', { map: campos })), PH, -26, 60, 0);
  const rio = new THREE.Mesh(new THREE.PlaneGeometry(300, 5.5), toon('#ffffff', { map: textura('#4a96d8', g => { for (let i = 0; i < 160; i++) { g.strokeStyle = `rgba(230,245,255,${.25 + rnd(i) * .3})`; g.lineWidth = 3; const x = rnd(i * 7) * 512, y = rnd(i * 13) * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 26, y); g.stroke(); } }, 20), polygonOffset: true, polygonOffsetFactor: -2 }));
  rio.rotation.x = -Math.PI / 2; rio.position.set(PH, -25.93, 15); scene.add(rio);
  for (let i = 0; i < 70; i++) { const x = PH + (rnd(i * 3.3) - 0.5) * 140, z = 4 + rnd(i * 5.1) * 46; if (Math.abs(z - 15) < 4) continue; add(scene, new THREE.Mesh(esfera(1.2 + rnd(i) * 0.9, 10, 8), toon(['#4f7a34', '#5f8a3c', '#3f6a2c'][i % 3])), x, -25.2, z, 0.05); }
  }   // [rev 2] sem as paredes soltas do outro lado (liam caixas altas atrás da cabeça no 25a)
const BEIRA_Y = 0;
// ——— a TIGELA VAZIA da fome (barro, o fundo escuro e vazio virado para a câmera; nada dentro) ———
const TIG = new THREE.Group(); scene.add(TIG); TIG.visible = false;
{ const perfil = [[0.08, 0], [0.16, 0.014], [0.21, 0.07], [0.225, 0.13], [0.205, 0.13], [0.19, 0.075], [0.15, 0.03], [0, 0.03]].map(([x, y]) => new THREE.Vector2(x, y));
  add(TIG, new THREE.Mesh(new THREE.LatheGeometry(perfil, 28), toon('#c0743a', { side: THREE.DoubleSide })), 0, 0, 0, 0.012);
  // [rev 1] o VAZIO: a boca inteira coberta por um disco de barro CLARO com sombra suave (nada de caldo escuro; nada atrás aparece por dentro da tigela)
  const cv = canvas(256, 256), g = cv.getContext('2d'), gr = g.createRadialGradient(150, 150, 10, 128, 128, 128); gr.addColorStop(0, '#e8b27a'); gr.addColorStop(0.7, '#dca06a'); gr.addColorStop(1, '#b8743e');
  g.fillStyle = gr; g.beginPath(); g.arc(128, 128, 128, 0, 7); g.fill();
  const boca = add(TIG, new THREE.Mesh(new THREE.CircleGeometry(0.205, 32), new THREE.MeshBasicMaterial({ map: tex(cv), fog: false })), 0, 0.118, 0, 0); boca.rotation.x = -Math.PI / 2; TIG.userData.boca = boca; }
// a tigela pousada na PALMA (concha) da mão sd de k: o fundo na palma, a boca inclinada para a câmera (o vazio à vista)
function tigelaNaMao(k, sd) { const H = maoW(k, sd), P = noRaio(H, cam.position.distanceTo(H) - 0.1); TIG.visible = true; TIG.position.set(P.x, P.y + 0.02, P.z); TIG.rotation.set(0, yawDe(TIG), 0); TIG.rotateX(0.62); TIG.updateMatrixWorld(true); segura('tigela', k, sd, H, '#c0743a'); return P; }
// ——— a ESCRIVANINHA de Paulo (casa, x = −200), ALTA (0,92 m) e AO LADO dele (nada entre a câmera e o corpo: regra 196 — ele escreve DE PÉ): o PERGAMINHO aberto EM BRANCO
//     (nenhuma letra: regra 20) com os dois rolos, a PENA na mão direita, a LAMPARINA na ponta e o VASINHO com o broto ("nem morte nem vida": a chama se APAGA, a luz
//     CONTINUA e o broto CRESCE) ———
const PQ = [KX + 0.3, 0.6];                       // Paulo, de pé
const ESCR = V3(PQ[0] + 0.66, 0, PQ[1] + 0.27), ESCR_H = 0.92;
const PERG = new THREE.Group(); scene.add(PERG);  // o pergaminho: a folha creme e os dois rolos (o da DIREITA anda para fechar: "fecha a porta")
const PERG_W = 0.34, PERG_D = 0.34;   // [rev 1] maior (≥ 10% da tela no plano 19) e de lado: os rolos ao comprido (lê pergaminho, não pãozinho)
const FOLHA = new THREE.Mesh(new THREE.PlaneGeometry(1, PERG_D), toon('#f4e8c8', { side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 }));
const ROLO_E = new THREE.Mesh(cil(0.03, 0.03, PERG_D + 0.06, 16), toon('#e8d4a4')), ROLO_D = new THREE.Mesh(cil(0.03, 0.03, PERG_D + 0.06, 16), toon('#e8d4a4'));
const PUXA = [];   // os puxadores escuros nas pontas dos rolos (o desenho clássico do rolo)
const PENA = new THREE.Group(); scene.add(PENA); PENA.visible = false;
const LAMPA2 = new THREE.Group(); scene.add(LAMPA2);
// [rev 1] a CHAMA ondulada (gota com a ponta torta), duas camadas, sempre virada para a câmera
const chamaGeo = (w, h) => { const S = new THREE.Shape(); S.moveTo(0, 0); S.bezierCurveTo(w, 0, w * 1.1, h * 0.45, w * 0.35, h * 0.7); S.bezierCurveTo(w * 0.1, h * 0.82, w * 0.45, h * 0.92, w * 0.12, h);
  S.bezierCurveTo(-w * 0.5, h * 0.8, -w * 1.15, h * 0.45, -w * 0.9, h * 0.18); S.bezierCurveTo(-w * 0.7, 0, -w * 0.3, 0, 0, 0); return new THREE.ShapeGeometry(S, 16); };
const CHAMA2 = new THREE.Group();
{ const fora = new THREE.Mesh(chamaGeo(0.028, 0.085), new THREE.MeshBasicMaterial({ color: '#ff9a2a', fog: false, side: THREE.DoubleSide })), dentro = new THREE.Mesh(chamaGeo(0.014, 0.045), new THREE.MeshBasicMaterial({ color: '#ffe680', fog: false, side: THREE.DoubleSide }));
  const tinta = new THREE.Mesh(chamaGeo(0.034, 0.096), new THREE.MeshBasicMaterial({ color: INK, fog: false, side: THREE.DoubleSide })); tinta.position.set(0, -0.006, -0.002); dentro.position.set(0, 0.004, 0.002);
  CHAMA2.add(tinta); CHAMA2.add(fora); CHAMA2.add(dentro); }
// [rev 1] a LUZ DE DEUS no insert: um RAIO creme-claro que desce de FORA do quadro (de cima) sobre o broto — outra forma (faixa alongada) e outra cor (branco-creme) que a luz da lamparina (laranja, redonda)
const RAIO = (() => { const c = canvas(64, 512), g = c.getContext('2d'); for (let y = 0; y < 512; y++) { const a = 0.85 * Math.min(1, (512 - y) / 120) * Math.min(1, y / 40 + 0.4);
    const gr = g.createLinearGradient(0, 0, 64, 0); gr.addColorStop(0, 'rgba(255,250,232,0)'); gr.addColorStop(0.5, `rgba(255,250,232,${a})`); gr.addColorStop(1, 'rgba(255,250,232,0)'); g.fillStyle = gr; g.fillRect(0, y, 64, 1); }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 1.5), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  m.geometry.translate(0, 0.75, 0); m.visible = false; scene.add(m); return m; })();
function raioSobre(P, o) { RAIO.visible = o > 0.01; if (!RAIO.visible) return; RAIO.position.copy(P); RAIO.quaternion.copy(cam.quaternion); RAIO.rotateZ(0.22); RAIO.material.opacity = o; RAIO.updateMatrixWorld(true); }
const raioTopo = () => RAIO.localToWorld(V3(0, 1.5, 0));
const BROTO2 = new THREE.Group(); scene.add(BROTO2);
const TINT = V3(ESCR.x + 0.0, 0, ESCR.z + 0.19);
{ const mad = toon('#7a5434'); add(scene, new THREE.Mesh(box(0.74, 0.05, 0.5), mad), ESCR.x, ESCR_H - 0.025, ESCR.z, 0.015);
  for (const [dx, dz] of [[-0.32, -0.2], [0.32, -0.2], [-0.32, 0.2], [0.32, 0.2]]) add(scene, new THREE.Mesh(box(0.05, ESCR_H - 0.05, 0.05), mad), ESCR.x + dx, (ESCR_H - 0.05) / 2, ESCR.z + dz, 0.01);
  FOLHA.rotation.x = -Math.PI / 2; PERG.add(FOLHA); contorno(FOLHA, 0.004);
  for (const R0 of [ROLO_E, ROLO_D]) { R0.rotation.x = Math.PI / 2; PERG.add(R0); contorno(R0, 0.006); }
  for (const R0 of [ROLO_E, ROLO_D]) for (const s2 of [-1, 1]) { const p2 = new THREE.Mesh(esfera(0.022, 10, 8), toon('#6a4026')); p2.position.set(0, s2 * (PERG_D / 2 + 0.04), 0); R0.add(p2); PUXA.push(p2); }
  PERG.position.set(ESCR.x - 0.12, ESCR_H + 0.004, ESCR.z - 0.2); PERG.rotation.y = -Math.PI / 2;   // abre para +z (para a câmera): o rolo da FRENTE é o que anda
  // a pena: haste fina escura e a pluma clara (comprida, achatada), com contorno
  add(PENA, new THREE.Mesh(cil(0.004, 0.006, 0.2, 6), toon('#4a3020')), 0, 0.1, 0, 0.004);
  add(PENA, new THREE.Mesh(elipG(0.022, 0.09, 0.006, 12, 8), toon('#f2eee6')), 0.008, 0.17, 0, 0.005);
  // [rev 1] a LAMPARINA de barro clássica: corpo redondo baixo com o furo de óleo em cima, o BICO comprido para a direita (a chama sai da ponta) e a alça atrás
  const barro2 = toon('#b8743a'), perfL = [[0, 0], [0.045, 0.004], [0.07, 0.022], [0.066, 0.04], [0.03, 0.052], [0.022, 0.046], [0, 0.046]].map(([x, y]) => new THREE.Vector2(x, y));
  add(LAMPA2, new THREE.Mesh(new THREE.LatheGeometry(perfL, 22), barro2), 0, 0, 0, 0.006);
  add(LAMPA2, new THREE.Mesh(cil(0.012, 0.012, 0.004, 12), toon('#3a2214')), 0, 0.05, 0, 0);
  const bico = add(LAMPA2, new THREE.Mesh(cil(0.016, 0.026, 0.09, 12), barro2), 0.095, 0.03, 0, 0.006); bico.rotation.z = Math.PI / 2;
  add(LAMPA2, new THREE.Mesh(cil(0.017, 0.017, 0.012, 12), toon('#7a4a24')), 0.14, 0.036, 0, 0.004);
  const alca = add(LAMPA2, new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.007, 8, 14, Math.PI), barro2), -0.072, 0.03, 0, 0.004); alca.rotation.z = Math.PI / 2;
  CHAMA2.position.set(0.14, 0.04, 0); LAMPA2.add(CHAMA2); LAMPA2.position.set(ESCR.x + 0.12, ESCR_H, ESCR.z + 0.1);
  const vaso = [[0.05, 0], [0.065, 0.01], [0.07, 0.09], [0.075, 0.1], [0.062, 0.1], [0.058, 0.02], [0, 0.02]].map(([x, y]) => new THREE.Vector2(x, y));
  add(scene, new THREE.Mesh(new THREE.LatheGeometry(vaso, 20), toon('#c8663a', { side: THREE.DoubleSide })), ESCR.x + 0.27, ESCR_H, ESCR.z - 0.1, 0.008);
  add(scene, new THREE.Mesh(cil(0.058, 0.058, 0.01, 18), toon('#5a3a22')), ESCR.x + 0.27, ESCR_H + 0.09, ESCR.z - 0.1, 0);
  BROTO2.position.set(ESCR.x + 0.27, ESCR_H + 0.095, ESCR.z - 0.1);
  add(scene, new THREE.Mesh(cil(0.03, 0.036, 0.05, 14), toon('#3a2a3a')), TINT.x, ESCR_H + 0.025, TINT.z, 0.005);   // [rev 1] o TINTEIRO (a pena fica em pé nele quando ele não escreve)
  add(BROTO2, new THREE.Mesh(cil(0.006, 0.008, 0.1, 6), toon('#6aac3a')), 0, 0.05, 0, 0.004);
  for (const s of [-1, 1]) { const f = add(BROTO2, new THREE.Mesh(elipG(0.035, 0.012, 0.02), toon('#7cc04a')), s * 0.032, 0.1, 0, 0.004); f.rotation.z = s * 0.45; } }
// o pergaminho com a abertura a (1 = aberto, PERG_W entre os rolos; 0.12 = fechado, os rolos encostados); o rolo da direita é o que anda
function pergaminho(a) { const w = PERG_W * clamp(a, 0.18, 1); FOLHA.scale.set(w, 1, 1); FOLHA.position.set(w / 2, 0.002, 0); ROLO_E.position.set(0, 0.03, 0); ROLO_D.position.set(w, 0.03, 0); PERG.updateMatrixWorld(true); }
const roloD = () => ROLO_D.getWorldPosition(V3(0, 0, 0));
const chamaW2 = () => CHAMA2.getWorldPosition(V3(0, 0, 0));
// [128] o POBRE com a juta mais ESCURA ('#76604a', era '#a48a62'): o pão partilhado (lum ~155) precisa de ≥ 40 de diferença da roupa de quem o recebe (regra 55)
// ——— [108] ELENCO: PAULO (o manto vinho de 071/076/103), o FIEL (o de 098/103: túnica azul-acinzentada, barba curta), a VIZINHA idosa e o MOÇO (de 098: a "galera" de Roma
//     com o fiel), o POBRE de roupa simples REMENDADA ("nudez": D.saco, a juta com remendos de 018) e os dois ANJOS (silhuetas de luz, sem rosto e sem orelhas, de 099/104) ———
const ELENCO = {
  paulo: { pele: '#d9a87e', manto: '#7a2236', barra: '#e8b830', faixa: '#1e1a22', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  fiel: { pele: '#b07a52', manto: '#3f6a8a', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  vizinha: { pele: '#c8946c', manto: '#8a4a3a', barra: '#e0c890', faixa: '#c8a060', cabelo: '#9a9488', estilo: 'longo', capuz: '#e2d4b4', rugas: true },
  moco: { pele: '#8a5a3a', manto: '#5a7a4a', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#1e1612', estilo: 'curto', turbante: '#e8dcc0' },
  pobre: { pele: '#c8946c', manto: '#76604a', faixa: '#6a5034', cabelo: '#8a8478', estilo: 'curto', barba: '#a8a294', rugas: true, saco: true },
  // [118] o POVO de Paulo: dois figurantes comuns na mesma família de traço e roupa (o ANCIÃO de cabelo e barba grisalhos, SEM capuz: com capuz castanho, cinza ou creme a borda do feixe na linha dos ombros saía MARROM, CINZA ou CARAMELO; sem ele o rosto se acende como o do fiel — o desenho do pobre de 108 sem a juta
  //   remendada — e a MULHER de véu, o desenho da vizinha de 098/108 mais moça e sem rugas); nenhum adereço religioso ou étnico (nada de estereótipo)
  povo1: { pele: '#c08a62', manto: '#6a5a86', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#8a8478', estilo: 'curto', barba: '#8f8a80' },
  povo2: { pele: '#a87250', manto: '#4a7a7a', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#2a1d16', estilo: 'longo', capuz: '#d8c8e0' },
  // [137] (os cartões da 137, sem uso aqui: a AUDIT e os testes herdados os conhecem) o SÁBIO (ancião sereno: cabelo e barba BRANCOS, o manto azul-ardósia), o HOMEM do rancor, o VIZINHO (turbante claro) e o CALUNIADOR (sem barba) — os quatro na
  //   MESMA faixa de pele (nenhuma cor marca quem erra); nenhum adereço religioso ou étnico
  sabio: { pele: '#d4a27a', manto: '#3f5a7a', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#e4e0d8', estilo: 'curto', barba: '#e4e0d8', rugas: true },
  homem: { pele: '#c08a62', manto: '#8a5a3a', barra: '#e8d8b0', faixa: '#5a4a3a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  vizinho: { pele: '#bc8660', manto: '#3f7a6a', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#2a1d16', estilo: 'curto', turbante: '#e8dcc0' },
  falador: { pele: '#c4906a', manto: '#7a6a8a', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#3a2a1e', estilo: 'curto' },
  // [139] PEDRO e JESUS (os cartões de 124/129/134, aprovados: o Pedro de 035/044/077/111), o REI (o cartão com COROA de 126: o único coroado, regra 179; manto púrpura,
  //   barra dourada, capa azul-escura), o SERVO (túnica parda), o COLEGA (turbante claro, túnica verde), o GUARDA (o de capacete de 096/126, SEM arma) e os dois SERVOS
  //   que contam ao rei (s1 de barba grisalha, s2 de véu) — todos na MESMA faixa de pele (P4: nenhuma cor marca quem erra); nenhum adereço religioso ou étnico
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  rei: { pele: '#d4a27a', manto: '#6a2a7a', barra: '#e8c060', faixa: '#e8c060', capa: '#2a3a6a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', coroa: '#f2c230' },
  servo: { pele: '#c99a72', manto: '#8a5a3a', barra: '#e8d8b0', faixa: '#5a4a3a', cabelo: '#2a1d16', estilo: 'curto' },
  colega: { pele: '#c8946c', manto: '#4a7a4a', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#2a1d16', estilo: 'curto', turbante: '#e8dcc0' },
  guarda: { pele: '#d0a07a', manto: '#6a3a6a', barra: '#c99a4a', capacete: '#d0a24e', cabelo: '#3a2418', estilo: 'curto' },
  s1: { pele: '#c4906a', manto: '#6a5a86', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#8a8478', estilo: 'curto', barba: '#8f8a80' },
  s2: { pele: '#c8946c', manto: '#4a7a7a', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#2a1d16', estilo: 'longo', capuz: '#d8c8e0' },
  anjo1: { luz: true, luzHalo: false, luzContorno: '#b8862a', pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },   // [rev 1] o anjo aprovado de 092 (luz branca, contorno dourado) + asas de pena
  anjo2: { luz: true, luzHalo: false, luzContorno: '#b8862a', pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },
};
const DISC = [];
const HD = { jesus: 2.4, pedro: 2.4, rei: 2.4, servo: 2.4, colega: 2.4, guarda: 2.0, s1: 2.0, s2: 2.0, sabio: 2.4, homem: 2.4, vizinho: 2.4, falador: 2.4, paulo: 2.4, fiel: 2.4, vizinha: 2.0, moco: 2.0, pobre: 2.0, povo1: 2.4, povo2: 2.0, anjo1: 1.4, anjo2: 1.4 };
// [regras 109/120] as quinas verticais das casas da rua de Roma (a praça de 099) e as TORRES da muralha entram na AUDIT da aresta sobre a cabeça
const CASAS_A = [...CASAS_P, ...MURALHA_A, [PORTA_J[0], PORTA_J[1] + 0.03, 0.9, 2.1, 0.05]];   // [rev 1] + o BATENTE da porta da rua de Roma (o vão escuro: aresta vertical, regra 109)
// ═════════ [139] o SALÃO DO PALÁCIO (de 122-isaias22-chave/partes/p_lugares122.js, APROVADO, copiado sem mudança de desenho; x = SL = −1400, longe de todos os
//   lugares da 104/137: um chão nunca invade o outro) — o salão do trono de 100-ester / 101-reis3-salomao: piso de lajes, parede de pedra clara, cortinas roxas com
//   barra dourada, o TRONO de ouro a três quartos no estrado baixo, as colunas, a GRANDE PORTA com as duas folhas (aqui sempre FECHADAS: nada abre sem mão, regra 16);
//   o teto fechado (nada de céu dentro do salão: regra 89). Saíram (não existem nesta história): a estaca, a chave, o manto do cargo e a bancada baixa de Sobna.
//   [139] a MESA do rei = a ESCRIVANINHA de 108 (a mesma tábua 0,74 × 0,5 m e os quatro pés, 0,92 m: a mão de quem está de pé pousa no ROLO à altura do peito), à direita
//   do rei; o ROLO (PERG de 108, em branco) é posto nela nos planos do palácio ===
const SL = -1400;
const COLUNAS139 = [];
const FAIXAS139 = [];   // [rev] as réguas das faixas da cortina (A13)
function coluna3(x, z, h = 5.6, r = 0.32, cor = '#f2e8d4') { const m = toon(cor), G = new THREE.Group(); scene.add(G);
  add(G, new THREE.Mesh(cil(r, r * 1.08, h, 18), m), x, h / 2, z, 0.03);
  add(G, new THREE.Mesh(box(r * 2.8, 0.22, r * 2.8), toon('#e2d2b0')), x, 0.11, z, 0.02);
  add(G, new THREE.Mesh(box(r * 2.8, 0.26, r * 2.8), toon('#e2d2b0')), x, h - 0.13, z, 0.02);
  COLUNAS139.push({ g: G, A: V3(x, 0, z), B: V3(x, h, z), r: r * 1.4 }); return G; }
const TRONO = V3(SL + 3.5, 0, -2.75);
const TRONO_G = new THREE.Group(); scene.add(TRONO_G); const TRONO_ROT = Math.PI / 4, TRONO_Z = TRONO.z - 0.65;
const CORT_S = [[SL + 2.475, 15.85], [SL - 8.7, 2.6]];
const PORTA_X = SL - 6.5, PORTA_Z = -4.38, PORTA_W = 1.3, PORTA_H = 3.1;
{ add(scene, new THREE.Mesh(box(26, 0.06, 18), toon('#ffffff', { map: pisoTx('#e6d6b8', 'rgba(150,115,70,.35)', 10) })), SL, 0, 0, 0);
  const pedra = toon('#ffffff', { map: blocoTx('#ead8b6', 3) });
  const xa = SL - 13, xb = PORTA_X - PORTA_W / 2, xc = PORTA_X + PORTA_W / 2, xd = SL + 13;
  add(scene, new THREE.Mesh(box(xb - xa, 6.2, 0.4), pedra), (xa + xb) / 2, 3.1, -4.6, 0.04);
  add(scene, new THREE.Mesh(box(xd - xc, 6.2, 0.4), pedra), (xc + xd) / 2, 3.1, -4.6, 0.04);
  add(scene, new THREE.Mesh(box(PORTA_W, 6.2 - PORTA_H, 0.4), pedra), PORTA_X, PORTA_H + (6.2 - PORTA_H) / 2, -4.6, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.4, 6.2, 18), pedra), SL + s * 12, 3.1, 0, 0.04);
  add(scene, new THREE.Mesh(box(26, 0.3, 18), toon('#8a6040')), SL, 6.25, 0, 0.03);   // o teto
  const cortina = textura('#7a64b8', g => { for (let i = 0; i < 9; i++) { const x0 = i * 57 - 14, gr = g.createLinearGradient(x0, 0, x0 + 58, 0), c = i % 2 ? '20,10,50,' : '255,255,255,', a = i % 2 ? 0.28 : 0.08; gr.addColorStop(0, `rgba(${c}0)`); gr.addColorStop(0.5, `rgba(${c}${a})`); gr.addColorStop(1, `rgba(${c}0)`); g.fillStyle = gr; g.fillRect(x0, 0, 58, 512); } g.fillStyle = '#e2b040'; g.fillRect(0, 0, 512, 42); }, 1);   // [rev] a barra dourada EM CIMA (a sanefa) e o pano até o chão: nenhuma divisa à altura das cabeças
  for (const [x, w] of CORT_S) add(scene, new THREE.Mesh(box(w, 4.4, 0.06), toon('#ffffff', { map: cortina })), x, 2.2, -4.36, 0.02);
  // [139 rev · regras 109/139] as FAIXAS da cortina pousavam na coroa (as divisas duras claro/escuro da textura, a cada 0,9 m, pegavam toda cabeça na frente do pano e o
  //   servo que anda no 22 cruzava várias): agora são DOBRAS SUAVES (o mesmo tom, em degradê, sem divisa: nenhuma aresta desenhada). A divisa que SOBRA é a da barra dourada
  //   (a 4,04 m, horizontal: o pano agora vai do chão a 4,4 m): uma régua INVISÍVEL (transparente, sem profundidade) sobre ela, rente à frente do pano, para a A13 medir a distância dela ao contorno da
  //   coroa/cabeça como mede as caixas (FAIXAS139: o caso-limite põe uma régua vertical a 3,9% da coroa)
  { const reg = new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0, depthWrite: false });
    for (const [x, w] of CORT_S) { const m = add(scene, new THREE.Mesh(box(w, 0.004, 0.004), reg), x, 4.4 - 4.4 * 42 / 512, -4.36 + 0.033, 0); m.userData.faixa = true; FAIXAS139.push(m); } }
  const ouro = toon('#e0b040');
  TRONO_G.position.set(TRONO.x, 0, TRONO_Z); TRONO_G.rotation.y = TRONO_ROT; TRONO_G.scale.setScalar(0.9);
  TRONO_G.visible = false;   // [rev · regra 68] o trono só aparecia CORTADO na borda (a quina dele no alto à direita dos planos de cima 09/20): saiu de cena (o rei fica de pé, à mesa)
  add(TRONO_G, new THREE.Mesh(box(1.2, 0.2, 0.92), toon('#c8a878')), 0, 0.1, -0.02, 0.02);
  add(TRONO_G, new THREE.Mesh(box(1.05, 0.5, 0.75), ouro), 0, 0.45, 0, 0.02);
  add(TRONO_G, new THREE.Mesh(box(0.95, 0.1, 0.65), toon('#6a3a9a')), 0, 0.75, 0.02, 0.012);
  add(TRONO_G, new THREE.Mesh(box(1.05, 1.0, 0.14), ouro), 0, 1.2, -0.32, 0.02);
  for (const s of [-1, 1]) add(TRONO_G, new THREE.Mesh(box(0.12, 0.38, 0.7), ouro), s * 0.52, 0.86, 0, 0.012);
  coluna3(SL - 9.8, -3.95); coluna3(SL + 10.0, -3.95);
  add(scene, new THREE.Mesh(box(6, 0.06, 6), toon('#ffffff', { map: pisoTx('#f2e2bc', 'rgba(170,135,90,.30)', 3) })), PORTA_X, 0, -7.9, 0);
  add(scene, new THREE.Mesh(box(6, 6.2, 0.3), toon('#ffffff', { map: blocoTx('#f6e8c4', 2) })), PORTA_X, 3.1, -9.2, 0.03);
  add(scene, new THREE.Mesh(box(0.5, 6.2, 5), new THREE.MeshBasicMaterial({ color: '#f2e2bc' })), PORTA_X - 2.6, 3.1, -7.0, 0);
  add(scene, new THREE.Mesh(box(0.5, 6.2, 5), new THREE.MeshBasicMaterial({ color: '#f2e2bc' })), PORTA_X + 2.6, 3.1, -7.0, 0);
  add(scene, new THREE.Mesh(box(6, 0.3, 5), new THREE.MeshBasicMaterial({ color: '#fff4dc' })), PORTA_X, 6.2, -7.0, 0); }
// ——— a GRANDE PORTA (de 122): o batente de madeira escura e as DUAS FOLHAS com a argola; FECHADAS nesta história ———
const PORTA_G = new THREE.Group(); scene.add(PORTA_G);
const PORTA_PIV = [];
{ const mad = toon('#5a3a22'), fol = textura('#6a3e22', g => { for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? 'rgba(40,20,10,.22)' : 'rgba(255,220,180,.06)'; g.fillRect(i * 86, 0, 80, 512); } g.fillStyle = '#e2b040'; for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) { g.beginPath(); g.arc(128 + c * 256, 50 + r * 84, 11, 0, 7); g.fill(); } }, 1);
  for (const s of [-1, 1]) add(PORTA_G, new THREE.Mesh(box(0.2, PORTA_H + 0.2, 0.5), mad), PORTA_X + s * (PORTA_W / 2 + 0.1), (PORTA_H + 0.2) / 2, PORTA_Z + 0.04, 0.02);
  add(PORTA_G, new THREE.Mesh(box(PORTA_W + 0.6, 0.24, 0.5), toon('#c89a40')), PORTA_X, PORTA_H + 0.12, PORTA_Z + 0.04, 0.02);
  for (const lado of [-1, 1]) { const piv = new THREE.Group(); PORTA_G.add(piv); piv.position.set(PORTA_X + lado * PORTA_W / 2, 0, PORTA_Z - 0.12);
    const fw = PORTA_W / 2 - 0.02; add(piv, new THREE.Mesh(box(fw, PORTA_H - 0.04, 0.08), toon('#ffffff', { map: fol })), -lado * fw / 2, (PORTA_H - 0.04) / 2, 0, 0.015);
    add(piv, new THREE.Mesh(cil(0.035, 0.035, 0.04, 10), toon('#e2b040')), -lado * (fw - 0.12), 0.98, 0.06, 0.008).rotation.x = Math.PI / 2;
    piv.userData = { lado, fw }; PORTA_PIV.push(piv); } }
// ——— [139] a MESA do rei: a escrivaninha de 108 (madeira, 0,74 × 0,5 m, 0,92 m de altura), à DIREITA dele (longe do servo), ao LADO dele (na mesma profundidade: a mão
//   alcança o rolo visto de cima também): nunca entre a câmera e o tronco dele (P2). O rei fica 3,4 m À ESQUERDA do trono: o encosto e o assento nunca atrás da cabeça
//   dele (regra 109) e os planos a dois (servo, rei, mesa) deixam o trono inteiro FORA do quadro; ele só entra inteiro no plano geral 06
const REI = [TRONO.x - 3.4, -1.9];
const MESA_R = V3(REI[0] + 0.66, 0, REI[1] + 0.02), MESA_RH = ESCR_H - 0.12;   // (0,8 m: a mão do rei pousa no rolo com o cotovelo baixo, para fora)
const MESA_RG = new THREE.Group(); scene.add(MESA_RG);
{ const mad = toon('#7a5434'); const tampo = add(MESA_RG, new THREE.Mesh(box(0.74, 0.05, 0.5), mad), MESA_R.x, MESA_RH - 0.025, MESA_R.z, 0.015);
  for (const [dx, dz] of [[-0.32, -0.2], [0.32, -0.2], [-0.32, 0.2], [0.32, 0.2]]) add(MESA_RG, new THREE.Mesh(box(0.05, MESA_RH - 0.05, 0.05), mad), MESA_R.x + dx, (MESA_RH - 0.05) / 2, MESA_R.z + dz, 0.01);
  OBST.push({ m: tampo, o: 'mesa do rei' }); }
// o ROLO na mesa do rei (o PERG de 108, girado meia volta: os rolos ao comprido, de trás para a frente — a altura dele na tela não muda quando fecha —; o rolo que ANDA
//   é o do lado do rei, e ele o leva para a direita ao fechar; 1,3 × o de 108: ≥ 10% da altura no plano de cima, regra 27)
const PERG_REI = () => { PERG.visible = true; PERG.rotation.set(0, Math.PI, 0); PERG.scale.setScalar(1.3); PERG.position.set(MESA_R.x + 0.18, MESA_RH + 0.004, MESA_R.z); PERG.updateMatrixWorld(true); };
// [122 · regras 109/120] as ARESTAS verticais do salão que podem ficar atrás de uma cabeça: as cortinas, os montantes da porta, o encosto do trono e as colunas
CASAS_A.push(...CORT_S.map(([x, w]) => [x, -4.36, w, 4.4, 0.06]), ...[-1, 1].map(s => [PORTA_X + s * (PORTA_W / 2 + 0.1), PORTA_Z + 0.04, 0.2, PORTA_H + 0.2, 0.5]),
  [TRONO.x - 0.29 * Math.sin(TRONO_ROT), TRONO_Z - 0.29 * Math.cos(TRONO_ROT), 0.76, 1.55, 0.76], ...COLUNAS139.map(c => [c.A.x, c.A.z, 0.9, 5.6, 0.9]));
// [139 rev · regras 68/179] a ALDEIA ao longe à direita do monte (MX + 34, z −70) saiu: na estrada destes planos ela entrava CORTADA pela borda direita (02/03/05) e as
//   janelas dela ("III ▮▮▮") liam como letras. Só as caixas daquela área (as casas e os tetos); nada mais do monte muda
{ const some = []; scene.traverse(o => { if (!o.isMesh || !o.geometry || o.geometry.type !== 'BoxGeometry' || o.parent !== scene) return; const p = o.position;
    if (p.x > MX + 20 && p.x < MX + 50 && p.z < -60 && p.z > -82 && p.y < 8) some.push(o); });
  for (const o of some) o.visible = false; }
// ——— [148] ELENCO próprio (só cartões no traço aprovado: nenhum adereço novo). Todos na MESMA faixa de pele (P6): os dois de braços cruzados e o filho que não vai
//   nunca mais escuros que os outros. [rev 1 · GR] as peles VARIADAS dos dois lados, sem grupo marcado: um sacerdote MORENO (sac, #bc8660: −18 da média dos outros na conta linear) e o ancião claro, um humilde CLARO (povo1),
//   uma média (povo2) e uma morena (fiel); na família o 1º filho (o que vai) é o mais escuro do elenco. Todas da paleta de peles já usada no motor (nenhuma cor nova). Nenhum adereço religioso ou étnico (o turbante claro é o de 098/139). Os humildes: povo1 (o velho de 118), povo2 (a mulher de véu de
//   118, manto até os pés) e fiel (o de 098, túnica azul-acinzentada) ———
Object.assign(ELENCO, {
  pai: { pele: '#c8946c', manto: '#6a5a86', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#9a9488', estilo: 'curto', barba: '#a8a294' },
  f1: { pele: '#a87250', manto: '#c89a3a', barra: '#e8d8b0', faixa: '#5a4a3a', cabelo: '#2a1d16', estilo: 'curto' },
  f2: { pele: '#d4a27a', manto: '#3f7a6a', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#3a2418', estilo: 'curto' },
  sac: { pele: '#bc8660', manto: '#7a3a4a', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#e8dcc0' },
  joao: { pele: '#c99a72', manto: '#8a6a3a', barra: '#c8a870', faixa: '#5a4030', cabelo: '#2a1d16', estilo: 'longo', barba: '#2a1d16' },
});
Object.assign(ELENCO.sabio, { pele: '#d0a07a' }); Object.assign(ELENCO.povo1, { pele: '#d9a87e' }); Object.assign(ELENCO.povo2, { pele: '#c4906a' }); Object.assign(ELENCO.fiel, { pele: '#bc8660' });
Object.assign(HD, { pai: 2.4, f1: 2.4, f2: 2.4, sac: 2.4, joao: 2.4 });
// ═════════ [148] o CENÁRIO da vinha COPIADO de 144-mateus20-vinha/partes/p_lugares144.js (só o desenho do lugar; nenhuma regra nem auditoria da 144, que está em revisão).
//   Mudança única: as fileiras só à DIREITA (VINHA_IX = [0, 6], x ≥ VX): à esquerda fica a clareira do campo, onde o pai fala com os filhos; ir à vinha = andar para a direita.
// ═════════ [144] a VINHA no CAMPO de 099/104 (x = CX = 400: a terra arada de 28 × 26 m, o capim em volta, os morros, as oliveiras e a casa do dono ao fundo) ═════════
//   As VIDEIRAS são a PARREIRA aprovada de 011-gideao (a estaca de madeira e a copa de folhas em icosaedro achatado, dois verdes alternados) com os CACHOS de UVA da mesa
//   de 115/141 (as bolinhas roxas '#5a2a6a' com contorno), agora pendurados sob a copa em triângulo (3 + 2 + 1, a ponta para baixo): nenhum recurso novo de desenho
//   (regra 191), só as peças já aprovadas repetidas em FILEIRAS ao longo da profundidade (z), que somem no horizonte — a vinha legível. Altura: a copa de 0,66 a 1,30 m
//   (o cartão tem o queixo em ~1,2 m e o peito em ~1,0 m): a copa nunca passa por trás da cabeça de quem está diante da vinha; os cachos à altura do PEITO (0,95 m: a mão
//   que colhe fica no peito, nunca na cintura — regras 4/197)
const VX = CX, VZ0 = -16.0, VZ1 = 3.0, VDX = 1.9, VDZ = 1.15, VINHA_IX = [0, 6];
const VINHA_P = [];
for (let ix = VINHA_IX[0]; ix <= VINHA_IX[1]; ix++) for (let iz = 0; VZ0 + iz * VDZ <= VZ1 + 1e-6; iz++) { const s = ix * 37 + iz * 11 + 900;
  VINHA_P.push([VX + ix * VDX + (rnd(s) - 0.5) * 0.06, VZ0 + iz * VDZ + (rnd(s + 1) - 0.5) * 0.08, 0.94 + 0.12 * rnd(s + 2), rnd(s + 3), ix]); }
const VINHA_COPA_Y = 0.98, VINHA_COPA_RY = 0.32, VINHA_CACHO_Y = 0.80;
const GEO_POSTE = (() => { const g = cil(0.045, 0.055, 1.0, 6); g.translate(0, 0.5, 0); return g; })();
const GEO_COPA = new THREE.IcosahedronGeometry(0.5, 0);
// o CACHO: as bolinhas da mesa de 115/141 (esfera 0,035 m: aqui 0,045) em triângulo de ponta para baixo e um cabinho de madeira em cima
const GEO_CACHO = mergeGeo([...[[-0.09, 0, 0], [0, 0, 0.01], [0.09, 0, 0], [-0.045, -0.075, 0.01], [0.045, -0.075, 0], [0, -0.15, 0.01]].map(([x, y, z]) => [esfera(0.05, 10, 8), MZ(x, y, z)])]);
const GEO_CABO = (() => { const g = cil(0.012, 0.012, 0.12, 5); g.translate(0, 0.08, 0); return g; })();
function vinhaInst(geo, cor, mats, th = 0.0045, varia = 0.12) { const n = mats.length, m = new THREE.InstancedMesh(geo, toon(cor), n), o = new THREE.InstancedMesh(infla(geo, th), inkMat, n);
  o.instanceMatrix = m.instanceMatrix; mats.forEach((M, i) => { m.setMatrixAt(i, M); m.setColorAt(i, new THREE.Color().setScalar(1 - varia / 2 + varia * rnd(i * 5.3))); });
  m.instanceMatrix.needsUpdate = true; m.frustumCulled = o.frustumCulled = false; scene.add(m); scene.add(o); m.userData.ink = o; m.userData.vinha = true; return m; }
const _vq = new THREE.Quaternion(), _ve = new THREE.Euler();
// onde ficam os cachos (mundo): a mão de quem colhe vai a um cacho DE VERDADE
const VINHA_CACHOS = VINHA_P.flatMap(([x, z, s, r]) => [-1, 1].map(sd => V3(x + sd * 0.38, VINHA_CACHO_Y * s, z + (r - 0.5) * 0.3)));
const cachoPerto = (x, z) => VINHA_CACHOS.reduce((b, C) => (Math.hypot(C.x - x, C.z - z) < Math.hypot(b.x - x, b.z - z) ? C : b), VINHA_CACHOS[0]);
const VINHA = {
  poste: vinhaInst(GEO_POSTE, '#7a5432', VINHA_P.map(([x, z, s]) => new THREE.Matrix4().compose(V3(x, 0.03, z), _vq.identity(), V3(1, s * 0.95, 1))), 0.004, 0.1),
  // a copa ao comprido da fileira (z), achatada (a parreira de 011: 1,4 × 0,7 × 0,8 do raio): duas cores alternadas como lá
  copaA: vinhaInst(GEO_COPA, '#5f8a3a', VINHA_P.filter((_, i) => i % 2 === 0).map(([x, z, s, r]) => new THREE.Matrix4().compose(V3(x, VINHA_COPA_Y * s, z), _vq.setFromEuler(_ve.set(0, r * 0.6, 0)), V3(0.8, VINHA_COPA_RY * 2 * s, 1.35))), 0.006),
  copaB: vinhaInst(GEO_COPA, '#6e9a44', VINHA_P.filter((_, i) => i % 2 === 1).map(([x, z, s, r]) => new THREE.Matrix4().compose(V3(x, VINHA_COPA_Y * s, z), _vq.setFromEuler(_ve.set(0, r * 0.6, 0)), V3(0.8, VINHA_COPA_RY * 2 * s, 1.35))), 0.006),
  // dois cachos por pé, um de cada lado da fileira (para a câmera que olha ao longo dela, os dois lados mostram uva), pendurados sob a copa
  cacho: vinhaInst(GEO_CACHO, '#5a2a6a', VINHA_P.flatMap(([x, z, s, r]) => [-1, 1].map(sd => new THREE.Matrix4().compose(V3(x + sd * 0.38, VINHA_CACHO_Y * s, z + (r - 0.5) * 0.3), _vq.identity(), V3(1, 1, 1)))), 0.006, 0.18),
  cabo: vinhaInst(GEO_CABO, '#6a4a2a', VINHA_P.flatMap(([x, z, s, r]) => [-1, 1].map(sd => new THREE.Matrix4().compose(V3(x + sd * 0.38, VINHA_CACHO_Y * s, z + (r - 0.5) * 0.3), _vq.identity(), V3(1, 1, 1)))), 0.004, 0.1),
};
// [144 · regras 68/179] as ALDEIAS ao longe do campo (CX − 34 e CX + 30, z −62/−70): janelas de três riscos ("III") liam como LETRAS e entravam cortadas na borda — saem
//   (como a de MX saiu na 139); só as caixas daquela área (as casas e os tetos)
{ const some = []; scene.traverse(o => { if (!o.isMesh || !o.geometry || o.geometry.type !== 'BoxGeometry' || o.parent !== scene) return; const p = o.position;
    if (p.x > CX - 50 && p.x < CX + 45 && p.z < -55 && p.z > -82 && p.y < 8) some.push(o); });
  for (const o of some) o.visible = false; }
// [144 · regra 109] a CASA do campo atrás da vinha (o bloco de 3 m em x ≈ CX − 12, z ≈ −19,5) cortava a cabeça de quem está de perto à noite com a aresta do telhado: sai
//   (o campo fica só com a vinha, os morros e o céu)
{ const some = []; scene.traverse(o => { if (!o.isMesh || o.parent !== scene) return; const p = o.position; if (p.x > CX - 20 && p.x < CX - 5 && p.z > -26 && p.z < -13 && p.y < 8) some.push(o); });
  for (const o of some) o.visible = false; }
// ——— [150] ELENCO próprio (só cartões no traço aprovado: nenhum adereço novo). O BOM ladrão (túnica parda simples, SEM barba: a mão deitada no peito fica a ≥ 2/3 do cinto ao queixo sem encostar em barba — regras 82/183/199) e o OUTRO, o que zomba (túnica
//   cinza-arroxeada, barba castanha). PELES variadas (P6/PL): o que ZOMBA nunca é o mais escuro — aqui ele é o MAIS CLARO dos dois ladrões e o bom é o mais moreno
//   do elenco (nenhum "mau" marcado pela pele). Todas da paleta de peles já usada no motor (nenhuma cor nova). Nada de corda, cruz, sangue ou ferida: só o rosto e a conversa ———
Object.assign(ELENCO, {
  bom: { pele: '#a87250', manto: '#8a6a44', barra: '#d8c8a0', faixa: '#5a4a3a', cabelo: '#2a1d16', estilo: 'curto' },
  mau: { pele: '#d0a07a', manto: '#5e5a7a', barra: '#d8c8a0', faixa: '#4a4050', cabelo: '#4a3424', estilo: 'curto', barba: '#4a3424' },
});
Object.assign(HD, { bom: 2.4, mau: 2.4 });
// ═════════ [150] LUGARES próprios (distantes no mundo: um chão nunca invade o outro). Só peças JÁ aprovadas do motor (capim, morros, muralha sem casas, oliveira,
//   arbusto, palmeira, as bolinhas com contorno dos cachos de 144/148 como FLORES): nenhum recurso novo de desenho de personagem (regra 191) ═════════
// ——— o MORRO (x = GX = 3000, longe de todos os lugares herdados: o de PH = 2000 vai até 2200): o alto de um morro de capim (uma CRISTA comprida: 52 m de lado a lado, 15 m de frente a trás e 3 m de altura; os três de pé no topo, as câmeras na encosta), e LÁ EMBAIXO (y −14) a planície, os morros
//   e a muralha da cidade ao longe (sem casas: as janelas "III" liam como letras, regra 179). NENHUMA cruz, poste ou trave em lugar nenhum (decisão do coordenador:
//   a cena se resolve pela conversa e pela promessa) ———
const GX = 3000, G_BAIXO = 14;
{ const capG = add(scene, new THREE.Mesh(elipG(26, 3.0, 7.5, 48, 24), toon("#ffffff", { map: capim("#a2b862", 30) })), GX, -3.0, 0.25, 0);
  const n0 = scene.children.length;
  add(scene, new THREE.Mesh(box(420, 0.06, 420), toon('#ffffff', { map: capim('#96ac5a', 60) })), GX, 0, -160, 0);
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(elipG(20 + rnd(i * 3 + 7) * 12, 8 + rnd(i * 5 + 7) * 5, 12), MORRO_M), GX - 120 + i * 48, 0, -150 - rnd(i * 7) * 20, 0);
  cidade(GX - 40, -95, 1.3, 30, false);
  for (const o of scene.children.slice(n0)) o.position.y -= G_BAIXO;
  // [regra 68/138] nada perto do topo: só o capim (as oliveiras e arbustos ficam LÁ EMBAIXO, longe das cabeças)
}
// ——— o JARDIM do PARAÍSO (x = PX = 3400): capim verde, arbustos FLORIDOS (as bolinhas com contorno dos cachos de 144/148 em vermelho, amarelo, branco e rosa),
//   oliveiras e palmeiras ao fundo; a LUZ (só luz: a POÇA no chão e a COLUNA larga que desce de fora do quadro, atrás dos dois) ———
const PX = 3400;
const FLORES150 = [];
{ add(scene, new THREE.Mesh(box(140, 0.06, 140), toon('#ffffff', { map: capim('#9cc25c', 36) })), PX, 0, -40, 0);
  morros(PX, -95, 6, 190);
  oliveira(PX - 7.5, -9.0, 1.15); oliveira(PX + 8.0, -10.5, 1.2); oliveira(PX - 13.0, -16.0, 1.1); oliveira(PX + 14.0, -17.0, 1.1);
  palmeira(PX - 4.8, -13.0, 4.4); palmeira(PX + 5.2, -14.5, 4.6);
  const cores = ['#d8443a', '#f2c230', '#f4f0e6', '#e87aa0'], GF = esfera(0.065, 10, 8);
  const PONTOS = [[-2.6, -1.6], [-1.9, -2.6], [2.5, -1.8], [1.8, -2.8], [-3.4, -3.4], [3.3, -3.6], [-1.2, -4.0], [1.0, -4.3], [-2.9, 1.2], [2.9, 1.0], [-4.4, -0.6], [4.4, -0.4]];
  PONTOS.forEach(([dx, dz], i) => { arbusto(PX + dx, dz, 0.9 + 0.2 * rnd(i * 3.1));
    for (let j = 0; j < 7; j++) { const a = j / 7 * Math.PI * 2 + rnd(i * 7 + j), r = 0.18 + 0.12 * rnd(i * 11 + j);
      FLORES150.push([cores[(i + j) % 4], new THREE.Matrix4().compose(V3(PX + dx + Math.cos(a) * r, 0.36 + 0.1 * rnd(i * 13 + j), dz + Math.sin(a) * r * 0.6 + 0.12), new THREE.Quaternion(), V3(1, 1, 1))]); } });
  for (const c of cores) vinhaInst(GF, c, FLORES150.filter(f => f[0] === c).map(f => f[1]), 0.005, 0.08);
}
// ——— [159] ELENCO próprio (só cartões no traço aprovado: nenhum adereço novo de personagem, regra 191). Os QUATRO jovens de Judá (Daniel, Hananias, Misael, Azarias:
//   moços SEM barba, túnicas simples de cores distintas), os dois OUTROS jovens do palácio (os que comem da mesa do rei), ASPENAZ (o chefe: turbante claro, túnica
//   cor de ferrugem com barra dourada, sem barba), os dois MAGOS (o capuz e o turbante escuros, nenhum símbolo religioso), CIRO (o rei persa do fim: a coroa de ouro do
//   cartão do rei de 139, o manto azul e a barba grisalha) e DANIEL VELHO (o MESMO manto azul de Daniel, cabelo e barba brancos). Nabucodonosor é o cartão 'rei' de 139
//   (coroa, manto púrpura) e o ENCARREGADO é o 'guarda' de 139 (capacete, SEM arma).
//   PELES variadas nos dois povos (PJ): babilônios e judeus na MESMA faixa — os mais escuros do elenco são Hananias (um dos quatro) e Aspenaz (o chefe bondoso); os que "ficam com cara pior" e os magos
//   nunca são os mais escuros (nenhum "mau" marcado pela pele). Todas da paleta de peles já usada no motor (nenhuma cor nova)
Object.assign(ELENCO, {
  daniel: { pele: '#c08a62', manto: '#3f6a8a', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#2a1d16', estilo: 'curto' },
  hananias: { pele: '#8a5a3a', manto: '#5a7a4a', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#1e1612', estilo: 'curto' },
  misael: { pele: '#d9a87e', manto: '#8a4a3a', barra: '#e0c890', faixa: '#c8a060', cabelo: '#4a3424', estilo: 'curto' },
  azarias: { pele: '#a87250', manto: '#6a5a86', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#2a1d16', estilo: 'curto' },
  jovem1: { pele: '#c99a72', manto: '#4a4a50', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#3a2a1e', estilo: 'curto' },
  jovem2: { pele: '#b07a52', manto: '#e2d8bc', barra: '#a08050', faixa: '#c8a060', cabelo: '#2a1d16', estilo: 'curto' },
  // [r1] os dois OUTROS com mantos claramente diferentes dos quatro (cinza-carvão e creme): o jovem1 de manto lilás lia Azarias trocando de lugar; a mostarda era da cor do pão (Δ lum 4)
  aspenaz: { pele: '#8a5a3a', manto: '#a05a2a', barra: '#e8c060', faixa: '#e8c060', cabelo: '#2a1d16', estilo: 'curto', turbante: '#e8dcc0' },
  mago1: { pele: '#c8946c', manto: '#2a3a6a', barra: '#c8a050', faixa: '#c8a050', cabelo: '#8a8478', estilo: 'curto', barba: '#8f8a80', capuz: '#4a4a7a' },
  mago2: { pele: '#a87250', manto: '#5a2a4a', barra: '#c8a050', faixa: '#c8a050', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#d8c8a0' },
  ciro: { pele: '#b07a52', manto: '#2a5a8a', barra: '#e8c060', faixa: '#e8c060', capa: '#6a2a3a', cabelo: '#8a8478', estilo: 'curto', barba: '#a8a294', coroa: '#f2c230' },
  danielV: { pele: '#c08a62', manto: '#3f6a8a', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#e4e0d8', estilo: 'curto', barba: '#e4e0d8', rugas: true },
});
Object.assign(HD, { daniel: 2.4, hananias: 2.4, misael: 2.4, azarias: 2.4, jovem1: 2.0, jovem2: 2.0, aspenaz: 2.4, mago1: 2.0, mago2: 2.0, ciro: 2.4, danielV: 2.4 });
const TENDA_ESC = 1.5;   // as tendas de pé: 1,5 × o modelo (de longe, na planície, elas precisam ler)
// ═════════ [159] LUGARES e ADEREÇOS próprios (distantes no mundo: um chão nunca invade o outro). Só peças JÁ aprovadas do motor (capim, morros, cidade() sem casas,
//   blocos de pedra, piso de lajes) e adereços DESENHADOS no traço dos cartões (mkAdereco de 081: o cesto, o pão): nenhum recurso novo de desenho de personagem (regra 191).
//   NADA de ídolo, estátua ou rosto: o "tesouro do deus dele" é só o TESOURO (vasos de ouro, baús e prateleiras). Nenhuma letra: tábuas de barro LISAS e rolos FECHADOS ═════════
// ——— a PLANÍCIE diante de JERUSALÉM (x = JX = 4300, longe do morro de 150 em GX = 3000 e do jardim em 3400): o capim, a muralha da cidade (cidade() SEM casas: as
//   janelas "III" liam como letras, regra 179) e os morros ao fundo; as TENDAS da Babilônia (cones listrados de azul e ouro) em volta dela: elas SURGEM por escala ("cerca", regra 14).
//   Nenhuma arma, soldado, fogo ou fumaça: o cerco é só o anel de tendas ———
const JX = 4300, JZ = -46;
const TENDAS = [];
{ add(scene, new THREE.Mesh(box(420, 0.06, 420), toon('#ffffff', { map: capim('#a2b862', 64) })), JX, 0, -120, 0);
  morros(JX, -150, 7, 260);
  cidade(JX, JZ, 1.25, 30, false);
  const lona = (c1, c2) => textura(c1, g => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? c2 : 'rgba(255,255,255,0)'; g.fillRect(i * 64, 0, 32, 512); } g.fillStyle = c2; g.fillRect(0, 440, 512, 72); }, 1);
  const LONAS = [lona('#3f5f9a', '#e8c060'), lona('#e8d8b0', '#3f5f9a')];
  // o ANEL: 9 tendas à frente da muralha (z JZ + 9, em arco) e 3 de cada lado (x ± 22, junto dos flancos): da tela, um cordão que abraça a cidade
  const P = [];
  for (let i = 0; i < 9; i++) { const a = (i - 4) / 4; P.push([JX + a * 19, JZ + 9 + 3 * (1 - a * a)]); }
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) P.push([JX + s * (23 + i * 1.5), JZ + 4 - i * 6]);
  P.forEach(([x, z], i) => { const G = new THREE.Group(); scene.add(G); G.position.set(x, 0, z);
    add(G, new THREE.Mesh(new THREE.ConeGeometry(1.7, 2.8, 18), toon('#ffffff', { map: LONAS[i % 2] })), 0, 1.4, 0, 0.05);
    add(G, new THREE.Mesh(cil(0.05, 0.05, 0.7, 6), toon('#5a3a22')), 0, 3.1, 0, 0.02);
    add(G, new THREE.Mesh(box(0.5, 0.3, 0.02), toon('#e8c060')), 0.27, 3.3, 0, 0.015);   // a flâmula (lisa: nenhum desenho)
    G.userData.ordem = Math.abs(x - JX) > 20 ? 0 : 3 - Math.min(3, Math.floor(Math.abs(x - JX) / 5));   // os dos FLANCOS surgem primeiro, os do meio por último (o anel se fecha)
    TENDAS.push(G); });
}
// ——— o TESOURO (x = TX = 4800): a sala de pedra com PRATELEIRAS de vasos e pratos de ouro, dois BAÚS e o APARADOR de madeira onde o rei pousa o vaso. Sem ídolo,
//   sem estátua, sem altar: o "tesouro do deus dele" se lê só pelo ouro guardado ———
const TX = 4800;
const TES_AP = V3(TX + 0.62, 0, 0.32), TES_AP_H = 0.86;   // o aparador (à DIREITA do rei, na MESMA profundidade: a mão alcança o tampo, regra 16)
{ add(scene, new THREE.Mesh(box(16, 0.06, 12), toon('#ffffff', { map: pisoTx('#d8c4a0', 'rgba(130,100,60,.35)', 6) })), TX, 0, 0, 0);
  const pedra = toon('#ffffff', { map: blocoTx('#d6c09a', 3) });
  add(scene, new THREE.Mesh(box(16, 5.2, 0.4), pedra), TX, 2.6, -3.2, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.4, 5.2, 12), pedra), TX + s * 8, 2.6, 0, 0.04);
  add(scene, new THREE.Mesh(box(16, 0.3, 12), toon('#6a4a30')), TX, 5.25, 0, 0.03);
  const mad = toon('#7a5434'), ouro = toon('#e0b040'), ouro2 = toon('#c89a30');
  // as prateleiras (duas tábuas na parede do fundo, de ponta a ponta do quadro) com vasos, taças e pratos de ouro
  for (const y of [0.95, 2.7]) { add(scene, new THREE.Mesh(box(7.0, 0.07, 0.45), mad), TX, y, -2.75, 0.015);
    for (let i = 0; i < 11; i++) { const x = TX - 3.2 + i * 0.64 + (rnd(i * 3 + y) - 0.5) * 0.1, tipo = (i + Math.round(y * 2)) % 3;
      if (tipo === 0) { add(scene, new THREE.Mesh(esfera(0.13, 14, 10), ouro), x, y + 0.16, -2.75, 0.01); add(scene, new THREE.Mesh(cil(0.05, 0.08, 0.14, 12), ouro2), x, y + 0.33, -2.75, 0.008); }
      else if (tipo === 1) { add(scene, new THREE.Mesh(cil(0.09, 0.05, 0.12, 12), ouro), x, y + 0.2, -2.75, 0.008); add(scene, new THREE.Mesh(cil(0.015, 0.015, 0.12, 6), ouro2), x, y + 0.08, -2.75, 0.006); add(scene, new THREE.Mesh(cil(0.06, 0.06, 0.02, 12), ouro2), x, y + 0.045, -2.75, 0.006); }
      else { const pr = add(scene, new THREE.Mesh(cil(0.17, 0.17, 0.025, 18), ouro), x, y + 0.2, -2.88, 0.008); pr.rotation.x = Math.PI / 2 - 0.25; } } }
  // dois baús (madeira com cantos de ouro) no chão, junto da parede
  for (const [dx, w] of [[-2.6, 1.0], [2.9, 0.9]]) { add(scene, new THREE.Mesh(box(w, 0.55, 0.55), toon('#8a5a30')), TX + dx, 0.275, -2.2, 0.02); add(scene, new THREE.Mesh(box(w + 0.04, 0.08, 0.59), ouro), TX + dx, 0.5, -2.2, 0.012); }
  // o APARADOR (tampo 0,9 × 0,5, 0,86 m) com dois vasos de ouro já guardados (o lugar do terceiro, o que o rei traz, fica vazio à esquerda deles)
  const tp = add(scene, new THREE.Mesh(box(0.9, 0.05, 0.5), mad), TES_AP.x, TES_AP_H - 0.025, TES_AP.z, 0.015);
  for (const [dx, dz] of [[-0.38, -0.2], [0.38, -0.2], [-0.38, 0.2], [0.38, 0.2]]) add(scene, new THREE.Mesh(box(0.05, TES_AP_H - 0.05, 0.05), mad), TES_AP.x + dx, (TES_AP_H - 0.05) / 2, TES_AP.z + dz, 0.01);
  add(scene, new THREE.Mesh(esfera(0.12, 14, 10), ouro), TES_AP.x + 0.2, TES_AP_H + 0.12, TES_AP.z - 0.08, 0.01); add(scene, new THREE.Mesh(cil(0.045, 0.07, 0.12, 12), ouro2), TES_AP.x + 0.2, TES_AP_H + 0.28, TES_AP.z - 0.08, 0.008);
  add(scene, new THREE.Mesh(cil(0.1, 0.06, 0.13, 12), ouro), TES_AP.x + 0.36, TES_AP_H + 0.21, TES_AP.z + 0.05, 0.008); add(scene, new THREE.Mesh(cil(0.016, 0.016, 0.13, 6), ouro2), TES_AP.x + 0.36, TES_AP_H + 0.08, TES_AP.z + 0.05, 0.006);
  OBST.push({ m: tp, o: 'aparador do tesouro' }); }
// ——— ADEREÇOS DESENHADOS (mkAdereco de 081: cartões virados para a câmera, o contorno ameixa dos personagens) ———
// o VASO DE OURO do templo (0,35 × 0,48 m): o bojo, o gargalo, a boca e a ALÇA; as pegas nas laterais do bojo (px 18 e 142, py 150); o fundo em py 214
function desenhaVaso159(g) { const ouro = '#e8b838', esc = '#b07a18';
  g.beginPath(); g.moveTo(52, 58); g.bezierCurveTo(-10, 110, 0, 200, 46, 210); g.lineTo(114, 210); g.bezierCurveTo(160, 200, 170, 110, 108, 58); g.closePath();
  const gr = g.createLinearGradient(10, 0, 150, 0); gr.addColorStop(0, esc); gr.addColorStop(0.35, '#ffe08a'); gr.addColorStop(0.6, ouro); gr.addColorStop(1, esc); g.fillStyle = gr; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.roundRect(58, 22, 44, 40, 8); g.fillStyle = ouro; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  _ell(g, 80, 22, 34, 10, '#f2cc58', 7);
  g.beginPath(); g.moveTo(104, 40); g.bezierCurveTo(150, 30, 152, 90, 124, 96); g.lineWidth = 14; g.strokeStyle = INK; g.stroke(); g.lineWidth = 7; g.strokeStyle = ouro; g.stroke();
  for (const y of [120, 160]) { g.strokeStyle = 'rgba(150,100,20,.55)'; g.lineWidth = 6; g.beginPath(); g.moveTo(14, y); g.quadraticCurveTo(80, y + 14, 146, y); g.stroke(); }
  g.strokeStyle = 'rgba(255,250,220,.85)'; g.lineWidth = 7; g.beginPath(); g.moveTo(40, 100); g.quadraticCurveTo(30, 140, 42, 178); g.stroke(); }
const VASO159 = mkAdereco(160, 222, desenhaVaso159, 0.0028), VASO159_PEGA = [[18, 150], [142, 150]], VASO159_FUNDO = [80, 212], VASO159_ALCA = [140, 62];   // 0,45 × 0,62 m; a ALÇA (o ponto onde a mão segura) em px 140, 62
// a BANDEJA DE OURO das IGUARIAS (0,66 × 0,40 m): o cacho de uvas (as bolinhas com contorno de 144/148), dois pães achatados com cortes (regra 137), a romã e a TAÇA de
//   ouro com o VINHO ESCURO à vista (regra 93); as pegas nas pontas da bandeja (px 14 e 286, py 160)
function desenhaBandeja159(g) {
  _ell(g, 150, 160, 140, 22, '#e0b040', 8); _ell(g, 150, 154, 118, 13, '#f0cc60', 0);
  for (const [x, y] of [[70, 128], [96, 132]]) { _ell(g, x, y, 34, 20, '#d0904a', 7); g.strokeStyle = 'rgba(120,70,30,.7)'; g.lineWidth = 5; for (const d of [-12, 0, 12]) { g.beginPath(); g.moveTo(x + d - 6, y - 12); g.lineTo(x + d + 4, y + 2); g.stroke(); } }
  const uvas = [[150, 96], [168, 96], [186, 96], [159, 112], [177, 112], [168, 128], [141, 112], [195, 112]];
  for (const [x, y] of uvas) _ell(g, x, y, 11, 11, '#6a2a6a', 5); g.strokeStyle = '#4a7a2a'; g.lineWidth = 6; g.beginPath(); g.moveTo(168, 84); g.lineTo(172, 70); g.stroke();
  _ell(g, 128, 136, 20, 18, '#c8343a', 6); _ell(g, 128, 120, 5, 4, '#7a1a1a', 4);
  // a taça: o pé, a haste, o bojo e a boca com o vinho escuro
  g.beginPath(); g.moveTo(222, 150); g.lineTo(262, 150); g.lineTo(250, 140); g.lineTo(246, 108); g.lineTo(238, 108); g.lineTo(234, 140); g.closePath(); g.fillStyle = '#e0b040'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.moveTo(214, 62); g.quadraticCurveTo(216, 108, 242, 110); g.quadraticCurveTo(268, 108, 270, 62); g.closePath(); g.fillStyle = '#e8b838'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  _ell(g, 242, 62, 28, 9, '#5a1028', 6); }
const BANDEJA159 = mkAdereco(300, 186, desenhaBandeja159, 0.0026), BANDEJA159_PEGA = [[14, 160], [286, 160]], BANDEJA159_FUNDO = [150, 182], BANDEJA159_SEGURA = [[66, 168], [234, 168]];   // (as mãos POR BAIXO da bandeja, junto do corpo: os cotovelos colados, regra 133)
// a TIGELA DE LEGUMES (barro claro, 0,46 × 0,32 m): folhas verdes, vagens, cenouras e rabanetes por cima (nenhuma carne, nenhum doce); o fundo em py 140
function desenhaTigela159(g) {
  for (const [x, y, rx, ry, c] of [[70, 58, 34, 22, '#5a9a3a'], [150, 54, 36, 24, '#6aaa44'], [110, 48, 40, 26, '#4a8a34']]) _ell(g, x, y, rx, ry, c, 6);
  for (const [x, y, r] of [[80, 70, -0.5], [128, 66, 0.4], [168, 72, -0.2]]) { g.save(); g.translate(x, y); g.rotate(r); g.beginPath(); g.moveTo(-22, -6); g.lineTo(22, 0); g.lineTo(-22, 6); g.closePath(); g.fillStyle = '#ee8a2a'; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); g.restore(); }
  for (const [x, y] of [[104, 76], [146, 80], [60, 82]]) _ell(g, x, y, 11, 10, '#d8384a', 5);
  g.beginPath(); g.moveTo(8, 82); g.lineTo(222, 82); g.bezierCurveTo(214, 132, 170, 146, 115, 146); g.bezierCurveTo(60, 146, 16, 132, 8, 82); g.closePath(); g.fillStyle = '#e2aa6a'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(150,90,40,.5)'; g.lineWidth = 5; g.beginPath(); g.moveTo(20, 100); g.quadraticCurveTo(115, 118, 210, 100); g.stroke(); }
const TIGELA159 = mkAdereco(230, 150, desenhaTigela159, 0.002), TIGELA159_FUNDO = [115, 146];
// o COPO DE ÁGUA (barro, 0,18 × 0,24 m) com a água AZUL-CLARA à vista na boca
function desenhaCopo159(g) { g.beginPath(); g.moveTo(14, 28); g.lineTo(76, 28); g.lineTo(68, 112); g.lineTo(22, 112); g.closePath(); g.fillStyle = '#d89a5a'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  _ell(g, 45, 28, 31, 9, '#7ac4ea', 6); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 4; g.beginPath(); g.moveTo(30, 27); g.lineTo(50, 25); g.stroke(); }
const COPO159 = mkAdereco(90, 120, desenhaCopo159, 0.002), COPO159_FUNDO = [45, 112];
const COPO159B = mkAdereco(90, 120, desenhaCopo159, 0.002);   // o 2º copo da mesa dos quatro
// o JARRO DE VINHO da mesa do rei (barro escuro com a boca larga e o VINHO ESCURO à vista, 0,30 × 0,42 m)
function desenhaJarro159(g) { g.beginPath(); g.moveTo(40, 40); g.bezierCurveTo(-4, 90, 4, 176, 40, 186); g.lineTo(110, 186); g.bezierCurveTo(146, 176, 154, 90, 110, 40); g.closePath(); g.fillStyle = '#a8603a'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  _ell(g, 75, 38, 42, 13, '#c47a4a', 7); _ell(g, 75, 38, 32, 8, '#4a0e22', 0);
  g.strokeStyle = 'rgba(255,220,180,.55)'; g.lineWidth = 6; g.beginPath(); g.moveTo(28, 90); g.quadraticCurveTo(22, 130, 34, 164); g.stroke(); }
const JARRO159 = mkAdereco(150, 192, desenhaJarro159, 0.0022), JARRO159_FUNDO = [75, 186];
// a TÁBUA DE BARRO LISA da escola (sem nenhuma marca: regra 20) e o ROLO FECHADO (sem letra), 3 cópias de cada para a mesa da aula
function desenhaTabua159(g) { g.beginPath(); g.roundRect(8, 8, 104, 134, 16); g.fillStyle = '#c8945a'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.strokeStyle = 'rgba(255,230,190,.5)'; g.lineWidth = 6; g.beginPath(); g.moveTo(22, 24); g.lineTo(22, 120); g.stroke(); }
function desenhaRolo159(g) { g.beginPath(); g.roundRect(14, 22, 132, 40, 18); g.fillStyle = '#ece0bc'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); for (const x of [14, 146]) _ell(g, x, 42, 10, 24, '#9a6a3a', 6); g.strokeStyle = '#a0402a'; g.lineWidth = 7; g.beginPath(); g.moveTo(80, 22); g.lineTo(80, 62); g.stroke(); }
const TABUAS159 = [0, 1].map(() => mkAdereco(120, 150, desenhaTabua159, 0.0018)), ROLOS159 = [0, 1].map(() => mkAdereco(160, 84, desenhaRolo159, 0.0018));
const ADER159 = [VASO159, BANDEJA159, TIGELA159, COPO159, COPO159B, JARRO159, ...TABUAS159, ...ROLOS159];
// ——— as MESAS do palácio (no salão de 139, SL): a MESA DO REI (o banquete: longa, de pé, 0,95 m) e a MESA DOS QUATRO (simples, a mesma altura); e a mesa da AULA.
//   Cada uma só aparece nos SEUS planos (regras 138/181: escondida em todos os outros — as posições do salão mudam de plano para plano) ———
const MESA159 = {};
function mesa159(nome, x, z, w, d, h, cor, toalha) { const G = new THREE.Group(); scene.add(G); G.visible = false; const mad = toon(cor);
  const tp = add(G, new THREE.Mesh(box(w, 0.06, d), toalha ? toon(toalha) : mad), x, h - 0.03, z, 0.015);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(G, new THREE.Mesh(box(0.06, h - 0.06, 0.06), mad), x + sx * (w / 2 - 0.08), (h - 0.06) / 2, z + sz * (d / 2 - 0.08), 0.01);
  if (toalha) add(G, new THREE.Mesh(box(w + 0.02, 0.22, d + 0.02), toon(toalha)), x, h - 0.13, z, 0.012);
  const o = { G, tp, x, z, w, d, h }; MESA159[nome] = o; OBST.push({ m: tp, o: 'mesa ' + nome }); tp.visible = true; return o; }
// as mesas (cada uma só nos seus planos): a do BANQUETE (toalha creme, 2,0 × 0,7, 0,95 m), a dos QUATRO (simples, 2,9 × 0,55), a pequena do encarregado (30), a da tigela (26/28) e a da AULA (09)
mesa159('rei', SL + 1.6, 0.15, 1.0, 0.6, 0.78, '#7a5434', '#efe4c8');
mesa159('quatro', SL + 1.52, 1.3, 2.9, 0.55, 0.78, '#8a6a44');
mesa159('p30', SL + 1.33, 0.42, 0.75, 0.5, 0.78, '#8a6a44');
mesa159('tigela', SL + 1.05, 1.55, 0.8, 0.5, 0.78, '#8a6a44');
mesa159('aula', SL + 2.3, 0.45, 0.6, 0.5, 0.92, '#7a5434');   // [r1] ENTRE Daniel e o mestre, inteira no quadro
// ——— [165] ELENCO: NENHUM cartão novo (regra 191): JESUS, PEDRO e JOÃO (os de 139/148), HANANIAS (o de 159, aqui o 3º discípulo) e a MULTIDÃO com os cartões já
//   aprovados do motor (povo1, vizinha, povo2, vizinho, homem, f1, s1, moco, f2, falador, servo, colega, pai). Os POBRES sem estereótipo: o "pobre em espírito" é o
//   povo1 (o velho de túnica simples, SEM a juta remendada do cartão 'pobre'), e o 'pobre' de 108/128 nunca aparece. PELES (PE): quem rejeita, cochicha ou briga
//   (colega, pai, falador, misael) fica na MESMA faixa dos outros (a média deles 159,2 contra 152,0 dos demais: nunca mais escuros); os mais escuros do elenco são
//   Hananias (discípulo) e o moço "puro de coração" (nenhum "mau" marcado pela pele).
const DISC3 = ['pedro', 'joao', 'hananias'];
const MULT165 = ['povo1', 'vizinha', 'povo2', 'vizinho', 'homem', 'f1', 's1', 'moco', 'f2', 'falador', 'servo', 'colega', 'pai'];
const REJ165 = ['colega', 'pai', 'falador', 'misael'];   // os que rejeitam, cochicham ou brigam (PE: nunca mais escuros que os outros)
const POBRE165 = 'povo1';
// [r1] os dois que REJEITAM (21/23) com figurinos que NÃO repetem nenhum bem-aventurado (o colega era quase o moço/o manso: turbante e verde; o pai era o povo1/s1:
//   grisalho e roxo): o colega SEM turbante, túnica OCRE; o pai de cabelo e barba ESCUROS, túnica VINHO. A PELE de cada um fica a MESMA (PE não muda)
Object.assign(ELENCO.colega, { manto: '#a8782e', barra: '#e8d8b0', faixa: '#5a4030', cabelo: '#2a1d16' }); delete ELENCO.colega.turbante;
Object.assign(ELENCO.pai, { manto: '#6e3448', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#2a1d16', barba: '#2a1d16' });
// [r1] o "pobre em espírito" (povo1) SEM barba: as duas mãos em concha à altura do peito (acima do 2/3 do cinto ao queixo, regra 197) ficavam a < 3% da barba (regra 199)
delete ELENCO.povo1.barba;
// [r3 · conferência] a túnica do povo1 de roxo #6a5a86 (L 100) para um roxo ESCURO #43375e (L 63, o mesmo matiz): com o exterior da tigela em marrom de madeira
//   #a8693a (L 118,5) longe da pele (≥ 40, regra 55/TG_PELE), a A1 (objeto ≥ 40 da roupa de quem segura) não cabia entre a túnica (100) e a pele (167–192).
//   Muda o figurino em TODOS os planos dele (01 e o 09), não só no 09.
Object.assign(ELENCO.povo1, { manto: '#43375e' });
// ═════════ [165] o MONTE das bem-aventuranças (x = MTX = 6400, longe de todos os lugares herdados: o tesouro de 159 em 4800 é o mais perto). Só peças JÁ aprovadas do
//   motor (o capim de 150, os morros, oliveiras e arbustos) e UM adereço desenhado no traço dos cartões (a BALANÇA, no modelo dos adereços de 159): nenhum recurso
//   novo de desenho de personagem (regra 191). O monte: um TOPO PLANO de capim (raio 8,5 m, y = 0: onde Jesus senta e a multidão escuta) que desce em curva suave
//   (cosseno) até a PLANÍCIE 5 m abaixo (raio 24 m): a encosta tem 27° no meio, o "sobe a montanha" se lê pelo chão que sobe. Nada de casa, cidade ou letra ———
const MTX = 6400, MTZ = 0, MT_R0 = 8.5, MT_R1 = 24, MT_H = 5;
const mtY = r => r <= MT_R0 ? 0 : r >= MT_R1 ? -MT_H : -MT_H * (1 - Math.cos(Math.PI * (r - MT_R0) / (MT_R1 - MT_R0))) / 2;
const hM = (x, z) => mtY(Math.hypot(x - MTX, z - MTZ));   // a altura do chão do monte em (x, z)
{ const pts = []; for (let i = 0; i <= 64; i++) { const r = i * 30 / 64; pts.push(new THREE.Vector2(Math.max(0.001, r), mtY(r))); }
  pts.reverse();
  const g = new THREE.LatheGeometry(pts, 96); add(scene, new THREE.Mesh(g, toon('#ffffff', { map: capim('#a2b862', 40) })), MTX, 0, MTZ, 0);
  { const g = new THREE.CircleGeometry(900, 96); g.rotateX(-Math.PI / 2); add(scene, new THREE.Mesh(g, toon('#ffffff', { map: capim('#96ac5a', 120) })), MTX, -MT_H - 0.005, MTZ, 0); }   // a planície: um disco de 900 m (a borda some na névoa: nenhuma aresta de bloco no horizonte, regra 109)
  const n0 = scene.children.length;
  morros(MTX, -170, 7, 300);
  // [rev] morros em VOLTA (sul, leste e oeste): a planície nua deixava a faixa de névoa clara colada no céu (franja neutra do ceu.mjs nos planos virados para o sul: 09, 11, 14, 29)
  morros(MTX, 170, 7, 300);
  for (let z = -150; z <= 150; z += 50) { morros(MTX + 175, z, 1, 0); morros(MTX - 175, z, 1, 0); }
  for (const o of scene.children.slice(n0)) o.position.y -= MT_H;
  // oliveiras e arbustos SÓ lá embaixo, na planície, longe das cabeças (regras 109/174): nada no topo nem na encosta
  const c0 = CENARIO.length;
  // (nenhuma oliveira: vista do pé do monte, a copa ficava atrás da cabeça de Jesus — regra 174)
  for (const [dx, dz] of [[-27.5, -24], [33, 10], [-20, 27], [26, -27]]) arbusto(MTX + dx, MTZ + dz, 1.1);
  for (const c of CENARIO.slice(c0)) { c.g.position.y -= MT_H; for (const tr of c.troncos) { tr[0].y -= MT_H; tr[1].y -= MT_H; } }
}
// ——— a BALANÇA (o adereço da "fome e sede de JUSTIÇA"): o desenho no traço dos cartões (contorno INK grosso, cores chapadas): o poste de madeira com a base, o TRAVESSÃO
//   que gira em torno do pino (estado = o ângulo em graus) e os dois PRATOS de bronze pendurados por três fios cada (o prato fica sempre embaixo da ponta: o fio na
//   vertical). Nenhuma letra, número ou marca. Os pratos VAZIOS (nada que se confunda com comida ou moeda) ———
const BAL_W = 340, BAL_H = 300, BAL_PIVO = [170, 70], BAL_MEIO = 130, BAL_FIO = 95, BAL_BASE = [170, 290];
function desenhaBalanca165(g, e) { const a = (+e || 0) * Math.PI / 180, [px, py] = BAL_PIVO, ca = Math.cos(a), sa = Math.sin(a);
  g.lineJoin = 'round'; g.lineCap = 'round';
  // a base e o poste
  g.beginPath(); g.moveTo(100, 290); g.lineTo(240, 290); g.lineTo(215, 262); g.lineTo(125, 262); g.closePath(); g.fillStyle = '#7a5434'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.roundRect(px - 11, py, 22, 196, 6); g.fillStyle = '#8a6a44'; g.fill(); g.stroke();
  // as pontas do travessão (a da ESQUERDA desce com a > 0)
  const E = [px - BAL_MEIO * ca, py + BAL_MEIO * sa], D = [px + BAL_MEIO * ca, py - BAL_MEIO * sa];
  // os fios e os pratos (pendurados: o prato BAL_FIO abaixo da ponta)
  for (const [x, y] of [E, D]) { g.lineWidth = 3; g.strokeStyle = INK; for (const dx of [-34, 0, 34]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + dx, y + BAL_FIO); g.stroke(); }
    g.beginPath(); g.moveTo(x - 44, y + BAL_FIO); g.lineTo(x + 44, y + BAL_FIO); g.quadraticCurveTo(x, y + BAL_FIO + 34, x - 44, y + BAL_FIO); g.closePath(); g.fillStyle = '#d8a040'; g.fill(); g.lineWidth = 6; g.stroke(); }
  // o travessão por cima dos fios, e o pino
  g.beginPath(); g.moveTo(E[0], E[1]); g.lineTo(D[0], D[1]); g.lineWidth = 16; g.strokeStyle = INK; g.stroke(); g.lineWidth = 9; g.strokeStyle = '#c8903a'; g.stroke();
  g.beginPath(); g.arc(px, py, 10, 0, 7); g.fillStyle = '#e8c060'; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); }
const BALANCA165 = mkAdereco(BAL_W, BAL_H, desenhaBalanca165, 0.0028);   // 0,95 × 0,84 m
// as pontas dos pratos no desenho (para medir: os DOIS pratos inteiros no quadro, o desnível)
const balPratos = a => { const r = a * Math.PI / 180; return [[BAL_PIVO[0] - BAL_MEIO * Math.cos(r), BAL_PIVO[1] + BAL_MEIO * Math.sin(r) + BAL_FIO + 17], [BAL_PIVO[0] + BAL_MEIO * Math.cos(r), BAL_PIVO[1] - BAL_MEIO * Math.sin(r) + BAL_FIO + 17]]; };
// a mesinha baixa de madeira onde a balança fica (só nos planos dela: mesa159 a esconde em todo quadro, regras 138/181)
mesa159('balanca', MTX + 2.12, 3.45, 0.7, 0.5, 0.62, '#7a5434');   // (= BAL_P: 0,85 m à direita do homem)
// o PÃO da misericórdia: o PAO12 aprovado de 128 (cascaPao), passado de mão em mão por entregaPao/poePao (as de 128)

// ——— [r2 → r3] a TIGELA DE MADEIRA VAZIA do "pobre em espírito" (09), 0,34 m de diâmetro. r3: lia como bola/pão/laranja (a borda de trás cortada pelo cartão e o
//   interior em degradê CLARO no meio = volume convexo). Agora tudo em cor CHAPADA (MeshBasic: a cor do material é a cor na tela, sem luz):
//   o EXTERIOR em madeira clara amarelada (≠ pele #c08a62 e ≠ túnica roxa), a BORDA como anel mais claro com DUAS linhas de tinta (a elipse inteira: a de trás
//   também), a PAREDE de dentro em madeira ESCURA e o FUNDO mais escuro ainda (a sombra do fundo: nada de centro claro). TG confere: interior ≥ TG_ESC abaixo
//   do exterior, o fundo não mais claro que a parede, e a borda de trás NA FRENTE do cartão do dono (senão o cartão a corta). ———
const TIG165 = new THREE.Group(); scene.add(TIG165); TIG165.visible = false;
// [r3 · conferência] o EXTERIOR era #d9a55a (L 172) = quase a pele do povo1 na tela (219,158,108; L 171): agora MARROM de madeira #a8693a (L 118,5: ≥ 40 longe de
//   todos os tons da pele desenhada, regra 55), parede #6a3e1e (L 71,5) e fundo #4a2812 (L 47,7) ≥ 40 abaixo do exterior; a BORDA (anel) mais larga, 0,134 → 0,172
//   (era 0,148): a borda de trás lê na miniatura de celular
const COR_TIG165 = '#a8693a', COR_TIG165_BORDA = '#ecc88a', COR_TIG165_PAREDE = '#6a3e1e', COR_TIG165_FUNDO = '#4a2812', TIG165_R = 0.172, TIG165_Y = 0.1, TIG165_RI = 0.134;
{ const V2 = (x, y) => new THREE.Vector2(x, y), chapa = c => new THREE.MeshBasicMaterial({ color: c, fog: false, side: THREE.DoubleSide });
  const fora = add(TIG165, new THREE.Mesh(new THREE.LatheGeometry([V2(0.06, 0), V2(0.12, 0.012), V2(0.16, 0.055), V2(TIG165_R, TIG165_Y)], 32), chapa(COR_TIG165)), 0, 0, 0, 0.012);
  const parede = add(TIG165, new THREE.Mesh(new THREE.LatheGeometry([V2(0.11, 0.03), V2(0.128, 0.06), V2(TIG165_RI, TIG165_Y - 0.002)], 32), chapa(COR_TIG165_PAREDE)), 0, 0, 0, 0);
  const fundo = add(TIG165, new THREE.Mesh(new THREE.CircleGeometry(0.112, 32), chapa(COR_TIG165_FUNDO)), 0, 0.03, 0, 0); fundo.rotation.x = -Math.PI / 2;
  const borda = add(TIG165, new THREE.Mesh(new THREE.RingGeometry(TIG165_RI, TIG165_R, 48), chapa(COR_TIG165_BORDA)), 0, TIG165_Y, 0, 0); borda.rotation.x = -Math.PI / 2;
  for (const [r0, r1] of [[TIG165_RI - 0.004, TIG165_RI + 0.003], [TIG165_R - 0.004, TIG165_R + 0.003]]) { const l = add(TIG165, new THREE.Mesh(new THREE.RingGeometry(r0, r1, 48), chapa(INK)), 0, TIG165_Y + 0.001, 0, 0); l.rotation.x = -Math.PI / 2; }
  Object.assign(TIG165.userData, { fora, parede, fundo, borda, dentro: [parede, fundo], boca: fundo, vazia: fundo.material }); }
// ——— [174] ELENCO: NENHUM cartão novo (regra 191). O REI (o Filho do Homem) é o cartão de JESUS de 139/148/165 (túnica creme, barba e cabelo castanhos) com a COROA
//   de ouro do cartão do rei de 126/139 (o único coroado: regra 179); os ANJOS são os de 108/165 (silhuetas de luz com asas de pena, sem rosto e sem orelhas).
//   As NAÇÕES reunidas: seis cartões já aprovados, dois que vão para a DIREITA do Rei (os "benditos": fiel, vizinha) e dois para a ESQUERDA (colega, pai); o vizinho é quem ACOLHE o viajante na lembrança.
//   PELES (regra CB/PE): o lado da ESQUERDA nunca mais escuro que o da direita (média 160,1 contra 147,3: o mais claro dos dois lados); os mais escuros do elenco
//   são o fiel e o vizinho (benditos). Os PEQUENINOS (com dignidade, sem estereótipo: túnica simples, nada de remendo, nada de corpo magro): o velho (povo1) com fome,
//   o homem (homem) com sede e o VIAJANTE (o jovem2 de 159 com o capuz de estrada: o forasteiro) ———
Object.assign(ELENCO.jesus, { coroa: '#f2c230' });
const DIR174 = ['fiel', 'vizinha'], ESQ174 = ['colega', 'pai'], NACOES174 = [...ESQ174, ...DIR174];
const PEQ174 = { fome: 'povo1', sede: 'homem', fora: 'jovem2' };
// o VIAJANTE (o forasteiro): o jovem2 de 159 (túnica creme) com o CAPUZ claro de estrada (o capuz é peça aprovada dos cartões; sem cajado: a regra de 108 não deixa nada na mão)
Object.assign(ELENCO.jovem2, { capuz: '#c8b48a' });
// ═════════ [174] LUGARES e ADEREÇOS próprios. Só peças JÁ aprovadas do motor: o MONTE de 165 (o topo plano de capim, onde fica o TRONO), a PLANÍCIE de 159 (as LEMBRANÇAS
//   do que cada um fez: o pão, o copo d'água, o viajante — sem as tendas da Babilônia), o TRONO de ouro de 100/101/122/139 (as mesmas caixas, as mesmas cores), a OVELHA
//   de 043/070/115/161 (lã em nuvem, cara escura, orelhas de lado). ÚNICO acréscimo de desenho (regra 191, olhado de perto): o BODE, montado com as MESMAS peças 3D da
//   ovelha (esferas, cilindros e o contorno do motor): corpo LISO (sem a lã em nuvem), CHIFRES curvos para trás, BARBICHA, orelhas caídas e o rabinho em pé — a silhueta
//   de perfil diz "bode" sem cor nenhuma. A pelagem do bode é CLARA (creme), a da ovelha branca: nenhum lado marcado por cor escura (regra CB) ═════════
// ——— o TRONO no fundo do topo do monte (no FUNDO do topo, bem atrás das nações: visto do alto, o Rei fica ACIMA das cabeças delas na tela, nunca atrás de uma): as MESMAS peças do trono
//   de 100/101/122/139 (o pedestal de pedra clara, o assento de OURO com a almofada ROXA, os braços de ouro, caixas com o contorno do motor), virado para a frente (+z),
//   nas medidas de quem SENTA nele: o assento RASO (0,25 m) e BAIXO (a almofada a 0,41 m: a altura do colo do cartão sentado), os braços a 0,60 m. O ENCOSTO é ALTO e
//   ESTREITO como o espaldar de um trono: um pano ROXO (a cor da almofada, escuro: nunca uma placa clara ou dourada atrás da cabeça, nada de auréola — regras 13/28/116)
//   entre dois PILARES de ouro, com a travessa de ouro bem ACIMA da cabeça (as arestas longe dela: regras 109/139) ———
const THR = [MTX, -8.3];
const TRONO174 = new THREE.Group(); scene.add(TRONO174); TRONO174.position.set(THR[0], 0, THR[1]); TRONO174.visible = false;
const THR_PED = 0.11, THR_ASS = 0.41, THR_BRACO = 0.60, THR_ENC = 2.4, THR_PROF = 0.25, THR_LARG = 2.6;   // o topo do pedestal, da almofada, dos braços e do espaldar; a profundidade e a largura
const THR_PARTES = {};
{ const ouro = toon('#e0b040'), roxo = toon('#5a2e86');
  THR_PARTES.base = add(TRONO174, new THREE.Mesh(box(1.3, THR_PED, 0.8), toon('#c8a878')), 0, THR_PED / 2, 0.12, 0.02);   // o PEDESTAL baixo (os pés do Rei pousam nele, na frente do assento)
  THR_PARTES.corpo = add(TRONO174, new THREE.Mesh(box(0.95, THR_ASS - 0.05 - THR_PED, THR_PROF), ouro), 0, (THR_PED + THR_ASS - 0.05) / 2, 0, 0.02);
  THR_PARTES.assento = add(TRONO174, new THREE.Mesh(box(0.86, 0.05, THR_PROF - 0.02), toon('#6a3a9a')), 0, THR_ASS - 0.025, 0.0, 0.012);   // a ALMOFADA roxa
  THR_PARTES.bracos = [-1, 1].map(s => add(TRONO174, new THREE.Mesh(box(0.11, THR_BRACO - THR_PED, THR_PROF), ouro), s * 0.48, (THR_PED + THR_BRACO) / 2, 0, 0.012));
  const zE = -THR_PROF / 2 - 0.05;
  THR_PARTES.encosto = add(TRONO174, new THREE.Mesh(box(THR_LARG - 0.2, THR_ENC - THR_PED - 0.1, 0.06), roxo), 0, (THR_PED + THR_ENC - 0.1) / 2, zE, 0.02);   // o pano roxo do espaldar
  THR_PARTES.pilares = [-1, 1].map(s => add(TRONO174, new THREE.Mesh(box(0.1, THR_ENC - THR_PED, 0.1), ouro), s * (THR_LARG / 2 - 0.05), (THR_PED + THR_ENC) / 2, zE, 0.012));
  THR_PARTES.travessa = add(TRONO174, new THREE.Mesh(box(THR_LARG, 0.1, 0.1), ouro), 0, THR_ENC - 0.05, zE, 0.012); }
const REI_P = [THR[0], THR[1] + THR_PROF / 2 + 0.02];   // o cartão do Rei: rente à frente do assento, os pés no pedestal
// ——— a OVELHA aprovada (a mesma função de 161: copiada, sem mudança de desenho) ———
const SOMBRA174 = new THREE.MeshBasicMaterial({ color: '#1a1420', transparent: true, opacity: 0.22, depthWrite: false });
function ovelha174(la = '#fbf8f0', cara = '#3a3036') {
  const G = new THREE.Group(); scene.add(G); G.visible = false;
  const L = toon(la), C = toon(cara);
  const sombra = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20), SOMBRA174); sombra.rotation.x = -Math.PI / 2; sombra.position.y = 0.04; sombra.scale.set(1.1, 0.6, 1); G.add(sombra);
  const corpo = new THREE.Group(); G.add(corpo);
  const tufos = [[0, .56, 0, .3], [-.24, .58, .1, .24], [.22, .6, -.08, .24], [-.08, .76, 0, .25], [.14, .74, .1, .22], [-.3, .54, -.1, .22], [.28, .55, .12, .2], [0, .52, -.16, .22], [-.04, .5, .16, .22]];
  tufos.forEach(([dx, dy, dz, r]) => add(corpo, new THREE.Mesh(nuvem(r), L), dx, dy, dz, 0.018));
  const pernas = [];
  for (const [dx, dz] of [[-.22, .12], [-.22, -.12], [.22, .12], [.22, -.12]]) { const p = new THREE.Group(); p.position.set(dx, 0.38, dz); G.add(p);
    add(p, new THREE.Mesh(cil(.045, .04, .34, 7), C), 0, -0.17, 0, 0.012); add(p, new THREE.Mesh(cil(.05, .055, .06, 8), toon('#1e1820')), 0, -0.34, 0, 0.008); pernas.push(p); }
  const Hd = new THREE.Group(); Hd.position.set(0.36, 0.74, 0); G.add(Hd);
  add(Hd, new THREE.Mesh(esfera(.15, 14, 10), C), 0.08, 0, 0, 0.014).scale.set(1.25, 1.05, .95);
  add(Hd, new THREE.Mesh(nuvem(.11), L), -0.02, 0.14, 0, 0.012);
  for (const s of [-1, 1]) {
    const o = add(Hd, new THREE.Mesh(esfera(1, 10, 8), C), 0.0, 0.04, s * 0.19, 0.012); o.scale.set(0.05, 0.035, 0.11); o.rotation.x = s * 0.35;
    add(Hd, new THREE.Mesh(esfera(.048, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.16, 0.04, s * 0.085, 0.008);
    add(Hd, new THREE.Mesh(esfera(.028, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), 0.195, 0.04, s * 0.1, 0);
    add(Hd, new THREE.Mesh(esfera(.009, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.215, 0.055, s * 0.105, 0);
  }
  add(Hd, new THREE.Mesh(esfera(.03, 8, 6), toon('#c8a8a8')), 0.255, -0.06, 0, 0).scale.set(0.6, 0.5, 1.4);
  const rabo = add(G, new THREE.Mesh(nuvem(.08), L), -0.4, 0.62, 0, 0.01);
  return { G, H: Hd, pernas, corpo, rabo, sombra, tipo: 'ovelha', cores: [la, cara] };
}
// ——— o BODE: as MESMAS peças (esfera, cilindro, contorno 0,018/0,012), no tamanho da ovelha: o corpo é UMA esfera alongada LISA (sem tufos), as pernas mais finas e
//   compridas, a cabeça mais estreita com a BARBICHA (cone para baixo), os dois CHIFRES (cones curvados para trás), as orelhas CAÍDAS e o rabinho EM PÉ ———
function bode174(pelo = '#f8f0dc', cara = '#e6d4b4', chifre = '#b89a6a') {   // [rev 1] CB (só o corpo): o pelo a ≥ 241 de luminância (antes #efe2c8 = 227, 21 abaixo da lã da ovelha: a pelagem do bode MARCADA pela cor escura); o bode se lê pelos chifres e pela barbicha
  const G = new THREE.Group(); scene.add(G); G.visible = false;
  const Pm = toon(pelo), Cm = toon(cara), Hm = toon(chifre);
  const sombra = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20), SOMBRA174); sombra.rotation.x = -Math.PI / 2; sombra.position.y = 0.04; sombra.scale.set(1.1, 0.55, 1); G.add(sombra);
  const corpo = new THREE.Group(); G.add(corpo);
  add(corpo, new THREE.Mesh(esfera(.3, 16, 12), Pm), 0, 0.6, 0, 0.018).scale.set(1.45, 0.78, 0.72);
  add(corpo, new THREE.Mesh(esfera(.12, 12, 8), Pm), 0.3, 0.72, 0, 0.012).scale.set(1.1, 1.3, 0.9);   // o pescoço
  const pernas = [];
  for (const [dx, dz] of [[-.25, .1], [-.25, -.1], [.25, .1], [.25, -.1]]) { const p = new THREE.Group(); p.position.set(dx, 0.44, dz); G.add(p);
    add(p, new THREE.Mesh(cil(.036, .03, .4, 7), Pm), 0, -0.2, 0, 0.012); add(p, new THREE.Mesh(cil(.04, .045, .05, 8), toon('#6a5a48')), 0, -0.405, 0, 0.008); pernas.push(p); }
  const Hd = new THREE.Group(); Hd.position.set(0.4, 0.86, 0); G.add(Hd);
  add(Hd, new THREE.Mesh(esfera(.12, 14, 10), Cm), 0.08, 0, 0, 0.014).scale.set(1.45, 0.95, 0.8);
  add(Hd, new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.13, 8), Cm), 0.17, -0.15, 0, 0.01).rotation.z = Math.PI;   // a BARBICHA (a ponta para baixo)
  for (const s of [-1, 1]) {
    const ch = new THREE.Group(); ch.position.set(-0.02, 0.09, s * 0.05); ch.rotation.set(s * 0.15, 0, 0.75); Hd.add(ch);   // o CHIFRE: dois cones em arco para trás
    add(ch, new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.12, 8), Hm), 0, 0.06, 0, 0.01);
    const c2 = add(ch, new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.1, 8), Hm), -0.03, 0.15, 0, 0.008); c2.rotation.z = 0.6;
    const o = add(Hd, new THREE.Mesh(esfera(1, 10, 8), Cm), -0.02, -0.02, s * 0.13, 0.012); o.scale.set(0.045, 0.1, 0.03); o.rotation.x = s * 0.5;   // a orelha CAÍDA
    add(Hd, new THREE.Mesh(esfera(.04, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.13, 0.04, s * 0.07, 0.008);
    add(Hd, new THREE.Mesh(esfera(.024, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), 0.16, 0.04, s * 0.08, 0);
    add(Hd, new THREE.Mesh(esfera(.008, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.177, 0.052, s * 0.085, 0);
  }
  add(Hd, new THREE.Mesh(esfera(.025, 8, 6), toon('#c8a8a8')), 0.25, -0.04, 0, 0).scale.set(0.6, 0.5, 1.3);
  const rabo = add(G, new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.14, 8), Pm), -0.44, 0.72, 0, 0.01); rabo.rotation.z = 0.5;   // o rabinho EM PÉ
  return { G, H: Hd, pernas, corpo, rabo, sombra, tipo: 'bode', cores: [pelo, cara] };
}
// o bicho no chão (função PURA de t, regra 198): x, z, ry (0 = de perfil olhando +x), y (o chão), s (escala), walk (fase do passo; undefined = parado)
function bicho174(a, x, z, ry, t, { s = 0.85, y = 0, walk, cab = 0 } = {}) {
  a.G.visible = true; a.G.position.set(x, y, z); a.G.rotation.set(0, ry, 0); a.G.scale.setScalar(s); a.sombra.visible = true;
  a.pernas.forEach((p, i) => { p.rotation.z = walk === undefined ? 0 : 0.45 * Math.sin(walk + (i % 2 ? 0 : Math.PI) + (i < 2 ? 0 : Math.PI)); });
  const h0 = a.tipo === 'bode' ? 0.86 : 0.74; a.H.position.y = h0 - 0.16 * cab; a.H.rotation.set(0, 0, -0.8 * cab + Math.sin(t * 1.3 + x) * 0.04);
  a.G.updateMatrixWorld(true); }
// o REBANHO: 5 ovelhas e 5 bodes, MISTURADOS em três fileiras (em cada fileira os bodes à ESQUERDA das ovelhas: ninguém atravessa ninguém quando o rebanho se separa)
const OVELHAS174 = Array.from({ length: 5 }, () => ovelha174());
const BODES174 = Array.from({ length: 5 }, () => bode174());
const BICHOS174 = [...OVELHAS174, ...BODES174];
// [174 · regras 109/126] a MURALHA da cidade de 159 (cidade(JX, JZ): o muro, as ameias, as torres e a porta) NUNCA aparece em 174: a planície das lembranças é só capim
//   e os morros ao fundo (a aresta do muro cortava as cabeças no 10/11/12/16/20/21). Escondida em TODO quadro (p_reset174); atrás dela só os morros (z −150)
const CIDADE174 = scene.children.filter(o => o.isMesh && Math.abs(o.position.x - JX) < 26 && Math.abs(o.position.z - JZ) < 3 && o.position.y > 0.5);


const ESC = {};
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.25, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q };
}
// pessoa, rosto real da pose e brilho no peito: de 058-visao-jope (lição 051)
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
const _pose = {};
const _maos = {};   // [064] onde estão as mãos de cada um (mundo), para a AUDIT
function poe(k, x, z, y = 0) { const m = cards[k].m; m.position.set(x, y, z); m.scale.setScalar(ESC[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
function pessoa(k, x, z, p, luzc, y = 0) {
  if (p.pao && p.paoFrente === undefined) p = { ...p, paoFrente: true };
  if (DISC.includes(k) && p.pesDescalcos === undefined) p = { ...p, pesDescalcos: true };   // [087] "nem sandália": os discípulos andam descalços   // [066] o pão na frente da barba
  const c = cards[k]; poe(k, x, z, y); c.m.visible = true; c.m.material.color.set(luzc);
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, e: p.e, anda: p.walk !== undefined && !p.sacode, walk: p.walk, lean: p.lean || 0, bob: p.bob || 0, cima: p.cima || 0,
    look: p.look || 0, cabeca: p.cabeca || 0, obede: !!p.obede, obedeEsc: p.obedeEsc ?? (p.obede ? 0.6 : 0), arms: { armL: p.armL ?? 0.2, bendL: p.bendL ?? 0.12, armR: p.armR ?? 0.2, bendR: p.bendR ?? 0.12 } };   // [064] campos da AUDIT de carinho/bebê
  Object.assign(_pose[k], { palmasK: p.palmasK === undefined ? 1 : p.palmasK, cajado: !!p.cajado, carta: !!p.carta, lanca: p.lanca !== undefined && p.lanca !== null, desc: !!p.pesDescalcos, concha: p.concha || null, segura: !!(p.pao || p.paoMao || p.calice || p.segura), palmas: p.palmas || null, dedo: !!p.dedo, blink: !!p.blink, frente: p.bracoFrente || null, luz: !!ELENCO[k].luz, aceno: p.aceno || 0, nega: p.nega || 0, queixo: p.queixo || 0, ergue: p.ergue || 0, ora: !!p.ora, abracaSaco: p.sacoAbraco !== undefined, bebeAcordado: !!p.bebeAcordado, obedeY: p.obedeY || 0, obedeX: p.obedeX || 0, bracoNu: !!p.bracoNu, semOrelhas: !!p.semOrelhas, solas: !!p.solas, dedoE: !!p.dedoE, decreto: !!p.decreto, perg: !!p.pergaminho });   // [085] AUDIT do bebê (sempre dormindo, no colo, manto fechado)   // [077] ora: mãos postas de propósito   // [075] rosto real (lágrimas)   // [070] segura (ovelhinha), palmas e dedo (AUDIT de ameaça)   // [066] AUDIT de "receber"
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
  _maos[k] = [-1, 1].map(sd => { const [u, v] = bracoPos({ armL: p.armL ?? 0.3, bendL: p.bendL ?? -0.3, armR: p.armR ?? 0.3, bendR: p.bendR ?? -0.3 }, sd).mao; return poseCartao(k, u, v); });   // [064] mãos no mundo (AUDIT: mão de outro no rosto)
}
// [064] posição do ombro, cotovelo e mão no cartão para um jogo de ângulos (a mesma geometria do toon2.js)
function bracoPos(p, side, desc = 0) { const sx = OMBRO[side], a1 = side > 0 ? p.armR : -p.armL, a2 = side > 0 ? a1 + p.bendR : a1 - p.bendL;
  const ex = sx + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120; return { sh: [sx, 455 + desc], cot: [ex, ey + desc], mao: [ex + Math.sin(a2) * 120, ey + Math.cos(a2) * 120 + desc] }; }
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * s, m.position.z - r * Math.sin(a)); }
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * s)]; }
function poseCartao(k, u, v) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180;
  const v1 = v + 210 * (po.aj || 0) + 150 * (po.aj ? 0 : po.sd || 0) + (po.bob || 0) * 1000, du = u - 300, dv = v1 - 975;
  return doCartao(k, 300 + du * Math.cos(a) - dv * Math.sin(a), 975 + du * Math.sin(a) + dv * Math.cos(a)); }
const rostoCartao = (k, du = 0, dv = 0) => poseCartao(k, 300 + du, 292 + dv);
const TOPO_V139 = { rei: 47, colega: 59, guarda: 66, sac: 59 };   // [139] o topo DESENHADO da coroa (v 52 − traço), do turbante (64) e do penacho do capacete (86 − 16): as checagens de aresta/borda medem no desenho
const topoCartao = k => poseCartao(k, 300, TOPO_V139[k] ?? 150);
// ponto ATRÁS do cartão (afastado da câmera): onde o fio entra no peito ou na mão sem passar na frente do corpo
const frente = (P, d = 0.05) => atras(P, -d);   // [revisão v63] destino das contas: À FRENTE do cartão, nunca atrás
const atras = (P, d = 0.08) => { const b = V3(0, 0, -1).applyQuaternion(cam.quaternion); b.y = 0; b.normalize(); return P.clone().add(b.multiplyScalar(d)); };
// luz ATRÁS do peito (lições 045/046): sai pelas bordas do corpo, nunca por cima do rosto. tipo 'q' = quente, 'b' = branca (o Espírito)
function glowPeito(k, o, s = 0.9, v = 560, tipo = 'q') { if (o <= 0.001) return; const P = atras(poseCartao(k, 300, v), 0.12), sc = cards[k].m.scale.x, m = glowT(tipo, P.x, P.y, P.z, s * sc, o, s * sc * 1.05); if (m) m.userData.dono = k; return m; }   // [055/064] dono do glow: AUDIT de auréola
const passo = (t, f = 6.5, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const OMBRO = { '-1': 214, '1': 386 };
// ik de 049: cotovelo dobrando para fora, mas nunca acima do ombro (lição 029)
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, fora = side * (Math.sin(a1) - Math.sin(phi)) > 0, sc = (fora ? 1 : 0) + (Math.cos(a1) < -0.1 ? -2 : 0) + 0.1 * Math.cos(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
// [regra 5 · 062 refeito] interpola o ALVO da mão (o punho no cartão), nunca os ângulos: a mão anda em linha reta de A até B e o ik resolve o braço a cada quadro.
// Palmas/dedo do destino só aparecem depois da metade do caminho.
const _angPad = P => ({ armL: P.armL ?? 0.3, bendL: P.bendL ?? -0.3, armR: P.armR ?? 0.3, bendR: P.bendR ?? -0.3 });
// ik com o RAMO escolhido (s = +1 / −1): o mesmo cálculo do ik(), sem a escolha automática do cotovelo
function ikRamo(side, u, v, s) { const sx = OMBRO[side], dx = u - sx, dv = v - 455, d = Math.min(Math.hypot(dx, dv), 240), phi = Math.atan2(dx, dv), al = Math.acos(d / 240), a1 = phi + s * al, a2 = phi - s * al;
  return side < 0 ? { armL: a1 * side, bendL: (a2 - a1) * side } : { armR: a1 * side, bendR: (a2 - a1) * side }; }
// de que ramo é uma pose parada (a solução mais próxima dos ângulos dela)
function ramoDe(P, side) { const [u, v] = bracoPos(P, side).mao, nA = side < 0 ? 'armL' : 'armR', nB = side < 0 ? 'bendL' : 'bendR';
  return [1, -1].map(s => [s, ikRamo(side, u, v, s)]).sort((x, y) => (Math.abs(x[1][nA] - P[nA]) + Math.abs(x[1][nB] - P[nB])) - (Math.abs(y[1][nA] - P[nA]) + Math.abs(y[1][nB] - P[nB])))[0][0]; }
// Mesmo ramo nas duas pontas: a mão anda em linha reta de A até B. Ramos diferentes (cotovelo para fora na mesa, para dentro na palma aberta):
// a mão passa por W, o ponto de braço ESTICADO entre as duas direções, onde os dois ramos coincidem, e o braço não dá salto.
const misturaPose = (A, B, k) => { const o = {}, pa = _angPad(A), pb = _angPad(B);
  for (const sd of [-1, 1]) { const nA = sd < 0 ? 'armL' : 'armR', nB = sd < 0 ? 'bendL' : 'bendR';
    if (k <= 0) { o[nA] = pa[nA]; o[nB] = pa[nB]; continue; } if (k >= 1) { o[nA] = pb[nA]; o[nB] = pb[nB]; continue; }
    const a = bracoPos(pa, sd).mao, b = bracoPos(pb, sd).mao, ra = ramoDe(pa, sd), rb = ramoDe(pb, sd);
    let alvo, ramo;
    if (ra === rb) { alvo = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; ramo = ra; }
    else { const sx = OMBRO[sd], fa = Math.atan2(a[0] - sx, a[1] - 455), fb = Math.atan2(b[0] - sx, b[1] - 455), f = (fa + fb) / 2, Wp = [sx + 240 * Math.sin(f), 455 + 240 * Math.cos(f)];
      alvo = k < 0.5 ? [lerp(a[0], Wp[0], k * 2), lerp(a[1], Wp[1], k * 2)] : [lerp(Wp[0], b[0], k * 2 - 1), lerp(Wp[1], b[1], k * 2 - 1)]; ramo = k < 0.5 ? ra : rb; }
    Object.assign(o, ikRamo(sd, alvo[0], alvo[1], ramo)); }
  const P = k > 0.5 ? B : A; if (P.palmas) o.palmas = P.palmas; if (P.dedo) o.dedo = P.dedo; if (P.concha) o.concha = P.concha; return o; };
const MESA_M = { ...ik(-1, 250, 640), ...ik(1, 350, 640) };                     // mãos pousadas no tampo
const PEITO = { ...ik(-1, 250, 640), ...ik(1, 372, 505) };                      // [regra 4] sentado: a mão direita no peito (v ≈ 505), ao lado da barba
// [062 · regra 4] mão no MEIO do peito para os discípulos (sem barba longa): o alvo fica a ~0,1 m do ombro para dentro, e o cotovelo cai PARA FORA e para baixo.
// Em 49,0 s o PEITO antigo (372, 505), colado no ombro, dobrava o braço para o lado e o cotovelo de João entrava em Pedro. A mão sai do lado de FORA do par:
// Pedro (à direita na tela) usa a direita e João (à esquerda) usa a esquerda.
const PEITO_D = { ...ik(-1, 250, 640), ...ikRamo(1, 330, 505, 1) };            // cotovelo em (430, 567)
const PEITO_E = { ...ikRamo(-1, 280, 505, -1), ...ik(1, 350, 640) };           // cotovelo em (179, 570)
// [revisão v63 · 5] Jesus: a mão no peito ABAIXO da barba (v 585), palma à vista; o PEITO antigo (372, 505) sumia sob a barba
const PEITO_J = { ...ik(-1, 250, 640), ...ik(1, 360, 585), palmas: 'd' };
// [revisão v63 · 2/3, regra 32] RECEBER: as duas mãos juntas em concha, palmas PARA CIMA, acima do tampo (toon2 p.concha)
const CONCHA = { ...ik(-1, 262, 545), ...ik(1, 338, 545), concha: true };
const PEITO_P = { armL: 0.3, bendL: -0.3, ...ik(1, 330, 505) };                 // de pé: a mão direita no peito
const PALMA_D = { ...ik(-1, 250, 640), ...ik(1, 500, 560), palmas: 'd' };       // a mão direita aberta para quem está à direita na tela
const PALMA_E = { ...ik(1, 350, 640), ...ik(-1, 100, 560), palmas: 'e' };       // a mão esquerda aberta para a esquerda
const PALMA_ALTA = { ...ik(-1, 250, 640), ...ik(1, 470, 525), palmas: 'd' };    // a mão direita aberta, um pouco mais alta (recebe a luz), longe da cabeça
const PALMAS_S = { ...ik(-1, 140, 520), ...ik(1, 460, 520), palmas: true };     // sentado: as duas mãos abertas acima do tampo
const PALMAS_L = { ...ik(-1, 100, 545), ...ik(1, 500, 545), palmas: true };     // "tanta coisa": as duas mãos bem abertas
const NAO = { ...ik(-1, 250, 640), ...ik(1, 370, 520), palmas: 'd' };           // [regra 3] "não": a palma à frente do peito, nunca acima do ombro
const APONTA_D = { ...ik(-1, 250, 640), ...ik(1, 500, 520), dedo: true };   // [revisão v63 · 8] braço mais esticado para Jesus   // curto: o dedo fica à vista, antes do cartão de quem está na frente       // o dedo da mão direita apontando para a direita da tela
const ESPANTO_P = { ...ik(-1, 230, 590), ...ik(1, 370, 590), palmas: true };   // [revisão v63 · 13] mais baixo e junto ao corpo    // de pé: palmas abertas à frente do peito (maravilha)
const B = (t, s) => blinkAt(t, s) && !pertoChave(t);   // [073 · regra 66] nunca pisca a ±0,3 s de uma palavra-chave
// [revisão v63 · 12] troca de expressão SINCRONIZADA com uma piscada: olhos fechados por ±0,07 s em volta de T0 (a troca acontece com o olho fechado)
const troca = (t, T0, A, Bx) => ({ e: t < T0 ? A : Bx, blink: Math.abs(t - T0) < 0.07 && !pertoChave(t) });   // [077 revisão · ponto 10] a piscada da troca passa pelo mesmo filtro das palavras-chave
// [regra 11 · AUDIT] fala(t,a,b,A,B): A e B com os MESMOS olhos e sobrancelhas; a lista diz os olhos de cada fala* — par errado vira ERRO na AUDIT
const OLHOS_FALA = { falaChoque: 'choque', falaCalmo: 'calmo', falaAlegre: 'alegre', falaFirme: 'firme', falaConfuso: 'confuso', falaMedo: 'medo', falaTriste: 'sad', falaFocus: 'focus', falaCorajoso: 'corajoso' };
let _falaErr = [];
const fala = (t, a, b, A, B0) => { if (OLHOS_FALA[A] !== B0) _falaErr.push(`fala(${A} ↔ ${B0})`); return (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? A : B0; };

// ——— ambientes ———
const AMB = {
  sala: { top: '#1a2050', hor: '#3a4878', hs: '#ffe4c0', hg: '#6a4a3a', hi: 2.0, kc: '#ffc890', ki: 1.3, luz: '#fff2e2', fog: '#3a2a20', nuv: '#5a6488' },
  salaFria: { top: '#1a2050', hor: '#3a4878', hs: '#c4d0f2', hg: '#3a3a5a', hi: 1.75, kc: '#a8b8f0', ki: 1.0, luz: '#eaeef8', fog: '#2a2a40', nuv: '#5a6488' },
  memoria: { top: '#d8a860', hor: '#fbecc4', hs: '#fff0d0', hg: '#9a8458', hi: 2.1, kc: '#ffe0a8', ki: 1.8, luz: '#fff2dc', fog: '#f4dcaa', nuv: '#fff4e0' },
  pasto: { top: '#4a8ee0', hor: '#d4ecf8', hs: '#fff6e6', hg: '#8a7a58', hi: 2.1, kc: '#fff0d8', ki: 1.8, luz: '#fff8ee', fog: '#f0e4c8', nuv: '#ffffff' },
  dia: { top: '#3a86e0', hor: '#d8ecf6', hs: '#fff4e6', hg: '#8a7a58', hi: 2.2, kc: '#fff0d8', ki: 1.9, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
  crepusculo: { top: '#3a3a80', hor: '#f09050', hs: '#ffc8a0', hg: '#5a4050', hi: 1.6, kc: '#ff9a60', ki: 1.3, luz: '#ffe0d0', fog: '#c08070', nuv: '#f0a080' },
  porDoSol: { top: '#4a3a7a', hor: '#ff9848', hs: '#ffb880', hg: '#5a3a40', hi: 1.5, kc: '#ff8a48', ki: 1.2, luz: '#ffe0d0', fog: '#d08058', nuv: '#ffa070' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  return m(a.luz, b?.luz);
}
// ——— câmera ———
let _alvo = V3(0, 0, 0), _camKey = '';
function camAt(p, l, fov = 42, spec = true) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); _alvo = V3(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); _camKey = [...p, ...l, fov].map(v => v.toFixed(3)).join(',');
  if (spec) _camSpec = { a: _t, b: _t + 1e-3, f: () => camAt(p, l, fov, false) }; }   // [075] a câmera do plano (para decidir quem fica no plano e as nuvens)
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov, spec = true) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k), false);
  if (spec) _camSpec = { a, b, f: tt => camMove(tt, a, b, p0, p1, l0, l1, fov, fov1, false) }; }
// câmera a partir do alvo: yaw em graus (0 = de frente, + = da direita), distância horizontal d, altura da câmera acima do alvo dy
const pos = (alvo, yaw, d, dy) => [alvo[0] + Math.sin(yaw * Math.PI / 180) * d, alvo[1] + dy, alvo[2] + Math.cos(yaw * Math.PI / 180) * d];
const camR = () => V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize();
// ——— mãos e objetos (de 066) ———
function uvVis(k, Wp, sd = 0) { const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)), C = cam.position, d = Wp.clone().sub(C);
  const tt = n.dot(m.position.clone().sub(C)) / n.dot(d), Q = C.clone().add(d.multiplyScalar(tt)), [u, v] = paraCartao(k, Q); return [u, v - 150 * sd]; }
const ikOut = (side, u, v) => { const r = [1, -1].map(q => ikRamo(side, u, v, q)), c = r.map(x => bracoPos({ ...SOLTO, ...x }, side).cot[0] * side); return c[0] >= c[1] ? r[0] : r[1]; };
// [070] a mão anda em linha reta de A até B com o RAMO do cotovelo FIXO (o do gesto: a pose com a mão mais alta), do primeiro ao último quadro: o cotovelo nunca troca de lado (regra 48)
const ramoGesto = (A, B, sd) => { const a = bracoPos(_angPad(A), sd).mao, b = bracoPos(_angPad(B), sd).mao; return ramoDe(_angPad(a[1] < b[1] ? A : B), sd); };
const reta = (A, B, k) => { k = clamp(k); const o = {}, pa = _angPad(A), pb = _angPad(B);
  for (const sd of [-1, 1]) { const nA = sd < 0 ? 'armL' : 'armR', nB = sd < 0 ? 'bendL' : 'bendR', a = bracoPos(pa, sd).mao, b = bracoPos(pb, sd).mao;
    if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1) { o[nA] = pa[nA]; o[nB] = pa[nB]; continue; }
    Object.assign(o, ikRamo(sd, lerp(a[0], b[0], k), lerp(a[1], b[1], k), ramoGesto(A, B, sd))); }
  const P = k > 0.5 ? B : A; for (const f of ['palmas', 'dedo', 'concha']) if (P[f]) o[f] = P[f]; return o; };
function ikFora(side, u, v) { const op = [1, -1].map(s => { const r = ikRamo(side, u, v, s), P = { ...SOLTO, ...r }, c = bracoPos(P, side).cot; return { r, sc: side * c[0] + (c[1] < 455 ? -999 : 0) }; }); return op.sort((a, b) => b.sc - a.sc)[0].r; }
const SOLTO_P = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const SOLTO_O = SOLTO_P;   // as mãos caídas, já resolvidas pelo ikOut (o mesmo ramo dos gestos: o cotovelo nunca troca de lado)
// poses de pé
const TU_N = { ...SOLTO_O, ...ikFora(1, 545, 588), concha: 'd' };   // [070 revisão · regra 3] "tu és esse homem": o braço estendido para Davi, à altura do peito, palma para CIMA, a ponta dos dedos para ele
const PALMA_N = { ...SOLTO_O, ...ikFora(1, 482, 548), palmas: 'd' };        // [regra 3 · "tu és esse homem"] a palma aberta para Davi, à altura do peito, cotovelo baixo; nunca o dedo
const ABRE_N = { ...ikFora(-1, 245, 548), ...ikFora(1, 355, 548), concha: true };   // [070 revisão 3] as duas mãos abertas À FRENTE do peito, palmas para cima   // "lembra tudo": as duas mãos abertas à frente do peito
const CONCHA_N = { ...SOLTO_O, ...ikFora(1, 470, 575), concha: 'd' };       // "foi perdoado": a mão em concha, palma para cima, estendida para Davi
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };       // mãos postas (de 040-samuel)
const ABRE_D = { ...ikFora(-1, 100, 525), ...ikFora(1, 500, 525), palmas: true };  // "tudo": Davi abre os braços
const EXPLICA_D = { ...SOLTO_O, ...ikFora(1, 430, 610), palmas: 'd' };      // "nem tenta se justificar": a mão começa a subir e desiste
const LANCA_S = { armL: 0.3, bendL: -0.3, ...ikFora(1, 485, 600) };   // a mão fora do corpo: a lança em pé fica à vista, ao lado da cabeça          // Saul com a lança em pé na mão direita
const corre = (t, f = 9) => { const s = Math.sin(t * f); return { armL: 0.25 + 0.8 * s, bendL: -1.1, armR: 0.25 - 0.8 * s, bendR: -1.1, walk: t * f, bob: -Math.abs(Math.sin(t * f)) * 0.02, lean: 10 }; };
// o centro do peito de k, puxado para a frente do cartão (onde a ovelhinha fica no colo)
const peitoW = (k, v = 530, d = 0.26) => frente(poseCartao(k, 300, v), d);
const OVE_S = 0.6, OVE_C = 0.6 * OVE_S;   // escala da ovelhinha e a altura do centro do corpo acima dos pés
function ovelhinhaEm(C, t, ry = -0.75, s = OVE_S) { bicho(OVELHINHA, C.x, C.z, ry, t, { s, y: C.y - 0.6 * s, pernas: 0.6 }); }
// as duas mãos de k nos lados da ovelhinha (centro C, no mundo): o alvo é onde o lado da ovelha APARECE no plano do cartão
const S_OUT = { '-1': ramoDe({ ...SOLTO_P, ...ikFora(-1, 250, 540) }, -1), '1': ramoDe({ ...SOLTO_P, ...ikFora(1, 350, 540) }, 1) };
function maosEm(k, C, w = 0.15) { const Rr = camR(), a = uvVis(k, C.clone().addScaledVector(Rr, -w)), b = uvVis(k, C.clone().addScaledVector(Rr, w)); return { ...ikRamo(-1, a[0], a[1] + 20, S_OUT['-1']), ...ikRamo(1, b[0], b[1] + 20, S_OUT['1']) }; }
const maosDe = P => [bracoPos(_angPad(P), -1).mao, bracoPos(_angPad(P), 1).mao];
const mixMaos = (A, B, k) => { const [a0, a1] = maosDe(A), [b0, b1] = maosDe(B); return { ...ikRamo(-1, lerp(a0[0], b0[0], k), lerp(a0[1], b0[1], k), S_OUT['-1']), ...ikRamo(1, lerp(a1[0], b1[0], k), lerp(a1[1], b1[1], k), S_OUT['1']) }; };
// [070 revisão 3] juntar as mãos no peito a partir do braço solto: o cotovelo fica junto do corpo e só o antebraço sobe (interpola o ângulo do cotovelo; o ombro quase não gira),
//   em vez de levar a mão em reta pela cintura (que abria o cotovelo e lia "mão na cintura"). O dobrar fica sempre do mesmo lado (bend negativo do começo ao fim): regra 48.
const flexiona = (A, B, k) => { k = clamp(k); const a = _angPad(A), b = _angPad(B), k1 = clamp(k / 0.7), k2 = clamp((k - 0.7) / 0.3);   // 1º só o antebraço sobe (cotovelo parado junto do corpo), depois o ombro acomoda
  return { armL: lerp(a.armL, b.armL, k2), bendL: lerp(a.bendL, b.bendL, k1), armR: lerp(a.armR, b.armR, k2), bendR: lerp(a.bendR, b.bendR, k1) }; };

// ═════════ [075] a CHUVA DE LUZ: n gotas douradas descem de FORA do quadro (por fora da cabeça, do lado 'lado' da tela) e chegam às mãos em concha de k;
//   a da frente (ORB_LEAD) chega EXATAMENTE em tA (a palavra). Depois de chegar, cada gota encolhe dentro das mãos em 0,35 s (é recebida). ═════════
function maosConcha(k) { return frente(poseCartao(k, 300, 505), 0.09); }
// [075 revisão · ponto 7] a gota termina NA PALMA (do lado por onde ela desce), nunca no vão entre as mãos
function palma(k, sd) { const [u, v] = bracoPos(_pose[k].arms, sd).mao; return frente(poseCartao(k, u, v - 12), 0.09); }
let _chegadas = [];
function chuvaLuz(t, k, tA, n = 4, lado = 1, dur = 1.4, alto = 3.2, off = 0.62) {
  const D = palma(k, lado), Rr = camR(), s = cards[k].m.scale.x;
  const top = D.clone().addScaledVector(Rr, lado * off * s); top.y = D.y + alto;
  const mid = D.clone().addScaledVector(Rr, lado * 0.3 * s); mid.y = D.y + 0.14;
  const cv = new THREE.CatmullRomCurve3([top, mid, D], false, 'centripetal');
  let lead = null;
  for (let i = n - 1; i >= 0; i--) { const ta = tA - i * 0.32, u = (t - (ta - dur)) / dur; if (u < 0) continue;
    let m = null;
    if (u <= 1) { m = orbe(cv.getPointAt(u), 1); if (u > 0.97) _chegadas.push(k); }
    else { const a = (t - ta) / 0.35; if (a < 1) { m = orbe(D, 1 - a); _chegadas.push(k); } }
    if (i === 0) lead = m; }
  ORB_LEAD.visible = !!lead; if (lead) ORB_LEAD.position.copy(lead.position);
  return { destino: D, desde: tA - dur };
}

// ═════════ [075 · regra 12] LÁGRIMAS (de 072): gota azul com contorno, em 3D na frente do cartão; nasce na BORDA do contorno (|u − 300| = 150) na altura dos olhos,
//   sai para FORA (|u − 300| = 205) sempre descendo, e só então cai. O rosto real da pose (aceno, nega, QUEIXO) entra na conta. ═════════
const gotaCv = (() => { const c = canvas(64, 96), g = c.getContext('2d'); g.beginPath(); g.moveTo(32, 6); g.quadraticCurveTo(58, 56, 32, 88); g.quadraticCurveTo(6, 56, 32, 6); g.fillStyle = '#8fd4f6'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.ellipse(25, 52, 6, 12, 0.2, 0, 7); g.fill(); return c; })();
const GOTAS = Array.from({ length: 72 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.105), new THREE.MeshBasicMaterial({ map: tex(gotaCv), transparent: true, alphaTest: 0.05, depthWrite: false, fog: false })); m.renderOrder = 5; m.visible = false; scene.add(m); return m; });
let _go = 0;
function gota(P, s = 1) { const m = GOTAS[_go++]; if (!m) return; m.visible = true; m.position.copy(P); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); }
const aCam = (P, d) => P.clone().add(cam.position.clone().sub(P).normalize().multiplyScalar(d));   // ponto puxado d metros para a câmera, no raio dela (a projeção não muda)
const rotCard = (u, v, leanDeg) => { const a = leanDeg * Math.PI / 180, x = u - 300, y = v - 975; return [300 + x * Math.cos(a) - y * Math.sin(a), 975 + x * Math.sin(a) + y * Math.cos(a)]; };
function noDesenho(k, Wp, dy = 0, lean = 0) { const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)), C = cam.position, d = Wp.clone().sub(C);
  const tt = n.dot(m.position.clone().sub(C)) / n.dot(d), P = C.clone().add(d.multiplyScalar(tt)), [u, v] = paraCartao(k, P), [u2, v2] = rotCard(u, v, -lean); return [u2, v2 - dy]; }
const deslCabeca = po => (po.aceno || 0) + 58 * Math.min(1, po.queixo || 0) - 26 * (po.ergue || 0);   // quanto o ROSTO desce no cartão (aceno, queixo; o ergue sobe os traços)
function localCabeca(k, Wp) { const po = _pose[k] || {}, desce = 210 * (po.aj || 0) + (po.aj ? 0 : 150 * (po.sd || 0)) + (po.bob || 0) * 1000;
  const [u, v] = noDesenho(k, Wp, 0, po.lean || 0); return [u - (po.nega || 0), v - desce - deslCabeca(po)]; }
let _gotasReg = [];
// [085 revisão · regras 99/106/123/151] a LÁGRIMA nasce NO CANTO DE FORA DO OLHO (u = 300 ± 52, v = 285 no desenho, com o rosto real da pose) e DESCE pela bochecha,
//   rente ao rosto (|u − 300| de 52 até ~62, v até 285 + 95), com um RASTRO curto logo acima (≤ 1/4 da largura do olho, 11 px); no fim da bochecha ela ENCOLHE e some:
//   nenhuma gota na altura da orelha, nenhuma gota solta no ar. Corrigido AQUI (vale para todo plano que chora).
const OLHO_U = 52, OLHO_V = 285, OLHO_L = 44;   // canto de fora do olho e largura do olho (px do desenho)
function lagrimas(t, k, ts, chaoY = 0.05, esc = 1) {
  const po = _pose[k] || {}, ac = deslCabeca(po), ng = po.nega || 0, D = 0.9;
  for (const [i, t0] of ts.entries()) { const a = t - t0; if (a < 0 || a > D) continue; const s = i % 2 ? 1 : -1;
    const f = sm(Math.min(1, a / 0.7)), du = OLHO_U + 44 * f, dv = 6 + 32 * f;   /* [085 revisão 2] em DIAGONAL, do canto de fora do olho para a BORDA do rosto (|u−300| 52 → 96), parando em v ≈ 323, acima da linha da boca (≈ 345) */
    let u = 300 + ng + s * du, v = OLHO_V + ac + dv;
    if (TESTE === 'lagrimaLonge') u = 300 + ng + s * (OLHO_U + 48);
    if (TESTE === 'lagrimaNariz') u = 300 + ng + s * 20;
    if (TESTE === 'lagrimaBoca') { u = 300 + ng + s * lerp(OLHO_U, 32, f); v = OLHO_V + ac + lerp(6, 62, f); }
    const P = poseCartao(k, u, v); if (TESTE === 'lagrimaSobe' && a > 0.2) P.y += 0.1 * (a - 0.2);
    const fase = a < 0.08 ? 'olho' : 'desce', sc = (a < 0.08 ? 0.5 + 0.5 * a / 0.08 : 1) * (1 - sm(Math.max(0, (a - 0.72) / 0.18)));
    if (sc < 0.05) continue;
    for (const q of [4, 8]) if (a > 0.1) gota(aCam(poseCartao(k, u - s * 1.0 * q, v - 0.75 * q), 0.035), 0.16 * esc * sc);   // o RASTRO curto, na mesma diagonal (≤ 11 px)   // o RASTRO curto, colado logo acima (11 px)
    gota(aCam(P, 0.04), 0.42 * esc * sc);
    _gotasReg.push({ id: `${k}${i}@${t0}`, P: P.clone(), fase, dono: k });
  }
}
// ═════════ as COLUNAS DE LUZ (cilindros 3D aditivos, de 070/073): a da GRAÇA sobre o homem em Jerusalém (atrás e um pouco ao lado, do lado de FORA: regra 80) ═════════
function mkCil(r, h, cor, corMiolo, kC = 0.6, kM = 0.38) {
  const mk = (rr, c) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
    uniforms: { cor: { value: new THREE.Color(c) }, op: { value: 0 }, h2: { value: h / 2 } },
    vertexShader: `varying vec3 vN; varying vec3 vV; varying float vY; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.); vV = normalize(-mv.xyz); vY = position.y; gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `uniform vec3 cor; uniform float op; uniform float h2; varying vec3 vN; varying vec3 vV; varying float vY; void main(){ float f = pow(abs(dot(normalize(vN), normalize(vV))), 2.0); float base = smoothstep(-h2, -h2 + 0.4, vY); gl_FragColor = vec4(cor*op*f*base, 1.); }` });
  const G = new THREE.Group(); scene.add(G); const m1 = mk(r, cor), m2 = mk(r * 0.38, corMiolo);
  G.add(new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 28, 1, true), m1)); G.add(new THREE.Mesh(new THREE.CylinderGeometry(r * 0.38, r * 0.38, h, 20, 1, true), m2));
  const C = { G, r, h, o: 0, set(o) { G.visible = o > 0.01; m1.uniforms.op.value = kC * o; m2.uniforms.op.value = kM * o; C.o = o; } };
  G.visible = false; return C; }
const mkPoca = () => { const c = canvas(256, 256), g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, 'rgba(255,226,120,1)'); gr.addColorStop(0.6, 'rgba(255,214,90,.75)'); gr.addColorStop(1, 'rgba(255,210,80,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(new THREE.CircleGeometry(0.75, 40), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -3 })); m.rotation.x = -Math.PI / 2; m.scale.set(1.3, 0.85, 1); m.visible = false; scene.add(m); return m; };
function luzSobre(C, poca, o) { C.set(o); poca.visible = o > 0.01; poca.material.opacity = 0.75 * o; }
// [077] a COLUNA DE LUZ da oração: ATRÁS de Jesus (centrada nele, sai pelas bordas dos ombros), contínua de fora do quadro até a poça nos pés (regras 28/98/103)
// ═════════ [081] as COLUNAS DE LUZ (largas: mais que os ombros, com a poça à vista — regra 128): a da LIBERTAÇÃO atrás do homem (03) e a que ANDA junto dele (15/18) ═════════
const CIL_H = mkCil(0.8, 9, '#ffd070', '#fff0c8', 0.17, 0.045);   // [v82 rev] mais larga (1,6×) e mais suave (o brilho não salta no corte) CIL_H.G.position.set(0.18, 4.5, -0.1);
const POCA_H = mkPoca(); POCA_H.position.set(0.2, 0.045, 0.33); POCA_H.scale.set(1.15, 0.75, 1); CIL_H.poca = POCA_H;
const CIL_A = mkCil(0.5, 9, '#ffe090', '#fff4d8', 0.24, 0.06);
const POCA_A = mkPoca(); CIL_A.poca = POCA_A;
const CILS = [CIL_H, CIL_A];
// ═════════ FUMAÇA (sprites macias, creme quente, mistura normal) e POEIRA (da verga das portas). Entram em _parts: a AUDIT barra fumaça no rosto ═════════
const fumTx = (() => { const c = canvas(128, 128), g = c.getContext('2d'); const _mask = () => { g.globalCompositeOperation = 'destination-in'; const gr = g.createRadialGradient(64, 64, 8, 64, 64, 63); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(0.7, 'rgba(0,0,0,.6)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); g.globalCompositeOperation = 'source-over'; };   /* [v92 rev] alfa radial ZERADO na borda (nada de retângulo) */ for (let i = 0; i < 6; i++) { const x = 40 + rnd(i) * 48, y = 40 + rnd(i * 3) * 48, r = 26 + rnd(i * 5) * 22, gr = g.createRadialGradient(x, y, 2, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); } _mask(); return tex(c); })();
const FUMOS = Array.from({ length: 46 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: fumTx, transparent: true, depthWrite: false, depthTest: false, color: '#f2dcb8', opacity: 0 })); m.visible = false; scene.add(m); return m; });
let _fi = 0;
function fumo(x, y, z, s, o, cor = '#f2dcb8') { const m = FUMOS[_fi++]; if (!m || o <= 0.01) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = Math.min(0.85, o); m.material.color.set(cor); _parts.push(['fumaça', m]); }
// ——— ambientes novos ———
Object.assign(AMB, {
  templo: { top: '#1a2050', hor: '#3a4878', hs: '#ffe4c4', hg: '#4a2e3a', hi: 1.7, kc: '#ffd2a0', ki: 1.0, luz: '#fff0e0', fog: '#2a2030', nuv: '#5a6488' },
  palacio: { top: '#141838', hor: '#2a3460', hs: '#d8d0f0', hg: '#4a3a4a', hi: 1.6, kc: '#ffc890', ki: 0.85, luz: '#e8e0f4', fog: '#1a1420', nuv: '#5a6488' },
  memoria2: { top: '#a8804c', hor: '#d8b880', hs: '#e8d0a4', hg: '#706040', hi: 2.45, kc: '#e8c088', ki: 1.85, luz: '#e8d4b4', fog: '#c8a878', nuv: '#ecdcc0' },   // [075 revisão] lembrança mais baixa (brilho sem salto no corte)
  manha: { top: '#3a6cb8', hor: '#b4cce0', hs: '#ece2cc', hg: '#5a5840', hi: 1.7, kc: '#ffe4bc', ki: 1.4, luz: '#ece2d0', fog: '#b8c4b8', nuv: '#e8eae8' },   // [075 revisão] manhã mais baixa
  tarde: { top: '#3a5aa0', hor: '#f4b070', hs: '#ffd8b0', hg: '#5a4a40', hi: 1.7, kc: '#ffb070', ki: 1.4, luz: '#fff0e0', fog: '#d89a70', nuv: '#ffc898' },
});
Object.assign(AMB, { campo: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff2e0', hg: '#7a7450', hi: 1.85, kc: '#fff0d4', ki: 1.55, luz: '#fff6ea', fog: '#d6e0dc', nuv: '#ffffff' },   // [077] a tarde clara da encosta (céu azul → azul-claro: nunca cinza)
  lembra: { top: '#c0904c', hor: '#f0d8a0', hs: '#fff0d0', hg: '#8a7450', hi: 1.95, kc: '#ffe0a8', ki: 1.55, luz: '#fff0d8', fog: '#e8d0a0', nuv: '#fff4e0' },   // [077] a metáfora (tom de lembrança dourada; brilho igual ao da encosta: regra 99)
  gelo: { top: '#2a3474', hor: '#a492c4', hs: '#c8c4e4', hg: '#3a3450', hi: 1.45, kc: '#c0b0e0', ki: 0.95, luz: '#e6e0f0', fog: '#5a5070', nuv: '#8a84a8' } });   // [077] o "gelo": entardecer frio (azul → lilás, nunca cinza)
// ——— [081 · regra 111] TABELA DE LUMINÂNCIA por ambiente (média do quadro, medida com brilho.mjs): praça ~150; nublado (a briga) ≥ 120 sem salto > 30 no corte;
//     lembrança (moldura dourada) ~ a praça (regra 99) ———
Object.assign(AMB, {
  praca: { top: '#3a86e0', hor: '#d8ecf6', hs: '#fff4e6', hg: '#7a6a50', hi: 1.62, kc: '#fff0d8', ki: 1.32, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
  pracaP: { top: '#3a86e0', hor: '#d8ecf6', hs: '#fff8ee', hg: '#8a7a60', hi: 2.25, kc: '#fff4e0', ki: 1.95, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },   // closes do Paulo (o manto vinho escurece o quadro)
  nublado: { top: '#4a6aa8', hor: '#c4d2e6', hs: '#e6e6f0', hg: '#5a5658', hi: 1.55, kc: '#e4e8f4', ki: 1.2, luz: '#eef0f6', fog: '#c8ccd8', nuv: '#e8ecf4' },
});

// quem a frase cita entra no _foco (regra 52)
// [174 · regra 6] quem a frase CITA (inteiro, o rosto livre) — tempos CONFERIDOS no áudio (partes/tempos_174.json); as palavras de GRUPO (nações, benditos, justos, eles,
//   uns, outros) também pelo _grupo de cada plano
const CITA = [
  [0.07, 0.80, ['jesus']],                 // "o filho do homem"
  [2.88, 3.52, ['anjo1', 'anjo2']],        // "os anjos"
  [5.28, 5.76, ['jesus']],                 // "ele senta"
  [9.92, 10.36, ['jesus']],                // "(na frente) dele"
  [10.48, 10.92, ['jesus']],               // "ele começa"
  [16.20, 16.64, ['jesus']],               // "ele olha"
  [18.56, 19.22, ['fiel', 'vizinha']],     // "benditos"
  [22.61, 23.32, ['povo1']],               // "(eu) tive fome"
  [23.48, 23.76, ['fiel']],                // "vocês (me deram de comer)"
  [24.88, 25.36, ['homem']],               // "(eu tive) sede"
  [26.72, 27.72, ['jovem2']],              // "eu era forasteiro"
  [27.84, 28.24, ['vizinho']],             // "vocês (me acolheram)"
  [29.36, 30.00, ['fiel', 'vizinha']],     // "os justos"
  [34.80, 35.16, ['jesus']],               // "e ele:"
  [37.32, 39.04, ['povo1']],               // "um dos menores dos meus irmãos"
  [39.68, 39.95, ['jesus']],               // "(a) mim"
  [40.64, 41.12, ['jesus']],               // "ele vira"
  [44.93, 45.44, ['povo1']],               // "eu tive (fome)"
  [45.88, 46.32, ['colega']],              // "vocês (não me deram)"
  [47.33, 48.12, ['homem']],               // "tive sede"
  [48.20, 48.64, ['pai']],                 // "vocês (não me deram)"
  [49.76, 50.00, ['colega', 'pai']],       // "eles (tentam)"
  [53.44, 53.72, ['jesus']],               // "ele fecha"
  [57.84, 58.90, ['povo1']],               // "um desses menores"
  [59.72, 60.00, ['jesus']],               // "(a) mim"
  [62.88, 63.20, ['fiel', 'vizinha']],     // "uns"
  [64.72, 65.20, ['colega', 'pai']],       // "outros"
];

let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [], _obj = null, _objMin = 0, _t = 0, _porta = null, _transf = null;
let _abraco = null, _carinho = [], _toques = [], _dar = null, _eira = null;
const PW = 1.4, PHI_MAX = 1.2, HINGE = V3(0, 0, -50);
const FIG = [];     // (os figurantes desta história têm cartão próprio)
const MH = 0.56; let _aberto = false;   // (ninguém senta nesta história)
const GLOWS = [...POOLS.q, ...POOLS.b];   // [055] glows que podem ter dono (glowPeito marca userData.dono)
const _v = new THREE.Vector3();
function proj(x, y, z) { _v.set(x, y, z).project(cam); return [_v.x, _v.y, _v.z]; }
const visivel = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
function altObj(lista) { const b = new THREE.Box3(); for (const o of [].concat(lista)) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) return 0; let y0 = 9, y1 = -9;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = proj(x, y, z)[1]; y0 = Math.min(y0, p); y1 = Math.max(y1, p); } return Math.max(0, Math.min(1, y1) - Math.max(-1, y0)) / 2; }
const FECHA = ['sereno', 'serenoSorri', 'happy', 'sleep', 'chora', 'reverente', 'falaChora'];
const CARINHO_PROIBIDO = ['sopra', 'calmo', 'falaCalmo', 'corajoso', 'falaCorajoso', 'sorrisoFalso', 'falaFalso', 'disfarca', 'confuso', 'falaConfuso', 'semi', 'falaSereno'];
const SOBRANCELHA_RAIVA = ['focus', 'falaFocus', 'corajoso', 'falaCorajoso'];   // [regra 39]
// o ponto (no mundo) está escondido atrás de algum cartão visível mais perto da câmera?
function atrasDeCartao(Pw, vis) { const Pp = proj(Pw.x, Pw.y, Pw.z), dP = cam.position.distanceTo(Pw);
  for (const [o, oc] of vis) { const om = oc.m; if (cam.position.distanceTo(om.position) > dP - 0.05) continue; const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), oQ = om.position, oT = topoCartao(o);
    const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0], yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oT.x, oT.y, oT.z)[1];
    if (Pp[0] > Math.min(l, r) && Pp[0] < Math.max(l, r) && Pp[1] > yb && Pp[1] < yt) return o; }
  return null; }
// [regra 9] o raio câmera → colo (x, 0,3, z) de quem está sentado corta a mesa antes de chegar nele?
function tampoNaFrente() { return false; }   // não há mesa nesta história
function auditoria() {
  const vis = Object.entries(cards).filter(([, c]) => c.m.visible);
  const figs = FIG.filter(f => f.m.visible);
  const res = { cena: _cena, foco: [], alt: _alt, ora: _ora, prot: _prot || _foco[0] || null,
    fechados: vis.filter(([k]) => FECHA.includes((_pose[k] || {}).e)).map(([k]) => k),
    passos: vis.filter(([k]) => (_pose[k] || {}).anda).map(([k, c]) => ({ k, x: c.m.position.x, z: c.m.position.z })),
    cima: Object.fromEntries(_cima.map(k => [k, cards[k].m.visible ? (_pose[k] || {}).cima || 0 : -1])), caixas: [], particulas: [] };
  for (const k of _foco) {
    const c = cards[k]; if (!c.m.visible) { res.foco.push({ k, invisivel: true }); continue; }
    const m = c.m, s = m.scale.x, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), P = m.position;
    const T = topoCartao(k), Fw = rostoCartao(k), topo = T.y - P.y;
    const xs = [-1, 1].flatMap(sd => [0.15, topo].map(h => proj(P.x + sd * 0.45 * s * ax, P.y + h, P.z + sd * 0.45 * s * az)[0]))
      .concat([75, 525].flatMap(u => [925, 150].map(v => { const Q = poseCartao(k, u, v); return proj(Q.x, Q.y, Q.z)[0]; })));
    const yTopo = proj(T.x, T.y, T.z)[1], yPe = proj(P.x, P.y, P.z)[1];
    const F = proj(Fw.x, Fw.y, Fw.z), dF = cam.position.distanceTo(P);
    let bloq = null;
    const bloqueadores = [...vis.filter(([o]) => o !== k).map(([o, oc]) => [o, oc.m, topoCartao(o)]), ...figs.map((f, i) => [`figurante ${i}`, f.m, null])];
    for (const [o, om, oT0] of bloqueadores) { const d = cam.position.distanceTo(om.position); if (d > dF - 0.15) continue;
      const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), oQ = om.position, oT = oT0 || V3(oQ.x, oQ.y + 1.7 * os, oQ.z);
      const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0];
      const yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oT.x, oT.y, oT.z)[1];
      if (F[0] > Math.min(l, r) && F[0] < Math.max(l, r) && F[1] > yb && F[1] < yt) bloq = o; }
    res.foco.push({ k, xmin: Math.min(...xs), xmax: Math.max(...xs), yTopo, alt: (yTopo - yPe) / 2, bloq, dist: dF, F: [F[0], F[1]], rr: 0.25 * s / Math.max(0.3, dF) / Math.tan(cam.fov * Math.PI / 360) });
    const fr = 0.24 * s;
    const cs = [-1, 1].flatMap(sx => [-1, 1].map(sy => proj(Fw.x + sx * fr * ax, Fw.y + sy * fr, Fw.z + sx * fr * az)));
    const bx0 = Math.min(...cs.map(c => c[0])), bx1 = Math.max(...cs.map(c => c[0])), by0 = Math.min(...cs.map(c => c[1])), by1 = Math.max(...cs.map(c => c[1]));
    // [revisão 061] mão de OUTRO personagem dentro da caixa do rosto (na tela) = ERRO
    for (const [o, hs] of Object.entries(_maos)) { if (o === k || !cards[o].m.visible) continue;
      for (const Hm of hs) { const q = proj(Hm.x, Hm.y, Hm.z); if (q[0] > bx0 && q[0] < bx1 && q[1] > by0 && q[1] < by1 && cam.position.distanceTo(Hm) < cam.position.distanceTo(Fw) - 0.05) res.caixas.push(`mão de ${o} no rosto de ${k}`); } }
    for (const [nome, o] of _parts) { if (!visivel(o) || (o.material && o.material.opacity < 0.05)) continue; const Q = o.getWorldPosition(new THREE.Vector3()), dq = cam.position.distanceTo(Q);
      const lx = (Q.x - Fw.x) * ax + (Q.z - Fw.z) * az, ly = Q.y - Fw.y;
      if (dq < dF && Math.abs(lx) < fr && Math.abs(ly) < fr) res.particulas.push(`partícula (${nome}) no rosto de ${k}`);
      else if (Math.abs(lx) < fr && Q.y > T.y && Q.y < T.y + 0.5 && dq < dF + 0.5) res.particulas.push(`partícula (${nome}) acima da cabeça de ${k}`); }
    // [055] glow preso a esta pessoa: não passa do topo da cabeça na projeção
    for (const g of GLOWS) { if (!g.visible || g.userData.dono !== k) continue; const hs = 0.7 * g.scale.y / 2, gy = proj(g.position.x, g.position.y + hs, g.position.z)[1];
      const gx0 = proj(g.position.x - 0.7 * g.scale.x / 2 * ax, g.position.y, g.position.z - 0.7 * g.scale.x / 2 * az)[0], gx1 = proj(g.position.x + 0.7 * g.scale.x / 2 * ax, g.position.y, g.position.z + 0.7 * g.scale.x / 2 * az)[0];
      const hx0 = proj(T.x - fr * ax, T.y, T.z - fr * az)[0], hx1 = proj(T.x + fr * ax, T.y, T.z + fr * az)[0];
      if (gy > yTopo - 0.005 && Math.max(gx0, gx1) > Math.min(hx0, hx1) && Math.min(gx0, gx1) < Math.max(hx0, hx1)) res.caixas.push(`glow de ${k} passa do topo da cabeça (auréola)`); }
    // [062 · regra 9] tampo de quem está sentado ocupa ≤ 15% de baixo (fora dos planos do alto)
    const po = _pose[k] || {};
    if (po.sd > 0.5 && !_aberto && !(cam.position.y - _alvo.y >= 1.2)) { const fr15 = (proj(P.x, MH, P.z)[1] + 1) / 2; if (fr15 > 0.15) res.caixas.push(`MESA de ${k} ocupa ${(fr15 * 100).toFixed(0)}% de baixo (> 15%)`); }
  }
  res.particulas = [...new Set(res.particulas)];
  res.dentro = [];
  for (const [k, c] of vis) { const P = c.m.position, sc = c.m.scale.x, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a);
    for (const o of OBST) {
      if (o.m) { if (!visivel(o.m)) continue; const b = new THREE.Box3().setFromObject(o.m, true);
        for (const u of [-0.2, 0, 0.2]) for (const h of [0.08, 0.5]) if (b.containsPoint(V3(P.x + u * sc * ax, P.y + h * sc, P.z + u * sc * az))) { res.dentro.push(`${k} dentro de ${o.o}`); break; } }
      else if (P.y < 0.3 && Math.hypot(P.x - o.x, P.z - o.z) < o.r + 0.15) res.dentro.push(`${k} dentro de ${o.o}`); } }
  res.dentro = [...new Set(res.dentro)];
  if (_obj) { res.objChave = { nome: _obj[0], alt: typeof _obj[1] === 'function' ? _obj[1]() : altObj(_obj[1]) };   // [066] função = objeto DESENHADO no cartão (pão, cálice)
  if (_objMin && res.objChave.alt < _objMin) res.caixas.push(`OBJETO DO VERBO ${_obj[0]} com ${(res.objChave.alt * 100).toFixed(0)}% < ${(_objMin * 100).toFixed(0)}% da altura`); }
  // [revisão 064 em 063-elias-baal, copiada] cabeça fatiada pela borda do canvas: topo da cabeça e cantos da caixa do rosto, girados pelo lean (pivô no pé), com u fora de [−100, 700] = ERRO
  for (const [k] of vis) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180, desce = 210 * (po.aj || 0) + 150 * (po.aj ? 0 : po.sd || 0);
    for (const [u, v] of [[300, 140], [150, 160], [450, 160], [150, 430], [450, 430]]) { const du = u - 300, dv = v + desce - 975, uu = 300 + du * Math.cos(a) - dv * Math.sin(a);
      if (uu < -100 || uu > 700) { res.caixas.push(`${k}: cabeça fora do canvas do cartão (u ${uu.toFixed(0)}, lean ${((_pose[k] || {}).lean || 0).toFixed(0)})`); break; } } }
  // [052 + 062] pose no chão sem ângulo de cima (regra 1): AJOELHADO > 0,5 com câmera y − alvo.y < 1,2 = ERRO.
  //   SENTADO > 0,5 com câmera baixa só vale à mesa, com o tampo ENTRE a câmera e ele (regra 9, lição 029); sem tampo = ERRO. Do alto (y − alvo ≥ 1,2) vale sempre.
  for (const [k, c] of vis) { const po = _pose[k] || {}, dy = cam.position.y - _alvo.y;
    const angC = Math.atan2(dy, Math.hypot(cam.position.x - _alvo.x, cam.position.z - _alvo.z)) * 180 / Math.PI;   // [070 revisão · regra 1] ANGULO da câmera, não a diferença de altura
    if ((po.aj || 0) > 0.5 && angC < 35) res.caixas.push(`${k} AJOELHADO (${po.aj.toFixed(2)}) com câmera a ${angC.toFixed(0)}° de cima (< 35°)`);
    else if ((po.sd || 0) > 0.5 && dy < 1.2 && !tampoNaFrente(c.m.position)) res.caixas.push(`${k} SENTADO com câmera baixa e SEM o tampo entre a câmera e ele`); }
  // [076 · regras 112/193, devolvida na revisão do v92] plano com _foco e _alt = 0 = ERRO (a altura mínima de quem a frase cita deixa de ser conferida)
  if (_foco.length && !_alt) res.caixas.push(`plano ${_cena} com _foco e _alt = 0 (a altura mínima não é conferida)`);
  // [052] quem a frase cita entra no _foco
  for (const [a, b, nomes] of CITA) if (_t >= a && _t < b) for (const k of nomes) if (!_foco.includes(k)) res.caixas.push(`${k} é citado na frase (${a.toFixed(2)}–${b.toFixed(2)}) e está fora do _foco`);
  // [regra 23] céu cinza: max−min RGB < 25 com luminância < 230
  if (visivel(ceu)) for (const [nome, c] of [['alto', skyMat.uniforms.top.value], ['horizonte', skyMat.uniforms.hor.value]]) { const hx = c.getHex(), r = hx >> 16 & 255, g = hx >> 8 & 255, b = hx & 255,   // [062] getHex = sRGB (o uniform guarda linear: '#101a40' media lum 3)
    lum = 0.299 * r + 0.587 * g + 0.114 * b;
    if (Math.max(r, g, b) - Math.min(r, g, b) < 25 && lum < 230) res.caixas.push(`céu cinza no ${nome} (max−min ${(Math.max(r, g, b) - Math.min(r, g, b)).toFixed(0)}, lum ${lum.toFixed(0)})`); }
  // [regra 24] folha de porta (não há porta que abre nesta história; o bloco fica para o teste)
  if (_porta) { const { phi, movendo, mao, folha } = _porta;
    for (const [k, c] of vis) { const P = c.m.position, sc = c.m.scale.x, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a);
      for (const u of [-0.2, 0, 0.2]) { const px = P.x + u * sc * ax, pz = P.z + u * sc * az, dx = px - HINGE.x, dz = pz - HINGE.z, d = Math.hypot(dx, dz), ang = Math.atan2(-dz, -dx);
        if (d < PW + 0.1 && ang > phi - 0.02 && ang < PHI_MAX + 0.15) { res.caixas.push(`${k} no caminho da folha da porta (d ${d.toFixed(2)}, ângulo ${ang.toFixed(2)})`); break; } } }
    if (movendo) { if (!mao) res.caixas.push('porta se move sem mão na folha'); else { const A = proj(mao.x, mao.y, mao.z), Bp = proj(folha.x, folha.y, folha.z), dd = Math.hypot(A[0] - Bp[0], (A[1] - Bp[1]) * H / W);
      if (dd > 0.06) res.caixas.push(`porta se move com a mão longe da folha (${dd.toFixed(3)})`); } } }
  // [regra 29] o que se transforma (não há nesta história; o bloco fica para o teste)
  if (_transf) { const { nome, objs, P0, P, naPalavra, fim } = _transf, al = altObj(objs);
    if (naPalavra && al < 0.15) res.caixas.push(`TRANSFORMADO ${nome} com ${(al * 100).toFixed(0)}% < 15% do quadro`);
    if (fim) { const a = proj(P0.x, P0.y, P0.z), b = proj(P.x, P.y, P.z), d = Math.hypot((a[0] - b[0]) * W / H, a[1] - b[1]) / 2;
      if (d < 0.15) res.caixas.push(`TRANSFORMADO ${nome} se moveu só ${(d * 100).toFixed(0)}% da altura (< 15%)`); } }
  // ——— [064] bebê, abraço, carinho, toque, dar, eira ———
  // (1) bebê no colo: escala ≤ 0,6 e os dois antebraços em volta da manta (mãos na faixa da manta, v 520–650, u 190–410)
  for (const [k] of vis) { const po = _pose[k] || {}; if (!po.obede) continue;
    if (po.obedeEsc > 0.6 + 1e-6) res.caixas.push(`bebê no colo de ${k} com escala ${po.obedeEsc.toFixed(2)} > 0,6`);
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (u < 190 || u > 410 || v < 520 || v > 650) res.caixas.push(`bebê no colo de ${k} sem o braço ${sd < 0 ? 'esquerdo' : 'direito'} em volta (mão em ${u.toFixed(0)},${v.toFixed(0)})`); } }
  // (2) abraço: rosto com rosto (≤ 0,6 m), quem toca À FRENTE (≥ 0,04 m) e uma mão de quem toca nas COSTAS do outro
  if (_abraco) { const { quem, outro } = _abraco; if (cards[quem].m.visible && cards[outro].m.visible) {
    const Fa = rostoCartao(quem), Fb = rostoCartao(outro), dRosto = Fa.distanceTo(Fb);
    if (dRosto > 0.6) res.caixas.push(`abraço sem rosto com rosto (${dRosto.toFixed(2)} m entre os rostos de ${quem} e ${outro})`);
    const dq = cam.position.distanceTo(cards[quem].m.position), dO = cam.position.distanceTo(cards[outro].m.position);
    if (dq > dO - 0.04) res.caixas.push(`abraço: ${quem} (quem toca) não está à frente de ${outro} (${(dO - dq).toFixed(3)} m < 0,04)`);
    const om = cards[outro].m, oa = yawDe(om), ombroY = poseCartao(outro, 300, 455).y;
    const nasCostas = (_maos[quem] || []).some(Hm => { const lu = (Hm.x - om.position.x) * Math.cos(oa) - (Hm.z - om.position.z) * Math.sin(oa); return Math.abs(lu) <= 0.36 && Hm.y <= ombroY + 0.05 && Hm.y >= ombroY - 0.55; });
    if (!nasCostas) res.caixas.push(`abraço: nenhuma mão de ${quem} nas costas de ${outro}`); } }
  // (3) carinho de personagem feminina: expressão proibida ou rosto virado para LONGE do objeto do gesto
  for (const { k, alvo: A, bebe } of _carinho) { if (!cards[k].m.visible) continue; const po = _pose[k] || {};
    if (bebe) { const F = rostoCartao(k), pf = proj(F.x, F.y, F.z), pa = proj(A.x, A.y, A.z), s = Math.abs(pa[0] - pf[0]) > 0.005 ? Math.sign(pa[0] - pf[0]) : -1;
      if (Math.abs(po.look) > 0.1 || po.cabeca * s < 5) res.caixas.push(`bebê: o rosto de ${k} não aponta para o bebê (look ${po.look.toFixed(2)}, cabeça ${po.cabeca.toFixed(1)})`); }
    if (CARINHO_PROIBIDO.includes(po.e)) res.caixas.push(`carinho: ${k} com a expressão proibida '${po.e}' (lição 047)`);
    const F = rostoCartao(k), pf = proj(F.x, F.y, F.z), pa = proj(A.x, A.y, A.z), dx = pa[0] - pf[0];
    if (Math.abs(dx) > 0.03) { const s = Math.sign(dx); if (po.look * s < -0.05 || po.cabeca * s < -0.5) res.caixas.push(`carinho: o rosto de ${k} vira para longe do objeto do gesto (look ${po.look.toFixed(2)}, cabeça ${po.cabeca.toFixed(1)})`);
      else if (Math.abs(po.look) < 0.05 && Math.abs(po.cabeca) < 0.5 && !FECHA.includes(po.e) && po.e !== 'ternura') res.caixas.push(`carinho: ${k} olha para a lente, não para o objeto do gesto`); } }
  // (4) toque: quem toca fica ≥ 0,04 m À FRENTE de quem é tocado (lição 042)
  for (const [quem, outro] of _toques) if (cards[quem].m.visible && cards[outro].m.visible) { const d = cam.position.distanceTo(cards[outro].m.position) - cam.position.distanceTo(cards[quem].m.position);
    if (d < 0.04) res.caixas.push(`toque: ${quem} toca ${outro} mas está ${d < 0 ? 'ATRÁS' : 'colado'} (${d.toFixed(3)} m < 0,04)`); }
  // (5) "dar"/"entregar" (regra 32): o objeto (a conta de luz da frente) precisa estar visível e chegar ao destino (≤ 0,12 m) até a palavra
  if (_dar) { const { nome, obj, destino, palavra } = _dar, P = obj && obj.getWorldPosition(new THREE.Vector3());
    if (!obj || !visivel(obj)) { if (_t >= _dar.desde) res.caixas.push(`dar: ${nome} invisível`); }
    else if (_t >= palavra && P.distanceTo(destino) > 0.12) res.caixas.push(`dar: ${nome} não chegou ao destino na palavra (${P.distanceTo(destino).toFixed(2)} m)`); }
  // (6) cena íntima (regra 37): as cabeças a menos de 25% da largura do quadro uma da outra (ou a menos de 0,8 m) = ERRO (não há nesta história; o bloco fica para o teste)
  if (_eira) { const [a, b] = _eira; if (cards[a].m.visible && cards[b].m.visible) { const Fa = rostoCartao(a), Fb = rostoCartao(b), pa = proj(Fa.x, Fa.y, Fa.z), pb = proj(Fb.x, Fb.y, Fb.z);
    const dTela = Math.hypot((pa[0] - pb[0]) * W / 2, (pa[1] - pb[1]) * H / 2) / W, dM = Fa.distanceTo(Fb);
    if (dTela < 0.25) res.caixas.push(`eira: cabeças de ${a} e ${b} a ${(dTela * 100).toFixed(0)}% da largura (< 25%)`);
    if (dM < 0.8) res.caixas.push(`eira: cabeças de ${a} e ${b} a ${dM.toFixed(2)} m (< 0,8)`); } }
  // ——— [062] regras da luz divina, da fala e das sobrancelhas ———
  // [regra 28] luz divina (Pai = p, Espírito = e) com o centro dentro do quadro, redonda (razão < 1,6) e à vista = DISCO
  // [regra 13] luz divina cobrindo o ponto logo acima do topo da cabeça de quem está no _foco = luz sobre a cabeça
  for (const tp of ['p', 'e']) for (const m of POOLS[tp]) {
    if (!m.visible || m.material.opacity < 0.05) continue;
    const _fw = cam.getWorldDirection(new THREE.Vector3()), _pr = Pp => Pp.clone().sub(cam.position).dot(_fw), _fx = m.userData.feixe && FEIXE_CENAS.some(c => _cena.startsWith(c)) && m.scale.y / m.scale.x >= 1.6 && _foco.every(k => !cards[k].m.visible || _pr(m.position) > _pr(cards[k].m.position) + 0.01);
    const [gx, gy, gz] = proj(m.position.x, m.position.y, m.position.z), raz = Math.max(m.scale.x, m.scale.y) / Math.min(m.scale.x, m.scale.y);
    if (gz < 1 && Math.abs(gx) < 1 && Math.abs(gy) < 1 && raz < 1.6 && !atrasDeCartao(m.position, vis)) res.caixas.push(`LUZ DIVINA EM DISCO (${tp === 'p' ? 'Pai' : 'Espírito'}) no quadro`);
    const dG = cam.position.distanceTo(m.position), f = 1 / Math.tan(cam.fov * Math.PI / 360) / Math.max(0.3, dG);
    const rx = 0.3 * m.scale.x * f / (W / H), ry = 0.3 * m.scale.y * f;
    for (const k of _foco) { if (!cards[k].m.visible) continue; const T = topoCartao(k), Hp = proj(T.x, T.y + 0.08, T.z);
      if (!_fx && ((Hp[0] - gx) / rx) ** 2 + ((Hp[1] - gy) / ry) ** 2 < 1) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); }
  }
  // [revisão v63 · NOVA] TRANSFERÊNCIA (fio da metáfora): < 60% das contas à vista (dentro do quadro e não escondidas atrás de um cartão, pela profundidade na direção da câmera)
  //   ou o DESTINO fora do quadro = ERRO
  { const fw = cam.getWorldDirection(new THREE.Vector3()), prof = P => P.clone().sub(cam.position).dot(fw);
    const escondida = Pw => { const Pp = proj(Pw.x, Pw.y, Pw.z), dP = prof(Pw);
      for (const [o, oc] of vis) { const om = oc.m; if (prof(om.position) > dP - 0.02) continue; const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), oQ = om.position, oT = topoCartao(o);
        const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0], yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oT.x, oT.y, oT.z)[1];
        if (Pp[0] > Math.min(l, r) && Pp[0] < Math.max(l, r) && Pp[1] > yb && Pp[1] < yt) return true; }
      return false; };
    res.fios = [];
    for (const f of _fios) { if (!f.contas.length) continue;
      const ok = f.contas.filter(m => { const q = proj(m.position.x, m.position.y, m.position.z); return q[2] < 1 && Math.abs(q[0]) < 1 && Math.abs(q[1]) < 1 && !escondida(m.position); }).length, fr = ok / f.contas.length;
      const D = proj(f.destino.x, f.destino.y, f.destino.z), dentro = D[2] < 1 && Math.abs(D[0]) < 0.98 && Math.abs(D[1]) < 0.98;
      res.fios.push(`${f.nome} ${(fr * 100).toFixed(0)}%${dentro ? '' : ' destino FORA'}`);
      if (fr < 0.6) res.caixas.push(`TRANSFERÊNCIA ${f.nome}: só ${ok}/${f.contas.length} contas à vista (< 60%)`);
      if (!dentro) res.caixas.push(`TRANSFERÊNCIA ${f.nome}: destino fora do quadro`); } }
  // [regra 11] fala(t,a,b,A,B) com A e B de olhos diferentes
  for (const e of new Set(_falaErr)) res.caixas.push(`FALA com olhos diferentes: ${e}`);
  // [regra 30] fala alegre só com falaAlegre: 'falaFeliz' e 'talk' (boca em "o") = ERRO
  for (const [k] of vis) if (['falaFeliz', 'talk'].includes((_pose[k] || {}).e)) res.caixas.push(`${k} com '${_pose[k].e}' (fala alegre é falaAlegre)`);
  // [regra 39 · nova] sobrancelha de raiva ('focus', 'corajoso') em alguém desta história (todos escutam, se espantam ou se alegram) = ERRO
  for (const [k] of vis) if (SOBRANCELHA_RAIVA.includes((_pose[k] || {}).e)) res.caixas.push(`${k} com '${_pose[k].e}' (sobrancelha de raiva, regra 39)`);
  // ——— [066] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar) ———
  // [066 revisão · lição 047] cabeça abaixo de 60% da altura para TODOS do _foco (o audit.mjs só confere o protagonista), fora dos planos do alto
  if (!_aberto) for (const q of res.foco) if (!q.invisivel && q.yTopo < -0.2) res.caixas.push(`${q.k}: cabeça abaixo de 60% da altura (${((1 - q.yTopo) / 2 * 100).toFixed(0)}% de cima)`);
  // [066 revisão] objeto passado de mão em mão: em TODO quadro de 'desde' até a palavra ele tem UM dono que o segura (desenhado na mão) e não fica escondido atrás de outro cartão
  if (_dar && _dar.dono && !_tenazSo && _t >= _dar.desde && _t <= _dar.palavra + 0.2) { const d = _dar.dono, po = _pose[d] || {};
    if (!cards[d].m.visible || !po.segura) res.caixas.push(`dar: ${_dar.nome} sem dono neste quadro (${d} não segura)`);
    else { const quem = atrasDeCartao(_dar.obj.getWorldPosition(new THREE.Vector3()), vis.filter(([o]) => o !== d)); if (quem) res.caixas.push(`dar: ${_dar.nome} escondido atrás de ${quem}`); } }
  // [066 · fome leve] quem está com fome (tigela vazia nas mãos: _fome) não sorri: a fome se lê pela tigela vazia e pela cara triste
  for (const k of _fome) if (cards[k].m.visible && ['alegre', 'happy', 'falaAlegre', 'serenoSorri', 'ri', 'ternura'].includes((_pose[k] || {}).e)) res.caixas.push(`FOME: ${k} com a tigela vazia e cara de alegria ('${_pose[k].e}')`);
  // [066 · regra 32] "receber": perto da palavra (−0,35 a +0,1 s), quem recebe tem a mão em CONCHA (palma para cima) ou já segura o objeto
  if (_dar && _dar.recebe && _t >= _dar.palavra - 0.35 && _t < _dar.palavra + 0.1) { const po = _pose[_dar.recebe] || {}; if (!po.concha && !po.segura) res.caixas.push(`RECEBER: ${_dar.recebe} sem a mão em concha na palavra`); }
  // [066 revisão 2 · regra 32] o objeto passado não SALTA: entre dois quadros seguidos (1/30 s, mesmo plano) desloca ≤ 5% da largura e muda de altura ≤ 15%
  if (_dar && _dar.obj && _t >= _dar.desde) { const P = _dar.obj.getWorldPosition(new THREE.Vector3()), q = proj(P.x, P.y, P.z), h = _dar.alt ? _dar.alt() : null;
    const a = _darAnt;
    if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);   // o AUDIT chama a auditoria duas vezes no mesmo t: repete o resultado da primeira
    else { const err = [];
      if (a && a.cena === _cena && a.nome === _dar.nome && _t - a.t > 0.001 && _t - a.t < 0.04) { const dx = Math.hypot(q[0] - a.x, (q[1] - a.y) * H / W) / 2;
        if (dx > 0.05) err.push(`dar: ${_dar.nome} SALTA ${(dx * 100).toFixed(0)}% da largura num quadro`);
        if (h && a.h && Math.abs(h / a.h - 1) > 0.15) err.push(`dar: ${_dar.nome} muda de tamanho ${(Math.abs(h / a.h - 1) * 100).toFixed(0)}% num quadro`); }
      res.caixas.push(...err); _darAnt = { t: _t, cena: _cena, nome: _dar.nome, x: q[0], y: q[1], h, err }; } }
  // [066 revisão 3] o cotovelo NÃO troca de lado do segmento ombro–mão entre dois quadros seguidos do mesmo plano (o braço "vira" em "<")
  { const lados = {}; for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms) continue;
      for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), ux = b.mao[0] - b.sh[0], uy = b.mao[1] - b.sh[1], L = Math.hypot(ux, uy), cr = (ux * (b.cot[1] - b.sh[1]) - uy * (b.cot[0] - b.sh[0])) / Math.max(L, 1);
        if (L > 40 && Math.abs(cr) > 30) lados[k + sd] = Math.sign(cr); } }
    const a = _cotAnt;
    if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);
    else { const err = [];
      if (a && a.cena === _cena && _t - a.t > 0.001 && _t - a.t < 0.04) for (const [kk, v] of Object.entries(lados)) if (a.lados[kk] && a.lados[kk] !== v) err.push(`COTOVELO de ${kk.replace(/-1$/, ' (esquerdo)').replace(/1$/, ' (direito)')} troca de lado num quadro`);
      res.caixas.push(...err); _cotAnt = { t: _t, cena: _cena, lados, err }; } }
  // ——— [070] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar) ———
  // [070 · regra 3] "tu és esse homem" sem ameaça: depois de 'desde', quem aponta tem a PALMA aberta (nunca o dedo), o cotovelo ABAIXO do ombro (v ≥ 470),
  //   a mão à altura do peito (v 480–640) e do lado de quem é apontado, na tela
  if (_aponta && _t >= _aponta.desde && cards[_aponta.k].m.visible && _pose[_aponta.k]) { const { k, alvo, side } = _aponta, po = _pose[k], b = bracoPos(po.arms, side);
    if (po.dedo) res.caixas.push(`AMEAÇA: ${k} aponta com o DEDO em riste (use a palma aberta)`);
    if (!po.palmas && !po.concha) res.caixas.push(`AMEAÇA: ${k} aponta sem a palma aberta`);
    if (b.cot[1] < 470) res.caixas.push(`AMEAÇA: cotovelo de ${k} na altura do ombro ou acima (v ${b.cot[1].toFixed(0)} < 470)`);
    if (b.mao[1] < 480 || b.mao[1] > 640) res.caixas.push(`AMEAÇA: a mão de ${k} fora da altura do peito (v ${b.mao[1].toFixed(0)})`);
    const Hm = poseCartao(k, b.mao[0], b.mao[1]), F = rostoCartao(k), A = rostoCartao(alvo), ph = proj(Hm.x, Hm.y, Hm.z)[0], pf = proj(F.x, F.y, F.z)[0], pa = proj(A.x, A.y, A.z)[0];
    if (Math.sign(ph - pf) !== Math.sign(pa - pf)) res.caixas.push(`${k} aponta para o lado oposto de ${alvo}`); }
  // [068 → 070 · regra 41] coluna de luz divina (peças alongadas do pool 'p', as que estão dentro do quadro na vertical) a ≥ 15% da largura da borda: |x| ≤ 0,70 em NDC
  for (const m of POOLS.p) { if (!m.visible || m.material.opacity < 0.05 || m.scale.y < 2.5 * m.scale.x) continue; const q = proj(m.position.x, m.position.y, m.position.z);
    if (q[2] < 1 && Math.abs(q[1]) < 1 && Math.abs(q[0]) > 0.70) { res.caixas.push(`COLUNA de luz a menos de 15% da borda (x ${q[0].toFixed(2)})`); break; } }
  // [070 revisão 2] a COLUNA 3D (cilindro) da luz do perdão: o eixo, onde aparece no quadro, fica a ≥ 15% da borda (|x| ≤ 0,70) e longe do ponto logo acima da cabeça de quem está no _foco
  // [073] as COLUNAS 3D (trono, perdão, fim): o eixo, onde aparece no quadro, fica a ≥ 15% da borda (|x| ≤ 0,70) e longe do ponto logo acima da cabeça de quem está no _foco
  for (const C of CILS) { if (!C.G.visible || C.o < 0.05) continue; const P = C.G.position, y0 = P.y - C.h / 2, pts = []; const rxC = C.r / cam.position.distanceTo(V3(P.x, cam.position.y, P.z)) / Math.tan(cam.fov * Math.PI / 360) / (W / H);
    for (let y = y0; y <= y0 + C.h; y += 0.25) { const q = proj(P.x, y, P.z); if (q[2] < 1 && Math.abs(q[1]) < 1 && Math.abs(q[0]) < 1 + rxC) pts.push(q); }   // [073] só onde a coluna APARECE (o eixo a menos de um raio fora da borda)
    if (pts.some(q => Math.abs(q[0]) > 0.70)) res.caixas.push(`COLUNA de luz a menos de 15% da borda (x ${Math.max(...pts.map(q => Math.abs(q[0]))).toFixed(2)})`);
    const dC = cam.position.distanceTo(V3(P.x, 1, P.z)), rx = C.r / dC / Math.tan(cam.fov * Math.PI / 360) / (W / H);
    for (const k of _foco) { if (!cards[k].m.visible) continue; const T = topoCartao(k), Hp = proj(T.x, T.y + 0.08, T.z), A = proj(P.x, T.y + 0.08, P.z);
      if (!(_perdao && C === _perdao.C && k === _perdao.quem) && T.y + 0.08 > y0 && Math.abs(Hp[0] - A[0]) < rx + 0.02 && cam.position.distanceTo(V3(P.x, T.y, P.z)) > cam.position.distanceTo(T) - 0.3) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); } }
  // [070 revisão 3 · regra 52] QUALQUER cartão visível com o topo da cabeça acima do quadro e o tronco dentro = corpo sem cabeça
  for (const [k] of vis) { const T = topoCartao(k), C = poseCartao(k, 300, 620), qt = proj(T.x, T.y, T.z), qc = proj(C.x, C.y, C.z);
    if (!_insert && qt[2] < 1 && qt[1] > 1.0 && Math.abs(qc[0]) < 1 && Math.abs(qc[1]) < 1) res.caixas.push(`${k}: cabeça fora do quadro (em cima) com o tronco dentro`); }   // [v82] insert de mãos sem pessoa citada (regra 76)
  // [070 revisão 3 · regra 54] o CÉU em toda a altura visível: a cada 5% da altura, da borda de cima até o horizonte, a cor do céu (a mesma conta do shader, na direção do raio
  //   que passa pelo centro da faixa) tem max−min ≥ 25 quando a luminância é < 230
  if (visivel(ceu) && _fora) { const top = skyMat.uniforms.top.value, hor = skyMat.uniforms.hor.value, c = new THREE.Color();
    for (let f = 0.025; f < 1; f += 0.05) { const d = V3(0, 1 - 2 * f, 0.5).unproject(cam).sub(cam.position).normalize(); if (d.y <= 0) break;
      c.copy(hor).lerp(top, Math.pow(d.y, 0.55)); const hx = c.getHex(), rr = hx >> 16 & 255, gg = hx >> 8 & 255, bb = hx & 255, lum = 0.299 * rr + 0.587 * gg + 0.114 * bb;
      if (Math.max(rr, gg, bb) - Math.min(rr, gg, bb) < 25 && lum < 230) { res.caixas.push(`céu cinza na faixa de ${(f * 100).toFixed(0)}% (max−min ${Math.max(rr, gg, bb) - Math.min(rr, gg, bb)}, lum ${lum.toFixed(0)})`); break; } } }
  // ——— [073] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
  // (L · regras 13/14/15) FUMAÇA na frente do corpo de um nomeado (sprite mais perto da câmera que o cartão e o disco dela cobrindo o corpo na tela) = ERRO: deixa a pessoa translúcida
  for (const k of _foco) { if (!cards[k].m.visible) continue; const dK = cam.position.distanceTo(cards[k].m.position), A = poseCartao(k, 150, 150), Bp = poseCartao(k, 450, 900), a = proj(A.x, A.y, A.z), b = proj(Bp.x, Bp.y, Bp.z);
    const x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]), y0 = Math.min(a[1], b[1]), y1 = Math.max(a[1], b[1]);
    for (const m of FUMOS) { if (!m.visible || m.material.opacity < 0.05 || cam.position.distanceTo(m.position) > dK - 0.1) continue; const q = proj(m.position.x, m.position.y, m.position.z), r = 0.38 * m.scale.x / cam.position.distanceTo(m.position) / Math.tan(cam.fov * Math.PI / 360);
      const cx = Math.max(x0, Math.min(q[0], x1)), cy = Math.max(y0, Math.min(q[1], y1)); if (((q[0] - cx) * W / H) ** 2 + (q[1] - cy) ** 2 < r * r) { res.caixas.push(`FUMAÇA na frente do corpo de ${k}`); break; } } }
  // (P · regra 61, revisão 073) a LUZ DO PERDÃO cai SOBRE quem recebe: o eixo da coluna, na tela, fica dentro da meia-largura do cartão dele (0,45 m na profundidade dele);
  //   coluna no VÃO entre quem recebe e o outro (o serafim) = ERRO
  if (_perdao && _perdao.C.G.visible && _perdao.C.o > 0.05 && cards[_perdao.quem].m.visible) { const { quem, C, outro } = _perdao, m = cards[quem].m, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), y = m.position.y + 0.9;
    const cx = proj(m.position.x, y, m.position.z)[0], hw = Math.abs(proj(m.position.x + 0.45 * m.scale.x * ax, y, m.position.z + 0.45 * m.scale.x * az)[0] - cx), lx = proj(C.G.position.x, y, C.G.position.z)[0];
    if (Math.abs(lx - cx) > hw) res.caixas.push(`LUZ DO PERDÃO fora de ${quem} (eixo a ${(Math.abs(lx - cx) / hw).toFixed(2)} meias-larguras)`);
    if (outro && cards[outro].m.visible) { const ox = proj(cards[outro].m.position.x, y, cards[outro].m.position.z)[0]; if ((lx - cx) * (ox - cx) > 0 && Math.abs(lx - cx) < Math.abs(ox - cx) && Math.abs(lx - cx) > 0.5 * hw) res.caixas.push(`LUZ DO PERDÃO no VÃO entre ${quem} e ${outro}`); } }
  // (X · regra 77, revisão 073) ANTEBRAÇOS EM X: os dois antebraços se cruzam, uma mão passa da linha do meio para o outro lado, ou as duas mãos erguidas ficam juntas no meio
  //   (< 110 px entre as mãos, à frente do tronco) = ERRO. Não vale para a silhueta de luz nem para mão na boca (bracoFrente)
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz || po.frente || po.ora) continue; const bl = bracoPos(po.arms, -1), br = bracoPos(po.arms, 1);
    const cruza = (p1, p2, p3, p4) => { const d = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); return d(p1, p2, p3) * d(p1, p2, p4) < 0 && d(p3, p4, p1) * d(p3, p4, p2) < 0; };
    const ergue = bl.mao[1] < 640 && br.mao[1] < 640;
    if (cruza(bl.cot, bl.mao, br.cot, br.mao)) res.caixas.push(`${k}: ANTEBRAÇOS EM X`);
    // [106 revisão 2 · regra 77] o X também se faz pelos BRAÇOS (ombro → cotovelo): os cotovelos no MEIO do peito e os antebraços voltando para FORA
    else if (cruza(bl.sh, bl.cot, br.sh, br.cot) || (bl.cot[0] - bl.sh[0] >= 45 && bl.mao[0] < bl.cot[0] - 20 && br.sh[0] - br.cot[0] >= 45 && br.mao[0] > br.cot[0] + 20)) res.caixas.push(`${k}: BRAÇOS EM X (os cotovelos no meio do peito)`);
    else if (ergue && (br.mao[0] < 295 || bl.mao[0] > 305)) res.caixas.push(`${k}: mão passa da linha do meio (antebraços em X)`);
    else if (ergue && br.mao[0] - bl.mao[0] < 110 && !po.obede && !po.carta) _juntas[k] = br.mao[0] - bl.mao[0]; }   /* [086/091] as duas mãos nos cabos da CARTA enrolando não são 'palmas juntas' (como em 086) */   // [085, como em 078] as duas mãos em volta da manta do bebê não são "palmas juntas" (cruzar continua ERRO: ?teste=bebeX)
  // (G · regras 6/26/52) FATIA de cartão na borda de LADO: parte do corpo (u 150–450, ombro e joelho) dentro e parte fora do quadro = ERRO
  for (const [k] of vis) { let den = 0, fora = 0; for (const u of [80, 520]) for (const v of [330, 700]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); if (q[2] >= 1 || Math.abs(q[1]) > 1) continue; if (Math.abs(q[0]) <= 1) den++; else fora++; }
    if (den && fora && !_insert && !(_entra && _entra.ks.includes(k) && _t < _entra.ate) && !(_sai && _sai.ks.includes(k) && _t >= _sai.desde && !CORTES.some(c => c > _t + 1e-6 && c - _t <= 1 / 30 + 1e-6) && _t < DUR - 1 / 30))   /* [v100 rev] quem SAI pela borda (_sai) depois de 'desde' (Z15: só anda para fora); [rev 2 · Z16] no ÚLTIMO quadro do plano a fatia volta a ser ERRO */ res.caixas.push(`${k}: FATIA na borda de lado do quadro`); }   /* [v96 rev] quem ENTRA pela borda (_entra) só antes de 'ate' */
  // ——— [075] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
  // (L · regra 12, de 072) LÁGRIMAS: nascem fora do nariz (|u−300| ≥ 85), nunca passam pelo rosto (v 330–480 com |u−300| < 150) e só DESCEM (y não sobe entre quadros)
  if (_t !== _gotaT) { _gotaPrev = _gotaCur; _gotaCur = {}; _gotaT = _t; }
  for (const g of _gotasReg) { const [u, v] = localCabeca(g.dono, g.P), du = Math.abs(u - 300);
    // [085 revisão] o canto do olho e a bochecha, medidos no DESENHO (rosto real da pose): nasce a ≤ 1/4 da largura do olho do canto de fora; nunca no nariz,
    //   nunca na altura da orelha (|u−300| > 100), nunca acima do olho, nunca fora do contorno do rosto (gota solta no ar)
    if (g.fase === 'olho' && Math.hypot(du - OLHO_U, v - OLHO_V) > OLHO_L / 4 + 6) res.caixas.push(`LÁGRIMA de ${g.dono} nasce longe do canto do olho (${Math.hypot(du - OLHO_U, v - OLHO_V).toFixed(0)} px > ${OLHO_L / 4} + 6)`);
    if (v > OLHO_V + 45) res.caixas.push(`LÁGRIMA de ${g.dono} desce até a BOCA (v ${v.toFixed(0)} > ${OLHO_V + 45}: lê como baba)`);   // [085 revisão 2] a gota some acima da linha da boca
    if (g.fase !== 'olho' && v > OLHO_V + 15 && du < OLHO_U + 4) res.caixas.push(`LÁGRIMA de ${g.dono} desce por DENTRO do rosto (|u−300| ${du.toFixed(0)}: tem de ir para a borda)`);
    if (du < 40) res.caixas.push(`LÁGRIMA de ${g.dono} no nariz (|u−300| ${du.toFixed(0)})`);
    if (du > 100) res.caixas.push(`LÁGRIMA de ${g.dono} na altura da ORELHA, longe do olho (|u−300| ${du.toFixed(0)}: parece suor)`);
    if (v < OLHO_V - 8) res.caixas.push(`LÁGRIMA de ${g.dono} acima do olho (v ${v.toFixed(0)})`);
    if (((du) / 150) ** 2 + ((v - 280) / 150) ** 2 > 1) res.caixas.push(`LÁGRIMA de ${g.dono} SOLTA no ar, fora do rosto (u ${u.toFixed(0)}, v ${v.toFixed(0)})`);
    const a = _gotaPrev[g.id]; if (a && _t - a.t > 0.001 && _t - a.t < 0.04 && g.P.y > a.y + 0.001) res.caixas.push(`LÁGRIMA de ${g.dono} SOBE ${((g.P.y - a.y) * 100).toFixed(1)} cm num quadro`);
    _gotaCur[g.id] = { t: _t, y: g.P.y }; }
  // (M · lição 011) enumeração "pecado, impureza, culpa": 0,45 s depois de cada palavra as manchas já diminuíram mais 1/3 (cada item muda de forma visível NA sua palavra)
  if (_lava && cards[_lava.k].m.visible) _lava.palavras.forEach((w, i) => { const lim = 1 - (i + 1) / _lava.palavras.length + 0.05;
    if (_t >= w + 0.45 && _lava.sujo > lim) res.caixas.push(`MANCHAS de ${_lava.k} não somem na palavra ${i + 1} (sujo ${_lava.sujo.toFixed(2)} > ${lim.toFixed(2)})`); });
  // (J · regras 16/32) LAVAR: o jato de água CHEGA às mãos em concha (fim do jato a ≤ 2,5% da largura das mãos, na tela) e as mãos estão em concha
  if (_jatoMaos) { const a = proj(_jatoMaos.fim.x, _jatoMaos.fim.y, _jatoMaos.fim.z), b = proj(_jatoMaos.maos.x, _jatoMaos.maos.y, _jatoMaos.maos.z), d = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
    if (d > 0.025) res.caixas.push(`JATO não chega às mãos (${(d * 100).toFixed(1)}% da largura)`);
    if (_t > 51.1 && !(_pose.homem || {}).concha) res.caixas.push('LAVAR sem as mãos em concha'); }
  // (Q · regras 4/82, achada no olho na 075) MÃO NO QUADRIL com o cotovelo para FORA: a mão na altura do quadril (v 585–700), o cotovelo ≥ 45 px para fora do ombro
  //   e para fora da mão, por mais de 0,1 s seguidos (3 quadros) = ERRO (é o caminho do angMix SOLTO → concha)
  { const q = {}; for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
      for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd); if (po.abracaSaco) continue; if (po.obede && b.mao[0] > 240 && b.mao[0] < 360 && b.mao[1] > 540 && b.mao[1] < 600) continue;   /* [085, como em 078] a mão POUSADA na manta do bebê (no meio, em cima dele) não é mão no quadril (?teste=bebeQuadril continua ERRO) */ if ((b.mao[1] > 585 && b.mao[1] < 700 && (b.cot[0] - b.sh[0]) * sd > 45 && (b.cot[0] - b.mao[0]) * sd > 25) || (b.mao[1] > 552 && b.mao[1] < 700 && (b.cot[0] - b.sh[0]) * sd > 60 && Math.abs(b.mao[0] - 300) < 200)) q[k + sd] = 1; } }   // [077 revisão · ponto 6] + a mão na cintura/barriga (v > 552) com o cotovelo MUITO aberto (> 60 px para fora do ombro), mesmo com a mão para dentro do cotovelo   // [077 revisão · ponto 6] + a mão no FLANCO (do lado do quadril) com o cotovelo aberto, mesmo com a mão para fora do cotovelo
    const a = _quadAnt; if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);
    else { const n = {}, err = []; for (const kk of Object.keys(q)) { n[kk] = (a && a.cena === _cena && _t - a.t < 0.04 && a.n[kk] ? a.n[kk] : 0) + 1; if (n[kk] > 1) err.push(`MÃO NO QUADRIL com o cotovelo para fora: ${kk} (${n[kk]} quadros)`); }
      res.caixas.push(...err); _quadAnt = { t: _t, cena: _cena, n, err }; } }
  // (X2 · regra 77, revisão 073 → 075) mãos JUNTAS no meio (< 110 px, as duas erguidas) como POSE: mais de 6 quadros seguidos (0,2 s) = ERRO
  //   (a passagem da concha por DENTRO, rente à barriga, junta as mãos por ~0,1 s e não é pose)
  { const a = _juntAnt; if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);
    else { const n = {}, err = []; for (const [kk, g] of Object.entries(_juntas)) { n[kk] = (a && a.cena === _cena && _t - a.t < 0.04 && a.n[kk] ? a.n[kk] : 0) + 1; if (n[kk] > 6) err.push(`${kk}: mãos JUNTAS no meio por ${n[kk]} quadros (${g.toFixed(0)} px < 110; antebraços em X)`); }
      res.caixas.push(...err); _juntAnt = { t: _t, cena: _cena, n, err }; } }
  // (N · regra 68) NUVEM cortada na borda do quadro = ERRO
  if (visivel(ceu)) for (const n of NUVENS) { if (!n.visible) continue; const b = new THREE.Box3().setFromObject(n); let den = 0, fo = 0;
    for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = proj(x, y, z); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) den++; else fo++; }
    if (den && fo) { res.caixas.push('NUVEM cortada na borda do quadro'); break; } }
  // (G2 · regra 32, ponto 7) a gota de luz CHEGA (≤ 3% do fim do caminho ou já sendo recebida) só em mãos que JÁ estão em concha
  for (const k of new Set(_chegadas)) if (!(_pose[k] || {}).concha) res.caixas.push(`GOTA DE LUZ chega a ${k} antes da concha`);
  // (O · regras 12/31) GOTA DE LUZ ou de ÁGUA dentro da caixa do rosto de QUALQUER cartão visível (não só do _foco), mais perto da câmera que o rosto = ERRO
  for (const [k] of vis) { if (_foco.includes(k) || (_pose[k] || {}).luz) continue; const c = cards[k], s = c.m.scale.x, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a), Fw = rostoCartao(k), dF = cam.position.distanceTo(Fw), fr = 0.24 * s;
    for (const [nome, o] of _parts) { if (!visivel(o)) continue; const Q = o.getWorldPosition(new THREE.Vector3()); const lx = (Q.x - Fw.x) * ax + (Q.z - Fw.z) * az, ly = Q.y - Fw.y;
      if (cam.position.distanceTo(Q) < dF && Math.abs(lx) < fr && Math.abs(ly) < fr) { res.caixas.push(`partícula (${nome}) no rosto de ${k}`); break; } } }

  // (D · regra 66) piscada a ±0,3 s de uma palavra-chave em quem está no _foco
  if (pertoChave(_t)) for (const k of _foco) if (cards[k].m.visible && (_pose[k] || {}).blink) res.caixas.push(`${k} PISCA perto da palavra-chave (${_t.toFixed(2)} s)`);
  // (H · 069 "mão sem braço", adaptada) mão dentro da cabeça SEM o braço desenhado por cima (bracoFrente/maoBoca): a mão some atrás do rosto = ERRO
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (((u - 300) / 150) ** 2 + ((v - 275) / 140) ** 2 < 1 && po.frente !== (sd < 0 ? 'e' : 'd')) res.caixas.push(`${k}: mão ${sd < 0 ? 'esquerda' : 'direita'} ESCONDIDA atrás da cabeça (sem bracoFrente)`); } }
  // (I · regra 65) objeto-chave do plano INTEIRO no quadro (nenhum canto da caixa fora)
  for (const [nome, objs] of _inteiros) { const b = new THREE.Box3(); for (const o of objs) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) continue; let fora = 0;
    for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = proj(x, y, z); if (q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) fora++; }
    if (fora) res.caixas.push(`OBJETO-CHAVE ${nome} cortado pela borda`); }
  // ——— [077] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
  // (P · regra 102) PEGAR no MESMO plano: o objeto só pode estar na mão se a passagem pedra → mão aconteceu NA TELA, dentro de um plano (nunca no corte);
  //   enquanto encosta ou segura, a mão fica a ≤ 2,5% da largura do punho do objeto (regras 16/93)
  if (_pega) { const a = _pegaAnt;
    if (!(a && Math.abs(_t - a.t) <= 0.001)) { if (a && a.cena === _cena && _t - a.t < 0.04 && !a.naMao && _pega.naMao) _pegou = true; _pegaAnt = { t: _t, cena: _cena, naMao: _pega.naMao }; }
    if (_pega.naMao && !_pegou) res.caixas.push(`PEGAR: ${_pega.nome} já na mão sem a pegada na tela (corte de mãos vazias para o objeto na mão)`);
    if (_pega.naMao || _pega.tocando) { const q1 = proj(_pega.mao.x, _pega.mao.y, _pega.mao.z), q2 = proj(_pega.grip.x, _pega.grip.y, _pega.grip.z), d = Math.hypot(q1[0] - q2[0], (q1[1] - q2[1]) * H / W) / 2;
      if (d > 0.025) res.caixas.push(`PEGAR: a mão longe de ${_pega.nome} (${(d * 100).toFixed(1)}% da largura)`); }
    // (B · regras 55/104) o objeto carregado nunca passa NA FRENTE do braço que segura (cotovelo e meio do antebraço escondidos = mão sem braço)
    if (_pega.naMao && _pega.dono && _pose[_pega.dono]) { const k = _pega.dono, b = bracoPos(_pose[k].arms, _pega.lado), cx = caixaTela([_pega.obj]), dObj = cam.position.distanceTo(_pega.obj.getWorldPosition(new THREE.Vector3()));
      if (cx) for (const [u, v] of [b.cot, [(b.cot[0] + b.mao[0]) / 2, (b.cot[1] + b.mao[1]) / 2]]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z);
        if (dObj < cam.position.distanceTo(Q) - 0.01 && q[0] > cx.x0 && q[0] < cx.x1 && q[1] > cx.y0 && q[1] < cx.y1) { res.caixas.push(`${_pega.nome} NA FRENTE do braço de ${k} (mão sem braço)`); break; } }
      // (T · regra 70) a TRAVESSA da cruzinha nunca passa por cima do tronco entre o queixo e o cinto (lê como carregar nos ombros)
      if (_pega.barra) { const [a0, a1] = _pega.barra.map(P => uvVis(k, P)), u0 = Math.min(a0[0], a1[0]), u1 = Math.max(a0[0], a1[0]), vv = (a0[1] + a1[1]) / 2;
        if (u1 > 214 && u0 < 386 && vv > 400 && vv < 620) res.caixas.push(`TRAVESSA da ${_pega.nome} sobre o tronco de ${k} (u ${u0.toFixed(0)}–${u1.toFixed(0)}, v ${vv.toFixed(0)})`); }
      // (S · regras 20/38) tomar a cruz SEM DOR e sem peso: rosto de dor ou corpo curvado = ERRO; a cruz é PEQUENA (≤ 35% da altura de quem a leva)
      const po = _pose[k]; if (DOR.includes(po.e) || ['angry', 'bravo', 'grita', 'firme', 'falaFirme', 'chora'].includes(po.e)) res.caixas.push(`${_pega.nome} carregada com cara de dor ou peso ('${po.e}')`);
      if ((po.lean || 0) > 6 || (po.aceno || 0) > 25) res.caixas.push(`${_pega.nome} carregada com o corpo curvado (peso)`);
      const al = altObj([_pega.obj]), ak = (res.foco.find(q => q.k === k) || {}).alt; if (ak && al > 0.35 * ak) res.caixas.push(`${_pega.nome} grande demais (${(al / ak * 100).toFixed(0)}% da altura de ${k})`); }
  }
  // (F · regra 101) objeto plano (cruzinha, saco) visto pela FACE: a normal da face a ≤ 45° da direção da câmera
  for (const [nome, o] of _faces) { if (!visivel(o)) continue; const n = V3(0, 0, 1).applyQuaternion(o.getWorldQuaternion(new THREE.Quaternion())), v = cam.position.clone().sub(o.getWorldPosition(new THREE.Vector3())).normalize(), ang = Math.acos(Math.min(1, Math.abs(n.dot(v)))) * 180 / Math.PI;
    if (ang > 45) res.caixas.push(`${nome} visto pela ARESTA (${ang.toFixed(0)}° > 45°)`); }
  // (C · regra 103) COLUNA de luz contínua: a base encosta no chão (com a poça) e a ponta de cima fica FORA do quadro (vem da fonte, de fora)
  for (const C of CILS) { if (!C.G.visible || C.o < 0.05) continue; const P = C.G.position, y0 = P.y - C.h / 2, tp = proj(P.x, P.y + C.h / 2, P.z);
    if (y0 > 0.05) res.caixas.push(`COLUNA de luz não encosta no chão (base a ${y0.toFixed(2)} m)`);
    if (tp[2] < 1 && tp[1] < 1 && Math.abs(tp[0]) < 1) res.caixas.push('COLUNA de luz com a ponta de cima DENTRO do quadro (parece chama)');
    if (C.poca && !C.poca.visible && C.chega !== false) res.caixas.push('COLUNA de luz sem a poça no chão'); }
  // (D · regras 38/104) DIREÇÃO DE TELA de quem segue Jesus: em todo plano da chave 'segue' o deslocamento na tela tem o sinal de DIR.segue (+1: da esquerda para a direita)
  if (_dirKey && _partida) for (const [k, x] of Object.entries(_partida)) { const id = _cena + k; if (!(id in _dirIni)) _dirIni[id] = x; const dx = x - _dirIni[id];
    if (Math.abs(dx) > 0.08 && Math.sign(dx) !== DIR[_dirKey]) res.caixas.push(`DIREÇÃO DE TELA de ${k} invertida no plano (${_dirKey} vai para ${DIR[_dirKey] > 0 ? 'a direita' : 'a esquerda'})`); }
  // (E · regra 105) nos CLOSES (altura mínima ≥ 25%): figurante MEIO escondido atrás de quem está no _foco (20–85% da largura coberta) ou com o rosto coberto = ERRO
  if (_foco.length) for (const [o, oc] of vis) { if (_foco.includes(o)) continue;   /* [v92 rev] roda em TODO plano com _foco, também abaixo de 25% */ const dO = cam.position.distanceTo(oc.m.position);
    const ext = kk => { const a = poseCartao(kk, 160, 560), b = poseCartao(kk, 440, 560); const xa = proj(a.x, a.y, a.z)[0], xb = proj(b.x, b.y, b.z)[0]; return [Math.min(xa, xb), Math.max(xa, xb)]; };
    const [o0, o1] = ext(o), F = rostoCartao(o), qf = proj(F.x, F.y, F.z); if (o1 < -1 || o0 > 1) continue;
    for (const k of _foco) { if (!cards[k].m.visible || cam.position.distanceTo(cards[k].m.position) > dO - 0.05) continue; const [k0, k1] = ext(k), cob = Math.max(0, Math.min(o1, k1) - Math.max(o0, k0)) / Math.max(1e-6, o1 - o0);
      const T = topoCartao(k), P = cards[k].m.position, yt = proj(T.x, T.y, T.z)[1], yb = proj(P.x, P.y, P.z)[1];
      if (qf[0] > k0 && qf[0] < k1 && qf[1] < yt && qf[1] > yb) res.caixas.push(`FIGURANTE ${o} com o rosto coberto por ${k}`);
      else if (cob > 0.2 && cob < 0.85) res.caixas.push(`FIGURANTE ${o} meio escondido atrás de ${k} (${(cob * 100).toFixed(0)}%)`); } }
  // (K · regra 68, revisão 077) CENÁRIO (pedra, arbusto, árvore) cortado na borda em QUALQUER quadro do plano = ERRO
  for (const c of CENARIO) if (!c.fixo && visivel(c.g) && cortado(c.g)) { res.caixas.push(`CENÁRIO cortado na borda (${c.tipo})`); break; }
  // (Y · regra 109, revisão 077) TRONCO ou POSTE atrás de uma CABEÇA: o eixo (com o raio) passa pela caixa da cabeça na tela (do topo ao queixo) = parece sair da cabeça
  for (const c of CENARIO) { if (!visivel(c.g)) continue; for (const [A, Bt, r] of c.troncos) for (const [k, cc] of vis) { const po = _pose[k] || {}; if (po.luz) continue;
      const s0 = cc.m.scale.x, T = topoCartao(k), Q = poseCartao(k, 300, 445), a = yawDe(cc.m), ax = Math.cos(a), az = -Math.sin(a), F = rostoCartao(k);
      const qF = proj(F.x, F.y, F.z); if (qF[2] >= 1 || Math.abs(qF[0]) > 1.05 || Math.abs(qF[1]) > 1.05) continue;
      const xl = proj(F.x - 0.27 * s0 * ax, F.y, F.z - 0.27 * s0 * az)[0], xr = proj(F.x + 0.27 * s0 * ax, F.y, F.z + 0.27 * s0 * az)[0], yt = proj(T.x, T.y, T.z)[1], yq = proj(Q.x, Q.y, Q.z)[1], dK = cam.position.distanceTo(cc.m.position);
      let bate = false; for (let i = 0; i <= 12 && !bate; i++) { const P = A.clone().lerp(Bt, i / 12); if (cam.position.distanceTo(P) < dK) continue; const q = proj(P.x, P.y, P.z); if (q[2] >= 1) continue;
        const rr = r / cam.position.distanceTo(P) / Math.tan(cam.fov * Math.PI / 360) / (W / H); if (q[0] + rr > Math.min(xl, xr) && q[0] - rr < Math.max(xl, xr) && q[1] < yt && q[1] > yq) bate = true; }
      if (bate) res.caixas.push(`TRONCO (${c.tipo}) atrás da cabeça de ${k}`); } }
  // (E2 · revisão 077) objeto CARREGADO (a cruzinha) a ≥ 5% das bordas
  if (_pega && _pega.naMao) { const c = caixaTela([_pega.obj]); if (c && (c.x0 < -0.9 || c.x1 > 0.9 || c.y0 < -0.9 || c.y1 > 0.9)) res.caixas.push(`${_pega.nome} a menos de 5% da borda (x ${c.x0.toFixed(2)}..${c.x1.toFixed(2)})`); }
  // (H2 · regra 8, revisão 077) MÃOS DADAS: mãos de duas pessoas a < 8% da largura uma da outra na tela (fora de abraço/toque/entrega)
  if (!_toques.length && !_abraco && !_dar) { const ms = vis.map(([k]) => [k, (_maos[k] || []).filter((_, i) => !(_segura.filter(sg => sg.dono === k).length >= 2 && _segura.some(sg => sg.dono === k && sg.sd === (i ? 1 : -1))))]);   /* [v82 rev · regra 121] só fica de fora a mão que segura um adereço ENTRE as duas mãos da mesma pessoa */ for (let i = 0; i < ms.length; i++) for (let j = i + 1; j < ms.length; j++) for (const A of ms[i][1]) for (const Bm of ms[j][1]) {
    const a = proj(A.x, A.y, A.z), b = proj(Bm.x, Bm.y, Bm.z); if (Math.abs(a[0]) > 1 || Math.abs(b[0]) > 1) continue; const d = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
    if (d < 0.08 && (A.y > 0.75 || Bm.y > 0.75)) res.caixas.push(`MÃOS de ${ms[i][0]} e ${ms[j][0]} a ${(d * 100).toFixed(1)}% da largura (parecem de mãos dadas)`); } }
  // (V · regra 75) quem FALA gesticula com a palma PARA CIMA: palma vertical (palmas) na fala = ERRO (só o "não" de Jesus em 'corta' é a palma à frente do peito, regra 3)
  for (const k of _falam) { const po = _pose[k]; if (po && cards[k].m.visible && po.palmas && _naoOk !== k) res.caixas.push(`${k} fala com a PALMA VERTICAL (regra 75: palma para cima)`); }
  // (G · regra 23 / tom) no anúncio do sofrimento ninguém sorri
  if (_serio) for (const [k] of vis) if (['alegre', 'falaAlegre', 'happy', 'serenoSorri', 'ri', 'corajoso'].includes((_pose[k] || {}).e)) res.caixas.push(`${k} SORRI no anúncio do sofrimento ('${_pose[k].e}')`);
  // ——— [081] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
  { const lumHex = h => { const c = new THREE.Color(h), x = c.getHex(); return 0.299 * (x >> 16 & 255) + 0.587 * (x >> 8 & 255) + 0.114 * (x & 255); };
    const fw = cam.getWorldDirection(new THREE.Vector3()), prof = P => P.clone().sub(cam.position).dot(fw);
    // (K1 · regra 62) CANGA com os PINOS PARA CIMA (para baixo parece mesa); no plano dela, as duas pontas a ≥ 5% das bordas
    if (visivel(CANGA)) { CANGA.updateMatrixWorld(); const up = V3(0, 1, 0).applyQuaternion(CANGA.getWorldQuaternion(new THREE.Quaternion()));
      if (up.y < 0.7) res.caixas.push(`CANGA com os pinos para baixo (parece mesa: regra 62)`);
      const pts = [-1, 1].map(s2 => V3(s2 * CANGA_L / 2, 0, 0).applyMatrix4(CANGA.matrixWorld));
      if (_cangaChave) for (const P of pts) { const q = proj(P.x, P.y, P.z); if (q[2] >= 1 || Math.abs(q[0]) > 0.9 || Math.abs(q[1]) > 0.9) { res.caixas.push(`CANGA: ponta a menos de 5% da borda (x ${q[0].toFixed(2)}, y ${q[1].toFixed(2)})`); break; } }
      // (K2 · regras 62/70) CARREGADA: a viga fica ATRÁS do cartão (as mãos À FRENTE), abaixo do queixo (nada encosta na cabeça: regra 132), sem cara de dor (nada de tortura)
      if (_canga && cards[_canga.dono].m.visible) { const k = _canga.dono, dK = prof(poseCartao(k, 300, 478)), dC = prof(CANGA.position);
        if (dC > dK - 0.05) res.caixas.push(`CANGA ATRÁS do corpo de ${k} (a viga aparece dos dois lados do pescoço, as mãos soltas): tem de ir À FRENTE do tronco`);
        const [, vTopo] = uvVis(k, CANGA.position.clone().add(V3(0, 0.05, 0))); if (vTopo < 445) res.caixas.push(`CANGA encosta na cabeça de ${k} (topo da viga em v ${vTopo.toFixed(0)} < 445)`);
        const po = _pose[k] || {}; if (['chora', 'falaChora', 'angustia', 'falaAngustia', 'grita', 'panico', 'angry', 'bravo', 'choque', 'falaChoque'].includes(po.e)) res.caixas.push(`CANGA carregada com cara de DOR ('${po.e}'): nada de tortura`);
        for (const sd of [-1, 1]) { const Hm = poseCartao(k, ...bracoPos(po.arms, sd).mao), Pv = CANGA.position.clone().addScaledVector(camR(), sd * 0.125).addScaledVector(V3(0, 1, 0).applyQuaternion(cam.quaternion), 0.065), a = proj(Hm.x, Hm.y, Hm.z), b = proj(Pv.x, Pv.y, Pv.z);
          if (Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2 > 0.025) res.caixas.push(`CANGA: a mão ${sd < 0 ? 'esquerda' : 'direita'} de ${k} longe da viga`); } }
      // (K3 · regra 62) POUSADA: nenhuma ponta sobre o cartão de alguém (na tela, mais perto da câmera que ele)
      else if (CANGA.position.y < 0.3) for (const [k, c] of vis) for (const P of pts) { const [u, v] = noDesenho(k, P); if (u > 120 && u < 480 && v > 140 && v < 1010 && prof(P) < prof(c.m.position) + 0.05) res.caixas.push(`CANGA: ponta sobre o corpo/os pés de ${k}`); } }   // [v82 rev] inclui os PÉS (entre os pinos = pés presos)
    // (A1 · regras 16/93) ADEREÇO PELA MÃO: cada ponto de pega a ≤ 2,5% da largura da mão de quem segura (na tela)
    for (const sg of _segura) { if (!cards[sg.dono].m.visible || !_pose[sg.dono]) continue; const Hm = poseCartao(sg.dono, ...bracoPos(_pose[sg.dono].arms, sg.sd).mao), a = proj(Hm.x, Hm.y, Hm.z), b = proj(sg.P.x, sg.P.y, sg.P.z);
      const d = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2; if (d > 0.025) res.caixas.push(`${sg.nome}: a mão ${sg.sd < 0 ? 'esquerda' : 'direita'} de ${sg.dono} longe da pega (${(d * 100).toFixed(1)}% da largura)`);
      // (A2 · regra 55) o objeto com ≥ 40 de luminância de diferença da roupa de quem o segura
      const dl = Math.abs(lumHex(sg.cor) - lumHex(ELENCO[sg.dono].manto)); if (dl < 40) res.caixas.push(`${sg.nome} da cor da roupa de ${sg.dono} (Δ luminância ${dl.toFixed(0)} < 40)`); }
    // (A3 · regra 55) adereço desenhado visível sem dono: o cesto/pão parado no ar (só vale fora do banco)
    for (const [nome, A] of [['cesto do egoísta', CESTO_E], ['cesto', CESTO_H], ['pão', PAO], ['metade', MEIA[0]], ['metade', MEIA[1]]]) { if (!A.m.visible) continue;
      const P = A.m.position, noBanco = Math.abs(P.x - BANCO[0]) < 0.45 && Math.abs(P.z - BANCO[1]) < 0.2 && P.y < BANCO_H + 0.25;
      if (!noBanco && !_segura.some(sg => sg.P.distanceTo(P) < 0.4) && !(_dar && _dar.obj === A.m)) res.caixas.push(`${nome} solto no ar (sem mão)`); }
    // (P1 · regra 44) PÃO RASGADO: as metades a ≥ 15% das bordas do quadro e acima do tampo do banco (na tela)
    if (_paoChave && MEIA[0].m.visible) { const c = caixaTela([MEIA[0].m, MEIA[1].m]); if (c && (c.x0 < -0.7 || c.x1 > 0.7 || c.y0 < -0.7 || c.y1 > 0.7)) res.caixas.push(`PÃO RASGADO a menos de 15% da borda (x ${c.x0.toFixed(2)}..${c.x1.toFixed(2)}, y ${c.y0.toFixed(2)}..${c.y1.toFixed(2)})`);
    }
    // (G1 · conteúdo) BRIGA SEM GOLPE: a mão de um dos dois nunca chega à cabeça do outro (na tela) nem passa acima da linha dos ombros dele
    if (_briga) { const [a, b] = _briga; for (const [k, o] of [[a, b], [b, a]]) { if (!cards[k].m.visible || !cards[o].m.visible || !_pose[k]) continue;
      for (const sd of [-1, 1]) { const Hm = poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao), [u, v] = noDesenho(o, Hm, 0, (_pose[o] || {}).lean || 0);
        if (u > 120 && u < 480 && v < 440) { res.caixas.push(`GOLPE: a mão de ${k} na cabeça/ombro de ${o} (u ${u.toFixed(0)}, v ${v.toFixed(0)})`); break; } } }
      for (const k of _briga) if (['angry', 'bravo', 'grita'].includes((_pose[k] || {}).e)) res.caixas.push(`${k} GRITANDO de raiva na briga ('${_pose[k].e}'): só bronca ('firme')`); }
    // (E1 · regra 59) o ESCRIBA (a lógica da lei mandando) só aparece DENTRO da moldura dourada da lembrança
    // (L1 · regra 128) COLUNA DE LUZ só em plano aberto: mais LARGA que os ombros de quem recebe e com a POÇA à vista no quadro
    for (const C of CILS) { if (!C.G.visible || C.o < 0.05) continue; const P = C.G.position, dC = cam.position.distanceTo(V3(P.x, 1, P.z)), rx = C.r / dC / Math.tan(cam.fov * Math.PI / 360) / (W / H);
      if (C.poca) { const q = proj(C.poca.position.x, C.poca.position.y, C.poca.position.z); if ((!C.poca.visible && C.chega !== false) || q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 0.98) res.caixas.push('COLUNA de luz sem a POÇA à vista (em close vira antena: regra 128)'); }
      for (const k of _foco) { if (!cards[k].m.visible) continue; const m = cards[k].m, a2 = yawDe(m), ax = Math.cos(a2), az = -Math.sin(a2), y = m.position.y + 1.0;
        const hw = Math.abs(proj(m.position.x + 0.22 * m.scale.x * ax, y, m.position.z + 0.22 * m.scale.x * az)[0] - proj(m.position.x, y, m.position.z)[0]);
        if (rx < hw) res.caixas.push(`COLUNA de luz mais estreita que os ombros de ${k} (regra 128)`); } }
    // (O1 · regra 132) OMBROS EM T: o cotovelo na altura do ombro (v < 470) com a mão junto do ombro (< 80 px) = bandeja/robô
    for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue; for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd);
      if (b.cot[1] < 470 && Math.hypot(b.mao[0] - b.sh[0], b.mao[1] - b.sh[1]) < 80) { res.caixas.push(`${k}: OMBRO EM T (cotovelo v ${b.cot[1].toFixed(0)}, mão junto do ombro)`); break; } } }
    // (B1 · regra 8, revisão v82) MÃO de quem está no _foco a ≥ 5% da borda do quadro
    for (const k of _foco) { if (!cards[k].m.visible || !_pose[k]) continue; for (const sd of [-1, 1]) { const Hm = poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao), q = proj(Hm.x, Hm.y, Hm.z);
      if (q[2] < 1 && (Math.abs(q[0]) > 0.9 || Math.abs(q[1]) > 0.9)) { res.caixas.push(`mão de ${k} a menos de 5% da borda (x ${q[0].toFixed(2)})`); break; } } }
    // (T1 · revisão v82) MÃO NO OMBRO do outro: a ≤ 3% da largura do ombro (na tela) e com o cotovelo abaixo do ombro
    if (_ombro && cards[_ombro.quem].m.visible) { const b = bracoPos(_pose[_ombro.quem].arms, _ombro.sd), Hm = poseCartao(_ombro.quem, ...b.mao), a = proj(Hm.x, Hm.y, Hm.z), d = _ombro.outro ? Math.min(...OMBRO_DES.map(([u, v]) => { const Q = poseCartao(_ombro.outro, u, v), o = proj(Q.x, Q.y, Q.z); return Math.hypot(a[0] - o[0], (a[1] - o[1]) * H / W) / 2; })) : (() => { const o = proj(_ombro.P.x, _ombro.P.y, _ombro.P.z); return Math.hypot(a[0] - o[0], (a[1] - o[1]) * H / W) / 2; })();   /* [085 revisão] o OMBRO DO DESENHO do outro (nunca o alvo declarado no código) */
      if (d > 0.03) res.caixas.push(`MÃO NO OMBRO longe do ombro (${(d * 100).toFixed(1)}% da largura)`); if (b.cot[1] < b.sh[1]) res.caixas.push('MÃO NO OMBRO com o cotovelo acima do ombro'); }
    // (P2 · revisão v82) BLOCO DE CENÁRIO (banco, mureta) em primeiro plano cobrindo ≥ 30% do TRONCO de alguém (v 455–760, u 190–410) = ERRO (lê como púlpito/lápide)
    for (const o of OBST) { if (!o.m || !visivel(o.m)) continue; const cb = caixaTela([o.m]); if (!cb || cb.atras) continue; const dO = prof(o.m.position); if (dO < cam.near) continue;
      for (const [k, c] of vis) { if (dO > prof(c.m.position)) continue; const A = poseCartao(k, 190, 455), Bq = poseCartao(k, 410, 760), a = proj(A.x, A.y, A.z), b = proj(Bq.x, Bq.y, Bq.z);
        const x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]), y0 = Math.min(a[1], b[1]), y1 = Math.max(a[1], b[1]), ov = Math.max(0, Math.min(x1, cb.x1) - Math.max(x0, cb.x0)) * Math.max(0, Math.min(y1, cb.y1) - Math.max(y0, cb.y0)) / Math.max(1e-6, (x1 - x0) * (y1 - y0));
        if (ov >= 0.3) { res.caixas.push(`${o.o} em primeiro plano cobre ${(ov * 100).toFixed(0)}% do tronco de ${k}`); break; } } }
    // (M1 · regras 112/119) as MIGALHAS ficam no chão ou no banco (nunca paradas no ar)
    for (const m of _migReg) { if (!m.visible) continue; if (_t > 33.8 && m.position.y > 0.05 && Math.abs(m.position.y - BANCO_H - 0.012) > 0.02) { res.caixas.push('MIGALHA parada no ar'); break; } }
  }
  // ——— [084] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
  { // (C1 · regra 134) CONTA NA TELA: os n itens visíveis, cada um INTEIRO no quadro, com ≥ 3% da altura e SEM sobreposição (caixas projetadas, 6% de folga por lado)
    for (const c of _conta) { const vs = c.objs.filter(o => visivel(o)); if (vs.length !== c.n) res.caixas.push(`CONTA ${c.nome}: ${vs.length} à vista (≠ ${c.n})`);
      const partes = o => o.userData && o.userData.cab ? [caixaTela([o.children[0]]), caixaTela([o.userData.cab])].filter(Boolean) : [caixaTela([o])].filter(Boolean);
      const cx = vs.map(o => caixaTela([o])).filter(Boolean), px = vs.map(partes);
      for (const b of cx) { if ((b.y1 - b.y0) / 2 < 0.03) { res.caixas.push(`CONTA ${c.nome}: item com ${((b.y1 - b.y0) * 50).toFixed(1)}% < 3% da altura`); break; }
        if (b.x0 < -0.9 || b.x1 > 0.9 || b.y0 < -0.9 || b.y1 > 0.9 || b.atras) { res.caixas.push(`CONTA ${c.nome}: item a menos de 5% da borda`); break; } }
      const enc = b => { const mx = 0.06 * (b.x1 - b.x0), my = 0.06 * (b.y1 - b.y0); return [b.x0 + mx, b.x1 - mx, b.y0 + my, b.y1 - my]; };
      let sob = 0; for (let i = 0; i < px.length; i++) for (let j = i + 1; j < px.length; j++) if (px[i].some(A => px[j].some(Bx => { const a = enc(A), b = enc(Bx); return a[0] < b[1] && b[0] < a[1] && a[2] < b[3] && b[2] < a[3]; }))) sob++;
      if (sob) res.caixas.push(`CONTA ${c.nome}: ${sob} par(es) sobrepostos na tela`); }
    // (O1 · regra 131) VERBO DE OLHAR: depois de _olhar.b a cabeça e as pupilas de k apontam para o lado do alvo (look·lado ≥ 0,5 e cabeça·lado ≥ 4); antes de _olhar.a, não
    if (_olhar && cards[_olhar.k].m.visible) { const po = _pose[_olhar.k] || {}, s = _olhar.lado;
      if (_t >= _olhar.b && (po.look * s < 0.5 || po.cabeca * s < 4)) res.caixas.push(`OLHAR: ${_olhar.k} não vira para o alvo (look ${(po.look || 0).toFixed(2)}, cabeça ${(po.cabeca || 0).toFixed(1)})`);
      if (_t < _olhar.a && po.look * s > 0.3) res.caixas.push(`OLHAR: ${_olhar.k} já olha para o alvo antes do verbo (não há virada no plano)`); }
    // (D1 · regra 135) "DAR" precisa de distância: no começo do trajeto, origem e destino a ≥ 8% da largura na tela
    if (_dar && _dar.obj && _t >= _dar.desde && _t < _dar.desde + 0.05) { const P = _dar.obj.getWorldPosition(new THREE.Vector3()), a = proj(P.x, P.y, P.z), b = proj(_dar.destino.x, _dar.destino.y, _dar.destino.z), d = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
      if (d < 0.08) res.caixas.push(`DAR ${_dar.nome}: origem e destino a ${(d * 100).toFixed(1)}% da largura (< 8%)`); }
    // (T2 · regras 4/132, revisão v85) BRAÇO EM T: cotovelo na altura do ombro ou acima (v < 470) com a mão ABAIXO do cotovelo (antebraço caído) por mais de 3 quadros = ERRO
    { const q = {}; for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue; for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd); if (b.cot[1] < 470 && b.mao[1] > b.cot[1] + 15) q[k + sd] = 1; } }
      const a = _tAnt; if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);
      else { const n = {}, err = []; for (const kk of Object.keys(q)) { n[kk] = (a && a.cena === _cena && _t - a.t < 0.04 && a.n[kk] ? a.n[kk] : 0) + 1; if (n[kk] > 3) err.push(`BRAÇO EM T (cotovelo na altura do ombro, antebraço caído): ${kk} (${n[kk]} quadros)`); }
        res.caixas.push(...err); _tAnt = { t: _t, cena: _cena, n, err }; } }
    // (P3 · regra 66 revisão) piscada de QUALQUER cartão dentro do intervalo de uma palavra (± 0,3 s) ou nos primeiros 0,2 s do plano
    if (pertoChave(_t)) for (const [k] of vis) if ((_pose[k] || {}).blink) { res.caixas.push(`${k} PISCA dentro de palavra/ação/início de plano (${_t.toFixed(2)} s)`); break; }
    // (G2 · regra 113) palavra de GRUPO: pelo menos n pessoas da lista à vista e inteiras no quadro
    if (_grupo) { let n = 0; for (const k of _grupo.ks) { if (!cards[k].m.visible) continue; let fora = false; for (const u of [80, 520]) for (const v of [150, 960]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); if (q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) fora = true; } if (!fora) n++; }
      if (n < _grupo.n) res.caixas.push(`GRUPO "${_grupo.nome}": só ${n} pessoas inteiras (< ${_grupo.n})`); }
    // (H3 · revisão 2) MÃO NA CABEÇA DE OUTRO: a mão de um cartão a menos de 3% da largura do contorno da cabeça de OUTRO cartão (na tela) = ERRO (lê como afago/tapa)
    for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
      for (const sd of [-1, 1]) { const Hm = poseCartao(k, ...bracoPos(po.arms, sd).mao), a = proj(Hm.x, Hm.y, Hm.z); if (a[2] >= 1) continue;
        for (const [o, oc] of vis) { if (o === k || (_pose[o] || {}).luz) continue; const F = rostoCartao(o), E = poseCartao(o, 450, 292), b = proj(F.x, F.y, F.z), e = proj(E.x, E.y, E.z);
          const r = Math.hypot(e[0] - b[0], (e[1] - b[1]) * H / W) / 2, d = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2, dz = cam.position.distanceTo(Hm) - cam.position.distanceTo(F);
          if (d - r < 0.03)   /* NA TELA, seja qual for a profundidade: uma mão 2 m atrás ainda parece pousada na cabeça */ { res.caixas.push(`MÃO de ${k} na cabeça de ${o} (${((d - r) * 100).toFixed(1)}% do contorno)`); break; } } } }
    // ——— [085] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
    // (BB · de 078, regras 8/31) BEBÊ no colo: a cabeça dentro do quadro e não coberta por outro cartão; nenhuma mão (de ninguém) sobre o rosto do bebê
    // (B2 · conteúdo, Isaías 66 "mamar") o bebê está SEMPRE dormindo, enrolado na manta, na altura do colo (cabeça em v ≥ 515 no cartão, nunca erguida ao peito);
    //   quem segura o bebê tem o manto fechado (nada de braço/peito nu) = nunca amamentação na tela
    for (const [k] of vis) { const po = _pose[k]; if (!po || !po.obede) continue;
      const Hc = cabecaBebe(k), q = proj(Hc.x, Hc.y, Hc.z);
      if (q[2] >= 1 || Math.abs(q[0]) > 0.96 || Math.abs(q[1]) > 0.96) res.caixas.push(`BEBÊ sem a cabeça no quadro (colo de ${k})`);
      else { const quem = atrasDeCartao(Hc, vis.filter(([o]) => o !== k)); if (quem) res.caixas.push(`BEBÊ coberto por ${quem}`); }
      for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (Math.hypot(u - 251 - (po.obedeX || 0), v - 528 - (po.obedeY || 0)) < 50) res.caixas.push(`MÃO de ${k} sobre o rosto do bebê`); }
      if (po.bebeAcordado) res.caixas.push(`BEBÊ acordado no colo de ${k} (sempre dormindo, aconchegado)`);
      if ((po.obedeY || 0) < -13) res.caixas.push(`BEBÊ erguido até o peito de ${k} (obedeY ${po.obedeY})`);
      if (po.bracoNu || !ELENCO[k].manto) res.caixas.push(`quem segura o bebê (${k}) sem o manto fechado`); }
    // (R1 · regras 29/33/54/160) a ÁGUA do rio: cor legível (max−min ≥ 25 quando a luminância < 230, medida na cor do material) e com textura
    for (const A of _aguas) { if (!visivel(A)) continue; const hx = A.material.color.clone().multiply(new THREE.Color(A.userData.base || '#3a8ad0')).getHex(), r = hx >> 16 & 255, g = hx >> 8 & 255, b = hx & 255, lum = 0.299 * r + 0.587 * g + 0.114 * b;
      if (Math.max(r, g, b) - Math.min(r, g, b) < 25 && lum < 230) res.caixas.push(`ÁGUA cinza (max−min ${Math.max(r, g, b) - Math.min(r, g, b)}, lum ${lum.toFixed(0)})`);
      if (!A.material.map) res.caixas.push('ÁGUA sem textura (chão morto: regra 160)'); }
    // (R2 · regra 29) o RIO CORRE: enquanto está na tela, a textura da água anda (offset muda entre quadros seguidos do mesmo plano)
    if (_rioCorre) { const o = _rioCorre.tex.offset.x + _rioCorre.tex.offset.y, a = _rioAnt;
      if (!(a && Math.abs(_t - a.t) <= 0.001)) { const err = []; if (a && a.cena === _cena && _t - a.t > 0.001 && _t - a.t < 0.04 && Math.abs(o - a.o) < 1e-5) err.push('RIO PARADO: a água não corre entre dois quadros'); _rioAnt = { t: _t, cena: _cena, o, err }; res.caixas.push(...err); }
      else res.caixas.push(...a.err); }
    // (N1 · regras 105/117) NAÇÕES: nenhuma CABEÇA sobre outra na tela (círculos da cabeça, raio de 0,2 m, sem se tocar) entre quem está no _grupo
    if (_grupo && _grupo.cabecas) { const vs = _grupo.ks.filter(k => cards[k].m.visible), cs = vs.map(k => { const F = rostoCartao(k, 0, -20), q = proj(F.x, F.y, F.z), E = cards[k].m, a = yawDe(E), s = E.scale.x, G = F.clone().add(V3(0.2 * s * Math.cos(a), 0, -0.2 * s * Math.sin(a))), qg = proj(G.x, G.y, G.z); return [k, q, Math.hypot((qg[0] - q[0]) * W / 2, (qg[1] - q[1]) * H / 2)]; });
      for (let i = 0; i < cs.length; i++) for (let j = i + 1; j < cs.length; j++) { const [a, qa, ra] = cs[i], [b, qb, rb] = cs[j], d = Math.hypot((qa[0] - qb[0]) * W / 2, (qa[1] - qb[1]) * H / 2);
        if (d < ra + rb) res.caixas.push(`CABEÇAS de ${a} e ${b} sobrepostas na tela (${d.toFixed(0)} px < ${(ra + rb).toFixed(0)})`); }
      // [085 revisão] ROSTO coberto: o rosto de quem está atrás (círculo do rosto) não pode cair na cabeça de quem está na frente, CONTANDO o turbante/capuz (círculo maior, mais alto)
      for (const a of vs) for (const b of vs) { if (a === b) continue; const da = cam.position.distanceTo(cards[a].m.position), db = cam.position.distanceTo(cards[b].m.position); if (da >= db) continue;
        const pc = (k, dv, r) => { const F = rostoCartao(k, 0, dv), q = proj(F.x, F.y, F.z), m = cards[k].m, an = yawDe(m), G = F.clone().add(V3(r * m.scale.x * Math.cos(an), 0, -r * m.scale.x * Math.sin(an))), qg = proj(G.x, G.y, G.z); return [q, Math.hypot((qg[0] - q[0]) * W / 2, (qg[1] - q[1]) * H / 2)]; };
        const [qa, ra] = pc(a, -40, 0.27), [qb, rb] = pc(b, 10, 0.16), d = Math.hypot((qa[0] - qb[0]) * W / 2, (qa[1] - qb[1]) * H / 2);
        if (d < ra + rb) res.caixas.push(`ROSTO de ${b} coberto pela cabeça/turbante de ${a} (${d.toFixed(0)} px < ${(ra + rb).toFixed(0)})`); } }
    // (L2 · regras 28/128) Deus só como LUZ: em close (altura mínima ≥ 35%) a luz divina é CONTRALUZ atrás dos ombros (pool 'p' alongado, mais longe da câmera que o cartão);
    //   nenhuma coluna 3D num close
    if (_alt >= 0.35) { for (const C of CILS) if (C.G.visible && C.o > 0.05) res.caixas.push('COLUNA de luz num CLOSE (use contraluz: regra 128)');
      for (const m of POOLS.p) { if (!m.visible || m.material.opacity < 0.05) continue; const k = _foco[0]; if (!k || !cards[k].m.visible) continue;
        const fw = cam.getWorldDirection(new THREE.Vector3()), pr = P => P.clone().sub(cam.position).dot(fw); if (pr(m.position) < pr(cards[k].m.position) + 0.05) res.caixas.push(`CONTRALUZ na FRENTE de ${k} (precisa ficar atrás dos ombros)`); } }
    // (C2 · regras 31/154/185) CONSOLO: mão no ombro (≤ 3%) e nunca no rosto; quem consola não usa expressão proibida de carinho (já no bloco do carinho)
    if (_consolo) { const { quem, outro } = _consolo; if (cards[quem].m.visible && cards[outro].m.visible && _pose[quem]) { const F = rostoCartao(outro), qf = proj(F.x, F.y, F.z), E = poseCartao(outro, 450, 292), qe = proj(E.x, E.y, E.z), r = Math.hypot((qe[0] - qf[0]) * W / 2, (qe[1] - qf[1]) * H / 2);
      for (const sd of [-1, 1]) { const Hm = poseCartao(quem, ...bracoPos(_pose[quem].arms, sd).mao), q = proj(Hm.x, Hm.y, Hm.z); if (Math.hypot((q[0] - qf[0]) * W / 2, (q[1] - qf[1]) * H / 2) < r + 0.03 * W) res.caixas.push(`CONSOLO: a mão de ${quem} no rosto/cabeça de ${outro}`); } } }
  }
  auditoria095(res, vis);
  res.caixas = [...new Set(res.caixas)];
  return res;
}
let _semBrilho = false;
const _buf = new Uint8Array(W * H * 4);
function lumRosto(fs) { const gl = R.getContext(), out = {};
  for (const q of fs) { if (q.invisivel || !q.F) continue; const px = Math.round((q.F[0] + 1) / 2 * W), py = Math.round((q.F[1] + 1) / 2 * H), h = Math.max(4, Math.round(q.rr * H / 2 * 0.5));
    if (px - h < 0 || px + h >= W || py - h < 0 || py + h >= H) continue;
    const b = new Uint8Array(4 * (2 * h) * (2 * h)); gl.readPixels(px - h, py - h, 2 * h, 2 * h, gl.RGBA, gl.UNSIGNED_BYTE, b);
    let sAc = 0; for (let i = 0; i < b.length; i += 4) sAc += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; out[q.k] = sAc / (b.length / 4); }
  return out; }
function topoQuadro() { const gl = R.getContext(), n = 80, b = new Uint8Array(W * n * 4); gl.readPixels(0, H - n, W, n, gl.RGBA, gl.UNSIGNED_BYTE, b); const c = [0, 0, 0]; let m = 0;
  for (let i = 0; i < b.length; i += 4 * 13) { c[0] += b[i]; c[1] += b[i + 1]; c[2] += b[i + 2]; m++; } return c.map(v => v / m); }
function brilhoQuadro() { const gl = R.getContext(); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, _buf); let s = 0, n = 0;
  for (let i = 0; i < _buf.length; i += 4 * 97) { s += 0.299 * _buf[i] + 0.587 * _buf[i + 1] + 0.114 * _buf[i + 2]; n++; } return s / n; }

const TESTE = new URLSearchParams(location.search).get('teste') || '';   // casos que PRECISAM falhar na AUDIT (?teste=…), ver testeQuebra() no fim
let _fome = [];
let _darAnt = null, _cotAnt = null;   // [066 revisão 3] lado do cotovelo de cada braço no quadro anterior   // [066 revisão 2] o objeto passado no quadro anterior (AUDIT de salto)
const TETO_VISTO = () => _fora;   // [073] o plano diz se é ao ar livre (regras 33/54/67)
let _tenazSo = false, _perdao = null, _fora = false, _inteiros = [], _lava = null, _jatoMaos = null;
let _gotaPrev = {}, _gotaCur = {}, _gotaT = -1, _quadAnt = null, _juntAnt = null, _juntas = {};
function caixaTela(lista) { const b = new THREE.Box3(); for (const o of [].concat(lista)) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) return null; let x0 = 9, x1 = -9, y0 = 9, y1 = -9, atras = false;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = proj(x, y, z); if (p[2] > 1) atras = true; x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  return { x0, x1, y0, y1, atras }; }
const DOR = ['choque', 'medo', 'angustia', 'chora', 'falaChoque', 'falaMedo', 'falaAngustia', 'falaChora', 'grita', 'sad', 'falaTriste', 'panico'];
// ——— poses (de 073) ———
const devagarW = k => 0.5 + 4 * Math.pow(k - 0.5, 3);
const PEITO_R = { ...SOLTO_O, ...ikRamo(-1, 268, 466, -1) };   // [077 revisão] o rico: a mão no ALTO do peito
const PEITO_I = { ...SOLTO_O, ...ikRamo(-1, 262, 505, -1) };                      // a mão ESQUERDA no peito, alta (v 505, acima do cinto); entra por flexiona (regras 4/82)
const peito = k => flexiona(SOLTO_O, PEITO_I, k);
const PERGUNTA = { ...ikRamo(-1, 228, 500, -1), ...ikRamo(1, 372, 500, 1), concha: true };   // [regra 85] concha: cada mão do SEU lado da linha do meio, palmas para cima
const angMix = (A, B, k) => { k = clamp(k); const a = _angPad(A), b = _angPad(B); return { armL: lerp(a.armL, b.armL, k), bendL: lerp(a.bendL, b.bendL, k), armR: lerp(a.armR, b.armR, k), bendR: lerp(a.bendR, b.bendR, k) }; };
// [075 revisão · regras 4/77/82/85] SOLTO → CONCHA por DENTRO: 1ª parte (60%) o OMBRO fica parado e o cotovelo fica COLADO ao corpo (onde está no braço solto, ~35 px
//   para fora do ombro); só o ANTEBRAÇO gira para dentro e para cima, e a mão sobe rente à barriga a partir do cinto até sair da faixa do quadril (v < 580);
//   2ª parte: a mão vai em linha reta até a concha, com o ramo do cotovelo do fim da 1ª parte (o mesmo da concha). Mão que já está alta (no peito) vai reta.
//   k = tempo LINEAR (lin); o ease fica aqui dentro.
const sobeCubo = k => 1 - Math.pow(1 - clamp(k), 3);
const angDe = (sd, a1, f) => sd < 0 ? { armL: -a1, bendL: a1 - f } : { armR: a1, bendR: f - a1 };   // ombro→cotovelo (a1) e antebraço (f), ângulos do bracoPos
function conchaDe(A, k, Bp = PERGUNTA) { k = clamp(k);   // [077] Bp = a pose de destino (padrão: a concha); ORA → SOLTO usa conchaDe(SOLTO, 1 − k, ORA)
  if (k <= 0) return { ...A }; if (k >= 1) return { ...Bp };
  const kk = sm(k), o = Bp.concha ? { concha: kk > 0.6 } : {}, pa = _angPad(A), pb = _angPad(Bp);
  for (const sd of [-1, 1]) { const ba = bracoPos(pa, sd), B = bracoPos(pb, sd).mao;
    if (ba.mao[1] < 640) { Object.assign(o, ikRamo(sd, lerp(ba.mao[0], B[0], kk), lerp(ba.mao[1], B[1], kk), ramoDe(pb, sd))); continue; }
    const E = ba.cot, a1 = Math.atan2(E[0] - OMBRO[sd], E[1] - 455), f0 = Math.atan2(ba.mao[0] - E[0], ba.mao[1] - E[1]), f1 = -sd * Math.acos(clamp((578 - E[1]) / 120, -1, 1));
    if (kk < 0.6) { Object.assign(o, angDe(sd, a1, lerp(f0, f1, kk / 0.6))); continue; }
    const P1 = { ...SOLTO_O, ...angDe(sd, a1, f1) }, H1 = bracoPos(P1, sd).mao, q = (kk - 0.6) / 0.4;
    Object.assign(o, ikRamo(sd, lerp(H1[0], B[0], q), lerp(H1[1], B[1], q), ramoDe(P1, sd))); }
  return o; }
const concha = k => conchaDe(SOLTO_O, k);
const conchaDoPeito = k => conchaDe(PEITO_I, k);
const lin = (t, a, d = 0.5) => clamp((t - a) / d);
const desceConcha = k => conchaDe(SOLTO_O, 1 - k);
let _camSpec = null;
const _visCache = {};
function visiveisPlano(posFn, ks, ab, manter = false) { const key = _cena; if (_visCache[key]) return _visCache[key];
  if (TESTE === 'fatia' || TESTE === 'cabecaFora') return new Set(ks);   // (os testes das regras 6/52 desenham todo mundo, sem a escolha do plano)
  const ok = new Set(ks), spec = _camSpec, a = ab ? ab[0] : spec.a, b = ab ? ab[1] : spec.b;
  for (const tt of [0, 1, 2, 3, 4, 5, 6].map(i => i < 6 ? a + (b - a) * i / 6 : b - 1e-3)) { spec.f(tt); const Rr = camR();   // [081] 7 amostras: quem anda no plano de câmera fixa
    for (const k of ks) { const [x, z] = posFn(k, tt); let den = 0, fora = 0;
      for (const y of [0.6, 1.34]) for (const s of [-1, 1]) { const q = proj(x + Rr.x * 0.5 * s, y, z + Rr.z * 0.5 * s); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) den++; else fora++; }
      const qt = proj(x, 1.92, z), qc = proj(x, 0.76, z);
      if (den && fora) ok.delete(k); if (qt[2] < 1 && qt[1] > 1 && Math.abs(qc[0]) < 1 && Math.abs(qc[1]) < 1) ok.delete(k); }
    // [081 · regra 105] quem não é do _foco e ficaria MEIO escondido atrás de alguém do _foco (20–85% coberto) ou com o ROSTO coberto sai do plano inteiro
    const ext = (x, z) => { const xa = proj(x - Rr.x * 0.28, 0.88, z - Rr.z * 0.28)[0], xb = proj(x + Rr.x * 0.28, 0.88, z + Rr.z * 0.28)[0]; return [Math.min(xa, xb), Math.max(xa, xb)]; };
    if (!manter) for (const k of ks) { if (_foco.includes(k) || !ok.has(k)) continue; const [x, z] = posFn(k, tt), dk = cam.position.distanceTo(V3(x, 0, z)), [o0, o1] = ext(x, z), qf = proj(x, 1.42, z);
      for (const f of (k[0] === 'f' && k.length === 2 ? ks.filter(o => o !== k && ok.has(o)) : _foco)) { if (!ks.includes(f)) continue; const [fx, fz] = posFn(f, tt); if (cam.position.distanceTo(V3(fx, 0, fz)) > dk - 0.05) continue;
        const [f0, f1] = ext(fx, fz), cob = Math.max(0, Math.min(o1, f1) - Math.max(o0, f0)) / Math.max(1e-6, o1 - o0), yt = proj(fx, 1.75, fz)[1], yb = proj(fx, 0, fz)[1];
        if ((qf[0] > f0 && qf[0] < f1 && qf[1] < yt && qf[1] > yb) || (cob > 0.15 && cob < 0.9)) ok.delete(k); } } }
  spec.f(_t); _visCache[key] = ok; return ok; }
// desenha a praça: base = pose comum; p[k] = pose de cada um (por cima da base); posFn = lugar (com a travessia); luz = cor do ambiente
function praca(LL, { base = {}, p = {}, posFn = (k => LL[k]), luz, ab, manter = false }) {
  const ks = Object.keys(LL), vis = visiveisPlano((k, tt) => posFn(k, tt), ks, ab, manter);
  for (const k of ks) { if (!vis.has(k)) continue; const [x, z] = posFn(k, _t);
    pessoa(k, x, z, { e: 'sad', blink: B(_t, k.length * 7 + x * 3), look: 0, ...SOLTO_P, ...base, ...(p[k] || {}) }, luz); }
  return vis; }
// [regra 68] nuvem cortada na borda: sai do plano INTEIRO (decidido com a câmera do 1º e do último quadro)
const _nuvCache = {};
const cortado = obj => { const b = new THREE.Box3().setFromObject(obj); if (b.isEmpty()) return false; let den = 0, fo = 0;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = proj(x, y, z); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) den++; else fo++; }
  return den > 0 && fo > 0; };
// [077 revisão · regra 68] nuvens E cenário (pedras, arbustos, árvores) cortados na borda saem do plano INTEIRO (decidido com a câmera do 1º, do meio e do último quadro)
function nuvensDoPlano() { if (!_camSpec || TESTE === 'nuvemCortada') return; const key = _cena;
  if (!_nuvCache[key]) { const fora = new Set(), cen = new Set();
    for (const tt of [_camSpec.a, (_camSpec.a + _camSpec.b) / 2, _camSpec.b - 1e-3]) { _camSpec.f(tt);
      NUVENS.forEach((n, i) => { if (cortado(n)) fora.add(i); });
      if (TESTE !== 'cenarioCortado') CENARIO.forEach((c, i) => { if (!c.fixo && cortado(c.g)) cen.add(i); }); }
    _camSpec.f(_t); _nuvCache[key] = { fora, cen }; }
  _nuvCache[key].fora.forEach(i => NUVENS[i].visible = false); _nuvCache[key].cen.forEach(i => CENARIO[i].g.visible = false); }
// a mão de k no punho do objeto: alvo no cartão = onde o ponto APARECE no plano do cartão; ramo do cotovelo fixo (regra 48)
const ramoMao = { '-1': -1, '1': 1 };
function maoEm(k, sd, Wp, dv = 0) { const [u, v] = uvVis(k, Wp); return ikRamo(sd, u, v + dv, ramoMao[sd]); }
// ponto no raio câmera → P, à profundidade d da câmera (o objeto fica SEMPRE sob a mão na tela)
const noRaio = (P, d) => cam.position.clone().add(P.clone().sub(cam.position).normalize().multiplyScalar(d));
const soluco = (t, a, b, ph = 0) => (t >= a && t < b && Math.sin((t + ph) * 16.3) > -0.2) ? 'falaTriste' : 'sad';
let _pega = null, _pegaAnt = null, _pegou = false, _faces = [], _dirKey = null, _dirIni = {}, _falam = [], _naoOk = null, _serio = false, _brHist = [];
let _aponta = null, _partida = null;
let _insert = false, _ombro = null, _segura = [], _canga = null, _cangaChave = false, _briga = null, _paoChave = false, _colunaAberta = true;

// ——— [087 · regra 111] TABELA DE LUMINÂNCIA por ambiente (brilho médio do quadro, medido no render pela AUDIT; vizinhos no tempo com |Δ| ≤ 25):
//     monte (dia) ~140 · estrada ~140 · campo de trigo ~140 · metáfora (lembrança dourada) ~140 · aldeia ~140 · cidade que não recebe ~135 → "sodoma" ~115 ·
//     volta (tarde dourada) ~120 · céu do relâmpago e das estrelas (crepúsculo) ~105 ———
Object.assign(AMB, {
  monte: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#6a7a50', hi: 1.55, kc: '#fff0d4', ki: 1.35, luz: '#fff6ea', fog: '#dce6e4', nuv: '#ffffff' },
  monteAlto: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#6a7a50', hi: 1.35, kc: '#fff0d4', ki: 1.15, luz: '#fff6ea', fog: '#dce6e4', nuv: '#ffffff' },
  trigo: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a40', hi: 1.25, kc: '#fff0d4', ki: 1.05, luz: '#fff6ea', fog: '#e4e0cc', nuv: '#ffffff' },
  aldeia: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.05, kc: '#fff0d4', ki: 0.85, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
  fria: { top: '#4a74b8', hor: '#c8dae8', hs: '#fbf4ea', hg: '#5a5a50', hi: 1.45, kc: '#fff4e4', ki: 1.2, luz: '#f8f4ee', fog: '#ccd2dc', nuv: '#eef2f8' },
  sodoma: { top: '#3a4a8a', hor: '#b0b8d8', hs: '#c8c8dc', hg: '#4a4450', hi: 1.15, kc: '#c8cce0', ki: 0.85, luz: '#e4e4ee', fog: '#8a8ca8', nuv: '#7a7c98' },
  lembraP: { top: '#c0904c', hor: '#f0d8a0', hs: '#fff0d0', hg: '#8a7450', hi: 1.5, kc: '#ffe0a8', ki: 1.2, luz: '#fff0d8', fog: '#e8d0a0', nuv: '#fff4e0' },
  tardeM: { top: '#3a64b0', hor: '#a8c4e4', hs: '#ffdcb4', hg: '#5a4a40', hi: 0.6, kc: '#ffb070', ki: 0.52, luz: '#e2c6ae', fog: '#c8c0b8', nuv: '#ffe0c0' },   // a tarde: o MESMO céu azul (nunca azul→laranja: regra 23), só a luz esquenta e baixa (lição 079)
  noiteM: { top: '#3448a8', hor: '#86a4e2', hs: '#ffd0a8', hg: '#3a3a50', hi: 0.8, kc: '#ffa868', ki: 0.65, luz: '#ffe8d8', fog: '#5a6488', nuv: '#8a90b8' },   // o crepúsculo: azul-escuro → azul (a mesma família: regra 23)
  crepus: { top: '#4f74c4', hor: '#bcd2f2', hs: '#ffdcc0', hg: '#5a5a66', hi: 1.65, kc: '#ffb880', ki: 1.35, luz: '#f2e4dc', fog: '#8a98c0', nuv: '#c8c8e8' },   // [091] o crepúsculo CLARO (azul → azul-claro, a mesma família: regra 23), luz quente baixa
  tenda: { top: '#4a74c0', hor: '#b8d0ec', hs: '#fff0d8', hg: '#8a7a6a', hi: 3.1, kc: '#ffd8a8', ki: 1.7, luz: '#fff0e0', fog: '#8a98c0', nuv: '#c8c8e8' },   // [091] dentro da tenda (o pano listrado claro)
  tardeT: { top: '#4a74c0', hor: '#b8d0ec', hs: '#ffdcb4', hg: '#6a5a48', hi: 1.0, kc: '#ffb070', ki: 0.85, luz: '#ecd4bc', fog: '#d0c8c0', nuv: '#fff0e0' },   // [091] a tarde mais clara (o mesmo céu azul; só a luz esquenta)
  tardeP: { top: '#5a8ce0', hor: '#d0e2f4', hs: '#ffe4c4', hg: '#6a6a48', hi: 1.15, kc: '#ffc080', ki: 0.95, luz: '#f2dcc4', fog: '#d8d8d0', nuv: '#ffffff' },   // [091] o céu da pipa
  casa: { top: '#2a2040', hor: '#4a3a60', hs: '#ffe0b8', hg: '#5a3a2a', hi: 2.15, kc: '#ffc890', ki: 1.5, luz: '#fff0e0', fog: '#3a2a20', nuv: '#5a4a60' },   // (de 086) a casa de Paulo à noite, com a lamparina
  seco: { top: '#3a7ed4', hor: '#d4e6ee', hs: '#fff2e0', hg: '#7a6a50', hi: 1.55, kc: '#fff0d4', ki: 1.35, luz: '#fff6ea', fog: '#e0e2d8', nuv: '#ffffff' },   // (de 086) o campo seco
});
// [099 · regras 15/99/111] a PARÁBOLA no dourado da lembrança (campoL) e a NOITE da parábola (noiteL: azul → azul-claro, nunca cinza), com o brilho casado nos cortes;
//   a casa: o plano aberto (casaW) um pouco mais claro que os closes de Jesus (o manto claro dele sobe o brilho do quadro)
Object.assign(AMB, {
  campoL: { top: '#c89a50', hor: '#f6e2b0', hs: '#fff0d0', hg: '#8a7450', hi: 1.32, kc: '#ffe0a8', ki: 1.08, luz: '#fff0d8', fog: '#ecd6a8', nuv: '#fff4e0' },
  noiteL: { top: '#4058b0', hor: '#96b0e6', hs: '#d8e0f8', hg: '#56566e', hi: 2.1, kc: '#c8d4f8', ki: 1.6, luz: '#e8ecf8', fog: '#56608a', nuv: '#8a94c0' },
  campoA: { top: '#c89a50', hor: '#f6e2b0', hs: '#fff0d0', hg: '#8a7450', hi: 1.12, kc: '#ffe0a8', ki: 0.92, luz: '#fff0d8', fog: '#ecd6a8', nuv: '#fff4e0' },   // os anjos (silhuetas claras) sobem o brilho do quadro: a luz do campo baixa um pouco
  campoM: { top: '#c89a50', hor: '#f6e2b0', hs: '#fff0d0', hg: '#9a8460', hi: 1.75, kc: '#ffe0a8', ki: 1.45, luz: '#fff0d8', fog: '#ecd6a8', nuv: '#fff4e0' },   // a macro da semente (terra escura: mais luz para casar o brilho com 14 e 16)
  monteM: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#6a7a50', hi: 1.35, kc: '#fff0d4', ki: 1.15, luz: '#fff6ea', fog: '#dce6e4', nuv: '#ffffff' },
  casaW: { top: '#2a2040', hor: '#4a3a60', hs: '#ffe0b8', hg: '#5a3a2a', hi: 2.6, kc: '#ffc890', ki: 1.8, luz: '#fff0e0', fog: '#3a2a20', nuv: '#5a4a60' },
  casaC: { top: '#2a2040', hor: '#4a3a60', hs: '#ffe0b8', hg: '#5a3a2a', hi: 1.85, kc: '#ffc890', ki: 1.3, luz: '#fff0e0', fog: '#3a2a20', nuv: '#5a4a60' },
});
// palavras-chave e instantes de AÇÃO (regras 66/108/122/158/172): NUNCA pisca dentro de [início − 0,3; fim + 0,3] de qualquer palavra de 4+ letras (lidas do JSON),
//   nem a ±0,3 s de um instante de AÇÃO, nem nos primeiros 0,2 s de um plano
// [174 · W13] KEYS_I com TODAS as palavras de 2+ letras da fala (sem buraco: a última também é chave, regra 187), dos tempos CONFERIDOS (partes/tempos_174.json)
const KEYS_I = [[0.161,0.321],[0.401,0.481],[0.561,0.801],[0.881,0.961],[1.121,1.401],[1.521,1.841],[1.921,2.001],[2.081,2.641],[2.721,2.801],[2.881,2.961],[3.041,3.441],[3.521,3.841],[3.921,4.401],[4.641,5.121],[5.281,5.441],[5.548,5.761],[5.841,5.921],[6.001,6.321],[6.441,6.561],[6.641,6.875],[7.473,7.521],[7.601,7.921],[7.961,8.218],[8.401,8.721],[8.801,8.881],[9.001,9.414],[9.468,9.521],[9.628,9.841],[9.921,10.361],[10.481,10.561],[10.641,10.881],[11.041,11.441],[11.601,11.961],[12.001,12.161],[12.201,12.241],[12.321,12.561],[12.721,13.005],[13.441,13.681],[13.721,13.761],[13.841,14.441],[14.561,14.881],[14.921,14.961],[15.041,15.515],[15.921,16.081],[16.201,16.321],[16.401,16.561],[16.641,16.721],[16.761,16.961],[17.081,17.361],[17.761,18.108],[18.134,18.521],[18.561,19.229],[19.521,19.841],[20.081,20.387],[21.001,21.161],[21.281,21.601],[21.681,21.841],[21.921,22.288],[22.614,22.881],[22.961,23.281],[23.481,23.681],[23.761,23.841],[23.921,24.081],[24.121,24.161],[24.241,24.598],[24.881,25.281],[25.441,25.521],[25.601,25.841],[25.921,26.001],[26.081,26.354],[26.721,26.801],[26.881,26.961],[27.041,27.681],[27.841,28.161],[28.241,28.281],[28.321,28.871],[29.361,29.521],[29.641,29.921],[30.001,30.161],[30.241,30.401],[30.481,30.561],[30.681,31.121],[31.281,31.852],[32.161,32.599],[32.881,33.121],[33.201,33.361],[33.401,33.441],[33.521,33.681],[33.761,33.841],[33.881,34.001],[34.121,34.367],[34.961,35.167],[35.481,35.761],[35.841,36.081],[36.121,36.161],[36.241,36.481],[36.561,36.961],[37.041,37.201],[37.321,37.361],[37.441,37.601],[37.761,38.161],[38.241,38.321],[38.361,38.481],[38.561,39.046],[39.254,39.601],[39.801,39.955],[40.401,40.601],[40.641,40.801],[40.881,41.041],[41.121,41.201],[41.241,41.361],[41.441,41.881],[42.081,42.561],[42.641,42.99],[43.401,43.441],[43.681,44.081],[44.161,44.241],[44.281,44.453],[44.828,44.908],[44.934,44.961],[45.041,45.361],[45.441,45.761],[45.881,46.241],[46.321,46.401],[46.481,46.561],[46.641,46.957],[47.334,47.601],[47.681,48.081],[48.201,48.561],[48.641,48.801],[48.881,48.961],[49.081,49.333],[49.761,49.921],[50.001,50.161],[50.241,50.715],[51.081,51.281],[51.401,51.601],[51.681,51.761],[51.841,52.054],[52.201,52.321],[52.361,52.401],[52.481,52.915],[53.441,53.601],[53.721,53.841],[54.001,54.241],[54.401,54.668],[54.694,54.761],[54.801,54.841],[54.881,54.961],[55.121,55.453],[55.801,56.081],[56.161,56.401],[56.481,56.561],[56.601,56.961],[57.001,57.201],[57.241,57.681],[57.841,57.921],[58.001,58.241],[58.361,59.001],[59.041,59.201],[59.281,59.681],[59.841,60.002],[60.641,60.801],[60.921,61.041],[61.081,61.521],[61.601,61.841],[61.921,62.001],[62.401,62.841],[62.881,63.121],[63.201,63.281],[63.361,63.441],[63.521,63.601],[63.761,64.2],[64.721,65.121],[65.201,65.281],[65.361,65.841],[65.961,66.323]];
const FALA_W = [[0.071,0.081,1],[0.161,0.321,5],[0.401,0.481,2],[0.561,0.801,5],[0.881,0.961,2],[1.121,1.401,3],[1.521,1.841,8],[1.921,2.001,2],[2.081,2.641,6],[2.721,2.801,3],[2.881,2.961,2],[3.041,3.441,5],[3.521,3.841,5],[3.921,4.401,5],[4.561,4.601,1],[4.641,5.121,5],[5.281,5.441,3],[5.548,5.761,5],[5.841,5.921,2],[6.001,6.321,5],[6.441,6.561,4],[6.641,6.875,3],[7.473,7.521,2],[7.601,7.921,4],[7.961,8.218,5],[8.401,8.721,5],[8.801,8.881,2],[9.001,9.414,6],[9.468,9.521,2],[9.628,9.841,6],[9.921,10.361,4],[10.401,10.441,1],[10.481,10.561,3],[10.641,10.881,6],[10.921,10.961,1],[11.041,11.441,7],[11.601,11.961,5],[12.001,12.161,3],[12.201,12.241,2],[12.321,12.561,4],[12.721,13.005,6],[13.441,13.681,7],[13.721,13.761,3],[13.841,14.441,7],[14.561,14.881,5],[14.921,14.961,3],[15.041,15.515,8],[15.921,16.081,2],[16.201,16.321,3],[16.401,16.561,4],[16.641,16.721,3],[16.761,16.961,4],[17.081,17.361,7],[17.401,17.441,1],[17.761,18.108,5],[18.134,18.521,5],[18.561,19.229,8],[19.521,19.841,6],[19.921,20.001,1],[20.081,20.387,5],[20.721,20.881,1],[21.001,21.161,5],[21.201,21.241,1],[21.281,21.601,5],[21.681,21.841,3],[21.921,22.288,6],[22.614,22.881,4],[22.961,23.281,4],[23.361,23.441,1],[23.481,23.681,5],[23.761,23.841,2],[23.921,24.081,5],[24.121,24.161,2],[24.241,24.598,5],[24.881,25.281,4],[25.361,25.401,1],[25.441,25.521,2],[25.601,25.841,5],[25.921,26.001,2],[26.081,26.354,5],[26.721,26.801,2],[26.881,26.961,3],[27.041,27.681,10],[27.721,27.761,1],[27.841,28.161,5],[28.241,28.281,2],[28.321,28.871,9],[29.334,29.348,1],[29.361,29.521,2],[29.641,29.921,6],[30.001,30.161,5],[30.241,30.401,4],[30.481,30.561,3],[30.681,31.121,8],[31.161,31.201,1],[31.281,31.852,9],[32.161,32.599,6],[32.881,33.121,6],[33.201,33.361,3],[33.401,33.441,3],[33.468,33.494,1],[33.521,33.681,5],[33.761,33.841,2],[33.881,34.001,3],[34.121,34.367,5],[34.801,34.881,1],[34.961,35.167,3],[35.481,35.761,4],[35.841,36.081,3],[36.121,36.161,3],[36.241,36.481,5],[36.561,36.961,7],[37.041,37.201,4],[37.241,37.281,1],[37.321,37.361,2],[37.441,37.601,3],[37.761,38.161,7],[38.241,38.321,3],[38.361,38.481,4],[38.561,39.046,6],[39.254,39.601,7],[39.681,39.761,1],[39.801,39.955,3],[40.401,40.601,2],[40.641,40.801,3],[40.881,41.041,4],[41.121,41.201,3],[41.241,41.361,4],[41.441,41.881,8],[41.921,41.961,1],[42.001,42.041,1],[42.081,42.561,8],[42.641,42.99,4],[43.401,43.441,2],[43.681,44.081,7],[44.161,44.241,2],[44.281,44.453,3],[44.828,44.908,6],[44.934,44.961,2],[45.041,45.361,4],[45.441,45.761,4],[45.801,45.841,1],[45.881,46.241,5],[46.321,46.401,3],[46.481,46.561,2],[46.641,46.957,5],[47.334,47.601,4],[47.681,48.081,4],[48.121,48.161,1],[48.201,48.561,5],[48.641,48.801,3],[48.881,48.961,2],[49.081,49.333,5],[49.681,49.721,1],[49.761,49.921,4],[50.001,50.161,6],[50.241,50.715,8],[51.081,51.281,6],[51.321,51.361,1],[51.401,51.601,5],[51.681,51.761,2],[51.841,52.054,3],[52.108,52.161,1],[52.201,52.321,3],[52.361,52.401,2],[52.481,52.915,6],[53.281,53.361,1],[53.441,53.601,3],[53.721,53.841,5],[54.001,54.241,5],[54.401,54.668,5],[54.694,54.761,2],[54.801,54.841,3],[54.881,54.961,2],[55.121,55.453,9],[55.801,56.081,4],[56.161,56.401,3],[56.481,56.561,3],[56.601,56.961,5],[57.001,57.201,3],[57.241,57.681,7],[57.721,57.761,1],[57.841,57.921,2],[58.001,58.241,6],[58.361,59.001,7],[59.041,59.201,3],[59.281,59.681,7],[59.721,59.761,1],[59.841,60.002,3],[60.561,60.601,1],[60.641,60.801,4],[60.921,61.041,4],[61.081,61.521,5],[61.601,61.841,4],[61.921,62.001,2],[62.401,62.841,5],[62.881,63.121,3],[63.201,63.281,3],[63.361,63.441,3],[63.521,63.601,4],[63.761,64.2,6],[64.561,64.641,1],[64.721,65.121,6],[65.201,65.281,3],[65.361,65.841,8],[65.961,66.323,6]];
// [174] instantes de AÇÃO (a chegada, o sentar, a chegada e a separação das nações, o rebanho, as viradas, as palmas, as entregas, a luz, o recuo, os passos) — o filtro de
//   piscada vale também neles (regra 158)
const KEYS = KEYS_I.map(x => x[0]), ACOES = [0.35, 2.35, 5.5, 5.95, 7.3, 9.1, 10.95, 11.35, 11.55, 11.7, 12.45, 13.4, 14.4, 14.5, 15.5, 16.35, 16.85, 17.4, 17.85, 18.15, 18.75, 19.35, 20.1, 20.4, 20.9, 21.35, 23.15, 24.0, 25.05, 25.75, 26.6, 27.7, 27.8, 28.25, 28.35, 30.45, 31.2, 31.65, 32.1, 35.0, 38.25, 39.0, 39.2, 39.75, 40.3, 40.85, 41.4, 42.3, 43.6, 44.15, 44.75, 45.2, 45.3, 46.9, 47.2, 47.6, 49.3, 49.85, 50.3, 51.0, 53.7, 54.15, 59.0, 59.6, 59.85, 62.7, 62.85, 63.4, 63.7, 64.2, 64.6, 66.3];
const CORTES = [0, 2.60, 4.45, 7.05, 9.45, 11.60, 13.15, 15.70, 17.95, 20.45, 22.45, 24.66, 26.46, 29.05, 32.0, 34.55, 37.20, 39.12, 40.20, 43.15, 44.60, 47.05, 49.50, 50.90, 53.10, 55.62, 58.95, 60.25, 62.60, 64.35];
const inicioPlano = t => CORTES.some(c => t >= c && t - c < 0.2);
const pertoChave = t => KEYS_I.some(([s, e]) => t >= s - 0.3 && t <= e + 0.3) || ACOES.some(k => Math.abs(t - k) <= 0.3) || inicioPlano(t);
const DIR = {};   // (ninguém parte nesta história)

// ——— [084/085] AUDIT própria ———
let _tAnt = null, _grupo = null, _conta = [], _devora = null, _olhar = null, _precisaMoldura = false, _sonhoObjs = [], _origemDar = null;
let _aguas = [], _rioCorre = null, _rioAnt = null, _consolo = null;
const OMBRO_DES = [[222, 478], [378, 478]];   // [085 revisão 2 · regra 188] a QUINA do ombro desenhado (onde a manga nasce, logo abaixo do pescoço)
const cabecaBebe = k => poseCartao(k, 251 + ((_pose[k] || {}).obedeX || 0), 528 + ((_pose[k] || {}).obedeY || 0));
// o grupo de um lugar: LL[k] = [x, z, y]; quem ficaria fatiado em QUALQUER quadro do plano (7 amostras da câmera: regra 165) sai do plano inteiro
function grupo(LL, { base = {}, p = {}, luz, manter = false, posFn = null }) {
  const ks = Object.keys(LL), pf = posFn || ((k) => LL[k]), vis = visiveisPlano((k, tt) => pf(k, tt), ks, null, manter);
  for (const k of ks) { if (!vis.has(k)) continue; const q = pf(k, _t);
    pessoa(k, q[0], q[1], { e: 'serenoN', blink: B(_t, SEED[k] || 3), look: 0, ...SOLTO_O, ...base, ...(p[k] || {}) }, luz, q[2] || 0); }
  return vis; }
// o SACO de grão desenhado (pano cru, boca franzida e amarrada; uns grãos dourados na boca — nada de moeda)
function desenhaSacoGrao(g) { const c = () => { g.beginPath(); g.moveTo(82, 52); g.quadraticCurveTo(24, 96, 30, 170); g.quadraticCurveTo(34, 226, 110, 230); g.quadraticCurveTo(190, 228, 192, 168); g.quadraticCurveTo(198, 94, 138, 52); g.closePath(); };
  c(); g.fillStyle = '#c8a874'; g.fill(); g.save(); c(); g.clip(); g.fillStyle = '#b08e5c'; g.beginPath(); g.ellipse(170, 150, 40, 90, 0.1, 0, 7); g.fill();
  g.strokeStyle = 'rgba(120,88,40,.7)'; g.lineWidth = 5; for (const [a, b, cc, d] of [[60, 90, 90, 170], [150, 80, 130, 160], [80, 190, 140, 200]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + cc) / 2 + 12, (b + d) / 2, cc, d); g.stroke(); } g.restore();
  c(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.moveTo(84, 54); g.quadraticCurveTo(110, 20, 136, 54); g.closePath(); g.fillStyle = '#c8a874'; g.fill(); g.lineWidth = 7; g.stroke();
  g.strokeStyle = '#7a5428'; g.lineWidth = 9; g.beginPath(); g.moveTo(82, 56); g.lineTo(138, 56); g.stroke();
  for (const [x, y] of [[100, 30], [114, 26], [124, 34], [108, 40]]) { g.beginPath(); g.ellipse(x, y, 6, 4, 0.4, 0, 7); g.fillStyle = '#f0c040'; g.fill(); g.lineWidth = 2.5; g.strokeStyle = INK; g.stroke(); } }
// a mão no queixo (José sente o rosto barbeado; o faraó pensa): o braço direito por cima do rosto (bracoFrente), cotovelo baixo (regra 3)
const QUEIXO = { ...SOLTO_O, ...ikRamo(1, 328, 418, 1), bracoFrente: 'd' };

const CANGA_T0 = 4.36, CANGA_Y0 = poseY => poseY;   // a canga começa a cair em 4,36 (as mãos se abrem em "libertou", 4,24)
const _R1 = {};
function ramoG(sd) { if (_R1[sd] === undefined) { const ba = bracoPos(SOLTO_O, sd), E = ba.cot, a1 = Math.atan2(E[0] - OMBRO[sd], E[1] - 455), f1 = -sd * Math.acos(clamp((535 - E[1]) / 120, -1, 1)); _R1[sd] = ramoDe({ ...SOLTO_O, ...angDe(sd, a1, f1) }, sd); } return _R1[sd]; }
const ikG = (sd, u, v) => ikRamo(sd, u, v, ramoG(sd));   // [081 · regra 48] TODA mão que segura usa o MESMO ramo do cotovelo do caminho do gesto(): nada de cotovelo virando
// ——— poses [081] ———
const ORA = { ...ikRamo(-1, 290, 505, -1), ...ikRamo(1, 310, 505, 1), ora: true };
const TU_D = { ...SOLTO_O, ...ikFora(1, 500, 575), concha: 'd' };   // [v82 rev] menos estendida: a mão a ≥ 5% da borda       // [regras 58/75] a mão direita estendida, palma PARA CIMA
const TU_E = { ...SOLTO_O, ...ikFora(-1, 55, 588), concha: 'e' };
const LIVRE = { ...ikG(-1, 100, 545), ...ikG(1, 500, 545), concha: true };   // [v82 rev] "livre": os braços se abrem à altura do peito, palmas para cima (cotovelos baixos)   // "livre": os dois braços abertos, palmas PARA CIMA, cotovelos abaixo do ombro
const NAO_J = { ...SOLTO_O, ...ikG(1, 362, 520), palmas: 'd' };   // [v82 rev · regra 3] "não": a PALMA à frente do peito (de lado, com o polegar, lia como "joinha")
const APONTA = { ...SOLTO_O, ...ikRamo(1, 560, 548, -1), dedo: true };   // antebraço quase horizontal: o dedo aponta PARA o homem (não para o chão)     // o escriba aponta (na lembrança)
const naoDe = k => { const P = gesto(NAO_J, k); return { ...SOLTO_O, armR: P.armR, bendR: P.bendR, ...(k > 0.5 ? { palmas: 'd' } : {}) }; };
// SOLTO → gesto de um braço pelo caminho por DENTRO (de 077: o cotovelo colado, a mão sobe rente ao corpo; regras 4/48/82)
function gesto(Bp, k) { k = clamp(k); const o = { ...SOLTO_O }, pb = _angPad(Bp);
  for (const sd of [-1, 1]) { const ba = bracoPos(SOLTO_O, sd), Bh = bracoPos(pb, sd).mao;
    if (Math.hypot(Bh[0] - ba.mao[0], Bh[1] - ba.mao[1]) < 2) continue;
    const E = ba.cot, a1 = Math.atan2(E[0] - OMBRO[sd], E[1] - 455), f0 = Math.atan2(ba.mao[0] - E[0], ba.mao[1] - E[1]), f1 = -sd * Math.acos(clamp((535 - E[1]) / 120, -1, 1));
    const P1 = { ...SOLTO_O, ...angDe(sd, a1, f1) }, H1 = bracoPos(P1, sd).mao, r1 = ramoDe(P1, sd), q1 = 0.42;
    if (k < q1) Object.assign(o, angDe(sd, a1, lerp(f0, f1, sobeCubo(k / q1))));
    else { const q = sm((k - q1) / (1 - q1)), M = [Bh[0], Math.min(Bh[1], H1[1])], q2 = clamp(q / 0.8), q3 = clamp((q - 0.8) / 0.2);
      Object.assign(o, q < 0.8 ? ikRamo(sd, lerp(H1[0], M[0], q2), lerp(H1[1], M[1], q2), r1) : ikRamo(sd, lerp(M[0], Bh[0], q3), lerp(M[1], Bh[1], q3), r1)); } }
  if (k > 0.5) for (const f of ['concha', 'palmas', 'palmaLado', 'dedo']) if (Bp[f]) o[f] = Bp[f];
  return o; }
// mistura só UM braço (sd) de A para B, o outro fica como em A
const umBraco = (A, Bp, sd) => { const n = sd < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'], o = { ...A, [n[0]]: Bp[n[0]], [n[1]]: Bp[n[1]] }; for (const f of ['concha', 'palmas', 'palmaLado', 'dedo']) { if (Bp[f]) o[f] = Bp[f]; } return o; };
// a mão de k (lado sd) no ponto Wp do mundo, com o ramo do cotovelo para FORA e para baixo (ikFora); dv = deslocamento no cartão
const maoNo = (k, sd, Wp, dv = 0) => { const po = _pose[k] || {}, [u, v] = po.lean ? noDesenho(k, Wp, 0, po.lean) : uvVis(k, Wp); return ikG(sd, u, v + dv); };   // [v82 rev] com o lean do cartão (pivô no pé)
// [081] coloca o adereço de modo que o pixel (px, py) do desenho caia no ponto Wp do mundo
function ancora(A, px, py, Wp, luzc, estado = '') { const R0 = V3(1, 0, 0).applyQuaternion(cam.quaternion), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion);
  const C = Wp.clone().addScaledVector(R0, -(px - A.wpx / 2) * A.pxm).addScaledVector(U0, -(A.hpx / 2 - py) * A.pxm); return poeAdereco(A, C, luzc, estado); }
// a mão (lado sd) de k, no mundo, a partir dos ângulos já desenhados
const maoW = (k, sd) => { const [u, v] = bracoPos(_pose[k].arms, sd).mao; return poseCartao(k, u, v); };
// registra quem segura o quê (AUDIT: mão a ≤ 2,5% da largura do ponto de pega; cor do objeto × roupa ≥ 40 de luminância)
const segura = (nome, dono, sd, P, cor) => _segura.push({ nome, dono, sd, P: P.clone(), cor });
// o CESTO no peito de k (as duas mãos nas laterais): devolve os braços; C = centro do desenho
function cestoNoPeito(k, A, C, luzc) { poeAdereco(A, C, luzc, 'c'); const a = ptAdereco(A, ...CESTO_PEGA[0]), b = ptAdereco(A, ...CESTO_PEGA[1]);
  return { arms: { ...SOLTO_O, ...maoNo(k, -1, a), ...maoNo(k, 1, b) }, pegas: [a, b] }; }
const centroCesto = (k, v = 505, du = 0, d = 0.12) => frente(poseCartao(k, 300 + du, v), d);
// a CANGA nos ombros de k: viga ATRÁS do cartão (0,10 m), na linha dos ombros (v 478, abaixo do queixo: regra 132); as mãos À FRENTE da viga, entre os pinos
function cangaNosOmbros(k) { const C = frente(poseCartao(k, 300, 540), 0.12); CANGA.visible = true; CANGA.position.copy(C); CANGA.rotation.set(0, 0, 0); CANGA.rotation.y = yawDe(CANGA); CANGA.updateMatrixWorld();
  // [v82 rev 2 · regras 62/70/132] a canga CARREGADA de fato À FRENTE do corpo (como o cesto): a viga 0,12 m na frente do cartão, cobrindo o tronco na altura do peito;
  //   as duas mãos POUSADAS em cima da madeira (± 0,125 m), cotovelos baixos; nada nos ombros, nada junto da cabeça
  const Rr = camR(), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion); _canga = { dono: k, C: C.clone() };
  return { ...SOLTO_O, ...maoNo(k, -1, C.clone().addScaledVector(Rr, -0.125).addScaledVector(U0, 0.065)), ...maoNo(k, 1, C.clone().addScaledVector(Rr, 0.125).addScaledVector(U0, 0.065)) }; }
function cangaNoChao() { CANGA.visible = true; CANGA.position.copy(CANGA_CHAO); CANGA.rotation.set(0, 0, 0); CANGA.updateMatrixWorld(); }
// a coluna de luz que ANDA junto de quem anda no Espírito (atrás do cartão; off = deslocamento para a frente, no sentido da caminhada)
function colunaJunto(x, z, o, off = 0.1) { CIL_A.G.position.set(x + off, 4.5, z - 0.55); POCA_A.position.set(x + off, 0.045, z - 0.12); POCA_A.scale.set(0.7, 0.55, 1); luzSobre(CIL_A, POCA_A, o); }

// ═════════ [087] posições, poses, o INSERT desenhado, as estrelas e a AUDIT própria ═════════
// MONTE: Jesus à esquerda; os discípulos em DUPLAS (o 2º de cada par meio passo à ESQUERDA e atrás: lado a lado, sem se tapar) e as fileiras de trás nos vãos
const JM = [-1.5, 1.0];
const LDM = { d2: [-0.3, 0.8], d1: [0.45, 0.8], d4: [1.2, 0.8], d3: [1.95, 0.8], d10: [2.7, 0.8], d8: [3.075, -0.5], d9: [0.075, -0.5], d6: [0.825, -0.5], d5: [1.575, -0.5], d7: [2.325, -0.5] };
// [087 revisão · regras 105/117/185/189] os PLANOS ABERTOS do monte: a fileira da frente com 1 m entre as pessoas e a de trás 2,1 m atrás, exatamente nos vãos; com a câmera a ~3,6 m de altura o rosto de trás aparece ACIMA dos ombros da frente e as mãos de trás ficam abaixo das cabeças da frente
const LW = { d2: [-0.2, 0.8], d1: [0.8, 0.8], d4: [1.85, 0.8], d3: [2.9, 0.8], d10: [3.95, 0.8], d9: [0.23, -1.3], d6: [1.398, -1.3], d5: [2.595, -1.3], d8: [3.792, -1.3], d7: [4.989, -1.3] };   // (a de trás corrigida pela perspectiva da câmera central em x ≈ 0,8)
// ALDEIA: o anfitrião e a esposa diante da porta; o vizinho rico diante da casa dele; a pracinha (lugares FIXOS: regras 26/105/156)
// poses (as que se estendem para o lado usam o cotovelo BAIXO, junto do corpo, e chegam por reta(): nunca braço em T nem mão no quadril — regras 4/82/176)
const ikBaixo = (sd, u, v) => { const r = [1, -1].map(q => ikRamo(sd, u, v, q)), c = r.map(x => bracoPos({ ...SOLTO_O, ...x }, sd).cot[1]); return c[0] >= c[1] ? r[0] : r[1]; };
const TU_R = { ...SOLTO_O, ...ikFora(1, 615, 525), concha: 'd' };   // o braço direito ESTICADO para o lado, palma para cima (só em plano aberto)
const FALA_J = { ...SOLTO_O, ...ikBaixo(1, 480, 560), concha: 'd' };   // falando num close: a palma para cima, perto do corpo
const TU_B = { ...SOLTO_O, ...ikBaixo(1, 560, 545), concha: 'd' };   // [regras 58/75] "tu/vai": a mão direita estendida, palma PARA CIMA
const TU_EB = { ...SOLTO_O, ...ikBaixo(-1, 40, 545), concha: 'e' };
const ABRE_A = { ...ikBaixo(-1, 100, 545), ...ikBaixo(1, 500, 545), concha: true };   // braços ABERTOS, palmas para cima, à altura do peito (regras 4/77/85/133)
const abre = k => ({ ...angMix(SOLTO_O, ABRE_A, k), ...(k > 0.5 ? { concha: true } : {}) });
const BENGALA = { ...SOLTO_O, ...ikFora(-1, 95, 640) };   // d2: a mão esquerda no CAJADO, longe do rosto (regra 132)
const cajado = (P = {}) => ({ ...P, armL: BENGALA.armL, bendL: BENGALA.bendL, cajado: true });   // o cajado sempre na esquerda de d2 (identidade da dupla)
const APONTA_CEU = { ...SOLTO_O, ...ikFora(1, 545, 300), dedo: true };   // [regras 173/183] apontar o céu: o braço na diagonal, para fora, longe da cabeça
const CHAMA = t => ({ ...SOLTO_O, ...ikRamo(-1, 150 + 50 * Math.max(0, Math.sin(t * 7)), 548, 1), concha: 'e' });   // o vizinho CHAMA: a palma para cima balançando para si (ramo do cotovelo FIXO: regra 48)
const ACENA = t => ({ ...SOLTO_O, ...ikRamo(-1, 112 - 22 * Math.sin(t * 9), 350, 1) });   // quem cumprimenta na estrada: a mão ESQUERDA (do lado da dupla) aberta ao lado da cabeça, balançando (é um "oi")
const vai = (P, k) => reta(SOLTO_O, P, k);
// correr com os braços dobrados junto do corpo (as mãos nunca passam do meio nem ficam no quadril com o cotovelo aberto)
const correJ = (t, f = 9, ph = 0) => { const s = Math.sin(t * f + ph); return { armL: 0.25 + 0.45 * s, bendL: -1.2, armR: 0.25 - 0.45 * s, bendR: -1.2, walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.02, lean: -10 }; };
// a dupla (d2 à esquerda e atrás de d1)
const PAR = [-0.72, -0.45];
const parPos = (x, z) => ({ d1: [x, z], d2: [x + PAR[0], z + PAR[1]] });
// as ESTRELAS (o "nome escrito no céu", sem letra nenhuma): pontos de luz que se acendem um a um no céu do crepúsculo
const ESTRELAS = Array.from({ length: 7 }, (_, i) => { const m = add(scene, new THREE.Mesh(esfera(0.42, 10, 8), new THREE.MeshBasicMaterial({ color: '#fff6d8', fog: false })), MX - 21 + i * 7 + (rnd(i * 3) - 0.5) * 3, 25 + rnd(i * 5) * 10, -88, 0); m.visible = false; return m; });
let _estrelas = [];
function estrelas(t, t0, dt = 0.12, n = ESTRELAS.length) { NUVENS.forEach(g => g.visible = false);   // [087 revisão 2] no céu da noite, nenhuma nuvem na frente das estrelas
  ESTRELAS.forEach((m, i) => { const k = ease(t, t0 + i * dt, t0 + i * dt + 0.35); if (i >= n || k <= 0.01) return; { const q = proj(m.position.x, m.position.y, m.position.z), mx = 2.6 / cam.position.distanceTo(m.position) / Math.tan(cam.fov * Math.PI / 360); if (q[2] >= 1 || Math.abs(q[0]) > 0.94 - mx * H / W || Math.abs(q[1]) > 0.94 - mx) return; } m.visible = true; m.scale.setScalar(k * (1 + 0.06 * Math.sin(t * 3 + i)));
  glowT('b', m.position.x, m.position.y, m.position.z, 4.2 * k, 0.75 * k); _estrelas.push(m); }); }
// o PÃOZINHO redondo (adereço desenhado, 0,24 m): o que o anfitrião DÁ
const PAOZ = mkAdereco(150, 104, g => { _ell(g, 75, 56, 66, 42, '#d89a4a'); g.fillStyle = 'rgba(255,240,200,.55)'; g.beginPath(); g.ellipse(58, 40, 22, 9, -0.2, 0, 7); g.fill();
  g.strokeStyle = '#a8642a'; g.lineWidth = 5; for (const x of [52, 78, 102]) { g.beginPath(); g.moveTo(x - 8, 36); g.lineTo(x + 6, 50); g.stroke(); } }, 0.0016);
// a mão de k (lado sd) no ponto Wp do mundo, com o cotovelo BAIXO
// [regra 3 · 183] o "não": a PALMA à frente do PEITO, abaixo da barba (a 081 a punha em v 520, junto da barba: lia como "oi")
// [087 revisão · regras 3/176/183] POSE-BASE do "não": a palma à frente do peito (v ≈ 505), o cotovelo BAIXO e junto do corpo, a palma levemente inclinada (dedos para fora e para baixo)
// [087 revisão 2] a mão BAIXA (v 582, as pontas dos dedos ~70 px abaixo da barba), cotovelo junto do corpo; a palma ABRE em rampa (os dedos crescem), nunca por limiar; nada de giro (regra 191)
const NAO_P = { ...SOLTO_O, ...ikRamo(1, 322, 582, 1) };
const naoP = k => { const P = conchaDe(SOLTO_O, k, NAO_P), K = sm((k - 0.55) / 0.45); return { ...SOLTO_O, armR: P.armR, bendR: P.bendR, ...(K > 0 ? { palmas: 'd', palmasK: K } : {}) }; };
const maoNoB = (k, sd, Wp) => { const [u, v] = uvVis(k, Wp); return ikBaixo(sd, u, v); };   // ramo FIXO do cotovelo baixo (regra 48)

// a carta (de 076/086/091): ab 0 = enrolada no meio do peito; 1 = aberta para ler
const cartaPose = (ab, v = 500, du = 0) => { const w = lerp(18, 64, ab); return { ...ikRamo(-1, 300 - w + du, v, -1), ...ikRamo(1, 300 + w + du, v, 1) }; };
// a coluna de luz (Deus só como LUZ) ATRÁS de quem a recebe, centrada nele (regras 80/98), larga (regra 128), com a poça nos pés
function colunaSobre(k, o) { const P = cards[k].m.position, b = atras(V3(P.x, 0, P.z), 0.45); CIL_H.G.position.set(b.x, 4.5, b.z); POCA_H.position.set(P.x, 0.045, P.z + 0.1); luzSobre(CIL_H, POCA_H, o); _perdao = { C: CIL_H, quem: k, outro: null }; }
// o CONTRALUZ (closes): peças alongadas do pool 'p' ATRÁS dos ombros (regra 128)
function contraluz(k, o) { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, 640), 0.35), s = cards[k].m.scale.x; glowT('p', P.x, P.y, P.z, 1.9 * s, 0.32 * o, 3.0 * s); glowT('p', P.x, P.y - 0.2, P.z, 2.6 * s, 0.18 * o, 3.4 * s); }
// as ESTRELAS (087/091) presas ao céu da câmera
const ESTR_NDC = [[-0.72, 0.86], [0.66, 0.78], [-0.42, 0.52], [0.78, 0.34], [-0.8, 0.22], [0.12, 0.9], [0.5, 0.58]];
function estrelasEm(t, t0, dt = 0.14, ndc = ESTR_NDC, n = ESTRELAS.length) { NUVENS.forEach(g => g.visible = false);
  ESTRELAS.forEach((m, i) => { const k = ease(t, t0 + i * dt, t0 + i * dt + 0.35); if (i >= n || i >= ndc.length || k <= 0.01) return;
    const d = V3(ndc[i][0], ndc[i][1], 0.5).unproject(cam).sub(cam.position).normalize(); m.position.copy(cam.position).addScaledVector(d, 90); m.visible = true; m.scale.setScalar(k * (1 + 0.06 * Math.sin(t * 3 + i)) * 0.75);
    glowT('b', m.position.x, m.position.y, m.position.z, 3.4 * k, 0.7 * k); _estrelas.push(m); }); }
// [regras 4/82/183 · de 090] MÃO NO PEITO ALTA e DEITADA: o punho em v 470 (cinto 610, queixo 430: 0,78 da distância), o cotovelo baixo e para dentro; entra pelo gesto() (por DENTRO)
const PEITO_A = { ...SOLTO_O, ...ikBaixo(-1, 285, 470) };
const peitoA = k => gesto(PEITO_A, k);
// o CESTO carregado (toon2 p.cesto, já aprovado): as duas mãos à frente do PEITO (v 520), cada uma do seu lado (regras 85/133), cotovelos junto do corpo
const CESTO_P = { ...ikRamo(-1, 236, 540, -1), ...ikRamo(1, 364, 540, 1), cesto: 'pao' };
const CESTO_ALTO = { ...ikRamo(-1, 236, 515, -1), ...ikRamo(1, 364, 515, 1), cesto: 'pao' };
// a LAMPARINA em cima do cesto (o pão de cima fica em v ≈ mãos − 80): a base na beirada direita do cesto, à frente do cartão
const lampaNoCesto = (k, vMaos) => frente(poseCartao(k, 372, vMaos - 40), 0.1);
// ═════════ [108] posições, poses e efeitos próprios ═════════
const SEED = { paulo: 1, fiel: 3, vizinha: 5, moco: 7, pobre: 11, povo1: 13, povo2: 17, anjo1: 89, anjo2: 97 };
const MULT = [];   // (não há multidão nesta história: a regra Z14 herdada fica desligada)
const PARABOLA = [];   // (não há parábola nem moldura nesta história)
const maoEmT = (k, fn, tt, sd = 1) => { const [u, v] = bracoPos(_angPad(fn(tt)), sd).mao; return poseCartao(k, u, v); };
function luaEm(nx, ny) { const d = V3(nx, ny, 0.5).unproject(cam).sub(cam.position).normalize(); LUA.position.copy(cam.position).addScaledVector(d, 130); LUA.quaternion.copy(cam.quaternion); LUA.visible = true; }
let _fogo = false, _passaros = [], _inimigo = false, _nao = null, _maoGesto = null, _sai = null, _mult = null;
let _jcAnt = null, _visAnt = null, _entra = null, _suor = null, _alq = null, _lampa = null, _brilhoPeito = [], _maoPeito = null, _cesto = null, _acende = [];
const NAO_D = { ...SOLTO_O, ...ikBaixo(1, 334, 489), palmas: 'd', palmasK: 0.85 };
const ABRE_S = { ...ikBaixo(-1, 112, 480), ...ikBaixo(1, 488, 480), concha: true };
const abreS = k => ({ ...angMix(SOLTO_O, ABRE_S, k), ...(k > 0.5 ? { concha: true } : {}) });
// a família da expressão no corte (regra 81, de 100/101/104)
const FAMILIA = e => ({ angry: 'raiva', bravo: 'raiva', grita: 'raiva', firme: 'raiva', falaFirme: 'raiva', focus: 'raiva', falaFocus: 'raiva', corajoso: 'raiva', falaCorajoso: 'raiva',
  sad: 'triste', falaTriste: 'triste', medo: 'triste', falaMedo: 'triste', chora: 'triste', falaChora: 'triste', angustia: 'triste', falaAngustia: 'triste', tired: 'triste', abatido: 'triste',
  alegre: 'alegre', falaAlegre: 'alegre', happy: 'alegre', serenoSorri: 'alegre', ternura: 'alegre', ri: 'alegre', choque: 'choque', falaChoque: 'choque', surprised: 'choque',
  perplexo: 'duvida', falaPerplexo: 'duvida', confuso: 'duvida', falaConfuso: 'duvida', sorrisoFalso: 'trama', falaFalso: 'trama', disfarca: 'trama' })[e] || 'neutro';
let _meio = {};
// o brilho ATRÁS do peito (a cor do cartão nunca muda: regra 194; de 099/104)
const brilha = (k, kk) => { if (!cards[k].m.visible || kk <= 0.01) return; const sc = cards[k].m.scale.x;
  for (const [v, w, h, o] of [[500, 1.0, 1.0, 0.55], [540, 1.4, 1.2, 0.25]]) { const P = atras(poseCartao(k, 300, v), 0.12), m = glowT('b', P.x, P.y, P.z, w * sc, o * kk, h * sc); if (m) m.userData.dono = k; }
  if (kk > 0.25) _brilhoPeito.push(k); };
const maoA = (sd, u, v) => ikG(sd, u, v);
const naFrente = (W0, ks) => { const d = Math.min(...ks.map(k => cam.position.distanceTo(cards[k].m.position))) - 0.1; return noRaio(W0, Math.min(d, cam.position.distanceTo(W0))); };
const arco = (A, Bp, u, h) => { const P = A.clone().lerp(Bp, u); P.y += h * Math.sin(Math.PI * u); return P; };
// ——— posições ———
const FE = [MX + 0.0, 0.55];                 // o fiel na ESTRADA (monte)
const FM = [MW, 0.9];                        // diante da MURALHA (portão fechado em z ≈ −3,0)
const FP = [PH + 0.2, 0.62];                 // na BEIRADA do penhasco (a pedra em z −0,4…1,3; ele fica no meio dela)
const RG = { vizinha: [AX - 0.95, 0.5], fiel: [AX, 0.5], moco: [AX + 0.95, 0.5] };   // a galera na rua de Roma (0,95 m entre os cartões: as cabeças com vão)
const PB = [MX + 0.95, 0.55];                // o pobre, ao lado do fiel (fome e nudez no mesmo quadro)
// ——— poses ———
// a MÃO NO PEITO dos de barba (regras 4/183/199): a palma DEITADA no meio do peito, ABAIXO da ponta da barba (≥ 3% longe do contorno: W13), o cotovelo junto do corpo (W12)
const PEITO_F = { ...SOLTO_O, ...ikRamo(-1, 292, 514, -1) };
const peitoF = k => gesto(PEITO_F, k);
// "aperto" (angústia): a mão aperta de leve contra o peito
const peitoAperta = k => ({ ...SOLTO_O, ...ikRamo(-1, 292 + 6 * k, 514 + 4 * k, -1) });
// [rev 1] SEGURA o rolo fechado: a mão direita abaixo do cinto, o cotovelo para DENTRO (nem no meio, nem no quadril: regras 82/197)
const ikDentro = (sd, u, v) => { const r2 = [1, -1].map(q => ikRamo(sd, u, v, q)), c = r2.map(x => sd * (bracoPos({ ...SOLTO_O, ...x }, sd).cot[0] - OMBRO[sd])); return c[0] <= c[1] ? r2[0] : r2[1]; };
const SEGURA_R = { ...SOLTO_O, ...ikDentro(1, 425, 575) };
const SEGURA_B = { ...SOLTO_O, ...ikDentro(1, 420, 650) };   // [rev 1] no close (20): o rolo ao lado do corpo, longe da mão no peito (nada de braços em X)   // [rev 1] a mão com o rolo ACIMA do tampo (o rolo inteiro à vista)
const PEITO_B = { ...SOLTO_O, ...ikRamo(-1, 292, 534, -1) };   // a mesma mão no peito, mais baixa (cabeça baixa ou quadro pequeno: ≥ 3% da barba, regra 199)
// FALA com a palma para cima (close de Paulo)
const FALA_P = { ...SOLTO_O, ...ikBaixo(1, 480, 560), concha: 'd' };
// FRIO (o pobre): as duas mãos juntas na frente do peito, esfregando (mãos postas de propósito: ora), abaixo da barba
const FRIO = t => ({ ...ikRamo(-1, 288, 520 + 5 * Math.sin(t * 14), -1), ...ikRamo(1, 312, 520 - 5 * Math.sin(t * 14), 1), ora: true });
// a câmera pelo ÂNGULO (de 098): alvo al, yaw em graus, distância D (3D) e elevação ang em graus
const cAng = (al, yaw, D, ang) => [al[0] + Math.sin(yaw * Math.PI / 180) * D * Math.cos(ang * Math.PI / 180), al[1] + D * Math.sin(ang * Math.PI / 180), al[2] + Math.cos(yaw * Math.PI / 180) * D * Math.cos(ang * Math.PI / 180)];
// ——— as LUZES (Deus e Cristo só como luz): sempre ATRÁS do cartão (regra 13), nunca disco (regra 28), nunca tingindo o cartão (regra 194) ———
let _borda5 = [], _coisas = [], _coisaAnt = {};
let _fechaRolo = null, _levantaF = null, _penaAnt = null, _insAnt = {};
let _luzAtras = [], _ondas = [], _luzEmVolta = null, _vela = null, _murinho = null, _chuvaReg = [], _vencedor = null, _tigela = null, _escreve = null;
// o CONTRALUZ (de 098, na cor quente 'p'): duas peças atrás dos OMBROS, o alto abaixo do topo da cabeça — "a luz em volta dele"
function luzAtras(k, o) { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, 470), 0.15), Q = atras(poseCartao(k, 300, 480), 0.15), s = cards[k].m.scale.x;
  const a = glowT('p', P.x, P.y, P.z, 0.98 * s, 0.5 * o, 1.6 * s), b = glowT('p', Q.x, Q.y, Q.z, 1.08 * s, 0.22 * o, 1.75 * s); for (const m of [a, b]) if (m) m.userData.luzDe = k; _luzAtras.push(k); }
// o PULSO REDONDO (de 098, aprovado): cresce de forma concêntrica ATRÁS DO PEITO de 0,6 a 1,2 m e se apaga, em 1,5 s; abaixo do topo da cabeça
function pulsos(k, t, t0s, o = 1) { const P0 = atras(poseCartao(k, 300, 540), 0.45), s = cards[k].m.scale.x;
  for (const t0 of t0s) { const a = t - t0; if (a < 0 || a > 1.5) continue; const f = a / 1.5, sz = (0.6 + 0.6 * Math.sqrt(f)) * s, op = o * Math.min(1, a / 0.15) * (1 - f * f);
    for (let i = 0; i < 2; i++) { const m = glowT('p', P0.x, P0.y, P0.z, sz, 0.8 * op, sz); if (m) { m.userData.ondaDe = k; _ondas.push(m); } } } }
// ——— ambientes (regra 111: o brilho casado nos cortes; céu azul → azul-claro, nunca cinza) ———
Object.assign(AMB, {
  roma: { top: '#3a86e0', hor: '#d8ecf6', hs: '#fff4e6', hg: '#7a6a50', hi: 1.35, kc: '#fff0d8', ki: 1.12, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
  romaN: { top: '#3f62a8', hor: '#a8c0e4', hs: '#e6e6f0', hg: '#5a5658', hi: 1.35, kc: '#e4e8f4', ki: 1.05, luz: '#eef0f6', fog: '#c8ccd8', nuv: '#e8ecf4' },
  estrada: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#6a7a50', hi: 1.35, kc: '#fff0d4', ki: 1.15, luz: '#fff6ea', fog: '#dce6e4', nuv: '#ffffff' },
  estradaN: { top: '#3f62a8', hor: '#a8c0e4', hs: '#eaeaf2', hg: '#5a6050', hi: 1.4, kc: '#e4e8f4', ki: 1.1, luz: '#eef0f6', fog: '#c8ccd8', nuv: '#e8ecf4' },
  tarde: { top: '#346ccc', hor: '#94bce8', hs: '#ffe6c8', hg: '#5a6a44', hi: 1.1, kc: '#ffd6a4', ki: 0.95, luz: '#fff0dc', fog: '#c8dcea', nuv: '#fff2e0' },   // [rev 1] o fim da tarde do plano 18 (o corte para a casa de Paulo não salta > 30 de brilho)
  vale: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#6a7a50', hi: 1.35, kc: '#fff0d4', ki: 1.15, luz: '#fff6ea', fog: '#9cc2ea', nuv: '#ffffff' },   // [rev 1] o penhasco: névoa AZUL no vale (perspectiva aérea: lê fundo, não cinza)
  paulo: { top: '#2a2040', hor: '#4a3a60', hs: '#ffe0b8', hg: '#5a3a2a', hi: 2.6, kc: '#ffc890', ki: 1.8, luz: '#fff0e0', fog: '#3a2a20', nuv: '#5a4a60' },
});
// ═════════ [rev 1] as ASAS de PENA dos anjos (de 092-rico-lazaro ← 089 ← 073; regra 79): só o par de cima, aberto para os lados, atrás do cartão. Filhas do cartão ═════════
const ANJOS = ['anjo1', 'anjo2'];
const asaTx = (() => { const c = canvas(512, 256), g = c.getContext('2d');
  const raiz = [24, 120], pena = (a, L, w, cor) => { g.save(); g.translate(...raiz); g.rotate(a); g.beginPath(); g.moveTo(0, -w * 0.5); g.quadraticCurveTo(L * 0.55, -w * 1.05, L - w * 0.5, -w * 0.45);
    g.arc(L - w * 0.5, 0, w * 0.5, -Math.PI / 2, Math.PI / 2); g.quadraticCurveTo(L * 0.55, w * 1.05, 0, w * 0.5); g.closePath(); g.fillStyle = cor; g.fill(); g.lineWidth = 7; g.strokeStyle = '#c08a2a'; g.stroke();
    g.beginPath(); g.moveTo(L * 0.15, 0); g.lineTo(L - w * 0.7, 0); g.lineWidth = 3; g.strokeStyle = 'rgba(200,150,70,.6)'; g.stroke(); g.restore(); };
  for (let i = 0; i < 7; i++) pena(-0.36 + i * 0.12, 470 - i * 42, 44, i % 2 ? '#fff6e2' : '#fff0d0');
  for (let i = 0; i < 5; i++) pena(-0.3 + i * 0.13, 260 - i * 22, 52, '#fffaf0');
  g.beginPath(); g.ellipse(70, 112, 70, 44, -0.2, 0, 7); g.fillStyle = '#fffcf6'; g.fill(); g.lineWidth = 7; g.strokeStyle = '#c08a2a'; g.stroke();
  return tex(c); })();
const asaMat = new THREE.MeshBasicMaterial({ map: asaTx, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, fog: false });
function mkAsa(L) { const geo = new THREE.PlaneGeometry(L, L / 2); geo.translate(L / 2 - L * 24 / 512, L / 2 * (8 / 256), 0); return new THREE.Mesh(geo, asaMat); }
const ASAS = {};
for (const k of ANJOS) { const A = []; for (const s of [1, -1]) { const pv = new THREE.Object3D(); pv.position.set(s * 0.14, 1.06, -0.03); pv.scale.x = s; const m = mkAsa(0.65); pv.add(m); cards[k].m.add(pv); A.push({ nome: 'cima', s, pv, m, L: 0.65 }); } ASAS[k] = A; }
function asas(k, t, { aberta = 0.5, fase = 0, vel = 5, amp = 9 } = {}) { const bate = Math.sin(t * vel + fase);
  for (const a of ASAS[k]) { const ang = (lerp(48, 30, aberta) + amp * bate) * Math.PI / 180; a.pv.rotation.z = a.s > 0 ? ang : -ang; } }
function pontasAsas(k) { const out = []; for (const a of ASAS[k]) { a.pv.updateMatrixWorld(true); for (const [x, y] of [[a.L * 0.93, -0.06 * a.L], [a.L * 0.75, 0.04 * a.L], [a.L * 0.5, 0.2 * a.L], [a.L * 0.5, -0.2 * a.L]]) out.push(a.pv.localToWorld(V3(x, y, 0))); } return out; }
// [rev 3] a ponta que desce é CREME somado ao céu (azul-claro), nunca ouro meio-transparente (cinza).
// [rev 3] a borda SOMA luz (emissão e > alfa a): onde o creme cruza o azul do céu a mistura fica CLARA (lum ≥ 230, brilho), nunca neutra-cinza; fora dela, azul-claro.
// [rev 2] a COLUNA de luz como LUZ de verdade: UMA camada só (a de dentro fica escondida: nada de degrau entre camadas), composta POR CIMA do fundo (alfa pré-multiplicado),
//   o miolo DOURADO quase opaco e a borda indo para CREME-CLARO antes de abrir para o céu: o caminho ouro → creme → azul-claro nunca passa por marrom nem cinza (ouro + azul pela metade
//   é cinza; creme + azul é azul-claro, lê brilho). Ela DESCE do alto devagar (uniform desce, ponta macia de 0,6 m) e a poça só pousa DEPOIS (plano 18)
for (const mm of CIL_H.G.children) { const M = mm.material; M.blending = THREE.CustomBlending; M.blendEquation = THREE.AddEquation; M.blendSrc = THREE.OneFactor; M.blendDst = THREE.OneMinusSrcAlphaFactor; M.side = THREE.FrontSide;
  // [rev 4] NÚCLEO ouro opaco (alfa 0,9: o centro creme-ouro `cor`, a orla ouro `corB`) de borda CURTA (4% do raio) + um VÉU de luz fraco (creme × 0,2, somado) fora dele:
  //   o céu só clareia (azul-claro, nunca branco: a borda nunca passa da lum do eixo) e a orla nunca é ouro meio-transparente (cinza). A PONTA que desce é uma OGIVA dourada:
  //   o raio do núcleo encolhe para ZERO ao longo de 2,2 m (ponta fina, sem painel de fundo reto) e o véu some junto; o ouro NÃO fica meio-transparente na ponta (ouro + azul pela metade = cinza)
  M.uniforms.corB = { value: new THREE.Color('#f2c060') }; M.uniforms.desce = { value: -99 };
  M.fragmentShader = `uniform vec3 cor; uniform vec3 corB; uniform float op; uniform float h2; uniform float desce; varying vec3 vN; varying vec3 vV; varying float vY;
    void main(){ float d = abs(dot(normalize(vN), normalize(vV))), s = sqrt(max(0., 1. - d * d));
      float tp = smoothstep(desce, desce + 2.2, vY), pe = smoothstep(-h2, -h2 + 0.4, vY), rr = 0.66 * sqrt(tp);
      float k = clamp(rr / 0.3, 0.05, 1.), m = 1. - smoothstep(rr - 0.03 * k, rr + 0.01 * k, s), a = clamp(op * 0.9 * m * pe, 0., 1.);   // (a borda encolhe junto com o raio: a ponta fina nunca fica meio-transparente)
      vec3 c = mix(pow(cor, vec3(0.4545)), pow(corB, vec3(0.4545)), max(smoothstep(0.2, rr, s), 1. - tp));
      float g = op * 0.2 * (1. - smoothstep(rr, 1., s)) * (1. - m) * tp * pe;
      gl_FragColor = vec4(c * a + vec3(1.0, 0.93, 0.76) * g, a); }`; M.needsUpdate = true; }
const CIL_H_COR = ['#ffd98a', '#ffd98a'];   // [rev 4] o centro creme-ouro (lum 220); a orla ouro fica em corB   // (o shader devolve a cor em sRGB: a uniform é linear)
CIL_H.G.scale.set(0.75, 1, 0.75); CIL_H.r = 0.8 * 0.75; CIL_H.G.children[1].visible = false;   // mais larga que os ombros (regra 128), uma camada só
CIL_H.G.children[0].material.uniforms.cor.value.set(CIL_H_COR[0]); CIL_H.G.children[1].material.uniforms.cor.value.set(CIL_H_COR[1]);

// [rev 6 · regra 190] a LUZ QUE DESCE sobre o fiel = o FEIXE da cura de 105-centuriao / 110-mulher-cananeia (aprovados, luzCura): as MESMAS peças alongadas do pool 'p'
//   (4 de 1,05 × 3,2 a 0,28 e a do meio de 0,5 × 4,4 a 0,3), somadas, ATRÁS do desenho, subindo do peito para fora do quadro. Adaptado SÓ: o ponto (o peito do fiel, de pé)
//   e o tempo — o feixe inteiro DESCE de fora do quadro (dz: 4,5 m → 0), e a ponta que chega é a ponta REDONDA e difusa das próprias peças. A coluna-malha CIL_H não é mais usada.
let _feixe = null; const FEIXE_ALTO = 4.5, FEIXE_LARG = 1.5, FEIXE_O = 0.72;   // (a largura × 1,5: no plano aberto o feixe fica mais largo que os ombros, regra 128; a força 0,72: o núcleo somado ao céu azul em lum ~225–235, sem estourar)
function feixeDesce(k, o, kd) { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, 470), 0.12), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), dz = (1 - kd) * FEIXE_ALTO, ms = [];
  for (let i = 0; i < 4; i++) { const Q = P.clone().addScaledVector(U0, 0.45 + i * 0.85 + dz), m = glowT('p', Q.x, Q.y, Q.z, 1.05 * FEIXE_LARG, 0.28 * o, 3.2); if (m) { m.userData.feixe = 'largo'; ms.push(m); } }
  const M = P.clone().addScaledVector(U0, 1.9 + dz), m = glowT('p', M.x, M.y, M.z, 0.5 * FEIXE_LARG, 0.3 * o, 4.4); if (m) { m.userData.feixe = 'meio'; ms.push(m); }
  _feixe = { k, ms, P, U0, kd, ponta: P.y + (0.45 + dz) * U0.y - 1.0 };   // a ponta à vista: ~1 m abaixo do centro da peça mais baixa (o alfa do degradê já é ~1/3 ali)
}
// ═════════ [118] posições e ajudantes próprios (só adereços e câmera: nenhum recurso novo de desenho de personagem, regra 191) ═════════
// o POVO de Paulo na ESTRADA (o lugar deles, longe de Roma)
const PV = { povo1: [MX, 0.55], povo2: [MX - 1.7, 0.55] };   // o ancião no lugar do fiel de 108 (FE: o feixe aprovado); ela a 1,7 m à ESQUERDA (no 18 só ele recebe o feixe e ela fica FORA do quadro — regra 80)
// TODO MUNDO junto na rua de Roma (plano 22): o FIEL e o MOÇO (os gentios) com o ANCIÃO do povo NO MEIO, nos lugares aprovados da galera (RG, 0,95 m entre os cartões).
//   [rev] 5 não cabem: em fileira única ficam < 25% no quadro vertical, e com duas fileiras as mãos e as cabeças de trás encostavam nas cabeças da frente em qualquer
//   altura de câmera (MÃO na cabeça / CABEÇAS DESENHADAS sem vão / ARESTA atrás do moço). Três, com o povo no meio dos gentios, é o "todo mundo" que se lê
const G5 = { fiel: RG.vizinha, povo1: RG.fiel, moco: RG.moco };
const MEIO5 = ['fiel', 'povo1', 'moco'];
const TODOS = MEIO5;
// os planos em que o FEIXE que desce (feixeDesce de 108) é a luz de Deus permitida sobre alguém (a exceção da checagem "luz sobre a cabeça" vale SÓ neles)
const FEIXE_CENAS = [];   // [174] nenhum feixe nesta história (a luz do Reino é o contraluz de 150 no 08 e no 28)   // [128] SÓ o plano 06 ("sacrifício vivo"): o feixe sobre o fiel de mãos abertas
// o BROTO do vasinho de Paulo (BROTO2 de 108): k = 0 SECO (castanho, tombado para o lado, menor) → 1 VERDE, em pé e maior ("vida saindo da morte"). Só cor, giro e escala do
//   adereço que já existe; as cores de origem guardadas uma vez (o estado é função de k: regra 198)
BROTO2.children.forEach(m => { m.userData.cor0 = m.material.color.clone(); m.userData.rz0 = m.rotation.z; m.userData.p0 = m.position.clone(); });
const BROTO_SECO = ['#7a5a36', '#8a6a40', '#8a6a40'];
// [rev 1 do revisor] o teste do estranho: seco lia COLHER DE PAU (a oval das folhas de frente na ponta) e o verde inflado (escala 2,3) lia PIRULITO/CACTO. Agora:
//   · o broto fica VIRADO para a câmera do insert (BROTO_RY: o plano das folhas e o tombo da haste de frente para ela, yaw 100° → −80°): o "V" das folhas e a haste torta se leem;
//   · SECO = a haste fina TORTA (0,75 rad) e as duas folhas MURCHAS penduradas para BAIXO dos dois lados da ponta, mais finas (escala y 0,55) — nada de oval cheia na ponta;
//   · VERDE = em pé, as folhas abertas para CIMA em V; a escala só vai de 1,0 a 1,15 (cresce um pouco): o tamanho na tela vem da câmera que se aproxima, não do objeto inflado
const BROTO_RY = (-15 - 180) * Math.PI / 180, BROTO_TORTO = 1.0;   // virado para a câmera do insert (yaw −15°)
function brotoVida(k) { k = clamp(k); BROTO2.children.forEach((m, i) => m.material.color.copy(new THREE.Color(BROTO_SECO[i] || BROTO_SECO[1])).lerp(m.userData.cor0, k));
  const T = BROTO_TORTO * (1 - k);
  BROTO2.children.forEach((m, i) => { if (!i) return; const s = Math.sign(m.userData.rz0), L = 0.035 * 0.85;
    // murcha: a folha PENDE na vertical do MUNDO (abrindo 0,3 rad para fora), presa pela ponta de cima na ponta da haste — o ângulo local desconta o tombo da haste
    const r = Math.atan2(-Math.cos(0.3), s * Math.sin(0.3)) - BROTO_TORTO, P = [L * Math.cos(r), 0.1 + L * Math.sin(r)];
    m.rotation.z = lerp(r + Math.PI * Math.round((m.userData.rz0 - r) / Math.PI), m.userData.rz0, k);   // (o elipsoide é simétrico: gira pelo caminho CURTO até abrir)
    m.position.set(lerp(P[0], m.userData.p0.x, k), lerp(P[1], m.userData.p0.y, k), m.userData.p0.z);
    m.scale.set(lerp(0.85, 1, k), lerp(0.55, 1, k), lerp(0.7, 1, k)); });
  BROTO2.rotation.set(0, BROTO_RY, T); BROTO2.scale.setScalar(lerp(1.0, 1.15, k)); BROTO2.updateMatrixWorld(true); }
// a CONCHA de "receber" (a PERGUNTA de 075, regra 85: cada mão do seu lado, palmas para cima) um pouco mais BAIXA (v 545): ≥ 3% da ponta da barba (W13), como o PEITO_B de 108
const CONCHA_B = { ...ikBaixo(-1, 125, 545), ...ikBaixo(1, 475, 545), concha: true };   // [rev] RECEBER: as palmas ABERTAS para cima dos dois lados (a família de ABRE_S, entrando por angMix como abreS): no meio do peito o cotovelo ficava para fora (regra 197) ou a mão encostava na barba (199)
let _luzTodos = null, _brotoReg = null, _recebe = null, _raioAlvo = null;
const RAIO_PLENO = 0.176;   // a altura (m, do pé do plano do RAIO) onde o degradê dele chega a 50% do máximo: (512 − 452) / 512 × 1,5
// ═════════ [123] constantes próprias ═════════
// o plano 17: a casa ESCURECE (hemi e key × (1 − ESCURO)) antes de o feixe descer: sobre a parede creme-laranja o feixe somava pouco (regra 42: ≥ 40 medido no pixel, B7)
const HALO_EXTRA = 1.0, ESCURO = 0.6, NOITE_C = new THREE.Color('#b0603a'), FEIXE_T0 = 39.6;   // o feixe desce de 39,6 a 40,6 (chega em "glória", 40,65)
// o CÉU DA NOITE das estrelas (azul-escuro → azul, a mesma família: regras 23/33; o chão escuro); o brilho médio do quadro fica a ≤ 30 da casa (regra 15, nos cortes)
Object.assign(AMB, { ceuN: { top: '#4a66c4', hor: '#c8d8f4', hs: '#d8e0f4', hg: '#3a3c50', hi: 1.7, kc: '#c0cce8', ki: 1.2, luz: '#e8ecf8', fog: '#5a6488', nuv: '#8a94c0' } });
// as estrelas do plano 10 (o mesmo céu, já aceso, noutros pontos da tela; espalhadas, sem fileira: regra 35)
const ESTR_NDC2 = [[0.7, 0.84], [-0.6, 0.74], [0.38, 0.5], [-0.78, 0.4], [0.82, 0.18], [-0.15, 0.88], [-0.4, 0.12]];
// o PENHASCO das paisagens (05 e 16): o céu de 'vale' com o horizonte AZUL-claro (o creme-azulado lia cinza no topo do quadro: regras 33/54)
AMB.valeA = { ...AMB.vale, hor: '#b4d0f0', fog: '#a4c6ec' };
// o CONTRALUZ largo dos closes de 104 (contraluz(), aprovado: duas peças alongadas do pool 'p' atrás dos ombros), com as peças MARCADAS como luz de k (luzDe): entram nas
//   checagens da luz atrás do cartão (A2/A18c/W11) e na medida do pixel (B7)
function contraluzDe(k, o) { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, 640), 0.35), s = cards[k].m.scale.x;
  for (const m of [glowT('p', P.x, P.y, P.z, 1.9 * s, 0.32 * o, 3.0 * s), glowT('p', P.x, P.y - 0.2, P.z, 2.6 * s, 0.18 * o, 3.4 * s)]) if (m) m.userData.luzDe = k; }
const NEVOA = [150, 520];   // [123] a névoa das paisagens abertas (05, 07, 16): começa a 150 m e fecha a 520 m
// a ESTRADA do plano 07 (o céu de 'estrada' com o horizonte AZUL-claro: o creme-azulado #cfe2ec fazia a franja neutra colada ao chão no horizonte)
AMB.estradaA = { ...AMB.estrada, hor: '#b4d0f0', fog: '#b4d0f0' };
// [rev 1] câmeras e a poça do plano 17
const ESCREVE_DY = 1.1;   // o 01: a câmera 1,1 m acima do alvo (era 0,35: o rolo da frente escondia a mão com a pena)
const PROF_C = [[PH - 16, 8, 46], [PH - 13, 4.5, 41], [PH + 2, -22.5, 1.3], [PH + 2, -23.5, 1.3]];   // [rev 2] o 05: a câmera NO AR longe da face (~44 m), um pouco de lado, DESCENDO ao longo dela (y 8 → 4,5): a BORDA no alto (planalto ≤ 20%), a FACE de pedra caindo 26 m no meio, o vale lá embaixo (rio fino, árvores pequenas); ela se aproxima devagar
const COISAS_C = [[PH - 62, 22, 15], [PH - 57, 22, 15], [PH + 40, -16, 22], [PH + 45, -16, 22]];   // [rev 2] o 16: alto, SOBRE o rio (z 15), olhando ao longo dele: o rio sai pela borda de baixo e some na névoa; a parede (z 1,3) fica longe à esquerda
const GLORIA_C = [0.9, 6.3, 0.3, 5.8];   // o 17: alvo y, distância inicial, altura da câmera acima do alvo, distância final
const POCA_Y = 0.07, POCA_F = 1.3;   // a poça acima do tapete (topo 0,055) e 30% mais forte
let _pocaMede = false;
const PALMA_Q = [480, 482];   // [rev 1] a palma da pergunta (09/12): a DIREITA aberta para o lado à altura do PEITO (v < 490: regra 197), acima do tampo da mesa
const COISAS_NEVOA = [110, 195];   // [rev 2] o fim da caixa do chão (x PH+150) fica a ~210 m: some antes; começa a 110 m (a 60 o gramado do meio acinzentava ao lado do rio: franja neutra)
// [rev 2 · regra 68] as árvores do vale que a borda do quadro CORTARIA em algum momento do plano (5 amostras da câmera do plano) ficam escondidas o plano TODO (nada some/aparece no meio)
let _arvV = null;
const arvoresVale = () => _arvV || (_arvV = scene.children.filter(m => m.isMesh && Math.abs(m.position.y + 25.2) < 0.01 && Math.abs(m.position.x - PH) < 80));
function semCortadas(a, b, C, fov) { const cc = new THREE.PerspectiveCamera(fov, W / H, 0.1, 2000), corta = new Set();
  for (let i = 0; i <= 4; i++) { const k = ease(a + (b - a) * i / 4, a, b), P = V3(...C[0]).lerp(V3(...C[1]), k), L = V3(...C[2]).lerp(V3(...C[3]), k);
    cc.position.copy(P); cc.lookAt(L); cc.updateMatrixWorld(true);
    for (const m of arvoresVale()) { if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere(); const r = m.geometry.boundingSphere.radius * 1.15, q = m.position.clone().project(cc), d = m.position.distanceTo(P);
      if (q.z >= 1) continue; const ry = r / (d * Math.tan(fov * Math.PI / 360)), rx = ry * H / W;
      const dentro = Math.abs(q.x) < 1 + rx && Math.abs(q.y) < 1 + ry, inteira = Math.abs(q.x) < 1 - rx && Math.abs(q.y) < 1 - ry; if (dentro && !inteira) corta.add(m); } }
  for (const m of corta) m.visible = false; }
let _rochV = null;   // [rev 2] o rochedo do penhasco e o chão do planalto (escondidos só no 16)
const rochedoV = () => _rochV || (_rochV = scene.children.filter(m => m.isMesh && Math.abs(m.position.x - PH) < 0.01 && Math.abs(m.position.z - (1.3 - 50)) < 0.05 && (Math.abs(m.position.y + 14.02) < 0.01 || Math.abs(m.position.y + 0.05) < 0.01)));
const ESCREVE_Y = 0.2;   // [rev 2 · regra 149] a mão que escreve um pouco ACIMA da folha (na tela ela fica por cima do rolo da frente; a 0,05 o rolo a escondia)
const POCA_DX = 0.12, POCA_SX = 0.7;   // [rev 2] a poça do 17: 0,12 m para a esquerda e meia-largura 0,53 m (era 0,86: chegava ao pé da escrivaninha, a 0,66 m)
const PROF_FOV = 52;   // [rev 2] o 05 com lente mais fechada: a face domina, menos chão morto embaixo
const COISAS_NEVOA_COR = '#c4d49c';   // [rev 2] a névoa do 16 verde-clara quente (campos ao longe): a azul, misturada ao bege do campo, passava por CINZA ao lado do rio (franja neutra)
// ═════════ [128] posições, adereços e ajudantes próprios (só câmera, lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho, regra 191) ═════════
// a GALERA de Roma com o POBRE (o de 108, juta remendada) à esquerda da vizinha: os quatro em fileira (as cabeças com vão)
const RG4 = { pobre: [AX - 1.2, 0.5], vizinha: [AX - 0.4, 0.5], fiel: [AX + 0.4, 0.5], moco: [AX + 1.2, 0.5] };   // 0,8 m (as cabeças com vão ≥ 1%) entre os cartões: os quatro cabem a ≥ 25% da altura (com 0,95 m só cabiam três)
// a PARTILHA do pão (09) num outro ponto da mesma rua, mais à esquerda (os dois a 0,9 m: as mãos se encontram no meio); depois os dois voltam à galera (16/17)
const PAR12 = { pobre: [AX + 1.15, 0.5], vizinha: [AX + 2.05, 0.5] };   // a partilha do pão (09) mais à DIREITA na mesma rua (o muro liso atrás: sem quina de casa sobre as cabeças, regra 109); 0,9 m entre os dois
const GALERA4 = ['pobre', 'vizinha', 'fiel', 'moco'];
// a ESTRADA (a de 108/118/123, o fim de tarde 'tarde' do feixe aprovado em TODOS os planos dela: regra 160, o mesmo lugar com a mesma luz)
const ZE = 0.55;                                   // a linha da estrada (z) onde todos andam
const ANDA_V = 0.58, ANDA_F = 6.5;                 // [regra 10] a velocidade do passo (≥ 0,5 m/s) e a frequência do passo (a MESMA fase para os três: "no mesmo passo")
const ANDA_T0 = 26.3, PARA_T = 28.17;              // começam andando no 1º quadro do 10; o fiel PARA em "entra" (28,17)
const DXA = 1.5;                                   // [rev 1 v129] o trecho da estrada dos planos 10/11 (longe do ARBUSTO de MX − 5,2: T2)
const ANDA_X0 = { fiel: MX + DXA - 2.8, povo2: MX + DXA - 1.2, moco: MX + DXA - 0.4 };   // onde cada um está em ANDA_T0: [rev 1 v129] o fiel 1,6 m ATRÁS dos outros (no 11, de outro ângulo e mais perto,
//   os dois que seguem já estão FORA do quadro desde o 1º quadro: nada de gente fatiada saindo pela borda)
const VOLTA_T = [28.85, 29.75], VOLTA_D = 1.35;     // o fiel VOLTA para a esquerda ("escolhe outro caminho"): 1,1 m em 0,9 s (≥ 1/3 da largura do 11)
// a posição x de quem anda no instante t (o fiel desacelera em 0,3 s ao parar e acelera ao voltar)
function xAnda(k, t) { const x0 = ANDA_X0[k], dt = Math.max(0, t - ANDA_T0);
  if (k !== 'fiel') return x0 + ANDA_V * dt;
  const tp = PARA_T - ANDA_T0, xp = x0 + ANDA_V * Math.min(dt, tp) + (dt > tp ? ANDA_V * 0.15 * clamp((dt - tp) / 0.3) * (2 - clamp((dt - tp) / 0.3)) : 0);   // desacelera em 0,3 s (anda mais 0,1 m)
  return xp - VOLTA_D * ease(t, VOLTA_T[0], VOLTA_T[1]); }
// onde os dois que seguiram PARAM (o 12: "pera… então faz o quê?"), mais adiante na estrada, de volta para o fiel
const PARADOS = { povo2: [MX + 2.2, ZE], moco: [MX + 3.15, ZE] };   // [rev 1 v129] 0,8 m para a esquerda: o ARBUSTO de MX + 6 não fica mais atrás da cabeça do moço (T2, regra 174)
// o PÃO partilhado (o pão redondo de 066/104, cascaPao, sem riscos): um adereço próprio, menor (0,29 × 0,18 m), passado de mão em mão como a BOLSA de 088/104
const PAO12 = mkAdereco(PAO_W, PAO_H, (g, e) => cascaPao(g, 0, false), PXP * 0.45);
const PAO12_GRIP = [156, 168];                     // a pega: a base do pão (ele pousa SOBRE a mão/a concha, nunca atravessado por ela)
const COR_PAO = '#d89a4a';
// a ENTREGA do pão de A (lado sa) para B (lado sb), a de entregaBolsa (088/104, aprovada): as duas mãos sobem com o cotovelo baixo até o meio M, o pão troca de dono na
//   palavra tP e quem recebe recolhe a mão com ele à frente do peito (o cotovelo junto do corpo: regra 133)
function entregaPao(t, A, sa, Bk, sb, M, t0, tP) {
  const kE = ease(t, t0, t0 + 0.55), kR = ease(t, t0 + 0.1, t0 + 0.5), uA = uvVis(A, M), uB = uvVis(Bk, M);
  const finA = { ...SOLTO_O, ...ikBaixo(sa, uA[0], uA[1]) }, finB = { ...SOLTO_O, ...ikBaixo(sb, uB[0], uB[1]) }, guardaB = GUARDA2();
  const armsA = t < tP ? angMix(SOLTO_O, finA, kE) : angMix(finA, SOLTO_O, ease(t, tP + 0.05, tP + 0.45));
  const armsB = t < tP ? angMix(SOLTO_O, finB, kR) : angMix(finB, guardaB, ease(t, tP + 0.25, tP + 0.75));
  const nA = sa < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'], nB = sb < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'];
  return { a: { [nA[0]]: armsA[nA[0]], [nA[1]]: armsA[nA[1]] }, b: { [nB[0]]: armsB[nB[0]], [nB[1]]: armsB[nB[1]], ...(kR > 0.5 ? { concha: sb < 0 ? 'e' : 'd' } : {}) } }; }
// [rev 1 v129] depois de receber, o pão na mão DIREITA em concha AO LADO do corpo (u 468, v 525), o cotovelo PARA BAIXO e junto do corpo (29 para dentro do ombro,
//   abaixo dele; regra 133): o [395, 540] de antes punha o cotovelo no MEIO do peito (o braço em "<"). As duas mãos juntas no meio não dão: "mãos JUNTAS = antebraços
//   em X" (regra 77) e a mão esquerda encostava na barba (W13)
const PAO12_GUARDA = [468, 525];
const GUARDA2 = () => ({ ...SOLTO_O, ...ikRamo(1, ...PAO12_GUARDA, -1), concha: 'd' });
// o pão na mão do dono (na FRENTE dos dois cartões, no raio da câmera → mão: sem salto na troca de dono)
function poePao(t, A, sa, Bk, sb, tP, luzc) { const dono = t < tP ? A : Bk, sd = t < tP ? sa : sb, H = maoW(dono, sd);
  ancora(PAO12, ...PAO12_GRIP, naFrente(H, [A, Bk]), luzc); segura('pão', dono, sd, ptAdereco(PAO12, ...PAO12_GRIP), COR_PAO); return dono; }
// a altura do pão na tela (fração da altura do quadro) para a checagem de tamanho do _dar
const altPao = () => { const a = ptAdereco(PAO12, 156, 8), b = ptAdereco(PAO12, 156, 180), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z); return Math.abs(qa[1] - qb[1]) / 2; };
// a LUZ que chega por dentro ("renovação da mente", "por dentro"): o CONTRALUZ de 098 (luzAtras) + o largo de 104 (contraluzDe), sempre ATRÁS do cartão (regra 13),
//   nunca tingindo o cartão (regra 194): o rosto "se acende" pela EXPRESSÃO; a luz se mede no pixel (L1: ≥ 40 ao lado da cabeça)
let _luzMente = null, _galera4 = false, _anda = null, _duvida = null, _paoReg = null;
const FEIXE_T1 = 13.95;                            // o feixe do 06 desce de 13,95 a 14,95 (chega em "vivo", 14,83–15,02)
const PAO_T0 = 23.55, PAO_TP = 24.30;             // as mãos sobem em "vida" (23,62) e o pão troca de dono em "entregue" (23,94–24,46)
const RUA_ESCURO = 0.6, LUZ_RUA = 1.7;   // + a força do contraluz largo de cada um no 16                           // o quanto a rua de Roma escurece nos planos 16/17 (o fim de tarde: a luz atrás de cada um soma ≥ 40, L1)

// [rev 1 v129] a OFERTA ("entrega vocês mesmos"): as duas mãos ABERTAS para cima, à frente e mais ALTAS que a cintura (v 480, à altura do peito), os cotovelos para baixo;
//   o rosto bem ERGUIDO e sereno com sorriso. NUNCA o gesto da DÚVIDA (CONCHA_B: palmas na cintura, cotovelos colados, cara neutra = "sei lá") — O1 confere no desenho
const OFERTA = { ...ikRamo(-1, 115, 470, 1), ...ikRamo(1, 485, 470, -1), concha: true };   // os cotovelos logo abaixo do ombro (nem "<" nem para fora: C2/W12), os antebraços SOBEM para fora
const DUVIDA_POSES = [CONCHA_B];                   // os gestos de "não sei / faz o quê?" desta série
let _oferta = null, _n1hist = {}, _c2m = {};
// ═════════ [133] posições, adereços e ajudantes próprios (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho, regra 191) ═════════
// [129 r2 → 133] quem FALA usa o rosto sério aprovado (olhos abertos do serenoN + boca falaN): o mesmo olho no plano parado e na fala, nada de pálpebra caindo no corte
OLHOS_FALA.falaN = 'serenoN';
OLHOS_FALA.falaPerplexo = 'perplexo';   // [133 rev 1] o ancião pergunta perplexo (toon2: FALA.falaPerplexo)
// ——— a RUA de Roma (a de 099/118/123/128): os quatro da galera (RG4 de 128) e os PARES de cada gesto, cada um num trecho da rua (o muro liso atrás)
const PAR_B = { fiel: [AX + 0.3, 0.5], moco: [AX + 1.1, 0.5] };       // 04 · o moço (à direita) DEVOLVE a bolsa ao fiel (à esquerda)
const PAR_P = { vizinha: [AX - 1.25, 0.5], pobre: [AX - 0.35, 0.5] }; // 05 · a vizinha (à esquerda) REPARTE o pão com o pobre (à direita): o espelho da partilha de 128
const PAR_A = { vizinha: [AX + 0.55, 0.5], moco: [AX + 1.45, 0.5] };  // 12 · o moço (à direita) OFERECE a tigela de água à vizinha (à esquerda)
// ——— a ESTRADA (a de 108/118/123/128, o fim de tarde 'tarde'): as TÁBUAS DA LEI numa pedra à beira do caminho e o ANCIÃO (povo1) ao lado delas
// [133 rev 1 · o revisor: em pé numa pedra-pedestal, no gramado, com o brilho no horizonte, as tábuas liam LÁPIDES de túmulo (regras 61/107/167)] agora:
//   · as tábuas ficam APOIADAS (inclinadas 20°) numa ROCHA IRREGULAR (a rocha() do motor: dodecaedro com a cor de pedra aprovada, pedraMat) na BEIRA da estrada;
//   · a câmera do 07/08 olha AO LONGO da estrada e DE CIMA (o fundo é o chão da estrada, sem morro nem céu: nada de horizonte);
//   · a luz vem de CIMA, de fora do quadro (a coluna de luz que DESCE de 108/127, as peças alongadas do feixeDesce): nenhum núcleo atrás delas, nenhuma oval
const TABP = [MX - 0.85, -0.35];                  // a ROCHA das tábuas na beira de trás da estrada (a estrada vai de z −0,65 a 1,75)
const TAB_YAW = -70 * Math.PI / 180;               // para onde as tábuas olham (o lado das câmeras do 07 e do 08: ao longo da estrada)
const TAB_DIR = V3(Math.sin(TAB_YAW), 0, Math.cos(TAB_YAW)), TAB_DIR_R = V3(Math.cos(TAB_YAW), 0, -Math.sin(TAB_YAW));   // a frente e a DIREITA (na tela) das câmeras do 07/08
const P1E = [TABP[0] + TAB_DIR_R.x * 0.8 + TAB_DIR.x * 1.0, TABP[1] + TAB_DIR_R.z * 0.8 + TAB_DIR.z * 1.0];   // o ancião, 1 m À FRENTE da rocha (a luz atrás das tábuas fica atrás dele: L2) e 0,8 m à DIREITA da rocha (na tela), no meio da estrada
// a ACOLHIDA (10), mais adiante na estrada (longe das tábuas): o fiel ao lado do ancião, 0,76 m e 0,08 m À FRENTE (a geometria aprovada da mão no ombro de 091: regras 188/197)
const P1A = [MX + 1.9, 0.55], FLA = [MX + 2.64, 0.63];   // 0,74 m (regra 197: a 0,80 m o braço no ombro vira uma barra horizontal; o vão das cabeças fica ≥ 1%)
// as TÁBUAS DA LEI de 113-romanos9 (aprovadas): duas pedras de topo redondo, LISAS — nenhuma letra, risco ou número (regra 20); a cor clara de pedra (o cinza lia lápide)
const TAB_E = 0.08, TAB_GIRO = 30 * Math.PI / 180;   // [rev 2] a ESPESSURA de pedra (8 cm) e o giro que a mostra de lado na câmera (de frente, o arco duplo fino lia lápide/portinha)
const TABUAS = new THREE.Group(); scene.add(TABUAS); TABUAS.visible = false;
{ const s = new THREE.Shape(); s.moveTo(-0.13, 0); s.lineTo(0.13, 0); s.lineTo(0.13, 0.3); s.absarc(0, 0.3, 0.13, 0, Math.PI, false); s.lineTo(-0.13, 0);
  const geo = new THREE.ExtrudeGeometry(s, { depth: TAB_E, bevelEnabled: false, curveSegments: 16 });
  for (const sg of [-1, 1]) { const m = add(TABUAS, new THREE.Mesh(geo, toon('#f0e8d2')), sg * 0.129, 0, -TAB_E / 2, 0.008); } }   // [rev 1] lado a lado, sem a fresta em V · [rev 2] GROSSAS (8 cm) e CLARAS
const TAB_H = 0.43, TAB_INCL = 22 * Math.PI / 180, ROCHA_R = 0.30, CHAO_Y = 0.042;
// a ROCHA irregular (a mesma de rocha(): DodecahedronGeometry, achatada, a cor de pedra aprovada); fora da lista do cenário (só aparece no 07/08)
const PEDRA_T = new THREE.Mesh(new THREE.DodecahedronGeometry(ROCHA_R, 0), pedraMat[3]); scene.add(PEDRA_T); PEDRA_T.visible = false; contorno(PEDRA_T, 0.018);   // [rev 3] contorno 1,2 → 1,8 cm: fecha o vão junto da mão do ancião no 08   // [rev 2] a pedra mais ESCURA das aprovadas (tábuas claras sobre rocha escura: ≥ 40 de diferença, T4)
PEDRA_T.scale.set(1.7, 1.1, 1.2); PEDRA_T.position.set(TABP[0], CHAO_Y + ROCHA_R * 1.1 * 0.45, TABP[1]); PEDRA_T.rotation.set(0, TAB_YAW + 0.25, 0); PEDRA_T.updateMatrixWorld(true);   // uma ROCHA grande (1,2 × 0,65 m), maior que as tábuas: lê "encostadas na pedra"
// a ROCHA por dentro: os planos das faces do dodecaedro (no espaço dela); dentroRocha(P) ≤ 0 = o ponto está DENTRO dela (> 0: a distância até a face mais saliente)
const ROCHA_PLANOS = (() => { const p = PEDRA_T.geometry.attributes.position, out = []; for (let i = 0; i < p.count; i += 3) { const a = V3(0, 0, 0).fromBufferAttribute(p, i), b = V3(0, 0, 0).fromBufferAttribute(p, i + 1), c = V3(0, 0, 0).fromBufferAttribute(p, i + 2);
  let n = b.clone().sub(a).cross(c.clone().sub(a)).normalize(), d = n.dot(a); if (d < 0) { n.negate(); d = -d; } out.push([n, d]); } return out; })();
const dentroRocha = Pw => { const q = PEDRA_T.worldToLocal(Pw.clone()); return Math.max(...ROCHA_PLANOS.map(([n, d]) => n.dot(q) - d)); };
// o mesmo para o CONTORNO preto da rocha (a casca de tinta: a mesma geometria na escala do contorno) — a face da frente das tábuas fica FORA dele (nenhum traço preto na face)
const dentroContorno = Pw => { const sc = PEDRA_T.children[0].scale, q = PEDRA_T.worldToLocal(Pw.clone()).divide(sc); return Math.max(...ROCHA_PLANOS.map(([n, d]) => n.dot(q) - d)); };
// os pontos das FACES de cada tábua (grade dentro do contorno de topo redondo): a da FRENTE (z +TAB_E/2, para a câmera) e a de TRÁS (z −TAB_E/2, para a rocha)
const faceTabuas = z => TABUAS.children.filter(c => c.isMesh).flatMap(m => { const o = []; for (let i = 0; i <= 8; i++) for (let j = 0; j <= 14; j++) { const x = -0.125 + 0.25 * i / 8, y = TAB_H * j / 14;
  if (y > 0.3 && x * x + (y - 0.3) ** 2 > 0.125 ** 2) continue; o.push(m.localToWorld(V3(x, y, z + TAB_E / 2))); } return o; });   // (a malha está deslocada −TAB_E/2: z local 0 = o meio)
const poeTabuas = D => { TABUAS.position.set(TABP[0] + TAB_DIR.x * D, CHAO_Y + 0.006, TABP[1] + TAB_DIR.z * D); TABUAS.rotation.set(-TAB_INCL, TAB_YAW + TAB_GIRO, 0, 'YXZ'); TABUAS.updateMatrixWorld(true); };
// a distância da base: a MENOR em que a face da FRENTE fica fora do contorno preto da rocha (2 mm) — bissecção na própria geometria; a face de TRÁS então entra na rocha (encosta: a AUDIT confere)
const TAB_BASE = (() => { let lo = 0.1, hi = 0.9; for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; poeTabuas(md); if (Math.min(...faceTabuas(TAB_E / 2).map(dentroContorno)) > 0.002) hi = md; else lo = md; } return hi; })();
// as tábuas: a base no CHÃO, TAB_BASE à frente do centro da rocha, inclinadas 22° para trás até as COSTAS encostarem nela; a face lisa para o lado das câmeras (regra 101)
// [rev 2 · o revisor: a coluna de luz era somada POR CIMA da rocha (o contorno dela ia de lum 25 a 137: a rocha "se dissolvia")] a rocha e as tábuas são desenhadas DEPOIS
//   da luz (a mesma matéria, opaca, só na fila dos transparentes com ordem maior): onde elas estão, a luz fica ATRÁS. TESTE 'luzFrenteRocha' desfaz isso e precisa falhar (T4)
const FRENTE_LUZ = 6;
const frenteDaLuz = (o, sim = true) => o.traverse(m => { if (!m.isMesh) return; if (!m.userData.mat0) { m.userData.mat0 = m.material; m.userData.mat1 = m.material.clone(); Object.assign(m.userData.mat1, { transparent: true, opacity: 1, depthWrite: true }); }
  m.material = sim ? m.userData.mat1 : m.userData.mat0; m.renderOrder = sim ? FRENTE_LUZ : 0; });
frenteDaLuz(PEDRA_T); frenteDaLuz(TABUAS);
function tabuasNaPedra() { TABUAS.visible = true; PEDRA_T.visible = true; poeTabuas(TAB_BASE); _tabuas = { o: 0 }; }
// o TOPO das tábuas (o meio do arco de cima de cada uma), no mundo
const topoTabuas = () => TABUAS.children.filter(c => c.isMesh).map(m => m.localToWorld(V3(0, TAB_H, TAB_E / 2)));
// a LUZ que DESCE sobre as tábuas (a coluna de 108/127: as peças alongadas do feixeDesce, o mesmo glow 'p'); começa logo acima do topo delas e SAI por cima do quadro
//   (nenhum núcleo: as peças são longas, sy 3,2, e iguais); o = 0..1
//   cada peça fica mais LONGE da câmera que as tábuas e que quem está em foco: no MESMO raio da câmera do ponto acima das tábuas (o lugar na tela não muda), só mais fundo
function luzTabuas(o) { if (o <= 0.01) return; const T0 = topoTabuas(), C = T0[0].clone().add(T0[1]).multiplyScalar(0.5), fw = cam.getWorldDirection(V3(0, 0, 0));
  const dep = P => P.clone().sub(cam.position).dot(fw), ref = Math.max(dep(C), ..._foco.filter(k => cards[k].m.visible).map(k => dep(cards[k].m.position))) + 0.12;
  for (let i = 0; i < 4; i++) { const Q = C.clone().add(V3(0, 0.45 + i * 0.85, 0)), dir = Q.clone().sub(cam.position).normalize(), P = cam.position.clone().addScaledVector(dir, Math.max(ref, dep(Q) + 0.1) / dir.dot(fw));
    const m = glowT('p', P.x, P.y, P.z, 0.95 * dep(P) / dep(Q), 0.36 * o, 3.2); if (!m) continue; m.userData.tabuas = true;
    // [rev 3 · o revisor: a peça de baixo ATRAVESSAVA o chão e o glow terminava numa LINHA reta e dura na estrada (regra 140)] a borda de baixo de cada peça fica ACIMA do chão
    //   (a 6 cm dele): o quad inteiro no ar, o alfa dele vai a zero na própria borda e não há corte no chão. TESTE 'glowChao' desfaz isto (GLOW_NO_CHAO) e precisa falhar (L5)
    if (!globalThis.GLOW_NO_CHAO) { m.updateMatrixWorld(true); const lo = Math.min(...[[-0.5, -0.5], [0.5, -0.5]].map(([a, b]) => m.localToWorld(V3(a, b, 0)).y)); if (lo < GLOW_CHAO_Y) { m.position.y += GLOW_CHAO_Y - lo; m.updateMatrixWorld(true); } } }
  _tabuas.o = o; }
const GLOW_CHAO_Y = CHAO_Y + 0.06;
// [rev 3] a auditoria nova (L5) achou o mesmo corte no 13: a peça de baixo do contraluz de Paulo atravessava o piso (degrau 8,5 no fim do plano). Aqui o TOPO da peça fica
//   onde estava e só a borda de BAIXO sobe até 6 cm do piso (a altura do quad encurta e o centro sobe a metade). Só nas peças 'luzDe' do plano que chama
function glowSemChao(G = 0.06) { const U = V3(0, 1, 0).applyQuaternion(cam.quaternion);
  for (const m of POOLS.p) { if (!m.visible || !m.userData.luzDe) continue; m.updateMatrixWorld(true); const lo = m.localToWorld(V3(0, -0.5, 0)).y, hi = m.localToWorld(V3(0, 0.5, 0)).y;
    if (lo >= G || hi <= G) continue; const sy = m.scale.y * (hi - G) / (hi - lo); m.position.addScaledVector(U, (m.scale.y - sy) / 2); m.scale.y = sy; m.updateMatrixWorld(true); } }
// as CÂMERAS do 07 (o insert das tábuas) e do 08 (o ancião ao lado delas): de cima, ao longo da estrada (TAB_YAW): o fundo é o chão da estrada
const AL7 = () => { const T0 = topoTabuas(), C = T0[0].clone().add(T0[1]).multiplyScalar(0.5); return [C.x - TAB_DIR.x * 0.05, 0.3, C.z - TAB_DIR.z * 0.05]; };
const AL8 = [(TABP[0] + P1E[0]) / 2 + TAB_DIR_R.x * 0.06, 0.85, (TABP[1] + P1E[1]) / 2 + TAB_DIR_R.z * 0.06];   // [rev 2] centrado (a rocha girada ficou mais larga na tela)
const YAW8 = TAB_YAW * 180 / Math.PI;
const CAM8_0 = () => cAng(AL8, YAW8 - 3, 5.9, 26), CAM8_1 = () => cAng(AL8, YAW8 + 1, 5.65, 25);
// a BOLSA de pano (o saquinho de 104/100: toon2.desenhaSaco, fechada) com TRÊS MOEDAS grandes por cima da boca (discos dourados lisos: nenhuma letra) — [133 rev 1] a bolsa
//   pequena e as moedas de 20 px liam alho/cebola com antenas: agora a bolsa tem ≥ 10% da altura do quadro e cada moeda ≥ 3% da largura (K6, medido no quadro)
const MOEDAS = [[146, 46], [155, 33], [147, 20]],   // [rev 2] uma PILHA de moedas (as três em triângulo liam florzinha)
      MOEDA_RX = 26, MOEDA_RY = 13, BOLSA_ESC = 0.0015;
const BOLSA = mkAdereco(300, 270, g => { desenhaSaco(g, 150, 22, 1, 0.45, 'apoiado');
  for (const [x, y] of MOEDAS) { g.beginPath(); g.ellipse(x, y, MOEDA_RX, MOEDA_RY, 0, 0, 7); g.fillStyle = '#f2c230'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); } }, BOLSA_ESC);
const BOLSA_GRIP = [150, 250], COR_BOLSA = '#c8a46c';
// a TIGELA de barro de 104 (TIG) com ÁGUA: a mesma tigela; a boca, em vez do barro claro do "vazio", é a água AZUL (regra 93: o líquido à vista)
const AGUA_CV = (() => { const cv = canvas(256, 256), g = cv.getContext('2d'), gr = g.createRadialGradient(150, 110, 10, 128, 128, 128); gr.addColorStop(0, '#bfe6f6'); gr.addColorStop(0.6, '#5aa8d8'); gr.addColorStop(1, '#2a6a9c');
  g.fillStyle = gr; g.beginPath(); g.arc(128, 128, 128, 0, 7); g.fill(); return cv; })();
const COR_TIG = '#e2aa6a', COR_TIG0 = '#c0743a';   // [133] o barro CLARO (a tigela de #c0743a tinha só 25 de luminância da roupa verde do moço: regra 55)
const BOCA_AGUA = new THREE.MeshBasicMaterial({ map: tex(AGUA_CV), fog: false }), BOCA_VAZIA = TIG.userData.boca.material;
// a ENTREGA de A (lado sa) para B (lado sb) — a entregaPao de 128 (aprovada) com a GUARDA do lado de quem recebe (o espelho da GUARDA2 quando ele recebe com a esquerda)
const GUARDA_E = () => ({ ...SOLTO_O, ...ikRamo(-1, 600 - PAO12_GUARDA[0], PAO12_GUARDA[1], 1), concha: 'e' });
const guardaDe = sd => sd > 0 ? GUARDA2() : GUARDA_E();
function entrega133(t, A, sa, Bk, sb, M, t0, tP) {
  const kE = ease(t, t0, t0 + 0.55), kR = ease(t, t0, t0 + 0.35), uA = uvVis(A, M), uB = uvVis(Bk, M);
  const finA = { ...SOLTO_O, ...ikBaixo(sa, uA[0], uA[1]) }, finB = { ...SOLTO_O, ...ikBaixo(sb, uB[0], uB[1]) }, guardaB = guardaDe(sb);
  const armsA = t < tP ? angMix(SOLTO_O, finA, kE) : angMix(finA, SOLTO_O, ease(t, tP + 0.05, tP + 0.45));
  const armsB = t < tP ? angMix(SOLTO_O, finB, kR) : angMix(finB, guardaB, ease(t, tP + 0.25, tP + 0.7));
  const nA = sa < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'], nB = sb < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'];
  // a palma de quem recebe só abre (concha) com a mão JÁ acima do quadril (v < 590): no caminho ela passa pelo quadril e a palma para cima ali lê "dar de ombros" (D2 de 129)
  const vB = bracoPos({ ...SOLTO_O, ...armsB }, sb).mao[1];
  return { a: { [nA[0]]: armsA[nA[0]], [nA[1]]: armsA[nA[1]] }, b: { [nB[0]]: armsB[nB[0]], [nB[1]]: armsB[nB[1]], ...(kR > 0.5 && vB < 590 ? { concha: sb < 0 ? 'e' : 'd' } : {}) } }; }
// o adereço 2D na palma do dono (na FRENTE dos dois cartões, no raio da câmera → mão: sem salto na troca de dono)
function poeObj(A, GRIP, nome, cor, t, Ak, sa, Bk, sb, tP, luzc) { const dono = t < tP ? Ak : Bk, sd = t < tP ? sa : sb, Hm = maoW(dono, sd);
  ancora(A, ...GRIP, naFrente(Hm, [Ak, Bk]), luzc); segura(nome, dono, sd, ptAdereco(A, ...GRIP), cor); return dono; }
// a TIGELA (3D) na palma do dono: a de tigelaNaMao (o fundo na palma, a boca inclinada para a câmera: a água à vista)
function poeTig(t, Ak, sa, Bk, sb, tP) { const dono = t < tP ? Ak : Bk, sd = t < tP ? sa : sb, Hm = maoW(dono, sd), P = naFrente(Hm, [Ak, Bk]);
  TIG.visible = true; TIG.userData.boca.material = BOCA_AGUA; TIG.children[0].material.color.set(COR_TIG); TIG.position.set(P.x, P.y + 0.02, P.z); TIG.rotation.set(0, yawDe(TIG), 0); TIG.rotateX(0.62); TIG.scale.setScalar(0.62); TIG.updateMatrixWorld(true);
  segura('tigela', dono, sd, Hm, COR_TIG); _agua = { dono, sd }; return dono; }
const altObj133 = A => () => { const a = ptAdereco(A, A.wpx / 2, 4), b = ptAdereco(A, A.wpx / 2, A.hpx - 4), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z); return Math.abs(qa[1] - qb[1]) / 2; };
const altTig = () => { const b = new THREE.Box3().setFromObject(TIG), qa = proj(b.min.x, b.min.y, b.min.z), qb = proj(b.max.x, b.max.y, b.max.z); return Math.abs(qa[1] - qb[1]) / 2; };
// ——— os tempos das ações (conferidos em partes/tempos_133.json)
const BOL_T0 = 7.75, BOL_TP = 8.50;               // a bolsa: as mãos sobem em "devendo" (7,99) e ela troca de dono em "nada" (8,48–8,76)
const PAO_T0b = 9.36, PAO_TPb = 10.02;             // o pão: troca de dono em "amor" (9,91–10,21)
const AGU_T0 = 29.55, AGU_TP = 30.30;             // a tigela: troca de dono em "mal" (30,27–30,51)
const TAB_T0 = 14.0, TAB_T1 = 15.0;               // a luz das tábuas cresce de "pronto" (13,96) até "lei" (15,02) — [rev 1] em 1 s (em 0,65 s o brilho do quadro subia 31 em 0,5 s)
const OMB_T0 = 24.30, OMB_T1 = 24.92;             // a mão no ombro pousa em "ama" (24,89)
const LUZP_T0 = 33.55, LUZP_T1 = 34.5;            // a luz atrás de Paulo cresce em "cair a ficha" (33,88–34,51)
// a palma do "não" APROVADA (NAO_L/naoL de 124/129: regra 3 — o antebraço dobra pelo cotovelo, a palma de pé à frente do peito, bem abaixo da barba; sobe por arco)
const dobra133 = (sd, v) => { const ey = 455 + Math.cos(0.3) * 120, dy = v - ey, dx = Math.sqrt(Math.max(0, 120 * 120 - dy * dy)), a2 = Math.atan2(-sd * dx, dy);
  return sd < 0 ? { armL: 0.3, bendL: -0.3 - a2 } : { armR: 0.3, bendR: a2 - 0.3 }; };
const arcoA = (A, Bp, k) => { k = clamp(k); const o = { ...(k > 0.5 ? Bp : A) }; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n], Bp[n], k); return o; };
const NAO_L = { ...SOLTO_O, ...dobra133(1, 575) };
const naoL = k => ({ ...arcoA(SOLTO_O, NAO_L, k), ...(k > 0.55 ? { palmas: 'd', palmasK: sm((k - 0.55) / 0.45) } : {}) });
// [133] marcas próprias do quadro (voltam ao estado de base em todo quadro: regra 198)
const CASA_ESCURO = 0.35;   // o quanto a casa de Paulo escurece no 13/15 (a luz atrás dele soma ≥ 40: L1)
let _tabChave = null, _tabuas = null, _agua = null, _contra133 = null, _olhar08 = null, _bolsaReg = null;
const _maoTela133 = {}, _wAnt133 = {};
// [133 rev 1 · o revisor: no 06 (e no 15) um jarro da prateleira saía FATIADO pela borda de cima e lia "cone de trânsito" (regras 68/107)] a PRATELEIRA com os jarros (da casa de
//   086/091) fica FORA desta história inteira (nunca aparece: nada de entra-e-sai entre os planos da mesma casa); o NICHO da lamparina fica e entra na checagem K5
//   (peça de cenário pequena: inteira no quadro ou fora dele, nunca fatiada pela borda)
const PRATELEIRA = scene.children.filter(m => m.isMesh && Math.abs(m.position.z + 2.31) < 0.03 && m.position.y > 2.3 && m.position.y < 2.75 && m.position.x > KX + 0.5 && m.position.x < KX + 2.7);
PRATELEIRA.forEach(m => m.visible = false);
const NICHO = scene.children.filter(m => m.isMesh && Math.abs(m.position.x - LAMP.x) < 0.01 && m.position.z < -2.3 && m.position.z > -2.4 && Math.abs(m.position.y - LAMP.y) < 0.25);
// [rev 2 · o revisor: no 15 o VASINHO saía cortado pela borda direita] os adereços da ESCRIVANINHA também: o vaso (com o broto), o tinteiro e o pergaminho
const VASO_M = scene.children.filter(m => m.isMesh && Math.abs(m.position.x - (ESCR.x + 0.27)) < 0.005 && Math.abs(m.position.z - (ESCR.z - 0.1)) < 0.005);
const TINT_M = scene.children.filter(m => m.isMesh && Math.abs(m.position.x - TINT.x) < 0.005 && Math.abs(m.position.z - TINT.z) < 0.005 && Math.abs(m.position.y - (ESCR_H + 0.025)) < 0.005);
const PECAS_K5 = () => [['o nicho', NICHO], ['o vaso', [...VASO_M, BROTO2]], ['o tinteiro', TINT_M], ['o pergaminho', [PERG]], ...PRATELEIRA.filter(m => m.visible).map((m, i) => [`a prateleira/jarro ${i}`, [m]])];
// ═════════ [137] posições, adereços e ajudantes próprios (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho nem ambiente novo, regra 191) ═════════
Object.assign(SEED, { sabio: 19, homem: 23, vizinho: 29, falador: 31 });
// ——— a CASA do sábio (a casa da 133: a escrivaninha, o vasinho com o broto, o nicho da lamparina). O sábio fica no lugar de Paulo (PQ) junto da escrivaninha
const SQ = PQ;
// a PORTA com TRANCA de 038/057 (a mesma folha de tábuas, os dois suportes e a trave de madeira), na parede do fundo da casa, entre o nicho da lamparina e a escrivaninha.
//   O vão escuro da 133 (KX − 2,7, atrás do nicho) fica escondido: a casa tem UMA porta, a de folha fechada
const DX = KX - 1.6, DZ = -2.45, DW = 1.16, DH = 2.16;   // o centro do vão, a face da parede, a largura e a altura da folha
const TR_Y = 1.0, TR_Z = DZ + 0.12, TR_L = 1.55, TR_S = 0.66;   // a trave: altura (a mão do sábio no peito, v ≈ 500), profundidade, comprimento e os suportes a ±0,66 m
const VAO_133 = scene.children.filter(m => m.isMesh && m.material && m.material.isMeshBasicMaterial && Math.abs(m.position.x - (KX - 2.7)) < 0.01 && Math.abs(m.position.z + 2.43) < 0.01);
const PORTA_C = new THREE.Group(); scene.add(PORTA_C);
{ add(PORTA_C, new THREE.Mesh(box(DW, DH, 0.05), toon('#7a5030')), 0, DH / 2, 0, 0.03);
  for (const y of [0.45, 1.7]) add(PORTA_C, new THREE.Mesh(box(DW - 0.08, 0.1, 0.03), toon('#5a3a22')), 0, y, 0.035, 0);
  for (const x of [-0.29, 0, 0.29]) add(PORTA_C, new THREE.Mesh(box(0.02, DH - 0.1, 0.02), toon('#5a3a22')), x, DH / 2, 0.03, 0);
  for (const s of [-1, 1]) add(PORTA_C, new THREE.Mesh(box(0.12, DH + 0.1, 0.1), toon('#6a4a30')), s * (DW / 2 + 0.06), (DH + 0.1) / 2, 0.01, 0.02);   // o batente
  add(PORTA_C, new THREE.Mesh(box(DW + 0.24, 0.12, 0.1), toon('#6a4a30')), 0, DH + 0.06, 0.01, 0.02);
  for (const s of [-1, 1]) add(PORTA_C, new THREE.Mesh(box(0.14, 0.26, 0.18), toon('#4a3020')), s * TR_S, TR_Y, TR_Z - DZ, 0.02); }   // os suportes da tranca
PORTA_C.position.set(DX, 0, DZ + 0.03); PORTA_C.visible = false;
const TRANCA = add(scene, new THREE.Mesh(box(TR_L, 0.13, 0.11), toon('#d0a066')), DX, TR_Y, TR_Z, 0.03); TRANCA.visible = false;   // a trave (madeira CLARA: ≥ 40 de luminância da folha escura e do manto do sábio, regra 55)
const TR_X0 = DX + 0.30;                                   // a trave ABERTA: só o suporte da direita a segura (a ponta esquerda fora do suporte esquerdo)
const TR_X1 = DX + 0.05;                                  // a trave TRANCADA: cobre os dois suportes
const trancaX = k => lerp(TR_X0, TR_X1, clamp(k));             // 0 = aberta → 1 = trancada (no meio, nos dois suportes)
const pontaTranca = () => TRANCA.localToWorld(V3(TR_L / 2 - 0.05, 0, 0.06));   // onde a mão do sábio segura: a ponta DIREITA da trave, na face da frente
function portaCasa(k) { PORTA_C.visible = true; TRANCA.visible = true; VAO_133.forEach(m => m.visible = false); TRANCA.position.set(trancaX(k), TR_Y, TR_Z); TRANCA.updateMatrixWorld(true); PORTA_C.updateMatrixWorld(true); _tranca = { k }; }
const SP = [DX + 1.4, DZ + 0.4];                         // o sábio junto da porta (à direita dela na tela: a trave fica à esquerda do corpo, nunca atravessada no tronco — regra 70)
// ——— a RUA (a de 099/118/128/133, o muro liso atrás): o HOMEM e o VIZINHO em cada trecho
const HM = [AX - 0.45, 0.5], VZ_LONGE = [AX + 1.05, -0.4];  // 03/04/06/10: o homem na frente; o vizinho mais ao fundo, à direita (o "outro" do olhar de lado)
const BRIGA = { homem: [AX - 1.05, 0.45], sabio: [AX, 0.2], vizinho: [AX + 1.05, 0.45] };   // 11/12/13: os dois de longe (2,5 m), o sábio no meio, um pouco atrás
const COCHICHO = { vizinho: [AX - 2.3, 0.5], falador: [AX - 1.53, 0.45] };   // 14: o caluniador À DIREITA do vizinho, inclinado para o ouvido dele (as cabeças com vão)
const AMIGOS0 = { homem: [AX - 1.92, 0.5], vizinho: [AX - 1.08, 0.5] };   // 15: lado a lado diante do muro liso (os amigos); a porta da casa fica para o 16
const AMIGOS_D = 0.6;                                      // quanto cada um anda para o seu lado (≥ 1/3 da largura juntos: regra 38)
const AFASTA_T = [40.88, 41.8];                             // "separa amigos" (40,86–41,74): andam
const LUZ_PORTA_T = [41.95, 42.75];                         // "arruína casas" (41,88–42,74): a luz da CASA baixa (16)
const CEU_SOL = 0.3;   // [rev 1] o topo do céu do pôr do sol (08/09) 30% para a cor do horizonte: o bordô escuro do alto clareia
const CASA_16L = 1.25, CASA_16 = 0.78, VZ16 = [DX + 1.3, DZ + 0.55];          // [rev 1] a luz da casa do 16 começa a 125% e cai a 78% dela; o vizinho junto da porta
const PAZ = { homem: [AX - 0.6, 0.58], vizinho: [AX + 0.17, 0.5] };   // quem TOCA fica 8 cm à frente (como o fiel de 133)   // 19/20: a geometria aprovada da mão no OMBRO (0,74 m, 8 cm à frente: regras 188/197)
const ORA_P = PAZ.homem;
// ——— a ESTRADA (a de 108/128/133) no PÔR DO SOL ('porDoSol', ambiente já existente): o sábio na estrada, o céu do fim do dia atrás
const SS = [MX + 0.6, 0.55];
// ——— os tempos das ações (conferidos em partes/tempos_137.json)
const VASO_T = [1.0, 1.6];          // a mão vai ao vasinho ("vivendo", 0,79) e fica nele
const ORA_T = [14.55, 15.5];        // as mãos se juntam ("guarda", 14,90)
const DESVIA_T = 17.35;             // o olhar desvia em "perdão" (17,37)
const DEDO_T = [29.3, 29.65];       // o dedo aponta ("anotando", 29,64)
const CONTA_TS = [29.75, 30.2, 30.6];   // a conta nos dedos (a mão sobe e desce um pouco a cada falha)
const ABAIXA_T = [30.85, 31.3];     // e ABAIXA ("outros" 30,80)
const ABRE_T = [33.9, 34.35];       // o sábio abre as palmas entre os dois ("contenda", 34,30)
const TRANCA_T = [47.25, 47.7, 48.95];   // a mão vai à ponta da trave ("tranca", 47,17), corre a trave até "ferrolho/porta" (48,49–49,14)
const OMB137_T = [55.45, 56.1];     // a mão no ombro pousa em "perdoa" (55,48–55,88)
const LUZ137_T = [57.7, 58.7];      // a luz atrás do homem que ora cresce de "porque" até "ora" (58,20)
let _tranca = null, _quieto = null, _cochicho = null, _luzPorta = null, _luzCasa = null, _afasta = null, _ora137 = null, _sol = null;
const _ant137 = {};
const SOL_LUZ = 2.0, CASA_18 = 0.82;   // [rev a] o pôr do sol um pouco mais claro e o close da porta um pouco mais escuro: os cortes casa ↔ estrada ↔ rua sem salto > 30 (regra 15)
const SEPARA = { ...SOLTO_O, ...ikFora(-1, 140, 548), ...ikFora(1, 460, 548) };   // [rev b] o sábio entre os dois: as duas palmas abertas para os lados à altura da cintura alta (a ABRE_S de 087 lê W na AUDIT B2b de 127)
// ═════════ [139] posições, adereços e ajudantes próprios (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho nem ambiente novo, regra 191) ═════════
Object.assign(SEED, { jesus: 37, pedro: 41, rei: 43, servo: 47, colega: 53, guarda: 59, s1: 61, s2: 67 });
// a PARÁBOLA (regra 59): quem vive nela só aparece DENTRO da moldura dourada; Jesus e Pedro, que contam e ouvem, sempre fora dela (Z7 herdada de 099)
PARABOLA.push('rei', 'servo', 'colega', 'guarda', 's1', 's2');
// o ambiente do SALÃO do palácio (de 122/101, aprovado: a luz quente de dentro, sem céu) — o mesmo valor do main.js da 122
Object.assign(AMB, { salao: { top: '#1a2050', hor: '#3a4878', hs: '#fff0d8', hg: '#6a5040', hi: 1.45, kc: '#ffe0b0', ki: 0.95, luz: '#fff6ea', fog: '#3a2a20', nuv: '#5a6488' } });
// ——— a ESTRADA (MX, a de 108/128/133/137): PEDRO à esquerda e JESUS à direita, lado a lado, à beira do caminho
const PD = [MX - 0.05, 0.55], JS = [MX + 0.85, 0.5];
// ——— o PALÁCIO (SL, p_lugares139): o REI (REI, diante do trono, a mesa à direita dele), o SERVO diante dele à esquerda, os dois SERVOS que contam (s1, s2)
const SV = [REI[0] - 1.25, REI[1] + 0.35];                    // o servo diante do rei (1,25 m: as cabeças com folga; a mesa fica do outro lado do rei)
const S1P = [REI[0] - 1.15, REI[1] + 0.35], S2P = [REI[0] - 1.95, REI[1] + 0.45];   // os dois servos que contam (19): 0,85 m entre eles (as cabeças com folga)
const SAI_X = [SV[0], SV[0] - 1.3];                            // 21: o servo sai SOZINHO pela esquerda (de perfil, câmera fixa, ≥ 1/3 da largura: regras 38/104)
// ——— a RUA (AX, a de 099/118/128/133/137): o SERVO encontra o COLEGA; o guarda e os dois servos que veem
const CL = [AX + 0.35, 0.5];                                   // o colega parado
const SR0 = [AX - 1.6, 0.58], SR = [AX - 0.45, 0.58];          // o servo chega da esquerda (11) e para diante do colega, 8 cm à frente (a geometria do toque de 133/137)
const ESC_D = 1.05;                                            // 18: quanto o colega e o guarda andam para a direita (≥ 1/3 da largura na tela: regra 170)
const ESC0 = { colega: [AX - 0.95, 0.5], guarda: [AX + 0.05, 0.42] };   // 18: o colega e o GUARDA ao lado dele (à direita, à frente, sem tocá-lo: ≥ 8% da largura)
const VE = { s1: [AX - 0.45, 0.6], s2: [AX + 0.4, 0.66] };     // 17: os dois servos que VEEM (0,85 m entre eles: as cabeças com folga)
// ——— os tempos das ações (conferidos em partes/tempos_139.json)
const CONTA_T = [7.0, 7.45], CONTA139_TS = [7.6, 8.05, 8.9, 9.25];   // a palma de Pedro sobe ("senhor" 6,76) e acena a cada conta ("quantas", "vezes", "até", "sete")
const NAO_T = [10.78, 11.42], SETE_T = [11.45, 11.85];           // o "não": a cabeça balança (10,78–11,42) com o rosto sério e a palma aberta de "setenta vezes sete" (11,81)
const ROLO_T = [15.9, 16.45];                                   // a mão do rei pousa no rolo ("acertando contas" 16,17)
const VENDE_T = [20.75, 21.3];                                  // a palma do rei vai ao servo ("ordena" 20,93)
const JOGA_T = [24.85, 25.35];                                  // o servo AJOELHA ("joga" 24,92 – "chão" 25,80)
const POSTA_T = [25.4, 26.25];                                  // as mãos postas ("chão")
const TERNO_T = 29.6;                                           // o rosto do rei se abranda ("compaixão" 29,84)
const LEVANTA_T = [30.6, 31.2];                                 // o servo se LEVANTA ("solta" 30,48)
const FECHA_T = [31.45, 31.85, 31.9, 32.5];                     // a mão do rei vai ao rolo, ele FECHA o rolo em "perdoa a dívida" (31,42–32,52)
const ANDA_T = [33.6, 35.3];                                    // o servo anda até o colega ("sai dali e encontra" 33,87–35,04)
const AGARRA_T = [36.75, 37.2];                                 // a mão na MANGA do colega ("agarra" 36,80)
const COBRA_T = [38.6, 39.05];                                  // a palma cobrando ("paga" 39,01)
const SOLTA_T = [39.55, 39.9];                                  // a mão solta a manga (antes do corte)
const POSTA2_T = [40.6, 41.1];                                  // o colega junta as mãos ("tem paciência" 41,11)
const VIRA_T = [42.5, 42.9];                                    // o servo vira o rosto ("não quer nem saber")
const PRENDE_T = [43.45, 43.95];                                // a palma aponta para longe ("manda prender" 43,61)
const ESCOLTA_T = [45.45, 46.42];                                // o colega e o guarda andam
const CONTA2_T = 47.0;                                          // os dois servos falam com o rei ("contar pro rei" 46,85)
const CHAMA_T = [48.0, 48.45];                                  // o rei chama ("chama" 48,25)
const FALA_REI = [49.28, 52.18];                                // "eu te perdoei tudo… e você não teve compaixão também?"
const SAI_T = [54.0, 56.3];                                     // o servo sai, sozinho ("entrega o servo")
const LUZ139_T = [57.4, 58.6];                                  // a luz suave atrás de Jesus e Pedro ("peso no ar" 57,35 – "perdão" 58,25)
// [139] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _agarra = null, _escolta = null, _apontaLonge = null, _rolo139 = null, _ajoelha = null, _levanta139 = null, _sai139 = null, _cobra = null, _nao139 = null;
const _ant139 = {};
// a palma de quem FALA (FALA_P/FALA_L: o braço baixo, a palma para cima, a mão longe da barba)
const FALA_PE = { ...SOLTO_O, ...ikBaixo(-1, 120, 560), concha: 'e' };
// o "VOCÊ" do rei (regra 58): a mão ESQUERDA estendida para o servo (à esquerda na tela), palma para CIMA, à altura do peito, o cotovelo baixo
const VOCE_E = { ...SOLTO_O, ...ikBaixo(-1, 78, 548), concha: 'e' };
// a MANGA do colega: o ponto do antebraço DESENHADO (do lado do servo: o braço ESQUERDO do colega, u < 300) a 40% do cotovelo para a mão — no mundo
const mangaDe = k => { const b = bracoPos(_pose[k].arms, -1); return poseCartao(k, lerp(b.cot[0], b.mao[0], 0.4), lerp(b.cot[1], b.mao[1], 0.4)); };
// a palma que COBRA (o servo, mão ESQUERDA? não: a DIREITA, do lado do colega): estendida para ele, palma para CIMA, à altura do peito (regra 58)
const COBRA_D = { ...SOLTO_O, ...ikBaixo(1, 500, 545), concha: 'd' };
// "manda prender": a palma DIREITA aponta para LONGE, para a direita (para onde o colega vai), o antebraço na diagonal, longe da cabeça (regras 173/183)
const LONGE_D = { ...SOLTO_O, ...ikBaixo(1, 545, 505), concha: 'd' };
// ═════════ [148] posições, tempos, poses e marcas próprias (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho, regra 191) ═════════
Object.assign(SEED, { jesus: 37, sac: 41, sabio: 43, pai: 47, f1: 53, f2: 59, joao: 61, povo1: 67, povo2: 71, fiel: 73 });
// a PARÁBOLA (regra 59): o pai e os filhos só aparecem DENTRO da moldura dourada; Jesus sempre fora dela (J9 de 139)
PARABOLA.push('pai', 'f1', 'f2', 'joao');
const PRIM = ['sac', 'sabio'], HUMILDES = ['povo1', 'povo2', 'fiel'];
// ——— a ESTRADA (MX, a de 139): JESUS à esquerda, o SACERDOTE e o ANCIÃO à direita (0,85 m entre um e outro: as cabeças com folga)
const JE = [MX - 0.9, 0.5], SAC = [MX + 0.3, 0.45], ANC = [MX + 1.15, 0.55];
const JE3 = [MX - 0.55, 0.5];                                  // 03: Jesus dá um passo na direção deles ("chega")
// os HUMILDES no 17/18: andam para a direita ao FUNDO (z −1,6) e param na LUZ (HUM); a luz de cada um cresce quando ele chega
const HUM = { povo1: [MX + 2.15, -1.6], povo2: [MX + 3.0, -1.7], fiel: [MX + 3.85, -1.6] }, HUM_D = 0.9;
// [rev 1] o 17: a LUZ DO REINO é uma POÇA de luz no chão (POCA_H, a peça aprovada de 081/124), ao fundo, ONDE eles param; eles vêm do fundo (z − 1,4) e da esquerda
//   (x − 0,45) e ENTRAM nela andando na diagonal (1,47 m em 1,7 s = 0,87 m/s, passo constante). Sem coluna (três cabeças sob uma coluna = 'luz sobre a cabeça', regra 80) e sem brilho no corpo
const POCA17 = { c: [MX + 3.0, -2.1], sx: 2.4, sy: 1.6 }, HUM_IN = [0, 1.6], HUM17_Z = -2.0;   // [rev 2] (rx 1,8 m, rz 1,2 m) eles vêm da FRENTE e andam para dentro da luz, até o meio da poça
// [rev 2 · regras 41/103/128] a COLUNA de luz LARGA atrás do trio (as peças alongadas 'p' do feixe de 105/110, somadas, ATRÁS dos cartões): do chão (a poça) até fora do quadro, em cima
const CAM18 = [21, 6.1, 0.8];   // 18: [yaw, d, dy] — [rev 2] um pouco do alto (mais estrada clara no quadro: o corte vindo da luz do 17 salta 136 → 113, não 136 → 106)
const COL17 = { z: -3.0, faixas: [-0.75, 0, 0.75], larg: 1.5, n: 4, y0: 1.0, passo: 1.55, alto: 3.2, o: 0.28 };   // (3 faixas × 4 peças de 1,5 × 3,2 = 12 do pool de 14: alongadas como as do feixe, razão 2,1 ≥ 1,6)
// ——— a LEMBRANÇA de João (na moldura, no dourado): o CAMPO aberto longe da vinha (x = VX − 8, longe da oliveira de CX − 16: copa atrás da cabeça, regra 174; a rua de Roma, mais clara, saltava 34 de brilho no corte com a estrada:
//   regra 15): JOÃO anda pelo caminho; os dois de braços cruzados; os humildes que acreditam
const JO = [[VX - 8.85, 4.6], [VX - 7.15, 4.6]];
const PR20 = { sac: [VX - 8.45, 4.6], sabio: [VX - 7.6, 4.66] };
const HU21 = { povo1: [VX - 8.85, 4.6], povo2: [VX - 8.0, 4.66], fiel: [VX - 7.15, 4.6] };
// ——— a VINHA (CX = VX, p_lugares148: as fileiras só em x ≥ VX); a família na CLAREIRA à esquerda
// (os filhos à ESQUERDA do pai: a palma dele aponta a vinha, à direita, sem passar perto da cabeça de nenhum filho — regra 185)
const F2P = [VX - 6.0, 4.55], F1P = [VX - 5.1, 4.65], PAIP = [VX - 3.8, 4.6], PAI5 = [VX - 4.25, 4.6];
const F1_08 = [[VX - 9.0, 4.65], [VX - 9.6, 4.65]];           // 08: o 1º filho ia embora (para a esquerda, longe da vinha) e PARA
const F1_09 = [[VX - 0.35, 4.5], [VX + 0.85, 3.8]];   // [rev 1] 1,39 m em 1,18 s = 1,18 m/s (era 1,9 m/s); termina em 19,18: os 2 últimos quadros do plano já com ka = 1 (a VA mede ali)          // 09: ele vira e ANDA até a boca do corredor da vinha (entre as fileiras 0 e 1)
const F2_12 = [F2P, [VX - 7.2, 4.55]];                         // 12: o 2º filho anda para o lado CONTRÁRIO (esquerda): a vinha fica vazia
const F1_27 = [VX + 0.95, 2.45];                               // 27: o 1º filho colhendo dentro do corredor
// ——— os TEMPOS das ações (conferidos em partes/tempos_148.json)
const ENCARA_T = [1.3, 1.75];                                  // Jesus vira o rosto para eles ("encarando" 1,30)
const CHEGA03 = [6.6, 7.2], FALA03 = [7.35, 7.75];             // Jesus dá um passo ("chega" 6,76) e abre a palma ("manda uma historinha" 7,15)
const CHEGA05 = [10.0, 10.7];                                  // o pai vai até o 1º filho ("chega" 10,10)
const APONTA06 = [12.0, 12.4];                                // a palma do pai aponta a vinha ("vai" 12,10)
const NAO_T148 = [14.38, 15.06];                               // o "NÃO QUERO" (14,42–14,91): a cabeça balança, as mãos baixas (NG de 139)
const ANDA08 = [15.3, 16.26], PENSA08 = [16.35, 16.8], ARREP08 = 17.13, OLHA08 = [17.4, 17.85];   // anda, PARA ("para" 16,26), pensa (16,66), se arrepende (17,26), olha a vinha
const VIRA09 = [17.98, 18.22], ANDA09 = [18.0, 19.18];          // vira e VAI ("vai mesmo" 17,98–18,47)
const VIRA10 = [19.45, 19.85], APONTA10 = [20.55, 21.0];       // o pai vira para o 2º ("vira" 19,52) e aponta a vinha ("fala" 20,61)
const ANDA10 = [19.6, 20.35], PAI10 = [VX - 5.15, 4.6];         // e vai até ele (0,85 m: as cabeças com folga, o plano a dois cabe)
const SIM11 = [22.2, 23.12, 23.75];                            // o aceno do "sim" (22,20), do "vou" (23,12) e do "certinho" (23,72)
const ANDA12 = [24.6, 25.5];                                   // "mas não vai" (24,70–25,21): ele anda para longe da vinha
const OLHA13 = [25.85, 26.25];                                 // Jesus olha para eles ("olha na cara deles" 25,89)
const FALA14 = [27.8, 28.2];                                   // a palma da pergunta ("qual dos dois" 27,74)
const SEM15 = [30.95, 31.4];                                   // "meio sem saída" (30,98): o rosto desvia e baixa
const ANDA17 = [35.25, 36.95];                                 // os humildes ENTRAM ("publicanos e prostitutas tão entrando" 35,29–37,16)
const JOAO19 = [39.6, 41.4];                                   // João VEM pelo caminho ("joão veio no caminho" 39,99–40,93)
const NAO20 = [41.85, 42.55];                                  // "vocês não acreditaram" (41,56–42,67): viram o rosto e a cabeça balança
const ORA21 = [43.0, 43.5];                                    // "eles acreditaram" (43,00): as mãos postas
const VOCE23 = [45.45, 45.9];                                  // "e vocês" (45,51): a palma para cima estendida para eles (regra 58)
const VIRA24 = [47.3, 47.7];                                   // "nem assim se arrependem" (47,23): viram o rosto
const EUVOU26 = [52.7, 53.05];                                 // "o 'eu vou'" (52,70–53,05): o 2º filho assente sorrindo — e fica parado
const COLHE27 = [54.0, 54.4];                                 // "é ir de verdade" (54,05): a mão vai ao cacho
// [148] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _vai148 = null, _naoVai148 = null, _arrep148 = null, _luzReino = null, _cruzados = [];
// a palma de quem FALA (de 139: o braço baixo, a palma para cima, a mão longe da barba) — a esquerda e a direita
const FALA_PE148 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560), concha: 'e' };
const FALA_PD148 = { ...SOLTO_O, ...ikBaixo(1, 480, 560), concha: 'd' };
// a palma que aponta LONGE (a LONGE_D de 139: o antebraço na diagonal, longe da cabeça, regras 173/183)
// as mãos POSTAS um pouco mais baixas que a ORA_B (v 565: a ponta das mãos longe do véu e da barba, W13 ≥ 3% — a mulher de véu ficava a 2,9%)
const ORA148 = { ...ikRamo(-1, 291, 565, -1), ...ikRamo(1, 309, 565, 1), ora: true };
// 27: a mão direita já ao lado do peito (v 560, acima do quadril: regras 4/82/96), no trabalho, e daí ao cacho
const COLHE_A = { ...SOLTO_O, ...ikBaixo(1, 440, 560) };
const LONGE_D148 = { ...SOLTO_O, ...ikBaixo(1, 545, 505), concha: 'd' };
// ═════════ [150] posições, tempos, poses e marcas próprias (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho, regra 191) ═════════
Object.assign(SEED, { bom: 79, mau: 83 });
// ——— o MORRO (GX): os três de pé no alto, lado a lado, de frente; o BOM à esquerda, JESUS no meio, o OUTRO (o que zomba) à direita — a MESMA ordem em todo o vídeo
//   (direção de tela). 1,2 m entre eles (alt × meia-largura ≈ 0,48: o plano dos três com ≥ 25% de altura pede ≤ 1,4 m): no close de um, os vizinhos ficam INTEIROS fora do quadro (nada de fatia: regra 6); no plano a dois o terceiro fica fora inteiro
const BOM = [GX - 1.2, 0.3], JES = [GX, 0.2], MAU = [GX + 1.2, 0.3];
// ——— o JARDIM (PX): os dois lado a lado (o bom à esquerda, Jesus à direita: a mesma ordem do morro), DENTRO da poça de luz; a coluna larga ATRÁS dos dois
const PBOM = [PX - 0.55, 0.3], PJES = [PX + 0.55, 0.3];
const POCA150 = { c: [PX, 0.15], sx: 2.6, sy: 1.6 };
const COL150 = { z: -1.4, faixas: [-0.75, 0, 0.75], larg: 1.5, n: 4, y0: 1.0, passo: 1.55, alto: 3.2, o: 0.28 };
// ——— os TEMPOS das ações (conferidos em partes/tempos_150.json)
const LADO01 = [2.0, 2.45];                    // 01: o bom vira o rosto para Jesus ao lado ("do lado de jesus" 1,96–2,79)
const BAIXA02 = [3.3, 4.2];                    // 02: o bom baixa o olhar ("já condenado e só esperando o fim" 3,03–4,94)
const VIRA03 = [6.2, 6.6];                     // 03: o outro vira o rosto para Jesus ("o outro criminoso" 5,92–6,78)
const ZOMBA04 = 8.37, PALMA04 = [8.85, 9.35], TRAS04 = [8.4, 8.8];  // 04: o sorriso torto ("começa a provocar" 8,37), a cabeça vai para TRÁS com o queixo erguido, e o dedo aponta Jesus ("manda" 9,43) — [rev 1] era a palma (a mesma de Jesus)
const VIRA06 = [14.85, 15.35], INDIG06 = 15.6; // 06: o bom VIRA a cara ("vira a cara" 14,83–15,46) e o rosto fica indignado ("indignado" 15,60)
const PALMA07 = [17.9, 18.3];                  // 07: a palma para o outro ("você nem teme" 18,10)
const SOLTA08 = [19.6, 20.0], PEITO08 = [19.65, 20.45], ELE08 = [21.25, 21.65];   // 08: a palma recolhe, a mão ESQUERDA no peito ("a gente" 19,66), a direita para Jesus ("ele" 21,39)
const RECOLHE09 = [22.5, 22.9], QUIETO09 = [22.75, 23.35];   // 09: a direita recolhe e o rosto baixa ("fica quieto" 22,71–23,42)
const OLHA10 = [24.2, 24.65];                  // (o 10 e o 11 viraram UM plano contínuo: dois planos a dois seguidos davam jump cut, regra 78)                  // 10: o bom OLHA para Jesus ("olha pra jesus" 24,20–25,04)
const VIRA12 = [29.65, 30.05], PALMA12 = [30.6, 31.1];   // 12: Jesus vira para ele ("na mesma hora" 29,62) e abre a palma ("responde" 30,71)
const ALEGRA13 = 33.70;                        // 13: o rosto do bom se ilumina (entre "você" 33,68 e "vai" 33,68–33,85)
const RECOLHE15 = [36.1, 36.55];               // 15: a palma de Jesus recolhe
const PALMA16 = [38.4, 38.8], VIRA16 = [38.35, 38.6];   // 16: o outro vira para Jesus e insulta apontando com o dedo ("insultando" 38,43–39,29) — [rev 1] era a palma
const CULPA17 = [40.3, 40.9], ACOLHE17 = [41.9, 42.7], PALMA17 = [41.8, 42.25], ALEGRA17 = 42.1;   // 17: "reconhecendo a culpa" (40,30) e "acolhido" (42,08)
const BAIXA14 = [35.35, 35.85], PEITO17 = [41.2, 41.85], BAIXA18 = [43.3, 44.22];   // a mão desce do peito depois de "paraíso" (os planos abertos têm as mãos soltas: no plano dos três a mão no peito fica a < 3% do contorno da cabeça, W13); VOLTA ao peito em "culpa" (41,48); desce no fim do 18
const MUDA20 = [47.1, 47.7];                   // 20: a luz atrás do bom cresce ("muda tudo" 47,22–47,95)
// [150] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _vira150 = null, _olha150 = null, _paraiso = null, _acolhe150 = null, _tu150 = null, _muda150 = null, _zomba150 = null;
// a palma de quem FALA (a de 148/139: o braço baixo, a palma para cima, a mão longe da barba) — a esquerda e a direita
const FALA_PE150 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560), concha: 'e' };
const FALA_PD150 = { ...SOLTO_O, ...ikBaixo(1, 480, 560), concha: 'd' };
// a MÃO NO PEITO do bom: DEITADA, a ≥ 2/3 do cinto ao queixo (u 250, v 488: um pouco para o lado, a ≥ 3% do contorno da cabeça, regra 199; o PEITO_B de 108, v 534, ficava a 0,42: regras 82/183)
const PEITO150 = { ...SOLTO_O, ...ikRamo(-1, 250, 488, -1) };
// [150 rev 1 · bloqueante 1] a ZOMBARIA tem de se ler sem som: quem zomba fala com o rosto do SORRISO TORTO (o 'sorrisoFalso' e, na fala, o 'falaFalso': os MESMOS olhos
//   e a mesma sobrancelha erguida, regra 11 — a boca abre no riso em "D" e fecha no sorriso torto; nada de raiva), a cabeça inclinada para TRÁS (para longe de Jesus) com o
//   queixo erguido, e o DEDO apontando Jesus à altura do peito — o ZOMBA_E aprovado em 127 (Jeremias: "zombando", o povo aponta e ri). Nunca a palma para cima: é o gesto de
//   Jesus na promessa (o "você" da regra 58), e sem som a palma do que zomba lia "pergunta" ou "explica" (rev 1)
OLHOS_FALA.falaFalso = 'sorrisoFalso';
const ZOMBA150 = { ...SOLTO_O, ...ikBaixo(-1, 120, 552), dedoE: true };   // (o ZOMBA_E de 127/p_pos127: aponta para a ESQUERDA da tela — Jesus está à esquerda do outro)
const ZB_CAB = 6, ZB_ERGUE = 0.3;   // a cabeça para trás (graus, para longe do alvo) e o queixo erguido (o 'ergue' de 073) — valores já usados nos cartões aprovados
// [150 rev 1 · regra 13, não bloqueante] o CONTRALUZ do bom fica ATRÁS DOS OMBROS (regra 128) e acaba no TOPO DA CABEÇA desenhada (v 135 do cartão: a cabeça do toon2
//   em (300, 275) com 140 de raio vertical): cada peça dele (luzDe = k) é REAJUSTADA para caber entre a base (v CL_BASE_V, abaixo do cinto) e o topo da cabeça — a peça
//   inteira, com a borda suave do degradê (nada de corte duro: a conta do glowSemChao); nada de luz SOBRE a cabeça. Tentativas medidas (rev 1): (a) o topo na linha das
//   ORELHAS (v 300, o pedido da rev 1): a luz ao lado do rosto caía a +0,0 (LUZ < 40, regra 42; o "muda" sem subida); (b) o topo no alto da cabeça com a base no chão: a luz
//   ao lado do rosto +22–25 (< 40) e, com a força maior, o miolo da peça ficava SOBRE a crista no close do 18 (BORDA DURA de 55, regra 140). Com a base acima da crista, o
//   miolo fica nos ombros
const TOPO_CAB_V = 135, CL_BASE_V = 760;
const CL_F = 1.4;   // a força do contraluz (a peça ficou mais curta): +33–37 com 1,0 (< 40, regra 42); com 1,4 a medida volta com folga
function glowSemTopo150(k) { const U = V3(0, 1, 0).applyQuaternion(cam.quaternion), Yt = poseCartao(k, 300, TOPO_CAB_V).y, Yb = poseCartao(k, 300, CL_BASE_V).y;
  for (const m of POOLS.p) { if (!m.visible || m.userData.luzDe !== k) continue; m.updateMatrixWorld(true); const lo = m.localToWorld(V3(0, -0.5, 0)).y, hi = m.localToWorld(V3(0, 0.5, 0)).y;
    const kk = (hi - lo) / m.scale.y, lo2 = Math.max(lo, Yb), hi2 = Math.min(hi, Yt); if (kk <= 1e-6) continue; if (hi2 <= lo2) { m.visible = false; continue; }
    m.position.addScaledVector(U, ((lo2 + hi2) - (lo + hi)) / 2 / kk); m.scale.y = (hi2 - lo2) / kk; m.updateMatrixWorld(true); } }
// ═════════ [159] posições, tempos, poses e marcas próprias (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho, regra 191) ═════════
Object.assign(SEED, { daniel: 89, hananias: 97, misael: 101, azarias: 103, jovem1: 107, jovem2: 109, aspenaz: 113, mago1: 127, mago2: 131, ciro: 137, danielV: 139 });
Object.assign(TOPO_V139, { aspenaz: 59, mago2: 59, ciro: 47, mago1: 94 });   // o topo DESENHADO do turbante, da coroa e do capuz (as checagens de aresta/borda medem no desenho)
const QUATRO = ['daniel', 'hananias', 'misael', 'azarias'], OUTROS = ['jovem1', 'jovem2'], MAGOS = ['mago1', 'mago2'];
// ——— JUDÁ: o morro de 150 (GX): Daniel de pé no alto, a muralha de Jerusalém lá embaixo
const DJ = [GX, 0.25];
// ——— a PLANÍCIE (JX): o rei à ESQUERDA da tela no 03 (a cidade e as tendas à direita dele); no 04 ele ANDA para a direita com o vaso (câmera fixa, regra 10)
const NAB03 = [JX - 1.6, 8.0], NAB04 = [[JX - 0.85, 7.0], [JX + 0.15, 7.0]];
// ——— o TESOURO (TX): o rei de pé, o aparador à direita dele; o vaso pousa no LUGAR VAZIO do tampo
const NABT = [TX - 0.05, 0.32], VASO_SPOT = V3(TX + 0.36, 0, 0.36);
// ——— o SALÃO (SL, de 139): os QUATRO em fila (0,78 m: as cabeças com folga, os quatro inteiros num quadro de 25%); as posições dos planos a dois
const LN4 = { daniel: [SL + 0.35, 0.5], hananias: [SL + 1.13, 0.56], misael: [SL + 1.91, 0.5], azarias: [SL + 2.69, 0.56] }, LN_C = SL + 1.52;
const DAN = [SL + 0.6, 0.5], ASP = [SL + 1.6, 0.5];          // os dois a 1,0 m (plano a dois)
// ——— os TEMPOS das ações (conferidos em partes/tempos_159.json)
const VIRA02_9 = [4.45, 4.85], PERPL02_9 = 3.9;                   // 02: a cabeça e as pupilas viram ("vira" 4,52–4,71); o rosto perplexo vem ANTES, com os olhos abertos (regra 72)
const PALMA03_9 = [5.25, 5.75], TENDA03_9 = [5.4, 7.0];          // 03: a palma do rei aponta a cidade ("babilônia" 5,20) e as tendas surgem em volta ("cerca" 5,92–6,32)
const ANDA04_9 = [8.2, 9.9];                                   // 04: o rei LEVA o vaso ("leva" 8,40 – "templo" 10,51): 1,0 m em 1,7 s = 0,59 m/s
const PALMA05_9 = [10.9, 11.4]                 // 05: a palma do rei para o vaso no aparador ("tesouro" 10,92)
const MANDA06_9 = [13.0, 13.45], ACENA06_9 = [14.05, 14.5];       // 06: a palma do rei para Aspenaz ("manda" 13,10) e o aceno de Aspenaz ("aspenaz" 13,92)
const PALMA07_9 = [15.0, 15.45], OLHA07_9 = [16.2, 16.8];         // 07: a palma de Aspenaz para os jovens ("jovens" 15,14) e o olhar que corre a fila ("real e nobre")
const ERGUE08_9 = [17.4, 17.9];                                 // 08: os quatro erguem o rosto ("bonitos" 17,39)
const PALMA09_9 = [19.55, 20.0], ACENO09_9 = [20.6, 21.0, 21.85]; // 09: a palma do mestre para as tábuas ("aprender" 19,54) e os acenos de quem aprende
const PAO10_9 = [23.3, 23.8];                                   // 10: o pão sobe da mesa até o peito ("comer" 23,44)
const PALMA11_9 = [26.4, 26.85];                                // 11: o rei mostra a mesa ("mesa" 26,37)
const PASSO12_9 = { daniel: 29.62, hananias: 30.42, misael: 31.25, azarias: 32.05 }, PASSO_D_9 = 0.5, PASSO_Z_9 = 0.3;   // 12: cada um dá UM passo à frente no próprio nome ("entram na lista")
const CHEGA13_9 = [34.35, 35.35];                               // 13: Aspenaz chega andando ("chega" 35,06)
const PALMA14_9 = [36.75, 37.15], PALMA15_9 = [39.1, 39.5], PALMA16_9 = [40.95, 41.35], PALMA17_9 = [42.95, 43.35];   // a palma do "você" de Aspenaz em cada nome novo
const ACENO14_9 = 38.3, ACENO15_9 = 40.3, ACENO16_9 = 42.2, ACENO17_9 = 44.1;   // o aceno de quem recebe o nome
const PEITO18_9 = [46.35, 47.3];                                // 18: a mão no peito ("decide por dentro" 46,77–47,72)
const NEGA19_9 = [48.1, 49.45], ACENO11_9 = 27.0;              // 19: a cabeça BALANÇA o "não" ("não vai se contaminar" 48,06–49,42), a mão no peito · 11: o rei assente ("rei" 27,03)
const PEDE20_9 = [50.95, 51.55];                                  // 20: as mãos postas ("pede" 51,10)
const TENSO21_9 = 52.9;                                         // 21: o rosto de MEDO ("tenso" 53,06)
const VIRA22_9 = [53.85, 54.3];                                 // 22: Aspenaz olha para o rei ("medo do rei" 54,14–54,92)
const PEITO23_9 = [56.88, 57.8], ALEGRA27_9 = 65.7;   // 27: Daniel sorri DENTRO do plano ("compara" 65,36; regra 81) ·                                 // 23b: a mão no peito ("eu perco" 57,12)
const VIRA24_9 = [58.8, 59.25];                                 // 24: Daniel vira para o encarregado ("vira" 58,78)
const PALMA25_9 = [61.5, 61.95];                                // 25: a palma para o encarregado ("faz um teste" 61,53)
const PALMA26_9 = [63.5, 63.95];                                // 26: a palma mostra a tigela ("legumes" 63,98)
const COMPARA27_9 = [[65.35, 65.75], [66.15, 66.55]];           // 27: o olhar vai aos quatro ("compara" 65,36) e aos outros ("outros" 66,26)
const ERGUE29_9 = [69.1, 69.6];                                 // 29: o peito sobe, o rosto se ergue ("pera, eles tão" 69,06)
const ACENO30_9 = 74.05, PALMA30_9 = [74.5, 74.95, 76.6, 77.0];   // 30: a palma do encarregado para a TIGELA de legumes ("legumes" 74,56), recolhida antes do corte;                                         // 30: o encarregado (com a bandeja das iguarias nas mãos) ASSENTE ("mantém" 74,08)
const DESCE31_9 = [77.3, 77.95], POCA31_9 = [77.9, 78.3], OLHA31_9 = [78.1, 78.6], ALEGRA31_9 = 78.75;   // 31: a coluna DESCE ("deus dá" 77,44–77,88), pousa ("quatro"), eles erguem o rosto e sorriem
const LUZ32_9 = [82.3, 83.2], ERGUE32_9 = [83.25, 83.75];         // 32: a luz atrás de Daniel CRESCE ("entendimento" 82,30) e o rosto se ergue ("visões" 83,22)
const ANDA33_9 = [86.05, 87.7];                                 // 33: os dois andam ("chegam" 86,08)
const PALMA34_9 = [88.85, 89.3];                                // 34: a palma do rei ("conversa" 88,84)
const OLHA36_9 = [92.4, 92.85], ALEGRA36_9 = 93.0;                // 36: o rei OLHA para eles ("vê" 92,60) e sorri
const OLHA38_9 = [95.0, 95.45];                                 // 38: os magos se entreolham ("magos" 95,58)
const PALMA40_9 = [99.2, 99.65];                                // 40: Ciro com a palma para Daniel ("rei ciro" 99,54)
// [159] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _cerco159 = null, _troca159 = null, _compara159 = null, _robusto159 = null, _vinho159 = false;
// as palmas de quem FALA (as de 148/150: o braço baixo, a palma para cima, a mão longe da barba) — reaproveitadas
const FALA_PE159 = FALA_PE150, FALA_PD159 = FALA_PD150;
// a MÃO NO PEITO (a de 150: deitada, a ≥ 2/3 do cinto ao queixo)
const PEITO159 = PEITO150;
// a palma do "NÃO" à frente do peito (NAO_J de v82: a palma de pé à frente do peito, nunca acima do ombro: regra 3)
// o rei e o guarda de 139 viviam DENTRO da parábola (PARABOLA: só na moldura, regra 59); aqui eles são a história contada, sem moldura
for (const k of ['rei', 'guarda']) { const i = PARABOLA.indexOf(k); if (i >= 0) PARABOLA.splice(i, 1); }

let _L159 = null;   // a luz dos adereços do quadro (os testes da VN posam a bandeja com ela)
// ═════════ [165] posições, tempos, poses e marcas próprias (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho, regra 191) ═════════
Object.assign(SEED, { hananias: 97, joao: 151, f1: 157, f2: 163, s1: 167, s2: 173, moco: 179, povo1: 181, povo2: 191, vizinha: 193, vizinho: 197, homem: 199, falador: 211, servo: 223, colega: 227, pai: 229 });
Object.assign(TOPO_V139, { vizinho: 59, moco: 59 }); delete TOPO_V139.colega;   // [r1] o colega sem turbante (o topo é o do cabelo)
// a 'parábola' de 139/148 usava estes cartões; aqui eles são o povo do monte, sem moldura (como 159 fez com o rei e o guarda)
for (const k of ['servo', 'colega', 's1', 's2', 'pai', 'f1', 'f2', 'joao']) { const i = PARABOLA.indexOf(k); if (i >= 0) PARABOLA.splice(i, 1); }   // o topo DESENHADO do turbante (as checagens de aresta/borda medem no desenho)
// ——— o PÉ do monte (a planície, y = −5): a multidão colada em Jesus (01), o vaivém (02), o "vê" (03). A câmera do lado de +x olha para −x: o MONTE fica ATRÁS de Jesus.
//   Ninguém na linha da câmera com ele (só dos lados, a ≥ 1,7 m em z): no close do 03 a multidão fica toda fora do quadro (nada de fatia, regra 26) ———
const PE0 = [MTX + 30, MTZ];
const PE01 = { povo1: [PE0[0] - 1.6, -1.15], homem: [PE0[0] - 1.6, 1.15],
  s1: [PE0[0] - 4.0, -0.73], f2: [PE0[0] - 4.0, 0.73],
  fiel: [PE0[0] - 8.5, 0], falador: [PE0[0] - 8.5, -1.97], misael: [PE0[0] - 8.5, 1.97],
  moco: [PE0[0] - 13.0, -1.22], povo2: [PE0[0] - 13.0, 1.22], azarias: [PE0[0] - 13.0, -3.45], jovem2: [PE0[0] - 13.0, 3.45] };   // [r1] a multidão COLADA em quatro fileiras (1,6; 4; 8,5; 13 m: 12 pessoas com Jesus) com a câmera mais alta: cada fileira sobe na tela; os pés de quem está atrás ficam nos VÃOS das cabeças da fileira da frente ou ≥ 5% ACIMA do topo delas (FP, regras 117/186)
// o VAIVÉM (02): mais adiante na planície (PE2), quatro andam em profundidades diferentes, dois para cada lado (a câmera FIXA, regra 10)
const PE2 = [MTX + 31, MTZ + 14];
const VAI02 = [['azarias', 1.6, 1.6, 0.6, -0.6], ['jovem2', -5.5, -4.0, -1.9, -1.9], ['falador', -4.0, -5.5, 1.9, 1.9]];   // [k, Δx0, Δx1 (+ = perto da câmera), z0, z1]: o da frente atravessa da direita para a esquerda; os dois de trás andam em PROFUNDIDADE (um vem, o outro vai), cada um num lado, fora da faixa do da frente (nenhum passa atrás dele: regra 105)
const VAI02_T = [3.1, 5.3];   // 1,2 m em 2,2 s = 0,55 m/s; os de trás 1,5 m = 0,68 m/s (≥ 0,5: regra 10)
// ——— a ENCOSTA (04): Jesus sobe pela parte mais íngreme (r 16,9 → 15,1: o chão sobe 0,8 m em 1,8 m), da direita para a esquerda da tela, câmera FIXA de lado ———
const SOBE04 = [[MTX + 16.9, MTZ], [MTX + 15.1, MTZ]], SOBE04_T = [7.5, 8.85];
// ——— o TOPO (y = 0): Jesus SENTA (sobre os calcanhares, o "sentar na relva" aprovado de 109/110: câmera ALTA ≥ 35° e as solas à vista, regras 1/53/57) e fica sentado
//   até o fim; os discípulos de pé perto dele; a multidão num arco à frente (cada exemplo das bem-aventuranças no SEU lugar do arco) ———
const JSE = [MTX, -1.0];
const SENTA05 = [8.96, 9.42];
const DSC = { pedro: [MTX + 0.9, 0.3], joao: [MTX + 1.7, 0.45], hananias: [MTX - 1.25, 0.25] };
const DSC25 = { pedro: [MTX + 1.25, 0.2], joao: [MTX + 0.6, 0.95], hananias: [MTX - 1.25, 0.25] };   // (a ≥ 1,2 m de Jesus: nos closes dele os discípulos ficam fora do quadro)
const CHEGA06 = { pedro: [[MTX + 1.2, 0.3], DSC.pedro], joao: [[MTX + 1.95, 0.45], DSC.joao] }, CHEGA06_T = [10.62, 11.07];   // 0,30 / 0,25 m em 0,45 s (0,67 / 0,56 m/s ≥ 0,5)
// o ARCO da multidão em três fileiras desencontradas (cada um entre dois da fileira da frente: nenhuma cabeça logo atrás de outra, regras 117/184/186)
const ARCO = { vizinha: [MTX - 1.7, 1.9], povo2: [MTX - 0.85, 1.95], vizinho: [MTX, 2.0], fiel: [MTX + 0.85, 1.95], s1: [MTX + 1.7, 1.9],
  moco: [MTX - 2.1, 3.3], povo1: [MTX - 1.27, 3.35], homem: [MTX + 1.27, 3.35], falador: [MTX - 0.95, 4.7], f2: [MTX, 4.75], misael: [MTX + 0.95, 4.7] };
const BAL_P = [ARCO.homem[0] + 0.85, ARCO.homem[1] + 0.1];   // a mesinha da balança (mesa159 'balanca')
// a balança ao lado do homem (mesa159 'balanca' em MTX + 4,6; 2,2), o travessão: 22° de desnível ("fome e sede de justiça") → 0° ("saciado")
const BAL_ANG0 = 22, BAL_T14 = [26.0, 26.7];
// a ENTREGA do pão (16): f1 → s1, as mãos sobem em "misericordioso" (29,33) e o pão troca de dono em 29,95; a luz atrás de f1 CRESCE em "recebe misericórdia" (30,40)
const PAO_T0_165 = 29.3, PAO_TP_165 = 30.1, LUZ16 = [30.6, 31.5];
// a coluna de luz (17: o moço; 27: os discípulos) e a poça: só luz, de fora do quadro, atrás de quem a recebe (as de 148/150/159)
const COL165 = { faixas: [-0.6, 0, 0.6], um: [-0.4, 0, 0.4], larg: 1.0, n: 4, y0: 1.0, passo: 1.55, alto: 3.2, o: 0.26 };   // "um": a coluna de UMA pessoa (18) mais estreita que a dos três (28)
const DESCE17_165 = [32.75, 33.95], POCA17_165 = [33.2, 34.2], ERGUE17_165 = [33.25, 33.7], PEITO17_165 = [31.9, 32.9];
const DESCE27_165 = [53.25, 54.25], POCA27_165 = [54.0, 54.5], ERGUE27_165 = [53.95, 54.4];
// a PAZ (18): os dois de rostos virados para LONGE um do outro; o pacificador abre as palmas ("faz paz" 34,52); os dois se VIRAM um para o outro e sorriem; a luz atrás dele
const PAZ18_ABRE = [34.5, 34.95], PAZ18_VIRA = [35.1, 35.55], PAZ18_SORRI = 35.6, PAZ18_LUZ = [36.0, 36.8];
// a REJEIÇÃO (20–22): o outro lado do topo (z negativo, longe da multidão): João diante de dois do povoado; a palma do "não" ("insultarem" 41,96), o braço que manda EMBORA
//   e João SAI andando para a esquerda ("perseguirem" 42,88) — nenhum contato, ninguém vai atrás dele (regra PR) ———
const RJ = { joao: [MTX - 0.6, -5.6], colega: [MTX + 0.55, -5.5], pai: [MTX + 1.45, -5.7] }, RJ_SAI = [[MTX - 0.6, -5.6], [MTX - 1.8, -5.6]];
const NEGA21 = [41.95, 42.6], SAI20 = [43.0, 44.75];
const REJ21_E = 41.95, REJ21_CARA = 'serenoN';   // [r1] em "insultarem": rosto FECHADO de boca fechada, sem sorriso e sem raiva (R1: nenhum rosto da família da raiva); a rejeição vem dos braços cruzados e da cabeça que balança
const RJ_FIM = [MTX - 1.8, -5.6];
const LUZ22 = [46.9, 47.75], ALEGRA22 = 47.5;
// as palmas e poses (as aprovadas: FALA_PE/PD de 150, LONGE de 148 e o espelho dele, NAO_J de v82, CONCHA_B, PEITO150 e PEITO_B para quem tem barba)
const LONGE_E165 = { ...SOLTO_O, ...ikBaixo(-1, 600 - 545, 505), concha: 'e' };
const NAO_E165 = { ...SOLTO_O, ...ikG(-1, 600 - 362, 520), palmas: 'e' };
// [165] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _senta165 = null, _bal165 = null, _paz165 = null, _rej165 = null, _deus165 = null, _bemav165 = null, _sobe165 = null, _aponta165 = null, _tigela165 = null;
// a palma em CONCHA para cima à altura do peito (receber: regra 32/85; v ≤ 530, senão lê "dar de ombros", D2 de 133)
const CONCHA165 = { ...SOLTO_O, ...ikRamo(1, ...PAO12_GUARDA, -1), concha: 'd' };   // [rev] UMA palma aberta para cima, vazia, ao lado do corpo (a mão de GUARDA2 aprovada em 129, sem nada nela): as duas palmas davam 'dar de ombros' (D2) ou 'punhos em W' (B2b)
// [r2] o "pobre em espírito" AJOELHADO no capim (sobre os calcanhares, como Jesus: câmera alta ≥ 35°, as solas à vista) com a TIGELA de madeira VAZIA no colo, as
//   DUAS mãos nas LATERAIS dela (separadas pela largura da tigela: nada de "mãos juntas"), os braços descendo soltos (cotovelo ≤ 40 px para fora: Q/197/W limpos)
const MAOS_TIG09 = { ...SOLTO_O, ...ikBaixo(-1, 215, 690), ...ikBaixo(1, 385, 690) }, TIG09_INC = [0.0, 0.12], TIG09_RAIO = 0.45;   // [r3] a tigela de 3/4 por cima (a câmera a 36°): inclina 0° → 7° para a câmera (≤ 30°), a parede de fora à vista; 0,45 m à frente do meio das mãos, na linha da câmera
const HUMILDE09 = [17.0, 17.45];   // em "pobre" (16,96) a cabeça BAIXA, olhando para dentro da tigela, e a tigela inclina um pouco (0,45 s)
// [r1] "HERDAR" (14): o braço direito aponta o MORRO que aparece no quadro (o de x = MTX, z ≈ 168, atrás do vizinho, à direita): o cotovelo BAIXO (abaixo do ombro, regra 173)
//   e o ANTEBRAÇO na DIAGONAL subindo para o morro, a palma aberta para cima (o AL de 139: nunca o dedo); a mão na linha ombro → morro (≤ 30°)
const HERDA14 = { ...SOLTO_O, ...ikBaixo(1, 583, 414), concha: 'd' }, MORRO14 = [MTX, 168];
// a mão DEITADA no peito um pouco mais alta (a ≥ 2/3 do cinto ao queixo, M1, com o rosto erguido)
const PEITO165 = { ...SOLTO_O, ...ikRamo(-1, 240, 470, -1) };
// os TRÊS discípulos lado a lado (27/28), a 0,85 m (as cabeças com folga)
const TRIO165 = { hananias: [MTX - 0.6, 1.4], pedro: [MTX + 0.25, 1.45], joao: [MTX + 1.1, 1.4] };
// ═════════ [174] posições, tempos, poses e marcas próprias (só lugares, adereços e poses JÁ aprovados; o bode é o único desenho novo, regra 191) ═════════
Object.assign(TOPO_V139, { jesus: 47 });   // o topo DESENHADO da coroa do Rei (o mesmo do rei de 139): as checagens de aresta/borda/topo medem no desenho
// ——— o TOPO do monte (y = 0): o TRONO no fundo (THR, virado para +z), o Rei sentado nele (REI_P, os pés no pedestal), as NAÇÕES à frente ———
// a CHEGADA (01): o Rei anda da esquerda para a direita no topo, câmera FIXA de frente (≥ 1/3 da largura: regras 10/38), a luz suave ATRÁS dos ombros (contraluz de 150)
const CHEGA01 = [[MTX - 4.85, 1.2], [MTX - 3.5, 1.2]], CHEGA01_T = [0.35, 2.35];   // 1,35 m em 2,0 s = 0,68 m/s (≥ 0,5: regra 10)
// os ANJOS junto dele (02): de pé dos dois lados, um passo atrás, as asas de pena batendo devagar
const ANJ02 = { jesus: [MTX - 3.5, 1.2], anjo1: [MTX - 4.4, 0.75], anjo2: [MTX - 2.6, 0.75] };
// SENTA (03): de pé na frente do assento e senta em 0,45 s (regra 2) na palavra "senta" (5,548)
const SENTA03 = [5.5, 5.95];
// as NAÇÕES (quatro de todo tipo) diante do trono, vistas do ALTO (36°) em DUAS fileiras bem separadas (4,5 m: na tela os pés da de trás ficam ACIMA das cabeças da da
//   frente, regras 117/186; o trono e o Rei, 7,8 m mais atrás, mais acima ainda, longe das cabeças): na frente o colega e o fiel, atrás (bem acima na tela: ninguém escondido atrás de ninguém) o pai e a vizinha. JUNTAS (o fim do 04, o começo
//   do 05b) e SEPARADAS (o fim do 05b: em cada fileira, os da direita à direita do Rei na tela, os da esquerda à esquerda); o meio fica ABERTO diante do Rei
const NAC_ZA = 4.0, NAC_ZB = -0.5;
// (os de trás ALINHADOS na tela com os da frente: a posição deles é a da frente vezes a razão das distâncias à câmera, NAC_K — cada um fica inteiro ACIMA do seu par)
const NAC_K = 10.0 / 5.5;
// [rev 1 · regra 196] (o referencial da câmera das nações: NAC_RT = a direita da tela, NAC_FT = para a câmera; a de trás ALINHADA na tela com a da frente pela razão NAC_K.
//   [construtor 3] NAC_YAW = 0: as posições aprovadas de antes; o Rei sai do 04/05b pela câmera INCLINADA, CAM04_174/CAM05B_174 — o trono fica acima da borda de cima)
const NAC_YAW = 30, NAC_RT = [Math.cos(NAC_YAW * Math.PI / 180), -Math.sin(NAC_YAW * Math.PI / 180)], NAC_FT = [Math.sin(NAC_YAW * Math.PI / 180), Math.cos(NAC_YAW * Math.PI / 180)];
const NAC_C = [MTX, NAC_ZA], NAC_CAM = [MTX + 5.5 * NAC_FT[0], NAC_ZA + 5.5 * NAC_FT[1]];   // o meio da fileira da frente e a câmera do 04 (no chão: 5,5 m à frente dela)
const nacF = s => [NAC_C[0] + s * NAC_RT[0], NAC_C[1] + s * NAC_RT[1]];   // na fileira da frente, s m à direita da tela
const nacT = s => { const P = nacF(s); return [NAC_CAM[0] + (P[0] - NAC_CAM[0]) * NAC_K, NAC_CAM[1] + (P[1] - NAC_CAM[1]) * NAC_K]; };   // na de trás, na mesma linha de visão
const JUNTA174 = { colega: nacF(-0.55), fiel: nacF(0.55), pai: nacT(-0.55), vizinha: nacT(0.55) };
const LADO174 = { colega: nacF(-0.95), fiel: nacF(0.95), pai: nacT(-0.95), vizinha: nacT(0.95) };
// a CHEGADA das nações (04): cada um vem de FORA e de TRÁS (35% mais para fora, 0,9 m para trás) até o lugar junto; "junta" (7,96)
const VEM04 = Object.fromEntries(Object.entries(JUNTA174).map(([k, [x, z]]) => { const l = (x - NAC_CAM[0]) * NAC_RT[0] + (z - NAC_CAM[1]) * NAC_RT[1];   // [rev 1] o "de fora" e o "de trás" no referencial da câmera
  return [k, [x + 0.35 * l * NAC_RT[0] - 0.9 * NAC_FT[0], z + 0.35 * l * NAC_RT[1] - 0.9 * NAC_FT[1]]]; }));
const VEM04_T = [7.3, 8.9];
// [rev 1 · regra 196] as câmeras FIXAS do 04 e do 05b: as mesmas posições de antes, o alvo mais perto (a câmera mais inclinada) — a borda de cima do quadro passa ABAIXO do
//   trono e do Rei (12 m atrás das nações: de frente e de longe ele lia "em pé"); quem fica no quadro são as nações (≥ 25%: regra 7)
const CAM04_174 = { p: [NAC_CAM[0], 5.0, NAC_CAM[1]], al: [NAC_C[0] - 2.9 * NAC_FT[0], 0.55, NAC_C[1] - 2.9 * NAC_FT[1]], fov: 39 }, CAM05B_174 = { p: [NAC_C[0] + 5.6 * NAC_FT[0], 5.1, NAC_C[1] + 5.6 * NAC_FT[1]], al: [NAC_C[0] - 2.9 * NAC_FT[0], 0.55, NAC_C[1] - 2.9 * NAC_FT[1]], fov: 42 };
// [rev 1 · regra 196] as câmeras dos planos do Rei SENTADO (cm: o giro y0 → y1 em graus em volta do Rei, + = do lado +x; dy = a altura sobre o alvo): todas a ≥ 48° da frente do
//   trono (3/4: S196_GIRO 45) e a ≥ 38° acima do ombro desenhado (S196_ELEV 35). O LADO segue o olhar: quem olha os da DIREITA (07/09/15) com a câmera do lado −x (o trono
//   virado para a direita da tela, os benditos à direita); quem olha/vira para os da ESQUERDA (18/24/26) do lado +x; 03/05a/17/27 alternam o lado no corte (regra 78)
const CAM174 = { '03': { y0: 52, y1: 48, dy: 4.1 }, '05a': { y0: -52, y1: -48, dy: 2.35 }, '07': { y0: -52, y1: -48, dy: 2.35 }, '09': { y0: -52, y1: -48, dy: 2.35 },
  '15': { y0: -52, y1: -48, dy: 2.35 }, '17': { y0: -52, y1: -48, dy: 2.35 }, '18': { y0: 52, y1: 48, dy: 3.5 }, '24': { y0: 52, y1: 48, dy: 2.35 },
  '26': { y0: 52, y1: 48, dy: 2.35 }, '27': { y0: -52, y1: -48, dy: 3.1 } };   // 0,92 m em 1,6 s = 0,58 m/s (regra 10)
// depois de separados, fora do quadro (entre o 05b e o 08: 4,8 s), cada lado se junta em DUPLA à frente (os de trás andam ~4 m, 0,8 m/s): os PARES do resto do vídeo
// [174] em cada dupla o de FORA fica 0,5 m mais à FRENTE (mais perto da câmera): com a câmera do lado de DENTRO (o Rei fora do quadro do lado dele, regras 104/187)
//   as duas cabeças ficam separadas na tela (com o de fora atrás, a linha de visão passava pelos dois: cabeças sobrepostas, regras 188/193)
const PAR174 = { fiel: [MTX + 1.0, NAC_ZA], vizinha: [MTX + 1.85, NAC_ZA + 0.5], colega: [MTX - 1.0, NAC_ZA], pai: [MTX - 1.85, NAC_ZA + 0.5] };
// SEPARAR (05a): o braço direito do Rei se abre para a DIREITA da tela e o esquerdo para a ESQUERDA ("separar" 11,04) — o gesto de dividir, a palma aberta
const SEPARA05 = { d: [10.95, 11.35], e: [11.15, 11.55] };
// e as nações se separam (05b): cada lado anda para o SEU lado (0,85 m em 1,2 s = 0,71 m/s); ninguém atravessa ninguém (cada lado já estava do seu lado)
const ABRE05_T = [11.7, 12.45];   // 0,45 / 0,55 m em 0,75 s = 0,6 / 0,73 m/s (regra 10)
// o REBANHO (06): misturado no meio (em cada fileira os bodes à ESQUERDA das ovelhas) — as OVELHAS vão para a DIREITA em "ovelhas pra direita" (13,44) e os BODES para a
//   ESQUERDA em "bodes pra esquerda" (14,56); câmera FIXA de frente, os bichos de PERFIL na palavra (regra 186); o Rei no trono lá atrás (o pastor que separa)
// cinco FILEIRAS (z) aos pés do trono, mais perto da câmera que os pés do Rei (na tela nenhum bicho cobre o corpo dele): em cada fileira um bode e uma ovelha, o bode
//   à esquerda (ninguém atravessa ninguém); a divisa muda de fileira para fileira (o rebanho começa MISTURADO na tela) e cada bicho anda ≥ 0,25 m para o seu lado
const REB_X = 0.5;
const REB06 = [   // [bicho, x0 (misturado, m a partir de MTX), x1 (separado), z]
  ['b0', -0.225, -0.495, -6.45], ['o0', 0.225, 0.495, -6.45],
  ['b1', 0.0, -0.675, -6.1], ['o1', 0.45, 0.675, -6.1],
  ['b2', -0.405, -0.675, -5.75], ['o2', 0.045, 0.405, -5.75],
  ['b3', 0.09, -0.54, -5.4], ['o3', 0.45, 0.675, -5.4],
  ['b4', -0.18, -0.45, -5.05], ['o4', 0.27, 0.54, -5.05]].map(([id, a, b, z]) => [id, a * REB_X, b * REB_X, z]);
const REB_S = 0.42;   // a escala dos bichos (≈ 0,5 m de comprimento)
// [rev 1 · regra 196] o 06 de TRÊS-QUARTOS e do ALTO (REB_YAW; o Rei sentado com a câmera a ≥ 35° e ≥ 45°: S196): o rebanho no referencial da câmera — o passo de lado
//   na direita da TELA (REB_RT) e cada fileira a f m do Rei PARA a câmera (REB_FT): na tela nada muda (as ovelhas à direita do Rei, os bodes à esquerda) e cada bicho fica
//   de PERFIL para a câmera (ry = REB_YAW); as fileiras mais perto do trono (f 0,95–2,15, 0,3 m entre elas: a 1,7–3,1 m, com a câmera alta, ficavam vistas de cima demais)
const REB_YAW = 50, REB_RT = [Math.cos(REB_YAW * Math.PI / 180), -Math.sin(REB_YAW * Math.PI / 180)], REB_FT = [Math.sin(REB_YAW * Math.PI / 180), Math.cos(REB_YAW * Math.PI / 180)];
const reb06W = (s, z) => { const f = 0.9 + (z + 6.45) / 0.35 * 0.24; return [REI_P[0] + s * REB_RT[0] + f * REB_FT[0], REI_P[1] + s * REB_RT[1] + f * REB_FT[1]]; };
// a câmera FIXA do 06: 5,0 m do Rei no chão, a 38,5° acima do ombro desenhado (0,90 m) dele; o alvo no rebanho (0,9 m à frente do Rei, a 0,5 m do chão)
const CAM06 = { d: 4.9, y: 0.90 + Math.tan(38.5 * Math.PI / 180) * 4.9, fa: 0.9, ya: 0.5, fov: 42 };
const OV06_T = [13.4, 14.4], BD06_T = [14.5, 15.5];
// as LEMBRANÇAS (na PLANÍCIE de 159, x = JX: o capim e os morros ao longe; as tendas da Babilônia escondidas; a câmera a 25° — a muralha da cidade FORA do quadro e
//   os morros atrás de todos, escondendo o fim do capim: regras 109/68): o PÃO (10), a ÁGUA (11), o VIAJANTE (12), o pobre com o pão (16), a TIGELA VAZIA (20/25) e quem passa (20b/21). LEM_Y = o ângulo da
//   câmera; lemR(C, s) = o ponto a s metros de C na direção da DIREITA da tela (quem dá fica à direita, quem recebe à esquerda: a entrega aprovada de 128/165)
const LEM_Y = 25, lemR = (C, s) => [C[0] + s * Math.cos(LEM_Y * Math.PI / 180), C[1] - s * Math.sin(LEM_Y * Math.PI / 180)];
const C10 = [JX, 8.0], C11 = [JX + 5.0, 4.0], C12 = [JX - 5.0, 4.0];
const LEM = { povo1: lemR(C10, -0.43), fiel: lemR(C10, 0.43), homem: lemR(C11, -0.43), vizinha: lemR(C11, 0.43), vizinho: lemR(C12, 0.45) };
const PAO_T0_174 = 23.15, PAO_TP_174 = 24.0;   // as mãos sobem em "vocês me deram" (23,48) e o pão troca de dono em "deram" (23,92–24,1)
const COPO_T0_174 = 25.05, COPO_TP_174 = 25.75;   // o copo d'água: as mãos em "me deram" (25,44) e troca de dono em "deram" (25,60–25,90)
const VIAJA12 = [lemR(C12, -1.5), lemR(C12, -0.45)], VIAJA12_T = [26.55, 27.75];   // o viajante (de capuz, a túnica clara de estrada) chega andando (1,1 m em 1,2 s = 0,92 m/s; câmera FIXA: ≥ 1/3 da largura, regra 38)
const ACOLHE12 = [27.8, 28.25], SORRI12 = 28.35;   // "vocês" (27,84): a palma do anfitrião para ele; "acolheram" (28,32): o viajante sorri
// o RIO de luz do Reino (08) e da vida eterna (28): a coluna de 165 (só luz, de fora do quadro, ATRÁS deles) e a poça
const LUZ08 = [19.35, 20.1], ERGUE08 = [19.6, 20.1], VEM08 = [18.15, 18.65];   // o passo do "vinde": 0,3 m em 0,5 s (0,6 m/s)
// os JUSTOS sem entender (13): perplexos em "sem entender" (30,48), as palmas abertas para cima em "perguntam" (31,28)
const PERPLEXO13 = 30.45, PALMAS13 = [31.2, 31.65];
// "um dos menores dos meus irmãos" (16): o velho de mãos soltas (sem pão: o pão só existe no 10); a luz ATRÁS dele cresce em "meus irmãos" (38,36)
const LUZ16_174 = [38.25, 39.0];
// "fizeram a mim" (17) / "não fizeram a mim" (26): o Rei olha PARA NÓS e inclina a cabeça de leve na palavra "mim" (a mão no peito não cabe no Rei: com a barba
//   longa, a regra 199 — 3% da barba — e a M1 — 2/3 do cinto ao queixo — não se cumprem juntas)
const PEITO17_174 = [39.35, 39.75], PEITO26_174 = [59.4, 59.8];   // [rev 1] o 17 e o 26: a palma aberta em concha sobe antes de "mim" (no 17, sem pão: o Rei RECEBE)
const BAIXA18_174 = [40.3, 40.75];   // [rev 1] o 18 começa com a concha do fim do 17 (regra 81) e ela desce ANTES de "vira" (40,88): ele vira de mãos soltas   // [174] a mão DEITADA no peito (PEITO165, o rosto erguido) chega antes de "mim" (39,68 / 59,72) e fica; desce no plano SEGUINTE (regra 81)
const DIVIDE27_D = [60.55, 61.05], DIVIDE27_E = [60.75, 61.25];   // [174] o gesto de dividir do 27 (o do 05a), fora de ±0,3 s das palavras-chave
// vira para a ESQUERDA (18): "vira" (40,88); o rosto pesa (triste, nunca raiva) em "pesa" (42,64)
const VIRA18 = [40.85, 41.4], PESA18 = 42.3;
// "se afastem de mim" (19): os da esquerda RECUAM (para a esquerda, para longe do Rei) 0,45 m e baixam o rosto
const AFASTA19 = [43.6, 44.15];   // 0,35 m em 0,55 s (0,64 m/s)
// "não me deram" (20/21): quem passa ANDA de lado e não para (câmera FIXA, ≥ 1/3 da largura), sem olhar; a tigela e a palma continuam VAZIAS
const PASSA20 = [lemR(LEM.povo1, 0.85), lemR(LEM.povo1, 1.85)], PASSA20_T = [45.3, 46.9];   // do lado dele para LONGE (para a direita da tela), na mesma profundidade: nunca na frente dele
const PASSA21 = [lemR(LEM.homem, 0.85), lemR(LEM.homem, 1.85)], PASSA21_T = [47.6, 49.3];
// os da esquerda RETRUCAM (22): perplexos, as palmas abertas em "retrucar" (50,24)
const PALMAS22 = [49.85, 50.3];
// o FIM: os da direita vão para a LUZ (28, "vida eterna" 63,52) e os da esquerda vão EMBORA para a esquerda, tristes (29, "outros" 64,72) — nada de fogo
const VAI28_T = [62.85, 64.2], VAI29_T = [64.6, 66.3];
const LUZ28 = [63.15, 63.85];   // [174] a luz desce em "vida eterna" (63,52), DENTRO do plano (o brilho sobe aos poucos depois do corte 27 → 28: regra 15)
const VAI_D = 1.2, VAI_E = 1.2, JUNTO28 = [0.85, 0], JUNTO29 = [0.8, 0.5], M28 = 0.08, M29 = 0.08;   // [174] o fim (28/29): quanto cada dupla anda (m), o de fora [lado, à frente] do outro (m) e a margem do quadro   // [174] no fim (28/29) as duplas andam JUNTAS (0,6 m de um ao outro, o de fora 0,5 m à frente): a partida cabe em ≥ 1/3 da largura com os dois ≥ 25% (regras 7/38)
const VEM_D = 0.3, AFASTA_D = 0.35;   // o passo do "vinde" (08) para o Rei e o recuo do "se afastem" (19)
// marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _trono174 = null, _rebanho174 = null, _vem174 = null, _naoDeu174 = null, _afasta174 = null, _lados174 = null, _deus174 = null;
// as poses: a palma do "vem"/"você" para o lado do alvo (FALA_PD/PE de 150), as palmas abertas para cima ("como assim?": CONCHA_B), a mão no peito (PEITO_B), o
//   braço que SEPARA (LONGE_D de 139 e o espelho LONGE_E165): a palma aberta, o cotovelo baixo, longe da cabeça (regras 3/132/173)
// o COPO D'ÁGUA de 159 (a água azul à vista na boca) nas mãos: pousado SOBRE a palma (a pega é o fundo dele, como o pão de 128), a cor do barro para a regra 55
const COPO_GRIP174 = COPO159_FUNDO, COR_COPO174 = '#d89a5a';
const altCopo174 = () => { const a = ptAdereco(COPO159, 45, 28), b = ptAdereco(COPO159, 45, 112), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z); return Math.abs(qa[1] - qb[1]) / 2; };
// o copo LEVADO por quem passa (21): na mão direita à frente do peito (v 520: regra 133), o cotovelo junto do corpo
const COPO_LEVA174 = { ...FALA_PD150 };   // (a palma do "você" de 150, aprovada: no corte para o 22 a mão continua no lugar, regra 81)

function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.material.color.set('#ffffff'); }
  for (const k in _pose) delete _pose[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => m.visible = false); _gi[tp] = 0; }
  FUMOS.forEach(m => m.visible = false); _fi = 0;
  ORBES.forEach(m => m.visible = false); _oi = 0; ORB_LEAD.visible = false;
  GOTAS.forEach(m => m.visible = false); _go = 0; _gotasReg = [];
  SEMS.forEach(m => m.visible = false); _si = 0; _sems = [];
  LUA.visible = false; MOLDURA.visible = false; CANGA.visible = false;
  for (const A of [CESTO_E, CESTO_H, PAO, ...MEIA, PAOZ]) A.m.visible = false; MIGALHAS.forEach(m => m.visible = false);
  ESTRELAS.forEach(m => m.visible = false); LAMPA.visible = false; ALQ.visible = false; CHAMA_L.visible = true;
  for (const m of [T_B, T_E, J_B, J_E]) m.visible = m.userData.ink.visible = false; _campo = null;
  for (const G of [JOIO_X, TRIGO_X, JOIO_X2, TRIGO_X2, FEIXE_T, FEIXE_J, ...CELEIRO_F, ...PILHA, ARV, ...PASS, PEDRA14]) G.visible = false;
  for (const G of [JOIO_X, TRIGO_X, JOIO_X2, TRIGO_X2]) { G.userData.e.scale.setScalar(1); G.userData.e.position.set(0, 0, 0); G.scale.set(1, 1, 1); }
  FOGO.visible = false; BROTO.visible = false; SACO14.m.visible = false; FERM.visible = false; JANELA.material.color.set('#ffcf70');
  scene.fog.near = 60; scene.fog.far = 260;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _parts = []; _falaErr = []; _fome = [];
  _porta = null; _transf = null; _abraco = null; _carinho = []; _toques = []; _dar = null; _eira = null; _fios = []; _aponta = null; _partida = null; for (const k in ESC) delete ESC[k];
  for (const k in _maos) delete _maos[k]; GLOWS.forEach(m => m.userData.dono = null);
  NUVENS.forEach(n => n.visible = true); CENARIO.forEach(c => c.g.visible = true); CANGA.visible = false; _juntas = {}; _chegadas = []; _perdao = null; _fora = true; _inteiros = []; _lava = null; _jatoMaos = null;
  CILS.forEach(C => C.set(0)); CILS.forEach(C => { if (C.poca) C.poca.visible = false; });
  _pega = null; _faces = []; _dirKey = null; _falam = []; _naoOk = null; _serio = false;
  _insert = false; _ombro = null; _segura = []; _canga = null; _cangaChave = false; _briga = null; _paoChave = false; CANGA_CEN.fixo = false; _colunaAberta = true;
  _aberto = false; _grupo = null; _conta = []; _devora = null; _olhar = null; _precisaMoldura = false; _origemDar = null;
  _aguas = []; _rioCorre = null; _consolo = null;
  _pares = []; _po = []; _estrelas = [];
  _alq = null; _lampa = null; _brilhoPeito = []; _maoPeito = null; _cesto = null; _acende = []; _entra = null; _suor = null;
  _fogo = false; _passaros = []; _inimigo = false; _nao = null; _maoGesto = null; _sai = null; _mult = null;
  // [108] os adereços próprios voltam ao estado de base em TODO quadro (render(t) puro no tempo: nada acumulado de quadros anteriores — regra 198)
  TEMP.visible = false; TIG.visible = false; PENA.visible = false; CHAMA2.visible = true; CHAMA2.scale.setScalar(1); BROTO2.scale.setScalar(1); PERG.visible = true; PERG.rotation.set(0, -Math.PI / 2, 0); PERG.position.set(ESCR.x - 0.12, ESCR_H + 0.004, ESCR.z - 0.2); pergaminho(1); RAIO.visible = false; _feixe = null; for (const tp in POOLS) POOLS[tp].forEach(m => { m.userData.feixe = false; m.material.color.set('#ffffff'); }); CIL_H.chega = undefined; CIL_H.G.children.forEach(m => { if (m.material.uniforms.desce) m.material.uniforms.desce.value = -99; if (m.material.uniforms.corB) m.material.uniforms.corB.value.set('#f2c060'); }); pedrasMurinho(t);
  _luzAtras = []; _ondas = []; _luzEmVolta = null; _vela = null; _murinho = null; _chuvaReg = []; _vencedor = null; _tigela = null; _escreve = null; _fechaRolo = null; _borda5 = []; _coisas = []; _levantaF = null;
  POOLS.p.forEach(m => { m.userData.luzDe = null; m.userData.ondaDe = null; });
  // [118] o broto: SECO antes do insert 11 e VERDE depois dele (a mesma escrivaninha nos planos de Paulo); o plano 11 anima o meio
  brotoVida(1);   /* [123] o broto do vasinho fica VERDE em todo o vídeo (não é o assunto aqui) */ _luzTodos = null; _brotoReg = null; _recebe = null; _raioAlvo = null; LAMPA2.visible = false; CHAMA2.visible = false;   // [123] SEM a lamparina da escrivaninha em todo o vídeo (fogo no quadro confunde com a luz de Deus)

  _pocaMede = false; PERG.scale.setScalar(1); { const mu = OBST.find(o => o.o === 'murinho'); if (mu) mu.m.visible = false; } PEDRAS_M.forEach(p => p.visible = false);   // [rev 1] o murinho (pilar solto no horizonte do 07) fora desta história
  if (_arvV) _arvV.forEach(m => m.visible = true);   // [rev 2] as árvores do vale voltam (o 16 esconde as que a borda cortaria)
  if (_rochV) _rochV.forEach(m => m.visible = true);
  POCA_H.scale.set(1.15, 0.75, 1);   // [rev 2] a escala de base da poça (o 17 a estreita)
  // [128] os adereços e marcas próprios voltam ao estado de base em TODO quadro (regra 198)
  PAO12.m.visible = false; _luzMente = null; _galera4 = false; _anda = null; _duvida = null; _paoReg = null; _oferta = null;
  // [133] os adereços e marcas próprios voltam ao estado de base em TODO quadro (regra 198)
  TABUAS.visible = false; PEDRA_T.visible = false; BOLSA.m.visible = false; TIG.userData.boca.material = BOCA_VAZIA; TIG.scale.setScalar(1); TIG.children[0].material.color.set(COR_TIG0); POOLS.p.forEach(m => { m.userData.tabuas = false; });
  _tabChave = null; _tabuas = null; _agua = null; _contra133 = null; _bolsaReg = null;
  // [137] os adereços e marcas próprios voltam ao estado de base em TODO quadro (regra 198)
  PORTA_C.visible = false; TRANCA.visible = false; VAO_133.forEach(m => m.visible = true);
  _tranca = null; _quieto = null; _cochicho = null; _luzPorta = null; _luzCasa = null; _afasta = null; _ora137 = null; _sol = null;
  // [139] os adereços e marcas próprios voltam ao estado de base em TODO quadro (regra 198)
  _agarra = null; _escolta = null; _apontaLonge = null; _rolo139 = null; _ajoelha = null; _levanta139 = null; _sai139 = null; _cobra = null; _nao139 = null;
  // [148] as marcas próprias voltam ao estado de base em TODO quadro (regra 198)
  _vai148 = null; _naoVai148 = null; _arrep148 = null; _luzReino = null; _cruzados = [];
  // [150] as marcas próprias voltam ao estado de base em TODO quadro (regra 198)
  _vira150 = null; _olha150 = null; _paraiso = null; _acolhe150 = null; _tu150 = null; _muda150 = null; _zomba150 = null;
  // [159] os adereços e marcas próprios voltam ao estado de base em TODO quadro (regra 198)
  ADER159.forEach(A => { A.m.visible = false; }); for (const k in MESA159) MESA159[k].G.visible = false; MESA_RG.visible = false;
  TENDAS.forEach(G => { G.visible = true; G.scale.setScalar(TENDA_ESC); });
  _cerco159 = null; _troca159 = null; _compara159 = null; _robusto159 = null; _vinho159 = false;
  // [165] os adereços e marcas próprios voltam ao estado de base em TODO quadro (regra 198)
  BALANCA165.m.visible = false; TIG165.visible = false; TIG165.scale.setScalar(1); TIG165.userData.parede.material.color.set(COR_TIG165_PAREDE); TIG165.userData.fundo.material.color.set(COR_TIG165_FUNDO); _tigela165 = null; _senta165 = null; _bal165 = null; _paz165 = null; _rej165 = null; _deus165 = null; _bemav165 = null; _sobe165 = null; _aponta165 = null;
  // [174] os adereços e marcas próprios voltam ao estado de base em TODO quadro (regra 198): o trono e o rebanho só nos SEUS planos; as tendas da Babilônia (159) NUNCA
  //   (a planície é o lugar das lembranças, sem cerco nenhum)
  TRONO174.visible = false; BICHOS174.forEach(a => { a.G.visible = false; }); TENDAS.forEach(G => { G.visible = false; }); CIDADE174.forEach(m => { m.visible = false; });
  _trono174 = null; _rebanho174 = null; _vem174 = null; _naoDeu174 = null; _afasta174 = null; _lados174 = null; _deus174 = null;
  let L;
  const amb = (a, b, k) => { L = ambiente(AMB[a], b ? AMB[b] : undefined, k); };
  const P_ = (k, x, z, p, y = 0) => pessoa(k, x, z, { e: 'serenoN', blink: B(t, SEED[k] || 3), look: 0, ...SOLTO_O, ...p, ...(ELENCO[k].cilios && p.e === 'serenoN' ? { e: 'alegre' } : {}) }, L, y);
  const fC = (a, b) => fala(t, a, b, 'falaCalmo', 'calmo');
  const fA = (a, b) => fala(t, a, b, 'falaAlegre', 'alegre');
  const fQ = (a, b) => fala(t, a, b, 'falaConfuso', 'confuso');
  const closeA = (Q, a, b, yaw0, yaw1, d0, d1, y = 1.3, fov = 34, dy = 0.05) => { const al = [Q[0], y, Q[1]]; camMove(t, a, b, pos(al, yaw0, d0, dy), pos(al, yaw1, d1, dy), al, al, fov); };
  const casaLuz = () => { glow(LAMP.x, LAMP.y + 0.05, -2.2, 0.55, 0.85); glow(LAMP.x, LAMP.y + 0.05, -2.2, 1.4, 0.25); };
  const grp = (LL, p = {}, base = {}, posFn = null) => grupo(LL, { luz: L, base: { e: 'serenoN', look: 0, ...base }, p, posFn });
  const olhaPara = (LL, x0) => Object.fromEntries(Object.keys(LL).map(k => [k, { look: clamp((x0 - LL[k][0]) * 0.4, -0.65, 0.65) }]));
  const parab = () => { MOLDURA.visible = true; };   // [regra 59] a parábola e a explicação em imagem: moldura dourada (a volta ao rosto de Jesus fica sem moldura)

  // ——— [108] ajudantes do quadro ———
  const ORA_B = { ...ikRamo(-1, 290, 540, -1), ...ikRamo(1, 310, 540, 1), ora: true };   // mãos postas ABAIXO da ponta da barba (W13 a ≥ 3% também nos planos abertos)
  const galera = (p = {}, base = {}) => { for (const k of ['vizinha', 'fiel', 'moco']) P_(k, ...RG[k], { e: 'serenoN', ...base, ...(p[k] || {}) }); _grupo = { nome: 'galera', ks: ['vizinha', 'fiel', 'moco'], n: 3, cabecas: true }; };
  // Paulo ESCREVENDO: a mão direita sobre a folha, em traços curtos (o alvo anda na folha; nada de letra: a folha fica em branco), a PENA na mão
  const escreveW = (tt, vel = 6) => PERG.localToWorld(V3(0.2 + 0.015 * Math.cos(tt * vel * 1.7), ESCREVE_Y, 0.05 * Math.sin(tt * vel)));   // [rev 1] no pergaminho de lado (eixo local x = para a câmera)
  const escrevePose = (tt, vel) => ({ ...SOLTO_O, ...maoNoB('paulo', 1, escreveW(tt, vel)) });
  const penaNaMao = () => { const Hm = maoW('paulo', 1), P = noRaio(Hm, cam.position.distanceTo(Hm) - 0.06); PENA.visible = true; PENA.position.copy(P); PENA.rotation.set(0, yawDe(PENA), -0.45); PENA.translateY(-0.06); PENA.updateMatrixWorld(true); segura('pena', 'paulo', 1, Hm, '#f2eee6'); _escreve = true; };
  const penaPousada = () => { PENA.visible = true; PENA.position.set(TINT.x, ESCR_H + 0.012, TINT.z); PENA.rotation.set(0, 0, -0.3); PENA.updateMatrixWorld(true); };   // [rev 1] em pé no tinteiro (deitada lia frigideira)
  const lamparina = (o = 1) => { if (!CHAMA2.visible) return; CHAMA2.quaternion.copy(cam.quaternion); CHAMA2.rotateZ(0.12 * Math.sin(t * 9)); CHAMA2.scale.y = CHAMA2.scale.x * (1 + 0.08 * Math.sin(t * 13)); CHAMA2.updateMatrixWorld(true);
    const F = chamaW2(); glow(F.x, F.y + 0.04, F.z - 0.32, 0.42, 0.75 * o); };   // o brilho atrás do vasinho (somado na frente, ele virava vidro)
  const ceuTemp = (x, k = 1, chuva = 1, y = 12) => tempestade(V3(x, y, -22), t, 0.9 * k, chuva);
  // [rev 1] o rolo FECHADO na mão direita, em pé (os rolos na vertical), um pouco à frente da mão; k = 0 deitado na mesa → 1 em pé na mão
  const pergNaMao = (k, P0 = null) => { const w = ROLO_D.position.x, qD = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -Math.PI / 2, 0)), qM = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V3(0, 0, 1), V3(1, 0, 0), V3(0, 1, 0)));
    const H = maoW('paulo', 1), Hf = noRaio(H, cam.position.distanceTo(H) - 0.06), A = P0 ? P0.clone().lerp(Hf, k) : Hf;   // sai do lugar do rolo na mesa e vai para a frente da mão
    PERG.quaternion.copy(qD).slerp(qM, k); PERG.updateMatrixWorld(true);
    const off = V3(w, 0.03, 0).applyQuaternion(PERG.quaternion); PERG.position.copy(A).sub(off); PERG.updateMatrixWorld(true); };
  const FALA_E = { ...SOLTO_O, ...ikBaixo(-1, 120, 560), concha: 'e' };   // Paulo fala com a palma ESQUERDA para cima (a escrivaninha fica do lado direito: nada atrás do tampo)
  poe('paulo', ...PQ);

  // ——— [118] ajudantes do quadro ———
  const povo = (p = {}, base = {}) => { for (const k of ['povo1', 'povo2']) P_(k, ...PV[k], { e: 'serenoN', ...base, ...(p[k] || {}) }); _grupo = { nome: 'povo', ks: ['povo1', 'povo2'], n: 2, cabecas: true }; };
  const todos = (p = {}, base = {}) => { for (const k of TODOS) P_(k, ...G5[k], { e: 'serenoN', ...base, ...(p[k] || {}) }); _grupo = { nome: 'todo mundo', ks: TODOS, n: TODOS.length, cabecas: true }; };
  // o FEIXE que desce (de 108, plano 18): desce de fora do quadro em 1 s, a POÇA pousa depois que ele chega e o HALO nasce quando a ponta passa o topo da cabeça
  const feixeSobre = (k, a, X, Z) => { const kd = ease(t, a, a + 1.0), kp = ease(t, a + 0.95, a + 1.35); feixeDesce(k, FEIXE_O, kd); if (_feixe) _feixe.tPoca = a + 1.4;
    POCA_H.position.set(X, 0.045, Z + 0.1); POCA_H.visible = kp > 0.01; POCA_H.material.opacity = 0.75 * kp;
    const u = _feixe ? clamp((topoCartao(k).y - _feixe.ponta) / 1.2, 0, 1) : 0, kh = u * u * (3 - 2 * u); brilha(k, 0.6 * kh); luzAtras(k, 0.6 * kh); };


  // ——— [123] ajudantes do quadro (só câmera, adereços e poses já aprovadas: nenhum recurso novo de desenho, regra 191) ———
  // a câmera dos closes de Paulo (as quatro de 118/108, aprovadas): A aberta (yaw 14 → 12, 6,4 m), B (−16 → −19, 5,0 m), C (−8 → −6, 4,45 m)
  const camA = (a, b) => closeA([PQ[0] + 0.15, PQ[1]], a, b, 14, 12, 6.4, 6.25, 1.1);
  const camB = (a, b) => closeA([PQ[0] + 0.15, PQ[1]], a, b, -16, -19, 5.0, 4.9, 1.15);
  const camE = (a, b) => { const al2 = [PQ[0] + 0.15, 1.2, PQ[1]]; camMove(t, a, b, pos(al2, 20, 3.75, 0.05), pos(al2, 18, 3.6, 0.05), al2, al2, 34); };   // a do 02 (de 118)
  const camC = (a, b) => closeA([PQ[0] + 0.15, PQ[1]], a, b, -8, -6, 4.45, 4.35, 1.15);
  // [123] nas paisagens abertas a névoa vai para LONGE: a névoa neutra sobre a terra/estrada ao longe fazia uma FRANJA CINZA colada ao céu no horizonte (ceu.mjs, regras 54/67)
  const semNevoa = () => { scene.fog.near = NEVOA[0]; scene.fog.far = NEVOA[1]; };
  const casa = () => { amb('paulo'); casaLuz(); };   // [123] SEM a lamparina da escrivaninha em todo o vídeo (fogo no quadro da luz de Deus confunde: lição dos revisores)
  const fechado = () => { pergaminho(0.18); pergNaMao(1); segura('rolo', 'paulo', 1, maoW('paulo', 1), '#e8d4a4'); };   // o rolo FECHADO na mão direita depois de "fecha" (plano 14); chamar DEPOIS do P_
  const PEITO_P = PEITO_B;   // a mão ESQUERDA deitada no peito, ABAIXO da ponta da barba (W13, regra 199)
  // as poses de Paulo de corpo: a mão esquerda no peito, a direita solta
  const peitoSolto = { ...SOLTO_O, armL: PEITO_P.armL, bendL: PEITO_P.bendL };
  // [rev 1] a PERGUNTA: a mão DIREITA (solta) abre a palma PARA CIMA para o lado, à altura do peito e acima do tampo (v < 490: regra 197), pelo vai() de SOLTO
  //   (o caminho aprovado de 108: o cotovelo baixo, nem W nem T); a esquerda fica no peito (o caminho do peito para fora subia o cotovelo: ombro em T)
  const FALA_Q = { ...SOLTO_O, ...ikBaixo(1, PALMA_Q[0], PALMA_Q[1]), concha: 'd' };
  const perguntaP = k => ({ ...vai(FALA_Q, k), armL: PEITO_P.armL, bendL: PEITO_P.bendL });
  const ROLO_POSE = SOLTO_O;   // [rev 2] o braço do rolo QUASE RETO para baixo, o rolo ao lado da coxa (o SEGURA_B fazia um "<" com o cotovelo para dentro)   // [rev 1] o rolo seguro MAIS BAIXO (a mão em v 650, o braço quase reto ao lado do corpo): com SEGURA_R (v 575) o braço fazia um "<" fechado
  const segRolo = { ...SOLTO_O, ...ROLO_POSE, armL: PEITO_P.armL, bendL: PEITO_P.bendL };   // [rev 1] a esquerda no peito, o rolo baixo ao lado (longe da mão no peito: sem "braços cruzados")   // a direita segura o rolo fechado (SEGURA_R, o fim do 21 de 118) e a esquerda SOLTA: com a esquerda no peito os antebraços se sobrepunham na tela e liam "braços cruzados"
  // [123] SEM a palma para cima nas perguntas: o caminho peito → palma passava pela cintura com o cotovelo para fora (regras 82/96) e a palma direta saía em T (176);
  //   as perguntas se leem no rosto (erguido, a fala) e na cabeça (vira, balança)
  // ——— [159] ajudantes do quadro (só câmera, adereços e poses já aprovadas: nenhum recurso novo de desenho, regra 191) ———
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');          // fala séria (129/133/137/139/148/150)
  const fA2 = (a, b) => fala(t, a, b, 'falaAlegre', 'alegre');     // fala alegre (regra 30: sorriso aberto)
  const fM = (a, b) => fala(t, a, b, 'falaMedo', 'medo');          // o medo de Aspenaz (os mesmos olhos do 'medo': regra 11; nada de grito)
  const umB = (P, k, sd) => { const A = vai(P, k), n = sd < 0 ? ['armL', 'bendL'] : ['armR', 'bendR']; return { [n[0]]: A[n[0]], [n[1]]: A[n[1]], ...(k > 0.85 && P.concha ? { concha: P.concha } : {}) }; };
  const peitoK = k => { const g = gesto({ ...PEITO159 }, k); return { armL: g.armL, bendL: g.bendL }; };   // a mão ESQUERDA deitada no peito, pelo caminho aprovado do gesto
  const oraK = k => ({ ...gesto(ORA_B, k), ...(k > 0.15 ? { ora: true } : {}) });
  const negaC = (a, b, amp = 11) => t >= a && t < b ? Math.sin((t - a) * 15) * amp * Math.sin(Math.PI * clamp((t - a) / (b - a))) : 0;
  const acenoC = (t0, a = 7, d = 0.45) => (t > t0 && t < t0 + d ? a * Math.sin(Math.PI * (t - t0) / d) : 0);
  const alE = (A, B, y = 1.0) => [(A[0] + B[0]) / 2, y, (A[1] + B[1]) / 2];
  const cm = (al, a, b, y0, y1, d0, d1, dy = 0.1, fov = 36) => camMove(t, a, b, pos(al, y0, d0, dy), pos(al, y1, d1, dy), al, al, fov);
  const um = (k, P, p = {}) => P_(k, P[0], P[1], { e: 'serenoN', look: 0, ...SOLTO_O, ...p });
  const fila = (L0, p = {}, base = {}) => { for (const k of Object.keys(L0)) um(k, L0[k], { ...base, ...(p[k] || {}) }); };
  const salao = () => { amb('salao'); _L159 = L; };   // (_L159: a luz dos adereços, para os casos de teste da bandeja)
  const fora = () => { amb('tarde'); semNevoa(); };
  // o adereço DESENHADO pousado: o pixel do fundo sobre o ponto W (o tampo)
  const pousa = (A, F, W) => ancora(A, F[0], F[1], W, L);
  // o adereço seguro com as DUAS mãos à frente do peito (o cesto de 081: cotovelos baixos, regra 133); C = o centro; devolve os braços
  const duasMaos = (k, A, PEGA, C, nome, cor) => { poeAdereco(A, C, L); const a = ptAdereco(A, ...PEGA[0]), b = ptAdereco(A, ...PEGA[1]);
    segura(nome, k, -1, a, cor); segura(nome, k, 1, b, cor); return { ...SOLTO_O, ...maoNo(k, -1, a), ...maoNo(k, 1, b) }; };
  // as mãos JUNTAS à frente do peito, no MESMO lugar das pegas do vaso (03 → 04: a pose não salta no corte, regra 81), sem o vaso
  const VASO_V = 468;   // o centro do vaso: as pegas (39 px abaixo do centro do desenho) caem em v ≈ 510, à frente do peito (regra 133)
  const PAO_BOCA = { ...SOLTO_O, ...ikBaixo(1, 360, 488) };   // o pão junto da boca (mastigar), abaixo do queixo
  // o pão pequeno na mão direita (paoMao de 047), registrado como SEGURO (regra 16)
  const paoSeguro = k => { const [u, v] = bracoPos(_pose[k].arms, 1).mao; segura('pão', k, 1, poseCartao(k, u, v), '#d89a4a'); };
  // a coluna de luz de Deus (só luz: as peças alongadas do feixe de 105/148, ATRÁS dos quatro, do chão até fora do quadro); kd = a frente que DESCE (1 = no chão)
  const COL31 = { c: [LN_C, 0.35], z: -1.0, faixas: [-0.9, 0, 0.9], larg: 1.5, n: 4, y0: 1.0, passo: 1.55, alto: 3.2, o: 0.26 };
  const colunaDeus = kd => { const ponta = lerp(8.5, -0.5, kd), ms = [];
    for (const dx of COL31.faixas) for (let i = 0; i < COL31.n; i++) { const yc = COL31.y0 + i * COL31.passo, v = clamp((yc + COL31.alto / 2 - ponta) / COL31.alto); if (v <= 0.01) continue;
      const m = glowT('p', COL31.c[0] + dx, yc, COL31.z, COL31.larg, COL31.o * v, COL31.alto); if (m) { m.userData.paraiso = true; m.userData.feixe = 'largo'; m.userData.luzDe = 'deus'; ms.push(m); } }
    glowSemChao(); return ms; };
  const CL = (o, k) => { contraluzDe(k, o * CL_F); glowSemChao(); glowSemTopo150(k); };   // o contraluz ATRÁS dos ombros (regra 128) de 150, nada sobre a cabeça

  // ——— [165] ajudantes do quadro (só câmera, adereços e poses já aprovadas: nenhum recurso novo de desenho, regra 191) ———
  const monte = () => { amb('tarde'); semNevoa(); };   // o céu azul e a luz quente de 150/159 (o mesmo em todos os planos: nenhum salto de céu, regras 15/23)
  const U165 = (k, P, p = {}, dy = 0) => P_(k, P[0], P[1], { e: 'serenoN', look: 0, ...SOLTO_O, ...p }, hM(P[0], P[1]) + dy);
  const A3 = (P, h = 1.0) => [P[0], hM(P[0], P[1]) + h, P[1]];
  const meio = (A, B, h = 1.0) => { const x = (A[0] + B[0]) / 2, z = (A[1] + B[1]) / 2; return [x, hM(x, z) + h, z]; };
  // o olhar para o alvo NA TELA (a câmera já posta): + = para a direita da tela
  const olhaT = (P, Q, a = 0.45) => { const p = proj(P[0], hM(P[0], P[1]) + 1, P[1])[0], q = proj(Q[0], hM(Q[0], Q[1]) + 1, Q[1])[0]; return q >= p ? a : -a; };
  const jesusSentado = (p = {}) => U165('jesus', JSE, { ajoelhado: 1, solas: true, ...p });
  // a coluna de luz de Deus (as peças alongadas do feixe de 105/148/159, ATRÁS de quem recebe, do chão até fora do quadro); kd = a frente que DESCE (1 = no chão)
  const colunaDeus165 = (cx, cz, kd, faixas = COL165.faixas) => { const ponta = lerp(8.5, -0.5, kd), ms = [];
    for (const dx of faixas) for (let i = 0; i < COL165.n; i++) { const yc = COL165.y0 + i * COL165.passo, v = clamp((yc + COL165.alto / 2 - ponta) / COL165.alto); if (v <= 0.01) continue;
      const R = camR(), m = glowT('p', cx + R.x * dx, yc, cz + R.z * dx, COL165.larg, COL165.o * v, COL165.alto); if (m) { m.userData.paraiso = true; m.userData.feixe = 'largo'; m.userData.luzDe = 'deus'; ms.push(m); } }
    glowSemChao(); return ms; };
  const poca = (x, z, k, sx = 8.0, sz = 2.6) => { if (k <= 0.01) return; POCA_H.position.set(x, 0.045, z); POCA_H.scale.set(sx, sz, 1); POCA_H.visible = true; POCA_H.material.opacity = 1.0 * k; };
  const balanca = (a, W) => { poeAdereco(BALANCA165, W, L, a.toFixed(1)); const M = MESA159.balanca; M.G.visible = true; _bal165 = { a, M, L }; };   // (L: a luz dos adereços, para os casos de teste re-posarem a balança)
  const balNaMesa = a => { const M = MESA159.balanca; balanca(a, V3(0, 0, 0)); ancora(BALANCA165, ...BAL_BASE, V3(M.x, M.h, M.z), L, a.toFixed(1)); };

  const peitoK165 = k => { const g = gesto({ ...PEITO165 }, k); return { armL: g.armL, bendL: g.bendL }; };   // a mão deitada no peito um pouco mais alta (M1 ≥ 2/3, com o rosto erguido)
  // o TOPO do morro (MORRO_M) mais perto de (x, z): o alvo de quem aponta "a terra" (14)
  const morroTopo165 = (x, z) => { let m = null, d = 1e9; for (const o of scene.children) if (o.material === MORRO_M) { const e = Math.hypot(o.position.x - x, o.position.z - z); if (e < d) { d = e; m = o; } }
    if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); return V3(m.position.x, m.position.y + m.geometry.boundingBox.max.y * m.scale.y, m.position.z); };
  const ladoDe = (P, Q) => olhaT(P, Q) > 0 ? 1 : -1;   // o lado da tela em que Q está, visto de P (+1 = direita)
  const palmaPara = (P, Q, k) => { const sd = ladoDe(P, Q); return umB(sd < 0 ? FALA_PE159 : FALA_PD159, k, sd); };


  // ——— [174] ajudantes do quadro (só câmera, adereços e poses já aprovadas: nenhum recurso novo de desenho de personagem, regra 191) ———
  const plan = () => { amb('tarde'); semNevoa(); };   // a PLANÍCIE das lembranças: o MESMO céu e a mesma luz do monte (nenhum salto de céu: regras 15/23/111)
  const U = (k, P, p = {}) => P_(k, P[0], P[1], { e: 'serenoN', look: 0, ...SOLTO_O, ...p });   // na planície (y = 0)
  const sh = (P, dx, dz = 0) => [P[0] + dx, P[1] + dz];
  const andaP = (A, B, T) => { const k = clamp((t - T[0]) / (T[1] - T[0])); return { P: [lerp(A[0], B[0], k), lerp(A[1], B[1], k)], anda: t > T[0] && t < T[1] }; };
  // o REI no trono: o cartão de Jesus com a coroa, os pés no pedestal, SENTADO (sd 1) rente à frente do assento; o trono à vista (TR)
  const rei = (p = {}, sd = 1) => { TRONO174.visible = true; U165('jesus', REI_P, { e: 'serenoN', look: 0, sentado: sd, ...p }, THR_PED); _trono174 = { k: 'jesus' }; };
  const reiA = (y = 0.85) => [REI_P[0], y, REI_P[1]];
  // [rev 1 · regra 196] nos planos das NAÇÕES (04/05b) a câmera inclinada deixa o trono e o Rei ACIMA da borda de cima: ele é posto no lugar (o mesmo de sempre) e, só se
  //   a caixa projetada INTEIRA do trono e do cartão dele cai fora do quadro (nada dele se desenha), sai da lista dos visíveis; se qualquer pedaço entrar no quadro, ele
  //   fica e a A1/S196 confere (de frente e de longe lê em pé = ERRO)
  const foraQ = o => { const c = caixaTela([o]); return !c || c.atras || c.y0 > 1 || c.y1 < -1 || c.x0 > 1 || c.x1 < -1; };
  const reiFora = (p = {}) => { rei(p); if (foraQ(TRONO174) && foraQ(cards.jesus.m)) { cards.jesus.m.visible = false; TRONO174.visible = false; _trono174 = null; } };
  // as nações nos lugares de cada plano
  const DIR_FIM = Object.fromEntries(DIR174.map(k => [k, sh(PAR174[k], -VEM_D)]));      // os benditos depois do "vinde" (08): mais perto do Rei
  const ESQ_FIM = Object.fromEntries(ESQ174.map(k => [k, sh(PAR174[k], -AFASTA_D)]));   // os da esquerda depois do "se afastem" (19): mais longe dele
  const olhaRei = P => olhaT(P, REI_P, 0.45);
  // a palma do "você"/"vem" para o lado do alvo na tela (FALA_PD/PE de 150), k = 0 → 1
  const palmaLado = (sd, k) => umB(sd < 0 ? FALA_PE159 : FALA_PD159, k, sd);
  // o braço do Rei que SEPARA: a palma direita aberta para a DIREITA (LONGE_D de 139) e a mão esquerda BAIXA, para fora e para a esquerda (sem palma para cima)
  const SEPARA_E = { ...SOLTO_O, ...ikBaixo(-1, 70, 640) };
  // o REBANHO no quadro (06): cada bicho na sua fileira; as ovelhas de perfil para a DIREITA, os bodes de perfil para a ESQUERDA
  const rebanho = () => { const ko = clamp((t - OV06_T[0]) / (OV06_T[1] - OV06_T[0])), kb = clamp((t - BD06_T[0]) / (BD06_T[1] - BD06_T[0])), out = [];
    for (const [id, x0, x1, z] of REB06) { const ov = id[0] === 'o', a = ov ? OVELHAS174[+id[1]] : BODES174[+id[1]], k = ov ? ko : kb, T = ov ? OV06_T : BD06_T, anda = t > T[0] && t < T[1];
      const [x, zw] = reb06W(lerp(x0, x1, k), z);   // [rev 1] no referencial da câmera 3/4 do 06 (p_pos174: reb06W); de perfil para ela (+ REB_YAW)
      bicho174(a, x, zw, (ov ? 0 : Math.PI) + REB_YAW * Math.PI / 180, t, { s: REB_S, walk: anda ? t * 7 + x0 * 3 : undefined, cab: anda ? 0 : 0.35 });
      out.push({ a, ov, x0: MTX + x0, x1: MTX + x1, z }); }
    return out; };
  // o VELHO ajoelhado com a TIGELA VAZIA (o 09 de 165, aprovado: câmera alta ≥ 35°, as solas à vista, as duas mãos nas laterais da tigela, a cabeça baixa olhando dentro)
  const tigelaVazia = kq => { const B = LEM.povo1;
    U('povo1', B, { e: 'tristeBaixo', tk: kq, look: 0, queixo: kq, segura: true, ajoelhado: 1, solas: true, ...MAOS_TIG09 }); _ajoelha = { k: 'povo1' };
    const A = maoW('povo1', -1), Bm = maoW('povo1', 1), M = A.clone().lerp(Bm, 0.5), C = cam.position, dM = C.distanceTo(M), P = M.clone().addScaledVector(C.clone().sub(M).normalize(), TIG09_RAIO),
      sc = A.distanceTo(Bm) / 2 * (dM - TIG09_RAIO) / dM / TIG165_R;
    TIG165.visible = true; TIG165.scale.setScalar(sc); TIG165.position.copy(P); TIG165.rotation.set(0, yawDe(TIG165), 0); TIG165.rotateX(lerp(...TIG09_INC, kq));
    TIG165.position.sub(V3(0, TIG165_Y * sc, 0).applyQuaternion(TIG165.quaternion)); TIG165.updateMatrixWorld(true);
    const X = V3(1, 0, 0).applyQuaternion(TIG165.quaternion).multiplyScalar(TIG165_R * sc), G1 = P.clone().add(X), G2 = P.clone().sub(X), [GA, GB] = G1.distanceTo(A) < G2.distanceTo(A) ? [G1, G2] : [G2, G1];
    segura('tigela de madeira', 'povo1', -1, GA, COR_TIG165); segura('tigela de madeira', 'povo1', 1, GB, COR_TIG165);
    _obj = ['a tigela', [TIG165]]; _objMin = TG_ALT; _tigela165 = { k: 'povo1' }; };
  const lemFixa = (C, dy0, d, fov = 36, y = 1.05, dyaw = 0) => { const al = [C[0], y, C[1]]; camAt(pos(al, LEM_Y + dyaw, d, dy0), al, fov); };   // [174] a câmera PARADA dos planos com partida/chegada (regras 10/38/149)
  const lemCam = (C, a, b, dy0, d0, d1, fov = 36, y = 1.05, dyaw = 0) => { const al = [C[0], y, C[1]]; camMove(t, a, b, pos(al, LEM_Y + dyaw, d0, dy0), pos(al, LEM_Y + dyaw - 2, d1, dy0), al, al, fov); };

  // ENQUADRA: a câmera (ângulo yaw, altura dy acima do alvo, fov) que põe TODOS os pontos (as posições de cada um no começo e no fim do plano) dentro do quadro com a
  //   margem m de cada lado (o meio-cartão de 0,45 m incluído); devolve [posição, alvo] — a câmera é FIXA no plano (a mesma conta em todo quadro: função pura de t)
  const enquadra = (pts, yaw, dy, fov, m = 0.1, yAl = 1.0, hw = 0.45) => { const a = yaw * Math.PI / 180, R = [Math.cos(a), -Math.sin(a)], F = [-Math.sin(a), -Math.cos(a)],
      th = Math.tan(fov * Math.PI / 360) * 0.5625 * (1 - m), ls = pts.map(P => P[0] * R[0] + P[1] * R[1]), c = (Math.min(...ls) + Math.max(...ls)) / 2,
      cx = pts.reduce((s, P) => s + P[0], 0) / pts.length, cz = pts.reduce((s, P) => s + P[1], 0) / pts.length, fc = cx * F[0] + cz * F[1];
    let d = 0; pts.forEach((P, i) => { const f = P[0] * F[0] + P[1] * F[1] - fc; d = Math.max(d, (Math.abs(ls[i] - c) + hw) / th - f); });
    const fl = fc, X = c * R[0] + fl * F[0], Z = c * R[1] + fl * F[1], al = [X, yAl, Z]; return [pos(al, yaw, d, dy), al]; };
  const camEnq = (pts, yaw, dy, fov, m, yAl) => { const [p, al] = enquadra(pts, yaw, dy, fov, m, yAl); camAt(p, al, fov); };

  if (t < 2.60) {
    // ——— 01 · "o filho do homem tá ali, chegando em glória,": o TOPO do monte, câmera FIXA e um pouco alta (o horizonte acima da cabeça: atrás do contraluz só o capim);
    //      o REI (Jesus com a coroa) chega ANDANDO da esquerda para a direita (≥ 1/3 da largura: regras 10/38); a GLÓRIA é a luz suave ATRÁS dos ombros (o contraluz de
    //      150: nada sobre a cabeça, nada de disco, sol ou auréola) ———
    _cena = '01 chegando'; _foco = ['jesus']; _alt = 0.30; _fora = true;
    monte(); { const al = [(CHEGA01[0][0] + CHEGA01[1][0]) / 2, 0.95, CHEGA01[0][1]]; camAt(pos(al, 0, 7.0, 1.65), al, 36); }
    const w = andaP(CHEGA01[0], CHEGA01[1], CHEGA01_T);
    U165('jesus', w.P, { look: 0.3, ...(w.anda ? passo(t, 6.5) : {}) });
    _partida = { jesus: proj(w.P[0], 1.0, w.P[1])[0] };
    CL(0.55, 'jesus');
  } else if (t < 4.45) {
    // ——— 02 · "com os anjos todos junto,": o Rei parado, os DOIS ANJOS de luz (sem rosto, sem orelhas, as asas de PENA batendo devagar: regras 20/79) um passo atrás,
    //      um de cada lado ———
    _cena = '02 anjos'; _foco = ['jesus', 'anjo1', 'anjo2']; _alt = 0.25; _fora = true;
    monte(); { const al = [ANJ02.jesus[0], 0.95, 1.0]; cm(al, 2.60, 4.45, -4, -2, 8.1, 7.9, 2.4, 40); }   // [174] dy 2,4: as asas de luz dos anjos menos contra o céu (o branco estourado colado ao céu, ceu.mjs)
    U165('jesus', ANJ02.jesus, { look: 0.0 });
    CL(0.55, 'jesus');
    for (const [k, f] of [['anjo1', 0], ['anjo2', 1.7]]) { P_(k, ANJ02[k][0], ANJ02[k][1], { ...SOLTO_O, semOrelhas: true }); asas(k, t, { aberta: 0.2, fase: f, vel: 5, amp: 6 }); glowPeito(k, 0.22, 1.0, 560); }
    _grupo = { nome: 'os anjos', ks: ['anjo1', 'anjo2'], n: 2, cabecas: true };
  } else if (t < 7.05) {
    // ——— 03 · "e agora ele senta no trono como rei.": o TRONO de ouro no topo, câmera ALTA a três quartos (regras 1/57/196: o assento e os dois braços dele à vista);
    //      o Rei de pé diante do assento SENTA em 0,45 s na palavra "senta" (5,55: regra 2) ———
    _cena = '03 senta'; _foco = ['jesus']; _alt = 0.30; _fora = true;
    monte(); { const al = reiA(0.95); cm(al, 4.45, 7.05, CAM174['03'].y0, CAM174['03'].y1, 4.2, 4.1, CAM174['03'].dy, 36); }   // [rev 1 · regra 196] em 3/4 (≥ 45°) e do alto (≥ 35° sobre o ombro)
    const ks = ease(t, ...SENTA03);
    rei({ look: 0.1 }, ks); _trono174 = { k: 'jesus', a: SENTA03[0], b: SENTA03[1] };
  } else if (t < 9.45) {
    // ——— 04 · "do nada junta todas as nações": o topo visto do alto, câmera FIXA; o Rei no trono lá atrás e as NAÇÕES (quatro pessoas de todo tipo) chegam de trás e
    //      dos lados e se JUNTAM numa fila diante dele ("junta" 7,96), olhando para ele ———
    _cena = '04 junta'; _foco = ['colega', 'fiel']; _alt = 0.25; _fora = true;
    monte(); camAt(CAM04_174.p, CAM04_174.al, CAM04_174.fov);   // [rev 1 · regra 196] a câmera inclinada: o trono e o Rei (de frente, de longe) ACIMA do quadro; as nações ≥ 25% (regra 7)
    reiFora({ look: 0 });
    const k = clamp((t - VEM04_T[0]) / (VEM04_T[1] - VEM04_T[0])), anda = t > VEM04_T[0] && t < VEM04_T[1];
    for (const nm of NACOES174) { const A = VEM04[nm], B = JUNTA174[nm], P = [lerp(A[0], B[0], k), lerp(A[1], B[1], k)];
      U165(nm, P, { look: olhaRei(P), ...(anda ? passo(t + nm.length * 0.37, 6.5) : {}) }); }
    _grupo = { nome: 'todas as nações', ks: [...NACOES174], n: 4, cabecas: true };
  } else if (t < 11.60) {
    // ——— 05a · "na frente dele, e ele começa a separar": o Rei de perto e do alto, olhando as nações (à frente); em "separar" (11,04) a palma DIREITA se abre para a
    //      direita da tela e a mão esquerda desce para fora, para a esquerda — o gesto de dividir (os cotovelos baixos: regras 3/132/173) ———
    _cena = '05a separar'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    monte(); { const al = reiA(0.85); cm(al, 9.45, 11.60, CAM174['05a'].y0, CAM174['05a'].y1, 2.9, 2.8, CAM174['05a'].dy, 36); }   // [rev 1 · regra 196] 3/4 e do alto
    const kd = ease(t, ...SEPARA05.d), ke = ease(t, ...SEPARA05.e);
    rei({ e: 'serenoN', look: 0, ...umB(LONGE_D, kd, 1), ...umB(SEPARA_E, ke, -1) });
  } else if (t < 13.15) {
    // ——— 05b · "geral, bem na vibe pastor:": do alto, câmera FIXA; as nações SE SEPARAM: os da direita andam para a direita da tela, os da esquerda para a esquerda,
    //      abrindo o meio diante do Rei (os braços dele baixam devagar) ———
    _cena = '05b separa'; _foco = ['colega', 'fiel']; _alt = 0.25; _fora = true;
    monte(); camAt(CAM05B_174.p, CAM05B_174.al, CAM05B_174.fov);   // [rev 1 · regra 196] inclinada: o trono e o Rei ACIMA do quadro
    const kb = ease(t, 11.9, 12.9);
    reiFora({ look: 0, ...angMix({ ...SOLTO_O, ...umB(LONGE_D, 1, 1), ...umB(SEPARA_E, 1, -1) }, SOLTO_O, kb), ...(kb < 0.3 ? { concha: 'd' } : {}) });
    const k = clamp((t - ABRE05_T[0]) / (ABRE05_T[1] - ABRE05_T[0])), anda = t > ABRE05_T[0] && t < ABRE05_T[1];
    _partida = {};
    for (const nm of NACOES174) { const A = JUNTA174[nm], B = LADO174[nm], P = [lerp(A[0], B[0], k), lerp(A[1], B[1], k)];
      U165(nm, P, { look: anda ? (B[0] > A[0] ? 0.45 : -0.45) : olhaRei(P), ...(anda ? passo(t + nm.length * 0.37, 6.5) : {}) }); }
    _grupo = { nome: 'as nações', ks: [...NACOES174], n: 4, cabecas: true };
  } else if (t < 15.70) {
    // ——— 06 · "ovelhas pra direita, bodes pra esquerda.": o Rei no trono e, aos pés dele, o REBANHO misturado; câmera FIXA e alta; em "ovelhas" (13,44) a palma direita
    //      do Rei se abre para a direita e as OVELHAS andam de perfil para a DIREITA; em "bodes" (14,56) a palma esquerda para a esquerda e os BODES (chifres, barbicha,
    //      pelo liso e claro) andam de perfil para a ESQUERDA: o rebanho fica separado ———
    _cena = '06 rebanho'; _foco = ['jesus']; _alt = 0.25; _fora = true;
    monte(); { const a = REB_YAW * Math.PI / 180, al = [REI_P[0] + CAM06.fa * REB_FT[0], CAM06.ya, REI_P[1] + CAM06.fa * REB_FT[1]];   // [rev 1 · regra 196] FIXA, em 3/4 (REB_YAW) e do alto
      camAt([REI_P[0] + CAM06.d * Math.sin(a), CAM06.y, REI_P[1] + CAM06.d * Math.cos(a)], al, CAM06.fov); }
    const k1 = ease(t, 13.35, 13.75) * (1 - ease(t, 14.3, 14.6)), k2 = ease(t, 14.45, 14.85) * (1 - ease(t, 15.15, 15.55));
    rei({ look: 0.45 * k1 - 0.45 * k2, ...palmaLado(1, k1), ...palmaLado(-1, k2) });
    const R = rebanho();
    _rebanho174 = { R, ov: OV06_T, bd: BD06_T, pal: { ov: 13.44, bd: 14.56 } };
    _obj = ['o rebanho', R.map(r => r.a.G)]; _objMin = 0.08;
  } else if (t < 17.95) {
    // ——— 07 · "aí ele olha pro lado direito e manda:": o Rei de perto; a cabeça e as pupilas viram para a DIREITA ("olha" 16,40: regra 131) e a palma se abre para lá
    //      ("manda" 17,76) ———
    _cena = '07 olha direita'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    monte(); { const al = reiA(0.85); cm(al, 15.70, 17.95, CAM174['07'].y0, CAM174['07'].y1, 2.8, 2.7, CAM174['07'].dy, 36); }   // [rev 1 · regra 196] 3/4 pela esquerda (o trono virado para a direita da tela, para onde ele olha)
    const ko = ease(t, 16.35, 16.85), kp = ease(t, 17.4, 17.85);
    rei({ e: 'serenoN', look: lerp(0, 0.5, ko), cabeca: lerp(0, 4, ko), ...palmaLado(1, kp) });
    _olha150 = { k: 'jesus', a: 16.35, b: 16.9, dir: 1 };
  } else if (t < 20.45) {
    // ——— 08 · "'vinde, benditos… herdem o reino',": os da DIREITA (os benditos); em "vinde" (18,13) dão um passo para o Rei (à esquerda da tela) e sorriem; em "herdem o
    //      reino" a COLUNA de luz desce de fora do quadro ATRÁS deles até o chão, a poça pousa e eles ERGUEM o rosto (o Reino só como luz: nenhuma figura) ———
    _cena = '08 benditos'; _foco = [...DIR174]; _alt = 0.25; _fora = true;
    monte(); camEnq([PAR174.fiel, PAR174.vizinha, DIR_FIM.fiel, DIR_FIM.vizinha], -12, 1.8, 36, 0.12);   // [174] a câmera do lado de DENTRO (yaw −): o Rei fica FORA do quadro à ESQUERDA, o lado dele nos planos gerais (regras 104/187)
    const kv = clamp((t - VEM08[0]) / (VEM08[1] - VEM08[0])), anda = t > VEM08[0] && t < VEM08[1], kd = ease(t, ...LUZ08), ke = ease(t, ...ERGUE08);
    for (const nm of DIR174) { const P = [PAR174[nm][0] - VEM_D * kv, PAR174[nm][1]];
      U165(nm, P, { e: t < 18.45 ? 'serenoN' : 'alegre', look: -0.45, ergue: 0.14 * ke, ...(anda ? passo(t + nm.length * 0.37, 6.5) : {}) }); }
    // [174] "herdem o Reino": a luz CRESCE atrás dos ombros dos dois (o contraluz aprovado de 150, o mesmo do 16) e eles erguem o rosto, alegres — só luz, nenhuma figura
    //   (a coluna de 165 aqui enchia o quadro: 141 de brilho, nenhum plano vizinho a menos de 30, regra 15; a coluna fica para o "vida eterna" do 28, onde eles ENTRAM nela)
    for (const nm of DIR174) CL(0.7 * kd, nm); if (kd >= 0.999) _luzMente = { ks: [...DIR174] };
    _vem174 = { ks: [...DIR174], a: VEM08[0], b: VEM08[1], dir: -1 };
    _grupo = { nome: 'os benditos', ks: [...DIR174], n: 2, cabecas: true };
  } else if (t < 22.45) {
    // ——— 09 · "e solta a lista sem rodeio:": o Rei de perto, de 3/4 (o trono de través, virado para os da direita: regra 196); FALA (sério, sem sorrir: E9) com a palma aberta para os
    //      da direita ———
    _cena = '09 lista'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    monte(); { const al = reiA(0.85); cm(al, 20.45, 22.45, CAM174['09'].y0, CAM174['09'].y1, 2.8, 2.75, CAM174['09'].dy, 36); }   // [rev 1 · regra 196]
    const kp = ease(t, 20.9, 21.35);
    rei({ e: t < 21.0 ? 'serenoN' : fN(21.0, 22.28), look: 0.3, cabeca: 2, ...palmaLado(1, kp) });
  } else if (t < 24.66) {
    // ——— 10 · "'tive fome e vocês me deram de comer,": a LEMBRANÇA, na planície: o FIEL dá o PÃO ao VELHO (a entrega aprovada de 128/165: as mãos se encontram, o pão troca
    //      de dono em "deram" 23,92); o velho, com fome (triste), recebe e sorri ———
    _cena = '10 comer'; _foco = ['fiel', 'povo1']; _alt = 0.30; _fora = true;
    plan(); lemCam(C10, 22.45, 24.66, 0.35, 6.3, 6.25);
    const A = LEM.fiel, B = LEM.povo1;
    poe('fiel', ...A); poe('povo1', ...B);
    const sa = ladoDe(A, B), sb = -sa, M = V3(C10[0], (1000 - 548) * 0.002, C10[1]);
    const E = entregaPao(t, 'fiel', sa, 'povo1', sb, M, PAO_T0_174, PAO_TP_174);
    U('fiel', A, { e: 'alegre', look: 0.35 * sa, ...E.a, segura: t < PAO_TP_174 });
    const kL = ease(t, PAO_TP_174 + 0.25, PAO_TP_174 + 0.75), G2 = GUARDA2(), mL = angMix(SOLTO_O, G2, kL), kR = ease(t, PAO_T0_174 + 0.1, PAO_T0_174 + 0.5);
    U('povo1', B, { e: t < 24.05 ? 'sad' : t < 24.3 ? 'serenoN' : 'alegre', look: 0.35 * sb, ...E.b, ...(t < PAO_TP_174 && kR < 0.8 ? { concha: false } : {}), armL: mL.armL, bendL: mL.bendL, ...(kL > 0.5 ? { concha: 'd' } : {}), segura: t >= PAO_TP_174 });
    const dono = poePao(t, 'fiel', sa, 'povo1', sb, PAO_TP_174, L);
    if (t >= PAO_T0_174 && t < PAO_TP_174 + 0.3) { const offB = PAO12.m.position.clone().sub(ptAdereco(PAO12, ...PAO12_GRIP)); _dar = { nome: 'pão', obj: PAO12.m, destino: naFrente(M, ['fiel', 'povo1']).add(offB), palavra: PAO_TP_174, desde: PAO_T0_174 + 0.05, dono, recebe: 'povo1', alt: altPao }; }
    _paoReg = { dono }; _borda5.push(['o pão', [PAO12.m]]);
    _grupo = { nome: 'o pão', ks: ['fiel', 'povo1'], n: 2, cabecas: true };
  } else if (t < 26.46) {
    // ——— 11 · "sede e me deram de beber,": a LEMBRANÇA: a VIZINHA dá o COPO D'ÁGUA (o de 159, a água azul à vista na boca) ao HOMEM com sede (a entrega de 133: o copo
    //      troca de dono em "deram" 25,60); ele recebe e sorri ———
    _cena = '11 beber'; _foco = ['vizinha', 'homem']; _alt = 0.30; _fora = true;
    plan(); lemCam(C11, 24.66, 26.46, 0.35, 6.3, 6.25);
    const A = LEM.vizinha, B = LEM.homem;
    poe('vizinha', ...A); poe('homem', ...B);
    const sa = ladoDe(A, B), sb = -sa, M = V3(C11[0], (1000 - 548) * 0.002, C11[1]);
    const E = entrega133(t, 'vizinha', sa, 'homem', sb, M, COPO_T0_174, COPO_TP_174);
    U('vizinha', A, { e: 'alegre', look: 0.35 * sa, ...E.a, segura: t < COPO_TP_174 });
    U('homem', B, { e: t < 25.85 ? 'sad' : t < 26.1 ? 'serenoN' : 'alegre', look: 0.35 * sb, ...E.b, segura: t >= COPO_TP_174 });
    const dono = poeObj(COPO159, COPO_GRIP174, 'copo d\'água', COR_COPO174, t, 'vizinha', sa, 'homem', sb, COPO_TP_174, L);
    if (t >= COPO_T0_174 && t < COPO_TP_174 + 0.3) { const offB = COPO159.m.position.clone().sub(ptAdereco(COPO159, ...COPO_GRIP174)); _dar = { nome: 'copo', obj: COPO159.m, destino: naFrente(M, ['vizinha', 'homem']).add(offB), palavra: COPO_TP_174, desde: COPO_T0_174 + 0.05, dono, recebe: 'homem', alt: altCopo174 }; }
    _borda5.push(['o copo', [COPO159.m]]);
    _grupo = { nome: 'o copo', ks: ['vizinha', 'homem'], n: 2, cabecas: true };
  } else if (t < 29.05) {
    // ——— 12 · "eu era forasteiro e vocês me acolheram…": a LEMBRANÇA: o VIAJANTE (o capuz de estrada) chega andando, cansado; o VIZINHO o recebe com a palma aberta para
    //      ele ("vocês" 27,84, o "você" de 150) e sorri; em "acolheram" (28,32) o viajante sorri também ———
    _cena = '12 acolheram'; _foco = ['jovem2', 'vizinho']; _alt = 0.30; _fora = true;
    plan(); lemFixa(lemR(C12, -0.525), 0.35, 8.25);
    const w = andaP(VIAJA12[0], VIAJA12[1], VIAJA12_T), ka = ease(t, ...ACOLHE12), sv = ladoDe(LEM.vizinho, VIAJA12[1]);
    U('jovem2', w.P, { e: t < SORRI12 ? 'sad' : 'alegre', look: 0.4, ...(w.anda ? passo(t, 6.2) : {}) });
    U('vizinho', LEM.vizinho, { e: 'alegre', look: 0.4 * sv, ...palmaLado(sv, ka) });
    _partida = { jovem2: proj(w.P[0], 1.0, w.P[1])[0] };
    if (t >= ACOLHE12[1]) _tu150 = { k: 'vizinho', alvo: 'jovem2', sd: sv, desde: ACOLHE12[1] };
    _grupo = { nome: 'o viajante e quem acolhe', ks: ['jovem2', 'vizinho'], n: 2, cabecas: true };
  } else if (t < 32.0) {
    // ——— 13 · "e os justos ficam meio sem entender e perguntam:": de volta ao monte, os da DIREITA (os benditos); em "sem entender" (30,48) o rosto PERPLEXO (sem raiva) e
    //      em "perguntam" (31,28) a palma aberta para o Rei ("como assim?") ———
    _cena = '13 justos'; _foco = [...DIR174]; _alt = 0.30; _fora = true;
    monte(); camEnq([DIR_FIM.fiel, DIR_FIM.vizinha], -24, 1.6, 36, 0.16);   // [174] do lado de DENTRO: o Rei fora do quadro à esquerda
    const kp = ease(t, ...PALMAS13);
    for (const nm of DIR174) { const sd = ladoDe(DIR_FIM[nm], REI_P); U165(nm, DIR_FIM[nm], { e: t < PERPLEXO13 ? 'serenoN' : 'perplexo', look: 0.45 * sd, ...palmaLado(sd, kp) }); }
    _grupo = { nome: 'os justos', ks: [...DIR174], n: 2, cabecas: true };
  } else if (t < 34.55) {
    // ——— 14 · "'senhor, quando foi que a gente te viu assim?',": o FIEL de perto pergunta, perplexo (a fala perplexa de 133), a palma aberta para o Rei (à esquerda) ———
    _cena = '14 quando'; _foco = ['fiel']; _alt = 0.40; _fora = true;
    monte(); { const al = A3(DIR_FIM.fiel, 1.15); cm(al, 32.0, 34.55, -34, -30, 3.6, 3.5, 0.3, 36); }
    const sd = ladoDe(DIR_FIM.fiel, REI_P);
    U165('fiel', DIR_FIM.fiel, { e: fala(t, 32.16, 34.36, 'falaPerplexo', 'perplexo'), look: 0.45 * sd, ...palmaLado(sd, 1) });
  } else if (t < 37.20) {
    // ——— 15 · "e ele: 'toda vez que vocês fizeram isso": o Rei de perto, sereno; FALA com a palma aberta para os da direita ———
    _cena = '15 toda vez'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    monte(); { const al = reiA(0.85); cm(al, 34.55, 37.20, CAM174['15'].y0, CAM174['15'].y1, 2.8, 2.7, CAM174['15'].dy, 36); }   // [rev 1 · regra 196]
    const kp = ease(t, 35.0, 35.45);
    rei({ e: t < 35.48 ? 'serenoN' : fN(35.48, 37.1), look: 0.35, cabeca: 2, ...palmaLado(1, kp) });
  } else if (t < 39.12) {
    // ——— 16 · "a um dos menores dos meus irmãos,": o VELHO da lembrança, de perto, de mãos soltas (o pão só existe no 10: não há pão neste plano, nem no 17/18); em "meus irmãos" (38,36) a luz CRESCE atrás dele (o contraluz de
    //      150, atrás dos ombros) e ele ergue o rosto, sereno: o pequenino é irmão do Rei ———
    _cena = '16 menores'; _foco = ['povo1']; _alt = 0.40; _fora = true;
    plan(); lemCam(LEM.povo1, 37.20, 39.12, 0.45, 3.7, 3.6, 36, 1.15, -10);
    const kl = ease(t, ...LUZ16_174);
    // [174] depois do pão (o 10): as mãos soltas, sereno e alegre, SEM pão (o pão só existe no 10; com ele na mão a borda cortava o contraluz: GLOW COM BORDA DURA,
    //   regra 140). [rev 1] No 17 o Rei não tem pão: a palma dele sobe VAZIA, em concha ("a mim": ele recebe)
    U('povo1', LEM.povo1, { e: 'alegre', look: 0, ergue: 0.12 * kl });
    CL(0.15 + 0.55 * kl, 'povo1'); _muda150 = { k: 'povo1', a: LUZ16_174[0], b: LUZ16_174[1] }; if (kl >= 0.999) _luzMente = { ks: ['povo1'] };
  } else if (t < 40.20) {
    // ——— 17 · "fizeram a mim".": o Rei de perto, olhando PARA NÓS, sereno; antes de "mim" (39,68) a palma direita sobe ABERTA, em concha, diante do peito (abaixo da
    //      barba: regra 199): o que fizeram ao pequenino ele RECEBE. [rev 1] sem pão (o pão na mão desde o 1º quadro e levado ao 18 lia "nega o pão") ———
    _cena = '17 a mim'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    monte(); { const al = reiA(0.85); cm(al, 39.12, 40.20, CAM174['17'].y0, CAM174['17'].y1, 2.8, 2.75, CAM174['17'].dy, 36); }   // [rev 1 · regra 196]
    // [rev 1] a CONCHA aprovada de 165 (a mesma palma do 26), pelo caminho do angMix (regra 5), sem pão
    const kq = ease(t, ...PEITO17_174);
    rei({ e: 'serenoN', look: 0, ...angMix(SOLTO_O, CONCHA165, kq), ...(kq > 0.85 ? { concha: 'd' } : {}) });
  } else if (t < 43.15) {
    // ——— 18 · "aí ele vira pro lado esquerdo e a conversa pesa:": o Rei mais de longe e de outro lado; a cabeça e as pupilas viram para a ESQUERDA
    //      ("vira" 40,88) e o rosto fica TRISTE ("pesa": tristeza, nunca raiva) ———
    _cena = '18 vira esquerda'; _foco = ['jesus']; _alt = 0.30; _fora = true;
    monte(); { const al = reiA(0.8); cm(al, 40.20, 43.15, CAM174['18'].y0, CAM174['18'].y1, 4.3, 4.2, CAM174['18'].dy, 36); }   // [rev 1 · regra 196] 3/4 pelo outro lado (o trono virado para a esquerda da tela, para onde ele vira)
    const kv = ease(t, ...VIRA18);
    const kb = ease(t, ...BAIXA18_174);   // [rev 1] começa com a concha VAZIA do fim do 17 (regra 81) e ela desce ANTES de "vira": nenhum pão, ele vira de mãos soltas
    rei({ e: t < PESA18 ? 'serenoN' : 'sad', look: lerp(0, -0.5, kv), cabeca: lerp(0, -4, kv), ...angMix(CONCHA165, SOLTO_O, kb), ...(kb < 0.15 ? { concha: 'd' } : {}) });
    _olha150 = { k: 'jesus', a: VIRA18[0], b: VIRA18[1] + 0.05, dir: -1 };
  } else if (t < 44.60) {
    // ——— 19 · "'se afastem de mim…": os da ESQUERDA; em "afastem" (43,68) RECUAM (para a esquerda, para longe do Rei) e baixam o rosto, tristes — ninguém encosta,
    //      nada de fogo ou castigo: só o afastamento ———
    _cena = '19 afastem'; _foco = [...ESQ174]; _alt = 0.30; _fora = true;
    monte(); camEnq([PAR174.colega, PAR174.pai, ESQ_FIM.colega, ESQ_FIM.pai], 8, 1.6, 36, 0.12);   // [174] do lado de DENTRO: o Rei fora do quadro à direita
    const ka = clamp((t - AFASTA19[0]) / (AFASTA19[1] - AFASTA19[0])), anda = t > AFASTA19[0] && t < AFASTA19[1], kq = ease(t, ...AFASTA19);
    for (const nm of ESQ174) { const P = [PAR174[nm][0] - AFASTA_D * ka, PAR174[nm][1]];
      U165(nm, P, { e: t < 43.7 ? 'serenoN' : 'sad', look: 0.45 * (1 - kq) - 0.2 * kq, queixo: 0.15 * kq, ...(anda ? passo(t + nm.length * 0.37, 6.5) : {}) }); }
    _afasta174 = { ks: [...ESQ174], a: AFASTA19[0], b: AFASTA19[1], dir: -1 };
    _grupo = { nome: 'os da esquerda', ks: [...ESQ174], n: 2, cabecas: true };
  } else if (t < 47.05) {
    // ——— 20 · "porque eu tive fome e vocês não me deram,": a LEMBRANÇA: o VELHO com fome, de pé, a palma aberta para cima VAZIA (a de 165), triste; o COLEGA estava ao
    //      lado dele e SAI andando para a direita, sem olhar, sem parar (o mesmo desenho do 21: quem passa e não dá) ———
    _cena = '20 nao comer'; _foco = ['povo1', 'colega']; _alt = 0.30; _fora = true;
    plan(); lemFixa(lemR(LEM.povo1, 0.9), 0.35, 8.0);
    const w = andaP(PASSA20[0], PASSA20[1], PASSA20_T);
    const kc = ease(t, 44.75, 45.2);
    U('povo1', LEM.povo1, { e: 'sad', look: 0.4, ...angMix(SOLTO_O, CONCHA165, kc), ...(kc > 0.85 ? { concha: 'd' } : {}) });
    U('colega', w.P, { e: 'sad', look: 0.45, ...(w.anda ? passo(t, 6.4) : {}) });
    _partida = { colega: proj(w.P[0], 1.0, w.P[1])[0] };
    _naoDeu174 = { quem: 'colega', pobre: 'povo1', obj: 'pão', T: PASSA20_T };
    _grupo = { nome: 'quem passa', ks: ['povo1', 'colega'], n: 2, cabecas: true };
  } else if (t < 49.50) {
    // ——— 21 · "tive sede e vocês não me deram…": a LEMBRANÇA: o HOMEM com sede, a palma aberta para cima VAZIA; o PAI passa com o COPO D'ÁGUA na mão e vai EMBORA
    //      para a direita, sem dar ———
    _cena = '21 nao beber'; _foco = ['homem', 'pai']; _alt = 0.30; _fora = true;
    plan(); lemFixa(lemR(LEM.homem, 0.9), 0.35, 8.0);
    const w = andaP(PASSA21[0], PASSA21[1], PASSA21_T);
    const kc = ease(t, 47.2, 47.65);
    U('homem', LEM.homem, { e: 'sad', look: 0.4, ...angMix(SOLTO_O, CONCHA165, kc), ...(kc > 0.85 ? { concha: 'd' } : {}) });
    U('pai', w.P, { e: 'serenoN', look: 0.45, ...COPO_LEVA174, segura: true, ...(w.anda ? passo(t, 6.4) : {}) });
    poeObj(COPO159, COPO_GRIP174, 'copo d\'água', COR_COPO174, t, 'pai', 1, 'pai', 1, 99, L);
    _partida = { pai: proj(w.P[0], 1.0, w.P[1])[0] };
    _naoDeu174 = { quem: 'pai', pobre: 'homem', obj: 'copo', T: PASSA21_T };
    _grupo = { nome: 'quem passa', ks: ['homem', 'pai'], n: 2, cabecas: true };
  } else if (t < 50.90) {
    // ——— 22 · "e eles tentam retrucar:": os da ESQUERDA, perplexos (sem raiva), a palma aberta para o Rei em "retrucar" (50,24) ———
    _cena = '22 retrucar'; _foco = [...ESQ174]; _alt = 0.30; _fora = true;
    monte(); camEnq([ESQ_FIM.colega, ESQ_FIM.pai], 22, 1.6, 36, 0.16);
    const kp = ease(t, ...PALMAS22);
    for (const nm of ESQ174) { const sd = ladoDe(ESQ_FIM[nm], REI_P), kk = nm === 'pai' ? 1 : kp;   // (o pai já vem com a palma do copo à frente: no corte a mão fica no lugar, regra 81)
      U165(nm, ESQ_FIM[nm], { e: t < 49.85 ? 'serenoN' : 'perplexo', look: 0.45 * sd, ...(nm === 'pai' ? reta(COPO_LEVA174, { ...SOLTO_O, ...palmaLado(sd, 1) }, kp) : palmaLado(sd, kk)) }); }   // [174] o pai começa com a mão do copo (o fim do 21) e ela vai, PELO ALVO (regra 5), à palma do "você" (regra 81)
    _grupo = { nome: 'eles', ks: [...ESQ174], n: 2, cabecas: true };
  } else if (t < 53.10) {
    // ——— 23 · "'quando a gente te viu e não te serviu?'.": o PAI de perto pergunta, perplexo (nunca raiva), a palma aberta para o Rei (à direita) ———
    _cena = '23 quando nao'; _foco = ['pai']; _alt = 0.40; _fora = true;
    monte(); { const al = A3(ESQ_FIM.pai, 1.15); cm(al, 50.90, 53.10, 34, 30, 3.6, 3.5, 0.3, 36); }
    const sd = ladoDe(ESQ_FIM.pai, REI_P);
    U165('pai', ESQ_FIM.pai, { e: fala(t, 51.08, 52.9, 'falaPerplexo', 'perplexo'), look: 0.45 * sd, ...palmaLado(sd, 1) });
  } else if (t < 55.62) {
    // ——— 24 · "e ele fecha igual antes, só que ao contrário:": o Rei de perto, triste e sereno (nunca raiva), a palma aberta para os da esquerda ———
    _cena = '24 fecha'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    monte(); { const al = reiA(0.85); cm(al, 53.10, 55.62, CAM174['24'].y0, CAM174['24'].y1, 2.8, 2.7, CAM174['24'].dy, 36); }   // [rev 1 · regra 196] 3/4 (o trono virado para os da esquerda)
    const kp = ease(t, 53.7, 54.15);
    rei({ e: 'sad', look: -0.35, cabeca: -2, ...palmaLado(-1, kp) });
  } else if (t < 58.95) {
    // ——— 25 · "'toda vez que vocês não fizeram a um desses menores,": o VELHO sozinho, ajoelhado com a tigela VAZIA, de perto e do alto, triste ———
    _cena = '25 desses menores'; _foco = ['povo1']; _alt = 0.40; _fora = true;
    plan(); lemCam(LEM.povo1, 55.62, 58.95, 2.3, 2.5, 2.4, 36, 0.75, -10);
    tigelaVazia(1);
    _bemav165 = { k: 'povo1', sinal: 'tigela', desde: 55.62 };
  } else if (t < 60.25) {
    // ——— 26 · "não fizeram a mim'.": o Rei de perto, triste, olhando PARA NÓS; em "mim" (59,84) a cabeça baixa devagar, de leve ———
    _cena = '26 nao a mim'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    monte(); { const al = reiA(0.85); cm(al, 58.95, 60.25, CAM174['26'].y0, CAM174['26'].y1, 2.8, 2.75, CAM174['26'].dy, 36); }   // [rev 1 · regra 196] 3/4
    const kq = ease(t, ...PEITO26_174);
    rei({ e: 'sad', look: 0, ...angMix(SOLTO_O, CONCHA165, kq), ...(kq > 0.85 ? { concha: 'd' } : {}) });   // [174] "a mim": a MESMA palma vazia do pequenino (20/21) na mão do Rei
  } else if (t < 62.60) {
    // ——— 27 · "e fica esse corte seco no final:": o Rei no trono, de 3/4 e do alto ([rev 1] regra 196), triste e sereno (nunca raiva); a palma vazia do 26 vai ao gesto de DIVIDIR do 05a ("fecha igual
    //      antes"): a palma direita aberta para a DIREITA (os benditos) e a mão esquerda baixa para a ESQUERDA — a separação fica decidida (nada de castigo) ———
    _cena = '27 final'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    monte(); { const al = reiA(0.85); cm(al, 60.25, 62.60, CAM174['27'].y0, CAM174['27'].y1, 3.8, 3.7, CAM174['27'].dy, 36); }   // [r2] mais LONGE que o 26 (alt 54% → ~43%: ≥ 15% de tamanho, regra 78); [rev 1 · regra 196] 3/4, do outro lado
    const kd = ease(t, ...DIVIDE27_D), ke = ease(t, ...DIVIDE27_E);
    rei({ e: 'sad', look: 0, ...reta(CONCHA165, { ...SOLTO_O, ...umB(LONGE_D, 1, 1) }, kd), ...umB(SEPARA_E, ke, -1), ...(kd < 0.5 ? { concha: 'd' } : kd > 0.85 && LONGE_D.concha ? { concha: LONGE_D.concha } : {}) });
  } else if (t < 64.35) {
    // ——— 28 · "uns vão pra vida eterna,": os da DIREITA, câmera FIXA: andam para a DIREITA (≥ 1/3 da largura) e entram na LUZ: a coluna desce de fora do quadro atrás
    //      deles e a poça pousa; os rostos erguidos, alegres (só luz: nenhuma figura) ———
    _cena = '28 vida eterna'; _foco = [...DIR174]; _alt = 0.25; _fora = true;
    const VAI28 = { fiel: DIR_FIM.fiel, vizinha: [DIR_FIM.fiel[0] + JUNTO28[0], DIR_FIM.fiel[1] + JUNTO28[1]] };
    monte(); camEnq([VAI28.fiel, VAI28.vizinha, sh(VAI28.fiel, VAI_D), sh(VAI28.vizinha, VAI_D)], -4, 1.7, 36, M28);
    const k = clamp((t - VAI28_T[0]) / (VAI28_T[1] - VAI28_T[0])), anda = t > VAI28_T[0] && t < VAI28_T[1], kl = ease(t, ...LUZ28);
    _partida = {};
    for (const nm of DIR174) { const P = [VAI28[nm][0] + VAI_D * k, VAI28[nm][1]];
      U165(nm, P, { e: 'alegre', look: 0.45, ergue: 0.1 * kl, ...(anda ? passo(t + nm.length * 0.37, 6.5) : {}) }); _partida[nm] = proj(P[0], 1.0, P[1])[0]; }
    // [174] "vida eterna": a MESMA luz do "herdem o Reino" (08) cresce atrás dos ombros dos dois enquanto eles vão (o contraluz de 150; só luz, nenhuma figura)
    for (const nm of DIR174) CL(0.7 * kl, nm); if (kl >= 0.999) _luzMente = { ks: [...DIR174] };
    _grupo = { nome: 'uns', ks: [...DIR174], n: 2, cabecas: true };
  } else {
    // ——— 29 · "e outros pro tormento eterno.": os da ESQUERDA, câmera FIXA: vão EMBORA para a ESQUERDA, de cabeça baixa, tristes (o afastamento: NADA de fogo, castigo
    //      ou medo na tela) ———
    _cena = '29 outros'; _foco = [...ESQ174]; _alt = 0.25; _fora = true;
    const VAI29 = { colega: ESQ_FIM.colega, pai: [ESQ_FIM.colega[0] - JUNTO29[0], ESQ_FIM.colega[1] + JUNTO29[1]] };
    monte(); camEnq([VAI29.colega, VAI29.pai, sh(VAI29.colega, -VAI_E), sh(VAI29.pai, -VAI_E)], 4, 1.7, 36, M29);
    const k = clamp((t - VAI29_T[0]) / (VAI29_T[1] - VAI29_T[0])), anda = t > VAI29_T[0] && t < VAI29_T[1];
    _partida = {};
    for (const nm of ESQ174) { const P = [VAI29[nm][0] - VAI_E * k, VAI29[nm][1]];
      U165(nm, P, { e: 'sad', look: -0.45, queixo: 0.15, ...(anda ? passo(t + nm.length * 0.37, 6.0) : {}) }); _partida[nm] = proj(P[0], 1.0, P[1])[0]; }
    _afasta174 = { ks: [...ESQ174], a: VAI29_T[0], b: VAI29_T[1], dir: -1 };
    _grupo = { nome: 'outros', ks: [...ESQ174], n: 2, cabecas: true };
  }
  if (MOLDURA.visible) moldura(true);
  if (TESTE) testeQuebra(TESTE, t);
  nuvensDoPlano();
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);
  R.render(scene, cam);
}
// ═════════ [095] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…) ═════════
let _pares = [], _po = [];
function auditoria095(res, vis) {
  // (B3 · regras 3/183, de 087/091) a PALMA aberta (as pontas dos dedos, 64 px acima do punho) nunca entra na cabeça nem na BARBA do próprio personagem
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.palmas || !po.arms) continue; const T0 = poseCartao(k, 300, 448), T1 = poseCartao(k, 300, 548), m3 = Math.abs(proj(T0.x, T0.y, T0.z)[1] - proj(T1.x, T1.y, T1.z)[1]) / 2, px3 = 0.03 / Math.max(1e-6, m3) * 100;
    for (const sd of [-1, 1]) { if (!(po.palmas === true || po.palmas === (sd < 0 ? 'e' : 'd'))) continue; const [u, v] = bracoPos(po.arms, sd).mao, vt = v - 64 * (po.palmasK ?? 1), lim = ELENCO[k].barba ? 448 + px3 : 430;
      if (Math.abs(u - 300) < 165 && vt < lim) { res.caixas.push(`PALMA de ${k} na cabeça/barba (ponta dos dedos em v ${vt.toFixed(0)} < ${lim.toFixed(0)})`); break; } } }
  // (E1 · regras 116/139, de 087) ESTRELAS a ≥ 3% da altura acima do topo de qualquer cabeça na tela (nunca encostadas: viram coroa)
  for (const m of _estrelas) { const q = proj(m.position.x, m.position.y, m.position.z); if (q[2] >= 1) continue;
    for (const [k] of vis) { const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 450, 292), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z), r = Math.abs(qe[0] - qf[0]);
      if (Math.abs(q[0] - qf[0]) < r + 0.06 && q[1] - qt[1] < 0.06 && q[1] > qf[1] - 0.1) { res.caixas.push(`ESTRELA encostada na cabeça de ${k} (vira coroa)`); break; } } }
  // ——— de 088 ———
  // (C3 · regra 6) quem a frase CITA: inteiro no quadro e com o ROSTO livre (nenhum cartão na frente dele) = senão ERRO
  for (const [a, b, ks] of CITA) if (_t >= a && _t < b) for (const k of ks) { const c = cards[k];
    if (!c.m.visible) { res.caixas.push(`CITADO ${k} não está na tela`); continue; }
    let fora = false; for (const u of [80, 520]) for (const v of [150, 960]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); if (q[2] >= 1 || Math.abs(q[0]) > 1 || (Math.abs(q[1]) > 1 && v === 150)) fora = true; }
    if (fora) res.caixas.push(`CITADO ${k} cortado pela borda`);
    const quem = atrasDeCartao(rostoCartao(k), vis.filter(([o]) => o !== k)); if (quem) res.caixas.push(`CITADO ${k} com o rosto escondido atrás de ${quem}`); }
  // (C4 · regras 121/185) a MÃO de um a < 8% da largura do COTOVELO/antebraço de outro que está NA FRENTE dele = braços enganchados (fora de abraço/toque/entrega)
  if (!_toques.length && !_abraco && !_dar) for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms) continue;
    for (const sd of [-1, 1]) { const Hm = poseCartao(k, ...bracoPos(po.arms, sd).mao), a = proj(Hm.x, Hm.y, Hm.z); if (a[2] >= 1 || Hm.y < 0.75) continue;
      for (const [o] of vis) { const pq = _pose[o]; if (o === k || !pq || !pq.arms) continue;
        for (const so of [-1, 1]) { const bo = bracoPos(pq.arms, so), pts = [bo.cot, [(bo.cot[0] + bo.mao[0]) / 2, (bo.cot[1] + bo.mao[1]) / 2]];
          for (const [u, v] of pts) { const Q = poseCartao(o, u, v), q = proj(Q.x, Q.y, Q.z), d = Math.hypot(a[0] - q[0], (a[1] - q[1]) * H / W) / 2;
            if (d < 0.08 && Math.abs(u - 300) > 60 && cam.position.distanceTo(cards[o].m.position) < cam.position.distanceTo(cards[k].m.position) - 0.05) { res.caixas.push(`MÃO de ${k} a ${(d * 100).toFixed(1)}% do braço de ${o} (braços enganchados)`); break; } } } } } }
  // (A1 · regras 2/14) CARTÃO que APARECE ou SOME de um quadro para o seguinte DENTRO do mesmo plano = ERRO (entrar/sair se vê acontecendo)
  { const vs = vis.map(([k]) => k).sort().join(','), A = _visAnt;
    if (A && Math.abs(_t - A.t) <= 0.001) res.caixas.push(...A.err);
    else { const err = [];
      if (A && A.cena === _cena && _t - A.t > 0.001 && _t - A.t < 0.05) { const a = new Set(A.vs.split(',').filter(Boolean)), b = new Set(vs.split(',').filter(Boolean));
        for (const k of b) if (!a.has(k)) err.push(`CARTÃO ${k} SURGE de um quadro para o outro no plano ${_cena}`);
        for (const k of a) if (!b.has(k)) err.push(`CARTÃO ${k} SOME de um quadro para o outro no plano ${_cena}`); }
      _visAnt = { t: _t, cena: _cena, vs, err }; res.caixas.push(...err); } }
  // ——— de 090 ———
  // (P · regras 4/82/183) MÃO NO PEITO: depois de 'desde', a mão esquerda está NO peito (u 235–365, v 440–540), a ≥ 2/3 da distância do cinto (v 610) ao QUEIXO REAL da pose,
  //   e DEITADA (sem palma vertical: "oi"/"juro")
  if (_maoPeito && _t >= _maoPeito.desde) { const po = _pose[_maoPeito.k]; if (po && cards[_maoPeito.k].m.visible) { const [u, v] = bracoPos(po.arms, -1).mao;
    if (u < 235 || u > 365 || v < 440 || v > 540) res.caixas.push(`MÃO NO PEITO de ${_maoPeito.k} fora do peito (u ${u.toFixed(0)}, v ${v.toFixed(0)})`);
    { const queixo = 430 + 58 * Math.min(1, po.queixo || 0) - 26 * (po.ergue || 0), fr = (610 - v) / (610 - queixo);
      if (fr < 2 / 3) res.caixas.push(`MÃO NO PEITO de ${_maoPeito.k} baixa: ${fr.toFixed(2)} da distância do cinto ao queixo (< 2/3)`); }
    if (po.palmas) res.caixas.push(`MÃO NO PEITO de ${_maoPeito.k} com a palma VERTICAL (lê "oi"/"juro": regra 183)`); } }
  // ——— [095] ———
  // (Q1 · regra 16) o ALQUEIRE só sai do lugar PELA MÃO: fora da base (> 1 cm) sem a mão de Paulo no pegador (≤ 2,5% da largura) = ERRO
  if (visivel(ALQ)) { const fora = ALQ.position.y > BQ_H + 0.01; if (fora) { const sg = _segura.find(s => s.nome === 'alqueire'); let ok = false;
      if (sg && cards[sg.dono].m.visible && _pose[sg.dono]) { const Hm = poseCartao(sg.dono, ...bracoPos(_pose[sg.dono].arms, sg.sd).mao), a = proj(Hm.x, Hm.y, Hm.z), G = ALQ_PEGA(), b = proj(G.x, G.y, G.z); ok = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2 <= 0.025; }
      if (!ok) res.caixas.push('ALQUEIRE fora do lugar SEM a mão no pegador (regra 16)'); }
    // (Q2) enquanto COBRE, a chama fica escondida dentro dele (o alqueire assenta no banquinho e a lamparina está debaixo dele)
    if (_alq && _alq.coberto && LAMPA.visible) { const F = chamaW(), lx = Math.hypot(F.x - ALQ.position.x, F.z - ALQ.position.z); if (lx > 0.15 || F.y > ALQ.position.y + ALQ_H - 0.02) res.caixas.push('MISTÉRIO: a chama aparece com o alqueire cobrindo'); } }
  // (Q3 · regras 13/46) BRILHO DO PEITO ("Cristo em vocês"): o brilho de k existe e fica ATRÁS do cartão dele (mais longe da câmera, na direção do olhar)
  { const fw = cam.getWorldDirection(new THREE.Vector3()), pr = P => P.clone().sub(cam.position).dot(fw);
    for (const k of new Set(_brilhoPeito)) { if (!cards[k].m.visible) continue; const gs = GLOWS.filter(g => g.visible && g.userData.dono === k);
      if (!gs.length) res.caixas.push(`BRILHO DO PEITO de ${k} sumiu`);
      for (const g of gs) if (pr(g.position) < pr(cards[k].m.position) + 0.03) { res.caixas.push(`BRILHO DO PEITO de ${k} NA FRENTE do cartão (regra 13)`); break; } } }
  // (Q4 · regras 34/133 + conteúdo) o CESTO pesado: corpo inclinado ≤ 12°, nada de cara de dor, as duas mãos à frente do PEITO (v 480–540), cada uma do seu lado do meio
  if (_cesto && cards[_cesto.k].m.visible) { const po = _pose[_cesto.k];
    if (Math.abs(po.lean || 0) > 12) res.caixas.push(`CESTO: corpo inclinado ${Math.abs(po.lean).toFixed(0)}° > 12° (regra 34)`);
    if (DOR.includes(po.e) || ['chora', 'falaChora', 'angustia', 'grita', 'panico'].includes(po.e)) res.caixas.push(`CESTO carregado com cara de DOR ('${po.e}'): esforço sem dor`);
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (v < 480 || v > 540) { res.caixas.push(`CESTO fora do peito: mão ${sd < 0 ? 'esquerda' : 'direita'} em v ${v.toFixed(0)} (regra 133)`); break; } if ((u - 300) * sd < 20) { res.caixas.push('CESTO: mão passa da linha do meio'); break; } } }
  // (Q5 · regras 189/193) ROSTO COBERTO para TODOS os cartões visíveis (não só os do _grupo): o rosto de quem está atrás não cai na cabeça (com capuz) de quem está na frente
  { const vv = vis.map(([k]) => k);
    const pc = (k, dv, r) => { const F = rostoCartao(k, 0, dv), q = proj(F.x, F.y, F.z), m = cards[k].m, an = yawDe(m), G = F.clone().add(V3(r * m.scale.x * Math.cos(an), 0, -r * m.scale.x * Math.sin(an))), qg = proj(G.x, G.y, G.z); return [q, Math.hypot((qg[0] - q[0]) * W / 2, (qg[1] - q[1]) * H / 2)]; };
    for (const a of vv) for (const b of vv) { if (a === b) continue; const da = cam.position.distanceTo(cards[a].m.position), db = cam.position.distanceTo(cards[b].m.position); if (da >= db) continue;
      const [qa, ra] = pc(a, -40, 0.27), [qb, rb] = pc(b, 10, 0.16); if (qa[2] >= 1 || qb[2] >= 1 || Math.abs(qb[0]) > 1.05) continue;   /* rosto fora da tela não se vê */ const d = Math.hypot((qa[0] - qb[0]) * W / 2, (qa[1] - qb[1]) * H / 2);
      if (d < ra + rb) res.caixas.push(`ROSTO de ${b} coberto pela cabeça de ${a} (todos os cartões: ${d.toFixed(0)} px < ${(ra + rb).toFixed(0)})`);
      // [v96 rev 2 · de 092-rico-lazaro] a CABEÇA INTEIRA de quem está na frente (orelhas: raio 0,30 m; + 0,05 com turbante, capuz ou véu) não encosta nas BOCHECHAS de quem está
      //   atrás (raio 0,22 m), para QUALQUER par de cartões visíveis: orelha ou bochecha cobertas reprovam
      const extra = D => (D.turbante || D.capuz || D.veu) ? 0.08 : 0;
      const [qa2, ra2] = pc(a, 0, 0.30 + extra(ELENCO[a])), [qb2, rb2] = pc(b, 0, 0.22), d2 = Math.hypot((qa2[0] - qb2[0]) * W / 2, (qa2[1] - qb2[1]) * H / 2);
      if (d2 < ra2 + rb2) res.caixas.push(`ROSTO de ${b}: bochecha/orelha coberta pela cabeça de ${a} (${d2.toFixed(0)} px < ${(ra2 + rb2).toFixed(0)}) [regra 193]`);
      // [v96 rev 2] e o contrário: o VÉU/TURBANTE de quem está ATRÁS (cabeça 0,30 m + 0,08) não encosta na ORELHA de quem está na frente (cabeça 0,30 m) — lê como véu sobre a orelha
      if (extra(ELENCO[b])) { const [qa3, ra3] = pc(a, 0, 0.30), [qb3, rb3] = pc(b, 0, 0.30 + extra(ELENCO[b])), d3 = Math.hypot((qa3[0] - qb3[0]) * W / 2, (qa3[1] - qb3[1]) * H / 2);
        if (d3 < ra3 + rb3 && Math.abs(qb3[0]) < 1.05) res.caixas.push(`ORELHA de ${a} encostada no véu/turbante de ${b} (${d3.toFixed(0)} px < ${(ra3 + rb3).toFixed(0)}) [regra 193]`); } } }
  // (Q6 · regra 13) a LUZ DA LAMPARINA nunca na FRENTE de um rosto: brilho mais perto da câmera que o rosto e dentro da caixa dele na tela = ERRO
  if (LAMPA.visible) for (const [k] of vis) { const F = rostoCartao(k), s = cards[k].m.scale.x, fr = 0.26 * s, a = yawDe(cards[k].m), ax = Math.cos(a), az = -Math.sin(a), dF = cam.position.distanceTo(F);
    for (const g of POOLS.q) { if (!g.visible || g.userData.dono || g.material.opacity < 0.05 || cam.position.distanceTo(g.position) > dF - 0.02) continue;   /* só a luz da LAMPARINA (o brilho de peito de cada um é medido pelo rosto clareado) */ const lx = (g.position.x - F.x) * ax + (g.position.z - F.z) * az, ly = g.position.y - F.y, rg = 0.25 * g.scale.x;
      if (Math.abs(lx) < fr + rg && Math.abs(ly) < fr + rg * (g.scale.y / g.scale.x)) { res.caixas.push(`LUZ da lamparina na frente do rosto de ${k}`); break; } } }
  // (Q7 · regra 14) nada TRANSLÚCIDO: todo cartão visível com opacidade 1 (o rosto que "aparece" muda de COR, nunca de transparência)
  for (const [k, c] of vis) if (c.m.material.opacity < 0.999) res.caixas.push(`${k} TRANSLÚCIDO (opacidade ${c.m.material.opacity.toFixed(2)})`);
  // ——— [v96 revisão] ———
  // (R6 · regras 188/189/193, revisão v96 3) CABEÇAS PELO DESENHO: o contorno da cabeça DESENHADA de cada cartão (toon2: cabeça 150 × 140 em (300, 275), ORELHAS até u 130/470,
  //   o contorno de tinta, BARBA até v 452, CABELO COMPRIDO até u 116/484 e v 470, CAPUZ até u 104/496 e v 94, TURBANTE até v 58), como elipse no cartão projetada na tela;
  //   entre os contornos de QUALQUER par de cartões visíveis tem de haver um vão de ≥ 1% da largura (10,8 px)
  { const lista = vis.map(([k]) => k).filter(k => !(_pose[k] || {}).luz).map(k => [k, cabecaTela(k)]).filter(([, e]) => e && e.q[2] < 1 && Math.abs(e.q[0]) < 1.1);
    for (let i = 0; i < lista.length; i++) for (let j = i + 1; j < lista.length; j++) { const [a, A] = lista[i], [b, Bc] = lista[j], dx = (Bc.px[0] - A.px[0]), dy = (Bc.px[1] - A.px[1]), d = Math.hypot(dx, dy);
      const rr = (E, cx, cy) => { const c = cx / Math.max(d, 1e-6), s = cy / Math.max(d, 1e-6); return 1 / Math.sqrt((c * c) / (E.ax * E.ax) + (s * s) / (E.ay * E.ay)); };
      const vao = d - rr(A, dx, dy) - rr(Bc, dx, dy);
      if (vao < 0.01 * W) res.caixas.push(`CABEÇAS DESENHADAS de ${a} e ${b} com vão de ${vao.toFixed(0)} px (< ${(0.01 * W).toFixed(0)} px = 1% da largura) [regras 188/193]`); } }
  // (R1 · regras 109/120) ARESTA vertical de CASA sobre a cabeça: a aresta à vista (com uma face adjacente virada para a câmera), atrás do cartão, cruzando a altura do topo da
  //   cabeça na tela a menos de 2% da largura do contorno da cabeça = parece fio de marionete ou chapéu
  if (_fora) for (const [x, z, w, hh, d] of CASAS_A) for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const ex = x + sx * w / 2, ez = z + sz * d / 2;
    const vx = cam.position.x - (x + sx * w / 2), vz = cam.position.z - (z + sz * d / 2), fxv = sx * (cam.position.x - (x + sx * w / 2)) > 0, fzv = sz * (cam.position.z - (z + sz * d / 2)) > 0; if (!fxv && !fzv) continue;
    const qa = proj(ex, 0, ez), qb = proj(ex, hh + 0.2, ez); if (qa[2] >= 1 || qb[2] >= 1) continue;
    for (const [k, c] of vis) { const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 450, 292), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z); if (qt[2] >= 1) continue;
      if (cam.position.distanceTo(V3(ex, T.y, ez)) < cam.position.distanceTo(T)) continue;
      const y0 = Math.min(qa[1], qb[1]), y1 = Math.max(qa[1], qb[1]); if (qt[1] <= y0 || qt[1] >= y1) continue;
      const xe = qa[0] + (qb[0] - qa[0]) * (qt[1] - qa[1]) / (qb[1] - qa[1]), r = Math.abs(qe[0] - qf[0]);
      if (Math.abs(qf[0]) > 1 || Math.abs(xe) > 1) continue;   /* só o que está NA TELA */
      if (Math.abs(xe - qf[0]) < r + 0.04) { res.caixas.push(`ARESTA de casa sobre a cabeça de ${k} (regra 109)`); break; } } }
  // (R2 · regras 3/132) MÃO ERGUIDA (acima do ombro) a menos de 3% da largura do contorno da própria cabeça/barba (fora do bracoFrente)
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.frente) continue; const F = rostoCartao(k), E = poseCartao(k, 450, 292), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z), r = Math.hypot(qe[0] - qf[0], (qe[1] - qf[1]) * H / W) / 2;
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (v >= 455) continue; const Hm = poseCartao(k, u, v), a = proj(Hm.x, Hm.y, Hm.z), d = Math.hypot(a[0] - qf[0], (a[1] - qf[1]) * H / W) / 2;
      if (d - r < 0.03) { res.caixas.push(`MÃO de ${k} a ${((d - r) * 100).toFixed(1)}% da própria cabeça/barba (< 3%)`); break; } } }
  // (R3 · regras 6/10/26) quem ENTRA pela borda (_entra): só pode estar cortado ANTES de 'ate'; a partir dali, inteiro no quadro (o deslocamento ≥ 1/3 é o r.partida do audit.mjs)
  if (_entra && _t >= _entra.ate) for (const k of _entra.ks) { if (!cards[k].m.visible) { res.caixas.push(`ENTRADA: ${k} não chegou`); continue; } let fora = false;
    for (const u of [80, 520]) for (const v of [150, 960]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); if (q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) fora = true; }
    if (fora) res.caixas.push(`ENTRADA: ${k} ainda cortado pela borda depois de ${_entra.ate}`); }
  // (R4 · esforço) as GOTAS DE SUOR ficam na PELE da testa: entre a linha do cabelo e as sobrancelhas (v 226–252) e dentro da largura da testa (|u − 300| ≤ 70)
  if (_suor) for (const [u, v] of _suor.pts) if (v < 226 || v > 252 || Math.abs(u - 300) > 70) { res.caixas.push(`SUOR fora da pele da testa (u ${u}, v ${v})`); break; }
  // (R5 · regra 188, revisão v96) MÃO NO OMBRO: no DESENHO do outro, a mão fica no alto do ombro (v ≤ 490), nunca no braço
  if (_ombro && cards[_ombro.quem].m.visible && _ombro.outro) { const Hm = poseCartao(_ombro.quem, ...bracoPos(_pose[_ombro.quem].arms, _ombro.sd).mao), [u, v] = noDesenho(_ombro.outro, Hm);
    if (v > 490) res.caixas.push(`MÃO NO OMBRO baixa: no braço de ${_ombro.outro} (v ${v.toFixed(0)} > 490)`); }
  auditoria099(res, vis); auditoria108(res, vis); auditoria118(res, vis); auditoria123(res, vis); auditoria128(res, vis); auditoria133(res, vis); auditoria137(res, vis); auditoria139(res, vis); auditoria148(res, vis); auditoria150(res, vis); auditoria159(res, vis); auditoria165(res, vis); auditoria174(res, vis);
}
// a elipse da CABEÇA DESENHADA de k (coordenadas do cartão → pixels da tela): centro e semi-eixos em px; a pose real (aceno, queixo, nega, lean) entra
function cabecaTela(k) { const D = ELENCO[k], po = _pose[k] || {}; if (!D) return null;
  const top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178;
  const dv = (po.aceno || 0) + 58 * Math.min(1, po.queixo || 0), du = po.nega || 0, cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
  const C = poseCartao(k, 300 + du, cv), X = poseCartao(k, 300 + du + ax, cv), Y = poseCartao(k, 300 + du, cv - ay), q = proj(C.x, C.y, C.z), qx = proj(X.x, X.y, X.z), qy = proj(Y.x, Y.y, Y.z);
  const P = v => [(v[0] + 1) / 2 * W, (1 - v[1]) / 2 * H];
  const pc = P(q), px_ = P(qx), py_ = P(qy); return { q, px: pc, ax: Math.hypot(px_[0] - pc[0], px_[1] - pc[1]), ay: Math.hypot(py_[0] - pc[0], py_[1] - pc[1]) }; }
// ——— (JC · regras 78/81/130/192, de 091) o retrato de um quadro para a AUDIT do CORTE
function snapJC() { const dc = cam.getWorldDirection(new THREE.Vector3()), out = { cena: _cena, foco: [..._foco], ks: {}, cy: Math.atan2(dc.x, -dc.z) * 180 / Math.PI };   // [128, de 120/122 · regra 78] o ÂNGULO da câmera (graus) entra no corte
  for (const [k, c] of Object.entries(cards)) { if (!c.m.visible) continue; const P = c.m.position, T = topoCartao(k), qt = proj(T.x, T.y, T.z), qp = proj(P.x, P.y, P.z), M = poseCartao(k, 300, 560), qm = proj(M.x, M.y, M.z), po = _pose[k];
    out.ks[k] = { e: po ? po.e : null, alt: (qt[1] - qp[1]) / 2, x: qm[0], y: qm[1], maos: po && po.arms ? [-1, 1].map(sd => bracoPos(po.arms, sd).mao) : null }; }
  return out; }
function jumpCut(A, Bs) { const err = [];
  for (const k of new Set([...A.foco, ...Bs.foco])) { const a = A.ks[k], b = Bs.ks[k]; if (!a || !b) continue;
    if (FAMILIA(a.e) !== FAMILIA(b.e)) err.push(`EXPRESSÃO de ${k} salta no corte ${A.cena} → ${Bs.cena} ('${a.e}' → '${b.e}': regra 81)`);
    else if (FECHA.includes(a.e) !== FECHA.includes(b.e)) err.push(`OLHOS de ${k} ${FECHA.includes(a.e) ? 'fechados → abertos' : 'abertos → fechados'} no corte ${A.cena} → ${Bs.cena} ('${a.e}' → '${b.e}': regras 81/188, a mesma família não basta: o olho DESENHADO muda)`);   // [128 rev 2]   // [100 rev / 101] a cara no corte é a mesma; a mudança acontece DENTRO do plano
    const dAlt = Math.abs(b.alt - a.alt) / Math.max(1e-6, Math.max(a.alt, b.alt)), dPos = Math.hypot((b.x - a.x) / 2, (b.y - a.y) / 2);
    if (dAlt < 0.15 && dPos < 0.10) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (tamanho ${(dAlt * 100).toFixed(0)}% < 15%, deslocamento ${(dPos * 100).toFixed(0)}% < 10%)`);
    else if (A.cy !== undefined && Bs.cy !== undefined && Math.abs(((Bs.cy - A.cy + 540) % 360) - 180) < 15 && dAlt < 0.15 && dPos < 0.15) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (regra 78: mesmo ângulo, Δ ${Math.abs(((Bs.cy - A.cy + 540) % 360) - 180).toFixed(0)}° < 15°, tamanho ${(dAlt * 100).toFixed(0)}%, deslocamento ${(dPos * 100).toFixed(0)}% < 15%)`);   // [128, de 120/122]
    if (a.maos && b.maos) for (const i of [0, 1]) { const ma = a.maos[i], mb = b.maos[i], nome = i ? 'direita' : 'esquerda';
      if (ma[1] < 575 && mb[1] - ma[1] > 60) err.push(`MÃO ${nome} de ${k} ERGUIDA cai no corte ${A.cena} → ${Bs.cena} (v ${ma[1].toFixed(0)} → ${mb[1].toFixed(0)})`);
      else if (Math.hypot(mb[0] - ma[0], mb[1] - ma[1]) > 80) err.push(`POSE salta no corte ${A.cena} → ${Bs.cena}: mão ${nome} de ${k} anda ${Math.hypot(mb[0] - ma[0], mb[1] - ma[1]).toFixed(0)} px (regra 81)`); } }
  err.push(...olhoCorte(A, Bs));   // [129 revisão 2 → 133] o olho DESENHADO (pálpebra e sobrancelha) é o mesmo dos dois lados do corte
  return err; }

// ═════════ [099] AUDIT herdada da 099 (o que vale aqui: fogo longe e pequeno, anjo sem orelhas, parábola só na moldura, o 'não') (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…) ═════════
let _saiAnt = {};
const lumH = hx => 0.299 * (hx >> 16 & 255) + 0.587 * (hx >> 8 & 255) + 0.114 * (hx & 255);
// (a lista PARABOLA desta história fica em [104] posições)
const RAIVA = ['angry', 'bravo', 'grita', 'focus', 'falaFocus', 'corajoso', 'falaCorajoso', 'firme', 'falaFirme', 'choque', 'falaChoque', 'panico'];
function auditoria099(res, vis) {
  const vk = vis.map(([k]) => k);
  // (Z1 · regra 107 + pedido) TRIGO × JOIO distinguíveis: com as espigas e os grãos à vista, a cabeça do trigo e a do joio com ≥ 40 de diferença de luminância
  if (_campo && J_E.visible && _campo.espiga > 0.5 && _campo.graos > 0.5) { const d = Math.abs(lumH(_campo.cabT) - lumH(_campo.cabJ)); if (d < 40) res.caixas.push(`TRIGO e JOIO iguais na tela (Δ luminância das cabeças ${d.toFixed(0)} < 40)`); }
  for (const [T, J] of [[TRIGO_X, JOIO_X], [TRIGO_X2, JOIO_X2]]) if (visivel(T) && visivel(J) && T.userData.e.visible && J.userData.e.visible) { const d = Math.abs(lumH(T.userData.e.material.color.getHex()) - lumH(J.userData.e.material.color.getHex()));
    if (d < 40) res.caixas.push(`TRIGO e JOIO (espécimes) iguais na tela (Δ ${d.toFixed(0)} < 40)`); }
  // (Z2 · conteúdo) o INIMIGO é um vulto discreto: rosto sem raiva nem susto, nada na mão (nem dedo apontado, cajado ou lança)
  if (vk.includes('inimigo')) { const po = _pose.inimigo || {}; if (RAIVA.includes(po.e)) res.caixas.push(`INIMIGO com rosto ameaçador ('${po.e}')`);
    if (po.dedo || po.cajado || po.lanca) res.caixas.push('INIMIGO com algo na mão (dedo/cajado/lança): sem arma nem ameaça'); }
  // (Z3 · conteúdo) FOGO só LONGE e PEQUENO: ninguém (nenhum cartão) a menos de 15 m da fogueira; a chama com ≤ 6% da altura do quadro
  if (visivel(FOGO)) { for (const k of vk) { const d = cards[k].m.position.distanceTo(FOGO.position); if (d < 15) res.caixas.push(`FOGO perto de ${k} (${d.toFixed(1)} m < 15)`); }
    const a = altObj(CHAMAS); if (a > 0.06) res.caixas.push(`FOGO grande demais (${(a * 100).toFixed(1)}% da altura > 6%)`); }
  // (Z4 · regras 46/16) o FERMENTO: na mão (pega a ≤ 2,5%), caindo na gamela ou dentro dela — nunca parado no ar
  if (visivel(FERM) && !_segura.some(s => s.nome === 'fermento')) { const Pf = GAM.position.clone().add(V3(0.02, 0.105, 0.03)), d = FERM.position.distanceTo(Pf);
    if (d > 0.06 && !(_t > 43.5 && _t < 43.75)) res.caixas.push(`FERMENTO solto no ar (${(d * 100).toFixed(0)} cm da gamela, sem mão)`); }
  // (Z5 · regras 21/47) a MULHER sem nada de sensual: nem bico, nem olhar de canto, nem sobrancelha assimétrica
  if (vk.includes('mulher') && CARINHO_PROIBIDO.includes((_pose.mulher || {}).e)) res.caixas.push(`MULHER com a expressão '${_pose.mulher.e}' (proibida: lição 047)`);
  // (Z6 · regras 20/79) ANJO = silhueta de LUZ, sem rosto e SEM as orelhas do cartão
  for (const k of vk) { const po = _pose[k] || {}; if (po.luz && !po.semOrelhas) res.caixas.push(`ANJO ${k} com as orelhas do cartão (regra 79)`); }
  // (Z7 · regra 59) a parábola (o dono, os servos, o inimigo, a mulher, os anjos) só DENTRO da moldura dourada; Jesus, o que conta, sempre fora dela
  if (vk.some(k => PARABOLA.includes(k)) && !MOLDURA.visible) res.caixas.push('PARÁBOLA sem a moldura dourada (regra 59)');
  if (vk.includes('jesus') && MOLDURA.visible) res.caixas.push('JESUS dentro da moldura da parábola');
  // (Z8 · regras 112/169) a SEMENTE que caiu fica NO CHÃO (nunca parada no ar depois do pouso)
  for (const s of _sems) if (s.chao && s.m.position.y > 0.07) { res.caixas.push(`SEMENTE parada no ar (${s.m.position.y.toFixed(2)} m)`); break; }
  // (Z9 · regra 186) o PÁSSARO-símbolo de PERFIL: o eixo do corpo (bico → rabo) quase paralelo à tela (≤ 35° de profundidade)
  for (const Pb of _passaros) { if (!visivel(Pb)) continue; const ax = V3(1, 0, 0).applyQuaternion(Pb.getWorldQuaternion(new THREE.Quaternion())), v = cam.position.clone().sub(Pb.getWorldPosition(new THREE.Vector3())).normalize(), a = Math.asin(Math.min(1, Math.abs(ax.dot(v)))) * 180 / Math.PI;
    if (a > 35) { res.caixas.push(`PÁSSARO de frente/de costas (${a.toFixed(0)}° > 35°: perde a silhueta, regra 186)`); break; } }
  // (Z11 · v100 rev, regras 3/4/82/183) o 'NÃO' do dono: a palma aberta à frente do PEITO (u 235–400), a ≥ 2/3 do cinto (v 610) ao queixo (v 430)
  if (_nao && cards[_nao.k].m.visible) { const po = _pose[_nao.k], [u, v] = bracoPos(po.arms, _nao.sd).mao, fr = (610 - v) / (610 - (430 + 58 * Math.min(1, po.queixo || 0) - 26 * (po.ergue || 0)));
    if (!po.palmas) res.caixas.push(`NÃO de ${_nao.k} sem a palma aberta`);
    if (u < 235 || u > 400 || fr < 2 / 3) res.caixas.push(`NÃO de ${_nao.k} fora do peito (u ${u.toFixed(0)}, ${fr.toFixed(2)} do cinto ao queixo < 2/3)`); }
  // (Z12 · v100 rev) nenhum PÉ de trigo/joio entre a câmera e a MÃO do gesto (a mão que fala, segura ou diz "não"): pé a < 8 cm do raio câmera → mão e mais alto que o raio ali
  if (_maoGesto && _campo && cards[_maoGesto.k].m.visible && _pose[_maoGesto.k]) { const H = maoW(_maoGesto.k, _maoGesto.sd), qh = proj(H.x, H.y, H.z), dH = cam.position.distanceTo(H); let hit = null; const [uM, vM] = bracoPos(_pose[_maoGesto.k].arms, _maoGesto.sd).mao, E = poseCartao(_maoGesto.k, uM + 40, vM), rM = Math.abs(proj(E.x, E.y, E.z)[0] - qh[0]) * W / 2;   /* a palma inteira (≈ 40 px do desenho para cada lado) */
    // pela TELA: um pé mais perto da câmera que a mão, com a haste passando a < 3% da largura da mão e o topo acima dela, esconde a mão
    for (const [L, g] of [[PL_T, _campo.gT], [PL_J, _campo.gJ]]) { if (g < 0.01) continue; for (const [x, z, h] of L) { if (_campo.fora && _campo.fora(x, z)) continue; const P = V3(x, Math.min(H.y, 0.03 + g * h), z); if (cam.position.distanceTo(P) > dH - 0.03) continue;   /* a profundidade medida na altura da mão */
      const qb = proj(x, 0.03, z), qt = proj(x, 0.03 + g * h * 1.02, z); if (qb[2] >= 1 || qt[2] >= 1) continue; if (Math.abs(qt[0] - qh[0]) * W / 2 < rM + 0.03 * W && qt[1] > qh[1] - 0.01 && qb[1] < qh[1]) { hit = [x, z]; break; } } if (hit) break; }
    if (hit) res.caixas.push(`PLANTA na frente da mão de ${_maoGesto.k} (pé em ${hit[0].toFixed(2)}, ${hit[1].toFixed(2)})`); }
  // (Z13 · v100 rev, regras 27/107) a semente de MOSTARDA é MENOR que as pedrinhas em volta (senão lê como moeda ou bola)
  if (visivel(SEM_M)) { const rS = 0.0028 * SEM_M.scale.x, rP = Math.min(...PEDRINHAS); if (rS >= rP) res.caixas.push(`SEMENTE de mostarda maior que as pedrinhas (${(rS * 2000).toFixed(1)} mm ≥ ${(rP * 2000).toFixed(1)} mm)`); }
  // (Z14 · v100 rev, regras 113/156) a MULTIDÃO é o MESMO elenco nos planos 01 e 19 (nenhuma pessoa a mais, a menos ou trocada)
  if (_mult) { const v = vk.filter(k => k !== 'jesus').sort().join(','), e = [...MULT].sort().join(','); if (v !== e) res.caixas.push(`ELENCO da multidão diferente do plano 01 ([${v}] ≠ [${e}])`); }
  // (Z15 · v100 rev) quem SAI pela borda (_sai) só anda para FORA: o x na tela nunca volta
  if (_sai && _partida) { for (const k of _sai.ks) { const x = _partida[k]; if (x === undefined) continue; const a = _saiAnt[k];
    if (a && Math.abs(_t - a.t) <= 0.001) { if (a.err) res.caixas.push(a.err); continue; }   /* o AUDIT roda a auditoria duas vezes no mesmo t: repete o resultado */
    const err = a && a.cena === _cena && _t - a.t > 0.001 && _t - a.t < 0.04 && x < a.x - 1e-4 ? `SAÍDA: ${k} volta para dentro` : null; if (err) res.caixas.push(err); _saiAnt[k] = { t: _t, cena: _cena, x, err }; } }
  // (Z10 · regras 13/194) quem BRILHA como o sol: o brilho atrás do cartão (Q3) e a cor do rosto constante (checaCor) — e o brilho NUNCA acima da cabeça (auréola) já no bloco [055]
}

// ═════════ [108] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…; partes/testes.sh) ═════════
//   de 104 (aprovada, a mais completa): V11 (o que a mão segura fica preso a quem segura NESTE quadro), W11 (brilho preso ao cartão neste quadro), W12 (mão no meio com o
//   cotovelo para fora, regra 197), W13 (mão a ≥ 3% do contorno DESENHADO da própria cabeça/barba, regra 199), W16 (objeto a ≥ 5% das bordas) e a família da expressão
//   no corte (em jumpCut); de 106: BRAÇOS EM X (na regra X geral); de 098: a luz nunca na frente de um rosto e o PULSO redondo
let _bordAnt = {}, _scen = null, _levIni = null;
function auditoria108(res, vis) {
  const vk = vis.map(([k]) => k);
  const fw = cam.getWorldDirection(new THREE.Vector3());
  const naFrenteDe = (P, k) => { const m = cards[k].m, a = yawDe(m); return (P.x - m.position.x) * Math.sin(a) + (P.z - m.position.z) * Math.cos(a); };
  const fpx = d => 1 / Math.tan(cam.fov * Math.PI / 360) / Math.max(0.3, d);
  // (A1 · regra 196) SENTADO DE FRENTE LÊ EM PÉ: ninguém senta; AJOELHADO só o fiel nos planos 12 e 16 (câmera alta ≥ 35°: regra geral 1/57)
  for (const k of vk) { const po = _pose[k] || {}; if ((po.sd || 0) > 0.01) { const m196 = sentado196(k); if (m196) res.caixas.push(`${k} SENTADO ${m196} (regra 196: lê em pé)`); }
    if ((po.aj || 0) > 0.01 && !(_ajoelha && _ajoelha.k === k)) res.caixas.push(`${k} AJOELHADO fora de hora (na 139 só o servo, só nos planos do pedido: _ajoelha)`);   // [139] o servo que se joga no chão (09/11a); a câmera ≥ 35° e as solas continuam conferidas   // [118] a exceção do fiel nos planos 12/16 da 108 saiu
    if ((po.aj || 0) > 0.4 && !po.solas) res.caixas.push(`${k} AJOELHADO sem as solas à vista (regra 53)`); }
  // (A2 · regras 13/28, de 098 E1) a LUZ de Deus/Cristo (glows 'p'/'e') NUNCA na frente de um rosto: onde o brilho cobre o rosto de alguém na tela, fica ATRÁS do cartão
  for (const tp of ['e', 'p']) for (const m of POOLS[tp]) { if (!m.visible || m.material.opacity < 0.03) continue; const g = proj(m.position.x, m.position.y, m.position.z); if (g[2] >= 1) continue;
    const f = fpx(cam.position.distanceTo(m.position)), rx = 0.4 * m.scale.x * f / (W / H), ry = 0.4 * m.scale.y * f;
    for (const [k] of vis) { const F = rostoCartao(k), q = proj(F.x, F.y, F.z); if (((q[0] - g[0]) / rx) ** 2 + ((q[1] - g[1]) / ry) ** 2 >= 1) continue;
      if (naFrenteDe(m.position, k) > -0.03) { res.caixas.push(`LUZ NA FRENTE do rosto de ${k} (precisa ficar atrás do cartão: regra 13)`); break; } } }
  // (A3 · regras 28/79/116, de 098 E2) o PULSO: REDONDO (≤ 1,3), o miolo não mais largo que os ombros, ATRÁS do cartão e abaixo do topo da cabeça
  for (const m of _ondas) { if (!m.visible || m.material.opacity < 0.03) continue; const k = m.userData.ondaDe; if (!k || !cards[k].m.visible) continue;
    const raz = Math.max(m.scale.x, m.scale.y) / Math.min(m.scale.x, m.scale.y); if (raz > 1.3) res.caixas.push(`PULSO alongado (proporção ${raz.toFixed(2)} > 1,3: lê como asas)`);
    if (0.5 * m.scale.x > 0.6 * cards[k].m.scale.x + 1e-6) res.caixas.push(`PULSO mais largo que os ombros de ${k}`);
    if (naFrenteDe(m.position, k) > -0.03) res.caixas.push(`PULSO NA FRENTE de ${k}`);
    const T = topoCartao(k); if (m.position.y + 0.4 * m.scale.y > T.y - 0.1) res.caixas.push(`PULSO passa do topo da cabeça de ${k} (coroa: regra 116)`); }
  // (A4 · "nada poderá separar") nos planos da 2ª lista, a LUZ fica EM VOLTA do fiel em TODO quadro: o contraluz dele visível (opacidade ≥ 0,15) e atrás do cartão
  if (_luzEmVolta) { const k = _luzEmVolta.k; const gs = POOLS.p.filter(m => m.visible && m.userData.luzDe === k && m.material.opacity >= 0.1);
    if (!cards[k].m.visible) res.caixas.push(`LUZ EM VOLTA: ${k} fora do quadro`); else if (!gs.length) res.caixas.push(`LUZ EM VOLTA de ${k} sumiu ("nada poderá separar")`);
    else for (const g of gs) if (naFrenteDe(g.position, k) > -0.03) { res.caixas.push(`LUZ EM VOLTA de ${k} NA FRENTE do cartão`); break; }
    else if (Math.hypot(g.position.x - cards[k].m.position.x, g.position.z - cards[k].m.position.z) > 0.6) { res.caixas.push(`LUZ EM VOLTA longe de ${k} (posta com a posição de outro quadro)`); break; } }
  // (A5 · conteúdo) sem raiva em ninguém; Deus e Cristo só como luz (figura de luz só os dois anjos); nenhuma LETRA (rolo de traços proibido); nada de ARMA ou ameaça
  for (const k of vk) { const po = _pose[k] || {};
    if (RAIVA.includes(po.e)) res.caixas.push(`${k} com cara de raiva ('${po.e}')`);
    if (po.luz && !['anjo1', 'anjo2'].includes(k)) res.caixas.push(`FIGURA DE LUZ ${k}: Deus e Cristo só como luz`);
    if (po.decreto || po.perg) res.caixas.push(`${k} com rolo de TRAÇOS (lê como escrita)`);
    if (po.dedo || po.lanca || po.cajado) res.caixas.push(`${k} com algo apontado/na mão (dedo, lança, cajado): "espada" e "perseguição" sem arma nem ameaça`); }
  // (A6 · "mais que vencedores") de pé (nada de joelho), o ROSTO ERGUIDO (≥ 0,25) e o BRILHO atrás do peito
  if (_vencedor && _t >= _vencedor.desde) { const po = _pose[_vencedor.k] || {};
    if ((po.aj || 0) > 0.01 || (po.sd || 0) > 0.01) res.caixas.push('VENCEDOR não está de pé');
    if ((po.ergue || 0) < 0.25) res.caixas.push(`VENCEDOR sem o rosto erguido (ergue ${(po.ergue || 0).toFixed(2)} < 0,25)`);
    if (po.e !== 'alegre') res.caixas.push(`VENCEDOR sem o sorriso ('${po.e}')`); }   // [rev 5] sem brilho no 17 (a luz não chega antes da coluna): a vitória lê no rosto erguido e no sorriso
  // [rev 5/6] (A18c) HALO ANTES DA FONTE: enquanto a PONTA do feixe que desce ainda está ACIMA do topo da cabeça de quem ele vai cobrir, nenhum brilho/luz atrás dele (opacidade > 0)
  if (_feixe) { const k = _feixe.k, top = topoCartao(k).y;
    if (_feixe.ponta > top + 0.02) { const gs = Object.values(POOLS).flat().filter(g => g.visible && !g.userData.feixe && (g.userData.dono === k || g.userData.luzDe === k) && g.material.opacity > 0);
      if (gs.length) res.caixas.push(`HALO em ${k} ANTES da coluna de luz chegar (ponta ${(_feixe.ponta - top).toFixed(2)} m acima da cabeça, ${gs.length} brilho(s), opacidade ${Math.max(...gs.map(g => g.material.opacity)).toFixed(3)}): a luz não pousa antes da fonte`); } }
  // (A7 · "morte" sem corpo) no insert da lamparina NINGUÉM no quadro; depois que a chama se apaga, a LUZ CONTINUA (≥ 0,3) e a chama não volta
  if (_vela) { if (vk.length) res.caixas.push(`MORTE: gente no quadro da lamparina (${vk.join(', ')})`);
    if (_vela.kc >= 0.999 && CHAMA2.visible) res.caixas.push('MORTE: a chama volta depois de apagar');
    if (_vela.kc >= 0.999 && _vela.luz < 0.3) res.caixas.push('MORTE: a luz NÃO continua depois da chama (precisa continuar)'); }
  // (A8 · regras 17/112 + conteúdo) o MURINHO só desaba com NINGUÉM a menos de 1,5 m dele; as pedras param NO CHÃO (nada parado no ar) e caem para LONGE do fiel
  if (_murinho) { const caiu = PEDRAS_M.some(p => p.position.distanceTo(p.userData.P0) > 0.01);
    if (caiu) for (const k of vk) { const P = cards[k].m.position, d = Math.max(0, Math.abs(P.x - MURINHO.x) - 1.1) + 0 * P.z, dz = Math.max(0, Math.abs(P.z - MURINHO.z) - 0.23), dd = Math.hypot(d, dz);
      if (dd < 1.5) res.caixas.push(`MURINHO desaba com ${k} a ${dd.toFixed(2)} m (< 1,5)`); }
    PEDRAS_M.forEach((p, i) => { const a = _t - _murinho.t0 - i * 0.11, tq = Math.sqrt((p.userData.P0.y - 0.13) / 4.9); if (a > tq + 0.02 && p.position.y > 0.14) res.caixas.push(`PEDRA ${i} parada no ar (${p.position.y.toFixed(2)} m)`);
      for (const k of vk) if (p.position.distanceTo(cards[k].m.position) < 1.2) res.caixas.push(`PEDRA ${i} cai perto de ${k}`); }); }
  // (A9 · regras 13/50) a TEMPESTADE e a CHUVA nunca sobre um rosto nem sobre uma cabeça: a nuvem e a ponta de cada pingo ficam fora do círculo da cabeça (raio 0,32 m) na tela
  if (visivel(TEMP)) for (const [k] of vis) { const F = rostoCartao(k, 0, -40), q = proj(F.x, F.y, F.z), E = rostoCartao(k, 160, -40), qe = proj(E.x, E.y, E.z), r = Math.hypot((qe[0] - q[0]) * W, (qe[1] - q[1]) * H) / 2 * 1.1;
    let hit = null; for (const m of [...TEMP.children]) { if (!m.visible) continue; const P = m.getWorldPosition(V3(0, 0, 0)); const pts = m.geometry.type === 'CylinderGeometry' ? [-0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75].map(y => m.localToWorld(V3(0, y, 0))) : [P];   // [rev 1] o pingo INTEIRO (da ponta de cima à de baixo)
      for (const Pt of pts) { const a = proj(Pt.x, Pt.y, Pt.z); if (a[2] >= 1) continue; let rr = 0; if (m.geometry.type !== 'CylinderGeometry') { const b = Pt.clone().add(V3(0, m.geometry.parameters.radius * m.scale.y * TEMP.scale.y, 0)), qb = proj(b.x, b.y, b.z); rr = Math.abs(qb[1] - a[1]) * H / 2; }
        if (Math.hypot((a[0] - q[0]) * W / 2, (a[1] - q[1]) * H / 2) < r + rr) { hit = m.geometry.type === 'CylinderGeometry' ? 'CHUVA' : 'NUVEM'; break; } } if (hit) break; }
    if (hit) res.caixas.push(`${hit} da tempestade sobre a cabeça de ${k}`); }
  // (A10 · regras 16/93) a TIGELA VAZIA fica NA mão em concha (≤ 2,5% da largura) e vazia; a PENA na mão (escrevendo) ou deitada no tampo, nunca no ar; a mão no ROLO enquanto fecha
  const dTela = (A, Bp) => { const a = proj(A.x, A.y, A.z), b = proj(Bp.x, Bp.y, Bp.z); return Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2; };
  if (_tigela && visivel(TIG)) { const po = _pose[_tigela.k]; if (!po || !(po.concha === true || po.concha === 'e')) res.caixas.push('TIGELA sem a mão em concha');
    const Hm = maoW(_tigela.k, -1), P = TIG.getWorldPosition(V3(0, 0, 0)); if (dTela(Hm, P) > 0.025) res.caixas.push(`TIGELA fora da mão (${(dTela(Hm, P) * 100).toFixed(1)}%)`); }
  if (visivel(PENA)) { const P = _escreve ? PENA.localToWorld(V3(0, 0.06, 0)) : PENA.getWorldPosition(V3(0, 0, 0)); if (_escreve) { if (dTela(maoW('paulo', 1), P) > 0.04) res.caixas.push(`PENA fora da mão de paulo (${(dTela(maoW('paulo', 1), P) * 100).toFixed(1)}%)`); }
    else if (Math.abs(P.y - ESCR_H - 0.012) > 0.02) res.caixas.push(`PENA solta no ar (${P.y.toFixed(2)} m)`); }
  if (_fechaRolo && _fechaRolo.ativo && cards.paulo.m.visible) { const d = dTela(maoW('paulo', 1), _fechaRolo.P); if (d > 0.025) res.caixas.push(`ROLO anda sem a mão de paulo (${(d * 100).toFixed(1)}% > 2,5%: regra 16)`); }
  // (A11 · regras 76/127/177, a checagem de INSERT de 104 adaptada) no INSERT: nenhuma pessoa pela metade (ou inteira ou fora), os objetos do insert a ≥ 5% das bordas e sem SALTO
  //   (> 5% da largura de um quadro para o seguinte)
  if (_insert) { for (const [k] of vis) { let den = 0, fo = 0; for (const u of [80, 300, 520]) for (const v of [150, 455, 960]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) den++; else fo++; }
      if (den && fo) res.caixas.push(`INSERT com ${k} pela metade (regra 76)`); }
    if (_obj) { const c = caixaTela(_obj[1]); if (c && (c.x0 < -0.9 || c.x1 > 0.9 || c.y0 < -0.9 || c.y1 > 0.9)) res.caixas.push(`${_obj[0]} a menos de 5% da borda (insert)`);
      if (c) { const cx = (c.x0 + c.x1) / 2, cy = (c.y0 + c.y1) / 2, A = _insAnt;
        if (A && Math.abs(_t - A.t) <= 0.001) { if (A.err) res.caixas.push(A.err); }
        else { const d = A && A.cena === _cena && _t - A.t > 0.001 && _t - A.t < 0.05 ? Math.hypot(cx - A.x, (cy - A.y) * H / W) / 2 : 0, err = d > 0.05 ? `OBJETO do insert SALTA ${(d * 100).toFixed(0)}% da largura num quadro` : null; if (err) res.caixas.push(err); _insAnt = { t: _t, cena: _cena, x: cx, y: cy, err }; } } } }
  // (A12 · regra 63) LEVANTAR: o topo da cabeça sobe ≥ 15% da altura da TELA entre o início (de joelhos) e o fim do plano 16
  if (_levantaF && cards.fiel.m.visible) { const T = topoCartao('fiel'), qy = proj(T.x, T.y, T.z)[1];
    if (!_levIni || _levIni.cena !== _cena || _t < _levIni.t - 1e-6) _levIni = { cena: _cena, t: _t, y: qy, real: _t <= _levantaF.a0 + 0.05 };   // [rev 1] a 1ª medida NA TELA (de joelhos)
    if (_t >= _levantaF.b - 0.05) { let d, como;
      if (_levIni.real) { d = (qy - _levIni.y) / 2; como = 'medida na tela'; }
      else { const po = _pose.fiel, s0 = { ...po }; const topo = aj => { _pose.fiel = { ...s0, aj, ergue: 0, queixo: 0 }; const T2 = topoCartao('fiel'), q = proj(T2.x, T2.y, T2.z); _pose.fiel = po; return q[1]; }; d = (topo(0) - topo(1)) / 2; como = 'pela pose'; }
      if (d < 0.15) res.caixas.push(`LEVANTA: a cabeça sobe só ${(d * 100).toFixed(1)}% da tela (< 15%, ${como})`); } }
  // (V11 · regra 16) o que a mão segura (bolsa, cesto, peixe, vaso, rolo, corda) fica PRESO à mão de quem segura neste quadro: o ponto de pega a ≤ 0,7 m (no chão) do cartão dele
  for (const s of _segura) { const P = cards[s.dono] && cards[s.dono].m.position; if (!P || !cards[s.dono].m.visible) { res.caixas.push(`${s.nome} seguro por ${s.dono}, que não está no quadro`); continue; }
    if (Math.hypot(s.P.x - P.x, s.P.z - P.z) > 0.7) res.caixas.push(`${s.nome} longe de ${s.dono} (posto com a posição de outro quadro)`); }
  // (W11 · de 101, revisão v102, generalizada) TODO brilho preso a um cartão (o dono do glow) fica a ≤ 0,8 m (no chão) desse cartão NESTE quadro: posto antes do pessoa(),
  //   ele ficaria no lugar do quadro anterior e sumiria no 1º quadro de cada plano e de cada fatia do render (regra 198)
  for (const g of GLOWS) { if (!g.visible || !g.userData.dono || g.material.opacity <= 0.02) continue; const c = cards[g.userData.dono]; if (!c || !c.m.visible) { res.caixas.push(`BRILHO de ${g.userData.dono} sem o cartão no quadro`); continue; }
    if (Math.hypot(g.position.x - c.m.position.x, g.position.z - c.m.position.z) > 0.8) { res.caixas.push(`BRILHO de ${g.userData.dono} longe dele (posto com a posição de outro quadro)`); break; } }
  // (W12 · de 101, regra 197) MÃO no MEIO do caminho (entre o cinto, v 610, e 2/3 até o queixo, v 490) com o COTOVELO PARA FORA (≥ 45 px além da mão) por mais de 0,2 s (6 quadros) = ERRO;
  //   mãos postas de propósito (ora) e figuras de luz ficam fora
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms || po.ora || po.luz) continue;
    for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), id = k + sd, A = _meio[id], dentro = b.mao[1] > 490 && b.mao[1] < 610 && sd * (b.cot[0] - b.mao[0]) >= 45 && sd * (b.cot[0] - OMBRO[sd]) >= 40;   /* [de 105 revisão · v106] "para FORA" = além da linha do ombro; o cotovelo JUNTO do corpo (a mão no peito aprovada) não conta */
      if (A && Math.abs(_t - A.t) <= 0.001) { if (A.err) res.caixas.push(A.err); continue; }
      const n = dentro ? ((A && A.cena === _cena && _t - A.t > 0.001 && _t - A.t < 0.05) ? A.n + 1 : 1) : 0, err = n > 6 ? `MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} no meio (v ${b.mao[1].toFixed(0)}, abaixo de 2/3 do cinto ao queixo) com o cotovelo para fora por ${n} quadros (regra 197)` : null;
      if (err) res.caixas.push(err); _meio[id] = { t: _t, cena: _cena, n, err }; } }
  // (W13 · revisão v105, regras 3/132/183) MÃO a menos de 3% da largura do contorno DESENHADO da própria cabeça (com a barba): lê como coçar a barba ou "oi"
  //   (a R2 herdada só via mão ACIMA do ombro; a B3 só via palma aberta: a mão no peito logo abaixo da barba escapava das duas)
  //   [revisão 2] medida entre a PONTA DE CIMA da mão desenhada (punho: 19 px; concha: 26 px; palma aberta: 64 px × palmasK) e o contorno desenhado da cabeça com o cabelo
  //   comprido e a barba (o bloco escuro desce até v 470 em toda a largura quando o cabelo é comprido; só a barba: v 452), em pixels da TELA
  for (const [k] of vis) { const po = _pose[k], D = ELENCO[k]; if (!po || !po.arms || po.luz || po.frente || !D) continue;
    const top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178, dv = (po.aceno || 0) + 58 * Math.min(1, po.queixo || 0), cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
    const s0 = poseCartao(k, 300, 400), s1 = poseCartao(k, 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;   // pixels da tela por pixel do cartão
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao, rTop = po.palmas === true || po.palmas === (sd < 0 ? 'e' : 'd') ? 64 * (po.palmasK ?? 1) : (po.concha === true || po.concha === (sd < 0 ? 'e' : 'd')) ? 26 : 19;
      const rn = Math.hypot((u - 300 - (po.nega || 0)) / ax, (v - rTop - cv) / ay), d = (rn - 1) * Math.min(ax, ay) * esc;
      if (d < 0.03 * W) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(d / W * 100).toFixed(1)}% do contorno da própria cabeça/barba (< 3%)`); break; } } }
  // (W16 · revisão v105, regra 156) objetos carregados nos planos marcados (_borda5) a ≥ 5% das bordas
  for (const [nome, objs] of _borda5) { const c = caixaTela(objs); if (c && (c.x0 < -0.9 || c.x1 > 0.9 || c.y0 < -0.9 || c.y1 > 0.9)) res.caixas.push(`${nome} a menos de 5% da borda`); }
  // ═════════ [rev 1] checagens novas (cada uma com caso em testeQuebra) ═════════
  // (A13 · regras 109/120/174 · revisão 2) as ARESTAS de QUALQUER bloco do cenário (não só CASAS_A), em TODO plano (dentro de casa também), verticais E horizontais (linhas sobre a
  //   cabeça), contra a parte de CIMA da cabeça: as 12 arestas REAIS de cada caixa (vértices pela matrixWorld: bloco girado vale), amostradas em 24 pontos; um ponto conta se está
  //   ATRÁS do cartão, dentro do quadro, a menos de 4% da largura do contorno da cabeça (ou por trás dela) e APARECE (o raio da câmera até ELE não bate antes em peça opaca: cada
  //   ponto testado, não só um). E o VÃO ESCURO (porta/arco) que pega só um pedaço da cabeça (coque/capuz)
  const prof = P => P.clone().sub(cam.position).dot(fw);
  if (!_scen) { _scen = []; scene.traverse(o => { if (!o.isMesh || o.material === inkMat || !o.geometry) return; let p = o; while (p) { if (Object.values(cards).some(c => c.m === p) || p === TEMP || p === PERG || p === LAMPA2 || p === BROTO2 || p === TIG || p === PENA || p === RAIO || p === ceu || p === CIL_H.G) return; p = p.parent; }
    const tp = o.geometry.type; if (tp !== 'BoxGeometry' && tp !== 'CircleGeometry') return; o.geometry.computeBoundingBox(); const sz = o.geometry.boundingBox.getSize(V3(0, 0, 0)).multiply(o.getWorldScale(V3(0, 0, 0)));
    const escuro = o.material.isMeshBasicMaterial && !o.material.map && !o.material.transparent && (0.299 * o.material.color.r + 0.587 * o.material.color.g + 0.114 * o.material.color.b) < 0.3;
    if (escuro || (tp === 'BoxGeometry' && Math.max(sz.x, sz.y, sz.z) >= 0.8)) _scen.push({ m: o, escuro }); }); }
  { const px = q => [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H], M = 0.04 * W;
    const _rc = new THREE.Raycaster(), oculto = P => { const d = P.clone().sub(cam.position), L = d.length(); _rc.set(cam.position, d.normalize()); _rc.near = 0; _rc.far = Math.max(0, L - 0.05);
      return _rc.intersectObjects(scene.children, true).some(h => { let p = h.object; if (!h.object.isMesh || h.object.material.transparent || h.object.material === inkMat || h.object.material.side === THREE.BackSide) return false;
        while (p) { if (!p.visible || Object.values(cards).some(c => c.m === p) || p === TEMP || p === ceu || p === CIL_H.G) return false; p = p.parent; } return true; }); };
    const ARE = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
    for (const [k] of vis) { if (cards[k].m.material.opacity < 0.5) continue; const T = topoCartao(k), F = rostoCartao(k), E = poseCartao(k, 450, 292), qt = proj(T.x, T.y, T.z), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z);
      if (qt[2] >= 1 || Math.abs(qf[0]) > 1.05) continue; const pf = px(qf), r = Math.abs(qe[0] - qf[0]) * W / 2, ry = Math.abs(px(qt)[1] - pf[1]), dCard = prof(F);
      let achou = null;
      for (const { m, escuro } of _scen) { if (!visivel(m)) continue; const b = new THREE.Box3().setFromObject(m, true); if (b.isEmpty()) continue;
        const cx = (b.min.x + b.max.x) / 2, cz = (b.min.z + b.max.z) / 2; if (cam.position.distanceTo(b.getCenter(V3(0, 0, 0))) > 160 + b.getSize(V3(0, 0, 0)).length() / 2) continue;
        if (escuro) { if (prof(V3(cx, (b.min.y + b.max.y) / 2, cz)) <= dCard) continue; const c = caixaTela([m]); if (!c || c.atras) continue;
          const a0 = px([c.x0, c.y1, 0]), a1 = px([c.x1, c.y0, 0]), hx0 = pf[0] - r, hx1 = pf[0] + r, hy0 = pf[1] - ry, hy1 = pf[1] + ry;
          const ox = Math.max(0, Math.min(hx1, a1[0]) - Math.max(hx0, a0[0])), oy = Math.max(0, Math.min(hy1, a1[1]) - Math.max(hy0, a0[1])), f = ox * oy / ((hx1 - hx0) * (hy1 - hy0));
          const gap = Math.max(a0[0] - hx1, hx0 - a1[0], a0[1] - hy1, hy0 - a1[1]);
          if ((f > 0.02 && f < 0.97) || (f <= 0.02 && gap < 0.01 * W)) { achou = `VÃO ESCURO do cenário encosta na cabeça de ${k} (${(f * 100).toFixed(0)}% da cabeça: lê coque/capuz)`; break; } }
        if (m.geometry.type !== 'BoxGeometry') continue;
        const bb = m.geometry.boundingBox, Vx = [0, 1, 2, 3, 4, 5, 6, 7].map(i => m.localToWorld(V3(i & 4 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 1 ? bb.max.z : bb.min.z)));
        for (const [ia, ib] of ARE) { const A = Vx[ia], Bv = Vx[ib]; const qa = proj(A.x, A.y, A.z), qb = proj(Bv.x, Bv.y, Bv.z);
          if (qa[2] < 1 && qb[2] < 1) { const pa = px(qa), pb = px(qb); if (Math.hypot(pb[0] - pa[0], pb[1] - pa[1]) < 0.03 * H) continue; }   // arestas curtas (ameias, pedrinhas) não contam
          for (let s = 0; s <= 24; s++) { const P = A.clone().lerp(Bv, s / 24), q = proj(P.x, P.y, P.z); if (q[2] >= 1) continue; const p = px(q); if (p[0] < 0 || p[0] > W || p[1] < 0 || p[1] > H) continue;
            if (p[1] > pf[1] + 0.3 * ry) continue;   // só a parte de CIMA da cabeça (testa, topo, orelhas)
            const dn = Math.hypot((p[0] - pf[0]) / r, (p[1] - pf[1]) / ry); if ((dn - 1) * Math.min(r, ry) >= M) continue;
            if (prof(P) <= dCard + 0.05 || oculto(P)) continue;
            const dx = Math.abs((qb[0] - qa[0]) * W), dy = Math.abs((qb[1] - qa[1]) * H), tipo = dy > dx ? 'vertical' : 'horizontal';
            achou = `ARESTA de cenário ${tipo} (bloco em x ${cx.toFixed(1)}, z ${cz.toFixed(1)}, ${(b.max.y - b.min.y).toFixed(1)} m de altura) a ${(Math.max(0, dn - 1) * Math.min(r, ry) / W * 100).toFixed(1)}% da cabeça de ${k} (< 4%: regra 109)`; break; }
          if (achou) break; }
        if (achou) break; }
      if (achou) res.caixas.push(achou); } }
  // (A14 · regras 8/76) o PERGAMINHO inteiro ou fora do quadro (cortado pela borda lê rolo de massa); no plano 19, ≥ 10% da altura (_obj)
  if (visivel(PERG)) { const c = caixaTela([PERG]); if (c && !c.atras) { const dentro = c.x0 >= -1 && c.x1 <= 1 && c.y0 >= -1 && c.y1 <= 1, fora = c.x1 < -1 || c.x0 > 1 || c.y1 < -1 || c.y0 > 1;
    if (!dentro && !fora) res.caixas.push(`PERGAMINHO cortado pela borda (x ${c.x0.toFixed(2)}…${c.x1.toFixed(2)}): inteiro ou fora`); } }
  // (A15 · regra 16) a TIGELA fica NA FRENTE da mão e do braço (mais perto da câmera que o cartão), com a boca clara à vista (vazia: nada de caldo escuro)
  if (_tigela && visivel(TIG)) { const dT = prof(TIG.getWorldPosition(V3(0, 0, 0))), dC = prof(maoW(_tigela.k, -1));
    if (dT > dC - 0.03) res.caixas.push(`TIGELA atrás do braço de ${_tigela.k} (o braço desenhado aparece por dentro dela)`);
    if (!TIG.userData.boca || !TIG.userData.boca.visible) res.caixas.push('TIGELA sem a boca clara (lê caldo/buraco)'); }
  // (A16 · regras 20/79/186, de 092) os ANJOS com as DUAS asas de pena à vista e as pontas das asas dentro do quadro
  for (const k of ANJOS) { if (!cards[k].m.visible) continue; if (ASAS[k].some(a => !visivel(a.m))) { res.caixas.push(`ANJO ${k} sem as asas (lê fantasma: regra 79)`); continue; }
    if (_foco.includes(k)) { const fora = pontasAsas(k).filter(P => { const q = proj(P.x, P.y, P.z); return q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1; }).length; if (fora) res.caixas.push(`ANJO ${k}: ${fora} ponta(s) de asa fora do quadro`); } }
  // (A17 · "morte": a luz que continua NÃO é a lamparina) depois que a chama se apaga, a luz vem de CIMA, de fora do quadro (o topo do raio fora da tela) e longe da chama; nenhum
  //   brilho redondo da lamparina sem chama
  if (_vela && _vela.kc >= 0.999) { if (!RAIO.visible) res.caixas.push('MORTE: sem a luz de cima depois da chama');
    else { const qT = proj(...raioTopo().toArray()), dL = RAIO.position.distanceTo(chamaW2()); if (qT[2] < 1 && qT[1] < 1) res.caixas.push('LUZ DIVINA nasce DENTRO do quadro (precisa vir de fora, de cima)');
      if (dL < 0.12) res.caixas.push(`LUZ DIVINA com a mesma origem da lamparina (${dL.toFixed(2)} m)`); }
    const F = chamaW2(); if (POOLS.q.some(g => g.visible && g.material.opacity > 0.05 && g.position.distanceTo(F) < 0.15)) res.caixas.push('LUZ DA LAMPARINA (redonda) continua sem a chama'); }
  // (A18 · regra 170: a cor lê) a COLUNA de luz em CREME-DOURADO: medida NA TELA acima da cabeça, no eixo da coluna (max−min ≥ 25 com lum < 230; senão lê fumaça/holofote)
  //   [rev 1] e a COR DO MATERIAL de cada camada: sobre o céu azul uma coluna cinza vira azulada na tela (passa na medida de pixel), então a cor própria também precisa de max−min ≥ 25
  if (CIL_H.G.visible && CIL_H.o > 0.05) for (const mm0 of CIL_H.G.children) { const u = mm0.material.uniforms && mm0.material.uniforms.cor; if (!u) continue; const hx = u.value.getHex(), c = [hx >> 16 & 255, hx >> 8 & 255, hx & 255],   // [rev 2] em sRGB (getHex), não nos valores lineares
      mm = Math.max(...c) - Math.min(...c);
    if (mm < 25 || c[0] < c[2]) { res.caixas.push(`COLUNA de luz sem cor no material (RGB ${c.map(v => v.toFixed(0)).join(',')}, max−min ${mm.toFixed(0)} < 25 ou fria): lê fumaça/holofote`); break; } }
  // [rev 3] SEM o portão C.chega: a cor vale também DURANTE A DESCIDA — mede na parte já visível (0,8 m acima da ponta que desce); só a poça espera a chegada
  if (CIL_H.G.visible && CIL_H.o > 0.6 && !_semBrilho) { const P = CIL_H.G.position, T = _perdao ? topoCartao(_perdao.quem) : null, ud = CIL_H.G.children[0].material.uniforms.desce, ponta = ud && ud.value > -50 ? P.y + ud.value + 0.8 : -1e9,
      y = Math.max(T ? Math.min(T.y + 0.7, P.y + 4) : P.y, ponta), q = proj(P.x, y, P.z); res.colunaY = [+y.toFixed(2), +ponta.toFixed(2), +CIL_H.o.toFixed(2)];
    if (y < P.y + 4.4 && q[2] < 1 && Math.abs(q[0]) < 0.95 && Math.abs(q[1]) < 0.95) { const gl = R.getContext(), x0 = Math.round((q[0] + 1) / 2 * W) - 6, y0 = Math.round((q[1] + 1) / 2 * H) - 6, b = new Uint8Array(4 * 144); gl.readPixels(x0, y0, 12, 12, gl.RGBA, gl.UNSIGNED_BYTE, b);
      const c = [0, 0, 0]; for (let i = 0; i < b.length; i += 4) { c[0] += b[i]; c[1] += b[i + 1]; c[2] += b[i + 2]; } c.forEach((v, i) => c[i] = v / 144); const mm = Math.max(...c) - Math.min(...c), lum = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2];
      res.colunaCor = c.map(v => Math.round(v)); if (mm < 25 || lum >= 230) res.caixas.push(`COLUNA de luz sem cor (RGB ${c.map(v => v.toFixed(0)).join(',')}, max−min ${mm.toFixed(0)}, lum ${lum.toFixed(0)}): lê fumaça/holofote`);
      // [rev 2] FORA DO EIXO: luz nunca ESCURECE o fundo (lado marrom) nem vira CINZA (max−min < 25 com lum < 230 [rev 3]; era 200): amostras a 0,35 / 0,6 / 0,85 do raio, dos dois lados, contra o fundo a 1,5 raio
      const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), qr = proj(...V3(P.x, y, P.z).addScaledVector(Rt, CIL_H.r).toArray()), Rpx = Math.abs(qr[0] - q[0]) * W / 2;
      const amostra = (x, yy) => { if (x < 4 || x > W - 5) return null; const bb = new Uint8Array(4 * 64); gl.readPixels(Math.round(x) - 4, yy - 4, 8, 8, gl.RGBA, gl.UNSIGNED_BYTE, bb); const cc = [0, 0, 0]; for (let i = 0; i < bb.length; i += 4) { cc[0] += bb[i]; cc[1] += bb[i + 1]; cc[2] += bb[i + 2]; } return cc.map(v => v / 64); };
      const lumC = cc => 0.299 * cc[0] + 0.587 * cc[1] + 0.114 * cc[2], xc = (q[0] + 1) / 2 * W, yc = y0 + 6;
      for (const sd of [-1, 1]) { const fundo = amostra(xc + sd * 1.5 * Rpx, yc); if (!fundo) continue; let ruim = null;
        for (const kk of [0.35, 0.6, 0.85]) { const cc = amostra(xc + sd * kk * Rpx, yc); if (!cc) continue; const m2 = Math.max(...cc) - Math.min(...cc), l2 = lumC(cc);
          // [rev 3] CINZA até lum 230 (a regra: max−min < 25 com lum < 230); MARROM também pelo MATIZ: quente e saturado (R−G ≥ 25, R−B ≥ 50) bem mais escuro que o núcleo (< 0,8 da lum do eixo),
          //   [rev 4: R ≥ G e R−B ≥ 15 — pega também o marrom-acinzentado 112,93,85 de uma orla de lama] fora da paleta creme-dourada — pega caramelo sobre fundo CLARO, que não escurece o fundo (ex.: 173,121,83 sobre céu lum 100); fundo já quente (tijolo, terra) fica só com o ramo "escurece"
          const quente = cc[0] >= cc[1] && cc[0] - cc[2] >= 15 && l2 < 0.8 * lum && fundo[0] - fundo[2] < 30, escurece = l2 < lumC(fundo) - 4;
          // [rev 4] e nunca MAIS CLARA que o eixo (lum da borda > lum do eixo + 6) nem ESTOURADA (lum ≥ 250 com max−min < 25): a amostra 8×8 a 0,35/0,6/0,85 do raio = uma faixa de ≥ 8 px
          //   (~9% do raio na tela) — um tubo de neon branco em volta do ouro não é luz
          const clara = l2 > lum + 6 || (l2 >= 250 && m2 < 25);
          if (escurece || quente || clara || (m2 < 25 && l2 < 230)) { ruim = `COLUNA de luz com a borda ${escurece ? 'MARROM (escurece o fundo)' : quente ? 'MARROM/CARAMELO (quente e escura fora da paleta da coluna)' : m2 < 25 && l2 < 230 ? 'CINZA' : 'MAIS CLARA que o eixo / ESTOURADA (tubo de neon)'} fora do eixo (a ${kk} do raio: RGB ${cc.map(v => v.toFixed(0)).join(',')}, lum ${l2.toFixed(0)} × fundo ${lumC(fundo).toFixed(0)}, núcleo ${lum.toFixed(0)})`; break; } }
        if (ruim) { res.caixas.push(ruim); break; } } } }
  // [rev 6/7] (A18f · regras 170/128) o FEIXE que desce (as peças 'p' de 105/110), conferido EM TODO QUADRO, também na descida:
  //   · a cor de cada peça (a cor do pool × material.color) com max−min ≥ 25 e quente (R ≥ B)
  //   · NO EIXO, na altura y = máx(topo da cabeça + 0,7; ponta + 0,8): max−min ≥ 25 e lum < 245 (não estoura). [rev 7] Na DESCIDA, assim que o degradê da peça mais baixa
  //     (até 0,6 m abaixo da "ponta") entra no quadro, mede na faixa mais alta À VISTA (a altura do mundo que cai a 95% do alto da tela): eixo E bordas, desde o 1º quadro
  //   · FORA DO EIXO a 0,35 / 0,6 / 0,85 do RAIO REAL do feixe naquela altura (a maior meia-largura das elipses das peças ali, a 80% do degradê), contra o fundo a 1,6 raio,
  //     em DUAS linhas: (1) a do eixo (céu) e (2) [rev 7] a dos OMBROS (topo da cabeça − 0,5 m: o morro/chão atrás), quando o feixe já chegou ali. Nunca escurece, nem CINZA
  //     (max−min < 25 com lum < 230), nem mais clara que o eixo / estourada, nem MARROM/CARAMELO. [rev 7] O marrom/caramelo agora é medido pela LUZ SOMADA (Δ = amostra − fundo,
  //     a luz do feixe é aditiva): com sinal (ΔR ≥ 4) e sem canal estourado, a cor somada precisa ser a da paleta do feixe (ΔG/ΔR ≥ 0,75 — o feixe limpo dá ~0,85–0,92);
  //     laranja/caramelo (ΔG/ΔR < 0,75) = ERRO, em QUALQUER fundo (o ramo antigo, por lum e R−B, ficava cego sobre o morro e sobre luz somada)
  if (_feixe && _feixe.ms.length && !_semBrilho) { const F = _feixe, base = [255, 236, 170];
    for (const m of F.ms) { const hx = m.material.color.getHex(), e = [base[0] * (hx >> 16 & 255) / 255, base[1] * (hx >> 8 & 255) / 255, base[2] * (hx & 255) / 255], mm = Math.max(...e) - Math.min(...e);
      if (mm < 25 || e[0] < e[2]) { res.caixas.push(`COLUNA de luz sem cor no material (RGB ${e.map(v => v.toFixed(0)).join(',')}, max−min ${mm.toFixed(0)} < 25 ou fria): lê fumaça/holofote`); break; } }
    if (F.kd >= 0.999 && !POCA_H.visible && _t > (F.tPoca ?? 36.2)) res.caixas.push('COLUNA de luz sem a POÇA no chão depois de chegar');
    const T = topoCartao(F.k); let y = Math.max(T.y + 0.7, F.ponta + 0.8);
    { let lo = 0, hi = 30; for (let it = 0; it < 30; it++) { const md = (lo + hi) / 2; if (proj(F.P.x, md, F.P.z)[1] > 0.95) hi = md; else lo = md; } if (y > lo && F.ponta - 0.6 <= lo) y = lo; }
    const raio = yy => { let r = 0; for (const m of F.ms) { const hh = 0.5 * m.scale.y, d = (yy - m.position.y) / hh; if (Math.abs(d) < 1) r = Math.max(r, 0.8 * 0.5 * m.scale.x * Math.sqrt(1 - d * d)); } return r; };
    const gl = R.getContext(), lumC = cc => 0.299 * cc[0] + 0.587 * cc[1] + 0.114 * cc[2], Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion);
    const amostra = (x, yy, n = 8) => { if (x < n || x > W - n - 1 || yy < n || yy > H - n - 1) return null; const bb = new Uint8Array(4 * n * n); gl.readPixels(Math.round(x) - n / 2, Math.round(yy) - n / 2, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); const cc = [0, 0, 0]; for (let i = 0; i < bb.length; i += 4) { cc[0] += bb[i]; cc[1] += bb[i + 1]; cc[2] += bb[i + 2]; } return cc.map(v => v / (n * n)); };
    const tela = yy => { const A = V3(F.P.x, yy, F.P.z), q = proj(A.x, A.y, A.z), R0 = raio(yy); if (R0 <= 0.05 || q[2] >= 1 || Math.abs(q[0]) > 0.95 || Math.abs(q[1]) > 0.97) return null;
      const qr = proj(...A.clone().addScaledVector(Rt, R0).toArray()); return { xc: (q[0] + 1) / 2 * W, yc: (q[1] + 1) / 2 * H, Rpx: Math.abs(qr[0] - q[0]) * W / 2, R0 }; };
    const bordas = (L, lum, nome) => { for (const sd of [-1, 1]) { const fundo = amostra(L.xc + sd * 1.6 * L.Rpx, L.yc); if (!fundo) continue;
        for (const kk of [0.35, 0.6, 0.85]) { const cc = amostra(L.xc + sd * kk * L.Rpx, L.yc); if (!cc) continue; const m2 = Math.max(...cc) - Math.min(...cc), l2 = lumC(cc), D = [0, 1, 2].map(i => cc[i] - fundo[i]);
          (res.feixeAm = res.feixeAm || []).push([nome, sd * kk, ...cc.map(v => Math.round(v)), 'Δ', ...D.map(v => Math.round(v))]);
          const escurece = l2 < lumC(fundo) - 4, cinza = m2 < 25 && l2 < 230, clara = lum != null && (l2 > lum + 6 || (l2 >= 250 && m2 < 25)),
            quente = D[0] >= 4 && cc[0] < 250 && cc[1] < 250 && D[1] / D[0] < 0.75;
          if (escurece || cinza || clara || quente) return `COLUNA de luz com a borda ${escurece ? 'MARROM (escurece o fundo)' : cinza ? 'CINZA' : clara ? 'MAIS CLARA que o eixo / ESTOURADA (tubo de neon)' : `MARROM/CARAMELO (a luz somada é laranja, fora da paleta do feixe: ΔG/ΔR ${(D[1] / D[0]).toFixed(2)} < 0,75)`} fora do eixo, linha ${nome} (a ${kk} do raio de ${L.Rpx.toFixed(0)} px: RGB ${cc.map(v => v.toFixed(0)).join(',')}, lum ${l2.toFixed(0)} × fundo ${fundo.map(v => v.toFixed(0)).join(',')}${lum != null ? `, núcleo ${lum.toFixed(0)}` : ''})`; } }
      return null; };
    const L1 = tela(y); res.feixeY = [+y.toFixed(2), +F.ponta.toFixed(2), L1 ? +L1.R0.toFixed(2) : 0];
    if (L1) { const c = amostra(L1.xc, L1.yc, 12); if (c) { const mm = Math.max(...c) - Math.min(...c), lum = lumC(c); res.colunaCor = c.map(v => Math.round(v)); res.colunaLum = Math.round(lum); res.feixeRpx = Math.round(L1.Rpx);
        if (mm < 25 || lum >= 245) res.caixas.push(`COLUNA de luz sem cor no eixo (RGB ${c.map(v => v.toFixed(0)).join(',')}, max−min ${mm.toFixed(0)}, lum ${lum.toFixed(0)}): lê fumaça/holofote`);
        const r1 = bordas(L1, lum, 'do eixo'); if (r1) res.caixas.push(r1);
        const y2 = T.y - 0.5, L2 = F.ponta < y2 - 0.3 ? tela(y2) : null; if (L2) { const r2 = bordas(L2, null, 'dos ombros'); if (r2) res.caixas.push(r2); } } }
  }

}
// ═════════ [118] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar, e um caso no LIMITE: regra 140) ═════════
const BROTO_VERDE = 40, BROTO_SECO_MAX = 0, RAIO_FOLGA = 0.02, RAIO_CONTRASTE = 40;   // RAIO_FOLGA: 2% da altura do quadro; RAIO_CONTRASTE: a terra sob o raio ≥ 40 de luminância acima dela sem o raio (regra 42)   // G − R da haste (0–255): verde ≥ 40; seco ≤ 0 (a haste de origem dá +66, a seca −32)
function auditoria118(res, vis) {
  const vk = vis.map(([k]) => k), fw = cam.getWorldDirection(new THREE.Vector3()), prof = P => P.clone().sub(cam.position).dot(fw);
  const naFrenteDe = (P, k) => { const m = cards[k].m, a = yawDe(m); return (P.x - m.position.x) * Math.sin(a) + (P.z - m.position.z) * Math.cos(a); };
  // (B1 · "misericórdia de todo mundo", regras 61/91) nos planos marcados (_luzTodos), CADA pessoa da lista está no quadro com o SEU contraluz (opacidade ≥ 0,1), atrás do
  //   cartão e junto dele (≤ 0,6 m): a luz para todos não pode deixar ninguém de fora
  if (_luzTodos) for (const k of _luzTodos) { if (!cards[k].m.visible) { res.caixas.push(`LUZ PARA TODOS: ${k} fora do quadro`); continue; }
    const gs = POOLS.p.filter(m => m.visible && m.userData.luzDe === k && m.material.opacity >= 0.1);
    if (!gs.length) { res.caixas.push(`LUZ PARA TODOS: ${k} sem a luz atrás (opacidade < 0,1)`); continue; }
    for (const g of gs) { if (naFrenteDe(g.position, k) > -0.03) { res.caixas.push(`LUZ PARA TODOS: a luz de ${k} NA FRENTE do cartão`); break; }
      if (Math.hypot(g.position.x - cards[k].m.position.x, g.position.z - cards[k].m.position.z) > 0.6) { res.caixas.push(`LUZ PARA TODOS: a luz de ${k} longe dele`); break; } } }
  // (B2 · regra 32: "receber") quem recebe o feixe, depois que ele chega, tem as mãos em CONCHA (as duas palmas para cima) e o feixe está sobre ELE
  if (_recebe) { const po = _pose[_recebe.k] || {};
    if (po.concha !== true) res.caixas.push(`RECEBER: ${_recebe.k} sem as mãos em concha (concha ${JSON.stringify(po.concha ?? null)})`);
    if (!_feixe || _feixe.k !== _recebe.k || _feixe.kd < 0.999) res.caixas.push(`RECEBER: o feixe não chegou a ${_recebe.k}`); }
  // (B3 · regra 80) a luz para UMA pessoa: nenhum OUTRO cartão no cone do feixe (o corpo do outro, ±0,25 m do eixo do cartão, cruzando a meia-largura do feixe na tela)
  if (_feixe && _feixe.ms.length) { const F = _feixe, hw = Math.max(...F.ms.map(m => 0.5 * 0.8 * m.scale.x)), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion);
    const qa = proj(F.P.x, F.P.y, F.P.z), qb = proj(...F.P.clone().addScaledVector(Rt, hw).toArray()), cx = qa[0], rx = Math.abs(qb[0] - qa[0]);
    for (const k of vk) { if (k === F.k) continue; const c = cards[k].m, s = c.scale.x, A = poseCartao(k, 300, 500), qA = proj(A.x, A.y, A.z), qE = proj(...A.clone().addScaledVector(Rt, 0.25 * s).toArray()), r = Math.abs(qE[0] - qA[0]);
      if (qA[2] < 1 && Math.abs(qA[0] - cx) < rx + r) { res.caixas.push(`LUZ PARA UMA PESSOA: ${k} dentro do cone do feixe de ${F.k} (regra 80)`); break; } } }
  // (B4 · [123]) o BROTO do vasinho fica VERDE em TODO quadro em que aparece (nesta história ele não muda: seco num plano e verde no outro seria um "milagre" sem texto)
  if (visivel(BROTO2)) { const c = BROTO2.children[0].material.color, gr = (c.g - c.r) * 255;
    if (gr < BROTO_VERDE) res.caixas.push(`BROTO ainda seco (G−R ${gr.toFixed(0)} < ${BROTO_VERDE}): nesta história ele fica sempre verde`); }
  // (B6 · regra 50, achada na revisão 1: "o feixe cai na parede e não chega ao vaso") num plano marcado (_raioAlvo), a partir de _raioAlvo.desde a parte PLENA do RAIO
  //   (a altura RAIO_PLENO do pé dele, onde o degradê passa de 50%) fica DENTRO da caixa do objeto do insert na tela (com folga de RAIO_FOLGA da altura do quadro em cima e dos
  //   lados): a luz POUSA no objeto, não acaba no ar nem na parede atrás
  if (_raioAlvo && _t >= _raioAlvo.desde - 1e-6 && _t <= (_raioAlvo.ate ?? 1e9) && _obj) { const c = caixaTela(_obj[1]);
    if (!RAIO.visible || RAIO.material.opacity < 0.1) res.caixas.push(`LUZ NO OBJETO: o raio sumiu antes de pousar em ${_obj[0]} (regra 50)`);
    else if (c) { const Lb = RAIO.localToWorld(V3(0, RAIO_PLENO, 0)), q = proj(Lb.x, Lb.y, Lb.z), f = RAIO_FOLGA * 2;
      res.raioPleno = [+q[0].toFixed(3), +q[1].toFixed(3), +c.y1.toFixed(3)];
      if (q[1] > c.y1 + f || q[0] < c.x0 - f || q[0] > c.x1 + f) res.caixas.push(`LUZ NO OBJETO: a ponta plena do raio a ${(Math.max(q[1] - c.y1, c.x0 - q[0], q[0] - c.x1) / 2 * 100).toFixed(1)}% fora de ${_obj[0]} (> ${(RAIO_FOLGA * 100).toFixed(0)}%: a luz não pousa nele, regra 50)`); } }
  // (B6b · regras 42/188, revisão 2: "o pouso do raio na terra sobe só +31") MEDIDO NO PIXEL: a terra do vaso (o centro do broto na tela, 12×12 px) com o raio e sem ele
  //   (o mesmo quadro renderizado duas vezes): a luz que pousa soma ≥ RAIO_CONTRASTE de luminância
  if (_raioAlvo && !_semBrilho && _t >= _raioAlvo.desde - 1e-6 && _t <= (_raioAlvo.ate ?? 1e9) && RAIO.visible) { const c = raioContraste(); res.raioContraste = c == null ? null : +c.toFixed(1);
    if (c != null && c < RAIO_CONTRASTE) res.caixas.push(`LUZ NO OBJETO: a terra sob o raio só +${c.toFixed(0)} de luminância (< ${RAIO_CONTRASTE}: o pouso não se lê, regra 42)`); }
  // (B5, a fileira de 4+, saiu na revisão: nenhum plano da 118 tem grupo de 4 ou mais — o 22 ficou com três; o grupo de 3 segue as regras herdadas de cabeças/vãos)
}

// a luminância que o RAIO soma na terra do vaso (o centro do broto na tela, 12×12 px): o quadro renderizado SEM e COM o raio
function raioContraste() { const P = BROTO2.getWorldPosition(V3(0, 0, 0)), q = proj(P.x, P.y + 0.005, P.z); if (q[2] >= 1 || Math.abs(q[0]) > 0.95 || Math.abs(q[1]) > 0.95) return null;
  const gl = R.getContext(), n = 12, x = Math.round((q[0] + 1) / 2 * W) - n / 2, y = Math.round((q[1] + 1) / 2 * H) - n / 2, bb = new Uint8Array(4 * n * n);
  const lum = () => { gl.readPixels(x, y, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); let s = 0; for (let i = 0; i < bb.length; i += 4) s += 0.299 * bb[i] + 0.587 * bb[i + 1] + 0.114 * bb[i + 2]; return s / (n * n); };
  const v = RAIO.visible; RAIO.visible = false; R.render(scene, cam); const a = lum(); RAIO.visible = v; R.render(scene, cam); return lum() - a; }

// ═════════ [123] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE: regra 140) ═════════
const FEIXE_CONTRASTE = 40;   // a luz de Deus soma ≥ 40 de luminância no pixel (regra 42)
function auditoria123(res, vis) {
  // (B7 · regras 42/188 + lição dos revisores: "luz de Deus fraca ou da cor do fundo é reprovada") MEDIDO NO PIXEL, depois que o feixe CHEGA: (1) no EIXO do feixe acima da
  //   cabeça (topo + 0,35 m: a parede da casa atrás) e (2) no HALO ao lado da cabeça (1,5 raio da cabeça desenhada para o lado sem a escrivaninha), o quadro renderizado COM e
  //   SEM a luz de Deus (as peças do feixe, o halo, o brilho do peito e a poça): a luz soma ≥ FEIXE_CONTRASTE de luminância nos dois pontos
  if (_feixe && _feixe.kd >= 0.999 && !_semBrilho) { const c = feixeContraste(); res.feixeContraste = c;
    for (const nome of ['eixo', 'halo']) { const v = c[nome]; if (v == null) res.caixas.push(`LUZ DE DEUS: o ponto do ${nome} fora do quadro (não se mede)`);
      else if (v < FEIXE_CONTRASTE) res.caixas.push(`LUZ DE DEUS fraca no ${nome}: só +${v.toFixed(1)} de luminância (< ${FEIXE_CONTRASTE}: regra 42, lê da cor do fundo)`); } }
  // (B9 · revisão 1 do v124, regras 128/103/188) a POÇA de luz no chão MEDIDA NO PIXEL (não a declaração POCA_H.visible): a partir de _feixe.tPoca (a hora em que a poça
  //   já pousou: a mesma da checagem herdada da poça), um ponto do chão
  //   0,35 m À FRENTE dos pés (para o lado da câmera: fora do cartão), o quadro SEM e COM a poça: ela soma ≥ POCA_CONTRASTE de luminância sobre o tapete
  if (_feixe && _feixe.kd >= 0.999 && _feixe.tPoca != null && _t >= _feixe.tPoca && !_semBrilho) { const v = pocaContraste(); res.pocaContraste = v;
    if (v == null) res.caixas.push('POÇA de luz: o ponto na frente dos pés fora do quadro (não se mede)');
    else if (v < POCA_CONTRASTE) res.caixas.push(`POÇA de luz fraca/ausente na frente dos pés: só +${v.toFixed(1)} de luminância (< ${POCA_CONTRASTE}: regras 128/188)`); }
  // (B8 · lição dos revisores) a LAMPARINA (fogo) nunca no quadro: confunde com a luz de Deus
  if (visivel(LAMPA2) || visivel(CHAMA2)) res.caixas.push('LAMPARINA no quadro (fogo confunde com a luz de Deus)');
}
const POCA_CONTRASTE = 40;
// o ponto do chão 0,35 m à frente dos pés do cartão (na direção da câmera, no plano do chão) e a luminância (12×12 px) que a POÇA soma ali
function pocaPonto() { const P = cards[_feixe.k].m.position, d = V3(cam.position.x - P.x, 0, cam.position.z - P.z).normalize().multiplyScalar(0.35); return V3(P.x + d.x, POCA_Y, P.z + d.z); }
function pocaContraste() { const G = pocaPonto(), q = proj(G.x, G.y, G.z); if (!(q[2] < 1 && Math.abs(q[0]) < 0.95 && Math.abs(q[1]) < 0.95)) return null;
  const gl = R.getContext(), n = 12, bb = new Uint8Array(4 * n * n), x = Math.round((q[0] + 1) / 2 * W) - n / 2, y = Math.round((q[1] + 1) / 2 * H) - n / 2;
  const lum = () => { gl.readPixels(x, y, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); let s = 0; for (let i = 0; i < bb.length; i += 4) s += 0.299 * bb[i] + 0.587 * bb[i + 1] + 0.114 * bb[i + 2]; return s / (n * n); };
  const v = POCA_H.visible; POCA_H.visible = false; R.render(scene, cam); const a = lum(); POCA_H.visible = v; R.render(scene, cam); return +(lum() - a).toFixed(1); }
// a luminância que a luz de Deus soma (12×12 px) no eixo do feixe acima da cabeça e no halo ao lado dela: o quadro SEM e COM a luz
function feixeContraste() { const k = _feixe.k, T = topoCartao(k), F0 = rostoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qe = proj(E0.x, E0.y, E0.z), r = Math.abs(qe[0] - qf[0]);
  const qa = proj(_feixe.P.x, T.y + 0.35, _feixe.P.z), pts = { eixo: qa, halo: [qf[0] - 1.5 * r, qf[1], qf[2]] };
  const luz = [..._feixe.ms, ...Object.values(POOLS).flat().filter(g => g.visible && (g.userData.dono === k || g.userData.luzDe === k)), POCA_H].filter(m => m.visible);
  const gl = R.getContext(), n = 12, bb = new Uint8Array(4 * n * n), out = {};
  const lum = q => { const x = Math.round((q[0] + 1) / 2 * W) - n / 2, y = Math.round((q[1] + 1) / 2 * H) - n / 2; gl.readPixels(x, y, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); let s = 0; for (let i = 0; i < bb.length; i += 4) s += 0.299 * bb[i] + 0.587 * bb[i + 1] + 0.114 * bb[i + 2]; return s / (n * n); };
  const dentro = q => q[2] < 1 && Math.abs(q[0]) < 0.95 && Math.abs(q[1]) < 0.95;
  luz.forEach(m => m.visible = false); R.render(scene, cam); const a = {}; for (const [nm, q] of Object.entries(pts)) a[nm] = dentro(q) ? lum(q) : null;
  luz.forEach(m => m.visible = true); R.render(scene, cam); for (const [nm, q] of Object.entries(pts)) out[nm] = a[nm] == null ? null : +(lum(q) - a[nm]).toFixed(1);
  return out; }
// ═════════ [128] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE: regra 140) ═════════
//   As lições recentes dos revisores viram regra: o objeto SEGURADO medido no DESENHO (K3 de 122), o objeto SEM APOIO (A1 de 122), a luz declarada medida no PIXEL (L1),
//   a mão no peito só com a checagem ligada (M1), "o mesmo passo" (N1) e a dúvida que não lê louvor (D1, regra 142)
const LUZ_CONTRASTE = 40, BORDA_OBJ = 0.05, PASSO_TOL = 1e-6, OFERTA_DIST = 60, C2_QUADROS = 6, COPA_FOLGA = 0.6;
function auditoria128(res, vis) {
  // (K3 · revisão 2 de 122 "a chave sai pela borda" + lição "pena/pergaminho saindo pela borda", regras 65/156/188) o OBJETO SEGURADO ou de mesa (a PENA, o PERGAMINHO,
  //   o PÃO) MEDIDO NO DESENHO: cada vértice das peças dele projetado na tela; ou ele está inteiro FORA do quadro, ou a ≥ 5% da largura de TODAS as bordas
  for (const [nome, O] of [['a PENA', PENA], ['o PERGAMINHO', PERG], ['o PÃO', PAO12.m]]) { const m = objBorda128(O); if (m !== null && m < BORDA_OBJ) res.caixas.push(`OBJETO ${nome} a ${(m * 100).toFixed(1)}% da borda, medido no desenho (< 5%: regras 65/156)`); }
  // (A1 · revisão 2 de 122 "a estaca flutua", regra 138) OBJETO SEM APOIO: o PÃO à vista está SEMPRE numa mão (registrado em _segura e a pega a ≤ 2,5% da mão: a checagem herdada)
  if (visivel(PAO12.m) && !_segura.some(sg => sg.nome === 'pão')) res.caixas.push('OBJETO SEM APOIO: o pão à vista sem mão nenhuma (regra 138)');
  if (visivel(PAO12.m) && _paoReg && _segura.filter(sg => sg.nome === 'pão').length !== 1) res.caixas.push(`PÃO com ${_segura.filter(sg => sg.nome === 'pão').length} donos no mesmo quadro (regra 46: exatamente um)`);
  // (L1 · lição "luz declarada mas invisível", regras 42/91) a LUZ que cresce atrás de alguém (_luzMente: a renovação, a vontade de Deus, o "por dentro") MEDIDA NO PIXEL:
  //   o quadro renderizado COM e SEM as peças de luz de cada um; no halo ao lado da cabeça (1,5 raio da cabeça desenhada, dos dois lados; o lado coberto por outro cartão
  //   não conta) a luz soma ≥ LUZ_CONTRASTE de luminância no MELHOR lado
  if (_luzMente && !_semBrilho) { const c = luzContraste128(_luzMente.ks); res.luzContraste = c;
    for (const k of _luzMente.ks) { const v = c[k]; if (v == null) res.caixas.push(`LUZ atrás de ${k}: o halo fora do quadro ou coberto dos dois lados (não se mede)`);
      else if (v < LUZ_CONTRASTE) res.caixas.push(`LUZ atrás de ${k} fraca: só +${v.toFixed(1)} de luminância no halo (< ${LUZ_CONTRASTE}: regra 42, lê da cor do fundo)`); } }
  // (M1 · lição "mão no peito baixa com _maoPeito desligado") NINGUÉM põe a mão no peito nesta história sem a checagem dela ligada: mão na caixa do peito (u 235–365,
  //   v 440–540) sem as mãos postas (ora) e sem _maoPeito daquele personagem = ERRO
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz || po.ora || (po.segura && _segura.some(sg => sg.dono === k))) continue;   // [rev 1 v129] o pão SEGURO nas duas mãos à frente do peito não é "mão no peito" (o braço é medido por W12/C1)
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (u >= 235 && u <= 365 && v >= 440 && v <= 540 && !(_maoPeito && _maoPeito.k === k)) { res.caixas.push(`MÃO NO PEITO de ${k} (u ${u.toFixed(0)}, v ${v.toFixed(0)}) sem a checagem _maoPeito ligada`); break; } } }
  // (N1 · "todos no mesmo passo") nos planos da estrada (_anda), quem anda tem a MESMA fase de passo (o mesmo walk) e anda para a MESMA direção (x crescente);
  //   quem PARA (_anda.para) fica parado entre a parada e a volta
  if (_anda && _anda.passo) { const ks = _anda.ks.filter(k => cards[k].m.visible && _pose[k] && _pose[k].walk !== undefined), w = ks.map(k => _pose[k].walk);   // a fase DESENHADA (o _pose de cada um), não a recalculada
    if (w.length > 1 && Math.max(...w) - Math.min(...w) > PASSO_TOL) res.caixas.push(`MESMO PASSO quebrado: fases ${ks.map((k, i) => `${k} ${w[i].toFixed(2)}`).join(', ')}`);
    { const xs = {}; for (const k of _anda.ks) if (cards[k].m.visible) xs[k] = SPx(cards[k].m.position)[0];   // [rev 1 v129] a direção MEDIDA no cartão desenhado, na TELA (px), entre dois quadros seguidos (1/30 s)
      const fq = Math.round(_t * 30); if (Math.abs(_t * 30 - fq) < 0.05) { _n1hist[_cena + '|' + fq] = xs;   // o render é PURO em t: o quadro fq tem sempre o mesmo desenho (a AUDIT pode chamar o render em outra ordem)
        const P = _n1hist[_cena + '|' + (fq - 1)]; if (P) for (const k of Object.keys(xs)) if (P[k] !== undefined && xs[k] - P[k] <= 0) res.caixas.push(`${k} anda para o lado CONTRÁRIO do grupo na tela (Δx ${(xs[k] - P[k]).toFixed(2)} px em 1/30 s)`); } }
    if (_anda.para && _anda.parado && (_pose[_anda.para] || {}).anda) res.caixas.push(`${_anda.para} deveria estar PARADO e ainda anda`); }
  // (D1 · regra 142) a DÚVIDA ("pera… então faz o quê?") se lê no rosto: depois de 'desde', cada um da lista com expressão da família DÚVIDA ou neutra, nunca alegre (louvor)
  if (_duvida && _t >= _duvida.desde) for (const k of _duvida.ks) { const e = (_pose[k] || {}).e; if (cards[k].m.visible && FAMILIA(e) !== 'duvida' && FAMILIA(e) !== 'neutro') res.caixas.push(`DÚVIDA: ${k} com '${e}' (lê ${FAMILIA(e)}, não dúvida: regra 142)`);
    if (cards[k].m.visible && FAMILIA(e) === 'neutro' && _duvida.ks.every(q => FAMILIA((_pose[q] || {}).e) !== 'duvida')) { res.caixas.push('DÚVIDA: ninguém com o rosto de dúvida'); break; } }
  // (O1 · revisão 1 do v129: "entrega" lida como "sei lá") a OFERTA nunca é o gesto da DÚVIDA: as mãos DESENHADAS de quem se oferece ficam a ≥ OFERTA_DIST (unidades do
  //   cartão) das mãos de cada pose de dúvida da série (DUVIDA_POSES: as duas mãos perto = o mesmo gesto), à altura do PEITO (v ≤ 520, nunca na cintura), o rosto ERGUIDO
  //   (≥ 0,3) e o SORRISO (família alegre); e quem está na dúvida (D1) nunca faz a pose da OFERTA
  const maosDe = a => [-1, 1].map(sd => bracoPos({ ...SOLTO_O, ...a }, sd).mao), dist2 = (A, B) => Math.max(...[0, 1].map(i => Math.hypot(A[i][0] - B[i][0], A[i][1] - B[i][1])));
  if (_oferta && _t >= _oferta.desde) { const po = _pose[_oferta.k]; if (po && po.arms) { const m = maosDe(po.arms);
    for (const D of DUVIDA_POSES) { const d = dist2(m, maosDe(D)); if (d < OFERTA_DIST) res.caixas.push(`OFERTA = DÚVIDA: as mãos de ${_oferta.k} a ${d.toFixed(0)} (< ${OFERTA_DIST}) do gesto de "não sei" (lê "sei lá", não entrega)`); }
    for (const [u, v] of m) if (v > 520) { res.caixas.push(`OFERTA com a mão de ${_oferta.k} abaixo do peito (v ${v.toFixed(0)} > 520: na cintura lê "não sei")`); break; }
    if ((po.ergue || 0) < 0.3) res.caixas.push(`OFERTA sem o rosto erguido (ergue ${(po.ergue || 0).toFixed(2)} < 0,3)`);
    if (FAMILIA(po.e) !== 'alegre') res.caixas.push(`OFERTA sem o sorriso ('${po.e}')`); } }
  if (_duvida && _t >= _duvida.desde) for (const k of _duvida.ks) { const po = _pose[k]; if (po && po.arms && cards[k].m.visible && dist2(maosDe(po.arms), maosDe(OFERTA)) < OFERTA_DIST) res.caixas.push(`DÚVIDA com o gesto da OFERTA (${k})`); }
  // (C2 · revisão 1 do v129: o braço do pão em "<", regras 4/133/197) o COTOVELO para DENTRO do peito: o cotovelo desenhado ≥ 40 para o meio além da linha do ombro e a mão
  //   ≥ 40 para FORA do cotovelo (o antebraço volta para fora: um "<" sobre o peito) = ERRO
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
    for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), id = k + sd, A = _c2m[id], dentro = sd * (OMBRO[sd] - b.cot[0]) >= 40 && sd * (b.mao[0] - b.cot[0]) >= 40;
      if (A && Math.abs(_t - A.t) <= 0.001) { if (A.err) res.caixas.push(A.err); continue; }   // a AUDIT pode chamar 2× no mesmo t: repete o veredito
      const n = dentro ? ((A && A.cena === _cena && _t - A.t > 0.001 && _t - A.t < 0.05) ? A.n + 1 : 1) : 0;
      const err = n > C2_QUADROS ? `BRAÇO em "<" de ${k}: o cotovelo ${sd < 0 ? 'esquerdo' : 'direito'} no meio do peito (u ${b.cot[0].toFixed(0)}, ombro ${OMBRO[sd]}) e a mão voltando para fora (u ${b.mao[0].toFixed(0)}) por ${n} quadros` : null; _c2m[id] = { t: _t, cena: _cena, n, err }; if (err) res.caixas.push(err); } }   // o PASSAR de um gesto (≤ 0,2 s, como W12) não conta; PARADO em "<" conta
  // (T2 · revisão 1 do v129, regra 174) COPA de árvore/arbusto ATRÁS de uma cabeça lê cabelo verde ou capuz: nenhuma folhagem (as esferas/cones verdes do CENARIO visível),
  //   projetada na tela, mais LONGE que o cartão e a menos de 0,6 raio do CONTORNO da cabeça desenhada de quem está no quadro
  for (const [k] of vis) { for (const c of CENARIO) { if (!['oliveira', 'palmeira', 'arbusto'].includes(c.tipo)) continue; let vv = true, p = c.g; while (p) { if (!p.visible) vv = false; p = p.parent; } if (!vv) continue;
      let pior = null; for (const m of c.g.children) { const f = copaFolga128(k, m); if (f !== null && (pior === null || f < pior)) pior = f; }
      if (pior !== null && pior < COPA_FOLGA) { res.caixas.push(`COPA de ${c.tipo} atrás da cabeça de ${k} (folga ${pior.toFixed(2)} raio < ${COPA_FOLGA}: lê cabelo/capuz, regra 174)`); break; } } }
}
// o ponto do mundo em PIXELS da tela (x, y de cima para baixo, z de profundidade NDC: ≥ 1 = atrás da câmera)
const SPx = P => { const q = P.clone().project(cam); return [(q.x + 1) / 2 * W, (1 - q.y) / 2 * H, q.z]; };
// a menor distância do objeto DESENHADO às bordas (fração da largura); null = fora do quadro inteiro (ou escondido)
function objBorda128(O) { if (!visivel(O)) return null; const c = cenaTela128([O]); if (!c || c.x1 < 0 || c.x0 > W || c.y1 < 0 || c.y0 > H) return null; return Math.min(c.x0, W - c.x1, c.y0, H - c.y1) / W; }
// [de 122 · revisão 2] os VÉRTICES desenhados de um conjunto de objetos na tela (px): a caixa deles, ou null se nada está à vista ou algo está atrás da câmera
function cenaTela128(objs) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, n = 0, atras = false;
  for (const O of objs) { if (!visivel(O)) continue; O.updateMatrixWorld(true); O.traverse(m => { if (!m.isMesh || !m.visible || !m.geometry.attributes.position) return; const p = m.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) { const q = SPx(V3(p.getX(i), p.getY(i), p.getZ(i)).applyMatrix4(m.matrixWorld)); if (q[2] >= 1) atras = true; x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); n++; } }); }
  return n && !atras ? { x0, x1, y0, y1 } : null; }
// a luminância que a luz de cada um soma (12×12 px) no halo ao lado da cabeça (o melhor dos dois lados não cobertos por outro cartão): o quadro SEM e COM as luzes de TODOS da lista
function luzContraste128(ks) { const luz = Object.values(POOLS).flat().filter(g => g.visible && ks.some(k => g.userData.dono === k || g.userData.luzDe === k || g.userData.ondaDe === k));
  const gl = R.getContext(), n = 12, bb = new Uint8Array(4 * n * n), pts = {};
  const lum = q => { const x = Math.round((q[0] + 1) / 2 * W) - n / 2, y = Math.round((q[1] + 1) / 2 * H) - n / 2; gl.readPixels(x, y, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); let s = 0; for (let i = 0; i < bb.length; i += 4) s += 0.299 * bb[i] + 0.587 * bb[i + 1] + 0.114 * bb[i + 2]; return s / (n * n); };
  const dentro = q => q[2] < 1 && Math.abs(q[0]) < 0.95 && Math.abs(q[1]) < 0.95;
  const coberto = (q, k) => Object.keys(cards).some(o => { if (o === k || !cards[o].m.visible) return false; const a = poseCartao(o, 120, 150), b = poseCartao(o, 480, 960), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z);
    return q[0] > Math.min(qa[0], qb[0]) && q[0] < Math.max(qa[0], qb[0]) && q[1] > Math.min(qa[1], qb[1]) && q[1] < Math.max(qa[1], qb[1]); });
  for (const k of ks) { if (!cards[k].m.visible) { pts[k] = []; continue; } const F0 = rostoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qe = proj(E0.x, E0.y, E0.z), r = Math.abs(qe[0] - qf[0]);
    const T0 = topoCartao(k), qt = proj(T0.x, T0.y, T0.z);   // + o ponto ACIMA da cabeça (0,6 raio acima do topo): quem está no meio da fileira tem os dois lados cobertos pelos vizinhos
    pts[k] = [...[-1, 1].map(s => [qf[0] + s * 1.5 * r, qf[1], qf[2]]), [qt[0], qt[1] + 0.6 * r * W / H, qt[2]]].filter(q => dentro(q) && !coberto(q, k)); }
  luz.forEach(m => m.visible = false); R.render(scene, cam); const a = {}; for (const k of ks) a[k] = pts[k].map(lum);
  luz.forEach(m => m.visible = true); R.render(scene, cam); const out = {}; for (const k of ks) out[k] = pts[k].length ? +Math.max(...pts[k].map((q, i) => lum(q) - a[k][i])).toFixed(1) : null;
  return out; }

// [rev 1 v129] (T2) a folga, em raios da cabeça DESENHADA de k, entre o contorno da cabeça e uma peça de folhagem m (esfera/cone do CENARIO) mais LONGE que o cartão;
//   null = a cabeça fora do quadro, a peça na frente do cartão, atrás da câmera ou não é folhagem (o tronco é cilindro: a regra do tronco é outra)
function copaFolga128(k, m) { if (!m.isMesh || !m.visible || m.geometry.type === 'CylinderGeometry') return null;
  const F0 = rostoCartao(k), E0 = poseCartao(k, 450, 292), qf = SPx(F0), qe = SPx(E0), r = Math.abs(qe[0] - qf[0]), dK = cam.position.distanceTo(F0);
  if (qf[2] >= 1 || qf[0] < -r || qf[0] > W + r || qf[1] < -r || qf[1] > H + r) return null;
  if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere(); m.updateMatrixWorld(true);
  const C = m.geometry.boundingSphere.center.clone().applyMatrix4(m.matrixWorld), sc = m.getWorldScale(V3(0, 0, 0)), R0 = m.geometry.boundingSphere.radius * Math.max(sc.x, sc.y, sc.z) * 0.9, d = cam.position.distanceTo(C);
  if (d <= dK) return null; const q = SPx(C); if (q[2] >= 1) return null;
  const rp = R0 * (H / 2) / Math.tan(cam.fov * Math.PI / 360) / d; return (Math.hypot(q[0] - qf[0], q[1] - qf[1]) - rp - r) / r; }
// ═════════ [133] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE: regra 140) ═════════
//   as regras novas de 127 (B1 MÃO SALTA, B2 BRAÇOS EM W, B2b PUNHOS EM W, E2 CONTRAPLANO), de 129 (D2 DAR DE OMBROS; o OLHO DESENHADO no corte vai no jumpCut) e as
//   próprias desta história (T3 as TÁBUAS lisas, inteiras, apoiadas e com a luz que se VÊ; K4 a bolsa e a tigela medidas no desenho; A2 a água na tigela; P3 punhos juntos)
const BOLSA_ALT_MIN = 0.10, MOEDA_MIN = 0.03, TAB_LUZ_MIN = 40, TAB_CONTRASTE = 40, GLOW_DEGRAU = 8, ROCHA_TINTA_MAX = 40, TAB_ALT_MIN = 0.15, MAO_SALTA = 0.05, W_QUADROS = 3, OMBROS_V2 = 530, OMBROS_V1 = 600, PUNHOS_DIST = 60, CONTRA_LOOK = 0.3;
function auditoria133(res, vis) {
  const vk = vis.map(([k]) => k), f = Math.round(_t * 30);
  // (B1 · de 127, regra 2 + lição "mão que salta entre poses") nenhuma MÃO desenhada SALTA: de um quadro para o seguinte do MESMO plano, cada mão anda no máximo 5% da
  //   largura na TELA
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
    for (const sd of [-1, 1]) { const q = SPx(poseCartao(k, ...bracoPos(po.arms, sd).mao)), id = k + '|' + sd, A = _maoTela133[id + '|' + (f - 1)]; _maoTela133[id + '|' + f] = { cena: _cena, q };
      if (A && A.cena === _cena) { const d = Math.hypot(q[0] - A.q[0], q[1] - A.q[1]) / W; if (d > MAO_SALTA) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} SALTA ${(d * 100).toFixed(1)}% da largura num quadro (> 5%: regra 2)`); break; } } } }
  // (B2 · de 127, regras 2/36) BRAÇOS EM W: os DOIS antebraços erguidos quase na vertical (a mão ≥ 40 acima do cotovelo e o desvio lateral < 0,6 da subida), no desenho
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
    const ergue = sd => { const b = bracoPos(po.arms, sd), sobe = b.cot[1] - b.mao[1]; return sobe >= 40 && Math.abs(b.mao[0] - b.cot[0]) < 0.6 * sobe; };
    if (ergue(-1) && ergue(1)) res.caixas.push(`BRAÇOS EM W: ${k} com os dois antebraços erguidos (regras 2/36)`); }
  // (B2b · de 127) PUNHOS ALTOS EM W: as duas mãos acima de v 575, cada antebraço subindo (≥ 30 acima do cotovelo) e as mãos a ≥ 60 uma da outra, por mais de 3 quadros
  // (P3 · lição "punhos juntos no meio do peito") as DUAS mãos juntas (< 60 uma da outra) no meio do peito (u 220–380, v 440–600) sem mãos postas nem objeto seguro nelas,
  //   por mais de 3 quadros = ERRO (lê como punhos fechados juntos / súplica)
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue; const A = _wAnt133[k + '|' + (f - 1)];
    const b = [-1, 1].map(sd => bracoPos(po.arms, sd));
    const w = b.every(x => x.mao[1] < 575 && x.cot[1] - x.mao[1] >= 30) && Math.abs(b[1].mao[0] - b[0].mao[0]) >= 60;
    const seg = _segura.some(sg => sg.dono === k);
    const p3 = !po.ora && !seg && Math.hypot(b[1].mao[0] - b[0].mao[0], b[1].mao[1] - b[0].mao[1]) < PUNHOS_DIST && b.every(x => x.mao[0] > 220 && x.mao[0] < 380 && x.mao[1] > 440 && x.mao[1] < 600);
    const n = w ? ((A && A.cena === _cena ? A.n : 0) + 1) : 0, n3 = p3 ? ((A && A.cena === _cena ? A.n3 : 0) + 1) : 0; _wAnt133[k + '|' + f] = { cena: _cena, n, n3 };
    if (n > W_QUADROS) res.caixas.push(`PUNHOS ALTOS EM W: ${k} com as duas mãos altas no peito, cada uma do seu lado, por ${n} quadros (> 3)`);
    if (n3 > W_QUADROS) res.caixas.push(`PUNHOS JUNTOS no meio do peito: ${k} por ${n3} quadros (> 3)`); }
  // (D2 · de 129, lição "DAR DE OMBROS") as DUAS palmas para cima abaixo do peito (v > 530) ou UMA palma para cima no quadril (v > 600) = ERRO (lê "sei lá")
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue; const cs = [-1, 1].filter(sd => po.concha === true || po.concha === (sd < 0 ? 'e' : 'd')).map(sd => bracoPos(po.arms, sd).mao[1]);
    if (cs.length === 2 && cs.every(v => v > OMBROS_V2)) res.caixas.push(`DAR DE OMBROS: ${k} com as DUAS palmas para cima abaixo do peito (v ${cs.map(v => v.toFixed(0)).join('/')} > ${OMBROS_V2})`);
    else if (cs.some(v => v > OMBROS_V1)) res.caixas.push(`DAR DE OMBROS: ${k} com a palma para cima no QUADRIL (v ${Math.max(...cs).toFixed(0)} > ${OMBROS_V1})`); }
  // (E2 · de 127, "contraplano com o olhar casado") no contraplano (_contra133), quem responde olha para o lado OPOSTO, na tela, ao do olhar de quem perguntou no fim do
  //   plano anterior (o mesmo valor calculado lá: lookP1), os dois com |look| ≥ 0,3
  if (_contra133) { const lado = -Math.sign(_contra133.look);
    if (Math.abs(_contra133.look) < CONTRA_LOOK) res.caixas.push(`CONTRAPLANO: ${_contra133.de} não olha para o lado no plano anterior (look ${_contra133.look.toFixed(2)})`);
    for (const k of _contra133.ks) { const po = _pose[k]; if (!po || !cards[k].m.visible) continue; if ((po.look || 0) * lado < CONTRA_LOOK) res.caixas.push(`CONTRAPLANO: ${k} não olha para o lado de ${_contra133.de} (look ${(po.look || 0).toFixed(2)})`); } }
  // (K4 · K3 de 128 estendida) a BOLSA e a TIGELA medidas NO DESENHO: inteiras fora do quadro ou a ≥ 5% de todas as bordas
  for (const [nome, O] of [['a BOLSA', BOLSA.m], ['a TIGELA', TIG], ['as TÁBUAS', TABUAS], ['a ROCHA das tábuas', PEDRA_T]]) { const m = objBorda128(O); if (m !== null && m < BORDA_OBJ) res.caixas.push(`OBJETO ${nome} a ${(m * 100).toFixed(1)}% da borda, medido no desenho (< 5%: regras 65/68/156)`); }
  // (A2 · regras 46/138) a bolsa e a tigela à vista estão SEMPRE em exatamente uma mão; a tigela à vista mostra a ÁGUA (regra 93) e fica a ≤ 2,5% da mão em concha do dono
  for (const [nome, O] of [['bolsa', BOLSA.m], ['tigela', TIG]]) { if (!visivel(O)) continue; const n = _segura.filter(sg => sg.nome === nome).length;
    if (!n) res.caixas.push(`OBJETO SEM APOIO: a ${nome} à vista sem mão nenhuma (regra 138)`); else if (n !== 1) res.caixas.push(`${nome.toUpperCase()} com ${n} donos no mesmo quadro (regra 46: exatamente um)`); }
  if (visivel(TIG)) { if (TIG.userData.boca.material !== BOCA_AGUA) res.caixas.push('TIGELA sem a água à vista (regra 93)');
    const sg = _segura.find(s => s.nome === 'tigela'); if (sg) { const Hm = maoW(sg.dono, sg.sd), P = TIG.getWorldPosition(V3(0, 0, 0)), a = SPx(Hm), b = SPx(P), d = Math.hypot(a[0] - b[0], a[1] - b[1]) / W;
      if (d > 0.025) res.caixas.push(`TIGELA fora da mão de ${sg.dono} (${(d * 100).toFixed(1)}% > 2,5%)`); } }
  // (K5 · rev 1 do 06: o jarro fatiado lia "cone de trânsito", regras 68/107) uma PEÇA PEQUENA de cenário (o nicho; a prateleira e os jarros, se voltarem) fica INTEIRA no
  //   quadro ou FORA dele: a caixa na tela não pode atravessar nenhuma borda
  for (const [nome, ms] of PECAS_K5()) { if (!ms.length || !ms.every(m => visivel(m))) continue; const c = caixaTela(ms); if (!c || c.atras) continue;
    const dentro = c.x1 > -1 && c.x0 < 1 && c.y1 > -1 && c.y0 < 1, inteira = c.x0 >= -1 && c.x1 <= 1 && c.y0 >= -1 && c.y1 <= 1;
    if (dentro && !inteira) res.caixas.push(`CENÁRIO FATIADO: ${nome} cortado pela borda (x ${c.x0.toFixed(2)}..${c.x1.toFixed(2)}, y ${c.y0.toFixed(2)}..${c.y1.toFixed(2)}): inteiro ou fora`); }
  // (K6 · rev 1 do 04: a bolsa pequena lia alho/cebola) a BOLSA à vista: ≥ 10% da altura do quadro (do alto das moedas ao fundo) e CADA moeda ≥ 3% da largura, medidas no quadro
  if (visivel(BOLSA.m)) { const q = (u, v) => SPx(ptAdereco(BOLSA, u, v)), a = q(150, MOEDAS[2][1] - MOEDA_RY), b = q(150, 241), h = Math.hypot(a[0] - b[0], a[1] - b[1]) / H;
    const mw = Math.min(...MOEDAS.map(([x, y]) => { const l = q(x - MOEDA_RX, y), r = q(x + MOEDA_RX, y); return Math.hypot(l[0] - r[0], l[1] - r[1]) / W; })); res.bolsa = [+h.toFixed(4), +mw.toFixed(4)];
    if (h < BOLSA_ALT_MIN) res.caixas.push(`BOLSA pequena: ${(h * 100).toFixed(1)}% da altura (< ${BOLSA_ALT_MIN * 100}%: lê alho/cebola, regra 107)`);
    if (mw < MOEDA_MIN) res.caixas.push(`MOEDA pequena: ${(mw * 100).toFixed(2)}% da largura (< ${MOEDA_MIN * 100}%: lê antena, regra 107)`); }
  // (T3 · pedido "tábuas LISAS com luz suave" + regras 20/27/42/138) as TÁBUAS: sem textura nenhuma (nada que leia como letra), EM PÉ sobre a pedra visível (a base delas a
  //   ≤ 1 cm do topo da pedra), ≥ 15% da altura do quadro na palavra "lei" (o insert) e a LUZ atrás delas MEDIDA NO PIXEL (≥ 40 de luminância no melhor ponto ao lado/acima)
  if (_tabuas && visivel(TABUAS)) {
    TABUAS.traverse(m => { if (m.isMesh && m.material && m.material.map && m.material !== inkMat) res.caixas.push('TÁBUAS com textura (traço que pode ler como letra: regra 20)'); });
    // [133 rev 1] APOIADAS: a base no CHÃO (a ≤ 3,2 cm dele) e as COSTAS de cada uma ENCOSTADAS na rocha (algum ponto da face de trás DENTRO do dodecaedro), sem a rocha atravessar a face da frente
    const bb = new THREE.Box3().setFromObject(TABUAS), gap = bb.min.y - CHAO_Y;
    if (!visivel(PEDRA_T) || Math.abs(gap) > 0.012 + 0.02 /* contorno */) res.caixas.push(`TÁBUAS SEM APOIO: a base a ${(gap * 100).toFixed(1)} cm do chão (regra 138)`);
    else { const tr = Math.min(...faceTabuas(-TAB_E / 2).map(dentroRocha)), fr = Math.min(...faceTabuas(TAB_E / 2).map(dentroContorno)); res.tabEncosto = [+tr.toFixed(4), +fr.toFixed(4)];
      if (tr > 0) res.caixas.push(`TÁBUAS SEM APOIO: as costas a ${(tr * 100).toFixed(1)} cm da rocha (não encostam: regra 138)`);
      if (fr <= 0) res.caixas.push(`ROCHA ATRAVESSA as tábuas: o contorno preto dela ${(-fr * 100).toFixed(1)} cm para fora da face lisa (lê mancha/risco na face: regras 20/107)`); }
    if (_tabChave && _t >= _tabChave.desde) { const ys = [bb.min.y, bb.max.y].map(y => SPx(V3((bb.min.x + bb.max.x) / 2, y, (bb.min.z + bb.max.z) / 2))[1]), h = Math.abs(ys[0] - ys[1]) / H; res.tabAlt = +h.toFixed(3);
      if (h < TAB_ALT_MIN) res.caixas.push(`TÁBUAS pequenas na palavra: ${(h * 100).toFixed(1)}% da altura (< ${TAB_ALT_MIN * 100}%: regras 8/27)`); }
    if (_tabuas.o >= 0.999 && !_semBrilho) { const v = luzTabuas133(); res.tabLuz = v;
      if (v == null) res.caixas.push('LUZ das tábuas: os pontos ao lado delas fora do quadro (não se mede)');
      else if (v < TAB_LUZ_MIN) res.caixas.push(`LUZ das TÁBUAS fraca: só +${v.toFixed(1)} de luminância (< ${TAB_LUZ_MIN}: regra 42, a luz declarada não se vê)`); }
    // (T4 · rev 2 do 07/08: a luz aditiva era somada POR CIMA da rocha — o contorno dela ia de lum 25 a 137 e a tábua quase sumia nela, contraste 3) MEDIDO NO PIXEL do quadro:
    //   o CONTORNO da rocha (o mais escuro de cada faixa que sai da silhueta de cima) ≤ 40 em TODOS os pontos visíveis, e cada TÁBUA ≥ 40 mais clara que a rocha ao lado
    if (visivel(PEDRA_T)) { const m = rochaTabuas133(); res.rochaTab = m;
      if (m.tinta != null && m.tinta > ROCHA_TINTA_MAX) res.caixas.push(`ROCHA LAVADA: o contorno dela a lum ${m.tinta} (> ${ROCHA_TINTA_MAX}: a luz soma por cima da rocha, lê translúcida — regras 42/107)`);
      if (m.dif != null && m.dif < TAB_CONTRASTE) res.caixas.push(`TÁBUAS SEM CONTRASTE com a rocha: ${m.dif} de luminância (< ${TAB_CONTRASTE}: tábua clara sobre rocha escura — regra 107)`);
      if (m.tinta == null || m.dif == null) res.caixas.push('ROCHA/TÁBUAS: nenhum ponto visível para medir o contraste (T4)'); } }
  // (L5 · rev 3 do 07/08: a peça de baixo da coluna atravessava o chão e o glow terminava numa LINHA RETA e dura na estrada — degrau de 10 a 16 de lum, regra 140) para cada peça
  //   de luz divina (p, e) que CORTA o chão: o degrau que ELA cria na linha do corte, medido no pixel (o quadro com e sem as peças: a diferença do que a luz soma logo acima e logo
  //   abaixo da linha, na tela), ≥ 8 = falha
  { const d = degrauGlow133(); if (d) { res.glowDegrau = d.v; if (d.v >= GLOW_DEGRAU) res.caixas.push(`GLOW CORTADO NO CHÃO: degrau de ${d.v} de luminância numa linha reta (≥ ${GLOW_DEGRAU}: a borda do quad atravessa o chão, regra 140)`); } }
}
// [rev 3] L5: a linha em que o quad de cada peça (p, e) cruza o chão (o chão achado por um raio de cima para baixo no meio da peça, sem as peças de luz); 13 pontos nela, na tela;
//   em cada um a luminância 4 px acima e 4 px abaixo (média 3×3), com e sem as peças: degrau = |(acima com − acima sem) − (abaixo com − abaixo sem)|; vale o pior trecho (média de 3 pontos vizinhos) do chão à vista
function degrauGlow133() { const pecas = ['p', 'e'].flatMap(tp => POOLS[tp].filter(m => m.visible && m.material.opacity > 0.01)); if (!pecas.length) return null;
  const linhas = []; for (const m of pecas) { m.updateMatrixWorld(true); const c = m.getWorldPosition(V3(0, 0, 0));
    RAIO133.set(V3(c.x, 3, c.z), V3(0, -1, 0)); RAIO133.far = 10; const h = RAIO133.intersectObjects(scene.children, true).find(x => visivel(x.object) && x.object.isMesh && x.object.material && x.object.material.blending !== THREE.AdditiveBlending && x.point.y < 0.3 && !deQuem(x.object, PEDRA_T) && !deQuem(x.object, TABUAS));
    const G = h ? h.point.y : 0; const pts = [];
    for (let i = 0; i <= 12; i++) { const a = -0.5 + i / 12, A = m.localToWorld(V3(a, -0.5, 0)), B = m.localToWorld(V3(a, 0.5, 0)); if ((A.y - G) * (B.y - G) > 0) continue;
      const X = A.clone().lerp(B, (G - A.y) / (B.y - A.y)), q = SPx(X); if (!(q[2] < 1 && q[0] > 8 && q[0] < W - 8 && q[1] > 8 && q[1] < H - 8)) continue;
      const hh = primeiroNoRaio(X); if (!hh || hh.distance < cam.position.distanceTo(X) - 0.03) continue; pts.push(q); }
    if (pts.length) linhas.push(pts); }
  if (!linhas.length) return null;
  R.render(scene, cam); const gl = R.getContext(), px = new Uint8Array(4 * 9);
  const lum = (x, y) => { gl.readPixels(Math.round(x) - 1, Math.round(H - y) - 1, 3, 3, gl.RGBA, gl.UNSIGNED_BYTE, px); let s = 0; for (let i = 0; i < 36; i += 4) s += 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]; return s / 9; };
  const le = () => linhas.map(ps => ps.map(q => [lum(q[0], q[1] - 4), lum(q[0], q[1] + 4)]));
  const com = le(); pecas.forEach(m => m.visible = false); R.render(scene, cam); const sem = le(); pecas.forEach(m => m.visible = true); R.render(scene, cam);
  // o pior trecho da linha: a média móvel de 3 pontos vizinhos (um degrau só num pedaço da linha também é linha reta à vista)
  const v = Math.max(...com.map((l, i) => { const ds = l.map(([a, b], j) => Math.abs((a - sem[i][j][0]) - (b - sem[i][j][1]))); if (ds.length < 3) return ds.reduce((s, x) => s + x, 0) / ds.length;
    return Math.max(...ds.slice(0, -2).map((_, j) => (ds[j] + ds[j + 1] + ds[j + 2]) / 3)); }));
  return { v: +v.toFixed(1) }; }
// [rev 2] T4: a luminância (média n×n) no quadro como foi desenhado, só nos pontos em que o 1º objeto no raio da câmera é o esperado (sem gente nem outra peça na frente)
const RAIO133 = new THREE.Raycaster();
function primeiroNoRaio(P) { const C = cam.position, d = P.clone().sub(C), L = d.length(); RAIO133.set(C, d.normalize()); RAIO133.far = L + 0.05;
  const hs = RAIO133.intersectObjects(scene.children, true).filter(h => visivel(h.object) && h.object.isMesh && !(h.object.material && h.object.material.blending === THREE.AdditiveBlending) && !(h.object.material && h.object.material.colorWrite === false));
  return hs.length ? hs[0] : null; }
const deQuem = (o, raiz) => { for (let x = o; x; x = x.parent) if (x === raiz) return true; return false; };
function rochaTabuas133() { R.render(scene, cam); const gl = R.getContext(), px = new Uint8Array(4);
  const lumPx = (x, y) => { gl.readPixels(Math.round(x), Math.round(H - y), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); return 0.299 * px[0] + 0.587 * px[1] + 0.114 * px[2]; };
  const lumN = (q, n) => { let s = 0, k = 0; for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) { s += lumPx(q[0] + i, q[1] + j); k++; } return s / k; };
  const naTela = q => q[2] < 1 && q[0] > 14 && q[0] < W - 14 && q[1] > 14 && q[1] < H - 14;
  PEDRA_T.updateMatrixWorld(true); const pos = PEDRA_T.geometry.attributes.position, vs = [];
  for (let i = 0; i < pos.count; i++) vs.push(PEDRA_T.localToWorld(V3(pos.getX(i), pos.getY(i), pos.getZ(i))));
  const sv = vs.map(v => SPx(v)), cx = sv.reduce((a, q) => a + q[0], 0) / sv.length, cy = sv.reduce((a, q) => a + q[1], 0) / sv.length;
  // o CONTORNO: em 9 direções da metade de CIMA da tela (de 10° a 170°), o vértice mais extremo; a faixa de 14 px que sai dele para fora; o mais escuro dela (a tinta)
  let tinta = null; for (let k = 0; k < 9; k++) { const an = (10 + k * 20) * Math.PI / 180, d = [Math.cos(an), -Math.sin(an)];
    let bi = 0; sv.forEach((q, i) => { if (q[0] * d[0] + q[1] * d[1] > sv[bi][0] * d[0] + sv[bi][1] * d[1]) bi = i; });
    const q = sv[bi]; if (!naTela(q)) continue; const h = primeiroNoRaio(vs[bi]); if (!h || !deQuem(h.object, PEDRA_T)) continue;
    // e a faixa para fora não pode cair em cima de OUTRA coisa (gente, tábua): o ponto 14 px para fora não pode ter nada na frente além do fundo
    let mn = 255; for (let r = -2; r <= 14; r++) for (let w = -1; w <= 1; w++) mn = Math.min(mn, lumPx(q[0] + d[0] * r - d[1] * w, q[1] + d[1] * r + d[0] * w));
    tinta = Math.max(tinta ?? 0, Math.round(mn)); }
  // o CONTRASTE: o meio da face de cada tábua contra a rocha dos dois lados delas (marchando de fora para dentro até entrar na rocha, mais 6 cm), cada ponto só se for ele o 1º no raio
  const tabs = TABUAS.visible ? TABUAS.children.filter(c => c.isMesh).map(m => m.localToWorld(V3(0, TAB_H * 0.45, TAB_E / 2 + 0.002))) : [];
  const lt = tabs.map(P => { const q = SPx(P), h = primeiroNoRaio(P); return naTela(q) && h && deQuem(h.object, TABUAS) ? lumN(q, 4) : null; }).filter(v => v != null);
  const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), C0 = PEDRA_T.position.clone(), lr = [];
  for (const sg of [-1, 1]) for (const dy of [0, 0.08]) { const P = C0.clone().addScaledVector(Rt, sg * 1.2); P.y += dy; let ok = false;
    for (let i = 0; i < 120 && !ok; i++) { P.addScaledVector(Rt, -sg * 0.01); if (dentroRocha(P) <= 0) ok = true; } if (!ok) continue;
    P.addScaledVector(Rt, -sg * 0.06); const Q = P.clone().addScaledVector(cam.position.clone().sub(P).normalize(), 0); const q = SPx(Q), h = primeiroNoRaio(Q);
    if (naTela(q) && h && deQuem(h.object, PEDRA_T)) lr.push(lumN(q, 4)); }
  return { tinta, dif: lt.length && lr.length ? Math.round(Math.min(...lt) - Math.max(...lr)) : null, tab: lt.map(Math.round), rocha: lr.map(Math.round) }; }
// a luminância que a luz das tábuas soma (12×12 px) nos pontos ao lado e acima delas (o melhor deles): o quadro SEM e COM as peças da luz das tábuas
// [rev 2] a luz agora fica ATRÁS da rocha: mede-se também ACIMA da rocha (onde a coluna aparece)
const ROCHA_TOPO = () => new THREE.Box3().setFromObject(PEDRA_T).max.y;
function luzTabuas133() { const luz = POOLS.p.filter(g => g.visible && g.userData.tabuas); if (!luz.length) return 0;
  const gl = R.getContext(), n = 12, bb = new Uint8Array(4 * n * n), b = new THREE.Box3().setFromObject(TABUAS);
  const cx = (b.min.x + b.max.x) / 2, cz = (b.min.z + b.max.z) / 2, cy = (b.min.y + b.max.y) / 2, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), hw = (b.max.x - b.min.x) / 2 + 0.06;
  const pts = [V3(cx, cy, cz).addScaledVector(Rt, -hw), V3(cx, cy, cz).addScaledVector(Rt, hw), V3(cx, b.max.y + 0.06, cz), ...[0.12, 0.3, 0.5].map(d => V3(cx, ROCHA_TOPO() + d, cz))].map(P => SPx(P)).filter(q => q[2] < 1 && q[0] > n && q[0] < W - n && q[1] > n && q[1] < H - n);
  if (!pts.length) return null;
  const lum = q => { gl.readPixels(Math.round(q[0]) - n / 2, Math.round(H - q[1]) - n / 2, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); let s = 0; for (let i = 0; i < bb.length; i += 4) s += 0.299 * bb[i] + 0.587 * bb[i + 1] + 0.114 * bb[i + 2]; return s / (n * n); };
  luz.forEach(m => m.visible = false); R.render(scene, cam); const a = pts.map(lum);
  luz.forEach(m => m.visible = true); R.render(scene, cam); return +Math.max(...pts.map((q, i) => lum(q) - a[i])).toFixed(1); }
// ——— [129 revisão 2 · regras 81/188] o OLHO DESENHADO no corte (copiado de 129-mateus16-cruz/partes/p_audit.js): a FAMÍLIA não basta ('calmo' e 'serenoN' são ambos
//   "neutro", mas um tem a pálpebra caída e o outro o olho aberto). Vale para QUEM aparece dos dois lados do corte. Chamado no jumpCut (montar.py)
const OLHO_REDIR = { falaFalso: 'sorrisoFalso', falaSerio: 'serenoN', falaSerenoN: 'serenoN', falaN: 'serenoN', falaPerplexo: 'perplexo', falaAlegre: 'alegre', gritaChoque: 'choque', maravilha: 'surprised', assombro: 'perplexo',
  falaTriste: 'sad', falaFocus: 'focus', falaConfuso: 'confuso', falaAngustia: 'angustia', falaSereno: 'semi', falaCalmo: 'calmo', falaSurpreso: 'surprised', falaFeliz: 'alegre',
  falaMedo: 'medo', falaChoque: 'choque', falaChora: 'chora', falaFirme: 'firme', falaCorajoso: 'corajoso' };
const OLHO_PROPRIO = { sleep: 'fechado', sereno: 'fechado', serenoSorri: 'fechado', boceja: 'fechado', angry: 'raiva', bravo: 'raiva', medo: 'medo', choque: 'medo', surprised: 'espanto', panico: 'panico',
  calmo: 'calmo', sopra: 'calmo', reverente: 1, happy: 1, grita: 1, confuso: 1, ri: 1, tonto: 1, disfarca: 1, semi: 1, angustia: 1, chama: 1, sorrisoFalso: 1, alegre: 1, corajoso: 1,
  firme: 1, chora: 1, ternura: 1, abatido: 1, sad: 1, focus: 1, perplexo: 1, tired: 1 };
function OLHO_D(e) { if (!e) return null; const f = OLHO_REDIR[e] || e, p = OLHO_PROPRIO[f]; return p === 1 ? f : p || 'aberto'; }
function olhoCorte(A, Bs) { const err = [];
  for (const k of Object.keys(A.ks)) { const a = A.ks[k], b = Bs.ks[k]; if (!b || !a.e || !b.e) continue; const oa = OLHO_D(a.e), ob = OLHO_D(b.e);
    if (oa !== ob) err.push(`OLHO DESENHADO de ${k} muda no corte ${A.cena} → ${Bs.cena} ('${a.e}' → '${b.e}': ${oa} → ${ob}; pálpebra/sobrancelha saltam: a troca é DENTRO do plano)`); }
  return err; }
// ═════════ [137] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE: regra 140) ═════════
//   Q1 QUIETO (de 132) · K7 a TRANCA anda só pela mão e termina nos dois suportes · L6 [rev 1] a luz da CASA baixa (o quadro escurece ≥ 12) · N2 [rev 1] a palma do "não" nunca no cinto · G2 [rev 1] nenhum glow com borda dura · A3 os amigos se AFASTAM ≥ 1/3 da
//   largura, de rostos virados um para longe do outro · C1 o COCHICHO perto do ouvido (sem encostar) · R1 NENHUMA raiva no vídeo · S1 o céu do pôr do sol MEDIDO no pixel
//   (quente, não cinza) · P4 a pele do homem e do caluniador na MESMA faixa dos outros
const TRANCA_MAO = 0.025, LUZ_CASA_MIN = 12, NAO_V_MAX = 540, GLOW_DURO = 12, AFASTA_MIN = 1 / 3, COCHICHO_MAX = 1.3, SOL_QUENTE = 40, PELE_FAIXA = 30;
const _tr137 = {}, _lc137 = {}, _nb137 = {};
const dTela137 = (A, Bp) => { const a = SPx(A), b = SPx(Bp); return Math.hypot(a[0] - b[0], a[1] - b[1]) / W; };
const lumHex = h => { const c = new THREE.Color(h); return 255 * (0.299 * c.r + 0.587 * c.g + 0.114 * c.b); };
function auditoria137(res, vis) {
  const f = Math.round(_t * 30);
  // (Q1 · de 132, pedido "silêncio") quem fica QUIETO: não fala, as mãos soltas (nenhuma acima de v 560), o rosto virado para longe (look ≥ 0,3, cabeça ≥ 3) e baixo (queixo ≥ 0,15)
  if (_quieto && cards[_quieto.k].m.visible) { const k = _quieto.k, po = _pose[k] || {}, L = _quieto.longe;
    if (_falam.includes(k) || /^fala/.test(po.e || '')) res.caixas.push(`QUIETO: ${k} fala`);
    if (po.arms && [-1, 1].some(sd => bracoPos(po.arms, sd).mao[1] < 560)) res.caixas.push(`QUIETO: ${k} com a mão erguida (os braços ficam soltos)`);
    if ((po.look || 0) * L < 0.3) res.caixas.push(`QUIETO: ${k} não desvia o olhar (look ${(po.look || 0).toFixed(2)})`);
    if ((po.cabeca || 0) * L < 3) res.caixas.push(`QUIETO: a cabeça de ${k} não vira para longe (cabeca ${(po.cabeca || 0).toFixed(1)})`);
    if ((po.queixo || 0) < 0.15) res.caixas.push(`QUIETO: ${k} sem baixar o rosto (queixo ${(po.queixo || 0).toFixed(2)} < 0,15)`); }
  // (K7 · regras 16/138 + pedido "tranca a boca como ferrolho") a TRANCA: sempre APOIADA no suporte da direita (a trave cobre o suporte); quando ela ANDA entre dois quadros
  //   do mesmo plano, a mão esquerda do sábio está na ponta dela (≤ 2,5% da largura, medido na tela); depois de "porta" (49,14) ela está TRANCADA (nos DOIS suportes)
  if (_tranca && visivel(TRANCA)) { const x = TRANCA.position.x, A = _tr137[f - 1], sup = [DX - TR_S, DX + TR_S];
    if (x - TR_L / 2 > sup[1] - 0.07 || x + TR_L / 2 < sup[1] + 0.07) res.caixas.push(`TRANCA SEM APOIO: a trave fora do suporte da direita (regra 138)`);
    if (A && A.cena === _cena && Math.abs(A.x - x) > 1e-4) { const sg = _segura.find(s => s.nome === 'tranca'), d = sg ? dTela137(maoW('sabio', -1), pontaTranca()) : 1;
      if (!sg || d > TRANCA_MAO) res.caixas.push(`TRANCA anda sem a mão do sábio (${(d * 100).toFixed(1)}% > 2,5%: regra 16)`); }
    if (_t >= 49.14 && !(x - TR_L / 2 <= sup[0] - 0.05 && x + TR_L / 2 >= sup[1] + 0.05)) res.caixas.push(`TRANCA não trancada em "porta" (a trave não cobre os dois suportes)`);
    _tr137[f] = { cena: _cena, x }; }
  // (L6 · [rev 1] "arruína casas" = a luz da CASA baixa, com o vizinho dentro: o glow da porta da rua lia túmulo e foi tirado) com a luz já no fim (k ≥ 0,999) o
  //   brilho médio do QUADRO, medido no pixel, caiu ≥ 12 do primeiro quadro do plano (k = 0): a luz baixando tem de se ver
  if (_luzCasa && !_semBrilho) { if (_luzCasa.k <= 0.001 && _lc137[_cena] === undefined) _lc137[_cena] = lumQuadro137();
    if (_luzCasa.k >= 0.999 && _lc137[_cena] !== undefined) { const d = _lc137[_cena] - lumQuadro137(); res.luzCasa = +d.toFixed(1);
      if (d < LUZ_CASA_MIN) res.caixas.push(`LUZ DA CASA não baixa: o quadro escureceu só ${d.toFixed(1)} (< ${LUZ_CASA_MIN})`); } }
  // (N2 · [rev 1] regras 3/197: a palma do "não" à frente do PEITO) uma PALMA aberta (palmas, palmasK > 0,5) com o punho abaixo de v 540 (o cinto) por mais de 6 quadros
  //   (0,2 s): o revisor achou a mão parada no cinto com o cotovelo para fora no 12 e no 13
  for (const [k] of vis) { const po = _pose[k]; let baixa = false;
    if (po && po.arms && po.palmas && (po.palmasK ?? 1) > 0.5) for (const sd of [-1, 1]) { if (!(po.palmas === true || po.palmas === (sd < 0 ? 'e' : 'd'))) continue; if (bracoPos(po.arms, sd).mao[1] > NAO_V_MAX) baixa = true; }
    // [139 rev · regra 140] UMA conta por QUADRO: a AUDIT roda mais de uma vez no mesmo t (o passo padrão chama 2×) e antes contava em dobro; o mesmo quadro não soma de novo,
    //   e um quadro que pula (não seguido) recomeça a conta
    const z = _nb137[k] || { f: -9, n: 0 }; const n = !baixa ? 0 : z.f === f ? z.n : z.f === f - 1 ? z.n + 1 : 1; _nb137[k] = { f, n };
    if (n > 6) res.caixas.push(`PALMA DO NÃO no CINTO: ${k} com a palma aberta e o punho abaixo de v ${NAO_V_MAX} por ${n} quadros (> 6: regras 3/197)`); }
  // (G2 · [rev 1] regra 140 em TODO glow, não só no chão: o revisor achou a borda de cima do glow da porta saltando 41 → 211 em 1 px) para cada peça de glow à vista, a
  //   luz que ELA soma (o quadro com e sem ela, sem os cartões) não pode saltar ≥ GLOW_DURO em 2 px numa linha (3 linhas vizinhas): o alfa tem de ir a 0 em todas as bordas
  //   do quad e nenhuma parede pode cortar a peça
  if (!_semBrilho) { const g = bordaGlow137(); if (g) { res.glowBorda = g.v; if (g.v >= GLOW_DURO) res.caixas.push(`GLOW COM BORDA DURA: a peça '${g.tipo}' salta ${g.v.toFixed(1)} de luminância em 2 px numa linha (≥ ${GLOW_DURO}: regra 140)`); } }
  // (A3 · regras 38/104 + pedido "dois amigos que se afastam") no fim do afastamento (_afasta com dx no máximo) a distância NA TELA entre os dois cresceu ≥ 1/3 da largura
  //   (câmera fixa: regra 149) e cada um olha PARA LONGE do outro (look com o sinal oposto ao lado do outro, |look| ≥ 0,3)
  if (_afasta) { const [a, b] = _afasta.ks, xa = SPx(cards[a].m.position)[0], xb = SPx(cards[b].m.position)[0];
    if (_afasta.dx >= AMIGOS_D - 1e-6) { const a0 = SPx(V3(...[AMIGOS0[a][0], 0, AMIGOS0[a][1]]))[0], b0 = SPx(V3(AMIGOS0[b][0], 0, AMIGOS0[b][1]))[0], g = (Math.abs(xa - xb) - Math.abs(a0 - b0)) / W; res.afasta = +g.toFixed(3);
      if (g < AFASTA_MIN) res.caixas.push(`AFASTAR: os amigos se afastam só ${(g * 100).toFixed(1)}% da largura (< 33%: regra 38)`); }
    if (_t > AFASTA_T[0] + 0.15) for (const [k, o] of [[a, b], [b, a]]) { const lado = Math.sign(SPx(cards[o].m.position)[0] - SPx(cards[k].m.position)[0]), lk = (_pose[k] || {}).look || 0;
      if (lk * lado > -0.3) res.caixas.push(`AFASTAR: ${k} não vira o rosto para longe de ${o} (look ${lk.toFixed(2)})`); } }
  // (C1 · pedido "cochicho ao ouvido") o caluniador olha PARA o vizinho e os dois rostos ficam, NA TELA, a no máximo 1,3 × a soma dos raios das duas cabeças desenhadas
  //   (as cabeças quase juntas: um cochicho; o vão ≥ 1% entre os contornos já é a regra 195 herdada)
  if (_cochicho && cards[_cochicho.de].m.visible && cards[_cochicho.para].m.visible) { const { de, para } = _cochicho, qa = SPx(rostoCartao(de)), qb = SPx(rostoCartao(para)), lk = (_pose[de] || {}).look || 0, raio = k => { const a = SPx(rostoCartao(k)), b = SPx(rostoCartao(k, 150, 0)); return Math.hypot(a[0] - b[0], a[1] - b[1]); };
    const d = Math.hypot(qa[0] - qb[0], qa[1] - qb[1]) / (raio(de) + raio(para)); res.cochicho = +d.toFixed(3);
    if (d > COCHICHO_MAX) res.caixas.push(`COCHICHO longe: os rostos a ${d.toFixed(2)} × a soma dos raios das cabeças (> ${COCHICHO_MAX})`);
    if (lk * Math.sign(qb[0] - qa[0]) < 0.3) res.caixas.push(`COCHICHO: ${de} não olha para ${para} (look ${lk.toFixed(2)})`); }
  // (R1 · pedido "rosto fechado SEM raiva", "aflitos, sem raiva extrema") nenhum rosto da família da RAIVA em todo o vídeo
  for (const [k] of vis) { const e = (_pose[k] || {}).e; if (e && FAMILIA(e) === 'raiva') res.caixas.push(`RAIVA no rosto de ${k} ('${e}': o pedido é rosto fechado/aflito, nunca raiva)`); }
  // (S1 · regras 23/33/136 + "lembrar do fim" = pôr do sol) no plano do pôr do sol (_sol), a faixa de céu ACIMA da cabeça (do topo até 5% acima dela), medida NO PIXEL:
  //   quente (R − B ≥ 40) e com cor (max − min ≥ 25) — o céu declarado tem de se ver
  if (_sol && !_semBrilho) { const m = ceuSol137(_sol.ks[0]); res.sol = m; if (!m) res.caixas.push('PÔR DO SOL: nenhum pixel de céu acima da cabeça (regra 136)');
    else { if (m.rb < SOL_QUENTE) res.caixas.push(`PÔR DO SOL sem cor quente: R − B ${m.rb} (< ${SOL_QUENTE})`); if (m.mm < 25) res.caixas.push(`PÔR DO SOL CINZA: max − min ${m.mm} (< 25: regra 23)`); } }
  // (K8 · K5 de 133 estendida: "adereço fatiado pela borda vira outra coisa") a PORTA com a TRANCA da casa do sábio fica INTEIRA no quadro ou FORA dele (folha, batente,
  //   suportes e trave juntos): a caixa na tela não atravessa nenhuma borda
  if (visivel(PORTA_C)) { const c = caixaTela([PORTA_C, TRANCA]); if (c && !c.atras) { const dentro = c.x1 > -1 && c.x0 < 1 && c.y1 > -1 && c.y0 < 1, inteira = c.x0 >= -1 && c.x1 <= 1 && c.y0 >= -1 && c.y1 <= 1;
    if (dentro && !inteira) res.caixas.push(`PORTA FATIADA: a porta com a tranca cortada pela borda (x ${c.x0.toFixed(2)}..${c.x1.toFixed(2)}, y ${c.y0.toFixed(2)}..${c.y1.toFixed(2)}): inteira ou fora`); } }
  // (P4 · pedido "nunca marque o personagem negativo pela cor da pele") a pele do HOMEM e do CALUNIADOR fica a ≤ 30 de luminância da MÉDIA da pele dos outros da história
  { const outros = ['sabio', 'vizinho'].map(k => lumHex(ELENCO[k].pele)), med = outros.reduce((a, b) => a + b, 0) / outros.length;
    for (const k of ['homem', 'falador']) { const d = lumHex(ELENCO[k].pele) - med; if (Math.abs(d) > PELE_FAIXA) res.caixas.push(`PELE de ${k} fora da faixa (${d.toFixed(1)} de luminância da média dos outros: > ${PELE_FAIXA})`); } }
}
// L6: o brilho médio do quadro (1 pixel a cada 8 × 8)
function lumQuadro137() { R.render(scene, cam); const gl = R.getContext(), b = new Uint8Array(4 * W * H); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, b); let s = 0, n = 0;
  for (let y = 0; y < H; y += 8) for (let x = 0; x < W; x += 8) { const i = 4 * (y * W + x); s += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; n++; } return s / n; }
// G2: para cada peça de glow à vista, a luz que ela soma na caixa dela na tela (com − sem ela, os cartões escondidos) e o maior salto em 2 px que se repete em 3 linhas vizinhas
function bordaGlow137() { const ps = Object.entries(POOLS).flatMap(([tp, l]) => l.filter(m => m.visible && m.material.opacity > 0.01).map(m => [tp, m])); if (!ps.length) return null;
  const cv = Object.values(cards).filter(c => c.m.visible); cv.forEach(c => c.m.visible = false); const gl = R.getContext(); let best = null;
  for (const [tp, m] of ps) { m.updateMatrixWorld(true); const q = [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]].map(([a, b]) => SPx(m.localToWorld(V3(a, b, 0)))); if (q.some(p => p[2] >= 1)) continue;
    const x0 = Math.max(0, Math.floor(Math.min(...q.map(p => p[0]))) - 3), x1 = Math.min(W, Math.ceil(Math.max(...q.map(p => p[0]))) + 3), y0 = Math.max(0, Math.floor(Math.min(...q.map(p => p[1]))) - 3), y1 = Math.min(H, Math.ceil(Math.max(...q.map(p => p[1]))) + 3);
    const w = x1 - x0, h = y1 - y0; if (w < 6 || h < 6) continue; const A = new Uint8Array(4 * w * h), B = new Uint8Array(4 * w * h);
    R.render(scene, cam); gl.readPixels(x0, H - y1, w, h, gl.RGBA, gl.UNSIGNED_BYTE, A); m.visible = false; R.render(scene, cam); gl.readPixels(x0, H - y1, w, h, gl.RGBA, gl.UNSIGNED_BYTE, B); m.visible = true;
    const D = new Float32Array(w * h); for (let i = 0; i < w * h; i++) D[i] = 0.299 * (A[4 * i] - B[4 * i]) + 0.587 * (A[4 * i + 1] - B[4 * i + 1]) + 0.114 * (A[4 * i + 2] - B[4 * i + 2]);
    let v = 0; for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 2; x++) { const gx = r => Math.abs(D[r * w + x + 2] - D[r * w + x]); v = Math.max(v, Math.min(gx(y - 1), gx(y), gx(y + 1))); }
    for (let y = 1; y < h - 2; y++) for (let x = 1; x < w - 1; x++) { const gy = c => Math.abs(D[(y + 2) * w + c] - D[y * w + c]); v = Math.max(v, Math.min(gy(x - 1), gy(x), gy(x + 1))); }
    if (!best || v > best.v) best = { v: +v.toFixed(1), tipo: tp }; }
  cv.forEach(c => c.m.visible = true); R.render(scene, cam); return best; }
// S1: a média RGB do céu acima da cabeça (colunas a 10%–90% da largura, do topo até 5% acima do topo da cabeça), só os pixels sem gente na frente
function ceuSol137(k) { const qt = SPx(topoCartao(k)), y1 = Math.max(0, Math.min(H, qt[1] - 0.05 * H)); if (y1 < 20) return null;
  R.render(scene, cam); const gl = R.getContext(), px = new Uint8Array(4); let r = 0, g = 0, b = 0, n = 0;
  for (let y = 10; y < y1; y += 24) for (let x = W * 0.1; x < W * 0.9; x += 36) { gl.readPixels(Math.round(x), Math.round(H - y), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); r += px[0]; g += px[1]; b += px[2]; n++; }
  if (!n) return null; r /= n; g /= n; b /= n; return { rb: Math.round(r - b), mm: Math.round(Math.max(r, g, b) - Math.min(r, g, b)), lum: Math.round(0.299 * r + 0.587 * g + 0.114 * b) }; }
// ═════════ [139] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE: regra 140) ═════════
//   AG o servo SEGURA a MANGA do colega (a mão ≤ 3% do ponto da manga desenhada, abaixo do ombro, longe do rosto) · AF NENHUMA mão do servo no pescoço/rosto do colega
//   (≥ 6% da largura, o vídeo inteiro) · CB a palma de COBRAR à altura do peito · AL o "manda prender" aponta LONGE (regra 173: cotovelo abaixo do ombro, ombro → mão ≤ 30°
//   da horizontal, a mão ≥ 5% da borda) · ES a ESCOLTA sem contato (regra 170: as mãos de um ≥ 8% do corpo do outro) e o colega anda ≥ 1/3 da largura · RO o ROLO só fecha
//   com a mão do rei (≤ 2,5%) · LV o servo LEVANTA (o topo da cabeça sobe ≥ 15% da altura do corpo na tela) · SA o servo SAI ≥ 1/3 da largura · K9 a MESA do rei inteira ou fora
//   · P5 a pele do servo e do colega na faixa dos outros · E9 Jesus e o rei nunca sorriem/riem nem ficam de olhos a meio · J9 Jesus nunca na moldura da parábola · [rev] OI a palma do "não" nunca ao lado do ombro · E9 também o servo (olhos abertos, sem sorriso)
const AGARRA_MAX = 0.03, PESCOCO_MIN = 0.06, COBRA_V = [490, 580], APONTA_ANG = 30, APONTA_BORDA = 0.05, ESCOLTA_MIN = 0.08, ROLO_MAO = 0.025, LEVANTA_MIN = 0.15, SAI_MIN = 1 / 3;
const _lv139 = {}, _sa139 = {}, _ng139 = {}, OI_FORA = 30, OI_V = 560, NG_AMP = 8, NG_V = 560;
// ES: a menor folga NA TELA entre uma mão de um e o OUTRO (as duas mãos dele e o corpo: o eixo do cartão de v 450 a 950 menos meia largura do manto, u ± 130)
function escGap139(a, b) { let best = { d: 9 };
  for (const [x, y] of [[a, b], [b, a]]) for (const sd of [-1, 1]) { const H = SPx(maoW(x, sd)), A = SPx(poseCartao(y, 300, 450)), B = SPx(poseCartao(y, 300, 950)), half = Math.abs(SPx(poseCartao(y, 430, 700))[0] - SPx(poseCartao(y, 300, 700))[0]);
    const vx = B[0] - A[0], vy = B[1] - A[1], k = clamp(((H[0] - A[0]) * vx + (H[1] - A[1]) * vy) / (vx * vx + vy * vy)), dc = Math.hypot(H[0] - A[0] - k * vx, H[1] - A[1] - k * vy);
    const dm = Math.min(...[-1, 1].map(so => { const M = SPx(maoW(y, so)); return Math.hypot(H[0] - M[0], H[1] - M[1]); })), d = Math.min(dc - half, dm) / W;
    if (d < best.d) best = { d, x, y }; }
  return best; }
const dTela139 = (A, Bp) => { const a = SPx(A), b = SPx(Bp); return Math.hypot(a[0] - b[0], a[1] - b[1]) / W; };
const E_PROIBE139 = /^(calmo|semi|serenoSorri|sorri|ri$|risada|happy|alegre|falaAlegre|ternura|sorrisoFalso|falaFalso)/;
function auditoria139(res, vis) {
  const visK = k => cards[k] && cards[k].m.visible;
  // (AG · pedido "no máximo segurando a manga/braço", regra 188 MEDIDA) a mão direita do servo no ponto da manga desenhada do colega; esse ponto abaixo do ombro (v ≥ 470)
  if (_agarra && visK(_agarra.de) && visK(_agarra.em)) { const { de, sd, em } = _agarra, M = mangaDe(em), d = dTela139(maoW(de, sd), M), b = bracoPos(_pose[em].arms, -1), vm = lerp(b.cot[1], b.mao[1], 0.4);
    res.agarra = +d.toFixed(4);
    if (d > AGARRA_MAX) res.caixas.push(`AGARRA: a mão de ${de} a ${(d * 100).toFixed(1)}% da manga de ${em} (> 3%: regra 188, contato medido)`);
    if (vm < 470) res.caixas.push(`AGARRA: o ponto segurado de ${em} acima do ombro (v ${vm.toFixed(0)} < 470: nunca no pescoço)`); }
  // (AF · pedido "NADA de esganar / mão no pescoço") em qualquer quadro com os dois, cada mão do servo longe do pescoço (v 410) e do rosto do colega
  if (visK('servo') && visK('colega') && _pose.servo && _pose.servo.arms) for (const sd of [-1, 1]) { const mw = maoW('servo', sd);
    for (const [nome, P] of [['o pescoço', poseCartao('colega', 300, 410)], ['o rosto', rostoCartao('colega')]]) { const d = dTela139(mw, P);
      if (d < PESCOCO_MIN) res.caixas.push(`MÃO NO ${nome === 'o rosto' ? 'ROSTO' : 'PESCOÇO'}: a mão ${sd < 0 ? 'esquerda' : 'direita'} do servo a ${(d * 100).toFixed(1)}% d${nome} do colega (< 6%)`); } }
  // (CB · pedido "palma exigindo") a palma de cobrar: concha na mão do lado, o punho à altura do PEITO (v 490..580 no cartão)
  if (_cobra && visK(_cobra.k)) { const po = _pose[_cobra.k], v = bracoPos(po.arms, _cobra.sd).mao[1];
    if (po.concha !== (_cobra.sd < 0 ? 'e' : 'd')) res.caixas.push(`COBRA: ${_cobra.k} sem a palma aberta para cima`);
    if (v < COBRA_V[0] || v > COBRA_V[1]) res.caixas.push(`COBRA: a palma de ${_cobra.k} fora da altura do peito (v ${v.toFixed(0)} fora de ${COBRA_V[0]}..${COBRA_V[1]})`); }
  // (AL · regra 173 + pedido "aponta com a palma") cotovelo abaixo do ombro, a linha ombro → mão a ≤ 30° da horizontal, a mão ≥ 5% da borda do quadro, a palma aberta
  if (_apontaLonge && visK(_apontaLonge.k)) { const { k, sd } = _apontaLonge, po = _pose[k], b = bracoPos(po.arms, sd), ang = Math.abs(Math.atan2(b.sh[1] - b.mao[1], Math.abs(b.mao[0] - b.sh[0]))) * 180 / Math.PI, q = SPx(maoW(k, sd));
    res.aponta = +ang.toFixed(1);
    if (b.cot[1] < b.sh[1]) res.caixas.push(`APONTA: o cotovelo de ${k} acima do ombro (regra 173)`);
    if (ang > APONTA_ANG) res.caixas.push(`APONTA: o braço de ${k} a ${ang.toFixed(0)}° da horizontal (> ${APONTA_ANG}°: regra 173)`);
    if (Math.min(q[0], W - q[0]) / W < APONTA_BORDA) res.caixas.push(`APONTA: a mão de ${k} a menos de 5% da borda`);
    if (po.concha !== (sd < 0 ? 'e' : 'd')) res.caixas.push(`APONTA: ${k} sem a palma aberta (nunca o dedo)`); }
  // (ES · regra 170 + pedido "guarda ao lado SEM tocá-lo") nenhuma mão de um a menos de 8% do peito do outro; no fim, o colega andou ≥ 1/3 da largura NA TELA
  if (_escolta) { const [a, b] = _escolta.ks;
    if (visK(a) && visK(b)) { const g = escGap139(a, b); res.escoltaGap = +g.d.toFixed(4);
      if (g.d < ESCOLTA_MIN) res.caixas.push(`ESCOLTA COM CONTATO: a mão de ${g.x} a ${(g.d * 100).toFixed(1)}% de ${g.y} (< 8%: regra 170)`); }
    const xa = SPx(cards[a].m.position)[0], x0 = SPx(V3(ESC0[a][0], cards[a].m.position.y, ESC0[a][1]))[0];   // o ponto de partida projetado (câmera fixa)
    if (_escolta.dx >= _escolta.d - 1e-6) { const g = Math.abs(xa - x0) / W; res.escolta = +g.toFixed(3);
      if (g < SAI_MIN) res.caixas.push(`ESCOLTA: o colega anda só ${(g * 100).toFixed(1)}% da largura (< 33%: regra 38)`); } }
  // (RO · regra 16) o rolo só fecha com a mão esquerda do rei nele
  if (_rolo139 && _rolo139.ativo) { const d = dTela139(maoW('rei', _rolo139.sd), _rolo139.P); res.rolo = +d.toFixed(4);
    if (d > ROLO_MAO) res.caixas.push(`ROLO fecha sem a mão do rei (${(d * 100).toFixed(1)}% > 2,5%: regra 16)`); }
  // (LV · pedido "servo se levanta aliviado") do 1º quadro de joelhos ao fim, o topo da cabeça sobe ≥ 15% da altura do corpo na tela (pés → topo de pé)
  if (_levanta139 && visK(_levanta139.k)) { const k = _levanta139.k, yT = SPx(topoCartao(k))[1];
    if (_t <= _levanta139.a + 1e-6 && _lv139[_cena] === undefined) _lv139[_cena] = yT;
    if (_t >= _levanta139.b && _lv139[_cena] !== undefined) { const alt = Math.abs(SPx(poseCartao(k, 300, 975))[1] - SPx(poseCartao(k, 300, 150))[1]) || 1, g = (_lv139[_cena] - yT) / alt; res.levanta = +g.toFixed(3);
      if (g < LEVANTA_MIN) res.caixas.push(`LEVANTA: a cabeça de ${k} sobe só ${(g * 100).toFixed(1)}% do corpo (< 15%)`); } }
  // (SA · regra 38 + pedido "sai sozinho") no fim da saída, o servo andou ≥ 1/3 da largura na tela ou saiu do quadro
  if (_sai139) { const x = SPx(cards[_sai139.k].m.position)[0]; if (_sai139.ka <= 1e-6) _sa139[_cena] = x;
    if (_sai139.ka >= 0.999 && _sa139[_cena] !== undefined) { const g = Math.abs(x - _sa139[_cena]) / W; res.sai = +g.toFixed(3);
      if (g < SAI_MIN && visK(_sai139.k)) res.caixas.push(`SAI: o servo anda só ${(g * 100).toFixed(1)}% da largura (< 33%)`); } }
  // (K9 · K5 de 133) a MESA do rei com o rolo: inteira no quadro ou fora (nunca fatiada pela borda)
  if (visivel(MESA_RG)) { const c = caixaTela([MESA_RG, PERG]); if (c && !c.atras) { const dentro = c.x1 > -1 && c.x0 < 1 && c.y1 > -1 && c.y0 < 1, inteira = c.x0 >= -1 && c.x1 <= 1 && c.y0 >= -1 && c.y1 <= 1;
    if (dentro && !inteira) res.caixas.push(`MESA FATIADA: a mesa do rei cortada pela borda (x ${c.x0.toFixed(2)}..${c.x1.toFixed(2)}, y ${c.y0.toFixed(2)}..${c.y1.toFixed(2)}): inteira ou fora`); } }
  // (P5 · "mau" nunca marcado pela pele) a pele do servo e do colega a ≤ 30 de luminância da média dos outros
  { const outros = ['jesus', 'pedro', 'rei', 's1', 's2', 'guarda'].map(k => lumHex(ELENCO[k].pele)), med = outros.reduce((a, b) => a + b, 0) / outros.length;
    for (const k of ['servo', 'colega']) { const d = lumHex(ELENCO[k].pele) - med; if (Math.abs(d) > PELE_FAIXA) res.caixas.push(`PELE de ${k} fora da faixa (${d.toFixed(1)}: > ${PELE_FAIXA})`); } }
  // (E9 · pedido "sem sorriso presunçoso", "sereno de olhos abertos", "rei sério") Jesus e o rei: nada da família alegre, nada de olhos a meio
  for (const k of ['jesus', 'rei']) { if (!visK(k)) continue; const e = (_pose[k] || {}).e || ''; if (E_PROIBE139.test(e) || FAMILIA(e) === 'alegre') res.caixas.push(`EXPRESSÃO de ${k} proibida ('${e}': sereno/sério, olhos abertos, sem sorriso)`); }
  // [rev · E9 com o SERVO] o servo perdoado de olhos fechados com sorriso lia PRESUNÇOSO (11): nada de olhos fechados (FECHA) nem sorriso; o alívio é de olhos abertos
  if (visK('servo')) { const e = (_pose.servo || {}).e || ''; if (FECHA.includes(e) || E_PROIBE139.test(e) || FAMILIA(e) === 'alegre') res.caixas.push(`EXPRESSÃO do servo proibida ('${e}': olhos abertos, sem sorriso presunçoso)`); }
  // (NG · [rev 2] regra 3: o "não" de Jesus) na janela declarada (_nao139 a..b) a CABEÇA balança — |nega| máx. ≥ 8 e ≥ 2 trocas de lado (cada lado com
  //   |nega| ≥ 2) — e NENHUMA mão sobe (o punho abaixo de v 560: mão erguida no "não" lê aceno/"oi"); conferido no 1º quadro depois de b
  if (_nao139 && visK(_nao139.k)) { const { k, a, b } = _nao139, po = _pose[k], z = _ng139[_cena] || (_ng139[_cena] = { m: 0, tr: 0, s: 0, ok: false });
    if (_t >= a && _t <= b) { const n = po.nega || 0; z.m = Math.max(z.m, Math.abs(n)); const sg = n >= 2 ? 1 : n <= -2 ? -1 : 0; if (sg && z.s && sg !== z.s) z.tr++; if (sg) z.s = sg; z.ok = true;
      for (const sd of [-1, 1]) { const v = bracoPos(po.arms, sd).mao[1]; if (v < NG_V) res.caixas.push(`NÃO com a mão ${sd < 0 ? 'esquerda' : 'direita'} de ${k} ERGUIDA (v ${v.toFixed(2)} < ${NG_V}: lê aceno/"oi")`); } }
    if (_t > b && z.ok && (z.m < NG_AMP || z.tr < 2)) res.caixas.push(`NÃO sem a negação de cabeça: ${k} (nega máx. ${z.m.toFixed(2)}, ${z.tr} trocas de lado: precisa ≥ ${NG_AMP} e ≥ 2)`); }
  // (OI · [rev] regra 3: o "não" é a palma à frente do PEITO) uma palma de pé (palmas, palmasK > 0,5) com o punho mais de 30 unidades PARA FORA da linha do ombro
  //   (u > 416 à direita, < 184 à esquerda) e acima de v 560 (do peito para cima) lê "oi"/tchau: a de 137 (u 499, v 515) reprovada no 04
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || !po.palmas || (po.palmasK ?? 1) <= 0.5) continue;
    for (const sd of [-1, 1]) { if (!(po.palmas === true || po.palmas === (sd < 0 ? 'e' : 'd'))) continue; const [u, v] = bracoPos(po.arms, sd).mao, fora = sd * (u - OMBRO[sd]);
      if (fora > OI_FORA && v < OI_V) res.caixas.push(`PALMA "OI": a palma de pé de ${k} ${fora.toFixed(1)} unidades para fora do ombro (u ${u.toFixed(1)}, v ${v.toFixed(0)}: > ${OI_FORA}, acima de v ${OI_V}): o "não" é à frente do peito (regra 3)`); } }
  // (J9 · regra 59/Z7) Jesus e Pedro nunca dentro da moldura da parábola
  if (MOLDURA && MOLDURA.visible) for (const k of ['jesus', 'pedro']) if (visK(k)) res.caixas.push(`${k} DENTRO da moldura da parábola`);
}
// ═════════ [148] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE EXATO: regra 140) ═════════
//   VA o 1º filho VAI: com a câmera fixa anda ≥ 1/3 da largura NA TELA e termina DENTRO do corredor da vinha (VX + 0,5 ≤ x ≤ VX + 1,4, z ≤ 3,9) · NV o 2º filho NÃO VAI:
//   anda ≥ 1/3 da largura PARA LONGE da vinha (o x da tela diminui), a VINHA aparece no quadro (≥ 6 pés com a copa projetada dentro) e VAZIA (nenhum cartão com
//   x ≥ VX − 0,5) · AR o ARREPENDIMENTO na tela: no fim do plano o rosto é da família triste (nunca raiva, nunca neutro) e o olhar vira para a vinha (look ≥ 0,3); antes
//   da palavra ele NÃO estava triste (a mudança acontece no plano) · CZ braços cruzados (regra 90) SÓ nos dois que desconfiam, nunca com sorriso nem olhos fechados ·
//   P6 a pele dos dois de braços cruzados e do 2º filho a ≤ 30 de luminância da média dos outros (nenhum "mau" marcado pela pele) · GR nenhum GRUPO marcado pela pele
//   (humildes, sacerdotes, família): as médias dos grupos a ≤ GR_X uma da outra (e a dos humildes nunca abaixo da dos sacerdotes por mais de GR_X), e a pele VARIA dos dois
//   lados (um sacerdote abaixo da mediana do elenco, um humilde acima dela) · LZ a luz do Reino é a POÇA no chão: nenhuma luz no corpo de ninguém; antes da caminhada cada
//   humilde FORA dela, no fim cada um DENTRO da parte cheia, ninguém mais dentro, e ela soma ≥ POCA_CONTRASTE (40, o da poça aprovada) no chão à frente dos pés de cada um
const VA_MIN = 1 / 3, VA_X = [0.5, 1.4], VA_Z = 3.9, NV_VINHA = -0.5, AR_LOOK = 0.3, NV_PES = 6, CZ_KS = ['sac', 'sabio'];
const _va148 = {}, _nv148 = {}, _ar148 = {};
// [rev 2] P6 e GR na luminância LINEAR do motor (lumHex): a unidade em que PELE_FAIXA = 30 foi calibrada (a troca para sRGB da rev 1 afrouxava a P6)
// GR_X = PELE_FAIXA / 3 = 10: UMA pessoa levada até a borda da faixa individual (30) move a média de um grupo de 3 em 10; passar disso = mais de um puxando para o mesmo
//   lado = grupo marcado. (O grupo de 2, os sacerdotes, recebe o mesmo X: o mais exigente dos dois tamanhos.)
const GR_G = { humildes: ['povo1', 'povo2', 'fiel'], sacerdotes: ['sac', 'sabio'], familia: ['pai', 'f1', 'f2'] }, GR_ELENCO = ['jesus', 'pai', 'f1', 'f2', 'sac', 'sabio', 'joao', 'povo1', 'povo2', 'fiel'];
const GR_X = PELE_FAIXA / 3, LZ_DENTRO = 0.6, LZ_BASE = 0.1;   // (LZ_BASE: a base da coluna no chão, a 0,1 m — a apara do glowSemChao deixa 0,06)   // (LZ_DENTRO: a parte CHEIA da poça = o 1º degrau do gradiente de mkPoca, 0,6 do raio; dali para fora ela some)
function pocaE(P) { return Math.hypot((P.x - POCA_H.position.x) / (0.75 * POCA_H.scale.x), (P.z - POCA_H.position.z) / (0.75 * POCA_H.scale.y)); }
function pocaNaFrente(k) { const P = cards[k].m.position, d = V3(cam.position.x - P.x, 0, cam.position.z - P.z).normalize().multiplyScalar(0.35), G = V3(P.x + d.x, 0.045, P.z + d.z), q = proj(G.x, G.y, G.z);
  if (!(q[2] < 1 && Math.abs(q[0]) < 0.95 && Math.abs(q[1]) < 0.95)) return null;
  const gl = R.getContext(), n = 12, bb = new Uint8Array(4 * n * n), x = Math.round((q[0] + 1) / 2 * W) - n / 2, y = Math.round((q[1] + 1) / 2 * H) - n / 2;
  const lum = () => { gl.readPixels(x, y, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); let s = 0; for (let i = 0; i < bb.length; i += 4) s += 0.299 * bb[i] + 0.587 * bb[i + 1] + 0.114 * bb[i + 2]; return s / (n * n); };
  const v = POCA_H.visible; POCA_H.visible = false; R.render(scene, cam); const a = lum(); POCA_H.visible = v; R.render(scene, cam); return +(lum() - a).toFixed(1); }
const P6_KS = ['sac', 'sabio', 'f2'], P6_OUT = ['jesus', 'pai', 'f1', 'joao', 'povo1', 'povo2', 'fiel'];
function auditoria148(res, vis) {
  const visK = k => cards[k] && cards[k].m.visible;
  // (VA · pedido "o filho para, muda o rosto, vira e caminha até a vinha") a travessia medida NA TELA e o ponto de chegada no MUNDO
  if (_vai148 && visK(_vai148.k)) { const { k, ka, x0 } = _vai148, P = cards[k].m.position, xs = SPx(P)[0];
    if (ka <= 1e-6) _va148[_cena] = SPx(V3(x0[0], P.y, x0[1]))[0];
    if (ka >= 0.999 && _va148[_cena] !== undefined) { const g = (xs - _va148[_cena]) / W; res.vai = +g.toFixed(4);
      if (g < VA_MIN) res.caixas.push(`VAI: ${k} anda só ${(g * 100).toFixed(1)}% da largura para a vinha (< 33%)`);
      const dx = P.x - VX; if (dx < VA_X[0] || dx > VA_X[1] || P.z > VA_Z) res.caixas.push(`VAI: ${k} termina FORA do corredor da vinha (x − VX ${dx.toFixed(2)}, z ${P.z.toFixed(2)})`); } }
  // (NV · pedido "o filho que diz 'vou' precisa ser visto NÃO indo") ele se afasta da vinha, a vinha está no quadro e vazia
  if (_naoVai148 && visK(_naoVai148.k)) { const { k, ka, x0 } = _naoVai148, P = cards[k].m.position, xs = SPx(P)[0];
    if (ka <= 1e-6) _nv148[_cena] = SPx(V3(x0[0], P.y, x0[1]))[0];
    if (ka >= 0.999 && _nv148[_cena] !== undefined) { const g = (_nv148[_cena] - xs) / W; res.naoVai = +g.toFixed(4);
      if (g < VA_MIN) res.caixas.push(`NÃO VAI: ${k} se afasta só ${(g * 100).toFixed(1)}% da largura da vinha (< 33%)`); }
    { let n = 0; for (const [x, z, s] of VINHA_P) { const C = SPx(V3(x, VINHA_COPA_Y * s, z)), q = V3(x, 1, z).project(cam); if (q.z < 1 && C[0] >= 0 && C[0] <= W && C[1] >= 0 && C[1] <= H) n++; }
      res.vinhaPes = n; if (n < NV_PES) res.caixas.push(`NÃO VAI: a VINHA fora do quadro (${n} pés à vista < ${NV_PES}: a vinha vazia precisa aparecer)`); }
    for (const [q] of vis) if (cards[q].m.position.x >= VX + NV_VINHA) res.caixas.push(`NÃO VAI: ${q} DENTRO da vinha (ela precisa aparecer vazia)`); }
  // (AR · pedido "o arrepender-se precisa aparecer na tela") no fim: rosto triste e olhar para a vinha; no começo: ainda não triste
  if (_arrep148 && visK(_arrep148.k)) { const { k, a, b } = _arrep148, po = _pose[k] || {}, z = _ar148[_cena] || (_ar148[_cena] = { ini: null });
    if (_t <= a + 1e-6 && z.ini === null) z.ini = FAMILIA(po.e || '');
    if (_t >= b) { if (FAMILIA(po.e || '') !== 'triste') res.caixas.push(`ARREPENDE: o rosto de ${k} não muda para o arrependimento ('${po.e}')`);
      if ((po.look || 0) < AR_LOOK) res.caixas.push(`ARREPENDE: ${k} não olha para a vinha (look ${(po.look || 0).toFixed(3)} < ${AR_LOOK})`);
      if (z.ini === 'triste') res.caixas.push(`ARREPENDE: ${k} já começa triste (a mudança tem de acontecer no plano)`); } }
  // (CZ · regra 90) braços cruzados só nos dois que desconfiam, sem sorriso e de olhos abertos
  for (const k of _cruzados) { if (!visK(k)) continue; const e = (_pose[k] || {}).e || '';
    if (!CZ_KS.includes(k)) res.caixas.push(`BRAÇOS CRUZADOS em ${k} (só nos que desconfiam: regra 90)`);
    if (FAMILIA(e) === 'alegre' || E_PROIBE139.test(e) || FECHA.includes(e)) res.caixas.push(`BRAÇOS CRUZADOS com sorriso ou olhos fechados em ${k} ('${e}': regra 90)`); }
  // (P6 · "nenhum 'mau' marcado por pele mais escura")
  { const med = P6_OUT.map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / P6_OUT.length;
    for (const k of P6_KS) { const d = lumHex(ELENCO[k].pele) - med; if (Math.abs(d) > PELE_FAIXA) res.caixas.push(`PELE de ${k} fora da faixa (${d.toFixed(2)}: > ${PELE_FAIXA})`); } }
  // (GR · pedido "nenhum grupo marcado pela pele")
  { const mg = {}; for (const g in GR_G) mg[g] = GR_G[g].map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / GR_G[g].length;
    res.peleGrupos = Object.fromEntries(Object.entries(mg).map(([g, v]) => [g, +v.toFixed(2)]));
    const d = mg.humildes - mg.sacerdotes; if (d < -GR_X) res.caixas.push(`PELE: os humildes ${(-d).toFixed(2)} mais escuros que os sacerdotes (> ${GR_X}: grupo marcado)`);
    const gs = Object.keys(mg), hi = gs.reduce((a, b) => mg[a] > mg[b] ? a : b), lo = gs.reduce((a, b) => mg[a] < mg[b] ? a : b);
    if (mg[hi] - mg[lo] > GR_X) res.caixas.push(`PELE: o grupo ${lo} ${(mg[hi] - mg[lo]).toFixed(2)} mais escuro que o grupo ${hi} (> ${GR_X}: grupo marcado)`);
    const todos = GR_ELENCO.map(k => lumHex(ELENCO[k].pele)).sort((a, b) => a - b), med = (todos[4] + todos[5]) / 2;
    if (!GR_G.sacerdotes.some(k => lumHex(ELENCO[k].pele) < med)) res.caixas.push(`PELE: nenhum sacerdote abaixo da mediana do elenco (${med.toFixed(2)}): a variedade só de um lado`);
    if (!GR_G.humildes.some(k => lumHex(ELENCO[k].pele) > med)) res.caixas.push(`PELE: nenhum humilde acima da mediana do elenco (${med.toFixed(2)}): a variedade só de um lado`); }
  // (LZ · "Deus ou o Reino só como luz", "os humildes ANDAM e ENTRAM na luz") a POÇA no chão
  if (_luzReino) { const luz = Object.values(POOLS).flat().filter(g => g.visible && g.material.opacity > 0.01);
    for (const g of luz) { const d = g.userData.dono || g.userData.luzDe || g.userData.ondaDe; if (d && !g.userData.reino) res.caixas.push(`LUZ DO REINO no corpo de ${d} (só a coluna e a poça: nada contornando ninguém)`); }
    // (regras 28/103) a COLUNA: contínua do chão (a poça) até FORA do quadro, em cima
    { const col = luz.filter(g => g.userData.reino); if (!col.length) res.caixas.push('LUZ DO REINO sem a coluna');
      else if (col.length < COL17.faixas.length * COL17.n) res.caixas.push(`COLUNA do Reino incompleta (${col.length} de ${COL17.faixas.length * COL17.n} peças: o pool de luz acabou)`);
      else { let base = 1e9, topo = -1e9; for (const g of col) { g.updateMatrixWorld(true); base = Math.min(base, g.localToWorld(V3(0, -0.5, 0)).y); const T = g.localToWorld(V3(0, 0.5, 0)); topo = Math.max(topo, proj(T.x, T.y, T.z)[1]); }
        res.colunaReino = [+base.toFixed(3), +topo.toFixed(3)];
        if (base > LZ_BASE) res.caixas.push(`COLUNA do Reino não encosta no chão (base a ${base.toFixed(3)} m > ${LZ_BASE}: regra 103)`);
        if (topo <= 1) res.caixas.push(`COLUNA do Reino nasce DENTRO do quadro (topo em ${topo.toFixed(3)} ≤ 1: regras 28/103)`); } }
    if (!POCA_H.visible || POCA_H.material.opacity < 0.05) res.caixas.push('LUZ DO REINO: a poça não está no chão');
    else { const es = {}; for (const [k] of vis) es[k] = +pocaE(cards[k].m.position).toFixed(3); res.pocaE = es;
      for (const [k] of vis) if (!_luzReino.ks.includes(k) && es[k] <= 1) res.caixas.push(`LUZ DO REINO em ${k} (só nos humildes que entram)`);
      if (_luzReino.antes) for (const k of _luzReino.ks) if (visK(k) && pocaE(cards[k].m.position) <= 1) res.caixas.push(`LUZ DO REINO: ${k} já começa DENTRO da luz (${pocaE(cards[k].m.position).toFixed(3)} ≤ 1: precisa entrar andando)`);
      if (_luzReino.dentro) for (const k of _luzReino.ks) { if (!visK(k)) continue; const e = pocaE(cards[k].m.position);
        if (e > LZ_DENTRO) { res.caixas.push(`LUZ DO REINO: ${k} fora da parte cheia da luz no fim (${e.toFixed(3)} > ${LZ_DENTRO})`); continue; }
        if (!_semBrilho) { const v = pocaNaFrente(k); (res.pocaK = res.pocaK || {})[k] = v;
          if (v == null) res.caixas.push(`LUZ DO REINO: o chão à frente de ${k} fora do quadro (não se mede)`);
          else if (v < POCA_CONTRASTE) res.caixas.push(`LUZ DO REINO fraca à frente de ${k}: só +${v.toFixed(1)} (< ${POCA_CONTRASTE})`); } } } }
}
// ═════════ [150] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE EXATO: regra 140) ═════════
//   PL o que zomba NÃO é marcado pela pele: o 'mau' fica a ≤ PELE_FAIXA (30) da média dos outros dois (a unidade da P6 de 148); com este elenco o bom é o mais escuro
//      (57,4) e o mau (106,4) está a +8,4 da média — "nunca o mais escuro" fica contido na faixa (para ser o mais escuro ele já sai dela por baixo), por isso não é outra regra
//   VC/OL o VERBO "vira a cara" / "olha pra jesus" na tela: no começo da ação as pupilas NÃO estão do lado do alvo (look·dir ≤ 0) e no fim estão (look·dir ≥ AR_LOOK, 0,3:
//      o "olhando para" de 148); no "vira a cara, indignado" o rosto do fim é da família 'duvida' (o perplexo: indignação SEM raiva, A5/R1)
//   TU o "você" com a palma (regra 58): quem fala tem a palma em concha estendida PARA O LADO DO ALVO na tela, o punho ≥ OI_FORA (30) além da linha do ombro (a medida de 139)
//   PZ o PARAÍSO só como luz: a coluna inteira (COL150: 12 peças), só peças alongadas do feixe (pool 'p': nada de disco, sol ou auréola — nenhuma outra peça de luz
//      acesa), contínua do chão (base ≤ LZ_BASE) até FORA do quadro (topo > 1), nenhuma luz no corpo de ninguém, os dois DENTRO da parte cheia da poça (≤ LZ_DENTRO) e
//      a poça somando ≥ POCA_CONTRASTE (40) no chão à frente de cada um (as medidas de 148)
//   AC "acolhido": no começo da ação o rosto é da família triste (a culpa) e no fim alegre, com a luz atrás dele acesa
//   MD "muda tudo": a luz atrás dele CRESCE no plano — a medida da luz (luzContraste128) no fim ≥ a do começo + MD_DEGRAU (8: o degrau que a L5 de 133 já chama de visível)
//   SF nenhum rosto de SOFRIMENTO nos três em todo o vídeo (choro, angústia, medo, grito, cansaço/abatimento): o pedido "sem sofrimento à vista"
//   ZB [rev 1] a ZOMBARIA se lê sem som: com _zomba150 ligado, quem zomba (desde o começo da zombaria, em TODO quadro: uma só vez já é ERRO) tem o rosto da família do
//      sorriso torto ('trama': sorrisoFalso, falaFalso) — nem a dúvida do perplexo, nem a raiva —; nunca a palma em concha ou aberta (o gesto de Jesus); e, depois do gesto
//      armado (firme): a cabeça inclinada para LONGE do alvo (cabeca·(−sd) > 0), o queixo erguido (ergue > 0), o DEDO do lado do alvo, com o punho ≥ OI_FORA (30) além do
//      ombro, para o lado do alvo na tela (a medida da TU / de 139)
const PL_KS = ['bom', 'jesus', 'mau'], MD_DEGRAU = 8, SF_E = /^(chora|falaChora|angustia|falaAngustia|medo|falaMedo|grita|tired|abatido)$/;
const _vc150 = {}, _md150 = {}, _ac150 = {};
const POS150 = () => _paraiso ? { bom: PBOM, jesus: PJES } : { bom: BOM, jesus: JES, mau: MAU };
function auditoria150(res, vis) {
  const visK = k => cards[k] && cards[k].m.visible;
  // (PL · "o ladrão que zomba não pode ser marcado por pele mais escura")
  { const L = Object.fromEntries(PL_KS.map(k => [k, lumHex(ELENCO[k].pele)])), med = (L.bom + L.jesus) / 2; res.pele150 = Object.fromEntries(Object.entries(L).map(([k, v]) => [k, +v.toFixed(2)]));
    if (Math.abs(L.mau - med) > PELE_FAIXA) res.caixas.push(`PELE de mau fora da faixa (${(L.mau - med).toFixed(2)}: > ${PELE_FAIXA})`); }
  // (VC/OL · o verbo na tela)
  for (const [nome, M] of [['VIRA A CARA', _vira150], ['OLHA', _olha150]]) { if (!M || !visK(M.k)) continue; const po = _pose[M.k] || {}, z = _vc150[_cena + nome] || (_vc150[_cena + nome] = { ini: null });
    if (_t <= M.a + 1e-6) z.ini = (po.look || 0) * M.dir;
    if (_t >= M.b) { const fim = (po.look || 0) * M.dir;
      if (z.ini !== null && z.ini > 0) res.caixas.push(`${nome}: ${M.k} já começa olhando para o lado do alvo (look·dir ${z.ini.toFixed(3)} > 0: a virada tem de acontecer no plano)`);
      if (fim < AR_LOOK) res.caixas.push(`${nome}: ${M.k} não vira para o alvo (look·dir ${fim.toFixed(3)} < ${AR_LOOK})`);
      if (M.rosto && FAMILIA(po.e || '') !== M.rosto) res.caixas.push(`${nome}: o rosto de ${M.k} não fica indignado ('${po.e}': família ${FAMILIA(po.e || '')}, precisa ${M.rosto})`); } }
  // (TU · "você" com a palma para o alvo)
  if (_tu150 && _t >= _tu150.desde && visK(_tu150.k)) { const { k, alvo, sd } = _tu150, po = _pose[k] || {}, P = POS150();
    const u = bracoPos(po.arms || SOLTO_O, sd).mao[0], fora = (u - OMBRO[sd]) * sd; res.tu150 = +fora.toFixed(2);
    if (!po.concha) res.caixas.push(`VOCÊ: ${k} sem a palma em concha para ${alvo}`);
    if (fora < OI_FORA) res.caixas.push(`VOCÊ: a palma de ${k} não sai para o lado (o punho ${fora.toFixed(2)} além do ombro < ${OI_FORA})`);
    if (P[k] && P[alvo]) { const xa = visK(alvo) ? SPx(cards[alvo].m.position)[0] : SPx(V3(P[alvo][0], 1, P[alvo][1]))[0], xk = SPx(cards[k].m.position)[0];
      if (Math.sign(xa - xk) !== sd) res.caixas.push(`VOCÊ: a palma de ${k} vai para o lado OPOSTO de ${alvo}`); } }
  // (PZ · o paraíso só como luz e jardim)
  if (_paraiso) { const luz = Object.values(POOLS).flat().filter(g => g.visible && g.material.opacity > 0.01);
    for (const g of luz) { const d = g.userData.dono || g.userData.luzDe || g.userData.ondaDe; if (d && !g.userData.paraiso) res.caixas.push(`PARAÍSO: luz no corpo de ${d} (só a coluna e a poça)`);
      if (!POOLS.p.includes(g)) res.caixas.push('PARAÍSO: uma peça de luz REDONDA acesa (disco, sol ou auréola: só as peças alongadas da coluna)'); }
    const col = luz.filter(g => g.userData.paraiso), N = COL150.faixas.length * COL150.n;
    if (col.length < N) res.caixas.push(`PARAÍSO: coluna incompleta (${col.length} de ${N} peças)`);
    if (col.length) { let base = 1e9, topo = -1e9; for (const g of col) { g.updateMatrixWorld(true); base = Math.min(base, g.localToWorld(V3(0, -0.5, 0)).y); const T = g.localToWorld(V3(0, 0.5, 0)); topo = Math.max(topo, proj(T.x, T.y, T.z)[1]); }
      res.colunaParaiso = [+base.toFixed(3), +topo.toFixed(3)];
      if (base > LZ_BASE) res.caixas.push(`PARAÍSO: a coluna não encosta no chão (base a ${base.toFixed(3)} m > ${LZ_BASE})`);
      if (topo <= 1) res.caixas.push(`PARAÍSO: a coluna nasce DENTRO do quadro (topo em ${topo.toFixed(3)} ≤ 1)`); }
    if (!POCA_H.visible || POCA_H.material.opacity < 0.05) res.caixas.push('PARAÍSO: a poça não está no chão');
    else for (const k of _paraiso.ks) { if (!visK(k)) continue; const e = pocaE(cards[k].m.position);
      if (e > LZ_DENTRO) { res.caixas.push(`PARAÍSO: ${k} fora da parte cheia da luz (${e.toFixed(3)} > ${LZ_DENTRO})`); continue; }
      if (!_semBrilho) { const v = pocaNaFrente(k); (res.poca150 = res.poca150 || {})[k] = v;
        if (v == null) res.caixas.push(`PARAÍSO: o chão à frente de ${k} fora do quadro (não se mede)`);
        else if (v < POCA_CONTRASTE) res.caixas.push(`PARAÍSO: a luz fraca à frente de ${k}: só +${v.toFixed(1)} (< ${POCA_CONTRASTE})`); } } }
  // (AC · "acolhido")
  if (_acolhe150 && visK(_acolhe150.k)) { const { k, a, b } = _acolhe150, po = _pose[k] || {}, z = _ac150[_cena] || (_ac150[_cena] = { ini: null });
    if (_t <= a + 1e-6) z.ini = FAMILIA(po.e || '');
    if (_t >= b) { if (z.ini !== null && z.ini !== 'triste') res.caixas.push(`ACOLHIDO: ${k} não começa com o rosto da culpa ('${z.ini}' no começo da ação)`);
      if (FAMILIA(po.e || '') !== 'alegre') res.caixas.push(`ACOLHIDO: o rosto de ${k} não se abre no fim ('${po.e}')`);
      if (!Object.values(POOLS).flat().some(g => g.visible && g.material.opacity > 0.01 && (g.userData.dono === k || g.userData.luzDe === k))) res.caixas.push(`ACOLHIDO: sem a luz atrás de ${k}`); } }
  // (MD · "muda tudo": a luz cresce)
  if (_muda150 && visK(_muda150.k) && !_semBrilho) { const { k, a, b } = _muda150, z = _md150[_cena] || (_md150[_cena] = { ini: null });
    if (_t <= a + 1e-6) z.ini = luzContraste128([k])[k];
    if (_t >= b && !z.fim) { z.fim = true; const v = luzContraste128([k])[k]; res.muda150 = [z.ini, v];
      if (z.ini == null || v == null) res.caixas.push(`MUDA: a luz atrás de ${k} não se mede (fora do quadro ou coberta)`);
      else if (v - z.ini < MD_DEGRAU) res.caixas.push(`MUDA: a luz atrás de ${k} cresce só ${(v - z.ini).toFixed(1)} (< ${MD_DEGRAU})`); } }
  // (ZB · [rev 1] a zombaria: o sorriso torto, a cabeça para trás, o dedo — nunca a palma de Jesus)
  if (_zomba150 && _t >= _zomba150.desde - 1e-6 && visK(_zomba150.k)) { const { k, alvo, sd, firme } = _zomba150, po = _pose[k] || {}, P = POS150();
    if (FAMILIA(po.e || '') !== 'trama') res.caixas.push(`ZOMBA: o rosto de ${k} fora da família do sorrisoFalso ('${po.e}': família ${FAMILIA(po.e || '')}, precisa trama)`);
    if (po.concha || po.palmas) res.caixas.push(`ZOMBA: ${k} com a palma ${po.concha ? 'em concha' : 'aberta'} (o gesto de Jesus: quem zomba aponta com o dedo)`);
    if (_t >= firme - 1e-6) { const cab = (po.cabeca || 0) * -sd, u = bracoPos(po.arms || SOLTO_O, sd).mao[0], fora = (u - OMBRO[sd]) * sd; res.zomba150 = [+cab.toFixed(2), +(po.ergue || 0).toFixed(3), +fora.toFixed(2)];
      if (!(cab > 0)) res.caixas.push(`ZOMBA: a cabeça de ${k} não vai para trás (cabeca·(−lado) ${cab.toFixed(2)} ≤ 0)`);
      if (!((po.ergue || 0) > 0)) res.caixas.push(`ZOMBA: o queixo de ${k} não está erguido (ergue ${(po.ergue || 0).toFixed(3)} ≤ 0)`);
      if (!(sd < 0 ? po.dedoE : po.dedo)) res.caixas.push(`ZOMBA: ${k} sem o DEDO apontando ${alvo}`);
      if (fora < OI_FORA) res.caixas.push(`ZOMBA: o dedo de ${k} não sai para o lado (o punho ${fora.toFixed(2)} além do ombro < ${OI_FORA})`);
      if (P[k] && P[alvo]) { const xa = visK(alvo) ? SPx(cards[alvo].m.position)[0] : SPx(V3(P[alvo][0], 1, P[alvo][1]))[0], xk = SPx(cards[k].m.position)[0];
        if (Math.sign(xa - xk) !== sd) res.caixas.push(`ZOMBA: o dedo de ${k} aponta para o lado OPOSTO de ${alvo}`); } } }
  // (SF · sem sofrimento à vista)
  for (const k of PL_KS) { if (!visK(k)) continue; const e = (_pose[k] || {}).e || ''; if (SF_E.test(e)) res.caixas.push(`SOFRIMENTO no rosto de ${k} ('${e}': o pedido é sem sofrimento à vista)`); }
}
// ═════════ [159] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE EXATO: regra 140) ═════════
//   PJ PELE dos dois povos e de quem "fica pior": a média dos que comem da mesa do rei e dos magos (os que perdem na comparação) não fica mais de GR_X (10) abaixo da
//      média dos quatro, e a média dos babilônios não difere da dos judeus mais de GR_X (a unidade da GR de 148: nenhum grupo marcado pela pele)
//   CT o CERCO sem violência e na tela: no fim das tendas (_cerco159.b) todas de pé (escala y ≥ 0,999 da de pé, TENDA_ESC) e ≥ CT_LADO (2) tendas visíveis de CADA lado do portão da cidade
//      na tela (o anel abraça a cidade); nenhum cartão além do rei no quadro (nenhum soldado: o cerco é só de tendas)
//   VN o VINHO sem embriaguez: em todo plano, nenhum rosto da família da bebedeira (tonto, sono, bocejo e [r1] o cansado 'tired': pálpebra caída lê ressaca); com a bandeja nas mãos, o centro dela fica ABAIXO da linha dos
//      ombros de quem segura (v > VN_V, 455: a taça nunca sobe à boca)
//   TR os NOMES novos: com _troca159, quem recebe o nome está no quadro, a palma de Aspenaz vai para o lado DELE na tela e ele OLHA para Aspenaz (look·dir ≥ AR_LOOK, 0,3)
//   CP "compara": do meio da ação até CP_MEIO (0,3 s) depois o olhar do encarregado está nos quatro (look ≤ −AR_LOOK) e do fim em diante nos outros (look ≥ AR_LOOK)
//   RB "aparência melhor e mais robustos" SEM EXAGERO: quem melhora sorri (família alegre) com o rosto erguido (ergue > 0), NINGUÉM muda de tamanho (escala do cartão
//      a ≤ RB_ESC, 5%, de 1) e os outros não sorriem (a comparação) nem sofrem demais (choro, angústia, grito, medo, choque)
//   TU2 o "você" (_tu150) com o lado medido nos CARTÕES: a TU herdada só mede o lado com as posições da 150 (bom/jesus/mau); aqui, com o alvo no quadro, a palma
//      vai para o lado DELE na tela
//   OB [r1] o OBJETO DO VERBO (_obj) inteiro no quadro em TODO plano (a A11 herdada só olhava no insert): a caixa dele a ≥ 5% das bordas (|x|, |y| ≤ 0,9)
//   TP [r1] TELEPORTE no corte: o mesmo nomeado (no _foco dos dois lados) com a câmera no MESMO ângulo (Δ < 15°) e do MESMO tamanho (Δ < 15%) que muda de lugar
//      na tela mais de 10% = ERRO (regras 78/130/192: a fila "pula" de vaga com a mesma câmera)
//   TS o TESOURO sem ídolo: no plano do tesouro o ÚNICO cartão no quadro é o rei (nenhuma figura, estátua ou "deus" com rosto)
const PJ_GANHA = ['daniel', 'hananias', 'misael', 'azarias'], PJ_PERDE = ['jovem1', 'jovem2', 'mago1', 'mago2'], PJ_BAB = ['rei', 'aspenaz', 'guarda', 'mago1', 'mago2'];
const CT_LADO = 2, VN_V = 455, VN_E = /^(tonto|sleep|boceja|tired)$/, RB_ESC = 0.05, RB_EXTREMO = /^(chora|falaChora|angustia|falaAngustia|grita|medo|falaMedo|choque|falaChoque)$/;
const CP_MEIO = 0.3, OB_BORDA = 0.9, TP_ANG = 15, TP_ALT = 0.15, TP_POS = 0.10;
let _tp159 = null;
const tpFoto159 = () => { const d = cam.getWorldDirection(V3(0, 0, 0)), ks = {};
  for (const k of _foco) { if (!cards[k] || !cards[k].m.visible) continue; const P = cards[k].m.position, T = topoCartao(k), qt = proj(T.x, T.y, T.z), qp = proj(P.x, P.y, P.z), M = poseCartao(k, 300, 560), qm = proj(M.x, M.y, M.z);
    ks[k] = { alt: (qt[1] - qp[1]) / 2, x: qm[0], y: qm[1] }; }
  return { t: _t, cena: _cena, cy: Math.atan2(d.x, d.z) * 180 / Math.PI, ks }; };   // o olhar fica nos quatro por 0,3 s a partir do meio da ação
function auditoria159(res, vis) {
  const visK = k => cards[k] && cards[k].m.visible, medL = ks => ks.map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / ks.length;
  // (PJ)
  { const dP = medL(PJ_PERDE) - medL(PJ_GANHA), dB = medL(PJ_BAB) - medL(PJ_GANHA); res.pele159 = [+dP.toFixed(2), +dB.toFixed(2)];
    if (dP < -GR_X) res.caixas.push(`PELE: quem fica pior (outros e magos) ${dP.toFixed(2)} abaixo dos quatro (< −${GR_X})`);
    if (Math.abs(dB) > GR_X) res.caixas.push(`PELE: babilônios e judeus a ${dB.toFixed(2)} um do outro (> ${GR_X})`); }
  // (CT)
  if (_cerco159) { for (const [k] of vis) if (k !== 'rei') res.caixas.push(`CERCO: o cartão de ${k} no quadro do cerco (só o rei e as tendas: nenhum soldado)`);
    if (_t >= _cerco159.b - 1e-6) { const xc = SPx(V3(JX, 1, JZ))[0]; let e = 0, d = 0;
      for (const G of TENDAS) { if (!G.visible) continue; if (G.scale.y < 0.999 * TENDA_ESC) { res.caixas.push('CERCO: tenda ainda não está de pé no fim'); break; }
        const q = SPx(V3(G.position.x, 1.4, G.position.z)); if (q[2] > 1 || q[0] < 0 || q[0] > W || q[1] < 0 || q[1] > H) continue; if (q[0] < xc) e++; else d++; }
      res.cerco159 = [e, d]; if (e < CT_LADO || d < CT_LADO) res.caixas.push(`CERCO: tendas de um lado só (${e} à esquerda, ${d} à direita do portão: precisa ${CT_LADO} de cada)`); } }
  // (VN)
  for (const [k] of vis) { const e = (_pose[k] || {}).e || ''; if (VN_E.test(e)) res.caixas.push(`VINHO: rosto de embriaguez em ${k} ('${e}')`); }
  for (const s of _segura) if (s.nome === 'bandeja' && visK(s.dono) && BANDEJA159.m.visible) { const v = paraCartao(s.dono, BANDEJA159.m.position)[1]; res.bandeja159 = +v.toFixed(1);
    if (v <= VN_V) { res.caixas.push(`VINHO: a bandeja com a taça sobe à linha dos ombros de ${s.dono} (v ${v.toFixed(1)} ≤ ${VN_V})`); break; } }
  // (TR)
  if (_troca159 && _t >= _troca159.desde - 1e-6) { const { k, alvo, sd } = _troca159;
    if (!visK(alvo)) res.caixas.push(`NOME: ${alvo} fora do quadro na troca do nome`);
    else { const xa = SPx(cards[alvo].m.position)[0], xk = SPx(cards[k].m.position)[0], la = (_pose[alvo] || {}).look || 0, dir = Math.sign(xk - xa);
      if (Math.sign(xa - xk) !== sd) res.caixas.push(`NOME: a palma de ${k} vai para o lado OPOSTO de ${alvo}`);
      if (la * dir < AR_LOOK) res.caixas.push(`NOME: ${alvo} não olha para ${k} (look·dir ${(la * dir).toFixed(3)} < ${AR_LOOK})`); } }
  // (CP)
  if (_compara159 && visK(_compara159.k)) { const { k, m, b } = _compara159, l = (_pose[k] || {}).look || 0;   // (por QUADRO, sem estado: o meio é a janela [m, m + CP_MEIO])
    if (_t >= m - 1e-6 && _t <= m + CP_MEIO && l > -AR_LOOK) res.caixas.push(`COMPARA: ${k} não olha para os quatro no meio (look ${l.toFixed(3)} > −${AR_LOOK})`);
    if (_t >= b - 1e-6 && l < AR_LOOK) res.caixas.push(`COMPARA: ${k} não olha para os outros no fim (look ${l.toFixed(3)} < ${AR_LOOK})`); }
  // (RB)
  if (_robusto159 && _t >= _robusto159.desde - 1e-6) { for (const k of _robusto159.ks) { if (!visK(k)) continue; const po = _pose[k] || {};
      if (FAMILIA(po.e || '') !== 'alegre') res.caixas.push(`ROBUSTO: ${k} sem o sorriso ('${po.e}')`);
      if (!((po.ergue || 0) > 0)) res.caixas.push(`ROBUSTO: ${k} sem o rosto erguido (ergue ${(po.ergue || 0).toFixed(3)} ≤ 0)`); }
    for (const k of [..._robusto159.ks, ...(_robusto159.outros || [])]) if (visK(k) && Math.abs(cards[k].m.scale.x - 1) > RB_ESC) res.caixas.push(`ROBUSTO com EXAGERO: o cartão de ${k} com escala ${cards[k].m.scale.x.toFixed(4)} (> ${RB_ESC} de 1)`);
    for (const k of _robusto159.outros || []) { if (!visK(k)) continue; const e = (_pose[k] || {}).e || '';
      if (FAMILIA(e) === 'alegre') res.caixas.push(`ROBUSTO: ${k} (o que fica pior) sorrindo ('${e}': some a comparação)`);
      if (RB_EXTREMO.test(e)) res.caixas.push(`ROBUSTO com EXAGERO: ${k} com rosto de sofrimento ('${e}')`); } }
  // (TU2)
  if (_tu150 && _t >= _tu150.desde && visK(_tu150.k) && visK(_tu150.alvo)) { const { k, alvo, sd } = _tu150, xa = SPx(cards[alvo].m.position)[0], xk = SPx(cards[k].m.position)[0];
    if (Math.sign(xa - xk) !== sd) res.caixas.push(`VOCÊ: a palma de ${k} vai para o lado OPOSTO de ${alvo} (medido nos cartões)`); }
  // (OB)
  if (_obj) { const c = caixaTela(_obj[1]); if (c && !c.atras && (c.x0 < -OB_BORDA || c.x1 > OB_BORDA || c.y0 < -OB_BORDA || c.y1 > OB_BORDA)) res.caixas.push(`OBJETO DO VERBO ${_obj[0]} a menos de 5% da borda (x ${c.x0.toFixed(4)}…${c.x1.toFixed(4)}, y ${c.y0.toFixed(3)}…${c.y1.toFixed(3)}: regras 8/65)`); }
  // (TP) (a AUDIT roda 2× no mesmo t: o segundo repete os erros do primeiro)
  { const A = _tp159; if (A && Math.abs(_t - A.t) <= 0.001 && A.cena === _cena) { if (A.err) res.caixas.push(...A.err); }
    else { const B = tpFoto159(), err = [];
      if (A && A.cena !== _cena && _t - A.t > 0 && _t - A.t < 0.05) { const dAng = Math.abs(((B.cy - A.cy + 540) % 360) - 180);
        for (const k of Object.keys(B.ks)) { const a = A.ks[k], b = B.ks[k]; if (!a) continue; const dAlt = Math.abs(b.alt - a.alt) / Math.max(1e-6, a.alt, b.alt), dPos = Math.hypot((b.x - a.x) / 2, (b.y - a.y) / 2);
          if (dAng < TP_ANG && dAlt < TP_ALT && dPos > TP_POS) err.push(`TELEPORTE de ${k} no corte ${A.cena} → ${B.cena} (mesmo ângulo Δ ${dAng.toFixed(1)}° < ${TP_ANG}°, mesmo tamanho Δ ${(dAlt * 100).toFixed(1)}% < 15%, muda ${(dPos * 100).toFixed(2)}% > 10% de lugar: regras 78/130/192)`); } }
      B.err = err; res.caixas.push(...err); _tp159 = B; } }
  // (TS)
  // [165] o plano do tesouro de 159 é o '05' DIANTE do tesouro (x = TX): o '05' de outra história em outro lugar não é o tesouro (a regra continua inteira no tesouro)
  if (_cena.startsWith('05 ') && Math.abs(cam.position.x - TX) < 40) for (const [k] of vis) if (k !== 'rei') res.caixas.push(`TESOURO: a figura de ${k} no tesouro (nenhum ídolo ou "deus" com rosto)`);
}
// ═════════ [165] AUDIT própria (cada regra com um caso em testeQuebra165 que PRECISA falhar e um caso no LIMITE EXATO: regra 140) ═════════
//   PR a PERSEGUIÇÃO sem contato: nas cenas da rejeição (_rej165) nenhuma mão de quem rejeita a menos de PR_MIN da largura do corpo/mãos de João (e vice-versa: escGap139)
//   PE a pele: quem rejeita/briga (REJ165) e o pobre (POBRE165) nunca mais escuros que os outros (média a mais de GR_X abaixo da média de PE_OUT)
//   BA o SINAL de cada bem-aventurança, a partir da palavra (_bemav165.desde): pobre = [r2] a TIGELA vazia nas mãos (antes: a palma aberta para cima); chora = o rosto do choro; manso = a mão deitada no
//      peito (_maoPeito dele); fome e sede de justiça = a balança DESEQUILIBRADA (≥ BA_BAL_MIN graus); herdar = a palma aponta LONGE (_apontaLonge dele); saciado = a balança
//      ACERTADA (≤ BA_BAL_EQ grau); consolado (CS) = quem chorava com o rosto da família 'alegre', a amiga NO QUADRO e ao alcance do braço (os rostos a ≤ CS_DIST m: ~0,6 m de
//      braço de cada uma; medido no mundo, não na tela, para não depender da câmera) (e antes da virada
//      ela ainda NÃO sorri)
//   PZ a PAZ: os dois começam olhando para LONGE um do outro (look·dir < 0 até _paz165.a) e terminam olhando um para o outro (look·dir ≥ PZ_LOOK a partir de _paz165.b),
//      e o pacificador fica ENTRE os dois na tela
//   DE Deus só como LUZ: nos planos da coluna (_deus165) nenhum cartão além dos citados com o centro na faixa |x| < DE_X da tela (nenhuma "figura" na luz)
//   FP PÉS NA CABEÇA (revisão r1, regras 117/186): para TODOS os cartões visíveis, os pés (a barra da túnica, u 205…395, v 1000) de quem está mais LONGE da câmera
//      nunca ficam a menos de FP_MIN da altura do quadro ACIMA do topo desenhado da cabeça (TOPO_V139, com o desce de quem senta/ajoelha) de quem está mais PERTO, quando a
//      barra e a cabeça (±0,27 m) se cruzam na horizontal da tela (pés abaixo do topo também contam: o de trás "sai" da cabeça do da frente)
//   AP APONTAR o morro (revisão r1, regra 173), medido no DESENHO: o alvo (_aponta165.alvo, um ponto do mundo) dentro do quadro (≥ AP_BORDA da borda); o ANTEBRAÇO
//      (cotovelo → mão, na tela) e a linha ombro → mão a ≤ AP_ANG da linha ombro → alvo (o gesto do "você", antebraço de lado à altura da cintura, não aponta o morro)
//   TG a TIGELA VAZIA do 09 (revisão r2): à vista (no quadro, ≥ 5% da borda), SEGURA pelas DUAS mãos do dono (_segura), com ≥ TG_ALT da altura do quadro (o mínimo do
//      objeto-chave, o mesmo da bolsa de 104), a BOCA virada para a câmera (cos ≥ TG_BOCA: o vazio à vista) e o fundo VAZIO (o disco de madeira, nada dentro);
//      [r3] o INTERIOR (parede e fundo) ≥ TG_ESC 40 de luminância abaixo do exterior, o fundo não mais claro que a parede, e a BORDA DE TRÁS inteira na frente do cartão do dono;
//      [r3 · conferência] o EXTERIOR ≥ TG_PELE 40 de luminância longe de todos os tons da pele desenhada de quem segura (regra 55)
//   OT BRAÇO EM "T" COM A MÃO NO OMBRO (revisão r2, regras 132/176): o cotovelo a menos de OT_DV px ABAIXO do ombro (na altura dele ou acima) com a mão a menos de
//      OT_D px do ombro (no desenho do cartão) = ERRO, para todos os cartões (a "concha" de asas do 09 da r1: cotovelo 45 px abaixo, a mão a 33 px do ombro)
//   SE Jesus SENTA (05) dentro do plano (ajoelhado ≤ 0,01 antes de _senta165.a e ≥ SE_AJ depois de _senta165.b) e continua sentado (≥ SE_AJ) em todo plano marcado
const PR_MIN = 0.08, BA_BAL_MIN = 15, BA_BAL_EQ = 1, CS_DIST = 1.2, PZ_LOOK = 0.3, DE_X = 1.2, SE_AJ = 0.99, FP_MIN = 0.05, AP_ANG = 30, AP_BORDA = 0.05, TG_ALT = 0.08, TG_BOCA = 0.3, TG_ESC = 40, TG_PELE = 40, OT_DV = 60, OT_D = 80;
const PE_OUT = ['jesus', 'pedro', 'joao', 'hananias', 'vizinha', 'vizinho', 'fiel', 'povo2', 'homem', 'moco', 's1', 'f2'];
CZ_KS.push('colega');   // [r1] os braços cruzados da desconfiança (regra 90) SÓ no colega do 21 (a CZ de 148 confere o rosto sem sorriso e de olhos abertos)
function auditoria165(res, vis) {
  const visK = k => cards[k] && cards[k].m.visible, medL = ks => ks.map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / ks.length, xT = k => SPx(cards[k].m.position)[0];
  // (PE)
  { const dR = medL(REJ165) - medL(PE_OUT), dP = medL([POBRE165]) - medL(PE_OUT); res.pele165 = [+dR.toFixed(2), +dP.toFixed(2)];
    if (dR < -GR_X) res.caixas.push(`PELE: quem rejeita/briga ${dR.toFixed(2)} abaixo dos outros (< −${GR_X})`);
    if (dP < -GR_X) res.caixas.push(`PELE: o pobre ${dP.toFixed(2)} abaixo dos outros (< −${GR_X})`); }
  // (PR)
  if (_rej165 && visK(_rej165.alvo)) for (const k of _rej165.ks) { if (!visK(k)) continue; const g = escGap139(k, _rej165.alvo).d;
    if (g < PR_MIN) res.caixas.push(`PERSEGUIÇÃO COM CONTATO: ${k} a ${(g * 100).toFixed(4)}% de ${_rej165.alvo} (< ${PR_MIN * 100}%: só gesto, ninguém encosta)`); }
  // (BA / CS)
  if (_bemav165 && visK(_bemav165.k)) { const { k, sinal, desde, outro } = _bemav165, P = _pose[k] || {}, ja = _t >= desde - 1e-6;
    if (sinal === 'consolo') { const fam = FAMILIA(P.e || '');
      if (!ja && _t < desde - 0.45 && fam === 'alegre') res.caixas.push(`CONSOLO: ${k} já sorri antes de ser consolada`);
      if (ja) { if (fam !== 'alegre') res.caixas.push(`CONSOLO: ${k} sem o rosto alegre depois do consolo ('${P.e}')`);
        if (!visK(outro)) res.caixas.push(`CONSOLO: ${outro} (quem consola) fora do quadro`);
        else { const d = rostoCartao(k).distanceTo(rostoCartao(outro)); res.cs165 = +d.toFixed(4);
          if (d > CS_DIST) res.caixas.push(`CONSOLO: ${outro} longe de ${k} (rostos a ${d.toFixed(4)} m > ${CS_DIST} m: fora do alcance do braço)`); } } }
    else if (ja) {
      const a = _bal165 ? Math.abs(_bal165.a) : null; if (a != null) res.bal165 = +a.toFixed(3);
      if (sinal === 'concha' && !P.concha) res.caixas.push(`BEM-AVENTURANÇA "pobre": ${k} sem a palma aberta para cima`);
      if (sinal === 'tigela' && !(visivel(TIG165) && _segura.some(sg => sg.nome === 'tigela de madeira' && sg.dono === k))) res.caixas.push(`BEM-AVENTURANÇA "pobre": ${k} sem a tigela vazia nas mãos`);
      if (sinal === 'chora' && P.e !== 'chora') res.caixas.push(`BEM-AVENTURANÇA "chora": ${k} sem o rosto do choro ('${P.e}')`);
      if (sinal === 'peito' && !(_maoPeito && _maoPeito.k === k)) res.caixas.push(`BEM-AVENTURANÇA "manso": ${k} sem a mão deitada no peito`);
      if (sinal === 'herda' && !(_apontaLonge && _apontaLonge.k === k)) res.caixas.push(`BEM-AVENTURANÇA "herdar": ${k} sem a palma apontando a terra ao longe`);
      if (sinal === 'balanca' && (a == null || a < BA_BAL_MIN)) res.caixas.push(`BEM-AVENTURANÇA "justiça": a balança quase equilibrada (${a == null ? '—' : a.toFixed(3)}° < ${BA_BAL_MIN}°)`);
      if (sinal === 'saciado' && (a == null || a > BA_BAL_EQ)) res.caixas.push(`BEM-AVENTURANÇA "saciado": a balança ainda torta (${a == null ? '—' : a.toFixed(3)}° > ${BA_BAL_EQ}°)`); } }
  // (PZ)
  if (_paz165) { const [p, q] = _paz165.ks; if (visK(p) && visK(q)) { const xp = xT(p), xq = xT(q), dp = Math.sign(xq - xp), lp = ((_pose[p] || {}).look || 0) * dp, lq = ((_pose[q] || {}).look || 0) * -dp;
      res.paz165 = [+lp.toFixed(3), +lq.toFixed(3)];
      if (_t <= _paz165.a + 1e-6) for (const [k, l] of [[p, lp], [q, lq]]) if (l >= 0) res.caixas.push(`PAZ: ${k} já começa olhando para o outro (look·dir ${l.toFixed(3)} ≥ 0)`);
      if (_t >= _paz165.b - 1e-6) for (const [k, l] of [[p, lp], [q, lq]]) if (l < PZ_LOOK) res.caixas.push(`PAZ: ${k} não vira para o outro (look·dir ${l.toFixed(3)} < ${PZ_LOOK})`);
      if (visK(_paz165.meio)) { const xm = xT(_paz165.meio); if ((xm - xp) * (xm - xq) >= 0) res.caixas.push(`PAZ: ${_paz165.meio} (quem faz a paz) fora do meio dos dois`); }
      else res.caixas.push(`PAZ: ${_paz165.meio} (quem faz a paz) fora do quadro`); } }
  // (DE)
  if (_deus165) for (const k of Object.keys(cards)) { if (!visK(k) || _deus165.ks.includes(k)) continue; const q = proj(cards[k].m.position.x, cards[k].m.position.y + 0.9, cards[k].m.position.z);
    if (q[2] < 1 && Math.abs(q[0]) < DE_X) res.caixas.push(`DEUS SÓ COMO LUZ: o cartão de ${k} no plano da coluna (centro em x ${q[0].toFixed(4)}, |x| < ${DE_X})`); }
  // (FP)
  { const vk = Object.keys(cards).filter(visK); let pior = null;
    for (const b of vk) for (const a of vk) { if (a === b) continue; const g = fpGap165(a, b); if (g == null) continue;
      if (!pior || g < pior.g) pior = { a, b, g };
      if (g < FP_MIN) res.caixas.push(`PÉS NA CABEÇA: os pés de ${b} a ${(g * 100).toFixed(4)}% da altura acima do topo da cabeça de ${a} (< ${FP_MIN * 100}%: parece em pé na cabeça, regras 117/186)`); }
    if (pior) res.fp165 = [pior.a, pior.b, +(pior.g * 100).toFixed(4)]; }
  // (AP)
  if (_aponta165 && visK(_aponta165.k)) { const a = apAng165(_aponta165); res.ap165 = a ? [+a.ant.toFixed(4), +a.mao.toFixed(4)] : null;
    if (!a) res.caixas.push(`APONTA O MORRO: o alvo de ${_aponta165.k} fora do quadro (< ${AP_BORDA * 100}% da borda)`);
    else { if (a.ant > AP_ANG) res.caixas.push(`APONTA O MORRO: o antebraço de ${_aponta165.k} a ${a.ant.toFixed(4)}° da linha ombro → morro (> ${AP_ANG}°: regra 173)`);
      if (a.mao > AP_ANG) res.caixas.push(`APONTA O MORRO: a mão de ${_aponta165.k} a ${a.mao.toFixed(4)}° da linha ombro → morro (> ${AP_ANG}°: regra 173)`); } }
  // (TG)
  if (_tigela165) { const k = _tigela165.k, n = _segura.filter(sg => sg.nome === 'tigela de madeira' && sg.dono === k).length, c = visivel(TIG165) ? caixaTela([TIG165]) : null;
    if (!c || c.atras) res.caixas.push(`TIGELA de ${k} fora do quadro ou escondida`);
    else { const alt = (c.y1 - c.y0) / 2, N = V3(0, 1, 0).applyQuaternion(TIG165.getWorldQuaternion(new THREE.Quaternion())), P = TIG165.getWorldPosition(V3(0, 0, 0)), cosB = N.dot(cam.position.clone().sub(P).normalize());
      res.tg165 = [+alt.toFixed(5), +cosB.toFixed(4)];
      if (c.x0 < -1 + 2 * AP_BORDA || c.x1 > 1 - 2 * AP_BORDA || c.y0 < -1 + 2 * AP_BORDA || c.y1 > 1 - 2 * AP_BORDA) res.caixas.push(`TIGELA de ${k} a menos de 5% da borda`);
      if (alt < TG_ALT) res.caixas.push(`TIGELA de ${k} pequena: ${(alt * 100).toFixed(4)}% da altura (< ${TG_ALT * 100}%)`);
      if (cosB < TG_BOCA) res.caixas.push(`TIGELA de ${k} com a boca escondida (cos ${cosB.toFixed(4)} < ${TG_BOCA}: o vazio não aparece)`);
      if (TIG165.userData.boca.material !== TIG165.userData.vazia || !TIG165.userData.boca.visible) res.caixas.push(`TIGELA de ${k} não está vazia`);
      // [r3] o INTERIOR (parede e fundo) ≥ TG_ESC de luminância ABAIXO do exterior (cores chapadas: a cor do material é a da tela) e o fundo NÃO mais claro que a parede
      //   (o degradê claro no meio da r2 lia como volume convexo: bola, pão, laranja)
      const ud = TIG165.userData, lE = lumCor165(ud.fora.material.color);
      for (const [nome, m] of [['a parede de dentro', ud.parede], ['o fundo', ud.fundo]]) { const dl = lE - lumCor165(m.material.color);
        if (dl < TG_ESC) res.caixas.push(`TIGELA de ${k} com o interior claro: ${nome} só ${dl.toFixed(4)} abaixo do exterior (< ${TG_ESC})`); }
      // [r3 · conferência] o EXTERIOR longe da PELE de quem segura: ≥ TG_PELE 40 de luminância (a regra 55: objeto-chave contra quem o segura) de TODOS os tons da
      //   pele desenhada (a cor do elenco e as duas pontas do degradê do rosto/mãos do drawRobed)
      { const dp = tgPele165(k); res.tg165.push(+dp.toFixed(4)); if (dp < TG_PELE) res.caixas.push(`TIGELA de ${k} da cor da PELE: o exterior só ${dp.toFixed(4)} de luminância longe da pele de quem segura (< ${TG_PELE}: regra 55)`); }
      { const df = lumCor165(ud.fundo.material.color) - lumCor165(ud.parede.material.color); if (df > 0) res.caixas.push(`TIGELA de ${k} com o CENTRO CLARO: o fundo ${df.toFixed(4)} acima da parede (> 0)`); }
      // [r3] a BORDA DE TRÁS à vista: o ponto da borda mais LONGE da câmera fica do lado da câmera do plano do cartão do dono (senão o cartão a corta: a "meia-esfera colada na barriga")
      { const dT = tgBordaTras165(k); res.tg165.push(+dT.toFixed(5));
        if (dT < 0) res.caixas.push(`TIGELA de ${k} com a BORDA DE TRÁS atrás do cartão (${(dT * 1000).toFixed(4)} mm < 0: o cartão corta a tigela)`); } }
    if (n !== 2) res.caixas.push(`TIGELA de ${k} sem as DUAS mãos (${n} de 2)`); }
  // (OT)
  for (const k of Object.keys(cards)) { if (!visK(k)) continue; const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
    for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), dv = b.cot[1] - b.sh[1], d = Math.hypot(b.mao[0] - b.sh[0], b.mao[1] - b.sh[1]);
      if (dv < OT_DV && d < OT_D) { res.caixas.push(`BRAÇO EM T com a mão no ombro: ${k} ${sd < 0 ? 'esquerdo' : 'direito'} (cotovelo ${dv.toFixed(4)} px abaixo do ombro < ${OT_DV}, mão a ${d.toFixed(1)} px do ombro < ${OT_D})`); break; } } }
  // (SE)
  if (_senta165 && visK(_senta165.k)) { const aj = (_pose[_senta165.k] || {}).aj || 0; res.senta165 = +aj.toFixed(4);
    if (_senta165.a != null && _t <= _senta165.a - 1e-6) { if (aj > 0.01) res.caixas.push(`SENTA: ${_senta165.k} já sentado antes do verbo (aj ${aj.toFixed(3)})`); }
    else if ((_senta165.b == null || _t >= _senta165.b - 1e-6) && aj < SE_AJ) res.caixas.push(`SENTA: ${_senta165.k} não está sentado (aj ${aj.toFixed(4)} < ${SE_AJ})`); }
}

// (FP) a folga (fração da altura do quadro) entre os pés de b (mais longe) e o topo da cabeça de a (mais perto), ou null se não se cruzam na horizontal / fora do quadro
function fpGap165(a, b) {
  const geo = k => { const m = cards[k].m, s0 = m.scale.x, po = _pose[k] || {}, y = yawDe(m), ax = Math.cos(y), az = -Math.sin(y), desce = 210 * (po.aj || 0) + (po.aj ? 0 : 150 * (po.sd || 0)) + (po.bob || 0) * 1000;
    const T = poseCartao(k, 300, (TOPO_V139[k] ?? 150) + desce), F = rostoCartao(k, 0, desce), qF = proj(F.x, F.y, F.z), A = poseCartao(k, 205, 1000), B = poseCartao(k, 395, 1000), qa = proj(A.x, A.y, A.z), qb = proj(B.x, B.y, B.z);
    const xl = proj(F.x - 0.27 * s0 * ax, F.y, F.z - 0.27 * s0 * az)[0], xr = proj(F.x + 0.27 * s0 * ax, F.y, F.z + 0.27 * s0 * az)[0];
    return { yt: proj(T.x, T.y, T.z)[1], hx0: Math.min(xl, xr), hx1: Math.max(xl, xr), cabOk: qF[2] < 1 && Math.abs(qF[0]) < 1.05 && Math.abs(qF[1]) < 1.05,
      py: (qa[1] + qb[1]) / 2, px0: Math.min(qa[0], qb[0]), px1: Math.max(qa[0], qb[0]), pesOk: qa[2] < 1 && qa[1] > -1 && qa[1] < 1, d: cam.position.distanceTo(m.position) }; };
  const A = geo(a), B = geo(b); if (!A.cabOk || !B.pesOk || A.d >= B.d - 0.05) return null;
  if (Math.min(B.px1, A.hx1) - Math.max(B.px0, A.hx0) <= 0) return null;
  return (B.py - A.yt) / 2;
}

// (AP) os ângulos (graus, na tela) do antebraço e da linha ombro → mão contra a linha ombro → alvo; null se o alvo sai do quadro
function apAng165({ k, sd, alvo }) {
  const b = bracoPos(_pose[k].arms, sd), P = (u, v) => SPx(poseCartao(k, u, v)), S = P(...b.sh), E = P(...b.cot), M = P(...b.mao), T = SPx(alvo);
  if (T[2] > 1 || T[0] < AP_BORDA * W || T[0] > (1 - AP_BORDA) * W || T[1] < AP_BORDA * H || T[1] > (1 - AP_BORDA) * H) return null;
  const ang = (a, b) => { const d = Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0]); return Math.abs(Math.atan2(Math.sin(d), Math.cos(d))) * 180 / Math.PI; }, st = [T[0] - S[0], T[1] - S[1]];
  return { ant: ang([M[0] - E[0], M[1] - E[1]], st), mao: ang([M[0] - S[0], M[1] - S[1]], st) };
}

// [r3] luminância (0–255) de uma THREE.Color em sRGB, sem arredondar (o caso no limite precisa de valor contínuo)
function mixHex165(a, b, t) { const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), ch = s => Math.round(((A >> s) & 255) * (1 - t) + ((B >> s) & 255) * t).toString(16).padStart(2, '0'); return `#${ch(16)}${ch(8)}${ch(0)}`; }   // o mix() do toon2
function tgPele165(k) { const pl = ELENCO[k].pele, lE = lumCor165(TIG165.userData.fora.material.color);
  return Math.min(...[pl, mixHex165(pl, '#ffe8c0', 0.25), mixHex165(pl, '#c98a7a', 0.45)].map(h => Math.abs(lE - lumCor165(new THREE.Color(h))))); }
function lumCor165(c) { const o = { r: 0, g: 0, b: 0 }; c.getRGB(o, THREE.SRGBColorSpace); return 255 * (0.299 * o.r + 0.587 * o.g + 0.114 * o.b); }
// [r3] distância (m) do ponto da borda da tigela mais LONGE da câmera ao plano do cartão de k, positiva do lado da câmera
function tgBordaTras165(k) { TIG165.updateMatrixWorld(true); const cd = cards[k].m, C = cd.getWorldPosition(V3(0, 0, 0)), n = V3(0, 0, 1).applyQuaternion(cd.getWorldQuaternion(new THREE.Quaternion())).normalize();
  if (n.dot(cam.position.clone().sub(C)) < 0) n.negate();
  let pior = Infinity; for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2, Q = TIG165.localToWorld(V3(TIG165_R * Math.cos(a), TIG165_Y, TIG165_R * Math.sin(a))); pior = Math.min(pior, Q.sub(C).dot(n)); }
  return pior; }
// ═════════ [174] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE EXATO, que também precisa falhar: regra 140) ═════════
//   S196 [rev 1] SENTADO DE FRENTE LÊ EM PÉ (regra 196, sem exceção por nome): a A1 herdada acusa TODO cartão sentado (sd > 0,01) cujo quadro não cumpre o texto da
//      regra — sentado196(k): um ASSENTO à vista sob ele (o trono, só de quem está nele: _trono174.k), a câmera a ≥ S196_ELEV (35°, regras 1/57) ACIMA do ombro
//      DESENHADO (poseCartao(k, 300, 455), já com a descida do sentar) e a ≥ S196_GIRO (45°) da FRENTE do assento (de través, em TRÊS-QUARTOS: o assento e o colo vistos
//      de lado). Os números vêm do texto: 35° é a "câmera a ≥ 35–40° de cima" da regra 57 (e o "câmera alta em 3/4 (≥ 35°)" do MANUAL); 45° é o próprio TRÊS-QUARTOS
//      (o meio do caminho entre a frente, 0°, e o perfil, 90°) — o MESMO limite que esta AUDIT já usa para "perfil ou 3/4" na SP (SP_PERFIL, regra 186). [rev 1, construtor 3:
//      o 25° do construtor interrompido não estava em regra nenhuma e deixava passar a câmera a 26–30° do 09/24/26; com 45° todos os planos do Rei foram reenquadrados]
//   TR o REI SENTADO no TRONO (regras 2/92/196): o cartão NO lugar do assento (a ≤ TR_POS m de REI_P
//      e os pés no pedestal); o ASSENTO e os DOIS BRAÇOS do trono dentro do quadro (o trono que se vê é o que diz "sentado"); o assento coberto pelo cartão ≤ TR_COB (70%:
//      regra 92) — a almofada amostrada numa grade na tela, coberta = dentro do contorno do corpo desenhado e atrás dele; SENTAR dentro do plano (sd ≤ 0,01 antes de
//      _trono174.a e ≥ TR_SD depois de _trono174.b, regra 2) e SENTADO (≥ TR_SD) em todo outro plano do trono
//   SP o REBANHO se SEPARA na tela (06): antes de "ovelhas" ele está MISTURADO (algum bode à direita de alguma ovelha); depois do passo das ovelhas TODA ovelha à DIREITA do
//      Rei e depois do passo dos bodes TODO bode à ESQUERDA (o centro do bicho na tela, > 0 px do centro do Rei); na palavra ("ovelhas"/"bodes") cada bicho citado INTEIRO e a
//      ≥ SP_BORDA da borda (regras 6/182/156) e de PERFIL ou 3/4 (o eixo do corpo a ≥ SP_PERFIL graus da linha da câmera: regra 186)
//   CB nenhum lado marcado pela COR: a pele média dos da ESQUERDA não fica mais de GR_X (10) abaixo da dos da direita (a unidade da GR de 148), e a pelagem do BODE não fica
//      mais de GR_X abaixo da da OVELHA (só o CORPO — a pelagem que enche a tela —, no material do desenho; [rev 1] a média com a cara escondia o corpo mais escuro)
//   ND "não me deram" (20b/21): o pequenino continua SEM o objeto (a tigela vazia / a palma vazia: nada de pão, copo ou água nas mãos dele), quem passa NÃO se aproxima (a
//      distância na tela ao pequenino só cresce) e NÃO olha para ele (look·dir ≤ 0)
//   AF "se afastem" / "tormento" (19/29) SEM castigo: o grupo anda para LONGE do Rei na tela (o sinal de dir) > 0 m, com o rosto da família TRISTE (nenhum rosto de raiva,
//      medo, choque ou grito — a lista RAIVA de 099 e a SF de 150) e nenhuma luz, fogo ou coluna no plano (nenhuma peça de glow acesa)
//   VE "vinde" (08): os benditos andam PARA o Rei (o sinal de dir na tela) durante o passo e sorriem (família alegre) depois dele
const SP_PERFIL = 45, S196_ELEV = 35, S196_GIRO = SP_PERFIL;   // (SP_PERFIL = 45: 3/4)
// (S196) a elevação da câmera sobre o ombro desenhado de k e o giro dela em volta da frente do assento (graus, no chão)
function med196(k) { const S = poseCartao(k, 300, 455), C = cam.position, P = cards[k].m.position, elev = Math.atan2(C.y - S.y, Math.hypot(C.x - S.x, C.z - S.z)) * 180 / Math.PI,
    F = V3(0, 0, 1).applyQuaternion(TRONO174.getWorldQuaternion(new THREE.Quaternion())).setY(0).normalize(), D = V3(C.x - P.x, 0, C.z - P.z).normalize();
  return { elev, giro: Math.acos(clamp(F.dot(D), -1, 1)) * 180 / Math.PI }; }
// (S196) o motivo do ERRO de quem está sentado (null = o quadro cumpre a regra 196)
function sentado196(k) { if (!_trono174 || _trono174.k !== k || !visivel(TRONO174)) return 'sem assento à vista';
  const { elev, giro } = med196(k);
  if (elev < S196_ELEV) return `de FRENTE: a câmera só ${elev.toFixed(4)}° acima do ombro (< ${S196_ELEV}°)`;
  if (giro < S196_GIRO) return `de FRENTE: a câmera a ${giro.toFixed(4)}° da frente do assento (< ${S196_GIRO}°: de través, em 3/4)`;
  return null; }
const TR_POS = 0.02, TR_COB = 0.70, TR_SD = 0.99, SP_BORDA = 0.05;
const FAM_TRISTE174 = /^(sad|tristeBaixo|abatido|falaTriste)$/;
function auditoria174(res, vis) {
  const visK = k => cards[k] && cards[k].m.visible, medL = ks => ks.map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / ks.length;
  // (CB)
  { const dP = medL(ESQ174) - medL(DIR174), lb = a => lumCor165(a.corpo.children[0].material.color),
      dB = BODES174.map(lb).reduce((a, b) => a + b, 0) / BODES174.length - OVELHAS174.map(lb).reduce((a, b) => a + b, 0) / OVELHAS174.length;
    res.cb174 = [+dP.toFixed(4), +dB.toFixed(4)];
    if (dP < -GR_X) res.caixas.push(`PELE: os da esquerda ${dP.toFixed(4)} abaixo dos da direita (< −${GR_X}: nenhum lado marcado pela pele)`);
    if (dB < -GR_X) res.caixas.push(`PELAGEM: o bode ${dB.toFixed(4)} abaixo da ovelha (< −${GR_X}: nenhum lado marcado pela cor)`); }
  // (S196) a medida no res (a A1 acusa; aqui só o registro para a sonda)
  if (_trono174 && visK(_trono174.k) && (_pose[_trono174.k] || {}).sd > 0.01) { const q = med196(_trono174.k); res.s196 = [+q.elev.toFixed(4), +q.giro.toFixed(4)]; }
  // (TR)
  for (const k of Object.keys(cards)) { if (!visK(k)) continue; const po = _pose[k] || {}; if ((po.sd || 0) <= 0.01) continue;
    if (!_trono174 || _trono174.k !== k) continue;   // (sem trono: a A1 herdada já acusa)
    const P = cards[k].m.position, d = Math.hypot(P.x - REI_P[0], P.z - REI_P[1]); res.tr174 = [+d.toFixed(4)];
    if (d > TR_POS || Math.abs(P.y - THR_PED) > 0.01) res.caixas.push(`TRONO: ${k} sentado FORA do assento (a ${d.toFixed(4)} m do lugar > ${TR_POS} m, os pés em ${P.y.toFixed(3)} m)`);
    if (!visivel(TRONO174)) { res.caixas.push(`TRONO: ${k} sentado sem o trono no quadro`); continue; }
    if (po.sd > 0.5) { const dentro = o => { const c = caixaTela([o]); return c && !c.atras && c.x0 >= -1 && c.x1 <= 1 && c.y0 >= -1 && c.y1 <= 1; };
      for (const [nome, o] of [['o assento', THR_PARTES.assento], ['o braço esquerdo', THR_PARTES.bracos[0]], ['o braço direito', THR_PARTES.bracos[1]]]) if (!dentro(o)) res.caixas.push(`TRONO: ${nome} do trono fora do quadro (${k} sentado: regras 92/196)`);
      const cob = trCobre174(k); res.tr174.push(+cob.toFixed(4));
      if (cob > TR_COB) res.caixas.push(`TRONO: o assento ${(cob * 100).toFixed(4)}% coberto pelo cartão de ${k} (> ${TR_COB * 100}%: regra 92)`); } }
  if (_trono174 && visK(_trono174.k)) { const sd = (_pose[_trono174.k] || {}).sd || 0, { a, b } = _trono174;
    if (a != null && _t <= a - 1e-6) { if (sd > 0.01) res.caixas.push(`TRONO: ${_trono174.k} já sentado antes do verbo (sd ${sd.toFixed(4)})`); }
    else if ((b == null || _t >= b - 1e-6) && sd < TR_SD) res.caixas.push(`TRONO: ${_trono174.k} não está sentado (sd ${sd.toFixed(4)} < ${TR_SD})`); }
  // (SP)
  if (_rebanho174) { const { R, ov, bd, pal } = _rebanho174, xr = SPx(cards.jesus.m.position.clone().setY(0.6))[0], X = r => SPx(r.a.G.position.clone().setY(r.a.G.position.y + 0.35 * r.a.G.scale.x))[0];
    const O = R.filter(r => r.ov), B = R.filter(r => !r.ov);
    if (_t <= ov[0] + 1e-6 && !B.some(b => O.some(o => X(b) > X(o)))) res.caixas.push('REBANHO já começa separado (nenhum bode à direita de uma ovelha na tela: a separação tem de acontecer no plano)');
    if (_t >= ov[1] - 1e-6) for (const o of O) { const dx = X(o) - xr; if (dx <= 0) res.caixas.push(`REBANHO: uma ovelha à ESQUERDA do Rei depois de "ovelhas pra direita" (${dx.toFixed(4)} px ≤ 0)`); }
    if (_t >= bd[1] - 1e-6) for (const b of B) { const dx = xr - X(b); if (dx <= 0) res.caixas.push(`REBANHO: um bode à DIREITA do Rei depois de "bodes pra esquerda" (${dx.toFixed(4)} px ≤ 0)`); }
    for (const [lista, t0, nome] of [[O, pal.ov, 'ovelha'], [B, pal.bd, 'bode']]) if (Math.abs(_t - t0) < 0.2) for (const r of lista) {
      const c = caixaTela([r.a.G]); if (!c || c.atras) { res.caixas.push(`REBANHO: ${nome} fora do quadro na palavra`); continue; }
      const bo = Math.min(c.x0 + 1, 1 - c.x1, c.y0 + 1, 1 - c.y1) / 2; if (bo < SP_BORDA) res.caixas.push(`REBANHO: ${nome} a ${(bo * 100).toFixed(4)}% da borda na palavra (< ${SP_BORDA * 100}%: inteiro, regras 6/182)`);
      const fw = V3(1, 0, 0).applyQuaternion(r.a.G.getWorldQuaternion(new THREE.Quaternion())).setY(0).normalize(), vc = cam.position.clone().sub(r.a.G.position).setY(0).normalize(),
        ang = 90 - Math.abs(90 - Math.acos(clamp(fw.dot(vc), -1, 1)) * 180 / Math.PI);
      if (ang < SP_PERFIL) res.caixas.push(`REBANHO: ${nome} de FRENTE/COSTAS na palavra (o corpo a ${ang.toFixed(4)}° da linha da câmera < ${SP_PERFIL}°: regra 186)`); } }
  // (ND)
  if (_naoDeu174) { const { quem, pobre, obj, T } = _naoDeu174, z = auditoria174._nd || (auditoria174._nd = {});
    for (const sg of _segura) if (sg.dono === pobre && sg.nome !== 'tigela de madeira') res.caixas.push(`NÃO DERAM: ${pobre} com ${sg.nome} na mão (devia continuar sem)`);
    if (visK(quem) && visK(pobre)) { const xq = SPx(cards[quem].m.position)[0], xp = SPx(cards[pobre].m.position)[0], d = Math.abs(xq - xp), key = _cena;
      if (z[key] == null || _t <= T[0] + 1e-6) z[key] = d;
      if (d < z[key] - 1.5) res.caixas.push(`NÃO DERAM: ${quem} se APROXIMA de ${pobre} (${d.toFixed(1)} px < ${z[key].toFixed(1)} px: quem passa não para)`);
      z[key] = Math.max(z[key], d);
      const ld = ((_pose[quem] || {}).look || 0) * Math.sign(xp - xq); if (ld > 0) res.caixas.push(`NÃO DERAM: ${quem} olha para ${pobre} (look·dir ${ld.toFixed(4)} > 0)`); } }
  // (AF / VE)
  for (const [M, nome, triste] of [[_afasta174, 'AFASTAMENTO', true], [_vem174, 'VINDE', false]]) { if (!M) continue; const z = auditoria174['_' + nome] || (auditoria174['_' + nome] = {});
    for (const k of M.ks) { if (!visK(k)) continue; const P = cards[k].m.position, key = _cena + k;
      if (_t <= M.a + 1e-6 || z[key] == null) z[key] = P.clone();
      const D = P.clone().sub(z[key]), R = camR(), dx = D.dot(R) * M.dir;
      if (_t >= M.b - 1e-6 && dx <= 0) res.caixas.push(`${nome}: ${k} não anda para ${triste ? 'LONGE' : 'PERTO'} do Rei (${dx.toFixed(4)} m na direção dele ≤ 0)`);
      const e = (_pose[k] || {}).e || '';
      if (triste && _t >= M.a + 0.1 && !FAM_TRISTE174.test(e)) res.caixas.push(`${nome}: ${k} sem o rosto triste ('${e}')`);
      if (!triste && _t >= M.b && FAMILIA(e) !== 'alegre') res.caixas.push(`${nome}: ${k} sem o sorriso depois do passo ('${e}')`); }
    if (triste) for (const tp in POOLS) for (const m of POOLS[tp]) if (m.visible && m.material.opacity > 0.01) { res.caixas.push(`${nome}: luz/fogo aceso no plano do afastamento (peça '${tp}')`); break; } }
  // (AF) em TODO o vídeo nenhum rosto de RAIVA, MEDO, CHOQUE ou GRITO (o "tormento" e o "se afastem" sem castigo nem susto)
  for (const [k] of vis) { const e = (_pose[k] || {}).e || ''; if (RAIVA.includes(e) || /^(medo|falaMedo|grita|panico|choque|falaChoque)$/.test(e)) res.caixas.push(`CASTIGO/SUSTO: ${k} com o rosto '${e}' (nada de raiva, medo ou grito)`); }
}
// (TR) a fração da ALMOFADA do trono coberta pelo cartão de k na tela: a grade 9 × 5 no topo da almofada; coberto = o ponto cai dentro do CORPO desenhado (u 190–410, do
//   ombro sentado até a barra) e o cartão está mais perto da câmera que o ponto
function trCobre174(k) { const A = THR_PARTES.assento; A.updateMatrixWorld(true); if (!A.geometry.boundingBox) A.geometry.computeBoundingBox(); const bb = A.geometry.boundingBox;
  const po = _pose[k] || {}, desce = 150 * (po.sd || 0), Q = (u, v) => SPx(poseCartao(k, u, v - desce)), c0 = Q(190, 455), c1 = Q(410, 455), c2 = Q(410, 850), c3 = Q(190, 850);
  const x0 = Math.min(c0[0], c3[0]), x1 = Math.max(c1[0], c2[0]), y0 = Math.min(c0[1], c1[1]), y1 = Math.max(c2[1], c3[1]), dC = cam.position.distanceTo(cards[k].m.position);
  let n = 0, cob = 0;
  for (let i = 0; i <= 8; i++) for (let j = 0; j <= 4; j++) { const W = A.localToWorld(V3(lerp(bb.min.x, bb.max.x, i / 8), bb.max.y, lerp(bb.min.z, bb.max.z, j / 4))), s = SPx(W); n++;
    if (s[0] >= x0 && s[0] <= x1 && s[1] >= y0 && s[1] <= y1 && cam.position.distanceTo(W) > dC - 0.02) cob++; }
  return cob / n; }

// [174] os casos que PRECISAM falhar (?teste=…, partes/testes.sh): os herdados de 165 REMAPEADOS para os planos da 174 (o corpo sozinho = o VELHO no 25 com a tigela; o corte com
//   a mesma pessoa = o PAI no 22 → 23; a luz que cresce = o velho no 16; dois lado a lado = o fiel e a vizinha no 13; o "você" = o vizinho no 12; o olhar = o Rei no 07; o objeto
//   do verbo = o rebanho no 06; a raiva = o colega no 19; os pés na cabeça = o pai atrás do colega no 04) + os próprios da 174 (testeQuebra174, no fim)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  // [r2] os casos GERAIS do corpo sozinho no 09 medem o CORPO sem objeto: a tigela sai das mãos (e do quadro) antes deles (só os casos tg/ot/baTigela ficam com ela)
  if (_cena.startsWith('25') && T !== 'nenhum' && !/^(tg|ot|baTigela)/.test(T)) { TIG165.visible = false; _segura = _segura.filter(sg => sg.dono !== 'povo1'); if (_pose.povo1) _pose.povo1.segura = false; _obj = null; _objMin = 0; _tigela165 = null; }
  const Ps = _pose.povo1, Pr = _pose.pai;   // [174] REMAPEADO: o corpo SOZINHO = o VELHO no 25 (55,62–58,95, a tigela); o corte com a MESMA pessoa: 22 → 23 (o PAI, 50,90)
  //   // [165] REMAPEADO: o corpo SOZINHO e parado: o VELHO no 09 (16,30–18,70; a mão só sobe em 17,2); o corte com a MESMA pessoa: 21 → 22 (JOÃO, 42,88)
  // (gerais, herdados de 099/101/104/108)
  if (T === 'cortado' && em('25')) { cards.povo1.m.position.x += 1.6; cards.povo1.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('25') && Ps) Object.assign(Ps.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('25') && Ps) Object.assign(Ps.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('25') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('01') && _pose.jesus && Math.abs(t - 0.2) < 0.05) _pose.jesus.blink = true;
  if (T === 'fala' && em('25')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('25')) { hemi.intensity *= 1 + 4 * ease(t, 55.92, 56.22); key.intensity *= 1 + 4 * ease(t, 55.92, 56.22); skyMat.uniforms.top.value.multiplyScalar(1 + 1.5 * ease(t, 55.92, 56.22)); skyMat.uniforms.hor.value.multiplyScalar(1 + 1.5 * ease(t, 55.92, 56.22)); }   // [150] + o CÉU (no close do 02 o céu é metade do quadro e as luzes não o tocam)
  if (T === 'brilhoCorte' && em('04')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('25')) { const Q = LEM.povo1; camAt([Q[0], 0.3, Q[1] + 1.4], [Q[0], 0.05, Q[1] - 1], 40, false); }   // [174] de frente (a câmera da 174 olha para −z)   // [r2] o povo1 ajoelhado: a câmera mais baixa e mais perto corta a cabeça em cima
  // um figurante posto SÓ para o teste: fatia na borda, cabeças encostadas, translúcido (no 11: o sábio sozinho)
  if (T === 'fatia' && em('25')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = cam.position.distanceTo(cards.povo1.m.position), hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect; P_teste('fiel', cards.povo1.m.position.x - Rt.x * (hw + 0.05), cards.povo1.m.position.z - Rt.z * (hw + 0.05)); }
  if (T === 'cabecas' && em('25')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), F = cam.position.clone().sub(cards.povo1.m.position).setY(0).normalize(), S = cards.povo1.m.position.clone(), yT = k => SPx(topoCartao(k))[1],
    g = d => { P_teste('fiel', S.x - Rt.x * 0.4 + F.x * d, S.z - Rt.z * 0.4 + F.z * d); cards.fiel.m.updateMatrixWorld(true); return yT('fiel') - yT('povo1'); }, [lo] = bisB174(-3, 3, d => g(d) < 0); g(lo); }   // [174] o velho está AJOELHADO no 25: o fiel de pé ao lado dele, na profundidade em que os topos das cabeças se alinham na tela
  if (T === 'translucido' && em('25')) { cards.povo1.m.material.transparent = true; cards.povo1.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('25') && t > 55.92) cards.povo1.m.material.color.set('#c0a080');
  // ——— os testes de CORTE no 08 → 09 (o sábio dos dois lados, 26,4 s) ———
  const AL9 = AL23_174(), CAM9_0 = CAM23_174;   // [174] a câmera do INÍCIO do 23 (o pai dos dois lados do corte 22 → 23, 50,90 s)   // [165] a câmera do INÍCIO do 22 (João dos dois lados do corte 21 → 22, 42,88 s)   // [159] a câmera do INÍCIO do 02 (Daniel de perto), Daniel dos dois lados do corte 01 → 02 (2,90 s)
  if (T === 'tingeCorte' && em('23')) cards.pai.m.material.color.set('#b09070');
  // o JUMP CUT 08 → 09: o 08 com a câmera do INÍCIO do 09 e o caso no LIMITE (14% de tamanho, mesmo lugar)
  if (T === 'jumpCut' && em('22')) camAt(CAM9_0(), AL9, 36, false);
  // (a câmera gira/aproxima EM VOLTA DO SÁBIO, para ele ficar no mesmo lugar da tela)
  const orbita = (ang, k, dd) => { const F = V3(ESQ174_PAI()[0], 0.9, ESQ174_PAI()[1]), rot = v => v.applyAxisAngle(V3(0, 1, 0), ang * Math.PI / 180), C = F.clone().add(rot(V3(...CAM9_0()).sub(F)).multiplyScalar(k)), L = F.clone().add(rot(V3(...AL9).sub(F)).multiplyScalar(k));
    camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); if (dd) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); C.addScaledVector(Rt, dd); L.addScaledVector(Rt, dd); camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); } };
  if (T === 'jumpCut14' && em('22')) orbita(0, 0.86, 0);
  // o JUMP CUT de MESMO ÂNGULO (regra 78): a câmera do início do 09 deslizada 0,18 m de lado no 08 (o deslocamento na tela entre 10% e 15%; o sábio do 09 está mais perto que o ancião da 133: com 0,26 m ele saía cortado), e o LIMITE: girada 14,9° (< 15°)
  if (T === 'jumpCutAngulo' && em('22')) orbita(0, 1, -0.16);   // [174] no close do 23 (d 3,6) 0,16 m dá 10–15% na tela   // [165] no 22 (d 6,4) 0,28 m dá os mesmos 10–15% na tela que 0,16 m no close de 159   // [159] no close do 02 (d 3,7) 0,16 m já dá 10–15% na tela
  if (T === 'jumpCutAnguloLimite' && em('22')) orbita(14.9, 1, -0.16);
  if (T === 'exprCorte' && em('23') && Pr && t < 51.3) Pr.e = 'alegre';   // [165] João está triste dos dois lados: o salto é para o alegre
  // os OLHOS que abrem no corte com a MESMA família (serenoSorri → alegre) e o OLHO DESENHADO de 129 ('calmo' → 'serenoN': mesma família "neutro", pálpebra diferente)
  if (T === 'olhosCorte' && Pr) { if (em('22')) Pr.e = 'serenoSorri'; if (em('23') && t < 51.3) Pr.e = 'alegre'; }
  if (T === 'olhoCorte' && Pr) { if (em('22')) Pr.e = 'calmo'; if (em('23') && t < 51.3) Pr.e = 'serenoN'; }   // [174] o pai entra perplexo no 23: o lado de lá vira 'serenoN' (o par 'calmo' → 'serenoN' de 165)
  if (T === 'poseSalta' && Pr) { if (em('22') && t > 50.52) Object.assign(Pr.arms, ikRamo(-1, 200, 450, -1)); if (em('23') && t < 51.22) Object.assign(Pr.arms, { ...SOLTO_O }); }
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('25') && Ps && t > 55.92) Object.assign(Ps.arms, ikRamo(-1, 292, 440, -1));   // (o servo não tem barba: a mão no queixo)
  // W13 no LIMITE: as duas mãos (punhos) abaixo da barba, v achado por bissecção na MESMA medida da W13 (o contorno desenhado da cabeça com a barba) até a folga ficar em 2,99%
  if (T === 'maoBarbaAberto' && em('25') && Ps) { const D = ELENCO.povo1, top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178;
    const s0 = poseCartao('povo1', 300, 400), s1 = poseCartao('povo1', 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
    const folga = v => { const A = { ...Ps.arms, ...ikRamo(-1, 290, v, -1), ...ikRamo(1, 310, v, 1) }, dv = (Ps.aceno || 0) + 58 * Math.min(1, Ps.queixo || 0), cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
      return { A, d: Math.min(...[-1, 1].map(sd => { const [u, vv] = bracoPos(A, sd).mao, rTop = (Ps.concha === true || Ps.concha === (sd < 0 ? 'e' : 'd')) ? 26 : 19; return (Math.hypot((u - 300) / ax, (vv - rTop - cv) / ay) - 1) * Math.min(ax, ay) * esc / W; })) }; };   // [r1] o mesmo rTop da W13 (26 com a palma em concha: o povo1 agora está com as duas em concha)
    let lo = 455, hi = 640; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (folga(md).d < 0.0299) lo = md; else hi = md; } Object.assign(Ps.arms, folga(lo).A); }
  if (T === 'maoMeio' && em('25') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('16')) { brilha('povo1', 0.4); GLOWS.forEach(g => { if (g.userData.dono === 'povo1') g.position.x += 1.2; }); }
  // de 108
  if (T === 'sentado' && em('25') && Ps) Ps.sd = 1;
  if (T === 'ajoelhadoFora' && em('25') && Ps) { Ps.aj = 0.6; Ps.solas = true; _ajoelha = null; }   // [r2] o povo1 agora ajoelha DE VERDADE no 09 (com _ajoelha): o caso tira o pedido
  if (T === 'luzFrente' && em('16')) { const R0 = rostoCartao('povo1'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'raiva' && em('25') && Ps) Ps.e = 'firme';
  if (T === 'figuraLuz' && em('25') && Ps) Ps.luz = true;
  if (T === 'letra' && em('01') && _pose.jesus) _pose.jesus.perg = true;
  if (T === 'arma' && em('25') && Ps) Ps.lanca = true;
  // ——— casos no LIMITE (regra 140) herdados ———
  const bordaX = (objs, alvo) => { const c = caixaTela(objs); if (!c) return; const P = new THREE.Box3(); for (const o of objs) P.expandByObject(o, true); const Pc = P.getCenter(V3(0, 0, 0)), d = Pc.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0)));
    const hw = Math.tan(cam.fov * Math.PI / 360) * cam.aspect * d, dx = (alvo - c.x1) * hw, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cam.position.addScaledVector(Rt, -dx); cam.updateMatrixWorld(true); };
  if (T === 'poseSalta61' && Pr) { if (em('22') && t > 50.52) Object.assign(Pr.arms, ikRamo(-1, 200, 540, -1)); if (em('23') && t < 51.22) Object.assign(Pr.arms, ikRamo(-1, 200, 601, -1)); }
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  if (T === 'arestaCenario' && em('25') && _scen) { const o = _scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.geometry.parameters.height * s.m.getWorldScale(V3(0, 0, 0)).y >= 2.5 && s.m.geometry.parameters.width * s.m.getWorldScale(V3(0, 0, 0)).x <= 12);
    if (o) { const m = o.m, F0 = rostoCartao('povo1'), P = F0.clone().addScaledVector(F0.clone().sub(cam.position).normalize(), 1.0), Ws = m.getWorldScale(V3(0, 0, 0)), sx = m.geometry.parameters.width * Ws.x, sy = m.geometry.parameters.height * Ws.y;
      let p = m; while (p) { p.visible = true; p = p.parent; } m.rotation.set(0, 0, 0); m.position.copy(m.parent.worldToLocal(V3(P.x + sx / 2 + 0.05, sy / 2, P.z - m.geometry.parameters.depth * Ws.z / 2))); m.updateMatrixWorld(true); } }
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('25') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('povo1'), fr = T === 'arestaDentro' ? 0.03 : 0.02;
      const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
      if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }
        window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5)); window._tapa.updateMatrixWorld(true); } } }
  if (T === 'arestaHorizontal' && em('25') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('povo1'), E = naTela(c.qf[0], c.qt[1] + 2 * 0.03 * W / H, c.d + 1.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 8.0, 2.0, 0.02); } }
  if (T === 'poseSaltaBaixa' && Pr) { if (em('22') && t > 50.52) Object.assign(Pr.arms, ikRamo(-1, 190, 640, -1)); if (em('23') && t < 51.22) Object.assign(Pr.arms, ikRamo(-1, 190 + 82, 640, -1)); }
  // (B8 a lamparina: retirado — não há casa nem lamparina nesta história; a regra fica na AUDIT)

  // ═════════ [128] as regras de 128 que valem aqui (K3, L1, M1, C2, T2), cada uma com o caso no LIMITE ═════════
  const bordaObj = (O, alvo) => { const c = cenaTela128([O]); if (!c) return; const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), sd = (c.x0 + c.x1) / 2 < W / 2 ? 1 : -1;
    const m = dx => { cam.position.copy(P0).addScaledVector(Rt, sd * dx); cam.updateMatrixWorld(true); return objBorda128(O); };
    let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2, v = m(md); if (v === null || v < alvo) hi = md; else lo = md; } m(hi); };
  // L1: a luz atrás do homem que ora (22) a 15% e o caso no LIMITE: o fator achado por bissecção no próprio pixel (luzContraste128) que deixa o melhor ponto em 39,5–40 (< 40)
  const _luzK = k => Object.values(POOLS).flat().filter(g => g.visible && (g.userData.dono === k || g.userData.luzDe === k || g.userData.ondaDe === k));
  // (139: as luzes de TODOS os do _luzMente baixam juntas — a luz de Jesus também soma no halo de Pedro, como a AUDIT mede: luzContraste128 com a lista inteira)
  const luzLim = k => { const ms = _luzMente.ks.flatMap(_luzK), o0 = ms.map(m => m.material.opacity), poe = f => ms.forEach((m, i) => m.material.opacity = o0[i] * f);
    let lo = 0, hi = 1; for (let it = 0; it < 18; it++) { const md = (lo + hi) / 2; poe(md); const v = luzContraste128(_luzMente.ks)[k]; if (v == null) break; if (v < LUZ_CONTRASTE - 0.5) lo = md; else hi = md; } poe(lo); };
  if (T === 'luzMenteFraca' && em('16') && _luzMente) _luzMente.ks.flatMap(_luzK).forEach(m => m.material.opacity *= 0.15);
  if (T === 'luzMenteLimite' && em('16') && _luzMente) luzLim('povo1');
  // M1: a mão do sábio no meio do peito, e no CANTO da caixa (u 237, v 538: 2 unidades para dentro)
  if (T === 'maoPeito' && em('25') && Ps) Object.assign(Ps.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('25') && Ps) Object.assign(Ps.arms, ikRamo(-1, 237, 538, -1));
  // C2: o braço esquerdo do sábio (11) em "<" e no LIMITE (o cotovelo 40x para dentro do ombro, bissecção no alvo da mão)
  if (T === 'bracoMenor' && em('25') && Ps) Object.assign(Ps.arms, ikBaixo(-1, 600 - 395, 540));
  if (T === 'bracoMenorLimite' && em('25') && Ps) { const ins = u => bracoPos({ ...SOLTO_O, ...ikRamo(-1, u, 525, 1) }, -1).cot[0] - OMBRO[-1];
    let lo = 80, hi = 200; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) hi = md; else lo = md; } Object.assign(Ps.arms, ikRamo(-1, hi, 525, 1)); }
  // T2: o ARBUSTO posto atrás da cabeça do sábio no 08 e no LIMITE (deslizado de lado até a folga ficar em 0,59 raio: bissecção na própria medida)
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao('povo1'), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 1.5).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };
  const folgaArb = () => Math.min(...arb().children.map(m => copaFolga128('povo1', m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('25')) poeArb(0);
  if (T === 'copaCabecaLimite' && em('25')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb(md); if (folgaArb() < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb(lo); }

  // ═════════ [133] as regras de 133 que valem aqui (B1, B2, B2b, P3, D2, T1, K5, L5), cada uma com o caso no LIMITE ═════════
  // B1 MÃO SALTA: no 11 (o sábio parado), a partir do quadro 975 (32,5 s) a mão esquerda fica numa pose PARADA a 8% da largura da do quadro anterior; e o LIMITE: 5,05%
  if ((T === 'maoSalta' || T === 'maoSaltaLimite') && em('25') && Ps && Math.round(t * 30) >= 1678) { const alvo = T === 'maoSalta' ? 0.08 : 0.0505, B0 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };
    const q = A => SPx(poseCartao('povo1', ...bracoPos(A, -1).mao)), q0 = q(SOLTO_O), dd = k => { const a = q(angMix(SOLTO_O, B0, k)); return Math.hypot(a[0] - q0[0], a[1] - q0[1]) / W; };
    let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (dd(md) >= alvo) hi = md; else lo = md; } const A = angMix(SOLTO_O, B0, hi); Object.assign(Ps.arms, { armL: A.armL, bendL: A.bendL }); }
  // B2 BRAÇOS EM W: os dois antebraços a PRUMO (o cotovelo 30° para fora); o LIMITE: os antebraços inclinados 30,9° (tan 0,599 < 0,6)
  const armW = th => { const a1 = Math.PI / 6, a2 = Math.PI - th; return { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }; };
  if (T === 'bracosW' && em('25') && Ps) Object.assign(Ps.arms, armW(0));
  if (T === 'bracosWLimite' && em('25') && Ps) Object.assign(Ps.arms, armW(30.9 * Math.PI / 180));
  // B2b PUNHOS ALTOS EM W (no 08, o sábio sem nada na mão); o LIMITE: só 4 quadros (o menor número que passa de 3)
  const punW = () => { const a1 = 0.349, a2 = Math.PI - Math.acos(35 / 120); Object.assign(Ps.arms, { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }); };
  if (T === 'punhosW' && em('25') && Ps && t < 56.72) punW();
  if (T === 'punhosWLimite' && em('25') && Ps) { const f = Math.round(t * 30); if (f >= 1678 && f <= 1681) punW(); }
  // P3 PUNHOS JUNTOS no meio do peito (no 08): as mãos a 40 uma da outra; o LIMITE: a 59 (< 60)
  if (T === 'punhosJuntos' && em('25') && Ps && t < 56.72) Object.assign(Ps.arms, ikRamo(-1, 280, 540, -1), ikRamo(1, 320, 540, 1));
  if (T === 'punhosJuntosLimite' && em('25') && Ps && t < 56.72) Object.assign(Ps.arms, ikRamo(-1, 270.5, 540, -1), ikRamo(1, 329.5, 540, 1));
  // D2 DAR DE OMBROS (no 08): a palma esquerda para cima com a mão SOLTA no quadril; e os LIMITES: a palma no quadril em v 601 (> 600); as duas palmas em v 531 (> 530)
  if (T === 'darOmbros' && em('25') && Ps && t < 56.72) { Object.assign(Ps.arms, { armL: SOLTO_O.armL, bendL: SOLTO_O.bendL }); Ps.concha = 'e'; }   // [r1] a mão esquerda SOLTA (o povo1 agora está com as duas em concha no peito)
  if (T === 'darOmbrosLimite' && em('25') && Ps && t < 56.72) { Object.assign(Ps.arms, ikBaixo(-1, 130, 601)); Ps.concha = 'e'; }
  if (T === 'darOmbros2Limite' && em('25') && Ps && t < 56.72) { Object.assign(Ps.arms, ikBaixo(-1, 150, 531), ikBaixo(1, 450, 531)); Ps.concha = true; }
  const Ph = _pose.fiel, Pv = _pose.vizinha;   // [174] o fiel (à esquerda) e a vizinha (à direita) no 13 (os justos)
  if (T === 'maosDadas' && em('13') && Ph && Pv && t > 30.5) { const M = cards.fiel.m.position.clone().lerp(cards.vizinha.m.position, 0.5); M.y = cards.fiel.m.position.y + (1000 - 560) * 0.002 * cards.fiel.m.scale.x;
    const [u1, v1] = noDesenho('fiel', M, 0, 0), [u2, v2] = noDesenho('vizinha', M, 0, 0); Object.assign(Ph.arms, ikBaixo(1, u1, v1)); Object.assign(Pv.arms, ikBaixo(-1, u2, v2));
    for (const k of ['fiel', 'vizinha']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); }
  testeQuebra2(T, t, em);
  testeQuebra137(T, t, em);
  testeQuebra139(T, t, em);
  testeQuebra148(T, t, em);
  testeQuebra150(T, t, em);
  testeQuebra159(T, t, em);
}
function testeQuebra2(T, t, em) {
  // L5 a luz atrás do homem que ora (22) SEM a subida das peças (glowSemChao desfeito: a peça de baixo do contraluz atravessa o chão) e no LIMITE (a força baixada por
  //   bissecção na própria medida até o degrau ficar em 8,0–8,3)
  if (em('16') && (T === 'glowChao' || T === 'glowChaoLimite')) { const kl = 1; POOLS.p.forEach(m => { m.visible = false; }); _gi.p = 0; luzAtras('povo1', 0.47 * kl); contraluzDe('povo1', 0.39 * kl);
    { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P = cards.povo1.m.position.clone().addScaledVector(Rt, 0.45), m = glowT('p', P.x, 0.25, P.z, 0.9, 0.5 * kl, 1.4); if (m) m.userData.luzDe = 'povo1'; }   // (uma peça do contraluz ao LADO dele, à vista, com a borda de baixo ATRAVESSANDO o chão, como no render reprovado de 133)
    if (T === 'glowChaoLimite') { const ms = POOLS.p.filter(m => m.visible), o0 = ms.map(m => m.material.opacity); let lo = 0, hi = 1;
      for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; ms.forEach((m, k) => m.material.opacity = o0[k] * md); const d = degrauGlow133(); if (d && d.v >= 8.0) hi = md; else lo = md; }
      ms.forEach((m, j) => m.material.opacity = o0[j] * hi); } }
}// ═════════ [137] os casos das regras de 137 que valem aqui (N2, G2, R1), REMAPEADOS (150): a palma aberta no cinto no bom sozinho (02), o glow no chão do morro no 19 (e o L5 no contraluz do 17), a raiva do bom no 07 ═════════
//   (retirados por falta de cena: Q1 QUIETO — ninguém fica "quieto e de lado" nesta história —, K7, L6, A3, C1 e o PÔR DO SOL S1 — não há pôr do sol aqui)
function testeQuebra137(T, t, em) {
  const Pf = _pose.povo1, Pa = _pose.pedro;
  // N2 a PALMA DO NÃO no CINTO (07): a pose reprovada (dobra133(1, 612)) e no LIMITE (o punho em v 541 por EXATAMENTE 7 quadros: 435..441 = 14,50–14,70 s); o mesmo com
  //   6 quadros (naoCinto6) NÃO pode acusar
  const palmaJ = A => { Object.assign(Pf.arms, A); Pf.palmas = 'd'; Pf.palmasK = 1; };
  if (T === 'naoCinto' && em('25') && Pf && t > 55.92) palmaJ(dobra133(1, 612));
  if (T === 'naoCintoLimite' && em('25') && Pf) { const f = Math.round(t * 30); if (f >= 1678 && f <= 1684) palmaJ(ikBaixo(1, 372, 541)); }
  if (T === 'naoCinto6' && em('25') && Pf) { const f = Math.round(t * 30); if (f >= 1678 && f <= 1683) palmaJ(ikBaixo(1, 372, 541)); }
  // G2 GLOW COM BORDA DURA (19): uma peça de glow com o centro NA PAREDE da rua, e no LIMITE (a força baixada por bissecção na própria medida até o salto ficar em 12,0–12,3)
  if ((T === 'glowDuro' || T === 'glowDuroLimite') && em('13')) { const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(0.45, -0.6), cam);
    const h = rc.intersectObjects(scene.children, true).find(x => x.object.isMesh && visivel(x.object) && !Object.values(cards).some(c => deQuem(x.object, c.m)) && !(x.object.material && x.object.material.transparent));
    if (h) { const m = glowT('q', h.point.x, h.point.y, h.point.z, 0.9, 0.8, 0.9);
      if (m && T === 'glowDuroLimite') { let lo = 0, hi = 0.8; for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; m.material.opacity = md; const g = bordaGlow137(); if (g && g.v >= GLOW_DURO) hi = md; else lo = md; } m.material.opacity = hi; } } }
  // R1 RAIVA (07): o 1º filho com o rosto 'firme' (família da raiva) no "não quero"
  if (T === 'raivaFilho' && em('19') && _pose.colega) _pose.colega.e = 'firme';   // [174] o colega no 19
}
// ═════════ [139] os casos das regras de 139 que valem aqui (P5, E9, OI), REMAPEADOS (150) ═════════
//   (retirados por falta de cena: AL aponta-longe, NG a negação e J9 a moldura — ninguém aponta longe nem nega com a cabeça, e não há parábola (a J9 só mede com a MOLDURA à vista) —, AG/AF a manga e o pescoço, CB cobrar, ES escolta, RO rolo, LV levanta, SA sai, K9 mesa, A13 a coroa — não há rei, mesa, rolo nem escolta)
function testeQuebra139(T, t, em) {
  const Pj = _pose.jesus, Pf = _pose.povo1;   // [165] a E9 em JESUS: o do 07 e o do 30
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  // P5 (a pele do cartão 'servo', regra herdada que continua na AUDIT) bem mais escura e no LIMITE (30,05)
  if ((T === 'peleServo' || T === 'peleServoLimite') && em('25')) { const c0 = window._pele0 || (window._pele0 = ELENCO.servo.pele), base = new THREE.Color(c0), med = ['jesus', 'pedro', 'rei', 's1', 's2', 'guarda'].map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / 6;
    const poe = s => { ELENCO.servo.pele = '#' + base.clone().multiplyScalar(s).getHexString(); return lumHex(ELENCO.servo.pele) - med; };
    if (T === 'peleServo') poe(0.6); else { let lo = 0.3, hi = 1; for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; if (poe(md) < -30.05) lo = md; else hi = md; } poe(lo); } }
  // E9 Jesus com o sorriso (serenoSorri) no 14 e com os olhos a meio ('calmo') no 16
  if (T === 'jesusSorri' && em('09') && Pj) Pj.e = 'serenoSorri';
  if (T === 'jesusCalmo' && em('27') && Pj) Pj.e = 'calmo';
  // OI a palma de pé AO LADO do ombro (u 499, v 515: a reprovada como "oi") no "não" do 07; no LIMITE: o punho a 30,0x unidades além da linha do ombro
  const emNao = em('25') && Pf && t > 55.92 && t < 56.12;
  if (T === 'naoOi' && emNao) { Object.assign(Pf.arms, ikBaixo(1, 499, 515)); Pf.palmas = 'd'; Pf.palmasK = 1; }
  if (T === 'naoOiLimite' && emNao) { Pf.palmas = 'd'; Pf.palmasK = 1; const f = u => { Object.assign(Pf.arms, ikBaixo(1, u, 532)); return bracoPos(Pf.arms, 1).mao[0] - OMBRO[1]; };
    let lo = 386, hi = 470; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (f(md) > OI_FORA) hi = md; else lo = md; } f(hi); }
}
// ═════════ [148] os casos das regras próprias (auditoria148), cada uma com o caso no LIMITE EXATO (bissecção na PRÓPRIA medida da regra) ═════════
function testeQuebra148(T, t, em) {
  const Rt = () => V3(1, 0, 0).applyQuaternion(cam.quaternion);
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  // (VA, NV, AR, LZ e o CZ com sorriso/olhos fechados: retirados — não há vinha, caminhada, sacerdote de braços cruzados nem luz do Reino nesta história; as regras ficam na AUDIT)
  // CZ braços cruzados com sorriso (o sacerdote serenoSorri) e com os olhos fechados ('sereno'); e no 2º filho (quem não desconfia)
  if (T === 'cruzaOutro' && em('25') && _pose.povo1) { _pose.povo1.cruza = true; _cruzados.push('povo1'); }
  // P6 a pele do sacerdote bem mais escura (× 0,45 linear) e no LIMITE (a 30,05 de luminância abaixo da média dos outros)
  if ((T === 'peleSac' || T === 'peleSacLimite') && em('25')) { const c0 = window._peleS || (window._peleS = ELENCO.sac.pele), base = new THREE.Color(c0), med = P6_OUT.map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / P6_OUT.length;
    const poe = s => { ELENCO.sac.pele = '#' + base.clone().multiplyScalar(s).getHexString(); return lumHex(ELENCO.sac.pele) - med; };
    if (T === 'peleSac') poe(0.45); else { let lo = 0.3, hi = 1; for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; if (poe(md) < -30.05) lo = md; else hi = md; } poe(lo); } }
  // GR grupo marcado pela pele: os humildes todos mais escuros (× 0,6 linear) e no LIMITE (média dos humildes a 10,0x abaixo da dos sacerdotes); a FAMÍLIA toda mais clara
  //   (× 1,25) e no LIMITE (a diferença entre grupos logo acima de 10); a variedade só de um lado: nenhum sacerdote abaixo da mediana / nenhum humilde acima dela, e os LIMITES
  //   (o sacerdote escuro / o humilde claro levados até o primeiro valor que já não passa)
  const grM = g => GR_G[g].map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / GR_G[g].length;
  const grMed = () => { const v = GR_ELENCO.map(k => lumHex(ELENCO[k].pele)).sort((a, b) => a - b); return (v[4] + v[5]) / 2; };
  const grBase = window._grBase || (window._grBase = Object.fromEntries(GR_ELENCO.map(k => [k, ELENCO[k].pele])));
  const grPoe = (ks, f) => ks.forEach(k => ELENCO[k].pele = '#' + new THREE.Color(grBase[k]).multiplyScalar(f).getHexString());
  const grBis = (lo, hi, ok) => { for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ok(md)) lo = md; else hi = md; } return [lo, hi]; };
  if (em('25')) {
    if (T === 'grupoEscuro') grPoe(GR_G.humildes, 0.6);
    if (T === 'grupoEscuroLimite') { const [, hi] = grBis(1, 0.5, f => { grPoe(GR_G.humildes, f); return grM('humildes') - grM('sacerdotes') >= -10; }); grPoe(GR_G.humildes, hi); }
    if (T === 'grupoClaro') grPoe(GR_G.familia, 1.25);
    if (T === 'grupoClaroLimite') { const dif = () => { const v = Object.keys(GR_G).map(grM); return Math.max(...v) - Math.min(...v); }; const [, hi] = grBis(1, 1.5, f => { grPoe(GR_G.familia, f); return dif() <= 10; }); grPoe(GR_G.familia, hi); }
    if (T === 'semSacEscuro') grPoe(['sac'], 1.8);
    if (T === 'semSacEscuroLimite') { const [, hi] = grBis(1, 1.6, f => { grPoe(['sac'], f); return GR_G.sacerdotes.some(k => lumHex(ELENCO[k].pele) < grMed()); }); grPoe(['sac'], hi); }
    if (T === 'semHumClaro') grPoe(['povo1'], 0.7);
    if (T === 'semHumClaroLimite') { const [, hi] = grBis(1, 0.6, f => { grPoe(['povo1'], f); return GR_G.humildes.some(k => lumHex(ELENCO[k].pele) > grMed()); }); grPoe(['povo1'], hi); }
  }
  // (LZ: retirado — a poça e a coluna do PARAÍSO têm as regras próprias de 150, PZ)
}
// ═════════ [150] os casos das regras próprias (auditoria150), cada uma com o caso que PRECISA falhar e o caso no LIMITE EXATO (bissecção na PRÓPRIA medida da regra) ═════════
function testeQuebra150(T, t, em) {
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  // PL a pele do que zomba bem mais escura (× 0,45 linear) e no LIMITE (a 30,05 abaixo da média do bom e de Jesus: o hex de 8 bits mais perto dá −30,29)
  if ((T === 'peleMau' || T === 'peleMauLimite') && em('25')) { const c0 = window._peleM || (window._peleM = ELENCO.mau.pele), base = new THREE.Color(c0), med = (lumHex(ELENCO.bom.pele) + lumHex(ELENCO.jesus.pele)) / 2;
    const poe = s => { ELENCO.mau.pele = '#' + base.clone().multiplyScalar(s).getHexString(); return lumHex(ELENCO.mau.pele) - med; };
    if (T === 'peleMau') poe(0.45); else { const [lo] = bis(poe, -30.05, 0.2, 1); poe(lo); } }
  // VC "vira a cara": não vira (o olhar fica onde estava); no LIMITE (look 0,299 < 0,3); já começa virado (0,6) e no LIMITE (0,001 > 0); o rosto do fim triste (não indignado)
  if (em('13') && _vira150 && _pose.vizinha) { const P = _pose.vizinha, M = _vira150, d = M.dir;   // [165] a mulher que chorava vira para a amiga no 13 (os valores vezes o lado do alvo)
    if (T === 'viraNao' && t >= M.b) P.look = -0.1 * d;
    if (T === 'viraLimite' && t >= M.b) P.look = 0.299 * d;
    if (T === 'viraJa' && t <= M.a + 1e-6) P.look = 0.6 * d;
    if (T === 'viraJaLimite' && t <= M.a + 1e-6) P.look = 0.001 * d; }
  // OL "olha pra jesus": não olha; no LIMITE (0,299); já começa olhando, no LIMITE (0,001)
  if (em('07') && _olha150 && _pose.jesus) { const P = _pose.jesus, M = _olha150, d = M.dir;   // [165] Jesus corre o olhar pela multidão no 16 (para a DIREITA: dir +1)
    if (T === 'olhaNao' && t >= M.b) P.look = -0.1 * d;
    if (T === 'olhaLimite' && t >= M.b) P.look = 0.299 * d;
    if (T === 'olhaJaLimite' && t <= M.a + 1e-6) P.look = 0.001 * d; }
  // TU o "você" de JESUS no 13 ([rev 1] era o do outro no 05: lá agora é o DEDO da zombaria, ZB): a palma recolhida para dentro do ombro (u 220); no LIMITE (o punho a
  //   29,99 além do ombro, bissecção no próprio bracoPos); sem a concha; e o bom posto do OUTRO lado (a palma vai para o lado oposto)
  if (em('12') && _tu150 && _pose.vizinho) { const P = _pose.vizinho, sd = _tu150.sd, U = s => 300 + sd * (s - 300);   // [174]   // [165] o "você" da amiga para a mulher que chorava (à DIREITA: a mão direita, sd 1) no 13
    if (T === 'tuDentro') Object.assign(P.arms, ikBaixo(sd, U(380), 560));
    if (T === 'tuLimite') { const fora = u => (bracoPos({ ...P.arms, ...ikBaixo(sd, U(u), 560) }, sd).mao[0] - OMBRO[sd]) * sd;   // (fora = (u − ombro)·sd, sd = 1: cresce com u)
      let lo = 386, hi = 500; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (fora(md) >= OI_FORA - 0.01) hi = md; else lo = md; } Object.assign(P.arms, ikBaixo(sd, U(lo), 560)); }
    if (T === 'tuSemConcha') P.concha = false;
    if (T === 'tuLado') { const Q = lemR(LEM.vizinho, 1.2); poe('jovem2', Q[0], Q[1]); } }
  // (ZB a zombaria e AC o acolhido: retirados — não há zombaria nem acolhida nesta história; as regras ficam na AUDIT)
  // PZ o paraíso: uma peça REDONDA acesa no céu (o disco/sol); a luz no corpo do bom; a coluna com uma peça a menos (o limite: a contagem é inteira); a coluna que não
  //   encosta no chão (+0,6 m) e no LIMITE (base a 0,1001); a que nasce DENTRO do quadro (topo 0,85) e no LIMITE (0,999); o bom fora da parte cheia (e 0,8) e no LIMITE
  //   (0,6001); a poça fraca (× 0,2) e no LIMITE (a menor das duas medidas logo abaixo de 40); sem a poça
  if (em('28') && _paraiso) {   // [165] a coluna de Deus no 28 (os três discípulos)
    if (T === 'paraisoDisco') { const P = cam.position.clone().addScaledVector(cam.getWorldDirection(V3(0, 0, 0)), 7).add(V3(0, 1.6, 0)); glowT('q', P.x, P.y, P.z, 0.9, 0.5); }
    if (T === 'paraisoCorpo') luzAtras('joao', 0.47);
    const col = POOLS.p.filter(g => g.visible && g.userData.paraiso), mexe = dy => col.forEach(g => { g.position.y += dy; g.updateMatrixWorld(true); });
    const base = () => Math.min(...col.map(g => g.localToWorld(V3(0, -0.5, 0)).y)), topo = () => Math.max(...col.map(g => { const P = g.localToWorld(V3(0, 0.5, 0)); return proj(P.x, P.y, P.z)[1]; }));
    if (col.length && T === 'paraisoFalta') col[col.length - 1].visible = false;
    if (col.length && T === 'paraisoAlta') mexe(0.6);
    if (col.length && T === 'paraisoAltaLimite') mexe(0.1001 - base());
    if (col.length && (T === 'paraisoDentro' || T === 'paraisoDentroLimite')) { const alvo = T === 'paraisoDentro' ? 0.85 : 0.999; let lo = -8, hi = 0; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; mexe(md); const v = topo(); mexe(-md); if (v < alvo) lo = md; else hi = md; } mexe(hi); if (topo() > alvo) mexe(lo - hi); }
    const naE = e => { const rx = 0.75 * POCA_H.scale.x, rz = 0.75 * POCA_H.scale.y, a = Math.PI - 0.15; poe('joao', POCA_H.position.x + rx * e * Math.cos(a), POCA_H.position.z + rz * e * Math.sin(a)); };
    if (T === 'paraisoFora') naE(0.8);
    if (T === 'paraisoForaLimite') naE(0.6001);
    const o0 = POCA_H.material.opacity;
    if (T === 'paraisoFraca') POCA_H.material.opacity = o0 * 0.2;
    if (T === 'paraisoFracaLimite') { const mn = () => Math.min(...DISC3.map(k => pocaNaFrente(k) ?? 999)); let lo = 0, hi = 1;
      for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; POCA_H.material.opacity = o0 * md; if (mn() < POCA_CONTRASTE) lo = md; else hi = md; } POCA_H.material.opacity = o0 * lo; }
    if (T === 'paraisoSemPoca') POCA_H.visible = false; }
  // MD "muda tudo": a luz do fim baixada a 15% (cresce pouco); no LIMITE (a força achada por bissecção na própria medida até a subida ficar em 7,90–7,95: logo abaixo de 8, e a mensagem com 1 casa não arredonda para 8,0)
  if (em('16') && _muda150 && t >= _muda150.b) { const z = _md150[_cena]; if (z && z.ini != null && !z.fim) { const ms = Object.values(POOLS).flat().filter(g => g.visible && (g.userData.dono === 'povo1' || g.userData.luzDe === 'povo1')), o0 = ms.map(m => m.material.opacity), poeF = f => ms.forEach((m, i) => m.material.opacity = o0[i] * f);
    if (T === 'mudaPouco') poeF(0.15);
    if (T === 'mudaLimite') { let lo = 0, hi = 1; for (let i = 0; i < 24; i++) { const md = (lo + hi) / 2; poeF(md); const v = luzContraste128(['povo1']).povo1; if (v == null || v - z.ini < MD_DEGRAU - 0.05) lo = md; else hi = md; /* [174] sem medida (luz fraca demais) conta como abaixo */ } poeF(lo); } } }
  // (SF: retirado — a regra só mede o elenco da 150, PL_KS; o exagero de sofrimento desta história é a RB)
}

// ═════════ [159] os casos das regras próprias (auditoria159): cada uma com o caso que PRECISA falhar e o caso no LIMITE EXATO (bissecção na PRÓPRIA medida da regra) ═════════
function testeQuebra159(T, t, em) {
  const medL = ks => ks.map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / ks.length;
  const base = window._pj159 || (window._pj159 = Object.fromEntries(Object.keys(ELENCO).map(k => [k, ELENCO[k].pele])));
  const tinge = (ks, f) => ks.forEach(k => ELENCO[k].pele = '#' + new THREE.Color(base[k]).multiplyScalar(f).getHexString());
  const bisB = (lo, hi, ok) => { for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ok(md)) lo = md; else hi = md; } return [lo, hi]; };   // ok(lo) passa, ok(hi) falha
  // [r1 · higiene] PJ é a regra de PELE dos grupos do ELENCO herdado de 159 (magos, babilônios, judeus: cartões que existem no motor mas não entram em 165); fica ligada e testada como está
  // PJ quem fica pior (os outros e os magos) bem mais escuro (× 0,6 linear) e no LIMITE (o primeiro fator que já passa de −10); os babilônios todos mais escuros e no LIMITE
  if (em('25')) {
    if (T === 'pelePerde') tinge(PJ_PERDE, 0.6);
    if (T === 'pelePerdeLimite') { const [, hi] = bisB(1, 0.5, f => { tinge(PJ_PERDE, f); return medL(PJ_PERDE) - medL(PJ_GANHA) >= -GR_X; }); tinge(PJ_PERDE, hi); }
    if (T === 'peleBab') tinge(PJ_BAB, 0.6);
    if (T === 'peleBabLimite') { const [, hi] = bisB(1, 0.5, f => { tinge(PJ_BAB, f); return Math.abs(medL(PJ_BAB) - medL(PJ_GANHA)) <= GR_X; }); tinge(PJ_BAB, hi); }
  } else if (T.startsWith('pele') && window._pj159) Object.keys(base).forEach(k => ELENCO[k].pele = base[k]);
  // (CT o cerco, VN o vinho/a bandeja, TR o nome novo, CP compara, RB robustos e TS o tesouro: retirados — sem cena nesta história; as regras ficam na AUDIT)
  // [165] OB o objeto do verbo pela borda: a BALANÇA do 12 (com a mesa) empurrada 1,5 m para a direita da tela; e no LIMITE (o 15: a câmera deslizada de lado, por
  //   bissecção na própria caixaTela, até a borda direita da balança e da mesa ficar em 0,9000–0,9001)
  if (T === 'objBorda' && em('06') && _obj) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); for (const o of _obj[1]) { o.position.addScaledVector(Rt, 1.5); o.updateMatrixWorld(true); } }
  if (T === 'objBordaLimite' && em('06') && _obj) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), m = dx => { cam.position.copy(P0).addScaledVector(Rt, -dx); cam.updateMatrixWorld(true); return caixaTela(_obj[1]).x1; };
    let lo = 0, hi = 3; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (m(md) > OB_BORDA) hi = md; else lo = md; } m(hi); }
  // [165] TP o TELEPORTE: o fim do 21 e o 22 com a MESMA câmera (a do início do 22): João posto 1 m à esquerda no 22; e no LIMITE: João posto, por bissecção na mesma
  //   medida da regra, a 10,00x% do lugar dele no fim do 21
  if ((T === 'teleporte' || T === 'teleporteLimite') && (em('22') && t > 50.72 || em('23'))) { const A = ESQ174_PAI(), al = AL23_174(); camAt(CAM23_174(), al, 36);
    if (em('23') && T === 'teleporte') poe('pai', A[0] - 1.0, A[1]);
    if (em('23') && T === 'teleporteLimite') { const q = x => { poe('pai', x, A[1]); const M = poseCartao('pai', 300, 560); return proj(M.x, M.y, M.z); }, q0 = q(A[0]), d = x => { const r = q(x); return Math.hypot((r[0] - q0[0]) / 2, (r[1] - q0[1]) / 2); };
      let lo = A[0], hi = A[0] - 1.2; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (d(md) > TP_POS) hi = md; else lo = md; } poe('pai', hi, A[1]); } }
  testeQuebra165(T, t, em);
}

// ═════════ [165] os casos das regras próprias (auditoria165): cada uma com o caso que PRECISA falhar e o caso no LIMITE EXATO (bissecção na PRÓPRIA medida da regra) ═════════
function testeQuebra165(T, t, em) {
  const medL = ks => ks.map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / ks.length;
  const base = window._pj165 || (window._pj165 = Object.fromEntries(Object.keys(ELENCO).map(k => [k, ELENCO[k].pele])));
  const tinge = (ks, f) => ks.forEach(k => ELENCO[k].pele = '#' + new THREE.Color(base[k]).multiplyScalar(f).getHexString());
  const bisB = (lo, hi, ok) => { for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ok(md)) lo = md; else hi = md; } return [lo, hi]; };   // ok(lo) passa, ok(hi) falha
  const Rt = () => V3(1, 0, 0).applyQuaternion(cam.quaternion);
  // PE quem rejeita/briga todos mais escuros (× 0,6 linear) e no LIMITE (o primeiro fator que já passa de −GR_X); o pobre mais escuro e no LIMITE
  if (em('25')) {
    if (T === 'peleRej') tinge(REJ165, 0.6);
    if (T === 'peleRejLimite') { const [, hi] = bisB(1, 0.5, f => { tinge(REJ165, f); return medL(REJ165) - medL(PE_OUT) >= -GR_X; }); tinge(REJ165, hi); }
    if (T === 'pelePobre') tinge([POBRE165], 0.6);
    if (T === 'pelePobreLimite') { const [, hi] = bisB(1, 0.5, f => { tinge([POBRE165], f); return medL([POBRE165]) - medL(PE_OUT) >= -GR_X; }); tinge([POBRE165], hi); }
  } else if ((T.startsWith('peleRej') || T.startsWith('pelePobre')) && window._pj165) Object.keys(base).forEach(k => ELENCO[k].pele = base[k]);
  // PR quem rejeita ENCOSTA: o colega posto colado em João (21); e no LIMITE: o colega deslizado, por bissecção no próprio escGap139, até a folga ficar logo abaixo de PR_MIN
  if (em('21') && _rej165) { const J = RJ.joao, C = RJ.colega;
    if (T === 'prPerto') poe('colega', J[0] + 0.35, C[1]);
    if (T === 'prLimite') { const [lo] = bisB(J[0] + 0.3, C[0], x => { poe('colega', x, C[1]); cards.colega.m.updateMatrixWorld(true); return escGap139('colega', 'joao').d < PR_MIN - 0.00005; }); poe('colega', lo, C[1]); } }
  // BA os sinais: o pobre sem a palma (09); a mulher sem o choro (10); o manso sem a mão no peito (11: a mão volta para baixo e a marca sai); a palma do "herdar" que não
  //   aponta (14); a balança do 12 quase reta (5°) e no LIMITE (BA_BAL_MIN − 0,001); a do 15 ainda torta (5°) e no LIMITE (BA_BAL_EQ + 0,001)
  const rebal = a => { if (!_bal165) return; const M = _bal165.M; poeAdereco(BALANCA165, V3(0, 0, 0), _bal165.L, a.toFixed(3)); ancora(BALANCA165, ...BAL_BASE, V3(M.x, M.h, M.z), _bal165.L, a.toFixed(3)); _bal165.a = a; };
  if (T === 'baTigela' && em('25') && _pose.povo1) { _segura = _segura.filter(sg => sg.dono !== 'povo1'); TIG165.visible = false; }   // [r2] o sinal do "pobre" é a tigela vazia nas mãos
  // TG (revisão r2) a tigela ESCONDIDA (fora do quadro); PEQUENA (× 0,4); e no LIMITE: encolhida, por bissecção na própria altura da TG, até TG_ALT − 0,00005
  if (em('25') && _tigela165) { const alt = () => { TIG165.updateMatrixWorld(true); const c = caixaTela([TIG165]); return c ? (c.y1 - c.y0) / 2 : 0; }, sc = f => { TIG165.scale.setScalar(f); return alt(); };
    if (T === 'tgEscondida') TIG165.visible = false;
    if (T === 'tgPequena') sc(0.4 * TIG165.scale.x);   // [r3] relativo: a escala de base agora vem das mãos (≈ 0,87)
    if (T === 'tgLimite') { const [lo] = bisB(0.3, 1, f => sc(f) < TG_ALT - 0.00005); sc(lo); }
    // [r3] o interior claro: a parede da cor do exterior (falha) e, no limite, a parede misturada até ficar TG_ESC − 0,00005 abaixo do exterior
    const ud = TIG165.userData, cE = ud.fora.material.color.clone(), dlP = f => { ud.parede.material.color.copy(new THREE.Color(COR_TIG165_PAREDE).lerp(cE, f)); return lumCor165(cE) - lumCor165(ud.parede.material.color); };
    if (T === 'tgClaro') ud.parede.material.color.copy(cE);
    if (T === 'tgClaroLimite') { const [, hi] = bisB(0, 1, f => dlP(f) >= TG_ESC - 0.00005); dlP(hi); }
    // [r3 · conferência] o exterior da cor da PELE: o exterior pintado com a pele do povo1 (falha: 0) e, no limite, misturado até ficar TG_PELE − 0,00005 da pele
    if (T === 'tgPele') ud.fora.material.color.set(ELENCO.povo1.pele);
    if (T === 'tgPeleLimite') { const c0 = cE.clone(), cS = new THREE.Color(ELENCO.povo1.pele), dP = f => { ud.fora.material.color.copy(c0.clone().lerp(cS, f)); return tgPele165('povo1'); };
      const [, hi] = bisB(0, 1, f => dP(f) >= TG_PELE - 0.00005); dP(hi); }
    // [r3] o centro claro: o fundo da cor da borda (o degradê claro da r2)
    if (T === 'tgCentro') ud.fundo.material.color.set(COR_TIG165_BORDA);
    if (T === 'tgCentroLimite') { const cP = ud.parede.material.color.clone(), dF = f => { ud.fundo.material.color.copy(new THREE.Color(COR_TIG165_FUNDO).lerp(cP, f)); return lumCor165(ud.fundo.material.color) - lumCor165(cP); };
      const [, hi] = bisB(0, 2, f => dF(f) <= 0.00005); dF(hi); }   // o fundo 0,00005 mais CLARO que a parede (passa do lerp 1: a cor vai além da parede)
    // [r3] a borda de trás atrás do cartão: a tigela empurrada para o corpo até a borda de trás entrar 2 cm (falha) ou 0,05 mm (no limite) atrás do plano do cartão
    if (T === 'tgTras' || T === 'tgTrasLimite') { const cd = cards.povo1.m, n = V3(0, 0, 1).applyQuaternion(cd.getWorldQuaternion(new THREE.Quaternion())).normalize();
      if (n.dot(cam.position.clone().sub(cd.getWorldPosition(V3(0, 0, 0)))) < 0) n.negate();
      const alvo = T === 'tgTras' ? -0.02 : -0.00005, d0 = tgBordaTras165('povo1'); TIG165.position.addScaledVector(n, alvo - d0); TIG165.updateMatrixWorld(true); } }
  if (T === 'baChora' && em('10') && _pose.vizinha) _pose.vizinha.e = 'sad';
  if (T === 'baPeito' && em('11') && _pose.vizinho) { Object.assign(_pose.vizinho.arms, { ...SOLTO_O }); _maoPeito = null; }
  if (T === 'baHerda' && em('14') && _pose.vizinho) { Object.assign(_pose.vizinho.arms, { ...SOLTO_O }); _apontaLonge = null; }
  if (em('12') && T === 'baBalanca') rebal(5);
  if (em('12') && T === 'baBalancaLimite') rebal(BA_BAL_MIN - 0.001);
  if (em('15') && t >= BAL_T14[1] && T === 'baSaciado') rebal(5);
  if (em('15') && t >= BAL_T14[1] && T === 'baSaciadoLimite') rebal(BA_BAL_EQ + 0.001);
  // CS o consolo: ela continua triste depois da palavra; a amiga longe (+1,5 m) e no LIMITE (a amiga deslizada até os rostos ficarem a CS_DIST + 0,0001 m); ela já sorri antes
  if (em('13') && _bemav165 && _bemav165.sinal === 'consolo') { const V = ARCO.vizinha, A1 = [V[0] + 0.95, V[1] + 0.05], d = () => rostoCartao('vizinha').distanceTo(rostoCartao('povo2'));
    if (T === 'csTriste' && t >= _bemav165.desde) _pose.vizinha.e = 'sad';
    if (T === 'csLonge' && t >= _bemav165.desde) poe('povo2', A1[0] + 1.5, A1[1]);
    if (T === 'csLimite' && t >= _bemav165.desde) { const [lo, hi] = bisB(A1[0], A1[0] + 1.5, x => { poe('povo2', x, A1[1]); return d() <= CS_DIST + 0.0001; }); poe('povo2', hi, A1[1]); }
    if (T === 'csAntes' && t < _bemav165.desde - 0.5) _pose.vizinha.e = 'alegre'; }
  // PZ a paz: no fim o falador ainda olha para longe e no LIMITE (look·dir 0,299); no começo os dois já se olham e no LIMITE (look·dir 0); o pacificador posto FORA do meio
  if (em('19') && _paz165) { const [p, q] = _paz165.ks, dp = Math.sign(SPx(cards[q].m.position)[0] - SPx(cards[p].m.position)[0]), P = _pose[p];
    if (T === 'pzNaoVira' && t >= _paz165.b) P.look = -0.5 * dp;
    if (T === 'pzLimite' && t >= _paz165.b) P.look = 0.299 * dp;
    if (T === 'pzJa' && t <= _paz165.a + 1e-6) P.look = 0.4 * dp;
    if (T === 'pzJaLimite' && t <= _paz165.a + 1e-6) P.look = 0;
    if (T === 'pzMeio') poe('f2', ARCO.falador[0] - 0.95, ARCO.f2[1]); }
  // DE uma FIGURA (um cartão) posta na luz do 28; e no LIMITE: o cartão deslizado de lado até o centro ficar em |x| = DE_X − 0,0001 da tela
  if (em('28') && _deus165) { const C = cards.pedro.m.position, R = Rt(), x = s => { P_teste('jesus', C.x + R.x * s, C.z + R.z * s); return Math.abs(proj(cards.jesus.m.position.x, cards.jesus.m.position.y + 0.9, cards.jesus.m.position.z)[0]); };
    if (T === 'deFigura') x(0.4);
    if (T === 'deLimite') { const [lo] = bisB(0.4, 6, s => x(s) < DE_X - 0.0001); x(lo); } }
  // FP (revisão r1) PÉS NA CABEÇA: o fiel posto logo atrás de Jesus, na vertical dele (01); e no LIMITE: o fiel recuado, por bissecção no próprio fpGap165, até a
  //   folga ficar logo abaixo de FP_MIN (FP_MIN − 0,00005)
  if (em('04') && cards.pai && cards.pai.m.visible && cards.colega.m.visible) { const C = cards.colega.m.position.clone(), g = z => { poe('pai', C.x - 2.0, z, hM(C.x - 2.0, z)); cards.pai.m.updateMatrixWorld(true); return fpGap165('colega', 'pai'); };   // [174] o pai na vertical do colega, recuado em z
    if (T === 'fpPes') g(2.0);   // [r2] a câmera ALTA do 04: o pai 2 m à esquerda do colega, a z 2,0 (folga 1%); com ele na mesma vertical os pés saem do quadro (null)
    if (T === 'fpLimite') { const [lo] = bisB(0, 1.0, q => { const v = g(2.0 - q); return v != null && v < FP_MIN - 0.00005; }); g(2.0 - lo); } }
  // AP (revisão r1) APONTAR o morro: o braço do "você" (LONGE_D148: o antebraço de lado à altura da cintura, a palma para cima) no lugar do braço que aponta (14); e no
  //   LIMITE: o alvo subido, por bissecção no próprio apAng165, até o pior ângulo passar AP_ANG por 0,00005°
  if (em('14') && _aponta165) {
    if (T === 'apAntebraco') { const A = vai(LONGE_D148, 1); Object.assign(_pose.vizinho.arms, { armR: A.armR, bendR: A.bendR }); }
    if (T === 'apLimite') { const A = _aponta165.alvo, y0 = A.y, pior = y => { A.y = y0 + y; const a = apAng165(_aponta165); return a ? Math.max(a.ant, a.mao) : 999; };
      const [, hi] = bisB(0, 60, y => pior(y) <= AP_ANG + 0.00005); pior(hi); } }
  // OT (revisão r2) o braço em T com a mão no ombro: a "concha de asas" da r1 (as duas mãos a v 478, cotovelos para fora) no velho do 09; e no LIMITE: o braço esquerdo
  //   com o cotovelo a OT_DV − 0,0001 px abaixo do ombro e o antebraço voltando até o ombro (a mão a ~0 px dele)
  if (em('25') && _pose.povo1) { const P = _pose.povo1;
    if (T === 'otAsas') Object.assign(P.arms, ikFora(-1, 221, 478), ikFora(1, 379, 478));
    if (T === 'otLimite') { const a1 = -Math.acos((OT_DV - 0.0001) / 120), a2 = a1 + Math.PI; Object.assign(P.arms, { armL: -a1, bendL: a1 - a2 }); } }
  // SE Jesus "levanta" no meio da fala (07: aj 0,5) e no LIMITE (aj SE_AJ − 0,0001)
  if (em('07') && _senta165 && _pose.jesus) { if (T === 'seMeio') _pose.jesus.aj = 0.5; if (T === 'seLimite') _pose.jesus.aj = SE_AJ - 0.0001; }
  testeQuebra174(T, t, em);
}

// ═════════ [174] os casos das regras próprias (auditoria174: TR, SP, CB, ND, AF, VE): cada uma com o caso que PRECISA falhar e o caso no LIMITE EXATO (regra 140: a
//   bissecção na PRÓPRIA medida da regra, até o primeiro valor que já não passa) ═════════
// (o pai no fim do 22 / começo do 23: o lugar e a câmera do início do 23, para os casos de corte herdados)
const ESQ174_PAI = () => [PAR174.pai[0] - AFASTA_D, PAR174.pai[1]];
const AL23_174 = () => { const P = ESQ174_PAI(); return [P[0], hM(P[0], P[1]) + 1.15, P[1]]; };
const CAM23_174 = () => pos(AL23_174(), 34, 3.6, 0.3);
function testeQuebra174(T, t, em) {
  const bisB = (lo, hi, ok) => { for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (ok(md)) lo = md; else hi = md; } return [lo, hi]; };   // ok(lo) verdadeiro, ok(hi) falso
  // S196 SENTADO DE FRENTE LÊ EM PÉ (regra 196, A1/sentado196; o Rei sentado no 05a): a câmera posta na elevação e no giro EXATOS (em volta do cartão, à mesma distância, olhando o ombro):
  //   de FRENTE (giro 0°, elev 40°); BAIXA (elev 20°, giro 60°); e os LIMITES: o giro em 44,9999° (< S196_GIRO) e a elevação em 34,9999° (< S196_ELEV) — falham; 45,0001°/35,0001° (s196Ok: conta 0)
  if (/^s196/.test(T) && em('05a') && _trono174 && _pose.jesus) {
    const P = cards.jesus.m.position, S = poseCartao('jesus', 300, 455), C0 = cam.position.clone(), r = Math.hypot(C0.x - P.x, C0.z - P.z), rad = Math.PI / 180,
      Fv = V3(0, 0, 1).applyQuaternion(TRONO174.getWorldQuaternion(new THREE.Quaternion())).setY(0).normalize(), D0 = V3(C0.x - P.x, 0, C0.z - P.z).normalize(),
      rot = a => V3(Fv.x * Math.cos(a) + Fv.z * Math.sin(a), 0, -Fv.x * Math.sin(a) + Fv.z * Math.cos(a)),
      poe = (giro, elev) => { const D = [rot(giro * rad), rot(-giro * rad)].sort((u, v) => v.dot(D0) - u.dot(D0))[0], x = P.x + D.x * r, z = P.z + D.z * r;
        cam.position.set(x, S.y + Math.tan(elev * rad) * Math.hypot(x - S.x, z - S.z), z); cam.lookAt(S.x, S.y - 0.2, S.z); cam.updateMatrixWorld(true); };
    if (T === 's196Frente') poe(0, 40);
    if (T === 's196Baixa') poe(60, 20);
    if (T === 's196GiroLimite') poe(44.9999, 40);
    if (T === 's196ElevLimite') poe(60, 34.9999);
    if (T === 's196Ok') poe(45.0001, 35.0001); }
  // TR o Rei SENTADO no trono (05a): o cartão 10 cm fora do lugar e no LIMITE (TR_POS + 0,0001); sem o trono; o braço direito do trono fora do quadro (a câmera deslizada)
  //   e no LIMITE (a borda do braço em x 1,0000x: a primeira que já não está "dentro"); o assento coberto (a câmera de frente na altura do assento) e no LIMITE (a
  //   câmera baixada até a primeira cobertura acima de TR_COB, medida na grade de 9 × 5 da própria regra)
  if (em('05a') && _trono174 && _pose.jesus) { const J = cards.jesus.m;
    if (T === 'trFora') { J.position.x += 0.1; J.updateMatrixWorld(true); }
    if (T === 'trForaLimite') { J.position.x += TR_POS + 0.0001; J.updateMatrixWorld(true); }
    if (T === 'trSemTrono') TRONO174.visible = false;
    if (T === 'trBraco' || T === 'trBracoLimite') { const R = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), B = THR_PARTES.bracos[1],
        x1 = dx => { cam.position.copy(P0).addScaledVector(R, -dx); cam.updateMatrixWorld(true); const c = caixaTela([B]); return c ? c.x1 : -9; };
      const alvo = T === 'trBraco' ? 1.2 : 1, [, hi] = bisB(0, 3, dx => x1(dx) <= alvo); x1(hi); }
    // (o assento coberto: a câmera de frente, logo acima do assento — a mais baixa em que o assento ainda se vê — e a ALMOFADA estreitada até sumir atrás do corpo: × 0,4; no
    //   LIMITE a largura achada por bissecção até a primeira cobertura acima de TR_COB, na grade 9 × 5 da própria regra: a medida anda em degraus)
    if (T === 'trCobre' || T === 'trCobreLimite') { const al = [REI_P[0], 0.85, REI_P[1]], A = THR_PARTES.assento, s0 = A.scale.x; camAt(pos(al, 0, 2.8, -0.2), al, 36, false);
      const c = f => { A.scale.x = s0 * f; A.updateMatrixWorld(true); return trCobre174('jesus'); };
      if (T === 'trCobre') c(0.4); else { const [, hi] = bisB(1, 0.2, f => c(f) <= TR_COB); c(hi); } } }
  // TR o SENTAR dentro do plano (03): já sentado antes de "senta" (sd 0,5) e no LIMITE (sd 0,0101); ainda não sentado depois (sd 0,5) e no LIMITE (TR_SD − 0,0001)
  if (em('03') && _trono174 && _pose.jesus) { const P = _pose.jesus;
    if (T === 'trAntes' && t <= 5.4) P.sd = 0.5;
    if (T === 'trAntesLimite' && t <= 5.4) P.sd = 0.0101;
    if (T === 'trNaoSenta' && t >= 6.0) P.sd = 0.5;
    if (T === 'trNaoSentaLimite' && t >= 6.0) P.sd = TR_SD - 0.0001; }
  // SP o REBANHO (06): já separado no começo (os bodes 1,5 m para a esquerda) e no LIMITE (cada bode logo à esquerda da ovelha mais à esquerda, na tela); uma ovelha
  //   à esquerda do Rei depois do passo (−2 m) e no LIMITE (o centro dela logo antes da linha do Rei); um bode à direita (+2 m) e no LIMITE (logo depois da linha); uma
  //   ovelha junto da borda na palavra (a 2%) e no LIMITE (SP_BORDA − 0,00005); uma ovelha de FRENTE na palavra e no LIMITE (o corpo a 44,9999° da linha da câmera)
  if (em('06') && _rebanho174) { const { R } = _rebanho174, O = R.filter(r => r.ov), B = R.filter(r => !r.ov), R0 = camR(),
      X = r => SPx(r.a.G.position.clone().setY(r.a.G.position.y + 0.35 * r.a.G.scale.x))[0], xr = SPx(cards.jesus.m.position.clone().setY(0.6))[0];
    const anda = (r, s) => { r.a.G.position.addScaledVector(R0, s); r.a.G.updateMatrixWorld(true); };
    const ate = (r, f, lado) => { const P0 = r.a.G.position.clone(), poeS = s => { r.a.G.position.copy(P0).addScaledVector(R0, s); r.a.G.updateMatrixWorld(true); }, [lo, hi] = bisB(-4, 4, s => { poeS(s); return f(s); }); poeS(lado === 'lo' ? lo : hi); };
    if (T === 'spJa' && t <= 13.4) B.forEach(b => anda(b, -1.5));
    if (T === 'spJaLimite' && t <= 13.4) { const mO = Math.min(...O.map(X)); B.forEach(b => ate(b, () => X(b) < mO, 'lo')); }
    if (T === 'spOvelha' && t >= 14.4) anda(O[0], -2);
    if (T === 'spOvelhaLimite' && t >= 14.4) ate(O[0], () => X(O[0]) < xr, 'lo');
    if (T === 'spBode' && t >= 15.5) anda(B[0], 2);
    if (T === 'spBodeLimite' && t >= 15.5) ate(B[0], () => X(B[0]) < xr, 'hi');
    const borda = r => { const c = caixaTela([r.a.G]); return c ? Math.min(c.x0 + 1, 1 - c.x1, c.y0 + 1, 1 - c.y1) / 2 : -1; }, o = O[O.length - 1];
    if ((T === 'spBorda' || T === 'spBordaLimite') && Math.abs(t - 13.44) < 0.2) { const alvo = T === 'spBorda' ? 0.02 : SP_BORDA - 0.00005; ate(o, s => s < 0 || borda(o) >= alvo, 'hi'); }
    if ((T === 'spFrente' || T === 'spFrenteLimite') && Math.abs(t - 13.44) < 0.2) { const G = O[0].a.G, vc = cam.position.clone().sub(G.position).setY(0).normalize(), th = Math.atan2(-vc.z, vc.x);
      G.rotation.y = th + (T === 'spFrente' ? 0 : 44.9999 * Math.PI / 180); G.updateMatrixWorld(true); } }
  // CB nenhum lado marcado pela cor: a pele dos da ESQUERDA × 0,6 e no LIMITE (o primeiro fator que já passa de −GR_X, os hex de 8 bits); a pelagem dos BODES × 0,6 e no
  //   LIMITE (a mistura que deixa a diferença logo abaixo de −GR_X)
  { const pb = window._pb174 || (window._pb174 = Object.fromEntries(Object.keys(ELENCO).map(k => [k, ELENCO[k].pele]))), medL = ks => ks.map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / ks.length,
      tinge = (ks, f) => ks.forEach(k => ELENCO[k].pele = '#' + new THREE.Color(pb[k]).multiplyScalar(f).getHexString());
    if (T === 'cbPele') tinge(ESQ174, 0.6);
    if (T === 'cbPeleLimite') { const [, hi] = bisB(1, 0.5, f => { tinge(ESQ174, f); return medL(ESQ174) - medL(DIR174) >= -GR_X; }); tinge(ESQ174, hi);
      // [rev 1] o hex de 8 bits anda em degraus (a bissecção sozinha parava em −10,1746): cada um dos da esquerda, na sua vez, tenta canais vizinhos (±3 por canal) e fica com o
      //   tom que deixa a diferença MAIS PERTO de −GR_X sem passar (ainda abaixo dele: o caso continua precisando falhar)
      const gap = () => medL(ESQ174) - medL(DIR174), hx = n => Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0');
      for (let rd = 0; rd < 3; rd++) for (const k of ESQ174) { const h0 = ELENCO[k].pele, c0 = [1, 3, 5].map(q => parseInt(h0.slice(q, q + 2), 16)); let bG = gap(), bH = h0;
        for (let dr = -3; dr <= 3; dr++) for (let dg = -3; dg <= 3; dg++) for (let db = -3; db <= 3; db++) { ELENCO[k].pele = '#' + hx(c0[0] + dr) + hx(c0[1] + dg) + hx(c0[2] + db); const g = gap(); if (g < -GR_X && g > bG) { bG = g; bH = ELENCO[k].pele; } }
        ELENCO[k].pele = bH; } }
    if (T === 'cbBode' || T === 'cbBodeLimite') { const ms = BODES174.flatMap(a => [a.corpo.children[0].material, a.H.children[0].material]), c0 = window._cb174 || (window._cb174 = ms.map(m => m.color.clone())),
        poe = f => ms.forEach((m, i) => m.color.copy(c0[i]).multiplyScalar(f)), lb = a => lumCor165(a.corpo.children[0].material.color),   // [rev 1] só o CORPO (a mesma medida da AUDIT)
        dB = () => BODES174.map(lb).reduce((a, b) => a + b, 0) / BODES174.length - OVELHAS174.map(lb).reduce((a, b) => a + b, 0) / OVELHAS174.length;
      if (T === 'cbBode') poe(0.2); else { const [, hi] = bisB(1, 0.05, f => { poe(f); return dB() >= -GR_X; }); poe(hi); } } }   // (o bode é bem mais CLARO que a ovelha de cara escura: só escurecido a ~1/3 ele passa para baixo)
  // ND "não me deram" (20): o pobre com o pão na mão; quem passa OLHA para ele (look 0,45 para o lado dele) e no LIMITE (look·dir 0,0001); quem passa se APROXIMA
  //   (30 px) e no LIMITE (o recuo de 1,5001 px na tela, logo além da tolerância de 1,5 px da regra)
  if (em('20') && _naoDeu174) { const { quem, pobre } = _naoDeu174, dir = Math.sign(SPx(cards[pobre].m.position)[0] - SPx(cards[quem].m.position)[0]);
    if (T === 'ndSegura' && t > 45.5) segura('pão', pobre, 1, maoW(pobre, 1), COR_PAO);
    if (T === 'ndOlha' && t > 45.5) _pose[quem].look = 0.45 * dir;
    if (T === 'ndOlhaLimite' && t > 45.5) _pose[quem].look = 0.0001 * dir;
    if ((T === 'ndPerto' || T === 'ndPertoLimite') && t > 46.0) { const z = auditoria174._nd && auditoria174._nd[_cena]; if (z != null) { const C = cards[quem].m, P0 = C.position.clone(), R0 = camR(),
        xp = SPx(cards[pobre].m.position)[0], d = () => Math.abs(SPx(C.position)[0] - xp), alvo = T === 'ndPerto' ? z - 30 : z - 1.5001;
      const [lo] = bisB(0, 3, s => { C.position.copy(P0).addScaledVector(R0, -s * Math.sign(SPx(P0)[0] - xp)); C.updateMatrixWorld(true); return d() > alvo; });
      C.position.copy(P0).addScaledVector(R0, -lo * Math.sign(SPx(P0)[0] - xp)); C.updateMatrixWorld(true); } } }
  // AF "se afastem" (19): o colega volta para PERTO do Rei (+0,2 m) e no LIMITE (parado: 0 m); sem o rosto triste (o plano todo) e no LIMITE (só no 1º quadro em que a regra
  //   vale: a + 0,1 s); uma luz acesa no plano (0,4) e no LIMITE (opacidade 0,0101); e no 29 o rosto de MEDO e o de CHOQUE (nada de castigo nem susto)
  if (em('19') && _afasta174) { const M = _afasta174, k = 'colega', C = cards[k].m;
    if ((T === 'afPerto' || T === 'afPertoLimite') && t >= M.b) { const z = auditoria174._AFASTAMENTO && auditoria174._AFASTAMENTO[_cena + k]; if (z) { C.position.copy(z).addScaledVector(camR(), T === 'afPerto' ? 0.2 : 0); C.updateMatrixWorld(true); } }
    if (T === 'afRosto' && t >= M.a + 0.1) _pose[k].e = 'serenoN';
    if (T === 'afRostoLimite' && t >= M.a + 0.1 - 1 / 60 && t < M.a + 0.1 + 1 / 20) _pose[k].e = 'serenoN';
    if (T === 'afLuz' || T === 'afLuzLimite') { const P = C.position.clone().add(V3(0, 1.0, -0.6)), m = glowT('p', P.x, P.y, P.z, 1.0, 0.4, 1.6); if (m) m.material.opacity = T === 'afLuz' ? 0.4 : 0.0101; } }
  if (em('29') && _pose.pai) { if (T === 'afMedo') _pose.pai.e = 'medo'; if (T === 'afChoque') _pose.pai.e = 'falaChoque'; }
  // VE "vinde" (08): o fiel vai para LONGE do Rei (+0,2 m) e no LIMITE (parado: 0 m); sem o sorriso depois do passo e no LIMITE (só nos quadros de M.b)
  if (em('08') && _vem174) { const M = _vem174, k = 'fiel', C = cards[k].m;
    if ((T === 'veParado' || T === 'veParadoLimite') && t >= M.b) { const z = auditoria174._VINDE && auditoria174._VINDE[_cena + k]; if (z) { C.position.copy(z).addScaledVector(camR(), T === 'veParado' ? 0.2 : 0); C.updateMatrixWorld(true); } }
    if (T === 'veSorri' && t >= M.b) _pose[k].e = 'serenoN';
    if (T === 'veSorriLimite' && t >= M.b - 1 / 60 && t < M.b + 1 / 20) _pose[k].e = 'serenoN'; }
}
// (a bissecção usada pelos casos herdados remapeados: ok(lo) verdadeiro, ok(hi) falso)
function bisB174(lo, hi, ok) { for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (ok(md)) lo = md; else hi = md; } return [lo, hi]; }

// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }
const BARBA_V = 495;
// câmera parada de um close (para o teste do jump cut)
function closeAt(Q, tt, yaw, d, y = 1.3, fov = 34, dy = 0.05) { const al = [Q[0], y, Q[1]]; camAt(pos(al, yaw, d, dy), al, fov, false); }


window.DUR = DUR;
window.render = render;
const PASSO = 1 / 30;
// [v96 revisão · conteúdo] COR DO ROSTO constante: a média RGB das duas BOCHECHAS de cada cartão (u 300 ± 105, v 300 do desenho, pele, sem olhos nem boca), lida no quadro
//   SEM os brilhos; variando mais de 15% dentro do plano (contra o 1º quadro em que a pessoa aparece) ou no CORTE (contra o último quadro do plano anterior, mesma pessoa) = ERRO.
//   (pele, cabelo e roupa nunca mudam de cor; "acender" é brilho ATRÁS do cartão)
const _cor = {};
function corRostos() { const gl = R.getContext(), out = {}, vis = Object.entries(cards).filter(([, c]) => c.m.visible);
  for (const [k] of vis) { const po = _pose[k] || {}, dv = po.aceno || 0; let s = [0, 0, 0], n = 0, ok = true;
    for (const sd of [-1, 1]) { const P = poseCartao(k, 300 + sd * 105 + (po.nega || 0), 300 + dv), q = proj(P.x, P.y, P.z); if (q[2] >= 1 || Math.abs(q[0]) > 0.98 || Math.abs(q[1]) > 0.98) { ok = false; break; }
      if (atrasDeCartao(P, vis.filter(([o]) => o !== k))) { ok = false; break; }
      const px = Math.round((q[0] + 1) / 2 * W), py = Math.round((q[1] + 1) / 2 * H), b = new Uint8Array(4 * 9); gl.readPixels(px - 1, py - 1, 3, 3, gl.RGBA, gl.UNSIGNED_BYTE, b);
      for (let i = 0; i < b.length; i += 4) { s[0] += b[i]; s[1] += b[i + 1]; s[2] += b[i + 2]; n++; } }
    if (ok && n) out[k] = s.map(v => v / n); }
  return out; }
function checaCor(cores, r, t) { const dif = (a, b) => Math.max(...[0, 1, 2].map(i => Math.abs(a[i] - b[i]) / Math.max(b[i], 40)));
  for (const [k, c] of Object.entries(cores)) { if (TESTE === 'tinge0') continue; const A = _cor[k];
    if (A && t - A.t > 0.001 && t - A.t < 0.05) {
      if (A.cena === r.cena) { const d = dif(c, A.c0); if (d > 0.15) r.caixas.push(`COR DO ROSTO de ${k} muda ${(d * 100).toFixed(0)}% dentro do plano (> 15%: pele/roupa nunca mudam de cor)`); _cor[k] = { ...A, t, c }; continue; }
      const d = dif(c, A.c); if (d > 0.15) r.caixas.push(`COR DO ROSTO de ${k} muda ${(d * 100).toFixed(0)}% no corte ${A.cena} → ${r.cena} (> 15%)`); }
    else if (A && Math.abs(t - A.t) <= 0.001) { if (A.err) r.caixas.push(...A.err); continue; }
    _cor[k] = { cena: r.cena, t, c, c0: c }; } }

const rostosTodos = () => Object.keys(cards).filter(k => cards[k].m.visible).map(k => { const F = rostoCartao(k), q = proj(F.x, F.y, F.z), d = cam.position.distanceTo(cards[k].m.position); return { k, F: [q[0], q[1]], rr: 0.25 * cards[k].m.scale.x / Math.max(0.3, d) / Math.tan(cam.fov * Math.PI / 360) }; });
window.AUDIT = t => {
  // [091 · regra 192, mantida] no PRIMEIRO quadro de cada plano, o último quadro do plano anterior (t − 1/30) é renderizado e comparado (sem estado: vale em qualquer ordem)
  // (janela de 2 quadros: um t "exato" no corte pode cair, por arredondamento, ainda no plano anterior; só se compara quando os dois quadros são de planos diferentes)
  const corte = CORTES.some(c => c > 0 && c > t - 2 * PASSO + 1e-6 && c <= t + 1e-6); let snapA = null;
  if (corte) { render(t - PASSO); snapA = snapJC(); }
  _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco), baseT = lumRosto(rostosTodos()), cores = corRostos(); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco), comT = lumRosto(rostosTodos());
  checaCor(cores, r, t);
  // [090 · regras 13/193] FIGURANTE CLAREADO: o rosto de QUALQUER cartão visível (não só do _foco) clareado mais de 25% pelos efeitos de luz = ERRO
  for (const k of Object.keys(comT)) if (baseT[k] > 0 && comT[k] / baseT[k] - 1 > 0.25) r.caixas.push(`ROSTO de ${k} clareado por efeito +${((comT[k] / baseT[k] - 1) * 100).toFixed(0)}% (vale para figurantes: regra 13)`);
  if (snapA) { const sB = snapJC(); if (snapA.cena !== sB.cena) { const e = jumpCut(snapA, sB); r.caixas.push(...e); r.corte = { de: snapA.cena, para: sB.cena, n: e.length }; } }
  r.clareia = Object.fromEntries(Object.keys(com).filter(k => base[k] > 0).map(k => [k, com[k] / base[k] - 1])); r.brilho = brilhoQuadro();
  { const c = topoQuadro(), mm = Math.max(...c) - Math.min(...c), lum = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]; r.topo = c.map(v => Math.round(v)); if (mm < 25 && lum < 230 && TETO_VISTO()) r.caixas.push(`topo do quadro cinza (max−min ${mm.toFixed(0)}, lum ${lum.toFixed(0)})`); }   // [regra 33]
  if (r.brilho > 215) r.caixas.push(`brilho médio ${r.brilho.toFixed(0)} > 215`);   // [regra 15]
  { // [077 · regras 15/99/104] brilho em JANELA DESLIZANTE de 0,5 s, atravessando os cortes: |Δ| > 30 entre quaisquer dois quadros a ≤ 0,5 s = ERRO
    const h = _brHist; if (h.length && h[h.length - 1].t > t + 1e-6) h.length = 0; while (h.length && t - h[0].t > 0.5 + 1e-6) h.shift();
    if (!h.length || h[h.length - 1].t < t - 1e-6) { for (const q of h) if (Math.abs(q.b - r.brilho) > 30) { r.caixas.push(`BRILHO salta ${q.b.toFixed(0)} → ${r.brilho.toFixed(0)} em ${(t - q.t).toFixed(2)} s${q.cena !== r.cena ? ' (atravessa o corte ' + q.cena + ' → ' + r.cena + ')' : ''}`); break; }
      h.push({ t, b: r.brilho, cena: r.cena }); } }
  r.camKey = _camKey; if (_partida) r.partida = _partida;
  r.foco.forEach(q => { delete q.F; delete q.rr; }); return r; };
// [077] medida no quadro RENDERIZADO, em faixas de 5% da altura: cor média (max−min dos canais, luminância) e textura (max−min da luminância dentro da faixa)
window.FAIXAS = t => { render(t); const gl = R.getContext(), out = []; gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, _buf);
  for (let f = 0; f < 20; f++) { const y0 = Math.round(H * (1 - (f + 1) / 20)), y1 = Math.round(H * (1 - f / 20)); let r = 0, g = 0, b = 0, n = 0, lo = 999, hi = -1;
    for (let y = y0; y < y1; y += 7) for (let x = 20; x < W - 20; x += 11) { const i = (y * W + x) * 4, L = 0.299 * _buf[i] + 0.587 * _buf[i + 1] + 0.114 * _buf[i + 2]; r += _buf[i]; g += _buf[i + 1]; b += _buf[i + 2]; n++; lo = Math.min(lo, L); hi = Math.max(hi, L); }
    r /= n; g /= n; b /= n; out.push({ f: f * 5, rgb: [r, g, b].map(Math.round), spread: Math.round(Math.max(r, g, b) - Math.min(r, g, b)), lum: Math.round(0.299 * r + 0.587 * g + 0.114 * b), tex: Math.round(hi - lo) }); }
  return out; };
window._cards = cards; window._ev = s => eval(s);   // (depuração)
render(0);
window.READY = true;

if (TESTE) window.__ev = s => eval(s);   // [118, de 110/115] só para depurar com ?teste=… (o render normal não tem)
