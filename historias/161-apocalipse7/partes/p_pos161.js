// ═════════ [161] posições, tempos, poses e marcas próprias (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho, regra 191) ═════════
Object.assign(SEED, { lv1: 197, joaoap: 141, anjo3: 149, anjo4: 151, anjo5: 157, sv1: 163, sv2: 167, sv3: 173, an1: 179, an2: 181, an3: 191, an4: 193 });
SERES.forEach((k, i) => { SEED[k] = 197 + i * 4; }); TRIBOS.forEach((k, i) => { SEED[k] = 211 + i * 3; }); MULT161.forEach((k, i) => { SEED[k] = 271 + i * 3; });
// as ASAS de PENA (as de 108/092: só o par de cima, atrás do cartão, filhas do cartão) também nos anjos 3–5 e nos quatro SERES (asas maiores: 0,85 m)
for (const k of ['anjo3', 'anjo4', 'anjo5', ...SERES]) { const L0 = SERES.includes(k) ? 0.85 : 0.65, A = [];
  for (const s of [1, -1]) { const pv = new THREE.Object3D(); pv.position.set(s * 0.14, 1.06, -0.03); pv.scale.x = s; const m = mkAsa(L0); pv.add(m); cards[k].m.add(pv); A.push({ nome: 'cima', s, pv, m, L: L0 }); }
  ASAS[k] = A; ANJOS.push(k); }
// [v164 r2 · bloqueante 3] as PENAS das asas (as de 092/108, o mesmo desenho e o contorno dourado) com a BASE em tom quebrado (marfim, lum ≤ 232) e SOMBREADO na metade
//   de baixo de cada pena; o branco só na PONTA (dentro do contorno dourado, nunca encostado no céu) — a asa lê branca e iluminada sem estourar o branco junto ao céu
const asaTx161 = (() => { const c = canvas(512, 256), g = c.getContext('2d');
  const raiz = [24, 120], pena = (a, L, w, c0, c1) => { g.save(); g.translate(...raiz); g.rotate(a);
    const forma = () => { g.beginPath(); g.moveTo(0, -w * 0.5); g.quadraticCurveTo(L * 0.55, -w * 1.05, L - w * 0.5, -w * 0.45); g.arc(L - w * 0.5, 0, w * 0.5, -Math.PI / 2, Math.PI / 2); g.quadraticCurveTo(L * 0.55, w * 1.05, 0, w * 0.5); g.closePath(); };
    forma(); const gr = g.createLinearGradient(0, 0, L, 0); gr.addColorStop(0, c0); gr.addColorStop(0.78, c1); gr.addColorStop(0.9, c1); gr.addColorStop(1, '#fffaf0'); g.fillStyle = gr; g.fill();
    g.save(); forma(); g.clip(); const gs = g.createLinearGradient(0, -w, 0, w); gs.addColorStop(0, 'rgba(150,110,50,0)'); gs.addColorStop(0.5, 'rgba(150,110,50,0)'); gs.addColorStop(1, 'rgba(150,110,50,0.24)'); g.fillStyle = gs; g.fillRect(0, -w * 1.2, L, w * 2.4); g.restore();
    forma(); g.lineWidth = 7; g.strokeStyle = '#c08a2a'; g.stroke();
    g.beginPath(); g.moveTo(L * 0.15, 0); g.lineTo(L - w * 0.7, 0); g.lineWidth = 3; g.strokeStyle = 'rgba(200,150,70,.6)'; g.stroke(); g.restore(); };
  for (let i = 0; i < 7; i++) pena(-0.36 + i * 0.12, 470 - i * 42, 44, i % 2 ? '#e0cca2' : '#dcc69a', i % 2 ? '#f0e4c8' : '#ecdfc0');
  for (let i = 0; i < 5; i++) pena(-0.3 + i * 0.13, 260 - i * 22, 52, '#e4d2ac', '#f2e8d0');
  g.beginPath(); g.ellipse(70, 112, 70, 44, -0.2, 0, 7); { const gc = g.createRadialGradient(60, 100, 6, 70, 112, 74); gc.addColorStop(0, '#f2e8d2'); gc.addColorStop(1, '#dcc8a0'); g.fillStyle = gc; } g.fill(); g.lineWidth = 7; g.strokeStyle = '#c08a2a'; g.stroke();
  return tex(c); })();
asaMat.map = asaTx161; asaMat.needsUpdate = true;   // (o MESMO material de todas as asas desta história: o anjo do selo, os quatro anjos e os seres)
const LUZ161 = ['anjo1', ...ANJOS161, ...SERES];   // as figuras de LUZ desta história (anjos e seres viventes): nenhuma outra (A5)
// ——— PATMOS: JOÃO de pé na pedra da praia; o mar (o oriente) à DIREITA da tela nos planos dele
const JOP = [PM, 0.6];
const ANJO_SOBE = [PM + 0.3, PM_MAR - 4.0];                       // 03: o anjo sobe sobre o mar, a 8,6 m da câmera da praia
const CHEGA_Z = PM_MAR + 1.4, CHEGA_X = [PM + 1.16, PM - 0.36];   // 05: o anjo CHEGA da direita para a esquerda (câmera fixa, regra 10)
const QUATRO_P = [[PM - 3.25, PM_MAR + 1.3], [PM - 2.4, PM_MAR + 1.3], [PM - 1.55, PM_MAR + 1.3], [PM - 0.7, PM_MAR + 1.3]];   // 06: os quatro anjos em fila na areia, na MESMA profundidade (a asa de cada um passa ATRÁS do cartão do vizinho)
const NAO7P = [PM + 12.0, PM_MAR + 0.9];                         // 07: o anjo do selo na beira da praia; a terra com as árvores à direita, o mar à esquerda
const SV_P = { sv1: [PM + 30.0, 9.0], sv2: [PM + 29.2, 9.0], sv3: [PM + 28.4, 9.0] };   // 08/09: os três servos de pé no capim, vistos DO MAR para a terra (o capim atrás deles: a luz atrás dos ombros não estoura no mar claro)
// ——— a TERRA das tribos (PT): 3 fileiras de 6, alternadas meia vaga (as cabeças de trás nos vãos)
const TRIBO_P = Object.fromEntries(TRIBOS.map((k, i) => { const r = Math.floor(i / 9), c = i % 9; return [k, [PT + (c - 4) * 0.95 + r * 0.475, -r * 1.6]]; }));
// ——— o CÉU (CEUX): a multidão nas fileiras da escadaria; os ANCIÃOS em volta do trono; os SERES nos quatro cantos atrás; os ANJOS em roda, no alto; JOÃO à direita da multidão
const MULT_P = Object.fromEntries(MULT161.map((k, i) => [k, vaga161(Math.floor(i / NCOL), i % NCOL)]));
const AN_P = { an1: [TRN[0] + 2.7, TRN[1] - 0.5], an2: [TRN[0] + 3.9, TRN[1] - 1.4], an3: [TRN[0] - 3.9, TRN[1] - 1.4], an4: [TRN[0] - 2.7, TRN[1] - 0.5] };   // (fora da borda do estrado: nenhuma aresta dele junto das cabeças)   // an1 e an4 À FRENTE do estrado (os que se ajoelham no 22), an2 e an3 dos lados do trono
const SER_P = { ser1: [TRN[0] - 1.7, TRN[1] - 3.6, 1.9], ser2: [TRN[0] + 1.7, TRN[1] - 3.6, 1.9], ser3: [TRN[0] - 3.5, TRN[1] - 3.2, 1.9], ser4: [TRN[0] + 3.5, TRN[1] - 3.2, 1.9] };   // no banco de nuvem atrás do trono (as mãos deles longe das cabeças dos anciãos)   // atrás dos anciãos (mais altos na tela: nenhum rosto coberto)
const ANJO_RODA = { anjo2: [TRN[0] - 3.9, TRN[1] - 6.2, 7.6], anjo3: [TRN[0] - 2.6, TRN[1] - 6.8, 8.8], anjo4: [TRN[0] + 2.6, TRN[1] - 6.8, 8.8], anjo5: [TRN[0] + 3.9, TRN[1] - 6.2, 7.6] };   // em roda, BEM no alto, em volta da coluna de luz   // (longe da faixa da coluna também de cima)   // em roda, no ALTO, acima dos seres   // (fora da faixa da coluna: nenhuma luz sobre a cabeça)
const JD = [TRN[0] - 4.66, TRN[1] + 3.4], AD = [TRN[0] - 3.9, TRN[1] + 3.48];   // (o ancião 8 cm À FRENTE: quem toca fica na frente)
// a posição (x, z, y) de cada cartão do céu (a escolha de quem aparece no plano compara todos os grupos: regra 105)
const POS161 = { ...MULT_P, ...Object.fromEntries(Object.entries(AN_P).map(([k, v]) => [k, [v[0], v[1], 0]])), ...SER_P, ...ANJO_RODA };   // 24–27/31: João e o ancião (an4) lado a lado à esquerda do estrado, 0,62 m (0,76 m: as cabeças desenhadas com vão de ≥ 1% numa câmera de frente; o toque com o cotovelo dobrado e baixo: regra 197)
const LAVA_P = [TRN[0] + 2.0, TRN[1] + 2.3], APOIO_P = [TRN[0] + 2.0, TRN[1] + 2.72];   // o apoio BAIXO à frente de quem lava (abaixo do tronco: regra 167)   // 29/30: quem lava (m11) à esquerda do estrado e o apoio da bacia AO LADO dele (à direita, para o lado do Cordeiro)
const VEM_Z = 2.6, VEM_X = { m16: [CEUX - 9.0, CEUX - 7.83], m17: [CEUX - 9.75, CEUX - 8.58] };   // 28: a fila de branco VEM da esquerda (das nuvens escuras) para a direita
// ——— os TEMPOS das ações — [v164 r2] refeitos pelo _timestamps.json OFICIAL conferido no áudio (partes/tempos_oficiais.py → tempos_161.json)
const VISAO01 = [2.55, 3.1];                                     // 01: a luz atrás de João cresce em "visão" (2,61)
const VISAO02 = [3.7, 4.2], VE02 = [5.28, 5.58];                  // 02: e de novo em "visão," (3,52); a cabeça e as pupilas VIRAM para o mar em "vê" (5,52–5,60) (o fim + 0,03 antes do último quadro do plano, 5,633: a VC confere a virada)
const SOBE03 = [5.8, 7.25];                                       // 03: o anjo SOBE ("subindo" 6,08 – "oriente" 7,17)
const SELO04 = [7.75, 8.25], VIVO04 = [8.3, 8.9];                 // 04: o selo sobe na mão ("selo" 7,70) e brilha ("Deus vivo" 8,32)
const CHEGA5T = [9.4, 10.6], PALMA05 = [10.45, 10.9];             // 05: o anjo CHEGA ("chega" 10,00) e abre a palma ("voz forte" 10,52)
const NAO07 = [13.75, 14.3];                                      // 07: a palma do "não" à frente do peito ("manda" 13,52 · "não" 14,32)
const SELA08 = [18.1, 18.62], TOCA08 = 18.65;                     // 08: o fio de luz sai do selo ("selar" 18,16) e TOCA a testa ("testa": o estouro do t em 18,65, fim do silêncio; JSON 18,80–19,00)
const SELA09 = { sv2: [19.3, 19.7], sv3: [19.75, 20.15] };        // 09: a luz atrás dos outros dois cresce em "servos" (19,32) e "nosso" (19,76): assinalados um a um
const OUVE10 = [21.2, 21.65];                                     // 10: João ergue o rosto e vira o ouvido ("ouve" 21,28)
const OLHA12 = [27.75, 28.12];                                    // 12: João OLHA para o alto ("olha" 27,84–28,16)
const APARECE13 = [28.3, 29.15];                                  // 13: as fileiras de trás APARECEM por escala dentro da luz ("aparece" 28,32)
const PALMAS16 = [35.0, 35.5];                                    // 16: as palmas sobem ("palmas" 35,12)
const CORO18 = [38.6, 43.35];                                     // 18: o coro ("gritam" 38,60 → "cordeiro" 43,35)
const PROSTRA22 = [47.5, 47.85];   // [v164 r4] 22: logo depois de ajoelhar, o corpo se DOBRA até o ROSTO encostar no chão ANTES de "rosto" (47,84) e fica assim até o "amém" (49,50)
const JOGA22 = [47.4, 47.7], AMEM22 = [49.5, 49.9], LOUVOR22 = [50.72, 51.2], LEVANTA22 = [52.95, 53.45], FALA22 = [49.8, 53.9];   // 22: [v164 r2] ajoelha e se curva em "jogam" (47,44–47,76; o corte em 47,15, antes de "se" 47,20); o rosto sobe antes do "amém" e a boca abre NELE (49,80); "louvor" 50,72; a fala até "graças" (53,90)
const VIRA24T = [57.8, 58.15], CUTUCA24 = [58.55, 58.95];          // 24: o ancião VIRA para João ("vira" 57,88) e toca o ombro dele ("cutuca" 58,68)
const POVO25 = [59.9, 60.35];                                     // 25: a palma do ancião para o povo ("esse povo" 59,89–60,24)
const TU26 = [64.4, 64.76];                                       // 26: a palma de João para o ancião ("tu" 64,80, depois do silêncio das reticências 64,31–64,74)
const VEM28 = [67.7, 69.35];                                      // 28: a fila anda ("vêm" 67,80)
const LAVA29 = [69.55, 70.0, 70.45], BRANCO29 = [70.65, 71.35], LUZ29 = [69.95, 70.65];   // 29: o pano DESCE na água ("lavaram" 69,60), SOBE; as faíscas da luz chegam e ele fica BRANCO ("deixaram branco" 70,72–71,52)
// [161] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
const COL161_N = 14;   // a coluna do trono: 2 faixas × 7 peças (as 14 do pool 'p': TR)
let _trono161 = null, _sela161 = null, _nasc161 = false, _sobe161 = null, _lava161 = null, _ceu161 = false, _mv161 = null, _palmas161 = null, _prostra161 = null;
// [v164 r4 · regra 181] o SER VIVENTE ser3 já fica NO CHÃO no 21 (à esquerda, na frente do banco de nuvem dos outros três) e se prostra ali mesmo no 22: nada sai do banco no corte
const SER3_CHAO = [TRN[0] - 3.3, TRN[1] - 2.0, 0.001];   // (entre an3 e an4, 0,6 m atrás de an3: as cabeças com vão no 21; de pé NO CHÃO como os anciãos)
const SER_P_CHAO = { ...SER_P, ser3: SER3_CHAO };   // 20 e 21: o ser3 já no chão (no 20 ele fica fora do quadro, embaixo; no 19 só ser1 e ser2 aparecem): nenhum corte o tira do banco
const CAM22 = { ax: -2.65, ay: 0.15, az: -1.35, yaw: -23, d: 9.0, h: 4.05, w: 1.0, fov: 34, z1: 47.85 };   // [v164 r4] a câmera do 22: DE LADO (o trono a ≤ 13° da direção do desenho de cada um), ≈ 24° de cima, parada (os corpos dobrados cabem inteiros)
const PR22 = [47.86, 49.45];   // [v164 r4] o trecho do ROSTO NO CHÃO (PR): do fim da descida (47,85, antes de "rosto" 47,84+) até o rosto subir no "amém" (49,50); cobre "rosto no chão" (47,84–48,96)
// as palmas de quem FALA (as de 148/150) e a mão no peito (de 150), reaproveitadas; o "não" (NAO de v82: a palma de pé à frente do peito, nunca acima do ombro: regra 3)
const FALA_PE161 = FALA_PE150, FALA_PD161 = FALA_PD150, PEITO161 = PEITO150;
const FALA_TU161 = { ...SOLTO_O, ...ikBaixo(1, 458, 570), concha: 'd' };   // o "tu" de João: a palma para cima mais curta e baixa (longe do braço do ancião ao lado)
const NAO161 = { ...SOLTO_O, ...ikBaixo(1, 372, 520), palmas: 'd' };
const NAO161E = { ...SOLTO_O, ...ikBaixo(-1, 228, 520), palmas: 'e' };   // [v164] o "não" com a mão ESQUERDA (a direita segura o selo)
const LAVA_U = [[330, 478], [300, 530], [300, 600], [345, 660], [355, 672]];   // [v164] 29/30: o caminho da mão DIREITA (no cartão) do alto do peito ao fundo da bacia: o cotovelo junto do corpo em todo ponto (regras 4/197)
const caminho161 = (Q, k) => { const L = [0]; for (let i = 1; i < Q.length; i++) L.push(L[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1])); const s = clamp(k) * L[L.length - 1];
  for (let i = 1; i < Q.length; i++) if (s <= L[i] || i === Q.length - 1) { const f = clamp((s - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1])); return [lerp(Q[i - 1][0], Q[i][0], f), lerp(Q[i - 1][1], Q[i][1], f)]; } };   // o ponto a uma fração k do comprimento do caminho   // (o mesmo ramo do cotovelo da mão que segura o selo: nada de cotovelo que troca de lado, regra 48)
// as cores do PANO (o cinza-pardo da veste suja → o branco da multidão)
const LOUVA161 = { ...SOLTO_O, ...ikBaixo(-1, 100, 522), ...ikBaixo(1, 500, 522), concha: true };   // as palmas para cima ABERTAS para os lados, à altura do peito (v ≤ 530: nada de dar de ombros) e longe da barba   // as palmas abertas para cima, à altura do peito (louvor)
const PANO_SUJO = '#b0a890', PANO_BRANCO = '#f6f2ea';
// os céus: o AMANHECER de Patmos (o crepúsculo CLARO de 091: azul → azul-claro, a mesma família — regra 23; a luz morna e baixa) e o CÉU de Deus (azul → azul-claro, luz alta)
AMB.ceu161 = { top: '#2f6cc4', hor: '#a4c4ec', hs: '#fff8ee', hg: '#7a88a4', hi: 0.95, kc: '#fff4e0', ki: 0.8, luz: '#fffaf2', fog: '#b8cee8', nuv: '#ffffff' };   // (o céu e a luz MAIS BAIXOS: o corte da terra para o céu sem salto de brilho > 30, regra 15)   // (a luz MAIS BAIXA: a coluna e o brilho somados não estouram o branco — sem borda dura, regra 140)
// [v164 r2 · bloqueante 1] a ceu161b (o começo do 13 com a luz rebaixada) SAIU: escurecer para esconder salto de brilho é proibido; o corte 12 → 13 se resolve CLAREANDO no 12 (visao161)
// o AMANHECER de Patmos: o crepúsculo claro de 091 com o horizonte MAIS AZUL (o contraluz somado ao céu não estoura: sem borda dura na linha do horizonte)
AMB.aurora161 = { top: '#3f62b0', hor: '#9cb8e8', hs: '#ffdcc0', hg: '#5a5a66', hi: 1.5, kc: '#ffb880', ki: 1.25, luz: '#f2e4dc', fog: '#8a98c0', nuv: '#c8c8e8' };
// [v164 r2] a LUZ DA VISÃO no fim do 12: o MESMO amanhecer com o céu mais claro (azul → azul-claro, a mesma família: regra 23; max−min ≥ 25) quando João olha para o alto;
//   a luz das pessoas (hemi/key) NÃO muda: a cor do rosto dele fica a mesma (regra 194)
AMB.visao161 = { ...AMB.aurora161, top: '#90b0e8', hor: '#a8c4ee' };   // (o alto do céu clareia; o horizonte quase igual: o contraluz atrás dos ombros não estoura em branco)
