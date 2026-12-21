// ═════════ [151] posições, tempos e ajudantes próprios (só lugares, adereços e poses JÁ aprovados: regra 191) ═════════
// O TENTADOR é uma VOZ FORA DO QUADRO (decisão do coordenador): nunca aparece figura, sombra ou rosto. A presença dele na tela é só o VENTO DE AREIA claro (fumo() de 104,
//   cor de areia, baixo, abaixo da cintura de Jesus) que ENTRA pela esquerda em "chega" (05) e SAI pela direita em "vai embora" (18), e as tentações viram OBJETOS:
//   as pedras que lembram pães (06), a beira do alto do templo com o pátio lá embaixo (09–11) e os reinos com cúpulas douradas no vale (14–15).
Object.assign(SEED, { jesus: 37, anjo1: 89, anjo2: 97 });
// ——— onde Jesus fica em cada lugar ———
const J_M = [MX - 1.0, 0.55];                 // 01: o monte (o capim, a estrada de terra)
const J_D = [DSX, 0.6], J_D0 = [DSX - 1.4, 0.6];   // 02–08: o deserto (ele chega andando de J_D0 até J_D no 02)
const T_ANDA02 = [2.05, 3.78], LUZ02_K = 1.0;   // (a luz do 02 um pouco mais forte: a areia clara atrás dele)
const J_T = [TPX, 0.75];                      // 09–12: o alto do templo, a 0,55 m da beira (z 1,3)
const J_P = [PH + 0.2, 0.62], J_P0 = [PH - 1.4, 0.62];   // 13–21: a beira do penhasco (o monte alto); ele chega andando de J_P0 no 13
const T_ANDA13 = [34.5, 36.45];
const AN1 = [PH + 1.1, 0.45], AN2 = [PH - 0.42, 0.35];   // 19: os anjos dos dois lados de Jesus (anjo1 à direita, o que serve o pão)
const ANJO_ESC151 = 0.82;
const ANJO_PEGA = [128, 585], ANJO1_LUZ_DX = 0.24;   // [r1 · bloq. 1] onde o anjo1 segura o pão antes de estender: a mão FORA do corpo (à esquerda do ombro 214, abaixo do cotovelo)
// ——— os tempos das ações (conferidos em partes/tempos_151.json) ———
const FOME_T = [7.45, 7.95];                  // 04: a mão vai à barriga e a cabeça baixa ("fome" 7,71)
const CHEGA_T = [9.3, 10.45];                 // 05: o vento de areia entra pela esquerda ("chega" 9,58) [r1 · bloq. 4] o tufo da frente cruza a borda do quadro NA palavra
const CHEGA_X = [-2.35, -0.95];               // 05: o caminho do vento (x relativo a Jesus): de fora da borda esquerda até perto dele
const RODEIA_T = [12.1, 13.9], RODEIA_R = 0.28, RODEIA_DC = [0.22, 0.15];   // o anel baixo (≤ 0,24 m), deslocado para a frente e para a direita: nunca na frente do corpo de Jesus (FUMAÇA na frente)                // 06: [r1 · bloq. 4] o vento RODEIA as pedras em "transforma essas pedras em pão" (12,24–13,56): o tentador liga as pedras ao pão
const OLHA05_T = [9.6, 10.05];                // 05: Jesus vira a cabeça para a esquerda (o verbo "chega": olha para quem chega, fora do quadro)
const PEDRA_OLHA_T = [12.25, 12.7];           // 06: Jesus baixa o olhar para as pedras ("transforma" 12,24)
const NAO07_T = [14.4, 15.05];   // 07: a cabeça balança o "não" ("responde" 14,38)
const ERGUE08_T = [18.6, 19.15];              // 08: o rosto se ergue para o alto em "toda palavra" (18,82)
const LUZ08_T = 19.2;                         // 08: a luz suave do alto acende atrás dele ("palavra que sai da boca de deus" 19,18–20,90)
const OLHA11_T = [26.75, 27.3];               // 11: [r1 · bloq. 5] a cabeça e as pupilas descem para o vazio em "se joga" (26,94)
const C11 = [[TPX + 3.2, 3.0, 4.3], [TPX + 3.0, 2.9, 4.15]], L11 = [[TPX - 0.1, -1.0, 1.5], [TPX - 0.1, -1.0, 1.5]];   // 11: a câmera NO AR além da beira (z 4,3 > 1,3), alta e ao lado, olhando para baixo: Jesus na beira em cima, a muralha caindo e as casas do pátio lá embaixo
const C14 = [[PH - 0.6, 4.4, -4.0], [PH - 0.58, 4.35, -3.85]], L14 = [[PH + 4.5, -22, 40], [PH + 4.5, -22, 40]];   // 14: [r1 · bloq. 6] a câmera alta atrás de Jesus: ele à ESQUERDA, os reinos INTEIROS à direita e acima, no vale
const NAO12_T = [31.6, 32.25];   // 12: a cabeça balança o "não" ("não põe" 31,72)
const OLHA_REINO_T = [37.78, 38.28];          // 14: [r1 · bloq. 6] a cabeça e as pupilas GIRAM para os reinos DENTRO do plano ("mostra" 37,70)
const GLORIA_T = [39.45, 39.95];              // 14: a glória: as cúpulas brilham ("glória" 39,60)
const MOSTRA_T = [37.9, 39.0];                // 14: as cidades acendem uma a uma ("mostra todos os reinos")
const SAI_T = [45.1, 45.55], SAI_B = [47.0, 47.4];   // 16: o braço aponta para longe ("corta na hora" 45,02; "sai daqui" 46,08) e desce antes do corte
const ORA17_T = [48.0, 48.5];                 // 17: as mãos postas sobem ("adora" 48,36)
const LUZ17_T = 48.3;                         // 17: a luz do alto acende atrás dele
const VAI_T = [52.2, 53.6];                   // 18: o vento SAI pela direita ("larga mão e vai embora" 52,14–53,48)
const APARECE_T = [53.84, 54.36], PAO_DESDE151 = 53.84;              // 19: [r1 · bloq. 2] os anjos CRESCEM por escala dentro de um brilho atrás deles ("aparecem" 53,90; "anjos" 54,42): 0,45 s DENTRO do plano (regras 2/14)
const ANJO_LUZ_O = 0.38;   // 19: a opacidade da luz onde o anjo nasce (com 0,55 o miolo somado ao céu e ao cartão estourava em branco: ceu.mjs, 34 quadros ≥ 60 px em 53,97–55,0)
const LUZ_ANJO_T = [53.84, 54.0], ANJO_K0 = 0.12;    // 19: o anjo, com 12% do tamanho dentro da luz que acende desde o 1º quadro (nenhum cartão SURGE: A1), cresce até o tamanho
//   inteiro em 0,52 s. Abaixo de ~10% a textura do cartão mistura o contorno (mipmap) e a COR DO ROSTO medida varia 13–19% (medido: 0,025 → 0,084 de escala); de 0,084 em diante ela é constante
const QUARENTA_T = [4.05, 5.45, 5.7, 6.62], KN_MAX = 0.7;   // rampas LINEARES (a variação em 0,5 s fica constante e ≤ 30: regra 15)
const ESTR03 = [[-0.78, 0.9], [0.7, 0.86], [-0.5, 0.66], [0.52, 0.6], [-0.86, 0.5], [0.12, 0.93], [0.84, 0.42]];   // 03: as estrelas na metade de cima, longe da cabeça (NDC)   // 03: [r1 · bloq. 3] dia → NOITE ("quarenta noites" 5,66) → dia: o céu escurece, as estrelas acendem e apagam (regras 15/23)
const PAO_T0151 = 54.5, PAO_TP151 = 55.30;   // 19: o anjo estende o pão e ele troca de dono em "servir" (55,24–55,52)
// ——— cortes ———
const CORTES151 = [0, 2.0, 3.84, 6.67, 8.6, 11.11, 14.16, 16.53, 21.18, 23.14, 25.5, 29.68, 34.4, 37.7, 40.56, 44.5, 47.52, 51.2, 53.84, 56.52, 60.22];
// [151] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _altura151 = false, _reinoInteiro151 = false, _noite151 = null, _maoLuz151 = null, _vento151 = null, _pedras151 = null, _reinos151 = null, _anjos151 = null, _beira151 = null, _fome151 = null, _feixeEm151 = null;
// ——— as NUVENS: a posição de base de cada uma (o 03 as faz correr pelo céu: o tempo passando; volta à base em todo quadro) ———
NUVENS.forEach(g => { g.userData.base151 = g.position.clone(); });
// ——— o VENTO DE AREIA (a presença do tentador, sem figura): 9 tufos claros cor de areia, BAIXOS (0,15–0,75 m), andando juntos no sentido dir.
//   u = 0..1 o caminho: de X0 até X1 (mundo), em z Z; cada tufo tem atraso e altura próprios (nada em fila reta: regra 35) ———
// [r1 · bloq. 4 · regra 42] o tufo é BRANCO-creme quase opaco (0,85): sobre a areia clara o centro soma ≥ +40 de luminância (medido no render); nunca escurece (nada de marrom de "mau")
const VENTO_COR = '#fffbf2', VENTO_O = 0.85;
function ventoAreia(t, X0, X1, Z, u, o = 1) { if (o <= 0.01) return []; const out = [];
  for (let i = 0; i < 9; i++) { const ui = clamp(u * 1.25 - 0.25 * rnd(i * 3.3)), x = lerp(X0, X1, ui) + 0.25 * Math.sin(t * 3 + i), y = 0.15 + 0.6 * rnd(i * 7.1) + 0.06 * Math.sin(t * 4 + i * 2),
      z = Z + (rnd(i * 5.7) - 0.5) * 0.9, s = 0.55 + 0.45 * rnd(i * 1.9), oi = o * VENTO_O * Math.min(1, ui * 6) * Math.min(1, (1 - ui) * 6 + 0.35);
    fumo(x, y, z, s, oi, VENTO_COR); if (oi > 0.01) out.push(FUMOS[_fi - 1]); }   // os MESHES dos tufos (a AUDIT 151 mede altura e rosto)
  return out; }
// ——— [r1 · bloq. 4] o vento que RODEIA as pedras (06): os tufos giram em volta do montinho, baixos (0,12–0,5 m), num anel de raio R; k = 0..1 o giro (entra e sai
//   pela DIREITA do anel, sem nascer no meio do quadro e sem passar na frente de Jesus, que fica à esquerda) ———
function ventoRodeia(t, C, R, k, o = 1) { if (o <= 0.01) return []; const out = [], n = 7;
  //   [r1] os tufos entram pela DIREITA, por trás do montinho, e fazem a CURVA em volta dele pela frente (o arco de −0,45π a +0,8π, girando), sumindo do lado da frente:
  //   nunca passam do lado de Jesus (à esquerda), nunca na frente do corpo dele (a AUDIT 'FUMAÇA na frente do corpo')
  for (let i = 0; i < n; i++) { const ui = clamp(k * 1.6 - 0.6 * i / n), a = -0.45 * Math.PI + ui * 1.25 * Math.PI, rr = R * (1 + 1.4 * Math.max(0, 1 - ui * 4)),
      x = C.x + RODEIA_DC[0] + Math.cos(a) * rr, z = C.z + RODEIA_DC[1] + Math.sin(a) * rr * 0.6, y = 0.06 + 0.16 * rnd(i * 7.1) + 0.02 * Math.sin(t * 4 + i * 2), s = 0.36 + 0.22 * rnd(i * 1.9),
      oi = o * VENTO_O * Math.min(1, ui * 8) * Math.min(1, (1 - ui) * 5);
    fumo(x, y, z, s, oi, VENTO_COR); if (oi > 0.01) out.push(FUMOS[_fi - 1]); }
  return out; }
// ——— a COLUNA DE LUZ num ponto FIXO do chão (de feixe145, aprovado: as mesmas peças 'p' suaves, do alto fora do quadro até o chão, com a POÇA): no 02 ela está à frente,
//   onde ele chega ("o Espírito leva ele pro deserto"): ele anda ATÉ a luz e para dentro dela ———
function feixeEm151(X, Z, k, kd) { if (kd <= 0.01) return; const fw = cam.getWorldDirection(V3(0, 0, 0)), Pc = cards[k].m.position, pr = Q => Q.clone().sub(cam.position).dot(fw);
  const base = V3(X, 1.55, Z), P = base.clone().addScaledVector(fw, pr(Pc) + FEIXE145_ATRAS - pr(base)), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), ms = [];
  const hc = sy => (FEIXE145_CHAO - P.y) / U0.y + 0.5 * sy * (62 / 64);
  const peca = (h, sy, w) => { const Q = P.clone().addScaledVector(U0, h), m = glowT('p', Q.x, Q.y, Q.z, 1.05 * FEIXE_LARG, FEIXE145_O * w * kd, sy); if (m) { m.userData.feixe = 'largo'; ms.push(m); } };
  peca(hc(FEIXE145_BASE[0]), FEIXE145_BASE[0], FEIXE145_BASE[1]);
  const [sy, w, passo, ponta] = FEIXE145_SUP;
  for (let i = 0; i < 12; i++) { const h = hc(sy) + ponta / U0.y + i * passo; peca(h, sy, w); const B = P.clone().addScaledVector(U0, h - 0.5 * sy); if (proj(B.x, B.y, B.z)[1] > 1.05) break; }
  _feixe = { k, ms, P, U0, kd, ponta: FEIXE145_CHAO }; _feixeEm151 = { X, Z }; }
// ——— a GLÓRIA dos reinos: um brilho dourado ('q') sobre cada cúpula; k = 0..1 ———
function gloriaReinos(t, kMostra, kGloria, kFim = 1) {   // [151] a glória = as CIDADES que acendem (o emissivo do próprio material, uma a uma em "mostra"; mais forte em "glória"): nenhum quad de brilho (GLOW COM BORDA DURA)
  //   [r1 · bloq. 6] a cúpula vai de 0,1 a 1,6 e os muros, torres e casas da cidade acendem junto (dourado, 0 → 0,55): o acender se lê sem som (antes só a cúpula: +31)
  REINOS.forEach(([G, cup], i) => { const ki = clamp(kMostra * REINOS.length - i), pul = 0.9 + 0.1 * Math.sin(t * 5 + i);
    cup.material.emissiveIntensity = (0.1 + 0.6 * ki + 0.9 * kGloria * pul) * kFim + 0.1 * (1 - kFim);
    const kw = (0.25 * ki + 0.3 * kGloria * pul) * kFim; G.traverse(o => { if (o.isMesh && o !== cup && o.material.emissive) { o.material.emissive.set('#d8a028'); o.material.emissiveIntensity = kw; } }); });
  _reinos151 = { o: kMostra, g: kGloria }; }
// ——— os ANJOS (19): a figura APROVADA de 089/092/108/145 (cartão de luz branco com contorno dourado, sem orelhas, com as ASAS DE PENA: regra 79), de pé no chão, dos dois
//   lados de Jesus; SURGEM por ESCALA dentro do brilho claro atrás deles (regra 14: nada translúcido) ———
function anjosServem(t, ka, P_, pAnjo1 = {}, kl = 1) { const out = [];
  //   [r1 · bloq. 2] "aparecem" DENTRO do plano: o anjo CRESCE por escala (ka: de ANJO_K0 a 1) a partir do MEIO de um brilho quente do tamanho dele inteiro, atrás
  //   do cartão, e pousa os pés no chão ao terminar — nada translúcido (regra 14), nada pintado no cartão (regra 13); o brilho apaga devagar depois
  [['anjo1', AN1, 0], ['anjo2', AN2, 1]].forEach(([a, P, i]) => { const ks = lerp(ANJO_K0, 1, ka); ESC[a] = ANJO_ESC151 * ks;
    P_(a, P[0], P[1], { e: 'serenoN', look: a === 'anjo1' ? -0.45 : 0.45, ...SOLTO_O, semOrelhas: true, ...(a === 'anjo1' ? pAnjo1 : {}) });
    asas(a, t, { aberta: 0.55, fase: 1.7 * i, vel: 4, amp: 5 }); out.push(a);
    // o anjo pequeno nasce NO MEIO da luz (a 0,68 da altura do anjo inteiro) e cresce descendo até pousar os pés no chão em APARECE_T[1]
    { const m = cards[a].m, ks = lerp(ANJO_K0, 1, ka), hF = (poseCartao(a, 300, 150).y - m.position.y) / ks; if (ka < 1) { m.position.y += (1 - ka) * (0.68 - 0.5 * ANJO_K0) * hF; m.updateMatrixWorld(true); } }
    // a LUZ onde o anjo nasce: um brilho quente ('q', sem contorno) do tamanho do anjo INTEIRO, atrás do cartão, com a borda de baixo acima do chão (nada de glow cortado)
    if (kl > 0.01) { const m = cards[a].m, ks = lerp(ANJO_K0, 1, ka), full = Q => m.position.clone().add(Q.sub(m.position).multiplyScalar(1 / ks)), Ct = full(poseCartao(a, 300, 150)), Cp = full(poseCartao(a, 300, 600));
      const y0 = m.position.y - (1 - ka) * (0.68 - 0.5 * ANJO_K0) * ((poseCartao(a, 300, 150).y - m.position.y) / ks), hA = Ct.y - m.position.y, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), dx = a === 'anjo1' ? ANJO1_LUZ_DX * hA : 0;   // (a luz do anjo1 um pouco para o lado de FORA: o pão, do lado de Jesus, fica na borda fraca dela — o pão na frente do miolo do brilho fazia um degrau duro na AUDIT)
      const B = atras(V3(Cp.x + Rt.x * dx, y0 + 0.68 * hA, Cp.z + Rt.z * dx), 0.3); glowT('q', B.x, B.y, B.z, 0.56 * hA, ANJO_LUZ_O * kl, 0.72 * hA); }
  });
  _anjos151 = { ks: out, ka }; return out; }
// as poses de Jesus (todas de base aprovada)
// (o "não" da 151 é a cabeça: negaC no render; a palma erguida saiu)
// 04: a mão esquerda na BARRIGA — o braço de cima PARADO na posição solta (o cotovelo junto do corpo, 35 px para fora do ombro) e só o ANTEBRAÇO gira para dentro até
//   a mão ficar em u 290 sobre a barriga (v ≈ 615): no caminho a mão sobe de v 690 a 615 sem nunca abrir o cotovelo (MÃO NO QUADRIL, regra 82) nem entrar na caixa do peito
const FOME_E = bracoPos(SOLTO_O, -1).cot, FOME_A1 = Math.atan2(FOME_E[0] - OMBRO[-1], FOME_E[1] - 455);
const FOME_F0 = (() => { const m = bracoPos(SOLTO_O, -1).mao; return Math.atan2(m[0] - FOME_E[0], m[1] - FOME_E[1]); })(), FOME_F1 = Math.asin((290 - FOME_E[0]) / 120);
const fomeK = k => ({ ...SOLTO_O, ...angDe(-1, FOME_A1, lerp(FOME_F0, FOME_F1, clamp(k))) });
// ——— os céus [151]: o DESERTO e o TEMPLO com o céu azul do 'monte' (o horizonte AZUL-claro, nunca creme-cinza nem branco estourado: regras 33/54/67); a luz do deserto
//     um pouco mais baixa (a areia clara sobe o brilho do quadro: regra 15) ———
AMB.deserto151 = { top: '#3a7ed4', hor: '#b8d4f0', hs: '#fff2e0', hg: '#8a7050', hi: 1.25, kc: '#fff0d4', ki: 1.05, luz: '#fff6ea', fog: '#b8d4f0', nuv: '#ffffff' };
// [r1 · bloq. 3] a NOITE do deserto (03, "quarenta dias e quarenta noites"): o céu azul-escuro (azul em toda a rampa: max − min ≥ 25, regra 23), o chão e a luz azulados;
//   a luz do CARTÃO (luz) fica a do dia: a pele nunca muda de cor (regra 194)
AMB.noite151 = { top: '#17256a', hor: '#4a64b0', hs: '#9cb0e8', hg: '#3a3a60', hi: 0.75, kc: '#a8bcf0', ki: 0.45, luz: '#fff6ea', fog: '#4a64b0', nuv: '#7080b8' };
AMB.templo151 = { top: '#3a7ed4', hor: '#b8d4f0', hs: '#fff4e4', hg: '#7a6a50', hi: 1.35, kc: '#fff0d4', ki: 1.15, luz: '#fff6ea', fog: '#b8d4f0', nuv: '#ffffff' };
