// 158 · Lucas 6,12-16 — A ESCOLHA DOS DOZE (narração 157_escolha-dos-doze-apostolos.mp3, 71,26 s; a última palavra termina em 70,64) — estilo Cartoon 3D. Entrega: video/v161.
// CONTEÚDO SENSÍVEL: Deus nunca aparece (Jesus ORA: as mãos postas, os olhos fechados; nenhum disco, sol, auréola ou raio sobre a cabeça); a NOITE e o AMANHECER só pelo céu
//   (o mesmo azul que escurece com as estrelas e clareia para o creme da manhã: nenhum sol na tela); NENHUMA letra (os "doze nomes" são as PESSOAS que dão um passo à frente,
//   nunca escritos); nada de violência. JUDAS ISCARIOTES nunca é marcado como "mau": a pele dele fica na faixa do meio dos doze (nem o mais escuro, nem abaixo da
//   mediana: regra JD), sem sorriso torto, sem roupa escura, sem sombra no rosto; o "traidor" é só o rosto sério que baixa e desvia o olhar. Nada sensual.
// Base: 159-daniel-banquete (APROVADA, v156: a montagem 104 → … → 148 → 150 → 159, com todas as AUDITs herdadas) — partes copiadas, pasta de origem intacta. Nenhum recurso novo
//   de desenho de personagem (regra 191): Jesus e Pedro de 139/150, os doze no traço dos cartões aprovados (só cores da paleta), o morro de 150, as mãos postas (ORA_B de 108),
//   a palma "você" de 139/148/150, a mão no peito de 150, o passo à frente da 159 ("entram na lista"), as estrelas presas ao céu de 087/091.
//   Casos que PRECISAM falhar: testeQuebra() (?teste=…), em partes/testes.sh. A montagem: partes/montar.py. Os tempos: partes/corrigir_tempos.py (whisper.cpp medium + silencedetect).

import * as THREE from './vendor/three.module.js';
import { drawRobed, INK, desenhaSaco } from './toon2.js';

const W = 1080, H = 1920, DUR = 72.06;   // [158] áudio (71,26) + respiro de 0,8 s do render.sh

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
  // [v161] SEM a muralha de 150 aqui: no monte da oração (04–07, 10) ela aparecia cortada pela borda esquerda e, com as duas torres, lia como um CASTELO ao lado de Jesus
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
// ——— [158] ELENCO próprio (só cartões no traço aprovado e cores da paleta de peles e mantos já usadas no motor: nenhum adereço novo de personagem, regra 191; NENHUM turbante:
//   o nó em disco do turbante lê como capacete de mineiro). JESUS e PEDRO (Simão) são os cartões de 139/150. Os outros ONZE apóstolos: mantos de cores distintas (cada um se
//   reconhece no próprio plano), sem adereço; os mais moços (João, Tomé, Judas de Tiago) sem barba. PELES variadas (JD): JUDAS ISCARIOTES fica ACIMA da mediana dos doze
//   (nunca o mais escuro, nunca "o diferente"), manto ferrugem claro (nada de preto, capuz ou sombra) — nenhum "mau" marcado pela pele ou pela roupa ———
Object.assign(ELENCO, {
  andre: { pele: '#c4906a', manto: '#4a7a7a', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#3a2a1e', estilo: 'curto', barba: '#3a2a1e' },
  tiago: { pele: '#b07a52', manto: '#8a4a3a', barra: '#e0c890', faixa: '#c8a060', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  joaoAp: { pele: '#d4a27a', manto: '#5a7a4a', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#4a3424', estilo: 'curto' },
  filipe: { pele: '#c08a62', manto: '#6a5a86', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  bart: { pele: '#8a5a3a', manto: '#c89a3a', barra: '#e8d8b0', faixa: '#5a4a3a', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  mateus: { pele: '#c8946c', manto: '#3f6a8a', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  tome: { pele: '#a87250', manto: '#7a3a4a', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#2a1d16', estilo: 'curto' },
  tiagoA: { pele: '#d0a07a', manto: '#4a4a50', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#4a3424', estilo: 'curto', barba: '#4a3424' },
  simaoZ: { pele: '#bc8660', manto: '#8a6a44', barra: '#d8c8a0', faixa: '#5a4a3a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  judasT: { pele: '#c08a62', manto: '#3f7a6a', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#3a2a1e', estilo: 'curto' },
  judasI: { pele: '#c99a72', manto: '#a05a2a', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#3a2a1e', estilo: 'curto', barba: '#3a2a1e' },
});
Object.assign(HD, { andre: 2.4, tiago: 2.4, joaoAp: 2.4, filipe: 2.4, bart: 2.4, mateus: 2.4, tome: 2.4, tiagoA: 2.4, simaoZ: 2.4, judasT: 2.4, judasI: 2.4 });
// ═════════ [158] LUGARES próprios (distantes no mundo: um chão nunca invade o outro). Só peças JÁ aprovadas do motor (capim, morros, oliveira, arbusto): nenhum recurso novo ═════════
// ——— a PLANÍCIE ao pé do MONTE (x = EX = 5600, longe de todos os lugares herdados: a planície de 159 em JX = 4300 vai até 4510, o tesouro em 4800): o capim, o MONTE grande
//   ao fundo (o mesmo verde dos morros: é para lá que Jesus sobe), morros baixos e oliveiras LONGE das cabeças (regras 68/174: nada atrás de uma cabeça) ———
const EX = 5600;
{ add(scene, new THREE.Mesh(box(300, 0.06, 300), toon('#ffffff', { map: capim('#a2b862', 50) })), EX, 0, -100, 0);
  add(scene, new THREE.Mesh(elipG(34, 16, 22, 40, 20), MORRO_M), EX + 14, -2, -78, 0);   // o MONTE (o alto fica acima da linha das cabeças, atrás e à direita)
  morros(EX, -140, 7, 260);
  oliveira(EX - 16, -26, 1.2); oliveira(EX + 15, -30, 1.15); oliveira(EX - 26, -38, 1.1);
  arbusto(EX - 11, -20, 1.0); arbusto(EX + 10, -22, 0.9);
}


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
// [158 · regra 6] quem a frase CITA (inteiro, o rosto livre) — tempos CONFERIDOS no áudio (partes/tempos_158.json); os pronomes também
const CITA = [
  [0.03, 0.37, ['jesus']],   // "jesus"
  [2.33, 2.56, ['jesus']],   // "(seguindo) ele"
  [4.42, 4.70, ['jesus']],   // "ele (some)"
  [9.77, 9.98, ['jesus']],   // "ele (passa a noite)"
  [15.36, 15.57, ['jesus']],   // "ele (chama)"
  [16.03, 16.56, ['pedro', 'andre']],   // "os discípulos"
  [17.75, 18.40, ['pedro', 'andre', 'tiago']],   // "todo mundo"
  [21.33, 21.57, ['jesus']],   // "ele (começa a escolher)"
  [25.48, 25.83, ['pedro', 'andre']],   // "vocês"
  [30.11, 30.32, ['jesus']],   // "ele (olha)"
  [30.78, 31.08, ['pedro']],   // "simão"
  [32.42, 32.64, ['pedro']],   // "seu (nome)"
  [33.52, 33.99, ['pedro']],   // "pedro"
  [39.67, 39.92, ['jesus']],   // "ele (vai chamando)"
  [41.79, 42.27, ['andre']],   // "andré"
  [42.54, 43.10, ['tiago']],   // "tiago"
  [43.32, 43.80, ['joaoAp']],   // "joão"
  [44.10, 44.61, ['filipe']],   // "filipe"
  [44.83, 45.61, ['bart']],   // "bartolomeu"
  [45.84, 46.58, ['mateus']],   // "mateus"
  [46.79, 47.19, ['tome']],   // "tomé"
  [47.46, 48.80, ['tiagoA']],   // "tiago filho de alfeu"
  [49.01, 50.21, ['simaoZ']],   // "simão zelote"
  [50.43, 51.91, ['judasT']],   // "judas filho de tiago"
  [52.38, 53.62, ['judasI']],   // "judas iscariotes"
  [55.84, 56.35, ['judasI']],   // "o traidor"
  [57.99, 58.76, ['filipe', 'mateus', 'tome']],   // "doze nomes (os três da frente)"
  [60.24, 60.87, ['joaoAp', 'pedro']],   // "escolhidos"
  [69.01, 69.71, ['pedro', 'jesus']],   // "todo mundo"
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
    if (po.sd > 0.5 && !_aberto) { const fr15 = (proj(P.x, MH, P.z)[1] + 1) / 2; if (fr15 > 0.15) res.caixas.push(`MESA de ${k} ocupa ${(fr15 * 100).toFixed(0)}% de baixo (> 15%)`); }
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
// [158 · W13] KEYS_I com TODAS as palavras de 2+ letras da fala (sem buraco: a última também é chave, regra 187), dos tempos CONFERIDOS (partes/tempos_158.json)
const KEYS_I = [[0.031,0.374],[0.374,0.559],[0.559,0.796],[0.796,1.034],[1.034,1.43],[1.43,1.826],[1.826,2.327],[2.327,2.565],[2.777,3.076],[3.076,3.755],[4.2,4.421],[4.421,4.705],[4.705,5.052],[5.432,5.741],[5.741,5.938],[5.938,6.304],[6.304,6.558],[6.558,6.867],[7.127,7.433],[7.433,7.684],[7.684,8.103],[8.103,8.465],[8.465,8.661],[8.661,9.135],[9.135,9.498],[9.766,9.983],[9.983,10.296],[10.417,10.73],[10.864,11.272],[11.272,11.583],[11.84,12.533],[12.7,13.765],[14.111,14.547],[14.547,15.098],[15.363,15.57],[15.57,15.868],[15.868,16.029],[16.029,16.557],[16.557,16.764],[16.764,17.062],[17.457,17.753],[17.753,18.048],[18.048,18.397],[18.397,18.692],[18.921,19.312],[19.512,19.908],[19.908,20.182],[20.416,20.677],[20.677,21.086],[21.333,21.572],[21.572,21.971],[22.104,22.608],[22.608,22.9],[23.269,23.672],[23.672,24.012],[24.012,24.352],[24.482,24.79],[24.79,25.304],[25.479,25.829],[25.829,26.072],[26.072,26.314],[26.481,27.137],[27.383,27.656],[27.656,27.928],[27.928,28.102],[28.102,28.821],[28.821,29.044],[29.044,29.416],[29.416,29.738],[29.946,30.108],[30.108,30.317],[30.317,30.572],[30.572,30.781],[30.781,31.082],[31.374,31.668],[31.668,32.215],[32.42,32.641],[32.641,32.911],[32.911,33.23],[33.52,33.988],[34.515,34.893],[34.893,35.212],[35.5,35.836],[35.836,36.171],[36.171,36.372],[36.372,36.708],[36.935,37.278],[37.278,37.463],[37.463,37.807],[37.807,38.362],[38.362,38.6],[39.668,39.921],[39.921,40.175],[40.175,40.711],[40.857,41.036],[41.036,41.266],[41.266,41.446],[41.792,42.269],[42.538,43.102],[43.325,43.798],[44.105,44.613],[44.829,45.61],[45.844,46.578],[46.787,47.194],[47.463,47.841],[47.841,48.219],[48.219,48.422],[48.422,48.8],[49.013,49.567],[49.567,50.206],[50.428,50.848],[50.848,51.268],[51.268,51.494],[51.494,51.914],[52.379,52.828],[52.828,53.622],[53.896,54.137],[54.137,54.432],[54.432,54.673],[54.673,55.075],[55.232,55.419],[55.419,55.607],[55.84,56.352],[56.694,56.869],[56.869,57.143],[57.268,57.443],[57.443,57.717],[57.994,58.343],[58.343,58.756],[58.756,58.978],[58.978,59.327],[59.327,59.549],[59.549,60.025],[60.243,60.872],[60.872,61.282],[61.282,61.474],[61.474,61.72],[61.72,62.075],[62.075,62.54],[62.54,62.732],[62.732,63.142],[63.618,64.019],[64.019,64.565],[64.565,65.256],[65.494,65.708],[65.708,65.983],[65.983,66.197],[66.197,66.839],[67.119,67.442],[67.442,68.174],[68.321,68.643],[68.643,68.848],[69.01,69.33],[69.33,69.708],[69.932,70.161],[70.161,70.644]];
const FALA_W = [[0.031,0.374,5],[0.374,0.559,2],[0.559,0.796,3],[0.796,1.034,3],[1.034,1.43,6],[1.43,1.826,6],[1.826,2.327,8],[2.327,2.565,3],[2.777,3.076,4],[3.076,3.755,11],[4.042,4.2,1],[4.2,4.421,2],[4.421,4.705,3],[4.705,5.052,4],[5.291,5.432,1],[5.432,5.741,4],[5.741,5.938,2],[5.938,6.304,5],[6.304,6.558,3],[6.558,6.867,4],[7.127,7.433,4],[7.433,7.684,3],[7.684,8.103,6],[8.103,8.465,5],[8.465,8.661,2],[8.661,9.135,7],[9.135,9.498,5],[9.766,9.983,3],[9.983,10.296,5],[10.296,10.417,1],[10.417,10.73,5],[10.864,11.272,7],[11.272,11.583,5],[11.84,12.533,8],[12.7,13.765,11],[13.966,14.111,1],[14.111,14.547,6],[14.547,15.098,8],[15.363,15.57,3],[15.57,15.868,5],[15.868,16.029,2],[16.029,16.557,10],[16.557,16.764,3],[16.764,17.062,5],[17.323,17.457,1],[17.457,17.753,4],[17.753,18.048,4],[18.048,18.397,5],[18.397,18.692,4],[18.921,19.312,4],[19.512,19.908,5],[19.908,20.182,3],[20.416,20.677,2],[20.677,21.086,4],[21.333,21.572,3],[21.572,21.971,6],[21.971,22.104,1],[22.104,22.608,8],[22.608,22.9,4],[23.115,23.269,1],[23.269,23.672,5],[23.672,24.012,4],[24.012,24.352,4],[24.482,24.79,3],[24.79,25.304,6],[25.479,25.829,5],[25.829,26.072,3],[26.072,26.314,3],[26.481,27.137,9],[27.383,27.656,4],[27.656,27.928,4],[27.928,28.102,2],[28.102,28.821,13],[28.821,29.044,3],[29.044,29.416,6],[29.416,29.738,5],[29.946,30.108,2],[30.108,30.317,3],[30.317,30.572,4],[30.572,30.781,3],[30.781,31.082,5],[31.082,31.198,1],[31.374,31.668,2],[31.668,32.215,5],[32.42,32.641,3],[32.641,32.911,4],[32.911,33.23,5],[33.23,33.352,1],[33.52,33.988,5],[34.224,34.369,1],[34.369,34.515,1],[34.515,34.893,5],[34.893,35.212,4],[35.5,35.836,6],[35.836,36.171,6],[36.171,36.372,3],[36.372,36.708,6],[36.935,37.278,5],[37.278,37.463,2],[37.463,37.807,5],[37.807,38.362,9],[38.362,38.6,3],[39.668,39.921,3],[39.921,40.175,3],[40.175,40.711,8],[40.857,41.036,2],[41.036,41.266,3],[41.266,41.446,2],[41.792,42.269,5],[42.538,43.102,5],[43.325,43.798,4],[44.105,44.613,6],[44.829,45.61,10],[45.844,46.578,6],[46.787,47.194,4],[47.463,47.841,5],[47.841,48.219,5],[48.219,48.422,2],[48.422,48.8,5],[49.013,49.567,5],[49.567,50.206,6],[50.428,50.848,5],[50.848,51.268,5],[51.268,51.494,2],[51.494,51.914,5],[52.206,52.379,1],[52.379,52.828,5],[52.828,53.622,10],[53.896,54.137,3],[54.137,54.432,4],[54.432,54.673,3],[54.673,55.075,6],[55.232,55.419,3],[55.419,55.607,3],[55.607,55.711,1],[55.84,56.352,7],[56.694,56.869,2],[56.869,57.143,4],[57.143,57.268,1],[57.268,57.443,2],[57.443,57.717,4],[57.994,58.343,4],[58.343,58.756,5],[58.756,58.978,2],[58.978,59.327,4],[59.327,59.549,2],[59.549,60.025,6],[60.243,60.872,10],[60.872,61.282,6],[61.282,61.474,2],[61.474,61.72,3],[61.72,62.075,5],[62.075,62.54,7],[62.54,62.732,2],[62.732,63.142,6],[63.437,63.618,1],[63.618,64.019,4],[64.019,64.565,6],[64.565,65.256,8],[65.494,65.708,2],[65.708,65.983,3],[65.983,66.197,2],[66.197,66.839,9],[67.119,67.442,4],[67.442,68.174,11],[68.174,68.321,1],[68.321,68.643,4],[68.643,68.848,2],[69.01,69.33,4],[69.33,69.708,5],[69.932,70.161,3],[70.161,70.644,8]];
// [158] instantes de AÇÃO (os passos, as palmas, as viradas, as mãos postas, o céu que escurece e clareia, cada passo à frente no nome) — o filtro de piscada vale também neles (regra 158)
const KEYS = KEYS_I.map(x => x[0]), ACOES = [0.3, 4, 5.3, 7.05, 7.75, 9.75, 10.35, 14, 14.6, 15, 15.3, 15.4, 17.5, 18.85, 20.5, 22.0, 22.86, 24.45, 24.6, 27.4, 28.15, 30.2, 32.45, 34.55, 36.9, 37.45, 40.2, 40.85, 41.84, 42.59, 43.37, 44.15, 44.88, 45.89, 46.84, 47.51, 49.06, 50.48, 52.43, 54.4, 55.6, 56.95, 61.8, 63.6, 65.6, 67.3, 70];
const CORTES = [0.00, 3.90, 5.17, 7.00, 9.63, 11.71, 13.86, 15.23, 17.19, 20.30, 21.95, 23.15, 24.42, 27.26, 29.84, 32.32, 34.11, 35.36, 39.13, 41.62, 43.95, 46.68, 48.90, 52.06, 53.76, 56.52, 57.85, 60.13, 63.29, 66.98, 69.83];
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
const FEIXE_CENAS = [];   // [158] nenhuma coluna de luz nesta história (Jesus ora: Deus não aparece)   // [128] SÓ o plano 06 ("sacrifício vivo"): o feixe sobre o fiel de mãos abertas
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
// ═════════ [158] posições, tempos, poses e marcas próprias (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho, regra 191) ═════════
Object.assign(SEED, { andre: 151, tiago: 157, joaoAp: 163, filipe: 167, bart: 173, mateus: 179, tome: 181, tiagoA: 191, simaoZ: 193, judasT: 197, judasI: 199 });
const DOZE = ['pedro', 'andre', 'tiago', 'joaoAp', 'filipe', 'bart', 'mateus', 'tome', 'tiagoA', 'simaoZ', 'judasT', 'judasI'];
const MUITOS0_8 = ['vizinha', 'fiel', 'homem', 'falador', 'povo2'];   // os cinco figurantes de antes (de 108/118/137)
// [v161 r1 · regra 113] a GALERA ENORME: os cinco de antes + SETE figurantes do motor (cartões já aprovados, sem turbante, sem os cartões das parábolas — o servo, o pai e os
//   filhos ligam a regra da moldura —, capuz só nos dois de antes, nenhum adereço): 12 pessoas seguindo Jesus no 01 (com cinco era "Jesus com uns poucos"); 9 delas atrás
//   dos doze no 26 (Danielzinho, Daniel e Jovem ficam fora do quadro lá; a borda do chão baixo, a linha do horizonte, passa longe das cabeças: regra 109)
const MUITOS = [...MUITOS0_8, 'povo1', 'sabio', 'hananias', 'misael', 'danielV', 'daniel', 'jovem1'];
// o chão do MORRO de 150 (a elipse de capim de 26 × 3 × 7,5 m em GX, −3, 0,25): os pés de quem está na encosta ficam NA superfície (nada flutuando nem enterrado)
const yM = (x, z) => { const a = (x - GX) / 26, b = (z - 0.25) / 7.5, r = 1 - a * a - b * b; return r > 0 ? -3 + 3 * Math.sqrt(r) : -3; };
// ——— a PLANÍCIE (EX): Jesus anda para a DIREITA à frente da galera, que vem atrás em fila na diagonal (cada um ~1 m atrás e para o fundo: as cabeças sem se tocar)
const JP0_8 = [EX - 0.35, 1.2], JP1_8 = [EX + 0.35, 1.2], JP2_8 = [EX + 2.1, 1.2];   // 01: de JP0 a JP1 (o passo no "seguindo") · 02: ele "some" de JP1 a JP2 (a galera fica)
// [v161 r1] a galera ENORME (12) seguindo Jesus no 01; no 02 os dez do fundo ficam INTEIROS fora do quadro (a câmera do 02 sai de JP1, JP2 e do homem)
// [v161 r4 · regra 186, 7º construtor] a câmera antiga do 01 (3,6 m, 9,1°, fov 36) NÃO comporta doze figurantes sem TOTEM: a faixa atrás de Jesus é proibida (E: meio escondido)
//   e quem fica atrás numa distância entre ~1,4× e ~2,1× a de quem está na frente cai com os pés na cabeça dele. Câmera NOVA, mais alta, mais perto e mais aberta (4,27 m, 7,6 m
//   atrás de Jesus, 17,1° para baixo, fov 46,3: o céu ainda no alto — topo não cinza —, Jesus ≥ 25% e o topo da cabeça acima da linha dos 60%) e TRÊS profundidades da galera
//   (a vizinha e o homem a ~2,2 m; quatro a ~9–10 m; seis a ~23–27 m atrás de Jesus): a razão das distâncias põe os pés de quem está atrás ABAIXO do queixo ou ACIMA da faixa
//   da cabeça de quem está na frente. Achado por busca NA PÁGINA com a AUDIT real como custo (c3/r4/s7/opt.mjs + prob01c.js; conferido a 1/30 em 0–5,2 s: 0 erro)
const GAL_8 = { vizinha: [-0.915, -1.998], homem: [0.867, -2.253], fiel: [-1.449, -11.485], falador: [1.451, -10.436], povo2: [-2.909, -8.96], povo1: [2.468, -10.501], sabio: [-3.128, -21.3], hananias: [-4.22, -22.673], misael: [3.339, -25.973], danielV: [4.522, -26.724], daniel: [-5.816, -25.699], jovem1: [6.803, -30.393] };
// a câmera FIXA do 01: [posição, alvo, fov] (antes [[EX, 3.6, 9.953], [EX, 2.001, -0.047]], fov 36)
const CAM01_8 = [[EX, 4.273, 7.601], [EX, 1.205, -2.399], 46.28];
// ——— o MORRO (GX): JESUS no alto, à DIREITA; os doze numa FILA à esquerda dele (a ordem da chamada), olhando para ele; os grupos de cada plano de nomes com folga
//   (≥ 1,3 m) do grupo vizinho: no plano de um grupo os vizinhos ficam INTEIROS fora do quadro (regra 6). Pedro, André e Tiago chegam 0,3 m mais à esquerda (FILA − 0,3)
//   e dão o passo para Jesus no "vem" (12); Pedro, no 17, dá um passo À FRENTE da fila (PEDRO17)
const JM_8 = [GX + 1.45, 0.6];
// [v161 r4 · regras 26/105/6] ANDRÉ 0,3 m mais à esquerda e 0,6 m mais à frente na fila (GX − 0,75; 1,05; antes GX − 0,45; 0,45): a 1,35 m de Pedro, o lugar dele fica INTEIRO fora
//   do plano a dois de Jesus e Pedro (14, 15) e do close de Pedro (16) — antes 141–254 px dele caíam no quadro sem ele ser desenhado
const FILA_8 = { pedro: [GX + 0.45, 0.5], andre: [GX - 0.75, 1.05], tiago: [GX - 1.8, 0.55], joaoAp: [GX - 2.7, 0.45],
  filipe: [GX - 4.0, 0.5], bart: [GX - 4.9, 0.55], mateus: [GX - 5.8, 0.45], tome: [GX - 7.3, 0.5], tiagoA: [GX - 8.2, 0.55],
  simaoZ: [GX - 9.7, 0.45], judasT: [GX - 10.6, 0.55], judasI: [GX - 12.4, 0.5] };
const VEM3_8 = ['pedro', 'andre', 'tiago'];   // os três que chegam primeiro
// [v161 r2 · regras 134/179] onde os três ESPERAM do 08 ao passo do "vem" (12): antes os três na linha da fila (FILA − 0,2 m em x), alinhados — vistos de qualquer ângulo que não o
//   de frente, as cabeças (0,7 m de largura no cartão) se encostavam, e de frente Jesus e os três não cabiam no quadro com Jesus ≥ 25%: o 10b (Jesus e os DOZE juntos) não existia.
//   Agora um pouco desencontrados (Pedro 0,6 m mais para a frente, André 0,24 m para trás, Tiago 0,4 m para a frente; os três 0,04–0,43 m à esquerda do lugar na fila); no
//   "vem" (12) cada um dá o passo até o seu lugar na fila (0,25–0,72 m, ≥ 0,5 m/s). Achado por busca (c3/ferr/s10p.mjs, recozimento) junto com a câmera e os nove do 10b
const ESPERA_8 = { pedro: [GX + 0.069, 1.350], andre: [GX - 0.698, 0.433], tiago: [GX - 2.123, 1.018] };
const PEDRO17_8 = [GX + 0.45, 0.95];   // Pedro à frente da fila, ao lado de Jesus (depois do 17)
const PASSO_Z_8 = 0.32, PASSO_D_8 = 0.5;   // o PASSO À FRENTE de quem é chamado (o de 159: 0,32 m em 0,5 s = 0,64 m/s)
// ——— o fim (26–30): Jesus com Pedro e João (Pedro sempre à ESQUERDA de Jesus, como no 14–17); a GALERA do começo atrás de três dos doze no 26 (mais à direita no morro)
const PE27_8 = [JM_8[0] - 0.85, 0.6], JO27_8 = [JM_8[0] - 1.7, 0.5];
// [v161 r1 · regras 134/179] o 26 ("DOZE nomes no meio de muitos"): a câmera olha ao LONGO da crista do morro (de +x para −x, 4,5 m acima dos da frente, 11,3° para baixo:
//   o horizonte e o céu no alto do quadro); os DOZE em fileiras (3 na frente, os outros nove atrás, nos vãos, cada um mais alto na tela que quem está na frente dele:
//   as doze cabeças SEPARADAS e contáveis) e a GALERA atrás (9 figurantes a 32–40 m, BEM menores que os doze: "no meio de muitos"; nenhum na faixa dos doze). Posição = (d, s): d = distância da câmera ao longo
//   da crista, s = deslocamento lateral na tela (tan); o arranjo achado por busca sem nenhum erro (cabeças com vão ≥ 1%, rosto livre, ninguém meio escondido atrás dos três da frente,
//   nenhuma mão a < 3% da cabeça de outro — H3 —, o topo da cabeça dos três da frente acima da linha dos 60%; a câmera 4,1 m acima deles, 13,3° para baixo)
// [v161 r4 · regra 186, 7º construtor] o arranjo de antes punha as fileiras exatamente atrás umas das outras (o mesmo s): os pés de Pedro, André, Tiago, Judas e Judas Tadeu
//   caíam na cabeça de quem estava na frente (TOTEM). Lugares NOVOS (os três da frente quase onde estavam; André e Tiago nos vãos entre eles; Pedro, Bartolomeu e João logo
//   atrás dos três da frente, com os pés ACIMA da faixa da cabeça deles; Simão, Tiago de Alfeu e os dois Judas mais longe, nos vãos; a galera a 35–43 m) e a câmera 4,11 m,
//   −13,4°, fov 37,3: achados por busca NA PÁGINA com a AUDIT real como custo (c3/r4/s7/prob26.js: linha.mjs + opt.mjs; conferido a 1/30 em 57,87–72,05 s: 0 erro)
const X26_8 = GX + 28, Z26_8 = 0.25, pos26_8 = (d, s) => [X26_8 - d, Z26_8 - s * d];
const DOZE26_8 = [['filipe', 7.7954, -0.1115], ['mateus', 7.8786, 0.0076], ['tome', 8.4712, 0.1317], ['andre', 10.8418, -0.0517], ['tiago', 11.1801, 0.0677], ['pedro', 14.0719, -0.111], ['bart', 14.4698, 0.0122], ['joaoAp', 14.5794, 0.1237], ['tiagoA', 20.926, 0.1645], ['simaoZ', 17.2028, -0.159], ['judasT', 21.0109, 0.0538], ['judasI', 19.7225, -0.0444]];
const GAL26_8 = [['falador', 39.3614, -0.0203], ['fiel', 41.537, 0.0281], ['homem', 41.0815, 0.0863], ['vizinha', 33.7789, -0.0798], ['povo2', 37.2895, 0.1324], ['povo1', 35.0756, -0.1225], ['sabio', 40.9954, 0.1078], ['hananias', 43.8994, -0.1004], ['misael', 43.2188, 0.0025]];
const CAM26_8 = [4.2032, -15.4285, 37.1233];   // [r4 · 7º] a câmera do 26: [altura acima do chão dos da frente (m), inclinação (°), fov (°)] (antes 4,1 m, −13,26°, 36°)
const cam26_8 = () => { const y = yM(X26_8 - 8.34, Z26_8) + CAM26_8[0], dl = 12; return [[X26_8, y, Z26_8], [X26_8 - dl, y + dl * Math.tan(CAM26_8[1] * Math.PI / 180), Z26_8]]; };
// ——— os TEMPOS das ações (conferidos em partes/tempos_158.json)
const ANDA01_8 = [1.75, 2.85];                    // 01: Jesus e a galera andam JUNTOS ("seguindo ele" 1,83–2,56): 0,7 m em 1,1 s = 0,64 m/s
const SOME02_8 = [3.95, 5.12];                    // 02: Jesus segue SOZINHO para a direita ("some" 4,70–5,05): 1,45 m em 1,17 s; a galera parada
const SOBE03_8 = [5.3, 6.95];                     // 03: Jesus SOBE a encosta ("sobe um monte" 5,43–6,30)
const ORA04_8 = [7.05, 7.95], FECHA04_8 = 8.05, BAIXA04_8 = [8.0, 8.6];   // 04: as mãos se juntam ("orar" 6,56–6,87: logo depois do corte), os olhos fecham e a cabeça baixa ("pensar sério" 7,68–8,46)
const NOITE05_8 = [9.75, 11.3], ESTR05_8 = 10.35;   // 05: o céu ESCURECE ("passa a noite" 9,98–10,73) e as estrelas se acendem
const ESTR06_8 = 11.71;
const DIA07_8 = [14.0, 15.2], ABRE07_8 = 15.0, ERGUE07_8 = [14.6, 15.15];   // 07: o céu CLAREIA ("amanhece" 14,55–15,10); os olhos abrem e o rosto se ergue
const CHEGA08_8 = [15.35, 16.45], CHAMA08_8 = [15.4, 15.85], VIRA08_8 = [15.3, 15.6];   // 08: Jesus vira e CHAMA com a palma ("chama" 15,57) e os três chegam andando ("pra perto" 16,76)
const OLHA09_8 = [[17.5, 17.9], [18.85, 19.25]];  // 09: eles se entreolham ("todo mundo" 17,75) e olham para Jesus ("pera" 18,92)
const OLHA10_8 = [20.5, 21.5];                    // 10: o olhar de Jesus corre a fila ("do nada" 20,42)
// [v161 r2] o 10 DIVIDIDO: o 10 (Jesus de perto, "do nada ele começa a") corta em T10B_8, ANTES de "escolher" (22,10); o 10b ("escolher doze," 22,10–22,90) mostra Jesus E os
//   doze no MESMO quadro: a palma se ABRE para eles em "escolher", fica aberta em "doze" (22,61–22,90: os doze contáveis, DZ) e desce antes do corte para o 11 (T11_8)
const T10B_8 = 21.95, T11_8 = 23.15, PALMA10_8 = [22.0, 22.4], FECHA10_8 = [22.86, 23.13];
// [v161 r4 · B1/B2] a câmera FIXA do 10b NOVA: na frente e à direita de Jesus, 3.02 m de altura (fov 73.7°), Jesus grande à direita e os doze à esquerda e
//   ACIMA da mão dele na tela, morro abaixo: o antebraço aponta para o meio deles (≤ 30°, MV), a palma longe do próprio cabelo/cabeça (≥ 3%, MV) e de todos os cartões; nenhum pé
//   na cabeça de quem está na frente (TT). Achada por busca (c3/r4/f/s10r4.mjs, recozimento: a câmera, os nove, os três e o alvo da palma). Antes: atrás de Jesus, a 4,8 m de altura
const CAM10B_8 = [[GX + 3.968, 3.261, 2.347], [GX - 5.659, -0.292, -0.776], 75.503];   // [r5 · 10º] busca (vão dos doze ≥ 13 px de folga + AUDIT real) a TT 1,1 (folga de 10%): antes [[GX+4,059; 3,106; 2,304], [GX-5,075; 0,156; -0,570], 73,73]   // [r5 · 10º] busca (vão dos doze ≥ 13 px de folga + AUDIT real) a TT 1,1 (folga de 10%): antes [[GX+4,059; 3,106; 2,304], [GX-5,075; 0,156; -0,570], 73,73]   // [7º] a câmera 9 cm mais alta (antes 3,016 / 0,134): as cabeças dos nove descem na tela e saem de perto da borda da planície (ARESTA, regra 109)
// os NOVE ainda não chamados no 10b (fora do quadro de todos os planos do 08 ao 18: lá eles não são desenhados; a fila se alinha fora do quadro antes do 19)
const NOVE10_8 = { joaoAp: [GX - 9.715, -3.52], filipe: [GX - 11.999, 3.421], bart: [GX - 11.47, -5.367], mateus: [GX - 10.794, 0.748], tome: [GX - 13.702, -2.387], tiagoA: [GX - 14.766, 1.685], simaoZ: [GX - 13.129, -0.451], judasT: [GX - 14.653, 2.649], judasI: [GX - 13.875, -1.509] };   // [7º] ajustados na busca NA PÁGINA (c3/r4/s7/prob10.js): a borda da planície a ≥ 4% das cabeças
// [v161 r4] os TRÊS no 10b e no 11: durante o close do 10 (fora do quadro: o caminho inteiro fora, AUDIT LG) eles se aproximam do grupo (pedro 0.86 m, andre 0.90 m, tiago 0.79 m): de
//   ESPERA_8 (08–09, que fica como estava) para ESPERA10B_8 (10b–11); no 12 cada um anda de lá até o lugar na fila
const ESPERA10B_8 = { pedro: [GX - 0.396, 2.19], andre: [GX - 0.935, 1.375], tiago: [GX - 2.196, 0.259] };   // [7º] André 0,26 m mais à esquerda e 0,25 m mais à frente, Pedro 0,11 m mais à frente: no começo do 12 as cabeças dos dois tinham vão < 1% (−16 px)
// [v161 r4 · B1] a palma do 10b: o braço ESTENDIDO para o lado, a palma para cima (concha), o cotovelo abaixo do ombro (ikBaixo); na tela o antebraço sobe para o meio dos doze
const ESCOLHE10_8_ALVO = [17.8, 462.5];
const ESCOLHE10_8 = { ...SOLTO_O, ...ikBaixo(-1, ...ESCOLHE10_8_ALVO), concha: 'e' };
// o CAMINHO da palma (regras 5/48/82 · 7º): um ARCO em volta do ombro (u 214, v 455), em coordenadas polares, da mão solta (u 178,5; v 689,6: r 237, −8,6°) até o alvo
//   (r 196, −87,8°); o raio fica o da mão solta (o braço quase ESTICADO: o cotovelo a < 45 px da reta ombro–mão) até 60% do caminho — a mão já acima da faixa do quadril
//   (v < 585) — e só então encolhe até o do alvo; o arco termina em k = 0,85 (daí até 1 a palma já está no alvo, aberta: a MV-grupo e a AL valem com ela parada). O cotovelo SEMPRE do mesmo lado da reta ombro–mão (ikRamo com s = 1, o mesmo que o ikBaixo escolhe no alvo). Antes: duas
//   retas pelo lado do quadril (ESCOLHE10_8_VIA) com o ikFora — o cotovelo trocava de lado num quadro (22,23 e 23,00) e a mão ficava 3 quadros no quadril com o cotovelo para fora
const MAO_SOLTA_E8 = [178.5, 689.6];
const escolhe10_8 = k => { if (k <= 0.001) return {}; const o = [OMBRO[-1], 455], pol = ([u, v]) => [Math.hypot(u - o[0], v - o[1]), Math.atan2(u - o[0], v - o[1])], [r0, a0] = pol(MAO_SOLTA_E8), [r1, a1] = pol(ESCOLHE10_8_ALVO);
  const q = Math.min(1, k / 0.85), a = lerp(a0, a1, q), r = q < 0.6 ? r0 : lerp(r0, r1, (q - 0.6) / 0.4); return { ...ikRamo(-1, o[0] + r * Math.sin(a), o[1] + r * Math.cos(a), 1), ...(k > 0.85 ? { concha: 'e' } : {}) }; };
// [v161 r3] o ângulo (yaw) das câmeras de 08/09/12 (enq): achado na mesma busca dos lugares de espera
const YAW_8 = { c08: -19.12, c09: 1.66, c12: -20 };   // [r4] o 12: −7,03° → −20° (com André no lugar novo na fila: os três e Jesus ≥ 25%, ninguém cortado)
// [v161 r4 · regras 26/105/6] as câmeras de 12–19 e 25 (enq: [yaw, margem]; cm: [distância no começo, no fim]): em CADA plano o lugar de quem não é desenhado fica INTEIRO fora
//   do quadro (AUDIT LG; c3/r4/f/visall4.mjs no vídeo inteiro). Os closes de Pedro (16) e de Jesus (18, 25) mais perto (≈ 92% da altura, o corpo inteiro): o vizinho a 1,0–1,35 m
//   sai do quadro; o 14 mais aberto (37%) e o 15 mais fechado (46%): o corte 14 → 15 muda o tamanho ≥ 15% (regra 78)
const CAM_R4_8 = { c12: 0.94, c12dy: 0.45, c13: [8, 0.96], c14: [6, 0.75], c15: [-6, 0.94], c17: [-20, 0.94], c19: [12, 0.94], d16: [2.75, 2.7], d18: [2.75, 2.65], d25: [2.75, 2.7] };
const VEM12_8 = [24.45, 24.95];                   // 12: a palma "vem" ("vem" 24,48)
// [v161 r2] o passo de cada um dos três do lugar de ESPERA até o lugar na FILA (distâncias diferentes: o tempo de cada um dá ≥ 0,5 m/s, regra 10)
const PASSO12_8 = { pedro: [24.55, 26.45], andre: [26.45, 26.95], tiago: [24.6, 25.0] };   // [r4/7º] de ESPERA10B: Pedro 1,88 m (0,99 m/s), André 0,55 m (1,10 m/s, depois de Pedro), Tiago 0,26 m (0,66 m/s)   // (André anda DEPOIS de Pedro: juntos, as cabeças se cruzavam no meio do passo)
const ACENO13_8 = [28.15, 29.05], PEITO13_8 = [27.4, 28.1];   // 13: a mão no peito ("oficializando" 28,10) e o aceno ("missão" 29,04)
const OLHA14_8 = [30.2, 30.6];                    // 14: Jesus OLHA para Simão ("olha pra simão" 30,32–31,08)
const PALMA15_8 = [32.45, 32.9];                  // 15: a palma "você" para Simão ("seu nome" 32,42)
const MUDA16_8 = 34.55, ERGUE16_8 = [34.6, 35.1];   // 16: o rosto de Pedro se abre ("o clima muda" 34,51–35,21)
const PASSO17_8 = [36.9, 37.5], PEITO17_8 = [37.45, 38.05];   // 17: Pedro dá um passo À FRENTE da fila ("marca" 36,93) e põe a mão no peito ("papel" 37,46)
const CHAMA18_8 = [40.2, 40.65], OLHA18_8 = [40.85, 41.45];   // 18: a palma chama ("chamando" 40,17) e o olhar corre ("um por um" 40,86–41,45)
const NOME_8 = { andre: 41.79, tiago: 42.54, joaoAp: 43.32, filipe: 44.10, bart: 44.83, mateus: 45.84, tome: 46.79, tiagoA: 47.46, simaoZ: 49.01, judasT: 50.43, judasI: 52.38 };   // o nome (início da palavra)
const SERIO24_8 = 54.4, BAIXA24_8 = [55.6, 56.2];   // 24: o sorriso sai (olhos abertos, sobrancelha neutra: regra 72) e o rosto BAIXA e desvia ("traidor" 55,84)
const ACENO25_8 = [56.95, 57.45];                 // 25: Jesus assente ("hora" 56,87)
const ORA27_8 = [61.8, 62.6], SOLTA06_8 = [13.0, 13.8];   // 06: as mãos postas descem no fim da noite (o 07 começa de mãos soltas)                     // 27: as mãos de Jesus se juntam ("noite inteira de oração" 61,72–63,14)
const SOLTA28_8 = [63.6, 64.3], DIA28_8 = [65.6, 66.95];   // 28: as mãos descem; a luz da manhã CRESCE ("amanhecer" 66,20)
const ANDA29_8 = [67.3, 69.6];                    // 29: Jesus e Pedro partem juntos ("reorganizar a vida" 67,44–68,64)
const OLHA30_8 = [70.0, 70.45];                   // 30: Jesus olha para Pedro, que sorri ("num instante" 70,16)
// [v161 r4 · regras 26/105/6] ONDE cada um ESTÁ em cada plano (o lugar que a pessoa ocupa NAQUELE plano, desenhada ou não): a AUDIT LG confere que quem NÃO é desenhado tem
//   o lugar INTEIRO fora do quadro. null = longe dali (01–07: os doze e a galera na planície). Jesus: no alto (JM) de 04 a 28; no 26 (os doze no meio da galera, na crista)
//   ele está ATRÁS da câmera (é para ele que os doze olham: look 0). Pedro: espera (08–11) → fila (12–16) → à frente da fila (PEDRO17, 17–25) → com Jesus (27–30).
//   André e Tiago: espera (08–11) → fila (12–25; um passo à frente depois do nome). Os NOVE: os lugares do 10b (NOVE10, 08–18: a fila em zigue-zague, que se alinha fora
//   do quadro antes do 19) → a fila (19–25; um passo à frente depois do nome). Do 27 ao 30 os outros DEZ continuam onde estavam no 26 (DOZE26) e a galera também (GAL26);
//   João fica com Jesus e Pedro no 27–28 e, quando os dois partem (29–30), volta para junto dos outros (o lugar dele no 26)
const N_8 = c => { const m = /^(\d+)(b?)/.exec(c || ''); return m ? +m[1] + (m[2] ? 0.5 : 0) : -1; };
const filaPasso_8 = (k, t) => [FILA_8[k][0], FILA_8[k][1] + (t >= NOME_8[k] + 0.05 + PASSO_D_8 ? PASSO_Z_8 : 0)];
const lug26_8 = k => { const d = DOZE26_8.find(e => e[0] === k) || GAL26_8.find(e => e[0] === k); return d ? pos26_8(d[1], d[2]) : null; };
const dx29_8 = t => t < 69.83 ? lerp(0, 1.5, clamp((t - ANDA29_8[0]) / (ANDA29_8[1] - ANDA29_8[0]))) : 1.5;
function lugar158(k, cena, t) { const n = N_8(cena);
  if (k === 'jesus') return n === 26 ? [X26_8 + 1.0, Z26_8] : n >= 4 && n <= 28 ? JM_8 : n >= 29 ? [JM_8[0] + dx29_8(t), JM_8[1]] : null;
  if (VEM3_8.includes(k) && n >= 10 && n < 12) { const q = n === 10 ? clamp((t - 20.30) / (T10B_8 - 20.30)) : 1; return [lerp(ESPERA_8[k][0], ESPERA10B_8[k][0], q), lerp(ESPERA_8[k][1], ESPERA10B_8[k][1], q)]; }   // [r4] durante o 10 eles vão de ESPERA a ESPERA10B
  if (k === 'pedro') { if (n >= 8 && n < 12) return ESPERA_8.pedro; if (n >= 12 && n < 17) return FILA_8.pedro; if (n >= 17 && n <= 25) return PEDRO17_8; if (n === 26) return lug26_8(k); if (n >= 27) return [PE27_8[0] + (n >= 29 ? dx29_8(t) : 0), PE27_8[1]]; return null; }
  if (k === 'joaoAp' && n >= 27 && n <= 28) return JO27_8;
  if (DOZE.includes(k)) { if (n >= 26) return lug26_8(k); if (n >= 19 && n <= 25) return filaPasso_8(k, t);
    if (k === 'andre' || k === 'tiago') return n >= 8 && n < 12 ? ESPERA_8[k] : n >= 12 && n <= 25 ? filaPasso_8(k, t) : null;
    return n >= 8 && n < 19 ? NOVE10_8[k] : null; }
  if (MUITOS.includes(k)) return n >= 26 ? lug26_8(k) : null;
  return null; }
// [158] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _nome158 = null, _traidor158 = null, _ora158 = null, _segue158 = null, _doze158 = null, _maoVerbo158 = null;
// ——— a MANHÃ que nasce: o céu da noite (noiteL de 099: azul-escuro → azul) CLAREIA na MESMA família azul (regra 23: nada de creme ou laranja no meio, que acinzenta) até o azul
//   do começo da manhã (aurora158: a 'tarde' de 154 com a luz um pouco mais alta e mais fria) e, no 28, até a manhã clara (manha158). Nenhum sol, nenhum disco: só o céu
// [v161 · franja] a NÉVOA da manhã (aurora158/manha158) verde-clara quente (a COISAS_NEVOA_COR de 123, "campos ao longe"): a azul-acinzentada (#c8dcea/#cfe0ec), misturada
//   ao verde do chão e dos morros ao longe, deixava uma FAIXA CINZA colada ao céu no 07 (fim), 10 (fim) e no 28 inteiro (ceu.mjs: 105 quadros com franja neutra ≥ 1500 px)
Object.assign(AMB, {
  noite158: { top: '#2a3c94', hor: '#6e8cd0', hs: '#c4cef0', hg: '#3a3a50', hi: 1.3, kc: '#b0bfe8', ki: 0.9, luz: '#e2e8f8', fog: '#4a5480', nuv: '#6a74a0' },   // a NOITE (mais funda que a noiteL de 099: o azul-escuro, a mesma família do céu da tarde e da manhã)
  aurora158: { top: '#3a6cc8', hor: '#a4c6ee', hs: '#ffe8d0', hg: '#5a6a44', hi: 1.2, kc: '#ffdcb8', ki: 1.0, luz: '#fff0dc', fog: '#c4d49c', nuv: '#fff2e0' },
  manha158: { top: '#3a7ad8', hor: '#c0daf4', hs: '#fff4e6', hg: '#6a7a50', hi: 1.4, kc: '#fff0d8', ki: 1.15, luz: '#fff6ea', fog: '#c4d49c', nuv: '#ffffff' },
});
AMB.tarde = { ...AMB.tarde, fog: '#c4d49c' };   // [v161 · franja] a mesma névoa verde-clara na TARDE (01–05): a azul-acinzentada deixava no 04 uma faixa cinza de 1268 px colada ao céu (abaixo do limite de 1500, mas o mesmo defeito)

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
  // [158] as marcas próprias voltam ao estado de base em TODO quadro (regra 198)
  _nome158 = null; _traidor158 = null; _ora158 = null; _segue158 = null; _doze158 = null; _maoVerbo158 = null;
  POOLS.b.forEach(m => { m.userData.estrela158 = false; });
  // [v161] o cenário escondido por estar ALÉM da cúpula do céu (abaixo, no fim do quadro) volta a aparecer em TODO quadro (regra 198: nada herdado do quadro anterior)
  scene.children.forEach(o => { if (o.userData.longe158) { o.visible = true; o.userData.longe158 = false; } });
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
  // ——— [158] ajudantes do quadro (só câmera, adereços e poses já aprovadas: nenhum recurso novo de desenho, regra 191) ———
  // [v161 r1 · regra 2 / aviso 21/12] o PASSO com RAMPA: a amplitude da passada (e o balanço, e a inclinação de quem sobe) sai de ZERO no começo do trecho e volta a ZERO no
  //   fim (rampa suave de min(0,25 s, metade do trecho)): o corpo nunca troca de pose num quadro (antes, passo() valia só enquanto 'anda' era verdadeiro e a perna pulava
  //   de ±26 px para 0 no último quadro e de 0 para sin(t·f) no primeiro). sin(walk) = e·sin(t·f + ph): a perna desenhada (toon2: sin(walk)·26) escala exatamente por e
  const rampaPasso = (t, a, b) => { const r = Math.min(0.25, (b - a) / 2); return t <= a || t >= b ? 0 : ease(t, a, a + r) * (1 - ease(t, b - r, b)); };
  const passoR = (t, a, b, f = 6.5, ph = 0, lean = 0) => { if (t <= a || t >= b) return {}; const e = rampaPasso(t, a, b), s = Math.sin(t * f + ph);
    return { walk: Math.asin(clamp(e * s, -1, 1)), bob: -e * Math.abs(s) * 0.012, ...(lean ? { lean: lean * e } : {}) }; };
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');          // fala séria (129/133/137/139/148/150/159)
  const umB = (P, k, sd) => { const A = vai(P, k), n = sd < 0 ? ['armL', 'bendL'] : ['armR', 'bendR']; return { [n[0]]: A[n[0]], [n[1]]: A[n[1]], ...(k > 0.85 && P.concha ? { concha: P.concha } : {}) }; };
  const oraK = k => ({ ...gesto(ORA148, k), ...(k > 0.15 ? { ora: true } : {}) });   // as mãos POSTAS (ORA148: abaixo da ponta da barba, W13 também nos planos abertos)
  const acenoC = (t0, a = 7, d = 0.45) => (t > t0 && t < t0 + d ? a * Math.sin(Math.PI * (t - t0) / d) : 0);
  const acenos = (a, b, n = 2, amp = 7) => { let s = 0; for (let i = 0; i < n; i++) s += acenoC(a + i * (b - a) / n, amp, (b - a) / n); return s; };
  const cm = (al, a, b, y0, y1, d0, d1, dy = 0.1, fov = 36) => camMove(t, a, b, pos(al, y0, d0, dy), pos(al, y1, d1, dy), al, al, fov);
  const um = (k, P, p = {}) => P_(k, P[0], P[1], { e: 'serenoN', look: 0, ...SOLTO_O, ...p });
  const umM = (k, P, p = {}) => P_(k, P[0], P[1], { e: 'serenoN', look: 0, ...SOLTO_O, ...p }, yM(P[0], P[1]));   // no MORRO: os pés na superfície
  const alM = (x, z, h = 1.0) => [x, yM(x, z) + h, z];
  // o ENQUADRAMENTO pelo que tem de caber (a câmera FIXA do plano, função só das posições: regra 198): P = os pés [x, z] de quem entra no quadro, em TODAS as posições do
  //   plano (começo e fim de quem anda); a câmera olha do yaw dado, na altura dy, e se afasta até o mais largo ficar a |x| ≤ m na tela (o corpo ±0,36 m e a cabeça a 1,8 m)
  const enq = (P, yaw, dy, m = 0.82, h = 0.95, chao = yM) => { const a = yaw * Math.PI / 180, R = [Math.cos(a), -Math.sin(a)], u = ([x, z]) => x * R[0] + z * R[1];
    const us = P.map(u), uc = (Math.min(...us) + Math.max(...us)) / 2, cx = P.reduce((s, p) => s + p[0], 0) / P.length, cz = P.reduce((s, p) => s + p[1], 0) / P.length, du = uc - u([cx, cz]);
    const al = [cx + du * R[0], chao(cx, cz) + h, cz + du * R[1]];
    const larg = d => { camAt(pos(al, yaw, d, dy), al, 36, false); let mx = 0; for (const [x, z] of P) for (const s of [-0.45, 0.45]) for (const y of [0, 1.8]) { const q = proj(x + s * R[0], chao(x, z) + y, z + s * R[1]); mx = Math.max(mx, Math.abs(q[0])); } return mx; };
    let lo = 2, hi = 30; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (larg(md) > m) lo = md; else hi = md; }
    camAt(pos(al, yaw, hi, dy), al, 36); return hi; };
  const chaoE = () => 0;   // a planície (chão em y 0)
  const fora = () => { amb('tarde'); semNevoa(); };
  const ceuA = (a, b, k) => { amb(a, b, k); semNevoa(); _L158 = L; };
  const DIA = () => ceuA('aurora158');   // a luz do começo da manhã (08–27)
  // a fila dos doze no MORRO (cada um no seu lugar, olhando para Jesus à direita)
  const filaM = (ks, p = {}, base = {}) => { for (const k of ks) umM(k, FILA_8[k], { look: 0.35, cabeca: 2, ...base, ...(p[k] || {}) }); };
  const ja = (ks, p = {}) => { for (const k of ks) umM(k, [FILA_8[k][0], FILA_8[k][1] + PASSO_Z_8], { look: 0.45, cabeca: 2, e: 'alegre', ...p }); };   // os já chamados (um passo à frente)
  // o PASSO À FRENTE de quem ouve o próprio nome (o de 159): 0,32 m para a câmera em 0,5 s, o sorriso depois do nome, o olhar para Jesus (à direita)
  const chamado = k => { const t0 = NOME_8[k] + 0.05, kk = clamp((t - t0) / PASSO_D_8), anda = t > t0 && t < t0 + PASSO_D_8, P = FILA_8[k];
    umM(k, [P[0], P[1] + PASSO_Z_8 * kk], { e: t < t0 + 0.2 ? 'serenoN' : 'alegre', look: lerp(0.15, 0.45, kk), cabeca: lerp(0, 2, kk), ...passoR(t, t0, t0 + PASSO_D_8, 6.5) }); };
  // as ESTRELAS só de BRILHO (pontos de luz macios, sem a esfera: a esfera branca com o brilho somado por cima satura e deixa um degrau de 130 na borda dela, regra 140);
  //   presas ao céu da câmera (as posições de 087/091 trocadas por pontos no ALTO, longe da cabeça e do morro)
  const estrelas158 = (t0, dt, n = 7) => { NUVENS.forEach(g => g.visible = false); ESTR_158.forEach((p, i) => { const k = ease(t, t0 + i * dt, t0 + i * dt + 0.35); if (i >= n || k <= 0.01) return;
    const d = V3(p[0], p[1], 0.5).unproject(cam).sub(cam.position).normalize(), G = cam.position.clone().addScaledVector(d, 88), m = glowT('b', G.x, G.y, G.z, 2.6 * k, 0.85 * k); if (m) m.userData.estrela158 = true; }); };
  const ESTR_158 = [[-0.7, 0.86], [0.62, 0.8], [-0.45, 0.66], [0.76, 0.6], [-0.82, 0.62], [0.12, 0.9], [0.42, 0.72]];   // as estrelas no ALTO do céu, longe da cabeça e do morro (regra 140)

  if (t < 3.90) {
    // ——— 01 · "jesus tá com uma galera enorme seguindo ele, tudo acontecendo,": a PLANÍCIE no fim da tarde, o monte ao fundo; JESUS anda para a direita e a GALERA vem atrás
    //      em duas fileiras, no mesmo passo (câmera FIXA: o "seguir" se lê na tela, regra 149) ———
    _cena = '01 galera'; _foco = ['jesus']; _alt = 0.25; _fora = true;
    fora(); camAt(...CAM01_8);   // [v161 r1] a câmera fixa da galera ENORME (p_pos158)
    const k = clamp((t - ANDA01_8[0]) / (ANDA01_8[1] - ANDA01_8[0])), x = lerp(JP0_8[0], JP1_8[0], k), anda = t > ANDA01_8[0] && t < ANDA01_8[1];
    um('jesus', [x, JP0_8[1]], { look: 0.3, cabeca: 2, ...passoR(t, ...ANDA01_8, 6.5) });
    MUITOS.forEach((g, i) => um(g, [x + GAL_8[g][0], JP0_8[1] + GAL_8[g][1]], { look: 0.35, cabeca: 2, e: i % 2 ? 'alegre' : 'serenoN', ...passoR(t, ...ANDA01_8, 6.5, 0.37 * (i + 1) * 6.5) }));
    _segue158 = true;
    _grupo = { nome: 'a galera', ks: [...MUITOS], n: MUITOS.length, cabecas: true };
  } else if (t < 5.17) {
    // ——— 02 · "e aí ele some": de outro ângulo, a galera PARA e Jesus segue SOZINHO para a direita, afastando-se dela 1/3 da largura (câmera fixa, regra 38) ———
    _cena = '02 some'; _foco = ['jesus']; _alt = 0.25; _fora = true;
    fora(); enq([JP1_8, JP2_8, [JP1_8[0] + GAL_8.homem[0], JP1_8[1] + GAL_8.homem[1]]], -44, 1.2, 0.86, 0.9, chaoE);
    const k = clamp((t - SOME02_8[0]) / (SOME02_8[1] - SOME02_8[0])), x = lerp(JP1_8[0], JP2_8[0], k), anda = t > SOME02_8[0] && t < SOME02_8[1];
    um('jesus', [x, JP0_8[1]], { look: 0.3, cabeca: 2, ...passoR(t, ...SOME02_8, 7.5) });
    MUITOS.forEach((g, i) => um(g, [JP1_8[0] + GAL_8[g][0], JP0_8[1] + GAL_8[g][1]], { look: 0.45, cabeca: 2, e: i % 2 ? 'alegre' : 'serenoN' }));
    _partida = { jesus: proj(x, 1.0, JP0_8[1])[0] }; _segue158 = true;
    _grupo = { nome: 'a galera', ks: ['homem'], n: 1, cabecas: true };   // (de 3/4 pela esquerda: o homem logo atrás; a vizinha e o fundo ficam INTEIROS fora do quadro, à esquerda)
  } else if (t < 7.00) {
    // ——— 03 · "e sobe um monte pra orar,": a ENCOSTA do morro vista de lado; Jesus SOBE andando, o chão subindo para a direita (câmera fixa) ———
    _cena = '03 sobe'; _foco = ['jesus']; _alt = 0.25; _fora = true;
    fora(); { const al = [GX, -0.25, 3.15]; camAt([al[0] + 9.9, al[1] + 0.55, al[2]], al, 36); }
    const k = clamp((t - SOBE03_8[0]) / (SOBE03_8[1] - SOBE03_8[0])), z = lerp(4.4, 2.05, k), anda = t > SOBE03_8[0] && t < SOBE03_8[1];
    P_('jesus', GX, z, { e: 'serenoN', look: 0.3, cabeca: 2, ...SOLTO_O, ...passoR(t, ...SOBE03_8, 6.5, 0, 4) }, yM(GX, z));
    _partida = { jesus: proj(GX, yM(GX, z) + 1.0, z)[0] };
  } else if (t < 9.63) {
    // ——— 04 · "tipo pra pensar sério no próximo passo.": no alto, de perto: as MÃOS se juntam (orar), os olhos FECHAM e a cabeça baixa (pensar sério) ———
    _cena = '04 orar'; _foco = ['jesus']; _alt = 0.40; _fora = true; _ora = true;
    fora(); cm(alM(JM_8[0], JM_8[1], 1.15), 7.00, 9.63, 10, 6, 5.2, 5.0, -0.1);
    const ko = ease(t, ...ORA04_8), kb = ease(t, ...BAIXA04_8);
    umM('jesus', JM_8, { e: t < FECHA04_8 ? 'serenoN' : 'sereno', look: 0, queixo: 0.12 * kb, ...oraK(ko) });
  } else if (t < 11.71) {
    // ——— 05 · "ele passa a noite inteira nisso,": o alto do morro de longe; o céu ESCURECE (o azul da tarde até o azul da noite: regra 23) e as ESTRELAS se acendem;
    //      Jesus de pé, as mãos postas, os olhos fechados ———
    _cena = '05 noite'; _foco = ['jesus']; _alt = 0.25; _fora = true; _ora = true;
    ceuA('tarde', 'noite158', ease(t, ...NOITE05_8)); cm(alM(JM_8[0] - 0.3, JM_8[1], 1.0), 9.63, 11.71, -14, -11, 8.6, 8.3, 0.5);
    umM('jesus', JM_8, { e: 'sereno', look: 0, queixo: 0.12, ...ORA148 });
    estrelas158(ESTR05_8, 0.14);
  } else if (t < 13.86) {
    // ——— 06 · "silêncio, intensidade,": de perto, à noite: o rosto baixo e quieto, as mãos postas (o céu de estrelas atrás) ———
    _cena = '06 silencio'; _foco = ['jesus']; _alt = 0.40; _fora = true; _ora = true;
    ceuA('noite158'); cm(alM(JM_8[0], JM_8[1], 1.15), 11.71, 13.86, 8, 5, 5.0, 4.8, 0.0);
    umM('jesus', JM_8, { e: 'sereno', look: 0, queixo: 0.12, ...oraK(1 - ease(t, ...SOLTA06_8)) });
    estrelas158(ESTR06_8 - 2, 0.0);
  } else if (t < 15.23) {
    // ——— 07 · "e quando amanhece": de longe, do outro lado: o céu CLAREIA (o azul da noite → o azul da manhã, as estrelas se apagam: nenhum sol); os olhos abrem e o
    //      rosto se ergue ———
    _cena = '07 amanhece'; _foco = ['jesus']; _alt = 0.25; _fora = true; _ora = t < ABRE07_8;
    ceuA('noite158', 'aurora158', ease(t, ...DIA07_8));
    cm(alM(JM_8[0] + 0.2, JM_8[1], 1.0), 13.86, 15.23, 16, 13, 7.9, 7.7, 0.5);
    const ke = ease(t, ...ERGUE07_8);
    umM('jesus', JM_8, { e: t < ABRE07_8 ? 'sereno' : 'serenoN', look: 0, queixo: 0.12 * (1 - ke), ergue: 0.1 * ke });
    if (t < DIA07_8[0] + 0.45) estrelas158(ESTR06_8 - 4, 0.0, Math.round(7 * (1 - clamp((t - DIA07_8[0]) / 0.45))));
  } else if (t < 17.19) {
    // ——— 08 · "ele chama os discípulos pra perto": a manhã; Jesus (à direita) abre a palma CHAMANDO e os três primeiros CHEGAM subindo de trás do alto, para perto dele ———
    _cena = '08 chama'; _foco = ['jesus', 'pedro', 'andre']; _alt = 0.25; _fora = true;
    DIA(); enq([JM_8, ...['pedro', 'andre'].flatMap(q => [[ESPERA_8[q][0], ESPERA_8[q][1] - 0.7], ESPERA_8[q]])], YAW_8.c08, 0.45, 0.88);
    const kc = ease(t, ...CHAMA08_8) * (1 - ease(t, 16.75, 17.1)), k = clamp((t - CHEGA08_8[0]) / (CHEGA08_8[1] - CHEGA08_8[0])), anda = t > CHEGA08_8[0] && t < CHEGA08_8[1];
    umM('jesus', JM_8, { look: lerp(0, -0.55, ease(t, ...VIRA08_8)), cabeca: -3, ...umB(FALA_PE150, kc, -1) });
    VEM3_8.forEach((q, i) => umM(q, [ESPERA_8[q][0], ESPERA_8[q][1] - 0.7 * (1 - k)], { look: 0.4, cabeca: 2, ...passoR(t, ...CHEGA08_8, 6.5, 0.3 * i * 6.5) }));
    if (t >= CHAMA08_8[1] && t < 16.75) _tu150 = { k: 'jesus', alvo: 'pedro', sd: -1, desde: CHAMA08_8[1] };
    _vira150 = { k: 'jesus', a: VIRA08_8[0], b: VIRA08_8[1] + 0.3, dir: -1 };   // (o rosto VIRA para os discípulos dentro do plano: regra 131)
    _grupo = { nome: 'os discípulos', ks: ['pedro', 'andre'], n: 2, cabecas: true };   // (Tiago chega também, inteiro fora do quadro à esquerda)
  } else if (t < 20.30) {
    // ——— 09 · "e fica todo mundo tipo 'pera… agora vai?'": os três de perto, PERPLEXOS: se entreolham e depois olham para Jesus (à direita) ———
    _cena = '09 pera'; _foco = [...VEM3_8]; _alt = 0.25; _fora = true;
    DIA(); enq(VEM3_8.map(q => ESPERA_8[q]), YAW_8.c09, 0.2, 0.9);
    const k1 = ease(t, ...OLHA09_8[0]), k2 = ease(t, ...OLHA09_8[1]);
    const P = { pedro: { look: lerp(lerp(0.4, -0.5, k1), 0.5, k2), cabeca: lerp(lerp(2, -2, k1), 3, k2) }, andre: { look: lerp(lerp(0.4, 0.5, k1), 0.5, k2) }, tiago: { look: lerp(lerp(0.4, 0.55, k1), 0.5, k2), cabeca: 3 } };
    VEM3_8.forEach(q => umM(q, ESPERA_8[q], { look: 0.4, cabeca: 2, e: t < 17.35 ? 'serenoN' : 'perplexo', ...P[q] }));
    _grupo = { nome: 'todo mundo', ks: [...VEM3_8], n: 3, cabecas: true };
  } else if (t < T10B_8) {
    // ——— 10 · "do nada ele começa a": Jesus de perto: o OLHAR corre a fila (à esquerda); as mãos ainda soltas (a palma abre no 10b, em "escolher") ———
    _cena = '10 nada'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    DIA(); cm(alM(JM_8[0], JM_8[1], 1.1), 20.30, 23.01, 12, 9, 5.6, 5.4, 0.05);   // (o mesmo movimento de antes, só que o plano termina em T10B_8)
    const ko = ease(t, ...OLHA10_8);
    umM('jesus', JM_8, { look: lerp(-0.25, -0.6, ko), cabeca: lerp(-1, -3, ko), e: t < 21.4 ? 'serenoN' : fN(21.40, 22.85) });
  } else if (t < T11_8) {
    // ——— 10b · "escolher doze,": [v161 r2 · regras 134/179] JESUS e os DOZE no MESMO quadro: a câmera atrás e à direita de Jesus, no alto; Jesus grande à direita, olhando
    //      para eles, abre a palma PARA ELES em "escolher"; os três que chegaram primeiro (perplexos, olhando para ele) e os nove da fila morro abaixo, cada cabeça separada
    //      e contável em "doze" (DZ ligada no plano inteiro); a palma desce antes do corte para o close do 11 ———
    _cena = '10b escolher'; _foco = ['jesus']; _alt = 0.25; _fora = true;
    DIA(); camAt(...CAM10B_8);
    const kp = ease(t, ...PALMA10_8) * (1 - ease(t, ...FECHA10_8));
    umM('jesus', JM_8, { look: -0.6, cabeca: -3, ergue: 0.25 * kp, e: fN(21.40, 22.85), ...escolhe10_8(kp) });   // [r4] o rosto SOBE junto com a palma (o grupo está acima, à esquerda); a palma vai por FORA (escolhe10_8)   // [r3] a palma ERGUIDA na diagonal para o grupo (longe de todos: MV) e o rosto sobe junto
    _maoVerbo158 = { k: 'jesus', sd: -1, ...(kp > 0.85 ? { grupo: [...DOZE] } : {}) };   // [r4] com a palma aberta, o antebraço aponta para o meio dos doze (MV, regra 173)
    if (kp > 0.85) _apontaLonge = { k: 'jesus', sd: -1, dir: -1 };   // [r4] a AL de 139 (regra 173): o cotovelo abaixo do ombro, ombro → mão ≤ 30° da horizontal, a mão ≥ 5% da borda, a palma aberta
    VEM3_8.forEach(q => umM(q, ESPERA10B_8[q], { look: 0.5, cabeca: 3, e: 'perplexo' }));
    for (const [k, P] of Object.entries(NOVE10_8)) umM(k, P, { look: 0.45, cabeca: 2, e: 'serenoN' });
    _doze158 = { ks: [...DOZE] };
    _grupo = { nome: 'os doze', ks: [...DOZE], n: 12, cabecas: true };
  } else if (t < 24.42) {
    // ——— 11 · "e manda algo tipo:": Jesus mais de perto, FALANDO, sério e sereno ———
    _cena = '11 manda'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    DIA(); cm(alM(JM_8[0], JM_8[1], 1.25), T11_8, 24.42, -6, -8, 4.0, 3.9, 0.0);   // [v161 r3] de novo centrado: no lugar de ESPERA novo Pedro já fica INTEIRO fora (c3/ferr/visall.mjs)
    umM('jesus', JM_8, { look: -0.6, cabeca: -3, e: fN(23.15, 24.30) });
  } else if (t < 27.26) {
    // ——— 12 · "'vem comigo… vocês vão ser apóstolos',": Jesus FALA com a palma para eles ("vocês": regra 58) e os três dão UM PASSO para ele ———
    _cena = '12 vem'; _foco = ['jesus', 'pedro', 'andre']; _alt = 0.25; _fora = true;
    DIA(); enq([JM_8, ...['pedro', 'andre'].flatMap(q => [ESPERA10B_8[q], FILA_8[q]])], YAW_8.c12, CAM_R4_8.c12dy, CAM_R4_8.c12);   // [r4] margem 0,88 → 0,94; de ESPERA10B
    const kp = ease(t, ...VEM12_8) * (1 - ease(t, 26.75, 27.2));   // [v161 r2] cada um do lugar de ESPERA ao lugar na FILA no seu tempo (PASSO12_8: 0,55–0,72 m/s)
    umM('jesus', JM_8, { look: -0.6, cabeca: -3, e: t < 24.48 ? 'serenoN' : fN(24.48, 27.10), ...umB(FALA_PE150, kp, -1) });
    VEM3_8.forEach(q => { const [a, b] = PASSO12_8[q], kk = clamp((t - a) / (b - a)); umM(q, [lerp(ESPERA10B_8[q][0], FILA_8[q][0], kk), lerp(ESPERA10B_8[q][1], FILA_8[q][1], kk)], { look: 0.5, cabeca: 3, e: 'perplexo', ...passoR(t, a, b, 6.5) }); });
    if (t >= VEM12_8[1] && t < 26.75) _tu150 = { k: 'jesus', alvo: 'pedro', sd: -1, desde: VEM12_8[1] };
    _grupo = { nome: 'vocês', ks: ['pedro', 'andre'], n: 2, cabecas: true };
  } else if (t < 29.84) {
    // ——— 13 · "como quem tá oficializando uma missão mesmo.": os três de perto ACEITAM: o rosto se abre, se ergue e a cabeça ASSENTE ———
    _cena = '13 missao'; _foco = [...VEM3_8]; _alt = 0.25; _fora = true;
    DIA(); enq(VEM3_8.map(q => FILA_8[q]), CAM_R4_8.c13[0], 0.2, CAM_R4_8.c13[1]);   // [r4] (10°, 0,9) → (8°, 0,96): Jesus (a 1 m de Pedro) INTEIRO fora
    const ka = acenos(...ACENO13_8, 2, 7), ke = ease(t, ...PEITO13_8);
    VEM3_8.forEach(q => umM(q, FILA_8[q], { look: 0.5, cabeca: 3, e: t < 27.75 ? 'perplexo' : 'alegre', aceno: ka, ergue: 0.1 * ke }));
    _grupo = { nome: 'os três', ks: [...VEM3_8], n: 3, cabecas: true };
  } else if (t < 32.32) {
    // ——— 14 · "aí ele olha pra simão e já solta:": Jesus e SIMÃO; Jesus VIRA a cabeça e as pupilas para ele (regra 131) ———
    _cena = '14 olha'; _foco = ['jesus', 'pedro']; _alt = 0.30; _fora = true;
    const PS = FILA_8.pedro;
    DIA(); enq([JM_8, PS], CAM_R4_8.c14[0], 0.1, CAM_R4_8.c14[1]);   // [r4] (−9°, 0,64) → (6°, 0,75)
    const ko = ease(t, ...OLHA14_8);
    umM('jesus', JM_8, { look: lerp(0.1, -0.6, ko), cabeca: lerp(1, -3, ko), e: t < 31.7 ? 'serenoN' : fN(31.70, 32.20) });
    umM('pedro', PS, { look: 0.5, cabeca: 3, e: 'alegre', ergue: 0.1 });
    _olha150 = { k: 'jesus', a: OLHA14_8[0], b: OLHA14_8[1] + 0.3, dir: -1 };
    _grupo = { nome: 'os dois', ks: ['jesus', 'pedro'], n: 2, cabecas: true };
  } else if (t < 34.11) {
    // ——— 15 · "'seu nome agora é pedro',": mais de perto; Jesus FALA com a palma para cima estendida para Simão ("você": regra 58) e Simão ouve, surpreso ———
    _cena = '15 pedro'; _foco = ['jesus', 'pedro']; _alt = 0.30; _fora = true;
    const PS = FILA_8.pedro;
    DIA(); enq([JM_8, PS], CAM_R4_8.c15[0], 0.05, CAM_R4_8.c15[1], 1.05);   // [r4] (3°, 0,8) → (−6°, 0,94)
    const kp = ease(t, ...PALMA15_8) * (1 - ease(t, 33.65, 34.05));
    umM('jesus', JM_8, { look: -0.6, cabeca: -3, e: fN(32.42, 33.95), ...umB(FALA_PE150, kp, -1) });
    umM('pedro', PS, { look: 0.5, cabeca: 3, e: t < 32.6 ? 'alegre' : 'perplexo', ergue: 0.1 * (1 - ease(t, 32.5, 33.0)) });
    if (t >= PALMA15_8[1] && t < 33.65) _tu150 = { k: 'jesus', alvo: 'pedro', sd: -1, desde: PALMA15_8[1] };
    _grupo = { nome: 'os dois', ks: ['jesus', 'pedro'], n: 2, cabecas: true };
  } else if (t < 35.36) {
    // ——— 16 · "e o clima muda,": Pedro de perto: o rosto passa do espanto a um sorriso aberto e se ERGUE ———
    _cena = '16 clima'; _foco = ['pedro']; _alt = 0.40; _fora = true;
    const PS = FILA_8.pedro;
    DIA(); cm(alM(PS[0], PS[1], 1.2), 34.11, 35.36, -10, -12, ...CAM_R4_8.d16, 0.0);   // [r4] 4,4/4,3 m → 2,75/2,7 m
    const ke = ease(t, ...ERGUE16_8);
    umM('pedro', PS, { look: 0.5, cabeca: 3, e: t < MUDA16_8 ? 'perplexo' : 'alegre', ergue: 0.12 * ke });
  } else if (t < 39.13) {
    // ——— 17 · "porque parece que aquilo marca um papel diferente ali.": Pedro dá um passo À FRENTE da fila, ao lado de Jesus, e ASSENTE de rosto erguido; os outros olham para ele ———
    _cena = '17 papel'; _foco = ['jesus', 'pedro', 'andre']; _alt = 0.25; _fora = true;
    DIA(); enq([JM_8, FILA_8.pedro, PEDRO17_8, FILA_8.andre], CAM_R4_8.c17[0], 0.45, CAM_R4_8.c17[1]);   // [r4] (−2°, 0,88) → (−20°, 0,94)
    const kk = clamp((t - PASSO17_8[0]) / (PASSO17_8[1] - PASSO17_8[0])), anda = t > PASSO17_8[0] && t < PASSO17_8[1];
    umM('jesus', JM_8, { look: -0.5, cabeca: -2 });
    umM('pedro', [FILA_8.pedro[0], lerp(FILA_8.pedro[1], PEDRO17_8[1], kk)], { look: 0.45, cabeca: 2, e: 'alegre', ergue: 0.12, aceno: acenoC(PEITO17_8[0], 8, 0.5), ...passoR(t, ...PASSO17_8, 6.5) });
    filaM(['andre', 'tiago'], { andre: { look: lerp(0.4, 0.55, kk) }, tiago: { look: lerp(0.4, 0.6, kk) } }, { look: 0.45 });
    _grupo = { nome: 'os da fila', ks: ['pedro', 'andre'], n: 2, cabecas: true };
  } else if (t < 41.62) {
    // ——— 18 · "ele vai chamando um por um:": Jesus abre a palma para a fila e o olhar corre de um a outro ———
    _cena = '18 chamando'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    DIA(); cm(alM(JM_8[0], JM_8[1], 1.1), 39.13, 41.62, 16, 13, ...CAM_R4_8.d18, 0.05);   // [r4] 5,6/5,4 m → 2,75/2,65 m (Pedro, à frente da fila, INTEIRO fora)
    const kp = ease(t, ...CHAMA18_8), ko = ease(t, ...OLHA18_8);
    umM('jesus', JM_8, { look: lerp(-0.4, -0.65, ko), cabeca: lerp(-2, -4, ko), e: t < 39.75 ? 'serenoN' : fN(39.75, 41.40), ...umB(FALA_PE150, kp, -1) });
  } else if (t < 43.95) {
    // ——— 19 · "andré, tiago, joão,": os três na fila; cada um dá UM PASSO À FRENTE no próprio nome, sorri e olha para Jesus (à direita, fora do quadro) ———
    _cena = '19 andre'; _foco = ['andre', 'tiago', 'joaoAp']; _alt = 0.25; _fora = true;
    DIA(); enq([FILA_8.andre, [FILA_8.andre[0], FILA_8.andre[1] + PASSO_Z_8], FILA_8.tiago, [FILA_8.tiago[0], FILA_8.tiago[1] + PASSO_Z_8], FILA_8.joaoAp, [FILA_8.joaoAp[0], FILA_8.joaoAp[1] + PASSO_Z_8]], CAM_R4_8.c19[0], 0.25, CAM_R4_8.c19[1]);   // [r4] (0°, 0,88) → (12°, 0,94)
    for (const k of ['andre', 'tiago', 'joaoAp']) chamado(k);
    filaM(['filipe']);
    _nome158 = { ks: ['andre', 'tiago', 'joaoAp'] };
    _grupo = { nome: 'os chamados', ks: ['andre', 'tiago', 'joaoAp'], n: 3, cabecas: true };
  } else if (t < 46.68) {
    // ——— 20 · "filipe, bartolomeu, mateus," ———
    _cena = '20 filipe'; _foco = ['filipe', 'bart', 'mateus']; _alt = 0.25; _fora = true;
    DIA(); enq([FILA_8.filipe, [FILA_8.filipe[0], FILA_8.filipe[1] + PASSO_Z_8], FILA_8.bart, [FILA_8.bart[0], FILA_8.bart[1] + PASSO_Z_8], FILA_8.mateus, [FILA_8.mateus[0], FILA_8.mateus[1] + PASSO_Z_8]], 8, 0.25, 0.88);
    for (const k of ['filipe', 'bart', 'mateus']) chamado(k);
    ja(['joaoAp']); filaM(['tome']);
    _nome158 = { ks: ['filipe', 'bart', 'mateus'] };
    _grupo = { nome: 'os chamados', ks: ['filipe', 'bart', 'mateus'], n: 3, cabecas: true };
  } else if (t < 48.90) {
    // ——— 21 · "tomé, tiago filho de alfeu," ———
    _cena = '21 tome'; _foco = ['tome', 'tiagoA']; _alt = 0.35; _fora = true;
    DIA(); enq([FILA_8.tome, [FILA_8.tome[0], FILA_8.tome[1] + PASSO_Z_8], FILA_8.tiagoA, [FILA_8.tiagoA[0], FILA_8.tiagoA[1] + PASSO_Z_8]], -7, 0.15, 0.88);
    for (const k of ['tome', 'tiagoA']) chamado(k);
    ja(['mateus']); filaM(['simaoZ']);
    _nome158 = { ks: ['tome', 'tiagoA'] };
    _grupo = { nome: 'os chamados', ks: ['tome', 'tiagoA'], n: 2, cabecas: true };
  } else if (t < 52.06) {
    // ——— 22 · "simão zelote, judas filho de tiago…" ———
    _cena = '22 simao'; _foco = ['simaoZ', 'judasT']; _alt = 0.35; _fora = true;
    DIA(); enq([FILA_8.simaoZ, [FILA_8.simaoZ[0], FILA_8.simaoZ[1] + PASSO_Z_8], FILA_8.judasT, [FILA_8.judasT[0], FILA_8.judasT[1] + PASSO_Z_8]], 7, 0.15, 0.88);
    for (const k of ['simaoZ', 'judasT']) chamado(k);
    ja(['tiagoA']); filaM(['judasI']);
    _nome158 = { ks: ['simaoZ', 'judasT'] };
    _grupo = { nome: 'os chamados', ks: ['simaoZ', 'judasT'], n: 2, cabecas: true };
  } else if (t < 53.76) {
    // ——— 23 · "e judas iscariotes,": JUDAS é chamado COMO OS OUTROS: o passo à frente, o sorriso, o olhar para Jesus ———
    _cena = '23 judas'; _foco = ['judasI']; _alt = 0.35; _fora = true;
    DIA(); cm(alM(FILA_8.judasI[0], 0.6, 1.05), 52.06, 53.76, -5, -3, 5.6, 5.5, 0.1);
    chamado('judasI');
    ja(['judasT']);
    _nome158 = { ks: ['judasI'] };
  } else if (t < 56.52) {
    // ——— 24 · "que mais pra frente vai ser o traidor.": Judas de perto: o sorriso sai (olhos abertos, sobrancelha neutra) e o rosto BAIXA e DESVIA de Jesus — só isso:
    //      nada de sorriso torto, sombra, roupa escura ou pele mais escura (JD) ———
    _cena = '24 traidor'; _foco = ['judasI']; _alt = 0.40; _fora = true;
    const PJ = [FILA_8.judasI[0], FILA_8.judasI[1] + PASSO_Z_8];
    DIA(); cm(alM(PJ[0], PJ[1], 1.2), 53.76, 56.52, 8, 10, 4.4, 4.3, 0.0);
    const kb = ease(t, ...BAIXA24_8);
    umM('judasI', PJ, { e: t < SERIO24_8 ? 'alegre' : t < BAIXA24_8[0] + 0.25 ? 'serenoN' : 'sad', look: lerp(0.45, -0.45, kb), cabeca: lerp(2, -3, kb), queixo: 0.14 * kb });
    _traidor158 = { k: 'judasI', a: BAIXA24_8[0], b: BAIXA24_8[1] };
  } else if (t < 57.85) {
    // ——— 25 · "na hora é só isso:": Jesus de perto, sereno, ASSENTE ———
    _cena = '25 hora'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    DIA(); cm(alM(JM_8[0], JM_8[1], 1.2), 56.52, 57.85, -12, -10, ...CAM_R4_8.d25, 0.0);   // [r4] 4,4/4,3 m → 2,75/2,7 m
    umM('jesus', JM_8, { look: -0.4, cabeca: -2, aceno: acenoC(ACENO25_8[0], 8, ACENO25_8[1] - ACENO25_8[0]) });
  } else if (t < 60.13) {
    // ——— 26 · "doze nomes no meio de muitos,": [v161 r1] OS DOZE juntos, cada cabeça separada e contável (regras 134/179), em cinco fileiras na crista do morro, e a
    //      GALERA do começo atrás deles, menor, com o horizonte e o céu da manhã no alto (a câmera ao longo da crista: nada de parede de capim) ———
    _cena = '26 muitos'; _foco = ['filipe', 'mateus', 'tome']; _alt = 0.25; _fora = true;
    DIA(); { const [p, l] = cam26_8(); camAt(p, l, CAM26_8[2]); }
    for (const [k, d, s] of DOZE26_8) umM(k, pos26_8(d, s), { e: 'alegre', look: 0, cabeca: 0 });
    GAL26_8.forEach(([k, d, s], i) => umM(k, pos26_8(d, s), { e: i % 2 ? 'alegre' : 'serenoN', look: 0 }));
    _doze158 = { ks: [...DOZE] };
    _grupo = { nome: 'muitos', ks: GAL26_8.map(g => g[0]), n: GAL26_8.length, cabecas: true };
  } else if (t < 63.29) {
    // ——— 27 · "escolhidos depois de uma noite inteira de oração.": Jesus com dois dos escolhidos (Pedro à esquerda dele, como no 14–17); as MÃOS de Jesus se juntam como na noite ———
    _cena = '27 escolhidos'; _foco = ['joaoAp', 'pedro', 'jesus']; _alt = 0.30; _fora = true;
    DIA(); enq([JO27_8, PE27_8, JM_8], 4, 0.15, 0.88);
    umM('jesus', JM_8, { look: -0.2, cabeca: -1, e: 'serenoN', ...oraK(ease(t, ...ORA27_8) * (1 - ease(t, 62.8, 63.25))) });
    umM('pedro', PE27_8, { e: 'alegre', look: 0.45, cabeca: 2 }); umM('joaoAp', JO27_8, { e: 'alegre', look: 0.45, cabeca: 2 });
    _grupo = { nome: 'os escolhidos', ks: ['joaoAp', 'pedro'], n: 2, cabecas: true };
  } else if (t < 66.98) {
    // ——— 28 · "e fica aquela sensação de que um amanhecer": de longe e de outro lado; as mãos de Jesus descem e a luz da MANHÃ cresce (o céu clareia, sem sol) ———
    _cena = '28 amanhecer'; _foco = ['joaoAp', 'pedro', 'jesus']; _alt = 0.25; _fora = true;
    ceuA('aurora158', 'manha158', ease(t, ...DIA28_8)); enq([JO27_8, PE27_8, JM_8], -20, 1.5, 0.72);
    umM('jesus', JM_8, { look: -0.2, cabeca: -1, e: 'serenoN' });
    umM('pedro', PE27_8, { e: 'alegre', look: 0.45, cabeca: 2 }); umM('joaoAp', JO27_8, { e: 'alegre', look: 0.45, cabeca: 2 });
    _grupo = { nome: 'os escolhidos', ks: ['joaoAp', 'pedro'], n: 2, cabecas: true };
  } else if (t < 69.83) {
    // ——— 29 · "pode reorganizar a vida de todo mundo": Jesus e Pedro PARTEM juntos para a direita, no mesmo passo (câmera fixa: 1/3 da largura, regra 38); João (que
    //      estava com eles no 27–28) voltou para junto dos outros (lugar158: o lugar dele no 26, longe do quadro) ———
    _cena = '29 vida'; _foco = ['pedro', 'jesus']; _alt = 0.25; _fora = true;
    ceuA('manha158'); enq([PE27_8, JM_8, [PE27_8[0] + 1.5, PE27_8[1]], [JM_8[0] + 1.5, JM_8[1]]], 4, 0.4, 0.88);
    const k = clamp((t - ANDA29_8[0]) / (ANDA29_8[1] - ANDA29_8[0])), dx = lerp(0, 1.5, k), anda = t > ANDA29_8[0] && t < ANDA29_8[1];
    const P = { pedro: PE27_8, jesus: JM_8 };
    Object.keys(P).forEach((q, i) => umM(q, [P[q][0] + dx, P[q][1]], { e: q === 'jesus' ? 'serenoN' : 'alegre', look: 0.4, cabeca: 2, ...passoR(t, ...ANDA29_8, 6.5, 0.3 * i * 6.5) }));
    _partida = { jesus: proj(JM_8[0] + dx, 1.0, JM_8[1])[0] };
    _grupo = { nome: 'todo mundo', ks: ['pedro', 'jesus'], n: 2, cabecas: true };
  } else {
    // ——— 30 · "num instante.": Jesus e Pedro de perto; Jesus OLHA para Pedro, que sorri ———
    _cena = '30 instante'; _foco = ['pedro', 'jesus']; _alt = 0.35; _fora = true;
    const PJ2 = [JM_8[0] + 1.5, JM_8[1]], PP = [PE27_8[0] + 1.5, PE27_8[1]];
    ceuA('manha158'); enq([PJ2, PP], -5, 0.1, 0.8, 1.05);
    const ko = ease(t, ...OLHA30_8);
    const fimAberto = t > 71.6 ? { blink: false } : {};   // [v161 r1] nenhuma piscada no fim: o último quadro (congelado pelo render.sh até 72,07 s) fica de olhos ABERTOS
    umM('jesus', PJ2, { look: lerp(0.1, -0.55, ko), cabeca: lerp(1, -3, ko), ...fimAberto });
    umM('pedro', PP, { look: 0.5, cabeca: 3, e: 'alegre', ...fimAberto });
    _olha150 = { k: 'jesus', a: OLHA30_8[0], b: OLHA30_8[1] + 0.3, dir: -1 };
    _grupo = { nome: 'os dois', ks: ['jesus', 'pedro'], n: 2, cabecas: true };
  }
  // [v161] nada ALÉM da cúpula do céu (raio 600 m em volta da câmera): as caixas de chão de lugares a 800–1000 m (de outras histórias) passavam por cima do céu e viravam
  //   RETÂNGULOS chapados da cor da névoa no horizonte (o 03 "sobe" mostrava dois). Só some a peça INTEIRA fora da cúpula (centro − raio da esfera envolvente > 590 m),
  //   decidido pela câmera final deste quadro (a matriz de cada peça atualizada aqui: nada do quadro anterior, regra 198); nada dentro da cúpula muda
  { const C = cam.position, Sf = new THREE.Sphere();
    for (const o of scene.children) { if (o === ceu || !o.isMesh || !o.visible || !o.geometry) continue; if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
      o.updateMatrixWorld(); Sf.copy(o.geometry.boundingSphere).applyMatrix4(o.matrixWorld); if (C.distanceTo(Sf.center) - Sf.radius > 590) { o.visible = false; o.userData.longe158 = true; } } }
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
  auditoria099(res, vis); auditoria108(res, vis); auditoria118(res, vis); auditoria123(res, vis); auditoria128(res, vis); auditoria133(res, vis); auditoria137(res, vis); auditoria139(res, vis); auditoria148(res, vis); auditoria150(res, vis); auditoria159(res, vis); auditoria158(res, vis);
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
  for (const k of vk) { const po = _pose[k] || {}; if ((po.sd || 0) > 0.01) res.caixas.push(`${k} SENTADO (regra 196: lê em pé)`);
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
  if (_cena.startsWith('05 tesouro')) for (const [k] of vis) if (k !== 'rei') res.caixas.push(`TESOURO: a figura de ${k} no tesouro (nenhum ídolo ou "deus" com rosto)`);
}
// ═════════ [158] AUDIT própria (cada regra com um caso em testeQuebra158 que PRECISA falhar e um caso no LIMITE EXATO: regra 140) ═════════
//   JD JUDAS não é marcado pela pele: a luminância (lumHex, a unidade da P6/GR) da pele de Judas Iscariotes fica ≥ a MEDIANA dos doze (nunca no lado escuro do grupo) e
//      ele nunca é o mais escuro; em TODO quadro, o rosto dele nunca é da família do sorriso torto ('trama') nem da raiva (nada de "vilão" desenhado)
//   NM o NOME_8 chamado se VÊ: com _nome158, cada chamado fica no quadro; ANTES do nome (t < NOME_8 − 0,05) ainda na fila (passo ≤ NM_ANTES, 0,02 m) e DEPOIS do passo
//      (t ≥ NOME_8 + 0,05 + PASSO_D_8) à frente da fila ≥ NM_PASSO (0,25 m), olhando para o lado de Jesus (look ≥ AR_LOOK, 0,3) e com o rosto da família alegre
//   TR o "traidor" sem marca: com _traidor158, no fim da ação (t ≥ b) o rosto de Judas BAIXA (queixo ≥ TR_QUEIXO, 0,1) e DESVIA de Jesus (look ≤ −AR_LOOK); nenhuma luz
//      ou sombra presa a ele (peça de luz com dono/luzDe = judasI) e a cor do cartão é a de base (branca: a luz do quadro, nada tingido)
//   NT a NOITE e o AMANHECER no céu: no plano 05 a luminância do topo do céu no fim fica ≥ NT_DEG (10) ABAIXO da do começo e há ≥ 1 estrela acesa; no 07 o horizonte no
//      fim fica ≥ NT_DEG ACIMA do começo, nenhuma estrela acesa e nenhuma peça de luz REDONDA no céu (sol/disco: só o céu clareia)
//   SG "seguindo ele": no 01 TODA a galera anda NO MESMO PASSO de Jesus (o deslocamento no chão igual ao dele, ±SG_IGUAL = 5%) e os que vêm LOGO ATRÁS dele (a menos de
//      SG_PERTO = 5 m) se deslocam NA TELA ≥ SG_MIN (15% da largura) para o MESMO lado que ele (os do fundo, pela perspectiva, andam menos na tela); no 02 quem da galera
//      está na tela fica parado (≤ SG_PARA, 2%) e Jesus parte
//   PS [v161 r1 · regra 2, aviso de 21/12] o PASSO com rampa: entre dois quadros SEGUIDOS (1/30 s) do MESMO plano, a passada DESENHADA de cada cartão visível (26·sin(walk),
//      em px do cartão, a conta do toon2; 0 sem passo) não muda mais que PS_PASSO (9 px: a passada livre mais rápida desta história, f 7,5, muda ≤ 6,5 px por quadro; o
//      pulo de antes, ao ligar e desligar o passo(), chegava a 26 px num quadro), o balanço (bob·1000 px) não muda mais que PS_BOB (6 px) e a inclinação (lean) não muda
//      mais que PS_LEAN (1,5°/quadro): o corpo nunca troca de pose num quadro
//   DZ [v161 r1 · regras 134/179] os DOZE contáveis NA palavra: com _doze158 (o plano do "doze"), CADA um dos doze visível, a cabeça DESENHADA (cabecaTela) inteira no quadro,
//      a altura (pés → topo da cabeça) ≥ DZ_ALT (3% da altura do quadro), o contorno da cabeça a ≥ DZ_VAO (1% da largura) do contorno de cada um dos outros onze e o ROSTO
//      livre (o centro do rosto fora do corpo e da cabeça — u 120–480, do topo aos pés — de QUALQUER cartão mais perto da câmera)
//   MV [v161 r3 · regras 107/162, 31/185] a MÃO DO VERBO não toca ninguém: com _maoVerbo158 = {k, sd} (o 10b, "escolher": a palma de Jesus aberta para os doze), o antebraço
//      (cotovelo → mão, 5 pontos) e a palma ficam a ≥ MV_MIN (3% da largura) do contorno de QUALQUER outro cartão visível, na TELA (o quadrilátero do corpo desenhado
//      u 110–490, v 120–990 projetado — maior que o desenho: a conta é a favor da folga; a palma com raio de 70 u do cartão, o antebraço 42 u)
const MV_MIN = 0.03, MV_R = 70;
const mvPx = (k, u, v) => { const P = poseCartao(k, u, v), q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H]; };
const mvSeg = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy || 1e-9, s = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l)); return Math.hypot(p[0] - a[0] - s * dx, p[1] - a[1] - s * dy); };
const mvDentro = (p, Q) => { let c = false; for (let i = 0, j = 3; i < 4; j = i++) { const [xi, yi] = Q[i], [xj, yj] = Q[j]; if (((yi > p[1]) !== (yj > p[1])) && (p[0] < (xj - xi) * (p[1] - yi) / (yj - yi) + xi)) c = !c; } return c; };
const mvDist = (k, sd) => { const b = bracoPos(_pose[k].arms, sd), m = mvPx(k, ...b.mao), c = mvPx(k, ...b.cot), a0 = mvPx(k, 300, 500), a1 = mvPx(k, 300 + MV_R, 500), r = Math.hypot(a1[0] - a0[0], a1[1] - a0[1]); let mn = 1e9, quem = null;
  for (const o of Object.keys(cards)) { if (o === k || !cards[o].m.visible) continue; const Q = [[110, 120], [490, 120], [490, 990], [110, 990]].map(([u, v]) => mvPx(o, u, v));
    for (const s of [0, 0.25, 0.5, 0.75, 1]) { const p = [c[0] + (m[0] - c[0]) * s, c[1] + (m[1] - c[1]) * s], d = (mvDentro(p, Q) ? 0 : Math.min(...Q.map((q, i) => mvSeg(p, q, Q[(i + 1) % 4])))) - (s > 0.99 ? r : r * 0.6); if (d < mn) { mn = d; quem = o; } } }
  return { mn, quem }; };
//   MV (r4 · regras 199/3/188) também o PRÓPRIO contorno DESENHADO de quem faz o gesto: o cabelo comprido do toon2 por TRÁS da cabeça (fixo no cartão: 150,230 → 122,440 →
//      175,485 → 425,485 → 478,440 → 450,230 → 300,80, traço de 12), a CABEÇA (a superelipse 300,275 · 150 × 140, expoentes 1,85/2,3, traço de 12, com a barba dentro dela) e as
//      ORELHAS (152 e 448, 300 · 22 × 32, traço de 10), estas giradas e deslocadas como o toon2 as desenha (cabeça → queixo → nega → aceno, pivô 300,430): a palma (raio MV_R)
//      a ≥ MV_MIN da BORDA do traço, na TELA. (A W13 herdada mede uma elipse e só a ponta de cima da mão: deixou passar a palma a 1% do cabelo no r4.)
//   MV (r4 · regra 173) com _maoVerbo158.grupo (a palma aberta para os doze), o antebraço APONTA para eles: o ângulo entre cotovelo → mão e mão → o centro das cabeças
//      DESENHADAS (cabecaTela) dos doze, na tela, ≤ MV_ANG (a regra 173: > 30° de desvio = ERRO)
const MV_ANG = 30;
const _qb158 = (a, c, b, n = 16) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [(1 - t) ** 2 * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1]]; });
const MV_CABELO = [..._qb158([150, 230], [122, 440], [175, 485]), [425, 485], ..._qb158([425, 485], [478, 440], [450, 230]).slice(1), ..._qb158([450, 230], [300, 80], [150, 230]).slice(1, -1)];
const MV_CABECA = Array.from({ length: 64 }, (_, i) => { const a = i / 64 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), n = s < 0 ? 1.85 : 2.3; return [300 + 150 * Math.sign(c) * Math.abs(c) ** (2 / n), 275 + 140 * Math.sign(s) * Math.abs(s) ** (2 / n)]; });
const MV_ORELHA = cx => Array.from({ length: 24 }, (_, i) => { const a = i / 24 * Math.PI * 2; return [cx + 22 * Math.cos(a), 300 + 32 * Math.sin(a)]; });
const mvGira = (po, Q) => { const q = Math.min(1, po.queixo || 0), a = (po.cabeca || 0) * Math.PI / 180, sy = 1 - 0.06 * q;
  return Q.map(([u, v]) => { const x = u - 300, y = v - 430, X = x * Math.cos(a) - y * Math.sin(a), Y = (x * Math.sin(a) + y * Math.cos(a)) * sy; return [300 + X + (po.nega || 0), 430 + Y + 58 * q + (po.aceno || 0)]; }); };
const mvPoly = (p, Q) => { let c = false; for (let i = 0, j = Q.length - 1; i < Q.length; j = i++) { const [xi, yi] = Q[i], [xj, yj] = Q[j]; if (((yi > p[1]) !== (yj > p[1])) && (p[0] < (xj - xi) * (p[1] - yi) / (yj - yi) + xi)) c = !c; } return c ? 0 : Math.min(...Q.map((q, i) => mvSeg(p, q, Q[(i + 1) % Q.length]))); };
const mvCabelo = (k, sd) => { const D = ELENCO[k] || {}; if (D.estilo !== 'longo' || D.capuz || D.nemes) return 1e9; const po = _pose[k] || {}, b = bracoPos(po.arms, sd), m = mvPx(k, ...b.mao);
  const a0 = mvPx(k, 300, 500), uPx = d => { const a1 = mvPx(k, 300 + d, 500); return Math.hypot(a1[0] - a0[0], a1[1] - a0[1]); }, tela = Q => Q.map(([u, v]) => mvPx(k, u, v));
  return Math.min(mvPoly(m, tela(MV_CABELO)) - uPx(6), mvPoly(m, tela(mvGira(po, MV_CABECA))) - uPx(6), mvPoly(m, tela(mvGira(po, MV_ORELHA(152)))) - uPx(5), mvPoly(m, tela(mvGira(po, MV_ORELHA(448)))) - uPx(5)) - uPx(MV_R); };
const mvAponta = (k, sd, ks) => { const b = bracoPos(_pose[k].arms, sd), h = mvPx(k, ...b.mao), c = mvPx(k, ...b.cot), G = ks.filter(q => cards[q] && cards[q].m.visible).map(q => cabecaTela(q)).filter(e => e && e.q[2] < 1);
  if (!G.length) return null; const gx = G.reduce((s, e) => s + e.px[0], 0) / G.length, gy = G.reduce((s, e) => s + e.px[1], 0) / G.length;
  let d = Math.abs(Math.atan2(h[1] - c[1], h[0] - c[0]) - Math.atan2(gy - h[1], gx - h[0])) * 180 / Math.PI; if (d > 180) d = 360 - d; return d; };
//   TT [v161 r4 · regra 186] nada de "totem": nenhum PÉ de quem está ATRÁS (a base dos pés mais alta na tela) na faixa da cabeça DESENHADA (cabecaTela) de quem está na frente.
//      Os dois pés do toon2 (as elipses em u 255 + passada e 345 − passada, v 958): |x do pé − x do centro da cabeça| < TT_LAT·ax (meia largura da cabeça) E o pé entre TT_ACIMA·ay (r5: uma)
//      altura da cabeça) acima do topo da cabeça e o queixo = ERRO (em TODO quadro, TODOS os cartões visíveis, figurantes também)
//   LG [v161 r4 · regras 26/105/6] quem NÃO é desenhado num plano tem o LUGAR em que está NAQUELE plano (lugar158) INTEIRO fora do quadro: o cartão (u 60–540, v 129–975) posto
//      lá, numa grade de 5 × 6 pontos; qualquer ponto dentro = ERRO
let TT_ACIMA = 1.0, TT_LAT = 1.0;   // [r5 · 8º] ENDURECIDA: o pé de quem está atrás fica a ≥ 1,0·ay ACIMA do topo da cabeça da frente (uma meia-altura de cabeça inteira de ar entre o pé e o cabelo) OU a |dx| ≥ 1,0·ax do centro dela (antes 0,5·ay: a r5 mediu pés a 0,51–0,85·ay acima do cabelo na mesma coluna, que leem como pilha; 'let' só para a busca de lugares trabalhar com folga extra: a AUDIT final roda com estes valores)
const ttPes = k => { const st = Math.sin((_pose[k] || {}).walk || 0) * 26; return [255 + st, 345 - st].map(u => { const P = poseCartao(k, u, 958), q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; }); };
const ttBase = k => { const P = poseCartao(k, 300, 975), q = proj(P.x, P.y, P.z); return (1 - q[1]) / 2 * H; };
const LG_U = [60, 180, 300, 420, 540], LG_V = [129, 298, 467, 636, 805, 975];
const lgDentro = (k, L) => { const y = yM(L[0], L[1]), a = Math.atan2(cam.position.x - L[0], cam.position.z - L[1]), s = ESC[k] || 1; let n = 0;
  for (const u of LG_U) for (const v of LG_V) { const r = (u - 300) * 0.002 * s, q = proj(L[0] + r * Math.cos(a), y + (1000 - v) * 0.002 * s, L[1] - r * Math.sin(a)); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) n++; } return n; };
const PS_PASSO = 9, PS_BOB = 6, PS_LEAN = 1.5, DZ_ALT = 0.03, DZ_VAO = 0.01; const _ps158 = {};
const dzAlt = k => { const T = topoCartao(k), Pp = poseCartao(k, 300, 975), qt = proj(T.x, T.y, T.z), qp = proj(Pp.x, Pp.y, Pp.z); return (qt[1] - qp[1]) / 2; };
const dzVao = (A, Bc) => { const dx = Bc.px[0] - A.px[0], dy = Bc.px[1] - A.px[1], d = Math.hypot(dx, dy), rr = E => { const c = dx / Math.max(d, 1e-6), s = dy / Math.max(d, 1e-6); return 1 / Math.sqrt((c * c) / (E.ax * E.ax) + (s * s) / (E.ay * E.ay)); }; return d - rr(A) - rr(Bc); };
const JD_KS = DOZE, NM_ANTES = 0.02, NM_PASSO = 0.25, TR_QUEIXO = 0.1, NT_DEG = 10, SG_MIN = 0.15, SG_PARA = 0.02, SG_IGUAL = 0.05, SG_PERTO = 5;
const _nt158 = {}, _sg158 = {};
const lumCor = c => 255 * (0.299 * c.r + 0.587 * c.g + 0.114 * c.b);
function auditoria158(res, vis) {
  const visK = k => cards[k] && cards[k].m.visible;
  // (JD)
  { const v = JD_KS.map(k => lumHex(ELENCO[k].pele)).sort((a, b) => a - b), med = (v[5] + v[6]) / 2, j = lumHex(ELENCO.judasI.pele); res.judas158 = [+j.toFixed(2), +med.toFixed(2)];
    if (j < med) res.caixas.push(`JUDAS: a pele de judasI (${j.toFixed(2)}) abaixo da mediana dos doze (${med.toFixed(2)})`);
    if (j <= v[0]) res.caixas.push('JUDAS: judasI é o mais escuro dos doze');
    if (visK('judasI')) { const f = FAMILIA((_pose.judasI || {}).e || ''); if (f === 'trama' || f === 'raiva') res.caixas.push(`JUDAS com rosto de vilão ('${_pose.judasI.e}': família ${f})`); } }
  // (NM)
  if (_nome158) for (const k of _nome158.ks) { if (!visK(k)) { res.caixas.push(`NOME: ${k} fora do quadro no plano do nome`); continue; }
    const po = _pose[k] || {}, dz = cards[k].m.position.z - FILA_8[k][1], t0 = NOME_8[k] + 0.05;
    if (_t < t0 - 0.1 && dz > NM_ANTES) res.caixas.push(`NOME: ${k} já saiu da fila antes do nome (passo ${dz.toFixed(3)} > ${NM_ANTES})`);
    if (_t >= t0 + PASSO_D_8) { if (dz < NM_PASSO) res.caixas.push(`NOME: ${k} não dá o passo à frente (${dz.toFixed(4)} < ${NM_PASSO})`);
      if ((po.look || 0) < AR_LOOK) res.caixas.push(`NOME: ${k} não olha para Jesus (look ${(po.look || 0).toFixed(3)} < ${AR_LOOK})`);
      if (FAMILIA(po.e || '') !== 'alegre') res.caixas.push(`NOME: ${k} sem o sorriso de quem é chamado ('${po.e}')`); } }
  // (TR)
  if (_traidor158 && visK(_traidor158.k)) { const { k, b } = _traidor158, po = _pose[k] || {};
    for (const m of Object.values(POOLS).flat()) if (m.visible && m.material.opacity > 0.01 && (m.userData.dono === k || m.userData.luzDe === k)) { res.caixas.push(`TRAIDOR: luz/sombra presa a ${k}`); break; }
    if (cards[k].m.material.color.getHexString() !== new THREE.Color(L158()).getHexString()) res.caixas.push(`TRAIDOR: o cartão de ${k} tingido (#${cards[k].m.material.color.getHexString()})`);
    if (_t >= b) { if ((po.queixo || 0) < TR_QUEIXO) res.caixas.push(`TRAIDOR: o rosto de ${k} não baixa (queixo ${(po.queixo || 0).toFixed(4)} < ${TR_QUEIXO})`);
      if ((po.look || 0) > -AR_LOOK) res.caixas.push(`TRAIDOR: ${k} não desvia o olhar de Jesus (look ${(po.look || 0).toFixed(3)} > −${AR_LOOK})`); } }
  // (NT)
  if (_cena.startsWith('05 ') || _cena.startsWith('07 ')) { const z = _nt158[_cena] || (_nt158[_cena] = { ini: null }), top = lumCor(skyMat.uniforms.top.value), hor = lumCor(skyMat.uniforms.hor.value);
    const nEst = POOLS.b.filter(m => m.visible && m.material.opacity > 0.05 && m.userData.estrela158).length, A = CORTES158[_cena];
    if (_t <= A[0] + 0.02) z.ini = { top, hor };
    if (_t >= A[1] - 0.04 && z.ini) { res.ceu158 = [+z.ini.top.toFixed(1), +top.toFixed(1), +z.ini.hor.toFixed(1), +hor.toFixed(1), nEst];
      if (_cena.startsWith('05 ')) { if (z.ini.top - top < NT_DEG) res.caixas.push(`NOITE: o céu escurece só ${(z.ini.top - top).toFixed(2)} (< ${NT_DEG})`); if (nEst < 1) res.caixas.push('NOITE: nenhuma estrela acesa'); }
      else { if (hor - z.ini.hor < NT_DEG) res.caixas.push(`AMANHECE: o horizonte clareia só ${(hor - z.ini.hor).toFixed(2)} (< ${NT_DEG})`); if (nEst > 0) res.caixas.push(`AMANHECE: ${nEst} estrela(s) ainda acesa(s)`); } }
    if (_cena.startsWith('07 ')) for (const m of Object.values(POOLS).flat()) if (m.visible && m.material.opacity > 0.01 && !POOLS.p.includes(m) && !m.userData.estrela158) { res.caixas.push('AMANHECE: uma peça de luz REDONDA no céu (sol/disco)'); break; } }
  // (PS)
  //   (o AUDIT(t) chama a auditoria DUAS vezes no mesmo t: guarda-se o quadro ANTERIOR distinto — prev — e o atual — cur —, e compara-se sempre com o anterior)
  for (const k of Object.keys(cards)) { if (!visK(k) || !_pose[k]) { delete _ps158[k]; continue; } const po = _pose[k], s = 26 * Math.sin(po.walk || 0), b = (po.bob || 0) * 1000, l = po.lean || 0;
    const z = _ps158[k] || (_ps158[k] = {}); if (!z.cur || Math.abs(z.cur.t - _t) > 1e-6) { z.prev = z.cur; } z.cur = { t: _t, cena: _cena, s, b, l }; const A = z.prev;
    if (A && A.cena === _cena && Math.abs(_t - A.t - 1 / 30) < 2e-3) {
      if (Math.abs(s - A.s) > PS_PASSO) res.caixas.push(`PASSO SALTA: a passada de ${k} muda ${Math.abs(s - A.s).toFixed(2)} px num quadro (> ${PS_PASSO} px)`);
      if (Math.abs(b - A.b) > PS_BOB) res.caixas.push(`PASSO SALTA: o balanço de ${k} muda ${Math.abs(b - A.b).toFixed(2)} px num quadro (> ${PS_BOB} px)`);
      if (Math.abs(l - A.l) > PS_LEAN) res.caixas.push(`PASSO SALTA: a inclinação de ${k} muda ${Math.abs(l - A.l).toFixed(2)}° num quadro (> ${PS_LEAN}°)`); } }
  // (DZ)
  if (_doze158) { const E = {};
    for (const k of _doze158.ks) { if (!visK(k)) { res.caixas.push(`DOZE: ${k} fora do quadro na palavra`); continue; }
      const e = cabecaTela(k); if (!e || e.q[2] >= 1 || e.px[0] - e.ax < 0 || e.px[0] + e.ax > W || e.px[1] - e.ay < 0 || e.px[1] + e.ay > H) { res.caixas.push(`DOZE: a cabeça de ${k} cortada ou fora do quadro`); continue; }
      const a = dzAlt(k); if (a < DZ_ALT) res.caixas.push(`DOZE: ${k} pequeno demais para contar (${(a * 100).toFixed(4)}% < ${DZ_ALT * 100}% da altura)`);
      E[k] = e; }
    const Lk = Object.keys(E); res.doze158 = Lk.length;
    for (let i = 0; i < Lk.length; i++) for (let j = i + 1; j < Lk.length; j++) { const v = dzVao(E[Lk[i]], E[Lk[j]]); if (v < DZ_VAO * W) res.caixas.push(`DOZE: as cabeças de ${Lk[i]} e ${Lk[j]} não se separam (vão ${v.toFixed(2)} px < ${(DZ_VAO * W).toFixed(1)} px)`); }
    for (const k of Lk) { const F = rostoCartao(k), qf = proj(F.x, F.y, F.z), dk = cam.position.distanceTo(cards[k].m.position);
      for (const o of Object.keys(cards)) { if (o === k || !visK(o) || cam.position.distanceTo(cards[o].m.position) > dk - 0.05) continue;
        const a = poseCartao(o, 120, 150), b = poseCartao(o, 480, 975), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z);
        if (qf[0] > Math.min(qa[0], qb[0]) && qf[0] < Math.max(qa[0], qb[0]) && qf[1] > Math.min(qa[1], qb[1]) && qf[1] < Math.max(qa[1], qb[1])) { res.caixas.push(`DOZE: o rosto de ${k} coberto por ${o}`); break; } } } }
  // (TT)
  { const V = Object.keys(cards).filter(k => visK(k) && ELENCO[k]); const E = {}, F = {}, B = {}; for (const k of V) { E[k] = cabecaTela(k); F[k] = ttPes(k); B[k] = ttBase(k); }
    for (const a of V) { const A = E[a]; if (!A || A.q[2] >= 1) continue; const top = A.px[1] - A.ay;
      for (const b of V) { if (a === b || B[b] >= B[a]) continue;
        for (const [fx, fy, fz] of F[b]) { if (fz >= 1) continue; const dx = fx - A.px[0];
          if (Math.abs(dx) < A.ax * TT_LAT && fy >= top - TT_ACIMA * A.ay && fy <= A.px[1] + A.ay) { res.caixas.push(`TOTEM: o pé de ${b} sobre a cabeça de ${a} (|dx| ${Math.abs(dx).toFixed(1)} < ax ${A.ax.toFixed(1)}: dentro ${(A.ax - Math.abs(dx)).toFixed(1)} px; o pé ${(fy - (top - TT_ACIMA * A.ay)).toFixed(1)} px abaixo do limite de cima e ${(A.px[1] + A.ay - fy).toFixed(1)} px acima do queixo)`); break; } } } } }
  // (LG)
  if (_cena && _fora) for (const k of ['jesus', ...DOZE, ...MUITOS]) { if (visK(k)) continue; const L = (typeof LUGAR_TESTE158 !== 'undefined' && LUGAR_TESTE158 && LUGAR_TESTE158[k]) || lugar158(k, _cena, _t); if (!L) continue; const n = lgDentro(k, L); if (n) res.caixas.push(`LUGAR: ${k} não é desenhado, mas o lugar dele no plano (${(L[0] - GX).toFixed(2)}, ${L[1].toFixed(2)}) cai no quadro (${n}/${LG_U.length * LG_V.length} pontos)`); }
  // (MV)
  if (_maoVerbo158 && visK(_maoVerbo158.k) && _pose[_maoVerbo158.k]) { const { k, sd } = _maoVerbo158, { mn, quem } = mvDist(k, sd); res.maoVerbo158 = [+(mn / W * 100).toFixed(3), quem];
    if (mn < MV_MIN * W) res.caixas.push(`MÃO DO VERBO de ${k} encosta em ${quem} (${(mn / W * 100).toFixed(2)}% < ${MV_MIN * 100}% do contorno)`); 
    const mc = mvCabelo(k, sd); res.maoCabelo158 = +(mc / W * 100).toFixed(3); if (mc < MV_MIN * W) res.caixas.push(`MÃO DO VERBO de ${k} junto do PRÓPRIO cabelo/cabeça (${(mc / W * 100).toFixed(2)}% < ${MV_MIN * 100}% do contorno desenhado)`);
    if (_maoVerbo158.grupo) { const da = mvAponta(k, sd, _maoVerbo158.grupo); if (da !== null) { res.aponta158 = +da.toFixed(2); if (da > MV_ANG) res.caixas.push(`MÃO DO VERBO de ${k} não aponta para o grupo (antebraço a ${da.toFixed(2)}° do centro das cabeças > ${MV_ANG}°: regra 173)`); } } }
  // (SG)
  if (_cena.startsWith('01 ') || _cena.startsWith('02 ')) { const z = _sg158[_cena] || (_sg158[_cena] = { ini: null }), A = CORTES158[_cena];
    const xs = Object.fromEntries(['jesus', ...MUITOS].filter(visK).map(k => [k, SPx(cards[k].m.position)[0] / W]).filter(([, x]) => x >= 0 && x <= 1));   // (só quem está NA TELA)
    const ws = Object.fromEntries(['jesus', ...MUITOS].filter(visK).map(k => [k, cards[k].m.position.clone()]));
    if (_t <= A[0] + 0.02) z.ini = { xs, ws };
    if (_t >= A[1] - 0.04 && z.ini) { const dj = xs.jesus - z.ini.xs.jesus, wj = ws.jesus.distanceTo(z.ini.ws.jesus);
      for (const g of MUITOS) { if (_cena.startsWith('01 ')) { if (!(g in ws) || !(g in z.ini.ws)) { res.caixas.push(`SEGUE: ${g} fora da cena`); continue; } const wg = ws[g].distanceTo(z.ini.ws[g]);
          if (Math.abs(wg - wj) > SG_IGUAL * wj) res.caixas.push(`SEGUE: ${g} fora do passo de Jesus (${wg.toFixed(3)} m contra ${wj.toFixed(3)} m: > ${SG_IGUAL * 100}%)`);
          if (Math.hypot(GAL_8[g][0], GAL_8[g][1]) > SG_PERTO) continue; }
        if (!(g in xs) || !(g in z.ini.xs)) { if (_cena.startsWith('01 ')) res.caixas.push(`SEGUE: ${g} fora do quadro`); continue; } const d = xs[g] - z.ini.xs[g];
        if (_cena.startsWith('01 ') && (Math.sign(d) !== Math.sign(dj) || Math.abs(d) < SG_MIN)) res.caixas.push(`SEGUE: ${g} não segue Jesus na tela (${(d * 100).toFixed(2)}% < ${SG_MIN * 100}% para o lado dele)`);
        if (_cena.startsWith('02 ') && Math.abs(d) > SG_PARA) res.caixas.push(`SOME: ${g} anda junto (${(d * 100).toFixed(2)}% > ${SG_PARA * 100}%): só Jesus parte`); } } }
}
const CORTES158 = { '01 galera': [0, 3.90], '02 some': [3.90, 5.17], '05 noite': [9.63, 11.71], '07 amanhece': [13.86, 15.23] };
let _L158 = '#ffffff'; const L158 = () => _L158;

let LUGAR_TESTE158 = null;   // [v161 r4] o lugar de alguém trocado só num caso de teste (a AUDIT LG usa este no lugar do lugar158)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  LUGAR_TESTE158 = null;
  const Ps = _pose.judasI, Pr = _pose.judasI;   // [158] REMAPEADO: o corpo: JUDAS SOZINHO de perto no 24 (53,76–56,52; o corpo parado, o rosto baixa só em 55,6–56,2); o corte com a MESMA pessoa: 23 → 24 (Judas, 53,76)
  const PJ24 = [FILA_8.judasI[0], FILA_8.judasI[1] + PASSO_Z_8], yJ = yM(PJ24[0], PJ24[1]);   // [158] onde Judas está no 24 (o lugar do DJ da 159)
  // (gerais, herdados de 099/101/104/108)
  if (T === 'cortado' && em('24')) { cards.judasI.m.position.x -= 1.6; cards.judasI.m.updateMatrixWorld(); }
  if (T === 'citado' && em('23')) _foco = [];
  if (T === 'antebracoX' && em('24') && Ps) Object.assign(Ps.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('24') && Ps) Object.assign(Ps.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('24') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('23') && _pose.judasI && Math.abs(t - 53.0) < 0.05) _pose.judasI.blink = true;
  if (T === 'fala' && em('24')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('24')) { hemi.intensity *= 1 + 4 * ease(t, 55.26, 55.56); key.intensity *= 1 + 4 * ease(t, 55.26, 55.56); skyMat.uniforms.top.value.multiplyScalar(1 + 1.5 * ease(t, 55.26, 55.56)); skyMat.uniforms.hor.value.multiplyScalar(1 + 1.5 * ease(t, 55.26, 55.56)); }   // [150] + o CÉU (no close do 02 o céu é metade do quadro e as luzes não o tocam)
  if (T === 'brilhoCorte' && em('25')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2);
    for (const k in cards) if (cards[k].m.visible) cards[k].m.material.color.setScalar(0.2); }   // [r4 · 7º] o 25 virou close (Jesus enche o quadro): escurecer só a luz e o céu não muda mais o brilho; o cartão escurece junto
  if (T === 'cabecaFora' && em('24')) camAt([PJ24[0], yJ + 0.6, PJ24[1] + 2.2], [PJ24[0], yJ + 0.45, PJ24[1] - 1], 40, false);
  // um figurante posto SÓ para o teste: fatia na borda, cabeças encostadas, translúcido (no 11: o sábio sozinho)
  if (T === 'fatia' && em('24')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = cam.position.distanceTo(cards.judasI.m.position), hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect; P_teste('fiel', cards.judasI.m.position.x - Rt.x * (hw + 0.05), cards.judasI.m.position.z - Rt.z * (hw + 0.05)); }
  if (T === 'cabecas' && em('24')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), S = cards.judasI.m.position; P_teste('fiel', S.x - Rt.x * 0.45, S.z - Rt.z * 0.45 - 0.05); }
  if (T === 'translucido' && em('24')) { cards.judasI.m.material.transparent = true; cards.judasI.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('24') && t > 55.26) cards.judasI.m.material.color.set('#c0a080');
  // ——— os testes de CORTE no 08 → 09 (o sábio dos dois lados, 26,4 s) ———
  const AL9 = [PJ24[0], yJ + 1.2, PJ24[1]], CAM9_0 = () => pos(AL9, 8, 4.4, 0.0);   // [158] a câmera do INÍCIO do 24 (Judas de perto), Judas dos dois lados do corte 23 → 24 (53,76 s)
  if (T === 'tingeCorte' && em('24')) cards.judasI.m.material.color.set('#b09070');
  // o JUMP CUT 08 → 09: o 08 com a câmera do INÍCIO do 09 e o caso no LIMITE (14% de tamanho, mesmo lugar)
  if (T === 'jumpCut' && em('23')) camAt(CAM9_0(), AL9, 36, false);
  // (a câmera gira/aproxima EM VOLTA DO SÁBIO, para ele ficar no mesmo lugar da tela)
  const orbita = (ang, k, dd) => { const F = V3(PJ24[0], yJ + 0.9, PJ24[1]), rot = v => v.applyAxisAngle(V3(0, 1, 0), ang * Math.PI / 180), C = F.clone().add(rot(V3(...CAM9_0()).sub(F)).multiplyScalar(k)), L = F.clone().add(rot(V3(...AL9).sub(F)).multiplyScalar(k));
    camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); if (dd) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); C.addScaledVector(Rt, dd); L.addScaledVector(Rt, dd); camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); } };
  if (T === 'jumpCut14' && em('23')) orbita(0, 0.86, 0);
  // o JUMP CUT de MESMO ÂNGULO (regra 78): a câmera do início do 09 deslizada 0,18 m de lado no 08 (o deslocamento na tela entre 10% e 15%; o sábio do 09 está mais perto que o ancião da 133: com 0,26 m ele saía cortado), e o LIMITE: girada 14,9° (< 15°)
  if (T === 'jumpCutAngulo' && em('23')) orbita(0, 1, -0.2);   // [158] no close do 24 (d 4,4) 0,2 m dá 10–15% na tela
  if (T === 'jumpCutAnguloLimite' && em('23')) orbita(14.9, 1, -0.2);
  if (T === 'exprCorte' && em('24') && Pr && t < 54.16) Pr.e = 'sad';
  // os OLHOS que abrem no corte com a MESMA família (serenoSorri → alegre) e o OLHO DESENHADO de 129 ('calmo' → 'serenoN': mesma família "neutro", pálpebra diferente)
  if (T === 'olhosCorte' && Pr) { if (em('23')) Pr.e = 'serenoSorri'; if (em('24') && t < 54.16) Pr.e = 'alegre'; }
  if (T === 'olhoCorte' && em('23') && Pr) Pr.e = 'calmo';
  if (T === 'poseSalta' && Pr) { if (em('23') && t > 53.36) Object.assign(Pr.arms, ikRamo(-1, 200, 450, -1)); if (em('24') && t < 54.06) Object.assign(Pr.arms, { ...SOLTO_O }); }
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('24') && Ps && t > 55.26) Object.assign(Ps.arms, ikRamo(-1, 292, 440, -1));   // (o servo não tem barba: a mão no queixo)
  // W13 no LIMITE: as duas mãos (punhos) abaixo da barba, v achado por bissecção na MESMA medida da W13 (o contorno desenhado da cabeça com a barba) até a folga ficar em 2,99%
  if (T === 'maoBarbaAberto' && em('24') && Ps) { const D = ELENCO.judasI, top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178;
    const s0 = poseCartao('judasI', 300, 400), s1 = poseCartao('judasI', 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
    const folga = v => { const A = { ...Ps.arms, ...ikRamo(-1, 290, v, -1), ...ikRamo(1, 310, v, 1) }, dv = (Ps.aceno || 0) + 58 * Math.min(1, Ps.queixo || 0), cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
      return { A, d: Math.min(...[-1, 1].map(sd => { const [u, vv] = bracoPos(A, sd).mao; return (Math.hypot((u - 300) / ax, (vv - 19 - cv) / ay) - 1) * Math.min(ax, ay) * esc / W; })) }; };
    let lo = 455, hi = 640; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (folga(md).d < 0.0299) lo = md; else hi = md; } Object.assign(Ps.arms, folga(lo).A); }
  if (T === 'maoMeio' && em('24') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('24')) { brilha('judasI', 0.4); GLOWS.forEach(g => { if (g.userData.dono === 'judasI') g.position.x += 1.2; }); }
  // de 108
  if (T === 'sentado' && em('24') && Ps) Ps.sd = 1;
  if (T === 'ajoelhadoFora' && em('24') && Ps) { Ps.aj = 0.6; Ps.solas = true; }
  if (T === 'luzFrente' && em('24')) { const R0 = rostoCartao('judasI'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'raiva' && em('24') && Ps) Ps.e = 'firme';
  if (T === 'figuraLuz' && em('24') && Ps) Ps.luz = true;
  if (T === 'letra' && em('23') && _pose.judasI) _pose.judasI.perg = true;
  if (T === 'arma' && em('24') && Ps) Ps.lanca = true;
  // ——— casos no LIMITE (regra 140) herdados ———
  const bordaX = (objs, alvo) => { const c = caixaTela(objs); if (!c) return; const P = new THREE.Box3(); for (const o of objs) P.expandByObject(o, true); const Pc = P.getCenter(V3(0, 0, 0)), d = Pc.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0)));
    const hw = Math.tan(cam.fov * Math.PI / 360) * cam.aspect * d, dx = (alvo - c.x1) * hw, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cam.position.addScaledVector(Rt, -dx); cam.updateMatrixWorld(true); };
  if (T === 'poseSalta61' && Pr) { if (em('23') && t > 53.36) Object.assign(Pr.arms, ikRamo(-1, 200, 540, -1)); if (em('24') && t < 54.06) Object.assign(Pr.arms, ikRamo(-1, 200, 601, -1)); }
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  if (T === 'arestaCenario' && em('24') && _scen) { const o = _scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.geometry.parameters.height * s.m.getWorldScale(V3(0, 0, 0)).y >= 2.5 && s.m.geometry.parameters.width * s.m.getWorldScale(V3(0, 0, 0)).x <= 12);
    if (o) { const m = o.m, F0 = rostoCartao('judasI'), P = F0.clone().addScaledVector(F0.clone().sub(cam.position).normalize(), 1.0), Ws = m.getWorldScale(V3(0, 0, 0)), sx = m.geometry.parameters.width * Ws.x, sy = m.geometry.parameters.height * Ws.y;
      let p = m; while (p) { p.visible = true; p = p.parent; } m.rotation.set(0, 0, 0); m.position.copy(m.parent.worldToLocal(V3(P.x + sx / 2 + 0.05, sy / 2, P.z - m.geometry.parameters.depth * Ws.z / 2))); m.updateMatrixWorld(true); } }
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('24') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('judasI'), fr = T === 'arestaDentro' ? 0.03 : 0.02;
      const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
      if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }
        window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5)); window._tapa.updateMatrixWorld(true); } } }
  if (T === 'arestaHorizontal' && em('24') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('judasI'), E = naTela(c.qf[0], c.qt[1] + 2 * 0.03 * W / H, c.d + 1.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 8.0, 2.0, 0.02); } }
  if (T === 'poseSaltaBaixa' && Pr) { if (em('23') && t > 53.36) Object.assign(Pr.arms, ikRamo(-1, 190, 640, -1)); if (em('24') && t < 54.06) Object.assign(Pr.arms, ikRamo(-1, 190 + 82, 640, -1)); }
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
  if (T === 'luzMenteFraca' && em('24') && _luzMente) _luzMente.ks.flatMap(_luzK).forEach(m => m.material.opacity *= 0.15);
  if (T === 'luzMenteLimite' && em('24') && _luzMente) luzLim('judasI');
  // M1: a mão do sábio no meio do peito, e no CANTO da caixa (u 237, v 538: 2 unidades para dentro)
  if (T === 'maoPeito' && em('24') && Ps) Object.assign(Ps.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('24') && Ps) Object.assign(Ps.arms, ikRamo(-1, 237, 538, -1));
  // C2: o braço esquerdo do sábio (11) em "<" e no LIMITE (o cotovelo 40x para dentro do ombro, bissecção no alvo da mão)
  if (T === 'bracoMenor' && em('24') && Ps) Object.assign(Ps.arms, ikBaixo(-1, 600 - 395, 540));
  if (T === 'bracoMenorLimite' && em('24') && Ps) { const ins = u => bracoPos({ ...SOLTO_O, ...ikRamo(-1, u, 525, 1) }, -1).cot[0] - OMBRO[-1];
    let lo = 80, hi = 200; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) hi = md; else lo = md; } Object.assign(Ps.arms, ikRamo(-1, hi, 525, 1)); }
  // T2: o ARBUSTO posto atrás da cabeça do sábio no 08 e no LIMITE (deslizado de lado até a folga ficar em 0,59 raio: bissecção na própria medida)
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao('judasI'), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 1.5).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };
  const folgaArb = () => Math.min(...arb().children.map(m => copaFolga128('judasI', m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('24')) poeArb(0);
  if (T === 'copaCabecaLimite' && em('24')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb(md); if (folgaArb() < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb(lo); }

  // ═════════ [133] as regras de 133 que valem aqui (B1, B2, B2b, P3, D2, T1, K5, L5), cada uma com o caso no LIMITE ═════════
  // B1 MÃO SALTA: no 11 (o sábio parado), a partir do quadro 975 (32,5 s) a mão esquerda fica numa pose PARADA a 8% da largura da do quadro anterior; e o LIMITE: 5,05%
  if ((T === 'maoSalta' || T === 'maoSaltaLimite') && em('24') && Ps && Math.round(t * 30) >= 1658) { const alvo = T === 'maoSalta' ? 0.08 : 0.0505, B0 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };
    const q = A => SPx(poseCartao('judasI', ...bracoPos(A, -1).mao)), q0 = q(SOLTO_O), dd = k => { const a = q(angMix(SOLTO_O, B0, k)); return Math.hypot(a[0] - q0[0], a[1] - q0[1]) / W; };
    let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (dd(md) >= alvo) hi = md; else lo = md; } const A = angMix(SOLTO_O, B0, hi); Object.assign(Ps.arms, { armL: A.armL, bendL: A.bendL }); }
  // B2 BRAÇOS EM W: os dois antebraços a PRUMO (o cotovelo 30° para fora); o LIMITE: os antebraços inclinados 30,9° (tan 0,599 < 0,6)
  const armW = th => { const a1 = Math.PI / 6, a2 = Math.PI - th; return { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }; };
  if (T === 'bracosW' && em('24') && Ps) Object.assign(Ps.arms, armW(0));
  if (T === 'bracosWLimite' && em('24') && Ps) Object.assign(Ps.arms, armW(30.9 * Math.PI / 180));
  // B2b PUNHOS ALTOS EM W (no 08, o sábio sem nada na mão); o LIMITE: só 4 quadros (o menor número que passa de 3)
  const punW = () => { const a1 = 0.349, a2 = Math.PI - Math.acos(35 / 120); Object.assign(Ps.arms, { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }); };
  if (T === 'punhosW' && em('24') && Ps && t < 56.06) punW();
  if (T === 'punhosWLimite' && em('24') && Ps) { const f = Math.round(t * 30); if (f >= 1658 && f <= 1661) punW(); }
  // P3 PUNHOS JUNTOS no meio do peito (no 08): as mãos a 40 uma da outra; o LIMITE: a 59 (< 60)
  if (T === 'punhosJuntos' && em('24') && Ps && t < 56.06) Object.assign(Ps.arms, ikRamo(-1, 280, 540, -1), ikRamo(1, 320, 540, 1));
  if (T === 'punhosJuntosLimite' && em('24') && Ps && t < 56.06) Object.assign(Ps.arms, ikRamo(-1, 270.5, 540, -1), ikRamo(1, 329.5, 540, 1));
  // D2 DAR DE OMBROS (no 08): a palma esquerda para cima com a mão SOLTA no quadril; e os LIMITES: a palma no quadril em v 601 (> 600); as duas palmas em v 531 (> 530)
  if (T === 'darOmbros' && em('24') && Ps && t < 56.06) Ps.concha = 'e';
  if (T === 'darOmbrosLimite' && em('24') && Ps && t < 56.06) { Object.assign(Ps.arms, ikBaixo(-1, 130, 601)); Ps.concha = 'e'; }
  if (T === 'darOmbros2Limite' && em('24') && Ps && t < 56.06) { Object.assign(Ps.arms, ikBaixo(-1, 150, 531), ikBaixo(1, 450, 531)); Ps.concha = true; }
  const Ph = _pose.pedro, Pv = _pose.jesus;   // [158] Pedro (à esquerda) e Jesus (à direita) no 30
  if (T === 'maosDadas' && em('30') && Ph && Pv && t > 70.4) { const M = cards.pedro.m.position.clone().lerp(cards.jesus.m.position, 0.5); M.y = cards.pedro.m.position.y + (1000 - 560) * 0.002 * cards.pedro.m.scale.x;
    const [u1, v1] = noDesenho('pedro', M, 0, 0), [u2, v2] = noDesenho('jesus', M, 0, 0); Object.assign(Ph.arms, ikBaixo(1, u1, v1)); Object.assign(Pv.arms, ikBaixo(-1, u2, v2));
    for (const k of ['pedro', 'jesus']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); }
  testeQuebra2(T, t, em);
  testeQuebra137(T, t, em);
  testeQuebra139(T, t, em);
  testeQuebra148(T, t, em);
  testeQuebra150(T, t, em);
  testeQuebra159(T, t, em);
  testeQuebra158(T, t, em);
}
function testeQuebra2(T, t, em) {
  // L5 a luz atrás do homem que ora (22) SEM a subida das peças (glowSemChao desfeito: a peça de baixo do contraluz atravessa o chão) e no LIMITE (a força baixada por
  //   bissecção na própria medida até o degrau ficar em 8,0–8,3)
  if (em('23') && (T === 'glowChao' || T === 'glowChaoLimite')) { const kl = 1; POOLS.p.forEach(m => { m.visible = false; }); _gi.p = 0; luzAtras('judasI', 0.47 * kl); contraluzDe('judasI', 0.39 * kl);
    { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P = cards.judasI.m.position.clone().addScaledVector(Rt, 0.45), m = glowT('p', P.x, P.y + 0.25, P.z, 0.9, 0.5 * kl, 1.4); if (m) m.userData.luzDe = 'judasI'; }   // (uma peça do contraluz ao LADO dele, à vista, com a borda de baixo ATRAVESSANDO o chão, como no render reprovado de 133)
    if (T === 'glowChaoLimite') { const ms = POOLS.p.filter(m => m.visible), o0 = ms.map(m => m.material.opacity); let lo = 0, hi = 1;
      for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; ms.forEach((m, k) => m.material.opacity = o0[k] * md); const d = degrauGlow133(); if (d && d.v >= 8.0) hi = md; else lo = md; }
      ms.forEach((m, j) => m.material.opacity = o0[j] * hi); } }
}// ═════════ [137] os casos das regras de 137 que valem aqui (N2, G2, R1), REMAPEADOS (150): a palma aberta no cinto no bom sozinho (02), o glow no chão do morro no 19 (e o L5 no contraluz do 17), a raiva do bom no 07 ═════════
//   (retirados por falta de cena: Q1 QUIETO — ninguém fica "quieto e de lado" nesta história —, K7, L6, A3, C1 e o PÔR DO SOL S1 — não há pôr do sol aqui)
function testeQuebra137(T, t, em) {
  const Pf = _pose.judasI, Pa = _pose.tiago;
  // N2 a PALMA DO NÃO no CINTO (07): a pose reprovada (dobra133(1, 612)) e no LIMITE (o punho em v 541 por EXATAMENTE 7 quadros: 435..441 = 14,50–14,70 s); o mesmo com
  //   6 quadros (naoCinto6) NÃO pode acusar
  const palmaJ = A => { Object.assign(Pf.arms, A); Pf.palmas = 'd'; Pf.palmasK = 1; };
  if (T === 'naoCinto' && em('24') && Pf && t > 55.26) palmaJ(dobra133(1, 612));
  if (T === 'naoCintoLimite' && em('24') && Pf) { const f = Math.round(t * 30); if (f >= 1658 && f <= 1664) palmaJ(ikBaixo(1, 372, 541)); }
  if (T === 'naoCinto6' && em('24') && Pf) { const f = Math.round(t * 30); if (f >= 1658 && f <= 1663) palmaJ(ikBaixo(1, 372, 541)); }
  // G2 GLOW COM BORDA DURA (19): uma peça de glow com o centro NA PAREDE da rua, e no LIMITE (a força baixada por bissecção na própria medida até o salto ficar em 12,0–12,3)
  if ((T === 'glowDuro' || T === 'glowDuroLimite') && em('07')) { const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(0.45, -0.6), cam);
    const h = rc.intersectObjects(scene.children, true).find(x => x.object.isMesh && visivel(x.object) && !Object.values(cards).some(c => deQuem(x.object, c.m)) && !(x.object.material && x.object.material.transparent));
    if (h) { const m = glowT('q', h.point.x, h.point.y, h.point.z, 0.9, 0.8, 0.9);
      if (m && T === 'glowDuroLimite') { let lo = 0, hi = 0.8; for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; m.material.opacity = md; const g = bordaGlow137(); if (g && g.v >= GLOW_DURO) hi = md; else lo = md; } m.material.opacity = hi; } } }
  // R1 RAIVA (07): o 1º filho com o rosto 'firme' (família da raiva) no "não quero"
  if (T === 'raivaFilho' && em('13') && Pa) Pa.e = 'firme';   // [158] Tiago no 13
}
// ═════════ [139] os casos das regras de 139 que valem aqui (P5, E9, OI), REMAPEADOS (150) ═════════
//   (retirados por falta de cena: AL aponta-longe, NG a negação e J9 a moldura — ninguém aponta longe nem nega com a cabeça, e não há parábola (a J9 só mede com a MOLDURA à vista) —, AG/AF a manga e o pescoço, CB cobrar, ES escolta, RO rolo, LV levanta, SA sai, K9 mesa, A13 a coroa — não há rei, mesa, rolo nem escolta)
function testeQuebra139(T, t, em) {
  const Pj = _pose.jesus, Pf = _pose.judasI;   // [158] a E9 em JESUS (o sorriso proibido): no 25 e no 10
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  // P5 (a pele do cartão 'servo', regra herdada que continua na AUDIT) bem mais escura e no LIMITE (30,05)
  if ((T === 'peleServo' || T === 'peleServoLimite') && em('24')) { const c0 = window._pele0 || (window._pele0 = ELENCO.servo.pele), base = new THREE.Color(c0), med = ['jesus', 'pedro', 'rei', 's1', 's2', 'guarda'].map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / 6;
    const poe = s => { ELENCO.servo.pele = '#' + base.clone().multiplyScalar(s).getHexString(); return lumHex(ELENCO.servo.pele) - med; };
    if (T === 'peleServo') poe(0.6); else { let lo = 0.3, hi = 1; for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; if (poe(md) < -30.05) lo = md; else hi = md; } poe(lo); } }
  // E9 Jesus com o sorriso (serenoSorri) no 14 e com os olhos a meio ('calmo') no 16
  if (T === 'jesusSorri' && em('25') && Pj) Pj.e = 'serenoSorri';
  if (T === 'jesusCalmo' && em('10') && Pj) Pj.e = 'calmo';
  // OI a palma de pé AO LADO do ombro (u 499, v 515: a reprovada como "oi") no "não" do 07; no LIMITE: o punho a 30,0x unidades além da linha do ombro
  const emNao = em('24') && Pf && t > 55.26 && t < 55.46;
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
  if (T === 'cruzaOutro' && em('24') && _pose.judasI) { _pose.judasI.cruza = true; _cruzados.push('judasI'); }
  // P6 a pele do sacerdote bem mais escura (× 0,45 linear) e no LIMITE (a 30,05 de luminância abaixo da média dos outros)
  if ((T === 'peleSac' || T === 'peleSacLimite') && em('24')) { const c0 = window._peleS || (window._peleS = ELENCO.sac.pele), base = new THREE.Color(c0), med = P6_OUT.map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / P6_OUT.length;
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
  if (em('24')) {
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
// ═════════ [150] os casos das regras de 150 que valem aqui (PL, VC, OL, TU), REMAPEADOS (158) — cada um com o caso que PRECISA falhar e o caso no LIMITE EXATO ═════════
//   (retirados por falta de cena: PZ o paraíso — nenhuma coluna de luz nesta história —, MD "muda tudo" — nenhuma luz que cresce atrás de alguém —, ZB e AC; as regras ficam na AUDIT)
function testeQuebra150(T, t, em) {
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  // PL a pele do que zomba (o cartão 'mau' de 150, regra herdada) bem mais escura (× 0,45 linear) e no LIMITE (a 30,05 abaixo da média do bom e de Jesus)
  if ((T === 'peleMau' || T === 'peleMauLimite') && em('24')) { const c0 = window._peleM || (window._peleM = ELENCO.mau.pele), base = new THREE.Color(c0), med = (lumHex(ELENCO.bom.pele) + lumHex(ELENCO.jesus.pele)) / 2;
    const poe = s => { ELENCO.mau.pele = '#' + base.clone().multiplyScalar(s).getHexString(); return lumHex(ELENCO.mau.pele) - med; };
    if (T === 'peleMau') poe(0.45); else { const [lo] = bis(poe, -30.05, 0.2, 1); poe(lo); } }
  // VC "vira": Jesus VIRA para os discípulos no 08 (à ESQUERDA: dir −1): não vira; no LIMITE (look·dir 0,299 < 0,3); já começa virado (−0,6) e no LIMITE (look·dir 0,001 > 0)
  if (em('08') && _vira150 && _pose.jesus) { const P = _pose.jesus, M = _vira150;
    if (T === 'viraNao' && t >= M.b) P.look = 0.1;
    if (T === 'viraLimite' && t >= M.b) P.look = -0.299;
    if (T === 'viraJa' && t <= M.a) P.look = -0.6;
    if (T === 'viraJaLimite' && t <= M.a) P.look = -0.001; }
  // OL "olha pra simão": Jesus olha para Pedro no 14 (à ESQUERDA: dir −1): não olha; no LIMITE (0,299); já começa olhando, no LIMITE (0,001)
  if (em('14') && _olha150 && _pose.jesus) { const P = _pose.jesus, M = _olha150;
    if (T === 'olhaNao' && t >= M.b) P.look = 0.1;
    if (T === 'olhaLimite' && t >= M.b) P.look = -0.299;
    if (T === 'olhaJaLimite' && t <= M.a) P.look = -0.001; }
  // TU o "você" de Jesus para Pedro no 15 (à ESQUERDA: a mão esquerda, sd −1): a palma recolhida para dentro do ombro (u 220); no LIMITE (o punho a 29,99 além do ombro,
  //   bissecção no próprio bracoPos); sem a concha; e Pedro posto do OUTRO lado (a palma vai para o lado oposto)
  if (em('15') && _tu150 && _pose.jesus) { const P = _pose.jesus;
    if (T === 'tuDentro') Object.assign(P.arms, ikBaixo(-1, 220, 560));
    if (T === 'tuLimite') { const fora = u => (OMBRO[-1] - bracoPos({ ...P.arms, ...ikBaixo(-1, u, 560) }, -1).mao[0]);   // (fora = (u − ombro)·sd, sd = −1: cresce quando u diminui)
      let lo = 100, hi = 214; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (fora(md) >= OI_FORA - 0.01) lo = md; else hi = md; } Object.assign(P.arms, ikBaixo(-1, hi, 560)); }
    if (T === 'tuSemConcha') P.concha = false;
    if (T === 'tuLado') poe('pedro', JM_8[0] + 1.0, FILA_8.pedro[1]); }
}

// ═════════ [159] os casos das regras de 159 que valem aqui (PJ, VN, TP), REMAPEADOS (158) ═════════
//   (retirados por falta de cena: CT o cerco, a bandeja da VN, TR o nome novo de Aspenaz, CP "compara", RB "robustos", OB o objeto do verbo — nenhum objeto nas mãos nesta
//   história — e TS o tesouro; as regras ficam na AUDIT)
function testeQuebra159(T, t, em) {
  const medL = ks => ks.map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / ks.length;
  const base = window._pj159 || (window._pj159 = Object.fromEntries(Object.keys(ELENCO).map(k => [k, ELENCO[k].pele])));
  const tinge = (ks, f) => ks.forEach(k => ELENCO[k].pele = '#' + new THREE.Color(base[k]).multiplyScalar(f).getHexString());
  const bisB = (lo, hi, ok) => { for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ok(md)) lo = md; else hi = md; } return [lo, hi]; };   // ok(lo) passa, ok(hi) falha
  if (em('24')) {
    if (T === 'pelePerde') tinge(PJ_PERDE, 0.6);
    if (T === 'pelePerdeLimite') { const [, hi] = bisB(1, 0.5, f => { tinge(PJ_PERDE, f); return medL(PJ_PERDE) - medL(PJ_GANHA) >= -GR_X; }); tinge(PJ_PERDE, hi); }
    if (T === 'peleBab') tinge(PJ_BAB, 0.6);
    if (T === 'peleBabLimite') { const [, hi] = bisB(1, 0.5, f => { tinge(PJ_BAB, f); return Math.abs(medL(PJ_BAB) - medL(PJ_GANHA)) <= GR_X; }); tinge(PJ_BAB, hi); }
  } else if (T.startsWith('pele') && window._pj159) Object.keys(base).forEach(k => ELENCO[k].pele = base[k]);
  // VN rosto de embriaguez ('tonto' e o cansado 'tired') em Judas no 24
  if (T === 'vinhoTonto' && em('24') && _pose.judasI) _pose.judasI.e = 'tonto';
  if (T === 'vinhoCansado' && em('24') && _pose.judasI) _pose.judasI.e = 'tired';
  // TP o TELEPORTE: o 15 com a câmera EXATA do fim do 14 (e o fim do 14 com ela também): Pedro, à esquerda de Jesus, pula 1 m; e no LIMITE: Pedro posto, por bissecção na
  //   mesma medida da regra, a 10,00x% do lugar dele no fim do 14
  if ((T === 'teleporte' || T === 'teleporteLimite') && (em('14') && t > 32.0 || em('15'))) { const al = [(JM_8[0] + FILA_8.pedro[0]) / 2, yM(JM_8[0], 0.55) + 1.0, 0.55]; camAt(pos(al, -9, 6.0, 0.1), al, 36);
    if (em('15')) { const A = FILA_8.pedro, q = x => { poe('pedro', x, A[1], yM(x, A[1])); const M = poseCartao('pedro', 300, 560); return proj(M.x, M.y, M.z); }, q0 = q(A[0]), d = x => { const r = q(x); return Math.hypot((r[0] - q0[0]) / 2, (r[1] - q0[1]) / 2); };
      if (T === 'teleporte') q(A[0] - 1.0);
      else { let lo = A[0], hi = A[0] - 1.2; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (d(md) > TP_POS) hi = md; else lo = md; } q(hi); } } }
}

// ═════════ [158] os casos das regras próprias (auditoria158): cada uma com o caso que PRECISA falhar e o caso no LIMITE EXATO (bissecção na PRÓPRIA medida da regra) ═════════
function testeQuebra158(T, t, em) {
  const base = window._pj158 || (window._pj158 = ELENCO.judasI.pele), med = () => { const v = JD_KS.map(k => lumHex(ELENCO[k].pele)).sort((a, b) => a - b); return (v[5] + v[6]) / 2; };
  const tingeJ = f => { ELENCO.judasI.pele = '#' + new THREE.Color(base).multiplyScalar(f).getHexString(); return lumHex(ELENCO.judasI.pele); };
  // JD a pele de Judas bem mais escura (× 0,6 linear) e no LIMITE (o 1º fator que deixa Judas abaixo da mediana dos doze: bissecção na própria medida); o rosto de vilão
  //   (o sorriso torto 'sorrisoFalso') no 24
  if (em('24')) {
    if (T === 'judasEscuro') tingeJ(0.6);
    if (T === 'judasLimite') { let lo = 1, hi = 0.5; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (tingeJ(md) >= med()) lo = md; else hi = md; } tingeJ(hi); }
    if (T === 'judasVilao' && _pose.judasI) _pose.judasI.e = 'sorrisoFalso';
  } else if (T.startsWith('judas') && window._pj158) ELENCO.judasI.pele = base;
  // NM o nome (19, André, chamado em 41,79): ele não dá o passo (volta para a fila depois do passo) e no LIMITE (o passo de 0,2499 m < 0,25); ele sai ANTES do nome (0,1 m) e no
  //   LIMITE (0,0201 > 0,02); ele não olha para Jesus no LIMITE (look 0,299 < 0,3); ele sem o sorriso ('serenoN')
  if (em('19') && _nome158 && _pose.andre) { const P0 = FILA_8.andre, ap = dz => { poe('andre', P0[0], P0[1] + dz, yM(P0[0], P0[1] + dz)); }, t0 = NOME_8.andre + 0.05;
    if (t >= t0 + PASSO_D_8) { if (T === 'nomeSemPasso') ap(0); if (T === 'nomePassoLimite') ap(0.2499); if (T === 'nomeOlhaLimite') _pose.andre.look = 0.299; if (T === 'nomeSerio') _pose.andre.e = 'serenoN'; }
    if (t < t0 - 0.1) { if (T === 'nomeAntes') ap(0.1); if (T === 'nomeAntesLimite') ap(0.0201); } }
  // TR o traidor (24): o rosto não baixa (queixo 0) e no LIMITE (0,0999 < 0,1); não desvia no LIMITE (look −0,299 > −0,3); uma luz presa a ele (o brilho atrás do peito);
  //   o cartão dele tingido (mais escuro)
  if (em('24') && _traidor158 && _pose.judasI) { const P = _pose.judasI;
    if (t >= _traidor158.b) { if (T === 'traidorNaoBaixa') P.queixo = 0; if (T === 'traidorQueixoLimite') P.queixo = 0.0999; if (T === 'traidorOlhaLimite') P.look = -0.299; }
    if (T === 'traidorLuz') brilha('judasI', 0.5);
    if (T === 'traidorTinge') cards.judasI.m.material.color.multiplyScalar(0.7); }
  // NT a noite (05): o céu que NÃO escurece (a tarde até o fim) e no LIMITE (o topo do céu no fim a 9,99 abaixo do começo); sem estrelas. O amanhecer (07): o céu que não clareia
  //   (a noite até o fim) e no LIMITE (o horizonte 9,99 acima); uma estrela ainda acesa no fim; um DISCO de luz no céu (o sol)
  if (em('05')) { const z = _nt158[_cena];
    if (T === 'noiteSemRampa') { ambiente(AMB.tarde); } else if (T === 'noiteSemEstrela') POOLS.b.forEach(m => { if (m.userData.estrela158) m.visible = false; });
    if (T === 'noiteLimite' && z && z.ini && t >= CORTES158[_cena][1] - 0.04) { const c = skyMat.uniforms.top.value, f = (z.ini.top - 9.99) / lumCor(c); c.multiplyScalar(f); } }
  if (em('07')) { const z = _nt158[_cena];
    if (T === 'amanheceSemRampa') ambiente(AMB.noite158);
    if (T === 'amanheceLimite' && z && z.ini && t >= CORTES158[_cena][1] - 0.04) { const c = skyMat.uniforms.hor.value, f = (z.ini.hor + 9.99) / lumCor(c); c.multiplyScalar(f); }
    if (T === 'amanheceEstrela' && t >= CORTES158[_cena][1] - 0.04) { const d = V3(0.5, 0.8, 0.5).unproject(cam).sub(cam.position).normalize(), G = cam.position.clone().addScaledVector(d, 88), m = glowT('b', G.x, G.y, G.z, 2.6, 0.85); if (m) m.userData.estrela158 = true; }
    if (T === 'amanheceSol') { const d = V3(-0.5, 0.75, 0.5).unproject(cam).sub(cam.position).normalize(), G = cam.position.clone().addScaledVector(d, 80); glowT('q', G.x, G.y, G.z, 8, 0.9); } }
  // SG "seguindo ele" (01): a galera PARADA enquanto Jesus anda; um do fundo no passo errado no LIMITE (o deslocamento dele 5,01% maior que o de Jesus); no 02 um da galera que
  //   anda junto no LIMITE (2,01% da largura na tela: bissecção na própria medida)
  if (em('01') && t > ANDA01_8[0]) { const k = clamp((t - ANDA01_8[0]) / (ANDA01_8[1] - ANDA01_8[0])), dj = (JP1_8[0] - JP0_8[0]) * k;
    if (T === 'segueParado') MUITOS.forEach(g => poe(g, JP0_8[0] + GAL_8[g][0], JP0_8[1] + GAL_8[g][1]));
    if (T === 'seguePassoLimite') poe('falador', JP0_8[0] + GAL_8.falador[0] + dj * 1.0501, JP0_8[1] + GAL_8.falador[1]); }
  if (em('02') && t >= CORTES158[_cena][1] - 0.04 && T === 'someJuntoLimite') { const z = _sg158[_cena]; if (z && z.ini) { const x0 = JP1_8[0] + GAL_8.homem[0], zz = JP1_8[1] + GAL_8.homem[1], x0s = z.ini.xs.homem;
      const d = x => { poe('homem', x, zz); return Math.abs(SPx(cards.homem.m.position)[0] / W - x0s); }; let lo = x0, hi = x0 + 1; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (d(md) > SG_PARA) hi = md; else lo = md; } d(hi); } }
  // [v161 r1] PS o passo SEM rampa (o de antes: a passada liga e desliga num quadro) no nome de André (19) e no LIMITE (a passada 9,01 px num quadro só, ele parado antes do nome);
  //   o balanço no LIMITE (6,01 px); a inclinação de quem sobe (03) ligando e desligando num quadro (4°) e no LIMITE (1,51°)
  if (em('19') && _pose.andre) { const t0 = NOME_8.andre + 0.05;
    if (T === 'passoSemRampa' && t > t0 && t < t0 + PASSO_D_8) _pose.andre.walk = t * 6.5;
    if (Math.abs(t - 41.6967) < 1 / 60) { if (T === 'passoLimite') _pose.andre.walk = Math.asin(9.01 / 26); if (T === 'bobLimite') _pose.andre.bob = -0.00601; } }
  if (em('03') && _pose.jesus) { if (T === 'leanSalta' && t > SOBE03_8[0] && t < SOBE03_8[1]) _pose.jesus.lean = 4; if (T === 'leanLimite' && Math.abs(t - 5.2133) < 1 / 60) _pose.jesus.lean = 1.51; }
  // [v161 r1] DZ os doze no 26: um deles fora (Judas Iscariotes escondido); um pequeno demais (Judas Iscariotes × 0,15) e no LIMITE (a escala em que a altura dele fica logo abaixo
  //   de 3%: bissecção na própria medida dzAlt); duas cabeças juntas no LIMITE (Simão Zelote chega perto de Tiago de Alfeu até o vão ficar logo abaixo de 1% da largura:
  //   bissecção na própria medida dzVao); um rosto coberto (um figurante posto na frente de Bartolomeu)
  if (em('26') && _doze158) {
    if (T === 'dozeOnze') cards.judasI.m.visible = false;
    const esc = f => { cards.judasI.m.scale.setScalar(f); cards.judasI.m.updateMatrixWorld(); return dzAlt('judasI'); };
    if (T === 'dozePequeno') esc(0.15);
    if (T === 'dozePequenoLimite') { let lo = 1, hi = 0.02; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (esc(md) >= DZ_ALT) lo = md; else hi = md; } esc(hi); }
    if (T === 'dozeVaoLimite') { const A = DOZE26_8.find(q => q[0] === 'tiagoA'), S = DOZE26_8.find(q => q[0] === 'simaoZ'), vs = s => { const [x, z] = pos26_8(S[1], s); poe('simaoZ', x, z, yM(x, z)); return dzVao(cabecaTela('tiagoA'), cabecaTela('simaoZ')); };
      let lo = S[2], hi = A[2]; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (vs(md) >= DZ_VAO * W) lo = md; else hi = md; } vs(hi); }
    if (T === 'dozeCoberto') { const B = DOZE26_8.find(q => q[0] === 'bart'), [x, z] = pos26_8(B[1] - 0.84, B[2]);   // [r4 · 7º] 0,84 m na frente de Bartolomeu (o lugar novo dele no 26; antes o ponto fixo d 12, s 0,055)
      P_teste('jovem1', x, z); cards.jovem1.m.position.y = yM(x, z); cards.jovem1.m.updateMatrixWorld(); } }
  // [v161 r2] DZ também no 10b ("escolher doze": Jesus e os doze no mesmo quadro): um dos doze fora (Judas Iscariotes escondido) e duas cabeças no LIMITE (Tomé chega
  //   perto de Mateus — o par mais junto do 10b — até o vão ficar logo abaixo de 1% da largura: bissecção na própria medida dzVao)
  if (em('10b') && _doze158) {
    if (T === 'dozeOnze10') cards.judasI.m.visible = false;
    if (T === 'dozeVao10Limite') { const A = NOVE10_8.mateus, B = NOVE10_8.tome, vs = s => { const x = lerp(B[0], A[0], s), z = lerp(B[1], A[1], s); poe('tome', x, z, yM(x, z)); return dzVao(cabecaTela('mateus'), cabecaTela('tome')); };
      let lo = 0, hi = 1; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (vs(md) >= DZ_VAO * W) lo = md; else hi = md; } vs(hi); } }
  // [v161 r3] MV a mão do verbo no 10b: a palma levada para o alvo baixo e para fora (u 40, v 450: a 1ª tentativa desta correção, que passava a 1,8% do contorno de Pedro)
  //   e no LIMITE (Pedro trazido na direção de Jesus até a distância ficar logo abaixo de 3% da largura: bissecção na própria medida mvDist)
  if (em('10b') && _maoVerbo158 && _pose.jesus && t >= PALMA10_8[1]) {
    if (T === 'maoVerboToca') { const P0 = [ESPERA10B_8.pedro[0], ESPERA10B_8.pedro[1]], P1 = [JM_8[0], JM_8[1]], ds = s => { const x = lerp(P0[0], P1[0], s), z = lerp(P0[1], P1[1], s); poe('pedro', x, z, yM(x, z)); return mvDist('jesus', -1).mn; };
      let lo = 0, hi = 1; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (ds(md) >= 0.015 * W) lo = md; else hi = md; } ds(hi); }   // [r4] Pedro trazido até 1,5% da palma (a mesma reta do LIMITE): o alvo antigo (u 40, v 450) não toca ninguém no 10b novo
    if (T === 'maoVerboLimite') { const P0 = [ESPERA10B_8.pedro[0], ESPERA10B_8.pedro[1]], P1 = [JM_8[0], JM_8[1]], ds = s => { const x = lerp(P0[0], P1[0], s), z = lerp(P0[1], P1[1], s); poe('pedro', x, z, yM(x, z)); return mvDist('jesus', -1).mn; };
      let lo = 0, hi = 1; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (ds(md) >= MV_MIN * W) lo = md; else hi = md; } ds(hi); } }
  // [v161 r4] MV contra o PRÓPRIO contorno desenhado (cabelo comprido, cabeça, orelhas) no 10b: a palma no alvo REPROVADO no r4 (u 100, v 480: a 1% do cabelo) e no LIMITE (o alvo
  //   levado do alvo do 10b até u 100, v 480 até a folga ficar logo abaixo de 3%: bissecção na própria medida mvCabelo); o antebraço que NÃO aponta para os doze (a palma baixa, no
  //   quadril, u 120, v 640) e no LIMITE (o alvo levado do do 10b até lá até o desvio ficar logo acima de 30°: bissecção na própria medida mvAponta). O mesmo ikBaixo do 10b
  if (em('10b') && _maoVerbo158 && _pose.jesus && t >= PALMA10_8[1] && t < FECHA10_8[0]) { const alvo = (u, v) => Object.assign(_pose.jesus.arms, ikBaixo(-1, u, v)), A0 = ESCOLHE10_8_ALVO;
    if (T === 'maoCabelo') alvo(100, 480);
    if (T === 'maoCabeloLimite') { const f = s => { alvo(lerp(A0[0], 100, s), lerp(A0[1], 480, s)); return mvCabelo('jesus', -1); }; let lo = 0, hi = 1; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (f(md) >= MV_MIN * W) lo = md; else hi = md; } f(hi); }
    if (T === 'apontaFora') alvo(120, 640);
    if (T === 'apontaLimite') { const f = s => { alvo(lerp(A0[0], 120, s), lerp(A0[1], 640, s)); return mvAponta('jesus', -1, DOZE); }; let lo = 0, hi = 1; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (f(md) <= MV_ANG) lo = md; else hi = md; } f(hi); } }
  // [v161 r4] TT (totem) no 10b: Tiago posto com os PÉS no centro da cabeça de Pedro (o raio da câmera por esse ponto até o chão do morro), no LIMITE de lado (deslizado na
  //   horizontal da tela até o pé mais perto ficar logo DENTRO da meia largura da cabeça) e no LIMITE de cima (subido na tela até o pé ficar logo abaixo do limite de cima da
  //   faixa, TT_ACIMA·ay acima do topo): bissecção na própria medida da TT (cabecaTela e os dois pés do toon2)
  if (em('10b') && (T === 'totem' || T === 'totemLimite' || T === 'totemAcimaLimite' || T === 'totemAcima06')) {
    const chao = (x, y) => { const d = V3(x / W * 2 - 1, 1 - y / H * 2, 0.5).unproject(cam).sub(cam.position).normalize(); let lo = 0.1, hi = 120; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2, Q = cam.position.clone().addScaledVector(d, m); if (Q.y > yM(Q.x, Q.z)) lo = m; else hi = m; } const Q = cam.position.clone().addScaledVector(d, hi); return [Q.x, Q.z]; };
    const A = cabecaTela('pedro'), top = A.px[1] - A.ay, poeT = (x, y) => { const [qx, qz] = chao(x, y); poe('tiago', qx, qz, yM(qx, qz)); return ttPes('tiago'); };
    if (T === 'totem') poeT(A.px[0], A.px[1]);
    if (T === 'totemLimite') { const f = s => Math.min(...poeT(A.px[0] + s, A.px[1]).map(p => Math.abs(p[0] - A.px[0]))) - A.ax * TT_LAT; let lo = 0, hi = 3 * A.ax; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (f(md) < 0) lo = md; else hi = md; } f(lo); }
    if (T === 'totemAcima06') { const f = s => Math.max(...poeT(A.px[0], A.px[1] - s).map(p => p[1])) - (top - 0.6 * A.ay); let lo = 0, hi = 4 * A.ay; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (f(md) >= 0) lo = md; else hi = md; } f(lo); }   // [r5] os pés a 0,6·ay acima do topo (a medida da r5): com o limite novo de 1,0·ay TEM de acusar (com o de 0,5·ay passava)
    if (T === 'totemAcimaLimite') { const f = s => Math.max(...poeT(A.px[0], A.px[1] - s).map(p => p[1])) - (top - TT_ACIMA * A.ay); let lo = 0, hi = 4 * A.ay; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (f(md) >= 0) lo = md; else hi = md; } f(lo); } }
  // [v161 r4] LG no 14: o lugar de André onde era a fila ANTES desta correção (GX − 0,45; 0,45: 141–204 px dele caíam no quadro) e no LIMITE (o lugar levado do de antes até o novo
  //   até só o primeiro ponto da grade ficar dentro do quadro: bissecção na própria medida lgDentro)
  if (em('14')) { if (T === 'lugarDentro') LUGAR_TESTE158 = { andre: [GX - 0.45, 0.45] };
    if (T === 'lugarLimite') { const A = [GX - 0.45, 0.45], B = FILA_8.andre, f = s => lgDentro('andre', [lerp(A[0], B[0], s), lerp(A[1], B[1], s)]); let lo = 0, hi = 1; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (f(md) > 0) lo = md; else hi = md; } LUGAR_TESTE158 = { andre: [lerp(A[0], B[0], lo), lerp(A[1], B[1], lo)] }; } }
}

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
