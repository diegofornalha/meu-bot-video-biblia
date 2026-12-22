// 185 · A apresentação de Jesus no templo e Simeão (Lucas 2,22-38) — cenário em 3D (lib/mundo3d.js), personagens 2D (cartões).
// Lugares próprios desta história (nenhum copiado do piloto 182 nem das 183/184): a ESTRADA de Belém a Jerusalém ao amanhecer, a PRAÇA e a ESCADARIA do templo,
// o PÁTIO do templo (altar, bacia de bronze, colunata, fachada com véu), o TERRAÇO de Simeão (parreira, parapeito e o templo ao longe) e a ALCOVA de Ana (arcada com lamparina, dia e noite).
import { S } from './lib/estado.js';
import { ease, lerp, clamp, sm, rnd } from './lib/math.js';
import { elenco, ELENCO, pessoa, cards, passo, poseCartao, topoCartao, rostoCartao, maoNo, deslCabeca, segura, noDesenho, visiveisPlano } from './lib/cast.js';
import { gesto, reta, flexiona, ikG, ikFora, ikRamo, bracoPos, SOLTO_O, OMBRO } from './lib/arms.js';
import { TU_D, TU_E, PEITO_I, PALMAS_C, LIVRE, ORA, ABRE_P, CONCHA_P, APONTA } from './lib/poses.js';
import { B, fala, troca, FECHA } from './lib/expr.js';
import { camAt, camMove } from './lib/camera.js';
import { tempos } from './lib/timeline.js';
import { contrato } from './lib/audit-page.js';
import { proj, cam, tex, canvas, W, H, altObj, mixc, aCam, atras } from './lib/stage.js';
import { mkAdereco, poeAdereco } from './lib/props.js';
import { bebe } from './lib/toon2.js';
import * as M from './lib/mundo3d.js';
const { THREE, V3, mat, bloco, parede, poe3, scene } = M;

const TL = await tempos('./185_apresentacao-templo-simeao_timestamps.json'), P = TL.palavra, F = TL.fim;
TL.chaves(['levam', ['levam', 2], 'apresentar', 'mandava', 'mora', 'justo', 'fe', 'prometido', 'ver', 'leva', 've', 'pega', 'solta', 'emocionado', 'viram', 'iluminar', 'admirados', 'abencoa', 'fala', 'espada', 'atravessar', 'chega', 'servindo', 'louvar', 'falar']);

// ═════════ ELENCO ═════════ (Maria de azul com véu claro; José carpinteiro; Simeão idoso de barba branca, manto lilás e véu de oração marfim; Ana idosa de roxo escuro; um sacerdote de linho; peregrinos de vários tons de pele)
elenco({
  maria: { pele: '#d9a47c', manto: '#3a72b8', barra: '#e8e0cc', faixa: '#e8e0cc', cabelo: '#3a2418', estilo: 'longo', capuz: '#e6eef6', cilios: true },
  jose: { pele: '#c8946a', manto: '#7a4a32', barra: '#e6d2a4', faixa: '#3a2418', cabelo: '#3a2416', estilo: 'curto', barba: '#3a2416' },
  simeao: { pele: '#d4a47a', manto: '#6a5a8c', barra: '#e8d8a8', faixa: '#e8d8a8', cabelo: '#ece8e0', estilo: 'curto', barba: '#f0ece4', rugas: true, capuz: '#efe6d0' },
  ana: { pele: '#c8a07c', manto: '#6a3a5c', barra: '#d8c090', faixa: '#d8c090', cabelo: '#e8e4dc', estilo: 'longo', capuz: '#d8cfe4', rugas: true, cilios: true },
  sac: { pele: '#dcae88', manto: '#f0e8d4', barra: '#3a5a9a', faixa: '#3a5a9a', cabelo: '#6a5a4a', estilo: 'curto', barba: '#8a7a6a' },
  p1: { pele: '#8a5a3a', manto: '#c87a3a', faixa: '#6a3a20', cabelo: '#1a1210', estilo: 'curto' },
  p2: { pele: '#e0b490', manto: '#4a7a5a', faixa: '#e8d8b0', cabelo: '#4a2a1a', estilo: 'longo', capuz: '#e8d0b8', cilios: true },
  p3: { pele: '#b07c54', manto: '#4a6a9a', faixa: '#e0c070', cabelo: '#1a1210', estilo: 'curto' },
  p4: { pele: '#dcae88', manto: '#a8586a', faixa: '#5a3a20', cabelo: '#d8d0c4', estilo: 'curto', barba: '#d8d0c4', rugas: true },
}, { maria: 2.4, jose: 2.4, simeao: 2.4, ana: 2.4, sac: 2.0, p1: 1.8, p2: 1.8, p3: 1.8, p4: 1.8 });
M.cartoesNoMundo();

// ═════════ LUZ (um clima por lugar e hora) ═════════
const ALVORADA = { top: '#2e4cb8', mei: '#c880a0', hor: '#f0a070', hs: '#ffe2cc', hg: '#80604a', hi: 1.05, kc: '#ffc27c', ki: 4.0, sol: [-7, 6.5, -12], fog: '#f0c8a8', fn: 28, ff: 190, luz: '#fff0e0', exp: 0.7, ext: 18 };
const MANHA = { top: '#3f7ee8', mei: '#8cc0f4', hor: '#bcd8f8', hs: '#fff0dc', hg: '#8a7058', hi: .95, kc: '#fff0d2', ki: 3.8, sol: [-8, 13, -10], fog: '#e8dcc8', fn: 34, ff: 200, luz: '#fff4e8', exp: 0.72, ext: 22 };
const PATIO = { top: '#3a74e6', mei: '#86b4f0', hor: '#c4dcf6', hs: '#f4ecdc', hg: '#7a6650', hi: 1.15, kc: '#ffe8c0', ki: 3.8, sol: [-7, 14, -6], fog: '#e2d2b8', fn: 36, ff: 190, luz: '#fff4e8', exp: 0.86, ext: 20 };
const AURORA = { top: '#2e4cb8', mei: '#c880a0', hor: '#f0a070', hs: '#c8d4f6', hg: '#6a5444', hi: 1.0, kc: '#ffbe78', ki: 3.4, sol: [-9, 8, -9], fog: '#f2c8a4', fn: 24, ff: 160, luz: '#fff0e0', exp: 0.8, ext: 16 };
const TERRACO = { ...AURORA, top: '#243a92', mei: '#8a6498', hor: '#b86a46', fog: '#c89a74', hi: .9, exp: .74 };
const ALC_D = { top: '#4a80e0', mei: '#9ec4f4', hor: '#c0d8f6', hs: '#f0dcc4', hg: '#6a5040', hi: .8, kc: '#ffe0b0', ki: 0, sol: [3, 9, -8], fog: '#6a5040', fn: 12, ff: 70, luz: '#fff0e0', exp: 0.9, ext: 9 };
const ALC_N = { top: '#101c60', mei: '#2c3e8c', hor: '#6a64b0', hs: '#d8c8e0', hg: '#5a4a50', hi: .95, kc: '#a8bcff', ki: 0, sol: [3, 9, -8], fog: '#3a2a30', fn: 12, ff: 70, est: 1, luz: '#ffeedd', exp: 1.2, ext: 9 };
let L, LUGAR = '';
const vai = (n, C, alvo) => { M.mostra(n); LUGAR = n; L = M.clima(C, alvo); S.fora = n !== 'alcova'; };

// ═════════ AJUDANTES ═════════
const POSE_X = {};   // a pose inteira de cada um neste quadro (para as regras próprias)
S.resets.push(() => { for (const k in POSE_X) delete POSE_X[k]; });
// o peregrino p1 (pele #8a5a3a, a mais escura do elenco) fica na parte sombreada do pátio, junto da parede: a luz que cai nele é mais forte (a mesma luz do pátio, só que sobre ele), para o rosto aparecer contra o fundo (regra 4 do guia)
const P1_LUZ = 2.4;
const G = (k, x, z, p, y = 0) => { const s = S.esc[k] || 1; pessoa(k, x, z, { e: 'serenoN', blink: B(S.t, k.length * 7 + x * 3), look: 0, semSombra: true, ...SOLTO_O, ...p }, k === 'p1' ? new THREE.Color(L).multiplyScalar(P1_LUZ) : L, y);
  POSE_X[k] = p; if (!p.semContato) M.contatoEm(x, y, z, .95 * s, .6 * s); };
// a mão de k (lado sd) num ponto do mundo, com o cartão JÁ no lugar (x, z) deste quadro
function maoNoAqui(k, sd, x, z, Wp, y = 0) { cards[k].m.position.set(x, y, z); return maoNo(k, sd, Wp); }
// poses de segurar (as mãos em volta do que se carrega, abaixo da barba)
const COLO = { segura: true, ...ikG(-1, 232, 548), ...ikG(1, 368, 548) };            // o bebê no colo: os dois braços em volta da manta (a pose do piloto dava "mão no quadril")
const CESTO = { segura: true, ...ikG(-1, 182, 552), ...ikG(1, 418, 552) };           // o cesto no peito, os cotovelos junto do corpo
const RECEBE = { concha: true, ...ikG(-1, 226, 530), ...ikG(1, 374, 530) };          // as duas mãos abertas em concha, à frente do peito
const PEITO_M = { ...SOLTO_O, ...ikG(-1, 262, 505) };                                 // a mão esquerda deitada no peito (regra 183)
const nod = (t, t0, d = .6) => t > t0 && t < t0 + d ? 24 * Math.sin(Math.PI * (t - t0) / d) : 0;

// ── o BEBÊ: adereço desenhado (a mesma manta e o mesmo tamanho do bebê do cartão: escala 0,6), posto entre as mãos de quem o segura ──
const bebeA = mkAdereco(480, 360, g => { g.translate(258, 202); g.scale(1.2, 1.2); bebe(g, 0, 0, true); }, .001);
const bebeEm = (C, rot = 0) => { poeAdereco(bebeA, aCam(C, .13), L, '', rot); };
const entre = (k) => { const m = S.maos[k]; return m[0].clone().add(m[1]).multiplyScalar(.5); };     // o ponto entre as duas mãos de k (mundo)
// ── a POMBA (rolinha): corpo de volume, peito claro, asas sobrepostas, cauda, bico e olho ──
function pomba(g, x, y, z, r = 0, s = 1) { const G0 = new THREE.Group(); G0.position.set(x, y, z); G0.rotation.y = r; G0.scale.setScalar(s); g.add(G0);
  const cor = mat('liso', '#a89488', { roughness: .85 }), peito = mat('liso', '#d8c0b4', { roughness: .85 }), asa = mat('liso', '#7e6c64', { roughness: .8 }), bico = mat('liso', '#c8905c', { roughness: .6 }), olho = mat('liso', '#120a08', { roughness: .2 });
  poe3(G0, new THREE.SphereGeometry(1, 28, 20), cor, 0, .1, 0, { s: [.1, .085, .16] }); poe3(G0, new THREE.SphereGeometry(1, 24, 16), peito, 0, .09, .06, { s: [.085, .075, .1] });
  poe3(G0, new THREE.SphereGeometry(.05, 20, 14), cor, 0, .19, .13); poe3(G0, new THREE.ConeGeometry(.012, .045, 8), bico, 0, .185, .18, { r: [Math.PI / 2, 0, 0] });
  for (const q of [-1, 1]) { poe3(G0, new THREE.SphereGeometry(.009, 8, 6), olho, q * .028, .205, .155); poe3(G0, new THREE.SphereGeometry(1, 20, 14), asa, q * .085, .13, -.02, { s: [.03, .06, .14], r: [-.15, 0, q * -.22] }); }
  poe3(G0, bloco(.07, .014, .13, .004), asa, 0, .085, -.22, { r: [.28, 0, 0] }); return G0; }
// ── o CESTO de vime com o par de rolinhas (carregado por José, ou posto numa pedra) ──
const cesto = new THREE.Group(); scene.add(cesto); cesto.visible = false; S.resets.push(() => { cesto.visible = false; });
{ const vime = mat('madeira', '#d2a45e', { metros: .35, bumpScale: 3 });
  poe3(cesto, M.torno([[0, 0], [.14, 0], [.2, .03], [.235, .12], [.25, .2], [.27, .24], [.25, .245], [.225, .2], [.2, .06], [0, .05]], 36), vime, 0, 0, 0);
  poe3(cesto, new THREE.TorusGeometry(.2, .018, 8, 28, Math.PI), vime, 0, .24, 0); poe3(cesto, M.torno([[0, 0], [.22, 0], [.235, .02], [.22, .04], [0, .035]], 28), mat('pano', '#ece0c4'), 0, .2, 0);
  pomba(cesto, -.085, .21, .02, .5, 1.05); pomba(cesto, .085, .21, -.01, -.6, 1); }
const CESTO_E = .9;   // o cesto carregado: ~49 cm de boca (o par de rolinhas precisa ler de longe)
const cestoNasMaos = (k, folga = .1) => { const m = S.maos[k], c = m[0].clone().add(m[1]).multiplyScalar(.5), q = aCam(c, folga);
  cesto.visible = true; cesto.scale.setScalar(CESTO_E); cesto.position.set(q.x, q.y - .02, q.z);
  const R = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), r = .25 * CESTO_E;
  segura('cesto', k, -1, m[0].clone(), '#d2a45e'); segura('cesto', k, 1, m[1].clone(), '#d2a45e'); return q; };

// LUZES[lugar] = fontes claras (chama, janela acesa) e ARESTAS[lugar] = arestas verticais (colunas, batentes): nenhuma encosta numa cabeça (regras 4/109)
const LUZES = {}, ARESTAS = {};
const luzEm = (lg, x, y, z, nome, quando = () => true) => (LUZES[lg] ||= []).push({ P: V3(x, y, z), nome, quando });
const arestaEm = (lg, x, z, y0, y1, r, nome) => (ARESTAS[lg] ||= []).push({ x, z, y0, y1, r, nome });
const madE = mat('madeira', '#6e4a2c'), madM = mat('madeira', '#8a5e38'), madC = mat('madeira', '#b0804e');
const bronze = mat('liso', '#a8742e', { metalness: .75, roughness: .38 });
const pedra = (c, m = 3) => mat('blocos', c, { metros: m });
const BEBE_C = { obede: true, bebeAcordado: true, ...ikG(-1, 232, 548), ...ikG(1, 368, 548) };   // o bebê no colo, desenhado no cartão (escala 0,6, os dois braços em volta da manta)
// câmera em movimento LINEAR (acompanha quem anda sem o freio do camMove, que faria a pessoa deslizar na tela)
const camL = (t, a, b, p0, p1, l0, l1, fov = 42, spec = true) => { const k = clamp((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), fov, false);
  if (spec) S.camSpec = { a, b, f: tt => camL(tt, a, b, p0, p1, l0, l1, fov, false) }; };
const cm = camMove;
// as duas mãos de k no mesmo v (u simétrico em volta do eixo do cartão): o alvo é interpolado, nunca o ângulo (regra 5)
const duas = (v, u = 232) => ({ ...ikG(-1, u, v), ...ikG(1, 600 - u, v) });
// o bebê nas mãos de k (entre as mãos), em todo quadro; chamar DEPOIS de G(k, …)
const bebeCom = (k, rot = -.12) => bebeEm(entre(k).add(V3(0, .035, 0)), rot);
const ORA_S = { ...ikRamo(-1, 290, 540, -1), ...ikRamo(1, 310, 540, 1), ora: true };   // mãos postas, abaixo da ponta da barba (regra 199)
// as duas mãos de k em volta de um ponto C (mundo), com o cartão JÁ no lugar (x, z): o centro do bebê fica 3,5 cm acima do meio das mãos (o que bebeCom desenha)
const maosEmVolta = (k, x, z, C, hs = .11) => ({ ...maoNoAqui(k, -1, x, z, V3(C.x - hs, C.y - .035, C.z)), ...maoNoAqui(k, 1, x, z, V3(C.x + hs, C.y - .035, C.z)) });
const ORA_A = { ...ikRamo(-1, 290, 520, -1), ...ikRamo(1, 310, 520, 1), ora: true };   // mãos postas de Ana
const XM = -.32, XS = .32;   // Maria e Simeão na passagem do bebê, a 64 cm um do outro: o bebê passa de mão em mão sem que ninguém passe a mão da linha do meio do próprio corpo (regras 77/85)
const INCL = 3;            // na passagem, os dois se inclinam 3° para longe um do outro (o corpo gira no pé): as cabeças, com o véu, ficam separadas (regra 195) e as mãos continuam ao alcance
const YP = .955, DXI = .045;   // na passagem o bebê fica 1,6 cm mais alto que no colo (as mãos em v ≈ 540, longe da faixa do quadril depois da inclinação); DXI: quanto a inclinação desloca o meio do corpo na altura das mãos
// os lugares FIXOS de quem está no pátio (regras 105/113/156), por fase da história (o lugar de quem está fora do quadro pode mudar no corte; quem tem o lugar no quadro aparece nele):
//   12–13: Simeão chega perto do casal para receber o menino; José atrás, à esquerda;  14–16: Maria dá meio passo para trás (as cabeças longe uma da outra) e José vai um pouco mais para trás;
//   17: Maria volta para perto de Simeão e recebe o filho;  18–27: cada um no seu lugar (Ana chega no 22, à direita, longe do grupo, e louva no 27);
//   28–29: Ana vai até Maria e o menino para falar dele, e um peregrino chega para ouvir (Simeão e José ficam de lado, fora do quadro)
const LUG1 = { maria: [XM, 0], simeao: [XS, .05], jose: [-1.7, -.3] }, LUG1b = { maria: [-.85, 0], simeao: [XS, .05], jose: [-2.6, -.9] };
const LUG2 = { maria: [-.35, 0], simeao: [.85, .05], jose: [-1.45, -.2], ana: [2.7, 0] }, LUG3 = { maria: [-.26, 0], ana: [.52, .1], simeao: [2.4, .05], jose: [-2.8, -.2] };
const planoN = () => S.cena ? +S.cena.slice(0, 2) : 0;
const lug = k => { const n = planoN(); return (n >= 28 ? LUG3 : n >= 18 ? LUG2 : n <= 13 ? LUG1 : n === 17 && k !== 'jose' ? LUG1 : LUG1b)[k]; };
const arco = (A, B, s) => V3(lerp(A.x, B.x, s), lerp(A.y, B.y, s) + .04 * Math.sin(Math.PI * s), lerp(A.z, B.z, s));   // o centro do bebê numa entrega: sobe um pouco no meio
const mixClima = (A, Bc, k) => { const o = { ...A }; for (const q in Bc) { const a = A[q], b = Bc[q]; if (typeof b === 'number' && typeof a === 'number') o[q] = lerp(a, b, k); else if (typeof b === 'string' && b[0] === '#' && typeof a === 'string' && a[0] === '#') o[q] = mixc(a, b, k); else if (Array.isArray(b) && Array.isArray(a)) o[q] = b.map((v, i) => lerp(a[i], v, k)); else if (k > .5) o[q] = b; } return o; };
// a luz da alcova: a lamparina no tripé (mais forte à noite) e o clarão frio que entra pelas janelas de dia
function luzAlcova(t, k) { M.holofote([2.8, 4.2, 3.4], [-.2, 0, -.6], '#ffe2b8', lerp(70, 85, k), .55, .7); M.acende(0, 2.5, 1.7, -1.7, '#ff9a48', lerp(5, 14, k) * M.treme(t), 9); M.acende(1, 0, 3.4, -2.2, '#cfe0ff', lerp(7, 0, k), 12); M.acende(2, -1.6, 1.2, 2.6, '#ffd8b0', lerp(2.5, 4, k), 8); }
const PEITO_S = { ...SOLTO_O, ...ikG(-1, 262, 540) };   // a mão de Simeão deitada no peito, abaixo da barba
const BEN = { ...ikG(-1, 232, 548), ...ikG(1, 500, 545), concha: 'd' };   // Simeão abençoa e fala: a mão esquerda junto do peito (abaixo da barba), a direita estendida de palma para cima
const benK = k => ({ ...ikG(-1, 232, 548), ...ikG(1, lerp(500, 540, k), 545), concha: 'd' });
// ═════════ MÃOS QUE PASSAM NAS REGRAS NATIVAS 77/85 (r1) ═════════
// cada mão fica do SEU lado da linha do meio, as duas mãos erguidas nunca ficam juntas como pose (< 110 px por mais de 6 quadros) e o caminho nunca passa pela "mão no quadril";
// o `ora` (mãos postas) só existe nas poses de oração de verdade (ORA_S, ORA_A) e só enquanto as mãos estão postas: em toda transição as regras nativas valem
const HS = .12;   // meia distância entre as mãos em volta do bebê numa passagem (as mãos a 24 cm uma da outra)
const uvMao = (P, sd) => bracoPos({ armL: .3, bendL: -.3, armR: .3, bendR: -.3, ...P }, sd).mao;   // onde fica a mão de uma pose, no cartão (u, v)
const mixUV = (A, B, k) => [lerp(A[0], B[0], k), lerp(A[1], B[1], k)];                           // o ALVO da mão interpolado (regra 5)
const uvAqui = (k, x, z, Wp, lean = 0) => { cards[k].m.position.set(x, 0, z); return noDesenho(k, Wp, 0, lean); };   // onde um ponto do mundo cai no cartão de k (com o cartão JÁ no lugar deste quadro e inclinado lean graus)
const duasUV = (L, R) => ({ ...ikG(-1, L[0], L[1]), ...ikG(1, R[0], R[1]) });                    // as duas mãos em alvos do cartão, o mesmo ramo do cotovelo de sempre (regra 48)
const REC_L = uvMao(RECEBE, -1), REC_R = uvMao(RECEBE, 1);
const PEITO_UV = [240, 505];                     // a mão esquerda de Maria deitada no peito (regra 183), do lado dela
const LIVRE_R = [395, 540], LIVRE_L = [205, 540]; // a mão que acabou de soltar o bebê, aberta, do lado dela, na altura do peito
const PEITO_SR = [338, 540];                     // a mão direita de Simeão no peito, abaixo da barba (o espelho do PEITO_S)
const MARIA_R = [360, 540];                      // a direita de Maria, aberta, junto do corpo (longe das mãos de Simeão: regra das mãos dadas)
const MARIA_DEU = { ...duasUV(PEITO_UV, MARIA_R), concha: 'd' };   // Maria logo depois de entregar o filho a Simeão (fim do 13)
const DEP_S = { ...duasUV(LIVRE_L, PEITO_SR), concha: 'e' };         // Simeão logo depois de devolver o menino a Maria (fim do 17)
// sair das mãos postas: em 0,16 s as mãos se afastam para os lados (cada uma do seu lado, descendo um pouco até v 545: nunca a 80 px do ombro, regra 132) e depois vão até B
function deOra(O, B, t, t0, d = .5) { if (t <= t0) return { ...O }; const sp = clamp((t - t0) / .16), k = ease(t, t0 + .16, t0 + .16 + d), o = {};
  for (const sd of [-1, 1]) { const a = uvMao(O, sd), s = [a[0] + sd * 60, 545], b = uvMao(B, sd); Object.assign(o, k > 0 ? ikG(sd, ...mixUV(s, b, k)) : ikG(sd, ...mixUV(a, s, sp))); }
  if (B.concha && k > .5) o.concha = B.concha; return o; }
// do braço solto até a concha (receber), e de volta: o braço quase esticado sobe pelo lado de FORA (um arco em volta do ombro, com o braço esticado: o cotovelo fica no meio, nunca para fora),
// e depois a mão vem para a frente do peito na altura da concha (v ≤ 552): nunca junta as mãos no meio e nunca passa pela "mão no quadril" (conferido com caminho.mjs)
function arcoMao(sd, k, th1 = 1.15) { const m = uvMao(SOLTO_O, sd), th0 = Math.atan2((m[0] - OMBRO[sd]) * sd, m[1] - 455), R0 = Math.hypot(m[0] - OMBRO[sd], m[1] - 455), th = lerp(th0, th1, k), R = lerp(R0, 240, Math.min(1, k * 5));   // o braço fica esticado (R = 240) logo no começo do arco
  return [OMBRO[sd] + sd * R * Math.sin(th), 455 + R * Math.cos(th)]; }
function concha2(K, B = RECEBE) { const k1 = sm(K / .5), k2 = sm((K - .5) / .5), o = {}; if (K <= 0) return { ...SOLTO_O };
  for (const sd of [-1, 1]) Object.assign(o, ikG(sd, ...(k2 > 0 ? mixUV(arcoMao(sd, 1), uvMao(B, sd), k2) : arcoMao(sd, k1))));
  if (k2 > .5 && B.concha) o.concha = B.concha; return o; }
const sobeConcha = (t, t0, d = .7, B = RECEBE) => concha2(clamp((t - t0) / d), B);
const desceConcha2 = (t, t0, d = .7, B = RECEBE) => concha2(1 - clamp((t - t0) / d), B);
// a mão de quem acena para a luz (os peregrinos no plano 17): sobe pelo peito (o caminho do gesto) e fica de palma para cima, sempre acima da cintura (v ≤ 548)
const TU_P = { ...SOLTO_O, ...ikFora(1, 470, 545), concha: 'd' }, TU_PE = { ...SOLTO_O, ...ikFora(-1, 130, 545), concha: 'e' };
// Simeão abençoa o casal, que agora está à ESQUERDA dele: a mão esquerda estendida de palma para cima, a direita junto do peito (abaixo da barba)
const BEN_E = { ...ikG(-1, 100, 545), ...ikG(1, 368, 548), concha: 'e' };
const benKE = k => ({ ...ikG(-1, lerp(100, 60, k), 545), ...ikG(1, 368, 548), concha: 'e' });
// o peregrino que ouve Ana: as duas mãos junto do peito, cada uma do seu lado (longe das mãos dos vizinhos: regra das mãos dadas)
const MAOS_P1 = { ...ikG(-1, 240, 505), ...ikG(1, 360, 548) };
// Ana louva de braços abertos (palmas para cima), sem abrir até a largura dos ombros de quem está atrás dela no 28
const LOUVA = { ...ikG(-1, 150, 540), ...ikG(1, 450, 540), concha: true };
// Ana fala a todos, à frente do grupo: as mãos abertas junto do peito, cada uma do seu lado (longe das mãos de quem está atrás); Simeão escuta com a esquerda no peito (abaixo da barba)
const ANA_P = { ...ikG(-1, 240, 530), ...ikG(1, 360, 530), concha: true }, SIM_P = { ...ikG(-1, 290, 525), ...ikG(1, 410, 540) };
// Ana fala a todos: as duas mãos abertas de palma para cima, cada uma do seu lado (v ≤ 548)
const FALA_A = { ...ikG(-1, 140, 548), ...ikG(1, 460, 548), concha: true };

// ═════════ LUGARES ═════════
// — A cidade santa vista de longe (muralha em degraus, casas, torre, e o templo no alto com o frontão dourado): a mesma peça, montada em cada lugar com outra escala e outra pose —
function cidade(g, cx, cz, s = 1, y0 = 0, i0 = 1) { const G0 = new THREE.Group(); G0.position.set(cx, y0, cz); G0.scale.setScalar(s); g.add(G0);
  const cs = ['#ecd4a8', '#e0c094', '#f2dcb8', '#d8b688', '#e8cca0'], pd = pedra('#e6d2ac', 4), pd2 = pedra('#d6bc90', 4);
  poe3(G0, bloco(120, 5, 30, .08), pd2, 0, -2, 0, { sombra: false });
  for (let f = 0; f < 4; f++) for (let k = 0; k < 15; k++) { const x = (k - 7) * 7.2 + (rnd(k + f * 17 + i0) - .5) * 3, z = -f * 6.4 + 10, h = 3 + rnd(k * 3 + f) * 4.5; if (Math.abs(x) < 12 && f > 0) continue; M.casa3(G0, x, z, 4 + rnd(k * 7 + f) * 3, h, 4.4, { y: 2.5 + f * 1.8, cor: cs[(k + f) % 5], i: k + f * 40 + i0, cupula: (k + f) % 4 === 0, acesa: false, lados: false, porta: false, soCorpo: true }); }
  poe3(G0, parede(120, 7, 2.2, [{ x: -30, y: 0, w: 5, h: 5.2, arco: true }], .06), pd, 0, 2.5, 14);
  for (let x = -58; x <= 58; x += 2.4) poe3(G0, bloco(1.2, 1.0, .8, .05), pd, x, 9.4, 13.7, { sombra: false });
  for (const sx of [-1, 1]) poe3(G0, bloco(5, 14, 5, .08), pd2, sx * 46 + (sx > 0 ? 6 : -4), 2.5, 12);
  // o templo: o monte, o corpo claro, colunas, a viga de ouro e o frontão dourado (triângulo, nunca disco)
  poe3(G0, bloco(46, 10, 22, .12), pd, 8, 4, -22); poe3(G0, bloco(34, 14, 14, .1), mat('blocos', '#f4ead0', { metros: 4 }), 8, 14, -22);
  for (const x of [-11, -5.5, 0, 5.5, 11]) poe3(G0, new THREE.CylinderGeometry(.9, 1, 12, 20), mat('liso', '#fbf3df'), 8 + x, 14.5, -14.6);
  poe3(G0, bloco(32, 1.2, 4, .1), M.ouro(), 8, 26.2, -14.6);
  poe3(G0, parede(32, 5.5, 3, [], .1, (s, w, h) => { s.lineTo(w / 2, h - 5); s.lineTo(0, h); s.lineTo(-w / 2, h - 5); }), M.ouro(), 8, 27.4, -13.2);
  poe3(G0, bloco(5, 11, .5, .08), mat('liso', '#2a1a14'), 8, 14, -14.4, { sombra: false });
  return G0; }
const arvoreCip = (g, x, z, h = 6, y = 0, c = '#3a5a3a') => poe3(g, M.torno([[0, 0], [.34, 0], [.62, h * .12], [.78, h * .35], [.66, h * .62], [.38, h * .85], [.06, h]], 18), mat('liso', c, { flatShading: true, roughness: .9 }), x, y, z);
const arbusto = (g, x, z, s = 1, y = 0, i = 1, c = '#6c8150') => { for (let k = 0; k < 3; k++) { const geo = new THREE.IcosahedronGeometry(.42 + .14 * rnd(i + k), 2), p = geo.attributes.position; for (let q = 0; q < p.count; q++) { const f = .75 + .5 * M.fbm(p.getX(q) * 3 + i * 5 + k * 9, p.getZ(q) * 3 + 20, 2); p.setXYZ(q, p.getX(q) * f, p.getY(q) * f * .75, p.getZ(q) * f); } geo.computeVertexNormals();
  poe3(g, geo, mat('liso', c, { flatShading: true }), x + (k - 1) * .42 * s + (rnd(i * 3 + k) - .5) * .2, y + .24 * s, z + (rnd(i * 5 + k) - .5) * .3, { s }); } };

// — ESTRADA de Belém a Jerusalém, ao amanhecer: caminho de terra batida que dobra para a cidade no alto, muro de pedras soltas, oliveiras, ciprestes, marco —
const estr = M.lugar('estrada');
const distSeg = (x, z, ax, az, bx, bz) => { const dx = bx - ax, dz = bz - az, t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)), px = ax + dx * t, pz = az + dz * t; return Math.hypot(x - px, z - pz); };
const dEstr = (x, z) => Math.min(distSeg(x, z, -80, 0, 6, 0), distSeg(x, z, 6, 0, 24, -62));
const hE = (x, z) => { const d = dEstr(x, z), f = clamp((d - 2.6) / 7), far = Math.max(0, -z - 38) * .05 + Math.max(0, d - 22) * .06; return (M.fbm(x * .22 + 11, z * .22 + 7, 3) - .45) * 1.1 * f + far + (d < 3.6 && d > 2.4 ? -.05 : 0); };
{ const g = estr;
  M.terreno(190, 190, 120, 120, (x, z) => hE(x, z - 40), mat('estuque', '#a79c6c', { metros: 3.4 }), g, 1).position.z = -40;
  poe3(g, bloco(4.6, .08, 98, .02), mat('areia', '#caa874', { metros: 2.6 }), -40 + 0, -.06, 0, { r: [0, Math.PI / 2, 0], sombra: false });
  poe3(g, bloco(4.6, .08, 66, .02), mat('areia', '#caa874', { metros: 2.6 }), 15, -.06, -31, { r: [0, Math.atan2(18, -62), 0], sombra: false });
  for (let k = 0; k < 40; k++) { const x = -30 + rnd(k) * 56, z = (rnd(k * 3) - .5) * 3.2; M.pedra3(g, x, z, .06 + rnd(k * 7) * .1, -.02, '#b49a72', k); }
  // muro de pedras soltas ao fundo (z ≈ −6): blocos irregulares de alturas diferentes
  for (let k = 0; k < 34; k++) { const x = -26 + k * .85 + (rnd(k) - .5) * .1, h = .5 + rnd(k * 5) * .38; poe3(g, bloco(.8 + rnd(k * 3) * .12, h, .62, .08), pedra(['#b49a74', '#a48a64', '#c2a87c'][k % 3], 1.2), x, hE(x, -6.5) - .04, -6.5 + (rnd(k * 7) - .5) * .12, { r: [0, (rnd(k) - .5) * .2, 0] }); }
  for (let k = 0; k < 26; k++) { const x = -22 + k * .9, h = .35 + rnd(k * 9) * .3; poe3(g, bloco(.7, h, .5, .08), pedra('#b09670', 1.2), x, hE(x, -7.2) + .28, -7.1, { r: [0, (rnd(k) - .5) * .3, 0] }); }
  M.oliveira3(g, -9, -9.5, 1.15, hE(-9, -9.5), 2); M.oliveira3(g, 5.5, -9, 1.0, hE(5.5, -9), 5); M.oliveira3(g, -20, -12, 1.2, hE(-20, -12), 7); M.oliveira3(g, 13, -15, 1.1, hE(13, -15), 9);
  for (const [x, z, h] of [[-4.5, -9.5, 6.6], [-6.2, -10.2, 5.2], [10, -9, 7], [-17, -9, 5.8], [24, -20, 6.4]]) arvoreCip(g, x, z, h, hE(x, z), '#35553a');
  for (let k = 0; k < 24; k++) { const x = -26 + rnd(k * 3) * 56, z = -8 - rnd(k * 5) * 22; if (dEstr(x, z) < 6) continue; arbusto(g, x, z, .8 + rnd(k) * .8, hE(x, z), k + 3, k % 3 ? '#6c8150' : '#7e9460'); }
  for (let k = 0; k < 16; k++) { const x = -22 + rnd(k * 7) * 50, z = 5 + rnd(k * 11) * 12; arbusto(g, x, z, .5 + rnd(k) * .5, hE(x, z) - .02, k + 70, '#7a8c52'); }
  poe3(g, M.torno([[0, 0], [.26, 0], [.28, .5], [.22, 1.02], [.12, 1.12], [0, 1.12]], 16), pedra('#c8b48a', 1.2), 8.2, hE(8.2, 3.2) - .04, 3.2);   // o marco da estrada
  cidade(g, 30, -110, 1.0, 1.2, 3);
  for (const [x, z, r, h, i] of [[-70, -90, 55, 16, 1], [75, -75, 50, 18, 2], [10, -140, 80, 22, 3]]) M.colina(g, x, z, r, h, '#a89a70', i, 'estuque'); }

// — PRAÇA do templo: piso de lajes largas, a escadaria de 14 degraus subindo ao pódio, o pórtico de seis colunas com o frontão de ouro, torres do portão e palmeiras —
const praca = M.lugar('praca');
{ const g = praca, pd = pedra('#cdb48a', 3.4), pd2 = pedra('#baa07a', 3.4), laj = mat('lajes', '#d8c6a4', { metros: 2.8 }), ouro = M.ouro();
  poe3(g, bloco(80, .3, 70, .02), laj, 0, -.3, -6, { sombra: false });
  poe3(g, bloco(62, 3.0, 5, .06), pd, 0, 0, -9.5);                                                       // o pódio: a face da frente em z = −7
  for (let k = 0; k < 14; k++) { const zf = -1.1 - k * .42, h = (k + 1) * (3 / 14); poe3(g, bloco(10.4, h, zf + 7.0, .02), k % 2 ? pd : pd2, 0, 0, (zf - 7) / 2); }
  for (const s of [-1, 1]) { poe3(g, bloco(1.0, 3.7, 6.4, .05), pd2, s * 5.7, 0, -4.1); poe3(g, bloco(1.3, .35, 6.8, .05), pd, s * 5.7, 3.7, -4.1); }
  poe3(g, bloco(62, .3, 26, .02), laj, 0, 2.68, -20, { sombra: false });                                     // o terraço do pódio
  poe3(g, parede(36, 16, 2.2, [{ x: 0, y: 0, w: 6.6, h: 10.8 }], .08), mat('blocos', '#e6c88e', { metros: 4 }), 0, 3, -15.4);
  poe3(g, bloco(7.4, .8, 1.2, .06), ouro, 0, 3 + 10.8, -14.6); poe3(g, bloco(.5, 10.8, .5, .05), ouro, -3.5, 3, -14.4); poe3(g, bloco(.5, 10.8, .5, .05), ouro, 3.5, 3, -14.4);
  poe3(g, new THREE.PlaneGeometry(6.6, 10.8), mat('liso', '#1c1210'), 0, 3 + 5.4, -16.3, { sombra: false });   // a porta funda
  for (const s of [-1, 1]) { const f = poe3(g, bloco(3.1, 9.8, .35, .06), mat('madeira', '#7a4c2a', { metros: 2.2 }), s * 1.62, 3, -14.9); for (const y of [1.6, 4.6, 7.6]) poe3(f, bloco(3.0, .28, .4, .03), bronze, 0, y, 0); for (let k = 0; k < 6; k++) poe3(f, new THREE.SphereGeometry(.12, 10, 8), M.ouro(), -s * 1.2 + s * (k % 3) * .0, 1.0 + k * 1.4, .22); }
  for (let k = 0; k < 6; k++) { const x = (k - 2.5) * 5.6; M.coluna3(g, x, -11.6, 12.2, .78, '#f6ecd2', 3); arestaEm('praca', x, -11.6, 3, 15.2, .8, 'coluna do pórtico'); }
  poe3(g, bloco(36.4, 1.3, 4.6, .08), ouro, 0, 3 + 12.2, -12.4); poe3(g, bloco(36.4, .5, 5, .06), pd, 0, 3 + 13.5, -12.4);
  poe3(g, parede(36.4, 6.5, 3, [], .08, (s, w, h) => { s.lineTo(w / 2, h - 5.5); s.lineTo(0, h); s.lineTo(-w / 2, h - 5.5); }), ouro, 0, 3 + 14, -12.2);
  for (const s of [-1, 1]) { poe3(g, bloco(9, 15, 9, .1), pd2, s * 27, 0, -12); poe3(g, bloco(10, .7, 10, .08), pd, s * 27, 15, -12); for (let k = 0; k < 4; k++) poe3(g, bloco(1.4, 1.2, 1.2, .06), pd, s * 27 - 3.6 + k * 2.4, 15.7, -7.4); poe3(g, parede(9, 3.4, .6, [], .05, (a, w, h) => { a.lineTo(w / 2, h - 1.5); a.lineTo(0, h); a.lineTo(-w / 2, h - 1.5); }), pd, s * 27, 15.7, -7.4); arestaEm('praca', s * 27 - 4.5, -7.5, 0, 15, .05, 'quina da torre'); arestaEm('praca', s * 27 + 4.5, -7.5, 0, 15, .05, 'quina da torre'); }
  poe3(g, bloco(30, 8, 3, .08), pd, -48, 0, -10); poe3(g, bloco(30, 8, 3, .08), pd, 48, 0, -10);
  M.palma3(g, -9.5, 3.6, 6.4, 0, 1); M.palma3(g, 10.4, 4.6, 7.2, 0, 4); M.palma3(g, -15.5, -1, 7, 0, 7); M.oliveira3(g, 8, 8, 1.15, 0, 2);
  for (const [x, z, r] of [[-7.6, 2.4, .1], [8.2, 1.2, -.1], [-3.4, 7.4, .2]]) { poe3(g, bloco(2.4, .5, .7, .04), pd, x, 0, z, { r: [0, r, 0] }); }
  for (const [x, z, s, c] of [[-8.6, 2.0, 1, '#b8683c'], [-8.9, 2.7, .7, '#c88850'], [9.3, .5, 1.1, '#a8583a']]) M.vaso(g, x, z, s, c);
  M.colina(g, -80, -90, 60, 20, '#b8a07a', 2, 'estuque'); M.colina(g, 85, -95, 60, 22, '#b09a74', 3, 'estuque'); M.colina(g, 0, -130, 90, 24, '#a89270', 5, 'estuque'); }

// — PÁTIO do templo: colunata de dois lados com a parede de arcos, o altar de pedra com cornos, a bacia de bronze sobre o pedestal, a mesa de ofertas e a fachada com o véu —
const patio = M.lugar('patio');
{ const g = patio, pd = pedra('#c4a67c', 3.2), pd2 = pedra('#b09468', 3.2), laj = mat('lajes', '#dccaa8', { metros: 2.4 }), ouro = M.ouro();
  poe3(g, bloco(64, .3, 70, .02), laj, 0, -.3, -2, { sombra: false });
  poe3(g, bloco(54, 2.6, 4, .06), pd, 0, 0, -10);                                                           // o pódio do santuário: face da frente em z = −8
  for (let k = 0; k < 8; k++) { const zf = -3.4 - k * .56, h = (k + 1) * (2.6 / 8); poe3(g, bloco(7.6, h, zf + 8, .02), k % 2 ? pd : pd2, 0, 0, (zf - 8) / 2); }
  poe3(g, bloco(54, .3, 14, .02), laj, 0, 2.28, -17, { sombra: false });
  poe3(g, parede(24, 14, 1.8, [{ x: 0, y: 0, w: 5.2, h: 9.2, arco: true }], .08), mat('blocos', '#e8c890', { metros: 4 }), 0, 2.6, -13);
  poe3(g, bloco(.55, 9.2, .5, .05), ouro, -2.85, 2.6, -12.4); poe3(g, bloco(.55, 9.2, .5, .05), ouro, 2.85, 2.6, -12.4);
  M.cortina(g, 0, 2.6, -12.9, 5.0, 8.6, '#9a4a8a', 0, 5); poe3(g, bloco(5.8, .4, .5, .05), ouro, 0, 2.6 + 8.6, -12.5);
  for (const x of [-9, 9]) { M.coluna3(g, x, -11, 9.6, .62, '#f6ecd2', 2.6); arestaEm('patio', x, -11, 2.6, 12.2, .65, 'coluna da fachada'); poe3(g, M.torno([[0, 0], [.7, 0], [.8, .1], [.55, .3], [.5, 3.6], [.62, 3.8], [.9, 4.2], [.7, 4.4], [0, 4.4]], 28), bronze, x * .6, 2.6, -11.6, { s: [1, 2.1, 1] }); }
  poe3(g, bloco(25, 1.0, 3.4, .08), ouro, 0, 2.6 + 9.6, -12.2); poe3(g, parede(25, 4.6, 2.4, [], .08, (s, w, h) => { s.lineTo(w / 2, h - 3.8); s.lineTo(0, h); s.lineTo(-w / 2, h - 3.8); }), pd, 0, 2.6 + 10.6, -12);
  for (const s of [-1, 1]) { const xc = s * 10.6;
    for (let k = 0; k < 6; k++) { const z = -5.5 + k * 4.4; M.coluna3(g, xc, z, 6.4, .46, '#efe2c2'); arestaEm('patio', xc, z, 0, 6.4, .5, 'coluna da colunata'); }
    poe3(g, bloco(1.1, .5, 25, .05), pd, xc, 6.4, 5.9); poe3(g, bloco(5.2, .3, 25, .05), pd2, s * 13, 6.9, 5.9);
    poe3(g, parede(27, 6.4, .9, [-10, -6, -2, 2, 6, 10].map(x => ({ x, y: 1.6, w: 1.5, h: 3.6, arco: true })), .05), pd2, s * 15.2, 0, 5.9, { r: [0, -s * Math.PI / 2, 0] });
    poe3(g, bloco(.7, .46, 23, .05), pd, s * 13.9, 0, 5.9); }
  // o altar das ofertas: dois degraus, o tampo de grade escura e os quatro cornos
  { const A = new THREE.Group(); A.position.set(-.2, 0, -4.4); g.add(A); poe3(A, bloco(3.7, .55, 3.7, .05), pd2); poe3(A, bloco(3.0, 1.1, 3.0, .05), pd, 0, .55, 0); poe3(A, bloco(2.5, .16, 2.5, .03), mat('liso', '#2e2622', { metalness: .6, roughness: .6 }), 0, 1.65, 0);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) poe3(A, new THREE.ConeGeometry(.15, .5, 14), pd, sx * 1.15, 1.8, sz * 1.15); poe3(A, bloco(1.3, .1, 2.8, .03), pd2, 0, .02, 3.1, { r: [-.2, 0, 0] }); }
  // a bacia de bronze (mar de bronze) sobre o pedestal, com a água
  { const Bz = new THREE.Group(); Bz.position.set(5.6, 0, -3.8); g.add(Bz); poe3(Bz, M.torno([[0, 0], [.95, 0], [1.0, .1], [.6, .2], [.5, 1.0], [.9, 1.2], [1.55, 1.5], [1.7, 1.78], [1.55, 1.84], [1.4, 1.56], [0, 1.4]], 40), bronze);
    const ag = new THREE.CircleGeometry(1.42, 40); ag.rotateX(-Math.PI / 2); poe3(Bz, ag, mat('liso', '#5a9ed0', { roughness: .08, metalness: .25 }), 0, 1.62, 0, { sombra: false }); }
  // a mesa de ofertas (do sacerdote): tampo de madeira com pano, o rolo fechado e uma bacia pequena
  { const Mz = new THREE.Group(); Mz.position.set(-6.2, 0, -2.2); Mz.rotation.y = .12; g.add(Mz); poe3(Mz, bloco(2.4, .08, 1.0, .02), madC, 0, 1.0, 0); poe3(Mz, bloco(2.5, .35, 1.08, .03), mat('pano', '#e8dcc0'), 0, .66, 0);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) poe3(Mz, bloco(.1, 1.0, .1, .02), madE, sx * 1.1, 0, sz * .4);
    poe3(Mz, new THREE.CylinderGeometry(.055, .055, .5, 14), mat('pano', '#efe4c8'), -.5, 1.17, .1, { r: [0, 0, Math.PI / 2] }); for (const x of [-.74, -.26]) poe3(Mz, new THREE.CylinderGeometry(.07, .07, .04, 14), mat('madeira', '#6e4a2c'), x, 1.17, .1, { r: [0, 0, Math.PI / 2] });
    poe3(Mz, M.torno([[0, 0], [.14, 0], [.2, .08], [.22, .12], [.0, .1]], 20), bronze, .55, 1.04, -.05); }
  for (const [x, z, s, c] of [[8.6, 3.4, 1.2, '#b8683c'], [9.2, 4.0, .8, '#c88850'], [-9.0, 4.6, 1, '#a8583a']]) M.vaso(g, x, z, s, c);
  for (const [x, z, r] of [[-3.8, 6.8, .05], [4.6, 7.2, -.08]]) poe3(g, bloco(2.4, .5, .7, .04), pd, x, 0, z, { r: [0, r, 0] });
  M.colina(g, -70, -90, 60, 22, '#b8a07a', 2, 'estuque'); M.colina(g, 80, -85, 55, 20, '#b09a74', 3, 'estuque'); }

// — TERRAÇO de Simeão: o chão de laje no alto da ladeira, a casa de adobe com a porta, a parreira no caramanchão, o parapeito baixo e o vale com a cidade e o templo lá longe —
const terraco = M.lugar('terraco');
const hT = (x, z) => { const d = Math.max(0, -z - 3.4), q = -9 * (1 - Math.exp(-d / 8)), v = (M.fbm(x * .08 + 5, z * .08 + 9, 3) - .45) * (d > 0 ? 3 : 0), far = Math.max(0, -z - 70) * .3; return q + v + Math.min(far, 26) + Math.max(0, Math.abs(x) - 30) * .1 * (d > 0 ? 1 : 0); };
{ const g = terraco, pd = pedra('#cdb184', 2.6), pd2 = pedra('#b89c70', 2.6), laj = mat('lajes', '#b9a07a', { metros: 2.2 });
  M.terreno(220, 170, 150, 120, (x, z) => hT(x, z - 60) - .1, mat('estuque', '#a8884e', { metros: 3.6 }), g, 1).position.z = -60;
  poe3(g, bloco(24, .3, 11.4, .02), laj, 0, -.3, 2.3, { sombra: false });                                   // o terraço (face de cima em y = 0), de z = −3,4 a z = 8
  poe3(g, bloco(25, 4.8, 1.1, .05), pd2, 0, -4.8, -3.6);                                                   // o muro de arrimo para o vale
  for (let k = 0; k < 17; k++) { const x = -10 + k * 1.25; poe3(g, bloco(1.2 + rnd(k) * .08, .86 + rnd(k * 3) * .06, .5, .06), pd, x, 0, -3.1, { r: [0, (rnd(k * 5) - .5) * .06, 0] }); }
  poe3(g, bloco(22, .1, .62, .03), pd2, 0, .86, -3.1);                                                   // a capa do parapeito
  M.casa3(g, 8.2, 1.5, 7.4, 4.3, 7.6, { r: -Math.PI / 2, cor: '#c4a87c', i: 31, acesa: false, lados: false, cupula: false });
  poe3(g, bloco(1.5, .2, 1.5, .04), pd, 4.0, 0, 3.28);                                                       // a soleira diante da porta
  for (const [x, z, s, c] of [[5.0, -2.0, 1.2, '#b8683c'], [4.6, -2.5, .8, '#c88850'], [-9.2, 3.2, 1.0, '#a8583a'], [10.2, 6.2, 1.2, '#b8683c']]) M.vaso(g, x, z, s, c);
  poe3(g, bloco(2.0, .46, .6, .04), pd, -6.8, 0, -1.6); poe3(g, bloco(2.0, .46, .6, .04), pd, 1.6, 0, -2.6);     // bancos de pedra
  // o caramanchão: quatro esteios, vigas cruzadas e a parreira (folhas e cachos)
  { const C = new THREE.Group(); C.position.set(-7.4, 0, 3.0); g.add(C); for (const sx of [-1, 1]) for (const sz of [-1, 1]) poe3(C, new THREE.CylinderGeometry(.07, .085, 2.9, 10), madE, sx * 1.6, 0, sz * 1.3);
    for (const sz of [-1, 1]) poe3(C, bloco(3.5, .12, .12, .02), madM, 0, 2.86, sz * 1.3); for (let k = 0; k < 7; k++) poe3(C, bloco(.08, .08, 2.8, .015), madC, -1.5 + k * .5, 2.96, 0);
    for (let k = 0; k < 70; k++) poe3(C, new THREE.SphereGeometry(.16, 8, 6), mat('liso', ['#5a8a3a', '#6e9c44', '#4a7a34'][k % 3], { roughness: .7, flatShading: true }), (rnd(k) - .5) * 3.5, 3.0 + rnd(k * 3) * .16, (rnd(k * 5) - .5) * 2.8, { s: [1.2, .35, 1.2], sombra: k % 3 === 0 });
    for (let k = 0; k < 7; k++) poe3(C, new THREE.SphereGeometry(.07, 8, 6), mat('liso', '#6a3a7a', { roughness: .5 }), -1.1 + k * .36 + rnd(k) * .1, 2.7, (rnd(k * 7) - .5) * 1.6, { s: [1, 1.5, 1] }); }
  M.oliveira3(g, -11.5, -1.0, .95, 0, 3);
  // o vale e a cidade ao longe: a muralha e o templo de ouro numa serra rebaixada
  const yC = hT(0, -118) + .5; cidade(g, 12, -118, 1.25, yC, 8);
  for (const [x, z, r, h, i] of [[-80, -100, 60, 18, 1], [90, -110, 70, 20, 2]]) { M.colina(g, x, z, r, h, '#a89a72', i, 'estuque'); }
  for (let k = 0; k < 18; k++) { const x = (rnd(k * 3) - .5) * 60, z = -8 - rnd(k * 5) * 40; M.oliveira3(g, x, z, .7 + rnd(k) * .4, hT(x, z) - .1, k + 20); }
  arestaEm('terraco', 4.4, 2.78, 0, 2.1, .05, 'batente da porta'); arestaEm('terraco', 4.4, 3.78, 0, 2.1, .05, 'batente da porta');
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) arestaEm('terraco', -7.4 + sx * 1.6, 3 + sz * 1.3, 0, 2.9, .09, 'esteio do caramanchão'); }

// — ALCOVA de Ana: arcada de pedra dentro do templo, com duas janelas em arco para o céu, o tripé da lamparina, a esteira de oração, o banco, a bacia vazia e a cortina; dia e noite —
const alcova = M.lugar('alcova'), tetoA = new THREE.Group(); alcova.add(tetoA); S.resets.push(() => { tetoA.visible = true; });
{ const g = alcova, pd = pedra('#a48a62', 2.4), pdc = pedra('#977d58', 2.4), laj = mat('lajes', '#b09670', { metros: 2.0 });
  poe3(g, bloco(10, .3, 9, .02), laj, 0, -.3, 0, { sombra: false });
  poe3(g, parede(10, 4.8, .9, [{ x: -3.2, y: 1.0, w: 1.5, h: 2.6, arco: true }, { x: 3.2, y: 1.0, w: 1.5, h: 2.6, arco: true }], .05), pd, 0, 0, -3.6);      // o fundo, com duas janelas em arco
  for (const s of [-1, 1]) poe3(g, bloco(.9, 4.8, 9, .05), pdc, s * 5.0, 0, 0);
  poe3(g, bloco(.5, .12, 9, .02), pd, -4.4, 3.3, 0); poe3(g, bloco(.5, .12, 9, .02), pd, 4.4, 3.3, 0);
  for (let z = -3.2; z < 4.4; z += 1.6) poe3(tetoA, bloco(10, .3, .34, .04), madE, 0, 4.5, z); poe3(tetoA, bloco(10.4, .2, 9, .02), mat('madeira', '#5a3a22'), 0, 4.8, 0);
  // o tripé com a lamparina (o foco quente da alcova)
  { const T = new THREE.Group(); T.position.set(2.5, 0, -1.9); g.add(T); for (let k = 0; k < 3; k++) { const a = k * 2.094 + .4; poe3(T, new THREE.CylinderGeometry(.025, .035, 1.35, 8), bronze, Math.cos(a) * .17, .62, Math.sin(a) * .17, { r: [Math.sin(a) * .2, 0, -Math.cos(a) * .2] }); }
    poe3(T, M.torno([[0, 0], [.2, .02], [.28, .12], [.2, .2], [0, .17]], 24), bronze, 0, 1.28, 0); M.chama(T, 0, 1.55, 0, .5); }
  poe3(g, bloco(1.2, .03, .8, .01), mat('tapete', '#ffffff', { metros: 1.2 }), -.5, 0, .5);                   // a esteira de oração
  poe3(g, bloco(2.4, .46, .55, .04), pd, -4.1, 0, 1.6); poe3(g, bloco(.2, .32, .2, .03), madM, 3.5, 0, 2.4);
  poe3(g, M.torno([[0, 0], [.1, 0], [.18, .07], [.21, .11], [.19, .12], [.0, .08]], 22), mat('estuque', '#b8683c', { metros: .4 }), .85, 0, .65); M.vaso(g, 1.5, .5, .55, '#b8683c'); M.vaso(g, -4.3, -2.6, .9, '#c88850'); M.vaso(g, -3.4, -3.2, .6, '#a8583a');
  for (let k = 0; k < 5; k++) poe3(g, new THREE.CylinderGeometry(.055, .055, .46, 12), mat('pano', '#e8dcc0'), -4.45, 1.2 + (k % 3) * .16, 1.15 + k * .17 - (k % 3) * .1, { r: [Math.PI / 2, 0, 0.3 * k], sombra: false });
  poe3(g, bloco(.35, .06, 1.2, .02), madM, -4.4, 1.05, 1.5); M.cortina(g, 4.4, 0, 2.2, 1.9, 3.6, '#7a3a62', -Math.PI / 2, 5);
  luzEm('alcova', 2.5, 1.55, -1.9, 'lamparina', () => true); luzEm('alcova', -3.2, 2.1, -3.2, 'janela do fundo (esquerda)', () => LUZJ.vis); luzEm('alcova', 3.2, 2.1, -3.2, 'janela do fundo (direita)', () => LUZJ.vis);
  arestaEm('alcova', -3.95, -3.2, 1.0, 3.6, .05, 'quina da janela'); arestaEm('alcova', -2.45, -3.2, 1.0, 3.6, .05, 'quina da janela'); arestaEm('alcova', 2.45, -3.2, 1.0, 3.6, .05, 'quina da janela'); arestaEm('alcova', 3.95, -3.2, 1.0, 3.6, .05, 'quina da janela'); }
const LUZJ = { vis: false };   // as janelas estão claras (dia)
S.resets.push(() => { LUZJ.vis = false; });

// ═════════ A LUZ QUE DESCE (Deus/Espírito só como luz: um facho que vem de cima, de FORA do quadro, até quem recebe, com a poça nos pés) ═════════
// o eixo fica ATRÁS de quem recebe, na linha da câmera: na tela a luz cai sobre a pessoa, mas a face do cilindro nunca pinta o cartão (regra 194)
const pocaTx = (() => { const c = canvas(256, 256), g = c.getContext('2d'), R2 = g.createRadialGradient(128, 128, 6, 128, 128, 128); R2.addColorStop(0, 'rgba(255,232,170,.95)'); R2.addColorStop(.5, 'rgba(255,214,130,.5)'); R2.addColorStop(1, 'rgba(255,200,110,0)'); g.fillStyle = R2; g.fillRect(0, 0, 256, 256); return tex(c); })();
const FACHOS = {};
for (const [nome, g] of [['terraco', terraco], ['praca', praca], ['patio', patio]]) { const f = M.facho(g, .5, .78, 12, '#ffe8b8', 0), geo = new THREE.PlaneGeometry(1, 1); geo.rotateX(-Math.PI / 2);
  const p = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: pocaTx, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); g.add(p); FACHOS[nome] = { f, p }; }
let LUZDE = [];
S.resets.push(() => { LUZDE = []; for (const k in FACHOS) { FACHOS[k].f.visible = false; FACHOS[k].p.visible = false; } });
function luzSobre(lg, quem, o, op = .2) { if (o <= .01) return; const { f, p } = FACHOS[lg], c = cards[quem].m.position, dx = c.x - cam.position.x, dz = c.z - cam.position.z, Lh = Math.hypot(dx, dz) || 1, d = .9;
  f.visible = true; f.material.opacity = op * o; f.position.set(c.x + dx / Lh * d, c.y + 1.8, c.z + dz / Lh * d);   // o cilindro (12 m) vai de 4,2 m abaixo do chão a 7,8 m: o trecho que esmaece fica debaixo do chão, a luz chega inteira ao chão (regra 103)
  p.visible = true; p.material.opacity = .75 * o; p.position.set(c.x, c.y + .03, c.z); p.scale.set(1.7, 1, 1.2); LUZDE.push({ quem, f, p, d }); }

// ═════════ A LUZ DO MENINO (plano 17, "luz pra iluminar as nações"; regra 129: a luz mira o que é carregado, nunca a cabeça de quem carrega) ═════════
// a luz SAI do bebê: um brilho ATRÁS da manta e atrás do cartão de quem o segura (o cartão o cobre: nunca pinta a pessoa, regras 13/194), largo e baixo, que se abre para os
// dois lados na altura do bebê (para as nações); uma luz quente no lugar do bebê que ilumina o chão e o que está em volta; e a poça clara que se abre no chão até o povo.
// Nada acima da cabeça de quem o segura: o brilho acaba abaixo do queixo dela (regra LUZMENINO), e nenhum facho cai sobre essa pessoa.
const brilhoTx = (() => { const c = canvas(256, 256), g = c.getContext('2d'), R2 = g.createRadialGradient(128, 128, 0, 128, 128, 128); R2.addColorStop(0, 'rgba(255,246,220,1)'); R2.addColorStop(.35, 'rgba(255,234,180,.55)'); R2.addColorStop(.75, 'rgba(255,220,150,.12)'); R2.addColorStop(1, 'rgba(255,214,140,0)'); g.fillStyle = R2; g.fillRect(0, 0, 256, 256); return tex(c); })();
const LM = { g: new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: brilhoTx, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, toneMapped: false, fog: false })), on: null };
{ const geo = new THREE.PlaneGeometry(1, 1); geo.rotateX(-Math.PI / 2); LM.p = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: pocaTx, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); patio.add(LM.p); scene.add(LM.g); }
S.resets.push(() => { LM.g.visible = false; LM.p.visible = false; LM.on = null; });
const LM_RX = .75, LM_RY = .19, LM_ATRAS = .25;   // as meias-larguras do brilho (m: largo e baixo) e quanto ele fica atrás do plano do cartão de quem segura o bebê (o bebê fica 13 cm à FRENTE)
const QUEIXO_V = 400;                              // a linha do queixo no cartão (a mão "sob o queixo" da lib fica em v 472, abaixo da barba)
// C = o centro do bebê (mundo, no plano do cartão de quem o segura); o = força da luz (0–1); g = força do brilho atrás da manta; quem = quem o segura neste quadro. Chamar DEPOIS de G(quem) e de bebeEm.
function luzMenino(C, o, g, quem) { if (o <= .01) return; const dir = C.clone().sub(cam.position).normalize();
  LM.g.visible = g > .01; LM.g.material.opacity = .9 * g; LM.g.position.copy(C).addScaledVector(dir, LM_ATRAS); LM.g.quaternion.copy(cam.quaternion); LM.g.scale.set(2 * LM_RX, 2 * LM_RY, 1);
  LM.p.visible = true; LM.p.material.opacity = .5 * o; LM.p.position.set(C.x, .03, C.z + .1); const r = lerp(1.2, 5.2, o); LM.p.scale.set(r, 1, r * .8);
  M.acende(0, C.x, C.y + .15, C.z + .35, '#ffe2b0', 7 * o, 6); LM.on = { C: C.clone(), R: LM_RY, quem }; }
// ═════════ QUEM ESTÁ NO PÁTIO (regras 26/105/113/156/165, r1) ═════════
// cada um tem um lugar FIXO no pátio (lug): o grupo do plano 12 ao 29 (Ana a partir do 22), e o peregrino p1 a partir do 28 (chega para ouvir Ana).
// Quem não está no foco do plano e tem o lugar no quadro é desenhado lá; a escolha é feita pelo PLANO inteiro (as 7 amostras da câmera do plano, visiveisPlano da lib):
// só fica de fora quem ficaria fatiado pela borda ou meio escondido atrás de quem está no foco (regras 6 e 105). A regra própria POVO confere que ninguém some.
const POVO = { p1: [-1.1, -.1] };   // o peregrino que chega para ouvir Ana (28–29), ao lado de Maria (as cabeças a 84 cm: o vão do véu fica livre, regra 195)
const FIGS = Object.keys(POVO), figsAqui = () => planoN() >= 28 ? FIGS : [];
const lugarDe = k => POVO[k] || lug(k);
window.LUGARDE = lugarDe;   // (medição, para as conferências do scratch)
// poses de quem está no pátio sem estar no foco (as mesmas do plano anterior em que a pessoa aparece: regra 81)
const NO_PATIO = { maria: { e: 'alegre', segura: true, ...COLO }, jose: { e: 'serenoN', ...CESTO }, simeao: { e: 'alegre', ...SOLTO_O }, ana: { e: 'alegre', lean: 2, ...SOLTO_O } };
let PRESENTES = [];   // quem do grupo está no pátio neste plano (fora do foco)
function noPatio(t, { poses = {}, quem = {}, extra = [] } = {}) {
  const F0 = figsAqui(), pos = (k, tt) => quem[k] ? quem[k](tt) : lugarDe(k), ks = [...new Set([...F0, ...extra, ...S.foco])], vis = visiveisPlano(pos, ks);
  PRESENTES = extra.slice(); const xc = S.foco.reduce((s, k) => s + pos(k, t)[0], 0) / Math.max(1, S.foco.length);
  const Rr = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), dentro = (x, z) => [.6, 1.34].some(y => [-1, 1].some(sd => { const q = proj(x + Rr.x * .5 * sd, y, z + Rr.z * .5 * sd); return q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1; }));
  for (const k of [...F0, ...extra]) { if (!vis.has(k)) continue; const [x, z] = lugarDe(k); if (!dentro(x, z)) continue;   // inteiro fora do quadro neste quadro: não desenha (não muda a imagem)
    G(k, x, z, { e: 'alegre', look: Math.sign(xc - x) * .45, ...(NO_PATIO[k] || SOLTO_O), ...(poses[k] || {}) });
    if (k === 'jose') cestoNasMaos('jose'); if (k === 'maria' && POSE_X.maria.segura) bebeCom('maria'); }
  return vis; }

// ═════════ PLANOS ═════════
const E = (t, T0, A, Bx) => troca(t, T0, A, Bx);
const _planos = TL.planos([
  // 01 · "quarenta dias depois do nascimento, Maria e José": na estrada ao amanhecer, os dois caminham para a cidade (Maria com o bebê no colo, José com o cesto)
  { ate: 'levam', cena: '01 estrada', foco: ['maria', 'jose'], alt: .27, fn: (t, { a, b }) => { vai('estrada', ALVORADA, [0, 0, 0]);
    camL(t, a, b, [-2.6, 2.0, 7.3], [-.8, 2.0, 7.3], [-2.0, 1.0, 0], [-.2, 1.0, 0], 44); const k = (t - a) / (b - a), xm = lerp(-1.5, .3, k);
    G('maria', xm, 0, { e: 'ternura', ...passo(t, 6.6), ...COLO }); bebeCom('maria');
    G('jose', xm - .95, 0, { e: 'serenoN', look: .3, ...passo(t, 6.6, 1.4), ...CESTO }); cestoNasMaos('jose');
    S.dirKey = 'segue'; S.dir.segue = 1; } },
  // 02 · "levam o menino Jesus pro templo": na praça, diante da escadaria e do pórtico de ouro, o casal caminha com o bebê à vista (mais perto e mais baixo que o 01, e José continua ATRÁS de Maria: regras 130/192)
  { ate: 'jerusalem', cena: '02 levam ao templo', foco: ['maria', 'jose'], alt: .26, fn: (t, { a, b }) => { vai('praca', MANHA, [0, 0, 0]);
    const k = (t - a) / (b - a), cx = lerp(-.9, -.1, k), xm = cx + lerp(.3, .75, k);
    camL(t, a, b, [-.9, 1.25, 6.3], [-.1, 1.25, 6.3], [-.9, 1.7, .7], [-.1, 1.7, .7], 46);
    G('maria', xm, .8, { e: 'ternura', ...passo(t, 6.6), ...COLO }); bebeCom('maria');
    G('jose', xm - .8, .6, { e: 'serenoN', look: .3, ...passo(t, 6.6, 1.4), ...CESTO }); cestoNasMaos('jose');
    S.dirKey = 'segue'; S.dir.segue = 1; } },
  // 03 · "em Jerusalém, pra apresentar ele ao Senhor": no pátio do templo, Maria ergue o bebê com as duas mãos, o rosto levantado
  { ate: 'como', cena: '03 apresentar', foco: ['maria'], alt: .45, fn: (t, { a, b }) => { vai('patio', PATIO, [0, 0, 0]);
    cm(t, a - .3, b, [2.6, 1.4, 5.0], [2.2, 1.42, 4.6], [.1, 1.4, .6], [.1, 1.4, .6], 40); const T0 = P('apresentar') - .55, k = ease(t, P('apresentar') - .3, P('apresentar') + .45);
    G('maria', .2, .6, { ...E(t, T0, 'ternura', 'serenoN'), ergue: .7 * k, cima: .5 * k, look: -.1, segura: true, ...duas(lerp(548, 500, k)) }); bebeEm(entre('maria').add(V3(0, .035 + .1 * k, 0)), -.1 - .12 * k); S.obj = ['bebê', [bebeA.m]]; S.objMin = .1; noPatio(t, { quem: { maria: () => [.2, .6] } }); } },
  // 04 · "como a lei mandava": o sacerdote, na mesa de ofertas, estende a palma (o rolo fechado ao lado)
  { ate: ['levam', 2], cena: '04 a lei', foco: ['sac'], alt: .3, fn: (t, { a, b }) => { vai('patio', PATIO, [-6, 0, -2]);
    cm(t, a - .2, b, [-2.4, 1.5, 2.8], [-3.0, 1.5, 2.2], [-6.1, 1.45, -2.8], [-6.1, 1.45, -2.8], 42);
    G('sac', -6.1, -3.2, { e: 'serenoN', look: -.2, semContato: true, ...gesto(TU_D, ease(t, P('lei') - .45, P('lei') + .15)) }); noPatio(t, { quem: { sac: () => [-6.1, -3.2] } }); } },
  // 05 · "e levam também a oferta dos pobres": José carrega o cesto de vime; Maria vem ao lado com o bebê
  { ate: 'um', cena: '05 levam a oferta', foco: ['jose', 'maria'], alt: .27, fn: (t, { a, b }) => { vai('patio', PATIO, [0, 0, 2]);
    camL(t, a, b, [-.3, 1.5, 8.0], [.3, 1.5, 8.0], [-.3, 1.45, 1.7], [.3, 1.45, 1.7], 48); const k = (t - a) / (b - a), xj = lerp(-.1, 1.1, k);
    G('jose', xj, 1.7, { e: 'serenoN', look: .4, ...passo(t, 6.4, 1.4), ...CESTO }); cestoNasMaos('jose');
    G('maria', xj - .85, 2.1, { e: 'ternura', ...passo(t, 6.4), ...COLO }); bebeCom('maria'); S.dirKey = 'segue'; S.dir.segue = 1;
    noPatio(t, { quem: { jose: tt => [lerp(-.1, 1.1, (tt - a) / (b - a)), 1.7], maria: tt => [lerp(-.1, 1.1, (tt - a) / (b - a)) - .85, 2.1] } }); } },
  // 06 · "um par de rolinhas": o cesto com as duas rolinhas, perto, nas mãos de José
  { ate: 'la', cena: '06 par de rolinhas', foco: ['jose'], alt: .45, fn: (t, { a, b }) => { vai('patio', PATIO, [0, 0, 2]);
    cm(t, a, b, [1.6, 1.4, 6.2], [1.1, 1.35, 5.6], [.15, 1.22, 1.6], [.15, 1.2, 1.6], 40);
    G('jose', .2, 1.7, { e: 'serenoN', look: 0, queixo: .3, ...CESTO }); cestoNasMaos('jose'); S.obj = ['rolinhas', [cesto]]; S.objMin = .1; noPatio(t, { quem: { jose: () => [.2, 1.7] } }); } },
  // 07 · "lá em Jerusalém mora um homem chamado Simeão": no terraço de casa, Simeão sai da casa pela porta e anda para o parapeito, com o vale e a cidade ao longe
  { ate: 'simeao', cena: '07 mora simeao', foco: ['simeao'], alt: .3, fn: (t, { a, b }) => { vai('terraco', TERRACO, [2.4, 0, 2.5]);
    camL(t, a, b, [-1.0, 2.5, 8.6], [-.5, 2.5, 8.4], [2.6, 1.5, 3.0], [2.2, 1.5, 3.0], 44); const k = (t - a) / (b - a);
    G('simeao', lerp(3.1, 1.9, k), 3.3, { e: 'serenoN', look: -.3, ...passo(t, 5.6), ...SOLTO_O }); } },
  // 08 · "Simeão, justo e cheio de fé": mais perto, de mãos postas, diante do vale
  { ate: ['e', 4], cena: '08 justo e de fe', foco: ['simeao'], alt: .42, fn: (t, { a, b }) => { vai('terraco', TERRACO, [0, 0, 0]);
    cm(t, a, b, [-1.4, 2.3, 4.6], [-.8, 2.3, 4.2], [.6, 1.3, 0], [.6, 1.3, 0], 40);
    G('simeao', .6, .5, { e: 'serenoN', look: .2, queixo: .2, ...ORA_S }); } },
  // 09 · "e o Espírito Santo tinha prometido": a luz desce do alto, de fora do quadro, e toca Simeão (a poça nos pés); ele abre as mãos para receber
  { ate: ['que', 1], cena: '09 espirito prometeu', foco: ['simeao'], alt: .3, fn: (t, { a, b }) => { vai('terraco', TERRACO, [.8, 0, .4]);
    cm(t, a, b, [3.0, 2.3, 6.3], [2.4, 2.3, 5.9], [.5, 1.35, .3], [.5, 1.35, .3], 44); const k = ease(t, a + .1, a + .9);
    G('simeao', .6, .3, { ...E(t, 18.0, 'serenoN', 'alegre'), look: -.1, ergue: .55 * k, ...deOra(ORA_S, RECEBE, t, P('prometido') - .45, .55) }); luzSobre('terraco', 'simeao', k, .15); } },
  // 10 · "que ele não ia morrer antes de ver o Cristo": Simeão vira o rosto para a cidade e o templo que brilham lá longe e fica olhando, de mãos abertas
  { ate: 'nesse', cena: '10 ver o cristo', foco: ['simeao'], alt: .36, fn: (t, { a, b }) => { vai('terraco', TERRACO, [0, 0, -2]);
    camAt([-.3, 1.7, 4.2], [-.65, 1.8, -1.0], 42); const k = ease(t, a + .1, P('ver') + .1);
    G('simeao', -1.1, -.4, { e: 'alegre', look: .8 * k, cabeca: 9 * k, ...RECEBE }); } },
  // 11 · "nesse dia, o Espírito leva ele pro templo": na praça, Simeão atravessa a pé, com a luz que o acompanha; ao fundo a escadaria e o pórtico
  { ate: ['e', 5], cena: '11 o espirito leva', foco: ['simeao'], alt: .3, fn: (t, { a, b }) => { vai('praca', MANHA, [0, 0, 2]);
    camAt([-.05, 1.35, 8.6], [-.05, 1.95, -2], 44); const k = (t - a) / (b - a), x = lerp(-.95, .85, k);
    G('simeao', x, 2.2, { e: 'alegre', look: .6, ...passo(t, 6), ...desceConcha2(t, a, .7) }); luzSobre('praca', 'simeao', ease(t, a, a + .5), .14); S.partida = { simeao: proj(x, 1, 2.2)[0] }; S.dirKey = 'segue'; S.dir.segue = 1; } },
  // 12 · "e quando ele vê o casal entrando com o bebê": no pátio, o casal chega pela esquerda; Simeão os vê, vai até eles e abre os braços em concha; Maria leva o bebê um pouco para o lado dele
  { ate: 'pega', cena: '12 ve o casal', foco: ['simeao', 'maria', 'jose'], alt: .26, fn: (t, { a, b }) => { vai('patio', PATIO, [0, 0, 0]);
    camL(t, a, b, [-.95, 1.45, 7.4], [-.62, 1.45, 7.4], [-.75, 1.5, 0], [-.42, 1.5, 0], 46); const ke = tt => clamp((tt - a) / 1.15), xmF = tt => lerp(-1.0, XM, ke(tt)), xm = xmF(t), kv = ease(t, P('ve') - .2, P('ve') + .5);
    const kj = tt => clamp((tt - a) / .6), xjF = tt => lerp(-2.05, lug('jose')[0], kj(tt));   // José vem atrás e para no lugar dele (0,58 m/s)
    const ks = tt => clamp((tt - 26.2) / .33), xsF = tt => lerp(.51, XS, ks(tt)), xs = xsF(t), inc = INCL * ease(t, 26.05, 26.4);   // Simeão vai até o casal (0,57 m/s) e os dois se inclinam para longe um do outro
    const kx = ease(t, P('bebe') - .1, P('pega') - .1), C = V3(xm + (.1 - DXI) * kx, lerp(.939, YP, kx), 0), hs = lerp(.136, HS, kx);   // o bebê vai para o lado de Simeão: a mão esquerda de Maria (inclinada) fica do lado dela (u ≈ 290)
    G('jose', xjF(t), lug('jose')[1], { e: 'serenoN', look: .4, ...(kj(t) < 1 ? passo(t, 6.6, 1.4) : {}), ...CESTO }); cestoNasMaos('jose');
    G('maria', xm, 0, { e: 'alegre', look: .5, lean: -inc, ...(ke(t) < 1 ? passo(t, 6.6) : {}), segura: true, ...duasUV(uvAqui('maria', xm, 0, V3(C.x - hs, C.y - .035, 0), -inc), uvAqui('maria', xm, 0, V3(C.x + hs, C.y - .035, 0), -inc)) }); bebeCom('maria');
    G('simeao', xs, .05, { e: kv < .02 ? 'serenoN' : 'maravilha', look: lerp(.3, -.9, kv), cabeca: -9 * kv, lean: inc, ...(ks(t) > 0 && ks(t) < 1 ? passo(t, 6) : {}), segura: true, ...sobeConcha(t, P('bebe') - .5, .7) });
    S.dar = { nome: 'bebê', obj: bebeA.m, destino: aCam(V3(XS, .975, .05), .13), palavra: P('colo'), desde: a + 1.4, de: 'maria', dono: 'maria', recebe: 'simeao', alt: () => altObj([bebeA.m]) };
    noPatio(t, { quem: { maria: tt => [xmF(tt), 0], jose: tt => [xjF(tt), lug('jose')[1]], simeao: tt => [xsF(tt), .05] } }); } },
  // 13 · "ele pega o menino no colo": a mão esquerda de Simeão entra por baixo do bebê, Maria solta a esquerda (vai ao peito) e leva o filho com a direita até ele; a direita de Simeão pega a outra ponta.
  //      Cada mão fica do SEU lado da linha do meio do próprio corpo em todo quadro (regras 77/85, sem isenção); o bebê nunca fica em uma mão só (regra ENTREGA); os dois inclinados 4° para longe um do outro
  { ate: ['e', 6], cena: '13 pega o menino', foco: ['simeao', 'maria'], alt: .5, fn: (t, { a, b }) => { vai('patio', PATIO, [0, 0, 0]);
    cm(t, a, b, [.05, 1.25, 4.6], [-.05, 1.25, 4.6], [0, 1.1, 0], [0, 1.09, 0], 40);
    const Y = YP, C0 = XM + .1 - DXI, ts0 = P('menino', 2) - .2, ts1 = P('colo') - .05, s = ease(t, ts0, ts1), C = V3(C0, Y, 0).lerp(V3(XS, Y, .05), s), y = C.y - .035;
    const tF = ts0 + .63 * (ts1 - ts0), kS = ease(t, a, a + .25), kM = ease(t, a + .15, a + .33), kR = ease(s, .84, 1), kF = ease(t, tF, tF + .3);   // tF: o bebê a ~70% do caminho, já na mão esquerda de Simeão
    const gl = V3(C.x - HS, y, C.z), gr = V3(C.x + HS, y, C.z), sc = V3(C.x + lerp(.02, -HS, s), y, C.z), mg = V3(C.x + lerp(HS, -.03, ease(s, .2, .72)), y, C.z);   // mg: a direita de Maria escorrega para baixo do meio do bebê (fica ao alcance)
    const mL = mixUV(uvAqui('maria', XM, 0, gl, -INCL), PEITO_UV, kM), mR = mixUV(uvAqui('maria', XM, 0, mg, -INCL), MARIA_R, kF);
    G('maria', XM, 0, { e: 'alegre', look: .6, lean: -INCL, segura: kF < .5, ...duasUV(mL, mR), ...(kF > .6 ? { concha: 'd' } : {}) });
    const sL = mixUV(REC_L, uvAqui('simeao', XS, .05, sc, INCL), kS), sR = mixUV(REC_R, uvAqui('simeao', XS, .05, gr, INCL), kR);
    G('simeao', XS, .05, { e: 'alegre', look: -.4, queixo: .35 * s, lean: INCL, segura: true, concha: kS < .5, ...duasUV(sL, sR) }); bebeEm(C.clone().add(V3(0, .035, 0)), -.12);
    S.dar = { nome: 'bebê', obj: bebeA.m, destino: aCam(V3(XS, Y + .035, .05), .13), palavra: P('colo'), desde: a, de: 'maria', dono: s < .5 ? 'maria' : 'simeao', recebe: 'simeao', alt: () => altObj([bebeA.m]) };
    noPatio(t, { extra: ['jose'] }); } },
  // 14 · "e solta, emocionado:": Simeão, com o bebê no colo, ergue o rosto e começa a falar (Maria deu meio passo para trás, fora do quadro)
  { ate: 'agora', cena: '14 solta emocionado', foco: ['simeao'], alt: .5, fn: (t, { a, b }) => { vai('patio', PATIO, [.36, 0, 0]);
    cm(t, a, b, [2.555, 1.5, 3.9], [2.535, 1.5, 3.88], [.705, 1.5, 0], [.705, 1.5, 0], 38); const k = ease(t, a, a + .5);
    G('simeao', ...lug('simeao'), { e: fala(t, P('solta') + .05, b - .1, 'falaAlegre', 'alegre'), look: -.3, queixo: lerp(.35, 0, k), ergue: .6 * k, ...COLO }); S.falam.push('simeao'); bebeCom('simeao');
    noPatio(t, { extra: ['maria', 'jose'], poses: { maria: { ...MARIA_DEU, segura: false, look: .5 } } }); } },
  // 15 · "agora, Senhor, já pode deixar teu servo ir em paz": Simeão em paz, o bebê nos braços; Maria escuta ao lado dele
  { ate: 'porque', cena: '15 em paz', foco: ['simeao'], alt: .33, fn: (t, { a, b }) => { vai('patio', PATIO, [0, 0, 0]);
    cm(t, a, b, [-2.6, 1.5, 5.6], [-2.35, 1.5, 5.35], [-.05, 1.6, 0], [-.1, 1.6, 0], 44);
    G('simeao', ...lug('simeao'), { e: fala(t, a, b - .2, 'falaAlegre', 'alegre'), look: -.1, queixo: .25 * ease(t, P('paz') - .8, P('paz')), ...COLO }); S.falam.push('simeao'); bebeCom('simeao');
    noPatio(t, { extra: ['maria', 'jose'], poses: { maria: { ...MARIA_DEU, segura: false, look: .5 } } }); } },
  // 16 · "porque os meus olhos viram a tua salvação": perto, Simeão olha para o bebê que ele segura
  { ate: 'luz', cena: '16 olhos viram', foco: ['simeao'], alt: .5, fn: (t, { a, b }) => { vai('patio', PATIO, [0, 0, 0]);
    cm(t, a, b, [2.045, 1.4, 3.6], [2.025, 1.4, 3.58], [.545, 1.3, 0], [.545, 1.3, 0], 36);
    G('simeao', ...lug('simeao'), { e: fala(t, a, b - .3, 'falaAlegre', 'alegre'), look: -.2, queixo: .55, ...COLO }); S.falam.push('simeao'); bebeCom('simeao'); S.obj = ['bebê', [bebeA.m]]; S.objMin = .12;
    noPatio(t, { extra: ['maria', 'jose'], poses: { maria: { ...MARIA_DEU, segura: false, look: .5 } } }); } },
  // 17 · "luz pra iluminar as nações": a luz SAI do bebê (brilho largo e baixo atrás da manta e atrás do cartão, a luz quente no lugar dele e a poça clara que se abre pelo chão do pátio);
  //      Maria volta para perto de Simeão e, no fim, ele devolve o menino a ela: a esquerda dele (do lado dela) leva o bebê, a direita de Maria entra por baixo, cada mão do seu lado (regras 77/85, sem isenção)
  { ate: ['maria', 2], cena: '17 luz para as nacoes', foco: ['simeao', 'maria'], alt: .27, fn: (t, { a, b }) => { vai('patio', { ...PATIO, hi: 1.0 }, [0, 0, 0]);
    camL(t, a, b, [.05, 1.5, 7.2], [-.2, 1.5, 6.9], [-.05, 1.55, 0], [-.1, 1.55, 0], 46);
    const kl = ease(t, a, P('iluminar') + .3), t0 = P('nacoes') - .35, t1 = P('nacoes') + .55, [xs, zs] = lug('simeao'), za = 0;
    const kw = tt => clamp((tt - a - .1) / .9), xaF = tt => lerp(LUG1b.maria[0], XM, kw(tt)), xa = xaF(t), inc = INCL * ease(t, a + .55, a + 1.0);   // Maria volta para perto de Simeão (0,61 m/s) e os dois se inclinam
    const Y = lerp(.939, YP, ease(t, t0 - .9, t0 - .3)), s = ease(t, t0 + .25, t1 - .05), C = V3(xs - .07 * ease(t, t0 - .9, t0 - .3), Y, zs).lerp(V3(XM, Y, za), s), y = C.y - .035, hs0 = lerp(.136, HS, ease(t, t0 - .3, t0));
    const tF = t0 + .25 + .63 * (t1 - .3 - t0), kM = ease(t, t0, t0 + .25), kS = ease(t, t0 + .15, t0 + .33), kR = ease(s, .84, 1), kF = ease(t, tF, tF + .3);   // tF: o bebê a ~70% do caminho, já na mão direita de Maria
    const gl = V3(C.x - hs0, y, C.z), gr = V3(C.x + hs0, y, C.z), mc = V3(C.x + lerp(-.02, HS, s), y, C.z), sg = V3(C.x + lerp(-hs0, .03, ease(s, .2, .72)), y, C.z);
    // Simeão: a esquerda (do lado de Maria) leva o bebê até ela, escorregando para baixo do meio dele; a direita solta e vai ao peito, abaixo da barba
    const sL = mixUV(uvAqui('simeao', xs, zs, sg, inc), LIVRE_L, kF), sR = mixUV(uvAqui('simeao', xs, zs, gr, inc), PEITO_SR, kS);
    G('simeao', xs, zs, { e: fala(t, a, b - .3, 'falaAlegre', 'alegre'), look: -.1, ergue: .6 * kl, lean: inc, segura: kF < .5, ...duasUV(sL, sR), ...(kF > .6 ? { concha: 'e' } : {}) });
    // Maria (que vem do 16 com a mão no peito): abre as mãos em concha enquanto se aproxima (o destino já formado, regra 97); a direita (do lado dele) entra por baixo do bebê; a esquerda pega a outra ponta no fim
    const kq = ease(t, t0 - .9, t0 - .4), mL = mixUV(mixUV(PEITO_UV, REC_L, kq), uvAqui('maria', xa, za, gl, -inc), kR), mR = mixUV(mixUV(MARIA_R, REC_R, kq), uvAqui('maria', xa, za, mc, -inc), kM);
    G('maria', xa, za, { e: 'alegre', look: .6, lean: -inc, ...(kw(t) > 0 && kw(t) < 1 ? passo(t, 6.4) : {}), segura: kM > .5, ...duasUV(mL, mR), concha: kM < .5 ? (kq > .5 ? true : 'd') : undefined });
    const Cb = C.clone().add(V3(0, .035, 0)); bebeEm(Cb, -.12); luzMenino(Cb, kl, kl * (1 - ease(t, t0 - .25, t0 + .1)), s < .5 ? 'simeao' : 'maria');
    if (t >= t0 - .9) S.dar = { nome: 'bebê', obj: bebeA.m, destino: aCam(V3(XM, Y + .035, za), .13), palavra: t1, desde: t0, de: 'simeao', dono: s < .5 ? 'simeao' : 'maria', recebe: 'maria', alt: () => altObj([bebeA.m]) };
    noPatio(t, { extra: ['jose'], quem: { maria: tt => [xaF(tt), za] }, poses: { jose: { e: 'alegre', look: .5, ...CESTO } } }); } },
  // 18 · "Maria e José ficam admirados com o que escutam": os dois, lado a lado, admirados, olhando para Simeão; Maria com o bebê, José com o cesto
  { ate: 'ai', cena: '18 admirados', foco: ['maria', 'jose'], alt: .36, fn: (t, { a, b }) => { vai('patio', PATIO, [-.6, 0, 0]); const T0 = P('admirados') - .5;
    cm(t, a, b, [-3.3, 1.35, 4.75], [-3.27, 1.37, 4.72], [-.95, 1.4, -.1], [-.95, 1.4, -.1], 40);
    G('maria', ...lug('maria'), { ...E(t, T0, 'alegre', 'maravilha'), look: .45, segura: true, ...COLO }); bebeCom('maria'); G('jose', ...lug('jose'), { ...E(t, T0, 'alegre', 'maravilha'), look: .5, ...CESTO }); cestoNasMaos('jose');
    noPatio(t, { extra: ['simeao'], poses: { simeao: { e: 'alegre', look: -.4, ...DEP_S } } }); } },
  // 19 · "aí ele abençoa os dois": Simeão estende a palma sobre Maria e José, que inclinam a cabeça
  { ate: 'fala', cena: '19 abencoa os dois', foco: ['simeao', 'maria', 'jose'], alt: .26, fn: (t, { a, b }) => { vai('patio', PATIO, [0, 0, 0]);
    cm(t, a, b, [.2, 1.5, 7.35], [-.05, 1.5, 7.2], [-.27, 1.5, 0], [-.27, 1.5, 0], 46); const k = ease(t, P('abencoa') - .3, P('abencoa') + .45), T0 = 44.05, bow = ease(t, P('abencoa') + .1, P('abencoa') + .6);
    G('simeao', ...lug('simeao'), { ...E(t, T0, 'alegre', 'calmo'), look: -.5, cabeca: -7 * k, ...reta(DEP_S, BEN_E, k), concha: 'e' }); G('maria', ...lug('maria'), { ...E(t, T0, 'alegre', 'serenoN'), look: .4, queixo: .45 * bow, segura: true, ...COLO }); bebeCom('maria');
    G('jose', ...lug('jose'), { e: 'alegre', look: .4, queixo: .45 * bow, ...CESTO }); cestoNasMaos('jose'); noPatio(t); } },
  // 20 · "e fala pra Maria: esse menino vai ser um sinal de contradição": Simeão, sério e calmo, fala com Maria, que escuta com o bebê no colo (mais perto e do outro lado que o 19)
  { ate: ['e', 9], cena: '20 sinal de contradicao', foco: ['simeao', 'maria'], alt: .29, fn: (t, { a, b }) => { vai('patio', PATIO, [0, 0, 0]);
    cm(t, a, b, [-1.8, 1.45, 7.0], [-1.7, 1.45, 6.9], [.66, 1.5, 0], [.66, 1.5, 0], 42);
    G('simeao', ...lug('simeao'), { e: fala(t, P('fala'), b - .1, 'falaCalmo', 'calmo'), look: -.5, ...BEN_E }); S.falam.push('simeao');
    G('maria', ...lug('maria'), { e: 'serenoN', look: .5, segura: true, ...COLO }); bebeCom('maria'); noPatio(t, { extra: ['jose'], poses: { jose: { e: 'serenoN', look: .5, ...CESTO } } }); } },
  // 21 · "e uma espada vai atravessar a tua alma": Maria, serena, ouve de olhos firmes com o filho nos braços; Simeão fala devagar e estende a mão até ela (sem lâmina, sem dor: só o gesto)
  { ate: ['e', 10], cena: '21 uma espada', foco: ['maria', 'simeao'], alt: .38, fn: (t, { a, b }) => { vai('patio', { ...PATIO, hi: 1.05 }, [0, 0, 0]); S.serio = true;
    cm(t, a, b, [-.87, 1.4, 5.75], [-.83, 1.4, 5.7], [.25, 1.4, 0], [.25, 1.4, 0], 40);
    sombraEm(lerp(-3.8, 3.8, clamp((t - P('espada') + .1) / 2.3)));
    G('maria', ...lug('maria'), { e: 'serenoN', look: .6, segura: true, ...COLO }); bebeCom('maria');
    G('simeao', ...lug('simeao'), { e: fala(t, a, b - .4, 'falaCalmo', 'calmo'), look: -.5, ...benKE(ease(t, P('atravessar') - .2, P('atravessar') + .6)) }); S.falam.push('simeao');
    noPatio(t, { extra: ['jose'], poses: { jose: { e: 'serenoN', look: .5, ...CESTO } } }); } },
  // 22 · "e chega também a Ana": Ana atravessa o pátio, da direita para a esquerda, e para (o grupo fica à esquerda, inteiro fora do quadro)
  { ate: ['uma', 2], cena: '22 chega ana', foco: ['ana'], alt: .27, fn: (t, { a, b }) => { vai('patio', PATIO, [1.5, 0, 0]);
    camAt([3.15, 1.5, 7.2], [3.15, 1.4, 0], 44); const xa = tt => lerp(4.1, lug('ana')[0], clamp((tt - a) / (b - a))), x = xa(t);
    G('ana', x, 0, { e: 'serenoN', look: -.4, lean: 2, ...passo(t, 5.4), ...SOLTO_O }); S.partida = { ana: proj(x, 1, 0)[0] }; S.dirKey = 'segue'; S.dir.segue = -1;
    noPatio(t, { extra: ['simeao', 'maria', 'jose'], quem: { ana: tt => [xa(tt), 0] } }); } },
  // 23 · "uma profetisa bem idosa, viúva há muitos anos": na alcova, Ana de perto, com a idade no rosto e o véu escuro
  { ate: ['que', 3], cena: '23 profetisa idosa', foco: ['ana'], alt: .55, fn: (t, { a, b }) => { vai('alcova', ALC_D, [0, 0, -1]); LUZJ.vis = true; luzAlcova(t, 0);
    cm(t, a, b, [.9, 1.45, 2.3], [.5, 1.45, 2.8], [0, 1.45, -1.2], [0, 1.45, -1.2], 38);
    G('ana', 0, -1.2, { e: 'serenoN', look: .15, queixo: .25, lean: 2, ...ORA_A }); } },
  // 24 · "que não saía do templo": a alcova inteira, a casa dela dentro do templo; Ana de pé junto do tripé, olhando em volta
  { ate: 'servindo', cena: '24 nao saia do templo', foco: ['ana'], alt: .34, fn: (t, { a, b }) => { vai('alcova', ALC_D, [0, 0, 0]); LUZJ.vis = true; luzAlcova(t, 0);
    cm(t, a, b, [-2.4, 1.55, 5.0], [-1.8, 1.55, 4.6], [.2, 1.45, -.8], [.2, 1.45, -.8], 42);
    G('ana', .2, -.8, { e: 'serenoN', look: -.4 * Math.sin((t - a) * 2), lean: 2, ...ORA_A }); } },
  // 25 · "servindo a Deus com jejum e oração": Ana reza de mãos postas e olhos fechados, com a bacia vazia aos pés (o jejum)
  { ate: ['dia', 2], cena: '25 jejum e oracao', foco: ['ana'], alt: .4, fn: (t, { a, b }) => { vai('alcova', ALC_D, [0, 0, 0]); LUZJ.vis = true; luzAlcova(t, 0);
    cm(t, a, b, [-.7, 1.4, 3.9], [-.3, 1.42, 3.5], [0, 1.4, .3], [0, 1.4, .3], 40); const ee = E(t, 57.95, 'serenoN', 'reverente'); S.ora = t > 57.95;
    G('ana', 0, .3, { ...ee, look: 0, lean: 2, queixo: .3, ...ORA_A }); } },
  // 26 · "dia e noite": a luz da janela passa do dia à noite, com a lamparina acesa; Ana continua rezando
  { ate: 'ela', cena: '26 dia e noite', foco: ['ana'], alt: .4, fn: (t, { a, b }) => { const k = ease(t, a, b - .1); vai('alcova', mixClima(ALC_D, ALC_N, k), [0, 0, 0]); LUZJ.vis = k < .5; S.ora = true;
    cm(t, a, b, [1.7, 1.4, 3.7], [1.3, 1.42, 3.4], [0, 1.4, .3], [0, 1.4, .3], 40); luzAlcova(t, k);
    G('ana', 0, .3, { e: 'reverente', look: 0, lean: 2, queixo: .3, ...ORA_A }); } },
  // 27 · "ela começa a louvar a Deus": no pátio, de manhã, Ana sai da oração, abre os braços de palmas para cima e louva, o rosto erguido
  { ate: ['e', 13], cena: '27 louva a deus', foco: ['ana'], alt: .4, fn: (t, { a, b }) => { vai('patio', PATIO, [1.4, 0, 0]); const ee = E(t, 60.56, 'reverente', 'alegre');
    cm(t, a, b, [4.6, 1.45, 4.9], [4.2, 1.5, 4.55], [2.75, 1.4, 0], [2.75, 1.4, 0], 40); const k = ease(t, a + .35, a + 1.1); S.ora = t < 60.56;
    G('ana', ...lug('ana'), { e: t < 60.56 ? ee.e : fala(t, P('louvar') - .05, b - .1, 'falaAlegre', 'alegre'), blink: ee.blink, look: -.1, ergue: .7 * k, lean: 2, ...deOra(ORA_A, LOUVA, t, a + .35, .6) }); S.falam.push('ana');
    noPatio(t, { extra: ['simeao', 'maria', 'jose'] }); } },
  // 28 · "e a falar do menino pra todo mundo": Ana, ao lado de Maria e do menino, fala de mãos abertas a quem chega; um peregrino escuta
  { ate: ['que', 4], cena: '28 fala do menino', foco: ['ana'], alt: .3, fn: (t, { a, b }) => { vai('patio', PATIO, [1, 0, 0]);
    cm(t, a, b, [.35, 1.5, 6.05], [.3, 1.5, 5.95], [-.2, 1.45, 0], [-.2, 1.45, 0], 46);
    G('ana', ...lug('ana'), { e: fala(t, a, b - .2, 'falaAlegre', 'alegre'), look: -.3, lean: 2, ...reta(LOUVA, ANA_P, ease(t, P('falar') - .25, P('falar') + .35)) }); S.falam.push('ana');
    noPatio(t, { extra: ['simeao', 'maria', 'jose'], poses: { p1: { e: 'maravilha', ...MAOS_P1 } } }); } },
  // 29 · "que esperava a libertação de Jerusalém": final, mais aberto: Ana, Maria com o menino e o peregrino que veio ouvir, na luz da manhã do pátio
  { cena: '29 libertacao', foco: ['ana', 'maria'], alt: .26, fn: (t, { a, b }) => { vai('patio', PATIO, [0, 0, 0]);
    cm(t, a, b, [-.26, 1.6, 7.35], [-.26, 1.64, 7.2], [-.26, 1.62, 0], [-.26, 1.66, -.1], 46);
    G('maria', ...lug('maria'), { e: 'alegre', look: .3, segura: true, ...COLO }); bebeCom('maria');
    G('ana', ...lug('ana'), { e: 'alegre', look: -.3, lean: 2, ...ANA_P });
    noPatio(t, { extra: ['simeao', 'jose'], poses: { p1: { e: 'alegre', ...MAOS_P1 } } }); } },
]);
// a sombra que passa: uma peça invisível (só projeta sombra) atravessa o pátio, longe da luz; nada de lâmina, só o dia que escurece e volta (plano da espada)
const sombraM = new THREE.Mesh(new THREE.BoxGeometry(2.2, .12, 36), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); sombraM.castShadow = true; sombraM.visible = false; scene.add(sombraM);
S.resets.push(() => { sombraM.visible = false; });
const sombraEm = x => { const sol = PATIO.sol, h = 9; sombraM.visible = true; sombraM.position.set(x + sol[0] * h / sol[1], h, sol[2] * h / sol[1]); };
const desenha = t => { _planos(t); primeiroPlano(); }; desenha.lista = _planos.lista;

// ═════════ PRIMEIRO PLANO (profundidade): peças grandes e baixas, bem perto da câmera, num canto de baixo do quadro (nunca no lado de quem está no foco) ═════════
const fgG = new THREE.Group(); scene.add(fgG); const FG = {};
{ const v = poe3(fgG, M.VASO, mat('estuque', '#b0683c', { metros: .8, bumpScale: 1 }), 0, 0, 0, { s: 1.5 }); FG.vaso = v;
  FG.pedra = M.pedra3(fgG, 0, 0, 1.0, 0, '#9a8260', 5);
  const b = new THREE.Group(); fgG.add(b); poe3(b, bloco(2.2, .6, .9, .05), mat('blocos', '#a89068', { metros: 1.4 }), 0, 0, 0); poe3(b, bloco(.5, .7, .5, .04), mat('blocos', '#a89068', { metros: 1.4 }), .9, 0, .05); FG.banco = b;
  const a = new THREE.Group(); fgG.add(a); arbusto(a, 0, 0, 1.5, 0, 11, '#5e7a46'); FG.arbusto = a; }
S.resets.push(() => { for (const k in FG) FG[k].visible = false; });
const FG_POR_PLANO = { '01': ['arbusto', -1], '03': ['pedra', -1], '04': ['vaso', -1], '06': ['vaso', -1], '07': ['arbusto', -1], '08': ['vaso', -1], '09': ['pedra', -1], '10': ['arbusto', 1], '14': ['vaso', 1], '15': ['vaso', 1], '16': ['pedra', 1], '17': ['pedra', 1], '20': ['pedra', 1], '22': ['vaso', -1], '23': ['banco', -1], '24': ['vaso', 1], '25': ['banco', 1], '26': ['vaso', 1], '27': ['pedra', -1] };   // só onde o lado livre mede ≥ 0,4 (fgap.mjs)
// (medição, para as conferências do scratch: quanto de lado livre cada plano tem à esquerda e à direita de quem está no foco, em NDC)
window.FGGAP = () => { let mn = 9, mx = -9; for (const k of S.foco) { const m = cards[k].m; if (!m.visible) continue; const x = proj(m.position.x, m.position.y + 1, m.position.z)[0]; mn = Math.min(mn, x - .3); mx = Math.max(mx, x + .3); } return [mn + 1, 1 - mx]; };
function primeiroPlano() { const f = FG_POR_PLANO[S.cena.slice(0, 2)]; if (!f) return; const tipo = f[0], o = FG[tipo], lado = f[1];
  const dir = cam.getWorldDirection(new THREE.Vector3()), fwd = V3(dir.x, 0, dir.z).normalize(), R = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize();
  const pitch = Math.asin(clamp(-dir.y, -1, 1)), tf = Math.tan(cam.fov * Math.PI / 360), ang = Math.max(.05, pitch + .76 * Math.atan(tf)), d = clamp(cam.position.y / Math.tan(ang), 2.4, 4.2), hw = d * tf * (W / H);
  o.visible = true; o.position.set(cam.position.x + fwd.x * d + R.x * lado * hw * .9, 0, cam.position.z + fwd.z * d + R.z * lado * hw * .9); }

// ═════════ REGRAS PRÓPRIAS DA HISTÓRIA (cada uma com um caso em teste() que PRECISA falhar, no limite) ═════════
//  LUZ     (regra 4, "o rosto manda"): chama, janela clara ou fonte de luz a menos de 2,2 raios de cabeça do rosto de QUALQUER cartão, na tela = ERRO
//  ARESTA  (regra 109): coluna, quina, batente ou poste atrás de uma cabeça a menos de 2% da largura do contorno dela = ERRO
//  FACHO   (regras 11/28/61/103): a luz que desce (Espírito, Deus) cai SOBRE quem recebe (eixo dentro da meia-largura dele), a ponta de cima fica FORA do quadro e a poça está nos pés;
//          e só existe nos dois momentos da história que a pedem (o Espírito que promete e que leva Simeão); a luz para as nações sai do bebê (LUZMENINO)
//  PULO    (regras 2/81): entre dois quadros seguidos do mesmo plano, mão que salta > 60 px no cartão, cabeça/corpo que giram > 3°, ou pessoa que muda de lugar = ERRO
//  CORTE   (regras 78/88/192): corte no MESMO lugar com a câmera a < 0,5 m e < 10° da anterior = ERRO; e, com câmera parecida (< 1 m e < 20°), a mesma pessoa com < 15% de diferença de tamanho e < 10% de deslocamento = JUMP CUT
//  BEBE    o bebê de Jesus: um só em todo quadro; nas mãos de quem o segura (a ≤ 25 cm do meio das duas mãos, e as duas mãos na faixa da manta); sempre à vista quando Maria está no quadro e ninguém mais o segura
//  DOR     (profecia a Maria, sem sofrimento): Maria nunca com expressão de dor, medo, choro ou susto (DOR) em nenhum quadro
//  ENTREGA o bebê passando de mão em mão (r1: SEM isenção; as regras nativas 77/85 valem em todo quadro): quem dá tem ≥ 1 mão a ≤ 22 cm do bebê, o bebê está em ≥ 2 mãos (de quem dá e de quem recebe)
//          a ≤ 22 cm, e os antebraços de quem dá E de quem recebe nunca se cruzam em X
//  LUZMENINO (regra 129) a luz do plano 17 sai do bebê: o centro do brilho no bebê, o brilho abaixo do queixo de quem o segura, nenhum facho sobre essa pessoa
//  POVO    (regras 105/113/156) quem tem lugar fixo no pátio e tem o lugar inteiro no quadro aparece (salvo meio escondido atrás do foco), e o peregrino está no seu lugar
//  POMBAS  o par de rolinhas: duas, dentro do cesto, e o cesto com ≥ 10% da altura da tela no plano "um par de rolinhas"
const PX = q => [q[0] * W / 2, q[1] * H / 2];
function cabeca(k) { const T = topoCartao(k), C = rostoCartao(k), t2 = proj(T.x, T.y, T.z), c2 = proj(C.x, C.y, C.z), a = PX(t2), c = PX(c2); return { T, C, t2, c2, a, c, rH: Math.hypot(a[0] - c[0], a[1] - c[1]) }; }
const fw = () => cam.getWorldDirection(new THREE.Vector3()), prof = Q => Q.clone().sub(cam.position).dot(fw());
const TESTE_LUZ = [], TESTE_AR = [], RAIO = new THREE.Raycaster();
function escondido(Q) { const L0 = M.LUGARES[LUGAR]; if (!L0) return false; const d = Q.distanceTo(cam.position); RAIO.set(cam.position, Q.clone().sub(cam.position).normalize()); RAIO.far = d - .15; RAIO.camera = cam;
  const hs = RAIO.intersectObject(L0, true).filter(h => h.object.isMesh && !(h.object.material && (h.object.material.transparent || h.object.material.blending === THREE.AdditiveBlending))); return hs.length > 0; }
let ANT = null, PULO_ANT = null;
// BARBA (regra 199): nenhuma mão a menos de 3% da largura do contorno DESENHADO da barba da própria pessoa (a curva da barba do cartão, com a cabeça baixada ou erguida)
const BARBA_P = (() => { const Q = (a, c, b, t) => [(1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0], (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1]]; const o = []; for (let i = 0; i <= 10; i++) { o.push(Q([150, 290], [165, 440], [300, 448], i / 10)); o.push(Q([300, 448], [435, 440], [450, 290], i / 10)); } return o; })();
function folgaBarba(k, u, v) { const po = S.pose[k], dv = deslCabeca(po), P1 = poseCartao(k, u, v), a = PX(proj(P1.x, P1.y, P1.z)), P2 = poseCartao(k, u + 19, v), b = PX(proj(P2.x, P2.y, P2.z)), r = Math.hypot(a[0] - b[0], a[1] - b[1]); let m = 1e9;
  for (const [cu, cv] of BARBA_P) { const Q = poseCartao(k, cu, cv + dv), q = PX(proj(Q.x, Q.y, Q.z)); m = Math.min(m, Math.hypot(q[0] - a[0], q[1] - a[1])); } return m - r; }
const CENAS_LUZ = ['09', '11'];   // os planos em que a luz do Espírito desce (no 17 a luz sai do bebê: LUZMENINO)
const centroBebe = () => bebeA.m.position.clone().sub(cam.position).setLength(bebeA.m.position.distanceTo(cam.position) + .13).add(cam.position).add(V3(0, -.035, 0));   // o ponto de pega, debaixo do centro do bebê, no plano das mãos
// a menor distância do meio das duas mãos de alguém ao bebê (regra BEBE)
const bebeMelhor = vis => { const C = bebeA.m.position, Cc = C.clone().sub(cam.position).setLength(C.distanceTo(cam.position) + .13).add(cam.position); let melhor = 9;
  for (const k of vis) { const mm = S.maos[k]; if (!mm) continue; const m0 = mm[0].clone().add(mm[1]).multiplyScalar(.5).add(V3(0, .035, 0)); melhor = Math.min(melhor, m0.distanceTo(Cc)); } return melhor; };
const POVO_TESTE = ['29', 'p1'];   // o caso do teste 'povo': um peregrino que aparece nesse plano
const DOR_X = ['choque', 'medo', 'angustia', 'chora', 'sad', 'panico', 'grita', 'falaChoque', 'falaMedo', 'falaTriste', 'falaChora', 'falaAngustia', 'surprised', 'perplexo'];
function extras(res) {
  const vis = Object.keys(cards).filter(k => cards[k].m.visible);
  // LUZ e ARESTA (todo cartão visível)
  for (const k of vis) { const h = cabeca(k); if (h.c2[2] >= 1) continue;
    for (const Lz of [...(LUZES[LUGAR] || []), ...TESTE_LUZ]) { if (!Lz.quando() || (!Lz.teste && escondido(Lz.P))) continue; const q = proj(Lz.P.x, Lz.P.y, Lz.P.z); if (q[2] >= 1 || Math.abs(q[0]) > 1.05 || Math.abs(q[1]) > 1.05) continue;
      const d = Math.hypot(...[0, 1].map(i => PX(q)[i] - h.c[i])); if (d < 2.2 * h.rH) res.caixas.push(`LUZ (${Lz.nome}) a ${(d / h.rH).toFixed(2)} raios do rosto de ${k} (< 2,2)`); }
    for (const A of [...(ARESTAS[LUGAR] || []), ...TESTE_AR]) { if (A.y1 < h.C.y - .15 || A.y0 > h.T.y + .4) continue; const E0 = V3(A.x, Math.min(h.T.y, A.y1 - .02), A.z); if (prof(E0) < prof(h.T) || (!A.teste && escondido(E0))) continue;
      const e = PX(proj(E0.x, E0.y, E0.z)), e1 = PX(proj(E0.x + .5, E0.y, E0.z)), rpx = A.r * Math.abs(e1[0] - e[0]) / .5, gap = Math.abs(e[0] - h.c[0]) - rpx - .95 * h.rH;
      if (gap < .02 * W) res.caixas.push(`ARESTA (${A.nome}) a ${(gap / W * 100).toFixed(1)}% da largura da cabeça de ${k} (< 2%)`); } }
  // FACHO
  if (LUZDE.length && !CENAS_LUZ.some(n => S.cena.startsWith(n))) res.caixas.push(`FACHO de luz divina fora dos planos que a pedem (${S.cena})`);
  for (const { quem, f, p } of LUZDE) { const m = cards[quem].m; if (!m.visible) { res.caixas.push(`FACHO sobre ${quem}, que não está no quadro`); continue; }
    const y = m.position.y + 1.0, c = proj(m.position.x, y, m.position.z)[0], R = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), hw = Math.abs(proj(m.position.x + R.x * .45 * m.scale.x, y, m.position.z + R.z * .45 * m.scale.x)[0] - c), ax = proj(f.position.x, y, f.position.z)[0];
    if (Math.abs(ax - c) > hw) res.caixas.push(`FACHO fora de ${quem} (eixo a ${(Math.abs(ax - c) / hw).toFixed(2)} meias-larguras)`);
    const tp = proj(f.position.x, f.position.y + 6, f.position.z); if (tp[2] < 1 && Math.abs(tp[0]) < 1 && Math.abs(tp[1]) < 1) res.caixas.push('FACHO com a ponta de cima DENTRO do quadro');
    if (!p.visible || Math.hypot(p.position.x - m.position.x, p.position.z - m.position.z) > .3) res.caixas.push(`FACHO sem a poça nos pés de ${quem}`); }
  // PULO (entre quadros seguidos do mesmo plano; o AUDIT chama duas vezes no mesmo t: repete o resultado)
  if (PULO_ANT && Math.abs(S.t - PULO_ANT.t) < 1e-6) res.caixas.push(...PULO_ANT.err);
  else { const err = [], cur = {};
    for (const k of vis) { const po = S.pose[k]; if (!po) continue; const mL = bracoPos(po.arms, -1).mao, mR = bracoPos(po.arms, 1).mao, Pp = cards[k].m.position;
      cur[k] = { mL, mR, lean: po.lean || 0, cab: po.cabeca || 0, sd: po.sd || 0, aj: po.aj || 0, qx: po.queixo || 0, x: Pp.x, z: Pp.z, y: Pp.y, esc: cards[k].m.scale.x };
      const o = PULO_ANT && PULO_ANT.cena === S.cena && S.t - PULO_ANT.t < .04 ? PULO_ANT.cur[k] : null; if (!o) continue;
      for (const [n, A, Bq] of [['esquerda', o.mL, mL], ['direita', o.mR, mR]]) { const d = Math.hypot(A[0] - Bq[0], A[1] - Bq[1]); if (d > 60) err.push(`PULO: mão ${n} de ${k} salta ${d.toFixed(0)} px num quadro`); }
      if (Math.abs(o.lean - cur[k].lean) > 3 || Math.abs(o.cab - cur[k].cab) > 3) err.push(`PULO: cabeça/corpo de ${k} gira > 3° num quadro`);
      if (Math.abs(o.sd - cur[k].sd) > .2 || Math.abs(o.aj - cur[k].aj) > .2 || Math.abs(o.qx - cur[k].qx) > .25) err.push(`PULO: ${k} senta/ajoelha/baixa a cabeça num quadro`);
      if (Math.hypot(o.x - cur[k].x, o.z - cur[k].z, o.y - cur[k].y) > .15 && Math.abs(o.esc - cur[k].esc) < .2) err.push(`PULO: ${k} muda de lugar num quadro`); }
    res.caixas.push(...err); PULO_ANT = { t: S.t, cena: S.cena, cur, err }; }
  // CORTE / JUMP CUT (no corte entre dois planos do mesmo lugar; o AUDIT chama a conferência duas vezes no mesmo t: repete o resultado da primeira)
  { const agora = { t: S.t, cena: S.cena, lugar: LUGAR, pos: cam.position.clone(), dir: fw(), foco: {}, err: [] };
    if (ANT && Math.abs(S.t - ANT.t) < 1e-6) res.caixas.push(...ANT.err);
    else { for (const k of S.foco) if (cards[k].m.visible) { const h = cabeca(k), pe = proj(cards[k].m.position.x, cards[k].m.position.y, cards[k].m.position.z); agora.foco[k] = { alt: (h.t2[1] - pe[1]) / 2, x: h.c2[0] / 2 }; }
      if (ANT && S.t - ANT.t < .05 && ANT.cena !== S.cena && ANT.lugar === LUGAR) { const dp = ANT.pos.distanceTo(agora.pos), ang = Math.acos(clamp(ANT.dir.dot(agora.dir), -1, 1)) * 180 / Math.PI;
        if (dp < .5 && ang < 10) agora.err.push(`CORTE sem mudar a câmera (${ANT.cena} → ${S.cena}: ${dp.toFixed(2)} m, ${ang.toFixed(1)}°)`);
        if (dp < 1 && ang < 20) for (const [k, q] of Object.entries(agora.foco)) { const o = ANT.foco[k]; if (o && Math.abs(q.alt / o.alt - 1) < .15 && Math.abs(q.x - o.x) < .10) agora.err.push(`JUMP CUT de ${k} (${ANT.cena} → ${S.cena})`); } }
      res.caixas.push(...agora.err); ANT = agora; } }
  // BARBA
  for (const k of vis) { if (!ELENCO[k].barba || !S.pose[k] || !S.pose[k].arms) continue; for (const sd of [-1, 1]) { const [u, v] = bracoPos(S.pose[k].arms, sd).mao, f = folgaBarba(k, u, v);
    if (f < .03 * W) res.caixas.push(`BARBA: a mão ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(f / W * 100).toFixed(1)}% da largura do contorno da própria barba (< 3%)`); } }
  // BEBE: um só; nas mãos de quem o segura; à vista quando Maria está no quadro
  { const visB = bebeA.m.visible, dono = S.dar && S.dar.dono;
    if (cards.maria.m.visible && !visB) res.caixas.push('BEBE: Maria no quadro sem o bebê');
    if (visB) { const C = bebeA.m.position, melhor = bebeMelhor(vis);
      if (!S.dar && melhor > .25) res.caixas.push(`BEBE longe das mãos de quem o segura (${(melhor * 100).toFixed(1)} cm > 25)`);
      for (const k of vis) { const po = S.pose[k]; if (!po || !po.arms || !po.segura || !S.maos[k]) continue; if (S.dar) continue; const mm = S.maos[k]; if (!mm) continue; const m0 = mm[0].clone().add(mm[1]).multiplyScalar(.5).add(V3(0, .035, 0)), dd = m0.distanceTo(C.clone().sub(cam.position).setLength(C.distanceTo(cam.position) + .13).add(cam.position));
        if (dd < .25) for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (u < 150 || u > 450 || v < 500 || v > 660) res.caixas.push(`BEBE: a mão ${sd < 0 ? 'esquerda' : 'direita'} de ${k} fora da faixa da manta (u ${u.toFixed(0)}, v ${v.toFixed(0)})`); } } }
    for (const k of Object.keys(cards)) if (cards[k].m.visible && S.pose[k] && S.pose[k].obede) res.caixas.push(`BEBE desenhado no cartão de ${k} junto do bebê de adereço (dois bebês)`); }
  // ENTREGA (r1: sem isenção nenhuma: as regras nativas 77/85 valem em todo quadro da passagem): durante a passagem do bebê (S.dar),
  //   (1) quem está com o bebê neste quadro (o dono) segura: pelo menos UMA mão dele a ≤ 22 cm do bebê; (2) o bebê nunca fica numa mão só: pelo menos DUAS mãos (de quem dá e de quem recebe) a ≤ 22 cm;
  //   (3) os antebraços de quem dá E de quem recebe nunca se cruzam em X
  if (S.dar) { const Cb = centroBebe(); let nD = 0, nT = 0;
    for (const k of [...new Set([S.dar.de, S.dar.dono, S.dar.recebe].filter(Boolean))]) { const po = S.pose[k], mm = S.maos[k]; if (!po || !mm || !po.arms || !cards[k].m.visible) continue;
      const n = mm.filter(m => m.distanceTo(Cb) <= .22).length; nT += n; if (k === S.dar.dono) nD = n;
      const bl = bracoPos(po.arms, -1), br = bracoPos(po.arms, 1), d3 = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]), cruza = (p1, p2, p3, p4) => d3(p1, p2, p3) * d3(p1, p2, p4) < 0 && d3(p3, p4, p1) * d3(p3, p4, p2) < 0;
      if (cruza(bl.cot, bl.mao, br.cot, br.mao)) res.caixas.push(`ENTREGA: antebraços de ${k} em X`); }
    if (!nD) res.caixas.push(`ENTREGA: ${S.dar.dono} (quem dá) sem nenhuma mão a ≤ 22 cm do bebê`);
    if (nT < 2) res.caixas.push(`ENTREGA: o bebê em ${nT} mão só (precisa de duas, de quem dá e de quem recebe, a ≤ 22 cm)`); }
  // LUZMENINO (regra 129): a luz do plano 17 sai do bebê: o centro do brilho fica no bebê (a ≤ 2% da largura do centro dele, na tela), o brilho acaba ABAIXO do queixo de quem o segura,
  //   e nenhum facho cai sobre essa pessoa
  if (LM.on) { const { R, quem } = LM.on, gp = LM.g.position, cb = proj(bebeA.m.position.x, bebeA.m.position.y, bebeA.m.position.z), cg = proj(gp.x, gp.y, gp.z);
    if (Math.abs(cg[0] - cb[0]) / 2 > .02 || Math.abs(cg[1] - cb[1]) / 2 * H / W > .02) res.caixas.push(`LUZMENINO: o centro do brilho longe do bebê (${(Math.abs(cg[0] - cb[0]) / 2 * 100).toFixed(1)}% da largura)`);
    const Q = poseCartao(quem, 300, QUEIXO_V + deslCabeca(S.pose[quem] || {})), q = proj(Q.x, Q.y, Q.z), tp = proj(gp.x, gp.y + R, gp.z);
    if (LM.g.visible && LM.g.material.opacity > .01 && tp[1] > q[1]) res.caixas.push(`LUZMENINO: o brilho passa do queixo de ${quem} (${((tp[1] - q[1]) / 2 * 100).toFixed(1)}% da altura acima)`);
    if (LUZDE.some(l => l.quem === quem)) res.caixas.push(`LUZMENINO: facho sobre ${quem}, que carrega o bebê`); }
  // POVO (regras 105/113/156): em todo plano do pátio, quem tem lugar fixo lá (os peregrinos sempre; Maria, José e Simeão do 12 em diante; Ana do 22 em diante) e tem o lugar INTEIRO
  //   no quadro (o corpo de 0,6 a 1,34 m, a ±0,5 m do eixo, a mesma medida da escolha do plano) aparece, a menos que fique meio escondido atrás de quem está no foco (regra 105);
  //   e o peregrino que aparece está no SEU lugar
  if (LUGAR === 'patio') { const n = +S.cena.slice(0, 2), Rr = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), ext = (x, z) => { const a = proj(x - Rr.x * .28, .88, z - Rr.z * .28)[0], b = proj(x + Rr.x * .28, .88, z + Rr.z * .28)[0]; return [Math.min(a, b), Math.max(a, b)]; };
    for (const k of [...figsAqui(), ...(n >= 12 ? ['maria', 'jose', 'simeao'] : []), ...(n >= 22 ? ['ana'] : [])]) { const m = cards[k].m, [x, z] = lugarDe(k);
      if (m.visible) { if (FIGS.includes(k) && Math.hypot(m.position.x - x, m.position.z - z) > .02) res.caixas.push(`POVO: ${k} fora do seu lugar`); continue; }
      let den = 0; for (const yy of [.6, 1.34]) for (const sd of [-1, 1]) { const q = proj(x + Rr.x * .5 * sd, yy, z + Rr.z * .5 * sd); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) den++; }
      if (den < 4) continue; const dk = cam.position.distanceTo(V3(x, 0, z)), [o0, o1] = ext(x, z), qf = proj(x, 1.42, z); let coberto = false;
      for (const f of S.foco) { const c = cards[f].m; if (!c.visible || cam.position.distanceTo(c.position) > dk - .05) continue; const [f0, f1] = ext(c.position.x, c.position.z), cob = Math.max(0, Math.min(o1, f1) - Math.max(o0, f0)) / Math.max(1e-6, o1 - o0), yt = proj(c.position.x, 1.75, c.position.z)[1], yb = proj(c.position.x, 0, c.position.z)[1];
        if ((qf[0] > f0 && qf[0] < f1 && qf[1] < yt && qf[1] > yb) || (cob > .15 && cob < .9)) coberto = true; }
      if (!coberto) res.caixas.push(`POVO: ${k} sumiu (o lugar está inteiro no quadro)`); } }
  // DOR (Maria, na profecia, nunca com sofrimento)
  if (cards.maria.m.visible && POSE_X.maria && DOR_X.includes(S.pose.maria.e)) res.caixas.push(`DOR: Maria com a expressão '${S.pose.maria.e}'`);
  // POMBAS
  if (cesto.visible) { const n = cesto.children.filter(c => c.isGroup).length; if (n !== 2) res.caixas.push(`POMBAS: ${n} rolinhas no cesto (precisam ser duas)`);
    const ok = S.cena.startsWith('06'); if (ok && altObj([cesto]) < .10) res.caixas.push(`POMBAS: o cesto com ${(altObj([cesto]) * 100).toFixed(1)}% da altura (< 10%) no plano das rolinhas`); }
}
function teste(T, t) {
  TESTE_LUZ.length = 0; TESTE_AR.length = 0;
  if (T === 'luz' && S.cena.startsWith('25') && cards.ana.m.visible) { const h = cabeca('ana'), R = V3(1, 0, 0).applyQuaternion(cam.quaternion), q1 = PX(proj(h.C.x + R.x, h.C.y + R.y, h.C.z + R.z)), d1 = Math.hypot(q1[0] - h.c[0], q1[1] - h.c[1]), dm = 2.18 * h.rH / d1;
    TESTE_LUZ.push({ P: V3(h.C.x + R.x * dm, h.C.y + R.y * dm, h.C.z + R.z * dm), nome: 'chama de teste a 2,18 raios', quando: () => true, teste: true }); }
  if (T === 'aresta' && S.cena.startsWith('08') && cards.simeao.m.visible) { const h = cabeca('simeao'), Rr = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), back = fw().setY(0).normalize(), B0 = h.T.clone().addScaledVector(back, 1.2);
    const r = .05, at = s => { const Q = B0.clone().addScaledVector(Rr, s), e = PX(proj(Q.x, h.T.y, Q.z)), e1 = PX(proj(Q.x + .5, h.T.y, Q.z)); return Math.abs(e[0] - h.c[0]) - r * Math.abs(e1[0] - e[0]) / .5 - .95 * h.rH; };
    let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (at(m) < .019 * W) lo = m; else hi = m; } const Q = B0.clone().addScaledVector(Rr, lo); TESTE_AR.push({ x: Q.x, z: Q.z, y0: 0, y1: 3, r, nome: 'poste de teste a 1,9%', teste: true }); }
  if (T === 'facho' && LUZDE.length) { const { quem, f } = LUZDE[0], m = cards[quem].m, Rr = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), dC = prof(m.position), dF = prof(V3(f.position.x, m.position.y, f.position.z));
    f.position.addScaledVector(Rr, 1.02 * .45 * m.scale.x * dF / dC); }
  if (T === 'facho-fora' && S.cena.startsWith('04')) luzSobre('patio', 'sac', 1, .2);
  if (T === 'pulo' && S.cena.startsWith('21') && S.pose.simeao && Math.abs(t - 49.5) < .017 && PULO_ANT && PULO_ANT.cur.simeao) { const [u, v] = PULO_ANT.cur.simeao.mL; Object.assign(S.pose.simeao.arms, ikG(-1, u + 61, v)); }   // a mão esquerda 61 px longe de onde estava no quadro anterior (o limite é 60)
  if (T === 'corte' && S.cena.startsWith('20') && ANT && t < P('fala') + .05) { const Rr = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), alvo = ANT.pos.clone().add(ANT.dir); cam.position.copy(ANT.pos).addScaledVector(Rr, .49); cam.lookAt(alvo.addScaledVector(Rr, .49)); cam.updateMatrixWorld(); }
  if (T === 'barba' && S.cena.startsWith('08') && S.pose.simeao) { let lo = 448, hi = 700; const po = S.pose.simeao; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (folgaBarba('simeao', 300, m) < .029 * W) lo = m; else hi = m; } Object.assign(po.arms, ikG(-1, 300, lo)); }
  if (T === 'entrega' && S.cena.startsWith('13') && S.dar && S.dar.dono === 'maria' && t > P('menino', 2) - .1 && t < P('menino', 2) + .1) { const Cb = centroBebe(); for (const m of S.maos.maria) if (m.distanceTo(Cb) <= .22) m.copy(Cb.clone().add(m.clone().sub(Cb).setLength(.222))); }   // as mãos de quem dá a 22,2 cm (o limite é 22)
  if (T === 'entrega-duas' && S.cena.startsWith('13') && S.dar && t > P('menino', 2) - .1 && t < P('menino', 2) + .1) { const Cb = centroBebe(), todas = [...S.maos.maria, ...S.maos.simeao].filter(m => m.distanceTo(Cb) <= .22).sort((p, q) => p.distanceTo(Cb) - q.distanceTo(Cb));
    for (const m of todas.slice(1)) m.copy(Cb.clone().add(m.clone().sub(Cb).setLength(.222))); }   // só a mão mais perto fica no bebê; as outras a 22,2 cm
  if (T === 'entrega-x' && S.cena.startsWith('17') && S.dar && S.pose.maria && t > P('nacoes') + .1 && t < P('nacoes') + .3) Object.assign(S.pose.maria.arms, ikG(-1, 345, 560), ikG(1, 255, 560));   // um X de verdade nos antebraços de quem recebe
  if (T === 'luz-menino' && LM.on && LM.g.visible) { const { R, quem } = LM.on, Q = poseCartao(quem, 300, QUEIXO_V + deslCabeca(S.pose[quem] || {})), q = proj(Q.x, Q.y, Q.z); let lo = -1, hi = 1; const gp = LM.g.position, y0 = gp.y;
    for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (proj(gp.x, y0 + m + R, gp.z)[1] - q[1] < .02) lo = m; else hi = m; } gp.y = y0 + hi; LM.g.updateMatrixWorld(); }   // o topo do brilho 1% da altura acima do queixo
  if (T === 'povo' && S.cena.startsWith(POVO_TESTE[0]) && cards[POVO_TESTE[1]].m.visible) cards[POVO_TESTE[1]].m.visible = false;
  if (T === 'luz-menino-centro' && LM.on && LM.g.visible) { const gp = LM.g.position, cb = proj(bebeA.m.position.x, bebeA.m.position.y, bebeA.m.position.z), Rr = V3(1, 0, 0).applyQuaternion(cam.quaternion), x0 = gp.clone(); let lo = 0, hi = 1;
    for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2, q = x0.clone().addScaledVector(Rr, m); if (Math.abs(proj(q.x, q.y, q.z)[0] - cb[0]) / 2 < .021) lo = m; else hi = m; } gp.copy(x0).addScaledVector(Rr, hi); LM.g.updateMatrixWorld(); }   // o centro do brilho a 2,1% da largura do bebê (o limite é 2%)
  if (T === 'luz-menino-facho' && LM.on) luzSobre('patio', LM.on.quem, 1, .2);   // um facho sobre quem carrega o bebê
  if (T === 'povo-lugar' && S.cena.startsWith(POVO_TESTE[0]) && cards[POVO_TESTE[1]].m.visible) { const m = cards[POVO_TESTE[1]].m; m.position.x += .021; m.updateMatrixWorld(); }   // o peregrino a 2,1 cm do lugar dele (o limite é 2 cm)
  if (T === 'bebe-some' && S.cena.startsWith('01')) bebeA.m.visible = false;
  if (T === 'bebe-longe' && S.cena.startsWith('20') && bebeA.m.visible) { const R = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), P0 = bebeA.m.position.clone(), vis = Object.keys(cards).filter(k => cards[k].m.visible); let lo = 0, hi = .6;
    for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; bebeA.m.position.copy(P0).addScaledVector(R, m); if (bebeMelhor(vis) < .2525) lo = m; else hi = m; } bebeA.m.position.copy(P0).addScaledVector(R, hi); bebeA.m.updateMatrixWorld(); }   // o bebê a 25,25 cm das mãos (o limite é 25)
  if (T === 'dor' && S.cena.startsWith('21') && S.pose.maria) S.pose.maria.e = 'chora';
  if (T === 'pombas' && S.cena.startsWith('06')) { const s0 = cesto.scale.x; let lo = .1, hi = s0; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; cesto.scale.setScalar(m); cesto.updateMatrixWorld(true); if (altObj([cesto]) < .099) lo = m; else hi = m; } cesto.scale.setScalar(lo); cesto.updateMatrixWorld(true); }   // o cesto com 9,9% da altura (o limite é 10%)
}
window.PLANOS = desenha.lista;
// (medição, para as conferências do scratch: onde estão o bebê e as mãos na tela, em px de 1080x1920)
window.MAOS = () => { const px = v => { const q = proj(v.x, v.y, v.z); return [Math.round((q[0] + 1) / 2 * W), Math.round((1 - q[1]) / 2 * H)]; }; const o = { bebe: bebeA.m.visible ? px(bebeA.m.position) : null }; for (const k of Object.keys(cards)) if (cards[k].m.visible && S.maos[k]) o[k] = S.maos[k].map(px); return o; };
// (medição, para as conferências do scratch: cabeças na tela e profundidade por raios; não mexe no quadro)
window.CABECAS = () => Object.keys(cards).filter(k => cards[k].m.visible).map(k => { const h = cabeca(k), p = cards[k].m.position; return { k, c: h.c2, t: h.t2, rH: h.rH, pe: proj(p.x, p.y, p.z) }; });
window.PROF = (nx = 18, ny = 32) => { const rc = new THREE.Raycaster(), objs = [], cs = Object.values(cards).map(c => c.m), out = []; scene.traverseVisible(o => { if (o.isMesh && !cs.includes(o) && o.geometry && !o.material.transparent) objs.push(o); });
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { rc.setFromCamera(new THREE.Vector2((i + .5) / nx * 2 - 1, (j + .5) / ny * 2 - 1), cam); const h = rc.intersectObjects(objs, false)[0]; out.push(h ? +h.distance.toFixed(2) : -1); } return out; };
contrato({ DUR: TL.DUR, render: desenha, extras, teste, nuvensDoPlano: () => {},
  cita: [[P('maria', 1), F('josé'), ['maria', 'jose']], [P('levam'), F('templo'), ['maria', 'jose']], [P('simeao'), F('simeao'), ['simeao']], [P('ele', 2), F('cristo'), ['simeao']], [P('espirito', 2), F('templo', 2), ['simeao']],
    [P('quando'), F('bebe'), ['simeao', 'maria', 'jose']], [P('pega'), F('colo'), ['simeao']], [P('maria', 2), F('escutam'), ['maria', 'jose']], [P('ele', 6), F('dois'), ['simeao', 'maria', 'jose']], [P('fala'), F('maria', 3), ['simeao', 'maria']],
    [P('chega'), F('noite'), ['ana']], [P('ela'), F('jerusalem', 3), ['ana']]] });
