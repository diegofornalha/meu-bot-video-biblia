// ═════════ [153] LUGARES (longe de tudo o que é herdado: x ≥ 3000) ═════════
const HAR = 3000, RD = 3400, SIQ = 3800, BET = 4200, NEG = 4600;
// o chão de cada lugar (300 × 300 m: a borda some na névoa, nunca uma faixa de céu entre o chão e o morro) — cada um com TEXTURA (regra 94: nada de chão morto)
{ const chao = (x, cor, f) => add(scene, new THREE.Mesh(box(300, 0.06, 300), toon('#ffffff', { map: f(cor) })), x, 0, -100, 0);
  chao(HAR, '#d6bc86', c => terraTx(c, 60)); chao(RD, '#b8c070', c => capim(c, 70)); chao(SIQ, '#a8bc66', c => capim(c, 70)); chao(BET, '#b2b872', c => capim(c, 70)); chao(NEG, '#e4c68c', c => chaoTx(c, 60)); }
// ——— HARÃ: a casa do pai (barro, larga: as quinas fora dos quadros), a pilha dos BENS (jarros de barro, tapetes enrolados e um baú), palmeiras e a aldeia ao longe ———
const CASA_H = [HAR - 1.2, -5.2, 9.0, 2.6, 3.4, '#e2c89a'];
casa(CASA_H[0], CASA_H[1], CASA_H[2], CASA_H[3], CASA_H[4], CASA_H[5]);
const PORTA_H = add(scene, new THREE.Mesh(box(1.1, 2.0, 0.05), new THREE.MeshBasicMaterial({ color: '#5a3a24' })), HAR - 3.9, 1.0, CASA_H[1] + CASA_H[4] / 2 + 0.03, 0);
CASAS_A.push(CASA_H, [HAR - 3.9, CASA_H[1] + CASA_H[4] / 2 + 0.03, 1.1, 2.0, 0.05]);
palmeira(HAR + 6.5, -7.5, 5.2); palmeira(HAR - 8.5, -9.0, 4.8); aldeia(HAR + 14, -34, 1.0, 5); morros(HAR, -85, 6, 200);
const BENS = new THREE.Group(); scene.add(BENS); const BENS_P = V3(HAR + 1.15, 0, -2.0);   // os bens atrás, à direita de Abrão (junto da parede da casa)
{ const jarro = (x, z, s, cor) => { const pts = [[0, 0], [0.14, 0.01], [0.2, 0.12], [0.21, 0.26], [0.15, 0.4], [0.08, 0.46], [0.09, 0.52], [0.0, 0.52]].map(([a, b]) => new THREE.Vector2(a * s, b * s));
    add(BENS, new THREE.Mesh(new THREE.LatheGeometry(pts, 18), toon(cor)), BENS_P.x + x, 0.03, BENS_P.z + z, 0.012); };
  jarro(-0.55, -0.05, 1.15, '#b8683a'); jarro(-0.2, 0.12, 0.95, '#c88a4a'); jarro(0.62, 0.05, 1.05, '#a85a34');
  const tap = (x, z, cor, cor2) => { const t = textura(cor, g => { g.fillStyle = cor2; for (let i = 0; i < 6; i++) g.fillRect(i * 90, 0, 36, 512); }, 1); const m = add(BENS, new THREE.Mesh(cil(0.11, 0.11, 0.9, 14), toon('#ffffff', { map: t })), BENS_P.x + x, 0.14, BENS_P.z + z, 0.012); m.rotation.z = Math.PI / 2; };
  tap(0.2, -0.12, '#c8402a', '#f2d68a'); tap(0.25, 0.12, '#3d6fa6', '#f2e6c8');
  add(BENS, new THREE.Mesh(box(0.62, 0.36, 0.4), toon('#8a5a34')), BENS_P.x + 0.22, 0.4, BENS_P.z - 0.02, 0.015);   // o baú (a face maior virada para a câmera: regra 101)
  add(BENS, new THREE.Mesh(box(0.66, 0.06, 0.44), toon('#6a4228')), BENS_P.x + 0.22, 0.61, BENS_P.z - 0.02, 0.01); }
// ——— a ESTRADA (do 08 ao 11): o caminho de terra ao longo de x, arbustos, colinas e, ao longe à direita, os morros de Canaã ———
estrada(RD - 60, RD + 60, -0.4, 2.6); estrada(HAR - 30, HAR + 30, -0.4, 2.2);
for (const [dx, dz, s] of [[-7, -6, 1.2], [5, -7.5, 1.0], [11, -5, 1.1], [-12, -4, 0.9], [17, -9, 1.2]]) arbusto(RD + dx, dz, s);
oliveira(RD + 9, -11, 1.0); oliveira(RD - 9, -13, 1.1); morros(RD, -80, 6, 200);
// ——— SIQUÉM: o CARVALHO DE MORÉ (tronco grosso, copa larga e escura: a árvore grande que se reconhece), a ALDEIA dos cananeus à direita (casas de barro de teto
//     plano, perto o bastante para se ver que é gente morando), o lugar do 1º ALTAR à direita do carvalho ———
const CARV = V3(SIQ - 0.6, 0, -2.6), CARV_S = 0.65;
const CARVALHO = grupoCen('carvalho', [[V3(CARV.x, 0, CARV.z), V3(CARV.x + 0.15, 2.7, CARV.z), 0.42]]);
{ const s = CARV_S, G = CARVALHO, tr = toon('#6a4a30'), fo = [toon('#4f7a34'), toon('#5a8a3a'), toon('#467030')];
  add(G, new THREE.Mesh(cil(0.32 * s, 0.46 * s, 2.8 * s, 10), tr), CARV.x + 0.07, 1.4 * s, CARV.z, 0.03).rotation.z = -0.05;
  for (const [a, l] of [[0.9, 1.3], [-0.8, 1.2], [0.2, 1.0]]) { const b = add(G, new THREE.Mesh(cil(0.09 * s, 0.16 * s, l * s, 8), tr), CARV.x + Math.sin(a) * l * 0.45 * s, (2.6 + Math.cos(a) * l * 0.45) * s, CARV.z, 0.02); b.rotation.z = -a; }
  for (const [dx, dy, dz, r, i] of [[0, 3.9, 0, 1.4, 0], [-1.0, 3.4, 0.2, 1.0, 1], [1.0, 3.5, 0.1, 1.05, 2], [-0.5, 4.6, -0.2, 0.95, 1], [0.55, 4.5, -0.3, 1.0, 0], [0, 3.2, 0.7, 0.9, 2]])
    add(G, new THREE.Mesh(esfera(r * s, 16, 12), fo[i]), CARV.x + dx * s, dy * s, CARV.z + dz * s, 0.035).scale.set(1.15, 0.85, 1.0); }
const CASAS_SIQ = [[SIQ + 15.5, -15.5, 3.2, 2.6, 2.8, '#e8d4ac'], [SIQ + 20.6, -17.5, 3.0, 3.0, 2.6, '#efe0c0'], [SIQ + 23.0, -15.0, 3.0, 2.7, 2.6, '#f2e6cc']];   // (à direita e ao fundo: fora dos quadros do altar e dos closes)
for (const c of CASAS_SIQ) { casa(...c); CASAS_A.push(c); }
aldeia(SIQ + 24, -40, 1.0, 5); morros(SIQ, -85, 6, 200); arbusto(SIQ - 6.5, -7.5, 1.2);
// ——— as MONTANHAS a leste de Betel: os montes perto (o caminho entre eles), BETEL ao longe à ESQUERDA e AI ao longe à DIREITA (casinhas no alto), a TENDA e o 2º ALTAR ———
const MONTE_B = toon('#8aa65e');
for (const [dx, dz, rx, ry] of [[-26, -42, 20, 11], [0, -55, 24, 15], [26, -44, 19, 10], [-50, -60, 26, 16], [52, -58, 26, 15]]) add(scene, new THREE.Mesh(elipG(rx, ry, 12), MONTE_B), BET + dx, 0, dz, 0);
aldeia(BET - 7.0, -36, 0.9, 2); aldeia(BET + 4.6, -36, 0.9, 2);   // BETEL (à esquerda) e AI (à direita), no pé dos montes
morros(BET, -95, 6, 220);
const TENDA_C = V3(BET - 0.6, 0, -2.9), TENDA_R = 1.55, TENDA_HM = 2.05;   // a tenda: pirâmide de pano listrado (de 093) que SOBE pelo mastro quando Abrão puxa a corda
const TENDA = new THREE.Group(); scene.add(TENDA); TENDA.position.copy(TENDA_C);
{ const pano = textura('#e0cfa4', g => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? 'rgba(120,60,30,.38)' : 'rgba(255,245,220,.2)'; g.fillRect(i * 64, 0, 64, 512); } }, 1);
  const m = add(TENDA, new THREE.Mesh(new THREE.ConeGeometry(TENDA_R, TENDA_HM, 4, 1), toon('#ffffff', { map: pano })), 0, TENDA_HM / 2, 0, 0.04); m.rotation.y = Math.PI / 4;
  const p = add(TENDA, new THREE.Mesh(new THREE.CircleGeometry(0.5, 3), new THREE.MeshBasicMaterial({ color: '#4a3020' })), 0, 0.36, TENDA_R * 0.72 + 0.02, 0); p.rotation.z = Math.PI / 2; p.scale.set(1, 0.8, 1); }
const MASTRO = add(scene, new THREE.Mesh(cil(0.035, 0.045, TENDA_HM + 0.25, 8), toon('#7a5434')), TENDA_C.x, (TENDA_HM + 0.25) / 2, TENDA_C.z, 0.012);
const CORDA = add(scene, new THREE.Mesh(cil(0.012, 0.012, 1, 6), toon('#c8a46a')), 0, -9, 0, 0);
const ESTACA_TOPO = V3(TENDA_C.x - 0.89, 0.72, TENDA_C.z + 0.85);   // a ESTACA onde Abrão amarra a corda (18): à direita dele, no alcance do braço RETO e baixo (o cotovelo nunca dobra para dentro: C1/regra 48)
const ESTACA = add(scene, new THREE.Mesh(cil(0.03, 0.04, ESTACA_TOPO.y, 6), toon('#7a5434')), ESTACA_TOPO.x, ESTACA_TOPO.y / 2, ESTACA_TOPO.z, 0.01); ESTACA.visible = false;
for (const [dx, dz] of [[-9, -6], [7.5, -7], [12, -4]]) arbusto(BET + dx, dz, 1.0);
// ——— o NEGUEBE: areia clara, dunas baixas e pedras; nada verde ———
const DUNA = toon('#e8cc90');
for (const [dx, dz, rx, ry] of [[-20, -30, 16, 3.2], [6, -38, 20, 4.0], [28, -28, 14, 2.8], [-4, -60, 30, 6], [40, -55, 26, 5]]) add(scene, new THREE.Mesh(elipG(rx, ry, 9), DUNA), NEG + dx, 0, dz, 0.02);
for (const [dx, dz, r, i] of [[-6, -5, 0.5, 1], [7, -6.5, 0.7, 2], [13, -4, 0.45, 3], [-12, -8, 0.6, 0]]) rocha(NEG + dx, dz, r, i);
estrada(NEG - 60, NEG + 60, -0.4, 2.4);
// ——— os ALTARES (pedras do campo empilhadas: 4 + 3 + 2) e a PILHA de onde Abrão tira as pedras (uma rocha baixa com as pedras soltas em cima) ———
const PEDRA_GEO = new THREE.DodecahedronGeometry(0.2, 0), PEDRA_A = [toon('#a8a49a'), toon('#9a958a'), toon('#b4ae9e'), toon('#8e8a80')];
const ALTAR_SLOTS = [[-0.45, 0.14], [-0.15, 0.14], [0.15, 0.14], [0.45, 0.14], [-0.3, 0.41], [0, 0.41], [0.3, 0.41], [-0.15, 0.68], [0.15, 0.68]];   // (dx, y) de cada pedra
function mkAltar(C) { const G = new THREE.Group(); scene.add(G); const ps = ALTAR_SLOTS.map(([dx, y], i) => { const m = add(G, new THREE.Mesh(PEDRA_GEO, PEDRA_A[i % 4]), C.x + dx, y, C.z + (i % 2 ? 0.03 : -0.02), 0.025); if (i === 8) m.scale.set(1.05, 0.7, 1.0); else m.scale.set(1.35, 0.68, 1.1); m.rotation.y = rnd(i * 2.7) * 2; return m; });
  return { G, ps, C }; }
function mkPilha(C) { const G = new THREE.Group(); scene.add(G); const base = add(G, new THREE.Mesh(new THREE.DodecahedronGeometry(0.34, 0), PEDRA_A[3]), C.x, 0.22, C.z, 0.03); base.scale.set(1.3, 0.95, 1.0);   // (a rocha da pilha na altura das mãos baixas: 0,54 m; a pedra em cima fica na altura do alto do altar, 0,68)
  return { G, C, topo: V3(C.x, 0.54, C.z) }; }
const ALTAR1_C = V3(SIQ + 3.6, 0, 6.5), PILHA1_C = V3(SIQ + 2.6, 0, 6.5);   // (atrás das câmeras do 13v/14/15: o lugar do altar nunca aparece vazio antes)
const ALTAR2_C = V3(BET + 3.4, 0, -1.2), PILHA2_C = V3(BET + 2.4, 0, -1.2);
const ALTAR1 = mkAltar(ALTAR1_C), ALTAR2 = mkAltar(ALTAR2_C), PILHA1 = mkPilha(PILHA1_C), PILHA2 = mkPilha(PILHA2_C);
const PEDRA_MAO = add(scene, new THREE.Mesh(PEDRA_GEO, PEDRA_A[2]), 0, -9, 0, 0.025); PEDRA_MAO.scale.set(1.05, 0.7, 1.0);   // (a última pedra é a MENOR: cabe entre as mãos com os cotovelos junto do corpo) a pedra que anda NAS MÃOS (de cima da pilha até o altar)
// as LUZES de Deus: o pool 'd' (quente, peças ALONGADAS em diagonal, nunca redondas) e as manchas de luz deitadas NO CHÃO (alfa zero na borda: regra 140)
POOLS.d = mkPool(40, [255, 228, 150]);
const CHAO_LUZ = Array.from({ length: 10 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 220, 120))); m.rotation.x = -Math.PI / 2; m.visible = false; scene.add(m); return m; });
