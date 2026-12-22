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

