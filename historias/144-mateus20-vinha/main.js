// 144 · Mateus 20,1-16a — os TRABALHADORES DA VINHA (narração 141_mateus-20-1-16a.mp3, 63,51 s; a última palavra termina em 63,08) — estilo Cartoon 3D. Entrega: video/v145.
// A narração CONTA a parábola direto (sem Jesus na cena): o DONO da vinha, um homem COMUM (túnica de lavrador, nada de coroa, auréola ou luz — não é Deus na tela),
//   contrata de MADRUGADA na PRAÇA (o denário mostrado na palma, o APERTO DE MÃO em "fechado"), volta às NOVE (manda para a vinha com a palma apontando LONGE: regra 173;
//   eles VÃO andando de perfil), ao MEIO-DIA e às TRÊS (repete; na vinha, quem já trabalha colhe), às CINCO acha os últimos ("como assim vocês…?" com as sobrancelhas
//   erguidas e a palma para cima; "ninguém contratou", tristes) e os manda também; de NOITE vira para o ADMINISTRADOR, que PAGA NA MÃO começando pelos últimos (a
//   moeda anda na mão dele até a palma em concha: _dar), um denário inteiro (close da moeda, ≥ 10%: regra 27); os PRIMEIROS recebem o mesmo e RECLAMAM (a palma aberta
//   para o dono e as sobrancelhas erguidas: queixa, nunca raiva); o dono RESPONDE calmo e firme, de olhos abertos e sem sorriso (a palma para cima para a1, depois para
//   os últimos, as palmas abertas em "o que é meu"); o silêncio final: todos com a moeda, os últimos alegres, a1 olhando a moeda e depois o dono.
// A passagem do tempo se lê no CÉU (madrugada 'crepusculo' → nove 'manha' → meio-dia 'dia' → três 'campo' → cinco 'porDoSol' → noite 'noiteL', presets de luz já aprovados),
//   cada hora com a mesma luz em todos os seus planos (regra 160) e sem salto de brilho no corte (regras 15/99/111). Moedas = o disco dourado liso de 133 (sem letra
//   nem rosto). Os grupos de trabalhadores misturam tons de pele (claro, médio e escuro em TODA turma: quem reclama não é marcado pela pele — P6 na AUDIT).
// Sem texto, letras ou números. Nada de violência, nada sensual.
// Base: 139-mateus18-servo (APROVADA: a montagem da família 104 → 108 → 118 → 123 → 128 → 133 → 137 → 139, com as checagens NG/OI/E9/N2/A13 e as de 133/137) — partes
//   copiadas, pasta de origem intacta; a PRAÇA de 099/104/141 (AX), o CAMPO de 099/104 (CX) com a VINHA feita da parreira de 011 e das uvas de 115/141; a moeda de 133;
//   a entrega de 133 (paga144 = entrega133 com a mão saindo da pilha de moedas); a palma "longe" de 139. Nenhum recurso novo de desenho nem ambiente novo (regra 191).
//   Casos que PRECISAM falhar: testeQuebra() (?teste=…), em partes/testes.sh. A montagem: partes/montar.py. Os tempos: partes/corrigir_tempos.py (whisper.cpp medium +
//   silencedetect: o JSON alinhado vinha deslocado até 1,6 s em "ninguém contratou").

import * as THREE from './vendor/three.module.js';
import { drawRobed, INK, desenhaSaco } from './toon2.js';

const W = 1080, H = 1920, DUR = 64.31;   // [144] áudio (63,51) + respiro de 0,8 s do render.sh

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
  // [144] JESUS e PEDRO (os cartões de 124/129/134: não entram nesta história; ficam no ELENCO porque a AUDIT herdada e os casos de teste os conhecem)
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  // [144] o DONO da vinha (um homem COMUM: túnica verde-oliva de lavrador, faixa de couro, barba curta — nada de coroa, manto real, auréola ou luz: não é Deus na tela),
  //   o ADMINISTRADOR (túnica azul-ardósia, turbante claro, a BOLSA das moedas) e os TRABALHADORES em quatro turmas, cada turma com TONS DE PELE MISTURADOS (claro, médio e
  //   escuro em TODAS: P6) — os PRIMEIROS (a1 claro, o que reclama; a2 escuro; a3 média, de véu), os das NOVE (b1, b2), do MEIO-DIA e das TRÊS (c1, c2) e os ÚLTIMOS, das
  //   CINCO (e1 médio, o que fala; e2 escuro; e3 claro). [144 · enquadramento 9:16] a3 e e3 ficaram FORA da tela (as turmas em DUPLAS: só a1/a2, b1/b2, c1/c2, e1/e2 aparecem;
  //   c2 é a trabalhadora de véu; o manto de e1 cor de AMORA, não verde: o verde-oliva é só do dono — e1 de verde, barbado, recebendo a moeda no 17/18, lia o DONO sendo pago). Os desenhos de 098/104/108/118/141 (túnicas, barbas, véus e turbantes comuns): nenhum adereço religioso ou étnico
  dono: { pele: '#c99a72', manto: '#5a6e3a', barra: '#e8d8b0', faixa: '#7a4a2a', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  adm: { pele: '#a87250', manto: '#55524c', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#2a1d16', estilo: 'curto' },   // [144 rev 1] SEM turbante: a cúpula listrada com aba e botão lia capacete de obra com lanterna
  a1: { pele: '#e2b48c', manto: '#8a5a3a', barra: '#e8d8b0', faixa: '#5a4a3a', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  a2: { pele: '#8a5a3a', manto: '#4f78b0', faixa: '#e8d8b0', cabelo: '#1e1612', estilo: 'curto' },
  a3: { pele: '#c8946c', manto: '#8a4a3a', barra: '#e0c890', faixa: '#c8a060', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e2d4b4' },
  b1: { pele: '#b07a52', manto: '#6a5a86', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  b2: { pele: '#dcae86', manto: '#b0583a', barra: '#e6d3b0', faixa: '#5a3420', cabelo: '#5a3a22', estilo: 'curto' },
  c1: { pele: '#94644a', manto: '#3d8a7a', faixa: '#f0dcb0', cabelo: '#1e1612', estilo: 'curto' },   // [144 rev 1] sem turbante (idem)
  c2: { pele: '#e2b98f', manto: '#7a6a8a', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#3a2a1e', estilo: 'longo', capuz: '#d8c8e0' },
  e1: { pele: '#c08a62', manto: '#8a4a5e', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  e2: { pele: '#7a4e32', manto: '#a8743a', barra: '#e8d8b0', faixa: '#5a4a3a', cabelo: '#1e1612', estilo: 'curto' },
  e3: { pele: '#e6bc94', manto: '#4a7a7a', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#8a8478', estilo: 'curto', barba: '#8f8a80', rugas: true },
  anjo1: { luz: true, luzHalo: false, luzContorno: '#b8862a', pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },   // [rev 1] o anjo aprovado de 092 (luz branca, contorno dourado) + asas de pena
  anjo2: { luz: true, luzHalo: false, luzContorno: '#b8862a', pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },
};
const DISC = [];
const HD = { jesus: 1.4, pedro: 1.4, dono: 2.4, adm: 2.2, a1: 2.4, a2: 2.0, a3: 2.0, b1: 2.0, b2: 2.0, c1: 2.0, c2: 2.0, e1: 2.4, e2: 2.0, e3: 2.0, sabio: 1.4, homem: 1.4, vizinho: 1.4, falador: 1.4, paulo: 1.4, fiel: 1.6, vizinha: 1.4, moco: 1.4, pobre: 1.4, povo1: 1.4, povo2: 1.4, anjo1: 1.4, anjo2: 1.4 };
// [regras 109/120] as quinas verticais das casas da rua de Roma (a praça de 099) e as TORRES da muralha entram na AUDIT da aresta sobre a cabeça
const CASAS_A = [...CASAS_P, ...MURALHA_A, [PORTA_J[0], PORTA_J[1] + 0.03, 0.9, 2.1, 0.05]];   // [rev 1] + o BATENTE da porta da rua de Roma (o vão escuro: aresta vertical, regra 109)
// ═════════ [144] a VINHA no CAMPO de 099/104 (x = CX = 400: a terra arada de 28 × 26 m, o capim em volta, os morros, as oliveiras e a casa do dono ao fundo) ═════════
//   As VIDEIRAS são a PARREIRA aprovada de 011-gideao (a estaca de madeira e a copa de folhas em icosaedro achatado, dois verdes alternados) com os CACHOS de UVA da mesa
//   de 115/141 (as bolinhas roxas '#5a2a6a' com contorno), agora pendurados sob a copa em triângulo (3 + 2 + 1, a ponta para baixo): nenhum recurso novo de desenho
//   (regra 191), só as peças já aprovadas repetidas em FILEIRAS ao longo da profundidade (z), que somem no horizonte — a vinha legível. Altura: a copa de 0,66 a 1,30 m
//   (o cartão tem o queixo em ~1,2 m e o peito em ~1,0 m): a copa nunca passa por trás da cabeça de quem está diante da vinha; os cachos à altura do PEITO (0,95 m: a mão
//   que colhe fica no peito, nunca na cintura — regras 4/197)
const VX = CX, VZ0 = -16.0, VZ1 = 3.0, VDX = 1.9, VDZ = 1.15, VINHA_IX = [-6, 6];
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
// a MOEDA (o denário): o disco dourado LISO das moedas da bolsa de 133 (fill '#f2c230' + o contorno de tinta: nenhuma letra, nenhum rosto, nenhum número), aqui de frente
//   (círculo) e com 0,13 m (o tamanho de desenho animado: ≥ 3% da largura no plano a dois e ≥ 10% da altura no close da palavra, regras 8/27). Uma por trabalhador
const MOEDA_PX = 0.0013, MOEDA_R = 46;
const desenhaMoeda = g => { g.beginPath(); g.arc(60, 60, MOEDA_R, 0, 7); g.fillStyle = '#f2c230'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); };
const MOEDA_GRIP = [60, 60];
const MOEDAS144 = Array.from({ length: 12 }, () => mkAdereco(120, 120, desenhaMoeda, MOEDA_PX));
const COR_MOEDA = '#f2c230';
// [144 · lição "aberturas escuras sem contexto"] o VÃO ESCURO da porta da casa perto da praça (PORTA_J, de 099) sai: nesta história ninguém entra na casa e o retângulo
//   escuro aparecia solto na borda dos planos da praça; tirá-lo deixa a parede lisa de barro (a mesma da casa)
{ const pj = scene.children.filter(m => m.isMesh && m.geometry && m.geometry.type === 'BoxGeometry' && Math.abs(m.position.x - PORTA_J[0]) < 0.01 && Math.abs(m.position.z - (PORTA_J[1] + 0.03)) < 0.01 && Math.abs(m.position.y - 1.05) < 0.01);
  pj.forEach(m => m.visible = false); }
// (o batente da porta tirada também sai da lista de arestas de casa da AUDIT: a porta não existe mais no quadro — a parede é lisa)
{ const i = CASAS_A.findIndex(c => Math.abs(c[0] - PORTA_J[0]) < 0.01 && Math.abs(c[1] - (PORTA_J[1] + 0.03)) < 0.01); if (i >= 0) CASAS_A.splice(i, 1); }
// [144 · regra 109] a CASA do campo atrás da vinha (o bloco de 3 m em x ≈ CX − 12, z ≈ −19,5) cortava a cabeça de quem está de perto à noite com a aresta do telhado: sai
//   (o campo fica só com a vinha, os morros e o céu)
{ const some = []; scene.traverse(o => { if (!o.isMesh || o.parent !== scene) return; const p = o.position; if (p.x > CX - 20 && p.x < CX - 5 && p.z > -26 && p.z < -13 && p.y < 8) some.push(o); });
  for (const o of some) o.visible = false; }
// [144 rev 4 · bloqueantes 3/4 da r3] (a) a TERRA ARADA da vinha cresce para além de todo quadro da noite (a aresta reta dos sulcos sobre o capim aparecia no 15–20b e lia
//   "tábua": regras 68/126/181) — a mesma textura, o mesmo passo de sulco (a repetição cresce na mesma proporção); (b) a PALETA DA NOITE do cenário (regra 160): a terra,
//   o capim, os morros e as copas da vinha ganham um tom FRIO e apagado só na noite (o cartão NÃO muda: a luz dele é a sua); a mesma em todos os planos da noite
const CHAO144 = (() => { let m = null; scene.traverse(o => { if (!m && o.isMesh && o.material && o.material.map === sulcoTx && Math.abs(o.position.x - CX) < 0.01) m = o; }); return m; })();
const CAPIM144 = (() => { let m = null; scene.traverse(o => { if (!m && o.isMesh && o.geometry && o.geometry.type === 'BoxGeometry' && o.geometry.parameters.width === 220 && Math.abs(o.position.x - CX) < 0.01 && Math.abs(o.position.z + 30) < 0.01) m = o; }); return m; })();
const CHAO144_DIA = CHAO144 && { z: CHAO144.position.z, rx: CHAO144.material.map.repeat.x, ry: CHAO144.material.map.repeat.y };
const chao144 = noite => { if (!CHAO144) return; const W0 = 28, D0 = 26, W1 = noite ? 1200 : W0, D1 = noite ? 600 : D0;   // na noite a terra arada vai até atrás dos morros (z −100) e longe dos lados
  CHAO144.scale.set(W1 / W0, 1, D1 / D0); CHAO144.position.z = noite ? 25 - D1 / 2 : CHAO144_DIA.z; CHAO144.material.map.repeat.set(CHAO144_DIA.rx * W1 / W0, CHAO144_DIA.ry * D1 / D0); CHAO144.updateMatrixWorld(true); };
const NOITE_CEN = { chao: '#7f8aa6', capim: '#56627e', morro: '#35466c', copaA: '#2c4a58', copaB: '#30505e' };   // multiplicadores frios (o branco = o dia)
const DIA_CEN = { chao: '#ffffff', capim: '#ffffff', morro: '#86a45c', copaA: '#5f8a3a', copaB: '#6e9a44' };   // (o dia: as cores de origem de cada peça)
const _cA = new THREE.Color(), _cB = new THREE.Color();
const noiteCena144 = (k, noite = k > 0) => { const mx = (a, b) => _cA.set(a).lerp(_cB.set(b), k).clone();
  if (CHAO144) CHAO144.material.color.copy(mx(DIA_CEN.chao, NOITE_CEN.chao));
  if (CAPIM144) CAPIM144.material.color.copy(mx(DIA_CEN.capim, NOITE_CEN.capim));
  MORRO_M.color.copy(_cA.set(DIA_CEN.morro).lerpHSL(_cB.set(NOITE_CEN.morro), k).clone());   // morro: verde → azul pelo matiz (HSL), sem passar pelo cinza da mistura RGB (regra 33)
  const hs = (a, b) => _cA.set(a).lerpHSL(_cB.set(b), k).clone();   // copas: verde → azul-petróleo pelo matiz, sem o cinza da mistura RGB
  VINHA.copaA.material.color.copy(hs(DIA_CEN.copaA, NOITE_CEN.copaA)); VINHA.copaB.material.color.copy(hs(DIA_CEN.copaB, NOITE_CEN.copaB));
  chao144(noite); };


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
const TOPO_V144 = { dono: 129, a1: 129, a2: 129, b1: 129, b2: 129, e1: 129, e2: 129, e3: 129, adm: 59, c1: 59, a3: 94, c2: 94 };   // [144 · regras 109/139] o topo DESENHADO: a cabeça (275 − 140 − traço 6), o turbante (64 − traço) e o véu (100 − traço): as checagens de aresta/borda/topo medem no desenho
const topoCartao = k => poseCartao(k, 300, TOPO_V144[k] ?? 150);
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
// [144 · regra 6] quem a frase CITA (inteiro, o rosto livre) — tempos CONFERIDOS no áudio (partes/tempos_144.json)
const CITA = [
  [0.06, 0.81, ['dono']],              // "o dono da vinha"
  [3.11, 3.25, ['dono']],              // "ele (resolve)"
  [8.08, 8.63, ['a1']],                // "o pessoal"
  [10.36, 10.54, ['dono']],            // "ele (volta)"
  [11.92, 12.73, ['b1', 'b2']],        // "gente parada"
  [16.66, 16.93, ['b1', 'b2']],        // "eles (vão)"
  [19.70, 19.90, ['dono']],            // "ele (repete)"
  [26.13, 26.32, ['dono']],            // "ele (encontra)"
  [26.83, 27.22, ['e1', 'e2']],        // "uns"
  [29.05, 29.34, ['dono']],            // "vocês" (quem pergunta)
  [30.68, 31.17, ['e1']],              // "eles"
  [32.70, 32.90, ['dono']],            // "ele"
  [35.62, 35.81, ['dono']],            // "ele (vira)"
  [36.25, 37.09, ['adm']],             // "administrador"
  [40.49, 41.13, ['e1', 'e2']],        // "os das cinco" [rev 2: os DOIS no quadro do 17]
  [43.09, 43.85, ['a1', 'a2']],        // "os primeiros" [rev 2: os dois pagos ao mesmo tempo no 19]
  [47.14, 47.42, ['e1', 'e2']],        // "eles" [rev 2: a1 aponta os das cinco no 20]
  [48.38, 48.68, ['dono']],            // "o dono"
  [53.34, 53.56, ['e1', 'e2']],        // "(pra) eles" [rev 4: o 23b, o dono aponta os das cinco]
  [59.22, 59.44, ['dono']],            // "dele"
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
// [144 · W13] KEYS_I com TODAS as palavras de 2+ letras da fala (sem buraco: a última também é chave, regra 187), dos tempos CONFERIDOS (partes/tempos_144.json)
const KEYS_I = [[0.061,0.321],[0.321,0.451],[0.451,0.811],[0.811,0.901],[0.901,1.031],[1.031,1.231],[1.231,1.431],[1.491,1.941],[1.941,2.104],[2.391,2.481],[2.481,2.581],[2.581,3.111],[3.111,3.251],[3.251,3.631],[3.631,3.881],[3.881,4.001],[4.001,4.701],[4.701,5.091],[5.161,5.341],[5.341,5.691],[5.691,5.794],[6.131,6.211],[6.211,6.681],[6.681,6.951],[6.951,7.118],[7.281,7.701],[8.161,8.634],[8.941,9.541],[9.781,9.918],[10.361,10.541],[10.541,10.841],[10.841,10.961],[10.961,11.201],[11.201,11.441],[11.561,11.701],[11.701,11.921],[11.921,12.221],[12.221,12.701],[12.701,12.731],[12.721,13.001],[13.061,13.471],[13.815,13.921],[13.921,14.081],[14.081,14.351],[14.351,14.621],[14.621,14.862],[15.101,15.391],[15.391,15.501],[15.501,15.701],[15.751,16.081],[16.081,16.121],[16.121,16.351],[16.661,16.931],[16.931,17.131],[17.131,17.331],[17.331,17.541],[17.541,18.061],[18.061,18.346],[18.667,18.771],[18.771,19.041],[19.301,19.451],[19.451,19.701],[19.701,19.901],[19.901,20.301],[20.361,20.701],[20.701,21.041],[21.171,21.441],[21.441,21.781],[21.911,22.031],[22.031,22.511],[22.511,22.781],[22.781,22.911],[22.911,23.601],[23.661,24.101],[24.101,24.251],[24.251,24.665],[24.939,25.011],[25.011,25.341],[25.341,25.691],[25.691,25.801],[25.801,26.131],[26.131,26.321],[26.321,26.831],[26.831,27.221],[27.221,27.251],[27.241,27.551],[27.551,27.741],[27.741,27.871],[27.931,28.251],[28.581,28.761],[28.761,29.051],[29.051,29.341],[29.341,29.631],[29.631,29.871],[29.931,30.111],[30.111,30.328],[30.681,31.168],[31.561,31.921],[31.921,32.207],[32.701,32.897],[33.561,33.881],[33.881,34.071],[34.071,34.261],[34.261,34.428],[34.571,34.951],[35.161,35.291],[35.291,35.621],[35.621,35.811],[35.811,36.061],[36.061,36.251],[36.251,37.091],[37.151,37.521],[37.521,37.611],[37.611,37.941],[37.941,38.201],[38.201,38.531],[38.531,39.121],[39.121,39.451],[39.451,39.91],[40.071,40.211],[40.211,40.491],[40.491,40.631],[40.631,40.811],[40.811,41.131],[41.131,41.621],[41.621,41.761],[41.761,42.361],[42.361,42.751],[43.094,43.181],[43.181,43.851],[43.851,44.151],[44.151,44.278],[44.601,44.837],[45.121,45.501],[45.501,46.101],[46.171,46.411],[46.541,46.921],[47.141,47.421],[47.421,47.521],[47.521,47.751],[47.751,48.051],[48.441,48.681],[48.681,49.237],[49.681,49.821],[49.821,49.961],[49.961,50.051],[50.051,50.371],[50.371,50.511],[50.551,50.781],[50.781,50.925],[51.321,51.571],[51.631,51.831],[51.891,52.101],[52.375,52.431],[52.431,52.701],[52.701,52.861],[52.911,53.181],[53.181,53.341],[53.341,53.561],[53.671,53.821],[53.821,54.091],[54.091,54.371],[54.421,54.681],[54.681,54.711],[54.711,54.961],[54.961,55.121],[55.171,55.331],[55.431,55.541],[55.901,56.121],[56.121,56.351],[56.351,56.801],[56.801,57.031],[57.031,57.651],[57.761,58.201],[58.201,58.231],[58.231,58.381],[58.381,58.551],[58.551,58.891],[58.951,59.221],[59.221,59.441],[59.441,59.641],[59.641,59.841],[59.841,60.321],[60.321,60.681],[60.681,61.401],[61.401,61.581],[61.581,62.061],[62.121,62.411],[62.411,62.681],[62.681,62.781],[62.781,63.081]];
const FALA_W = [[0.051,0.081,1],[0.061,0.321,4],[0.321,0.451,2],[0.451,0.811,5],[0.811,0.901,2],[0.901,1.031,2],[1.031,1.231,3],[1.231,1.431,3],[1.431,1.491,1],[1.491,1.941,7],[1.941,2.104,4],[2.391,2.481,2],[2.481,2.581,2],[2.581,3.111,9],[3.111,3.251,3],[3.251,3.631,7],[3.631,3.881,4],[3.881,4.001,3],[4.001,4.701,9],[4.701,5.091,5],[5.091,5.161,1],[5.161,5.341,2],[5.341,5.691,5],[5.691,5.794,4],[6.131,6.211,2],[6.211,6.681,7],[6.681,6.951,4],[6.951,7.118,3],[7.281,7.701,7],[8.027,8.081,1],[8.081,8.161,1],[8.161,8.634,7],[8.941,9.541,7],[9.711,9.781,1],[9.781,9.918,3],[10.361,10.541,3],[10.541,10.841,5],[10.841,10.961,2],[10.961,11.201,4],[11.201,11.441,4],[11.561,11.701,2],[11.701,11.921,4],[11.921,12.221,5],[12.221,12.701,6],[12.701,12.731,2],[12.721,13.001,5],[13.001,13.061,1],[13.061,13.471,5],[13.815,13.921,3],[13.921,14.081,3],[14.081,14.351,5],[14.351,14.621,5],[14.621,14.862,6],[15.101,15.391,6],[15.391,15.501,2],[15.501,15.701,4],[15.701,15.751,1],[15.751,16.081,3],[16.081,16.121,3],[16.121,16.351,5],[16.653,16.683,1],[16.661,16.931,4],[16.931,17.131,3],[17.131,17.331,3],[17.331,17.541,3],[17.541,18.061,8],[18.061,18.346,5],[18.667,18.771,2],[18.771,19.041,7],[19.241,19.301,1],[19.301,19.451,2],[19.451,19.701,4],[19.701,19.901,3],[19.901,20.301,6],[20.301,20.361,1],[20.361,20.701,5],[20.701,21.041,5],[21.171,21.441,4],[21.441,21.781,5],[21.911,22.031,2],[22.031,22.511,7],[22.511,22.781,4],[22.781,22.911,2],[22.911,23.601,8],[23.601,23.661,1],[23.661,24.101,9],[24.101,24.251,3],[24.251,24.665,9],[24.939,25.011,2],[25.011,25.341,5],[25.341,25.691,5],[25.691,25.801,2],[25.801,26.131,5],[26.131,26.321,3],[26.321,26.831,8],[26.831,27.221,3],[27.221,27.251,3],[27.241,27.551,5],[27.551,27.741,3],[27.741,27.871,2],[27.871,27.931,1],[27.931,28.251,5],[28.581,28.761,4],[28.761,29.051,5],[29.051,29.341,5],[29.341,29.631,3],[29.631,29.871,4],[29.871,29.931,1],[29.931,30.111,3],[30.111,30.328,4],[30.595,30.681,1],[30.681,31.168,4],[31.561,31.921,7],[31.921,32.207,9],[32.561,32.701,1],[32.701,32.897,3],[33.561,33.881,5],[33.881,34.071,3],[34.071,34.261,3],[34.261,34.428,5],[34.571,34.951,6],[35.161,35.291,2],[35.291,35.621,5],[35.621,35.811,3],[35.811,36.061,4],[36.061,36.251,3],[36.251,37.091,13],[37.091,37.151,1],[37.151,37.521,4],[37.521,37.611,3],[37.611,37.941,5],[37.941,38.201,4],[38.201,38.531,5],[38.531,39.121,9],[39.121,39.451,5],[39.451,39.91,7],[40.056,40.086,1],[40.071,40.211,2],[40.211,40.491,4],[40.491,40.631,2],[40.631,40.811,3],[40.811,41.131,5],[41.131,41.621,7],[41.621,41.761,2],[41.761,42.361,7],[42.361,42.751,7],[43.094,43.181,2],[43.181,43.851,9],[43.851,44.151,5],[44.151,44.278,4],[44.601,44.837,4],[45.041,45.121,1],[45.121,45.501,5],[45.501,46.101,8],[46.101,46.171,1],[46.171,46.411,3],[46.411,46.471,1],[46.471,46.541,1],[46.541,46.921,5],[47.071,47.141,1],[47.141,47.421,4],[47.421,47.521,2],[47.521,47.751,3],[47.751,48.051,4],[48.377,48.407,1],[48.381,48.441,1],[48.441,48.681,4],[48.681,49.237,5],[49.681,49.821,3],[49.821,49.961,3],[49.961,50.051,2],[50.051,50.371,7],[50.371,50.511,3],[50.511,50.551,1],[50.551,50.781,5],[50.781,50.925,8],[51.321,51.571,4],[51.571,51.631,1],[51.631,51.831,3],[51.831,51.891,1],[51.891,52.101,3],[52.375,52.431,2],[52.431,52.701,5],[52.701,52.861,3],[52.861,52.911,1],[52.911,53.181,5],[53.181,53.341,3],[53.341,53.561,4],[53.671,53.821,3],[53.821,54.091,5],[54.091,54.371,5],[54.371,54.421,1],[54.421,54.681,3],[54.681,54.711,2],[54.711,54.961,5],[54.961,55.121,3],[55.121,55.171,1],[55.171,55.331,3],[55.331,55.431,1],[55.431,55.541,3],[55.891,55.921,1],[55.901,56.121,4],[56.121,56.351,4],[56.351,56.801,8],[56.801,57.031,4],[57.031,57.651,11],[57.761,58.201,6],[58.201,58.231,2],[58.231,58.381,3],[58.381,58.551,3],[58.551,58.891,6],[58.891,58.951,1],[58.951,59.221,5],[59.221,59.441,4],[59.441,59.641,2],[59.641,59.841,3],[59.841,60.321,5],[60.321,60.681,6],[60.681,61.401,12],[61.401,61.581,3],[61.581,62.061,8],[62.061,62.121,1],[62.121,62.411,5],[62.411,62.681,2],[62.681,62.781,4],[62.781,63.081,5]];
// [144] instantes de AÇÃO (o dono sai, a palma com o denário, o aperto de mão, a1 sai, o dono volta, os das nove erguem o rosto, a palma aponta a vinha e se abre,
//   eles vão, o gesto repetido, o dono traz c2 e mostra o pé, chega aos últimos, a palma 'vocês', a palma de e1, a vinha, o rosto se abre, o dono vira, a palma aos
//   últimos, as moedas pousam, a queixa, a palma do dono, o 'pega o teu', o 'pra eles', as palmas abertas, a generosidade)
const KEYS = KEYS_I.map(x => x[0]), ACOES = [2.4, 3.75, 4.6, 6.3, 7.5, 8.85, 9.55, 9.85, 10.45, 11.45, 13.82, 15.05, 16.6, 18.55, 19.9, 20.3, 22.3, 23.7, 23.85, 26.0, 29.05, 31.55, 32.0, 33.95, 34.75, 36.15, 39.45, 41.15, 43.85, 45.2, 45.45, 47.14, 49.0, 51.6, 53.35, 54.15, 55.25, 60.65];
const CORTES = [0, 3.75, 5.6, 8.0, 10.55, 11.5, 13.05, 16.55, 18.55, 20.75, 24.8, 28.45, 30.45, 32.45, 35.1, 37.5, 38.55, 40.0, 41.7, 43.05, 44.5, 46.95, 48.35, 49.95, 51.2, 52.25, 53.6, 55.8, 59.15, 61.42];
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
const FEIXE_CENAS = ['06 '];   // [128] SÓ o plano 06 ("sacrifício vivo"): o feixe sobre o fiel de mãos abertas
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
// ═════════ [144] posições, tempos, poses e marcas próprias (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho, regra 191) ═════════
Object.assign(SEED, { dono: 37, adm: 41, a1: 43, a2: 47, a3: 53, b1: 59, b2: 61, c1: 67, c2: 71, e1: 73, e2: 79, e3: 83 });
const TRAB = ['a1', 'a2', 'b1', 'b2', 'c1', 'c2', 'e1', 'e2'];   // [144] OITO trabalhadores (a3 e e3 ficam de fora: no quadro em pé de 9:16 cabem três pessoas inteiras a ≥ 25%)
const TURMAS = { primeiros: ['a1', 'a2'], nove: ['b1', 'b2'], meio: ['c1'], tres: ['c2'], ultimos: ['e1', 'e2'] };
// ——— a PRAÇA (AX, a de 099/104/118/141: a parede LISA da casa perto ao fundo, as oliveiras, os morros): quem espera fica PARADO diante da parede, em PAR, um de frente
//   para o outro (regra 35: dois reunidos se olham, nunca lado a lado para a foto); o DONO entra pela esquerda andando de perfil e para a 1,2 m deles para falar (a essa
//   distância o close dele não fatia ninguém na borda: regras 6/26/52) — no aperto de mão ele chega a 0,85 m (as mãos se encontram com os cotovelos dobrados: regra 197)
const PZ = 4.6;
const P1 = [AX + 0.1, PZ], P2 = [AX + 0.95, PZ - 0.25];          // o par que espera (o da esquerda fala com o dono)
const DN = [AX - 1.1, PZ + 0.05], DNh = [AX - 0.75, PZ + 0.05];   // o dono que fala (1,2 m) e o do aperto de mão (0,85 m)
const PRACA_A = { a1: P1, a2: P2 }, PRACA_B = { b1: P1, b2: P2 }, PRACA_C = { c1: P1 }, PRACA_E = { e1: P1, e2: P2 };
const VAO_D = 1.4;                                             // 08: quanto os das nove andam para a direita (≥ 1/3 da largura na tela: regra 38)
// ——— a VINHA (CX, p_lugares144): de dia o dono traz c2 pela frente das fileiras e o põe num CORREDOR (x = VX ± 0,95 + k·1,9), ao lado de um pé; de noite o PAGAMENTO na
//   clareira da frente (z ≈ 6: as videiras acabam em z 3): o ADMINISTRADOR com as moedas na palma, o DONO 1,25 m à esquerda dele (à parte), quem RECEBE 0,85 m à direita
//   (o lugar de pagar) e a FILA para a direita, cada um a 1,2 m do outro (fila de pagamento é fila de verdade: regra 35); quem já recebeu sai da fila pela frente, à direita
const CORR = k => VX + 0.95 + k * VDX;                         // o meio do corredor k
// [144 rev 2 · bloqueantes 3/4] a NOITE refeita: o DONO à parte em VX − 2,3 (longe da mesa de pagar: nos planos do pagamento ele fica INTEIRO fora do quadro, nunca
//   fatiado); o ADMINISTRADOR em AD; quem recebe em PAGA (0,85 m à direita dele) e, no pagamento com as DUAS mãos (19), a2 em L2 (0,85 m à esquerda); a FILA em DIAGONAL
//   (45°, 1,25 m entre um e outro: fila de verdade, vista pela grua de lado no 16) — e1, e2, a2, a1 (começando pelos ÚLTIMOS); quem já recebeu dá um passo para a frente
//   (E1P, o close do 18 isolado: ≥ 0,9 m de todos) e espera à DIREITA (G1, G2); a1, na queixa, dá DOIS passos à frente (A1F) virado para o administrador
const AD = [VX - 0.45, 6.1], VD = [VX - 2.3, 6.15], PAGA = [VX + 0.5, 6.1], L2 = [VX - 1.3, 6.1];
const FILA = ['e1', 'e2', 'a2', 'a1'];   // a ordem de pagar: começando pelos ÚLTIMOS (os das cinco), terminando nos PRIMEIROS
let FILA_FOLGA = 1.6, FILA_PASSO = 1.0, FILA_ANG = 32;   // (let: a busca da câmera do 16 os varia por __ev no modo teste)
const filaPos = i => [PAGA[0] + i * FILA_PASSO * Math.cos(FILA_ANG * Math.PI / 180), PAGA[1] - i * FILA_PASSO * Math.sin(FILA_ANG * Math.PI / 180)];
let CAM16B = [0.24, 1.53, 5.52, 2.52, 9.57, 0.84];   // (let: a busca da câmera) o alvo (x − VX, y, z), yaw, distância, altura
// e1, pago, dá a volta pela FRENTE e espera à esquerda do administrador (E1P: o 17 a três, nenhuma cabeça encostada)
let E1P = [VX - 1.22, 6.0], SO17 = false; const G1 = [VX + 2.05, 6.0], G2 = [VX + 3.0, 5.85];
let A1F = [VX + 0.87, 7.26], A2F = [VX + 1.9, 7.9];   // a1 depois dos passos da queixa (20–25) e a2, que vem para o lado dele depois do 20b (os PRIMEIROS juntos: 23–25)
// o FIM (26): o grupo em DUAS fileiras diante da vinha, a câmera alta — na frente o dono, o administrador e a1; atrás a2, e1 e e2, DESENCONTRADOS de meio passo (nenhuma
//   cabeça de trás logo acima de uma da frente: regras 117/186/195)
let F26_SP = 0.80, F26_BZ = 1.44, F26_OFF = 0.42, F26_DG = 0.80;   // F26_DG: o vão dono→adm (a palma do dono abre no vão sem parecer mão dada)
let F26B_SP = 0.85, F26B_BZ = 0, F26B_OFF = 0, F26B = null; const f26b = () => { F26B = { a2: [VX - 1.6, 6.15], a1: [VX - 1.6 + F26B_SP, 6.15], e1: [VX - 1.6 + 2 * F26B_SP, 6.15], e2: [VX - 1.6 + 3 * F26B_SP, 6.15] }; }; f26b();
let MOEDA_26B = { ...SOLTO_O, ...ikBaixo(-1, 125, 530), concha: 'e' };   // 26b: a moeda na palma esquerda diante do peito, junto do corpo (os quatro lado a lado)
let CAM26B = [-0.36, 1.19, 6.02, 8.23, 10.18, 0.93];
let F26 = null; const f26 = () => { F26 = { dono: VD, adm: [VD[0] + F26_DG, VD[1]], a1: [VD[0] + F26_DG + F26_SP, VD[1]], a2: [VD[0] + F26_OFF, VD[1] - F26_BZ], e1: [VD[0] + F26_OFF + F26_SP, VD[1] - F26_BZ], e2: [VD[0] + F26_OFF + 2 * F26_SP, VD[1] - F26_BZ] }; }; f26();
OLHOS_FALA.falaAngustia = 'angustia';   // [144 rev 2] a queixa AFLITA (toon2: FALA.falaAngustia — os olhos e as sobrancelhas de dentro ERGUIDAS da 'angustia' fixos, a boca falaN)
const V01 = [CORR(0), 4.3], V01b = [CORR(0) + 1.5, 4.3];       // 01: o dono na boca do corredor do meio; sai andando para a direita (vai à praça)
const TARDE_DN = [[VX - 4.3, 3.75], [VX - 2.05, 3.75]], TARDE_C2 = [[VX - 3.4, 3.6], [CORR(-1), 3.1]];   // 10: o dono traz c2 e o põe no corredor ao lado de um pé
// ——— os TEMPOS das ações (conferidos em partes/tempos_144.json)
const ANDA01 = [2.4, 3.75];         // o dono SAI da vinha andando para a direita ("resolve sair" 3,11–3,63)
const ANDA02 = [3.75, 5.2], DN02 = AX - 2.3;   // e entra na praça pela esquerda ("contratar gente" 4,00–4,66), a 1,07 m/s
const MOEDA03 = [5.6, 6.4], MOEDA03b = [7.05, 7.97];   // a palma com o denário sobe ("um denário" 6,21–6,68) e desce antes do corte (a mão fecha sobre a moeda)
const APERTO = [8.3, 8.85, 9.55, 9.95];   // as mãos se encontram, APERTAM em "fechado" (8,94–9,54) e se soltam
const VAI04 = [9.85, 10.45];        // a1 e a2 se viram e saem andando para a direita, para a vinha ("vai" 9,78)
const ANDA05 = [10.55, 11.45], DN05 = AX - 2.2;   // o dono volta à praça ("volta lá pras nove" 10,54–11,44)
const MANDA07 = [13.4, 13.82, 15.05, 15.45];   // a palma APONTA a vinha ("vai pra minha vinha" 13,81–14,62) e depois se abre para eles ("pago o que for justo" 15,50)
const VAO08 = [16.6, 18.55];        // os das nove vão ("eles vão" 16,66–17,13), andando até o corte
const MANDA09 = [19.5, 19.9, 20.3, 20.7];   // o dono REPETE o gesto ("repete" 19,90) e baixa a mão antes do corte
const ANDA10 = [20.85, 23.0], POE10 = [23.3, 23.7, 24.3, 24.7], COLHE10 = [23.85, 24.3];   // o dono traz c2 ("catando" 22,03), mostra o pé ("colocando" 23,66) e c2 colhe ("trabalhar" 24,25)
const ANDA11 = [24.85, 26.0], DN11 = AX - 2.5;   // o dono chega aos últimos (inteiro no quadro antes de "ele encontra" 26,13)
const VOCES12 = [28.65, 29.05];     // a palma para eles ("vocês" 29,05)
const NINGUEM13 = [31.15, 31.55, 32.0, 32.4];   // a palma de e1 ("ninguém" 31,56) e a mão desce antes do corte
const MANDA14 = [33.55, 33.95, 34.25, 34.7];   // "vai pra vinha" (34,07–34,43); a mão desce antes do corte
const ALEGRA14 = [34.75, 35.0];     // o rosto dos últimos se abre (depois de "vinha", fora de ±0,3 s de "também" 34,57–34,95? — a troca é de olhos abertos: regra 72)
const VIRA15 = [35.75, 36.15];      // o dono vira para o administrador ("vira" 35,81)
const DESCE15 = [35.1, 35.55];      // [144 rev 2 · regra 15] a câmera DESCE do céu da noite (onde o 14 terminou) para o dono e o administrador antes de "ele vira" (35,62)
const PAGA16 = [38.85, 39.45];      // a FILA: o administrador paga e1, o primeiro da fila, em "últimos" (39,45)
const PAGA17 = [40.5, 41.15];       // e2 recebe em "recebem" (41,13–41,62); e1 ao lado, com a dele na palma
const PAGA19 = [43.2, 43.85];       // as DUAS mãos ao mesmo tempo: a esquerda paga a2, a direita paga a1 ("primeiros" 43,18–43,85)
const PASSO20 = [44.6, 45.2], ESTENDE20 = [44.95, 45.45, 46.45, 46.85], ELES20 = [47.0, 47.35, 47.85, 48.2];   // a1 dá dois passos à frente ("pera" 44,60), ESTENDE a
//   moeda ao administrador ("a gente aguentou o dia e o calor", 45,04–46,92) e a recolhe ao peito antes do corte; no 20b, em "eles" (47,14–47,42), a palma direita aponta
//   e1 e e2 e desce antes do corte
let CAM23 = [-1.25, 1.49, 6.89, 25.3, 5.99, 0.67], CAM25 = [1.61, 1.16, 7.43, -16.82, 7.45, 0.34], CAM26 = [-1.41, 1.45, 6.61, -8.65, 7.69, 0.82];
let CAM20 = [-0.10, 0.73, 6.24, 14.57, 8.17, 1.45], CAM20B = [1.81, 1.29, 6.00, -0.07, 9.86, 0.43];   // (let: a busca da câmera) alvo (x − VX, y, z), yaw, distância, altura
const CORTA21 = [48.6, 49.0];       // a palma do dono para a1 ("corta" 48,68)
const PEGA23 = [51.25, 51.6], ELES23 = [52.95, 53.3, 53.5, 53.58], T23B = 52.25;   // [rev 4] o 23 se divide em 52,25 (antes de "eu quero"); ELES23: sobe, fica ("pra eles" 53,34) e desce até o corte
let AD2 = [VX + 0.2, 4.0], G1B = [VX - 0.95, 6.3], G2B = [VX - 0.1, 6.2]; // [rev 4] do 23b em diante: o adm atrás (fora da linha do gesto), os das cinco mais perto do dono
let A1G = [VX - 0.9, 6.9]; let SO23B = true; let APONTA_D23 = { ...SOLTO_O, ...ikBaixo(1, 548, 462), concha: 'd' };   // 23b: a palma na linha do ombro até os das cinco (e o 24 começa com ela)
let CAM23B = [-1.01, 1.34, 6.72, 11.26, 8.21, 0.25];   // "pega o teu" (51,32) e "pra eles" (53,34)
const MEU24 = [53.75, 54.15, 54.85, 55.25, 55.4, 55.78];   // a palma para a1 ("não posso fazer" 53,67), a vinha dele ("o que é meu" 55,17–55,54) e desce antes do corte
let CAM15D = [8.0, 7.95, -0.1]; let NOITE15 = [0, 35.1, 37.45];   // 15: a mistura pôr do sol → noite começa em 0.3 e chega a 1 entre 35.1 e 36.9
const GENER26 = [60.2, 60.65];      // "generosidade" (60,68): a palma aberta do dono para a1
// ——— poses (todas de base aprovada: a palma para cima de 139/141, o "longe" de 139, os braços abertos de 087)
const VOCE_D = { ...SOLTO_O, ...ikBaixo(1, 522, 548), concha: 'd' };            // a palma DIREITA para quem está à direita na tela (regra 58)
const VOCE_E144 = { ...SOLTO_O, ...ikBaixo(-1, 78, 548), concha: 'e' };         // a palma ESQUERDA para quem está à esquerda
const LONGE_D144 = { ...SOLTO_O, ...ikBaixo(1, 545, 505), concha: 'd' };        // "vai pra vinha": a palma para LONGE, à direita (regras 173/183)
// a palma ESQUERDA com o denário erguida ao lado do ombro (o cotovelo embaixo do ombro, o antebraço subindo): nem o "<" (o cotovelo no peito, regra 133), nem a mão no
//   meio com o cotovelo para fora (regra 197), nem a palma no quadril (D2) — com o braço de 120 + 120 do cartão, é a única mão perto do corpo que as três aceitam
const MOEDA_E = { ...SOLTO_O, ...ikBaixo(-1, 140, 485), concha: 'e' };
// o ADMINISTRADOR segura a PILHA de moedas na palma DIREITA (a do lado de quem recebe: paga com a mesma mão, sem cruzar o peito)
const MOEDA_M = { ...SOLTO_O, ...ikBaixo(-1, 110, 560) };   // o meio do caminho da mão da moeda (por FORA: o cotovelo nunca entra no peito)
const sobeMoeda = k => k < 0.5 ? reta(SOLTO_O, MOEDA_M, k * 2) : reta(MOEDA_M, MOEDA_E, k * 2 - 1);
const ADM_M = { ...SOLTO_O, ...ikBaixo(1, 490, 560) };   // o meio do caminho da mão da pilha (por fora)
const ADM_PILHA_D = { ...SOLTO_O, ...ikBaixo(1, 435, 480), concha: 'd' };
// [144 rev 2] na FILA (16/17) a PILHA vai na palma ESQUERDA do administrador (ADM_PILHA_E) e a DIREITA tira a moeda dela, no meio do peito (ADM_TIRA), e a leva até a palma de
//   quem recebe: o trajeto da moeda fica ≥ 8% da largura (regra 135) mesmo de longe
const ADM_PILHA_E = { ...SOLTO_O, ...ikBaixo(-1, 110, 560), concha: 'e' }, ADM_TIRA = { ...SOLTO_O, ...ikBaixo(1, 345, 548) };
const CONCHA_E144 = MOEDA_E;
let MOEDA_EB = { ...SOLTO_O, ...ikBaixo(-1, 110, 560), concha: 'e' };   // 20b: a moeda mais baixa (na cintura) enquanto a direita aponta — as duas mãos altas liam W                                                    // quem RECEBE fica com a moeda na palma ESQUERDA diante do peito (a direita livre)
const ABRE144 = { ...SOLTO_O, ...ikBaixo(-1, 118, 520), ...ikBaixo(1, 482, 520), concha: true };   // "o que é meu": as duas palmas abertas para cima À ALTURA DO PEITO (v 520: nunca o dar de ombros, regra D2)
const FALA_PD = { ...SOLTO_O, ...ikBaixo(1, 480, 548), concha: 'd' };           // a palma de quem fala, perto do corpo
// [144] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _aperto = null, _manda144 = null, _paga144 = null, _moedas144 = [], _parados = null, _turnos = null, _queixa = null, _resp144 = null, _hora144 = null;
let _fila144 = null, _aponta144 = null;   // [144 rev 2] a FILA do 16 (FL) e a palma que APONTA os das cinco no 20 (AL)
let JUNTAS26 = { ...SOLTO_O, ...ikBaixo(-1, 262, 552), ...ikBaixo(1, 338, 552) };   // 26, fileira de trás: as mãos juntas diante do corpo (no vão entre as cabeças da frente)
const A2_MOEDA = { ...SOLTO_O, ...ikBaixo(1, 460, 485), concha: 'd' };   // a2 (pago pela mão ESQUERDA do administrador, à esquerda dele) segura a moeda na palma DIREITA diante do peito
let _ajoelha = null;   // [144] a exceção do AJOELHADO (regra A1 de 108/139): ninguém se ajoelha na 144 — declarada para a regra valer (sem ela o quadro com 'aj' quebrava a AUDIT)
// a moeda k na palma (lado sd) de quem a segura: na FRENTE do cartão, no raio da câmera → mão (o disco pousa na palma, um pouco acima do punho)
// [144 rev 1] a moeda POUSADA sobre a palma em concha (o centro 9,5 cm acima do punho): o disco inteiro à vista, dourado contínuo, só a borda de baixo encostada nos dedos —
//   com 3,5 cm a concha desenhada atravessava o meio do disco (lia hambúrguer/macaron)
const MOEDA_DV = 0.095;
function moedaNaMao(i, k, sd, luzc, ks = [k], dv = MOEDA_DV) { const H = maoW(k, sd), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), P = naFrente(H, ks).addScaledVector(U0, dv);
  ancora(MOEDAS144[i], ...MOEDA_GRIP, P, luzc); segura('moeda', k, sd, H, COR_MOEDA); _moedas144.push({ A: MOEDAS144[i], k, sd }); return MOEDAS144[i]; }
// a ENTREGA da moeda: a mão de quem paga (A, lado sa) leva o disco até a palma de quem recebe (B, lado sb), que já está em concha ~0,3 s antes (regra 97); a moeda
//   anda COM a mão (regra 16) e troca de dono no instante tP; o _dar da AUDIT confere o trajeto (sem salto > 5%/quadro, origem e destino ≥ 8%: regras 47/135)
function paga144(t, A, sa, Bk, sb, M, t0, tP, i, luzc, ini = null) {
  const kE = ease(t, t0, tP - 0.05), kR = ease(t, t0 - 0.3, t0 + 0.15), kV = ease(t, tP + 0.05, tP + 0.4), uA = uvVis(A, M), uB = uvVis(Bk, M);
  const iniA = ini || (sa > 0 ? ADM_PILHA_D : { ...SOLTO_O, ...ikBaixo(sa, 165, 480), concha: 'e' });              // a mão de quem paga começa junto da bolsa, no peito
  const finA = { ...SOLTO_O, ...ikBaixo(sa, uA[0], uA[1]) }, finB = { ...SOLTO_O, ...ikBaixo(sb, uB[0], uB[1] + 18) };
  const armsA = t < tP ? reta(iniA, finA, kE) : reta(finA, iniA, kV);
  const armsB = t < tP + 0.05 ? reta(SOLTO_O, finB, kR) : reta(finB, sb > 0 ? { ...SOLTO_O, ...ikBaixo(1, 460, 485), concha: 'd' } : CONCHA_E144, kV);
  const nA = sa < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'], nB = sb < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'];
  const vB = bracoPos({ ...SOLTO_O, ...armsB }, sb).mao[1];
  return { a: { [nA[0]]: armsA[nA[0]], [nA[1]]: armsA[nA[1]] }, b: { [nB[0]]: armsB[nB[0]], [nB[1]]: armsB[nB[1]], ...(kR > 0.5 && vB < 590 ? { concha: sb < 0 ? 'e' : 'd' } : {}) } }; }
// a altura do disco na tela (fração da altura do quadro): o _dar confere que ele não muda de tamanho > 15% num quadro
const altMoeda = A => () => { const a = ptAdereco(A, 60, 60 - MOEDA_R), b = ptAdereco(A, 60, 60 + MOEDA_R), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z); return Math.abs(qa[1] - qb[1]) / 2; };
// o APERTO DE MÃO: as duas mãos (a direita do dono, a esquerda de a1 na tela) se encontram no meio, à altura do peito, com os cotovelos BAIXOS e dobrados (nunca a barra
//   horizontal: regra 197), e balançam juntas de leve
function aperto144(t, A, sa, Bk, sb, M, k0, k1, k2, k3) { const ki = ease(t, k0, k1), ks = ease(t, k2, k3), sh = t > k1 && t < k2 ? 0.03 * Math.sin((t - k1) * 2 * Math.PI / ((k2 - k1) / 2)) : 0;
  const Mm = M.clone().add(V3(0, sh, 0)), uA = uvVis(A, Mm), uB = uvVis(Bk, Mm);
  const fA = { ...SOLTO_O, ...ikBaixo(sa, uA[0], uA[1]) }, fB = { ...SOLTO_O, ...ikBaixo(sb, uB[0], uB[1]) };
  const aA = ks > 0 ? reta(fA, SOLTO_O, ks) : reta(SOLTO_O, fA, ki), aB = ks > 0 ? reta(fB, SOLTO_O, ks) : reta(SOLTO_O, fB, ki);
  const nA = sa < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'], nB = sb < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'];
  return { a: { [nA[0]]: aA[nA[0]], [nA[1]]: aA[nA[1]] }, b: { [nB[0]]: aB[nB[0]], [nB[1]]: aB[nB[1]] }, junto: ki >= 0.999 && ks <= 0.001, M: Mm }; }
// quem ENTRA pela borda (de 116): inteiro no quadro, com a mão a ≥ 5% da borda (o cartão ± 0,47 m na altura do peito)
const dentroX = (k, x, z) => { const s = (cards[k] ? cards[k].m.scale.x : 1) * 0.5, a = proj(x - s, 1.0, z)[0], b = proj(x + s, 1.0, z)[0]; return Math.min(a, b) > -0.9 && Math.max(a, b) < 0.9; };
// a NOITE da vinha: o céu AZUL-ESCURO (a noite se lê no céu), as pessoas na luz clara e neutra da lua (o rosto não muda de cor no corte: regra 15)
// [144 rev 2] a noite mais FRIA e mais BAIXA (a revisão: a noite não pode ficar mais clara que o meio-dia): o céu mais escuro, a luz de cima e a de chave azuladas e com
//   pouco mais da metade da força (a terra, a copa e o capim caem para o azul-escuro); a luz dos CARTÕES (luz) continua a mesma — o rosto não muda de cor no corte (regra 194)
// [rev 4] a luz do plano 14 (às cinco: campo → pôr do sol a 0,8) como 1º degrau do cair da noite do 15 — o corte 14 → 15 parte da MESMA luz
AMB.cinco144 = Object.fromEntries(Object.entries(AMB.campo).map(([q, v]) => [q, typeof v === 'number' ? lerp(v, AMB.porDoSol[q], 0.8) : mixc(v, AMB.porDoSol[q], 0.8)]));
Object.assign(AMB, { azul144: { top: '#262e78', hor: '#6458b4', hs: '#c4b4e4', hg: '#3a3456', hi: 1.5, kc: '#b4a8e0', ki: 1.1, luz: '#f4f2ee', fog: '#4a4888', nuv: '#6a62b0' } });   // a "hora azul" entre o crepúsculo e a noite (só na passagem do plano 15)
Object.assign(AMB, { noite144: { top: '#16225a', hor: '#3c5596', hs: '#aebde6', hg: '#28304c', hi: 1.45, kc: '#bccaf0', ki: 1.0, luz: '#f4f2ee', fog: '#243056', nuv: '#3a4474' } });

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
  // [144] os adereços e marcas próprios voltam ao estado de base em TODO quadro (regra 198)
  MOEDAS144.forEach(A => A.m.visible = false); _aperto = null; _manda144 = null; _paga144 = null; _moedas144 = []; _parados = null; _turnos = null; _queixa = null; _resp144 = null; _hora144 = null; _fila144 = null; _aponta144 = null; noiteCena144(0);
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
  // ——— [144] ajudantes do quadro (só câmera, adereços e poses já aprovadas: nenhum recurso novo de desenho, regra 191) ———
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');          // fala séria e calma: olhos do serenoN, boca falaN (129/133/137/139)
  const fT = (a, b) => fala(t, a, b, 'falaTriste', 'sad');         // a fala triste (132/137/139): sem raiva
  const fP = (a, b) => fala(t, a, b, 'falaPerplexo', 'perplexo');  // a QUEIXA e a pergunta: as sobrancelhas ERGUIDAS (133 rev 1), a boca falaN — nunca a raiva
  const pulsoAc = (tt, ts, a = 5, d = 0.4) => ts.reduce((s, t0) => s + (tt > t0 && tt < t0 + d ? a * Math.sin(Math.PI * (tt - t0) / d) : 0), 0);   // aceno de cabeça suave
  const maoNoF = (k, sd, Wp) => { const [u, v] = uvVis(k, Wp); return ikFora(sd, u, v); };   // a mão num ponto do mundo com o cotovelo para FORA (de 139)
  const umB = (P, k, sd) => { const A = vai(P, k), n = sd < 0 ? ['armL', 'bendL'] : ['armR', 'bendR']; return { [n[0]]: A[n[0]], [n[1]]: A[n[1]], ...(k > 0.85 && P.concha ? { concha: P.concha } : {}) }; };
  // as horas do dia (regras 15/111/160: cada lugar e hora com a MESMA luz em todos os planos; a passagem do tempo se lê no CÉU, nunca apagando a luz para mascarar)
  const HORA = { madrugada: 'crepusculo', nove: 'manha', meio: 'campo', tres: 'campo', cinco: 'porDoSol', noite: 'noiteL' };
  // [144 · regras 15/160] a luz é de cada LUGAR e HORA, igual em todos os planos daquele lugar e hora. A VINHA (o campo aberto, a terra arada escura e a copa verde) tem a
  //   exposição do campo aberto (EXP_VINHA) em TODAS as horas — o mesmo ajuste nos planos de madrugada, de tarde e de noite: nunca um plano só
  const EXP_VINHA = 1.3;
  const hora = (h, vinha = h === 'noite', kn = 1) => { if (h === 'noite' && kn < 1) { if (kn < 1 / 3) amb('cinco144', 'crepusculo', 3 * kn); else if (kn < 2 / 3) amb('crepusculo', 'azul144', 3 * kn - 1); else amb('azul144', 'noite144', 3 * kn - 2); L = AMB.noite144.luz; } else if (h === 'madrugada') amb('ceuN', 'crepusculo', 0.6); else if (h === 'cinco') amb('campo', 'porDoSol', 0.8); else amb(h === 'noite' ? 'noite144' : HORA[h]); semNevoa();
    if (vinha) { hemi.intensity *= EXP_VINHA; key.intensity *= EXP_VINHA; }
    if (h === 'noite') noiteCena144(kn, true);
    _hora144 = { h, top: skyMat.uniforms.top.value.clone(), hor: skyMat.uniforms.hor.value.clone() }; };   // a marca da HORA (regra HR da auditoria144)
  // o DONO e os que esperam na praça (o par se olha: regra 35)
  const roda = (LL, p = {}, base = {}) => { for (const k of Object.keys(LL)) P_(k, ...LL[k], { e: 'serenoN', ...base, ...(p[k] || {}) }); };
  // andar em LINHA RETA de A a B no intervalo T, a passo constante (o passo desenhado só enquanto anda: ≥ 0,5 m/s, nunca o "passo parado")
  const linA = (T, A, B) => { const k = clamp((t - T[0]) / (T[1] - T[0])); return [lerp(A[0], B[0], k), lerp(A[1], B[1], k), t > T[0] && t < T[1]]; };
  // quem ENTRA pela borda: fora do _foco (e com a fatia permitida, _entra) SÓ enquanto ainda não está inteiro no quadro; inteiro, volta ao _foco e a fatia volta a ser ERRO
  const entra = (k, x, z) => { if (dentroX(k, x, z)) return true; _foco = _foco.filter(q => q !== k); _entra = { ks: [k], ate: t + 1 }; return false; };
  // a pilha de moedas na palma esquerda do administrador (as três moedas sobrepostas, diante do peito) — o mesmo braço de quem segura a moeda (o cotovelo para fora)
  const pilhaAdm = (n = 3, sd = 1) => { const H = maoW('adm', sd), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), R0 = camR(), P = naFrente(H, ['adm']);
    for (let i = 0; i < n; i++) { ancora(MOEDAS144[9 + i], ...MOEDA_GRIP, P.clone().addScaledVector(U0, MOEDA_DV - 0.005 + 0.035 * i).addScaledVector(R0, (i - 1) * 0.03), L); _moedas144.push({ A: MOEDAS144[9 + i], k: 'adm', sd }); }
    segura('moedas', 'adm', sd, H, COR_MOEDA); };
  // a FILA à noite (os que ainda não receberam, fora do quadro à direita, cada um a 1,2 m: nenhum fatiado na borda)
  const fila = (ks, i0 = 0) => ks.forEach((k, i) => P_(k, ...filaPos(i0 + i), { e: 'serenoN', look: -0.4, ...SOLTO_O }));
  const subeDesce = (T) => ease(t, T[0], T[1]) * (1 - ease(t, T[2], T[3]));   // um gesto que sobe na palavra e desce antes do corte
  const E18 = [PAGA[0] + 0.7, PAGA[1] + 0.3];   // 18/22: quem recebeu dá um passo para a direita, para olhar a moeda (longe do administrador: o close não fatia ninguém)

  // [144 rev 2] a NOITE depois do pagamento (20–25, nos planos ABERTOS; nos closes 18/21/22/24 só quem está no foco, como nos closes do dia): todos no lugar de espera, cada um com a SUA moeda na palma (quem está no quadro inteiro, quem não cabe inteiro fora):
  //   o dono em VD, o administrador em AD, a1 em A1F (depois da queixa), a2 em L2, e1 em G1, e2 em G2 — quem o plano já desenhou (ja) não é posto de novo
  const noiteResto = ja => { const tarde = t >= T23B; const P0 = { dono: [VD, { look: 0.45, cabeca: 2, ...SOLTO_O }], adm: [t >= 51.2 ? AD2 : AD, { look: 0.45, ...SOLTO_O }], a1: [A1F, { look: -0.45, ...CONCHA_E144 }, 1, -1],
      a2: [A2F, { look: -0.45, ...A2_MOEDA }, 2, 1], e1: [tarde ? G1B : G1, { e: 'alegre', look: -0.45, ...CONCHA_E144 }, 0, -1], e2: [tarde ? G2B : G2, { e: 'alegre', look: -0.45, ...CONCHA_E144 }, 3, -1] };
    for (const [k, [Pp, po, im, sd]] of Object.entries(P0)) { if (ja.includes(k)) continue; P_(k, ...Pp, { e: 'serenoN', ...po }); if (im !== undefined) moedaNaMao(im, k, sd, L); } };
  // a palma que APONTA um alvo (regra 173): a mão na LINHA do ombro ao alvo NA TELA (o ponto do cartão onde o raio da câmera ao alvo o atravessa), o braço quase esticado
  const apontaPara = (k, sd, Wp) => { const sh = bracoPos(SOLTO_O, sd).sh, [u, v] = uvVis(k, Wp), dx = u - sh[0], dy = v - sh[1], n = Math.hypot(dx, dy) || 1;
    return { ...SOLTO_O, ...ikBaixo(sd, sh[0] + dx / n * 205, sh[1] + dy / n * 205), concha: sd < 0 ? 'e' : 'd' }; };

  if (t < 3.75) {
    // ——— 01 · "o dono da vinha tá de boa com o negócio dele, aí de madrugada ele resolve sair": a VINHA de MADRUGADA (o céu azul-escuro com a barra rosada no horizonte),
    //      câmera FIXA; o DONO, homem comum, na boca de um corredor (as fileiras de videiras com os cachos dos dois lados, sumindo no fundo); olha a vinha e, em "resolve
    //      sair", SAI andando para a direita (≥ 1/3 da largura: regra 38) ———
    _cena = '01 vinha'; _foco = ['dono']; _alt = 0.30; _fora = true;
    hora('madrugada', true);
    { const al = [V01[0] + 0.75, 1.0, V01[1]]; camAt(pos(al, -16, 8.6, 1.2), al, 36); }
    const [x, z, anda] = linA(ANDA01, V01, V01b), kv = ease(t, 2.0, 2.4);
    P_('dono', x, z, { e: 'serenoN', look: lerp(lerp(-0.3, 0.05, ease(t, 0.8, 1.4)), 0.45, kv), cabeca: lerp(-2, 2, kv), ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}) });
    _partida = { dono: proj(x, 1.0, z)[0] };
  } else if (t < 5.6) {
    // ——— 02 · "pra contratar gente e já fecha logo:": a PRAÇA de madrugada, câmera FIXA; os PRIMEIROS (a1 e a2) esperam diante da parede, um de frente para o outro; o
    //      DONO entra pela esquerda andando (o mesmo sentido do 01) e para diante deles; eles se viram para ele ———
    _cena = '02 praca'; _foco = ['dono', 'a1', 'a2']; _alt = 0.25; _fora = true;
    hora('madrugada');
    { const al = [AX + 0.08, 0.95, PZ - 0.2], ky = ease(t, 3.75, 4.6), l = [al[0], lerp(1.75, al[1], ky), al[2]]; camAt(pos(al, 0, 9.0, 0.25), l, 36); }   // a câmera DESCE do céu da madrugada para a praça (o brilho casa com a vinha do 01)
    const [x, z, anda] = linA(ANDA02, [DN02, DNh[1]], DNh), kv = ease(t, 4.7, 5.1);
    P_('dono', x, z, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}) });
    entra('dono', x, z);
    roda(PRACA_A, { a1: { look: lerp(0.4, -0.45, kv), cabeca: lerp(2, -2, kv) }, a2: { look: -0.4, cabeca: -2 } });
    _grupo = { nome: 'os primeiros', ks: ['a1', 'a2'], n: 2, cabecas: true };
  } else if (t < 8.0) {
    // ——— 03 · "'um denário pelo dia, fechado?'": o CLOSE do DENÁRIO na palavra (regra 27: ≥ 10% da altura): a palma ESQUERDA do dono abre diante do peito com o disco
    //      dourado liso (sem letra nem rosto) e ele o mostra a a1 (fora do quadro, à direita); o rosto sereno logo acima; antes do corte a mão fecha sobre a moeda e desce ———
    //      (o close é do OBJETO: o dono passa das bordas de lado — ninguém no _foco; o topo da cabeça fica dentro: regra 109)
    _cena = '03 denario'; _foco = ['dono']; _alt = 0.40; _fora = true;
    hora('madrugada');
    { const al = [DNh[0], 1.3, DNh[1]]; camMove(t, 5.6, 8.0, pos(al, 18, 2.5, 0.3), pos(al, 16, 2.5, 0.3), al, al, 36); }   // o dono INTEIRO na largura (nada fatiado) e a moeda a ≥ 5% da borda (MB), ≥ 10% da altura
    const km = ease(t, MOEDA03[0], MOEDA03[1]) * (1 - ease(t, MOEDA03b[0], MOEDA03b[1]));
    P_('dono', ...DNh, { e: t < 6.13 ? 'serenoN' : fN(6.13, 7.55), look: 0.45, cabeca: 2, ...SOLTO_O, ...(km > 0 ? { armL: sobeMoeda(km).armL, bendL: sobeMoeda(km).bendL } : {}), ...(km > 0.85 ? { concha: 'e' } : {}) });
    if (km > 0.85) { moedaNaMao(0, 'dono', -1, L); _obj = ['o denário', [MOEDAS144[0].m]]; _objMin = 0.10; }
  } else if (t < 10.55) {
    // ——— 04 · "e o pessoal: 'fechado' e vai. ele volta": o DONO e os primeiros; a mão do dono e a de a1 se encontram no meio e se APERTAM em "fechado" (os cotovelos
    //      baixos e dobrados); a1 responde sorrindo e, em "vai", a1 e a2 se viram e saem andando para a direita (para a vinha) ———
    _cena = '04 fechado'; _foco = ['dono', 'a1', 'a2']; _alt = 0.25; _fora = true;
    hora('madrugada');
    const al = [AX + 0.2, 0.95, PZ - 0.2]; camMove(t, 8.0, 10.55, pos(al, -10, 9.2, 0.25), pos(al, -9, 9.0, 0.25), al, al, 36);
    const [x1, z1, anda] = linA(VAI04, P1, [P1[0] + 0.33, P1[1]]), [x2, z2] = linA(VAI04, P2, [P2[0] + 0.33, P2[1]]);
    poe('dono', ...DNh); poe('a1', x1, z1);
    const M = V3((DNh[0] + P1[0]) / 2, (1000 - 560) * 0.002, PZ + 0.02), Ap = aperto144(t, 'dono', 1, 'a1', -1, M, ...APERTO);
    const kv = ease(t, VAI04[0] - 0.15, VAI04[0] + 0.2);
    P_('dono', ...DNh, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...Ap.a, aceno: pulsoAc(t, [9.0], 4) });
    P_('a1', x1, z1, { e: t < 8.94 ? 'serenoN' : fA(8.94, 9.54), look: lerp(-0.45, 0.45, kv), cabeca: lerp(-2, 2, kv), ...SOLTO_O, ...Ap.b, aceno: pulsoAc(t, [9.0], 4), ...(anda ? passo(t, 6.5) : {}) });
    P_('a2', x2, z2, { e: t < 9.2 ? 'serenoN' : 'alegre', look: lerp(-0.45, 0.45, kv), cabeca: lerp(-2, 2, kv), aceno: pulsoAc(t, [9.1], 4), ...SOLTO_O, ...(anda ? passo(t + 0.2, 6.5) : {}) });
    if (Ap.junto) _aperto = { a: 'dono', sa: 1, b: 'a1', sb: -1, M: Ap.M };
    if (t > APERTO[0] && t < APERTO[3]) _toques.push(['dono', 'a1']);
    _grupo = { nome: 'os primeiros', ks: ['a1', 'a2'], n: 2, cabecas: true };
  } else if (t < 11.5) {
    // ——— 05 · "lá pras nove,": a PRAÇA às NOVE (o céu azul da manhã), câmera FIXA; os das NOVE (b1 e b2) PARADOS diante da parede, o rosto baixo; o DONO volta, entrando
    //      pela esquerda ———
    _cena = '05 volta'; _foco = ['dono', 'b1', 'b2']; _alt = 0.25; _fora = true;
    hora('nove');
    { const al = [AX - 0.06, 0.95, PZ - 0.2]; camAt(pos(al, 0, 9.8, 0.25), al, 36); }
    const [x, z, anda] = linA(ANDA05, [DN05, DN[1]], DN);
    P_('dono', x, z, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}) });
    entra('dono', x, z);
    roda(PRACA_B, { b1: { look: 0.35, cabeca: 4, queixo: 0.25 }, b2: { look: -0.25, queixo: 0.2 } });   // (b1 PARADO, o rosto para longe e baixo: o Q1 do 06 começa aqui igual)
    _grupo = { nome: 'os das nove', ks: ['b1', 'b2'], n: 2, cabecas: true };
  } else if (t < 13.05) {
    // ——— 06 · "vê mais gente parada na praça": os das NOVE de perto, pela direita: PARADOS, sem trabalho (os braços caídos, o rosto baixo); levantam o rosto para o dono ———
    _cena = '06 parados'; _foco = ['b1', 'b2']; _alt = 0.30; _fora = true;
    hora('nove');
    { const al = [AX + 0.66, 1.1, PZ - 0.2]; camMove(t, 11.5, 13.05, pos(al, 10, 6.8, 0.1), pos(al, 8, 6.6, 0.1), al, al, 36); }
    const kl = ease(t, 12.35, 12.75);
    roda(PRACA_B, { b1: { look: lerp(0.35, -0.45, kl), cabeca: lerp(4, -2, kl), queixo: 0.25 * (1 - kl) }, b2: { look: lerp(-0.25, -0.45, kl), queixo: 0.2 * (1 - kl) } });
    _parados = { ks: ['b1', 'b2'] };
    if (t < 12.35) _quieto = { k: 'b1', longe: 1 };   // (Q1 de 137: b1 PARADO, sem trabalho — não fala, as mãos soltas, o rosto para longe e baixo — até levantar o rosto para o dono)
    _grupo = { nome: 'os das nove', ks: ['b1', 'b2'], n: 2, cabecas: true };
  } else if (t < 16.55) {
    // ——— 07 · "e manda: 'vai pra minha vinha também, depois eu pago o que for justo'": o DONO e os das nove; a palma DIREITA APONTA a vinha, LONGE, à direita (regra 173),
    //      e depois se abre PARA CIMA para eles em "pago o que for justo" (regra 58); eles escutam e acenam ———
    _cena = '07 manda'; _foco = ['dono', 'b1', 'b2']; _alt = 0.25; _fora = true;
    hora('nove');
    { const al = [AX - 0.06, 1.0, PZ - 0.2]; camMove(t, 13.05, 16.55, pos(al, -6, 9.8, 0.25), pos(al, -4, 9.6, 0.25), al, al, 36); }
    const kl = ease(t, MANDA07[0], MANDA07[1]), kp = ease(t, MANDA07[2], MANDA07[3]);
    const AR = kp > 0 ? reta(LONGE_D144, VOCE_D, kp) : vai(LONGE_D144, kl);
    P_('dono', ...DN, { e: t < 13.81 ? 'serenoN' : fN(13.81, 16.35), look: 0.45, cabeca: 2, ...SOLTO_O, armR: AR.armR, bendR: AR.bendR, ...((kl > 0.85 || kp > 0) ? { concha: 'd' } : {}) });
    roda(PRACA_B, { b1: { look: -0.45, cabeca: -2, aceno: pulsoAc(t, [16.0], 5) }, b2: { look: -0.45, aceno: pulsoAc(t, [16.1], 5) } });
    if (kl > 0.85 && kp < 0.15) _manda144 = { k: 'dono', sd: 1 };
    _grupo = { nome: 'os das nove', ks: ['b1', 'b2'], n: 2, cabecas: true };
  } else if (t < 18.55) {
    // ——— 08 · "e eles vão sem nem discutir muito.": câmera FIXA; os das NOVE ANDAM para a direita (para a vinha), ≥ 1/3 da largura (regra 38); o dono ficou à esquerda,
    //      fora do quadro ———
    _cena = '08 vao'; _foco = ['b1', 'b2']; _alt = 0.25; _fora = true;
    hora('nove');
    { const al = [AX + 1.22, 0.95, PZ - 0.2]; camAt(pos(al, 0, 9.6, 0.25), al, 36); }
    const [x1, z1, anda] = linA(VAO08, P1, [P1[0] + VAO_D, P1[1]]), [x2, z2] = linA(VAO08, P2, [P2[0] + VAO_D, P2[1]]);
    P_('b1', x1, z1, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}) });
    P_('b2', x2, z2, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...(anda ? passo(t + 0.1, 6.5) : {}) });
    _partida = { b1: proj(x1, 1.0, z1)[0] };
    _grupo = { nome: 'os das nove', ks: ['b1', 'b2'], n: 2, cabecas: true };
  } else if (t < 20.75) {
    // ——— 09 · "ao meio-dia e às três ele repete a mesma coisa,": a PRAÇA ao MEIO-DIA (o céu azul mais forte); o dono e c1; ele REPETE o gesto (a palma para a vinha) ———
    _cena = '09 repete'; _foco = ['dono', 'c1']; _alt = 0.30; _fora = true;
    hora('meio');
    { const al = [AX - 0.33, 1.75, PZ - 0.05]; camMove(t, 18.55, 20.75, pos(al, 8, 5.7, -0.45), pos(al, 6, 5.55, -0.45), al, al, 36); }   // câmera à altura do peito: a linha do muro passa ACIMA das cabeças (regra 109)
    const kl = subeDesce(MANDA09);
    P_('dono', ...DNh, { e: t < 19.9 ? 'serenoN' : fN(19.9, 20.7), look: 0.45, cabeca: 2, ...SOLTO_O, ...umB(LONGE_D144, kl, 1) });
    P_('c1', ...PRACA_C.c1, { e: 'serenoN', look: -0.45, cabeca: -2, aceno: pulsoAc(t, [20.3], 5), ...SOLTO_O });
    if (kl > 0.85) _manda144 = { k: 'dono', sd: 1 };
  } else if (t < 24.8) {
    // ——— 10 · "tipo assim, só catando quem tá sobrando e colocando pra trabalhar.": a VINHA às TRÊS (a luz mais quente da tarde), câmera FIXA; o DONO entra pela esquerda
    //      trazendo c2 pela frente das fileiras; c2 entra num corredor, ao lado de um pé; em "colocando" o dono mostra o pé com a palma e, em "trabalhar", c2 põe a mão no
    //      CACHO (à altura do peito) ———
    _cena = '10 trabalhar'; _foco = ['dono', 'c2']; _alt = 0.25; _fora = true;
    hora('tres', true);   // (as três: a luz ainda de DIA na vinha)
    { const al = [VX - 1.5, 1.0, 3.3]; camAt(pos(al, -6, 8.8, 0.3), al, 36); }   // câmera FIXA na vinha (o brilho já casa com o meio-dia do 09: 137 → 132)
    const [xd, zd, andaD] = linA(ANDA10, ...TARDE_DN);
    const kc = clamp((t - ANDA10[0]) / (ANDA10[1] - ANDA10[0])), meio = [TARDE_C2[1][0], TARDE_C2[0][1]];   // c2 anda pela frente da fileira e entra no corredor (sem atravessar as copas)
    const [xc, zc] = kc < 0.72 ? [lerp(TARDE_C2[0][0], meio[0], kc / 0.72), meio[1]] : [meio[0], lerp(meio[1], TARDE_C2[1][1], (kc - 0.72) / 0.28)], andaC = t > ANDA10[0] && t < ANDA10[1];
    const kp = subeDesce(POE10), kh = ease(t, ...COLHE10);
    P_('dono', xd, zd, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...(andaD ? passo(t, 6.5) : {}), ...umB(VOCE_D, kp, 1) });
    poe('c2', xc, zc); const C = cachoPerto(xc + 0.57, zc).clone().add(V3(0, 0.02, 0));
    P_('c2', xc, zc, { e: 'serenoN', look: kc < 0.72 ? 0.4 : lerp(0.1, 0.45, kh), ...SOLTO_O, ...(andaC ? passo(t + 0.15, 6.5) : {}), ...umB({ ...SOLTO_O, ...ikBaixo(1, ...uvVis('c2', C)) }, kh, 1) });
    entra('dono', xd, zd); entra('c2', xc, zc);
    _partida = { dono: proj(xd, 1.0, zd)[0] };
  } else if (t < 28.45) {
    // ——— 11 · "aí quase cinco da tarde ele encontra uns que ainda tão lá e solta:": a PRAÇA às CINCO (o céu do fim da tarde, laranja no horizonte), câmera FIXA; os
    //      ÚLTIMOS (e1 e e2), cansados de esperar (o rosto baixo, tristes); o DONO entra pela esquerda e os ENCONTRA; eles erguem o rosto ———
    _cena = '11 cinco'; _foco = ['dono', 'e1', 'e2']; _alt = 0.25; _fora = true;
    hora('cinco');
    { const al = [AX - 0.06, 0.95, PZ - 0.2]; camAt(pos(al, 4, 9.8, 0.25), al, 36); }
    const [x, z, anda] = linA(ANDA11, [DN11, DN[1]], DN), kl = ease(t, 26.6, 27.0);
    P_('dono', x, z, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}) });
    entra('dono', x, z);
    roda(PRACA_E, { e1: { e: 'sad', look: lerp(0.3, -0.45, kl), cabeca: lerp(2, -2, kl), queixo: 0.25 * (1 - kl) }, e2: { e: 'sad', look: lerp(-0.3, -0.45, kl), queixo: 0.3 * (1 - kl) } });
    _grupo = { nome: 'os últimos', ks: ['e1', 'e2'], n: 2, cabecas: true };
    _sol = { ks: ['e1'] };   // (S1 de 137: o céu das cinco acima da cabeça MEDIDO no pixel: quente e com cor)
  } else if (t < 30.45) {
    // ——— 12 · "'como assim vocês tão aqui o dia todo?'": o DONO de perto, a pergunta com as sobrancelhas erguidas (nunca raiva) e a palma DIREITA para cima, para eles ———
    _cena = '12 voces'; _foco = ['dono']; _alt = 0.40; _fora = true;
    hora('cinco');
    { const al = [DN[0] - 0.02, 1.15, DN[1]]; camMove(t, 28.45, 30.45, pos(al, -10, 3.9, 0.05), pos(al, -8, 3.8, 0.05), al, al, 36); }
    const kv = ease(t, ...VOCES12);
    P_('dono', ...DN, { e: t < 28.58 ? 'serenoN' : fP(28.58, 30.33), look: 0.45, cabeca: 2, ...SOLTO_O, ...umB(VOCE_D, kv, 1) });
  } else if (t < 32.45) {
    // ——— 13 · "e eles: 'ninguém contratou'": os ÚLTIMOS de perto, pela direita; e1 responde, triste, com a palma aberta para cima à altura do peito; e2 concorda ———
    _cena = '13 ninguem'; _foco = ['e1', 'e2']; _alt = 0.30; _fora = true;
    hora('cinco');
    { const al = [AX + 0.66, 1.1, PZ - 0.2]; camMove(t, 30.45, 32.45, pos(al, -10, 6.8, 0.1), pos(al, -8, 6.6, 0.1), al, al, 36); }
    const kp = subeDesce(NINGUEM13);
    roda(PRACA_E, { e1: { e: t < 31.56 ? 'sad' : fT(31.56, 32.21), look: -0.45, cabeca: -2, ...umB(FALA_PD, kp, 1) }, e2: { e: 'sad', look: -0.45, aceno: pulsoAc(t, [32.0], 4) } });
    _grupo = { nome: 'os últimos', ks: ['e1', 'e2'], n: 2, cabecas: true };
  } else if (t < 35.1) {
    // ——— 14 · "e ele: 'então vai pra vinha também'.": o DONO e os últimos; a palma DIREITA aponta a vinha, LONGE (regra 173); o rosto deles se ABRE (sorriso, de olhos abertos) ———
    _cena = '14 vinha tambem'; _foco = ['dono', 'e1', 'e2']; _alt = 0.25; _fora = true;
    hora('cinco');
    { const al = [AX - 0.06, 1.0, PZ - 0.2], ky = ease(t, 34.6, 35.1), l = [al[0], lerp(al[1], 2.15, ky), al[2]]; camMove(t, 32.45, 35.1, pos(al, -6, 9.8, 0.25), pos(al, -4, 9.6, 0.25), l, l, 36); }   // no fim a câmera SOBE para o céu do fim da tarde (a hora passa no céu: corta para a noite)
    const kl = subeDesce(MANDA14), ks = ease(t, ...ALEGRA14);
    P_('dono', ...DN, { e: t < 33.56 ? 'serenoN' : fN(33.56, 34.95), look: 0.45, cabeca: 2, ...SOLTO_O, ...umB(LONGE_D144, kl, 1) });
    const ef = () => ks < 0.5 ? (ks > 0.01 ? 'serenoN' : 'sad') : 'alegre';
    roda(PRACA_E, { e1: { e: ef(), look: -0.45, cabeca: -2 }, e2: { e: ef(), look: -0.45 } });
    if (kl > 0.85) _manda144 = { k: 'dono', sd: 1 };
    _grupo = { nome: 'os últimos', ks: ['e1', 'e2'], n: 2, cabecas: true };
    _sol = { ks: ['dono'] };
  } else if (t < 37.5) {
    // ——— 15 · "de noite ele vira pro administrador e fala": a VINHA de NOITE (o céu azul-noite, a luz fria e baixa); a câmera DESCE do céu (onde o 14 terminou: o brilho
    //      passa em rampa, regra 15) para o DONO e o ADMINISTRADOR (a pilha de moedas na palma); o dono VIRA o rosto para ele em "vira" e fala, sério e calmo. Os
    //      trabalhadores ainda não chegaram da vinha (a fila se forma no 16) ———
    _cena = '15 noite'; _foco = ['dono', 'adm']; _alt = 0.30; _fora = true;
    hora('noite', true, lerp(NOITE15[0], 1, clamp((t - NOITE15[1]) / (NOITE15[2] - NOITE15[1]))));   // a noite CAI no começo do plano (o pôr do sol do plano 14 escurece até a noite, sem salto de brilho)
    { const al = [(VD[0] + AD[0]) / 2, 1.1, (VD[1] + AD[1]) / 2], km = clamp((t - 35.1) / 2.4), l = al;
      camAt(pos(al, lerp(-28, -27, km), lerp(CAM15D[0], CAM15D[1], km), 0.15), [al[0] + CAM15D[2], al[1], al[2]], 36); }
    const kv = ease(t, ...VIRA15);
    P_('dono', ...VD, { e: t < 37.15 ? 'serenoN' : fN(37.15, 37.5), look: lerp(-0.2, 0.45, kv), cabeca: lerp(-2, 2, kv), ...SOLTO_O });
    P_('adm', ...AD, { e: 'serenoN', look: lerp(0.1, -0.45, ease(t, 36.3, 36.7)), ...SOLTO_O, armL: ADM_PILHA_E.armL, bendL: ADM_PILHA_E.bendL, concha: 'e' });
    pilhaAdm(3, -1);
  } else if (t < 38.55) {
    // ——— 16 · "pra pagar todo mundo": a FILA inteira vista de longe e do alto (o plano que SITUA: regra 7 — o pagamento acontece no 16b): o administrador com a pilha de
    //      moedas na palma e a fila em DIAGONAL atrás do lugar de pagar, cada um atrás do outro (e1, e2, a2, a1: começando pelos últimos); o dono, à parte, inteiro fora ———
    _cena = '16 fila'; _foco = ['adm', ...FILA]; _alt = 0.18; _fora = true;
    hora('noite');
    { const al = [VX + 1.08, 1.25, 5.58]; camMove(t, 37.5, 38.55, pos(al, 2.97, 15.75, 0.77), pos(al, 2.6, 15.7, 0.77), al, al, 30); }   // [rev 4] de longe e à altura dos olhos: a fila inteira e a faixa de céu da noite
    P_('dono', ...VD, { e: t < 37.61 ? 'serenoN' : fN(37.61, 38.5), look: 0.45, cabeca: 2, ...SOLTO_O });
    P_('adm', ...AD, { e: 'serenoN', look: 0.45, ...SOLTO_O, armL: ADM_PILHA_E.armL, bendL: ADM_PILHA_E.bendL, concha: 'e' });
    pilhaAdm(3, -1);
    FILA.forEach((k, i) => P_(k, ...filaPos(i), { e: 'serenoN', look: -0.45, cabeca: -2, ...SOLTO_O }));
    _fila144 = { ks: [...FILA] };
    _grupo = { nome: 'todo mundo (a fila)', ks: [...FILA], n: 4, cabecas: true };
  } else if (t < 40.0) {
    // ——— 16b · "começando pelos últimos,": o ADMINISTRADOR paga e1 — o primeiro da fila, um dos ÚLTIMOS — NA MÃO em "últimos": a direita tira a moeda da pilha (na palma
    //      esquerda) e a leva até a palma dele; e2, o seguinte, espera logo atrás ———
    _cena = '16b paga'; _foco = ['adm', 'e1', 'e2']; _alt = 0.25; _fora = true;
    hora('noite');
    { const al = [VX + CAM16B[0], CAM16B[1], CAM16B[2]]; camMove(t, 38.55, 40.0, pos(al, CAM16B[3], CAM16B[4], CAM16B[5]), pos(al, CAM16B[3] + 0.5, CAM16B[4] - 0.05, CAM16B[5]), al, al, 36); }
    P_('dono', ...VD, { e: fN(38.55, 39.91), look: 0.45, cabeca: 2, ...SOLTO_O });
    poe('adm', ...AD); poe('e1', ...filaPos(0));
    const M = V3((AD[0] + PAGA[0]) / 2, (1000 - 505) * 0.002, PAGA[1]), E = paga144(t, 'adm', 1, 'e1', -1, M, ...PAGA16, 0, L, SOLTO_O);
    P_('adm', ...AD, { e: 'serenoN', look: 0.45, ...SOLTO_O, armL: ADM_PILHA_E.armL, bendL: ADM_PILHA_E.bendL, concha: 'e', ...E.a, segura: t < PAGA16[1] });
    P_('e1', ...filaPos(0), { e: t < PAGA16[1] + 0.15 ? 'serenoN' : 'alegre', look: -0.45, cabeca: -2, ...SOLTO_O, ...E.b, segura: t >= PAGA16[1] });
    FILA.slice(1).forEach((k, i) => P_(k, ...filaPos(i === 0 ? 1 : i + FILA_FOLGA), { e: 'serenoN', look: -0.45, cabeca: -2, ...SOLTO_O }));   // [rev 4] a2 e a1 esperam mais atrás (fora do quadro do 16b)
    pilhaAdm(3, -1);
    if (t >= PAGA16[0]) { const dono = t < PAGA16[1] ? 'adm' : 'e1', sd = t < PAGA16[1] ? 1 : -1, A = moedaNaMao(0, dono, sd, L, ['adm', 'e1']);
      if (t < PAGA16[1] + 0.3) _dar = { nome: 'moeda', obj: A.m, destino: naFrente(maoW('e1', -1), ['adm', 'e1']).addScaledVector(V3(0, 1, 0).applyQuaternion(cam.quaternion), MOEDA_DV), palavra: PAGA16[1], desde: PAGA16[0] + 0.05, dono, recebe: 'e1', alt: altMoeda(A) }; }
    _paga144 = { de: 'adm', para: 'e1', sa: 1, sb: -1, tP: PAGA16[1] };
    _grupo = { nome: 'os últimos', ks: ['e1', 'e2'], n: 2, cabecas: true };
  } else if (t < 41.7) {
    // ——— 17 · "e do nada os das cinco recebem": e1 já pago deu um passo à frente e segura a SUA moeda na palma; o administrador paga e2 NA MÃO em "recebem" (a mesma moeda
    //      de todos); a fila andou (a2 e a1 atrás, fora do quadro) ———
    _cena = '17 recebem'; _foco = ['adm', 'e1', 'e2']; _alt = 0.30; _fora = true;   // [rev 2] três no quadro (e1 citado em "os das cinco"): 0,40 não cabe com três (medido: 0,33 no melhor)
    hora('noite');
    { const al = [VX - 0.42, 1.21, 6.41]; camMove(t, 40.0, 41.7, pos(al, 0.52, 7.36, 0.18), pos(al, 0.1, 7.4, 0.18), al, al, 36); }   // [rev 4] à altura dos olhos: a faixa de céu da noite no alto
    P_('dono', ...VD, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O });
    poe('adm', ...AD); poe('e2', ...PAGA);
    const M = V3((AD[0] + PAGA[0]) / 2, (1000 - 505) * 0.002, PAGA[1]), E = paga144(t, 'adm', 1, 'e2', -1, M, ...PAGA17, 3, L, SOLTO_O);
    P_('adm', ...AD, { e: 'serenoN', look: 0.45, ...SOLTO_O, armL: ADM_PILHA_E.armL, bendL: ADM_PILHA_E.bendL, concha: 'e', ...E.a, segura: t < PAGA17[1] });
    P_('e2', ...PAGA, { e: t < PAGA17[1] + 0.15 ? 'serenoN' : 'alegre', look: -0.45, cabeca: -2, ...SOLTO_O, ...E.b, segura: t >= PAGA17[1] });
    P_('e1', ...E1P, { e: 'alegre', look: lerp(-0.1, -0.45, ease(t, 40.6, 41.0)), queixo: 0.1, ...CONCHA_E144 }); moedaNaMao(0, 'e1', -1, L);
    if (!SO17) { P_('a2', ...filaPos(1 + FILA_FOLGA), { e: 'serenoN', look: -0.45, ...SOLTO_O }); P_('a1', ...filaPos(2 + FILA_FOLGA), { e: 'serenoN', look: -0.45, ...SOLTO_O }); }
    pilhaAdm(2, -1);
    if (t >= PAGA17[0]) { const dono = t < PAGA17[1] ? 'adm' : 'e2', sd = t < PAGA17[1] ? 1 : -1, A = moedaNaMao(3, dono, sd, L, ['adm', 'e2']);
      if (t < PAGA17[1] + 0.3) _dar = { nome: 'moeda', obj: A.m, destino: naFrente(maoW('e2', -1), ['adm', 'e2']).addScaledVector(V3(0, 1, 0).applyQuaternion(cam.quaternion), MOEDA_DV), palavra: PAGA17[1], desde: PAGA17[0] + 0.05, dono, recebe: 'e2', alt: altMoeda(A) }; }
    _paga144 = { de: 'adm', para: 'e2', sa: 1, sb: -1, tP: PAGA17[1] };
    _grupo = { nome: 'os das cinco', ks: ['e1', 'e2'], n: 2, cabecas: true };
  } else if (t < 43.05) {
    // ——— 18 · "um denário inteiro.": o CLOSE do DENÁRIO na palma de e1 (≥ 10% da altura: regra 27), diante do peito, ISOLADO (ninguém a menos de 0,9 m dele); ele olha a
    //      moeda e sorri, surpreso de alegria ———
    _cena = '18 inteiro'; _foco = ['e1']; _alt = 0.40; _fora = true;
    hora('noite');
    { const al = [E1P[0], 1.3, E1P[1]]; camMove(t, 41.7, 43.05, pos(al, 14, 2.5, 0.3), pos(al, 12, 2.5, 0.3), al, al, 36); }
    P_('e1', ...E1P, { e: 'alegre', look: lerp(-0.1, -0.3, ease(t, 42.4, 42.8)), queixo: 0.12, ...CONCHA_E144 });
    moedaNaMao(0, 'e1', -1, L); _obj = ['o denário', [MOEDAS144[0].m]]; _objMin = 0.10;
  } else if (t < 44.5) {
    // ——— 19 · "os primeiros ficam tipo:": os PRIMEIROS recebem AO MESMO TEMPO, um de cada lado: o administrador paga com as DUAS mãos (a esquerda na palma de a2, a direita
    //      na de a1) — a MESMA moeda de todos; as sobrancelhas de a1 sobem: esperava mais ———
    _cena = '19 primeiros'; _foco = ['adm', 'a1', 'a2']; _alt = 0.30; _fora = true;   // [rev 2] três no quadro (os dois pagos ao mesmo tempo): 0,40 não cabe com três (medido: 0,33)
    hora('noite');
    { const al = [VX - 0.47, 1.15, 6.32]; camMove(t, 43.05, 44.5, pos(al, -11.18, 7.45, 0.47), pos(al, -11.4, 7.48, 0.47), al, al, 36); }
    poe('adm', ...AD); poe('a1', ...PAGA); poe('a2', ...L2);
    const M1 = V3((AD[0] + PAGA[0]) / 2, (1000 - 555) * 0.002, PAGA[1]), M2 = V3((AD[0] + L2[0]) / 2, (1000 - 555) * 0.002, L2[1]);
    const E1 = paga144(t, 'adm', 1, 'a1', -1, M1, ...PAGA19, 1, L, SOLTO_O), E2 = paga144(t, 'adm', -1, 'a2', 1, M2, ...PAGA19, 2, L, SOLTO_O);
    P_('adm', ...AD, { e: 'serenoN', look: lerp(-0.2, 0.2, ease(t, 43.9, 44.3)), ...SOLTO_O, ...E1.a, ...E2.a, segura: t < PAGA19[1] });
    P_('a1', ...PAGA, { e: t < PAGA19[1] + 0.15 ? 'serenoN' : 'perplexo', look: -0.45, cabeca: -2, ...SOLTO_O, ...E1.b, segura: t >= PAGA19[1] });
    P_('a2', ...L2, { e: t < PAGA19[1] + 0.25 ? 'serenoN' : 'perplexo', look: 0.45, cabeca: 2, ...SOLTO_O, ...E2.b, segura: t >= PAGA19[1] });
    P_('e1', ...G1, { e: 'alegre', look: -0.3, ...CONCHA_E144 }); moedaNaMao(0, 'e1', -1, L);
    P_('e2', ...G2, { e: 'alegre', look: -0.3, ...CONCHA_E144 }); moedaNaMao(3, 'e2', -1, L);
    P_('dono', ...VD, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O });
    if (t >= PAGA19[0]) { const dono = t < PAGA19[1] ? 'adm' : 'a1', sd = t < PAGA19[1] ? 1 : -1, A = moedaNaMao(1, dono, sd, L, ['adm', 'a1']);
      moedaNaMao(2, t < PAGA19[1] ? 'adm' : 'a2', t < PAGA19[1] ? -1 : 1, L, ['adm', 'a2']);
      if (t < PAGA19[1] + 0.3) _dar = { nome: 'moeda', obj: A.m, destino: naFrente(maoW('a1', -1), ['adm', 'a1']).addScaledVector(V3(0, 1, 0).applyQuaternion(cam.quaternion), MOEDA_DV), palavra: PAGA19[1], desde: PAGA19[0] + 0.05, dono, recebe: 'a1', alt: altMoeda(A) }; }
    _paga144 = [{ de: 'adm', para: 'a1', sa: 1, sb: -1, tP: PAGA19[1] }, { de: 'adm', para: 'a2', sa: -1, sb: 1, tP: PAGA19[1] }];
    _grupo = { nome: 'os primeiros', ks: ['a1', 'a2'], n: 2, cabecas: true };
  } else if (t < 46.95) {
    // ——— 20 · "'pera, a gente aguentou o dia e o calor,": a QUEIXA. a1 dá dois passos à frente, VIRADO para o administrador, e ESTENDE para ele a palma com a moeda (o
    //      "só isto?"), o rosto AFLITO (as sobrancelhas de dentro erguidas, a boca falaN: queixa, nunca raiva); recolhe a moeda ao peito antes do corte ———
    _cena = '20 queixa'; _foco = ['a1', 'adm']; _alt = 0.25; _fora = true;
    hora('noite');
    { const al = [VX + CAM20[0], CAM20[1], CAM20[2]]; camMove(t, 44.5, 46.95, pos(al, CAM20[3], CAM20[4], CAM20[5]), pos(al, CAM20[3] + 0.4, CAM20[4] - 0.04, CAM20[5]), al, al, 36); }
    const [x, z, anda] = linA(PASSO20, PAGA, A1F), kE = subeDesce(ESTENDE20);
    P_('adm', ...AD, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O });
    P_('e1', ...G1, { e: 'alegre', look: -0.45, cabeca: -2, ...CONCHA_E144 }); moedaNaMao(0, 'e1', -1, L);
    P_('e2', ...G2, { e: 'alegre', look: -0.45, cabeca: -2, ...CONCHA_E144 }); moedaNaMao(3, 'e2', -1, L);
    P_('a2', ...L2, { e: 'perplexo', look: 0.45, cabeca: 2, aceno: pulsoAc(t, [46.4], 4), ...A2_MOEDA }); moedaNaMao(2, 'a2', 1, L);
    P_('dono', ...VD, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O });
    poe('a1', x, z);
    const ESTENDE = { ...SOLTO_O, ...ikBaixo(-1, 48, 525), concha: 'e' };   // a palma com a moeda ESTENDIDA para o administrador (à esquerda), à altura do peito
    const armsL = reta(t < ESTENDE20[1] ? MOEDA_E : MOEDA_EB, ESTENDE, kE);   // depois da queixa a moeda desce à cintura (o 20b aponta com a direita: as duas altas liam W)
    P_('a1', x, z, { e: t < 44.6 ? 'perplexo' : fala(t, 44.6, 46.92, 'falaAngustia', 'angustia'), look: -0.45, cabeca: -3, ...SOLTO_O, armL: armsL.armL, bendL: armsL.bendL, concha: 'e', ...(anda ? passo(t, 6.5) : {}) });
    moedaNaMao(1, 'a1', -1, L);
    _queixa = { k: 'a1', sd: -1, a: ESTENDE20[1], b: ESTENDE20[2], para: 'adm' };
  } else if (t < 48.35) {
    // ——— 20b · "e eles só uma hora',": a1, ainda aflito, aponta com a palma direita os das CINCO — e1 e e2, no mesmo quadro, com a moeda deles na mão (a mão na linha do
    //      ombro ao alvo, quase na horizontal: regra 173); desce antes do corte ———
    _cena = '20b eles'; _foco = ['a1', 'e1', 'e2']; _alt = 0.25; _fora = true;
    hora('noite');
    { const al = [VX + CAM20B[0], CAM20B[1], CAM20B[2]]; camMove(t, 46.95, 48.35, pos(al, CAM20B[3], CAM20B[4], CAM20B[5]), pos(al, CAM20B[3] - 0.5, CAM20B[4] + 0.06, CAM20B[5]), al, al, 36); }
    const kP = subeDesce(ELES20);
    P_('adm', ...AD, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O });
    P_('e1', ...G1, { e: 'alegre', look: -0.45, cabeca: -2, ...CONCHA_E144 }); moedaNaMao(0, 'e1', -1, L);
    P_('e2', ...G2, { e: 'alegre', look: -0.45, cabeca: -2, ...CONCHA_E144 }); moedaNaMao(3, 'e2', -1, L);
    P_('a2', ...L2, { e: 'perplexo', look: 0.45, cabeca: 2, ...A2_MOEDA }); moedaNaMao(2, 'a2', 1, L);
    P_('dono', ...VD, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O });
    poe('a1', ...A1F);
    let AP = SOLTO_O; if (kP > 0) { const F = rostoCartao('e1').add(rostoCartao('e2')).multiplyScalar(0.5); AP = apontaPara('a1', 1, F); }
    const armsR = reta(SOLTO_O, AP, kP);
    P_('a1', ...A1F, { e: fala(t, 46.95, 48.05, 'falaAngustia', 'angustia'), look: kP > 0.3 ? 0.45 : -0.2, cabeca: kP > 0.3 ? 2 : -2, ...MOEDA_EB, armR: armsR.armR, bendR: armsR.bendR, concha: kP > 0.85 ? true : 'e' });
    moedaNaMao(1, 'a1', -1, L);
    if (kP > 0.97) _aponta144 = { k: 'a1', sd: 1, alvos: ['e1', 'e2'] };
    _grupo = { nome: 'eles (os das cinco)', ks: ['e1', 'e2'], n: 2, cabecas: true };
  } else if (t < 49.95) {
    // ——— 21 · "e o dono corta: 'não foi um…": o DONO de perto, CALMO e FIRME (os olhos abertos, a boca séria, nada de sorriso): a palma DIREITA para cima, para a1 ———
    _cena = '21 corta'; _foco = ['dono']; _alt = 0.40; _fora = true;
    hora('noite');
    { const al = [VD[0] + 0.02, 1.2, VD[1]]; camMove(t, 48.35, 49.95, pos(al, 18, 3.9, 0.05), pos(al, 16, 3.8, 0.05), al, al, 36); }
    const kc = ease(t, ...CORTA21);
    P_('dono', ...VD, { e: t < 48.68 ? 'serenoN' : fN(48.68, 49.95), look: 0.45, cabeca: 2, ...SOLTO_O, ...umB(VOCE_D, kc, 1) });
    _resp144 = { k: 'dono' };
  } else if (t < 51.2) {
    // ——— 22 · "…denário que a gente combinou?'": o CLOSE da MOEDA na palma de a1 (≥ 10% da altura: regra 27); ele olha a moeda (o trato era esse) ———
    _cena = '22 combinou'; _foco = ['a1']; _alt = 0.40; _fora = true;
    hora('noite');
    { const al = [A1F[0], 1.3, A1F[1]]; camMove(t, 49.95, 51.2, pos(al, -14, 2.5, 0.3), pos(al, -12, 2.5, 0.3), al, al, 36); }
    P_('a1', ...A1F, { e: 'perplexo', look: lerp(-0.1, -0.25, ease(t, 50.5, 50.9)), queixo: lerp(0.05, 0.2, ease(t, 50.5, 50.9)), ...CONCHA_E144 });
    moedaNaMao(1, 'a1', -1, L); _obj = ['o denário', [MOEDAS144[1].m]]; _objMin = 0.10;
  } else if (t < T23B) {
    // ——— 23 · "pega o teu e vai;": o DONO e a1; a palma direita do dono ESTENDIDA para a1 ("pega o teu"), calma; a voz calma ———
    _cena = '23 o teu'; _foco = ['dono', 'a1']; _alt = 0.25; _fora = true;
    hora('noite');
    { const al = [VX + CAM23[0], CAM23[1], CAM23[2]]; camMove(t, 51.2, T23B, pos(al, CAM23[3], CAM23[4], CAM23[5]), pos(al, CAM23[3] + 0.4, CAM23[4] - 0.03, CAM23[5]), al, al, 36); }
    const kt = ease(t, ...PEGA23), kd = ease(t, 51.95, 52.2);
    const AR = reta(SOLTO_O, VOCE_D, kt * (1 - kd));
    P_('dono', ...VD, { e: t < 51.32 ? 'serenoN' : fN(51.32, 52.15), look: 0.45, cabeca: 2, ...SOLTO_O, armR: AR.armR, bendR: AR.bendR, ...(kt > 0.85 && kd < 0.15 ? { concha: 'd' } : {}) });
    P_('a1', ...A1G, { e: 'perplexo', look: -0.45, cabeca: -2, ...CONCHA_E144 });   // [rev 4] a1 veio até o dono (o par cabe no quadro à altura dos olhos)
    moedaNaMao(1, 'a1', -1, L);
    noiteResto(['dono', 'a1', 'a2']);
    if (kt > 0.97 && kd < 0.03) _manda144 = { k: 'dono', sd: 1 };
    _resp144 = { k: 'dono' };
  } else if (t < 53.6) {
    // ——— 23b · "eu quero dar o mesmo pra eles,": o DONO e os das CINCO (e1 e e2, com a moeda na palma); em "pra eles" a palma direita do dono aponta para eles, na linha
    //      do ombro até os rostos (regra 173); o administrador, atrás, fora da linha do gesto ———
    _cena = '23b eles'; _foco = ['dono', 'e1', 'e2']; _alt = 0.25; _fora = true;
    hora('noite');
    { const al = [VX + CAM23B[0], CAM23B[1], CAM23B[2]]; camMove(t, T23B, 53.6, pos(al, CAM23B[3], CAM23B[4], CAM23B[5]), pos(al, CAM23B[3] + 0.4, CAM23B[4] - 0.03, CAM23B[5]), al, al, 36); }
    const kP = ease(t, ELES23[0], ELES23[1]);   // a palma fica no "pra eles" até o corte (o 24 começa com ela ainda estendida)
    const AP = APONTA_D23;   // a palma estendida para a direita, na linha do ombro até os das cinco (a AL confere ≤ 30°); é a mesma com que o 24 começa
    const AR = reta(SOLTO_O, AP, kP);
    P_('dono', ...VD, { e: fN(T23B + 0.07, 53.56), look: 0.45, cabeca: 2, ...SOLTO_O, armR: AR.armR, bendR: AR.bendR, ...(kP > 0.85 ? { concha: 'd' } : {}) });
    P_('e1', ...G1B, { e: 'alegre', look: -0.45, cabeca: -2, ...CONCHA_E144 }); moedaNaMao(0, 'e1', -1, L);
    P_('e2', ...G2B, { e: 'alegre', look: -0.45, cabeca: -2, ...CONCHA_E144 }); moedaNaMao(3, 'e2', -1, L);
    noiteResto(['dono', 'e1', 'e2', 'a2', ...(SO23B ? ['a1', 'adm'] : [])]);
    if (kP > 0.97) _aponta144 = { k: 'dono', sd: 1, alvos: ['e1', 'e2'] };
    _grupo = { nome: 'eles (os das cinco)', ks: ['e1', 'e2'], n: 2, cabecas: true };
    _resp144 = { k: 'dono' };
  } else if (t < 55.8) {
    // ——— 24 · "não posso fazer o que eu quero com o que é meu?": o DONO de perto, pela esquerda; a mão do "pra eles" desce e as DUAS palmas se abrem para cima À ALTURA DO
    //      PEITO (a vinha dele atrás), calmo e firme; descem antes do corte ———
    _cena = '24 meu'; _foco = ['dono']; _alt = 0.40; _fora = true;
    hora('noite');
    { const al = [VD[0] + 0.02, 1.2, VD[1]]; camMove(t, 53.6, 55.8, pos(al, -18, 3.6, 0.05), pos(al, -16, 3.5, 0.05), al, al, 36); }
    const k1 = ease(t, MEU24[0], MEU24[1]), k2 = ease(t, MEU24[2], MEU24[3]), k3 = ease(t, MEU24[4], MEU24[5]);
    const AR = k3 > 0 ? reta(LONGE_D144, SOLTO_O, k3) : k2 > 0 ? reta(VOCE_D, LONGE_D144, k2) : reta(APONTA_D23, VOCE_D, k1);
    P_('dono', ...VD, { e: t < 53.67 ? 'serenoN' : fN(53.67, 55.54), look: 0.45, cabeca: 2, ...SOLTO_O, armR: AR.armR, bendR: AR.bendR, ...(k3 < 0.15 ? { concha: 'd' } : {}) });
    _resp144 = { k: 'dono' };
  } else if (t < 59.15) {
    // ——— 25 · "e fica esse silêncio meio atravessado, porque no fim": os PRIMEIROS com a moeda na palma, quietos (a1 olha a própria moeda; a2 também); ninguém fala ———
    _cena = '25 silencio'; _foco = ['a1', 'a2']; _alt = 0.25; _fora = true;
    hora('noite');
    { const al = [VX + CAM25[0], CAM25[1], CAM25[2]]; camMove(t, 55.8, 59.15, pos(al, CAM25[3], CAM25[4], CAM25[5]), pos(al, CAM25[3] - 0.6, CAM25[4] - 0.05, CAM25[5]), al, al, 36); }
    const kq = ease(t, 56.4, 56.9);
    P_('a1', ...A1F, { e: 'serenoN', look: lerp(-0.45, -0.1, kq), queixo: 0.2 * kq, ...CONCHA_E144 });
    P_('a2', ...A2F, { e: 'serenoN', look: lerp(-0.45, -0.1, kq), queixo: 0.2 * kq, ...A2_MOEDA });
    moedaNaMao(1, 'a1', -1, L); moedaNaMao(2, 'a2', 1, L);
    noiteResto(['a1', 'a2']);
    _grupo = { nome: 'os primeiros', ks: ['a1', 'a2'], n: 2, cabecas: true };
  } else if (t < 61.42) {
    // ——— 26 · "das contas, o jeito dele de ser justo parece generosidade": na frente da vinha, o DONO, o administrador e a1 lado a lado; em "generosidade" o dono
    //      abre a palma, calmo; a1 ergue o rosto da moeda e o rosto se desarma ———
    _cena = '26 generosidade'; _foco = ['dono', 'adm', 'a1']; _alt = 0.25; _fora = true;
    hora('noite');
    { const al = [VX + CAM26[0], CAM26[1], CAM26[2]]; camMove(t, 59.15, 61.42, pos(al, CAM26[3], CAM26[4], CAM26[5]), pos(al, CAM26[3] + 1.0, CAM26[4] - 0.09, CAM26[5]), al, al, 36); }
    const kg = ease(t, ...GENER26), ku = ease(t, 60.9, 61.3);
    P_('dono', ...F26.dono, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...umB(FALA_J, kg, 1) });
    P_('adm', ...F26.adm, { e: 'serenoN', look: -0.3, ...SOLTO_O });
    P_('a1', ...F26.a1, { e: 'serenoN', look: lerp(-0.1, -0.45, ku), queixo: lerp(0.2, 0, ku), ...CONCHA_E144 }); moedaNaMao(1, 'a1', -1, L);
  } else {
    // ——— 26b · "que desmonta a conta de todo mundo.": TODO MUNDO que trabalhou lado a lado, à altura dos olhos — a2 e a1 (os primeiros), e1 e e2 (os das cinco) —
    //      cada um com a MESMA moeda na palma; a1 olha a moeda de e1 e depois a sua: a conta desmontada ———
    _cena = '26b todo mundo'; _foco = ['a2', 'a1', 'e1', 'e2']; _alt = 0.25; _fora = true;
    hora('noite');
    { const al = [VX + CAM26B[0], CAM26B[1], CAM26B[2]]; camMove(t, 61.42, DUR, pos(al, CAM26B[3], CAM26B[4], CAM26B[5]), pos(al, CAM26B[3] + 0.2, CAM26B[4] + 0.1, CAM26B[5]), al, al, 36); }
    const kl = ease(t, 62.2, 62.6);
    P_('a2', ...F26B.a2, { e: 'serenoN', look: 0.3, ...MOEDA_26B }); moedaNaMao(2, 'a2', -1, L);
    P_('a1', ...F26B.a1, { e: 'serenoN', look: lerp(0.45, -0.1, kl), queixo: 0.15, ...MOEDA_26B }); moedaNaMao(1, 'a1', -1, L);
    P_('e1', ...F26B.e1, { e: 'alegre', look: -0.3, queixo: 0.1, blink: B(t + 0.45, SEED.e1 || 3), ...MOEDA_26B }); moedaNaMao(0, 'e1', -1, L);   // [rev 4 · regra 37] a piscada de e1 desencontrada da de a1
    P_('e2', ...F26B.e2, { e: 'alegre', look: -0.3, ...MOEDA_26B }); moedaNaMao(3, 'e2', -1, L);
    _grupo = { nome: 'todo mundo', ks: ['a2', 'a1', 'e1', 'e2'], n: 4, cabecas: true };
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
  auditoria099(res, vis); auditoria108(res, vis); auditoria118(res, vis); auditoria123(res, vis); auditoria128(res, vis); auditoria133(res, vis); auditoria137(res, vis); auditoria144(res, vis);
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
// ═════════ [144] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE: regra 140) ═════════
//   AP o APERTO de mão: as duas mãos juntas (≤ 3% da largura) e à altura do PEITO (v 490..620 no cartão: nunca erguidas, nunca na cintura) · MD o "vai pra vinha" do dono:
//   a palma aberta, o cotovelo abaixo do ombro, a mão ≥ 120 unidades PARA FORA do ombro e acima de v 560 (o gesto se lê; nunca a mão no quadril) · PG PAGA NA MÃO: no
//   último quadro antes da troca de dono da moeda, a mão de quem paga a ≤ 3% da mão de quem recebe · QX a QUEIXA lê queixa: a palma aberta à altura do peito (v 490..600)
//   e o rosto da família DÚVIDA (sobrancelhas erguidas: nunca raiva, nunca riso) · E9 o DONO nunca sorri nem fecha os olhos (a generosidade calma e firme, nunca presunçosa)
//   · P6 as PELES misturadas em cada turma (≥ 40 de luminância entre os dois da dupla) e quem reclama (a1) nunca mais escuro que a média dos trabalhadores · HR a HORA de
//   cada plano é a do texto (madrugada, nove, meio-dia, três, cinco, noite) e o céu desenhado é o dessa hora (ninguém troca a luz depois: Δ ≤ 0,01 por canal)
//   · MO a MOEDA pousa na mão de quem a segura (centro do disco a ≤ 2 diâmetros do punho, na tela) · MB a MOEDA medida NO DESENHO (o K3 de 128, que só conhece a pena, o
//   pergaminho e o pão): inteira fora do quadro ou a ≥ 5% de todas as bordas
//   [144 rev 2 · bloqueantes 3/4] PG vale para CADA entrega do quadro (o 19 paga a1 e a2 ao mesmo tempo, com as duas mãos) · FL a FILA do 16: cada um da fila INTEIRO no
//   quadro, na ordem (cada um mais longe do lugar de pagar que o anterior) e a 0,9–1,3 m do anterior (fila de verdade, nem amontoado nem espalhado) · QX a queixa ESTENDE a
//   palma (a mão ≥ 120 unidades para fora do ombro, do lado de quem ouve a queixa) e o rosto é AFLITO (angustia/falaAngustia: as sobrancelhas de dentro erguidas, a boca
//   falaN — o 'perplexo' lia pergunta, não queixa) · AL a palma que APONTA (regra 173): na tela, o antebraço/braço (ombro → mão) a ≤ 30° da linha ombro → cada alvo e a
//   ≤ 30° da horizontal, a palma aberta e os alvos no quadro
const QUEIXA_FORA = 120, QUEIXA_ROSTO = ['angustia', 'falaAngustia'], APONTA_DESVIO = 30, APONTA_HORIZ = 30, FILA_MAX = 1.3, FILA_MIN = 0.9;
const MOEDA_BORDA = 0.05, APERTO_MAX = 0.03, APERTO_V = [490, 620], MANDA_FORA = 120, MANDA_V = 560, PAGA_MAX = 0.03, QUEIXA_V = [490, 600], PELE_MIX = 40, HORA_TOL = 0.01, MOEDA_DIAM = 2;
const E_PROIBE144 = /^(semi|serenoSorri|sorri|ri$|risada|happy|alegre|falaAlegre|ternura|sorrisoFalso)/;
// a luminância sRGB (0..255) do hex como está escrito no ELENCO (sem a conversão linear do THREE.Color)
const lumHex144 = h => { const x = parseInt(h.replace('#', ''), 16); return 0.299 * (x >> 16 & 255) + 0.587 * (x >> 8 & 255) + 0.114 * (x & 255); };
const dTela144 = (A, Bp) => { const a = SPx(A), b = SPx(Bp); return Math.hypot(a[0] - b[0], a[1] - b[1]) / W; };
// a hora de cada plano, pelo texto (os planos de 01 a 26)
const HORA_PLANO = n => n <= 4 ? 'madrugada' : n <= 8 ? 'nove' : n === 9 ? 'meio' : n === 10 ? 'tres' : n <= 14 ? 'cinco' : 'noite';
const TURMAS144 = [['a1', 'a2'], ['b1', 'b2'], ['c1', 'c2'], ['e1', 'e2']];
// o diâmetro do disco na tela (px): a borda de cima e a de baixo do desenho da moeda
const diamMoeda144 = A => { const a = SPx(ptAdereco(A, 60, 60 - MOEDA_R)), b = SPx(ptAdereco(A, 60, 60 + MOEDA_R)); return Math.hypot(a[0] - b[0], a[1] - b[1]); };
function auditoria144(res, vis) {
  const visK = k => cards[k] && cards[k].m.visible;
  const conchaDe = (po, sd) => po.concha === true || po.concha === (sd < 0 ? 'e' : 'd');
  // (AP) o aperto: as duas mãos juntas, à altura do peito
  if (_aperto && visK(_aperto.a) && visK(_aperto.b)) { const { a, sa, b, sb } = _aperto, d = dTela144(maoW(a, sa), maoW(b, sb)); res.aperto = +d.toFixed(4);
    if (d > APERTO_MAX) res.caixas.push(`APERTO SEM CONTATO: a mão de ${a} a ${(d * 100).toFixed(2)}% da mão de ${b} (> 3%)`);
    for (const [k, sd] of [[a, sa], [b, sb]]) { const v = bracoPos(_pose[k].arms, sd).mao[1];
      if (v < APERTO_V[0] || v > APERTO_V[1]) res.caixas.push(`APERTO fora do peito: a mão de ${k} em v ${v.toFixed(1)} (fora de ${APERTO_V[0]}..${APERTO_V[1]})`); } }
  // (MD) o "vai pra vinha": palma aberta, cotovelo abaixo do ombro, a mão para fora e acima do quadril
  if (_manda144 && visK(_manda144.k)) { const { k, sd } = _manda144, po = _pose[k], bp = bracoPos(po.arms, sd), fora = sd * (bp.mao[0] - OMBRO[sd]); res.manda = +fora.toFixed(2);
    if (!conchaDe(po, sd)) res.caixas.push(`MANDA: ${k} sem a palma aberta (o gesto de mandar é a palma, nunca o dedo)`);
    if (bp.cot[1] < bp.sh[1]) res.caixas.push(`MANDA: o cotovelo de ${k} acima do ombro (o gesto vira ordem brava)`);
    if (fora < MANDA_FORA) res.caixas.push(`MANDA: a mão de ${k} só ${fora.toFixed(1)} unidades para fora do ombro (< ${MANDA_FORA}: não aponta para longe)`);
    if (bp.mao[1] > MANDA_V) res.caixas.push(`MANDA: a mão de ${k} baixa (v ${bp.mao[1].toFixed(1)} > ${MANDA_V}: lê mão no quadril)`); }
  // (PG) paga NA MÃO: o último quadro antes da troca de dono da moeda
  for (const pg of [].concat(_paga144 || [])) if (_t < pg.tP && _t >= pg.tP - 1 / 30 - 1e-6 && visK(pg.de) && visK(pg.para)) { const { de, para } = pg, d = dTela144(maoW(de, pg.sa ?? 1), maoW(para, pg.sb ?? -1)); res.paga = Math.max(res.paga || 0, +d.toFixed(4));
    if (d > PAGA_MAX) res.caixas.push(`PAGA LONGE DA MÃO: a mão de ${de} a ${(d * 100).toFixed(2)}% da mão de ${para} na entrega (> 3%: paga NA mão)`); }
  // (FL) a fila: inteira, na ordem, cada um a 0,9–1,3 m do anterior
  if (_fila144) { const ks = _fila144.ks, P0 = V3(PAGA[0], 0, PAGA[1]); let dAnt = -1;
    ks.forEach((k, i) => { if (!visK(k)) { res.caixas.push(`FILA: ${k} fora da cena`); return; }
      let fora = false; for (const u of [80, 520]) for (const v of [150, 960]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); if (q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) fora = true; }
      if (fora) res.caixas.push(`FILA: ${k} não está inteiro no quadro (a fila se vê inteira)`);
      const p = cards[k].m.position, dP = Math.hypot(p.x - P0.x, p.z - P0.z); if (i > 0 && dP <= dAnt) res.caixas.push(`FILA fora de ordem: ${k} não está atrás de ${ks[i - 1]}`); dAnt = dP;
      if (i > 0) { const q = cards[ks[i - 1]].m.position, g = Math.hypot(p.x - q.x, p.z - q.z); res.filaPasso = Math.max(res.filaPasso || 0, +g.toFixed(3));
        if (g > FILA_MAX || g < FILA_MIN) res.caixas.push(`FILA: ${k} a ${g.toFixed(3)} m de ${ks[i - 1]} (fora de ${FILA_MIN}..${FILA_MAX} m)`); } }); }
  // (AL) a palma que aponta os alvos: a linha do ombro, a horizontal, a palma aberta
  if (_aponta144 && visK(_aponta144.k)) { const { k, sd, alvos } = _aponta144, po = _pose[k], bp = bracoPos(po.arms, sd), S = SPx(poseCartao(k, bp.sh[0], bp.sh[1])), Hh = SPx(poseCartao(k, bp.mao[0], bp.mao[1]));
    const ang = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, aM = ang(S, Hh), dif = (x, y) => Math.abs(((x - y + 540) % 360) - 180);
    if (!conchaDe(po, sd)) res.caixas.push(`APONTA: ${k} sem a palma aberta`);
    const hz = Math.min(dif(aM, 0), dif(aM, 180)); res.apontaHoriz = +hz.toFixed(2); if (hz > APONTA_HORIZ) res.caixas.push(`APONTA: a palma de ${k} a ${hz.toFixed(2)}° da horizontal (> ${APONTA_HORIZ}°: regra 173)`);
    for (const a of alvos) { if (!visK(a)) { res.caixas.push(`APONTA: o alvo ${a} fora da cena`); continue; } const F = SPx(rostoCartao(a)), d = dif(aM, ang(S, F)); res.apontaDesvio = Math.max(res.apontaDesvio || 0, +d.toFixed(2));
      if (F[0] < 0 || F[0] > W || F[1] < 0 || F[1] > H) res.caixas.push(`APONTA: o rosto de ${a} fora do quadro`);
      if (d > APONTA_DESVIO) res.caixas.push(`APONTA: a mão de ${k} a ${d.toFixed(2)}° da linha ombro → ${a} (> ${APONTA_DESVIO}°: regra 173)`); } }
  // (QX) a queixa: a palma aberta no peito e o rosto de dúvida (nunca raiva, nunca riso)
  if (_queixa && visK(_queixa.k) && _t >= _queixa.a && _t <= _queixa.b) { const { k, sd } = _queixa, po = _pose[k], v = bracoPos(po.arms, sd).mao[1]; res.queixa = +v.toFixed(2);
    if (!conchaDe(po, sd)) res.caixas.push(`QUEIXA: ${k} sem a palma aberta (o punho fechado lê ameaça)`);
    if (v < QUEIXA_V[0] || v > QUEIXA_V[1]) res.caixas.push(`QUEIXA: a palma de ${k} fora do peito (v ${v.toFixed(1)} fora de ${QUEIXA_V[0]}..${QUEIXA_V[1]})`);
    if (!QUEIXA_ROSTO.includes(po.e)) res.caixas.push(`QUEIXA: o rosto de ${k} lê ${FAMILIA(po.e)} ('${po.e}': a queixa é AFLITA, as sobrancelhas de dentro erguidas e a boca falaN)`);
    const fo = sd * (bracoPos(po.arms, sd).mao[0] - OMBRO[sd]); res.queixaFora = +fo.toFixed(2); if (fo < QUEIXA_FORA) res.caixas.push(`QUEIXA: a palma de ${k} só ${fo.toFixed(1)} unidades para fora do ombro (< ${QUEIXA_FORA}: não ESTENDE a moeda)`);
    if (_queixa.para && visK(_queixa.para)) { const Hm = SPx(maoW(k, sd)), F = SPx(rostoCartao(k)), A = SPx(rostoCartao(_queixa.para)); if (Math.sign(Hm[0] - F[0]) !== Math.sign(A[0] - F[0])) res.caixas.push(`QUEIXA: ${k} estende a palma para o lado oposto de ${_queixa.para}`); } }
  // (E9) o dono: sereno de olhos abertos, nunca o sorriso
  if (visK('dono')) { const e = (_pose.dono || {}).e || ''; if (FECHA.includes(e) || E_PROIBE144.test(e) || FAMILIA(e) === 'alegre') res.caixas.push(`EXPRESSÃO do dono proibida ('${e}': calmo e firme, olhos abertos, sem sorriso)`); }
  // (P6) as peles: misturadas em cada dupla; quem reclama nunca o mais escuro
  { const todos = TURMAS144.flat().map(k => lumHex144(ELENCO[k].pele)), med = todos.reduce((a, b) => a + b, 0) / todos.length;
    for (const [x, y] of TURMAS144) { const d = Math.abs(lumHex144(ELENCO[x].pele) - lumHex144(ELENCO[y].pele)); if (d < PELE_MIX) res.caixas.push(`PELE: a dupla ${x}/${y} com a pele parecida (Δ ${d.toFixed(2)} < ${PELE_MIX}: as turmas misturam os tons)`); }
    const dq = lumHex144(ELENCO.a1.pele) - med; res.peleQueixa = +dq.toFixed(2); if (dq < 0) res.caixas.push(`PELE de a1 (quem reclama) mais escura que a média dos trabalhadores (${dq.toFixed(2)}: nunca o tom marca quem reclama)`); }
  // (HR) a hora do plano e o céu desenhado
  { const n = parseInt(_cena, 10), h = HORA_PLANO(n);
    if (!_hora144) res.caixas.push(`HORA: o plano ${_cena} sem hora declarada`);
    else { if (_hora144.h !== h) res.caixas.push(`HORA errada no plano ${_cena}: '${_hora144.h}' (o texto pede '${h}')`);
      const U = skyMat.uniforms, dc = Math.max(...['r', 'g', 'b'].flatMap(c => [Math.abs(U.top.value[c] - _hora144.top[c]), Math.abs(U.hor.value[c] - _hora144.hor[c])])); res.horaCeu = +dc.toFixed(4);
      if (dc > HORA_TOL) res.caixas.push(`HORA: o céu do plano ${_cena} trocado depois da hora '${_hora144.h}' (Δ ${dc.toFixed(4)} > ${HORA_TOL})`); } }
  // (MB) a moeda medida no desenho: inteira fora ou a ≥ 5% das bordas
  MOEDAS144.forEach((A, i) => { const m = objBorda128(A.m); if (m !== null && m < MOEDA_BORDA) res.caixas.push(`OBJETO a moeda ${i} a ${(m * 100).toFixed(2)}% da borda, medido no desenho (< 5%: regras 65/156)`); });
  // (GM) [rev 5 · bloqueante da r4: no 26b a chamada da moeda de e1 ficou dentro de um comentário e e1 apareceu de mão vazia] o GRUPO 'todo mundo': CADA membro
  //   com a SUA moeda VISÍVEL na PALMA — a moeda mostrada (não escondida), com o centro do disco dentro do quadro, a ≤ 2 diâmetros do punho (o mesmo MO) e a palma aberta
  if (_grupo && _grupo.nome === 'todo mundo') for (const k of _grupo.ks) { if (!visK(k)) { res.caixas.push(`GRUPO SEM MOEDA: ${k} fora da cena`); continue; }
    const ms = _moedas144.filter(o => o.k === k && visivel(o.A.m));
    if (!ms.length) { res.caixas.push(`GRUPO SEM MOEDA: ${k} com a mão vazia no 'todo mundo' (cada um com a mesma moeda na palma)`); continue; }
    let r = Infinity, o = null; for (const x of ms) { const a = SPx(ptAdereco(x.A, 60, 60)), h = SPx(maoW(k, x.sd)), q = Math.hypot(a[0] - h[0], a[1] - h[1]) / (diamMoeda144(x.A) || 1); if (q < r) { r = q; o = { x, a }; } }
    res.grupoMoeda = Math.max(res.grupoMoeda || 0, +r.toFixed(3));
    if (r > MOEDA_DIAM) res.caixas.push(`GRUPO SEM MOEDA: a moeda mais perto de ${k} a ${r.toFixed(3)} diâmetros da palma (> ${MOEDA_DIAM})`);
    if (o.a[0] < 0 || o.a[0] > W || o.a[1] < 0 || o.a[1] > H) res.caixas.push(`GRUPO SEM MOEDA: a moeda de ${k} fora do quadro`);
    if (!conchaDe(_pose[k], o.x.sd)) res.caixas.push(`GRUPO SEM MOEDA: ${k} com a palma fechada (a moeda se mostra na palma aberta)`); }
  // (MO) a moeda pousa na mão de quem a segura
  for (const { A, k, sd } of _moedas144) { if (!visivel(A.m) || !visK(k)) continue; const a = SPx(ptAdereco(A, 60, 60)), h = SPx(maoW(k, sd)), dm = diamMoeda144(A) || 1, r = Math.hypot(a[0] - h[0], a[1] - h[1]) / dm;
    res.moedaMao = Math.max(res.moedaMao || 0, +r.toFixed(3));
    if (r > MOEDA_DIAM) res.caixas.push(`MOEDA SOLTA: a moeda de ${k} a ${r.toFixed(3)} diâmetros da mão (> ${MOEDA_DIAM})`); }
}

// casos que PRECISAM falhar, um por regra da AUDIT (sh partes/testes.sh) — os herdados de 128/133/137/139 REMAPEADOS para os planos da 144 e os novos [144] no fim (no LIMITE: regra 140)
//   [144] os planos da 144: o DONO sozinho no 12 (28,45–30,45) recebe os casos de pose/corpo; o corte com a MESMA pessoa dos dois lados é o 23 → 24 (o dono, 53,6 s); a
//   moeda no close 03; o QUIETO no 06 (b1 parado); o pôr do sol no 11; a queixa no 20; o aperto no 04; a entrega no 17
//   (retirados por falta de cena na 144: a LUZ que cresce atrás de alguém (L1: luzMenteFraca/Limite) e o "não" de cabeça (NG) — nenhum dos dois existe nesta história)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const Ps = _pose.dono, Pr = _pose.dono;
  // (gerais, herdados de 099/101/104/108)
  if (T === 'cortado' && em('12')) { cards.dono.m.position.x -= 1.6; cards.dono.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('12') && Ps) Object.assign(Ps.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('12') && Ps) Object.assign(Ps.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('12') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('01') && _pose.dono && Math.abs(t - 0.2) < 0.05) _pose.dono.blink = true;
  if (T === 'fala' && em('12')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('12')) { hemi.intensity *= 1 + 4 * ease(t, 29.3, 29.6); key.intensity *= 1 + 4 * ease(t, 29.3, 29.6); }
  if (T === 'brilhoCorte' && em('04')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('12')) camAt([DN[0], 0.6, DN[1] + 2.2], [DN[0], 0.45, DN[1] - 1], 40, false);
  // um figurante posto SÓ para o teste: fatia na borda, cabeças encostadas, translúcido (no 11: o sábio sozinho)
  if (T === 'fatia' && em('12')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = cam.position.distanceTo(cards.dono.m.position), hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect; P_teste('fiel', cards.dono.m.position.x - Rt.x * (hw + 0.05), cards.dono.m.position.z - Rt.z * (hw + 0.05)); }
  if (T === 'cabecas' && em('12')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), S = cards.dono.m.position; P_teste('fiel', S.x - Rt.x * 0.45, S.z - Rt.z * 0.45 - 0.05); }
  if (T === 'translucido' && em('12')) { cards.dono.m.material.transparent = true; cards.dono.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('12') && t > 29.6) cards.dono.m.material.color.set('#c0a080');
  // ——— os testes de CORTE no 08 → 09 (o sábio dos dois lados, 26,4 s) ———
  const AL9 = [VD[0] + 0.05, 1.2, VD[1]], CAM9_0 = () => pos(AL9, -18, 3.6, 0.05);   // (144: o corte 23 → 24, a câmera do INÍCIO do 24, o DONO dos dois lados, 53,6 s)
  if (T === 'tingeCorte' && em('24')) cards.dono.m.material.color.set('#b09070');
  // o JUMP CUT 08 → 09: o 08 com a câmera do INÍCIO do 09 e o caso no LIMITE (14% de tamanho, mesmo lugar)
  if (T === 'jumpCut' && em('23')) camAt(CAM9_0(), AL9, 36, false);
  // (a câmera gira/aproxima EM VOLTA DO SÁBIO, para ele ficar no mesmo lugar da tela)
  const orbita = (ang, k, dd) => { const F = V3(VD[0], 0.9, VD[1]), rot = v => v.applyAxisAngle(V3(0, 1, 0), ang * Math.PI / 180), C = F.clone().add(rot(V3(...CAM9_0()).sub(F)).multiplyScalar(k)), L = F.clone().add(rot(V3(...AL9).sub(F)).multiplyScalar(k));
    camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); if (dd) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); C.addScaledVector(Rt, dd); L.addScaledVector(Rt, dd); camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); } };
  if (T === 'jumpCut14' && em('23')) orbita(0, 0.86, 0);
  // o JUMP CUT de MESMO ÂNGULO (regra 78): a câmera do início do 09 deslizada 0,18 m de lado no 08 (o deslocamento na tela entre 10% e 15%; o sábio do 09 está mais perto que o ancião da 133: com 0,26 m ele saía cortado), e o LIMITE: girada 14,9° (< 15°)
  if (T === 'jumpCutAngulo' && em('23')) orbita(0, 1, -0.22);
  if (T === 'jumpCutAnguloLimite' && em('23')) orbita(14.9, 1, -0.22);
  if (T === 'exprCorte' && em('24') && Pr && t < 54.0) Pr.e = 'alegre';
  // os OLHOS que abrem no corte com a MESMA família (serenoSorri → alegre) e o OLHO DESENHADO de 129 ('calmo' → 'serenoN': mesma família "neutro", pálpebra diferente)
  if (T === 'olhosCorte' && Pr) { if (em('23')) Pr.e = 'serenoSorri'; if (em('24') && t < 54.0) Pr.e = 'alegre'; }
  if (T === 'olhoCorte' && em('23') && Pr) Pr.e = 'calmo';
  if (T === 'poseSalta' && Pr) { if (em('23') && t > 53.3) Object.assign(Pr.arms, ikRamo(-1, 200, 450, -1)); if (em('24') && t < 53.95) Object.assign(Pr.arms, { armL: SOLTO_O.armL, bendL: SOLTO_O.bendL }); }
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('12') && Ps && t > 29.3) Object.assign(Ps.arms, ikRamo(-1, 292, 440, -1));   // (a mão na barba do dono)
  // W13 no LIMITE: as duas mãos (punhos) abaixo da barba, v achado por bissecção na MESMA medida da W13 (o contorno desenhado da cabeça com a barba) até a folga ficar em 2,99%
  if (T === 'maoBarbaAberto' && em('12') && Ps) { const D = ELENCO.dono, top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178;
    const s0 = poseCartao('dono', 300, 400), s1 = poseCartao('dono', 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
    const folga = v => { const A = { ...Ps.arms, ...ikRamo(-1, 290, v, -1), ...ikRamo(1, 310, v, 1) }, dv = (Ps.aceno || 0) + 58 * Math.min(1, Ps.queixo || 0), cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
      return { A, d: Math.min(...[-1, 1].map(sd => { const [u, vv] = bracoPos(A, sd).mao; return (Math.hypot((u - 300) / ax, (vv - 19 - cv) / ay) - 1) * Math.min(ax, ay) * esc / W; })) }; };
    let lo = 455, hi = 640; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (folga(md).d < 0.0299) lo = md; else hi = md; } Object.assign(Ps.arms, folga(lo).A); }
  if (T === 'maoMeio' && em('12') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('12')) { brilha('dono', 0.4); GLOWS.forEach(g => { if (g.userData.dono === 'dono') g.position.x += 1.2; }); }
  if (T === 'bordaObj' && em('03') && visivel(MOEDAS144[0].m)) { _borda5.push(['a moeda', [MOEDAS144[0].m]]); MOEDAS144[0].m.position.x -= 1.9; MOEDAS144[0].m.updateMatrixWorld(true); }
  // de 108
  if (T === 'sentado' && em('12') && Ps) Ps.sd = 1;
  if (T === 'ajoelhadoFora' && em('12') && Ps) { Ps.aj = 0.6; Ps.solas = true; }
  if (T === 'luzFrente' && em('12')) { const R0 = rostoCartao('dono'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'raiva' && em('12') && Ps) Ps.e = 'firme';
  if (T === 'figuraLuz' && em('12') && Ps) Ps.luz = true;
  if (T === 'letra' && em('01') && _pose.dono) _pose.dono.perg = true;
  if (T === 'arma' && em('12') && Ps) Ps.lanca = true;
  // ——— casos no LIMITE (regra 140) herdados ———
  const bordaX = (objs, alvo) => { const c = caixaTela(objs); if (!c) return; const P = new THREE.Box3(); for (const o of objs) P.expandByObject(o, true); const Pc = P.getCenter(V3(0, 0, 0)), d = Pc.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0)));
    const hw = Math.tan(cam.fov * Math.PI / 360) * cam.aspect * d, dx = (alvo - c.x1) * hw, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cam.position.addScaledVector(Rt, -dx); cam.updateMatrixWorld(true); };
  if (T === 'poseSalta61' && Pr) { if (em('23') && t > 53.3) Object.assign(Pr.arms, ikRamo(-1, 200, 540, -1)); if (em('24') && t < 53.95) Object.assign(Pr.arms, ikRamo(-1, 200, 601, -1)); }
  if (T === 'moedaCortada' && em('03') && visivel(MOEDAS144[0].m)) bordaX([MOEDAS144[0].m], 1.02);
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  if (T === 'arestaCenario' && em('12') && _scen) { const o = _scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.geometry.parameters.height * s.m.getWorldScale(V3(0, 0, 0)).y >= 2.5 && s.m.geometry.parameters.width * s.m.getWorldScale(V3(0, 0, 0)).x <= 12);
    if (o) { const m = o.m, F0 = rostoCartao('dono'), P = F0.clone().addScaledVector(F0.clone().sub(cam.position).normalize(), 1.0), Ws = m.getWorldScale(V3(0, 0, 0)), sx = m.geometry.parameters.width * Ws.x, sy = m.geometry.parameters.height * Ws.y;
      let p = m; while (p) { p.visible = true; p = p.parent; } m.rotation.set(0, 0, 0); m.position.copy(m.parent.worldToLocal(V3(P.x + sx / 2 + 0.05, sy / 2, P.z - m.geometry.parameters.depth * Ws.z / 2))); m.updateMatrixWorld(true); } }
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('12') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('dono'), fr = T === 'arestaDentro' ? 0.03 : 0.02;
      const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
      if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }
        window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5)); window._tapa.updateMatrixWorld(true); } } }
  if (T === 'arestaHorizontal' && em('12') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('dono'), E = naTela(c.qf[0], c.qt[1] + 2 * 0.03 * W / H, c.d + 1.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 8.0, 2.0, 0.02); } }
  if (T === 'poseSaltaBaixa' && Pr) { if (em('23') && t > 53.3) Object.assign(Pr.arms, ikRamo(-1, 190, 640, -1)); if (em('24') && t < 53.95) Object.assign(Pr.arms, ikRamo(-1, 190 + 82, 640, -1)); }
  // B8: a lamparina volta ao quadro (um plano da casa: o 07)
  if (T === 'lamparina' && em('12')) { LAMPA2.visible = true; CHAMA2.visible = true; }

  // ═════════ [128] as regras de 128 que valem aqui (K3, L1, M1, C2, T2), cada uma com o caso no LIMITE ═════════
  const bordaObj = (O, alvo) => { const c = cenaTela128([O]); if (!c) return; const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), sd = (c.x0 + c.x1) / 2 < W / 2 ? 1 : -1;
    const m = dx => { cam.position.copy(P0).addScaledVector(Rt, sd * dx); cam.updateMatrixWorld(true); return objBorda128(O); };
    let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2, v = m(md); if (v === null || v < alvo) hi = md; else lo = md; } m(hi); };
  if (T === 'k3MoedaLimite' && em('03') && visivel(MOEDAS144[0].m)) bordaObj(MOEDAS144[0].m, 0.0499);
  // M1: a mão do sábio no meio do peito, e no CANTO da caixa (u 237, v 538: 2 unidades para dentro)
  if (T === 'maoPeito' && em('12') && Ps) Object.assign(Ps.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('12') && Ps) Object.assign(Ps.arms, ikRamo(-1, 237, 538, -1));
  // C2: o braço esquerdo do sábio (11) em "<" e no LIMITE (o cotovelo 40x para dentro do ombro, bissecção no alvo da mão)
  if (T === 'bracoMenor' && em('12') && Ps) Object.assign(Ps.arms, ikBaixo(-1, 600 - 395, 540));
  if (T === 'bracoMenorLimite' && em('12') && Ps) { const ins = u => bracoPos({ ...SOLTO_O, ...ikRamo(-1, u, 525, 1) }, -1).cot[0] - OMBRO[-1];
    let lo = 80, hi = 200; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) hi = md; else lo = md; } Object.assign(Ps.arms, ikRamo(-1, hi, 525, 1)); }
  // T2: o ARBUSTO posto atrás da cabeça do sábio no 08 e no LIMITE (deslizado de lado até a folga ficar em 0,59 raio: bissecção na própria medida)
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao('dono'), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 1.5).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };
  const folgaArb = () => Math.min(...arb().children.map(m => copaFolga128('dono', m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('12')) poeArb(0);
  if (T === 'copaCabecaLimite' && em('12')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb(md); if (folgaArb() < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb(lo); }

  // ═════════ [133] as regras de 133 que valem aqui (B1, B2, B2b, P3, D2, T1, K5, L5), cada uma com o caso no LIMITE ═════════
  // B1 MÃO SALTA: no 11 (o sábio parado), a partir do quadro 975 (32,5 s) a mão esquerda fica numa pose PARADA a 8% da largura da do quadro anterior; e o LIMITE: 5,05%
  if ((T === 'maoSalta' || T === 'maoSaltaLimite') && em('12') && Ps && Math.round(t * 30) >= 880) { const alvo = T === 'maoSalta' ? 0.08 : 0.0505, B0 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };
    const q = A => SPx(poseCartao('dono', ...bracoPos(A, -1).mao)), q0 = q(SOLTO_O), dd = k => { const a = q(angMix(SOLTO_O, B0, k)); return Math.hypot(a[0] - q0[0], a[1] - q0[1]) / W; };
    let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (dd(md) >= alvo) hi = md; else lo = md; } const A = angMix(SOLTO_O, B0, hi); Object.assign(Ps.arms, { armL: A.armL, bendL: A.bendL }); }
  // B2 BRAÇOS EM W: os dois antebraços a PRUMO (o cotovelo 30° para fora); o LIMITE: os antebraços inclinados 30,9° (tan 0,599 < 0,6)
  const armW = th => { const a1 = Math.PI / 6, a2 = Math.PI - th; return { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }; };
  if (T === 'bracosW' && em('12') && Ps) Object.assign(Ps.arms, armW(0));
  if (T === 'bracosWLimite' && em('12') && Ps) Object.assign(Ps.arms, armW(30.9 * Math.PI / 180));
  // B2b PUNHOS ALTOS EM W (no 08, o sábio sem nada na mão); o LIMITE: só 4 quadros (o menor número que passa de 3)
  const punW = () => { const a1 = 0.349, a2 = Math.PI - Math.acos(35 / 120); Object.assign(Ps.arms, { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }); };
  if (T === 'punhosW' && em('12') && Ps && t < 30.0) punW();
  if (T === 'punhosWLimite' && em('12') && Ps) { const f = Math.round(t * 30); if (f >= 880 && f <= 883) punW(); }
  // P3 PUNHOS JUNTOS no meio do peito (no 08): as mãos a 40 uma da outra; o LIMITE: a 59 (< 60)
  if (T === 'punhosJuntos' && em('12') && Ps && t < 30.0) Object.assign(Ps.arms, ikRamo(-1, 280, 540, -1), ikRamo(1, 320, 540, 1));
  if (T === 'punhosJuntosLimite' && em('12') && Ps && t < 30.0) Object.assign(Ps.arms, ikRamo(-1, 270.5, 540, -1), ikRamo(1, 329.5, 540, 1));
  // D2 DAR DE OMBROS (no 08): a palma esquerda para cima com a mão SOLTA no quadril; e os LIMITES: a palma no quadril em v 601 (> 600); as duas palmas em v 531 (> 530)
  if (T === 'darOmbros' && em('12') && Ps && t < 30.0) Ps.concha = 'e';
  if (T === 'darOmbrosLimite' && em('12') && Ps && t < 30.0) { Object.assign(Ps.arms, ikBaixo(-1, 130, 601)); Ps.concha = 'e'; }
  if (T === 'darOmbros2Limite' && em('12') && Ps && t < 30.0) { Object.assign(Ps.arms, ikBaixo(-1, 150, 531), ikBaixo(1, 450, 531)); Ps.concha = true; }
  const Ph = _pose.e1, Pv = _pose.e2;
  if (T === 'maosDadas' && em('13') && Ph && Pv && t > 31.0) { const M = cards.e1.m.position.clone().lerp(cards.e2.m.position, 0.5); M.y = (1000 - 560) * 0.002 * cards.e1.m.scale.x;
    const [u1, v1] = noDesenho('e1', M, 0, 0), [u2, v2] = noDesenho('e2', M, 0, 0); Object.assign(Ph.arms, ikBaixo(1, u1, v1)); Object.assign(Pv.arms, ikBaixo(-1, u2, v2));
    for (const k of ['e1', 'e2']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); }
  testeQuebra2(T, t, em);
  testeQuebra137(T, t, em);
  testeQuebra144(T, t, em);
}
function testeQuebra2(T, t, em) {
  // (L5 glowChao: sem luz que cresce na 144 — retirado)
}
// ═════════ [137] os casos das regras próprias (auditoria137), cada uma com o caso no LIMITE ═════════
function testeQuebra137(T, t, em) {
  const Ps = _pose.dono, Pp = _pose.b1, Pj = _pose.dono;
  // Q1 QUIETO (07, depois de 19,6): o sábio FALA; a mão em v 559 (logo acima de 560); o olhar 0,299 (< 0,3); a cabeça 2,99 (< 3); o queixo 0,149 (< 0,15)
  if (em('06') && _quieto && Pp) {
    if (T === 'quietoFala') Pp.e = 'falaN';
    if (T === 'quietoMaoLimite') Object.assign(Pp.arms, ikBaixo(1, 470, 559));
    if (T === 'quietoOlharLimite') Pp.look = 0.299;
    if (T === 'quietoCabecaLimite') Pp.cabeca = 2.99;
    if (T === 'quietoQueixoLimite') Pp.queixo = 0.149; }
  // N2 [rev 1] a PALMA DO NÃO no CINTO (13): a pose reprovada (dobra133(1, 612): o punho em v 612) e no LIMITE (o punho em v 541, logo abaixo de 540)
  // [rev 2] o 04 não tem mais palma (o "não" é a cabeça): os casos da N2 PÕEM a palma aberta (palmas 'd', palmasK 1) no Jesus e a levam ao cinto
  const palmaJ = A => { Object.assign(Pj.arms, A); Pj.palmas = 'd'; Pj.palmasK = 1; };
  if (T === 'naoCinto' && em('12') && Pj && t > 29.3) palmaJ(dobra133(1, 612));
  // [rev · regra 140] o LIMITE com EXATAMENTE 7 quadros (> 6) com o punho em v 541 (logo abaixo de 540): os quadros 330..336 (11,00–11,20 s); a conta é UMA por quadro
  //   (antes contava em dobro e o caso passava com 4 quadros)
  if (T === 'naoCintoLimite' && em('12') && Pj) { const f = Math.round(t * 30); if (f >= 880 && f <= 886) palmaJ(ikBaixo(1, 372, 541)); }
  // [rev] o mesmo com 6 quadros (330..335): NÃO pode acusar a N2 (rodado à parte: a conta não dobra)
  if (T === 'naoCinto6' && em('12') && Pj) { const f = Math.round(t * 30); if (f >= 880 && f <= 885) palmaJ(ikBaixo(1, 372, 541)); }
  // G2 [rev 1] GLOW COM BORDA DURA (19): uma peça de glow posta com o centro NA PAREDE do fundo (a parede corta a peça numa linha, como o glow da porta reprovado) e no
  //   LIMITE (a força baixada por bissecção na própria medida até o salto ficar em 12,0–12,3)
  if ((T === 'glowDuro' || T === 'glowDuroLimite') && em('12')) { const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(0.45, 0.35), cam);
    const h = rc.intersectObjects(scene.children, true).find(x => x.object.isMesh && visivel(x.object) && !Object.values(cards).some(c => deQuem(x.object, c.m)) && !(x.object.material && x.object.material.transparent));
    if (h) { const m = glowT('q', h.point.x, h.point.y, h.point.z, 0.9, 0.8, 0.9);
      if (m && T === 'glowDuroLimite') { let lo = 0, hi = 0.8; for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; m.material.opacity = md; const g = bordaGlow137(); if (g && g.v >= GLOW_DURO) hi = md; else lo = md; } m.material.opacity = hi; } } }
  // R1 RAIVA (14): o servo com o rosto 'firme' (família da raiva) cobrando
  if (T === 'raivaQueixa' && em('20') && _pose.a1) _pose.a1.e = 'firme';
  // S1 PÔR DO SOL (08): o céu CINZA (as cores do céu trocadas pela própria luminância); no LIMITE: o céu misturado com o cinza (bissecção no próprio pixel) até R − B ficar em 39
  const cinza = (c0, k) => { const l = 0.299 * c0.r + 0.587 * c0.g + 0.114 * c0.b; return c0.clone().lerp(new THREE.Color(l, l, l), k); };
  if ((T === 'solCinza' || T === 'solLimite') && em('11') && _sol) { nuvensDoPlano(); for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0); ceu.position.copy(cam.position);   // (o quadro como o render o desenha: o céu e as nuvens no lugar)
    const U = skyMat.uniforms, T0 = U.top.value.clone(), H0 = U.hor.value.clone(), mix = k => { U.top.value.copy(cinza(T0, k)); U.hor.value.copy(cinza(H0, k)); };
    if (T === 'solCinza') mix(1); else { let lo = 0, hi = 1; for (let i = 0; i < 16; i++) { const md = (lo + hi) / 2; mix(md); const m = ceuSol137(_sol.ks[0]); if (!m) break; if (m.rb >= SOL_QUENTE) lo = md; else hi = md; } mix(hi); } }
}
// ═════════ [144] os casos das regras próprias (auditoria144), cada uma com o caso no LIMITE ═════════
function testeQuebra144(T, t, em) {
  const mover = (k, dx) => { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cards[k].m.position.addScaledVector(Rt, dx); cards[k].m.updateMatrixWorld(true); };
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  const Pd = _pose.dono;
  // AP o APERTO: a1 afastado 0,3 m (as mãos não se tocam); no LIMITE: afastado até as mãos ficarem a 3,01% (bissecção na própria medida); a mão do dono ERGUIDA (v 420)
  //   e no LIMITE (v 489,9: logo acima de 490)
  if (T === 'apertoLonge' && em('04') && _aperto) mover('a1', 0.3);
  if (T === 'apertoLimite' && em('04') && _aperto) { const X0 = cards.a1.m.position.clone(), f = dx => { cards.a1.m.position.copy(X0); mover('a1', dx); return dTela144(maoW('dono', 1), maoW('a1', -1)); };
    const [, hi] = bis(f, 0.0301, 0, 0.5); f(hi); }
  if (T === 'apertoAlto' && em('04') && _aperto && Pd) Object.assign(Pd.arms, ikBaixo(1, 430, 420));
  if (T === 'apertoAltoLimite' && em('04') && _aperto && Pd) Object.assign(Pd.arms, ikBaixo(1, 430, 489.9));
  // MD o "vai pra vinha" (09): a palma FECHADA; a mão perto do corpo (u 470) e no LIMITE (119,9 unidades para fora do ombro); a mão no quadril (v 620) e no LIMITE (v 560,1)
  const emManda = em('09') && _manda144 && Pd;
  if (T === 'mandaSemPalma' && emManda) Pd.concha = false;
  if (T === 'mandaPerto' && emManda) Object.assign(Pd.arms, ikBaixo(1, 470, 505));
  if (T === 'mandaPertoLimite' && emManda) Object.assign(Pd.arms, ikBaixo(1, OMBRO[1] + MANDA_FORA - 0.1, 505));
  if (T === 'mandaBaixa' && emManda) Object.assign(Pd.arms, ikBaixo(1, 540, 620));
  if (T === 'mandaBaixaLimite' && emManda) Object.assign(Pd.arms, ikBaixo(1, 540, MANDA_V + 0.1));
  // PG paga LONGE da mão (17): e1 afastado 0,3 m no quadro da entrega; no LIMITE: afastado até 3,01%
  const emPaga = em('17') && _paga144 && t < _paga144.tP && t >= _paga144.tP - 1 / 30 - 1e-6;
  if (T === 'pagaLonge' && emPaga) mover('e2', 0.3);   // [rev 3] o 17 paga e2 (e1 já pago, à frente)
  if (T === 'pagaLimite' && emPaga) { const X0 = cards.e2.m.position.clone(), f = dx => { cards.e2.m.position.copy(X0); mover('e2', dx); return dTela144(maoW('adm', 1), maoW('e2', -1)); };
    const [, hi] = bis(f, 0.0301, 0, 0.5); f(hi); }
  // [rev 3] PG a SEGUNDA entrega do 19 (a mão ESQUERDA do adm na palma DIREITA de a2): a2 afastado 0,3 m; no LIMITE: afastado até 3,01%
  const pg19 = em('19') && _paga144 && [].concat(_paga144).find(p => p.para === 'a2'), emPaga19 = pg19 && t < pg19.tP && t >= pg19.tP - 1 / 30 - 1e-6;
  if (T === 'paga2Longe' && emPaga19) mover('a2', -0.3);
  if (T === 'paga2Limite' && emPaga19) { const X0 = cards.a2.m.position.clone(), f = dx => { cards.a2.m.position.copy(X0); mover('a2', -dx); return dTela144(maoW('adm', -1), maoW('a2', 1)); };
    const [, hi] = bis(f, 0.0301, 0, 0.5); f(hi); }
  // [rev 3] FL a FILA do 16: a1 recuado 0,5 m; no LIMITE: a1 a 1,301 m de a2 (e a 0,899 m); a1 fora do quadro; a fila fora de ordem (a1 trocado com a2)
  const emFila = em('16 ') && _fila144, filaGap = g => { const A = cards.a2.m.position, B = cards.a1.m.position, dx = B.x - A.x, dz = B.z - A.z, n = Math.hypot(dx, dz); B.x = A.x + dx / n * g; B.z = A.z + dz / n * g; cards.a1.m.updateMatrixWorld(true); };
  if (T === 'filaLonge' && emFila) filaGap(FILA_PASSO + 0.5);
  if (T === 'filaLimite' && emFila) filaGap(FILA_MAX + 0.001);
  if (T === 'filaCurtaLimite' && emFila) filaGap(FILA_MIN - 0.001);
  if (T === 'filaFora' && emFila) mover('a1', 3);
  if (T === 'filaOrdem' && emFila) { const A = cards.a2.m.position.clone(); cards.a2.m.position.copy(cards.a1.m.position); cards.a1.m.position.copy(A); cards.a1.m.updateMatrixWorld(true); cards.a2.m.updateMatrixWorld(true); }
  // [rev 3] AL a palma que APONTA (20b): a mão posta num ângulo θ (tela) a partir do ombro; no LIMITE: θ achado por bissecção até 30,1° da horizontal / da linha ombro → e1
  const Pp = _pose.a1, emAp = em('20b') && _aponta144 && Pp;
  if (emAp && (T === 'apontaAlta' || T === 'apontaHorizLimite' || T === 'apontaLinhaLimite')) {
    const bp0 = bracoPos(Pp.arms, 1), sh = bp0.sh, R = Math.hypot(bp0.mao[0] - sh[0], bp0.mao[1] - sh[1]), A0 = { ...Pp.arms }, ang = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, dif = (x, y) => Math.abs(((x - y + 540) % 360) - 180);
    const poe = th => { Object.assign(Pp.arms, A0, ikBaixo(1, sh[0] + R * Math.cos(th * Math.PI / 180), sh[1] - R * Math.sin(th * Math.PI / 180))); const bp = bracoPos(Pp.arms, 1), S = SPx(poseCartao('a1', bp.sh[0], bp.sh[1])), Hh = SPx(poseCartao('a1', bp.mao[0], bp.mao[1])), aM = ang(S, Hh);
      return { hz: Math.min(dif(aM, 0), dif(aM, 180)), ln: dif(aM, ang(S, SPx(rostoCartao('e1')))) }; };
    if (T === 'apontaAlta') poe(60);
    else { const key = T === 'apontaHorizLimite' ? 'hz' : 'ln', [, hi] = bis(th => poe(th)[key], 30.1, 0, 80); poe(hi); } }
  // QX a QUEIXA (20): o punho fechado (sem a palma); a palma ERGUIDA (v 430) e no LIMITE (v 489,9); o rosto de RISO ('alegre') e o NEUTRO ('serenoN': a queixa sem dúvida)
  const Pa = _pose.a1, emQx = em('20') && _queixa && Pa && t >= _queixa.a && t <= _queixa.b;
  if (T === 'queixaPunho' && emQx) Pa.concha = false;   // [rev 3] a queixa é com a palma ESQUERDA (concha 'e'): o punho é sem concha
  if (T === 'queixaAlta' && emQx) Object.assign(Pa.arms, ikBaixo(-1, 48, 430));
  if (T === 'queixaAltaLimite' && emQx) Object.assign(Pa.arms, ikBaixo(-1, 48, QUEIXA_V[0] - 0.1));
  if (T === 'queixaRiso' && emQx) Pa.e = 'alegre';
  if (T === 'queixaNeutra' && emQx) Pa.e = 'serenoN';
  if (T === 'queixaPerplexo' && emQx) Pa.e = 'perplexo';   // [rev 3] a dúvida (sobrancelha de pergunta) não é a queixa aflita
  if (T === 'queixaPerto' && emQx) Object.assign(Pa.arms, ikBaixo(-1, 160, 525));
  if (T === 'queixaPertoLimite' && emQx) { const [, hi] = bis(u => { Object.assign(Pa.arms, ikBaixo(-1, u, 525)); return bracoPos(Pa.arms, -1).mao[0]; }, OMBRO[-1] - QUEIXA_FORA + 0.1, 0, 214); Object.assign(Pa.arms, ikBaixo(-1, hi, 525)); }
  // E9 o DONO (26, "generosidade"): o sorriso de olhos fechados (serenoSorri) e no LIMITE só os olhos fechados sem sorriso ('sereno', da lista FECHA); e o riso aberto no 24
  if (T === 'donoSorri' && em('26') && Pd) Pd.e = 'serenoSorri';
  if (T === 'donoFecha' && em('26') && Pd) Pd.e = 'sereno';
  if (T === 'donoAlegre' && em('24') && Pd) Pd.e = 'alegre';
  // P6 as PELES (12): b2 com a pele de b1 (a dupla de um tom só); no LIMITE: a pele de b2 escurecida até Δ ficar logo abaixo de 40 (o hex inteiro mais perto: 39,x);
  //   a1 (quem reclama) com a pele de e2 (a mais escura); no LIMITE: a pele de a1 escurecida até ficar logo abaixo da média (−0,x)
  const tom = (k, alvo, lado) => { const c0 = window['_pele144' + k] || (window['_pele144' + k] = ELENCO[k].pele), x = parseInt(c0.slice(1), 16), R = x >> 16 & 255, G = x >> 8 & 255, B = x & 255; let best = null;
    for (let s = 1000; s >= 300; s--) { const hx = '#' + [R, G, B].map(v => Math.round(v * s / 1000).toString(16).padStart(2, '0')).join(''); ELENCO[k].pele = hx; const m = alvo(); if (m < lado) { best = hx; break; } }
    ELENCO[k].pele = best || c0; };
  const medT = () => { const v = TURMAS144.flat().map(k => lumHex144(ELENCO[k].pele)); return v.reduce((a, b) => a + b, 0) / v.length; };
  if (T === 'peleDupla' && em('12')) ELENCO.b2.pele = ELENCO.b1.pele;
  if (T === 'peleDuplaLimite' && em('12')) tom('b2', () => lumHex144(ELENCO.b2.pele) - lumHex144(ELENCO.b1.pele), PELE_MIX);
  if (T === 'peleQueixa' && em('12')) ELENCO.a1.pele = ELENCO.e2.pele;
  if (T === 'peleQueixaLimite' && em('12')) tom('a1', () => lumHex144(ELENCO.a1.pele) - medT(), 0);
  // HR a HORA (12, "às cinco"): o plano marcado com a hora das nove; sem hora; o céu do meio-dia posto depois da hora; no LIMITE: o céu deslocado 0,0101 num canal
  if (T === 'horaErrada' && em('12') && _hora144) _hora144.h = 'nove';
  if (T === 'horaSem' && em('12')) _hora144 = null;
  if (T === 'horaCeu' && em('12')) { skyMat.uniforms.top.value.set(AMB.campo.top); skyMat.uniforms.hor.value.set(AMB.campo.hor); }
  if (T === 'horaCeuLimite' && em('12') && _hora144) { const c = skyMat.uniforms.top.value; c.r = _hora144.top.r + (_hora144.top.r > 0.5 ? -1 : 1) * (HORA_TOL + 0.0001); }
  // MO a MOEDA SOLTA (18, o close): o disco 0,5 m acima da palma; no LIMITE: subido até 2,001 diâmetros do punho
  const M0 = MOEDAS144[0], subeM = dy => { const U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion); M0.m.position.addScaledVector(U0, dy); M0.m.updateMatrixWorld(true); };
  const rM = () => { const a = SPx(ptAdereco(M0, 60, 60)), h = SPx(maoW('e1', -1)); return Math.hypot(a[0] - h[0], a[1] - h[1]) / (diamMoeda144(M0) || 1); };
  if (T === 'moedaSolta' && em('18') && visivel(M0.m)) subeM(0.5);   // (0,15 m não bastava: no close de 2,5 m o disco tem ~0,16 m de diâmetro na tela)
  if (T === 'moedaSoltaLimite' && em('18') && visivel(M0.m)) { const P0 = M0.m.position.clone(), f = dy => { M0.m.position.copy(P0); M0.m.updateMatrixWorld(true); subeM(dy); return rM(); };
    const [, hi] = bis(f, MOEDA_DIAM + 0.001, 0, 0.3); f(hi); }
  // GM [rev 5] o 'todo mundo' do 26b: e1 de mão vazia (a moeda dele some, como no bug da r4); a palma fechada; no LIMITE: a moeda de e1 subida até 2,001 diâmetros do punho
  if (em('26b')) { const iE = _moedas144.findIndex(o => o.k === 'e1');
    if (T === 'grupoSemMoeda' && iE >= 0) { _moedas144[iE].A.m.visible = false; _moedas144.splice(iE, 1); }
    if (T === 'grupoPalmaFechada' && _pose.e1) _pose.e1.concha = false;
    if (T === 'grupoMoedaLimite' && iE >= 0) { const ME = _moedas144[iE].A, P0 = ME.m.position.clone(), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion);
      const f = dy => { ME.m.position.copy(P0).addScaledVector(U0, dy); ME.m.updateMatrixWorld(true); const a = SPx(ptAdereco(ME, 60, 60)), h = SPx(maoW('e1', _moedas144[iE].sd)); return Math.hypot(a[0] - h[0], a[1] - h[1]) / (diamMoeda144(ME) || 1); };
      const [, hi] = bis(f, MOEDA_DIAM + 0.001, 0, 0.3); f(hi); } }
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
