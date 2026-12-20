// ═════════ [141] posições, lugares e ajudantes próprios (só construções, adereços e poses JÁ aprovados do motor: nenhum recurso novo de desenho, regra 191) ═════════
Object.assign(SEED, { jesus: 1, homem: 19, irmao: 23, rico: 29, d1: 31, d2: 37 });
// ——— a PRAÇA (x = 800, a de 099/104/118/128/133): a disposição APROVADA da multidão de 099/101/105 (fileiras bem separadas em profundidade, vizinhos a ≥ 1,1 m;
//   regras 35/105/184/195): JESUS na frente, à esquerda; o POVO em duas fileiras atrás dele, à direita, olhando para ele; o HOMEM e o IRMÃO adiantados (o homem
//   "chega" e interrompe; o irmão fica ao lado, um pouco afastado). A parede lisa da casa perto (CASA_J) fica ao fundo
const JP = [AX - 1.6, 10.6];
const arcoJ = (dx, dz) => [JP[0] + dx, JP[1] + dz];
const ARCO = { homem: arcoJ(0.8, -1.4), irmao: arcoJ(1.9, -1.4), povo1: arcoJ(0.25, -4.8), d2: arcoJ(1.35, -4.8), povo2: arcoJ(2.45, -4.8), d1: arcoJ(0.7, -9.0), vizinha: arcoJ(2.0, -9.0) };
const CAMW = (dx = 0, dz = 0, dy = 0) => [[JP[0] + 0.95 + dx, 5.6 + dy, JP[1] + 6.6 + dz], [JP[0] + 0.95 + dx, 0.2, JP[1] - 3.4 + dz]];   // a câmera aberta de 105 (CAM01), relativa a Jesus
const MULT141 = Object.keys(ARCO);
// ——— a PARÁBOLA (dentro da moldura dourada): o CAMPO de 099 (x = 400) já COLHIDO (a terra arada, sem trigo em pé), a CASA do dono (CD, com a porta e a JANELA de 099),
//   os CELEIROS (a construção do celeiro de 099: as mesmas tábuas, o mesmo telhado de duas águas e o vão largo da porta) — o PEQUENO à esquerda da casa e o GRANDE à direita
const X0 = CD[0], ZF = CD[1] + 1.8;   // a casa: o meio e a FACE da frente (z −17,7)
function celeiroEm(x, z, s) { const G = new THREE.Group(); scene.add(G);
  add(G, new THREE.Mesh(box(6.0, 3.0, 4.4), toon('#ffffff', { map: tabuas })), 0, 1.5, 0, 0.04);
  const tel = toon('#9a4a32'); for (const sd of [-1, 1]) { const r = add(G, new THREE.Mesh(box(3.6, 0.14, 4.9), tel), sd * 1.5, 3.62, 0, 0.03); r.rotation.z = -sd * 0.42; }
  const fr = new THREE.Shape(); fr.moveTo(-3.0, 0); fr.lineTo(3.0, 0); fr.lineTo(0, 1.3); fr.closePath();
  for (const sd of [-1, 1]) add(G, new THREE.Mesh(new THREE.ShapeGeometry(fr), toon('#ffffff', { map: tabuas, side: THREE.DoubleSide })), 0, 3.0, sd * 2.2, 0);
  const porta = add(G, new THREE.Mesh(box(2.1, 2.5, 0.05), new THREE.MeshBasicMaterial({ color: '#2e1c10' })), 0.7, 1.25, 2.21, 0);
  G.position.set(x, 0, z); G.scale.setScalar(s); G.updateMatrixWorld(true); G.userData = { s, porta, x, z }; return G; }
const CEL_P = celeiroEm(X0 - 3.8, ZF - 1.1, 0.5);   // o PEQUENO (3,0 × 1,5 m): "meus celeiros" (o velho, que não dá conta)
const CEL_G = celeiroEm(X0 + 5.35, ZF - 2.2, 1.0);   // o GRANDE (6,0 × 3,0 m, o dobro do pequeno), encostado à direita da casa, a frente no alinhamento dela: "outros maiores"
for (const G of [CEL_G]) CASAS_A.push([G.position.x, G.position.z, 6.0 * G.userData.s, 3.0 * G.userData.s, 4.4 * G.userData.s]);   // as quinas deles na AUDIT das arestas (regras 109/120)
CASAS_A.push([CD[0], CD[1], 4.4, 2.9, 3.6]);   // e a casa do dono
const portaW = (G, dx = 0, dy = 0) => G.localToWorld(V3(0.7 + dx, 1.25 + dy, 2.26));   // um ponto da face da PORTA de um celeiro (local → mundo)
// ——— os SACOS de grão: o saco desenhado aprovado (desenhaSacoGrao: pano cru, boca franzida e amarrada, uns grãos dourados na boca — nada de moeda), 0,62 × 0,67 m,
//   sempre de frente para a câmera e APOIADOS (a base de cada um no chão ou no saco de baixo: nada flutua, regra 138). Um pool fixo; cada plano chama sacosEm()
const SACO_PX = 0.0028, SACO_BASE = [110, 228];
const SACOS = Array.from({ length: 12 }, () => mkAdereco(220, 240, g => desenhaSacoGrao(g), SACO_PX));
// a PILHA: 4 em baixo, 3 no meio (sobre as costuras dos de baixo, um pouco atrás), 2 em cima — de frente para a câmera, com o centro da base em B (mundo)
const PILHA9 = [[-0.78, 0, 0], [-0.26, 0, 0], [0.26, 0, 0], [0.78, 0, 0], [-0.52, 0.47, 0.06], [0, 0.47, 0.06], [0.52, 0.47, 0.06], [-0.26, 0.94, 0.12], [0.26, 0.94, 0.12]];
let _sacos141 = [];
function sacosEm(B, forma = PILHA9, luzc = '#ffffff', i0 = 0) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), Bk = V3(0, 0, -1).applyQuaternion(cam.quaternion); Rt.y = 0; Rt.normalize(); Bk.y = 0; Bk.normalize();
  forma.forEach(([dx, y, dz], i) => { const A = SACOS[i0 + i]; if (!A) return; const P = B.clone().addScaledVector(Rt, dx).addScaledVector(Bk, dz); P.y = y + 0.01; ancora(A, ...SACO_BASE, P, luzc); _sacos141.push({ A, y }); }); }
// ——— a MESA farta de 092 (aprovada: tampo com a toalha branca de barra púrpura, pés de madeira, PÃES achatados com cortes na casca, travessas de FRUTAS e UMA jarra:
//   nada de taça erguida, nada de bebedeira) na frente da casa do dono; o RICO fica EM PÉ atrás dela (ninguém senta: regra 196)
const MESA_G = new THREE.Group(); scene.add(MESA_G); MESA_G.visible = false;
const M41 = V3(X0, 0, ZF + 4.5),   // [rev 1] 4,5 m à frente da casa (era 1,55): de baixo, a cabeça do rico e a luz de Deus ficam contra o CÉU (a casa inteira atrás, mais baixa)
   M41_W = 1.2, M41_D = 0.9, M41_Y = 0.8;
{ const madeira = toon('#8a5a30');
  const toalha = textura('#f6f0e2', g => { g.fillStyle = '#7a2a8a'; g.fillRect(0, 400, 512, 70); g.fillStyle = '#e8c050'; g.fillRect(0, 392, 512, 10); }, 1);
  add(MESA_G, new THREE.Mesh(box(M41_W, 0.07, M41_D), toon('#f6f0e2')), M41.x, M41_Y, M41.z, 0.02);
  add(MESA_G, new THREE.Mesh(box(M41_W + 0.04, 0.42, M41_D + 0.04), toon('#ffffff', { map: toalha })), M41.x, M41_Y - 0.2, M41.z, 0.015);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(MESA_G, new THREE.Mesh(box(0.08, M41_Y - 0.4, 0.08), madeira), M41.x + sx * (M41_W / 2 - 0.12), (M41_Y - 0.4) / 2, M41.z + sz * (M41_D / 2 - 0.12), 0.01);
  const paoM = toon('#c8863e'), corte = toon('#f0d090'), prato = toon('#e8e0cc'), uva = toon('#5a2a6a'), roma = toon('#c03a3a'), figo = toon('#7a4a6a'), folha = toon('#5a8a3a');
  const yT = M41_Y + 0.035;
  for (const [dx, dz] of [[-0.4, 0.14], [0.0, 0.22], [0.4, 0.1]]) { add(MESA_G, new THREE.Mesh(cil(0.2, 0.2, 0.02, 20), prato), M41.x + dx, yT + 0.01, M41.z + dz, 0.01);
    const p = add(MESA_G, new THREE.Mesh(esfera(1, 16, 10), paoM), M41.x + dx, yT + 0.07, M41.z + dz, 0.012); p.scale.set(0.16, 0.06, 0.1);
    for (const c of [-0.06, 0, 0.06]) { const k = add(MESA_G, new THREE.Mesh(box(0.012, 0.01, 0.09), corte), M41.x + dx + c, yT + 0.128, M41.z + dz, 0); k.rotation.y = 0.5; } }
  for (const [dx, dz] of [[-0.22, -0.18], [0.22, -0.2]]) { add(MESA_G, new THREE.Mesh(cil(0.24, 0.17, 0.06, 20), toon('#d8b060')), M41.x + dx, yT + 0.03, M41.z + dz, 0.012);
    for (let i = 0; i < 9; i++) add(MESA_G, new THREE.Mesh(esfera(0.035, 8, 6), uva), M41.x + dx - 0.08 + (i % 3) * 0.05, yT + 0.09 + (i / 3 | 0) * 0.035, M41.z + dz + 0.02 * (i % 2), 0.006);
    add(MESA_G, new THREE.Mesh(esfera(0.07, 12, 8), roma), M41.x + dx + 0.1, yT + 0.11, M41.z + dz, 0.01); add(MESA_G, new THREE.Mesh(esfera(0.05, 10, 8), figo), M41.x + dx + 0.02, yT + 0.1, M41.z + dz + 0.1, 0.008);
    const f = add(MESA_G, new THREE.Mesh(esfera(1, 8, 6), folha), M41.x + dx - 0.12, yT + 0.08, M41.z + dz + 0.08, 0.006); f.scale.set(0.07, 0.015, 0.04); }
  { add(MESA_G, new THREE.Mesh(cil(0.07, 0.1, 0.3, 14), toon('#b86a3a')), M41.x + 0.47, yT + 0.15, M41.z - 0.27, 0.012); add(MESA_G, new THREE.Mesh(cil(0.045, 0.06, 0.08, 12), toon('#b86a3a')), M41.x + 0.47, yT + 0.34, M41.z - 0.27, 0.01); } }
const RM = [M41.x + M41_W / 2 + 0.42, M41.z - 0.05];
const RN = [RM[0] + 0.23, RM[1]];   // [rev 1] no 14/15 (depois de comer) ele está um passo mais longe da mesa (0,65 m): ali as costas da luz caem na PAREDE lisa entre a janela e o canto (na janela/porta a borda da coluna lia marrom)   // [rev 1 · "lê vendedor"] o rico AO LADO da mesa (à direita dela, a 0,5 m da ponta), de corpo inteiro: não atrás do tampo
// ——— os FEIXES de trigo colhidos (o feixe 3D de 099, amarrado no meio) EM PÉ na terra arada, à volta da pilha: a colheita "demais"
const FEIXES41 = Array.from({ length: 4 }, () => feixe('T'));
const FEIX_P = [[0.9, 1.3], [-0.25, 1.5], [-0.95, 0.8], [0.35, 2.0]];   // (dx, dz) ATRÁS da pilha (dz > 0 = mais longe da câmera; na tela, o rico fica à esquerda)
let _feixes41 = [];
function feixesEm(B) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), Bk = V3(0, 0, -1).applyQuaternion(cam.quaternion); Rt.y = 0; Rt.normalize(); Bk.y = 0; Bk.normalize();
  FEIXES41.forEach((G, i) => { const [dx, dz] = FEIX_P[i], P = B.clone().addScaledVector(Rt, dx).addScaledVector(Bk, dz); G.visible = true; G.position.set(P.x, 0.36, P.z); G.rotation.set(0, i * 1.3, 0); G.scale.setScalar(1.3); G.updateMatrixWorld(true); _feixes41.push(G); }); }
// ——— os lugares do RICO no campo e as pilhas
const RS = [X0 + 2.0, ZF + 9.5];                 // 09: na terra arada, ao lado da PILHA
// ——— [rev 4 · "colhe" · regras 16/102/138/181/191] o RICO COLHE no 08, num plano FECHADO: uma faixa de TRIGO EM PÉ ainda por colher num canto do campo, longe da pilha
//   (RW: a pilha fica fora do quadro do 08); ele se ABAIXA (o corpo inclinado), pega pela amarração um FEIXE que está em pé no meio do trigo, PUXA-o para cima (o feixe sai
//   do trigo, a base sobe do chão), se endireita com ele na mão e, no 09, junto da pilha, o PÕE em pé ao lado dela (a pilha cresce). O trigo em pé = as MESMAS peças do
//   trigo de 099 (GEO_T/GEO_TE, maduras, com contorno: nenhum desenho novo, regra 191); ele existe em todos os planos da parábola (regra 181) e só o 08 o enquadra
const RW = [RS[0] + 2.3, RS[1] - 2.3];
const TP41 = []; for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) { const s = i * 13 + j * 5 + 900; TP41.push([RW[0] - 0.52 - i * 0.15 + (rnd(s) - 0.5) * 0.05, RW[1] + 0.12 + j * 0.16 + (rnd(s + 1) - 0.5) * 0.04, 0.9 + 0.2 * rnd(s + 2), rnd(s + 3) * 6.28]); }
const TP41_B = mkInst(GEO_T, COR.tB[1], TP41.length), TP41_E = mkInst(GEO_TE, COR.tE[1], TP41.length);
function trigoPe(on) { for (const m of [TP41_B, TP41_E]) { m.visible = m.userData.ink.visible = on; if (!on) continue;
    TP41.forEach(([x, z, h, r], i) => { _q4.setFromEuler(_eY.set(0, r, 0)); _mI.compose(_vP.set(x, 0.03, z), _q4, _vS.set(1, h, 1)); m.setMatrixAt(i, _mI); }); m.instanceMatrix.needsUpdate = true; } }
const FEIXE_C = feixe('T'), FC_S = 1.3, FC_PE = 0.32 * FC_S;   // (da amarração ao pé do feixe)
const FC_P0 = V3(RW[0] - 0.60, FC_PE, RW[1] + 0.20);           // o feixe EM PÉ no trigo (fora do contorno do rico), a amarração a FC_PE do chão
const COL_T = [24.55, 24.98, 25.35, 25.65], COL_L = [14, 4];   // tempos: abaixa, pega (perto de "colhe", 25,01), puxa, endireita; lean abaixado / puxando
const COL_UP = V3(0, 0.45, 0);   // o quanto a mão PUXA (para cima: o pé do feixe sai do chão) até 25,35
const COL_DY = -0.16;   // a amarração fica um palmo ABAIXO da mão (ele pega o feixe pela palha: medido na pega do 08, 0,575 → 0,416 m)
const COL_HOLD = { ...SOLTO_O, ...ikBaixo(1, 485, 590) };   // em pé, o feixe na mão direita, ao lado do corpo
// o ponto do RAIO da câmera pela mão na profundidade de P (o feixe fica atrás da mão na tela, sem saltar de profundidade quando a mão o pega)
function raioProf(Hw, P) { const C = cam.position, f = V3(0, 0, -1).applyQuaternion(cam.quaternion), d = Hw.clone().sub(C); return C.clone().add(d.multiplyScalar(P.clone().sub(C).dot(f) / d.dot(f))); }
function feixeEm41(Q) { FEIXE_C.visible = true; FEIXE_C.position.copy(Q); FEIXE_C.rotation.set(0, 0.4, 0); FEIXE_C.scale.setScalar(FC_S); FEIXE_C.updateMatrixWorld(true); _feixes41.push(FEIXE_C); }
// a mão DIREITA do rico (cartão já posto) no ponto Wp do mundo, com o corpo inclinado ln graus (o braço nunca reto de todo: regra 48)
function alcancaD(Wp, ln) { const uv = uvVis('rico', Wp), r = -ln * Math.PI / 180, du = uv[0] - 300, dv = uv[1] - 975, hu = 300 + du * Math.cos(r) - dv * Math.sin(r), hv = 975 + du * Math.sin(r) + dv * Math.cos(r);
  const dh = Math.hypot(hu - OMBRO[1], hv - 455), q = Math.min(1, 232 / dh); return { ...SOLTO_O, ...ikBaixo(1, OMBRO[1] + (hu - OMBRO[1]) * q, 455 + (hv - 455) * q) }; }
// o ponto (u, v) do cartão de k inclinado 'lean' graus, com o cartão virado para a câmera em C (a fórmula de poseCartao/doCartao, sem depender da câmera do quadro)
function cartaoW(k, C, u, v, leanDeg) { const m = cards[k].m, a = Math.atan2(C[0] - m.position.x, C[2] - m.position.z), s = m.scale.x, l = leanDeg * Math.PI / 180, du = u - 300, dv = v - 975;
  const uu = 300 + du * Math.cos(l) - dv * Math.sin(l), vv = 975 + du * Math.sin(l) + dv * Math.cos(l), r = (uu - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - vv) * 0.002 * s, m.position.z - r * Math.sin(a)); }
// ——— no 09 (junto da pilha): segura o feixe (COL_HOLD), abaixa um pouco e o PÕE em pé ao lado da pilha (26,35–26,85), solta e a mão volta (26,85–27,25)
const PUT_T = [26.35, 26.85, 27.25], PUT_L = 8, PUT_P = v => ({ ...SOLTO_O, ...ikBaixo(1, 500, v) });
const AL09 = () => [RS[0] - 0.75, 1.2, RS[1]], CAM09 = [() => pos(AL09(), 110, 5.45, 0.1), () => pos(AL09(), 111, 5.35, 0.1)];
const cam09 = tt => { const k = sm((tt - 26.10) / 2.30), a = CAM09[0](), b = CAM09[1](); return a.map((v, i) => lerp(v, b[i], k)); };
// a pose de PÔR: a mão desce até o pé do feixe tocar o chão (bisseção em v, com o cartão em RS e a câmera do 09 em PUT_T[1]); devolve a pose e o ponto da mão
function poeFeixe() { const g = v => cartaoW('rico', cam09(PUT_T[1]), ...bracoPos(_angPad(PUT_P(v)), 1).mao, PUT_L);
  let lo = 600, hi = 800; for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; if (g(md).y + COL_DY > FC_PE) lo = md; else hi = md; }
  return { pose: PUT_P(lo), H: g(lo) }; }
const PILHA_B = V3(X0 + 0.65, 0, ZF + 9.7);       // o meio da base da pilha grande
const RA = [X0 - 0.4, ZF + 8.5];                 // 10/11: entre os dois celeiros (o pequeno atrás à esquerda, o grande atrás à direita)
// [rev 3/4 · "derrubo" · regras 16/29/169] o celeiro PEQUENO (a mesma construção celeiroEm, só a escala: 1,08 m de frente, paredes de 1,5 m, 1,1 m de fundo) bem AO LADO do
//   rico, à esquerda dele na tela: a quina da frente-direita logo à esquerda do ombro esquerdo. [rev 4] ele TOMBA DE LADO NA TELA (gira no plano da fachada, que fica de
//   frente para a câmera: o tombo é perpendicular a ela) pela aresta de baixo da parede ESQUERDA, que fica SEMPRE no chão (o pivô é a quina de baixo, não o meio) —
//   só rotação e translação das peças que já existem, regra 191 — e fica deitado no chão, com a porta de lado
const CELP_X = RA[0] - 0.60 - 3 * 0.18, CELP_Z = RA[1] - 0.65, CELP_S = [0.18, 0.42, 0.25];   // [rev 5] paredes de 1,26 m, a cumeeira a 1,81 m (o deitado cabe no quadro com o rico ≥ 25%)   // ([rev 4] a parede direita a 0,69 m do meio dele, com o corpo pouco inclinado no começo (−6°): a cabeça ≥ 4% longe da quina, regra 109; a mão alcança a fachada)
CEL_P.scale.set(...CELP_S); CEL_P.position.set(CELP_X, 0, CELP_Z); CEL_P.userData.x = CELP_X; CEL_P.userData.z = CELP_Z; CEL_P.updateMatrixWorld(true);
const CELP_CASA = [CELP_X, CELP_Z, 6.0 * CELP_S[0], 3.0 * CELP_S[1], 4.4 * CELP_S[2]]; CASAS_A.push(CELP_CASA);   // (as quinas dele na AUDIT R1 só enquanto está de pé: ver celeiroTomba)
// o ponto da FACHADA onde a mão esquerda empurra (coordenadas locais do grupo, que acompanham o tombo): 0,06 m para dentro da quina direita, a EMP_H do chão.
//   (UMA mão: as duas mãos para o mesmo lado cruzam a linha do meio e fazem o braço em T nos cartões chapados — regras 77/85/176, medido; o gesto do corpo é o lean)
const R10 = RA;
const EMP_H = 0.70, EMP_L = [3 - 0.06 / CELP_S[0], EMP_H / CELP_S[1], 2.2 + 0.03 / CELP_S[2]], EMP_LEAN = -6, EMP_LEAN2 = -6;
const empW = L => CEL_P.localToWorld(V3(...L));
const RG41 = [X0 + 4.9, ZF + 4.6];
const AL17 = [X0 + 0.8, 1.5, ZF + 1.0], YAW17 = 0;
const R17 = [AL17[0] - 0.69, AL17[2] + 0.4];   // [141 · J1] 17: sozinho diante da casa, PERTO da parede (1,4 m), entre a porta e a JANELA (que se apaga): as duas livres, longe da cabeça
const PORTA_SACOS = () => { const P = portaW(CEL_G, 0, 0); return V3(P.x, 0, P.z + 0.35); };   // a pilha DENTRO do vão da porta do celeiro grande (a base na soleira)
const PORTA_SACOS_P = () => { const P = portaW(CEL_P, 0, 0); return V3(P.x, 0, P.z + 0.3); };  // e a do pequeno (que não dá conta: sacos encostados na porta)
const PILHA6 = [[-0.52, 0, 0], [0, 0, 0], [0.52, 0, 0], [-0.26, 0.47, 0.06], [0.26, 0.47, 0.06], [0, 0.94, 0.12]];   // a pilha de 6 na porta do celeiro grande (3 + 2 + 1)
const PILHA_PQ = [[-0.26, 0, 0], [0.26, 0, 0], [0, 0.47, 0.06]];   // a pilhinha na porta do celeiro pequeno (já cheio)
// ——— [rev 1] a LUZ de Deus = o FEIXE que desce (feixeSobre/feixeDesce de 108/118/123/128, aprovado: as peças alongadas do pool 'p', somadas ATRÁS do desenho, com a poça
//   POCA_H e o halo) SOBRE o RICO, diante da casa, ao anoitecer (a coluna-malha CIL_A, que lia torre/silo e caía na porta, saiu). O eixo no cartão dele (regra 50), as bordas
//   em rampa e longe da borda do quadro (regra 41) e o contraste no pixel são conferidos (auditoria123 + L2 de auditoria141)
// ——— [rev 1 · regra 169] o celeiro GRANDE "faço outros maiores" SOBE NA TELA em etapas no 11: antes dele não existe; as paredes em três alturas, depois o telhado e as
//   empenas; do 12 em diante, pronto. k (0..1) = o estado da obra; o mesmo k em todo quadro do mesmo tempo (regra 198)
const OBRA_T = [[30.85, 31.05, 1 / 3], [31.15, 31.35, 2 / 3], [31.45, 31.65, 1]], TELHA_T = [31.72, 31.98];
const obraK = t => { let h = 0; for (const [a, b, alvo] of OBRA_T) { const k = ease(t, a, b); h = Math.max(h, (alvo - (alvo === 1 / 3 ? 0 : alvo === 2 / 3 ? 1 / 3 : 2 / 3)) * k + (alvo === 1 / 3 ? 0 : alvo === 2 / 3 ? 1 / 3 : 2 / 3)); if (k < 1) break; } return { h, tel: ease(t, ...TELHA_T) }; };
function celeiroObra(G, h, tel) { const [par, r1, r2, e1, e2, porta] = G.children; G.visible = h > 0.001;
  par.scale.y = Math.max(0.001, h); par.position.y = 1.5 * h;
  const sp = Math.min(1, 3 * h / 2.5); porta.scale.y = Math.max(0.001, sp); porta.position.y = 1.25 * sp;
  for (const r of [r1, r2]) { r.visible = tel > 0.001; r.scale.setScalar(Math.max(0.001, tel)); }
  for (const e of [e1, e2]) { e.visible = tel > 0.001; e.scale.y = Math.max(0.001, tel); }
  G.updateMatrixWorld(true); _obra141 = { h, tel }; }
// [rev 4] o TOMBO: k 0..1 = 0..90° de lado. EMPURRADO (29,50–29,95): a mão na parede o leva devagar até TH_EQ (35°: o centro da massa, a 0,54 m da aresta e ~0,85 m de
//   altura, passa da aresta a 32°: até 34°); dali CAI SOZINHO, acelerando (u²), até deitar. [rev 5] os tempos CONFERIDOS no áudio: "já sei" 29,19–29,65, pausa, "derrubo" 29,82–30,08
const TH_EQ = 34 / 90, DERR_T = [[29.70, 30.05], [30.05, 30.32]], DERR_FIM = 30.35, EMP_T = [29.30, 29.65, 30.05], DERR_VERBO = [29.82, 30.08];
const derrK = t => ({ k: t < DERR_T[1][0] ? TH_EQ * ease(t, DERR_T[0][0], DERR_T[0][1]) : TH_EQ + (1 - TH_EQ) * clamp((t - DERR_T[1][0]) / (DERR_T[1][1] - DERR_T[1][0])) ** 2 });
function celeiroTomba(k) { const th = k * Math.PI / 2, a = 3 * CELP_S[0];   // a aresta de baixo da parede ESQUERDA (x = CELP_X − a, y = 0) é o pivô
  CEL_P.rotation.set(0, 0, th); CEL_P.position.set(CELP_X - a + a * Math.cos(th), a * Math.sin(th), CELP_Z); CEL_P.updateMatrixWorld(true); _derr141 = { k }; CELP_CASA[3] = k > 0.02 ? -1 : 3.0 * CELP_S[1]; }   // (tombando, as quinas de pé não existem mais)
let _derr141 = null, _empurra141 = null;
// [rev 5 · regra 107] deitado, o telhado de duas águas formava um "<" (lia como SETA para a esquerda): no baque (DERR_T[1][1]) ele AMASSA —
//   as duas águas descem e deitam sobre a parede de cima (só translação/rotação) e as empenas achatam; fica uma caixa caída com a tampa torta, sem ponta
const CELP_ORIG = CEL_P.children.map(m => [m.position.clone(), m.rotation.clone()]);
function celeiroAmassa(c) { const M = CEL_P.children, Y = [0, 3.07, 3.21], R = [0, 0.03, -0.02];
  for (const i of [1, 2]) { M[i].position.y = lerp(CELP_ORIG[i][0].y, Y[i], c); M[i].rotation.z = lerp(CELP_ORIG[i][1].z, R[i], c); }
  for (const i of [3, 4]) M[i].scale.y = lerp(1, 0.06, c); CEL_P.updateMatrixWorld(true); }
// um ponto LOCAL do celeiro pequeno no mundo com o tombo k, sem mexer no grupo (o mesmo transform de celeiroTomba)
function celPW(k, L) { const th = k * Math.PI / 2, a = 3 * CELP_S[0], x = L[0] * CELP_S[0], y = L[1] * CELP_S[1];
  return V3(CELP_X - a + a * Math.cos(th) + x * Math.cos(th) - y * Math.sin(th), a * Math.sin(th) + x * Math.sin(th) + y * Math.cos(th), CELP_Z + L[2] * CELP_S[2]); }
const TOPO_P = k => celPW(k, [0, 4.3, 2.2]);   // a ponta da empena da frente (regra 29: o quanto ele se move na tela)
// [rev 4] a pose do EMPURRÃO: a mão ESQUERDA no ponto Wp do mundo (o cartão do rico já posto), com o corpo inclinado 'ln' graus; o braço nunca reto de todo
//   (≤ 232 do ombro: o cotovelo não troca de lado, regra 48)
const EMP_R = 232;
function maoAlvo(Wp, ln) { const uv = uvVis('rico', Wp), r = -ln * Math.PI / 180, du = uv[0] - 300, dv = uv[1] - 975;
  return [300 + du * Math.cos(r) - dv * Math.sin(r), 975 + du * Math.sin(r) + dv * Math.cos(r)]; }   // o ponto da tela → o cartão sem o lean
function empurraPose(Wp, ln) { const [hu, hv] = maoAlvo(Wp, ln), dh = Math.hypot(hu - OMBRO[-1], hv - 455), q = Math.min(1, EMP_R / dh);
  return { ...SOLTO_O, ...ikRamo(-1, OMBRO[-1] + (hu - OMBRO[-1]) * q, 455 + (hv - 455) * q, 1) }; }
// o rico ACOMPANHA a parede: o menor passo para a esquerda (dx ≥ 0, crescente) que deixa a mão a ≤ EMP_R do ombro com a parede no tombo kp (o lean cresce com kp)
const empLean = kp => lerp(EMP_LEAN, EMP_LEAN2, clamp(kp / TH_EQ));
function ricoSegue(kp) { let dx = 0; for (let i = 1; i <= 8; i++) { const kk = kp * i / 8, Wp = celPW(kk, EMP_L);
    while (dx < 1.2) { poe('rico', R10[0] - dx, R10[1]); const [hu, hv] = maoAlvo(Wp, empLean(kk)); if (Math.hypot(hu - OMBRO[-1], hv - 455) <= EMP_R) break; dx += 0.005; } }
  return dx; }
// o PASSO: de 29,70 a EMP_ANDA ele anda para a esquerda em velocidade constante até o lugar do equilíbrio (nunca atrás do que a mão precisa: max); [rev 5] depois
//   de largar ele SEGUE andando (30,02–30,35: mais PASSO2 m) atrás do celeiro que cai, até perto dele, para mostrá-lo
const CAM10B = { a: [CELP_X + 0.35, 1.2, CELP_Z], b: [CELP_X - 0.92, 1.2, CELP_Z], D: [9.0, 9.9], yaw: -26, y: 0.95, T: [29.70, 30.40], c: [CELP_X - 0.70, 1.2, CELP_Z], Dc: 9.4 };   // [rev 5] deitado e amassado (menor), a câmera ainda se aproxima um pouco até o corte (o rico com folga acima de 25%)   // [rev 5] o alvo na altura do CORPO, a câmera abaixo da cabeça (as linhas do chão e do fundo abaixo dela); segue o tombo para a esquerda
const camH = (al, yaw, D, y) => { const h = Math.sqrt(D * D - (al[1] - y) ** 2); return [al[0] + Math.sin(yaw * Math.PI / 180) * h, y, al[2] + Math.cos(yaw * Math.PI / 180) * h]; };
const EMP_ANDA = 30.02, PASSO2 = [30.02, 30.40, 0.60], ricoDx = t => { const kp = derrK(Math.min(t, EMP_T[2])).k, D0 = ricoSegue(0), D1 = ricoSegue(TH_EQ); return Math.max(D0 + (D1 - D0) * clamp((t - DERR_T[0][0]) / (EMP_ANDA - DERR_T[0][0])), ricoSegue(kp)) + PASSO2[2] * clamp((t - PASSO2[0]) / (PASSO2[1] - PASSO2[0])); };
// ——— poses (todas de base aprovada) ———
// a palma PARA CIMA estendida para o lado de quem é citado (regra 58: "você"/"ele"): a palma ESQUERDA (para quem está à esquerda na tela) e a DIREITA
const MOSTRA_E = { ...SOLTO_O, ...ikBaixo(-1, 90, 540), concha: 'e' }, MOSTRA_D = { ...SOLTO_O, ...ikBaixo(1, 510, 540), concha: 'd' };
// mostrar ALGO LONGE (o celeiro): o braço mais estendido, a palma aberta para cima, o antebraço na diagonal para o alvo (regra 173/183: nunca o dedo erguido junto da cabeça)
const LONGE_E = { ...SOLTO_O, ...ikBaixo(-1, 40, 520), concha: 'e' }, LONGE_D = { ...SOLTO_O, ...ikBaixo(1, 560, 520), concha: 'd' };
// [rev 1 · "colhe"] o rico CARREGA o feixe colhido (toon2 p.feixe = 'd' de 064-rute, aprovado: preso por UMA mão pelo nó, espigas para cima) com o braço direito SOLTO ao lado do corpo
//   (medido: as duas mãos juntas no meio = "abraço com os cotovelos para fora", regra 197; qualquer dobra do braço com a mão entre o cinto e o peito põe o cotovelo para fora
//   da linha do ombro (MÃO NO QUADRIL / 197) ou para dentro do peito ("<"): o braço solto é a única pose de carregar que não cai em nenhuma)
const CARREGA = { ...SOLTO_O };
const CARREGA_B = { ...SOLTO_O };
// [rev 1 · "comer"] o PÃO à boca (de 107-isaias55, aprovado: o pão desenhado 22 px acima da mão COBRINDO a boca desenhada, o braço desenhado por cima do rosto: bracoFrente),
//   espelhado para a mão ESQUERDA (a mesa fica à esquerda dele): da mão solta ao lado (182, 690) à boca (300, 404); a mão SEGURA o pão (registrado em _segura: não é "mão no peito")
const BOCA_UV = [300, 375];
//   o CAMINHO de 107 (revisão v108 · regra 199): por ÂNGULOS (angCaminho de 107, o mesmo código) até logo ABAIXO do queixo (v 520, a ≥ 3% da barba) e só nos 2 últimos
//   quadros, em reta, à frente da boca (o braço desenhado por cima do rosto: bracoFrente); na volta, o mesmo caminho ao contrário
const PAO_E = { ...SOLTO_O, ...ikRamo(-1, 130, 548, 1) };       // o pão na mão esquerda, estendida ao lado (o espelho do PAO_D de 107: cotovelo baixo e para dentro, W12)
const BOCA_ESPERA = { ...SOLTO_O, ...ikRamo(-1, 300, 520, -1) };
const BOCA_PAO = { ...SOLTO_O, ...ikRamo(-1, 300, 404, -1) };
const angCaminho = (A, B, k) => { k = clamp(k); if (k <= 0) return { ...A }; if (k >= 1) return { ...B }; const o = { ...A }, pa = _angPad(A), pb = _angPad(B), kk = sm(k), dw = x => Math.atan2(Math.sin(x), Math.cos(x));
  for (const sd of [-1, 1]) { const a = bracoPos(pa, sd), b = bracoPos(pb, sd); if (Math.hypot(a.mao[0] - b.mao[0], a.mao[1] - b.mao[1]) < 1 && Math.hypot(a.cot[0] - b.cot[0], a.cot[1] - b.cot[1]) < 1) continue;
    const ang = q => [Math.atan2(q.cot[0] - OMBRO[sd], q.cot[1] - 455), Math.atan2(q.mao[0] - q.cot[0], q.mao[1] - q.cot[1])], [a1A, fA] = ang(a), [a1B, fB] = ang(b);
    Object.assign(o, angDe(sd, a1A + dw(a1B - a1A) * kk, fA + dw(fB - fA) * kk)); }
  return o; };
const paoBoca = (k1, k2 = 0) => k2 > 0 ? { ...reta(BOCA_ESPERA, BOCA_PAO, k2), bracoFrente: 'e' } : angCaminho(SOLTO_O, BOCA_ESPERA, k1);   // (parte da mão SOLTA: a pose do fim do 12, sem salto no corte)
// [141] estado das regras próprias (zerado a cada quadro no render: regra 198)
let _colhe141 = null, _mostra141 = null, _quieto141 = null, _janela141 = null, _celeiro141 = null, _mesa141 = null, _obra141 = null, _come141 = null, _nao141 = null, _giroD141 = null, _giro141 = {}, _feixe141 = null;
const PECAS141 = () => [..._sacos141.map((s, i) => [`o saco ${i}`, [s.A.m]]), ..._feixes41.map((G, i) => [`o feixe ${i}`, [G]]), ...(MESA_G.visible ? [['a mesa', [MESA_G]]] : [])];
// [rev 1] a JANELA acesa (o plano de base104) ALINHADA à 3ª janela pintada na fachada da casa (a textura 'janelas': x 360–410, y 200–270 de 512 na face de 4,4 × 2,9 m):
//   no lugar de base104 (x +0,9, y 1,75, 0,62 × 0,50) o quadrado aceso ficava deslocado da janela escura pintada e lia "duas janelas"; 8% maior para cobrir a borda dela
JANELA.position.set(CD[0] - 2.2 + 4.4 * 385 / 512, 2.9 * (1 - 235 / 512), CD[1] + 1.83); JANELA.scale.set(1.08 * 4.4 * 50 / 512 / 0.62, 1.08 * 2.9 * 70 / 512 / 0.5, 1); JANELA.updateMatrixWorld(true);
