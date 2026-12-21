// ═════════ [150] posições, tempos, poses e marcas próprias (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho, regra 191) ═════════
Object.assign(SEED, { bom: 79, mau: 83 });
// ——— o MORRO (GX): os três de pé no alto, lado a lado, de frente; o BOM à esquerda, JESUS no meio, o OUTRO (o que zomba) à direita — a MESMA ordem em todo o vídeo
//   (direção de tela). 1,2 m entre eles (alt × meia-largura ≈ 0,48: o plano dos três com ≥ 25% de altura pede ≤ 1,4 m): no close de um, os vizinhos ficam INTEIROS fora do quadro (nada de fatia: regra 6); no plano a dois o terceiro fica fora inteiro
const BOM = [GX - 1.2, 0.3], JES = [GX, 0.2], MAU = [GX + 1.2, 0.3];
// ——— o JARDIM (PX): os dois lado a lado (o bom à esquerda, Jesus à direita: a mesma ordem do morro), DENTRO da poça de luz; a coluna larga ATRÁS dos dois
const PBOM = [PX - 0.55, 0.3], PJES = [PX + 0.55, 0.3];
const POCA150 = { c: [PX, 0.15], sx: 2.6, sy: 1.6 };
const COL150 = { z: -1.4, faixas: [-0.75, 0, 0.75], larg: 1.5, n: 4, y0: 1.0, passo: 1.55, alto: 3.2, o: 0.28 };
// ——— os TEMPOS das ações (conferidos em partes/tempos_150.json)
const LADO01 = [2.0, 2.45];                    // 01: o bom vira o rosto para Jesus ao lado ("do lado de jesus" 1,96–2,79)
const BAIXA02 = [3.3, 4.2];                    // 02: o bom baixa o olhar ("já condenado e só esperando o fim" 3,03–4,94)
const VIRA03 = [6.2, 6.6];                     // 03: o outro vira o rosto para Jesus ("o outro criminoso" 5,92–6,78)
const ZOMBA04 = 8.37, PALMA04 = [8.85, 9.35], TRAS04 = [8.4, 8.8];  // 04: o sorriso torto ("começa a provocar" 8,37), a cabeça vai para TRÁS com o queixo erguido, e o dedo aponta Jesus ("manda" 9,43) — [rev 1] era a palma (a mesma de Jesus)
const VIRA06 = [14.85, 15.35], INDIG06 = 15.6; // 06: o bom VIRA a cara ("vira a cara" 14,83–15,46) e o rosto fica indignado ("indignado" 15,60)
const PALMA07 = [17.9, 18.3];                  // 07: a palma para o outro ("você nem teme" 18,10)
const SOLTA08 = [19.6, 20.0], PEITO08 = [19.65, 20.45], ELE08 = [21.25, 21.65];   // 08: a palma recolhe, a mão ESQUERDA no peito ("a gente" 19,66), a direita para Jesus ("ele" 21,39)
const RECOLHE09 = [22.5, 22.9], QUIETO09 = [22.75, 23.35];   // 09: a direita recolhe e o rosto baixa ("fica quieto" 22,71–23,42)
const OLHA10 = [24.2, 24.65];                  // (o 10 e o 11 viraram UM plano contínuo: dois planos a dois seguidos davam jump cut, regra 78)                  // 10: o bom OLHA para Jesus ("olha pra jesus" 24,20–25,04)
const VIRA12 = [29.65, 30.05], PALMA12 = [30.6, 31.1];   // 12: Jesus vira para ele ("na mesma hora" 29,62) e abre a palma ("responde" 30,71)
const ALEGRA13 = 33.70;                        // 13: o rosto do bom se ilumina (entre "você" 33,68 e "vai" 33,68–33,85)
const RECOLHE15 = [36.1, 36.55];               // 15: a palma de Jesus recolhe
const PALMA16 = [38.4, 38.8], VIRA16 = [38.35, 38.6];   // 16: o outro vira para Jesus e insulta apontando com o dedo ("insultando" 38,43–39,29) — [rev 1] era a palma
const CULPA17 = [40.3, 40.9], ACOLHE17 = [41.9, 42.7], PALMA17 = [41.8, 42.25], ALEGRA17 = 42.1;   // 17: "reconhecendo a culpa" (40,30) e "acolhido" (42,08)
const BAIXA14 = [35.35, 35.85], PEITO17 = [41.2, 41.85], BAIXA18 = [43.3, 44.22];   // a mão desce do peito depois de "paraíso" (os planos abertos têm as mãos soltas: no plano dos três a mão no peito fica a < 3% do contorno da cabeça, W13); VOLTA ao peito em "culpa" (41,48); desce no fim do 18
const MUDA20 = [47.1, 47.7];                   // 20: a luz atrás do bom cresce ("muda tudo" 47,22–47,95)
// [150] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _vira150 = null, _olha150 = null, _paraiso = null, _acolhe150 = null, _tu150 = null, _muda150 = null, _zomba150 = null;
// a palma de quem FALA (a de 148/139: o braço baixo, a palma para cima, a mão longe da barba) — a esquerda e a direita
const FALA_PE150 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560), concha: 'e' };
const FALA_PD150 = { ...SOLTO_O, ...ikBaixo(1, 480, 560), concha: 'd' };
// a MÃO NO PEITO do bom: DEITADA, a ≥ 2/3 do cinto ao queixo (u 250, v 488: um pouco para o lado, a ≥ 3% do contorno da cabeça, regra 199; o PEITO_B de 108, v 534, ficava a 0,42: regras 82/183)
const PEITO150 = { ...SOLTO_O, ...ikRamo(-1, 250, 488, -1) };
// [150 rev 1 · bloqueante 1] a ZOMBARIA tem de se ler sem som: quem zomba fala com o rosto do SORRISO TORTO (o 'sorrisoFalso' e, na fala, o 'falaFalso': os MESMOS olhos
//   e a mesma sobrancelha erguida, regra 11 — a boca abre no riso em "D" e fecha no sorriso torto; nada de raiva), a cabeça inclinada para TRÁS (para longe de Jesus) com o
//   queixo erguido, e o DEDO apontando Jesus à altura do peito — o ZOMBA_E aprovado em 127 (Jeremias: "zombando", o povo aponta e ri). Nunca a palma para cima: é o gesto de
//   Jesus na promessa (o "você" da regra 58), e sem som a palma do que zomba lia "pergunta" ou "explica" (rev 1)
OLHOS_FALA.falaFalso = 'sorrisoFalso';
const ZOMBA150 = { ...SOLTO_O, ...ikBaixo(-1, 120, 552), dedoE: true };   // (o ZOMBA_E de 127/p_pos127: aponta para a ESQUERDA da tela — Jesus está à esquerda do outro)
const ZB_CAB = 6, ZB_ERGUE = 0.3;   // a cabeça para trás (graus, para longe do alvo) e o queixo erguido (o 'ergue' de 073) — valores já usados nos cartões aprovados
// [150 rev 1 · regra 13, não bloqueante] o CONTRALUZ do bom fica ATRÁS DOS OMBROS (regra 128) e acaba no TOPO DA CABEÇA desenhada (v 135 do cartão: a cabeça do toon2
//   em (300, 275) com 140 de raio vertical): cada peça dele (luzDe = k) é REAJUSTADA para caber entre a base (v CL_BASE_V, abaixo do cinto) e o topo da cabeça — a peça
//   inteira, com a borda suave do degradê (nada de corte duro: a conta do glowSemChao); nada de luz SOBRE a cabeça. Tentativas medidas (rev 1): (a) o topo na linha das
//   ORELHAS (v 300, o pedido da rev 1): a luz ao lado do rosto caía a +0,0 (LUZ < 40, regra 42; o "muda" sem subida); (b) o topo no alto da cabeça com a base no chão: a luz
//   ao lado do rosto +22–25 (< 40) e, com a força maior, o miolo da peça ficava SOBRE a crista no close do 18 (BORDA DURA de 55, regra 140). Com a base acima da crista, o
//   miolo fica nos ombros
const TOPO_CAB_V = 135, CL_BASE_V = 760;
const CL_F = 1.4;   // a força do contraluz (a peça ficou mais curta): +33–37 com 1,0 (< 40, regra 42); com 1,4 a medida volta com folga
function glowSemTopo150(k) { const U = V3(0, 1, 0).applyQuaternion(cam.quaternion), Yt = poseCartao(k, 300, TOPO_CAB_V).y, Yb = poseCartao(k, 300, CL_BASE_V).y;
  for (const m of POOLS.p) { if (!m.visible || m.userData.luzDe !== k) continue; m.updateMatrixWorld(true); const lo = m.localToWorld(V3(0, -0.5, 0)).y, hi = m.localToWorld(V3(0, 0.5, 0)).y;
    const kk = (hi - lo) / m.scale.y, lo2 = Math.max(lo, Yb), hi2 = Math.min(hi, Yt); if (kk <= 1e-6) continue; if (hi2 <= lo2) { m.visible = false; continue; }
    m.position.addScaledVector(U, ((lo2 + hi2) - (lo + hi)) / 2 / kk); m.scale.y = (hi2 - lo2) / kk; m.updateMatrixWorld(true); } }
