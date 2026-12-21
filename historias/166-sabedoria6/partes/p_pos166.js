// ═════════ [166] posições, tempos, ambientes e a LAMPARINA (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho, regra 191) ═════════
Object.assign(SEED, { buscador: 151 });
Object.assign(TOPO_V139, { vizinha: 94 });   // o topo DESENHADO do véu da vizinha (como o capuz do mago1): as checagens de aresta/borda medem no desenho
// ——— os AMBIENTES (regra 111: brilho casado nos cortes; céu azul → azul-claro / lilás-rosado, nunca cinza: regras 23/33/67)
Object.assign(AMB, {
  tarde166: { top: '#2e6ad4', hor: '#94c4ee', hs: '#fff0dc', hg: '#5a5444', hi: 1.35, kc: '#ffe4bc', ki: 1.05, luz: '#fff4e6', fog: '#c8dcea', nuv: '#ffffff' },
  noite166: { top: '#26367e', hor: '#7080c0', hs: '#d0d8f8', hg: '#4a4a68', hi: 1.4, kc: '#c0ccf4', ki: 1.1, luz: '#e8ecf8', fog: '#4a5080', nuv: '#6a74a8' },
  madrugada166: { top: '#2c3c88', hor: '#e8a8b0', hs: '#e8d8ec', hg: '#4a4258', hi: 1.35, kc: '#f4c8b8', ki: 1.0, luz: '#f4e8f0', fog: '#a890a8', nuv: '#e8b8c0' },
  entardecer166: { top: '#34509c', hor: '#e8a878', hs: '#ffe0c0', hg: '#5a4a3a', hi: 1.3, kc: '#ffc890', ki: 1.1, luz: '#ffe8d0', fog: '#c8a890', nuv: '#f0c8b0' },   // 13–15: o fim da tarde (o chão menos claro: a luz somada não satura, regra 140)
  anoitecer166: { top: '#3a4ea0', hor: '#9aa0d8', hs: '#d8dcf8', hg: '#4a4a68', hi: 1.4, kc: '#c8d0f4', ki: 1.1, luz: '#e8ecf8', fog: '#6a70a0', nuv: '#8a90c0' },   // 15: o começo da noite (o céu ainda claro: brilho casado com o 14, regra 111)
  manha166: { top: '#3a76cc', hor: '#bcd8ee', hs: '#fff2e0', hg: '#6a6450', hi: 1.4, kc: '#fff0d4', ki: 1.15, luz: '#fff6ea', fog: '#d6e0e4', nuv: '#ffffff' },
});
// ——— lugares das cenas (a praça, AX): o canto da FLOR (mureta A), a PORTA (degrau) e o CAMINHO (à direita da casa)
const LAMP_A166 = V3(AX - 1.25, 0, -0.35);                      // a lamparina no canto da mureta A (01–06)
const FLOR_A166 = V3(MUR_A166.x + 0.20, 0, MUR_A166.z + 0.45);   // [r1] 0,15 m mais perto da lamparina: o vaso e as folhas inteiros no 01 (MU borda); o vaso do girassol no CHÃO, à frente da mureta A, à esquerda da lamparina
const LAMP_P166 = V3(DEG166.x - 0.55, DEG166_H, DEG166.z + 0.02);     // a lamparina SENTADA à porta (no degrau, à ESQUERDA do vão: o lado de quem sai; o bico e a chama para o vão)
const LAMP_C166 = V3(AX + 9.75, 0, 0.25);                          // a lamparina no caminho da vizinha (14–15)
const BA166 = [AX - 0.5, 0.2];                                    // o buscador no canto da flor
const BP166 = DEG166.x - 1.85;                                     // onde o buscador PARA longe da porta no 07 (e fica no 08–10)
// ——— os TEMPOS das ações (o JSON conferido com whisper medium + silencedetect: diferença ≤ 0,2 s, nenhum deslocamento)
const AMA03 = [8.85, 9.6], VER03 = [10.3, 10.75];                 // 03: a mão no peito ("ama" 9,28) e a cabeça e as pupilas viram para a lamparina ("ver" 10,48)
const ANDA04 = [11.55, 13.35], ACHA04 = [13.4, 13.85];            // 04: anda procurando ("buscando" 11,92) e para; acha ("encontrando" 13,44): palma para a lamparina
const CHAMA05 = [16.25, 16.7];                                    // 05: a palma de quem CHAMA ("espera chamarem" 16,36)
const SURGE06 = [18.15, 19.05], ALEGRA06 = 19.4, PEITO06 = [19.85, 20.55];   // 06: a lamparina surge ("antecipa, aparece" 18,12–18,99); o sorriso; a mão no peito ("desejando" 20,48)
const ANDA07 = [21.75, 23.25], SURGE07 = [24.45, 25.15], VIRA07 = [24.85, 25.3];   // 07: sai de casa ("madruga" 22,24); a lamparina surge à porta ("relaxa" 24,56); ele vira ("cansa")
const PALMA08 = [28.15, 28.6];                                    // 08: a palma para a lamparina ("sentada" 28,24)
const PEITO09 = [29.55, 30.4], FECHA09 = 32.05;                   // 09: a mão no peito ("mente" 30,04); fecha os olhos no silêncio antes de "vou meditar" (31,86)
const ABRE10 = 33.92, CRESCE10 = [34.3, 34.85], ACENO10 = [35.95, 36.4];   // 10: abre os olhos (silêncio 33,90–34,27); a chama cresce ("então pronto"); assente ("prudência")
const LIVRE12 = [41.52, 41.82], ERGUE12 = [42.5, 43.1];           // 12: as mãos soltam a pedra, que cai ao chão ("livre" 41,52); o peito sobe ("como se o peso")
const ANDA13 = [45.55, 47.95], LUZ13 = [46.3, 47.9];               // 13: a vizinha anda; a luz vem atrás dela pelo chão ("vai atrás" 47,04)
const SURGE14 = [48.45, 49.05], PEITO14 = [49.2, 50.0];             // 14: a lamparina surge no caminho ("aparece" 48,72); a mão no peito ("bondosa")
const LUZ15 = [50.6, 51.6], FECHA15 = 50.45, ABRE15 = 52.3;                       // 15: a luz atrás dela cresce ("encontra a pessoa" 50,56–51,40)
// [166] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _sab166 = null, _flor166 = null, _pedra166 = null, _porta166 = null, _lampGlows166 = [];
// a LAMPARINA no pé P (mundo) com escala k (0 → 1: "aparece" por ESCALA dentro da própria luz, regra 14; nada translúcido), a chama fc (1 = a de sempre) e o brilho gl
//   (o brilho nasce ANTES: a lamparina cresce de 0,4 a 1 já dentro da luz). O brilho quente fica À FRENTE da chama, 0,5 m para a câmera NO RAIO
//   dela (o mesmo ponto na tela; o corpo da lamparina não o corta: sem borda dura, regra 140) e é registrado em _lampGlows166 (AU: nunca encostado numa cabeça). Função pura de t (regra 198)
// o brilho EM VOLTA da chama: dois anéis de peças macias (sem o quarto de baixo, sobre o corpo da lamparina), cada peça com a borda (alfa 0) encostada no contorno da chama, de modo que sobre a própria chama sobra
//   ~0 de brilho somado — a peça somada sobre a chama clara saturava (255) e, ao lado do contorno escuro dela, desenhava uma borda dura (regra 140). As peças se
//   sobrepõem (passo < meia largura): o anel não se quebra em bolinhas; o mais forte fica colado na chama e o brilho cai para fora. [largura (m), força, folga, n]
const GLOW166 = [[0.08, 0.22, 0.0, 24], [0.30, 0.12, 0.0, 16]], GLOW166_BAIXO = -0.5, GLOW166_DIA = 0.6;   // (o anel de fora, largo, encostava o centro na cabeça: AU)
let _dia166 = false;   // (o ambiente do quadro é de dia: amb166 marca em TODO quadro)
const CH166_W = 0.08, CH166_H = 0.115;   // a meia largura e a meia altura da chama (chamaGeo 0,034 × 0,096 com o contorno, × CHAMA166_S 2,4)
function lamparina166(t, P, k = 1, fc = 1, giro = 0, gl = 1) {
  if (k <= 0.001 && gl <= 0.001) return null;
  LAMP166.visible = k > 0.001; LAMP166.position.copy(P); LAMP166.rotation.set(0, giro, 0); LAMP166.scale.setScalar(Math.max(k, 0.4)); LAMP166.updateMatrixWorld(true);
  const qp = LAMP166.getWorldQuaternion(new THREE.Quaternion()).invert(); CHAMA166.quaternion.copy(qp.multiply(cam.quaternion)); CHAMA166.rotateZ(0.08 * Math.sin(t * 9));
  CHAMA166.scale.set(CHAMA166_S * fc, CHAMA166_S * fc * (1 + 0.06 * Math.sin(t * 13)), CHAMA166_S * fc); CHAMA166.updateMatrixWorld(true);
  const F = CHAMA166.getWorldPosition(V3(0, 0, 0)), s = Math.max(k, 0.4), z = s * fc, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), Up = V3(0, 1, 0).applyQuaternion(cam.quaternion);
  const C = F.clone().addScaledVector(Up, CH166_H * z);
  for (const [w0, o, folga, n] of GLOW166) for (let i = 0; i < n; i++) { const w = w0 * z, a = 2 * Math.PI * (i + 0.5) / n; if (Math.sin(a) < GLOW166_BAIXO) continue;
    const P = C.clone().addScaledVector(Rt, Math.cos(a) * (CH166_W * z + w / 2 + folga)).addScaledVector(Up, Math.sin(a) * (CH166_H * z + w / 2 + folga)), G = P.clone().lerp(cam.position, 0.5 / P.distanceTo(cam.position)), m = glowT('q', G.x, G.y, G.z, w, o * gl * (_dia166 ? GLOW166_DIA : 1)); if (m) { m.userData.luzDe = 'sabedoria'; _lampGlows166.push(m); } }
  return F;
}
// "surge": k (0 → 1) vira o brilho (0 → 0,55 até k = 0,4; depois → 1) e a escala da lamparina (0 até 0,4; depois 0,4 → 1)
const surge166 = k => ({ s: k < 0.4 ? 0 : 0.4 + 0.6 * (k - 0.4) / 0.6, g: k < 0.4 ? 0.55 * k / 0.4 : 0.55 + 0.45 * (k - 0.4) / 0.6 });   // (o brilho a 55% antes da lamparina: o anel sem a chama somado à parede clara saturava na beira da porta, regra 140)
// [r1] o contraluz do 15 QUENTE e BAIXO (a revisão: o lavanda frio em volta da cabeça lia "aura"): as peças da pool 'q' (a cor da CHAMA, 255/214/140) atrás dos OMBROS,
//   aparadas entre a cintura (CL166_BASE_V 560) e a testa (CL166_TOPO_V 200): o miolo na linha dos OMBROS, nada em volta do alto da cabeça; a mesma geometria do contraluzDe aprovado de 150
const CL166_TOPO_V = 200, CL166_BASE_V = 560;
function contraluzQuente166(k, o) { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, 640), 0.35), s = cards[k].m.scale.x;
  for (const m of [glowT('q', P.x, P.y, P.z, 1.9 * s, 0.32 * o, 3.0 * s), glowT('q', P.x, P.y - 0.2, P.z, 2.6 * s, 0.18 * o, 3.4 * s)]) if (m) m.userData.luzDe = k;
  const U = V3(0, 1, 0).applyQuaternion(cam.quaternion), Yt = poseCartao(k, 300, CL166_TOPO_V).y, Yb = poseCartao(k, 300, CL166_BASE_V).y;
  for (const m of POOLS.q) { if (!m.visible || m.userData.luzDe !== k) continue; m.updateMatrixWorld(true); const lo = m.localToWorld(V3(0, -0.5, 0)).y, hi = m.localToWorld(V3(0, 0.5, 0)).y;
    const kk = (hi - lo) / m.scale.y, lo2 = Math.max(lo, Yb), hi2 = Math.min(hi, Yt); if (kk <= 1e-6) continue; if (hi2 <= lo2) { m.visible = false; continue; }
    m.position.addScaledVector(U, ((lo2 + hi2) - (lo + hi)) / 2 / kk); m.scale.y = (hi2 - lo2) / kk; m.updateMatrixWorld(true); } }
