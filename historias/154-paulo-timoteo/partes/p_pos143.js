// ═════════ [143] posições, ambientes e ajudantes próprios (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho, regra 191) ═════════
// ——— FILIPOS (a rua da aldeia de 099/118/128/133/138, x = AX). [143] Os cartões têm cabeça GRANDE (o contorno desenhado com orelhas, cabelo e véu tem 0,68–0,78 m de largura:
//   a AUDIT exige ≥ 1% de vão entre os contornos), então no vertical cabem no máximo 3–4 pessoas lado a lado a ≥ 25% da altura. Por isso dois momentos:
//   (a) LÍDIA (a mulher que acolhe) com as duas CRIANÇAS (09 "dá fruto", 14 contraplano "por causa de vocês", 17 "alegria de vocês"), a 0,75 m de cada lado dela, um
//       pouco à frente (as cabeças das crianças ficam mais baixas que a dela);
//   (b) "no fim", a LEITURA (19/20): a comunidade em ARCO em volta do MOÇO que lê a carta (no fundo do arco) — ver abaixo
const FIL_L = { lidia: [AX - 0.2, 0.1], crianca: [AX + 0.55, 0.45], crianca2: [AX - 0.95, 0.45] };
const LID_KS = ['crianca2', 'lidia', 'crianca'];
// [revisão 1, pontos 1, 2, 4 e 7] a comunidade INTEIRA no fim (Lídia e as duas crianças de 09/14/17 + o fiel + o moço que lê): cinco em ARCO em volta do LEITOR (o moço,
//   no fundo) — as crianças nas PONTAS da frente (mais baixas), o fiel e Lídia no meio do arco; a flecha ≥ 6% (A1) nos dois planos. Arranjo e câmeras ACHADOS POR BUSCA
//   contra a própria AUDIT (scratchpad/v144/busca2.mjs): no vertical, a ≥ 25% da altura, cinco cartões só cabem inteiros com ~0,3 m entre a criança e o adulto ao lado,
//   e aí a mão caída do adulto encosta no contorno da cabeça da criança — por isso o fiel (braço esquerdo) e Lídia ficam com as mãos JUNTAS À FRENTE, BAIXAS (JUNTA: a
//   cartaPose de 076/086 sem a carta, v ≥ 640, abaixo da faixa das "mãos erguidas" da X2, sem cotovelo para fora: nem W12 nem Q). O ancião (povo1) saiu da roda.
const FIL = { crianca2: [AX - 0.90, 1.16], fiel: [AX - 0.86, -0.54], moco: [AX, -0.71], lidia: [AX + 0.86, -0.59], crianca: [AX + 0.89, 0.94] };
const FIL_KS = ['crianca2', 'fiel', 'moco', 'lidia', 'crianca'], FIL_FOCO = ['fiel', 'moco', 'lidia'];
const FIL_C = [AX, -0.1];
// as câmeras da leitura: o 19 de FRENTE e do ALTO (o arco inteiro, os cinco); [revisão 2, ponto 1] o 20 é um plano MAIS FECHADO pela ESQUERDA (giro de ~22–24° e o fiel e o
//   moço ≥ 1,25× maiores que no 19: o corte muda o TAMANHO, não só o lugar — regra 78): a criança 2, o fiel e o moço INTEIROS (FOCO20/G20; Lídia entra inteira na ponta, a outra
//   criança fica FORA do quadro: já vista no 19). O TOQUE do 20 (fiel → ombro do moço): o cotovelo abaixo do ombro, o antebraço ≥ 25°. Arranjo e câmeras achados por busca contra a AUDIT
//   (scratchpad/v144/busca3.mjs/busca4.mjs: a criança 2 bem à FRENTE do fiel, longe da mão caída dele), valores com 2 casas
const FOCO20 = ['fiel', 'moco'], G20 = ['crianca2', 'fiel', 'moco'];
const AL19 = [AX + 0.05, 0.88, 0.07], AL20 = [AX - 0.26, 0.95, -0.32];   // os alvos das câmeras da leitura (o do 20 entre o fiel e o moço)
const CAM19 = [al => cAng(al, -3.93, 7.37, 30.09), al => cAng(al, -3.13, 7.35, 29.09)], CAM20 = [al => cAng(al, -25.99, 6.08, 22.38), al => cAng(al, -27.49, 5.93, 22.38)];
const TOQUE_PAT = 9.7, TOQUE_DU = -17.6;   // a mão do toque: quanto desce no ombro (px do desenho) e onde pousa na largura dele (negativo = para FORA, longe da cabeça)
const JUNTA = { lidia: [0, 643] };   // [ab, v, braço] da cartaPose — [revisão 2, ponto 2] o fiel saiu daqui: a mão esquerda SOZINHA na barriga, com o cotovelo para fora, lia
//   "mão parada no estômago" (M1 acusa); as mãos dele ficam CAÍDAS ao lado do corpo (SOLTO) e a direita vai ao ombro do moço no 20
const juntaDe = k => { const j = JUNTA[k]; if (!j) return {}; const p = cartaPose(j[0], j[1]); return j[2] ? Object.fromEntries(Object.entries(p).filter(([n]) => n.endsWith(j[2]))) : p; };
const LID_C = [AX - 0.2, 0.3];    // o meio do trio de Lídia
// os olhares: na leitura, todos para o MOÇO (quem lê, no fundo do arco) e ele para a carta; no trio, as crianças para Lídia e ela para a criança da direita
const OLHA_LEITOR = { crianca2: 0.4, fiel: 0.45, moco: 0, lidia: -0.4, crianca: -0.4 };   // todos olham para o LEITOR (o moço); ele, para a carta
// [revisão 1, ponto 3] a CARTA aberta (a de 076/086: cartaPose, p.carta) LIDA DE CABEÇA BAIXA, com os braços CAÍDOS e quase retos (o cotovelo ~110 px abaixo do ombro,
//   a mão ligada ao antebraço): as mãos a 120 px, à altura da cintura (v 670). Na altura do peito o braço de 2 segmentos só fecha com o cotovelo para FORA (a "asa" que lia
//   braço em T / suspensório, revisão 1) — no peito alto a ASA (W12b) acusa, no meio a W12, no quadril a Q; aqui nenhuma (conferido nos dois ramos)
const CARTA_V = 670, CARTA_AB = (60 - 18) / 46, CARTA_DU = 0;
const LE_ROSTO = { queixo: 0.3, cima: -0.7 };   // o rosto e os olhos para BAIXO, na carta
// a palma do ACOLHER de Lídia (09): a palma PARA CIMA estendida para o lado das crianças, à altura do peito, o cotovelo baixo (a do "vem" de 138: regra 58)
const ACOLHE_D = { ...SOLTO_O, ...ikBaixo(1, 480, 560) };
// a luz atrás de Paulo e a casa escurecendo junto (a de 133/138: a luz soma ≥ 40 só com o fundo mais escuro — L1); os planos da luz: 04–06 (engrandecido / viver é Cristo),
//   12–13 (partir e estar com Cristo), 21–23 (o fim)
const LUZ4_T = [8.6, 9.9], LUZ12_T = [27.5, 28.5];
// [revisão 2, não bloqueante] a FACHADA da casa perto (CASA_J, a parede lisa atrás da comunidade nos planos de Filipos) tinha a mesma textura de barro cor de areia do chão
//   de terra batida (lia "chão subindo"): o mesmo barro, com o material PRÓPRIO dela tingido de reboco caiado claro (FACHADA_COR multiplica a textura; nada novo de desenho).
//   Posto uma vez e igual em TODO quadro (não depende do plano: a mesma casa em 09/14/17/19/20)
const FACHADA_COR = '#d9b49c';
let _fachada = null;
function fachada143() { if (_fachada) return; const [x, z, w, h, d] = CASA_J;
  scene.traverse(m => { if (_fachada || !m.isMesh || !m.material || !m.material.map || !m.geometry.parameters) return; const g = m.geometry.parameters;
    if (Math.abs(g.width - w) < 1e-3 && Math.abs(g.height - h) < 1e-3 && Math.abs(g.depth - d) < 1e-3 && Math.abs(m.position.x - x) < 1e-3 && Math.abs(m.position.z - z) < 1e-3) _fachada = m; });
  if (_fachada) { _fachada.material = _fachada.material.clone(); _fachada.material.color.set(FACHADA_COR); } }
// [143] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _ombros143 = [], _filipos = false, _carta143 = null;

// [143 · revisão 1] a LUZ QUE ENTRA PELA BORDA (lado −1 = esquerda): o centro das peças em x = LUZ_X (NDC, fora do quadro), a 0,3 m ATRÁS do plano de quem ela ilumina
const LUZ_LADO = -1, LUZ_X = 1.35;
// [147] atr: o quanto a peça fica ATRÁS do cartão (com a câmera olhando para baixo, 0,3 m ficava na frente do cartão na profundidade da câmera: L2)
function luzLado(k, o, lado = -1, atr = 0.3) { if (o <= 0.01) return; const B = atras(poseCartao(k, 300, 520), atr), fw = cam.getWorldDirection(V3(0, 0, 0)), d = B.clone().sub(cam.position).dot(fw);
  const hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); Rt.y = 0; Rt.normalize();
  const F = atras(rostoCartao(k), 0.3), qF = proj(F.x, F.y, F.z)[0], P = B.clone().addScaledVector(Rt, (lado * LUZ_X - proj(B.x, B.y, B.z)[0]) * hw), D = Math.abs(lado * LUZ_X - qF) * hw;   // D: da borda (o centro) até a cabeça, em m
  const w1 = 2.0 * D, w2 = 2.9 * D;   // a peça chega até a cabeça em qualquer enquadramento (perto ou aberto); alongada (altura ≥ 1,6 × largura: nunca redonda)
  for (const m of [glowT('p', P.x, P.y, P.z, w1, 0.75 * o, Math.max(3.6, 1.7 * w1)), glowT('p', P.x, P.y, P.z, w2, 0.4 * o, Math.max(5.6, 1.7 * w2))]) if (m) m.userData.luzDe = k; }
