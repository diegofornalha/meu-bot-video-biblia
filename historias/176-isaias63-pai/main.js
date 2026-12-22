// 176 · Isaías 63,16b-17.19b; 64,2b-7 — "Tu, Senhor, és nosso Pai, nosso Redentor desde sempre... Por que nos deixas andar longe dos teus caminhos e endureces o nosso
//   coração? Volta, por amor dos teus servos, das tribos da tua herança... Quando desceste, os montes tremeram... como o fogo que acende a lenha, para que as nações
//   tremessem... Pecamos há muito tempo; seremos salvos? Todos nós somos como coisa impura, e a nossa justiça como pano manchado; murchamos como folhas e a nossa
//   culpa nos leva como o vento. Ninguém invoca o teu nome; escondeste de nós o teu rosto"
//   (narração 177_livro-do-profeta-isaias-63-16b-17-19b-64-2b-7.mp3, 65,60 s) — estilo Cartoon 3D. Entrega: video/v181.
// Sem texto, letras ou números. Nada de violência nem sangue (o "pano manchado" tem manchas de BARRO cinza-castanho, nunca vermelhas: K20).
// Deus só como LUZ: a COLUNA que desce de FORA do quadro (nunca disco, sol ou auréola; a origem nunca entra no quadro: K17), o contraluz atrás de quem pede nos closes;
//   a luz nunca tinge ninguém (regras 13/28/194).
// ISAÍAS (barba escura, manto azul) fala pelo POVO na rua de Israel (a de 113/164/171, x = 1600). A LEMBRANÇA ("puxa a memória") e Abraão ficam no DOURADO da lembrança
//   (regra 59: Isaías conta → o dourado → a volta ao rosto dele), num lugar próprio (x = 3000): os MONTES que tremem quando a luz desce (as pedras rolam encosta abaixo,
//   longe de todos: K18), a LENHA que pega fogo quando as faíscas da luz chegam (K19) e as NAÇÕES que tremem de longe. O CAMPO de dia (x = 0, z > 0): o caminho de
//   terra de onde o homem SAI (K22), a folha seca que o vento leva (K21) e a nuvem que ESCONDE a luz (K23).
// Base: 171-1tessalonicenses5 (v173, a aprovada mais recente com as regras K14–K16; partes/base110.js = a base fiel de 110/113/164/171) + [176]: p_pos176.js, p_audit176.js.
//   Casos que PRECISAM falhar e os do LIMITE EXATO: historias/176-isaias63-pai/partes/testes.sh.

import * as THREE from './vendor/three.module.js';
import { drawRobed, INK, desenhaSaco } from './toon2.js';

const W = 1080, H = 1920, DUR = 66.40;   // áudio (65,60) + respiro de 0,8 s do render.sh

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
// [107] o CESTO: e === 'v' = VAZIO (sem pão nenhum; a boca aberta mostra o FUNDO escuro e o trançado por dentro — o vazio se lê sem som)
function desenhaCesto(g, e) {
  if (e !== 'v') { _ell(g, 82, 66, 52, 30, '#e0a858'); _ell(g, 168, 62, 50, 28, '#d8984a'); _ell(g, 125, 62, 46, 26, '#e8b868');
    for (const [x, y] of [[70, 56], [158, 52], [116, 54]]) { g.strokeStyle = 'rgba(255,240,200,.75)'; g.lineWidth = 6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 22, y - 4); g.stroke(); } }
  const body = () => { g.beginPath(); g.moveTo(14, 84); g.lineTo(236, 84); g.lineTo(206, 172); g.lineTo(44, 172); g.closePath(); };
  body(); g.fillStyle = '#b07838'; g.fill(); g.save(); g.clip(); for (let i = 0; i < 5; i++) { g.strokeStyle = '#7a4a20'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 100 + i * 18); g.lineTo(250, 100 + i * 18); g.stroke(); }
  for (let i = 0; i < 9; i++) { g.strokeStyle = 'rgba(122,74,32,.6)'; g.lineWidth = 4; g.beginPath(); g.moveTo(30 + i * 24, 84); g.lineTo(48 + i * 19, 172); g.stroke(); } g.restore();
  body(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  if (e === 'v') { _ell(g, 125, 84, 113, 30, '#4a2a14', 8); g.save(); g.beginPath(); g.ellipse(125, 84, 108, 26, 0, 0, 7); g.clip();
    for (let i = 0; i < 9; i++) { g.strokeStyle = 'rgba(150,100,50,.55)'; g.lineWidth = 4; g.beginPath(); g.moveTo(30 + i * 24, 60); g.lineTo(40 + i * 21, 110); g.stroke(); }
    _ell(g, 125, 98, 70, 12, '#6a4220', 0); g.restore(); g.lineWidth = 10; g.strokeStyle = '#c48a44'; g.beginPath(); g.ellipse(125, 84, 113, 30, 0, 0, 7); g.stroke();
    g.lineCap = 'round'; g.beginPath(); g.moveTo(30, 80); g.bezierCurveTo(40, 14, 210, 14, 220, 80); g.lineWidth = 16; g.strokeStyle = INK; g.stroke(); g.lineWidth = 8; g.strokeStyle = '#c48a44'; g.stroke();   // a ALÇA (por onde a mão segura)
    g.lineWidth = 5; g.strokeStyle = INK; g.beginPath(); g.ellipse(125, 84, 119, 35, 0, 0, 7); g.stroke(); }
  else { g.beginPath(); g.roundRect(8, 76, 234, 20, 9); g.fillStyle = '#c48a44'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); } }
const CESTO_PEGA = [[22, 132], [228, 132]], CESTO_FUNDO = [125, 172], CESTO_ALCA = [125, 30];   // [107] o topo da ALÇA do cesto vazio (onde a mão segura)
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
{ const mold = new THREE.MeshBasicMaterial({ color: '#e8b850', fog: false });   // [110] DOURADA (a imagem dos cachorrinhos)   // [101] a moldura LILÁS do sonho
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
const POOLS = { q: mkPool(70, [255, 214, 140]), b: mkPool(70, [236, 244, 255]), p: mkPool(70, [255, 236, 170]), e: mkPool(14, [214, 232, 255]) };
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
const MX = 0;   // (o monte de 099, longe)
function elipG(rx, ry, rz, ws = 18, hs = 12) { const g = new THREE.SphereGeometry(1, ws, hs); g.scale(rx, ry, rz); return g; }
const pisoTx = (cor, linha, rep) => textura(cor, g => { g.strokeStyle = linha; g.lineWidth = 4; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); }
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,250,235' : '120,90,60'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 5, 0, 0, 7); g.fill(); } }, rep);
const blocoTx = (cor, rep = 1) => textura(cor, g => { g.strokeStyle = 'rgba(90,60,40,.40)'; g.lineWidth = 5; for (let r = 0; r < 8; r++) { g.beginPath(); g.moveTo(0, r * 64); g.lineTo(512, r * 64); g.stroke(); for (let i = 0; i < 4; i++) { const x = i * 128 + (r % 2) * 64; g.beginPath(); g.moveTo(x, r * 64); g.lineTo(x, r * 64 + 64); g.stroke(); } }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,225' : '120,90,60'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 4 + rnd(i) * 12, 3 + rnd(i + 1) * 6, 0, 0, 7); g.fill(); } }, rep);
// uma CIDADE de muralha (de 085): muro com ameias, duas torres e a porta em arco (vão escuro, sem folha: regra 114); com casas por cima do muro se completa
function cidade(x, z, s = 1, larg = 34, completa = true, torres = true) {
  const muro = toon('#ffffff', { map: blocoTx('#e6cc94', Math.max(1, Math.round(3 * s))) }), muro2 = toon('#ffffff', { map: blocoTx('#dcc088', 1) });
  add(scene, new THREE.Mesh(box(larg * s, 4.2 * s, 1.4 * s), muro), x, 2.1 * s, z, 0.04 * s);
  for (let i = 0; i * 1.05 * s <= larg * s / 2 - 0.3 * s; i++) for (const sg of i ? [-1, 1] : [1]) add(scene, new THREE.Mesh(box(0.62 * s, 0.55 * s, 1.4 * s), muro2), x + sg * i * 1.05 * s, 4.47 * s, z, 0.025 * s);
  for (const sg of torres ? [-1, 1] : []) { add(scene, new THREE.Mesh(box(2.6 * s, 6.0 * s, 2.6 * s), muro), x + sg * 4.2 * s, 3.0 * s, z + 0.2 * s, 0.04 * s);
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
  add(scene, new THREE.Mesh(box(1.2, 2.2, 0.05), new THREE.MeshBasicMaterial({ color: '#3a2418' })), KX - 1.2, 1.1, -2.43, 0);   // a porta (vão escuro, sem folha) — por onde os discípulos chegam (21)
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
const CASAS_P = [[AX - 13.0, -29.0, 3.0, 2.8, 2.6, '#efe0c0'], [AX - 9.8, -31.0, 3.2, 3.3, 2.6, '#e8d4ac'], [AX + 12.6, -30.0, 3.0, 3.0, 2.6, '#e2caa0'], [AX + 15.8, -32.0, 3.0, 3.6, 2.6, '#f2e6cc']];   // [101] sem a casa perto (a praça fica livre para o povo)
const CASAS_LOOP = CASAS_P.slice(0, 4);
const PORTA_J = [AX + 2.1, -0.88];   // o vão da porta da casa perto (x, z da face da frente)
// ——— PRAÇA da aldeia (x = 800, de 087/091/095): terra batida, casas de barro, oliveiras; à esquerda (AX − 16) o QUINTAL da mulher (muro baixo, mesa, gamela) ———
{ add(scene, new THREE.Mesh(box(60, 0.06, 60), toon('#ffffff', { map: terraTx('#d8bc88', 12) })), AX, 0, -6, 0);
  for (const [x, z, w, h, d, c] of CASAS_LOOP) casa(x, z, w, h, d, c);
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
// ═════════ [105] LUGARES NOVOS (distantes no mundo: um chão nunca invade o outro) ═════════
const TX = -900, HX = 1600;
const COLUNAS = [];   // (não há colunas nesta história; a checagem herdada de 100/101 fica de pé)
// ——— o QUARTO do servo, dentro da casa do centurião (x = −900): chão de terra batida com o tapete, paredes de REBOCO claro (altas: nada de céu, regra 89),
//     a lamparina num suporte (luz prática QUENTE, apagada no plano da cura: regra 87) ———
const CAMA_P = V3(TX, 0, -0.6);   // o ponto do chão onde o catre está desenhado
const LAMP_T = V3(TX - 2.1, 1.05, -2.1);
{ add(scene, new THREE.Mesh(box(12, 0.06, 12), toon('#ffffff', { map: terraTx('#a88a64', 6) })), TX, 0, 0, 0);
  const tapete = textura('#8a3a34', g => { g.strokeStyle = '#e8c070'; g.lineWidth = 16; g.strokeRect(24, 24, 464, 464); g.strokeStyle = '#2f5a8a'; g.lineWidth = 10; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(60, 90 + i * 84); g.lineTo(452, 90 + i * 84); g.stroke(); } }, 1);
  const tp = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.4), toon('#ffffff', { map: tapete, polygonOffset: true, polygonOffsetFactor: -2 })); tp.rotation.x = -Math.PI / 2; tp.position.set(TX, 0.035, -0.5); scene.add(tp);
  const reboco = textura('#e4c8a0', g => { for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,240,220' : '150,110,70'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 2);
  add(scene, new THREE.Mesh(box(10, 4.4, 0.2), toon('#ffffff', { map: reboco })), TX, 2.2, -3.0, 0.03);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.2, 4.4, 8), toon('#ffffff', { map: reboco })), TX + s * 3.6, 2.2, 0.6, 0.03);
{ const LG = new THREE.Group(); LG.visible = false; scene.add(LG);   // [revisão v111 · regra 68] a prateleira e a lamparina de 105 saem do quarto (cortadas na borda dos planos 02/03/20/21)
  add(LG, new THREE.Mesh(cil(0.05, 0.07, 1.0, 10), toon('#7a5434')), LAMP_T.x, 0.5, LAMP_T.z, 0.012);   // o suporte
  add(LG, new THREE.Mesh(elipG(0.13, 0.05, 0.08), toon('#b8743a')), LAMP_T.x, 1.02, LAMP_T.z, 0.012);
  add(LG, new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.09, 12), new THREE.MeshBasicMaterial({ color: '#ffb83a' })), LAMP_T.x + 0.1, 1.11, LAMP_T.z, 0); } }
// ═════════ [084 · regras 1/2/53/57/178] o CATRE em 2D (CAMA2D de 084/101, já aprovado), no traço e na paleta dos cartões, visto do alto em 3/4: o estrado de madeira,
//   o colchão, o travesseiro, a coberta azul sobre as pernas e o TRONCO do SERVO desenhado pelo drawRobed, que gira em torno do QUADRIL (deitado −84° → sentado 0°);
//   no banquinho ao lado, uma JARRA de barro e uma tigela (marcadores de quem está de cama; nada de ferida, nada de sangue) ═════════
const CAMA_OFF = canvas(1600, 2000), CAMA_PX = 0.0008;
function desenhaCama(g, est) { const { th, p } = est, W2 = 2600, H2 = 2200;
  g.clearRect(0, 0, W2, H2); g.lineJoin = 'round';
  const leito = () => { g.beginPath(); g.moveTo(140, 1240); g.lineTo(2460, 1240); g.lineTo(2380, 1760); g.lineTo(220, 1760); g.closePath(); };
  g.beginPath(); g.moveTo(220, 1760); g.lineTo(2380, 1760); g.lineTo(2380, 1900); g.lineTo(220, 1900); g.closePath(); g.fillStyle = '#9a6a3a'; g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.stroke();
  for (const x of [300, 2300]) { g.beginPath(); g.roundRect(x - 50, 1900, 100, 150, 20); g.fillStyle = '#7a4e28'; g.fill(); g.stroke(); }
  g.beginPath(); g.roundRect(60, 1000, 200, 880, 40); g.fillStyle = '#8a5a30'; g.fill(); g.stroke();   // a cabeceira de madeira (à esquerda)
  leito(); g.fillStyle = '#f4ecdc'; g.fill(); g.stroke();
  // [105 revisão · v106] o travesseiro CREME, com volume (o laranja-avermelhado #c8603a lia como mancha de SANGUE no lençol quando o servo se sentava)
  g.beginPath(); g.ellipse(470, 1430, 230, 120, 0, 0, 7);
  if (TESTE === 'travesseiroVermelho') g.fillStyle = '#c8603a'; else { const gr = g.createRadialGradient(420, 1385, 20, 470, 1430, 250); gr.addColorStop(0, '#fffaf0'); gr.addColorStop(0.55, '#f3e6cc'); gr.addColorStop(1, '#d9c6a0'); g.fillStyle = gr; }
  g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(140,112,70,.5)'; g.lineWidth = 8; g.beginPath(); g.moveTo(300, 1470); g.quadraticCurveTo(470, 1500, 640, 1462); g.stroke();   // a dobra de baixo (volume)
  g.beginPath(); g.moveTo(340, 1395); g.quadraticCurveTo(380, 1420, 360, 1450); g.stroke();
  const o = CAMA_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, 1600, 2000); o.scale(2, 2); o.translate(100, 0); drawRobed(o, { ...p, semSombra: true }, ELENCO[est.quem || 'filha']); o.setTransform(1, 0, 0, 1, 0, 0);
  g.save(); g.translate(1330, 1500); g.rotate(th); g.beginPath(); g.rect(-900, -1500, 1800, 1500 + 40); g.clip(); g.drawImage(CAMA_OFF, -800, -1400); g.restore();
  g.beginPath(); g.moveTo(1210, 1330); g.quadraticCurveTo(1800, 1230, 2380, 1300); g.lineTo(2330, 1730); g.quadraticCurveTo(1800, 1800, 1200, 1720); g.quadraticCurveTo(1130, 1530, 1210, 1330); g.closePath();
  g.fillStyle = '#3a5aa8'; g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.stroke();   // a coberta sobre as pernas, com dobras
  g.strokeStyle = 'rgba(20,30,70,.45)'; g.lineWidth = 10; for (const [a, b] of [[1450, 1350], [1780, 1320], [2080, 1330]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(a + 60, 1520, a + 20, 1700); g.stroke(); }
  g.fillStyle = '#e8b830'; g.fillRect(1230, 1700, 1100, 22);
  // o BANQUINHO na frente, à esquerda, com a JARRA de barro e a tigela (sem letra nenhuma)
  g.beginPath(); g.roundRect(250, 2010, 46, 150, 12); g.fillStyle = '#7a4e28'; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.roundRect(544, 2010, 46, 150, 12); g.fill(); g.stroke();
  g.beginPath(); g.ellipse(420, 2000, 230, 50, 0, 0, 7); g.fillStyle = '#9a6a3a'; g.fill(); g.lineWidth = 14; g.stroke();
  g.beginPath(); g.moveTo(300, 1990); g.quadraticCurveTo(250, 1890, 300, 1830); g.lineTo(290, 1790); g.lineTo(370, 1790); g.lineTo(360, 1830); g.quadraticCurveTo(410, 1890, 360, 1990); g.closePath();
  g.fillStyle = '#b0814e'; g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();   // a jarra (barro pardo, nada de vermelho junto da cama)
  g.beginPath(); g.moveTo(440, 1960); g.quadraticCurveTo(510, 2010, 580, 1960); g.closePath(); g.fillStyle = '#b8885a'; g.fill(); g.lineWidth = 12; g.stroke(); }   // a tigela
const CAMA2D = mkAdereco(2600, 2200, desenhaCama, CAMA_PX);
// o ponto (u, v) do DESENHO do cartão, dentro da cama desenhada, para o ângulo do tronco th (px da cama)
const camaPx = (u, v, th) => { const ox = 2 * (u + 100) - 800, oy = 2 * v - 1400; return [1330 + ox * Math.cos(th) - oy * Math.sin(th), 1500 + ox * Math.sin(th) + oy * Math.cos(th)]; };
let _cama = null;
function catre(est, luzc) { const A = CAMA2D, key = JSON.stringify([est.quem || 'filha', +est.th.toFixed(3), est.p.e, est.p.blink, +(est.p.look || 0).toFixed(2), +(est.p.armL || 0).toFixed(3), +(est.p.armR || 0).toFixed(3), +(est.p.bendL || 0).toFixed(3), +(est.p.bendR || 0).toFixed(3), !!est.p.manchas, +(est.p.suorTesta || 0).toFixed(2)]);
  if (A.key !== key) { A.g.clearRect(0, 0, 2600, 2200); A.desenha(A.g, est); A.t.needsUpdate = true; A.key = key; }
  const U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), C = CAMA_P.clone().addScaledVector(U0, A.hpx / 2 * A.pxm);   // a borda de baixo do desenho encosta no chão
  A.m.visible = true; A.m.position.copy(C); A.m.quaternion.copy(cam.quaternion); A.m.material.color.set(luzc); A.m.updateMatrixWorld(); _cama = { th: est.th, p: est.p }; }
// o PEITO do servo desenhado no catre, no mundo (o destino da luz da cura)
const peitoCama = () => { const [x, y] = camaPx(300, 560, _cama.th); return ptAdereco(CAMA2D, x, y); };
// o brilho da CURA atrás do peito desenhado no catre (atrás do plano do desenho: sai pelas bordas do tronco; a cor do desenho nunca muda: regra 194)
let _brilhoCama = false;
function brilhoCama(kk) { if (kk <= 0.01 || !_cama) return; const P = atras(peitoCama(), 0.08);
  glowT('q', P.x, P.y, P.z, 0.75, 0.9 * kk, 0.8); glowT('q', P.x, P.y - 0.05, P.z, 1.1, 0.45 * kk, 1.1); if (kk > 0.25) _brilhoCama = true; }
// ——— a CASA DO CENTURIÃO em Cafarnaum (x = 1600), de dia: o chão de terra batida, a casa grande de barro claro com a PORTA (vão escuro), oliveiras, arbustos,
//     a muralha da cidade e os morros ao fundo (o visual da aldeia de 087/099) ———
const CASA_C = [HX - 0.6, -3.6, 9.0, 2.9, 4.2, '#ead6b0'];   // (x, z, largura, altura, fundo, cor): a frente em z = −1,5
const PORTA_C = V3(HX - 2.3, 0, -1.48);
const TORRES_HON = new URLSearchParams(location.search).get('teste') === 'arestaTorre';
const MURO_L = new URLSearchParams(location.search).get('teste') === 'muroPonta' ? 64 : 130;   // [revisão v111 3 · regra 109] a muralha LONGA (as pontas fora de todo quadro); o caso muroPonta devolve a de 64 m (a ponta atrás da cabeça do d4 no 09)
//   // [110 · regra 109] a muralha de Tiro SEM as torres (as quinas atravessavam as cabeças); só o caso de teste as devolve
{ add(scene, new THREE.Mesh(box(60, 0.06, 60), toon('#ffffff', { map: terraTx('#d8bc88', 12) })), HX, 0, -6, 0);
  { const [x, z, w, h, d, c] = CASA_C; add(scene, new THREE.Mesh(box(w, h, d), toon(c)), x, h / 2, z, 0.04); add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, h + 0.1, z, 0.03); }   // [revisão v111 · regra 68] a casa da cananeia SEM as janelas pintadas (a fatia de janela na borda do 22)
  add(scene, new THREE.Mesh(box(1.3, 2.3, 0.05), new THREE.MeshBasicMaterial({ color: '#3a2418' })), PORTA_C.x, 1.15, PORTA_C.z, 0);
  add(scene, new THREE.Mesh(box(1.6, 0.16, 0.2), toon('#8a5a34')), PORTA_C.x, 2.36, PORTA_C.z + 0.05, 0.02);   // a verga de madeira
  morros(HX, -80, 6, 170); cidade(TORRES_HON ? HX + 4 : HX - 12, -30, 1.0, MURO_L, TORRES_HON, TORRES_HON);   // [revisão v111] o portão em HX − 12 (longe da rua), a muralha mais longa
  oliveira(HX - 10.5, -4.0, 1.05); oliveira(HX + 14.0, -6.0, 1.1); arbusto(HX + 5.2, -1.2, 1.1); arbusto(HX - 6.6, -1.0, 1.0); }
// a praça de Jerusalém de 101 vira a rua de Cafarnaum (a MURALHA ao fundo, de 085)
const TORRES_ON = new URLSearchParams(location.search).get('teste') === 'arestaTorre';   // [2ª revisão v108 · regra 109] a muralha SEM as torres e sem as casas por cima (as quinas delas atravessavam as cabeças em quase todos os planos da praça); só o caso de teste as devolve
cidade(AX, -26, 1.0, 40, TORRES_ON, TORRES_ON);
// ═════════ [107] a PRAÇA DO MERCADO em Jerusalém (x = 800, a praça de 085/099/101 com a MURALHA ao fundo): a FONTE de pedra (o bico de onde a ÁGUA cai na pia),
//   a BANCA do vendedor (leite, vinho e pão, de graça) e a BANCA do mercador (vasos enfeitados e VAZIOS: "o que não resolve") ═════════
const FX = AX + 2.6, FZ = -2.7;                  // a parede da fonte (frente em z = FZ + 0.225)
const PIA = V3(FX, 0, -2.05), PIA_H = 0.62;      // a pia de pedra (1,8 × 0,62 × 0,8): a frente em z = −1,65
const BICO = V3(FX - 0.40, 1.30, -1.98);         // a ponta do bico: a água cai daqui
const VC = V3(AX - 2.55, 0, -2.0), VC_H = 0.95;  // a banca do VENDEDOR (frente em z = −1,7)
const MC = V3(AX + 6.6, 0, -2.0), MC_H = 0.95;   // a banca do MERCADOR
const LEITE = V3(VC.x - 0.38, VC_H, VC.z + 0.08);   // a tigela de LEITE na banca (do lado do vendedor)
const FONTE = new THREE.Group(); scene.add(FONTE);
const aguaMat = toon('#4aa8ec', { emissive: new THREE.Color('#2a78c8'), emissiveIntensity: 0.25 });
const aguaTx = textura('#58b2f0', g => { for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(230,248,255,${.25 + rnd(i) * .35})`; g.lineWidth = 5 + rnd(i * 3) * 6; g.beginPath(); const y = rnd(i * 7) * 512, x = rnd(i * 11) * 512; g.ellipse(x, y, 30 + rnd(i) * 60, 8 + rnd(i * 5) * 10, 0, 0, 7); g.stroke(); } }, 1);
{ const pedra = toon('#ffffff', { map: pedraTx });
  OBST.push({ m: add(FONTE, new THREE.Mesh(box(2.6, 1.9, 0.45), pedra), FX, 0.95, FZ, 0.03), o: 'parede da fonte' });   // a parede de pedra da fonte
  add(FONTE, new THREE.Mesh(box(2.8, 0.18, 0.6), toon('#c8b496')), FX, 1.99, FZ, 0.025);              // o capitel
  const pia = add(FONTE, new THREE.Mesh(box(1.8, PIA_H, 0.8), pedra), PIA.x, PIA_H / 2, PIA.z, 0.03);  // a PIA
  OBST.push({ m: pia, o: 'pia da fonte' });
  const agua = new THREE.Mesh(box(1.62, 0.03, 0.62), toon('#ffffff', { map: aguaTx, emissive: new THREE.Color('#2a6ab0'), emissiveIntensity: 0.18 }));
  agua.position.set(PIA.x, PIA_H + 0.005, PIA.z); FONTE.add(agua);                                     // a água da pia, até a borda (com ondinhas claras)
  for (const [w, d, dx, dz] of [[1.8, 0.09, 0, 0.355], [1.8, 0.09, 0, -0.355], [0.09, 0.8, 0.855, 0], [0.09, 0.8, -0.855, 0]]) add(FONTE, new THREE.Mesh(box(w, 0.07, d), toon('#c8b496')), PIA.x + dx, PIA_H + 0.035, PIA.z + dz, 0.012);   // a borda da pia
  const bico = new THREE.Mesh(cil(0.055, 0.07, 0.72, 12), toon('#9c8468')); bico.rotation.x = Math.PI / 2; add(FONTE, bico, BICO.x, BICO.y, FZ + 0.225 + 0.33, 0.012);   // o BICO de pedra
  add(FONTE, new THREE.Mesh(esfera(0.13, 14, 10), toon('#b89c7a')), BICO.x, BICO.y, FZ + 0.24, 0.012); }
// o JATO: um fio d'água contínuo do bico até a pia (ou até a MÃO em concha de quem enche, regra 98: a ponta do jato nunca aparece — termina atrás da mão)
const JATO = new THREE.Group(); FONTE.add(JATO);
const JATO_M = add(JATO, new THREE.Mesh(cil(0.045, 0.045, 1, 12), aguaMat), 0, 0, 0, 0.012);
const JATO_C = add(JATO, new THREE.Mesh(cil(0.014, 0.014, 1, 8), new THREE.MeshBasicMaterial({ color: '#e8f8ff' })), 0.014, 0, 0.04, 0);   // o brilho claro do fio
const RESPINGO = Array.from({ length: 6 }, () => add(FONTE, new THREE.Mesh(esfera(0.022, 8, 6), aguaMat), 0, -9, 0, 0.005));
const ANEL = add(FONTE, new THREE.Mesh(new THREE.RingGeometry(0.06, 0.085, 24), new THREE.MeshBasicMaterial({ color: '#e8f8ff', transparent: true, opacity: 0.8, side: THREE.DoubleSide })), 0, 0, 0, 0); ANEL.rotation.x = -Math.PI / 2;
let _jato = null;   // AUDIT: onde o jato termina neste quadro
function jatoAte(P, t, naPia = true) {   // o fio do bico até P; respingos e o anel só quando cai na pia
  const A = BICO.clone().add(V3(0, -0.06, 0)), L = A.distanceTo(P); JATO.visible = true;
  JATO.position.copy(A.clone().lerp(P, 0.5)); JATO.scale.set(0.6, L, 0.6);   /* [revisão v108] o fio mais FINO (o grosso lia como copo na palma) */ JATO.lookAt(P); JATO.rotateX(Math.PI / 2);
  _jato = { A, P: P.clone(), naPia };
  RESPINGO.forEach((m, i) => { const k = ((t * 2.4 + i / RESPINGO.length) % 1), sd = i % 2 ? 1 : -1; m.visible = naPia; m.position.set(P.x + sd * (0.04 + 0.12 * k), PIA_H + 0.02 + 0.10 * Math.sin(Math.PI * k), P.z + (i % 3 - 1) * 0.04); });
  ANEL.visible = naPia; ANEL.position.set(P.x, PIA_H + 0.025, P.z); ANEL.scale.setScalar(1 + 1.2 * ((t * 1.8) % 1)); ANEL.material.opacity = 0.8 * (1 - (t * 1.8) % 1); }
// as GOTAS que transbordam da mão em concha (só descem, da borda da mão até a pia: regras 12/98/164)
const GOTA_M = Array.from({ length: 5 }, () => add(scene, new THREE.Mesh(esfera(0.02, 8, 6), aguaMat), 0, -9, 0, 0.005));
let _gotasMao = [];
function transborda(P, t, o = 1, yFim = 0.04) { _gotasMao = []; GOTA_M.forEach((m, i) => { const k = (t * 2.2 + i / GOTA_M.length) % 1, sd = i % 2 ? 1 : -1; if (o <= 0.05) { m.visible = false; return; }
  m.visible = true; m.position.set(P.x + sd * 0.055, P.y - 0.03 - k * (P.y - yFim - 0.03), P.z); _gotasMao.push(m.position.clone()); }); }
// a POÇA na concha (a água vista DENTRO da mão: uma elipse azul na frente do cartão, presa à palma neste quadro)
const POCA_MAO = add(scene, new THREE.Mesh(new THREE.CircleGeometry(0.05, 20), new THREE.MeshBasicMaterial({ color: '#58b2f0' })), 0, -9, 0, 0); POCA_MAO.scale.set(1, 0.38, 1); POCA_MAO.renderOrder = 3;
// ——— as BANCAS: balcão de madeira com pano listrado; o do vendedor com a TIGELA DE LEITE, a JARRA de vinho (boca escura) e os PÃES; o do mercador com VASOS enfeitados e vazios ———
const BANCAS = new THREE.Group(); scene.add(BANCAS);
function banca(C, H, cor1, cor2) { const mad = toon('#8a5a34'), pano = textura(cor1, g => { g.fillStyle = cor2; for (let i = 0; i < 8; i++) g.fillRect(i * 64, 0, 30, 512); }, 2);
  const corpo = add(BANCAS, new THREE.Mesh(box(1.5, H - 0.06, 0.6), toon('#ffffff', { map: pano })), C.x, (H - 0.06) / 2, C.z, 0.02);
  add(BANCAS, new THREE.Mesh(box(1.62, 0.06, 0.7), mad), C.x, H - 0.03, C.z, 0.015);
  OBST.push({ m: corpo, o: 'banca' }); }
banca(VC, VC_H, '#e8d8b0', '#c8843a'); banca(MC, MC_H, '#d84a7a', '#f2c230');
// o LEITE: tigela de barro larga com o leite BRANCO à vista (a boca virada para cima; a câmera vê de cima o disco branco)
const TIG_LEITE = new THREE.Group(); BANCAS.add(TIG_LEITE); TIG_LEITE.position.copy(LEITE);
{ const perfil = [[0.05, 0], [0.13, 0.01], [0.19, 0.06], [0.215, 0.13], [0.22, 0.15], [0.20, 0.15], [0.19, 0.08], [0.12, 0.03], [0, 0.03]].map(([x, y]) => new THREE.Vector2(x, y));
  add(TIG_LEITE, new THREE.Mesh(new THREE.LatheGeometry(perfil, 28), toon('#b8743a', { side: THREE.DoubleSide })), 0, 0, 0, 0.012);
  add(TIG_LEITE, new THREE.Mesh(cil(0.198, 0.198, 0.012, 28), new THREE.MeshBasicMaterial({ color: '#fbf8f0' })), 0, 0.135, 0, 0.006); }
// a JARRA de vinho (barro, boca larga com o vinho ESCURO à vista) e os PÃES (achatados, dourado-castanhos, com cortes: regra 137)
const JARRA_V = new THREE.Group(); BANCAS.add(JARRA_V); JARRA_V.position.set(VC.x + 0.12, VC_H, VC.z - 0.02);
{ const perfil = [[0.0, 0], [0.11, 0.0], [0.15, 0.08], [0.16, 0.18], [0.12, 0.30], [0.10, 0.34], [0.115, 0.37], [0.10, 0.37], [0.085, 0.34]].map(([x, y]) => new THREE.Vector2(x, y));
  add(JARRA_V, new THREE.Mesh(new THREE.LatheGeometry(perfil, 24), toon('#c0703a', { side: THREE.DoubleSide })), 0, 0, 0, 0.012);
  add(JARRA_V, new THREE.Mesh(cil(0.088, 0.088, 0.01, 20), new THREE.MeshBasicMaterial({ color: '#4a1a3a' })), 0, 0.345, 0, 0.004); }
const PAES = [[0.48, 0.05], [0.62, -0.12], [0.34, -0.14]].map(([dx, dz], i) => { const G = new THREE.Group(); BANCAS.add(G); G.position.set(VC.x + dx, VC_H + 0.045, VC.z + dz); G.rotation.y = i * 0.7;
  add(G, new THREE.Mesh(elipG(0.15, 0.06, 0.11, 16, 10), toon('#c8843a')), 0, 0, 0, 0.01);
  for (const s of [-1, 0, 1]) add(G, new THREE.Mesh(box(0.025, 0.012, 0.13), toon('#f0d090')), s * 0.06, 0.055, 0, 0); return G; });
// os VASOS do mercador: enfeitados (listras vivas), BOCA aberta e vazia (sem nada dentro)
{ [[-0.5, 0.0, '#2fa8a0', 0.36], [-0.05, -0.1, '#e05a8a', 0.44], [0.42, 0.02, '#f2c230', 0.32]].forEach(([dx, dz, c, h]) => {
  const perfil = [[0, 0], [0.09, 0], [0.13, h * 0.35], [0.1, h * 0.8], [0.07, h], [0.085, h * 1.04], [0.065, h * 1.04], [0.055, h]].map(([x, y]) => new THREE.Vector2(x, y));
  const m = add(BANCAS, new THREE.Mesh(new THREE.LatheGeometry(perfil, 22), toon(c, { side: THREE.DoubleSide })), MC.x + dx, MC_H, MC.z + dz, 0.01);
  add(BANCAS, new THREE.Mesh(cil(0.06, 0.06, 0.006, 16), new THREE.MeshBasicMaterial({ color: '#2a1a12' })), MC.x + dx, MC_H + h * 1.03, MC.z + dz, 0); }); }
// as MOEDAS (3D, ouro com contorno): caem da palma de quem paga até a concha de quem recebe ("gastando dinheiro"); a da frente é o _dar
const MOEDAS3 = Array.from({ length: 3 }, () => { const m = add(scene, new THREE.Mesh(cil(0.032, 0.032, 0.008, 18), toon('#f2c230', { emissive: new THREE.Color('#8a6a10'), emissiveIntensity: 0.2 })), 0, -9, 0, 0.006); return m; });
const MOEDA_LEAD = new THREE.Object3D(); scene.add(MOEDA_LEAD);
// ——— [110] ELENCO: JESUS (o visual de 087/099/105), a CANANEIA (o manto PÚRPURA de Tiro, véu laranja, cílios: estrangeira e mãe), a FILHA (menina de túnica amarela,
//     cabelo comprido; acamada no catre 2D e, curada, de pé na porta), e os DOIS DISCÍPULOS (d1 de azul com barba curta; d4 de ferrugem, sem barba).
//     Os cartões de 105/107 ficam definidos (a auditoria herdada os conhece) e nunca aparecem ———
const ELENCO = {
  paulo: { pele: '#d9a87e', manto: '#7a2236', barra: '#e8b830', faixa: '#1e1a22', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },   // [113] o de 103 (fora de cena)
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  cana: { pele: '#c08a62', manto: '#7a2f78', barra: '#f2c230', faixa: '#f2c230', cabelo: '#1e1612', estilo: 'longo', capuz: '#e8823a', cilios: true },
  filha: { pele: '#c08a62', manto: '#f2d68a', faixa: '#7a2f78', cabelo: '#1e1612', estilo: 'longo', cilios: true },
  d1: { pele: '#d9a87e', manto: '#4f78b0', faixa: '#e8d8b0', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  d4: { pele: '#b98a62', manto: '#b8642e', faixa: '#e8dcc0', cabelo: '#1e1612', estilo: 'curto' },
  isaias: { pele: '#d9a87e', manto: '#3a6a9a', barra: '#e6d3b0', faixa: '#8a5a2a', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },   // [176] o profeta, de barba
  homem: { pele: '#c99a72', manto: '#2f8a86', faixa: '#e8d8b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  vend: { pele: '#b98a62', manto: '#5a3e96', faixa: '#f2e6c8', cabelo: '#1e1612', estilo: 'curto', turbante: '#f2ead8', turbante2: '#5a3e96' },
  merc: { pele: '#e2b48c', manto: '#8a3a6a', barra: '#f2c230', faixa: '#f2c230', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  centuriao: { pele: '#d9a47a', manto: '#b8402e', barra: '#e8c050', faixa: '#5a3420', capa: '#7a1e2a', capacete: '#d8b048', penacho: '#c0302a', cabelo: '#2a1d16', estilo: 'curto' },
  servo: { pele: '#c99a72', manto: '#e6d8b8', faixa: '#8a6a40', cabelo: '#2a1d16', estilo: 'curto' },
  s1: { pele: '#e2b48c', manto: '#a8483a', faixa: '#5a3420', capacete: '#c8a048', penacho: '#c0302a', cabelo: '#3a2418', estilo: 'curto' },
  s2: { pele: '#b98a62', manto: '#a8483a', faixa: '#5a3420', capacete: '#c8a048', penacho: '#c0302a', cabelo: '#1e1612', estilo: 'curto' },
  anc1: { pele: '#d9a87e', manto: '#6a5a8a', faixa: '#e8dcc0', cabelo: '#d8d4cc', estilo: 'curto', barba: '#ece8e0', rugas: true },
  anc2: { pele: '#c99a72', manto: '#4a7a6a', faixa: '#e8d8b0', cabelo: '#c8c4bc', estilo: 'curto', barba: '#e4e0d8', rugas: true },
  am1: { pele: '#d0a07a', manto: '#a8583a', faixa: '#e8d8b0', cabelo: '#2a1d16', estilo: 'curto' },
  am2: { pele: '#b98a62', manto: '#c8843a', faixa: '#5a3420', cabelo: '#1e1612', estilo: 'curto' },
  d2: { pele: '#c99a72', manto: '#b0583a', barra: '#e6d3b0', faixa: '#5a3420', cabelo: '#2a1d16', estilo: 'longo' },
  d3: { pele: '#e2b48c', manto: '#5a8a4a', faixa: '#f2e6c8', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  d5: { pele: '#d0a07a', manto: '#5e7a34', faixa: '#e8d8b0', cabelo: '#76726e', estilo: 'curto', barba: '#6e6a66' },   // [v181 r2] túnica verde-oliva, barba grisalha (cinza escuro: o cinza claro sumia na pele)
  velho: { pele: '#d9a87e', manto: '#8a7a5a', faixa: '#e8dcc0', cabelo: '#c8c4bc', estilo: 'curto', barba: '#e4e0d8', rugas: true },
  a1: { pele: '#c99a72', manto: '#c86a4a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8b860', cilios: true },
  a2: { pele: '#8a5a3e', manto: '#d8862a', faixa: '#3a2a6a', cabelo: '#141018', estilo: 'curto', barba: '#141018', turbante: '#f2ead8', turbante2: '#c8402a' },
  a3: { pele: '#e2b48c', manto: '#c83a6a', faixa: '#f2c230', cabelo: '#6a3a1a', estilo: 'curto' },
};
const DISC = [];
const HD = { paulo: 2.4, jesus: 2.4, cana: 2.4, filha: 2.0, d1: 2.0, d4: 2.0, isaias: 1.6, homem: 1.6, vend: 1.6, d3: 1.6, d5: 1.6, a1: 1.6 };
// [regras 109/120] as quinas verticais de TODAS as casas que aparecem ao ar livre entram na AUDIT da aresta sobre a cabeça (as casas da praça ficam atrás da muralha)
const CASAS_A = [];
// [2ª revisão v108 · regra 109] as TORRES da muralha (2,6 × 6,0 × 2,6 m em AX ± 4,2; z −25,8) e as casas que aparecem POR CIMA do muro (as de cidade(AX, −26)) entram na checagem
//   da aresta sobre a cabeça: a quina da torre terminava no topo da cabeça de d3 o plano 21 inteiro (fio de marionete)
const TORRES_A = [-1, 1].map(sg => [AX + sg * 4.2, -25.8, 2.6, 6.0, 2.6]);
const CASAS_MURO = []; for (let i = 0; i < 7; i++) { const cx = AX + (i - 3) * 3.4 + (rnd(i * 3) - 0.5), h = 4.6 + rnd(i * 7) * 2.2, cz = -26 - (3 + rnd(i * 5) * 4);
  if (Math.abs(cx - AX) < 2.5) continue; CASAS_MURO.push([cx, cz, 2.6, h, 2.4]); }
const PORTAO_A = [AX, -25.28, 2.0, 2.1, 0.06];   // o PORTÃO em arco (vão escuro): os lados VERTICAIS (até 2,3 m, onde começa o arco) também entram
CASAS_A.push(PORTAO_A, ...(TORRES_ON ? [...TORRES_A, ...CASAS_MURO] : []));
const arestaY0 = (c, sz) => CASAS_MURO.includes(c) || (TORRES_A.includes(c) && sz < 0) ? 4.75 : 0;   // as casas por cima do muro e as quinas de TRÁS das torres: só a parte ACIMA das ameias (4,75 m) aparece
// ═════════ [110] LUGARES ═════════
// ——— a RUA da região de Tiro e Sidom (x = 1600, a casa de barro de 105 = a CASA DA CANANEIA, a porta em PORTA_C): a muralha ao fundo SEM torres e SEM as casas por cima
//     (só o portão: regras 109/120), palmeiras e oliveiras longe das cabeças. As quinas da casa, os lados da PORTA e os do PORTÃO entram na checagem da aresta (R1) ———
const PORTA_A = [PORTA_C.x, PORTA_C.z, 1.3, 2.3, 0.05];
const GX_H = TORRES_HON ? HX + 4 : HX - 12;   // (o caso arestaTorre põe o portão e as torres de volta onde eram reprovados)
//   // [revisão v111 · regra 109] o PORTÃO da muralha longe da rua (em HX + 4 o arco escuro ficava atrás das cabeças nos planos 04–11)
const PORTAO_H = [GX_H, -29.28, 2.0, 2.1, 0.06];
const ARCOS_H = [[GX_H, -29.24]];   // [revisão v111] o vão escuro do portão (o retângulo + o arco em z −29,24) entra na AUDIT do arco (A1)
const TORRES_H = [-1, 1].map(sg => [GX_H + sg * 4.2, -29.8, 2.6, 6.0, 2.6]);
const MURO_H = [TORRES_HON ? HX + 4 : HX - 12, -30, MURO_L, 4.75, 1.4];   // [revisão v111 3] a MURALHA (com as ameias) entra nas ARESTAS: as pontas não podem cair sobre cabeça nenhuma
CASAS_A.push(CASA_C, PORTA_A, PORTAO_H, MURO_H, ...(TORRES_HON ? TORRES_H : []));
const RX = HX + 8.0, RZ0 = 0.4;   // o trecho da RUA onde Jesus passa e ela se ajoelha (à direita da casa: nenhuma quina atrás das cabeças)
// ——— o QUARTO (x = −900, de 105): a MESA da casa no canto do fundo à direita (tampo de madeira com a toalha clara caída na frente, o PÃO e a tigela em cima)
//     e o CACHORRINHO da casa; as MIGALHAS caem da BORDA DA MESA até o chão (nunca de boca nenhuma: pedido + regras 12/107) ———
const MESA_Q = V3(TX + 2.3, 0, -2.15), MESA_QH = 0.74, MESA_QD = 0.66;   // o centro do tampo (1,2 × 0,66 m); a borda da FRENTE em z = MESA_Q.z + 0,33
const MESA_G = new THREE.Group(); scene.add(MESA_G);
{ const mad = toon('#8a5a34'), toalha = textura('#f4ead2', g => { g.strokeStyle = 'rgba(200,120,60,.55)'; g.lineWidth = 14; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, 60 + i * 120); g.lineTo(512, 60 + i * 120); g.stroke(); } }, 1);
  add(MESA_G, new THREE.Mesh(box(1.2, 0.06, MESA_QD), mad), MESA_Q.x, MESA_QH - 0.03, MESA_Q.z, 0.02);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(MESA_G, new THREE.Mesh(box(0.07, MESA_QH - 0.06, 0.07), mad), MESA_Q.x + sx * 0.53, (MESA_QH - 0.06) / 2, MESA_Q.z + sz * 0.26, 0.015);
  add(MESA_G, new THREE.Mesh(box(0.9, 0.012, MESA_QD + 0.02), toon('#ffffff', { map: toalha })), MESA_Q.x, MESA_QH + 0.006, MESA_Q.z, 0.008);              // a toalha no tampo
  add(MESA_G, new THREE.Mesh(box(0.9, 0.16, 0.012), toon('#ffffff', { map: toalha })), MESA_Q.x, MESA_QH - 0.07, MESA_Q.z + MESA_QD / 2 + 0.012, 0.008);   // a aba caída na frente
  const pao = new THREE.Group(); MESA_G.add(pao); pao.position.set(MESA_Q.x + 0.12, MESA_QH + 0.05, MESA_Q.z + 0.08); pao.rotation.y = 0.3;   // o PÃO achatado, dourado-castanho, com cortes (regra 137)
  add(pao, new THREE.Mesh(elipG(0.17, 0.06, 0.12, 16, 10), toon('#c8843a')), 0, 0, 0, 0.01);
  for (const s of [-1, 0, 1]) add(pao, new THREE.Mesh(box(0.025, 0.012, 0.14), toon('#f0d090')), s * 0.07, 0.055, 0, 0);
  const tig = [[0.05, 0], [0.11, 0.01], [0.15, 0.06], [0.16, 0.09], [0.14, 0.09], [0.13, 0.05], [0.09, 0.025], [0, 0.025]].map(([x, y]) => new THREE.Vector2(x, y));
  add(MESA_G, new THREE.Mesh(new THREE.LatheGeometry(tig, 22), toon('#b8743a', { side: THREE.DoubleSide })), MESA_Q.x - 0.3, MESA_QH + 0.012, MESA_Q.z - 0.06, 0.01); }
// o CACHORRINHO (fofo: cabeça grande e redonda, focinho claro, olhos com brilho, orelhas caídas, rabinho que abana); ry = 0 olha para +x. come 0..1 = a cabeça desce até o chão
const SOMBRA_C = new THREE.MeshBasicMaterial({ color: '#2a1a10', transparent: true, opacity: 0.25, depthWrite: false });
function mkCachorrinho(cor, claro, escuro) {
  const G = new THREE.Group(); scene.add(G); const c1 = toon(cor), c2 = toon(claro), c3 = toon(escuro), esc = toon('#2a1c18');
  const sombra = new THREE.Mesh(new THREE.CircleGeometry(0.42, 20), SOMBRA_C); sombra.rotation.x = -Math.PI / 2; sombra.position.y = 0.012; sombra.scale.set(1.05, 0.5, 1); G.add(sombra);
  add(G, new THREE.Mesh(esfera(1, 20, 14), c1), -0.02, 0.36, 0, 0.025).scale.set(0.30, 0.19, 0.19);   // o corpo roliço
  add(G, new THREE.Mesh(esfera(1, 16, 10), c2), 0.04, 0.30, 0, 0).scale.set(0.22, 0.12, 0.16);         // a barriga clara
  const pernas = []; for (const [dx, dz] of [[-0.18, 0.1], [-0.18, -0.1], [0.16, 0.1], [0.16, -0.1]]) { const p = new THREE.Group(); p.position.set(dx, 0.26, dz); G.add(p);
    add(p, new THREE.Mesh(cil(0.055, 0.05, 0.24, 10), c1), 0, -0.12, 0, 0.012); add(p, new THREE.Mesh(esfera(0.062, 12, 10), c2), 0.012, -0.235, 0, 0.008).scale.set(1.2, 0.8, 1.1); pernas.push(p); }
  const N = new THREE.Group(); N.position.set(0.20, 0.46, 0); G.add(N);   // o PESCOÇO (pivô da cabeça)
  const Hd = new THREE.Group(); Hd.position.set(0.10, 0.08, 0); N.add(Hd);
  add(Hd, new THREE.Mesh(esfera(0.19, 20, 16), c1), 0, 0, 0, 0.016);
  add(Hd, new THREE.Mesh(esfera(1, 16, 12), c2), 0.15, -0.06, 0, 0.012).scale.set(0.10, 0.075, 0.095);   // o focinho claro
  add(Hd, new THREE.Mesh(esfera(0.034, 10, 8), esc), 0.245, -0.035, 0, 0.006);                                // o nariz
  for (const s of [-1, 1]) {
    const o = add(Hd, new THREE.Mesh(esfera(1, 12, 10), c3), -0.09, -0.02, s * 0.15, 0.01); o.scale.set(0.06, 0.13, 0.035); o.rotation.x = s * 0.3;   // a orelha CAÍDA
    add(Hd, new THREE.Mesh(esfera(0.045, 12, 10), new THREE.MeshBasicMaterial({ color: '#fff6e0' })), 0.145, 0.06, s * 0.095, 0.006);   // o olho (branco)
    add(Hd, new THREE.Mesh(esfera(0.03, 10, 8), new THREE.MeshBasicMaterial({ color: INK })), 0.17, 0.065, s * 0.1, 0);              // a pupila
    add(Hd, new THREE.Mesh(esfera(0.011, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.19, 0.08, s * 0.105, 0); }        // o brilho do olho
  const rabo = new THREE.Group(); rabo.position.set(-0.30, 0.42, 0); G.add(rabo);
  add(rabo, new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0, 0, 0), V3(-0.08, 0.06, 0), V3(-0.12, 0.14, 0), V3(-0.08, 0.2, 0)]), 12, 0.03, 8, false), c1), 0, 0, 0, 0.01);
  G.visible = false; return { G, N, H: Hd, pernas, rabo }; }
const CAO = mkCachorrinho('#c8945a', '#f6e6c8', '#8a5a34');
const CAO_P = V3(MESA_Q.x - 0.24, 0, MESA_Q.z + 0.44), CAO_S = 0.62;   // no chão, junto da borda da mesa (o tampo por cima dele), de PERFIL para a câmera do insert (regra 186)
let _cao = null;   // AUDIT: o cachorrinho neste quadro ({ boca, come })
// come 0..1: a cabeça desce até o chão (comendo); mord = a mordiscada (0..1); olha = a cabeça erguida para a mesa
function cachorrinho(t, ry, come = 0, olha = 0, passo = 0) { const C = CAO; C.G.visible = true; C.G.position.copy(CAO_P); C.G.position.x += 0.16 * Math.cos(ry) * passo; C.G.position.z -= 0.16 * Math.sin(ry) * passo;   // passo 0..1: um passinho de 16 cm até as migalhas
  const trota = passo > 0.01 && passo < 0.99; C.pernas.forEach((p, i) => p.rotation.set(0, 0, trota ? 0.45 * Math.sin(t * 22 + (i === 0 || i === 3 ? 0 : Math.PI)) : 0)); C.G.rotation.set(0, ry, 0); C.G.scale.setScalar(CAO_S);
  const mord = come > 0.95 ? 0.5 + 0.5 * Math.sin(t * 13) : 0;
  C.N.rotation.set(0, 0, -1.05 * come - 0.08 * mord + 0.35 * olha);   // ao comer o pescoço ESTICA para a frente (o focinho chega às migalhas) C.H.rotation.set(0, 0, 0.25 * come);
  C.rabo.rotation.set(0, Math.sin(t * 11) * 0.45, 0); C.G.updateMatrixWorld(true);
  const boca = C.H.localToWorld(V3(0.24, -0.09, 0)); _cao = { boca, come }; return boca; }
// as MIGALHAS da MESA: cada uma escorrega da borda da frente do tampo e CAI até o chão, na frente do focinho; o cachorrinho come as que já estão no chão (somem sob o focinho)
const MIG_DT = [0, 0.07, 0.11, 0.2, 0.24, 0.33, 0.38, 0.46];   // [revisão v111 3 · regra 35] intervalos DESIGUAIS (nada de colar em fila)
const MIG_MESA = Array.from({ length: 8 }, (_, i) => ({ t0: 45.04 + MIG_DT[i], x: MESA_Q.x + [0.17, 0.30, 0.21, 0.27, 0.19, 0.32, 0.24, 0.28][i], vx: [0, 0.03, -0.01, 0.02, 0, 0.02, 0.01, -0.02][i], dz: 0.03 + 0.14 * rnd(i * 5 + 2), come: 46.9 + i * 0.2 }));   // espalhadas em x e em z, cada uma com um desvio de lado na queda   // todas caem ANTES de ele baixar a cabeça (nada cai junto do focinho)
function migalhasMesa(t, boca) { _migReg = []; MIG_MESA.forEach((g, i) => { const m = MIGALHAS[i], a = t - g.t0; if (a < 0 || t >= g.come) return;
  const zb = MESA_Q.z + MESA_QD / 2 + 0.03, y0 = MESA_QH + 0.025, tq = Math.sqrt((y0 - 0.02) / 4.9), k = Math.min(1, a / tq);
  const y = Math.max(0.02, y0 - 4.9 * a * a), x = g.x + g.vx * k, z = zb + g.dz * k;
  m.visible = true; m.position.set(x, y, z); m.rotation.set(i, i * 2, i * 3); m.userData.o = V3(g.x, y0, zb); m.userData.mesa = true; m.updateMatrixWorld(); _migReg.push(m); }); }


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
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, e: p.e, anda: p.walk !== undefined && !p.sacode, lean: p.lean || 0, bob: p.bob || 0, cima: p.cima || 0,
    look: p.look || 0, cabeca: p.cabeca || 0, obede: !!p.obede, obedeEsc: p.obedeEsc ?? (p.obede ? 0.6 : 0), arms: { armL: p.armL ?? 0.2, bendL: p.bendL ?? 0.12, armR: p.armR ?? 0.2, bendR: p.bendR ?? 0.12 } };   // [064] campos da AUDIT de carinho/bebê
  Object.assign(_pose[k], { palmasK: p.palmasK === undefined ? 1 : p.palmasK, cajado: !!p.cajado, carta: !!p.carta, lanca: p.lanca !== undefined && p.lanca !== null, desc: !!p.pesDescalcos, concha: p.concha || null, segura: !!(p.pao || p.paoMao || p.calice || p.segura), palmas: p.palmas || null, dedo: !!p.dedo, blink: !!p.blink, frente: p.bracoFrente || null, luz: !!ELENCO[k].luz, aceno: p.aceno || 0, nega: p.nega || 0, queixo: p.queixo || 0, ergue: p.ergue || 0, ora: !!p.ora, solas: p.solas || false, calice: p.calice || null, caliceFrente: !!p.caliceFrente, rubor: p.rubor || 0, moedas: p.moedas || null, paoMao: p.paoMao || null, abracaSaco: p.sacoAbraco !== undefined, bebeAcordado: !!p.bebeAcordado, obedeY: p.obedeY || 0, obedeX: p.obedeX || 0, bracoNu: !!p.bracoNu, semOrelhas: !!p.semOrelhas, decreto: !!p.decreto, perg: !!p.pergaminho, perfil: p.perfil || 0, gira: p.gira || 0, estreita: p.estreita || 0, barriga: !!p.barriga });   // [085] AUDIT do bebê (sempre dormindo, no colo, manto fechado)   // [077] ora: mãos postas de propósito   // [075] rosto real (lágrimas)   // [070] segura (ovelhinha), palmas e dedo (AUDIT de ameaça)   // [066] AUDIT de "receber"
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
const topoCartao = k => poseCartao(k, 300, 150);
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
// quem a frase cita entra no _foco (regra 52)
const CITA = [
  [0.08, 0.48, ['isaias']],                   // "isaías"
  [8.00, 8.40, ['isaias']],                   // "ele vira"
  [13.28, 13.68, ['velho']],                  // "abraão"
  [16.08, 16.16, ['isaias']],                 // "ele cutuca"
  [31.81, 31.84, ['isaias']],                 // "ele puxa"
  [41.12, 41.20, ['isaias']],                 // "ele entrega"
  [55.63, 55.68, ['isaias']],                 // "ele admite"
  [33.55, 38.84, ['anc1', 'd3']],             // [v181 r2 · c6] o povo da lembrança que olha a luz (15 e 16)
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
const CARINHO_PROIBIDO = ['sopra', 'calmo', 'falaCalmo', 'corajoso', 'falaCorajoso', 'sorrisoFalso', 'disfarca', 'confuso', 'falaConfuso', 'semi', 'falaSereno'];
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
    const [gx, gy, gz] = proj(m.position.x, m.position.y, m.position.z), raz = Math.max(m.scale.x, m.scale.y) / Math.min(m.scale.x, m.scale.y);
    if (gz < 1 && Math.abs(gx) < 1 && Math.abs(gy) < 1 && raz < 1.6 && !atrasDeCartao(m.position, vis)) res.caixas.push(`LUZ DIVINA EM DISCO (${tp === 'p' ? 'Pai' : 'Espírito'}) no quadro`);
    const dG = cam.position.distanceTo(m.position), f = 1 / Math.tan(cam.fov * Math.PI / 360) / Math.max(0.3, dG);
    const rx = 0.3 * m.scale.x * f / (W / H), ry = 0.3 * m.scale.y * f;
    for (const k of _foco) { if (!cards[k].m.visible) continue; const T = topoCartao(k), Hp = proj(T.x, T.y + 0.08, T.z);
      if (((Hp[0] - gx) / rx) ** 2 + ((Hp[1] - gy) / ry) ** 2 < 1) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); }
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
    if (C.poca && !C.poca.visible) res.caixas.push('COLUNA de luz sem a poça no chão'); }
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
      if (C.poca) { const q = proj(C.poca.position.x, C.poca.position.y, C.poca.position.z); if (!C.poca.visible || q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 0.98) res.caixas.push('COLUNA de luz sem a POÇA à vista (em close vira antena: regra 128)'); }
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
    for (const o of OBST) { if (!o.m || !visivel(o.m)) continue; const cb = caixaTela([o.m]); if (!cb) continue; const dO = prof(o.m.position);
      for (const [k, c] of vis) { if (dO > prof(c.m.position)) continue; const A = poseCartao(k, 190, 455), Bq = poseCartao(k, 410, 760), a = proj(A.x, A.y, A.z), b = proj(Bq.x, Bq.y, Bq.z);
        const x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]), y0 = Math.min(a[1], b[1]), y1 = Math.max(a[1], b[1]), ov = Math.max(0, Math.min(x1, cb.x1) - Math.max(x0, cb.x0)) * Math.max(0, Math.min(y1, cb.y1) - Math.max(y0, cb.y0)) / Math.max(1e-6, (x1 - x0) * (y1 - y0));
        if (ov >= 0.3) { res.caixas.push(`${o.o} em primeiro plano cobre ${(ov * 100).toFixed(0)}% do tronco de ${k}`); break; } } }
    // (M1 · regras 112/119) as MIGALHAS ficam no chão ou no banco (nunca paradas no ar)
    for (const m of _migReg) { if (!m.visible) continue; const py = m.userData.py, pt = m.userData.pt; m.userData.py = m.position.y; m.userData.pt = _t; if (pt !== undefined && Math.abs(_t - pt - 1 / 30) < 0.005 && Math.abs(m.position.y - py) < 0.0005 && m.position.y > 0.05 && Math.abs(m.position.y - BANCO_H - 0.012) > 0.02) { res.caixas.push('MIGALHA parada no ar'); break; } }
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
// [110 · regras 15/99/111] TABELA DE LUMINÂNCIA: a rua de Tiro (de 105: cafar), o quarto da filha (de 105) e o dourado da imagem dos cachorrinhos (lembraQ)
Object.assign(AMB, {
  cafar: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.25, kc: '#fff0d4', ki: 1.0, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
  cafarC: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.45, kc: '#fff0d4', ki: 1.15, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
  cafarW: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.08, kc: '#fff0d4', ki: 0.86, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
  quarto: { top: '#1a2050', hor: '#3a4878', hs: '#ffe0b8', hg: '#5a3a2a', hi: 2.5, kc: '#ffc890', ki: 1.7, luz: '#fff4e8', fog: '#3a2a20', nuv: '#5a4a60' },
  cafarP: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.9, kc: '#fff0d4', ki: 1.5, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
  quartoA: { top: '#1a2050', hor: '#3a4878', hs: '#ffe0b8', hg: '#5a3a2a', hi: 2.15, kc: '#ffc890', ki: 1.45, luz: '#fff4e8', fog: '#3a2a20', nuv: '#5a4a60' },
  lembraQ: { top: '#c0904c', hor: '#f0d8a0', hs: '#ffe8c0', hg: '#8a6a40', hi: 2.4, kc: '#ffd890', ki: 1.6, luz: '#fff0d8', fog: '#e8d0a0', nuv: '#fff4e0' },
});
// [176 · W13] KEYS_I montada do JSON (177_livro-do-profeta-isaias-63-16b-17-19b-64-2b-7_timestamps.json) com TODAS as palavras de 2+ letras da fala (sem buraco: a última também é chave, regra 187)
const KEYS_I = [[0.081,0.481],[0.561,0.641],[0.761,0.881],[0.961,1.281],[1.334,1.441],[1.601,2.121],[2.161,2.241],[2.321,2.481],[2.561,3.121],[3.201,3.601],[3.761,3.921],[4.001,4.081],[4.121,4.241],[4.321,5.361],[5.441,5.521],[5.601,5.681],[5.761,5.921],[6.041,6.641],[6.681,6.801],[7.001,7.761],[7.841,7.961],[8.001,8.161],[8.241,8.401],[8.481,8.641],[8.721,8.881],[9.441,9.861],[9.881,9.921],[10.081,10.401],[10.481,10.961],[11.041,11.201],[11.281,11.841],[11.961,12.321],[12.401,12.961],[13.041,13.201],[13.281,13.681],[13.788,14.001],[14.081,14.321],[14.361,14.481],[14.561,14.641],[14.721,15.441],[15.521,15.681],[15.761,16.001],[16.081,16.161],[16.241,17.121],[17.148,17.201],[17.281,17.361],[17.441,17.521],[17.601,17.761],[17.921,18.081],[18.121,18.321],[18.361,18.401],[18.481,18.881],[19.201,19.441],[19.521,19.841],[19.921,20.508],[20.641,20.801],[20.881,21.521],[21.561,21.841],[21.921,22.081],[22.121,22.321],[22.481,22.921],[22.961,23.201],[23.281,23.601],[23.641,23.681],[23.761,23.841],[23.921,24.641],[24.841,25.201],[25.441,26.108],[26.241,26.401],[26.441,26.481],[26.561,26.961],[27.041,27.121],[27.161,27.361],[27.441,27.521],[27.641,27.761],[27.801,28.081],[28.161,28.774],[28.828,28.881],[28.961,29.121],[29.161,29.361],[29.441,29.761],[29.841,30.001],[30.041,30.481],[30.521,30.641],[30.721,30.881],[31.041,31.601],[31.807,31.841],[31.921,32.161],[32.241,32.561],[32.641,32.721],[32.761,32.801],[32.881,32.961],[33.041,33.541],[33.561,33.761],[33.841,33.921],[34.001,34.534],[34.588,34.641],[34.721,35.201],[35.281,36.041],[36.081,36.241],[36.281,36.361],[36.401,36.561],[36.641,37.121],[37.281,37.441],[37.521,37.841],[37.921,38.161],[38.201,38.241],[38.401,38.801],[38.881,38.961],[39.041,39.441],[39.521,40.481],[40.55,40.641],[40.681,40.721],[40.801,41.041],[41.121,41.201],[41.281,41.601],[41.681,42.001],[42.081,42.241],[42.321,42.361],[42.401,43.228],[43.361,43.601],[43.721,43.921],[44.001,44.241],[44.281,44.641],[44.801,45.481],[45.521,45.601],[45.681,45.761],[45.841,45.921],[46.001,46.681],[46.801,47.441],[47.481,47.521],[47.641,47.801],[47.841,48.001],[48.028,48.481],[48.641,48.988],[49.014,49.121],[49.241,50.121],[50.401,50.721],[50.801,50.881],[51.001,51.361],[51.441,51.681],[51.721,52.161],[52.201,52.401],[52.481,52.721],[52.801,53.041],[53.121,53.201],[53.361,54.001],[54.881,54.961],[55.041,55.574],[55.628,55.681],[55.841,56.701],[56.761,57.041],[57.121,57.161],[57.201,57.281],[57.361,57.681],[57.721,57.761],[57.841,58.668],[58.694,58.721],[58.801,59.281],[59.321,59.441],[59.521,60.214],[60.361,60.481],[60.561,60.801],[60.881,61.361],[61.561,62.001],[62.081,62.161],[62.201,62.481],[62.561,62.801],[62.881,62.961],[63.001,63.041],[63.121,63.921],[63.961,64.001],[64.081,64.401],[64.441,64.481],[64.561,64.881],[64.961,65.681]];
const FALA_W = [[0.081,0.481,6],[0.561,0.641,2],[0.761,0.881,3],[0.961,1.281,7],[1.334,1.441,4],[1.601,2.121,4],[2.161,2.241,3],[2.321,2.481,6],[2.561,3.121,8],[3.201,3.601,2],[3.641,3.721,1],[3.761,3.921,5],[4.001,4.081,2],[4.121,4.241,4],[4.321,5.361,7],[5.441,5.521,4],[5.601,5.681,2],[5.761,5.921,3],[6.041,6.641,11],[6.681,6.801,4],[6.881,6.961,1],[7.001,7.761,4],[7.841,7.961,2],[8.001,8.161,3],[8.241,8.401,4],[8.481,8.641,3],[8.721,8.881,4],[8.961,9.041,1],[9.441,9.861,5],[9.881,9.921,2],[10.001,10.041,1],[10.081,10.401,5],[10.481,10.961,3],[11.041,11.201,5],[11.281,11.841,8],[11.961,12.321,5],[12.401,12.961,6],[13.041,13.201,6],[13.281,13.681,6],[13.788,14.001,3],[14.081,14.321,4],[14.361,14.481,4],[14.561,14.641,2],[14.721,15.441,5],[15.521,15.681,2],[15.761,16.001,4],[16.081,16.161,3],[16.241,17.121,6],[17.148,17.201,3],[17.281,17.361,3],[17.441,17.521,2],[17.601,17.761,5],[17.841,17.881,1],[17.921,18.081,5],[18.121,18.321,4],[18.361,18.401,2],[18.481,18.881,7],[18.961,19.001,1],[19.041,19.121,1],[19.201,19.441,7],[19.521,19.841,5],[19.921,20.508,4],[20.534,20.561,1],[20.641,20.801,2],[20.881,21.521,6],[21.561,21.841,5],[21.921,22.081,4],[22.121,22.321,4],[22.481,22.921,6],[22.961,23.201,4],[23.281,23.601,6],[23.641,23.681,2],[23.761,23.841,3],[23.921,24.641,7],[24.708,24.721,1],[24.761,24.801,1],[24.841,25.201,6],[25.281,25.361,1],[25.441,26.108,4],[26.134,26.201,1],[26.241,26.401,5],[26.441,26.481,2],[26.561,26.961,9],[27.041,27.121,2],[27.161,27.361,4],[27.441,27.521,3],[27.641,27.761,2],[27.801,28.081,5],[28.161,28.774,7],[28.828,28.881,4],[28.961,29.121,2],[29.161,29.361,5],[29.441,29.761,7],[29.841,30.001,4],[30.041,30.481,7],[30.521,30.641,4],[30.721,30.881,3],[31.041,31.601,4],[31.807,31.841,3],[31.921,32.161,4],[32.188,32.214,1],[32.241,32.561,7],[32.641,32.721,2],[32.761,32.801,3],[32.881,32.961,2],[33.041,33.541,3],[33.561,33.761,6],[33.841,33.921,2],[34.001,34.534,5],[34.588,34.641,2],[34.721,35.201,6],[35.281,36.041,6],[36.081,36.241,3],[36.281,36.361,3],[36.401,36.561,4],[36.641,37.121,8],[37.281,37.441,4],[37.521,37.841,4],[37.921,38.161,7],[38.201,38.241,2],[38.401,38.801,7],[38.881,38.961,4],[39.041,39.441,6],[39.521,40.481,8],[40.55,40.641,2],[40.681,40.721,3],[40.801,41.041,2],[41.121,41.201,3],[41.281,41.601,7],[41.628,41.654,1],[41.681,42.001,4],[42.081,42.241,4],[42.321,42.361,2],[42.401,43.228,8],[43.254,43.321,1],[43.361,43.601,5],[43.721,43.921,5],[44.001,44.241,3],[44.281,44.641,5],[44.801,45.481,5],[45.521,45.601,2],[45.681,45.761,3],[45.841,45.921,3],[46.001,46.681,5],[46.701,46.721,1],[46.801,47.441,9],[47.481,47.521,3],[47.641,47.801,3],[47.841,48.001,2],[48.028,48.481,6],[48.641,48.988,6],[49.014,49.121,3],[49.241,50.121,9],[50.161,50.201,1],[50.241,50.321,1],[50.401,50.721,5],[50.801,50.881,3],[51.001,51.361,7],[51.441,51.681,4],[51.721,52.161,5],[52.201,52.401,3],[52.481,52.721,3],[52.801,53.041,5],[53.121,53.201,2],[53.361,54.001,5],[54.881,54.961,2],[55.041,55.574,3],[55.628,55.681,3],[55.841,56.701,6],[56.761,57.041,7],[57.121,57.161,2],[57.201,57.281,2],[57.361,57.681,8],[57.721,57.761,2],[57.841,58.668,7],[58.694,58.721,2],[58.801,59.281,8],[59.321,59.441,3],[59.521,60.214,5],[60.268,60.321,1],[60.361,60.481,4],[60.561,60.801,6],[60.881,61.361,8],[61.561,62.001,6],[62.081,62.161,2],[62.201,62.481,4],[62.561,62.801,4],[62.881,62.961,3],[63.001,63.041,2],[63.121,63.921,6],[63.961,64.001,3],[64.081,64.401,5],[64.441,64.481,2],[64.561,64.881,7],[64.961,65.681,5]];
// instantes de AÇÃO (a palma para o povo, as cabeças que caem, o rosto erguido e baixado, a virada para o alto, as mãos que abrem, a luz que desce, o perplexo de Abraão,
//   a palma para o céu, o passo para fora do caminho, o rosto que vira, a concha, os ombros, a virada do rapaz, os olhos que fecham, a coluna, o tremor, as pedras, as faíscas,
//   o fogo, o recuo das nações, a entrega, a mão no peito, as manchas, o passo, a folha que solta, o aceno, a nuvem, a cabeça que baixa, as mãos que sobem, o contraluz)
const KEYS = KEYS_I.map(x => x[0]), ACOES = [1.25, 4.6, 6.2, 7.25, 8.4, 9.55, 10.65, 13.8, 14.3, 16.4, 17.95, 19.42, 21.15, 23.5, 26.35, 27.35, 28.3, 29.3, 30.22, 31.25, 32.4, 34.15, 34.8, 35.4, 36.4, 37.0, 37.4, 39.2, 39.7, 41.45, 42.25, 44.2, 47.05, 48.9, 49.5, 51.0, 52.8, 55.95, 57.0, 59.0, 63.4, 64.35, 64.75, 65.2];
const CORTES = [0, 2.14, 5.40, 7.80, 9.87, 13.00, 15.48, 17.13, 18.92, 20.52, 22.94, 24.68, 28.80, 31.70, 33.55, 36.06, 38.84, 40.51, 43.24, 45.50, 46.69, 50.14, 52.18, 54.40, 56.73, 58.68, 60.24, 63.94];
const inicioPlano = t => CORTES.some(c => t >= c && t - c < 0.2);
const pertoChave = t => KEYS_I.some(([s, e]) => t >= s - 0.3 && t <= e + 0.3) || ACOES.some(k => Math.abs(t - k) <= 0.3) || inicioPlano(t);
const DIR = { segue: 1 };   // [176] quem anda no caminho (08 e 22) vai da ESQUERDA para a DIREITA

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
const CHAMA = t => ({ ...SOLTO_O, ...ikBaixo(-1, 112 + 28 * Math.max(0, Math.sin(t * 7)), 522), concha: 'e' });   // [revisão v108] a palma para cima ao lado do peito, balançando para si; o cotovelo JUNTO do corpo (u ≈ 225–245), nunca no meio do peito   // o vizinho CHAMA: a palma para cima balançando para si (ramo do cotovelo FIXO: regra 48)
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
// ═════════ [105] posições, poses e efeitos próprios ═════════
// a MULTIDÃO de 099/101 (os mesmos lugares relativos, já aprovados: duas fileiras bem separadas em profundidade, vizinhos a ≥ 1,2 m), na RUA de Cafarnaum
const JMT = [0.06, 4.0];
const LM = { d1: [0.742, 0.5], a3: [1.71, 0.5], d4: [2.68, 0.5], a1: [0.139, -3.0], velho: [1.30, -3.0], d3: [2.59, -3.0], d5: [0.642, -6.5], a2: [2.18, -6.5], d2: [3.79, -6.5] };
const CAM01 = [[1.0, 4.6, 11.0], [1.0, 0.38, 0.0]];
const FOV01 = 40;
const MULT = Object.keys(LM);
const FUNDO01 = ['a1', 'velho', 'd3', 'd5', 'a2', 'd2'];
const poseMult = () => Object.fromEntries(MULT.map(k => [k, { ...(FUNDO01.includes(k) ? ORA : {}), e: 'alegre' }]));
const BASE_M = AX - 1.0;
const LMP = Object.fromEntries(Object.entries(LM).map(([k, [x, z]]) => [k, [BASE_M + x, z]]));
const SP = [BASE_M + JMT[0], JMT[1]];   // Jesus diante do povo (o lugar do protagonista em 099/101)
const CAMP = [[BASE_M + CAM01[0][0], CAM01[0][1], CAM01[0][2]], [BASE_M + CAM01[1][0], CAM01[1][1], CAM01[1][2]]];
// ═════════ [107] posições, poses e efeitos (a praça do mercado em x = 800) ═════════
const IS = [AX + 0.2, 0.9];                 // ISAÍAS no meio da praça
const HM = [MC.x - 2.25, -1.05], MM = [MC.x - 1.2, -1.3];   // o HOMEM e o MERCADOR diante da banca dos vasos (o balcão à DIREITA do mercador)
const HV = [VC.x - 2.3, -1.05], VV = [VC.x - 1.2, -1.3];    // o HOMEM e o VENDEDOR diante da banca do leite (o balcão à DIREITA do vendedor)
const D3F = [BICO.x - 0.36, -1.28];         // quem BEBE na fonte, à esquerda do jato (a mão direita vai ao fio d'água)
const C0 = [AX, 0.5], CI = [AX, 0.5], RZ = 0.5, JI = IS;   // (nomes herdados da auditoria de 105)
const SEED = { isaias: 3, homem: 5, vend: 7, merc: 9, jesus: 1, centuriao: 2, servo: 4, s1: 6, s2: 8, anc1: 10, anc2: 12, am1: 14, am2: 16, d1: 13, d2: 15, d3: 17, d4: 19, d5: 21, velho: 47, a1: 53, a2: 59, a3: 61 };
const SOLD = [];
// o BRILHO atrás do peito ("a alma vai viver", de 099/104): CLARO e pequeno, ATRÁS do cartão (a cor do cartão nunca muda: regra 194), posto DEPOIS do P_ do quadro (W11/regra 198)
const brilha = (k, kk) => { if (!cards[k].m.visible || kk <= 0.01) return; const sc = cards[k].m.scale.x;
  for (const [v, w, h, o] of [[500, 1.0, 1.0, 0.55], [540, 1.4, 1.2, 0.25]]) { const P = atras(poseCartao(k, 300, v), 0.12), m = glowT('b', P.x, P.y, P.z, w * sc, o * kk, h * sc); if (m) m.userData.dono = k; }
  if (kk > 0.25) _brilhoPeito.push(k); };
// o CESTO VAZIO pendurado pela ALÇA na mão direita de k (o cartão e a pose já postos: P_ ANTES): a alça na mão, o cesto na FRENTE do cartão, a boca aberta à vista
//   (cesto no peito com as duas mãos punha os cotovelos para fora: regras 133/197). rot = balanço pequeno
function cestoVazio(k, rot, luzc) { const H = maoW(k, 1), Hf = noRaio(H, cam.position.distanceTo(H) - 0.08);
  poeAdereco(CESTO_E, Hf, luzc, 'v', rot); const a = ptAdereco(CESTO_E, ...CESTO_ALCA); CESTO_E.m.position.add(Hf.clone().sub(a)); CESTO_E.m.updateMatrixWorld();
  segura('cesto vazio', k, 1, H, '#b07838'); }
const CESTO_SOBE = { ...SOLTO_O, ...ikBaixo(1, 492, 520) };   // (a mão em u ≈ 490: o cotovelo fica sob o ombro; mais para dentro ele cruza o peito)   // [revisão v108] mais perto do corpo: o cesto a ≥ 5% da borda direita
const CESTO_BAIXO = { ...SOLTO_O, ...ikBaixo(1, 480, 600) };   // [revisão v108] o cesto baixado só até a cintura, o cotovelo junto do corpo (nunca sai pela borda de baixo)   // o cesto erguido ao lado, à altura do peito (o cotovelo BAIXO e para dentro: W12)
// as MOEDAS que caem da palma de A (lado sa) na concha de B (lado sb): 3 moedas 3D (ouro, contorno) uma atrás da outra; a 1ª chega em tP (o _dar)
let _moedasNaMao = null;
function moedasCaem(t, A, sa, Bk, sb, t0, tP) { const PA = frente(maoW(A, sa), 0.06).add(V3(0, 0.07, 0)), PB = frente(maoW(Bk, sb), 0.06).add(V3(0, 0.03, 0));
  MOEDAS3.forEach((m, i) => { const q = clamp((t - t0 - i * 0.09) / (tP - t0)); m.visible = t >= t0 && q < 1; if (!m.visible) return;
    const P = PA.clone().lerp(PB, q); P.y += 0.12 * Math.sin(Math.PI * q) * (1 - q) - 0.0; m.position.copy(P); m.rotation.set(0.6 + q * 3, 0, 0.3 * i); m.updateMatrixWorld(); });
  const q0 = clamp((t - t0) / (tP - t0)); MOEDA_LEAD.position.copy(PA.clone().lerp(PB, q0)); MOEDA_LEAD.updateMatrixWorld();
  return { PA, PB }; }
// o fio d'água até a MÃO em concha de k (lado sd): o ponto do jato fica no RAIO câmera → palma, na profundidade do bico (a mão desenhada cobre a ponta: regra 98);
//   a POÇA na palma e as GOTAS que transbordam descem até o chão
function jatoNaMao(k, sd, t, kk) { const H = maoW(k, sd), Hf = frente(H, 0.05), dB = cam.position.distanceTo(V3(BICO.x, H.y, BICO.z)), S = noRaio(Hf.clone().add(V3(0, 0.03, 0)), dB);
  if (kk < 0.02) { jatoAte(V3(BICO.x, PIA_H, BICO.z), t, true); return; }
  jatoAte(S, t, false); POCA_MAO.visible = true; POCA_MAO.position.copy(frente(H, 0.07).add(V3(0, 0.035, 0))); POCA_MAO.quaternion.copy(cam.quaternion); POCA_MAO.scale.set(kk, 0.38 * kk, 1);
  transborda(frente(H, 0.07), t, kk, 0.04); }
// poses próprias (todas pelo caminho por DENTRO: gesto/conchaDe; regras 4/48/82/197)
const MOEDAS_D = { ...SOLTO_O, ...ikRamo(1, 470, 548, -1), concha: 'd' };
const ALCANCA = { ...SOLTO_O, ...ikRamo(1, 490, 520, -1) };   // "correndo atrás": a mão direita estendida para a frente, para o que ele persegue     // a palma da direita estendida PARA CIMA, com as moedas
const NAO_E = { ...SOLTO_O, ...ikBaixo(-1, 288, 518), palmas: 'e', palmasK: 0.5 };   // [regra 3 · Z11] o "não": a palma ESQUERDA à frente do peito, dedos longe do queixo
const CALICE_B = { ...SOLTO_O, ...ikBaixo(1, 404, 600) };                 // o cálice seguro baixo, na mão direita (de pé ao lado da banca)
const CALICE_A = { ...SOLTO_O, ...ikBaixo(1, 505, 525) };                 // "vinho": o cálice ERGUIDO à altura do ombro, ao lado (o cotovelo baixo e para dentro: W12; nunca sobre a cabeça: regra 19)
const OFERECE = { ...SOLTO_O, ...ikBaixo(1, 445, 575) };   // [revisão v108] v ≈ 565 e mais para dentro (o pão longe do queixo e da borda)                 // o PÃO grande na palma estendida (o cotovelo baixo e para dentro: W12)
const OFERECE_A = { ...SOLTO_O, ...ikBaixo(1, 452, 569) };   // [revisão v108] sobe só um pouco               // "sustenta": a palma sobe um pouco, para quem olha
const PERGUNTA_A = { ...ikBaixo(-1, 130, 512), ...ikBaixo(1, 470, 512), concha: true };   // as mãos ABERTAS para os lados, palmas para cima, à altura do peito, com os cotovelos COLADOS ao corpo logo abaixo dos ombros (como o ABRE_A; W12/regras 77/197), cada uma do seu lado e a ≥ 3% do contorno da cabeça/barba (regra 199: em v 486 a ponta da concha encostava no queixo)
// [107 · regras 48/77/197/199] SOLTO ↔ PERGUNTA_A: o ANTEBRAÇO gira para FORA e para cima (de pendurado até a palma para cima ao lado do peito) enquanto o cotovelo
//   anda só ~55 px, de junto do ombro para junto do corpo: os braços se ABREM sem cruzar o meio (o conchaDe trocava o cotovelo de ramo no último quadro e passava
//   por um "T"; o caminho pelo braço esticado deixava os cotovelos juntos no meio, um X). Sem contato com nada: o mesmo tipo de interpolação da 1ª fase do conchaDe
const abreConcha = k => { k = clamp(k); if (k <= 0) return { ...SOLTO_O }; if (k >= 1) return { ...PERGUNTA_A }; const o = {}, pa = _angPad(SOLTO_O), pb = _angPad(PERGUNTA_A), kk = sm(k);
  for (const sd of [-1, 1]) { const A = bracoPos(pa, sd), B = bracoPos(pb, sd), ang = b => [Math.atan2(b.cot[0] - OMBRO[sd], b.cot[1] - 455), Math.atan2(b.mao[0] - b.cot[0], b.mao[1] - b.cot[1])], [a1A, fA] = ang(A), [a1B, fB] = ang(B);
    Object.assign(o, angDe(sd, lerp(a1A, a1B, kk), lerp(fA, fB, kk))); }
  if (kk > 0.6) o.concha = true; return o; };
// o PÃO grande (o de 081) pousado na palma de k: o meio da borda de baixo do desenho na palma, na FRENTE do cartão
function paoNaPalma(k, luzc) { const H = maoW(k, 1), Hf = noRaio(H, cam.position.distanceTo(H) - 0.1); poeAdereco(PAO, Hf, luzc, ''); const b = ptAdereco(PAO, PAO_C[0], PAO_H - 14); PAO.m.position.add(Hf.clone().sub(b)); PAO.m.position.y += 0.02; PAO.m.updateMatrixWorld(); segura('pão', k, 1, H, '#c8843a'); }
// a mão junto da BOCA (a cabeça BAIXA até ela: queixo 0,75), pelo lado de FORA: o cotovelo baixo (v 529, abaixo do ombro: regras 3/132) e o MESMO ramo da mão estendida
//   (a mão anda em linha reta, o cotovelo nunca troca de lado nem sobe)
const BOCA_D = { ...SOLTO_O, ...ikRamo(1, 400, 440, -1) }, BOCA_UV = [300, 375];   // [revisão v108] a boca DESENHADA (u 300, v 395 sem queixo); o [400, 440] era o ombro, junto da barba (BOCA_D fica só para o caso ?teste=bocaAntiga)
const aBoca = (A, k) => reta(A, BOCA_D, k);
const PAO_D = { ...SOLTO_O, ...ikRamo(1, 470, 548, -1) };                    // o pão na mão direita, estendida ao lado (cotovelo baixo e para dentro: W12)
const JATO_D = (u, v) => ({ ...SOLTO_O, ...ikRamo(1, u, v, -1), concha: 'd' });
const BEBE_D = { ...SOLTO_O, ...ikRamo(1, 336, 410, 1) };                 // a mesma geometria do p.beber (cotovelo em ~(462, 548): abaixo do ombro)
const A1P = [IS[0] - 1.25, IS[1] - 0.15], D3P = [IS[0] - 2.15, IS[1] - 0.35];   // a mulher e o homem de verde diante de Isaías (19–22)
const POVO21 = [['a1', A1P[0] + 0.20, A1P[1]], ['d3', D3P[0] + 0.08, D3P[1]]];   // quem recebe a aliança (21): uma fileira só; a1 0,20 m e d3 0,08 m mais à direita que nos closes, para as mãos abertas dos dois ficarem a ≥ 8% (regra 121) e a mão de d3 a ≥ 5% da borda (regra 156) (a luz atrás de um nunca lava o rosto de quem está atrás: regra 193)
// estado das regras próprias [107] (zerado a cada quadro no render)
let _fonte = false, _semDinheiro = null, _beber = null, _semPreco = null, _cestoVazio = null, _come = null, _ouve = null, _alma = null, _luzAlianca = false;
// ═════════ [107 · revisão v108] ═════════
// (itens 1/2) a mão à frente da BOCA (u 300): o cotovelo BAIXO, no meio do peito (o ramo de baixo do ik); a mão chega por ÂNGULOS (ombro e antebraço), sem trocar o cotovelo de ramo
const BOCA_BEBE = { ...SOLTO_O, ...ikRamo(1, 300, 400, 1), concha: 'd' };   // a CONCHA aberta com a água na BOCA desenhada (face0: a boca em v 353–400, o centro ≈ 375; a cabeça desce 0,35)
const BOCA_PAO = { ...SOLTO_O, ...ikRamo(1, 300, 404, 1) };                 // o pão (desenhado 22 px acima da mão, centro em v 382) COBRINDO a boca desenhada
const angCaminho = (A, B, k) => { k = clamp(k); if (k <= 0) return { ...A }; if (k >= 1) return { ...B }; const o = { ...A }, pa = _angPad(A), pb = _angPad(B), kk = sm(k), dw = x => Math.atan2(Math.sin(x), Math.cos(x));
  for (const sd of [-1, 1]) { const a = bracoPos(pa, sd), b = bracoPos(pb, sd); if (Math.hypot(a.mao[0] - b.mao[0], a.mao[1] - b.mao[1]) < 1 && Math.hypot(a.cot[0] - b.cot[0], a.cot[1] - b.cot[1]) < 1) continue;
    const ang = q => [Math.atan2(q.cot[0] - OMBRO[sd], q.cot[1] - 455), Math.atan2(q.mao[0] - q.cot[0], q.mao[1] - q.cot[1])], [a1A, fA] = ang(a), [a1B, fB] = ang(b);
    Object.assign(o, angDe(sd, a1A + dw(a1B - a1A) * kk, fA + dw(fB - fA) * kk)); }
  for (const f of ['concha', 'palmas']) if (kk > 0.5) { if (B[f]) o[f] = B[f]; else delete o[f]; }
  return o; };
// (item 6) o PÃO oferecido menor (65%), um pouco acima da palma (a palma aparece embaixo dele)
function paoOferta(k, luzc, esc = 0.65) { const H = maoW(k, 1), Hf = noRaio(H, cam.position.distanceTo(H) - 0.1); poeAdereco(PAO, Hf, luzc, ''); PAO.m.scale.setScalar(esc); PAO.m.updateMatrixWorld();
  const b = ptAdereco(PAO, PAO_C[0], PAO_H - 14); PAO.m.position.add(Hf.clone().sub(b)); PAO.m.position.y += 0.02; PAO.m.updateMatrixWorld(); segura('pão', k, 1, H, '#c8843a'); }
let _objRosto = null;   // { k, O }: o objeto a ≥ 3% do contorno da cabeça de k (AUDIT I13)
// (item 4) a LUZ que desce até as conchas: TRAÇOS alongados creme-brancos (brilho 'p', sem contorno e sem forma de disco: o disco dourado lia como MOEDA caindo do céu),
//   em chuva densa pela curva de fora do quadro até a concha; a frente da chuva chega em tA e a luz ENCHE a concha (um brilho achatado que cresce nas mãos)
let _tracos = [];
function chuvaTraco(t, k, tA, lado = 1, dur = 0.9, alto = 5.5, off = 0.35, n = 30, vao = null) {   // vao = ponto (mundo) do VÃO entre duas cabeças: a chuva desce por ele
  const D = palma(k, lado), Rr = camR(), s = cards[k].m.scale.x;
  const top = vao ? V3(vao.x, D.y + alto, vao.z) : D.clone().addScaledVector(Rr, lado * off * s); top.y = D.y + alto;
  const mid = vao ? V3(vao.x, D.y + 0.3, vao.z) : D.clone().addScaledVector(Rr, lado * 0.3 * s); if (!vao) mid.y = D.y + 0.14;
  const cv = new THREE.CatmullRomCurve3([top, mid, D], false, 'centripetal'), kf = clamp((t - (tA - dur)) / dur); if (kf <= 0) return null;
  for (let i = 0; i < n; i++) { const u0 = (rnd(i * 5) + t * (0.8 + 0.3 * rnd(i * 13))) % 1, u = (1 - Math.pow(1 - u0, 1.4)) * kf; if (u > 0.985) continue;   /* [2ª revisão v108] mais traços embaixo: a coluna chega SEMPRE até as palmas */   /* cada traço na sua fase e velocidade: chuva, nunca fila */
    const lat = (rnd(i * 11) - 0.5) * (vao ? 0.15 : 0.34) * s * Math.min(1, (1 - u) * 3), P = cv.getPointAt(u).addScaledVector(Rr, lat), m = glowT('b', P.x, P.y, P.z, 0.075 * s, 0.8, (0.18 + 0.12 * rnd(i * 17)) * s); if (m) m.material.color.setRGB(0.78, 0.9, 1.0);   /* [2ª revisão v108] mais LARGO e mais FRIO (branco-azulado: não lê como chama) */   /* uma FAIXA larga que afunila até a concha */   /* branco: um traço de chuva, não uma COLUNA (o pool 'p' alongado é coluna: regra 41) */ if (m) { _parts.push(['luz', m]); _tracos.push(m); } }
  if (kf >= 0.97) { _chegadas.push(k); const ke = 0.4 + 0.6 * ease(t, tA - 0.05, tA + 0.5); glowT('p', D.x, D.y + 0.03, D.z, 0.2 * s * ke, 0.75, 0.08 * s * ke); }
  return { destino: D, desde: tA - dur };
}

// [revisão v108] falaN e serenoN têm os MESMOS olhos (os olhos abertos padrão do face0): o par vale para a regra 11
OLHOS_FALA.falaN = 'serenoN';
// [revisão v108] o ponto (x, y) relativo ao pescoço girado com a cabeça (p.cabeca, pivô em (300, 430) como no toon2): a amostra da COR DO ROSTO segue a bochecha inclinada
const rotCab = (po, x, y) => { const a = (po.cabeca || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return [300 + c * x - s * y, 430 + s * x + c * y]; };
// [revisão v108] o brilho da alma mais ATRÁS do peito (0,35 m): com a câmera alta do plano aberto, o de 0,12 m ficava à frente na direção do olhar
const brilhaLonge = (k, kk, d = 0.35) => { if (!cards[k].m.visible || kk <= 0.01) return; const sc = cards[k].m.scale.x;
  for (const [v, w, h, o] of [[500, 1.0, 1.0, 0.55], [540, 1.4, 1.2, 0.25]]) { const P = atras(poseCartao(k, 300, v), d), m = glowT('b', P.x, P.y, P.z, w * sc, o * kk, h * sc); if (m) m.userData.dono = k; }
  if (kk > 0.25) _brilhoPeito.push(k); };

// [revisão v108 · regra 199] o caminho até a BOCA: a mão (ou o pão) sobe pela frente até logo abaixo do queixo (v 505, a ≥ 3% da barba) e só nos 2 últimos quadros
//   entra na faixa da boca (o trânsito pela borda da barba dura ≤ 2 quadros: a AUDIT W13b conta); na volta, o mesmo caminho ao contrário
const BOCA_ESPERA = { ...SOLTO_O, ...ikRamo(1, 300, 520, 1) };   // abaixo do queixo, a ≥ 3% da barba mesmo com a cabeça baixa
const bocaCaminho = (A, B, k) => { k = clamp(k); const P = k < 0.8 ? angCaminho(A, BOCA_ESPERA, k / 0.8) : reta(BOCA_ESPERA, B, (k - 0.8) / 0.2); if (k >= 0.8 && B.concha) P.concha = B.concha; return P; };
// [revisão v108] em duas partes com tempos próprios: k1 (ease) leva à espera abaixo do queixo; k2 (linear, 2 quadros) entra na boca
const bocaCaminho2 = (A, B, k1, k2) => k2 > 0 ? { ...reta(BOCA_ESPERA, B, k2), ...(B.concha ? { concha: B.concha } : {}) } : angCaminho(A, BOCA_ESPERA, k1);
// ═════════ [110] posições, poses e efeitos (a rua de Tiro e Sidom em x = 1600 e o quarto em x = −900) ═════════
const CP = [HX + 0.45, -0.9];          // a CANANEIA ao lado da porta de casa (a porta à esquerda dela, nunca atrás da cabeça: regra 109)
const QM = [TX + 1.05, 1.05];                  // a mãe EM PÉ no quarto, ao lado do catre (nunca sentada: regra 196)
const J = [RX + 0.6, 0.05], K = [RX - 0.1, 0.5];   // JESUS parado na rua e a CANANEIA ajoelhada diante dele (à esquerda, um pouco à frente)
const D1 = [RX + 1.55, -0.45], D4 = [RX + 2.45, -0.5];   // os dois DISCÍPULOS atrás de Jesus, à direita
const FIL = [HX + 0.1, -0.75], MAE = [HX + 0.8, -0.85];   // no fim: a FILHA (de pé, curada) e a mãe na porta de casa
const ajo = a => ({ ajoelhado: a, solas: 'e' });   // [110 revisão] os dois pés atrás, à ESQUERDA da tela (ela olha para Jesus, à direita)   // [106 · regras 53/57] ajoelhada sempre com as SOLAS à mostra (o marcador)
const angCam = () => Math.atan2(cam.position.y - _alvo.y, Math.hypot(cam.position.x - _alvo.x, cam.position.z - _alvo.z)) * 180 / Math.PI;
// mãos postas BAIXAS (v 540): longe do cabelo comprido e do véu (regra 199 vale para o cabelo desenhado também)
const ORA_B = { ...ikBaixo(-1, 292, 650), ...ikBaixo(1, 308, 650), ora: true };   // [revisão v111 · regra 197] mãos JUNTAS e BAIXAS na frente: os braços descem em V dos ombros (cotovelos junto do corpo, antebraços em diagonal para dentro e para baixo), nunca uma faixa horizontal sobre a barriga (braço cruzado); longe do véu e da cabeça (regra 199) mesmo com a câmera alta
const FALA_JE = { ...SOLTO_O, ...ikBaixo(-1, 120, 562), concha: 'e' };
const FALA_JE9 = { ...SOLTO_O, ...ikBaixo(-1, 158, 572), concha: 'e' };   // [revisão v111 2 · C4] no 09 a palma do d1 mais junto do corpo (longe do braço de Jesus, ≥ 8%)
const FALA_JD = { ...SOLTO_O, ...ikBaixo(1, 480, 562), concha: 'd' };   // [revisão v111] a palma DIREITA para cima, para quem está à direita (os discípulos)   // a palma ESQUERDA para cima, perto do corpo, para quem está à esquerda (a cananeia)
const ALCANCA_E = { ...SOLTO_O, ...ikBaixo(1, 470, 548) };   // a mão direita estendida para a frente (vai atrás de Jesus, à direita), o cotovelo baixo
const ROGA_A = { ...ikBaixo(-1, 122, 580), ...ikBaixo(1, 478, 580), concha: true };   // o braço de cima RETO para baixo, o antebraço para fora, palma para cima (súplica)   // (abaixo do PERGUNTA_A: o cabelo comprido e o véu descem até o ombro: regra 199)
const ROGA = k => ({ ...reta(SOLTO_O, ROGA_A, k), ...(k > 0.5 ? { concha: true } : {}) });   // "tem compaixão": as mãos abertas, palmas para cima, à altura do peito (cada uma do seu lado: regra 85)
const SEED110 = { jesus: 1, cana: 23, filha: 29, d1: 13, d4: 19 };
Object.assign(SEED, SEED110);
// estado das regras próprias [110] (zerado a cada quadro no render)
let _clamor = null, _silencio = null, _despacha = null, _ajoelha = null, _metafora = false, _curada = null, _fe = null;
// [110 revisão 2] ORA_B ↔ ROGA_A sem cruzar os braços: o reta() reescolhe o ramo do cotovelo (ramoGesto) e, no ORA_B, punha o cotovelo para DENTRO (antebraços em X).
//   Aqui cada mão vai primeiro até o braço ESTICADO para baixo e para fora (onde os dois ramos coincidem) e só então sobe para a súplica, cada ramo o mesmo do ikBaixo.
const _ORG = { [-1]: [[292, 650], [214, 695], [122, 580], -1, 1], [1]: [[308, 650], [386, 695], [478, 580], 1, -1] };   // o ponto do meio: o braço esticado RETO para baixo (o cotovelo nunca sai para fora do ombro: regra 197)
const ORA_ROGA = k => { k = clamp(k); const o = {};
  for (const sd of [-1, 1]) { const [A, M, B, qA, qB] = _ORG[sd], f = k < 0.5 ? k / 0.5 : (k - 0.5) / 0.5, P = k < 0.5 ? A : M, Q = k < 0.5 ? M : B;
    Object.assign(o, ikRamo(sd, lerp(P[0], Q[0], f), lerp(P[1], Q[1], f), k < 0.5 ? qA : qB)); }
  return { ...o, ...(k < 0.12 ? { ora: true } : {}), ...(k > 0.6 ? { concha: true } : {}) }; };
// [110 revisão 2 · regra 197] JUNTAR as mãos (SOLTO_O → ORA_B) em linha reta, o cotovelo sempre do lado de FORA e abaixo (o mesmo ramo do ORA_B): o flexiona
//   dobrava primeiro só o antebraço e passava por "mãos na barriga com os cotovelos abertos"
const JUNTA = k => { k = clamp(k); const o = {};
  for (const sd of [-1, 1]) { const a = bracoPos(_angPad(SOLTO_O), sd).mao, b = sd < 0 ? [292, 650] : [308, 650];
    Object.assign(o, ikRamo(sd, lerp(a[0], b[0], k), lerp(a[1], b[1], k), sd)); }
  return { ...o, ...(k > 0.85 ? { ora: true } : {}) }; };
let _fogo = false, _passaros = [], _inimigo = false, _nao = null, _maoGesto = null, _sai = null, _mult = null;
let _jcAnt = null, _visAnt = null, _entra = null, _suor = null, _alq = null, _lampa = null, _brilhoPeito = [], _maoPeito = null, _cesto = null, _acende = [];
// [v100 rev · regras 3/82/183] o 'NÃO': a palma à frente do PEITO (v 489: ≥ 2/3 do cinto ao queixo), cotovelo baixo
const NAO_D = { ...SOLTO_O, ...ikBaixo(1, 334, 489), palmas: 'd', palmasK: 0.85 };
// [101] a mão no peito ALTA e deitada (punho em v 457), pelo caminho por DENTRO (gesto)
// [105 revisão · v106] a mão no peito DESCE da gola para o MEIO do peito (punho em v 496; o de 101, v 457, ficava na gola e lia como "convencido"), com o cotovelo
//   JUNTO do corpo (logo abaixo do ombro: u 208); vale para 10, 11, 24 e 25. (Rule 82: ≥ 2/3 do cinto ao queixo com a cabeça um pouco baixa, queixo ≥ 0,2)
const PEITO_S = { ...SOLTO_O, ...ikBaixo(-1, TESTE === 'gola' ? 285 : 298, TESTE === 'gola' ? 457 : 496) };
// [105 revisão · v106] o 'não precisa' do amigo: a PALMA desce para a frente do peito (punho em v 518, dedos a meio: as pontas ≥ 50 px abaixo do queixo), cotovelo junto do corpo
const ABRE_AM = { ...ikRamo(-1, 236, 476, -1), ...ikRamo(1, 364, 476, 1), concha: true };   // [105 revisão] os amigos abrem as mãos: conchas ALTAS (acima da barriga: regra 197), cada uma do seu lado
const NAO_AM = { ...SOLTO_O, ...ikBaixo(1, 312, 518), palmas: 'd', palmasK: 0.5 };
const peitoS = k => gesto(PEITO_S, k);
const ABRE_S = { ...ikBaixo(-1, 112, 480), ...ikBaixo(1, 488, 480), concha: true };
const abreS = k => ({ ...angMix(SOLTO_O, ABRE_S, k), ...(k > 0.5 ? { concha: true } : {}) });
// [105] "vai": a mão direita estendida para a direita, palma PARA CIMA (regras 58/75), cotovelo baixo; "vai" com a esquerda (para quem está à esquerda)
const VAI_D = TU_B, VAI_E = TU_EB;
// [105] "vem": a palma para CIMA balançando para si (CHAMA de 087, ramo do cotovelo fixo: regra 48), com a amplitude crescendo do zero (sem salto)
const vem = (t, k) => { const P = CHAMA(t), S = SOLTO_O; return k >= 1 ? P : { ...reta(S, { ...S, armL: P.armL, bendL: P.bendL }, k), ...(k > 0.5 ? { concha: 'e' } : {}) }; };
const FAMILIA = e => ({ angry: 'raiva', bravo: 'raiva', grita: 'raiva', firme: 'raiva', falaFirme: 'raiva', focus: 'raiva', falaFocus: 'raiva', corajoso: 'raiva', falaCorajoso: 'raiva',
  sad: 'triste', falaTriste: 'triste', medo: 'triste', falaMedo: 'triste', chora: 'triste', falaChora: 'triste', angustia: 'triste', falaAngustia: 'triste', tired: 'triste',
  alegre: 'alegre', falaAlegre: 'alegre', happy: 'alegre', serenoSorri: 'alegre', ternura: 'alegre', ri: 'alegre', choque: 'choque', falaChoque: 'choque', surprised: 'choque',
  perplexo: 'duvida', confuso: 'duvida', falaConfuso: 'duvida', sorrisoFalso: 'trama', disfarca: 'trama' })[e] || 'neutro';   // [100 rev + 101] a família da expressão no corte (regra 81)
let _meio = {};
let _cura = null, _digno = null, _levanta = null, _semArma = true;
// [105] a LUZ DA CURA (Deus só como luz, depois que Jesus fala de longe): um FEIXE suave (peças alongadas do pool 'p') que desce de FORA do quadro, por cima, ATRÁS do
//   desenho do catre (sai pelas bordas do corpo: regra 13), até o peito do servo; posto DEPOIS do catre() do quadro (W11)
function luzCura(o) { if (o <= 0.01 || !_cama) return; const P = atras(peitoCama(), 0.12), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion);
  for (let i = 0; i < 4; i++) { const Q = P.clone().addScaledVector(U0, 0.45 + i * 0.85); glowT('p', Q.x, Q.y, Q.z, 1.05, 0.28 * o, 3.2); }
  const M = P.clone().addScaledVector(U0, 1.9); glowT('p', M.x, M.y, M.z, 0.5, 0.3 * o, 4.4); }
// o começo do fio da cura: um ponto DENTRO do quadro, no alto, na profundidade do peito
// [105 revisão · v106 · regra 35] as CONTAS DA CURA em CURVA e em LEQUE: espaçamento e tamanho IRREGULARES (a fila reta e regular lia como colar ou terço);
//   a conta da frente chega ao peito em "mesma" (k = 1). Registradas como transferência (_fios: AUDIT de contas à vista e destino) e em _contas (AUDIT da fila reta)
let _contas = [];
function contasCura(cv, t, k, o) { if (o <= 0.001 || k <= 0.001) return; const reg = { nome: 'cura', contas: [], destino: cv.getPointAt(1) }; _fios.push(reg); const Rr = camR(), n = 11;
  for (let i = 0; i < n; i++) { const u = TESTE === 'filaReta' ? ((i / n + t * 0.5) % 1) : ((i / n + 0.55 * (rnd(i * 3.1) - 0.5) / n + t * (0.42 + 0.16 * rnd(i * 1.7))) % 1 + 1) % 1; if (u > k) continue;
    const P = cv.getPointAt(u), lado = TESTE === 'filaReta' ? 0 : (rnd(i * 5.3) - 0.5) * 0.36 * Math.sin(Math.PI * u), sz = TESTE === 'filaReta' ? 0.12 : 0.12 * (0.6 + 0.8 * rnd(i * 7.9));
    const m = glowT('b', P.x + Rr.x * lado, P.y, P.z + Rr.z * lado, sz, o * (0.75 + 0.25 * Math.sin(u * 40 + t * 5))); if (m) { _parts.push(['fio', m]); reg.contas.push(m); _contas.push(m); } }
  const P = cv.getPointAt(Math.min(1, k)), m = glowT('b', P.x, P.y, P.z, 0.16, o * 0.9); if (m) { _parts.push(['fio', m]); reg.contas.push(m); } }
const altoNaTela = (P, nx, ny) => { const d = cam.position.distanceTo(P); return V3(nx, ny, 0.5).unproject(cam).sub(cam.position).normalize().multiplyScalar(d).add(cam.position); };

// ═════════ [113 · revisão 1] posições, adereços e efeitos (o QUARTO de Paulo À NOITE em x = −900 e a RUA de Israel em x = 1600) ═════════
// PAULO escreve DE PÉ numa escrivaninha alta ao lado dele (a de 108, aprovada), com a PENA na mão direita e o TINTEIRO no tampo; a folha fica num PLANO INCLINADO
//   virado para LONGE da câmera (regras 20/179: nada de letra, nem traço que vire letra). Sem pena, a mão vai ao PEITO, ABAIXO da ponta da barba (regra 199).
const PQ = [TX + 0.2, -1.3];                 // Paulo, de pé no quarto (a parede de reboco atrás, longe das quinas)
const ESCR = V3(PQ[0] + 0.66, 0, PQ[1] - 0.12), ESCR_H = 0.84;   // a escrivaninha à DIREITA dele, um pouco ATRÁS (nada entre a câmera e o corpo: regra 196)
const PRANCHA = new THREE.Group(); scene.add(PRANCHA);   // o plano inclinado (a borda da FRENTE mais alta: a face com a folha olha para trás e para cima)
const PENA = new THREE.Group(); scene.add(PENA); PENA.visible = false;
// [revisão 3] o TINTEIRO à ESQUERDA da prancha, no canto da frente do tampo, entre Paulo e a prancha (a prancha foi 9 cm para a direita): à vista nos planos 05 e 20
//   (antes ficava à direita, fora do quadro e atrás da prancha: a pena sumia); a mão chega nele por CIMA e pelo LADO da prancha, nunca atrás dela
const TINT = V3(ESCR.x - 0.275, ESCR_H, ESCR.z + 0.08);   // o tinteiro (a pena descansa EM PÉ dentro dele)
let TINT_M = null;
const LAMPA2 = new THREE.Group(); scene.add(LAMPA2);
const CHAMA2 = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.07, 12), new THREE.MeshBasicMaterial({ color: '#ffb83a', fog: false }));
{ const mad = toon('#7a5434');
  add(scene, new THREE.Mesh(box(0.66, 0.05, 0.46), mad), ESCR.x, ESCR_H - 0.025, ESCR.z, 0.015);
  for (const [dx, dz] of [[-0.29, -0.19], [0.29, -0.19], [-0.29, 0.19], [0.29, 0.19]]) add(scene, new THREE.Mesh(box(0.05, ESCR_H - 0.05, 0.05), mad), ESCR.x + dx, (ESCR_H - 0.05) / 2, ESCR.z + dz, 0.01);
  PRANCHA.position.set(ESCR.x + 0.0, ESCR_H + 0.085, ESCR.z - 0.02); PRANCHA.rotation.x = 0.32;   // [revisão 4] a borda da FRENTE mais BAIXA (a estante de escrever virada para a câmera): a FOLHA EM BRANCO à vista e a ponta da pena tocando nela
  add(PRANCHA, new THREE.Mesh(box(0.42, 0.024, 0.34), toon('#8a6040')), 0, 0, 0, 0.01);
  const folha = add(PRANCHA, new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.24), toon('#f4e8c8', { side: THREE.DoubleSide })), 0, 0.014, 0, 0.004); folha.rotation.x = -Math.PI / 2;
  add(PRANCHA, new THREE.Mesh(box(0.42, 0.03, 0.02), toon('#6a4428')), 0, 0.02, 0.17, 0.006);   // o friso da frente (a folha não escorrega)
  // o TINTEIRO: pote baixo de barro escuro, a boca aberta
  const pote = [[0.0, 0], [0.045, 0.0], [0.05, 0.035], [0.035, 0.06], [0.022, 0.065], [0.022, 0.05], [0, 0.05]].map(([x, y]) => new THREE.Vector2(x, y));
  TINT_M = add(scene, new THREE.Mesh(new THREE.LatheGeometry(pote, 20), toon('#2e2a36', { side: THREE.DoubleSide })), TINT.x, ESCR_H, TINT.z, 0.006);
  // a PENA: haste fina escura e a pluma clara, com contorno (de 108)
  add(PENA, new THREE.Mesh(cil(0.004, 0.006, 0.2, 6), toon('#4a3020')), 0, 0.1, 0, 0.004);
  add(PENA, new THREE.Mesh(elipG(0.022, 0.09, 0.006, 12, 8), toon('#f2eee6')), 0.008, 0.17, 0, 0.005);
  // a LAMPARINA de barro no canto de trás do tampo (a luz da noite no quarto)
  const barro2 = toon('#b8743a'); add(LAMPA2, new THREE.Mesh(elipG(0.1, 0.04, 0.07), barro2), 0, 0.04, 0, 0.01); add(LAMPA2, new THREE.Mesh(cil(0.025, 0.03, 0.05, 10), barro2), 0.1, 0.06, 0, 0.008);
  CHAMA2.position.set(0.1, 0.12, 0); LAMPA2.add(CHAMA2); LAMPA2.position.set(ESCR.x + 0.2, ESCR_H, ESCR.z - 0.15); }
PRANCHA.updateMatrixWorld(true);
// o ponto onde a pena toca a folha (na borda ALTA da prancha, o lado que a câmera vê de perfil) e a pose de escrever (o alvo anda em traços curtos: nada de letra)
// [revisão 4] a PONTA da pena anda na FOLHA (no meio dela, em traços curtos: nada de letra, a folha fica em branco); a MÃO fica onde a pena (inclinada, 6 cm da ponta à mão)
//   põe a ponta exatamente sobre a folha: a pena ENCOSTA na folha (AUDIT R23)
const escrevePonta = (tt, vel = 6) => PRANCHA.localToWorld(V3(-0.07 + 0.05 * Math.sin(tt * vel), 0.016, -0.01 + 0.03 * Math.cos(tt * vel * 1.7)));
const escreveW = (tt, vel = 6) => { const r = V3(1, 0, 0).applyQuaternion(cam.quaternion); r.y = 0; r.normalize(); return escrevePonta(tt, vel).addScaledVector(r, 0.06 * Math.sin(0.45)).add(V3(0, 0.06 * Math.cos(0.45), 0)); };
let _escrevendo = false;
const escrevePose = (tt, vel = 6) => { _escrevendo = true; return { ...SOLTO_O, ...maoNoB('paulo', 1, escreveW(tt, vel)) }; };
const tintW = () => V3(TINT.x, ESCR_H + 0.1, TINT.z);
let _pena = null;   // 'mao' | 'tinteiro' (para a AUDIT R3)
function penaNaMao() { const Hm = maoW('paulo', 1), P = noRaio(Hm, cam.position.distanceTo(Hm) - 0.06); PENA.visible = true; PENA.position.copy(P); PENA.rotation.set(0, yawDe(PENA), -0.45); PENA.translateY(-0.06); PENA.updateMatrixWorld(true); segura('pena', 'paulo', 1, Hm, '#f2eee6'); _pena = 'mao'; }
// [revisão 3] a pena ENTRA no tinteiro: com a mão já parada sobre ele, a pena desliza da mão para dentro do pote (posição e inclinação interpoladas, nada salta)
function penaEntra(k) { if (k <= 0) return penaNaMao(); if (k >= 1) return penaNoTinteiro(); penaNaMao(); const P0 = PENA.position.clone(), y0 = PENA.rotation.y, r0 = PENA.rotation.z;
  PENA.position.copy(P0.lerp(V3(TINT.x, ESCR_H + 0.03, TINT.z), k)); PENA.rotation.set(0, y0 * (1 - k), lerp(r0, 0.18, k)); PENA.updateMatrixWorld(true); _pena = k < 0.5 ? 'mao' : 'tinteiro'; }
// [revisão 3] o caminho da mão DIREITA da folha até o tinteiro, no desenho (u, v do cartão): SOBE acima da borda alta da prancha, vai para a ESQUERDA além do canto dela
//   e DESCE até o tinteiro (nenhum quadro com a mão ou o antebraço atrás da prancha); comprimento de arco com ease
function rumoTinteiro(t, a, b, vel = 6) { const k = sm(clamp((t - a) / (b - a))), A = uvVis('paulo', escreveW(a, vel)), D = uvVis('paulo', tintW()), Pc = uvVis('paulo', PRANCHA.localToWorld(V3(-0.21, 0.035, 0.17)));
  const vTopo = Math.min(A[1], Pc[1]) - 30, B = [A[0], vTopo], C = [Math.min(Pc[0] - 22, D[0] + 6), vTopo], pts = [A, B, C, D], seg = [];
  for (let i = 0; i < 3; i++) seg.push(Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]));
  let s = k * seg.reduce((x, y) => x + y, 0), i = 0; while (i < 2 && s > seg[i]) { s -= seg[i]; i++; } const f = seg[i] > 0 ? Math.min(1, s / seg[i]) : 1;
  return { ...SOLTO_O, ...ikBaixo(1, lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)) }; }
function penaNoTinteiro() { PENA.visible = true; PENA.position.set(TINT.x, ESCR_H + 0.03, TINT.z); PENA.rotation.set(0, 0, 0.18); PENA.updateMatrixWorld(true); _pena = 'tinteiro'; }
// a mão direita no PEITO, ABAIXO da ponta da barba (regra 199) e deitada (regra 4: o cotovelo baixo, junto do corpo)
// [113 · revisão 2] a MÃO NO PEITO aprovada em 122/127: a mão ESQUERDA deitada alta no peito (PEITO_JR de 127: v 482, ≥ 2/3 do cinto ao queixo, abaixo da gola),
//   o cotovelo PARADO junto do flanco; sobe pelo giroPara de 127 (o antebraço gira em velocidade constante, depois a mão sobe reta: ≤ 5% da largura por quadro)
const PEITO_PAULO = { ...SOLTO_O, ...ikBaixo(-1, 243, 482) };   // [revisão 2] o cotovelo quase EMBAIXO do ombro (≈ 180, 570; < 40 px para fora): nada de "<"   // mais para o lado do peito: a barba de Paulo é larga (regra 199: ≥ 3% do contorno)
const giroK = (t, a, b) => { const s = clamp((t - a) / (b - a)), e = 0.15, v = 1 / (1 - e); return s < e ? v * s * s / (2 * e) : s > 1 - e ? 1 - v * (1 - s) ** 2 / (2 * e) : v * (s - e / 2); };
function giroPara(sd, alvo, P) {
  const E = bracoPos(SOLTO_O, sd), f0 = Math.atan2(E.mao[0] - E.cot[0], E.mao[1] - E.cot[1]), a0 = Math.atan2(E.cot[0] - OMBRO[sd], E.cot[1] - 455);
  const a2 = sd * Math.asin(38 / 120),   /* [113] 38 px: abaixo dos 40 da regra 197 no fim do giro */ e2 = 455 + Math.cos(a2) * 120, f1 = -sd * Math.acos(clamp((535 - e2) / 120, -1, 1));
  const P1 = { ...SOLTO_O, ...angDe(sd, a2, f1) }, H1 = bracoPos(P1, sd).mao, r1 = ramoDe(P1, sd);
  return (kg, kr) => { if (kr >= 1) return { ...P }; if (kg <= 0) return { ...SOLTO_O };
    if (kr <= 0) return { ...SOLTO_O, ...angDe(sd, lerp(a0, a2, kg), lerp(f0, f1, kg)) }; return { ...SOLTO_O, ...ikRamo(sd, lerp(H1[0], alvo[0], kr), lerp(H1[1], alvo[1], kr), r1) }; }; }
// [revisão 2] a mão SAI do plano inclinado sem atravessar o tampo: primeiro recua por CIMA (v 560, acima do tampo) até junto do corpo, depois desce rente a ele
const SAI_M = { ...SOLTO_O, ...ikBaixo(1, 440, 560) };
function saiDaMesa(t, a, b) { if (t < a) return escrevePose(Math.min(t, 3.36)); const k = clamp((t - a) / (b - a));
  if (k >= 0.6) return { ...SOLTO_O, ...reta(SAI_M, SOLTO_O, sm((k - 0.6) / 0.4)) };
  // [revisão 3] a primeira metade pelo mesmo caminho do rumoTinteiro: por CIMA da borda alta e pelo LADO esquerdo da prancha, depois até SAI_M (acima do tampo, fora da escrivaninha)
  const A = uvVis('paulo', escreveW(3.36)), Pc = uvVis('paulo', PRANCHA.localToWorld(V3(-0.21, 0.035, 0.17))), vT = Math.min(A[1], Pc[1]) - 30, pts = [A, [A[0], vT], [Pc[0] - 22, vT], [440, 560]], seg = [];
  for (let i = 0; i < 3; i++) seg.push(Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]));
  let q = sm(k / 0.6) * seg.reduce((x, y) => x + y, 0), i = 0; while (i < 2 && q > seg[i]) { q -= seg[i]; i++; } const f = seg[i] > 0 ? Math.min(1, q / seg[i]) : 1;
  return { ...SOLTO_O, ...ikBaixo(1, lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)) }; }
// a mão DEIXA a pena no tinteiro e volta ao corpo por CIMA do tampo (tinteiro → junto do corpo, acima do tampo → solta), sem atravessar a mesa
// [171 r3 · regra 2, parecer r2 de v173] o caminho antigo terminava em ikRamo(1, 421, 689, −1) (a mão no lugar da de SOLTO_O, mas o cotovelo no ramo de DENTRO)
//   e com k ≥ 1 saltava para SOLTO_O (o cotovelo no ramo de fora): o cotovelo andava ~70 px num quadro (K16). O caminho da mão é o mesmo de antes (de a até b: tinteiro →
//   [450, 560], acima do tampo → [421, 689], ramo −1); depois, de b até c (0,25 s), a mão FICA onde está e só o braço se acomoda: os ângulos vão, com ease, de
//   ikRamo(1, 421, 689, −1) até os do próprio SOLTO_O (a mão quase não anda: o meio do caminho é o braço esticado, onde os dois ramos coincidem) e chegam nele em c
//   (tentado e descartado: o misturaPose até SOLTO_O pelo ponto de braço esticado: a mão passava de 5% da largura por quadro, R12, e o braço entrava na escrivaninha no 05 e no 12)
function voltaDoTinteiro(t, a, b, c = b + 0.25) { const k = sm(clamp((t - a) / (b - a))); if (k <= 0) return { ...SOLTO_O, ...maoNoB('paulo', 1, tintW()) }; if (t >= c) return SOLTO_O;
  if (k >= 1) { const M = angMix({ ...SOLTO_O, ...ikRamo(1, 421, 689, -1) }, SOLTO_O, ease(t, b, c)); return { ...SOLTO_O, armR: M.armR, bendR: M.bendR }; }
  const W = [bracoPos({ ...SOLTO_O, ...maoNoB('paulo', 1, tintW()) }, 1).mao, [450, 560], [421, 689]], x = k * 2, j = Math.min(Math.floor(x), 1), f = x - j;
  return { ...SOLTO_O, ...ikRamo(1, W[j][0] + (W[j + 1][0] - W[j][0]) * f, W[j][1] + (W[j + 1][1] - W[j][1]) * f, -1) }; }   // o ramo -1: o cotovelo sempre do mesmo lado, nada de T nem de quadril
let _peitoGiro = null;
const peitoGiro = (kg, kr) => (_peitoGiro = _peitoGiro || giroPara(-1, [243, 482], PEITO_PAULO)  /* [171] a mão no peito de Paulo (113) */)(kg, kr);
// a ESQUERDA vai ao peito a partir de a (giro 0,27 s + subida 0,15 s) e sai a partir de b (desce 0,15 s + desgira 0,27 s); devolve só o braço ESQUERDO
const peitoK113 = (t, a, b = 1e9) => ease(t, a, a + 0.6) * (1 - ease(t, b, b + 0.62));   // o quanto a mão está no peito (para erguer o rosto junto: ergue 0,3, a barba sobe)
function peitoE(t, a, b = 1e9) { const P = t < b ? peitoGiro(giroK(t, a, a + 0.4), ease(t, a + 0.4, a + 0.6)) : peitoGiro(1 - giroK(t, b + 0.2, b + 0.62), 1 - ease(t, b, b + 0.2));
  if (t >= a + 0.6 && t < b) _maoPeito = { k: 'paulo', desde: a + 0.6 }; return { armL: P.armL, bendL: P.bendL }; }
// a mão de quem acolhe no OMBRO DESENHADO do outro (de 088, aprovada: OMBRO_DES, cotovelo para baixo)
const maoOmbro = (quem, outro, sd, k, lean, pat = 0) => { const P = poseCartao(outro, ...OMBRO_DES[sd > 0 ? 0 : 1]).add(V3(0, TESTE === 'ombro10' ? -0.26 * (ESC[outro] || 1) : 0, 0)), [u, v] = noDesenho(quem, P, 0, lean), alvo = { ...SOLTO_O, ...ikBaixo(sd, u, v + pat) };
  const D = angMix(SOLTO_O, alvo, k); if (k >= 1) { _ombro = { quem, sd, P, outro }; _consolo = { quem, outro }; } return sd > 0 ? { armR: D.armR, bendR: D.bendR } : { armL: D.armL, bendL: D.bendL }; };
const paulo = (p = {}) => ({ e: 'calmo', ...SOLTO_O, ...p });
// a lamparina acesa (um brilho quente PEQUENO em volta da chama; longe das cabeças)
function lamparina(o = 1) { const F = CHAMA2.getWorldPosition(V3(0, 0, 0)); glow(F.x, F.y, F.z - 0.05, 0.42, 0.75 * o); }

// a LUZ da PRESENÇA ("separado de Cristo"): a coluna (CIL_A, Deus só como luz) ATRÁS do cartão de Paulo, a poça sob os pés dele; PARADA no mundo.
//   Ele começa DENTRO dela e, em "separado", dá um passo LATERAL para a esquerda e SAI; a luz FICA (não é o Cristo em pessoa: é a presença)
const LUZ_S = V3(PQ[0], 0, PQ[1]);
const PS0 = PQ[0], PS1 = PQ[0] - 1.05;
function luzPresenca(o) { CIL_A.G.position.set(LUZ_S.x, 4.5, LUZ_S.z - 0.55); POCA_A.position.set(LUZ_S.x, 0.045, LUZ_S.z - 0.1); POCA_A.scale.set(0.9, 0.6, 1); luzSobre(CIL_A, POCA_A, o); }
// a MESINHA do canto (a lamparina, os rolos e o tinteiro: a "consciência" de Paulo, Pv 20,27) — o insert do plano 06, longe de Paulo
const MESA_L = V3(TX - 2.15, 0, -2.2), MESA_LH = 0.74;
const TAPETE_M = scene.children.find(m => m.isMesh && m.geometry && m.geometry.parameters && m.geometry.parameters.width === 3.4 && m.geometry.parameters.height === 2.4);   // o tapete do quarto (some no insert 06: a quina fatiava a borda)
const LAMPA3 = new THREE.Group(), MESA_LG = new THREE.Group(); scene.add(MESA_LG); MESA_LG.add(LAMPA3);   // a mesinha do canto num grupo (some no 08: a perna fatiava a borda)
const CHAMA3 = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.1, 12), new THREE.MeshBasicMaterial({ color: '#ffb83a', fog: false }));
{ const mad = toon('#7a5434'); add(MESA_LG, new THREE.Mesh(box(0.8, 0.05, 0.5), mad), MESA_L.x, MESA_LH - 0.025, MESA_L.z, 0.015);
  for (const [dx, dz] of [[-0.35, -0.2], [0.35, -0.2], [-0.35, 0.2], [0.35, 0.2]]) add(MESA_LG, new THREE.Mesh(box(0.05, MESA_LH - 0.05, 0.05), mad), MESA_L.x + dx, (MESA_LH - 0.05) / 2, MESA_L.z + dz, 0.01);
  const barro = toon('#b8743a'); add(LAMPA3, new THREE.Mesh(elipG(0.11, 0.045, 0.075), barro), 0, 0.045, 0, 0.01); add(LAMPA3, new THREE.Mesh(cil(0.022, 0.03, 0.06, 10), barro), 0.11, 0.07, 0, 0.008); add(LAMPA3, new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.01, 6, 14), barro), -0.12, 0.07, 0, 0.004);
  CHAMA3.position.set(0.11, 0.14, 0); LAMPA3.add(CHAMA3); LAMPA3.position.set(MESA_L.x - 0.12, MESA_LH, MESA_L.z + 0.02);
  for (const [dx, dz, r] of [[0.2, 0.08, 0.035], [0.27, -0.06, 0.03]]) { const rolo = add(MESA_LG, new THREE.Mesh(cil(r, r, 0.3, 14), toon('#e8d4a4')), MESA_L.x + dx, MESA_LH + r, MESA_L.z + dz, 0.006); rolo.rotation.z = Math.PI / 2; rolo.rotation.y = 0.3; } }
function lamparinaGrande(o = 1, k = 1) { const F = CHAMA3.getWorldPosition(V3(0, 0, 0)); CHAMA3.scale.setScalar(k); glow(F.x, F.y + 0.02, F.z - 0.05, 0.55 * k, 0.8 * o); }

// ——— a RUA de Israel (x = 1600) ———
// [revisão 1 · regra 109] a MURALHA da rua SEM as juntas verticais dos blocos (as faixas tracejadas viravam fio de marionete sobre as cabeças): só as fiadas horizontais
const MURO_TX113 = textura('#e6cc94', g => { g.strokeStyle = 'rgba(90,60,40,.34)'; g.lineWidth = 5; for (let r = 0; r < 8; r++) { g.beginPath(); g.moveTo(0, r * 64); g.lineTo(512, r * 64); g.stroke(); }
  for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(${rnd(i * 3) > .5 ? '255,240,210' : '140,100,60'},${.05 + rnd(i * 5) * .06})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 11) * 512, 8 + rnd(i) * 22, 4 + rnd(i + 2) * 7, 0, 0, 7); g.fill(); } }, 3);
const MURO_FRENTE = MURO_H[1] + 0.7, MURO_TOPO = 4.2, AMEIA_TOPO = 4.75;
const MURO_M = []; scene.traverse(m => { if (m.isMesh && m.geometry && m.geometry.parameters && Math.abs(m.geometry.parameters.width - MURO_L) < 0.01 && Math.abs(m.position.z - MURO_H[1]) < 0.01) MURO_M.push(m); });
MURO_M.forEach(m => { m.material = m.material.clone(); m.material.map = MURO_TX113; });
// as juntas verticais VISÍVEIS da muralha (x no mundo): nenhuma com a textura nova; o caso faixaMuro devolve a textura de blocos e as juntas dela (a cada 5,42 m, alternadas)
let _juntasMuro = [];
if (TESTE === 'faixaMuro') { MURO_M.forEach(m => { m.material.map = blocoTx('#e6cc94', 3); }); const x0 = MURO_H[0] - MURO_L / 2, passo = MURO_L / 3 / 8; for (let x = x0; x <= x0 + MURO_L; x += passo) _juntasMuro.push(x); }

// os GRUPOS da rua [164]: profundidades diferentes, nada em fila reta (regra 35), cada plano com gente diferente
//   "o MUNDO" (de fora): homem, a3 e merc, sempre os mesmos (03, 08, 11); a COMUNIDADE ("a gente"): anc2, servo, a1, a2, a filha, am1 (regra K1: nenhum "de fora" é o de pele mais escura)
const SEG = { anc2: [RX + 0.38, 0.0], servo: [RX - 0.34, -0.1], a1: [RX - 1.15, -0.35] };   // 02: o ancião segura o ombro do rapaz aflito (maoOmbro de 088/113)
const POVO = { homem: [RX - 0.85, 0.55], merc: [RX + 0.9, 0.35], a3: [RX + 0.12, -0.9], vend: [RX + 1.9, -6.0] };   // 03: o mundo olha
const GLO = { cana: [RX - 0.82, 0.2], d5: [RX + 0.0, 0.0], am2: [RX + 0.82, 0.2] };   // [164 r1] 05: juntos, dentro da luz (a coluna atrás de d5)
const FILHA_P = [RX + 0.1, 0.0];                                                                    // 06 e 14: a menina sozinha
const NREC = { a1: [RX - 0.42, 0.3], a3: [RX + 0.42, 0.3] };   // [164 r1] 08: SÓ os dois (a palma de a1 chega no rapaz de fora, a3; ninguém no meio)   // 08: a comunidade (à esquerda) e o mundo (à direita)
const SERVO_P = [RX - 0.1, 0.1];                                                                    // 09: o rapaz pergunta
const JNR = { a2: [RX - 1.25, -1.0], jesus: [RX - 0.45, 0.3], a3: [RX + 0.44, 0.3] };   // [164 r1] Jesus e o homem de perto; a2 atrás, à esquerda   // a2 atrás, à ESQUERDA de Jesus (o gesto de Jesus vai para a direita, para o homem)    // 11: Jesus (com a2) e o mundo
const FAM = { a1: [RX - 0.84, 0.15], filha: [RX + 0.06, 1.5], am1: [RX + 0.74, 0.15], isaias: [RX - 1.9, -5.0] };   // [164 r1] 13: juntos, a menina no meio (a coluna atrás dela)
const LOU = { d1: [RX - 0.82, 0.2], cana: [RX + 0.0, 0.0], isaias: [RX + 0.82, 0.2] };   // [164 r1] 16: juntos, dentro da luz (a coluna atrás de cana)
const PAR164 = { d1: [RX - 0.65, 0.0], cana: [RX + 0.42, 0.0] };   // 17 e 18: os dois LADO A LADO na mesma profundidade (o contraluz de um nunca fica na frente do rosto do outro)
const ESP = [RX + 0.1, 0.0];                                                                        // 20: o velho com a lamparina
const SEED164 = { paulo: 1, anc1: 7, anc2: 11, a1: 13, a2: 17, am1: 19, am2: 23, velho: 29, filha: 31, jesus: 37, homem: 41, a3: 43, vend: 47, d4: 53, isaias: 59, d1: 61, d3: 67, d5: 71, merc: 73, d2: 79, cana: 83, servo: 89 };
Object.assign(SEED, SEED164);
// [164] estado das regras próprias (zerado a cada quadro no render): K1 quem é de dentro/de fora; K3 a água na concha; K4 a lamparina nas mãos; K5 o rosto erguido para a luz
// [164] o QUARTO de João um pouco mais aceso (a lamparina e a luz da noite): os cortes rua ↔ quarto sem salto de brilho > 30 (regra 15), sem escurecer a rua
Object.assign(AMB, {
  // [164] o CREPÚSCULO azul (14 e 20): o céu de cima a baixo na MESMA família (azul → azul-claro, nunca passa pelo cinza: regras 23/54/67) e o alto escuro o bastante
  //   para as primeiras estrelas (R6: luminância ≤ 110); a luz baixa e quente
  crepusculo164: { top: '#2f4fa0', hor: '#b0caee', hs: '#ffdcc0', hg: '#5a4a46', hi: 2.6, kc: '#ffc090', ki: 2.0, luz: '#f8e6da', fog: '#7a8ab8', nuv: '#c8d4f0' } });
Object.assign(AMB, { quarto164: { top: '#1a2050', hor: '#3a4878', hs: '#ffd8b0', hg: '#4a3020', hi: 2.3, kc: '#ffc080', ki: 1.5, luz: '#f8e6d4', fog: '#3a2a20', nuv: '#5a4a60' } });
// [164] as mãos ABERTAS mais baixas (palmas para cima à altura do peito baixo): a concha alta do PERGUNTA_A encostava no véu de cana (regra 199)
const CONCHA_B = { ...SOLTO_O, ...ikBaixo(-1, 140, 560), ...ikBaixo(1, 460, 560), concha: true };
// [164] a mão de JOÃO no peito 5 px mais para o lado que a de Paulo (243, 482: a 3,0% da barba de João, regra 199), dentro do peito (u ≥ 235) e alta (≥ 2/3 do cinto ao queixo)
const PEITO_JOAO = { ...SOLTO_O, ...ikBaixo(-1, 238, 484) };
let _contra164 = null, _palma164 = null, _deFora = null, _agua164 = null, _lampa164 = null, _olhaLuz = null, _ceuLugar = 'cafar';
// [164] a LAMPARINA DA ESPERANÇA (20): a de barro do quarto (a mesma forma da LAMPA3), segura pelas DUAS mãos à frente do corpo, os cotovelos colados (regras 4/133);
//   a chama ACESA (cone laranja + brilho pequeno só em volta da chama, longe do rosto: regra 13). O desenho do cartão nunca é tingido (regra 194)
const LAMPA_H = new THREE.Group(); scene.add(LAMPA_H); LAMPA_H.visible = false;
// [164 r1 · regra 46] a chama em GOTA (gorda embaixo, ponta em cima), laranja SATURADO e com CONTORNO: o cone liso lia como chapéu de festa. A ponta continua em y local 0,05 (K4)
const CHAMA_G = (() => { const g = new THREE.LatheGeometry([[0, 0], [0.02, 0.008], [0.03, 0.03], [0.026, 0.055], [0.015, 0.08], [0, 0.11]].map(([x, y]) => new THREE.Vector2(x, y)), 16); g.translate(0, -0.06, 0); return g; })();
const CHAMA_H = new THREE.Mesh(CHAMA_G, new THREE.MeshBasicMaterial({ color: '#ff8c1a', fog: false }));
{ const barro = toon('#b8743a'); add(LAMPA_H, new THREE.Mesh(elipG(0.11, 0.045, 0.075), barro), 0, 0.045, 0, 0.01); add(LAMPA_H, new THREE.Mesh(cil(0.022, 0.03, 0.06, 10), barro), 0.09, 0.07, 0, 0.008);
  add(LAMPA_H, new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.01, 6, 14), barro), -0.12, 0.07, 0, 0.004); CHAMA_H.position.set(0.09, 0.14, 0); LAMPA_H.add(CHAMA_H); contorno(CHAMA_H, 0.004); }
const LAMPA_U = 55, LAMPA_V0 = 680, LAMPA_V1 = 680;   // as mãos nos LADOS da lamparina (u 300 ± 55 = 0,22 m), BAIXA e com os braços quase retos (v 680: subir até o peito abria os cotovelos = mão no quadril, regras 4/133; e a chama ficava junto da barba)
const lampaV = ks => lerp(LAMPA_V0, LAMPA_V1, clamp(ks));
const lampaPose = ks => ({ ...SOLTO_O, ...ikBaixo(-1, 300 - LAMPA_U, lampaV(ks)), ...ikBaixo(1, 300 + LAMPA_U, lampaV(ks)) });
function lampadaNasMaos(k) { const po = _pose[k]; if (!po || !po.arms) return; const bE = bracoPos(po.arms, -1).mao, bD = bracoPos(po.arms, 1).mao, u = (bE[0] + bD[0]) / 2, v = (bE[1] + bD[1]) / 2;
  const C = frente(poseCartao(k, u, v - 6), 0.1); LAMPA_H.visible = true; LAMPA_H.position.copy(C); LAMPA_H.rotation.set(0, yawDe(cards[k].m) - 0.35, 0); LAMPA_H.updateMatrixWorld(true);
  const F = CHAMA_H.getWorldPosition(V3(0, 0, 0)); glow(F.x, F.y + 0.01, F.z - 0.02, 0.2, 0.7); _lampa164 = { k }; }
// estado das regras próprias [113] (zerado a cada quadro no render)
let _arco = null, _separa = null, _luzPlano = false, _gloria = null, _orantes = [], _lei = null, _ceuEstrelas = false;

// o ARCO-ÍRIS ("as alianças"): 7 faixas pastel, OPACAS, sem contorno; o centro ATRÁS da muralha, à direita do grupo; as duas PONTAS descem atrás da muralha
//   (nunca soltas no ar) e o arco inteiro cabe no quadro (nunca cortado pela borda); SOBE de trás da muralha por ESCALA (regra 14)
const ARCO = new THREE.Group(); scene.add(ARCO); ARCO.visible = false;
const ARCO_C = V3(RX + 4.3, 3.5, -40), ARCO_R = 9.0, ARCO_F = 0.5;   // ARCO_F = largura de cada faixa
{ const cores = ['#e8786a', '#f2a858', '#f4d466', '#8cc878', '#6aa8dc', '#6a7ac8', '#9a7ac8'];
  cores.forEach((c, i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(ARCO_R - i * ARCO_F, ARCO_F * 0.52, 6, 96, Math.PI), new THREE.MeshBasicMaterial({ color: c, fog: false }));
    m.position.set(0, 0, -i * 0.01); ARCO.add(m); }); }
function arcoIris(k) { if (k <= 0.001) return; ARCO.visible = true; ARCO.position.copy(ARCO_C); ARCO.scale.setScalar(Math.max(0.02, k)); ARCO.updateMatrixWorld(true); _arco = { k }; }

// a GLÓRIA: o HALO quente que entra pela borda de CIMA (o centro sempre FORA do quadro: nunca disco, regra 28) e os RAIOS largos e suaves que descem dele,
//   SEM contorno e acabando bem acima das cabeças (regra 116); some no passe sem brilho da AUDIT (contraste medido: regra 42)
const RAIO_TX = (() => { const c = canvas(64, 256), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(255,246,214,0.95)'); gr.addColorStop(0.55, 'rgba(255,236,180,0.45)'); gr.addColorStop(1, 'rgba(255,230,170,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 256);
  const gx = g.createLinearGradient(0, 0, 64, 0); gx.addColorStop(0, 'rgba(0,0,0,1)'); gx.addColorStop(0.5, 'rgba(0,0,0,0)'); gx.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = gx; g.fillRect(0, 0, 64, 256); return tex(c); })();
// [revisão 4] a textura do feixe: corpo quase uniforme (o pé do feixe fica ATRÁS da muralha, que o corta: nada de degradê longo, que sobre o azul passava pelo CINZA)
//   e bordas laterais curtas e suaves
const RAIO_TX2 = (() => { const c = canvas(64, 256), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(255,180,60,0.96)'); gr.addColorStop(0.97, 'rgba(255,180,60,0.92)'); gr.addColorStop(1, 'rgba(255,180,60,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 256);   // [revisão 6] a PONTA QUENTE (quase reta): a ponta esmaecida sobre o azul passava pelo neutro
  // [revisão 7] a PONTA do feixe nunca fica sobre o céu: os feixes têm SEMPRE o comprimento inteiro (o pé atrás da muralha) e entram/saem pela LARGURA (ver gloriaFeixes).
  //   Dourado e azul são quase complementares: qualquer ponta esmaecida entre os dois passa pelo neutro (r6: 36,4 s; testei ponta creme e azul-gelo: viram uma tampa
  //   clara e o creme esmaecido sobre o azul ainda dá cinza-claro, 219,224,223)
  const gx = g.createLinearGradient(0, 0, 64, 0); gx.addColorStop(0, 'rgba(0,0,0,1)'); gx.addColorStop(0.05, 'rgba(0,0,0,0)'); gx.addColorStop(0.95, 'rgba(0,0,0,0)');   /* [revisão 6] bordas laterais estreitas (a meia-transparência dourado/azul é neutra) */ gx.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = gx; g.fillRect(0, 0, 64, 256); return tex(c); })();
const RAIOS = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: RAIO_TX2, transparent: true, depthWrite: false, fog: false })); m.visible = false; scene.add(m); return m; });   // [revisão 4] DOURADOS e com mistura normal (somados ao céu azul viravam branco-azulado: 'chuva')
const RAIO_A = [-0.62, -0.32, -0.08, 0.14, 0.38, 0.66];
// [revisão 2] a GLÓRIA é uma luz DOURADA e SUAVE que desce da borda de cima: um degradê que cobre a largura toda (as bordas do plano ficam FORA do quadro)
//   e some sem contorno até ~55% da altura; nada de disco, nada branco estourado, nada de raios azulados
const GLO_TX = (() => { const c = canvas(16, 256), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256);
  for (let i = 0; i <= 16; i++) { const x = i / 16, a = Math.pow(1 - x, 2.2) * (3 - 2 * (1 - x)) * (1 - x) * 0.92 + 0; gr.addColorStop(x, `rgba(255,${Math.round(178 + 22 * (1 - x))},${Math.round(70 + 20 * (1 - x))},${a.toFixed(3)})`); }
  g.fillStyle = gr; g.fillRect(0, 0, 16, 256); return tex(c); })();
// [v114 revisão 5] a luz do ALTO do 13/21: dourado → creme claro → quase branco (< 248: não estoura) → azul-gelo → (some no azul do céu); a passagem quente → fria
//   acontece no claro (lum ≥ 230), onde o neutro não é cinza. Sem a parada clara, a mistura dourado/azul passava pelo
//   CINZA-taupe (145,144,143) a 6–8% da altura; com ela, cada linha é dourada, creme (lum ≥ 230) ou azulada (regras 23/33/54/67)
const GLO_TX2 = (() => { const c = canvas(16, 256), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256);
  [[0, '255,186,70,1'], [0.2, '255,205,110,1'], [0.36, '255,244,215,1'], [0.48, '247,247,243,1'], [0.6, '205,228,255,1'], [0.8, '150,190,245,0.85'], [1, '120,170,232,0']].forEach(([k, c]) => gr.addColorStop(k, `rgba(${c})`));
  g.fillStyle = gr; g.fillRect(0, 0, 16, 256); return tex(c); })();
const GLORIA_M = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: GLO_TX2, transparent: true, depthWrite: false, fog: false })); GLORIA_M.visible = false; scene.add(GLORIA_M);
function gloriaAlto(o, yTopo = 1.22) { if (o <= 0.01) return; const d = 30, hh = 2 * d * Math.tan(cam.fov * Math.PI / 360), P = V3(0, yTopo, 0.5).unproject(cam).sub(cam.position).normalize().multiplyScalar(d).add(cam.position);
  _gloria = { o, P }; if (_semBrilho) return;
  const C = V3(0, 0.45, 0.5).unproject(cam).sub(cam.position).normalize(), Cc = cam.position.clone().addScaledVector(C, d / C.dot(cam.getWorldDirection(V3(0, 0, 0))));
  GLORIA_M.visible = true; GLORIA_M.position.copy(Cc); GLORIA_M.quaternion.copy(cam.quaternion); GLORIA_M.scale.set(hh * (W / H) * 1.6, hh * 0.75, 1); GLORIA_M.material.opacity = Math.min(1, o); GLORIA_M.updateMatrixWorld(true); }
// [revisão 3] a GLÓRIA do 13 com FORMA: feixes LARGOS de luz quente que entram na DIAGONAL pelo canto de cima à esquerda (a origem sempre FORA do quadro: nada de
//   disco, sol ou auréola) e descem ATRÁS das cabeças (o plano dos feixes fica 1,5 m atrás do grupo: os cartões os cobrem). O céu continua o do lugar (o mesmo do 12)
// [revisão 4] os feixes saem em LEQUE de UM ponto FORA do quadro (acima da borda de cima, à esquerda): 4 feixes LARGOS e QUENTES, cada um numa direção (nunca listras
//   paralelas, que liam como chuva); o ponto de origem nunca entra no quadro (nada de sol, disco ou auréola)
const FEIXE_O = [-1.25, 2.2], FEIXE_ALVO = [-0.75, -0.1, 0.55, 1.2];
function gloriaFeixes(o, prof, kg = 1, alvos = FEIXE_ALVO) { if (o <= 0.01 && kg <= 0.01) return; const dB = prof, ponto = (nx, ny) => { const v = V3(nx, ny, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(v, dB / v.dot(cam.getWorldDirection(V3(0, 0, 0)))); };
  const hh = 2 * dB * Math.tan(cam.fov * Math.PI / 360), O = ponto(...FEIXE_O), g = Math.min(1, o);   // [revisão 4] sempre opaca: a meia transparência sobre o azul dava CINZA ([revisão 7] e entra pela LARGURA, não mais pelo comprimento)
  _gloria = { o, P: O }; if (_semBrilho) return;
  RAIOS.forEach((m, i) => { if (i >= alvos.length || o <= 0.01) { m.visible = false; return; } const T = ponto(alvos[i], -0.55), d = T.clone().sub(O), L = d.length(), w = hh * (0.085 + 0.012 * Math.sin(i * 2.1));
    const rx = V3(1, 0, 0).applyQuaternion(cam.quaternion), ry = V3(0, 1, 0).applyQuaternion(cam.quaternion), ang = Math.atan2(d.dot(rx), -d.dot(ry));
    m.visible = true; m.material.opacity = 0.94 + 0.06 * Math.sin(_t * 1.3 + i); m.position.copy(O).addScaledVector(d, 0.5); m.quaternion.copy(cam.quaternion); m.rotateZ(ang); m.scale.set(w * g, L, 1); m.updateMatrixWorld(true); });   // [revisão 7] ABRE pela largura (∝ o), comprimento sempre inteiro: a ponta fica atrás da muralha em todo quadro
  // e a luz no alto, pela borda de cima: o degradê dourado → creme → quase branco → azul-gelo (some a ~20% da altura), POR BAIXO dos feixes (eles passam dourados por cima
  //   do azul-gelo: nenhuma emenda neutra no topo deles). [revisão 6] ela se DESENROLA de cima para baixo (kg): o topo é dourado desde o 1º quadro e a borda de baixo, enquanto
  //   desce, é a cor cheia do degradê naquele ponto (nunca meia-transparência sobre o azul)
  // [revisão 7] o desenrolar por recorte (repeat/offset) deixava a borda de baixo DURA, creme sobre azul: uma linha neutra de 100% da largura (51,7 s); comprimir o degradê
  //   deixava, no 1º quadro, tudo espremido em 1–2 linhas (uma linha cinza no topo, 36,1 s). Agora o degradê INTEIRO, no tamanho final, DESCE de fora do quadro (kg):
  //   o que aparece primeiro é a cauda azul-gelo que some no azul, depois o claro, depois o dourado; a passagem quente → fria é sempre pelo claro (lum ≥ 230)
  if (kg <= 0.01) return; const k = Math.min(1, kg), C = ponto(0, 0.8 + 0.4 * (1 - k)); GLORIA_M.visible = true; GLORIA_M.position.copy(C); GLORIA_M.quaternion.copy(cam.quaternion); GLORIA_M.scale.set(hh * (W / H) * 1.4, hh * 0.2, 1);
  GLO_TX2.repeat.set(1, 1); GLO_TX2.offset.set(0, 0); GLORIA_M.material.opacity = 1; GLORIA_M.renderOrder = -1; GLORIA_M.updateMatrixWorld(true); }
function gloriaAltoVelha(o, yTopo = 1.22) { if (o <= 0.01 || _semBrilho) return; const d = 40, ponto = (nx, ny) => { const v = V3(nx, ny, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(v, d); };
  const P = ponto(0, yTopo), hh = 2 * d * Math.tan(cam.fov * Math.PI / 360);
  glowT('p', P.x, P.y, P.z, hh * 2.2, 0.8 * o, hh * 0.34);
  RAIOS.forEach((m, i) => { const a = RAIO_A[i], L = hh * (0.42 + 0.06 * Math.sin(i * 2.3)), w = hh * 0.09; m.visible = true; m.material.opacity = 0.55 * o * (0.85 + 0.15 * Math.sin(_t * 1.3 + i));
    m.position.copy(P); m.quaternion.copy(cam.quaternion); m.rotateZ(a * 0.55); m.translateY(-L / 2); m.scale.set(w, L, 1); m.updateMatrixWorld(true); });
  _gloria = { o, P }; }

// as ESTRELAS das promessas: pontinhos de luz de 4 pontas (SEM disco de halo), pequenos (raio ≤ 1,2% da largura), que CINTILAM; espalhados no céu da noite, longe das cabeças
const ESTR_TX = (() => { const c = canvas(64, 64), g = c.getContext('2d'); g.fillStyle = '#fffbe8'; g.beginPath(); g.moveTo(32, 2); g.quadraticCurveTo(35, 29, 62, 32); g.quadraticCurveTo(35, 35, 32, 62); g.quadraticCurveTo(29, 35, 2, 32); g.quadraticCurveTo(29, 29, 32, 2); g.fill(); return tex(c); })();
const ESTR113 = Array.from({ length: 34 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: ESTR_TX, transparent: true, depthWrite: false, fog: false })); m.visible = false; scene.add(m);
  m.userData = { x: -0.9 + 1.8 * rnd(i * 3.7 + 1), y: 0.3 + 0.62 * rnd(i * 5.3 + 2), s: 0.55 + 0.45 * rnd(i * 7.1), f: 2 + 3 * rnd(i * 2.9), ord: rnd(i * 11.3) }; return m; });
const ESTR_R = 0.011;   // o raio de uma estrela de escala 1, em fração da LARGURA do quadro
function estrelas113(t, k, yMin = 0.3) { NUVENS.forEach(g => g.visible = false); _ceuEstrelas = true;
  for (const m of ESTR113) { const u = m.userData, e = sm(clamp((k - u.ord * 0.8) / 0.2)); if (e <= 0.01 || u.y < yMin) continue;
    const dir = V3(u.x, u.y, 0.5).unproject(cam).sub(cam.position).normalize(), d = 80, P = cam.position.clone().addScaledVector(dir, d), wM = 2 * d * Math.tan(cam.fov * Math.PI / 360) * W / H;
    const tw = 0.75 + 0.25 * Math.sin(t * u.f + u.ord * 20); m.visible = true; m.position.copy(P); m.quaternion.copy(cam.quaternion); m.rotateZ(u.ord); m.scale.setScalar(2 * ESTR_R * wM * u.s * e * tw); m.updateMatrixWorld(true); _estrelas.push(m); } }
// a NOITE da rua (chão e muralha escurecidos, o céu azul-noite: azul → azul-claro na mesma família, nunca cinza: regras 23/54) e o QUARTO à noite (a lamparina)
Object.assign(AMB, {
  noite113: { top: '#2a3c8a', hor: '#7490d6', hs: '#b8c6ee', hg: '#3a3a52', hi: 2.2, kc: '#c4d0f4', ki: 1.45, luz: '#c8d0ec', fog: '#2a3460', nuv: '#5a6488' },
  quartoN: { top: '#1a2050', hor: '#3a4878', hs: '#ffd8b0', hg: '#4a3020', hi: 1.75, kc: '#ffc080', ki: 1.15, luz: '#f8e6d4', fog: '#3a2a20', nuv: '#5a4a60' },
  quartoAmor: { top: '#1a2050', hor: '#3a4878', hs: '#ffd8b0', hg: '#4a3020', hi: 2.0, kc: '#ffc080', ki: 1.32, luz: '#f8e6d4', fog: '#3a2a20', nuv: '#5a4a60' },   // [revisão 4] o 22: o mesmo quarto com a lamparina um pouco mais acesa (o fim quente; o corte vindo da glória do 21 não despenca)
  quartoI: { top: '#1a2050', hor: '#3a4878', hs: '#ffd8b0', hg: '#4a3020', hi: 1.3, kc: '#ffc080', ki: 0.85, luz: '#f8e6d4', fog: '#3a2a20', nuv: '#5a4a60' },   // o INSERT da mesinha (06): o mesmo quarto, menos luz no detalhe de perto (sem salto de brilho no corte para 07)
  gloria113: { top: '#c0783c', hor: '#f4d29a', hs: '#fff0d8', hg: '#7a6a50', hi: 1.25, kc: '#fff0d4', ki: 1.0, luz: '#fff6ea', fog: '#ecd8b4', nuv: '#ffe8c8' },   // [revisão 2] o dia DOURADO da glória: a luz quente sobre um céu quente (nunca cinza no meio do degradê)
  tarde113: { top: '#4466b0', hor: '#f2c08a', hs: '#ffdcc0', hg: '#5a4a46', hi: 1.25, kc: '#ffc090', ki: 1.05, luz: '#f8e6da', fog: '#c89a80', nuv: '#f0c8a8' },
});
// as TÁBUAS DA LEI (duas pedras de topo redondo, LISAS: nenhuma letra), seguradas pelo ancião à frente do peito com as duas mãos
const TABUAS = new THREE.Group(); scene.add(TABUAS); TABUAS.visible = false;
{ const s = new THREE.Shape(); s.moveTo(-0.13, 0); s.lineTo(0.13, 0); s.lineTo(0.13, 0.3); s.absarc(0, 0.3, 0.13, 0, Math.PI, false); s.lineTo(-0.13, 0);
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: false, curveSegments: 16 });
  for (const sg of [-1, 1]) { const m = add(TABUAS, new THREE.Mesh(geo, toon('#b4aea2')), sg * 0.05, sg < 0 ? 0.015 : 0, sg < 0 ? -0.05 : 0, 0.008); m.rotation.z = -sg * 0.03; } }   // [revisão 3] as duas tábuas JUNTAS, uma um pouco à frente da outra (0,36 m de largura: cabem entre as mãos)
const TAB_H = 0.43;
const PEDRA_T = new THREE.Mesh(box(1, 1, 1), toon('#8a8478')); scene.add(PEDRA_T); PEDRA_T.visible = false;   // [revisão 3] a pedra da revisão 2 NÃO é mais usada (tábuas em pé sobre um bloco liam como lápide); fica só para o caso ?teste=tabuasPedestal
// [revisão 3] as TÁBUAS NAS MÃOS do ancião, À FRENTE DO CORPO, do peito à cintura (a base em v 692 do cartão, o topo do arco em v ≈ 450, abaixo da barba), SEM apoio nenhum:
//   as duas mãos seguram os cantos de BAIXO (v 690), os braços quase retos ao lado do corpo, por FORA das bordas (as mãos e os braços à vista dos dois lados)
function tabuasNasMaos(k) { const C = frente(poseCartao(k, 300, 692), 0.07);
  TABUAS.visible = true; TABUAS.position.set(C.x, C.y, C.z); TABUAS.quaternion.copy(cam.quaternion); TABUAS.rotation.x = 0; TABUAS.rotation.z = 0;
  TABUAS.rotation.y = yawDe(TABUAS); TABUAS.scale.set(0.78, 1.12, 1); TABUAS.updateMatrixWorld(true); _lei = { k }; }   // [revisão 3] mais estreitas (0,28 m): os braços passam por FORA delas
// as mãos do ancião nos CANTOS DE BAIXO das tábuas, os braços quase retos e os cotovelos baixos (regras 4/133/197: a mão abaixo do cinto, nada de "mão na cintura")
const ikFora113 = (sd, u, v) => { const r = [1, -1].map(q => ikRamo(sd, u, v, q)), c = r.map(x => bracoPos({ ...SOLTO_O, ...x }, sd).cot[0]); return sd * (c[0] - c[1]) >= 0 ? r[0] : r[1]; };   // o ramo com o COTOVELO PARA FORA (o braço à vista ao lado das tábuas)
const TABUAS_P = { ...ikBaixo(-1, 226, 690), ...ikBaixo(1, 374, 690) };   // [revisão 3] os braços quase RETOS ao lado do corpo (o cotovelo < 45 px para fora: nada de mão no quadril), as mãos nos cantos de baixo
// o INCENSÁRIO (o culto): a tigela de barro sobre um pé baixo, ATRÁS dos dois; a fumaça clara SOBE em fiapos (FUMOS de 110) e some antes das cabeças
const INCENS = new THREE.Group(); scene.add(INCENS); INCENS.visible = false;
{ const barro = toon('#a8643a'); add(INCENS, new THREE.Mesh(cil(0.05, 0.09, 0.5, 12), toon('#8a5a34')), 0, 0.25, 0, 0.01);
  const tig = [[0.0, 0], [0.12, 0.0], [0.17, 0.07], [0.18, 0.1], [0.16, 0.1], [0.15, 0.08], [0, 0.04]].map(([x, y]) => new THREE.Vector2(x, y));
  add(INCENS, new THREE.Mesh(new THREE.LatheGeometry(tig, 20), barro), 0, 0.5, 0, 0.01);
  add(INCENS, new THREE.Mesh(elipG(0.12, 0.03, 0.12), toon('#e8803a')), 0, 0.58, 0, 0); }
function incenso(t, o) { INCENS.visible = true; INCENS.position.copy(INC); INCENS.updateMatrixWorld(true); if (o <= 0.01) return;
  for (let i = 0; i < 9; i++) { const f = ((t * 0.55 + i / 9) % 1), y = 0.65 + f * 1.25, x = INC.x + 0.07 * Math.sin(t * 1.6 + i * 1.7) * (0.4 + f), a = o * Math.sin(Math.PI * Math.min(1, f * 1.4)) * (1 - f);
    fumo(x, y, INC.z - 0.02, 0.16 + 0.22 * f, 0.55 * a, '#f4ecdc'); } }
// mãos postas à altura do PEITO (não no cinto: regras 4/133), os cotovelos junto do corpo
const ORA_P = { ...ikRamo(-1, 292, 526, -1), ...ikRamo(1, 308, 526, 1), ora: true };
// [088 revisão] ABRAÇO de 064-rute (aprovado): quem (à frente, z + 0,1) fica do lado sdQ do outro; o braço PRÓXIMO de cada um passa POR TRÁS do outro
//   (p.semBraco) e só a MÃO aparece no lado de lá (p.maosOutro): a de quem abraça na escápula do outro, a do outro na cintura de quem abraça.
//   Os rostos a ~0,59 m (as cabeças só encostam no contorno); quem está de olhos fechados não se inclina (regra 95).
function abraco(quem, outro, xO, z, sdQ, k, pQ, pO, L, sep = 0.59) {
  const xQ = xO + sdQ * sep, DQ = ELENCO[quem], DO = ELENCO[outro];
  poe(quem, xQ, z + 0.1); poe(outro, xO, z);
  const ladoQ = sdQ < 0 ? 'd' : 'e', ladoO = sdQ < 0 ? 'e' : 'd', fechado = k >= 0.6;
  const vaiQ = sdQ < 0 ? ikBaixo(1, 300 - sdQ * 190, 520) : ikBaixo(-1, 300 - sdQ * 190, 520);
  const vaiO = sdQ < 0 ? ikBaixo(-1, 300 + sdQ * 190, 560) : ikBaixo(1, 300 + sdQ * 190, 560);
  const escap = [300 - sdQ * 105, 450], cint = [300 + sdQ * 138, 500];   // [088 rev 3] a mão do outro nas COSTAS de quem abraça (borda do corpo, altura da escápula), não na cintura
  const maoNoOutro = { de: [escap[0] - sdQ * 34, escap[1] - 18], ate: escap, manga: DQ.manto, pele: DQ.pele };
  const maoNoQuem = { de: [cint[0] + sdQ * 34, cint[1] + 6], ate: cint, manga: DO.manto, pele: DO.pele };
  pessoa(quem, xQ, z + 0.1, { blink: false, look: 0, ...pQ, ...angMix(SOLTO, { ...SOLTO, ...vaiQ }, Math.min(1, k / 0.6)), ...(fechado ? { semBraco: ladoQ } : {}) }, L);   // [rev 3] a mão do filho NÃO aparece (o braço dele fica todo atrás do pai): lia como terceira mão
  pessoa(outro, xO, z, { blink: false, look: 0, ...pO, ...angMix(SOLTO, { ...SOLTO, ...vaiO }, Math.min(1, k / 0.6)), ...(fechado ? { semBraco: ladoO } : {}), maosOutro: fechado ? [maoNoOutro] : undefined }, L);
  if (fechado) { _maos[quem] = [doCartao(outro, ...escap), _maos[quem][sdQ < 0 ? 0 : 1]]; _maos[outro] = [_maos[outro][sdQ < 0 ? 1 : 0]]; }
  if (k > 0.85) { _abraco = { quem, outro }; _toques.push([quem, outro]); }
}

// ═════════ [164 r1 · regras 28/61/87/91/103/128] a LUZ DO PAI nos planos abertos (05, 13, 16): uma COLUNA larga que desce de FORA do quadro ATRÁS do grupo
//   do do meio (a frente do cilindro fica atrás dos cartões: o brilho aparece ENTRE e EM VOLTA deles, nunca tingindo um rosto; os dos lados fora do cilindro, com o
//   CONTRALUZ atrás de cada um), com a POÇA no chão sob os pés de todos
//   (encosta neles). Forma e cor que não existem na luz do dia: nada de faixa no alto, nada de raios de canto (liam como sol fora do quadro). Nos closes: só o contraluz.
const CIL_G = mkCil(0.6, 9, '#ffd070', '#fff4d8', 0.34, 0.09); const POCA_G = mkPoca(); CIL_G.poca = POCA_G; CILS.push(CIL_G);
let _luzGrupo = null;   // { ks, min }: quem recebe (K7 mede o brilho ATRÁS de cada um, com e sem a luz)
function luzNoGrupo(ks, o, meio) { const ps = ks.map(k => cards[k].m.position), xs = ps.map(p => p.x), zs = ps.map(p => p.z), M = cards[meio].m.position;
  const z0 = Math.min(...zs), x0 = Math.min(...xs), x1 = Math.max(...xs), zm = zs.reduce((a, b) => a + b, 0) / zs.length;
  CIL_G.G.position.set(M.x, 4.5, z0 - CIL_G.r - 0.12); POCA_G.position.set((x0 + x1) / 2, 0.045, zm + 0.05); POCA_G.scale.set(((x1 - x0) / 2 + 0.55) / 0.75, 0.75, 1);
  luzSobre(CIL_G, POCA_G, o); _perdao = { C: CIL_G, quem: meio, outro: null };   // quem está SOB a coluna (o do meio: a regra P confere o eixo dentro da meia-largura dele)
  if (o > 0.01) for (const k of ks) contraluz(k, o);
  if (_semBrilho) { CIL_G.set(0); POCA_G.visible = false; } }
// ═════════ [171] lugares, adereços e efeitos novos (depois dos de 113/164) ═════════
// ——— a CASA da família à noite (x = −2500, longe de tudo): chão de terra batida, paredes de reboco de 7 m (nada de céu dentro da sala: regra 89), a PORTA na parede do
//     FUNDO com uma CORTINA de pano listrado pendurada na verga (não é porta de dobradiça: nada gira, nenhuma mão), a MESINHA com o pão e a LAMPARINA numa prateleira ———
const CAX = -2500, CAZ = 0;
const PQ171 = { x: CAX - 1.2, z: -2.9, w: 1.05, h: 2.1 };   // o vão da porta na face de DENTRO da parede do FUNDO (z = −2,9)
const REBOCO171 = textura('#e4c8a0', g => { for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,240,220' : '150,110,70'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 2);
const CASA171 = new THREE.Group(); scene.add(CASA171);
{ add(CASA171, new THREE.Mesh(box(10, 0.06, 12), toon('#ffffff', { map: terraTx('#a88a64', 6) })), CAX, 0, CAZ + 1.5, 0);
  for (const s of [-1, 1]) add(CASA171, new THREE.Mesh(box(0.2, 7.0, 9.4), toon('#ffffff', { map: REBOCO171 })), CAX + s * 3.2, 3.5, 1.7, 0.03);   // as paredes dos lados
  // o FUNDO em 3 pedaços (o vão da porta aberto de verdade: o pano da noite fica ATRÁS dele, do lado de fora)
  const xA = PQ171.x - PQ171.w / 2, xB = PQ171.x + PQ171.w / 2, z = -3.0;
  add(CASA171, new THREE.Mesh(box(xA - (CAX - 3.3), 7.0, 0.2), toon('#ffffff', { map: REBOCO171 })), (xA + CAX - 3.3) / 2, 3.5, z, 0);   // sem contorno: as arestas dos pedaços da parede viravam fios sobre as cabeças (regra 109)
  add(CASA171, new THREE.Mesh(box(CAX + 3.3 - xB, 7.0, 0.2), toon('#ffffff', { map: REBOCO171 })), (xB + CAX + 3.3) / 2, 3.5, z, 0);
  add(CASA171, new THREE.Mesh(box(PQ171.w, 7.0 - PQ171.h, 0.2), toon('#ffffff', { map: REBOCO171 })), PQ171.x, PQ171.h + (7.0 - PQ171.h) / 2, z, 0);
  const mad = toon('#7a5434');   // o BATENTE de madeira (os dois lados e a verga) e a soleira
  for (const s of [-1, 1]) add(CASA171, new THREE.Mesh(box(0.1, PQ171.h + 0.1, 0.26), mad), PQ171.x + s * (PQ171.w / 2 + 0.05), (PQ171.h + 0.1) / 2, z + 0.02, 0.012);
  add(CASA171, new THREE.Mesh(box(PQ171.w + 0.34, 0.14, 0.28), mad), PQ171.x, PQ171.h + 0.07, z + 0.03, 0.012);
  add(CASA171, new THREE.Mesh(box(PQ171.w + 0.1, 0.05, 0.3), toon('#8a6a48')), PQ171.x, 0.05, z + 0.02, 0.008); }
// a NOITE lá fora, vista pelo vão: um pano grande AZUL-NOITE (a mesma família de azul de cima a baixo, nunca cinza: regras 23/54), com o MORRO escuro embaixo e três
//   estrelinhas de 4 pontas pequenas (regra R6: pontinho, nunca bolha); fica 1,3 m FORA da parede (o vão mostra a noite em profundidade)
const NOITE_TX = (() => { const c = canvas(256, 512), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#1c2c6c'); gr.addColorStop(0.62, '#3a58a8'); gr.addColorStop(1, '#4a6ab8');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 512); g.fillStyle = '#24304a'; g.beginPath(); g.moveTo(0, 430); g.quadraticCurveTo(90, 360, 170, 410); g.quadraticCurveTo(220, 440, 256, 400); g.lineTo(256, 512); g.lineTo(0, 512); g.fill();
  g.fillStyle = '#fffbe8'; for (const [x, y, r] of [[60, 120, 7], [180, 170, 6], [120, 270, 5]]) { g.beginPath(); g.moveTo(x, y - r * 2); g.quadraticCurveTo(x + 1, y - 1, x + r * 2, y); g.quadraticCurveTo(x + 1, y + 1, x, y + r * 2); g.quadraticCurveTo(x - 1, y + 1, x - r * 2, y); g.quadraticCurveTo(x - 1, y - 1, x, y - r * 2); g.fill(); }
  return tex(c); })();
const NOITE_Q = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 4.2), new THREE.MeshBasicMaterial({ map: NOITE_TX, fog: false })); NOITE_Q.position.set(PQ171.x, 1.6, PQ171.z - 1.4); CASA171.add(NOITE_Q);
// a LUZ DA LUA que entra pelo vão quando a cortina se abre: uma faixa azul-clara TRANSLÚCIDA no chão (nunca dourada: não é a luz de Deus, regra 87)
const LUAR_TX = (() => { const c = canvas(64, 256), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(190,210,255,0.9)'); gr.addColorStop(1, 'rgba(190,210,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 256); return tex(c); })();
const LUAR = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 2.2), new THREE.MeshBasicMaterial({ map: LUAR_TX, transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }));
LUAR.rotation.x = -Math.PI / 2; LUAR.position.set(PQ171.x, 0.04, PQ171.z + 1.1); CASA171.add(LUAR);
// a CORTINA: pano listrado (terracota e creme, fosco) pendurado na verga; o pivô no ALTO (o vento a empurra para DENTRO da sala girando em volta da verga, no máximo 49°);
//   a forma ondula com o vento (cada quadro calculado só de t: regra 198); enrolada (19) ela sobe e vira um rolo junto da verga
const CORT_TX = textura('#b8643a', g => { g.fillStyle = '#f0dcb4'; for (let i = 0; i < 6; i++) g.fillRect(0, 40 + i * 84, 512, 22); g.fillStyle = 'rgba(80,30,10,.25)'; for (let i = 0; i < 6; i++) g.fillRect(0, 62 + i * 84, 512, 6); }, 1);
const CORT_H = PQ171.h - 0.02, CORT_ANG = 0.85, CORT_ALC = CORT_H * Math.sin(CORT_ANG);   // o alcance da barra para dentro da sala (m)
const CORT_G = new THREE.PlaneGeometry(PQ171.w + 0.08, CORT_H, 10, 18); CORT_G.translate(0, -CORT_H / 2, 0);
const CORT_P0 = CORT_G.attributes.position.array.slice();
const CORTINA = new THREE.Group(); CASA171.add(CORTINA); CORTINA.position.set(PQ171.x, PQ171.h, PQ171.z + 0.04);
const CORT_M = new THREE.Mesh(CORT_G, toon('#ffffff', { map: CORT_TX, side: THREE.DoubleSide })); CORTINA.add(CORT_M);
const CORT_ROLO = new THREE.Mesh(cil(0.075, 0.075, PQ171.w + 0.08, 14), toon('#b8643a')); CORT_ROLO.rotation.z = Math.PI / 2; CORT_ROLO.position.set(0, -0.08, 0.06); CORTINA.add(CORT_ROLO); contorno(CORT_ROLO, 0.008); CORT_ROLO.visible = false;
let _cortina = null;   // AUDIT K9: { k, ang, enrola }
// k 0..1 = o quanto o VENTO abre (0 pendurada, 1 aberta 49° para dentro); enrola 0..1 = enrolada para cima (19)
function cortina(t, k, enrola = 0) { k = clamp(k); const ang = CORT_ANG * sm(k) + 0.04 * Math.sin(t * 2.1) * k, p = CORT_G.attributes.position.array;
  CORTINA.rotation.set(-ang, 0, 0); const sy = 1 - 0.95 * clamp(enrola);
  for (let i = 0; i < p.length; i += 3) { const x = CORT_P0[i], y = CORT_P0[i + 1], d = -y / CORT_H;   // d: 0 no alto … 1 na barra
    p[i] = x; p[i + 1] = y * sy; p[i + 2] = (0.015 + 0.15 * k) * d * Math.sin(t * 5.2 + x * 5 + d * 3) + 0.05 * k * d * d; }
  CORT_G.attributes.position.needsUpdate = true; CORT_G.computeVertexNormals(); CORT_M.visible = enrola < 0.97; CORT_ROLO.visible = enrola > 0.5;
  CORTINA.updateMatrixWorld(true); LUAR.material.opacity = 0.32 * Math.max(sm(k), clamp(enrola)); LUAR.scale.set(1, 0.4 + 0.6 * Math.max(sm(k), clamp(enrola)), 1); LUAR.position.z = PQ171.z + 0.05 + 1.1 * LUAR.scale.y;
  _cortina = { k, ang, enrola }; }
// a MESINHA da casa com a LAMPARINA acesa (a mesma forma da de 113) — a luz prática QUENTE da sala
const MESA171 = V3(CAX + 1.9, 0, -2.5), MESA171_H = 0.74;
const LAMP171 = V3(CAX + 0.95, 2.4, -2.8);
const CHAMA171 = new THREE.Mesh(CHAMA_G, new THREE.MeshBasicMaterial({ color: '#ff8c1a', fog: false }));
{ const mad = toon('#7a5434'); add(CASA171, new THREE.Mesh(box(0.8, 0.05, 0.5), mad), MESA171.x, MESA171_H - 0.025, MESA171.z, 0.015);
  for (const [dx, dz] of [[-0.35, -0.2], [0.35, -0.2], [-0.35, 0.2], [0.35, 0.2]]) add(CASA171, new THREE.Mesh(box(0.05, MESA171_H - 0.05, 0.05), mad), MESA171.x + dx, (MESA171_H - 0.05) / 2, MESA171.z + dz, 0.01);
  // a LAMPARINA fica numa PRATELEIRA da parede do fundo, ACIMA das cabeças (2,4 m): nos planos da família ela aparece entre eles e o teto, nunca atrás de um rosto
  add(CASA171, new THREE.Mesh(box(0.7, 0.05, 0.22), mad), LAMP171.x, LAMP171.y - 0.025, LAMP171.z, 0.012);
  for (const s of [-1, 1]) add(CASA171, new THREE.Mesh(box(0.04, 0.16, 0.18), mad), LAMP171.x + s * 0.28, LAMP171.y - 0.13, LAMP171.z - 0.01, 0.006);
  const L = new THREE.Group(); CASA171.add(L); L.position.set(LAMP171.x, LAMP171.y, LAMP171.z + 0.02); L.scale.setScalar(1.5);
  const barro = toon('#b8743a'); add(L, new THREE.Mesh(elipG(0.11, 0.045, 0.075), barro), 0, 0.045, 0, 0.01); add(L, new THREE.Mesh(cil(0.022, 0.03, 0.06, 10), barro), 0.09, 0.07, 0, 0.008);
  add(L, new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.01, 6, 14), barro), -0.12, 0.07, 0, 0.004); CHAMA171.position.set(0.09, 0.14, 0); L.add(CHAMA171); contorno(CHAMA171, 0.004);
  // o PÃO e a tigela ao lado (a casa vivida: quem come à mesa no 07)
  const pao = new THREE.Group(); CASA171.add(pao); pao.position.set(MESA171.x - 0.2, MESA171_H + 0.04, MESA171.z + 0.08);
  add(pao, new THREE.Mesh(elipG(0.13, 0.05, 0.09, 16, 10), toon('#c8843a')), 0, 0, 0, 0.01); for (const s of [-1, 1]) add(pao, new THREE.Mesh(box(0.02, 0.01, 0.1), toon('#f0d090')), s * 0.05, 0.045, 0, 0); }
function lamparina171(o = 1) { const F = CHAMA171.getWorldPosition(V3(0, 0, 0)); glow(F.x, F.y + 0.02, F.z - 0.04, 0.5, 0.75 * o); }
CASA171.visible = false;
// [171 r1] a casa À NOITE: o mesmo céu/névoa do quarto de Paulo, mas a sala bem mais escura (brilho ~105: a lamparina é a luz principal);
//   a luz dos cartões (luz) fica a mesma do quarto: o rosto não muda de cor no corte (regras 15/37)
Object.assign(AMB, { casa171: { ...AMB.quarto164, hi: 1.35, ki: 0.8, hs: '#e8b888' } });
// ——— a BANCA COM TOLDO na rua (x = RX + 5, de dia), só nos planos 09–10 (fora deles some inteira: regras 138/181) ———
//     o balcão com pano listrado, três VASOS de barro em cima, quatro varas e o TOLDO de pano (azul e creme). Na "destruição repentina" as varas da FRENTE escorregam,
//     o toldo DESABA sobre o balcão (gira em volta da borda de trás) e os vasos TOMBAM; ninguém está debaixo dele (K10); poeira clara sobe do balcão
const BAX = RX + 5.0, BAZ = -1.6, B_H = 0.92;
const BANCA_F = 0.62;   // [171 r2b] a banca 38% mais ESTREITA (tampo 1,13 m, toldo 1,24 m): com 1,82/2,0 m ela e o dono não cabiam juntos no 10 (a ponta esquerda saía pela borda, x −1,33; K15)
const BANCA171 = new THREE.Group(); scene.add(BANCA171); BANCA171.visible = false;
const TOLDO = new THREE.Group(), TOLDO_PIV = V3(BAX, 2.3, BAZ - 0.45), TOLDO_DA = 0.85, TOLDO_DB = 0.6, TOLDO_D = TOLDO_DA + TOLDO_DB, TOLDO_W = 2.0 * BANCA_F;
const ABA = new THREE.Group();   // a ABA da frente do toldo (articulada na borda do pano de cima): no desabamento ela cai e fica PENDURADA na frente do balcão
const VARAS_F = [-1, 1].map(() => new THREE.Group()), VASOS171 = [];
const TOLDO_A0 = Math.atan2(0.32, TOLDO_D);   // de pé: a frente 0,32 m mais baixa que a borda de trás
{ const mad = toon('#8a5a34'), pano = textura('#e8d8b0', g => { g.fillStyle = '#c8843a'; for (let i = 0; i < 8; i++) g.fillRect(i * 64, 0, 30, 512); }, 2);
  add(BANCA171, new THREE.Mesh(box(1.7 * BANCA_F, B_H - 0.06, 0.64), toon('#ffffff', { map: pano })), BAX, (B_H - 0.06) / 2, BAZ, 0.02);
  add(BANCA171, new THREE.Mesh(box(1.82 * BANCA_F, 0.06, 0.74), mad), BAX, B_H - 0.03, BAZ, 0.015);
  for (const s of [-1, 1]) add(BANCA171, new THREE.Mesh(cil(0.035, 0.04, 2.3, 8), mad), BAX + s * 0.95 * BANCA_F, 1.15, BAZ - 0.45, 0.01);   // as varas de TRÁS
  const zF = BAZ - 0.45 + TOLDO_D * Math.cos(TOLDO_A0) - 0.04, yF = 2.3 - TOLDO_D * Math.sin(TOLDO_A0);   // as varas da FRENTE seguram a borda da frente
  VARAS_F.forEach((G, i) => { const s = i ? 1 : -1; BANCA171.add(G); G.position.set(BAX + s * 0.95 * BANCA_F, 0, zF); add(G, new THREE.Mesh(cil(0.035, 0.04, yF, 8), mad), 0, yF / 2, 0, 0.01); });
  const lona = textura('#f2ead2', g => { g.fillStyle = '#3d7fb8'; for (let i = 0; i < 8; i++) g.fillRect(i * 64, 0, 32, 512); }, 1);
  BANCA171.add(TOLDO); TOLDO.position.copy(TOLDO_PIV);
  add(TOLDO, new THREE.Mesh(box(TOLDO_W, 0.03, TOLDO_DA), toon('#ffffff', { map: lona })), 0, 0, TOLDO_DA / 2, 0.012);
  TOLDO.add(ABA); ABA.position.set(0, 0, TOLDO_DA);
  add(ABA, new THREE.Mesh(box(TOLDO_W, 0.03, TOLDO_DB), toon('#ffffff', { map: lona })), 0, 0, TOLDO_DB / 2, 0.012);
  for (let i = 0; i < 9; i++) { const f = add(ABA, new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.14, 4), toon(i % 2 ? '#3d7fb8' : '#f2ead2')), -TOLDO_W / 2 + 0.11 + i * (TOLDO_W - 0.22) / 8, -0.07, TOLDO_DB, 0.006); f.rotation.x = Math.PI; }   // a franja da frente
  const perf = [[0.0, 0], [0.09, 0.0], [0.13, 0.07], [0.14, 0.16], [0.10, 0.27], [0.07, 0.31], [0.085, 0.34], [0.07, 0.34], [0.06, 0.31]].map(([x, y]) => new THREE.Vector2(x, y));
  [[-0.5 * BANCA_F, 0.05, '#c0703a', 1.0], [0.05 * BANCA_F, -0.08, '#b8885a', 1.15], [0.55 * BANCA_F, 0.06, '#a8643a', 0.9]].forEach(([dx, dz, c, s]) => { const G = new THREE.Group(); BANCA171.add(G); G.position.set(BAX + dx, B_H, BAZ + dz); G.scale.setScalar(s);
    add(G, new THREE.Mesh(new THREE.LatheGeometry(perf, 20), toon(c, { side: THREE.DoubleSide })), 0, 0, 0, 0.01);
    add(G, new THREE.Mesh(cil(0.142, 0.142, 0.035, 20), toon('#f2e2b8')), 0, 0.12, 0, 0.004); VASOS171.push({ G, dx, dz }); }); }
const TOLDO_Y1 = 1.14;   // caído: o pano de cima DEITADO sobre os vasos tombados (y 1,14) e a aba PENDURADA na frente do balcão (a ponta a ~0,5 m do chão)
let _toldo = null;   // AUDIT K10: { k, mexe }
// k 0..1: as amarras soltam e o PANO do toldo DESPENCA pelas varas até deitar no balcão (desce ~1,2 m) e a ABA da frente cai e fica pendurada (a ponta desce ~1,45 m);
//   os vasos tombam antes, com atraso entre eles. As varas NÃO caem (nada vem na direção das pessoas)
function toldo(t, k) { k = clamp(k); BANCA171.visible = true; const q = k * k * (3 - 2 * k), qa = sm(clamp((k - 0.35) / 0.65));
  TOLDO.position.set(TOLDO_PIV.x, lerp(TOLDO_PIV.y, TOLDO_Y1, q), TOLDO_PIV.z); TOLDO.rotation.set(lerp(TOLDO_A0, 0, q), 0, 0); ABA.rotation.set(lerp(0, 1.45, qa), 0, 0);
  VASOS171.forEach(({ G, dx, dz }, i) => { const r = sm(clamp((k - 0.05 - 0.1 * i) / 0.35)); G.rotation.set(0, i * 0.6, (i % 2 ? -1 : 1) * 1.45 * r); G.position.set(BAX + dx + (i % 2 ? 1 : -1) * 0.1 * r, B_H + 0.13 * r, BAZ + dz); });
  BANCA171.updateMatrixWorld(true); _toldo = { k, mexe: k > 0.001 && k < 0.999 }; }
// a ponta da FRENTE do toldo (a franja) no mundo (regra 29) e a de pé (o 1º quadro)
const frenteToldo = () => ABA.localToWorld(V3(0, 0, TOLDO_DB));
const TOLDO_F0 = V3(TOLDO_PIV.x, TOLDO_PIV.y - TOLDO_D * Math.sin(TOLDO_A0), TOLDO_PIV.z + TOLDO_D * Math.cos(TOLDO_A0));
// ——— os lugares das pessoas [171] ———
const P01 = PQ;                                                       // Paulo no quarto (113/164)
const ANDA02 = { k: 'd5', x0: RX - 0.7, x1: RX + 0.7, z: 0.5 };   // 1,4 m em 1,36 s = 1,03 m/s (passo de quem anda)   // 02: quem passa pela rua (da ESQUERDA para a DIREITA, câmera parada)
const HOMEM04 = [RX + 0.1, 0.2];                                      // 04: o homem que olha o céu e dá de ombros
const SAB06 = { d1: [RX - 0.8, 0.15], cana: [RX + 0.0, -0.05], isaias: [RX + 0.82, 0.15] };   // 06: "vocês já sabem" (acenam)
const CASA07 = [CAX + 0.3, -1.4];                                    // 07: o dono da casa junto da mesinha (a cortina às costas, à esquerda dele)
const PAZ09 = { merc: [BAX + 1.92, 0.0], d2: [BAX + 2.74, -0.2], d4: [BAX + 3.56, 0.0] };   // [171 r2b] o grupo 0,28 m para a esquerda, junto com a borda da banca estreita (a câmera do 09 anda junto)   // o dono da banca ao lado dela; no 10 só ele (e a banca) ficam no quadro   // 09–10: o povo junto da banca (≥ 0,6 m do toldo: K10)
const GRAV11 = [RX - 0.3, 0.1];                                       // 11: a grávida na rua
const FAM13 = { am1: [CAX + 0.55, -0.6], filha: [CAX + 1.37, 0.75], cana: [CAX + 2.13, -0.6] };   // [171 r2] 0,95 m à direita do arranjo de r1 (e a câmera junto): a cabeça de am1 na frente da parede LISA, fora do batente e da verga da porta (K14: verga/prateleira ≥ 3% da altura, batente/canto ≥ 2% da largura)   // a menina no MEIO e à frente (o arranjo aprovado da família de 164)   // 13 e 19: a família acordada, na luz da lamparina
const LUZ14 = { cana: [RX - 0.82, 0.2], d5: [RX + 0.0, 0.0], am2: [RX + 0.82, 0.2] };            // 14: os da luz (o GLO de 164)
const FILHA15 = [RX + 0.1, 0.0];                                      // 15: a menina do dia (o FILHA_P de 164)
const CATRE17 = V3(CAX + 1.0, 0, 0.2);                                // 17: o catre de quem dorme (o desenho de 110 no lugar desta casa)
const VIGIA17 = [CAX + 0.8, -0.9];                                    // 17–18: quem VIGIA, de pé, perto da porta   // [171 r2] 0,7 m à direita: no 17 (câmera alta) o batente passava por trás da cabeça e saía do topo dela (regra 109, K14)
Object.assign(SEED, { d5: 71, d2: 79, d4: 53, merc: 73, am1: 19 });
let _vigia = null, _gravida = null, _catre171 = null, _cortinaZona = 0.6, _toldoZona = 0.6;
// ═════════ [176] Isaías 63–64: os lugares, os adereços e os efeitos desta história ═════════
// ——— a RUA de Israel (x = 1600, a de 113/164/171): as posições FIXAS do povo (regras 105/113/156: o plano aberto 27 traz todos os que aparecem nos closes) ———
//     ISAÍAS à frente, à esquerda (z 1,6); o POVO numa fileira só, 3,8 m atrás (z −2,2), a 1,0 m um do outro (sem cabeça, mão ou rosto encostando: regras 185/193/195):
//     no plano aberto (9:16) só cabem ≥ 25% da altura Isaías à frente; o povo fica inteiro e menor, atrás dele
const RUA176 = { isaias: [RX - 0.75, 1.6], am1: [RX + 0.1, -2.2], cana: [RX + 1.1, -2.2], d5: [RX + 2.1, -2.2] };
const ISA = RUA176.isaias;
Object.assign(SEED, { isaias: 59, am1: 19, cana: 83, d5: 71, d3: 67, a1: 13, am2: 23, velho: 29, merc: 73, a3: 43, anc1: 7, d4: 53 });
let _luzAlvo = null, _luzDesce = null, _pedras = null, _fogo176 = null, _mancha = null, _folha = null, _saiCaminho = null, _nuvemLuz = null, _lembra = false, _ceuAbre = null;

// ═════════ a LEMBRANÇA (x = 3000), no dourado da lembrança (AMB lembraQ de 110; regra 59): os MONTES, a LENHA e quem treme de longe ═════════
const MMX = 3000;
{ add(scene, new THREE.Mesh(box(220, 0.06, 220), toon('#ffffff', { map: capim('#a8b060', 44) })), MMX, 0, -40, 0); morros(MMX, -125, 7, 240); }
// os TRÊS MONTES de pedra (perfil arredondado em 9 faces: desenho, não foto), inteiros no plano 15 (o objeto do verbo, K15)
const MONTE_PERF = [[0, 1], [0.16, 0.95], [0.4, 0.78], [0.62, 0.52], [0.82, 0.25], [1, 0]];
const MONTES_DEF = [[0, -61, 7.4, 11.0], [-4.8, -67, 4.2, 9.6], [5.0, -66, 4.4, 10.0]];   /* [v181 r3 · c11] os laterais 7,4/7,8 → 9,6/10 m: as pedras rolam na encosta de FORA deles ≥ 15% da altura da tela (K29), longe da coluna */   // [v181 r2 · c6] 21 m mais longe (z −61, um pouco mais estreitos: o K15 mede a caixa do conjunto com a margem de 5%): o povo do 15 e do 16 fica de pé na frente deles, com ≥ 25% da altura, e os três montes ainda cabem inteiros
//   // [dx, z, raio da base, altura]   [construtor 4] mais baixos e largos: o cone alto (13 m × 6 m) lia como VULCÃO/pinheiro
// [v181 r2 · construtor 4 · bloqueante 3] MORROS de capim e terra (oliva com faixas suaves): o cone MARROM LISTRADO sob o céu dourado lia como VULCÃO/cupinzeiro (olhar_z3, cortes_1/3)
const MONTE_TX = textura('#76804a', g => { for (let i = 0; i < 9; i++) { g.strokeStyle = `rgba(${i % 2 ? '96,104,56' : '196,204,140'},.08)`; g.lineWidth = 10; g.beginPath(); g.moveTo(0, 40 + i * 56); g.quadraticCurveTo(256, 20 + i * 56 + (i % 3) * 14, 512, 46 + i * 56); g.stroke(); } }, 1);
const MONTES176 = new THREE.Group(); scene.add(MONTES176);
MONTES_DEF.forEach(([dx, z, r, h], i) => { const pts = MONTE_PERF.map(([a, b]) => new THREE.Vector2(a * r, b * h)).reverse();
  const m = add(MONTES176, new THREE.Mesh(new THREE.LatheGeometry(pts, 9), toon(['#ffffff', '#f2eadc', '#faf2e4'][i], { map: MONTE_TX })), MMX + dx, 0, z, 0.06); m.rotation.y = 0.17 + i * 0.5; });
// o raio do monte i na altura y (o perfil, por interpolação)
function raioMonte(i, y) { const [, , r, h] = MONTES_DEF[i], b = clamp(y / h); for (let j = 0; j < MONTE_PERF.length - 1; j++) { const [a0, b0] = MONTE_PERF[j], [a1, b1] = MONTE_PERF[j + 1]; if (b <= b0 && b >= b1) return r * lerp(a0, a1, (b0 - b) / (b0 - b1 || 1)); } return r; }
const PICO = V3(MMX, 11.0, -61);
// as PEDRAS que ROLAM encosta abaixo quando os montes tremem (regra 29: o que o versículo transforma se MOVE ≥ 15% da altura na tela; ninguém perto: K18)
const PED_DEF = [{ m: 2, a: 0.15, y0: 8.0, t0: 0.0, r: 0.7 }, { m: 1, a: -0.15, y0: 7.8, t0: 0.12, r: 0.68 }, { m: 2, a: 0.5, y0: 6.8, t0: 0.21, r: 0.75 }, { m: 1, a: -0.5, y0: 6.4, t0: 0.29, r: 0.7 }];   /* [c11] na FACE (a 0,32–0,5 rad da frente): na silhueta (0,65–0,9) liam "soltas, flutuando" */   /* [v181 r3 · c11] todas nos montes LATERAIS, do lado de fora: no monte do meio caíam na faixa da coluna, acima da lenha ("pedregulho suspenso") */   // [v181 r2 · c6] maiores: a ~54 m as de 0,5–0,75 m de raio eram bolinhas de 20–40 px
// [v181 r2 · c6] a PEDRA é um bloco irregular, OPACO e cinza-pardo (o bege liso e redondo lia como bola ou olho colado na encosta); os vértices iguais se deslocam juntos (função da posição)
const rochaGeo176 = (r, sd) => { const g = new THREE.DodecahedronGeometry(r, 1), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), f = 1 + 0.14 * Math.sin(x * 3.1 / r + sd) * Math.cos(y * 2.7 / r + sd * 1.7) + 0.1 * Math.sin(z * 3.7 / r - sd); p.setXYZ(i, x * f * 1.12, y * f * 0.82, z * f); }
  g.computeVertexNormals(); return g; };
const PED_MAT = [toon('#9a8c72'), toon('#8c7e66'), toon('#a69880'), toon('#847862')];
const PEDRAS176 = PED_DEF.map((d, i) => { const m = new THREE.Mesh(rochaGeo176(d.r, i + 1), PED_MAT[i % 4]); contorno(m, 0.03); scene.add(m); return m; });
const TREME0 = 34.95, ROLA_T = 0.85, PED_PARA = 0.6;   /* [v181 r3 · c11] param na encosta BAIXA (1,2 m), apoiadas, acima das cabeças na tela do 15 */   // as pedras se soltam com o tremor (começa em "montes", 34,72) e rolam 0,85 s: em "tremem" (35,28) já descem a encosta
// o estado das pedras SÓ do tempo (regra 198): escondidas DENTRO do monte até o tremor; o tremor as SOLTA (sobem à superfície em 0,25 s) e elas rolam 0,85 s (acelerando) até o pé do monte e param, sempre INTEIRAS e OPACAS (K28)
function pedrasEm(t) { const out = []; PED_DEF.forEach((d, i) => { const [dx, z] = MONTES_DEF[d.m], s = clamp((t - TREME0 - d.t0) / ROLA_T), q = s * s, y = lerp(d.y0, PED_PARA, q), em = ease(t, TREME0 + d.t0 - 0.25, TREME0 + d.t0),
    R = raioMonte(d.m, y) + d.r * (0.15 + 0.2 * Math.min(1, s * 4)) - 1.1 * d.r * (1 - em);   /* [c10] 0,55 → 0,2: encostadas na encosta */
  const P = PEDRAS176[i]; P.position.set(MMX + dx + Math.sin(d.a) * R, y + d.r * 0.45, z + Math.cos(d.a) * R); P.rotation.set(-(d.y0 - y) / d.r, i, 0.3 * i); P.updateMatrixWorld(true); out.push({ P, s }); }); return out; }
const pedraSobe = i => { const d = PED_DEF[i], [dx, z] = MONTES_DEF[d.m], R = raioMonte(d.m, d.y0) + d.r * 0.15; return V3(MMX + dx + Math.sin(d.a) * R, d.y0 + d.r * 0.45, z + Math.cos(d.a) * R); }
// o TREMOR dos montes (de "montes" ao fim de "tremem"): o monte treme de lado (deslocamento curto e rápido, 0,30 m a 9 Hz) e leva as pedras junto (só função de t)
const tremor = t => 0.30 * Math.sin(t * 57) * ease(t, 34.72, 34.9) * (1 - ease(t, 35.8, 36.04));
function montesTremem(t) { const dx = tremor(t); MONTES176.position.x = dx; MONTES176.updateMatrixWorld(true); const ps = pedrasEm(t); ps.forEach(({ P }) => { P.position.x += dx; P.updateMatrixWorld(true); });
  // [v181 r2 · c6] a poeira só DEPOIS que a ÚLTIMA pedra para (36,09 s: a de uma pedra que já parou passava na frente de outra ainda rolando: K28) e ATRÁS delas (a nuvem de poeira que passava por cima da pedra rolando a fazia lida como pedra semitransparente, "fantasma": K28)
  ps.forEach(({ P }, i) => { const a = t - TREME0 - 0.29 - ROLA_T; if (a > 0 && a < 1.0) fumo(P.position.x, 0.7 + 0.8 * a, P.position.z - 1.6, 2.4 + 1.5 * a, 0.45 * (1 - a), '#f2e6cc'); });
  _pedras = { ps: ps.map(({ P }) => P), s: ps.map(({ s }) => s) }; return ps; }
// a COLUNA DE LUZ que DESCE DAS NUVENS sobre os montes ("quando tu desce"): [v181 r2 · c6 · bloqueante 3] NÃO é um feixe que sai do pico (lia como vulcão, laser ou holofote que termina no ar):
//   no alto do quadro as NUVENS SE ABREM (um rasgo entre dois bancos de nuvem, K26) e a luz sai DESSE rasgo: estreita (2 m de raio) na abertura, ela se ABRE ao descer e ENVOLVE o alto do monte
//   (5,5 m de raio na altura do pico: mais larga que o cume), derramando-se pelas encostas e pelo chão (a poça, K27). É contínua do rasgo até o monte (sem ponta nem borda reta no ar) e a ponta de CIMA
//   (y 50 m) fica FORA do quadro (nunca disco nem sol: K17). O que DESCE é a FRENTE da luz: o cilindro só brilha acima de uma altura yf, que desce de fora do quadro (46 m) até o chão
const LUZ176_H = 50;
const LUZ176_PERFIL = [[0, 9.0], [11, 5.5], [24, 2.0], [LUZ176_H, 2.0]];   // [y no mundo, raio]: 9 m no chão, 5,5 m na altura do pico (11 m), 2 m de 24 m para cima (a luz sai do rasgo)
const raioLuz176 = y => { const t = clamp(y / 7); return 0.42 - 0.06 * t * t * (3 - 2 * t); };   /* [v181 r3 · c11] 0,85 → 0,42 m no chão (0,36 m de 7 m para cima): a base larga cobria ~77% do monte na tela e o monte lia "vidro/redoma/gelo" */   // [v181 r3 · c9 · bloqueante 1] a coluna POUSA NA LENHA, à frente do monte (0,85 m no chão, 0,55 m de 7 m para cima): mais de 3× a largura do cume na tela e desce até o chão do povo, nunca encaixada no pico
const LUZ176_C = [MMX, -14];   // [c9] o eixo da coluna: a LENHA (o povo fica dos dois lados dela, a poça encosta nos pés dele)   // [v181 r2 · c7] contínua e SUAVE (sem o 'ombro' onde a coluna virava cone: lia holofote/laser): 9 m no chão, ~5,9 m na altura do pico (11 m), 2 m de 24 m para cima (a luz sai do rasgo)
function mkCil176(h, cor, corMiolo, kC, kM, fb = 3.5, kV = 0) {   // [c9] fb: a base esmaece em fb metros (a coluna que pousa na lenha precisa tocar o chão)
  const mk = (c) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
    uniforms: { cor: { value: new THREE.Color(c) }, op: { value: 0 }, h2: { value: h / 2 }, yf: { value: -h } },
    vertexShader: `varying vec3 vN; varying vec3 vV; varying float vY; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.); vV = normalize(-mv.xyz); vY = position.y; gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `uniform vec3 cor; uniform float op; uniform float h2; uniform float yf; varying vec3 vN; varying vec3 vV; varying float vY; void main(){ float f = smoothstep(0.0, 0.55, abs(dot(normalize(vN), normalize(vV)))); float y = vY + h2; float base = smoothstep(0.0, ${fb.toFixed(2)}, y) * smoothstep(yf - 1.6, yf + 1.6, vY) * (0.95 + 0.3 * smoothstep(8.0, 30.0, y)) * (1.0 - smoothstep(26.0, 34.0, y)); gl_FragColor = vec4(cor*op*f*base, 1.); }` });
  const G = new THREE.Group(); scene.add(G); const m1 = mk(cor), m2 = mk(corMiolo), perfil = k => [0, 1, 2, 3, 4.5, 6, 7.5, 9, 12, 15, 18, 21, 24, 32, h].map(y => new THREE.Vector2(raioLuz176(y) * k, y - h / 2));
  G.add(new THREE.Mesh(new THREE.LatheGeometry(perfil(1), 44), m1)); G.add(new THREE.Mesh(new THREE.LatheGeometry(perfil(0.38), 28), m2));
  const mv = mk('#fff4dc'); mv.blending = THREE.NormalBlending; mv.fragmentShader = mv.fragmentShader.replace('gl_FragColor = vec4(cor*op*f*base, 1.);', 'gl_FragColor = vec4(cor, op*f*base*smoothstep(0.9, 2.2, y));');   /* [c11] o véu começa acima da lenha (cobria as toras: "toco transparente") */ if (kV > 0) G.add(new THREE.Mesh(new THREE.LatheGeometry(perfil(0.7), 36), mv));   /* [v181 r3 · c11] o VÉU: luz densa (mistura normal) no miolo, cobre o que está atrás (o monte atrás da luz aditiva lia "vidro/redoma") */
  const C = { G, r: raioLuz176(PICO.y), h, o: 0, set(o) { G.visible = o > 0.01; m1.uniforms.op.value = kC * o; m2.uniforms.op.value = kM * o; mv.uniforms.op.value = kV * o; C.o = o; }, frente(yW) { const y = yW - G.position.y; m1.uniforms.yf.value = y; m2.uniforms.yf.value = y; mv.uniforms.yf.value = y; } };
  G.visible = false; return C; }
// os montes clareiam POR INTEIRO e de leve (emissiveMap em degradê: mais no alto, menos embaixo; nada de ponta branca no cume: lia como neve ou erupção)
const MONTE0_MAT = MONTES176.children[0].material;
{ const c = canvas(8, 256), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#a8a8a8'); gr.addColorStop(0.45, '#9a9a9a'); gr.addColorStop(1, '#808080'); g.fillStyle = gr; g.fillRect(0, 0, 8, 256); const mapa = tex(c);
  MONTES176.children.forEach(m => { m.material.emissive = new THREE.Color('#e8f0ff'); m.material.emissiveMap = mapa; m.material.emissiveIntensity = 0; m.material.needsUpdate = true; }); }
// a POÇA de luz no chão (elipse branco-azulada, mole nas bordas): da base dos montes até a frente do povo (K27: a luz TOCA quem a recebe)
const POCA176_TX = (() => { const c = canvas(256, 256), g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 8, 128, 128, 128); gr.addColorStop(0, 'rgba(255,250,232,.96)'); gr.addColorStop(0.8, 'rgba(255,248,228,.93)'); gr.addColorStop(0.92, 'rgba(255,246,224,.5)');   /* [c10] plana até 80% */ gr.addColorStop(1, 'rgba(255,244,220,0)');   /* [c9] plana até 90% do raio: o pé do povo fica no claro e a borda é curta (contraste local, regra 42) */ g.fillStyle = gr; g.fillRect(0, 0, 256, 256); return tex(c); })();
const POCA176 = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshBasicMaterial({ map: POCA176_TX, transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
POCA176.rotation.x = -Math.PI / 2; POCA176.visible = false; scene.add(POCA176);
let POCA176_C = [MMX, -13.6], POCA176_R = [1.7, 2.4];   // [c10] 1,7 m em x (era 2,0: no 16 a poça cobria a largura do quadro e lia listra)   // [v181 r3 · c9 · bloqueante 1a] a poça SÓ em volta do povo e da lenha (de z −15,6 a −11,6); o chão fora dela fica no tom normal (K27: contraste ≥ 40 medido no render)   // centro (x, z) e semi-eixos (x, z): de z −53 (o pé dos montes) a z −1 (para além do povo, que está em z −12,6)
function pocaLuz176(o) { POCA176.visible = o > 0.01; POCA176.position.set(POCA176_C[0], 0.04, POCA176_C[1]); POCA176.scale.set(POCA176_R[0], POCA176_R[1], 1); POCA176.material.opacity = 1.0 * o; POCA176.updateMatrixWorld(true); }
// ——— as NUVENS que se ABREM (o rasgo no alto do quadro): dois bancos de nuvem que se afastam em 33,62–34,02 s; a luz sai da abertura (K26). Brancas e opacas (como a do 26), longe das bordas ———
const NUVL176_MAT = toon('#ffffff', { emissive: new THREE.Color('#f2f6ff'), emissiveIntensity: 0.6, fog: false });
const NUVL176 = new THREE.Group(); scene.add(NUVL176); NUVL176.visible = false; NUVL176.position.set(MMX, 0, PICO.z + 6);
const NUVL_L = new THREE.Group(), NUVL_R = new THREE.Group(); NUVL176.add(NUVL_L); NUVL176.add(NUVL_R);
const NUVL_YM = 23.0;   // a altura média dos bancos (m): onde a coluna tem de caber no rasgo (K26)
for (const [bk, sg, puffs] of [[NUVL_L, -1, [[4.1, 21.2, 1.1], [5.6, 22.4, 1.6], [7.3, 21.6, 1.3], [4.9, 24.0, 1.2], [6.5, 24.6, 1.4], [7.9, 23.6, 0.9]]], [NUVL_R, 1, [[4.3, 21.0, 1.2], [5.8, 22.6, 1.5], [7.4, 21.8, 1.2], [5.0, 24.2, 1.1], [6.7, 24.9, 1.3], [8.0, 23.4, 0.9]]]])
  puffs.forEach(([x, y, r]) => { const m = new THREE.Mesh(esfera(r, 18, 12), NUVL176_MAT); m.position.set(sg * x, y, 0); m.scale.set(1.35, 0.68, 0.8); bk.add(m); });
let NUVL_DX = 0;   // (casos de teste) o banco esquerdo deslocado de lado
function ceuAbre176(t, ab = 1.9, dy = 0, sx = 1) { const k = ease(t, 33.62, 34.02); NUVL176.visible = true; NUVL176.position.y = dy; NUVL176.scale.x = sx;   /* [c11] dy: as nuvens mais baixas no 15 */ NUVL_L.position.set(2.9 * (1 - k) - 1.9 * k + NUVL_DX, 0, 0); NUVL_R.position.set(-2.9 * (1 - k) + ab * k, 0, 0);   /* [c10] ab: o banco direito no 16 */   /* [c9] o rasgo abre 1,3 m mais de cada lado: a coluna, agora mais perto da câmera, sai do rasgo na tela (K26) */ NUVL176.updateMatrixWorld(true); _ceuAbre = { k }; }
const CIL176 = mkCil176(LUZ176_H, '#fff0d8', '#ffffff', 0.22, 0.03, 0.25, 0.85);   /* [c11] creme (o azul tingia o contorno do monte de lilás) + o véu 0,72 */
CILS.push(CIL176); CIL176.G.position.set(LUZ176_C[0], LUZ176_H / 2, LUZ176_C[1]);   // [v181 r2 · construtor 4] numa linha própria (depois de um // saía de CILS: R20/regra 61 e as outras checagens de coluna desligadas, e o reset por quadro não a apagava: regras 112/198)
let LUZ176_Y0 = 10;   // [c9] 10 m: acima da borda de cima na distância da lenha (15: ~6,7 m; 16: ~5,5 m)     // a FRENTE da luz no começo da descida (46 m: acima do quadro dos planos 15 e 16)
let LUZ176_DX = 0;      // (casos de teste) a coluna deslocada de lado
// k 0..1: a frente da luz desce de LUZ176_Y0 até o chão (atravessando o rasgo das nuvens e envolvendo o monte); o = a intensidade
function luzMonte(k, o) { CIL176.G.position.set(LUZ176_C[0] + LUZ176_DX, LUZ176_H / 2, LUZ176_C[1]); CIL176.G.updateMatrixWorld(true); CIL176.set(o);
  const yf = lerp(LUZ176_Y0, -1.7, clamp(k)); CIL176.frente(yf);
  const b = _semBrilho ? 0 : o * ease(_t, 34.2, 34.9); MONTES176.children.forEach((m, i) => { m.material.emissiveIntensity = 0 * b * (i === 0 ? 1 : 0.85);   /* [c10] 0: o monte claro lia gelo/vidro (olhar_s_b) */   /* [c9] o monte só clareia de leve (0,5 lia "montanha nevada" e as pedras "olhos de fantasma") */ });
  pocaLuz176(_semBrilho ? 0 : o * ease(_t, 34.42, 34.72));   // [c9] a poça acende quando a frente da luz chega ao chão (34,45)
  _luzAlvo = { C: CIL176, nome: 'a lenha (o povo dos dois lados, na poça)', x: LUZ176_C[0], y: 0.4, z: LUZ176_C[1], r: 0.62 };   // [c9] a luz pousa SOBRE a lenha, entre os dois do povo
  _luzDesce = { x: LUZ176_C[0] + LUZ176_DX, z: LUZ176_C[1], yb: Math.max(0, yf), yb0: LUZ176_Y0, yPico: 0, yTopo: LUZ176_H, k: clamp(k), o, yf };
  if (_semBrilho) CIL176.set(0); }
// a LENHA (os gravetos cruzados numa roda de pedras) ao pé do monte e o FOGO que pega nela quando as FAÍSCAS da luz chegam (regra 50; K19)
const LENHA_P = V3(MMX, 0, -14);   // [v181 r2 · c6] no eixo dos montes: o povo do 15 e do 16 fica dos dois lados dela
const LENHA176 = new THREE.Group(); scene.add(LENHA176); LENHA176.position.copy(LENHA_P);
{ for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, m = add(LENHA176, new THREE.Mesh(new THREE.DodecahedronGeometry(0.15, 0), pedraMat[i % 4]), Math.cos(a) * 0.62, 0.1, Math.sin(a) * 0.5, 0.012); m.rotation.y = i; }
  const mad = [toon('#7a5434'), toon('#8a6038'), toon('#6a4a2c')];
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.3, g = add(LENHA176, new THREE.Mesh(cil(0.07, 0.085, 1.05, 8), mad[i % 3]), Math.cos(a) * 0.22, 0.42, Math.sin(a) * 0.18, 0.014); g.rotation.set(Math.sin(a) * 0.55, 0, -Math.cos(a) * 0.55); }
  for (const [x, z, r] of [[-0.3, 0.12, 0.4], [0.28, -0.08, -0.5]]) { const g = add(LENHA176, new THREE.Mesh(cil(0.08, 0.09, 1.2, 8), mad[0]), x * 0.3, 0.14, z, 0.014); g.rotation.set(0, r, Math.PI / 2); } }
const LENHA_TOPO = V3(LENHA_P.x, 0.75, LENHA_P.z);
const POVO176 = { anc1: [MMX - 0.92, -12.6], d3: [MMX + 0.92, -12.6] };   // [v181 r2 · c6] o POVO da lembrança no sopé (2 figuras a 1,84 m uma da outra, 1,4 m na frente da lenha): de rosto erguido para a luz que desce
const FOGO176 = new THREE.Group(); scene.add(FOGO176); FOGO176.position.set(LENHA_P.x, 0.3, LENHA_P.z + 0.05);
const CHAMAS176 = [[0, 0, 1.0, '#ff8c1a'], [0.24, 0.1, 0.72, '#ff7a1a'], [-0.22, 0.06, 0.8, '#ff9a2a'], [0.1, -0.16, 0.62, '#ffb52a'], [-0.08, 0.2, 0.55, '#ffd23a']].map(([x, z, h, c]) => { const m = new THREE.Mesh(CHAMA_G, new THREE.MeshBasicMaterial({ color: c, fog: false })); m.position.set(x, 0, z); m.userData.h = h; contorno(m, 0.006); FOGO176.add(m); return m; });
FOGO176.visible = false;
const FAISCA_T0 = 36.64, FAISCA_DT = [0, 0.07, 0.16, 0.22, 0.31, 0.38, 0.47, 0.6, 0.71, 0.84, 0.95, 1.08], FAISCA_V = 0.70;   /* [v181 r3 · c11] nascem em "aparecer" (36,64); a 1ª chega ao TOPO da lenha em 37,34 e a chama nasce ali (em "fogo", 37,52, já tem ≥ 10% da altura: K19c) */
// [v181 r3 · c11] as FAÍSCAS num pool PRÓPRIO, de mistura NORMAL (as aditivas 'q' clareavam até o branco dentro da luz branca e liam "bolinhas/reflexo de lente"): miolo amarelo, borda laranja saturada
const _fcv = (() => { const c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 2, 64, 64, 64); gr.addColorStop(0, 'rgba(255,246,170,1)'); gr.addColorStop(0.3, 'rgba(255,170,40,1)'); gr.addColorStop(0.62, 'rgba(240,110,10,.85)'); gr.addColorStop(1, 'rgba(230,90,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c; })();
POOLS.f = Array.from({ length: 220 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(_fcv), transparent: true, opacity: 0, depthWrite: false, fog: false })); m.visible = false; m.renderOrder = 5; scene.add(m); return m; }); _gi.f = 0;   // [regra 35] intervalos desiguais
let FOGO_T0 = FAISCA_T0 + FAISCA_V;   // o fogo pega quando a PRIMEIRA faísca chega (K19)
const FOGO_RAMPA = 0.30;   // [v181 r3 · c11] a chama pega rápido (0,30 s) a partir do topo da lenha
const faiscaPos = (i, s) => { const A = V3(LUZ176_C[0] + (i % 3 - 1) * 0.14, 6.6, LUZ176_C[1] + 0.1 + (i % 2) * 0.2),   /* [v181 r3 · c9] nascem no ALTO da coluna (na borda de cima do 16) e descem DENTRO dela, na frente do monte, até a lenha */   /* [v181 r2 · c6] nascem NO RASGO das nuvens (dentro da luz) e descem por ela */ Bp = V3(LENHA_TOPO.x + ((i * 37) % 5 - 2) * 0.08, LENHA_TOPO.y, LENHA_TOPO.z + ((i * 13) % 3 - 1) * 0.06), C = V3(LUZ176_C[0] + (i % 3 - 1) * 0.16, 3.0, LUZ176_C[1] + 0.15);   /* [c11] DENTRO da coluna estreita (0,36–0,42 m), descendo reto até o TOPO da lenha */   /* o arco desce pela coluna até o alto do monte e vem para a lenha */
  const u = 1 - s; return V3(u * u * A.x + 2 * u * s * C.x + s * s * Bp.x, u * u * A.y + 2 * u * s * C.y + s * s * Bp.y, u * u * A.z + 2 * u * s * C.z + s * s * Bp.z); };
function faiscasEFogo(t) { const cheg = []; FAISCA_DT.forEach((d, i) => { const s = (t - FAISCA_T0 - d) / FAISCA_V; if (s >= 0 && s <= 1) { const op = Math.min(1, s * 8), sz = 0.22;   /* [c11] GRANDES (0,30 m, ~3× a de antes na tela do 16), opacas e saturadas, com RASTRO de 6 pontos que afinam para cima (cometa: lê "faísca caindo", não bolinha) */
      for (let j = 15; j >= 0; j--) { if (s - 0.006 * j < 0) continue; const P = faiscaPos(i, s - 0.006 * j), k = 1 - j / 16; glowT('f', P.x, P.y, P.z, sz * (0.25 + 0.75 * k), op * (0.2 + 0.8 * k), sz * (0.25 + 0.75 * k)); } }   /* [c11] rastro CONTÍNUO (pontos colados: o espaçado lia "colar de contas") */
    if (s > 1 && s < 1.25) { const T = faiscaPos(i, 1), a = (s - 1) / 0.25; glowT('f', T.x, T.y + 0.05, T.z + 0.1, 0.45 * (1 + a), 0.9 * (1 - a)); }   /* [c11] o estalo onde ela bate: no TOPO da lenha */   /* [c9] DOURADO-ALARANJADAS e maiores (as brancas sumiam dentro da luz branca: 0 leituras) */   /* [c6] o tamanho acompanha a distância (0,8 m a 50 m, 0,14 m junto da lenha) e um rastro curto */   /* [construtor 4] redondas e pequenas (a vertical lia como traço de laser) */ if (s >= 1) cheg.push(i); });
  const kf = ease(t, FOGO_T0, FOGO_T0 + FOGO_RAMPA); FOGO176.visible = kf > 0.001; FOGO176.position.y = 0.45 + 0.27 * (1 - kf);   /* [c11] a chama NASCE no topo da lenha (onde as faíscas batem) e desce para dentro dela ao crescer (antes nascia embaixo: "fogueira comum") */
  CHAMAS176.forEach((m, i) => { const h = m.userData.h * kf * (1 + 0.13 * Math.sin(t * 13 + i * 1.7)) * 12.5, w = (0.85 + 0.1 * Math.sin(t * 11 + i)) * 9.0 * Math.max(0.3, kf); m.scale.set(w, Math.max(0.001, h), w); });
  FOGO176.updateMatrixWorld(true); if (kf > 0.05) glow(LENHA_P.x, 0.6, LENHA_P.z + 0.2, 1.2 * kf, 0.3 * kf, 0.8 * kf);   // [construtor 4] baixo e achatado: redondo no horizonte do 17 lia como sol se pondo
  _fogo176 = { kf, chegou: cheg.length > 0, tChega: FAISCA_T0 + FAISCA_V, t0: FOGO_T0 }; }
// quem TREME de longe (as nações): três de fora de Israel, em grupo, na planície (a montanha com a luz à direita, longe)
const NAC176 = { merc: [MMX - 9.95, 45.9], a3: [MMX - 9.2, 45.3], anc1: [MMX - 10.6, 45.2] };
// Abraão (o velho de barba branca) na mesma terra da lembrança
const ABR176 = [MMX + 2.6, 2.0];

// ═════════ o CAMPO de dia (x = 0, z > 0: o capim do monte de 110, longe das árvores dele) ═════════
// o CAMINHO de terra (de lado no quadro) de onde o homem SAI (K22): a faixa de 2 m de largura em z = 28
const CAM176_Z = 28, CAM176_L = 2.0;
estrada(-40, 40, CAM176_Z, CAM176_L);
rocha(1.05, 30.35, 0.2, 2); rocha(-0.85, 30.75, 0.16, 1); rocha(1.9, 29.9, 0.14, 3);
// a FOLHA SECA que o vento leva (K21): um arbusto seco de gravetos (0,7 m) com folhinhas secas; a folha grande se solta da ponta do graveto da direita em "folha" (52,80)
const ARB176 = V3(5.0, 0, 30.5);
const ARBUSTO176 = new THREE.Group(); scene.add(ARBUSTO176); ARBUSTO176.position.copy(ARB176);
const FOLHA_TX = (() => { const c = canvas(128, 256), g = c.getContext('2d'); g.translate(64, 128);
  g.beginPath(); g.moveTo(0, -118); g.bezierCurveTo(58, -80, 60, 40, 0, 118); g.bezierCurveTo(-60, 40, -58, -80, 0, -118); g.fillStyle = '#b8742e'; g.fill(); g.lineWidth = 7; g.strokeStyle = '#4a2a12'; g.stroke();
  g.fillStyle = 'rgba(120,60,20,.45)'; g.beginPath(); g.ellipse(18, 30, 16, 26, 0.4, 0, 7); g.fill(); g.beginPath(); g.ellipse(-20, -40, 12, 18, -0.3, 0, 7); g.fill();
  g.strokeStyle = '#5a3416'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, -110); g.lineTo(0, 112); g.stroke();
  for (let i = 0; i < 5; i++) { const y = -70 + i * 34; g.beginPath(); g.moveTo(0, y); g.lineTo(30, y - 22); g.moveTo(0, y + 6); g.lineTo(-30, y - 16); g.stroke(); } return tex(c); })();
const folhaMat = toon('#ffffff', { map: FOLHA_TX, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide });
{ const gr = toon('#6a4a2a'); for (const [a, b, h] of [[-0.5, 0.2, 0.5], [-0.15, -0.3, 0.62], [0.25, 0.15, 0.58], [0.55, -0.1, 0.46], [0.05, 0.4, 0.4]]) { const m = add(ARBUSTO176, new THREE.Mesh(cil(0.008, 0.016, h, 6), gr), Math.sin(a) * h / 2, Math.cos(a) * h / 2, b * 0.1, 0.006); m.rotation.set(b * 0.2, 0, -a); }
  for (const [x, y, r] of [[-0.2, 0.42, 0.6], [0.1, 0.55, -0.4], [-0.05, 0.36, 2.2]]) { const f = add(ARBUSTO176, new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.12), folhaMat), x, y, 0.02, 0); f.rotation.z = r; } }
// [v181 r2 · bloqueante 1] SEM contorno(FOLHA176): o casco de contorno de um PLANO que gira mostra o verso como um cartão preto em volta da folha; o contorno já está na textura (K24)
const FOLHA176 = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.2), folhaMat); scene.add(FOLHA176);
// [v181 r2 · bloqueante 6] as FOLHAS SECAS da rajada no 22 (só função de t: regra 198): voam BAIXO (abaixo do horizonte e longe das cabeças), da esquerda para a direita,
//   rodopiando; as da frente rente ao chão (até 0,5 m), as de trás até 1,05 m (atrás dos corpos)
const FOLHAS22 = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.24), folhaMat); m.visible = false; scene.add(m); return m; });
function folhasRajada(t, t0) { FOLHAS22.forEach((m, i) => { const f = ((t - t0) * 0.62 + i / 6) % 1, fr = i % 2 === 1, r = ((i * 37) % 6) / 5, x = lerp(-2.6, 3.0, f), y = (fr ? 0.15 + 0.35 * r : 0.35 + 0.6 * r) + 0.1 * Math.sin(f * 9 + i), z = fr ? CAM176_Z + 1.0 : CAM176_Z - 0.9;
  m.visible = true; m.position.set(x, y, z); m.rotation.set(0.4 * Math.sin(f * 7 + i), 0.5 * Math.sin(f * 5 + i * 2), f * 9 + i); m.updateMatrixWorld(true); }); }
const FOLHA_P0 = V3(ARB176.x + 0.15, 0.54, ARB176.z + 0.03);   // a ponta do graveto da direita (0,25 rad, 0,58 m)
const FOLHA_T0 = 52.80;   // "folha": o vento a SOLTA
// [v181 r2 · não bloqueante] o CONTRALUZ do close final (28) mais baixo e mais curto: o de 164 (sy 3,0/3,4 do peito para cima) fazia um arco claro em volta da cabeça
//   ("auréola/sol nascendo"); aqui o brilho fica atrás dos OMBROS e do peito, só dos lados da cabeça (o K7 mede ali), sem passar por cima dela
function contraluz176(k, o) { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, 600), 0.35), s = cards[k].m.scale.x; glowT('b', P.x, P.y, P.z, 2.4 * s, 0.36 * o, 2.0 * s); glowT('b', P.x, P.y - 0.25, P.z, 3.0 * s, 0.18 * o, 2.1 * s); }   // [construtor 4] 'b' (branco-azulado): o amarelo lia "sol nascendo"
let ISA07_YAW = [5, 2];   // [v181 r2 · bloqueante 2] a câmera do close do 07 (12→9 deixava o beiral da casa solto no céu na borda: o caso beiralVolta)
let FOLHA_AMP = 0.34;
let FOLHA_GIRO_VELHO = false;   // (só o caso folhaContorno) o giro da r1, que deixava a folha de perfil e mostrava o verso     // quanto o vento a leva de lado (m)
// a folha: presa e balançando antes de FOLHA_T0; depois o vento a leva para a DIREITA e para cima, girando (só função de t: regra 198)
function folhaVento(t, solta = FOLHA_T0) { const a = Math.max(0, t - solta), k = 1 - Math.exp(-a * 1.1), sw = 0.06 * Math.sin(t * 7) * Math.min(1, 0.4 + a);
  FOLHA176.visible = true; FOLHA176.position.set(FOLHA_P0.x + FOLHA_AMP * k + 0.02 * Math.sin(t * 5), FOLHA_P0.y + 0.12 * k + 0.04 * Math.sin(a * 6) * Math.min(1, a), FOLHA_P0.z + 0.05 * k);
  if (FOLHA_GIRO_VELHO) FOLHA176.rotation.set(0.5 * Math.sin(a * 5), a * 3.0, -0.6 + sw + a * 2.2); else FOLHA176.rotation.set(0.45 * Math.sin(a * 5), 0.6 * Math.sin(a * 2.6), -0.6 + sw + a * 2.6); FOLHA176.updateMatrixWorld(true);   // [v181 r2] nunca de perfil (lia como lâmina): o giro de lado fica em ±0,6 rad e a folha rodopia no próprio plano
  _folha = { P: FOLHA176.position.clone(), P0: FOLHA_P0.clone(), solta: t >= solta, a, t0: solta }; }
// a NUVEM que ESCONDE a luz (K23): no 26, a MESMA coluna do 05 (atrás de Isaías, na rua: regra 61) acesa; em "escondeu" (58,80) uma nuvem branca SE FORMA (cresce por
//   escala, regra 14: nada entra cortado pela borda) no alto do quadro, na FRENTE da coluna, e a COBRE de lado a lado; a luz se apaga atrás dela
const NUV176 = new THREE.Group(); scene.add(NUV176); NUV176.visible = false;
// [v181 · med] a nuvem é BRANCA: com o nuvMat da base (emissivo 0,25) o lado de sombra saía bege-acinzentado (199,192,178: faixa de céu cinza no med em 59,2–59,4 s); mais emissivo, branco-azulado
const NUV176_MAT = toon('#ffffff', { emissive: new THREE.Color('#f2f6ff'), emissiveIntensity: 0.6, fog: false });
for (const [dx, dy, s] of [[0, 0, 1], [-0.9, -0.15, 0.72], [0.95, -0.12, 0.78], [0.35, 0.35, 0.72], [-0.4, 0.3, 0.6]]) add(NUV176, new THREE.Mesh(esfera(0.42 * s, 16, 12), NUV176_MAT), dx * 0.5, dy * 0.42, 0, 0).scale.set(1.35, 0.62, 0.8);
let NUV176_DX = 0, NUV176_ENTRA = 0.5;   // [c10] 1,15 → 0,5: começa inteira no quadro   // (casos de teste) a nuvem deslocada de lado em relação ao eixo da coluna
// k 0..1 = a nuvem crescendo (escala 0,15 → 1); a luz se apaga (o) DEPOIS que ela cobre; M = o pé do eixo da coluna, y = a altura da nuvem, zc = a profundidade dela
function nuvemEsconde(t, a, b, M, y, zc) { const k = ease(t, a, b), rr = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize();
  const dx = NUV176_DX - NUV176_ENTRA * (1 - k);   // [v181 r3 · c9 · bloqueante 2] a nuvem já é GRANDE (0,62) e vem DE LADO até cobrir a coluna (a minúscula dentro do feixe lia disquinho/óvni)
  NUV176.visible = true; NUV176.position.set(M.x + rr.x * dx, y, zc + rr.z * dx); NUV176.quaternion.copy(cam.quaternion); NUV176.scale.setScalar(lerp(0.62, 1, k)); NUV176.updateMatrixWorld(true);
  const o = 1 - ease(t, b - 0.05, b + 0.22);   /* [c9] a luz some toda até b + 0,22 (59,52 s): nada de halo atrás dele depois de "escondeu" */ _nuvemLuz = { o, k, y, b }; return o; }
// ——— a TÚNICA CLARA "das coisas certas" (21) num VARAL no CAMPO (x 8,95 … 9,85; z 30): a1 ao lado dela, olhando; em "manchadas"
//     as manchas de BARRO (cinza-castanho, NUNCA vermelhas: sem sangue, K20) se espalham na túnica ———
const VARAL_X0 = 8.95, VARAL_X1 = 9.85, VARAL_Z = 30.0, VARAL_Y = 1.5;
const VARAL176 = new THREE.Group(); scene.add(VARAL176);
{ const mad = toon('#7a5434'); for (const x of [VARAL_X0, VARAL_X1]) add(VARAL176, new THREE.Mesh(cil(0.035, 0.04, VARAL_Y + 0.08, 8), mad), x, (VARAL_Y + 0.08) / 2, VARAL_Z, 0.01);
  const c = add(VARAL176, new THREE.Mesh(cil(0.008, 0.008, VARAL_X1 - VARAL_X0, 6), toon('#d8c8a0')), (VARAL_X0 + VARAL_X1) / 2, VARAL_Y, VARAL_Z, 0.004); c.rotation.z = Math.PI / 2; }
const TUN_W = 0.62, TUN_H = 0.74, TUN_X = (VARAL_X0 + VARAL_X1) / 2;
const TUN_TX = (() => { const c = canvas(256, 320), g = c.getContext('2d'); g.beginPath(); g.moveTo(70, 8); g.lineTo(186, 8); g.lineTo(250, 40); g.lineTo(236, 104); g.lineTo(196, 92); g.lineTo(200, 312); g.lineTo(56, 312); g.lineTo(60, 92); g.lineTo(20, 104); g.lineTo(6, 40); g.closePath();
  g.fillStyle = '#f6f0e0'; g.fill(); g.lineWidth = 6; g.strokeStyle = '#4a3a2a'; g.stroke(); g.strokeStyle = 'rgba(170,150,120,.5)'; g.lineWidth = 4; for (const x of [96, 128, 160]) { g.beginPath(); g.moveTo(x, 110); g.quadraticCurveTo(x + 6, 210, x - 4, 306); g.stroke(); }
  g.fillStyle = '#c8a870'; g.fillRect(58, 290, 140, 14); return tex(c); })();
// [v181 r2 · não bloqueante] os PRENDEDORES de madeira segurando a túnica na corda (sem eles, dois postes + travessa + roupa pendurada leram como forca)
{ const pm = toon('#b88a50'); for (const dx of [-0.24, 0, 0.24]) add(VARAL176, new THREE.Mesh(box(0.035, 0.11, 0.03), pm), TUN_X + dx, VARAL_Y - 0.03, VARAL_Z + 0.04, 0.006); }
const TUN_M = new THREE.Mesh(new THREE.PlaneGeometry(TUN_W, TUN_H), toon('#ffffff', { map: TUN_TX, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide })); TUN_M.position.set(TUN_X, VARAL_Y - TUN_H / 2 + 0.02, VARAL_Z + 0.02); VARAL176.add(TUN_M);
let MANCHA_COR = '#7a6448';   // barro: r − max(g, b) = 22 (K20: ≤ 40)
const manchaTx = cor => { const c = canvas(256, 320), g = c.getContext('2d'); g.fillStyle = cor;
  for (const [x, y, rx, ry, a] of [[96, 150, 30, 22, 0.3], [160, 200, 36, 26, -0.4], [110, 250, 30, 22, 0.8], [168, 278, 18, 14, 0.1], [140, 120, 16, 12, 0.5], [84, 206, 14, 18, 0]]) { g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, 7); g.fill(); for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(x + Math.cos(i * 1.3 + a) * rx * 0.95, y + Math.sin(i * 1.3 + a) * ry * 0.95, rx * 0.35, ry * 0.3, 0, 0, 7); g.fill(); } }
  const t = tex(c); t.userData = { cor }; return t; };
const MANCHA_M = new THREE.Mesh(new THREE.PlaneGeometry(TUN_W, TUN_H), new THREE.MeshBasicMaterial({ map: manchaTx(MANCHA_COR), transparent: true, opacity: 0, depthWrite: false })); MANCHA_M.position.set(TUN_X, VARAL_Y - TUN_H / 2 + 0.02, VARAL_Z + 0.03); VARAL176.add(MANCHA_M); MANCHA_M.visible = false;
const A1_VARAL = [VARAL_X0 - 0.55, VARAL_Z + 0.55];   // a1 em pé à ESQUERDA do varal, um pouco à frente dele (o varal nunca passa atrás do pescoço: regra 70)
// km 0..1 = o quanto as manchas já se espalharam (escala do centro da túnica para fora e opacidade)
function manchas(k, km) { const s = 0.3 + 0.7 * clamp(km), y0 = VARAL_Y - TUN_H / 2 + 0.02; MANCHA_M.visible = km > 0.001; MANCHA_M.material.opacity = 0.92 * sm(clamp(km * 1.4)); MANCHA_M.scale.set(s, s, 1); MANCHA_M.position.y = y0 - 0.1 * (1 - s);
  VARAL176.updateMatrixWorld(true); _mancha = { k, km, cor: MANCHA_M.material.map.userData.cor, objs: [TUN_M], fundo: '#f6f0e0' }; }
// (ferramenta de medida: só com ?teste=sonda) avalia uma expressão no escopo do main.js
if (TESTE === 'sonda') window.SONDA = s => eval(s);
// a caixa na TELA (NDC) de cada cartão visível: [x0, x1] no meio do corpo
const caixasTela176 = () => Object.entries(cards).filter(([, c]) => c.m.visible).map(([k, c]) => { const m = c.m, a = yawDe(m), y = m.position.y + 0.9, h = 0.45 * m.scale.x;
  const xa = proj(m.position.x - h * Math.cos(a), y, m.position.z + h * Math.sin(a))[0], xb = proj(m.position.x + h * Math.cos(a), y, m.position.z - h * Math.sin(a))[0]; return k + '[' + Math.min(xa, xb).toFixed(2) + ',' + Math.max(xa, xb).toFixed(2) + ']'; }).join(' ');
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.material.color.set('#ffffff'); }
  for (const k in _pose) delete _pose[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => { m.visible = false; m.material.color.setRGB(1, 1, 1); }); _gi[tp] = 0; }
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
  CAMA2D.m.visible = false; _cama = null; _brilhoCama = false; _contas = []; _cura = null; _digno = null; _levanta = null; _deitado = false;
  _jato = null; JATO.visible = false; RESPINGO.forEach(m => m.visible = false); ANEL.visible = false; GOTA_M.forEach(m => m.visible = false); _gotasMao = []; POCA_MAO.visible = false;
  FONTE.visible = true; BANCAS.visible = true; _tracos = []; _objRosto = null; MOEDAS3.forEach(m => m.visible = false); CESTO_E.m.visible = false; PAO.m.visible = false; _fonte = false; _semDinheiro = null; _beber = null; _semPreco = null; _cestoVazio = null; _come = null; _ouve = null; _alma = null; _luzAlianca = false;
  FONTE.visible = false; BANCAS.visible = false; CAO.G.visible = false; MESA_G.visible = true; _cao = null; MIGALHAS.forEach(m => { m.userData.o = null; m.userData.mesa = false; }); _migReg = [];
  _clamor = null; _silencio = null; _despacha = null; _ajoelha = null; _metafora = false; _curada = null; _fe = null;
  ARCO.visible = false; _arco = null; _separa = null; _luzPlano = false; _gloria = null; _orantes = []; _lei = null; _ceuEstrelas = false; _pena = null; _escrevendo = false; PENA.visible = false; TABUAS.visible = false; PEDRA_T.visible = false; GLORIA_M.visible = false; MESA_LG.visible = true; if (TAPETE_M) TAPETE_M.visible = true; INCENS.visible = false; RAIOS.forEach(m => m.visible = false); ESTR113.forEach(m => m.visible = false); CHAMA3.scale.setScalar(1); LAMPA_H.visible = false; _deFora = null; _agua164 = null; _lampa164 = null; _olhaLuz = null; _luzGrupo = null; _palma164 = null; _ceuLugar = 'cafar';   // [113] + [164]
  CASA171.visible = false; BANCA171.visible = false; _cortina = null; _toldo = null; _vigia = null; _gravida = null; _catre171 = null; CAMA_P.set(TX, 0, -0.6);   // [171]
  _luzDesce = null; _pedras = null; _fogo176 = null; _mancha = null; _folha = null; _saiCaminho = null; _nuvemLuz = null; _lembra = false; MANCHA_M.visible = false; FOGO176.visible = false; NUV176.visible = false; FOLHA176.visible = false; MONTES176.position.x = 0; MONTES176.updateMatrixWorld(true); FOLHAS22.forEach(m => m.visible = false); MONTES176.children.forEach(m => m.material.emissiveIntensity = 0); POCA176.visible = false; NUVL176.visible = false; _ceuAbre = null;   // [176] [v181 r2]
  let L;
  const amb = (a, b, k) => { L = ambiente(AMB[a], b ? AMB[b] : undefined, k); };
  const P_ = (k, x, z, p, y = 0) => pessoa(k, x, z, { e: 'serenoN', blink: B(t, SEED[k] || 3), look: 0, ...SOLTO_O, ...p, ...(ELENCO[k].cilios && p.e === 'serenoN' ? { e: 'alegre' } : {}) }, L, y);
  const fC = (a, b) => fala(t, a, b, 'falaCalmo', 'calmo');
  const fA = (a, b) => fala(t, a, b, 'falaAlegre', 'alegre');
  const fT = (a, b) => fala(t, a, b, 'falaTriste', 'sad');
  const closeA = (Q, a, b, yaw0, yaw1, d0, d1, y = 1.3, fov = 34, dy = 0.05) => { const al = [Q[0], y, Q[1]]; camMove(t, a, b, pos(al, yaw0, d0, dy), pos(al, yaw1, d1, dy), al, al, fov); };
  const grp = (LL, p = {}, base = {}, posFn = null) => grupo(LL, { luz: L, base: { e: 'serenoN', look: 0, ...base }, p, posFn });
  const olhaPara = (LL, x0) => Object.fromEntries(Object.keys(LL).map(k => [k, { look: clamp((x0 - LL[k][0]) * 0.4, -0.65, 0.65) }]));
  const lampada = () => { glow(LAMP_T.x + 0.1, 1.15, LAMP_T.z, 0.5, 0.8); glow(LAMP_T.x + 0.1, 1.15, LAMP_T.z - 0.1, 1.3, 0.25); };
  const anda = (k, a, d) => { const q = clamp((t - a) / d); return q > 0 && q < 1; };
  // a luz da cura é POSTA no fim do render (depois do catre() e do pessoa() do quadro: W11)
  let _luzK = null, _fioK = null;

  // efeitos presos a cartões são POSTOS no fim de cada plano, DEPOIS do P_ do quadro (W11 / regra 198)
  _ceuLugar = 'cafar';
  const rua = (a = 'cafar') => { amb(a); _ceuLugar = a; };
  const mem = () => { amb('lembraQ'); _ceuLugar = 'lembraQ'; _lembra = true; };   // [176 · regra 59] o DOURADO da lembrança (o de 110)
  const campo = () => { amb('cafar'); _ceuLugar = 'cafar'; };
  const up = (lk, ku, amp = 1.8) => ({ e: 'alegre', look: lerp(lk, 0, ku), ergue: amp * ku, cima: 0.25 * ku });   // [164 r1 · regra 71] o rosto erguido para a luz do alto
  const nega171 = (t0, a, b, amp = 7) => amp * Math.sin((t - t0) * 9) * ease(t, a, a + 0.25) * (1 - ease(t, b - 0.3, b));
  const aceno = (a) => 0.28 * (ease(t, a, a + 0.17) * (1 - ease(t, a + 0.19, a + 0.37)) + ease(t, a + 0.41, a + 0.58) * (1 - ease(t, a + 0.6, a + 0.79)));   // o "sim" com a cabeça (de 164)
  // o gesto de "você"/"tu" (regra 58): a palma da DIREITA para cima, estendida para o lado, o cotovelo baixo (de 107/108/164)
  const VOCE = { ...SOLTO_O, ...ikBaixo(1, 445, 575), concha: 'd' };
  // o lugar no chão (x, z) que a câmera ATUAL vê em x de NDC nx, a d metros (na horizontal) da câmera
  const naTela = (nx, d) => { const v = V3(nx, 0, 0.5).unproject(cam).sub(cam.position); const h = Math.hypot(v.x, v.z); return [cam.position.x + v.x / h * d, cam.position.z + v.z / h * d]; };
  // o povo da rua nas posições FIXAS (RUA176); quem não está em ks fica fora do plano (visibilidade decidida por PLANO: regra 26)
  const povo = (ks, p = {}, base = {}) => grp(Object.fromEntries(ks.map(k => [k, RUA176[k]])), p, base);
  const TODOS = ['am1', 'cana', 'd5'];
  // os closes da rua: a câmera BAIXA (0,8 m), olhando de leve para cima: as ameias da muralha ficam longe do topo da cabeça (regra 139; o 04 de 171)
  const closeR = (Q, a, b, y0, y1, d0 = 3.4, d1 = 3.2) => closeA(Q, a, b, y0, y1, d0, d1, 1.25, 36, -0.45);
  const isaClose = (a, b, y0, y1, d0, d1) => closeR(ISA, a, b, y0, y1, d0, d1);
  // os planos ABERTOS da rua (Isaías à frente e o povo atrás): a câmera na altura dos olhos (1,65 m): a muralha fica bem ACIMA das cabeças (regra 139)
  const aberto = (a, b, yaw0, yaw1, d0 = 9.7, d1 = 9.5) => { const al = [RX + 0.4, 1.3, -0.1]; camMove(t, a, b, pos(al, yaw0, d0, 0.35), pos(al, yaw1, d1, 0.35), al, al, 44); };
  // o POVO (am1, cana, d5) de mais perto, sem Isaías no quadro
  const grupoR = (a, b, yaw0, yaw1, d0 = 7.1, d1 = 6.9) => { const al = [RX + 1.1, 1.3, -2.2]; camMove(t, a, b, pos(al, yaw0, d0, 0.3), pos(al, yaw1, d1, 0.3), al, al, 44); };
  // a mão ESQUERDA no peito (regra 82: o giro de 127; regra 183: a palma deitada) de a até a + 0,6 s — só em quem NÃO tem barba (regra 199)
  const peitoDe = (k, a) => { const g = giroPara(-1, [238, 484], PEITO_JOAO), P = g(giroK(t, a, a + 0.4), ease(t, a + 0.4, a + 0.6)); if (t >= a + 0.6) _maoPeito = { k, desde: a + 0.6 }; return { armL: P.armL, bendL: P.bendL }; };
  // as DUAS mãos juntas no peito (ORA_P de 113: arrependimento) pelo GIRO de 127 (regra 82: o cotovelo parado junto do flanco, o antebraço gira, depois a mão sobe reta)
  const juntaDe = a => { const gL = giroPara(-1, [292, 526], { ...SOLTO_O, ...ikRamo(-1, 292, 526, -1) }), gR = giroPara(1, [308, 526], { ...SOLTO_O, ...ikRamo(1, 308, 526, 1) }), kg = giroK(t, a, a + 0.4), kr = ease(t, a + 0.4, a + 0.6);
    const L = gL(kg, kr), Rr = gR(kg, kr); return { armL: L.armL, bendL: L.bendL, armR: Rr.armR, bendR: Rr.bendR, ...(kg >= 0.5 ? { ora: true } : {}) }; };   // as mãos POSTAS declaradas com o gesto já começado (como oraK de 137/139/148 aprovadas: k > 0,15–0,3); nesses quadros a AUDIT sem ora só acusava as mãos juntas (aud_30_b), nenhum X/linha do meio/regra 197
  // [v181 r2] as mãos juntas BAIXAS (v 650, a altura do ORA_B de 110), por BAIXO: cada mão primeiro vai para dentro rente às coxas (v 735, abaixo do quadril,
  //   o cotovelo esticado junto do corpo) e só então sobe reta até juntar; os antebraços terminam em diagonal (V), nunca a faixa horizontal no peito
  //   ("braços cruzados") nem a mão passando pelo quadril com o cotovelo para fora (o JUNTA de 110 em linha reta passava 2 quadros ali)
  const juntaB = a => { const k = ease(t, a, a + 0.6), o = {};
    for (const sd of [-1, 1]) { const A = bracoPos(_angPad(SOLTO_O), sd).mao, M = [sd < 0 ? 262 : 338, 735], B = [sd < 0 ? 292 : 308, 650], f = k < 0.5 ? k / 0.5 : (k - 0.5) / 0.5, P = k < 0.5 ? A : M, Q = k < 0.5 ? M : B;
      Object.assign(o, ikRamo(sd, lerp(P[0], Q[0], f), lerp(P[1], Q[1], f), sd)); }
    return { armL: o.armL, bendL: o.bendL, armR: o.armR, bendR: o.bendR, ...(k > 0.85 ? { ora: true } : {}) }; };
  // [v181 r2 · c6] o POVO da lembrança (anc1 e d3, no sopé): olha a luz que desce com espanto e reverência (rosto erguido, mãos em CONCHA; 'serenoN', nunca o sorriso) e se inclina para trás no tremor
  // [v181 r3 · c9 · bloqueante 1c] a REAÇÃO legível (regra 175: de frente e pequenos, pupilas e rosto erguido não liam): em "desce" (34,00) cada um VIRA A CABEÇA DE PERFIL para a luz
  //   que pousa na lenha entre eles (anc1, à esquerda, para a direita; d3 para a esquerda: a virada animada de 164, 0,42 s) e ERGUE o rosto (a cabeça inclina para cima, para o alto da coluna);
  //   em "tremem" (35,28) recuam o corpo (para fora da luz), com reverência; as mãos ficam soltas (a concha lia "não sei")
  const viraP = (k, T0) => { const sd = k === 'anc1' ? 1 : -1, perf = t >= T0, gira = ease(t, T0 - 0.42, T0);
    let gv = perf ? 0 : sd * gira; if (k === 'd3' && !perf && t >= T0 - 1 / 30) { if (TESTE === 'viraEsq089') gv = -0.89; if (TESTE === 'viraEsq090') gv = -0.90; if (TESTE === 'viraLadoErrado') gv = 0.99; }   /* [c10] K8 no sentido do perfil: −0,89 falha, −0,90 é o limite, virar para o lado errado falha */
    return { look: perf ? 0 : sd * lerp(0, 0.9, gira), gira: gv, estreita: perf ? 1 - ease(t, T0, T0 + 0.13) : ease(t, T0 - 0.13, T0), ...(perf ? { perfil: sd } : {}) }; };
  const povoLuz = () => { const ku = ease(t, 34.0, 34.5), ks = ease(t, 35.28, 35.55) * (1 - ease(t, 35.75, 36.03));
    for (const k of ['anc1', 'd3']) { const sd = k === 'anc1' ? 1 : -1; P_(k, ...POVO176[k], { e: 'serenoN', ...viraP(k, 34.06), cabeca: -sd * 22 * ku, lean: -sd * 4 * ks, ...(t >= 34.06 ? { perfilO: 1 } : {}), ...SOLTO_O });   /* [v181 r3 · c11] a virada começa em 33,64 (o céu se abre em 33,62) e vira o perfil em 34,06 (a meio giro, em 34,10, ainda lia "olhando a câmera"); o rosto sobe de "desce" (34,00) a 34,50: em 34,10 já não olham a câmera */   /* [c9] de perfil: boca em "o" e sobrancelha erguida (assombro reverente, regra 171), nunca o sorriso */ } };   // [v181 r2 · c7] cada um se inclina PARA FORA (d3 para dentro da silhueta da coluna acusava LUZ DIVINA sobre a cabeça, 35,50–35,67 s)
  let _contraK = 0, _contraQuem = 'isaias', _contra176 = false;
  if (t < 2.14) {
    // ——— 01 · "isaías tá ali falando pelo povo,": a RUA de dia; ISAÍAS (barba escura, manto azul) na frente do POVO, fala para nós e estende a palma para o povo ———
    _cena = '01 falando'; _foco = ['isaias']; _alt = 0.25; rua();
    aberto(0, 2.14, 5, 3);
    const kv = ease(t, 1.0, 1.5);
    povo(TODOS, { am1: { look: -0.4 }, cana: { e: 'alegre', look: -0.5 }, d5: { look: -0.6 } });
    P_('isaias', ...ISA, { e: fC(0.08, 2.1), look: 0, ...reta(SOLTO_O, VOCE, kv), ...(kv > 0.5 ? { concha: 'd' } : {}) });
    _falam.push('isaias');
    _grupo = { nome: 'povo', ks: TODOS, n: 3 };
  } else if (t < 5.40) {
    // ——— 02 · "com aquela sensação de 'a gente tá meio largado',": o povo de mais perto; em "largado" (4,32) as cabeças CAEM e os rostos ficam tristes (largados) ———
    _cena = '02 largado'; _foco = ['am1', 'cana', 'd5']; _alt = 0.28; rua();
    grupoR(2.14, 5.40, -10, -8);
    const kq = ease(t, 4.3, 4.9), e = t < 4.4 ? 'serenoN' : 'sad';
    povo(TODOS, { am1: { e, look: 0.2 * (1 - kq), queixo: 0.5 * kq }, cana: { e: t < 4.4 ? 'alegre' : 'sad', queixo: 0.45 * kq }, d5: { e, look: -0.2 * (1 - kq), queixo: 0.5 * kq } });
    _grupo = { nome: 'a gente', ks: ['am1', 'cana', 'd5'], n: 3 };
  } else if (t < 7.80) {
    // ——— 03 · "como se nem pertencesse mais a Deus.": CANA de perto; em "pertencesse" (6,04) ERGUE o rosto para o céu, esperançosa; em "Deus" (7,00) o céu continua vazio
    //      e ela BAIXA o rosto, triste ———
    _cena = '03 pertence'; _foco = ['cana']; _alt = 0.40; rua();
    closeR(RUA176.cana, 5.40, 7.80, 8, 5);
    const ku = ease(t, 6.0, 6.45), kd = ease(t, 7.0, 7.5);
    const kp = ease(t, 6.0, 6.45) * (1 - ease(t, 7.0, 7.5));   // [v181 r2 · bloqueante 4b] as mãos em CONCHA sobem com o rosto (o pedido) e descem com ele
    P_('cana', ...RUA176.cana, { e: t < 5.70 || t >= 7.35 ? 'sad' : 'falaTriste', look: 0, ergue: 1.8 * ku * (1 - kd), cima: 0.25 * ku * (1 - kd), queixo: 0.35 * kd, ...reta(SOLTO_O, CONCHA_B, kp), ...(kp > 0.5 ? { concha: true } : {}) });   // [v181 r2] anseio: sobrancelha triste e boca falaN (nunca o sorriso, regra 11)
  } else if (t < 9.87) {
    // ——— 04 · "aí ele vira pra Deus e manda:": Isaías de perto; em "vira" (8,24) VIRA o rosto e os olhos para o alto; em "manda" (9,44) ABRE as mãos (palmas para cima) ———
    _cena = '04 vira'; _foco = ['isaias']; _alt = 0.40; rua();
    isaClose(7.80, 9.87, -10, -7);
    const kv = ease(t, 8.2, 8.6), ka = ease(t, 8.95, 9.8);
    P_('isaias', ...ISA, { e: t < 9.45 ? 'serenoN' : fA(9.45, 9.85), look: -0.6 * kv, cabeca: -6 * kv, ergue: 1.4 * kv, ...abreConcha(ka) });
    _olhar = { k: 'isaias', lado: -1, a: 8.24, b: 8.62 };
  } else if (t < 13.00) {
    // ——— 05 · "tu é nosso pai, nosso redentor desde sempre,": Isaías inteiro na rua (a câmera do lado direito: o povo, atrás à direita, fica fora do quadro); em "pai" (10,48) a COLUNA DE LUZ desce de fora do quadro ATRÁS dele
    //      (a poça sob os pés, o contraluz nos ombros: só nele, regra 80) e ele ERGUE o rosto para ela e abre as mãos em CONCHA (receber), sereno ———
    _cena = '05 pai'; _foco = ['isaias']; _alt = 0.30; rua(); _luzPlano = true;
    const al = [ISA[0], 1.25, ISA[1]]; camMove(t, 9.87, 13.00, pos(al, 18, 6.4, -0.75), pos(al, 16, 6.2, -0.75), al, al, 44);
    const ku = ease(t, 10.4, 10.9), kc = ease(t, 10.3, 10.9);
    P_('isaias', ...ISA, { e: 'alegre', look: -0.6 * (1 - ku), cabeca: -6 * (1 - ku), ergue: lerp(1.4, 1.8, ku), cima: 0.25 * ku, ...reta(abreConcha(1), CONCHA_B, kc), ...(kc > 0.5 ? { concha: true } : {}) });
    luzNoGrupo(['isaias'], ease(t, 10.2, 10.95), 'isaias'); _luzGrupo = { ks: ['isaias'], a: 10.95, b: 12.97, min: 40 };
    _olhaLuz = { k: 'isaias', a: 10.95, b: 12.97, min: 0.15 };
  } else if (t < 15.48) {
    // ——— 06 · "porque abraão nem sabe mais da gente".": a LEMBRANÇA (o dourado: regra 59): ABRAÃO, o velho de barba branca, olha o horizonte; em "nem sabe" (13,79)
    //      volta o rosto para nós, PERPLEXO, balança a cabeça e dá de ombros (não sabe deles) ———
    _cena = '06 abraao'; _foco = ['velho']; _alt = 0.40; mem();
    closeA(ABR176, 13.00, 15.48, 8, 5, 3.6, 3.4, 1.25, 36);
    const kv = ease(t, 13.6, 14.0), ka = ease(t, 14.05, 14.6);
    P_('velho', ...ABR176, { e: t < 13.8 ? 'serenoN' : 'perplexo', look: 0.55 * (1 - kv), cabeca: 4 * (1 - kv), nega: nega171(14.1, 14.1, 15.2, 6), ...abreConcha(ka) });
    luzMonte(0, 0); pedrasEm(t);
  } else if (t < 17.13) {
    // ——— 07 · "do nada ele cutuca:": Isaías de perto, do outro lado; em "cutuca" (16,24) estende a palma PARA CIMA para o alto (o "tu" a Deus: regra 58), perplexo ———
    _cena = '07 cutuca'; _foco = ['isaias']; _alt = 0.40; rua();
    isaClose(15.48, 17.13, ...ISA07_YAW);   // [v181 r2 · bloqueante 2] 12→9 deixava o beiral da casa solto no céu na borda esquerda (K25)
    const kv = ease(t, 16.15, 16.6);
    P_('isaias', ...ISA, { e: t < 16.2 ? 'serenoN' : 'perplexo', look: -0.4 * kv, ergue: 0.8 * kv, cabeca: -3 * kv, ...reta(SOLTO_O, VOCE, kv), ...(kv > 0.5 ? { concha: 'd' } : {}) });
  } else if (t < 18.92) {
    // ——— 08 · "por que tu deixa a gente sair do caminho": o CAMPO; um homem anda pelo CAMINHO de terra da esquerda para a direita (câmera parada) e, em "sair" (18,12),
    //      SAI do caminho para as pedras e o capim (K22), perdido ———
    _cena = '08 caminho'; _foco = ['d4']; _alt = 0.25; campo();
    const al = [-0.3, 1.0, 28.4]; camAt(pos(al, 0, 7.4, 0.9), al, 44);
    const P0 = [-1.2, CAM176_Z], P1 = [-0.15, CAM176_Z], P2 = [0.45, CAM176_Z + CAM176_L / 2 + 0.45];
    const q1 = clamp((t - 17.13) / 0.82), q2 = clamp((t - 17.95) / 0.97), x = q2 > 0 ? lerp(P1[0], P2[0], q2) : lerp(P0[0], P1[0], q1), z = q2 > 0 ? lerp(P1[1], P2[1], q2) : P0[1];
    P_('d4', x, z, { e: t < 18.2 ? 'serenoN' : 'confuso', look: 0.6, ...passo(t, 7.5) });
    _partida = { d4: proj(x, 1.0, z)[0] }; _dirKey = 'segue';
    _saiCaminho = { k: 'd4', z, borda: CAM176_Z + CAM176_L / 2, min: 0.3, fim: t > 18.85 };
  } else if (t < 20.52) {
    // ——— 09 · "e o coração ficar duro?",": d5 (do povo) de perto; em "coração" (19,20) VIRA o rosto para o lado e ergue o queixo, fechado (sério, sem sorriso) ———
    _cena = '09 duro'; _foco = ['d5']; _alt = 0.40; rua();
    closeR(RUA176.d5, 18.92, 20.52, -6, -4, 3.3, 3.15);
    const kv = ease(t, 19.2, 19.65);
    P_('d5', ...RUA176.d5, { e: 'serenoN', look: 0.8 * kv, cabeca: 9 * kv, ergue: 0.35 * kv });
    _olhar = { k: 'd5', lado: 1, a: 19.2, b: 19.66 };
  } else if (t < 22.94) {
    // ——— 10 · "e já emenda: 'volta pros teus servos,": Isaías de perto; em "emenda" (20,88) ergue o rosto e as mãos em CONCHA para o alto e, em "volta" (21,56), PEDE ———
    _cena = '10 volta'; _foco = ['isaias']; _alt = 0.40; rua();
    isaClose(20.52, 22.94, -12, -9, 3.6, 3.4);
    const ku = ease(t, 20.9, 21.4) * (1 - ease(t, 22.35, 22.85));   // as mãos sobem em "emenda" e voltam a cair em "servos" (o 11 começa com elas soltas: regra 81)
    P_('isaias', ...ISA, { e: t < 21.5 ? 'serenoN' : fT(21.56, 22.9), look: 0, ergue: 1.4 * ku, cima: 0.2 * ku, ...reta(SOLTO_O, CONCHA_B, ku), ...(ku > 0.5 ? { concha: true } : {}) });
    _falam.push('isaias');
  } else if (t < 24.68) {
    // ——— 11 · "pras tribos da tua herança".": a rua aberta: o POVO todo (as tribos) junto de Isaías ERGUE o rosto para o alto, esperando ———
    _cena = '11 tribos'; _foco = ['isaias']; _alt = 0.25; rua();
    aberto(22.94, 24.68, -4, -3);
    const ku = ease(t, 23.25, 23.75);
    povo(TODOS, { am1: up(0.2, ku, 1.4), cana: up(0, ku, 1.4), d5: up(-0.2, ku, 1.4) });
    P_('isaias', ...ISA, { e: t < 23.3 ? 'sad' : 'alegre', look: 0, ergue: 1.4 * ku, cima: 0.2 * ku });
    _grupo = { nome: 'tribos', ks: TODOS, n: 3 };
  } else if (t < 28.80) {
    // ——— 12 · "e a tensão é essa: 'a gente tá parecendo um povo que tu nunca dominou,": o povo do outro lado: cada um olha para um lado, PERDIDO (ninguém os guia) ———
    _cena = '12 dominou'; _foco = ['am1', 'cana', 'd5']; _alt = 0.28; rua();
    grupoR(24.68, 28.80, 10, 8, 7.1, 6.9);
    const k1 = ease(t, 26.1, 26.6), k2 = ease(t, 27.1, 27.6);
    povo(TODOS, { am1: { e: t < 26.2 ? 'alegre' : 'confuso', look: -0.7 * k1, cabeca: -5 * k1 }, cana: { e: t < 26.2 ? 'alegre' : 'perplexo', look: 0.6 * k2, cabeca: 5 * k2 },
      d5: { e: t < 26.2 ? 'alegre' : 'confuso', look: 0.7 * k1, cabeca: 4 * k1 } });
    _grupo = { nome: 'povo', ks: ['am1', 'cana', 'd5'], n: 3 };
  } else if (t < 31.70) {
    // ——— 13 · "como se nunca tivesse sido chamado pelo teu nome".": um rapaz do povo de perto; olha para um lado e, em "chamado" (30,04), VIRA para o outro (como quem
    //      espera ouvir o próprio nome); ninguém chama: em "nome" (31,04) baixa o rosto ———
    _cena = '13 chamado'; _foco = ['am1']; _alt = 0.40; rua();
    closeR(RUA176.am1, 28.80, 31.70, 6, 3, 3.3, 3.15);
    const k1 = ease(t, 29.1, 29.5), k2 = ease(t, 30.0, 30.45), kd = ease(t, 31.0, 31.5);
    P_('am1', ...RUA176.am1, { e: t < 31.05 ? 'confuso' : 'sad', look: lerp(-0.6 * k1, 0.7, k2), cabeca: lerp(-5 * k1, 6, k2), queixo: 0.4 * kd });
    _olhar = { k: 'am1', lado: 1, a: 30.0, b: 30.46 };
  } else if (t < 33.55) {
    // ——— 14 · "ele puxa a memória do que já viu:": Isaías de perto; em "memória" (32,24) FECHA os olhos e ergue um pouco o rosto (lembrando: a moldura da lembrança, regra 59) ———
    _cena = '14 memoria'; _foco = ['isaias']; _alt = 0.40; rua();
    isaClose(31.70, 33.55, -5, -2);   // [v181 r2 · bloqueante 2] 9→6 deixava o beiral solto na borda (K25); o outro lado também separa do close do rapaz no 13 (6→3)
    const ku = ease(t, 32.2, 32.6);
    P_('isaias', ...ISA, { e: t < 32.25 ? 'serenoN' : 'sereno', look: 0, ergue: 0.8 * ku });
  } else if (t < 36.06) {
    // ——— 15 · "'quando tu desce, os montes tremem…": a LEMBRANÇA (dourado); os TRÊS MONTES inteiros; em "desce" (34,00) a COLUNA de luz DESCE de fora do quadro até o pico
    //      (K17); em "montes" (34,72) os montes TREMEM e, em "tremem" (35,28), as PEDRAS rolam encosta abaixo com poeira (K18: ninguém perto) ———
    _cena = '15 montes'; _foco = ['anc1', 'd3']; _alt = 0.25; mem(); _luzPlano = true;
    // [v181 r2 · c6 · bloqueante 3] a câmera atrás do POVO (2 figuras de ~26% da altura, no sopé), os três montes ao fundo e, no alto, as NUVENS que se abrem: a luz sai do rasgo, desce larga e
    //   ENVOLVE o alto do monte (a poça de luz chega até a frente do povo); nada de feixe que sai do pico
    camAt([MMX, 2.3, -4.0], [MMX, 2.07, -61], 42);   // [v181 r3 · c11] 0,9 → 2,3 m de altura (44° → 42°, 0,3 m para trás: o povo com o mesmo tamanho): as CABEÇAS ficam abaixo do pé dos montes (antes só o pico aparecia entre as cabeças, todo atrás da coluna: "monte de vidro/redoma"; e as pedras caíam atrás das cabeças ou na coluna)
    ceuAbre176(t, 1.9, -5.9, 0.85);   /* [c11] as nuvens 5 m mais baixas e o par 15% mais junto (com a câmera alta o banco de cima e os de lado saíam pela borda; a coluna estreita cabe no rasgo) */ luzMonte(ease(t, 33.80, 34.45), 1); montesTremem(t); povoLuz();   /* [c11] a frente da luz já está no quadro em 34,10 */   // [c9] a frente da luz desce de 10 m até o chão da lenha em "desce" (33,95–34,60)
    _transf = { nome: 'os montes (tremem: as pedras rolam)', objs: [MONTES176, ...PEDRAS176], P0: pedraSobe(0), P: PEDRAS176[0].position.clone(), naPalavra: t >= 35.28 && t < 36.04, fim: t >= TREME0 + ROLA_T };
  } else if (t < 38.84) {
    // ——— 16 · "faz teu nome aparecer como fogo pegando na madeira,": a LENHA ao pé do monte (a coluna no pico, ao fundo); em "aparecer" (36,64) as FAÍSCAS da luz descem
    //      do pico em arco até a lenha e, quando a primeira chega, o FOGO pega e cresce (K19; regra 50) ———
    _cena = '16 fogo'; _foco = ['anc1', 'd3']; _alt = 0.25; mem(); _luzPlano = true;
    // [v181 r2 · c6] a mesma lenha e o mesmo povo, a câmera mais BAIXA (0,4 m) e 1,2 m mais perto (o povo cresce 18% e a lenha, de frente para a luz, fica maior; fora do jump cut da regra 78), de frente para a luz, fica maior; o rasgo das nuvens, a luz e o pico continuam no quadro.
    //   As FAÍSCAS nascem no rasgo e descem DENTRO da luz até a lenha (e, quando a 1ª chega, o fogo pega)
    camAt([MMX, 0.4, -5.8], [MMX, 9.8, -61], 44);
    ceuAbre176(t, 1.7); luzMonte(1, 1); pedrasEm(t); faiscasEFogo(t); povoLuz();   // [c10] o banco direito 0,2 m mais para dentro (K26a: estava a 1,73% da borda)
  } else if (t < 40.51) {
    // ——— 17 · "pras nações tremerem".": dois de OUTRAS NAÇÕES junto do fogo que pegou na lenha (o fogo à direita, a 3 m deles); em "nações" (39,04) olham para ele e, em
    //      "tremerem" (39,52), recuam o corpo, espantados (sem medo pesado) ———
    _cena = '17 nacoes'; _foco = ['merc', 'a3']; _alt = 0.25; mem();
    const C17 = [LENHA_P.x - 8.6, 1.55, LENHA_P.z - 1.9]; camAt(C17, [LENHA_P.x, 1.15, C17[2] + 0.65], 44);
    pedrasEm(t); faiscasEFogo(t);
    const kv = ease(t, 39.0, 39.4), ks = ease(t, 39.5, 39.9), tr = 2 * Math.sin(t * 40) * ease(t, 39.5, 39.7) * (1 - ease(t, 40.1, 40.45));
    const pN = { merc: naTela(-0.55, 6.6), a3: naTela(0.12, 7.2) };
    for (const k of ['a3', 'merc']) P_(k, ...pN[k], { e: t < 39.55 ? 'serenoN' : 'choque', look: 0.6 * kv, lean: -5 * ks, nega: tr });
    _grupo = { nome: 'nações', ks: ['merc', 'a3'], n: 2 };
  } else if (t < 43.24) {
    // ——— 18 · "só que aí ele entrega o lado feio da história:": de volta a Isaías (o fim da lembrança: regra 59); em "entrega" (41,28) abre as mãos (entrega),
    //      e em "feio" (42,08) baixa o rosto, triste ———
    _cena = '18 entrega'; _foco = ['isaias']; _alt = 0.40; rua();
    isaClose(40.51, 43.24, -9, -6);
    const kc = ease(t, 41.2, 41.7), kd = ease(t, 42.0, 42.5);
    P_('isaias', ...ISA, { e: t < 41.3 ? 'serenoN' : fT(41.3, 43.2), look: 0, queixo: 0.4 * kd, ...reta(SOLTO_O, CONCHA_B, kc), ...(kc > 0.5 ? { concha: true } : {}) });
    _falam.push('isaias');
  } else if (t < 45.50) {
    // ——— 19 · "'a gente pecou por muito tempo…": o povo; em "pecou" (43,72) baixam a cabeça, tristes, e am1 junta as mãos no peito (arrependido) ———
    _cena = '19 pecou'; _foco = ['am1', 'cana', 'd5']; _alt = 0.28; rua();
    grupoR(43.24, 45.50, 9, 7, 7.05, 6.85);   // um pouco mais longe: d5 ficava a 5,0% da borda direita no fim (no limiar da regra 156)
    const kq = ease(t, 43.7, 44.3), e = t < 43.8 ? 'serenoN' : 'sad';
    // [v181 r2 · não bloqueante] am1 junta as mãos BAIXAS (juntaB: antebraços em V), nunca a faixa horizontal no peito ("braços cruzados")
    povo(TODOS, { am1: { e, queixo: 0.45 * kq, ...juntaB(43.85) }, cana: { e: t < 43.8 ? 'alegre' : 'sad', queixo: 0.5 * kq }, d5: { e, queixo: 0.5 * kq } });
    _grupo = { nome: 'a gente', ks: ['am1', 'cana', 'd5'], n: 3 };
  } else if (t < 46.69) {
    // ——— 20 · "dá pra ser salvo?",": Isaías de perto ERGUE o rosto e as mãos em concha para o alto, pedindo ———
    _cena = '20 salvo'; _foco = ['isaias']; _alt = 0.40; rua();
    isaClose(45.50, 46.69, 5, 3);   // [v181 r2 · bloqueante 2] 10→8 deixava o beiral solto na borda esquerda (K25)
    const ku = ease(t, 45.55, 46.0);
    P_('isaias', ...ISA, { e: fT(45.52, 46.66), look: 0, ergue: 1.4 * ku, cima: 0.2 * ku, ...reta(SOLTO_O, CONCHA_B, ku), ...(ku > 0.5 ? { concha: true } : {}) });
    _falam.push('isaias');
  } else if (t < 50.14) {
    // ——— 21 · "e reconhece que até as 'coisas certas' tão manchadas,": no campo, a1 junto do VARAL olha a TÚNICA CLARA estendida; em "certas" (48,64) sorri de leve;
    //      em "manchadas" (49,24) as MANCHAS de barro se espalham na túnica (cinza-castanho: sem sangue, K20) e ela fica triste, as mãos juntas no peito ———
    _cena = '21 manchadas'; _foco = ['a1']; _alt = 0.35; campo();
    const al = [(A1_VARAL[0] - 0.45 + VARAL_X1 + 0.05) / 2, 1.2, VARAL_Z + 0.3]; camMove(t, 46.69, 50.14, pos(al, 2, 5.6, -0.1), pos(al, 0, 5.4, -0.1), al, al, 40);
    const kl = ease(t, 46.8, 47.3), km = ease(t, 49.24, 49.95);
    P_('a1', ...A1_VARAL, { e: t < 48.6 ? 'serenoN' : t < 49.3 ? 'alegre' : 'sad', look: 0.65 * kl, cabeca: 4 * kl, ...juntaDe(49.45) });
    manchas('a1', km);
  } else if (t < 52.18) {
    // ——— 22 · "e a culpa vai levando todo mundo": o caminho de terra; dois do povo vão sendo LEVADOS pelo vento da esquerda para a direita (câmera parada), de cabeça baixa,
    //      a poeira passando atrás deles, rente ao chão ———
    _cena = '22 levando'; _foco = ['am1', 'cana']; _alt = 0.25; campo();
    const al = [0.18, 1.0, 28.0]; camAt(pos(al, 1.0, 8.1, 0.55), al, 44);   // [v181 r2] 1° de lado: a quina de uma casa distante ficava cortada na borda direita (10 px)
    const x0 = lerp(-0.98, 0.12, clamp((t - 50.14) / 2.04));   // [v181 r2] termina 0,24 m antes: com a ponta do véu ao vento, cana chegava a < 5% da borda direita
    // [v181 r2 · AUDIT 1/30] com o fim 0,24 m antes a PARTIDA de cana caiu a 30% (< 1/3, regra 38): cana anda MAIS que am1 (o vento a leva à frente):
    //   começa 0,85 m à direita dele e termina 1,05 m à direita (1,30 m na tela ≈ 35%), sem passar do fim antigo de 0,12 + 1,0 + 0,05 m
    const dC = lerp(0.85, 1.05, clamp((t - 50.14) / 2.04));
    const L22 = { am1: [x0, CAM176_Z + 0.05], cana: [x0 + dC, CAM176_Z + 0.15] };
    const rj = 0.75 + 0.25 * Math.sin((t - 50.14) * 5.3);   // [v181 r2 · bloqueante 6] a RAJADA (o vento varia, nunca para)
    for (const k of ['am1', 'cana']) P_(k, ...L22[k], { e: 'sad', look: 0.3, queixo: 0.35, ...passo(t + (k === 'cana' ? 0.2 : 0), 7.0), lean: 10 * rj, vento: rj });   /* [construtor 4] 7→10 (≤ 12°, regra 34): o corpo inclinado pelo vento não se lia */
    for (let i = 0; i < 10; i++) { const f = ((t - 50.14) * 0.9 + i / 10) % 1, zf = CAM176_Z - 0.7 - 0.3 * (i % 4);   /* só ATRÁS deles: fumaça na frente do corpo deixa translúcido (L) */ fumo(lerp(-2.8, 3.0, f), 0.18 + 0.08 * Math.sin(i * 3), zf, 0.5 + 0.25 * (i % 3), 0.42 * Math.sin(Math.PI * f), '#efe2c4'); }
    folhasRajada(t, 50.14);
    _partida = { cana: proj(x0 + dC, 1.0, CAM176_Z + 0.15)[0] }; _dirKey = 'segue';
    _grupo = { nome: 'todo mundo', ks: ['am1', 'cana'], n: 2 };
  } else if (t < 54.40) {
    // ——— 23 · "que nem folha no vento".": a FOLHA SECA na ponta de um graveto, de perto, contra o céu; em "folha" (52,80) o vento a SOLTA e a LEVA para a direita,
    //      girando (K21) ———
    _cena = '23 folha'; _foco = []; _alt = 0; campo();
    camAt([ARB176.x + 0.28, 0.62, ARB176.z + 1.95], [ARB176.x + 0.28, 0.66, ARB176.z], 36);
    folhaVento(t);
  } else if (t < 56.73) {
    // ——— 24 · "no fim, ele admite:": Isaías de perto, de olhos baixos; em "admite" (55,84) acena devagar com a cabeça (sim), triste ———
    _cena = '24 admite'; _foco = ['isaias']; _alt = 0.40; rua();
    isaClose(54.40, 56.73, -8, -5);
    P_('isaias', ...ISA, { e: t < 55.8 ? 'serenoN' : 'sad', look: 0, queixo: 0.25 + aceno(55.9) });
  } else if (t < 58.68) {
    // ——— 25 · "'ninguém tá te chamando de verdade,": o povo conversando entre si, distraído: ninguém olha para o alto (ninguém chama) ———
    _cena = '25 ninguem'; _foco = ['am1', 'cana', 'd5']; _alt = 0.28; rua();
    grupoR(56.73, 58.68, -16, -14);
    povo(TODOS, { am1: { e: fala(t, 56.8, 58.6, 'falaCalmo', 'calmo'), look: 0.6, cabeca: 4 }, cana: { e: 'serenoN', look: -0.6, cabeca: -4 }, d5: { e: 'serenoN', look: 0, queixo: 0.45 } });   // [v181 r3 · c9] sem sorriso em "ninguém tá te chamando" (distraídos, não alegres)
    _falam.push('am1');
    _grupo = { nome: 'ninguém', ks: ['am1', 'cana', 'd5'], n: 3 };
  } else if (t < 60.24) {
    // ——— 26 · "tu escondeu teu rosto",": a rua: a MESMA luz do 05 atrás de Isaías (regra 61); em "escondeu" (58,80) uma NUVEM se forma no alto, na frente da coluna, e a COBRE;
    //      a luz se apaga atrás dela (K23) e ele baixa o rosto ———
    _cena = '26 escondeu'; _foco = ['isaias']; _alt = 0.30; rua(); _luzPlano = true;
    const al = [ISA[0], 1.25, ISA[1]]; camMove(t, 58.68, 60.24, pos(al, 22, 6.0, -0.75), pos(al, 21, 5.9, -0.75), al, al, 44);
    const kd = ease(t, 59.5, 60.1);
    P_('isaias', ...ISA, { e: t < 59.5 ? 'alegre' : 'sad', look: 0, ergue: 1.8 * (1 - kd), cima: 0.25 * (1 - kd), queixo: 0.35 * kd });
    { const g0 = { ..._gi }; luzNoGrupo(['isaias'], 1, 'isaias'); for (const tp in POOLS) { for (let i = g0[tp]; i < _gi[tp]; i++) POOLS[tp][i].visible = false; _gi[tp] = g0[tp]; } }   /* [v181 r3 · c9 · bloqueante 2] esta chamada só POSICIONA a coluna: os brilhos dela (o = 1) ficavam acesos até o fim do plano (o halo atrás dele em 59,6–60,2 s) */
    const M = CIL_G.G.position, o = nuvemEsconde(t, 58.75, 59.3, M, 2.5, M.z + CIL_G.r + 0.05);
    luzNoGrupo(['isaias'], o, 'isaias');
  } else if (t < 63.94) {
    // ——— 27 · "e fica aquele silêncio pesado de quem sabe que se perdeu,": a rua aberta: Isaías e o povo todo PARADOS, de cabeça baixa, em silêncio; em "perdeu" (63,12)
    //      Isaías baixa ainda mais o rosto ———
    _cena = '27 silencio'; _foco = ['isaias']; _alt = 0.25; rua();
    aberto(60.24, 63.94, 2, 1, 9.7, 9.3);
    const kq = ease(t, 63.1, 63.7);
    povo(TODOS, { am1: { e: 'sad', queixo: 0.5 }, cana: { e: 'sad', queixo: 0.45 }, d5: { e: 'sad', queixo: 0.5 } });
    P_('isaias', ...ISA, { e: 'sad', look: 0, queixo: 0.3 + 0.3 * kq });
  } else {
    // ——— 28 · "mas ainda tá pedindo volta.": Isaías de perto ERGUE o rosto e as mãos em concha (pede); em "volta" (64,96) a LUZ volta: o contraluz cresce atrás dos ombros
    //      dele (num close não vai coluna, regra 128) ———
    _cena = '28 pedindo'; _foco = ['isaias']; _alt = 0.40; rua(); _luzPlano = true;
    isaClose(63.94, DUR, 4, 1, 3.4, 3.2);
    const ku = ease(t, 64.1, 64.6), kc = ease(t, 64.5, 65.0);
    // [v181 r2 · bloqueante 4a] SÚPLICA (sobrancelha triste, boca falaN), nunca o sorriso; sereno (sem sorriso) só depois de "volta" (fora de ±0,3 s)
    P_('isaias', ...ISA, { e: t < 64.1 ? 'sad' : t < 65.9 ? fT(64.1, 65.6) : 'serenoN', look: 0, queixo: 0.6 * (1 - ku), ergue: 1.8 * ku, cima: 0.25 * ku, ...reta(SOLTO_O, CONCHA_B, kc), ...(kc > 0.5 ? { concha: true } : {}) });
    _falam.push('isaias'); _contraK = ease(t, 64.95, 65.6); _contraQuem = ['isaias']; _contra176 = true;
    _olhaLuz = { k: 'isaias', a: 65.6, b: DUR, min: 0.15 }; _luzGrupo = { ks: ['isaias'], a: 65.6, b: DUR, min: 40 };
  }
  // [164 · W11] a luz atrás de quem a recebe, POSTA depois do P_ do quadro (regra 198)
  if (_contraK > 0.01) for (const k of [].concat(_contraQuem)) if (cards[k] && cards[k].m.visible) (_contra176 ? contraluz176 : contraluz)(k, _contraK);
  _contra164 = { k: _contraK, quem: [].concat(_contraQuem) };
  if (_olhaLuz) _olhaLuz.ergue = (_pose[_olhaLuz.k] || {}).ergue || 0;
  // [110 · W11] a luz da cura e o fio, POSTOS depois do catre() do quadro (nunca com a posição de outro quadro: regra 198)
  if (_luzK !== null && CAMA2D.m.visible) luzCura(_luzK);
  if (_fioK && CAMA2D.m.visible && _fioK.o > 0.01) { const D = frente(peitoCama(), 0.05), A0 = altoNaTela(D, 0.12, 0.88);
    const Rr = camR(), M1 = A0.clone().lerp(D, 0.33).addScaledVector(Rr, 0.5), M2 = A0.clone().lerp(D, 0.7).addScaledVector(Rr, -0.22);
    contasCura(new THREE.CatmullRomCurve3(TESTE === 'filaReta' ? [A0, A0.clone().lerp(D, 0.5), D] : [A0, A0.clone().lerp(D, 0.14).addScaledVector(Rr, 0.3), M1, M2, D], false, 'centripetal'), t, _fioK.k, _fioK.o); }
  if (_cura && t >= _cura.desde - 0.05) brilhoCama(ease(t, 55.8, 56.4));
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
  if (_fora) for (const c6 of CASAS_A) for (const [x, z, w, hh, d] of [c6]) for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const ex = x + sx * w / 2, ez = z + sz * d / 2;
    const vx = cam.position.x - (x + sx * w / 2), vz = cam.position.z - (z + sz * d / 2), fxv = sx * (cam.position.x - (x + sx * w / 2)) > 0, fzv = sz * (cam.position.z - (z + sz * d / 2)) > 0; if (!fxv && !fzv) continue;
    const qa = proj(ex, arestaY0(c6, sz), ez), qb = proj(ex, hh + 0.2, ez); if (qa[2] >= 1 || qb[2] >= 1) continue;
    for (const [k, c] of vis) { const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 476, 300), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z); if (qt[2] >= 1) continue;   /* [revisão v111 3] o contorno vai até a ponta da ORELHA (u 476), não só o rosto */
      if (cam.position.distanceTo(V3(ex, T.y, ez)) < cam.position.distanceTo(T)) continue;
      const y0 = Math.min(qa[1], qb[1]), y1 = Math.max(qa[1], qb[1]); if (qt[1] <= y0 || qt[1] >= y1) continue;
      const xe = qa[0] + (qb[0] - qa[0]) * (qt[1] - qa[1]) / (qb[1] - qa[1]), r = Math.abs(qe[0] - qf[0]);
      if (Math.abs(qf[0]) > 1 || Math.abs(xe) > 1) continue;   /* só o que está NA TELA */
      if (Math.abs(xe - qf[0]) < r + 0.04) { res.caixas.push(`ARESTA de casa sobre a cabeça de ${k} (regra 109; quina x ${(ex - AX).toFixed(2)}, z ${ez.toFixed(2)}, a ${((Math.abs(xe - qf[0]) - r) * 50).toFixed(1)}% do contorno)`); break; } } }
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
  auditoria107(res, vis);
  auditoria110(res, vis);
  auditoria164(res, vis);
  auditoria171(res, vis);
  auditoria176(res, vis);
}
// a elipse da CABEÇA DESENHADA de k (coordenadas do cartão → pixels da tela): centro e semi-eixos em px; a pose real (aceno, queixo, nega, lean) entra
function cabecaTela(k) { const D = ELENCO[k], po = _pose[k] || {}; if (!D) return null;
  const top = D.coroa ? 50 : D.capacete ? 70 : D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178;
  const dv = (po.aceno || 0) + 58 * Math.min(1, po.queixo || 0), du = po.nega || 0, cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
  const C = poseCartao(k, 300 + du, cv), X = poseCartao(k, 300 + du + ax, cv), Y = poseCartao(k, 300 + du, cv - ay), q = proj(C.x, C.y, C.z), qx = proj(X.x, X.y, X.z), qy = proj(Y.x, Y.y, Y.z);
  const P = v => [(v[0] + 1) / 2 * W, (1 - v[1]) / 2 * H];
  const pc = P(q), px_ = P(qx), py_ = P(qy); return { q, px: pc, ax: Math.hypot(px_[0] - pc[0], px_[1] - pc[1]), ay: Math.hypot(py_[0] - pc[0], py_[1] - pc[1]) }; }
// ——— (JC · regras 78/81/130/192, de 091) o retrato de um quadro para a AUDIT do CORTE
function snapJC() { const dc = cam.getWorldDirection(new THREE.Vector3()), out = { cena: _cena, foco: [..._foco], ks: {}, cy: Math.atan2(dc.x, -dc.z) * 180 / Math.PI };   // [revisão v111 · regra 78] o ÂNGULO da câmera (graus) entra no corte
  for (const [k, c] of Object.entries(cards)) { if (!c.m.visible) continue; const P = c.m.position, T = topoCartao(k), qt = proj(T.x, T.y, T.z), qp = proj(P.x, P.y, P.z), M = poseCartao(k, 300, 560), qm = proj(M.x, M.y, M.z), po = _pose[k];
    out.ks[k] = { e: po ? po.e : null, alt: (qt[1] - qp[1]) / 2, x: qm[0], y: qm[1], maos: po && po.arms ? [-1, 1].map(sd => bracoPos(po.arms, sd).mao) : null }; }
  if (CAMA2D.m.visible && _cama) out.cama = { k: 'filha', e: _cama.p.e };   // [110] o catre é a FILHA   // [101 revisão 2] o catre 2D também tem rosto: entra no corte como o SERVO
  out.sonho = false; return out; }
function jumpCut(A, Bs) { const err = [];
  // [101 revisão 2 · regra 81] corte CATRE ↔ CARTÃO (o catre não é cartão e escapava da checagem): a família da expressão de Salomão é a mesma dos dois lados;
  //   só não vale quando o corte entra ou sai do SONHO (o sonho → acordar é outra cena)
  { const ea = A.cama ? A.cama.e : A.ks.filha && A.ks.filha.e, eb = Bs.cama ? Bs.cama.e : Bs.ks.filha && Bs.ks.filha.e;
    if ((A.cama || Bs.cama) && ea && eb && A.sonho === Bs.sonho && FAMILIA(ea) !== FAMILIA(eb)) err.push(`EXPRESSÃO da filha salta no corte ${A.cena} → ${Bs.cena} ('${ea}' → '${eb}', catre ↔ cartão: regra 81)`); }
  for (const k of new Set([...A.foco, ...Bs.foco])) { const a = A.ks[k], b = Bs.ks[k]; if (!a || !b) continue;
    if (FAMILIA(a.e) !== FAMILIA(b.e)) err.push(`EXPRESSÃO de ${k} salta no corte ${A.cena} → ${Bs.cena} ('${a.e}' → '${b.e}': regra 81)`);   // [100 rev] a cara no corte é a mesma; a mudança acontece DENTRO do plano
    const dAlt = Math.abs(b.alt - a.alt) / Math.max(1e-6, Math.max(a.alt, b.alt)), dPos = Math.hypot((b.x - a.x) / 2, (b.y - a.y) / 2);
    if (dAlt < 0.15 && dPos < 0.10) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (tamanho ${(dAlt * 100).toFixed(0)}% < 15%, deslocamento ${(dPos * 100).toFixed(0)}% < 10%)`);
    else if (A.cy !== undefined && Bs.cy !== undefined && Math.abs(((Bs.cy - A.cy + 540) % 360) - 180) < 15 && dAlt < 0.15 && dPos < 0.15) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (regra 78: mesmo ângulo, Δ ${Math.abs(((Bs.cy - A.cy + 540) % 360) - 180).toFixed(0)}° < 15°, tamanho ${(dAlt * 100).toFixed(0)}% e deslocamento ${(dPos * 100).toFixed(0)}% < 15%)`);   // [revisão v111] o 08 → 09 reprovado: 10–12% de deslocamento com a mesma câmera
    if (a.maos && b.maos) for (const i of [0, 1]) { const ma = a.maos[i], mb = b.maos[i], nome = i ? 'direita' : 'esquerda';
      if (ma[1] < 575 && mb[1] - ma[1] > 60) err.push(`MÃO ${nome} de ${k} ERGUIDA cai no corte ${A.cena} → ${Bs.cena} (v ${ma[1].toFixed(0)} → ${mb[1].toFixed(0)})`);
      else if (Math.hypot(mb[0] - ma[0], mb[1] - ma[1]) > 80) err.push(`POSE salta no corte ${A.cena} → ${Bs.cena}: mão ${nome} de ${k} anda ${Math.hypot(mb[0] - ma[0], mb[1] - ma[1]).toFixed(0)} px (regra 81)`); } }
  return err; }

// ═════════ [107] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…; lista em historias/107-isaias55/testes.sh) ═════════
const _barbaT = {};   // [revisão v108] quadros seguidos do braço da frente na borda da barba (AUDIT só)
const RAIVA = ['angry', 'bravo', 'grita', 'focus', 'falaFocus', 'corajoso', 'falaCorajoso', 'firme', 'falaFirme', 'panico'];
let _deitado = false;
const ALIANCA = ['20'];   // [110] a luz suave só na CURA da filha
function auditoria107(res, vis) {
  const vk = vis.map(([k]) => k);
  // (W1 · regra 196) SENTADO DE FRENTE LÊ EM PÉ: ninguém sentado nem ajoelhado nesta história
  for (const k of vk) { const po = _pose[k] || {}; if ((po.sd || 0) > 0.01) res.caixas.push(`${k} SENTADO de frente (regra 196: lê em pé)`); }   // [110] o ajoelhar de perfil é conferido no V1 (auditoria110)
  // (I1 · regra 20) DEUS SÓ COMO LUZ: nenhuma figura de luz; luz divina (pool 'p'/'e', gotas de luz ORBES, colunas 3D) só nos planos da ALIANÇA (21/22), depois de "aliança" (50,48)
  for (const k of vk) if ((_pose[k] || {}).luz) res.caixas.push(`FIGURA DE LUZ ${k}: Deus só como luz`);
  { const divina = ['p', 'e'].some(tp => POOLS[tp].some(m => m.visible && m.material.opacity > 0.02)) || CILS.some(C => C.G.visible && C.o > 0.02) || ORBES.some(m => m.visible) || _tracos.some(m => m.visible);   /* [revisão v108] os traços da chuva de luz também são luz divina */
    if (divina && !_luzPlano) res.caixas.push('LUZ DIVINA fora dos planos da luz (05, 15, 16, 17, 26, 28)'); }   // [176]
  // (I2 · pedido) SEM EMBRIAGUEZ e com DIGNIDADE: ninguém leva o cálice à boca (bracoFrente/caliceFrente com o cálice), nada de rosto corado, o cálice nunca acima do ombro
  for (const k of vk) { const po = _pose[k] || {};
    if (po.calice && (po.frente || po.caliceFrente)) res.caixas.push(`${k} BEBE o vinho (o cálice vai à boca: sem embriaguez)`);
    if (po.rubor) res.caixas.push(`${k} de rosto CORADO (lê como embriaguez)`);
    if (po.calice && po.arms) { const sd = po.calice === 'e' ? -1 : 1, [, v] = bracoPos(po.arms, sd).mao; if (v < 455) res.caixas.push(`CÁLICE de ${k} acima do ombro (v ${v.toFixed(0)}: regra 19)`); } }
  // (I3 · regra 21) NADA SENSUAL: a mulher sem bico, sem olhar de canto e sem olhos fechados de carinho
  for (const k of vk) if (ELENCO[k].cilios && (CARINHO_PROIBIDO.includes((_pose[k] || {}).e) || ['happy', 'sopra'].includes((_pose[k] || {}).e))) res.caixas.push(`${k} com expressão proibida para cena com personagem feminina ('${_pose[k].e}')`);
  for (const k of vk) if (RAIVA.includes((_pose[k] || {}).e)) res.caixas.push(`${k} com cara de raiva ('${_pose[k].e}')`);
  // (I4 · pedido + regras 8/98) ÁGUA LEGÍVEL: em plano da fonte (_inteiros 'fonte') o fio d'água aparece inteiro no quadro (o bico e o fim) com ≥ 4% da altura;
  //   quando o fio termina na MÃO (bebe), o fim do fio fica a ≤ 2,5% da largura da palma de quem enche, e a palma está em concha
  if (_fonte) {
    if (!_jato || !JATO.visible) res.caixas.push('FONTE sem o fio d\'água');
    else { const a = proj(_jato.A.x, _jato.A.y, _jato.A.z), b = proj(_jato.P.x, _jato.P.y, _jato.P.z);
      if ([a, b].some(q => q[2] >= 1 || Math.abs(q[0]) > 0.95 || Math.abs(q[1]) > 0.95)) res.caixas.push('FIO D\'ÁGUA cortado pela borda');
      if (Math.abs(a[1] - b[1]) / 2 < 0.04) res.caixas.push(`FIO D'ÁGUA curto demais (${(Math.abs(a[1] - b[1]) / 2 * 100).toFixed(1)}% da altura)`);
      if (!_jato.naPia && _beber) { const po = _pose[_beber.k] || {}, H = maoW(_beber.k, 1), h = proj(H.x, H.y, H.z), d = Math.hypot(h[0] - b[0], (h[1] - b[1]) * H_W) / 2;
        if (d > 0.025) res.caixas.push(`JATO não termina na mão de ${_beber.k} (${(d * 100).toFixed(1)}% da largura)`);
        if (po.concha !== 'd' && po.concha !== true) res.caixas.push(`JATO na mão de ${_beber.k} sem a mão em CONCHA`); } } }
  //   e quem BEBE leva a mão com ÁGUA à boca (a poça na palma visível em "come")
  //   [revisão v108] a CONCHA aberta (nunca o punho: lia como copo) À FRENTE da boca DESENHADA (u 300, v 395 + o quanto o rosto desceu), com a cabeça baixando até ela
  if (_beber && _t >= _beber.desde && cards[_beber.k].m.visible) { const po = _pose[_beber.k] || {}, [u, v] = bracoPos(po.arms, 1).mao, bv = BOCA_UV[1] + deslCabeca(po);
    if (Math.hypot(u - BOCA_UV[0], v - bv) > 25 || (po.queixo || 0) < 0.3 || po.frente !== 'd') res.caixas.push(`BEBER: a mão de ${_beber.k} longe da boca (u ${u.toFixed(0)}, v ${v.toFixed(0)}; boca em v ${bv.toFixed(0)}, queixo ${(po.queixo || 0).toFixed(2)})`);
    if (po.concha !== 'd' && po.concha !== true) res.caixas.push(`BEBER: ${_beber.k} sem a CONCHA aberta (a mão fechada com água lê como copo)`);
    if (!POCA_MAO.visible) res.caixas.push(`BEBER: a mão de ${_beber.k} sem ÁGUA`); }
  //   as gotas que transbordam só DESCEM e nunca passam pelo rosto de ninguém (regras 12/73)
  for (const P of _gotasMao) for (const [k] of vis) { const F = rostoCartao(k), q = proj(P.x, P.y, P.z), f = proj(F.x, F.y, F.z); if (Math.hypot(q[0] - f[0], (q[1] - f[1]) * H_W) / 2 < 0.04) { res.caixas.push(`GOTA d'água no rosto de ${k}`); break; } }
  // (I5 · pedido) SEM DINHEIRO: depois da recusa, as moedas continuam na mão de quem oferece e o vendedor NUNCA as tem; a recusa é a PALMA (Z11 confere o lugar)
  if (_semPreco && _t >= _semPreco.desde && _t <= _semPreco.ate) { const pv = _pose[_semPreco.vend] || {}, ph = _pose[_semPreco.dono] || {};
    if (pv.moedas) res.caixas.push('VENDEDOR com as moedas (o de graça vira compra)');
    if (cards[_semPreco.dono].m.visible && !ph.moedas) res.caixas.push(`as MOEDAS sumiram da mão de ${_semPreco.dono} (a recusa não se lê)`);
    if (pv.palmas !== 'e' && pv.palmas !== true) res.caixas.push('RECUSA sem a palma aberta do vendedor'); }
  // (I5b · pedido) "QUEM NÃO TEM DINHEIRO": entre a e b, as duas mãos de quem não tem abertas e VAZIAS (concha), sem moeda nenhuma na mão
  if (_semDinheiro && _t >= _semDinheiro.a && _t <= _semDinheiro.b && cards[_semDinheiro.k].m.visible) { const po = _pose[_semDinheiro.k] || {};
    if (po.concha !== true) res.caixas.push(`SEM DINHEIRO: ${_semDinheiro.k} sem as duas mãos abertas`); if (po.moedas) res.caixas.push(`SEM DINHEIRO: ${_semDinheiro.k} com moedas na mão`); }
  // (I6 · pedido) "NAQUILO QUE NÃO É PÃO": o cesto do comprador é o VAZIO (estado 'v', sem pão) e quem o segura nunca sorri
  if (_cestoVazio) { if (!CESTO_E.m.visible || CESTO_E.key !== 'v') res.caixas.push('CESTO VAZIO fora da tela ou com PÃO');
    const po = _pose[_cestoVazio.k] || {}; if (FAMILIA(po.e) === 'alegre' || ['calmo', 'falaCalmo'].includes(po.e)) res.caixas.push(`CESTO VAZIO com sorriso ('${po.e}': o vazio é triste)`); }
  // (I7 · pedido) "OUVI": quem ouve olha PARA Isaías (o sinal do look aponta para o lado dele na tela) com o rosto erguido (ergue ≥ 0,2) ou a cabeça inclinada (≥ 5)
  if (_ouve && _t >= _ouve.desde && cards[_ouve.alvo].m.visible) { const A = cards[_ouve.alvo].m.position, xa = proj(A.x, 1.2, A.z)[0];
    for (const k of _ouve.ks) { if (!cards[k].m.visible) continue; const po = _pose[k] || {}, P = cards[k].m.position, xk = proj(P.x, 1.2, P.z)[0];
      if ((po.look || 0) * Math.sign(xa - xk) < 0.3) res.caixas.push(`OUVIR: ${k} não olha para ${_ouve.alvo}`);
      if ((po.ergue || 0) < 0.2 && Math.abs(po.cabeca || 0) < 5) res.caixas.push(`OUVIR: ${k} sem erguer o rosto nem inclinar a cabeça`); } }
  // (I8 · pedido + regras 13/194) "A ALMA VAI VIVER": depois de 'desde', o brilho existe ATRÁS do peito de quem ouve (mais longe da câmera que o cartão) e a cor do cartão não muda
  if (_alma && _t >= _alma.desde && cards[_alma.k].m.visible) { const gs = GLOWS.filter(m => m.visible && m.userData.dono === _alma.k && m.material.opacity > 0.05);
    const fw = V3(0, 0, -1).applyQuaternion(cam.quaternion), prof = P => P.clone().sub(cam.position).dot(fw), dc = prof(poseCartao(_alma.k, 300, 520));   /* profundidade na direção da câmera (não a distância até os pés) */
    if (!gs.length || !_brilhoPeito.includes(_alma.k)) res.caixas.push(`ALMA: o brilho atrás do peito de ${_alma.k} não aparece`);
    if (gs.some(m => prof(m.position) < dc + 0.02)) res.caixas.push(`BRILHO DA ALMA de ${_alma.k} na FRENTE do cartão (regra 13)`); }
  // (I9 · regra 32) "COME": o pão chega à boca na palavra (± 0,25 s) e depois as bochechas mostram a mordida
  if (_come && cards[_come.k].m.visible) { const po = _pose[_come.k] || {}, [u, v] = bracoPos(po.arms, 1).mao;
    const bv = BOCA_UV[1] + deslCabeca(po);   // [revisão v108] o PÃO (desenhado 22 px acima da mão) à frente da boca DESENHADA na palavra; depois dela, MORDIDO
    if (Math.abs(_t - _come.palavra) < 0.08 && (Math.hypot(u - BOCA_UV[0], v - 22 - bv) > 25 || (po.queixo || 0) < 0.2 || po.frente !== 'd')) res.caixas.push(`COME: o pão de ${_come.k} longe da boca na palavra (u ${u.toFixed(0)}, v ${(v - 22).toFixed(0)}; boca em v ${bv.toFixed(0)})`);
    if (_t >= _come.palavra + 0.1 && !po.paoMordido) res.caixas.push(`COME: o pão de ${_come.k} sem a MORDIDA depois da palavra`);
    if (!po.paoMao) res.caixas.push(`COME: ${_come.k} sem o pão na mão`); }
  // (Z11 · de 099/105, regras 3/4/82/183) o 'NÃO': a palma aberta à frente do PEITO, o punho em v 495–525 e as pontas dos dedos ≥ 50 px abaixo do queixo real
  if (_nao && cards[_nao.k].m.visible) { const po = _pose[_nao.k], [u, v] = bracoPos(po.arms, _nao.sd).mao, okPalma = po.palmas === true || po.palmas === (_nao.sd < 0 ? 'e' : 'd'), queixo = 430 + deslCabeca(po), ponta = v - 64 * (po.palmasK ?? 1);
    if (!okPalma) res.caixas.push(`NÃO de ${_nao.k} sem a palma aberta`);
    if ((_nao.sd > 0 ? (u < 235 || u > 400) : (u < 200 || u > 365)) || v < 495 || v > 525) res.caixas.push(`NÃO de ${_nao.k} fora do peito (u ${u.toFixed(0)}, v ${v.toFixed(0)}: o punho à frente do peito, v 495–525)`);
    if (ponta < queixo + 50) res.caixas.push(`NÃO de ${_nao.k} com os dedos no QUEIXO (pontas em v ${ponta.toFixed(0)} < queixo ${queixo.toFixed(0)} + 50: lê "oi"/"juro")`); }
  // (V11 · de 105) a MÃO NO PEITO nunca na GOLA: punho acima de v 470 com o _maoPeito ativo = ERRO
  if (_maoPeito && _t >= _maoPeito.desde && cards[_maoPeito.k].m.visible && _pose[_maoPeito.k]) { const v = bracoPos(_pose[_maoPeito.k].arms, -1).mao[1]; if (v < 470) res.caixas.push(`MÃO NO PEITO de ${_maoPeito.k} na GOLA (v ${v.toFixed(0)} < 470)`); }
  // (V10 · de 105, regra 35) as GOTAS DE LUZ nunca em FILA RETA: ≥ 5 à vista com desvio < 2% da largura da reta entre a primeira e a última = ERRO
  { const q = _tracos.filter(m => m.visible).map(m => proj(m.position.x, m.position.y, m.position.z)).map(p => [(p[0] + 1) / 2 * W, (1 - p[1]) / 2 * H]).sort((a, b) => a[1] - b[1]);
    if (q.length >= 5) { const [a, b] = [q[0], q[q.length - 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, dev = Math.max(...q.map(p => Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / L));
      if (dev < 0.02 * W) res.caixas.push(`GOTAS DE LUZ em FILA RETA (desvio ${dev.toFixed(0)} px < 2% da largura: lê como colar/terço)`); } }
  // (I12 · revisão v108, regra 107) a luz que desce NUNCA é disco redondo com contorno (lia como MOEDA caindo do céu): gota ORBE à vista = ERRO
  if (ORBES.some(m => m.visible)) res.caixas.push('GOTA DE LUZ em DISCO com contorno (lê como moeda: use os traços de luz)');
  // (I11 · revisão v108, regras 8/156) o OBJETO-CHAVE (_obj) inteiro a ≥ 5% das bordas em todo quadro do plano
  if (_obj) for (const O of _obj[1]) { if (!visivel(O)) continue; const bb = new THREE.Box3().setFromObject(O); let pior = 9;
    for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) { const q = proj(x, y, z); if (q[2] < 1) pior = Math.min(pior, 1 - Math.abs(q[0]), 1 - Math.abs(q[1])); }
    if (pior < 0.10) { res.caixas.push(`OBJETO-CHAVE ${_obj[0]} a menos de 5% da borda (${(pior / 2 * 100).toFixed(1)}%)`); break; } }
  // (I13 · revisão v108, regras 132/199) o objeto oferecido (_objRosto) a ≥ 3% da largura do contorno DESENHADO da cabeça de quem o segura (o mesmo contorno da W13b)
  if (_objRosto && visivel(_objRosto.O) && cards[_objRosto.k].m.visible) { const k = _objRosto.k, po = _pose[k] || {}, D = ELENCO[k];
    const top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178, cv = (top + bot) / 2 + deslCabeca(po), ay = (bot - top) / 2;
    const bb = new THREE.Box3().setFromObject(_objRosto.O), s0 = poseCartao(k, 300, 400), s1 = poseCartao(k, 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
    const C = poseCartao(k, 300 + (po.nega || 0), cv), qc = proj(C.x, C.y, C.z), cx = (qc[0] + 1) / 2 * W, cy = (1 - qc[1]) / 2 * H; let dmin = 1e9;
    const cs = []; for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) { const q = proj(x, y, (bb.min.z + bb.max.z) / 2); cs.push([(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H]); }
    const x0 = Math.min(...cs.map(c => c[0])), x1 = Math.max(...cs.map(c => c[0])), y0 = Math.min(...cs.map(c => c[1])), y1 = Math.max(...cs.map(c => c[1]));
    for (let i = 0; i <= 20; i++) for (const [px, py] of [[x0 + (x1 - x0) * i / 20, y0], [x0 + (x1 - x0) * i / 20, y1], [x0, y0 + (y1 - y0) * i / 20], [x1, y0 + (y1 - y0) * i / 20]]) {
      const rn = Math.hypot((px - cx) / (ax * esc), (py - cy) / (ay * esc)); dmin = Math.min(dmin, (rn - 1) * Math.min(ax, ay) * esc); }
    if (dmin < 0.03 * W) res.caixas.push(`OBJETO de ${k} a ${(dmin / W * 100).toFixed(1)}% do contorno da cabeça (< 3%: encosta no queixo)`); }
  // (W10 · regra 20) NENHUMA LETRA: rolo de traços (p.decreto/p.pergaminho) proibido
  for (const k of vk) { const po = _pose[k] || {}; if (po.decreto || po.perg) res.caixas.push(`${k} com rolo de TRAÇOS (lê como escrita)`); }
  // (W12 · regra 197) MÃO no MEIO do caminho (entre o cinto, v 610, e 2/3 até o queixo, v 490) com o COTOVELO PARA FORA por mais de 0,2 s (6 quadros) = ERRO
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms || po.ora || po.luz) continue;
    for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), id = k + sd, A = _meio[id], dentro = b.mao[1] > 490 && b.mao[1] < 610 && sd * (b.cot[0] - b.mao[0]) >= 45 && sd * (b.cot[0] - OMBRO[sd]) >= 40;
      if (A && Math.abs(_t - A.t) <= 0.001) { if (A.err) res.caixas.push(A.err); continue; }
      const n = dentro ? ((A && A.cena === _cena && _t - A.t > 0.001 && _t - A.t < 0.05) ? A.n + 1 : 1) : 0, err = n > 6 ? `MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} no meio (v ${b.mao[1].toFixed(0)}, abaixo de 2/3 do cinto ao queixo) com o cotovelo para fora por ${n} quadros (regra 197)` : null;
      if (err) res.caixas.push(err); _meio[id] = { t: _t, cena: _cena, n, err }; } }
  // (W13b · de 104, regra 199 · revisão v105, regras 3/132/183) MÃO a menos de 3% da largura do contorno DESENHADO da própria cabeça (com a barba): lê como coçar a barba ou "oi"
  //   (a R2 herdada só via mão ACIMA do ombro; a B3 só via palma aberta: a mão no peito logo abaixo da barba escapava das duas)
  //   [revisão 2] medida entre a PONTA DE CIMA da mão desenhada (punho: 19 px; concha: 26 px; palma aberta: 64 px × palmasK) e o contorno desenhado da cabeça com o cabelo
  //   comprido e a barba (o bloco escuro desce até v 470 em toda a largura quando o cabelo é comprido; só a barba: v 452), em pixels da TELA
  //   [revisão v108] a DISPENSA do braço da frente (comer, beber) só vale quando o ponto DESENHADO da mão ou do pão cai na faixa da boca (u 260–340, v 380–420), à frente do rosto
  const naBoca = po => { if (!po.frente) return false; const [u, v] = bracoPos(po.arms, po.frente === 'e' ? -1 : 1).mao, pts = [[u, v], ...(po.paoMao === po.frente ? [[u, v - 22]] : [])];
    return pts.some(([x, y]) => x >= 260 && x <= 340 && y >= 380 && y <= 420); };
  for (const [k] of vis) { const po = _pose[k], D = ELENCO[k]; if (!po || !po.arms || po.luz || !D) continue;
    const top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178, dv = (po.aceno || 0) + 58 * Math.min(1, po.queixo || 0), cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
    const s0 = poseCartao(k, 300, 400), s1 = poseCartao(k, 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;   // pixels da tela por pixel do cartão
    for (const sd of [-1, 1]) { if (po.frente && sd === (po.frente === 'e' ? -1 : 1) && naBoca(po)) continue; const [u, v] = bracoPos(po.arms, sd).mao, rTop = po.palmas === true || po.palmas === (sd < 0 ? 'e' : 'd') ? 64 * (po.palmasK ?? 1) : (po.concha === true || po.concha === (sd < 0 ? 'e' : 'd')) ? 26 : 19;
      const rn = Math.hypot((u - 300 - (po.nega || 0)) / ax, (v - rTop - cv) / ay), d = (rn - 1) * Math.min(ax, ay) * esc;
      if (d < 0.03 * W) { const tr = po.frente && sd === (po.frente === 'e' ? -1 : 1), id = k + sd, A0 = _barbaT[id], n = tr ? (A0 && Math.abs(_t - A0.t) <= 0.001 ? A0.n : A0 && A0.cena === _cena && Math.abs(_t - A0.t - 1 / 30) < 0.01 ? A0.n + 1 : 1) : 99;   /* o mesmo quadro auditado de novo reaproveita a conta */
        if (tr) _barbaT[id] = { t: _t, cena: _cena, n };   /* [revisão v108] o braço da FRENTE a caminho da boca: ≤ 2 quadros seguidos na borda da barba */
        if (n > 2) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(d / W * 100).toFixed(1)}% do contorno da própria cabeça/barba (< 3%)${tr ? ` por ${n} quadros a caminho da boca` : ''}`); break; } } } }
  // (W13 · regras 66/172/187) toda palavra da fala com 2+ letras está na KEYS_I: palavra sem chave = ERRO
  for (const [a, b, n] of FALA_W) if (n >= 2 && _t >= a && _t <= b && !KEYS_I.some(([s0, e0]) => s0 <= a + 1e-6 && e0 >= b - 1e-6)) res.caixas.push(`PALAVRA da fala em ${a.toFixed(2)}–${b.toFixed(2)} fora da KEYS_I (sem filtro de piscada)`);
  // [2ª revisão v108 · regras 107/12] no plano de COMER nenhuma migalha à vista (da boca pelo peito lia como cuspir ou vomitar pedras)
  if (_come && MIGALHAS.some(m => m.visible)) res.caixas.push('MIGALHAS caindo da boca de quem come (parece cuspir: regras 107/12)');
  // (I10 · regras 46/119) as MOEDAS em EXATAMENTE um dono: moedas 3D no ar e moedas desenhadas na mão de quem paga ou de quem recebe no MESMO quadro = ERRO
  if (MOEDAS3.some(m => m.visible) && ['homem', 'merc'].some(k => cards[k].m.visible && (_pose[k] || {}).moedas)) res.caixas.push('MOEDAS em dois donos no mesmo quadro (no ar e na mão)');
}
// ═════════ [110] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…; lista em historias/110-mulher-cananeia/partes/testes.sh) ═════════
// [revisão v104 · regra 199, de 103] os pixels (na tela) do cabelo, da barba, do véu e do turbante do cartão k: a cor EXATA da peça (± 10 por canal; o contorno de tinta fica de fora)
function pixelsCabelo(k) { const c = cards[k], D = ELENCO[k], q = c.q, cores = [D.cabelo, D.barba, D.capuz, D.turbante].filter(Boolean).map(h => { const x = new THREE.Color(h).getHex(); return [x >> 16 & 255, x >> 8 & 255, x & 255]; });
  if (!cores.length) return []; const u0 = 20, u1 = 580, v0 = 40, v1 = 700, x0 = Math.floor((u0 + 100) * q), y0 = Math.floor(v0 * q), w = Math.ceil((u1 - u0) * q), h = Math.ceil((v1 - v0) * q), img = c.g.getImageData(x0, y0, w, h).data, out = [];
  for (let v = v0; v < v1; v += 4) for (let u = u0; u < u1; u += 4) { const px = Math.min(w - 1, Math.round((u + 100) * q) - x0), py = Math.min(h - 1, Math.round(v * q) - y0), i = (py * w + px) * 4; if (img[i + 3] < 200) continue;
    if (!cores.some(([r, g, b]) => Math.abs(img[i] - r) <= 10 && Math.abs(img[i + 1] - g) <= 10 && Math.abs(img[i + 2] - b) <= 10)) continue;
    const P = doCartao(k, u, v), s = proj(P.x, P.y, P.z); if (s[2] < 1) out.push([(s[0] + 1) / 2 * W, (1 - s[1]) / 2 * H]); }
  return out; }
// [revisão v111] o ponto Pw do vão do portão é VISTO pela câmera? (o primeiro objeto visível no raio, fora os cartões e o céu, é o próprio vão escuro)
const _rcA = new THREE.Raycaster(), _cardSet = new Set();
function arcoVisto(Pw) { if (!_cardSet.size) Object.values(cards).forEach(c => _cardSet.add(c.m)); const o = cam.position, dir = Pw.clone().sub(o), L = dir.length(); _rcA.set(o, dir.normalize()); _rcA.far = L + 0.05;
  for (const h of _rcA.intersectObjects(scene.children, true)) { const m = h.object; if (!m.isMesh || _cardSet.has(m) || m === ceu || (m.material && m.material.transparent)) continue;
    let v = true; for (let p = m; p; p = p.parent) if (!p.visible) { v = false; break; } if (!v) continue;
    return !!(m.material && m.material.color && m.material.color.getHex() === 0x4a3020); }
  return false; }
const _migAnt = {}, _ajH = {};   // por QUADRO (round(t·30)): a altura de cada migalha e o aj de quem ajoelha (a AUDIT roda auditoria() 2× no mesmo t: compara com o quadro f − 1, nunca com o mesmo)
function auditoria110(res, vis) {
  const vk = vis.map(([k]) => k);
  // (V1 · de 106, regras 1/53/57/196 + pedido) AJOELHADA só com a câmera a ≥ 35° E com o MARCADOR (as solas à mostra); SENTADO é proibido (de frente lê em pé)
  for (const k of vk) { const po = _pose[k] || {};
    if ((po.sd || 0) > 0.01) res.caixas.push(`${k} SENTADO (regra 196: de frente lê em pé)`);
    if ((po.aj || 0) > 0.5) { const a = angCam(); if (a < 35) res.caixas.push(`${k} AJOELHADO com a câmera a ${a.toFixed(0)}° (< 35°: regras 1/57)`); if (!po.solas) res.caixas.push(`${k} AJOELHADO sem o marcador (as solas à mostra: regra 53)`); } }
  //   (V1b · regra 2) o AJOELHAR é animado: aj muda no máximo 0,25 por quadro (nada de troca por limiar); antes de _ajoelha.a ela está de pé, depois de _ajoelha.b de joelhos
  if (_ajoelha && cards[_ajoelha.k].m.visible) { const aj = (_pose[_ajoelha.k] || {}).aj || 0, f = Math.round(_t * 30);
    if (_t > _ajoelha.b + 0.05 && aj < 0.99) res.caixas.push(`AJOELHA: ${_ajoelha.k} ainda não está de joelhos depois de ${_ajoelha.b}`);
    const P = _ajH[f - 1]; if (P && P.cena === _cena && Math.abs(aj - P.aj) > 0.25) res.caixas.push(`AJOELHA de ${_ajoelha.k} SALTA ${Math.abs(aj - P.aj).toFixed(2)} num quadro (regra 2)`);
    _ajH[f] = { cena: _cena, aj }; }
  // (V8b · regra 199 · W13p de 103) a MÃO a ≥ 3% da largura do cabelo/barba/véu DESENHADO (os pixels da cor exata da peça, lidos no canvas), em pixels da TELA, para TODOS os cartões
  for (const [k] of vis) { const po = _pose[k], D = ELENCO[k]; if (!po || !po.arms || po.luz || po.frente || !D) continue; const pts = pixelsCabelo(k); if (!pts.length) continue;
    const s0 = poseCartao(k, 300, 400), s1 = poseCartao(k, 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao, Hm = poseCartao(k, u, v), q = proj(Hm.x, Hm.y, Hm.z), hx = (q[0] + 1) / 2 * W, hy = (1 - q[1]) / 2 * H;
      const rH = po.palmas === true || po.palmas === (sd < 0 ? 'e' : 'd') ? 64 * (po.palmasK ?? 1) : (po.concha === true || po.concha === (sd < 0 ? 'e' : 'd')) ? 40 : 19;
      let dm = 1e9; for (const [x, y] of pts) { const dd = (x - hx) ** 2 + (y - hy) ** 2; if (dd < dm) dm = dd; }
      const d = Math.sqrt(dm) - (rH + 8) * esc; if (d < 0.03 * W) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(d / W * 100).toFixed(1)}% do cabelo/barba DESENHADO (< 3%: regra 199)`); break; } } }
  // (V9 · de 106, regras 154/185/195) MÃO ENCOSTADA EM OUTRO CARTÃO: qualquer ponto da mão DESENHADA a menos de 3% da largura do contorno DESENHADO de outro cartão (alfa do canvas)
  { const SP = (Pw) => { const q = proj(Pw.x, Pw.y, Pw.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; }, LIM = 0.03 * W;
    const mapa = o => { const s0 = SP(doCartao(o, 300, 500)), su = SP(doCartao(o, 400, 500)), sv = SP(doCartao(o, 300, 600)), a = [su[0] - s0[0], su[1] - s0[1]], b = [sv[0] - s0[0], sv[1] - s0[1]], det = a[0] * b[1] - a[1] * b[0];
      return { fwd: (u, v) => [s0[0] + a[0] * (u - 300) / 100 + b[0] * (v - 500) / 100, s0[1] + a[1] * (u - 300) / 100 + b[1] * (v - 500) / 100],
        inv: (x, y) => { const dx = x - s0[0], dy = y - s0[1]; return [300 + 100 * (dx * b[1] - dy * b[0]) / det, 500 + 100 * (a[0] * dy - a[1] * dx) / det]; }, pxu: Math.hypot(...a) / 100 }; };
    const dist = (o, M, x, y, R) => { const c = cards[o], q = c.q, [u, v] = M.inv(x, y), ru = R / M.pxu + 2, cx0 = Math.max(0, Math.floor((u - ru + 100) * q)), cy0 = Math.max(0, Math.floor((v - ru) * q)),
        cx1 = Math.min(800 * q, Math.ceil((u + ru + 100) * q)), cy1 = Math.min(1000 * q, Math.ceil((v + ru) * q)); if (cx1 <= cx0 || cy1 <= cy0) return R;
      const st = Math.max(1, Math.floor(q)), d = c.g.getImageData(cx0, cy0, cx1 - cx0, cy1 - cy0).data, wdt = cx1 - cx0; let dIn = R, dOut = R, dentro = false;
      { const iu = Math.floor((u + 100) * q) - cx0, iv = Math.floor(v * q) - cy0; if (iu >= 0 && iv >= 0 && iu < wdt && iv < cy1 - cy0) dentro = d[(iv * wdt + iu) * 4 + 3] > 40; }
      for (let j = 0; j < cy1 - cy0; j += st) for (let i = 0; i < wdt; i += st) { const op = d[(j * wdt + i) * 4 + 3] > 40, [px, py] = M.fwd((cx0 + i) / q - 100, (cy0 + j) / q), e = Math.hypot(px - x, py - y);
        if (op) dIn = Math.min(dIn, e); else dOut = Math.min(dOut, e); }
      return dentro ? -dOut : dIn; };
    for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
      for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao, lado = sd < 0 ? 'e' : 'd', pal = po.palmas === true || po.palmas === lado, con = po.concha === true || po.concha === lado;
        const pts = pal ? [[0, 0], [-19, 0], [19, 0], [0, -64 * (po.palmasK ?? 1)], [-19, -32], [19, -32]] : con ? [[0, 0], [-48, -12], [48, -12], [0, 30], [0, -24], [-24, 14], [24, 14]] : [[0, 0], [-23, 0], [23, 0], [0, -23], [0, 23]];
        const S = pts.map(([du, dv]) => SP(poseCartao(k, u + du, v + dv))); if (S.some(s => s[2] >= 1) || S.every(s => s[0] < 0 || s[0] > W || s[1] < 0 || s[1] > H)) continue;
        const bx = [Math.min(...S.map(s => s[0])), Math.max(...S.map(s => s[0]))], by = [Math.min(...S.map(s => s[1])), Math.max(...S.map(s => s[1]))];
        for (const [o] of vis) { if (o === k || (_pose[o] || {}).luz || _toques.some(([a, b]) => (a === k && b === o) || (a === o && b === k))) continue;
          const M = mapa(o), cs = [[-100, 0], [700, 0], [-100, 1000], [700, 1000]].map(([cu, cv]) => M.fwd(cu, cv));
          if (bx[1] < Math.min(...cs.map(c => c[0])) - LIM || bx[0] > Math.max(...cs.map(c => c[0])) + LIM || by[1] < Math.min(...cs.map(c => c[1])) - LIM || by[0] > Math.max(...cs.map(c => c[1])) + LIM) continue;
          const ds = S.map(s => dist(o, M, s[0], s[1], LIM * 1.5)), frenteO = cam.position.distanceTo(cards[o].m.position) < cam.position.distanceTo(cards[k].m.position);
          if (frenteO && ds.every(x => x <= -LIM)) continue;
          const dmin = Math.min(...ds);
          if (dmin < LIM) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(dmin / W * 100).toFixed(1)}% (${dmin.toFixed(0)} px) do contorno de ${o} (< 3%: encostando nele)`); break; } } } } }
  // (V10 · de 106, regras 6/156) MARGEM DA BORDA: o contorno DESENHADO (alfa do canvas, linhas a cada 20 px) de quem está no _foco ou no _grupo a ≥ 5% da largura
  //   das bordas de LADO, em todo quadro (uma fatia de 4% junto da borda lê como cortado). Fora do quadro inteiro (não desenhado na tela) não conta (isso é a regra 113)
  { const nom = new Set([..._foco, ...(_grupo ? _grupo.ks : [])]);
    for (const k of nom) { const c = cards[k]; if (!c || !c.m.visible) continue; const q = c.q; let x0 = 1e9, x1 = -1e9;
      for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let a = -1, b = -1;
        for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { if (a < 0) a = i; b = i; } if (a < 0) continue;
        for (const ci of [a, b]) { const P = doCartao(k, ci / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] >= 1) continue; const x = (r[0] + 1) / 2, y = (1 - r[1]) / 2; if (y < 0 || y > 1) continue; x0 = Math.min(x0, x); x1 = Math.max(x1, x); } }
      if (x1 < 0 || x0 > 1 || x0 > x1) continue;
      if (x0 < 0.05 || x1 > 0.95) res.caixas.push(`${k} a ${(Math.min(x0, 1 - x1) * 100).toFixed(1)}% (${(Math.min(x0, 1 - x1) * W).toFixed(0)} px) da borda ${x0 < 0.05 ? 'esquerda' : 'direita'} (< 5%: nomeado ou do grupo)`); } }
  // (M2 · pedido + regras 12/107/112) as MIGALHAS caem SÓ DA MESA: cada migalha à vista nasceu na borda do tampo (userData.o na altura da mesa), só DESCE entre dois quadros
  //   seguidos e nunca passa a menos de 6% da largura do rosto de alguém (na tela) nem da boca do cachorrinho enquanto está no ar (nada sai da boca de ninguém)
  for (const m of MIGALHAS) { if (!visivel(m)) continue; const o = m.userData.o, id = MIGALHAS.indexOf(m), A = (_migAnt[Math.round(_t * 30) - 1] || {})[id];
    if (!o || !m.userData.mesa || o.y < MESA_QH - 0.02) { res.caixas.push('MIGALHA que não cai da MESA (nasce em outro lugar: pedido "nenhuma migalha sai da boca")'); break; }
    if (A && m.position.y > A.y + 1e-4) { res.caixas.push(`MIGALHA SOBE (${A.y.toFixed(3)} → ${m.position.y.toFixed(3)}): só cai`); break; }
    const q = proj(m.position.x, m.position.y, m.position.z); let perto = null;
    for (const [k] of vis) { const F = rostoCartao(k), f = proj(F.x, F.y, F.z); if (f[2] < 1 && Math.hypot(q[0] - f[0], (q[1] - f[1]) * H_W) / 2 < 0.06) perto = k; }
    if (perto) { res.caixas.push(`MIGALHA no rosto/boca de ${perto} (regras 12/107)`); break; }
    if (_cao && m.position.y > 0.08) { const b = proj(_cao.boca.x, _cao.boca.y, _cao.boca.z); if (Math.hypot(q[0] - b[0], (q[1] - b[1]) * H_W) / 2 < 0.025) { res.caixas.push('MIGALHA no ar junto da boca do CACHORRINHO (lê como cuspir)'); break; } } }
  { const f = Math.round(_t * 30), cur = _migAnt[f] = {}; for (const m of MIGALHAS) if (visivel(m)) cur[MIGALHAS.indexOf(m)] = { y: m.position.y }; }
  // (V10b · de 105, regra 35) as CONTAS da cura nunca em FILA RETA: ≥ 5 à vista com desvio < 2% da largura da reta entre a primeira e a última
  { const q = _contas.filter(m => m.visible).map(m => proj(m.position.x, m.position.y, m.position.z)).map(p => [(p[0] + 1) / 2 * W, (1 - p[1]) / 2 * H]).sort((a, b) => a[1] - b[1]);
    if (q.length >= 5) { const [a, b] = [q[0], q[q.length - 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, dev = Math.max(...q.map(p => Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / L));
      if (dev < 0.02 * W) res.caixas.push(`CONTAS DA CURA em FILA RETA (desvio ${dev.toFixed(0)} px < 2% da largura: lê como colar/terço)`); } }
  // (M3 · regra 59 + pedido) a METÁFORA dos cachorrinhos só DENTRO da moldura dourada: cachorrinho ou migalha da mesa à vista sem a MOLDURA = ERRO;
  //   o cachorrinho de PERFIL na palavra (regra 186: a direção do focinho a ≥ 50° da direção da câmera) e INTEIRO (o _obj confere a borda)
  if ((CAO.G.visible || MIGALHAS.some(m => visivel(m) && m.userData.mesa)) && !MOLDURA.visible) res.caixas.push('METÁFORA (cachorrinho/migalhas) fora da MOLDURA dourada (regra 59)');
  if (CAO.G.visible) { const f = V3(1, 0, 0).applyQuaternion(CAO.G.quaternion).setY(0).normalize(), c = cam.position.clone().sub(CAO.G.position).setY(0).normalize(), ang = Math.acos(clamp(Math.abs(f.dot(c)), 0, 1)) * 180 / Math.PI;
    if (ang < 50) res.caixas.push(`CACHORRINHO de frente (${ang.toFixed(0)}° < 50°: regra 186, perde a silhueta)`); }
  // (C1 · regra 36 + pedido) o CLAMOR ("gritando", "tem compaixão"): olhos de choque ou de súplica, NUNCA sorriso; braço erguido acima do ombro = festa
  if (_clamor && _t >= _clamor.desde && cards[_clamor.k].m.visible) { const po = _pose[_clamor.k] || {};
    if (FAMILIA(po.e) === 'alegre') res.caixas.push(`CLAMOR de ${_clamor.k} com SORRISO ('${po.e}': regra 36 lê como festa)`);
    for (const sd of [-1, 1]) if (po.arms && bracoPos(po.arms, sd).mao[1] < 455) { res.caixas.push(`CLAMOR de ${_clamor.k} com o braço ERGUIDO acima do ombro (regra 36)`); break; } }
  // (S1 · pedido "e ele… nada, silêncio total") no SILÊNCIO Jesus de boca fechada (nada de fala*) e sereno (nunca bravo nem triste)
  if (_silencio && _t >= _silencio.a && _t <= _silencio.b && cards[_silencio.k].m.visible) { const e = (_pose[_silencio.k] || {}).e || '';
    if (/^fala|talk/.test(e) || _falam.includes(_silencio.k)) res.caixas.push(`SILÊNCIO: ${_silencio.k} falando ('${e}')`);
    if (['raiva', 'triste'].includes(FAMILIA(e))) res.caixas.push(`SILÊNCIO: ${_silencio.k} com cara de ${FAMILIA(e)} ('${e}')`); }
  // (D2 · pedido + regras 58/75) "MANDA ELA EMBORA": o discípulo mostra o caminho de trás com a PALMA PARA CIMA (concha); palma vertical lê como "empurra"/"pare"; nada de mão em cima de ninguém
  if (_despacha && _t >= _despacha.desde && _t <= _despacha.ate && cards[_despacha.k].m.visible) { const po = _pose[_despacha.k] || {};
    if (po.palmas) res.caixas.push(`MANDA EMBORA: ${_despacha.k} com a palma VERTICAL (lê como empurrar/pare)`);
    if (po.concha !== 'e' && po.concha !== true) res.caixas.push(`MANDA EMBORA: ${_despacha.k} sem a palma para cima`); }
  // (J1 · tom) Jesus nunca bravo nem com desprezo ("frase pesada" dita com calma): família raiva/trama = ERRO
  if (cards.jesus.m.visible && ['raiva', 'trama'].includes(FAMILIA((_pose.jesus || {}).e))) res.caixas.push(`JESUS com cara de ${FAMILIA(_pose.jesus.e)} ('${_pose.jesus.e}')`);
  // (F1 · pedido) "GRANDE É A TUA FÉ": depois de 'desde', Jesus sorri (família alegre) com a palma ESQUERDA para cima, estendida para ela (à esquerda)
  if (_fe && _t >= _fe.desde && cards[_fe.k].m.visible) { const po = _pose[_fe.k] || {};
    if (FAMILIA(po.e) !== 'alegre' && po.e !== 'calmo' && po.e !== 'falaCalmo') res.caixas.push(`FÉ: ${_fe.k} sem sorriso ('${po.e}')`);   // [revisão v111] o sorriso FIRME e humilde (calmo/falaCalmo), nunca a gargalhada aberta
    if (po.concha !== 'e' && po.concha !== true) res.caixas.push(`FÉ: ${_fe.k} sem a palma para cima para ela`); }
  // (C3 · pedido "luz suave e sorriso") a FILHA curada: depois de _curada.desde o desenho dela no catre SORRI e o brilho ATRÁS do peito existe; antes da cura, nunca sorri
  if (_cama && CAMA2D.m.visible && _cena.startsWith('20')) { const e = _cama.p.e;
    if (_curada && _t >= _curada.desde && FAMILIA(e) !== 'alegre') res.caixas.push(`CURADA: a filha sem sorriso ('${e}')`);
    if (_t < 55.84 && FAMILIA(e) === 'alegre') res.caixas.push('a filha SORRI antes da cura');
    if (_curada && _t >= _curada.desde && !_brilhoCama) res.caixas.push('CURADA: sem o brilho suave atrás do peito'); }
  // (C4 · pedido "sem nada assustador") a filha acamada: nada de olhos em X ('tired'), choque, medo ou choro no catre
  if (_cama && CAMA2D.m.visible && ['tired', 'choque', 'medo', 'panico', 'chora', 'grita', 'falaChoque', 'falaMedo'].includes(_cama.p.e)) res.caixas.push(`FILHA com expressão ASSUSTADORA no catre ('${_cama.p.e}')`);
  // (A1 · revisão v111 · regra 109) o ARCO ESCURO do portão da muralha (o vão de 2,0 × 2,3 m com o semicírculo em cima) nunca atrás da CABEÇA de ninguém:
  //   lê como capuz/cabelo. Amostra o vão em pontos de 10 cm e mede a distância, na tela, até o disco da cabeça desenhada (rosto ↔ topo) + 1% da largura
  //   (só conta o ponto do vão que a câmera VÊ: um raio da câmera até ele não bate antes em parede, casa ou muro — os cartões não contam)
  if (_fora) for (const [gx, gz] of ARCOS_H) { const pts = [];
    for (let x = -1.0; x <= 1.0001; x += 0.1) for (let y = 0.1; y <= 3.3; y += 0.1) { if (y > 2.3 && x * x + (y - 2.3) ** 2 > 1.0) continue; const q = proj(gx + x, y, gz); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) pts.push([(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, V3(gx + x, y, gz - 0.02)]); }
    if (!pts.length) continue;
    for (const [k] of vis) { if (!cards[k].m.visible) continue; const F = rostoCartao(k), T = topoCartao(k), f = proj(F.x, F.y, F.z), tq = proj(T.x, T.y, T.z); if (f[2] > 1) continue;
      const fx = (f[0] + 1) / 2 * W, fy = (1 - f[1]) / 2 * H, r = Math.hypot(fx - (tq[0] + 1) / 2 * W, fy - (1 - tq[1]) / 2 * H);
      let dm = 1e9; for (const [x, y, Pw] of pts) { const d = Math.hypot(x - fx, y - fy); if (d >= dm || d > r + 0.03 * W) continue; if (arcoVisto(Pw)) dm = d; }
      if (dm < r + 0.01 * W) { res.caixas.push(`ARCO escuro do portão atrás da cabeça de ${k} (regra 109: lê como capuz; a ${((dm - r) / W * 100).toFixed(1)}% do contorno)`); break; } } }
}
const H_W = H / W;
if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 43.721) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }   // [176] "pecou" sem proteção   // um buraco como o reprovado no v102 (uma palavra-chave sem proteção)

// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/110-mulher-cananeia/partes/testes.sh): os gerais herdados de 107/106/105/103, os de 107 (adaptados
//   a estes planos, alguns com o estado forçado: a regra continua viva mesmo sem fonte, moeda ou cesto nesta história) e os novos [110]
// ═════════ [113] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…; lista em historias/113-romanos9/partes/testes.sh) ═════════
const _arcoAnt = {}, _rcI = new THREE.Raycaster();
let _topoSem = null; const _maoAnt113 = {}, _bracoAnt113 = {}, _penaAnt113 = {}, _viraAnt164 = {};   // a luminância do topo do quadro no passe SEM brilho (o AUDIT renderiza duas vezes: regra 42)
// o ponto P é VISTO? (nenhuma malha visível e opaca do cenário entre a câmera e ele; os cartões, o céu, o arco-íris e o que é transparente não contam)
function arcoIrisVisto(P) { if (!_cardSet.size) Object.values(cards).forEach(c => _cardSet.add(c.m)); const o = cam.position, dir = P.clone().sub(o), L = dir.length(); _rcI.set(o, dir.normalize()); _rcI.far = L - 0.5;
  for (const h of _rcI.intersectObjects(scene.children, true)) { const m = h.object; if (!m.isMesh || _cardSet.has(m) || m === ceu || m.parent === ARCO || (m.material && (m.material.transparent || m.material.side === THREE.BackSide))) continue;
    let v = true; for (let p = m; p; p = p.parent) if (!p.visible) { v = false; break; } if (v) return false; }
  return true; }
// [revisão 3 · regra 188] o ponto P é VISTO no desenho? dentro do quadro e sem nenhuma malha visível e opaca do cenário entre a câmera e ele (os cartões, o céu,
//   o que é transparente e as malhas de 'excl' não contam). Mede o DESENHO projetado, não a posição declarada
function vistoAte(P, excl) { if (!_cardSet.size) Object.values(cards).forEach(c => _cardSet.add(c.m)); const q = proj(P.x, P.y, P.z); if (!(q[2] < 1) || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) return false;
  const o = cam.position, dir = P.clone().sub(o), L = dir.length(); _rcI.set(o, dir.normalize()); _rcI.far = L - 0.004;
  for (const h of _rcI.intersectObjects(scene.children, true)) { const m = h.object; if (!m.isMesh || _cardSet.has(m) || m === ceu || (excl && excl(m)) || (m.material && (m.material.transparent || m.material.side === THREE.BackSide))) continue;
    let v = true; for (let p = m; p; p = p.parent) if (!p.visible) { v = false; break; } if (v) return false; }
  return true; }
const _dePena = m => { for (let p = m; p; p = p.parent) if (p === PENA) return true; return m === TINT_M; };
// a fração da PENA à vista no quadro (6 pontos da haste e da pluma)
function penaVista() { if (!visivel(PENA)) return 0; const pts = [0.07, 0.1, 0.13, 0.16, 0.19].map(y => PENA.localToWorld(V3(0, y, 0))).concat([PENA.localToWorld(V3(0.008, 0.17, 0))]);
  return pts.filter(P => vistoAte(P, _dePena)).length / pts.length; }
// (R23) a distância na TELA (fração da largura) da PONTA da pena ao contorno projetado da FOLHA (0 = dentro dela)
function penaFolhaD() { const SP = P => { const r = proj(P.x, P.y, P.z); return [(r[0] + 1) / 2 * W, (1 - r[1]) / 2 * H]; }, q = SP(PENA.getWorldPosition(V3(0, 0, 0))), cs = [[-0.15, -0.12], [0.15, -0.12], [0.15, 0.12], [-0.15, 0.12]].map(([x, z]) => SP(PRANCHA.localToWorld(V3(x, 0.014, z))));
  let dentro = true, dmin = 1e9; for (let i = 0; i < 4; i++) { const A = cs[i], B = cs[(i + 1) % 4], C = cs[(i + 2) % 4], cr = (B[0] - A[0]) * (q[1] - A[1]) - (B[1] - A[1]) * (q[0] - A[0]), s2 = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]); if (cr * s2 < 0) dentro = false;
    const L2 = (B[0] - A[0]) ** 2 + (B[1] - A[1]) ** 2, u = Math.max(0, Math.min(1, ((q[0] - A[0]) * (B[0] - A[0]) + (q[1] - A[1]) * (B[1] - A[1])) / L2)); dmin = Math.min(dmin, Math.hypot(q[0] - A[0] - u * (B[0] - A[0]), q[1] - A[1] - u * (B[1] - A[1]))); }
  return dentro ? 0 : dmin / W; }
// a fração da BOCA do TINTEIRO à vista (8 pontos da borda de cima)
function tinteiroVisto() { if (!TINT_M || !visivel(TINT_M)) return 0; const pts = []; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; pts.push(TINT_M.localToWorld(V3(0.04 * Math.cos(a), 0.045, 0.04 * Math.sin(a)))); }
  return pts.filter(P => vistoAte(P, _dePena)).length / pts.length; }
// a fração do ANTEBRAÇO (cotovelo → punho, 9 pontos) de k, lado sd, à vista (o desenho do cartão coberto por um objeto do cenário: a prancha, o tampo)
function antebracoVisto(k, sd) { const po = _pose[k]; if (!po || !po.arms) return 1; const b = bracoPos(po.arms, sd), pts = [];
  for (let i = 0; i <= 8; i++) pts.push(poseCartao(k, lerp(b.cot[0], b.mao[0], i / 9), lerp(b.cot[1], b.mao[1], i / 9)));
  return pts.filter(P => vistoAte(P, _dePena)).length / pts.length; }
const dTela = (A, Bp) => { const a = proj(A.x, A.y, A.z), b = proj(Bp.x, Bp.y, Bp.z); return Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2; };   // (de 108) distância na tela, em fração da largura
const lumTopo = () => { const c = topoQuadro(); return 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]; };
// [164 r1] o quanto o ROSTO de k sobe na tela (fração da altura da cabeça desenhada), refazendo as contas do toon2: o centro do rosto em (300, 275 − 26·ergue),
//   o queixo desce 58·queixo e a cabeça gira p.cabeca graus em volta do pescoço (300, 430)
function rostoErguido(k) { const po = _pose[k] || {}, er = po.ergue || 0, q = Math.min(1, po.queixo || 0), a = (po.cabeca || 0) * Math.PI / 180;
  const SP = P => { const r = proj(P.x, P.y, P.z); return [(r[0] + 1) / 2 * W, (1 - r[1]) / 2 * H]; }, dx = 0, dy = 275 - 26 * er - 430;
  const x = 300 + dx * Math.cos(a) - dy * Math.sin(a), y = 430 + dx * Math.sin(a) + dy * Math.cos(a) + 58 * q;
  const A = SP(poseCartao(k, 300, 275)), B = SP(poseCartao(k, x, y)), T = SP(poseCartao(k, 300, 135)), Bo = SP(poseCartao(k, 300, 415));
  return (A[1] - B[1]) / Math.abs(Bo[1] - T[1]); }
// [164 r1] o cartão mais perto da mão DIREITA de k na tela (fora o próprio k) e a distância da mão ao corpo dele (fração da largura)
function palmaDestino(k) { const SP = P => { const r = proj(P.x, P.y, P.z); return [(r[0] + 1) / 2 * W, (1 - r[1]) / 2 * H]; }, [mu, mv] = bracoPos(_pose[k].arms, 1).mao;
  const ms = [[0, 0], [-48, -12], [48, -12], [0, 30]].map(([du, dv]) => SP(poseCartao(k, mu + du, mv + dv))); let best = { k: null, d: 1e9 };   // a CONCHA desenhada (o centro e as pontas: as de toon2)
  for (const c of Object.keys(cards)) { if (c === k || !visivel(cards[c].m)) continue; const ps = [[170, 430], [430, 430], [170, 980], [430, 980]].map(([u, v]) => SP(poseCartao(c, u, v)));
    if (_pose[c] && _pose[c].arms) for (const sd of [-1, 1]) { const [u, v] = bracoPos(_pose[c].arms, sd).mao; for (const [du, dv] of [[-28, -28], [28, 28]]) ps.push(SP(poseCartao(c, u + du, v + dv))); }   // e as mãos dele (raio 19 + contorno)
    const x0 = Math.min(...ps.map(p => p[0])), x1 = Math.max(...ps.map(p => p[0])), y0 = Math.min(...ps.map(p => p[1])), y1 = Math.max(...ps.map(p => p[1]));
    const d = Math.min(...ms.map(m => Math.hypot(Math.max(x0 - m[0], 0, m[0] - x1), Math.max(y0 - m[1], 0, m[1] - y1)))) / W; if (d < best.d) best = { k: c, d }; }
  return best; }
// [164 r1] a luminância média de uma caixa de 9 × 9 px em volta do ponto de tela (x, y a partir do alto)
let _luzSem = null;
function lumCaixa(p) { const gl = R.getContext(), x = Math.max(0, Math.min(W - 9, Math.round(p[0]) - 4)), y = Math.max(0, Math.min(H - 9, Math.round(p[1]) - 4)), b = new Uint8Array(9 * 9 * 4);
  gl.readPixels(x, H - y - 9, 9, 9, gl.RGBA, gl.UNSIGNED_BYTE, b); let s = 0; for (let i = 0; i < b.length; i += 4) s += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; return s / 81; }
function auditoria164(res, vis) {
  const vk = vis.map(([k]) => k), SP = P => { const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; };
  const cabecas = vk.map(k => [k, cabecaTela(k)]).filter(([, c]) => c && c.q[2] < 1);
  // (R1 · [164]) nenhum ARCO-ÍRIS nesta história (o recurso da 113 fica desligado: aceso em qualquer quadro = ERRO)
  if (ARCO.visible) res.caixas.push('ARCO-ÍRIS fora do plano (não há aliança nesta história)');
  // (R3 · regras 16/93) a PENA de Paulo: NA mão (a ponta a ≤ 4% da largura da mão) ou EM PÉ no tinteiro, nunca solta no ar
  if (visivel(PENA)) { if (_pena === 'mao') { const P = PENA.localToWorld(V3(0, 0.06, 0)); if (dTela(maoW('paulo', 1), P) > 0.04) res.caixas.push(`PENA fora da mão de paulo (${(dTela(maoW('paulo', 1), P) * 100).toFixed(1)}%)`); }
    else { const P = PENA.getWorldPosition(V3(0, 0, 0)); if (Math.hypot(P.x - TINT.x, P.z - TINT.z) > 0.03 || Math.abs(P.y - ESCR_H - 0.03) > 0.02) res.caixas.push(`PENA solta no ar (fora do tinteiro: ${P.y.toFixed(2)} m)`); } }
  // (R4 · [164 r1] regras 28/87) a GLÓRIA de 113 (os feixes de canto e a faixa dourada-branca no alto) NÃO é mais usada: lia como SOL fora do quadro num dia azul.
  //   Acesa em qualquer quadro = ERRO (a luz do Pai é a COLUNA atrás de quem recebe, nos planos abertos, e o CONTRALUZ, nos closes)
  if (_gloria || GLORIA_M.visible || RAIOS.some(m => m.visible)) res.caixas.push('GLÓRIA de feixes/faixa no alto acesa (lê como sol fora do quadro: regra 87; use a coluna ou o contraluz)');
  // (R6 · regras 28/107) as ESTRELAS: cada uma com raio ≤ 2% da largura (pontinho, nunca orbe/bolha) e o CÉU do plano das estrelas ESCURO (o alto do céu com luminância ≤ 110)
  if (_ceuEstrelas) { const c = skyMat.uniforms.top.value, l = 255 * (0.299 * c.r + 0.587 * c.g + 0.114 * c.b); if (l > 110) res.caixas.push(`ESTRELAS em céu CLARO (o alto do céu com luminância ${l.toFixed(0)} > 110: lê como bolhas/neve)`);
    for (const m of ESTR113) { if (!m.visible) continue; const d = cam.position.distanceTo(m.position), wM = 2 * d * Math.tan(cam.fov * Math.PI / 360) * W / H, r = m.scale.x / 2 / wM;
      if (r > 0.02) { res.caixas.push(`ESTRELA grande demais (raio ${(r * 100).toFixed(1)}% da largura > 2%)`); break; } } }
  for (const m of [...POOLS.b, ...POOLS.q]) if (_ceuEstrelas && m.visible && m.material.opacity > 0.05 && m.position.distanceTo(cam.position) > 40) { res.caixas.push('ESTRELA com HALO (disco de brilho em volta)'); break; }
  // (R7 · regra 109) as JUNTAS VERTICAIS da muralha (faixas): nenhuma a menos de 2% da largura do TOPO de uma cabeça cujo topo esteja na altura da muralha
  if (_juntasMuro.length) for (const [k, c] of cabecas) { const yT = c.px[1] - c.ay, xs = _juntasMuro.map(x => SP(V3(x, 2.0, MURO_FRENTE))), yA = SP(V3(c.q[0], MURO_TOPO, MURO_FRENTE));
    const top = SP(V3(MURO_H[0], MURO_TOPO, MURO_FRENTE))[1], bas = SP(V3(MURO_H[0], 0, MURO_FRENTE))[1];
    if (yT < top || yT > bas) continue;
    const s = xs.find(([x, , z]) => z < 1 && Math.abs(x - c.px[0]) < 0.02 * W + c.ax * 0.3); if (s) { res.caixas.push(`FAIXA vertical da muralha a menos de 2% do topo da cabeça de ${k} (fio de marionete: regra 109)`); break; } }
  // (R8 · regra 139) as AMEIAS (a faixa de 4,2 a 4,75 m da muralha): nada a menos de 3% da ALTURA do topo de uma cabeça (ameias + cabeça = coroa)
  if (_fora && cards && MURO_M.some(m => visivel(m))) for (const [k, c] of cabecas) { const T = topoCartao(k), q = SP(V3(T.x, T.y, T.z)), d = cam.position.distanceTo(T);
    const dir = V3(T.x, T.y, T.z).sub(cam.position), kz = (MURO_FRENTE - cam.position.z) / dir.z; if (!(kz > 1)) continue;
    const Xm = cam.position.x + dir.x * kz; if (Math.abs(Xm - MURO_H[0]) > MURO_L / 2) continue;
    const yB = SP(V3(Xm, MURO_TOPO, MURO_FRENTE))[1], yC = SP(V3(Xm, AMEIA_TOPO, MURO_FRENTE))[1], yT = c.px[1] - c.ay;
    const dist = yT >= yC && yT <= yB ? 0 : Math.min(Math.abs(yT - yB), Math.abs(yT - yC));
    if (dist < 0.03 * H) { res.caixas.push(`AMEIAS da muralha a ${(dist / H * 100).toFixed(1)}% do topo da cabeça de ${k} (< 3%: vira coroa, regra 139)`); break; } }
  // ——— [revisão 2] ———
  // (R11 · regra 71, de 127) PUPILAS NO ALTO do olho (cima > 0,3): com o olho aberto lê como REVIRAR os olhos; olhar para o alto = a cabeça erguida (ergue)
  for (const k of vk) { const po = _pose[k]; if (po && (po.cima || 0) > 0.3) res.caixas.push(`PUPILAS NO ALTO do olho de ${k} (cima ${po.cima.toFixed(2)} > 0,3: revirar os olhos, regra 71)`); }
  // (R12 · regra 2, de 127) nenhuma MÃO desenhada SALTA: de um quadro para o seguinte do MESMO plano, cada mão anda no máximo 5% da largura na tela
  // (R13 · regra 2) nenhum BRAÇO SOME (ou aparece) de um quadro para o outro dentro do plano (o semBraco do abraço trocava num quadro)
  { const f = Math.round(_t * 30);
    for (const k of vk) { const po = _pose[k]; if (!po || !po.arms) continue;
      const sb = String(po.semBraco || ''), B = _bracoAnt113[k + '|' + (f - 1)]; _bracoAnt113[k + '|' + f] = { cena: _cena, sb };
      if (B && B.cena === _cena && B.sb !== sb) res.caixas.push(`BRAÇO de ${k} SOME/APARECE num quadro ('${B.sb}' → '${sb}': regra 2)`);
      for (const sd of [-1, 1]) { const q = SP(poseCartao(k, ...bracoPos(po.arms, sd).mao)), id = k + '|' + sd, A = _maoAnt113[id + '|' + (f - 1)]; _maoAnt113[id + '|' + f] = { cena: _cena, q };
        if (A && A.cena === _cena) { const d = Math.hypot(q[0] - A.q[0], q[1] - A.q[1]) / W; if (d > 0.05) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} SALTA ${(d * 100).toFixed(1)}% da largura num quadro (> 5%: regra 2)`); break; } } } } }
  // (K8 · regras 2/191 · [164 r2]) a TROCA FRENTE↔PERFIL nunca é seca: entre dois quadros seguidos do mesmo plano em que a cabeça de k troca de frente para perfil
  //   (ou volta), (a) a cabeça está ESTREITA nos dois quadros (p.estreita ≥ 0,8: largura ≤ 66%), (b) no quadro de frente o rosto já GIROU (p.gira ≥ 0,9) e,
  //   na ida para o perfil, (c) a virada durou ≥ 9 quadros (0,3 s): os 9 quadros de frente antes da troca já tinham p.gira > 0,05
  { const f = Math.round(_t * 30);
    for (const k of vk) { const po = _pose[k]; if (!po) continue;
      const cur = { cena: _cena, pf: po.perfil ? 1 : 0, ps: po.perfil ? Math.sign(po.perfil) : 0, es: po.estreita || 0, gi: po.gira || 0 };   /* [v181 r3 · c10] ps: o lado do perfil */ _viraAnt164[k + '|' + f] = cur;
      const A = _viraAnt164[k + '|' + (f - 1)]; if (!A || A.cena !== _cena || A.pf === cur.pf) continue;
      const fr = A.pf ? cur : A, es = Math.min(A.es, cur.es), sP = (A.pf ? A.ps : cur.ps) || 1, gd = fr.gi * sP;   /* [v181 r3 · c10] o giro medido NO SENTIDO do perfil (para a esquerda: gira < 0) */
      if (es < 0.8) { res.caixas.push(`VIRA DE PERFIL SECO: a cabeça de ${k} troca ${A.pf ? 'perfil→frente' : 'frente→perfil'} num quadro sem estreitar (estreita ${es.toFixed(2)} < 0,80: regra 2)`); continue; }
      if (gd < 0.9) { res.caixas.push(`VIRA DE PERFIL SECO: ${k} troca para o perfil com o rosto de frente ainda sem girar (gira ${gd.toFixed(2)} no sentido do perfil < 0,90: regra 2)`); continue; }
      if (!A.pf) { let n = 0; for (let i = 1; i <= 9; i++) { const B = _viraAnt164[k + '|' + (f - i)]; if (B && B.cena === _cena && !B.pf && B.gi * sP > 0.05) n++; else break; }
        if (n < 9) res.caixas.push(`VIRA DE PERFIL CURTA: a virada de ${k} durou ${n} quadros antes da troca (< 9 = 0,3 s: regra 2)`); } } }
  // (R14 · regra 53) nenhum BRAÇO ou MÃO DENTRO de um objeto sólido (a escrivaninha, a mesinha, a pedra das tábuas): pontos do braço desenhado (no plano do cartão)
  //   dentro da caixa do móvel e abaixo do tampo (2 cm de folga)
  { const caixas = [];
    if (cards.paulo && visivel(cards.paulo.m)) caixas.push(['a escrivaninha', ESCR.x - 0.33, ESCR.x + 0.33, ESCR_H - 0.02, ESCR.z - 0.23, ESCR.z + 0.23]);
    if (MESA_LG.visible) caixas.push(['a mesinha', MESA_L.x - 0.4, MESA_L.x + 0.4, MESA_LH - 0.02, MESA_L.z - 0.25, MESA_L.z + 0.25]);
    if (PEDRA_T.visible) { const b = new THREE.Box3().setFromObject(PEDRA_T); caixas.push(['a pedra', b.min.x, b.max.x, b.max.y - 0.02, b.min.z, b.max.z]); }
    for (const k of vk) { const po = _pose[k]; if (!po || !po.arms) continue; let ach = null;
      for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd); for (let i = 0; i <= 8 && !ach; i++) { const a = i / 8, [u, v] = i <= 4 ? [lerp(b.sh[0], b.cot[0], a * 2), lerp(b.sh[1], b.cot[1], a * 2)] : [lerp(b.cot[0], b.mao[0], a * 2 - 1), lerp(b.cot[1], b.mao[1], a * 2 - 1)], P = poseCartao(k, u, v);
        for (const [nome, x0, x1, yT, z0, z1] of caixas) if (P.x > x0 && P.x < x1 && P.y < yT && P.y > 0 && P.z > z0 && P.z < z1) { ach = `${sd < 0 ? 'BRAÇO esquerdo' : 'BRAÇO direito'} de ${k} DENTRO d${nome.slice(0, 1) === 'a' ? nome : 'e ' + nome} (atravessa o objeto: regra 53)`; break; } } }
      if (ach) res.caixas.push(ach); } }
  // ——— [revisão 3] ———
  // (R17 · regras 16/188) a PENA medida no DESENHO: de um quadro para o seguinte do MESMO plano ela nunca SOME da tela (≥ 50% dos pontos à vista → < 50%): um quadro basta
  //   (a pena que vira 'tinteiro' fora do quadro ou atrás da prancha era um teletransporte, v114 r3)
  { const f = Math.round(_t * 30), v = penaVista(), A = _penaAnt113[f - 1]; _penaAnt113[f] = { cena: _cena, v };
    if (A && A.cena === _cena && A.v >= 0.5 && v < 0.5) res.caixas.push(`PENA SOME da tela num quadro (${(A.v * 100).toFixed(0)}% → ${(v * 100).toFixed(0)}% à vista: regras 16/188)`);
  // (R18 · regra 188) a pena 'no tinteiro' à vista exige o TINTEIRO à vista (≥ 50% da boca dele no quadro e sem nada na frente): senão ela está em pé no nada
    if (_pena === 'tinteiro' && v >= 0.5 && tinteiroVisto() < 0.5) res.caixas.push(`TINTEIRO escondido: a pena está 'no tinteiro' mas só ${(tinteiroVisto() * 100).toFixed(0)}% da boca dele aparece (< 50%: regra 188)`); }
  // (R19 · regras 55/188) o ANTEBRAÇO de quem está no _foco nunca fica mais da METADE escondido por um objeto do cenário (a prancha, o tampo, as tábuas):
  //   antebraço coberto vira um espinho ou uma cunha (v114 r3, 8,90–8,97 s)
  for (const k of _foco) { if (!cards[k] || !visivel(cards[k].m) || !_pose[k] || !_pose[k].arms) continue;
    for (const sd of [-1, 1]) { const fr = antebracoVisto(k, sd);
      if (fr < 0.5) { res.caixas.push(`ANTEBRAÇO ${sd < 0 ? 'esquerdo' : 'direito'} de ${k} COBERTO pelo cenário (${(fr * 100).toFixed(0)}% à vista < 50%: vira espinho ou mão sem braço, regras 55/188)`); break; } } }
  // (R20 · regra 61) a COLUNA de luz acesa (≥ 0,5) num plano da luz cai SOBRE alguém do _foco: o eixo, na tela, dentro da meia-largura (0,45 m) do cartão de um deles.
  //   Exceção escrita: o "separado" do 08 DEPOIS do passo (a luz fica, ele saiu: R2 confere isso)
  for (const C of CILS) { if (!C.G.visible || C.o < 0.5 || (_separa && _t >= _separa.antes)) continue; let ok = false, melhor = 1e9;
    for (const k of _foco) { const m = cards[k] && cards[k].m; if (!m || !visivel(m)) continue; const a = yawDe(m), y = m.position.y + 0.9, cx = proj(m.position.x, y, m.position.z)[0],
      hw = Math.abs(proj(m.position.x + 0.45 * m.scale.x * Math.cos(a), y, m.position.z - 0.45 * m.scale.x * Math.sin(a))[0] - cx), lx = proj(C.G.position.x, y, C.G.position.z)[0];
      melhor = Math.min(melhor, Math.abs(lx - cx) / hw); if (Math.abs(lx - cx) <= hw) ok = true; }
    // [176] quem RECEBE a luz pode ser o OBJETO do verbo, declarado em _luzAlvo ("quando tu desce, os montes tremem": a luz desce SOBRE o monte, sem ninguém perto, K18):
    //   a mesma conta, com a meia-largura do alvo (o raio do monte na altura em que a luz pousa) no lugar da do cartão
    if (_luzAlvo && C === _luzAlvo.C) { const A = _luzAlvo, cx = proj(A.x, A.y, A.z)[0], rr = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), hw = Math.abs(proj(A.x + rr.x * A.r, A.y, A.z + rr.z * A.r)[0] - cx), lx = proj(C.G.position.x, A.y, C.G.position.z)[0];
      melhor = Math.min(melhor, Math.abs(lx - cx) / hw); if (Math.abs(lx - cx) <= hw + 1e-12) ok = true; }
    if (!ok) res.caixas.push(`LUZ SEM NINGUÉM: a coluna acesa não cai sobre ninguém do _foco (eixo a ${melhor < 1e8 ? melhor.toFixed(2) : '∞'} meias-larguras: regra 61)`); }
  // (R23 · regras 16/93 · revisão 4) ESCREVER: durante a escrita a PONTA da pena encosta na FOLHA, medida na tela: o ponto projetado da ponta fica dentro do contorno projetado
  //   da folha ou a no máximo 2,5% da largura dele (regra 93); pena no ar, longe da folha, lê como "segura/mostra uma pena"
  if (_escrevendo && visivel(PENA) && _pena === 'mao') { const d = penaFolhaD(); if (d > 0.025) res.caixas.push(`ESCREVER: a ponta da pena a ${(d * 100).toFixed(1)}% da FOLHA (> 2,5%: pena no ar, regras 16/93)`); }
  // ═════════ [164] as regras próprias desta história (cada uma com um caso que PRECISA falhar e um no LIMITE EXATO que não pode acusar: partes/testes.sh) ═════════
  // (K1 · conteúdo) "O MUNDO NÃO RECONHECE": quem é "de fora" (_deFora.fora) nunca é o de pele mais escura do quadro: a menor luminância de pele entre os de fora visíveis
  //   tem de ser ≥ a menor entre os de dentro visíveis (empate passa). E quem é de fora nunca tem cara de RAIVA (perplexo/neutro: não entender não é ser mau)
  if (_deFora) { const lp = k => { const c = new THREE.Color(ELENCO[k].pele); c.convertLinearToSRGB(); return 255 * (0.299 * c.r + 0.587 * c.g + 0.114 * c.b); };
    const vf = _deFora.fora.filter(k => cards[k] && visivel(cards[k].m)), vd = _deFora.dentro.filter(k => cards[k] && visivel(cards[k].m));
    if (vf.length && vd.length) { const mf = Math.min(...vf.map(lp)), md = Math.min(...vd.map(lp)), kf = vf.find(k => lp(k) === mf);
      if (mf < md) res.caixas.push(`PELE: o mais escuro do quadro é "de fora" (${kf}, luminância ${mf.toFixed(2)} < ${md.toFixed(2)} da comunidade): ninguém é marcado como "o mundo" pela pele (K1)`); }
    for (const k of vf) if (FAMILIA((_pose[k] || {}).e) === 'raiva') { res.caixas.push(`DE FORA BRAVO: ${k} com cara de raiva ('${_pose[k].e}': não entender não é ser mau, K1)`); break; } }
  // (K3 · regras 32/98) "VAI SE PURIFICANDO": de _agua164.a a _agua164.b o FIO d'água termina NA CONCHA de quem lava (a ponta do fio, na tela, a ≤ 2,5% da largura
  //   da mão direita desenhada) e a água TRANSBORDA (gotas descendo da mão). Fio que cai na pia ou ao lado da mão = a água não chega
  if (_agua164 && _t >= _agua164.a && _t <= _agua164.b && cards[_agua164.k].m.visible) { const k = _agua164.k;
    if (!_jato || _jato.naPia) res.caixas.push(`PURIFICA: na palavra a água cai na PIA, não na mão de ${k} (K3)`);
    else { const d = dTela(_jato.P, maoW(k, 1)); if (d > 0.025) res.caixas.push(`PURIFICA: o fio termina a ${(d * 100).toFixed(2)}% da mão de ${k} (> 2,5%: a água não chega na concha, K3)`);
      if (!_gotasMao.length) res.caixas.push(`PURIFICA: a água não transborda da concha de ${k} (K3)`); } }
  // (K4 · regras 16/27/93) "QUEM SEGURA ESSA ESPERANÇA": a LAMPARINA acesa nas mãos de _lampa164.k: (a) cada mão a ≤ 2,5% da largura do contorno projetado dela;
  //   (b) da base à ponta da chama com ≥ 10% da altura do quadro (objeto que decide o plano, regra 27)
  if (_lampa164 && visivel(LAMPA_H) && _pose[_lampa164.k] && _pose[_lampa164.k].arms) { const k = _lampa164.k; LAMPA_H.updateMatrixWorld(true);
    const bb = new THREE.Box3().setFromObject(LAMPA_H), pts = []; for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) pts.push(SP(V3(x, y, z)));
    const x0 = Math.min(...pts.map(p => p[0])), x1 = Math.max(...pts.map(p => p[0])), y0 = Math.min(...pts.map(p => p[1])), y1 = Math.max(...pts.map(p => p[1]));
    for (const sd of [-1, 1]) { const m = SP(poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)), d = Math.hypot(Math.max(x0 - m[0], 0, m[0] - x1), Math.max(y0 - m[1], 0, m[1] - y1)) / W;
      if (d > 0.025) { res.caixas.push(`LAMPARINA: a mão ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(d * 100).toFixed(2)}% dela (> 2,5%: não está segurando, K4)`); break; } }
    const hb = SP(V3((bb.min.x + bb.max.x) / 2, bb.min.y, (bb.min.z + bb.max.z) / 2)), Ft = CHAMA_H.localToWorld(V3(0, 0.05, 0)), ht = SP(Ft), h = Math.abs(hb[1] - ht[1]) / H;
    if (h < 0.10) res.caixas.push(`LAMPARINA pequena: da base à chama ${(h * 100).toFixed(2)}% da altura (< 10%: regra 27, K4)`); }
  // (K5 · regras 71/131 · [164 r1]) "VER COMO ELE É" / "CHAMADO FILHO": de _olhaLuz.a a _olhaLuz.b o ROSTO de quem vê está ERGUIDO para a luz do alto, MEDIDO NO DESENHO:
  //   o centro do rosto (como o toon2 o desenha: ergue, cabeca, queixo) sobe na tela pelo menos _olhaLuz.min da altura da cabeça desenhada (o r1 passava só no dado:
  //   ergue 1 = 26 px, 10% da cabeça, não se via); e a LUZ está acesa nele (uma coluna ≥ 0,5 ou o contraluz ≥ 0,5 atrás dele)
  if (_olhaLuz && _t >= _olhaLuz.a && _t <= _olhaLuz.b && cards[_olhaLuz.k].m.visible) { const k = _olhaLuz.k, fr = rostoErguido(k);
    const luz = CILS.some(C => C.G.visible && C.o >= 0.5) || (_contra164 && _contra164.k >= 0.5 && _contra164.quem.includes(k));
    if (fr < _olhaLuz.min) res.caixas.push(`OLHA A LUZ: o rosto de ${k} sobe só ${(fr * 100).toFixed(2)}% da cabeça no desenho (< ${(_olhaLuz.min * 100).toFixed(0)}%: K5)`);
    if (!luz) res.caixas.push(`OLHA A LUZ: ${k} olha para o alto SEM luz acesa nele (K5)`); }
  // (K6 · regras 58/131 · [164 r1]) "O MUNDO NÃO RECONHECE": a PALMA oferecida (_palma164.k, mão direita) chega em quem é "de fora": na tela, de todos os outros cartões
  //   visíveis o MAIS PERTO da mão é um de _deFora.fora (ninguém no caminho nem como destinatário aparente) e a CONCHA desenhada (centro e pontas) fica a ≤ 5% da largura do corpo dele
  //   (o corpo = a caixa projetada do tronco, u 170 a 430, v 430 a 980, somada às duas mãos dele com o contorno). Encostar (< 3% do contorno) a regra geral já barra
  if (_palma164 && _t >= _palma164.a && _t <= _palma164.b && _deFora && cards[_palma164.k].m.visible && _pose[_palma164.k] && _pose[_palma164.k].arms) { const r = palmaDestino(_palma164.k);
    if (!r.k) res.caixas.push(`PALMA de ${_palma164.k} sem ninguém perto (K6)`);
    else if (!_deFora.fora.includes(r.k)) res.caixas.push(`PALMA de ${_palma164.k} chega em ${r.k} (comunidade), não em quem é de fora (K6)`);
    else if (r.d > 0.05) res.caixas.push(`PALMA de ${_palma164.k} a ${(r.d * 100).toFixed(2)}% do corpo de ${r.k} (> 5%: o convite não chega, K6)`); }
  // (K7 · regras 42/61/91 · [164 r1]) a LUZ DO PAI ENCOSTA em quem a recebe: de _luzGrupo.a a _luzGrupo.b, para CADA um de _luzGrupo.ks, o fundo logo ao lado da cabeça
  //   (os dois lados, u 300 ± 170, v 385 do cartão: entre a cabeça e o ombro, atrás dele) clareia ≥ _luzGrupo.min de luminância com a luz sobre o MESMO quadro sem ela
  //   (o AUDIT renderiza duas vezes; a coluna e a poça também somem no passe sem brilho). Vale o lado MAIS FRACO (os dois lados encostam)
  if (_luzGrupo && _t >= _luzGrupo.a && _t <= _luzGrupo.b) { const L = {}; for (const k of _luzGrupo.ks) if (cards[k] && visivel(cards[k].m)) L[k] = [-1, 1].map(sd => lumCaixa(SP(poseCartao(k, 300 + sd * 170, 385))));
    if (_semBrilho) _luzSem = { t: _t, L };
    else if (_luzSem && Math.abs(_luzSem.t - _t) < 1e-6) for (const k in L) { if (!_luzSem.L[k]) continue; const d = Math.min(L[k][0] - _luzSem.L[k][0], L[k][1] - _luzSem.L[k][1]);
      if (d < _luzGrupo.min) { res.caixas.push(`LUZ NÃO ENCOSTA em ${k}: atrás dele o fundo clareia só ${d.toFixed(1)} (< ${_luzGrupo.min}: regras 42/61/91, K7)`); break; } } }
}
// ═════════ [171] as regras próprias desta história (cada uma com um caso que PRECISA falhar e um no LIMITE EXATO que não pode acusar: partes/testes.sh) ═════════
// a distância (m, no chão) do ponto (x, z) ao retângulo [x0, x1] × [z0, z1]
const dRet = (x, z, x0, x1, z0, z1) => Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(z0 - z, 0, z - z1));
// o retângulo do chão que o toldo cobre (as quatro varas e a borda da frente de pé), com a borda da frente CAÍDA também (o maior dos dois)
const CORT_RET = () => [PQ171.x - PQ171.w / 2 - 0.04, PQ171.x + PQ171.w / 2 + 0.04, PQ171.z, PQ171.z + CORT_ALC];
const TOLDO_RET = () => [BAX - 1.0, BAX + 1.0, BAZ - 0.5, Math.max(TOLDO_F0.z, frenteToldo().z) + 0.05];
// quão dentro da BARRIGA desenhada (a elipse de toon2: centro 300, 660; raios 128 × 108) está a mão (u, v), com 20 px de folga (o contorno e a ponta dos dedos): ≤ 1 = dentro
// [171 r2b · K15] a menor folga (fração da LARGURA) entre o objeto que se transforma (_transf) e as bordas de LADO, e se ele passa da borda de cima/baixo;
//   medida nos 8 cantos da caixa do objeto no mundo (a caixa é maior que o desenho: conservador)
function margemTransf() { if (!_transf) return null; const b = new THREE.Box3(); for (const o of [].concat(_transf.objs)) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) return null;
  let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = proj(x, y, z); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
  return { mx: Math.min(x0 + 1, 1 - x1) / 2, x0, x1, y0, y1 }; }
const naBarriga = (u, v) => ((u - 300) / 148) ** 2 + ((v - 660) / 128) ** 2;
const OLHO_FECHADO171 = ['sleep', 'sereno', 'serenoSorri', 'reverente', 'happy', 'ri', 'chora', 'falaChora', 'boceja', 'calmo', 'falaCalmo', 'semi', 'falaSereno', 'tonto', 'disfarca'];
const DOR171 = ['grita', 'angustia', 'chora', 'falaChora', 'medo', 'falaMedo', 'sad', 'falaTriste', 'panico', 'tonto'];
// [171 r2] K14 · ARESTA DE CENÁRIO JUNTO AO TOPO DA CABEÇA (regras 109/120/139): as arestas da casa na TELA, contra a cabeça desenhada de k (cabecaTela)
//   HORIZONTAIS (as duas arestas da face da frente da VERGA da porta e da PRATELEIRA da lamparina): quando a faixa de x da aresta chega a menos de 2% da largura do
//     contorno da cabeça, a aresta mais baixa ACIMA do topo fica a ≥ 3% da ALTURA do quadro (regra 139); aresta que passa DENTRO da cabeça (do topo ao queixo) dá gap < 0
//   VERTICAIS (os quatro lados do BATENTE e os dois CANTOS do fundo): a aresta que SOBE acima do topo da cabeça fica a ≥ 2% da LARGURA do contorno dela (regra 109:
//     fio de marionete); passando por trás da cabeça dá gap < 0
//   devolve null se a cabeça não está na tela; senão { h: { gap, nome } | null, v: { gap, nome } | null } (gap em fração de H para h, de W para v)
const ARESTAS171 = () => { const xa = PQ171.x - (PQ171.w + 0.34) / 2, xb = PQ171.x + (PQ171.w + 0.34) / 2, zv = PQ171.z - 0.1 + 0.03 + 0.14;   // a verga: box(w + 0,34; 0,14; 0,28) em z −2,97
  const pe = LAMP171.x - 0.35, pd = LAMP171.x + 0.35, zp = LAMP171.z + 0.11, zb = PQ171.z - 0.1 + 0.02 + 0.13;   // a prateleira: box(0,7; 0,05; 0,22) em z −2,8; o batente: box(0,1; h + 0,1; 0,26) em z −2,98
  const AH = [PQ171.h, PQ171.h + 0.14].map(y => ['verga', V3(xa, y, zv), V3(xb, y, zv)]).concat([LAMP171.y - 0.05, LAMP171.y].map(y => ['prateleira', V3(pe, y, zp), V3(pd, y, zp)]));
  const AV = []; for (const s of [-1, 1]) for (const dx of [PQ171.w / 2, PQ171.w / 2 + 0.1]) AV.push(['batente', V3(PQ171.x + s * dx, 0, zb), V3(PQ171.x + s * dx, PQ171.h + 0.1, zb)]);
  for (const s of [-1, 1]) AV.push(['canto do fundo', V3(CAX + s * 3.1, 0, PQ171.z), V3(CAX + s * 3.1, 7.0, PQ171.z)]);   // a face de dentro das paredes dos lados (x ± 3,1) no fundo
  return { AH, AV }; };
function arestaGap(k) { const c = cabecaTela(k); if (!c || c.q[2] >= 1) return null; const cx = c.px[0], top = c.px[1] - c.ay, bot = c.px[1] + c.ay, xl = cx - c.ax, xr = cx + c.ax, mx = 0.02 * W;
  const SP = P => { const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; };
  const { AH, AV } = ARESTAS171(); let h = null, v = null;
  for (const [nome, A, B] of AH) { const a = SP(A), b = SP(B); if (a[2] >= 1 || b[2] >= 1) continue; const lo = Math.min(a[0], b[0]), hi = Math.max(a[0], b[0]); if (xr + mx < lo || xl - mx > hi) continue;
    const xc = Math.max(lo, Math.min(hi, cx)), u = (xc - a[0]) / (b[0] - a[0] || 1e-9), y = a[1] + u * (b[1] - a[1]);
    const gap = y > bot ? Infinity : y >= top ? -(y - top) / H - 1e-6 : (top - y) / H; if (!h || gap < h.gap) h = { gap, nome }; }
  for (const [nome, A, B] of AV) { const a = SP(A), b = SP(B); if (a[2] >= 1 || b[2] >= 1) continue; const yS = Math.min(a[1], b[1]), yI = Math.max(a[1], b[1]); if (yS >= top || yI < top) continue;   // só a aresta que SOBE acima do topo
    const u = (top - a[1]) / (b[1] - a[1] || 1e-9), x = a[0] + u * (b[0] - a[0]), gap = (Math.abs(x - cx) - c.ax) / W; if (!v || gap < v.gap) v = { gap, nome }; }
  return { h, v }; }
// [171 r3] K16 · SALTO DE POSE NUM QUADRO (regra 2; aviso de 21/12 "nada de troca de pose ou de cabeça num quadro só"; parecer r2 de v173: o queixo da grávida em "pega"
//   e a mão de Paulo que encaixa em SOLTO_O ao voltar do tinteiro). Para cada cartão visível, em cada quadro do MESMO plano, os pontos da pose DESENHADA na tela, medidos
//   em relação ao ombro do próprio cartão (o movimento da câmera e do cartão inteiro não conta): os dois cotovelos, as duas mãos e o topo da cabeça (com queixo, aceno,
//   nega e o giro 'cabeca'). O deslocamento d de um quadro para o seguinte é ERRO quando é mais de 3× o MAIOR dos dois vizinhos (o quadro antes e o depois; parecer r2:
//   "nenhum quadro muda mais de ~3× os vizinhos") e quando os vizinhos estão parados conta 1 px (a resolução do quadro): um movimento contínuo (ease, reta, giro)
//   nunca concentra num só quadro mais de 3× o que andou no anterior E no seguinte. Casos: partes/testes.sh (voltaR2, queixoR2, salto301/salto300, piso301/piso300)
const _salto171 = {}, SALTO171_R = 3;
function pontosPose171(k) { const po = _pose[k], D = ELENCO[k]; if (!po || !po.arms || !D) return null;
  const SPp = P => { const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H]; }, o = SPp(poseCartao(k, 300, 455));
  const rel = (u, v) => { const p = SPp(poseCartao(k, u, v)); return [p[0] - o[0], p[1] - o[1]]; }, r = {};
  for (const sd of [-1, 1]) { const B = bracoPos(po.arms, sd), lado = sd < 0 ? 'esquerdo' : 'direito'; r['cotovelo ' + lado] = rel(...B.cot); r['mão ' + (sd < 0 ? 'esquerda' : 'direita')] = rel(...B.mao); }
  const top = D.coroa ? 50 : D.capacete ? 70 : D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, dv = (po.aceno || 0) + 58 * Math.min(1, po.queixo || 0);
  r['topo da cabeça'] = rel(...rotCab(po, po.nega || 0, top + dv - 430)); return r; }
function saltoPose171(res, vis) { const f = Math.round(_t * 30);
  for (const [k] of vis) { const P = pontosPose171(k); if (!P) continue; _salto171[k + '|' + f] = { cena: _cena, P };
    const Q = [f - 3, f - 2, f - 1, f].map(i => _salto171[k + '|' + i]); if (Q.some(x => !x || x.cena !== _cena)) continue;
    for (const nome in P) { let d = [1, 2, 3].map(i => { const a = Q[i - 1].P[nome], b = Q[i].P[nome]; return a && b ? Math.hypot(b[0] - a[0], b[1] - a[1]) : NaN; }); if (d.some(isNaN)) continue;
      // o LIMITE EXATO (regra 140): [176] no quadro 1245 (41,50 s, plano 18) a mão direita de Isaías recebe deslocamentos sintéticos (vizinhos 5,4 px; ou parados = piso de 1 px)
      if (k === 'isaias' && nome === 'mão direita' && f - 1 === 1245) { if (TESTE === 'salto301' || TESTE === 'salto300') d = [5.4, (TESTE === 'salto301' ? 3.01 : 3.00) * 5.4, 5.4]; if (TESTE === 'piso301' || TESTE === 'piso300') d = [0, TESTE === 'piso301' ? 3.01 : 3.00, 0]; }
      const viz = Math.max(d[0], d[2], 1);   // d[1] = do quadro f−2 para o f−1 (o conferido); d[0] e d[2] = os vizinhos
      if (d[1] > SALTO171_R * viz + 1e-9) { res.caixas.push(`SALTO DE POSE: ${nome} de ${k} anda ${d[1].toFixed(1)} px no quadro ${f - 1} (${((f - 1) / 30).toFixed(3)} s) = ${(d[1] / viz).toFixed(2)}× os vizinhos (${d[0].toFixed(1)} / ${d[2].toFixed(1)} px; > 3×: troca num quadro só, regra 2, K16)`); break; } } } }
function auditoria171(res, vis) {
  // (K9 · conteúdo, regras 16/107) "COMO LADRÃO DE NOITE": o ladrão é só a IDEIA. Enquanto o vento abre a cortina (k > 0,02), nenhum cartão visível fica a menos de
  //   _cortinaZona (0,6 m, no chão) da área que a cortina varre (o vão e o alcance da barra para dentro da sala), nem do lado de FORA da parede: ninguém "abre" a porta,
  //   nenhum vulto aparece nela, e o pano nunca passa por alguém (a cortina se move sozinha com o vento: não é porta de dobradiça, não há mão a conferir na regra 16)
  if (_cortina && _cortina.k > 0.02) for (const [k, c] of vis) { const P = c.m.position, d = dRet(P.x, P.z, ...CORT_RET());
    if (P.z < PQ171.z - 0.02) { res.caixas.push(`CORTINA: ${k} do lado de FORA da porta (um vulto na noite: o ladrão não aparece, K9)`); break; }
    if (d < _cortinaZona - 1e-9) { res.caixas.push(`CORTINA abre com ${k} a ${d.toFixed(3)} m dela (< ${_cortinaZona} m: parece alguém entrando ou abrindo, K9)`); break; } }
  // (K10 · conteúdo "sem violência", regra 185) "DESTRUIÇÃO REPENTINA": desde que o toldo começa a cair (k > 0) ninguém fica a menos de _toldoZona (0,6 m, no chão) da área que ele
  //   cobre (as varas e a borda da frente, de pé ou caída): o que desaba nunca cai perto de alguém
  if (_toldo && _toldo.k > 0.001) { const R = TOLDO_RET(); for (const [k, c] of vis) { const P = c.m.position, d = dRet(P.x, P.z, ...R);
    if (d < _toldoZona - 1e-9) { res.caixas.push(`TOLDO desaba a ${d.toFixed(3)} m de ${k} (< ${_toldoZona} m: cai perto de alguém, K10)`); break; } } }
  // (K11 · conteúdo, regras 21/107) "DOR DE PARTO EM GRÁVIDA": de _gravida.a a _gravida.b as DUAS mãos de quem está grávida ficam NA barriga desenhada (naBarriga ≤ 1) e o rosto
  //   nunca é de dor pesada (DOR171: nada de grito, angústia, choro, medo ou pânico); a surpresa ('choque') é o limite
  if (_gravida && _t >= _gravida.a && _t <= _gravida.b && cards[_gravida.k].m.visible) { const k = _gravida.k, po = _pose[k] || {};
    if (!po.barriga) res.caixas.push(`GRÁVIDA: ${k} sem a barriga desenhada (K11)`);
    if (DOR171.includes(po.e)) res.caixas.push(`GRÁVIDA com rosto de DOR ('${po.e}': sem dor pesada, K11)`);
    if (po.arms) for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao, q = naBarriga(u, v);
      if (q > 1 + 1e-9) { res.caixas.push(`GRÁVIDA: a mão ${sd < 0 ? 'esquerda' : 'direita'} de ${k} FORA da barriga (${q.toFixed(3)} > 1, K11)`); break; } } }
  // (K12 · conteúdo "sóbrios", regras 66/107) quem VIGIA (de _vigia.a a _vigia.b): olhos ABERTOS o tempo todo (nenhuma expressão de olho fechado, semiaberto, de sono, de riso
  //   ou tonta; nenhuma piscada) e de pé, FIRME: o cartão inclinado no máximo 3° (inclinar mais lê como cambalear)
  if (_vigia && _t >= _vigia.a && _t <= _vigia.b && cards[_vigia.k].m.visible) { const k = _vigia.k, po = _pose[k] || {};
    if (OLHO_FECHADO171.includes(po.e)) res.caixas.push(`VIGIA ${k} com olhos de sono/fechados ('${po.e}': sóbrio = olhos abertos, K12)`);
    if (po.blink) res.caixas.push(`VIGIA ${k} PISCA (olho fechado enquanto vigia, K12)`);
    if (Math.abs(po.lean || 0) > 3 + 1e-9) res.caixas.push(`VIGIA ${k} inclinado ${Math.abs(po.lean).toFixed(2)}° (> 3°: lê como cambalear, K12)`); }
  // (K13 · regras 8/27) "NÃO DURMAM COMO OS OUTROS": no plano do catre, quem DORME (o catre desenhado) ocupa ≥ _catre171.min (15%) da altura do quadro
  if (_catre171) { const a = CAMA2D.m.visible ? altObj([CAMA2D.m]) : 0;
    if (a < _catre171.min - 1e-9) res.caixas.push(`CATRE pequeno: quem dorme ocupa ${(a * 100).toFixed(2)}% da altura (< ${(_catre171.min * 100).toFixed(0)}%, K13)`); }
  // (K14 · [171 r2] regras 109/120/139) ARESTA DE CENÁRIO JUNTO AO TOPO DA CABEÇA, em todo cartão visível da casa: a horizontal mais baixa acima do topo a ≥ 3% da altura do
  //   quadro (verga, prateleira); a vertical que sobe acima da cabeça a ≥ 2% da largura do contorno (batente, cantos). Cabeça na frente da parede lisa = livre
  if (CASA171.visible) for (const [k] of vis) { const g = arestaGap(k); if (!g) continue;
    if (g.h && g.h.gap < 0.03 - 1e-9) res.caixas.push(`ARESTA do cenário (${g.h.nome}) a ${(g.h.gap * 100).toFixed(2)}% da altura acima do topo da cabeça de ${k} (< 3%: encosta ou passa pela cabeça, K14)`);
    if (g.v && g.v.gap < 0.02 - 1e-9) { res.caixas.push(`ARESTA vertical do cenário (${g.v.nome}) a ${(g.v.gap * 100).toFixed(2)}% da largura do contorno da cabeça de ${k}, subindo acima dela (< 2%: fio de marionete, K14)`); } }   // (uma linha por cabeça e por tipo: nenhuma cabeça esconde a de outra)
  // (K15 · [171 r2b] regras 8/62/65 e aviso de 21/12 "o objeto do verbo não pode ficar cortado pela borda") o que se TRANSFORMA (_transf: a banca do 10) fica INTEIRO no quadro,
  //   com as pontas de lado a ≥ 5% da largura das bordas (regra 62) e sem passar da borda de cima ou de baixo
  { const m = margemTransf(); if (m) {
    if (m.mx < 0.05 - 1e-9) res.caixas.push(`OBJETO DO VERBO (${_transf.nome}) a ${(m.mx * 100).toFixed(2)}% da largura da borda de lado (< 5%: cortado ou rente à borda, K15)`);
    if (m.y0 < -1 || m.y1 > 1) res.caixas.push(`OBJETO DO VERBO (${_transf.nome}) passa da borda de ${m.y1 > 1 ? 'cima' : 'baixo'} (K15)`); } }
  // (K16 · [171 r3] regra 2) SALTO DE POSE num quadro só: cotovelos, mãos e topo da cabeça (saltoPose171, acima)
  saltoPose171(res, vis);
}
// ═════════ [176] as regras próprias desta história (cada uma com um caso que PRECISA falhar e um no LIMITE EXATO que não pode acusar: partes/testes.sh) ═════════
// a projeção na TELA em pixels (x da esquerda, y do alto) e a caixa na tela de um objeto 3D (os 8 cantos da caixa do mundo)
const SP176 = P => { const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; };
function caixaObj176(objs) { const b = new THREE.Box3(); for (const o of [].concat(objs)) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) return null;
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = SP176(V3(x, y, z)); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  return { x0, x1, y0, y1, mx: Math.min(x0, W - x1) / W, my: Math.min(y0, H - y1) / H, alt: (y1 - y0) / H }; }
// a caixa na tela de um PLANO (malha PlaneGeometry) pelos 4 cantos de verdade (o desenho, não a caixa do mundo)
function caixaPlano176(m) { const g = m.geometry.parameters, w = g.width / 2, h = g.height / 2; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (const [a, b] of [[-w, -h], [w, -h], [w, h], [-w, h]]) { const p = SP176(m.localToWorld(V3(a, b, 0))); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  return { x0, x1, y0, y1, mx: Math.min(x0, W - x1) / W, my: Math.min(y0, H - y1) / H, alt: (y1 - y0) / H, larg: (x1 - x0) / W }; }
const rgbHex176 = c => { const h = parseInt(String(c).replace('#', ''), 16); return [(h >> 16) & 255, (h >> 8) & 255, h & 255]; };   // o hex como está na tela (sRGB), sem a conversão linear do THREE.Color
const lumHex176 = c => { const [r, g, b] = rgbHex176(c); return 0.299 * r + 0.587 * g + 0.114 * b; };
// ═════════ [v181 r2] duas checagens de PIXEL no quadro renderizado (os bloqueantes 1 e 2 da revisão r1 passaram pela AUDIT porque ninguém olhava os pixels) ═════════
// (K24) a TINTA dentro da folha: o quadrilátero da folha na tela (os 4 cantos do plano, ampliado 15% em volta do centro); tinta = luminância < 50 com azul ≥ vermelho (o INK do
//   contorno; o castanho do desenho da folha tem vermelho > azul e não conta). inj = quantos pixels (não-tinta, de dentro) os casos de LIMITE pintam de tinta no buffer lido
const K24_MAX = 0.05;
function tintaFolha176(inj = 0) { const gl = R.getContext(), g = FOLHA176.geometry.parameters, w = g.width / 2 * 1.15, h = g.height / 2 * 1.15;
  const P = [[-w, -h], [w, -h], [w, h], [-w, h]].map(([a, b]) => SP176(FOLHA176.localToWorld(V3(a, b, 0))));
  const x0 = Math.max(0, Math.floor(Math.min(...P.map(p => p[0])))), x1 = Math.min(W - 1, Math.ceil(Math.max(...P.map(p => p[0])))), y0 = Math.max(0, Math.floor(Math.min(...P.map(p => p[1])))), y1 = Math.min(H - 1, Math.ceil(Math.max(...P.map(p => p[1]))));
  const bw = x1 - x0 + 1, bh = y1 - y0 + 1; if (bw < 2 || bh < 2) return null; const b = new Uint8Array(bw * bh * 4); gl.readPixels(x0, H - 1 - y1, bw, bh, gl.RGBA, gl.UNSIGNED_BYTE, b);
  const dentro = (x, y) => { let s = 0; for (let i = 0; i < 4; i++) { const [ax, ay] = P[i], [bx, by] = P[(i + 1) % 4], c = (bx - ax) * (y - ay) - (by - ay) * (x - ax); if (c !== 0) { if (s === 0) s = Math.sign(c); else if (Math.sign(c) !== s) return false; } } return true; };
  const tinta = i => 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2] < 50 && b[i + 2] >= b[i];
  let n = 0, N = 0; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (!dentro(x + 0.5, y + 0.5)) continue; N++; const i = ((y1 - y) * bw + (x - x0)) * 4;
    if (tinta(i)) n++; else if (inj > 0) { b[i] = 20; b[i + 1] = 20; b[i + 2] = 40; inj--; n++; } }
  return { n, N }; }
// (K25) a PEÇA SOLTA NO CÉU na borda: nas faixas de 40 px das bordas ESQUERDA e DIREITA, cada coluna desce do topo pelo céu azul (b > r + 30 e b > g); um trecho NÃO azul de ≥ 3 px
//   com céu azul logo ABAIXO (≥ 18 dos 20 px seguintes) é uma peça cortada pela borda flutuando no céu (o beiral da casa da r1: até 3248 px); soma > 100 px = ERRO
//   (100 px = um bloco de 10 × 10 px, o menor pedaço que já se lê como \"tábua\"; inj(b, S) = os casos de LIMITE pintam um bloco no buffer lido da borda esquerda)
const K25_MAX = 100;
function bordaSolta176(inj = null) { const gl = R.getContext(), S = 40, out = { n: 0, onde: [] };
  for (const [lado, xb] of [['esquerda', 0], ['direita', W - S]]) { const b = new Uint8Array(S * H * 4); gl.readPixels(xb, 0, S, H, gl.RGBA, gl.UNSIGNED_BYTE, b);
    if (inj && lado === 'esquerda') inj(b, S);
    const az = (x, y) => { const i = ((H - 1 - y) * S + x) * 4; return b[i + 2] > b[i] + 30 && b[i + 2] > b[i + 1]; };
    let n = 0, ya = 1e9, yb = -1;
    for (let x = 0; x < S; x++) { let y = 0; while (y < H && az(x, y)) y++; if (y >= H || y < 5) continue; let y2 = y; while (y2 < H && !az(x, y2)) y2++; let ab = 0; for (let k = y2; k < Math.min(H, y2 + 20); k++) if (az(x, k)) ab++;
      if (y2 < H && ab >= 18 && y2 - y >= 3) { n += y2 - y; ya = Math.min(ya, y); yb = Math.max(yb, y2); } }
    out.n += n; if (n) out.onde.push(`${lado}: ${n} px em y ${ya}–${yb}`); }
  return out; }
// (casos de LIMITE do K25) um bloco castanho de 10 colunas × 10 linhas (100 px) no céu da borda esquerda em y 300–309 (+1 px na coluna 0 no caso que precisa falhar)
const bloco176 = extra => (b, S) => { const pinta = (x, y) => { const i = ((H - 1 - y) * S + x) * 4; b[i] = 150; b[i + 1] = 100; b[i + 2] = 60; };
  for (let x = 0; x < 10; x++) for (let y = 300; y < 310; y++) pinta(x, y); if (extra) pinta(0, 310); };
let K21_T = 54.00;   // o fim de "vento" (a folha já percorreu 1/3 da largura)
// [v181 r3 · c9] K26 (b) com a coluna à FRENTE do monte: a altura y (no mundo, no eixo da coluna) que aparece na tela na altura MÉDIA dos dois bancos de nuvem (bissecção),
//   e a margem (fração da largura) entre a faixa x da coluna ali (o raio dela nessa altura) e as bordas de dentro dos bancos. A luz sai do rasgo NA TELA.
function rasgoY176(cl, cr) { const L = _luzDesce, cy = (cl.y0 + cl.y1 + cr.y0 + cr.y1) / 4; let a = 0, b = LUZ176_H; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (SP176(V3(L.x, m, L.z))[1] > cy) a = m; else b = m; } return (a + b) / 2; }
function rasgoM176(cl, cr) { const L = _luzDesce, y = rasgoY176(cl, cr), rr = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), rl = raioLuz176(y),
  a = SP176(V3(L.x - rr.x * rl, y, L.z - rr.z * rl)), b = SP176(V3(L.x + rr.x * rl, y, L.z + rr.z * rl)); return Math.min(Math.min(a[0], b[0]) - cl.x1, cr.x0 - Math.max(a[0], b[0])) / W; }
// [v181 r3 · c9 · bloqueante 1a; regras 42/61/91] K27 (b) o CONTRASTE da poça medido nos pixels: a luminância média do chão logo à frente do pé de cada cartão (0,4 m para a câmera,
//   dentro da poça) menos a do chão a UMA LARGURA DE CARTÃO para fora da poça, na mesma linha (x do pé, para a câmera). Tem de ser ≥ 40 com a poça acesa por inteiro.
const K27_MIN = 40;
function lumChao176(P) { const gl = R.getContext(), s = SP176(P), x = Math.round(s[0]), y = Math.round(s[1]), r = 6; if (s[2] >= 1 || x < r || x > W - 1 - r || y < r || y > H - 1 - r) return null;
  const n = 2 * r + 1, b = new Uint8Array(n * n * 4); gl.readPixels(x - r, H - 1 - (y + r), n, n, gl.RGBA, gl.UNSIGNED_BYTE, b); let s2 = 0; for (let i = 0; i < b.length; i += 4) s2 += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; return s2 / (n * n); }
function pocaContraste176(k) { const m = cards[k].m, p = m.position, q = POCA176.position, ex = (p.x - q.x) / POCA176.scale.x; if (Math.abs(ex) >= 1) return null;
  const zb = q.z + POCA176.scale.y * Math.sqrt(1 - ex * ex), w = 0.9 * m.scale.x, li = lumChao176(V3(p.x, 0.05, p.z + 0.4)), lo = lumChao176(V3(p.x, 0.05, zb + w));
  return li == null || lo == null ? null : { li, lo, c: li - lo }; }
function auditoria176(res, vis) {
  // (K17 · regras 20/28/103 e o pedido "a luz que se abre e DESCE, sem sol/disco/auréola") "QUANDO TU DESCE": (a) a ponta de CIMA da coluna fica SEMPRE fora do quadro (a luz
  //   vem de fora: nunca um disco ou um sol dentro dele); (b) a FRENTE da luz começa FORA do quadro, acima da borda de cima; (c) quando chega ao pico, ela DESCEU na tela
  //   ≥ 15% da altura do quadro (da borda de cima, ou de onde começou, até o pico: o verbo "desce" se vê)
  if (_luzDesce && _luzDesce.o > 0.05) { const L = _luzDesce, top = proj(L.x, L.yTopo, L.z), q0 = proj(L.x, L.yb0, L.z), qp = proj(L.x, L.yPico, L.z);
    if (top[2] < 1 && top[1] <= 1) res.caixas.push(`LUZ QUE DESCE com a ponta de cima DENTRO do quadro (y ${top[1].toFixed(2)}: vira disco/sol, K17)`);
    if (q0[2] < 1 && q0[1] < 1 - 1e-9) res.caixas.push(`LUZ QUE DESCE começa DENTRO do quadro (a frente em y ${q0[1].toFixed(3)} < 1: não vem de fora, K17)`);
    if (L.k >= 0.999) { const d = (Math.min(1, q0[1]) - qp[1]) / 2; if (d < 0.15 - 1e-9) res.caixas.push(`LUZ QUE DESCE só ${(d * 100).toFixed(2)}% da altura na tela (< 15%: o "desce" não se vê, K17)`); } }
  // (K18 · conteúdo "sem violência", regras 29/185) "OS MONTES TREMEM": as PEDRAS que rolam ficam a ≥ 8 m (no chão) de qualquer cartão visível (nada cai perto de alguém)
  //   e INTEIRAS no quadro, a ≥ 3% das bordas de lado (o objeto do verbo não fica cortado: aviso de 21/12)
  if (_pedras) { _pedras.ps.forEach((P, i) => { if (!visivel(P)) return; for (const [k, c] of vis) { const d = Math.hypot(P.position.x - c.m.position.x, P.position.z - c.m.position.z);
      if (d < 8 - 1e-9) { res.caixas.push(`PEDRA ${i} rola a ${d.toFixed(3)} m de ${k} (< 8 m: cai perto de alguém, K18)`); break; } }
    if (_cena.startsWith('15')) { const cx = caixaObj176(P); if (cx && cx.mx < 0.03 - 1e-9) res.caixas.push(`PEDRA ${i} a ${(cx.mx * 100).toFixed(2)}% da borda de lado (< 3%: cortada, K18)`); } }); }
  // (K19 · regras 27/50) "FOGO PEGANDO NA MADEIRA": (a) o fogo só existe DEPOIS que a primeira FAÍSCA da luz chega à lenha (a ação divina vem antes da mudança);
  //   (b) no plano do fogo a ORIGEM (o pico com a luz) está no quadro; (c) na palavra "fogo" (37,52–37,84) as chamas têm ≥ 10% da altura do quadro
  if (_fogo176) { const F = _fogo176; if (F.kf > 0.001 && Math.round(_t * 30) < Math.round(F.tChega * 30)) res.caixas.push(`FOGO antes da FAÍSCA: as chamas aparecem em ${_t.toFixed(3)} s, a 1ª faísca chega em ${F.tChega.toFixed(3)} s (K19)`);
    if (_cena.startsWith('16')) { const q = proj(PICO.x, PICO.y, PICO.z); if (!(q[2] < 1 && Math.abs(q[0]) < 1 && Math.abs(q[1]) < 1)) res.caixas.push('FOGO: a ORIGEM da luz (o pico) fora do quadro (regra 50, K19)');
      if (_t >= 37.52 && _t <= 37.84) { const a = altObj(CHAMAS176); if (a < 0.10 - 1e-9) res.caixas.push(`FOGO pequeno na palavra: as chamas têm ${(a * 100).toFixed(2)}% da altura (< 10%, K19)`); } } }
  // (K20 · conteúdo "sem sangue", regras 8/55/107) "COISAS CERTAS MANCHADAS": (a) a cor da mancha nunca é vermelha (r − max(g, b) ≤ 40: barro, cinza, castanho);
  //   (b) a túnica tem ≥ 10% da altura do quadro e fica INTEIRA, a ≥ 5% das bordas; (c) a túnica se destaca da roupa de quem a olha (≥ 40 de luminância: regra 55)
  if (_mancha) { const [r, g, bb] = rgbHex176(_mancha.cor), mx = Math.max(g, bb);
    if (r - mx > 40 + 1e-9) res.caixas.push(`MANCHA avermelhada (r − max(g, b) = ${(r - mx).toFixed(0)} > 40: lê como sangue, K20)`);
    const cx = caixaPlano176(TUN_M); if (cx.alt < 0.10 - 1e-9) res.caixas.push(`TÚNICA pequena: ${(cx.alt * 100).toFixed(2)}% da altura (< 10%, K20)`);
    if (cx.mx < 0.05 - 1e-9 || cx.my < 0.05 - 1e-9) res.caixas.push(`TÚNICA a ${(Math.min(cx.mx, cx.my) * 100).toFixed(2)}% da borda (< 5%: cortada, K20)`);
    const dl = Math.abs(lumHex176(_mancha.fundo) - lumHex176(ELENCO[_mancha.k].manto)); if (dl < 40) res.caixas.push(`TÚNICA da cor da roupa de ${_mancha.k} (Δ luminância ${dl.toFixed(2)} < 40, regra 55, K20)`); }
  // (K21 · regras 10/27/29) "FOLHA NO VENTO": (a) a folha fica INTEIRA no quadro (≥ 2% das bordas) o plano todo; (b) até o fim de "vento" (54,00) ela já foi levada ≥ 1/3 da
  //   LARGURA do quadro, de lado, desde onde estava presa (o vento LEVA: não é só cair)
  if (_folha && FOLHA176.visible) { const cx = caixaPlano176(FOLHA176); if (cx.mx < 0.02 - 1e-9 || cx.my < 0.02 - 1e-9) res.caixas.push(`FOLHA a ${(Math.min(cx.mx, cx.my) * 100).toFixed(2)}% da borda (< 2%: cortada, K21)`);
    if (_t >= K21_T - 1e-9) { const a = proj(_folha.P0.x, _folha.P0.y, _folha.P0.z), b = proj(_folha.P.x, _folha.P.y, _folha.P.z), d = Math.abs(b[0] - a[0]) / 2;
      if (d < 1 / 3 - 1e-9) res.caixas.push(`FOLHA levada só ${(d * 100).toFixed(2)}% da largura (< 33,33%: o vento não a leva, K21)`); } }
  // (K22 · regras 10/38) "SAIR DO CAMINHO": no fim do plano quem anda está FORA do caminho de terra, ≥ 0,30 m além da borda dele (no chão)
  if (_saiCaminho && _saiCaminho.fim) { const d = _saiCaminho.z - _saiCaminho.borda; if (d < _saiCaminho.min - 1e-9) res.caixas.push(`CAMINHO: ${_saiCaminho.k} termina a ${d.toFixed(3)} m da borda (< ${_saiCaminho.min} m: não saiu do caminho, K22)`); }
  // (K23 · regras 13/28/68/132) "TU ESCONDEU TEU ROSTO": enquanto a luz se apaga (o < 0,98) a NUVEM cobre a coluna de lado a lado na tela (a faixa x da coluna DENTRO da
  //   faixa x da nuvem, na altura dela), a nuvem fica INTEIRA no quadro (≥ 2% das bordas) e longe das cabeças (a borda de baixo ≥ 3% da altura acima do topo da cabeça de cada um)
  if (_nuvemLuz && NUV176.visible) { const N = _nuvemLuz, cn = caixaObj176(NUV176);
    if (cn) { if (cn.mx < 0.02 - 1e-9 || cn.my < 0.02 - 1e-9) res.caixas.push(`NUVEM a ${(Math.min(cn.mx, cn.my) * 100).toFixed(2)}% da borda (< 2%: cortada, K23)`);
      for (const [k] of vis) { const T = SP176(topoCartao(k)); if (T[1] - cn.y1 < 0.03 * H - 1e-9) res.caixas.push(`NUVEM a ${((T[1] - cn.y1) / H * 100).toFixed(2)}% da altura do topo da cabeça de ${k} (< 3%, K23)`); }
      if (N.o < 0.98) { const C = CIL_G, P = C.G.position, rr = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), a = SP176(V3(P.x - rr.x * C.r, N.y, P.z - rr.z * C.r)), b = SP176(V3(P.x + rr.x * C.r, N.y, P.z + rr.z * C.r));
        const c0 = Math.min(a[0], b[0]), c1 = Math.max(a[0], b[0]), m = Math.min(c0 - cn.x0, cn.x1 - c1) / W;
        if (m < -1e-9) res.caixas.push(`NUVEM não cobre a luz que se apaga: a coluna passa ${(-m * 100).toFixed(2)}% da largura fora dela (K23)`); } } }
  // (K24 · bloqueante 1 da revisão v181 r1; regras 13/107) "FOLHA NO VENTO" sem CARTÃO ESCURO: a tinta dentro do quadrilátero da folha passa de 5% da área = ERRO
  //   (o casco de contorno de um plano que gira mostrava o verso como uma placa preta em volta da folha: 52 → 1697 px por quadro em 53,37–54,30 s)
  if (_folha && FOLHA176.visible) { let inj = 0; if (TESTE === 'folhaTinta5' || TESTE === 'folhaTinta5mais1') { const m0 = tintaFolha176(); inj = Math.floor(K24_MAX * m0.N) - m0.n + (TESTE === 'folhaTinta5mais1' ? 1 : 0); }
    const m = tintaFolha176(inj); if (m && m.n > Math.floor(K24_MAX * m.N)) res.caixas.push(`FOLHA com CARTÃO ESCURO: ${m.n} px de tinta em ${m.N} (${(m.n / m.N * 100).toFixed(2)}% > ${K24_MAX * 100}%, K24)`); }
  // (K25 · bloqueante 2 da revisão v181 r1; regras 68/138/181) PEÇA DE CENÁRIO SOLTA NO CÉU cortada pela borda (em todo quadro, de todo plano)
  { const inj = TESTE === 'bordaPeca100' ? bloco176(false) : TESTE === 'bordaPeca101' ? bloco176(true) : null, o = bordaSolta176(inj);
    if (o.n > K25_MAX) res.caixas.push(`PEÇA SOLTA NO CÉU na borda: ${o.n} px (> ${K25_MAX}: ${o.onde.join('; ')}) cortada pela borda (K25)`); }
  // (K26 · v181 r2 c6 · bloqueante 3; regras 28/50/103) "AS NUVENS SE ABREM": nos planos 15 e 16 (a) os DOIS bancos de nuvem ficam INTEIROS no quadro (≥ 2% das bordas); (b) quando a luz já passou da altura
  //   delas (a frente abaixo de 24 m), a COLUNA CABE NO RASGO: na altura média dos bancos (NUVL_YM) a faixa x da coluna (o raio da luz ali) fica ENTRE a borda de dentro do banco esquerdo e a do direito
  //   (a luz sai da abertura das nuvens: nunca de trás de uma nuvem, nunca um feixe que nasce do nada). Medido na tela, em pixels
  if (_ceuAbre && NUVL176.visible) { const cl = caixaObj176(NUVL_L), cr = caixaObj176(NUVL_R);
    if (cl && cr) { for (const [nome, c] of [['esquerdo', cl], ['direito', cr]]) if (c.mx < 0.02 - 1e-9 || c.my < 0.02 - 1e-9) res.caixas.push(`NUVEM do rasgo (${nome}) a ${(Math.min(c.mx, c.my) * 100).toFixed(2)}% da borda (< 2%: cortada, K26)`);
      if (_luzDesce && _luzDesce.o > 0.05 && rasgoY176(cl, cr) <= _luzDesce.yf + 1e-9 === false) { const m = rasgoM176(cl, cr);
        if (m < -1e-9) res.caixas.push(`NUVENS não abrem para a luz: a coluna passa ${(-m * 100).toFixed(4)}% da largura sobre a nuvem (a luz não sai do rasgo, K26)`); } } }
  // (K27 · v181 r2 c6 · regra 61) "A LUZ TOCA QUEM A RECEBE": com a poça de luz acesa (planos 15 e 16) cada cartão visível está DENTRO da elipse da poça (a distância normalizada do pé dele ao centro ≤ 1,0): a luz alcança a frente do povo
  if (POCA176.visible && POCA176.material.opacity > 0.05) for (const [k, c] of vis) { const p = c.m.position, q = POCA176.position, d = Math.hypot((p.x - q.x) / POCA176.scale.x, (p.z - q.z) / POCA176.scale.y);
    if (d > 1 + 1e-9) res.caixas.push(`POÇA DE LUZ não alcança ${k} (a ${d.toFixed(4)} do raio da poça: > 1,0: a luz não toca quem a recebe, K27)`);
    if (POCA176.material.opacity >= 0.999 && (_cena.startsWith('15') || _cena.startsWith('16'))) { const C = pocaContraste176(k);
      if (!C) res.caixas.push(`POÇA DE LUZ: o contraste no pé de ${k} não dá para medir (fora da poça ou do quadro, K27b)`);
      else { const c = TESTE === 'pocaContraste40' ? K27_MIN : TESTE === 'pocaContraste3999' ? K27_MIN - 0.01 : C.c; if (TESTE === 'pocaMede') res.caixas.push(`K27b-MEDE ${k} dentro ${C.li.toFixed(1)} fora ${C.lo.toFixed(1)} c ${C.c.toFixed(1)} px ${SP176(V3(cards[k].m.position.x, 0.05, cards[k].m.position.z + 0.4)).slice(0, 2).map(Math.round)}`);   /* só no caso de medida (diagnóstico) */
        if (c < K27_MIN - 1e-9) res.caixas.push(`POÇA DE LUZ sem contraste no pé de ${k}: ${c.toFixed(2)} (< ${K27_MIN}: o chão inteiro clareia, a poça não se vê, K27b)`); } } }
  // (K28 · v181 r2 c6 · regras 14/107) "AS PEDRAS ROLAM INTEIRAS E OPACAS": cada pedra visível dos planos 15/16 tem o material opaco (opacity 1, sem transparent) e NENHUMA poeira (fumaça) passa na frente dela
  //   (mais perto da câmera) sobre o centro dela na tela (a pedra "fantasma", semitransparente, das leituras do estranho)
  if (_pedras) _pedras.ps.forEach((P, i) => { if (!visivel(P)) return; const m = P.material; if (m.transparent || m.opacity < 1) res.caixas.push(`PEDRA ${i} translúcida (opacity ${m.opacity.toFixed(3)}${m.transparent ? ', transparent' : ''}): fantasma, K28`);
    const cP = SP176(P.position), dP = cam.position.distanceTo(P.position);
    for (const [nome, o] of _parts) { if (nome !== 'fumaça' || !visivel(o) || o.material.opacity < 0.05) continue; const w = o.getWorldPosition(new THREE.Vector3()), dq = cam.position.distanceTo(w), q = SP176(w), rpx = o.scale.x / 2 * H / (2 * dq * Math.tan(cam.fov * Math.PI / 360));
      if (dq < dP - 1e-9 && Math.hypot(cP[0] - q[0], cP[1] - q[1]) < rpx) res.caixas.push(`PEDRA ${i} coberta por poeira (fantasma: a fumaça passa na frente dela, K28)`); } });
}
let LUZ_F = [0.60, 0.64];   // [176] calibrado no 05 (11,4–11,8 s; × 0,50 → 32,6, × 0,35 → 22,8): o 1º PRECISA falhar (o lado mais fraco clareia < 40) e o 2º não pode acusar
let _brancoT = null, _cinzaT = null;
// [171] bissecção genérica: acha m em [a, b] onde f(m) cruza o alvo; devolve [abaixo, acima] (f crescente em m)
function bissecta(f, alvo, a, b, n = 50) { for (let i = 0; i < n; i++) { const m = (a + b) / 2; if (f(m) >= alvo) b = m; else a = m; } return [a, b]; }
// [176] o "momento" da regra: as variáveis de teste das regras próprias são ajustadas ANTES do render (testePre), o resto depois (testeQuebra)
function testePre176(T) {
  if (T === 'pocaGrande') { POCA176_C = [MMX, -27]; POCA176_R = [9, 26]; }   // [c9] K27b: a poça GRANDE da r2 (o chão inteiro clareia por igual) PRECISA acusar
  if (T === 'luzDentro') LUZ176_Y0 = 4;   // [c9] 4 m: abaixo da borda de cima na distância da lenha        // K17: a frente da luz começa DENTRO do quadro do 15
  if (T === 'fogoAntes') FOGO_T0 = FAISCA_T0 + FAISCA_V - 2 / 30;   // K19: a 1ª chama aparece UM quadro antes da 1ª faísca chegar (falha)
  if (T === 'fogoNaHora') FOGO_T0 = FAISCA_T0 + FAISCA_V - 1 / 30;  // K19: o LIMITE: a 1ª chama aparece no MESMO quadro em que ela chega (passa)
  if (T === 'manchaSangue') { MANCHA_COR = '#795050'; MANCHA_M.material.map = manchaTx(MANCHA_COR); }   // K20: r − max(g, b) = 121 − 80 = 41 (> 40: falha)
  if (T === 'folhaContorno') { contorno(FOLHA176, 0.002); FOLHA_GIRO_VELHO = true; }   // K24: o casco de contorno e o giro da r1 de volta (a placa preta): PRECISA acusar
  if (T === 'beiralVolta') ISA07_YAW = [12, 9];   // K25: a câmera do 07 da r1 (o beiral solto na borda esquerda): PRECISA acusar
  if (T === 'manchaLimite') { MANCHA_COR = '#785050'; MANCHA_M.material.map = manchaTx(MANCHA_COR); }   // K20: 120 − 80 = 40 (o limite: passa)
}
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const Pi = _pose.isaias, Am = _pose.am1, Ca = _pose.cana, D5 = _pose.d5, A1 = _pose.a1;
  // ═════════ os casos gerais herdados (110 … 171), com o estado forçado num plano DESTA história (a regra continua viva) ═════════
  //   mapa: o 16 de 171 (Paulo de perto, falando) → 18 entrega (Isaías de perto); o 06 (rua com três) → 02 largado (am1, cana, d5); o 01 (o citado) → 01 falando;
  //   o 20 → 24 admite; o 17→18 (a mesma pessoa nos dois planos) → 12 dominou → 13 chamado (am1) e 04 vira → 05 pai (Isaías); a luz (14/15) → 05 pai e 28 pedindo
  if (T === 'cortado' && em('18')) { cards.isaias.m.position.x -= 1.0; cards.isaias.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('18') && Pi) Object.assign(Pi.arms, ikRamo(-1, 330, 640, -1), ikRamo(1, 270, 640, 1));
  if (T === 'quadril' && em('18') && Pi) Object.assign(Pi.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('18') && Pi && t > 41.5) { Object.assign(Pi.arms, ikRamo(1, 430, 600, 1)); if (Math.round(t * 30) % 2) Object.assign(Pi.arms, ikRamo(1, 430, 600, -1)); }
  if (T === 'piscaChave' && em('18') && Pi && Math.abs(t - 41.4) < 0.05) Pi.blink = true;   // "entrega" (41,28–41,60) é palavra-chave
  if (T === 'fala' && em('18')) _falaErr.push('fala(falaTriste ↔ alegre)');
  if (T === 'brilho' && em('27')) { hemi.intensity *= 1 + 4 * ease(t, 61.0, 61.3); key.intensity *= 1 + 4 * ease(t, 61.0, 61.3); }
  if (T === 'brilhoCorte' && em('04')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('02')) camAt([RX + 1.1, 0.6, 1.0], [RX + 1.1, 0.3, -2.2], 40, false);
  if (T === 'palmaVertical' && em('18') && Pi) Pi.palmas = 'e';
  if (T === 'fatia' && em('02') && cards.d5.m.visible) { _foco = _foco.filter(k => k !== 'd5'); _grupo = null; cards.d5.m.position.x += 0.75; cards.d5.m.updateMatrixWorld(); }
  if (T === 'maosDadas' && em('02')) { const a = _maos.am1, b = _maos.cana; if (a && b) { a[1].y = Math.max(a[1].y, 0.9); b[0] = V3(a[1].x + 0.03, a[1].y, a[1].z); } }
  if (T === 'maoCabeca' && em('02') && Am) { const P = cards.cana.m.position; mv('am1', P.x - 0.7, P.z); Object.assign(Am.arms, ikRamo(1, 610, 330, 1)); }
  if (T === 'bracoT' && em('18') && Pi) Object.assign(Pi.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('02')) cards.cana.m.visible = false;
  if (T === 'ceuFaixa' && em('02')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('18') && Pi) { Object.assign(Pi.arms, ikRamo(1, 340, 470, 1)); Pi.palmas = 'd'; Pi.palmasK = 1; }
  if (T === 'altZero' && em('18')) _alt = 0;
  if (T === 'figRosto' && em('01') && cards.am1.m.visible) { const F = rostoCartao('isaias'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) + 3.0); mv('am1', Q.x, Q.z); }
  if (T === 'jumpCut' && em('05') && t < 10.3) closeAt(ISA, t, -7, 3.2, 1.25, 36, -0.45);   // a câmera do FIM do 04 no começo do 05 (Isaías nos dois)
  if (T === 'maoCai' && em('12') && Am && t > 28.6) Object.assign(Am.arms, ikRamo(-1, 160, 470, -1));   // a mão de am1 ERGUIDA no fim do 12 (no 13 ela está solta)
  if (T === 'jumpCut78' && em('05') && t < 10.3) closeAt(ISA, t, -7.6, 3.3, 1.25, 36, -0.45);   // QUASE a câmera do fim do 04
  if (T === 'poseSalta' && em('13') && Am && t < 29.2) Object.assign(Am.arms, ikRamo(-1, 250, 600, -1), ikRamo(1, 350, 600, 1));   // am1 entra no 13 com as mãos juntas (no 12 estão soltas)
  if (T === 'surge' && em('02') && t < 2.5 && cards.d5.m.visible) cards.d5.m.visible = false;
  if (T === 'citadoEscondido' && em('01')) { const F = rostoCartao('isaias'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d4', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'rostoFig' && em('01') && cards.am1.m.visible) { const F = frente(rostoCartao('am1'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('01') && cards.am1.m.visible) cards.am1.m.material.opacity = 0.5;
  if (T === 'tinge' && em('24') && cards.isaias.m.visible) cards.isaias.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 55.0, 55.7)));
  if (T === 'tingeVira' && em('15') && cards.d3.m.visible) cards.d3.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 34.05, 34.4)));   // [c10] a cor do rosto NA VIRADA para a esquerda (gira < 0) PRECISA acusar
  if (T === 'tingeCorte' && em('13') && cards.am1.m.visible) cards.am1.m.material.color.set('#7a6a70');
  if (T === 'maoBarba' && em('18') && Pi) Object.assign(Pi.arms, ikRamo(1, 440, 360, ramoDe(Pi.arms, 1)));
  if (T === 'cabeca12' && em('02') && cards.d5.m.visible) { const P = cards.cana.m.position; mv('d5', P.x + 0.3, P.z - 0.05); }
  if (T === 'rostoTodos' && em('01') && cards.am1.m.visible) { const F = rostoCartao('isaias'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) + 1.2); mv('am1', Q.x, Q.z); }
  if (T === 'olhar' && em('04') && Pi) { Pi.look = 0; Pi.cabeca = 0; }   // "vira" (o _olhar do 04)
  if (T === 'sentado' && em('09') && D5) D5.sd = 1;
  if (T === 'figuraLuz' && em('18') && Pi) Pi.luz = true;
  if (T === 'letra' && em('18') && Pi) Pi.decreto = true;
  if (T === 'maoMeio' && em('18') && Pi && t > 41.0) Object.assign(Pi.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  if (T === 'luzAntes' && em('01')) contraluz('isaias', 1);
  if (T === 'peitoBaixo' && em('19') && Am && t > 44.5) { _maoPeito = { k: 'am1', desde: 44.5 }; Object.assign(Am.arms, ikRamo(-1, 262, 560, -1)); }
  if (T === 'gola' && em('19') && Am && t > 44.5) { _maoPeito = { k: 'am1', desde: 44.5 }; Object.assign(Am.arms, ikBaixo(-1, 285, 457)); }
  if (T === 'barbaPerto' && em('18') && Pi) Object.assign(Pi.arms, ikBaixo(-1, 262, 478));
  if (T === 'cabeloMao' && em('21') && A1) { Object.assign(A1.arms, ikBaixo(-1, 120, 470), ikBaixo(1, 480, 470)); A1.concha = true; }
  if (T === 'maoEncosta' && em('02') && Am) { const P = cards.cana.m.position; mv('am1', P.x - 0.62, P.z); Object.assign(Am.arms, ikRamo(1, 540, 560, 1)); }
  if (T === 'bordaV10' && em('02') && cards.d5.m.visible) { const q = V3(0.92, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.d5.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('d5', P.x - 0.05, cards.d5.m.position.z); }
  if (T === 'sentadoFrente' && em('24') && Pi) Pi.sd = 1;
  if (T === 'arcoCabeca' && em('02')) {   // a câmera SOBE até o raio câmera → rosto de cana bater no meio do vão do portão, e o portão vem para trás dela
    const F = rostoCartao('cana'), c = cam.position, gz = ARCOS_H[0][1], kz = (gz - c.z) / (F.z - c.z);
    if (kz > 1) { cam.position.y = (1.4 - F.y * kz) / (1 - kz); cam.updateMatrixWorld(true); const Xh = c.x + (F.x - c.x) * kz;
      scene.traverse(m => { if (m.isMesh && !m.userData.arcoMov && m.material && m.material.color && m.material.color.getHex() === 0x4a3020 && Math.abs(m.position.x - GX_H) < 1.5) { m.position.x += Xh - GX_H; m.userData.arcoMov = true; m.updateMatrixWorld(true); } }); ARCOS_H[0][0] = Xh; } }
  if (T === 'arcoForaPlano' && em('18')) arcoIris(1);
  if (T === 'luzFora' && em('02')) contraluz('am1', 1);
  if (T === 'faixaMuro' && em('02') && cards.cana.m.visible && _juntasMuro.length) {
    { const T0 = topoCartao('cana'), c = cam.position, kz = (MURO_FRENTE - c.z) / (T0.z - c.z); if (kz > 1) { cam.position.y = (MURO_TOPO * 0.5 - T0.y * kz) / (1 - kz); cam.updateMatrixWorld(true); } }
    const T0 = topoCartao('cana'), dir = T0.clone().sub(cam.position), Xh = cam.position.x + dir.x * (MURO_FRENTE - cam.position.z) / dir.z;
    const j = _juntasMuro.reduce((a, x) => Math.abs(x - Xh) < Math.abs(a - Xh) ? x : a), dx = Xh - j;
    if (Math.abs(dx) > 1e-6) { MURO_M.forEach(m => { m.material.map.offset.x -= dx / (MURO_L / 3); }); for (let i = 0; i < _juntasMuro.length; i++) _juntasMuro[i] += dx; } }
  if (T === 'ameiaCabeca' && em('02')) {   // a CÂMERA desce até o raio câmera → topo da cabeça de cana bater na muralha na altura das AMEIAS
    const T0 = topoCartao('cana'), c = cam.position, kz = (MURO_FRENTE - c.z) / (T0.z - c.z), yA = (MURO_TOPO + AMEIA_TOPO) / 2;
    if (kz > 1) { cam.position.y = (yA - T0.y * kz) / (1 - kz); cam.updateMatrixWorld(true); } }
  if (T === 'abracoCabecas' && em('02')) { const P = cards.cana.m.position; ESC.d5 = 1; abraco('am1', 'd5', P.x - 0.4, P.z, 1, 1, { e: 'alegre' }, { e: 'alegre' }, ambiente(AMB.cafar)); }
  if (T === 'bracoSome' && em('18') && Pi && t > 41.5) Pi.semBraco = 'd';
  if (T === 'maoSalta' && em('18') && Pi && Math.round(t * 30) === 1245) { const [u, v] = bracoPos(Pi.arms, 1).mao, sp = (uu) => { const P = poseCartao('isaias', uu, v), q = proj(P.x, P.y, P.z); return (q[0] + 1) / 2 * W; }, pxU = Math.abs(sp(u + 10) - sp(u)) / 10;
    Object.assign(Pi.arms, ikRamo(1, u - 0.052 * W / pxU, v, ramoDe(Pi.arms, 1))); }   // um quadro com a mão 5,2% da largura para o lado (limiar 5%)
  if (T === 'pupilaAlta' && em('28') && Pi && t > 64.7) Pi.cima = 0.31;   // limiar 0,3
  if (T === 'luzVazia' && em('05') && t > 11.0) { const m = cards.isaias.m,   /* a coluna a 1,03 meia-largura à ESQUERDA de Isaías */ a = yawDe(m), y = m.position.y + 0.9, rx = V3(1, 0, 0).applyQuaternion(cam.quaternion); rx.y = 0; rx.normalize();
    for (let i = 0; i < 6; i++) { const cx = proj(m.position.x, y, m.position.z)[0], hw = Math.abs(proj(m.position.x + 0.45 * m.scale.x * Math.cos(a), y, m.position.z - 0.45 * m.scale.x * Math.sin(a))[0] - cx), lx = proj(CIL_G.G.position.x, y, CIL_G.G.position.z)[0];
      const dC = cam.position.distanceTo(V3(CIL_G.G.position.x, y, CIL_G.G.position.z)), wM = 2 * dC * Math.tan(cam.fov * Math.PI / 360) * W / H; CIL_G.G.position.addScaledVector(rx, (cx - 1.03 * hw - lx) / 2 * wM); } CIL_G.G.updateMatrixWorld(true); }
  // a glória de feixes de 113 acesa no plano da luz PRECISA acusar (lia como sol)
  if (T === 'gloriaVolta' && em('05')) gloriaFeixes(1, cam.position.z + 46, 1);
  // K5 · o rosto erguido para a luz (28, Isaías): ergue 1 / cabeça −9 PRECISA falhar; o ergue que dá 14,9% falha e o que dá 15,0% passa; e o contraluz a 0,49 falha
  if (T === 'olhaR1' && em('28') && Pi && t >= 65.6) { Pi.ergue = 1; Pi.cabeca = -9; }
  if ((T === 'olhaBaixo' || T === 'olhaLimite') && em('28') && Pi && t >= 65.6) { const alvo = T === 'olhaBaixo' ? 0.149 : 0.150; let a = 0, b = 3;
    for (let i = 0; i < 60; i++) { const m = (a + b) / 2; Pi.ergue = m; if (rostoErguido('isaias') >= alvo) b = m; else a = m; } Pi.ergue = b; }
  if (T === 'olhaSemLuz' && em('28') && t >= 65.6) _contra164 = { k: 0.49, quem: ['isaias'] };
  // K7 · a luz encosta (05): a luz longe de Isaías PRECISA acusar; a luz inteira × LUZ_F[0] PRECISA acusar e × LUZ_F[1] não pode acusar
  if (T === 'luzLonge' && em('05') && t > 11.0) { POOLS.p.forEach(m => m.visible = false); CIL_G.G.position.x += 2.5; POCA_G.position.x += 2.5; CIL_G.G.updateMatrixWorld(true); }
  if ((T === 'luzFraca' || T === 'luzFracaOk') && em('05') && t > 11.0) { const f = LUZ_F[T === 'luzFraca' ? 0 : 1];
    POOLS.p.forEach(m => { if (m.visible) m.material.opacity *= f; }); CIL_G.set(CIL_G.o * f); POCA_G.material.opacity *= f; }
  // K15 · o objeto que se transforma (os montes do 15) inteiro, a ≥ 5% da largura: a câmera anda de LADO (bissecção) até a ponta ficar a 4,99% (falha) e a 5,00% (passa)
  if ((T === 'montes499' || T === 'montes500') && em('15')) { cam.updateMatrixWorld(true); const P0 = cam.position.clone(), R = V3(1, 0, 0).applyQuaternion(cam.quaternion);
    const f = s => { cam.position.copy(P0).addScaledVector(R, -s); cam.updateMatrixWorld(true); const m = margemTransf(); return m ? m.mx : NaN; };
    const alvo = T === 'montes499' ? 0.0499 : 0.0500, [a, b] = bissecta(f, alvo, -6, 2); f(T === 'montes499' ? a : b); }
  // K16 · SALTO DE POSE: a troca de pose por LIMIAR (as mãos de Isaías vão de soltas à concha num quadro, em 41,5 s) PRECISA acusar; o limite exato fica na própria K16
  if (T === 'poseLimiar' && em('18') && Pi) Object.assign(Pi.arms, t >= 41.5 ? ikRamo(1, 460, 560, 1) : SOLTO_O);
  // ═════════ [176] os casos das regras próprias (K17–K23): um que PRECISA falhar e um no LIMITE EXATO que não pode acusar ═════════
  // R20 [176] (a luz sobre o OBJETO declarado): a coluna do monte deslocada de lado 1,03 meia-largura do pico (falha) e 1,00 (o limite: passa)
  if ((T === 'luzAlvoFora' || T === 'luzAlvoLimite') && (em('15') || em('16')) && _luzAlvo && t > 34.5) { const A = _luzAlvo, rr = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), f = T === 'luzAlvoFora' ? 1.03 : 1.0;
    for (const k of ['anc1', 'd3']) if (cards[k]) cards[k].m.visible = false;   /* [v181 r3 · c10] o povo fora (nos DOIS casos): só o ramo do ALVO da R20 decide (com a coluna na lenha, d3 a 0,92 m recebia a luz deslocada) */
    const cx = proj(A.x, A.y, A.z)[0], hw = Math.abs(proj(A.x + rr.x * A.r, A.y, A.z + rr.z * A.r)[0] - cx); let s = 0;
    for (let i = 0; i < 40; i++) { CIL176.G.position.set(A.x + rr.x * s, CIL176.G.position.y, A.z + rr.z * s); CIL176.G.updateMatrixWorld(true); const lx = proj(CIL176.G.position.x, A.y, CIL176.G.position.z)[0]; s += (f * hw - (lx - cx)) / hw * A.r * 0.9; }
    CIL176.G.position.set(A.x + rr.x * s, CIL176.G.position.y, A.z + rr.z * s); CIL176.G.updateMatrixWorld(true); }
  // K17 · a luz que desce: começa DENTRO do quadro (luzDentro, falha); desce só 14,99% (falha) e 15,00% (passa) — a câmera sobe/desce (bissecção) até o pico ficar a essa distância
  //   da borda de cima (a frente começa acima dela)
  if ((T === 'desce1499' || T === 'desce1500') && em('15') && _luzDesce) { const L = _luzDesce, alvo = T === 'desce1499' ? 0.1499 : 0.1500, P0 = cam.position.clone(), R = V3(0, 1, 0);
    const f = s => { cam.position.copy(P0).addScaledVector(R, s); cam.updateMatrixWorld(true); const q0 = proj(L.x, L.yb0, L.z), qp = proj(L.x, L.yPico, L.z); return (Math.min(1, q0[1]) - qp[1]) / 2; };
    const [a, b] = bissecta(f, alvo, -40, 40); f(T === 'desce1499' ? a : b); }
  // K18 · as pedras: um cartão (d4) a 7,99 m (falha) e a 8,00 m (passa) da pedra mais perto, no 15, enquanto elas rolam
  if ((T === 'pedraPerto' || T === 'pedraLimite') && em('15') && _pedras && t > 35.0) { const P = _pedras.ps[0].position, d = T === 'pedraPerto' ? 7.99 : 8.0; pessoa('d4', P.x - d, P.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  // K19 · o fogo pequeno na palavra: as chamas encolhidas até 9,99% da altura (falha) e 10,00% (passa)
  if ((T === 'fogoPequeno' || T === 'fogoLimite') && em('16') && _fogo176 && t >= 37.52) { const s0 = CHAMAS176.map(m => m.scale.clone()), alvo = T === 'fogoPequeno' ? 0.0999 : 0.1000;
    const f = k => { CHAMAS176.forEach((m, i) => { m.scale.copy(s0[i]).multiplyScalar(k); m.updateMatrixWorld(true); }); return altObj(CHAMAS176); };
    const [a, b] = bissecta(f, alvo, 0.05, 1.0); f(T === 'fogoPequeno' ? a : b); }
  // K20 · a túnica cortada pela borda: a câmera anda de lado até a túnica ficar a 4,99% (falha) e a 5,00% (passa) da borda
  if ((T === 'tunica499' || T === 'tunica500') && em('21') && _mancha) { cam.updateMatrixWorld(true); const P0 = cam.position.clone(), R = V3(1, 0, 0).applyQuaternion(cam.quaternion);
    const f = s => { cam.position.copy(P0).addScaledVector(R, -s); cam.updateMatrixWorld(true); const c = caixaPlano176(TUN_M); return Math.min(c.mx, c.my); };
    const alvo = T === 'tunica499' ? 0.0499 : 0.0500, [a, b] = bissecta(f, alvo, -1.5, 0); f(T === 'tunica499' ? a : b); }
  if (T === 'tunicaCor' && em('21') && _mancha) _mancha.fundo = ELENCO.a1.manto;   // a túnica da cor da roupa dela (regra 55: falha)
  // K21 · a folha: levada só 33,32% (falha) e 33,34% (passa) até o fim de "vento" — a amplitude do vento em bissecção; e a folha saindo pela borda (falha)
  if ((T === 'folha3332' || T === 'folha3334') && em('23') && _folha && t >= K21_T) { const alvo = T === 'folha3332' ? 0.3332 : 0.3334, a0 = _folha.a;
    const f = amp => { FOLHA_AMP = amp; folhaVento(t); const a = proj(_folha.P0.x, _folha.P0.y, _folha.P0.z), b = proj(_folha.P.x, _folha.P.y, _folha.P.z); return Math.abs(b[0] - a[0]) / 2; };
    const [a, b] = bissecta(f, alvo, 0.05, 0.6); f(T === 'folha3332' ? a : b); }
  if (T === 'folhaFora' && em('23') && _folha && t > 53.5) { FOLHA_AMP = 0.6; folhaVento(t); }
  // K22 · o caminho: no fim do 08 quem anda termina a 0,29 m (falha) e a 0,30 m (passa) da borda
  if ((T === 'caminho29' || T === 'caminho30') && em('08') && _saiCaminho && _saiCaminho.fim) { const z = _saiCaminho.borda + (T === 'caminho29' ? 0.29 : 0.30); mv('d4', cards.d4.m.position.x, z); _saiCaminho.z = z; }
  // K23 · a nuvem: deslocada de lado até a coluna passar 0,01% da largura fora dela (falha) e ficar exatamente na borda (passa); e a nuvem encostada na cabeça (falha)
  if ((T === 'nuvemFora' || T === 'nuvemLimite') && em('26') && _nuvemLuz && _nuvemLuz.o < 0.98) { const M = CIL_G.G.position, alvo = T === 'nuvemFora' ? -0.0001 : 0;
    const f = dx => { NUV176_DX = dx; nuvemEsconde(t, 58.75, 59.3, M, 2.5, M.z + CIL_G.r + 0.05); const cn = caixaObj176(NUV176), rr = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), C = CIL_G,
      a = SP176(V3(M.x - rr.x * C.r, 2.5, M.z - rr.z * C.r)), b = SP176(V3(M.x + rr.x * C.r, 2.5, M.z + rr.z * C.r)); return Math.min(Math.min(a[0], b[0]) - cn.x0, cn.x1 - Math.max(a[0], b[0])) / W; };
    const [a, b] = bissecta(s => -f(s), -alvo, 0, 2.0); f(T === 'nuvemFora' ? b : a); }
  if (T === 'nuvemCabeca' && em('26') && _nuvemLuz) { const M = CIL_G.G.position; nuvemEsconde(t, 58.75, 59.3, M, 1.95, M.z + CIL_G.r + 0.05); }
  // ═════════ [176 · etapa c] o LIMITE EXATO das partes das regras próprias que ainda não tinham par (regra 140): cada par = 1 caso logo do lado errado (PRECISA acusar) e 1 no limite (não pode acusar) ═════════
  //   limite176(f, alvo, a, b) → [s abaixo, s acima] com f(abaixo) < alvo ≤ f(acima), para f crescente OU decrescente em [a, b]
  const limite176 = (f, alvo, a, b, n = 60) => { const up = f(b) >= f(a); let lo = a, hi = b; for (let i = 0; i < n; i++) { const m = (lo + hi) / 2; if ((f(m) >= alvo) === up) hi = m; else lo = m; } return up ? [lo, hi] : [hi, lo]; };
  const camDesloca = (R, s, P0) => { cam.position.copy(P0).addScaledVector(R, s); cam.updateMatrixWorld(true); };
  // K17 (a) · a PONTA DE CIMA da coluna: a câmera sobe até a ponta ficar em y de NDC logo abaixo de 1 (dentro: falha) e em 1 + 1e-7 (fora: passa; a regra acusa y ≤ 1)
  if ((T === 'topoDentro' || T === 'topoLimite') && em('15') && _luzDesce && _luzDesce.o > 0.05) { const L = _luzDesce, P0 = cam.position.clone(), R = V3(0, 1, 0);
    const f = s => { camDesloca(R, s, P0); return proj(L.x, L.yTopo, L.z)[1]; }; const [a, b] = limite176(f, T === 'topoDentro' ? 1 : 1 + 1e-7, 0, 400); f(T === 'topoDentro' ? a : b); }   // a regra acusa y ≤ 1: o limite que passa fica 1e-7 acima (a 1ª posição FORA)
  // K17 (b) · a FRENTE da luz começa em y de NDC 0,9999 (dentro: falha) e em 1 (o limite: passa) — a câmera sobe até a frente baixar a esse ponto
  if ((T === 'frente9999' || T === 'frente10000') && em('15') && _luzDesce && _luzDesce.o > 0.05) { const L = _luzDesce, P0 = cam.position.clone(), R = V3(0, 1, 0);
    const f = s => { camDesloca(R, s, P0); return proj(L.x, L.yb0, L.z)[1]; }; const alvo = T === 'frente9999' ? 0.9999 : 1.0, [a, b] = limite176(f, alvo, 0, 60); f(T === 'frente9999' ? a : b); }
  // K18 (b) · as PEDRAS inteiras: a câmera anda de lado até a pedra mais perto da borda ficar a 2,99% (falha) e a 3,00% (passa)
  if ((T === 'pedraBorda299' || T === 'pedraBorda300') && em('15') && _pedras && t > 35.3) { cam.updateMatrixWorld(true); const P0 = cam.position.clone(), R = V3(1, 0, 0).applyQuaternion(cam.quaternion);
    const m = () => Math.min(..._pedras.ps.filter(p => visivel(p)).map(p => { const c = caixaObj176(p); return c ? c.mx : 1; }));
    const f = s => { camDesloca(R, s, P0); return m(); }, S = f(8) < f(-8) ? 8 : -8, alvo = T === 'pedraBorda299' ? 0.0299 : 0.0300, [a, b] = limite176(f, alvo, 0, S); f(T === 'pedraBorda299' ? a : b); }
  // K19 (b) · a ORIGEM (o pico) no quadro do fogo: a câmera anda de lado até o pico ficar em x de NDC 1 (fora: falha; a regra pede |x| < 1) e logo abaixo de 1 (o limite: passa)
  if ((T === 'origemFora' || T === 'origemLimite') && em('16')) { cam.updateMatrixWorld(true); const P0 = cam.position.clone(), R = V3(1, 0, 0).applyQuaternion(cam.quaternion);
    const f = s => { camDesloca(R, s, P0); return proj(PICO.x, PICO.y, PICO.z)[0]; }; const [a, b] = limite176(f, 1, 0, -40); f(T === 'origemFora' ? b : a); }
  // K20 (b) · a TÚNICA com ≥ 10% da altura: a câmera recua até ela ter 9,99% (falha) e 10,00% (passa)
  if ((T === 'tunicaPeq' || T === 'tunicaAlt10') && em('21') && _mancha) { cam.updateMatrixWorld(true); const P0 = cam.position.clone(), F = V3(0, 0, -1).applyQuaternion(cam.quaternion);
    const f = s => { camDesloca(F, s, P0); return caixaPlano176(TUN_M).alt; }; const alvo = T === 'tunicaPeq' ? 0.0999 : 0.1000, [a, b] = limite176(f, alvo, -40, 0); f(T === 'tunicaPeq' ? a : b); }
  // K20 (c) · a TÚNICA contra a roupa de a1: Δ luminância logo abaixo de 40 (falha) e ≥ 40 com a menor sobra possível em hex (o limite: passa)
  if ((T === 'tunicaCor3999' || T === 'tunicaCor4000') && em('21') && _mancha) { const L = lumHex176(ELENCO[_mancha.k].manto), dir = L + 40 <= 255 ? 1 : -1, hx = v => v.toString(16).padStart(2, '0');
    let abaixo = null, acima = null; for (let v = 0; v < 256; v++) for (let dr = -3; dr <= 3; dr++) for (let dg = -3; dg <= 3; dg++) for (let db = -3; db <= 3; db++) { const r = v + dr, g = v + dg, b = v + db; if ([r, g, b].some(c => c < 0 || c > 255)) continue;
      const c = '#' + hx(r) + hx(g) + hx(b), d = (lumHex176(c) - L) * dir; if (d < 0) continue; if (d < 40 && (!abaixo || d > abaixo[1])) abaixo = [c, d]; if (d >= 40 && (!acima || d < acima[1])) acima = [c, d]; }
    _mancha.fundo = (T === 'tunicaCor3999' ? abaixo : acima)[0]; }
  // K21 (a) · a FOLHA inteira: o vento mais forte até a folha ficar a 1,99% (falha) e a 2,00% (passa) da borda
  if ((T === 'folhaBorda199' || T === 'folhaBorda200') && em('23') && _folha && t > 53.5) { const alvo = T === 'folhaBorda199' ? 0.0199 : 0.0200;
    const f = amp => { FOLHA_AMP = amp; folhaVento(t); FOLHA176.updateMatrixWorld(true); const c = caixaPlano176(FOLHA176); return Math.min(c.mx, c.my); }; const [a, b] = limite176(f, alvo, 0.34, 0.8); f(T === 'folhaBorda199' ? a : b); }
  // K23 · a NUVEM inteira: a câmera desce até a nuvem ficar a 1,99% (falha) e a 2,00% (passa) da borda; e a nuvem baixa até 2,99% (falha) e 3,00% (passa) da altura acima da cabeça
  if ((T === 'nuvemBorda199' || T === 'nuvemBorda200') && em('26') && _nuvemLuz && NUV176.visible) { cam.updateMatrixWorld(true); const P0 = cam.position.clone(), R = V3(0, 1, 0).applyQuaternion(cam.quaternion), M = CIL_G.G.position;
    const f = s => { camDesloca(R, s, P0); nuvemEsconde(t, 58.75, 59.3, M, 2.5, M.z + CIL_G.r + 0.05); NUV176.updateMatrixWorld(true); const c = caixaObj176(NUV176); return Math.min(c.mx, c.my); };
    const alvo = T === 'nuvemBorda199' ? 0.0199 : 0.0200, [a, b] = limite176(f, alvo, 0, -6); f(T === 'nuvemBorda199' ? a : b); }
  if ((T === 'nuvemCab299' || T === 'nuvemCab300') && em('26') && _nuvemLuz && NUV176.visible) { const M = CIL_G.G.position;
    const f = y => { nuvemEsconde(t, 58.75, 59.3, M, y, M.z + CIL_G.r + 0.05); NUV176.updateMatrixWorld(true); const c = caixaObj176(NUV176); let d = 1e9; for (const k of Object.keys(cards)) if (cards[k].m.visible) d = Math.min(d, (SP176(topoCartao(k))[1] - c.y1) / H); return d; };
    const alvo = T === 'nuvemCab299' ? 0.0299 : 0.0300, [a, b] = limite176(f, alvo, 1.9, 3.2); f(T === 'nuvemCab299' ? a : b); }
  // X2 herdada (regra 77, mãos JUNTAS como pose > 6 quadros) com o ora que agora começa no meio do giro (juntaDe): am1 nas mãos postas SEM o ora por 7 quadros (falha) e por 6 (o limite: passa)
  //   [v181 r2 · construtor 4] am1 no 19 agora junta as mãos BAIXAS (juntaB, ORA_B em V: fora da X2, que só conta as duas mãos ERGUIDAS), então o par vai para a1 no 21,
  //   que ainda usa o juntaDe (mãos postas no peito com o ora começando no meio do giro): 7 quadros sem ora de 49,90 s (falha) e 6 (o limite: passa)
  if ((T === 'juntas7' || T === 'juntas6') && em('21') && A1 && t >= 49.9 - 1e-4 && t < 49.9 + (T === 'juntas7' ? 7 : 6) / 30 - 1e-4) delete A1.ora;
  // [v181 r2 · construtor 4] o ora do juntaB (am1 no 19) não isenta nada: sem ele no plano INTEIRO a AUDIT não pode acusar mãos juntas, X nem regra 197
  if (T === 'semOraB' && em('19') && Am) delete Am.ora;
  // ═════════ [v181 r2 · c6] os casos das regras K26–K28 (um que PRECISA falhar e um no LIMITE EXATO que não pode acusar) ═════════
  // K26 (b) · as NUVENS abertas para a luz: o banco esquerdo anda de lado até a coluna passar 0,0001% da largura sobre ele (falha) e até ficar exatamente na borda (o limite: passa)
  if ((T === 'rasgoFora' || T === 'rasgoLimite') && (em('15') || em('16')) && _ceuAbre && _luzDesce && rasgoY176(caixaObj176(NUVL_L), caixaObj176(NUVL_R)) > _luzDesce.yf) {   // [c9] a mesma medida da K26 (rasgoM176: na altura da tela das nuvens)
    const f = dx => { NUVL_DX = dx; ceuAbre176(t); return rasgoM176(caixaObj176(NUVL_L), caixaObj176(NUVL_R)); };
    const [a, b] = limite176(f, T === 'rasgoFora' ? -0.0001 : 0, 0, 3); f(T === 'rasgoFora' ? a : b); }
  // K26 (a) · os bancos de nuvem INTEIROS: a câmera anda de lado até o mais perto da borda ficar a 1,99% (falha) e a 2,00% (passa)
  if ((T === 'rasgoBorda199' || T === 'rasgoBorda200') && (em('15') || em('16')) && _ceuAbre) { cam.updateMatrixWorld(true); const P0 = cam.position.clone(), R = V3(1, 0, 0).applyQuaternion(cam.quaternion);
    const f = s => { camDesloca(R, s, P0); const l = caixaObj176(NUVL_L), r = caixaObj176(NUVL_R); return Math.min(l.mx, r.mx, l.my, r.my); }, S = f(8) < f(-8) ? 8 : -8, alvo = T === 'rasgoBorda199' ? 0.0199 : 0.0200, [a, b] = limite176(f, alvo, 0, S); f(T === 'rasgoBorda199' ? a : b); }
  // K27 · a poça de luz alcançando o povo: a poça anda para trás até o pé do mais longe ficar a 1,0001 do raio dela (falha) e a 1,0 (o limite: passa)
  if ((T === 'pocaLonge' || T === 'pocaLimite') && (em('15') || em('16')) && POCA176.visible) { const z0 = POCA176.position.z;
    const f = dz => { POCA176.position.z = z0 + dz; POCA176.updateMatrixWorld(true); let d = 0; for (const k of Object.keys(cards)) if (cards[k].m.visible) { const p = cards[k].m.position, q = POCA176.position; d = Math.max(d, Math.hypot((p.x - q.x) / POCA176.scale.x, (p.z - q.z) / POCA176.scale.y)); } return d; };
    const [a, b] = limite176(f, T === 'pocaLonge' ? 1.0001 : 1.0, 0, -40); f(T === 'pocaLonge' ? b : a); }
  // [v181 r3 · c9] K27 (b) · o CONTRASTE da poça: a poça de luz GRANDE da r2 (9 × 26 m, o chão inteiro clareia) PRECISA acusar; os limites 40 e 39,99 ficam na própria K27b (TESTE)
  // K28 · a pedra opaca: opacity 0,999 (falha) e 1,000 (o limite: passa); a pedra translúcida de verdade (falha); a poeira NA FRENTE dela (falha) e à MESMA distância (o limite: passa)
  if ((T === 'pedra999' || T === 'pedra1000') && em('15') && _pedras) { const m = _pedras.ps[0].material; m.transparent = false; m.opacity = T === 'pedra999' ? 0.999 : 1; }
  if (T === 'pedraFantasma' && em('15') && _pedras) { const m = _pedras.ps[0].material; m.transparent = true; m.opacity = 0.6; }
  if ((T === 'pedraPoeira' || T === 'pedraPoeiraLimite') && em('15') && _pedras) { const P = _pedras.ps[0], d = cam.position.distanceTo(P.position), v = P.position.clone().sub(cam.position).normalize(), Q = T === 'pedraPoeira' ? cam.position.clone().addScaledVector(v, d - 0.5) : P.position.clone(); fumo(Q.x, Q.y, Q.z, T === 'pedraPoeira' ? 3.0 : 0.4, 0.6); }
}
if (TESTE) testePre176(TESTE);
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
  for (const [k] of vis) { const po = _pose[k] || {}, dv = deslCabeca(po); let s = [0, 0, 0], n = 0, ok = true;   /* [105 revisão] a bochecha REAL da pose (aceno + queixo − ergue): com a cabeça baixa a amostra antiga caía fora do rosto */
    for (const sd of [-1, 1]) { const es = 1 - 0.42 * Math.min(1, po.estreita || 0), gi = Math.max(-1, Math.min(1, po.gira || 0)), ga = Math.abs(gi), gs = gi < 0 ? -1 : 1, ss = sd * gs; const P = po.perfil ? poseCartao(k, ...rotCab(po, es * (sd < 0 ? 0 : 60 * po.perfil) + (po.nega || 0), dv - 130 + (sd < 0 ? 10 : 0))) : poseCartao(k, ...rotCab(po, es * gs * (ss < 0 ? -105 + 80 * ga : 105 + 15 * ga) + (po.nega || 0), dv - 130 + (ss > 0 ? 30 * ga : 0))), q = proj(P.x, P.y, P.z);   /* [v181 r3 · c10] contínua e espelhada (gira < 0) */ if (q[2] >= 1 || Math.abs(q[0]) > 0.98 || Math.abs(q[1]) > 0.98) { ok = false; break; }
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


if (TESTE) window.__ev = s => eval(s);   // [110] só para depurar (node ev.mjs … dbg)
