// 169 · 1 Reis 17,8-16 — ELIAS e a VIÚVA DE SAREPTA: a farinha e o azeite que não acabam (narração 166_viuva-de-sarepta-elias.mp3, 74,16 s) — estilo Cartoon 3D. Entrega: video/v170.
//   Sobre a ESTRUTURA de 153-chamado-abraao (v154, aprovada: base107 + partes, as auditorias herdadas de 107/110/124/128/129/127/135 e a A9 de objeto inteiro longe das
//   bordas), nos tempos CONFERIDOS desta narração (o JSON corrigido pelas pausas do silencedetect: partes/tempos_169.json; o whisper.cpp medium no log).
//   Um lugar só, longe dos herdados (x = 5000): SAREPTA — a muralha com a PORTA DA CIDADE à esquerda, a casa da viúva à direita (o banco de pedra com o POTE de farinha e a
//   BOTIJA de azeite junto da porta, o FORNO de barro com a chapa), o monte de LENHA seca junto da porta da cidade, o chão RACHADO da seca e os arbustos secos.
//   Deus não é citado na narração: nenhuma luz divina aparece (nada de disco, sol ou auréola). O milagre se vê no POTE que continua CHEIO e na BOTIJA que continua vertendo.
// Sem texto, letras ou números. Nada de violência, nada sensual, nenhuma morte nem doença (a narração não fala do filho doente). Pobreza sem estereótipo: roupas
//   simples e limpas, a casa inteira; a seca se vê no chão rachado e nos arbustos secos, não no corpo de ninguém. Peles variadas; ninguém aqui é "mau".
// Regras próprias [169] (p_audit169.js, casos em partes/testes.sh, cada uma com o caso que falha e o caso no LIMITE EXATO): S1 o objeto carregado fica ENTRE AS MÃOS
//   (lenha, pote, pão, botija: ≤ 3% da largura), S2 objeto-chave INTEIRO a ≥ 5% das bordas (pote, botija, lenha, forno: a A9 de 153), S3 objeto POUSADO nunca flutua
//   (a base dele a ≤ 2 cm do apoio), S4 o POTE: quase vazio até o milagre e CHEIO depois (o nível da farinha por plano), S5 o fio de AZEITE desce na vertical (≥ 70%) do bico
//   até a tigela e o bico fica a ≥ 1 largura de cabeça do rosto, S6 a TROCA DE DIA (o céu do 24 de dia para a tarde dourada e o corte para a manhã) sem salto de céu
//   cinza: max−min ≥ 25 em toda a rampa, S7 TELEPORTE no corte (a TP de 159), S8 quem ANDA anda de verdade (≥ 0,4 m/s com o passo: a A6 de 153), S9 PELES variadas no
//   grupo (a A7 de 153).

import * as THREE from './vendor/three.module.js';
import { drawRobed, INK, desenhaSaco } from './toon2.js';

const W = 1080, H = 1920, DUR = 74.96;   // [169] áudio (74,16) + respiro de 0,8 s do render.sh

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
// ═════════ [135] a PADIOLA (o esquife de Naim) = o CATRE em 2D de 084/101/105/110 (CAMA2D, já aprovado: regras 1/2/53/57/178), no traço e na paleta dos cartões, visto do
//   alto em 3/4, com o TRONCO do JOVEM desenhado pelo drawRobed girando em torno do QUADRIL (deitado −84° → sentado 0°: "o menino senta", o mesmo giro aprovado do servo
//   de 105). Mudanças de 105 → 135 (regra 191: nada de recurso novo; só peças tiradas e cores trocadas, mais as duas VARAS feitas com o MESMO retângulo arredondado
//   dos pés e da cabeceira que saíram):
//   · sem a cabeceira, sem os pés, sem o banquinho com a jarra e a tigela (uma padiola é carregada: nada de móvel de quarto);
//   · o estrado vira a TÁBUA de madeira, e as duas VARAS saem pelas pontas (onde as mãos dos carregadores seguram: VARA_E / VARA_D);
//   · a coberta azul vira o LENÇOL CLARO sobre as pernas (o jovem envolto: rosto sereno, olhos fechados, como dormindo; nada de palidez, nada de caixão escuro);
//   · o cartão desenhado é ELENCO.jovem (túnica clara) e o desenho pode ficar VAZIO (est.vazio: o jovem já desceu; o lençol fica na tábua);
//   · a padiola é posta onde está (est.P, o ponto de baixo do desenho), não num ponto fixo do quarto.
//   · [rev. 1] a padiola é DESCIDA ao chão depois de "para" (fora do quadro, no 09: PAD_CHAO); o jovem SENTA nela, já no chão, e DESCE dela (est.ergue 0→1:
//     o quadril sobe para a altura de quem está de pé e o tronco passa para TRÁS da borda de lá do tampo; o lençol se desfaz e fica jogado sobre a tábua)
//   · [rev. 1] a escala: o desenho do jovem na padiola (CAMA_F = 2,25 px por unidade do cartão × CAMA_PX) é a MESMA do cartão jovem (0,002 × ESC.jovem = 0,9): o quadril
//     (o pivô) 120 px mais para a direita no tampo (a cabeça deitada no travesseiro) e o lençol junto
const CAMA_F = 2.25, CAMA_OFF = canvas(1800, 2250), CAMA_PX = 0.0008, ESC_JOVEM = CAMA_F * CAMA_PX / 0.002, PIV_X = 1450;   // [135 rev. 1] a tábua com 1,73 m (o jovem deitado cabe nela)
const CAMA_W = 2840, CAMA_OX = 120;   // [135 rev. 1] as VARAS CURTAS (2,26 m de ponta a ponta, 0,15 m além do tampo): a padiola INTEIRA com os dois carregadores cabe no quadro (regra 62)
const VARA_E = [70, 1868], VARA_D = [CAMA_W - 70, 1868];   // as pontas da vara da FRENTE (a de baixo no desenho), onde as mãos seguram (px do desenho)
const ERGUE_DY = 279, ERGUE_CLIP = 1240, ERGUE_DX = -150, ERGUE_SC = 0.85;   // (e vai para o MEIO do tampo, um passo para trás: 85% do tamanho, como quem está na linha da mãe e de Jesus)   // (est.ergue) o quadril sobe 279 px (0,22 m: do tampo no chão à altura do quadril de pé) e o recorte de baixo vai até a borda de LÁ do tampo
// o lençol: k = 0 o volume das pernas; k = 1 desfeito, baixo, jogado sobre a tábua até cobrir metade do travesseiro (nada de retângulo branco, nada de "bilhete")
//   [135 · revisão 2] k = 1 ACHATADO (a borda de cima em y 1580–1610, não mais 1420–1500, logo abaixo do travesseiro): vazio, ele não tem mais a forma de pernas
function lencol(g, k) { const L = (a, b) => a + (b - a) * k;   /* (o começo do volume em 1330: o quadril em PIV_X = 1450) */
  g.beginPath(); g.moveTo(L(1330, 520), L(1330, 1610)); g.quadraticCurveTo(L(1800, 1150), L(1230, 1580), 2380, L(1300, 1600));
  g.lineTo(2330, L(1730, 1745)); g.quadraticCurveTo(1800, L(1800, 1790), L(1320, 500), L(1720, 1700));
  g.quadraticCurveTo(L(1250, 440), L(1530, 1660), L(1330, 520), L(1330, 1610)); g.closePath();
  g.fillStyle = '#f4eee2'; g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(150,120,80,.5)'; g.lineWidth = 10;
  for (const [a, b] of [[1450, 1350], [1780, 1320], [2080, 1330]]) { const a1 = L(a, a - 620), b1 = L(b, 1650); g.beginPath(); g.moveTo(a1, b1); g.quadraticCurveTo(a1 + L(60, 160), L(1520, 1690), a1 + L(20, 90), L(1700, 1735)); g.stroke(); } }
function desenhaCama(g, est) { const { th, p } = est, ki = est.vazio ? 1 : (est.ergue || 0);
  g.clearRect(0, 0, CAMA_W, 2200); g.lineJoin = 'round';
  // as duas VARAS de madeira, de ponta a ponta (a de trás mais alta: vista do alto)
  for (const y of [1792, 1840]) { g.beginPath(); g.roundRect(40, y, CAMA_W - 80, 56, 28); g.fillStyle = '#8a5a30'; g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke(); }
  g.save(); g.translate(CAMA_OX, 0);   // (o resto, no lugar do desenho de 105)
  // a TÁBUA (o estrado da CAMA2D, sem os pés)
  g.beginPath(); g.moveTo(220, 1760); g.lineTo(2380, 1760); g.lineTo(2380, 1880); g.lineTo(220, 1880); g.closePath(); g.fillStyle = '#9a6a3a'; g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.stroke();
  const leito = () => { g.beginPath(); g.moveTo(140, 1240); g.lineTo(2460, 1240); g.lineTo(2380, 1760); g.lineTo(220, 1760); g.closePath(); };
  leito(); g.fillStyle = '#d8b888'; g.fill(); g.stroke();   // o tampo de madeira clara
  // o travesseiro CREME (o de 105: nada de vermelho junto do corpo)
  g.beginPath(); g.ellipse(470, 1430, 230, 120, 0, 0, 7);
  { const gr = g.createRadialGradient(420, 1385, 20, 470, 1430, 250); gr.addColorStop(0, '#fffaf0'); gr.addColorStop(0.55, '#f3e6cc'); gr.addColorStop(1, '#d9c6a0'); g.fillStyle = gr; }
  g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(140,112,70,.5)'; g.lineWidth = 8; g.beginPath(); g.moveTo(300, 1470); g.quadraticCurveTo(470, 1500, 640, 1462); g.stroke();
  g.beginPath(); g.moveTo(340, 1395); g.quadraticCurveTo(380, 1420, 360, 1450); g.stroke();
  if (!est.vazio) { const o = CAMA_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, 1800, 2250); o.scale(CAMA_F, CAMA_F); o.translate(100, 0); drawRobed(o, { ...p, semSombra: true }, ELENCO.jovem); o.setTransform(1, 0, 0, 1, 0, 0);
    // (ergue = 0) o tronco gira no quadril, recortado logo abaixo dele; (ergue > 0) já sentado (th ≈ 0), o quadril SOBE e o recorte de baixo sobe até a borda de lá do tampo
    const yq = 1500 - ERGUE_DY * ki, yc = ki > 0 ? 1540 + (ERGUE_CLIP - 1540) * ki : null;
    g.save(); if (yc !== null) { g.beginPath(); g.rect(-200, 0, 3000, yc); g.clip(); }
    g.translate(PIV_X + ERGUE_DX * ki, yq); g.rotate(th); if (ki > 0) g.scale(1 - (1 - ERGUE_SC) * ki, 1 - (1 - ERGUE_SC) * ki); if (yc === null) { g.beginPath(); g.rect(-1000, -1700, 2000, 1700 + 40); g.clip(); } g.drawImage(CAMA_OFF, -400 * CAMA_F, -700 * CAMA_F); g.restore(); }
  // o LENÇOL claro sobre as pernas, com as dobras (a forma da coberta de 105); desfeito quando ele desce
  lencol(g, est.lencol ?? ki);   // [135 · revisão 2] (est.lencol: o lençol se desfaz enquanto ele se levanta no 11, com o desenho do jovem já vazio)
  g.restore(); }
const CAMA2D = mkAdereco(CAMA_W, 2200, desenhaCama, CAMA_PX);
// o ponto (u, v) do DESENHO do cartão, dentro da padiola desenhada, para o ângulo do tronco th (px da padiola)
const camaPx = (u, v, th, ki = 0) => { const sc = 1 - (1 - ERGUE_SC) * ki, ox = sc * CAMA_F * (u - 300), oy = sc * CAMA_F * (v - 700); return [CAMA_OX + PIV_X + ERGUE_DX * ki + ox * Math.cos(th) - oy * Math.sin(th), 1500 - ERGUE_DY * ki + ox * Math.sin(th) + oy * Math.cos(th)]; };
let _cama = null;
// est = { th, p, P (o ponto do mundo onde fica a borda de baixo do desenho), vazio }
function catre(est, luzc) { const A = CAMA2D, key = JSON.stringify([+est.th.toFixed(3), est.p.e, est.p.blink, +(est.p.look || 0).toFixed(2), +(est.p.armL || 0).toFixed(3), +(est.p.armR || 0).toFixed(3), +(est.p.bendL || 0).toFixed(3), +(est.p.bendR || 0).toFixed(3), !!est.p.manchas, !!est.vazio, !!est.p.talk, +(est.ergue || 0).toFixed(3), +(est.lencol ?? -1).toFixed(3)]);
  if (A.key !== key) { A.g.clearRect(0, 0, CAMA_W, 2200); A.desenha(A.g, est); A.t.needsUpdate = true; A.key = key; }
  const U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), C = (est.P || CAMA_P).clone().addScaledVector(U0, A.hpx / 2 * A.pxm);
  A.m.visible = true; A.m.position.copy(C); A.m.quaternion.copy(cam.quaternion); A.m.material.color.set(luzc); A.m.updateMatrixWorld(); _cama = { th: est.th, p: est.p, vazio: !!est.vazio, ki: est.ergue || 0 }; }
// o PEITO do jovem desenhado na padiola, no mundo (o destino da luz)
const peitoCama = () => { const [x, y] = camaPx(300, 560, _cama.th, _cama.ki); return ptAdereco(CAMA2D, x, y); };
// o brilho atrás do peito desenhado (atrás do plano do desenho: sai pelas bordas do tronco; a cor do desenho nunca muda: regra 194)
let _brilhoCama = false;
function brilhoCama(kk) { if (kk <= 0.01 || !_cama) return; const P = atras(peitoCama(), 0.08);
  glowT('q', P.x, P.y, P.z, 0.75, 0.9 * kk, 0.8); glowT('q', P.x, P.y - 0.05, P.z, 1.1, 0.45 * kk, 1.1); if (kk > 0.25) _brilhoCama = true; }
// ——— a CASA DO CENTURIÃO em Cafarnaum (x = 1600), de dia: o chão de terra batida, a casa grande de barro claro com a PORTA (vão escuro), oliveiras, arbustos,
//     a muralha da cidade e os morros ao fundo (o visual da aldeia de 087/099) ———
const CASA_C = [HX - 8.6, -3.6, 9.0, 2.9, 4.2, '#ead6b0'];   // [135] a casa de 105 8 m para a esquerda: a quina da frente passava atrás da cabeça da mãe no 02 (regra 109)   // (x, z, largura, altura, fundo, cor): a frente em z = −1,5
const PORTA_C = V3(HX - 10.3, 0, -1.48);   // [135] a porta vai junto com a casa
const TORRES_HON = new URLSearchParams(location.search).get('teste') === 'arestaTorre';
const MURO_L = new URLSearchParams(location.search).get('teste') === 'muroPonta' ? 64 : 130;   // [revisão v111 3 · regra 109] a muralha LONGA (as pontas fora de todo quadro); o caso muroPonta devolve a de 64 m (a ponta atrás da cabeça do d4 no 09)
//   // [110 · regra 109] a muralha de Tiro SEM as torres (as quinas atravessavam as cabeças); só o caso de teste as devolve
{ add(scene, new THREE.Mesh(box(60, 0.06, 60), toon('#ffffff', { map: terraTx('#d8bc88', 12) })), HX, 0, -6, 0);
  { const [x, z, w, h, d, c] = CASA_C; add(scene, new THREE.Mesh(box(w, h, d), toon(c)), x, h / 2, z, 0.04); add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, h + 0.1, z, 0.03); }   // [revisão v111 · regra 68] a casa da cananeia SEM as janelas pintadas (a fatia de janela na borda do 22)
  add(scene, new THREE.Mesh(box(1.3, 2.3, 0.05), new THREE.MeshBasicMaterial({ color: '#3a2418' })), PORTA_C.x, 1.15, PORTA_C.z, 0);
  add(scene, new THREE.Mesh(box(1.6, 0.16, 0.2), toon('#8a5a34')), PORTA_C.x, 2.36, PORTA_C.z + 0.05, 0.02);   // a verga de madeira
  morros(HX, -80, 6, 170); cidade(TORRES_HON ? HX + 4 : HX - 12, -30, 1.0, MURO_L, TORRES_HON, TORRES_HON);   // [revisão v111] o portão em HX − 12 (longe da rua), a muralha mais longa
  oliveira(HX - 10.5, -4.0, 1.05); oliveira(HX + 20.5, -6.0, 1.1); /* [135] a oliveira longe de onde ficam os discípulos (12: a copa atrás das cabeças) */ arbusto(HX + 5.2, -1.2, 1.1); arbusto(HX - 6.6, -1.0, 1.0); }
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
// ——— [135] ELENCO: JESUS, PEDRO e d3 (os MESMOS cartões de 124/129: Jesus e os discípulos), a VIÚVA de Naim (o véu escuro do luto, de 110: a cananeia com
//     capuz; aqui em tons sóbrios), o JOVEM (o filho: túnica CLARA, sem barba; na padiola é o mesmo cartão desenhado deitado), os dois CARREGADORES (am2 atrás e
//     homem na frente, os cartões de 107), duas pessoas do cortejo (a1, de véu, e o velho), a "galera" que vem com Jesus (am1 e anc1) e, na estrada da Judeia, a3 e a2.
//     Os outros cartões herdados ficam definidos (a auditoria herdada os conhece) e nunca aparecem ———
const ELENCO = {
  viuva: { pele: '#c99a72', manto: '#5a4a6a', barra: '#3a3048', faixa: '#3a3048', cabelo: '#1e1612', estilo: 'curto', capuz: '#2c3a5a', cilios: true },   // [135] o véu escuro do luto (o cabelo todo sob o véu: nada de mecha comprida junto das mãos, regra 199)
  jovem: { pele: '#d9a87e', manto: '#ece4d2', faixa: '#c8b48a', cabelo: '#3a2418', estilo: 'curto' },   // [135] o filho: túnica clara (o lençol), sem barba
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },   // [124] o Pedro de 035/044/077/111 (27 histórias)
  cana: { pele: '#c08a62', manto: '#7a2f78', barra: '#f2c230', faixa: '#f2c230', cabelo: '#1e1612', estilo: 'longo', capuz: '#e8823a', cilios: true },
  filha: { pele: '#c08a62', manto: '#f2d68a', faixa: '#7a2f78', cabelo: '#1e1612', estilo: 'longo', cilios: true },
  d1: { pele: '#d9a87e', manto: '#4f78b0', faixa: '#e8d8b0', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  d4: { pele: '#b98a62', manto: '#b8642e', faixa: '#e8dcc0', cabelo: '#1e1612', estilo: 'curto' },
  isaias: { pele: '#d9a87e', manto: '#3a6a9a', barra: '#e6d3b0', faixa: '#8a5a2a', cabelo: '#3a2418', estilo: 'curto' },
  homem: { pele: '#c99a72', manto: '#2f8a86', faixa: '#e8d8b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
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
const HD = { jesus: 2.4, pedro: 2.0, d3: 2.0, d4: 2.0, merc: 2.4, viuva: 2.4, jovem: 2.2, homem: 1.6, am2: 1.6, am1: 1.6, anc1: 1.6, velho: 1.6, a2: 1.6, a3: 1.6, cana: 1.2, filha: 1.2, d1: 1.2, isaias: 1.2, vend: 1.2, d5: 1.6, a1: 1.6 };   // [124] os quatro da história em alta
// ——— [169] ELENCO desta história (os herdados ficam definidos: a auditoria herdada os conhece; nunca aparecem) ———
//   ELIAS (o profeta: manto de pelo castanho, cinto de couro, barba e cabelo escuros, o turbante de PANO de 153 — as voltas cruzadas em V, SEM o nó em disco contornado na
//   frente: o achado do v154), a VIÚVA (véu lilás-acinzentado, manto azul-ardósia: sóbrio, limpo) e o FILHO (um menino, escala 0,72, túnica ocre, sem véu).
//   As peles variam: Elias o mais moreno, a viúva no meio, o menino o mais claro (≥ 12 de luminância entre eles).
Object.assign(ELENCO, {
  elias: { pele: '#b07e58', manto: '#7a5636', barra: '#5a3e26', faixa: '#3a2a1a', cabelo: '#2a1d16', estilo: 'longo', barba: '#2a1d16', turbante: '#e8dcc0', turbantePano: '#e8dcc0' },   /* (turbante: a mesma cor, para a AUDIT medir o topo e os pixels da peça; o desenho é o turbantePano) */
  viuva: { pele: '#c99a72', manto: '#3e5480', barra: '#e8d8b0', faixa: '#8a6a40', cabelo: '#2a1d16', estilo: 'longo', capuz: '#b4a4c4', cilios: true },
  filho: { pele: '#e0b088', manto: '#7a3e46', faixa: '#5a3420', cabelo: '#2a1d16', estilo: 'curto' },
});
Object.assign(HD, { elias: 2.4, viuva: 2.4, filho: 2.0 });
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
const MIG_MESA = Array.from({ length: 8 }, (_, i) => ({ t0: 40.30 + MIG_DT[i], x: MESA_Q.x + [0.17, 0.30, 0.21, 0.27, 0.19, 0.32, 0.24, 0.28][i], vx: [0, 0.03, -0.01, 0.02, 0, 0.02, 0.01, -0.02][i], dz: 0.03 + 0.14 * rnd(i * 5 + 2), come: 41.85 + i * 0.16 }   /* [119] o plano é 0,5 s mais curto: a última some em 42,97, antes do corte (43,15) */));   // espalhadas em x e em z, cada uma com um desvio de lado na queda   // todas caem ANTES de ele baixar a cabeça (nada cai junto do focinho)
function migalhasMesa(t, boca) { _migReg = []; MIG_MESA.forEach((g, i) => { const m = MIGALHAS[i], a = t - g.t0; if (a < 0 || t >= g.come) return;
  const zb = MESA_Q.z + MESA_QD / 2 + 0.03, y0 = MESA_QH + 0.025, tq = Math.sqrt((y0 - 0.02) / 4.9), k = Math.min(1, a / tq);
  const y = Math.max(0.02, y0 - 4.9 * a * a), x = g.x + g.vx * k, z = zb + g.dz * k;
  m.visible = true; m.position.set(x, y, z); m.rotation.set(i, i * 2, i * 3); m.userData.o = V3(g.x, y0, zb); m.userData.mesa = true; m.updateMatrixWorld(); _migReg.push(m); }); }
// ═════════ [124 → 129] CESAREIA DE FILIPE: a mesma rua de 110/119 (x = 1600: a casa de barro, a muralha longa sem torres ao fundo, palmeiras) + a PEDRA ═════════
// ——— a PEDRA (o rochedo de Cesareia: "sobre esta pedra"): UMA rocha grande, LARGA e BAIXA (~4,6 m × 1,5 m), firme no chão ATRÁS do grupo (as formas de rocha()
//     de sempre: dodecaedro nos tons de pedraMat). É PAISAGEM (como os morros e a muralha), não peça solta: fica no lugar em todos os planos. Baixa de propósito:
//     o topo dela passa SEMPRE abaixo dos rostos (atrás dos ombros/peito), nunca rente ao topo de uma cabeça (AUDIT P1, regras 139/174), nem no aberto que
//     acompanha a caminhada (o penedo alto de antes cruzava as cabeças pelos lados) ———
const PEDRA_C = V3(RX + 1.15, 0, -3.4), PEDRA_R = 1.75;
const PEDRA_G = new THREE.Group(); scene.add(PEDRA_G);
{ const m = add(PEDRA_G, new THREE.Mesh(new THREE.DodecahedronGeometry(PEDRA_R, 0), pedraMat[1]), PEDRA_C.x, 0.6, PEDRA_C.z, 0.035); m.scale.set(1.0, 0.5, 0.85); m.rotation.y = 0.15;   // (~3,4 m de largura: cabe INTEIRA no plano 15 com os dois na frente)
  const a = add(PEDRA_G, new THREE.Mesh(new THREE.DodecahedronGeometry(0.45, 0), pedraMat[3]), PEDRA_C.x - 2.5, 0.22, PEDRA_C.z + 0.8, 0.03); a.scale.set(1.25, 0.7, 1); a.rotation.y = 1.1;
  const b = add(PEDRA_G, new THREE.Mesh(new THREE.DodecahedronGeometry(0.34, 0), pedraMat[0]), PEDRA_C.x + 2.45, 0.17, PEDRA_C.z + 0.85, 0.03); b.scale.set(1.25, 0.7, 1); b.rotation.y = 2.3; }
const PEDRA_M = PEDRA_G.children[0];   // o penedo (sem as pedrinhas do pé): o objeto citado em "pedra"
// ═════════ [169] SAREPTA (longe de tudo o que é herdado: x = 5000) ═════════
const SAR = 5000;
// o chão da SECA: terra seca clara com RACHADURAS em células FECHADAS (regra 179: traço reto solto forma letra; aqui toda rachadura fecha uma célula), 300 × 300 m
const rachaTx = (cor, rep) => textura(cor, g => {
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,236,200' : '140,100,60'},${.08 + rnd(i * 3) * .10})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); }
  const N = 7, P = [];   // a rede de células: os cantos de uma grade 7 × 7 sacudidos (a borda casa com a do outro lado: a textura repete sem emenda)
  for (let i = 0; i <= N; i++) { P.push([]); for (let j = 0; j <= N; j++) { const ii = i % N, jj = j % N, jx = (rnd(ii * 31 + jj * 7) - 0.5) * 40, jy = (rnd(ii * 17 + jj * 23) - 0.5) * 40; P[i].push([i * 512 / N + jx, j * 512 / N + jy]); } }
  g.strokeStyle = 'rgba(110,78,44,.55)'; g.lineWidth = 2.2; g.lineJoin = 'round';
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const a = P[i][j], b = P[i + 1][j], c = P[i + 1][j + 1], d = P[i][j + 1]; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.lineTo(...d); g.closePath(); g.stroke(); }
}, rep);
add(scene, new THREE.Mesh(box(300, 0.06, 300), toon('#ffffff', { map: rachaTx('#d8bc88', 70) })), SAR, 0, -100, 0);
// os MORROS secos (tom de palha: nada verde na seca) e a MURALHA de Sarepta com a PORTA DA CIDADE (o arco escuro) à esquerda
const MORRO_SECO = toon('#c8aa72');
for (const [dx, dz, rx, ry] of [[-60, -95, 30, 12], [-10, -110, 36, 16], [45, -100, 30, 13], [90, -105, 34, 15], [-110, -100, 30, 12]]) add(scene, new THREE.Mesh(elipG(rx, ry, 12), MORRO_SECO), SAR + dx, 0, dz, 0);
const PORTA_X = SAR - 9.0, MURO_Z = -15;
cidade(PORTA_X, MURO_Z, 1.0, 90, false, false);
CASAS_A.push([PORTA_X, MURO_Z + 0.72, 2.0, 2.3, 0.06]);   // (as quinas VERTICAIS do vão da porta entram na regra 109)
// a CASA da viúva (barro, teto plano), a PORTA dela, o BANCO de pedra junto da porta (o pote e a botija), o FORNO de barro com a chapa, o RESSALTO de pedra onde a lenha é posta
const CASA_V = [SAR + 0.5, -7.4, 6.2, 2.7, 3.0, '#e2c89a'];   // (x −2,6 … +3,6: a quina da esquerda fora do caminho das cabeças de 05/07/08/17; a frente em z −5,9)
casa(...CASA_V); CASAS_A.push(CASA_V);
const PORTA_V = add(scene, new THREE.Mesh(box(0.95, 1.9, 0.05), new THREE.MeshBasicMaterial({ color: '#5a3a24' })), SAR + 3.2, 0.95, CASA_V[1] + CASA_V[4] / 2 + 0.03, 0);
CASAS_A.push([SAR + 3.2, CASA_V[1] + CASA_V[4] / 2 + 0.03, 0.95, 1.9, 0.05]);
const FACE_V = CASA_V[1] + CASA_V[4] / 2;   // (a frente da casa: z −5,9)
const BANCO_V = V3(SAR - 0.4, 0, -3.8), BANCO_H9 = 0.5, BANCO_W = 2.7;   // o BANCO comprido de pedra (x −1,75 … +0,95): a lenha é POSTA na ponta esquerda, o POTE no meio, a BOTIJA e a TIGELA na direita
const BANCO_G = new THREE.Group(); scene.add(BANCO_G);   // (NÃO é grupoCen: o cenário cortado some sozinho no plano, e o pote ficaria no ar; a S2 confere que ele fica INTEIRO ou fora)
{ const G = BANCO_G; add(G, new THREE.Mesh(box(BANCO_W, BANCO_H9, 0.5), pedraMat[2]), BANCO_V.x, BANCO_H9 / 2, BANCO_V.z, 0.025); }
const FORNO_C = V3(SAR + 1.6, 0, -3.85), FORNO_H = 0.66, FORNO_R = 0.42;
const FORNO = grupoCen('forno');   // (cenário: cortado pela borda, sai do plano inteiro)
{ add(FORNO, new THREE.Mesh(cil(FORNO_R * 0.9, FORNO_R, FORNO_H, 18), toon('#c98a58')), FORNO_C.x, FORNO_H / 2, FORNO_C.z, 0.025);
  add(FORNO, new THREE.Mesh(cil(FORNO_R + 0.05, FORNO_R + 0.05, 0.05, 20), toon('#6a6460')), FORNO_C.x, FORNO_H + 0.025, FORNO_C.z, 0.02);   // a CHAPA de pedra escura (onde o pão assa)
  const b = add(FORNO, new THREE.Mesh(new THREE.CircleGeometry(0.17, 16, 0, Math.PI), new THREE.MeshBasicMaterial({ color: '#2a1810' })), FORNO_C.x, 0.04, FORNO_C.z + FORNO_R * 0.97, 0); }   // a BOCA do forno (o arco escuro na frente)
const FOGO_F = new THREE.Group(); FORNO.add(FOGO_F); FOGO_F.visible = false;   // (dentro do grupo do forno: se o forno sai do plano, o fogo sai junto)   // o FOGO na boca do forno (só quando ela assa: 23 em diante)
{ for (const [dx, h, c] of [[-0.07, 0.16, '#ff8a2a'], [0.0, 0.22, '#ffb03a'], [0.07, 0.14, '#ff7a20'], [0.03, 0.1, '#ffd060']]) { const m = add(FOGO_F, new THREE.Mesh(new THREE.ConeGeometry(0.045, h, 8), new THREE.MeshBasicMaterial({ color: c })), FORNO_C.x + dx, 0.04 + h / 2, FORNO_C.z + FORNO_R * 0.99, 0); m.renderOrder = 3; } }
// o MONTE DE LENHA seca junto da porta da cidade (a rocha baixa com gravetos por cima): de cima dele ela tira o FEIXE (05)
const PILHA_L = V3(SAR - 4.6, 0, -3.35), PILHA_H = 0.33;   // o MONTE DE LENHA empilhada (achas deitadas, as pontas cortadas para a câmera), na frente da viúva em 05/07
const PILHA_G = grupoCen('lenha');
{ const G = PILHA_G, R = 0.055, casca = toon('#7a5434'), corte = toon('#d8b484');
  for (let i = 0; i < 3; i++) { const n = i % 2 ? 5 : 6, y = R + i * 2 * R;
    for (let j = 0; j < n; j++) { const x = PILHA_L.x + (j - (n - 1) / 2) * 2 * R * 1.02, z = PILHA_L.z + (rnd(i * 7 + j) - 0.5) * 0.04;
      const m = add(G, new THREE.Mesh(cil(R, R, 0.42, 8), casca), x, y, z, 0); m.rotation.x = Math.PI / 2;
      const c = add(G, new THREE.Mesh(new THREE.CircleGeometry(R * 0.82, 8), corte), x, y, z + 0.211, 0); } } }
// os ARBUSTOS SECOS (palha e galhos sem folha) e umas pedras: a SECA se lê no chão e nas plantas, nunca no corpo de ninguém
function arbustoSeco(x, z, s = 1) { const G = grupoCen('arbusto');   // (só GALHOS secos, sem bola de folhagem: as bolas cor de palha liam como sacos)
  for (let k = 0; k < 9; k++) { const a = (k - 4) * 0.28 + (rnd(k * 3 + x) - 0.5) * 0.2, l = (0.45 + 0.3 * rnd(k * 7 + z)) * s, m = add(G, new THREE.Mesh(cil(0.01, 0.022, l, 5), toon(k % 2 ? '#6a4a2e' : '#7a5636')), x + Math.sin(a) * l / 2, Math.cos(a) * l / 2, z + (rnd(k) - 0.5) * 0.2, 0.006); m.rotation.z = -a; } }
for (const [dx, dz, s] of [[-13.5, -6.5, 1.1], [7.5, -4.5, 1.0], [-11, -9.5, 1.2], [10.5, -10, 1.1], [-15.5, -8.5, 0.9]]) arbustoSeco(SAR + dx, dz, s);
for (const [dx, dz, r, i] of [[-12.5, -2.2, 0.35, 1], [8.8, -2.8, 0.4, 2], [-12.5, -5.5, 0.45, 0]]) rocha(SAR + dx, dz, r, i);
// ——— os OBJETOS da história (o pivô de cada um é o FUNDO, no meio) ———
const lathe = (pts, s = 1) => new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(a * s, b * s)), 22);
// o POTE de farinha (barro, boca larga: 0,34 m de altura): por fora o barro, por dentro o escuro, e a FARINHA (o monte claro) num nível de 0 a 1
const POTE_HT = 0.34 * 1.15;
const POTE = new THREE.Group(); scene.add(POTE); POTE.visible = false; POTE.scale.setScalar(1.15);   // (0,39 m: ≥ 10% da altura no plano do verbo)
{ const out = [[0, 0], [0.1, 0.0], [0.15, 0.06], [0.17, 0.16], [0.16, 0.26], [0.13, 0.31], [0.14, 0.34]], inn = [[0, 0.03], [0.09, 0.035], [0.135, 0.08], [0.15, 0.16], [0.14, 0.26], [0.115, 0.31], [0.125, 0.335]];
  add(POTE, new THREE.Mesh(lathe(out), toon('#b8683a')), 0, 0, 0, 0.012);
  add(POTE, new THREE.Mesh(lathe(inn), new THREE.MeshBasicMaterial({ color: '#4a2a18', side: THREE.BackSide })), 0, 0, 0, 0);
  const faixa = add(POTE, new THREE.Mesh(cil(0.172, 0.172, 0.03, 22), toon('#8a4a28')), 0, 0.2, 0, 0); }
const FARINHA = add(POTE, new THREE.Mesh(esfera(1, 18, 10), toon('#f6ecd6')), 0, 0, 0, 0.004);
// o nível: 0,1 = um PUNHADO no fundo (o monte pequeno, claro sobre o escuro); 1 = CHEIO, o monte acima da boca
function poteNivel(n) { const r = lerp(0.1, 0.135, clamp(n)), y = lerp(0.05, 0.33, clamp(n)); FARINHA.position.set(0, y, 0); FARINHA.scale.set(r, lerp(0.035, 0.06, clamp(n)), r); POTE.userData.nivel = n; }
// a BOTIJA de azeite (o gargalo estreito, a alça e o bico: 0,40 m), o AZEITE (o fio dourado) e a TIGELA (onde ele cai e sobe)
const BOTIJA_HT = 0.4 * 1.12;
const BOTIJA = new THREE.Group(); scene.add(BOTIJA); BOTIJA.visible = false; BOTIJA.scale.setScalar(1.12);
{ add(BOTIJA, new THREE.Mesh(lathe([[0, 0], [0.08, 0], [0.13, 0.08], [0.14, 0.17], [0.11, 0.26], [0.05, 0.31], [0.045, 0.37], [0.06, 0.4], [0.0, 0.4]]), toon('#6a8a5a')), 0, 0, 0, 0.012);
  add(BOTIJA, new THREE.Mesh(cil(0.142, 0.142, 0.025, 22), toon('#e8d8a8')), 0, 0.15, 0, 0);
  const al = add(BOTIJA, new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.014, 6, 12, Math.PI), toon('#6a8a5a')), 0.09, 0.3, 0, 0.006); al.rotation.z = -Math.PI / 2; }
const BICO_L = V3(0, 0.4, 0);   // a boca da botija (no sistema dela)
const TIGELA_V = new THREE.Group(); scene.add(TIGELA_V); TIGELA_V.visible = false;
{ add(TIGELA_V, new THREE.Mesh(lathe([[0, 0], [0.06, 0], [0.11, 0.03], [0.13, 0.08], [0.12, 0.08], [0.09, 0.035], [0, 0.035]]), toon('#c88a4a', { side: THREE.DoubleSide })), 0, 0, 0, 0.01); }
const AZEITE_T = add(TIGELA_V, new THREE.Mesh(cil(0.1, 0.1, 0.01, 18), toon('#d8a428')), 0, 0.035, 0, 0);
const FIO = add(scene, new THREE.Mesh(cil(0.012, 0.016, 1, 8), new THREE.MeshBasicMaterial({ color: '#e0a820' })), 0, -9, 0, 0); FIO.visible = false;
// o FEIXE DE LENHA (três gravetos amarrados, 0,70 m deitados) e o PÃO (bolinho achatado, castanho-dourado, com os cortes na casca e sem brilho: regra 137)
const LENHA = new THREE.Group(); scene.add(LENHA); LENHA.visible = false;
{ for (const [dx, dz, l, c, a] of [[0, 0, 0.68, '#8a6440', 0], [0.045, 0.02, 0.63, '#7a5636', 0.04], [-0.045, 0.015, 0.65, '#96704a', -0.03], [0.02, -0.045, 0.61, '#806040', 0.02], [-0.02, 0.05, 0.64, '#9a744c', -0.05], [0.06, -0.02, 0.59, '#7e5838', 0.06]]) { const m = add(LENHA, new THREE.Mesh(cil(0.022, 0.028, l, 6), toon(c)), dx, 0, dz, 0.008); m.rotation.z = a; }
  for (const dy of [-0.17, 0.17]) add(LENHA, new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.012, 5, 12), toon('#d8b878')), 0, dy, 0, 0).rotation.x = Math.PI / 2; }   // (os gravetos EM PÉ no sistema do feixe, o meio na origem; a corda clara em dois lugares)
const LENHA_HT = 0.68;
const PAO_TX = textura('#c8843a', g => { const gr = g.createRadialGradient(256, 256, 40, 256, 256, 260); gr.addColorStop(0, '#d89448'); gr.addColorStop(1, '#8e4e20'); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = '#f8e2a8'; g.lineWidth = 30; g.lineCap = 'round'; for (const [x, y] of [[180, 200], [256, 170], [330, 210], [250, 300]]) { g.beginPath(); g.moveTo(x - 40, y + 26); g.lineTo(x + 40, y - 20); g.stroke(); } }, 1);
const PAO3 = add(scene, new THREE.Mesh(esfera(1, 20, 10), toon('#ffffff', { map: PAO_TX })), 0, -9, 0, 0.01); PAO3.scale.set(0.13, 0.035, 0.13); PAO3.visible = false;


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
  Object.assign(_pose[k], { palmasK: p.palmasK === undefined ? 1 : p.palmasK, cajado: !!p.cajado, carta: !!p.carta, lanca: p.lanca !== undefined && p.lanca !== null, desc: !!p.pesDescalcos, concha: p.concha || null, segura: !!(p.pao || p.paoMao || p.calice || p.segura), palmas: p.palmas || null, dedo: !!p.dedo, blink: !!p.blink, frente: p.bracoFrente || null, luz: !!ELENCO[k].luz, aceno: p.aceno || 0, nega: p.nega || 0, queixo: p.queixo || 0, ergue: p.ergue || 0, ora: !!p.ora, solas: p.solas || false, calice: p.calice || null, caliceFrente: !!p.caliceFrente, rubor: p.rubor || 0, moedas: p.moedas || null, paoMao: p.paoMao || null, abracaSaco: p.sacoAbraco !== undefined, bebeAcordado: !!p.bebeAcordado, obedeY: p.obedeY || 0, obedeX: p.obedeX || 0, bracoNu: !!p.bracoNu, semOrelhas: !!p.semOrelhas, decreto: !!p.decreto, perg: !!p.pergaminho });   // [085] AUDIT do bebê (sempre dormindo, no colo, manto fechado)   // [077] ora: mãos postas de propósito   // [075] rosto real (lágrimas)   // [070] segura (ovelhinha), palmas e dedo (AUDIT de ameaça)   // [066] AUDIT de "receber"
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
// [169 · regra 6] quem a frase CITA (inteiro, o rosto livre) — tempos CONFERIDOS no áudio (partes/tempos_169.json)
const CITA = [
  [0.29, 0.53, ['viuva']],                 // "viúva"
  [5.29, 6.13, ['viuva', 'filho']],        // "ela e o filho"
  [10.37, 10.76, ['elias']],               // "elias"
  [12.78, 13.02, ['viuva']],               // "(vê) ela"
  [37.99, 38.43, ['filho']],               // "(meu) filho"
  [41.15, 41.66, ['elias']],               // "e ele" (o corte 14 → 15 em 40,6: ele já está no 15)
  [57.68, 57.96, ['viuva']],               // "ela (acredita)"
  [66.72, 67.36, ['elias', 'viuva', 'filho']],   // "os três"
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
  ceuClaro: { top: '#eef6ff', hor: '#f6fafd', hs: '#fff4e8', hg: '#8a7a58', hi: 2.2, kc: '#fff0d8', ki: 1.9, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },   // [169 rev 2] (S6/regras 15/23) a passagem do dia SÓ por tons claros: azul → azul-claro → creme → dourado; a volta por creme/azul-claro da manhã (sem lilás/magenta)
  ceuCreme: { top: '#fff9ec', hor: '#fffaf0', hs: '#fff2e4', hg: '#8a7856', hi: 2.2, kc: '#ffeed4', ki: 1.9, luz: '#fff6ea', fog: '#f2dcbc', nuv: '#fffaf2' },
  ceuDourado: { top: '#f8d896', hor: '#ffecc4', hs: '#fff0de', hg: '#8a7654', hi: 2.15, kc: '#ffead0', ki: 1.85, luz: '#fff4e6', fog: '#f2dab4', nuv: '#fff4e4' },   // (a tarde dourada CLARA: nada de laranja de pôr do sol)
  manhaCreme: { top: '#fffbf2', hor: '#fffcf6', hs: '#fff4e8', hg: '#8a7a58', hi: 2.2, kc: '#fff0d8', ki: 1.9, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
  manhaClaro: { top: '#f0f8ff', hor: '#f8fbfd', hs: '#fff4e6', hg: '#8a7a58', hi: 2.2, kc: '#fff0d8', ki: 1.9, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
});
// [169 · W13] KEYS_I montada dos tempos CONFERIDOS (partes/tempos_169.json: whisper.cpp + pausas, o JSON da narração 166_viuva-de-sarepta-elias errava até 1 s nas pausas) com TODAS as palavras de 2+ letras da fala (sem buraco: a última também é chave, regra 187)
const KEYS_I = [[0.294,0.534],[0.534,0.705],[0.705,1.334],[1.334,1.494],[1.494,1.692],[1.692,2.375],[3.17,3.661],[3.661,4.188],[4.188,4.845],[5.29,5.561],[5.774,6.133],[6.133,6.253],[6.87,6.898],[7.873,8.361],[8.361,8.548],[8.548,8.96],[10.072,10.281],[10.374,10.761],[10.761,11.014],[11.014,11.174],[11.174,11.468],[11.468,11.601],[11.601,12.321],[12.601,12.781],[12.781,13.021],[13.021,13.501],[13.501,13.894],[14.441,14.801],[14.801,15.054],[15.054,15.621],[15.621,16.191],[17.2,17.254],[17.254,17.548],[17.548,17.641],[17.641,17.894],[17.894,18.081],[18.081,18.361],[18.361,18.508],[18.508,18.588],[18.588,19.081],[20.141,20.281],[20.281,20.501],[20.501,20.919],[21.177,21.321],[21.321,21.601],[21.601,22.134],[23.094,23.441],[23.441,23.974],[23.974,24.141],[24.141,24.588],[24.588,24.721],[24.721,25.113],[26.179,26.401],[26.401,26.714],[27.101,27.461],[27.601,27.868],[28.05,28.321],[28.321,28.891],[29.708,29.841],[29.841,30.241],[30.241,30.606],[31.263,31.468],[31.468,31.561],[31.561,32.028],[32.028,32.141],[32.141,32.641],[32.748,32.841],[32.841,33.094],[33.094,33.241],[33.241,33.906],[34.696,34.761],[34.761,35.121],[35.121,35.481],[35.481,35.654],[35.654,35.961],[36.058,36.47],[36.47,36.941],[36.941,37.181],[37.181,37.481],[37.641,37.801],[37.801,37.988],[37.988,38.43],[39.098,39.481],[39.601,40.064],[41.281,41.656],[42.459,42.545],[42.545,42.841],[42.841,43.021],[43.021,43.421],[43.961,44.214],[44.214,44.401],[44.401,44.761],[44.761,44.929],[44.929,45.181],[45.181,45.648],[46.189,46.281],[46.281,46.463],[46.463,47.041],[47.041,47.055],[47.308,47.421],[47.421,47.821],[47.821,48.061],[48.061,48.369],[48.944,49.329],[49.329,49.561],[49.561,49.721],[49.721,49.921],[49.921,50.457],[50.948,51.121],[51.241,51.561],[51.561,51.741],[51.741,51.985],[51.985,52.379],[53.001,53.501],[53.501,53.721],[53.721,53.921],[53.921,54.461],[54.461,54.698],[54.945,55.321],[55.388,55.847],[57.078,57.281],[57.281,57.681],[57.681,57.961],[57.961,58.641],[58.861,59.256],[60.281,60.454],[60.454,60.609],[60.609,60.841],[60.841,61.009],[61.009,61.616],[62.081,62.792],[62.792,63.081],[63.081,63.261],[63.261,63.85],[64.321,64.943],[64.943,65.481],[65.481,65.681],[65.681,66.288],[66.721,66.961],[66.961,67.361],[67.361,67.801],[67.801,68.028],[68.028,68.654],[68.654,69.194],[70.067,70.161],[70.161,70.781],[70.781,71.021],[71.021,71.849],[72.305,72.521],[72.521,72.801],[72.801,73.548],[73.548,74.161]];
const FALA_W = [[0.261,0.294,1],[0.294,0.534,5],[0.534,0.705,2],[0.705,1.334,7],[1.334,1.494,2],[1.494,1.692,2],[1.692,2.375,6],[3.17,3.661,4],[3.661,4.188,7],[4.188,4.845,5],[5.29,5.561,3],[5.561,5.641,1],[5.641,5.774,1],[5.774,6.133,5],[6.133,6.253,3],[6.87,6.898,12],[7.873,8.361,4],[8.361,8.548,3],[8.548,8.96,5],[10.072,10.281,2],[10.281,10.374,1],[10.374,10.761,5],[10.761,11.014,5],[11.014,11.174,2],[11.174,11.468,5],[11.468,11.601,2],[11.601,12.321,6],[12.321,12.429,1],[12.601,12.781,2],[12.781,13.021,3],[13.021,13.501,7],[13.501,13.894,5],[14.4,14.441,1],[14.441,14.801,5],[14.801,15.054,2],[15.054,15.621,5],[15.621,16.191,5],[17.2,17.254,2],[17.254,17.548,4],[17.548,17.641,2],[17.641,17.894,5],[17.894,18.081,2],[18.081,18.361,4],[18.361,18.508,3],[18.508,18.588,2],[18.588,19.081,5],[20.141,20.281,6],[20.281,20.501,3],[20.501,20.919,3],[21.177,21.321,3],[21.321,21.601,5],[21.601,22.134,4],[23.061,23.094,1],[23.094,23.441,4],[23.441,23.974,6],[23.974,24.141,2],[24.141,24.588,6],[24.588,24.721,2],[24.721,25.113,3],[26.179,26.401,3],[26.401,26.714,4],[26.714,26.834,1],[27.101,27.461,5],[27.461,27.601,1],[27.601,27.868,4],[28.05,28.321,3],[28.321,28.891,6],[29.708,29.841,3],[29.841,30.241,5],[30.241,30.606,3],[31.263,31.468,2],[31.468,31.561,2],[31.561,32.028,7],[32.028,32.141,2],[32.141,32.641,7],[32.641,32.748,1],[32.748,32.841,2],[32.841,33.094,5],[33.094,33.241,2],[33.241,33.906,6],[34.696,34.761,2],[34.761,35.121,7],[35.121,35.481,5],[35.481,35.654,3],[35.654,35.961,5],[35.961,36.058,1],[36.058,36.47,6],[36.47,36.941,6],[36.941,37.181,3],[37.181,37.481,3],[37.481,37.641,1],[37.641,37.801,3],[37.801,37.988,3],[37.988,38.43,5],[39.068,39.098,1],[39.098,39.481,6],[39.481,39.601,1],[39.601,40.064,4],[41.154,41.281,1],[41.281,41.656,3],[42.459,42.545,3],[42.545,42.841,4],[42.841,43.021,3],[43.021,43.421,4],[43.961,44.214,3],[44.214,44.401,2],[44.401,44.761,5],[44.761,44.929,3],[44.929,45.181,4],[45.181,45.648,5],[46.189,46.281,2],[46.281,46.463,3],[46.463,47.041,8],[47.041,47.055,3],[47.308,47.421,2],[47.421,47.821,7],[47.821,48.061,3],[48.061,48.369,3],[48.944,49.329,6],[49.329,49.561,4],[49.561,49.721,3],[49.721,49.921,3],[49.921,50.457,5],[50.948,51.121,6],[51.121,51.241,1],[51.241,51.561,7],[51.561,51.741,3],[51.741,51.985,3],[51.985,52.379,6],[52.379,52.499,1],[52.921,53.001,1],[53.001,53.501,6],[53.501,53.721,3],[53.721,53.921,3],[53.921,54.461,6],[54.461,54.698,3],[54.945,55.321,6],[55.321,55.388,1],[55.388,55.847,6],[57.078,57.281,2],[57.281,57.681,4],[57.681,57.961,3],[57.961,58.641,8],[58.641,58.861,1],[58.861,59.256,3],[60.239,60.281,1],[60.281,60.454,2],[60.454,60.609,2],[60.609,60.841,4],[60.841,61.009,3],[61.009,61.616,8],[61.616,61.736,1],[61.971,62.081,1],[62.081,62.792,6],[62.792,63.081,8],[63.081,63.261,3],[63.261,63.85,7],[64.232,64.321,1],[64.321,64.943,6],[64.943,65.481,8],[65.481,65.681,3],[65.681,66.288,6],[66.689,66.721,1],[66.721,66.961,2],[66.961,67.361,4],[67.361,67.801,5],[67.801,68.028,3],[68.028,68.654,5],[68.654,69.194,5],[70.067,70.161,2],[70.161,70.781,6],[70.781,71.021,3],[71.021,71.849,9],[72.305,72.521,3],[72.521,72.801,4],[72.801,73.548,8],[73.548,74.161,6]];
// [169] instantes de AÇÃO (Elias vira para ela, ela pega o feixe, a palma do pedido, a partida, a virada, o feixe pousado, a palma do 'não', o pote erguido e inclinado,
//   o olhar para a botija, o pote devolvido, o olhar para o filho, as palmas de Elias, a mão no peito, o rosto para o céu, o sim, o pão na chapa, a botija inclinada, o fio que chega, a mordida)
const KEYS = KEYS_I.map(x => x[0]), ACOES = [12.7, 12.95, 13.35, 17.0, 19.75, 21.7, 26.45, 28.3, 30.2, 31.25, 32.1, 33.1, 34.95, 37.6, 41.5, 44.7, 47.9, 55.2, 57.95, 59.15, 62.2, 63.0, 64.9, 65.38, 66.12, 67.3, 67.46];
const CORTES = [0, 2.77, 5.07, 9.5, 12.5, 14.15, 16.7, 19.6, 21.4, 25.65, 29.3, 30.93, 34.3, 38.75, 40.6, 43.69, 45.92, 48.65, 50.7, 54.77, 56.46, 59.95, 61.95, 64.04, 66.65, 69.63, 72.07];
const inicioPlano = t => CORTES.some(c => t >= c && t - c < 0.2);
const pertoChave = t => KEYS_I.some(([s, e]) => t >= s - 0.3 && t <= e + 0.3) || ACOES.some(k => Math.abs(t - k) <= 0.3) || inicioPlano(t);
const DIR = { segue: 1 };   // [169] Elias chega da esquerda e a viúva parte para a DIREITA (para casa): a partida (D) e a W2 de 129 (_anda.dir)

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
// ═════════ [135] posições, poses e efeitos: a RUA de 110/119/124/129 (x = 1600), a muralha longa com o PORTÃO ao fundo (a porta da cidade de Naim; a PEDRA de
//   Cesareia de 124/129 fica ESCONDIDA nesta história) ═════════
// A câmera olha sempre para −z (a muralha ao fundo). O CORTEJO sai da cidade e anda para a DIREITA (+x); Jesus, os discípulos e a "galera" chegam pela direita
//   andando para a ESQUERDA (−x, para a porta da cidade, como em 124/129). Todos os planos usam UMA linha do tempo (ONDE): ninguém pula de lugar entre um plano e outro.
// A PADIOLA (o catre 2D de 105, com varas longas) anda na linha z = 0; os dois CARREGADORES ficam FORA das pontas das varas (x ±1,62, z +0,1: seguram as pontas;
//   o tampo e o jovem ficam livres); a VIÚVA anda do lado de LÁ, à esquerda do meio (−0,70); Jesus para do lado de lá, à direita do meio (+0,70). O jovem senta
//   girando no QUADRIL, no MEIO da padiola: ninguém a menos de 0,7 m do meio, para a cabeça dele nunca cair sobre a de ninguém (regras 186/195).
const SEED135 = { jesus: 1, pedro: 11, d3: 17, viuva: 23, jovem: 29, am2: 31, homem: 37, a1: 41, velho: 43, am1: 47, anc1: 53, a2: 59, a3: 61 };
Object.assign(SEED, SEED135);
const JS = [RX + 2.6, -2.0];                  // onde Jesus PARA (o lado de lá da padiola, à direita do meio)
const JDX = 0.74;                              // Jesus em relação ao meio da padiola
const B1 = JS[0] - JDX;                        // o meio da padiola na 1ª parada (o cortejo para diante dele)
const T_S1 = 12.2;                             // a 1ª parada (a mãe chega diante de Jesus)
const T_R = 21.0, T_S2 = 22.2, DR = 0.75;    // "do nada": o cortejo volta a andar (20,85), Jesus vai junto com a mão na padiola e eles PARAM em 22,45 ("quem tá carregando para")
const B2 = B1 + DR;                            // o meio da padiola na parada final
const V_C = 0.62;                              // o passo do cortejo (m/s: ≥ 0,55, nada de andar no lugar)
const PAD_Y = 0.335;   // [135 retomada] 3 cm mais baixa: os braços dos carregadores RETOS até a ponta da vara (nada de cotovelo em "<")                           // a altura da borda de baixo do desenho da padiola (as varas na altura das mãos, v ≈ 590 dos carregadores)
// quem anda com a padiola, em relação ao meio dela (dx, z)
const OFF = { am2: [-1.32, 0.1], homem: [1.32, 0.1], viuva: [-0.74, -2.0], a1: [0.0, -4.8], velho: [-3.6, -1.0] };   // [135 rev. 1] a1 e o velho logo atrás da padiola (o cortejo INTEIRO cabe no 05)
const CORTEJO = Object.keys(OFF);
const AM2_ALTO = [-1.37, -0.03], emAlto = tt => tt < 3.55 || (tt >= 17.90 && tt < 20.70);   // [135 retomada] no 01 e no 07 (câmera do ALTO, 3,2 m) a ponta da vara projeta mais alto no cartão de am2: ele anda 5 cm mais para fora e 13 cm mais perto da vara (a troca cai nos cortes 01→02, 06→07 e 07→08) e o braço da vara fica RETO (nada de "<")
// os de Jesus (param atrás dele, à direita: longe da ponta da vara de cá)
const F03 = 0.86;   // [135 retomada] 03: Jesus, Pedro e d3 lado a lado (0,86 m entre eles); a GALERA (a2, am1 e anc1) vem 8 a 9,5 m ATRÁS, nos VÃOS da tela (a2 entre Jesus e
//   Pedro, am1 entre Pedro e d3, anc1 depois de d3): com a câmera alta ela sobe na tela, menor, inteira e longe das cabeças da frente (lugares medidos na tela do 03)
const GJ = { jesus: JS, pedro: [JS[0] + F03, -2.15], d3: [JS[0] + 2 * F03, -2.05], a2: [JS[0] - 0.006, -10.0], am1: [JS[0] + 1.601, -10.3], anc1: [JS[0] + 3.491, -11.5] };
// (12,6–13,9: quando o cortejo chega, os de Jesus ABREM ESPAÇO, 0,75 m para a direita, fora do quadro do 05: a frente da padiola e homem param onde eles estavam)
const ABRE = [11.2, 12.3, 0], ABRE_T0 = { pedro: 10.6, d3: 10.65, am1: 10.6, anc1: 10.7, a2: 10.65 };   // [135 retomada] cada um começa a abrir espaço 0,15 s depois de parar (CHEGA)
// [135 rev. 1] cada um abre espaço para um lado diferente (dx, dz): no fim (12) os de Jesus ficam em GRUPO, em três profundidades (nada de fila)
const FIM_ABRE = { pedro: [2.6, -2.4], d3: [3.1, -1.9], am1: [2.75, -3.3], anc1: [3.6, -3.0], a2: [2.2, -4.0] };   // [135 retomada] onde cada um PARA depois de abrir espaço (x em relação a JS; os MESMOS lugares finais de antes)
const ABRE_K = Object.fromEntries(Object.entries(FIM_ABRE).map(([k, [x, z]]) => [k, [JS[0] + x - GJ[k][0], z - GJ[k][1]]]));   // (11,2–12,3, no 04) ABREM ESPAÇO para o cortejo, para FORA dos planos abertos 05/08
const ABRE_T1 = Object.fromEntries(['a2', 'am1', 'anc1'].map(k => [k, ABRE_T0[k] + Math.hypot(...ABRE_K[k]) / 0.9]));   // [135 retomada] a galera, que vinha 8–9,5 m atrás, anda até o lugar dela a 0,9 m/s, fora dos quadros (chega antes de 21,0)
const FASE = { jesus: 0, pedro: 1.3, d3: 2.1, am1: 0.7, anc1: 2.6, am2: 0.4, homem: 1.9, viuva: 1.1, a1: 2.4, velho: 0.9, jovem: 1.6, a2: 0.2, a3: 1.4 };
// o andar: a amplitude da passada nasce e morre com 'anda' (sin(walk) = anda·sin(fase): as pernas se juntam, nada de parar no meio do passo: regra 2)
const andaK = (t, ph, anda) => anda > 0.001 ? { walk: Math.asin(clamp(anda * Math.sin(t * 9 + ph), -1, 1)), bob: -Math.abs(Math.sin(t * 9 + ph)) * 0.012 * anda } : {};
// o quanto alguém andou (m) entre t0 e t1, com a velocidade v (de 129): começa a 0,55 m/s e chega a v em 0,3 s; nos últimos 0,4 s freia até 0,55 m/s e PARA em t1
function andou(t, t0, t1, v) { if (t <= t0) return 0; const T = Math.min(t, t1) - t0, D = t1 - t0, n = 48; let s = 0;
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n * T, up = 0.55 + (v - 0.55) * clamp(u / 0.3), dn = 0.55 + (v - 0.55) * clamp((D - u) / 0.4); s += Math.min(up, dn) * T / n; } return s; }
const andouK = (t, t0, t1) => t <= t0 || t >= t1 ? 0 : ease(t, t0, t0 + 0.25) * (1 - ease(t, t1 - 0.36, t1));
const vPara = (D, T) => { const a = andou(T, 0, T, 0.55), b = andou(T, 0, T, 1.55); return 0.55 + (D - a) / (b - a); };
function passa(t, t0, t1, A, B) { const D = Math.hypot(B[0] - A[0], B[1] - A[1]); if (D < 1e-6) return { p: A, k: 0 }; const s = andou(t, t0, t1, vPara(D, t1 - t0)) / D;
  return { p: [A[0] + (B[0] - A[0]) * s, A[1] + (B[1] - A[1]) * s], k: andouK(t, t0, t1) }; }
const _parado = p => ({ p, k: 0 });
// ——— o MEIO DA PADIOLA a cada instante: anda a V_C desde antes do vídeo, para em T_S1 (B1), volta a andar em T_R e para de vez em T_S2 (B2) ———
function padX(t) { if (TESTE === 'padiolaAnda' && t > 30.0) return B2 + 0.05 * (t - 30.0);   // (o caso padiolaAnda: a padiola volta a andar depois de "para")
  if (t < T_S1) return B1 - (andou(T_S1, -3, T_S1, V_C) - andou(t, -3, T_S1, V_C)); if (t < T_R) return B1; return B1 + andou(t, T_R, T_S2, vPara(DR, T_S2 - T_R)); }
const padK = t => t < T_S1 ? andouK(t, -3, T_S1) : andouK(t, T_R, T_S2);
// ——— a chegada de Jesus e dos seus: andam para −x a 0,8 m/s e PARAM no lugar (paradas diferentes, nada de fileira) ———
const CHEGA = { jesus: [-1.0, 10.45, 0.8], pedro: [-1.0, 10.45, 0.8], d3: [-1.0, 10.45, 0.8], am1: [-1.0, 10.45, 0.8], anc1: [-1.0, 10.45, 0.8], a2: [-1.0, 10.45, 0.8] };   // [135 retomada] os seis param JUNTOS (a galera, nos vãos entre os da frente, não escorrega para trás deles na freada)
// ——— o fim (17) [135 retomada]: ninguém parte (a narração não fala em partida); o 17 é o PLANO DE CONJUNTO da rua (regras 113/156): durante o 15 (no monte, fora
//      desta rua) quem foi visto aqui anda até o seu lugar do fim, em volta da mãe, do filho e de Jesus, e a padiola vazia fica no chão, com os carregadores ———
const L17 = { am2: [-1.4, 1.2], homem: [1.4, 1.2], am1: [-2.0, -4.5], a2: [0.56, -4.5], anc1: [1.53, -4.5], pedro: [2.5, -4.5], velho: [-3.15, -9.0], a1: [1.49, -9.0], d3: [2.8, -9.0] };   // (x em relação a B2)
//   (a câmera do 17 é alta: a fileira de z −4,5 fica NOS VÃOS entre as cabeças da mãe, do filho e de Jesus; a de z −9, nos vãos da outra; os carregadores, mais à frente)
const T_L17 = { am2: 36.2, homem: 36.2, a1: 41.3, velho: 41.3, pedro: 43.3, d3: 43.3, am1: 43.3, anc1: 43.3, a2: 43.3 }, V_L17 = 1.0, T_L17_FIM = 49.5;   // cada um sai depois do ÚLTIMO plano em que aparece (11, 13 ou 14), anda a 1,0 m/s (ou mais depressa, se precisar) e chega antes do 17
// ——— o JOVEM de pé (do 12 em diante): desceu da padiola para o lado de lá, entre a mãe e Jesus ———
const JOV = [B2, -1.5];
const J_SENT = [B2 + 0.12, -0.10], T_SOBE = [33.15, 33.55], T_RECUA = [33.20, 33.95];   // [135 · revisão 2] o 11 começa com o jovem SENTADO no tampo (o quadril no pivô do desenho do 10, 0,12 m à direita do meio, logo ATRÁS do plano da padiola: a tábua cobre do quadril para baixo); ele SE LEVANTA (33,15–33,55) e recua 1,4 m até o lugar de pé (33,20–33,95), antes de Jesus pegar a mão dele
// [135 rev. 1] durante o 09/10/11 (fora do quadro) a gente de Jesus se ESPALHA para ver de perto: três profundidades, nada de fila (o 12 mostra os cinco inteiros)
const A1_13 = [-2.75, -1.6];   // a1, do 09 em diante: junto do velho (o 13 mostra os dois)
const T_R12 = [25.0, 27.6], R12 = { am1: [2.15, -3.0], pedro: [2.9, -1.4], anc1: [3.44, -3.1], d3: [4.1, -1.3], a2: [4.85, -2.9] };   // (no meio, entre a mãe e Jesus: ele desce da padiola para o lado de lá)
// [135 rev. 1] quando ele desce da padiola (fim do 10), a MÃE e JESUS dão o PASSO até ele: de z −2,0 a z −1,3 (0,7 m em 1,1 s, a pé: ninguém toca de trás, lição 042)
const T_PA = 33.1, T_PB = 34.0, V_PERTO = vPara(0.8, T_PB - T_PA);
const perto = (tt, P, sx) => { if (tt <= T_PA) return { p: P, k: 0 }; const d = andou(tt, T_PA, T_PB, V_PERTO); return { p: [P[0] + sx * 0.1 * d / 0.8, P[1] + d], k: andouK(tt, T_PA, T_PB) }; };   // (um pouco para fora: 10 cm, a cabeça dele no meio, com vão)
const T_JUNTA = 33.10, JUNTA = 0.0;   // [135] do 11 em diante (o jovem já de pé) a mãe e Jesus estão 14 cm mais perto dele (o corte 10 → 11 esconde o passo)   // (a mãe e Jesus 10 cm à frente dele, z −0,80: quem toca fica à frente, lição 042)
function ONDE(k, tt) {
  if (L17[k] && tt > T_L17[k]) { const t0 = T_L17[k], A = ONDE0(k, t0).p, R = [B2 + L17[k][0], L17[k][1]], L = Math.max(1e-6, Math.hypot(R[0] - A[0], R[1] - A[1])), t1 = Math.min(T_L17_FIM, t0 + L / V_L17), d = andou(tt, t0, t1, vPara(L, t1 - t0));
    return { p: [A[0] + (R[0] - A[0]) * d / L, A[1] + (R[1] - A[1]) * d / L], k: andouK(tt, t0, t1) }; }
  return ONDE0(k, tt); }
function ONDE0(k, tt) {
  if (OFF[k]) { const x = padX(tt), [dx, z] = k === 'am2' && emAlto(tt) ? AM2_ALTO : OFF[k];
    if (k === 'viuva' && tt > T_PA) return perto(tt, [x + dx, z], -1);
    if (k === 'a1' && tt > T_R12[0]) { const A = [x + dx, z], R = [B2 + A1_13[0], A1_13[1]], L = Math.hypot(R[0] - A[0], R[1] - A[1]), d = andou(tt, T_R12[0], T_R12[1], vPara(L, T_R12[1] - T_R12[0]));
      return { p: [A[0] + (R[0] - A[0]) * d / L, A[1] + (R[1] - A[1]) * d / L], k: andouK(tt, T_R12[0], T_R12[1]) }; }   // (a1 vai para junto do velho, fora do quadro, no 09)
    const a1x = k === 'a1' ? A1_DX * (1 - ease(tt, 7.0, 12.0)) : 0;   // [135 retomada] a1 anda 20 cm mais à direita no 01/02 (do alto ela caía logo acima da mãe) e volta ao meio enquanto andam, fora do quadro
    return { p: [x + dx + a1x + (k === 'viuva' && tt >= T_JUNTA ? JUNTA : 0), z], k: padK(tt) }; }
  if (k === 'jovem') { if (tt < T_RECUA[0]) return _parado(J_SENT); if (tt >= T_RECUA[1]) return _parado(JOV);   // [135 · revisão 2] no 11 ele começa SENTADO no tampo (onde o 10 acabou) e recua até o lugar de pé, atrás da padiola
    const L = Math.hypot(JOV[0] - J_SENT[0], JOV[1] - J_SENT[1]), d = andou(tt, T_RECUA[0], T_RECUA[1], vPara(L, T_RECUA[1] - T_RECUA[0]));
    return { p: [J_SENT[0] + (JOV[0] - J_SENT[0]) * d / L, J_SENT[1] + (JOV[1] - J_SENT[1]) * d / L], k: andouK(tt, T_RECUA[0], T_RECUA[1]) }; }
  if (k === 'a3') return CORRE(k, tt);
  const G = GJ[k]; if (!G) return _parado([0, 0]);
  const [a, b, v] = CHEGA[k];
  if (tt < b) { const f = andou(b, a, b, v) - andou(tt, a, b, v); return { p: [G[0] + f, G[1]], k: andouK(tt, a, b) }; }
  if (k === 'jesus') { if (tt < T_R) return _parado(G); if (tt < T_S2) return { p: [padX(tt) + JDX, G[1]], k: padK(tt) };
    const J2 = tt > T_PA ? perto(tt, [B2 + JDX, G[1]], 1).p : [B2 + JDX, G[1]]; return tt > T_PA && tt < T_PB ? perto(tt, [B2 + JDX, G[1]], 1) : _parado(J2); }
  // (os outros de Jesus andam JUNTO quando o cortejo volta a andar: a mesma distância até homem, nada de cabeça sobre cabeça)
  const ab = passa(tt, ABRE_T0[k] || ABRE[0], ABRE_T1[k] || ABRE[1], [0, 0], ABRE_K[k] || [ABRE[2], 0]), G2 = [G[0] + ab.p[0] + (padX(Math.min(tt, T_S2 + 1)) - B1) * (tt >= T_R ? 1 : 0), G[1] + ab.p[1]];
  if (R12[k] && tt > T_R12[0]) { const R = [B2 + R12[k][0], R12[k][1]], L = Math.hypot(R[0] - G2[0], R[1] - G2[1]), d = andou(tt, T_R12[0], T_R12[1], vPara(L, T_R12[1] - T_R12[0])), Q = [G2[0] + (R[0] - G2[0]) * d / L, G2[1] + (R[1] - G2[1]) * d / L];
    return { p: Q, k: andouK(tt, T_R12[0], T_R12[1]) }; }
  if (tt >= T_R && tt < T_S2) return { p: G2, k: padK(tt) };
  if (ab.k > 0) return { p: G2, k: ab.k };
  return _parado(G2); }
const ONDEp = (k, tt) => ONDE(k, tt).p;
const ando = (k, t) => andaK(t, FASE[k] || 0, ONDE(k, t).k);
// ——— a ESTRADA da Judeia (15): o MONTE de 091/099 (x = 0: capim, oliveiras, a aldeia ao longe). a3 vai a passo rápido (NOT_V = 1 m/s, o andar de sempre: nada de
//     corrida desenhada) para a DIREITA e para o FUNDO, levando a notícia ———
const NOT_V = TESTE === 'correDevagar' ? 0.78 : 1.0;   // (o caso correDevagar: 0,78 m/s, no LIMITE de 0,8)
// [135 · revisão 2] a3 SAI da frente à esquerda para o FUNDO à direita (vindo para a câmera ele lia "chegando"; a câmera fixa: na tela anda ≥ 1/3 da largura); NOT_V é a velocidade no chão
const CORRE_A = [MX - 0.2, -0.5], CORRE_B = [MX + 0.8, -3.3];
function CORRE(k, tt) { const L = Math.hypot(CORRE_B[0] - CORRE_A[0], CORRE_B[1] - CORRE_A[1]), s = NOT_V * (tt - 43.2) / L; return { p: [CORRE_A[0] + (CORRE_B[0] - CORRE_A[0]) * s, CORRE_A[1] + (CORRE_B[1] - CORRE_A[1]) * s], k: 1 }; }
// ——— poses (todas de base aprovada: ikBaixo/ikRamo com o cotovelo BAIXO; palma PARA CIMA nas falas: regras 58/75) ———
const FALA_JD = { ...SOLTO_O, ...ikBaixo(1, 480, 515), concha: 'd' };     // a palma DIREITA para cima, para quem está à direita (de 129)
const FALA_JE = { ...SOLTO_O, ...ikBaixo(-1, 108, 565), concha: 'e' };    // a palma ESQUERDA para cima, para quem está à esquerda (o espelho do FALA_JD)
const arco = (A, B, k) => { k = clamp(k); const o = { ...(k > 0.5 ? B : A) }; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n], B[n], k); return o; };   // gira os ângulos (não a mão em reta)
const angCam = () => Math.atan2(cam.position.y - _alvo.y, Math.hypot(cam.position.x - _alvo.x, cam.position.z - _alvo.z)) * 180 / Math.PI;
// a PADIOLA posta no lugar do instante (o ponto de baixo do desenho no meio dela; o desenho vira para a câmera)
const PAD_CHAO = -0.243, T_CHAO = 24.2;   // [135 rev. 1] a padiola é posta no chão no 09 (fora do quadro), depois de "para": o jovem senta nela já no chão   // (do 11 em diante) a padiola vazia POSTA NO CHÃO: o pé das varas no chão (o vão transparente de baixo do desenho fica sob o chão)
const padP = (t, chao) => V3(padX(t), chao || t >= T_CHAO ? PAD_CHAO : PAD_Y, 0.0);
// as mãos dos carregadores nas PONTAS da vara da frente (am2: a direita na ponta esquerda; homem: a esquerda na ponta direita), pelo ramo baixo (regra 48)
function maosVara() { const PE = ptAdereco(CAMA2D, ...VARA_E), PD = ptAdereco(CAMA2D, ...VARA_D); return { am2: { ...SOLTO_O, ...maoNoB('am2', 1, PE) }, homem: { ...SOLTO_O, ...maoNoB('homem', -1, PD) }, PE, PD }; }
// estado das regras próprias [135] (zerado a cada quadro no render)
let _padiola = null, _encosta = null, _luzJovem = null, _maosDadas = null, _senta = null, _corre = null, _temor = null;
// (o estado de 129/110 que a auditoria herdada lê: zerado no render)
let _naoConta = null, _luzPai = null, _serioJ = null, _metafora = false, _moedas = null, _anda = null, _maoBraco = null, _recua = null, _segue = null;
let _clamor = null, _silencio = null, _despacha = null, _ajoelha = null, _curada = null, _fe = null;
const T_LARGA = 99;   // (as moedas de 129 não caem nesta história)

// ═════════ [135 rev. 1] os enquadramentos (x em relação ao meio da padiola / a Jesus / ao monte; D = distância da câmera ao alvo; DY = altura da câmera acima do alvo) ═════════
const X05 = 0.0, D05 = 10.5, DY05 = 2.3;      // 05: a padiola INTEIRA com os dois carregadores (as pontas das varas a ≥ 5% das bordas)
const D06 = 5.45, DY08A = 1.25;                // 06 e 08a: o quadro da mãe, do jovem e de Jesus (as pontas das varas, a 1,10 m do meio, ficam FORA: meia largura de 1,0 m)
const X08B = 0.0, YAW08B = 0, D08B = 10.3, DY08B = 2.3;   // 08b: a padiola INTEIRA de novo, com os dois carregadores que PARAM (regra 62)
const ENCOSTA_PX = [2100, 1190], ENCOSTA_PXB = [2160, 1190];   // [135 retomada] 08a / 08b: onde a mão de Jesus pousa (px do desenho): a mão INTEIRA por cima da borda de LÁ do tampo (o
//   toque à vista: V14b), no mesmo ponto do CORPO dele nos dois planos (u ≈ 300 e 281: regra 81); o cotovelo nunca para fora (regra 4)
const X10 = 0.0, Y10 = 0.6, D10 = 5.3, DY10 = 2.6;   // 10: o INSERT BAIXO da padiola no chão (o tampo inteiro a ≥ 5% das bordas)
const ERGUE = [32.3, 32.9];                   // 10: o jovem desce da padiola (fica de pé atrás dela)
const X11 = 0.0, YAW11 = 4, D11 = 8.4, DY11 = 0.6, Z11 = -1.3;   // 11: [135 · revisão 2] mais ABERTO e mais BAIXO que o 10 (8,4 m e 0,6 m de altura, contra 5,3 m e 2,6 m: a mãe e Jesus menores, o muro e o céu atrás; regra 78) e 4° pela direita: o jovem, sentado no tampo e se levantando, fica no vão entre a mãe e Jesus (com 3° a cabeça dele encosta na de Jesus; com 5,5°, na da mãe)
const J11 = JOV;                               // 11: o jovem de pé atrás da padiola, aonde chega depois de se levantar (T_RECUA)
const J2X = B2 + JDX;                          // onde Jesus fica do 08 ao 17
const MULT135 = ['pedro', 'd3', 'am1', 'anc1', 'a2'];   // 12: a multidão (cinco, em três profundidades)
const X12 = 2.8, Z12 = -2.1, D12 = 8.9, DY12 = 3.4;
const X13 = -3.15, X14 = 2.76, Z14 = -1.35, D14 = 6.3, YAW14 = 20;
const X15 = 0.1, Z15 = -1.0, D15 = 5.5, DY15 = 0.5;   // 15: a câmera FIXA na estrada ([135 · revisão 2] 5,5 m: indo para o fundo ele acaba com 28% da altura, não menos)
const X17 = 0.0, Z17 = -2.5, D17 = 12.5, DY17 = 6.0, F17 = 40;   // [135 retomada] 17: a câmera FIXA da rua, ALTA e aberta (o plano de conjunto: todos os vistos aqui e a padiola vazia)
const RUA17 = ['jesus', 'viuva', 'am2', 'homem', 'pedro', 'd3', 'am1', 'anc1', 'a2', 'a1', 'velho'];   // (+ o jovem, posto à parte): TODOS os vistos nesta rua, do 01 ao 16
const A17 = 0.12;   // [135 retomada] o plano de conjunto final NÃO tem verbo de ação ("de verdade, bem ali, no meio da rua"): a mãe e o filho na base dos planos finais abertos (o 24 da v110: 0,12)
OLHOS_FALA.assombro = 'perplexo';              // [135 rev. 1] a1 fala com assombro no 13: os olhos do perplexo nas duas bocas ("O" e fechada)
const CF03 = 0.98, YAW03 = 0, D03 = 7.4, DY03 = 3.0, X03 = 0.91, N03 = 6;   // [135 retomada] 03: de FRENTE e do alto, acompanhando a 0,98 da velocidade deles (W1: nunca mais rápida); Jesus, Pedro e d3 ≥ 25%, os seis inteiros
let _fimLugar = null;                          // [135 retomada] (V16) o último plano de um lugar: quem foi visto ali
let _padInteira = false;                       // (regra 62) o plano mostra a padiola INTEIRA: as duas pontas das varas a ≥ 5% das bordas
const DY01 = 3.2, DY02 = 2.0, DY07 = 3.2, YAW01 = 0, YAW07 = 0;   // [135 retomada] 01/07 do ALTO (3,2 m) e 02 a 2,0 m: a1 anda 20 cm mais à direita (A1_DX) e não cai logo acima da cabeça da mãe (regras 117/186)
const ESC_CARREG = 1.06;
const VLU = [281, 319], VLV = 680;
const D02 = 7.6, D01 = 6.0, D07 = 5.75, A1_DX = 0.2, SOBE02 = 0.5;
// ═════════ [169] posições, caminhadas, objetos nas mãos ═════════
// A câmera olha para −z (a muralha e a casa ao fundo). Elias chega pela ESQUERDA e a viúva vai para a DIREITA (para a casa): a direção de tela se mantém (regra 104).
Object.assign(SEED, { elias: 5, viuva: 11, filho: 19 });
Object.assign(FASE, { elias: 0, viuva: 1.7, filho: 0.9 });
const vaiDe = (tt, t0, t1, A, B) => tt <= t0 ? { p: A, k: 0 } : tt >= t1 ? { p: B, k: 0 } : passa(tt, t0, t1, A, B);
const passoDe = (k, t, w) => { if (w.k > 0.001) (_caminho = _caminho || {})[k] = w.k; return andaK(t, FASE[k] || 0, w.k); };   // (o passo fica registrado para a S8)
const rel = (dx, dz) => [SAR + dx, dz];
const _propCache = {};
// estado das regras próprias [169] (zerado a cada quadro no render)
let _caminho = null, _peles = null, _segObj = null, _pousa = [], _pote = null, _fio = null, _diaCeu = null;
let _luzDeus = null, _luzChao = null, _altar = null, _tenda = null, _reage = null, _pedra = null;   // (os de 153: ficam null, a AUDIT herdada os conhece)
// ——— os LUGARES de cada um ———
const VP = rel(-4.6, -3.85);          // a viúva atrás do MONTE DE LENHA (05/07)
const H_R = rel(-1.3, -4.15);         // a viúva atrás da ponta ESQUERDA do banco (onde a lenha é posta: 10)
const H_B = rel(-0.25, -4.15);        // atrás do POTE (11–13, 19, 23)
const H_J = rel(0.36, -4.15);          // atrás da BOTIJA e da TIGELA (24)
const H_F = rel(1.6, -4.42);          // atrás do FORNO (21)
const E1 = rel(-6.3, -3.0);           // Elias parado diante da porta da cidade (04 → 09)
const E2 = rel(-1.2, -3.2);         // Elias junto da casa (15 em diante): à esquerda do banco
const F_PORTA = rel(2.1, -4.9);   // (junto da casa, entre o forno e a porta)     // o filho na porta da casa
const POTE_P = V3(SAR - 0.25, BANCO_H9, -3.85), BOTIJA_P = V3(SAR + 0.36, BANCO_H9, -3.85), TIGELA_P = V3(SAR + 0.6, BANCO_H9, -3.85), LENHA_P = V3(SAR - 1.3, BANCO_H9 + 0.112, -3.85);   // (no banco)
// ——— os caminhos ———
const E_ANDA = [9.55, 12.3], E_A = rel(-8.5, -3.0);   // 04: Elias atravessa diante da muralha e PARA diante da porta da cidade
const eliasP = tt => { if (tt < 20) return vaiDe(tt, E_ANDA[0], E_ANDA[1], E_A, E1); return vaiDe(tt, 30.5, 33.5, E1, E2); };   // (de 30,5 a 34 ele vem até a casa, fora dos quadros: 11–13 são da viúva)
const V_ANDA = [20.2, 24.2];   // 08: ela PARTE para a direita (para casa) com o feixe; chega atrás da ponta do banco antes do 10
const viuvaP = tt => { if (tt < 29.0) return vaiDe(tt, V_ANDA[0], V_ANDA[1], VP, H_R);
  if (tt < 55.0) return vaiDe(tt, 29.4, 30.3, H_R, H_B);     // 11: o passo para a direita, até o pote
  if (tt < 61.95) return vaiDe(tt, 55.0, 56.3, H_B, H_F);    // (fora do quadro, no 20: até o forno)
  if (tt < 64.04) return { p: H_B, k: 0 };
  if (tt < 66.65) return vaiDe(tt, 64.1, 64.65, H_B, H_J);   // 24: o passo até a botija
  return { p: H_B, k: 0 }; };
// ——— os OBJETOS nas mãos (S1): k segura o objeto com as DUAS mãos dos lados do ponto C (a meia distância w, na horizontal da tela); os braços quase retos e baixos
//     (o método aprovado de 153: as mãos em v ≈ 690, nada de cotovelo aberto na cintura, regras 4/82/133) ———
// das duas soluções do braço, a do COTOVELO do lado de FORA da mão (o cotovelo natural: nunca o braço em "<" nem a troca de lado de um quadro para o outro)
const ikMeio = (sd, u, v) => { const r = [1, -1].map(q => ikRamo(sd, u, v, q)), c = r.map(x => bracoPos({ ...SOLTO_O, ...x }, sd).cot[0]); return (c[0] - u) * sd >= (c[1] - u) * sd ? r[0] : r[1]; };   // (o cotovelo do lado de FORA da mão: o natural, nunca o braço em "<")
// a mão que VAI até o objeto: o ponto da mão anda em linha reta do repouso (SOLTO_O) até a pega, resolvido a cada quadro (o cotovelo não passa por fora)
const alcanca = (k, M, kp) => { const o = {}; for (const sd of [-1, 1]) { const S = [OMBRO[sd], 455], a = bracoPos(SOLTO_O, sd).mao, b = bracoPos({ ...SOLTO_O, ...M }, sd).mao, pa = Math.atan2(a[0] - S[0], a[1] - S[1]), pb = Math.atan2(b[0] - S[0], b[1] - S[1]), ra = Math.hypot(a[0] - S[0], a[1] - S[1]), rb = Math.hypot(b[0] - S[0], b[1] - S[1]), an = lerp(pa, pb, kp), rr = lerp(ra, rb, kp);   // (em volta do OMBRO: o ângulo e a distância da mão andam juntos — o braço fica esticado como está, sem o cotovelo sair)
    Object.assign(o, ikMeio(sd, S[0] + rr * Math.sin(an), S[1] + rr * Math.cos(an))); } return { ...SOLTO_O, ...o }; };
const maosBaixo = (k, C, w, dv = 20) => { const Rr = camR(), a = uvVis(k, C.clone().addScaledVector(Rr, -w)), b = uvVis(k, C.clone().addScaledVector(Rr, w)); return { ...ikMeio(-1, a[0], a[1] + dv), ...ikMeio(1, b[0], b[1] + dv) }; };
// o ponto "nas mãos" de k, à frente do corpo (o meio das duas mãos baixas): o ponto do cartão (300, v) trazido 0,18 m para a câmera
const naFrente = (k, v = 700, d = 0.18) => frente(poseCartao(k, 300, v), d);
// o objeto (pivô no FUNDO) posto com o MEIO em C, inclinado 'a' (rad) para a câmera e 'r' (rad) de lado
function poeObj(G, C, h, a = 0, r = 0) { G.visible = true; G.quaternion.identity(); const Rr = camR(), F = cam.getWorldDirection(V3(0, 0, 0)).setY(0).normalize().negate();
  if (a) G.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(Rr, a)); if (r) G.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(F, -r));
  const up = V3(0, h / 2, 0).applyQuaternion(G.quaternion); G.position.copy(C).sub(up); G.updateMatrixWorld(true); }
// a LENHA (o feixe EM PÉ, inclinado 20° para a direita; o meio em C)
function poeLenha(C, deita = 0) { LENHA.visible = true; LENHA.quaternion.identity(); const F = cam.getWorldDirection(V3(0, 0, 0)).setY(0).normalize().negate();
  LENHA.quaternion.setFromAxisAngle(F, -lerp(0.35, Math.PI / 2, deita)); LENHA.position.copy(C); LENHA.updateMatrixWorld(true); }
// pega (T[0]) o objeto do apoio P0, sobe/anda com ele nas mãos até T[2] e pousa em P1 (T[3]); devolve o ponto do objeto e as mãos
const objEm = (t, T, P0, P1, Pm) => t < T[0] ? P0.clone() : t < T[1] ? P0.clone().lerp(Pm, ease(t, T[0], T[1])) : t < T[2] ? Pm.clone() : t < T[3] ? Pm.clone().lerp(P1, ease(t, T[2], T[3])) : P1.clone();
// as poses
const PALMA_DA = { ...SOLTO_O, ...ikBaixo(1, 470, 560), concha: 'd' };   // a palma direita para cima, aberta para o lado (fala com quem está à direita)
const PALMA_EA = { ...SOLTO_O, ...ikBaixo(-1, 130, 560), concha: 'e' };
const VOCE_D = { ...SOLTO_O, ...ikBaixo(1, 515, 570), concha: 'd' };     // "você": a palma para CIMA estendida para quem está à direita (regra 58)
const NAO_V = { ...SOLTO_O, ...ikBaixo(1, 372, 520), palmas: 'd' };      // "não": a palma à frente do peito (regra 3), o cotovelo baixo
const PEITO_E9 = { ...SOLTO_O, ...ik(1, 360, 600), palmas: 'd' };         // "pra mim": a palma DEITADA no peito, ABAIXO da ponta da barba (regras 183/199)
const CHAMA_D = { ...SOLTO_O, ...ikBaixo(1, 500, 540), concha: 'd' };    // "ainda puxa": a palma para cima estendida para ela (que vai embora, à direita)
const CEU_P = { ...SOLTO_O, ...ikBaixo(1, 480, 545), concha: 'd' };      // "até voltar a chover": a palma para cima, o rosto erguido para o céu
const PAO_E = { ...SOLTO_O, ...ikRamo(-1, 130, 548, 1) };   // [v170 rev] o pão da viúva na mão ESQUERDA (o espelho do PAO_D: o mesmo ramo, cotovelo baixo e para dentro), longe do menino que fica à direita dela
// [v170 rev · regras 5/199] o gesto que SAI DO REPOUSO para o lado de fora: o alvo da mão primeiro gira no ombro com o braço quase reto (a mão vai para FORA, longe do
//   cabelo comprido que aparece atrás do braço quando ele sai do repouso) e só depois sobe até o alvo; o cotovelo no MESMO ramo do gesto o caminho todo (regra 48)
const viaFora = (A, B, k, sd = 1, aFora = 30) => { k = clamp(k); const o = { ...(k > 0.5 ? B : A) }, S = [OMBRO[sd], 455], a = bracoPos(_angPad(A), sd).mao, b = bracoPos(_angPad(B), sd).mao,
    pa = Math.atan2(a[0] - S[0], a[1] - S[1]), pb = Math.atan2(b[0] - S[0], b[1] - S[1]), ra = Math.hypot(a[0] - S[0], a[1] - S[1]), rb = Math.hypot(b[0] - S[0], b[1] - S[1]), pm = sd * aFora * Math.PI / 180;
  let an, rr; if (k < 0.45) { an = lerp(pa, pm, sm(k / 0.45)); rr = ra; } else { const k2 = sm((k - 0.45) / 0.55); an = lerp(pm, pb, k2); rr = lerp(ra, rb, k2); }
  Object.assign(o, ikRamo(sd, S[0] + rr * Math.sin(an), S[1] + rr * Math.cos(an), ramoGesto(A, B, sd))); return o; };
const F_PERTO = 34, F_ABERTO = 38;
const PAO_PERTO = 0.24;   // o pão erguido de frente para a câmera (S1: entre as mãos)
// [169] o CESTO VAZIO de 107, 1,3× maior (o cesto de pão da casa da viúva; a pega continua NA MÃO: o ponto da alça é reposto depois da escala)
const CESTO_ESC = 1.3;
function cestoVazio169(k, rot, luzc) { const H = maoW(k, 1), Hf = noRaio(H, cam.position.distanceTo(H) - 0.08);
  poeAdereco(CESTO_E, Hf, luzc, 'v', rot); CESTO_E.m.scale.setScalar(CESTO_ESC); CESTO_E.m.updateMatrixWorld(); const a = ptAdereco(CESTO_E, ...CESTO_ALCA); CESTO_E.m.position.add(Hf.clone().sub(a)); CESTO_E.m.updateMatrixWorld();
  segura('cesto vazio', k, 1, H, '#b07838'); }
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
  FONTE.visible = false; BANCAS.visible = false; CAO.G.visible = false; MESA_G.visible = false; PEDRA_G.visible = false; _cao = null; MIGALHAS.forEach(m => { m.userData.o = null; m.userData.mesa = false; }); _migReg = [];
  _clamor = null; _silencio = null; _despacha = null; _ajoelha = null; _metafora = false; _curada = null; _fe = null;
  _naoConta = null; _luzPai = null; _serioJ = null; _metafora = false; _moedas = null; _anda = null; _maoBraco = null; _recua = null; _segue = null;
  _luzDeus = null; _luzChao = null; _altar = null; _tenda = null; _caminho = null; _peles = null; _reage = null; _pedra = null; _segObj = null; _pousa = []; _pote = null; _fio = null; _diaCeu = null;
  _padiola = null; _encosta = null; _luzJovem = null; _maosDadas = null; _senta = null; _corre = null; _temor = null; _padInteira = false; _fimLugar = null;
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

  // [169] os planos. Efeitos e objetos presos a cartões são POSTOS DEPOIS do P_/grp do quadro (W11 / regra 198): nada usa a posição de outro quadro.
  const G3 = (LL, p, pf) => grp(LL, p, {}, pf || ((k, tt) => LL[k]));
  ESC.filho = 0.72;   // o menino (a escala de criança de 104/110)
  for (const G of [POTE, BOTIJA, TIGELA_V, LENHA]) G.visible = false; PAO3.visible = false; FIO.visible = false; FOGO_F.visible = false; AZEITE_T.visible = false;
  // os objetos PARADOS no banco (o pote, a botija, a tigela e, de 28,4 a 56,46, o feixe deitado); 'fora' = os que estão nas mãos neste plano
  const nivelPote = tt => tt >= 59.95 ? 1.0 : 0.12;   // (S4) um PUNHADO até o pão do 21; CHEIO depois dos dias que passam
  const bancoProps = (fora = []) => { const lista = [];
    if (!fora.includes('pote')) { poteNivel(nivelPote(t)); poeObj(POTE, POTE_P.clone().setY(BANCO_H9 + POTE_HT / 2), POTE_HT); lista.push(['pote', POTE, BANCO_H9]); }
    if (!fora.includes('botija')) { poeObj(BOTIJA, BOTIJA_P.clone().setY(BANCO_H9 + BOTIJA_HT / 2), BOTIJA_HT); lista.push(['botija', BOTIJA, BANCO_H9]); }
    if (!fora.includes('tigela')) { TIGELA_V.visible = true; TIGELA_V.position.copy(TIGELA_P); TIGELA_V.updateMatrixWorld(true); lista.push(['tigela', TIGELA_V, BANCO_H9]); if (t >= 66.0) { AZEITE_T.visible = true; AZEITE_T.position.y = 0.07; } }   // [v170 rev] o nível do fim do 24 (0,035 + 0,035)
    if (!fora.includes('lenha') && t >= 28.4 && t < 56.46) { poeLenha(LENHA_P, 1); lista.push(['lenha', LENHA, BANCO_H9]); }
    // (regra 68, como o cenário herdado em nuvensDoPlano) o objeto PARADO no banco que ficaria CORTADO pela borda em alguma amostra do plano sai do plano INTEIRO; o que fica é conferido pela S2/S3
    const key = _cena; if (!_propCache[key] && _camSpec) { const fora2 = new Set(); for (const tt of [_camSpec.a, (_camSpec.a + _camSpec.b) / 2, _camSpec.b - 1e-3]) { _camSpec.f(tt); for (const [n, G] of lista) if (cortado(G)) fora2.add(n); } _camSpec.f(t); _propCache[key] = fora2; }
    for (const [n, G, y] of lista) { if (_propCache[key] && _propCache[key].has(n) && TESTE !== 'propCortado') { G.visible = false; if (n === 'tigela') AZEITE_T.visible = false; continue; } _pousa.push({ nome: n, G, y }); } };
  // segura o objeto G (meio em C) com as duas mãos de k: devolve as poses dos braços; registra a S1
  const segura2 = (k, C, w, dv = 8) => { const M = maosBaixo(k, C, w, dv); _segObj = { k, C: C.clone() }; return { ...SOLTO_O, ...M }; };
  const ida = (A, B, k) => arco(A, B, k);
  if (t < 2.77) {
    // ——— 01 · "a viúva de sarepta tá no limite:": a VIÚVA de perto (o momento-título: ≥ 40%), junto da casa, preocupada: o olhar baixo, sem lágrima ———
    _cena = '01 limite'; _foco = ['viuva']; _alt = 0.40;
    amb('dia');
    closeA(H_R, 0, 2.77, -6, -3, 3.3, 3.15, 1.3, 34, 0.1);
    bancoProps();
    G3({ viuva: H_R }, { viuva: { e: 'sad', look: -0.1, queixo: 0.2 * ease(t, 1.6, 2.2) } });
  } else if (t < 5.07) {
    // ——— 02 · "seca pegando forte,": aberto e baixo: o chão RACHADO, os arbustos secos, o céu limpo sem nuvem de chuva; a viúva olha para o céu ———
    _cena = '02 seca'; _foco = ['viuva']; _alt = 0.25;
    amb('dia');
    const al = [SAR - 1.95, 1.05, -4.2]; camMove(t, 2.77, 5.07, pos(al, -24, 6.4, -0.05), pos(al, -20, 6.1, -0.05), al, al, F_ABERTO);
    bancoProps();
    const ke = ease(t, 3.2, 3.7);
    G3({ viuva: H_R }, { viuva: { e: 'sad', look: lerp(0.0, 0.15, ke), ergue: 0.9 * ke, cima: 0.25 * ke } });
  } else if (t < 9.5) {
    // ——— 03 · "ela e o filho com praticamente nada pra comer.": a mãe ergue o CESTO e olha dentro: VAZIO (o fundo escuro); o filho ao lado olha também; os dois tristes ———
    _cena = '03 nada'; _foco = ['viuva', 'filho']; _alt = 0.25;
    amb('dia');
    const al = [SAR - 1.4, 0.95, -4.1]; camMove(t, 5.07, 9.5, pos(al, 0, 5.35, 0.35), pos(al, 0, 5.3, 0.35), al, al, F_ABERTO);
    bancoProps();
    const kt = ease(t, 5.6, 6.1);
    G3({ viuva: H_R, filho: rel(-1.89, -4.05) }, { viuva: { e: 'sad', look: 0.5 * kt, cabeca: 4 * kt, queixo: 0.3 * kt, ...arco(SOLTO_O, CESTO_SOBE, kt), segura: true }, filho: { e: 'sad', look: 0.55, queixo: 0.2 } });
    if (_pose.viuva) cestoVazio169('viuva', 0, L);
    _obj = ['cesto vazio', [CESTO_E.m]]; _objMin = 0.10; _cestoVazio = { k: 'viuva' };
  } else if (t < 12.5) {
    // ——— 04 · "aí o elias chega na porta da cidade": a câmera FIXA diante da muralha; ELIAS (o profeta: manto de pelo, turbante de pano) atravessa da esquerda e PARA
    //      diante da PORTA DA CIDADE (o arco escuro atrás) ———
    _cena = '04 chega'; _foco = ['elias']; _alt = 0.25;
    amb('dia');
    const al = [SAR - 7.4, 1.0, -3.0], camF = () => camAt(pos(al, 0, 8.6, -0.2), al, F_ABERTO, false); camF(); _camSpec = { a: 9.5, b: 12.5, f: camF };
    const w = eliasP(t);
    G3({ elias: E1 }, { elias: { e: 'serenoN', look: 0.25, ...passoDe('elias', t, w) } }, (k, tt) => eliasP(tt).p);
    _anda = { ks: ['elias'], dir: 1 };
  } else if (t < 14.15) {
    // ——— 05 · "e vê ela catando lenha,": Elias, parado à esquerda, VIRA a cabeça para ela; a viúva, à direita, PEGA o FEIXE de lenha encostado no monte e o ergue nas mãos ———
    _cena = '05 lenha'; _foco = ['elias', 'viuva']; _alt = 0.25;
    amb('dia');
    const al = [SAR - 5.45, 0.95, -3.4]; camMove(t, 12.5, 14.15, pos(al, 18, 8.4, 0.0), pos(al, 18, 8.2, 0.0), al, al, F_ABERTO);   // (a câmera BAIXA: as cabeças ficam acima do vão da porta da cidade — regra 109)
    poe('viuva', ...VP);
    const P0 = V3(PILHA_L.x + 0.16, PILHA_H + LENHA_HT / 2 * Math.cos(0.35) + 0.012, PILHA_L.z), Pm = naFrente('viuva', 660, 0.1), T = [12.95, 13.35], C = objEm(t, [T[0], T[1], 99, 99], P0, P0, Pm);
    const kp = ease(t, 12.6, T[0] - 0.02), M = segura2('viuva', C, 0.12);
    poeLenha(C, 0); if (t < T[0]) { _segObj = null; _pousa.push({ nome: 'lenha', G: LENHA, y: PILHA_H }); }   // (o feixe amarrado EM PÉ em cima do monte; ela o tira dali e o traz à frente do corpo)
    const kv = ease(t, 12.55, 12.9);
    G3({ elias: E1, viuva: VP }, { elias: { e: 'serenoN', look: lerp(0.0, 0.6, kv), cabeca: 4 * kv }, viuva: { e: 'serenoN', look: 0.0, queixo: 0.25, ...(t < T[0] ? alcanca('viuva', M, kp) : M) } });
    _olhar = { k: 'elias', lado: 1, a: 12.55, b: 12.9 };   // (O1 · regra 131: "vê" vira a cabeça e as pupilas)
    _obj = ['lenha', [LENHA]]; _objMin = 0.10;
  } else if (t < 16.7) {
    // ——— 06 · "e manda na maior calma:": Elias de perto, tranquilo, um sorriso leve; a mão direita começa a se abrir para ela ———
    _cena = '06 calma'; _foco = ['elias']; _alt = 0.40;
    amb('dia');
    closeA(E1, 14.15, 16.7, -10, -7, 3.85, 3.7, 1.3, 34, 0.1);   // [v170 rev] um pouco mais aberto: a palma que se abre no fim fica a ≥ 8% da borda direita
    const k6 = ease(t, 16.05, 16.5);   // [v170 rev] a mão direita de Elias se abre para ela AINDA no close (de perto o caminho fica longe do cabelo comprido; no 07, pequeno, ele já a tem aberta: regras 81/199)
    G3({ elias: E1 }, { elias: { e: t < 14.55 ? 'serenoN' : 'alegre', look: 0.55, cabeca: 3, ...viaFora(SOLTO_O, VOCE_D, k6), concha: k6 > 0.85 ? 'd' : null } });   // (o sorriso nasce DENTRO do plano: regra 81)
  } else if (t < 19.6) {
    // ——— 07 · "'me traz um pouco de água pra eu beber?'": os dois: Elias pede com a PALMA PARA CIMA estendida para ela; ela, com o feixe nas mãos, olha para ele ———
    _cena = '07 agua'; _foco = ['elias', 'viuva']; _alt = 0.25;
    amb('dia');
    const al = [SAR - 5.45, 0.95, -3.4]; camMove(t, 16.7, 19.6, pos(al, 6, 8.3, 0.1), pos(al, 6, 8.1, 0.1), al, al, F_ABERTO);
    poe('viuva', ...VP); const C = naFrente('viuva', 660, 0.1), M = segura2('viuva', C, 0.12); poeLenha(C, 0);
    G3({ elias: E1, viuva: VP }, { elias: { e: fala(t, 17.2, 19.08, 'falaAlegre', 'alegre'), look: 0.6, cabeca: 3, ...VOCE_D, concha: 'd' }, viuva: { e: 'serenoN', look: -0.55, ...M } });   // [v170 rev] a palma PARA CIMA estendida para ela o plano todo (aberta no fim do 06): pequeno no quadro, o caminho do repouso até ela passava a 2,8% do cabelo comprido (regra 199)
    _falam.push('elias'); _obj = ['lenha', [LENHA]]; _objMin = 0.10;
  } else if (t < 21.4) {
    // ——— 08 · "quando ela vai,": a câmera FIXA; ela PARTE para a direita (para casa) com o feixe nas mãos, cruzando ≥ 1/3 da largura (regra 38) ———
    _cena = '08 vai'; _foco = ['viuva']; _alt = 0.25;
    amb('dia');
    const al = [SAR - 3.9, 1.0, -3.9], camF = () => camAt(pos(al, 0, 6.6, 0.6), al, F_ABERTO, false); camF(); _camSpec = { a: 19.6, b: 21.4, f: camF };
    const w = viuvaP(t); poe('viuva', ...w.p); const C = naFrente('viuva', 660, 0.1), M = segura2('viuva', C, 0.12); poeLenha(C, 0);
    G3({ viuva: VP }, { viuva: { e: 'serenoN', look: 0.35, ...M, ...passoDe('viuva', t, w) } }, (k, tt) => viuvaP(tt).p);
    _anda = { ks: ['viuva'], dir: 1 }; _partida = { viuva: proj(w.p[0], 1.0, w.p[1])[0] };
    _obj = ['lenha', [LENHA]]; _objMin = 0.10;
  } else if (t < 25.65) {
    // ——— 09 · "ele ainda puxa: 'e traz também um pedaço de pão'.": Elias, de outro lado, estende a palma para ela (que vai, à direita) e pede ———
    _cena = '09 puxa'; _foco = ['elias']; _alt = 0.30;
    amb('dia');
    closeA(E1, 21.4, 25.65, -14, -17, 4.3, 4.1, 1.2, 34, 0.15);
    const kp = ease(t, 21.5, 21.95) * (1 - ease(t, 25.0, 25.5));
    G3({ elias: E1 }, { elias: { e: fala(t, 23.06, 25.11, 'falaAlegre', 'alegre'), look: 0.6, cabeca: 3, ...arco(SOLTO_O, CHAMA_D, kp), concha: kp > 0.85 ? 'd' : null } });
    _falam.push('elias');
  } else if (t < 29.3) {
    // ——— 10 · "ela vira e solta a real, sem rodeio:": parada atrás da ponta do banco, ela VIRA a cabeça e os olhos para Elias (à esquerda) e, séria, POUSA o feixe deitado no banco ———
    _cena = '10 vira'; _foco = ['viuva']; _alt = 0.30;
    amb('dia');
    const al = [H_R[0] + 0.15, 1.0, -4.1]; camMove(t, 25.65, 29.3, pos(al, -14, 5.2, 0.5), pos(al, -14, 5.0, 0.5), al, al, F_ABERTO);
    bancoProps(['lenha']);
    poe('viuva', ...H_R);
    const T = [27.55, 28.3], Pm = naFrente('viuva', 660, 0.1), P1 = LENHA_P.clone(), C = t < T[0] ? Pm : Pm.clone().lerp(P1, ease(t, T[0], T[1])), dk = ease(t, T[0], T[1]);
    poeLenha(C, dk); const M = segura2('viuva', C, 0.12), kr = ease(t, 26.25, 26.65), ks = ease(t, 28.35, 28.75);
    if (t >= T[1]) { _segObj = null; _pousa.push({ nome: 'lenha', G: LENHA, y: BANCO_H9 }); }
    G3({ viuva: H_R }, { viuva: { e: 'serenoN', look: lerp(0.3, -0.6, kr), cabeca: lerp(2, -5, kr), queixo: 0.2 * dk * (1 - ks), ...(t < T[1] ? M : arco(M, SOLTO_O, ks)) } });
    _olhar = { k: 'viuva', lado: -1, a: 26.25, b: 26.65 };
    if (dk < 0.6) { _obj = ['lenha', [LENHA]]; _objMin = 0.10; }   // (o objeto do VERBO enquanto está nas mãos; deitado no banco ele já é cenário do 11)
  } else if (t < 30.93) {
    // ——— 11 · "'não tenho pão,": ela dá o passo até o pote e diz que não, com a PALMA à frente do peito e a cabeça balançando, triste ———
    _cena = '11 nao'; _foco = ['viuva']; _alt = 0.30;
    amb('dia');
    const al = [SAR - 0.75, 1.15, -4.2], camF = () => camAt(pos(al, -6, 6.3, 0.3), al, F_ABERTO, false); camF(); _camSpec = { a: 29.3, b: 30.93, f: camF };
    bancoProps();
    const w = viuvaP(t), ng = 8 * Math.sin((t - 30.2) * 9) * pulso(t, 30.2, 0.65);
    G3({ viuva: H_B }, { viuva: { e: t < 29.55 ? 'serenoN' : fala(t, 29.71, 30.61, 'falaTriste', 'sad'), look: -0.5, cabeca: -3, nega: ng, ...passoDe('viuva', t, w) } }, (k, tt) => viuvaP(tt).p);
    _anda = { ks: ['viuva'], dir: 1 }; _falam.push('viuva');
  } else if (t < 34.3) {
    // ——— 12 · "só um punhado de farinha e um pouco de azeite…": ela PEGA o POTE do banco, ergue e INCLINA a boca para nós: lá no fundo, só um PUNHADO de farinha;
    //      em "azeite" olha para a BOTIJA no banco ———
    _cena = '12 punhado'; _foco = ['viuva']; _alt = 0.30;
    amb('dia');
    const al = [SAR - 0.1, 0.95, -4.0]; camMove(t, 30.93, 34.3, pos(al, 8, 4.85, 0.75), pos(al, 8, 4.7, 0.75), al, al, F_PERTO);   // [v170 rev] 10% mais longe: a botija a ≥ 8% da borda (estava a 5,1%)
    bancoProps(['pote']); poe('viuva', ...H_B);
    const P0 = POTE_P.clone().setY(BANCO_H9 + POTE_HT / 2), Pm = naFrente('viuva', 660, 0.1), T = [31.25, 31.65], C = objEm(t, [T[0], T[1], 99, 99], P0, P0, Pm), inc = 0.75 * ease(t, 31.7, 32.1);
    poteNivel(nivelPote(t)); poeObj(POTE, C, POTE_HT, inc); const M = segura2('viuva', C, 0.13), kp = ease(t, 30.95, T[0] - 0.02);
    if (t < T[0]) { _segObj = null; _pousa.push({ nome: 'pote', G: POTE, y: BANCO_H9 }); }
    const ka = ease(t, 32.9, 33.25);
    G3({ viuva: H_B }, { viuva: { e: fala(t, 31.26, 33.9, 'falaTriste', 'sad'), look: lerp(-0.2, 0.55, ka), queixo: 0.3 * (1 - ka), ...(t < T[0] ? alcanca('viuva', M, kp) : M) } });
    _falam.push('viuva'); _obj = ['pote', [POTE]]; _objMin = 0.10; _pote = { nivel: POTE.userData.nivel };
  } else if (t < 38.75) {
    // ——— 13 · "tô pegando lenha pra fazer a última comida pra mim e pro meu filho,": ela devolve o pote ao banco; em "filho" vira para o MENINO, que está ao lado, e abre a palma para ele ———
    _cena = '13 filho'; _foco = ['viuva', 'filho']; _alt = 0.25;
    amb('dia');
    const al = [SAR + 0.35, 0.95, -4.3]; camMove(t, 34.3, 38.75, pos(al, -4, 6.4, 0.4), pos(al, -4, 6.2, 0.4), al, al, F_ABERTO);
    bancoProps(['pote']); poe('viuva', ...H_B);
    const P1 = POTE_P.clone().setY(BANCO_H9 + POTE_HT / 2), Pm = naFrente('viuva', 660, 0.1), T = [34.45, 34.95], C = t < T[0] ? Pm : Pm.clone().lerp(P1, ease(t, T[0], T[1])), inc = 0.75 * (1 - ease(t, 34.35, 34.7));
    poteNivel(nivelPote(t)); poeObj(POTE, C, POTE_HT, inc); const M = segura2('viuva', C, 0.13), ks = ease(t, T[1] + 0.05, T[1] + 0.45);
    if (t >= T[1]) { _segObj = null; _pousa.push({ nome: 'pote', G: POTE, y: BANCO_H9 }); }
    const kf = ease(t, 37.35, 37.8), kp = ease(t, 37.5, 37.95) * (1 - ease(t, 38.3, 38.7));
    const braco = t < T[1] ? M : t < 37.5 ? arco(M, SOLTO_O, ks) : arco(SOLTO_O, PALMA_DA, kp);
    G3({ viuva: H_B, filho: rel(0.95, -4.6) }, { viuva: { e: fala(t, 34.7, 38.43, 'falaTriste', 'sad'), look: lerp(-0.4, 0.55, kf), cabeca: lerp(-2, 4, kf), ...braco, concha: t >= 37.5 && kp > 0.85 ? 'd' : null }, filho: { e: 'sad', look: -0.5 } });
    _olhar = { k: 'viuva', lado: 1, a: 37.35, b: 37.8 }; _falam.push('viuva');
  } else if (t < 40.6) {
    // ——— 14 · "e depois é isso'.": ela de perto, triste, o olhar baixo (o fim da comida) ———
    _cena = '14 isso'; _foco = ['viuva']; _alt = 0.40;
    amb('dia');
    closeA(H_B, 38.75, 40.6, -4, -2, 3.65, 3.55, 1.25, 34, 0.12);   // [v170 rev] o pote a ≥ 8% da borda de baixo
    bancoProps();
    G3({ viuva: H_B }, { viuva: { e: fala(t, 39.07, 40.06, 'falaTriste', 'sad'), look: 0.0, queixo: 0.35 * ease(t, 39.4, 39.9) } });
    _falam.push('viuva');
  } else if (t < 43.69) {
    // ——— 15 · "e ele: 'não fica com medo;": Elias de perto, junto da casa, sorriso calmo, a palma PARA CIMA para ela ———
    _cena = '15 medo'; _foco = ['elias']; _alt = 0.40;
    amb('dia');
    closeA(E2, 40.6, 43.69, 10, 8, 4.5, 4.4, 1.3, 34, 0.1);   // [v170 rev] um pouco mais aberto: o brilho no corte 15 → 16 (o manto escuro enchia o quadro: 133 → 163)
    bancoProps();
    const kp = ease(t, 41.3, 41.75);
    G3({ elias: E2 }, { elias: { e: fala(t, 42.46, 43.42, 'falaAlegre', 'alegre'), look: 0.55, cabeca: 3, ...arco(SOLTO_O, PALMA_DA, kp), concha: kp > 0.85 ? 'd' : null } });
    _falam.push('elias');
  } else if (t < 45.92) {
    // ——— 16 · "faz do jeito que você falou,": os dois; em "você" a palma de Elias, PARA CIMA, vai estendida para ela (regra 58) ———
    _cena = '16 voce'; _foco = ['elias', 'viuva']; _alt = 0.25;
    amb('dia');
    const al = [SAR - 0.92, 0.95, -3.7]; camMove(t, 43.69, 45.92, pos(al, 6, 7.6, 0.4), pos(al, 6, 7.45, 0.4), al, al, F_ABERTO);   // [v170 rev] a mira 20 cm à esquerda: a botija (a 5,6% da borda) e a tigela saem do quadro inteiras (regra 68); a distância de antes (o brilho do corte 15 → 16)
    bancoProps();
    const kv = ease(t, 44.5, 44.95);
    G3({ elias: E2, viuva: H_B }, { elias: { e: fala(t, 43.96, 45.65, 'falaAlegre', 'alegre'), look: 0.6, cabeca: 3, ...arco(PALMA_DA, VOCE_D, kv), concha: 'd' }, viuva: { e: 'serenoN', look: -0.55, cabeca: -3 } });
    _falam.push('elias');
  } else if (t < 48.65) {
    // ——— 17 · "só que primeiro faz um bolinho pra mim…": Elias, sorrindo; em "pra mim" a palma DEITADA no peito, abaixo da barba ———
    _cena = '17 bolinho'; _foco = ['elias']; _alt = 0.35;
    amb('dia');
    closeA(E2, 45.92, 48.65, 10, 12, 3.9, 3.8, 1.25, 34, 0.12);
    bancoProps();
    const kv = ease(t, 46.0, 46.4), km = ease(t, 47.9, 48.25) * (1 - ease(t, 48.3, 48.6));   // ("pra mim": a cabeça inclina, o sorriso; sem a mão no peito: a barba longa, regra 199)
    G3({ elias: E2 }, { elias: { e: fala(t, 46.19, 48.37, 'falaAlegre', 'alegre'), look: 0.5, cabeca: 2, ...arco(VOCE_D, PALMA_DA, kv), concha: 'd', cabeca: 2 + 4 * km } });
    _falam.push('elias');
  } else if (t < 50.7) {
    // ——— 18 · "depois você faz pra vocês,": a mãe e o FILHO: em "vocês" ela olha para o menino e os dois sorriem (há esperança) ———
    _cena = '18 voces'; _foco = ['viuva', 'filho']; _alt = 0.25;
    amb('dia');
    const al = [SAR + 0.35, 0.95, -4.3]; camMove(t, 48.65, 50.7, pos(al, 12, 6.6, 0.45), pos(al, 12, 6.4, 0.45), al, al, F_ABERTO);
    bancoProps();
    const kf = ease(t, 49.6, 50.0);
    G3({ viuva: H_B, filho: rel(0.95, -4.6) }, { viuva: { e: t < 49.75 ? 'serenoN' : 'alegre', look: lerp(-0.5, 0.55, kf), cabeca: lerp(-3, 3, kf) }, filho: { e: t < 49.9 ? 'serenoN' : 'alegre', look: -0.55 } });
  } else if (t < 54.77) {
    // ——— 19 · "porque a farinha não vai acabar e o azeite não vai faltar": de perto, o POTE e a BOTIJA no banco, e ela atrás: em "farinha" olha para o pote, em "azeite" para a botija ———
    _cena = '19 promessa'; _foco = ['viuva']; _alt = 0.30;
    amb('dia');
    const al = [SAR - 0.1, 0.95, -4.0]; camMove(t, 50.7, 54.77, pos(al, -6, 5.0, 0.8), pos(al, -6, 4.8, 0.8), al, al, F_PERTO);   // [v170 rev] a botija estava a 3,5% da borda (S2)
    bancoProps();
    const kpo = ease(t, 51.0, 51.4), kbo = ease(t, 52.7, 53.1);
    G3({ viuva: H_B }, { viuva: { e: 'alegre', look: lerp(lerp(0.0, -0.2, kpo), 0.5, kbo), queixo: 0.3 * kpo } });
    _obj = ['o pote e a botija', [POTE, BOTIJA]]; _objMin = 0.10;
  } else if (t < 56.46) {
    // ——— 20 · "até voltar a chover'.": Elias ergue o rosto para o céu limpo, a palma para cima ———
    _cena = '20 chover'; _foco = ['elias']; _alt = 0.35;
    amb('dia');
    closeA(E2, 54.77, 56.46, -26, -24, 3.8, 3.65, 1.3, 34, -0.15);
    bancoProps();
    const ke = ease(t, 54.95, 55.4);
    G3({ elias: E2 }, { elias: { e: 'alegre', look: lerp(0.5, 0.1, ke), ergue: 1.1 * ke, cima: 0.25 * ke, ...arco(SOLTO_O, CEU_P, ke), concha: ke > 0.85 ? 'd' : null } });
  } else if (t < 59.95) {
    // ——— 21 · "do nada ela acredita e faz,": junto do FORNO aceso, ela segura o BOLINHO de frente; em "acredita" faz que sim e sorri; em "faz" DEITA o pão na chapa ———
    _cena = '21 faz'; _foco = ['viuva']; _alt = 0.30;
    amb('dia');
    const al = [H_F[0], 0.82, -4.0]; camMove(t, 56.46, 59.95, pos(al, -8, 3.8, 0.65), pos(al, -8, 3.7, 0.65), al, al, F_PERTO);   // [v170 rev] mais perto: o pão a ≥ 11% da altura (estava a 10%)
    bancoProps(); FOGO_F.visible = true;
    poe('viuva', ...H_F);
    const T = [58.6, 59.15], Pm = naFrente('viuva', 690, 0.2).add(V3(0, 0.08, 0)), P1 = V3(FORNO_C.x, FORNO_H + 0.05 + 0.035, FORNO_C.z), C = t < T[0] ? Pm : Pm.clone().lerp(P1, ease(t, T[0], T[1])), dk = ease(t, T[0], T[1]);
    PAO3.visible = true; PAO3.quaternion.setFromAxisAngle(camR(), Math.PI / 2 * (1 - dk)); PAO3.position.copy(C); PAO3.updateMatrixWorld();
    const M = segura2('viuva', C, PAO_PERTO / 2 + 0.03, 20), ks = ease(t, T[1] + 0.05, T[1] + 0.45);   // [v170 rev] as mãos um pouco abaixo do meio do pão: os braços quase retos na descida (o cotovelo direito abria 45 px: mão no quadril, regra 82)
    if (t >= T[1]) { _segObj = null; _pousa.push({ nome: 'pão', G: PAO3, y: FORNO_H + 0.05, raio: 0.035 }); }
    const sim = 5 * Math.sin((t - 57.9) * 10) * pulso(t, 57.9, 0.6);
    G3({ viuva: H_F }, { viuva: { e: t < 57.85 ? 'serenoN' : 'alegre', look: 0.0, cabeca: sim, queixo: 0.15 + 0.15 * dk, ...(t < T[1] ? M : arco(M, SOLTO_O, ks)) } });
    if (t < T[0]) { _obj = ['pão', [PAO3]]; _objMin = 0.10; }
  } else if (t < 61.95) {
    // ——— 22 · "e aí os dias vão passando": a câmera FIXA na casa; o DIA passa no céu só por tons CLAROS (regras 15/23): dia parado → azul-claro → creme → TARDE DOURADA
    //      parada → creme da manhã → azul-claro da manhã → dia parado (a manhã seguinte, a do 23). Sem lilás nem magenta; a luz no rosto só esquenta um pouco ———
    //      [v170 rev 2] o plano começa em 59,95 (o pão já está na chapa desde 59,15) e vai até 61,95 ("a panela" começa em 61,97): três estados PARADOS de ≥ 0,3 s
    _cena = '22 dias'; _foco = ['viuva']; _alt = 0.25;
    const R22 = [['dia', 60.3], ['ceuClaro', 60.47], ['ceuCreme', 60.62], ['ceuDourado', 60.8], ['ceuDourado', 61.15], ['manhaCreme', 61.32], ['manhaClaro', 61.47], ['dia', 61.65]];
    if (t < R22[0][1] || t >= R22[R22.length - 1][1]) amb('dia'); else { let i = 0; while (t >= R22[i + 1][1]) i++; amb(R22[i][0], R22[i + 1][0], (t - R22[i][1]) / (R22[i + 1][1] - R22[i][1])); }
    _diaCeu = { k: 1 };
    const al = [SAR + 0.8, 1.15, -4.4], camF = () => camAt(pos(al, 0, 9.0, 0.5), al, F_ABERTO, false); camF(); _camSpec = { a: 59.95, b: 61.95, f: camF };
    bancoProps(); FOGO_F.visible = true;
    G3({ viuva: H_F, filho: F_PORTA }, { viuva: { e: 'alegre', look: 0.4 }, filho: { e: 'alegre', look: -0.4 } });
  } else if (t < 64.04) {
    // ——— 23 · "e a panela continua com farinha,": OUTRA MANHÃ: ela pega o pote de novo e inclina a boca para nós: CHEIO de farinha ———
    _cena = '23 cheio'; _foco = ['viuva']; _alt = 0.30;
    amb('dia');
    const al = [SAR - 0.02, 0.95, -4.0]; camMove(t, 61.95, 64.04, pos(al, -9, 4.75, 0.75), pos(al, -9, 4.6, 0.75), al, al, F_PERTO);   // [v170 rev] a botija estava a 2,4% da borda (S2): 8 cm de mira para a direita e 8% mais longe
    bancoProps(['pote']); poe('viuva', ...H_B);
    const P0 = POTE_P.clone().setY(BANCO_H9 + POTE_HT / 2), Pm = naFrente('viuva', 660, 0.1), T = [62.2, 62.6], C = objEm(t, [T[0], T[1], 99, 99], P0, P0, Pm), inc = 0.75 * ease(t, 62.65, 63.05);
    poteNivel(nivelPote(t)); poeObj(POTE, C, POTE_HT, inc); const M = segura2('viuva', C, 0.13), kp = ease(t, 61.98, T[0] - 0.02);
    if (t < T[0]) { _segObj = null; _pousa.push({ nome: 'pote', G: POTE, y: BANCO_H9 }); }
    G3({ viuva: H_B }, { viuva: { e: 'alegre', look: 0.0, queixo: 0.25 * ease(t, 62.6, 63.0), ...(t < T[0] ? alcanca('viuva', M, kp) : M) } });
    _obj = ['pote', [POTE]]; _objMin = 0.10; _pote = { nivel: POTE.userData.nivel };
  } else if (t < 66.65) {
    // ——— 24 · "a botija continua com azeite,": ela dá o passo até a botija, pega e INCLINA sobre a tigela: o fio de AZEITE desce na vertical e a tigela enche ———
    _cena = '24 azeite'; _foco = ['viuva']; _alt = 0.30;
    amb('dia');
    const al = [SAR + 0.12, 0.95, -4.0]; camMove(t, 64.04, 66.65, pos(al, 8, 6.1, 0.65), pos(al, 8, 5.95, 0.65), al, al, F_PERTO);   // [v170 rev] mais aberto que o 23 (regra 78: tamanho ≥ 15% diferente)
    bancoProps(['botija']);
    const w = viuvaP(t); poe('viuva', ...w.p);
    const P0 = BOTIJA_P.clone().setY(BANCO_H9 + BOTIJA_HT / 2), Pm = V3(TIGELA_P.x - 0.24, BANCO_H9 + 0.18, TIGELA_P.z - 0.02), T = [64.9, 65.2, 66.12, 66.36], C = objEm(t, T, P0, P0, Pm), inc = 1.75 * ease(t, 65.15, 65.45) * (1 - ease(t, 65.92, 66.12));
    poeObj(BOTIJA, C, BOTIJA_HT, 0, inc); const M = segura2('viuva', C, 0.13, 18), kp = ease(t, 64.65, T[0] - 0.02), ks = ease(t, T[3] + 0.02, T[3] + 0.27);
    if (t < T[0] || t >= T[3]) { _segObj = null; _pousa.push({ nome: 'botija', G: BOTIJA, y: BANCO_H9 }); }   // (no banco antes de pegar e depois de devolver)
    const ko = ease(t, 65.38, 65.53), kr = ease(t, 65.9, 66.02), nv = 0.035 + 0.035 * ease(t, 65.45, 66.0);   // (o fio desce do bico, a tigela enche NA palavra "azeite" 65,68–66,29; ao endireitar a botija o fio cai inteiro para a tigela)
    if (ko - kr > 0.01) { const Bw = BOTIJA.localToWorld(BICO_L.clone()), E = V3(Bw.x, BANCO_H9 + nv, Bw.z), L2 = Math.max(0.01, Bw.y - E.y), top = Bw.y - L2 * kr, bot = Bw.y - L2 * ko;
      FIO.visible = true; FIO.position.set(Bw.x, (top + bot) / 2, Bw.z); FIO.scale.set(1, top - bot, 1); FIO.updateMatrixWorld();
      _fio = { k: 'viuva', bico: V3(Bw.x, top, Bw.z), fim: V3(Bw.x, bot, Bw.z), alvo: E, chega: ko >= 0.99 }; }
    if (t >= 65.45) { AZEITE_T.visible = true; AZEITE_T.position.y = nv; TIGELA_V.updateMatrixWorld(true); }
    const braco = t < T[0] ? alcanca('viuva', M, kp) : t < T[3] ? M : reta(M, SOLTO_O, ks);   // (pega, despeja, devolve e SOLTA: as mãos caídas antes do corte)
    G3({ viuva: H_B }, { viuva: { e: 'alegre', look: 0.35, queixo: 0.3 * ease(t, 65.1, 65.5) * (1 - ease(t, 66.1, 66.4)), ...braco, ...passoDe('viuva', t, w) } }, (k, tt) => viuvaP(tt).p);
    _anda = { ks: ['viuva'], dir: 1 }; _obj = ['a botija', [BOTIJA]]; _objMin = 0.10;
  } else if (t < 69.63) {
    // ——— 25 · "e os três comem por muito tempo.": Elias, a viúva e o menino, juntos diante do banco, cada um com o seu pão; em "comem" o menino MORDE o dele; todos sorriem ———
    _cena = '25 comem'; _foco = ['elias', 'viuva', 'filho']; _alt = 0.25; _grupo = { nome: 'os três', ks: ['elias', 'viuva', 'filho'], n: 3 };
    amb('dia');
    const al = [SAR - 0.41, 0.9, -3.1]; camMove(t, 66.65, 69.63, pos(al, 0, 7.05, 0.35), pos(al, 0, 6.95, 0.35), al, al, F_ABERTO);   // [v170 rev] mais perto e o menino mais à frente: ele estava com 24% (< 25%)
    bancoProps();
    const kb = ease(t, 67.05, 67.29), kb2 = lin(t, 67.295, 2 / 30), kd2 = lin(t, 67.8, 2 / 30), kd = ease(t, 67.87, 68.15), vai = t < 67.8, k2 = vai ? kb2 : 1 - kd2, arms = bocaCaminho2(PAO_D, BOCA_PAO, vai ? kb : 1 - kd, k2), mord = t >= 67.46;
    G3({ elias: rel(-1.15, -3.2), viuva: rel(-0.3, -3.25), filho: rel(0.27, -2.5) }, { elias: { e: 'alegre', look: 0.45, ...PAO_E, paoMao: 'e' }, viuva: { e: 'alegre', look: 0.45, ...angCaminho(SOLTO_O, PAO_E, ease(t, 66.75, 67.2)), paoMao: 'e' },   // [v170 rev] das mãos soltas do fim do 24 (regra 81) ao pão na mão ESQUERDA (a direita estendida encostava no menino: 3%)
      filho: { e: t < 67.8 ? 'serenoN' : 'alegre', look: 0, queixo: 0.3 * k2, ...arms, paoMao: 'd', paoMordido: mord, ...(kb > 0.3 && kd < 0.7 ? { bracoFrente: 'd' } : {}) } });
    if (_pose.filho) _pose.filho.paoMordido = mord;
    _come = { k: 'filho', palavra: 67.46 };
    if (_pose.filho) segura('pão', 'filho', 1, maoW('filho', 1), '#d89a4a');   // (o pão SEGURO na mão do menino a caminho da boca: as checagens de objeto na mão — a pega e a cor contra a roupa — valem)
  } else if (t < 72.07) {
    // ——— 26 · "no começo era despedida,": ela de perto, lembrando: o rosto sério, o olhar baixo ———
    _cena = '26 despedida'; _foco = ['viuva']; _alt = 0.40;
    amb('dia');
    closeA(rel(-0.3, -3.25), 69.63, 72.07, 8, 6, 3.45, 3.35, 1.35, 34, 0.1);
    bancoProps();
    G3({ viuva: rel(-0.3, -3.25) }, { viuva: { e: t < 69.95 ? 'alegre' : 'sad', look: -0.1, queixo: 0.3 * ease(t, 70.2, 70.7), ...PAO_E, paoMao: 'e' } });   // (o pão do 25 continua na mão: regra 81)
  } else {
    // ——— 27 · "mas vira sustento diário.": a mãe e o filho de perto, com o pão de cada dia nas mãos, sorrindo um para o outro; atrás, no banco, o pote e a botija ———
    _cena = '27 sustento'; _foco = ['viuva', 'filho']; _alt = 0.40;
    amb('dia');
    const al = [SAR - 0.07, 1.0, -3.05]; camMove(t, 72.07, DUR, pos(al, -16, 4.8, 0.35), pos(al, -16, 4.7, 0.35), al, al, F_PERTO);   // [v170 rev] a câmera mais de lado (−16°): o menino, mais perto da câmera, se afasta dela na tela (a mão dele encostava no contorno da mãe, as cabeças a 10 px)
    bancoProps();
    const kr = ease(t, 72.5, 72.95);
    G3({ viuva: rel(-0.3, -3.3), filho: rel(0.15, -2.85) }, { viuva: { e: t < 72.35 ? 'sad' : 'alegre', look: lerp(0.0, 0.5, kr), cabeca: 3 * kr, ...PAO_E, paoMao: 'e' }, filho: { e: 'alegre', look: -0.5, ...PAO_D, paoMao: 'd', paoMordido: true } });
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
  auditoria129(res, vis);
  auditoria135(res, vis);
  auditoria169(res, vis);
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
  if (CAMA2D.m.visible && _cama && !_cama.vazio) out.cama = { k: 'jovem', e: _cama.p.e };   // [135] a padiola é o JOVEM (vazia, não tem rosto)   // [101 revisão 2] o catre 2D também tem rosto: entra no corte como o SERVO
  out.sonho = false; return out; }
function jumpCut(A, Bs) { const err = [];
  // [101 revisão 2 · regra 81] corte CATRE ↔ CARTÃO (o catre não é cartão e escapava da checagem): a família da expressão de Salomão é a mesma dos dois lados;
  //   só não vale quando o corte entra ou sai do SONHO (o sonho → acordar é outra cena)
  { const ea = A.cama ? A.cama.e : A.ks.jovem && A.ks.jovem.e, eb = Bs.cama ? Bs.cama.e : Bs.ks.jovem && Bs.ks.jovem.e;
    if ((A.cama || Bs.cama) && ea && eb && A.sonho === Bs.sonho && FAMILIA(ea) !== FAMILIA(eb)) err.push(`EXPRESSÃO do jovem salta no corte ${A.cena} → ${Bs.cena} ('${ea}' → '${eb}', catre ↔ cartão: regra 81)`); }
  for (const k of new Set([...A.foco, ...Bs.foco])) { const a = A.ks[k], b = Bs.ks[k]; if (!a || !b) continue;
    if (FAMILIA(a.e) !== FAMILIA(b.e)) err.push(`EXPRESSÃO de ${k} salta no corte ${A.cena} → ${Bs.cena} ('${a.e}' → '${b.e}': regra 81)`);
    else if (FECHA.includes(a.e) !== FECHA.includes(b.e)) err.push(`OLHOS de ${k} ${FECHA.includes(a.e) ? 'fechados → abertos' : 'abertos → fechados'} no corte ${A.cena} → ${Bs.cena} ('${a.e}' → '${b.e}': regras 81/188, a mesma família não basta: o olho DESENHADO muda)`);   // [128 rev 2 → 129]   // [100 rev] a cara no corte é a mesma; a mudança acontece DENTRO do plano
    const dAlt = Math.abs(b.alt - a.alt) / Math.max(1e-6, Math.max(a.alt, b.alt)), dPos = Math.hypot((b.x - a.x) / 2, (b.y - a.y) / 2);
    if (dAlt < 0.15 && dPos < 0.10) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (tamanho ${(dAlt * 100).toFixed(0)}% < 15%, deslocamento ${(dPos * 100).toFixed(0)}% < 10%)`);
    else if (A.cy !== undefined && Bs.cy !== undefined && Math.abs(((Bs.cy - A.cy + 540) % 360) - 180) < 15 && dAlt < 0.15 && dPos < 0.15) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (regra 78: mesmo ângulo, Δ ${Math.abs(((Bs.cy - A.cy + 540) % 360) - 180).toFixed(0)}° < 15°, tamanho ${(dAlt * 100).toFixed(0)}% e deslocamento ${(dPos * 100).toFixed(0)}% < 15%)`);   // [revisão v111] o 08 → 09 reprovado: 10–12% de deslocamento com a mesma câmera
    if (a.maos && b.maos) for (const i of [0, 1]) { const ma = a.maos[i], mb = b.maos[i], nome = i ? 'direita' : 'esquerda';
      if (ma[1] < 575 && mb[1] - ma[1] > 60) err.push(`MÃO ${nome} de ${k} ERGUIDA cai no corte ${A.cena} → ${Bs.cena} (v ${ma[1].toFixed(0)} → ${mb[1].toFixed(0)})`);
      else if (Math.hypot(mb[0] - ma[0], mb[1] - ma[1]) > 80) err.push(`POSE salta no corte ${A.cena} → ${Bs.cena}: mão ${nome} de ${k} anda ${Math.hypot(mb[0] - ma[0], mb[1] - ma[1]).toFixed(0)} px (regra 81)`); } }
  err.push(...olhoCorte(A, Bs));   // [129 revisão 2] o olho DESENHADO (pálpebra e sobrancelha) é o mesmo dos dois lados do corte
  return err; }

// ═════════ [107] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…; lista em historias/107-isaias55/testes.sh) ═════════
const _barbaT = {};   // [revisão v108] quadros seguidos do braço da frente na borda da barba (AUDIT só)
const RAIVA = ['angry', 'bravo', 'grita', 'focus', 'falaFocus', 'corajoso', 'falaCorajoso', 'firme', 'falaFirme', 'panico'];
let _deitado = false;
const ALIANCA = {};   // [169] a narração não cita Deus: NENHUM plano com luz divina (qualquer luz divina = ERRO)
function auditoria107(res, vis) {
  const vk = vis.map(([k]) => k);
  // (W1 · regra 196) SENTADO DE FRENTE LÊ EM PÉ: ninguém sentado nem ajoelhado nesta história
  for (const k of vk) { const po = _pose[k] || {}; if ((po.sd || 0) > 0.01) res.caixas.push(`${k} SENTADO de frente (regra 196: lê em pé)`); }   // [110] o ajoelhar de perfil é conferido no V1 (auditoria110)
  // (I1 · regra 20) DEUS SÓ COMO LUZ: nenhuma figura de luz; luz divina (pool 'p'/'e', gotas de luz ORBES, colunas 3D) só nos planos da ALIANÇA (21/22), depois de "aliança" (50,48)
  for (const k of vk) if ((_pose[k] || {}).luz) res.caixas.push(`FIGURA DE LUZ ${k}: Deus só como luz`);
  { const divina = ['p', 'e'].some(tp => POOLS[tp].some(m => m.visible && m.material.opacity > 0.02)) || CILS.some(C => C.G.visible && C.o > 0.02) || ORBES.some(m => m.visible) || _tracos.some(m => m.visible) || (POOLS.d || []).some(m => m.visible && m.material.opacity > 0.02);   /* [153] o pool 'd' (a luz pela borda) também */ /* [revisão v108] os traços da chuva de luz também são luz divina */
    if (divina && (!(_cena.split(' ')[0] in ALIANCA) || _t < ALIANCA[_cena.split(' ')[0]])) res.caixas.push('LUZ DIVINA fora das falas de Deus (só nos planos ' + Object.keys(ALIANCA).join('/') + ', depois do começo de cada um)'); }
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
// ═════════ [110] AUDIT de 110/119 (a parte GERAL, que vale para esta história: ajoelhado, mão × cabelo/barba desenhado, mão encostada em outro cartão, margem da borda,
//   Jesus nunca bravo, arco do portão atrás da cabeça). As regras só da cananeia (migalhas, cachorrinho, clamor, silêncio, despacho, fé, cura) saíram junto com a cena.
//   Cada regra com um caso em testeQuebra que PRECISA falhar: lista em historias/124-mateus16-chaves/partes/testes.sh ═════════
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
        cx1 = Math.min(Math.floor(800 * q), Math.ceil((u + ru + 100) * q)), cy1 = Math.min(Math.floor(1000 * q), Math.ceil((v + ru) * q)); if (cx1 <= cx0 || cy1 <= cy0) return R;   /* [135 · revisão 2] floor: com q = 2,2 (o jovem) 800·q = 1760,0000000000002 e a janela de 2e-13 px derrubava a AUDIT (getImageData de largura 0) */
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
  // (J1 · tom) Jesus nunca bravo nem com desprezo ("frase pesada" dita com calma): família raiva/trama = ERRO
  if (cards.jesus.m.visible && ['raiva', 'trama'].includes(FAMILIA((_pose.jesus || {}).e))) res.caixas.push(`JESUS com cara de ${FAMILIA(_pose.jesus.e)} ('${_pose.jesus.e}')`);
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


// ═════════ [129] AUDIT própria: as regras de [124] que valem aqui (L1/L2 luz medida no pixel, P1 pedra, S2 sério, H1 sem medo, M1 ameias, C1 cotovelo), as de [128]
//   (C2, T2, M2) e as novas [129]. Cada regra com um caso em testeQuebra que PRECISA falhar e, onde há número, um caso no LIMITE (regra 140) ═════════
const LUZ_CONTRASTE = 40, POCA_MIN = 40;   // a luz do Pai soma ≥ 40 de luminância no pixel (regras 42/50 + lição dos revisores: "luz fraca ou da cor do fundo é reprovada")
const _lumBox = (q, n = 12) => { const gl = R.getContext(), bb = new Uint8Array(4 * n * n), x = Math.round((q[0] + 1) / 2 * W) - n / 2, y = Math.round((q[1] + 1) / 2 * H) - n / 2;
  gl.readPixels(x, y, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); let s = 0; for (let i = 0; i < bb.length; i += 4) s += 0.299 * bb[i] + 0.587 * bb[i + 1] + 0.114 * bb[i + 2]; return s / (n * n); };
const _dentroQ = q => q && q[2] < 1 && Math.abs(q[0]) < 0.95 && Math.abs(q[1]) < 0.95;
// a luminância que a LUZ DO PAI (a coluna, a poça e o contraluz atrás dos ombros) soma no quadro RENDERIZADO: (1) no HALO ao lado da cabeça (1,5 raio da cabeça desenhada,
//   para o lado de fora), (2) no EIXO acima da cabeça (topo + 0,30 m) e (3) na POÇA, 0,35 m à frente dos pés (fora do cartão). Quadro SEM e COM a luz (regra 188: mede o desenho)
function luzPaiContraste(k) { const T = topoCartao(k), F0 = rostoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qe = proj(E0.x, E0.y, E0.z), r = Math.abs(qe[0] - qf[0]);
  const P = cards[k].m.position, d = V3(cam.position.x - P.x, 0, cam.position.z - P.z).normalize().multiplyScalar(0.35), G = V3(P.x + d.x, 0.05, P.z + d.z);
  const pts = { halo: [qf[0] + 1.5 * r * (TESTE === 'luzHaloDentro' ? 0 : 1), qf[1], qf[2]], eixo: proj(P.x, T.y + 0.30, P.z), poca: proj(G.x, G.y, G.z) };
  const luz = [CIL_H.G, POCA_H, ...POOLS.p.filter(m => m.visible)].filter(m => m.visible), out = {};
  luz.forEach(m => m.visible = false); R.render(scene, cam); const sem = {}; for (const [nm, q] of Object.entries(pts)) sem[nm] = _dentroQ(q) ? _lumBox(q) : null;
  luz.forEach(m => m.visible = true); R.render(scene, cam); for (const [nm, q] of Object.entries(pts)) out[nm] = sem[nm] == null ? null : +(_lumBox(q) - sem[nm]).toFixed(1);
  return out; }
const AMEIA_MIN = 0.03, COTOVELO_DENTRO = 20, _cotDentro = {};   // (C1 tolera a PASSAGEM: ≤ 6 quadros seguidos, como a W12 herdada; a pose PARADA em "<" é ERRO)
// o ponto Pw do muro é VISTO pela câmera? nada opaco (fora os cartões e o céu) no raio antes de chegar a ele (o arcoVisto herdado só responde pelo vão escuro do portão)
function muroVisto(Pw) { if (!_cardSet.size) Object.values(cards).forEach(c => _cardSet.add(c.m)); const o = cam.position, dir = Pw.clone().sub(o), L = dir.length(); _rcA.set(o, dir.normalize()); _rcA.far = L;
  for (const h of _rcA.intersectObjects(scene.children, true)) { const m = h.object; if (!m.isMesh || _cardSet.has(m) || m === ceu || (m.material && m.material.transparent)) continue;
    let v = true; for (let p = m; p; p = p.parent) if (!p.visible) { v = false; break; } if (!v) continue; return false; } return true; }
const SPx = P => { const q = P.clone().project(cam); return [(q.x + 1) / 2 * W, (1 - q.y) / 2 * H, q.z]; };
// [rev 1 v129] (T2) a folga, em raios da cabeça DESENHADA de k, entre o contorno da cabeça e uma peça de folhagem m (esfera/cone do CENARIO) mais LONGE que o cartão;
//   null = a cabeça fora do quadro, a peça na frente do cartão, atrás da câmera ou não é folhagem (o tronco é cilindro: a regra do tronco é outra)
function copaFolga128(k, m) { if (!m.isMesh || !m.visible || m.geometry.type === 'CylinderGeometry') return null;
  const F0 = rostoCartao(k), E0 = poseCartao(k, 450, 292), qf = SPx(F0), qe = SPx(E0), r = Math.abs(qe[0] - qf[0]), dK = cam.position.distanceTo(F0);
  if (qf[2] >= 1 || qf[0] < -r || qf[0] > W + r || qf[1] < -r || qf[1] > H + r) return null;
  if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere(); m.updateMatrixWorld(true);
  const C = m.geometry.boundingSphere.center.clone().applyMatrix4(m.matrixWorld), sc = m.getWorldScale(V3(0, 0, 0)), R0 = m.geometry.boundingSphere.radius * Math.max(sc.x, sc.y, sc.z) * 0.9, d = cam.position.distanceTo(C);
  if (d <= dK) return null; const q = SPx(C); if (q[2] >= 1) return null;
  const rp = R0 * (H / 2) / Math.tan(cam.fov * Math.PI / 360) / d; return (Math.hypot(q[0] - qf[0], q[1] - qf[1]) - rp - r) / r; }

const OMBROS_V2 = 530, OMBROS_V1 = 600, COTOVELO_PUXA = 150, COPA_FOLGA = 0.6, C2_QUADROS = 6, _w1h = {}, _w2h = {}, _q1h = {}, _c2m = {};
function MOLD_IN() { return MOLDURA.visible ? 0.0445 : 0; }   // (de 115/116: a linha interna da moldura MEDIDA no render; conferida de novo aqui: ver relatório)
function auditoria129(res, vis) {
  const vk = vis.map(([k]) => k);
  // (L1 · regras 42/50/128/188) a LUZ DA GLÓRIA DO PAI sobre Jesus (19) MEDIDA NO PIXEL, depois que ela chega (o ≥ 0,99): halo, eixo e poça somam ≥ 40 de luminância cada um
  if (_luzPai && _luzPai.o >= 0.99 && cards[_luzPai.k].m.visible) { const c = luzPaiContraste(_luzPai.k); res.luzPai = c;
    for (const nm of ['halo', 'eixo', 'poca']) { const v = c[nm]; if (v == null) res.caixas.push(`LUZ DO PAI: o ponto do ${nm} fora do quadro (não se mede)`);
      else if (v < (nm === 'poca' ? POCA_MIN : LUZ_CONTRASTE)) res.caixas.push(`LUZ DO PAI fraca no ${nm}: só +${v.toFixed(1)} de luminância (< ${nm === 'poca' ? POCA_MIN : LUZ_CONTRASTE}: regra 42, lê da cor do fundo)`); } }
  //   (L2 · regras 13/61/80) a luz do Pai é de UM: a coluna centrada em quem a recebe (o _perdao herdado confere o eixo); ninguém mais no quadro dentro do cone
  if (_luzPai && _luzPai.o > 0.05 && CIL_H.G.visible) for (const k of vk) { if (k === _luzPai.k) continue; const m = cards[k].m, x = proj(m.position.x, 1.0, m.position.z)[0], lx = proj(CIL_H.G.position.x, 1.0, CIL_H.G.position.z)[0];
    const rx = CIL_H.r / cam.position.distanceTo(V3(CIL_H.G.position.x, cam.position.y, CIL_H.G.position.z)) / Math.tan(cam.fov * Math.PI / 360) / (W / H); if (Math.abs(x - lx) < rx) res.caixas.push(`LUZ DO PAI também sobre ${k} (regra 80: luz para UM)`); }
  // (P1 · regras 139/174) a PEDRA nunca rente ao topo de uma cabeça: nenhum vértice do contorno do penedo (mais longe que o cartão) a menos de 3% da altura do topo da cabeça,
  //   na faixa da largura da cabeça (o topo do penedo atrás da cabeça lê como chapéu/cabelo)
  if (visivel(PEDRA_G)) { const pos = []; PEDRA_G.updateMatrixWorld(true); PEDRA_G.children.forEach(m => { if (!m.isMesh) return; const g = m.geometry.attributes.position; for (let i = 0; i < g.count; i++) { const v = V3(g.getX(i), g.getY(i), g.getZ(i)).applyMatrix4(m.matrixWorld); const q = proj(v.x, v.y, v.z); if (q[2] < 1) pos.push([q, cam.position.distanceTo(v)]); } });
    for (const [k] of vis) { const T = topoCartao(k), F = rostoCartao(k), E = poseCartao(k, 476, 300), qt = proj(T.x, T.y, T.z), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z), r = Math.abs(qe[0] - qf[0]) + 0.02, dK = cam.position.distanceTo(cards[k].m.position);
      let topo = -9; for (const [q, d] of pos) if (d > dK && Math.abs(q[0] - qf[0]) < r && q[1] > topo) topo = q[1];
      if (topo > -9 && Math.abs(topo - qt[1]) / 2 < 0.03 && topo < qt[1] + 0.06 && topo > qf[1]) { res.caixas.push(`PEDRA rente ao topo da cabeça de ${k} (a ${(Math.abs(topo - qt[1]) / 2 * 100).toFixed(1)}% da altura < 3%: regras 139/174)`); break; } } }
  // (N1 · regra 3, de 124 · revisão 2 do v130) o "NÃO" de Pedro (07: "isso não vai acontecer") e o de Jesus (09: "pra trás de mim"): a PALMA de pé à frente do
  //   peito entre 'desde' e 'ate'; nenhuma mão perto da cabeça (v < 455: lê "psiu"/coceira). A palma na barba é a B3 (regra 183) e a mão no quadril a Q (regra 82)
  if (_naoConta && _t >= _naoConta.desde && cards[_naoConta.k].m.visible) { const po = _pose[_naoConta.k] || {};
    if (po.palmas !== 'd' && po.palmas !== true && _t < _naoConta.ate) res.caixas.push(`NÃO: ${_naoConta.k} sem a palma do "não" (regra 3)`);
    if (po.arms) for (const sd of [-1, 1]) if (bracoPos(po.arms, sd).mao[1] < 455) { res.caixas.push(`NÃO: a mão de ${_naoConta.k} perto da cabeça (lê como "psiu"/coceira: regra 3)`); break; } }
  // (S2 · pedido "bem sério") nos planos SÉRIOS de Jesus: nada de sorriso (família alegre) nem de raiva/trama
  if (_serioJ && _t >= _serioJ.a && _t <= _serioJ.b && cards[_serioJ.k].m.visible) { const fm = FAMILIA((_pose[_serioJ.k] || {}).e); if (['alegre', 'raiva', 'trama'].includes(fm)) res.caixas.push(`SÉRIO: ${_serioJ.k} com cara de ${fm} ('${_pose[_serioJ.k].e}')`); }
  // (H1 · pedido "portas do Hades nunca assustadoras") nenhum quadro escuro de medo: nada de choque/medo/pânico em ninguém e o céu nunca escurece (hi ≥ 1,0 em todo plano)
  for (const k of vk) if (['choque', 'falaChoque', 'medo', 'falaMedo', 'panico', 'grita'].includes((_pose[k] || {}).e)) { res.caixas.push(`${k} com cara de MEDO ('${_pose[k].e}'): nada assustador nesta história`); break; }
  // (M1 · revisão v125 5 · regras 139/109) as AMEIAS da muralha nunca rentes ao topo de uma cabeça: a linha de cima do muro (y 4,2) e a das ameias (y 4,75),
  //   na faixa da largura da cabeça, a ≥ 3% da altura do quadro do TOPO da cabeça, acima OU abaixo dele (como a P1 da pedra: a linha que passa rente ao contorno
  //   de cima lê como chapéu/coroa; a que cruza atrás do rosto, bem abaixo do topo, é só o horizonte). Só conta o ponto do muro
  //   que a câmera VÊ (muroVisto: casa, pedra ou árvore na frente esconde)
  { const z = MURO_H[1] + MURO_H[4] / 2 + 0.15,   /* (0,15 m à frente da face: fora do contorno do próprio muro, senão o raio bate nele mesmo) */ x0 = MURO_H[0] - MURO_H[2] / 2, x1 = MURO_H[0] + MURO_H[2] / 2, linhas = [4.2, 4.75].map(y => { const L = []; for (let x = x0; x <= x1; x += 0.2) { const q = proj(x, y, z); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) L.push([q, V3(x, y, z)]); } return L; });
    fora: for (const [k] of vis) { if (!cards[k].m.visible) continue; const T = topoCartao(k), F = rostoCartao(k), E = poseCartao(k, 476, 300), qt = proj(T.x, T.y, T.z), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z), r = Math.abs(qe[0] - qf[0]) + 0.02;
      if (qf[2] >= 1) continue;
      for (const L of linhas) for (const [q, Pw] of L) if (Math.abs(q[0] - qf[0]) < r && q[1] > qf[1] && Math.abs(q[1] - qt[1]) / 2 < AMEIA_MIN && muroVisto(Pw)) {
        res.caixas.push(`AMEIAS do muro rentes ao topo da cabeça de ${k} (a ${((q[1] - qt[1]) / 2 * 100).toFixed(1)}% da altura do topo; precisa ≥ ${AMEIA_MIN * 100}%, acima ou abaixo: regra 139)`); break fora; } } }
  // (C1 · revisão v125 2 · lição "braço em <") COTOVELO PARA DENTRO: no braço que DESCE (a reta ombro→mão mais vertical que horizontal), o cotovelo desenhado,
  //   medido na perpendicular dessa reta, nunca mais de 20 px do lado do CORPO (dobra para dentro com a mão para fora = "<", quebrado); para fora não conta.
  //   O "<" é o braço com os DOIS pedaços descendo (a mão ≥ 40 px abaixo do cotovelo); o antebraço na horizontal (a palma que apresenta, de 119) não é "<"
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || !cards[k].m.visible) continue;
    for (const sd of [-1, 1]) { const { sh, cot, mao } = bracoPos(po.arms, sd), Lx = mao[0] - sh[0], Ly = mao[1] - sh[1], Ln = Math.hypot(Lx, Ly); if (Ln < 60 || Math.abs(Ly) < Math.abs(Lx) || mao[1] - cot[1] < 40) continue;   // (só o braço que DESCE nos dois pedaços: com o antebraço na horizontal, a palma que apresenta, o cotovelo junto do corpo é o natural)
      let nx = -Ly / Ln, ny = Lx / Ln; if (nx * -sd < 0) { nx = -nx; ny = -ny; } const dev = (cot[0] - sh[0]) * nx + (cot[1] - sh[1]) * ny;
      const id = k + sd, f = Math.round(_t * 30), A = _cotDentro[id], n = dev > COTOVELO_DENTRO ? (A && A.cena === _cena && A.f === f ? A.n : A && A.cena === _cena && A.f === f - 1 ? A.n + 1 : 1) : 0;   /* (o mesmo quadro auditado de novo reaproveita a conta) */ _cotDentro[id] = { cena: _cena, f, n };
      if (n > 6) { res.caixas.push(`COTOVELO PARA DENTRO: braço ${sd < 0 ? 'esquerdo' : 'direito'} de ${k} em "<" (${dev.toFixed(0)} px > ${COTOVELO_DENTRO}) por ${n} quadros`); break; } } }
  // (M2 · de 128 · lição "mão no peito baixa com _maoPeito desligado") NINGUÉM põe a mão no peito nesta história sem a checagem dela ligada: mão na caixa do peito (u 235–365,
  //   v 440–540) sem as mãos postas (ora) e sem _maoPeito daquele personagem = ERRO
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz || po.ora || (po.segura && _segura.some(sg => sg.dono === k))) continue;   // [rev 1 v129] o pão SEGURO nas duas mãos à frente do peito não é "mão no peito" (o braço é medido por W12/C1)
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (u >= 235 && u <= 365 && v >= 440 && v <= 540 && !(_maoPeito && _maoPeito.k === k)) { res.caixas.push(`MÃO NO PEITO de ${k} (u ${u.toFixed(0)}, v ${v.toFixed(0)}) sem a checagem _maoPeito ligada`); break; } } }
  // (C2 · de 128, revisão 1 do v129: o braço do pão em "<", regras 4/133/197) o COTOVELO para DENTRO do peito: o cotovelo desenhado ≥ 40 para o meio além da linha do ombro e a mão
  //   ≥ 40 para FORA do cotovelo (o antebraço volta para fora: um "<" sobre o peito) = ERRO
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
    for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), id = k + sd, A = _c2m[id], dentro = sd * (OMBRO[sd] - b.cot[0]) >= 40 && sd * (b.mao[0] - b.cot[0]) >= 40;
      if (A && Math.abs(_t - A.t) <= 0.001) { if (A.err) res.caixas.push(A.err); continue; }   // a AUDIT pode chamar 2× no mesmo t: repete o veredito
      const n = dentro ? ((A && A.cena === _cena && _t - A.t > 0.001 && _t - A.t < 0.05) ? A.n + 1 : 1) : 0;
      const err = n > C2_QUADROS ? `BRAÇO em "<" de ${k}: o cotovelo ${sd < 0 ? 'esquerdo' : 'direito'} no meio do peito (u ${b.cot[0].toFixed(0)}, ombro ${OMBRO[sd]}) e a mão voltando para fora (u ${b.mao[0].toFixed(0)}) por ${n} quadros` : null; _c2m[id] = { t: _t, cena: _cena, n, err }; if (err) res.caixas.push(err); } }   // o PASSAR de um gesto (≤ 0,2 s, como W12) não conta; PARADO em "<" conta
  // (T2 · de 128, revisão 1 do v129, regra 174) COPA de árvore/arbusto ATRÁS de uma cabeça lê cabelo verde ou capuz: nenhuma folhagem (as esferas/cones verdes do CENARIO visível),
  //   projetada na tela, mais LONGE que o cartão e a menos de 0,6 raio do CONTORNO da cabeça desenhada de quem está no quadro
  for (const [k] of vis) { for (const c of CENARIO) { if (!['oliveira', 'palmeira', 'arbusto'].includes(c.tipo)) continue; let vv = true, p = c.g; while (p) { if (!p.visible) vv = false; p = p.parent; } if (!vv) continue;
      let pior = null; for (const m of c.g.children) { const f = copaFolga128(k, m); if (f !== null && (pior === null || f < pior)) pior = f; }
      if (pior !== null && pior < COPA_FOLGA) { res.caixas.push(`COPA de ${c.tipo} atrás da cabeça de ${k} (folga ${pior.toFixed(2)} raio < ${COPA_FOLGA}: lê cabelo/capuz, regra 174)`); break; } } }

  // ——— [129] as regras novas ———
  // (W1 · lição "câmera que anda mais rápido que quem caminha: parecem andar de COSTAS") quem ANDA (pernas mexendo) se desloca na TELA para o MESMO lado em que se desloca
  //   no mundo (a projeção do passo no eixo da câmera): o x do cartão na tela, entre dois quadros seguidos (1/30 s) do mesmo plano, nunca vai para o lado contrário
  //   (|Δx| > 0,3 px com o sinal trocado = ERRO). Medido no cartão DESENHADO (posição projetada), não na velocidade declarada
  { const fq = Math.round(_t * 30), cur = {}, R0 = camR();
    for (const [k, c] of vis) { const po = _pose[k]; if (!po || !po.anda) continue; const P = c.m.position, q = proj(P.x, 1.0, P.z); cur[k] = { sx: (q[0] + 1) / 2 * W, w: V3(P.x, 0, P.z), R: R0.clone() }; }
    if (Math.abs(_t * 30 - fq) < 0.05) { _w1h[_cena + '|' + fq] = cur; const A = _w1h[_cena + '|' + (fq - 1)];
      if (A) for (const k of Object.keys(cur)) { const a = A[k]; if (!a) continue; const dw = cur[k].w.clone().sub(a.w).dot(R0), ds = cur[k].sx - a.sx;
        if (Math.abs(dw) > 1e-4 && ds * Math.sign(dw) < -0.3) { res.caixas.push(`${k} anda DE COSTAS na tela (no mundo para ${dw < 0 ? 'a esquerda' : 'a direita'}, na tela ${ds.toFixed(1)} px: a câmera vai mais rápido que o passo)`); break; } } } }
  // (W2 · regra 104) a DIREÇÃO de quem anda nos planos do caminho (_anda.dir ≠ 0): todos para o MESMO lado do mundo (x crescente ou decrescente), nunca o contrário
  //   (o histórico é por QUADRO, não "o último visto": a AUDIT pode ser chamada 2× no mesmo t, como na C2)
  if (_anda && _anda.dir) for (const k of _anda.ks) { if (!cards[k].m.visible || !(_pose[k] || {}).anda) continue; const fq = Math.round(_t * 30), x = cards[k].m.position.x, A = _w2h[_cena + k + '|' + (fq - 1)];
    if (A !== undefined && Math.abs(x - A) > 1e-4 && Math.sign(x - A) !== _anda.dir) res.caixas.push(`${k} anda para o lado CONTRÁRIO do caminho (regra 104)`); _w2h[_cena + k + '|' + fq] = x; }
  // (S1 · "e me segue" / "seguir ele") quem SEGUE vai ATRÁS de quem guia: depois de 'desde', na TELA, cada um dos que seguem fica do lado de TRÁS do guia (o lado de onde
  //   vem o caminho: _anda.dir = −1 → à direita dele), e o guia ainda à vista; quem segue e anda, anda para o mesmo lado do guia (W2)
  if (_segue && _t >= _segue.desde) { const g = cards[_segue.lider].m; if (!g.visible) res.caixas.push(`SEGUIR: ${_segue.lider} (quem guia) fora da tela`);
    else { const xg = proj(g.position.x, 1.0, g.position.z)[0], dir = (_anda && _anda.dir) || -1;
      for (const k of _segue.ks) { const c = cards[k].m; if (!c.visible) continue; const x = proj(c.position.x, 1.0, c.position.z)[0]; if ((x - xg) * -dir < 0.04) { res.caixas.push(`SEGUIR: ${k} não está ATRÁS de ${_segue.lider} na tela (vai na frente ou ao lado)`); break; } } } }
  // (D1 · lição "gesto que lê como DAR DE OMBROS": palmas para cima na cintura) as DUAS palmas para cima (concha) com as duas mãos abaixo do peito (v > 530), ou UMA palma
  //   para cima na altura do quadril (v > 600) = ERRO (o "não sei"); a palma da fala fica à altura do peito, para o lado de quem ouve
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue; const cs = [-1, 1].filter(sd => po.concha === true || po.concha === (sd < 0 ? 'e' : 'd')).map(sd => bracoPos(po.arms, sd).mao[1]);
    if (cs.length === 2 && cs.every(v => v > OMBROS_V2)) res.caixas.push(`DAR DE OMBROS: ${k} com as DUAS palmas para cima abaixo do peito (v ${cs.map(v => v.toFixed(0)).join('/')} > ${OMBROS_V2}: lê "sei lá")`);
    else if (cs.some(v => v > OMBROS_V1)) res.caixas.push(`DAR DE OMBROS: ${k} com a palma para cima no QUADRIL (v ${Math.max(...cs).toFixed(0)} > ${OMBROS_V1})`); }
  // (T1 · regra 59) a IMAGEM do mercador (o mercador e as moedas) SÓ dentro da MOLDURA dourada; e, com a moldura à vista, ninguém da cena real (Jesus, Pedro, d3, d4) no quadro
  if ((cards.merc.m.visible || MOEDAS3.some(m => m.visible)) && !MOLDURA.visible) res.caixas.push('IMAGEM do mercador fora da MOLDURA dourada (regra 59: lê como fato)');
  if (MOLDURA.visible) for (const k of ['jesus', 'pedro', 'd3', 'd4']) if (cards[k].m.visible) { res.caixas.push(`MOLDURA com ${k} dentro (a imagem e a cena real misturadas)`); break; }
  // (Q1 · regras 43/119/138) as MOEDAS largadas: (a) no quadro da troca, a moeda 3D tem a MESMA largura na tela que a desenhada na palma (48 px do cartão: ± 15%);
  //   (b) depois de largadas, cada moeda só DESCE (nunca para nem sobe no ar: objeto sem apoio) até sair do quadro por baixo ou chegar ao chão; (c) a imagem do
  //   "ganhar o mundo": antes da troca, as moedas na palma (desenhadas) e o rosto SEM alegria (nunca a família alegre)
  if (_moedas && cards[_moedas.k].m.visible) { const k = _moedas.k, po = _pose[k] || {}, fq = Math.round(_t * 30);
    if (_t < _moedas.t0 && !po.moedas) res.caixas.push(`MOEDAS: ${k} sem as moedas na palma antes de largar`);
    if (_t < _moedas.t0 + 0.4 && FAMILIA(po.e) === 'alegre') res.caixas.push(`MOEDAS com ALEGRIA no rosto de ${k} ('${po.e}': o mundo que não traz alegria)`);
    const m0 = MOEDAS3[0]; if (m0.visible && _t - _moedas.t0 < 1 / 30 + 1e-3) { const C = m0.position, R0 = camR(), a = proj(C.x - R0.x * 0.032 * m0.scale.x, C.y, C.z - R0.z * 0.032 * m0.scale.x), b = proj(C.x + R0.x * 0.032 * m0.scale.x, C.y, C.z + R0.z * 0.032 * m0.scale.x);
      const s0 = poseCartao(k, 276, 520), s1 = poseCartao(k, 324, 520), qa = proj(s0.x, s0.y, s0.z), qb = proj(s1.x, s1.y, s1.z), w3 = Math.abs(b[0] - a[0]), wd = Math.abs(qb[0] - qa[0]);
      if (Math.abs(w3 / wd - 1) > 0.15) res.caixas.push(`MOEDA 3D com ${(w3 / wd * 100).toFixed(0)}% da largura da desenhada na troca (regra 43: ± 15%)`); }
    MOEDAS3.forEach((m, i) => { if (!m.visible) return; const A = _q1h[_cena + i + '|' + (fq - 1)]; if (A !== undefined && m.position.y > A - 1e-4 && m.position.y > 0.02) res.caixas.push(`MOEDA ${i} parada ou subindo no ar (sem apoio: regra 138)`); _q1h[_cena + i + '|' + fq] = m.position.y; }); }
  // (B1 · lição "MOLD_IN 0,0445 se houver moldura", regras 6/156) com a MOLDURA à vista, a margem de 5% de quem está no _foco conta da borda INTERNA dela (4,45% da largura,
  //   MEDIDA no render) e não da borda da tela: o contorno desenhado (alfa do canvas) a ≥ MOLD_IN + 5% dos dois lados
  if (MOLDURA.visible) for (const k of _foco) { const c = cards[k]; if (!c || !c.m.visible) continue; const q = c.q; let x0 = 1e9, x1 = -1e9;
    for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let a = -1, b = -1;
      for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { if (a < 0) a = i; b = i; } if (a < 0) continue;
      for (const ci of [a, b]) { const P = doCartao(k, ci / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] >= 1) continue; const x = (r[0] + 1) / 2, y = (1 - r[1]) / 2; if (y < MOLD_IN() || y > 1 - MOLD_IN()) continue; x0 = Math.min(x0, x); x1 = Math.max(x1, x); } }
    if (x0 <= x1 && (x0 < MOLD_IN() + 0.05 || x1 > 1 - MOLD_IN() - 0.05)) res.caixas.push(`${k} a ${((Math.min(x0, 1 - x1) - MOLD_IN()) * 100).toFixed(1)}% da borda INTERNA da moldura (< 5%: a moldura come ${(MOLD_IN() * 100).toFixed(2)}%)`); }
  // (R1 · pedido "Pedro recuando, cabeça baixa") o RECUO: depois de _recua.b, quem recua está ≥ 0,5 m mais LONGE de Jesus do que no começo e de cabeça BAIXA (queixo ≥ 0,3)
  if (_recua && _t >= _recua.b && cards[_recua.k].m.visible) { const P = cards[_recua.k].m.position, Jm = cards.jesus.m.position, d = Math.hypot(P.x - J1[0], P.z - J1[1]) - Math.hypot(P2[0] - J1[0], P2[1] - J1[1]), po = _pose[_recua.k] || {};
    if (d < 0.5) res.caixas.push(`RECUO: ${_recua.k} só ${d.toFixed(2)} m mais longe de Jesus (< 0,5 m)`); if ((po.queixo || 0) < 0.3) res.caixas.push(`RECUO: ${_recua.k} sem baixar a cabeça (queixo ${(po.queixo || 0).toFixed(2)} < 0,3)`); void Jm; }
  // (A1 · pedido "mão no braço ok se não ler como empurrão", regras 154/188/197) a MÃO NO BRAÇO medida no DESENHO: a mão de quem puxa a ≤ 3% da largura do ponto do braço
  //   do outro (o antebraço, logo abaixo do cotovelo desenhado), abaixo do ombro dele (nunca no pescoço nem no rosto) e o cotovelo DOBRADO (≤ 150°: braço esticado lê empurrão)
  if (_maoBraco && cards[_maoBraco.quem].m.visible && cards[_maoBraco.outro].m.visible) { const { quem, sd, outro, P } = _maoBraco, b = bracoPos(_pose[quem].arms, sd), Hm = poseCartao(quem, ...b.mao), a = proj(Hm.x, Hm.y, Hm.z), o = proj(P.x, P.y, P.z);
    const d = Math.hypot(a[0] - o[0], (a[1] - o[1]) * H / W) / 2; if (d > 0.03) res.caixas.push(`MÃO NO BRAÇO de ${outro} longe do braço (${(d * 100).toFixed(1)}% da largura > 3%)`);
    const [, vv] = noDesenho(outro, Hm); if (vv < 500) res.caixas.push(`MÃO NO BRAÇO alta demais: no ombro/pescoço de ${outro} (v ${vv.toFixed(0)} < 500)`);
    const u1 = [b.sh[0] - b.cot[0], b.sh[1] - b.cot[1]], u2 = [b.mao[0] - b.cot[0], b.mao[1] - b.cot[1]], ang = Math.acos(clamp((u1[0] * u2[0] + u1[1] * u2[1]) / (Math.hypot(...u1) * Math.hypot(...u2)), -1, 1)) * 180 / Math.PI;
    if (ang > COTOVELO_PUXA) res.caixas.push(`MÃO NO BRAÇO com o braço ESTICADO (cotovelo ${ang.toFixed(0)}° > ${COTOVELO_PUXA}°: lê como empurrão)`); }
}
// ——— [129 revisão 2 · regras 81/188] o OLHO DESENHADO no corte: a FAMÍLIA não basta ('calmo' e 'serenoN' são ambos "neutro", mas um tem a pálpebra caída e a
//   sobrancelha em arco e o outro o olho aberto sem sobrancelha). OLHO_D(e) devolve QUAL desenho de olho+sobrancelha o toon2.js faz (o mesmo despacho de face/face0:
//   as falas viram os olhos delas; o ramo padrão — olho aberto, sem sobrancelha — vale para serenoN/falaN/neutral/talk). Vale para QUEM aparece dos dois lados do
//   corte (não só o _foco). Caso que PRECISA falhar: olhoCorte (Jesus 'calmo' no começo do 09) e olhoSobrancelha ('perplexo': mesmo olho, sobrancelha erguida).
const OLHO_REDIR = { falaSerio: 'serenoN', falaSerenoN: 'serenoN', falaN: 'serenoN', falaAlegre: 'alegre', gritaChoque: 'choque', maravilha: 'surprised', assombro: 'perplexo',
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
// ——— [135] regras próprias desta história (Lc 7,11-17) + as regras de mão de 127-jeremias20-fogo (B1 MÃO SALTA, B2 BRAÇOS EM W, B2b PUNHOS ALTOS EM W: o mesmo código, copiado de 127/partes/p_audit127.js) ———
// o GANHO de luminância de um pool de luz no quadro já desenhado (o deltaLuz de 122, para qualquer pool): desenha de novo SEM as peças do pool, compara em blocos de
//   24 px e desenha de novo COM elas. Devolve o maior ganho de um bloco (0–255)
function deltaPool(tp) { const vis = POOLS[tp].filter(m => m.visible); if (!vis.length) return 0; const gl = R.getContext(), w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, B = 24;
  const ler = () => { const b = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, b); const nx = Math.floor(w / B), ny = Math.floor(h / B), o = new Float32Array(nx * ny);
    for (let by = 0; by < ny; by++) for (let bx = 0; bx < nx; bx++) { let sm = 0; for (let y = by * B; y < by * B + B; y += 4) for (let x = bx * B; x < bx * B + B; x += 4) { const i = 4 * (y * w + x); sm += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; } o[by * nx + bx] = sm / ((B / 4) * (B / 4)); } return o; };
  R.render(scene, cam); const com = ler(); vis.forEach(m => m.visible = false); R.render(scene, cam); const sem = ler(); vis.forEach(m => m.visible = true); R.render(scene, cam);
  let g = 0; for (let i = 0; i < com.length; i++) g = Math.max(g, com[i] - sem[i]); return g; }
const _maoTela127 = {};   // por QUADRO (round(t·30)): as mãos na tela (a AUDIT roda o mesmo t mais de uma vez: compara com o quadro f − 1)
let _olhar05 = null; const _wAnt127 = {};   // o último olhar de Jeremias no 05 (o contraplano do 06)
// o ângulo (graus) no cotovelo DESENHADO: 180 = braço reto
const angCotovelo = b => { const a = [b.sh[0] - b.cot[0], b.sh[1] - b.cot[1]], c = [b.mao[0] - b.cot[0], b.mao[1] - b.cot[1]]; return Math.acos(clamp((a[0] * c[0] + a[1] * c[1]) / (Math.hypot(...a) * Math.hypot(...c) || 1), -1, 1)) * 180 / Math.PI; };
const _padAnt135 = {}, ESQ_JAN = null;   // [153] a janela de "carregando o esquife" (13,36–13,97) era da narração de 135: aqui não há esquife   // a padiola na tela no quadro anterior
const _jovAnt135 = {};   // [135 · revisão 2] a pose do jovem por quadro (V17)
const FECHA135 = ['reverente', 'sleep'];
const mTela = (k, sd) => SPx(poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao));
function auditoria135(res, vis) {
  const vk = vis.map(([k]) => k), f = Math.round(_t * 30);
  // ——— (B1/B2/B2b) de 127, sem mudança ———
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms) continue;
    for (const sd of [-1, 1]) { const q = SPx(poseCartao(k, ...bracoPos(po.arms, sd).mao)), id = k + '|' + sd, A = _maoTela127[id + '|' + (f - 1)]; _maoTela127[id + '|' + f] = { cena: _cena, q };
      if (A && A.cena === _cena) { const d = Math.hypot(q[0] - A.q[0], q[1] - A.q[1]) / W; if (d > 0.05) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} SALTA ${(d * 100).toFixed(1)}% da largura num quadro (> 5%: regra 2)`); break; } } } }
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms) continue;
    const ergue = sd => { const b = bracoPos(po.arms, sd), sobe = b.cot[1] - b.mao[1]; return sobe >= 40 && Math.abs(b.mao[0] - b.cot[0]) < 0.6 * sobe; };
    if (ergue(-1) && ergue(1)) res.caixas.push(`BRAÇOS EM W: ${k} com os dois antebraços erguidos (regras 2/36)`); }
  for (const k of vk) { const po = _pose[k], id = k + '|' + f; if (!po || !po.arms) continue; const A = _wAnt127[k + '|' + (f - 1)];
    const b = [-1, 1].map(sd => bracoPos(po.arms, sd)), mb = po.arms.mb || (po.maoBoca === true ? 1 : po.maoBoca || 0);
    const w = mb < 0.9 && b.every(x => x.mao[1] < 575 && x.cot[1] - x.mao[1] >= 30) && Math.abs(b[1].mao[0] - b[0].mao[0]) >= 60;
    const n = w ? ((A && A.cena === _cena ? A.n : 0) + 1) : 0; _wAnt127[id] = { cena: _cena, n };
    if (n > 3) res.caixas.push(`PUNHOS ALTOS EM W: ${k} com as duas mãos altas no peito, cada uma do seu lado, por ${n} quadros (> 3)`); }
  const cv = CAMA2D.m.visible;
  // (V1 · pedido "gente triste carregando a padiola") a PADIOLA é CARREGADA: cada ponta de vara que está NA TELA tem o seu carregador visível, com a mão DESENHADA
  //   a ≤ 2,5% da largura da ponta (nada de padiola flutuando, regra "objeto flutuante")
  if (cv && _padiola && !(_cama && _cama.vazio)) for (const [k, sd, P] of [['am2', 1, _padiola.PE], ['homem', -1, _padiola.PD]]) { const s = SPx(P);
    if (s[0] < 0 || s[0] > W || s[1] < 0 || s[1] > H) continue;
    if (!vk.includes(k) || !_pose[k] || !_pose[k].arms) { res.caixas.push(`PADIOLA: a ponta da vara na tela sem o carregador ${k}`); continue; }
    const d = Math.hypot(...mTela(k, sd).slice(0, 2).map((v, i) => v - s[i])) / W; if (d > 0.025) res.caixas.push(`PADIOLA: a mão de ${k} a ${(d * 100).toFixed(1)}% da ponta da vara (> 2,5%)`); }
  // (V2 · regra 2) a padiola não SALTA na tela de um quadro para o seguinte do mesmo plano (≤ 5% da largura)
  if (cv) { const q = SPx(CAMA2D.m.position), A = _padAnt135[f - 1]; _padAnt135[f] = { cena: _cena, q };
    if (A && A.cena === _cena) { const d = Math.hypot(q[0] - A.q[0], q[1] - A.q[1]) / W; if (d > 0.05) res.caixas.push(`PADIOLA SALTA ${(d * 100).toFixed(1)}% da largura num quadro (> 5%)`); } }
  // (V3 · pedido "olhos fechados, como dormindo"; "o menino senta e começa a falar") o jovem na padiola: os olhos FECHADOS antes de 29,45 (depois de "levanta"), ABERTOS depois de 29,6;
  //   deitado (th ≤ −1,4) antes de _senta.a e sentado (th ≥ −0,1) depois de _senta.b
  if (cv && _cama && !_cama.vazio) { const e = _cama.p.e;
    if (_t < 29.45 && !FECHA135.includes(e)) res.caixas.push(`JOVEM: os olhos abertos antes de "levanta" ('${e}')`);
    if (_t >= 29.6 && FECHA135.includes(e)) res.caixas.push(`JOVEM: os olhos ainda fechados depois de "levanta" ('${e}')`);
    if (_t < 30.38 && _cama.th > -1.4) res.caixas.push(`JOVEM: levanta o tronco antes de "senta" (th ${_cama.th.toFixed(2)})`);
    if (_t > 30.88 && _cama.th < -0.1) res.caixas.push(`JOVEM: não sentou depois de "senta" (th ${_cama.th.toFixed(2)})`);
    if (['medo', 'choque', 'grita', 'raiva', 'bravo'].includes(e)) res.caixas.push(`JOVEM com a cara '${e}' (regra: nada assustador)`); }
  // (V4 · pedido "luz suave sobre ele") a luz sobre o jovem, declarada (_luzJovem ≥ 0,9), SE VÊ: ganho ≥ 40 de luminância num bloco (o deltaPool de 127)
  if (_luzJovem && _luzJovem.o >= 0.9 && cv) { const g = deltaPool('p') + 0; res.luzJovemDelta = Math.round(g); if (g < 40) res.caixas.push(`LUZ sobre o jovem declarada e quase invisível (ganho ${g.toFixed(0)} < 40)`); }
  // (V5 · pedido "encosta no esquife") a mão de Jesus que ENCOSTA está DESENHADA na borda da padiola: ≤ 3% da largura, depois de 'desde'
  if (_encosta && _t >= _encosta.desde && vk.includes(_encosta.k) && _pose[_encosta.k] && _pose[_encosta.k].arms) { const s = SPx(_encosta.P), m = mTela(_encosta.k, _encosta.sd);
    const d = Math.hypot(m[0] - s[0], m[1] - s[1]) / W; if (d > 0.03) res.caixas.push(`ENCOSTA: a mão de ${_encosta.k} a ${(d * 100).toFixed(1)}% da padiola (> 3%)`); }
  // (V6 · pedido "quem carrega para") depois de "para" (T_S2) os carregadores e a padiola PARADOS
  if (_t >= T_S2 && padX(_t) !== padX(T_S2)) res.caixas.push('PADIOLA anda depois de "para"');
  // (V7 · pedido "pela mão") as MÃOS DADAS declaradas se tocam no DESENHO: ≤ 3% da largura
  if (_maosDadas) for (const [a, sa, b, sb] of _maosDadas.pares) { if (!vk.includes(a) || !vk.includes(b) || !_pose[a].arms || !_pose[b].arms) { res.caixas.push(`MÃOS DADAS ${a}–${b} com alguém fora do quadro`); continue; }
    const p = mTela(a, sa), q = mTela(b, sb), d = Math.hypot(p[0] - q[0], p[1] - q[1]) / W; if (d > 0.03) res.caixas.push(`MÃOS DADAS ${a}–${b} a ${(d * 100).toFixed(1)}% (> 3%)`); }
  // (V8 · pedido "a notícia corre pela Judeia" · W1) quem leva a notícia (_corre) ANDA de verdade (≥ 0,8 m/s no chão) e a câmera que acompanha é MAIS LENTA que eles (≤ 0,9 da velocidade)
  if (_corre) { const dt = 1 / 30, sp = _camSpec; sp.f(_t - dt); const c0 = cam.position.clone(); sp.f(_t + dt); const c1 = cam.position.clone(); sp.f(_t); const vc = c0.distanceTo(c1) / (2 * dt);
    for (const k of _corre.ks) { const a = ONDEp(k, _t - dt), b = ONDEp(k, _t + dt), v = Math.hypot(b[0] - a[0], b[1] - a[1]) / (2 * dt);
      if (v < 0.8) res.caixas.push(`NOTÍCIA: ${k} anda a ${v.toFixed(2)} m/s (< 0,8)`); else if (vc > 0.9 * v) res.caixas.push(`NOTÍCIA: a câmera (${vc.toFixed(2)} m/s) mais rápida que 0,9 de ${k} (${v.toFixed(2)} m/s: W1)`); } }
  // (V8b · revisão 1, regra 38) e NA TELA: com a câmera FIXA do plano (a mesma posição no começo e no fim), quem leva a notícia se desloca ≥ 1/3 da largura (0,667 em NDC)
  //   entre o começo e o fim do plano (medido com as posições do chão projetadas pela câmera do quadro)
  if (_corre && _corre.a !== undefined) { const sp = _camSpec; sp.f(_corre.a); const ca = cam.position.clone(); sp.f(_corre.b - 1e-3); const cb = cam.position.clone(); sp.f(_t);
    if (ca.distanceTo(cb) > 1e-3) res.caixas.push(`NOTÍCIA: a câmera ANDA no plano (${ca.distanceTo(cb).toFixed(2)} m): tem de ser FIXA`);
    for (const k of _corre.ks) { const A = ONDEp(k, _corre.a), B = ONDEp(k, _corre.b - 1e-3), d = Math.abs(proj(B[0], 1.0, B[1])[0] - proj(A[0], 1.0, A[1])[0]);
      if (d < 0.667) res.caixas.push(`NOTÍCIA: ${k} anda só ${(d / 2 * 100).toFixed(0)}% da largura NA TELA (< 33%)`); } }
  // (V9 · pedido "tomada de temor... um grande profeta") o TEMOR é reverente: nada de medo, susto, riso ou sorriso
  if (_temor) for (const k of _temor.ks) { const po = _pose[k]; if (!po || !vk.includes(k)) continue;
    if (['medo', 'choque', 'grita', 'alegre', 'falaAlegre', 'ri', 'riso', 'raiva', 'bravo'].includes(po.e)) res.caixas.push(`TEMOR: ${k} com a cara '${po.e}' (reverência, não medo nem riso)`); }
  // ——— [135 · revisão 1] ———
  // (V10 · regras 195/186) a CABEÇA DO JOVEM DESENHADO na padiola entra na checagem das cabeças pelo desenho: o contorno dela (a mesma elipse do cartão: (300, 274),
  //   178 × 146 unidades, girada com o tronco) projetado na tela, com um vão ≥ 1% da largura até o contorno da cabeça de QUALQUER cartão visível, em todo quadro
  if (cv && _cama && !_cama.vazio) { const E = cabecaCamaTela(), Pp = v => [(v[0] + 1) / 2 * W, (1 - v[1]) / 2 * H];
    for (const [k] of vis) { if ((_pose[k] || {}).luz) continue; const C = cabecaTela(k); if (!C || C.q[2] >= 1) continue; const dx = C.px[0] - E.c[0], dy = C.px[1] - E.c[1], d = Math.hypot(dx, dy);
      const rE = rrRot(E, dx / Math.max(d, 1e-6), dy / Math.max(d, 1e-6)), c = dx / Math.max(d, 1e-6), s = dy / Math.max(d, 1e-6), rC = 1 / Math.sqrt((c * c) / (C.ax * C.ax) + (s * s) / (C.ay * C.ay)), vao = d - rE - rC;
      if (vao < 0.01 * W) res.caixas.push(`CABEÇA DO JOVEM (desenhado na padiola) e a de ${k} com vão de ${vao.toFixed(0)} px (< ${(0.01 * W).toFixed(0)} px = 1% da largura) [regras 195/186]`); } }
  // (V11 · regras 7/63/178/196) "o menino SENTA": sentado (th ≥ −0,1, ainda no tampo), o TOPO da cabeça desenhada subiu ≥ 15% da altura da TELA em relação ao mesmo desenho
  //   deitado (th −1,47, a mesma câmera), ele ocupa ≥ 25% da altura (do topo da cabeça ao quadril) e, no plano todo, o TAMPO (o assento) fica inteiro a ≥ 5% das bordas
  if (_senta && cv && _cama && !_cama.vazio) { const tampo = [[CAMA_OX + 140, 1240], [CAMA_OX + 2460, 1240], [CAMA_OX + 220, 1880], [CAMA_OX + 2380, 1880]].map(([x, y]) => SPx(ptAdereco(CAMA2D, x, y)));
    if (tampo.some(([x, y]) => x < 0.05 * W || x > 0.95 * W || y < 0.05 * H || y > 0.95 * H)) res.caixas.push(`SENTA: o tampo da padiola (o assento) cortado ou a < 5% da borda (regra 63)`);
    if (_cama.th >= -0.1 && (_cama.ki || 0) < 0.01) { const topo = (th, ki) => Math.min(...elipseCama(th, ki).map(P => SPx(P)[1])), y0 = topo(-1.47, 0), y1 = topo(_cama.th, 0), yq = SPx(ptAdereco(CAMA2D, ...camaPx(300, 700, _cama.th, 0)))[1];
      res.sentaMed = [+((y0 - y1) / H).toFixed(3), +((yq - y1) / H).toFixed(3)];
      if ((y0 - y1) / H < 0.15) res.caixas.push(`SENTA: a cabeça do jovem sobe só ${((y0 - y1) / H * 100).toFixed(0)}% da altura da tela (< 15%: regra 63)`);
      if ((yq - y1) / H < 0.25) res.caixas.push(`SENTA: o jovem sentado ocupa só ${((yq - y1) / H * 100).toFixed(0)}% da altura (< 25%: regra 7)`); } }
  // (V12 · regra 62) a PADIOLA INTEIRA: num plano que a declara (_padInteira) as duas pontas das varas ficam a ≥ 5% das bordas; e em "carregando o esquife" (13,36–13,97)
  //   ela PRECISA estar inteira (com os dois carregadores: a V1)
  if (cv && (_padInteira || (ESQ_JAN && _t >= ESQ_JAN[0] && _t < ESQ_JAN[1]))) { const ps = [[40, 1820], [CAMA_W - 40, 1820]].map(([x, y]) => SPx(ptAdereco(CAMA2D, x, y)));
    if (!_padInteira || ps.some(([x, y]) => x < 0.05 * W || x > 0.95 * W || y < 0.05 * H || y > 0.95 * H)) res.caixas.push(`ESQUIFE NÃO INTEIRO: as pontas das varas em x ${ps.map(p => (p[0] / W * 100).toFixed(0) + '%').join(' e ')} (≥ 5% das bordas: regra 62)`); }
  if (!cv && ESQ_JAN && _t >= ESQ_JAN[0] && _t < ESQ_JAN[1]) res.caixas.push('ESQUIFE fora do quadro em "carregando o esquife" (regra 62)');
  // (V13 · regras 70/166/8/188) nenhuma BARRA da padiola (as varas e a borda de madeira da tábua) sobre o TRONCO de um cartão entre o QUEIXO e o CINTO: pelo DESENHO (o alfa do desenho da padiola, na frente,
  //   no raio da câmera até cada ponto do tronco desenhado do cartão) — "Jesus carregando uma caixa" / a vara como corrimão no peito
  if (cv) for (const [k] of vis) { const n = troncoCoberto(k); if (n > 0) res.caixas.push(`BARRA da padiola (vara/borda da tábua) sobre o TRONCO de ${k} entre o queixo e o cinto (${n} pontos do desenho: regras 70/166)`); }
  // (V14 · regras 166/8/188) "ENCOSTA NO ESQUIFE": a mão de quem encosta APARECE: a parte do desenho da mão que não fica atrás da padiola tem o diâmetro equivalente ≥ 1,5% da largura
  if (_encosta && _t >= _encosta.desde && vk.includes(_encosta.k)) { const dm = maoVisivelPx(_encosta.k, _encosta.sd); res.encostaVis = +(dm / W * 100).toFixed(2);
    if (dm < 0.015 * W) res.caixas.push(`ENCOSTA: a mão de ${_encosta.k} quase escondida pela padiola (${(dm / W * 100).toFixed(1)}% < 1,5% da largura à vista)`);
    // (V14b · revisão "o toque escondido") a mão do toque fica INTEIRA à vista: ≥ 80% dos pontos do desenho da mão na frente da padiola (meia mão atrás da borda não lê como toque)
    const fr = maoVisivelFr(_encosta.k, _encosta.sd); res.encostaFr = +fr.toFixed(3); if (fr < ENCOSTA_FR) res.caixas.push(`ENCOSTA: só ${(fr * 100).toFixed(0)}% da mão de ${_encosta.k} à vista (< ${(ENCOSTA_FR * 100).toFixed(0)}%: o toque escondido atrás da borda da padiola)`); }
  // ——— [135 · retomada da revisão] ———
  // (V15 · regras 186/117/195, bloqueante 1 "uma cabeça EM CIMA da outra") nenhuma cabeça DESENHADA fica LOGO ACIMA de outra na tela: com os contornos sobrepostos na
  //   horizontal em mais da metade (|dx| < metade da soma das meias-larguras) e o vão vertical entre o queixo de cima e o topo de baixo menor que a altura de uma cabeça
  //   (a média das duas). Vale para TODO par de cartões com a cabeça na tela e para a cabeça do jovem desenhada na padiola quando ele se ergue (o totem de cabeças,
//   mesmo sem encostar)
  { const hs = []; for (const [k] of vis) { if ((_pose[k] || {}).luz) continue; const C = cabecaTela(k); if (C && C.q[2] < 1 && Math.abs(C.q[0]) < 1 && Math.abs(C.q[1]) < 1) hs.push([k, C.px[0], C.px[1], C.ax, C.ay]); }
    if (cv && _cama && !_cama.vazio && _cama.th > -1.0) { const E = cabecaCamaTela();   /* (a cabeça desenhada entra quando ela SOBE: o sentar do 10; deitado, rente ao tampo, é a cabeça do esquife) */ hs.push(['jovem (padiola)', E.c[0], E.c[1], Math.max(Math.abs(E.a[0]), Math.abs(E.b[0])), Math.max(Math.abs(E.a[1]), Math.abs(E.b[1]))]); }
    for (let i = 0; i < hs.length; i++) for (let j = 0; j < hs.length; j++) { if (i === j) continue; const A = hs[i], B = hs[j]; if (A[2] >= B[2]) continue;   // A em cima (y menor)
      const dx = Math.abs(A[1] - B[1]), vao = (B[2] - B[4]) - (A[2] + A[4]), hh = A[4] + B[4];
      if (dx < CAB_SOBRE * (A[3] + B[3]) && vao < hh) res.caixas.push(`CABEÇA SOBRE CABEÇA: ${A[0]} logo acima de ${B[0]} (sobreposição horizontal ${(dx / (A[3] + B[3])).toFixed(2)} < ${CAB_SOBRE} da soma das larguras, vão ${vao.toFixed(0)} px < ${hh.toFixed(0)} px) [regras 186/117]`); } }
  // (V16 · regras 113/156, bloqueante 8 "a rua esvazia") o ÚLTIMO plano de um lugar (_fimLugar) traz TODOS os que foram vistos ali: cada um visível e inteiro no quadro
  //   (os quatro cantos do desenho, u 80–520 e v 150–960, dentro da tela), e a padiola (o objeto do lugar) inteira, a ≥ 5% das bordas
  if (_fimLugar) { for (const k of _fimLugar.ks) { if (!cards[k] || !cards[k].m.visible) { res.caixas.push(`RUA VAZIA: ${k}, visto antes neste lugar, fora do último plano (regras 113/156)`); continue; }
      let fora = false; for (const u of [80, 520]) for (const v of [150, 960]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); if (q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) fora = true; }
      if (fora) res.caixas.push(`RUA VAZIA: ${k} cortado pela borda no último plano do lugar (regras 113/156)`); }
    if (_fimLugar.padiola) { if (!cv) res.caixas.push('RUA VAZIA: a padiola, vista antes neste lugar, fora do último plano'); else { const ps = [[40, 1240], [CAMA_W - 40, 1240], [40, 1880], [CAMA_W - 40, 1880]].map(([x, y]) => SPx(ptAdereco(CAMA2D, x, y)));
      if (ps.some(([x, y]) => x < 0.05 * W || x > 0.95 * W || y < 0.05 * H || y > 0.95 * H)) res.caixas.push('RUA VAZIA: a padiola cortada ou a < 5% da borda no último plano'); } } }
  // ——— [135 · revisão 2] ———
  // (V17 · regras 2/81, bloqueante "de sentado a de pé só pelo corte") a POSE do jovem (deitado / sentado / de pé) é a MESMA dos dois lados de um corte: pelo DESENHO na
  //   padiola (th ≤ −0,5 deitado; th > −0,5 sentado, de pé se já ergueu: ki ≥ 0,99) ou pelo CARTÃO (o quadril abaixo da altura de quem está de pé: posição y < −0,11 m,
  //   sentado no tampo; senão de pé). Mudar de pose se vê ACONTECENDO, dentro de um plano
  { const cj = cards.jovem, est = cv && _cama && !_cama.vazio ? (_cama.th <= -0.5 ? 'deitado' : (_cama.ki || 0) >= 0.99 ? 'de pé' : 'sentado') : cj && cj.m.visible ? (cj.m.position.y < -0.11 ? 'sentado' : 'de pé') : null;
    const A = _jovAnt135[f - 1]; _jovAnt135[f] = { cena: _cena, est };
    if (A && A.cena !== _cena && A.est && est && A.est !== est) res.caixas.push(`POSE do jovem salta no corte ${A.cena} → ${_cena} (${A.est} → ${est}: levantar/sentar se vê acontecendo, regras 2/81)`); }
}
// (V14b) a FRAÇÃO da mão desenhada de k (lado sd) que fica na frente da padiola (pontos do desenho da mão, raio 26 unidades)
function maoVisivelFr(k, sd) { const c = cards[k], q = c.q, [mu, mv] = bracoPos(_pose[k].arms, sd).mao; let n = 0, tot = 0;
  for (let dv = -26; dv <= 26; dv += 2) for (let du = -26; du <= 26; du += 2) { if (du * du + dv * dv > 26 * 26) continue; const a = c.g.getImageData(Math.round((mu + du + 100) * q), Math.round((mv + dv) * q), 1, 1).data[3]; if (a < 128) continue;
    tot++; if (!atrasDaPadiola(poseCartao(k, mu + du, mv + dv))) n++; } return tot ? n / tot : 0; }
const ENCOSTA_FR = 0.8, CAB_SOBRE = 0.5;
// ——— [135 · revisão 1] ferramentas das regras V10–V14 (a padiola DESENHADA medida no desenho) ———
// os pontos (mundo) do contorno da cabeça do jovem desenhado (a elipse do cartão em (300, 274), 178 × 146 unidades) para o ângulo th e o erguer ki
const elipseCama = (th, ki) => Array.from({ length: 24 }, (_, i) => { const a = i / 24 * 2 * Math.PI; return ptAdereco(CAMA2D, ...camaPx(300 + 178 * Math.cos(a), 274 + 146 * Math.sin(a), th, ki)); });
// a cabeça desenhada na tela: o centro e os dois semi-eixos (vetores em px), para o raio na direção (c, s)
function cabecaCamaTela() { const th = _cama.th, ki = _cama.ki || 0, P = (u, v) => SPx(ptAdereco(CAMA2D, ...camaPx(u, v, th, ki))), c = P(300, 274), a = P(478, 274), b = P(300, 128);
  return { c, a: [a[0] - c[0], a[1] - c[1]], b: [b[0] - c[0], b[1] - c[1]] }; }
const rrRot = (E, c, s) => { const la = Math.hypot(...E.a), lb = Math.hypot(...E.b), ua = [E.a[0] / la, E.a[1] / la], x = c * ua[0] + s * ua[1], y = -c * ua[1] + s * ua[0]; return 1 / Math.sqrt((x * x) / (la * la) + (y * y) / (lb * lb)); };
// o ponto W (mundo) fica ATRÁS de um pixel opaco do desenho da padiola? (o raio da câmera até W cruza o plano da padiola antes de W, num pixel com alfa > 128)
function atrasDaPadiola(Wp, soBarra = false) { const A = CAMA2D, C = cam.position, d = Wp.clone().sub(C), L = d.length(); d.normalize(); const n = cam.getWorldDirection(V3(0, 0, 0)), den = n.dot(d); if (den < 1e-6) return false;
  const s = n.dot(A.m.position.clone().sub(C)) / den; if (s <= 0 || s >= L - 0.02) return false; const Pl = A.m.worldToLocal(C.clone().addScaledVector(d, s)), px = Math.round(Pl.x / A.pxm + A.wpx / 2), py = Math.round(A.hpx / 2 - Pl.y / A.pxm);
  if (px < 0 || py < 0 || px >= A.wpx || py >= A.hpx || (soBarra && (py < 1760 || py > 1900))) return false; return A.g.getImageData(px, py, 1, 1).data[3] > 128; }
// quantos pontos do TRONCO desenhado de k (u 200–400, do queixo v 452 ao cinto v 627) ficam atrás de uma BARRA da padiola (a faixa horizontal de madeira:
//   as varas e a borda da tábua, y 1760–1900 do desenho)
function troncoCoberto(k) { const c = cards[k], q = c.q; let n = 0; for (let v = 452; v <= 627; v += 25) for (let u = 200; u <= 400; u += 25) { const a = c.g.getImageData(Math.round((u + 100) * q), Math.round(v * q), 1, 1).data[3]; if (a < 128) continue;
  if (atrasDaPadiola(poseCartao(k, u, v), true)) n++; } return n; }
// o diâmetro equivalente (px da tela) da parte À VISTA da mão desenhada de k (lado sd): a área dos pontos do desenho da mão (raio 26 unidades) que não ficam atrás da padiola
function maoVisivelPx(k, sd) { const c = cards[k], q = c.q, [mu, mv] = bracoPos(_pose[k].arms, sd).mao, pu = Math.hypot(...[0, 1].map(i => SPx(poseCartao(k, mu + 1, mv))[i] - SPx(poseCartao(k, mu, mv))[i])); let n = 0;
  for (let dv = -26; dv <= 26; dv += 2) for (let du = -26; du <= 26; du += 2) { if (du * du + dv * dv > 26 * 26) continue; const a = c.g.getImageData(Math.round((mu + du + 100) * q), Math.round((mv + dv) * q), 1, 1).data[3]; if (a < 128) continue;
    if (!atrasDaPadiola(poseCartao(k, mu + du, mv + dv))) n++; } return 2 * Math.sqrt(n * 4 * pu * pu / Math.PI); }
// (ferramenta de conferência, só leitura: o estado de um instante já desenhado, para a construção dos planos)
window.DBGPAD135 = () => { const f = P => P && [...SPx(P).map(Math.round), +P.x.toFixed(2), +P.z.toFixed(2)]; return { cena: _cena, PE: _padiola && f(_padiola.PE), PD: _padiola && f(_padiola.PD), cam: cam.position.toArray().map(v => +v.toFixed(2)), cama: [CAMA2D.m.position.x, CAMA2D.m.position.z].map(v => +v.toFixed(2)) }; };
window.DBG135 = () => { const o = { cena: _cena, cam: cam.position.toArray().map(v => +v.toFixed(2)), alvo: _alvo ? _alvo.toArray().map(v => +v.toFixed(2)) : null, cards: {} };
  for (const k in cards) { const m = cards[k].m; if (!m.visible) continue; const q = m.position.clone().project(cam); o.cards[k] = [+m.position.x.toFixed(2), +m.position.z.toFixed(2), +q.x.toFixed(2)]; }
  o.cama = CAMA2D.m.visible ? [CAMA2D.m.position.toArray().map(v => +v.toFixed(2)), +CAMA2D.m.position.clone().project(cam).x.toFixed(2)] : '-'; return o; };
window.DBGVIS135 = ks => { const spec = _camSpec, out = []; for (const tt of [0, 1, 2, 3, 4, 5, 6].map(i => i < 6 ? spec.a + (spec.b - spec.a) * i / 6 : spec.b - 1e-3)) { spec.f(tt); const Rr = camR();
    for (const k of ks) { const [x, z] = ONDEp(k, tt); const pts = []; for (const y of [0.6, 1.34]) for (const s of [-1, 1]) { const q = proj(x + Rr.x * 0.5 * s, y, z + Rr.z * 0.5 * s); pts.push(q.map(v => +v.toFixed(2))); }
      out.push([+tt.toFixed(2), k, +x.toFixed(2), +z.toFixed(2), JSON.stringify(pts)]); } } spec.f(_t); return out; };
window.DBGCAB135 = k => { const pts = pixelsCabelo(k), po = _pose[k]; const m = [-1, 1].map(sd => { const [u, v] = bracoPos(po.arms, sd).mao, Hm = poseCartao(k, u, v), q = proj(Hm.x, Hm.y, Hm.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, u, v]; });
  const near = m.map(([hx, hy]) => { let b = null, dm = 1e9; for (const p of pts) { const d = (p[0] - hx) ** 2 + (p[1] - hy) ** 2; if (d < dm) { dm = d; b = p; } } return [b, Math.sqrt(dm)]; });
  let ymax = 0; for (const p of pts) ymax = Math.max(ymax, p[1]); return { n: pts.length, ymax, m, near }; };
window.DBGMAP135 = k => { const c = cards[k], D = ELENCO[k], q = c.q, cores = [D.cabelo, D.barba, D.capuz, D.turbante].filter(Boolean).map(h => { const x = new THREE.Color(h).getHex(); return [x >> 16 & 255, x >> 8 & 255, x & 255]; }); const rows = {};
  for (let v = 40; v < 700; v += (v < 470 ? 20 : 4)) { const us = []; for (let u = 20; u < 580; u += 4) { const d = c.g.getImageData(Math.round((u + 100) * q), Math.round(v * q), 1, 1).data; if (d[3] < 200) continue; if (cores.some(([r, g, b]) => Math.abs(d[0] - r) <= 10 && Math.abs(d[1] - g) <= 10 && Math.abs(d[2] - b) <= 10)) us.push(u); } if (us.length) rows[v] = [Math.min(...us), Math.max(...us), us.length]; }
  const po = _pose[k]; return { rows, maos: [-1, 1].map(sd => bracoPos(po.arms, sd).mao) }; };
window.DBGARM135 = (k, sd) => { const b = bracoPos(_pose[k].arms, sd), P = cards[k].m.position; return { sh: b.sh.map(Math.round), cot: b.cot.map(Math.round), mao: b.mao.map(Math.round), pos: [P.x, P.y, P.z].map(v => +v.toFixed(3)), s: cards[k].m.scale.x }; };
window.DBGEVAL135 = e => eval(e);
// ═════════ [169] regras próprias desta história (1 Rs 17: Elias e a viúva de Sarepta) ═════════
//   S1 o objeto carregado fica ENTRE AS MÃOS (≤ 3% da largura)   S2 objeto-chave à vista INTEIRO a ≥ 5% de TODAS as bordas (a A9 de 153)
//   S3 objeto POUSADO não flutua (a base a ≤ 2 cm do apoio)   S4 o POTE: um punhado (≤ 0,2) antes do pão; CHEIO (≥ 0,9) depois dos dias
//   S5 o AZEITE desce na VERTICAL (≥ 70% na tela), o bico a ≥ 1 largura de cabeça do rosto (0,6 m × escala) e o fio CHEGA à tigela (≤ 2 cm)
//   S6 o CÉU da troca de dia nunca cinza (max−min ≥ 25 com luminância < 230, em 5 alturas do gradiente)   S7 TELEPORTE no corte (a TP de 159)
//   S8 quem dá o passo ANDA (≥ 0,4 m/s: a A6 de 153)   S9 PELES variadas no grupo (a A7 de 153)
const _ant169 = {};
const OBJ_BORDA = 0.05, MAO_OBJ = 0.03, POUSA_TOL = 0.02, POTE_POUCO = 0.2, POTE_CHEIO = 0.9, FIO_VERT = 0.7, BICO_ROSTO = 0.6, FIO_CHEGA = 0.02, CEU_MM = 25, ANDA_MIN = 0.4, PELE_DIF = 12, TP_ANG = 15, TP_ALT = 0.15, TP_POS = 0.10;
const lumaHex = h => { const c = new THREE.Color(h); return 255 * (0.299 * c.r + 0.587 * c.g + 0.114 * c.b); };
const _bxO = new THREE.Box3(), _bxP = new THREE.Vector3();
// a MARGEM de um objeto até a borda do quadro (a caixa das peças VISÍVEIS projetada, os 8 cantos de cada uma), em fração da largura/altura; null = inteiro fora ou atrás
function margemObj(G) { if (!visivel(G)) return null; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, n = 0; G.updateMatrixWorld(true);
  const ms = []; G.traverse(m => { if (m.geometry && m.visible) ms.push(m); });
  for (const m of ms) { if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); _bxO.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld);
    for (let i = 0; i < 8; i++) { _bxP.set(i & 1 ? _bxO.max.x : _bxO.min.x, i & 2 ? _bxO.max.y : _bxO.min.y, i & 4 ? _bxO.max.z : _bxO.min.z); const q = proj(_bxP.x, _bxP.y, _bxP.z); if (q[2] >= 1) return null;
      const x = (q[0] + 1) / 2, y = (1 - q[1]) / 2; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); n++; } }
  if (!n || x1 < 0 || x0 > 1 || y1 < 0 || y0 > 1) return null; return Math.min(x0, 1 - x1, y0, 1 - y1); }
const OBJS169 = () => [['POTE', POTE], ['BOTIJA', BOTIJA], ['TIGELA', TIGELA_V], ['LENHA', LENHA], ['PÃO', PAO3], ['CESTO', CESTO_E.m]];
const baseObj = G => { G.updateMatrixWorld(true); return new THREE.Box3().setFromObject(G, true).min.y; };
// (S6) a cor do céu em f (0 = horizonte, 1 = topo): a mistura dos uniformes, como no shader
const ceuEm = f => skyMat.uniforms.hor.value.clone().lerp(skyMat.uniforms.top.value, f);
let _tp169 = null;
const tpFoto169 = () => { const d = cam.getWorldDirection(V3(0, 0, 0)), ks = {};
  for (const k of _foco) { if (!cards[k] || !cards[k].m.visible) continue; const P = cards[k].m.position, T = topoCartao(k), qt = proj(T.x, T.y, T.z), qp = proj(P.x, P.y, P.z), M = poseCartao(k, 300, 560), qm = proj(M.x, M.y, M.z);
    ks[k] = { alt: (qt[1] - qp[1]) / 2, x: qm[0], y: qm[1] }; }
  return { t: _t, cena: _cena, cy: Math.atan2(d.x, -d.z) * 180 / Math.PI, ks }; };
function auditoria169(res, vis) {
  const f = Math.round(_t * 30), A = _ant169[f - 1], cur = _ant169[f] = { cena: _cena, x: {} }, mesmo = A && A.cena === _cena;
  // (S1) o objeto nas mãos: o meio das duas mãos DESENHADAS a ≤ 3% da largura do meio do objeto
  if (_segObj && cards[_segObj.k].m.visible && _pose[_segObj.k]) { const a = mTela(_segObj.k, -1), b = mTela(_segObj.k, 1), p = SPx(_segObj.C), d = Math.hypot((a[0] + b[0]) / 2 - p[0], (a[1] + b[1]) / 2 - p[1]) / W;
    if (d > MAO_OBJ) res.caixas.push(`OBJETO SOLTO: o objeto a ${(d * 100).toFixed(1)}% do meio das mãos de ${_segObj.k} (> ${MAO_OBJ * 100}%: flutua sem mão)`); }
  // (S2) todo objeto da história à vista fica inteiro e a ≥ 5% das bordas
  for (const [nome, G] of OBJS169()) { const mg = margemObj(G); if (mg !== null && mg < OBJ_BORDA) res.caixas.push(`OBJETO ${nome} a ${(mg * 100).toFixed(1)}% da borda (< ${OBJ_BORDA * 100}%: inteiro e longe da borda, regras 8/65/68)`); }
  // (S3) o objeto pousado encosta no apoio
  for (const P of _pousa) { if (!visivel(P.G)) continue; const y = baseObj(P.G); if (Math.abs(y - P.y) > POUSA_TOL) res.caixas.push(`OBJETO NO AR: ${P.nome} com a base a ${((y - P.y) * 100).toFixed(1)} cm do apoio (> ${POUSA_TOL * 100} cm)`); }
  // (S4) o nível do pote conta a história
  if (visivel(POTE)) { const n = POTE.userData.nivel ?? 0; if (_t < 56.46 && n > POTE_POUCO) res.caixas.push(`POTE CHEIO antes do milagre (nível ${n.toFixed(2)} > ${POTE_POUCO})`); if (_t >= 61.85 && n < POTE_CHEIO) res.caixas.push(`POTE VAZIO depois dos dias (nível ${n.toFixed(2)} < ${POTE_CHEIO})`); }
  // (S5) o fio de azeite
  if (_fio && FIO.visible) { const a = SPx(_fio.bico), b = SPx(_fio.fim), L = Math.hypot(b[0] - a[0], b[1] - a[1]), v = L > 0 ? Math.abs(b[1] - a[1]) / L : 1;
    if (v < FIO_VERT) res.caixas.push(`AZEITE NA HORIZONTAL: ${(v * 100).toFixed(0)}% vertical (< ${FIO_VERT * 100}%)`);
    const s = cards[_fio.k].m.scale.x, dR = _fio.bico.distanceTo(rostoCartao(_fio.k)); if (dR < BICO_ROSTO * s) res.caixas.push(`BICO perto do ROSTO de ${_fio.k}: ${dR.toFixed(2)} m (< ${(BICO_ROSTO * s).toFixed(2)}: lê como beber, regra 73)`);
    if (_fio.chega && _fio.fim.distanceTo(_fio.alvo) > FIO_CHEGA) res.caixas.push(`AZEITE NÃO CHEGA à tigela: ${(_fio.fim.distanceTo(_fio.alvo) * 100).toFixed(1)} cm (> ${FIO_CHEGA * 100} cm)`); }
  // (S6) o céu da troca de dia
  if (_diaCeu) for (const fr of [0, 0.25, 0.5, 0.75, 1]) { const c = ceuEm(fr), r = c.r * 255, g = c.g * 255, b = c.b * 255, mm = Math.max(r, g, b) - Math.min(r, g, b), l = 0.299 * r + 0.587 * g + 0.114 * b;
    if (mm < CEU_MM && l < 230) { res.caixas.push(`CÉU CINZA na troca de dia (altura ${fr}: max−min ${mm.toFixed(1)} < ${CEU_MM}, lum ${l.toFixed(0)})`); break; } }
  // (S7) teleporte no corte (a AUDIT roda 2× no mesmo t)
  { const P = _tp169; if (P && Math.abs(_t - P.t) <= 0.001 && P.cena === _cena) { if (P.err) res.caixas.push(...P.err); }
    else { const B = tpFoto169(), err = [];
      if (P && P.cena !== _cena && _t - P.t > 0 && _t - P.t < 0.05) { const dAng = Math.abs(((B.cy - P.cy + 540) % 360) - 180);
        for (const k of Object.keys(B.ks)) { const a = P.ks[k], b = B.ks[k]; if (!a) continue; const dAlt = Math.abs(b.alt - a.alt) / Math.max(1e-6, a.alt, b.alt), dPos = Math.hypot((b.x - a.x) / 2, (b.y - a.y) / 2);
          if (dAng < TP_ANG && dAlt < TP_ALT && dPos > TP_POS) err.push(`TELEPORTE de ${k} no corte ${P.cena} → ${B.cena} (mesmo ângulo Δ ${dAng.toFixed(1)}° < ${TP_ANG}°, mesmo tamanho Δ ${(dAlt * 100).toFixed(1)}% < 15%, muda ${(dPos * 100).toFixed(2)}% > 10% de lugar)`); } }
      B.err = err; res.caixas.push(...err); _tp169 = B; } }
  // (S8) quem está com o passo (amplitude ≥ 0,5) anda ≥ 0,4 m/s
  for (const [k, amp] of Object.entries(_caminho || {})) { if (!cards[k].m.visible) continue; const P = cards[k].m.position; cur.x[k] = [P.x, P.z, amp];
    if (mesmo && A.x[k] && amp >= 0.5 && A.x[k][2] >= 0.5) { const v = Math.hypot(P.x - A.x[k][0], P.z - A.x[k][1]) * 30; if (v < ANDA_MIN) res.caixas.push(`ANDA NO LUGAR: ${k} com o passo e ${v.toFixed(2)} m/s (< ${ANDA_MIN})`); } }
  // (S9) peles variadas no grupo
  if (_grupo) { const ks = _grupo.ks.filter(k => cards[k] && cards[k].m.visible), tons = [];
    for (const k of ks) { const l = lumaHex((_peles && _peles[k]) || ELENCO[k].pele); if (!tons.some(x => Math.abs(x - l) < PELE_DIF)) tons.push(l); }
    if (ks.length >= 2 && tons.length < Math.min(3, ks.length)) res.caixas.push(`PELES IGUAIS no grupo "${_grupo.nome}": ${tons.length} tom(ns) para ${ks.length} pessoas (≥ ${Math.min(3, ks.length)} separados por ≥ ${PELE_DIF})`); }
}
const H_W = H / W;
if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 58.861) < 0.02); if (i >= 0) KEYS_I.splice(i, 1); }   // um buraco como o reprovado no v102 (uma palavra-chave sem proteção: "faz")

// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/169-viuva-sarepta/partes/testes.sh) — GERADO por partes/gerar_teste169.py a partir de p_teste153.js:
//   os casos herdados levados para os planos de 169 (06 = Elias de perto, 15,5–15,9; 16 = Elias e a viúva, 44,5–44,8; 15 = Elias de perto, 41,0–41,6; 27 = a mãe e o filho, 73,0–74,4;
//   os cortes 01 → 02, 05 → 06, 16 → 17), alguns com o estado forçado (a regra continua viva sem fonte, cesto, joelho, luz ou moeda nesta história) e os casos próprios [169] (S1–S9).
//   SEM: luzCedo (o limite da janela da luz divina do 03 de 153; aqui não há luz divina) e os casos próprios de 153 (A1–A8: luz, altar, tenda, pedra, corda).
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const quinaAtras = (k, ex, ez) => { const C = cam.position, z = ez + 2, s = (z - C.z) / (ez - C.z); mv(k, C.x + s * (ex - C.x), z); };   // [135 retomada] k na linha câmera → quina (ex, ez), 2 m à frente dela: a quina cai atrás da cabeça
  const bordaD = k => { const c = cards[k], q = c.q; let x1 = -1e9; for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let b = -1;   // (o contorno DESENHADO mais à direita, como a V10 mede)
    for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) b = i; if (b < 0) continue; const P = doCartao(k, b / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] >= 1) continue; const y = (1 - r[1]) / 2; if (y < 0 || y > 1) continue; x1 = Math.max(x1, (r[0] + 1) / 2); } return x1; };
  const bis = (set, med, alvo, lo, hi) => { let a = lo, b = hi; const sa = Math.sign(med(set(a)) - alvo); for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (Math.sign(med(set(m)) - alvo) === sa) a = m; else b = m; } set(b); return b; };
  const J = _pose.elias ? 'elias' : 'viuva', Jp = _pose[J], Pp = _pose.elias, D3p = _pose.viuva;   // [169] J = Elias onde ele está (06, 15, 16), a viúva no 01/02/27; D3p (o Ló de 153) = a viúva
  // (gerais, herdados de 107/105/101/099/095) — Jesus de perto com a palma: o 03 ("quem o povo diz", 7,05–8,23)
  if (T === 'cortado' && em('06')) { cards[J].m.position.x -= 1.4; cards[J].m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('06') && Jp) Object.assign(Jp.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('06') && Jp) Object.assign(Jp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('15') && Jp && t > 41) { Object.assign(Jp.arms, ikRamo(1, 380, 520, 1)); const Pa = Jp.arms, m = bracoPos(Pa, 1).mao, s0 = ramoDe(Pa, 1); if (Math.round(t * 30) % 2) Object.assign(Pa, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('06') && Jp && Math.abs(t - 15.67) < 0.05) Jp.blink = true;
  if (T === 'fala' && em('06')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('27')) { const f = 1 - 0.8 * ease(t, 73.7, 74); hemi.intensity *= f; key.intensity *= f; skyMat.uniforms.top.value.multiplyScalar(f); skyMat.uniforms.hor.value.multiplyScalar(f); }   // [153] o 22 ESCURECE no meio do plano (o brilho cai > 30 em 0,5 s)
  if (T === 'brilhoCorte' && em('06')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }   // [169] o 06 escuro: o brilho salta no corte 05 → 06
  if (T === 'cabecaFora' && em('16')) camAt([E2[0], 0.55, E2[1] + 1.6], [E2[0], 0.35, E2[1] - 1], 40, false);
  if (T === 'palmaVertical' && em('06') && Jp) { Jp.palmas = 'e'; _falam.push(J); }   // (o estado forçado: Jesus fala no 04)
  if (T === 'fatia' && em('16') && cards.viuva.m.visible) { _foco = _foco.filter(k => k !== 'viuva'); _grupo = null; const R = camR(), X0 = cards.viuva.m.position.x, Z0 = cards.viuva.m.position.z; bis(m => (mv('viuva', X0 + m * R.x, Z0 + m * R.z), m), () => proj(cards.viuva.m.position.x, 1.0, cards.viuva.m.position.z)[0], 1.0, 0, 4); }   // [153] Ló (fora do _foco) com o MEIO do corpo na borda direita: meio dentro, meio fora
  if (T === 'maosDadas' && em('16')) { const a = _maos[J], b = _maos.viuva; if (a && b) { a[1] = a[1].clone(); a[1].y = 1.0; b[0] = V3(a[1].x + 0.03, 1.0, a[1].z); } }   // [153] (os nomes de 153) as duas mãos erguidas e juntas
  if (T === 'maoCabeca' && em('16') && D3p) { const P = cards[J].m.position; mv('viuva', P.x + 0.7, P.z); Object.assign(D3p.arms, ikRamo(-1, -10, 330, -1)); }
  if (T === 'bracoT' && em('06') && Jp) Object.assign(Jp.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('25')) cards.filho.m.visible = false;   // [169] (o grupo de 3 do 25 pede 3 à vista: ficam 2)
  if (T === 'ceuFaixa' && em('06')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('06') && Jp) { Object.assign(Jp.arms, ikRamo(1, 340, 470, 1)); Jp.palmas = 'd'; Jp.palmasK = 1; }
  if (T === 'altZero' && em('06')) _alt = 0;
  if (T === 'figRosto' && em('16') && cards.viuva.m.visible) { _foco = _foco.filter(k => k !== 'viuva'); _grupo = null; const P = cards[J].m.position; mv('viuva', P.x + 0.05, P.z - 0.4); }
  if (T === 'jumpCut' && em('17') && t < 46.4) { const al = [SAR - 0.72, 0.95, -3.7]; camAt(pos(al, 6, 7.15, 0.4), al, F_ABERTO, false); }   // [169] a câmera do FIM do 16 no começo do 17 (Elias nos dois)
  if (T === 'maoCai' && em('16') && Pp && t > 45.7) Object.assign(Pp.arms, ikRamo(-1, 160, 470, -1));   // [169] a mão esquerda de Elias ERGUIDA no fim do 16 (no começo do 17 ela está caída)
  if (T === 'poseSalta' && em('17') && Pp && t < 46.4) { const m = bracoPos(Pp.arms, 1).mao; Object.assign(Pp.arms, ikRamo(1, m[0] - POSE_U, m[1] - POSE_U, ramoDe(Pp.arms, 1))); }   // [regra 81 no LIMITE] a mão direita de Elias anda no corte 16 → 17
  if (T === 'surge' && em('17') && t < 46.4 && cards.elias.m.visible) cards.elias.m.visible = false;   // [169] Elias some no começo do 17 e SURGE no meio do plano
  if (T === 'citadoEscondido' && em('05')) { const F = rostoCartao('viuva'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.7); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }   // [169] no 05 ("ela", 12,78–13,02): um figurante posto na frente do rosto da viúva
  if (T === 'bracoEnganchado' && em('16') && D3p) { const P = cards[J].m.position; mv('viuva', P.x + 0.45, P.z - 0.5); Object.assign(D3p.arms, ikRamo(-1, 165, 560, -1)); }
  if (T === 'peitoBaixo' && em('15') && Jp && t > 41) { _maoPeito = { k: J, desde: 40.8 }; Object.assign(Jp.arms, ikRamo(-1, 262, 520, -1)); }
  if (T === 'rostoFig' && em('16') && cards.viuva.m.visible) { const F = frente(rostoCartao('viuva'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('16') && cards.viuva.m.visible) cards.viuva.m.material.opacity = 0.5;
  if (T === 'tinge' && em('27') && cards[J].m.visible) cards[J].m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 73.6, 74.3)));
  if (T === 'tingeCorte' && em('06') && cards.elias.m.visible) cards.elias.m.material.color.set('#7a6a70');   // [169] o rosto de Elias muda de cor no corte 05 → 06
  if (T === 'maoBarba' && em('06') && Jp) Object.assign(Jp.arms, ikRamo(1, 440, 360, ramoDe(Jp.arms, 1)));
  if (T === 'cabeca12' && em('16') && cards.viuva.m.visible) { const P = cards[J].m.position; mv('viuva', P.x + 0.34, P.z - 0.05); }
  if (T === 'rostoTodos' && em('16') && cards.viuva.m.visible) { const P = cards[J].m.position; mv('viuva', P.x + 0.05, P.z - 0.6); }
  if (T === 'olhar' && em('05') && _pose.elias) { _pose.elias.look = 0; _pose.elias.cabeca = 0; }   // [169] o "vê" (12,55–12,9: _olhar do 05) que não vira
  if (T === 'sentado' && em('16') && Pp) Pp.sd = 1;
  if (T === 'figuraLuz' && em('06') && Jp) Jp.luz = true;
  if (T === 'letra' && em('06') && Jp) Jp.decreto = true;
  if (T === 'maoMeio' && em('06') && Jp && t > 15.6) Object.assign(Jp.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  // (de 107, com o estado forçado num plano desta história: a regra continua viva)
  if (T === 'gotaAntes' && em('15') && Jp && t > 41) { chuvaTraco(t, J, 41.19, -1, 0.9, 4.4, 0.35, 12); Jp.concha = null; }
  if (T === 'luzAntes' && em('16')) contraluz(J, 1);   // (a luz divina só vale no 10, depois de 28,88)
  if (T === 'bebeVinho' && em('16') && Pp) { Pp.calice = 'd'; Pp.frente = 'd'; }
  if (T === 'rubor' && em('16') && Pp) Pp.rubor = 1;
  if (T === 'caliceAlto' && em('16') && Pp) { Pp.calice = 'd'; Object.assign(Pp.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('16')) _fonte = true;
  if (T === 'jatoLonge' && em('16') && Pp) { _fonte = true; _beber = { k: J, desde: 99 }; jatoAte(frente(maoW(J, 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && em('16') && Pp) { _fonte = true; _beber = { k: J, desde: 99 }; jatoAte(frente(maoW(J, 1), 0.05), t, false); Pp.concha = null; }
  if (T === 'bebeLonge' && em('16') && Pp) { _beber = { k: J, desde: 0 }; POCA_MAO.visible = true; Pp.concha = 'd'; }
  if (T === 'bebeSeco' && em('16') && Pp) { _beber = { k: J, desde: 0 }; POCA_MAO.visible = false; Pp.concha = 'd'; }
  if (T === 'gotaRosto' && em('16') && Pp) _gotasMao = [rostoCartao(J)];
  if (T === 'vendMoeda' && em('16') && Pp && D3p) { _semPreco = { dono: J, vend: 'viuva', desde: 0, ate: 99 }; Pp.moedas = 'd'; D3p.palmas = 'e'; D3p.moedas = 'e'; }
  if (T === 'moedaSome' && em('16') && Pp && D3p) { _semPreco = { dono: J, vend: 'viuva', desde: 0, ate: 99 }; Pp.moedas = null; D3p.palmas = 'e'; }
  if (T === 'semRecusa' && em('16') && Pp && D3p) { _semPreco = { dono: J, vend: 'viuva', desde: 0, ate: 99 }; Pp.moedas = 'd'; D3p.palmas = null; }
  if (T === 'naoQueixo' && em('16') && D3p) { Object.assign(D3p.arms, ikBaixo(-1, 266, 489)); D3p.palmas = 'e'; D3p.palmasK = 0.85; _nao = { k: 'viuva', sd: -1 }; }
  if (T === 'cestoCheio' && em('16')) _cestoVazio = { k: 'viuva' };
  if (T === 'cestoSorri' && em('16') && Pp) { _cestoVazio = { k: J }; Pp.e = 'alegre'; }
  if (T === 'ouveVira' && em('16') && Pp) { _ouve = { ks: [J], desde: 0, alvo: 'viuva' }; Pp.look = -0.5; }
  if (T === 'ouveReto' && em('16') && Pp) { _ouve = { ks: [J], desde: 0, alvo: 'viuva' }; Pp.ergue = 0; Pp.cabeca = 0; }
  if (T === 'almaSem' && em('27')) _alma = { k: J, desde: 0 };   // (o estado forçado na mãe: Pedro já saiu do quadro no 17)
  if (T === 'almaFrente' && em('27')) { _alma = { k: J, desde: 0 }; brilha(J, 1); GLOWS.forEach(m => { if (m.userData.dono === J && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'comeLonge' && em('16') && Pp) { _come = { k: J, palavra: t }; Pp.paoMao = 'd'; Object.assign(Pp.arms, ikRamo(1, 404, 560, 1)); }
  if (T === 'semMordida' && em('16') && Pp) { _come = { k: J, palavra: t - 0.3 }; Pp.paoMao = 'd'; Pp.paoMordido = false; }
  if (T === 'moedaDupla' && em('16')) { MOEDAS3[0].visible = true; MOEDAS3[0].position.copy(frente(maoW(J, 1), 0.06)); pessoa('merc', E2[0] + 1.6, E2[1] - 2.1, { e: 'serenoN', ...SOLTO_O, moedas: 'e' }, '#ffffff'); }
  if (T === 'gotasReta' && em('15') && t > 41) { chuvaTraco(t, J, 41.19, -1, 0.9, 4.4, 0.35, 12); const Jq = cards[J].m.position; _tracos.forEach((m, i) => { m.position.set(Jq.x - 0.4, 1.0 + 0.05 * i, Jq.z); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && em('16') && Pp) Object.assign(Pp.arms, ikBaixo(-1, 262, 478));
  if (T === 'partidaCurta' && em('08')) { const x = VP[0] + 0.5 * clamp((t - 20.3) / 3.9); mv('viuva', x, VP[1]); _partida = { viuva: proj(x, 1.0, VP[1])[0] }; }   // [169] a partida encurtada para 0,5 m (a câmera FIXA do 08)
  if (T === 'gotaDisco' && em('15') && t > 41) { const Jq = cards[J].m.position; orbe(V3(Jq.x - 0.8, 2.0, Jq.z), 1); }
  if (T === 'bocaAntiga' && em('16') && Pp) { Object.assign(Pp.arms, ikRamo(1, 400, 440, -1)); Pp.frente = 'd'; Pp.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('16') && t > 44.5) { _come = { k: J, palavra: 99 }; migalhas(t, 44.5, frente(poseCartao(J, 300, 425), 0.12)); }   // [107] as migalhas da boca de quem come
  if (T === 'paoQueixo' && em('16') && Pp) { paoOferta(J, '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: J, O: PAO.m }; }
  if (T === 'gola' && em('15') && Jp && t > 41) { _maoPeito = { k: J, desde: 40.8 }; Object.assign(Jp.arms, ikBaixo(-1, 285, 457)); }
  // [110] (o ajoelhar, forçado em Pedro: ninguém se ajoelha nesta história, mas a regra continua viva)
  if (T === 'semSolas' && em('16') && Pp) { Pp.aj = 1; Pp.solas = false; }
  if (T === 'ajoelhaBaixo' && em('16') && Pp) { Pp.aj = 1; Pp.solas = true; }
  if (T === 'ajoelhaSalta' && em('16') && Pp && t > 44.5 && t < 44.9) { _ajoelha = { k: J, a: 44.4, b: 45 }; Pp.aj = Math.round(t * 30) % 2 ? 1 : 0; Pp.solas = true; }
  if (T === 'sentadoFrente' && em('27') && _pose[J]) _pose[J].sd = 1;
  if (T === 'bordaV10' && em('16') && cards.viuva.m.visible) { _foco = [..._foco, 'viuva']; const R = camR(), X0 = cards.viuva.m.position.x, Z0 = cards.viuva.m.position.z; bis(m => (mv('viuva', X0 + m * R.x, Z0 + m * R.z), m), () => 1 - bordaD('viuva'), 0.02, 0, 4); }   // [153] Ló NOMEADO (no _foco) com o contorno a 2% da borda direita
  if (T === 'borda04' && em('16') && cards.viuva.m.visible) { _foco = [..._foco, 'viuva']; const R = camR(), X0 = cards.viuva.m.position.x, Z0 = cards.viuva.m.position.z; bis(m => (mv('viuva', X0 + m * R.x, Z0 + m * R.z), m), () => 1 - bordaD('viuva'), 0.049, 0, 4); }   // [regra 156 no LIMITE] Ló nomeado até o contorno desenhado ficar a 4,9% da borda (limite 5%)
  if (T === 'cabeloMao' && em('06') && Jp) Object.assign(Jp.arms, ikBaixo(1, 352, 400));   // [153] a mão direita junto da BARBA de Abrão (regra 199)
  if (T === 'maoEncosta' && em('16') && Pp && D3p) { const P = cards[J].m.position; mv('viuva', P.x + 0.62, P.z); Object.assign(Pp.arms, ikRamo(1, 540, 560, 1)); }
  if (T === 'arestaPorta' && em('04')) quinaAtras('elias', PORTA_X + 1.0, MURO_Z + 0.72 + 0.03);   // [169] a QUINA do vão da PORTA DA CIDADE (à vista no 04) atrás da cabeça de Elias
  // [124] os casos de 124 que valem aqui
  if (T === 'luzDois' && em('09')) { const P = cards.elias.m.position; mv('viuva', P.x + 0.3, P.z - 0.3); cards.viuva.m.visible = true; }   // [169] a viúva posta DENTRO da coluna de luz sobre Elias (L2: luz para UM)
  if (T === 'pedraCabeca' && em('06')) {   { PEDRA_G.visible = true; { const bb = new THREE.Box3().setFromObject(PEDRA_G), cc = bb.getCenter(V3(0, 0, 0)), Pa = cards[J].m.position; PEDRA_G.position.x += Pa.x - cc.x; PEDRA_G.position.z += Pa.z - 3.0 - cc.z; PEDRA_G.updateMatrixWorld(true); }   /* [153] a rocha de 135 trazida para trás de Abrão */ PEDRA_G.traverse(m => m.visible = true); const Fj0 = rostoCartao(J), qf0 = proj(Fj0.x, Fj0.y, Fj0.z), x0 = PEDRA_G.position.x, cx = () => { PEDRA_G.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(PEDRA_G), c = b.getCenter(V3(0, 0, 0)); return proj(c.x, c.y, c.z)[0] - qf0[0]; };
     let lo = -30, hi = 30; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; PEDRA_G.position.x = x0 + md; if (cx() < 0) lo = md; else hi = md; } PEDRA_G.position.x = x0 + lo; PEDRA_G.updateMatrixWorld(true); }   // [135] a rocha levada para trás da cabeça de Jesus (no 04 ela fica fora do quadro)
      // [P1 no LIMITE] o topo da rocha subido até 2,5% abaixo do topo da cabeça de Jesus (limite 3%)
    const Tj = topoCartao(J), qt = proj(Tj.x, Tj.y, Tj.z); let topo = -9, Vt = null; PEDRA_G.updateMatrixWorld(true); const m = PEDRA_M, g = m.geometry.attributes.position;
    const Fj = rostoCartao(J), qf = proj(Fj.x, Fj.y, Fj.z), E = poseCartao(J, 476, 300), qe = proj(E.x, E.y, E.z), r = Math.abs(qe[0] - qf[0]) + 0.02;
    for (let i = 0; i < g.count; i++) { const v = V3(g.getX(i), g.getY(i), g.getZ(i)).applyMatrix4(m.matrixWorld), q = proj(v.x, v.y, v.z); if (Math.abs(q[0] - qf[0]) < r && q[1] > topo) { topo = q[1]; Vt = v; } }
    if (Vt) { const alvoY = qt[1] - 0.05, d = cam.position.distanceTo(Vt), dy = (alvoY - topo) * d * Math.tan(cam.fov * Math.PI / 360); PEDRA_G.position.y += dy; PEDRA_G.updateMatrixWorld(true); } }
  // [revisão v125] os casos novos
  if (T === 'cotoveloDentro' && em('16') && Pp && t > 44.5) Object.assign(Pp.arms, ikRamo(-1, 175, 687, 1));   // [C1 no LIMITE] o braço da chave com o cotovelo 23 px para DENTRO (limite 20)
  if (T === 'serioSorri' && em('06') && Jp) { _serioJ = { k: 'elias', a: 14.15, b: 16.7 }; Jp.e = 'alegre'; }   // [169] (o estado forçado: o 06 sério)
  if (T === 'medo' && em('16') && Pp) Pp.e = 'medo';

  // ——— [128] C2, T2 e M2, levados para estes planos ———
  if (T === 'bracoMenor' && em('06') && t > 15.5 && Jp) Object.assign(Jp.arms, ikBaixo(1, 395, 540));
  if (T === 'bracoMenorLimite' && em('06') && t > 15.5 && Jp) { const ins = u => OMBRO[1] - bracoPos({ ...SOLTO_O, ...ikRamo(1, u, 525, -1) }, 1).cot[0];   // [C2 no LIMITE] o cotovelo 40,0 para dentro
    let lo = 400, hi = 520; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) lo = md; else hi = md; } Object.assign(Jp.arms, ikRamo(1, lo, 525, -1)); }
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (k, s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao(k), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 4).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };
  const folgaArb = k => Math.min(...arb().children.map(m => copaFolga128(k, m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('16')) poeArb(J, 0);
  if (T === 'copaCabecaLimite' && em('16')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb(J, md); if (folgaArb(J) < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb(J, lo); }   // [T2 no LIMITE] folga 0,59
  if (T === 'maoPeito' && em('16') && Pp) Object.assign(Pp.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('16') && Pp) Object.assign(Pp.arms, ikRamo(-1, 237, 538, -1));   // [M2 no LIMITE] no canto da caixa do peito
  // ——— [129] os casos novos ———
  // W1: a câmera do 01 a 0,92 m/s (eles a 0,85): andam DE COSTAS na tela; e no LIMITE (0,89 m/s: ~0,3 px por quadro para trás, o limite da W1)
  if ((T === 'costas' || T === 'costasLimite') && em('08')) { const v = T === 'costas' ? 1.10 : COSTAS_LIM, x0 = viuvaP(20.3).p[0], f = tt => { const al = [x0 + 0.5 + v * (viuvaP(tt).p[0] - x0), 1.0, -3.9]; camAt(pos(al, 0, 6.6, 0.6), al, F_ABERTO, false); }; f(t); _camSpec = { a: 19.6, b: 21.4, f }; }   // [169] W1: a câmera do 08 ANDA mais rápido que a viúva (de costas na tela); e no LIMITE
  // W2: Pedro anda para a DIREITA (o contrário do caminho) no 21
  if (T === 'contraMao' && em('08') && t > 20.4) { const P = viuvaP(t).p; mv('viuva', P[0] - 1.6 * (t - 20.4), P[1]); }   // [169] a viúva anda para a ESQUERDA no 08 (o caminho é para a direita, _anda.dir +1)
  // S1: Pedro passa para a FRENTE de Jesus no 21 (à esquerda dele na tela)
  if (T === 'segueFrente' && em('16') && t > 44.4) { _segue = { lider: 'elias', ks: ['viuva'], desde: 44.3 }; const P = cards.elias.m.position; mv('viuva', P.x - 0.85, P.z); }   // [169] (o estado forçado: a viúva na FRENTE de Elias, no 16: sem _anda, o caminho é para a esquerda)
  // D1: as duas palmas para cima abaixo do peito (as mãos em v 534, LIMITE 530) e uma só no quadril (v 604, LIMITE 600), achadas por bissecção no alvo do ik
  const vMao = (sd, u, alvo) => { let lo = 400, hi = 700; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (bracoPos({ ...SOLTO_O, ...ikBaixo(sd, u, md) }, sd).mao[1] < alvo) lo = md; else hi = md; } return ikBaixo(sd, u, lo); };
  if (T === 'ombros' && em('06') && Jp) { Object.assign(Jp.arms, vMao(-1, 110, 534), vMao(1, 490, 534)); Jp.concha = true; }
  if (T === 'ombros1' && em('06') && Jp) { Object.assign(Jp.arms, vMao(1, 490, 604)); Jp.concha = 'd'; }
  // T1: o mercador SEM a moldura; e a moldura com Pedro dentro
  // Q1: as moedas 3D 17% maiores na troca (LIMITE 15%); paradas no ar; o rosto alegre antes de largar; as moedas sumidas da palma antes de largar
  // B1: o mercador deslizado até a margem dele ficar a 4,7% da borda INTERNA da moldura (LIMITE 5%): bissecção na própria medida
  const margemM = k => { const c = cards[k], q = c.q; let x0 = 1e9, x1 = -1e9;
    for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let a = -1, b = -1;
      for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { if (a < 0) a = i; b = i; } if (a < 0) continue;
      for (const ci of [a, b]) { const P = doCartao(k, ci / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] >= 1) continue; const x = (r[0] + 1) / 2, y = (1 - r[1]) / 2; if (y < 0.0445 || y > 1 - 0.0445) continue; x0 = Math.min(x0, x); x1 = Math.max(x1, x); } }
    return x0 - 0.0445; };
  // R1: Pedro recua só 0,48 m (LIMITE 0,5) e recua sem baixar a cabeça (queixo 0,28: LIMITE 0,3)
  // A1: a mão de Pedro 3,2% longe do braço (LIMITE 3%); a mão no ombro (v 495: LIMITE 500); o braço esticado (cotovelo ~155°: LIMITE 150°)
  const mb0 = () => { const P = poseCartao('viuva', 175, 560); Object.assign(Pp.arms, maoNoB(J, 1, P)); _maoBraco = { quem: J, sd: 1, outro: 'viuva', P }; };   // (o estado forçado: a mão direita de Pedro no antebraço de d3)
  if (T === 'maoLonge' && em('16') && Pp) { mb0(); const o = proj(_maoBraco.P.x, _maoBraco.P.y, _maoBraco.P.z), Q = V3(o[0] + 0.064, o[1], o[2]).unproject(cam); _maoBraco.P = Q; }
  if (T === 'maoAlta' && em('16') && Pp) { const P = cards.elias.m.position; mv('viuva', P.x + 0.55, P.z); mb0(); const B = poseCartao('viuva', 195, 470); Object.assign(Pp.arms, maoNoB('elias', 1, B)); _maoBraco.P = B; }   // [169] a viúva junto de Elias e a mão no ombro/pescoço dela (v 470 < 500)
  if (T === 'bracoEsticado' && em('16') && Pp) { mb0(); Pp.arms.bendR = Math.sign(Pp.arms.bendR || 1) * 0.43; }
  // [129] o jump cut entre planos (regra 78, só no audit-faixa): no começo do 11, a câmera do FIM do 10 deslocada 25 cm de lado (~12% de deslocamento: o ramo 10–15% da regra 78)
  if (T === 'jumpCut78' && em('02') && t < 3.2) { const al = [H_R[0] + JC78_DX, 1.3, H_R[1]]; camAt(pos(al, -3, 3.15, 0.1), al, 34, true); }   // [169] a câmera do FIM do 01 deslocada de lado no começo do 02 (o ramo 10–15% da regra 78; spec = true: no 1º quadro do plano nuvensDoPlano() repõe a câmera de _camSpec)
  // [129 revisão 2] o OLHO DESENHADO no corte: Jesus de pálpebra caída ('calmo', família "neutro" como o serenoN do 08) no começo do 09; e Pedro 'tired' no começo do 11
  //   (família "triste" como o 'sad' do 10: a regra 81 deixa passar, o olho desenhado — pálpebra pesada, sem a sobrancelha de tristeza — não)
  if (T === 'olhoCorte' && em('16') && Pp && t < 43.89) Pp.e = 'calmo';   // [169] Elias de pálpebra caída ('calmo', família "neutro"?) no começo do 16 — ver testes.sh
  if (T === 'olhoSobrancelha' && _pose.viuva && ((em('01') && t > 2.55) || (em('02') && t < 2.97))) _pose.viuva.e = em('01') ? 'sad' : 'tired';   // [169] 'sad' no fim do 01 e 'tired' no começo do 02 (a mesma família "triste": a regra 81 deixa passar, o olho desenhado não)
  // [129 revisão 2] N1 (o "não"): Pedro SEM a palma durante "isso não vai acontecer"; e a mão de Jesus subida até v 452 (LIMITE 455: lê "psiu") em "pra trás de mim"
  if (T === 'naoSemPalma' && em('06') && Jp && t > 15.5) { _naoConta = { k: J, desde: 15.4, ate: 16.3 }; Jp.palmas = null; }   // (o estado forçado: o "não" de 129 sem a palma)
  if (T === 'naoPsiu' && em('06') && Jp && t > 15.5) { _naoConta = { k: J, desde: 15.4, ate: 16.3 }; Object.assign(Jp.arms, ikRamo(1, 330, 452, 1)); Jp.palmas = 'd'; }
  // ——— [135] a LUZ DO PAI de 129 (forçada no 09: Jesus de perto) para os casos dela ———
  if ((T === 'luzFraca' || T === 'luzHaloDentro' || T === 'luzDois') && em('09')) { _luzPai = { k: J, o: 1 }; const oL = T === 'luzFraca' ? 0.45 : 1; colunaSobre(J, oL); contraluz(J, oL);
    const P = cards[J].m.position, d = V3(cam.position.x - P.x, 0, cam.position.z - P.z).normalize().multiplyScalar(0.3); glowT('p', P.x + d.x, 0.05, P.z + d.z, 1.6, 0.5 * oL, 1.0); }
  // ——— [135] os casos novos (V1–V9 e B1/B2/B2b de 127): os "no LIMITE" passam do limite por pouco ———
  const ndc = (P, dx) => { const o = proj(P.x, P.y, P.z); return V3(o[0] + dx, o[1], o[2]).unproject(cam); };
  if (T === 'maoSalta135' && em('15') && Jp && Math.round(t * 30) === 1245) { const m = bracoPos(Jp.arms, -1).mao, r = ramoDe(Jp.arms, -1), q0 = SPx(poseCartao(J, ...m)); bis(dx => (Object.assign(Jp.arms, ikRamo(-1, m[0] - dx, m[1], r)), dx), () => Math.hypot(...SPx(poseCartao(J, ...bracoPos(Jp.arms, -1).mao)).map((v, i) => v - q0[i])) / W, 0.051, 0, 120); }   // [B1 no LIMITE] a mão esquerda salta 5,1% num quadro (limite 5%), por bisseção
  if (T === 'bracosW135' && em('06') && Jp) { const a2 = Math.PI - Math.atan(0.59); Object.assign(Jp.arms, { armR: 0.3, bendR: a2 - 0.3, armL: 0.3, bendL: a2 - 0.3 }); }
  if (T === 'punhosW135' && em('06') && Jp && t >= 15.6 && t < 15.73) Object.assign(Jp.arms, ikRamo(-1, 262, 475, -1), ikRamo(1, 338, 475, 1));   // [B2b no LIMITE] 4 quadros (limite 3)
  // ——— [135 retomada] os casos NO LIMITE das checagens V10–V16: cada um acha, por bisseção, o ponto em que a medida passa do limite por POUCO (o mesmo cálculo da AUDIT) ———
  const camAnda = (dx, dz) => { const R = V3(1, 0, 0).applyQuaternion(cam.quaternion), F = cam.getWorldDirection(V3(0, 0, 0)); return m => { cam.position.copy(C0t).addScaledVector(R, dx * m).addScaledVector(F, -dz * m); cam.updateMatrixWorld(); return m; }; };
  const C0t = cam.position.clone();
  const vaoJovem = k => { const E = cabecaCamaTela(), C = cabecaTela(k), dx = C.px[0] - E.c[0], dy = C.px[1] - E.c[1], d = Math.hypot(dx, dy), c = dx / d, sn = dy / d;
    return d - rrRot(E, c, sn) - 1 / Math.sqrt((c * c) / (C.ax * C.ax) + (sn * sn) / (C.ay * C.ay)); };
  const sentaMed = () => { const topo = th => Math.min(...elipseCama(th, 0).map(Q => SPx(Q)[1])), y0 = topo(-1.47), y1 = topo(_cama.th), yq = SPx(ptAdereco(CAMA2D, ...camaPx(300, 700, _cama.th, 0)))[1]; return [(y0 - y1) / H, (yq - y1) / H]; };
  if (T === 'cabecaSobre' && em('16') && cards[J].m.visible && cards.viuva.m.visible) { const P = cards[J].m.position.clone();   // [V15 no LIMITE] d3 atrás de Pedro, com a cabeça meia altura acima da dele e
    const hz = () => { const A = cabecaTela('viuva'), B = cabecaTela(J); return { r: Math.abs(A.px[0] - B.px[0]) / (A.ax + B.ax), vao: (B.px[1] - B.ay) - (A.px[1] + A.ay), hh: A.ay + B.ay }; };   //   o centro a 0,49 da soma das larguras (limite 0,5)
    let s0 = 0; const put = (s, y) => { cards.viuva.m.position.set(P.x + s, y, P.z - 0.6); cards.viuva.m.updateMatrixWorld(); };
    const y = bis(y => { put(s0, y); return y; }, () => { const h = hz(); return h.vao / h.hh; }, 0.5, 0, 1.5);
    bis(s => { put(s, y); return s; }, () => hz().r, 0.49, 0, 1.0); }
  if (T === 'ruaVazia' && em('27')) { _fimLugar = { ks: ['viuva', 'filho'] }; cards.filho.m.visible = false; }   // [V16, o estado forçado no 27] o menino some do último plano
  if (T === 'ruaBorda' && em('27')) { _fimLugar = { ks: ['viuva', 'filho'] }; const maxC = () => Math.max(...['viuva', 'filho'].filter(k => cards[k].m.visible).flatMap(k => [80, 520].flatMap(u => [150, 960].map(v => { const Q = poseCartao(k, u, v); return Math.abs(proj(Q.x, Q.y, Q.z)[0]); }))));
    bis(camAnda(1, 0), maxC, 1.002, 0, 2); }   // [V16 no LIMITE] a câmera anda de lado até um canto ficar 0,2% fora da tela
  // ——— [169] os casos próprios (S1–S9): cada regra com o caso que FALHA e o caso NO LIMITE (passa do limite por POUCO, achado por bisseção com o mesmo cálculo da AUDIT) ———
  const dePx = (px, py, z) => V3(px / W * 2 - 1, 1 - py / H * 2, z).unproject(cam);   // (o ponto do mundo no pixel (px, py) da tela, na profundidade z do NDC)
  const camLado169 = () => { const R = camR(), P0 = cam.position.clone(); return m => { cam.position.copy(P0).addScaledVector(R, m); cam.updateMatrixWorld(); return m; }; };
  // S1 · o pote nas mãos (12, depois de erguido): levado 12% da largura para o lado; e NO LIMITE (3,1% do meio das mãos; limite 3%)
  const medSolto = () => { const k = _segObj.k, a = mTela(k, -1), b = mTela(k, 1), p = SPx(_segObj.C); return Math.hypot((a[0] + b[0]) / 2 - p[0], (a[1] + b[1]) / 2 - p[1]) / W; };
  const levaPote = dx => { const q = SPx(_segObj.C0 || (_segObj.C0 = _segObj.C.clone())), Q = dePx(q[0] + dx * W, q[1], _segObj.C0.clone().project(cam).z); POTE.position.add(Q.clone().sub(_segObj.C)); POTE.updateMatrixWorld(true); _segObj.C = Q; return dx; };
  if (T === 'objSolto' && em('12') && _segObj && t > 31.7) levaPote(0.12);
  if (T === 'objSoltoLimite' && em('12') && _segObj && t > 31.7) bis(levaPote, medSolto, MAO_OBJ + 0.001, 0, 0.2);
  // S2 · os objetos do banco (19): a câmera de lado até o pote sair pela borda; e NO LIMITE (4,9% da borda; limite 5%)
  const margemTodos = () => { const ms = OBJS169().map(([, G]) => margemObj(G)).filter(m => m !== null); return ms.length ? Math.min(...ms) : -1; };
  if (T === 'objBorda' && em('19')) camLado169()(0.6);
  if (T === 'objBordaLimite' && em('19')) bis(camLado169(), margemTodos, OBJ_BORDA - 0.001, 0, 0.6);
  // S3 · o pote pousado no banco (19) erguido 5 cm; e NO LIMITE (2,1 cm; limite 2 cm)
  if (T === 'objAr' && em('19')) { POTE.position.y += 0.05; POTE.updateMatrixWorld(true); }
  if (T === 'objArLimite' && em('19')) { POTE.position.y += 0.021; POTE.updateMatrixWorld(true); }
  // S4 · o pote CHEIO antes do milagre (19) e VAZIO depois dos dias (23); e NO LIMITE (0,21 > 0,2; 0,89 < 0,9)
  if (T === 'poteCheio' && em('19')) poteNivel(1.0);
  if (T === 'poteCheioLimite' && em('19')) poteNivel(POTE_POUCO + 0.01);
  if (T === 'poteVazio' && em('23')) poteNivel(0.12);
  if (T === 'poteVazioLimite' && em('23')) poteNivel(POTE_CHEIO - 0.01);
  // S5 · o azeite (24, o fio descendo): deitado na tela; NO LIMITE (69% vertical; limite 70%); o bico junto do rosto; NO LIMITE (1 cm dentro); o fio que não chega; NO LIMITE (2,1 cm)
  const fioPx = v => { const a = SPx(_fio.bico), L = 0.08 * H; _fio.fim = dePx(a[0] + L * Math.sqrt(1 - v * v), a[1] + L * v, _fio.bico.clone().project(cam).z); };
  if (T === 'azeiteDeitado' && em('24') && _fio) fioPx(0.2);
  if (T === 'azeiteDeitadoLimite' && em('24') && _fio) fioPx(FIO_VERT - 0.01);
  const bicoA = dd => { const F = rostoCartao(_fio.k), d = frente(F, 0.3).sub(F).normalize(); _fio.bico = F.clone().addScaledVector(d, dd); };
  if (T === 'bicoRosto' && em('24') && _fio) bicoA(0.2);
  if (T === 'bicoRostoLimite' && em('24') && _fio) bicoA(BICO_ROSTO * cards[_fio.k].m.scale.x - 0.01);
  if (T === 'azeiteNaoChega' && em('24') && _fio && _fio.chega) _fio.fim = _fio.alvo.clone().add(V3(0, 0.06, 0));
  if (T === 'azeiteNaoChegaLimite' && em('24') && _fio && _fio.chega) _fio.fim = _fio.alvo.clone().add(V3(0, FIO_CHEGA + 0.001, 0));
  // S6 · o céu do 22 (a troca de dia): cinza; e NO LIMITE (o céu desbotado até max−min ficar 24,9 numa altura; limite 25)
  const ceu0 = () => (skyMat.userData.c0 = skyMat.userData.c0 && skyMat.userData.t0 === t ? skyMat.userData.c0 : (skyMat.userData.t0 = t, [skyMat.uniforms.top.value.clone(), skyMat.uniforms.hor.value.clone()]));
  const desbota = f => { const [a, b] = ceu0(); for (const [u, c] of [[skyMat.uniforms.top, a], [skyMat.uniforms.hor, b]]) { const l = 0.299 * c.r + 0.587 * c.g + 0.114 * c.b; u.value.setRGB(l + (c.r - l) * f, l + (c.g - l) * f, l + (c.b - l) * f); } return f; };
  const mmCeu = () => Math.min(...[0, 0.25, 0.5, 0.75, 1].map(fr => { const c = ceuEm(fr), r = c.r * 255, g = c.g * 255, b = c.b * 255, l = 0.299 * r + 0.587 * g + 0.114 * b; return l < 230 ? Math.max(r, g, b) - Math.min(r, g, b) : 999; }));
  if (T === 'ceuCinza' && em('22')) desbota(0.05);
  if (T === 'ceuCinzaLimite' && em('22')) bis(desbota, mmCeu, CEU_MM - 0.1, 1, 0);
  // S7 · o TELEPORTE no corte 16 → 17: a câmera do fim do 16 no começo do 17 e Elias posto 0,9 m de lado; e NO LIMITE (10,05% de lugar; limite 10%)
  const camFim16 = () => { const al = [SAR - 0.72, 0.95, -3.7]; camAt(pos(al, 6, 7.45, 0.4), al, F_ABERTO, true); };   // (spec = true: no 1º quadro do plano nuvensDoPlano() repõe a câmera de _camSpec; sem isso a câmera do teste some no quadro do corte)
  const tpMed = () => { cards.elias.m.rotation.set(0, yawDe(cards.elias.m), 0); cards.elias.m.updateMatrixWorld(); const P = _tp169, B = tpFoto169(), a = P && P.ks.elias, b = B.ks.elias; return a && b ? Math.hypot((b.x - a.x) / 2, (b.y - a.y) / 2) : 0; };
  if (T === 'teleporte' && em('17') && t < 46.0) { camFim16(); mv('elias', E2[0] + 0.9, E2[1]); }
  if (T === 'teleporteLimite' && em('17') && t < 46.0 && _tp169 && _tp169.cena !== _cena) { camFim16(); bis(dx => (mv('elias', E2[0] + dx, E2[1]), dx), tpMed, TP_POS + 0.0005, 0, 0.9); }
  // S8 · a viúva com o passo e PARADA no 08; e NO LIMITE (0,39 m/s; limite 0,4)
  if ((T === 'andaNoLugar' || T === 'andaNoLugarLimite') && em('08') && t > 20.4) { const v = T === 'andaNoLugar' ? 0 : ANDA_MIN - 0.01; mv('viuva', VP[0] + v * (t - 20.4), VP[1]); }
  // S9 · os três do 25 com a MESMA pele; e NO LIMITE (a pele do menino só 11,9 mais clara que a da mãe; limite 12)
  if (T === 'peleIgual' && em('25')) _peles = { elias: ELENCO.viuva.pele, filho: ELENCO.viuva.pele };
  if (T === 'peleIgualLimite' && em('25')) { const l2 = lumaHex(ELENCO.viuva.pele); _peles = { filho: new THREE.Color(ELENCO.viuva.pele).multiplyScalar((l2 + (PELE_DIF - 0.1)) / l2) }; }
  // (regra 78 NO LIMITE) a câmera do fim do 01 deslocada de lado no começo do 02 até o deslocamento ficar logo abaixo de 15% (o ramo 10–15% da regra 78 ainda acusa)
  if (T === 'jumpCut78Limite' && em('02') && t < 3.2) { const al = [H_R[0] + JC78_LIM, 1.3, H_R[1]]; camAt(pos(al, -3, 3.15, 0.1), al, 34, true); }
  // (regra 68 dos objetos parados) o objeto do banco que ficaria CORTADO pela borda fica à vista mesmo assim: a S2 acusa (o caso propCortado está no p_render169.js: bancoProps)
}
const SALTA_U = 43, POSE_U = 60, COSTAS_LIM = 1.045, JC78_DX = 0.13, JC78_LIM = 0.162;   // (os passos dos casos no LIMITE, acertados medindo: ver testes.sh)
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
