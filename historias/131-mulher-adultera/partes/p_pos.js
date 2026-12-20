// ═════════ [131] posições, poses, as PEDRAS e os TRAÇOS no chão (o pátio do templo em x = OX = 2600, a câmera do lado de +z) ═════════
// vista de cima: JESUS sentado sobre os calcanhares à ESQUERDA do meio (o ajoelhado aprovado com as SOLAS à mostra e a câmera alta: regras 1/53/57/196);
//   o POVO que escuta mais à esquerda, em arco e em profundidades diferentes; a MULHER no meio; os quatro ESCRIBAS/FARISEUS à direita, em arco desencontrado
//   (os dois MAIS VELHOS — anc1 e o velho — mais para a direita: saem primeiro, pela direita, sem passar diante de ninguém)
const LJ = [OX - 0.9, -1.6], LMU = [OX + 0.3, -0.85], LF1 = [OX + 1.35, -0.55], LF2 = [OX + 2.3, -1.15], LA1 = [OX + 3.25, -0.7], LVE = [OX + 4.2, -1.3];   // (≥ 0,95 m entre vizinhos: as mãos nunca encostam no cartão do outro)
const POVO = { am1: [OX - 2.0, -0.9], homem: [OX - 2.95, -1.3], am2: [OX - 3.9, -0.85] };   // (numa fila larga: de cima, nenhuma cabeça encosta na mão de outro)
const LUG = { jesus: LJ, mulher: LMU, fa1: LF1, fa2: LF2, anc1: LA1, velho: LVE, ...POVO };
const ACUS = ['fa1', 'fa2', 'anc1', 'velho'];
Object.assign(SEED, SEED131);
// ——— poses (todas de base aprovada: ikBaixo/ikFora/ikRamo com o cotovelo BAIXO; palma PARA CIMA nas falas: regras 58/75) ———
const FALA_JD = { ...SOLTO_O, ...ikBaixo(1, 480, 562), concha: 'd' };     // a palma DIREITA para cima, para quem está à direita (de 119/124)
const FALA_JE = { ...SOLTO_O, ...ikBaixo(-1, 120, 562), concha: 'e' };    // a palma ESQUERDA para cima, para quem está à esquerda (de 119/124)
const TU_JD = { ...SOLTO_O, ...ikBaixo(1, 545, 560), concha: 'd' };
const TU_JE = { ...SOLTO_O, ...ikBaixo(-1, 55, 560), concha: 'e' };        // o espelho do TU_JD: Jesus SENTADO ensina com a palma esquerda estendida para o lado (a FALA_JE, no chão, punha a mão a < 3% da barba: regra 199)       // "tu/vai": a mão direita estendida para a frente e para o lado, palma para cima (de 124: MOSTRA_D)
const FALA_FE = { ...SOLTO_O, ...ikBaixo(-1, 125, 565), concha: 'e' };    // o fariseu fala com a palma ESQUERDA para cima (para Jesus, à esquerda)
// "um aponta": fa1 mostra a mulher (à esquerda dele) com o braço ESQUERDO na altura do peito, quase esticado, o dedo indicador (dedoE aprovado de 050) na linha
//   ombro → mulher (regra 173), o cotovelo abaixo do ombro (nunca em T: regras 132/176), sem encostar nela (a mão a > 0,7 m dela)
const APONTA_F1 = { ...SOLTO_O, ...ikBaixo(-1, 80, 545), dedoE: true };
const arco = (A, B, k) => { k = clamp(k); const o = { ...(k > 0.5 ? B : A) }; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n], B[n], k); return o; };   // gira os ângulos (de 124)
// o andar que PARA: a amplitude da passada morre com 'anda' (de 124: nada de parar no meio do passo, regra 2)
const andaK = (t, ph, anda) => anda > 0.001 ? { walk: Math.asin(clamp(anda * Math.sin(t * 9 + ph), -1, 1)), bob: -Math.abs(Math.sin(t * 9 + ph)) * 0.012 * anda } : {};
// quanto FALTA andar (m) entre tA e tB: velocidade constante e, nos últimos 0,45 s, freia até vf (≥ 0,5 m/s: regra 10/053) e para em tB
const falta = (d0, tA, tB, t, vf = 0.6) => { const Tb = 0.45, T = tB - tA, v = (d0 - vf * Tb / 2) / (T - Tb / 2); if (t <= tA) return d0; if (t >= tB) return 0;
  const u = t - tA; if (u <= T - Tb) return d0 - v * u; const w = u - (T - Tb); return d0 - v * (T - Tb) - (v * w - (v - vf) / (2 * Tb) * w * w); };
const andando = (tA, tB, t) => t > tA && t < tB ? 1 - ease(t, tB - 0.12, tB) : 0;
// quanto JÁ andou (m) quem sai a partir de tA: arranca a 0,7 m/s e chega a v em 0,3 s
const saiu = (tA, t, v = 1.45) => { const u = t - tA; if (u <= 0) return 0; if (u < 0.3) return 0.7 * u + (v - 0.7) / 0.6 * u * u; return 0.7 * 0.3 + (v - 0.7) * 0.15 + v * (u - 0.3); };
// ——— a CHEGADA (03/04): os quatro e a mulher ENTRAM andando da direita para a esquerda (regra 104: DIR.entra = −1); os fariseus param em 8,25 ("colocam"),
//     todos param em 8,25 ("colocam"); ela, um passo atrás deles, dá o último passo para o MEIO (8,45–8,9) enquanto fa1 aponta o lugar ———
const CHEGA = Object.fromEntries(['fa1', 'fa2', 'anc1', 'velho', 'mulher'].map(k => [k, [1.8, 4.9, 7.9]]));   // [rev 1] (~0,6 m/s, param em 7,9: a mulher já no quadro do 03, à direita; fa1 inteiro em 6,5, antes de "fariseus")   // [distância, início, parada]
const posChega = (k, t) => { const c = CHEGA[k], L = LUG[k]; return c ? [L[0] + falta(c[0], c[1], c[2], t), L[1]] : L; };
// ——— a SAÍDA (18/19), "um por um, primeiro os mais velhos": cada um LARGA a pedra (se tem) e sai andando para a DIREITA (DIR.sai = +1), de lado, câmera fixa (regras 38/51) ———
const SAI = { velho: 35.35, anc1: 35.65, fa2: 37.3, fa1: 37.6 };   // (o de trás e mais à direita sai primeiro: ninguém passa na frente de quem ainda está)
const SAI_Z = { fa1: 0.25, fa2: 0.25 };   // (os dois últimos saem lado a lado: fa1 um pouco para a frente, fa2 para trás; de cima, a mão de um não passa na cabeça do outro)
const posSai = (k, t) => { const L = LUG[k], s = SAI[k]; return s !== undefined ? [L[0] + saiu(s, t), L[1] + (SAI_Z[k] ?? 0.25) * saiu(s, t) / 3] : L; };   // (um leve desvio para a frente: nada de fila reta)
// [rev 2] de pé de novo (21), Jesus dá UM passo para a esquerda e para a frente (42,0–42,6, ~0,65 m/s, o corte 21 → 22 no meio do passo) e fica lá até o fim: os sulcos que ele riscou ficam
//   LONGE dos pés dele (de pé no lugar onde escreveu, o risco saía do calcanhar: lia rabo). O passo é a pausa do "cadê todo mundo?", olhando em volta
const LJ2 = [LJ[0] - 0.25, LJ[1] + 0.30], PASSO_J = [42.0, 42.6];   // (o passo começa no fim do 21, logo que ele fica de pé — a câmera do 21 acompanha —, e o corte cai no meio dele)
const posJesus = t => { const k = clamp((t - PASSO_J[0]) / (PASSO_J[1] - PASSO_J[0])); return [lerp(LJ[0], LJ2[0], k), lerp(LJ[1], LJ2[1], k)]; };
const posTodos = (k, t) => { if (k === 'jesus' && t >= PASSO_J[0]) return posJesus(t); if (SAI[k] !== undefined && t > SAI[k]) return posSai(k, t); return CHEGA[k] && t < CHEGA[k][2] ? posChega(k, t) : LUG[k]; };
// [rev 1] Jesus de PÉ no 01 (o templo, câmera baixa) e se senta em "sentado" (2,40–2,90, no 02, do alto)
// ——— JESUS no chão: ajoelhado-sentado sobre os calcanhares (aj 1, solas), de pé entre "levanta" e "volta a escrever", de novo no chão até "olha", de pé no fim.
//     Cada troca é ANIMADA em 0,5 s (regra 2); "levanta" sobe o topo da cabeça ≥ 15% da tela (regra 63, medido na AUDIT LV1) ———
const AJ_J = t => ease(t, 2.40, 2.90) - ease(t, 26.80, 27.30) + ease(t, 30.98, 31.48) - ease(t, 41.45, 41.95);
// ——— as PEDRAS: duas rochas pequenas (as formas de rocha() de sempre, um dodecaedro achatado com contorno), cinza-areia: ≥ 40 de luminância contra o manto de quem segura
//     (regra 55) e contra as lajes. Ficam numa mão BAIXA, caída ao lado da coxa (a pose solta, v ≈ 690), NUNCA erguidas (AUDIT PD1); ao sair, a mão se abre e a pedra CAI
//     reto no chão (só desce: PD2) e fica ali, no mesmo lugar, até o fim (o chão "conta" que eles largaram) ———
const PEDRA_COR = '#a39a8c', PEDRA_RAIO = 0.105;
const PEDRAS = [0, 1].map(i => { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(PEDRA_RAIO, 0), toon(PEDRA_COR)); contorno(m, 0.012); m.scale.set(1.0, 0.8, 0.9); m.rotation.set(0.4 + i, 0.7 * i, 0.2); m.visible = false; scene.add(m); return m; });
const PEDRA_DE = [{ k: 'anc1', sd: 1, larga: 35.5 }, { k: 'fa1', sd: 1, larga: 37.5 }];
const PEDRA_DESDE = 0;   // as pedras estão nas mãos desde a ENTRADA (nada de pedra que surge na mão entre planos)
const pedraChao = i => { const D = PEDRA_DE[i], L = LUG[D.k]; return V3(L[0] + 0.26, 0.03 + PEDRA_RAIO * 0.8, L[1] + 0.12); };   // onde ela pousa (fixo no mundo: o mesmo em todos os planos)
const T_QUEDA = Math.sqrt((0.66 - 0.1) / 4.9);   // ~0,34 s da mão (~0,66 m) ao chão
let _pedra = [];   // (AUDIT PD) o estado de cada pedra neste quadro: { i, estado: 'mao' | 'cai' | 'chao', dono, sd, P }
// a pedra i no quadro: na mão (depois do P_ do dono: W11), caindo ou no chão
function pedraQuadro(i, t) { const D = PEDRA_DE[i], m = PEDRAS[i], c = cards[D.k];
  if (t < PEDRA_DESDE) return;
  if (t < D.larga) { if (!c.m.visible || !_pose[D.k]) return; const A = frente(maoW(D.k, D.sd), 0.05); m.position.copy(A); m.visible = true; m.updateMatrixWorld(); segura('pedra', D.k, D.sd, A, PEDRA_COR); _pedra.push({ i, estado: 'mao', dono: D.k, sd: D.sd, P: A.clone() }); return; }
  const a = t - D.larga, G = pedraChao(i);
  if (a < T_QUEDA && c.m.visible && _pose[D.k]) { const H0 = frente(maoW(D.k, D.sd), 0.05), k = a / T_QUEDA; m.position.set(lerp(H0.x, G.x, k), Math.max(G.y, H0.y - 4.9 * a * a), lerp(H0.z, G.z, k)); m.visible = true; m.updateMatrixWorld(); _pedra.push({ i, estado: 'cai', dono: D.k, P: m.position.clone() }); return; }
  m.position.copy(G); m.visible = true; m.updateMatrixWorld(); _pedra.push({ i, estado: 'chao', P: G.clone() }); }
// ——— os TRAÇOS no chão: Jesus escreve com o DEDO (p.dedo, aprovado de 038) na poeira das lajes, ao lado da mão direita. São ONDAS suaves (nenhuma letra, nenhum
//     número: regra 20; AUDIT TR1 — nada de quina, de cruzamento ou de risco reto curto, que formam letra, regra 179). A marca é um sulco mais escuro com a borda clara,
//     num decalque no chão (o canvas é redesenhado do zero a cada quadro a partir de t: regra 198). Coordenadas: u para +x, w para LONGE da câmera (−z), a partir de Jesus ———
const RISCO_W = 1.0, RISCO_D = 0.8, RISCO_C = V3(LJ[0] + 0.45, 0.034, LJ[1] - 0.4), RISCO_PX = 1000;   // 1 px = 1 mm
const RISCO_CV = canvas(RISCO_W * RISCO_PX, RISCO_D * RISCO_PX), RISCO_G = RISCO_CV.getContext('2d'), RISCO_TX = tex(RISCO_CV);
const RISCO = new THREE.Mesh(new THREE.PlaneGeometry(RISCO_W, RISCO_D), toon('#ffffff', { map: RISCO_TX, transparent: true, depthWrite: false }));
RISCO.rotation.x = -Math.PI / 2; RISCO.position.copy(RISCO_C); RISCO.renderOrder = 2; scene.add(RISCO);
const onda = (u0, u1, w, A, P, ph = 0) => { const n = Math.round((u1 - u0) / 0.01), o = []; for (let i = 0; i <= n; i++) { const u = u0 + (u1 - u0) * i / n; o.push([u, w + A * Math.sin(2 * Math.PI * (u - u0) / P + ph)]); } return o; };
// os traços (u, w em metros a partir de Jesus) e quando cada um é riscado: duas sessões ("fica escrevendo", 21,38–22,9; "volta a escrever", 31,6–33,2)
// [131 · revisão no olho] as quatro ondas PARALELAS (a mesma fase no chão: sin(2πu/P)), como marolas na poeira: de perto, ondas em fase com 3,5 cm entre si nunca se
//   encostam nem se cruzam (com fases diferentes, de cima, viravam um desenho/sinal); [rev 1] traço GROSSO (22 mm, halo 34 mm: de cima, rasante, ele afina)
const ONDA_P = 0.16, ondaF = (u0, u1, w) => onda(u0, u1, w, 0.016, ONDA_P, 2 * Math.PI * u0 / ONDA_P);
// [rev 1] o braço que escreve fica ESTICADO (a ponta do dedo a r ≈ 289 do ombro, o cotovelo ≥ 83 abaixo do pivô do ombro, ≥ 60 abaixo da quina do ombro desenhado: nada de braço em T, nem de mão no quadril):
//   cada traço é um ARCO longo varrido com o braço esticado (θ 12° → 46° a partir da vertical: a corda > 35 cm, TR1), com 3 ondinhas de ±1), medido do chão para o cartão na câmera PARADA
//   da escrita (CAM_ESC) por scratchpad/arco.mjs; o 2º com Jesus inclinado LEAN_ESC graus (cai ao lado do 1º, sem cruzar)
let TRACOS = [
  { p: [[0.4434,0.286],[0.4467,0.286],[0.4501,0.286],[0.4537,0.2858],[0.4573,0.2856],[0.4611,0.2853],[0.4649,0.2849],[0.4689,0.2845],[0.473,0.2842],[0.4772,0.284],[0.4814,0.2838],[0.4856,0.2839],[0.4897,0.2843],[0.4938,0.2849],[0.4978,0.2859],[0.5017,0.2873],[0.5054,0.2891],[0.5089,0.2913],[0.5122,0.2939],[0.5153,0.297],[0.5181,0.3005],[0.5207,0.3043],[0.523,0.3084],[0.5252,0.3127],[0.5272,0.3172],[0.5291,0.3217],[0.5308,0.3263],[0.5326,0.3308],[0.5344,0.3351],[0.5362,0.3391],[0.5382,0.3429],[0.5403,0.3463],[0.5427,0.3493],[0.5453,0.3518],[0.5482,0.3538],[0.5514,0.3553],[0.5549,0.3563],[0.5586,0.3568],[0.5626,0.3568],[0.5667,0.3564],[0.5711,0.3555],[0.5756,0.3543],[0.5801,0.3527],[0.5847,0.3509],[0.5893,0.3488],[0.5939,0.3467],[0.5983,0.3445]], a: 21.30, b: 21.97, ln: [2.5, 1, 0, 8] },
  { p: [[0.4276,0.3168],[0.431,0.3171],[0.4346,0.3174],[0.4382,0.3175],[0.442,0.3175],[0.4459,0.3175],[0.4499,0.3174],[0.4541,0.3174],[0.4583,0.3174],[0.4626,0.3174],[0.467,0.3176],[0.4713,0.318],[0.4756,0.3187],[0.4798,0.3197],[0.4838,0.321],[0.4877,0.3226],[0.4914,0.3247],[0.4948,0.3272],[0.498,0.3302],[0.5009,0.3335],[0.5035,0.3372],[0.5059,0.3412],[0.508,0.3455],[0.5099,0.35],[0.5115,0.3547],[0.5131,0.3594],[0.5146,0.3642],[0.516,0.3688],[0.5175,0.3733],[0.519,0.3775],[0.5208,0.3815],[0.5227,0.3851],[0.5249,0.3882],[0.5274,0.391],[0.5303,0.3932],[0.5334,0.395],[0.5369,0.3963],[0.5408,0.3971],[0.5449,0.3974],[0.5492,0.3973],[0.5538,0.3968],[0.5586,0.3959],[0.5634,0.3946],[0.5684,0.3932],[0.5733,0.3915],[0.5782,0.3897],[0.5831,0.3878]], a: 31.65, b: 33.10, ln: [2.5, 1, 0, 8] },
];
// [rev 2] enquanto risca, o corpo BALANÇA de leve para o lado (ln: [amplitude em graus, ciclos no traço, fase]): é esse balanço, com o braço que dobra um pouco no começo,
//   que faz a onda IRREGULAR do sulco (medido por scratchpad/arco2.mjs com o mesmo balanço). Nas pontas do traço o extra é 0 (sin de meio ciclo)
const leanTraco = t => { for (const T of TRACOS) if (T.ln) { const [A, c, ph, B = 0] = T.ln; if (t >= T.a && t <= T.b) { const f = (t - T.a) / (T.b - T.a); return A * Math.sin(2 * Math.PI * c * f + ph) + B * f; } if (t > T.b && t < T.b + 3) return B; } return 0; };   // (B: ele vai se INCLINANDO para o lado do traço enquanto risca, e fica assim até tirar a mão)
const tracoW = ([u, w]) => V3(LJ[0] + u, 0.036, LJ[1] - w);
// a ponta do dedo neste instante: no traço que está sendo riscado, ou indo (rente ao chão) do fim de um ao começo do seguinte
function pontaTraco(t) { for (let i = 0; i < TRACOS.length; i++) { const T = TRACOS[i]; if (t >= T.a && t <= T.b) { const k = (t - T.a) / (T.b - T.a), f = k * (T.p.length - 1), j = Math.min(T.p.length - 2, Math.floor(f)), r = f - j; return tracoW([lerp(T.p[j][0], T.p[j + 1][0], r), lerp(T.p[j][1], T.p[j + 1][1], r)]); }
    const N = TRACOS[i + 1]; if (N && t > T.b && t < N.a && N.a - T.b < 1.0) { const k = sm((t - T.b) / (N.a - T.b)), a = T.p[T.p.length - 1], b = N.p[0]; return tracoW([lerp(a[0], b[0], k), lerp(a[1], b[1], k)]); } }
  return null; }
let _riscoKey = '';
function desenhaRiscos(t) { const n = TRACOS.map(T => clamp((t - T.a) / (T.b - T.a))), key = n.map(x => x.toFixed(3)).join(',') + (TESTE || ''); RISCO.visible = n.some(x => x > 0);
  if (key === _riscoKey) return; _riscoKey = key; const g = RISCO_G; g.clearRect(0, 0, RISCO_CV.width, RISCO_CV.height);
  const px = ([u, w]) => { const P = tracoW([u, w]); return [(P.x - (RISCO_C.x - RISCO_W / 2)) * RISCO_PX, ((RISCO_C.z + RISCO_D / 2) - P.z) * RISCO_PX]; };   // (o plano deitado: +x → direita do canvas, −z → para cima... a textura vira com o rotation.x)
  // [rev 2] SULCO na poeira, não objeto: nada de contorno claro em volta. Primeiro a BORDA CLARA de baixo (a poeira empurrada, 8 mm para o lado da câmera, +z), depois
  //   o fundo um pouco mais ESCURO que a laje, translúcido; a largura afina nas pontas (o dedo entra e sai da poeira)
  const larg = f => 7 + 15 * Math.sin(Math.PI * Math.min(1, Math.max(0, f))) ** 0.6;
  for (const pass of [[0.008, 'rgba(244,228,190,0.75)', 0.55], [0, 'rgba(122,92,58,0.62)', 1]]) TRACOS.forEach((T, i) => { const m = Math.floor(n[i] * (T.p.length - 1)); if (m < 1) return;
    g.lineCap = 'round'; g.strokeStyle = pass[1]; for (let j = 1; j <= m; j++) { const a = px(T.p[j - 1]), b = px(T.p[j]); g.lineWidth = larg(j / (T.p.length - 1)) * pass[2] + (pass[2] < 1 ? 3 : 0); g.beginPath();
      g.moveTo(a[0], RISCO_CV.height - a[1] + pass[0] * RISCO_PX); g.lineTo(b[0], RISCO_CV.height - b[1] + pass[0] * RISCO_PX); g.stroke(); } });
  RISCO_TX.needsUpdate = true; }
// o braço que ESCREVE: a ponta do dedo no ponto G do chão (como ele APARECE no plano do cartão, da câmera do quadro); o cotovelo para FORA (ramo fixo: regra 48),
//   2 iterações para o dedo (a ponta fica 50 u à frente da mão, na direção do antebraço)
function bracoNoChao(k, G, aj, lean = 0) { const [u1, v1] = uvVis(k, G), a = lean * Math.PI / 180, du = u1 - 300, dv = v1 - 975;   // [rev 1] o cartão INCLINADO (lean, girado em torno de 300,975 no poseCartao): desfaz o giro
  const u0 = 300 + du * Math.cos(a) + dv * Math.sin(a), v0 = 975 - du * Math.sin(a) + dv * Math.cos(a), tip = [u0, v0 - 210 * aj]; let hand = [tip[0], tip[1] - 50], r = null;
  for (let it = 0; it < 3; it++) { const op = [1, -1].map(s => ikRamo(1, hand[0], hand[1], s)).map(x => ({ x, c: bracoPos({ ...SOLTO_O, ...x }, 1) })); const best = op.sort((a, b) => b.c.cot[0] - a.c.cot[0])[0]; r = best.x;
    const { cot, mao } = best.c, L = Math.hypot(mao[0] - cot[0], mao[1] - cot[1]) || 1; hand = [tip[0] - 50 * (mao[0] - cot[0]) / L, tip[1] - 50 * (mao[1] - cot[1]) / L]; }
  return { ...r, dedo: true }; }
// a ponta do dedo DESENHADA (mão + 50 u na direção do antebraço), no mundo
const pontaDedo = k => { const { cot, mao } = bracoPos(_pose[k].arms, 1), L = Math.hypot(mao[0] - cot[0], mao[1] - cot[1]) || 1; return poseCartao(k, mao[0] + 50 * (mao[0] - cot[0]) / L, mao[1] + 50 * (mao[1] - cot[1]) / L); };
// estado das regras próprias [131] (zerado a cada quadro no render)
let _escreve = null, _maoChao = null, _levantaJ = null, _anda131 = null, _climao = null, _perdoa = null;
const angCam = () => Math.atan2(cam.position.y - _alvo.y, Math.hypot(cam.position.x - _alvo.x, cam.position.z - _alvo.z)) * 180 / Math.PI;   // (de 110: a AUDIT V1 do ajoelhado)
let _clamor = null, _silencio = null, _despacha = null, _ajoelha = null, _metafora = false, _curada = null, _fe = null;   // (estado de 110: zerado no render; só o _ajoelha ainda é auditado)

// [rev 1] câmeras dos planos refeitos: [al x (rel. OX), al y, al z, yaw, d, dy, fov]
const K01 = [-0.9, 1.6, -3.0, -8, 7.2, -0.2, 42];
const K02 = [-1.1, 0.75, -1.6, -35, 3.0, 2.4, 40];
const K02B = [-3.05, 1.1, -1.0, -12, 6.6, 0.25, 47];   // [rev 1] (yaw −12: o arco escuro do portão sai de trás da cabeça de am2; +10 mostrava o fim do muro)
const K04 = [0.9, 1.2, -0.8, -10, 5.4, 3.0, 36];   // [rev 1] (medido: a mulher ~36% contra ~27% no fim do 03 — nada de jump cut —, fa1 40%; ângulo 29°: o templo fora do quadro)
const K07 = [-0.2, 0.8, -1.15, 26, 5.4, 4.7, 26];   // [rev 4] (o 07b) Jesus e a mulher, do alto (41°), 3/4 pela direita: Jesus sentado 28% MEDIDO (a altura real, sem S1), ela 40%
const K20 = [-0.2, 0.8, -1.15, 26, 5.4, 4.7, 26];   // [rev 4] Jesus e a mulher, do alto (41°), 3/4 pela direita: Jesus sentado 28% MEDIDO (sem S1), ela 40%; o pedaço dos sulcos à vista a ~5,3% (TR4; quase todo o resto atrás dela)
const FALA_F1TU = { ...SOLTO_O, ...ikBaixo(-1, 75, 585), concha: 'e' };   // [rev 4] (07a) "o que TU diz?": fa1 estende a palma ESQUERDA para cima, para a frente e para BAIXO, na direção de Jesus sentado (à esquerda, fora do quadro: regra 58)
const K26 = [-0.4, 1.2, -1.8, 0, 5.4, 4.0, 40];   // [rev 2] (Jesus deu o passo no 22: o quadro recentrado nos dois)
const POVO_FIM = { am1: [OX - 1.3, -4.25], homem: [OX - 0.42, -4.6], am2: [OX + 0.5, -4.35] };   // [rev 2] em PROFUNDIDADES diferentes (nada de fila reta de painel): am1 atrás de Jesus, o homem no meio e mais longe, am2 atrás dela   // [rev 1] no 26, o povo em volta, ATRÁS dos dois (do alto, acima deles no quadro; cada um alinhado atrás de um deles: a regra 105 mede só a largura)
const LEAN_ESC = -5;   // [rev 2] (para TRÁS do 1º: o braço do 2º não passa por cima dele)
const CAM_ESC = [0.06, 1.2, 16, 2.62, 1.9];   // [rev 1] a câmera PARADA da escrita (10 a partir de 21,2 e 16 a partir de 31,5): [dx de LJ, y do alvo, yaw, d, dy]
const K03 = [1.3, 1.0, -0.9, 0, 6.5, 0.8, 50];   // [rev 2] (dy 0,8: com a M1 no contorno DESENHADO, o turbante de fa1 e o véu da mulher ficam longe das linhas do templo)
