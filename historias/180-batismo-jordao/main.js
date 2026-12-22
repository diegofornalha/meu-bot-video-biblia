// 180 · Mateus 3,1-17 — JOÃO BATISTA no deserto e no JORDÃO, e o BATISMO DE JESUS (narração 181_joao-batista-batiza-jordao.mp3, 79,92 s; a última palavra termina em 80,00)
//   — estilo Cartoon 3D. Entrega: video/v185.
// A cena: João (a roupa de pelos de 126) sozinho no deserto da Judeia; ele prega e o povo comenta; a galera chega ao Jordão e é batizada (a mão no ombro, o mergulho
//   curto com os olhos sempre fora da água); os fariseus e o saduceu chegam e João os corta (a palma para cima, sério, sem raiva: eles recuam espantados — nenhuma
//   cobra, nenhum traço de \"mau\" na aparência, a pele na mesma faixa dos outros); o FRUTO (figos num galho baixo), o MACHADO encostado na raiz (parado, sem golpe), a
//   água nas mãos em concha, o braço que aponta para longe (\"vem alguém maior\"), a PENEIRA (os grãos caem, a palha voa; o \"fogo\" é só um brilho quente atrás dele);
//   Jesus chega andando e entra na água, João resiste (mão no peito, palma para Jesus), Jesus fala, João cede; o batismo (a mão no ombro, o mergulho curto) e Jesus
//   SAI da água; o céu se ABRE (as nuvens se afastam) e a COLUNA de luz suave desce até ele (Deus só como luz: nunca disco, sol ou auréola); a POMBA branca desce e paira
//   acima dele; a voz: todos erguem o rosto; o silêncio: todos parados olhando; o fim: Jesus de perto, sereno.
// Sem texto, letras ou números. Nada de violência, nada sensual (roupas inteiras na água), nada assustador.
// Base: 151-tentacao-deserto (APROVADA, v152: a montagem da família 104 → … → 145 → 151, com TODAS as checagens dela) + as partes [180]. Casos que PRECISAM falhar:
//   testeQuebra() (?teste=…), em partes/testes.sh. A montagem: partes/montar.py. Os tempos: partes/tempos_180.json (o _timestamps.json, conferido com silencedetect).

import * as THREE from './vendor/three.module.js';
import { drawRobed, INK, desenhaSaco } from './toon2.js';

const W = 1080, H = 1920, DUR = 80.72;   // [180] áudio (79,92) + respiro de 0,8 s do render.sh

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
const brilhoCv = (r, g2, b) => { const c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, `rgba(${r},${g2},${b},1)`); gr.addColorStop(1, `rgba(${r},${g2},${b},0)`); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c; };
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
const mkPool = (n, cor, suave) => { const cv = (suave ? brilhoSuaveCv : brilhoCv)(...cor); return Array.from({ length: n }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(cv)); m.visible = false; scene.add(m); return m; }); };
const brilhoSuaveCv = (r, g2, b) => { const c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 62); for (let i = 0; i <= 32; i++) { const x = i / 32, u = Math.min(1, (1 - x) / 0.5), a = u * u * (3 - 2 * u); gr.addColorStop(x, `rgba(${r},${g2},${b},${a.toFixed(4)})`); } g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c; };   // [145] o degradê suave da luz do Pai (montar.py)
const POOLS = { q: mkPool(70, [255, 214, 140]), b: mkPool(70, [236, 244, 255]), p: mkPool(14, [255, 236, 170], true), e: mkPool(14, [214, 232, 255]) };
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
// [180] o elenco da 145 (aprovada, os mesmos cartões, para a AUDIT e os testes herdados) + JOÃO BATISTA (o cartão APROVADO da 126-martirio-joao: a roupa de PELOS
//   de camelo com o cinto de couro, cabelo e barba longos) e os FARISEUS e o SADUCEU (fa1, fa2, sa1): túnicas ricas com barra dourada, o turbante SIMPLES dos figurantes
//   (o de moco/colega, sem o nó em disco 'turbante2' e sem 'turbanteAlto': aviso de 21/12), barba; a pele na MESMA faixa dos outros (P8: nenhum 'mau' marcado pela cor)
// [145] o elenco da 139 (aprovada) + NATANAEL e FILIPE. [128] o POBRE com a juta mais ESCURA ('#76604a', era '#a48a62'): o pão partilhado (lum ~155) precisa de ≥ 40 de diferença da roupa de quem o recebe (regra 55)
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
  // [145] NATANAEL (túnica terracota, barba curta escura: o cartão comum de túnica e barba de 108/137, sem adereço) e FILIPE (moço sem barba, túnica azul) — na MESMA faixa
  //   de pele dos outros (P5: nenhuma cor marca quem desconfia); nenhum adereço religioso ou étnico
  // [rev 1 da v146] NATANAEL: a pele IGUAL à de Filipe (#d4a27a; era #c8946c, o mais escuro da cena justo no papel do desconfiado) e SEM BARBA: com a barba (o bloco escuro
  //   até v 448/452 do cartão) as MÃOS POSTAS pedidas pelo revisor (punhos em v 490–520, antebraços ≥ 30°, palmas de dedos para cima) ficavam a < 3% da barba (W13/B3,
  //   regras 3/132/183) em qualquer escala ≤ 50%: sem ela, o queixo é o limite e as palmas cabem. A boca em "O" do espanto também passa a aparecer inteira.
  //   O cabelo castanho-médio (o de Filipe é quase preto) separa os dois moços nos planos de grupo, além da túnica (terracota × azul)
  natanael: { pele: '#d4a27a', manto: '#a0583a', barra: '#e8d8b0', faixa: '#5a4a3a', cabelo: '#6a4228', estilo: 'curto' },
  filipe: { pele: '#d4a27a', manto: '#4a6a9a', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#3a2a1e', estilo: 'curto' },
  // [180] JOÃO BATISTA (de 126, aprovado): roupa de pelos de camelo, cinto de couro, cabelo e barba longos
  joao: { pele: '#c9946a', manto: '#8a6440', pelos: true, faixa: '#4a2c18', cabelo: '#2a1a10', estilo: 'longo', barba: '#2a1a10' },
  // [180] os FARISEUS (fa1, fa2) e o SADUCEU (sa1): roupa fina e escura com barra DOURADA, turbante claro simples (fa1, fa2) ou cabeça descoberta com capa (sa1); pele CLARA
  //   como a de Jesus e dos figurantes (nada de pele mais escura para quem é repreendido)
  fa1: { pele: '#c99a72', manto: '#3a4a8a', barra: '#e8c86a', faixa: '#e8c86a', cabelo: '#2a1d16', estilo: 'curto', barba: '#4a3424', turbante: '#f2ead8' },
  fa2: { pele: '#c4906a', manto: '#6a3a5a', barra: '#e8c86a', faixa: '#e8c86a', cabelo: '#c8c4bc', estilo: 'curto', barba: '#d8d4cc', turbante: '#ece4d4', rugas: true },
  sa1: { pele: '#c8946c', manto: '#5a4a2a', barra: '#e8c86a', faixa: '#c8a050', capa: '#2a3a5a', cabelo: '#3a2a1e', estilo: 'curto', barba: '#3a2a1e' },
  anjo1: { luz: true, luzHalo: false, luzContorno: '#b8862a', pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },   // [rev 1] o anjo aprovado de 092 (luz branca, contorno dourado) + asas de pena
  anjo2: { luz: true, luzHalo: false, luzContorno: '#b8862a', pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },
};
const DISC = [];
const HD = { joao: 2.4, fa1: 2.4, fa2: 2.4, sa1: 2.4, natanael: 2.4, filipe: 2.4, jesus: 2.4, pedro: 2.4, rei: 2.4, servo: 2.4, colega: 2.4, guarda: 2.0, s1: 2.0, s2: 2.0, sabio: 2.4, homem: 2.4, vizinho: 2.4, falador: 2.4, paulo: 2.4, fiel: 2.4, vizinha: 2.0, moco: 2.0, pobre: 2.0, povo1: 2.4, povo2: 2.0, anjo1: 1.4, anjo2: 1.4 };
// [regras 109/120] as quinas verticais das casas da rua de Roma (a praça de 099) e as TORRES da muralha entram na AUDIT da aresta sobre a cabeça
const CASAS_A = [...CASAS_P, ...MURALHA_A, [PORTA_J[0], PORTA_J[1] + 0.03, 0.9, 2.1, 0.05]];   // [rev 1] + o BATENTE da porta da rua de Roma (o vão escuro: aresta vertical, regra 109)
// ═════════ [145] a FIGUEIRA à beira da ESTRADA (MX, a estrada de 108/128/133/137/139, aprovada) — montada SÓ com as peças das árvores já aprovadas (regra 191):
//   o tronco e os galhos em cilindro da MOSTARDEIRA de 104 e do SICÔMORO (figueira brava) de 045, e a copa LARGA e ALTA de esferas achatadas nos três verdes do sicômoro
//   (nada de cone, nada de tufo: a copa é mais larga que alta, com o tronco e os galhos à vista). A copa se estende para a DIREITA do tronco: Natanael fica DEBAIXO dela,
//   com o tronco 1,45 m à esquerda dele (longe da cabeça: regra 109) e a copa bem acima do topo da cabeça (regra 174, T2). Registrada no CENARIO (tipo 'figueira', com o tronco)
//   como toda árvore: o plano a tira quando a borda a cortaria (regra 68) e a AUDIT confere a copa atrás das cabeças (T2) e o tronco (regra 120) ===
const FIGT = [MX - 11.5, -1.5];                      // o pé do tronco (Natanael fica 1,45 m à DIREITA dele, 1,9 m à frente)
const FIGUEIRA = grupoCen('figueira', [[V3(FIGT[0], 0, FIGT[1]), V3(FIGT[0] - 0.12, 3.3, FIGT[1]), 0.27]]);
{ const casca = toon('#8a6a48'), casca2 = toon('#7a5a3a'), folha = [toon('#5f8f3e'), toon('#6f9f48'), toon('#4f7f36')];
  const [x, z] = FIGT;
  add(FIGUEIRA, new THREE.Mesh(cil(0.17, 0.27, 3.3, 12), casca), x - 0.06, 1.65, z, 0.025).rotation.z = 0.04;
  // os galhos (de 104/045): três braços que saem do alto do tronco e somem dentro da copa; o maior vai para a DIREITA, por cima de onde Natanael fica
  for (const [dx, y, rz, L, r] of [[0.7, 3.65, -1.05, 1.7, 0.12], [-0.35, 3.75, 0.8, 1.1, 0.1], [0.15, 3.95, -0.15, 1.1, 0.1]]) add(FIGUEIRA, new THREE.Mesh(cil(r * 0.6, r, L, 9), casca2), x + dx, y, z, 0.015).rotation.z = rz;
  // a copa LARGA e ALTA (as esferas achatadas do sicômoro de 045, 1,15 × 0,78), atrás do tronco: 3,05 m de largura (cabe inteira no quadro vertical com Natanael ≥ 25%), de 3,5 m a 5,5 m de altura (a copa 1,5× mais larga que alta) (bem acima das cabeças:
  //   nos closes debaixo dela a copa fica ACIMA do quadro, nunca cortada pela borda: regra 68). Duas esferas a mais na FRENTE e ATRÁS do tronco (z +0,75 e −1,25) dão
  //   corpo em profundidade: vista de lado (11b, pela estrada) a copa continua mais larga que alta, como uma árvore de verdade e não uma fatia
  for (const [dx, y, dz, r, c] of [[1.45, 4.0, -0.3, 0.65, 0], [0.7, 4.45, -0.5, 0.9, 1], [-0.05, 4.15, -0.4, 0.7, 2], [1.1, 4.95, -0.7, 0.7, 2], [0.3, 5.0, -0.8, 0.68, 0], [0.55, 3.95, 0.05, 0.62, 0], [0.65, 4.25, 0.75, 0.62, 1], [0.45, 4.45, -1.25, 0.7, 2], [1.7, 3.9, 0.95, 0.62, 1]])   // [rev 1] + uma esfera na FRENTE e à direita (dx 1,7, z +0,95): vista da câmera baixa do 01 a copa cobre Natanael (antes ele ficava na beira dela)
    add(FIGUEIRA, new THREE.Mesh(esfera(r, 16, 12), folha[c]), x + dx, y, z + dz, 0.035).scale.set(1.15, 0.78, 1); }
// [145] as árvores do monte que ficariam ATRÁS da figueira nos planos dela (a oliveira de MX − 9,5 / −9,5, a de MX − 15 / −3 e o arbusto de MX − 5,2 / −4,4): duas copas sobrepostas não
//   leem como uma árvore só. Só elas saem (o resto do monte fica igual)
for (const c of CENARIO) { if (c.g === FIGUEIRA) continue; let x = null, z = null; c.g.traverse(m => { if (m.isMesh && x === null) { x = m.position.x; z = m.position.z; } });
  if (x !== null && ((Math.abs(x - (MX - 9.5)) < 1.2 && Math.abs(z + 9.5) < 1.2) || (Math.abs(x - (MX - 5.2)) < 0.8 && Math.abs(z + 4.4) < 0.6) || (Math.abs(x - (MX - 15.0)) < 1.2 && Math.abs(z + 3.0) < 1.2))) { c.g.visible = false; c.fora = true; } }
// as arestas do tronco também entram na AUDIT da aresta sobre a cabeça (regras 109/120: a caixa do tronco, de pé)
CASAS_A.push([FIGT[0] - 0.06, FIGT[1], 0.54, 3.3, 0.54]);
// [145, de 139 rev · regras 68/179] a ALDEIA ao longe à direita do monte (MX + 34, z −70) e a FORTALEZA à esquerda (MX − 62, z −74) saem: nos planos desta estrada
//   (vistos de vários ângulos) elas entravam CORTADAS pela borda, as janelas da aldeia liam como letras e o portão escuro da fortaleza era um vão sem contexto
{ const some = []; scene.traverse(o => { if (!o.isMesh || !o.geometry || o.parent !== scene) return; const p = o.position;
    if ((p.x > MX + 20 && p.x < MX + 50 && p.z < -60 && p.z > -82 && p.y < 8 && o.geometry.type === 'BoxGeometry') || (p.x > MX - 85 && p.x < MX - 39 && p.z < -62 && p.z > -88 && p.y < 9)) some.push(o); });
  for (const o of some) o.visible = false; }
// ═════════ [151] LUGARES da tentação (longe dos outros no mundo: nenhum chão invade outro) ═════════
//   DESERTO (x = 3200): areia clara com grão, dunas baixas ao fundo (sem contorno, uma cor), pedras soltas longe das cabeças e o MONTINHO de pedras redondas e achatadas
//     que LEMBRAM pães (pedra bege-acinzentada, sem casca dourada: a pedra nunca vira pão na tela — Jesus não faz o milagre).
//   TEMPLO (x = 2600): o alto do templo = uma plataforma de pedra lavrada (blocos claros) com a cornija, 15 m acima do PÁTIO da cidade santa (casas de barro lisas,
//     sem janelas pintadas: as janelas liam como letras na 145), muralha e morros ao longe.
//   O MONTE ALTO = o PENHASCO de 108 (x = 2000, aprovado), com os REINOS no vale: cidades de muralha pequenas com cúpulas douradas (a "glória") espalhadas no vale.
const DSX = 3200, TPX = 2600;
const DES_Y = 0;
{ add(scene, new THREE.Mesh(box(300, 0.06, 300), toon('#ffffff', { map: terraTx('#e2c48e', 44) })), DSX, 0, -30, 0);
  const duna = toon('#d9b57c');
  for (let i = 0; i < 9; i++) add(scene, new THREE.Mesh(elipG(22 + rnd(i * 3.1) * 16, 3.5 + rnd(i * 5.3) * 3.5, 14), duna), DSX + (i - 4) * 30 + (rnd(i * 7.7) - 0.5) * 10, 0, -70 - rnd(i * 2.9) * 30, 0);
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(elipG(30 + rnd(i * 4.4) * 20, 5 + rnd(i * 6.6) * 4, 16), toon('#cfa870')), DSX + (i - 2.5) * 48, 0, -130 - rnd(i * 1.7) * 20, 0);
  // pedras soltas (longe da linha das cabeças: ao fundo e dos lados)
  for (const [dx, dz, r, i] of [[-6.5, -7, 0.55, 1], [5.8, -9, 0.7, 2], [-11, -4, 0.45, 3], [9.5, -3.5, 0.5, 0], [-3.2, -14, 0.6, 2], [12, -16, 0.8, 1]]) rocha(DSX + dx, dz, r, i, 0.6);
}
// o MONTINHO de pedras que lembram pães (06): 5 pedras redondas e achatadas, bege-acinzentadas, com um vinco suave (pedra lisa, nunca casca)
const PEDRAS_PAO = new THREE.Group(); scene.add(PEDRAS_PAO);
const PP = V3(DSX + 0.62, 0, 1.35);
{ const mats = [toon('#c4ad8a'), toon('#b9a07c'), toon('#cdb894')];
  [[0, 0, 0, 0.19, 0], [0.33, 0, 0.06, 0.16, 1], [-0.3, 0, 0.1, 0.17, 2], [0.12, 0.1, -0.05, 0.15, 1], [-0.12, 0, -0.22, 0.15, 0]].forEach(([dx, dy, dz, r, c], i) => {
    const m = add(PEDRAS_PAO, new THREE.Mesh(elipG(r, r * 0.42, r * 0.9, 16, 10), mats[c]), PP.x + dx, r * 0.42 + dy, PP.z + dz, 0.012); m.rotation.y = i * 1.3; }); }
// ——— o TEMPLO (x = 2600) ———
const TEMPLO_H = 15.0, TEMPLO_Z = 1.3;   // a beira do alto do templo em z = 1,3; o pátio 15 m abaixo
const TEMPLO_G = new THREE.Group(); scene.add(TEMPLO_G); const CASAS_PATIO = [];   // (as casas perto do pé da muralha: a AUDIT BA do 11)
{ const pedraLav = toon('#ffffff', { map: blocoTx('#e8d8b0', 6) });
  add(TEMPLO_G, new THREE.Mesh(box(60, TEMPLO_H, 40), pedraLav), TPX, -TEMPLO_H / 2 - 0.05, TEMPLO_Z - 20, 0.05);
  add(TEMPLO_G, new THREE.Mesh(box(60, 0.06, 40), toon('#ffffff', { map: pisoTx('#e6d4aa', 'rgba(150,120,80,.35)', 12) })), TPX, -0.03, TEMPLO_Z - 20 - 0.01, 0);
  add(TEMPLO_G, new THREE.Mesh(box(60, 0.35, 0.5), toon('#d8b868')), TPX, -0.55, TEMPLO_Z + 0.1, 0.02);   // a cornija dourada logo abaixo da beira
  // o PÁTIO e a cidade santa lá embaixo
  add(TEMPLO_G, new THREE.Mesh(box(300, 0.1, 300), toon('#ffffff', { map: terraTx('#c8a46c', 50) })), TPX, -TEMPLO_H - 0.05, 100, 0);
  const cores = ['#efe0c0', '#e8d4ac', '#f2e6cc', '#e2caa0', '#dcc49a'], barroL = c => toon(c);
  for (let i = 0; i < 46; i++) { const x = TPX + (rnd(i * 3.7) - 0.5) * 120, z = 10 + rnd(i * 5.9) * 90; if (Math.abs(x - TPX) < 12) continue;   // (nenhuma casa no corredor atrás da cabeça dele nos planos 09/11: regra 109)
    const w = 2.2 + rnd(i) * 2, h = 2.4 + rnd(i * 1.3) * 2.2, d = 2.2 + rnd(i * 2.1) * 2;
    add(TEMPLO_G, new THREE.Mesh(box(w, h, d), barroL(cores[i % 5])), x, -TEMPLO_H + h / 2, z, 0.04);
    add(TEMPLO_G, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, -TEMPLO_H + h + 0.1, z, 0.03); }
  // [r1 · bloq. 5] casas PERTO do pé da muralha (z 3–14), lá embaixo: no 11 (de cima, além da beira) elas dão a ESCALA da queda; nos planos 09/12 (de trás, mais
  //   baixos) a beira da plataforma as esconde (só aparece o que está além de z ≈ 22)
  for (let i = 0; i < 9; i++) { const x = TPX - 8 + i * 2.1 + (rnd(i * 9.1) - 0.5) * 0.8, z = 3.2 + rnd(i * 4.3) * 10, w = 1.8 + rnd(i * 2.2) * 1.2, h = 2.0 + rnd(i * 3.3) * 1.6, d = 1.8 + rnd(i * 5.1) * 1.2;
    CASAS_PATIO.push(add(TEMPLO_G, new THREE.Mesh(box(w, h, d), barroL(cores[i % 5])), x, -TEMPLO_H + h / 2, z, 0.04));
    add(TEMPLO_G, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, -TEMPLO_H + h + 0.1, z, 0.03); }
  // a muralha da cidade ao longe (lá embaixo) e os morros
  for (let i = 0; i < 6; i++) add(TEMPLO_G, new THREE.Mesh(elipG(30 + rnd(i * 3) * 12, 10 + rnd(i * 5) * 5, 14), MORRO_M), TPX + (i - 2.5) * 45, -TEMPLO_H, 160 + rnd(i * 7) * 20, 0);
}
// ——— os REINOS no vale do penhasco (PH = 2000; o vale 26 m abaixo, z > 1,3): cidades pequenas de muralha com CÚPULAS DOURADAS, a "glória" ———
const REINOS = [];   // [grupo, cúpula] de cada reino
{ for (const [dx, dz, s] of [[-22, 46, 0.55], [4, 62, 0.62], [44, 58, 0.5], [-36, 86, 0.6], [20, 96, 0.55]]) {
    const G = new THREE.Group(); scene.add(G); G.position.set(PH + dx, -26, dz); G.scale.setScalar(s);
    const muro = toon('#ffffff', { map: blocoTx('#e6cc94', 2), emissive: new THREE.Color('#d8a028'), emissiveIntensity: 0 });   // [r1 · bloq. 6] a cidade INTEIRA acende na glória
    add(G, new THREE.Mesh(box(22, 4.2, 22), muro), 0, 2.1, 0, 0.06);
    for (const [tx, tz] of [[-11, -11], [11, -11], [-11, 11], [11, 11]]) add(G, new THREE.Mesh(box(2.6, 6.5, 2.6), muro), tx, 3.25, tz, 0.05);
    add(G, new THREE.Mesh(box(9, 6, 9), toon('#f2e6cc')), 0, 7, 0, 0.05);
    const cup = add(G, new THREE.Mesh(new THREE.SphereGeometry(4.2, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), toon('#f2c230', { emissive: new THREE.Color('#a87810'), emissiveIntensity: 0.35 })), 0, 10, 0, 0.05);
    for (const [hx, hz] of [[-6, 4], [6, -5], [5, 6], [-5, -6]]) add(G, new THREE.Mesh(box(4, 3 + (hx > 0 ? 1 : 0), 4), toon('#efe0c0')), hx, 5.5, hz, 0.04);
    REINOS.push([G, cup, muro]); } }
// as casas do vale nunca ficam no mesmo lugar de uma árvore do vale (as árvores ficam; os reinos são poucos e espalhados)
// ═════════ [180] o JORDÃO (x = 4400, longe dos outros lugares: nenhum chão invade outro) ═════════
//   A margem de areia clara (a mesma areia com grão do deserto de 151) na frente (z > 0,5), o RIO largo e calmo (água azul com textura que CORRE: R1/R2 da base) de
//   z 0,5 a z −8,5, a outra margem com juncos e palmeiras, e as colinas do deserto da Judeia ao fundo, dos DOIS lados (o plano 20 olha para a margem de cá).
//   Quem está NA ÁGUA tem o cartão mais baixo (os pés a JY m): a superfície da água esconde as pernas (a câmera fica sempre acima da água).
//   Peças próprias (só formas simples já usadas: cilindro, esfera, caixa; a pomba é o desenho 2D de 003/020 SEM o brilho pintado):
//   a ÁRVORE de frutos na margem (os figos roxos num galho baixo: \"fruto\"), o MACHADO encostado na RAIZ (o cabo de pé, a lâmina no chão: sem golpe),
//   a PENEIRA de João (aro de vime, o trigo dourado dentro), os grãos e a PALHA que voa, as GOTAS e os ANÉIS na água, as NUVENS que se abrem e a POMBA.
const JX = 4400, JY = -0.75, RIO_Z = [-8.5, 0.5];
{ // o chão das DUAS margens (nenhum chão debaixo do rio: a água não briga com ele — sem z-fighting e sem polygonOffset, que fazia a água esconder a base da luz)
  add(scene, new THREE.Mesh(box(300, 0.06, 150), toon('#ffffff', { map: terraTx('#e2c48e', 22) })), JX, 0, RIO_Z[1] + 75, 0);
  add(scene, new THREE.Mesh(box(300, 0.06, 150), toon('#ffffff', { map: terraTx('#e2c48e', 22) })), JX, 0, RIO_Z[0] - 75, 0);
  // a beira molhada da margem de cá (faixa um pouco mais escura, sem contorno)
  add(scene, new THREE.Mesh(box(300, 0.012, 0.45), toon('#c9a874')), JX, 0.036, RIO_Z[1] + 0.2, 0);
  // as colinas do deserto ao fundo (as duas direções) — uma cor, sem contorno (as de 151)
  const duna = toon('#d9b57c');
  for (let i = 0; i < 9; i++) add(scene, new THREE.Mesh(elipG(22 + rnd(i * 3.1) * 16, 3.5 + rnd(i * 5.3) * 3.5, 14), duna), JX + (i - 4) * 30 + (rnd(i * 7.7) - 0.5) * 10, 0, -70 - rnd(i * 2.9) * 30, 0);
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(elipG(30 + rnd(i * 4.4) * 20, 5 + rnd(i * 6.6) * 4, 16), toon('#cfa870')), JX + (i - 2.5) * 48, 0, -130 - rnd(i * 1.7) * 20, 0);
  for (let i = 0; i < 9; i++) add(scene, new THREE.Mesh(elipG(22 + rnd(i * 3.7) * 16, 3.5 + rnd(i * 5.9) * 3.5, 14), duna), JX + (i - 4) * 30 + (rnd(i * 8.3) - 0.5) * 10, 0, 70 + rnd(i * 3.3) * 30, 0);
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(elipG(30 + rnd(i * 4.9) * 20, 5 + rnd(i * 6.1) * 4, 16), toon('#cfa870')), JX + (i - 2.5) * 48, 0, 130 + rnd(i * 1.9) * 20, 0);
}
// o RIO: a superfície com a textura de 093 (aprovada) que corre rio abaixo
const aguaJ180 = textura('#3a8ad0', g => { for (let i = 0; i < 140; i++) { g.strokeStyle = `rgba(${rnd(i) > .5 ? '220,240,255' : '30,80,150'},${.25 + rnd(i * 3) * .25})`; g.lineWidth = 4 + rnd(i * 7) * 4; const x = rnd(i * 5) * 512, y = rnd(i * 11) * 512; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 20, y - 8, x + 44, y); g.stroke(); } }, 1);
aguaJ180.repeat.set(60, 2);
const RIO180 = new THREE.Mesh(new THREE.PlaneGeometry(300, RIO_Z[1] - RIO_Z[0]), toon('#ffffff', { map: aguaJ180 }));
RIO180.rotation.x = -Math.PI / 2; RIO180.position.set(JX, 0.045, (RIO_Z[0] + RIO_Z[1]) / 2); RIO180.userData.base = '#3a8ad0'; scene.add(RIO180);
const AGUA_Y = 0.045;
// os JUNCOS (tufos de folhas finas verdes, baixos, ≤ 0,9 m) nas duas beiras, longe da linha das cabeças; registrados no CENARIO (o plano tira o que a borda cortaria)
function junco180(x, z, s = 1) { const G = grupoCen('arbusto'); for (let k = 0; k < 7; k++) { const a = (k - 3) * 0.16, h = (0.55 + 0.35 * rnd(k * 3.1 + x)) * s; const m = add(G, new THREE.Mesh(new THREE.ConeGeometry(0.025 * s, h, 4), toon(['#5f8f3e', '#6f9f48', '#4f7f36'][k % 3])), x + Math.sin(a) * h * 0.3 + (k - 3) * 0.05 * s, h / 2, z + (rnd(k * 1.7) - 0.5) * 0.2, 0.012); m.rotation.z = -a; } return G; }
for (let i = 0; i < 8; i++) { const dx = (i < 4 ? -9 - i * 2.3 : 7.5 + (i - 4) * 2.3) + (rnd(i * 3.3) - 0.5) * 0.6; junco180(JX + dx, RIO_Z[0] - 0.55 - rnd(i * 5.1) * 0.4, 0.9 + rnd(i * 2.2) * 0.3); }   // (só longe dos dois lados: um tufo atrás de uma cabeça lê cabelo, regra 174)
for (const [dx, dz] of [[-9.5, 0.95], [-12.5, 1.0], [8.4, 0.9], [10.6, 1.1], [13.0, 0.95]]) junco180(JX + dx, dz, 1.0);
// as PALMEIRAS da outra margem (de 151/base, aprovadas) e algumas da margem de cá, longe
for (const [dx, dz, h] of [[-14, -13, 5.2], [-8.5, -16, 4.6], [9, -14.5, 5.0], [14, -17, 5.6], [19, -13.5, 4.8], [-21, -17, 5.0], [27, -16, 5.0]]) palmeira(JX + dx, dz, h);   // (nenhuma atrás de onde João e Jesus ficam: regra 174)
for (const [dx, dz, h] of [[-13, 14, 5.0], [-4.5, 17, 4.6], [6.5, 15.5, 5.2], [15, 18, 4.8]]) palmeira(JX + dx, dz, h);
for (const [dx, dz, r, i] of [[-5.2, 3.6, 0.35, 1], [6.8, 4.4, 0.4, 2], [-10.5, 6.5, 0.5, 3], [12.5, 7.0, 0.55, 0], [-3.5, -12, 0.5, 2], [8.5, -11, 0.45, 1]]) rocha(JX + dx, dz, r, i, 0.6);
// ——— a FIGUEIRA PEQUENA na margem de cá (à direita de João, junto da água): o tronco e a copa das árvores aprovadas (cilindro + esferas achatadas), BAIXA (2,1 m: cabe
//     INTEIRA nos planos dela, regra 68), um GALHO BAIXO voltado para o rio com os FIGOS roxos ("fruto", 08); as RAÍZES saem do pé do tronco e o MACHADO fica encostado
//     nelas (10: o cabo de pé no tronco, a lâmina no chão — nada de golpe)
const ARV180_P = [JX + 1.85, 1.1];
const ARV180 = grupoCen('figueira', [[V3(ARV180_P[0], 0, ARV180_P[1]), V3(ARV180_P[0] + 0.03, 1.05, ARV180_P[1]), 0.13]]);
const FIGOS180 = new THREE.Group(); ARV180.add(FIGOS180);
{ const [x, z] = ARV180_P, casca = toon('#8a6a48'), casca2 = toon('#7a5a3a'), folha = [toon('#5f8f3e'), toon('#6f9f48'), toon('#4f7f36')];
  add(ARV180, new THREE.Mesh(cil(0.09, 0.14, 1.1, 12), casca), x, 0.55, z, 0.02).rotation.z = -0.03;
  // as raízes: três cilindros deitados saindo do pé (o machado encosta na da frente-esquerda)
  for (const [a, L] of [[2.5, 0.42], [0.5, 0.38], [4.4, 0.36]]) { const r = add(ARV180, new THREE.Mesh(cil(0.025, 0.06, L, 8), casca2), x + Math.cos(a) * L * 0.45, 0.045, z - Math.sin(a) * L * 0.45, 0.012); r.rotation.order = 'YZX'; r.rotation.set(0, a, Math.PI / 2 - 0.2); }
  // a copa (esferas achatadas, de 1,05 a 2,1 m)
  for (const [dx, y, dz, r, c] of [[0, 1.45, 0, 0.46, 0], [-0.36, 1.33, -0.12, 0.36, 1], [0.36, 1.36, -0.1, 0.38, 2], [0.06, 1.78, -0.15, 0.36, 1], [-0.18, 1.66, 0.18, 0.32, 2]])
    add(ARV180, new THREE.Mesh(esfera(r, 16, 12), folha[c]), x + dx, y, z + dz, 0.028).scale.set(1.15, 0.78, 1);
  // o galho baixo para a ESQUERDA, com folhas; os FIGOS pendurados do lado do rio: roxos com o pé verde, um cacho de ~0,5 m
  const g = add(ARV180, new THREE.Mesh(cil(0.03, 0.05, 0.75, 8), casca2), x - 0.33, 1.0, z + 0.14, 0.014); g.rotation.z = 1.2;
  for (const [dx, y, dz, r] of [[-0.62, 1.1, 0.16, 0.22], [-0.42, 1.15, 0.1, 0.19]]) add(ARV180, new THREE.Mesh(esfera(r, 14, 10), folha[0]), x + dx, y, z + dz, 0.022).scale.set(1.2, 0.7, 1);
  const figoM = toon('#6a2a5a'), peM = toon('#5f8f3e');
  //   [180] o cacho de FIGOS do lado do RIO (z − 0,32), grandes (raio 0,075), em três fileiras de 0,85 a 0,35 m: ≥ 10% da altura do quadro no 08 (regra 8)
  for (const [dx, y] of [[-0.72, 0.86], [-0.56, 0.84], [-0.4, 0.88], [-0.8, 0.7], [-0.64, 0.68], [-0.48, 0.7], [-0.32, 0.72], [-0.7, 0.53], [-0.54, 0.51], [-0.4, 0.55]]) {
    add(FIGOS180, new THREE.Mesh(elipG(0.068, 0.082, 0.068, 12, 10), figoM), x + dx, y, z - 0.32, 0.011);
    add(FIGOS180, new THREE.Mesh(cil(0.008, 0.012, 0.06, 6), peM), x + dx, y + 0.1, z - 0.32, 0); }
  // o raminho que segura o cacho (do galho até o fundo do cacho)
  add(FIGOS180, new THREE.Mesh(cil(0.012, 0.016, 0.5, 6), casca2), x - 0.56, 0.86, z - 0.3, 0.01); }
CASAS_A.push([ARV180_P[0], ARV180_P[1], 0.28, 1.1, 0.28]);   // o tronco entra na AUDIT da aresta sobre a cabeça (regras 109/120)
// ——— o MACHADO (09): cabo de madeira de 0,9 m ENCOSTADO no tronco, a lâmina de ferro (cinza-azulado claro: nunca \"madeira\" sob a luz quente, regra 61) no chão, junto da raiz ———
const MACHADO180 = new THREE.Group(); ARV180.add(MACHADO180);   // (dentro do grupo da árvore: existe em TODO plano do Jordão em que a árvore aparece, e sai junto com ela: regra 181)
{ const cabo = add(MACHADO180, new THREE.Mesh(cil(0.024, 0.029, 0.9, 10), toon('#9a7048')), 0, 0.45, 0, 0.012);
  const lam = add(MACHADO180, new THREE.Mesh(box(0.2, 0.15, 0.03), toon('#b4c0cc')), 0.09, 0.06, 0, 0.014);
  add(MACHADO180, new THREE.Mesh(box(0.07, 0.17, 0.035), toon('#8c98a4')), 0.0, 0.06, 0, 0.012);
  MACHADO180.userData.cabo = cabo; MACHADO180.userData.lamina = lam; }
// encostado: o pé do cabo na raiz da frente-esquerda, a ponta de cima no tronco (inclinado ~22°)
MACHADO180.position.set(ARV180_P[0] - 0.34, 0.02, ARV180_P[1] - 0.2); MACHADO180.rotation.set(-0.1, -0.3, -0.42);   // do lado do RIO (os planos 08/09 olham de dentro do rio)
ARV180.updateMatrixWorld(true); MACHADO180.userData.topo0 = MACHADO180.userData.cabo.localToWorld(V3(0, 0.45, 0));   // onde o topo do cabo foi posto (a AUDIT MA confere que ele nunca sai daí)
// ——— a PENEIRA (12): aro de vime e fundo trançado com o TRIGO dourado dentro (0,46 m de raio-base 0,23: a escala leva o aro até as mãos) ———
const PENEIRA180 = new THREE.Group(); scene.add(PENEIRA180); const PENEIRA_R180 = 0.23;   // o raio do aro (a AUDIT PE mede as mãos nele)
{ const vime = textura('#b8925a', g => { for (let i = 0; i < 40; i++) { g.strokeStyle = 'rgba(110,80,40,.5)'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, i * 13); g.lineTo(512, i * 13 + 6); g.stroke(); } }, 2);
  add(PENEIRA180, new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.034, 8, 28), toon('#a87e48')), 0, 0, 0, 0.012);
  add(PENEIRA180, new THREE.Mesh(new THREE.CircleGeometry(0.226, 28), toon('#ffffff', { map: vime, side: THREE.DoubleSide })), 0, 0, -0.014, 0);
  const grao = textura('#e0b040', g => { for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,220,120' : '170,120,40'},.6)`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 7, 4, rnd(i) * 3, 0, 7); g.fill(); } }, 1);
  add(PENEIRA180, new THREE.Mesh(new THREE.CircleGeometry(0.187, 24), toon('#ffffff', { map: grao })), 0, 0, 0.017, 0); }
PENEIRA180.visible = false;
// os GRÃOS que caem (pontinhos dourados) e a PALHA que voa (lascas claras): pools fixos, posição função pura de t (regra 198)
const GRAOS180 = Array.from({ length: 18 }, () => { const m = new THREE.Mesh(esfera(0.014, 6, 4), toon('#d8a838')); m.visible = false; scene.add(m); return m; });
const PALHA180 = Array.from({ length: 12 }, () => { const m = new THREE.Mesh(box(0.09, 0.022, 0.004), toon('#f2e6b8')); m.visible = false; scene.add(m); contorno(m, 0.006); return m; });
// as GOTAS d'água (azul-claro com contorno: \"água\" e não pérola) e os ANÉIS na água (de 020/041: anéis claros que se abrem na superfície)
const GOTAS180 = Array.from({ length: 22 }, () => { const m = new THREE.Mesh(esfera(0.022, 8, 6), toon('#9ad8ff')); m.visible = false; scene.add(m); contorno(m, 0.006); return m; });
const ANEIS180 = Array.from({ length: 4 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.5, 40), new THREE.MeshBasicMaterial({ color: '#e8f8ff', transparent: true, opacity: 0, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.visible = false; scene.add(m); return m; });
// as NUVENS do céu que se abre (17–21): duas metades de nuvens claras (o nuvMat da base), no alto do quadro; em \"abre\" elas se afastam para os lados
const NUV180 = [0, 1].map(lado => { const G = new THREE.Group(); scene.add(G); for (const [dx, dy, s] of [[0, 0, 1], [0.9, -0.15, 0.8], [1.8, 0.05, 0.9], [2.6, -0.1, 0.7], [0.5, 0.45, 0.75], [1.4, 0.5, 0.7]]) add(G, new THREE.Mesh(esfera(1.1 * s, 14, 10), nuvMat), (lado ? 1 : -1) * dx * 1.3, dy * 1.3, 0, 0).scale.set(1.3, 0.7, 0.8); G.visible = false; return G; });
// a POMBA: o desenho 2D de 003/020 (corpo, cabeça, bico, olho e asas brancas com o contorno dos cartões), SEM o brilho pintado em volta (a luz é a coluna, atrás)
const POMBA_CV180 = canvas(480, 360), POMBA_TX180 = tex(POMBA_CV180);
const POMBA180 = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.6), new THREE.MeshBasicMaterial({ map: POMBA_TX180, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide, fog: false })); POMBA180.renderOrder = 5; POMBA180.visible = false; scene.add(POMBA180);
function desenhaPomba180(bate, lado = 1) { const g = POMBA_CV180.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 480, 360); g.lineJoin = 'round'; g.lineCap = 'round';
  if (lado < 0) { g.translate(480, 0); g.scale(-1, 1); }
  const asa = s => { g.beginPath(); g.moveTo(240, 190); const y = 190 - 150 * bate * s; g.quadraticCurveTo(240 - 20, y, 240 - 150, 190 - 120 * bate + 40 * (1 - bate)); g.quadraticCurveTo(160, 220, 240, 210); g.closePath(); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); };
  g.beginPath(); g.moveTo(150, 205); g.lineTo(80, 180); g.lineTo(85, 240); g.closePath(); g.fillStyle = '#f2f2f2'; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  asa(1);
  g.beginPath(); g.ellipse(230, 210, 100, 52, -0.1, 0, Math.PI * 2); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 11; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(330, 170, 42, 0, Math.PI * 2); g.fillStyle = '#ffffff'; g.fill(); g.stroke();
  g.beginPath(); g.moveTo(366, 166); g.lineTo(402, 178); g.lineTo(366, 190); g.closePath(); g.fillStyle = '#f29a3a'; g.fill(); g.lineWidth = 8; g.stroke();
  g.beginPath(); g.arc(342, 162, 8, 0, Math.PI * 2); g.fillStyle = INK; g.fill();
  g.globalAlpha = 0.9; asa(0.6); g.globalAlpha = 1; g.setTransform(1, 0, 0, 1, 0, 0);
  POMBA_TX180.needsUpdate = true; }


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
  Object.assign(_pose[k], { palmasK: p.palmasK === undefined ? 1 : p.palmasK, cajado: !!p.cajado, carta: !!p.carta, lanca: p.lanca !== undefined && p.lanca !== null, desc: !!p.pesDescalcos, concha: p.concha || null, segura: !!(p.pao || p.paoMao || p.calice || p.segura), palmas: p.palmas || null, dedo: !!p.dedo, blink: !!p.blink, frente: p.bracoFrente || null, luz: !!ELENCO[k].luz, aceno: p.aceno || 0, nega: p.nega || 0, queixo: p.queixo || 0, ergue: p.ergue || 0, ora: !!p.ora, abracaSaco: p.sacoAbraco !== undefined, bebeAcordado: !!p.bebeAcordado, obedeY: p.obedeY || 0, obedeX: p.obedeX || 0, bracoNu: !!p.bracoNu, semOrelhas: !!p.semOrelhas, solas: !!p.solas, decreto: !!p.decreto, perg: !!p.pergaminho });   // [085] AUDIT do bebê (sempre dormindo, no colo, manto fechado)   // [077] ora: mãos postas de propósito   // [075] rosto real (lágrimas)   // [070] segura (ovelhinha), palmas e dedo (AUDIT de ameaça)   // [066] AUDIT de "receber"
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
const TOPO_V139 = { rei: 47, colega: 59, guarda: 66 };   // [139] o topo DESENHADO da coroa (v 52 − traço), do turbante (64) e do penacho do capacete (86 − 16): as checagens de aresta/borda medem no desenho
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
const mkPoca = () => { const c = canvas(256, 256), g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 10, 128, 128, 126); gr.addColorStop(0, 'rgba(255,226,120,1)'); gr.addColorStop(0.6, 'rgba(255,214,90,.75)'); gr.addColorStop(1, 'rgba(255,210,80,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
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
// [180 · regra 6] quem a frase CITA (inteiro, o rosto livre) — tempos do _timestamps.json (partes/tempos_180.json). As palavras de GRUPO ("a galera", "todo mundo")
//   entram pelo _grupo de cada plano (04, 21: n inteiros), não aqui
const CITA = [
  [0.08, 0.88, ['joao']],        // "joão batista"
  [8.08, 8.24, ['joao']],        // "ele (começa a pregar)"
  [21.68, 22.24, ['fa1', 'fa2']],   // "fariseus"
  [22.40, 22.96, ['sa1']],       // "saduceus"
  [24.32, 24.56, ['joao']],      // "joão (já corta)"
  [27.72, 28.08, ['fa1', 'fa2', 'sa1']],   // "vocês"
  [35.20, 35.28, ['joao']],      // "ele (avisa)"
  [39.12, 39.20, ['joao']],      // "ele (só batiza)"
  [48.40, 48.88, ['jesus']],     // "jesus (chega)"
  [51.60, 51.84, ['joao']],      // "joão (fica resistindo)"
  [54.72, 55.28, ['jesus']],     // "(por) você"
  [55.36, 55.60, ['jesus']],     // "você (vem a mim)"
  [56.80, 57.60, ['jesus']],     // "jesus:"
  [61.04, 61.28, ['joao']],      // "joão (cede)"
  [62.52, 62.80, ['jesus']],     // "jesus (sai da água)"
  [67.60, 68.00, ['jesus']],     // "(sobre) ele"
  [70.96, 72.08, ['jesus']],     // "meu filho amado"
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
// [180 · W13] KEYS_I com TODAS as palavras de 2+ letras da fala (sem buraco: a última também é chave, regra 187), dos tempos CONFERIDOS (partes/tempos_180.json)
const KEYS_I = [[0.082,0.282],[0.322,0.882],[0.962,1.042],[1.082,1.122],[1.202,1.682],[1.722,1.762],[1.842,2.442],[2.562,2.642],[2.722,3.162],[3.282,3.682],[3.762,4.362],[4.642,4.802],[4.882,5.282],[5.442,5.602],[5.682,6.082],[6.162,6.402],[6.482,7.042],[7.082,7.122],[7.202,8.015],[8.082,8.242],[8.362,8.509],[8.642,8.882],[9.002,9.122],[9.202,9.642],[9.762,10.002],[10.082,10.162],[10.322,10.522],[10.562,10.722],[10.922,11.122],[11.202,11.282],[11.362,11.522],[11.642,11.762],[11.842,12.562],[12.802,13.042],[13.082,13.122],[13.202,13.882],[13.922,14.002],[14.082,14.562],[14.642,14.882],[15.002,15.042],[15.162,15.522],[15.562,15.602],[15.642,16.002],[16.082,16.322],[16.442,16.802],[16.922,17.042],[17.202,17.722],[17.762,18.162],[18.242,18.722],[18.882,19.282],[19.362,19.442],[19.522,19.682],[19.762,19.842],[19.882,19.922],[20.002,20.842],[21.186,21.282],[21.362,21.602],[21.682,22.242],[22.402,22.962],[23.042,23.282],[23.362,23.522],[23.602,23.682],[23.762,24.162],[24.322,24.562],[24.642,24.802],[24.842,25.522],[25.549,26.002],[26.082,26.162],[26.322,27.202],[27.229,27.282],[27.362,27.682],[27.722,28.082],[28.295,28.482],[28.562,28.722],[28.842,28.962],[29.042,29.122],[29.175,29.282],[29.362,30.002],[30.162,30.402],[30.562,30.722],[31.042,31.282],[31.402,31.522],[31.562,31.842],[31.869,31.895],[31.922,32.802],[32.882,33.042],[33.122,33.282],[33.362,33.442],[33.522,34.002],[34.162,34.322],[34.402,35.122],[35.202,35.282],[35.362,35.682],[35.722,35.762],[35.922,36.162],[36.442,36.962],[36.982,37.002],[37.122,37.602],[37.642,37.762],[37.842,38.002],[38.042,38.082],[38.162,38.882],[38.962,39.042],[39.122,39.202],[39.282,39.362],[39.442,39.842],[39.922,40.002],[40.122,40.642],[40.722,40.802],[40.882,40.962],[41.042,41.202],[41.282,41.682],[41.762,42.082],[42.122,42.482],[42.562,43.122],[43.162,43.202],[43.282,43.362],[43.482,43.842],[43.922,44.002],[44.162,44.722],[44.802,45.122],[45.362,45.442],[45.682,46.242],[46.322,46.722],[46.882,47.122],[47.202,47.282],[47.362,48.082],[48.162,48.322],[48.402,48.882],[48.962,49.122],[49.202,49.242],[49.282,49.762],[49.802,49.842],[49.922,50.322],[50.402,50.482],[50.522,50.562],[50.642,51.442],[51.602,51.842],[51.895,52.002],[52.082,53.122],[53.175,53.282],[53.469,53.522],[53.602,53.842],[53.922,54.002],[54.082,54.482],[54.562,54.642],[54.722,55.282],[55.362,55.602],[55.682,55.842],[56.002,56.442],[56.802,57.602],[57.629,57.842],[57.922,58.002],[58.122,58.642],[58.842,59.042],[59.082,59.122],[59.282,59.442],[59.522,59.762],[59.842,59.922],[60.282,60.882],[61.042,61.282],[61.362,61.762],[62.229,62.402],[62.522,62.802],[62.882,63.042],[63.122,63.202],[63.282,63.682],[63.922,64.162],[64.282,64.402],[64.522,65.042],[65.202,65.602],[65.682,65.762],[65.842,66.082],[66.162,66.482],[66.562,66.722],[66.882,67.202],[67.282,67.522],[67.602,68.002],[68.162,68.242],[68.322,68.562],[68.642,68.802],[68.882,69.042],[69.082,69.282],[69.362,70.322],[70.455,70.722],[70.962,71.162],[71.282,71.442],[71.522,72.082],[72.162,72.242],[72.322,72.482],[72.522,72.562],[72.682,73.122],[73.749,73.842],[73.922,74.162],[74.242,74.642],[74.722,74.802],[74.962,75.682],[75.762,75.922],[76.002,76.082],[76.242,76.482],[76.562,76.802],[76.882,77.442],[77.522,77.602],[77.722,77.842],[78.002,78.402],[78.562,79.042],[79.082,79.122],[79.202,80.002]];
const FALA_W = [[0.082,0.282,4],[0.322,0.882,7],[0.962,1.042,2],[1.082,1.122,2],[1.202,1.682,7],[1.722,1.762,2],[1.842,2.442,6],[2.562,2.642,2],[2.722,3.162,4],[3.282,3.682,7],[3.762,4.362,7],[4.482,4.562,1],[4.642,4.802,2],[4.882,5.282,4],[5.442,5.602,4],[5.629,5.655,1],[5.682,6.082,3],[6.162,6.402,4],[6.482,7.042,9],[7.082,7.122,2],[7.202,8.015,6],[8.082,8.242,3],[8.362,8.509,6],[8.535,8.562,1],[8.642,8.882,6],[9.002,9.122,2],[9.202,9.642,4],[9.762,10.002,4],[10.082,10.162,2],[10.322,10.522,4],[10.562,10.722,6],[10.802,10.882,1],[10.922,11.122,5],[11.202,11.282,3],[11.362,11.522,4],[11.642,11.762,2],[11.842,12.562,5],[12.602,12.642,1],[12.682,12.722,1],[12.802,13.042,6],[13.082,13.122,2],[13.202,13.882,9],[13.922,14.002,2],[14.082,14.562,6],[14.642,14.882,4],[14.922,14.962,1],[15.002,15.042,2],[15.162,15.522,7],[15.562,15.602,2],[15.642,16.002,6],[16.082,16.322,6],[16.362,16.402,1],[16.442,16.802,8],[16.922,17.042,2],[17.202,17.722,4],[17.762,18.162,11],[18.242,18.722,6],[18.802,18.842,1],[18.882,19.282,8],[19.362,19.442,2],[19.522,19.682,4],[19.762,19.842,3],[19.882,19.922,3],[20.002,20.842,8],[21.186,21.282,2],[21.362,21.602,6],[21.682,22.242,8],[22.282,22.322,1],[22.402,22.962,8],[23.042,23.282,8],[23.362,23.522,6],[23.602,23.682,2],[23.762,24.162,4],[24.202,24.242,1],[24.322,24.562,4],[24.642,24.802,2],[24.842,25.522,5],[25.549,26.002,7],[26.082,26.162,2],[26.322,27.202,7],[27.229,27.282,4],[27.362,27.682,7],[27.722,28.082,5],[28.162,28.242,1],[28.295,28.482,5],[28.562,28.722,2],[28.842,28.962,3],[29.042,29.122,3],[29.175,29.282,3],[29.362,30.002,2],[30.042,30.082,1],[30.162,30.402,5],[30.562,30.722,5],[31.042,31.282,5],[31.402,31.522,3],[31.562,31.842,5],[31.869,31.895,2],[31.922,32.802,14],[32.882,33.042,3],[33.122,33.282,3],[33.362,33.442,3],[33.522,34.002,6],[34.042,34.082,1],[34.162,34.322,5],[34.402,35.122,3],[35.202,35.282,3],[35.362,35.682,5],[35.722,35.762,3],[35.802,35.842,1],[35.922,36.162,7],[36.242,36.402,1],[36.442,36.962,5],[36.982,37.002,3],[37.022,37.082,1],[37.122,37.602,7],[37.642,37.762,2],[37.842,38.002,2],[38.042,38.082,2],[38.162,38.882,4],[38.909,38.935,1],[38.962,39.042,3],[39.122,39.202,3],[39.282,39.362,2],[39.442,39.842,6],[39.922,40.002,3],[40.122,40.642,4],[40.722,40.802,3],[40.882,40.962,3],[41.042,41.202,6],[41.282,41.682,6],[41.762,42.082,4],[42.122,42.482,5],[42.562,43.122,5],[43.162,43.202,3],[43.282,43.362,3],[43.482,43.842,7],[43.922,44.002,3],[44.082,44.122,1],[44.162,44.722,8],[44.802,45.122,5],[45.202,45.282,1],[45.362,45.442,3],[45.682,46.242,4],[46.322,46.722,9],[46.882,47.122,5],[47.202,47.282,2],[47.362,48.082,5],[48.162,48.322,2],[48.402,48.882,5],[48.962,49.122,5],[49.202,49.242,2],[49.282,49.762,8],[49.802,49.842,2],[49.922,50.322,6],[50.402,50.482,3],[50.522,50.562,3],[50.642,51.442,8],[51.482,51.522,1],[51.602,51.842,4],[51.895,52.002,4],[52.082,53.122,10],[53.175,53.282,2],[53.362,53.415,1],[53.469,53.522,3],[53.602,53.842,7],[53.922,54.002,3],[54.082,54.482,8],[54.562,54.642,3],[54.722,55.282,4],[55.309,55.335,1],[55.362,55.602,4],[55.682,55.842,3],[55.882,55.922,1],[56.002,56.442,3],[56.709,56.722,1],[56.802,57.602,5],[57.629,57.842,5],[57.922,58.002,3],[58.122,58.642,5],[58.682,58.722,1],[58.842,59.042,5],[59.082,59.122,3],[59.162,59.202,1],[59.282,59.442,5],[59.522,59.762,6],[59.789,59.815,1],[59.842,59.922,3],[60.002,60.082,1],[60.282,60.882,5],[60.922,60.962,1],[61.042,61.282,4],[61.362,61.762,4],[62.229,62.402,6],[62.522,62.802,5],[62.882,63.042,3],[63.122,63.202,2],[63.282,63.682,4],[63.722,63.762,1],[63.922,64.162,3],[64.282,64.402,2],[64.522,65.042,4],[65.082,65.122,1],[65.202,65.602,8],[65.682,65.762,2],[65.842,66.082,4],[66.162,66.482,5],[66.562,66.722,4],[66.882,67.202,5],[67.282,67.522,5],[67.602,68.002,3],[68.082,68.122,1],[68.162,68.242,3],[68.322,68.562,3],[68.642,68.802,2],[68.882,69.042,2],[69.082,69.282,4],[69.362,70.322,5],[70.455,70.722,4],[70.802,70.882,1],[70.909,70.935,1],[70.962,71.162,3],[71.282,71.442,5],[71.522,72.082,5],[72.162,72.242,2],[72.322,72.482,4],[72.522,72.562,2],[72.682,73.122,6],[73.749,73.842,4],[73.922,74.162,6],[74.242,74.642,8],[74.722,74.802,3],[74.962,75.682,4],[75.762,75.922,4],[76.002,76.082,2],[76.242,76.482,4],[76.562,76.802,5],[76.882,77.442,10],[77.522,77.602,3],[77.722,77.842,4],[78.002,78.402,6],[78.562,79.042,6],[79.082,79.122,2],[79.202,80.002,7]];
// [180] instantes de AÇÃO (a palma de João, o olhar dos que comentam, o rosto que se ergue, a galera que chega, a mão no peito, o mergulho, os fariseus que chegam e recuam,
//   a palma para os figos, o não, a concha e a água, o braço que aponta, a cabeça que se curva, o brilho, a peneira, Jesus que chega, o olhar de João, a mão no peito e a palma,
//   a palma de Jesus, o sim de João, a mão no ombro, o mergulho de Jesus, as nuvens que abrem, a luz, a pomba que pousa no ar, os rostos que se erguem)
const KEYS = KEYS_I.map(x => x[0]), ACOES = [5.2, 6.4, 6.9, 9.7, 11.1, 13.0, 16.25, 18.0, 19.2, 20.2, 20.75, 21.3, 22.85, 24.75, 26.5, 28.4, 31.5, 33.0, 39.2, 39.6, 41.0, 42.3, 44.5, 46.5, 48.9, 51.2, 52.5, 53.2, 54.7, 57.7, 61.4, 61.7, 62.1, 62.7, 64.7, 65.4, 67.0, 67.75, 68.5, 71.3];
const CORTES = [0, 4.48, 8.08, 12.60, 17.72, 21.18, 24.20, 26.32, 30.04, 35.20, 36.98, 38.91, 40.72, 43.16, 48.16, 51.48, 56.71, 60.92, 63.72, 66.16, 68.08, 73.70, 77.52];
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
  perplexo: 'duvida', falaPerplexo: 'duvida', confuso: 'duvida', falaConfuso: 'duvida', sorrisoFalso: 'trama', disfarca: 'trama' })[e] || 'neutro';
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
let _feixe = null; const FEIXE_ALTO = 4.5, FEIXE_LARG = 1.9, FEIXE_O = 0.72;   // (a largura × 1,5: no plano aberto o feixe fica mais largo que os ombros, regra 128; a força 0,72: o núcleo somado ao céu azul em lum ~225–235, sem estourar)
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
const FEIXE_CENAS = ['16 ', '17 ', '18 '];   // [180] o céu aberto sobre Jesus: 16 (o céu se abre), 17 (a pomba), 18 (a voz)   // [128] SÓ o plano 06 ("sacrifício vivo"): o feixe sobre o fiel de mãos abertas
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
// ═════════ [145] posições, tempos e ajudantes próprios (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho nem ambiente novo, regra 191) ═════════
Object.assign(SEED, { natanael: 43, filipe: 47, jesus: 37 });
// ——— o lugar A (a FIGUEIRA, p_lugares145): NATANAEL debaixo da copa, o tronco 1,45 m à ESQUERDA dele e 1,9 m atrás; FILIPE chega correndo pela DIREITA (do lado em
//     que Jesus está) e para à direita de Natanael; depois os dois vão para a DIREITA, até Jesus (regra 104: o encontro fica à direita da figueira na tela)
const NA = [FIGT[0] + 1.45, FIGT[1] + 1.9];
const FA0 = [NA[0] + 2.4, 0.6], FA = [NA[0] + 1.05, 0.5];   // (03) Filipe corre 1,35 m da direita até Natanael (≥ 1/3 da largura, câmera fixa: regra 10)
const CORRE_T = [3.72, 5.55];                                 // a corrida ("aparece todo acelerado" 4,24–5,57)
// ——— o lugar B (a ESTRADA, 5 m a leste da figueira: ela fica à vista, inteira, ao fundo do plano 11b): JESUS parado à direita; Natanael (na frente) e Filipe (atrás dele) chegam andando da esquerda
const JS = [MX - 3.2, 0.45], NB = [MX - 4.5, 1.25], FB = [MX - 5.55, 0.8];
const NB0 = [NB[0] - 1.8, NB[1]], FB0 = [FB[0] - 1.8, FB[1]];  // (08a/08b) de onde eles vêm andando, 1,8 m: Natanael em 1,85 s (0,97 m/s), Filipe em 1,65 s (1,1 m/s) (regra 10)
//     (Natanael 0,8 m mais para a frente que Jesus e Filipe: os três ficam em ARCO, não em fila (regra 35), e pela estrada (11b) as cabeças não se cobrem)
const ANDA_T = [20.45, 22.3], ANDA_FI = [20.45, 22.1];   // Filipe (atrás) para um pouco antes, ao lado; Natanael dá os últimos passos até Jesus; // "quando natanael tá chegando" (21,09–22,17)
const OLHA_T = [22.5, 22.95];                                 // Jesus vira o rosto para Natanael ("olha" 22,60)
// ——— os tempos das ações (conferidos em partes/tempos_145.json)
const DESCONF_T = [0.9, 1.4];                                 // 01: Natanael desvia os olhos para o lado ("desconfiado" 1,46)
const VIRA_N_T = [4.25, 4.7];                                 // 03: Natanael vira o rosto para Filipe ("aparece" 4,24)
const FALA_F_T = [7.45, 7.9];                                 // 04: a palma de Filipe sobe ("manda" 7,47 – "achamos" 8,05)
const PERG_N_T = [14.45, 14.9];                               // 06: a palma de Natanael abre ("pera… pode vir" 14,60)
const VEM_T = [19.55, 19.95];                                 // 07: a palma de Filipe aponta para longe, para onde Jesus está ("vem" 19,80)
const VEM_B = [20.0, 20.4];                                  // 07: e a palma desce ANTES do corte para 08a (regra 81: a mão erguida não cai no corte)
const VOCE_T = [23.6, 24.05];                                 // 09: a palma de Jesus vai para Natanael ("aqui vem" 23,81)
const ONDE_T = [27.95, 28.35];                                // 10: a palma de Natanael abre ("de onde" 28,02)
const FIG_T = [33.2, 33.62];                                  // 11: a palma de Jesus aponta para a figueira ("figueira" 33,62)
const CHAVE_T = [35.84, 36.1];                                // 12: o espanto ("vira a chave" 35,84–36,44)
const JOELHO_T = [38.78, 39.28];                              // 13b: Natanael AJOELHA em "tu és o rei" (38,92) [rev 1: de pé e de perto no "filho de deus", 13a]
const POSTA_T = [36.85, 37.45];                               // 13a: as mãos POSTAS sobem e se juntam depois de "rabi" (prontas antes de "filho", 37,76)
const REVER_T = 37.3;                                         // 13: o rosto do espanto (choque) vira o da reverência (sereno, erguido) — fora de ±0,3 s de "rabi" e de "filho"? não: ver a nota no plano
const MAO_J_T = [40.55, 41.0];                                // 14: a palma de Jesus vai para ele ("jesus fala" 40,79)
const LEVANTA_T = [41.05, 41.6];                              // 14: Natanael se LEVANTA
const CEU_T = 46.05;                                          // 15b [rev 3]: o feixe acende em 1,4 s (CEU_D) de "eles vão ver" a "céu aberto" (46,72–47,42): no 1º quadro do 15b (46,167) já existe (kd 0,02 > 0,01)
const CEU_D = 1.4;
const ANJOS_T = [46.15, 50.17];                               // 15b: a janela dos ANJOS (do corte CORTE15 ao corte 50,17; as rotas em ANJOS_ROTA)
const ERGUE_T = [46.8, 47.3];                                 // 15: Natanael e Filipe erguem o rosto para o alto
const OLHA_CEU_T = [47.05, 49.55];                             // 15 [rev 1]: Natanael olha o CÉU, espantado (a troca do rosto longe dos cortes 45,35 e 50,17)
// [rev 1] o 15: Jesus no MEIO do quadro, Natanael de um lado e Filipe do outro; [yaw0, d0, dy, yaw1, d1] (busca.mjs)
const AL15A = [JS[0], 1.3, JS[1]], CAM15A = [-24, 2.7, 0.8, -22, 2.7];   // [rev 3] o 15a: Jesus de PERTO ("e completa"; Natanael e Filipe inteiros fora do quadro, sem FATIA); o 14 (alto, −12°) e o 15b (aberto, −16°) mudam de tamanho no corte
const AL15 = [JS[0] - 0.15, 1.3, JS[1] + 0.2], CAM15 = [-16, 9.6, 1.5, -15, 9.4];   // [rev 2] Filipe entrou no quadro: alvo 0,15 m à direita e 0,4 m mais longe (busca: os três a ≥ 10% das bordas, ≥ 25,6%, Filipe e Natanael a ≥ 80 px do miolo do feixe)
// [rev 1] Filipe no 15 ("ELES vão ver" cita os dois) e no 17: do OUTRO lado de Jesus, no espelho de Natanael (Jesus no MEIO dos dois); ele não aparece do 12 ao 14
const FC = [JS[0] + 0.9, NB[1] - 0.35];   // [rev 2] 0,9 m à direita de Jesus e 0,45 m à frente dele (a 1,25 m ele saía cortado pela borda direita no 15 e no 17)
// [145] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _apontaLonge = null, _ajoelha = null, _levanta145 = null, _corre145 = null, _anda145 = null, _anjos145 = null, _chave145 = null, _desconf145 = null, _figueira145 = null;
// a palma de quem FALA (o braço baixo, a palma para cima, a mão longe da barba): a de 139
const FALA_PE = { ...SOLTO_O, ...ikBaixo(-1, 120, 560), concha: 'e' };
// o "VOCÊ" (regra 58): a mão ESQUERDA estendida para quem está à esquerda na tela, palma para CIMA, à altura do peito, o cotovelo baixo (VOCE_E de 139)
const VOCE_E = { ...SOLTO_O, ...ikBaixo(-1, 78, 548), concha: 'e' };
// "longe" (regras 173/183): a palma aponta para LONGE, o antebraço na diagonal, longe da cabeça (LONGE_D de 139) e o espelho dele para a esquerda (600 − u)
const LONGE_D = { ...SOLTO_O, ...ikBaixo(1, 545, 505), concha: 'd' };
const LONGE_E = { ...SOLTO_O, ...ikBaixo(-1, 55, 505), concha: 'e' };
const LONGE_EA = { ...SOLTO_O, ...ikBaixo(-1, 50, 450), concha: 'e' };   // (11b) a mesma, mais ALTA (punho em v 450, ainda abaixo do ombro): aponta para a COPA da figueira, lá no alto, e não para o corpo de Natanael
// as MÃOS POSTAS (rev 1 da v146: a ORA_9 de 139, dois punhos redondos colados no peito, lia BRAÇOS CRUZADOS, regra 90). Agora as duas PALMAS abertas de dedos para cima
//   (p.palmas, o desenho de 038/087 já existente) LADO A LADO no meio do peito — palma contra palma, as pontas dos dedos acima dos punhos —, os punhos em v 505 (faixa
//   490–520) a 22 unidades do meio, e os cotovelos BAIXOS e para fora (o ramo de baixo do IK): cada antebraço sobe ~32° até as mãos (≥ 30°: lê "postas", não "cruzados")
const ORA_9 = { ...ikRamo(-1, 280, 505, -1), ...ikRamo(1, 320, 505, 1), ora: true };
const ORA_K = 0.62;   // os dedos das palmas postas a 62% (palmasK): a ponta da palma em v 505 − 64 × 0,62 = 465 (com 0,7 a W13 dava 2,9% no 13b, de joelhos e menor), acima dos punhos e longe do queixo (B3: ≥ 430; W13: ≥ 3%)
// [rev 3 da v146] os ANJOS (15b): a figura de anjo APROVADA do motor (regra 191: nada de desenho novo) — o cartão de luz anjo1/anjo2 de 089/092/108 (pele e manto brancos,
//   contorno dourado, semOrelhas) com as ASAS DE PENA de 073/089 (asas(), regra 79), PEQUENOS (ANJOS_ESC), DENTRO da coluna atrás de Jesus: anjo1 pela pista da esquerda e
//   anjo2 pela da direita (a ±ANJOS_DX da meia-largura do cartão de Jesus: o MEIO de cada anjo a ≤ 1× dela, a checagem ANJO longe do eixo), entre o cartão de Jesus e o
//   feixe (ANJOS_ATRAS atrás do cartão: atrás dele, regra 13, e NA FRENTE da luz, a FEIXE145_ATRAS). Os dois já estão no 1º quadro do 15b (o corte CORTE15, com o
//   feixe começando a acender) e ficam até o corte 50,17: nada surge nem some DENTRO do plano (regras 2/14), sem entrar pela borda de cima (os pés antes da cabeça
//   = "cabeça fora do quadro com o tronco dentro", regra 52), e o tamanho é sempre o mesmo (a caixa de 8×8 px do ROSTO clareado nunca é maior que o rosto, regra 193).
//   anjo1 desce um pouco, pousa e SOBE ("subindo" 47,96–48,46); anjo2 DESCE o plano todo ("descendo" 48,58–48,98). Os dois NUNCA na mesma altura (anjo2 sempre ≥ 0,2 m
//   acima: as mãos de um nunca junto das do outro, "de mãos dadas", regra 121), os pés sempre ≥ 0,4 m acima do topo da cabeça de Jesus (folga ≥ 0,5 raio, regras
//   125/13) e a cabeça do de cima abaixo do alto do quadro (a ~2,76 m dos pés, medido às 48,3; a cabeça fica 0,39 m acima dos pés)
//   (a rodada 1 eram riscos de luz 'q' sem figura: o revisor leu "bolhas/gotas subindo", regras 20/79/107)
const CORTE14 = 45.2, CORTE15 = 46.15;   // [rev 3] 14 → 15a ("e completa": Jesus de perto, sem luz) → 15b ("eles vão ver o céu aberto…": os três, o feixe e os anjos; o feixe já existe no 1º quadro do 15b, senão "ANJO sem o feixe")
// as ROTAS: [t, altura dos pés acima do topo da cabeça de Jesus (m)]; entre dois pontos, ease (parte e chega devagar)
const ANJOS_ROTA = { anjo1: [[CORTE15, 1.2], [47.85, 0.40], [47.95, 0.40], [49.95, 1.15]], anjo2: [[CORTE15, 2.25], [50.1, 1.35]] };
const ANJOS_TRILHA = [['anjo1', -1], ['anjo2', 1]];   // [cartão, lado (−1 esquerda)]
const ANJOS_DX = 0.75;     // o desvio de cada pista, em meias-larguras do cartão de Jesus
const ANJOS_ESC = 0.22, ANJOS_ATRAS = 0.08;   // escala do cartão; atrás do cartão de Jesus (m)
function rota145(R, t) { if (t <= R[0][0]) return [R[0][1], 0]; for (let j = 1; j < R.length; j++) if (t <= R[j][0]) { const [t0, h0] = R[j - 1], [t1, h1] = R[j], u = (t - t0) / (t1 - t0), s = u * u * (3 - 2 * u); return [h0 + s * (h1 - h0), Math.sign(h1 - h0)]; } return [R[R.length - 1][1], 0]; }
function anjosNaColuna(t, k, ka, P_) { const T0 = topoCartao(k), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); Rt.y = 0; Rt.normalize(); const JP = cards[k].m.position;   // (P_ é o do render)
  const meiaJ = poseCartao(k, 430, 700).distanceTo(poseCartao(k, 300, 700)), ms = [];
  ANJOS_TRILHA.forEach(([a, sd], i) => { const [h, sg] = rota145(ANJOS_ROTA[a], t);
    const P = atrasCam(V3(JP.x, T0.y + h, JP.z), k, ANJOS_ATRAS).addScaledVector(Rt, sd * ANJOS_DX * meiaJ);
    ESC[a] = ANJOS_ESC * ka; P_(a, P.x, P.z, { e: 'serenoN', look: 0, ...SOLTO_O, semOrelhas: true }, P.y); asas(a, t, { aberta: 0.6, fase: 1.7 * i, vel: 5, amp: 6 });
    ms.push({ m: cards[a].m, k: a, sg, i }); });
  return ms; }
// o MEIO do desenho de um anjo (o ponto que fica no eixo) e os pontos do contorno (pés, cabeça, as pontas das asas) para a folga das cabeças
const anjoCentro145 = e => poseCartao(e.k, 300, 520);
const anjoPts145 = e => [e.m.position.clone(), poseCartao(e.k, 300, 520), poseCartao(e.k, 300, 120), poseCartao(e.k, 120, 700), poseCartao(e.k, 480, 700), ...pontasAsas(e.k)];
function anjoFolga145(e, o) { const F0 = rostoCartao(o), E0 = poseCartao(o, 450, 292), qf = SPx(F0), r = Math.abs(SPx(E0)[0] - qf[0]);
  return Math.min(...anjoPts145(e).map(P => { const q = SPx(P); return (Math.hypot(q[0] - qf[0], q[1] - qf[1]) - r) / r; })); }
// o FEIXE da 145 [rev 3 da v146, regras 28/103/107/13/125]: a rodada 2 terminava a coluna nos OMBROS de Jesus com a peça de baixo mais forte (o máximo da luz NA CABEÇA e
//   um oval em volta dela: o revisor leu AURÉOLA/chama). Agora uma COLUNA contínua do alto (fora do quadro) até o CHÃO, atrás de Jesus, até a POÇA: peças IGUAIS, todas
//   'largo' (FEIXE_LARG × 1,05, FEIXE145_SY de alto, de FEIXE145_PASSO em FEIXE145_PASSO), a de baixo com a ponta (alfa 0 do degradê suave, 62/64 da meia-altura) NO
//   CHÃO (nada de degrau na linha do chão: regra 140, a checagem GLOW CORTADO); a soma no eixo SOBE do chão até o alto e fica plana: nenhum máximo junto da cabeça (a
//   checagem PICO NA CABEÇA); ACENDE no lugar, pelo alfa (não desce: a ponta redonda no alto lia "sol nascente"); sem o miolo estreito
//   A BASE da coluna: UMA peça de FEIXE145_BASE[0] m com a PONTA no chão (o centro na altura do rosto: a luz ao lado da cabeça vem da coluna, ≥ 40 pela regra 42, sem
//   um oval só em volta dela) e, ACIMA, peças de FEIXE145_SUP[0] m, de FEIXE145_SUP[2] em FEIXE145_SUP[2] m, a 1ª com a ponta FEIXE145_SUP[3] m acima do chão, até fora
//   do quadro: a soma no eixo CRESCE do chão para o alto (o máximo fica na coluna, no céu; nenhum máximo junto da cabeça: PICO NA CABEÇA) e nunca estoura dois canais
//   (escolhida por busca: ver o relatório da rodada 3); o feixe fica FEIXE145_ATRAS atrás do cartão (os anjos, a ANJOS_ATRAS, ficam NA FRENTE da luz: regra 13)
const FEIXE145_BASE = [3.2, 0.9], FEIXE145_SUP = [4.0, 0.65, 1.0, 1.9], FEIXE145_O = 0.5, FEIXE145_CHAO = 0.02, FEIXE145_ATRAS = 0.3;
const atrasCam = (X, k, d) => { const fw = cam.getWorldDirection(V3(0, 0, 0)), pr = Q => Q.clone().sub(cam.position).dot(fw); return X.clone().addScaledVector(fw, pr(cards[k].m.position) + d - pr(X)); };
function feixe145(k, kd) { if (kd <= 0.01) return; const P = atrasCam(poseCartao(k, 300, 470), k, FEIXE145_ATRAS), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), ms = [];
  const hc = sy => (FEIXE145_CHAO - P.y) / U0.y + 0.5 * sy * (62 / 64);   // o centro de uma peça de altura sy com a ponta (alfa 0 do degradê suave, 62/64 da meia-altura) no chão
  const peca = (h, sy, w) => { const Q = P.clone().addScaledVector(U0, h), m = glowT('p', Q.x, Q.y, Q.z, 1.05 * FEIXE_LARG, FEIXE145_O * w * kd, sy); if (m) { m.userData.feixe = 'largo'; ms.push(m); } };
  peca(hc(FEIXE145_BASE[0]), FEIXE145_BASE[0], FEIXE145_BASE[1]);
  const [sy, w, passo, ponta] = FEIXE145_SUP;
  for (let i = 0; i < 12; i++) { const h = hc(sy) + ponta / U0.y + i * passo; peca(h, sy, w);
    const B = P.clone().addScaledVector(U0, h - 0.5 * sy); if (proj(B.x, B.y, B.z)[1] > 1.05) break; }   // até a ponta de baixo da peça sair por cima do quadro
  _feixe = { k, ms, P, U0, kd, ponta: FEIXE145_CHAO }; }
// [rev 1] o 13a: a câmera dos dois de PERTO (Natanael ≥ 40% no "filho de deus"); [yaw0, d0, dy, yaw1, d1] (escolhida com busca.mjs, ver o relatório)
const AL13A = [NB[0] + 0.52, 1.0, NB[1] - 0.32], CAM13A = [-16, 6.0, 0.3, -12, 5.85];   // (busca: Natanael 0,42 e Jesus 0,35 lado a lado, sem sobrepor)
// ═════════ [151] posições, tempos e ajudantes próprios (só lugares, adereços e poses JÁ aprovados: regra 191) ═════════
// O TENTADOR é uma VOZ FORA DO QUADRO (decisão do coordenador): nunca aparece figura, sombra ou rosto. A presença dele na tela é só o VENTO DE AREIA claro (fumo() de 104,
//   cor de areia, baixo, abaixo da cintura de Jesus) que ENTRA pela esquerda em "chega" (05) e SAI pela direita em "vai embora" (18), e as tentações viram OBJETOS:
//   as pedras que lembram pães (06), a beira do alto do templo com o pátio lá embaixo (09–11) e os reinos com cúpulas douradas no vale (14–15).
Object.assign(SEED, { jesus: 37, anjo1: 89, anjo2: 97 });
// ——— onde Jesus fica em cada lugar ———
const J_M = [MX - 1.0, 0.55];                 // 01: o monte (o capim, a estrada de terra)
const J_D = [DSX, 0.6], J_D0 = [DSX - 1.4, 0.6];   // 02–08: o deserto (ele chega andando de J_D0 até J_D no 02)
const T_ANDA02 = [2.05, 3.78], LUZ02_K = 1.0;   // (a luz do 02 um pouco mais forte: a areia clara atrás dele)
const J_T = [TPX, 0.75];                      // 09–12: o alto do templo, a 0,55 m da beira (z 1,3)
const J_P = [PH + 0.2, 0.62], J_P0 = [PH - 1.4, 0.62];   // 13–21: a beira do penhasco (o monte alto); ele chega andando de J_P0 no 13
const T_ANDA13 = [34.5, 36.45];
const AN1 = [PH + 1.1, 0.45], AN2 = [PH - 0.42, 0.35];   // 19: os anjos dos dois lados de Jesus (anjo1 à direita, o que serve o pão)
const ANJO_ESC151 = 0.82;
const ANJO_PEGA = [128, 585], ANJO1_LUZ_DX = 0.24;   // [r1 · bloq. 1] onde o anjo1 segura o pão antes de estender: a mão FORA do corpo (à esquerda do ombro 214, abaixo do cotovelo)
// ——— os tempos das ações (conferidos em partes/tempos_151.json) ———
const FOME_T = [7.45, 7.95];                  // 04: a mão vai à barriga e a cabeça baixa ("fome" 7,71)
const CHEGA_T = [9.3, 10.45];                 // 05: o vento de areia entra pela esquerda ("chega" 9,58) [r1 · bloq. 4] o tufo da frente cruza a borda do quadro NA palavra
const CHEGA_X = [-2.35, -0.95];               // 05: o caminho do vento (x relativo a Jesus): de fora da borda esquerda até perto dele
const RODEIA_T = [12.1, 13.9], RODEIA_R = 0.28, RODEIA_DC = [0.22, 0.15];   // o anel baixo (≤ 0,24 m), deslocado para a frente e para a direita: nunca na frente do corpo de Jesus (FUMAÇA na frente)                // 06: [r1 · bloq. 4] o vento RODEIA as pedras em "transforma essas pedras em pão" (12,24–13,56): o tentador liga as pedras ao pão
const OLHA05_T = [9.6, 10.05];                // 05: Jesus vira a cabeça para a esquerda (o verbo "chega": olha para quem chega, fora do quadro)
const PEDRA_OLHA_T = [12.25, 12.7];           // 06: Jesus baixa o olhar para as pedras ("transforma" 12,24)
const NAO07_T = [14.4, 15.05];   // 07: a cabeça balança o "não" ("responde" 14,38)
const ERGUE08_T = [18.6, 19.15];              // 08: o rosto se ergue para o alto em "toda palavra" (18,82)
const LUZ08_T = 19.2;                         // 08: a luz suave do alto acende atrás dele ("palavra que sai da boca de deus" 19,18–20,90)
const OLHA11_T = [26.75, 27.3];               // 11: [r1 · bloq. 5] a cabeça e as pupilas descem para o vazio em "se joga" (26,94)
const C11 = [[TPX + 3.2, 3.0, 4.3], [TPX + 3.0, 2.9, 4.15]], L11 = [[TPX - 0.1, -1.0, 1.5], [TPX - 0.1, -1.0, 1.5]];   // 11: a câmera NO AR além da beira (z 4,3 > 1,3), alta e ao lado, olhando para baixo: Jesus na beira em cima, a muralha caindo e as casas do pátio lá embaixo
const C14 = [[PH - 0.6, 4.4, -4.0], [PH - 0.58, 4.35, -3.85]], L14 = [[PH + 4.5, -22, 40], [PH + 4.5, -22, 40]];   // 14: [r1 · bloq. 6] a câmera alta atrás de Jesus: ele à ESQUERDA, os reinos INTEIROS à direita e acima, no vale
const NAO12_T = [31.6, 32.25];   // 12: a cabeça balança o "não" ("não põe" 31,72)
const OLHA_REINO_T = [37.78, 38.28];          // 14: [r1 · bloq. 6] a cabeça e as pupilas GIRAM para os reinos DENTRO do plano ("mostra" 37,70)
const GLORIA_T = [39.45, 39.95];              // 14: a glória: as cúpulas brilham ("glória" 39,60)
const MOSTRA_T = [37.9, 39.0];                // 14: as cidades acendem uma a uma ("mostra todos os reinos")
const SAI_T = [45.1, 45.55], SAI_B = [47.0, 47.4];   // 16: o braço aponta para longe ("corta na hora" 45,02; "sai daqui" 46,08) e desce antes do corte
const ORA17_T = [48.0, 48.5];                 // 17: as mãos postas sobem ("adora" 48,36)
const LUZ17_T = 48.3;                         // 17: a luz do alto acende atrás dele
const VAI_T = [52.2, 53.6];                   // 18: o vento SAI pela direita ("larga mão e vai embora" 52,14–53,48)
const APARECE_T = [53.84, 54.36], PAO_DESDE151 = 53.84;              // 19: [r1 · bloq. 2] os anjos CRESCEM por escala dentro de um brilho atrás deles ("aparecem" 53,90; "anjos" 54,42): 0,45 s DENTRO do plano (regras 2/14)
const ANJO_LUZ_O = 0.38;   // 19: a opacidade da luz onde o anjo nasce (com 0,55 o miolo somado ao céu e ao cartão estourava em branco: ceu.mjs, 34 quadros ≥ 60 px em 53,97–55,0)
const LUZ_ANJO_T = [53.84, 54.0], ANJO_K0 = 0.12;    // 19: o anjo, com 12% do tamanho dentro da luz que acende desde o 1º quadro (nenhum cartão SURGE: A1), cresce até o tamanho
//   inteiro em 0,52 s. Abaixo de ~10% a textura do cartão mistura o contorno (mipmap) e a COR DO ROSTO medida varia 13–19% (medido: 0,025 → 0,084 de escala); de 0,084 em diante ela é constante
const QUARENTA_T = [4.05, 5.45, 5.7, 6.62], KN_MAX = 0.7;   // rampas LINEARES (a variação em 0,5 s fica constante e ≤ 30: regra 15)
const ESTR03 = [[-0.78, 0.9], [0.7, 0.86], [-0.5, 0.66], [0.52, 0.6], [-0.86, 0.5], [0.12, 0.93], [0.84, 0.42]];   // 03: as estrelas na metade de cima, longe da cabeça (NDC)   // 03: [r1 · bloq. 3] dia → NOITE ("quarenta noites" 5,66) → dia: o céu escurece, as estrelas acendem e apagam (regras 15/23)
const PAO_T0151 = 54.5, PAO_TP151 = 55.30;   // 19: o anjo estende o pão e ele troca de dono em "servir" (55,24–55,52)
// ——— cortes ———
const CORTES151 = [0, 2.0, 3.84, 6.67, 8.6, 11.11, 14.16, 16.53, 21.18, 23.14, 25.5, 29.68, 34.4, 37.7, 40.56, 44.5, 47.52, 51.2, 53.84, 56.52, 60.22];
// [151] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _altura151 = false, _reinoInteiro151 = false, _noite151 = null, _maoLuz151 = null, _vento151 = null, _pedras151 = null, _reinos151 = null, _anjos151 = null, _beira151 = null, _fome151 = null, _feixeEm151 = null;
// ——— as NUVENS: a posição de base de cada uma (o 03 as faz correr pelo céu: o tempo passando; volta à base em todo quadro) ———
NUVENS.forEach(g => { g.userData.base151 = g.position.clone(); });
// ——— o VENTO DE AREIA (a presença do tentador, sem figura): 9 tufos claros cor de areia, BAIXOS (0,15–0,75 m), andando juntos no sentido dir.
//   u = 0..1 o caminho: de X0 até X1 (mundo), em z Z; cada tufo tem atraso e altura próprios (nada em fila reta: regra 35) ———
// [r1 · bloq. 4 · regra 42] o tufo é BRANCO-creme quase opaco (0,85): sobre a areia clara o centro soma ≥ +40 de luminância (medido no render); nunca escurece (nada de marrom de "mau")
const VENTO_COR = '#fffbf2', VENTO_O = 0.85;
function ventoAreia(t, X0, X1, Z, u, o = 1) { if (o <= 0.01) return []; const out = [];
  for (let i = 0; i < 9; i++) { const ui = clamp(u * 1.25 - 0.25 * rnd(i * 3.3)), x = lerp(X0, X1, ui) + 0.25 * Math.sin(t * 3 + i), y = 0.15 + 0.6 * rnd(i * 7.1) + 0.06 * Math.sin(t * 4 + i * 2),
      z = Z + (rnd(i * 5.7) - 0.5) * 0.9, s = 0.55 + 0.45 * rnd(i * 1.9), oi = o * VENTO_O * Math.min(1, ui * 6) * Math.min(1, (1 - ui) * 6 + 0.35);
    fumo(x, y, z, s, oi, VENTO_COR); if (oi > 0.01) out.push(FUMOS[_fi - 1]); }   // os MESHES dos tufos (a AUDIT 151 mede altura e rosto)
  return out; }
// ——— [r1 · bloq. 4] o vento que RODEIA as pedras (06): os tufos giram em volta do montinho, baixos (0,12–0,5 m), num anel de raio R; k = 0..1 o giro (entra e sai
//   pela DIREITA do anel, sem nascer no meio do quadro e sem passar na frente de Jesus, que fica à esquerda) ———
function ventoRodeia(t, C, R, k, o = 1) { if (o <= 0.01) return []; const out = [], n = 7;
  //   [r1] os tufos entram pela DIREITA, por trás do montinho, e fazem a CURVA em volta dele pela frente (o arco de −0,45π a +0,8π, girando), sumindo do lado da frente:
  //   nunca passam do lado de Jesus (à esquerda), nunca na frente do corpo dele (a AUDIT 'FUMAÇA na frente do corpo')
  for (let i = 0; i < n; i++) { const ui = clamp(k * 1.6 - 0.6 * i / n), a = -0.45 * Math.PI + ui * 1.25 * Math.PI, rr = R * (1 + 1.4 * Math.max(0, 1 - ui * 4)),
      x = C.x + RODEIA_DC[0] + Math.cos(a) * rr, z = C.z + RODEIA_DC[1] + Math.sin(a) * rr * 0.6, y = 0.06 + 0.16 * rnd(i * 7.1) + 0.02 * Math.sin(t * 4 + i * 2), s = 0.36 + 0.22 * rnd(i * 1.9),
      oi = o * VENTO_O * Math.min(1, ui * 8) * Math.min(1, (1 - ui) * 5);
    fumo(x, y, z, s, oi, VENTO_COR); if (oi > 0.01) out.push(FUMOS[_fi - 1]); }
  return out; }
// ——— a COLUNA DE LUZ num ponto FIXO do chão (de feixe145, aprovado: as mesmas peças 'p' suaves, do alto fora do quadro até o chão, com a POÇA): no 02 ela está à frente,
//   onde ele chega ("o Espírito leva ele pro deserto"): ele anda ATÉ a luz e para dentro dela ———
function feixeEm151(X, Z, k, kd) { if (kd <= 0.01) return; const fw = cam.getWorldDirection(V3(0, 0, 0)), Pc = cards[k].m.position, pr = Q => Q.clone().sub(cam.position).dot(fw);
  const base = V3(X, 1.55, Z), P = base.clone().addScaledVector(fw, pr(Pc) + FEIXE145_ATRAS - pr(base)), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), ms = [];
  const hc = sy => (FEIXE145_CHAO - P.y) / U0.y + 0.5 * sy * (62 / 64);
  const peca = (h, sy, w) => { const Q = P.clone().addScaledVector(U0, h), m = glowT('p', Q.x, Q.y, Q.z, 1.05 * FEIXE_LARG, FEIXE145_O * w * kd, sy); if (m) { m.userData.feixe = 'largo'; ms.push(m); } };
  peca(hc(FEIXE145_BASE[0]), FEIXE145_BASE[0], FEIXE145_BASE[1]);
  const [sy, w, passo, ponta] = FEIXE145_SUP;
  for (let i = 0; i < 12; i++) { const h = hc(sy) + ponta / U0.y + i * passo; peca(h, sy, w); const B = P.clone().addScaledVector(U0, h - 0.5 * sy); if (proj(B.x, B.y, B.z)[1] > 1.05) break; }
  _feixe = { k, ms, P, U0, kd, ponta: FEIXE145_CHAO }; _feixeEm151 = { X, Z }; }
// ——— a GLÓRIA dos reinos: um brilho dourado ('q') sobre cada cúpula; k = 0..1 ———
function gloriaReinos(t, kMostra, kGloria, kFim = 1) {   // [151] a glória = as CIDADES que acendem (o emissivo do próprio material, uma a uma em "mostra"; mais forte em "glória"): nenhum quad de brilho (GLOW COM BORDA DURA)
  //   [r1 · bloq. 6] a cúpula vai de 0,1 a 1,6 e os muros, torres e casas da cidade acendem junto (dourado, 0 → 0,55): o acender se lê sem som (antes só a cúpula: +31)
  REINOS.forEach(([G, cup], i) => { const ki = clamp(kMostra * REINOS.length - i), pul = 0.9 + 0.1 * Math.sin(t * 5 + i);
    cup.material.emissiveIntensity = (0.1 + 0.6 * ki + 0.9 * kGloria * pul) * kFim + 0.1 * (1 - kFim);
    const kw = (0.25 * ki + 0.3 * kGloria * pul) * kFim; G.traverse(o => { if (o.isMesh && o !== cup && o.material.emissive) { o.material.emissive.set('#d8a028'); o.material.emissiveIntensity = kw; } }); });
  _reinos151 = { o: kMostra, g: kGloria }; }
// ——— os ANJOS (19): a figura APROVADA de 089/092/108/145 (cartão de luz branco com contorno dourado, sem orelhas, com as ASAS DE PENA: regra 79), de pé no chão, dos dois
//   lados de Jesus; SURGEM por ESCALA dentro do brilho claro atrás deles (regra 14: nada translúcido) ———
function anjosServem(t, ka, P_, pAnjo1 = {}, kl = 1) { const out = [];
  //   [r1 · bloq. 2] "aparecem" DENTRO do plano: o anjo CRESCE por escala (ka: de ANJO_K0 a 1) a partir do MEIO de um brilho quente do tamanho dele inteiro, atrás
  //   do cartão, e pousa os pés no chão ao terminar — nada translúcido (regra 14), nada pintado no cartão (regra 13); o brilho apaga devagar depois
  [['anjo1', AN1, 0], ['anjo2', AN2, 1]].forEach(([a, P, i]) => { const ks = lerp(ANJO_K0, 1, ka); ESC[a] = ANJO_ESC151 * ks;
    P_(a, P[0], P[1], { e: 'serenoN', look: a === 'anjo1' ? -0.45 : 0.45, ...SOLTO_O, semOrelhas: true, ...(a === 'anjo1' ? pAnjo1 : {}) });
    asas(a, t, { aberta: 0.55, fase: 1.7 * i, vel: 4, amp: 5 }); out.push(a);
    // o anjo pequeno nasce NO MEIO da luz (a 0,68 da altura do anjo inteiro) e cresce descendo até pousar os pés no chão em APARECE_T[1]
    { const m = cards[a].m, ks = lerp(ANJO_K0, 1, ka), hF = (poseCartao(a, 300, 150).y - m.position.y) / ks; if (ka < 1) { m.position.y += (1 - ka) * (0.68 - 0.5 * ANJO_K0) * hF; m.updateMatrixWorld(true); } }
    // a LUZ onde o anjo nasce: um brilho quente ('q', sem contorno) do tamanho do anjo INTEIRO, atrás do cartão, com a borda de baixo acima do chão (nada de glow cortado)
    if (kl > 0.01) { const m = cards[a].m, ks = lerp(ANJO_K0, 1, ka), full = Q => m.position.clone().add(Q.sub(m.position).multiplyScalar(1 / ks)), Ct = full(poseCartao(a, 300, 150)), Cp = full(poseCartao(a, 300, 600));
      const y0 = m.position.y - (1 - ka) * (0.68 - 0.5 * ANJO_K0) * ((poseCartao(a, 300, 150).y - m.position.y) / ks), hA = Ct.y - m.position.y, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), dx = a === 'anjo1' ? ANJO1_LUZ_DX * hA : 0;   // (a luz do anjo1 um pouco para o lado de FORA: o pão, do lado de Jesus, fica na borda fraca dela — o pão na frente do miolo do brilho fazia um degrau duro na AUDIT)
      const B = atras(V3(Cp.x + Rt.x * dx, y0 + 0.68 * hA, Cp.z + Rt.z * dx), 0.3); glowT('q', B.x, B.y, B.z, 0.56 * hA, ANJO_LUZ_O * kl, 0.72 * hA); }
  });
  _anjos151 = { ks: out, ka }; return out; }
// as poses de Jesus (todas de base aprovada)
// (o "não" da 151 é a cabeça: negaC no render; a palma erguida saiu)
// 04: a mão esquerda na BARRIGA — o braço de cima PARADO na posição solta (o cotovelo junto do corpo, 35 px para fora do ombro) e só o ANTEBRAÇO gira para dentro até
//   a mão ficar em u 290 sobre a barriga (v ≈ 615): no caminho a mão sobe de v 690 a 615 sem nunca abrir o cotovelo (MÃO NO QUADRIL, regra 82) nem entrar na caixa do peito
const FOME_E = bracoPos(SOLTO_O, -1).cot, FOME_A1 = Math.atan2(FOME_E[0] - OMBRO[-1], FOME_E[1] - 455);
const FOME_F0 = (() => { const m = bracoPos(SOLTO_O, -1).mao; return Math.atan2(m[0] - FOME_E[0], m[1] - FOME_E[1]); })(), FOME_F1 = Math.asin((290 - FOME_E[0]) / 120);
const fomeK = k => ({ ...SOLTO_O, ...angDe(-1, FOME_A1, lerp(FOME_F0, FOME_F1, clamp(k))) });
// ——— os céus [151]: o DESERTO e o TEMPLO com o céu azul do 'monte' (o horizonte AZUL-claro, nunca creme-cinza nem branco estourado: regras 33/54/67); a luz do deserto
//     um pouco mais baixa (a areia clara sobe o brilho do quadro: regra 15) ———
AMB.deserto151 = { top: '#3a7ed4', hor: '#b8d4f0', hs: '#fff2e0', hg: '#8a7050', hi: 1.25, kc: '#fff0d4', ki: 1.05, luz: '#fff6ea', fog: '#b8d4f0', nuv: '#ffffff' };
// [r1 · bloq. 3] a NOITE do deserto (03, "quarenta dias e quarenta noites"): o céu azul-escuro (azul em toda a rampa: max − min ≥ 25, regra 23), o chão e a luz azulados;
//   a luz do CARTÃO (luz) fica a do dia: a pele nunca muda de cor (regra 194)
AMB.noite151 = { top: '#17256a', hor: '#4a64b0', hs: '#9cb0e8', hg: '#3a3a60', hi: 0.75, kc: '#a8bcf0', ki: 0.45, luz: '#fff6ea', fog: '#4a64b0', nuv: '#7080b8' };
AMB.templo151 = { top: '#3a7ed4', hor: '#b8d4f0', hs: '#fff4e4', hg: '#7a6a50', hi: 1.35, kc: '#fff0d4', ki: 1.15, luz: '#fff6ea', fog: '#b8d4f0', nuv: '#ffffff' };
// ═════════ [180] posições, tempos e ajudantes próprios (lugares, adereços e poses JÁ aprovados: regra 191; a pomba é o desenho de 003/020) ═════════
Object.assign(SEED, { joao: 41, fa1: 43, fa2: 47, sa1: 53, homem: 61, jesus: 37 });
// ——— os cortes (nas palavras-gatilho do _timestamps.json) ———
const CORTES180 = [0, 4.48, 8.08, 12.60, 17.72, 21.18, 24.20, 26.32, 30.04, 38.91, 40.72, 43.16, 48.16, 51.48, 56.71, 60.92, 63.72, 66.16, 68.08, 73.70, 77.52];   // 21 planos (08 = o fruto E o machado, um plano só com a câmera que desce)
// ——— o DESERTO (01–03): o de 151 (aprovado), sem o montinho de pedras ———
const JD = [DSX - 0.3, 0.55];                                // João no deserto
const OUV = { fiel: [DSX + 0.6, 0.85], vizinha: [DSX + 1.5, 0.6] };   // 02: os dois que comentam (à direita dele)
// ——— o JORDÃO ———
const JJ = [JX + 0.6, -0.85];                                // João NA ÁGUA (os pés a JY: a água na cintura), mais PERTO da câmera que quem ele batiza
const JB = [JX - 0.05, -1.35];                               // 05: quem é batizado (povo1, o ancião), à esquerda de João e 0,5 m mais LONGE da câmera (a câmera um pouco alta põe a cabeça dele mais ALTA na tela, longe da de João)
const JE = [JX - 0.05, -1.35], JE0 = [JX - 2.35, 1.55], JE12 = [JX - 0.95, 0.5];   // Jesus na água (no lugar do batismo); de onde ele chega andando (13) e onde pára (na beira da água)
const JE_RASO = [JE[0] - 0.55, -0.3];                         // [v185 rev 1] 15→16: Jesus SAI da água andando para o RASO, para a margem de cá e um pouco para longe de João (SAI15_T; "quando jesus sai da água"): no raso (os pés a −0,43 m em vez de −0,75) os ombros ficam bem acima da linha da água e a poça à vista da câmera baixa (16–20)
const JJ2 = [JX + 1.2, -0.85];                               // 16–20: João, depois do batismo, um passo para a direita (fora do cone da luz: regra 80; mais PERTO da câmera que a coluna)
const GALERA180 = ['fiel', 'povo2', 'moco', 'vizinha', 'homem', 'povo1'];
// ——— os tempos das ações (conferidos no _timestamps.json) ———
const ANDA04_T = [12.62, 15.6];          // 04: a galera chega (\"galera\" 12,80 … \"aparecer em peso\" 16,44–17,72)
const CONFESSA_T = [17.75, 18.2];        // 05: a mão no peito e a cabeça baixa (\"confessando\" 17,76)
const ENTRA_T = [18.3, 20.2];            // 05: (reservado) dois da galera entram na água
const MERGULHO05 = [19.95, 20.3, 20.4, 20.78];   // 05: o mergulho (desce, fica, sobe) em \"batizada\" (20,00–20,84)
const CORTA_T = [24.55, 24.95];          // 07a: a palma de João vai para eles (\"corta\" 24,84)
const VIBORA_T = [26.4, 26.8];           // 07b: eles recuam um passo, perplexos (\"víboras\" 26,32–27,20)
const FUGIR_T = [28.15, 28.55];          // 07b: eles se entreolham (\"fugir\" 28,29)
const FRUTO_T = [31.25, 31.7];           // 08: a palma de João vai para os figos (\"fruto\" 31,56)
const NAO08_T = [32.85, 33.6];           // 08: a cabeça balança o \"não\" (\"não vem com\" 32,88)
const NAO08_B = [32.4, 32.8];            // 08: a palma desce antes do \"não\"
const MACHADO08_T = [36.9, 37.35];       // 08: a palma de João vai para o machado (\"o machado\" 37,02–37,60); desce antes do corte
const MACHADO08_B = [38.3, 38.75];
const DESCE08_T = [35.4, 36.9];          // 08: a câmera DESCE dos figos para o pé da figueira (\"o negócio é sério\" 35,92–36,96)
const CONCHA09_T = [39.0, 39.45], DERRAMA09_T = [39.55, 40.3], CONCHA09_B = [40.15, 40.68];   // 10: a mão tira água do rio (\"batiza\" 39,44), a água escorre (\"com água\" 39,92–40,64) e a mão desce antes do corte
const LONGE10_T = [40.8, 41.25], LONGE10_B = [42.55, 42.95];   // 11: o braço aponta para LONGE, para a estrada (\"vem alguém depois dele\" 40,88–42,08); desce em \"muito maior\"
const MAIOR10_T = [42.1, 42.5];          // 11: a cabeça se curva (\"muito maior\" 42,12–43,12)
const ERGUE11_T = [43.25, 43.85];        // 12: a peneira sobe da água até o peito
const PENEIRA11_T = [46.25, 47.9];       // 12: ele sacode a peneira: os grãos caem e a palha voa (\"separando trigo de palha\" 46,32–48,08)
const ANDA12_T = [48.3, 51.2];           // 13: Jesus chega andando e entra na água (\"jesus chega\" 48,40–49,12 … \"batizado\" 51,44)
const ENTRA13_T = [51.5, 52.7];          // 14: Jesus avança na água até o lugar do batismo
const OLHA13_T = [51.6, 52.05];          // 14: João vira o rosto para ele
const NAO13_T = [52.1, 52.95];           // 14: \"resistindo\" (52,08): a cabeça balança
const PEITO13_T = [53.0, 53.35];         // 14: a mão no peito em \"eu\" (53,17)
const VOCE13_T = [54.45, 54.85];         // 14: a palma para Jesus em \"por você\" (54,56–55,28)
const DEIXA14_T = [57.45, 57.85];        // 15: a palma de Jesus para João (\"deixa\" 57,63)
const CEDE15_T = [61.2, 61.55];          // 16: João acena que sim (\"cede\" 61,36)
const OMBRO15_T = [61.4, 61.8];          // 16: a mão de João no ombro de Jesus
const MERGULHO15 = [61.85, 62.25, 62.4, 62.8];   // 16: Jesus desce na água e SAI (\"sai da água\" 62,88–63,68)
const ABRE16_T = [64.3, 65.1];           // 17: as nuvens se afastam (\"abre\" 64,52)
const LUZ16_180 = 65.0;                    // 17: a coluna de luz ACENDE sobre Jesus [v185 rev 1: era 64,45; agora depois que as nuvens já se afastaram ("abre" 64,52; ABRE16_T até 65,1): a luz vem do céu já aberto]
const POMBA17_T = [66.35, 67.75];        // 18: a pomba desce (\"desce como pomba\" 66,16–67,20; \"sobre ele\" 67,28–68,00)
// ——— marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198) ———
let _agua180 = [], _gotas180 = [], _pomba180 = null, _peneira180 = null, _machado180 = false, _figos180 = false, _abre180 = null, _mergulho180 = null, _vibora180 = null, _palha180 = null;
// a ALTURA do cartão de quem está na água: na margem (z ≥ 0,5) os pés no chão; descendo a rampa até JY em z ≤ −0,9
const yAgua = z => z >= RIO_Z[1] ? 0 : Math.max(JY, JY * (RIO_Z[1] - z) / 1.4);
// ——— as GOTAS que caem (posição função pura de t): de P0 (mundo), n gotas, a partir de t0, espalhadas em r; caem até a água ———
function gotas180(t, t0, P0, n, r = 0.12, dur = 0.9) { for (let i = 0; i < n; i++) { const m = GOTAS180[_gotas180.length]; if (!m) return; const ti = t - t0 - 0.06 * i; if (ti < 0 || ti > dur) continue;
    const x = P0.x + (rnd(i * 3.3) - 0.5) * r, z = P0.z + (rnd(i * 5.1) - 0.5) * r * 0.5, y = P0.y - 0.5 * 9.8 * ti * ti * 0.5 - 0.15 * ti;
    if (y < AGUA_Y) continue; m.visible = true; m.position.set(x, y, z); m.updateMatrixWorld(true); _gotas180.push(m); _parts.push(['gota', m]); } }
// os ANÉIS na água em volta de quem mergulha (abrem e somem em 1,2 s)
function aneis180(t, t0, P0) { ANEIS180.forEach((m, i) => { const u = (t - t0 - 0.3 * i) / 1.2; if (u < 0 || u > 1) { m.visible = false; return; } m.visible = true; m.position.set(P0.x, AGUA_Y + 0.006, P0.z); m.scale.setScalar(0.5 + 1.4 * u); m.material.opacity = 0.75 * (1 - u); m.updateMatrixWorld(true); }); }
// o mergulho: quanto o cartão desce (m) e o lean para LONGE de quem batiza (regra 115) — [a, b, c, d] desce de a a b, fica, sobe de c a d
const MERG_Y = 0.16, MERG_LEAN = 8;
const SAI15_T = [63.25, 64.3];           // [v185 rev 1] 15→16: Jesus anda de JE até JE_RASO (começa quando a mão de João já saiu do ombro; pára antes de as nuvens se abrirem)
const AFASTA15_T = [63.1, 63.65];        // 16: João dá um passo para a DIREITA (JJ → JJ2) depois de tirar a mão do ombro   // (o ponto abaixo da barba fica 9 cm acima da água no fundo do mergulho: QA)
const mergulho = (t, M) => ease(t, M[0], M[1]) * (1 - ease(t, M[2], M[3]));
// as NUVENS que se abrem: as duas metades no alto do quadro (NDC), afastando-se para os lados com k = 0..1; d = distância da câmera
function nuvens180(k, d = 70) { NUV180.forEach((G, i) => { const sx = (i ? 1 : -1) * (0.30 + 1.0 * k), dir = V3(sx, 0.78, 0.5).unproject(cam).sub(cam.position).normalize();
    G.visible = true; G.position.copy(cam.position).addScaledVector(dir, d); G.quaternion.copy(cam.quaternion); G.scale.setScalar(d / 26 * 0.75); G.updateMatrixWorld(true); }); _abre180 = { k }; }
// a POMBA em P (mundo), escala s, asas (bate 0..1)
function pomba180(P, s, bate, lado = 1) { POMBA180.visible = true; POMBA180.position.copy(P); POMBA180.scale.setScalar(s); POMBA180.quaternion.copy(cam.quaternion); POMBA180.updateMatrixWorld(true); desenhaPomba180(bate, lado); _pomba180 = { P: P.clone(), s, y0: arguments[4] }; }
// a PENEIRA nas mãos de João (o meio entre as duas mãos, na frente do cartão); sacode (dy) — chamar DEPOIS do P_ de João
function peneira180(k, dy = 0) { const a = maoW(k, -1), b = maoW(k, 1), M = a.clone().add(b).multiplyScalar(0.5); M.y += 0.02 + dy; const P = naFrente(M, [k]);
  PENEIRA180.visible = true; PENEIRA180.position.copy(P); PENEIRA180.quaternion.copy(cam.quaternion); PENEIRA180.rotateX(-0.9); PENEIRA180.scale.setScalar(a.distanceTo(b) / 2 / PENEIRA_R180);   // (o aro do TAMANHO da pegada: as mãos nas bordas) PENEIRA180.updateMatrixWorld(true);
  segura('peneira', k, -1, a, '#b8925a'); segura('peneira', k, 1, b, '#b8925a'); _peneira180 = { k, P: P.clone() }; return P; }
// os GRÃOS caem do fundo da peneira para a água e a PALHA voa para a DIREITA (o vento) — u = 0..1 no tempo do sacudir
function separa180(t, P, u) { if (u <= 0) return; const out = { graos: [], palha: [] };
  GRAOS180.forEach((m, i) => { const ti = ((u * 1.6 + rnd(i * 2.7)) % 1) * 0.55; const y = P.y - 0.09 - 0.5 * 9.8 * 0.12 * ti * ti;   // (grãos miúdos: caem devagar, à vista até a água, 0,13 m abaixo da peneira) if (y < AGUA_Y || u * 1.6 < rnd(i * 2.7) * 0.4) return;
    m.visible = true; m.position.set(P.x + (rnd(i * 4.1) - 0.5) * 0.3, y, P.z + (rnd(i * 6.3) - 0.5) * 0.1); m.updateMatrixWorld(true); out.graos.push(m); _parts.push(['grão', m]); });
  const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); Rt.y = 0; Rt.normalize();
  PALHA180.forEach((m, i) => { const ui = clamp(u * 1.4 - 0.4 * rnd(i * 3.9)); if (ui <= 0 || ui >= 1) return; const d = 0.15 + 1.6 * ui;
    m.visible = true; m.position.copy(P).addScaledVector(Rt, d).add(V3(0, 0.12 + 0.55 * ui + 0.08 * Math.sin(t * 6 + i), 0.05 * (rnd(i) - 0.5))); m.rotation.set(t * 3 + i, t * 2 + i * 0.7, t * 4 + i); m.updateMatrixWorld(true); out.palha.push(m); _parts.push(['palha', m]); });
  _palha180 = out; }
// ——— o céu do Jordão: o azul do deserto de 151 (o horizonte AZUL-claro, nunca creme-cinza: regras 33/54/67) ———
AMB.jordao180 = { top: '#3a7ed4', hor: '#b8d4f0', hs: '#fff2e0', hg: '#7a7050', hi: 1.25, kc: '#fff0d4', ki: 1.05, luz: '#fff6ea', fog: '#b8d4f0', nuv: '#ffffff' };
// a palma \"vocês\" de João para a ESQUERDA (o VOCE_E aprovado de 145: palma para cima, estendida) e para a DIREITA (TU_N de 070)
const VOCE_E180 = VOCE_E, VOCE_D180 = { ...SOLTO_O, ...ikBaixo(1, 522, 548), concha: 'd' };
// a PENEIRA segura no peito (regra 133: v ≈ 520, os cotovelos junto do corpo)
const PENEIRA_P180 = { ...SOLTO_O, ...ikBaixo(-1, 125, 545), ...ikBaixo(1, 475, 545) };   // [v185 r5] a joeira larga na frente do ventre, os cotovelos baixos e COLADOS ao corpo (regras 133/197: com as mãos no peito os cotovelos saem para fora)
const PENEIRA_B180 = { ...SOLTO_O, ...ikBaixo(-1, 140, 660), ...ikBaixo(1, 460, 660) };   // a peneira ainda baixa, na linha da água (o começo do 12)
// as mãos em CONCHA tirando água (de baixo, na linha da água, até o peito: abaixo da ponta da barba, regra 199)
const CONCHA_A180 = { ...SOLTO_O, ...ikBaixo(1, 385, 585), concha: 'd' }, CONCHA_C180 = { ...SOLTO_O, ...ikBaixo(1, 392, 548), concha: 'd' };   // UMA mão em concha (a direita, FORA da caixa do peito): na linha da água e na altura do peito, longe da barba
// ——— as câmeras e lugares de cada plano (buscadas pelo AUDIT: quem cita inteiro e ≥ _alt, nenhuma fatia, nenhuma cabeça encostada) ———
// 04: a galera (5) chega: FILEIRAS bem separadas em profundidade (como a multidão aprovada de 165: cada fileira sobe na tela com a câmera alta; os de trás nos VÃOS dos da
//   frente); os dois da FRENTE já estão no quadro e andam 0,62 m; os três de TRÁS ENTRAM pela borda esquerda (_entra) e param; longe de João (fora do quadro, à direita)
const GALERA04 = ['fiel', 'povo2', 'moco'];   // [v185 r5] três: a dupla da frente (já no quadro, andando DE FUNDO PARA A CÂMERA) e o terceiro, atrás, no vão entre eles (a regra 105 não deixa ninguém atrás de quem está no _foco)
const C04 = JX - 3.4, Z04 = 3.0;
const M04 = { fiel: [C04 - 0.65, Z04], povo2: [C04 + 0.65, Z04 - 0.05], moco: [C04, Z04 - 2.6] };
const D04 = { fiel: 1.3, povo2: 1.3, moco: 2.2 };   // quanto cada um anda (em z, para a câmera)
const T04 = { fiel: [12.62, 13.6], povo2: [12.62, 13.6], moco: [12.62, 15.0] };
const CAM04 = (() => { const al = [C04, 0.85, Z04 - 0.6]; return [pos(al, 0, 5.6, 3.2), al, 46]; })();   // (ALTA: as mãos de cada fileira ficam acima das cabeças da fileira da frente)
// 06: os fariseus e o saduceu CHEGAM da esquerda (fa2 na frente, já no quadro; fa1 e sa1 entram pela borda) e param a 0,85 m um do outro
const C06 = JX - 1.35, Z06 = 1.1;
const FAR = { sa1: [C06 - 0.85, Z06 + 0.1], fa1: [C06, Z06 - 0.1], fa2: [C06 + 0.85, Z06] };
const FAR0 = { sa1: [C06 - 2.45, Z06 + 0.1], fa1: [C06 - 1.5, Z06 - 0.1], fa2: [C06 - 0.4, Z06] };
const T06 = { sa1: [21.18, 22.35], fa1: [21.18, 22.4], fa2: [21.18, 22.4] };
const CAM06 = (() => { const al = [C06, 0.85, Z06]; return [pos(al, 0, 7.1, 0.9), al, 40]; })();
// 07b: os três na margem, de frente (João fora do quadro, à direita)
const AL07B = [C06, 0.85, Z06];
// 08: de DENTRO do rio olhando a margem de cá: João na frente (à esquerda) e a figueira INTEIRA na margem (à direita): primeiro os figos, depois a câmera desce para o pé
const CAM08 = { a: [[JX + 1.35, 1.6, -7.0], [JX + 1.35, 1.05, 0.6]], b: [[JX + 1.35, 0.8, -7.0], [JX + 1.35, 0.78, 0.6]] };   // [v185] 1,35 m à direita e 7,0 m de recuo: João INTEIRO (a mão não passa da borda) e a figueira INTEIRA (a regra 68 não a tira do plano)   // (olhando +z: na tela a figueira fica à ESQUERDA e João à DIREITA)
const POMBA_ALT = 0.30, POMBA_S180 = 0.6, POMBA_DESCE_M = 0.9;   // [v185 r3] a pomba (escala 0,6) desce 0,9 m ≈ 16–17% da altura do quadro no 17 (câmera aberta, d 6,7–6,5; o Jesus ≥ 30% da altura); começa a ~10% do topo, INTEIRA no quadro   // (a câmera NIVELADA: a coluna fica atrás do cartão mesmo com os pés na água)
// [v185 rev 1 · regras 139/28/91/128/160] 16–18: a câmera BAIXA, a 25 cm da água, NIVELADA (pitch 0: as medidas da coluna da base, que andam na vertical do mundo,
//   continuam valendo) e olhando RIO ACIMA (yaw ≈ −80°: para +x, um pouco para o lado da outra margem). Assim: (1) o horizonte é a linha da ÁGUA com o céu, ABAIXO dos
//   ombros de Jesus (≥ 5% da altura) e a ~22–28% do topo da cabeça (regra 139: a rodada 1 tinha a câmera na altura do peito, a margem de areia do outro lado e as colinas
//   a 1–4% do topo da cabeça, e a coluna + areia liam AURÉOLA); (2) atrás da cabeça e dos ombros fica só CÉU (a areia da outra margem e as colinas ficam fora do ângulo:
//   as colinas a ≥ 15° do eixo; a outra margem só como um fio na linha da água, longe); (3) João não é desenhado nesses planos (o _foco é só Jesus, como na rodada 1).
//   Cada plano: [alvo, [yaw0, d0, dy0], [yaw1, d1, dy1], fov] (a câmera em pos(alvo, yaw, d, dy), olhando o alvo; alvo e câmera na mesma altura = nivelada). Os tamanhos
//   mudam ≥ 20% de um plano para o outro (16 → 17 → 18: sem jump cut, regra 78)
const CAM_Y180 = AGUA_Y + 0.255;   // (0,30 m: a poça na água à vista, regra 128; os ombros de Jesus no raso ficam ~6% da altura acima da linha da água)
const CAM180 = { '16': [[JE_RASO[0], CAM_Y180, JE_RASO[1]], [-82, 6.4, 0], [-81, 5.0, 0], 44], '17': [[JE_RASO[0], CAM_Y180, JE_RASO[1]], [-84, 6.7, 0], [-84, 6.5, 0], 44], '18': [[JE_RASO[0], CAM_Y180, JE_RASO[1]], [-80, 5.0, 0], [-79, 4.85, 0], 44] };
const camPlano180 = (t, id, a, b) => { const [al, p0, p1, fov] = CAM180[id]; camMove(t, a, b, pos(al, ...p0), pos(al, ...p1), al, al, fov); };
// [v185 rev 1 · regras 28/103/128/13/41/42] a COLUNA do céu aberto (16–18), do pool 'p' (o degradê suave da 145), toda ATRÁS do cartão (FX180.atras) e mais larga que os
//   ombros (a largura das peças = FX180.larg da largura do quadro no z da coluna: regra 128); duas partes:
//   (1) a BASE (FX180.largB da largura do quadro): UMA peça com a ponta (alfa 0) em FX180.chao, abaixo da linha da água (nenhum degrau na água: GLOW CORTADO), alta o bastante para o miolo dela (alfa pleno)
//       ir da altura do rosto até FX180.folga ACIMA da borda de cima do quadro: dentro do quadro a base não tem borda de cima (nenhum ponto de origem visível: regras
//       28/103) e o rosto já fica na luz plena (regra 42: o halo ao lado da cabeça);
//   (2) a RAMPA: peças iguais (alongadas: FX180.ry × a largura, regra 13) de FX180.passo em FX180.passo, a 1ª com a ponta no TOPO DA CABEÇA, até a ponta de baixo sair por
//       cima do quadro, com o peso que faz a luz somada no eixo SUBIR da cabeça até a borda de cima (+FX180.a1 − FX180.a0 lá): a parte mais clara da coluna é a que sai
//       do quadro, pelo alto, e o céu mais fundo no alto não a faz morrer (a rodada 1 tinha o máximo a 11% do topo, onde a peça de baixo e a 1ª de cima se somavam, e a
//       borda de cima mais escura: lia fonte/sol); nenhum máximo junto da cabeça (auréola: PICO NA CABEÇA e AURÉOLA NO QUADRO da p_audit180)
const FX180 = { largB: 0.85, larg: 0.62, ry: 1.65, a0: 0.32, a1: 0.40, atras: 0.3, chao: 0.02, folga: 0.25, passo: 1 / 6 };   // (largB: a BASE mais larga, o halo ao lado do rosto já na luz dela, regra 42; a RAMPA mais estreita, longe das nuvens abertas nas bordas)
const profFx180 = s => { const u = Math.min(1, Math.max(0, (0.484 - Math.abs(s)) / 0.242)); return u * u * (3 - 2 * u); };   // o alfa do degradê suave ao longo do eixo de uma peça (s = distância ao centro / altura da peça)
function feixe180(k, kd) { if (kd <= 0.01) return; const F = FX180, P = atrasCam(poseCartao(k, 300, 470), k, F.atras), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), fw = cam.getWorldDirection(V3(0, 0, 0)), ms = [];
  const tg = Math.tan(cam.fov * Math.PI / 360), rel = P.clone().sub(cam.position), dep = rel.dot(fw), wm = F.larg * 2 * dep * tg * cam.aspect;
  const hChao = (F.chao - P.y) / U0.y, hTop = dep * tg - rel.dot(U0), hCab = topoCartao(k).clone().sub(P).dot(U0);   // (ao longo de U0, a partir de P: o chão da coluna, a borda de cima do quadro, o topo da cabeça)
  const peca = (h, sy, o, w = wm) => { const Q = P.clone().addScaledVector(U0, h), m = glowT('p', Q.x, Q.y, Q.z, w, o * kd, sy); if (m) { m.userData.feixe = 'largo'; ms.push(m); } };
  const wB = F.largB / F.larg * wm, syB = Math.max(F.ry * wB, (hTop + F.folga - hChao) / 0.726); peca(hChao + 0.484 * syB, syB, F.a0, wB);   // a BASE: a ponta no chão, o miolo até a folga acima do quadro
  const sy = F.ry * wm, ps = F.passo * sy, cs = []; for (let c = hCab + 0.484 * sy; c <= hTop + 0.484 * sy + ps + 1e-9; c += ps) cs.push(c);
  const den = cs.reduce((a, c) => a + profFx180((hTop - c) / sy), 0), w = den > 0 ? (F.a1 - F.a0) / den : 0;
  for (const c of cs) peca(c, sy, w);
  _feixe = { k, ms, P, U0, kd, ponta: F.chao }; }
// 19: o SILÊNCIO: de dentro do rio, olhando a margem de cá, à ESQUERDA de onde estão Jesus e João (eles ficam fora do quadro): a galera e os fariseus PARADOS na margem
//   em FILEIRAS bem separadas em profundidade (como a multidão aprovada de 165: a câmera alta, cada fileira sobe na tela, os de trás nos vãos), todos olhando para Jesus
const C19 = JX - 3.4, Z19 = 1.5;
const GALERA19 = ['fiel', 'povo2', 'moco'];   // [v185 r5] três: a dupla da frente e o terceiro atrás, no vão (a regra 105/195: ninguém atrás de quem está no _foco, nenhuma mão na cabeça do vizinho)
const M19 = { fiel: [C19 + 0.65, Z19], povo2: [C19 - 0.65, Z19 + 0.05], moco: [C19, Z19 + 2.6] };
const CAM19 = (() => { const al = [C19, 0.85, Z19 + 0.6]; return [pos(al, 180, 5.6, 3.2), pos(al, 180, 5.45, 3.15), al]; })();
// 12: Jesus chega andando pela margem (da esquerda) e pára na beira da água (JE12); câmera FIXA de frente
const CAM12 = (() => { const al = [JX - 1.65, 0.85, 0.9]; return [pos(al, 0, 6.6, 0.5), al, 40]; })();   // (João, na água à direita, fica INTEIRO fora do quadro)
// para onde olhar (pupilas) para ver o outro na tela: −0,55 esquerda, +0,55 direita (pelas posições do MUNDO deste quadro, nunca pelo cartão do quadro anterior: regra 198)
const lookPara = (A, Bp) => { const a = proj(A[0], 1.2, A[1])[0], b = proj(Bp[0], 0.6, Bp[1])[0]; return Math.abs(b - a) < 0.02 ? 0 : (b > a ? 0.55 : -0.55); };
// a CONTRALUZ atrás dos ombros (a mesma luz de luzAtras, aprovada: duas peças 'p' alongadas, atrás do cartão), para quem está NA ÁGUA: o centro mais alto (v 395) e as
//   peças mais baixas, para a borda de baixo do quad ficar ACIMA da linha da água (a água cortava o degradê: GLOW COM BORDA DURA)
function contraluz180(k, o) { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, 395), 0.15), Q = atras(poseCartao(k, 300, 405), 0.15), s = cards[k].m.scale.x;
  const h = Math.min(1.6 * s, 2 * (P.y - AGUA_Y - 0.03)), h2 = Math.min(1.75 * s, 2 * (Q.y - AGUA_Y - 0.03)), a = glowT('p', P.x, P.y, P.z, h / 1.65, 0.5 * o, h), b = glowT('p', Q.x, Q.y, Q.z, h2 / 1.62, 0.22 * o, h2);   // (a mesma razão alto/largo de luzAtras: nunca um disco)
  for (const m of [a, b]) if (m) m.userData.luzDe = k; _luzAtras.push(k); }
// ——— o CÉU QUE SE ABRE (16–20): o mesmo azul, mais FUNDO (a mesma família de cor: regra 23), e a luz da paisagem mais baixa — a coluna de luz se lê contra ele (regra 42)
//     sem estourar; a luz dos CARTÕES (luz) fica a mesma: a pele nunca muda de cor (regra 194). No 16 a troca é uma rampa de 1,2 s (regra 15) ———
AMB.ceuAberto180 = { top: '#2a5cb4', hor: '#7aa2dc', hs: '#d8e2f4', hg: '#5a5444', hi: 0.95, kc: '#fff0d4', ki: 0.8, luz: '#fff6ea', fog: '#7aa2dc', nuv: '#ffffff' };

// [v185 r5] a palma só vira PALMA PARA CIMA (concha) quando a mão já está erguida (v ≤ 590); a mão que sobe do lado do corpo ou volta para ele não é "dar de ombros"
const vaiC = (P, k) => { const o = reta(SOLTO_O, P, k); if (!o.concha) return o; const sds = P.concha === true ? [-1, 1] : [P.concha === 'e' ? -1 : 1];
  if (sds.some(sd => bracoPos({ ...SOLTO_O, ...o }, sd).mao[1] > 590)) delete o.concha; return o; };

// [v185 r5] a mão do ancião no peito: v 490 (≥ 2/3 do cinto ao queixo com a cabeça baixa, e a ≥ 3% do contorno da própria cabeça)
const PEITO_M180 = { ...SOLTO_O, ...ikBaixo(-1, 238, 488) };
// [v185 r5] mãos postas da confissão (o ancião): as duas mãos juntas na frente do peito, abaixo da barba (≥ 3% do contorno: R2)
const ORA_J180 = { ...ikRamo(-1, 283, 536, -1), ...ikRamo(1, 317, 536, 1), ora: true };   // as mãos postas de João (cabelo longo: o contorno desce até v 470): abaixo da barba, a ≥ 3%
const ORA_C180 = { ...ikRamo(-1, 280, 530, -1), ...ikRamo(1, 296, 530, 1), ora: true };   // [v185 rev 1] as duas mãos mais JUNTAS (16 em vez de 34) e para o lado de LÁ de João (u 280–296, na mesma altura v 530): com a mão de João no ombro dele (05) as mãos ficavam a 6,8% da largura uma da outra (MÃOS DADAS NA ÁGUA, regra 8)
// [v185 rev 1] as mãos de Jesus SOLTAS, debaixo da água, 21 unidades mais junto do corpo (u 200/400) no 13 e no 15: a palma de João que sobe em "por você" (13) e a mão que volta do ombro (15) passavam a 7,5–8,0% da mão dele (MÃOS DADAS NA ÁGUA)
const SOLTO_J180 = { ...SOLTO_O, ...ikBaixo(-1, 200, 690), ...ikBaixo(1, 400, 690) };
// [v185 r5] a concha de 09: a mão direita para o LADO, à altura do peito (u 480, v 530): o cotovelo fica baixo e colado ao corpo (nenhum \"<\", nenhum cotovelo para fora)
const CONCHA_L180 = { ...SOLTO_O, ...ikBaixo(1, 480, 530), concha: 'd' };
// a palma só é \"para cima\" (concha) acima do quadril: a mão que sobe ou desce junto do corpo não dá de ombros
const conchaAlta180 = (o, sd = 1) => { if (bracoPos({ ...SOLTO_O, ...o }, sd).mao[1] > 590) { const r = { ...o }; delete r.concha; return r; } return o; };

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
  // [145] os adereços e marcas próprios voltam ao estado de base em TODO quadro (regra 198); as árvores do monte tiradas de trás da figueira (p_lugares145) ficam fora
  _apontaLonge = null; _levanta145 = null; _corre145 = null; _anda145 = null; _anjos145 = null; _chave145 = null; _desconf145 = null; _figueira145 = null; _ajoelha = null;
  for (const c of CENARIO) if (c.fora) c.g.visible = false;
  // [151] os adereços e marcas próprios voltam ao estado de base em TODO quadro (regra 198): as nuvens no lugar de base, nenhuma marca do quadro anterior
  _altura151 = false; _reinoInteiro151 = false; _noite151 = null; _maoLuz151 = null; _vento151 = null; _pedras151 = null; _reinos151 = null; _anjos151 = null; _beira151 = null; _fome151 = null; _feixeEm151 = null;
  NUVENS.forEach(g => g.position.copy(g.userData.base151)); POCA_H.visible = false;
  REINOS.forEach(([G, cup]) => { cup.material.emissiveIntensity = 0.1; G.traverse(o => { if (o.isMesh && o !== cup && o.material.emissive) o.material.emissiveIntensity = 0; }); });   // as cúpulas apagadas fora dos planos 14/15
  // [180] os adereços e marcas próprios voltam ao estado de base em TODO quadro (regra 198): nada acumulado de quadros anteriores
  _agua180 = []; _gotas180 = []; _pomba180 = null; _peneira180 = null; _machado180 = false; _figos180 = false; _abre180 = null; _mergulho180 = null; _vibora180 = null; _palha180 = null;
  GOTAS180.forEach(m => m.visible = false); ANEIS180.forEach(m => m.visible = false); GRAOS180.forEach(m => m.visible = false); PALHA180.forEach(m => m.visible = false);
  NUV180.forEach(G => G.visible = false); POMBA180.visible = false; PENEIRA180.visible = false; PEDRAS_PAO.visible = false;
  aguaJ180.offset.set(_t * 0.06, 0);   // o rio CORRE (R2): a textura anda com o tempo, função pura de t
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
  // ——— [180] ajudantes do quadro (só câmera, adereços e poses já aprovados: regra 191) ———
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');          // fala séria e calma: olhos do serenoN, boca falaN (129/133/137/139/145/151)
  const negaC = (t, a, b, amp = 13) => t >= a && t < b ? Math.sin((t - a) * 15) * amp * Math.sin(Math.PI * clamp((t - a) / (b - a))) : 0;   // o "não" de cabeça (v140/151)
  const deserto = () => { amb('deserto151'); semNevoa(); };
  const jordao = (k = 0) => { amb('jordao180', k > 0 ? 'ceuAberto180' : undefined, k); semNevoa(); _aguas = [RIO180]; _rioCorre = { tex: aguaJ180 }; };
  const PJ = (x, z, p, y) => P_('jesus', x, z, { e: 'serenoN', look: 0, ...SOLTO_O, ...p }, y ?? yAgua(z));
  const PJo = (x, z, p, y) => P_('joao', x, z, { e: 'serenoN', look: 0, ...SOLTO_O, ...p }, y ?? yAgua(z));
  const PF = (k, x, z, p, y) => P_(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O, ...p }, y ?? yAgua(z));
  // a mão de quem batiza no OMBRO DESENHADO do outro (regra 188; o cotovelo baixo, ramo fixo: regra 48); k = 0..1 do solto até o ombro — chamar depois do P_ do outro
  const maoOmbro = (quem, sd, outro, k) => { const alvo = poseCartao(outro, sd < 0 ? 378 : 222, 478), [u, v] = uvVis(quem, alvo), solto = bracoPos(SOLTO_O, sd).mao;
    return ikBaixo(sd, lerp(solto[0], u, k), lerp(solto[1], v, k)); };
  const andaLin = (t, a, b, A, B) => { const u = clamp((t - a) / (b - a)); return [lerp(A[0], B[0], u), lerp(A[1], B[1], u), t > a && t < b - 0.04]; };   // velocidade constante (o passo nunca anda no lugar)
  const ceuAberto = (k = 1) => { feixe180('jesus', k); if (_feixe) _feixe.tPoca = 0; POCA_H.position.set(JE_RASO[0], AGUA_Y + 0.012, JE_RASO[1] + 0.1); POCA_H.visible = true; POCA_H.material.opacity = 0.75; };
  const pombaPaira = () => { const T0 = topoCartao('jesus'), P = atrasCam(V3(T0.x, T0.y + POMBA_ALT, T0.z), 'jesus', -0.05); pomba180(P, POMBA_S180, 0.35 + 0.3 * Math.sin(t * 9)); };

  if (t < CORTES180[1]) {
    // ——— 01 · "joão batista tá no deserto da judeia, na dele, vivendo simples,": JOÃO sozinho no DESERTO (a roupa de pelos), sereno, de corpo inteiro ———
    _cena = '01 deserto'; _foco = ['joao']; _alt = 0.40; _fora = true;
    deserto();
    { const al = [JD[0], 1.0, JD[1]]; camMove(t, 0, CORTES180[1], pos(al, 10, 5.0, 0.1), pos(al, 7, 4.7, 0.1), al, al, 38); }
    PJo(...JD, { look: 0.25 }, 0);
  } else if (t < CORTES180[2]) {
    // ——— 02 · "e do nada vira a voz mais comentada da região.": João FALA (a palma para cima, para os dois) e os dois à direita o escutam e COMENTAM um com o outro ———
    _cena = '02 comentada'; _foco = ['joao', 'fiel', 'vizinha']; _alt = 0.25; _fora = true;
    deserto();
    { const al = [JD[0] + 0.85, 1.0, JD[1] + 0.2]; camMove(t, CORTES180[1], CORTES180[2], pos(al, -8, 7.4, 0.2), pos(al, -6, 7.1, 0.2), al, al, 38); }
    const kv = ease(t, 4.95, 5.45) * (1 - ease(t, 7.45, 7.95));   // (a palma desce antes do corte para o 03: a mão erguida não cai no corte)
    PJo(...JD, { e: fN(5.44, 7.9), look: 0.45, ...vaiC(VOCE_D180, kv) }, 0);
    const kc = ease(t, 6.25, 6.6), kd = ease(t, 6.7, 7.05);
    PF('fiel', ...OUV.fiel, { e: t < 6.45 ? 'serenoN' : fN(6.48, 7.2), look: lerp(-0.6, 0.6, kc), cabeca: lerp(-3, 4, kc) }, 0);
    PF('vizinha', ...OUV.vizinha, { look: lerp(-0.55, -0.7, kd), cabeca: -4 * kd }, 0);
    _olhar = { k: 'fiel', lado: 1, a: 6.25, b: 6.6 };
  } else if (t < CORTES180[3]) {
    // ——— 03 · "ele começa a pregar na lata: 'muda de vida, porque o reino dos céus tá perto'": João de PERTO pregando; a palma para cima, para o povo; em "reino dos céus"
    //      ele ERGUE o rosto para o alto ———
    _cena = '03 prega'; _foco = ['joao']; _alt = 0.40; _fora = true;
    deserto();
    closeA(JD, CORTES180[2], CORTES180[3], -14, -11, 3.4, 3.25, 1.2, 36, 0.05);
    const kv = ease(t, 9.5, 9.95), ke = ease(t, 10.85, 11.3) * (1 - ease(t, 12.0, 12.45));
    PJo(...JD, { e: fN(8.36, 12.5), look: 0.35 * (1 - ke), ergue: 0.45 * ke, cima: ke > 0.9 ? 1 : 0, ...vaiC(VOCE_D180, kv) }, 0);
    if (ke > 0.9) _cima.push('joao');
  } else if (t < CORTES180[4]) {
    // ——— 04 · "e a galera de jerusalém, da judeia toda e do entorno do jordão começa a aparecer em peso,": a MARGEM do Jordão de cima, câmera FIXA: dois na frente já
    //      chegando e três ENTRANDO pela esquerda, até a margem ficar cheia ———
    _cena = '04 aparecem'; _foco = ['fiel', 'povo2']; _alt = 0.25; _fora = true;
    jordao();
    camAt(...CAM04);
    for (const k of GALERA04) { const [x1, z1] = M04[k], [, z, anda] = andaLin(t, ...T04[k], [x1, z1 - D04[k]], [x1, z1]), x = x1;
      PF(k, x, z, { look: 0.45, ...(anda ? passo(t, 6.5, SEED[k]) : {}) }); }
        _grupo = { nome: 'a galera', ks: GALERA04, n: t >= 15.6 ? 3 : 2, cabecas: true };
  } else if (t < CORTES180[5]) {
    // ——— 05 · "confessando pecado e entrando na água pra ser batizada.": NA ÁGUA, o ancião de cabeça baixa e a mão no PEITO (confessa); em "batizada" João põe a mão no
    //      ombro dele e ele MERGULHA (inclinado para longe de João, os olhos sempre acima da água) e volta, com a água escorrendo ———
    _cena = '05 batizada'; _foco = ['joao', 'povo1']; _alt = 0.25; _fora = true;
    jordao();
    { const al = [(JJ[0] + JB[0]) / 2 - 0.15, 0.35, (JJ[1] + JB[1]) / 2]; camMove(t, CORTES180[4], CORTES180[5], pos(al, -18, 5.7, 1.5), pos(al, -16, 5.55, 1.45), al, al, 38); }   // (um pouco ALTA: a cabeça de quem está mais perto fica mais baixa na tela, longe da de João)
    const kc = ease(t, ...CONFESSA_T), km = mergulho(t, MERGULHO05), ko = ease(t, 19.55, 19.92);
    PF('povo1', JB[0], JB[1], { e: 'abatido', look: 0.2, queixo: 0.12 * kc, ...angMix(SOLTO_O, ORA_C180, kc), ...(kc > 0.5 ? { ora: true } : {}), lean: -5 * km }, JY - 0.12 * km);
        PJo(...JJ, { look: -0.45, ...maoOmbro('joao', -1, 'povo1', ko * (1 - ease(t, 20.8, 21.17))) });
    if (ko > 0.95 && t < 20.8) _ombro = { quem: 'joao', sd: -1, outro: 'povo1' };
    _mergulho180 = { k: 'povo1', km };
    if (t > MERGULHO05[2]) gotas180(t, MERGULHO05[2] + 0.12, poseCartao('povo1', 300, 430), 10, 0.3);
    if (t > MERGULHO05[0] + 0.15) aneis180(t, MERGULHO05[0] + 0.15, cards.povo1.m.position);
  } else if (t < CORTES180[6]) {
    // ——— 06 · "aí chegam fariseus e saduceus querendo entrar na onda,": a margem, câmera FIXA: os dois FARISEUS e o SADUCEU (roupa fina, barra dourada) CHEGAM andando
    //      da esquerda até a beira da água ———
    _cena = '06 chegam'; _foco = t < 21.66 ? ['fa2'] : t < 22.38 ? ['fa2', 'fa1'] : ['fa1', 'fa2', 'sa1']; _alt = 0.25; _fora = true;   // cada um entra no _foco quando já está INTEIRO, antes do nome (CITA 21,68 / 22,40)
    jordao();
    camAt(...CAM06);
    for (const k of ['sa1', 'fa1', 'fa2']) { const [x, z, anda] = andaLin(t, ...T06[k], FAR0[k], FAR[k]); PF(k, x, z, { look: 0.4, ...(anda ? passo(t, 6.8, SEED[k]) : {}) }); }
    _entra = { ks: ['fa1', 'sa1'], ate: 22.38 };
    _anda145 = { k: 'fa1', x0: FAR0.fa1, fim: t >= CORTES180[6] - 1 / 30 - 1e-6 };
  } else if (t < CORTES180[7]) {
    // ——— 07a · "e joão já corta: 'ninhada de…'": João de PERTO na água, sério e calmo (sem raiva): a palma para cima vai para a ESQUERDA, para eles ———
    _cena = '07a corta'; _foco = ['joao']; _alt = 0.40; _fora = true;
    jordao();
    closeA([JJ[0], JJ[1]], CORTES180[6], CORTES180[7], -20, -17, 3.8, 3.7, 0.55, 36, 0.05);
    const kv = ease(t, ...CORTA_T);
    PJo(...JJ, { e: fN(24.84, 26.3), look: -0.6, ...vaiC(VOCE_E180, kv) });
  } else if (t < CORTES180[8]) {
    // ——— 07b · "'…víboras… quem ensinou vocês a fugir da ira que vem aí?'": os dois FARISEUS e o SADUCEU na margem, de frente: PERPLEXOS, eles RECUAM um passo e se
    //      entreolham em "fugir" ———
    _cena = '07b voces'; _foco = ['fa1', 'fa2', 'sa1']; _alt = 0.30; _fora = true;
    jordao();
    { const al = [AL07B[0] - 0.1, AL07B[1], AL07B[2]]; camMove(t, CORTES180[7], CORTES180[8], pos(al, 6, 7.55, 0.5), pos(al, 4, 7.4, 0.5), al, al, 40); }
    const kr = ease(t, ...VIBORA_T), kf = ease(t, ...FUGIR_T);
    for (const k of ['sa1', 'fa1', 'fa2']) { const [x, z] = FAR[k]; PF(k, x - 0.15 * kr, z + 0.2 * kr, { e: t < VIBORA_T[0] + 0.1 ? 'serenoN' : 'perplexo', look: lerp(0.55, k === 'fa2' ? -0.5 : 0.5, kf), cabeca: (k === 'fa2' ? -4 : 4) * kf }); }
    _vibora180 = { kr };
  } else if (t < CORTES180[9]) {
    // ——— 08 · "e ainda manda: 'quero ver fruto de arrependimento, não vem com abraão é nosso pai'. ele avisa que o negócio é sério, que 'o machado já tá na raiz'": de
    //      DENTRO do rio: João na frente e a FIGUEIRA inteira na margem; em "fruto" a palma de João vai para o cacho de FIGOS; em "não vem com" a mão desce e a cabeça
    //      balança o "não"; em "o negócio é sério" a câmera DESCE para o pé da árvore, onde o MACHADO está encostado na RAIZ (parado, sem golpe), e a palma vai para ele ———
    _cena = '08 fruto'; _foco = ['joao']; _alt = 0.25; _fora = true;
    jordao();
    { const k = ease(t, ...DESCE08_T), A = CAM08.a, Bc = CAM08.b; camAt(A[0].map((v, i) => lerp(v, Bc[0][i], k)), A[1].map((v, i) => lerp(v, Bc[1][i], k)), 40, false);
      _camSpec = { a: CORTES180[8], b: CORTES180[9], f: tt => { const kk = ease(tt, ...DESCE08_T); camAt(A[0].map((v, i) => lerp(v, Bc[0][i], kk)), A[1].map((v, i) => lerp(v, Bc[1][i], kk)), 40, false); } }; }
    const kv = ease(t, ...FRUTO_T) * (1 - ease(t, ...NAO08_B)), km = ease(t, ...MACHADO08_T) * (1 - ease(t, ...MACHADO08_B));
    PJo(...JJ, { e: fN(30.56, 38.8), look: -0.55 * Math.max(kv, km), nega: negaC(t, ...NAO08_T), queixo: 0.15 * km, ...vaiC(VOCE_E180, Math.max(kv, km)) });   // (olhando +z, a figueira fica à ESQUERDA dele na tela: a palma ESQUERDA)
    if (t < DESCE08_T[0]) { _obj = ['os figos', [FIGOS180]]; _objMin = 0.10; _figos180 = true; } else if (t >= DESCE08_T[1]) { _obj = ['o machado', [MACHADO180]]; _objMin = 0.10; _machado180 = true; }
    _inteiros.push(['a figueira', [ARV180]]);
  } else if (t < CORTES180[10]) {
    // ——— 09 · "e que ele só batiza com água,": João tira ÁGUA do rio com a mão em concha, ergue até o peito e a água ESCORRE de volta (as gotas); a mão desce ———
    _cena = '09 agua'; _foco = ['joao']; _alt = 0.40; _fora = true;
    jordao();
    closeA([JJ[0], JJ[1]], CORTES180[9], CORTES180[10], -14, -12, 2.9, 2.8, 0.45, 36, 0.25);   // [v185 rev 1] (era CORTES180[10] duas vezes: a câmera ficava parada no fim do movimento)
    const ks = ease(t, ...CONCHA09_T), kb = ease(t, ...CONCHA09_B);
    PJo(...JJ, { e: fN(39.1, 40.6), look: 0.15, queixo: 0.25, ...conchaAlta180(kb > 0 ? { ...angMix(CONCHA_L180, SOLTO_O, kb), concha: 'd' } : { ...angMix(SOLTO_O, CONCHA_L180, ks), concha: 'd' }) });
    if (t > DERRAMA09_T[0] && t < DERRAMA09_T[1] + 0.6) gotas180(t, DERRAMA09_T[0], naFrente(maoW('joao', 1).add(V3(0, -0.04, 0)), ['joao']), 14, 0.12, 0.6);
  } else if (t < CORTES180[11]) {
    // ——— 10 · "mas vem alguém depois dele muito maior,": João APONTA para longe (a palma aberta, o braço na linha do ombro: regra 173), para a margem de onde Jesus vai
    //      chegar; em "muito maior" o braço desce e a cabeça se CURVA (humilde) ———
    _cena = '10 maior'; _foco = ['joao']; _alt = 0.30; _fora = true;
    jordao();
    { const al = [JJ[0] - 0.3, 0.45, JJ[1]]; camMove(t, CORTES180[10], CORTES180[11], pos(al, -6, 4.2, 0.5), pos(al, -4, 4.0, 0.5), al, al, 38); }
    const kl = ease(t, ...LONGE10_T) * (1 - ease(t, ...LONGE10_B)), kq = ease(t, ...MAIOR10_T);
    PJo(...JJ, { e: fN(40.72, 42.1), look: -0.55 * (1 - kq), queixo: 0.35 * kq, ...vaiC(LONGE_E, kl) });
    if (kl > 0.85) _apontaLonge = { k: 'joao', sd: -1 };
  } else if (t < CORTES180[12]) {
    // ——— 11 · "que vai batizar 'com o espírito santo e com fogo', separando trigo de palha.": João ergue da água a PENEIRA com trigo até o peito e fala; em "separando"
    //      ele a sacode: os GRÃOS caem na água e a PALHA voa para longe com o vento (nenhuma chama: o "fogo" fica na fala) ———
    _cena = '11 peneira'; _foco = ['joao']; _alt = 0.40; _fora = true;
    jordao();
    closeA([JJ[0], JJ[1]], CORTES180[11], CORTES180[12], -12, -9, 3.95, 3.8, 0.5, 36, 0.3);
    const ke = ease(t, ...ERGUE11_T), u = clamp((t - PENEIRA11_T[0]) / (PENEIRA11_T[1] - PENEIRA11_T[0])), sac = u > 0 && u < 1 ? 0.03 * Math.sin(t * 34) : 0;
    const su = sac / 0.002, kd = ease(t, 47.95, 48.14), PP = { ...SOLTO_O, ...ikBaixo(-1, 125, 545 - su), ...ikBaixo(1, 475, 545 - su) };   // as MÃOS sacodem junto com a peneira (o aro sempre nas mãos)
    PJo(...JJ, { e: fN(43.2, 47.9), look: 0, queixo: 0.15, ...(ke < 1 ? angMix(PENEIRA_B180, PENEIRA_P180, ke) : kd > 0 ? angMix(PENEIRA_P180, PENEIRA_B180, kd) : PP) });
    const P = peneira180('joao'); separa180(t, P, u);
  } else if (t < CORTES180[13]) {
    // ——— 12 · "aí jesus chega da galileia no jordão pra ser batizado,": a margem, câmera FIXA: JESUS chega andando pela margem (da esquerda) e ENTRA na água ———
    _cena = '12 chega'; _foco = ['jesus']; _alt = 0.25; _fora = true;
    jordao();
    camAt(...CAM12);
    const [x, z, anda] = andaLin(t, ...ANDA12_T, JE0, JE12);
    PJ(x, z, { look: 0.4, ...(anda ? passo(t, 6.5) : {}) });
    PJo(...JJ, { look: -0.6 });
    _anda145 = { k: 'jesus', x0: JE0, fim: t >= CORTES180[13] - 1 / 30 - 1e-6 };
  } else if (t < CORTES180[14]) {
    // ——— 13 · "e joão fica resistindo: 'eu é que preciso ser batizado por você, e você vem a mim?'": os dois NA ÁGUA; Jesus chega ao lado de João; João balança a cabeça
    //      (resiste), a mão no PEITO em "eu" e a palma para cima para Jesus em "por você"; Jesus sereno ———
    _cena = '13 resiste'; _foco = ['jesus', 'joao']; _alt = 0.30; _fora = true;
    jordao();
    { const al = [(JE12[0] + JJ[0]) / 2 - 0.1, 0.6, (JE[1] + JJ[1]) / 2 + 0.3]; camMove(t, CORTES180[13], CORTES180[14], pos(al, -18, 6.9, 1.3), pos(al, -16, 6.75, 1.25), al, al, 38); }
    const kp = ease(t, ...PEITO13_T) * (1 - ease(t, 54.0, 54.4)), kv = ease(t, ...VOCE13_T), ko = ease(t, ...OLHA13_T);   // (em "eu" a cabeça se curva, humilde: as mãos postas e a mão no peito de João não cabem no desenho dele, regras 197/199)
    const [x, z, anda] = andaLin(t, ...ENTRA13_T, JE12, JE);
    PJ(x, z, { look: 0.45, ...SOLTO_J180, ...(anda ? passo(t, 6.0) : {}) });
    PJo(...JJ, { e: fN(52.08, 56.5), look: lerp(0, -0.55, ko), cabeca: -5 * ko, queixo: 0.3 * kp, nega: negaC(t, ...NAO13_T), ...vaiC(VOCE_E180, kv) });
    _olhar = { k: 'joao', lado: -1, a: OLHA13_T[0], b: OLHA13_T[1] };
  } else if (t < CORTES180[15]) {
    // ——— 14 · "e jesus: 'deixa por agora, é assim que a gente cumpre o que é certo',": Jesus de PERTO, sereno, falando; a palma para cima, para João, em "deixa" ———
    _cena = '14 deixa'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    jordao();
    closeA([JE[0], JE[1]], CORTES180[14], CORTES180[15], -12, -10, 3.1, 3.0, 0.6, 36, 0.05);
    const kv = ease(t, ...DEIXA14_T) * (1 - ease(t, 60.2, 60.6));
    PJ(...JE, { e: fN(57.63, 60.9), look: 0.35, ...vaiC(VOCE_D180, kv) });
  } else if (t < CORTES180[16]) {
    // ——— 15 · "e joão cede. quando jesus sai da água,": os dois na água; João ACENA que sim e põe a mão no ombro de Jesus; Jesus DESCE na água (inclinado para longe de
    //      João, os olhos sempre fora da água) e SAI dela, com a água escorrendo ———
    _cena = '15 batismo'; _foco = ['jesus', 'joao']; _alt = 0.30; _fora = true;
    jordao();
    { const al = [(JE[0] + JJ[0]) / 2 - 0.15, 0.35, (JE[1] + JJ[1]) / 2]; camMove(t, CORTES180[15], CORTES180[16], pos(al, -18, 5.7, 1.5), pos(al, -16, 5.55, 1.45), al, al, 38); }
    const kc = ease(t, ...CEDE15_T) * (1 - ease(t, 61.6, 61.9)), ko = ease(t, ...OMBRO15_T), km = mergulho(t, MERGULHO15);
    const [sx, sz, sanda] = andaLin(t, ...SAI15_T, JE, JE_RASO);   // [v185 rev 1] depois do mergulho Jesus SAI da água andando para o raso (continua no 16)
    PJ(sx, sz, { look: 0.2, lean: -5 * km, ...SOLTO_J180, ...(sanda ? passo(t, 6.0) : {}) }, yAgua(sz) - 0.12 * km);
    PJo(...JJ, { look: -0.45, queixo: 0.3 * kc, ...maoOmbro('joao', -1, 'jesus', ko * (1 - ease(t, 62.8, 63.3))) });
    if (ko > 0.95 && t < 62.8) _ombro = { quem: 'joao', sd: -1, outro: 'jesus' };
    _mergulho180 = { k: 'jesus', km };
    if (t > MERGULHO15[2]) gotas180(t, MERGULHO15[2] + 0.1, poseCartao('jesus', 300, 430), 12, 0.32);
    if (t > MERGULHO15[0] + 0.15) aneis180(t, MERGULHO15[0] + 0.15, V3(JE[0], 0, JE[1]));   // (os anéis ficam onde ele mergulhou)
  } else if (t < CORTES180[17]) {
    // ——— 16 · "o céu se abre,": da altura da ÁGUA, olhando rio acima: Jesus na água (João não é desenhado: o _foco é só Jesus) e o CÉU: as nuvens se AFASTAM em
    //      "abre" e a coluna de luz suave desce de fora do quadro até Jesus (a poça na água em volta dele); Jesus ergue o rosto ———
    _cena = '16 ceu'; _foco = ['jesus']; _alt = 0.25; _fora = true;
    jordao(ease(t, ABRE16_T[0] - 0.3, ABRE16_T[1] + 0.3));   // o céu se APROFUNDA enquanto as nuvens se abrem (rampa de 1,4 s)
    camPlano180(t, '16', CORTES180[16], CORTES180[17]);   // [v185 rev 1] na altura da água, nivelada, rio acima: só céu atrás da cabeça e dos ombros; o horizonte abaixo dos ombros (regra 139)
    const ka = ease(t, ...ABRE16_T), kd = ease(t, LUZ16_180, LUZ16_180 + 1.0), kp = ease(t, LUZ16_180 + 0.95, LUZ16_180 + 1.35), ke = ease(t, 64.6, 65.05);
    nuvens180(ka);
    { const [sx, sz, sanda] = andaLin(t, ...SAI15_T, JE, JE_RASO); PJ(sx, sz, { look: 0, ergue: 0.45 * ke, cima: ke > 0.9 ? 1 : 0, ...(sanda ? passo(t, 6.0) : {}) }); }   // [v185 rev 1] termina de sair para o raso (até 64,3) e pára
    feixe180('jesus', kd); if (_feixe) _feixe.tPoca = LUZ16_180 + 1.4;
    POCA_H.position.set(JE_RASO[0], AGUA_Y + 0.012, JE_RASO[1] + 0.1); POCA_H.visible = kp > 0.01; POCA_H.material.opacity = 0.75 * kp;
    if (ke > 0.9) _cima.push('jesus');
  } else if (t < CORTES180[18]) {
    // ——— 17 · "o espírito de deus desce como pomba sobre ele,": Jesus na luz, mais de PERTO (a mesma câmera rio acima do 16); a POMBA branca desce de cima, dentro da
    //      coluna, batendo as asas, e pára pairando ACIMA da cabeça dele (sem encostar) ———
    _cena = '17 pomba'; _foco = ['jesus']; _alt = 0.30; _fora = true;
    jordao(1);
    camPlano180(t, '17', CORTES180[17], CORTES180[18]);
    nuvens180(1);
    PJ(...JE_RASO, { look: 0, ergue: 0.45, cima: 1 });
    _cima.push('jesus');
    ceuAberto();
    { const kd = ease(t, ...POMBA17_T), T0 = topoCartao('jesus'), Pk = d => atrasCam(V3(T0.x, T0.y + POMBA_ALT + (1 - d) * POMBA_DESCE_M, T0.z), 'jesus', -0.05); pomba180(Pk(kd), POMBA_S180, kd < 1 ? 0.5 + 0.5 * Math.sin(t * 13) : 0.35 + 0.3 * Math.sin(t * 9), 1, SPx(Pk(0))[1]); }   // (o 5º argumento: onde ela estava na tela no começo da descida, para a AUDIT PO3)
  } else if (t < CORTES180[19]) {
    // ——— 18 · "e uma voz lá de cima crava: 'este é o meu filho amado, em quem me agrado'": Jesus na água, na luz, sereno com o rosto erguido; a pomba pairando acima
    //      dele (João não é desenhado: o _foco é só Jesus); a câmera rio acima, de novo mais aberta (≥ 20% menor que no 17: sem jump cut) ———
    _cena = '18 voz'; _foco = ['jesus']; _alt = 0.30; _fora = true;
    jordao(1);
    camPlano180(t, '18', CORTES180[18], CORTES180[19]);
    nuvens180(1);
    PJ(...JE_RASO, { look: 0, ergue: 0.45, cima: 1 });
    _cima.push('jesus');
    ceuAberto(); pombaPaira();
  } else if (t < CORTES180[20]) {
    // ——— 19 · "fica aquele silêncio que pesa, como se todo mundo entendesse": de cima do rio, olhando a MARGEM: a galera (três: GALERA19, sem os fariseus) PARADA, olhando Jesus na luz (fora do quadro, à direita) ———
    _cena = '19 silencio'; _foco = ['fiel', 'povo2']; _alt = 0.25; _fora = true;
    jordao(1);
    camMove(t, CORTES180[19], CORTES180[20], CAM19[0], CAM19[1], CAM19[2], CAM19[2], 44);
    // (Jesus e João ficam FORA do quadro, à direita do mundo: o que todos olham; não são desenhados)
    for (const k of GALERA19) PF(k, ...M19[k], { look: lookPara(M19[k], JE_RASO), queixo: -0.05 });
    _grupo = { nome: 'todo mundo', ks: GALERA19, n: 3, cabecas: true };
  } else {
    // ——— 20 · "que algo grande acabou de começar.": Jesus de PERTO, sereno, o rosto um pouco erguido; a luz atrás dos ombros (contraluz: regra 128); a câmera chega devagar ———
    _cena = '20 comeca'; _foco = ['jesus']; _alt = 0.40; _fora = true;   // (a luz atrás dos ombros: contraluz180, acima da água)
    jordao(1);
    closeA([JE_RASO[0], JE_RASO[1]], CORTES180[20], DUR, 8, 6, 4.0, 3.8, 0.45, 36, 0.0);   // (NIVELADA, o céu mais fundo do céu aberto atrás)
    PJ(...JE_RASO, { look: 0, ergue: 0.2 });
    contraluz180('jesus', 0.6);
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
  auditoria099(res, vis); auditoria108(res, vis); auditoria118(res, vis); auditoria123(res, vis); auditoria128(res, vis); auditoria133(res, vis); auditoria137(res, vis); auditoria145(res, vis); auditoria180(res, vis);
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
    // [145 rev 3] as amostras medem a BORDA DO FEIXE sobre o FUNDO: os cartões escondidos (com a coluna passando atrás do corpo até o chão, a amostra a 0,35 do raio na linha dos ombros caía no CABELO de quem recebe e media o cartão, não a luz)
    const _escA18 = [...Object.values(cards).map(c => c.m), POMBA180].filter(m => m.visible);   /* [v185] a pomba (sprite opaco à frente da luz) fora da medida da COR da luz */ _escA18.forEach(m => m.visible = false); R.render(scene, cam);
    const L1 = tela(y); res.feixeY = [+y.toFixed(2), +F.ponta.toFixed(2), L1 ? +L1.R0.toFixed(2) : 0];
    if (L1) { const c = amostra(L1.xc, L1.yc, 12); if (c) { const mm = Math.max(...c) - Math.min(...c), lum = lumC(c); res.colunaCor = c.map(v => Math.round(v)); res.colunaLum = Math.round(lum); res.feixeRpx = Math.round(L1.Rpx);
        if (mm < 25 || lum >= 245) res.caixas.push(`COLUNA de luz sem cor no eixo (RGB ${c.map(v => v.toFixed(0)).join(',')}, max−min ${mm.toFixed(0)}, lum ${lum.toFixed(0)}): lê fumaça/holofote`);
        const r1 = bordas(L1, lum, 'do eixo'); if (r1) res.caixas.push(r1);
        const y2 = T.y - 0.5, L2 = F.ponta < y2 - 0.3 ? tela(y2) : null; if (L2) { const r2 = bordas(L2, null, 'dos ombros'); if (r2) res.caixas.push(r2); } } }
    _escA18.forEach(m => m.visible = true); R.render(scene, cam);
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
    for (const k of vk) { if (k === F.k || (typeof ANJOS !== 'undefined' && ANJOS.includes(k))) continue; const c = cards[k].m, s = c.scale.x, A = poseCartao(k, 300, 500)   /* [145 rev 3] os ANJOS sobem e descem DENTRO da coluna ("sobre o filho do homem"): não são uma 2ª pessoa recebendo a luz; o caso feixePega (Natanael no cone) continua acusando */, qA = proj(A.x, A.y, A.z), qE = proj(...A.clone().addScaledVector(Rt, 0.25 * s).toArray()), r = Math.abs(qE[0] - qA[0]);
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
  const escP = [POMBA180].filter(m => m.visible); escP.forEach(m => m.visible = false);   // [v185 r3] a pomba (sprite opaco à frente da luz, como os cartões) fora da medida da LUZ, igual às outras 3 medidas: o ponto do eixo (topo + 0,35 m) fica sob o desenho dela
  luz.forEach(m => m.visible = false); R.render(scene, cam); const a = {}; for (const [nm, q] of Object.entries(pts)) a[nm] = dentro(q) ? lum(q) : null;
  luz.forEach(m => m.visible = true); R.render(scene, cam); for (const [nm, q] of Object.entries(pts)) out[nm] = a[nm] == null ? null : +(lum(q) - a[nm]).toFixed(1);
  escP.forEach(m => m.visible = true); R.render(scene, cam);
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
  for (const [k] of vis) { for (const c of CENARIO) { if (!['oliveira', 'palmeira', 'arbusto', 'figueira'].includes(c.tipo)) continue; let vv = true, p = c.g; while (p) { if (!p.visible) vv = false; p = p.parent; } if (!vv) continue;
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
const OLHO_REDIR = { falaSerio: 'serenoN', falaSerenoN: 'serenoN', falaN: 'serenoN', falaPerplexo: 'perplexo', falaAlegre: 'alegre', gritaChoque: 'choque', maravilha: 'surprised', assombro: 'perplexo',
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
  const cv = [...Object.values(cards), { m: POMBA180 }].filter(c => c.m.visible); cv.forEach(c => c.m.visible = false); const gl = R.getContext(); let best = null;   // [v185] a pomba (sprite opaco à frente da luz) fora da medida da BORDA do glow, como os cartões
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
// ═════════ [145] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE: regra 140) ═════════
//   AL o "longe" aponta LONGE (regra 173: cotovelo abaixo do ombro, ombro → mão ≤ 30° da horizontal, a mão ≥ 5% da borda, a palma aberta: de 139) · LV Natanael LEVANTA
//   (o topo da cabeça sobe ≥ 15% do corpo: de 139) · CO a CORRIDA de Filipe cruza ≥ 1/3 da largura com câmera fixa (regra 10) · P6 a pele de Natanael e de Filipe na faixa
//   dos outros · E9 Jesus sem sorriso de olhos fechados nem sorriso de canto; Natanael e Filipe nunca de olhos fechados (lição: "sorriso de olho fechado lê presunçoso/
//   sonolento") · DS o "desconfiado" de Natanael nunca lê bravo, debochado nem sonolento (nada da família raiva, nada de 'confuso'/'sorrisoFalso'/'disfarca', cabeça
//   tombada ≤ 4°) · VC "vira a chave": depois de "vira" o rosto é de ESPANTO (família choque, sem raiva); depois da troca, a REVERÊNCIA: de joelhos, mãos postas, o rosto
//   ERGUIDO, olhos abertos, sem sorriso · FG a FIGUEIRA lê ÁRVORE FRONDOSA (copa ≥ 1,2× mais larga que alta na tela, o tronco à vista abaixo dela ≥ 30% da altura da árvore)
//   · CA o "céu aberto": o feixe acende sobre JESUS (o eixo dentro da meia-largura do cartão dele; os outros FORA do feixe: regra 80), a poça pousa, os ANJOS (cartões de luz com asas; o MEIO do desenho)
//   ficam a ≤ 1× a meia-largura do cartão de Jesus do eixo [rev 2: era 1,5×; agora o MESMO limite da regra 80 para o eixo do feixe] e onde o feixe soma ≥ 40 (medido no pixel) [rev 1], longe do contorno de qualquer cabeça (≥ 0,5 raio:
//   regras 13/125 — nada de auréola), SOBEM e DESCEM ≥ 10% da altura da tela; toda peça de luz tem ALFA ZERO em toda a borda do quad (regra 140); [rev 1] nenhum pixel
//   em BRANCO NEUTRO onde a luz soma (regras 28/107) e a borda do feixe sem VINCO (a luz somada parte suave e sobe em ≥ 60 px: regra 140)
const ORA_V = [490, 520], ORA_ANG = 30, ORA_JUNTAS = 60, ORA_KMIN = 0.5, CONFISSAO_ALT = 0.40;   // [rev 1 da v146] as mãos postas e a confissão de perto (ver a REVERÊNCIA)
const APONTA_ANG = 30, APONTA_BORDA = 0.05, LEVANTA_MIN = 0.15, CORRE_MIN = 1 / 3, CABECA_TOMBA = 4, COPA_RAZAO = 1.2, TRONCO_VIS = 0.30, ANJO_FOLGA = 0.5, ANJO_SOBE = 0.10, ANJO_EIXO = 1.0, ANJO_GANHO = 40;   // [rev 2] cada risco a ≤ 1× a meia-largura do cartão de Jesus do eixo, onde o feixe soma ≥ 40
const _lv145 = {}, _co145 = {}, _an145 = {};
const E_PROIBE145 = /^(serenoSorri|sorri|ri$|risada|happy|ternura|sorrisoFalso|disfarca)/;
const DEBOCHE145 = ['confuso', 'falaConfuso', 'sorrisoFalso', 'disfarca'];
// [rev 1 da v146 · regra 140, "vinco vertical na borda do feixe"] a LUZ SOMADA pelo feixe (o quadro com as peças do feixe menos o quadro sem elas; sem os cartões, os riscos
//   e a poça nas duas vezes), em faixas de 32 linhas de 48 em 48 px, do alto do quadro até 20 px acima do topo da cabeça de quem recebe, só onde o feixe soma ≥ 60 no
//   pico. Em cada faixa, o perfil normalizado n(x) = luz/pico (média das 32 linhas, suavizado em 5 px), de cada lado do eixo, de FORA para DENTRO, a partir de onde ele
//   passa de 2% do pico: (1) a inclinação de PARTIDA (os 4 px seguintes) ≤ FEIXE_RAMPA_INI/px; (2) a subida até 90% do pico dura ≥ FEIXE_RAMPA_PX px; (3) a partida é
//   SUAVE: ≤ FEIXE_RAMPA_SUAVE × a inclinação média da subida (um degradê LINEAR parte na inclinação média, 1×, e faz a quina = o vinco; smoothstep/gaussiano partem
//   de ~0). Devolve o pior caso de cada medida.
const FEIXE_RAMPA_INI = 0.02, FEIXE_RAMPA_PX = 60, FEIXE_RAMPA_SUAVE = 0.7, FEIXE_RAMPA_G = 60;   // G: só as faixas em que o feixe soma ≥ 60 no pico (abaixo disso 1 de luminância já passa de 1,7% do pico e a partida a 2% não se mede). SUAVE: na teoria o smoothstep parte (de 2% do pico) em 0,38× a média da subida e o linear em 1,0×; 0,7 é o meio   // (só as faixas em que o feixe soma ≥ 40 no pico: abaixo disso 1 de luminância já é 2,5% do pico)
function feixeRampa145() { if (!_feixe || !_feixe.ms.length) return null; const gl = R.getContext(), k = _feixe.k, qT = SPx(topoCartao(k)), ax = Math.round(SPx(_feixe.P)[0]);
  const esconde = [...Object.values(cards).map(c => c.m), POCA_H, POMBA180].filter(m => m.visible); esconde.forEach(m => m.visible = false);   // [v185] a POMBA (sprite opaco à frente da luz, como os cartões) não entra na medida da LUZ
  const n = 32, faixas = []; for (let y = 24; y < qT[1] - 20 - n; y += 48) faixas.push(y);
  const ler = () => faixas.map(y => { const b = new Uint8Array(4 * W * n); gl.readPixels(0, H - y - n, W, n, gl.RGBA, gl.UNSIGNED_BYTE, b); return b; });
  R.render(scene, cam); const A = ler(); _feixe.ms.forEach(m => m.visible = false); R.render(scene, cam); const B = ler(); _feixe.ms.forEach(m => m.visible = true);
  esconde.forEach(m => m.visible = true); R.render(scene, cam);
  const out = { ini: 0, px: 1e9, quina: 0, onde: null };
  faixas.forEach((y, j) => { const g = new Float32Array(W); for (let r = 0; r < n; r++) for (let x = 0; x < W; x++) { const i = 4 * (r * W + x); g[x] += (0.299 * (A[j][i] - B[j][i]) + 0.587 * (A[j][i + 1] - B[j][i + 1]) + 0.114 * (A[j][i + 2] - B[j][i + 2])) / n; }
    const s = new Float32Array(W); for (let x = 0; x < W; x++) { let a = 0, c = 0; for (let d = -2; d <= 2; d++) if (x + d >= 0 && x + d < W) { a += g[x + d]; c++; } s[x] = a / c; }
    let G = 0; for (let x = Math.max(0, ax - 40); x < Math.min(W, ax + 40); x++) G = Math.max(G, s[x]); if (G < FEIXE_RAMPA_G) return; const nn = x => s[Math.max(0, Math.min(W - 1, x))] / G;
    for (const sd of [-1, 1]) { let xs = null; for (let x = ax; x >= 0 && x < W && nn(x) >= 0.02; x += sd) xs = x;   // (do eixo para FORA, até o perfil cair abaixo de 2%: um pixel solto lá fora não conta)
      if (xs == null) continue;   // [v185] sem pixel >= 2% a partir do eixo: nada a medir (o guarda original estava DENTRO do comentário e o laço do x9 não terminava); o corte pela borda (xs<=8) continua medido como antes
      const d = -sd, ini = (nn(xs + 4 * d) - nn(xs)) / 4; let x9 = xs; while (Math.abs(x9 - ax) > 0 && nn(x9) < 0.9) x9 += d; const px = Math.abs(x9 - xs);
      // (a PARTIDA medida em posição FRACIONÁRIA — onde o perfil, interpolado entre os pixels, cruza 2% e 90% —: sem o degrau de 1 px a medida varia contínua)
      const xo = xs - d, NF = tt => { const i = Math.floor(tt), f = tt - i; return (1 - f) * nn(xo + i * d) + f * nn(xo + (i + 1) * d); };
      const t0 = (0.02 - nn(xo)) / Math.max(1e-6, nn(xs) - nn(xo)); let i9 = 1; while (i9 < px + 2 && nn(xo + i9 * d) < 0.9) i9++;
      const t9 = (i9 - 1) + (0.9 - nn(xo + (i9 - 1) * d)) / Math.max(1e-6, nn(xo + i9 * d) - nn(xo + (i9 - 1) * d)), q = t9 > t0 ? ((NF(t0 + 4) - 0.02) / 4) / (0.88 / (t9 - t0)) : 9;
      if (ini > out.ini) out.ini = ini; if (px < out.px) out.px = px; if (q > out.quina) { out.quina = q; out.onde = [xs, y + n / 2]; } } });
  return out.px === 1e9 ? null : { ini: +out.ini.toFixed(4), px: out.px, partida: +out.quina.toFixed(3), onde: out.onde }; }
// [rev 1 da v146 · regras 28/107] o feixe NUNCA estoura em BRANCO NEUTRO: no quadro inteiro, os pixels em que a luz de Deus (as peças do feixe, os riscos e a poça)
//   soma ≥ 4 de luminância e que ficam com min ≥ BRANCO_MIN e max − min < BRANCO_COR (branco/ciano sem cor = "sol"); conta e devolve o primeiro
const BRANCO_MIN = 235, BRANCO_COR = 25;
function feixeBranco145() { if (!_feixe) return null; const gl = R.getContext(), luz = [..._feixe.ms, POCA_H].filter(m => m.visible);   // [rev 3] os anjos agora são CARTÕES (não somam luz)
  const A = new Uint8Array(4 * W * H), B = new Uint8Array(4 * W * H); R.render(scene, cam); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, A);
  luz.forEach(m => m.visible = false); R.render(scene, cam); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, B); luz.forEach(m => m.visible = true); R.render(scene, cam);
  let n = 0, um = null, nc = 0, umc = null; for (let i = 0; i < W * H; i++) { const j = 4 * i, r = A[j], g = A[j + 1], b = A[j + 2], mn = Math.min(r, g, b);
    if (0.299 * (r - B[j]) + 0.587 * (g - B[j + 1]) + 0.114 * (b - B[j + 2]) < 4) continue;
    if ((r >= ESTOURO_CANAL) + (g >= ESTOURO_CANAL) + (b >= ESTOURO_CANAL) >= 2) { nc++; if (!umc) umc = [i % W, H - 1 - Math.floor(i / W), r, g, b]; }   // [rev 3] DOIS canais estourados (amarelo 255,255,x; ciano x,255,255)
    if (mn < BRANCO_MIN || Math.max(r, g, b) - mn >= BRANCO_COR) continue; n++; if (!um) um = [i % W, H - 1 - Math.floor(i / W), r, g, b]; }
  return { n, um, nc, umc }; }
// [rev 3 da v146 · regras 13/28/125, "o brilho em volta de Jesus é auréola"] o PERFIL da luz somada pelo feixe NO EIXO (9 px de largura; o quadro com as peças do feixe
//   menos o quadro sem elas, SEM os cartões nas duas vezes; média móvel de 9 linhas), do alto do quadro até o topo da cabeça de quem recebe: o MAIOR ganho na faixa da
//   CABEÇA (do topo até PICO_FAIXA m acima dele, na tela) não pode passar do MAIOR ganho da COLUNA acima dela (um máximo local junto da cabeça = auréola/chama)
const PICO_FAIXA = 0.5, ESTOURO_CANAL = 250;
function feixePico145() { if (!_feixe || !_feixe.ms.length) return null; const gl = R.getContext(), k = _feixe.k, T = topoCartao(k), qT = SPx(T), qF = SPx(V3(T.x, T.y + PICO_FAIXA, T.z)), ax = Math.round(SPx(_feixe.P)[0]);
  const y0 = Math.round(qT[1]), yF = Math.round(qF[1]); if (y0 < 40 || yF < 20) return null;
  const esconde = [...Object.values(cards).map(c => c.m), POMBA180].filter(m => m.visible); esconde.forEach(m => m.visible = false);   // [v185] a pomba fora da medida da luz
  const ler = () => { const b = new Uint8Array(4 * 9 * y0); gl.readPixels(ax - 4, H - y0, 9, y0, gl.RGBA, gl.UNSIGNED_BYTE, b); return b; };
  R.render(scene, cam); const A = ler(); _feixe.ms.forEach(m => m.visible = false); R.render(scene, cam); const B = ler(); _feixe.ms.forEach(m => m.visible = true); esconde.forEach(m => m.visible = true); R.render(scene, cam);
  const g = new Float32Array(y0); for (let r = 0; r < y0; r++) { let v = 0; for (let c = 0; c < 9; c++) { const i = 4 * (r * 9 + c); v += 0.299 * (A[i] - B[i]) + 0.587 * (A[i + 1] - B[i + 1]) + 0.114 * (A[i + 2] - B[i + 2]); } g[r] = v / 9; }   // r = 0: a linha do topo da cabeça (y0), subindo
  const s = r => { let v = 0, c = 0; for (let d = -4; d <= 4; d++) if (r + d >= 0 && r + d < y0) { v += g[r + d]; c++; } return v / c; };
  const nb = y0 - yF; let cab = -1e9, onde = 0, col = -1e9; for (let r = 4; r < y0 - 8; r++) { const v = s(r); if (r <= nb) { if (v > cab) { cab = v; onde = y0 - r; } } else if (v > col) col = v; }
  return { cab: +cab.toFixed(1), col: +col.toFixed(1), y: onde, x: ax }; }
// [rev 1 da v146] o quanto o FEIXE soma (sem os riscos, sem os cartões) no ponto de cada risco visível (8×8 px): o menor
function anjoGanho145() { if (!_feixe || !_anjos145) return null; const ens = _anjos145.ms.filter(e => e.m.visible); if (!ens.length) return null;   // [rev 3] no MEIO de cada anjo (cartão de luz)
  const gl = R.getContext(), es = Object.values(cards).map(c => c.m).filter(m => m.visible), pts = ens.map(e => SPx(anjoCentro145(e))), n = 8, bb = new Uint8Array(4 * n * n);
  const lum = q => { gl.readPixels(Math.round(q[0]) - n / 2, H - Math.round(q[1]) - n / 2, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); let v = 0; for (let i = 0; i < bb.length; i += 4) v += 0.299 * bb[i] + 0.587 * bb[i + 1] + 0.114 * bb[i + 2]; return v / (n * n); };
  es.forEach(m => m.visible = false); R.render(scene, cam); const a = pts.map(lum); _feixe.ms.forEach(m => m.visible = false); R.render(scene, cam); const b = pts.map(lum);
  _feixe.ms.forEach(m => m.visible = true); es.forEach(m => m.visible = true); R.render(scene, cam);
  let mn = 1e9, onde = null; a.forEach((v, i) => { if (v - b[i] < mn) { mn = v - b[i]; onde = pts[i]; } }); return { g: +mn.toFixed(1), onde: onde.slice(0, 2).map(v => Math.round(v)) }; }
// a maior opacidade (0..255) da TEXTURA de um quad de luz na BORDA (as 4 linhas de fora do canvas)
function bordaAlfa145(m) { const im = m.material.map && m.material.map.image; if (!im || !im.getContext) return 0; const w = im.width, h = im.height, d = im.getContext('2d').getImageData(0, 0, w, h).data; let mx = 0;
  for (let x = 0; x < w; x++) for (const y of [0, h - 1]) mx = Math.max(mx, d[4 * (y * w + x) + 3]);
  for (let y = 0; y < h; y++) for (const x of [0, w - 1]) mx = Math.max(mx, d[4 * (y * w + x) + 3]);
  return mx; }
function auditoria145(res, vis) {
  const visK = k => cards[k] && cards[k].m.visible;
  // (AL · regra 173, de 139) cotovelo abaixo do ombro, a linha ombro → mão a ≤ 30° da horizontal, a mão ≥ 5% da borda do quadro, a palma aberta
  if (_apontaLonge && visK(_apontaLonge.k)) { const { k, sd } = _apontaLonge, po = _pose[k], b = bracoPos(po.arms, sd), ang = Math.abs(Math.atan2(b.sh[1] - b.mao[1], Math.abs(b.mao[0] - b.sh[0]))) * 180 / Math.PI, q = SPx(maoW(k, sd));
    res.aponta = +ang.toFixed(1);
    if (b.cot[1] < b.sh[1]) res.caixas.push(`APONTA: o cotovelo de ${k} acima do ombro (regra 173)`);
    if (ang > APONTA_ANG) res.caixas.push(`APONTA: o braço de ${k} a ${ang.toFixed(0)}° da horizontal (> ${APONTA_ANG}°: regra 173)`);
    if (Math.min(q[0], W - q[0]) / W < APONTA_BORDA) res.caixas.push(`APONTA: a mão de ${k} a ${(Math.min(q[0], W - q[0]) / W * 100).toFixed(2)}% da borda (< 5%)`);
    if (po.concha !== (sd < 0 ? 'e' : 'd')) res.caixas.push(`APONTA: ${k} sem a palma aberta (nunca o dedo)`); }
  // (LV · de 139) do 1º quadro de joelhos ao fim, o topo da cabeça sobe ≥ 15% da altura do corpo na tela (pés → topo de pé)
  if (_levanta145 && visK(_levanta145.k)) { const k = _levanta145.k, yT = SPx(topoCartao(k))[1];
    if (_t <= _levanta145.a + 1e-6 && _lv145[_cena] === undefined) _lv145[_cena] = yT;
    if (_t >= _levanta145.b && _lv145[_cena] !== undefined) { const alt = Math.abs(SPx(poseCartao(k, 300, 975))[1] - SPx(poseCartao(k, 300, 150))[1]) || 1, g = (_lv145[_cena] - yT) / alt; res.levanta = +g.toFixed(3);
      if (g < LEVANTA_MIN) res.caixas.push(`LEVANTA: a cabeça de ${k} sobe só ${(g * 100).toFixed(1)}% do corpo (< 15%)`); } }
  // (CO · regra 10) a corrida com câmera FIXA: no fim, Filipe cruzou ≥ 1/3 da largura NA TELA (o ponto de partida projetado com a câmera do quadro)
  if (_corre145 && visK(_corre145.k)) { const k = _corre145.k, x = SPx(cards[k].m.position)[0], x0 = SPx(V3(_corre145.x0[0], cards[k].m.position.y, _corre145.x0[1]))[0];
    if (_corre145.ka >= 0.999) { const g = Math.abs(x - x0) / W; res.corre = +g.toFixed(3); if (g < CORRE_MIN) res.caixas.push(`CORRIDA: ${k} cruza só ${(g * 100).toFixed(1)}% da largura (< 33%: regra 10)`); } }
  // (CO2 · regra 10) a TRAVESSIA andando de 08a, também com câmera FIXA: no último quadro do plano, Natanael cruzou ≥ 1/3 da largura NA TELA desde o ponto de partida
  if (_anda145 && visK(_anda145.k) && _anda145.fim) { const k = _anda145.k, x = SPx(cards[k].m.position)[0], x0 = SPx(V3(_anda145.x0[0], cards[k].m.position.y, _anda145.x0[1]))[0], g = Math.abs(x - x0) / W;
    res.anda = +g.toFixed(3); if (g < CORRE_MIN) res.caixas.push(`TRAVESSIA: ${k} cruza só ${(g * 100).toFixed(1)}% da largura (< 33%: regra 10)`); }
  // (P6 · "ninguém marcado por cor de pele") a pele de Natanael e de Filipe a ≤ 30 de luminância da média dos outros
  { const outros = ['jesus', 'pedro', 'rei', 's1', 's2', 'guarda', 'servo', 'colega'].map(k => lumHex(ELENCO[k].pele)), med = outros.reduce((a, b) => a + b, 0) / outros.length;
    for (const k of ['natanael', 'filipe']) { const d = lumHex(ELENCO[k].pele) - med; if (Math.abs(d) > PELE_FAIXA) res.caixas.push(`PELE de ${k} fora da faixa (${d.toFixed(1)}: > ${PELE_FAIXA})`); } }
  // (E9 · lições "sorriso de olho fechado lê presunçoso/sonolento") Jesus: nada de olhos fechados nem sorriso de canto; Natanael e Filipe: nunca de olhos fechados
  for (const k of ['jesus', 'natanael', 'filipe']) { if (!visK(k)) continue; const e = (_pose[k] || {}).e || '';
    if (FECHA.includes(e) || E_PROIBE145.test(e)) res.caixas.push(`EXPRESSÃO de ${k} proibida ('${e}': olhos abertos, nada de sorriso presunçoso/sonolento)`); }
  // (DS · "desconfiado não pode ler bravo nem presunçoso") enquanto Natanael desconfia (do 1º quadro até "vira a chave"): nada de raiva, deboche nem cabeça tombada
  if (visK('natanael') && _t < CHAVE_T[0]) { const po = _pose.natanael, e = po.e || '';
    if (FAMILIA(e) === 'raiva' || RAIVA.includes(e)) res.caixas.push(`DESCONFIADO BRAVO: natanael com '${e}' (família raiva)`);
    if (DEBOCHE145.includes(e) || FAMILIA(e) === 'trama') res.caixas.push(`DESCONFIADO DEBOCHADO: natanael com '${e}' (sobrancelha torta/sorriso de canto lê presunçoso)`);
    if (Math.abs(po.cabeca || 0) > CABECA_TOMBA) res.caixas.push(`DESCONFIADO SONOLENTO: a cabeça de natanael tombada ${(po.cabeca || 0).toFixed(1)}° (> ${CABECA_TOMBA}°: lê cochilo)`); }
  // (VC · "vira a chave = espanto que vira reverência") depois de "vira": o ESPANTO (família choque, nunca a raiva); depois da troca (rever): de joelhos, mãos postas,
  //   rosto erguido, olhos abertos, sem sorriso
  if (_chave145 && visK(_chave145.k)) { const k = _chave145.k, po = _pose[k], e = po.e || '';
    if (_chave145.rever === undefined || _t < _chave145.rever) { if (_t >= _chave145.t0 && (FAMILIA(e) !== 'choque' || RAIVA.includes(e))) res.caixas.push(`VIRA A CHAVE sem espanto: ${k} com '${e}' (precisa da família choque, sem raiva)`); }
    else { if ((po.aj || 0) < 0.999 && _t >= JOELHO_T[1]) res.caixas.push(`REVERÊNCIA: ${k} não está de joelhos (aj ${(po.aj || 0).toFixed(2)})`);
      if (!po.ora && _t >= POSTA_T[1]) res.caixas.push(`REVERÊNCIA: ${k} sem as mãos postas`);
      // [rev 1 da v146 · regra 90] as mãos POSTAS medidas no DESENHO (os punhos colados de 139 liam BRAÇOS CRUZADOS): as duas PALMAS abertas (p.palmas, dedos para cima:
      //   palmasK ≥ ORA_KMIN), lado a lado (os punhos a ≤ ORA_JUNTAS unidades um do outro: palma contra palma), os punhos em v ORA_V[0]–ORA_V[1] e cada ANTEBRAÇO subindo
      //   ≥ ORA_ANG° do cotovelo até a mão (o cotovelo baixo e para fora)
      else if (po.ora && _t >= POSTA_T[1]) { const bl = bracoPos(po.arms, -1), br = bracoPos(po.arms, 1);
        if (po.palmas !== true || (po.palmasK ?? 1) < ORA_KMIN) res.caixas.push(`REVERÊNCIA: as mãos postas de ${k} sem as PALMAS de dedos para cima (palmas ${JSON.stringify(po.palmas ?? null)}, palmasK ${(po.palmasK ?? 1).toFixed(3)} < ${ORA_KMIN})`);
        else if (Math.abs(br.mao[0] - bl.mao[0]) > ORA_JUNTAS) res.caixas.push(`REVERÊNCIA: as palmas de ${k} separadas (${Math.abs(br.mao[0] - bl.mao[0]).toFixed(2)} > ${ORA_JUNTAS}: não se tocam)`);
        else for (const b of [bl, br]) { const v = b.mao[1], ang = Math.atan2(b.cot[1] - b.mao[1], Math.abs(b.mao[0] - b.cot[0])) * 180 / Math.PI;
          if (v < ORA_V[0] || v > ORA_V[1]) { res.caixas.push(`REVERÊNCIA: o punho de ${k} em v ${v.toFixed(2)} (fora de ${ORA_V[0]}–${ORA_V[1]}: as mãos postas no peito)`); break; }
          if (ang < ORA_ANG) { res.caixas.push(`REVERÊNCIA: o antebraço de ${k} a ${ang.toFixed(2)}° (< ${ORA_ANG}°: lê braços cruzados, regra 90)`); break; } } }
      if ((po.ergue || 0) < 0.1 && _t >= POSTA_T[1]) res.caixas.push(`REVERÊNCIA: ${k} sem o rosto erguido (ergue ${(po.ergue || 0).toFixed(2)} < 0,10)`);
      if (FECHA.includes(e) || FAMILIA(e) === 'alegre' || RAIVA.includes(e)) res.caixas.push(`REVERÊNCIA: ${k} com '${e}' (olhos abertos, sem sorriso, sem raiva)`); }
    // [rev 1 da v146] a CONFISSÃO ("filho de deus", _chave145.close) se lê no rosto: quem confessa com ≥ CONFISSAO_ALT da altura do quadro (o 13 antigo dava 26%)
    if (_chave145.close && _t >= _chave145.close[0] - 1e-6 && _t <= _chave145.close[1] + 1e-6) { const m = cards[k].m, T = topoCartao(k), qt = proj(T.x, T.y, T.z), qp = proj(m.position.x, m.position.y, m.position.z), alt = (qt[1] - qp[1]) / 2;
      if (alt < CONFISSAO_ALT) res.caixas.push(`CONFISSÃO pequena: ${k} com ${(alt * 100).toFixed(2)}% da altura (< ${CONFISSAO_ALT * 100}%)`); } }
  // (FG · "a figueira precisa ler como árvore frondosa, não cone nem tufo") nos planos em que ela é o objeto (01, 11): a COPA mais larga que alta (≥ 1,2×) e o TRONCO à vista
  //   abaixo da copa (≥ 30% da altura da árvore na tela)
  if (_obj && _obj[0] === 'a figueira' && visivel(FIGUEIRA)) { const copa = FIGUEIRA.children.filter(m => m.geometry.type !== 'CylinderGeometry'), tudo = cenaTela128([FIGUEIRA]), cc = cenaTela128(copa);
    if (tudo && cc) { const raz = (cc.x1 - cc.x0) / Math.max(1, cc.y1 - cc.y0), tr = (tudo.y1 - cc.y1) / Math.max(1, tudo.y1 - tudo.y0); res.figueira = [+raz.toFixed(3), +tr.toFixed(3)];
      if (raz < COPA_RAZAO) res.caixas.push(`FIGUEIRA lê cone/tufo: a copa só ${raz.toFixed(2)}× mais larga que alta (< ${COPA_RAZAO})`);
      if (tr < TRONCO_VIS) res.caixas.push(`FIGUEIRA sem tronco à vista: ${(tr * 100).toFixed(1)}% da altura abaixo da copa (< 30%)`); } }
  // (CA · "céu aberto e anjos subindo e descendo" = só luz suave)
  if (_anjos145) { const { k, ms, ka } = _anjos145, J = cards[k];
    // o feixe sobre ele (regra 80): o eixo dentro da meia-largura do cartão dele; os outros fora do feixe
    if (_feixe && J.m.visible) { const ax = SPx(_feixe.P)[0], cx = SPx(J.m.position)[0], half = Math.abs(SPx(poseCartao(k, 430, 700))[0] - SPx(poseCartao(k, 300, 700))[0]);
      if (Math.abs(ax - cx) > half) res.caixas.push(`FEIXE fora de ${k}: o eixo a ${Math.abs(ax - cx).toFixed(0)} px do cartão (meia-largura ${half.toFixed(0)} px: regra 80)`);
      const meio = _feixe.ms.find(m => m.userData.feixe === 'largo'); const hf = meio ? 0.5 * meio.scale.x * (H / 2) / Math.tan(cam.fov * Math.PI / 360) / cam.position.distanceTo(meio.position) * 0.6 : 0;
      for (const [o] of vis) { if (o === k || ANJOS.includes(o)) continue; const ox = SPx(cards[o].m.position)[0], oh = Math.abs(SPx(poseCartao(o, 430, 700))[0] - SPx(poseCartao(o, 300, 700))[0]);
        if (Math.abs(ox - ax) - oh < hf) res.caixas.push(`FEIXE pega ${o}: o cartão a ${(Math.abs(ox - ax) - oh).toFixed(0)} px do eixo (< ${hf.toFixed(0)} px do miolo: regra 80)`); } }
    if (_t >= CEU_T + 1.5 && !POCA_H.visible) res.caixas.push('FEIXE sem a poça nos pés (regra 103)');
    // os brilhos: dentro do feixe, longe das cabeças, atrás do cartão
    const fw = cam.getWorldDirection(new THREE.Vector3()), pr = P => P.clone().sub(cam.position).dot(fw);
    for (const e of ms) { const m = e.m; if (!m.visible) continue; const q = SPx(anjoCentro145(e));   // [rev 3] o MEIO do desenho do anjo
      if (_feixe) { const ax = SPx(_feixe.P)[0], half = Math.abs(SPx(poseCartao(k, 430, 700))[0] - SPx(poseCartao(k, 300, 700))[0]);   // [rev 1] não mais a meia-largura do feixe
        if (Math.abs(q[0] - ax) > ANJO_EIXO * half) res.caixas.push(`ANJO longe do eixo do feixe (${Math.abs(q[0] - ax).toFixed(1)} px > ${ANJO_EIXO} × ${half.toFixed(1)} px, a meia-largura do cartão de ${k})`); }
      else res.caixas.push('ANJO sem o feixe (o brilho solto lê medalhão: regra 97)');
      if (pr(m.position) < pr(J.m.position) + 0.05) res.caixas.push(`ANJO NA FRENTE do cartão de ${k} (regra 13)`);
      for (const [o] of vis) { if (ANJOS.includes(o)) continue; const d = anjoFolga145(e, o);   // [rev 3] o ponto do anjo (pés, cabeça, lados, pontas das asas) mais perto da cabeça
        if (d < ANJO_FOLGA) { res.caixas.push(`ANJO junto da cabeça de ${o} (folga ${d.toFixed(3)} raio < ${ANJO_FOLGA}: lê auréola, regras 125/13)`); break; } } }
    // [rev 1] os riscos só onde o feixe SOMA ≥ ANJO_GANHO (medido no pixel, sem os riscos e sem os cartões)
    if (_feixe && _feixe.kd >= 0.999 && !_semBrilho) { const g = anjoGanho145(); res.anjoGanho = g;
      if (g && g.g < ANJO_GANHO) res.caixas.push(`ANJO fora da luz: o feixe soma só +${g.g.toFixed(1)} no anjo em x ${g.onde[0]}, y ${g.onde[1]} (< ${ANJO_GANHO})`); }
    // [rev 1] nada de BRANCO NEUTRO onde a luz de Deus soma (o "sol"/"sol nascente", regras 28/107)
    if (_feixe && !_semBrilho) { const b = feixeBranco145(); res.feixeBranco = b;
      if (b && b.nc > 0) res.caixas.push(`LUZ ESTOURADA em canal colorido: ${b.nc} px com dois canais ≥ ${ESTOURO_CANAL} onde a luz soma (o 1º em x ${b.umc[0]}, y ${b.umc[1]}: RGB ${b.umc.slice(2).join(',')}; regras 28/125)`);
      if (b && b.n > 0) res.caixas.push(`LUZ ESTOURADA em branco neutro: ${b.n} px com min ≥ ${BRANCO_MIN} e max − min < ${BRANCO_COR} onde a luz soma (o 1º em x ${b.um[0]}, y ${b.um[1]}: RGB ${b.um.slice(2).join(',')}; regras 28/107)`); }
    // [rev 3] nenhum MÁXIMO de luz junto da cabeça (auréola/chama): o perfil no eixo
    if (_feixe && _feixe.kd >= 0.999 && !_semBrilho) { const pc = feixePico145(); res.feixePico = pc;
      if (pc && pc.cab > pc.col) res.caixas.push(`PICO NA CABEÇA de ${k}: o feixe soma +${pc.cab.toFixed(1)} junto da cabeça (em y ${pc.y}) > +${pc.col.toFixed(1)}, o máximo da coluna acima (lê auréola: regras 13/28/125)`); }
    // [rev 1] a borda do FEIXE medida no pixel: começa suave e sobe sem quina (feixeRampa145)
    if (_feixe && _feixe.kd >= 0.999 && !_semBrilho) { const r = feixeRampa145(); res.feixeRampa = r;
      if (r) { if (r.ini > FEIXE_RAMPA_INI) res.caixas.push(`FEIXE COM VINCO: a luz somada começa na borda com inclinação ${r.ini.toFixed(4)}/px (> ${FEIXE_RAMPA_INI}: regra 140)`);
        if (r.px < FEIXE_RAMPA_PX) res.caixas.push(`FEIXE COM VINCO: a borda sobe de 2% a 90% em só ${r.px} px (< ${FEIXE_RAMPA_PX}: regra 140)`);
        if (r.partida > FEIXE_RAMPA_SUAVE) res.caixas.push(`FEIXE COM VINCO: a borda parte em ${r.partida.toFixed(3)}× a inclinação média da subida (> ${FEIXE_RAMPA_SUAVE}: degradê linear, quina na borda; em x ${r.onde[0]}, y ${r.onde[1]}: regra 140)`); } }
    // as bordas dos quads de luz (feixe, poça, brilhos): alfa ZERO em toda a borda
    // [rev 3] só os quads de LUZ (feixe e poça): os anjos agora são cartões
    for (const m of [...(_feixe ? _feixe.ms : []), POCA_H]) { if (!m.visible) continue; const a = bordaAlfa145(m); if (a > 0) { res.caixas.push(`LUZ COM BORDA: a textura de um quad de luz tem alfa ${(a / 255).toFixed(4)} (${a}/255) na borda (> 0: regra 140)`); break; } }
    // sobe e desce: por trilha, o quanto andou NA TELA no seu sentido desde que nasceu (fração da altura); no fim da janela, o maior de cada sentido ≥ 10%
    const z = _an145[_cena] || (_an145[_cena] = { y: {}, t: -9, sobe: 0, desce: 0, n: 0 });
    // (a AUDIT roda mais de uma vez no MESMO quadro: a 2ª chamada não mexe na conta; um quadro que pula recomeça a conta)
    if (Math.abs(_t - z.t) < 1e-6) { /* o mesmo quadro */ }
    else if (Math.abs(_t - z.t - 1 / 30) < 0.004 || z.t < 0) ms.forEach(e => { const { sg, i } = e, y = SPx(anjoCentro145(e))[1], p = z.y[i];
      if (p && p.sg === sg && (y - p.y) * -sg > 0) { p.ac += (p.y - y) * sg; if (sg > 0) z.sobe = Math.max(z.sobe, p.ac / H); else z.desce = Math.max(z.desce, p.ac / H); p.y = y; } else z.y[i] = { y, sg, ac: 0 }; });
    else z.y = {};
    z.t = _t; res.anjos = [+z.sobe.toFixed(3), +z.desce.toFixed(3)];
    if (_t >= ANJOS_T[1] - 0.35 && ka > 0 && (z.sobe < ANJO_SOBE || z.desce < ANJO_SOBE)) res.caixas.push(`ANJOS não sobem e descem: ${[z.sobe < ANJO_SOBE ? `sobe ${(z.sobe * 100).toFixed(1)}%` : '', z.desce < ANJO_SOBE ? `desce ${(z.desce * 100).toFixed(1)}%` : ''].filter(Boolean).join(', ')} da altura (< 10%)`); }   // [rev 4] só o sentido que falha
  // (OI · regra 3, de 139) uma palma de pé com o punho para fora da linha do ombro e acima de v 560 lê "oi"/tchau
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || !po.palmas || (po.palmasK ?? 1) <= 0.5) continue;
    for (const sd of [-1, 1]) { if (!(po.palmas === true || po.palmas === (sd < 0 ? 'e' : 'd'))) continue; const [u, v] = bracoPos(po.arms, sd).mao, fora = sd * (u - OMBRO[sd]);
      if (fora > 30 && v < 560) res.caixas.push(`PALMA "OI": a palma de pé de ${k} ${fora.toFixed(1)} unidades para fora do ombro (u ${u.toFixed(1)}, v ${v.toFixed(0)}: > 30, acima de v 560)`); } }
}
// ═════════ [180] AUDIT própria do Jordão (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE EXATO: regra 140) ═════════
//   FX  a COLUNA DE LUZ do céu aberto (17–20) passa pelas MESMAS medidas de 145/151: o eixo sobre Jesus (regra 80), ninguém mais no miolo, nada de branco neutro nem canal
//       estourado, nenhum pico na cabeça (auréola), a borda sem vinco, os quads com alfa zero na borda (copiada de p_audit151, sem mudar nenhum limite)
//   EL  ELENCO: em cada plano só os cartões da cena (ELENCO180_OK); um cartão conta quando o retângulo do desenho (u 75–525, v 150–925) toca o quadro (≥ 1 px dentro)
//   (a altura VISÍVEL de quem está na água — da linha da água ao topo da cabeça — vai em res.altVis, só como MEDIDA para o relatório: o _alt da base mede dos pés)
//   QA  QUEIXO NA ÁGUA (regras 18/136): de quem está na água, o ponto do desenho abaixo da barba (u 300, v 480, girado pelo lean) fica ACIMA da água (folga ≥ 0)
//   BT  BATISMO (regras 110/115/154): durante o mergulho (km > 0,05) a mão de João está no OMBRO de quem mergulha (_ombro) e quem mergulha inclina para LONGE de João
//       (o lean com o sinal oposto ao lado de João na tela, nunca 0)
//   MA  MACHADO PARADO: o machado nunca se mexe (o topo do cabo a ≤ MACHADO_MEXE m de onde foi posto) e a lâmina toca o chão (a ponta mais baixa a ≤ 0,08 m): sem golpe
//   PF  PELE DOS FARISEUS (nenhum \"mau\" marcado pela cor): a luminância da pele de fa1, fa2 e sa1 a ≤ PELE_FAIXA da média de João, Jesus e da galera
//   RV  SEM RAIVA: João, Jesus, os fariseus e o saduceu nunca com expressão da família raiva (João corta FIRME e calmo; eles se espantam)
//   PO  POMBA: (1) a borda de baixo do desenho da pomba fica ≥ POMBA_FOLGA da altura acima do topo da cabeça de Jesus (nada encosta: regras 116/132); (2) o centro dela
//       dentro da meia-largura do cartão de Jesus a partir do eixo da coluna (a mesma medida da regra 80); (3) no 18, de POMBA17_T[1] em diante, ela DESCEU ≥ 15% da altura
//   PQ  [v185 r3] POMBA FORA DO QUADRO: com a pomba desenhada (17 e 18), o retângulo INTEIRO do desenho dela (o plano 0,8 × 0,6 × escala: conservador) fica a ≥ POMBA_BORDA (5%) da
//       borda do quadro (topo, esquerda, direita, base) em TODO quadro: a descida é medida desde o 1º quadro, já com a pomba inteira na tela (a r2 media a descida a partir de uma
//       posição FORA do quadro e passava com ~5% de descida visível)
//   NB  [v185 r3 · regra 68] NUVEM180 CORTADA NA BORDA: a checagem N da base só percorre NUVENS; aqui as duas metades NUV180 passam pela MESMA medida (caixa projetada com os
//       cantos dentro E fora do quadro = ERRO) sempre que PARADAS (k ≤ 0,001, fechadas, ou k ≥ 0,999, abertas): fechadas ficam INTEIRAS dentro do quadro e abertas INTEIRAS fora.
//       Só no deslocamento (0 < k < 1, ~0,8 s de ease em \"abre\") elas atravessam a borda saindo de cena, como qualquer nuvem em movimento
//   NA  NUVENS ABREM: no 17, antes de \"abre\" as duas metades estão juntas (centros a ≤ NUV_FECHA em NDC) e depois de ABRE16_T[1] afastadas (≥ NUV_ABRE)
//   PE  PENEIRA: no 12, de PENEIRA11_T[0] + 0,3 até o fim do sacudir, ≥ 3 lascas de palha no quadro e a mais longe ≥ PALHA_LONGE da largura à DIREITA da peneira, ≥ 4 grãos
//       caindo abaixo dela; e as DUAS mãos de João no aro (a ≤ 2,5% da largura do círculo do aro na tela: regra 93)
//   AN  [v185 rev 1 · regras 13/28/139] AURÉOLA NO QUADRO, medida no quadro FINAL (com o céu, a água e a areia: a PICO NA CABEÇA acima mede só a luz que o feixe SOMA, sem o
//       fundo, e ficou cega à coroa de areia + coluna da rodada 1, quando o ponto mais claro da luz era a faixa dourada em volta da cabeça): com a coluna acesa por inteiro,
//       ANEL = o percentil 90 da luminância no anel em volta da cabeça de quem recebe (do contorno — o raio topo↔centro da cabeça × 1,05 — até + AN_ANEL da altura do
//       quadro; a metade de CIMA, o topo e os lados, onde a ferradura da rodada 1 se lia; fora dos cartões e da pomba) e COLUNA = o MESMO percentil 90 na faixa do eixo da
//       coluna (± AN_FAIXA px) de AN_COL[0] a AN_COL[1] da altura do quadro acima do topo da cabeça (fora dos cartões e da pomba). ANEL > COLUNA = ERRO (o ponto mais claro
//       da luz em volta da cabeça lê auréola/coroa; a rodada 1 dava ANEL 222–231 × COLUNA 172–183)
//   MD  [v185 rev 1 · regra 8] MÃOS DADAS NA ÁGUA: a H2 da base (mãos de duas pessoas a < 8% da largura na tela) só vale com a mão acima de 0,75 m do ZERO do mundo, e quem
//       está na água tem o pé do cartão a JY (−0,75 m): nos planos da água (05, 13, 15) ela ficava desligada. Aqui a MESMA medida da H2 (fora de abraço/toque/entrega; a mão
//       que segura um adereço entre as duas mãos fica de fora), com a altura da mão medida do PÉ DO CARTÃO de cada um (> MAOS_ALT180, os mesmos 0,75 m da H2), para todo
//       par em que ao menos um está na água
const AN_ANEL = 0.05, AN_COL = [0.03, 0.15], AN_FAIXA = 30, MAOS_DIST180 = 0.08, MAOS_ALT180 = 0.75;
// o ANEL em volta da cabeça de k e a COLUNA acima dela no quadro final (ver AN); null se a cabeça não está no quadro
function aureola180(k) { if (!cards[k] || !cards[k].m.visible) return null; const gl = R.getContext(), T = SPx(topoCartao(k)), C0 = SPx(poseCartao(k, 300, 300)), Q = SPx(poseCartao(k, 300, 470)), rh = Math.abs(C0[1] - T[1]), ax = _feixe ? SPx(_feixe.P)[0] : T[0];
  const x0 = Math.max(0, Math.floor(Math.min(C0[0] - rh - AN_ANEL * H, ax - AN_FAIXA))), x1 = Math.min(W - 1, Math.ceil(Math.max(C0[0] + rh + AN_ANEL * H, ax + AN_FAIXA))), y0 = Math.max(0, Math.floor(Math.min(T[1] - AN_COL[1] * H, C0[1] - rh - AN_ANEL * H))), y1 = Math.min(H - 1, Math.ceil(C0[1]));
  if (x1 <= x0 || y1 <= y0) return null; const w = x1 - x0 + 1, h = y1 - y0 + 1, A = new Uint8Array(4 * w * h), B = new Uint8Array(4 * w * h), ler = F => gl.readPixels(x0, H - 1 - y1, w, h, gl.RGBA, gl.UNSIGNED_BYTE, F);   // (o GL lê de baixo para cima)
  R.render(scene, cam); ler(A); const esc = [...Object.values(cards).map(c => c.m), POMBA180].filter(m => m.visible); esc.forEach(m => m.visible = false); R.render(scene, cam); ler(B); esc.forEach(m => m.visible = true); R.render(scene, cam);
  const at = (F, x, y) => 4 * ((y1 - y) * w + (x - x0)), an = [], co = [];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = at(A, x, y); if (Math.abs(A[i] - B[i]) + Math.abs(A[i + 1] - B[i + 1]) + Math.abs(A[i + 2] - B[i + 2]) > 6) continue;   // (fora dos cartões e da pomba: o quadro igual com e sem eles)
    const L = 0.299 * A[i] + 0.587 * A[i + 1] + 0.114 * A[i + 2], d = Math.hypot(x - C0[0], y - C0[1]);
    if (y <= C0[1] && d > 1.05 * rh && d <= rh + AN_ANEL * H) an.push(L);   // (a metade de CIMA: o topo e os lados da cabeça, onde a coroa/auréola se lê)
    if (Math.abs(x - ax) <= AN_FAIXA && y >= T[1] - AN_COL[1] * H && y <= T[1] - AN_COL[0] * H) co.push(L); }
  if (!an.length || !co.length) return null; an.sort((p, q) => p - q); co.sort((p, q) => p - q);
  return { anel: an[Math.floor(0.9 * (an.length - 1))], col: co[Math.floor(0.9 * (co.length - 1))], col50: co[Math.floor(0.5 * (co.length - 1))], n: [an.length, co.length] }; }
const MACHADO_MEXE = 0.01, POMBA_FOLGA = 0.02, POMBA_DESCE = 0.15, POMBA_BORDA = 0.05, NUV_FECHA = 1.0, NUV_ABRE = 1.5, PALHA_LONGE = 0.10, ARO_MAO = 0.025;
const ELENCO180_OK = { '01': ['joao'], '02': ['joao', 'fiel', 'vizinha'], '03': ['joao'], '04': [...GALERA04], '05': ['joao', 'povo1'], '06': ['fa1', 'fa2', 'sa1'],
  '07a': ['joao'], '07b': ['fa1', 'fa2', 'sa1'], '08': ['joao'], '09': ['joao'], '10': ['joao'], '11': ['joao'], '12': ['jesus'], '13': ['jesus', 'joao'],
  '14': ['jesus', 'joao'], '15': ['jesus', 'joao'], '16': ['jesus', 'joao'], '17': ['jesus', 'joao'], '18': ['jesus', 'joao'], '19': [...GALERA19], '20': ['jesus', 'joao'] };
function caixaCartao180(k) { const xs = [], ys = []; for (const u of [75, 525]) for (const v of [150, 925]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); xs.push(q[0]); ys.push(q[1]); }
  return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }; }
const naAgua180 = k => cards[k].m.position.y < -0.05;
// a altura VISÍVEL (fração do quadro) de k na água: da linha da água sob ele ao topo da cabeça
const altVis180 = k => { const P = cards[k].m.position, a = SPx(topoCartao(k))[1], b = SPx(V3(P.x, AGUA_Y, P.z))[1]; return (b - a) / H; };
const folgaQueixo180 = k => poseCartao(k, 300, 480).y - AGUA_Y;
// a pomba: a borda de baixo do DESENHO (o ventre em y 262 de 360 no canvas; o plano tem 0,6 de altura) e o centro, na tela
const pombaBaixo180 = () => { const U = V3(0, 1, 0).applyQuaternion(POMBA180.quaternion); return SPx(POMBA180.position.clone().addScaledVector(U, (180 - 262) / 360 * 0.6 * POMBA180.scale.y)); };
const nuvGap180 = () => { const a = proj(...NUV180[0].position.toArray())[0], b = proj(...NUV180[1].position.toArray())[0]; return b - a; };
const machadoTopo180 = () => MACHADO180.userData.cabo.localToWorld(V3(0, 0.45, 0));
const machadoBaixo180 = () => { const b = new THREE.Box3().setFromObject(MACHADO180.userData.lamina, true); return b.min.y; };
const lumPele180 = k => lumHex(ELENCO[k].pele);
const PELE_REF180 = ['joao', 'jesus', ...GALERA180];
function auditoria180(res, vis) {
  const em = n => _cena.startsWith(n), visK = k => cards[k] && cards[k].m.visible;
  // FX (de 151, sem mudança de limite)
  if (_feixe && !_anjos145 && visK(_feixe.k)) { const k = _feixe.k, J = cards[k];
    const ax = SPx(_feixe.P)[0], cx = SPx(J.m.position)[0], half = Math.abs(SPx(poseCartao(k, 430, 700))[0] - SPx(poseCartao(k, 300, 700))[0]);
    if (Math.abs(ax - cx) > half) res.caixas.push(`FEIXE fora de ${k}: o eixo a ${Math.abs(ax - cx).toFixed(2)} px do cartão (meia-largura ${half.toFixed(2)} px: regra 80)`);
    const meio = _feixe.ms.find(m => m.userData.feixe === 'largo'), hf = meio ? 0.5 * meio.scale.x * (H / 2) / Math.tan(cam.fov * Math.PI / 360) / cam.position.distanceTo(meio.position) * 0.6 : 0;
    for (const [o] of vis) { if (o === k) continue; const ox = SPx(cards[o].m.position)[0], oh = Math.abs(SPx(poseCartao(o, 430, 700))[0] - SPx(poseCartao(o, 300, 700))[0]);
      if (Math.abs(ox - ax) - oh < hf) res.caixas.push(`FEIXE pega ${o}: o cartão a ${(Math.abs(ox - ax) - oh).toFixed(2)} px do eixo (< ${hf.toFixed(2)} px do miolo: regra 80)`); }
    if (!_semBrilho) { const b = feixeBranco145(); res.feixeBranco = b;
      if (b && b.nc > 0) res.caixas.push(`LUZ ESTOURADA em canal colorido: ${b.nc} px com dois canais ≥ ${ESTOURO_CANAL} onde a luz soma (regras 28/125)`);
      if (b && b.n > 0) res.caixas.push(`LUZ ESTOURADA em branco neutro: ${b.n} px com min ≥ ${BRANCO_MIN} e max − min < ${BRANCO_COR} onde a luz soma (regras 28/107)`); }
    if (_feixe.kd >= 0.999 && !_semBrilho) { const pc = feixePico145(); res.feixePico = pc;
      if (pc && pc.cab > pc.col) res.caixas.push(`PICO NA CABEÇA de ${k}: o feixe soma +${pc.cab.toFixed(1)} junto da cabeça > +${pc.col.toFixed(1)}, o máximo da coluna acima (lê auréola: regras 13/28/125)`);
      const r = feixeRampa145(); res.feixeRampa = r;
      if (r) { if (r.ini > FEIXE_RAMPA_INI) res.caixas.push(`FEIXE COM VINCO: a luz somada começa na borda com inclinação ${r.ini.toFixed(4)}/px (> ${FEIXE_RAMPA_INI}: regra 140)`);
        if (r.px < FEIXE_RAMPA_PX) res.caixas.push(`FEIXE COM VINCO: a borda sobe de 2% a 90% em só ${r.px} px (< ${FEIXE_RAMPA_PX}: regra 140)`);
        if (r.partida > FEIXE_RAMPA_SUAVE) res.caixas.push(`FEIXE COM VINCO: a borda parte em ${r.partida.toFixed(3)}× a inclinação média da subida (> ${FEIXE_RAMPA_SUAVE}: regra 140)`); } }
    for (const m of [..._feixe.ms, POCA_H]) { if (!m.visible) continue; const a = bordaAlfa145(m); if (a > 0) { res.caixas.push(`LUZ COM BORDA: a textura de um quad de luz tem alfa ${(a / 255).toFixed(4)} (${a}/255) na borda (> 0: regra 140)`); break; } } }
  // AN
  if (_feixe && _feixe.kd >= 0.999 && !_semBrilho && visK(_feixe.k)) { const a = aureola180(_feixe.k); if (a) { res.aureola180 = { anel: +a.anel.toFixed(2), col: +a.col.toFixed(2) };
    if (a.anel > a.col) res.caixas.push(`AURÉOLA NO QUADRO de ${_feixe.k}: o anel em volta da cabeça a lum ${a.anel.toFixed(2)} > a coluna acima a lum ${a.col.toFixed(2)} (+${(a.anel - a.col).toFixed(2)}: o ponto mais claro da luz em volta da cabeça lê auréola, regras 13/28/139)`); } }
  // MD
  if (!_toques.length && !_abraco && !_dar) { const ms = vis.map(([k]) => [k, (_maos[k] || []).filter((_, i) => !(_segura.filter(sg => sg.dono === k).length >= 2 && _segura.some(sg => sg.dono === k && sg.sd === (i ? 1 : -1))))]);
    for (let i = 0; i < ms.length; i++) for (let j = i + 1; j < ms.length; j++) { const ka = ms[i][0], kb = ms[j][0]; if (!naAgua180(ka) && !naAgua180(kb)) continue; const ya = cards[ka].m.position.y, yb = cards[kb].m.position.y;
      for (const A of ms[i][1]) for (const Bm of ms[j][1]) { const a = proj(A.x, A.y, A.z), b = proj(Bm.x, Bm.y, Bm.z); if (Math.abs(a[0]) > 1 || Math.abs(b[0]) > 1) continue; const d = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2, h = Math.max(A.y - ya, Bm.y - yb);
        if (d < MAOS_DIST180 && h > MAOS_ALT180) res.caixas.push(`MÃOS DADAS NA ÁGUA: ${ka} e ${kb} a ${(d * 100).toFixed(4)}% da largura, a mão a ${h.toFixed(4)} m do pé do cartão (> ${MAOS_ALT180}: parecem de mãos dadas, regra 8)`); } } }
  // EL
  { const id = _cena.split(' ')[0], ok = ELENCO180_OK[id] || [];
    for (const [k] of vis) { if (ok.includes(k)) continue; const c = caixaCartao180(k);
      if (c.x1 > -1 + 2 / W && c.x0 < 1 - 2 / W && c.y1 > -1 + 2 / H && c.y0 < 1 - 2 / H) res.caixas.push(`ELENCO: o cartão de ${k} no quadro do ${id} (x ${c.x0.toFixed(4)}..${c.x1.toFixed(4)}): fora desta cena`); } }
  // AV
  for (const k of _foco) if (visK(k) && naAgua180(k)) { const a = altVis180(k); res.altVis = res.altVis || {}; res.altVis[k] = +a.toFixed(4);  }
  // QA
  for (const [k] of vis) if (naAgua180(k)) { const f = folgaQueixo180(k); if (f < 0) res.caixas.push(`QUEIXO NA ÁGUA: ${k} com o ponto abaixo da barba ${(-f).toFixed(4)} m dentro da água (cabeça flutuando: regras 18/136)`); }
  // BT
  if (_mergulho180 && _mergulho180.km > 0.05 && visK(_mergulho180.k)) { const k = _mergulho180.k;
    if (!(_ombro && _ombro.quem === 'joao' && _ombro.outro === k)) res.caixas.push(`BATISMO sem a mão de joão no ombro de ${k} (regras 110/154)`);
    if (visK('joao')) { const lado = Math.sign(SPx(cards.joao.m.position)[0] - SPx(cards[k].m.position)[0]), ln = (_pose[k] || {}).lean || 0;
      if (!(ln * lado < 0)) res.caixas.push(`BATISMO: ${k} inclina ${ln === 0 ? 'nada (lean 0)' : 'PARA joão'} (lean ${ln.toFixed(4)}: para longe de quem batiza, regra 115)`); } }
  // MA
  if (visivel(MACHADO180)) { const d = machadoTopo180().distanceTo(MACHADO180.userData.topo0), y = machadoBaixo180();
    if (d > MACHADO_MEXE) res.caixas.push(`MACHADO MEXE: o topo do cabo a ${d.toFixed(4)} m de onde foi posto (> ${MACHADO_MEXE}: sem golpe)`);
    if (y > 0.08) res.caixas.push(`MACHADO NO AR: a lâmina a ${y.toFixed(4)} m do chão (> 0,08: encostado na raiz)`); }
  // PF
  { const med = PELE_REF180.reduce((a, k) => a + lumPele180(k), 0) / PELE_REF180.length;
    for (const k of ['fa1', 'fa2', 'sa1']) { const d = lumPele180(k) - med; if (Math.abs(d) > PELE_FAIXA) res.caixas.push(`PELE de ${k} fora da faixa (${d.toFixed(2)}: > ${PELE_FAIXA})`); } }
  // RV
  for (const k of ['joao', 'jesus', 'fa1', 'fa2', 'sa1']) { if (!visK(k)) continue; const e = (_pose[k] || {}).e || ''; if (FAMILIA(e) === 'raiva' || RAIVA.includes(e)) res.caixas.push(`RAIVA: ${k} com '${e}' (corta firme e calmo; eles se espantam)`); }
  // PO
  if (POMBA180.visible && visK('jesus')) { const b = pombaBaixo180(), tp = SPx(topoCartao('jesus')), g = (tp[1] - b[1]) / H;
    if (g < POMBA_FOLGA) res.caixas.push(`POMBA NA CABEÇA: a pomba a ${(g * 100).toFixed(3)}% da altura acima do topo da cabeça (< ${POMBA_FOLGA * 100}%)`);
    if (_feixe) { const ax = SPx(_feixe.P)[0], px = SPx(POMBA180.position)[0], half = Math.abs(SPx(poseCartao('jesus', 430, 700))[0] - SPx(poseCartao('jesus', 300, 700))[0]);
      if (Math.abs(px - ax) > half) res.caixas.push(`POMBA FORA DA LUZ: o centro a ${Math.abs(px - ax).toFixed(2)} px do eixo da coluna (> ${half.toFixed(2)} px)`); }
    if (em('17') && _t >= POMBA17_T[1] - 1e-6 && _pomba180 && _pomba180.y0 !== undefined) { const d = (SPx(POMBA180.position)[1] - _pomba180.y0) / H; if (d < POMBA_DESCE) res.caixas.push(`POMBA NÃO DESCE: só ${(d * 100).toFixed(3)}% da altura (< ${POMBA_DESCE * 100}%)`); } }
  // PQ
  if (POMBA180.visible) { const ys = [], xs = []; for (const sx of [-0.4, 0.4]) for (const sy of [-0.3, 0.3]) { const q = SPx(POMBA180.localToWorld(V3(sx, sy, 0))); xs.push(q[0]); ys.push(q[1]); }
    const t0 = Math.min(...ys) / H, l0 = Math.min(...xs) / W, r0 = 1 - Math.max(...xs) / W, b0 = 1 - Math.max(...ys) / H, m = Math.min(t0, l0, r0, b0);
    if (m < POMBA_BORDA) res.caixas.push(`POMBA FORA DO QUADRO: o desenho dela a ${(m * 100).toFixed(3)}% da borda (< ${POMBA_BORDA * 100}%; topo ${(t0 * 100).toFixed(2)}%)`); }
  // NB
  if (_abre180 && (_abre180.k <= 0.001 || _abre180.k >= 0.999)) { for (const G of NUV180) { if (!G.visible) continue; const b = new THREE.Box3().setFromObject(G); let den = 0, fo = 0;
      for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = proj(x, y, z); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) den++; else fo++; }
      if (den && fo) { res.caixas.push('NUVEM180 cortada na borda do quadro'); break; } } }
  // NA
  if (em('16') && _abre180) { const g = nuvGap180();
    if (_t < ABRE16_T[0] - 1e-6 && g > NUV_FECHA) res.caixas.push(`NUVENS JÁ ABERTAS antes de \"abre\": centros a ${g.toFixed(4)} (> ${NUV_FECHA})`);
    if (_t >= ABRE16_T[1] - 1e-6 && g < NUV_ABRE) res.caixas.push(`NUVENS NÃO ABREM: centros a ${g.toFixed(4)} (< ${NUV_ABRE}) depois de \"abre\"`); }
  // PE
  if (em('11') && _peneira180 && _t >= PENEIRA11_T[0] + 0.3 && _t <= PENEIRA11_T[1] - 0.1) { const pl = (_palha180 && _palha180.palha) || [], gr = (_palha180 && _palha180.graos) || [], c = SPx(_peneira180.P);
    const dx = Math.max(-1, ...pl.map(m => (SPx(m.position)[0] - c[0]) / W));
    if (pl.length < 3 || dx < PALHA_LONGE) res.caixas.push(`PALHA NÃO VOA: ${pl.length} lascas, a mais longe a ${(dx * 100).toFixed(2)}% da largura à direita (< 3 ou < ${PALHA_LONGE * 100}%)`);
    if (gr.length < 4) res.caixas.push(`GRÃOS NÃO CAEM: ${gr.length} grãos abaixo da peneira (< 4)`); }
  if (_peneira180 && visK(_peneira180.k)) { const k = _peneira180.k, c = SPx(PENEIRA180.position), r = Math.abs(SPx(PENEIRA180.localToWorld(V3(0.23, 0, 0)))[0] - c[0]);
    for (const sd of [-1, 1]) { const h = SPx(maoW(k, sd)), d = Math.abs(Math.hypot(h[0] - c[0], h[1] - c[1]) - r) / W; if (d > ARO_MAO) res.caixas.push(`PENEIRA SOLTA: a mão ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(d * 100).toFixed(3)}% da largura do aro (> ${ARO_MAO * 100}%: regra 93)`); } }
}

// [180] gerado por partes/gerar_teste180.py a partir de p_teste151.js (151, aprovada) + p_teste180_proprios.js — NÃO editar à mão
// casos que PRECISAM falhar, um por regra da AUDIT (sh partes/testes.sh) — os herdados de 128/133/137/139/145 REMAPEADOS para os planos da 151 e os novos [151] no fim
//   (cada regra nova com um caso grosseiro e um caso no LIMITE EXATO, achado por bissecção na PRÓPRIA medida da regra quando a medida é contínua: regra 140)
//   os planos da 151: JESUS SOZINHO de corpo inteiro no 03 (3,84–6,67, parado) recebe os casos de pose/corpo; o corte com a MESMA pessoa dos dois lados é o 20 → 21
//   (Jesus, 60,22 s); a palma do "não" no 07; o glow duro no 06; a copa atrás da cabeça no 03; a coluna de luz (FX) no 17; o "longe" no 16 (braço DIREITO, sd +1);
//   a travessia andando no 02; as mãos dadas no 19 (Jesus e anjo1, depois da entrega)
//   (retirados por não haver cena na 151: os de Natanael/Filipe — levanta, corrida, pele, desconfiado, "vira a chave", reverência, confissão —, a FIGUEIRA como objeto
//   do 01 (figueira*), os ANJOS do céu aberto de 145 (anjo* dentro do feixe, sobem/descem) e os já retirados na 145. As regras continuam na AUDIT; as que não têm cena
//   ficam sem disparar)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const Pn = _pose.joao, SV = JD;   // [180] o corpo inteiro sozinho: João no 01
  // (gerais, herdados de 099/101/104/108) — no 03, Jesus sozinho de corpo inteiro
  if (T === 'cortado' && em('01')) { cards.joao.m.position.x -= 1.6; cards.joao.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('01') && Pn) Object.assign(Pn.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('01') && Pn) Object.assign(Pn.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('01') && Pn) Object.assign(Pn.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('01') && Pn && Math.abs(t - 0.2) < 0.05) Pn.blink = true;
  if (T === 'fala' && em('01')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('01')) { hemi.intensity *= 1 + 4 * ease(t, 2.0, 2.3); key.intensity *= 1 + 4 * ease(t, 2.0, 2.3); }
  if (T === 'brilhoCorte' && em('04')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('01')) camAt([SV[0], 0.6, SV[1] + 2.2], [SV[0], 0.45, SV[1] - 1], 40, false);
  // um figurante posto SÓ para o teste: fatia na borda, cabeças encostadas (no 03: Jesus sozinho)
  if (T === 'fatia' && em('01')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = cam.position.distanceTo(cards.joao.m.position), hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect; P_teste('fiel', cards.joao.m.position.x - Rt.x * (hw + 0.05), cards.joao.m.position.z - Rt.z * (hw + 0.05)); }
  if (T === 'cabecas' && em('01')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), S = cards.joao.m.position; P_teste('fiel', S.x - Rt.x * 0.45, S.z - Rt.z * 0.45 - 0.05); }
  if (T === 'translucido' && em('01')) { cards.joao.m.material.transparent = true; cards.joao.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('01') && t > 2.2) cards.joao.m.material.color.set('#c0a080');
  // ——— [180] os testes de CORTE no 09 → 10 (João dos dois lados, 40,72 s): a câmera do INÍCIO do 10 ———
  const AL21 = [JJ[0] - 0.3, 0.45, JJ[1]], CAM21_0 = () => pos(AL21, -6, 4.2, 0.5);   // [180] a câmera do 1º quadro do 10
  if (T === 'tingeCorte' && em('10')) cards.joao.m.material.color.set('#b09070');
  // o JUMP CUT 20 → 21: o 20 com a câmera do INÍCIO do 21, e o caso no LIMITE (14% de tamanho, mesmo lugar)
  if (T === 'jumpCut' && em('09')) camAt(CAM21_0(), AL21, 38, false);
  // (a câmera gira/aproxima EM VOLTA DE JESUS, para ele ficar no mesmo lugar da tela)
  const orbita = (ang, k, dd) => { const F = V3(JJ[0], 0.3, JJ[1]), rot = v => v.applyAxisAngle(V3(0, 1, 0), ang * Math.PI / 180), C = F.clone().add(rot(V3(...CAM21_0()).sub(F)).multiplyScalar(k)), L = F.clone().add(rot(V3(...AL21).sub(F)).multiplyScalar(k));
    camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 38, false); if (dd) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); C.addScaledVector(Rt, dd); L.addScaledVector(Rt, dd); camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 38, false); } };
  if (T === 'jumpCut14' && em('09')) orbita(0, 0.86, 0);
  // o JUMP CUT de MESMO ÂNGULO (regra 78): a câmera do início do 21 deslizada de lado no 20 (o deslocamento na tela entre 10% e 15%), e o LIMITE: girada 14,9° (< 15°)
  if (T === 'jumpCutAngulo' && em('09')) orbita(0, 1, JC_LADO151);
  if (T === 'jumpCutAnguloLimite' && em('09')) orbita(14.9, 1, JC_LADO151);
  if (T === 'exprCorte' && em('10') && Pn && t < 41.17) Pn.e = 'firme';
  if (T === 'olhosCorte' && Pn) { if (em('09')) Pn.e = 'serenoSorri'; if (em('10') && t < 41.17) Pn.e = 'alegre'; }
  if (T === 'olhoCorte' && Pn) { if (em('09')) Pn.e = 'calmo'; if (em('10') && t < 41.17) Pn.e = 'surprised'; }
  if (T === 'poseSalta' && Pn) { if (em('09') && t > 40.47) Object.assign(Pn.arms, ikRamo(-1, 200, 450, -1)); if (em('10') && t < 41.02) Object.assign(Pn.arms, { ...SOLTO_O }); }
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('01') && Pn && t > 2.0) Object.assign(Pn.arms, ikRamo(-1, 292, 440, -1));
  // W13 no LIMITE: as duas mãos (punhos) abaixo da barba, v achado por bissecção na MESMA medida da W13 (o contorno desenhado da cabeça com a barba) até a folga ficar em 2,99%
  if (T === 'maoBarbaAberto' && em('01') && Pn) { const D = ELENCO.joao, top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178;
    const s0 = poseCartao('joao', 300, 400), s1 = poseCartao('joao', 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
    const folga = v => { const A = { ...Pn.arms, ...ikRamo(-1, 290, v, -1), ...ikRamo(1, 310, v, 1) }, dv = (Pn.aceno || 0) + 58 * Math.min(1, Pn.queixo || 0), cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
      return { A, d: Math.min(...[-1, 1].map(sd => { const [u, vv] = bracoPos(A, sd).mao; return (Math.hypot((u - 300) / ax, (vv - 19 - cv) / ay) - 1) * Math.min(ax, ay) * esc / W; })) }; };
    let lo = 455, hi = 640; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (folga(md).d < 0.0299) lo = md; else hi = md; } Object.assign(Pn.arms, folga(lo).A); }
  if (T === 'maoMeio' && em('01') && Pn) Object.assign(Pn.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('01')) { brilha('joao', 0.4); GLOWS.forEach(g => { if (g.userData.dono === 'joao') g.position.x += 1.2; }); }
  // de 108
  if (T === 'sentado' && em('01') && Pn) Pn.sd = 1;
  if (T === 'ajoelhadoFora' && em('01') && Pn) { Pn.aj = 0.6; Pn.solas = true; }
  if (T === 'luzFrente' && em('01')) { const R0 = rostoCartao('joao'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'raiva' && em('01') && Pn) Pn.e = 'firme';
  if (T === 'figuraLuz' && em('01') && Pn) Pn.luz = true;
  if (T === 'letra' && em('01') && Pn) Pn.perg = true;
  if (T === 'arma' && em('01') && Pn) Pn.lanca = true;
  // ——— casos no LIMITE (regra 140) herdados ———
  if (T === 'poseSalta61' && Pn) { if (em('09') && t > 40.47) Object.assign(Pn.arms, ikRamo(-1, 200, 540, -1)); if (em('10') && t < 41.02) Object.assign(Pn.arms, ikRamo(-1, 200, 601, -1)); }
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  if (T === 'arestaCenario' && em('01') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('joao'), E = naTela(c.qf[0] + 2 * (c.r + 0.01 * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02); } }
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('01') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('joao'), fr = T === 'arestaDentro' ? 0.03 : 0.02;
      const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
      if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }
        window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5)); window._tapa.updateMatrixWorld(true); } } }
  if (T === 'arestaHorizontal' && em('01') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('joao'), E = naTela(c.qf[0], c.qt[1] + 2 * 0.03 * W / H, c.d + 1.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 8.0, 2.0, 0.02); } }
  if (T === 'poseSaltaBaixa' && Pn) { if (em('09') && t > 40.47) Object.assign(Pn.arms, ikRamo(-1, 190, 640, -1)); if (em('10') && t < 41.02) Object.assign(Pn.arms, ikRamo(-1, 190 + 82, 640, -1)); }
  // B8: a lamparina volta ao quadro (o 03, ao ar livre)
  if (T === 'lamparina' && em('01')) { LAMPA2.visible = true; CHAMA2.visible = true; }

  // ═════════ [128] M1, C2, T2, cada uma com o caso no LIMITE ═════════
  // M1: a mão de Jesus no meio do peito, e no CANTO da caixa (u 237, v 538: 2 unidades para dentro)
  if (T === 'maoPeito' && em('01') && Pn) Object.assign(Pn.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('01') && Pn) Object.assign(Pn.arms, ikRamo(-1, 237, 538, -1));
  // C2: o braço esquerdo em "<" e no LIMITE (o cotovelo 40x para dentro do ombro, bissecção no alvo da mão)
  if (T === 'bracoMenor' && em('01') && Pn) Object.assign(Pn.arms, ikBaixo(-1, 600 - 395, 540));
  if (T === 'bracoMenorLimite' && em('01') && Pn) { const ins = u => bracoPos({ ...SOLTO_O, ...ikRamo(-1, u, 525, 1) }, -1).cot[0] - OMBRO[-1];
    let lo = 80, hi = 200; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) hi = md; else lo = md; } Object.assign(Pn.arms, ikRamo(-1, hi, 525, 1)); }
  // T2: a COPA da FIGUEIRA posta atrás da cabeça de Jesus no 03 e no LIMITE (deslizada de lado até a folga ficar em 0,59 raio: bissecção na própria medida)
  const copaFig = () => FIGUEIRA.children.filter(m => m.isMesh && m.geometry.type !== 'CylinderGeometry');
  const poeFig = s => { const ic = CENARIO.findIndex(c => c.g === FIGUEIRA); CENARIO[ic].fixo = true; CENARIO[ic].fora = false; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); FIGUEIRA.visible = true; FIGUEIRA.children.forEach(m => m.visible = true);
    const F0 = rostoCartao('joao'), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = copaFig()[1];
    FIGUEIRA.position.set(0, 0, 0); FIGUEIRA.updateMatrixWorld(true); const C0 = m0.getWorldPosition(V3(0, 0, 0)), alvo = F0.clone().addScaledVector(dir, 1.5).addScaledVector(Rt, s); FIGUEIRA.position.copy(alvo.sub(C0)); FIGUEIRA.updateMatrixWorld(true); };
  const folgaFig = () => Math.min(...copaFig().map(m => copaFolga128('joao', m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('01')) poeFig(0);
  if (T === 'copaCabecaLimite' && em('01')) { let lo = 0, hi = 4; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeFig(md); if (folgaFig() < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeFig(lo); }

  // ═════════ [133] B1, B2, B2b, P3, D2, T1, cada uma com o caso no LIMITE ═════════
  // B1 MÃO SALTA: no 03 (Jesus parado), a partir do quadro 151 (5,033 s) a mão esquerda numa pose PARADA a 8% da largura da do quadro anterior; e o LIMITE: 5,05%
  if ((T === 'maoSalta' || T === 'maoSaltaLimite') && em('01') && Pn && Math.round(t * 30) >= 61) { const alvo = T === 'maoSalta' ? 0.08 : 0.0505, B0 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };
    const q = A => SPx(poseCartao('joao', ...bracoPos(A, -1).mao)), q0 = q(SOLTO_O), dd = k => { const a = q(angMix(SOLTO_O, B0, k)); return Math.hypot(a[0] - q0[0], a[1] - q0[1]) / W; };
    let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (dd(md) >= alvo) hi = md; else lo = md; } const A = angMix(SOLTO_O, B0, hi); Object.assign(Pn.arms, { armL: A.armL, bendL: A.bendL }); }
  // B2 BRAÇOS EM W; o LIMITE: os antebraços inclinados 30,9° (tan 0,599 < 0,6)
  const armW = th => { const a1 = Math.PI / 6, a2 = Math.PI - th; return { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }; };
  if (T === 'bracosW' && em('01') && Pn) Object.assign(Pn.arms, armW(0));
  if (T === 'bracosWLimite' && em('01') && Pn) Object.assign(Pn.arms, armW(30.9 * Math.PI / 180));
  // B2b PUNHOS ALTOS EM W; o LIMITE: só 4 quadros (o menor número que passa de 3: os quadros 150..153)
  const punW = () => { const a1 = 0.349, a2 = Math.PI - Math.acos(35 / 120); Object.assign(Pn.arms, { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }); };
  if (T === 'punhosW' && em('01') && Pn && t < 4.3) punW();
  if (T === 'punhosWLimite' && em('01') && Pn) { const f = Math.round(t * 30); if (f >= 60 && f <= 63) punW(); }
  // P3 PUNHOS JUNTOS no meio do peito: as mãos a 40 uma da outra; o LIMITE: a 59 (< 60)
  if (T === 'punhosJuntos' && em('01') && Pn && t < 4.3) Object.assign(Pn.arms, ikRamo(-1, 280, 540, -1), ikRamo(1, 320, 540, 1));
  if (T === 'punhosJuntosLimite' && em('01') && Pn && t < 4.3) Object.assign(Pn.arms, ikRamo(-1, 270.5, 540, -1), ikRamo(1, 329.5, 540, 1));
  // D2 DAR DE OMBROS; os LIMITES: a palma no quadril em v 601 (> 600); as duas palmas em v 531 (> 530)
  if (T === 'darOmbros' && em('01') && Pn && t < 4.3) Pn.concha = 'e';
  if (T === 'darOmbrosLimite' && em('01') && Pn && t < 4.3) { Object.assign(Pn.arms, ikBaixo(-1, 130, 601)); Pn.concha = 'e'; }
  if (T === 'darOmbros2Limite' && em('01') && Pn && t < 4.3) { Object.assign(Pn.arms, ikBaixo(-1, 150, 531), ikBaixo(1, 450, 531)); Pn.concha = true; }
  // T1 MÃOS DADAS (15, na água): a mão ESQUERDA de João e a DIREITA de Jesus no mesmo ponto entre os dois
  const Pa = _pose.joao, Pq = _pose.jesus;
  if (T === 'maosDadas' && em('13') && Pa && Pq && t > 55.9) { const M = cards.joao.m.position.clone().lerp(cards.jesus.m.position, 0.5); M.y = cards.jesus.m.position.y + (1000 - 560) * 0.002 * cards.jesus.m.scale.x;
    const [u1, v1] = noDesenho('joao', M, 0, 0), [u2, v2] = noDesenho('jesus', M, 0, 0); Object.assign(Pa.arms, ikBaixo(-1, u1, v1)); Object.assign(Pq.arms, ikBaixo(1, u2, v2));
    for (const k of ['joao', 'jesus']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); }
  testeQuebra2(T, t, em);
  testeQuebra137(T, t, em);
  testeQuebra145(T, t, em);
  testeQuebra180(T, t, em);
}
const JC_LADO151 = -0.22;   // [180] a câmera do 12 a 4,2 m (151: 2,9 m)   // o deslize de lado do jumpCutAngulo (a câmera do 21 está a 3,2 m; acertado para o deslocamento na tela cair entre 10% e 15%)
function testeQuebra2(T, t, em) {
  // L5 uma peça de luz ao LADO de Jesus no 03 com a borda de baixo ATRAVESSANDO o chão e no LIMITE (a força baixada por bissecção até o degrau ficar em 8,0–8,3)
  if (em('01') && (T === 'glowChao' || T === 'glowChaoLimite')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P = cards.joao.m.position.clone().addScaledVector(Rt, -0.45), m = glowT('p', P.x, 0.25, P.z, 0.9, 0.5, 1.4);
    if (m) { m.userData.luzDe = 'joao';
      if (T === 'glowChaoLimite') { let lo = 0, hi = 0.5; for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; m.material.opacity = md; const d = degrauGlow133(); if (d && d.v >= 8.0) hi = md; else lo = md; } m.material.opacity = hi; } } }
}
// ═════════ [137] N2, G2 (R1 de Natanael retirado), cada uma com o caso no LIMITE ═════════
function testeQuebra137(T, t, em) {
  const Pj = _pose.jesus;
  // N2 a PALMA DO NÃO no CINTO (07): a pose reprovada (o punho em v 612) e no LIMITE (o punho em v 541 por EXATAMENTE 7 quadros: 450..456, 15,00–15,20 s); com 6 NÃO acusa
  const palmaJ = A => { Object.assign(Pj.arms, A); Pj.palmas = 'd'; Pj.palmasK = 1; };
  if (T === 'naoCinto' && em('14') && Pj && t > 57.95) palmaJ(dobra133(1, 612));
  if (T === 'naoCintoLimite' && em('14') && Pj) { const f = Math.round(t * 30); if (f >= 1740 && f <= 1746) palmaJ(ikBaixo(1, 372, 541)); }
  if (T === 'naoCinto6' && em('14') && Pj) { const f = Math.round(t * 30); if (f >= 1740 && f <= 1745) palmaJ(ikBaixo(1, 372, 541)); }
  // G2 GLOW COM BORDA DURA (06): uma peça de glow com o centro NO CHÃO/duna do fundo e no LIMITE (a força baixada por bissecção até o salto ficar em 12,0–12,3)
  if ((T === 'glowDuro' || T === 'glowDuroLimite') && em('06')) { const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(0.45, 0.35), cam);
    const h = rc.intersectObjects(scene.children, true).find(x => x.object.isMesh && visivel(x.object) && !Object.values(cards).some(c => deQuem(x.object, c.m)) && !(x.object.material && x.object.material.transparent));
    if (h) { const m = glowT('q', h.point.x, h.point.y, h.point.z, 0.9, 0.8, 0.9);
      if (m && T === 'glowDuroLimite') { let lo = 0, hi = 0.8; for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; m.material.opacity = md; const g = bordaGlow137(); if (g && g.v >= GLOW_DURO) hi = md; else lo = md; } m.material.opacity = hi; } } }
}
// ═════════ [145] os casos das regras de 145 que têm cena aqui (AL, CO2, E9, OI, e as medidas da COLUNA que a FX da 151 roda no 17) ═════════
function testeQuebra145(T, t, em) {
  const Pj = _pose.jesus;
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  const Rt = () => { const r = V3(1, 0, 0).applyQuaternion(cam.quaternion); r.y = 0; return r.normalize(); };
  // ——— AL (16, Jesus: "sai daqui" com o braço DIREITO, sd +1) ———
  // [180] o AL no 12: JOÃO aponta com o braço ESQUERDO (sd −1): os casos de 151 espelhados (u → 600 − u)
  const Pjo = _pose.joao;
  const angAL = A => { const b = bracoPos(A, -1); return Math.abs(Math.atan2(b.sh[1] - b.mao[1], Math.abs(b.mao[0] - b.sh[0]))) * 180 / Math.PI; };
  const emAL = em('10') && _apontaLonge && Pjo;
  if (T === 'apontaAlto' && emAL) Object.assign(Pjo.arms, ikBaixo(-1, 80, 330));
  if (T === 'apontaLimite' && emAL) { const u = OMBRO[-1] - 150, f = v => -angAL({ ...Pjo.arms, ...ikBaixo(-1, u, v) }); const [, hi] = bis(f, -30.5, 250, 470); Object.assign(Pjo.arms, ikBaixo(-1, u, hi)); }
  if (T === 'apontaCotovelo' && emAL) Object.assign(Pjo.arms, ikRamo(-1, 120, 470, APONTA_RAMO180));
  if (T === 'apontaDedo' && emAL) Pjo.concha = null;
  //   a mão a 2% da borda DIREITA (a câmera deslizada para a esquerda) e no LIMITE a 4,99% (< 5%), bissecção no próprio pixel
  if ((T === 'apontaBorda' || T === 'apontaBordaLimite') && emAL) { const P0 = cam.position.clone(), R = Rt(), mv = s => { cam.position.copy(P0).addScaledVector(R, s); cam.updateMatrixWorld(true); return SPx(maoW('joao', -1))[0] / W; };
    const alvo = T === 'apontaBorda' ? 0.02 : 0.0499; let lo = 0, hi = 6; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (mv(md) > alvo) lo = md; else hi = md; } mv(lo); }
  // ——— CO2 (02): Jesus que mal atravessa (no último quadro, puxado 1,0 m de volta); no LIMITE: 33,2% ———
  if ((T === 'andaPouco' || T === 'andaLimite') && em('12') && _anda145 && _anda145.fim) { const X1 = cards.jesus.m.position.clone(), x0 = SPx(V3(_anda145.x0[0], X1.y, _anda145.x0[1]))[0], R = Rt();
    const f = s => { cards.jesus.m.position.copy(X1).addScaledVector(R, -s); cards.jesus.m.updateMatrixWorld(true); return -Math.abs(SPx(cards.jesus.m.position)[0] - x0) / W; };
    if (T === 'andaPouco') f(1.0); else { const [, hi] = bis(f, -(CORRE_MIN - 0.001), 0, 1.4); f(hi); } }
  // ——— E9: Jesus com o sorriso de olhos fechados (07) ———
  if (T === 'jesusSorri' && em('14') && Pj) Pj.e = 'serenoSorri';
  // ——— FX (18): a coluna de luz sobre Jesus, inteira ———
  const emCA = em('18') && _feixe && t >= 68.08;   // [180] a coluna inteira no 18 (a voz)
  if (T === 'colunaLaranja' && emCA) _feixe.ms.forEach(m => m.material.color.set('#ff7a1a'));
  if ((T === 'feixeFora' || T === 'feixeForaLimite') && emCA) { const R = Rt(), P0 = _feixe.P.clone(), m0 = _feixe.ms.map(m => m.position.clone()), J = cards.jesus;
    const mv = s => { _feixe.P.copy(P0).addScaledVector(R, s); _feixe.ms.forEach((m, i) => { m.position.copy(m0[i]).addScaledVector(R, s); m.updateMatrixWorld(true); });
      const ax = SPx(_feixe.P)[0], cx = SPx(J.m.position)[0], half = Math.abs(SPx(poseCartao('jesus', 430, 700))[0] - SPx(poseCartao('jesus', 300, 700))[0]); return Math.abs(ax - cx) - half; };
    if (T === 'feixeFora') mv(1.5); else { const [, hi] = bis(mv, 0.5, 0, 1.5); mv(hi); } }
  //   o FEIXE pega um figurante posto só para o teste (levado para dentro do miolo) e no LIMITE (0,5 px dentro do miolo)
  if ((T === 'feixePega' || T === 'feixePegaLimite') && emCA) { const R = Rt(), J = cards.jesus.m.position; P_teste('fiel', J.x + R.x * 2.5, J.z + R.z * 2.5); const X1 = cards.fiel.m.position.clone(), meio = _feixe.ms.find(m => m.userData.feixe === 'largo');
    const hf = () => 0.5 * meio.scale.x * (H / 2) / Math.tan(cam.fov * Math.PI / 360) / cam.position.distanceTo(meio.position) * 0.6;
    const mv = s => { cards.fiel.m.position.copy(X1).addScaledVector(R, -s); cards.fiel.m.updateMatrixWorld(true); const ox = SPx(cards.fiel.m.position)[0], oh = Math.abs(SPx(poseCartao('fiel', 430, 700))[0] - SPx(poseCartao('fiel', 300, 700))[0]); return -(Math.abs(ox - SPx(_feixe.P)[0]) - oh - hf()); };
    if (T === 'feixePega') mv(1.9); else { const [, hi] = bis(mv, 0.5, 0, 2.5); mv(hi); } }
  if (T === 'semPoca' && emCA && t >= 68.5) POCA_H.visible = false;
  if ((T === 'picoCabeca' || T === 'picoCabecaLimite') && emCA && _feixe.kd >= 0.999) { const P = _feixe.P, U0 = _feixe.U0, h = (topoCartao('jesus').y + 0.2 - P.y) / U0.y, Q = P.clone().addScaledVector(U0, h);
    const cima = _feixe.ms.slice(1), o0 = cima.map(m => m.material.opacity), baixa = d => cima.forEach((m, i) => m.material.opacity = o0[i] * (1 - d));
    const m = glowT('p', Q.x, Q.y, Q.z, 1.05 * FEIXE_LARG, 0.5, 0.9); if (m) { m.userData.feixe = 'largo'; _feixe.ms.push(m);
      if (T === 'picoCabeca') baixa(0.7); else { const f = o => { m.material.opacity = o; const pc = feixePico145(); return pc ? +(pc.cab - pc.col).toFixed(1) : -99; }; const [, hi] = bis(f, 0.1, 0, 0.5, 24); f(hi); } } }   // [v185 rev 1] o LIMITE pela força da peça junto da cabeça (com a coluna da 180 a d de baixar as peças de cima não chega ao limite: a base sozinha já é mais fraca que a peça)
  if ((T === 'feixeCanal' || T === 'feixeCanalLimite') && emCA && _feixe.kd >= 0.999) { const o0 = _feixe.ms.map(m => m.material.opacity), f = k => { _feixe.ms.forEach((m, i) => m.material.opacity = Math.min(1, o0[i] * k)); return feixeBranco145().nc; };
    if (T === 'feixeCanal') f(2.5); else { const [, hi] = bis(k => f(k) > 0 ? 1 : 0, 0.5, 1, 3, 14); f(hi); } }
  if ((T === 'feixeEstoura' || T === 'feixeEstouraLimite') && emCA && _feixe.kd >= 0.999) { const o0 = _feixe.ms.map(m => m.material.opacity), f = k => { _feixe.ms.forEach((m, i) => m.material.opacity = Math.min(1, o0[i] * k)); return feixeBranco145().n; };
    if (T === 'feixeEstoura') f(3); else { const [, hi] = bis(k => f(k) > 0 ? 1 : 0, 0.5, 1, 3, 14); f(hi); } }
  const texP = fa => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 62);
    for (let i = 0; i <= 64; i++) { const x = i / 64; gr.addColorStop(x, `rgba(255,236,170,${Math.max(0, Math.min(1, fa(x))).toFixed(4)})`); } g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    const tx = new THREE.CanvasTexture(c); POOLS.p.forEach(m => { m.material.map = tx; m.material.needsUpdate = true; }); };
  const ss = (x, w) => { const u = Math.max(0, Math.min(1, (1 - x) / w)); return u * u * (3 - 2 * u); }, rampa = () => feixeRampa145() || { ini: 0, px: 999, partida: 0 };
  if ((T === 'feixeVinco' || T === 'feixeVincoLimite') && emCA && _feixe.kd >= 0.999) { const f = b => { texP(x => (1 - b) * ss(x, 0.7) + b * (1 - x)); return rampa().partida; };
    if (T === 'feixeVinco') f(1); else { const [, hi] = bis(f, FEIXE_RAMPA_SUAVE + 0.001, 0, 1, 14); f(hi); } }
  if ((T === 'feixeEstreito' || T === 'feixeEstreitoLimite') && emCA && _feixe.kd >= 0.999) { const f = w => { texP(x => ss(x, w)); return rampa().px; };
    if (T === 'feixeEstreito') f(0.12); else { const [lo] = bis(f, FEIXE_RAMPA_PX, 0.1, 0.7, 14); f(lo); } }
  if ((T === 'feixePartida' || T === 'feixePartidaLimite') && emCA && _feixe.kd >= 0.999) { const f = w => { texP(x => (1 - x) / w); return rampa().ini; };
    if (T === 'feixePartida') f(0.03); else { const [lo] = bis(w => -f(w), -FEIXE_RAMPA_INI, 0.01, 0.5, 14); f(lo); } }
  if ((T === 'luzBorda' || T === 'luzBordaLimite') && emCA) { const m = _feixe.ms[0]; if (m) { const cv = m.material.map.image, g = cv.getContext('2d'), a = T === 'luzBorda' ? 40 : 1;
      g.clearRect(0, 0, 1, 1); g.fillStyle = `rgba(255,214,140,${a / 255})`; g.fillRect(0, 0, 1, 1); } }
  // ——— OI (07): a palma de pé AO LADO do ombro (u 499, v 515) e no LIMITE: o punho levado para fora até ficar 30,0x unidades além da linha do ombro (v 532) ———
  const emNao = em('14') && Pj && t > 58.05 && t < 58.25;
  if (T === 'naoOi' && emNao) { Object.assign(Pj.arms, ikBaixo(1, 499, 515)); Pj.palmas = 'd'; Pj.palmasK = 1; }
  if (T === 'naoOiLimite' && emNao) { Pj.palmas = 'd'; Pj.palmasK = 1; const f = u => { Object.assign(Pj.arms, ikBaixo(1, u, 532)); return bracoPos(Pj.arms, 1).mao[0] - OMBRO[1]; };
    let lo = 386, hi = 470; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (f(md) > 30) hi = md; else lo = md; } f(hi); }
}
// ═════════ [180] os casos das regras PRÓPRIAS (auditoria180): um caso grosseiro e um no LIMITE EXATO de cada ═════════
//   (o limite de medida contínua é achado por bissecção na PRÓPRIA medida da regra; o de contagem/categoria é o vizinho imediato que a regra acusa)
const APONTA_RAMO180 = -1;
function testeQuebra180(T, t, em) {
  const bis = (f, alvo, lo, hi, n = 50) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  const Rt = () => { const r = V3(1, 0, 0).applyQuaternion(cam.quaternion); r.y = 0; return r.normalize(); };
  // EL — um figurante (fiel) no 03 (só João) e, no LIMITE, entrando pela borda ESQUERDA com a borda direita do desenho 1 px dentro do quadro (a regra conta ≥ 1 px)
  if (T === 'elencoFigura' && _cena.startsWith('03')) { const R = Rt(), J = cards.joao.m.position; P_teste('fiel', J.x - R.x * 0.7, J.z - R.z * 0.7); }
  if (T === 'elencoLimite' && _cena.startsWith('03')) { const R = Rt(), J = cards.joao.m.position; P_teste('fiel', J.x - R.x * 0.7, J.z - R.z * 0.7); const X1 = cards.fiel.m.position.clone();
    const f = s => { cards.fiel.m.position.copy(X1).addScaledVector(R, s); cards.fiel.m.updateMatrixWorld(true); return caixaCartao180('fiel').x1; };   // x1 cresce com s
    const [, hi] = bis(f, -1 + 2 / W + 1e-7, -8, 0); f(hi); }
  // QA — quem mergulha com a cabeça 0,3 m mais fundo (no 05, no fundo do mergulho) e, no LIMITE, a menor descida que deixa o ponto abaixo da barba DENTRO da água
  const povo = cards.povo1, y0 = povo.m.position.y;
  const desce = s => { povo.m.position.y = y0 - s; povo.m.updateMatrixWorld(true); return -folgaQueixo180('povo1'); };
  if (T === 'queixoAgua' && em('05') && naAgua180('povo1')) desce(0.3);
  if (T === 'queixoAguaLimite' && em('05') && naAgua180('povo1')) { const [, hi] = bis(desce, 1e-9, 0, 1); desce(hi); }
  // BT — o mergulho SEM a mão de João no ombro (05 e 15); no LIMITE da condição (km = 0,05 + 1e-6, logo acima de 0,05) e, para a inclinação, PARA João / 0 / o menor erro de sinal
  if (T === 'batismoSemMao' && em('05') && _mergulho180) _ombro = null;
  if (T === 'batismoSemMaoLimite' && em('05') && _mergulho180) { _ombro = null; _mergulho180.km = 0.05 + 1e-6; }
  if (T === 'batismoSemMaoJesus' && em('15') && _mergulho180) _ombro = null;
  const lado = () => Math.sign(SPx(cards.joao.m.position)[0] - SPx(cards.povo1.m.position)[0]);
  if (T === 'batismoLean' && em('05') && _pose.povo1 && _mergulho180) _pose.povo1.lean = lado() * MERG_LEAN;
  if (T === 'batismoLeanZero' && em('05') && _pose.povo1 && _mergulho180) _pose.povo1.lean = 0;
  if (T === 'batismoLeanLimite' && em('05') && _pose.povo1 && _mergulho180) _pose.povo1.lean = lado() * 1e-6;
  // MA — o machado MEXENDO (o topo do cabo 0,2 m fora; no LIMITE MACHADO_MEXE + 1e-9) e NO AR (a lâmina 0,3 m acima do chão; no LIMITE 0,08 + 1e-9), no 08 depois da descida da câmera
  if ((T === 'machadoMexe' || T === 'machadoMexeLimite') && em('08') && visivel(MACHADO180)) { const x0 = MACHADO180.position.x, f = s => { MACHADO180.position.x = x0 + s; MACHADO180.updateMatrixWorld(true); return machadoTopo180().distanceTo(MACHADO180.userData.topo0); };
    if (T === 'machadoMexe') f(0.2); else { const [, hi] = bis(f, MACHADO_MEXE + 1e-9, 0, 1); f(hi); } }
  if ((T === 'machadoAr' || T === 'machadoArLimite') && em('08') && visivel(MACHADO180)) { const y1 = MACHADO180.position.y, tp0 = MACHADO180.userData.topo0.clone(), f = s => { MACHADO180.position.y = y1 + s; MACHADO180.updateMatrixWorld(true); MACHADO180.userData.topo0 = machadoTopo180(); return machadoBaixo180(); };   // (topo0 refeito: só o NO AR dispara)
    if (T === 'machadoAr') f(0.3); else { const [, hi] = bis(f, 0.08 + 1e-9, 0, 1); f(hi); } }
  // PF — a pele de fa1 bem escura (grosseiro) e, no LIMITE, o primeiro passo inteiro de 1 unidade RGB (escurecendo ou clareando) que passa de PELE_FAIXA da média
  const h0 = ELENCO.fa1.pele, c0 = [1, 3, 5].map(i => parseInt(h0.slice(i, i + 2), 16)), hex = (d) => '#' + c0.map(v => Math.max(0, Math.min(255, v + d)).toString(16).padStart(2, '0')).join('');
  const dPele = () => lumPele180('fa1') - PELE_REF180.reduce((a, k) => a + lumPele180(k), 0) / PELE_REF180.length;
  if (T === 'peleEscura') ELENCO.fa1.pele = '#2a1a12';
  if (T === 'peleEscuraLimite') { for (let d = 0; d >= -200; d--) { ELENCO.fa1.pele = hex(d); if (Math.abs(dPele()) > PELE_FAIXA) break; } }
  if (T === 'peleClaraLimite') { for (let d = 0; d <= 200; d++) { ELENCO.fa1.pele = hex(d); if (Math.abs(dPele()) > PELE_FAIXA) break; } }
  // RV — João com 'firme' (família raiva) no 07a e fa1 com 'choque' (na lista RAIVA, o vizinho que a regra acusa) / 'panico' no 07b
  if (T === 'raivaJoao' && em('07a') && _pose.joao) _pose.joao.e = 'firme';
  if (T === 'raivaChoque' && em('07b') && _pose.fa1) _pose.fa1.e = 'choque';
  if (T === 'raivaPanico' && em('07b') && _pose.fa1) _pose.fa1.e = 'panico';
  // PO — a pomba 1 m mais baixa (na cabeça) e, no LIMITE, a menor descida com a folga abaixo de POMBA_FOLGA; a pomba 2 m para o lado (fora da luz) e no LIMITE logo além da meia-largura;
  //      e a pomba que NÃO desceu (y0 = onde está) e, no LIMITE, a descida 1e-6 da altura abaixo de POMBA_DESCE
  if (_cena.startsWith('17') && POMBA180.visible && _feixe) { const P1 = POMBA180.position.clone(), R = Rt();
    const baixa = s => { POMBA180.position.copy(P1); POMBA180.position.y -= s; POMBA180.updateMatrixWorld(true); return -(SPx(topoCartao('jesus'))[1] - pombaBaixo180()[1]) / H; };
    if (T === 'pombaCabeca') baixa(1.0);
    if (T === 'pombaCabecaLimite') { const [, hi] = bis(baixa, -POMBA_FOLGA + 1e-9, 0, 2); baixa(hi); }
    const lado2 = s => { POMBA180.position.copy(P1).addScaledVector(R, s); POMBA180.updateMatrixWorld(true); return Math.abs(SPx(POMBA180.position)[0] - SPx(_feixe.P)[0]); };
    const half = Math.abs(SPx(poseCartao('jesus', 430, 700))[0] - SPx(poseCartao('jesus', 300, 700))[0]);
    if (T === 'pombaFora') lado2(2.0);
    if (T === 'pombaForaLimite') { const [, hi] = bis(lado2, half + 1e-6, 0, 3); lado2(hi); }
    if (T === 'pombaNaoDesce' && _pomba180 && _pomba180.y0 !== undefined) _pomba180.y0 = SPx(POMBA180.position)[1];
    if (T === 'pombaNaoDesceLimite' && _pomba180 && _pomba180.y0 !== undefined) _pomba180.y0 = SPx(POMBA180.position)[1] - (POMBA_DESCE - 1e-6) * H; }
  // AN — [v185 rev 1] a AURÉOLA NO QUADRO: no 18, um brilho quente REDONDO atrás da cabeça de Jesus (o ponto mais claro da luz em volta da cabeça, como a coroa de areia +
  //      coluna da rodada 1) e, no LIMITE, a força dele achada por bissecção na PRÓPRIA medida (a menor que deixa o anel acima da coluna)
  if (em('18') && _feixe && _feixe.kd >= 0.999 && (T === 'aureolaAnel' || T === 'aureolaLimite')) { const P = atrasCam(rostoCartao('jesus'), 'jesus', 0.1), m = glowT('q', P.x, P.y, P.z, 1.0, 0.8, 1.0);
    if (m && T === 'aureolaLimite') { const f = o => { m.material.opacity = o; const a = aureola180('jesus'); return a ? a.anel - a.col : -99; }; const [, hi] = bis(f, 1e-6, 0, 0.8, 30); f(hi); } }
  //    e com a POMBA À VISTA (regra 151: a pomba fica fora das medidas da luz; o defeito de luz escondido ATRÁS dela ainda tem de ser pego): um pico de luz centrado atrás da
  //      pomba que paira acima da cabeça (dentro da faixa da PICO NA CABEÇA) e, no LIMITE, a força dele por bissecção na própria medida da PICO (cab − col ≥ 0,1)
  if (em('18') && _feixe && _feixe.kd >= 0.999 && POMBA180.visible && (T === 'picoPomba' || T === 'picoPombaLimite')) { const Q = atrasCam(POMBA180.position, 'jesus', FX180.atras), m = glowT('p', Q.x, Q.y, Q.z, 0.6, 0.5, 0.6);
    if (m) { m.userData.feixe = 'largo'; _feixe.ms.push(m); if (T === 'picoPombaLimite') { const f = o => { m.material.opacity = o; const pc = feixePico145(); return pc ? +(pc.cab - pc.col).toFixed(1) : -99; }; const [, hi] = bis(f, 0.1, 0, 0.5, 24); f(hi); } } }
  // MD — [v185 rev 1] MÃOS DADAS NA ÁGUA (o caso grosseiro é o maosDadas herdado, na altura REAL das mãos no 13: v 560, 0,88 m acima do pé do cartão); no LIMITE de distância,
  //      as duas mãos afastadas na tela até 1e-6 abaixo de MAOS_DIST180 (bissecção na própria medida) na mesma altura real; no LIMITE de altura, o ponto comum logo acima de
  //      MAOS_ALT180 do pé do cartão (bissecção na altura medida das mãos desenhadas)
  if (em('13') && _pose.joao && _pose.jesus && t > 55.9 && (T === 'maosDadasLimite' || T === 'maosDadasAlturaLimite')) { const Pa = _pose.joao, Pq = _pose.jesus, yp = cards.jesus.m.position.y, R = Rt();
    const poe = (Mj, Mq) => { const [u1, v1] = noDesenho('joao', Mj, 0, 0), [u2, v2] = noDesenho('jesus', Mq, 0, 0); Object.assign(Pa.arms, ikBaixo(-1, u1, v1)); Object.assign(Pq.arms, ikBaixo(1, u2, v2)); for (const k of ['joao', 'jesus']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); };
    const dist = () => { const a = _maos.joao[0], b = _maos.jesus[1], qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z); return Math.hypot(qa[0] - qb[0], (qa[1] - qb[1]) * H / W) / 2; };
    const M = cards.joao.m.position.clone().lerp(cards.jesus.m.position, 0.5);
    if (T === 'maosDadasLimite') { M.y = yp + (1000 - 560) * 0.002 * cards.jesus.m.scale.x; const f = s => { poe(M.clone().addScaledVector(R, s), M.clone().addScaledVector(R, -s)); return dist(); }; const [lo] = bis(f, MAOS_DIST180 - 1e-6, 0, 0.5); f(lo); }
    if (T === 'maosDadasAlturaLimite') { const f = h => { const Mh = M.clone(); Mh.y = yp + h; poe(Mh, Mh); return Math.max(_maos.joao[0].y - cards.joao.m.position.y, _maos.jesus[1].y - yp); }; const [, hi] = bis(f, MAOS_ALT180 + 1e-4, 0.5, 1.0); f(hi); } }
  // PQ — [v185 r3] a pomba FORA DO QUADRO: 2 m mais alta (na palavra \"pomba\", 66,8–67,0: fora da tela, o defeito da r2) e, no LIMITE, a menor subida que deixa o desenho dela abaixo de POMBA_BORDA (5%) da borda de cima;
  //      e para o lado (2 m) e, no LIMITE, a menor volta lateral que deixa a borda do desenho abaixo de POMBA_BORDA da borda esquerda
  if (POMBA180.visible && (_cena.startsWith('17') || _cena.startsWith('18'))) { const P2 = POMBA180.position.clone(), R2 = Rt();
    const margem = () => { const ys = [], xs = []; for (const sx of [-0.4, 0.4]) for (const sy of [-0.3, 0.3]) { const q = SPx(POMBA180.localToWorld(V3(sx, sy, 0))); xs.push(q[0]); ys.push(q[1]); } return { t: Math.min(...ys) / H, l: Math.min(...xs) / W }; };
    const sobe = s => { POMBA180.position.copy(P2); POMBA180.position.y += s; POMBA180.updateMatrixWorld(true); return -margem().t; };
    const lado3 = s => { POMBA180.position.copy(P2).addScaledVector(R2, -s); POMBA180.updateMatrixWorld(true); return -margem().l; };
    if (T === 'pombaQuadro') sobe(2.0);
    if (T === 'pombaQuadroLimite') { const [, hi] = bis(sobe, -POMBA_BORDA + 1e-9, 0, 4); sobe(hi); }
    if (T === 'pombaQuadroLado') lado3(2.0);
    if (T === 'pombaQuadroLadoLimite') { const [, hi] = bis(lado3, -POMBA_BORDA + 1e-9, 0, 4); lado3(hi); } }
  // NB — [v185 r3 · regra 68] NUVEM180 CORTADA NA BORDA (a checagem N da base não vê NUV180): aberta (k = 1, no 18) com a metade da direita empurrada 2 m para dentro do quadro e, no LIMITE, a menor volta
  //      que leva a borda de dentro da caixa ao ≤ 1 (NDC); e fechada (k = 0, no 16 antes de \"abre\") com a metade da esquerda 8 m mais para fora e, no LIMITE, o menor passo que leva a borda de fora a ≤ −1
  if (_abre180 && (T === 'nuvemCorta180' || T === 'nuvemCorta180Limite' || T === 'nuvemFechadaCorta180' || T === 'nuvemFechadaCorta180Limite')) { const R3 = Rt(), xsN = G => { const b = new THREE.Box3().setFromObject(G), xs = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) xs.push(proj(x, y, z)[0]); return [Math.min(...xs), Math.max(...xs)]; };
    const aberta = _cena.startsWith('18') && _abre180.k >= 0.999, fechada = _cena.startsWith('16') && _abre180.k <= 0.001;
    const G1 = NUV180[1], G0 = NUV180[0], p1 = G1.position.clone(), p0 = G0.position.clone();
    const dentro = s => { G1.position.copy(p1).addScaledVector(R3, -s); G1.updateMatrixWorld(true); return -xsN(G1)[0]; };   // a borda de DENTRO da metade da direita (cresce com s; corta quando xmin ≤ 1)
    const fora0 = s => { G0.position.copy(p0).addScaledVector(R3, -s); G0.updateMatrixWorld(true); return -xsN(G0)[0]; };   // a borda de FORA da metade da esquerda (corta quando xmin ≤ −1)
    if (aberta && T === 'nuvemCorta180') dentro(2.0);
    if (aberta && T === 'nuvemCorta180Limite') { const [, hi] = bis(dentro, -1, 0, 8); dentro(hi); }
    if (fechada && T === 'nuvemFechadaCorta180') fora0(8.0);
    if (fechada && T === 'nuvemFechadaCorta180Limite') { const [, hi] = bis(fora0, 1, 0, 20); fora0(hi); } }
  // NA — as nuvens já abertas ANTES de "abre" (k = 1) e, no LIMITE, o menor k com a distância logo acima de NUV_FECHA; as nuvens fechadas DEPOIS (k = 0) e, no LIMITE, o maior k com a distância logo abaixo de NUV_ABRE
  if (_cena.startsWith('16') && _abre180) { const f = k => { nuvens180(k); return nuvGap180(); };
    if (T === 'nuvensCedo' && t < ABRE16_T[0] - 0.05) f(1);
    if (T === 'nuvensCedoLimite' && t < ABRE16_T[0] - 0.05) { const [, hi] = bis(f, NUV_FECHA + 1e-9, 0, 1); f(hi); }
    if (T === 'nuvensFechadas' && t >= ABRE16_T[1] + 0.05) f(0);
    if (T === 'nuvensFechadasLimite' && t >= ABRE16_T[1] + 0.05) { const [lo] = bis(f, NUV_ABRE, 0, 1); f(lo); } }
  // PE — a palha SEM voar (nenhuma lasca), com 2 lascas (o vizinho de 3) e, no LIMITE, a mais longe logo abaixo de PALHA_LONGE; os grãos: nenhum e 3 (o vizinho de 4); a peneira com o aro 1,6× maior (mãos soltas) e no LIMITE ARO_MAO + 1e-9
  if (em('11') && _peneira180 && _palha180) { const pl = _palha180.palha, c = SPx(_peneira180.P), R = Rt(), b0 = pl.map(m => m.position.clone());
    if (T === 'palhaNaoVoa') _palha180 = { graos: _palha180.graos, palha: [] };
    if (T === 'palhaDuas') _palha180 = { graos: _palha180.graos, palha: pl.slice(0, 2) };
    if (T === 'palhaPertoLimite') { const f = s => { pl.forEach((m, i) => { m.position.copy(b0[i]).addScaledVector(R, -s); m.updateMatrixWorld(true); }); return -Math.max(-1, ...pl.map(m => (SPx(m.position)[0] - c[0]) / W)); }; const [, hi] = bis(f, -PALHA_LONGE + 1e-9, 0, 3); f(hi); }
    if (T === 'graosNenhum') _palha180 = { graos: [], palha: pl };
    if (T === 'graosTres') _palha180 = { graos: _palha180.graos.slice(0, 3), palha: pl };
    const aro = f => { PENEIRA180.scale.setScalar(s0 * f); PENEIRA180.updateMatrixWorld(true); const k = _peneira180.k, c2 = SPx(PENEIRA180.position), r = Math.abs(SPx(PENEIRA180.localToWorld(V3(0.23, 0, 0)))[0] - c2[0]);
      return Math.max(...[-1, 1].map(sd => { const h = SPx(maoW(k, sd)); return Math.abs(Math.hypot(h[0] - c2[0], h[1] - c2[1]) - r) / W; })); };
    const s0 = PENEIRA180.scale.x;
    if (T === 'peneiraSolta') aro(1.6);
    if (T === 'peneiraSoltaLimite') { const [, hi] = bis(aro, ARO_MAO + 1e-9, 1, 3); aro(hi); } }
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
