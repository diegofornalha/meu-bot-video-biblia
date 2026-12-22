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
