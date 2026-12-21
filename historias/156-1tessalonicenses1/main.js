// 156 · 1 Tessalonicenses 1,5c-10 (narração 155_primeira-carta-de-sao-paulo-aos-tessalonicenses-1-5c-10.mp3, 80,43 s; a última palavra termina em 79,50) — Cartoon 3D. Entrega: video/v159.
// PAULO na sala dele (a de 143/147/154, SEM a janela de grades) ESCREVE aos tessalonicenses e LEMBRA: ele CHEGA pela estrada da tarde (a de 128/154, câmera fixa); a COMUNIDADE
//   de Tessalônica em arco (a de 143/154: o fiel, o moço, Lídia e as duas crianças) vive PREOCUPADA ("pressão e confusão"); Paulo fala firme ("não foi só papo"), a LUZ entra pela
//   borda em "poder… espírito santo" (Deus só como luz, nunca disco, sol ou auréola); o fiel põe a mão no peito ("certeza que dava pra sentir"); Paulo REPARTE o pão com a vizinha
//   ("viveu no meio de vocês por amor"), ENTREGA o ROLO EM BRANCO (a palavra, sem letra) à mulher de véu ("recebem essa palavra"); a comunidade preocupada ("tribulação") SORRI
//   ("alegria"); o moço IMITA o gesto de Paulo ("imitadores"); os de FORA (Onesíforo = Macedônia, o homem 'sozinho' = Acaia) olham o fiel e acenam ("referência"), o rolo passa
//   para eles ("ressoar"), eles CHEGAM falando, Lídia ACOLHE Paulo com a mão no ombro ("acolheram"); dois de Tessalônica (o ancião e o homem de ocre, peles acima da média do
//   elenco: ninguém marcado pela pele) POUSAM os ÍDOLOS (estatuetas douradas simples, nada assustador, nenhuma quebra) numa pedra ("largam") e se viram para a LUZ que desce do
//   alto ("deus vivo e verdadeiro": o feixe de 154); a comunidade ergue o rosto ("esperando do céu"); JESUS (o de 147) no caminho: a noite cai, a luz entra e ele ergue o rosto
//   ("ressuscita"), põe a mão no ombro do fiel ("livra"); os de fora atravessam a estrada ("eco que atravessa lugares"); a mão do fiel no ombro do moço ("pega de verdade").
// Sem texto, letras ou números. Nada de violência nem nada sensual. Ninguém senta (regra 196). Nenhum turbante com o nó em disco (turbante2).
// Base: 154-paulo-timoteo (aprovada, v155) ← 147 ← 143 ← 138 ← 133 ← 128 ← … ← 104 (congelada em partes/base104.js). Nenhum recurso novo de desenho de cartão (regra 191);
//   os adereços novos (os ÍDOLOS 2D e a PEDRA de pedraMat) só no S21 (I2).
//   A montagem: partes/montar.py. Os tempos: partes/corrigir_tempos.py (whisper.cpp medium + silencedetect). Casos que PRECISAM falhar: testeQuebra() (?teste=…), em partes/testes.sh.

import * as THREE from './vendor/three.module.js';
import { drawRobed, INK, desenhaSaco } from './toon2.js';

const W = 1080, H = 1920, DUR = 81.23;   // [156] áudio (80,43) + respiro de 0,8 s do render.sh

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
const PORTA_J = [AX + 5.2, -0.88];   // [118 rev 1 → 143] mais à direita (regra 109; e o vão escuro da porta fica FORA dos quadros de Filipos: lição "vão escuro sem contexto")   // o vão da porta da casa perto (x, z da face da frente)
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
// [156] o elenco de 154 sem mudança (nenhum recurso novo: regra 191). 'pobre' é aqui o homem de ocre de Tessalônica que larga o ídolo (S21/S22), sem a juta remendada.
// [128] o POBRE com a juta mais ESCURA ('#76604a', era '#a48a62'): o pão partilhado (lum ~155) precisa de ≥ 40 de diferença da roupa de quem o recebe (regra 55)
// ——— [108] ELENCO: PAULO (o manto vinho de 071/076/103), o FIEL (o de 098/103: túnica azul-acinzentada, barba curta), a VIZINHA idosa e o MOÇO (de 098: a "galera" de Roma
//     com o fiel), o POBRE de roupa simples REMENDADA ("nudez": D.saco, a juta com remendos de 018) e os dois ANJOS (silhuetas de luz, sem rosto e sem orelhas, de 099/104) ———
// [v155 · revisão 1] a VIZINHA (a avó Lóide no T21) com a pele mais próxima da família (Eunice #9a6644, Timóteo #8a5a3a): era #c8946c, bem mais clara que a filha e o neto
const ELENCO = {
  paulo: { pele: '#d9a87e', manto: '#7a2236', barra: '#e8b830', faixa: '#1e1a22', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  fiel: { pele: '#b07a52', manto: '#3f6a8a', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  vizinha: { pele: '#a87250', manto: '#8a4a3a', barra: '#e0c890', faixa: '#c8a060', cabelo: '#9a9488', estilo: 'longo', capuz: '#e2d4b4', rugas: true },
  // [v159 r1 · bloqueante 3] o MOÇO de cabeça DESCOBERTA (o cabelo curto do desenho drawRobed, nenhum recurso novo: regra 191): o turbante dele desenhava o nó em disco
  //   contornado na frente (toon2.js, turbante2 → "capacete de mineiro", aviso de 21/12). O toon2.js desta pasta fica intacto (nenhuma outra história muda)
  moco: { pele: '#8a5a3a', manto: '#5a7a4a', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#1e1612', estilo: 'curto' },
  // [v155 · revisão 1] na 154 o cartão 'pobre' só aparece no T27 como um dos que ABANDONAM ("gente da Ásia"): SEM a juta remendada, sem rugas e sem barba grisalha (a roupa
  //   de pobre ligava pobreza a quem abandona) — um viajante comum: o desenho drawRobed de sempre, só a paleta (manto ferrugem, barba castanha); a pele não muda (P1)
  pobre: { pele: '#c8946c', manto: '#a8603a', barra: '#e8d8b0', faixa: '#5a3a22', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  // [118] o POVO de Paulo: dois figurantes comuns na mesma família de traço e roupa (o ANCIÃO de cabelo e barba grisalhos, SEM capuz: com capuz castanho, cinza ou creme a borda do feixe na linha dos ombros saía MARROM, CINZA ou CARAMELO; sem ele o rosto se acende como o do fiel — o desenho do pobre de 108 sem a juta
  //   remendada — e a MULHER de véu, o desenho da vizinha de 098/108 mais moça e sem rugas); nenhum adereço religioso ou étnico (nada de estereótipo)
  povo1: { pele: '#c08a62', manto: '#6a5a86', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#8a8478', estilo: 'curto', barba: '#8f8a80' },
  povo2: { pele: '#a87250', manto: '#4a7a7a', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#2a1d16', estilo: 'longo', capuz: '#d8c8e0' },
  anjo1: { luz: true, luzHalo: false, luzContorno: '#b8862a', pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },   // [rev 1] o anjo aprovado de 092 (luz branca, contorno dourado) + asas de pena
  anjo2: { luz: true, luzHalo: false, luzContorno: '#b8862a', pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },
  // [138] os novos da história, TODOS com o desenho do cartão já aprovado (drawRobed, só a paleta: nenhum recurso novo, regra 191): o homem SOZINHO (o 'homem' de 104), a CRIANÇA
  //   (o 'filho' de 104, escala 0,72 como as crianças de 120/124) e JESUS (o de 104/129: túnica clara, faixa terracota)
  sozinho: { pele: '#d0a07a', manto: '#3d8a7a', faixa: '#f0dcb0', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  crianca: { pele: '#d9a87e', manto: '#e2a040', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto' },
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  // [143] os novos de FILIPOS, só a paleta sobre desenhos JÁ aprovados (drawRobed: nenhum recurso novo, regra 191): LÍDIA (o desenho da mulher de véu 'povo2' de 118, o manto
  //   PÚRPURA da vendedora de púrpura) e a 2ª CRIANÇA (o desenho da 'crianca' de 138, outra pele e outra roupa). As peles se distribuem (nenhum papel marcado pela cor)
  lidia: { pele: '#9a6644', manto: '#6a3a78', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8dcc8' },
  crianca2: { pele: '#7a4a30', manto: '#4a8aa8', faixa: '#f2e6c8', cabelo: '#1e1612', estilo: 'curto' },
  // [154] ONESÍFORO: só a paleta sobre o desenho drawRobed aprovado (o 'fiel' de barba curta), o manto OCRE (nenhum recurso novo, regra 191)
  onesi: { pele: '#c89068', manto: '#a8782a', barra: '#e8d8b0', faixa: '#5a3a22', cabelo: '#4a3020', estilo: 'curto', barba: '#4a3020' },
};
const DISC = [];
const HD = { paulo: 2.4, fiel: 2.4, vizinha: 2.0, moco: 2.0, pobre: 2.0, povo1: 2.4, povo2: 2.0, anjo1: 1.4, anjo2: 1.4, sozinho: 2.4, crianca: 2.0, jesus: 2.4, lidia: 2.0, crianca2: 2.0, onesi: 2.4 };
// [regras 109/120] as quinas verticais das casas da rua de Roma (a praça de 099) e as TORRES da muralha entram na AUDIT da aresta sobre a cabeça
const CASAS_A = [...CASAS_P, ...MURALHA_A, [PORTA_J[0], PORTA_J[1] + 0.03, 0.9, 2.1, 0.05]];   // [rev 1] + o BATENTE da porta da rua de Roma (o vão escuro: aresta vertical, regra 109)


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
// [156 · regra 6] quem a frase CITA (inteiro, o rosto livre) — tempos CONFERIDOS no áudio (partes/tempos_156.json); 'deus' (S06/S21/S26) fica só como LUZ (nunca figura);
//   'pros tessalonicenses' (S01, os destinatários da carta, longe) não é citado em cena, como o 'pra timóteo' de 154
const CITA = [
  [0.02, 0.33, ['paulo']],     // "paulo"
  [5.49, 5.67, ['paulo']],     // "ele chega"
  [7.09, 7.48, ['fiel', 'moco', 'lidia']],   // "a galera"
  [10.40, 10.73, ['paulo']],   // "ele fala"
  [24.00, 24.32, ['povo2']],   // "eles recebem"
  [30.75, 31.14, ['paulo']],   // "paulo:"
  [35.57, 35.88, ['paulo']],   // "ele solta"
  [36.56, 36.88, ['fiel']],    // "eles viram referência"
  [45.48, 45.83, ['paulo']],   // "paulo fica"
  [48.88, 49.20, ['onesi', 'sozinho']],   // "o povo de outras regiões"
  [56.82, 57.12, ['pobre', 'povo1']],     // "eles largam"
  [61.20, 61.45, ['paulo']],   // "ele fecha"
  [63.01, 63.33, ['fiel', 'moco', 'lidia']],   // "eles tão esperando"
  [65.03, 65.33, ['jesus']],   // "o filho"
  [65.93, 66.22, ['jesus']],   // "jesus"
  [68.83, 69.05, ['jesus']],   // "ele quem livra"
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
// [156 · W13] KEYS_I com TODAS as palavras de 2+ letras da fala (sem buraco: a última também é chave, regra 187), dos tempos CONFERIDOS (partes/tempos_156.json)
const KEYS_I = [[0.021,0.331],[0.331,0.461],[0.461,0.651],[0.651,0.781],[0.781,1.021],[1.341,1.811],[1.811,2.081],[2.081,3.029],[3.196,3.921],[3.921,4.521],[4.521,4.581],[4.581,5.023],[5.171,5.491],[5.491,5.671],[5.671,5.951],[5.951,6.191],[6.391,6.626],[7.091,7.481],[7.481,7.641],[7.641,8.051],[8.051,8.161],[8.161,8.511],[8.511,8.681],[8.681,9.371],[9.511,9.985],[10.401,10.731],[10.731,11.031],[11.031,11.187],[11.561,11.751],[11.751,11.961],[11.961,12.121],[12.121,12.461],[12.461,12.505],[12.841,13.161],[13.161,13.611],[13.611,13.702],[13.961,14.281],[14.311,14.921],[15.196,15.321],[15.571,15.641],[15.812,16.241],[16.241,16.461],[16.461,16.751],[16.751,16.971],[16.971,17.427],[17.711,18.101],[18.354,18.641],[18.641,19.021],[19.021,19.331],[19.401,19.791],[19.791,20.171],[20.171,20.321],[20.321,20.461],[20.461,20.841],[20.841,20.931],[20.931,21.253],[21.641,21.821],[21.821,22.071],[22.071,22.381],[22.645,22.801],[22.801,23.041],[23.121,23.441],[23.441,23.804],[24.001,24.321],[24.321,24.881],[24.881,25.191],[25.191,25.602],[25.841,25.931],[25.931,26.331],[26.331,27.131],[27.467,27.811],[27.811,28.241],[28.241,28.376],[28.596,28.821],[28.841,29.311],[29.311,29.521],[29.521,29.731],[29.731,30.171],[30.171,30.441],[30.751,31.141],[31.201,31.332],[31.581,32.031],[32.031,32.741],[32.741,32.881],[32.881,33.261],[33.341,33.452],[33.651,33.961],[34.181,34.312],[34.522,34.721],[34.721,34.891],[35.021,35.355],[35.575,35.881],[35.881,36.321],[36.321,36.561],[36.561,36.881],[36.881,37.281],[37.281,38.081],[38.081,38.381],[38.381,38.815],[39.111,39.589],[39.789,40.071],[40.256,40.651],[40.651,40.971],[41.521,42.671],[42.671,42.991],[43.393,43.811],[43.811,44.141],[44.141,44.329],[44.571,45.231],[45.481,45.831],[45.831,46.111],[46.111,46.334],[46.499,46.831],[47.121,47.161],[47.161,47.681],[47.681,47.991],[47.991,48.691],[48.881,49.201],[49.201,49.361],[49.361,49.821],[49.821,50.411],[50.411,50.441],[50.605,51.001],[51.001,51.541],[51.911,52.441],[52.441,52.591],[52.591,53.171],[53.171,53.201],[53.191,53.551],[53.812,54.071],[54.071,54.681],[54.812,55.111],[55.489,55.751],[55.751,56.051],[56.051,56.521],[56.521,56.821],[56.821,57.121],[57.121,57.681],[57.701,57.841],[57.841,58.321],[58.506,58.561],[58.561,59.031],[59.031,59.221],[59.221,59.561],[59.561,59.891],[59.961,60.891],[61.201,61.451],[61.451,61.831],[61.831,62.308],[62.495,62.621],[62.621,63.011],[63.011,63.331],[63.331,63.721],[63.721,64.296],[64.507,64.591],[64.591,64.831],[65.031,65.331],[65.331,65.461],[65.645,65.781],[65.931,66.226],[66.441,66.661],[66.661,66.951],[67.115,67.791],[67.791,67.901],[67.901,68.246],[68.541,68.761],[68.831,69.051],[69.279,69.321],[69.321,69.701],[69.701,69.841],[69.841,70.061],[70.061,70.191],[70.191,70.421],[70.421,70.651],[70.961,71.111],[71.111,71.341],[71.561,71.711],[71.711,72.301],[72.301,72.401],[72.401,72.541],[72.541,72.771],[72.771,73.021],[73.021,73.701],[73.701,74.261],[74.671,74.951],[74.951,75.371],[75.371,75.941],[75.951,76.071],[76.078,76.281],[76.281,76.701],[76.701,76.981],[76.981,77.261],[77.261,77.411],[77.411,77.891],[78.031,78.511],[78.511,79.081],[79.081,79.501]];
const FALA_W = [[0.021,0.331,5],[0.331,0.461,2],[0.461,0.651,3],[0.651,0.781,2],[0.781,1.021,4],[1.341,1.811,10],[1.811,2.081,4],[2.081,3.029,15],[3.196,3.921,9],[3.921,4.521,4],[4.521,4.581,4],[4.581,5.023,6],[5.171,5.491,6],[5.491,5.671,3],[5.671,5.951,5],[5.951,6.191,3],[6.191,6.391,1],[6.391,6.626,8],[6.931,7.071,1],[7.071,7.101,1],[7.091,7.481,6],[7.481,7.641,2],[7.641,8.051,7],[8.051,8.161,2],[8.161,8.511,4],[8.511,8.681,2],[8.681,9.371,7],[9.371,9.511,1],[9.511,9.985,8],[10.401,10.731,3],[10.731,11.031,4],[11.031,11.187,4],[11.561,11.751,3],[11.751,11.961,3],[11.961,12.121,2],[12.121,12.461,4],[12.461,12.505,3],[12.841,13.161,4],[13.161,13.611,3],[13.611,13.702,5],[13.961,14.281,3],[14.281,14.311,1],[14.311,14.921,8],[15.196,15.321,5],[15.321,15.571,1],[15.571,15.641,3],[15.812,16.241,7],[16.241,16.461,3],[16.461,16.751,4],[16.751,16.971,3],[16.971,17.427,6],[17.68,17.711,1],[17.711,18.101,5],[18.354,18.641,5],[18.641,19.021,5],[19.021,19.331,4],[19.331,19.401,1],[19.401,19.791,5],[19.791,20.171,5],[20.171,20.321,2],[20.321,20.461,2],[20.461,20.841,4],[20.841,20.931,2],[20.931,21.253,5],[21.641,21.821,3],[21.821,22.071,4],[22.071,22.381,5],[22.645,22.801,2],[22.801,23.041,3],[23.041,23.121,1],[23.121,23.441,4],[23.441,23.804,5],[24.001,24.321,4],[24.321,24.881,7],[24.881,25.191,4],[25.191,25.602,7],[25.841,25.931,2],[25.931,26.331,5],[26.331,27.131,10],[27.291,27.371,1],[27.467,27.811,5],[27.811,28.241,5],[28.241,28.376,3],[28.596,28.821,3],[28.841,29.311,7],[29.311,29.521,3],[29.521,29.731,3],[29.731,30.171,3],[30.171,30.441,7],[30.731,30.761,1],[30.751,31.141,5],[31.201,31.332,5],[31.581,32.031,5],[32.031,32.741,10],[32.741,32.881,2],[32.881,33.261,5],[33.261,33.341,1],[33.341,33.452,2],[33.651,33.961,6],[34.111,34.181,1],[34.181,34.312,3],[34.522,34.721,4],[34.721,34.891,2],[35.021,35.355,6],[35.575,35.881,3],[35.881,36.321,5],[36.321,36.561,3],[36.561,36.881,4],[36.881,37.281,5],[37.281,38.081,10],[38.081,38.381,3],[38.381,38.815,9],[39.041,39.111,1],[39.111,39.589,5],[39.789,40.071,4],[40.256,40.651,7],[40.651,40.971,4],[41.383,41.421,1],[41.421,41.521,1],[41.521,42.671,8],[42.671,42.991,6],[42.991,43.091,1],[43.393,43.811,7],[43.811,44.141,3],[44.141,44.329,4],[44.571,45.231,5],[45.481,45.831,5],[45.831,46.111,4],[46.111,46.334,4],[46.499,46.831,5],[47.121,47.161,3],[47.161,47.681,7],[47.681,47.991,5],[47.991,48.691,8],[48.878,48.908,1],[48.881,49.201,4],[49.201,49.361,2],[49.361,49.821,6],[49.821,50.411,7],[50.411,50.441,2],[50.605,51.001,5],[51.001,51.541,7],[51.901,51.931,1],[51.911,52.441,7],[52.441,52.591,2],[52.591,53.171,5],[53.171,53.201,3],[53.191,53.551,5],[53.812,54.071,5],[54.071,54.681,9],[54.812,55.111,5],[55.261,55.331,1],[55.489,55.751,4],[55.751,56.051,5],[56.051,56.521,7],[56.521,56.821,4],[56.821,57.121,4],[57.121,57.681,6],[57.701,57.841,2],[57.841,58.321,6],[58.321,58.366,1],[58.506,58.561,2],[58.561,59.031,5],[59.031,59.221,3],[59.221,59.561,4],[59.561,59.891,4],[59.891,59.961,1],[59.961,60.891,10],[61.152,61.201,1],[61.201,61.451,3],[61.451,61.831,5],[61.831,62.308,7],[62.495,62.621,3],[62.621,63.011,5],[63.011,63.331,4],[63.331,63.721,3],[63.721,64.296,9],[64.507,64.591,2],[64.591,64.831,3],[64.831,65.031,1],[65.031,65.331,5],[65.331,65.461,2],[65.645,65.781,4],[65.781,65.931,0],[65.931,66.226,5],[66.441,66.661,3],[66.661,66.951,4],[67.115,67.791,10],[67.791,67.901,3],[67.901,68.246,6],[68.405,68.501,0],[68.501,68.541,1],[68.541,68.761,3],[68.761,68.831,1],[68.831,69.051,3],[69.279,69.321,4],[69.321,69.701,5],[69.701,69.841,2],[69.841,70.061,3],[70.061,70.191,2],[70.191,70.421,3],[70.421,70.651,3],[70.961,71.111,2],[71.111,71.341,3],[71.491,71.561,1],[71.561,71.711,2],[71.711,72.301,5],[72.301,72.401,4],[72.401,72.541,2],[72.541,72.771,3],[72.771,73.021,3],[73.021,73.701,9],[73.701,74.261,7],[74.636,74.671,1],[74.671,74.951,4],[74.951,75.371,6],[75.371,75.941,8],[75.951,76.071,2],[76.078,76.281,3],[76.281,76.701,6],[76.701,76.981,4],[76.981,77.261,4],[77.261,77.411,2],[77.411,77.891,7],[78.031,78.511,7],[78.511,79.081,8],[79.081,79.501,6]];
// [156] instantes de AÇÃO (a pena ao tinteiro, o rosto que se ergue, o sorriso, a parada, a preocupação, o olhar em volta, os "não", a palma, a luz, a mão no peito, o sorriso,
//   o aceno, a palma, o pão, o sorriso, o rolo, a preocupação, o sorriso, o aceno, o ombro, as palmas, o rosto erguido, o aceno, a palma, os acenos, o rolo, os acenos, o "não",
//   a palma, a parada, a fala, a parada, o ombro, a palma, o aceno, os ídolos, o pouso, o virar, a luz, as palmas, o sorriso, o rosto erguido, o sorriso, o rosto baixo, a luz, o rosto
//   erguido, o sorriso, o ombro, o sorriso, a travessia, o ombro, o aceno)
const KEYS = KEYS_I.map(x => x[0]), ACOES = [3.4, 3.8, 4.45, 6.32, 8.55, 9.5, 11.56, 12.12, 13.55, 14.6, 16.1, 16.9, 17.85, 18.3, 20.3, 20.6, 21.6, 24.4, 24.7, 26.15, 28.7, 29.1, 29.5, 31.7, 32.3, 33.75, 34.75, 35.8, 38.45, 39.2, 40.35, 43.0, 43.35, 44.3, 47.4, 48.0, 50.62, 51.0, 53.05, 54.35, 55.7, 56.1, 57.3, 57.5, 58.75, 59.22, 59.75, 60.15, 63.75, 64.0, 66.2, 67.2, 67.75, 69.5, 69.6, 72.6, 77.2, 79.2];
const CORTES = [0, 3.10, 5.10, 6.80, 10.20, 12.65, 15.70, 17.55, 19.75, 22.50, 25.70, 28.45, 30.60, 34.05, 36.50, 41.30, 45.40, 48.80, 51.80, 55.20, 56.80, 61.05, 62.40, 64.95, 66.40, 68.35, 70.85, 74.55, 77.95];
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
const SEED = { paulo: 1, fiel: 3, vizinha: 5, moco: 7, pobre: 11, povo1: 13, povo2: 17, anjo1: 89, anjo2: 97, sozinho: 19, crianca: 23, jesus: 29, lidia: 31, crianca2: 37, onesi: 41 };   // [143] + Lídia e a 2ª criança; [154] + Onesíforo   // [138] + os novos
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
const FEIXE_CENAS = ['06 '];   // [156] (nenhum feixe na 156: a luz de Deus do S21 é a da borda)   // [v155] + o T23/T24 da 154 ("Deus não deu covardia": o feixe de 128 desce ATRÁS de Timóteo até a poça; a luz da borda lia nascer do sol)   // [128] SÓ o plano 06 ("sacrifício vivo"): o feixe sobre o fiel de mãos abertas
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
// ═════════ [143] posições, ambientes e ajudantes próprios (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho, regra 191) ═════════
// ——— FILIPOS (a rua da aldeia de 099/118/128/133/138, x = AX). [143] Os cartões têm cabeça GRANDE (o contorno desenhado com orelhas, cabelo e véu tem 0,68–0,78 m de largura:
//   a AUDIT exige ≥ 1% de vão entre os contornos), então no vertical cabem no máximo 3–4 pessoas lado a lado a ≥ 25% da altura. Por isso dois momentos:
//   (a) LÍDIA (a mulher que acolhe) com as duas CRIANÇAS (09 "dá fruto", 14 contraplano "por causa de vocês", 17 "alegria de vocês"), a 0,75 m de cada lado dela, um
//       pouco à frente (as cabeças das crianças ficam mais baixas que a dela);
//   (b) "no fim", a LEITURA (19/20): a comunidade em ARCO em volta do MOÇO que lê a carta (no fundo do arco) — ver abaixo
const FIL_L = { lidia: [AX - 0.2, 0.1], crianca: [AX + 0.55, 0.45], crianca2: [AX - 0.95, 0.45] };
const LID_KS = ['crianca2', 'lidia', 'crianca'];
// [revisão 1, pontos 1, 2, 4 e 7] a comunidade INTEIRA no fim (Lídia e as duas crianças de 09/14/17 + o fiel + o moço que lê): cinco em ARCO em volta do LEITOR (o moço,
//   no fundo) — as crianças nas PONTAS da frente (mais baixas), o fiel e Lídia no meio do arco; a flecha ≥ 6% (A1) nos dois planos. Arranjo e câmeras ACHADOS POR BUSCA
//   contra a própria AUDIT (scratchpad/v144/busca2.mjs): no vertical, a ≥ 25% da altura, cinco cartões só cabem inteiros com ~0,3 m entre a criança e o adulto ao lado,
//   e aí a mão caída do adulto encosta no contorno da cabeça da criança — por isso o fiel (braço esquerdo) e Lídia ficam com as mãos JUNTAS À FRENTE, BAIXAS (JUNTA: a
//   cartaPose de 076/086 sem a carta, v ≥ 640, abaixo da faixa das "mãos erguidas" da X2, sem cotovelo para fora: nem W12 nem Q). O ancião (povo1) saiu da roda.
const FIL = { crianca2: [AX - 0.90, 1.16], fiel: [AX - 0.86, -0.54], moco: [AX, -0.71], lidia: [AX + 0.86, -0.59], crianca: [AX + 0.89, 0.94] };
const FIL_KS = ['crianca2', 'fiel', 'moco', 'lidia', 'crianca'], FIL_FOCO = ['fiel', 'moco', 'lidia'];
const FIL_C = [AX, -0.1];
// as câmeras da leitura: o 19 de FRENTE e do ALTO (o arco inteiro, os cinco); [revisão 2, ponto 1] o 20 é um plano MAIS FECHADO pela ESQUERDA (giro de ~22–24° e o fiel e o
//   moço ≥ 1,25× maiores que no 19: o corte muda o TAMANHO, não só o lugar — regra 78): a criança 2, o fiel e o moço INTEIROS (FOCO20/G20; Lídia entra inteira na ponta, a outra
//   criança fica FORA do quadro: já vista no 19). O TOQUE do 20 (fiel → ombro do moço): o cotovelo abaixo do ombro, o antebraço ≥ 25°. Arranjo e câmeras achados por busca contra a AUDIT
//   (scratchpad/v144/busca3.mjs/busca4.mjs: a criança 2 bem à FRENTE do fiel, longe da mão caída dele), valores com 2 casas
const FOCO20 = ['fiel', 'moco'], G20 = ['crianca2', 'fiel', 'moco'];
const AL19 = [AX + 0.05, 0.88, 0.07], AL20 = [AX - 0.26, 0.95, -0.32];   // os alvos das câmeras da leitura (o do 20 entre o fiel e o moço)
const CAM19 = [al => cAng(al, -3.93, 7.37, 30.09), al => cAng(al, -3.13, 7.35, 29.09)], CAM20 = [al => cAng(al, -25.99, 6.08, 22.38), al => cAng(al, -27.49, 5.93, 22.38)];
const TOQUE_PAT = 9.7, TOQUE_DU = -17.6;   // a mão do toque: quanto desce no ombro (px do desenho) e onde pousa na largura dele (negativo = para FORA, longe da cabeça)
const JUNTA = { lidia: [0, 643] };   // [ab, v, braço] da cartaPose — [revisão 2, ponto 2] o fiel saiu daqui: a mão esquerda SOZINHA na barriga, com o cotovelo para fora, lia
//   "mão parada no estômago" (M1 acusa); as mãos dele ficam CAÍDAS ao lado do corpo (SOLTO) e a direita vai ao ombro do moço no 20
const juntaDe = k => { const j = JUNTA[k]; if (!j) return {}; const p = cartaPose(j[0], j[1]); return j[2] ? Object.fromEntries(Object.entries(p).filter(([n]) => n.endsWith(j[2]))) : p; };
const LID_C = [AX - 0.2, 0.3];    // o meio do trio de Lídia
// os olhares: na leitura, todos para o MOÇO (quem lê, no fundo do arco) e ele para a carta; no trio, as crianças para Lídia e ela para a criança da direita
const OLHA_LEITOR = { crianca2: 0.4, fiel: 0.45, moco: 0, lidia: -0.4, crianca: -0.4 };   // todos olham para o LEITOR (o moço); ele, para a carta
// [revisão 1, ponto 3] a CARTA aberta (a de 076/086: cartaPose, p.carta) LIDA DE CABEÇA BAIXA, com os braços CAÍDOS e quase retos (o cotovelo ~110 px abaixo do ombro,
//   a mão ligada ao antebraço): as mãos a 120 px, à altura da cintura (v 670). Na altura do peito o braço de 2 segmentos só fecha com o cotovelo para FORA (a "asa" que lia
//   braço em T / suspensório, revisão 1) — no peito alto a ASA (W12b) acusa, no meio a W12, no quadril a Q; aqui nenhuma (conferido nos dois ramos)
const CARTA_V = 670, CARTA_AB = (60 - 18) / 46, CARTA_DU = 0;
const LE_ROSTO = { queixo: 0.3, cima: -0.7 };   // o rosto e os olhos para BAIXO, na carta
// a palma do ACOLHER de Lídia (09): a palma PARA CIMA estendida para o lado das crianças, à altura do peito, o cotovelo baixo (a do "vem" de 138: regra 58)
const ACOLHE_D = { ...SOLTO_O, ...ikBaixo(1, 480, 560) };
// a luz atrás de Paulo e a casa escurecendo junto (a de 133/138: a luz soma ≥ 40 só com o fundo mais escuro — L1); os planos da luz: 04–06 (engrandecido / viver é Cristo),
//   12–13 (partir e estar com Cristo), 21–23 (o fim)
const LUZ4_T = [8.6, 9.9], LUZ12_T = [27.5, 28.5];
// [revisão 2, não bloqueante] a FACHADA da casa perto (CASA_J, a parede lisa atrás da comunidade nos planos de Filipos) tinha a mesma textura de barro cor de areia do chão
//   de terra batida (lia "chão subindo"): o mesmo barro, com o material PRÓPRIO dela tingido de reboco caiado claro (FACHADA_COR multiplica a textura; nada novo de desenho).
//   Posto uma vez e igual em TODO quadro (não depende do plano: a mesma casa em 09/14/17/19/20)
const FACHADA_COR = '#d9b49c';
let _fachada = null;
function fachada143() { if (_fachada) return; const [x, z, w, h, d] = CASA_J;
  scene.traverse(m => { if (_fachada || !m.isMesh || !m.material || !m.material.map || !m.geometry.parameters) return; const g = m.geometry.parameters;
    if (Math.abs(g.width - w) < 1e-3 && Math.abs(g.height - h) < 1e-3 && Math.abs(g.depth - d) < 1e-3 && Math.abs(m.position.x - x) < 1e-3 && Math.abs(m.position.z - z) < 1e-3) _fachada = m; });
  if (_fachada) { _fachada.material = _fachada.material.clone(); _fachada.material.color.set(FACHADA_COR); } }
// [143] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _ombros143 = [], _filipos = false, _carta143 = null;

// [143 · revisão 1] a LUZ QUE ENTRA PELA BORDA (lado −1 = esquerda): o centro das peças em x = LUZ_X (NDC, fora do quadro), a 0,3 m ATRÁS do plano de quem ela ilumina
const LUZ_LADO = -1, LUZ_X = 1.35;
// [147] atr: o quanto a peça fica ATRÁS do cartão (com a câmera olhando para baixo, 0,3 m ficava na frente do cartão na profundidade da câmera: L2)
function luzLado(k, o, lado = -1, atr = 0.3) { if (o <= 0.01) return; const B = atras(poseCartao(k, 300, 520), atr), fw = cam.getWorldDirection(V3(0, 0, 0)), d = B.clone().sub(cam.position).dot(fw);
  const hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); Rt.y = 0; Rt.normalize();
  const F = atras(rostoCartao(k), 0.3), qF = proj(F.x, F.y, F.z)[0], P = B.clone().addScaledVector(Rt, (lado * LUZ_X - proj(B.x, B.y, B.z)[0]) * hw), D = Math.abs(lado * LUZ_X - qF) * hw;   // D: da borda (o centro) até a cabeça, em m
  const w1 = 2.0 * D, w2 = 2.9 * D;   // a peça chega até a cabeça em qualquer enquadramento (perto ou aberto); alongada (altura ≥ 1,6 × largura: nunca redonda)
  for (const m of [glowT('p', P.x, P.y, P.z, w1, 0.75 * o, Math.max(3.6, 1.7 * w1)), glowT('p', P.x, P.y, P.z, w2, 0.4 * o, Math.max(5.6, 1.7 * w2))]) if (m) m.userData.luzDe = k; }
// ═════════ [147] posições, ambientes e ajudantes próprios (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho, regra 191) ═════════
// ——— o CAMINHO de Jesus (o de 138: a mesma estrada, 12 m adiante; só o morro e a estrada atrás) com a luz 'crepus' (o crepúsculo claro de 091/138) — escurece até a
//   'noiteM' em "morte" (a mesma família azul: regra 23) e clareia de novo em "exalta" (o amanhecer de 138)
const JX = [MX + 12, ZE];
// "vira servo": Jesus (à direita) OFERECE a tigela de ÁGUA à vizinha (à esquerda) — o par do 12 de 133 (o moço → a vizinha), 0,9 m entre os dois
const JV = { vizinha: [JX[0] - 0.9, ZE], jesus: JX };
// "se humilha": Jesus (à esquerda) REPARTE o pão com o pobre (à direita) — o par do 05 de 133 (a vizinha → o pobre), 0,9 m entre os dois
const JP = { jesus: JX, pobre: [JX[0] + 0.9, ZE] };
const AGU_T0j = 32.40, AGU_TPj = 33.08;   // a tigela troca de dono em "servo" (32,76–33,12)
const AGU_T0c = 24.80, AGU_TPc = 25.50;   // [11] o moço → a vizinha: troca de dono em "outros" (25,46–25,82)
const PAO_T0j = 35.85, PAO_TPj = 36.55;   // o pão troca de dono em "verdade" (36,54–37,00)
// ——— FILIPOS (a rua de 143): o par do HONRAR (10): o FIEL (à esquerda) e a VIZINHA idosa (à direita), no trecho de PAR12 de 128 (o muro liso atrás: regra 109)
const PH147 = { fiel: [AX + 1.15, 0.5], vizinha: [AX + 2.05, 0.5] };
// "todo joelho": a comunidade de JOELHOS com a câmera ALTA (≥ 38°: regras 1/53/57/64), as solas à vista, DOIS por plano (três lado a lado não cabem inteiros a ≥ 25% da
//   altura no vertical: busca em scratchpad/v148/busca.mjs) — no 20 o FIEL e LÍDIA ajoelham; no 21 o MOÇO e a VIZINHA, já de joelhos, erguem o rosto e falam ("toda língua")
let JO = { fiel: [AX - 0.425, 0.149], lidia: [AX + 0.425, 0.149], moco: [AX + 1.96 - 0.439, 0.43], vizinha: [AX + 1.96 + 0.439, 0.43] };   // (achados pela busca: scratchpad/v148/busca.mjs, semente 3)
const JO20 = ['fiel', 'lidia'], JO21 = ['moco', 'vizinha'];
const JO_C = [AX, 0.149], JO_C21 = [AX + 1.96, 0.43];
// as câmeras dos planos do joelho — [yaw, dist, elevação°] início e fim, a altura do alvo e o fov
const JOC = { c20: [[5.092, 5.41, 41.134], [3.092, 5.21, 41.134]], c21: [[-6.431, 5.0, 39.146], [-9.431, 4.9, 39.146]], ay20: 0.39, ay21: 0.625, fov: 41.432 };
const JOELHO_T = [48.60, 49.15];   // descem em "dobrar" (48,68–49,17): 0,55 s de transição DENTRO do plano (regra 2)
// [r1] (a exceção AJ_CENAS saiu: nenhum cartão ajoelha)
const AJ_CENAS_REMOVIDA = [];
// [147] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _joelho147 = null;
JUNTA.moco = [0, 643];   // [147] o MOÇO na roda com as mãos juntas à frente, baixas (a de Lídia em 143): solto, a mão do fiel a caminho do ombro passava a 7,5% da dele ("de mãos dadas")
let _lava147 = null;   // [r1] (o lava-pés agora é o INSERT de p_insert147.js)
const LUZ_ATR_J = 0.9;   // [147 · ceu] a luz de Jesus 0,9 m ATRÁS do cartão (as câmeras do caminho olham ~20° para baixo: o chão atrás dele, nunca o céu — a luz somada ao céu claro estourava em branco)
// [r1] o 19 de BAIXO: Jesus no alto da PEDRA (a de 104, esticada para 0,55 m) e a coluna de luz que DESCE sobre ele (regra 28)
const SOBE19 = 0.75;
// [r3] a câmera PARADA do 19: [altura do alvo, yaw, distância, dy]
// [r3] o lugar do 19: a MESMA estrada do caminho, alguns metros antes (as oliveiras do monte ficavam atrás das cabeças em JX)
let X19 = [MX + 0.5, ZE];
const CAMX19 = [1.7, 0, 5.1, -1.4];
// [r4] a luz de Deus do 19 entra pela borda DIREITA (lado +1 de luzLado; o fiel fica à esquerda de Jesus)
const LUZ19_LADO = 1, LUZ19_K = 0.6;   // LUZ19_K: a força da luz do 19 — o céu é AZUL atrás (câmera olhando para cima): com mais força o miolo junto à borda estoura em BRANCO NEUTRO (ceu: a 0,8 já estoura 1719 px); a 0,6 o miolo fica +85 sobre o céu (J9 ≥ 40)   // [r2] 19: quanto Jesus se eleva (m) dentro da coluna; a força da coluna
const CASA23_ABRE = [52.80, 54.80];   // [r2] 23 abre com a casa CLARA e a luz de Paulo acesa; a casa escurece até o normal (0,6) depois do corte
// [r1] o 22: a luz CRESCE depois do corte e ASSENTA antes do 23 (a casa, mais escura): o quanto ela baixa no fim
// [r2] (LUZ22_ASSENTA saiu: a luz do 22 fica plena até o corte)
// [r1] o 21 "toda língua confessar": o LOUVOR de cada um com a palma do lado de FORA aberta para cima (o FALA_E de Paulo e o seu espelho)
const LOUVA_E = { ...SOLTO_O, ...ikBaixo(-1, 120, 560), concha: 'e' }, LOUVA_D = { ...SOLTO_O, ...ikBaixo(1, 480, 560), concha: 'd' };
// ═════════ [147 · r1 · regras 127/196/53/8] os INSERTS 2D BAIXOS E DE LADO (o de 072-lucas7-pecadora, aprovado: o traço e a paleta dos cartões, contorno ameixa, cores chapadas,
//   preso à câmera e por cima do mundo 3D filmado rente ao chão) ═════════
//   Reaproveitados de 072 (o mesmo desenho, só a paleta de cada personagem): os PÉS de perfil com a canela e a barra da túnica saindo pela borda (pePath / desenhaPes),
//   a CABEÇA de PERFIL (cabecaPerfil) e o corpo AJOELHADO de perfil (as pernas dobradas no chão, o joelho à frente e as SOLAS atrás: o marcador do ajoelhado), as
//   mãos (elipse de pele com contorno) e os braços (tracoG). A BACIA é a tigela no chão do toon2 [050] (o mesmo contorno: fundo em curva, boca em elipse, água azul),
//   maior. Mudanças de pose (não de desenho): a COXA em pé (o quadril acima do joelho: ajoelhado ereto, não sentado nos calcanhares) e o tronco inclinado para os pés.
//   ÚNICO acréscimo de desenho (regra 191, olhado quadro a quadro em close): a BARBA de Jesus no perfil (a mesma cor e o mesmo contorno da barba do cartão) e,
//   nos homens, a cabeça de perfil SEM os cílios de 072.
//   Tudo é função pura de t; a AUDIT [147] (J4/J6) lê o estado guardado em _ins147.
const IW = 1080, IH = 1920;
const I_ = {
  rot: (p, a) => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)],
  P2: (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)],
};
I_.loc = (Hc, a, p) => { const r = I_.rot(p, a); return [Hc[0] + r[0], Hc[1] + r[1]]; };
function iTinta(g, w = 9) { g.lineWidth = w; g.strokeStyle = INK; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); }
function iTraco(g, pts, w, cor, ink = 9) { g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(...pts[0]); for (const p of pts.slice(1)) g.lineTo(...p); g.strokeStyle = INK; g.lineWidth = w + 2 * ink; g.stroke(); g.strokeStyle = cor; g.lineWidth = w; g.stroke(); }
const iEll = (g, x, y, rx, ry, cor, w = 8, r = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, r, 0, 7); g.fillStyle = cor; g.fill(); if (w) iTinta(g, w); };
// ——— os pés de perfil (dedos para a direita) — o pePath de 072; (x, y) = calcanhar ———
function iPePath(x, y) { const p = new Path2D(); p.moveTo(x + 10, y); p.quadraticCurveTo(x - 24, y - 6, x - 16, y - 58); p.lineTo(x - 4, y - 112); p.lineTo(x + 82, y - 112);
  p.quadraticCurveTo(x + 150, y - 66, x + 246, y - 50); p.quadraticCurveTo(x + 304, y - 46, x + 302, y - 16); p.quadraticCurveTo(x + 298, y + 2, x + 256, y + 1); p.closePath(); return p; }
// ——— a cabeça de PERFIL (rosto para a esquerda) de 072; C = cores { pele, cabelo }; o.barba (cor), o.cilios ———
function iCabeca(g, Hc, a, C, o = {}) { g.save(); g.translate(...Hc); g.rotate(a);
  g.beginPath(); g.ellipse(0, 0, 150, 160, 0, 0, 7); g.fillStyle = C.pele; g.fill(); iTinta(g);
  g.beginPath(); g.moveTo(-146, -18); g.quadraticCurveTo(-176, 10, -150, 36); g.fillStyle = C.pele; g.fill(); iTinta(g, 8);   // nariz
  if (o.barba) { g.beginPath(); g.moveTo(-146, 66); g.quadraticCurveTo(-148, 150, -90, 172); g.quadraticCurveTo(10, 190, 70, 110); g.quadraticCurveTo(76, 70, 56, 40); g.quadraticCurveTo(-30, 100, -146, 66); g.closePath(); g.fillStyle = o.barba; g.fill(); iTinta(g, 8); }
  else if (o.rubor !== false) { g.globalAlpha = 0.5; g.fillStyle = '#f08a8a'; g.beginPath(); g.ellipse(-70, 52, 30, 16, 0, 0, 7); g.fill(); g.globalAlpha = 1; }
  g.beginPath(); g.ellipse(-98, -4, 10, 15, 0, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.ellipse(-101, -9, 3.5, 4.5, 0, 0, 7); g.fillStyle = '#fff'; g.fill();   // o olho aberto
  if (o.cilios) { g.lineWidth = 5; g.strokeStyle = INK; for (const k of [0, 1]) { g.beginPath(); g.moveTo(-116, -2 - k * 9); g.lineTo(-130, -8 - k * 12); g.stroke(); } }
  g.beginPath(); g.moveTo(-124, -46); g.quadraticCurveTo(-100, -56, -78, -48); iTinta(g, 7);   // sobrancelha calma
  g.beginPath(); if (o.sorri) { g.moveTo(-140, 84); g.quadraticCurveTo(-122, 104, -100, 88); } else { g.moveTo(-138, 90); g.quadraticCurveTo(-122, 96, -106, 90); }
  if (o.barba) { g.strokeStyle = INK; g.lineWidth = 7; g.lineCap = 'round'; g.stroke(); } else iTinta(g, 6);
  // [r2] o VÉU do 20a de perfil (o capuz creme do cartão): cobre o topo, a nuca e o lado da cabeça até atrás da bochecha e cai até o ombro; a borda emoldura o rosto
  if (o.veu) { g.beginPath(); g.moveTo(-138, -62); g.quadraticCurveTo(-118, -168, 0, -176); g.quadraticCurveTo(156, -172, 172, -10); g.quadraticCurveTo(184, 120, 196, 230);
    g.lineTo(40, 236); g.quadraticCurveTo(-6, 170, -22, 110); g.quadraticCurveTo(-40, 10, -70, -40); g.quadraticCurveTo(-100, -62, -138, -62); g.closePath(); g.fillStyle = o.veu; g.fill(); iTinta(g);
    g.restore(); return; }
  // cabelo: o topo e a nuca (sem orelha), a franja até a testa
  g.beginPath(); g.moveTo(-132, -70); g.quadraticCurveTo(-110, -150, 0, -162); g.quadraticCurveTo(140, -160, 156, -10); g.quadraticCurveTo(160, 90, 110, 140); g.quadraticCurveTo(70, 60, 40, 10);
  g.quadraticCurveTo(-20, -60, -132, -70); g.closePath(); g.fillStyle = C.cabelo; g.fill(); iTinta(g);
  g.restore(); }
// ——— o AJOELHADO de perfil (de 072: as pernas dobradas no chão, o joelho à frente e as solas atrás), ereto: a COXA em pé do joelho ao quadril; K = o joelho no chão,
//   N = o pescoço, a = a inclinação da cabeça; C = { pele, manto, faixa?, cabelo }; m = [mão de trás, mão da frente] ———
function iAjoelhado(g, GY, K, N, a, C, m, o = {}) {
  if (o.d !== undefined) return iDescendo(g, GY, K, N, a, C, m, o);
  const Q = [K + 70, GY - 400];   // o QUADRIL logo acima do joelho (a coxa em pé)
  // as pernas: a canela deitada no chão do joelho até as solas (atrás)
  g.beginPath(); g.moveTo(K - 60, GY); g.quadraticCurveTo(K - 72, GY - 120, K + 40, GY - 128); g.lineTo(K + 330, GY - 112); g.quadraticCurveTo(K + 410, GY - 100, K + 400, GY); g.closePath(); g.fillStyle = C.manto; g.fill(); iTinta(g);
  for (const dx of [0, 30]) iEll(g, K + 376 + dx * 0.3, GY - 62 - dx * 0.4, 22, 40, dx ? '#c4936e' : '#b88663', 7, -0.25);   // as SOLAS atrás
  // o braço de TRÁS (atrás do tronco)
  const shT = [N[0] + 44, N[1] + 30]; iTraco(g, [shT, I_.P2(shT, m[0], 0.5).map((v, i) => v + (i ? 26 : 0)), m[0]], 58, o.mangaT || C.manto);
  // a coxa em pé e o tronco (do quadril ao pescoço), com a faixa
  iTraco(g, [[K + 10, GY - 90], Q], 200, C.manto, 9);
  const mid = I_.P2(Q, N, 0.5), dir = [N[0] - Q[0], N[1] - Q[1]], L = Math.hypot(...dir), nrm = [dir[1] / L, -dir[0] / L], ctrl = [mid[0] + nrm[0] * 40, mid[1] + nrm[1] * 40];
  g.lineCap = 'round'; g.beginPath(); g.moveTo(...Q); g.quadraticCurveTo(...ctrl, ...N); g.strokeStyle = INK; g.lineWidth = 258; g.stroke(); g.strokeStyle = C.manto; g.lineWidth = 240; g.stroke();
  if (C.faixa) { const f = I_.P2(Q, N, 0.2), d2 = [dir[0] / L * 16, dir[1] / L * 16]; g.beginPath(); g.moveTo(f[0] - d2[0], f[1] - d2[1]); g.lineTo(f[0] + d2[0], f[1] + d2[1]); g.strokeStyle = C.faixa; g.lineWidth = 236; g.lineCap = 'butt'; g.stroke(); }
  // o cabelo comprido caindo pelas costas (Jesus) / o véu caindo pelas costas (as mulheres)
  const Hc = I_.loc(N, a, [-92, -150]);   // a cabeça a partir do pescoço (o inverso do pescoco() de 072)
  if (o.cabeloCostas) { const n = I_.loc(Hc, a, [110, 60]); g.beginPath(); g.moveTo(...I_.loc(Hc, a, [40, -40])); g.quadraticCurveTo(n[0] + 90, n[1] - 30, n[0] + 70, n[1] + 200); g.lineTo(n[0] - 10, n[1] + 170); g.quadraticCurveTo(n[0] - 20, n[1] + 40, ...I_.loc(Hc, a, [0, 60])); g.closePath(); g.fillStyle = C.cabelo; g.fill(); iTinta(g); }
  iCabeca(g, Hc, a, C, o);
  // o braço da FRENTE e as mãos
  const shF = [N[0] - 10, N[1] + 56]; iTraco(g, [shF, I_.P2(shF, m[1], 0.5).map((v, i) => v + (i ? 30 : 0)), m[1]], 60, C.manto);
  for (const p of m) { iEll(g, p[0], p[1], 32, 28, C.pele, 8); }
  return { H: Hc, a, Q, K, N, solas: [K + 376, GY - 62], joelhoAlt: 0 }; }
// [r2 · regras 2/69] o AJOELHAR acontecendo no quadro (20b): o mesmo corpo de perfil, de PÉ (d = 0) até DE JOELHOS (d = 1). A canela gira em volta do joelho (de em pé,
//   sob o joelho, até deitada no chão atrás), o joelho DESCE até o chão e o quadril e o tronco descem junto (a coxa sempre em pé); o pé de perfil vira a SOLA à vista.
//   Devolve joelhoAlt = a altura do joelho acima do chão (px do desenho): 380 de pé, 0 de joelhos
function iDescendo(g, GY, K, N0, a, C, m0, o) {
  const SH = 380, th = clamp(o.d) * Math.PI / 2, kc = [K - 10, GY - 64 - SH * Math.cos(th)], an = [kc[0] + SH * Math.sin(th), GY - 64], dy = kc[1] - (GY - 64);
  const Q = [K + 70, GY - 400 + dy], N = [N0[0], N0[1] + dy], m = m0.map(p => [p[0], p[1] + dy]), s = clamp(o.d);
  iTraco(g, [kc, an], lerp(190, 128, s), C.manto);   // a canela (a barra da túnica: larga de pé, como a coxa)
  // [r3] a BARRA da túnica ABERTA enquanto estão de pé (de perfil a túnica se alarga até a barra, como no cartão; some ao ajoelhar), com a faixa clara da barra
  { const u = [(an[0] - kc[0]) / SH, (an[1] - kc[1]) / SH], v = [-u[1], u[0]], wT = lerp(190, 128, s) / 2, wB = lerp(330, 128, s) / 2,
      top = [kc[0] + u[0] * SH * 0.3, kc[1] + u[1] * SH * 0.3], bot = [an[0] + u[0] * 40, an[1] + u[1] * 40], P = (c, w) => [c[0] + v[0] * w, c[1] + v[1] * w];
    g.beginPath(); g.moveTo(...P(top, -wT)); g.lineTo(...P(bot, -wB)); g.lineTo(...P(bot, wB)); g.lineTo(...P(top, wT)); g.closePath(); g.fillStyle = C.manto; g.fill(); iTinta(g);
    if (C.barra && s < 0.5) { const b0 = [bot[0] - u[0] * 34, bot[1] - u[1] * 34], b1 = [bot[0] - u[0] * 10, bot[1] - u[1] * 10], w0 = lerp(wT, wB, 0.88) - 6, w1 = wB - 6;
      g.globalAlpha = 1 - 2 * s; g.beginPath(); g.moveTo(...P(b0, -w0)); g.lineTo(...P(b1, -w1)); g.lineTo(...P(b1, w1)); g.lineTo(...P(b0, w0)); g.closePath(); g.fillStyle = C.barra; g.fill(); g.globalAlpha = 1; } }
  for (const dx of [0, 30]) { const c = [lerp(an[0] - 46, an[0] + 6 + dx * 0.3, s), lerp(GY - 22, GY - 62 - dx * 0.4, s)];
    iEll(g, c[0], c[1], lerp(64, 22, s), lerp(22, 40, s), dx ? '#c4936e' : '#b88663', 7, lerp(0, -0.25, s)); }   // o pé de perfil → a SOLA atrás
  const shT = [N[0] + 44, N[1] + 30]; iTraco(g, [shT, I_.P2(shT, m[0], 0.5).map((v, i) => v + (i ? 26 : 0)), m[0]], 58, o.mangaT || C.manto);
  iTraco(g, [[kc[0] + 20, kc[1] - 26], Q], 200, C.manto, 9);
  const mid = I_.P2(Q, N, 0.5), dir = [N[0] - Q[0], N[1] - Q[1]], L = Math.hypot(...dir), nrm = [dir[1] / L, -dir[0] / L], ctrl = [mid[0] + nrm[0] * 40, mid[1] + nrm[1] * 40];
  g.lineCap = 'round'; g.beginPath(); g.moveTo(...Q); g.quadraticCurveTo(...ctrl, ...N); g.strokeStyle = INK; g.lineWidth = 258; g.stroke(); g.strokeStyle = C.manto; g.lineWidth = 240; g.stroke();
  if (C.faixa) { const f = I_.P2(Q, N, 0.2), d2 = [dir[0] / L * 16, dir[1] / L * 16]; g.beginPath(); g.moveTo(f[0] - d2[0], f[1] - d2[1]); g.lineTo(f[0] + d2[0], f[1] + d2[1]); g.strokeStyle = C.faixa; g.lineWidth = 236; g.lineCap = 'butt'; g.stroke(); }
  const Hc = I_.loc(N, a, [-92, -150]);
  iCabeca(g, Hc, a, C, o);
  const shF = [N[0] - 10, N[1] + 56]; iTraco(g, [shF, I_.P2(shF, m[1], 0.5).map((v, i) => v + (i ? 30 : 0)), m[1]], 60, C.manto);
  for (const p of m) iEll(g, p[0], p[1], 32, 28, C.pele, 8);
  return { H: Hc, a, Q, K: kc[0] + 10, N, solas: [an[0] + 6, GY - 62], joelhoAlt: GY - (kc[1] + 64) }; }
// ——— a BACIA (a tigela no chão do toon2 [050], maior): o fundo em curva e a boca em elipse; cx = o meio, R = a altura da boca, rx/ry = a boca ———
function iBaciaAtras(g, cx, R, rx, ry) { iEll(g, cx, R, rx, ry, '#7a4a2a', 8); iEll(g, cx, R + 6, rx * 0.9, ry * 0.75, '#5aa8e8', 0); }
function iBaciaFrente(g, cx, R, rx, ry, fundo) {
  g.beginPath(); g.moveTo(cx - rx, R); g.quadraticCurveTo(cx - rx * 0.9, fundo, cx, fundo + 4); g.quadraticCurveTo(cx + rx * 0.9, fundo, cx + rx, R); g.ellipse(cx, R, rx, ry, 0, 0, Math.PI); g.closePath();
  g.fillStyle = '#b8743e'; g.fill(); iTinta(g, 9); }
// ═════════ o insert do LAVA-PÉS (14b): os PÉS do fiel (sentado fora do quadro, à esquerda: o colo fica fora, regra 127) DENTRO da bacia, e JESUS de joelhos à direita,
//   de PERFIL, inclinado sobre eles, as DUAS mãos em volta do pé, o rosto voltado para os pés; a água escorre e brilha sobre os pés ═════════
const C_JESUS = { pele: '#e2b98f', manto: '#f1e9d8', cabelo: '#3a2418' }, C_FIEL = { pele: '#b07a52', manto: '#3f6a8a', barra: '#e0cfa0' };
const LAVA_I = { a: 33.20, b: 34.20, GY: 1640, cx: 400, rx: 340, ry: 62, hx: 170 };   // o plano e a geometria (px do quadro 1080 × 1920)
let _ins147 = null;
function estadoLava(t) { const L = LAVA_I, R = L.GY - 250, fundo = L.GY - 6, hy = R + 46;   // o calcanhar dentro da água
  const kc = 1, esf = Math.sin((t - L.a) * 2 * Math.PI / 0.55) * ease(t, L.a, L.a + 0.15);   // [r2] as mãos JÁ estão no pé desde o 1º quadro do insert e esfregam
  const mA = [L.hx + 70 + 10 * esf, hy - 40], mF = [L.hx + 190 - 18 * esf, hy - 92 + 6 * esf];   // a de trás no calcanhar, a da frente no peito do pé
  const m = [mA, mF];
  const molhado = ease(t, L.a, L.a + 0.4);
  return { R, fundo, hy, m, molhado, esf, kc, sorri: t >= 33.55, a: -0.5 + 0.06 * esf * kc };
}
function desenhaLava(g, t) { const L = LAVA_I, s = estadoLava(t); g.clearRect(0, 0, IW, IH);
  // a sombra no chão
  g.globalAlpha = 0.25; iEll(g, 560, L.GY + 4, 470, 34, '#2a1a10', 0); g.globalAlpha = 1;
  iBaciaAtras(g, L.cx, s.R, L.rx, L.ry);
  // a canela e a barra da túnica do fiel saindo pela borda esquerda (o colo fora do quadro); os dois pés na água (o de trás mais escuro)
  const pes = [[L.hx + 30, s.hy - 12], [L.hx, s.hy]];
  for (const [i, [x, y]] of pes.entries()) { const cor = i === 0 ? '#93633f' : C_FIEL.pele;
    g.beginPath(); g.moveTo(x - 4, y - 104); g.lineTo(x - 150, y - 460); g.lineTo(x - 40, y - 500); g.lineTo(x + 84, y - 108); g.closePath(); g.fillStyle = cor; g.fill(); iTinta(g);
    const p = iPePath(x, y); g.fillStyle = cor; g.fill(p); g.lineWidth = 9; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(p);
    g.lineWidth = 4; for (const k of [0, 1, 2]) { g.beginPath(); g.arc(x + 286 - k * 16, y - 26 - k * 3, 9, -1.2, 0.6); g.stroke(); } }
  const TU = [[L.hx - 150, s.hy - 300], [L.hx + 40, s.hy - 390], [L.hx - 10, s.hy - 900], [-60, s.hy - 900], [-60, s.hy - 230]];
  g.beginPath(); g.moveTo(...TU[0]); for (const p of TU.slice(1)) g.lineTo(...p); g.closePath(); g.fillStyle = C_FIEL.manto; g.fill(); iTinta(g);
  g.beginPath(); g.moveTo(L.hx - 140, s.hy - 322); g.lineTo(L.hx + 28, s.hy - 402); g.strokeStyle = C_FIEL.barra; g.lineWidth = 22; g.lineCap = 'butt'; g.stroke();
  // a ÁGUA por cima da parte de baixo dos pés (dentro da boca da bacia) e o brilho molhado no peito do pé
  g.save(); g.beginPath(); g.ellipse(L.cx, s.R + 6, L.rx * 0.9, L.ry * 0.75, 0, 0, 7); g.clip();
  g.globalAlpha = 0.72; g.fillStyle = '#5aa8e8'; g.fillRect(L.cx - L.rx, s.R + 14, 2 * L.rx, L.ry); g.globalAlpha = 1; g.restore();
  if (s.molhado > 0.02) { g.globalAlpha = 0.85 * s.molhado; g.fillStyle = '#ffffff'; for (const [dx, dy] of [[150, -78], [205, -62], [118, -100], [240, -40]]) { g.beginPath(); g.ellipse(L.hx + dx, s.hy + dy, 16, 5, -0.35, 0, 7); g.fill(); } g.globalAlpha = 1;
    // as gotas que escorrem do peito do pé para a água (descem, nunca sobem)
    for (let i = 0; i < 4; i++) { const f = (((t - L.a) * 1.6 + i / 4) % 1 + 1) % 1, x = L.hx + 140 + i * 30, y = s.hy - 70 + f * 90; g.globalAlpha = s.molhado * Math.sin(f * Math.PI); iEll(g, x, y, 7, 10, '#8fd4f6', 3); g.globalAlpha = 1; } }
  iBaciaFrente(g, L.cx, s.R, L.rx, L.ry, s.fundo);
  // JESUS de joelhos à direita, de perfil, inclinado para os pés (o joelho no chão perto da bacia)
  const K = 590, N = [490, L.GY - 860];   // [r2] 30 px para a esquerda: as solas a > 5% da borda direita (J8)
  const J = iAjoelhado(g, L.GY, K, N, s.a, C_JESUS, s.m, { barba: C_JESUS.cabelo, cabeloCostas: true, sorri: s.sorri, mangaT: '#d8cfbe' });
  _ins147 = { tipo: 'lava', quem: 'jesus', t, J, maos: s.m.map(p => [...p]), pe: { hx: L.hx, hy: s.hy }, pes: pes.map(([x, y]) => iPePath(x, y)), bacia: { cx: L.cx, R: s.R, rx: L.rx, ry: L.ry, fundo: s.fundo },
    agua: s.molhado, GY: L.GY, g };
}
// ═════════ o insert de "TODO JOELHO DOBRAR" (20b): LÍDIA e a VIZINHA idosa de JOELHOS, de perfil (o véu no lugar do cabelo), eretas, as mãos postas à frente do peito;
//   em "dobrar" (48,68) as cabeças se inclinam ═════════
const C_LIDIA = { pele: '#9a6644', manto: '#6a3a78', faixa: '#c8a060', cabelo: '#e8dcc8', barra: '#e8d8b0' }, C_VIZ = { pele: '#c8946c', manto: '#8a4a3a', faixa: '#c8a060', cabelo: '#e2d4b4', barra: '#e0c890' };   // (as cores dos cartões; barra = a faixa clara da barra)
const JOE_I = { a: 48.36, b: 49.20, GY: 1500 }, JOE_K = 0.72, JOE_O = [60, 620];   // (desenho → quadro: x·K + O)
const JOE_D = [48.62, 49.10];   // [r2] a DESCIDA de pé → de joelhos (0,48 s), terminando entre "dobrar" (48,68) e 49,17
function desenhaJoelho(g, t) { const L = JOE_I; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, IW, IH); g.setTransform(JOE_K, 0, 0, JOE_K, JOE_O[0], JOE_O[1]);   // a escala do quadro: as duas inteiras
  const kd = ease(t, 48.68, 49.05), a = -0.08 - 0.32 * kd, desce = 60 * kd, d = ease(t, ...JOE_D);   // a cabeça e os ombros se inclinam em "dobrar"; d = o ajoelhar
  const out = [];
  for (const [C, K, sc] of [[C_VIZ, 890, 1], [C_LIDIA, 330, 1]]) {
    g.globalAlpha = 0.22; iEll(g, K + 170, L.GY + 4, 300, 26, '#2a1a10', 0); g.globalAlpha = 1;
    const N = [K + 40 - 50 * kd, L.GY - 790 + desce], m = [[N[0] - 70, N[1] + 250], [N[0] - 96, N[1] + 236]];   // as mãos postas à frente do peito
    const J = iAjoelhado(g, L.GY, K, N, a, C, m, { d, cilios: true, rubor: false, veu: C.cabelo, mangaT: C.manto }); out.push({ C, ...J, maos: m.map(p => [p[0], p[1] + (J.N[1] - N[1])]) }); }
  g.setTransform(1, 0, 0, 1, 0, 0); _ins147 = { tipo: 'joelho', t, js: out, GY: L.GY, g, kd, d, M: [JOE_K, ...JOE_O] };
}
// o plano do insert (um quadro 1080 × 1920 colado na frente da câmera, como o de 072); o chão do desenho (GY) cai no chão do 3D
const INS147 = (() => { const c = canvas(IW, IH); const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthTest: false, depthWrite: false, fog: false }));
  m.renderOrder = 30; m.visible = false; scene.add(m); return { c, g: c.getContext('2d'), m }; })();
function poeIns147(desenha, t) { const d = 0.5, hh = 2 * d * Math.tan(cam.fov * Math.PI / 360), m = INS147.m;
  m.position.copy(cam.position).add(V3(0, 0, -d).applyQuaternion(cam.quaternion)); m.quaternion.copy(cam.quaternion); m.scale.set(hh * IW / IH, hh, 1); m.visible = true; m.updateMatrixWorld();
  desenha(INS147.g, t); INS147.m.material.map.needsUpdate = true; }
// a altura (fração do quadro) da BACIA com os pés (do peito do pé ao fundo da bacia): o objeto do verbo (regra 8, ≥ 10%)
const altBacia147 = () => { const I = _ins147; if (!I || I.tipo !== 'lava') return 0; return (I.bacia.fundo - (I.pe.hy - 112)) / IH; };
// ═════════ [156] posições, lugares e adereços próprios (os lugares, as poses e os gestos JÁ aprovados de 143/147/154: nenhum recurso novo de desenho de cartão, regra 191) ═════════
// ——— TESSALÔNICA = a rua de 143/154 (x = AX, o muro liso atrás) ———
const TIM1 = [AX + 1.6, 0.5];                                          // um só de perto (S07: o fiel e a mão no peito) — o lugar do Timóteo sozinho de 154
const S4 = [AX - 0.4, AX + 0.4, AX + 1.2];                              // as vagas do trio (as do RG4 de 128: 0,8 m entre os cartões, aprovadas a ≥ 25%)
const TRIO15 = { onesi: [S4[0], 0.5], sozinho: [S4[1], 0.5], fiel: [S4[2], 0.5] };   // S15/S16: os de FORA (Macedônia = Onesíforo, Acaia = o homem 'sozinho') olham o fiel de Tessalônica
const TRIO20 = { onesi: [S4[0], 0.5], sozinho: [S4[1], 0.5], vizinha: [S4[2], 0.5] }; // S20: "todo mundo comenta" (os de fora e a vizinha)
const PAR156 = { paulo: [AX + 1.15, 0.5], moco: [AX + 2.05, 0.5] };                    // S13: Paulo e o moço que o IMITA (as vagas do PH147, 0,9 m)
const PAO9 = { paulo: [AX + 1.75, 0.5], vizinha: [AX + 2.65, 0.5] };                   // S09: Paulo (à esquerda) REPARTE o pão com a vizinha (a partilha de 133), 0,6 m adiante na rua (a quina das casas longe da cabeça dele: regra 109)
const ROL10 = { paulo: [AX + 1.15, 0.5], povo2: [AX + 2.05, 0.5] };                    // S10: a mulher de véu RECEBE o rolo (a palavra) das mãos de Paulo
const PAO9_T0 = 20.00, PAO9_TP = 20.60;   // o pão troca de dono em "meio" (20,46–20,84)
const ROL_T0 = 24.05, ROL_TP = 24.70;   // o rolo troca de dono em "recebem" (24,32–24,88)
const ROL16_T0 = 42.65, ROL16_TP = 43.35;   // S16: o fiel passa o rolo ao homem de Acaia em "ressoar" (43,39–43,81)
// S19 "a entrada de vocês… acolheram": Paulo ENTRA pela esquerda e para; Lídia, 0,86 m à DIREITA e 0,17 m à FRENTE dele (a geometria do toque da família de 154, T03), põe a mão no ombro dele
const ACO19 = { paulo: [AX + 1.15, 0.5], lidia: [AX + 2.01, 0.67] };
const ENTRA_T = [51.95, 53.05], ENTRA_X = [AX - 0.1, AX + 1.15];
// ——— a ESTRADA da tarde (a de 128/154: MX + DXA) para quem CHEGA e quem PASSA (câmera FIXA, ≥ 1/3 da largura: regras 10/38) ———
const EST_AL = [MX + DXA - 2.3, 1.0, ZE];
const CHEGA_T = [5.20, 6.32], CHEGA_X = [EST_AL[0] - 0.65, EST_AL[0] + 0.45];          // S03: Paulo chega (1,1 m em 1,1 s) e PARA em "mensagem"
const VEM_T = [48.95, 50.62], VEM_X = { onesi: [EST_AL[0] - 1.1, EST_AL[0] - 0.1], sozinho: [EST_AL[0] - 0.3, EST_AL[0] + 0.7] };   // S18: os de outras regiões CHEGAM (da esquerda) e param em "chega"
const VAI_T = [71.55, 73.25], VAI_X = { onesi: [EST_AL[0] - 0.05, EST_AL[0] - 1.15], sozinho: [EST_AL[0] + 0.75, EST_AL[0] - 0.35] };   // S28: os mesmos ATRAVESSAM de volta (para a esquerda: a direção de tela de quem volta)
// ——— o CAMINHO (o de 147/154, JX) ao crepúsculo: os ÍDOLOS (S21) e, sem os ídolos, JESUS (S25–S27) ———
const IDX = JX;                                                          // o lugar do feixe aprovado de 154 (T23/T24): S21
// [r1fix · bloqueante 1] o S21 refeito: "largam" = DEIXAM CAIR. Cada um segura o seu ídolo na mão ESQUERDA (a de FORA da luz, que entra pela DIREITA); em "largam"
//   a mão se afasta um pouco e SOLTA (IDL_TR), o ídolo cai no chão À ESQUERDA do dono e TOMBA de lado (deitado: abandonado, nunca pousado de pé num pedestal) — o do
//   homem de ocre tomba aos pés dele, o do ancião tomba para a esquerda; em "viram" os dois viram a cabeça dos ídolos caídos para a DIREITA (para a luz) e ANDAM para a
//   direita, DANDO AS COSTAS aos ídolos (ANDA21); o homem de ocre anda 0,35 m à FRENTE da linha do ancião (passa NA FRENTE do ídolo caído do ancião). No fim os dois ídolos
//   ficam no chão à ESQUERDA dos dois (o lado OPOSTO à luz: I4).
const IDP0 = { pobre: [IDX[0] - 0.85, ZE + 0.35], povo1: [IDX[0], ZE] };       // onde estão quando largam
const IDP1 = { pobre: [IDX[0] + 0.2, ZE + 0.35], povo1: [IDX[0] + 1.02, ZE] };  // [r1fix2] onde param, já na luz (0,82 m entre eles: as mãos longe, regra 121)
// [r1fix2] a palma direita aberta para a luz é o ACOLHE_D aprovado de 133 (a PALMA21 mais junto do corpo dava o BRAÇO em "<": o cotovelo no meio do peito); no homem de ocre
//   a mesma palma na altura do PEITO (v 510, regra 4), longe da mão caída do ancião (regra 121)
const PALMA_P21 = { ...SOLTO_O, ...ikBaixo(1, 480, 510) };
const IDL_T = [56.95, 57.27], IDL_TR = 57.30, IDL_QUEDA = 0.24, IDL_TOMBA = 0.30, IDL_TOMBA_T0 = 58.45;   // (S21) a mão se afasta em "largam" (57,12–57,68), SOLTA em 57,30; o ídolo cai 0,24 s (no chão em 57,54)
//   e, largado de pé no chão durante "os ídolos" (57,70–58,32: inteiro e grande na palavra, regra 8), TOMBA em 58,45–58,75 quando os dois lhe dão as costas ("viram", 58,56)
const ANDA21 = [58.56, 59.62], ANDA21_F = 4 * Math.PI / (ANDA21[1] - ANDA21[0]);   // a caminhada para a luz (4 passos)
// [r1fix2] a fração do caminho andada (0 → 1): a velocidade começa e termina em ANDA21_V0 = 0,55 m/s (≥ 0,5 em todo quadro, regra 10) e sobe em seno até o meio
//   (com a velocidade constante o arranque saltava de 0 a ~1 m/s num quadro)
const ANDA21_V0 = 0.55;
const andou21 = (t, D) => { const T = ANDA21[1] - ANDA21[0], u = clamp((t - ANDA21[0]) / T), vm = ANDA21_V0 + (D / T - ANDA21_V0) * Math.PI / 2;
  return (ANDA21_V0 * T * u + (vm - ANDA21_V0) * T * (1 - Math.cos(Math.PI * u)) / Math.PI) / D; };
const IDL_DONO = [['pobre', -1], ['povo1', -1]];   // o ídolo na mão ESQUERDA de cada um
// a câmera do S21: [yaw°, distância, elevação°] e o alvo — [r1fix2] a de r1fix (4,4 m) cortava os dois na borda; agora 5,3 m no "largam" e 6,1 m no fim (os dois ≥ 31% da altura),
//   o alvo acompanha a caminhada para a direita (os ídolos caídos ficam inteiros à esquerda)
const AL21 = [[IDX[0] - 0.45, 0.95, ZE + 0.2], [IDX[0] + 0.18, 0.95, ZE + 0.2]], CAM21 = [[6, 5.3, 20], [5, 5.25, 20], [11, 6.1, 23], [11, 6.15, 23]], FOV21 = 44;
const JP156 = { jesus: [JX[0], ZE + 0.17], fiel: [JX[0] + 0.86, ZE] };    // S27: Jesus (à esquerda, 0,17 m à frente) põe a mão no ombro do fiel (a geometria do toque de 143/154), Jesus no MESMO lugar do S25/S26 (0,17 m à frente)
// [r1fix] (a PEDRA dos ídolos saiu: o pedestal no centro lia ALTAR; os ídolos agora caem no chão)
// os ÍDOLOS: estatuetas de barro dourado num pé de pedra (2D, no traço dos adereços: contorno de tinta), redondas e simples — nada de careta, chifre, dente ou olho
//   vazado (nada assustador: os olhos são dois pontinhos e não há boca); 0,52 m de altura (uma estatueta grande, de pé de pedra) (≥ 10% da altura do quadro na palavra: regras 8/27)
const IDL_W = 140, IDL_H = 262, IDL_PXM = 0.0025;   // [r1fix2] 0,655 m (era 0,52: ficava no mínimo exato de 10% na palavra)
const desenhaIdolo = g => { g.lineJoin = 'round'; const tinta = '#3a2a12', ouro = '#d8a838', ouro2 = '#b8862a';
  g.fillStyle = '#8a7a66'; g.strokeStyle = tinta; g.lineWidth = 6; g.beginPath(); g.roundRect(18, 214, 104, 42, 8); g.fill(); g.stroke();   // o pé de pedra
  g.fillStyle = ouro; g.beginPath(); g.moveTo(40, 216); g.quadraticCurveTo(30, 140, 50, 100); g.lineTo(90, 100); g.quadraticCurveTo(110, 140, 100, 216); g.closePath(); g.fill(); g.stroke();   // o corpo (um sino)
  g.fillStyle = ouro2; g.beginPath(); g.ellipse(36, 150, 12, 26, 0.15, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.ellipse(104, 150, 12, 26, -0.15, 0, 7); g.fill(); g.stroke();   // os bracinhos colados
  g.fillStyle = ouro; g.beginPath(); g.arc(70, 66, 36, 0, 7); g.fill(); g.stroke();   // a cabeça redonda
  g.fillStyle = tinta; g.beginPath(); g.arc(57, 64, 4.5, 0, 7); g.fill(); g.beginPath(); g.arc(83, 64, 4.5, 0, 7); g.fill();   // os olhinhos (pontos)
  g.fillStyle = 'rgba(255,240,190,0.6)'; g.beginPath(); g.ellipse(56, 48, 12, 7, -0.4, 0, 7); g.fill(); g.beginPath(); g.ellipse(58, 150, 7, 28, 0, 0, 7); g.fill(); };   // o brilho do barro
const IDOLOS = [mkAdereco(IDL_W, IDL_H, desenhaIdolo, IDL_PXM), mkAdereco(IDL_W, IDL_H, desenhaIdolo, IDL_PXM)];
const IDL_GRIP = [70, 170], IDL_BASE = [70, 256], COR_IDOLO = '#d8a838';
// [r1fix2] a ALTURA do ídolo na tela (a medida de antes, só a vertical: em "os ídolos" ele está DE PÉ no chão; tomba depois da janela da palavra)
const altIdolo = i => () => { const A = IDOLOS[i]; if (!A.m.visible) return 0; const a = ptAdereco(A, 70, 30), b = ptAdereco(A, 70, 256), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z); return Math.abs(qa[1] - qb[1]) / 2; };
const altIdolos = () => Math.min(altIdolo(0)(), altIdolo(1)());   // o MENOR dos dois
// onde cada ídolo pousa no tampo da pedra (o do homem da esquerda à esquerda, o do ancião à direita): o PÉ do ídolo no tampo
// [r1fix] a mão que solta: 0,30 m para FORA (à esquerda) do eixo de quem segura, a 0,64 m do chão, no plano do cartão; o ídolo cai na vertical e tomba para a ESQUERDA
//   girando no canto do pé (IDL_PIVO[i]: o direito para o do homem de ocre, que tomba para a DIREITA, aos pés dele; o esquerdo para o do ancião, que tomba para a ESQUERDA),
//   que fica no chão no ponto pivoIdolo (IDL_DZ[i] à frente do cartão de quem largou)
const IDL_PIVO_I = [[122, 256], [18, 256]], IDL_ROT_I = [-Math.PI / 2, Math.PI / 2], IDL_DZ = [0.25, 0.12], IDL_FORA = 0.24;
const IDL_CONT = [[18, 214], [122, 214], [18, 256], [122, 256], [40, 216], [100, 216], [24, 150], [116, 150], [34, 66], [106, 66], [70, 30]];   // o contorno desenhado (o pé, o corpo, os bracinhos, a cabeça)
const maoIdolo = i => { const k = IDL_DONO[i][0]; return V3(IDP0[k][0] - IDL_FORA, 0.64, IDP0[k][1]); };
const pivoIdolo = i => { const k = IDL_DONO[i][0]; return V3(IDP0[k][0] - IDL_FORA - (IDL_GRIP[0] - IDL_PIVO_I[i][0]) * IDL_PXM, 0, IDP0[k][1] + IDL_DZ[i]); };
const minYIdolo = A => Math.min(...IDL_CONT.map(p => ptAdereco(A, ...p).y));
// o ídolo i girado r (r > 0: anti-horário, visto da câmera) com o canto do pé dele em Pv; nada abaixo do chão
const idoloGirado = (i, r, Pv, luzc) => { const A = IDOLOS[i]; poeAdereco(A, Pv, luzc, '', r); A.m.position.add(Pv.clone().sub(ptAdereco(A, ...IDL_PIVO_I[i]))); A.m.updateMatrixWorld(); const y = minYIdolo(A); if (y < 0) { A.m.position.y -= y; A.m.updateMatrixWorld(); } return A; };
// t = o tempo do vídeo: (1) cai em pé da mão até o chão (aceleração da gravidade, IDL_TR → IDL_TR + IDL_QUEDA), (2) fica de pé no chão, largado, (3) TOMBA de lado
//   em IDL_TOMBA_T0 (o giro no canto do pé, acelerado), (4) fica deitado
function quedaIdolo(i, t, luzc) { const A = IDOLOS[i], k = IDL_DONO[i][0], Pv = pivoIdolo(i), dt = t - IDL_TR;
  if (dt < IDL_QUEDA) { idoloGirado(i, 0, Pv, luzc); const Cg = A.m.position.clone(); ancora(A, ...IDL_GRIP, naFrente(maoIdolo(i), [k]), luzc); const Ch = A.m.position.clone();
    poeAdereco(A, Ch.lerp(Cg, (dt / IDL_QUEDA) ** 2), luzc); return A; }
  return idoloGirado(i, IDL_ROT_I[i] * clamp((t - IDL_TOMBA_T0) / IDL_TOMBA) ** 2, Pv, luzc); }
// marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _idolos156 = null, _deus156 = null, _jesusLuz156 = 0;
// o ROLO (a PALAVRA, em BRANCO e fechado: nenhuma letra), o adereço 2D de 154
const ROLO_W = 300, ROLO_H = 120;
const ROLO156 = mkAdereco(ROLO_W, ROLO_H, g => {
  g.lineJoin = 'round';
  const cor = '#f2e6c6', sombra = '#d8c498', tinta = '#6a4a2a';
  g.fillStyle = cor; g.strokeStyle = tinta; g.lineWidth = 6; g.beginPath(); g.roundRect(40, 30, 220, 70, 30); g.fill(); g.stroke();
  g.fillStyle = sombra; g.beginPath(); g.roundRect(46, 74, 208, 20, 10); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.roundRect(60, 40, 180, 10, 5); g.fill();
  for (const x of [18, 258]) { g.fillStyle = '#7a4a2a'; g.strokeStyle = tinta; g.lineWidth = 5; g.beginPath(); g.roundRect(x, 46, 24, 38, 8); g.fill(); g.stroke(); }
  g.fillStyle = '#b8423a'; g.strokeStyle = '#6a1e1a'; g.lineWidth = 3; g.beginPath(); g.rect(140, 30, 20, 70); g.fill(); g.stroke();
}, PXP * 0.5);
const ROLO156_GRIP = [150, 104], COR_ROLO = '#f2e6c6';
const altRolo = () => { const a = ptAdereco(ROLO156, 150, 30), b = ptAdereco(ROLO156, 150, 100), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z); return Math.abs(qa[1] - qb[1]) / 2; };
let _rolo156 = null;
// (o feixe de 154 não entra: a luz de Deus do S21 é a luz da borda — ver p_render156)
// [r1fix2 · bloqueante 2] a LUZ DE JESUS do S26/S27 ("que deus ressuscita"): a MESMA luz da borda de 143/147 (luzLado: as duas peças alongadas do pool 'p', 1,7 × mais altas
//   que largas, o centro FORA do quadro, 0,9 m atrás dele, a borda chegando até a cabeça), só que BAIXA: o TOPO de cada peça fica em 2 × a altura do OMBRO dele (menos o
//   corte do chão), então, depois do corte no chão (glowSemChao, que guarda o topo), o centro do brilho fica na altura dos OMBROS dele, longe da faixa do horizonte e do céu
//   (na luzLado o topo ia a 4–5 m: a peça cruzava o céu e o pico do quadro ficava no canto de cima, na crista — lia nascer do sol, r1b)
// [r2 · bloqueante 1] a luz de Jesus ALONGADA NA TELA: o centro mais perto da borda (LUZ156.lx, ainda FORA do quadro) e as peças mais ESTREITAS (LUZ156.f × a largura que
//   alcança o rosto), então a parte visível depois do corte no chão é uma faixa alta na borda (a J2V mede a forma desenhada); o centro do brilho na altura da QUINA DO OMBRO
//   na tela (OMBRO_DES, v 478: a altura do ponto atrás dele cuja projeção cai na altura do ombro, achada por bissecção), não do queixo
const CAM26 = { dx: 0.3, d0: 4.7, d1: 4.55 };
const LUZ156 = { lx: 1.05, fi: 0.45, f: 0.75, b: 0.45, bt: 0.3, c: 0.35, cw: 0.8, ct: 1.1, v: 545 };
function luzOmbro156(k, o, lado = -1, atr = 0.3) { if (o <= 0.01) return; const B = atras(poseCartao(k, 300, 520), atr), fw = cam.getWorldDirection(V3(0, 0, 0)), d = B.clone().sub(cam.position).dot(fw);
  const hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); Rt.y = 0; Rt.normalize(); const xc = lado * LUZ156.lx;
  const F = atras(rostoCartao(k), 0.3), qF = proj(F.x, F.y, F.z)[0], P = B.clone().addScaledVector(Rt, (xc - proj(B.x, B.y, B.z)[0]) * hw), D = Math.abs(xc - qF) * hw;
  const S = poseCartao(k, 300, LUZ156.v), qS = proj(S.x, S.y, S.z)[1]; let ya = GLOW_CHAO_Y, yb = 6; for (let i = 0; i < 40; i++) { const ym = (ya + yb) / 2; if (proj(P.x, ym, P.z)[1] < qS) ya = ym; else yb = ym; }
  const w1 = 2.0 * D * LUZ156.f, w2 = 2.9 * D * LUZ156.f, U = V3(0, 1, 0).applyQuaternion(cam.quaternion), topo = 2 * ya - GLOW_CHAO_Y;
  const wi = 2.0 * D * LUZ156.fi;
  // (cada peça, depois do corte no chão, fica com altura < 2,5 × a largura: é brilho da borda, não uma COLUNA de luz junto da borda — regra 41; a largura mínima vem daí)
  const wMin = tp => (tp - GLOW_CHAO_Y) / U.y / 2.4;
  for (let [w, op, sy, tp] of [[wi, 0.75 * o, 0, topo], [w2, 0.4 * o, 0, topo], [w1, LUZ156.b * o, 0, ya + LUZ156.bt], [w1 * LUZ156.cw, LUZ156.c * o, 0, topo + LUZ156.ct]]) {
    w = Math.max(w, wMin(tp)); sy = Math.max(3.6, 1.7 * w);
    const Pc = P.clone().addScaledVector(U, (tp - P.y) / U.y - sy / 2), m = glowT('p', Pc.x, Pc.y, Pc.z, w, op, sy); if (m) m.userData.luzDe = k; } }
// (a luz da r2, REPROVADA por ficar redonda na tela: só para o caso de teste j2vRedonda)
function luzOmbroR2_156(k, o, lado = -1, atr = 0.3) { if (o <= 0.01) return; const B = atras(poseCartao(k, 300, 520), atr), fw = cam.getWorldDirection(V3(0, 0, 0)), d = B.clone().sub(cam.position).dot(fw);
  const hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); Rt.y = 0; Rt.normalize();
  const F = atras(rostoCartao(k), 0.3), qF = proj(F.x, F.y, F.z)[0], P = B.clone().addScaledVector(Rt, (lado * LUZ_X - proj(B.x, B.y, B.z)[0]) * hw), D = Math.abs(lado * LUZ_X - qF) * hw;
  const w1 = 2.0 * D, w2 = 2.9 * D, U = V3(0, 1, 0).applyQuaternion(cam.quaternion), topo = 2 * poseCartao(k, 300, 505).y - GLOW_CHAO_Y;
  for (const [w, op, sy] of [[w1, 0.75 * o, Math.max(3.6, 1.7 * w1)], [w2, 0.4 * o, Math.max(5.6, 1.7 * w2)]]) {
    const Pc = P.clone().addScaledVector(U, (topo - P.y) / U.y - sy / 2), m = glowT('p', Pc.x, Pc.y, Pc.z, w, op, sy); if (m) m.userData.luzDe = k; } }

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
  // ——— [156] (de 154) ajudantes do quadro (os de 147/143/138/133, aprovados: nenhum recurso novo de desenho, regra 191) ———
  fachada143();
  _ceuOuro = false; _aParte = null; _anciao = null; _ombros143 = []; _filipos = false; _carta143 = null; _joelho147 = null; _lava147 = null; _ins147 = null; _rolo156 = null; _idolos156 = null; _deus156 = null; _jesusLuz156 = 0; ROLO156.m.visible = false; IDOLOS.forEach(A => A.m.visible = false); IDOLOS.forEach(A => A.m.scale.set(1, 1, 1)); INS147.m.visible = false; POCA_H.scale.set(1.15, 0.75, 1); PEDRA14.visible = false; PEDRA14.scale.set(1, 1, 1); POOLS.p.forEach(m => { m.userData.raz0 = null; });
  const semChao = () => { for (const m of POOLS.p) if (m.visible && m.userData.luzDe && m.userData.raz0 == null) m.userData.raz0 = m.scale.y / m.scale.x; if (!globalThis.GLOW_NO_CHAO) glowSemChao(); };   // [147] J2 mede a proporção da peça ANTES do corte no chão (o corte só tira a parte abaixo do piso)   // (o caso 'glowChao' desliga isto e PRECISA acusar L5)
  const penaMao = kr => { const Hm = maoW('paulo', 1), P = noRaio(Hm, cam.position.distanceTo(Hm) - 0.06); PENA.visible = true; PENA.position.copy(P); PENA.rotation.set(0, lerp(yawDe(PENA), 0, kr), lerp(-0.45, -0.3, kr)); PENA.translateY(-0.06); PENA.updateMatrixWorld(true); segura('pena', 'paulo', 1, Hm, '#f2eee6'); _escreve = true; };
  const TINT_PEGA = V3(TINT.x, ESCR_H + 0.012 + 0.06, TINT.z);
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');
  const fT = (a, b) => fala(t, a, b, 'falaTriste', 'sad');   // [de 132] a fala PREOCUPADA de olhos ABERTOS
  const fP = (a, b) => fala(t, a, b, 'falaPerplexo', 'perplexo');   // [de 133] a pergunta PERPLEXA (sobrancelhas erguidas e simétricas)
  const alP = [PQ[0] + 0.25, 1.2, PQ[1]];
  const pulsoAc = (tt, ts, a = 5, d = 0.4) => ts.reduce((s, t0) => s + (tt > t0 && tt < t0 + d ? a * Math.sin(Math.PI * (tt - t0) / d) : 0), 0);
  const pulsoNg = (tt, a0, a1, amp = 6) => tt > a0 && tt < a1 ? amp * Math.sin((tt - a0) * 2 * Math.PI / 0.5) * Math.sin(Math.PI * (tt - a0) / (a1 - a0)) : 0;   // o balançar do "não" (o de 128/133), sobe e some
  // a MÃO NO OMBRO de 143 (aprovada, com o du de 143)
  const maoOmbro = (quem, outro, sd, k, lean, pat = 0, du = 22) => { const OD = OMBRO_DES[sd > 0 ? 0 : 1], P = poseCartao(outro, OD[0] + sd * du, OD[1] - 4).add(V3(0, TESTE === 'ombro10' ? -0.26 * (ESC[outro] || 1) : 0, 0)), [u, v] = noDesenho(quem, P, 0, lean), alvo = { ...SOLTO_O, ...ikBaixo(sd, u, v + pat) };
    const s0 = bracoPos(SOLTO_O, sd).mao, mid = [300 + sd * 150, 535], k1 = sm(clamp(k / 0.45)), k2 = sm(clamp((k - 0.45) / 0.55));
    const uu = k < 0.45 ? lerp(s0[0], mid[0], k1) : lerp(mid[0], u, k2), vv = k < 0.45 ? lerp(s0[1], mid[1], k1) : lerp(mid[1], v + pat, k2);
    const D = k >= 1 ? alvo : { ...SOLTO_O, ...ikBaixo(sd, uu, vv) }; if (k >= 1) { _ombro = { quem, sd, P, outro }; _consolo = { quem, outro }; _ombros143.push({ quem, sd, outro }); } return sd > 0 ? { armR: D.armR, bendR: D.bendR } : { armL: D.armL, bendL: D.bendL }; };
  // a luz que ENTRA PELA BORDA (a de 143, revisão 1: nunca auréola, nunca disco) e a casa escurecendo junto
  const luzP = (kl, kd, lado = LUZ_LADO) => { hemi.intensity *= 1 - CASA_ESCURO * kd; key.intensity *= 1 - CASA_ESCURO * kd; if (kl > 0.01) { luzLado('paulo', kl, lado); semChao(); } if (kl >= 0.999) _luzMente = { ks: ['paulo'] }; };
  // [147] a MESMA luz da borda para JESUS (Deus só como luz que entra de fora do quadro: nunca disco, sol ou auréola — L3 confere)
  const luzJ = kl => { if (kl > 0.01) { luzLado('jesus', kl, LUZ_LADO, LUZ_ATR_J); semChao(); } if (kl >= 0.999) _luzMente = { ks: ['jesus'] }; };
  const pena5 = () => _borda5.push(['a pena', [PENA]], ['o pergaminho', [PERG]]);
  // FILIPOS (a): Lídia e as duas crianças (a escala 0,72 das crianças: a régua E1)
  const trio = (p = {}, base = {}) => { amb('roma'); ESC.crianca = 0.72; ESC.crianca2 = 0.72;
    P_('lidia', ...FIL_L.lidia, { e: 'serenoN', look: 0.35, ...base, ...(p.lidia || {}) });
    P_('crianca', ...FIL_L.crianca, { e: 'serenoN', look: -0.35, ...base, ...(p.crianca || {}) });
    P_('crianca2', ...FIL_L.crianca2, { e: 'serenoN', look: 0.35, ...base, ...(p.crianca2 || {}) });
    _grupo = { nome: 'a comunidade (Lídia e as crianças)', ks: [...LID_KS], n: 3, cabecas: true }; };
  // FILIPOS (b): a comunidade em ARCO (as posições de 143: regras 105/113/156)
  const roda = (p = {}, base = {}) => { amb('roma'); ESC.crianca = 0.72; ESC.crianca2 = 0.72;
    for (const k of FIL_KS) P_(k, ...FIL[k], { e: 'serenoN', look: OLHA_LEITOR[k], ...base, ...juntaDe(k), ...(p[k] || {}) });
    _grupo = { nome: 'a comunidade', ks: [...FIL_KS], n: FIL_KS.length, cabecas: true }; _filipos = true; };
  const alL = (y = 0.8) => [LID_C[0], y, LID_C[1]];
  // o caminho de Jesus: o céu limpo de 138 (a nuvem lilás junto da luz lia franja neutra no ceu.mjs)
  const caminho = (a, b, k) => { amb(a, b, k); NUVENS.forEach(g => g.visible = false); };
  // a ENTREGA (a de 133: entrega133 + poeTig / poeObj) num par qualquer
  const tigela = (A, sa, Bk, sb, PA, PB, t0, tP, eA, eB) => { poe(A, ...PA); poe(Bk, ...PB);
    const M = V3((PA[0] + PB[0]) / 2, (1000 - 548) * 0.002 * cards[A].m.scale.x, (PA[1] + PB[1]) / 2);
    const E = entrega133(t, A, sa, Bk, sb, M, t0, tP);
    P_(A, ...PA, { ...eA, ...SOLTO_O, ...E.a, segura: t < tP });
    P_(Bk, ...PB, { ...eB, ...SOLTO_O, ...E.b, segura: t >= tP });
    const dono = poeTig(t, A, sa, Bk, sb, tP);
    if (t >= t0 && t < tP + 0.3) _dar = { nome: 'tigela', obj: TIG, destino: naFrente(M, [A, Bk]).add(V3(0, 0.02, 0)), palavra: tP, desde: t0 + 0.05, dono, recebe: Bk, alt: altTig };
    _borda5.push(['a tigela', [TIG]]);
    _grupo = { nome: 'cuidado', ks: [A, Bk], n: 2, cabecas: true }; };
  const pao = (A, sa, Bk, sb, PA, PB, t0, tP, eA, eB) => { poe(A, ...PA); poe(Bk, ...PB);
    const M = V3((PA[0] + PB[0]) / 2, (1000 - 548) * 0.002 * cards[A].m.scale.x, (PA[1] + PB[1]) / 2);
    const E = entrega133(t, A, sa, Bk, sb, M, t0, tP);
    P_(A, ...PA, { ...eA, ...SOLTO_O, ...E.a, segura: t < tP });
    P_(Bk, ...PB, { ...eB, ...SOLTO_O, ...E.b, segura: t >= tP });
    const dono = poeObj(PAO12, PAO12_GRIP, 'pão', COR_PAO, t, A, sa, Bk, sb, tP, L);
    if (t >= t0 && t < tP + 0.3) { const offB = PAO12.m.position.clone().sub(ptAdereco(PAO12, ...PAO12_GRIP)); _dar = { nome: 'pão', obj: PAO12.m, destino: naFrente(M, [A, Bk]).add(offB), palavra: tP, desde: t0 + 0.05, dono, recebe: Bk, alt: altPao }; }
    _paoReg = { dono }; _borda5.push(['o pão', [PAO12.m]]);
    _grupo = { nome: 'partilha', ks: [A, Bk], n: 2, cabecas: true }; };
  // [r1] (o antigo 'joelhos' dos cartões saiu: os de joelhos da 147 são só os INSERTS de p_insert147.js)
  // ——— [154] ajudantes próprios ———
  // a MESMA luz da borda (a de 143/147: Deus só como LUZ que entra de fora do quadro, nunca disco, sol ou auréola) agora atrás de TIMÓTEO
  // o ROLO das decisões (em branco) passa de mão em mão: a entrega de 133 (entrega133 + poeObj), o mesmo caminho do pão
  const rolo = (A, sa, Bk, sb, PA, PB, t0, tP, eA, eB) => { poe(A, ...PA); poe(Bk, ...PB);
    const M = V3((PA[0] + PB[0]) / 2, (1000 - 548) * 0.002 * cards[A].m.scale.x, (PA[1] + PB[1]) / 2);
    const E = entrega133(t, A, sa, Bk, sb, M, t0, tP);
    P_(A, ...PA, { ...eA, ...SOLTO_O, ...E.a, segura: t < tP });
    P_(Bk, ...PB, { ...eB, ...SOLTO_O, ...E.b, segura: t >= tP });
    const dono = poeObj(ROLO156, ROLO156_GRIP, 'rolo', COR_ROLO, t, A, sa, Bk, sb, tP, L);
    if (t >= t0 && t < tP + 0.3) { const offB = ROLO156.m.position.clone().sub(ptAdereco(ROLO156, ...ROLO156_GRIP)); _dar = { nome: 'rolo', obj: ROLO156.m, destino: naFrente(M, [A, Bk]).add(offB), palavra: tP, desde: t0 + 0.05, dono, recebe: Bk, alt: altRolo }; }
    _rolo156 = { dono }; _borda5.push(['o rolo', [ROLO156.m]]);
    _grupo = { nome: 'entrega', ks: [A, Bk], n: 2, cabecas: true }; };
  // andar de A para B entre t0 e t1 (x na tela registrado para a PARTIDA: regra 38)
  const andaX = (X, T) => lerp(X[0], X[1], clamp((t - T[0]) / (T[1] - T[0])));
  const anda = (T, f = 7) => t > T[0] && t < T[1] ? passo(t, f) : {};
  const al2 = Q => [(Q[0][0] + Q[1][0]) / 2, 1.05, Q[0][1]];
  const al3 = Q => [Q[1][0], 1.0, Q[1][1]];
  // ——— [156] ajudantes próprios ———
  const LE156 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };   // a palma ESQUERDA para cima, para o lado (o espelho do ACOLHE_D; a do fiel no T06 de 154)
  // a luz de Deus no S21: a LUZ QUE ENTRA PELA BORDA DIREITA (a de 143/147/154: Deus só como luz, nunca disco, sol ou auréola; atrás do cartão, 0,9 m como a de Jesus no caminho
  //   de 147) no ANCIÃO; os dois se viram para ela. (O feixe de 154 foi tentado: num plano a dois, a amostra de fundo da borda do feixe caía no outro cartão e acusava
  //   "borda marrom"; o feixe mais estreito não dava os 40 de contraste — a luz da borda é a aprovada para um no plano a dois)
  const luzJ156 = kl => { if (kl > 0.01) { luzOmbro156('jesus', kl, LUZ_LADO, LUZ_ATR_J); semChao(); } if (kl >= 0.999) _luzMente = { ks: ['jesus'] }; };   // [r1fix2] a luz de Jesus BAIXA (luzOmbro156)
  const luzD = a => { const kl = ease(t, a, a + 0.9); if (kl > 0.01) { luzLado('povo1', kl, 1, LUZ_ATR_J); semChao(); } if (kl >= 0.999) _luzMente = { ks: ['povo1'] }; return kl; };
  // [r1fix] os ÍDOLOS (S21) num trecho SÓ, do 1º ao último quadro do plano (nenhum ramo de código que troca no meio: o salto de 58,45 vinha da troca idolos() → else):
  //   a mão ESQUERDA segura o ídolo, se afasta (reta, o cotovelo do mesmo lado: regras 5/48) e SOLTA em IDL_TR; o ídolo cai e tomba (quedaIdolo); a mão volta;
  //   em "viram" a cabeça vai dos ídolos caídos (à esquerda, o rosto baixo) para a luz (à direita, o rosto erguido); os dois ANDAM para a direita (ANDA21);
  //   em "vivo" a palma DIREITA se abre para a luz (PALMA21, do lado da luz: nunca passa pelos ídolos); sorriem em "verdadeiro"
  //   [r1fix2] a virada: de 57,40 os dois OLHAM para os ídolos que caíram (as pupilas à esquerda, o rosto baixo); em "viram" (58,45–58,85) a cabeça vai para a DIREITA
  //   (as pupilas, o rosto deslocado e erguido: regra 131) e eles ANDAM para a luz em velocidade constante, de costas para os ídolos
  const idolos21 = () => { const kb = ease(t, 57.35, 57.65), kv = ease(t, 58.45, 58.85), kp = ease(t, 59.55, 60.0);
    IDL_DONO.forEach(([k, sd], i) => { poe(k, ...IDP0[k]); const [u, v] = uvVis(k, maoIdolo(i)), fin = { ...SOLTO_O, ...ikBaixo(sd, u, v) };
      const A = t < IDL_TR ? reta(SOLTO_O, fin, ease(t, IDL_T[0], IDL_T[1])) : reta(fin, SOLTO_O, ease(t, IDL_TR + 0.1, IDL_TR + 0.55)), B = vai(k === 'pobre' ? PALMA_P21 : ACOLHE_D, kp);
      const fa = andou21(t, IDP1[k][0] - IDP0[k][0]), x = lerp(IDP0[k][0], IDP1[k][0], fa), z = IDP0[k][1], anda = t > ANDA21[0] && t < ANDA21[1] ? passo(fa * (ANDA21[1] - ANDA21[0]), ANDA21_F) : {};   // [r2] a fase do passo segue o CAMINHO andado (a cadência acompanha a velocidade: o pé não desliza)
      const look = t < 58.45 ? lerp(-0.3, -0.6, kb) : lerp(-0.6, 0.7, kv);
      P_(k, x, z, { e: t < 60.15 ? 'serenoN' : 'alegre', look, queixo: 0.15 * kb * (1 - kv), ergue: 0.2 * kv, nega: -4 * kb * (1 - kv) + 10 * kv, ...SOLTO_O, armL: A.armL, bendL: A.bendL, armR: B.armR, bendR: B.bendR, ...anda, segura: t < IDL_TR, concha: kp > 0.9 ? 'd' : null });
      const I = IDOLOS[i]; if (t < IDL_TR) { const Hm = maoW(k, sd); ancora(I, ...IDL_GRIP, naFrente(Hm, [k]), L); segura('ídolo', k, sd, ptAdereco(I, ...IDL_GRIP), COR_IDOLO); }
      else quedaIdolo(i, t, L); });
    _idolos156 = { solto: t >= IDL_TR }; _borda5.push(['os ídolos', IDOLOS.map(A => A.m)]); };
  const rodaPorTodos = () => { for (const k of FIL_KS) poe(k, ...FIL[k]); };
  if (t < 3.10) {
    // ——— S01 · "paulo tá ali na dele, escrevendo pros tessalonicenses,": a sala de Paulo (a de 143/147/154, SEM a janela de grades: aqui ele não está preso); PAULO ESCREVE
    //      na folha EM BRANCO (a mão em traços curtos, nenhuma letra) ———
    _cena = 'S01 escreve'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa();
    { const a17 = [PQ[0] + 0.05, 1.35, PQ[1]]; const Y = 8, Dd = 5.5, E = 12; camMove(t, 0, 3.10, cAng(a17, Y, Dd, E), cAng(a17, Y + 3, Dd - 0.3, E - 3), a17, a17, 40); }
    P_('paulo', ...PQ, { e: 'serenoN', look: 0.45, queixo: 0.3, ...escrevePose(t, 8) });
    penaNaMao(); pena5();
  } else if (t < 5.10) {
    // ——— S02 · "lembrando como tudo começa": PAULO de perto; LEVA a pena ao tinteiro (a mão de 154 T18), ERGUE o rosto e olha para o lado, LEMBRANDO; sorri em "começa" (4,58) ———
    _cena = 'S02 lembrando'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa();
    { const a6 = [PQ[0] + 0.28, 1.25, PQ[1]]; camMove(t, 3.10, 5.10, pos(a6, 14, 4.9, -0.05), pos(a6, 11, 4.7, -0.05), a6, a6, 36); }
    const kt = ease(t, 3.20, 3.52), kb = ease(t, 3.60, 3.98), ku = ease(t, 3.55, 4.0), E = escrevePose(t, 8);
    const [ut, vt] = noDesenho('paulo', TINT_PEGA, 0, 0), TINTA = { ...SOLTO_O, ...ikBaixo(1, ut, vt) };
    P_('paulo', ...PQ, { e: t < 4.45 ? 'serenoN' : 'alegre', look: lerp(0.45, -0.3, ku), queixo: 0.3 * (1 - ku), ergue: 0.12 * ku, ...(kb > 0 ? reta(TINTA, SOLTO_O, kb) : kt > 0 ? reta(E, TINTA, kt) : E) });
    if (t < 3.55) penaNaMao(); else penaPousada();
    pena5();
  } else if (t < 6.80) {
    // ——— S03 · "quando ele chega com a mensagem": a ESTRADA da tarde (a de 128/154), câmera FIXA; PAULO CHEGA andando da esquerda para a direita (≥ 1/3 da largura) e PARA
    //      antes de "mensagem" (6,39) ———
    _cena = 'S03 chega'; _foco = ['paulo']; _alt = 0.25; _fora = true;
    amb('tarde');
    camAt(pos(EST_AL, 19, 5.6, 1.0), EST_AL, 40);
    const x = andaX(CHEGA_X, CHEGA_T);
    P_('paulo', x, ZE, { e: 'alegre', look: 0.3, ...anda(CHEGA_T, 7.5) });
    _partida = { paulo: proj(x, 1.0, ZE)[0] };
  } else if (t < 10.20) {
    // ——— S04 · "e a galera tá vivendo no meio de pressão e confusão.": a COMUNIDADE de Tessalônica em arco (a de 143/154); em "pressão" (8,68) todos ficam PREOCUPADOS (de olhos
    //      abertos) e em "confusão" (9,51) a cabeça vai de um lado para o outro ———
    _cena = 'S04 pressao'; _foco = [...FIL_FOCO]; _alt = 0.25; _fora = true;
    const al = AL19;
    camMove(t, 6.80, 10.20, CAM19[1](al), CAM19[0](al), al, al, 40);
    const kc = Math.sin((t - 9.45) * 2 * Math.PI / 0.9) * ease(t, 9.45, 9.65) * (1 - ease(t, 9.95, 10.15));
    roda({ lidia: { ...SOLTO_O }, moco: { ...SOLTO_O } }, { e: t < 8.55 ? 'serenoN' : 'sad', nega: 8 * kc });
  } else if (t < 12.65) {
    // ——— S05 · "ele fala tipo: 'não foi só papo, não…'": PAULO de frente, pela esquerda (a câmera do T22 de 154), FALA firme e sereno e balança a cabeça no "não" (11,56) e no
    //      "não" do fim (12,46) ———
    _cena = 'S05 nao foi papo'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    { const a9 = [PQ[0] + 0.3, 1.2, PQ[1]]; camMove(t, 10.20, 12.65, pos(a9, -10, 5.0, 0.05), pos(a9, -7, 4.8, 0.05), a9, a9, 34); }
    P_('paulo', ...PQ, { e: t < 11.56 ? 'serenoN' : fN(11.56, 12.50), look: 0, ergue: 0.1, nega: pulsoNg(t, 11.56, 12.1) + pulsoNg(t, 12.12, 12.6) });
    if (t >= 11.56 && t < 12.50) _falam.push('paulo');
    pena5();
  } else if (t < 15.70) {
    // ——— S06 · "veio com poder, com o espírito santo": PAULO FALA, abre a palma para cima e ERGUE o rosto; a LUZ suave ENTRA PELA BORDA direita (a de 143/154: Deus só como
    //      luz, nunca disco, sol ou auréola) em "poder" (13,61) e fica plena ———
    _cena = 'S06 poder'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    camMove(t, 12.65, 15.70, pos(alP, 13, 6.0, 0.35), pos(alP, 12, 5.6, 0.32), alP, alP, 38);
    const kp = ease(t, 13.3, 13.75), kd = ease(t, 13.5, 14.4), kl = ease(t, 13.6, 14.6);
    P_('paulo', ...PQ, { e: t < 12.84 ? 'serenoN' : fN(12.84, 15.32), look: 0, ergue: 0.1 + 0.1 * ease(t, 13.55, 13.95), ...vai(FALA_E, kp), concha: kp > 0.97 ? 'e' : null });
    if (t >= 12.84 && t < 15.32) _falam.push('paulo');
    luzP(kl, kd, 1); pena5();
  } else if (t < 17.55) {
    // ——— S07 · "e uma certeza que dava pra sentir": na rua de Tessalônica, o FIEL de perto (quem ouviu); em "certeza" (15,81) ACENA FIRME que sim, e em "sentir" (16,97)
    //      o rosto se ilumina: ergue o rosto e sorri (a mão no peito ficou fora: nesta linhagem ela sempre cai na M1 ou na ASA, como em 154) ———
    _cena = 'S07 sentir'; _foco = ['fiel']; _alt = 0.40; _fora = true;
    amb('roma');
    closeA(TIM1, 15.70, 17.55, 8, 5, 4.7, 4.5, 1.1, 36, 0.3);
    P_('fiel', ...TIM1, { e: t < 16.85 ? 'serenoN' : 'alegre', look: 0, ergue: 0.14 * ease(t, 16.85, 17.25), aceno: pulsoAc(t, [15.95], 7, 0.45), ...SOLTO_O });
  } else if (t < 19.75) {
    // ——— S08 · "e ainda: 'vocês viram como a gente": PAULO de perto (a câmera do T25 de 154), sereno; acena em "ainda" (17,80) e abre a palma PARA CIMA para nós em "vocês"
    //      (18,35); a palma volta antes do corte ———
    _cena = 'S08 voces viram'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    { const a12 = [PQ[0] + 0.12, 1.25, PQ[1]], Y = 10, Dd = 5.6; camMove(t, 17.55, 19.75, pos(a12, Y, Dd, 0.05), pos(a12, Y + 3, Dd - 0.3, 0.05), a12, a12, 36); }
    const kp = ease(t, 18.1, 18.5) * (1 - ease(t, 19.2, 19.6));
    P_('paulo', ...PQ, { e: t < 18.35 ? 'serenoN' : fN(18.35, 19.55), look: 0, ergue: 0.1, aceno: pulsoAc(t, [17.85], 6, 0.35), ...vai(FALA_E, kp), concha: kp > 0.97 ? 'e' : null });
    if (t >= 18.35 && t < 19.55) _falam.push('paulo');
    pena5();
  } else if (t < 22.50) {
    // ——— S09 · "viveu aí no meio de vocês, por amor mesmo'.": na rua, PAULO REPARTE o PÃO com a VIZINHA (a partilha de 133/147): o pão troca de dono em "meio" (20,46);
    //      os dois sorriem e Paulo acena em "amor" (21,82) ———
    _cena = 'S09 viveu'; _foco = ['paulo', 'vizinha']; _alt = 0.40; _fora = true;
    amb('roma');
    { const al = al2([PAO9.paulo, PAO9.vizinha]); camMove(t, 19.75, 22.50, pos(al, 8, 5.3, 0.4), pos(al, 6, 5.15, 0.4), al, al, 36); }   // a câmera da partilha de 147 (15 humilha)
    pao('paulo', 1, 'vizinha', -1, PAO9.paulo, PAO9.vizinha, PAO9_T0, PAO9_TP, { e: t < 21.6 ? 'serenoN' : 'alegre', look: 0.35, aceno: pulsoAc(t, [21.9], 5, 0.4) }, { e: t < 20.8 ? 'serenoN' : 'alegre', look: -0.35 });
  } else if (t < 25.70) {
    // ——— S10 · "aí vem o mais doido: eles recebem essa palavra": PAULO ENTREGA o ROLO (a palavra, em branco) à mulher de véu de Tessalônica; troca de dono em "recebem"
    //      (24,32–24,88); ela sorri em "palavra" (25,19) ———
    _cena = 'S10 recebem'; _foco = ['paulo', 'povo2']; _alt = 0.40; _fora = true;
    amb('roma');
    { const al = al2([ROL10.paulo, ROL10.povo2]); al[0] += 0.15; al[1] -= 0.35; camMove(t, 22.50, 25.70, pos(al, 4, 6.3, 0.4), pos(al, 2, 6.15, 0.4), al, al, 36); }   // (o par fora do centro: Paulo em outro lugar da tela que no S09, sem JUMP CUT, regra 78)
    rolo('paulo', 1, 'povo2', -1, ROL10.paulo, ROL10.povo2, ROL_T0, ROL_TP, { e: 'alegre', look: 0.35 }, { e: t < 24.95 ? 'serenoN' : 'alegre', look: -0.35 });
  } else if (t < 28.45) {
    // ——— S11 · "em plena tribulação e mesmo assim,": a COMUNIDADE em arco, do ALTO (o 19 de 143); em "tribulação" (26,33) ficam PREOCUPADOS (de olhos abertos) e olham em volta ———
    _cena = 'S11 tribulacao'; _foco = [...FIL_FOCO]; _alt = 0.25; _fora = true;
    const al = AL19;
    camMove(t, 25.70, 28.45, CAM19[0](al), CAM19[1](al), al, al, 40);
    const kc = Math.sin((t - 26.4) * 2 * Math.PI / 0.9) * ease(t, 26.4, 26.6) * (1 - ease(t, 27.3, 27.5));
    roda({}, { e: t < 26.15 ? 'serenoN' : 'sad', nega: 7 * kc });
  } else if (t < 30.60) {
    // ——— S12 · "com uma alegria que não faz sentido,": a comunidade de PERTO (o 20 de 143); ainda preocupados no corte, SORRIEM em "alegria" (28,84) e acenam; o FIEL põe a
    //      mão no OMBRO do moço (juntos, alegres) ———
    _cena = 'S12 alegria'; _foco = [...FOCO20]; _alt = 0.25; _fora = true;
    const al = AL20;
    camMove(t, 28.45, 30.60, CAM20[0](al), CAM20[1](al), al, al, 40);
    const ko = ease(t, 29.0, 29.5), ac = pulsoAc(t, [29.1], 5, 0.4);
    rodaPorTodos();
    const JMo = { ...SOLTO_O, ...juntaDe('moco') };   // as mãos juntas do moço se soltam DENTRO da roda, antes do corte (o S13 o mostra com as mãos caídas: regra 81), para BAIXO e para fora
    //   pelos ÂNGULOS (os dois braços já colados ao corpo nas duas poses: o cotovelo não sai para fora no caminho — Q; e as mãos não sobem acima de v 640 juntas — X2)
    roda({ fiel: { ...maoOmbro('fiel', 'moco', 1, ko, 0, TOQUE_PAT, TOQUE_DU) }, moco: { ...SOLTO_O, ...angMix(JMo, SOLTO_O, ease(t, 29.85, 30.25)) } }, { e: t < 28.7 ? 'sad' : 'alegre', aceno: ac });
    _grupo = { nome: 'a alegria', ks: [...G20], n: G20.length, cabecas: true };
  } else if (t < 34.05) {
    // ——— S13 · "e paulo: 'vocês viram imitadores da gente e do senhor'.": PAULO e o MOÇO de Tessalônica lado a lado; Paulo abre a palma PARA CIMA (31,6) e o moço FAZ O MESMO
    //      logo depois, em "imitadores" (32,03) — o mesmo gesto, com a mesma mão; em "senhor" (33,65) os dois ERGUEM o rosto ———
    _cena = 'S13 imitadores'; _foco = ['paulo', 'moco']; _alt = 0.40; _fora = true;
    amb('roma');
    { const al = al2([PAR156.paulo, PAR156.moco]); camMove(t, 30.60, 34.05, pos(al, 7, 5.4, 0.4), pos(al, 5, 5.25, 0.4), al, al, 36); }
    const kd = 1 - ease(t, 33.55, 34.0), kp = ease(t, 31.45, 31.9) * kd, km = ease(t, 32.05, 32.5), ku = ease(t, 33.55, 33.95);   // a palma de Paulo volta antes do corte (o S14 o abre de mão caída: regra 81)
    P_('paulo', ...PAR156.paulo, { e: t < 31.2 ? 'serenoN' : 'alegre', look: 0.4 * (1 - ku), ergue: 0.2 * ku, ...vai(ACOLHE_D, kp), concha: kp > 0.97 ? 'd' : null });
    P_('moco', ...PAR156.moco, { e: 'alegre', look: -0.4 * (1 - ku), ergue: 0.2 * ku, ...vai(ACOLHE_D, km), concha: km > 0.97 ? 'd' : null });
  } else if (t < 36.50) {
    // ——— S14 · "e não para aí, porque ele solta que": PAULO de perto (a câmera do T26 de 154), sorrindo; acena em "aí" (34,72) e abre a palma em "solta" (35,88) ———
    _cena = 'S14 solta'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    { const a5 = [PQ[0] + 0.3, 1.2, PQ[1]]; camMove(t, 34.05, 36.50, pos(a5, 12, 4.35, 0.05), pos(a5, 12, 4.25, 0.05), a5, a5, 36); }
    const kp = ease(t, 35.55, 35.95);
    P_('paulo', ...PQ, { e: 'alegre', look: 0, ergue: 0.1, aceno: pulsoAc(t, [34.75], 5, 0.4), ...vai(FALA_E, kp), concha: kp > 0.97 ? 'e' : null });
    pena5();
  } else if (t < 41.30) {
    // ——— S15 · "eles viram referência pra macedônia e acaia, tipo exemplo vivo,": na rua, os de FORA — ONESÍFORO (da Macedônia) e o homem da ACAIA — OLHAM para o FIEL de
    //      Tessalônica e acenam que sim (em "macedônia" 38,38 e em "acaia" 39,11); o fiel sorri e acena em "exemplo vivo" (40,26); na mão esquerda, o rolo da mensagem ———
    _cena = 'S15 referencia'; _foco = ['onesi', 'sozinho', 'fiel']; _alt = 0.25; _fora = true;
    amb('roma');
    { const al = al3([TRIO15.onesi, TRIO15.sozinho]); camMove(t, 36.50, 41.30, pos(al, -4, 6.6, 0.45), pos(al, -2, 6.45, 0.45), al, al, 40); }
    P_('onesi', ...TRIO15.onesi, { e: t < 38.3 ? 'serenoN' : 'alegre', look: 0.45, aceno: pulsoAc(t, [38.45], 5, 0.4) });
    rolo('fiel', -1, 'sozinho', 1, TRIO15.fiel, TRIO15.sozinho, 99, 100, { e: t < 40.2 ? 'serenoN' : 'alegre', look: -0.35, aceno: pulsoAc(t, [40.35], 5, 0.4) }, { e: t < 39.05 ? 'serenoN' : 'alegre', look: 0.4, aceno: pulsoAc(t, [39.2], 5, 0.4) });
    _grupo = { nome: 'eles', ks: ['onesi', 'sozinho', 'fiel'], n: 3, cabecas: true };
  } else if (t < 45.40) {
    // ——— S16 · "e a mensagem começa a ressoar pra todo canto.": o FIEL PASSA o ROLO (a mensagem) ao homem da Acaia — troca de dono em "ressoar" (43,39); os dois de fora acenam
    //      em "todo canto" (44,14) ———
    _cena = 'S16 ressoar'; _foco = ['onesi', 'sozinho', 'fiel']; _alt = 0.25; _fora = true;
    amb('roma');
    { const al = al3([TRIO15.onesi, TRIO15.sozinho]); camMove(t, 41.30, 45.40, pos(al, -3, 8.0, 0.45), pos(al, -2, 7.85, 0.45), al, al, 40); }
    P_('onesi', ...TRIO15.onesi, { e: 'alegre', look: 0.45, aceno: pulsoAc(t, [44.3], 5, 0.4) });
    rolo('fiel', -1, 'sozinho', 1, TRIO15.fiel, TRIO15.sozinho, ROL16_T0, ROL16_TP, { e: 'alegre', look: -0.35 }, { e: 'alegre', look: 0.4, aceno: pulsoAc(t, [44.3], 5, 0.4) });
    _grupo = { nome: 'todo canto', ks: ['onesi', 'sozinho', 'fiel'], n: 3, cabecas: true };
  } else if (t < 48.80) {
    // ——— S17 · "paulo fica tipo: 'sério, nem preciso ficar contando…'": PAULO de perto, SORRINDO; balança a cabeça em "nem preciso" (47,16) e abre a palma ———
    _cena = 'S17 nem preciso'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    { const a9 = [PQ[0] + 0.3, 1.2, PQ[1]]; camMove(t, 45.40, 48.80, pos(a9, -10, 5.0, 0.05), pos(a9, -7, 4.8, 0.05), a9, a9, 34); }
    const kp = ease(t, 47.75, 48.2);
    P_('paulo', ...PQ, { e: t < 46.5 ? 'serenoN' : fA(46.5, 48.69), look: 0, ergue: 0.1, nega: pulsoNg(t, 47.16, 47.7), ...vai(FALA_E, kp), concha: kp > 0.97 ? 'e' : null });
    if (t >= 46.5 && t < 48.69) _falam.push('paulo');
    pena5();
  } else if (t < 51.80) {
    // ——— S18 · "o povo de outras regiões já chega falando": a ESTRADA da tarde, câmera FIXA; ONESÍFORO e o homem da ACAIA CHEGAM andando (da esquerda, ≥ 1/3 da largura) e
    //      PARAM em "chega" (50,60); Onesíforo fala em "falando" (51,0) ———
    _cena = 'S18 chega falando'; _foco = ['onesi', 'sozinho']; _alt = 0.25; _fora = true;
    amb('tarde');
    { const al = [EST_AL[0] - 0.2, 1.0, ZE]; camAt(pos(al, 8, 6.8, 0.9), al, 40); }
    const xo = andaX(VEM_X.onesi, VEM_T), xs = andaX(VEM_X.sozinho, VEM_T);
    P_('onesi', xo, ZE, { e: t < 51.0 ? 'serenoN' : fA(51.0, 51.54), look: 0.3, ...anda(VEM_T, 7) });
    P_('sozinho', xs, ZE, { e: 'alegre', look: 0.3, ...anda(VEM_T, 7) });
    if (t >= 51.0 && t < 51.54) _falam.push('onesi');
    _partida = { onesi: proj(xo, 1.0, ZE)[0], sozinho: proj(xs, 1.0, ZE)[0] };
    _grupo = { nome: 'o povo de outras regiões', ks: ['onesi', 'sozinho'], n: 2, cabecas: true };
  } else if (t < 55.20) {
    // ——— S19 · "'a entrada de vocês foi assim, vocês acolheram assim'": a rua de Tessalônica, câmera FIXA; PAULO ENTRA pela esquerda em "entrada" (51,91) e PARA junto de
    //      LÍDIA; ela o ACOLHE com a mão no OMBRO dele (a de 143/154) em "acolheram" (54,07) e os dois sorriem ———
    _cena = 'S19 acolheram'; _foco = ['paulo', 'lidia']; _alt = 0.25; _fora = true;
    amb('roma');
    { const al = [(ACO19.lidia[0] + ENTRA_X[0]) / 2 + 0.05, 1.3, 0.55]; camAt(cAng(al, 16, 7.4, 18), al, 40); }
    const x = andaX(ENTRA_X, ENTRA_T), ko = ease(t, 53.85, 54.35);
    P_('paulo', x, ACO19.paulo[1], { e: t < 53.1 ? 'serenoN' : 'alegre', look: 0.35, ...anda(ENTRA_T, 7) });
    P_('lidia', ...ACO19.lidia, { e: 'alegre', look: -0.35, ...maoOmbro('lidia', 'paulo', -1, ko, 0, TOQUE_PAT, TOQUE_DU) });
    _partida = { paulo: proj(x, 1.0, ACO19.paulo[1])[0] };
  } else if (t < 56.80) {
    // ——— S20 · "e todo mundo comenta como": os de FORA e a VIZINHA conversam animados: falam sorrindo, a palma para cima ———
    _cena = 'S20 comenta'; _foco = ['onesi', 'sozinho', 'vizinha']; _alt = 0.25; _fora = true;
    amb('roma');
    { const al = al3([TRIO20.onesi, TRIO20.sozinho]); camMove(t, 55.20, 56.80, pos(al, -2, 6.6, 0.45), pos(al, 0, 6.45, 0.45), al, al, 40); }
    const kp = ease(t, 55.45, 55.9);
    P_('onesi', ...TRIO20.onesi, { e: 'alegre', look: 0.45, aceno: pulsoAc(t, [56.1], 5, 0.4) });
    P_('sozinho', ...TRIO20.sozinho, { e: t < 55.49 ? 'alegre' : fA(55.49, 56.52), look: 0.4, ...vai(ACOLHE_D, kp), concha: kp > 0.9 ? 'd' : null });
    P_('vizinha', ...TRIO20.vizinha, { e: t < 56.05 ? 'alegre' : fA(56.05, 56.80), look: -0.35 });
    if (t >= 55.49 && t < 56.52) _falam.push('sozinho');
    if (t >= 56.05) _falam.push('vizinha');
    _grupo = { nome: 'todo mundo', ks: ['onesi', 'sozinho', 'vizinha'], n: 3, cabecas: true };
  } else if (t < 61.05) {
    // ——— S21 · "eles largam os ídolos e se viram pro deus vivo e verdadeiro.": no CAMINHO ao entardecer, UM plano só. [r1fix] O ANCIÃO (à direita) e o homem de ocre
    //      (à esquerda, um pouco à frente) seguram cada um um ÍDOLO (a estatueta dourada, nada assustador) na mão esquerda; em "largam" (57,12) DEIXAM CAIR: os ídolos caem no
    //      chão à ESQUERDA e tombam de lado; a câmera abre e sobe; em "viram" (58,56) os dois viram o rosto dos ídolos para a DIREITA e ANDAM para lá, dando as costas aos
    //      ídolos caídos; em "deus" (59,22) a LUZ entra pela borda DIREITA sobre o ancião (a de 143/147/154: Deus só como luz), do lado OPOSTO aos ídolos; em "vivo"
    //      (59,56) os dois abrem a palma direita para a luz e sorriem em "verdadeiro" ———
    _cena = 'S21 largam e se viram'; _foco = ['pobre', 'povo1']; _alt = 0.30; _fora = true;
    caminho('crepus', 'noiteM', 0.45);   // (um pouco mais escuro que o 0,35 de 154, a mesma família azul: a luz da borda com ≥ 40 sobre o fundo, regras 42/91)
    { const [a0, a1] = AL21, [c0, c1, c2, c3] = CAM21;
      if (t < 58.4) camMove(t, 56.80, 58.4, cAng(a0, ...c0), cAng(a0, ...c1), a0, a0, FOV21);
      else if (t < 59.62) camMove(t, 58.4, 59.62, cAng(a0, ...c1), cAng(a1, ...c2), a0, a1, FOV21);   // (chega com a caminhada: ninguém na borda no fim do passo)
      else camMove(t, 59.62, 61.05, cAng(a1, ...c2), cAng(a1, ...c3), a1, a1, FOV21); }
    idolos21(); if (t < 58.4) { _obj = ['o ídolo', altIdolos]; _objMin = 0.10; }
    luzD(L1_T0);
    _grupo = { nome: 'eles', ks: ['pobre', 'povo1'], n: 2, cabecas: true };
  } else if (t < 62.40) {
    // ——— S23 · "e ele fecha dizendo que": a sala de Paulo; PAULO ESCREVE o fim da carta (a pena de novo na mão) ———
    _cena = 'S23 fecha'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa();
    { const a17 = [PQ[0] + 0.05, 1.35, PQ[1]]; const Y = 8, Dd = 5.5, E = 12; camMove(t, 61.05, 62.40, cAng(a17, Y + 3, Dd - 0.3, E - 3), cAng(a17, Y + 4, Dd - 0.4, E - 4), a17, a17, 40); }
    P_('paulo', ...PQ, { e: 'serenoN', look: 0.45, queixo: 0.3, ...escrevePose(t, 8) });
    penaNaMao(); pena5();
  } else if (t < 64.95) {
    // ——— S24 · "agora eles tão esperando do céu": a comunidade em arco; em "esperando" (63,72) todos ERGUEM o rosto para o alto (as pupilas no centro: regra 71), serenos, e sorriem ———
    _cena = 'S24 esperando'; _foco = [...FIL_FOCO]; _alt = 0.25; _fora = true;
    const al = AL19;
    camMove(t, 62.40, 64.95, CAM19[0](al), CAM19[1](al), al, al, 40);
    const ku = ease(t, 63.5, 63.95);
    roda({}, { e: t < 64.0 ? 'serenoN' : 'alegre', ergue: 0.25 * ku });
  } else if (t < 66.40) {
    // ——— S25 · "o filho de deus — jesus,": JESUS de perto no caminho ao entardecer (o de 147), sereno, olhando para nós; depois de "jesus" a noite cai devagar (o crepúsculo vira
    //      a noite azul: a mesma família, regra 23 — o 16 de 147) e ele BAIXA o rosto ———
    _cena = 'S25 jesus'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    caminho('crepus', 'noiteM', 0.6 * ease(t, 65.4, 66.4));
    closeA(JX, 64.95, 66.40, 10, 7, 4.6, 4.4, 1.3, 34, 1.7);
    P_('jesus', ...JX, { e: 'serenoN', look: 0, queixo: 0.22 * ease(t, 65.95, 66.35) });
  } else if (t < 68.35) {
    // ——— S26 · "que deus ressuscita dos mortos": JESUS no caminho escuro, o rosto baixo; em "deus" (66,66) a LUZ entra pela borda (a de 147: Deus só como luz) e o céu clareia;
    //      em "ressuscita" (67,11) ele ERGUE o rosto e sorri em "mortos" (67,90) ———
    _cena = 'S26 ressuscita'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    caminho('crepus', 'noiteM', 0.6 * (1 - ease(t, 66.7, 68.1)));
    { const a17 = [JX[0] + CAM26.dx, 1.05, JX[1]]; camMove(t, 66.40, 68.35, cAng(a17, -10, CAM26.d0, 16), cAng(a17, -8, CAM26.d1, 14), a17, a17, 36); }   // [r2] mais perto e com Jesus à ESQUERDA (o lado da luz): a luz alongada alcança o rosto dele
    const kl = ease(t, 66.66, 67.6), ku = ease(t, 67.1, 67.55);
    P_('jesus', ...JX, { e: t < 67.75 ? 'serenoN' : 'alegre', look: 0, queixo: 0.22 * (1 - ku), ergue: 0.22 * ku });
    luzJ156(kl); _jesusLuz156 = kl;
  } else if (t < 70.85) {
    // ——— S27 · "e que é ele quem livra do que tá pra vir.": JESUS e o FIEL no caminho; o fiel olha PREOCUPADO para longe ("o que tá pra vir"); em "livra" (69,32) Jesus põe a mão
    //      no OMBRO dele (a de 143/154) e o fiel se acalma e sorri ———
    _cena = 'S27 livra'; _foco = ['jesus', 'fiel']; _alt = 0.40; _fora = true;
    caminho('crepus');
    { const al = [JP156.jesus[0] + 0.43, 1.1, ZE]; camMove(t, 68.35, 70.85, cAng(al, -16, 5.7, 20), cAng(al, -14, 5.55, 20), al, al, 36); }   // do ALTO (o chão atrás das cabeças) e pela esquerda: o espelho da câmera do toque da família de 154 (T03)
    const ko = ease(t, 69.0, 69.5);
    P_('fiel', ...JP156.fiel, { e: t < 69.6 ? 'sad' : 'alegre', look: lerp(0.45, -0.4, ease(t, 69.35, 69.8)) });
    P_('jesus', ...JP156.jesus, { e: 'alegre', look: 0.4 * ease(t, 68.4, 68.85), ergue: 0.22 * (1 - ease(t, 68.45, 68.9)), ...maoOmbro('jesus', 'fiel', 1, ko, 0, TOQUE_PAT, TOQUE_DU) });
    luzJ156(1 - ease(t, 69.9, 70.8));   // a luz de Jesus continua (o S26 acaba com ela plena: só ele dentro dela, regra 80) e se recolhe devagar depois do toque (o corte para a estrada da tarde sem salto de brilho, regra 15)
  } else if (t < 74.55) {
    // ——— S28 · "no fim, a fé deles vira um eco que atravessa lugares,": a ESTRADA da tarde, câmera FIXA; os dois de FORA voltam para as terras deles: ATRAVESSAM a estrada (para a
    //      esquerda, ≥ 1/3 da largura) em "atravessa" (73,02), sorrindo ———
    _cena = 'S28 atravessa'; _foco = ['onesi', 'sozinho']; _alt = 0.25; _fora = true;
    amb('tarde');
    { const al = [EST_AL[0] - 0.2, 1.0, ZE]; camAt(pos(al, -8, 7.3, 0.9), al, 40); }
    const xo = andaX(VAI_X.onesi, VAI_T), xs = andaX(VAI_X.sozinho, VAI_T);
    P_('onesi', xo, ZE, { e: 'alegre', look: -0.3, ...anda(VAI_T, 7) });
    P_('sozinho', xs, ZE, { e: 'alegre', look: -0.3, ...anda(VAI_T, 7) });
    _partida = { onesi: proj(xo, 1.0, ZE)[0], sozinho: proj(xs, 1.0, ZE)[0] };
    _grupo = { nome: 'eles', ks: ['onesi', 'sozinho'], n: 2, cabecas: true };
  } else if (t < 77.95) {
    // ——— S29 · "e fica aquela sensação de que quando algo pega de verdade,": a comunidade inteira do ALTO, todos sorrindo; acenam juntos em "pega" (76,98) ———
    _cena = 'S29 pega'; _foco = [...FIL_FOCO]; _alt = 0.25; _fora = true;
    const al = AL19;
    camMove(t, 74.55, 77.95, CAM19[1](al), CAM19[0](al), al, al, 40);
    roda({}, { e: 'alegre', aceno: pulsoAc(t, [77.05], 5, 0.4) });
  } else {
    // ——— S30 · "ninguém consegue abafar.": a comunidade de PERTO (o 20 de 143); o FIEL põe a mão no OMBRO do moço (juntos, firmes) e todos acenam em "abafar" (79,08) ———
    _cena = 'S30 abafar'; _foco = [...FOCO20]; _alt = 0.25; _fora = true;
    const al = AL20;
    camMove(t, 77.95, DUR, CAM20[0](al), CAM20[1](al), al, al, 40);
    const ko = ease(t, 78.3, 78.8);
    rodaPorTodos();
    roda({ fiel: { ...maoOmbro('fiel', 'moco', 1, ko, 0, TOQUE_PAT, TOQUE_DU) } }, { e: 'alegre', aceno: pulsoAc(t, [79.2], 5, 0.4) });
    _grupo = { nome: 'ninguém', ks: [...G20], n: G20.length, cabecas: true };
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
  auditoria099(res, vis); auditoria108(res, vis); auditoria118(res, vis); auditoria123(res, vis); auditoria128(res, vis); auditoria133(res, vis); auditoria138(res, vis); auditoria143(res, vis); auditoria147(res, vis); auditoria156(res, vis);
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
    if ((po.aj || 0) >= 0.01) res.caixas.push(`${k} AJOELHADO fora de hora (na 147 nenhum CARTÃO ajoelha: os de joelhos — Jesus no lava-pés e Lídia e a vizinha em "todo joelho" — são os INSERTS desenhados de perfil, regras 127/196)`);   // [147 · r1] SEM exceção (o limite agora é ≥ 0,01: o caso no limite exato falha)   // [118] a exceção do fiel nos planos 12/16 da 108 saiu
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
// ═════════ [138] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE: regra 140) ═════════
//   C1 o CÉU do pôr do sol é DOURADO medido no PIXEL (nunca vermelho-escuro, nunca cinza: pedido do roteiro + regras 23/33);
//   S1 o homem SOZINHO lê "à parte" (o vão na tela até a galera é bem maior que o vão dentro dela);
//   E1 a CRIANÇA tem sempre a MESMA escala (0,72: a régua da regra 157);
//   V1 o ANCIÃO do "se morre" está sempre de OLHOS ABERTOS (olho fechado/piscada ao pôr do sol lê "morto": público infantil, nada de morte encenada)
const CEU_LUM_MIN = 110, CEU_GR_MIN = 0.55, CEU_RB_MIN = 25, APARTE_RAZAO = 1.6, CRIANCA_ESC = 0.72, CRIANCA_TOL = 0.005;
let _ceuOuro = false, _aParte = null, _anciao = null;
function auditoria138(res, vis) {
  // (C1) nos planos do fim de tarde dourado (_ceuOuro), a faixa de CIMA do quadro (a 1% e a 4% da altura, 9 pontos em cada) é céu dourado: lum ≥ 110, G ≥ 0,55 R
  //   (vermelho-escuro tem G baixo) e R − B ≥ 25 (cinza tem R ≈ B) — a média de cada linha, medida no quadro como foi desenhado
  if (_ceuOuro && !_semBrilho) { const c = ceu138(); res.ceu138 = c;
    for (const [nome, [r, g, b]] of c) { const l = 0.299 * r + 0.587 * g + 0.114 * b;
      if (l < CEU_LUM_MIN || g < CEU_GR_MIN * r || r - b < CEU_RB_MIN) { res.caixas.push(`CÉU do pôr do sol não é dourado na ${nome}: rgb(${r.toFixed(0)},${g.toFixed(0)},${b.toFixed(0)}) lum ${l.toFixed(0)} (mín. ${CEU_LUM_MIN}; G/R ${(g / r).toFixed(2)} ≥ ${CEU_GR_MIN}; R−B ${(r - b).toFixed(0)} ≥ ${CEU_RB_MIN}): escuro/vermelho/cinza`); break; } } }
  // (S1) "à parte" (02): o vão na TELA entre a cabeça do homem sozinho e a cabeça mais perto da galera ≥ 1,6 × o maior vão entre as cabeças da própria galera
  if (_aParte) { const cx = k => SPx(rostoCartao(k))[0], xs = _aParte.grupo.map(cx).sort((a, b) => a - b), xk = cx(_aParte.k);
    let dentro = 0; for (let i = 1; i < xs.length; i++) dentro = Math.max(dentro, xs[i] - xs[i - 1]); const fora = Math.min(...xs.map(x => Math.abs(x - xk))), raz = fora / dentro; res.aParte = +raz.toFixed(3);
    if (raz < APARTE_RAZAO) res.caixas.push(`SOZINHO não lê à parte: o vão até a galera é ${raz.toFixed(2)}× o vão dentro dela (< ${APARTE_RAZAO})`); }
  // (E1) a criança, quando aparece, tem a escala 0,72 (±0,005): a mesma régua em todo plano
  if (cards.crianca.m.visible) { const s = cards.crianca.m.scale.x; if (Math.abs(s - CRIANCA_ESC) > CRIANCA_TOL) res.caixas.push(`CRIANÇA com escala ${s.toFixed(4)} (≠ ${CRIANCA_ESC} ± ${CRIANCA_TOL}: muda de tamanho entre planos, regra 157)`); }
  // (V1) o ancião nos planos do "se morre / na morte" (_anciao): olhos abertos no DESENHO (nem expressão de olho fechado, nem piscada) em todo quadro
  if (_anciao) for (const k of _anciao) { const po = _pose[k]; if (!po || !cards[k].m.visible) continue;
    if (OLHO_D(po.e) === 'fechado' || po.blink) res.caixas.push(`ANCIÃO ${k} de OLHOS FECHADOS ('${po.e}'${po.blink ? ', piscando' : ''}): ao pôr do sol lê "morto" (nada de morte encenada)`); }
}
// C1: as duas linhas do alto do quadro (1% e 4% da altura), 9 pontos (média 6×6) de 10% a 90% da largura; a média de cada linha
function ceu138() { R.render(scene, cam); const gl = R.getContext(), n = 6, bb = new Uint8Array(4 * n * n), out = [];
  for (const [nome, fy] of [['linha de 1%', 0.01], ['linha de 4%', 0.04]]) { let r = 0, g = 0, b = 0, c = 0;
    for (let i = 1; i <= 9; i++) { gl.readPixels(Math.round(W * i / 10) - n / 2, Math.round(H * (1 - fy)) - n / 2, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); for (let j = 0; j < bb.length; j += 4) { r += bb[j]; g += bb[j + 1]; b += bb[j + 2]; c++; } }
    out.push([nome, [r / c, g / c, b / c]]); }
  return out; }
// ═════════ [143] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE: regra 140) — nada da AUDIT herdada foi tirado nem afrouxado ═════════
//   E1b a 2ª CRIANÇA também com a escala 0,72 (a régua E1 de 138 só olhava 'crianca');
//   T1b TODA mão no ombro do quadro medida no ombro DESENHADO do outro (a T1 herdada mede só o último _ombro: com dois pares, o 1º passava sem conta) — ≤ 3% e o cotovelo
//       abaixo do ombro, a MESMA conta da T1;
//   A1 a comunidade de Filipos em ARCO, não em FILA DE FOTO: os pés de quem está no meio ficam na tela ≥ 3% da altura ACIMA da reta dos pés das duas pontas;
//   L2 a LEITURA: no plano da carta (_carta143), quem lê tem a carta (p.carta) e as mãos ABERTAS (≥ 100 px no desenho: a carta aberta, não o rolo fechado);
//   O1 nenhum rosto de PÁLPEBRA A MEIO ou de olhos fechados fora da piscada ('calmo', 'semi', 'tired', 'abatido', 'sereno', 'serenoSorri'…: lição "calmo lê presunçoso/sonolento");
//   H1 nenhuma CABEÇA TOMBADA (|cabeca| ≥ 3: lição "cabeça tombada de lado")
//   [revisão 1] T1c a mão no ombro com o ANTEBRAÇO a ≥ 25° da horizontal (a barra horizontal lia empurrar/apontar); B3 BRAÇO DOBRADO NO ALTO: o cotovelo acima de v 470 com a
//       mão a ≤ 0,8 do comprimento do braço (192 px) do ombro = ERRO (a regra pedida pelo revisor); W12b a ASA: a mão no peito ALTO (v 440–490, acima da janela da W12) com o
//       cotovelo para fora (≥ 45 px além da mão e ≥ 40 além do ombro) por mais de 6 quadros = ERRO (o "braço em T / suspensório" da leitura do 1º render); L3 a luz NÃO é
//       auréola: a borda do quadro do lado da luz é pelo menos tão clara quanto o ponto mais claro junto à cabeça (a luz ENTRA pela borda; o mais claro não é o contorno)
//   [revisão 2] M1 MÃO SOZINHA NA BARRIGA: uma mão DENTRO da linha do próprio ombro (cruzando para a frente do corpo), entre 2/3 do caminho do cinto ao queixo (v 490) e o
//       quadril (v 700, abaixo do cinto: a v 643 do fiel da rodada 2 escapava da W12, que para no cinto), com o COTOVELO PARA FORA (≥ 45 px além da mão), e a OUTRA mão
//       NÃO está também na frente do corpo na mesma altura (≤ 60 px: as mãos juntas ou a carta segura com as duas) = ERRO em QUALQUER quadro (sem tolerância de quadros)
const M1_V = [490, 700], M1_COT = 45, M1_PAR = 60,   // [revisão 2] a M1
  ARCO_MIN = 0.06,   // [revisão 1, ponto 2] a flecha que LÊ arco (3% lia fila no render)
  BARRA_MIN = 25, BRACO_ALTO_V = 470, BRACO_ALTO_K = 0.8, ASA_V = [440, 490], ASA_QUADROS = 6, CARTA_ABERTA = 100, OLHO_MEIO = ['calmo', 'semi', 'tired', 'abatido', 'fechado', 'reverente', 'happy', 'ri'], CABECA_MAX = 3;
function auditoria143(res, vis) {
  const vk = vis.map(([k]) => k);
  // (E1b) a 2ª criança, quando aparece, tem a escala 0,72 (±0,005): a mesma régua da E1
  if (cards.crianca2.m.visible) { const s = cards.crianca2.m.scale.x; if (Math.abs(s - CRIANCA_ESC) > CRIANCA_TOL) res.caixas.push(`CRIANÇA 2 com escala ${s.toFixed(4)} (≠ ${CRIANCA_ESC} ± ${CRIANCA_TOL}: muda de tamanho entre planos, regra 157)`); }
  // (T1b) cada mão no ombro (_ombros143), a mesma conta da T1: a mão DESENHADA a ≤ 3% da largura do ombro desenhado mais perto do outro; o cotovelo abaixo do ombro
  for (const o of _ombros143) { if (!cards[o.quem].m.visible || !_pose[o.quem]) continue; const b = bracoPos(_pose[o.quem].arms, o.sd), Hm = poseCartao(o.quem, ...b.mao), a = proj(Hm.x, Hm.y, Hm.z);
    const d = Math.min(...OMBRO_DES.map(([u, v]) => { const Q = poseCartao(o.outro, u, v), q = proj(Q.x, Q.y, Q.z); return Math.hypot(a[0] - q[0], (a[1] - q[1]) * H / W) / 2; }));
    if (d > 0.03) res.caixas.push(`MÃO NO OMBRO de ${o.quem} longe do ombro de ${o.outro} (${(d * 100).toFixed(1)}% da largura > 3%)`);
    if (b.cot[1] < b.sh[1]) res.caixas.push(`MÃO NO OMBRO de ${o.quem} com o cotovelo acima do ombro`); }
  // (A1) o ARCO: os pés (a base do cartão) de quem está no MEIO (na tela) ficam ≥ 3% da altura ACIMA da reta que liga os pés das duas pontas (a flecha do arco; em fila ela é ~0)
  //   [revisão 2] "na tela": só quem está INTEIRO no quadro (os mesmos cantos da GRUPO); quem ficou FORA do quadro num plano mais fechado não tem pé na tela (a projeção dele
  //   fora da tela dava flechas sem sentido); com menos de 3 na tela não há arco a medir. No plano com todos (19) nada muda
  const naTela = k => [80, 520].every(u => [150, 960].every(v => { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); return q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1; }));
  if (_filipos) { const pe = k => SPx(cards[k].m.position), ad = FIL_KS.filter(k => cards[k].m.visible && naTela(k)).map(k => [k, pe(k)]).sort((a, b) => a[1][0] - b[1][0]);
    if (ad.length >= 3) { const [A0, A1] = [ad[0][1], ad[ad.length - 1][1]], reta = x => A0[1] + (A1[1] - A0[1]) * (x - A0[0]) / (A1[0] - A0[0]);
      const dv = Math.min(...ad.slice(1, -1).map(([, q]) => (reta(q[0]) - q[1]) / H)); res.arco = +dv.toFixed(4);
      if (dv < ARCO_MIN) res.caixas.push(`FILA DE FOTO: o meio da comunidade só ${(dv * 100).toFixed(1)}% da altura acima da reta das pontas (< ${ARCO_MIN * 100}%: não lê em arco)`); } }
  // (L2) a leitura: quem lê tem a carta e as mãos abertas (a carta aberta)
  if (_carta143) { const po = _pose[_carta143];
    if (!po || !cards[_carta143].m.visible) res.caixas.push(`LEITURA: ${_carta143} fora do quadro`);
    else { const b = [-1, 1].map(sd => bracoPos(po.arms, sd).mao), d = Math.abs(b[1][0] - b[0][0]);
      if (!po.carta) res.caixas.push(`LEITURA: ${_carta143} sem a carta na mão`); else if (d < CARTA_ABERTA) res.caixas.push(`LEITURA: a CARTA de ${_carta143} fechada (as mãos a ${d.toFixed(0)} px < ${CARTA_ABERTA}: lê rolo, não leitura)`); } }
  // (T1c) a mão no ombro: o antebraço a ≥ 25° da horizontal
  for (const o of _ombros143) { if (!cards[o.quem].m.visible || !_pose[o.quem]) continue; const b = bracoPos(_pose[o.quem].arms, o.sd), g = Math.atan2(Math.abs(b.mao[1] - b.cot[1]), Math.abs(b.mao[0] - b.cot[0])) * 180 / Math.PI;
    if (g < BARRA_MIN) res.caixas.push(`MÃO NO OMBRO de ${o.quem} em BARRA: o antebraço a ${g.toFixed(1)}° da horizontal (< ${BARRA_MIN}°: lê empurrar/apontar)`); }
  // (B3) braço dobrado no alto e (W12b) a asa no peito alto
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms || po.luz || po.ora) continue;
    for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), dm = Math.hypot(b.mao[0] - b.sh[0], b.mao[1] - b.sh[1]);
      if (b.cot[1] < BRACO_ALTO_V && dm <= BRACO_ALTO_K * 240) res.caixas.push(`BRAÇO DOBRADO NO ALTO de ${k} (${sd < 0 ? 'esq' : 'dir'}): cotovelo em v ${b.cot[1].toFixed(1)} (< ${BRACO_ALTO_V}) e a mão a ${dm.toFixed(0)} px do ombro (≤ ${BRACO_ALTO_K * 240})`);
      const id = k + sd, A = _asa143[id], dentro = b.mao[1] > ASA_V[0] && b.mao[1] < ASA_V[1] && sd * (b.cot[0] - b.mao[0]) >= 45 && sd * (b.cot[0] - OMBRO[sd]) >= 40;
      if (A && Math.abs(_t - A.t) <= 0.001) { if (A.err) res.caixas.push(A.err); continue; }
      const n = dentro ? ((A && A.cena === _cena && _t - A.t > 0.001 && _t - A.t < 0.05) ? A.n + 1 : 1) : 0, err = n > ASA_QUADROS ? `ASA: a mão ${sd < 0 ? 'esquerda' : 'direita'} de ${k} no peito alto (v ${b.mao[1].toFixed(0)}) com o cotovelo para fora por ${n} quadros (lê braço em T)` : null;
      _asa143[id] = { t: _t, cena: _cena, n, err }; if (err) res.caixas.push(err); } }
  // (M1) a mão SOZINHA na barriga com o cotovelo para fora (a outra mão não está junto dela, na frente do corpo e na mesma altura)
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms || po.luz || po.ora) continue;
    const B = { [-1]: bracoPos(po.arms, -1), [1]: bracoPos(po.arms, 1) }, dentroCorpo = sd => sd * (B[sd].mao[0] - B[sd].sh[0]) < 0;
    for (const sd of [-1, 1]) { const b = B[sd], o = B[-sd];
      if (!(b.mao[1] > M1_V[0] && b.mao[1] < M1_V[1] && dentroCorpo(sd) && sd * (b.cot[0] - b.mao[0]) >= M1_COT)) continue;
      if (dentroCorpo(-sd) && Math.abs(o.mao[1] - b.mao[1]) <= M1_PAR) continue;   // as duas mãos juntas na frente (como as de Lídia) ou a carta segura com as duas
      res.caixas.push(`MÃO SOZINHA NA BARRIGA: a mão ${sd < 0 ? 'esquerda' : 'direita'} de ${k} na frente do corpo (u ${b.mao[0].toFixed(0)}, v ${b.mao[1].toFixed(0)}) com o cotovelo ${(sd * (b.cot[0] - b.mao[0])).toFixed(1)} px para fora (≥ ${M1_COT}) e a outra mão longe (lê mão parada no estômago)`); } }
  // (L3) a luz entra pela borda (não é auréola)
  if (_luzMente && !_semBrilho) for (const k of _luzMente.ks) { const m = luzAura143(k); if (m && m.borda < m.halo) res.caixas.push(`LUZ EM AURA de ${k}: a borda do quadro do lado da luz (lum ${m.borda.toFixed(1)}) mais escura que junto da cabeça (lum ${m.halo.toFixed(1)}): o mais claro é o contorno, não a borda`); }
  // (O1) pálpebra a meio / olhos fechados fora da piscada, em quem está no quadro
  for (const k of vk) { const po = _pose[k]; if (!po || !po.e || po.luz) continue; const o = OLHO_D(po.e); if (OLHO_MEIO.includes(o)) res.caixas.push(`OLHOS A MEIO/FECHADOS de ${k} ('${po.e}' → ${o}): lê presunçoso ou sonolento`); }
  // (H1) cabeça tombada
  for (const k of vk) { const po = _pose[k]; if (po && Math.abs(po.cabeca || 0) >= CABECA_MAX) res.caixas.push(`CABEÇA TOMBADA de ${k} (${(po.cabeca || 0).toFixed(1)} ≥ ${CABECA_MAX})`); }
}

let _asa143 = {};
// (L3) a luminância (12×12 px) na BORDA do quadro do lado da luz de k (o lado do centro das peças dela), na altura do rosto, e o ponto mais claro JUNTO à cabeça (1,5 raio dos
//   dois lados e 0,6 raio acima do topo, os que estão no quadro)
function luzAura143(k) { if (!cards[k].m.visible) return null; const luz = Object.values(POOLS).flat().filter(g => g.visible && (g.userData.luzDe === k || g.userData.dono === k)); if (!luz.length) return null;
  const lado = Math.sign(luz.reduce((s, g) => s + proj(g.position.x, g.position.y, g.position.z)[0], 0)) || -1;
  const F0 = rostoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qe = proj(E0.x, E0.y, E0.z), r = Math.abs(qe[0] - qf[0]), T0 = topoCartao(k), qt = proj(T0.x, T0.y, T0.z);
  const gl = R.getContext(), n = 12, bb = new Uint8Array(4 * n * n); R.render(scene, cam);
  const lum = (x, y) => { gl.readPixels(Math.round(x) - n / 2, Math.round(y) - n / 2, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); let s = 0; for (let i = 0; i < bb.length; i += 4) s += 0.299 * bb[i] + 0.587 * bb[i + 1] + 0.114 * bb[i + 2]; return s / (n * n); };
  const px = q => [(q[0] + 1) / 2 * W, (q[1] + 1) / 2 * H], dentro = q => Math.abs(q[0]) < 0.97 && Math.abs(q[1]) < 0.97;
  const halo = [[qf[0] - 1.5 * r, qf[1]], [qf[0] + 1.5 * r, qf[1]], [qt[0], qt[1] + 0.6 * r * W / H]].filter(dentro).map(q => lum(...px(q)));
  if (!halo.length) return null; const yb = px(qf)[1], borda = lum(lado < 0 ? 8 : W - 8, Math.min(H - 8, Math.max(8, yb)));
  return { borda, halo: Math.max(...halo), lado }; }
// ═════════ [147] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE EXATO: regra 140) — nada da AUDIT herdada foi tirado nem afrouxado
//   (a A1 de 108 "ninguém ajoelha" ficou SEM exceção e MAIS dura: acusa a partir de aj ≥ 0,01; os de joelhos estão nos INSERTS desenhados, conferidos pela J4/J6) ═════════
//   J1 "todo joelho" (regras 1/53/57/64): quem está de joelhos (aj > 0,4) só com a câmera ALTA — a elevação atan((y − alvo.y)/dist) ≥ 35° E a altura y − alvo.y ≥ 1,2 m,
//       o alvo = o tronco do ajoelhado (a base do cartão + 0,7 m × escala) — vale para qualquer cartão (que a A1 já acusa: nenhum cartão ajoelha na 147);
//   J2 Deus SÓ COMO LUZ (regras 20/28): toda peça de luz presa a alguém (userData.luzDe) é ALONGADA (altura ≥ 1,6 × largura: nunca disco) e tem o CENTRO FORA do quadro
//       (|x| > 1 na tela: a luz entra pela borda, nunca é um sol ou um halo no quadro);
//   J3 "obediente até a morte" sem morte encenada: nos planos 16/17, Jesus só com rosto SERENO ('serenoN'/'alegre': nada de dor, choro, medo, susto), em pé (aj = 0) e
//       sem desabar (|lean| ≤ 2°);
//   J4 "vira servo" = o LAVA-PÉS (o insert 14b, regra 127), [r2] do 1º quadro do insert (LAVA_I.a) até o fim do plano: quem está de JOELHOS é JESUS; ele está ajoelhado ERETO (o quadril
//       ≥ J6_COXA px acima do chão e a ≤ 120 px do joelho na horizontal: a coxa em pé) com as SOLAS desenhadas; as DUAS mãos estão NO PÉ (a < J4_D = 40 px da caixa do pé
//       da frente); o ROSTO está voltado para os pés (a cabeça à esquerda do quadril e inclinada para baixo: a < J4_A = −0,3); os pés estão NA ÁGUA (o calcanhar abaixo da
//       linha da água) e, de 33,8 s, a água brilha sobre eles (> J4_AGUA = 0,9); "se humilha": no 15 quem DÁ o pão (o dono antes da palavra) é JESUS;
//   J6 "todo joelho dobrar" (o insert 20b, regras 53/196): cada uma ERETA (a coxa em pé, como na J4) com as solas desenhadas; de 48,95 s a cabeça INCLINADA
//       (a < J6_A = −0,25); [r2 · regras 2/69] o AJOELHAR acontece NO plano: antes de "dobrar" (t < J6_DOBRA = 48,68) o joelho ainda está ALTO (> J6_ALTO = 120 px do
//       chão: nada de já estar de joelhos no corte) e no último quadro (t ≥ J6_FIM = 49,16) o joelho está NO CHÃO (< J6_CHAO = 8 px);
//   J7 [r2] "Deus o exaltou" (o 19, regra 29): Jesus se ELEVA dentro do plano — antes de "exalta" (t < J7_T0 = 44,86) os pés estão no chão (elevação < J7_CHAO = 2% da
//       altura do quadro) e de J7_T1 = 46,1 s em diante estão ALTO (> J7_MIN = 15% da altura do quadro); a elevação = a altura dos pés acima do chão ÷ a altura que o
//       quadro cobre na distância dele (2·d·tan(fov/2), d ao longo do eixo da câmera);
//   J9 [r4 · regras 42/170] a LUZ DE DEUS do 19 (a luz da borda, luzLado) LÊ como luz: com a luz plena (t ≥ J9_T = 46,0), no MIOLO da luz que entra (a 10% da borda por
//       onde ela entra, na altura do centro da peça; o céu atrás), o pixel com a luz passa o MESMO pixel sem a luz (a passada _semBrilho da AUDIT) por ≥ J9_MIN = +40
//       (a mesma medida do r3 na coluna: o contraste no miolo da luz sobre o céu);
//   J10 [r4] a luz de Deus é SÓ o pool 'p': nos planos da luz de Jesus (13, 16, 19, 22) nenhuma peça do pool 'q' (a luz PRÁTICA, de lamparina) à vista (opacidade ≥ 0,03);
//   J8 [r2] a BORDA dos INSERTS: cada peça que conta a ação (a cabeça, as mãos, as solas, o joelho, a bacia) fica a MAIS de 5% da borda do quadro (na largura e na altura);
//   J5 "morte": no plano 16, depois de MORTE_T (38,3 s) a luz de Jesus só DIMINUI (nunca volta a crescer: tolerância 0,002 por quadro) e no fim (t ≥ 39,95) ela já
//       se apagou (força < 0,05).
const J9_T = 46.0, J9_MIN = 40, J10_O = 0.03, J10_PLANOS = ['13', '16', '19', '22'];
// a luminância média (8 × 8 px) num ponto do quadro já desenhado (NDC)
const lumNDC147 = (xn, yn, n = 8) => { const gl = R.getContext(), bb = new Uint8Array(4 * n * n); gl.readPixels(Math.round((xn + 1) / 2 * W) - n / 2, Math.round((yn + 1) / 2 * H) - n / 2, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb);
  let s = 0; for (let i = 0; i < bb.length; i += 4) s += 0.299 * bb[i] + 0.587 * bb[i + 1] + 0.114 * bb[i + 2]; return s / (n * n); };
// o ponto da J9: o MIOLO da luz que entra — a 10% da borda, na altura do centro da 1ª peça (a mais forte) da luz de Jesus
const pontoJ9 = () => { const m = POOLS.p.find(g => g.userData.luzDe === 'jesus'), y = m ? proj(m.position.x, m.position.y, m.position.z)[1] : 0; return [LUZ19_LADO * 0.8, Math.max(-0.9, Math.min(0.9, y))]; };
let _j9 = null;
const J6_DOBRA = 48.68, J6_ALTO = 120, J6_FIM = 49.16, J6_CHAO = 8, J7_T0 = 44.86, J7_T1 = 46.1, J7_CHAO = 0.02, J7_MIN = 0.15, J8_B = 0.05;
// a elevação de Jesus no 19 (fração da altura do quadro)
const sobe147 = () => { const P = cards.jesus.m.position, fw = V3(0, 0, -1).applyQuaternion(cam.quaternion), d = P.clone().sub(cam.position).dot(fw); return P.y / (2 * d * Math.tan(cam.fov * Math.PI / 360)); };
// as peças do insert (caixas em px do QUADRO 1080 × 1920): [nome, x0, y0, x1, y1]
const pecasIns147 = I => { const c = (n, p, r) => [n, p[0] - r, p[1] - r, p[0] + r, p[1] + r];
  if (I.tipo === 'lava') { const J = I.J, B = I.bacia; return [c('a cabeça de Jesus', J.H, 165), ...I.maos.map((m, i) => c(i ? 'a mão da frente' : 'a mão de trás', m, 32)), c('as solas de Jesus', J.solas, 45), ['a bacia', B.cx - B.rx, B.R - B.ry, B.cx + B.rx, B.fundo]]; }
  const [k, ox, oy] = I.M, T = q => [q[0] * k + ox, q[1] * k + oy, q[2] * k + ox, q[3] * k + oy], out = [];
  I.js.forEach((J, i) => { const nm = i ? 'de Lídia' : 'da vizinha'; for (const q of [c(`a cabeça ${nm}`, J.H, 165), c(`as solas ${nm}`, J.solas, 45), c(`o joelho ${nm}`, [J.K - 10, I.GY - 64 - J.joelhoAlt], 70), ...J.maos.map(m => c(`a mão ${nm}`, m, 32))]) out.push([q[0], ...T(q.slice(1))]); });
  return out; };
const J1_ANG = 35, J1_DY = 1.2, J2_RAZ = 1.6, J3_LEAN = 2, J3_E = ['serenoN', 'alegre'], J5_T = 38.3, J5_FIM = 39.95, J5_MIN = 0.05, J5_TOL = 0.002, J4_D = 40, J4_A = -0.3, J4_AGUA = 0.9, J6_COXA = 300, J6_A = -0.25;
let _j5 = null;
const forcaLuz147 = k => Math.max(0, ...POOLS.p.filter(m => m.visible && m.userData.luzDe === k).map(m => m.material.opacity / 0.75));   // luzLado: a 1ª peça tem opacidade 0,75 × força
// a distância (px do desenho) de um ponto à CAIXA do pé de perfil (calcanhar em hx, hy): 0 dentro dela
const distPe147 = (p, pe) => { const x0 = pe.hx - 24, x1 = pe.hx + 304, y0 = pe.hy - 112, y1 = pe.hy + 2; return Math.hypot(Math.max(x0 - p[0], 0, p[0] - x1), Math.max(y0 - p[1], 0, p[1] - y1)); };
// ajoelhado ERETO no insert: o quadril alto e logo acima do joelho, as solas desenhadas
const eretoErr147 = (nome, J, GY) => { const e = []; if (!(J.Q[1] < GY - J6_COXA)) e.push(`${nome}: ajoelhado SENTADO nos calcanhares (o quadril a ${(GY - J.Q[1]).toFixed(1)} px do chão ≤ ${J6_COXA}: a coxa não está em pé)`);
  if (Math.abs(J.Q[0] - J.K) > 120) e.push(`${nome}: a coxa deitada (o quadril a ${Math.abs(J.Q[0] - J.K).toFixed(0)} px do joelho na horizontal > 120)`); if (!J.solas) e.push(`${nome}: de joelhos SEM as solas desenhadas (regra 53)`); return e; };
function auditoria147(res, vis) {
  const vk = vis.map(([k]) => k);
  // (J1) a câmera alta de quem está de joelhos
  for (const k of vk) { const po = _pose[k] || {}; if ((po.aj || 0) <= 0.4) continue; const m = cards[k].m, A = V3(m.position.x, m.position.y + 0.7 * m.scale.y, m.position.z);
    const dy = cam.position.y - A.y, dh = Math.hypot(cam.position.x - A.x, cam.position.z - A.z), ang = Math.atan2(dy, dh) * 180 / Math.PI;
    if (ang < J1_ANG) res.caixas.push(`JOELHO de ${k} com a câmera a ${ang.toFixed(2)}° (< ${J1_ANG}°: de frente o ajoelhado lê baixinho em pé, regras 1/57)`);
    if (dy < J1_DY) res.caixas.push(`JOELHO de ${k} com a câmera só ${dy.toFixed(2)} m acima do tronco (< ${J1_DY} m: regra 1)`); }
  // (J2) a luz: alongada e com o centro fora do quadro
  for (const m of POOLS.p) { if (!m.visible || !m.userData.luzDe || m.material.opacity < 0.03) continue; const q = proj(m.position.x, m.position.y, m.position.z), raz = m.userData.raz0 ?? m.scale.y / m.scale.x;   // a proporção da peça INTEIRA (o corte no piso do glowSemChao não a torna redonda: só tira o que fica abaixo do chão)
    if (raz < J2_RAZ) res.caixas.push(`LUZ de ${m.userData.luzDe} REDONDA (altura/largura ${raz.toFixed(2)} < ${J2_RAZ}: lê disco ou sol)`);
    if (q[2] < 1 && Math.abs(q[0]) <= 1) res.caixas.push(`LUZ de ${m.userData.luzDe} com o centro DENTRO do quadro (x ${q[0].toFixed(3)}: lê sol ou halo, precisa entrar pela borda)`); }
  // (J3) a morte só como sugestão serena
  if (['16', '17'].some(c => _cena.startsWith(c)) && cards.jesus.m.visible) { const po = _pose.jesus || {};
    if (!J3_E.includes(po.e)) res.caixas.push(`MORTE ENCENADA: Jesus com o rosto '${po.e}' no plano ${_cena} (só ${J3_E.join('/')})`);
    if ((po.aj || 0) > 0) res.caixas.push(`MORTE ENCENADA: Jesus de joelhos (${(po.aj || 0).toFixed(2)}) no plano ${_cena}`);
    if (Math.abs(po.lean || 0) > J3_LEAN) res.caixas.push(`MORTE ENCENADA: Jesus inclinado ${Math.abs(po.lean || 0).toFixed(2)}° (> ${J3_LEAN}°: lê desabar) no plano ${_cena}`); }
  // (J4) o servo é Jesus: no insert do 14b ele LAVA os pés do fiel; no 15 ele dá o pão
  if (_cena.startsWith('14b') && _ins147 && _ins147.tipo === 'lava' && _t >= LAVA_I.a) { const I = _ins147, J = I.J;
    if (I.quem !== 'jesus') res.caixas.push(`SERVO: quem está de joelhos lavando os pés é ${I.quem}, não Jesus`);
    for (const e of eretoErr147('Jesus', J, I.GY)) res.caixas.push(`LAVA-PÉS: ${e}`);
    I.maos.forEach((m, i) => { const d = distPe147(m, I.pe); if (d >= J4_D) res.caixas.push(`LAVA-PÉS: a mão ${i ? 'da frente' : 'de trás'} de Jesus a ${d.toFixed(1)} px do pé (≥ ${J4_D}: não segura os pés)`); });
    if (!(J.H[0] < J.Q[0])) res.caixas.push(`LAVA-PÉS: o rosto de Jesus não está voltado para os pés (a cabeça à direita do quadril)`);
    if (J.a >= J4_A) res.caixas.push(`LAVA-PÉS: a cabeça de Jesus não se inclina para os pés (a ${J.a.toFixed(3)} ≥ ${J4_A})`);
    if (!(I.pe.hy > I.bacia.R + 14)) res.caixas.push(`LAVA-PÉS: os pés FORA da água (o calcanhar em ${I.pe.hy.toFixed(1)}, a água em ${(I.bacia.R + 14).toFixed(1)})`);
    if (_t >= 33.8 && I.agua <= J4_AGUA) res.caixas.push(`LAVA-PÉS: a água não aparece sobre os pés (${I.agua.toFixed(3)} ≤ ${J4_AGUA})`); }
  // (J6) os de joelhos do insert 20b: eretos, com as solas, e a cabeça inclinada em "dobrar"
  if (_cena.startsWith('20b') && _ins147 && _ins147.tipo === 'joelho') for (const [i, J] of _ins147.js.entries()) { const nome = i ? 'Lídia' : 'a vizinha';
    for (const e of eretoErr147(nome, J, _ins147.GY)) res.caixas.push(`TODO JOELHO: ${e}`);
    if (_t >= 48.95 && J.a >= J6_A) res.caixas.push(`TODO JOELHO: a cabeça de ${nome} não se inclina (a ${J.a.toFixed(3)} ≥ ${J6_A})`);
    if (_t < J6_DOBRA && J.joelhoAlt <= J6_ALTO) res.caixas.push(`TODO JOELHO: ${nome} JÁ de joelhos antes de "dobrar" (o joelho a ${J.joelhoAlt.toFixed(1)} px do chão ≤ ${J6_ALTO}: o ajoelhar tem de acontecer no plano, regras 2/69)`);
    if (_t >= J6_FIM && J.joelhoAlt >= J6_CHAO) res.caixas.push(`TODO JOELHO: ${nome} não chegou de joelhos no fim do plano (o joelho a ${J.joelhoAlt.toFixed(1)} px do chão ≥ ${J6_CHAO})`); }
  // (J7) a elevação de Jesus acontece no 19
  if (_cena.startsWith('19') && cards.jesus.m.visible) { const e = sobe147();
    if (_t < J7_T0 && e >= J7_CHAO) res.caixas.push(`EXALTA: Jesus JÁ no alto antes de "exalta" (os pés a ${(e * 100).toFixed(2)}% da altura do quadro ≥ ${J7_CHAO * 100}%: a elevação tem de acontecer no plano, regra 29)`);
    if (_t >= J7_T1 && e <= J7_MIN) res.caixas.push(`EXALTA: Jesus não se eleva (os pés a ${(e * 100).toFixed(2)}% da altura do quadro acima do chão ≤ ${J7_MIN * 100}%)`); }
  // (J9) o quanto a luz de Deus clareia o céu no 19: a passada SEM brilho guarda o pixel; a passada COM brilho compara (o mesmo quadro)
  if (_cena.startsWith('19') && _t >= J9_T) { const [x, y] = pontoJ9(), L = lumNDC147(x, y);
    if (_semBrilho) _j9 = { t: _t, L };
    else if (_j9 && Math.abs(_j9.t - _t) < 1e-6) { const c = L - _j9.L; if (c < J9_MIN) res.caixas.push(`EXALTA: a luz de Deus só +${c.toFixed(2)} sobre o céu (< ${J9_MIN}: não lê como luz, regras 42/170)`); } }
  // (J10) nenhuma peça do pool 'q' nos planos da luz de Deus
  if (!_semBrilho && J10_PLANOS.some(c => _cena.startsWith(c))) { const q = POOLS.q.filter(m => m.visible && m.material.opacity >= J10_O);
    if (q.length) res.caixas.push(`LUZ DIVINA com o pool 'q' (a luz PRÁTICA, de lamparina: ${q.length} peça(s), opacidade ${Math.max(...q.map(m => m.material.opacity)).toFixed(3)} ≥ ${J10_O}) no plano ${_cena}: a luz de Deus é só o pool 'p'`); }
  // (J8) a borda dos inserts
  if (_insert && _ins147 && (_cena.startsWith('14b') || _cena.startsWith('20b'))) for (const [n, x0, y0, x1, y1] of pecasIns147(_ins147)) { const b = Math.min(x0 / IW, (IW - x1) / IW, y0 / IH, (IH - y1) / IH);
    if (b <= J8_B) res.caixas.push(`INSERT: ${n} a ${(b * 100).toFixed(2)}% da borda do quadro (≤ ${J8_B * 100}%)`); }
  if (_cena.startsWith('15') && _dar && _t < _dar.palavra - 1e-6 && _dar.dono !== 'jesus') res.caixas.push(`SERVO: quem dá no plano ${_cena} é ${_dar.dono}, não Jesus`);
  // (J5) a luz só diminui depois de "morte" e se apaga no fim do 16
  //   (a AUDIT pode rodar duas vezes no MESMO quadro: o erro do quadro fica guardado e é repetido, como na W12b de 143)
  //   (só na passada COM o brilho: na passada _semBrilho a luz está apagada)
  if (_cena.startsWith('16') && _t >= J5_T && !_semBrilho) { const f = forcaLuz147('jesus');
    if (_j5 && Math.abs(_t - _j5.t) <= 0.001) { if (_j5.err) res.caixas.push(_j5.err); }
    else { const err = _j5 && _j5.cena === _cena && _t - _j5.t > 0.001 && _t - _j5.t < 0.05 && f > _j5.f + J5_TOL ? `LUZ VOLTA a crescer depois de "morte" (${_j5.f.toFixed(4)} → ${f.toFixed(4)})` : null;
      if (err) res.caixas.push(err); _j5 = { cena: _cena, t: _t, f, err }; }
    if (_t >= J5_FIM && f >= J5_MIN) res.caixas.push(`LUZ ainda acesa no fim do 16 (força ${f.toFixed(3)} ≥ ${J5_MIN})`); }
}
// ═════════ [156] AUDIT própria da história dos tessalonicenses (cada regra com um caso em testeQuebra5 que PRECISA falhar e um caso no LIMITE EXATO: regra 140) — nada da
//   AUDIT herdada foi tirado nem afrouxado ═════════
//   (o S21 é UM plano só: "eles largam os ídolos e se viram pro deus vivo e verdadeiro", 56,80–61,05, a câmera sobe dentro dele)
//   I1 "eles largam os ídolos" (S21): o VERBO na palavra — do começo do S21 até o INÍCIO de "largam" (I1_T0 = 57,12) os DOIS ídolos estão NAS MÃOS (registro segura 'ídolo'
//       de cada dono); do FIM de "largam" (57,68) + I1_D = 0,3 s até o fim do S21, os dois estão CAÍDOS NO CHÃO no lugar onde caíram (o canto do pé do ídolo
//       a ≤ I1_POUSO = 0,03 m do ponto de queda no chão, pivoIdolo) e NINGUÉM os segura — [r1fix] era "pousados no tampo da pedra": a pedra no centro lia altar;
//   I2 o lugar dos ídolos (regras 68/181): fora do S21 os ídolos NÃO entram no quadro (a caixa na tela toda fora de [−1, 1]²); no S21 cada ídolo
//       está INTEIRO no quadro, cada lado a MAIS de I2_B = 2% da borda (o objeto do verbo nunca cortado pela borda);
//   I4 [r1fix · bloqueante 1] "se viram pro deus" lê ABANDONO e VIRADA, não altar: de I4_T = 59,95 (a caminhada acabou) até o fim do S21 (a luz entra pela DIREITA),
//       (a) cada ídolo inteiro À ESQUERDA de cada um dos dois: a borda direita do ídolo na tela à esquerda do contorno esquerdo do corpo (a mão caída, u = I4_U, v = 700),
//       o lado OPOSTO à luz; (b) os dois olham para a luz (look ≥ I4_LOOK = 0,3); e de I4_TP = 59,5 (a palma começa a abrir) até o fim, (c) nenhuma mão dos dois a menos de
//       I4_M = 5% da largura da caixa de um ídolo (a palma vai para a luz, nunca passa pelos ídolos);
//   I3 o ÍDOLO com ≥ 10% da altura do quadro no S21 é a regra herdada OBJETO DO VERBO (_obj/_objMin = 0,10): os casos idoloPequeno/idoloLimite;
//   P1 quem larga os ídolos não é marcado pela pele: a luminância da pele de cada um (o ancião 'povo1' e o homem de ocre 'pobre') ≥ a MÉDIA das peles do elenco do vídeo (ELENCO_156);
//   L1 "deus vivo e verdadeiro" (S21): Deus SÓ como LUZ (a luz que entra pela borda, a de 143/147/154) e no TEMPO da palavra — antes de "deus" (L1_T0 = 59,22) apagada
//       (força < L1_MIN = 0,05; força = a maior opacidade das peças da luz do ancião ÷ 0,75, MEDIDA no desenho); do fim de "deus" (L1_T1 = 59,56) em diante acesa
//       (força ≥ L1_MIN); de L1_PT = 60,15 até o fim do S21, PLENA (força ≥ L1_PLENA = 0,999);
//   H1 (a de 154) no S21, de H1_T = 59,0 (a câmera já no alto) até o fim, e [r1fix · bloqueante 2] no S26 e no S27 INTEIROS (a luz de Jesus): o pico de brilho do
//       quadro nunca na faixa da crista/horizonte (a luz de Deus não lê nascer do sol);
//   T1 (a de 154) o TOQUE NA PALAVRA: a mão no ombro (o registro _ombros143) posta do FIM da palavra + T1_D = 0,3 s até o fim do plano:
//       S12 "alegria" fiel → moço · S19 "acolheram" Lídia → Paulo · S27 "livra" Jesus → fiel · S30 "abafar" fiel → moço;
//   R1 "que deus ressuscita dos mortos" (S26): antes de "deus" (R1_T0 = 66,66) a luz de Jesus APAGADA (força < 0,05; força = a maior opacidade das peças da luz da borda dele ÷ 0,75,
//       medida no desenho); do fim de "ressuscita" (67,79) + 0,3 s até o fim do S26 a luz PLENA (≥ 0,999) e o rosto ERGUIDO (ergue ≥ R1_ERGUE = 0,2 e queixo ≤ R1_QUEIXO = 0,05).
const I1_T0 = 57.12, I1_T1 = 57.68, I1_D = 0.3, I1_POUSO = 0.03, I2_B = 0.02;
const H1_T = 59.0, L1_MIN = 0.05, L1_PLENA = 0.999, L1_T0 = 59.22, L1_T1 = 59.56, L1_PT = 60.15;
const I4_T = 59.95, I4_TP = 59.55, I4_LOOK = 0.3, I4_M = 0.05, I4_U = 165;
const T1_D = 0.3, R1_T0 = 66.66, R1_T1 = 67.79 + 0.3, R1_ERGUE = 0.2, R1_QUEIXO = 0.05;
const ELENCO_156 = ['paulo', 'fiel', 'vizinha', 'moco', 'pobre', 'povo1', 'povo2', 'sozinho', 'crianca', 'jesus', 'lidia', 'crianca2', 'onesi'];
const IDL_KS = ['pobre', 'povo1'];
const lumHex156 = h => { const n = parseInt(h.slice(1, 7), 16); return 0.299 * (n >> 16 & 255) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255); };
// [plano, palavra, fim da palavra, quem toca, quem é tocado]
const TOQUES_156 = [['S12', 'alegria', 29.31, 'fiel', 'moco'], ['S19', 'acolheram', 54.68, 'lidia', 'paulo'], ['S27', 'livra', 69.70, 'jesus', 'fiel'], ['S30', 'abafar', 79.50, 'fiel', 'moco']];
const FIM_156 = { S12: 30.60, S19: 55.20, S27: 70.85, S30: DUR };
// a força da luz de Deus no ancião MEDIDA NO DESENHO (regra 188): a maior opacidade das peças da luz da borda dele ÷ 0,75 (a peça de dentro com a luz plena: luzLado),
//   arredondada na 6ª casa (a precisão do número; 0,75 × 0,05 ÷ 0,75 não dá 0,05 exato em ponto flutuante)
const forcaLuz156 = k => Math.round(POOLS.p.filter(m => m.visible && m.userData.luzDe === k).reduce((s, m) => Math.max(s, m.material.opacity / 0.75), 0) * 1e6) / 1e6;
const forcaDeus156 = () => forcaLuz156('povo1');
// a força da luz de Jesus MEDIDA NO DESENHO (regra 188): a maior opacidade das peças da luz da borda dele ÷ 0,75 (a opacidade da peça de dentro com a luz plena: luzLado)
const forcaJesus156 = () => forcaLuz156('jesus');
// H1 (a de 154, com os mesmos números)
const H1_DIST = 95, H1_CRISTA = 12, H1_FAIXA = 0.04, H1_D = 10, H1_B = 54;
function faixaCrista156() { const fw = cam.getWorldDirection(V3(0, 0, 0)); fw.y = 0; if (fw.length() < 1e-6) return null; fw.normalize();
  const A = cam.position.clone().addScaledVector(fw, H1_DIST); const q0 = proj(A.x, 0, A.z), q1 = proj(A.x, H1_CRISTA, A.z); if (q0[2] >= 1 || q1[2] >= 1) return null;
  const y0 = Math.min(q0[1], q1[1]) - 2 * H1_FAIXA, y1 = Math.max(q0[1], q1[1]) + 2 * H1_FAIXA; return y1 < -1 || y0 > 1 ? null : [y0, y1]; }
function picoCrista156() { const fx = faixaCrista156(); if (!fx) return null; const gl = R.getContext(); R.render(scene, cam); const px = new Uint8Array(4 * W * H); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, px);
  let lb = -1, lf = -1; for (let by = 0; by + H1_B <= H; by += H1_B) for (let bx = 0; bx + H1_B <= W; bx += H1_B) { let s = 0; for (let y = by; y < by + H1_B; y += 3) for (let x = bx; x < bx + H1_B; x += 3) { const i = 4 * (y * W + x); s += 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]; }
    const L = s / (Math.ceil(H1_B / 3) ** 2), yc = (by + H1_B / 2) / H * 2 - 1; if (yc >= fx[0] && yc <= fx[1]) lb = Math.max(lb, L); else lf = Math.max(lf, L); }
  return lb < 0 || lf < 0 ? null : { lb, lf, dif: lf - lb, fx }; }
// a folga de uma caixa na tela até a borda (em fração da largura/altura do quadro); dentro = todos os lados dentro
const folga156 = c => Math.min(c.x0 + 1, 1 - c.x1, c.y0 + 1, 1 - c.y1) / 2;
const foraDoQuadro156 = c => !c || c.atras || c.x0 >= 1 || c.x1 <= -1 || c.y0 >= 1 || c.y1 <= -1;
// [r2 · bloqueante 1 · regras 28/188] J2V a FORMA VISÍVEL da luz da borda, medida no DESENHO (o quadro renderizado, depois do corte no chão), não na peça declarada (o raz0
//   da J2 de 147): o quadro reduzido a 270 × 480 (média de blocos 4 × 4, a medida do revisor r2), para cada limiar de luminância de J2V_LS a região CONEXA que nasce na borda
//   do lado da luz; altura/largura dela (as bordas refinadas por interpolação linear no limiar: a medida é contínua) ≥ J2V_RAZ = J2_RAZ = 1,6 (nunca disco, sol ou lâmpada)
const J2V_LS = [240, 225, 210, 190, 170], J2V_W = 270, J2V_H = 480;
function formaLuz156(lado) { const gl = R.getContext(); R.render(scene, cam); const px = new Uint8Array(4 * W * H); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, px);
  const bw = W / J2V_W, bh = H / J2V_H, L = new Float32Array(J2V_W * J2V_H);
  for (let y = 0; y < J2V_H; y++) for (let x = 0; x < J2V_W; x++) { let sm = 0; for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) { const yy = H - 1 - (y * bh + j), q = 4 * (yy * W + x * bw + i); sm += 0.299 * px[q] + 0.587 * px[q + 1] + 0.114 * px[q + 2]; }
    L[y * J2V_W + x] = sm / (bw * bh); }
  const xb = lado > 0 ? J2V_W - 1 : 0, out = [];
  for (const th of J2V_LS) { const seen = new Uint8Array(J2V_W * J2V_H), st = [];
    for (let y = 0; y < J2V_H; y++) { const i = y * J2V_W + xb; if (L[i] >= th) { seen[i] = 1; st.push(i); } }
    if (!st.length) continue; const lin = new Map(), col = new Map();
    while (st.length) { const i = st.pop(), x = i % J2V_W, y = (i - x) / J2V_W;
      const di = lado > 0 ? J2V_W - 1 - x : x; if (!lin.has(y) || di > lin.get(y)[0]) lin.set(y, [di, x]); const c = col.get(x); if (!c) col.set(x, [y, y]); else { if (y < c[0]) c[0] = y; if (y > c[1]) c[1] = y; }
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= J2V_W || ny >= J2V_H) continue; const k = ny * J2V_W + nx; if (!seen[k] && L[k] >= th) { seen[k] = 1; st.push(k); } } }
    const fr = (a, b) => (a - th) / Math.max(1e-6, a - b);   // a fração do pixel seguinte que ainda passa do limiar (interpolação linear)
    let larg = 0; for (const [y, [di, x]] of lin) { const nx = x + (lado > 0 ? -1 : 1); const e = nx >= 0 && nx < J2V_W ? fr(L[y * J2V_W + x], L[y * J2V_W + nx]) : 0; larg = Math.max(larg, di + 1 + Math.min(1, e)); }
    let y0 = 1e9, y1 = -1e9; for (const [x, [a, b]] of col) { const ea = a > 0 ? fr(L[a * J2V_W + x], L[(a - 1) * J2V_W + x]) : 0, eb = b < J2V_H - 1 ? fr(L[b * J2V_W + x], L[(b + 1) * J2V_W + x]) : 0;
      y0 = Math.min(y0, a - Math.min(1, ea)); y1 = Math.max(y1, b + 1 + Math.min(1, eb)); }
    out.push({ th, raz: (y1 - y0) / larg, larg, alt: y1 - y0 }); }
  return out; }
function auditoria156(res, vis) {
  const s21 = _cena.startsWith('S21');   // [156] o S21 e o antigo S22 viraram UM plano só (a câmera sobe dentro dele)
  // (I1) os ídolos nas mãos antes de "largam" e pousados na pedra depois
  if (s21) { const seg = IDL_KS.map(k => _segura.some(s => s.nome === 'ídolo' && s.dono === k));
    if (s21 && _t < I1_T0 - 1e-6) IDL_KS.forEach((k, i) => { if (!seg[i]) res.caixas.push(`ÍDOLO: antes de "largam" o ídolo de ${k} já não está na mão (t ${_t.toFixed(3)} < ${I1_T0})`); });
    if (_t >= I1_T1 + I1_D - 1e-6) IDL_KS.forEach((k, i) => { const A = IDOLOS[i], d = A.m.visible ? ptAdereco(A, ...IDL_PIVO_I[i]).distanceTo(pivoIdolo(i)) : 9;
      if (seg[i]) res.caixas.push(`ÍDOLO: depois de "largam" ${k} ainda SEGURA o ídolo (t ${_t.toFixed(3)} ≥ ${(I1_T1 + I1_D).toFixed(2)})`);
      if (d > I1_POUSO) res.caixas.push(`ÍDOLO: depois de "largam" o ídolo de ${k} não está caído no chão (o canto do pé a ${d.toFixed(4)} m do ponto de queda > ${I1_POUSO})`); }); }
  // (I2) os ídolos: inteiros no S21, fora do quadro no resto
  { const pecas = IDOLOS.map((A, i) => [`o ídolo ${i + 1}`, [A.m]]);
    for (const [n, os] of pecas) { const c = os.some(o => visivel(o)) ? caixaTela(os) : null;
      if (s21) { if (!c || c.atras) res.caixas.push(`ÍDOLOS: ${n} não aparece no plano ${_cena}`); else { const f = folga156(c); if (f <= I2_B) res.caixas.push(`ÍDOLOS: ${n} a ${(f * 100).toFixed(3)}% da borda no plano ${_cena} (≤ ${I2_B * 100}%: cortado ou encostado)`); } }
      else if (!foraDoQuadro156(c)) res.caixas.push(`ÍDOLOS FORA DO LUGAR: ${n} no quadro do plano ${_cena}, entra ${((Math.min(c.x1, 1) - Math.max(c.x0, -1)) / 2 * 100).toFixed(3)}% da largura (só existe no S21: regra 181)`); } }
  // (P1) quem larga os ídolos não é marcado pela pele
  if (s21) { const media = ELENCO_156.reduce((s, k) => s + lumHex156(ELENCO[k].pele), 0) / ELENCO_156.length;
    for (const k of IDL_KS) { const l = lumHex156(ELENCO[k].pele); if (l < media) res.caixas.push(`PELE: ${k} (quem larga os ídolos) com a pele de luminância ${l.toFixed(3)} < a média do elenco ${media.toFixed(3)}`); } }
  // (I4) o abandono e a virada: os ídolos do lado oposto à luz, os rostos para a luz, as mãos longe dos ídolos
  if (s21 && _t >= I4_TP - 1e-6) { const cx = IDOLOS.map(A => A.m.visible ? caixaTela([A.m]) : null), pxW = q => [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H];
    for (const k of IDL_KS) { if (!cards[k].m.visible) continue;
      if (_t >= I4_T - 1e-6) { const e = poseCartao(k, I4_U, 700), xe = proj(e.x, e.y, e.z)[0];
        cx.forEach((c, i) => { if (c && c.x1 >= xe) res.caixas.push(`ÍDOLOS DO LADO DA LUZ: o ídolo ${i + 1} não está todo à esquerda de ${k} (a borda direita dele em x ${c.x1.toFixed(4)} ≥ o contorno esquerdo de ${k} em ${xe.toFixed(4)}: a luz entra pela direita)`); });
        const lk = (_pose[k] || {}).look || 0; if (lk < I4_LOOK) res.caixas.push(`NÃO SE VIRAM PARA A LUZ: ${k} com look ${lk.toFixed(4)} < ${I4_LOOK} (a luz entra pela direita)`); }
      for (const sd of [-1, 1]) { const Hm = maoW(k, sd), [hx, hy] = pxW(proj(Hm.x, Hm.y, Hm.z));
        cx.forEach((c, i) => { if (!c) return; const [x0, y1] = pxW([c.x0, c.y0]), [x1, y0] = pxW([c.x1, c.y1]), d = Math.hypot(Math.max(x0 - hx, 0, hx - x1), Math.max(y0 - hy, 0, hy - y1)) / W;
          if (d < I4_M) res.caixas.push(`MÃO NOS ÍDOLOS: a mão ${sd > 0 ? 'direita' : 'esquerda'} de ${k} a ${(d * 100).toFixed(3)}% da largura do ídolo ${i + 1} (< ${I4_M * 100}%: a palma vai para a luz, nunca para os ídolos)`); }); } } }
  // (H1) o pico de brilho longe da crista nos planos da luz de Deus (S21 do alto; S26 e S27 inteiros: a luz de Jesus)
  if (((s21 && _t >= H1_T) || _cena.startsWith('S26') || _cena.startsWith('S27')) && !_semBrilho) { const m = picoCrista156(); res.h1 = m ? [+m.lb.toFixed(1), +m.lf.toFixed(1)] : null;
    if (m && m.dif <= H1_D) res.caixas.push(`PICO DE BRILHO NA CRISTA/HORIZONTE no ${_cena}: o bloco mais claro da faixa (lum ${m.lb.toFixed(2)}) só ${m.dif.toFixed(3)} abaixo do mais claro fora dela (≤ ${H1_D}: lê nascer do sol)`); }
  // (J2V) a forma VISÍVEL da luz da borda (S21 com a luz de Deus no ancião, à direita; S26 e S27 com a de Jesus, à esquerda)
  //   (no S26 e no S27 em TODO quadro com a luz acesa, força ≥ L1_MIN; no S21 — a luz da borda aprovada de 143/147/154, fora do pedido da r2 — com a luz PLENA, de L1_PT:
  //    enquanto ela acende, cada limiar é cruzado primeiro num ponto de 1 a 2 células, sem forma)
  if (!_semBrilho) { const ld = s21 && _t >= L1_PT ? ['povo1', 1] : (_cena.startsWith('S26') || _cena.startsWith('S27')) ? ['jesus', LUZ_LADO] : null;
    if (ld && forcaLuz156(ld[0]) >= L1_MIN) { const fs = formaLuz156(ld[1]); res.j2v = fs.map(f => [f.th, +f.raz.toFixed(4)]);
      for (const f of fs) if (f.raz < J2_RAZ) res.caixas.push(`LUZ de ${ld[0]} REDONDA NA TELA no ${_cena}: a parte visível com lum ≥ ${f.th} tem altura/largura ${f.raz.toFixed(4)} < ${J2_RAZ} (${f.alt.toFixed(1)} × ${f.larg.toFixed(1)} px em 270 × 480: lê disco, sol ou lâmpada; regras 28/188)`); } }
  // (L1/L1b) a luz de Deus no tempo de "deus"
  if (s21 && !_semBrilho) { const f = forcaDeus156();
    if (_t < L1_T0 && f >= L1_MIN) res.caixas.push(`LUZ DE DEUS antes de "deus" (força ${f.toFixed(4)} ≥ ${L1_MIN} em ${_t.toFixed(3)})`);
    if (_t >= L1_T1 && f < L1_MIN) res.caixas.push(`LUZ DE DEUS apagada depois de "deus" (força ${f.toFixed(4)} < ${L1_MIN} em ${_t.toFixed(3)})`);
    if (_t >= L1_PT && f < L1_PLENA) res.caixas.push(`LUZ DE DEUS não plena no fim do S21 (força ${f.toFixed(4)} < ${L1_PLENA} em ${_t.toFixed(3)})`);
  }
  // (T1) o toque na palavra
  for (const [pl, pal, fim, quem, outro] of TOQUES_156) { if (!_cena.startsWith(pl)) continue; const a = Math.min(fim + T1_D, FIM_156[pl] - 1 / 30), b = FIM_156[pl];
    if (_t >= a - 1e-6 && _t < b && !_ombros143.some(o => o.quem === quem && o.outro === outro)) res.caixas.push(`TOQUE NA PALAVRA: em "${pal}" a mão de ${quem} não está no ombro de ${outro} (t ${_t.toFixed(3)} ≥ ${a.toFixed(3)})`); }
  // (R1) a luz e o rosto de Jesus em "ressuscita"
  if (_cena.startsWith('S26') && !_semBrilho) { const f = forcaJesus156(), po = _pose.jesus || {};
    if (_t < R1_T0 && f >= L1_MIN) res.caixas.push(`RESSUSCITA: a luz de Jesus já acesa antes de "deus" (força ${f.toFixed(4)} ≥ ${L1_MIN} em ${_t.toFixed(3)})`);
    if (_t >= R1_T1 - 1e-6) { if (f < L1_PLENA) res.caixas.push(`RESSUSCITA: a luz de Jesus não plena depois de "ressuscita" (força ${f.toFixed(4)} < ${L1_PLENA} em ${_t.toFixed(3)})`);
      if ((po.ergue || 0) < R1_ERGUE || (po.queixo || 0) > R1_QUEIXO) res.caixas.push(`RESSUSCITA: o rosto de Jesus não se ergueu depois de "ressuscita" (ergue ${(po.ergue || 0).toFixed(4)}, queixo ${(po.queixo || 0).toFixed(4)} em ${_t.toFixed(3)})`); } }
}

// casos que PRECISAM falhar, um por regra da AUDIT (sh partes/testes.sh) — [156] os herdados de 154 REMAPEADOS para os planos da 156 pelo MAPA156 (o em('T..') de 154 vale no
//   plano da 156 de mesmo tipo): Paulo escrevendo T17→S01 · Paulo de perto T18→S02 (a pena ao tinteiro) · T22→S05 (a câmera pela esquerda) · T19→S06 (a luz da borda) ·
//   T25→S08 · T26→S14 (a escrivaninha à vista) · a comunidade aberta T15→S11 e fechada T16→S12 (o CORTE com as mesmas pessoas, medido no FIEL: S11 → S12) · as crianças T04→S04 ·
//   o fiel do trio T11→S15 · o moço do par T12→S13 · Lídia T03/T21→S19 · a luz de Deus T23/T24→S21. Os tempos fixos dos casos foram para os mesmos instantes RELATIVOS dos
//   planos da 156 (anotados no testes.sh). (retirados por falta de cena: os da JANELA DE GRADES G1/G2 de 154 — não há cela aqui; as outras regras de 154 viraram as da 156
//   em testeQuebra5: P1, T1, L1, L1b, H1)
const MAPA156 = { T17: 'S01', T18: 'S02', T22: 'S05', T19: 'S06', T25: 'S08', T26: 'S14', T15: 'S11', T16: 'S12', T04: 'S04', T11: 'S15', T12: 'S13', T03: 'S19', T21: 'S19', T23: 'S21', T24: 'S21' };
// (abaixo, o texto de 154:)
// casos que PRECISAM falhar, um por regra da AUDIT (sh partes/testes.sh) — [154] os herdados de 147 REMAPEADOS para os planos da 154:
//   Paulo escrevendo T17 (o 01 de 147) · Paulo de perto na cela T25 (o 18) e T26 (o 23) · Paulo na luz T19 (o 05/06 e as luzes do 23) · Paulo sério T22 (o 09) ·
//   a pergunta/acolher de Lídia T03 (o 07) · o CORTE com as MESMAS pessoas T15 (aberto, CAM19) → T16 (fechado, CAM20), medido no FIEL (o 02 → 03 de 147 era fechado → aberto:
//   aqui a referência é a câmera do INÍCIO do T16, CAM20[0]) · a comunidade aberta T15 e fechada T16 · o fiel T11 (o 13) · o moço T12 (o 21) · Lídia T21 (o 20a) ·
//   a luz de Deus no moço T24 (J2: o 13 de Jesus) · as crianças T04.
//   (retirados por falta de cena — as regras continuam na AUDIT: J3 morte encenada, J4/J8 o lava-pés, J5 a luz que se apaga, J6 o insert de joelhos, J7 a elevação,
//   J9/J10 a luz do 19 de Jesus, o servo do 15 — nada disso existe na 154 — e, como em 147, E2 contraplano e L2 leitura)
// (abaixo, o texto de 147/143:)
// casos que PRECISAM falhar, um por regra da AUDIT (sh partes/testes.sh) — [147] os herdados de 143 REMAPEADOS para os planos da 147 (Paulo 01/04/05/06/09/18/23 · Filipos 02/03/07 · o corte com as MESMAS pessoas 02 → 03, medido no FIEL); retirados por falta de cena: E2 contraplano (não há contraplano) e L2 leitura (ninguém lê carta); os novos [147] em testeQuebra4.
// (abaixo, o texto de 143:)
// [143] os herdados de 128/133/138 REMAPEADOS para os planos da 143 e os novos [143] em testeQuebra3 (no LIMITE: regra 140)
//   os planos da 143: Paulo na casa 01/02/03/04/05/06/07/08/10/11/12/13/15/16/18/21/22/23 · Filipos (a comunidade em arco) 09/14/17/19/20.
//   O corte com as MESMAS pessoas dos dois lados: 19 → 20 (a comunidade): os testes de corte usam o FIEL nele ([revisão 1] o ancião saiu da roda: a comunidade final é a de 09/14/17 + o fiel e o moço). (o texto abaixo é o de 138)
//   os planos da 138: Paulo na casa 01/03/05/09/12/15/17 · a rua 02/04/11/16 · a estrada dourada 06/07/08/10 · o caminho do amanhecer 13/14 (Jesus).
//   O corte com as MESMAS pessoas dos dois lados: 07 → 08 (o ancião e o moço): os testes de corte usam ele.
//   (retirados por não haver cena: os da BOLSA, da TIGELA, do PÃO, das TÁBUAS e da ROCHA de 133 — k3PaoLimite, paoSemMao, paoDoisDonos, k4Bolsa, k4Tigela, k4Tabuas,
//   k4Rocha, bolsa*, moeda*, tigela*, tabuas*, rochaAtravessa, luzTabuas*, luzFrenteRocha, rochaTintaLimite, contrasteLimite: nenhum desses objetos existe na 138)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(MAPA156[n] || n);   // [156] os planos da 154 → os da 156 (MAPA156)
  const Pp = _pose.paulo, P1 = _pose.fiel, Ps = _pose.paulo;   // [143] os casos de punhos/ombros que eram do homem sozinho (11 de 138) vão para Paulo no 10
  // [143] a câmera do INÍCIO do 20 (Filipos: CAM20[0] de p_pos143, alvo AL20) e o alvo dela
  const AL8 = AL20, CAM8_0 = () => CAM20[0](AL8);   // [154] o corte T15 → T16 (o aberto → o fechado): a câmera do INÍCIO do T16
  const CORTE = ['tingeCorte', 'exprCorte', 'olhosCorte', 'olhoCorte', 'poseSalta', 'poseSalta61', 'poseSaltaBaixa'];
  // (gerais, herdados de 099/101/104/108)
  if (T === 'cortado' && em('T19')) { cards.paulo.m.position.x -= 1.6; cards.paulo.m.updateMatrixWorld(); }
  if (T === 'citado' && em('T17')) _foco = [];
  if (T === 'antebracoX' && em('T25') && Pp) Object.assign(Pp.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('T25') && Pp) Object.assign(Pp.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('T26') && Pp) Object.assign(Pp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('T22') && Pp && Math.abs(t - 11.60) < 0.05) Pp.blink = true;
  if (T === 'fala' && em('T19')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('T25')) { hemi.intensity *= 1 + 4 * ease(t, 18.95, 19.25); key.intensity *= 1 + 4 * ease(t, 18.95, 19.25); }
  if (T === 'brilhoCorte' && em('T03')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('T26')) camAt([PQ[0], 0.6, PQ[1] + 2.2], [PQ[0], 0.45, PQ[1] - 1], 40, false);
  // um figurante posto SÓ para o teste: fatia na borda, cabeças encostadas, translúcido (no 12: Paulo sozinho)
  if (T === 'fatia' && em('T25')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = cam.position.distanceTo(cards.paulo.m.position), hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect; P_teste('fiel', cards.paulo.m.position.x - Rt.x * (hw + 0.05), cards.paulo.m.position.z - Rt.z * (hw + 0.05)); }
  if (T === 'cabecas' && em('T25')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); P_teste('fiel', PQ[0] - Rt.x * 0.45, PQ[1] - Rt.z * 0.45 - 0.05); }
  if (T === 'translucido' && em('T25')) { cards.paulo.m.material.transparent = true; cards.paulo.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('T26') && t > 34.75) cards.paulo.m.material.color.set('#c0a080');
  // ——— os testes de CORTE no 07 → 08 (o ancião e o moço dos dois lados): a câmera do 07 vai para outro ângulo (40°) e outro tamanho: só o que o teste quebra acusa ———
  if (CORTE.includes(T) && em('T15')) camAt(cAng(AL8, 10, 6.6, 22), AL8, 40, false);   // [154] 36° do CAM20 (−26°): longe do JUMP CUT, só o que o caso quebra acusa
  if (T === 'tingeCorte' && em('T16')) cards.fiel.m.material.color.set('#b09070');
  // [143] no tingeCorte o 19 vai para um CLOSE do ancião (com a câmera girada de −40° do CORTE as cabeças do arco se cobrem e a bochecha dele não é medida)
  if (T === 'tingeCorte' && em('T15')) { const A = [FIL.fiel[0], 1.25, FIL.fiel[1]]; camAt(cAng(A, 0, 3.6, 4), A, 40, false); }
  // o JUMP CUT 07 → 08: o 07 com a câmera do INÍCIO do 08 e os casos no LIMITE (14% de tamanho; o mesmo ângulo deslizado; girado 14,9°)
  if (T === 'jumpCut' && em('T15')) camAt(CAM8_0(), AL8, 40, false);
  // [147] a câmera do 03 NO QUADRO que a AUDIT compara (o 02 é desenhado em t e o 03 em t + 1/30: o 03 já começou o seu camMove, então a referência é ela, não a do início)
  const CAM8_em = tt => { const k = sm(clamp((tt - 28.45) / (30.60 - 28.45))), p0 = CAM20[0](AL8), p1 = CAM20[1](AL8); return p0.map((v, i) => lerp(v, p1[i], k)); };
  let camB = CAM8_0;
  const orbita = (ang, k, dd) => { const F = V3(FIL.fiel[0], 0.9, FIL.fiel[1]), rot = v => v.applyAxisAngle(V3(0, 1, 0), ang * Math.PI / 180), C = F.clone().add(rot(V3(...camB()).sub(F)).multiplyScalar(k)), L = F.clone().add(rot(V3(...AL8).sub(F)).multiplyScalar(k));
    camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 40, false); if (dd) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); C.addScaledVector(Rt, dd); L.addScaledVector(Rt, dd); camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 40, false); } };
  if (T === 'jumpCut14' && em('T15')) orbita(0, 0.86, 0);
  if (T === 'jumpCutAngulo' && em('T15')) orbita(0, 1, 0.40);
  if (T === 'jumpCutAnguloLimite' && em('T15')) orbita(14.9, 1, 0.40);
  // [v144 · regras 78/130/192/140] o corte 19 → 20 MEDIDO NO FIEL, cada limite da jumpCut no LIMITE EXATO (bissecção na própria medida da snapJC, o lado que falha): a referência é
  //   o fiel com a câmera do INÍCIO do 20 (o mesmo quadro que a AUDIT compara); (a) tamanho logo abaixo de 15% (aproximando, Δ ângulo 0); (b) deslocamento logo abaixo de 10% com
  //   o ângulo girado 20° (≥ 15°: só o 1º ramo pode acusar); (c) deslocamento logo abaixo de 15% com o ângulo girado 14,9° (o ramo "mesmo ângulo")
  if ((T === 'jcFielTamLimite' || T === 'jcFielDeslLimite' || T === 'jcFielAngDeslLimite') && em('T15')) { camB = () => CAM8_em(t + 1 / 30); camAt(camB(), AL8, 40, false); const ref = snapJC().ks.fiel;
    const med = () => { const s = snapJC().ks.fiel; return T === 'jcFielTamLimite' ? Math.abs(s.alt - ref.alt) / Math.max(s.alt, ref.alt) : Math.hypot((s.x - ref.x) / 2, (s.y - ref.y) / 2); };
    const lim = T === 'jcFielTamLimite' ? 0.15 : T === 'jcFielDeslLimite' ? 0.10 : 0.15, poe = p => T === 'jcFielTamLimite' ? orbita(0, 1 - p, 0) : orbita(T === 'jcFielDeslLimite' ? -20 : -14.9, 1, p);   // [147] girado para o lado de DENTRO (o fiel está na borda esquerda do 03: girando para fora ele saía do quadro)
    let lo = 0, hi = T === 'jcFielTamLimite' ? 0.4 : 2.0; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; poe(md); if (med() < lim) lo = md; else hi = md; } poe(lo); }
  if (T === 'exprCorte' && em('T16') && P1 && t < 28.65) P1.e = 'alegre';   // [156] o S11 acaba PREOCUPADO ('sad'): o salto é para o sorriso
  if (T === 'olhosCorte' && P1) { if (em('T15')) P1.e = 'serenoSorri'; if (em('T16') && t < 28.65) P1.e = 'alegre'; }
  if (T === 'olhoCorte' && em('T15') && P1) P1.e = 'calmo';
  if (T === 'poseSalta' && P1) { if (em('T15') && t > 28.25) Object.assign(P1.arms, ikRamo(-1, 200, 450, -1)); if (em('T16') && t < 28.65) Object.assign(P1.arms, { ...SOLTO_O }); }
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('T26') && Pp && t > 34.65) Object.assign(Pp.arms, ikRamo(-1, 292, 486, -1));
  if (T === 'maoBarbaAberto' && em('T25') && Pp) Object.assign(Pp.arms, ikRamo(-1, 290, BARBA_V, -1), ikRamo(1, 310, BARBA_V, 1));
  if (T === 'maoMeio' && em('T26') && Pp) Object.assign(Pp.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('T26')) { brilha('paulo', 0.4); GLOWS.forEach(g => { if (g.userData.dono === 'paulo') g.position.x += 1.2; }); }
  if (T === 'seguraLonge' && em('T17')) _segura.forEach(s => s.P.x += 1.5);
  if (T === 'bordaObj' && em('T26')) _borda5.push(['pergaminho', [PERG]]), PERG.position.x -= 1.9;
  // de 108
  if (T === 'sentado' && em('T26') && Pp) Pp.sd = 1;
  if (T === 'ajoelhadoFora' && em('T25') && Pp) { Pp.aj = 0.6; Pp.solas = true; }
  if (T === 'luzFrente' && em('T26')) { const R0 = rostoCartao('paulo'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'raiva' && em('T25') && Pp) Pp.e = 'firme';
  if (T === 'figuraLuz' && em('T25') && Pp) Pp.luz = true;
  if (T === 'letra' && em('T17') && Pp) Pp.perg = true;
  if (T === 'arma' && em('T25') && Pp) Pp.lanca = true;
  if (T === 'penaAr' && em('T26')) { PENA.position.y += 0.3; PENA.updateMatrixWorld(true); }
  if (T === 'penaLonge' && em('T17')) { PENA.position.x += 0.4; PENA.updateMatrixWorld(true); }
  // ——— casos no LIMITE (regra 140) herdados ———
  const bordaX = (objs, alvo) => { const c = caixaTela(objs); if (!c) return; const P = new THREE.Box3(); for (const o of objs) P.expandByObject(o, true); const Pc = P.getCenter(V3(0, 0, 0)), d = Pc.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0)));
    const hw = Math.tan(cam.fov * Math.PI / 360) * cam.aspect * d, dx = (alvo - c.x1) * hw, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cam.position.addScaledVector(Rt, -dx); cam.updateMatrixWorld(true); };
  if (T === 'poseSalta61' && P1) { if (em('T15') && t > 28.25) Object.assign(P1.arms, ikRamo(-1, 200, 540, -1)); if (em('T16') && t < 28.65) Object.assign(P1.arms, ikRamo(-1, 200, 601, -1)); }
  if (T === 'roloCortado' && em('T26') && visivel(PERG)) bordaX([PERG], 1.02);
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  if (T === 'arestaCenario' && em('T26') && _scen) { const o = _scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.geometry.parameters.height * s.m.getWorldScale(V3(0, 0, 0)).y >= 2.5 && s.m.geometry.parameters.width * s.m.getWorldScale(V3(0, 0, 0)).x <= 12);
    if (o) { const m = o.m, F0 = rostoCartao('paulo'), P = F0.clone().addScaledVector(F0.clone().sub(cam.position).normalize(), 1.0), Ws = m.getWorldScale(V3(0, 0, 0)), sx = m.geometry.parameters.width * Ws.x, sy = m.geometry.parameters.height * Ws.y;
      let p = m; while (p) { p.visible = true; p = p.parent; } m.rotation.set(0, 0, 0); m.position.copy(m.parent.worldToLocal(V3(P.x + sx / 2 + 0.05, sy / 2, P.z - m.geometry.parameters.depth * Ws.z / 2))); m.updateMatrixWorld(true); } }
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('T25') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('paulo'), fr = T === 'arestaDentro' ? 0.03 : 0.02;
      const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
      if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }
        window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5)); window._tapa.updateMatrixWorld(true); } } }
  if (T === 'arestaHorizontal' && em('T26') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('paulo'), E = naTela(c.qf[0], c.qt[1] + 2 * 0.03 * W / H, c.d + 1.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 8.0, 2.0, 0.02); } }
  if (T === 'poseSaltaBaixa' && P1) { if (em('T15') && t > 28.25) Object.assign(P1.arms, ikRamo(-1, 190, 640, -1)); if (em('T16') && t < 28.65) Object.assign(P1.arms, ikRamo(-1, 190 + 82, 640, -1)); }
  if (T === 'lamparina' && em('T25')) { LAMPA2.visible = true; CHAMA2.visible = true; }

  // ═════════ [128] K3, L1, M1, D1, C2, T2 (remapeados), cada uma com o caso no LIMITE ═════════
  const bordaObj = (O, alvo) => { const c = cenaTela128([O]); if (!c) return; const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), sd = (c.x0 + c.x1) / 2 < W / 2 ? 1 : -1;
    const m = dx => { cam.position.copy(P0).addScaledVector(Rt, sd * dx); cam.updateMatrixWorld(true); return objBorda128(O); };
    let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2, v = m(md); if (v === null || v < alvo) hi = md; else lo = md; } m(hi); };
  if (T === 'k3Pena' && em('T17')) bordaObj(PENA, 0.03);
  if (T === 'k3PenaLimite' && em('T17')) bordaObj(PENA, 0.0499);
  if (T === 'k3PergLimite' && em('T18')) bordaObj(PERG, 0.0499);
  const _luzK = k => Object.values(POOLS).flat().filter(g => g.visible && (g.userData.dono === k || g.userData.luzDe === k || g.userData.ondaDe === k));
  const luzLim = k => { const ms = _luzK(k), o0 = ms.map(m => m.material.opacity), poe = f => ms.forEach((m, i) => m.material.opacity = o0[i] * f);
    let lo = 0, hi = 1; for (let it = 0; it < 18; it++) { const md = (lo + hi) / 2; poe(md); const v = luzContraste128([k])[k]; if (v == null) break; if (v < LUZ_CONTRASTE - 0.5) lo = md; else hi = md; } poe(lo); };
  if (T === 'luzMenteFraca' && em('T19') && _luzMente) _luzK('paulo').forEach(m => m.material.opacity *= 0.15);
  if (T === 'luzMenteLimite' && em('T19') && _luzMente) luzLim('paulo');
  // [v155 · revisão 1] a luz de Deus no moço virou o FEIXE (T23/T24): os casos luz12Limite/luzDentroLimite (a luz da borda) viraram os do contraste do FEIXE e da POÇA
  //   (as checagens herdadas de 108/118/123, que agora valem no T23/T24): o feixe e a poça FRACOS (× 0,15) e no LIMITE (bissecção na própria medida até ficar logo abaixo de 40)
  const feixeLim = (fr, mede, lim) => { const ms = _feixe ? _feixe.ms.filter(m => m.visible) : [], o0 = ms.map(m => m.material.opacity), poe = f => ms.forEach((m, i) => m.material.opacity = o0[i] * f);
    if (fr != null) { poe(fr); return; } let lo = 0, hi = 1; for (let it = 0; it < 24; it++) { const md = (lo + hi) / 2; poe(md); const v = mede(); if (v == null) break; if (v < lim) lo = md; else hi = md; } poe(lo); };
  const pocaLim = (fr) => { const o0 = POCA_H.material.opacity; if (fr != null) { POCA_H.material.opacity = o0 * fr; return; }
    let lo = 0, hi = 1; for (let it = 0; it < 24; it++) { const md = (lo + hi) / 2; POCA_H.material.opacity = o0 * md; const v = pocaContraste(); if (v == null) break; if (v < POCA_CONTRASTE) lo = md; else hi = md; } POCA_H.material.opacity = o0 * lo; };
  if (T === 'feixeFraco' && em('T24') && _feixe) feixeLim(0.15);
  if (T === 'luz12Limite' && em('T24') && _feixe) feixeLim(null, () => feixeContraste().halo, FEIXE_CONTRASTE);
  if (T === 'pocaFraca' && em('T24') && _feixe) pocaLim(0.15);
  if (T === 'luzDentroLimite' && em('T24') && _feixe) pocaLim(null);
  if (T === 'luz04Limite' && em('T19') && _luzMente) luzLim('paulo');   // [143] (Jesus não aparece: a luz do 04, 'engrandecido')
  if (T === 'maoPeito' && em('T25') && Pp) Object.assign(Pp.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('T25') && Pp) Object.assign(Pp.arms, ikRamo(-1, 237, 538, -1));
  // D1: a DÚVIDA do homem (11) com o gesto da OFERTA; ele SORRINDO na dúvida; e o LIMITE: só neutro (ninguém lê dúvida)
  // [143] (retirado: não há gesto de DÚVIDA nesta história — Paulo pergunta "como escolho?" preocupado, quieto, sem a palma)


  // C2: o braço do fiel (04, a palma do "vem" com a mão DIREITA) em "<" e no LIMITE (o cotovelo 40 para dentro do ombro, bissecção no alvo da mão)
  const pf = _pose.lidia;   // [154] o braço de Lídia no T03 (depois que a mão sai do ombro de Timóteo, 5,3 s)
  if (T === 'bracoMenor' && em('T03') && t > 54.5 && pf) Object.assign(pf.arms, ikBaixo(1, 395, 540));
  if (T === 'bracoMenorLimite' && em('T03') && t > 54.5 && pf) { const ins = u => OMBRO[1] - bracoPos({ ...SOLTO_O, ...ikRamo(1, u, 525, -1) }, 1).cot[0];
    let lo = 400, hi = 520; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) lo = md; else hi = md; } Object.assign(pf.arms, ikRamo(1, lo, 525, -1)); }
  // T2: o ARBUSTO posto atrás da cabeça do ancião no 07 e no LIMITE (deslizado de lado até a folga ficar em 0,59 raio: bissecção na própria medida)
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao('fiel'), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 1.5).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };
  const folgaArb = () => Math.min(...arb().children.map(m => copaFolga128('fiel', m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('T16')) poeArb(0);
  if (T === 'copaCabecaLimite' && em('T16')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb(md); if (folgaArb() < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb(lo); }

  // ═════════ [133] B1, B2, B2b, P3, D2, E2 (remapeados), cada uma com o caso no LIMITE ═════════
  // B1 MÃO SALTA: no 15 (Paulo parado), a partir do quadro 1180 (39,33 s) a mão esquerda numa pose PARADA a 8% da largura; e o LIMITE (5,05%)
  if ((T === 'maoSalta' || T === 'maoSaltaLimite') && em('T26') && Pp && Math.round(t * 30) >= 1043) { const alvo = T === 'maoSalta' ? 0.08 : 0.0505, B0 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };
    const q = A => SPx(poseCartao('paulo', ...bracoPos(A, -1).mao)), q0 = q(SOLTO_O), dd = k => { const a = q(angMix(SOLTO_O, B0, k)); return Math.hypot(a[0] - q0[0], a[1] - q0[1]) / W; };
    let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (dd(md) >= alvo) hi = md; else lo = md; } const A = angMix(SOLTO_O, B0, hi); Object.assign(Pp.arms, { armL: A.armL, bendL: A.bendL }); }
  const armW = th => { const a1 = Math.PI / 6, a2 = Math.PI - th; return { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }; };
  if (T === 'bracosW' && em('T25') && Pp) Object.assign(Pp.arms, armW(0));
  if (T === 'bracosWLimite' && em('T25') && Pp) Object.assign(Pp.arms, armW(30.9 * Math.PI / 180));
  const punW = () => { const a1 = 0.349, a2 = Math.PI - Math.acos(35 / 120); Object.assign(Ps.arms, { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }); };
  if (T === 'punhosW' && em('T22') && Ps && t < 12.1) punW();
  if (T === 'punhosWLimite' && em('T22') && Ps) { const f = Math.round(t * 30); if (f >= 323 && f <= 326) punW(); }
  if (T === 'punhosJuntos' && em('T22') && Ps && t < 12.1) Object.assign(Ps.arms, ikRamo(-1, 280, 540, -1), ikRamo(1, 320, 540, 1));
  if (T === 'punhosJuntosLimite' && em('T22') && Ps && t < 12.1) Object.assign(Ps.arms, ikRamo(-1, 270.5, 540, -1), ikRamo(1, 329.5, 540, 1));
  if (T === 'darOmbros' && em('T22') && Ps && t < 12.1) Ps.concha = 'e';
  if (T === 'darOmbrosLimite' && em('T22') && Ps && t < 12.1) { Object.assign(Ps.arms, ikBaixo(-1, 130, 601)); Ps.concha = 'e'; }
  if (T === 'darOmbros2Limite' && em('T22') && Ps && t < 12.1) { Object.assign(Ps.arms, ikBaixo(-1, 150, 531), ikBaixo(1, 450, 531)); Ps.concha = true; }
  // E2 CONTRAPLANO (12): Paulo olhando para o MESMO lado do homem; o LIMITE: o lado certo, mas 0,29 (< 0,3); e o homem quase sem virar (−0,29) no fim do 11
  // T1 (herdada) a MÃO NO OMBRO do 07 (TESTE === 'ombro10' em maoOmbro: o alvo 0,26 m abaixo do ombro); e MÃOS DADAS: antes do gesto (16,7–17,3) as mãos do moço e do
  //   ancião juntas entre eles à altura da cintura
  if (T === 'maosDadas' && em('T15') && _pose.moco && P1) { const M = cards.moco.m.position.clone().lerp(cards.fiel.m.position, 0.5); M.y = (1000 - 560) * 0.002 * cards.moco.m.scale.x;
    const [u1, v1] = noDesenho('moco', M, 0, 0), [u2, v2] = noDesenho('fiel', M, 0, 0); Object.assign(_pose.moco.arms, ikBaixo(-1, u1, v1)); Object.assign(P1.arms, ikBaixo(1, u2, v2));
    for (const k of ['moco', 'fiel']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); }
  testeQuebra2(T, t, em);
}
function testeQuebra2(T, t, em) {
  // L5 o glow CORTADO no chão: 'glowChao' desliga o semChao() (a peça de baixo do contraluz atravessa o chão, como no 1º render da 138) no 14 (Jesus) e no 17 (Paulo) e
  //   precisa acusar; 'glowChaoLimite' baixa a força das peças (bissecção na própria medida) até o degrau ficar em 8,0–8,3 (logo no limite)
  // [143] no 04 e no 21 (os planos ABERTOS da luz atrás de Paulo: nos fechados a escrivaninha esconde o pé do quad e não há degrau visível para medir)
  // [154] (SEM linha no testes.sh: este caso NÃO acusou nem com a câmera aberta — ver o cabeçalho do testes.sh)
  // [154] nenhum plano da 154 com a luz mostra o PÉ de quem a recebe (T19 Paulo e T23/T24 Timóteo são de perto): o caso ABRE a câmera (a 7,5 m, de corpo inteiro com o chão)
  //   antes de pôr a luz antiga, para a borda do quad atravessar o chão À VISTA
  if (['T19', 'T23'].some(em) && (T === 'glowChao' || T === 'glowChaoLimite')) { globalThis.GLOW_NO_CHAO = true;
    const k = em('T19') ? 'paulo' : 'moco', P = cards[k].m.position, A = [P.x, 0.9, P.z]; camAt(cAng(A, 0, 7.5, 8), A, 40, false);   // a luz de Paulo (T19) e a de Deus no moço (T23) POOLS.p.forEach(m => { if (m.userData.luzDe === k) m.visible = false; }); luzAtras(k, 1); contraluzDe(k, 1);
    if (T === 'glowChaoLimite') { const ms = POOLS.p.filter(m => m.visible && m.userData.luzDe === k), o0 = ms.map(m => m.material.opacity);
      let lo = 0, hi = 1; for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; ms.forEach((m, j) => m.material.opacity = o0[j] * md); const d = degrauGlow133(); if (d && d.v >= 8.0) hi = md; else lo = md; }
      ms.forEach((m, j) => m.material.opacity = o0[j] * hi); }
    globalThis.GLOW_NO_CHAO = false; }
  // K5 a PRATELEIRA com os jarros de volta (o 01, do alto: um jarro sai pela borda de cima) e o LIMITE: o nicho no 12 com a câmera deslizada até a borda dele passar
  //   0,1% para fora do quadro (bissecção na própria caixa)
  if (T === 'prateleira' && em('T17')) PRATELEIRA.forEach(m => m.visible = true);
  if (T === 'nichoLimite' && em('T25')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), L0 = _alvo.clone(), mv = dx => { cam.position.copy(P0).addScaledVector(Rt, dx); cam.lookAt(L0.clone().addScaledVector(Rt, dx)); cam.updateMatrixWorld(true); const c = caixaTela(NICHO); return c ? c.x0 : 9; };
    let lo = -4, hi = 0; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (mv(md) < -1.002) hi = md; else lo = md; } mv(hi); }
  // K5 nos adereços da ESCRIVANINHA no 17: a câmera deslizada para a esquerda (bissecção) até a borda direita do adereço passar 0,2% da borda do quadro; e 'vasoAntes': a
  //   câmera do 17 do 2º rascunho da 138 (o alvo PQ + 0,24, yaw −12 → −10 a 4,6 → 4,4 m), que cortava o vasinho pela direita
  const K5E = { vasoLimite: 'o vaso', tinteiroLimite: 'o tinteiro', pergaminhoLimite: 'o pergaminho' };
  if (K5E[T] && em('T26')) { const ms = PECAS_K5().find(([n]) => n === K5E[T])[1], Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), L0 = _alvo.clone();
    const mv = dx => { cam.position.copy(P0).addScaledVector(Rt, dx); cam.lookAt(L0.clone().addScaledVector(Rt, dx)); cam.updateMatrixWorld(true); const c = caixaTela(ms); return c ? c.x1 : -9; };
    let lo = -4, hi = 0; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (mv(md) > 1.002) lo = md; else hi = md; } mv(lo); }
  if (T === 'vasoAntes' && em('T26')) { const ms = PECAS_K5().find(([n]) => n === 'o vaso')[1], Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), L0 = _alvo.clone();   // [143] o vasinho cortado de verdade (a borda direita dele 5% para fora do quadro)
    const mv = dx => { cam.position.copy(P0).addScaledVector(Rt, dx); cam.lookAt(L0.clone().addScaledVector(Rt, dx)); cam.updateMatrixWorld(true); const c = caixaTela(ms); return c ? c.x1 : -9; };
    let lo = -4, hi = 0; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (mv(md) > 1.05) lo = md; else hi = md; } mv(lo); }

  // ═════════ [138] os casos das regras próprias (auditoria138), cada uma com o caso no LIMITE ═════════
  // [143] (retirados por falta de cena: C1 o céu dourado do pôr do sol e S1 o homem sozinho "à parte" — não há pôr do sol nem homem sozinho; as regras continuam na AUDIT)
  // E1 a criança com outra escala (0,8) e no LIMITE (0,7251: 0,0051 acima da régua)
  if (T === 'criancaEscala' && cards.crianca.m.visible) cards.crianca.m.scale.setScalar(0.8);
  if (T === 'criancaEscalaLimite' && cards.crianca.m.visible) cards.crianca.m.scale.setScalar(0.7251);
  // [143] (retirado por falta de cena: V1 o ancião do pôr do sol; aqui a O1 da 143 confere olhos a meio/fechados em TODOS)
  testeQuebra3(T, t, em);
}
function testeQuebra3(T, t, em) {
  // ═════════ [143] os casos das regras próprias (auditoria143), cada uma com o caso no LIMITE ═════════
  // E1b a 2ª criança com outra escala (0,8) e no LIMITE (0,7251: 0,0051 acima da régua)
  if (T === 'crianca2Escala' && cards.crianca2.m.visible) cards.crianca2.m.scale.setScalar(0.8);
  if (T === 'crianca2EscalaLimite' && cards.crianca2.m.visible) cards.crianca2.m.scale.setScalar(0.7251);
  // T1b a mão do FIEL no ombro do ancião (20: o par do toque) descida no desenho; e o LIMITE: descida
  //   (bissecção na própria medida) até a distância ficar em 3,0–3,1%
  const mOmb = () => { const b = bracoPos(_pose.fiel.arms, 1), Hm = poseCartao('fiel', ...b.mao), a = proj(Hm.x, Hm.y, Hm.z);
    return Math.min(...OMBRO_DES.map(([u, v]) => { const Q = poseCartao(_ombros143[0].outro, u, v), q = proj(Q.x, Q.y, Q.z); return Math.hypot(a[0] - q[0], (a[1] - q[1]) * H / W) / 2; })); };
  if ((T === 'ombroTodos' || T === 'ombroTodosLimite') && em('T16') && _pose.fiel && _ombros143.some(o => o.quem === 'fiel')) { const A0 = { ..._pose.fiel.arms }, b0 = bracoPos(A0, 1).mao;
    const desce = dv => Object.assign(_pose.fiel.arms, A0, ikBaixo(1, b0[0], b0[1] + dv));
    if (T === 'ombroTodos') desce(70); else { let lo = 0, hi = 90; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; desce(md); if (mOmb() > 0.0305) hi = md; else lo = md; } desce(hi); } }
  // A1 a comunidade em FILA no 19 (todos na mesma linha z) e o LIMITE: os adultos do meio trazidos para a frente (bissecção na própria medida) até a flecha ficar logo abaixo de 6%
  const arcoDv = () => { const pe = k => SPx(cards[k].m.position), ad = FIL_KS.map(k => [k, pe(k)]).sort((a, b) => a[1][0] - b[1][0]), [A0, A1] = [ad[0][1], ad[ad.length - 1][1]], reta = x => A0[1] + (A1[1] - A0[1]) * (x - A0[0]) / (A1[0] - A0[0]);
    return Math.min(...ad.slice(1, -1).map(([, q]) => (reta(q[0]) - q[1]) / H)); };
  const zDe = (k, z) => { cards[k].m.position.z = z; cards[k].m.updateMatrixWorld(true); };
  if (T === 'arcoFila' && em('T15')) for (const k of FIL_KS) zDe(k, 0.2);
  // [v144] o intervalo da bissecção ia só até 1,0 m: com a câmera do 19 da revisão 2 (mais alta) a flecha ainda dava 6,4% em 1,0 m e o caso NÃO FALHAVA; até 3,0 m
  if (T === 'arcoLimite' && em('T15')) { let lo = 0, hi = 3.0; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; for (const k of FIL_FOCO) zDe(k, FIL[k][1] + md); if (arcoDv() >= ARCO_MIN) lo = md; else hi = md; } for (const k of FIL_FOCO) zDe(k, FIL[k][1] + hi); }
  // L2 a carta do LEITOR (o moço) FECHADA (o rolo enrolado, as mãos juntas) no 19, a carta TIRADA da mão e o LIMITE: as mãos a 99,5 px (cartaPose com ab 0,690)
  // O1 Paulo de pálpebra a meio ('calmo'), de olho semiaberto ('semi') e de olhos fechados sorrindo ('serenoSorri') no 16 ("decide")
  if (T === 'olhoMeio' && em('T22') && _pose.paulo) _pose.paulo.e = 'calmo';
  if (T === 'olhoMeioSemi' && em('T22') && _pose.paulo) _pose.paulo.e = 'semi';
  if (T === 'olhoFechadoSorri' && em('T22') && _pose.paulo) _pose.paulo.e = 'serenoSorri';
  // H1 a cabeça de Paulo tombada (8) e no LIMITE (−3,0 exato)
  if (T === 'cabecaTombada' && em('T22') && _pose.paulo) _pose.paulo.cabeca = 8;
  if (T === 'cabecaLimite' && em('T22') && _pose.paulo) _pose.paulo.cabeca = -3.0;
  // ═════════ [143 · revisão 1] T1c, B3, W12b, L3 — cada uma com o caso no LIMITE ═════════
  // T1c a mão do toque no ombro em BARRA (o antebraço a 5° da horizontal, subindo) e no LIMITE (24,9°): o braço do primeiro toque do 20 redesenhado com o mesmo braço de cima
  const toque = _ombros143[0], barra = g => { const po = _pose[toque.quem], sd = toque.sd, b = bracoPos(po.arms, sd), a1 = sd > 0 ? po.arms.armR : -po.arms.armL, a2 = sd > 0 ? Math.PI / 2 + g * Math.PI / 180 : -(Math.PI / 2 + g * Math.PI / 180);
    if (sd > 0) po.arms.bendR = a2 - a1; else po.arms.bendL = -(a2 - a1); };
  if ((T === 'ombroBarra' || T === 'ombroBarraLimite') && em('T16') && toque && _pose[toque.quem]) barra(T === 'ombroBarra' ? 5 : 24.9);
  // B3 o braço direito de Paulo DOBRADO NO ALTO no 16 (o cotovelo em v 434, a mão a 129 px do ombro) e no LIMITE (o cotovelo em v 469,5 e a mão a 191 px)
  if (T === 'bracoAlto' && em('T22') && _pose.paulo) Object.assign(_pose.paulo.arms, { armR: 1.75, bendR: 2.0 });
  if (T === 'bracoAltoLimite' && em('T22') && _pose.paulo) { const a1 = Math.acos(14.5 / 120), bend = 2 * Math.acos(191 / 240); Object.assign(_pose.paulo.arms, { armR: a1, bendR: bend }); }
  // W12b a carta do 1º render (as mãos a 160 px em v 486: a ASA que lia braço em T) no 19 e no LIMITE (v 489,5)
  if (T === 'asa' && em('T15') && _pose.moco) Object.assign(_pose.moco.arms, cartaPose((80 - 18) / 46, 486));
  if (T === 'asaLimite' && em('T15') && _pose.moco) Object.assign(_pose.moco.arms, cartaPose((80 - 18) / 46, 489.5));
  // [revisão 2] M1 a mão SOZINHA na barriga: a pose da rodada 2 (a mão esquerda do fiel na cartaPose sem a direita: v 643, o cotovelo 96 px para fora) e o LIMITE da exceção
  //   "as duas mãos na frente": a direita TAMBÉM na frente do corpo, mas 60,5 px mais alta (> 60: não estão juntas, o lado que falha)
  const lado = (v, L) => Object.fromEntries(Object.entries(cartaPose(0, v)).filter(([n]) => n.endsWith(L)));
  if (T === 'maoBarriga' && em('T15') && _pose.fiel) Object.assign(_pose.fiel.arms, lado(643, 'L'));
  if (T === 'maoBarrigaLimite' && em('T15') && _pose.fiel) Object.assign(_pose.fiel.arms, lado(643, 'L'), lado(643 - 60.5, 'R'));
  // [v144 · regra 140] M1 nos outros limites: o COTOVELO a 45 px para fora (≥ 45 acusa: bissecção na altura da mão da cartaPose, u 282, entre v 680 (57 px) e 690 (33 px))
  //   e a altura logo DENTRO do topo da janela (v 490,5). O fundo da janela (v 700) não tem caso: o braço (240 px do ombro em v 455) não chega abaixo de v ~686 com o
  //   cotovelo para fora (medido: em v 690 pedido a mão fica em 685,5 com o cotovelo 33 px para fora, < 45) — nenhuma pose do motor atinge esse limite
  if (T === 'maoBarrigaCotLimite' && em('T15') && _pose.fiel) { const A0 = { ..._pose.fiel.arms }, poe = v => Object.assign(_pose.fiel.arms, A0, lado(v, 'L')), cot = () => { const b = bracoPos(_pose.fiel.arms, -1); return -(b.cot[0] - b.mao[0]); };
    let lo = 680, hi = 690; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; poe(md); if (cot() >= 45) lo = md; else hi = md; } poe(lo); }
  if (T === 'maoBarrigaVTopo' && em('T15') && _pose.fiel) Object.assign(_pose.fiel.arms, lado(490.5, 'L'));
  // L3 a luz do 1º render (luzAtras + contraluzDe atrás dos ombros: a auréola) no 05 no lugar da luz da borda; e o LIMITE: a luz da borda MAIS a de trás dos ombros com a
  //   força escolhida (bissecção na própria medida) até o junto da cabeça passar a borda por ≤ 0,5 de luminância
  if ((T === 'luzAura' || T === 'luzAuraLimite') && em('T19') && _luzMente) { const de = () => POOLS.p.filter(m => m.visible && m.userData.luzDe === 'paulo');
    if (T === 'luzAura') { de().forEach(m => m.visible = false); luzAtras('paulo', 1); contraluzDe('paulo', 1); }
    else { // [revisão 1 · o limite] a luz antiga (atrás dos ombros) inteira e a luz da BORDA esmaecida por f: f = 1 passa (a borda satura), f = 0 é o caso luzAura (falha);
      //   bissecção em f até a borda ficar NO LIMITE logo abaixo do halo (0 < halo − borda ≤ 0,5) — o lado que falha
      const base = de(), o0 = base.map(m => m.material.opacity), poe = f => base.forEach((m, i) => m.material.opacity = o0[i] * f); luzAtras('paulo', 1); contraluzDe('paulo', 1);
      let lo = 0, hi = 1; for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; poe(md); const m = luzAura143('paulo'), d = m.halo - m.borda; if (d > 0 && d <= 0.5) { lo = md; break; } if (d > 0.5) lo = md; else hi = md; } poe(lo); } }
  testeQuebra4(T, t, em);
}
// ═════════ [147] os casos das regras próprias (auditoria147), cada uma com o caso no LIMITE EXATO (regra 140) ═════════
function testeQuebra4(T, t, em) {
  // J1 (ninguém ajoelha na 154: o caso PÕE Lídia de joelhos no T21) com a câmera BAIXA (15°); e os LIMITES: a elevação a 34,99° no tronco de Lídia e a altura 1,19 m
  const troncoL = () => { const m = cards.lidia.m; return [m.position.x, m.position.y + 0.7 * m.scale.y, m.position.z]; };
  if (['joelhoBaixo', 'joelhoLimite', 'joelhoDyLimite'].includes(T) && em('T21') && _pose.lidia) { _pose.lidia.aj = 1; _pose.lidia.solas = true; const A = troncoL();
    camAt(T === 'joelhoBaixo' ? cAng(A, 6, 6.0, 15) : T === 'joelhoLimite' ? cAng(A, 6, 6.0, 34.99) : cAng(A, 6, 1.19 / Math.sin(40 * Math.PI / 180), 40), A, 38, false); }
  // A1 (herdada, SEM exceção e acusando desde aj ≥ 0,01): o MOÇO de joelhos SEM as solas no T12; o FIEL de joelhos no T11 e no LIMITE (aj 0,01); um INTRUSO de joelhos
  //   no T12 (o moço) e no LIMITE (0,01)
  if (T === 'joelhoSemSolas' && em('T12') && _pose.moco) { _pose.moco.aj = 1; _pose.moco.solas = false; }
  if ((T === 'servoFielJoelho' || T === 'servoFielJoelhoLimite') && em('T11') && _pose.fiel) _pose.fiel.aj = T === 'servoFielJoelho' ? 1 : 0.01;
  if ((T === 'joelhoIntruso' || T === 'joelhoIntrusoLimite') && em('T12') && _pose.moco) { _pose.moco.aj = T === 'joelhoIntruso' ? 1 : 0.01; _pose.moco.solas = true; }
  // J2 a luz de Deus (no moço, T24) REDONDA (altura = largura) e no LIMITE (1,599); a peça com o centro DENTRO do quadro e no LIMITE (o centro deslizado até |x| = 1,000 exato)
  // [v155 · revisão 1] a luz da BORDA (luzLado) só existe agora no T19 (Paulo ora): no T23/T24 a luz de Deus virou o FEIXE que desce. Os casos da J2 passaram para o T19 (Paulo)
  const pecasJ = () => POOLS.p.filter(m => m.visible && m.userData.luzDe === 'paulo');
  if ((T === 'luzDisco' || T === 'luzDiscoLimite') && em('T19')) pecasJ().forEach(m => { m.userData.raz0 = null; m.scale.y = m.scale.x * (T === 'luzDisco' ? 1 : 1.599); m.updateMatrixWorld(true); });
  if ((T === 'luzNoQuadro' || T === 'luzBordaLimite') && em('T19')) { const m = pecasJ()[0]; if (m) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = m.position.clone(), alvo = T === 'luzNoQuadro' ? 0 : 1.0;
      const mv = dx => { m.position.copy(P0).addScaledVector(Rt, dx); m.updateMatrixWorld(true); return proj(m.position.x, m.position.y, m.position.z)[0]; };
      const s0 = Math.sign(mv(0)); let lo = -12, hi = 12; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (mv(md) < s0 * alvo) lo = md; else hi = md; } mv(s0 > 0 ? lo : hi); if (T === 'luzBordaLimite') { const x = mv(s0 > 0 ? lo : hi); if (Math.abs(x) > 1) mv(s0 > 0 ? hi : lo); } } }
  testeQuebra5(T, t, em);
}
// ═════════ [156] os casos das regras próprias (auditoria156), cada uma com o caso no LIMITE EXATO (regra 140) ═════════
let _pele0_156 = null;   // [156] (a L1b de 154, a PONTA do feixe, e os casos do contraste do FEIXE e da POÇA — feixeFraco, luz12Limite, pocaFraca, luzDentroLimite — saíram: não há
//   feixe nesta história; a luz de Deus do S21 é a da borda, conferida pelos casos herdados da luz da borda no S06 e pela L1)
function testeQuebra5(T, t, em) {
  // (o estado que os casos mexem volta ao original a cada quadro: as peles aqui; a PEDRA e os ídolos no reset do render)
  if (!_pele0_156) _pele0_156 = { pobre: ELENCO.pobre.pele, povo1: ELENCO.povo1.pele }; ELENCO.pobre.pele = _pele0_156.pobre; ELENCO.povo1.pele = _pele0_156.povo1;
  // I1 o ídolo do ancião PRESO na mão depois de "largam" e no LIMITE: solto UM QUADRO depois do prazo (57,68 + 0,3 = 57,98: só o 1º quadro ≥ 57,98, o 58,000, fica com ele na mão)
  const naMao = i => { const [k, sd] = IDL_DONO[i], I = IDOLOS[i], Hm = maoW(k, sd); ancora(I, ...IDL_GRIP, naFrente(Hm, [k]), '#ffffff'); segura('ídolo', k, sd, ptAdereco(I, ...IDL_GRIP), COR_IDOLO); };
  if (T === 'idoloPreso' && em('S21') && t >= 57.98) naMao(1);
  if (T === 'idoloPresoLimite' && em('S21') && t >= 57.98 - 1e-6 && t < 57.98 + 1 / 30) naMao(1);
  // I1 o ídolo do homem de ocre JÁ fora da mão antes de "largam" e no LIMITE (só o último quadro antes de 57,12, o 57,100)
  const tiraMao = i => { const k = IDL_DONO[i][0]; for (let j = _segura.length - 1; j >= 0; j--) if (_segura[j].nome === 'ídolo' && _segura[j].dono === k) _segura.splice(j, 1); };
  if (T === 'idoloCedo' && em('S21') && t < 57.12) tiraMao(0);
  if (T === 'idoloCedoLimite' && em('S21') && t >= 57.10 - 1e-6 && t < 57.12) tiraMao(0);
  // I1 [r1fix2] o ídolo FORA do chão onde caiu (erguido 0,2 m) e no LIMITE (0,0301 m)
  const ergueI = (i, d) => { const A = IDOLOS[i]; A.m.position.y += d; A.m.updateMatrixWorld(true); };
  if (T === 'idoloFora' && em('S21') && t >= 58.4) ergueI(0, 0.2);
  if (T === 'idoloForaLimite' && em('S21') && t >= 58.4) ergueI(0, 0.0301);
  // I2 (fora) [r1fix2] um ÍDOLO no quadro de um plano de JESUS (S26: posto ao lado dele, como o pedestal era) e no LIMITE: empurrado para o lado até a borda dele ficar só 0,1%
  //   [r2fix] posto 0,9 m à DIREITA DA TELA de Jesus (no vetor direito da câmera): com a câmera do S26 refeita (Jesus à esquerda) o −0,9 m no x do mundo caía fora do quadro e o caso não testava nada
  //   DENTRO do quadro (bissecção)
  if ((T === 'idoloNoS26' || T === 'idoloNoS26Limite') && em('S26')) { const A = IDOLOS[0], Rc = V3(1, 0, 0).applyQuaternion(cam.quaternion); Rc.y = 0; Rc.normalize(); poeAdereco(A, V3(JX[0], 0.33, JX[1]).addScaledVector(Rc, 0.9), '#ffffff'); A.m.visible = true; A.m.updateMatrixWorld(true); const P0 = A.m.position.clone();
    if (T === 'idoloNoS26Limite') { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); Rt.y = 0; Rt.normalize(); const c0 = caixaTela([A.m]), sd = c0 && c0.x0 + c0.x1 < 0 ? -1 : 1;
      const mv = d => { A.m.position.copy(P0).addScaledVector(Rt, sd * d); A.m.updateMatrixWorld(true); const c = caixaTela([A.m]); return c ? (sd < 0 ? c.x1 : c.x0) : sd * 9; };
      let lo = 0, hi = 8; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2, e = mv(md); if (sd < 0 ? e > -1 + 0.001 : e < 1 - 0.001) lo = md; else hi = md; } mv(lo); } }
  // I2 (dentro) [r1fix2] o ÍDOLO do homem de ocre cortado na borda no S21 (a câmera deslizada 1,2 m para a direita: os ídolos caídos à esquerda saem pela borda) e no LIMITE
  //   (deslizada até a folga dele ficar em 2,000%: bissecção na própria medida)
  if ((T === 'idoloCortado' || T === 'idoloCortadoLimite') && em('S21')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), L0 = _alvo.clone();
    const mv = dx => { cam.position.copy(P0).addScaledVector(Rt, dx); cam.lookAt(L0.clone().addScaledVector(Rt, dx)); cam.updateMatrixWorld(true); const c = caixaTela([IDOLOS[0].m]); return c ? folga156(c) : -9; };
    if (T === 'idoloCortado') mv(1.2); else { let lo = 0, hi = 3; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (mv(md) > I2_B) lo = md; else hi = md; } mv(hi); } }
  // I3 (a OBJETO DO VERBO herdada) o ídolo do ancião PEQUENO (escala 0,5) e no LIMITE (a escala até a altura ficar logo abaixo de 10%: bissecção na própria medida)
  if ((T === 'idoloPequeno' || T === 'idoloPequenoLimite') && em('S21')) { const A = IDOLOS[1], alt = altIdolo(1), poe = k => { A.m.scale.setScalar(k); A.m.updateMatrixWorld(true); return alt(); };
    if (T === 'idoloPequeno') poe(0.5); else { let lo = 0.3, hi = 1.5; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (poe(md) < 0.10) lo = md; else hi = md; } poe(lo); } }
  // P1 quem larga os ídolos com a pele ESCURA e no LIMITE: o tom mais claro da pele do homem de ocre (bissecção) com a luminância AINDA abaixo da média (a média inclui ele: o limite é
  //   a luminância dos outros ÷ 12)
  if ((T === 'peleIdolo' || T === 'peleIdoloLimite') && em('S21')) { if (T === 'peleIdolo') ELENCO.pobre.pele = '#5a3a22';
    else { const c0 = [1, 3, 5].map(i => parseInt(_pele0_156.pobre.slice(i, i + 2), 16)), outras = ELENCO_156.filter(k => k !== 'pobre').reduce((s, k) => s + lumHex156(ELENCO[k].pele), 0), lim = outras / (ELENCO_156.length - 1);
      const tom = f => '#' + c0.map(v => Math.min(255, Math.round(v * f)).toString(16).padStart(2, '0')).join(''); let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (lumHex156(tom(md)) < lim) lo = md; else hi = md; } ELENCO.pobre.pele = tom(lo); } }
  // L1 a luz de Deus no S21 (a luz da BORDA no ancião, medida no desenho): APAGADA depois de "deus" (as peças escondidas) e no LIMITE (força 0,0499); ACESA antes de "deus" (0,3)
  //   e no LIMITE (0,05 exata); não plena no fim (0,8) e no LIMITE (0,9989)
  const pecasD = () => POOLS.p.filter(m => m.visible && m.userData.luzDe === 'povo1');
  const forca = f => { pecasD().forEach(m => m.visible = false); luzLado('povo1', f, 1, LUZ_ATR_J); };
  if (!_semBrilho && em('S21') && t >= L1_T1) { if (T === 'deusApagada') pecasD().forEach(m => m.visible = false); if (T === 'deusApagadaLimite') forca(0.0499); }
  if (!_semBrilho && em('S21') && t < L1_T0) { if (T === 'deusCedo') forca(0.3); if (T === 'deusCedoLimite') forca(L1_MIN); }
  if (!_semBrilho && em('S21') && t >= L1_PT) { if (T === 'deusFraca') forca(0.8); if (T === 'deusFracaLimite') forca(0.9989); }
  // H1 o PICO de brilho na CRISTA (o de 154): a câmera do S21 baixada (elevação 3°: o horizonte e o morro no quadro), SEM os feixes e SEM os cartões; uma peça de luz na crista
  //   (95 m à frente, 6 m de altura, 20 × 6 m) forte (opacidade 1) e no LIMITE (bissecção na opacidade até a diferença ficar em [9,99; 10,00]); a referência clara fora da faixa
//   é uma peça de luz no chão, 4 m à frente da câmera (o papel da poça no caso de 154)
  if (!_semBrilho && em('S21') && (T === 'cristaPico' || T === 'cristaLimite')) { const al = [IDX[0] - 0.45, 1.0, IDX[1]]; camAt(cAng(al, -14, 6.6, 3), al, 38, false);
    POOLS.p.forEach(q => { if (q.userData.luzDe === 'povo1') q.visible = false; }); cards.povo1.m.visible = false; cards.pobre.m.visible = false; nuvensDoPlano(); ceu.position.copy(cam.position);
    const fw = cam.getWorldDirection(V3(0, 0, 0)); fw.y = 0; fw.normalize(); const A = cam.position.clone().addScaledVector(fw, H1_DIST), m = glowT('p', A.x, 6, A.z, 20, 1, 6);
    { const B = cam.position.clone().addScaledVector(fw, 4); glowT('p', B.x, 0.05, B.z, 2.0, 0.4, 2.0); }   // [156] a REFERÊNCIA clara fora da faixa (a poça de 154 não existe aqui: sem ela o quadro já falhava antes da peça na crista e o caso não tinha limite)
    if (T === 'cristaLimite' && m) { let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; m.material.opacity = md; const r = picoCrista156(); if (!r) break; if (r.dif > H1_D) lo = md; else hi = md; } m.material.opacity = hi; } }
  // I4 [r1fix2 · bloqueante 1] (a) o ídolo do ancião levado para o lado da LUZ (à direita do contorno do homem de ocre) e no LIMITE (a borda direita dele EXATAMENTE no contorno:
  //   bissecção até x1 − xe ∈ [0; 1e-6]); (b) o homem de ocre SEM se virar (look 0) e no LIMITE (0,2999); (c) o ídolo do ancião junto da palma do homem de ocre e no LIMITE
  //   (afastado na tela até a distância ficar logo abaixo de 5%: bissecção na própria medida)
  const xeI4 = k => { const e = poseCartao(k, I4_U, 700); return proj(e.x, e.y, e.z)[0]; };
  if ((T === 'idolosLuz' || T === 'idolosLuzLimite') && em('S21') && t >= I4_T - 1e-6) { const A = IDOLOS[1], Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = A.m.position.clone(), xe = xeI4('pobre');
    const mv = d => { A.m.position.copy(P0).addScaledVector(Rt, d); A.m.updateMatrixWorld(true); return caixaTela([A.m]).x1 - xe; };
    if (T === 'idolosLuz') mv(2.0); else { let lo = 0, hi = 4; for (let i = 0; i < 80; i++) { const md = (lo + hi) / 2; if (mv(md) < 0) lo = md; else hi = md; } mv(hi); } }
  if ((T === 'naoVira' || T === 'naoViraLimite') && em('S21') && t >= I4_T - 1e-6 && _pose.pobre) _pose.pobre.look = T === 'naoVira' ? 0 : I4_LOOK - 0.0001;
  if ((T === 'maoIdolos' || T === 'maoIdolosLimite') && em('S21') && t >= I4_TP - 1e-6 && t < I4_T) { const A = IDOLOS[1]; ancora(A, ...IDL_GRIP, naFrente(maoW('pobre', 1), ['pobre']), '#ffffff');
    if (T === 'maoIdolosLimite') { const Rt = V3(0, 1, 0).applyQuaternion(cam.quaternion), P0 = A.m.position.clone(), Hm = maoW('pobre', 1), q = proj(Hm.x, Hm.y, Hm.z), hx = (q[0] + 1) / 2 * W, hy = (1 - q[1]) / 2 * H;
      const dist = () => { const c = caixaTela([A.m]), x0 = (c.x0 + 1) / 2 * W, x1 = (c.x1 + 1) / 2 * W, y0 = (1 - c.y1) / 2 * H, y1 = (1 - c.y0) / 2 * H; return Math.hypot(Math.max(x0 - hx, 0, hx - x1), Math.max(y0 - hy, 0, hy - y1)) / W; };
      const mv = d => { A.m.position.copy(P0).addScaledVector(Rt, d); A.m.updateMatrixWorld(true); return dist(); };
      let lo = 0, hi = 3; for (let i = 0; i < 80; i++) { const md = (lo + hi) / 2; if (mv(md) < I4_M - 1e-5) lo = md; else hi = md; } mv(lo); } }   // (4,999%: o 1º valor de 3 casas abaixo de 5%)
  // H1 [r1fix2 · bloqueante 2] no S26: a luz de Jesus de ANTES (a luzLado de 147, alta: o pico no canto de cima, na crista — o quadro reprovado na r1b); no S26 e no S27, uma
  //   peça de luz NA FAIXA da crista (12 × 3 m, opacidade 1, 30 m à frente no raio da câmera para o meio da faixa visível) no quadro de verdade e no LIMITE (bissecção na opacidade até a diferença ficar em
  //   [9,99; 10,00]: a referência é o próprio pico da luz de Jesus, nenhuma peça artificial)
  if (!_semBrilho && T === 'jesusSol' && em('S26')) { POOLS.p.forEach(q => { if (q.userData.luzDe === 'jesus') q.visible = false; }); luzLado('jesus', _jesusLuz156, LUZ_LADO, LUZ_ATR_J); glowSemChao(); }
  if (!_semBrilho && (em('S26') || em('S27')) && ['cristaPico26', 'cristaLimite26', 'cristaPico27', 'cristaLimite27'].includes(T) && T.endsWith(_cena.slice(1, 3))) {
    nuvensDoPlano(); for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0); ceu.position.copy(cam.position);   // (o estado do quadro FINAL antes de medir)
    const fw = cam.getWorldDirection(V3(0, 0, 0)); fw.y = 0; fw.normalize(); const A = cam.position.clone().addScaledVector(fw, H1_DIST), fx = faixaCrista156();
    // a peça no MEIO da parte da faixa que está DENTRO do quadro (no S27 a câmera alta só mostra a beirada de baixo da faixa)
    //   (no S27 o que a faixa mostra é o CHÃO longe, abaixo da crista: a peça vai no raio da câmera para o meio da faixa visível, 30 m à frente, acima do chão)
    const yAlvo = (Math.max(fx[0], -1) + Math.min(fx[1], 1)) / 2, dr = V3(0, yAlvo, 0.5).unproject(cam).sub(cam.position).normalize(), A2 = cam.position.clone().addScaledVector(dr, 30);
    const m = glowT('p', A2.x, A2.y, A2.z, 12, 1, 3);
    if (T.startsWith('cristaLimite') && m) { let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; m.material.opacity = md; const r = picoCrista156(); if (!r) break; if (r.dif > H1_D) lo = md; else hi = md; } m.material.opacity = hi; } }
  // J2V [r2 · bloqueante 1] a forma VISÍVEL da luz de Jesus: (a) o quadro REPROVADO na r2 (a câmera da r2, com Jesus no meio, e a luzOmbroR2_156) — redonda na tela; (b) a luz
  //   atual com as peças ACHATADAS (scale.y × s) e no LIMITE: bissecção em s até a menor razão visível ficar logo abaixo de 1,6 (1,5999)
  const fixa = () => { nuvensDoPlano(); for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0); ceu.position.copy(cam.position); };
  if (!_semBrilho && T === 'j2vRedonda' && em('S26')) { const a = [JX[0], 1.0, JX[1]]; camMove(t, 66.40, 68.35, cAng(a, -10, 6.2, 16), cAng(a, -8, 6.0, 14), a, a, 36);
    POOLS.p.forEach(q => { if (q.userData.luzDe === 'jesus') q.visible = false; }); luzOmbroR2_156('jesus', _jesusLuz156, LUZ_LADO, LUZ_ATR_J); glowSemChao(); }
  if (!_semBrilho && T === 'j2vLimite' && em('S26') && t >= 67.9) { fixa(); const ps = POOLS.p.filter(q => q.visible && q.userData.luzDe === 'jesus'), y0 = ps.map(q => q.scale.y);
    const raz = f => { ps.forEach((q, i) => { q.scale.y = y0[i] * f; q.updateMatrixWorld(true); }); return Math.min(...formaLuz156(LUZ_LADO).map(r => r.raz)); };   // (as peças ACHATADAS: a razão cai contínua)
    let lo = 0.3, hi = 1; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (raz(md) >= J2_RAZ - 5e-5) hi = md; else lo = md; } raz(lo); }   // (1,5999: o 1º valor de 4 casas abaixo de 1,6)
  // T1 Jesus SEM a mão no ombro do fiel no S27 e no LIMITE: no S19 a mão de Lídia chega UM QUADRO depois do prazo ("acolheram" acaba em 54,68 + 0,3: o 1º quadro ≥ 54,98 é o 55,000)
  if (T === 'toqueFalta' && em('S27')) _ombros143 = _ombros143.filter(o => o.quem !== 'jesus');
  if (T === 'toqueLimite' && em('S19') && t >= 54.98 - 1e-6 && t < 54.98 + 1 / 30) _ombros143 = _ombros143.filter(o => o.quem !== 'lidia');
  // R1 a luz de Jesus ACESA antes de "deus" (a luz da borda com força 0,5) e no LIMITE (0,05); FRACA depois de "ressuscita" (as peças × 0,5) e no LIMITE (× 0,9989); o rosto
  //   BAIXO depois de "ressuscita" (ergue 0, queixo 0,22) e no LIMITE (ergue 0,1999)
  if (!_semBrilho && em('S26')) { const pecasJ = () => POOLS.p.filter(m => m.visible && m.userData.luzDe === 'jesus');
    if (t < R1_T0 && (T === 'jesusCedo' || T === 'jesusCedoLimite')) luzOmbro156('jesus', T === 'jesusCedo' ? 0.5 : L1_MIN, LUZ_LADO, LUZ_ATR_J);
    if (t >= R1_T1 - 1e-6 && (T === 'jesusFraca' || T === 'jesusFracaLimite')) pecasJ().forEach(m => m.material.opacity *= T === 'jesusFraca' ? 0.5 : 0.9989);
    if (t >= R1_T1 - 1e-6 && _pose.jesus) { if (T === 'jesusBaixo') { _pose.jesus.ergue = 0; _pose.jesus.queixo = 0.22; } if (T === 'jesusBaixoLimite') _pose.jesus.ergue = 0.1999; } }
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
