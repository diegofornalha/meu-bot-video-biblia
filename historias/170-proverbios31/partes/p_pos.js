// ═════════ [170] Provérbios 31: posições, adereços e efeitos próprios (a ROCA, o FUSO e o fio, o fardo de LÃ E LINHO, a caixinha de RUBIS, o VASO com a flor
//   que murcha, o contraluz da oração) ═════════
// ——— a casa (a sala da 121): a mulher trabalha em MK, diante do banquinho (agora 0,55 m: as mãos chegam ao fuso de pé no copinho); a ROCA de pé à ESQUERDA dela;
//     o fardo de lã e linho na ponta esquerda da MESA (ela "vai lá" e pega em MW); o marido à direita da mesa (MR) ou junto dela (MR2) ———
const MW = [KX + 2.55, -0.9];                      // diante da ponta esquerda da mesa (onde está o fardo)
const MR = [KX + 3.2, -0.75], MR2 = [KX + 2.75, -1.0];
const ROCA_DX = 0.43, ROCA_DZ = 0.06;   // [r2 · 3º] (era 0,37: nos planos abertos 06 e 09 o tufo ficava a 2,2–2,4% da cabeça)   // [170 r2 · 2º] a roca MAIS BAIXA (1,0 m) e de volta para perto dela: os tufos ficam abaixo do queixo (regra 132 / P7), a roca cabe inteira nos closes e a mão a segura com o braço descendo (não esticado na horizontal)
const ROCA_P = V3(MK[0] - ROCA_DX, 0, MK[1] + ROCA_DZ);   // o pé da roca no chão, à esquerda da mulher
// ——— a ROCA (adereço desenhado, 0,25 × 1,0 m): o tripé de madeira, a haste e o chumaço de lã branca amarrado com a fita azul no alto ———
const PXR170 = 0.0014;   // [r2 · 2º] (era 0,0016: 1,15 m, os tufos na altura da cabeça; agora 1,0 m, os tufos abaixo do queixo)
function desenhaRoca(g) {
  g.lineCap = 'round';
  for (const [x0, x1] of [[90, 24], [90, 156], [90, 90]]) { g.beginPath(); g.moveTo(x0, 640); g.lineTo(x1, 716); g.lineWidth = 20; g.strokeStyle = INK; g.stroke(); g.lineWidth = 11; g.strokeStyle = '#a8743e'; g.stroke(); }   // o tripé
  g.beginPath(); g.moveTo(90, 700); g.lineTo(90, 70); g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); g.lineWidth = 13; g.strokeStyle = '#c8904a'; g.stroke();   // a haste
  const bolas = [[90, 60, 44], [62, 100, 40], [118, 100, 40], [70, 150, 42], [112, 150, 42], [90, 196, 40], [90, 120, 44]];
  for (const [x, y, r] of bolas) _ell(g, x, y, r, r * 0.9, '#fbf8ee', 8);
  for (const [x, y, r] of bolas) _ell(g, x, y, r - 6, r * 0.9 - 6, '#fbf8ee', 0);
  g.beginPath(); g.roundRect(46, 128, 88, 14, 6); g.fillStyle = '#4a74b4'; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();   // a fita
}
const ROCA = mkAdereco(180, 720, desenhaRoca, PXR170);
const ROCA_BASE = [90, 716], ROCA_PEGA = [90, 238], ROCA_LA = [128, 178], COR_ROCA = '#c8904a';   // [170 r2] a pega logo abaixo da lã (a mão alcança a roca mais afastada)
// ——— o FUSO (adereço desenhado, 0,10 × 0,32 m): a haste, o cone de fio já fiado (as listras giram: estado = fase) e o peso redondo (a "rodela") embaixo ———
const PXF = 0.0014;
function desenhaFuso(g, e) { const f = +e || 0;
  g.lineCap = 'round'; g.beginPath(); g.moveTo(35, 8); g.lineTo(35, 224); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); g.lineWidth = 6; g.strokeStyle = '#d8a860'; g.stroke();
  const cone = () => { g.beginPath(); g.moveTo(35, 40); g.quadraticCurveTo(66, 92, 35, 150); g.quadraticCurveTo(4, 92, 35, 40); g.closePath(); };
  cone(); g.fillStyle = '#f2e8cc'; g.fill(); g.save(); cone(); g.clip();
  for (let i = -2; i < 9; i++) { const y = 40 + ((i * 16 + f * 16) % 128 + 128) % 128; g.strokeStyle = 'rgba(176,140,80,.75)'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, y); g.lineTo(70, y - 10); g.stroke(); }
  g.restore(); cone(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  _ell(g, 35, 192, 30, 10, '#a0522d', 6); _ell(g, 35 + 14 * Math.cos(f * 1.6), 190, 5, 3, '#e8b878', 0);   // a rodela (a pinta clara gira)
}
const FUSO = mkAdereco(70, 232, desenhaFuso, PXF);
const FUSO_TOPO = [35, 6], FUSO_PEGA = [35, 26], FUSO_BASE = [35, 230], COR_FUSO = '#e8c890';
// ——— o FARDO de lã e linho (adereço desenhado, 0,42 × 0,27 m): o chumaço de lã branca e a meada dourada de linho, juntos ———
function desenhaLalinho(g) {
  for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(184, 92 + i * 2, 62 - i * 10, 52 - i * 8, 0.25 * i, 0, 7); g.lineWidth = 16 - i * 3; g.strokeStyle = INK; g.stroke(); g.lineWidth = 9 - i * 2; g.strokeStyle = ['#e0b44a', '#d4a33a', '#eac060'][i]; g.stroke(); }   // a meada de linho
  for (let i = 0; i < 7; i++) { const a = 0.6 + i * 0.4; g.beginPath(); g.moveTo(184 + 40 * Math.cos(a), 94 + 34 * Math.sin(a)); g.lineTo(184 + 60 * Math.cos(a), 94 + 50 * Math.sin(a)); g.lineWidth = 3; g.strokeStyle = 'rgba(150,100,30,.8)'; g.stroke(); }   // [r2] as voltas do linho
  const bolas = [[56, 86, 40], [92, 62, 40], [96, 112, 40], [130, 90, 38], [60, 128, 34]];
  for (const [x, y, r] of bolas) _ell(g, x, y, r, r * 0.9, '#fbf8ee', 8);
  for (const [x, y, r] of bolas) _ell(g, x, y, r - 6, r * 0.9 - 6, '#fbf8ee', 0);
  // [r2] a TEXTURA da lã: cachinhos (arcos curtos) e fios soltos saindo das bordas (lã de verdade, não nuvem lisa)
  g.lineCap = 'round';
  for (const [x, y, r] of bolas) for (let i = 0; i < 4; i++) { const a = i * 1.7 + x * 0.05, rr = r * 0.45; g.beginPath(); g.arc(x + rr * Math.cos(a), y + rr * 0.8 * Math.sin(a), 7, a, a + 2.4); g.lineWidth = 3; g.strokeStyle = '#c9bfa8'; g.stroke(); }
  for (const [x0, y0, x1, y1] of [[18, 92, 4, 84], [20, 120, 6, 128], [70, 22, 64, 8], [110, 24, 118, 10], [150, 70, 162, 60], [40, 150, 30, 162]]) { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2 + 4, (y0 + y1) / 2 - 4, x1, y1); g.lineWidth = 3; g.strokeStyle = '#d8cfbd'; g.stroke(); }
}
const LALINHO = mkAdereco(260, 170, desenhaLalinho, 0.0019);   // [170 r2] 0,49 × 0,32 m: levado por UMA mão, pela borda, AO LADO dela (sem braço cruzando: regras 77/P6)
const LAL_PEGA = [[24, 106], [236, 110]], LAL_BASE = [130, 166], LAL_TOPO = [130, 22], COR_LAL = '#fbf8ee';
const LAL_FIO = [20, 112];   // [r2] de onde sai a mecha que ela puxa (a borda esquerda do chumaço)
const MW10 = [KX + 2.55, -1.0];                     // [170 r2] onde ela fica no 10/11: o fardo fica à DIREITA dela, na mesa
const LAL_MESA = V3(MW10[0] + 0.75, MESA_T.h + 0.004, -1.25);   // o fardo na mesa, 0,75 m à direita dela (a borda esquerda ao alcance da mão direita esticada: a mecha puxada dali até o lado dela fica comprida)
// ——— [170 r2] a MECHA de lã que ela puxa do fardo (desfiar): uma faixa fofa que afina, com fios, do fardo (A) até a ponta (B); desenhada de novo pelo comprimento ———
const PXMECHA = 0.0016;
function desenhaMecha(g, e) { const L = Math.max(16, +e || 16), Y = 40;
  g.lineCap = 'round'; g.lineJoin = 'round';
  const borda = s => { g.beginPath(); g.moveTo(0, Y - 13 * s); for (let x = 0; x <= L; x += 8) { const w = lerp(13, 4, x / L) * s; g.lineTo(x, Y - w + 2 * Math.sin(x * 0.4)); } for (let x = L; x >= 0; x -= 8) { const w = lerp(13, 4, x / L) * s; g.lineTo(x, Y + w + 2 * Math.cos(x * 0.37)); } g.closePath(); };
  borda(1.25); g.fillStyle = INK; g.fill(); borda(1); g.fillStyle = '#fbf8ee'; g.fill();
  for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(2, Y + i * 4); for (let x = 0; x <= L; x += 10) g.lineTo(x, Y + i * lerp(4, 1.2, x / L) + 1.5 * Math.sin(x * 0.5 + i)); g.lineWidth = 1.6; g.strokeStyle = '#c9bfa8'; g.stroke(); }
  _ell(g, L, Y, 11, 9, '#fbf8ee', 4); }   // o tufinho da ponta
const MECHA = mkAdereco(360, 80, desenhaMecha, PXMECHA);
// põe a mecha de A até B (no plano da câmera)
function mecha(A, Bp, luzc) { const R0 = V3(1, 0, 0).applyQuaternion(cam.quaternion), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), d = Bp.clone().sub(A), dx = d.dot(R0), dy = d.dot(U0);
  const Lpx = Math.min(340, Math.max(16, Math.round(Math.hypot(dx, dy) / PXMECHA / 4) * 4)), rot = Math.atan2(dy, dx);
  const C = A.clone().addScaledVector(R0, Math.cos(rot) * 180 * PXMECHA).addScaledVector(U0, Math.sin(rot) * 180 * PXMECHA);
  poeAdereco(MECHA, C, luzc, String(Lpx), rot); return MECHA; }
// ——— o FIO (da lã da roca até o topo do fuso): uma vareta fininha clara ———
const FIO = new THREE.Mesh(box(0.007, 0.007, 1), new THREE.MeshBasicMaterial({ color: '#fff8e4' })); FIO.visible = false; FIO.renderOrder = 3; scene.add(FIO);
function fioRF(A, Bp, k = 1) { const d = Bp.clone().sub(A), L = d.length(); FIO.visible = true; FIO.position.copy(A).addScaledVector(d, 0.5); FIO.scale.set(k, k, L); FIO.lookAt(Bp); FIO.updateMatrixWorld(); }   // [r2] k: a espessura (o fio fica esticado e visível só enquanto ela segura o fuso)
// ——— o COPINHO de barro no banquinho, onde o fuso fica de pé ———
const COPO_DX = 0.30;   // [170 r2] o copinho a 0,33 m do meio (era 0,26; 0,36 ficava fora do alcance com a câmera alta): a mão direita pega o fuso com o braço quase reto, o cotovelo embaixo do ombro (P6)
const COPO = add(scene, new THREE.Mesh(cil(0.05, 0.04, 0.08, 14), toon('#b8643a')), BANQ.x + COPO_DX, BANQ.h + 0.04, BANQ.z, 0.01); COPO.visible = false;   // na ponta direita do banquinho: a mão que pega o fuso fica fora da linha do ombro (regra 4)
const FUSO_COPO = V3(BANQ.x + COPO_DX, BANQ.h + 0.03, BANQ.z);   // onde a base do fuso fica pousada (dentro do copinho)
// ——— a caixinha de RUBIS (3D): a caixa de madeira aberta, forrada de pano escuro, com as pedras vermelhas facetadas ———
const RUBIS = new THREE.Group(); scene.add(RUBIS); RUBIS.visible = false;
{ add(RUBIS, new THREE.Mesh(box(0.3, 0.09, 0.2), toon('#7a4a2a')), 0, 0.045, 0, 0.012);
  add(RUBIS, new THREE.Mesh(box(0.27, 0.02, 0.17), toon('#2a1a3a')), 0, 0.085, 0, 0);
  const tampa = add(RUBIS, new THREE.Mesh(box(0.3, 0.2, 0.025), toon('#8a5a30')), 0, 0.19, -0.11, 0.012); tampa.rotation.x = -0.25;
  for (let i = 0; i < 7; i++) { const r = add(RUBIS, new THREE.Mesh(new THREE.OctahedronGeometry(0.034, 0), toon(i % 3 ? '#d0203a' : '#e8304a')), -0.1 + (i % 4) * 0.066, 0.115 + (i > 3 ? 0.02 : 0), (i > 3 ? -0.03 : 0.04), 0.006); r.rotation.set(0.4 * i, 0.7 * i, 0.2); } }
const RUBIS_P = V3(BANQ.x + 0.05, BANQ.h, BANQ.z);
// ——— o VASO com a FLOR (3D, no banquinho à esquerda): a haste verde e a flor (cinco pétalas rosadas e o miolo amarelo); murcha = a haste curva, as pétalas
//     perdem a cor e CAEM no banquinho ———
const VASO = new THREE.Group(); scene.add(VASO); VASO.visible = false;
const VASO_P = V3(BANQ.x - 0.32, BANQ.h, BANQ.z);   // [r2] na ponta ESQUERDA do banquinho (a haste murcha cai para FORA, longe do corpo dela)
const FLOR = new THREE.Group(), PETALAS = [], MIOLO = new THREE.Mesh(esfera(0.03, 12, 8), toon('#f2c230'));
{ add(VASO, new THREE.Mesh(cil(0.06, 0.045, 0.13, 14), toon('#4a7ab0')), 0, 0.065, 0, 0.01);   // o vaso azul
  add(VASO, new THREE.Mesh(cil(0.062, 0.062, 0.02, 14), toon('#3a5a8a')), 0, 0.13, 0, 0.008);
  FLOR.position.set(0, 0.13, 0); VASO.add(FLOR);
  add(FLOR, new THREE.Mesh(cil(0.007, 0.009, 0.3, 6), toon('#4e8a3a')), 0, 0.15, 0, 0.006);
  const folha = add(FLOR, new THREE.Mesh(elipG(0.05, 0.012, 0.022), toon('#5a9a44')), 0.035, 0.12, 0, 0.005); folha.rotation.z = 0.5;
  add(FLOR, MIOLO, 0, 0.3, 0.012, 0.006);
  for (let i = 0; i < 5; i++) { const a = i * 2 * Math.PI / 5, p = add(VASO, new THREE.Mesh(elipG(0.045, 0.03, 0.012), toon('#e86a9a')), 0, 0, 0, 0.006); p.userData.a = a; PETALAS.push(p); } }
// a flor de k = 0 (viva) a 1 (murcha: a haste curva para a direita, a cor some); q = quanto as pétalas já caíram (0..1). As pétalas são filhas do VASO (o vaso só gira em y:
//   o "para baixo" delas é o do mundo) e caem até o tampo do banquinho (y = 0 do vaso), ao lado do vaso
let FLOR_ANG = 0.9, FLOR_FI = 1.1;   // [r2 · 3º] (era 1,0 e só de lado: no 21 a cabeça murcha saía pela borda esquerda)   // [r2 · 3º] FLOR_FI: o quanto a cabeça murcha cai para a FRENTE (para a câmera) em vez de só para a esquerda (0 = só de lado)
let C24 = { dx: 0.1, y0: 8, y1: 6, D0: 3.4, D1: 3.3 };   // [r2 · 3º] a câmera do 24 (era alvo nela e 3,0 → 2,9 m: o cesto erguido, objeto do verbo "faz", saía 3,5% pela borda direita; agora a ≥ 7% da borda)
let C21 = { dx: -0.13, y: 0.95, dz: 0.1, y0: 6, y1: 8, D0: 3.2, D1: 3.2, g: 6, fov: 40 };   // [r2 · 3º] (era yaw −30/−28 a 2,9 m: a câmera do lado esquerdo punha o vaso na frente do tronco dela; do lado direito o vaso fica à esquerda do corpo, a haste a ≥ 107 px do tronco, a flor murcha inteira a ≥ 10% da borda e ela inteira no quadro)   // [r2 · 3º] a câmera do 21 (alvo relativo a MK, yaw, distância, ângulo de cima, fov)
function flor(k, q) { VASO.visible = true; VASO.position.copy(VASO_P); VASO.scale.setScalar(1.25);   /* [170] o vaso um pouco maior: a flor em primeiro plano lê como o assunto do 21 */ VASO.rotation.y = Math.atan2(cam.position.x - VASO_P.x, cam.position.z - VASO_P.z); const ang = FLOR_ANG * k;   /* [r2] murcha para a ESQUERDA (para fora) */ const Qf = new THREE.Quaternion().setFromAxisAngle(V3(Math.sin(FLOR_FI), 0, Math.cos(FLOR_FI)), ang); FLOR.quaternion.copy(Qf);   /* [r2 · 3º] o eixo da murcha inclinado: a cabeça cai para a esquerda E para a frente */
  const cor = new THREE.Color('#e86a9a').lerp(new THREE.Color('#9a7458'), k);
  PETALAS.forEach((p, i) => { const a = p.userData.a, qi = clamp(q * 1.6 - i * 0.15), lx = Math.cos(a) * 0.05, ly = 0.3 + Math.sin(a) * 0.05;
    const pv = V3(lx, ly, 0).applyQuaternion(Qf), x0 = pv.x, y0 = 0.13 + pv.y, z0 = pv.z;   // a pétala presa, girando com a haste
    p.material.color.copy(cor); const xf = 0.07 + 0.025 * i, yf = 0.008;   // caem juntas, ao lado do vaso, no tampo
    p.position.set(lerp(x0, xf, qi), lerp(y0, yf, qi * qi), lerp(z0, 0, qi) + 0.014); p.rotation.set(1.3 * qi, 0, a + ang + 2 * qi); });
  MIOLO.material.color.set(new THREE.Color('#f2c230').lerp(new THREE.Color('#8a6a3a'), k)); VASO.updateMatrixWorld(true); }
const _florP0 = () => VASO.localToWorld(V3(0, 0.43, 0.012));   // o miolo da flor viva (onde ela começa)
const florTopo = () => MIOLO.getWorldPosition(new THREE.Vector3());
const petalasC = () => { const c = V3(0, 0, 0); PETALAS.forEach(p => c.add(p.getWorldPosition(new THREE.Vector3()))); return c.multiplyScalar(1 / PETALAS.length); };
// ——— o contraluz da oração (de 164, aprovado): luz quente ATRÁS do cartão, saindo pelas bordas do corpo; nunca disco, nunca sobre a cabeça ———
function contraluz(k, o) { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, 640), 0.35), s = cards[k].m.scale.x; glowT('p', P.x, P.y, P.z, 1.9 * s, 0.32 * o, 3.0 * s); glowT('p', P.x, P.y - 0.2, P.z, 2.6 * s, 0.18 * o, 3.4 * s); }
// ——— a ALDEIA: a mulher na soleira (MD); o banco de pedra da porta (BANCO, à direita e à frente dela: o cesto de pães fica nele); o aflito à ESQUERDA, a viúva à DIREITA ———
const MD = [PORTA_M.x, -1.95];                         // na soleira, no MEIO da porta (02, 25): o batente longe da cabeça (regra 109)
// a caridade acontece DENTRO da casa (14–17: a sala não tem arestas na altura das cabeças): o aflito chega pela esquerda, diante do banquinho; a viúva à direita;
//   o BANCO (de 081) fica na sala, diante da mesa (o cesto de pães pousado nele), e só aparece de 16 a 24
const POBRE_P = [KX + 3.35, -0.55], M14 = [KX + 2.4, -0.55],   // [r2 · 2º] o aflito à DIREITA dela (era KX + 1,45, à esquerda: o corte 15→16 trocava o lado dela na tela)
  V16 = [KX + 3.5, -0.9],   // o aflito 0,95 m à esquerda dela (à frente do banquinho); a viúva 0,95 m à direita (as cabeças com vão: regras 188/193)
  MB = [BANCO[0] - 0.6, BANCO[1]];   // MB: à ESQUERDA do banco (a amostra +0,2 m fica fora dele)
// os vizinhos diante da porta (18, 19, 23, 25) e a roda da rua (03, 04)
const LV = { a1: [AX - 0.2, -1.05], v1: [AX + 0.55, -0.45], v2: [AX + 1.6, -0.5], a3: [AX + 2.3, -1.2], a2: [AX - 0.85, -0.45], marido: [AX + 1.75, -1.75] };
// a ESTRADA (x = 400: o campo aberto, sem quinas de casa atrás das cabeças — regra 109): a vizinhança na beira da estrada (02–04, 18, 19) e o público do fim (25)
const ME = [GX + 0.2, -0.2], LE = { a1: [GX - 0.55, 0.45] };   // [r2] a vizinha do 02 mais perto dela: o 02 fica mais fechado que o fim do 01 (regra 78)
const L18 = { a1: [GX - 1.05, 0.35], v1: [GX + 0.0, -0.25], v2: [GX + 1.05, 0.35] }, L19 = { a1: [GX - 0.7, 0.35], mulher: [GX + 0.65, 0.0] };
const ME25 = [GX, 3.3], LV25 = { marido: [GX - 0.95, 2.75], pobre: [GX + 0.95, 2.75], a1: [GX - 0.7, 0.0], viuva: [GX + 0.7, 0.0], v1: [GX - 1.6, -1.6], v2: [GX + 1.6, -1.6] };   // [170 r2 · 2º] a RODA de seis atrás dela, em três fileiras (câmera do alto, 27°: cada fileira com as cabeças acima das da frente, nos vãos): logo atrás, o marido (à ESQUERDA dela, como no 23/24) e o aflito; depois a vizinha e a viúva (os quatro de palma estendida para ela); atrás, as duas vizinhas (mão no peito) (disposição achada por busca: 0 erros da AUDIT, ela com 26,8% da altura)
let G25 = 27, EXT25 = ['marido', 'pobre', 'a1', 'viuva'];   // [r2 · 2º] quatro estendem a palma para cima para ela (acima da cintura); as duas do fundo, a mão no peito   // [170 r2] o ângulo de cima da câmera do 25
const L23 = { marido: [GX - 0.52, 1.3], mulher: [GX + 0.52, 1.3] };   // [170 r2] 23 e 24 na ESTRADA (sem roca, fuso, fio e vaso no quadro): o marido à esquerda dela
const CESTO_BX = BANCO[0] - 0.25;   // o cesto na ponta esquerda do banco (ao alcance dela)
const LR = { a1: [GX - 0.85, 0.5], v1: [GX + 0.85, 0.5], a2: [GX + 0.08, -1.9] };   // a roda: dois na frente, o terceiro atrás, no vão entre as cabeças
// a câmera: alvo, yaw (graus), distância (da câmera ao alvo), ângulo de cima (graus), fov — com o movimento de a até b
const cc = (t, a, b, al, y0, y1, D0, D1, g0, g1, fov, fov1 = fov) => { const r = x => x * Math.PI / 180; camMove(t, a, b, pos(al, y0, D0 * Math.cos(r(g0)), D0 * Math.sin(r(g0))), pos(al, y1, D1 * Math.cos(r(g1)), D1 * Math.sin(r(g1))), al, al, fov, fov1); };
// poses próprias
const PANO_M = { ...SOLTO_O, ...ikBaixo(-1, 247, 685), ...ikBaixo(1, 353, 685) };   // o pano dobrado nas duas mãos, à frente das coxas, os braços quase retos (o cotovelo não abre: regras 4/197) (cada mão do SEU lado do meio)
const dobra = t => { const s = 7 * Math.sin(t * 3.2); return { ...SOLTO_O, ...ikBaixo(-1, 247 + s, 685), ...ikBaixo(1, 353 - s, 685) }; };   // dobrando: as mãos se aproximam e se afastam
const PALMA_ME = { ...SOLTO_O, ...ikBaixo(-1, 90, 560), concha: 'e' };   // [r2] (era u 125: o cotovelo entrava no tronco)   // a palma para cima, para quem está à ESQUERDA da tela
const PALMA_MD = { ...SOLTO_O, ...ikBaixo(1, 510, 560), concha: 'd' };   // [r2] (era u 475)    // … à DIREITA
// a mão sobe para a ORAÇÃO girando o antebraço em volta do cotovelo, que fica BAIXO e junto do corpo (nem quadril nem "T", e o cotovelo não troca de lado)
const ikPerto = (sd, u, v, E) => { const r = [1, -1].map(q => ikRamo(sd, u, v, q)), d = r.map(x => { const c = bracoPos({ ...SOLTO_O, ...x }, sd).cot; return Math.hypot(c[0] - E[0], c[1] - E[1]); }); return d[0] <= d[1] ? r[0] : r[1]; };
const oraK = k => { if (k <= 0) return { ...SOLTO_O }; if (k >= 1) return { ...ORA }; const th = sm(k) * 2.1, o = { ...SOLTO_O };
  for (const sd of [-1, 1]) { const E = [300 + sd * 118, 572]; Object.assign(o, ikPerto(sd, E[0] - sd * 118 * Math.sin(th), E[1] + 118 * Math.cos(th), E)); } return k > 0.45 ? { ...o, ora: true } : o; };
const LOUVA_E2 = { ...SOLTO_O, ...ikBaixo(-1, 150, 545), concha: 'e' }, LOUVA_D2 = { ...SOLTO_O, ...ikBaixo(1, 450, 545), concha: 'd' };   // a palma para ela, mais junto do corpo (a roda está ombro a ombro)
// [170] o CONTRALUZ do 22: o mesmo de 164, mas 0,7 m atrás dos ombros (a câmera do 22 é mais alta por causa do friso V2; a luz continua ATRÁS do cartão)
function contraluz170(k, o) { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, 640), 0.7), s = cards[k].m.scale.x; glowT('p', P.x, P.y, P.z, 1.9 * s, 0.32 * o, 3.0 * s); glowT('p', P.x, P.y - 0.2, P.z, 2.6 * s, 0.18 * o, 3.4 * s); }
const PALMAS2 = { ...SOLTO_O, ...ikBaixo(-1, 150, 640), ...ikBaixo(1, 450, 640), concha: true };   // as duas palmas abertas para cima, baixas (admiração: "olha só")
const PERG2 = { ...SOLTO_O, ...ikBaixo(-1, 92, 580), ...ikBaixo(1, 508, 580), concha: true };   // [r2] (era 125/475)   // a PERGUNTA no ar: as duas palmas para cima, abertas para os lados (cotovelos para dentro)
const LOUVA_E = { ...SOLTO_O, ...ikBaixo(-1, 88, 545), concha: 'e' }, LOUVA_D = { ...SOLTO_O, ...ikBaixo(1, 512, 545), concha: 'd' };   // [r2] a palma para cima ESTENDIDA para quem é louvado (era 120/480)
const LA_M = { ...SOLTO_O, ...ikBaixo(-1, 247, 685), ...ikBaixo(1, 353, 685) };   // o chumaço de lã nas duas mãos, à frente do peito
let _apoio170 = [], _obj170 = null;   // [170] os adereços novos pousados ([nome, A, base, y do tampo]) e o objeto do verbo do plano
// o BANCO de 081, na sala, vestido de BAÚ de madeira (tampa mais escura e duas cintas de ferro): o cesto de pães pousa em cima
BANCO_M.material = toon('#9a6438'); add(BANCO_M, new THREE.Mesh(box(0.74, 0.05, 0.34), toon('#7a4a28')), 0, BANCO_H / 2 - 0.02, 0, 0.01);
for (const sx of [-0.22, 0.22]) add(BANCO_M, new THREE.Mesh(box(0.05, BANCO_H - 0.04, 0.32), toon('#4a3a30')), sx, -0.02, 0, 0);
// a câmera que ENQUADRA um grupo: a menor distância D (de 2 a 30 m, passo de 5 cm) em que os pontos de cada pessoa (± 0,5 m, do pé a 1,9 m) ficam em |x| ≤ m e
//   |y| ≤ 0,92 na tela, com o yaw e o ângulo de cima pedidos (calculada uma vez por plano); o plano faz um dolly de k0 → k1 dessa distância
const _fit170 = {};
function ccFit(t, a, b, al, y0, y1, g, fov, pts, m = 0.86, k0 = 1.04, k1 = 1.0, ex = {}) { const key = _cena + '|' + y0 + '|' + g + '|' + JSON.stringify(pts); const yL = ex.yL ?? 0.1, yH = ex.yH ?? 1.9, hw = ex.hw ?? 0.5, mv = ex.mv ?? 0.92;   // [r2] ex: o envelope de cada pessoa (o padrão de sempre: ±0,5 m, do pé a 1,9 m, |y| ≤ 0,92)
  if (!_fit170[key]) { const r = x => x * Math.PI / 180; let D = 2;
    for (; D < 30; D += 0.05) { camAt(pos(al, y0, D * Math.cos(r(g)), D * Math.sin(r(g))), al, fov, false); const Rr = camR(); let ok = true;
      for (const [x, z] of pts) for (const y of [yL, yH]) for (const sg of [-hw, hw]) { const q = proj(x + Rr.x * sg, y, z + Rr.z * sg); if (q[2] >= 1 || Math.abs(q[0]) > m || Math.abs(q[1]) > mv) ok = false; }
      if (ok) break; }
    _fit170[key] = D; }
  const D = _fit170[key]; cc(t, a, b, al, y0, y1, D * k0, D * k1, g, g, fov); }
