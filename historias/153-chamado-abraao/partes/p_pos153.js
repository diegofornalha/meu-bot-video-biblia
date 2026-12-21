// ═════════ [153] posições, caminhadas, luzes, altar e tenda ═════════
// Todos os que andam vão para a DIREITA do mundo (+x) e da tela (a câmera olha para −z): Harã → Canaã → Betel → Neguebe (regra 104).
Object.assign(SEED, { abrao: 5, sarai: 11, lo: 19, sv1: 23, sv2: 29, cn1: 31, cn2: 37, cn3: 43 });
Object.assign(FASE, { abrao: 0, sarai: 1.7, lo: 0.9, sv1: 2.3, sv2: 0.4, cn1: 1.2, cn2: 2.8, cn3: 0.6 });
// HARÃ: os lugares de cada um (01–07)
const AH = [HAR, -0.4], SH = [HAR - 0.95, -1.2], LH = [HAR - 1.8, -0.75];
// a caminhada RETA e constante (o plano inteiro andando: v ≥ 0,5 m/s, nada de andar no lugar) e a caminhada que começa/para (passa de 135)
const reto = (tt, t0, A, v, dz = 0) => ({ p: [A[0] + v * (tt - t0), A[1] + dz * (tt - t0)], k: 1 });
const vaiDe = (tt, t0, t1, A, B) => tt <= t0 ? { p: A, k: 0 } : tt >= t1 ? { p: B, k: 0 } : passa(tt, t0, t1, A, B);
const passoDe = (k, t, w) => { if (w.k > 0.001) (_caminho = _caminho || {})[k] = w.k; return andaK(t, FASE[k] || 0, w.k); };   // (o passo fica registrado para a A6)
// a CARAVANA (10–11, 17, 21): Abrão na frente; os outros atrás dele, cada vez mais FUNDO e à esquerda (a fila recua na tela: todos cabem, ninguém tapa ninguém)
const FILA = { abrao: [0, 0], sarai: [-1.1, -0.8], lo: [-2.2, -1.6], sv1: [-2.8, -2.1], sv2: [-4.0, -2.8] };
const CARAV = ['abrao', 'sarai', 'lo'];   // (11/17/21: a família na estrada; os servos com os bens aparecem no 10b)
// estado das regras próprias [153] (zerado a cada quadro no render)
let _luzDeus = null, _luzChao = null, _altar = null, _tenda = null, _caminho = null, _peles = null, _reage = null, _pedra = null;
const LUZ_PLANOS = ['03', '04', '05', '06', '14', '15', '20', '22'];   // onde a luz de Deus pode estar (A1 / I1 herdada)
// ——— a LUZ DE DEUS que ENTRA PELA BORDA (A1): peças ALONGADAS do pool 'd' em diagonal, de um ponto FORA do quadro (o canto de cima do lado 'lado') até um ponto
//     ATRÁS do cartão (o ombro do lado da luz, 0,45 m para trás); e o brilho alongado atrás dos ombros. Nada redondo, nada na frente do rosto ———
const LUZ_ALONG = 2.0;   // (A1) cada peça tem o comprimento ≥ 2× a largura (nunca disco)
function raio(S, E, o, larg, n = 7) { const qi = cam.quaternion.clone().invert(), v = E.clone().sub(S).applyQuaternion(qi), ang = Math.atan2(v.y, v.x), L = Math.hypot(v.x, v.y), pcs = [];
  for (let i = 0; i < n; i++) { const f = (i + 0.5) / n, P = S.clone().lerp(E, f), w = larg * lerp(0.7, 1.0, f), l = Math.max(LUZ_ALONG * w * 1.05, 2.2 * L / n);
    const m = glowT('d', P.x, P.y, P.z, w, o * 0.5, l); if (m) { m.rotateZ(ang - Math.PI / 2); m.userData.feixe = true; pcs.push(m); } }
  return pcs; }
const noCanto = (lado, E, ny = 1.32) => V3(lado * 1.35, ny, E.clone().project(cam).z).unproject(cam);   // o ponto FORA do quadro na MESMA profundidade de E (as peças nunca ficam mais perto da câmera que E)
function luzBorda(k, lado, o, larg = null) { if (o <= 0.01) return; const s = cards[k].m.scale.x, E = atras(poseCartao(k, 300 + lado * 95, 520), 0.45), d = cam.position.distanceTo(E), S = noCanto(lado, E);
  const lg = larg ?? 0.42 * d / 5.5, pcs = raio(S, E, o, lg), H0 = atras(poseCartao(k, 300, 600), 0.45), h = glowT('d', H0.x, H0.y, H0.z, 1.5 * s, 0.32 * o, 3.2 * s);
  if (h) pcs.push(h); _luzDeus = { k, lado, S, E, o, pcs }; }
// a luz que desce até um ponto do MUNDO (05: as terras longe; 15: o chão em volta de Abrão): o feixe da borda até E e as manchas deitadas no chão
function luzAte(lado, E, o, larg, ny = 1.32) { if (o <= 0.01) return []; const S = noCanto(lado, E, ny), pcs = raio(S, E, o, larg); _luzDeus = { k: null, lado, S, E, o, pcs }; return pcs; }
function luzNoChao(pts, o) { let i = 0; for (const [x, z, sx, sz, oo] of pts) { const m = CHAO_LUZ[i++]; if (!m) break; const a = oo * o; if (a <= 0.01) continue;
    m.visible = true; m.position.set(x, 0.07 + 0.003 * i, z); m.scale.set(sx, sz, 1); m.material.opacity = Math.min(1, a); } }
// ——— o ALTAR (A4): as pedras do altar à vista são as n primeiras; a pedra que anda fica ENTRE AS MÃOS de Abrão ———
function altar(A, n) { A.G.visible = true; A.ps.forEach((m, i) => m.visible = i < n); }
const slotW = (A, i) => V3(A.C.x + ALTAR_SLOTS[i][0], ALTAR_SLOTS[i][1], A.C.z + (i % 2 ? 0.03 : -0.02));
// o caminho da pedra: na pilha até T[0]; sobe até T[1]; vai de lado até sobre o lugar dela no altar até T[2]; desce até T[3] (pousada)
function pedraEm(t, T, P0, P1) { const sobe = 0.0, a = P0.clone(), b = P0.clone().setY(P0.y + sobe), c = P1.clone().setY(P0.y + sobe);
  if (t < T[0]) return a; if (t < T[1]) return a.lerp(b, ease(t, T[0], T[1])); if (t < T[2]) return b.lerp(c, ease(t, T[1], T[2])); if (t < T[3]) return c.lerp(P1, ease(t, T[2], T[3])); return P1.clone(); }
// ——— a TENDA (A5): o pano SOBE pelo mastro (escala y de 0,3 a 1) quando Abrão puxa a corda (a mão na ponta da corda) ———
function tenda(k01) { TENDA.visible = true; MASTRO.visible = true; TENDA.scale.set(1, lerp(0.3, 1, clamp(k01)), 1); TENDA.updateMatrixWorld(true); }
function corda(A, B) { CORDA.visible = true; const d = B.clone().sub(A), L = d.length(); CORDA.position.copy(A).addScaledVector(d, 0.5); CORDA.scale.set(1, L, 1); CORDA.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); CORDA.updateMatrixWorld(); }
const TOPO_MASTRO = () => V3(TENDA_C.x, TENDA_HM + 0.2, TENDA_C.z);
// poses
const ABRE_P = { ...SOLTO_O, ...ikBaixo(1, 470, 560), concha: 'd' };   // (20) a mão DIREITA aberta para o lado da luz, a palma para CIMA; a esquerda solta (regras 4/32/77/85; nada de punhos em W)
const PALMA_DA = { ...SOLTO_O, ...ikBaixo(1, 470, 560), concha: 'd' };   // a palma direita para cima, aberta para o lado (para a luz / para a terra)
const PALMA_EA = { ...SOLTO_O, ...ikBaixo(-1, 130, 560), concha: 'e' };
// os enquadramentos (D = distância, DY = altura da câmera acima do alvo)
const F_PERTO = 34, F_ABERTO = 38;
// ═════════ [153] os caminhos de cada plano (posição [x, z] e o 'k' do passo) ═════════
// 08/09 · HARÃ: Abrão PARTE (anda reto para +x a 0,6 m/s desde 18,3); Ló vem atrás mais depressa (1,1 m/s desde 19,0, um pouco mais fundo) e, alcançado, segue a 0,6
const V_AB = 0.6;
const abraoH = tt => tt <= 18.3 ? { p: AH, k: 0 } : { p: [AH[0] + V_AB * (tt - 18.3), AH[1]], k: ease(tt, 18.3, 18.55) };
const LO_T1 = 22.0;
const loH = tt => { if (tt <= 19.0) return { p: LH, k: 0 }; const z = lerp(LH[1], -2.4, ease(tt, 19.0, 20.0)), x1 = LH[0] + 1.1 * (Math.min(tt, LO_T1) - 19.0) + V_AB * Math.max(0, tt - LO_T1);
  return { p: [x1, z], k: ease(tt, 19.0, 19.25) }; };
// 10/10b/11 · a ESTRADA: a caravana inteira anda a V_EST, cada um no seu lugar da FILA
const V_EST = 0.7, EST_Z = -0.3;
const naEstrada = (k, tt) => ({ p: [RD + V_EST * (tt - 23.01) + FILA[k][0], EST_Z + FILA[k][1]], k: 1 });
// 12 · SIQUÉM: Abrão chega da esquerda e PARA à direita do carvalho
const CH12 = [[SIQ - 2.3, -0.4], [SIQ - 1.4, -0.4]], AS = [SIQ + 2.2, -0.4], LS = [SIQ + 3.6, -1.2];   // (12: à ESQUERDA do carvalho, o tronco nunca atrás da cabeça; 13v/14/15: mais adiante, de frente para a aldeia)
const chega12 = tt => vaiDe(tt, 28.2, 29.95, CH12[0], CH12[1]);
// 13 · a ALDEIA dos cananeus: os três conversando junto da porta
const CN1 = [SIQ + 14.5, -13.4], CN3 = [SIQ + 15.35, -13.2], CN2 = [SIQ + 16.2, -13.0];
// 17 / 21 / 22 · as montanhas e o Neguebe: a caravana do mesmo jeito; o 22 só Abrão, de perto
const montes = (k, tt) => ({ p: [BET - 20 + V_EST * (tt - 44.19) + FILA[k][0], EST_Z + FILA[k][1]], k: 1 });
const deserto = (k, tt) => ({ p: [NEG + V_EST * (tt - 54.43) + FILA[k][0], EST_Z + FILA[k][1]], k: 1 });
const fim22 = tt => ({ p: [NEG + 12 + V_EST * (tt - 57.86), -0.4], k: 1 });
// 18 · a TENDA: Abrão à direita do mastro, puxando a corda com a mão ESQUERDA; Ló mais atrás, à direita
const AT = [TENDA_C.x - 1.35, TENDA_C.z + 0.75], LT = [TENDA_C.x - 2.4, TENDA_C.z - 0.1];   // (Abrão à ESQUERDA do mastro, a mão DIREITA na corda: no corte 17 → 18 ele muda de lado na tela)
const cordaMao = tt => V3(AT[0] + 0.5, lerp(1.28, 1.0, ease(tt, 46.97, 47.45)), AT[1] + 0.02);   // (de 46,9: antes a mão SOBE do lado do corpo até a corda, 46,72–46,9)
// 05 · a TERRA que Deus vai mostrar (longe, à direita)
const TERRA05 = V3(HAR + 12, 0.06, -20);
// 16 / 19 · os tempos do altar: [pega, levanta, passo, pousa] e o soltar das mãos
const T16 = [41.6, 42.0, 42.6, 42.9], T19 = [49.1, 49.4, 49.62, 49.81];   // (o 19 começa com a pedra já nas mãos, baixa: ergue, leva à frente e pousa em "altar", 49,81)
// o SACO de grãos carregado com as duas mãos
const SACO_P = { ...SOLTO_O, ...ikBaixo(-1, 250, 690), ...ikBaixo(1, 350, 690), saco: true };   // (os braços quase retos e os cotovelos COLADOS ao corpo, o saco pendurado na frente: regra 133)
// os enquadramentos de cada plano (X/Z = o alvo relativo ao lugar, D = distância, DY = altura da câmera acima do alvo, YAW = graus)
const A_X02 = -0.75, A_D02 = 8.5, A_D06 = 6.0, A_X08 = 1.1, A_D08 = 8.5, A_X09 = 1.8, A_D09 = 7.2, A_YAW09 = -28, A_X10 = -0.45, A_D10 = 6.0, A_X10B = -2.7, A_Z10B = -2.75, A_D10B = 7.0;
const A_XC = -0.75, A_ZC = -1.1, A_DC = 10.0, A_DYC = 1.4, A_YAWC = 0;   // 11/17/21: a câmera da CARAVANA (de frente pela direita, acompanha a 0,85 da velocidade: a fila recua em diagonal, ninguém tapa ninguém)
const A_X12 = -1.05, A_Y12 = 1.5, A_Z12 = -1.5, A_YAW12 = 0, A_D12 = 10.5, A_DY12 = 0.4;
const A_X13 = 15.35, A_Z13 = -13.2, A_D13 = 7.5, A_X13V = 3.28, A_Z13V = -1.67, A_YAW13V = -17, A_D13V = 8.5, A_YAW14 = -2;
const A_X15 = 0.0, A_Z15 = -1.5, A_YAW15 = 0, A_D15 = 8.0, A_DY15 = 1.2, A_D16 = 6.5;
const A_D16R = 7.9, A_YAW20 = -24, A_D20 = 8.1;   // [rev 1] o 16 recuado (o 19 continua com A_D16) e o 20 de outro ângulo
const A_X18 = -0.6, A_Z18 = 0.6, A_D18 = 9.5, A_DY18 = 0.6, A_D22 = 4.6;
// as mãos NA pedra com os cotovelos para BAIXO (a pedra pesada carregada baixa, braços quase retos: nada de cotovelo aberto na altura do quadril, regras 4/82)
const maosBaixo = (k, C, w) => { const Rr = camR(), a = uvVis(k, C.clone().addScaledVector(Rr, -w)), b = uvVis(k, C.clone().addScaledVector(Rr, w)); return { ...ikOut(-1, a[0], a[1] + 20), ...ikOut(1, b[0], b[1] + 20) }; };
const PEDRA_W = 0.24;   // as mãos dos dois lados da pedra (metade da largura dela, 0,21 m, e um pouco mais)
