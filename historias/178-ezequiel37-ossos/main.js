// 178 · Ezequiel 37,1-14 — O VALE DOS OSSOS SECOS (narração 179_ezequiel-ossos-secos.mp3, 79,60 s; a última palavra termina em 79,68) — estilo Cartoon 3D. Entrega: video/v183.
// Sem texto, letras ou números. Deus só como LUZ (o FEIXE aprovado de 122/146 que desce de FORA do quadro até a POÇA no chão; nos closes, a contraluz atrás dos ombros;
//   nunca disco, sol ou auréola; nunca tingindo ninguém: regras 13/28/61/128/194). O ESPÍRITO/sopro = VENTO (riscos de luz branco-azulados) e luz.
// Nada macabro (pedido): os OSSOS são peças de desenho, limpas e claras (cilindro com nós nas pontas; NENHUMA caveira, nenhum corpo, nada de sangue); "nervos, carne,
//   pele" = LUZ que volta (fios de luz ao longo dos ossos, um brilho quente e macio que enche a forma e a silhueta de luz dourada, lisa e sem rosto); "levantam de pé" =
//   os corpos de luz giram em torno dos pés até ficarem de pé; no corte seguinte, no lugar de cada um, uma PESSOA viva (o "exército" é a multidão, sem arma).
//   As "sepulturas" = a PEDRA REDONDA da porta na rocha que ROLA e deixa ver a porta CHEIA DE LUZ (nenhum corpo); a casa de Israel sai por ela e volta para a TERRA verde.
// Peles e roupas variadas no exército e na casa de Israel; ninguém é "mau" nesta história.
// Base: 146-ezequiel18-caminho (APROVADA, v147: a montagem, Ezequiel, a luz do Senhor, o caminho) ← 142 ← 132 ← 127 ← 122 ← 107 (congelada em partes/base107.js);
//   a regra K16 (salto de pose num quadro) vem de 171-1tessalonicenses5 (a aprovada mais recente, v173: regra 144). Casos que PRECISAM falhar: partes/testes.sh.
// [178] os CORTES (entre duas palavras, quase todos num vão do silencedetect) e os instantes de AÇÃO (filtro de piscada, regra 158)
const CORTES178 = [0, 1.48, 4.30, 5.64, 7.38, 9.64, 11.70, 13.46, 16.42, 20.12, 22.70, 25.78, 28.02, 31.80, 35.02, 37.16, 40.06, 43.44, 45.70, 49.22, 52.28, 54.20, 56.34, 57.96, 58.90, 60.68, 63.34, 65.46, 67.54, 69.14, 71.24, 73.56, 77.10];
const ACOES178 = [2.48, 3.55, 4.45, 8.56, 10.2, 11.6, 11.85, 14.6, 17.2, 21.2, 23.96, 26.1, 30.9, 32.0, 35.44, 36.16, 37.45, 38.5, 39.5, 40.32, 41.2, 41.92, 42.6, 47.6, 49.3, 50.7, 52.4, 55.5, 56.8, 57.36, 58.0, 58.9, 64.4, 66.3, 67.84, 68.4, 69.2, 71.6, 72.2, 78.8];
const CORTES146 = CORTES178, ACOES146 = ACOES178;   // (as regras herdadas de 146 leem estes nomes)

import * as THREE from './vendor/three.module.js';
import { drawRobed, INK, desenhaSaco } from './toon2.js';

const W = 1080, H = 1920, DUR = 80.40;   // [178] áudio (79,60) + respiro de 0,8 s do render.sh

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
{ const mold = new THREE.MeshBasicMaterial({ color: '#e8b850', fog: false });   // [110] DOURADA (nunca à vista nesta história)   // [101] a moldura LILÁS do sonho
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
  const o = CAMA_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, 1600, 2000); o.scale(2, 2); o.translate(100, 0); drawRobed(o, { ...p, semSombra: true }, ELENCO.filha); o.setTransform(1, 0, 0, 1, 0, 0);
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
function catre(est, luzc) { const A = CAMA2D, key = JSON.stringify([+est.th.toFixed(3), est.p.e, est.p.blink, +(est.p.look || 0).toFixed(2), +(est.p.armL || 0).toFixed(3), +(est.p.armR || 0).toFixed(3), +(est.p.bendL || 0).toFixed(3), +(est.p.bendR || 0).toFixed(3), !!est.p.manchas, +(est.p.suorTesta || 0).toFixed(2)]);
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
const MURO_L = 130;   // [revisão v111 3 · regra 109] a muralha LONGA (as pontas fora de todo quadro)
//   // [110 · regra 109] a muralha de Tiro SEM as torres (as quinas atravessavam as cabeças); só o caso de teste as devolve
{ add(scene, new THREE.Mesh(box(60, 0.06, 60), toon('#ffffff', { map: terraTx('#d8bc88', 12) })), HX, 0, -6, 0);
  { const [x, z, w, h, d, c] = CASA_C; const bc = barro.clone(); bc.needsUpdate = true; bc.repeat.set(4, 1.3); add(scene, new THREE.Mesh(box(w, h, d), toon(c, { map: bc })), x, h / 2, z, 0.04);   /* [127 · revisão 1] a textura de BARRO do motor na parede (o fundo dos closes 12–14 era bege liso) */ add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, h + 0.1, z, 0.03); }   // [revisão v111 · regra 68] a casa da cananeia SEM as janelas pintadas (a fatia de janela na borda do 22)
  add(scene, new THREE.Mesh(box(1.3, 2.3, 0.05), new THREE.MeshBasicMaterial({ color: '#3a2418' })), PORTA_C.x, 1.15, PORTA_C.z, 0);
  add(scene, new THREE.Mesh(box(1.6, 0.16, 0.2), toon('#8a5a34')), PORTA_C.x, 2.36, PORTA_C.z + 0.05, 0.02);   // a verga de madeira
  morros(HX, -80, 6, 170); cidade(TORRES_HON ? HX + 4 : HX - 12, -30, 1.0, MURO_L, TORRES_HON, TORRES_HON);   // [revisão v111] o portão em HX − 12 (longe da rua), a muralha mais longa
  oliveira(HX - 10.5, -4.0, 1.05); oliveira(HX + 14.0, -6.0, 1.1); arbusto(HX + 5.2, -1.2, 1.1); arbusto(HX - 6.6, -1.0, 1.0); }
// a praça de Jerusalém de 101 vira a rua de Cafarnaum (a MURALHA ao fundo, de 085)
const TORRES_ON = new URLSearchParams(location.search).get('teste') === 'arestaTorre';   // [2ª revisão v108 · regra 109] a muralha SEM as torres e sem as casas por cima (as quinas delas atravessavam as cabeças em quase todos os planos da praça); só o caso de teste as devolve
cidade(AX, -26, 1.0, 60, TORRES_ON, TORRES_ON); scene.children.filter(m => m.isMesh && Math.abs(m.position.x - AX) < 0.01 && Math.abs(m.position.z + 25.26) < 0.1).forEach(m => m.visible = false);   // [146 · lições 'aberturas escuras sem contexto' / revisão de 142 'portão colado à luz'] o VÃO ESCURO do portão da praça fica FECHADO (o muro inteiro: nenhuma abertura escura em quadro nenhum);   // [146 · regra 68] a muralha da praça LONGA (de ponta a ponta do chão): a praça desta história fica 13 m à direita do portão e a ponta do muro nunca entra no quadro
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
// [146] EZEQUIEL (o de 132), o JUSTO = homem (de 107/142) e o ÍMPIO (de 132), ambos com peles COMUNS do elenco; o POVO: cort1 (clara), pv2 (média), pv4 (morena)
const ELENCO = {
  // [132] EZEQUIEL (o visual de 004-ezequiel: manto verde-azulado com a barra dourada, o CAPUZ verde-escuro e a barba castanha) e o ÍMPIO (o homem do "caminho mau":
  //   túnica parda escura, faixa escura, barba curta; nunca encosta em ninguém, nada de raiva nem de morte na tela)
  ezequiel: { pele: '#d9a87e', manto: '#3f7a6a', barra: '#e6c46a', faixa: '#7a2e2a', capuz: '#285a64', cabelo: '#5a3a22', estilo: 'curto', barba: '#5a3a22' },
  impio: { pele: '#dcaa80', manto: '#6a5644', faixa: '#2a2018', cabelo: '#6a4628', estilo: 'curto', barba: '#6a4628' },   // [revisão v133] a pele na MESMA faixa do Ezequiel e do povo (nada de 'o mais escuro é o mau'); o ímpio se marca pela roupa parda sem barra, a postura abatida e a direção
  // [127] JEREMIAS (o mesmo visual de 079-jeremias, aprovado: jovem, sem barba, cabelo curto escuro, túnica FERRUGEM com a barra clara e a faixa marrom)
  jeremias: { pele: '#d6a47a', manto: '#b4582e', barra: '#f2dca4', faixa: '#4a2e1c', cabelo: '#2e1e14', estilo: 'curto' },
  // [115] o PASTOR da parábola (túnica marrom, faixa clara, barba CURTA: a mão nos pés da ovelha fica longe dela, regra 199), os FARISEUS/ESCRIBAS (turbante, manto
  //   escuro com barra dourada), os PUBLICANOS e a "gente julgada" (roupas simples) e os VIZINHOS do pastor (a festa)
  pastor: { pele: '#c99a72', manto: '#8a6236', faixa: '#efe0b8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  far1: { pele: '#d9a87e', manto: '#2e4a86', barra: '#e8c050', faixa: '#e8c050', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418', turbante: '#f2ead8', turbante2: '#2e4a86' },
  far2: { pele: '#c99a72', manto: '#6a2a5a', barra: '#e8c050', faixa: '#e8c050', cabelo: '#2a1d16', estilo: 'curto', barba: '#d8d4cc', turbante: '#f2ead8', turbante2: '#6a2a5a', rugas: true },
  far3: { pele: '#e2b48c', manto: '#2f6a5a', barra: '#e8c050', faixa: '#e8c050', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418', turbante: '#f2ead8', turbante2: '#2f6a5a' },
  pub1: { pele: '#d0a07a', manto: '#c8843a', faixa: '#5a3420', cabelo: '#2a1d16', estilo: 'curto' },
  pub2: { pele: '#b98a62', manto: '#7a8a3a', faixa: '#f2e6c8', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  mul1: { pele: '#c99a72', manto: '#c0504a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8b860', cilios: true },
  viz1: { pele: '#d0a07a', manto: '#3d6fa6', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto', capuz: '#e6d6b4', cilios: true },
  viz2: { pele: '#b98a62', manto: '#c86a2a', faixa: '#5a3420', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  viz3: { pele: '#e2b48c', manto: '#8a4a8a', faixa: '#efe0b8', cabelo: '#6a3a1a', estilo: 'curto' },
  // [122] SOBNA (o administrador do palácio: turbante, barba curta, túnica verde-azulada e faixa escura; o MANTO DO CARGO vinho e dourado é o pano 3D de 069, por cima),
  //   ELIACIM (o servo: jovem, sem barba, túnica AZUL simples e faixa clara — a chave dourada e o manto vinho se destacam dela, regra 55), HILQUIAS (o pai, idoso, barba branca
  //   CURTA: mão nenhuma perto dela, regra 199), a ESPOSA e o FILHO de Eliacim (a família), dois CORTESÃOS do palácio e o POVO de Jerusalém (tons de pele e roupas variados)
  sobna: { pele: '#d9a87e', manto: '#2f6a62', faixa: '#20302c', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#f2ead8', turbante2: '#2f6a62' },
  eliacim: { pele: '#b98a62', manto: '#4a6ea8', faixa: '#efe0b8', cabelo: '#1e1612', estilo: 'curto' },
  hilquias: { pele: '#b98a62', manto: '#8a7a5a', faixa: '#e8dcc0', cabelo: '#c8c4bc', estilo: 'curto', barba: '#ece8e0', rugas: true },
  esposa: { pele: '#c99a72', manto: '#c0604a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8d0a0', cilios: true },
  filho: { pele: '#b98a62', manto: '#e2b84a', faixa: '#7a4a2a', cabelo: '#1e1612', estilo: 'curto' },
  cort1: { pele: '#e2b48c', manto: '#6a5a9a', barra: '#e8c050', faixa: '#e8c050', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  cort2: { pele: '#8a5a3e', manto: '#b8642e', faixa: '#f2e6c8', cabelo: '#141018', estilo: 'curto', turbante: '#f2ead8', turbante2: '#b8642e' },
  pv1: { pele: '#d0a07a', manto: '#3d8a6a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e6d6b4', cilios: true },
  pv2: { pele: '#c99a72', manto: '#a8483a', faixa: '#e8d8b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  pv3: { pele: '#e2b48c', manto: '#d8a03a', faixa: '#5a3420', cabelo: '#6a3a1a', estilo: 'curto' },
  pv4: { pele: '#9a6a48', manto: '#5a7a3a', faixa: '#efe0b8', cabelo: '#1e1612', estilo: 'longo', capuz: '#c86a4a', cilios: true },
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  cana: { pele: '#c08a62', manto: '#7a2f78', barra: '#f2c230', faixa: '#f2c230', cabelo: '#1e1612', estilo: 'longo', capuz: '#e8823a', cilios: true },
  filha: { pele: '#c08a62', manto: '#f2d68a', faixa: '#7a2f78', cabelo: '#1e1612', estilo: 'longo', cilios: true },
  d1: { pele: '#d9a87e', manto: '#4f78b0', faixa: '#e8d8b0', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  d4: { pele: '#b98a62', manto: '#b8642e', faixa: '#e8dcc0', cabelo: '#1e1612', estilo: 'curto' },
  isaias: { pele: '#d9a87e', manto: '#3a6a9a', barra: '#e6d3b0', faixa: '#8a5a2a', cabelo: '#3a2418', estilo: 'curto' },
  // [146] o JUSTO: manto AZUL-ardósia (o verde-azulado de 142 se confundia com o manto de Ezequiel na folha de contato: o justo que se afasta parecia o profeta)
  homem: { pele: '#c99a72', manto: '#3e64a8', faixa: '#e8d8b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  vend: { pele: '#b98a62', manto: '#5a3e96', faixa: '#f2e6c8', cabelo: '#1e1612', estilo: 'curto', turbante: '#f2ead8', turbante2: '#5a3e96' },
  merc: { pele: '#e2b48c', manto: '#8a3a6a', barra: '#f2c230', faixa: '#f2c230', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  centuriao: { pele: '#d9a47a', manto: '#b8402e', barra: '#e8c050', faixa: '#5a3420', capa: '#7a1e2a', capacete: '#d8b048', penacho: '#c0302a', cabelo: '#2a1d16', estilo: 'curto' },
  servo: { pele: '#c99a72', manto: '#e6d8b8', faixa: '#8a6a40', cabelo: '#2a1d16', estilo: 'curto' },
  s1: { pele: '#e2b48c', manto: '#a8483a', faixa: '#5a3420', capacete: '#c8a048', penacho: '#c0302a', cabelo: '#3a2418', estilo: 'curto' },
  s2: { pele: '#b98a62', manto: '#a8483a', faixa: '#5a3420', capacete: '#c8a048', penacho: '#c0302a', cabelo: '#1e1612', estilo: 'curto' },
  anc1: { pele: '#d9a87e', manto: '#6a5a8a', faixa: '#e8dcc0', cabelo: '#d8d4cc', estilo: 'curto', barba: '#ece8e0', rugas: true },
  anc2: { pele: '#c99a72', manto: '#4a7a6a', faixa: '#e8d8b0', cabelo: '#c8c4bc', estilo: 'curto', barba: '#e4e0d8', rugas: true },
  am1: { pele: '#d0a07a', manto: '#3d6fa6', faixa: '#e8d8b0', cabelo: '#2a1d16', estilo: 'curto' },
  am2: { pele: '#b98a62', manto: '#c8843a', faixa: '#5a3420', cabelo: '#1e1612', estilo: 'curto' },
  d2: { pele: '#c99a72', manto: '#b0583a', barra: '#e6d3b0', faixa: '#5a3420', cabelo: '#2a1d16', estilo: 'longo' },
  d3: { pele: '#e2b48c', manto: '#5a8a4a', faixa: '#f2e6c8', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  d5: { pele: '#d0a07a', manto: '#2e4a86', faixa: '#e8d8b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  velho: { pele: '#d9a87e', manto: '#8a7a5a', faixa: '#e8dcc0', cabelo: '#c8c4bc', estilo: 'curto', barba: '#e4e0d8', rugas: true },
  a1: { pele: '#c99a72', manto: '#c86a4a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8b860', cilios: true },
  a2: { pele: '#8a5a3e', manto: '#d8862a', faixa: '#3a2a6a', cabelo: '#141018', estilo: 'curto', barba: '#141018', turbante: '#f2ead8', turbante2: '#c8402a' },
  a3: { pele: '#e2b48c', manto: '#c83a6a', faixa: '#f2c230', cabelo: '#6a3a1a', estilo: 'curto' },
};
const DISC = [];
const HD = { ezequiel: 2.4, impio: 2.4, jeremias: 2.4, sobna: 2.4, eliacim: 2.4, hilquias: 2.0, esposa: 1.6, filho: 1.6, cort1: 2.0, cort2: 2.0, pv1: 1.6, pv2: 1.6, pv3: 1.6, pv4: 1.6, pastor: 2.4, pub1: 2.0, far1: 2.0, far2: 2.0, far3: 1.6, pub2: 1.6, mul1: 1.6, viz1: 1.6, viz2: 1.6, viz3: 1.6, jesus: 2.4, cana: 2.4, filha: 2.0, d1: 2.0, d4: 2.0, isaias: 2.4, homem: 2.4, vend: 1.6, d3: 1.6, d5: 1.6, a1: 1.6 };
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
// ═════════ [115] LUGARES NOVOS ═════════
// ——— a MESA na rua (x = RX): Jesus COME com os publicanos (de pé, atrás do tampo: ninguém sentado, regra 196): pães achatados com cortes (regra 137), a tigela, uvas e um jarro ———
const MESA_R = V3(RX + 0.35, 0, 0.95), MESA_RH = 0.78;
const MESA_RG = new THREE.Group(); scene.add(MESA_RG); MESA_RG.visible = false;
{ const mad = toon('#8a5a34'), toalha = textura('#f4ead2', g => { g.strokeStyle = 'rgba(60,110,170,.55)'; g.lineWidth = 14; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, 60 + i * 120); g.lineTo(512, 60 + i * 120); g.stroke(); } }, 1);
  add(MESA_RG, new THREE.Mesh(box(1.9, 0.06, 0.7), mad), MESA_R.x, MESA_RH - 0.03, MESA_R.z, 0.02);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(MESA_RG, new THREE.Mesh(box(0.07, MESA_RH - 0.06, 0.07), mad), MESA_R.x + sx * 0.86, (MESA_RH - 0.06) / 2, MESA_R.z + sz * 0.28, 0.015);
  add(MESA_RG, new THREE.Mesh(box(1.5, 0.012, 0.72), toon('#ffffff', { map: toalha })), MESA_R.x, MESA_RH + 0.006, MESA_R.z, 0.008);
  add(MESA_RG, new THREE.Mesh(box(1.5, 0.2, 0.012), toon('#ffffff', { map: toalha })), MESA_R.x, MESA_RH - 0.09, MESA_R.z + 0.37, 0.008);
  for (const [dx, dz, ry] of [[-0.45, 0.05, 0.3], [0.1, -0.08, -0.4], [0.55, 0.08, 0.9]]) { const pao = new THREE.Group(); MESA_RG.add(pao); pao.position.set(MESA_R.x + dx, MESA_RH + 0.05, MESA_R.z + dz); pao.rotation.y = ry;
    add(pao, new THREE.Mesh(elipG(0.15, 0.055, 0.11, 16, 10), toon('#c8843a')), 0, 0, 0, 0.01);
    for (const s of [-1, 0, 1]) add(pao, new THREE.Mesh(box(0.022, 0.012, 0.12), toon('#f0d090')), s * 0.06, 0.05, 0, 0); }
  const tig = [[0.05, 0], [0.11, 0.01], [0.15, 0.06], [0.16, 0.09], [0.14, 0.09], [0.13, 0.05], [0.09, 0.025], [0, 0.025]].map(([x, y]) => new THREE.Vector2(x, y));
  add(MESA_RG, new THREE.Mesh(new THREE.LatheGeometry(tig, 22), toon('#b8743a', { side: THREE.DoubleSide })), MESA_R.x - 0.12, MESA_RH + 0.012, MESA_R.z + 0.12, 0.01);
  for (let i = 0; i < 9; i++) add(MESA_RG, new THREE.Mesh(esfera(0.03, 10, 8), toon('#6a3a7a')), MESA_R.x + 0.32 + (i % 3) * 0.05 + (i > 5 ? 0.02 : 0), MESA_RH + 0.04 + Math.floor(i / 3) * 0.035, MESA_R.z + 0.18 - (i % 2) * 0.04, 0.006);
  add(MESA_RG, new THREE.Mesh(cil(0.07, 0.1, 0.26, 12), toon('#c06a3a')), MESA_R.x - 0.75, MESA_RH + 0.13, MESA_R.z - 0.1, 0.012); }
// ——— o PASTO da parábola (x = PX = −40, no capim do monte de 087, longe das oliveiras dele): o REBANHO, o BARRANCO de pedras onde a ovelha se perde (x ≈ PX − 14)
//     e a CASA do pastor com a dos vizinhos (x ≈ PX + 12). Tudo no tom DOURADO da parábola (moldura: regra 59) ———
const PX = -40;
const PEDRAS_C = V3(PX - 14, 0, -0.6);      // onde a ovelha perdida fica (entre as pedras e o arbusto: presa, sem ferimento)
// [115] a casa LARGA: a parede lisa atrás dele e dos vizinhos no 15/16/17; as quinas e a porta ficam fora do quadro (regras 109/181)
const CASA_P = [PX + 17.85, -6.5, 12.5, 2.7, 2.8, '#e6cfa6'], CASA_V = [PX + 17.2, -4.4, 3.6, 3.0, 3.0, '#e2c69a'];
// [revisão 1 · 6] as PORTAS de verdade (a parede lisa lia como muro): o vão escuro, o BATENTE de madeira (dois montantes e a verga, saltados da parede) e a FOLHA de
//   tábuas entreaberta (girada para fora na dobradiça); a do pastor à direita dele (x = CASA_PP + 1,45) e a dos vizinhos mais à esquerda (o 15b)
const PORTA_P = [PX + 17.45, -5.07, 0.95, 1.6, 0.05], PORTA_V = [PX + 12.4, -5.07, 0.95, 1.6, 0.05];   // [revisão 2 · 6] (e a casa 1,5 m mais comprida à direita: a quina longe da cabeça dele no 17) 0,8 m mais à esquerda: no 15b as duas portas ficam inteiras FORA da moldura   // portas BAIXAS (1,6 m) de casa simples
const BATENTES = [];
function portaBatente([x, z, w, h], abre, lado) { const g = new THREE.Group(); scene.add(g); const mad = toon('#7a5434'), fol = toon('#a8743e'), risca = toon('#6a4426');
  for (const s of [-1, 1]) { add(g, new THREE.Mesh(box(0.13, h + 0.12, 0.16), mad), x + s * (w / 2 + 0.065), (h + 0.12) / 2, z + 0.06, 0.02); BATENTES.push([x + s * (w / 2 + 0.065), z + 0.06, 0.13, h + 0.12, 0.16]); }
  add(g, new THREE.Mesh(box(w + 0.42, 0.16, 0.2), mad), x, h + 0.14, z + 0.07, 0.02); BATENTES.push([x, z + 0.07, w + 0.42, h + 0.22, 0.2]);
  const piv = new THREE.Group(); g.add(piv); piv.position.set(x + lado * w / 2, 0, z + 0.04); piv.rotation.y = lado * abre;   // a dobradiça no montante do lado 'lado'
  add(piv, new THREE.Mesh(box(w * 0.92, h - 0.04, 0.05), fol), -lado * w * 0.46, (h - 0.04) / 2, 0.03, 0.015);
  for (const f of [-0.25, 0, 0.25]) add(piv, new THREE.Mesh(box(0.025, h - 0.12, 0.012), risca), -lado * w * 0.46 + f * w * 0.92, (h - 0.04) / 2, 0.06, 0);
  return g; }
{ for (const [x, z, w, h, d, c] of [CASA_P]) { add(scene, new THREE.Mesh(box(w, h, d), toon('#ffffff', { map: barro })), x, h / 2, z, 0.04); add(scene, new THREE.Mesh(box(w + 0.2, 0.18, d + 0.2), toon('#b8925a')), x, h + 0.09, z, 0.03); }
  for (const [x, z, w, h] of [PORTA_P, PORTA_V]) add(scene, new THREE.Mesh(box(w, h, 0.05), new THREE.MeshBasicMaterial({ color: '#2a1c14' })), x, h / 2, z, 0);   // o vão escuro (a casa por dentro)
  portaBatente(PORTA_P, 1.0, 1); portaBatente(PORTA_V, 0.9, -1);
  CASAS_A.push(CASA_P, PORTA_P, PORTA_V, ...BATENTES);   // [115] só a casa do pastor (a 2ª casa punha quinas atrás das cabeças dos vizinhos: regra 109)
  // o barranco: um morrote de capim atrás das pedras ("montanha"), pedras grandes e arbustos
  const mor = add(scene, new THREE.Mesh(elipG(6.5, 2.6, 4.2, 28, 16), toon('#ffffff', { map: capim('#9aae5a', 4) })), PX - 17.5, -0.4, -6.2, 0);
  rocha(PX - 15.3, -1.5, 0.75, 1, 0.8); rocha(PX - 12.6, -1.9, 0.6, 2, 0.75); rocha(PX - 16.6, -3.4, 0.9, 3, 0.8); rocha(PX - 11.0, -3.8, 0.7, 5, 0.8);
  arbusto(PX - 13.9, -1.75, 1.0); arbusto(PX - 17.8, -2.2, 1.1); arbusto(PX - 10.0, -2.6, 0.9);
  oliveira(PX - 6.5, -9.0, 1.0); oliveira(PX + 6.0, -10.5, 1.1); arbusto(PX + 3.5, -6.5, 1.0); }
// ——— as OVELHAS (de 070, vindas de 043-bom-pastor, aprovadas): lã em nuvem, cara escura, orelhas de lado. [115] carregada = as pernas penduradas para BAIXO (PERNA_C) ———
const PERNA_OV = '#efe4cc', CASCO_OV = '#1e1820';   // [revisão 2 · 1] a perna e o casco da ovelha perdida (no corpo e nas PATAS)
const SOMBRA_MAT = new THREE.MeshBasicMaterial({ color: '#1a1420', transparent: true, opacity: 0.22, depthWrite: false });
function ovelha(la = '#fbf8f0', cara = '#3a3036', perna = cara) {
  const G = new THREE.Group(); scene.add(G);
  const L = toon(la), C = toon(cara), Cp = perna === cara ? C : toon(perna);
  const sombra = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20), SOMBRA_MAT); sombra.rotation.x = -Math.PI / 2; sombra.position.y = 0.04; sombra.scale.set(1.1, 0.6, 1); G.add(sombra);
  const corpo = new THREE.Group(); G.add(corpo);
  const tufos = [[0, .56, 0, .3], [-.24, .58, .1, .24], [.22, .6, -.08, .24], [-.08, .76, 0, .25], [.14, .74, .1, .22], [-.3, .54, -.1, .22], [.28, .55, .12, .2], [0, .52, -.16, .22], [-.04, .5, .16, .22]];
  tufos.forEach(([dx, dy, dz, r]) => add(corpo, new THREE.Mesh(nuvem(r), L), dx, dy, dz, 0.018));
  const pernas = [];
  for (const [dx, dz] of [[-.22, .12], [-.22, -.12], [.22, .12], [.22, -.12]]) { const p = new THREE.Group(); p.position.set(dx, 0.38, dz); G.add(p); p.userData.base = [dx, 0.38, dz];
    add(p, new THREE.Mesh(cil(.045, .04, .34, 7), Cp), 0, -0.17, 0, 0.012); add(p, new THREE.Mesh(cil(.05, .055, .06, 8), toon('#1e1820')), 0, -0.34, 0, 0.008); pernas.push(p); }
  const Hd = new THREE.Group(); Hd.position.set(0.36, 0.74, 0); G.add(Hd);
  add(Hd, new THREE.Mesh(esfera(.15, 14, 10), C), 0.08, 0, 0, 0.014).scale.set(1.25, 1.05, .95);
  add(Hd, new THREE.Mesh(nuvem(.11), L), -0.02, 0.14, 0, 0.012);
  for (const s of [-1, 1]) {
    const o = add(Hd, new THREE.Mesh(esfera(1, 10, 8), C), 0.0, 0.04, s * 0.19, 0.012); o.scale.set(0.05, 0.035, 0.11); o.rotation.x = s * 0.35;
    add(Hd, new THREE.Mesh(esfera(.048, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.16, 0.04, s * 0.085, 0.008);
    add(Hd, new THREE.Mesh(esfera(.028, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), 0.195, 0.04, s * 0.1, 0);
    add(Hd, new THREE.Mesh(esfera(.009, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.215, 0.055, s * 0.105, 0);
  }
  add(Hd, new THREE.Mesh(esfera(.03, 8, 6), toon('#d89a9a')), 0.255, -0.06, 0, 0).scale.set(0.6, 0.5, 1.4);
  const rabo = add(G, new THREE.Mesh(nuvem(.08), L), -0.4, 0.62, 0, 0.01);
  G.visible = false; return { G, H: Hd, pernas, corpo, rabo, sombra };
}
// bicho(a, x, z, ry, t, q): q.walk (fase do passo), q.cab (cabeça baixa 0..1: pastando), q.vira, q.s (escala), q.y (altura), q.carrega 0..1 (as pernas penduradas
//   para BAIXO, de perfil: PERNA_C), q.semPernas (as pernas dela somem: nos ombros quem aparece são as PATAS da frente do peito), q.bale 0..1 (a cabeça erguida chamando)
// [revisão 1 · 4] as pernas da ovelha CARREGADA ficam PENDURADAS PARA BAIXO, de perfil (nunca apontadas para a câmera: viravam cilindros pretos de ponta), o par da frente
//   em x +0,30 e o de trás em x −0,55 (fora do contorno do manto, dos dois lados), para as mãos do cartão ficarem desenhadas POR CIMA delas
const PERNA_LEN = 0.37, PERNA_ERGUE = 0.07;   // [r3 · 1] do pivô à sola do casco; quanto o par que avança sobe (local)
const PERNA_C = [0.36, 0.38, 0.05, 0, 0.60, -0.45];   // x da frente, y do pivô, z (o par lado a lado), giro para a frente (0), abertura, x de trás
function bicho(a, x, z, ry, t, q = {}) {
  const { walk = null, cab = 0, vira = 0, s = 1, y = 0, pernas = 0, carrega = 0, bale = 0, semPernas = false } = q;
  a.G.visible = true; a.G.position.set(x, y, z); a.G.rotation.set(0, ry, 0); a.G.scale.setScalar(s); a.sombra.visible = y < 0.05;
  // [r3 · 1] o PASSO em PARES DIAGONAIS (0+3 e 1+2): o par de APOIO varre para trás COM o casco no chão (o corpo desce o que o giro sobe: nunca flutua) e o outro par
  //   avança ERGUIDO; em todo quadro ≥ 2 cascos no chão (na troca, os 4). A sombra fica no chão.
  const th = walk === null ? 0 : Math.sin(walk) * 0.5, desce = walk === null ? 0 : PERNA_LEN * (1 - Math.cos(th));
  a.pernas.forEach((p, i) => { const [bx, by, bz] = p.userData.base, fr = i >= 2, par = i === 0 || i === 3 ? 1 : -1; p.visible = !semPernas;
    const ergue = walk === null ? 0 : PERNA_ERGUE * Math.max(0, par * Math.cos(walk));   // avançando (o giro cresce para a frente) = no ar
    p.position.set(lerp(bx, fr ? PERNA_C[0] : PERNA_C[5], carrega), lerp(by, PERNA_C[1], carrega) - desce + ergue, lerp(bz, i % 2 ? -PERNA_C[2] : PERNA_C[2], carrega));
    p.rotation.set(-PERNA_C[3] * carrega, 0, walk === null ? lerp(pernas * Math.sin(t * 9 + i * 1.7) * 0.25, fr ? PERNA_C[4] : -PERNA_C[4], carrega) : par * th); });
  a.corpo.position.y = -desce;
  a.H.position.set(0.36, 0.74 - desce - 0.18 * cab + 0.06 * bale, 0);
  a.H.rotation.set(0, vira, -0.9 * cab + 0.35 * bale + Math.sin(t * 1.3 + x * 3) * 0.05);
  a.rabo.position.y = 0.62 - desce + Math.sin(t * 7 + x) * 0.015;
  a.G.updateMatrixWorld(true);
}
// a OVELHA PERDIDA (a protagonista: branquinha, a cara um pouco mais clara para ler de longe) e o REBANHO ("cem" / "noventa e nove": manchas de cor variadas, em
//   bolo IRREGULAR, nunca em fila: regra 35)
const OVELHA_P = ovelha('#fffcf4', '#7a6266', PERNA_OV);   // [revisão 2 · 1] as pernas CLARAS em TODOS os planos (08, 12, 13–17): as mesmas das PATAS   // [revisão 1 · 4] a cara MAIS CLARA (a escura de longe virava uma bola preta com um ponto branco)
const REB_N = 34, REB_CORES = ['#fbf8f0', '#f6f0e2', '#fffaf2', '#f2ead8', '#fbf6ea', '#d8b888', '#f6f0e2', '#b8885a', '#fffaf2', '#efe6d2'];
const REBANHO = Array.from({ length: REB_N }, (_, i) => ovelha(REB_CORES[i % REB_CORES.length]));
const REB0 = V3(PX - 1.2, 0, -3.8);   // o centro do rebanho
const REB_S = 0.80;   // [revisão 1] o rebanho e a ovelha perdida (OV_S 0,65) menores: a ovelha carregada passa a ≤ 35% da altura do pastor (o PEGAR de 107 com dono); regra 157: 5% de diferença
// [revisão 1 · 12] o REBANHO em BOLO irregular: cada ovelha virada para um lado qualquer (0–360°), e nenhuma trinca A → B → C com passos iguais (± 20%), virando ≤ 35° e
//   viradas para o mesmo lado (± 35°): a "lagarta" (fila reta ou curva) do v116 não pode nascer (a O3 confere na tela)
const REB_SEMENTES = [0, 1013, 2027, 3041, 4057, 5077, 6089, 7103, 8111, 9127];   // [r3 · 3] as sementes tentadas no sorteio do rebanho
const REB_POS = (() => { const out = []; let i = 0; const dA = (a, b) => Math.abs(((a - b + 3 * Math.PI) % (2 * Math.PI)) - Math.PI);
  const lagarta = c => { const all = [...out, c]; for (const A of all) for (const B of all) for (const C of all) { if (A === B || B === C || A === C || (A !== c && B !== c && C !== c)) continue;
      const d1 = Math.hypot(B[0] - A[0], B[1] - A[1]), d2 = Math.hypot(C[0] - B[0], C[1] - B[1]); if (d1 > 1.5 || Math.abs(d2 - d1) > 0.2 * d1) continue;
      if (dA(Math.atan2(B[1] - A[1], B[0] - A[0]), Math.atan2(C[1] - B[1], C[0] - B[0])) > 0.61) continue; if (dA(A[2], B[2]) < 0.61 && dA(B[2], C[2]) < 0.61 && dA(A[2], C[2]) < 0.61) return true; } return false; };
  // [revisão 2 · 7] um BOLO cheio no quadro do 07: cada ovelha sorteada num BOLO de borda irregular (sem arco liso) na TELA do 07 (a câmera do meio do plano) e levada ao chão; sem buraco no meio e
  //   nenhuma COLUNA/fila de 4 alinhadas NA TELA (qualquer lado para onde olhem; perto do fundo as filas de profundidade viram colunas): a O3b confere na tela
  const ax = REB0.x + 0.4, az = REB0.z + 0.6, Cy = 0.6 + 3.35, Cz = az + 8.45, fl = Math.hypot(3.35, 8.45), fy = -3.35 / fl, fz = -8.45 / fl, uy = -fz, uz = fy;
  const tela = (x, z) => { const ry = 0.3 - Cy, rz = z - Cz, dp = ry * fy + rz * fz; return [(x - ax) / (dp * 0.2047) * 540, (ry * uy + rz * uz) / (dp * 0.364) * 960]; };
  const fila4 = c => { const all = [...out, c].map(p => tela(p[0], p[1])), ci = all.length - 1;
    for (let a = 0; a < all.length; a++) for (let d = 0; d < all.length; d++) { if (a === d) continue; const A = all[a], D = all[d], L = Math.hypot(D[0] - A[0], D[1] - A[1]); if (L < 60 || L > 520) continue;
      const ux = (D[0] - A[0]) / L, uy2 = (D[1] - A[1]) / L, em = all.map((B, k) => [k, (B[0] - A[0]) * ux + (B[1] - A[1]) * uy2, Math.abs((B[0] - A[0]) * uy2 - (B[1] - A[1]) * ux)]).filter(([, t, p]) => t >= -1 && t <= L + 1 && p < 0.30 * 95);
      if (em.length >= 4 && em.some(([k]) => k === ci)) return true; } return false; };
  // a LAGARTA da O3 medida na TELA do 07 (a O3 confere na tela; a do chão não basta: a perspectiva encurta as distâncias de profundidade)
  const lagT = c => { const all = [...out, c].map(p => { const s0 = tela(p[0], p[1]), s1 = tela(p[0] + 0.3 * Math.cos(p[2]), p[1] - 0.3 * Math.sin(p[2])); return [s0[0], -s0[1], Math.atan2(-(s1[1] - s0[1]), s1[0] - s0[0])]; }), ci = all.length - 1;
    for (let a = 0; a <= ci; a++) for (let b = 0; b <= ci; b++) for (let d = 0; d <= ci; d++) { if (a === b || b === d || a === d || (a !== ci && b !== ci && d !== ci)) continue; const A = all[a], B = all[b], C = all[d], d1 = Math.hypot(B[0] - A[0], B[1] - A[1]), d2 = Math.hypot(C[0] - B[0], C[1] - B[1]);
      if (d1 > 220 || Math.abs(d2 - d1) > 0.2 * d1) continue; if (dA(Math.atan2(B[1] - A[1], B[0] - A[0]), Math.atan2(C[1] - B[1], C[0] - B[0])) > 0.61) continue; if (dA(A[2], B[2]) < 0.61 && dA(B[2], C[2]) < 0.61 && dA(A[2], C[2]) < 0.61) return true; } return false; };
  // [r3 · 3] a LINHA de 3 com as ovelhas viradas para QUALQUER lado (a O3c), medida na TELA de cada câmera onde o rebanho aparece (07 no começo/meio/fim, 08 e 09), com
  //   folga sobre a O3c (passos iguais ± 17%, virando ≤ 33°, passo até 1,65× a típica do plano): o sorteio já rejeita; o bolo fica (passos desiguais e uma curva)
  const camL = (al, d, dy, fov, tip) => { const c = new THREE.PerspectiveCamera(fov, W / H, 0.05, 900); c.position.set(al[0], al[1] + dy, al[2] + d); c.lookAt(al[0], al[1], al[2]); c.updateMatrixWorld(); return { c, tip }; };
  const a07 = [REB0.x + 0.4, 0.6, REB0.z + 0.6], cams3 = [camL(a07, 8.6, 3.4, 40, 110), camL(a07, 8.45, 3.35, 40, 110), camL(a07, 8.3, 3.3, 40, 110),
    camL([REB0.x - 3.85, 0.45, REB0.z + 2.6], 5.4, 0.55, 38, 110), camL([REB0.x + 0.3, 0.95, REB0.z + 3.2], 7.0, 0.6, 40, 60)];
  const linha3 = c => { const all = [...out, c], ci = all.length - 1;
    for (const { c: cm, tip } of cams3) { const S = all.map(p => { const v = V3(p[0], 0, p[1]).project(cm); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H, v.z]; }), ok = S.map(q => q[2] < 1 && q[0] > -20 && q[0] < W + 20 && q[1] > -20 && q[1] < H + 20);
      if (!ok[ci]) continue;
      for (let a = 0; a <= ci; a++) for (let b = 0; b <= ci; b++) for (let d = 0; d <= ci; d++) { if (a === b || b === d || a === d || (a !== ci && b !== ci && d !== ci) || !ok[a] || !ok[b] || !ok[d]) continue;
        const A = S[a], B = S[b], C = S[d], d1 = Math.hypot(B[0] - A[0], B[1] - A[1]), d2 = Math.hypot(C[0] - B[0], C[1] - B[1]);
        if (d1 > 1.65 * tip || d1 < 0.018 * W || Math.abs(d2 - d1) > 0.17 * d1) continue; if (dA(Math.atan2(B[1] - A[1], B[0] - A[0]), Math.atan2(C[1] - B[1], C[0] - B[0])) > 0.58) continue; return true; } }
    return false; };
  // [r3 · 3] o chão do bolo (nx, ny normalizados → x, z) e o BURACO: o maior vão (px, na tela do 07) entre um ponto do MIOLO do bolo e a ovelha mais perto
  const chao = (nx, ny) => { const dx = nx * 0.2047, dyy = fy + ny * 0.364 * uy, dzz = fz + ny * 0.364 * uz, tt = (0.3 - Cy) / dyy; return [ax + tt * dx, Cz + tt * dzz]; };
  const buraco = () => { const S = out.map(p => tela(p[0], p[1])); let m = 0; for (let a = 0; a < 24; a++) for (const r of [0, 0.2, 0.4, 0.6]) { const ang = a / 24 * 2 * Math.PI, g = tela(...chao(0.70 * r * Math.cos(ang), 0.17 + 0.33 * r * Math.sin(ang)));
      m = Math.max(m, Math.min(...S.map(q => Math.hypot(q[0] - g[0], q[1] - g[1])))); } return m; };
  // vários sorteios (a mesma regra, sementes diferentes): fica o mais CHEIO e, entre eles, o de MENOR buraco no miolo (nada de ferradura nem anel)
  const sorteia = off => { out.length = 0; i = 0;
  while (out.length < REB_N && i < 15000) { i++; const j = i * 1.0 + off; const ang = rnd(j * 3.7) * Math.PI * 2, rr = Math.sqrt(rnd(j * 5.3)) * (0.88 + 0.14 * Math.sin(3 * ang + 1.3) + 0.09 * Math.sin(5 * ang + 0.4)), nx = 0.70 * rr * Math.cos(ang), ny = 0.17 + 0.33 * rr * Math.sin(ang);
    const dx = fz * 0 + nx * 0.2047, dyy = fy + ny * 0.364 * uy, dzz = fz + ny * 0.364 * uz, tt = (0.3 - Cy) / dyy, x = ax + tt * dx, z = Cz + tt * dzz;
    const c = [x, z, rnd(j * 7.1) * Math.PI * 2, rnd(j * 2.3) > 0.45 ? 1 : 0];
    if (out.every(([x2, z2]) => Math.hypot(x - x2, z - z2) > 0.64) && !lagarta(c) && !lagT(c) && !fila4(c) && !linha3(c)) out.push(c); }
    return { off, n: out.length, b: buraco(), pos: out.map(p => [...p]) }; };
  const tent = REB_SEMENTES.map(sorteia), nMax = Math.max(...tent.map(r => r.n)), best = tent.filter(r => r.n >= nMax - 1).sort((a, b) => a.b - b.b)[0];
  out.length = 0; out.push(...best.pos); out.info = { off: best.off, n: best.n, buraco: best.b, tent: tent.map(r => [r.off, r.n, Math.round(r.b)]) };
  return out; })();
// o rebanho no pasto (chamado DEPOIS da câmera do plano): pastando (cabeça baixa) ou de cabeça erguida; a ovelha que ficaria FATIADA pela borda em algum quadro do plano
//   (3 amostras da câmera, como as nuvens e o cenário: regras 65/68/165) sai do plano inteiro
const _rebCache = {};
// [revisão 1 · 12] a ovelha a menos de 5% da borda (INTERNA da moldura, quando à vista) também sai do plano
const rebPerto = o => { const b = new THREE.Box3().setFromObject(o), m = 1 - 2 * (MOLD_IN() + 0.05); for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = proj(x, y, z); if (q[2] < 1 && (Math.abs(q[0]) > m || Math.abs(q[1]) > m)) return true; } return false; };
function rebanho(t, cabErg = 0) { REBANHO.forEach((a, i) => { const [x, z, ry, pasta] = REB_POS[i] || [0, -900, 0, 0]; bicho(a, x, z, ry, t, { s: REB_S, cab: pasta ? 1 - cabErg : 0.15 * (1 - cabErg) }); });
  const key = _cena; if (!_rebCache[key] && _camSpec) { const fora = new Set(); for (const tt of [_camSpec.a, (_camSpec.a + _camSpec.b) / 2, _camSpec.b - 1e-3]) { _camSpec.f(tt); REBANHO.forEach((a, i) => { if (cortado(a.G) || rebPerto(a.G)) fora.add(i); }); } _camSpec.f(t); _rebCache[key] = fora; }
  if (TESTE !== 'rebanhoCortado' && _rebCache[key]) _rebCache[key].forEach(i => REBANHO[i].G.visible = false); }
// a LAJE baixa (pedra chata, 0,36 m) onde a ovelha perdida fica, entre a pedra grande e o arbusto: o pastor alcança a ovelha sem se ajoelhar (regras 1/196)
const LAJE = grupoCen('pedra');
{ const g = new THREE.SphereGeometry(1, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2); g.scale(0.42, 0.36, 0.34); const m = add(LAJE, new THREE.Mesh(g, pedraMat[2]), PEDRAS_C.x, 0, PEDRAS_C.z + 0.55, 0.03); }   // meia esfera achatada (nada abaixo do chão)
// [revisão 1 · 10] o CAJADO de verdade (3D) que o pastor LARGA no chão no 12 e que fica lá no 13 (o desenhado no cartão some no mesmo quadro em que este aparece
//   no mesmo lugar). cajado3(A, B): da ponta de baixo A à de cima B (a curva do topo é a mesma bola de 'p.cajado' do toon2)
const CAJADO3 = new THREE.Group(); scene.add(CAJADO3); CAJADO3.visible = false;
const CAJ3_M = add(CAJADO3, new THREE.Mesh(cil(0.016, 0.016, 1, 8), toon('#8a6a44')), 0, 0, 0, 0.012);
function cajado3(A, B) { CAJADO3.visible = true; const d = B.clone().sub(A), L = d.length(); CAJ3_M.scale.set(1, L, 1); CAJ3_M.position.copy(A.clone().add(B).multiplyScalar(0.5));
  CAJ3_M.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); CAJADO3.updateMatrixWorld(true); }
// [revisão 1 · 4] NOS OMBROS as PATAS cruzam na FRENTE DO PEITO, de perfil (o par da frente desce do ombro direito para a esquerda, o de trás do ombro esquerdo para
//   a direita), e as MÃOS são desenhadas POR CIMA delas: um disco da cor da pele do cartão (×luz do quadro) com o mesmo contorno de tinta do toon2 (raio 19 + traço 9),
//   no lugar exato da mão desenhada, logo à frente das patas. As patas nascem ATRÁS do ombro (somem atrás do cartão) e saem por cima dele
const PATAS = new THREE.Group(); scene.add(PATAS); PATAS.visible = false;
const PATA = Array.from({ length: 4 }, () => { const g = new THREE.Group(); PATAS.add(g);
  const c = add(g, new THREE.Mesh(cil(0.045 * 0.85, 0.04 * 0.85, 1, 7), toon(PERNA_OV)), 0, 0.5, 0, 0.012 * 0.85), h = add(g, new THREE.Mesh(cil(0.05 * 0.85, 0.055 * 0.85, 0.06 * 0.85, 8), toon(CASCO_OV)), 0, 1, 0, 0.008 * 0.85); return { g, c, h }; });
//   [revisão 2 · 1] a PATA é a MESMA perna da ovelha perdida (o cilindro da ovelha() na escala OV_S 0,85, a mesma cor clara e o mesmo casco): nenhuma troca de forma ou cor
function pataPoe(P, A, B) { const d = B.clone().sub(A), L = Math.max(d.length() - 0.03 * 0.85, 0.01); P.g.position.copy(A); P.g.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); P.c.scale.set(1, L, 1); P.c.position.y = L / 2; P.h.position.y = L; }   // o casco centrado na ponta da perna e terminando em B (como na ovelha(): perna 0,34, casco ±0,03)
const MAO3 = Array.from({ length: 2 }, () => { const g = new THREE.Group(); scene.add(g); g.visible = false;
  const tinta = new THREE.Mesh(new THREE.CircleGeometry(1, 24), new THREE.MeshBasicMaterial({ color: INK, depthTest: false })), pele = new THREE.Mesh(new THREE.CircleGeometry(1, 24), new THREE.MeshBasicMaterial({ color: '#ffffff', depthTest: false }));
  tinta.renderOrder = 20; pele.renderOrder = 21;   // sempre POR CIMA das patas (desenhada sobre elas, como no papel)
  g.add(tinta); g.add(pele); pele.position.z = 0.002; return { g, tinta, pele }; });
// ═════════ [122] LUGARES NOVOS (distantes no mundo: um chão nunca invade o outro) ═════════
// ——— o SALÃO DO PALÁCIO (x = SL = −1400): o salão do trono de 100-ester / 101-reis3-salomao (aprovados), copiado: piso de lajes, parede de pedra clara, cortinas roxas
//     com barra dourada, o TRONO de ouro num estrado, colunas; o teto fechado (nada de céu dentro do salão: regra 89). Mudanças [122]: a GRANDE PORTA ganha as folhas
//     com dobradiça (a de 115 portaBatente, em tamanho de palácio: abre e fecha PELA MÃO, regras 16/24/164), com o pátio claro atrás; a MESA do administrador (onde ficam
//     a chave e, depois, a túnica dobrada); a ESTACA (uma cavilha grossa de madeira, com anel de ferro) cravada no pilar de pedra entre duas cortinas.
const SL = -1400;
function coluna3(x, z, h = 5.6, r = 0.32, cor = '#f2e8d4') { const m = toon(cor), G = new THREE.Group(); scene.add(G);
  add(G, new THREE.Mesh(cil(r, r * 1.08, h, 18), m), x, h / 2, z, 0.03);
  add(G, new THREE.Mesh(box(r * 2.8, 0.22, r * 2.8), toon('#e2d2b0')), x, 0.11, z, 0.02);
  add(G, new THREE.Mesh(box(r * 2.8, 0.26, r * 2.8), toon('#e2d2b0')), x, h - 0.13, z, 0.02);
  COLUNAS.push({ g: G, A: V3(x, 0, z), B: V3(x, h, z), r: r * 1.4 }); return G; }
const TRONO = V3(SL + 3.5, 0, -2.75);
const TRONO_G = new THREE.Group(); scene.add(TRONO_G); const TRONO_ROT = Math.PI / 4, TRONO_Z = TRONO.z - 0.65;
// as CORTINAS (x do centro, largura): o fundo ESCURO da luz do Senhor (regra 42: a luz creme-ouro sobre o roxo dá ≥ 40 de luminância; sobre a pedra creme sumiria)
const CORT_S = [[SL + 2.475, 15.85], [SL - 8.7, 2.6]];   // [122 · revisão 1] e a cortina à esquerda da porta (o fundo escuro atrás de Eliacim no 12: o brilho casa com o close do 13)   // [122 · revisão 1] sem a placa da estaca no pilar: as cortinas emendam   // [122 · regra 109 no salão] a pedra só aparece atrás da placa da estaca (SL + 5,65 a 6,45)   // [122 · regras 68/109] a cortina do meio vai do batente da porta (SL − 5,45) a SL + 5: nenhuma borda dela atrás das cabeças   // [122 · regra 109] a cortina do meio CONTÍNUA (de SL − 3,4 a SL + 5): nenhuma borda dela atrás das cabeças do salão
const PORTA_X = SL - 6.5, PORTA_Z = -4.38, PORTA_W = 1.3, PORTA_H = 3.1;   // [122 · revisão 1] folhas de 0,65 m: Eliacim, a fechadura e a porta inteira cabem no quadro   // a GRANDE PORTA (duas folhas de 0,85 m) na parede do fundo
{ add(scene, new THREE.Mesh(box(26, 0.06, 18), toon('#ffffff', { map: pisoTx('#e6d6b8', 'rgba(150,115,70,.35)', 10) })), SL, 0, 0, 0);
  const pedra = toon('#ffffff', { map: blocoTx('#ead8b6', 3) });
  // a parede do fundo em TRÊS peças, com o VÃO da porta (o pátio claro aparece quando ela abre)
  const xa = SL - 13, xb = PORTA_X - PORTA_W / 2, xc = PORTA_X + PORTA_W / 2, xd = SL + 13;
  add(scene, new THREE.Mesh(box(xb - xa, 6.2, 0.4), pedra), (xa + xb) / 2, 3.1, -4.6, 0.04);
  add(scene, new THREE.Mesh(box(xd - xc, 6.2, 0.4), pedra), (xc + xd) / 2, 3.1, -4.6, 0.04);
  add(scene, new THREE.Mesh(box(PORTA_W, 6.2 - PORTA_H, 0.4), pedra), PORTA_X, PORTA_H + (6.2 - PORTA_H) / 2, -4.6, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.4, 6.2, 18), pedra), SL + s * 12, 3.1, 0, 0.04);
  add(scene, new THREE.Mesh(box(26, 0.3, 18), toon('#8a6040')), SL, 6.25, 0, 0.03);   // o teto
  const cortina = textura('#7a64b8', g => { for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? 'rgba(20,10,50,.28)' : 'rgba(255,255,255,.08)'; g.fillRect(i * 57, 0, 30, 512); } g.fillStyle = '#e2b040'; g.fillRect(0, 470, 512, 42); }, 1);
  for (const [x, w] of CORT_S) add(scene, new THREE.Mesh(box(w, 4.4, 0.06), toon('#ffffff', { map: cortina })), x, 3.4, -4.36, 0.02);
  // o ESTRADO e o TRONO de ouro (encosto baixo: nunca vira auréola atrás da cabeça), com a almofada roxa (de 101)
  const ouro = toon('#e0b040');
  // [122 · revisão 2] o trono a TRÊS QUARTOS (o assento virado para a frente e para a direita, para a câmera e a família; o encosto atrás, à esquerda): o grupo no
  //   centro do assento, girado 45°; o ESTRADO baixo é do grupo (gira com ele e entra inteiro no quadro junto com o trono)
  TRONO_G.position.set(TRONO.x, 0, TRONO_Z); TRONO_G.rotation.y = TRONO_ROT; TRONO_G.scale.setScalar(0.9);
  add(TRONO_G, new THREE.Mesh(box(1.2, 0.2, 0.92), toon('#c8a878')), 0, 0.1, -0.02, 0.02);   // o PEDESTAL baixo, só debaixo do trono
  add(TRONO_G, new THREE.Mesh(box(1.05, 0.5, 0.75), ouro), 0, 0.45, 0, 0.02);
  add(TRONO_G, new THREE.Mesh(box(0.95, 0.1, 0.65), toon('#6a3a9a')), 0, 0.75, 0.02, 0.012);
  add(TRONO_G, new THREE.Mesh(box(1.05, 1.0, 0.14), ouro), 0, 1.2, -0.32, 0.02);   // o encosto: uma peça só, de 0,2 a 1,7 m (nada de degrau)
  for (const s of [-1, 1]) add(TRONO_G, new THREE.Mesh(box(0.12, 0.38, 0.7), ouro), s * 0.52, 0.86, 0, 0.012);
  coluna3(SL - 9.8, -3.95); coluna3(SL + 10.0, -3.95);
  // o PÁTIO além da porta (o dia lá fora: parede ensolarada e o chão claro; só aparece pelo vão)
  add(scene, new THREE.Mesh(box(6, 0.06, 6), toon('#ffffff', { map: pisoTx('#f2e2bc', 'rgba(170,135,90,.30)', 3) })), PORTA_X, 0, -7.9, 0);
  add(scene, new THREE.Mesh(box(6, 6.2, 0.3), toon('#ffffff', { map: blocoTx('#f6e8c4', 2) })), PORTA_X, 3.1, -9.2, 0.03);
  add(scene, new THREE.Mesh(box(0.5, 6.2, 5), new THREE.MeshBasicMaterial({ color: '#f2e2bc' })), PORTA_X - 2.6, 3.1, -7.0, 0);
  add(scene, new THREE.Mesh(box(0.5, 6.2, 5), new THREE.MeshBasicMaterial({ color: '#f2e2bc' })), PORTA_X + 2.6, 3.1, -7.0, 0);
  add(scene, new THREE.Mesh(box(6, 0.3, 5), new THREE.MeshBasicMaterial({ color: '#fff4dc' })), PORTA_X, 6.2, -7.0, 0); }
// ——— a GRANDE PORTA: o batente de madeira escura com tachas douradas e as DUAS FOLHAS (de 115 portaBatente: dobradiça no montante; a folha gira PARA FORA, para o
//     pátio — nunca para o lado de quem está no salão, regra 24). PORTA_PIV[0] = a folha da esquerda (dobradiça à esquerda), [1] = a da direita ———
const PORTA_G = new THREE.Group(); scene.add(PORTA_G);
const FECHADURA = V3(PORTA_X - (PORTA_W / 2 + 0.1), 1.02, PORTA_Z + 0.04 + 0.25 + 0.02);   // [122 · revisão 1] a frente da placa da fechadura (mundo)
const PORTA_PIV = [];
{ const mad = toon('#5a3a22'), fol = textura('#6a3e22', g => { for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? 'rgba(40,20,10,.22)' : 'rgba(255,220,180,.06)'; g.fillRect(i * 86, 0, 80, 512); } g.fillStyle = '#e2b040'; for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) { g.beginPath(); g.arc(128 + c * 256, 50 + r * 84, 11, 0, 7); g.fill(); } }, 1);
  for (const s of [-1, 1]) add(PORTA_G, new THREE.Mesh(box(0.2, PORTA_H + 0.2, 0.5), mad), PORTA_X + s * (PORTA_W / 2 + 0.1), (PORTA_H + 0.2) / 2, PORTA_Z + 0.04, 0.02);
  add(PORTA_G, new THREE.Mesh(box(PORTA_W + 0.6, 0.24, 0.5), toon('#c89a40')), PORTA_X, PORTA_H + 0.12, PORTA_Z + 0.04, 0.02);
  for (const lado of [-1, 1]) { const piv = new THREE.Group(); PORTA_G.add(piv); piv.position.set(PORTA_X + lado * PORTA_W / 2, 0, PORTA_Z - 0.12);
    const fw = PORTA_W / 2 - 0.02, m = add(piv, new THREE.Mesh(box(fw, PORTA_H - 0.04, 0.08), toon('#ffffff', { map: fol })), -lado * fw / 2, (PORTA_H - 0.04) / 2, 0, 0.015);
    add(piv, new THREE.Mesh(cil(0.035, 0.035, 0.04, 10), toon('#e2b040')), -lado * (fw - 0.12), 0.98, 0.06, 0.008).rotation.x = Math.PI / 2;   // a argola (onde a mão pega)
    piv.userData = { lado, fw }; PORTA_PIV.push(piv); }
  // [122 · revisão 1] a FECHADURA no montante esquerdo (a placa dourada com o buraco escuro): a chave de Eliacim entra nela e a folha da esquerda abre
  add(PORTA_G, new THREE.Mesh(box(0.16, 0.24, 0.03), toon('#e2b040')), FECHADURA.x, FECHADURA.y, FECHADURA.z - 0.012, 0.01);
  add(PORTA_G, new THREE.Mesh(box(0.04, 0.09, 0.02), toon('#2a1a10')), FECHADURA.x, FECHADURA.y - 0.02, FECHADURA.z + 0.006, 0); }
// abre a folha 'lado' (−1 esquerda, 1 direita) em phi radianos (0 = fechada; > 0 = para FORA, para o pátio)
function portaAbre(lado, phi) { const p = PORTA_PIV[lado < 0 ? 0 : 1]; p.rotation.y = -lado * phi; p.updateMatrixWorld(true); return p; }
// a ARGOLA da folha no mundo (onde a mão encosta) e a borda livre (para a AUDIT)
// [122] os BATENTES da porta para a regra 68 (cenário fatiado): [x, z, largura, altura, fundura] — os dois montantes e a verga
const BATENTES122 = [[PORTA_X - (PORTA_W / 2 + 0.1), PORTA_Z + 0.04, 0.2, PORTA_H + 0.2, 0.5], [PORTA_X + (PORTA_W / 2 + 0.1), PORTA_Z + 0.04, 0.2, PORTA_H + 0.2, 0.5], [PORTA_X, PORTA_Z + 0.04, PORTA_W + 0.6, PORTA_H + 0.24, 0.5]];
const argola = lado => { const p = PORTA_PIV[lado < 0 ? 0 : 1]; p.updateMatrixWorld(true); return V3(-lado * (p.userData.fw - 0.12), 0.98, 0.1).applyMatrix4(p.matrixWorld); };
// ——— a MESA do administrador (diante da cortina da esquerda): tampo de madeira com a toalha vinho caída na frente ———
const MESA_S = V3(SL - 2.6, 0, -1.72), MESA_SH = 0.555;   // [122 · revisão 1] a bancada DIANTE de Sobna (ele atrás da ponta esquerda): pousa o manto com as duas mãos à frente do corpo   // [122 · regras 82/197] a BANCADA ALTA do administrador, DIANTE dele: as mãos pousam e pegam à altura do peito (nunca no meio do caminho com o cotovelo para fora)
const MESA_SG = new THREE.Group(); scene.add(MESA_SG);
{ const mad = toon('#7a5434'); add(MESA_SG, new THREE.Mesh(box(1.3, 0.08, 0.7), mad), MESA_S.x, MESA_SH - 0.04, MESA_S.z, 0.02);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(MESA_SG, new THREE.Mesh(cil(0.04, 0.04, MESA_SH - 0.08, 8), mad), MESA_S.x + sx * 0.56, (MESA_SH - 0.08) / 2, MESA_S.z + sz * 0.27, 0.015);
  add(MESA_SG, new THREE.Mesh(box(1.34, 0.36, 0.02), toon('#5a4a7a')), MESA_S.x, MESA_SH - 0.2, MESA_S.z + 0.36, 0.012); }   // o pano caído na frente (roxo-escuro: a chave dourada e a túnica vinho se destacam)
// ——— [122 · revisão 1] a ESTACA: uma estaca COMPRIDA de madeira (1,1 m, a ponta afiada embaixo) que entra num BLOCO de pedra (o "lugar firme") debaixo da luz;
//     ESTACA_K = o quanto ela já entrou (0 = 0,44 m a mais para fora, com a ponta 4 cm DENTRO da pedra; 1 = cravada: a cabeça a 0,78 m do chão) ———
const ESTACA_P = V3(SL + 6.75, 0, -3.5), ESTACA_L = 0.9, ESTACA_B = 0.46, ESTACA_FORA = 0.42;
const ESTACA = new THREE.Group(); scene.add(ESTACA); const ESTACA_W = new THREE.Group(); scene.add(ESTACA_W);
{ const mad = toon('#8a5a2c'); add(ESTACA, new THREE.Mesh(cil(0.075, 0.075, ESTACA_L - 0.16, 14), mad), 0, 0.16 + (ESTACA_L - 0.16) / 2, 0, 0.02);
  add(ESTACA, new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.16, 14), mad), 0, 0.08, 0, 0.015).rotation.x = Math.PI;   // a ponta afiada
  add(ESTACA, new THREE.Mesh(cil(0.1, 0.1, 0.06, 14), toon('#6a3e1c')), 0, ESTACA_L - 0.03, 0, 0.015);   // a cabeça batida
  add(ESTACA, new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.045, 14), toon('#6a3e1c')), 0, ESTACA_L + 0.0225, 0, 0.015);   // [122 · revisão 2] a cabeça FECHADA, abaulada (nada de boca de cano)
  add(ESTACA_W, new THREE.Mesh(box(0.7, ESTACA_B, 0.6), toon('#ffffff', { map: blocoTx('#d8c49e', 1) })), ESTACA_P.x, ESTACA_B / 2, ESTACA_P.z, 0.03); }   // o BLOCO de pedra
// a base da estaca: com k = 1 a cabeça fica a ESTACA_B + ESTACA_FORA do chão
// [122 · revisão 2] ESTACA_SOBE = o quanto ela está para fora no começo (k = 0): a ponta já ENTRA 4 cm na pedra (apoiada no buraco, nunca no ar: regra 138)
const ESTACA_SOBE = 0.44;
function estaca(k) { ESTACA.position.set(ESTACA_P.x, ESTACA_B + ESTACA_FORA - ESTACA_L + ESTACA_SOBE * (1 - k), ESTACA_P.z); ESTACA.updateMatrixWorld(true); }
const estacaTopo = () => ESTACA.localToWorld(V3(0, ESTACA_L + 0.045, 0));
estaca(1);
// ——— a CHAVE DA CASA DE DAVI (3D, de formas simples já usadas: o anel é um toro, a haste um cilindro e o palhetão duas lâminas): dourada, 0,52 m, grande como as chaves
//     antigas de palácio. Origem = a PEGA [122: a borda de baixo do ANEL, por onde a mão a segura: o antebraço fica fora da chave, regra 55]; +y = para a ponta do palhetão ———
const CHAVE_L = 0.44;
const CHAVE_G = new THREE.Group(); scene.add(CHAVE_G);
{ const ouro = toon('#e8b43a'), esc = toon('#b07a1e');
  add(CHAVE_G, new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.022, 10, 24), ouro), 0, 0.07, 0, 0.012);   // o ANEL (a mão segura a borda de baixo dele)
  add(CHAVE_G, new THREE.Mesh(cil(0.022, 0.022, CHAVE_L - 0.05, 12), ouro), 0, (CHAVE_L - 0.05) / 2 + 0.15, 0, 0.012);   // a HASTE
  add(CHAVE_G, new THREE.Mesh(cil(0.034, 0.034, 0.04, 12), esc), 0, 0.18, 0, 0.01);   // o colar junto do anel
  add(CHAVE_G, new THREE.Mesh(box(0.11, 0.05, 0.03), ouro), 0.06, CHAVE_L + 0.06, 0, 0.012);   // o PALHETÃO (os dentes, de lado)
  add(CHAVE_G, new THREE.Mesh(box(0.08, 0.04, 0.03), ouro), 0.05, CHAVE_L - 0.02, 0, 0.012); }
CHAVE_G.visible = false;
// põe a chave com a pega em A e a ponta na direção d (mundo); os dentes viram para 'lado' (a câmera vê o perfil da chave: regra 107)
function poeChave(A, d) { CHAVE_G.visible = true; CHAVE_G.position.copy(A); const D = d.clone().normalize(), q = new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), D);
  CHAVE_G.quaternion.copy(q); // gira em torno do eixo para os dentes ficarem de lado para a câmera
  const xL = V3(1, 0, 0).applyQuaternion(q), toCam = cam.position.clone().sub(A), alvo = toCam.clone().sub(D.clone().multiplyScalar(toCam.dot(D))).normalize(), dente = alvo.clone().cross(D).normalize();
  const ang = Math.atan2(xL.clone().cross(dente).dot(D), xL.dot(dente)); CHAVE_G.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(D, ang)); CHAVE_G.updateMatrixWorld(true); }
// a chave DEITADA na mesa (a haste ao longo da mesa, os dentes para a direita)
// [122 · revisão 1] a chave EM PÉ no SUPORTE de madeira da bancada, inclinada como fica na mão (a câmera a vê de frente, grande: nada de "caroço" deitado)
const CHAVE_SUP = V3(MESA_S.x - 0.03, MESA_SH + 0.15, MESA_S.z - 0.22), CHAVE_DIR_SUP = V3(0.85, 0.5, 0.17).normalize();   // deitada a 60° no suporte: a ponta abaixo do queixo de quem passa atrás
{ const sup = new THREE.Mesh(box(0.14, 0.15, 0.12), toon('#6a4428')); add(MESA_SG, sup, CHAVE_SUP.x, MESA_SH + 0.075, CHAVE_SUP.z, 0.012); }
const CHAVE_MESA = () => poeChave(CHAVE_SUP, CHAVE_DIR_SUP);   // [122] na ponta da mesa junto do administrador (ao alcance da mão)
// ——— o MANTO DO CARGO (a "túnica e a faixa" de Sobna): o pano de 069-eliseu (aprovado, a solução da regra 163): um pano desenhado num plano que encara a câmera, cuja
//     FORMA (60 pontos) muda entre DOBRADO → ABERTO → VESTIDO (capa curta nos ombros). [122] vinho com a FAIXA dourada larga na borda de baixo e a franja dourada por dentro
//     da borda (a faixa do cargo); quando está na mão, as duas pegas caem exatamente nas mãos (regra 16) ———
function reamostra(pts, N = 60) { const P = [...pts, pts[0]], Lc = [0]; for (let i = 1; i < P.length; i++) Lc.push(Lc[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const out = []; for (let j = 0; j < N; j++) { const s = j / N * Lc[Lc.length - 1]; let i = 1; while (Lc[i] < s) i++; const k = (s - Lc[i - 1]) / (Lc[i] - Lc[i - 1] || 1); out.push([lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]); } return out; }
const cartaoM = uv => uv.map(([u, v]) => [(u - 300) * 0.002, -(v - 440) * 0.002]);
const F_DOBRA = reamostra([[-0.17, 0.07], [0, 0.08], [0.17, 0.07], [0.19, 0], [0.17, -0.07], [0, -0.08], [-0.17, -0.07], [-0.19, 0]]);
const F_ABERTO = reamostra([[-0.36, 0], [0, -0.02], [0.36, 0], [0.38, -0.25], [0.36, -0.55], [0.18, -0.5], [0, -0.57], [-0.18, -0.5], [-0.36, -0.55], [-0.38, -0.25]]);
const F_VESTE = reamostra(cartaoM([[250, 428], [300, 433], [350, 428], [395, 436], [435, 455], [456, 500], [446, 528], [405, 522], [355, 512], [300, 528], [245, 512], [195, 522], [154, 528], [144, 500], [165, 455], [205, 436]]));
const MANTO_PANO = '#8a1e3a', MANTO_FAIXA = '#e8b43a';
const MANTO = (() => { const c = canvas(512, 512), t = tex(c), m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.05, side: THREE.DoubleSide }));
  m.name = 'manto'; m.visible = false; scene.add(m); return { m, c, g: c.getContext('2d'), t, forma: null, chave: '' }; })();
function desenhaManto(F) { const ck = F.map(p => p[0].toFixed(3) + ',' + p[1].toFixed(3)).join(';'); if (ck === MANTO.chave) return; MANTO.chave = ck;
  const g = MANTO.g; g.clearRect(0, 0, 512, 512); const X = x => 256 + x * 320, Y = y => 256 - y * 320, ys = F.map(p => p[1]), y0 = Math.min(...ys), y1 = Math.max(...ys);
  g.beginPath(); F.forEach(([x, y], i) => i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))); g.closePath(); g.fillStyle = MANTO_PANO; g.fill();
  g.save(); g.clip(); g.fillStyle = MANTO_FAIXA; g.fillRect(0, Y(y0 + 0.30 * (y1 - y0)), 512, Math.max(6, 0.16 * (y1 - y0) * 320));   // a FAIXA dourada larga (o cargo)
  g.lineWidth = 16; g.strokeStyle = MANTO_FAIXA; g.stroke();   // a franja dourada por dentro da borda
  for (let i = 0; i < 60; i++) { const x = rnd(i * 3.1) * 512, y = rnd(i * 5.7) * 512; g.strokeStyle = i % 2 ? '#5a0e22' : '#a83a54'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 5, y + 6, x + 2, y + 13); g.stroke(); } g.restore();
  g.beginPath(); F.forEach(([x, y], i) => i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))); g.closePath(); g.lineWidth = 7; g.lineJoin = 'round'; g.strokeStyle = INK; g.stroke();
  MANTO.t.needsUpdate = true; MANTO.forma = F; }
// põe o manto: âncora A (mundo), forma F, virado como o cartão de referência (ou para a câmera), girado pelo lean
function poeManto(A, F, ref = null, lean = 0) { desenhaManto(F); const m = MANTO.m; m.visible = true; m.position.copy(A);
  const yaw = ref ? cards[ref].m.rotation.y : Math.atan2(cam.position.x - A.x, cam.position.z - A.z); m.rotation.set(0, yaw, -lean * Math.PI / 180); m.updateMatrixWorld(); }
// o manto VESTIDO em k: âncora no ponto (300, 440) do desenho, já com a pose (lean, bob), 3 cm à frente do cartão (de 069)
function mantoVestido(k) { const A = poseCartao(k, 300, 440), f = cam.position.clone().sub(A).setY(0).normalize(); poeManto(A.addScaledVector(f, 0.03), F_VESTE, k, (_pose[k] || {}).lean || 0); _mantoDe = k; }
const I_PEGA = F_ABERTO.reduce((b, p, i) => Math.hypot(p[0] - 0.36, p[1]) < Math.hypot(F_ABERTO[b][0] - 0.36, F_ABERTO[b][1]) ? i : b, 0);
const formaManto = ab => F_DOBRA.map((p, i) => [lerp(p[0], F_ABERTO[i][0], ab), lerp(p[1], F_ABERTO[i][1], ab)]);
// as DUAS pegas do polígono (ponto 0 e ponto I_PEGA) caem exatamente nas duas mãos (mundo); a largura = a distância entre as mãos (de 069 ancoraNaMao)
function ancoraNaMao(Lm, Rm, ab) { const F0 = formaManto(ab), p0 = F0[0], pR = F0[I_PEGA];
  const yaw = Math.atan2(cam.position.x - Lm.x, cam.position.z - Lm.z), Rv = V3(Math.cos(yaw), 0, -Math.sin(yaw)), hv = Rm.clone().sub(Lm), hx = hv.dot(Rv), hy = hv.y, hl = Math.hypot(hx, hy);
  const px = pR[0] - p0[0], py = pR[1] - p0[1], sx = Math.sqrt(Math.max(hl * hl - py * py, 0.0025)) / Math.max(0.05, px), th = Math.atan2(hy, hx) - Math.atan2(py, px * sx), c = Math.cos(th), sn = Math.sin(th);
  const F = F0.map(([x, y]) => { const X = (x - p0[0]) * sx, Y = y - p0[1]; return [X * c - Y * sn, X * sn + Y * c]; });
  const A = Lm.clone().addScaledVector(V3(Math.sin(yaw), 0, Math.cos(yaw)), 0.06);
  return { A, sx, F }; }
// o manto NA MÃO de k (ab: 0 dobrado → 1 aberto)
function mantoNaMao(k, ab) { const [Lm, Rm] = _maos[k], { A, F } = ancoraNaMao(Lm, Rm, ab); poeManto(A, F, null, 0); _mantoDe = k; _mantoMao = { k, ab }; return A; }
// a TROCA contínua entre o manto vestido em k (kv = 1) e o manto nas mãos de k (kv = 0, aberto): os 60 pontos e a âncora andam juntos (nenhum salto de forma, regra 43)
function mantoVesteMao(k, kv) { const [Lm, Rm] = _maos[k], M = ancoraNaMao(Lm, Rm, 1), Av = poseCartao(k, 300, 440), f = cam.position.clone().sub(Av).setY(0).normalize(); Av.addScaledVector(f, 0.03);
  // a forma vestida no MESMO referencial da âncora das mãos (o plano encara a câmera nos dois casos)
  const yaw = Math.atan2(cam.position.x - M.A.x, cam.position.z - M.A.z), Rv = V3(Math.cos(yaw), 0, -Math.sin(yaw)), d = Av.clone().sub(M.A), dx = d.dot(Rv), dy = d.y;
  const F = M.F.map((p, i) => [lerp(p[0], F_VESTE[i][0] + dx, kv), lerp(p[1], F_VESTE[i][1] + dy, kv)]);
  poeManto(M.A, F, null, 0); _mantoDe = k; _mantoMao = { k, ab: 1, kv }; }
// o manto DOBRADO deitado na mesa (o pano em pé sobre o tampo, visto de frente: uma pilha de pano)
// [122] o manto VOA entre a mão/os ombros e a LUZ (o Senhor tira e o Senhor veste: regra 50, a origem à vista): âncora e forma andam juntas, opacidade o
function mantoVoa(A0, A1, F0, F1, k, o = 1, C = null) { const F = F0.map((p, i) => [lerp(p[0], F1[i][0], k), lerp(p[1], F1[i][1], k)]); const P = C ? A0.clone().multiplyScalar((1 - k) * (1 - k)).addScaledVector(C, 2 * k * (1 - k)).addScaledVector(A1, k * k) : A0.clone().lerp(A1, k); poeManto(P, F, null, 0); MANTO.m.material.opacity = o; _mantoDe = null; _mantoMao = null; }
const MANTO_LUZ = () => V3(LUZ_S.x, 2.35, LUZ_S.z + 0.2);
const MANTO_MESA = () => V3(MESA_S.x - 0.36, MESA_SH + 0.05, MESA_S.z - 0.28);   // [122 · revisão 1] diante do peito de quem está atrás da ponta esquerda da bancada
const F_MESA = F_DOBRA.map(([x, y]) => [x * 1.68, y * 0.6]);   // a pilha deitada: mais larga e mais baixa
function mantoNaMesa() { poeManto(MANTO_MESA(), F_MESA, null, 0); _mantoDe = null; _mantoMesa = true; }
let _mantoDe = null, _mantoMao = null, _mantoMesa = false;
// [122 · regras 109/120] as ARESTAS verticais do salão que podem ficar atrás de uma cabeça: as cortinas, os montantes da porta, o encosto do trono e a placa da estaca
CASAS_A.push(...CORT_S.map(([x, w]) => [x, -4.36, w, 5.6, 0.06]), ...[-1, 1].map(s => [PORTA_X + s * (PORTA_W / 2 + 0.1), PORTA_Z + 0.04, 0.2, PORTA_H + 0.2, 0.5]),
  [TRONO.x - 0.29 * Math.sin(TRONO_ROT), TRONO_Z - 0.29 * Math.cos(TRONO_ROT), 0.76, 1.55, 0.76]);   // [122 · revisão 2] o encosto do trono a 3/4 (a caixa que o contém)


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
    look: p.look || 0, cabeca: p.cabeca || 0, obede: !!p.obede, obedeEsc: p.obedeEsc ?? (p.obede ? 0.6 : 0), arms: { armL: p.armL ?? 0.2, bendL: p.bendL ?? 0.12, armR: p.armR ?? 0.2, bendR: p.bendR ?? 0.12, ...(p.maoBoca ? { mb: p.maoBoca === true ? 1 : p.maoBoca, mbq: p.queixo || 0 } : {}) } };   // [064] campos da AUDIT de carinho/bebê
  Object.assign(_pose[k], { palmasK: p.palmasK === undefined ? 1 : p.palmasK, cajado: !!p.cajado, carta: !!p.carta, lanca: p.lanca !== undefined && p.lanca !== null, desc: !!p.pesDescalcos, concha: p.concha || null, segura: !!(p.pao || p.paoMao || p.calice || p.segura), palmas: p.palmas || null, dedo: !!p.dedo, dedoE: !!p.dedoE, maoBoca: !!p.maoBoca, blink: !!p.blink, frente: p.bracoFrente || (p.maoBoca ? 'd' : null), luz: !!ELENCO[k].luz, aceno: p.aceno || 0, nega: p.nega || 0, queixo: p.queixo || 0, ergue: p.ergue || 0, ora: !!p.ora, solas: p.solas || false, calice: p.calice || null, caliceFrente: !!p.caliceFrente, rubor: p.rubor || 0, moedas: p.moedas || null, paoMao: p.paoMao || null, abracaSaco: p.sacoAbraco !== undefined, bebeAcordado: !!p.bebeAcordado, obedeY: p.obedeY || 0, obedeX: p.obedeX || 0, bracoNu: !!p.bracoNu, semOrelhas: !!p.semOrelhas, decreto: !!p.decreto, perg: !!p.pergaminho });   // [085] AUDIT do bebê (sempre dormindo, no colo, manto fechado)   // [077] ora: mãos postas de propósito   // [075] rosto real (lágrimas)   // [070] segura (ovelhinha), palmas e dedo (AUDIT de ameaça)   // [066] AUDIT de "receber"
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
  _maos[k] = [-1, 1].map(sd => { const [u, v] = bracoPos({ armL: p.armL ?? 0.3, bendL: p.bendL ?? -0.3, armR: p.armR ?? 0.3, bendR: p.bendR ?? -0.3, ...(p.maoBoca ? { mb: p.maoBoca === true ? 1 : p.maoBoca, mbq: p.queixo || 0 } : {}) }, sd).mao; return poseCartao(k, u, v); });   // [064] mãos no mundo (AUDIT: mão de outro no rosto)
}
// [064] posição do ombro, cotovelo e mão no cartão para um jogo de ângulos (a mesma geometria do toon2.js)
function bracoPos(p, side, desc = 0) { if (side > 0 && p.mb) { const k = Math.min(1, p.mb), d = 58 * Math.min(1, p.mbq || 0), a1 = p.armR, a2 = a1 + p.bendR, E0 = [386 + Math.sin(a1) * 120, 455 + Math.cos(a1) * 120], H0 = [E0[0] + Math.sin(a2) * 120, E0[1] + Math.cos(a2) * 120], L = (A, B, s) => [A[0] + (B[0] - A[0]) * s, A[1] + (B[1] - A[1]) * s], seg = (A, M, B) => k < 0.5 ? L(A, M, k / 0.5) : L(M, B, (k - 0.5) / 0.5), E = seg(E0, [428, 588], [446, 572 + d]), Hh = seg(H0, [352, 552], [326, 380 + d]); return { sh: [386, 455 + d * k + desc], cot: [E[0], E[1] + desc], mao: [Hh[0], Hh[1] + desc] }; }   // [127] a maoBoca DESENHADA (k = 1: o desenho da [035]; 0 < k < 1: a animação de toon2, do braço do ik pela frente do corpo até a boca)
  const sx = OMBRO[side], a1 = side > 0 ? p.armR : -p.armL, a2 = side > 0 ? a1 + p.bendR : a1 - p.bendL;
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
// [178 · regras 6/52] quem a frase CITA (inteiro, o rosto livre) — tempos do _timestamps.json da narração (partes/palavras.json)
const CITA = [
  [0.07, 0.48, ['ezequiel']],   // "ezequiel (tá na dele)"
  [3.84, 4.08, ['ezequiel']],   // "(vem sobre) ele"
  [5.20, 5.36, ['ezequiel']],   // "(leva) ele"
  [10.44, 10.48, ['ezequiel']],   // "(faz) ele (andar)"
  [13.49, 14.40, ['ezequiel']],   // "filho do homem"
  [16.52, 16.96, ['ezequiel']],   // "ezequiel (só manda)"
  [31.84, 32.24, ['ezequiel']],   // "ezequiel (fala exatamente isso)"
  [40.12, 40.24, ['ezequiel']],   // "ele (olha)"
  [52.40, 52.88, ['ezequiel']],   // "ezequiel (obedece)"
  [59.04, 60.64, ['cort1', 'pv2']],   // "(um) exército enorme" (a fileira da frente)
  [64.40, 65.44, ['cort1', 'pv2']],   // "a casa de israel"
  [69.56, 69.92, ['pv2', 'am2']],   // "(trazer) vocês"
  [72.72, 73.44, ['pv2']],   // "(em) vocês"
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
      if (!(m.userData.feixe && _feixe && _feixe.k === k && _feixe.ms.includes(m) && m.position.clone().sub(cards[k].m.position).dot(cam.getWorldDirection(new THREE.Vector3())) > 0.01) && ((Hp[0] - gx) / rx) ** 2 + ((Hp[1] - gy) / ry) ** 2 < 1) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); }   // [122] a exceção aprovada de 108: o feixe DELE (feixeDesce), atrás do cartão, é a luz que desce sobre ele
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
    else if (ergue && br.mao[0] - bl.mao[0] < 110 && !po.obede && !po.carta && !(po.patas && bl.mao[1] <= 560 && br.mao[1] <= 560)) _juntas[k] = br.mao[0] - bl.mao[0]; }   /* [115 · revisão 1 · 4] as duas mãos nas PATAS da ovelha nos ombros (po.patas) também não */   /* [086/091] as duas mãos nos cabos da CARTA enrolando não são 'palmas juntas' (como em 086) */   // [085, como em 078] as duas mãos em volta da manta do bebê não são "palmas juntas" (cruzar continua ERRO: ?teste=bebeX)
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
      const al = altObj([_pega.obj]), ak = (res.foco.find(q => q.k === k) || {}).alt; if (ak && !_pega.animal && al > 0.35 * ak) res.caixas.push(`${_pega.nome} grande demais (${(al / ak * 100).toFixed(0)}% da altura de ${k})`); }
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
// [142/146 · regras 15/99/111/160] TABELA DE LUMINÂNCIA: a PRAÇA de Jerusalém (de 107) e o CAMINHO fora da cidade (o mesmo dia, o mesmo céu, a mesma luz em todos os planos)
Object.assign(AMB, {
  rua: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.25, kc: '#fff0d4', ki: 1.0, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
});
// [127 · W13] KEYS_I com TODAS as palavras de 2+ letras da fala (sem buraco: a última também é chave, regra 187), do _timestamps.json da narração 179
const KEYS_I = [[0.071,0.481],[0.521,0.561],[0.641,0.801],[0.921,1.441],[1.681,1.841],[1.921,2.241],[2.481,2.641],[2.721,2.801],[2.881,3.121],[3.201,3.441],[3.548,3.761],[3.841,4.081],[4.361,4.721],[4.801,5.121],[5.201,5.361],[5.441,5.521],[5.561,5.601],[5.681,5.921],[6.121,6.561],[6.641,6.721],[6.881,7.361],[7.401,7.601],[7.681,8.241],[8.561,9.601],[9.681,9.841],[9.921,10.161],[10.241,10.401],[10.441,10.481],[10.561,10.761],[10.801,10.961],[11.001,11.201],[11.321,11.681],[11.841,12.241],[12.321,12.481],[12.601,13.441],[13.494,13.681],[13.721,13.761],[13.841,14.401],[14.561,14.721],[14.841,15.041],[15.081,15.281],[15.361,15.521],[15.561,16.401],[16.521,16.961],[17.041,17.121],[17.201,17.921],[17.974,18.241],[18.321,18.961],[19.041,19.121],[19.201,19.281],[19.321,20.081],[20.161,20.401],[20.481,21.121],[21.201,21.681],[21.761,21.841],[21.921,22.641],[22.761,23.041],[23.121,23.841],[23.961,24.241],[24.401,24.801],[24.881,24.961],[25.041,25.761],[25.801,25.841],[25.921,26.001],[26.041,26.161],[26.321,26.721],[26.801,26.881],[26.961,27.601],[27.628,27.681],[27.761,28.001],[28.041,28.641],[28.801,29.361],[29.441,30.001],[30.121,30.561],[30.641,30.801],[30.881,31.761],[31.841,32.241],[32.321,32.481],[32.641,33.441],[33.521,33.841],[34.321,34.481],[34.561,34.961],[35.081,35.281],[35.321,35.361],[35.441,36.001],[36.041,36.081],[36.161,37.041],[37.201,37.281],[37.361,37.681],[37.734,37.841],[37.881,37.921],[38.001,38.401],[38.481,38.801],[38.841,38.881],[38.961,39.041],[39.081,39.201],[39.241,40.001],[40.121,40.241],[40.321,40.641],[40.841,40.921],[40.961,41.121],[41.201,41.841],[41.921,42.481],[42.601,43.361],[43.521,43.681],[43.761,43.921],[44.001,44.241],[44.361,44.481],[44.561,44.921],[44.961,45.561],[45.841,46.001],[46.081,46.321],[46.401,46.721],[46.881,47.521],[47.601,48.081],[48.161,48.241],[48.321,49.201],[49.241,49.441],[49.521,49.601],[49.681,50.001],[50.081,50.481],[50.721,51.041],[51.121,51.361],[51.441,52.241],[52.401,52.881],[52.961,53.361],[53.401,53.441],[53.521,54.041],[54.374,54.801],[54.961,55.441],[55.521,55.761],[55.841,56.321],[56.361,56.641],[56.801,57.201],[57.361,57.921],[58.001,58.081],[58.201,58.561],[58.641,58.881],[58.921,58.961],[59.041,59.601],[59.721,60.641],[60.721,60.881],[60.961,61.281],[61.361,61.601],[61.761,62.161],[62.241,63.281],[63.388,63.601],[63.681,64.081],[64.161,64.241],[64.401,64.641],[64.721,64.801],[64.881,65.441],[65.481,65.521],[65.601,65.681],[65.734,66.001],[66.081,66.108],[66.321,66.561],[66.641,67.521],[67.561,67.601],[67.681,67.761],[67.841,68.081],[68.161,68.241],[68.321,69.121],[69.161,69.521],[69.561,69.921],[70.001,70.081],[70.201,70.401],[70.481,70.561],[70.601,70.801],[70.961,71.121],[71.561,71.681],[71.841,72.001],[72.161,72.561],[72.601,72.641],[72.721,73.441],[73.921,74.081],[74.161,74.321],[74.401,74.961],[75.041,75.121],[75.201,75.241],[75.481,76.001],[76.081,76.201],[76.241,77.041],[77.161,77.281],[77.321,77.441],[77.521,78.241],[78.321,78.561],[78.641,78.721],[78.801,79.681]];
const FALA_W = [[0.071,0.481,8],[0.521,0.561,2],[0.641,0.801,2],[0.921,1.441,4],[1.521,1.601,1],[1.681,1.841,2],[1.921,2.241,4],[2.401,2.441,1],[2.481,2.641,3],[2.721,2.801,2],[2.881,3.121,6],[3.201,3.441,3],[3.548,3.761,5],[3.841,4.081,3],[4.121,4.161,1],[4.201,4.241,1],[4.361,4.721,8],[4.801,5.121,4],[5.201,5.361,3],[5.441,5.521,3],[5.561,5.601,2],[5.681,5.921,4],[6.121,6.561,6],[6.641,6.721,2],[6.881,7.361,5],[7.401,7.601,4],[7.681,8.241,9],[8.321,8.401,1],[8.561,9.601,10],[9.681,9.841,2],[9.921,10.161,4],[10.241,10.401,3],[10.441,10.481,3],[10.561,10.761,5],[10.801,10.961,2],[11.001,11.201,4],[11.321,11.681,7],[11.721,11.761,1],[11.841,12.241,8],[12.321,12.481,3],[12.601,13.441,6],[13.494,13.681,5],[13.721,13.761,2],[13.841,14.401,5],[14.561,14.721,5],[14.841,15.041,5],[15.081,15.281,2],[15.361,15.521,3],[15.561,16.401,5],[16.441,16.481,1],[16.521,16.961,8],[17.041,17.121,2],[17.201,17.921,5],[17.974,18.241,6],[18.321,18.961,4],[19.041,19.121,2],[19.201,19.281,3],[19.321,20.081,4],[20.161,20.401,5],[20.481,21.121,4],[21.201,21.681,9],[21.761,21.841,3],[21.921,22.641,4],[22.761,23.041,5],[23.121,23.841,5],[23.961,24.241,5],[24.281,24.321,1],[24.401,24.801,7],[24.881,24.961,2],[25.041,25.761,6],[25.801,25.841,2],[25.921,26.001,3],[26.041,26.161,3],[26.321,26.721,8],[26.801,26.881,2],[26.961,27.601,5],[27.628,27.681,3],[27.761,28.001,3],[28.041,28.641,5],[28.801,29.361,5],[29.441,30.001,4],[30.041,30.081,1],[30.121,30.561,5],[30.641,30.801,3],[30.881,31.761,5],[31.841,32.241,8],[32.321,32.481,4],[32.641,33.441,10],[33.521,33.841,4],[34.001,34.241,1],[34.321,34.481,2],[34.561,34.961,4],[35.081,35.281,6],[35.321,35.361,2],[35.441,36.001,7],[36.041,36.081,2],[36.161,37.041,6],[37.081,37.121,1],[37.201,37.281,2],[37.361,37.681,5],[37.734,37.841,3],[37.881,37.921,2],[38.001,38.401,8],[38.481,38.801,4],[38.841,38.881,2],[38.961,39.041,2],[39.081,39.201,3],[39.241,40.001,5],[40.121,40.241,3],[40.321,40.641,4],[40.721,40.801,1],[40.841,40.921,2],[40.961,41.121,3],[41.201,41.841,6],[41.921,42.481,5],[42.601,43.361,4],[43.521,43.681,3],[43.761,43.921,2],[44.001,44.241,4],[44.361,44.481,3],[44.561,44.921,6],[44.961,45.561,5],[45.841,46.001,2],[46.081,46.321,4],[46.401,46.721,4],[46.761,46.801,1],[46.881,47.521,5],[47.601,48.081,9],[48.161,48.241,3],[48.321,49.201,8],[49.241,49.441,3],[49.521,49.601,3],[49.681,50.001,6],[50.081,50.481,6],[50.521,50.561,1],[50.721,51.041,5],[51.121,51.361,6],[51.441,52.241,6],[52.321,52.361,1],[52.401,52.881,8],[52.961,53.361,7],[53.401,53.441,2],[53.521,54.041,4],[54.374,54.801,6],[54.841,54.881,1],[54.961,55.441,8],[55.521,55.761,5],[55.841,56.321,5],[56.361,56.641,4],[56.801,57.201,5],[57.241,57.281,1],[57.361,57.921,8],[58.001,58.081,2],[58.201,58.561,2],[58.641,58.881,7],[58.921,58.961,2],[59.041,59.601,8],[59.721,60.641,6],[60.721,60.881,2],[60.961,61.281,4],[61.361,61.601,5],[61.641,61.681,1],[61.761,62.161,6],[62.241,63.281,10],[63.388,63.601,5],[63.681,64.081,5],[64.161,64.241,3],[64.294,64.348,1],[64.401,64.641,4],[64.721,64.801,2],[64.881,65.441,6],[65.481,65.521,3],[65.601,65.681,2],[65.734,66.001,7],[66.081,66.108,3],[66.134,66.161,1],[66.321,66.561,9],[66.641,67.521,6],[67.561,67.601,2],[67.681,67.761,3],[67.841,68.081,5],[68.161,68.241,2],[68.321,69.121,10],[69.161,69.521,6],[69.561,69.921,5],[70.001,70.081,2],[70.201,70.401,5],[70.481,70.561,3],[70.601,70.801,3],[70.961,71.121,5],[71.361,71.521,1],[71.561,71.681,3],[71.841,72.001,3],[72.161,72.561,8],[72.601,72.641,2],[72.721,73.441,5],[73.681,73.721,0],[73.761,73.841,1],[73.921,74.081,4],[74.161,74.321,6],[74.401,74.961,8],[75.041,75.121,2],[75.201,75.241,3],[75.281,75.441,1],[75.481,76.001,3],[76.081,76.201,2],[76.241,77.041,5],[77.161,77.281,3],[77.321,77.441,2],[77.521,78.241,8],[78.321,78.561,5],[78.641,78.721,2],[78.801,79.681,8]];
// instantes de AÇÃO (a luz desce, chega, o vento leva, a poeira, anda, para, vira, olha os ossos, as palmas, acena, as ondas, o sopro, o sorriso, a palma,
//   o barulho, o tremor, os ossos pulam, olha, nervos, carne, pele, acena, os ventos, sopra, fala, entra, vivem, levantam, de pé, viram gente, abaixa o rosto,
//   balança a cabeça, a pedra rola, a porta abre, saem, a luz atrás, ergue, o broto)
const KEYS = KEYS_I.map(x => x[0]), ACOES = ACOES178;
const CORTES = CORTES178;
const inicioPlano = t => CORTES.some(c => t >= c && t - c < 0.2);
const pertoChave = t => KEYS_I.some(([s, e]) => t >= s - 0.3 && t <= e + 0.3) || ACOES.some(k => Math.abs(t - k) <= 0.3) || inicioPlano(t);
const DIR = { leva: 1, anda: 1, volta: 1 };   // [178 · regra 104] o vento LEVA Ezequiel para a DIREITA (03), ele ANDA para a direita no vale (06) e a casa de Israel VOLTA para a terra pela direita (29)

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
// ═════════ [115] posições, poses e efeitos (a rua em RX, a mesa em RM, o pasto da parábola em PX) ═════════
const JR = [RX + 0.6, 0.05];                                   // JESUS na rua
const PUB = { pub1: [RX - 0.2, 0.4], pub2: [RX - 1.0, 0.3], mul1: [RX - 1.8, 0.2] };   // os PUBLICANOS e a "gente julgada", diante dele (à esquerda)
let COCH = { far1: [RX + 3.3, -0.6], far2: [RX + 4.19, -0.98] }, C03 = [25, 5.9, 0.9];   // [revisão 1 · 9] o cochicho: os dois bem juntos
const FAR = { far1: [RX + 3.1, -0.55], far2: [RX + 3.95, -0.75], far3: [RX + 4.8, -0.6] };   // os FARISEUS e ESCRIBAS, de lado (à direita), olhando de longe
const RM = RX + 7.0;                                            // a MESA (outro trecho da rua)
const MESA_P = { jesus: [MESA_R.x, MESA_R.z - 0.75], pub1: [MESA_R.x - 0.82, MESA_R.z - 0.62], pub2: [MESA_R.x + 0.82, MESA_R.z - 0.62] };
// o PASTOR na parábola
const PR0 = [REB0.x + 0.9, REB0.z + 3.2];                      // no meio do pasto, diante do rebanho
const LED = V3(PEDRAS_C.x, 0, PEDRAS_C.z + 0.55), LED_H = 0.36;   // a LAJE baixa onde a ovelha perdida está (presa entre a pedra e o arbusto)
// [revisão 1 · 1–3] o pastor fica NA FRENTE da laje (a 0,47 m, na direção da câmera do 13): a ovelha está ATRÁS do cartão desde o começo e nunca atravessa o plano dele
const OV_RY = Math.atan2(-Math.sin(19 * Math.PI / 180), Math.cos(19 * Math.PI / 180));   // a ovelha de PERFIL para a câmera do 13 (yaw −19°), a cabeça para a direita
// [revisão 2 · 3] e um pouco à ESQUERDA dela na câmera do 13 (0,62 m): a ovelha fica AO LADO dele, à direita, à vista inteira (o PEGAR se lê: a mão encosta nela e ela sobe)
const PP = [LED.x - 0.47 * Math.sin(19 * Math.PI / 180) - 0.62 * Math.cos(19 * Math.PI / 180), LED.z + 0.47 * Math.cos(19 * Math.PI / 180) - 0.62 * Math.sin(19 * Math.PI / 180)];
const CASA_PP = [PX + 16.0, -0.47];         // diante da parede de casa (a porta mais à direita, fora do quadro)
const VIZ = { viz1: [PORTA_V[0] + 0.1, PORTA_V[1] + 0.9], viz2: [PORTA_V[0] + 0.95, PORTA_V[1] + 1.05], viz3: [PORTA_V[0] - 0.85, PORTA_V[1] + 1.2] };
const OV_S = 0.85;                                               // a escala da ovelha perdida em TODOS os planos (regra 157: o rebanho tem REB_S 0,62: 5%)
// [revisão 1 · 4] NOS OMBROS: o corpo ATRÁS do cartão, deslocado 40 para a direita, na altura dos ombros (v 470); a cabeça um pouco baixa e virada para a câmera
//   (o rosto legível, a ≥ 2% da cabeça do pastor); as pernas penduradas para BAIXO dos dois lados, fora do manto, com as mãos desenhadas POR CIMA
let OMB_Z = 0.42, OMB_V = 470, OMB_DU = 98, OMB_CAB = 0.5, OMB_VIRA = -0.6;
// a OVELHA NOS OMBROS de k: devolve os pontos onde as mãos seguram (o meio das pernas da frente F e de trás Tr)
function ovelhaOmbros(k, t) { const C = atras(poseCartao(k, 300 + OMB_DU, OMB_V), OMB_Z), Rr = camR(), ry = Math.atan2(-Rr.z, Rr.x);
  bicho(OVELHA_P, C.x, C.z, ry, t, { s: OV_S, y: C.y - 0.56 * OV_S, carrega: 1, cab: OMB_CAB, vira: OMB_VIRA, semPernas: true }); }
// as PATAS na frente do peito (uv do cartão): [o topo, atrás do ombro] → [a ponta]; o par da FRENTE sai do ombro direito e a mão ESQUERDA segura a ponta dele, o de TRÁS
//   sai do ombro esquerdo e a DIREITA o segura (cruzam em X no meio do peito, ≥ 100 px abaixo da barba); as mãos ficam do seu lado da linha do meio (regras 77/85)
const PATA_UV = { f: [[430, 494]], t: [[170, 494]] }, MAO_UV = { e: [284, 520], d: [316, 520] };   // [revisão 2 · 2] o topo de cada par (atrás do ombro) e as mãos no PEITO, v 515 (regra 133: 490–520)   // [revisão 1] as mãos JUNTAS na frente do peito, uma sobre a outra, segurando as patas cruzadas; os cotovelos baixos, junto do corpo (regras 82/197)
const MAOS_PATAS = { ...SOLTO_O, ...ikRamo(-1, ...MAO_UV.e, -1), ...ikRamo(1, ...MAO_UV.d, 1) };   // os cotovelos BAIXOS, junto do corpo (os mesmos ramos do 13)
// põe as patas e as mãos desenhadas por cima (DEPOIS do P_: o cartão já no lugar e com a luz do quadro). kp 0 = penduradas atrás do ombro, 1 = cruzadas na frente
// as MÃOS desenhadas por cima das patas: um disco da pele do cartão (×luz do quadro) com o contorno de tinta, no lugar exato da mão desenhada, logo à frente delas
function maosPorCima(k) { const c = cards[k], po = _pose[k];
  for (const [i, sd] of [[0, -1], [1, 1]]) { const [u, v] = bracoPos(po.arms, sd).mao, m = MAO3[i], e = 0.002 * c.m.scale.x; m.g.visible = true;
    m.g.position.copy(frente(poseCartao(k, u, v), 0.06)); m.g.renderOrder = 20; m.g.quaternion.copy(c.m.quaternion); m.tinta.scale.setScalar(23.5 * e); m.pele.scale.setScalar(14.5 * e);
    m.pele.material.color.set(ELENCO[k].pele).multiply(c.m.material.color); m.tinta.material.color.set(INK).multiply(c.m.material.color); m.g.updateMatrixWorld(true); } }
// [revisão 2 · 1] as patas na frente do peito (14–17), cada par na mão do seu lado (pataFinal); kp fica só por compatibilidade
function posPatas(k, kp = 1) { const po = _pose[k]; PATAS.visible = true;
  for (let i = 0; i < 4; i++) { const [uh, vh] = bracoPos(po.arms, i < 2 ? 1 : -1).mao; pataPoe(PATA[i], ...pataFinal(k, i, uh, vh)); }
  PATAS.updateMatrixWorld(true); po.patas = true; maosPorCima(k); _carrega = { k, patas: true }; }
// [revisão 2 · 1] no 13: as patas onde o pegaOvelha as pôs (penduradas = as pernas da ovelha; no kB, indo para as mãos); as mãos por cima só quando as patas vêm à frente
function posPatas13(k) { if (!_pernasP) return; const po = _pose[k]; PATAS.visible = true; _pernasP.P4.forEach(([A, B], i) => pataPoe(PATA[i], A, B)); PATAS.updateMatrixWorld(true);
  if (_kpPega > 0) { po.patas = true; maosPorCima(k); if (_kpPega >= 0.85) _carrega = { k, patas: true }; } }   // [revisão 2] O2 (as mãos nas patas desenhadas) quando elas chegam; antes vale P2 (na ovelha desenhada)
const SEED115 = { pastor: 7, far1: 11, far2: 17, far3: 5, pub1: 31, pub2: 37, mul1: 41, viz1: 43, viz2: 47, viz3: 53 };
Object.assign(SEED, SEED115);
// estado das regras próprias [115] (zerado a cada quadro no render)
let _parabola = false, _carrega = null, _semBronca = null, _cochicha = null, _semGraca = null, _arrepende = null, _festa = null, _ovProt = null, _pegaOv = null;
const CAJ = { ...SOLTO_O, ...ikFora(-1, 95, 640) };   // o pastor com o CAJADO na esquerda, longe do rosto (regra 132: de 092)
// [revisão 1 · 10] onde o cajado LARGADO fica no chão (o pé junto do pé esquerdo do pastor; deitado para trás e um pouco para a esquerda na câmera do 13)
const CAJ_PE = V3(PP[0] - 0.40 * Math.cos(26.5 * Math.PI / 180), 0.02, PP[1] + 0.40 * Math.sin(26.5 * Math.PI / 180)), CAJ_DIR = V3(-0.079, 0, -0.997).normalize(), CAJ_L = 1.37;
// o cajado desenhado no cartão k (o toon2 'p.cajado': de v 965 até 360 acima da mão esquerda) em pontas 3D [pé, topo]
function cajadoDoCartao(k) { const hl = bracoPos(_pose[k].arms, -1).mao; return [doCartao(k, hl[0] + 4, 965), doCartao(k, hl[0] - 4, hl[1] - 360)]; }
// LARGA o cajado: em t0 o desenhado some e o 3D aparece no MESMO lugar; cai (aceleração: ease-in) até o chão em t1 (pé e direção deslizam até CAJ_PE/CAJ_DIR)
function largaCajado(k, t, t0, t1) { if (t < t0) return; const [A0, B0] = cajadoDoCartao(k), f = clamp((t - t0) / (t1 - t0)), q = f * f, d0 = B0.clone().sub(A0).normalize();
  const A = A0.clone().lerp(CAJ_PE, q), d = d0.clone().lerp(CAJ_DIR, q).normalize(); cajado3(A, A.clone().addScaledVector(d, CAJ_L).setY(Math.max(0.02, A.y + d.y * CAJ_L))); }
const cajadoNoChao = () => cajado3(CAJ_PE, CAJ_PE.clone().addScaledVector(CAJ_DIR, CAJ_L));
// o cartão de k já no lugar DESTE quadro (antes do P_), para medir onde a ovelha fica e onde as mãos vão (nada do quadro anterior: regra 198)
function preCartao(k, x, z, pr = {}) { poe(k, x, z); _pose[k] = { aj: 0, sd: 0, lean: pr.lean || 0, bob: pr.bob || 0 }; }
// a ovelha nos OMBROS de k (em x, z, com a pose pr): devolve os braços com as mãos nas pernas dela
function ombros(k, x, z, pr, t) { preCartao(k, x, z, pr); ovelhaOmbros(k, t); _ovProt = 'ombros'; _kpPega = 1; return MAOS_PATAS; }
let _kpPega = 0;   // o quanto as patas já cruzaram na frente do peito NESTE quadro (posto por ombros/pegaOvelha, lido pelo posPatas do mesmo quadro)
// [revisão 1 · 1–3] PEGAR a ovelha (plano 13): ela está na laje ATRÁS do pastor, de perfil, com a anca saindo à esquerda do manto e o peito/cabeça à direita.
//   As mãos vão às duas PONTAS dela (29,80–29,95: a lã que aparece fora do manto, a mão desenhada por cima), ela SOBE atrás dele até os ombros (30,0–30,75), sem
//   nunca passar para a frente do cartão (nada sobre o rosto ou a barba), as pernas penduram (30,3–30,75) e as mãos levam as patas para a frente do peito (30,75–31,15)
const OV_LAJE = () => V3(LED.x, LED_H + 0.56 * OV_S, LED.z);
// [revisão 2 · 3] onde as mãos pegam a lã (locais): a DIREITA embaixo da barriga, do lado do peito (encosta em "pega", 30,00); a ESQUERDA na anca, quando ela chega ao ombro
const R_PT = V3(-0.05, 0.40, 0), A_PT = V3(-0.42, 0.46, 0);
// [revisão 2 · 1] as PERNAS da ovelha perdida no 13 são as PATAS desde o 1º quadro, cada uma no lugar EXATO da perna da ovelha() (o mesmo pivô e a mesma ponta): nenhuma troca
//   de forma ou cor; depois cada par gira, contínuo, até a mão do seu lado. PATA 0,1 = as da frente (pernas 2,3, ombro direito); 2,3 = as de trás (pernas 0,1, ombro esquerdo)
const PATA_DE = [2, 3, 0, 1], perna3 = i => { const p = OVELHA_P.pernas[PATA_DE[i]]; return [p.localToWorld(V3(0, 0, 0)), p.localToWorld(V3(0, -0.37, 0))]; };
// a pata i na frente do peito com a mão (uh, vh) do seu lado: o topo atrás do ombro, o casco passando 22 px da mão; o par lado a lado em PROFUNDIDADE (± 0,03 m: na tela
//   lê como UMA perna, como a ovelha de perfil; lado a lado na tela virava uma tábua)
function pataFinal(k, i, uh, vh) { const [ua, va] = PATA_UV[i < 2 ? 'f' : 't'][0], dz = i % 2 ? 0.03 : -0.03, pt = (u, v, d) => d >= 0 ? frente(poseCartao(k, u, v), d) : atras(poseCartao(k, u, v), -d);
  const du = uh - ua, dv = vh + 8 - va, L = Math.hypot(du, dv) || 1, x = 22 / L; return [pt(ua, va, -0.06 + dz), pt(uh + du * x, vh + 8 + dv * x, 0.035 + dz)]; }
let _pernasP = null;   // [[A, B] × 4] do quadro (posto pelo pegaOvelha, usado pelo posPatas13 DEPOIS do P_), e se as mãos já seguram as pernas
// [revisão 2 · 4] a mão num ARCO em volta do ombro (raio r0 → r1, ângulo a0 → a1): o braço fica ESTICADO (r ≥ 240) no meio do caminho, nunca dobrado com o cotovelo
//   para fora na altura do quadril; o ângulo só começa a girar depois que o braço estica (lag)
function arcoOmbro(sd, A, B, f, lag = 0) { const sx = OMBRO[sd], pa = [Math.hypot(A[0] - sx, A[1] - 455), Math.atan2(A[0] - sx, A[1] - 455)], pb = [Math.hypot(B[0] - sx, B[1] - 455), Math.atan2(B[0] - sx, B[1] - 455)];
  const g = lag > 0 ? (f < lag ? sm(f / lag) : 1) : 0, r = lag > 0 ? (f < lag ? lerp(pa[0], 241, g) : lerp(241, pb[0], (f - lag) / (1 - lag))) : lerp(pa[0], pb[0], f) + 5 * Math.sin(Math.PI * f);
  const a = lerp(pa[1], pb[1], lag > 0 ? sm(clamp((f - lag * 0.6) / (1 - lag * 0.6))) : f); return [sx + r * Math.sin(a), 455 + r * Math.cos(a)]; }
const T_OMB = 30.64, T_PEITO = 30.98;   // [r3 · 2] a mão direita solta a barriga quando ela já descansa nos ombros (≤ 3 cm: 30,63) e chega à pata do peito antes do kB passar da metade (31,0)
function pegaOvelha(k, x, z, pr, t) { preCartao(k, x, z, pr); const Rr = camR(), ryP = Math.atan2(-Rr.z, Rr.x);
  const C0 = OV_LAJE(), C3 = atras(poseCartao(k, 300 + OMB_DU, OMB_V), OMB_Z);
  // [revisão 2 · 1–4] a mão direita ESTICA até a barriga dela (ki) e ENCOSTA em "pega" (30,00), à vista; ela SOBE ao lado dele até os ombros (k1) com a mão embaixo da
  //   barriga (o cotovelo BAIXO); em 30,40 ela segue no embalo até os ombros e o braço pende por fora e sobe rente à barriga até o peito; a esquerda também (kL, a concha
  //   do motor, em tempos diferentes: as mãos nunca se encontram abaixo do cinto); as pernas penduram (kc) e, em "coloca", cada par vem PELO LADO, por cima do cinto, até a mão do seu lado (kB)
  const ki = clamp((t - 29.80) / 0.20), k1 = ease(t, 30.05, 30.72), kc = ease(t, 30.20, 30.62), kL = clamp((t - 30.42) / 0.28), kB = ease(t, 30.86, 31.15);
  const C = C0.clone().lerp(C3, k1); C.addScaledVector(atras(V3(0, 0, 0), 1), 0.08 * Math.sin(Math.PI * k1));   // um arco para TRÁS no meio da subida (longe do cartão)
  bicho(OVELHA_P, C.x, C.z, lerp(OV_RY, ryP, k1), t, { s: OV_S, y: k1 > 0 ? C.y - 0.56 * OV_S : LED_H, carrega: kc, cab: OMB_CAB * kc, vira: OMB_VIRA * kc, semPernas: true });
  OVELHA_P.G.updateMatrixWorld(true);
  const gB = OVELHA_P.G.localToWorld(R_PT.clone()), b = uvVis(k, gB), L0 = [0, 1, 2, 3].map(perna3);
  // as pernas: penduradas (as da ovelha, o mesmo objeto desde o 1º quadro) até o kB; no kB cada uma gira, contínua, até a mão do seu lado (pataFinal)
  const F = [0, 1, 2, 3].map(i => pataFinal(k, i, ...(i < 2 ? MAO_UV.d : MAO_UV.e))), P4 = L0.map(([A, B], i) => kB > 0 ? [A.clone().lerp(F[i][0], kB), B.clone().lerp(F[i][1], kB)] : [A, B]);
  // a DIREITA
  let R; const m1 = [421, 690];
  if (t < 30.0) { const h = arcoOmbro(1, m1, b, sm(ki)); R = ikRamo(1, h[0], h[1], ki < 0.5 ? 1 : -1); }
  // [r3 · 2] a mão direita FICA na barriga dela (b) até ela DESCANSAR nos ombros (T_OMB: o corpo a < 3 cm do lugar); só então vem, curta, pela frente do peito até a pata
  else if (t < T_OMB) R = ikRamo(1, b[0], b[1], -1);
  else if (t < T_OMB + 0.10) R = angCaminho({ ...SOLTO_O, ...ikRamo(1, b[0], b[1], -1) }, SOLTO_O, (t - T_OMB) / 0.10);   // ela já descansa: a mão solta e o braço pende por FORA
  else R = conchaDe(SOLTO_O, (t - T_OMB - 0.10) / (T_PEITO - T_OMB - 0.10), MAOS_PATAS);   // e sobe rente à barriga até o peito (a concha do motor; nunca passa pela barba)
  // a ESQUERDA: solta até 30,40; sobe rente à barriga até o peito (a concha do motor: o cotovelo colado ao corpo)
  const Lc = conchaDe(SOLTO_O, kL, MAOS_PATAS), arms = { ...SOLTO_O, armL: Lc.armL, bendL: Lc.bendL, armR: R.armR, bendR: R.bendR };
  const toca = t >= 30.0 - 1e-6 && t < T_OMB, naMao = t >= 30.04 && t < T_OMB;
  // [revisão 2 · a] a PEGADA medida no DESENHO da ovelha (a lã da barriga, gB), nunca na mão; depois de 30,40 valem P2 (as mãos na ovelha desenhada) e O2 (nas patas)
  _pega = { nome: 'ovelha', naMao, tocando: toca, mao: poseCartao(k, ...bracoPos(arms, 1).mao), grip: gB.clone(), obj: OVELHA_P.G, dono: k, lado: 1, animal: true };
  _ovProt = 'pega'; if (t >= 30.0 - 1e-6) _pegaOv = { k, esq: kB >= 0.5, dir: t < T_OMB || kB >= 0.5 }; _kpPega = kB; _pernasP = { P4 };
  return arms; }
// o PÃO na mão (de 047/066: um pão redondo pequeno desenhado na mão, por baixo dos dedos), à altura do peito, cada um do seu lado
const PAO_JR = { ...SOLTO_O, ...ikBaixo(1, 420, 560), paoMao: 'd' };
const PARAB_E = { ...SOLTO_O, ...ikBaixo(-1, 165, 568), concha: 'e' };   // [revisão 1 · 7] a palma ESQUERDA aberta (a direita segura o pão mordido)
const PAO_DR = { ...SOLTO_O, ...ikBaixo(-1, 180, 560), paoMao: 'e' };
const PAO_ER = { ...SOLTO_O, ...ikBaixo(1, 420, 560), paoMao: 'd' };
// os VIZINHOS na festa (17): em volta dele, à direita, sem cabeça sobre cabeça
const CASA_P16 = [PORTA_P[0] - 0.8, CASA_PP[1]];   // onde ele PARA diante de casa (o fim do 15a), a porta à DIREITA dele, longe da cabeça (regra 109)
const VIZ_F = { viz1: [PORTA_P[0] + 3.40, CASA_PP[1] + 0.3], viz2: [PORTA_P[0] + 2.60, CASA_PP[1] + 0.4] }, CASA_P17 = [PORTA_P[0] + 4.17, CASA_PP[1] + 1.9];   // [revisão 2] ele um pouco À FRENTE deles (maior: as mãos no peito longe da barba)   // [revisão 2] ele um pouco À FRENTE deles (maior: as mãos no peito longe da barba)   // [revisão 1] no 17: na parede, à direita da porta (as cabeças longe do batente e da quina); os vizinhos à esquerda dele
const VIZ_G = { viz1: [PORTA_P[0] - 3.275, -4.3], viz2: [PORTA_P[0] - 2.425, -4.35], viz3: [PORTA_P[0] - 1.575, -4.25] };   // [revisão 2 · 6] entre a porta deles e a do pastor (as duas fora do quadro)   // [revisão 1 · 5] no 15b: os TRÊS vizinhos na porta deles
const VIZ_15 = { viz1: [CASA_PP[0] + 0.75, CASA_PP[1] - 1.5], viz2: [CASA_PP[0] + 1.5, CASA_PP[1] - 1.6] };
// ═════════ [122] posições, poses e efeitos (o salão do palácio em SL = −1400; a rua de Jerusalém de 110/115 em RX) ═════════
// o FUNDO do salão (x relativo a SL): a cortina C1 (−7,0) é o fundo da luz na cena da porta; a porta (−4,6); a cortina C2 (−1,2) é o fundo da luz que FALA com Sobna;
//   C3 (+3,5) atrás do trono; o pilar da ESTACA (+6,05); C4 (+7,8) é o fundo da luz que CHAMA Eliacim
const SO = [SL - 2.95, -2.2];                 // SOBNA ao lado da mesa (a mesa à direita dele)
const LUZ_S = V3(SL - 0.95, 1.06, -3.75);    // a LUZ do Senhor diante da cortina C2 (a presença que FALA): o mesmo lugar em todos os planos da cena (regra 61)
const EM = [SL - 2.95, -2.2];   // [122 · revisão 1] o MESMO lugar de Sobna, atrás da ponta esquerda da bancada   // [122] ELIACIM no MESMO lugar de Sobna, atrás da bancada (toma o lugar dele)                // ELIACIM diante da mesa (o manto à esquerda dele, a chave à direita)
const SO8 = [SL - 3.85, -2.9];              // Sobna afastado, à esquerda, cabisbaixo, enquanto Eliacim veste o manto
const EC = [SL + 7.35, -2.85], HC = [SL + 8.75, -2.45];   // ELIACIM e o pai HILQUIAS diante da cortina C4 (o chamado)
const EP = [FECHADURA.x - 0.85, -3.88];   // [122 · revisão 1] à ESQUERDA da porta, fora do giro da folha; a chave na fechadura do montante          // ELIACIM junto da porta (a folha da DIREITA abre para o pátio; a mão ESQUERDA na argola; a chave no ombro direito)
const CORT = { cort1: [SL + 0.2, -0.55], cort2: [SL + 0.95, -0.35] };   // os dois CORTESÃOS, no meio do salão (longe da mesa e da porta)
const EE = [ESTACA_P.x - 0.62, -3.15];   // [122 · revisão 1] junto da estaca (ela à direita dele, na altura do quadril)        // ELIACIM junto do pilar da estaca (ela à direita dele, acima da cabeça)
const FAM = { esposa: [TRONO.x + 1.15, -1.7], hilquias: [TRONO.x + 1.95, -2.05] };   // [122 · revisão 2] a esposa e o pai, à direita do trono
const T16 = { al: 0.92, z: -2.2, y0: 4, d0: 8.6, y1: 6, d1: 8.4 };   // Eliacim à direita (a chave no ombro para fora, longe da família)   // duas fileiras: o pai atrás, entre o filho e a nora   // [122 · revisão 1] o trono de perfil à esquerda, livre; Eliacim e a família à direita   // a FAMÍLIA junto do trono (ninguém senta)   // a FAMÍLIA à esquerda do trono, Eliacim à direita
const SF = [SL - 0.45, -1.1], EF = [SL + 0.8, -1.5];   // [122 · revisão 2] Eliacim 0,2 m mais para dentro   // o FIM: Sobna e Eliacim no meio do salão
const POVO_S = { cort1: [SL - 0.84, 0.3], pv1: [SL - 0.05, 0.16], cort2: [SL + 0.74, 0.3], eliacim: [SL + 1.53, 0.3] };   // [122 · revisão 2] mais juntos: a chave de Eliacim a ≥ 5% da borda   // [122 · revisão 1] Eliacim no quadro, à direita   // desencontrados em profundidade (regra 35)   // o POVO no salão (o fim)
const PJ = { pv1: [RX - 0.75, 0.45], pv2: [RX - 1.72, -0.05], pv3: [RX - 2.35, 0.55], pv4: [RX - 2.95, 0.3] }, EJ = [RX + 0.35, -0.35];   // desencontrados (regra 35)   // a RUA de Jerusalém
const SEED122 = { sobna: 5, eliacim: 9, hilquias: 15, esposa: 21, filho: 27, cort1: 33, cort2: 39, pv1: 45, pv2: 51, pv3: 57, pv4: 63 };
Object.assign(SEED, SEED122);
// ——— a LUZ do Senhor (de 108-romanos8-35, aprovada: o FEIXE que desce de FORA do quadro, peças alongadas do pool 'p' somadas — 4 largas de 1,05 × 3,2 e a do meio de 0,5 × 4,4 —,
//     mais largo que os ombros, a ponta desce em kd: 4,5 m → 0; a POÇA só pousa quando ele chega). [122] feixeEm: o mesmo feixe num PONTO (sem dono: a presença que FALA,
//     de onde vem a voz) com mais peças iguais em cima até FORA do alto do quadro (regra 103: nunca termina no ar); feixeDesce: atrás do cartão de quem a recebe ———
let _feixe = null; const FEIXE_ALTO = 4.5, FEIXE_LARG = 1.5, FEIXE_O = 1.5;   // [122] dentro do salão (sem céu) o feixe sobre a cortina roxa: 0,78 dá ganho ≥ 40 sem estourar
function feixeEm(P, o, kd, k = null, LG = FEIXE_LARG) { if (o <= 0.01) return; const U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), dz = (1 - kd) * FEIXE_ALTO, ms = [];
  let n = 4; { let lo = P.y, hi = P.y + 60; for (let it = 0; it < 30; it++) { const md = (lo + hi) / 2; if (proj(P.x, md, P.z)[1] > 1) hi = md; else lo = md; } n = Math.max(4, Math.min(16, Math.ceil((lo + 0.4 - P.y - 0.45 - dz) / 0.85) + 1)); }
  for (let i = 0; i < n; i++) { const Q = P.clone().addScaledVector(U0, 0.45 + i * 0.85 + dz), m = glowT('p', Q.x, Q.y, Q.z, 1.05 * LG, 0.28 * o, 3.2); if (m) { m.userData.feixe = 'largo'; ms.push(m); } }
  const M = P.clone().addScaledVector(U0, 1.9 + dz), m = glowT('p', M.x, M.y, M.z, 0.5 * LG, 0.3 * o, 4.4); if (m) { m.userData.feixe = 'meio'; ms.push(m); }
  _feixe = { k, ms, P, U0, kd, o, ponta: P.y + (0.45 + dz) * U0.y - 1.0 }; }
const feixeDesce = (k, o, kd, LG = FEIXE_LARG) => feixeEm(atras(poseCartao(k, 300, 470), 0.2), o, kd, k, LG);
// a presença no chão em (x, z) do salão: o centro da peça mais baixa à altura do peito (1,06 m) e a POÇA no chão quando ele chega (kp)
function feixeChao(P, o, kd, kp) { feixeEm(P, o, kd); POCA_H.position.set(P.x, 0.045, P.z + 0.1); POCA_H.scale.set(1.15, 0.75, 1); POCA_H.visible = kp > 0.01; POCA_H.material.opacity = 0.75 * kp * o; }
// a luz que FALA com Sobna (o mesmo lugar do 03 ao 09); kd = a descida (só no 03), kp = a poça
const luzS = (o = FEIXE_O, kd = 1, kp = 1) => feixeChao(LUZ_S, o, kd, kp);
// as FAÍSCAS da luz que crava a estaca (regra 50: a origem da luz e o alvo no MESMO quadro; as faíscas contrastantes chegam ao alvo ANTES da mudança): saem do feixe
//   (à direita, diante da cortina C4) em ARCO e chegam à cabeça da estaca em k = 1; espaçamento e tamanho irregulares (regra 35: nada de fila reta)
let _faiscas = [];
let _faiscaArgs = null;
function faiscas(A, Bp, k, o, t, h = 0.35, esp = 0) { _faiscas = []; _faiscaArgs = [A, Bp, k, h, esp]; if (o <= 0.01 || k <= 0.001) return; for (const f of posFaiscas(A, Bp, k, h, esp)) {
    const m = glowT('q', f.P.x, f.P.y, f.P.z, 0.09 * (0.7 + 0.6 * rnd(f.i * 9.1)), f.a * o * (0.85 + 0.15 * Math.sin(t * 20 + f.i))); if (m) { _parts.push(['faisca', m]); _faiscas.push(m); } } }
// as posições das faíscas (na ordem em que saem). esp = 0: o arco de antes (08). [122 · revisão 2] esp > 0 (14): um ENXAME espalhado (para os lados e para cima/baixo,
//   cada uma no seu ritmo), que se fecha sobre o alvo; cada faísca que CHEGA some ali em 0,15 do caminho (nenhuma fica parada em fila depois)
let _faiscaEsp = 1;
function posFaiscas(A, Bp, k, h = 0.35, esp = 0) { const n = 9, Rr = camR(), out = [];
  for (let i = 0; i < n; i++) { const u0 = esp ? 1.8 * k - 0.055 * i - 0.04 * rnd(i * 3.3) : 1.2 * k - 0.07 * i - 0.03 * rnd(i * 3.3); if (u0 <= 0 || (esp && u0 >= 1.15)) continue;
    const u = Math.min(u0, 1), P = A.clone().lerp(Bp, u), j = Math.sin(Math.PI * u); let a = 1;
    if (esp) { const js = 0.3 + 0.8 * Math.sqrt(j) + (u0 > 1 ? 0.1 : 0);   // o enxame fica largo até perto do alvo; as que já chegaram faíscam EM VOLTA da cabeça e somem
      P.y += h * j + esp * _faiscaEsp * 0.28 * js * (rnd(i * 5.1) - 0.5); P.addScaledVector(Rr, esp * _faiscaEsp * 0.36 * js * (rnd(i * 7.7) - 0.5)); if (u0 > 1) a = 1 - (u0 - 1) / 0.15; }
    else { P.y += h * j + 0.06 * j * (rnd(i * 5.1) - 0.5); P.addScaledVector(Rr, 0.05 * j * (rnd(i * 7.7) - 0.5)); }   // [122] a primeira CHEGA à cabeça da estaca (u = 1, sem desvio)
    out.push({ P, i, a }); } return out; }
// ——— poses [122] ———
// SOBNA convencido: as mãos SOLTAS (a capa do cargo cobre os ombros até v 528: nada de mão no peito por baixo dela), o queixo erguido
// as mãos na CAPA (tirar): cada mão na ponta de cima da capa, do seu lado, na altura do ombro, o cotovelo para BAIXO (regra 3: nunca perto da cabeça)
const CAPA_TIRA = { ...ikBaixo(-1, 168, 470), ...ikBaixo(1, 432, 470) };
// as mãos com o pano ABERTO na frente do corpo (cada uma do seu lado, à altura do peito, abaixo da capa: regras 4/85)
const PANO_AB = { ...ikBaixo(-1, 150, 560), ...ikBaixo(1, 450, 560) };
// o pano DOBRADO junto do peito (as mãos mais perto, cotovelos colados ao corpo: regra 133)
const PANO_DOB = { ...ikBaixo(-1, 242, 548), ...ikBaixo(1, 358, 548) };
// receber: as palmas para cima à frente do peito (regra 32), cada uma do seu lado (regra 85)
const RECEBE = { ...ikRamo(-1, 236, 545, -1), ...ikRamo(1, 364, 545, 1), concha: true };
// a CHAVE na mão direita, em pé à frente do peito (a pega no punho em v 560): o anel embaixo, os dentes em cima, à direita do rosto e abaixo do queixo
// [122 · regras 82/197, simuladas] o manto: as mãos na gola (gesto do motor), seguram à altura do peito e pousam na bancada alta; a pergunta com as palmas abertas ao lado do quadril; a mão no peito mais baixa (longe da barba)
const G_CAPA = { ...ikBaixo(-1, 168, 512), ...ikBaixo(1, 432, 512) }, H_PANO = { ...ikBaixo(-1, 180, 530), ...ikBaixo(1, 420, 530) }, T_MESA = { ...ikBaixo(-1, 214, 486), ...ikBaixo(1, 386, 486) };
const PERG = { ...ikBaixo(-1, 90, 600), ...ikBaixo(1, 510, 600), concha: true };
const PEITO_B = { ...SOLTO_O, ...ikBaixo(-1, 298, 490) }, peitoB = k => gesto(PEITO_B, k);   // [122 · revisão 1] a palma DEITADA alta no peito (≥ 2/3 do cinto ao queixo, regra 183)
const CHAVE_PEITO = { ...SOLTO_O, ...ikBaixo(1, 470, 480) };   // [122 · regras 82/96/55] o punho ao lado do peito, o antebraço vindo de dentro (fora da caixa da chave, que fica em pé)
// a mão esquerda estendida, palma PARA CIMA, para quem está à esquerda (regra 58: "você", o "pai" que acolhe)
const PALMA_EC = { ...ikBaixo(-1, 96, 560), concha: 'e' };
// a mão direita estendida, palma PARA CIMA, para quem está à direita
const PALMA_DC = { ...ikBaixo(1, 504, 560), concha: 'd' };
// a mão no peito DEITADA (regra 183), cotovelo junto do corpo (de 105: PEITO_S); cabeça um pouco baixa
// a mão esquerda na argola da folha (alvo vindo da projeção da argola no cartão, ramo fixo do cotovelo para FORA e para baixo: regra 48)
function maoNaArgola(k, lado, sdMao) { const A = argola(lado), [u, v] = uvVis(k, A); return { ...ikBaixo(sdMao, u, v), _alvo: A }; }   // [122 · regras 4/132] o cotovelo para BAIXO (nunca braço em T)
// ——— a CHAVE no ombro: a pega na mão direita (à frente do peito, mais alta que no CHAVE_PEITO) e a haste deitada SOBRE o ombro direito, indo para TRÁS e para fora
//     (o palhetão atrás do ombro, longe do rosto: regra 132; nada atravessa o pescoço: regra 70) ———
const CHAVE_OMBRO_MAO = CHAVE_PEITO;   // [122 · revisão 1] a MESMA pose do 09/10 (o braço sai do ombro, o cotovelo baixo): só a chave deita na diagonal sobre o ombro
function chaveMaoPose(k, kOmbro = 0, dU = 165, dV = 165) { const po = _pose[k], [u, v] = bracoPos(po.arms, 1).mao, Hm = poseCartao(k, u, v), A = frente(Hm, 0.06);
  // em pé: a haste para CIMA (um pouco para fora); no ombro: a direção do punho até o ponto do ombro (430, 432) e um pouco para trás
  const up = poseCartao(k, u + 105, v - 150).sub(poseCartao(k, u, v)).normalize(), dO = poseCartao(k, u + dU, v - dV).sub(Hm).normalize().addScaledVector(atras(V3(0, 0, 0), 1), 0.5).normalize();   // no ombro: na diagonal, para fora e para trás (longe do rosto e da orelha: regra 132)
  return { A, d: up.clone().lerp(dO, sm(kOmbro)).normalize() }; }
// [122 · revisão 2] dU/dV: a inclinação da chave no ombro (165/165 = a diagonal; 70/200 = mais em pé, para não passar da borda nos planos abertos do fim)
function chaveNaMao(k, kOmbro = 0, dU = 165, dV = 165) { const { A, d } = chaveMaoPose(k, kOmbro, dU, dV); poeChave(A, d); _chaveDe = k; return A; }
// a chave da MESA para a MÃO (ks 0 → 1): a pega e a direção andam juntas (nenhum salto, regra 47)
const CHAVE_PEGA_MESA = () => CHAVE_SUP.clone(), CHAVE_DIR_MESA = CHAVE_DIR_SUP;   // [122 · revisão 1] a chave em pé no suporte
function chaveTroca(k, ks, uG = null) { const M = chaveMaoPose(k, 0), q = sm(ks), off = uG ? CHAVE_PEGA_MESA().sub(frente(poseCartao(k, ...uG), 0.06)) : V3(0, 0, 0); poeChave(M.A.clone().addScaledVector(off, 1 - q), CHAVE_DIR_MESA.clone().lerp(M.d, q).normalize()); _chaveDe = k; }   // gira direto da mesa para a inclinação da mão (35° para fora: nem varre a borda nem chega ao rosto)
// as PEGAS do manto dobrado pousado na mesa (mundo): o ponto 0 e o I_PEGA do F_DOBRA, no plano que encara a câmera
function pegasMesa() { const A = MANTO_MESA(), yaw = Math.atan2(cam.position.x - A.x, cam.position.z - A.z), Rv = V3(Math.cos(yaw), 0, -Math.sin(yaw));
  return [F_MESA[0], F_MESA[I_PEGA]].map(([x, y]) => A.clone().addScaledVector(Rv, x).add(V3(0, y, 0))); }
// o manto dobrado entre as MÃOS de k (km = 0) e POUSADO na mesa (km = 1): a âncora e os 60 pontos andam juntos (as mãos encostadas nas pegas o tempo todo)
function mantoMesaTroca(k, km) { const [Lm, Rm] = _maos[k], M = ancoraNaMao(Lm, Rm, 0), At = MANTO_MESA(), A = M.A.clone().lerp(At, km);
  const yaw = Math.atan2(cam.position.x - A.x, cam.position.z - A.z), Rv = V3(Math.cos(yaw), 0, -Math.sin(yaw)), d1 = M.A.clone().sub(A), d2 = At.clone().sub(A);
  const F = M.F.map((p, i) => [lerp(p[0] + d1.dot(Rv), F_MESA[i][0] + d2.dot(Rv), km), lerp(p[1] + d1.y, F_MESA[i][1] + d2.y, km)]);
  poeManto(A, F, null, 0); _mantoDe = km < 1 ? k : null; _mantoMesa = km >= 1; if (km < 1) _mantoMao = { k, ab: 0 }; }
// a luz que FALA na RUA: o mesmo feixe, entrando pelo CÉU de fora do quadro e pousando ALÉM da muralha (o pé escondido pelo muro; nunca atrás de uma cabeça)
const luzMuro = (x, o = FEIXE_O, kd = 1) => feixeEm(V3(x, 4.75, -34), o, kd);
let _chaveDe = null, _chaveMesa = false;
// estado das regras próprias [122] (zerado a cada quadro no render)
let _luzFala = false, _luzPara = null, _tira = null, _veste = null, _pegaChave = null, _portaG = null, _estacaK = null, _cabisbaixo = null, _confia = null, _ombroK = null;
// ——— [122 · revisão 1] ———
// as mãos nas PONTAS do manto aberto à altura do ombro (o cotovelo baixo, junto do corpo) e as mãos pousadas na bancada (cada uma do seu lado do pano)
const CAPA_M = { ...ikBaixo(-1, 150, 480), ...ikBaixo(1, 450, 480) };
const mesaMaos = k => { const [a, b] = pegasMesa(); return { ...ikBaixo(-1, ...uvVis(k, a)), ...ikBaixo(1, ...uvVis(k, b)) }; };
// a chave NA FECHADURA: a pega na mão direita, a haste deitada para a direita até a placa (a ponta entra nela)
function chaveFechadura(k, q) { const M = chaveMaoPose(k, 1), d = FECHADURA.clone().sub(M.A).normalize(); poeChave(M.A, M.d.clone().lerp(d, sm(q)).normalize()); _chaveDe = k; }
const pontaChave = () => CHAVE_G.localToWorld(V3(0, CHAVE_L + 0.13, 0));
// a mão no peito AUDITADA em todos os que fazem o gesto (regra 183): [nomes] e desde quando
let _peito122 = null;
// a mão direita fechada SOB o queixo (o desenho maoQueixo do toon2: punho em (322, 472), o cotovelo para baixo, junto do corpo): os ângulos iguais para a AUDIT
const QUEIXO_C = ikRamo(1, 322, 472, 1);
// [122 · revisão 1] o braço GIRA entre duas poses (o ângulo do ombro e o do antebraço, cada um em linha reta): o cotovelo fica embaixo, junto do corpo, e o antebraço
//   passa POR FORA (nunca cruza o peito nem abre a asa: é o caminho de subir as mãos às pontas da capa e de descê-las até a bancada)
const angBraco = (P, sd) => { const p = { armL: P.armL ?? 0.3, bendL: P.bendL ?? -0.3, armR: P.armR ?? 0.3, bendR: P.bendR ?? -0.3 }; return sd < 0 ? [-p.armL, -p.armL - p.bendL] : [p.armR, p.armR + p.bendR]; };
function giro(X, Y, k) { k = clamp(k); const o = {}; for (const sd of [-1, 1]) { const a = angBraco(X, sd), b = angBraco(Y, sd), a1 = lerp(a[0], b[0], k), a2 = lerp(a[1], b[1], k); Object.assign(o, sd < 0 ? { armL: -a1, bendL: a1 - a2 } : { armR: a1, bendR: a2 - a1 }); } return o; }
// "como assim?": as duas palmas abertas para cima, BAIXAS, ao lado do quadril (o cotovelo junto do corpo: nada de T)
const PERG2 = { ...ikBaixo(-1, 110, 610), ...ikBaixo(1, 490, 610), concha: true };
// ═════════ [146] lugares, posições, poses e estado (Ezequiel 18,25-28: O CAMINHO) ═════════
// (regra 191: nenhum desenho novo) a PRAÇA DO MERCADO de 107/142 (x = 800: as bancas, a muralha ao fundo; a fonte escondida) e o CAMINHO fora da cidade de 142
//   (o capim e os morros de 081/132; os trechos da ESTRADA de terra de 091/132, cada um girado no chão e 6 mm mais alto que o anterior: regra 49):
//   um trecho RETO que termina na LUZ (à esquerda) e o caminho TORTO que sai dele (a bifurcação) e serpenteia em zigue-zague para o fundo à direita.
// A LUZ do Senhor é a PRESENÇA no chão de 122/142 (o feixe aprovado que desce de FORA do quadro até a POÇA; nunca disco, a mesma no mesmo lugar em todos os planos de
//   cada lugar: regra 61) — na praça (LUZ_P) e na ponta do caminho reto (LUZ_E).
const CWX = 3200, CWZ = 0;   // o CAMINHO fora da cidade (longe de tudo)
// o CAMINHO em "Y" visto da bifurcação (o retrato vertical pede PROFUNDIDADE: as duas sendas sobem pela tela): o caminho RETO sobe em linha reta, um pouco para a
//   esquerda, até a LUZ lá no fundo; o caminho TORTO sai da bifurcação para a direita e sobe em zigue-zague (curvas de ~70°), para longe dela (a revisão de 142
//   achou o caminho de lá "reto": aqui as voltas ficam à vista de frente)
const BIF = [CWX, 0];
const RETO_A = [CWX + 1.4, 7.0], RETO_B = [CWX - 2.8, -14.0];   // a reta (passa pela bifurcação)
const RETO_DIR = (() => { const dx = RETO_B[0] - BIF[0], dz = RETO_B[1] - BIF[1], n = Math.hypot(dx, dz); return [dx / n, dz / n]; })();
const CAM_PTS = [BIF, [CWX + 2.4, -2.4], [CWX + 1.0, -4.4], [CWX + 2.6, -6.2], [CWX + 1.2, -8.4], [CWX + 3.0, -10.6], [CWX + 1.8, -13.0], [CWX + 3.4, -16.0], [CWX + 2.6, -21.0]];
const CAM_SEG = [];
{ add(scene, new THREE.Mesh(box(110, 0.06, 110), toon('#ffffff', { map: capim('#9aae5a', 40) })), CWX, 0, CWZ - 10, 0);   // o CAPIM do monte (de 081)
  { const [x0, z0] = RETO_A, [x1, z1] = RETO_B, L = Math.hypot(x1 - x0, z1 - z0) + 1.0, G = new THREE.Group(), m = estrada(-L / 2, L / 2, 0, 1.7); scene.remove(m); m.position.y = 0.036; G.add(m);
    G.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2); G.rotation.y = -Math.atan2(z1 - z0, x1 - x0); scene.add(G); CAM_SEG.push(G); }
  for (let i = 0; i < CAM_PTS.length - 1; i++) { const [x0, z0] = CAM_PTS[i], [x1, z1] = CAM_PTS[i + 1], L = Math.hypot(x1 - x0, z1 - z0) + 1.2, G = new THREE.Group();
    const m = estrada(-L / 2, L / 2, 0, 1.4); scene.remove(m); m.position.y = 0.042 + 0.006 * i; G.add(m);
    G.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2); G.rotation.y = -Math.atan2(z1 - z0, x1 - x0); scene.add(G); CAM_SEG.push(G); }
  morros(CWX, -90, 6, 190); morros(CWX + 10, 75, 6, 190); }
const CAM_LEN = (() => { const o = [0]; for (let i = 1; i < CAM_PTS.length; i++) o.push(o[i - 1] + Math.hypot(CAM_PTS[i][0] - CAM_PTS[i - 1][0], CAM_PTS[i][1] - CAM_PTS[i - 1][1])); return o; })();
// o ponto do caminho TORTO a s metros da bifurcação; s < 0 = no caminho RETO, |s| metros da bifurcação na direção da luz
function noCaminho(s) { if (s < 0) return [BIF[0] - s * RETO_DIR[0], BIF[1] - s * RETO_DIR[1]];
  for (let i = 1; i < CAM_PTS.length; i++) if (s <= CAM_LEN[i] || i === CAM_PTS.length - 1) { const k = (s - CAM_LEN[i - 1]) / (CAM_LEN[i] - CAM_LEN[i - 1]), [x0, z0] = CAM_PTS[i - 1], [x1, z1] = CAM_PTS[i]; return [lerp(x0, x1, k), lerp(z0, z1, k)]; } }
// ——— posições ———
// a PRAÇA: o POVO num ARCO aberto (cada um de frente para Ezequiel, à direita; ninguém atrás de ninguém: o vão de 1,0 m e a mesma fileira, regras 117/186);
//   EZEQUIEL à direita; a LUZ do Senhor atrás, entre o povo e Ezequiel, mais para o fundo (longe do portão da muralha, que fica em AX)
const SX146 = 13.0;   // 13 m à direita do portão da muralha (em AX): o vão escuro do portão nunca entra num quadro da praça (a revisão de 142: "portão colado à luz")
const B146 = AX + SX146;
const LUZ_P = V3(B146 + 1.95, 1.06, -7.0);   // a luz FUNDA, atrás, à DIREITA do povo, entre ele e Ezequiel (o povo fica de um lado dela, Ezequiel do outro: nenhuma cabeça na frente da coluna, F1/L2)
// [v147 · revisão 1 · regras 50/41/80] o povo um pouco mais JUNTO (0,80 e 0,75 m entre vizinhos, eram 1,05) e em DIAGONAL (pv2 0,4 m atrás de cort1, cort2 0,4 m
//   à frente: as cabeças não se encostam nas câmeras da direita, regra 195): com ele a ≥ 25% da altura, só assim a COLUNA cabe no MESMO quadro do 20 (à direita de
//   pv2, a ≥ 15% da borda e a ≥ 1% da cabeça dela) — a mesma praça em todos os planos (regra 61)
const POVO = { cort2: [B146 - 0.75, 0.3], cort1: [B146 + 0.05, -0.1], pv2: [B146 + 0.80, -0.5] };
const PK = ['cort2', 'cort1', 'pv2'];   // (pv4, de cílios, saiu: o 'serenoN' dela vira 'alegre' com a bochecha rosada — a lição dos revisores)
const EZP = [B146 + 2.68, 0.25];                              // EZEQUIEL na praça (à direita do povo)
const S_LUZ = -13.0;                                           // a luz no FIM do caminho reto (s da reta), a poça em cima da estrada
const LUZ_E = (() => { const [x, z] = noCaminho(S_LUZ); return V3(x, 1.06, z - 0.5); })();
const SEED146 = { ezequiel: 3, homem: 5, impio: 9, cort1: 33, pv2: 45, cort2: 21 };
Object.assign(SEED, SEED146);
// ——— poses [146] (todas de poses já aprovadas) ———
const FALA_D = { ...SOLTO_O, ...ikBaixo(1, 470, 610), concha: 'd' };      // a palma PARA CIMA estendida para quem está à direita (de 127/132/142, aprovado)
const FALA_E = { ...SOLTO_O, ...ikBaixo(-1, 130, 610), concha: 'e' };     // … à esquerda
const SERIO = PERG2;                                                    // as duas palmas abertas para cima ao lado do quadril (122/127/132/142)
// o DEDO apontado SEM raiva (pedido): o braço da frente DOBRADO (cotovelo abaixo do ombro, junto do corpo), a mão à altura do peito, para a frente e para o lado do
//   alvo — nunca a barra horizontal de braço esticado (o APONTA de 107) nem o dedo erguido junto da cabeça (regras 3/173/183)
const DEDO_D = { ...SOLTO_O, ...ikRamo(1, 520, 545, -1), dedo: true };
// estado das regras próprias [146] (zerado a cada quadro no render)
let _ergue146 = null, _volta146 = null, _alivio146 = null, _pera146 = null, _dedo146 = null, _longe146 = null, _novo146 = null;
// [142 · regras 68/156] as BANCAS da praça (de 107) só aparecem INTEIRAS (decidido com a câmera do 1º, do meio e do último quadro: regra 26)
const BANCA_PECAS = [VC, MC].map(C => BANCAS.children.filter(m => Math.abs(m.position.x - C.x) < 1.2));
const _bancaCache = {};
function bancasDoPlano() { BANCAS.visible = true; const key = _cena;
  if (!_bancaCache[key]) { const fora = new Set(); BANCAS.children.forEach(m => m.visible = true);
    for (const tt of [_camSpec.a, (_camSpec.a + _camSpec.b) / 2, _camSpec.b - 1e-3]) { _camSpec.f(tt); BANCA_PECAS.forEach((ps, i) => { if (ps.some(m => cortado(m))) fora.add(i); }); }
    _camSpec.f(_t); _bancaCache[key] = fora; }
  BANCA_PECAS.forEach((ps, i) => ps.forEach(m => m.visible = !_bancaCache[key].has(i))); }
// [142 · regras 26/41/61] a COLUNA de luz é desenhada no plano só se o eixo dela cai DENTRO do quadro (|x| < 1,25 em NDC, na altura do peito, à frente da câmera) em algum
//   dos três quadros de amostra do plano; senão fica fora inteira (a poça, no chão, fica sempre: a luz é do lugar). Decidido por PLANO, nunca por quadro (regra 26)
const _luzCache = {};
function luzNoPlano(P) { const key = _cena + '|' + P.x.toFixed(2); if (!(key in _luzCache)) { let den = false;
    for (const tt of [_camSpec.a, (_camSpec.a + _camSpec.b) / 2, _camSpec.b - 1e-3]) { _camSpec.f(tt); const q = proj(P.x, P.y, P.z); if (q[2] < 1 && Math.abs(q[0]) < 1.25) den = true; }
    _camSpec.f(_t); _luzCache[key] = den; } return _luzCache[key]; }
const IMP_A146 = noCaminho(7.4), IMP_B146 = noCaminho(-3.0);   // [146] os pontos do ímpio no 11/12 e no 13 (os mesmos do render), para os casos de teste

// [v147 · revisão 1 · regra 103] a COLUNA desce até a POÇA: o apoio do feixe 0,5 m abaixo de LUZ_P (a peça mais baixa, de 3,2 m, chega ao chão; a AUDIT CB1 confere na tela)
const FEIXE_DY146 = 0.5;
// [v147 · revisão 1 · regras 61/103] o RIO de luz da praça (a mesma poça aprovada de mkPoca, alongada): da poça da BASE da coluna (LUZ_P) até os pés do povo.
//   C = a poça alongada (o eixo de LUZ_P para PES_P146); a ponta da frente avança com kc; A = a poça nos pés do povo, que cresce quando o rio chega (kc > 0,55)
const POCA_C = mkPoca();
const PES_P146 = V3(B146 + 0.05, 0, 0.1);   // o meio dos pés do povo (cort2, cort1, pv2)
function pocaRio146(C, A, kc, LZ = LUZ_P, PES = PES_P146) { const B0 = V3(LZ.x, 0, LZ.z + 0.1), F = B0.clone().lerp(PES, kc), D = F.clone().sub(B0), L = D.length();
  if (L > 0.05) { const M = B0.clone().add(F).multiplyScalar(0.5); C.position.set(M.x, 0.047, M.z); C.rotation.set(-Math.PI / 2, 0, Math.atan2(-D.z, D.x));
    C.scale.set((L / 2 + 0.6) / 0.75, 1.0 / 0.75, 1); C.visible = true; C.material.opacity = 0.62; }
  const ka = A ? clamp((kc - 0.55) / 0.45) : 0; if (ka > 0.01) { A.position.set(PES_P146.x, 0.046, PES_P146.z - 0.25); A.rotation.set(-Math.PI / 2, 0, 0); A.scale.set(0.6 + 2.0 * ka, 0.4 + 0.9 * ka, 1); A.visible = true; A.material.opacity = 0.6 * ka; } }
// [v147 · revisão 1] a câmera do 20 (alvo dx, alvo z, yaw, dist, dy, fov), FIXA: de frente, o povo inteiro (≥ 25%, a ≥ 5% das bordas) e a COLUNA dentro do quadro, à
//   direita de pv2 (≥ 15% da borda), com a poça da base à vista; Ezequiel fica fora, à direita
const CAM20 = [0.2, -1.05, 3.0, 10.75, 0.8, 36];
// [v147 · revisão 1] o fim do 24: onde o ímpio PARA no caminho reto (s); um pouco antes da poça (a base da coluna longe da cabeça dele na tela: regras 13/98)
const S_FIM24 = -10.3;
// ═════════ [178] Ezequiel 37,1-14 — O VALE DOS OSSOS SECOS: lugares, peças novas, posições e estado ═════════
// Lugares: a CASA (o caminho de 146: capim e morros verdes — Ezequiel "na dele"), o VALE seco (x = 4800: terra seca com capim seco, morros secos dos lados e ao
//   fundo, os OSSOS espalhados; a luz do Senhor no fundo, à direita, SEMPRE no mesmo lugar: regra 61) e a ROCHA das sepulturas com a TERRA verde e a aldeia (x = 6400).
// Peças novas (regra 191: o mínimo, no traço do motor — cor chapada toon e contorno de tinta): os OSSOS (cilindro com dois nós em cada ponta, creme; NENHUMA caveira,
//   nenhum corpo), os CORPOS DE LUZ (o "nervos, carne, pele": fios de luz, brilho quente e a silhueta de luz dourada LISA, sem rosto — nada de carne de verdade),
//   o VENTO (riscos curvos branco-azulados com o fio azul por baixo) e a PEDRA REDONDA da sepultura, que ROLA de lado e deixa ver a porta cheia de luz (nenhum corpo).
const VX = 4800;    // o VALE
const SEPX = 6400;  // a ROCHA das sepulturas e a TERRA de Israel
// (o CÉU do vale é o MESMO da casa — 'rua' de 146 —: horizonte azul-claro, nunca creme, para a rampa não passar pelo cinza: regras 23/54/160)
Object.assign(AMB, { vale: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.25, kc: '#fff0d4', ki: 1.0, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' } });
// ——— o chão SECO (terra clara com manchinhas e tufinhos de capim seco: nunca chão morto, regra 94) ———
const chaoSeco = rep => textura('#d3b27a', g => { for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,234,196' : '138,100,58'},${.10 + rnd(i * 3) * .14})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 2 + rnd(i) * 8, 1.5 + rnd(i + 1) * 3.5, rnd(i * 5) * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 420; i++) { g.strokeStyle = `rgba(${rnd(i * 2) > .5 ? '160,124,70' : '230,206,150'},${.35 + rnd(i * 11) * .3})`; g.lineWidth = 2; const x = rnd(i * 17) * 512, y = rnd(i * 19) * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd(i) - .5) * 6, y - 4 - rnd(i * 5) * 8); g.stroke(); } }, rep);
add(scene, new THREE.Mesh(box(150, 0.06, 150), toon('#ffffff', { map: chaoSeco(46) })), VX, 0, -30, 0);
const MORRO_S = toon('#c4874a');   // os morros SECOS (o mesmo desenho dos morros de 087, na cor da terra seca)
for (let i = 0; i < 8; i++) add(scene, new THREE.Mesh(elipG(16 + rnd(i * 3 + 1) * 8, 9 + rnd(i * 5 + 2) * 5, 12), MORRO_S), VX + (i - 3.5) * 24, 0, -84 - rnd(i * 7) * 12, 0);
for (const sd of [-1, 1]) for (let i = 0; i < 5; i++) add(scene, new THREE.Mesh(elipG(13, 8 + rnd(i * 9 + sd + 3) * 4, 20), MORRO_S), VX + sd * (30 + rnd(i * 2 + sd + 5) * 6), 0, 8 - i * 22, 0);
// ——— os CORPOS (25, em 7 fileiras desencontradas: 4-3-4-3-4-3-4) e os OSSOS (7 por corpo: espinha, ombros, quadril, 2 braços, 2 pernas — NENHUM crânio) ———
const FIG_S = 0.88;
const FIGS = [];   // { x, z } = o MEIO do corpo deitado (a cabeça para −z, os pés para +z: os pés ficam em z + 0,95·FIG_S)
{ const XS = [[-2.4, -0.8, 0.8, 2.4], [-1.6, 0, 1.6]]; for (let r = 0; r < 7; r++) { const f = 1 + 0.28 * Math.max(0, r - 1), z = -4.0 - Math.min(r, 1) * 3.0 - Math.max(0, r - 1) * 4.0; for (const dx of XS[r % 2]) FIGS.push({ x: VX + dx * f, z, r }); } }
//   (1,6 m entre colunas e 3,0 m entre as duas primeiras fileiras; daí para o fundo as fileiras se ABREM em leque — 3,6 m e as colunas 16% mais largas a cada fileira —:
//   de pé, vistas do alto, nenhuma mão encosta na cabeça de quem está na fileira da frente e nenhuma cabeça se encosta: regras 117/185/186/195)
const PES_F = F => [F.x, F.z + 0.95 * FIG_S];   // onde ficam os pés (de pé: a pessoa do exército)
const OSSO_DEF = [[[0, -0.58], [0, 0.16]], [[-0.21, -0.56], [0.21, -0.56]], [[-0.17, 0.18], [0.17, 0.18]], [[-0.24, -0.52], [-0.42, 0.02]], [[0.24, -0.52], [0.42, 0.02]], [[-0.12, 0.2], [-0.2, 0.95]], [[0.12, 0.2], [0.2, 0.95]]];
const OSSO_L = [0.66, 0.50, 0.36];
const ossoCls = len => len > 0.58 ? 0 : len > 0.43 ? 1 : 2;
function geoOsso(L) { const r = 0.040, k = 0.058, parts = [[cil(r, r, L - 0.06, 10), MZ(0, 0, 0, Math.PI / 2)]];
  for (const s of [-1, 1]) for (const d of [-1, 1]) parts.push([esfera(k, 12, 9), MZ(s * (L / 2 - 0.02), 0, d * 0.042)]); return mergeGeo(parts); }
const OSSOS = [];   // { f, j, cls, T: [x, z, yaw] (o LUGAR no corpo), S: [x, z, yaw] (ESPALHADO, perto do lugar), ta (quando volta), ph }
FIGS.forEach((F, f) => OSSO_DEF.forEach(([A, Bp], j) => { const ax = F.x + A[0] * FIG_S, az = F.z + A[1] * FIG_S, bx = F.x + Bp[0] * FIG_S, bz = F.z + Bp[1] * FIG_S, len = Math.hypot(bx - ax, bz - az), s = f * 7 + j + 1;
  const T = [(ax + bx) / 2, (az + bz) / 2, Math.atan2(-(bz - az), bx - ax)], ra = 0.9 + 1.9 * rnd(s * 3.1), aa = rnd(s * 5.7) * 6.283;
  OSSOS.push({ f, j, cls: ossoCls(len), T, S: [T[0] + Math.cos(aa) * ra, T[1] + Math.sin(aa) * ra * 0.8, rnd(s * 9.3) * 6.283], ta: 37.45 + 1.6 * rnd(s * 2.3), ph: rnd(s * 4.1) * 6.283 }); }));
const OSSO_N = [0, 1, 2].map(c => OSSOS.filter(o => o.cls === c).length);
OSSOS.forEach(o => { o.ii = OSSOS.filter(p => p.cls === o.cls).indexOf(o); });
const OSSO_IM = [0, 1, 2].map(c => { const geo = geoOsso(OSSO_L[c]), m = new THREE.InstancedMesh(geo, toon('#f2e9d2', { emissive: new THREE.Color('#fff2c0'), emissiveIntensity: 0 }), OSSO_N[c]);
  m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m);
  const o = new THREE.InstancedMesh(infla(geo, 0.009), inkMat, OSSO_N[c]); o.instanceMatrix = m.instanceMatrix; scene.add(o); m.userData.ink = o; m.frustumCulled = o.frustumCulled = false; m.visible = o.visible = false; return m; });
const OSSO_Y = 0.088, OSSO_FIM = 43.05;   // o osso deitado (o nó encosta na terra); depois de 43,05 a PELE de luz já cobre os ossos (eles saem)
// o osso no tempo t: [x, y, z, yaw, rx, rz] — espalhado; TREMOR (35,44 barulho, 36,16 tremor: só treme no lugar); JUNTANDO (37,45–39,8: cada um pula para o SEU lugar)
function ossoEm(o, t) { let [x, z, yaw] = o.S, y = OSSO_Y, rx = 0, rz = 0;
  const kt = ease(t, 35.45, 35.8) * (1 - ease(t, 37.0, 37.4)), kt2 = ease(t, 36.15, 36.5);
  if (kt > 0) { const a = kt * (0.6 + 0.6 * kt2); y += 0.035 * a * Math.abs(Math.sin(t * 38 + o.ph)); rx = 0.10 * a * Math.sin(t * 31 + o.ph * 2); rz = 0.08 * a * Math.sin(t * 27 + o.ph); yaw += 0.10 * a * Math.sin(t * 23 + o.ph); }
  const k = ease(t, o.ta, o.ta + 0.75);
  if (k > 0) { const dy = ((o.T[2] - yaw) % Math.PI + 1.5 * Math.PI) % Math.PI - 0.5 * Math.PI;   // (osso simétrico: gira o MENOR caminho, módulo π)
    x = lerp(x, o.T[0], k); z = lerp(z, o.T[1], k); yaw += dy * k; y += 0.32 * Math.sin(Math.PI * k); }
  return [x, y, z, yaw, rx, rz]; }
const CORTES178_ = () => CORTES178;
const inicioPlano178 = t => { let a = 0; for (const c of CORTES178) if (c <= t + 1e-6) a = c; return a; };
const fimPlano178 = t => CORTES178.find(c => c > t + 1e-6) ?? DUR;
// [178 · regras 6/26/68/165] o osso que ficaria FATIADO pela borda em algum quadro do plano (projeção de TODOS os quadros, de corte a corte) sai do plano INTEIRO
const _ossoCache = {};
function ossosDoPlano() { const key = _cena; if (_ossoCache[key]) return _ossoCache[key];
  const a = inicioPlano178(_t), b = fimPlano178(_t), fora = new Set(), n = Math.max(2, Math.round((b - a) * 30)), e0 = ezPos178(_t),
    ez = cards.ezequiel.m.visible && TESTE !== 'ossoCabeca' ? [rostoCartao('ezequiel'), topoCartao('ezequiel'), poseCartao('ezequiel', 300, 930)] : null;   // (o caso ossoCabeca desliga esta escolha: OS3 precisa acusar)
  for (let i = 0; i <= n; i++) { const tt = Math.min(b - 1e-3, a + (b - a) * i / n); _camSpec.f(tt);
    const e1 = ezPos178(tt), sh = V3(e1[0] - e0[0], 0, e1[1] - e0[1]), pe = ez && pessoaPx178(ez[0].clone().add(sh), ez[1].clone().add(sh), ez[2].clone().add(sh));
    OSSOS.forEach((o, idx) => { if (fora.has(idx)) return; const [x, y, z, yaw] = ossoEm(o, tt), L = OSSO_L[o.cls] / 2 + 0.07, cx = Math.cos(yaw) * L, cz = -Math.sin(yaw) * L; let den = 0, fo = 0;
      for (const s of [-1, 1]) for (const dy of [-0.05, 0.07]) { const q = proj(x + s * cx, y + dy, z + s * cz); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) den++; else fo++; }
      if (den && fo) fora.add(idx);
      else if (den && pe) { const PX = (s, dy) => { const q = proj(x + s * cx, y + dy, z + s * cz); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H]; };
        if (ossoGap178([PX(-1, -0.05), PX(-1, 0.07), PX(1, -0.05), PX(1, 0.07)], pe.hz, pe.cp) < 0.015) fora.add(idx); } }); }   // [r2/r4] o osso a < 1,5% além do limite da AUDIT OS3 sai do plano INTEIRO (com 0,5% o balanço do passo de Ezequiel no 06 ainda encostava o osso 87: −0,19%)
  _camSpec.f(_t); return (_ossoCache[key] = fora); }
// [r2 · regras 185/186/189] OSSO nunca encostado na cabeça (vão ≥ 3% da LARGURA do disco da cabeça) nem saindo de trás do corpo de quem está de pé (vão ≥ 1% do corpo: da cabeça ao pé, a largura do cartão);
//   a escolha do plano (ossosDoPlano) e a AUDIT (OS3) usam a MESMA conta. pts = os 4 pontos de tela [s = −1: dy −0,05 e 0,07; s = +1: dy −0,05 e 0,07] do osso, em pixels
const segDist178 = (px, py, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1, u = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2)); return Math.hypot(px - (ax + u * dx), py - (ay + u * dy)); };
function ossoGap178(pts, hz, cp) { const E1 = [(pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2], E2 = [(pts[2][0] + pts[3][0]) / 2, (pts[2][1] + pts[3][1]) / 2], rb = Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]) / 2; let gh = 1e9, gb = 1e9;
  for (let i = 0; i <= 8; i++) { const x = E1[0] + (E2[0] - E1[0]) * i / 8, y = E1[1] + (E2[1] - E1[1]) * i / 8;
    if (hz) gh = Math.min(gh, (Math.hypot(x - hz.x, y - hz.y) - rb - hz.r) / W); if (cp) gb = Math.min(gb, (segDist178(x, y, cp.a[0], cp.a[1], cp.b[0], cp.b[1]) - rb - cp.w) / W); }
  return Math.min(gh - 0.03, gb - 0.01); }
// a pessoa de pé em pixels: o disco da cabeça (hz) e o eixo do rosto ao pé com a largura do cartão (cp)
function pessoaPx178(Fw, Tw, Pw) { const F = SPx(Fw), T = SPx(Tw), P = SPx(Pw); if (F[2] > 1 || P[2] > 1) return null; const r = Math.hypot(F[0] - T[0], F[1] - T[1]); return { hz: { x: F[0], y: F[1], r }, cp: { a: [F[0], F[1]], b: [P[0], P[1]], w: 1.1 * r } }; }
// onde Ezequiel está em tt (os planos em que ele anda: 04 e 06; nos demais fica parado)
function ezPos178(tt) { const c = CORTES178, cl = v => Math.max(0, Math.min(1, v));
  if (tt >= c[3] && tt < c[4]) return [lerp(EZ_A[0] - 1.3, EZ_A[0], cl((tt - c[3]) / 1.1)), EZ_A[1]];
  if (tt >= c[4] && tt < c[5]) return EZ_A;
  if (tt >= c[5] && tt < c[6]) { const q = cl((tt - 10.2) / 1.4); return [lerp(EZ_A[0], EZ_P[0], q), lerp(EZ_A[1], EZ_P[1], q)]; }
  return EZ_P; }
const _oM = new THREE.Matrix4(), _oQ = new THREE.Quaternion(), _oE = new THREE.Euler(), _oP = new THREE.Vector3(), _oS1 = new THREE.Vector3(1, 1, 1), _oS0 = new THREE.Vector3(0, 0, 0);
let _ossosVis = 0;
function ossos(t, brilho = 0) { if (t >= OSSO_FIM) return; const fora = TESTE === 'ossoFatia' ? new Set() : ossosDoPlano(); _ossosVis = 0;   // (o caso ossoFatia desliga a escolha do plano: OS2 precisa acusar)
  OSSO_IM.forEach(m => { m.visible = m.userData.ink.visible = true; m.material.emissiveIntensity = brilho; });
  OSSOS.forEach((o, idx) => { const m = OSSO_IM[o.cls]; if (fora.has(idx)) _oM.compose(_oP.set(0, -50, 0), _oQ.identity(), _oS0);
    else { const [x, y, z, yaw, rx, rz] = ossoEm(o, t); _oE.set(rx, yaw, rz, 'YXZ'); _oQ.setFromEuler(_oE); _oM.compose(_oP.set(x, y, z), _oQ, _oS1); _ossosVis++; } m.setMatrixAt(o.ii, _oM); });
  OSSO_IM.forEach(m => { m.instanceMatrix.needsUpdate = true; }); }
// ——— os CORPOS DE LUZ: três camadas por corpo (NERVOS = fios de luz ao longo dos ossos; CARNE = o brilho quente e macio que enche a forma; PELE = a silhueta de luz
//     dourada, lisa e sem rosto, que cobre os ossos). Deitados no chão (a cabeça para −z); em "levantam" giram em torno dos PÉS até ficarem DE PÉ ———
const CPX = (x, z) => [192 + x * 256, 340 + z * 256];
function formaCorpo(g, esp = 1) { g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.arc(...CPX(0, -0.80), 0.135 * 256 * esp, 0, 7); g.fill();
  g.beginPath(); g.moveTo(...CPX(-0.20, -0.62)); g.lineTo(...CPX(0.20, -0.62)); g.lineTo(...CPX(0.15, 0.22)); g.lineTo(...CPX(-0.15, 0.22)); g.closePath(); g.fill(); g.lineWidth = 0.12 * 256 * esp; g.stroke();
  for (const s of [-1, 1]) { g.lineWidth = 0.125 * 256 * esp; g.beginPath(); g.moveTo(...CPX(s * 0.22, -0.56)); g.lineTo(...CPX(s * 0.43, 0.04)); g.stroke();
    g.lineWidth = 0.15 * 256 * esp; g.beginPath(); g.moveTo(...CPX(s * 0.10, 0.18)); g.lineTo(...CPX(s * 0.19, 0.96)); g.stroke(); }
  g.lineWidth = 0.10 * 256 * esp; g.beginPath(); g.moveTo(...CPX(0, -0.70)); g.lineTo(...CPX(0, -0.58)); g.stroke(); }
function corpoCv(tipo) { const c = canvas(384, 700), g = c.getContext('2d');
  const sombra = (cor, blur, esp) => { g.save(); g.shadowColor = cor; g.shadowBlur = blur; g.shadowOffsetX = 3000; g.translate(-3000, 0); g.fillStyle = g.strokeStyle = '#000'; formaCorpo(g, esp); g.restore(); };
  if (tipo === 'pele') { sombra('rgba(255,196,96,0.95)', 26, 1); g.fillStyle = g.strokeStyle = '#ffeec0'; formaCorpo(g, 1); }
  else if (tipo === 'carne') { sombra('rgba(255,170,120,0.85)', 16, 1.0); g.fillStyle = g.strokeStyle = '#8a4e3c'; formaCorpo(g, 1.0); g.fillStyle = g.strokeStyle = '#eda58c'; formaCorpo(g, 0.84); }   // [r3] CARNE = a forma do corpo CHEIA e opaca (pêssego liso, contorno castanho; sem textura, sem vermelho): cobre os ossos (o glow aditivo de antes sumia na areia: 1,75% da tela mudava)
  else if (tipo === 'sopro') { sombra('rgba(190,225,255,1)', 44, 1.1); sombra('rgba(255,255,255,0.95)', 18, 0.95); }   // [r3] o SOPRO que ENTRA: brilho branco-azulado (a cor do vento) que acende o corpo e a areia em volta, ATRÁS de nada (o corpo está deitado no chão)
  else { g.save(); g.shadowColor = 'rgba(255,210,120,1)'; g.shadowBlur = 8; g.strokeStyle = 'rgba(255,248,226,1)'; g.lineCap = 'round'; g.lineWidth = 3.2;
    for (const [A, Bp] of OSSO_DEF) { const dx = Bp[0] - A[0], dz = Bp[1] - A[1], n = Math.hypot(dx, dz), nx = -dz / n, nz = dx / n;
      for (const o of [-0.045, 0, 0.045]) { g.beginPath(); g.moveTo(...CPX(A[0] + nx * o - dx * 0.08, A[1] + nz * o - dz * 0.08)); g.quadraticCurveTo(...CPX((A[0] + Bp[0]) / 2 + nx * o * 1.6, (A[1] + Bp[1]) / 2 + nz * o * 1.6), ...CPX(Bp[0] + nx * o + dx * 0.08, Bp[1] + nz * o + dz * 0.08)); g.stroke(); } }
    g.restore(); }
  return c; }
const CORPO_TX = { pele: tex(corpoCv('pele')), carne: tex(corpoCv('carne')), nervos: tex(corpoCv('nervos')), sopro: tex(corpoCv('sopro')) };
const CORPO_GEO = (() => { const g = new THREE.PlaneGeometry(1.5 * FIG_S, (700 / 256) * FIG_S); g.translate(0, ((586 - 350) / 256) * FIG_S, 0); return g; })();
FIGS.forEach(F => { const G = new THREE.Group(); G.position.set(...[F.x, 0, F.z + 0.95 * FIG_S]); G.visible = false; scene.add(G); F.G = G; F.ms = {};
  [['nervos', 0.150, true], ['carne', 0.160, false], ['pele', 0.170, false], ['sopro', 0.180, true]].forEach(([n, dz, adit], i) => { const m = new THREE.Mesh(CORPO_GEO, new THREE.MeshBasicMaterial({ map: CORPO_TX[n], transparent: true, opacity: 0, depthWrite: false, fog: false, side: THREE.DoubleSide, ...(adit ? { blending: THREE.AdditiveBlending } : {}) }));
    m.position.z = dz; m.renderOrder = 2 + i; G.add(m); F.ms[n] = m; }); });
// o estado de um corpo no tempo t (só função de t: regra 198) — nervos 41,20; carne 41,92; pele 42,60; o espírito ENTRA 55,52; vivem 56,80 (respira); levantam 57,06–57,91 (dentro do 23a)
function corpoEstado(f, t) { const s = f * 13 + 7, d0 = 0.2 * rnd(s * 7), de = 0.25 * rnd(s);
  return { kn: ease(t, 41.2, 41.7) * (1 - ease(t, 42.7, 43.1)), kc: ease(t, 41.92, 42.5) * (1 - ease(t, 42.9, 43.3)), kcl: ease(t, 41.92, 42.5), kp: ease(t, 42.6, 43.0),
    ke: ease(t, 55.45 + de, 55.95 + de), ks: ease(t, 55.45 + de, 55.95 + de) * (1 - 0.55 * ease(t, 56.4 + de, 57.0 + de)), kv: ease(t, 56.8, 57.1), ph: rnd(s * 3) * 6.28, kl: ease(t, 57.06 + 0.75 * d0, 57.06 + 0.75 * d0 + 0.70) }; }   // [r7] o LEVANTAR cabe INTEIRO no 23a (o corte 57,96, em "de pé"): começa em 57,06–57,21 ("levantam" 57,36 − 0,3 s: regra 131), dura 0,70 s (21 quadros) e termina até 57,91   // [r6] o LEVANTAR dura 0,85 s (antes 0,55: "um único quadro intermediário", revisão 2), de 57,30 ("levantam" 57,36) até no máximo 58,35 ("pé" 58,20; o corte 58,60)
function corpoPose(F, f, t) { const e = corpoEstado(f, t), resp = e.kv * 0.5 * (1 + Math.sin((t - 56.8) * 5.5 + e.ph)); F.G.rotation.set(-Math.PI / 2 * (1 - e.kl), 0, 0); F.G.position.y = 0.12 * FIG_S * e.kl;   /* [r7] de pé, a ponta das pernas (o raio do traço, 0,075 m) fica ACIMA do chão: antes o chão a cortava numa linha reta */ F.G.scale.set(1 + 0.035 * resp, 1 + 0.035 * resp, 1); F.G.updateMatrixWorld(true); return e; }
// [r2 · regras 185/186] o VÃO (fração da LARGURA) entre o corpo de luz F (matriz atual de F.G) e o disco da cabeça h = {x, y, r} (pixels): cabeça, ombros, tronco, braços e pernas, cada ponto com a espessura do traço;
//   a escolha do plano (corposDoPlano) e a AUDIT (CO3) usam esta MESMA conta
const CORPO_SEG = [[0, -0.80, 0, -0.80, 0.15], [-0.20, -0.62, 0.20, -0.62, 0.06], [0, -0.55, 0, 0.20, 0.17], [-0.22, -0.56, -0.43, 0.04, 0.0625], [0.22, -0.56, 0.43, 0.04, 0.0625], [-0.10, 0.18, -0.19, 0.96, 0.075], [0.10, 0.18, 0.19, 0.96, 0.075]];
function corpoGap178(F, h) { let gm = 1e9; F.G.updateMatrixWorld(true);
  const SG = (x, z) => SPx(F.G.localToWorld(V3(x * FIG_S, (0.961 - z) * FIG_S, 0.17)));
  for (const [x0, z0, x1, z1, hw] of CORPO_SEG) for (let i = 0; i <= 6; i++) { const x = x0 + (x1 - x0) * i / 6, z = z0 + (z1 - z0) * i / 6, q = SG(x, z); if (q[2] > 1 || q[0] < -0.6 * W || q[0] > 1.6 * W || q[1] < -0.6 * H || q[1] > 1.6 * H) continue;
    const p2 = SG(x + hw, z), rw = Math.hypot(p2[0] - q[0], p2[1] - q[1]), g = (Math.hypot(h.x - q[0], h.y - q[1]) - rw - h.r) / W; if (g < gm) gm = g; }
  return gm; }
const cabeca178 = k => { const Fw = rostoCartao(k), F = SPx(Fw), T = SPx(topoCartao(k)); return F[2] > 1 ? null : { x: F[0], y: F[1], r: Math.hypot(F[0] - T[0], F[1] - T[1]) }; };
// [r5 · regras 6/68/185/195, revisão 2] a SILHUETA INTEIRA do corpo de luz (matriz atual de F.G) em pixels: [x, y, raio, éCabeça, z] ao longo de cada segmento de CORPO_SEG, com a espessura do traço MAIS o brilho da pele
//   (o glow de 26 px da textura = 0,10 m): é o que se VÊ na tela (a ponta de um corpo fora do quadro cuja luz entra no canto, e as luzes de dois corpos que se fundem numa mancha). A escolha do plano e a AUDIT usam estas MESMAS contas.
const GLOW_C = 0.10;
function corpoPts178(F, glow = GLOW_C) { F.G.updateMatrixWorld(true); const o = [], SG = (x, z) => SPx(F.G.localToWorld(V3(x * FIG_S, (0.961 - z) * FIG_S, 0.17)));
  CORPO_SEG.forEach(([x0, z0, x1, z1, hw], s) => { const n = s === 0 ? 0 : 8; for (let i = 0; i <= n; i++) { const u = n ? i / n : 0, x = x0 + (x1 - x0) * u, z = z0 + (z1 - z0) * u, q = SG(x, z), h = hw + glow, a = SG(x + h, z), b = SG(x, z + h);
      o.push([q[0], q[1], Math.max(Math.hypot(a[0] - q[0], a[1] - q[1]), Math.hypot(b[0] - q[0], b[1] - q[1])), s === 0, q[2]]); } });
  return o; }
const cabecaPx178 = F => { const S = corpoPts178(F, 0)[0]; return { x: S[0], y: S[1], r: S[2], z: S[4] }; };   // a cabeça SÓLIDA (sem o brilho)
// a margem (fração da LARGURA) da silhueta até a borda do quadro: < 0 = parte dela cruza a borda (ou passa atrás da câmera); null = nenhuma parte dela à vista
function margemBorda178(S) { let m = 1e9, vista = false; for (const [x, y, r, , z] of S) { if (z > 1) { m = Math.min(m, -1); continue; } m = Math.min(m, Math.min(x - r, W - x - r, y - r, H - y - r) / W);
    if (!(x + r < 0 || x - r > W || y + r < 0 || y - r > H)) vista = true; }
  return vista ? m : null; }
// o vão (fração da LARGURA) entre as silhuetas (com o brilho) de dois corpos de luz, e entre as suas cabeças sólidas
function vaoCorpos178(Sa, Sb) { let g = 1e9; for (const [x, y, r, , z] of Sa) { if (z > 1) continue; for (const [x2, y2, r2, , z2] of Sb) { if (z2 > 1) continue; const d = (Math.hypot(x - x2, y - y2) - r - r2) / W; if (d < g) g = d; } } return g; }
const vaoCabecas178 = (ha, hb) => (Math.hypot(ha.x - hb.x, ha.y - hb.y) - ha.r - hb.r) / W;
const _corpoCache = {};
// [178 · regras 6/26/68] o corpo de luz que ficaria cortado pela borda em algum quadro do plano sai do plano INTEIRO (a cabeça, os pés e as mãos, deitado ou de pé)
function corposDoPlano() { const key = _cena; if (_corpoCache[key]) return _corpoCache[key];
  const a = inicioPlano178(_t), b = fimPlano178(_t), fora = new Set(), n = Math.max(2, Math.round((b - a) * 15)), hz0 = cards.ezequiel.m.visible && TESTE !== 'corpoCabeca' ? [rostoCartao('ezequiel'), topoCartao('ezequiel')] : null;   /* [r4] (o caso corpoCabeca desliga esta escolha: CO3 precisa acusar) */   // (Ezequiel fica parado nos planos dos corpos: a cabeça dele deste quadro vale para o plano)
  const pts = [[0, 0], [0, 1.95], [-0.5, 0.92], [0.5, 0.92], [0, 0.95]].map(([x, y]) => V3(x * FIG_S, y * FIG_S, 0.17));
  for (let i = 0; i <= n; i++) { const tt = Math.min(b - 1e-3, a + (b - a) * i / n); _camSpec.f(tt);
    const hz = hz0 && (() => { const A = SPx(hz0[0]), B = SPx(hz0[1]); return A[2] > 1 ? null : { x: A[0], y: A[1], r: Math.hypot(A[0] - B[0], A[1] - B[1]) }; })();
    const vivos = [];
    FIGS.forEach((F, f) => { if (fora.has(f)) return; corpoPose(F, f, tt); let den = 0, fo = 0;
      for (const p of pts) { const W0 = F.G.localToWorld(p.clone()), q = proj(W0.x, W0.y, W0.z); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) den++; else fo++; }
      const S = corpoPts178(F), mb = margemBorda178(S);
      if (den && fo) fora.add(f);
      else if (mb !== null && mb < 0.005 && TESTE !== 'corpoCortado') fora.add(f);   // [r5] a SILHUETA inteira (com o brilho): qualquer parte dela a < 0,5% da borda (a AUDIT CO1 pede ≥ 0) tira o corpo do plano INTEIRO (a ponta que aparecia no canto do 18)
      else if (den && hz && corpoGap178(F, hz) < 0.035) fora.add(f);   // [r2] o corpo que chega a < 3,5% da cabeça de Ezequiel (a AUDIT CO3 pede 3%) sai do plano INTEIRO
      else if (mb !== null) vivos.push({ f, S, h: cabecaPx178(F), d: cam.position.distanceTo(F.G.position) }); });
    // [r5 · CC1/CC2] dois corpos à vista com vão < 1,5% (as silhuetas com o brilho: a AUDIT CC1 pede 1%) ou cabeças sólidas a < 3,5% (CC2 pede 3%): o mais LONGE da câmera sai do plano INTEIRO (o caso corpoCorpo desliga esta escolha)
    if (TESTE !== 'corpoCorpo') for (let i = 0; i < vivos.length; i++) for (let j = i + 1; j < vivos.length; j++) { const A = vivos[i], B = vivos[j]; if (fora.has(A.f) || fora.has(B.f)) continue;
      if (vaoCorpos178(A.S, B.S) < 0.015 || vaoCabecas178(A.h, B.h) < 0.035) fora.add(A.d > B.d ? A.f : B.f); } }
  _camSpec.f(_t); return (_corpoCache[key] = fora); }
let _corposVis = [];
function corpos(t) { if (t < 41.1) return; const fora = TESTE === 'corpoFatia' ? new Set() : corposDoPlano(); _corposVis = [];   // (o caso corpoFatia desliga a escolha do plano: CO1 precisa acusar)
  FIGS.forEach((F, f) => { if (fora.has(f)) { F.G.visible = false; return; } F.G.visible = true; const e = corpoPose(F, f, t);
    F.ms.nervos.material.opacity = e.kn; F.ms.carne.material.opacity = e.kc; F.ms.carne.scale.set(lerp(0.55, 1, e.kcl), 1, 1);
    F.ms.pele.material.opacity = e.kp; F.ms.sopro.material.opacity = 0.60 * e.ks; const lu = lerp(0.86, 1.0, e.ke); F.ms.pele.material.color.setRGB(lu, lu, lu); _corposVis.push(f); }); }
// ——— o VENTO (o espírito que sopra): riscos curvos branco-azulados (o fio azul por baixo dá contraste no céu claro), sempre de frente para a câmera e girados na direção
//     do movimento NA TELA; entram em _parts (a AUDIT acusa risco no rosto ou acima da cabeça) ———
const VENTO_CV = (() => { const c = canvas(512, 128), g = c.getContext('2d');
  for (const [dy, w, a] of [[-20, 9, 0.95], [6, 6, 0.7], [28, 4, 0.5]]) { for (const [cor, ww] of [[`rgba(60,110,190,${0.55 * a})`, w + 5], [`rgba(255,255,255,${a})`, w]]) {
      const gr = g.createLinearGradient(24, 0, 488, 0); gr.addColorStop(0, cor.replace(/[\d.]+\)$/, '0)')); gr.addColorStop(0.62, cor); gr.addColorStop(1, cor.replace(/[\d.]+\)$/, '0)'));
      g.strokeStyle = gr; g.lineWidth = ww; g.lineCap = 'round'; g.beginPath(); g.moveTo(24, 64 + dy + 12); g.quadraticCurveTo(256, 64 + dy - 26, 488, 64 + dy + 4); g.stroke(); } } return c; })();
const VENTO_TX = tex(VENTO_CV);
const VENTO = Array.from({ length: 48 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.25), new THREE.MeshBasicMaterial({ map: VENTO_TX, color: '#eef6ff', transparent: true, opacity: 0, depthWrite: false, fog: false })); m.visible = false; m.renderOrder = 6; scene.add(m); return m; });
let _vi = 0;
function vento(A, Bp, k, o, len = 1.6) { if (o <= 0.01 || k <= 0 || k >= 1) return null; const m = VENTO[_vi++]; if (!m) return null;
  const P = A.clone().lerp(Bp, k), qa = proj(A.x, A.y, A.z), qb = proj(Bp.x, Bp.y, Bp.z), ang = Math.atan2((qb[1] - qa[1]) * H, (qb[0] - qa[0]) * W);
  m.visible = true; m.position.copy(P); m.quaternion.copy(cam.quaternion); m.rotateZ(ang); m.userData.ang = ang; m.scale.set(len, len, 1); m.material.opacity = o * Math.sin(Math.PI * k); _parts.push(['vento', m]); return m; }
// uma RAJADA: n riscos de A para B (espalhados em volta da reta, cada um no seu ritmo), de t0 a t1
function rajada(t, A, Bp, t0, t1, n = 6, o = 1, esp = 0.8, len = 1.6, s0 = 1) { for (let i = 0; i < n; i++) { const s = s0 * 31 + i * 7, d = 0.55 + 0.3 * rnd(s), a = t0 + (t1 - t0 - d) * rnd(s * 2.3);
    const k = (t - a) / d; if (k <= 0 || k >= 1) continue; const off = V3((rnd(s * 3) - 0.5) * 2 * esp, (rnd(s * 5) - 0.5) * esp, (rnd(s * 7) - 0.5) * 2 * esp);
    vento(A.clone().add(off), Bp.clone().add(off.clone().multiplyScalar(0.5)), k, o, len * (0.8 + 0.4 * rnd(s * 9))); } }
// ——— a LUZ do Senhor no VALE (o feixe aprovado de 122/146 que desce de FORA do quadro até a POÇA): no FUNDO, à direita, atrás dos corpos — o mesmo lugar em todos os planos ———
const LUZ_V = V3(VX + 8.0, 1.06, -28.0);   // (à DIREITA do campo, no fundo: nos planos abertos ela fica AO LADO do exército, nunca atrás de uma cabeça)
// ——— a ROCHA das SEPULTURAS e a TERRA (x = 6400) ———
add(scene, new THREE.Mesh(box(44, 0.06, 80), toon('#ffffff', { map: chaoSeco(14) })), SEPX - 16, 0, -20, 0);                   // a terra seca diante da rocha
add(scene, new THREE.Mesh(box(130, 0.06, 130), toon('#ffffff', { map: capim('#9aae5a', 46) })), SEPX + 50, -0.02, -20, 0);      // o capim verde da TERRA (2 cm abaixo: regra 49)
const rochaTx = textura('#b49a78', g => { for (let i = 0; i < 380; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '236,222,196' : '110,90,66'},${.10 + rnd(i * 3) * .12})`; for (const ox of [-512, 0, 512]) for (const oy of [-512, 0, 512]) { g.beginPath(); g.ellipse(rnd(i * 7) * 512 + ox, rnd(i * 13) * 512 + oy, 8 + rnd(i) * 26, 5 + rnd(i + 1) * 12, rnd(i * 5) * 3, 0, 7); g.fill(); } } }, 1);   // [r7] cada mancha se repete do outro lado da borda do ladrilho (±512 px): sem a EMENDA vertical na parede do 29 (as mesmas manchas, nos mesmos lugares)
const ROCHA_X = SEPX - 4.0, ROCHA_F = -3.5;   // a face da rocha (z); a PORTA da sepultura no meio dela
{ const m = add(scene, new THREE.Mesh(box(18, 7.5, 5), toon('#ffffff', { map: rochaTx })), ROCHA_X, 3.75, ROCHA_F - 2.5, 0.05); m.material.map.repeat.set(4, 2);
  for (let i = 0; i < 6; i++) { const r = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(1.6 + rnd(i * 3) * 0.9, 0), pedraMat[i % 4]), ROCHA_X - 7.5 + i * 3.0, 7.3 + rnd(i * 5) * 0.4, ROCHA_F - 2.6 - rnd(i * 7) * 1.2, 0.04); r.scale.set(1.3, 0.55, 1); } }
const PORTA_CV = (() => { const c = canvas(256, 384), g = c.getContext('2d'); g.beginPath(); g.moveTo(30, 380); g.lineTo(30, 128); g.arc(128, 128, 98, Math.PI, 0); g.lineTo(226, 380); g.closePath();
  const gr = g.createRadialGradient(128, 250, 10, 128, 250, 230); gr.addColorStop(0, '#fffbe8'); gr.addColorStop(0.55, '#ffe8aa'); gr.addColorStop(1, '#ffd27c'); g.fillStyle = gr; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); return c; })();
const PORTA_S = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2.25), new THREE.MeshBasicMaterial({ map: tex(PORTA_CV), transparent: true, alphaTest: 0.05, fog: false })), ROCHA_X, 1.155, ROCHA_F + 0.012, 0);
const PEDRA_R = 1.15, PEDRA_G = new THREE.Group(); scene.add(PEDRA_G);
{ const tx = textura('#a8967a', g => { for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '230,218,196' : '96,80,60'},${.14 + rnd(i * 3) * .14})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 34, 6 + rnd(i + 1) * 16, rnd(i * 5) * 3, 0, 7); g.fill(); } g.strokeStyle = 'rgba(80,64,48,.55)'; g.lineWidth = 9; g.lineCap = 'round'; for (const [x0, y0, x1, y1, x2, y2] of [[120, 330, 200, 290, 250, 360], [330, 150, 380, 210, 350, 270], [180, 120, 230, 90, 300, 110]]) { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x1, y1, x2, y2); g.stroke(); } }, 1);   // [r2] rachaduras soltas, NUNCA um anel concêntrico (um anel atrás da cabeça lê como auréola)
  const m = add(PEDRA_G, new THREE.Mesh(cil(PEDRA_R, PEDRA_R, 0.38, 32), toon('#ffffff', { map: tx })), 0, 0, 0, 0.04); m.rotation.x = Math.PI / 2; }
const PEDRA_DX = 2.0;   // quanto a pedra ROLA para a direita (m)
function pedraEm(k) { const dx = PEDRA_DX * k; PEDRA_G.position.set(ROCHA_X + dx, PEDRA_R + 0.03, ROCHA_F + 0.24); PEDRA_G.rotation.set(0, 0, -dx / PEDRA_R); PEDRA_G.updateMatrixWorld(true); }
pedraEm(0);
const POCA_S = mkPoca();   // a poça de luz no chão diante da porta aberta
estrada(SEPX - 6, SEPX + 46, -1.6, 2.2);   // o caminho da porta até a aldeia
aldeia(SEPX + 24, -22, 1.0, 6); morros(SEPX + 20, -80, 6, 170);
// ——— o BROTO do recomeço (no chão seco do vale, junto de Ezequiel): haste e duas folhas verdes, contorno fino ———
const BROTO_G = new THREE.Group(); scene.add(BROTO_G); BROTO_G.visible = false;
{ const verde = toon('#5ea83c'); add(BROTO_G, new THREE.Mesh(cil(0.016, 0.022, 0.26, 8), verde), 0, 0.13, 0, 0.012);
  for (const s of [-1, 1]) { const f = add(BROTO_G, new THREE.Mesh(elipG(0.11, 0.025, 0.05, 12, 8), verde), s * 0.09, 0.25, 0, 0.012); f.rotation.z = s * 0.45; }
  add(BROTO_G, new THREE.Mesh(elipG(0.16, 0.035, 0.13, 14, 8), toon('#a07a48')), 0, 0.03, 0, 0.012); }
// ——— posições ———
const EZC = noCaminho(-4);                 // Ezequiel em CASA (no caminho de 146)
const EZ_A = [VX - 6.6, -8.3];             // Ezequiel CHEGA ao vale (04, 05)
const EZ_P = [VX - 4.3, -8.6];             // … anda no MEIO dos ossos (06: entre a 2ª e a 3ª fileira) e fica ali, à esquerda do campo, até o fim
const BROTO_P = [VX - 4.15, -9.3];          // o broto, junto dos pés dele (do lado do NORTE: entre ele e a câmera do 32)
// o EXÉRCITO: quem fica de pé no lugar de cada corpo (25 cartões do elenco, peles e roupas variadas; ninguém de turbante com nó, aviso de 21/12)
const ARMY_K = ['pv1', 'cort1', 'pv2', 'viz2', 'pub1', 'am2', 'd3', 'a1', 'pv3', 'viz1', 'homem', 'd1', 'mul1', 'pub2', 'esposa', 'am1', 'd4', 'velho', 'filho', 'a3', 'servo', 'eliacim', 'viz3', 'd5', 'anc1'];
const ARMY = Object.fromEntries(ARMY_K.map((k, i) => [k, PES_F(FIGS[i])]));
const G3 = ['cort1', 'pv2', 'am2'];        // a "casa de Israel" de perto (cort1 e pv2 na 1ª fileira, am2 entre eles na 2ª)
const SEED178 = { ezequiel: 3 }; ARMY_K.forEach((k, i) => { SEED178[k] = 11 + i * 6; }); Object.assign(SEED, SEED178);
// na ROCHA: onde o grupo sai da porta (29) e anda para a TERRA, à direita
const SAI_A = [ROCHA_X + 0.3, ROCHA_F + 2.6], SAI_B = [ROCHA_X + 2.1, ROCHA_F + 3.0], SAI_DX = 0.9;   // [r2] mais perto da câmera (z + 2,6…3,0, antes 0,8) e a câmera mais alta no 29: a cabeça passa sobre a rocha, nunca sobre a porta de luz nem sobre a pedra   // am2 na frente (sai da PORTA de luz), pv2 1,0 m atrás dele, na luz da porta
const A29 = [ROCHA_X + 4.0631, ROCHA_F + 2.3508], B29 = [ROCHA_X + 5.4131, ROCHA_F + 2.5808], D29 = [0.705, -0.475];   // [r4] o 29: am2 anda de A29 a B29 (para a DIREITA, rumo à terra verde), À DIREITA da pedra já rolada; pv2 0,85 m atrás dele, na linha da tela (câmera a −34°)
const VELHO29 = ['rochaQuina', 'rk1Exato', 'rk1Acima'].includes(TESTE);   // [r5] os casos da RK1 voltam à câmera REPROVADA da r4 (a quina da rocha a 1,7% da borda direita) e ao trajeto dela
const A29_V = [ROCHA_X + 4.3, ROCHA_F + 2.5], B29_V = [ROCHA_X + 5.65, ROCHA_F + 2.73];
const PEDRA29 = [ROCHA_X + 2.6, ROCHA_F + 2.0];   // (o caso pedraCabeca: am2 parado diante da BORDA da pedra rolada)
const EZ_S = [ROCHA_X + 0.5, ROCHA_F + 7.5];   // Ezequiel diante da rocha (28), na frente, de costas para ela (o quadro do alto mostra a pedra acima dele)   // Ezequiel diante da rocha (28), à esquerda da porta
// ——— poses (todas já aprovadas: de 122/127/132/146) ———
const FALA_D178 = { ...SOLTO_O, ...ikBaixo(1, 470, 610), concha: 'd' };
const FALA_E178 = { ...SOLTO_O, ...ikBaixo(-1, 130, 610), concha: 'e' };
// estado próprio [178] (zerado a cada quadro no render)
let _anda178 = null, _ergue178 = null, _rola178 = null, _ossosChave = null, _corposChave = null, _ventoChave = null, _amb178 = 'rua';

// a luz que sai da PORTA aberta (o brilho quente em volta do arco e a poça no chão diante dela)
let _portaGlow = null;   // [r2] o glow da porta (a AUDIT LZ2 mede o centro dele contra as cabeças)
function portaLuz(k) { if (k <= 0.01) return; _portaGlow = glowT('q', ROCHA_X, 1.25, ROCHA_F + 0.35, 2.4, 0.5 * k, 3.0); POCA_S.position.set(ROCHA_X, 0.05, ROCHA_F + 1.3); POCA_S.scale.set(1.5, 1.0, 1); POCA_S.visible = true; POCA_S.material.opacity = 0.7 * k; }
// [r2 · "Deus só como luz, nunca auréola"] a CONTRALUZ de 107 (contraluz(): o brilho em oval ATRÁS do cartão, centrado no peito e na cabeça) lia como halo/sol nascendo atrás de Ezequiel (25).
//   Aqui o brilho vem de UM LADO (deslocado 1,6 vezes a escala do cartão para a direita da câmera): ilumina o ombro e o fundo, nunca fica centrado atrás da cabeça (AUDIT LZ2).
//   (o caso luzCabeca volta ao brilho centrado de 107: LZ2 precisa acusar)
function contraluz178(k, o, lado = 1) { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, 640), 0.35), s = cards[k].m.scale.x;
  if (TESTE !== 'luzCabeca') P.addScaledVector(camR(), lado * 1.6 * s);
  glowT('p', P.x, P.y, P.z, 1.9 * s, 0.32 * o, 3.0 * s); glowT('p', P.x, P.y - 0.2, P.z, 2.6 * s, 0.18 * o, 3.4 * s); }
// as ONDAS de luz no chão (a PALAVRA do Senhor que chega aos ossos: o aprovado de 167, a voz como ondas que se abrem pelo chão a partir da poça)
const ONDA_CV = (() => { const c = canvas(512, 512), g = c.getContext('2d'), gr = g.createRadialGradient(256, 256, 0, 256, 256, 256);
  gr.addColorStop(0, 'rgba(255,226,140,0)'); gr.addColorStop(0.80, 'rgba(255,226,140,0)'); gr.addColorStop(0.88, 'rgba(255,238,176,0.95)'); gr.addColorStop(0.96, 'rgba(255,226,140,0)'); gr.addColorStop(1, 'rgba(255,226,140,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512); return c; })();
const ONDAS = Array.from({ length: 3 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: tex(ONDA_CV), transparent: true, opacity: 0, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -4 })); m.rotation.x = -Math.PI / 2; m.visible = false; scene.add(m); return m; });
function ondas(t, C, t0, n = 3, vel = 8, dt = 0.45, rMax = 32) { ONDAS.forEach((m, i) => { const r = (t - t0 - i * dt) * vel; if (i >= n || r <= 0.3 || r > rMax) return; m.visible = true; m.position.set(C.x, 0.05, C.z); m.scale.set(r / 0.88, r / 0.88, 1); m.material.opacity = 0.9 * (1 - r / rMax); }); }
// o VENTO que ENTRA em cada corpo de luz à vista (22): cada risco desce de cima e termina no peito do corpo entre 55,55 e 56,0 (\"entra\" 55,52)
function corpos178Vento(t) { for (const f of _corposVis) for (const j of [0, 1, 2]) { const F = FIGS[f], s = f * 5 + 3 + j * 41, a = 54.95 + 0.45 * rnd(s), k = (t - a) / 0.6; if (k <= 0 || k >= 1) continue;   // [r5] TRÊS riscos por corpo (antes um só, fino e curto: \"vento fraco\"), de ângulos diferentes, todos terminando no peito dele
    const Bp = V3(F.x + 0.12 * (j - 1), 0.35, F.z - 0.1), qb = proj(Bp.x, Bp.y, Bp.z); if (qb[2] > 1 || Math.abs(qb[0]) > 1 || Math.abs(qb[1]) > 1) continue; const A = Bp.clone().add(V3(1.4 + 0.8 * rnd(s * 3), 2.0 + 0.35 * j, -0.6 + 0.5 * (j - 1))); vento(A, Bp, k, 1, 2.1); } }   /* [r4] só nos corpos com o peito DENTRO do quadro; do LESTE e de cima (no 22, visto do norte, o vento chega pela ESQUERDA da tela e desce no peito do corpo, longe de Ezequiel, que fica à direita, no alto) */   // [r3] riscos maiores (1,3 → 1,8 m): o vento se vê descendo até o peito
let _ondas178 = null, _ventoEntra = false, _exercito178 = null, _triste178 = null, _broto178 = null;

// uma CORRENTE de vento contínua de A até C (os riscos saem em intervalos IGUAIS, sobrepostos: sempre há riscos dela à vista entre t0 + 0,3 s e t1; regra 198: só função de t)
function corrente(t, A, C, t0, t1, s0, d = 1.1, n = 10, o = 1, esp = 0.45, len = 1.5) { for (let i = 0; i < n; i++) { const a = t0 + (t1 - t0 - d) * i / (n - 1), k = (t - a) / d; if (k <= 0 || k >= 1) continue;
    const s = s0 * 53 + i * 11, off = V3((rnd(s * 3) - 0.5) * 2 * esp, (rnd(s * 5) - 0.5) * esp, (rnd(s * 7) - 0.5) * 2 * esp); vento(A.clone().add(off), C.clone().add(off.clone().multiplyScalar(0.3)), k, o, len * (0.85 + 0.3 * rnd(s * 9))); } }
// [178] quem do exército fica INTEIRO fora do quadro em TODOS os quadros do plano não é desenhado (nada muda na tela; evita a conta de projeção de um cartão atrás
//   ou ao lado da câmera nas checagens de rosto). Decidido por PLANO, com todos os quadros (regras 26/165)
const _foraCache = {};
function foraDoPlano(ks) { const key = _cena; if (_foraCache[key]) return _foraCache[key];
  const a = inicioPlano178(_t), b = fimPlano178(_t), n = Math.max(2, Math.round((b - a) * 10)), dentro = new Set();
  for (let i = 0; i <= n; i++) { const tt = Math.min(b - 1e-3, a + (b - a) * i / n); _camSpec.f(tt);
    for (const k of ks) { if (dentro.has(k)) continue; const [x, z] = ARMY[k]; for (const y of [0.1, 0.9, 1.7]) for (const s of [-0.45, 0, 0.45]) { const R = camR(), q = proj(x + R.x * s, y, z + R.z * s); if (q[2] < 1 && q[2] > -1 && Math.abs(q[0]) <= 1.05 && Math.abs(q[1]) <= 1.05) dentro.add(k); } } }
  // [r5 · FT1] quem ficaria CORTADO pela borda de CIMA (parte do corpo no quadro, o resto acima dele: a barra da roupa de um figurante no topo do 26) em QUALQUER quadro (30 por segundo) sai do plano INTEIRO; nunca quem é do _foco ou do _grupo
  const cortado = new Set(); if (TESTE !== 'topoCortado') { const ex = new Set([...(_foco || []), ...(_grupo ? _grupo.ks : [])]), n2 = Math.max(2, Math.round((b - a) * 30));
    for (let i = 0; i <= n2; i++) { const tt = Math.min(b - 1e-3, a + (b - a) * i / n2); _camSpec.f(tt);
      for (const k of ks) { if (ex.has(k) || cortado.has(k)) continue; const [x, z] = ARMY[k]; let den = 0, ac = 0;
        for (const y of [0, 0.5, 1.0, 1.5, 1.9]) for (const s of [-0.45, 0, 0.45]) { const R = camR(), q = proj(x + R.x * s, y, z + R.z * s); if (q[2] > 1) continue; if (Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) den++; else if (q[1] > 1) ac++; }
        if (den && ac) cortado.add(k); } } }
  _camSpec.f(_t); return (_foraCache[key] = new Set(ks.filter(k => !dentro.has(k) || cortado.has(k)))); }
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
  _parabola = false; _carrega = null; _semBronca = null; _cochicha = null; _semGraca = null; _arrepende = null; _festa = null; _ovProt = null; _pegaOv = null; MESA_RG.visible = false;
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
  MESA_G.visible = false; REBANHO.forEach(a => a.G.visible = false); OVELHA_P.G.visible = false; CAJADO3.visible = false; PATAS.visible = false; MAO3.forEach(m => m.g.visible = false); _pernasP = null; _kpPega = 0;
  // [122/127/132/142/146] o estado do quadro (nada vem do quadro anterior: regra 198); as peças das outras histórias nunca aparecem nesta
  MANTO.m.visible = false; MANTO.m.material.opacity = 1; _mantoDe = null; _mantoMao = null; _mantoMesa = false; CHAVE_G.visible = false; _chaveDe = null; _chaveMesa = false; _faiscas = [];
  TRONO_G.visible = false; ESTACA.visible = false; ESTACA_W.visible = false; estaca(1); portaAbre(-1, 0); portaAbre(1, 0);
  _faiscaArgs = null; _feixe = null; _luzFala = false; _luzPara = null; _tira = null; _veste = null; _pegaChave = null; _portaG = null; _estacaK = null; _cabisbaixo = null; _confia = null; _ombroK = null; _peito122 = null;
  _ergue146 = null; _volta146 = null; _alivio146 = null; _pera146 = null; _dedo146 = null; _longe146 = null; _novo146 = null; BANCAS.visible = false; POCA_H.visible = false; POCA_A.visible = false; POCA_C.visible = false; POCA_A.rotation.set(-Math.PI / 2, 0, 0); POCA_C.rotation.set(-Math.PI / 2, 0, 0);
  // [178] o estado próprio do quadro: ossos, corpos de luz, vento, ondas, a pedra, a poça da porta, o broto
  OSSO_IM.forEach(m => { m.visible = m.userData.ink.visible = false; }); FIGS.forEach(F => { F.G.visible = false; }); VENTO.forEach(m => { m.visible = false; }); _vi = 0; ONDAS.forEach(m => { m.visible = false; });
  POCA_S.visible = false; BROTO_G.visible = false; pedraEm(0); PORTA_S.visible = true; _portaGlow = null;
  _anda178 = null; _ergue178 = null; _rola178 = null; _ossosChave = null; _corposChave = null; _ventoChave = null; _ossosVis = 0; _corposVis = []; _exercito178 = null; _triste178 = null; _broto178 = null; _ondas178 = null; _ventoEntra = false;
  const C8 = CORTES178;
  const iP = C8.filter(c => c <= t + 1e-9).length;   // a ordem do plano (1..33: o 23 são dois, 23a e 23b)
  const vale = ![1, 2, 3, 29, 30, 31].includes(iP); _amb178 = vale || iP >= 29 ? 'vale' : 'rua'; amb(_amb178);
  const luzVe = (a, b) => { if (t >= a && t < b) _luzFala = true; };   // o Senhor FALA: a luz dele à vista (a AUDIT L1 mede o ganho no pixel: ≥ 40, regra 42)
  const fT2 = (a, b) => fala(t, a, b, 'falaTriste', 'sad');
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');
  let luzFeita = false;
  // a luz do Senhor (o feixe de 122/146 que desce de FORA do quadro até a POÇA no chão): a coluna só no plano em que o eixo dela entra no quadro (luzNoPlano, regra 26)
  const LG146 = 1.1, luzEm = (P, o, kp) => { luzFeita = true; if (luzNoPlano(P)) feixeEm(V3(P.x, P.y - FEIXE_DY146, P.z), FEIXE_O * o, 1, null, LG146); POCA_H.position.set(P.x, 0.045, P.z + 0.1); POCA_H.scale.set(1.15, 0.75, 1); POCA_H.visible = kp > 0.01; POCA_H.material.opacity = 0.75 * kp * Math.min(1, o); };
  const luzV = (o = 1) => luzEm(LUZ_V, o, 1);
  const EZ = (p, Q = EZ_P) => P_('ezequiel', Q[0], Q[1], p);
  const lin = (a, d) => clamp((t - a) / d);   // passo de velocidade CONSTANTE (regra 10: nunca o passo parado no começo e no fim do ease)
  const exercito = (p = {}, base = {}) => { const v = grupo(ARMY, { luz: L, base: { e: 'serenoN', look: 0, ...base }, p }); for (const k of foraDoPlano(ARMY_K)) if (cards[k].m.visible) { cards[k].m.visible = false; delete _pose[k]; } return v; };
  const brilhoAtras = (k, o) => { if (o <= 0.01 || !cards[k].m.visible) return; const P = atras(poseCartao(k, 300, 600), 0.3), s = cards[k].m.scale.x; glowT('q', P.x, P.y, P.z, 1.5 * s, 0.30 * o, 2.4 * s); };
  // a POEIRA seca levantada rente ao chão (de 091: o fumo cor de areia), de A para B
  const poeira = (a, d, A, Bp, n = 5, s = 0.9, o = 0.55) => { for (let i = 0; i < n; i++) { const k = (t - a - i * 0.12) / d; if (k <= 0 || k >= 1) continue; const P = A.clone().lerp(Bp, k); fumo(P.x + 0.3 * Math.sin(i * 2.1), 0.25 + 0.25 * k + 0.08 * i, P.z + 0.2 * Math.cos(i * 1.7), s * (0.7 + 0.6 * k), o * Math.sin(Math.PI * k), '#e8d2a4'); } };
  if (t < C8[1]) {
    // ——— 01 · "ezequiel tá na dele,": EZEQUIEL em casa (o caminho de 146, capim verde), sossegado, de meio corpo; nenhuma luz ainda ———
    _cena = '01 na dele'; _foco = ['ezequiel']; _alt = 0.40; _prot = 'ezequiel';
    const al = [EZC[0], 1.1, EZC[1]]; camMove(t, 0, C8[1], pos(al, -24, 4.6, 0.25), pos(al, -21, 4.4, 0.25), al, al, 38);
    EZ({ e: 'serenoN', look: -0.35, cabeca: -3 }, EZC);
  } else if (t < C8[2]) {
    // ——— 02 · "e do nada a mão do senhor vem sobre ele": mais aberto, outro ângulo, câmera FIXA. Em "mão" (2,48) o FEIXE de luz do Senhor (o de 122/146, sem mão
    //      desenhada: regras 141/150/161) desce de FORA do quadro por TRÁS dele e chega nele em "vem sobre ele" (3,20–4,08), com a POÇA nos pés (regra 61);
    //      ele ERGUE o rosto para a luz, maravilhado (olhos abertos, regra 71) ———
    _cena = '02 mao'; _foco = ['ezequiel']; _alt = 0.25;
    const al = [EZC[0], 1.0, EZC[1]]; camAt(pos(al, 18, 8.2, 0.9), al, 38);
    const kd = ease(t, 2.48, 3.55), ku = ease(t, 3.2, 3.7);
    EZ({ e: t < 2.7 ? 'serenoN' : 'perplexo', look: lerp(-0.35, 0.15, ku), cabeca: lerp(-3, 1, ku), ergue: 0.26 * ku }, EZC);
    if (t >= 2.48) { feixeEm(atras(V3(EZC[0], 0, EZC[1]), 0.2), FEIXE_O * ease(t, 2.48, 2.8), kd, 'ezequiel');   /* [r4] o feixe DELE desce até o CHÃO atrás dele (a base na poça, não no peito): uma coluna lisa da cabeça aos pés, sem o bulbo amarelo em volta da cabeça que lia 'aura' */ if (TESTE === 'feixeAlheio' && _feixe) _feixe.k = 'alheio'; const kp = ease(t, 3.3, 3.7); POCA_H.position.set(EZC[0], 0.045, EZC[1] + 0.1); POCA_H.scale.set(1.15, 0.75, 1); POCA_H.visible = kp > 0.01; POCA_H.material.opacity = 0.75 * kp; }
    luzFeita = true;
    if (t >= 3.7) _ergue178 = { k: 'ezequiel' };
  } else if (t < C8[3]) {
    // ——— 03 · "e o espírito leva ele pra um": câmera FIXA de frente; o VENTO (riscos de luz branco-azulados) envolve Ezequiel e o LEVA para a DIREITA (≥ 1/3 da
    //      largura: regras 10/38); a luz que estava sobre ele se recolhe (sobe e apaga), nunca fica sobre a cabeça ———
    _cena = '03 leva'; _foco = ['ezequiel']; _alt = 0.25; _dirKey = 'leva';
    const al = [EZC[0] + 0.95, 1.0, EZC[1]]; camAt(pos(al, 0, 7.6, 0.8), al, 38);
    const q = lin(4.45, 1.1), x = lerp(EZC[0], EZC[0] + 1.9, q);
    EZ({ e: 'perplexo', look: 0.4, cabeca: 2, ergue: 0.12, ...(q > 0 && q < 1 ? passo(t, 7.0) : {}) }, [x, EZC[1]]);
    _partida = { ezequiel: proj(x, 1.0, EZC[1])[0] };
    { const o = 1 - ease(t, 4.30, 4.75); if (o > 0.01) { POCA_H.position.set(EZC[0], 0.045, EZC[1] + 0.1); POCA_H.scale.set(1.15, 0.75, 1); POCA_H.visible = true; POCA_H.material.opacity = 0.75 * o; } }   // [178] a luz se recolhe: só a poça se apaga (a coluna nunca fica sobre a cabeça, regras 13/128)
    luzFeita = true;
    rajada(t, V3(x - 1.7, 0.55, EZC[1] + 0.45), V3(x + 1.7, 0.75, EZC[1] + 0.45), 4.30, C8[3], 10, 1, 0.45, 1.25, 3);
    _ventoChave = { a: 4.36, b: 5.12 };
  } else if (t < C8[4]) {
    // ——— 04 · "vale lotado de ossos,": o VALE seco, plano GERAL do alto (só SITUA: regra 7): o chão cheio de OSSOS espalhados, os morros secos dos lados e ao fundo,
    //      a luz do Senhor lá no fundo; Ezequiel CHEGA pela esquerda, andando para a direita (a mesma direção do 03: regra 104) e para ———
    _cena = '04 vale'; _foco = ['ezequiel']; _alt = 0.10;
    const al = [VX - 11.17, 4.00, -4.88]; camMove(t, C8[3], C8[4], pos(al, -48, 7.42, 3.0), pos(al, -47, 7.3, 3.0), al, al, 40);
    const q = lin(C8[3], 1.1), x = lerp(EZ_A[0] - 1.3, EZ_A[0], q);
    EZ({ e: 'perplexo', look: 0.4, cabeca: 3, ...(q < 1 ? passo(t, 6.4) : {}) }, [x, EZ_A[1]]);
    _ossosChave = { a: 6.88, b: 7.36, min: 0.25 };
  } else if (t < C8[5]) {
    // ——— 05 · "tudo espalhado e sequíssimo.": do alto, mais perto: os ossos ESPALHADOS pelo chão seco; Ezequiel olha para eles, perplexo, e baixa o rosto;
    //      em "sequíssimo" (8,56) um sopro de POEIRA seca passa rente ao chão por cima dos ossos ———
    _cena = '05 espalhado'; _foco = ['ezequiel']; _alt = 0.25;
    const al = [VX - 5.50, 1.00, -9.30]; camAt(pos(al, -64, 7.42, 3.0), al, 40);
    EZ({ e: 'perplexo', look: 0.4, cabeca: 3, queixo: 0.18 * ease(t, 7.6, 8.1) }, EZ_A);
    poeira(8.45, 1.1, V3(EZ_A[0] + 3.4, 0, EZ_A[1] - 2.2), V3(EZ_A[0] + 1.4, 0, EZ_A[1] + 0.4), 5, 0.9, 0.5);
    _ossosChave = { a: 7.68, b: 8.24, min: 0.15 };
  } else if (t < C8[6]) {
    // ——— 06 · "aí deus faz ele andar no meio daquilo": câmera FIXA; Ezequiel ANDA no meio dos ossos, da esquerda para a direita (≥ 1/3 da largura, regras 10/38);
    //      a luz do Senhor no fundo, à direita ———
    _cena = '06 andar'; _foco = ['ezequiel']; _alt = 0.25; _dirKey = 'anda';
    const al = [VX - 5.53, 1.75, -8.39]; camAt(pos(al, -52, 7.90, 1.25), al, 36);
    const q = lin(10.2, 1.4), x = lerp(EZ_A[0], EZ_P[0], q), z = lerp(EZ_A[1], EZ_P[1], q);
    EZ({ e: t < 10.6 ? 'perplexo' : 'serenoN', look: 0.4, cabeca: 2, queixo: 0.1, ...(q > 0 && q < 1 ? passo(t, 6.6) : {}) }, [x, z]);
    _partida = { ezequiel: proj(x, 1.0, z)[0] };
  } else if (t < C8[7]) {
    // ——— 07 · "e pergunta bem direto:": Ezequiel PARADO no meio dos ossos; em "pergunta" (11,84) ele VIRA a cabeça e as pupilas para a LUZ do Senhor, que fala (à direita,
    //      no fundo: a coluna dentro do quadro) ———
    _cena = '07 pergunta'; _foco = ['ezequiel']; _alt = 0.30;
    const al = [VX - 4.05, 1.66, -9.66]; camMove(t, C8[6], C8[7], pos(al, -40, 7.96, 0.84), pos(al, -39, 7.85, 0.84), al, al, 38);
    const kv = ease(t, 11.85, 12.35);
    EZ({ e: 'serenoN', look: lerp(0.1, 0.6, kv), cabeca: lerp(0, 5, kv), ergue: 0.14 * kv });
    _olhar = { k: 'ezequiel', lado: 1, a: 11.85, b: 12.35 };
    luzV(); luzVe(11.84, 99);
  } else if (t < C8[8]) {
    // ——— 08 · "'filho do homem, esses ossos aí vão viver?'": o Senhor (a luz, no fundo) pergunta; os OSSOS na frente, Ezequiel no meio deles; em "esses ossos" (14,56)
    //      ele OLHA para os ossos (baixa o rosto) ———
    _cena = '08 viver'; _foco = ['ezequiel']; _alt = 0.25;
    const al = [VX - 3.60, 1.85, -8.97]; camMove(t, C8[7], C8[8], pos(al, -24, 7.61, 2.47), pos(al, -23, 7.5, 2.47), al, al, 38);
    const ko = ease(t, 14.5, 14.95);
    EZ({ e: t < 14.5 ? 'serenoN' : 'perplexo', look: lerp(0.6, 0.35, ko), cabeca: lerp(5, 2, ko), ergue: 0.14 * (1 - ko), queixo: 0.2 * ko });
    luzV(); luzVe(13.46, 99);
    _ossosChave = { a: 14.56, b: 15.04, min: 0.10 };
  } else if (t < C8[9]) {
    // ——— 09 · "e ezequiel só manda: 'senhor deus, tu que sabe'.": Ezequiel de perto (≥ 40%), as DUAS PALMAS abertas para cima (o "não sei: tu sabes" de 122/146),
    //      o rosto erguido para a luz (à direita, fora do quadro), a fala serena de olhos abertos ———
    _cena = '09 sabe'; _foco = ['ezequiel']; _alt = 0.40; _prot = 'ezequiel';
    closeA(EZ_P, C8[8], C8[9], 25, 28, 3.5, 3.3, 1.3, 36, 0.05);
    const kp = ease(t, 17.1, 17.6);
    EZ({ e: t < 17.3 ? 'perplexo' : fN(17.97, 20.08), look: 0.5, cabeca: 4, ergue: 0.2, ...angCaminho(SOLTO_O, SERIO, kp) }); if (t >= 17.97) _falam.push('ezequiel');
  } else if (t < C8[10]) {
    // ——— 10 · "então deus: 'profetiza pra eles:'": a LUZ do Senhor fala (no fundo, à direita); Ezequiel ouve e, em "profetiza" (21,20), ACENA que sim e VIRA o rosto
    //      para os ossos (para baixo, à direita) ———
    _cena = '10 profetiza'; _foco = ['ezequiel']; _alt = 0.30;
    const al = [VX - 3.46, 1.66, -9.29]; camMove(t, C8[9], C8[10], pos(al, -24, 7.96, 0.84), pos(al, -23, 7.85, 0.84), al, al, 38);
    const kb = ease(t, 21.3, 21.8), kp = ease(t, 20.2, 20.6);
    EZ({ e: 'serenoN', look: lerp(0.55, 0.4, kb), cabeca: lerp(4, 2, kb), ergue: 0.18 * (1 - kb), queixo: 0.16 * kb, aceno: 4 * pulso(t, 21.2, 0.6), ...angCaminho(SERIO, SOLTO_O, kp) });
    luzV(); luzVe(C8[9], 99);
  } else if (t < C8[11]) {
    // ——— 11 · "ossos secos, ouçam a palavra do senhor…": do alto, os OSSOS na frente; a PALAVRA do Senhor = ONDAS de luz que saem da poça (no fundo) e passam pelo chão
    //      por baixo dos ossos (o aprovado de 167: a voz como ondas no chão, sem letra); os ossos BRILHAM quando a onda passa ———
    _cena = '11 oucam'; _foco = ['ezequiel']; _alt = 0.25;
    const al = [VX - 4.68, 1.85, -9.49]; camMove(t, C8[10], C8[11], pos(al, -40, 7.42, 3.0), pos(al, -39, 7.3, 3.0), al, al, 40);
    EZ({ e: 'serenoN', look: 0.4, cabeca: 2, queixo: 0.16 });
    luzV(); luzVe(C8[10], 99);
    ondas(t, LUZ_V, 23.9, 3, 9.0, 0.5, 34);
    _ondas178 = { a: 23.96, b: 25.0 };
  } else if (t < C8[12]) {
    // ——— 12 · "eu vou pôr espírito em vocês; vai ter": o Senhor promete: um SOPRO de vento (o espírito) gira por cima dos ossos, sem tocar neles (ainda é promessa);
    //      Ezequiel olha, maravilhado ———
    _cena = '12 por'; _foco = ['ezequiel']; _alt = 0.30;
    const al = [VX - 3.60, 1.85, -8.97]; camMove(t, C8[11], C8[12], pos(al, -24, 7.2, 2.4), pos(al, -25, 7.1, 2.4), al, al, 38);
    EZ({ e: t < 26.3 ? 'serenoN' : 'perplexo', look: 0.5, cabeca: 3, ergue: 0.12 * ease(t, 26.0, 26.5) });   // (começa como acabou o 11 e se espanta DENTRO do plano: regra 81)
    luzV(); luzVe(C8[11], 99);
    rajada(t, V3(VX - 1.6, 1.5, -10.6), V3(VX + 1.8, 1.3, -11.4), 25.95, 27.9, 8, 0.95, 0.6, 1.3, 12);
    _ventoChave = { a: 26.04, b: 26.72 };
  } else if (t < C8[13]) {
    // ——— 13 · "nervo, carne, pele, e vocês vão viver'.": Ezequiel de perto (≥ 40%), ouvindo a promessa: a luz do Senhor por TRÁS dele (contraluz, regras 13/128);
    //      em "viver" (30,88) o rosto se ABRE num sorriso de esperança ———
    _cena = '13 viver'; _foco = ['ezequiel']; _alt = 0.40; _prot = 'ezequiel';
    closeA(EZ_P, C8[12], C8[13], 32, 30, 3.6, 3.4, 1.3, 36, 0.05);
    EZ({ e: t < 30.9 ? 'perplexo' : 'alegre', look: 0.45, cabeca: 3, ergue: 0.16 });
    contraluz178('ezequiel', 3.0, -1); luzV(); luzVe(C8[12], 99);   // [r3] o brilho de lado (como no 25), mais forte: a luz do Senhor se vê (L1 ≥ 40; com 2,2 dava 36,5) sem ficar centrada atrás da cabeça (LZ2)
  } else if (t < C8[14]) {
    // ——— 14 · "ezequiel fala exatamente isso e, na hora,": Ezequiel FALA aos ossos: a palma aberta PARA CIMA estendida para eles (à direita), a fala serena ———
    _cena = '14 fala'; _foco = ['ezequiel']; _alt = 0.30;
    const al = [VX - 4.30, 1.94, -8.92]; camMove(t, C8[13], C8[14], pos(al, -68, 7.98, 0.56), pos(al, -66, 7.85, 0.56), al, al, 38);
    const kp = ease(t, 31.9, 32.4);
    EZ({ e: t < 32.3 ? 'alegre' : fN(31.84, 34.96), look: 0.45, cabeca: 2, queixo: 0.1, ...angCaminho(SOLTO_O, FALA_D178, kp) }); _falam.push('ezequiel');
  } else if (t < C8[15]) {
    // ——— 15 · "começa um barulho, um tremor, e": do alto, os ossos TREMEM no lugar (o chão estremece: a câmera treme de leve), sobe POEIRA; Ezequiel se ASSUSTA
    //      (choque, olhos abertos) e recolhe a palma ———
    _cena = '15 tremor'; _foco = ['ezequiel']; _alt = 0.25;
    const al = [VX - 3.29, 0.74, -8.08]; camMove(t, C8[14], C8[15], pos(al, -80, 7.06, 3.76), pos(al, -79, 6.95, 3.76), al, al, 40);
    { const kt = ease(t, 35.45, 35.8) * (1 - ease(t, 36.9, 37.15)); if (kt > 0) { cam.position.x += 0.035 * kt * Math.sin(t * 47); cam.position.y += 0.03 * kt * Math.sin(t * 39 + 1); cam.updateMatrixWorld(); } }
    const kd = ease(t, 35.1, 35.5);
    EZ({ e: t < 35.4 ? 'serenoN' : 'choque', look: 0.4, cabeca: 2, queixo: 0.12, ...angCaminho(FALA_D178, SOLTO_O, kd) });
    poeira(35.5, 1.4, V3(VX - 1.9, 0, -7.6), V3(VX - 0.6, 0, -7.4), 4, 0.8, 0.45);   /* [r6] a 1ª nuvem sobe à DIREITA da cabeça de Ezequiel (antes de z −8,6 a −10,4: passava atrás do capuz e lia como halo, revisão 2 c) */ poeira(36.2, 0.9, V3(VX - 0.2, 0, -6.4), V3(VX + 0.9, 0, -8.2), 3, 0.7, 0.4);
    _ossosChave = { a: 35.44, b: 37.04, min: 0.15 };
  } else if (t < C8[16]) {
    // ——— 16 · "os ossos vão se juntando cada um no seu lugar;": do alto, perto: cada osso PULA para o SEU lugar e eles formam os corpos deitados (espinha, ombros,
    //      quadril, braços, pernas: nenhuma caveira); Ezequiel olha, de olhos arregalados ———
    _cena = '16 juntando'; _foco = ['ezequiel']; _alt = 0.25;
    const al = [VX - 4.52, -0.50, -7.76]; camMove(t, C8[15], C8[16], pos(al, -60, 7.42, 3.0), pos(al, -59, 7.3, 3.0), al, al, 40);
    EZ({ e: 'choque', look: 0.45, cabeca: 3, queixo: 0.14 });
    _ossosChave = { a: 37.45, b: 39.9, min: 0.15 };
  } else if (t < C8[17]) {
    // ——— 17 · "ele olha e já tem nervos, carne, pele…": Ezequiel OLHA (40,32: a cabeça e as pupilas para o corpo deitado mais perto, à direita, embaixo) e o corpo
    //      ganha NERVOS (41,20: fios de luz ao longo dos ossos), CARNE (41,92: o brilho quente e macio que enche a forma) e PELE (42,60: a silhueta de luz lisa) ———
    _cena = '17 pele'; _foco = ['ezequiel']; _alt = 0.25;
    const al = [VX - 3.6, 0.3, -9.8]; camAt(pos(al, 150, 4.2, 2.6), al, 44);   // [r4] do NORTE, de cima: o corpo 7 deitado em PRIMEIRO PLANO (560×626 px na tela; antes o maior tinha ~150 px) e Ezequiel atrás dele, olhando: os NERVOS, a CARNE e a PELE se veem (antes só 1,75% da tela mudava em "carne"); outro ângulo e outro tamanho que o 16 (sem jump cut)
    const ko = ease(t, 40.3, 40.75);
    EZ({ e: t < 40.7 ? 'choque' : 'perplexo', look: lerp(0.1, 0.6, ko), cabeca: lerp(0, 5, ko), queixo: 0.2 * ko });
    _olhar = { k: 'ezequiel', lado: 1, a: 40.3, b: 40.75 };
    _corposChave = { a: 41.2, b: 43.3, min: 0.12 };
  } else if (t < C8[18]) {
    // ——— 18 · "mas tá tudo sem fôlego ainda.": do alto, aberto: os corpos de luz deitados, PARADOS (nada respira ainda); Ezequiel espera, perplexo ———
    _cena = '18 folego'; _foco = ['ezequiel']; _alt = 0.25;   // [r5] antes 0,17 (Ezequiel com 20% da altura): o contrato pede ≥ 25% (a isenção do plano geral não vale: é o plano do \"mas\" da narração)
    const al = [VX - 3.53, 0.64, -6.6]; camMove(t, C8[17], C8[18], pos(al, -4, 5.0, 3.6), pos(al, -3, 4.9, 3.6), al, al, 40);   // [r5] a câmera chega mais perto (d 6,7 → 5,0) e o alvo recua 1,6 m: Ezequiel com 28% da altura, os corpos parados à vista, nenhuma silhueta na borda de cima (a ponta da 4ª no canto sup. direito foi tirada pela CO1 da silhueta inteira)
    EZ({ e: 'perplexo', look: 0.45, cabeca: 3, queixo: 0.12 });
  } else if (t < C8[19]) {
    // ——— 19 · "aí deus vira e manda: 'profetiza pro espírito:": a LUZ do Senhor fala de novo (no fundo); Ezequiel olha para ela e, em "profetiza" (47,60), ACENA que sim ———
    _cena = '19 manda'; _foco = ['ezequiel']; _alt = 0.30;
    const al = [VX - 3.46, 1.66, -9.29]; camMove(t, C8[18], C8[19], pos(al, -24, 7.96, 0.84), pos(al, -25, 7.85, 0.84), al, al, 38);
    EZ({ e: t < 47.2 ? 'perplexo' : 'serenoN', look: 0.55, cabeca: 4, ergue: 0.16, aceno: 4 * pulso(t, 47.6, 0.6) });
    luzV(); luzVe(C8[18], 99);
  } else if (t < C8[20]) {
    // ——— 20 · "vem dos quatro ventos e sopra nesses mortos',": do alto: Ezequiel ergue a palma para o alto, para os ventos; o VENTO chega dos QUATRO lados do quadro
    //      (esquerda, direita, fundo e frente) e SOPRA por cima dos corpos de luz ———
    _cena = '20 ventos'; _foco = ['ezequiel']; _alt = 0.25;
    const al = [VX - 4.0, 0.9, -7.6]; camAt(pos(al, 0, 5.2, 3.0), al, 40);
    const kp = ease(t, 49.3, 49.8);
    EZ({ e: 'serenoN', look: 0.45, cabeca: 3, ergue: 0.14, ...angCaminho(SOLTO_O, FALA_D178, kp) });
    // (as quatro correntes nascem nas QUATRO bordas do quadro — esquerda, direita, alto e baixo — e vão para o mesmo ponto do campo de corpos, à direita de Ezequiel)
    const C = V3(VX - 2.0, 0.9, -11.5), qc = proj(C.x, C.y, C.z), naBorda = (xn, yn, yPl) => { const P = V3(xn, yn, 0.5).unproject(cam), d = P.sub(cam.position).normalize(), k = (yPl - cam.position.y) / d.y; return cam.position.clone().addScaledVector(d, k); };
    const qz = (xn, yn) => { const P = V3(xn, yn, qc[2]).unproject(cam); return P; };
    corrente(t, qz(-1.25, qc[1]), C, 49.3, C8[20], 0);    // da ESQUERDA
    corrente(t, qz(1.25, qc[1]), C, 49.35, C8[20], 1);    // da DIREITA
    corrente(t, qz(qc[0], 1.25), C, 49.4, C8[20], 2);     // do ALTO
    corrente(t, naBorda(qc[0], -1.15, 0.5), C, 49.45, C8[20], 3);   // de BAIXO (rente ao chão)
    _ventoChave = { a: 49.68, b: 51.04 };
  } else if (t < C8[21]) {
    // ——— 21 · "e ezequiel obedece de novo.": Ezequiel de perto (≥ 40%), FALA ao vento, a palma aberta para cima estendida (à direita); o vento passa atrás dele ———
    _cena = '21 obedece'; _foco = ['ezequiel']; _alt = 0.40; _prot = 'ezequiel';
    closeA(EZ_P, C8[20], C8[21], 20, 23, 3.6, 3.4, 1.3, 36, 0.05);
    EZ({ e: fN(52.40, 54.04), look: 0.45, cabeca: 3, ergue: 0.14, ...FALA_D178 }); _falam.push('ezequiel');
    { const P = cards.ezequiel.m.position, R = camR(), Bk = atras(V3(P.x, 0, P.z), 1.6); rajada(t, Bk.clone().addScaledVector(R, -2.6).setY(2.3), Bk.clone().addScaledVector(R, 2.6).setY(2.0), 52.3, C8[21], 6, 0.9, 0.3, 1.2, 31); }
  } else if (t < C8[22]) {
    // ——— 22 · "pronto, o espírito entra neles,": do alto: o vento DESCE e ENTRA em cada corpo de luz (cada risco termina no peito de um corpo) e eles ACENDEM ———
    _cena = '22 entra'; _foco = ['ezequiel']; _alt = 0.25;
    const al = [VX - 3.6, 0.3, -8.0]; if (TESTE === 'corpoCabeca') { const a0 = [VX - 4.42, -0.64, -8.65]; camMove(t, C8[21], C8[22], pos(a0, -52, 6.13, 5.14), pos(a0, -51, 6.05, 5.14), a0, a0, 40); } else camAt(pos(al, 60, 6.0, 3.6), al, 44);   // [r7] de LADO: o corpo de luz 4 deitado, inteiro e comprido (cabeça, braços e pernas) em PRIMEIRO PLANO (do lado da cabeça, como na r4–r6, ele lia como 'mão espalmada'), e Ezequiel atrás dele, no alto; é o MESMO corpo que levanta no 23a. (r4) nenhum corpo acima da cabeça dele (o vão é de 62% da largura; antes uma silhueta ficava a ~1% do capuz e, com r2, nenhum corpo ficava no quadro: CO2 0%); o vento que ENTRA no peito do corpo se vê grande
    EZ({ e: t < 54.7 ? 'serenoN' : 'perplexo', look: 0.45, cabeca: 3, ergue: 0.14 * (1 - ease(t, 54.3, 54.8)), queixo: 0.12 * ease(t, 54.3, 54.8), ...angCaminho(FALA_D178, SOLTO_O, ease(t, 54.25, 54.75)) });   // (a palma do 21 desce DENTRO do plano: regra 81)
    _ventoEntra = true;
    _corposChave = { a: 55.5, b: 56.3, min: 0.12 };
  } else if (t < C8[23]) {
    // ——— 23a · "eles vivem e levantam": de PERTO, de frente: os corpos de luz da fileira da FRENTE respiram (56,80) e LEVANTAM do chão (57,06–57,91: giram em torno
    //      dos pés até ficar DE PÉ; o topo sobe ≥ 15% da tela: regra 63, LV1); Ezequiel, ao lado, maravilhado ———
    _cena = '23a levantam'; _foco = ['ezequiel']; _alt = 0.25;
    const al = [VX - 2.6, 0.55, -7.5]; camAt(pos(al, 29, 5.5, 1.95), al, 46);   // [r7] o corpo 4 (fileira 1), grande, à direita, sem encostar em Ezequiel (inteiro, à esquerda)
    EZ({ e: t < 57.4 ? 'perplexo' : 'alegre', look: 0.45, cabeca: 3, ergue: 0.1 * ease(t, 57.4, 57.9) });
    _corposChave = { a: 57.36, b: C8[23], min: 0.12, levanta: true };
  } else if (t < C8[24]) {
    // ——— 23b · "de pé, (virando)": mais ABERTO: os corpos de luz já DE PÉ, cada um com vão próprio (CC1/CC2), e Ezequiel INTEIRO, sorrindo ———
    _cena = '23b de pé'; _foco = ['ezequiel']; _alt = 0.25;
    const VELHO23 = TESTE === 'corpoCorpo';   // (o caso corpoCorpo volta à câmera REPROVADA da r4, onde 3 silhuetas se fundiam, e desliga a escolha CC1/CC2: a AUDIT precisa acusar)
    const al = VELHO23 ? [VX - 3.30, -0.71, -6.70] : [VX - 3.8, 0.4, -9.0]; if (VELHO23) camAt(pos(al, -7, 7.3, 2.5), al, 40); else camAt(pos(al, -6, 8, 2.2), al, 44);
    EZ({ e: 'alegre', look: 0.45, cabeca: 3, ergue: 0.1 });
    _corposChave = { a: 57.96, b: 58.88, min: 0.12, levanta: true };
  } else if (t < C8[25]) {
    // ——— 24 · "virando um exército enorme.": do alto, aberto: no lugar de cada corpo de luz, uma PESSOA de pé (25, em 7 fileiras desencontradas), a luz deles ainda
    //      brilhando ATRÁS de cada um e se apagando; alegres; Ezequiel na frente, à esquerda. Nenhuma arma: o "exército" é a multidão viva ———
    _cena = '24 exercito'; _foco = ['cort1', 'pv2']; _alt = 0.25; _grupo = { nome: 'o exército', ks: ['cort1', 'pv2'], n: 2 };
    if (TESTE === 'pisaCabeca') { const a0 = [VX, 1.0, -3.2]; camMove(t, C8[24], C8[25], pos(a0, 4, 7.5, 3.5), pos(a0, 5, 7.4, 3.5), a0, a0, 38); }   // (o caso de teste da PB1: a câmera reprovada na revisão 3, am1 'em pé' na cabeça de pv3)
    else { const al = [VX, 1.4, -4.8]; camMove(t, C8[24], C8[25], pos(al, -2.5, 8.6, 4.4), pos(al, -1.5, 8.5, 4.4), al, al, 36.5); }   // [r8] mais alta e mais longe: entre a barra/os pés de um e a cabeça do outro sempre há areia (PB1), as cabeças do fundo longe do topo
    exercito({}, { e: 'alegre', look: -0.2, cabeca: -2, ergue: 0.1 });
    EZ({ e: 'alegre', look: 0.45, cabeca: 3, ergue: 0.1 });   // (fora do quadro, à esquerda: continua no lugar dele)
    { const o = 1 - ease(t, 58.95, 60.15); if (o > 0.01) ARMY_K.forEach(k => brilhoAtras(k, o)); }
    _exercito178 = true;
  } else if (t < C8[26]) {
    // ——— 25 · "aí deus fecha a fofoca explicando:": Ezequiel de meio corpo, o exército atrás dele, a LUZ do Senhor no fundo, que fala ———
    _cena = '25 explicando'; _foco = ['ezequiel']; _alt = 0.40; _prot = 'ezequiel';
    closeA(EZ_P, C8[25], C8[26], 176, 174, 3.6, 3.4, 1.3, 36, 0.95);   // [178] do NORTE para o sul: o exército fica fora do quadro (atrás e ao lado da câmera)
    EZ({ e: 'alegre', look: -0.45, cabeca: -3, ergue: 0.16 });   // (a mesma expressão do fim do 24: nenhum salto no corte, regra 81)
    exercito({}, { e: 'serenoN', look: 0.3, cabeca: 2 });
    contraluz178('ezequiel', 2.2, -1); luzV(); luzVe(C8[25], 99);
  } else if (t < C8[27]) {
    // ——— 26 · "'esses ossos são a casa de israel,": três do exército de perto (a fileira da frente): a CASA DE ISRAEL, serenos, olhando para a luz ———
    _cena = '26 israel'; _foco = ['cort1', 'pv2']; _alt = 0.25; _grupo = { nome: 'a casa de israel', ks: ['cort1', 'pv2'], n: 2 };
    const al = [VX, 1.0, -3.16]; camMove(t, C8[26], C8[27], pos(al, 14, 7.0, 3.6), pos(al, 12, 6.85, 3.6), al, al, 38);
    exercito({ a1: { e: 'alegre' } }, { e: 'serenoN', look: 0.35, cabeca: 2, ergue: 0.1 });   // [r7] a1 tem cílios: com 'serenoN' ela lia como cenho franzido (o P_ já troca esse caso por 'alegre'; o exército não trocava)
  } else if (t < C8[28]) {
    // ——— 27 · "que tá dizendo que a esperança acabou;": os mesmos três, de outro ângulo: o que eles DIZIAM — pv2 fala, triste, balançando a cabeça devagar (não);
    //      os outros baixam o rosto, tristes (sem raiva, sem choro) ———
    _cena = '27 esperanca'; _foco = ['pv2']; _alt = 0.40; _prot = 'pv2';   // [178] close de pv2: quem diz que a esperança acabou (triste, sem raiva); o par já foi mostrado no 26
    closeA(ARMY.pv2, C8[27], C8[28], 38, 36, 3.6, 3.4, 1.3, 36, 0.05);
    const kq = ease(t, 65.6, 66.1);
    exercito({ pv2: { e: t < 65.73 ? 'serenoN' : fT2(65.73, 67.52), look: 0.2, cabeca: 1, queixo: 0.14 * kq, nega: 5 * Math.sin((t - 66.3) * 9) * pulso(t, 66.3, 0.9) }, cort1: { e: t < 65.7 ? 'serenoN' : 'sad', look: 0.2, cabeca: 1, queixo: 0.2 * kq } }, { e: 'serenoN', look: 0.3, cabeca: 2 });
    if (t >= 65.73) _falam.push('pv2');
    _triste178 = { ks: ['cort1', 'pv2'], desde: 65.9 };
  } else if (t < C8[29]) {
    // ——— 28 · "eu vou abrir as sepulturas,": a ROCHA: a PEDRA REDONDA da porta ROLA para a direita (67,84–68,6) e a porta se abre CHEIA DE LUZ (nenhum corpo); a poça de
    //      luz no chão; Ezequiel, à esquerda, olha ———
    _cena = '28 abrir'; _foco = ['ezequiel']; _alt = 0.25;
    const al = [ROCHA_X + 0.75, 0.8, ROCHA_F + 3.75]; camAt(pos(al, -5.19, 8.284, 2.7), al, 42);   // [178] do alto: Ezequiel na frente, embaixo; a pedra e a porta acima dele, inteiras
    const kr = ease(t, 67.84, 68.6);
    pedraEm(kr); _rola178 = { k: kr, a: 67.84, b: 68.6 };
    EZ({ e: t < 68.0 ? 'serenoN' : 'perplexo', look: 0.3, cabeca: 2, ergue: 0.12 * ease(t, 68.0, 68.5) }, EZ_S);
    portaLuz(ease(t, 68.0, 68.6));
  } else if (t < C8[30]) {
    // ——— 29 · "trazer vocês de volta pra sua terra": câmera FIXA: a casa de Israel SAI da porta de luz e ANDA para a DIREITA, para a TERRA verde e a aldeia
    //      (≥ 1/3 da largura: regras 10/38) ———
    _cena = '29 volta'; _foco = ['pv2', 'am2']; _alt = 0.25; _grupo = { nome: 'vocês', ks: ['pv2', 'am2'], n: 2 }; _dirKey = 'volta';
    const al = VELHO29 ? [ROCHA_X + 4.62, 1.0, ROCHA_F + 2.377] : [ROCHA_X + 4.3832, 1.0, ROCHA_F + 2.2226]; camAt(pos(al, VELHO29 ? -34 : -32.2, 9.0, 1.0), al, VELHO29 ? 36 : 37.5);   // [r5] a câmera gira 1,8° para a esquerda e abre 1,5° (FOV 37,5): a QUINA da rocha (x = +9 m) sai do quadro pela direita e a parede cobre a borda inteira (antes a quina ficava a 1,7% da borda: uma tira de céu e capim, ~20 px, separada por uma linha escura); o trajeto andou 0,28 m para a esquerda (mesma posição na tela); a pedra continua fora do quadro, à esquerda
       // [r4] de frente-ESQUERDA, na altura dos olhos: a porta de luz e a pedra ficam à esquerda, FORA do quadro (nunca atrás de uma cabeça: LZ2/LZ3/LZ4; a pedra inteira fora, nada fatiado na borda); os dois inteiros, ≥ 27% da altura, andando ≥ 1/3 da largura (antes 19%, pv2 cortado)   // [r2] câmera ALTA: as cabeças ficam sobre a parede de rocha, acima da porta e da pedra   // (de frente-direita: Ezequiel, lá na frente à esquerda, fica fora do quadro)
    pedraEm(1); portaLuz(1);
    const q = lin(69.2, 2.0), anda = q > 0 && q < 1;
    const [a29, b29] = TESTE === 'portaCabeca' ? [[ROCHA_X - 0.2, ROCHA_F + 2.0], [ROCHA_X + 0.2, ROCHA_F + 2.1]] : TESTE === 'pedraCabeca' ? [PEDRA29, PEDRA29] : VELHO29 ? [A29_V, B29_V] : [A29, B29];   // (os casos de teste: o grupo diante da porta / da borda da pedra)
    const Q = { am2: [lerp(a29[0], b29[0], q), lerp(a29[1], b29[1], q)], pv2: [lerp(a29[0], b29[0], q) - D29[0], lerp(a29[1], b29[1], q) + D29[1]] };
    P_('am2', ...Q.am2, { e: 'alegre', look: 0.45, cabeca: 2, ...(anda ? passo(t, 6.2) : {}) });
    P_('pv2', ...Q.pv2, { e: 'alegre', look: 0.45, cabeca: 2, ...(anda ? passo(t, 6.2, 1.3) : {}) });
    _partida = { am2: proj(Q.am2[0], 1.0, Q.am2[1])[0], pv2: proj(Q.pv2[0], 1.0, Q.pv2[1])[0] };
  } else if (t < C8[31]) {
    // ——— 30 · "e pôr meu espírito em vocês'": pv2 de perto (≥ 40%), a TERRA verde e a aldeia atrás; o VENTO passa em volta dele (atrás, sem tocar o rosto) e a luz chega
    //      por TRÁS (contraluz: regras 13/194); ele ERGUE o rosto, sereno, de olhos abertos ———
    _cena = '30 espirito'; _foco = ['pv2']; _alt = 0.40; _prot = 'pv2';
    const Q = [B29[0] - D29[0], B29[1] + D29[1]]; closeA(Q,   /* [r4] onde o 29 termina (pv2 no fim da caminhada) */ C8[30], C8[31], -90, -86, 3.6, 3.4, 1.25, 36, 0.05);   // [r4] de OESTE: atrás dele só a terra verde e o céu (antes a parede de rocha marrom enchia o fundo e o ceu.mjs acusava 23 faixas)
    const ku = ease(t, 71.6, 72.2);
    P_('pv2', Q[0], Q[1], { e: t < 72.0 ? 'alegre' : 'serenoN', look: 0.5, cabeca: 3, ergue: 0.1 + 0.14 * ku });
    contraluz178('pv2', 0.95 * ease(t, 71.5, 72.2), -1);   // [r3] o brilho do lado esquerdo da tela, sobre a terra, longe do céu (o lado direito deixava o topo do céu cinza)
    { const P = cards.pv2.m.position, R = camR(), Bk = atras(V3(P.x, 0, P.z), 1.4); rajada(t, Bk.clone().addScaledVector(R, -2.4).setY(0.9), Bk.clone().addScaledVector(R, 2.4).setY(1.3), 71.4, C8[31], 7, 0.9, 0.3, 1.2, 41); }
    _ergue178 = { k: 'pv2', desde: 72.2 };
  } else if (t < C8[32]) {
    // ——— 31 · "— e fica aquela sensação de que o fim, às vezes,": de volta ao vale: Ezequiel de meio corpo, sereno, o exército vivo atrás, a luz no fundo ———
    _cena = '31 fim'; _foco = ['ezequiel']; _alt = 0.30;
    const al = [EZ_P[0], 1.5, EZ_P[1]]; camMove(t, C8[31], C8[32], pos(al, 178, 6.6, 0.3), pos(al, 175, 6.4, 0.3), al, al, 38);   // [178] do NORTE para o sul (o exército fora do quadro)
    EZ({ e: 'serenoN', look: 0.4, cabeca: 2 });
    exercito({}, { e: 'serenoN', look: -0.2, cabeca: -1 });
  } else {
    // ——— 32 · "era só silêncio antes do recomeço.": baixo, perto do chão seco: um BROTO verde nasce junto dos pés de Ezequiel (cresce em "recomeço", 78,80);
    //      ele olha para o broto e sorri ———
    _cena = '32 recomeco'; _foco = ['ezequiel']; _alt = 0.25;
    const al = [BROTO_P[0], 0.85, BROTO_P[1] + 0.6]; camAt(pos(al, 180, 3.4, 0.15), al, 42);   // [178] baixo, do NORTE: o broto na frente (≥ 10% da altura), Ezequiel inteiro atrás dele
    const kb = ease(t, 78.6, 79.4), ko = ease(t, 77.5, 78.0);
    EZ({ e: t < 78.9 ? 'serenoN' : 'alegre', look: lerp(0.3, -0.2, ko), cabeca: lerp(2, -2, ko), queixo: 0.24 * ko });
    BROTO_G.visible = kb > 0.001; BROTO_G.position.set(BROTO_P[0], 0.03, BROTO_P[1]); BROTO_G.scale.setScalar(Math.max(0.001, kb));
    _broto178 = { k: kb, a: 78.8 };
    exercito({}, { e: 'serenoN', look: -0.2, cabeca: -1 });
  }
  // [178 · regra 61] o VALE: a luz do Senhor fica NO MESMO LUGAR em todos os planos do vale (a coluna só quando o eixo dela entra no quadro); os ossos até a pele cobri-los;
  //   os corpos de luz de 41,1 s até virarem gente (58,9 s)
  if (vale) { if (!luzFeita) luzV();
    if (t < OSSO_FIM) ossos(t, _ondas178 ? 0.35 * pulso(t, 24.1, 1.0) : 0);
    if (t >= 41.1 && t < C8[24]) corpos(t);
    if (_ventoEntra) corpos178Vento(t); }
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
  if (_fora || _cena) for (const c6 of CASAS_A) for (const [x, z, w, hh, d] of [c6]) for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const ex = x + sx * w / 2, ez = z + sz * d / 2;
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
  auditoria115(res, vis);
  auditoria122(res, vis);
  auditoria146(res, vis);
  auditoria178(res, vis);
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
const ALIANCA = Array.from({ length: 32 }, (_, i) => String(i + 1).padStart(2, '0'));   // [178: os 32 planos] [146] a LUZ do Senhor (a presença no chão) é do LUGAR: todos os planos da praça e do caminho (regra 61); só nunca antes de "deus" (0,02)
function auditoria107(res, vis) {
  const vk = vis.map(([k]) => k);
  // (W1 · regra 196) SENTADO DE FRENTE LÊ EM PÉ: ninguém sentado nem ajoelhado nesta história
  for (const k of vk) { const po = _pose[k] || {}; if ((po.sd || 0) > 0.01 || (po.aj || 0) > 0.01) res.caixas.push(`${k} SENTADO/AJOELHADO (regra 196: ninguém senta nem ajoelha nesta história)`); }   // [127] a 122 só aceitava o ajoelhar de perfil; aqui ninguém ajoelha
  // (I1 · regra 20) DEUS SÓ COMO LUZ: nenhuma figura de luz; luz divina (pool 'p'/'e', gotas de luz ORBES, colunas 3D) só nos planos da ALIANÇA (21/22), depois de "aliança" (50,48)
  for (const k of vk) if ((_pose[k] || {}).luz) res.caixas.push(`FIGURA DE LUZ ${k}: Deus só como luz`);
  { const divina = ['p', 'e'].some(tp => POOLS[tp].some(m => m.visible && m.material.opacity > 0.02)) || CILS.some(C => C.G.visible && C.o > 0.02) || ORBES.some(m => m.visible) || _tracos.some(m => m.visible);   /* [revisão v108] os traços da chuva de luz também são luz divina */
    if (divina && (!ALIANCA.some(c => _cena.startsWith(c)) || _t < 0.02)) res.caixas.push('LUZ DIVINA fora dos planos do Senhor (antes de "deus", 0,02)'); }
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
      const mi = MOLD_IN(), e0 = x0 - mi, e1 = 1 - mi - x1;   // [115 · revisão 1] com a MOLDURA à vista a margem conta da borda INTERNA dela
      if (e0 < 0.05 || e1 < 0.05) res.caixas.push(`${k} a ${(Math.min(e0, e1) * 100).toFixed(1)}% (${(Math.min(e0, e1) * W).toFixed(0)} px) da borda ${e0 < 0.05 ? 'esquerda' : 'direita'}${mi ? ' INTERNA da moldura' : ''} (< 5%: nomeado ou do grupo)`); } }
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
// ═════════ [115] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…; lista em historias/115-bom-pastor/partes/testes.sh) ═════════
// [revisão 1] com a MOLDURA dourada à vista as margens contam da borda INTERNA dela (a barra ocupa 2,57% de cada lado: ±0,4825 + 0,0175, ×1,02)
function MOLD_IN() { return MOLDURA.visible ? 0.0445 : 0; }   // [127] a borda interna medida no render (de 115/125)
function vaoCabecas(a, b) { const A = cabecaTela(a), Bc = cabecaTela(b); if (!A || !Bc) return null; const dx = Bc.px[0] - A.px[0], dy = Bc.px[1] - A.px[1], d = Math.hypot(dx, dy);
  const rr = E => { const c = dx / Math.max(d, 1e-6), s = dy / Math.max(d, 1e-6); return 1 / Math.sqrt((c * c) / (E.ax * E.ax) + (s * s) / (E.ay * E.ay)); }; return d - rr(A) - rr(Bc); }
const SPx = Pw => { const q = proj(Pw.x, Pw.y, Pw.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; };
const pxU = k => { const a = SPx(poseCartao(k, 300, 400)), b = SPx(poseCartao(k, 300, 500)); return Math.hypot(a[0] - b[0], a[1] - b[1]) / 100; };   // px da tela por unidade do cartão
const fPx = () => (H / 2) / Math.tan(cam.fov * Math.PI / 360);
// a OVELHA DESENHADA na tela: um círculo por peça visível (os tufos de lã, a cabeça, as pernas, as PATAS da frente do peito), com a distância à câmera
function ovFormas() { const out = [], f = fPx(); if (!OVELHA_P.G.visible) return out;
  const esf = (m, tipo) => { if (!m.isMesh || !visivel(m)) return; const g = m.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); const C = g.boundingSphere.center.clone().applyMatrix4(m.matrixWorld);
    const sc = new THREE.Vector3().setFromMatrixScale(m.matrixWorld), rw = g.boundingSphere.radius * Math.min(sc.x, sc.y, sc.z), q = SPx(C), d = cam.position.distanceTo(C); if (q[2] < 1) out.push({ x: q[0], y: q[1], r: rw * f / d, rw, d, P: C, tipo }); };
  OVELHA_P.corpo.children.forEach(m => esf(m, 'lã')); esf(OVELHA_P.H.children[0], 'cabeça'); esf(OVELHA_P.rabo, 'lã');
  for (const p of OVELHA_P.pernas) if (p.visible) for (let i = 0; i <= 4; i++) { const C = p.localToWorld(V3(0, -0.34 * i / 4, 0)), q = SPx(C), d = cam.position.distanceTo(C), rw = 0.045 * OV_S; if (q[2] < 1) out.push({ x: q[0], y: q[1], r: rw * f / d, rw, d, P: C, tipo: 'perna' }); }
  if (PATAS.visible) for (const P of PATA) { const A = P.g.getWorldPosition(V3(0, 0, 0)), B = P.h.getWorldPosition(V3(0, 0, 0)); for (let i = 0; i <= 8; i++) { const C = A.clone().lerp(B, i / 8), q = SPx(C), d = cam.position.distanceTo(C), rw = 0.034;
    if (q[2] < 1) out.push({ x: q[0], y: q[1], r: rw * f / d, rw, d, P: C, tipo: 'pata' }); } }
  return out; }
// o alfa do cartão k (desenho) em (u, v): > 40 = há desenho ali (corpo, cabeça, braço)
function alfaCartao(k, u, v) { const c = cards[k], q = c.q, x = Math.floor((u + 100) * q), y = Math.floor(v * q); if (x < 0 || y < 0 || x >= 800 * q || y >= 1000 * q) return 0; return c.g.getImageData(x, y, 1, 1).data[3]; }
// a distância (px) de um ponto da tela ao contorno da cabeça DESENHADA de k (a elipse da R6/C5), positiva fora
// [revisão 1] quanto o ponto Pw está À FRENTE do PLANO do cartão k (m; > 0 = do lado da câmera). A distância até a câmera não serve: o cartão tem a origem nos PÉS
function frentePlano(k, Pw) { const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)); if (n.dot(cam.position.clone().sub(m.position)) < 0) n.negate(); return n.dot(Pw.clone().sub(m.position)); }
function foraCabeca(k, x, y) { const E = cabecaTela(k); if (!E) return 1e9; const dx = x - E.px[0], dy = y - E.px[1], d = Math.hypot(dx, dy) || 1e-6, c = dx / d, s = dy / d; return d - 1 / Math.sqrt((c * c) / (E.ax * E.ax) + (s * s) / (E.ay * E.ay)); }
const _geralE = {}, _ladoOv = {};
function auditoria115(res, vis) {
  const vk = vis.map(([k]) => k), mi = MOLD_IN();
  // (R2 · de 111, regras 7/51/64/193) ALTURA VISÍVEL: a altura de quem está no _foco ou no _grupo medida só na parte que APARECE no quadro (o topo e o pé recortados
  //   pelas bordas de cima e de baixo); quem está no _grupo também precisa de ≥ 25%
  if (_alt > 0) for (const k of new Set([..._foco, ...(_grupo ? _grupo.ks : [])])) { if (!cards[k] || !cards[k].m.visible || (_pose[k] || {}).luz) continue;
    const yt = Math.max(0, SPx(topoCartao(k))[1]), yb = Math.min(H, SPx(cards[k].m.position)[1]), av = (yb - yt) / H, lim = Math.max(_foco.includes(k) ? _alt : 0, _grupo && _grupo.ks.includes(k) ? 0.25 : 0) - 0.004;
    if (av < lim) res.caixas.push(`ALTURA VISÍVEL de ${k} ${(av * 100).toFixed(1)}% < ${(lim * 100 + 0.4).toFixed(0)}% (só a parte dentro do quadro conta: regras 7/64)`); }
  // (G1 · regras 7/51/193 + pedido + revisão 1) NINGUÉM PEQUENO REAGE: todo cartão VISÍVEL que troca de expressão, olhar, CABEÇA (virar/queixo/erguer), inclinação ou braços
  //   dentro do plano precisa de ≥ 25% de altura visível (tolerância 0,1 ponto). Compara com a 1ª pose do plano (o AUDIT pode rodar o mesmo quadro mais de uma vez)
  for (const k of Object.keys(cards).filter(k => cards[k].m.visible)) { const po = _pose[k]; if (!po || po.luz) continue; const n2 = x => (+x || 0).toFixed(2);
    const id = _cena + '|' + k, sig = [po.e, n2(po.look), n2(po.cabeca), n2(po.queixo), n2(po.ergue), n2(po.lean), ...Object.values(po.arms || {}).map(n2)].join(','), A = _geralE[id];
    if (A === undefined) { _geralE[id] = sig; continue; } if (A === sig) continue;
    const yt = Math.max(0, SPx(topoCartao(k))[1]), yb = Math.min(H, SPx(cards[k].m.position)[1]), av = (yb - yt) / H;
    if (av < 0.249 && yb > 0 && yt < H) res.caixas.push(`PEQUENO REAGE: ${k} muda (expressão/olhar/cabeça/braços) com ${(av * 100).toFixed(1)}% de altura (< 25%: regras 7/51/193)`); }
  // (K1 · revisão 1) o OBJETO-CHAVE (_obj) inteiro e a ≥ 5% das bordas de lado (INTERNAS da moldura quando ela está à vista)
  if (_obj && Array.isArray(_obj[1])) { const c = caixaTela(_obj[1]); if (c) { const e0 = (c.x0 + 1) / 2 - mi, e1 = 1 - mi - (c.x1 + 1) / 2;
    if (e0 < 0.05 || e1 < 0.05) res.caixas.push(`OBJETO-CHAVE ${_obj[0]} a ${(Math.min(e0, e1) * 100).toFixed(1)}% da borda${mi ? ' interna da moldura' : ''} (< 5%)`); } }
  // (F2 · regra 36 às avessas + pedido + revisão 1) a FESTA dos vizinhos: sorriso (família alegre) e as mãos abertas à altura do peito — nenhuma mão acima do OMBRO (v < 455)
  if (_festa && _t >= _festa.desde) for (const k of _festa.ks) { if (!cards[k].m.visible) continue; const po = _pose[k] || {};
    if (FAMILIA(po.e) !== 'alegre') res.caixas.push(`FESTA: ${k} sem sorriso ('${po.e}')`);
    if (po.arms) for (const sd of [-1, 1]) { const v = bracoPos(po.arms, sd).mao[1]; if (v < 455) { res.caixas.push(`FESTA: mão de ${k} erguida acima do ombro (v ${v.toFixed(0)} < 455: lê como torcida, regra 36)`); break; } } }
  // (C5 · regra 195 + revisão 1 · 9) COCHICHO: o vão entre as cabeças DESENHADAS (a mesma elipse da R6) entre 2% e 5% da largura: encostadas não, longe também não (não lê)
  if (_cochicha && _t >= _cochicha.desde) { const [a, b] = _cochicha.ks; if (cards[a].m.visible && cards[b].m.visible) { const v = vaoCabecas(a, b);
    if (v !== null && v < 0.02 * W) res.caixas.push(`COCHICHO com as cabeças encostadas (vão ${(v / W * 100).toFixed(1)}% < 2%)`);
    if (v !== null && v > 0.05 * W) res.caixas.push(`COCHICHO com as cabeças LONGE (vão ${(v / W * 100).toFixed(1)}% > 5%: não lê como cochicho)`); } }
  // [revisão 2 · a] (P3 · regras 16/102/188) a PEGADA medida no DESENHO: a mão DESENHADA de quem pega (os braços do cartão NESTE quadro, nunca o alvo que o código declarou)
  //   a ≤ 2,5% da largura do ponto da pegada, que é um ponto do DESENHO do objeto (_pega.grip: a lã da barriga da ovelha), enquanto toca ou segura
  if (_pega && (_pega.naMao || _pega.tocando) && _pega.dono && _pose[_pega.dono] && _pose[_pega.dono].arms && cards[_pega.dono].m.visible) { const k = _pega.dono, [u, v] = bracoPos(_pose[k].arms, _pega.lado).mao, h = SPx(poseCartao(k, u, v)), g = SPx(_pega.grip), d = Math.hypot(h[0] - g[0], h[1] - g[1]) / W;
    if (d > 0.025) res.caixas.push(`PEGAR: a mão DESENHADA de ${k} a ${(d * 100).toFixed(1)}% da pegada no desenho de ${_pega.nome} (> 2,5%)`); }
  // [revisão 2 · b] (V1 · regras 82/96) MÃO ABAIXO DO CINTO na frente do corpo (a VIRILHA): o punho desenhado abaixo do cinto (v > 615) e a menos de 105 px do meio (u 195–405)
  //   por mais de 3 quadros seguidos (0,1 s, regra 82) = ERRO; a ÚNICA exceção é a concha do motor do 05 (Jesus, as duas passagens do pão), até 4 quadros; as DUAS mãos ali juntas (< 110 px) em 2 quadros seguidos = ERRO
  { const f = Math.round(_t * 30); for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz || po.aj > 0.3 || po.sd > 0.3) continue;
      const M = [-1, 1].map(sd => bracoPos(po.arms, sd).mao), z = M.map(([u, v]) => v > 615 && Math.abs(u - 300) < 105), A = _virAnt[k + '|' + (f - 1)], id = k + '|' + f;
      const n = z.map((d, i) => d ? ((A && A.cena === _cena ? A.n[i] : 0) + 1) : 0), j = z[0] && z[1] && Math.abs(M[1][0] - M[0][0]) < 110 ? ((A && A.cena === _cena ? A.j : 0) + 1) : 0;
      _virAnt[id] = { cena: _cena, n, j };
      const conc05 = false;   /* [revisão 3 · a] a concha do motor no 05 (pão: 11,04–11,43 e 12,01–12,40) leva 4 quadros; só ali */
      n.forEach((c, i) => { if (c > (conc05 ? 4 : 3)) res.caixas.push(`MÃO ${i ? 'direita' : 'esquerda'} de ${k} ABAIXO DO CINTO na frente do corpo (virilha: v ${M[i][1].toFixed(0)}, u ${M[i][0].toFixed(0)}) por ${c} quadros (regras 82/96)`); });
      if (j > 1) res.caixas.push(`MÃOS de ${k} JUNTAS abaixo do cinto (virilha) por ${j} quadros (regras 82/96)`); } }
  // [revisão 2 · c] (V2 · regra 71) PUPILAS NO ALTO do olho (cima > 0,3): com o olho aberto lê como REVIRAR os olhos; o olhar para o alto é a cabeça erguida (ergue)
  for (const [k] of vis) { const po = _pose[k]; if (po && (po.cima || 0) > 0.3) res.caixas.push(`PUPILAS NO ALTO do olho de ${k} (cima ${po.cima.toFixed(2)} > 0,3: revirar os olhos, regra 71)`); }
  // [revisão 2 · c] (V3 · regra 68) CENÁRIO FATIADO: porta, folha ou batente (verga, montantes) cruzando a borda do quadro (a INTERNA da moldura, quando à vista):
  //   ou inteiro dentro ou inteiro fora (a porta e o batente do 15b e do 17 da revisão 2)
  { const e = 1 - 2 * MOLD_IN(); for (const [x, z, w, h, d] of [...BATENTES122]) { let a = 9, b = -9, y0 = 9, y1 = -9, atras = false;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (const y of [0, h]) { const q = proj(x + sx * w / 2, y, z + sz * (d || 0.05) / 2); if (q[2] >= 1) atras = true; a = Math.min(a, q[0]); b = Math.max(b, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
      if (atras || b < -1 || a > 1 || y1 < -1 || y0 > 1) continue;
      if ((a < -e && b > -e) || (a < e && b > e) || (y0 < -e && y1 > -e) || (y0 < e && y1 > e)) { res.caixas.push(`CENÁRIO FATIADO pela borda${MOLD_IN() ? ' interna da moldura' : ''}: porta/batente em x ${(x - SL).toFixed(2)} (de ${a.toFixed(3)} a ${b.toFixed(3)}; borda ±${e.toFixed(3)}, regra 68)`); break; } } }
  // [revisão 2 · c] (V4 · regras 2/43/160) OBJETO TROCA DE FORMA OU COR NUM QUADRO: as PERNAS da ovelha perdida (as dela ou as PATAS): o número à vista, a cor e a grossura
  //   na tela (raio × fPx / distância) comparados com o quadro anterior do MESMO plano; outra cor, outro número ou grossura × 1,4 (ou ÷ 1,4) de um quadro para o outro = ERRO
  { const f = Math.round(_t * 30), L = []; const mede = (m, r) => { const P = m.getWorldPosition(V3(0, 0, 0)), s = m.getWorldScale(V3(1, 1, 1)); return { cor: m.material.color.getHexString(), g: r * s.x * fPx() / cam.position.distanceTo(P) }; };
    if (CHAVE_G.visible) CHAVE_G.children.forEach(m => { if (m.isMesh && m.visible && m.material.color) L.push(mede(m, 0.05)); });   // [122] a CHAVE (anel, haste, colar, palhetão)
    const A = _pernaAnt[f - 1]; _pernaAnt[f] = { cena: _cena, L };
    if (A && A.cena === _cena && (A.L.length || L.length)) { const cA = A.L.map(x => x.cor).sort().join(), cB = L.map(x => x.cor).sort().join(), gA = A.L.reduce((s, x) => s + x.g, 0) / (A.L.length || 1), gB = L.reduce((s, x) => s + x.g, 0) / (L.length || 1);
      if (A.L.length !== L.length) res.caixas.push(`OBJETO TROCA num quadro: as peças da chave de ${A.L.length} para ${L.length} (regras 2/43/160)`);
      else if (cA !== cB) res.caixas.push(`OBJETO TROCA DE COR num quadro: as peças da chave (${cA} → ${cB}, regras 2/43/160)`);
      else if (L.length && (gB / gA > 1.4 || gA / gB > 1.4)) res.caixas.push(`OBJETO TROCA DE FORMA num quadro: o tamanho da chave × ${(gB / gA).toFixed(2)} (regras 2/43/160)`); } }
}
const _virAnt = {}, _pernaAnt = {}, _ovMov = {};
// ——— [122] regras próprias desta história (Isaías 22,19-23), cada uma com o seu caso NO LIMITE em p_teste.js (regra 140) ———
// o GANHO de luminância da luz do Senhor no quadro já desenhado (a ideia do 117): desenha de novo SEM as peças 'p', compara em blocos de 24 px e desenha de novo COM elas
//   (a AUDIT que vem depois lê o quadro normal). Devolve o maior ganho de um bloco (0–255)
function deltaLuz() { const vis = POOLS.p.filter(m => m.visible); if (!vis.length) return 0; const gl = R.getContext(), w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, B = 24;
  const ler = () => { const b = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, b); const nx = Math.floor(w / B), ny = Math.floor(h / B), o = new Float32Array(nx * ny);
    for (let by = 0; by < ny; by++) for (let bx = 0; bx < nx; bx++) { let sm = 0; for (let y = by * B; y < by * B + B; y += 4) for (let x = bx * B; x < bx * B + B; x += 4) { const i = 4 * (y * w + x); sm += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; } o[by * nx + bx] = sm / ((B / 4) * (B / 4)); } return o; };
  R.render(scene, cam); const com = ler(); vis.forEach(m => m.visible = false); R.render(scene, cam); const sem = ler(); vis.forEach(m => m.visible = true); R.render(scene, cam);
  let g = 0; for (let i = 0; i < com.length; i++) g = Math.max(g, com[i] - sem[i]); return g; }
// a CHAVE desenhada: pontos do eixo (o anel embaixo, a haste, o palhetão em cima) no mundo, com o raio de cada um
const chavePontos = () => { CHAVE_G.updateMatrixWorld(true); return [[0, 0.002, 0.03], [0, 0.07, 0.09], [0, 0.28, 0.025], [0, CHAVE_L * 0.55 + 0.18, 0.025], [0.06, CHAVE_L + 0.06, 0.06], [0, CHAVE_L + 0.13, 0.025]].map(([x, y, r]) => ({ P: CHAVE_G.localToWorld(V3(x, y, 0)), r })); };
const _estacaVista = {};
function auditoria122(res, vis) {
  const vk = vis.map(([k]) => k);
  // (L1 · pedido "o Senhor só como LUZ" + revisores "luz fraca/da cor do fundo" · regras 42/188: mede o PIXEL) enquanto o Senhor FALA (_luzFala) a presença dele SE VÊ:
  //   o quadro é desenhado de novo SEM as peças de luz do pool 'p' e, em blocos de 24 × 24 px, o maior ganho de luminância sobre o fundo (cortina, porta, muro) é ≥ 40
  if (_luzFala) { const g = deltaLuz(); res.luzDelta = Math.round(g);
    if (g < 40) res.caixas.push(`LUZ DO SENHOR que não se vê enquanto ele fala (ganho máximo ${g.toFixed(1)} de luminância sobre o fundo < 40, regra 42)`); }
  // (L2 · regras 28/198) o FEIXE sem dono (pousado no chão) nunca passa ATRÁS DA CABEÇA de ninguém: na tela, o vão entre a coluna (o raio real da peça mais larga, 0,8 do glow)
  //   e o contorno da cabeça desenhada ≥ 1% da largura (senão vira auréola). O feixe DE ALGUÉM (feixeDesce: atrás do cartão dele) é a luz SOBRE ele, de propósito
  if (_feixe && !_feixe.k && _feixe.ms.length) { const F = _feixe, Rt = camR();
    for (const k of vk) { const T = topoCartao(k), Fc = rostoCartao(k), qf = SPx(Fc), r = Math.abs(SPx(poseCartao(k, 476, 300))[0] - qf[0]);
      if (F.ponta > T.y + 0.3) continue;
      let rr = 0; for (const m of F.ms) { const hh = 0.5 * m.scale.y, d = (Fc.y - m.position.y) / hh; if (Math.abs(d) < 1) rr = Math.max(rr, 0.8 * 0.5 * m.scale.x * Math.sqrt(1 - d * d)); }
      if (rr <= 0.02) continue; const A = V3(F.P.x, Fc.y, F.P.z), qa = SPx(A), Rpx = Math.abs(SPx(A.clone().addScaledVector(Rt, rr))[0] - qa[0]);
      if (cam.position.distanceTo(A) < cam.position.distanceTo(Fc)) continue;
      const vao = Math.abs(qa[0] - qf[0]) - Rpx - r; if (vao < 0.01 * W) { res.caixas.push(`FEIXE atrás da cabeça de ${k} (vão ${(vao / W * 100).toFixed(1)}% < 1%: vira auréola)`); break; } } }
  // (K1 · regras 16/102/188) a CHAVE NA MÃO: enquanto alguém a segura (_chaveDe), a mão DIREITA DESENHADA dele (os braços do cartão neste quadro) a ≤ 2,5% da largura
  //   do ponto onde a chave é pega (o colar, CHAVE_G.position): mão longe = a chave flutua
  if (_chaveDe && CHAVE_G.visible && cards[_chaveDe].m.visible && _pose[_chaveDe] && _pose[_chaveDe].arms) { const k = _chaveDe, [u, v] = bracoPos(_pose[k].arms, 1).mao, h = SPx(poseCartao(k, u, v)), g = SPx(CHAVE_G.position), d = Math.hypot(h[0] - g[0], h[1] - g[1]) / W;
    if (d > 0.025) res.caixas.push(`CHAVE SOLTA: a mão desenhada de ${k} a ${(d * 100).toFixed(1)}% da pega da chave (> 2,5%: flutua)`); }
  // (K2 · regra 132) a CHAVE nunca encosta na CABEÇA de ninguém (rosto, orelha, barba, turbante): cada ponto do eixo dela a ≥ 1,5% da largura do contorno DESENHADO da
  //   cabeça (a elipse de foraCabeca), descontado o raio do ponto na tela
  if (CHAVE_G.visible) { const ps = chavePontos(); let pior = null;
    for (const k of vk) for (const c of ps) { const q = SPx(c.P), rp = c.r * fPx() / cam.position.distanceTo(c.P), d = foraCabeca(k, q[0], q[1]) - rp; if (!pior || d < pior.d) pior = { k, d }; }
    if (pior && pior.d < 0.015 * W) res.caixas.push(`CHAVE encostada na CABEÇA de ${pior.k} (${(pior.d / W * 100).toFixed(1)}% < 1,5% do contorno: regra 132)`); }
  // (P1 · pedido "o que ele abrir ninguém fecha" · regras 16/188 · revisão 1) a PORTA só se move com a CHAVE NA FECHADURA: enquanto a folha gira (_portaG.movendo), a chave
  //   está à vista e a PONTA dela a ≤ 3% da largura da placa da fechadura, medida na tela (a mão na chave é o K1)
  if (_portaG && _portaG.movendo) { const ok = CHAVE_G.visible && _chaveDe === _portaG.k, a = SPx(FECHADURA), b = ok ? SPx(pontaChave()) : [1e9, 1e9], d = Math.hypot(a[0] - b[0], a[1] - b[1]) / W;
    if (d > 0.03) res.caixas.push(`PORTA SE MOVE SEM A CHAVE NA FECHADURA: a ponta da chave a ${ok ? (d * 100).toFixed(1) + '%' : '∞'} da placa (> 3%)`); }
  // (P2 · pedido "ninguém fecha / ninguém abre") NINGUÉM mais encosta na porta: nenhuma mão desenhada de outro cartão à vista a < 6% da argola de qualquer folha
  if (_portaG) for (const k of vk) { if (k === _portaG.k || !_pose[k] || !_pose[k].arms) continue;
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(_pose[k].arms, sd).mao, h = SPx(poseCartao(k, u, v)); for (const l of [-1, 1]) { const a = SPx(argola(l)), d = Math.hypot(h[0] - a[0], h[1] - a[1]) / W;
      if (d < 0.06) res.caixas.push(`OUTRO NA PORTA: a mão de ${k} a ${(d * 100).toFixed(1)}% da argola (< 6%: "ninguém fecha")`); } } }
  // (E1 · regra 50) a ESTACA só ENTRA depois que as FAÍSCAS da luz CHEGAM a ela no mesmo plano: a faísca desenhada mais perto da cabeça da estaca a ≤ 3% da largura
  //   em algum quadro ANTES do primeiro em que ela desce (medido na tela)
  if (_cena.startsWith('14') && ESTACA.visible) { const id = _cena, S = _estacaVista[id] || (_estacaVista[id] = { chegou: false }), qb = SPx(estacaTopo());
    for (const m of _faiscas) if (m.visible) { const q = SPx(m.position); if (Math.hypot(q[0] - qb[0], q[1] - qb[1]) / W <= 0.03) S.chegou = true; }
    const sal = ESTACA.position.y - (ESTACA_B + ESTACA_FORA - ESTACA_L);   // quanto ela ainda está para fora do lugar (0 = cravada, ESTACA_SOBE = no começo)
    if (sal < ESTACA_SOBE - 0.01 && !S.chegou) res.caixas.push(`ESTACA ENTRA sem a luz chegar (nenhuma faísca a ≤ 3% da cabeça dela antes: regra 50)`);
  // (E2 · pedido "fixarei como estaca") a estaca de fato ENTRA: depois de 41,3 s ela está CRAVADA (no máximo 2 cm para fora do lugar), medida na peça desenhada
    if (_t >= 41.3 && sal > 0.02) res.caixas.push(`ESTACA NÃO ENTROU: ${(sal * 100).toFixed(1)} cm para fora depois de "fixar" (> 2 cm)`); }
  // (S1 · pedido "Sobna não é humilhado") Sobna sem choro, angústia, raiva, choque ou desprezo: triste e cabisbaixo, só isso
  if (cards.sobna.m.visible) { const e = (_pose.sobna || {}).e; if (['chora', 'falaChora', 'angustia', 'falaAngustia', 'medo', 'falaMedo'].includes(e) || ['raiva', 'choque', 'trama'].includes(FAMILIA(e))) res.caixas.push(`SOBNA HUMILHADO/EXALTADO: cara '${e}' (só triste/cabisbaixo)`); }
  // (S2 · pedido "sem agressão") ninguém ENCOSTA em Sobna: nenhuma mão desenhada de outro cartão sobre o desenho do cartão dele (alfa > 40 no ponto da mão)
  if (cards.sobna.m.visible) for (const k of vk) { if (k === 'sobna' || !_pose[k] || !_pose[k].arms) continue;
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(_pose[k].arms, sd).mao, Pw = poseCartao(k, u, v); if (cam.position.distanceTo(Pw) > cam.position.distanceTo(cards.sobna.m.position) + 0.6) continue; const [us, vs] = uvVis('sobna', Pw), q = SPx(Pw), qs = SPx(poseCartao('sobna', us, vs));
      if (Math.hypot(q[0] - qs[0], q[1] - qs[1]) < 0.01 * W && alfaCartao('sobna', us, vs) > 40) { res.caixas.push(`MÃO de ${k} ENCOSTA em SOBNA (agressão/humilhação)`); break; } } }
  // (T1 · tom) Eliacim nunca bravo nem com desprezo
  if (cards.eliacim.m.visible && ['raiva', 'trama'].includes(FAMILIA((_pose.eliacim || {}).e))) res.caixas.push(`ELIACIM com cara de ${FAMILIA(_pose.eliacim.e)} ('${_pose.eliacim.e}')`);
  // (M1 · pedido "a túnica e a faixa do Sobna passam para Eliacim") o MANTO do cargo tem UM dono por vez: depois de pousado (12,75 s) Sobna nunca mais o veste;
  //   antes de 22,75 s Eliacim não o veste
  if (_mantoDe === 'sobna' && !_mantoMao && _t >= 12.75) res.caixas.push('MANTO de volta em SOBNA depois de entregue');
  if (_mantoDe === 'eliacim' && !_mantoMao && _t < 22.75) res.caixas.push('MANTO vestido em ELIACIM antes de ser vestido');
  // ——— [122 · revisão 1] ———
  // (B1 · revisão 1 "terceiro braço") BRAÇO QUE NASCE DO PEITO: o cotovelo desenhado > 30 px para DENTRO do próprio ombro e a mão > 40 px para FORA do cotovelo
  //   (o braço parece sair do meio do peito) por mais de 3 quadros = ERRO
  // (T3 · regra 188, revisão 1 "garçom") BRAÇO EM T LARGO: o cotovelo quase na altura do ombro (v < 490) e > 60 px para FORA dele, com a mão abaixo do cotovelo
  //   (antebraço caído), por mais de 3 quadros = ERRO (o T2 da base só pegava v < 470)
  { const q = {}; for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
      for (const sd of [-1, 1]) { if (sd > 0 && po.maoQueixo) continue; const b = bracoPos(po.arms, sd), dentro = -sd * (b.cot[0] - b.sh[0]), fora = sd * (b.mao[0] - b.cot[0]);
        if (dentro > 30 && fora > 40) q['B ' + k + sd] = `BRAÇO NASCE DO PEITO: ${k} ${sd < 0 ? 'esquerdo' : 'direito'} (cotovelo ${dentro.toFixed(0)} px para dentro do ombro, a mão ${fora.toFixed(0)} px para fora)`;
        if (b.cot[1] < 490 && sd * (b.cot[0] - b.sh[0]) > 60 && b.mao[1] > b.cot[1] + 15) q['T ' + k + sd] = `BRAÇO EM T (cotovelo v ${b.cot[1].toFixed(0)}, ${(sd * (b.cot[0] - b.sh[0])).toFixed(0)} px para fora do ombro, antebraço caído): ${k}${sd}`; } }
    const a = _bt122; if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);
    else { const n = {}, err = []; for (const kk of Object.keys(q)) { n[kk] = (a && a.cena === _cena && _t - a.t < 0.04 && a.n[kk] ? a.n[kk] : 0) + 1; if (n[kk] > 3) err.push(q[kk] + ` (${n[kk]} quadros)`); }
      res.caixas.push(...err); _bt122 = { t: _t, cena: _cena, n, err }; } }
  // (F1 · regra 80, revisão 1) a COLUNA de luz nunca fica SOBRE (nem atrás da cabeça de) quem NÃO é o dono dela: na tela, o vão horizontal entre a coluna (o raio real da peça
  //   mais larga, 0,8 do glow, na altura da cabeça) e o contorno da cabeça de qualquer outro cartão à vista ≥ 1% da largura. O feixe DE ALGUÉM fica centrado nele
  //   (o eixo dentro do contorno da cabeça do dono)
  if (_feixe && _feixe.ms.length) for (const k of vk) { const g = vaoFeixe(k);
    if (k === _feixe.k) { if (g.eixo > g.r) res.caixas.push(`FEIXE de ${k} fora dele (o eixo a ${((g.eixo - g.r) / W * 100).toFixed(1)}% além do contorno da cabeça)`); }
    else if (g.vao < 0.01 * W) res.caixas.push(`FEIXE sobre ${k}, que não é o dono dele (vão ${(g.vao / W * 100).toFixed(1)}% < 1%: regra 80)`); }
  // (M2 · regra 183, revisão 1) a MÃO NO PEITO de TODOS os que fazem o gesto (_peito122): a mão esquerda no peito (u 235–365, v 440–540), a ≥ 2/3 da distância do cinto
  //   (v 610) ao queixo real da pose, deitada (sem palma vertical) e nunca na gola (v ≥ 470)
  if (_peito122 && _t >= _peito122.desde) for (const k of _peito122.ks) { const po = _pose[k]; if (!po || !cards[k].m.visible) continue; const [u, v] = bracoPos(po.arms, -1).mao;
    const queixo = 430 + 58 * Math.min(1, po.queixo || 0) - 26 * (po.ergue || 0), fr = (610 - v) / (610 - queixo);
    if (u < 235 || u > 365 || v < 440 || v > 540) res.caixas.push(`MÃO NO PEITO de ${k} fora do peito (u ${u.toFixed(0)}, v ${v.toFixed(0)})`);
    if (fr < 2 / 3) res.caixas.push(`MÃO NO PEITO de ${k} baixa: ${fr.toFixed(2)} da distância do cinto ao queixo (< 2/3)`);
    if (v < 470) res.caixas.push(`MÃO NO PEITO de ${k} na GOLA (v ${v.toFixed(0)} < 470)`);
    if (po.palmas) res.caixas.push(`MÃO NO PEITO de ${k} com a palma VERTICAL (regra 183)`); }
  // ——— [122 · revisão 2] ———
  // (K3 · revisão 2 "a chave sai pela borda", regras 65/156/188) o OBJETO SEGURADO (a chave na mão de alguém, _chaveDe) MEDIDO NO DESENHO: cada vértice das peças
  //   dela projetado na tela; ou a chave está inteira FORA do quadro, ou a ≥ 5% da largura de TODAS as bordas (a caixa do cartão não conta: a chave passa dela)
  if (_chaveDe) { const m = chaveBorda(); if (m !== null && m < 0.05) res.caixas.push(`CHAVE NA MÃO de ${_chaveDe} a ${(m * 100).toFixed(1)}% da borda, medida no desenho (< 5%: regras 65/156)`); }
  // (A1 · revisão 2 "a estaca flutua", regra 138) OBJETO SEM APOIO: a ESTACA à vista tem a PONTA dentro da pedra (abaixo do topo do bloco); a ponta acima dele = no ar
  if (ESTACA.visible) { const alt = ESTACA.position.y - ESTACA_B; if (alt > 0) res.caixas.push(`OBJETO SEM APOIO: a ponta da estaca ${(alt * 100).toFixed(1)} cm acima da pedra (flutua: regra 138)`); }
  // (F2 · revisão 2 "fileira de faíscas", regras 35/107) as FAÍSCAS à vista (≥ 5) ESPALHADAS, nunca em FILA: cada uma comparada com a reta das duas vizinhas (na ordem
  //   em que saem); a mediana desse desvio na tela ≥ 1,5% da largura
  { const d = desvioFaiscas(); if (d !== null && d < 0.015) res.caixas.push(`FAÍSCAS EM FILA (desvio mediano ${(d * 100).toFixed(1)}% < 1,5% da largura: lê como colar/chaminé, regra 35)`); }
  // (C1 · revisão 2 "fatia do bloco / pedaço do trono", regras 68/181) o TRONO (com o estrado) e o BLOCO da estaca: ou inteiros dentro do quadro ou inteiros fora
  for (const [nome, objs] of [['o trono', [TRONO_G]], ['o bloco da estaca', [ESTACA_W, ESTACA]]]) { const c = cenaTela(objs); if (!c) continue;
    if (c.x1 > 0 && c.x0 < W && c.y1 > 0 && c.y0 < H && (c.x0 < 0 || c.x1 > W || c.y0 < 0 || c.y1 > H)) res.caixas.push(`CENÁRIO FATIADO pela borda: ${nome} (de ${(c.x0 / W * 100).toFixed(1)}% a ${(c.x1 / W * 100).toFixed(1)}% da largura: regra 68)`); }
}
// [122 · revisão 2] os VÉRTICES desenhados de um conjunto de objetos na tela (px): a caixa deles, ou null se nada está à vista ou algo está atrás da câmera
function cenaTela(objs) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, n = 0, atras = false;
  for (const O of objs) { if (!visivel(O)) continue; O.updateMatrixWorld(true); O.traverse(m => { if (!m.isMesh || !m.visible || !m.geometry.attributes.position) return; const p = m.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) { const q = SPx(V3(p.getX(i), p.getY(i), p.getZ(i)).applyMatrix4(m.matrixWorld)); if (q[2] >= 1) atras = true; x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); n++; } }); }
  return n && !atras ? { x0, x1, y0, y1 } : null; }
// a menor distância da CHAVE desenhada às bordas (fração da largura); null = a chave fora do quadro inteira (ou escondida)
function chaveBorda() { if (!CHAVE_G.visible) return null; const c = cenaTela([CHAVE_G]); if (!c || c.x1 < 0 || c.x0 > W || c.y1 < 0 || c.y0 > H) return null; return Math.min(c.x0, W - c.x1, c.y0, H - c.y1) / W; }
// o desvio MEDIANO das faíscas à vista em relação à reta das vizinhas (fração da largura); null = menos de 5 à vista
function desvioFaiscas() { const q = _faiscas.filter(m => m.visible).map(m => SPx(m.position)); if (q.length < 5) return null; const ds = [];
  for (let i = 1; i < q.length - 1; i++) { const [a, b, p] = [q[i - 1], q[i + 1], q[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; ds.push(Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / L); }
  ds.sort((x, y) => x - y); return ds[Math.floor(ds.length / 2)] / W; }
let _bt122 = null;
// o vão (px) entre a coluna do _feixe e o contorno da cabeça de k, na altura do rosto dele; eixo = a distância do eixo ao centro do rosto, r = o meio-contorno da cabeça
function vaoFeixe(k) { const F = _feixe, Rt = camR(), Fc = rostoCartao(k), qf = SPx(Fc), r = Math.abs(SPx(poseCartao(k, 476, 300))[0] - qf[0]), A = V3(F.P.x, Fc.y, F.P.z), qa = SPx(A);
  let rr = 0; for (const m of F.ms) if (m.userData.feixe === 'largo') rr = Math.max(rr, 0.8 * 0.5 * m.scale.x);
  const Rpx = Math.abs(SPx(A.clone().addScaledVector(Rt, rr))[0] - qa[0]), eixo = Math.abs(qa[0] - qf[0]); return { vao: eixo - Rpx - r, eixo, r }; }
// ——— [146] regras próprias desta história (Ezequiel 18,25-28), cada uma com o seu caso NO LIMITE em p_teste146.js (regra 140). As de 127/132/142 que valem aqui
//     (B1 mão que salta, B2/B2b braços e punhos em W, E1 ergue o rosto, V2 a volta, G1 glow sem borda, C1 o céu do mesmo lugar) vêm iguais; as NOVAS: P1 (o povo que
//     insiste), D1 (o dedo apontado sem raiva), L1 (o justo longe da luz, nada mórbido), PL1 (a pele não marca o justo nem o ímpio), A2 (aliviados), NV1 (coração novo) ———
const _maoTela146 = {}, _wAnt146 = {}, _volAnt146 = {};   // por QUADRO (round(t·30)): a AUDIT roda o mesmo t mais de uma vez: compara com o quadro f − 1
// o lado da LUZ na tela para k: +1 = a luz está à direita do rosto dele, −1 = à esquerda
const ladoLuz = (k, P) => Math.sign(camR().dot(P.clone().sub(rostoCartao(k)))) || 1;   // [146 · regra 187] pelo vetor DIREITO da câmera (nunca projetando um ponto que pode estar atrás dela: o x sai invertido)
// o maior alfa (0–255) na BORDA da textura de um glow (cache por canvas)
const _bordaCache = new Map();
function alfaBorda(m) { const cv = m.material && m.material.map && m.material.map.image; if (!cv || !cv.getContext) return 0; if (_bordaCache.has(cv)) return _bordaCache.get(cv);
  const g = cv.getContext('2d'), w = cv.width, h = cv.height, d = g.getImageData(0, 0, w, h).data; let mx = 0;
  for (let x = 0; x < w; x++) for (const y of [0, h - 1]) mx = Math.max(mx, d[4 * (y * w + x) + 3]);
  for (let y = 0; y < h; y++) for (const x of [0, w - 1]) mx = Math.max(mx, d[4 * (y * w + x) + 3]);
  _bordaCache.set(cv, mx); return mx; }
// ——— [v147 · revisão 1] CB1 (a coluna desce até a poça, regra 103) e GB1 (glow cortado na borda, regras 6/68): as medidas, usadas pela AUDIT e pelos casos de teste ———
const POCAS146 = () => [POCA_H, POCA_A, POCA_C];
// o raio NORMALIZADO de um ponto do chão numa poça (0 = centro, 1 = a borda do círculo de mkPoca, raio 0,75 antes da escala); o alfa da textura é ≥ 0,75 até 0,6
function rPoca146(m, P) { m.updateMatrixWorld(); const L = m.worldToLocal(P.clone()); return Math.hypot(L.x, L.y) / 0.75; }
const pocaEm146 = P => { let r = 9; for (const m of POCAS146()) if (m.visible && m.material.opacity >= 0.3) r = Math.min(r, rPoca146(m, P)); return r; };
// a PONTA VISÍVEL da coluna: o ponto da peça 'largo' mais BAIXA (ao longo do eixo U0) a 0,6 da meia-altura dela, onde o alfa cai a 40% do pico dela
function pontaColuna146(F) { let lo = null, dmin = 1e9; for (const m of F.ms) { if (m.userData.feixe !== 'largo' || !m.visible) continue; const d = m.position.clone().sub(F.P).dot(F.U0); if (d < dmin) { dmin = d; lo = m; } }
  return lo ? lo.position.clone().addScaledVector(F.U0, -0.6 * 0.5 * lo.scale.y) : null; }
// a borda de TRÁS do núcleo da poça (r ≤ 0,5) a partir do pé G da coluna, na direção que se afasta da câmera (no chão); null = G fora de qualquer núcleo
function bordaPoca146(G) { if (pocaEm146(G) > 0.5) return null; const d = G.clone().sub(cam.position).setY(0).normalize(); let E = G.clone();
  for (let i = 1; i <= 400; i++) { const Q = G.clone().addScaledVector(d, 0.02 * i); if (pocaEm146(Q) > 0.5) break; E = Q; } return E; }
// CB1: [] = ok; senão a lista de falhas desta coluna
function colunaBase146() { const F = _feixe; if (!F || F.k || !F.ms.length) return []; const A = proj(F.P.x, 1.06, F.P.z); if (A[2] >= 1 || Math.abs(A[0]) > 1) return [];   // (o eixo fora do quadro: nada a conferir)
  const G = V3(F.P.x, 0.045, F.P.z), qG = proj(G.x, G.y, G.z), out = [];
  if (qG[2] >= 1 || Math.abs(qG[0]) > 1 || Math.abs(qG[1]) > 1) return [`COLUNA SEM BASE: o pé da coluna fora do quadro (regra 103: ela desce até a poça DENTRO do quadro)`];
  const r = pocaEm146(G); if (r > 0.5) return [`COLUNA SEM BASE: nenhuma poça no pé da coluna (r ${r.toFixed(3)} > 0,5 do raio: termina no ar, regra 103)`];
  const T = pontaColuna146(F), E = bordaPoca146(G); if (T && E) { const yT = SPx(T)[1], yE = SPx(E)[1]; if (yE > yT) out.push(`COLUNA SEM BASE: a ponta visível da coluna ${(yE - yT).toFixed(1)} px ACIMA da poça (termina no ar: tocha ou chama, regra 103)`); }
  return out; }
// GB1: o NÚCLEO (alfa ≥ 50% do pico: r ≤ 0,5) de todo glow visível (os pools q/b/p/e e as poças) fica INTEIRO dentro do quadro na horizontal ou INTEIRO fora:
//   núcleo cruzando a borda esquerda ou direita = mancha FATIADA. Devolve [lado, x0, x1, nome] do primeiro cortado (null = nenhum)
function glowCortado146() { const R = V3(1, 0, 0).applyQuaternion(cam.quaternion), U = V3(0, 1, 0).applyQuaternion(cam.quaternion);
  const corta = (qs, nome) => { const v = qs.filter(q => q[2] < 1); if (v.length < qs.length || !v.length) return null; const x0 = Math.min(...v.map(q => q[0])), x1 = Math.max(...v.map(q => q[0]));
    if (Math.max(...v.map(q => q[1])) < 0 || Math.min(...v.map(q => q[1])) > H) return null;   // (o núcleo inteiro acima ou abaixo do quadro: nada dele aparece)
    if (x0 < 0 && x1 > 0) return ['esquerda', x0, x1, nome]; if (x0 < W && x1 > W) return ['direita', x0, x1, nome]; return null; };
  for (const [tp, ms] of Object.entries(POOLS)) for (const m of ms) { if (!m.visible || m.material.opacity < 0.05) continue;
    const qs = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => SPx(m.position.clone().addScaledVector(R, a * 0.25 * m.scale.x).addScaledVector(U, b * 0.25 * m.scale.y)));
    const c = corta(qs, `glow '${tp}'${m.userData.feixe ? ' (coluna)' : ''}`); if (c) return c; }
  for (const [nome, m] of [['POCA_H', POCA_H], ['POCA_A', POCA_A], ['POCA_C', POCA_C]]) { if (!m.visible || m.material.opacity < 0.05) continue; m.updateMatrixWorld();
    const qs = []; for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * Math.PI; qs.push(SPx(m.localToWorld(V3(0.375 * Math.cos(a), 0.375 * Math.sin(a), 0)))); }
    const c = corta(qs, 'a poça ' + nome); if (c) return c; }
  return null; }
const fimPlano146 = t => CORTES146.find(c => c > t + 1e-6) ?? DUR;
function auditoria146(res, vis) {
  const vk = vis.map(([k]) => k), f = Math.round(_t * 30);
  // (B1 · de 127/132, regra 2) nenhuma MÃO desenhada SALTA: de um quadro para o seguinte do MESMO plano, cada mão anda no máximo 5% da largura na TELA
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms) continue;
    for (const sd of [-1, 1]) { const q = SPx(poseCartao(k, ...bracoPos(po.arms, sd).mao)), id = k + '|' + sd, A = _maoTela146[id + '|' + (f - 1)]; _maoTela146[id + '|' + f] = { cena: _cena, q };
      if (A && A.cena === _cena) { const d = Math.hypot(q[0] - A.q[0], q[1] - A.q[1]) / W; if (d > 0.05) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} SALTA ${(d * 100).toFixed(1)}% da largura num quadro (> 5%: regra 2)`); break; } } } }
  // (B2 · de 127/132) BRAÇOS EM W: os DOIS antebraços erguidos quase na vertical
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms) continue;
    const ergue = sd => { const b = bracoPos(po.arms, sd), sobe = b.cot[1] - b.mao[1]; return sobe >= 40 && Math.abs(b.mao[0] - b.cot[0]) < 0.6 * sobe; };
    if (ergue(-1) && ergue(1)) res.caixas.push(`BRAÇOS EM W: ${k} com os dois antebraços erguidos (regras 2/36)`); }
  // (B2b · de 127/132) os DOIS punhos altos no peito, cada um do seu lado, por mais de 3 quadros
  for (const k of vk) { const po = _pose[k], id = k + '|' + f; if (!po || !po.arms) continue; const A = _wAnt146[k + '|' + (f - 1)];
    const b = [-1, 1].map(sd => bracoPos(po.arms, sd)), mb = po.arms.mb || (po.maoBoca === true ? 1 : po.maoBoca || 0);
    const w = mb < 0.9 && b.every(x => x.mao[1] < 575 && x.cot[1] - x.mao[1] >= 30) && Math.abs(b[1].mao[0] - b[0].mao[0]) >= 60;
    const n = w ? ((A && A.cena === _cena ? A.n : 0) + 1) : 0; _wAnt146[id] = { cena: _cena, n };
    if (n > 3) res.caixas.push(`PUNHOS ALTOS EM W: ${k} com as duas mãos altas no peito, cada uma do seu lado, por ${n} quadros (> 3)`); }
  // (E1 · de 142 · "o ímpio vive": PARA e ERGUE o rosto para a luz · regras 71/131) depois do verbo (_ergue146): ele está PARADO (sem passo), o rosto ERGUIDO (ergue ≥ 0,2),
  //   a cabeça e as pupilas viradas para o lado da LUZ na tela (look ≥ 0,3, cabeca ≥ 3 para lá), os olhos abertos e sem raiva
  if (_ergue146 && cards[_ergue146.k].m.visible) { const { k, luz } = _ergue146, po = _pose[k] || {}, lado = ladoLuz(k, luz);
    if (po.anda) res.caixas.push(`ERGUE O ROSTO: ${k} ainda anda (o verbo é PARAR e erguer o rosto)`);
    if ((po.ergue || 0) < 0.2) res.caixas.push(`ERGUE O ROSTO: ${k} sem erguer o rosto (ergue ${(po.ergue || 0).toFixed(4)} < 0,2)`);
    if ((po.look || 0) * lado < 0.3) res.caixas.push(`ERGUE O ROSTO: ${k} não olha para a luz (look ${(po.look || 0).toFixed(4)})`);
    if ((po.cabeca || 0) * lado < 3) res.caixas.push(`ERGUE O ROSTO: a cabeça de ${k} não vira para a luz (cabeca ${(po.cabeca || 0).toFixed(3)})`);
    if (FECHA.includes(po.e) || ['raiva', 'trama'].includes(FAMILIA(po.e))) res.caixas.push(`ERGUE O ROSTO: ${k} com '${po.e}' (olhos fechados ou raiva)`); }
  // (V2 · de 142 · "muda de rumo": anda em direção à luz (câmera fixa) · regras 10/38/149) enquanto VOLTA (_volta146): a cada quadro com passo,
  //   o pé dele anda NA TELA para o lado da luz (se a câmera corre mais que ele, ele recua na tela = ERRO), o olhar vai para a luz (look ≥ 0,3 para lá); no último
  //   quadro do plano, o deslocamento total na tela desde 'desde' é ≥ 1/3 da largura
  if (_volta146 && _t >= _volta146.desde && _t <= (_volta146.ate ?? 99) && cards[_volta146.k].m.visible) { const { k, luz } = _volta146, po = _pose[k] || {}, lado = ladoLuz(k, luz);
    const x = SPx(cards[k].m.position)[0], id = _cena + '|' + k, A = _volAnt146[id + '|' + (f - 1)]; _volAnt146[id + '|' + f] = { x, x0: A ? A.x0 : x };
    if (A && po.anda && (x - A.x) * lado < 0) res.caixas.push(`VOLTA: ${k} recua na tela ${((x - A.x) * lado / W * 100).toFixed(2)}% num quadro (a câmera mais rápida que o passo, ou ele anda para longe da luz)`);
    if ((po.look || 0) * lado < 0.3) res.caixas.push(`VOLTA: ${k} não olha para a luz para onde volta (look ${(po.look || 0).toFixed(4)})`);
    if (_t + 1 / 30 >= Math.min(fimPlano146(_t), _volta146.ate ?? 99) - 1e-6) { const tot = (x - (A ? A.x0 : x)) * lado; if (tot < W / 3) res.caixas.push(`VOLTA: ${k} cruza só ${(tot / W * 100).toFixed(2)}% da largura no plano (< 1/3: regra 38)`); } }
  // (A2 · de 142 · "convertam-se": rostos aliviados, sem sorriso presunçoso · regras 30/72) depois de _alivio146: cada um do povo olha para a LUZ (look ≥ 0,3 para lá),
  //   ergue o rosto (≥ 0,15), os olhos ABERTOS e a boca serena ou alegre ('serenoN' / 'alegre': pv4 tem cílios e o serenoN dela vira 'alegre')
  if (_alivio146) for (const k of _alivio146.ks) { if (!cards[k].m.visible) continue; const po = _pose[k] || {}, lado = ladoLuz(k, _alivio146.luz);
    if (!['serenoN', 'alegre'].includes(po.e)) res.caixas.push(`ALIVIADO: ${k} com '${po.e}' (só olhos abertos e boca serena: 'serenoN' ou 'alegre')`);
    if ((po.look || 0) * lado < 0.3) res.caixas.push(`ALIVIADO: ${k} não olha para a luz (look ${(po.look || 0).toFixed(4)})`);
    if ((po.ergue || 0) < 0.15) res.caixas.push(`ALIVIADO: ${k} sem erguer o rosto (ergue ${(po.ergue || 0).toFixed(4)} < 0,15)`); }
  // (P1 · pedido "o povo aponta e insiste: 'não é justo', 'teu caminho não é correto'") enquanto o povo reclama (_pera146): a expressão é da DÚVIDA (perplexo/confuso) ou,
  //   para quem fala a queixa, TRISTE (falaTriste) — nunca raiva, trama (desdém), riso ou susto
  if (_pera146 && _t >= _pera146.desde && _t <= _pera146.ate) for (const k of _pera146.ks) { if (!cards[k].m.visible) continue; const e = (_pose[k] || {}).e, fm = FAMILIA(e);
    if (!['duvida', 'triste'].includes(fm)) res.caixas.push(`QUEIXA: ${k} com '${e}' (família ${fm}: só dúvida ou tristeza, nunca raiva, desdém, riso ou susto)`); }
  // (D1 · pedido "apontar o dedo SEM raiva violenta" · regras 3/173/183 e as lições "braço reto como barra horizontal") enquanto aponta (_dedo146): o rosto sem raiva,
  //   desdém nem riso; o COTOVELO abaixo do ombro (v ≥ 470); o braço DOBRADO (o ângulo entre o braço e o antebraço ≥ 25°: braço esticado = barra); a mão à altura do
  //   peito (v 480–600) e do lado do alvo na tela
  if (_dedo146) for (const k of _dedo146.ks) { if (!cards[k].m.visible) continue; const po = _pose[k] || {}, fm = FAMILIA(po.e); if (!po.arms) continue;
    if (['raiva', 'trama', 'alegre'].includes(fm) || RAIVA.includes(po.e)) res.caixas.push(`DEDO COM RAIVA: ${k} aponta com '${po.e}' (família ${fm})`);
    if (!po.dedo) res.caixas.push(`DEDO: ${k} sem o dedo apontado`);
    const b = bracoPos(po.arms, 1), a1 = Math.atan2(b.cot[0] - b.sh[0], b.cot[1] - b.sh[1]), a2 = Math.atan2(b.mao[0] - b.cot[0], b.mao[1] - b.cot[1]);
    const dobra = Math.abs(((a2 - a1) * 180 / Math.PI + 540) % 360 - 180);
    if (b.cot[1] < 470) res.caixas.push(`DEDO: o cotovelo de ${k} acima de v 470 (v ${b.cot[1].toFixed(1)}: gesto de ameaça)`);
    if (dobra < 25) res.caixas.push(`DEDO: o braço de ${k} ESTICADO como barra (dobra ${dobra.toFixed(1)}° < 25°)`);
    if (b.mao[1] < 480 || b.mao[1] > 600) res.caixas.push(`DEDO: a mão de ${k} fora da altura do peito (v ${b.mao[1].toFixed(0)})`);
    const qm = SPx(poseCartao(k, ...b.mao)), qs = SPx(poseCartao(k, ...b.sh)); if ((qm[0] - qs[0]) * _dedo146.alvo <= 0) res.caixas.push(`DEDO: ${k} aponta para o lado oposto do alvo`); }
  // (L1 · pedido "'morre' sem nada mórbido: a pessoa se afasta da luz e fica sozinha") depois de 'desde' (_longe146): o justo a ≥ 3,5 m da luz (no chão), nenhuma luz do
  //   Senhor nele (nenhum glow 'p'/'e' a menos de 1,2 m dele), em pé (nunca deitado, sentado ou ajoelhado), e o rosto triste ou abatido (nunca alegre nem susto)
  if (_longe146 && _t >= (_longe146.desde || 0) && cards[_longe146.k].m.visible) { const { k, luz } = _longe146, P = cards[k].m.position, po = _pose[k] || {}, d = Math.hypot(P.x - luz.x, P.z - luz.z);
    if (d < 3.5) res.caixas.push(`LONGE: o justo ${k} a ${d.toFixed(3)} m da luz (< 3,5 m)`);
    for (const tp of ['p', 'e']) for (const m of POOLS[tp]) if (m.visible && m.material.opacity > 0.02 && Math.hypot(m.position.x - P.x, m.position.z - P.z) < 1.2) { res.caixas.push(`LUZ NO JUSTO: um glow da luz a ${Math.hypot(m.position.x - P.x, m.position.z - P.z).toFixed(2)} m de ${k} (ele se afastou dela)`); break; }
    if ((po.sd || 0) > 0.01 || (po.aj || 0) > 0.01 || po.deitado) res.caixas.push(`LONGE: ${k} fora de pé (nada mórbido: nenhuma queda)`);
    if (['alegre', 'choque'].includes(FAMILIA(po.e))) res.caixas.push(`LONGE: ${k} com '${po.e}' (o justo que se afasta fica triste, nunca alegre nem em susto)`); }
  // (PL1 · pedido "o justo que cai e o ímpio que se converte NÃO marcados pela pele") a luminância da pele dos dois fica DENTRO da faixa do povo (entre a mais clara e a
  //   mais escura de cort2, cort1 e pv2) e a diferença entre os dois é ≤ 25 (de 255): nenhum dos dois é o mais claro ou o mais escuro, nem o oposto do outro
  if (vk.includes('homem') || vk.includes('impio')) { const lu = h => { const c = new THREE.Color(h); return 255 * (0.299 * c.r + 0.587 * c.g + 0.114 * c.b); };
    const pv = ['cort2', 'cort1', 'pv2'].map(k => lu(ELENCO[k].pele)), lo = Math.min(...pv), hi = Math.max(...pv), lj = lu(ELENCO.homem.pele), li = lu(ELENCO.impio.pele);
    for (const [k, l] of [['homem', lj], ['impio', li]]) if (l <= lo || l >= hi) res.caixas.push(`PELE: ${k} (lum ${l.toFixed(1)}) fora da faixa do povo (${lo.toFixed(1)}–${hi.toFixed(1)}): a cor da pele marca o papel`);
    if (Math.abs(lj - li) > 25) res.caixas.push(`PELE: o justo e o ímpio com ${Math.abs(lj - li).toFixed(1)} de diferença de luminância (> 25): claro × escuro`); }
  // (NV1 · pedido "coração novo SEM coração e sem letras: a luz entrando na pessoa e o rosto se iluminando" · regras 13/194) depois de _novo146: a contraluz (glow 'p') está
  //   ATRÁS do cartão de k (mais longe da câmera que ele) com alfa ≥ 0,25, nenhum glow na frente dele, os olhos ABERTOS e o rosto erguido (≥ 0,2)
  if (_novo146 && cards[_novo146.k].m.visible) { const k = _novo146.k, po = _pose[k] || {}, P = cards[k].m.position, dC = cam.position.distanceTo(P); let atras = 0, frente_ = 0;
    for (const m of POOLS.p) if (m.visible && m.material.opacity > 0.02 && Math.hypot(m.position.x - P.x, m.position.z - P.z) < 1.0) { if (cam.position.distanceTo(m.position) > dC + 0.05) atras = Math.max(atras, m.material.opacity); else frente_++; }
    if (atras < 0.25) res.caixas.push(`CORAÇÃO NOVO: nenhuma luz ATRÁS de ${k} (alfa ${atras.toFixed(3)} < 0,25)`);
    if (frente_) res.caixas.push(`CORAÇÃO NOVO: glow NA FRENTE de ${k} (pinta o cartão: regras 13/194)`);
    if (FECHA.includes(po.e)) res.caixas.push(`CORAÇÃO NOVO: ${k} de olhos fechados ('${po.e}')`);
    if ((po.ergue || 0) < 0.2) res.caixas.push(`CORAÇÃO NOVO: ${k} sem erguer o rosto (ergue ${(po.ergue || 0).toFixed(4)} < 0,2)`); }
  // (CB1 · revisão 1 da v147 · regra 103) a COLUNA de luz sem dono, com o eixo dentro do quadro, DESCE ATÉ A POÇA: o pé dela no chão dentro do quadro, uma poça visível
  //   (opacidade ≥ 0,3) com o pé a ≤ 0,5 do raio dela, e a ponta visível da coluna (a peça mais baixa a 0,6 da meia-altura) na tela NO MÁXIMO na altura da borda de trás
  //   do núcleo da poça (nenhum px de chão entre as duas). Coluna que termina no ar lê como tocha ou chama (o 22 da v147 reprovado)
  for (const e of colunaBase146()) res.caixas.push(e);
  // (GB1 · revisão 1 da v147 · regras 6/68) nenhum GLOW com o NÚCLEO (alfa ≥ 50%) cortado pela borda ESQUERDA ou DIREITA do quadro: a mancha fatiada (o 20 da v147, 47,0 s)
  { const c = glowCortado146(); if (c) res.caixas.push(`GLOW CORTADO na borda ${c[0]}: ${c[3]} com o núcleo de x ${c[1].toFixed(1)} a ${c[2].toFixed(1)} px (mancha fatiada: regras 6/68)`); }
  // (G1 · revisores "glow com borda dura em QUALQUER borda do quad") todo GLOW visível (os pools q/b/p/e e a poça) tem alfa ZERO em todas as bordas da textura
  //   (alfa máximo na borda ≤ 2 de 255): borda dura vira um retângulo de luz
  for (const m of [...Object.values(POOLS).flat(), POCA_H, POCA_A, POCA_C]) { if (!m.visible || m.material.opacity < 0.02) continue; const a = alfaBorda(m);
    if (a > 2) { res.caixas.push(`GLOW com BORDA DURA: alfa ${a} na borda do quad (> 2: vira retângulo)`); break; } }
  // (C1 · de 132, regra 160) o CÉU do mesmo lugar e da mesma hora é o MESMO em todos os planos
  { const a = AMB[_amb178] || AMB.rua, top = new THREE.Color(a.top), hor = new THREE.Color(a.hor), d = (c1, c2) => Math.max(Math.abs(c1.r - c2.r), Math.abs(c1.g - c2.g), Math.abs(c1.b - c2.b)) * 255;
    const dt = d(skyMat.uniforms.top.value, top), dh = d(skyMat.uniforms.hor.value, hor); if (dt > 2 || dh > 2) res.caixas.push(`CÉU muda de cor no mesmo lugar e hora (Δ ${Math.max(dt, dh).toFixed(0)} > 2: regra 160)`); }
}
// ═════════ [178] AUDIT própria do vale dos ossos (cada regra com um caso em partes/testes.sh que PRECISA falhar e outro no LIMITE EXATO que não pode falhar: regra 140) ═════════
const _M4 = new THREE.Matrix4(), _P4 = new THREE.Vector3(), _Q4 = new THREE.Quaternion(), _S4 = new THREE.Vector3();
// as pontas de cada osso À VISTA, lidas da matriz desenhada (a AUDIT mede o desenho, não o alvo: regra 188): [[q da ponta −, q da ponta +] para as alturas do nó]
function ossosTela() { const o = []; if (!OSSO_IM[0].visible) return o;
  OSSOS.forEach((os, idx) => { const m = OSSO_IM[os.cls]; m.getMatrixAt(os.ii, _M4); _M4.decompose(_P4, _Q4, _S4); if (_S4.x < 0.5 || _P4.y < -10) return;   // (o osso escondido do plano fica em y = −50: não conta)
    const ax = V3(1, 0, 0).applyQuaternion(_Q4).multiplyScalar(OSSO_L[os.cls] / 2 + 0.07), pts = [];
    for (const s of [-1, 1]) for (const dy of [-0.05, 0.07]) pts.push(proj(_P4.x + s * ax.x, _P4.y + s * ax.y + dy, _P4.z + s * ax.z));
    o.push({ idx, P: _P4.clone(), pts }); }); return o; }
const dentro178 = q => q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1;
// o limite exato injetado pelos casos de teste (regra 140): o valor MEDIDO vira o limite (não acusa) ou o medido + 0,0001 (acusa)
const lim178 = (nome, medido, lim) => TESTE === nome + 'Exato' ? medido : TESTE === nome + 'Acima' ? medido + 1e-4 : lim;
const _salto178 = {}, SALTO178_R = 3;
function pontosPose178(k) { const po = _pose[k], D = ELENCO[k]; if (!po || !po.arms || !D) return null;
  const SPp = P => { const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H]; }, o = SPp(poseCartao(k, 300, 455));
  const rel = (u, v) => { const p = SPp(poseCartao(k, u, v)); return [p[0] - o[0], p[1] - o[1]]; }, r = {};
  for (const sd of [-1, 1]) { const Bq = bracoPos(po.arms, sd), lado = sd < 0 ? 'esquerdo' : 'direito'; r['cotovelo ' + lado] = rel(...Bq.cot); r['mão ' + (sd < 0 ? 'esquerda' : 'direita')] = rel(...Bq.mao); }
  const top = D.coroa ? 50 : D.capacete ? 70 : D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, dv = (po.aceno || 0) + 58 * Math.min(1, po.queixo || 0);
  r['topo da cabeça'] = rel(...rotCab(po, po.nega || 0, top + dv - 430)); return r; }
// [r8] as linhas desenhadas do cartão k entre v0 e v1 (a cada 6 px do canvas), na tela: [y, x da esquerda, x da direita], só as de dentro do quadro
function linhasPx178(k, v0, v1, u0, u1) { const c = cards[k], q = c.q, X0 = Math.floor((u0 + 100) * q), w = Math.floor((u1 - u0) * q), Y0 = Math.floor(v0 * q), h = Math.min(Math.floor(1000 * q), Math.floor(v1 * q)) - Y0, d = c.g.getImageData(X0, Y0, w, h).data, o = [], st = Math.max(1, Math.round(6 * q));
  for (let j = 0; j < h; j += st) { let a = -1, b = -1; for (let i = 0; i < w; i++) if (d[(j * w + i) * 4 + 3] > 40) { if (a < 0) a = i; b = i; } if (a < 0) continue;
    const v = (Y0 + j) / q, A = SPx(doCartao(k, (X0 + a) / q - 100, v)), B = SPx(doCartao(k, (X0 + b) / q - 100, v)); if (A[2] > 1 || B[2] > 1 || A[1] < 0 || A[1] > H || Math.max(A[0], B[0]) < 0 || Math.min(A[0], B[0]) > W) continue;
    o.push([(A[1] + B[1]) / 2, Math.min(A[0], B[0]), Math.max(A[0], B[0])]); } return o; }
// o menor vão (fração da largura) entre a barra/os pés de um cartão e a cabeça de outro; null se nenhum par está a menos de 15%
function vaoPisa178(vk) { const L = vk.filter(k => cards[k].m.visible).map(k => { const F = SPx(doCartao(k, 300, 292)), T = SPx(doCartao(k, 300, 40)), P = SPx(doCartao(k, 300, 1000)), S = SPx(doCartao(k, 300, 760)); return { k, F, r: Math.hypot(F[0] - T[0], F[1] - T[1]), P, S, ok: F[2] < 1 && P[2] < 1 }; }).filter(o => o.ok), lin = {}; let m = null;
  for (const A of L) for (const B of L) { if (A === B) continue; const y = Math.max(Math.min(A.P[1], A.S[1]), Math.min(Math.max(A.P[1], A.S[1]), B.F[1])); if (Math.abs(y - B.F[1]) > B.r + 0.15 * W || Math.abs(A.P[0] - B.F[0]) > A.r + B.r + 0.15 * W) continue;
    const la = lin['p' + A.k] ||= linhasPx178(A.k, 760, 1000, 60, 540), lb = lin['c' + B.k] ||= linhasPx178(B.k, 40, 400, 130, 470);
    for (const a of la) for (const b of lb) { const g = Math.hypot(Math.max(0, a[1] - b[2], b[1] - a[2]), a[0] - b[0]) / W; if (!m || g < m.g) m = { g, a: A.k, b: B.k }; } }
  return m; }
function auditoria178(res, vis) {
  const vk = vis.map(([k]) => k), f = Math.round(_t * 30), ult = _t + 1 / 30 >= fimPlano178(_t) - 1e-6;
  const OT = ossosTela();
  // (OS1 · regras 8/27: o objeto do verbo à vista na palavra) nas palavras dos OSSOS (_ossosChave: "lotado de ossos", "espalhado", "esses ossos", "barulho/tremor",
  //   "juntando"), o conjunto de ossos À VISTA ocupa na tela ≥ min da ALTURA do quadro (a caixa que vai do osso mais alto ao mais baixo, recortada no quadro)
  if (_ossosChave && _t >= _ossosChave.a - 1e-6 && _t <= _ossosChave.b + 1e-6) { let y0 = 9, y1 = -9;
    for (const o of OT) for (const q of o.pts) if (q[2] < 1) { y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
    const hb = OT.length ? Math.max(0, Math.min(1, y1) - Math.max(-1, y0)) / 2 : 0, mn = lim178('os1', hb, _ossosChave.min);
    if (hb < mn) res.caixas.push(`OSSOS À VISTA: o conjunto ocupa ${(hb * 100).toFixed(2)}% da altura na palavra (< ${(mn * 100).toFixed(2)}%: regras 8/27, OS1)`); }
  // (OS2 · regras 6/68) nenhum OSSO FATIADO pela borda: cada osso desenhado fica INTEIRO dentro do quadro ou INTEIRO fora (lido da matriz desenhada)
  for (const o of OT) { const d = o.pts.filter(dentro178).length; if (d && d < o.pts.length) { res.caixas.push(`OSSO FATIADO na borda: o osso ${o.idx} com ${d} de ${o.pts.length} pontas dentro do quadro (regras 6/68, OS2)`); break; } }
  // (JT1 · regra 29 "o que o versículo transforma se MOVE ≥ 15% da altura na tela") no ÚLTIMO quadro do 16 ("cada um no seu lugar"): todo osso à vista está NO SEU LUGAR
  //   (a menos de 1 cm do alvo) e o maior caminho de um osso (de espalhado até o lugar, na tela deste quadro) é ≥ 15% da altura
  if (_cena.startsWith('16') && ult) { let mx = 0, fora = 0;
    for (const o of OT) { const os = OSSOS[o.idx]; if (Math.hypot(o.P.x - os.T[0], o.P.z - os.T[1]) > 0.01) fora++;
      const a = proj(os.S[0], OSSO_Y, os.S[1]), b = proj(os.T[0], OSSO_Y, os.T[1]); mx = Math.max(mx, Math.hypot((a[0] - b[0]) * W / 2, (a[1] - b[1]) * H / 2) / H); }
    if (fora) res.caixas.push(`JUNTANDO: ${fora} osso(s) à vista fora do lugar no fim do plano (cada um no SEU lugar: JT1)`);
    const mn = lim178('jt1', mx, 0.15); if (mx < mn) res.caixas.push(`JUNTANDO: o maior caminho de osso na tela é ${(mx * 100).toFixed(2)}% da altura (< ${(mn * 100).toFixed(2)}%: regra 29, JT1)`); }
  // (PE1 · "nervos, carne, pele" NA palavra, regras 131/158: nada antes de −0,3 s da palavra) NERVOS antes de 40,90, CARNE antes de 41,62, PELE antes de 42,30 = ERRO;
  //   e depois de OSSO_FIM (43,05) nenhum osso à mostra e a pele de todo corpo à vista INTEIRA (opacidade ≥ 0,99: a luz cobre os ossos, nada "meio carne")
  { const cedo = [['nervos', 40.90], ['carne', 41.62], ['pele', 42.30]];
    for (const F of FIGS) { if (!F.G.visible) continue; for (const [n, a] of cedo) if (_t < a - 1e-6 && F.ms[n].material.opacity > 0.01) { res.caixas.push(`${n.toUpperCase()} antes da palavra (${_t.toFixed(3)} s < ${a.toFixed(2)}: PE1)`); break; }
      if (_t >= OSSO_FIM && _t < CORTES178[22] && F.ms.pele.material.opacity < 0.99) { res.caixas.push(`PELE incompleta depois de ${OSSO_FIM} s (opacidade ${F.ms.pele.material.opacity.toFixed(3)} < 0,99: PE1)`); break; } }
    if (_t >= OSSO_FIM && OT.length) res.caixas.push(`OSSO À MOSTRA depois da pele (${OT.length} osso(s) em ${_t.toFixed(2)} s: PE1)`); }
  // (CO2 · regras 8/29: o que se transforma À VISTA na palavra) nas palavras dos CORPOS DE LUZ (_corposChave: "nervos, carne, pele", "entra", "levantam"), os corpos à vista
  //   ocupam juntos na tela ≥ min da ALTURA do quadro (a caixa dos pontos de todos eles: cabeça, pés, mãos e meio, recortada no quadro)
  if (_corposChave && _t >= _corposChave.a - 1e-6 && _t <= _corposChave.b + 1e-6) { let y0 = 9, y1 = -9, n = 0; const pts = [[0, 0], [0, 1.885], [-0.5, 0.92], [0.5, 0.92], [0, 0.95]].map(([x, y]) => V3(x * FIG_S, y * FIG_S, 0.17));
    for (const F of FIGS) { if (!F.G.visible) continue; F.G.updateMatrixWorld(true); const qs = pts.map(p => { const Wp = F.G.localToWorld(p.clone()); return proj(Wp.x, Wp.y, Wp.z); });
      if (!qs.every(q => q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1)) continue;   // [r3] só conta o corpo que está DENTRO do quadro (antes contava a altura de corpos fora do quadro pelos lados: no 22 nenhum corpo aparecia e CO2 passava)
      n++; for (const q of qs) { y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); } }
    const hb = n ? Math.max(0, Math.min(1, y1) - Math.max(-1, y0)) / 2 : 0, mn = lim178('co2', hb, _corposChave.min);
    if (hb < mn) res.caixas.push(`CORPOS DE LUZ À VISTA: ocupam ${(hb * 100).toFixed(2)}% da altura na palavra (< ${(mn * 100).toFixed(2)}%: regras 8/29, CO2)`); }
  // (CO1 · regras 6/68) nenhum CORPO DE LUZ fatiado pela borda (a cabeça, os pés, as mãos e o meio: inteiro dentro ou inteiro fora)
  { const pts = [[0, 0], [0, 1.885], [-0.5, 0.92], [0.5, 0.92], [0, 0.95]].map(([x, y]) => V3(x * FIG_S, y * FIG_S, 0.17));
    for (const F of FIGS) { if (!F.G.visible) continue; F.G.updateMatrixWorld(true); let d = 0; for (const p of pts) { const Wp = F.G.localToWorld(p.clone()); if (dentro178(proj(Wp.x, Wp.y, Wp.z))) d++; }
      if (d && d < pts.length) { res.caixas.push(`CORPO DE LUZ FATIADO na borda (${d} de ${pts.length} pontos dentro: regras 6/68, CO1)`); break; } } }
  // (CO1 · silhueta inteira, [r5] revisão 2) nenhuma parte da SILHUETA do corpo de luz (com o brilho da pele) cruza a borda do quadro: inteiro dentro ou inteiro fora (a ponta de uma 4ª silhueta no canto do 18)
  { let gm = 1e9, gf = -1; for (const f of _corposVis) { const F = FIGS[f]; if (!F.G.visible) continue; const mb = margemBorda178(corpoPts178(F)); if (mb !== null && mb < gm) { gm = mb; gf = f; } }
    if (gm < 1e8) { const lm = lim178('co1', gm, 0); if (gm < lm) res.caixas.push(`CORPO DE LUZ CORTADO pela borda (silhueta inteira do corpo ${gf}: ${(gm * 100).toFixed(2)}% < ${(lm * 100).toFixed(2)}% da largura: regras 6/68, CO1)`); } }
  // (CC1/CC2 · regras 185/195, revisão 2: "as silhuetas de luz se FUNDEM numa mancha branca com 3 cabeças") quaisquer dois corpos de luz à vista: o vão entre as SILHUETAS (com o brilho da pele) ≥ 1% da LARGURA (o número da regra 195)
  //   e o vão entre as CABEÇAS sólidas ≥ 3% (o mesmo da CO3): cada silhueta com contorno e vão próprios
  if (_corposVis.length > 1) { const L = _corposVis.filter(f => FIGS[f].G.visible).map(f => ({ f, S: corpoPts178(FIGS[f]), h: cabecaPx178(FIGS[f]) })).filter(o => margemBorda178(o.S) !== null); let g1 = 1e9, g2 = 1e9, p1 = '', p2 = '';
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const a = vaoCorpos178(L[i].S, L[j].S), c = L[i].h.z > 1 || L[j].h.z > 1 ? 1e9 : vaoCabecas178(L[i].h, L[j].h); if (a < g1) { g1 = a; p1 = L[i].f + ' e ' + L[j].f; } if (c < g2) { g2 = c; p2 = L[i].f + ' e ' + L[j].f; } }
    if (g1 < 1e8) { const lm = lim178('cc1', g1, 0.01); if (g1 < lm) res.caixas.push(`SILHUETAS DE LUZ FUNDIDAS (corpos ${p1}): vão de ${(g1 * 100).toFixed(2)}% da largura < ${(lm * 100).toFixed(2)}% (CC1: as luzes se juntam numa mancha)`); }
    if (g2 < 1e8) { const lm = lim178('cc2', g2, 0.03); if (g2 < lm) res.caixas.push(`CABEÇAS DE LUZ ENCOSTADAS (corpos ${p2}): vão de ${(g2 * 100).toFixed(2)}% da largura < ${(lm * 100).toFixed(2)}% (CC2: duas cabeças viram uma)`); } }
  // (FT1 · regras 6/68/165, revisão 2: "figura cortada na borda de CIMA") de todo cartão à vista (nomeado ou figurante): se alguma parte dele (topo da cabeça, ombro, joelho, pé, as pontas da barra) está no quadro,
  //   nenhuma parte fica acima da borda de cima (a barra de roupa de um figurante no topo do 26)
  { let gm = 1e9, gk = ''; for (const k of vk) { if (!cards[k].m.visible) continue; const qs = [topoCartao(k), poseCartao(k, 300, 330), poseCartao(k, 300, 700), poseCartao(k, 300, 930), poseCartao(k, 80, 930), poseCartao(k, 520, 930)].map(P => proj(P.x, P.y, P.z));
      if (!qs.some(q => q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1)) continue; const mt = Math.min(...qs.filter(q => q[2] < 1).map(q => (1 - q[1]) / 2)); if (mt < gm) { gm = mt; gk = k; } }
    if (gm < 1e8) { const lm = lim178('ft1', gm, 0); if (gm < lm) res.caixas.push(`FIGURA CORTADA na borda de CIMA: ${gk} com ${(gm * 100).toFixed(2)}% da altura (< ${(lm * 100).toFixed(2)}%: parte dela acima do quadro, FT1)`); } }
  // [r8] (PB1 · regras 186/195, revisão 3: "o homem de azul em pé na cabeça do rapaz de amarelo") em TODO plano, de quaisquer dois cartões à vista: a BARRA e os PÉS desenhados de um (alfa do canvas, v 760–1000)
  //   a ≥ 1% da LARGURA da CABEÇA desenhada do outro (alfa do canvas, v 40–400: cabelo, orelhas, véu, turbante); só conta o que está dentro do quadro
  { const g = vaoPisa178(vk); if (g) { const lm = lim178('pb1', g.g, 0.01); if (g.g < lm) res.caixas.push(`PÉS NA CABEÇA: a barra/os pés de ${g.a} a ${(g.g * 100).toFixed(2)}% da largura da cabeça de ${g.b} (< ${(lm * 100).toFixed(2)}%: lê em pé sobre a cabeça, PB1)`); } }
  // [r7] (DP1) no 23b ("de pé"), em TODO quadro: cada corpo de luz com silhueta à vista está DE PÉ (giro ≤ 0,001 rad), e há pelo menos 2 (a LV1 mede o levantar, no 23a)
  if (_cena.startsWith('23b')) { let n = 0, g = 0; for (const fi of _corposVis) { const F = FIGS[fi]; if (!F.G.visible || margemBorda178(corpoPts178(F)) === null) continue; n++; g = Math.max(g, Math.abs(F.G.rotation.x)); }
    if (g > 0.001) res.caixas.push(`DE PÉ: um corpo de luz inclinado ${(g * 180 / Math.PI).toFixed(2)}° no 23b (DP1)`); if (n < 2) res.caixas.push(`DE PÉ: só ${n} corpo(s) de luz à vista no 23b (DP1)`); }
  // (LV1 · regra 63 "levanta se mede no topo da cabeça: ≥ 15% da altura da TELA") no ÚLTIMO quadro do 23a e do 23b (câmera fixa): cada corpo À VISTA das duas fileiras da frente
  //   está DE PÉ (giro completo) e o topo da cabeça dele subiu ≥ 15% da altura em relação ao mesmo corpo DEITADO
  if (_cena.startsWith('23') && ult) { const Ht = V3(0, 1.885 * FIG_S, 0.17); let mn = 9, n = 0;
    FIGS.forEach((F, fi) => { if (!F.G.visible || F.r > 1) return; n++; const r0 = F.G.rotation.x; F.G.updateMatrixWorld(true); const a = F.G.localToWorld(Ht.clone());
      F.G.rotation.x = -Math.PI / 2; F.G.updateMatrixWorld(true); const b = F.G.localToWorld(Ht.clone()); F.G.rotation.x = r0; F.G.updateMatrixWorld(true);
      if (Math.abs(r0) > 1e-3) res.caixas.push(`LEVANTAM: o corpo ${fi} ainda não está de pé no fim do plano (giro ${(r0 * 180 / Math.PI).toFixed(1)}°: LV1)`);
      mn = Math.min(mn, (proj(a.x, a.y, a.z)[1] - proj(b.x, b.y, b.z)[1]) / 2); });
    if (!n) res.caixas.push('LEVANTAM: nenhum corpo da frente à vista (LV1)');
    else { const lm = lim178('lv1', mn, 0.15); if (mn < lm) res.caixas.push(`LEVANTAM: o topo de um corpo da frente sobe só ${(mn * 100).toFixed(2)}% da tela (< ${(lm * 100).toFixed(2)}%: regra 63, LV1)`); } }
  // (VT2 · "dos QUATRO ventos") enquanto a narração diz "quatro ventos" (49,68–50,48, dentro do 20): riscos de vento à vista vindo das QUATRO direções da tela
  //   (andando para a direita, para a esquerda, para baixo e para cima; o ângulo do risco na tela)
  if (_cena.startsWith('20') && _t >= 49.68 && _t <= 50.48) { const dirs = new Set();
    for (const m of VENTO) { if (!m.visible || m.material.opacity < 0.05) continue; const a = m.userData.ang; if (a === undefined) continue; dirs.add(Math.round((((a + Math.PI / 4) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) / (Math.PI / 2)) % 4); }
    if (dirs.size < 4) res.caixas.push(`QUATRO VENTOS: só ${dirs.size} direção(ões) de vento à vista em "quatro ventos" (VT2)`); }
  // (RL1 · regras 8/29/62/65) a PEDRA que ROLA (28): a pedra inteira no quadro a ≥ 5% de cada borda em todo quadro; no fim (k = 1) ela andou ≥ 15% da LARGURA na tela
  //   e o meio da PORTA de luz ficou DESCOBERTO (fora do disco da pedra na tela)
  if (_rola178) { const pr = []; for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * Math.PI, Wp = PEDRA_G.localToWorld(V3(Math.cos(a) * PEDRA_R, Math.sin(a) * PEDRA_R, 0.2)); pr.push(proj(Wp.x, Wp.y, Wp.z)); }
    const x0 = Math.min(...pr.map(q => q[0])), x1 = Math.max(...pr.map(q => q[0])), y0 = Math.min(...pr.map(q => q[1])), y1 = Math.max(...pr.map(q => q[1])), mg = Math.min(x0 + 1, 1 - x1, y0 + 1, 1 - y1) / 2;
    const mgl = lim178('rl1m', mg, 0.05); if (mg < mgl) res.caixas.push(`PEDRA perto da borda: ${(mg * 100).toFixed(2)}% (< ${(mgl * 100).toFixed(2)}%: regras 8/62, RL1)`);
    if (_rola178.k >= 1) { const c0 = proj(ROCHA_X, PEDRA_R + 0.03, ROCHA_F + 0.24), c1 = proj(PEDRA_G.position.x, PEDRA_G.position.y, PEDRA_G.position.z), dx = Math.abs(c1[0] - c0[0]) / 2;
      const dl = lim178('rl1', dx, 0.15); if (dx < dl) res.caixas.push(`PEDRA rola só ${(dx * 100).toFixed(2)}% da largura (< ${(dl * 100).toFixed(2)}%: regra 29, RL1)`);
      const pc = proj(ROCHA_X, 1.155, ROCHA_F + 0.02), rr = (x1 - x0) / 2, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      if (Math.hypot((pc[0] - cx) * W, (pc[1] - cy) * H) < rr * W) res.caixas.push('PORTA ainda coberta pela pedra no fim (RL1)'); } }
  // (EX1 · pedido "nada macabro": o exército é gente VIVA) depois de virar gente (24, 25, 26, 31, 32): ninguém do exército de olhos fechados, com raiva, desdém ou susto,
  //   sentado, ajoelhado ou deitado
  if (CORTES178.indexOf(inicioPlano178(_t)) >= 24) for (const k of vk) { if (!ARMY_K.includes(k)) continue; const po = _pose[k] || {}, fm = FAMILIA(po.e);
    if (FECHA.includes(po.e) || ['raiva', 'trama', 'choque'].includes(fm) || (po.sd || 0) > 0.01 || (po.aj || 0) > 0.01) { res.caixas.push(`EXÉRCITO: ${k} com '${po.e}' (família ${fm}) ou fora de pé (a multidão viva: EX1)`); break; } }
  // (TR1 · "a esperança acabou" sem raiva: regras 36/39) enquanto a casa de Israel diz que a esperança acabou (_triste178): só tristeza ou dúvida, de olhos abertos
  if (_triste178 && _t >= _triste178.desde) for (const k of _triste178.ks) { if (!cards[k].m.visible) continue; const e = (_pose[k] || {}).e, fm = FAMILIA(e);
    if (!['triste', 'duvida'].includes(fm) || FECHA.includes(e)) res.caixas.push(`ESPERANÇA ACABOU: ${k} com '${e}' (família ${fm}: só tristeza ou dúvida, de olhos abertos — TR1)`); }
  // (BR1 · regras 27/131) o BROTO do recomeço: invisível antes de 78,50 ("recomeço" 78,80 − 0,3); cheio (k = 1) com ≥ 10% da ALTURA do quadro e inteiro no quadro
  if (_cena.startsWith('32')) { if (BROTO_G.visible && _t < 78.50 - 1e-6) res.caixas.push(`BROTO antes da palavra (${_t.toFixed(3)} s: BR1)`);
    if (_broto178 && _broto178.k >= 1) { const b = new THREE.Box3().setFromObject(BROTO_G), qs = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) qs.push(proj(x, y, z));
      const hb = (Math.max(...qs.map(q => q[1])) - Math.min(...qs.map(q => q[1]))) / 2, mn = lim178('br1', hb, 0.10);
      if (!qs.every(dentro178)) res.caixas.push('BROTO cortado pela borda (BR1)'); if (hb < mn) res.caixas.push(`BROTO com ${(hb * 100).toFixed(2)}% da altura (< ${(mn * 100).toFixed(2)}%: regra 27, BR1)`); } }
  // (ER1 · regras 71/131) depois do verbo (_ergue178: a luz chegou "sobre ele" no 02; o espírito em pv2 no 30): o rosto ERGUIDO (≥ 0,2), os olhos abertos, sem raiva
  if (_ergue178 && _t >= (_ergue178.desde || 0) && cards[_ergue178.k].m.visible) { const po = _pose[_ergue178.k] || {};
    if ((po.ergue || 0) < 0.2 - 1e-9) res.caixas.push(`ERGUE O ROSTO: ${_ergue178.k} com ergue ${(po.ergue || 0).toFixed(4)} (< 0,2: ER1)`);
    if (FECHA.includes(po.e) || ['raiva', 'trama'].includes(FAMILIA(po.e))) res.caixas.push(`ERGUE O ROSTO: ${_ergue178.k} com '${po.e}' (ER1)`); }
  // (LZ1 · regra 61) no VALE a luz do Senhor fica SEMPRE no mesmo lugar: a poça no pé dela (LUZ_V) visível e no lugar (≤ 1 cm) em todo quadro dos planos do vale
  if (_amb178 === 'vale' && !/^(28|29|30)/.test(_cena)) { const d = Math.hypot(POCA_H.position.x - LUZ_V.x, POCA_H.position.z - LUZ_V.z - 0.1);
    if (!POCA_H.visible || d > 0.01 + 1e-9) res.caixas.push(`LUZ DO SENHOR fora do lugar no vale (poça ${POCA_H.visible ? 'a ' + d.toFixed(4) + ' m' : 'apagada'}: regra 61, LZ1)`); }
  // (LZ2 · "Deus só como luz, nunca auréola", regras 13/128/194) nenhum BRILHO (as ovais da contraluz, pool 'p', e o glow da porta) fica CENTRADO atrás de uma cabeça:
  //   o centro da cabeça desenhada (rosto) fora da elipse do brilho na tela (distância normalizada d ≥ 1); atrás da cabeça = mais longe da câmera que o rosto
  const cab = []; for (const k of vk) { if (!cards[k].m.visible) continue; const Fw = rostoCartao(k), F = SPx(Fw), T = SPx(topoCartao(k)); if (F[2] > 1) continue;
    cab.push({ k, x: F[0], y: F[1], r: Math.hypot(F[0] - T[0], F[1] - T[1]), dc: cam.position.distanceTo(Fw) }); }
  { const gl = POOLS.p.filter(m => m.visible && m.material.opacity > 0.05); if (_portaGlow && _portaGlow.visible && _portaGlow.material.opacity > 0.05) gl.push(_portaGlow);
    const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), Up = V3(0, 1, 0).applyQuaternion(cam.quaternion); let dm = 1e9, dk = '';
    for (const m of gl) { const c = SPx(m.position), a = Math.max(1, Math.abs(SPx(m.position.clone().addScaledVector(Rt, m.scale.x / 2))[0] - c[0])), b = Math.max(1, Math.abs(SPx(m.position.clone().addScaledVector(Up, m.scale.y / 2))[1] - c[1])), dcm = cam.position.distanceTo(m.position);
      const dono = _feixe && _feixe.k && _feixe.ms.includes(m) ? _feixe.k : null;   // [r4] a peça do feixe DE alguém (feixeDesce, a luz que desce SOBRE ele: L2/regras 98/128) não conta contra a cabeça do PRÓPRIO dono; contra as outras cabeças, sim
      for (const h of cab) { if (dcm < h.dc || h.k === dono) continue; const d = Math.hypot((h.x - c[0]) / a, (h.y - c[1]) / b); if (d < dm) { dm = d; dk = h.k; } } }
    if (dm < 1e8) { const lm = lim178('lz2', dm, 1.0); if (dm < lm) res.caixas.push(`LUZ ATRÁS DA CABEÇA de ${dk}: o brilho cobre o centro da cabeça (d = ${dm.toFixed(3)} do raio do brilho < ${lm.toFixed(3)}: lê auréola, LZ2)`); } }
  // (LZ3 · a PORTA de luz, regras 13/128) a abertura iluminada da rocha (o retângulo e o arco em cima: 1,15 m de largura, o arco de raio 0,574 m centrado em y = 1,53) nunca ATRÁS de uma cabeça:
  //   vão na tela entre o disco da cabeça desenhada e a abertura ≥ 2% da largura (senão o arco emoldura a cabeça, lê nimbo)
  if (/^(28|29|30)/.test(_cena) && cab.length) { const pts = [];
    for (let x = -0.574; x <= 0.5741; x += 0.0574) for (let y = 0.06; y <= 2.11; y += 0.07) { if (y > 1.53 && x * x + (y - 1.53) ** 2 > 0.3295) continue; const q = SPx(V3(ROCHA_X + x, y, ROCHA_F + 0.02)); if (q[2] < 1) pts.push(q); }
    let gm = 1e9, gk = ''; for (const h of cab) for (const q of pts) { const g = (Math.hypot(h.x - q[0], h.y - q[1]) - h.r) / W; if (g < gm) { gm = g; gk = h.k; } }
    if (gm < 1e8) { const lm = lim178('lz3', gm, 0.02); if (gm < lm) res.caixas.push(`PORTA DE LUZ atrás da cabeça de ${gk}: vão de ${(gm * 100).toFixed(2)}% da largura < ${(lm * 100).toFixed(2)}% (a abertura emoldura a cabeça: lê nimbo, LZ3)`); } }
  // (LZ4 · a PEDRA redonda, regras 62/185) o contorno (a borda) do disco da pedra nunca cruza nem encosta numa cabeça: vão na tela entre o disco da cabeça e a borda da pedra ≥ 1% da largura
  if (/^(28|29|30)/.test(_cena) && cab.length) { const rim = []; for (let i = 0; i < 48; i++) { const a = i / 48 * 2 * Math.PI, Wp = PEDRA_G.localToWorld(V3(Math.cos(a) * PEDRA_R, Math.sin(a) * PEDRA_R, 0.2)); rim.push(SPx(Wp)); }
    let gm = 1e9, gk = ''; for (const h of cab) for (let i = 0; i < rim.length; i++) { const A = rim[i], B = rim[(i + 1) % rim.length]; if (A[2] > 1 || B[2] > 1) continue;
      const dx = B[0] - A[0], dy = B[1] - A[1], l2 = dx * dx + dy * dy || 1, u = Math.max(0, Math.min(1, ((h.x - A[0]) * dx + (h.y - A[1]) * dy) / l2)), g = (Math.hypot(h.x - (A[0] + u * dx), h.y - (A[1] + u * dy)) - h.r) / W; if (g < gm) { gm = g; gk = h.k; } }
    if (gm < 1e8) { const lm = lim178('lz4', gm, 0.01); if (gm < lm) res.caixas.push(`BORDA DA PEDRA na cabeça de ${gk}: vão de ${(gm * 100).toFixed(2)}% da largura < ${(lm * 100).toFixed(2)}% (a borda do disco cruza ou encosta na cabeça: LZ4)`); } }
  // (RK1 · regras 6/68 "cenário fatiado", [r5] revisão 2: a tira fixa de céu e capim ao lado da parede) a QUINA vertical da ROCHA (as duas pontas da parede, x = ±9 m da porta, na face da frente), quando aparece no quadro,
  //   fica a ≥ 5% da LARGURA da borda de lado (como a regra 156): ou a parede cobre a borda inteira (a quina fora do quadro), ou a quina e o cenário de fora aparecem com folga; nunca uma faixa de ~2%
  if (/^(28|29|30)/.test(_cena)) { let gm = 1e9;
    for (const sx of [-9, 9]) for (let i = 0; i <= 30; i++) { const q = SPx(V3(ROCHA_X + sx, 7.5 * i / 30, ROCHA_F)); if (q[2] > 1 || q[1] < 0 || q[1] > H || q[0] < 0 || q[0] > W) continue; gm = Math.min(gm, Math.min(q[0], W - q[0]) / W); }
    if (gm < 1e8) { const lm = lim178('rk1', gm, 0.05); if (gm < lm) res.caixas.push(`QUINA DA ROCHA a ${(gm * 100).toFixed(2)}% da borda de lado (< ${(lm * 100).toFixed(2)}%: faixa fina de cenário de fora ao lado da parede, regras 6/68, RK1)`); } }
  // (CO3 · regras 185/186: silhueta de luz nunca sobre/encostada na cabeça de alguém) o CORPO DE LUZ desenhado (cabeça, tronco, braços e pernas, com a espessura do traço)
  //   a ≥ 3% da LARGURA do contorno da cabeça desenhada de cada pessoa à vista (a cabeça = o disco do rosto até o topo); lido da matriz do corpo (F.G) neste quadro
  if (_corposVis.length && cab.length) { let gm = 1e9, gk = '', gf = -1;
    for (const f of _corposVis) { const F = FIGS[f]; if (!F.G.visible) continue; for (const h of cab) { const g = corpoGap178(F, h); if (g < gm) { gm = g; gk = h.k; gf = f; } } }
    if (gm < 1e8) { const lm = lim178('co3', gm, 0.03); if (gm < lm) res.caixas.push(`SILHUETA DE LUZ (corpo ${gf}) encostada na cabeça de ${gk}: vão de ${(gm * 100).toFixed(2)}% da largura < ${(lm * 100).toFixed(2)}% (regras 185/186, CO3)`); } }
  // (OS3 · regras 185/186/189) nenhum OSSO encostado na cabeça de quem está de pé (vão ≥ 3% da largura) nem saindo de trás do corpo dele (vão ≥ 1%): lido da matriz desenhada de cada osso
  if (OT.length && cab.length) { let gm = 1e9, gk = '', go = -1;
    for (const k of vk) { if (!cards[k].m.visible) continue; const pp = pessoaPx178(rostoCartao(k), topoCartao(k), poseCartao(k, 300, 930)); if (!pp) continue;
      for (const o of OT) { if (o.pts.some(q => q[2] > 1)) continue; const g = ossoGap178(o.pts.map(q => [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H]), pp.hz, pp.cp); if (g < gm) { gm = g; gk = k; go = o.idx; } } }
    if (gm < 1e8) { const lm = lim178('os3', gm, 0); if (gm < lm) res.caixas.push(`OSSO ${go} encostado em ${gk}: ${(gm * 100).toFixed(2)}% além do limite (cabeça ≥ 3% da largura, corpo ≥ 1%: regras 185/186, OS3)`); } }
  // (K16 · de 171 r3, regra 2 e o aviso de 21/12) SALTO DE POSE num quadro só: cotovelos, mãos e topo da cabeça, relativos ao ombro do próprio cartão; ERRO quando o
  //   deslocamento de um quadro é > 3× o MAIOR dos dois vizinhos (vizinhos parados contam 1 px). Limite exato (regra 140): no quadro 555 (18,50 s, plano 09) a mão direita
  //   de Ezequiel recebe deslocamentos sintéticos (salto301/salto300: vizinhos 5,4 px; piso301/piso300: vizinhos parados = piso de 1 px)
  for (const [k] of vis) { const Pp = pontosPose178(k); if (!Pp) continue; _salto178[k + '|' + f] = { cena: _cena, P: Pp };
    const Q = [f - 3, f - 2, f - 1, f].map(i => _salto178[k + '|' + i]); if (Q.some(x => !x || x.cena !== _cena)) continue;
    for (const nome in Pp) { let d = [1, 2, 3].map(i => { const a = Q[i - 1].P[nome], b = Q[i].P[nome]; return a && b ? Math.hypot(b[0] - a[0], b[1] - a[1]) : NaN; }); if (d.some(isNaN)) continue;
      if (k === 'ezequiel' && nome === 'mão direita' && f - 1 === 555) { if (TESTE === 'salto301' || TESTE === 'salto300') d = [5.4, (TESTE === 'salto301' ? 3.01 : 3.00) * 5.4, 5.4]; if (TESTE === 'piso301' || TESTE === 'piso300') d = [0, TESTE === 'piso301' ? 3.01 : 3.00, 0]; }
      const viz = Math.max(d[0], d[2], 1);
      if (d[1] > SALTO178_R * viz + 1e-9) { res.caixas.push(`SALTO DE POSE: ${nome} de ${k} anda ${d[1].toFixed(1)} px no quadro ${f - 1} (${((f - 1) / 30).toFixed(3)} s) = ${(d[1] / viz).toFixed(2)}× os vizinhos (> 3×: regra 2, K16)`); break; } } }
}
const H_W = H / W;
if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 18.321) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }   // [178] um buraco como o reprovado no v102 (uma palavra-chave sem proteção: "deus,", 18,32)

// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/178-ezequiel37-ossos/partes/testes.sh): os gerais herdados de 146/142/132/127/122/115/110/107
//   ADAPTADOS aos planos desta história (o close de Ezequiel é o 09, o meio corpo dele com a luz o 07, o citado no 08, o par da casa de Israel o 26, o jump cut 08 → 09,
//   a luz visível no 07), alguns com o estado forçado (a regra continua viva mesmo sem fonte, moeda, clamor ou fé nesta história). Saíram as regras próprias de 146 sem
//   estado aqui (QUEIXA P1, DEDO D1, LONGE L1, PELE PL1, ERGUE E1, VOLTA V2, ALÍVIO A2, CORAÇÃO NOVO NV1); no fim, os casos [178] das regras novas (p_audit178.js).
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, cards[k].m.position.y, z); cards[k].m.updateMatrixWorld(); };
  const J = _pose.ezequiel, C1 = _pose.cort1, Pv = _pose.pv2, P3 = _pose.cort2, Hm = _pose.homem, Im = _pose.impio;
  const JX = cards.ezequiel.m.position;
  const altV = k => (Math.min(H, SPx(cards[k].m.position)[1]) - Math.max(0, SPx(topoCartao(k))[1])) / H;
  const altPara = (k, a) => { for (let i = 0; i < 4; i++) { const P = cards[k].m.position, f = altV(k) / a, C = cam.position; mv(k, C.x + (P.x - C.x) * f, C.z + (P.z - C.z) * f); } };
  const vaoPara = alvo => { for (let i = 0; i < 3; i++) { const v = vaoCabecas('cort1', 'pv2'), ppm = fPx() / cam.position.distanceTo(cards.pv2.m.position), P = cards.pv2.m.position.clone().addScaledVector(camR(), (alvo * W - v) / ppm); mv('pv2', P.x, P.z); } };
  // (gerais, herdados: o close de Ezequiel é o 04, o meio corpo o 03; o povo é o 02)
  if (T === 'cortado' && em('09')) { cards.ezequiel.m.position.x -= 1.4; cards.ezequiel.m.updateMatrixWorld(); }
  if (T === 'citado' && em('08')) _foco = [];
  if (T === 'antebracoX' && em('09') && J) Object.assign(J.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('09') && J) Object.assign(J.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('09') && J && t > 18.5) { J.arms = { ...(J.arms || SOLTO_O), ...ikBaixo(1, 470, 560) }; const P = J.arms, m = bracoPos(P, 1).mao, s0 = ramoDe(P, 1); if (Math.round(t * 30) % 2) Object.assign(P, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('09') && J && Math.abs(t - 19.1) < 0.05) J.blink = true;   // [146] o piscar em cima de "caminho" (10,98–11,40)
  if (T === 'fala' && em('09')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('26')) { hemi.intensity *= 1 + 4 * ease(t, 63.9, 64.2); key.intensity *= 1 + 4 * ease(t, 63.9, 64.2); }
  if (T === 'brilhoCorte' && em('09')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('13')) camAt([EZ_P[0], 0.55, EZ_P[1] + 1.6], [EZ_P[0], 0.35, EZ_P[1] - 1], 40, false);   // [146] o close de Ezequiel do 16
  if (T === 'palmaVertical' && em('09') && J) { J.palmas = 'e'; if (!_falam.includes('ezequiel')) _falam.push('ezequiel'); }
  if (T === 'fatia' && em('26') && cards.pv2.m.visible) { _foco = _foco.filter(k => k !== 'pv2'); _grupo = null; const q = V3(0.97, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.pv2.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('pv2', P.x, cards.pv2.m.position.z); }
  if (T === 'maosDadas' && em('26')) { const a = _maos.cort1, b = _maos.pv2; if (a && b) { a[0] = V3(a[0].x, 0.85, a[0].z); b[1] = V3(a[0].x - 0.03, 0.85, a[0].z); } }
  if (T === 'maoCabeca' && em('26') && C1) { const P = cards.pv2.m.position; mv('cort1', P.x - 0.7, P.z); Object.assign(C1.arms, ikRamo(1, 610, 330, 1)); }
  if (T === 'bracoT' && em('09') && J) Object.assign(J.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('26')) cards.pv2.m.visible = false;   // [146] o 02 pede os 3 do povo inteiros: some pv2 → só 2 (o limite é 3)
  if (T === 'ceuFaixa' && em('26')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('09') && J) { Object.assign(J.arms, ikRamo(1, 340, 470, 1)); J.palmas = 'd'; J.palmasK = 1; }
  if (T === 'altZero' && em('09')) _alt = 0;
  if (T === 'figRosto' && em('26') && cards.pv2.m.visible) { _foco = _foco.filter(k => k !== 'pv2'); _grupo = null; const P = cards.cort1.m.position; mv('pv2', P.x + 0.05, P.z - 0.4); }
  // [146] a câmera do FIM do 18 (Ezequiel de meio corpo) no começo do 19 (o close dele): o mesmo ângulo e tamanho, o corte 18 → 19 vira jump cut
  const cam18 = () => { const al = [VX - 3.60, 1.85, -8.97]; camAt(pos(al, -23, 7.5, 2.47), al, 38); };   // [178] a câmera do FIM do 08 (Ezequiel de meio corpo) no começo do 09 (o close): o corte 08 → 09 vira jump cut
  if (T === 'jumpCut' && em('09') && t < 16.84) cam18();
  if (T === 'maoCai' && em('08') && J && t > 16.04) Object.assign(J.arms, ikRamo(-1, 160, 380, -1));   // a mão esquerda ERGUIDA no fim do 18 (no 19 ela está baixa)
  if (T === 'poseSalta' && em('09') && J && t < 16.74) Object.assign(J.arms, ikRamo(-1, 40, 500, -1), ikRamo(1, 560, 500, 1));   // as mãos saltam para os lados nos 1ºs quadros do 19
  if (T === 'surge' && em('26') && t < 64.2 && cards.pv2.m.visible) cards.pv2.m.visible = false;
  if (T === 'citadoEscondido' && em('08')) { const F = rostoCartao('ezequiel'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 2.0); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); cards.d5.m.scale.setScalar(1.3); cards.d5.m.updateMatrixWorld(); }
  if (T === 'bracoEnganchado' && em('26') && C1 && Pv) { const P = cards.cort1.m.position; mv('pv2', P.x + 0.5, P.z - 0.4); Object.assign(C1.arms, ikRamo(1, 440, 500, 1)); const Cw = poseCartao('cort1', ...bracoPos(C1.arms, 1).cot), m = uvVis('pv2', Cw); Object.assign(Pv.arms, ikRamo(-1, m[0], m[1], -1)); }
  if (T === 'peitoBaixo' && em('09') && J) { _maoPeito = { k: 'ezequiel', desde: 17.54 }; Object.assign(J.arms, ikRamo(-1, 262, 520, -1)); }
  if (T === 'rostoFig' && em('26') && cards.pv2.m.visible) { const F = frente(rostoCartao('pv2'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('26') && cards.pv2.m.visible) cards.pv2.m.material.opacity = 0.5;
  if (T === 'tinge' && em('26') && cards.pv2.m.visible) cards.pv2.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 63.8, 64.5)));
  if (T === 'tingeCorte' && em('09') && cards.ezequiel.m.visible) cards.ezequiel.m.material.color.set('#7a6a70');   // Ezequiel muda de cor no corte 18 → 19
  if (T === 'maoBarba' && em('09') && J) Object.assign(J.arms, ikRamo(1, 440, 360, ramoDe(J.arms, 1)));
  if (T === 'cabeca12' && em('26') && cards.pv2.m.visible) { const P = cards.cort1.m.position; mv('pv2', P.x + 0.34, P.z - 0.05); }
  if (T === 'rostoTodos' && em('26') && cards.pv2.m.visible) { const P = cards.cort1.m.position; mv('pv2', P.x + 0.05, P.z - 0.6); }
  if (T === 'olhar' && em('07') && J) { J.look = 0; J.cabeca = 0; }   // [146] o VIRA de Ezequiel (7,45–7,95) sem virar
  if (T === 'sentado' && em('07') && J) J.sd = 1;
  if (T === 'figuraLuz' && em('09') && J) J.luz = true;
  if (T === 'letra' && em('09') && J) J.decreto = true;
  if (T === 'maoMeio' && em('09') && J && t > 18.5) Object.assign(J.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  // (de 107, com o estado forçado no close de Ezequiel do 04 ou no povo do 02: a regra continua viva)
  if (T === 'gotaAntes' && em('09') && J && t > 18.4) { chuvaTraco(t, 'ezequiel', 18.6, -1, 0.9, 10.8, 0.35, 12); J.concha = null; }
  if (T === 'darSalta' && em('09') && t > 18.4 && t < 18.7) { MOEDA_LEAD.position.copy(frente(maoW('ezequiel', -1), 0.06)); if (Math.round(t * 30) % 2) MOEDA_LEAD.position.x += 0.4; MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('ezequiel', -1), 0.06), palavra: 18.7, desde: 18.3, dono: null, recebe: 'ezequiel' }; }
  if (T === 'receberSemConcha' && em('09') && J && t > 18.4 && t < 18.9) { MOEDA_LEAD.position.copy(frente(maoW('ezequiel', -1), 0.06)); MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('ezequiel', -1), 0.06), palavra: 18.7, desde: 18.3, dono: null, recebe: 'ezequiel' }; J.concha = null; }
  if (T === 'bebeVinho' && em('26') && C1) { C1.calice = 'd'; C1.frente = 'd'; }
  if (T === 'rubor' && em('26') && C1) C1.rubor = 1;
  if (T === 'caliceAlto' && em('26') && C1) { C1.calice = 'd'; Object.assign(C1.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('26')) _fonte = true;
  if (T === 'jatoLonge' && em('26') && C1) { _fonte = true; _beber = { k: 'cort1', desde: 99 }; jatoAte(frente(maoW('cort1', 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && em('26') && C1) { _fonte = true; _beber = { k: 'cort1', desde: 99 }; jatoAte(frente(maoW('cort1', 1), 0.05), t, false); C1.concha = null; }
  if (T === 'bebeLonge' && em('26') && C1) { _beber = { k: 'cort1', desde: 0 }; POCA_MAO.visible = true; C1.concha = 'd'; }
  if (T === 'bebeSeco' && em('26') && C1) { _beber = { k: 'cort1', desde: 0 }; POCA_MAO.visible = false; C1.concha = 'd'; }
  if (T === 'gotaRosto' && em('26') && C1) _gotasMao = [rostoCartao('cort1')];
  if (T === 'vendMoeda' && em('26') && C1 && Pv) { _semPreco = { dono: 'cort1', vend: 'pv2', desde: 0, ate: 99 }; C1.moedas = 'd'; Pv.palmas = 'e'; Pv.moedas = 'e'; }
  if (T === 'moedaSome' && em('26') && C1 && Pv) { _semPreco = { dono: 'cort1', vend: 'pv2', desde: 0, ate: 99 }; C1.moedas = null; Pv.palmas = 'e'; }
  if (T === 'semRecusa' && em('26') && C1 && Pv) { _semPreco = { dono: 'cort1', vend: 'pv2', desde: 0, ate: 99 }; C1.moedas = 'd'; Pv.palmas = null; }
  if (T === 'naoQueixo' && em('26') && Pv) { Object.assign(Pv.arms, ikBaixo(-1, 266, 489)); Pv.palmas = 'e'; Pv.palmasK = 0.85; _nao = { k: 'pv2', sd: -1 }; }
  if (T === 'cestoCheio' && em('26')) _cestoVazio = { k: 'pv2' };
  if (T === 'cestoSorri' && em('26') && C1) { _cestoVazio = { k: 'cort1' }; C1.e = 'alegre'; }
  // [146] no 17 quem OUVE é o povo (Ezequiel fala fora do quadro): pv2 ouvindo cort1, que fica à esquerda dele — olhando para longe / sem erguer nem inclinar
  if (T === 'ouveVira' && em('26') && Pv) { _ouve = { ks: ['pv2'], desde: 0, alvo: 'cort1' }; Pv.look = 0.5; }
  if (T === 'ouveReto' && em('26') && Pv) { _ouve = { ks: ['pv2'], desde: 0, alvo: 'cort1' }; Pv.look = -0.5; Pv.ergue = 0; Pv.cabeca = 0; }
  if (T === 'almaSem' && em('26')) _alma = { k: 'pv2', desde: 0 };
  if (T === 'almaFrente' && em('26')) { _alma = { k: 'pv2', desde: 0 }; brilha('pv2', 1); GLOWS.forEach(m => { if (m.userData.dono === 'pv2' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'moedaDupla' && em('26')) { MOEDAS3[0].visible = true; MOEDAS3[0].position.copy(frente(maoW('cort1', 1), 0.06)); pessoa('merc', ARMY.pv2[0] + 0.6, -0.9, { e: 'serenoN', ...SOLTO_O, moedas: 'e' }, '#ffffff'); }
  if (T === 'gotasReta' && em('09') && t > 18.4) { chuvaTraco(t, 'ezequiel', 18.6, -1, 0.9, 10.8, 0.35, 12); _tracos.forEach((m, i) => { m.position.set(JX.x - 0.4, JX.y + 1.0 + 0.05 * i, JX.z); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && em('26') && C1) Object.assign(C1.arms, ikBaixo(-1, 262, 478));
  if (T === 'partidaCurta' && em('06')) { const px = q => { const x = lerp(EZ_A[0], EZ_P[0], q), z = lerp(EZ_A[1], EZ_P[1], q); return proj(x, 1.0, z)[0]; }, x0 = px(0); let a = 0, b = 1;   // [178] NO LIMITE: a caminhada de Ezequiel encurtada até cruzar 32,5% da largura (0,65 em NDC; o limite é 1/3)
    for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (Math.abs(px(m) - x0) < 0.65) a = m; else b = m; }
    const q = a * clamp((t - 10.2) / 1.4), x = lerp(EZ_A[0], EZ_P[0], q), z = lerp(EZ_A[1], EZ_P[1], q); mv('ezequiel', x, z); _partida = { ezequiel: proj(x, 1.0, z)[0] }; }
  if (T === 'gotaDisco' && em('09') && t > 18.4) orbe(V3(JX.x - 0.8, JX.y + 2.0, JX.z), 1);
  if (T === 'bocaAntiga' && em('26') && C1) { Object.assign(C1.arms, ikRamo(1, 400, 440, -1)); C1.frente = 'd'; C1.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('26') && t > 64) { _come = { k: 'cort1', palavra: 99 }; migalhas(t, 64.0, frente(poseCartao('cort1', 300, 425), 0.12)); }
  if (T === 'paoQueixo' && em('26') && C1) { paoOferta('cort1', '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: 'cort1', O: PAO.m }; }
  if (T === 'gola' && em('09') && J) { _maoPeito = { k: 'ezequiel', desde: 17.54 }; Object.assign(J.arms, ikBaixo(-1, 285, 457)); }
  // (de 110, adaptados: quem ajoelha/senta é pv2 do 06)
  if (T === 'semSolas' && em('26') && Pv) { Pv.aj = 1; Pv.solas = false; camAt(pos([ARMY.pv2[0], 0.6, ARMY.pv2[1]], -8, 3.0, 2.6), [ARMY.pv2[0], 0.6, ARMY.pv2[1]], 34, false); }
  if (T === 'ajoelhaBaixo' && em('26') && Pv) { Pv.aj = 1; Pv.solas = true; }
  if (T === 'ajoelhaSalta' && em('26') && Pv && t > 64 && t < 64.5) { Pv.aj = Math.round(t * 30) % 2 ? 1 : 0; Pv.solas = true; _ajoelha = { k: 'pv2' }; }
  if (T === 'sentadoFrente' && em('26') && Pv) Pv.sd = 1;
  if (T === 'bordaV10' && em('26') && cards.pv2.m.visible) { const c = cards.pv2, q = c.q, P0 = c.m.position.clone(), R = camR();   // [146] NO LIMITE: o contorno DESENHADO de pv2 a 4,9% da borda direita (o limite é 5%), por bisseção com a mesma medida da V10
    const x1 = () => { let m = -1e9; for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let b = -1; for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) b = i; if (b < 0) continue; const P = doCartao('pv2', b / q - 100, v), r = proj(P.x, P.y, P.z); m = Math.max(m, (r[0] + 1) / 2); } return m; };
    let a = -1.5, b = 1.5; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; mv('pv2', P0.x + R.x * m, P0.z + R.z * m); if (1 - x1() > 0.049) a = m; else b = m; } mv('pv2', P0.x + R.x * a, P0.z + R.z * a); }
  if (T === 'cabeloMao' && em('26') && Pv) Object.assign(Pv.arms, ikBaixo(-1, 150, 360), ikBaixo(1, 450, 360));   // as mãos junto do VÉU de pv2 (regra 199)
  if (T === 'maoEncosta' && em('26') && C1 && Pv) { const P = cards.pv2.m.position; mv('cort1', P.x - 0.62, P.z); Object.assign(C1.arms, ikRamo(1, 660, 560, 1)); }
  // (C1 herdada de 107: o CLAMOR, com o estado forçado no 19 — nesta história ninguém clama: a regra continua viva)
  if (T === 'clamorSorri' && em('09') && J) { _clamor = { k: 'ezequiel', desde: 0 }; J.e = 'alegre'; }
  if (T === 'clamorErgue' && em('09') && J) { _clamor = { k: 'ezequiel', desde: 0 }; J.e = 'falaChoque'; Object.assign(J.arms, ikBaixo(-1, -24, 454)); }   // NO LIMITE: v 454 (o ombro é 455)
  if (T === 'silencioFala' && em('09') && J) { _silencio = { k: 'ezequiel', a: 0, b: 99 }; J.e = 'falaCalmo'; }
  if (T === 'empurra' && em('26') && C1) { _despacha = { k: 'cort1', desde: 0, ate: 99 }; C1.palmas = 'e'; }
  if (T === 'feSemSorriso' && em('09') && J) { _fe = { k: 'ezequiel', desde: 0 }; J.e = 'serenoN'; J.concha = 'e'; }
  if (T === 'jumpCut78' && em('09') && t < 16.84) cam18();   // a câmera do FIM do 18: o corte 18 → 19 vira jump cut (só no audit-faixa: regra 78)
  // (de 115, adaptados)
  if (T === 'altVisivel' && em('26') && cards.pv2.m.visible) altPara('pv2', 0.24);   // pv2 do grupo NO LIMITE: 24% de altura visível (< 25%)
  if (T === 'pequenoReage' && em('26') && C1) { _grupo = null; _foco = ['pv2']; altPara('cort1', 0.24); C1.e = t > 63.8 ? 'ri' : 'serenoN'; }   // cort1 (fora do foco) REAGE com 24% (no limite)
  if (T === 'festaSemSorriso' && em('26') && Pv) { _festa = { ks: ['pv2', 'cort1'], desde: 0 }; Pv.e = 'sad'; }
  if (T === 'festaMaoAlta' && em('26') && C1) { _festa = { ks: ['pv2', 'cort1'], desde: 0 }; Pv.e = 'alegre'; C1.e = 'alegre'; Object.assign(C1.arms, ikBaixo(1, 470, 454)); }   // NO LIMITE: v 454 (o ombro é 455)
  if (T === 'cochichoEncosta' && em('26') && cards.pv2.m.visible) { _cochicha = { ks: ['cort1', 'pv2'], desde: 0 }; vaoPara(0.019); }   // NO LIMITE: 1,9% (< 2%)
  if (T === 'cochichoLonge' && em('26') && cards.pv2.m.visible) { _cochicha = { ks: ['cort1', 'pv2'], desde: 0 }; vaoPara(0.053); }   // 5,3% (> 5%)
  if (T === 'virilha' && em('09') && J && t > 18.49 && t < 18.61) Object.assign(J.arms, ikRamo(1, 404, 616, 1));
  if (T === 'virilhaJuntas' && em('09') && J && t > 18.49 && t < 18.54) Object.assign(J.arms, ikRamo(-1, 250, 640, -1), ikRamo(1, 359, 640, 1));
  if (T === 'pupilaAlta' && em('09') && J) J.cima = 0.31;
  // (de 122/127/132: a luz do Senhor, o feixe, o braço do peito, o T, a mão no peito — o plano da luz à vista é o 22, na praça, com o povo e Ezequiel)
  if (T === 'luzFraca' && em('07') && t > 12.6) { nuvensDoPlano(); for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0); ceu.position.copy(cam.position);
    const ps = POOLS.p.filter(m => m.visible), o0 = ps.map(m => m.material.opacity), poe = f => ps.forEach((m, i) => m.material.opacity = o0[i] * f); let a = 0, b = 1;
    for (let i = 0; i < 14; i++) { const f = (a + b) / 2; poe(f); const g = deltaLuz(); if (g >= 40) b = f; else if (g < 38.5) a = f; else break; } }
  if (T === 'feixeCabeca' && em('07') && _feixe) { const k = 'ezequiel', Rt = camR(); _feixe.k = null;
    const vao = () => { const Fc = rostoCartao(k), qf = SPx(Fc), r = Math.abs(SPx(poseCartao(k, 476, 300))[0] - qf[0]); let rr = 0; for (const m of _feixe.ms) { const hh = 0.5 * m.scale.y, d = (Fc.y - m.position.y) / hh; if (Math.abs(d) < 1) rr = Math.max(rr, 0.8 * 0.5 * m.scale.x * Math.sqrt(1 - d * d)); }
      const A = V3(_feixe.P.x, Fc.y, _feixe.P.z), qa = SPx(A), Rpx = Math.abs(SPx(A.clone().addScaledVector(Rt, rr))[0] - qa[0]); return { v: Math.abs(qa[0] - qf[0]) - Rpx - r, lado: Math.sign(qa[0] - qf[0]) || 1, ppm: fPx() / cam.position.distanceTo(A) }; };
    for (let i = 0; i < 5; i++) { const o = vao(), dx = -o.lado * (o.v - 0.009 * W) / o.ppm; _feixe.ms.forEach(m => { m.position.addScaledVector(Rt, dx); m.updateMatrixWorld(); }); _feixe.P = _feixe.P.clone().addScaledVector(Rt, dx); } }
  if (T === 'feixeOutro' && em('07') && _feixe) { _feixe.k = null; const P0 = cards.ezequiel.m.position.clone(), R = camR(), s = -Math.sign(SPx(P0)[0] - SPx(_feixe.P)[0]) || -1; let a = 0, b = 2.0;
    for (let i = 0; i < 30; i++) { const m = (a + b) / 2; mv('ezequiel', P0.x + s * R.x * m, P0.z + s * R.z * m); if (vaoFeixe('ezequiel').vao > 0.009 * W) a = m; else b = m; } mv('ezequiel', P0.x + s * R.x * b, P0.z + s * R.z * b); }
  if (T === 'peitoBaixo17' && em('09') && J) { _maoPeito = { k: 'ezequiel', desde: 17.54 }; const q = 430 + 58 * Math.min(1, J.queixo || 0) - 26 * (J.ergue || 0); Object.assign(J.arms, ikBaixo(-1, 298, 610 - 0.66 * (610 - q))); }
  if (T === 'bracoPeito' && em('09') && J) { const a1 = Math.atan2(-31, Math.sqrt(120 * 120 - 31 * 31)), a2 = Math.atan2(41, -Math.sqrt(120 * 120 - 41 * 41)); J.arms.armR = a1; J.arms.bendR = a2 - a1; }
  if (T === 'bracoTLargo' && em('09') && J) { const a1 = Math.acos(34 / 120); J.arms.armL = a1; J.arms.bendL = -a1; }
  // (B1/B2/B2b de 127, NO LIMITE, nos closes desta história)
  // [146] (B1) a MÃO que SALTA: no 19, quando a palma vai para o povo (43,9–44,4), o quadro de 44,13 leva a mão esquerda 5,1% da largura (o limite é 5%)
  if (T === 'maoSalta' && em('09') && J && t >= 17.31 && t < 17.35) { const A = _maoTela146['ezequiel|-1|' + (Math.round(t * 30) - 1)];
    if (A) { const d = k => { Object.assign(J.arms, angCaminho(SOLTO_O, SERIO, k)); const q = SPx(poseCartao('ezequiel', ...bracoPos(J.arms, -1).mao)); return Math.hypot(q[0] - A.q[0], q[1] - A.q[1]) / W; };
      let a = ease(t, 17.1, 17.6), b = 1; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (d(m) < 0.051) a = m; else b = m; } d(b); } }
  if (T === 'bracosW' && em('09') && J && t > 18.5) { const a2 = Math.PI - Math.atan(0.59); J.maoBoca = false; J.arms.mb = 0; Object.assign(J.arms, { armR: 0.3, bendR: a2 - 0.3, armL: 0.3, bendL: a2 - 0.3 }); }
  if (T === 'punhosW' && em('09') && J && t > 18.49 && t < 18.62) { const a2 = Math.PI + Math.asin((386 + Math.sin(0.2) * 120 - 358.2) / 120); J.maoBoca = false; J.arms.mb = 0; Object.assign(J.arms, { armR: 0.2, bendR: a2 - 0.2, armL: 0.2, bendL: a2 - 0.2 }); }   // as duas mãos altas no peito por 4 quadros (o limite é 3)
  // ——— os casos NOVOS e os adaptados de 142, NO LIMITE (regra 140) ———
  // (E1) no 12, depois de 29,1: o ímpio ainda com o passo / o rosto erguido só 0,1999 (o limite é 0,2) / o olhar 0,2999 para a luz (0,3) / a cabeça 2,999 para a luz (3) /
  //   olhos fechados   [v147 · revisão 1 · regra 140: os herdados levados ao limite EXATO]
  const ladoE = () => ladoLuz('impio', LUZ_E);
  // (V2) no 13, a câmera acompanha o ímpio 5% MAIS RÁPIDO que ele (ele recua um pouquinho na tela a cada quadro) / o olhar 0,29 para a luz (0,3) /
  //   no último quadro do 13 ele cruzou só 33,33% da largura (o limite é 1/3): o avanço dele achado por bisseção
  // (A2) no 20, depois de 47,6: pv2 com o 'calmo' (pálpebra a meio: lê presunçoso) / o olhar 0,2999 para a luz (0,3) / o rosto erguido só 0,1499 (0,15)
  // (P1) no 05, pv2 RI no meio do "vocês acham que…" (a queixa é só dúvida ou tristeza)
  // (D1) no 02, enquanto pv2 aponta (4,5–5,6): com raiva / sem o dedo / o COTOVELO em v 469,9 (o limite é 470) / o braço dobrado só 24,9° (25°) / a mão em v 479 (480) /
  //   apontando para o lado oposto do alvo
  // (L1) no 08: o justo a 3,499 m da luz (o limite é 3,5 m) / um glow da luz nele (a contraluz) / sentado / alegre
  // (PL1) no 11 (o ímpio à vista): a pele do ímpio IGUAL à mais clara do povo (cort1: o limite é estritamente dentro) / o justo com 25,1 de diferença do ímpio (o limite é 25)
  // (NV1) no 21, depois de 49,9: a contraluz atrás de pv2 com alfa 0,249 (o limite é 0,25) / um glow NA FRENTE dela / olhos fechados / o rosto erguido só 0,1999 (0,2)
  // [v147 · revisão 1] (CB1 · regra 103) no 22: a poça da BASE da coluna apagada (o estado reprovado: a luz só nos pés do povo, a coluna termina no ar) /
  //   a coluna ERGUIDA ao longo do eixo até a ponta visível ficar 1 px acima da borda de trás da poça (o limite é 0 px)
  if (T === 'colunaSemBase' && em('07')) POCA_H.visible = false;
  if (T === 'colunaPonta' && em('07') && _feixe && !_feixe.k) { const F = _feixe, G = V3(F.P.x, 0.045, F.P.z), E = bordaPoca146(G), m0 = F.ms.map(m => m.position.clone());
    if (E) { const yE = SPx(E)[1], sobe = s => { F.ms.forEach((m, i) => { m.position.copy(m0[i]).addScaledVector(F.U0, s); m.updateMatrixWorld(); }); return yE - SPx(pontaColuna146(F))[1]; };
      let a = 0, b = 5; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (sobe(m) < 1) a = m; else b = m; } sobe(b); } }
  // (GB1 · regras 6/68) no 20, em 47,0 (o quadro da mancha reprovada): a poça da BASE empurrada para a direita (no chão, pela direita da câmera) até o núcleo dela passar
  //   1 px da borda DIREITA (o limite é 0)
  if (T === 'glowCortado' && em('07') && t > 12.95 && POCA_H.visible) { const R = camR(), P0 = POCA_H.position.clone();
    const x1 = s => { POCA_H.position.copy(P0).addScaledVector(R, s); POCA_H.updateMatrixWorld(); let mx = -1e9; for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * Math.PI; mx = Math.max(mx, SPx(POCA_H.localToWorld(V3(0.375 * Math.cos(a), 0.375 * Math.sin(a), 0)))[0]); } return mx; };
    let a = 0, b = 20; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (x1(m) < W + 1) a = m; else b = m; } x1(b); }
  // (G1) no 01, uma peça do feixe com a textura de BORDA com alfa 3 (o limite é 2 de 255)
  if (T === 'glowBorda' && em('07')) { const m = POOLS.p.find(q => q.visible); if (m) { if (!m.userData.duro) { const c = canvas(16, 16), g = c.getContext('2d'); g.fillStyle = 'rgba(255,236,170,0.0118)'; g.fillRect(0, 0, 16, 16); m.userData.duro = tex(c); } m.material.map = m.userData.duro; } }
  // (C1) no 07, o céu do caminho com o topo 3 tons mais escuro (o limite é 2)
  if (T === 'ceuNuvem' && em('06')) { const c = skyMat.uniforms.top.value; c.setRGB(c.r - 3 / 255, c.g, c.b); }
  // ═════════ [178] os casos das regras NOVAS (p_audit178.js): cada uma PRECISA acusar, e o LIMITE EXATO não pode acusar (regra 140; os 'nao' em testes.sh) ═════════
  // (OS1) no 08, em "esses ossos" (14,56–15,04): a câmera a 60 m (os ossos somem) / o limite medido + 0,0001 (acusa) / o limite = o medido (não acusa)
  if (T === 'ossosLonge' && em('08')) { const A = [EZ_P[0], 0, EZ_P[1]]; camAt(pos(A, -24, 200, 90), A, 38, false); }
  // (OS2) no 05: a escolha dos ossos do plano desligada (ossoFatia, em ossos()) / um osso com a ponta de fora em x = 1,00001 (acusa) e 0,99999 (não acusa)
  if ((T === 'ossoBorda1' || T === 'ossoBorda0') && em('05')) { const o = ossosTela().find(q => q.pts.every(dentro178)); if (o) { const os = OSSOS[o.idx], m = OSSO_IM[os.cls]; m.getMatrixAt(os.ii, _M4); _M4.decompose(_P4, _Q4, _S4);
      const P0 = _P4.clone(), Q0 = _Q4.clone(), S0 = _S4.clone(), R = camR(), alvo = T === 'ossoBorda1' ? 1.00001 : 0.99999;
      const xr = s => { _M4.compose(P0.clone().addScaledVector(R, s), Q0, S0); m.setMatrixAt(os.ii, _M4); m.instanceMatrix.needsUpdate = true; return Math.max(...ossosTela().find(q => q.idx === o.idx).pts.map(q => q[0])); };
      let a = 0, b = 40; for (let i = 0; i < 80; i++) { const mm = (a + b) / 2; if (xr(mm) < alvo) a = mm; else b = mm; } xr(T === 'ossoBorda1' ? b : a); } }
  // (JT1) no ÚLTIMO quadro do 16: um osso à vista 1,01 cm fora do lugar (acusa) / 0,99 cm (não acusa)
  if ((T === 'juntaFora' || T === 'juntaPerto') && em('16') && _t + 1 / 30 >= fimPlano178(_t) - 1e-6) { const o = ossosTela()[0]; if (o) { const os = OSSOS[o.idx], m = OSSO_IM[os.cls]; m.getMatrixAt(os.ii, _M4); _M4.decompose(_P4, _Q4, _S4);
      { let v = Math.fround(os.T[0] + 0.01); const st = 2 ** -11; if (T === 'juntaFora') { while (v - os.T[0] <= 0.01) v = Math.fround(v + st); } else { while (v - os.T[0] > 0.01) v = Math.fround(v - st); } _P4.x = v; } _P4.z = os.T[1]; _M4.compose(_P4, _Q4, _S4); m.setMatrixAt(os.ii, _M4); m.instanceMatrix.needsUpdate = true; } }
  // (PE1) no 17: a PELE com opacidade 0,5 no quadro de 42,2667 (antes de 42,30: acusa) / no quadro de 42,30 (não acusa); os ossos desenhados depois de 43,05 (acusa);
  //   a pele com 0,989 depois de 43,05 (acusa) / 0,99 (não acusa)
  if (T === 'peleAntes' && em('17') && t < 42.30 - 1e-6) FIGS.forEach(F => { if (F.G.visible) F.ms.pele.material.opacity = 0.5; });
  if (T === 'peleNaHora' && em('17') && t >= 42.30 - 1e-6) FIGS.forEach(F => { if (F.G.visible) F.ms.pele.material.opacity = 0.5; });
  if (T === 'ossoDepois' && em('17') && t >= OSSO_FIM) { OSSO_IM.forEach(m => { m.visible = m.userData.ink.visible = true; }); OSSOS.forEach(o => { const [x, y, z, yaw] = ossoEm(o, 43.0); _oE.set(0, yaw, 0, 'YXZ'); _oQ.setFromEuler(_oE); _oM.compose(_oP.set(x, y, z), _oQ, _oS1); OSSO_IM[o.cls].setMatrixAt(o.ii, _oM); }); OSSO_IM.forEach(m => { m.instanceMatrix.needsUpdate = true; }); }
  if (T === 'peleMeia' && em('17') && t >= OSSO_FIM) FIGS.forEach(F => { if (F.G.visible) F.ms.pele.material.opacity = 0.989; });
  if (T === 'peleInteira' && em('17') && t >= OSSO_FIM) FIGS.forEach(F => { if (F.G.visible) F.ms.pele.material.opacity = 0.99; });
  // (CO1) no 18: a escolha dos corpos do plano desligada (corpoFatia, em corpos())
  // [r7] (DP1) no 23b: um corpo de luz à vista inclinado 0,0011 rad (acusa) e 0,001 rad (= o limite: não acusa); só 1 corpo à vista (acusa: o mínimo é 2) e 2 corpos (não acusa)
  if ((T === 'dePeAcima' || T === 'dePeExato') && em('23b')) { const f = _corposVis.find(q => FIGS[q].G.visible && margemBorda178(corpoPts178(FIGS[q])) !== null); if (f !== undefined) { FIGS[f].G.rotation.x = T === 'dePeExato' ? 0.001 : 0.0011; FIGS[f].G.updateMatrixWorld(true); } }
  if ((T === 'dePeUm' || T === 'dePeDois') && em('23b')) _corposVis.filter(q => FIGS[q].G.visible && margemBorda178(corpoPts178(FIGS[q])) !== null).slice(T === 'dePeUm' ? 1 : 2).forEach(q => { FIGS[q].G.visible = false; });
  // (LV1) no ÚLTIMO quadro do 23a (e do 23b): os corpos da frente parados a 45° (acusa: não estão de pé)
  if (T === 'levantaMeio' && em('23') && _t + 1 / 30 >= fimPlano178(_t) - 1e-6) FIGS.forEach(F => { if (F.G.visible && F.r <= 1) { F.G.rotation.x = -Math.PI / 4; F.G.updateMatrixWorld(true); } });
  // (VT2) no 20, em "quatro ventos": os riscos que andam para a DIREITA na tela somem (só 3 direções: acusa)
  if (T === 'tresVentos' && em('20')) VENTO.forEach(m => { if (m.visible && m.userData.ang !== undefined && Math.round((((m.userData.ang + Math.PI / 4) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) / (Math.PI / 2)) % 4 === 0) m.visible = false; });
  // (RL1) no 28, depois de 68,6: a pedra rola só 30% do caminho (acusa: rola pouco e a porta fica coberta)
  if (T === 'pedraCurta' && em('28') && t >= 68.6) pedraEm(0.3);
  // (EX1) no 24: um do exército de olhos fechados ('sleep': acusa)
  if (T === 'exercitoDorme' && em('24')) { const k = ARMY_K.find(q => cards[q].m.visible && _pose[q]); if (k) _pose[k].e = 'sleep'; }
  // (TR1) no 27, depois de 65,9: cort1 com raiva ('bravo': acusa)
  if (T === 'tristeRaiva' && em('27') && t >= 65.95 && _pose.pv2) _pose.pv2.e = 'bravo';
  // (BR1) no 32: o broto à vista no quadro de 78,4667 (antes de 78,50: acusa) / no quadro de 78,50 (não acusa)
  if (T === 'brotoAntes' && em('32') && t < 78.50 - 1e-6) { BROTO_G.visible = true; BROTO_G.position.set(BROTO_P[0], 0.03, BROTO_P[1]); BROTO_G.scale.setScalar(0.4); }
  if (T === 'brotoNaHora' && em('32') && t >= 78.50 - 1e-6) { BROTO_G.visible = true; BROTO_G.position.set(BROTO_P[0], 0.03, BROTO_P[1]); BROTO_G.scale.setScalar(0.4); }
  // (ER1) no 02, depois de 3,7: o rosto erguido 0,1999 (acusa) / 0,2 (não acusa)
  if (T === 'naoErgue' && em('02') && t >= 3.7 && _pose.ezequiel) _pose.ezequiel.ergue = 0.1999;
  if (T === 'ergueLimite' && em('02') && t >= 3.7 && _pose.ezequiel) _pose.ezequiel.ergue = 0.2;
  // (LZ1) no 06: a poça da luz do Senhor 1,02 cm fora do lugar (acusa) / 0,98 cm (não acusa)
  if (T === 'luzMuda' && em('06')) POCA_H.position.x += 0.0102;
  if (T === 'luzQuase' && em('06')) POCA_H.position.x += 0.0098;
}
// a luz da cena para um cartão posto pelo caso de teste (a mesma do quadro)
function L_TESTE() { return '#ffffff'; }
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
    for (const sd of [-1, 1]) { const P = poseCartao(k, ...rotCab(po, sd * 105 + (po.nega || 0), dv - 130)), q = proj(P.x, P.y, P.z); if (q[2] >= 1 || Math.abs(q[0]) > 0.98 || Math.abs(q[1]) > 0.98) { ok = false; break; }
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
