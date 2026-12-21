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
function voltaDoTinteiro(t, a, b) { const k = sm(clamp((t - a) / (b - a))); if (k <= 0) return { ...SOLTO_O, ...maoNoB('paulo', 1, tintW()) }; if (k >= 1) return SOLTO_O;
  const W = [bracoPos({ ...SOLTO_O, ...maoNoB('paulo', 1, tintW()) }, 1).mao, [450, 560], [421, 689]], x = k * 2, j = Math.min(Math.floor(x), 1), f = x - j;
  return { ...SOLTO_O, ...ikRamo(1, W[j][0] + (W[j + 1][0] - W[j][0]) * f, W[j][1] + (W[j + 1][1] - W[j][1]) * f, -1) }; }   // o ramo -1: o cotovelo sempre do mesmo lado, nada de T nem de quadril
let _peitoGiro = null;
const peitoGiro = (kg, kr) => (_peitoGiro = _peitoGiro || giroPara(-1, [243, 482], PEITO_PAULO))(kg, kr);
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

// ═════════ [167 · 1 Ts 4,13-18] lugares, adereços e efeitos novos ═════════
// o BANCO_A do avô (02): banco de madeira com pernas, BAIXO e de lado para a câmera (nada de bloco em pé: regras 61/167), com o MANTO AZUL dele DOBRADO em cima e um raminho
//   de flores do campo (a AUSÊNCIA: o lugar vazio, sem caixão, sem corpo, sem túmulo). Só existe no plano 02 (regras 138/181)
const BANCO_A = new THREE.Group(); scene.add(BANCO_A); BANCO_A.visible = false;
const BANCO_AP = [RX + 0.62, -0.5], BANCO_AH = 0.44;
const MANTO_VELHO = '#3a5aa0';
{ const mad = toon('#8a5a34');
  add(BANCO_A, new THREE.Mesh(box(1.0, 0.06, 0.34), mad), 0, BANCO_AH - 0.03, 0, 0.015);
  for (const [dx, dz] of [[-0.42, -0.12], [0.42, -0.12], [-0.42, 0.12], [0.42, 0.12]]) add(BANCO_A, new THREE.Mesh(box(0.06, BANCO_AH - 0.06, 0.06), mad), dx, (BANCO_AH - 0.06) / 2, dz, 0.01);
  // o manto dobrado (azul do avô, com a faixa clara da barra): duas camadas, cantos arredondados
  add(BANCO_A, new THREE.Mesh(box(0.42, 0.07, 0.28), toon(MANTO_VELHO)), -0.18, BANCO_AH + 0.035, 0, 0.01);
  add(BANCO_A, new THREE.Mesh(box(0.38, 0.05, 0.25), toon('#4a6ab0')), -0.17, BANCO_AH + 0.095, 0.005, 0.01);
  add(BANCO_A, new THREE.Mesh(box(0.38, 0.012, 0.03), toon('#e8dcc0')), -0.17, BANCO_AH + 0.122, 0.09, 0.004);
  // o raminho de flores do campo (hastes verdes e miolos amarelos com pétalas brancas), deitado ao lado do manto
  for (let i = 0; i < 4; i++) { const hs = add(BANCO_A, new THREE.Mesh(cil(0.006, 0.006, 0.26, 6), toon('#4a8a3a')), 0.16 + i * 0.012, BANCO_AH + 0.012, -0.03 + i * 0.03, 0.003); hs.rotation.z = Math.PI / 2 - 0.15 + i * 0.1;
    const fx = 0.04 + i * 0.03, fz = -0.05 + i * 0.035, fl = new THREE.Group(); fl.position.set(fx, BANCO_AH + 0.03, fz); BANCO_A.add(fl);
    for (let j = 0; j < 5; j++) { const a = j * 2 * Math.PI / 5, pe = add(fl, new THREE.Mesh(esfera(0.022, 8, 6), toon(i % 2 ? '#ffffff' : '#f2e0f0')), Math.cos(a) * 0.026, 0, Math.sin(a) * 0.026, 0.003); pe.scale.set(1, 0.45, 1); }
    add(fl, new THREE.Mesh(esfera(0.016, 8, 6), toon('#f2c230')), 0, 0.008, 0, 0.003); }
  BANCO_A.position.set(BANCO_AP[0], 0, BANCO_AP[1]); BANCO_A.updateMatrixWorld(true); }
function bancoAvo() { BANCO_A.visible = true; BANCO_A.updateMatrixWorld(true); }

// a COLUNA que DESCE (14: "o Senhor desce do céu"): a mesma coluna larga do Pai (CIL_G), noutro cilindro, que entra pela borda de CIMA e DESCE até o chão
//   (o pé dela desce: k 0 → 1); a POÇA nasce quando ela encosta (regra 103: contínua da fonte, fora do quadro, até a poça). Nunca disco, sol ou auréola
// [167] a coluna larga (CIL_G, a de 164) fica INTEIRA do alto até o chão (regra 103) e se acende enquanto, DENTRO dela, o MIOLO claro (CIL_D, mais estreito)
//   DESCE do alto até o chão: o movimento de descer acontece dentro de uma luz que já encosta no chão (nada de ponta solta no ar)
const CIL_D = mkCil(0.28, 9, '#fff0b0', '#ffffff', 0.5, 0.25);
let _desce167 = null;
function colunaDesce(ks, meio, k, o) { const kk = clamp(k), H9 = 9, topo = 9, base = topo - H9 * Math.max(0.02, kk);   // o PÉ do miolo desce do alto (9 m, fora do quadro) até o chão
  luzNoGrupo(ks, o, meio);   // a coluna larga e a poça (de 164), contínuas do alto ao chão
  CIL_D.G.scale.set(1, Math.max(0.02, kk), 1); CIL_D.G.position.set(CIL_G.G.position.x, (topo + base) / 2, CIL_G.G.position.z + 0.05); CIL_D.G.updateMatrixWorld(true);
  CIL_D.set(kk < 1 ? Math.min(1, o * 1.2) : Math.max(0, 1 - (_t - _desce167Fim) / 0.6)); _desce167 = { k: kk, base, quem: meio };
  if (_semBrilho) CIL_D.set(0); }
let _desce167Fim = 1e9;

// as ONDAS de luz no chão (15: "voz de arcanjo, trombeta de Deus"): anéis dourados SUAVES (sem contorno, sem letra) que nascem da poça e se abrem pelo CHÃO
//   (vistos de lado são elipses rasteiras: nada de disco no céu, nada de auréola); a voz e a trombeta = a luz que CHAMA, em três pulsos
const ANEL_TX = (() => { const c = canvas(256, 256), g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 60, 128, 128, 128);
  gr.addColorStop(0, 'rgba(255,214,90,0)'); gr.addColorStop(0.55, 'rgba(255,214,90,0)'); gr.addColorStop(0.8, 'rgba(255,226,120,1)'); gr.addColorStop(0.92, 'rgba(255,214,90,.6)'); gr.addColorStop(1, 'rgba(255,210,80,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256); return tex(c); })();
const ANEIS = Array.from({ length: 3 }, () => { const m = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshBasicMaterial({ map: ANEL_TX, transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -4 }));
  m.rotation.x = -Math.PI / 2; m.visible = false; scene.add(m); return m; });
let _aneis167 = [];
function ondasChao(t, C, t0s) { _aneis167 = []; t0s.forEach((t0, i) => { const m = ANEIS[i], a = (t - t0) / 1.1; if (a < 0 || a > 1 || _semBrilho) { m.visible = false; return; }
  const r = lerp(0.9, 3.4, sm(a)); m.visible = true; m.position.set(C.x, 0.05 + 0.002 * i, C.z); m.scale.set(r, r * 0.8, 1); m.material.opacity = 0.85 * Math.sin(Math.PI * Math.min(1, a * 1.25)) * (1 - a); m.updateMatrixWorld(true); _aneis167.push({ m, r }); }); }

// a NUVEM que ergue (19–21: "arrebatados nas nuvens"): uma nuvem branca e fofa (esferas achatadas com contorno) SOB os pés do grupo; ela e eles SOBEM juntos
//   (câmera parada). A nuvem cobre os pés até a canela (ninguém em pé no ar sem apoio)
const NUVEM_L = new THREE.Group(); scene.add(NUVEM_L); NUVEM_L.visible = false;
const NUV_B = [[-1.55, 0, 0.12, 0.42], [-1.05, 0.04, 0.22, 0.5], [-0.5, 0, 0.18, 0.48], [0, 0.05, 0.25, 0.55], [0.52, 0, 0.18, 0.5], [1.05, 0.04, 0.22, 0.5], [1.55, 0, 0.12, 0.42],
  [-0.8, 0.12, 0.42, 0.34], [0.25, 0.12, 0.45, 0.36], [1.15, 0.1, 0.4, 0.32], [-1.3, 0.08, 0.38, 0.3], [0.75, -0.08, -0.15, 0.4], [-0.25, -0.08, -0.15, 0.42]];
{ const br = new THREE.MeshBasicMaterial({ color: '#fdfbf6' }), sb = new THREE.MeshBasicMaterial({ color: '#e4e8f2' });   // [167] BRANCA e chapada (a sombra toon deixava a nuvem cinza: lia como pedras), com a barriga azulada e o contorno
  for (const [x, y, z, r] of NUV_B) { const m = add(NUVEM_L, new THREE.Mesh(esfera(1, 20, 14), br), x, y, z, 0.02); m.scale.set(r, r * 0.55, r * 0.8); }
  for (const [x, z, r] of [[-1.25, 0.3, 0.3], [-0.6, 0.38, 0.32], [0.05, 0.4, 0.34], [0.7, 0.38, 0.32], [1.3, 0.3, 0.3]]) { const m = add(NUVEM_L, new THREE.Mesh(esfera(1, 18, 12), br), x, 0.16, z, 0.02); m.scale.set(r, r * 0.75, r * 0.7); }
  const b0 = add(NUVEM_L, new THREE.Mesh(esfera(1, 24, 12), sb), 0, -0.1, 0.1, 0.015); b0.scale.set(1.9, 0.12, 0.42); }
let _nuvem167 = null;
function nuvemSob(cx, cz, y, larg = 1) { NUVEM_L.visible = true; NUVEM_L.position.set(cx, y + 0.06, cz); NUVEM_L.scale.set(larg, 1, 1); NUVEM_L.updateMatrixWorld(true); _nuvem167 = { y }; }

// as posições [167] (na RUA de 164, x = RX): cada plano com profundidades diferentes (nada em fila reta, regra 35)
const VAZIO = { a1: [RX - 0.5, 0.05] };                                                // 02: a filha do avô e o banco vazio
const SEMCHAO = { anc2: [RX - 0.85, 0.2], servo: [RX + 0.0, -0.05], d1: [RX + 0.85, 0.25] };   // 03: a comunidade sem chão
const CONS = { a1: [RX - 0.44, -0.15], anc2: [RX + 0.37, 0.10] };   // [r2 · B1] 1 cm mais perto: o cotovelo dele fica ≥ 40 px abaixo do ombro                       // 05: o ancião consola a1 (a mão no ombro, de 088/164; 0,78 m: as cabeças com véu e barba não se encostam; ele 25 cm À FRENTE)
const JES_P = [RX + 0.1, 0.0];                                                          // 07: Jesus vivo
const TRAZ_X0 = RX - 1.25, TRAZ_X1 = RX + 0.15, TRAZ_Z = 0.25, TRAZ_SEP = 1.0;                          // 08: Jesus traz o avô (andam juntos da ESQUERDA para a DIREITA)
const ESPERA_P = [RX + 0.1, 0.0];                                                       // 09: a filha espera com a lamparina (crepúsculo)
const VIVOS = { d1: [RX - 0.82, 0.2], servo: [RX + 0.0, 0.0], am1: [RX + 0.82, 0.2] };   // 11: os vivos olham o céu
const PASSA_V = [RX + 0.55, 0.0], PASSA_S0 = RX - 1.55, PASSA_S1 = RX - 0.3, PASSA_Z = 0.25;   // 12: o rapaz para ATRÁS do avô e dá a vez
const DESCE = { a1: [RX - 1.0, 0.25], cana: [RX + 0.0, 0.0], servo: [RX + 1.0, 0.25] };   // 14 e 18: os vivos e a coluna que desce
const VIVOS18 = { a1: [RX - 0.72, 0.2], cana: [RX + 0.72, 0.2] };   // [167] o 18: os vivos nos MESMOS lugares do 19 (a filha à esquerda, a amiga à direita: nada salta no corte)
const VOZ = { a1: [RX - 0.64, 0.2], cana: [RX + 0.64, 0.2] };   // [r2] 1,2 m: as mãos abertas (ABRE167) de uma não chegam à outra                          // 15: as ondas de luz
const PAD16 = V3(RX, -0.243, 0.0), FILHA16 = [RX + 0.75, -0.35];   // [r2 · R6C] a filha 25 cm para o lado dos PÉS: a cabeça do avô, ao sentar, não encosta na dela   // 16: [167 · revisão r1] a padiola do avô NO CHÃO (o pé das varas no chão: PAD_CHAO de 135) e a filha de pé atrás dela
const NUV = { a1: [RX - 0.88, 0.2], velho: [RX + 0.0, 0.0], cana: [RX + 0.88, 0.2] };   // 19: arrebatados na nuvem
const NUV_Y = 1.1;
const TODOS = { a1: [RX - 1.23, 0.2], velho: [RX - 0.41, -0.05], anc1: [RX + 0.41, 0.15], cana: [RX + 1.23, -0.05] };   // 21: todo mundo junto (os vivos e os que acordaram)
const CONS2 = { anc2: [RX + 0.38, 0.0], servo: [RX - 0.34, -0.1] };                     // 23: o ancião consola o rapaz (o 02 aprovado de 164)
const UNS = { anc2: [RX + 0.38, 0.0], servo: [RX - 0.34, -0.1], d4: [RX - 1.03, -0.16] };   // 24: as MESMAS posições do 23 (anc2 à direita, a mão esquerda no ombro do rapaz) e o amigo à esquerda; o rapaz põe a mão ESQUERDA no ombro dele (quem toca à frente)
Object.assign(SEED, { velho: 29, anc1: 7, a1: 13, cana: 83, servo: 89, d1: 61, am1: 19, jesus: 37, anc2: 11 });

// [167] a MÃO NO OMBRO a partir de outra pose (o maoOmbro de 088/164 parte sempre das mãos caídas): devolve só o braço do lado sd, interpolado de 'base' até o ombro
const maoOmbroDe = (base, quem, outro, sd, k, lean = 0) => { const P = poseCartao(outro, ...OMBRO_DES[sd > 0 ? 0 : 1]), [u, v] = noDesenho(quem, P, 0, lean), alvo = { ...SOLTO_O, ...ikBaixo(sd, u, v) };
  const D = angMix(base, alvo, k); if (k >= 1) { _ombro = { quem, sd, P, outro }; _consolo = { quem, outro }; } return sd > 0 ? { armR: D.armR, bendR: D.bendR } : { armL: D.armL, bendL: D.bendL }; };
// [167] o QUARTO de Paulo um pouco mais aceso que o de 164: os cortes da luz (16 → 17, 21 → 22) sem salto de brilho > 30 em 0,5 s (regra 15), sem escurecer a luz
Object.assign(AMB, { quarto167: { top: '#1a2050', hor: '#3a4878', hs: '#ffd8b0', hg: '#4a3020', hi: 2.65, kc: '#ffc080', ki: 1.8, luz: '#f8e6d4', fog: '#3a2a20', nuv: '#5a4a60' } });
// [167] as mãos abertas mais JUNTO do corpo (u 165/435 contra 140/460 do CONCHA_B) nos planos de grupo: as mãos de vizinhos lado a lado não chegam a < 3% do outro
const CONCHA_S = { ...SOLTO_O, ...ikBaixo(-1, 165, 565), ...ikBaixo(1, 435, 565), concha: true };
// [167] as mãos abertas de JESUS mais BAIXAS (v 600): a concha do CONCHA_B ficava a < 3% do cabelo comprido dele num plano aberto (regra 199)
const CONCHA_J = { ...SOLTO_O, ...ikBaixo(-1, 150, 605), ...ikBaixo(1, 450, 605), concha: true };
// [167 · r2 · regras 85/32/4/197] RECEBER de braços abertos: o COTOVELO fica onde está no braço solto (ao lado do corpo, 35 px para fora do ombro) e só o ANTEBRAÇO
//   gira para FORA e para cima (th, 57° por padrão), as palmas para cima, cada mão do seu lado (nem o "W" dos ikBaixo, com os cotovelos juntos no peito, nem o losango da CONCHA,
//   com as mãos juntas no meio e os cotovelos para fora); no caminho a mão nunca passa pelo quadril com o cotovelo aberto
const ABRE167 = (k, th = 1.0) => { k = sm(clamp(k)); const o = { ...SOLTO_O, concha: k > 0.6 };
  for (const sd of [-1, 1]) { const b = bracoPos(SOLTO_O, sd); Object.assign(o, angDe(sd, Math.atan2(b.cot[0] - OMBRO[sd], b.cot[1] - 455), sd * th * k)); } return o; };
// ═════════ [167 · revisão r1, bloqueante 2] o MORRO DA CRUZ VAZIA (de 026/086/091, já aprovado): o capim, os morros e, LONGE, o morro com a CRUZ VAZIA em
//   silhueta escura (sem ninguém nela: regra 20); Jesus de pé no capim, perto. "morreu" = a cruz vazia lá atrás e ele de cabeça baixa, de olhos fechados;
//   "ressuscitou" = a luz chega por trás dele, ele abre os olhos, ergue o rosto e abre as mãos (o 07). Longe da rua (x = TUX) ═════════
const TUX = 2400, CRUZ7 = [TUX - 15.5, 8.0, -46], JES7 = [TUX, 0];
{ add(scene, new THREE.Mesh(box(160, 0.06, 160), toon('#ffffff', { map: capim('#9ab65e', 40) })), TUX, 0, -30, 0);
  morros(TUX, -110, 6, 200);
  const morro = add(scene, new THREE.Mesh(esfera(16, 32, 16), toon('#8a9a5a')), CRUZ7[0], -9.4, CRUZ7[2], 0); morro.scale.set(1.3, 1, 0.6);
  const corC = toon('#3a2620');
  const CRUZ7_M = [add(scene, new THREE.Mesh(box(0.42, 5.4, 0.42), corC), CRUZ7[0], 6.6 + 2.7 - 0.3, CRUZ7[2], 0.06)];
  add(scene, new THREE.Mesh(box(3.0, 0.38, 0.38), corC), CRUZ7[0], 6.6 + 3.9, CRUZ7[2], 0.06);
  oliveira(TUX + 6.5, -7.0, 1.1); arbusto(TUX + 3.2, -3.0, 1.0); arbusto(TUX - 3.6, -4.0, 0.9); }
