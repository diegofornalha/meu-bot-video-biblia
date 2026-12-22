// ═════════ [175] a ANUNCIAÇÃO: posições, o ANJO Gabriel (luz + asas de pena), poses e luzes próprias ═════════
// ——— a CASA de Maria em Nazaré (a sala da 121/170): Maria no MEIO da sala, à frente de tudo (o degrau, o banquinho e a mesa ficam ≥ 0,7 m atrás dela);
//     o anjo aparece à DIREITA dela, diante da mesa, e vem até 1,2 m dela (as asas abertas não chegam ao cartão dela) ———
// [r1] Maria saiu de baixo da JANELA (em KX + 1,35 a janela clara ficava logo acima da cabeça dela nos closes); o anjo fica 0,7 m mais ao FUNDO e 0,8 m à direita dela:
//   na tela os dois ficam mais juntos (sem se cobrir) e os planos a dois cabem com os dois bem maiores
const MA = [KX + 1.95, 0.25];                   // Maria
const GA = [KX + 2.75, -0.3];                   // onde o anjo PARA (à direita de Maria, 0,55 m mais ao fundo; a mesa fica 0,85 m atrás dele)
const GA0 = [KX + 3.0, -0.3];                   // onde o anjo APARECE (0,25 m mais à direita)   [r2b] (era KX + 3,15: com a câmera do 04 pela esquerda, regra 87, a quina
//   da sala caía no contorno da cabeça dele, regra 109; 0,15 m mais perto dela a cabeça fica ≥ 2% longe da quina)
const GA1 = [KX + 3.4, -0.3];                  // onde o anjo termina de SAIR (a parede da direita fica em KX + 4,05: as asas dobradas, ±0,40 m, não chegam nela)
const MV = [KX - 1.0, 0.45];                    // a VISÃO (09/11): Maria com o bebê, do outro lado da sala, diante do degrau do estrado
const IS = [GX + 0.1, 0.9];                     // a VISÃO de Isabel (14), na estrada
const L02 = { maria: [GX - 0.6, 1.3], jose: [GX + 0.6, 1.3] };   // na estrada: Maria à esquerda, José à direita, 1,2 m entre eles (nada de cabeças juntas: regra 37)
// ——— os ambientes das VISÕES: o tom dourado da lembrança (regra 59), com a MESMA intensidade de luz do lugar de verdade (regras 15/111: o corte não salta de brilho) ———
Object.assign(AMB, {
  memoriaSala: { top: '#d8a860', hor: '#fbecc4', hs: '#fff0d0', hg: '#8a6a50', hi: 2.2, kc: '#ffe0a8', ki: 1.6, luz: '#fff2dc', fog: '#f4dcaa', nuv: '#fff4e0' },
  memoriaFora: { top: '#d8a860', hor: '#fbecc4', hs: '#fff0d0', hg: '#7a6a50', hi: 1.5, kc: '#ffe0a8', ki: 1.25, luz: '#fff2dc', fog: '#f4dcaa', nuv: '#fff4e0' },
});
// ——— o ANJO: a figura de luz aprovada (089/092/145: cartão branco de contorno dourado, sem rosto, sem orelhas, sem halo) + as ASAS DE PENA de 145 (← 092 ← 089 ← 073;
//     regra 79): o par de cima, atrás do cartão, filhas do cartão (aberta: 0 = 48°, 1 = 30°; abaixo de 0 as asas sobem e ficam mais junto do corpo) ———
const ANJOS = ['gabriel'];
const asaTx = (() => { const c = canvas(512, 256), g = c.getContext('2d');
  const raiz = [24, 120], pena = (a, L, w, cor) => { g.save(); g.translate(...raiz); g.rotate(a); g.beginPath(); g.moveTo(0, -w * 0.5); g.quadraticCurveTo(L * 0.55, -w * 1.05, L - w * 0.5, -w * 0.45);
    g.arc(L - w * 0.5, 0, w * 0.5, -Math.PI / 2, Math.PI / 2); g.quadraticCurveTo(L * 0.55, w * 1.05, 0, w * 0.5); g.closePath(); g.fillStyle = cor; g.fill(); g.lineWidth = 7; g.strokeStyle = '#c08a2a'; g.stroke();
    g.beginPath(); g.moveTo(L * 0.15, 0); g.lineTo(L - w * 0.7, 0); g.lineWidth = 3; g.strokeStyle = 'rgba(200,150,70,.6)'; g.stroke(); g.restore(); };
  for (let i = 0; i < 7; i++) pena(-0.36 + i * 0.12, 470 - i * 42, 44, i % 2 ? '#fff6e2' : '#fff0d0');
  for (let i = 0; i < 5; i++) pena(-0.3 + i * 0.13, 260 - i * 22, 52, '#fffaf0');
  g.beginPath(); g.ellipse(70, 112, 70, 44, -0.2, 0, 7); g.fillStyle = '#fffcf6'; g.fill(); g.lineWidth = 7; g.strokeStyle = '#c08a2a'; g.stroke();
  return tex(c); })();
const asaMat = new THREE.MeshBasicMaterial({ map: asaTx, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, fog: false });
function mkAsa(L) { const geo = new THREE.PlaneGeometry(L, L / 2); geo.translate(L / 2 - L * 24 / 512, L / 2 * (8 / 256), 0); return new THREE.Mesh(geo, asaMat); }
const ASAS = {};
for (const k of ANJOS) { const A = []; for (const s of [1, -1]) { const pv = new THREE.Object3D(); pv.position.set(s * 0.14, 1.06, -0.03); pv.scale.x = s; const m = mkAsa(0.65); pv.add(m); cards[k].m.add(pv); A.push({ nome: 'cima', s, pv, m, L: 0.65 }); } ASAS[k] = A; }
function asas(k, t, { aberta = 0.5, fase = 0, vel = 5, amp = 9 } = {}) { const bate = Math.sin(t * vel + fase);
  for (const a of ASAS[k]) { const ang = (lerp(48, 30, aberta) + amp * bate) * Math.PI / 180; a.pv.rotation.z = a.s > 0 ? ang : -ang; } }
function pontasAsas(k) { const out = []; for (const a of ASAS[k]) { a.pv.updateMatrixWorld(true); for (const [x, y] of [[a.L * 0.93, -0.06 * a.L], [a.L * 0.75, 0.04 * a.L], [a.L * 0.5, 0.2 * a.L], [a.L * 0.5, -0.2 * a.L]]) out.push(a.pv.localToWorld(V3(x, y, 0))); } return out; }
// o anjo que SURGE (regra 14): cresce por ESCALA (ka: 0 → 1, de ANJO_K0 ao tamanho de gente) com o PEITO do desenho (v 640, 0,72 m acima do pé no tamanho cheio) no
//   MEIO da luz, que desce de 1,05 m até 0,72 m; em ka = 1 os pés pousam no chão (yPeito/yAnjo: a altura do peito e a do pé)
const ANJO_K0 = 0.12, GB = { e: 'serenoN', look: 0, semOrelhas: true };
const escAnjo = ka => lerp(ANJO_K0, 1, ka), yPeito = ka => lerp(1.05, 0.72, ka), yAnjo = ka => yPeito(ka) - escAnjo(ka) * 0.72;
// a LUZ onde o anjo surge e some: um brilho quente oval ('q', sem contorno), do tamanho do anjo inteiro, ATRÁS do cartão (regra 13), o meio na altura do peito dele
//   (d: quanto atrás do cartão; para o anjo pequeno a luz fica só 5 cm atrás, senão a câmera de cima a projeta na cabeça dele: Q4)
//   [r2b] registra a luz acesa (_luzAnjo175) para a Q11 (regra 87: a janela clara fora do quadro enquanto a luz de Deus / do anjo está acesa)
function luzAnjo(x, z, o, yc = 0.72, d = 0.3) { if (o <= 0.01) return; _luzAnjo175 = Math.max(_luzAnjo175, o); const P = atras(V3(x, yc, z), d); glowT('q', P.x, P.y, P.z, 0.9, 0.5 * o, 1.6); }
// ——— a LUZ DE DEUS sobre Maria (regras 28/61/80/103): a COLUNA 3D (CIL_A) que vem de cima, de fora do quadro, centrada NELA e um pouco atrás, até a POÇA nos pés dela;
//     sc alarga a coluna e a poça ("te cobre"). _perdao liga a AUDIT do eixo dentro da meia-largura dela e fora do vão entre ela e o anjo ———
//   (o eixo fica 0,55 m atrás dela, mais meia largura extra quando alarga: a face da frente do cilindro fica SEMPRE 5 cm atrás do cartão — a luz não pinta o rosto, regra 194)
//   [r2b] o eixo fica ATRÁS dela NA LINHA DA CÂMERA (no chão, a direção câmera → Maria), não em −z: com a câmera do 13b pela ESQUERDA dela (regra 87), o −z jogava a coluna
//   para a esquerda da tela (a borda da coluna larga a 0,9% do quadro); assim o eixo cai no meio dela na tela, à mesma distância (a face da frente 5 cm atrás do cartão)
function colunaMaria(o, sc = 1) { const m = cards.maria.m.position, dx = m.x - cam.position.x, dz = m.z - cam.position.z, L = Math.hypot(dx, dz) || 1, d = 0.55 + CIL_A.r * (sc - 1);
  CIL_A.G.position.set(m.x + dx / L * d, 4.5, m.z + dz / L * d); CIL_A.G.scale.set(sc, 1, sc);
  POCA_A.position.set(m.x, 0.045, m.z + 0.02); POCA_A.scale.set(0.75 * sc, 0.55 * sc, 1); luzSobre(CIL_A, POCA_A, o);
  if (o > 0.01) { _perdao = { quem: 'maria', C: CIL_A, outro: cards.gabriel.m.visible ? 'gabriel' : null }; _luz175 = { k: 'maria', o: Math.min(1, o) }; } }
// ——— o FIO DE LUZ que desce de cima (da borda de cima do quadro) até o BEBÊ no colo de Maria, na visão (\"Deus vai dar a ele\", regra 32): k = até onde chegou ———
const bebeW = () => poseCartao('maria', 300 + ((_pose.maria || {}).obedeX || 0), 548 + ((_pose.maria || {}).obedeY || 0));
function fioBebe(t, k, o) { const B = frente(bebeW(), 0.02), q = proj(B.x, B.y, B.z), T0 = V3(q[0] - 0.75, 1.06, q[2]).unproject(cam), M = V3(q[0] - 0.5, q[1] + 0.12, q[2]).unproject(cam);   // [175] de cima e de FORA do contorno dela (pela esquerda), nunca por cima da cabeça
  const p = fio('q', curva([T0.toArray(), M.toArray(), B.toArray()]), t, k, o, 14, 0.5, 0.075, 'luz para o bebê'); _fio175 = { destino: B, ponta: p }; return p; }
let _fio175 = null, _entra175 = null, _luz175 = null, _luzAnjo175 = 0;   // [175] o fio da visão; o anjo que ENTRA (x na tela no início do verbo); o contraluz de quem recebe
// o CONTRALUZ de Deus nos closes (o de 164/170, aprovado: atrás do cartão, saindo pelas bordas do corpo; nunca disco, nunca sobre a cabeça); registra quem recebe para a Q3
//   [r1 · regra 42] o efeito mais forte que o de 164/170 (0,32/0,18 → 0,52/0,30): sobre a parede clara da sala ele dava só +36 a +40 de luminância ao lado dos ombros (Q9)
//   [r2 · orquestrador, ponto 6] o meio do brilho estava no PEITO (v 640) e alto (3,0 m): o contorno de luminância ≥ 225 fazia um ARCO colado à cabeça e aos ombros
//     (lia auréola). Agora os dois brilhos ficam BAIXOS (v 760 e 880: o meio na altura das coxas) e mais LARGOS que altos: a luz mais forte sai pelos LADOS do corpo
//     inteiro e se apaga antes do alto da cabeça (o de cima termina em 0,48 + 1,30 = 1,78 m, a altura do topo da cabeça). Medido (tools_r2/luz.mjs): acima da cabeça
//     +0 de luminância e 0% de pixels ≥ 225 a mais no anel em volta dela; lados do tronco +85 a +102. Cada brilho: [u, v, largura, altura, opacidade]
const CLZ = [[300, 760, 2.4, 2.6, 0.60], [300, 880, 3.2, 2.2, 0.35]];
function contraluz175(k, o, d = 0.7, s0 = 1) { if (o <= 0.01) return; _luz175 = { k, o }; const s = cards[k].m.scale.x * s0;
  for (const [u, v, w, h, op] of CLZ) { const P = atras(poseCartao(k, u, v), d); glowT('p', P.x, P.y, P.z, w * s, op * o, h * s); } }
OLHOS_FALA.falaPerplexo = 'perplexo';   // [r2 ← 133 rev 1] Maria PERGUNTA perplexa no 12 (toon2: FALA.falaPerplexo, os olhos do 'perplexo' fixos e a boca falaN)
// ——— poses próprias (palma PARA CIMA para quem ouve: regras 58/75; mão no peito deitada: regras 82/183) ———
const PALMA_GE = { ...SOLTO_O, ...ikBaixo(-1, 95, 560), concha: 'e' };      // a palma para cima estendida para quem está à ESQUERDA na tela (o anjo para Maria, José para Maria)
const GRANDE_G = { ...SOLTO_O, ...ikBaixo(-1, 92, 560), ...ikBaixo(1, 508, 560), concha: true };   // \"grande\": os dois braços abertos, as palmas para cima
const ALTO_G = { ...SOLTO_O, ...ikBaixo(-1, 92, 560), concha: 'e', ...ikBaixo(1, 548, 330) };      // \"Altíssimo\": o braço direito na DIAGONAL para o alto, longe da cabeça (regra 183)
const LOUVA_G = { ...SOLTO_O, ...ikBaixo(-1, 100, 470), ...ikBaixo(1, 500, 470), concha: true };   // \"nada é impossível\": as duas palmas erguidas, abertas para os lados
// [175] as mãos que vão ao meio do corpo GIRAM o antebraço em volta do cotovelo PARADO no lugar do SOLTO (35 px para fora do ombro: nunca "mão no quadril" nem
//   regra 197, nem no caminho): rotK(th) = o SOLTO com o antebraço girado th para dentro (th = 0 é o SOLTO)
const rotK = th => ({ ...SOLTO_O, armL: 0.3, bendL: -0.3 - th, armR: 0.3, bendR: -0.3 - th });
const COLO175 = rotK(1.40);   // o bebê no colo: os antebraços por baixo e na frente da manta, as mãos em (297, 590) e (303, 590), longe do rosto do bebê
const BARRIGA = rotK(0.836);  // Isabel: as mãos pousadas na barriga (v 650), cada uma do seu lado
const barrigaK = k => rotK(0.836 * sm(clamp(k)));
const ORA2 = { ...rotK(1.845), ora: true };   // as mãos POSTAS diante do peito (294/306, v 537): do SOLTO até elas o antebraço gira em volta do cotovelo baixo (como a oraK de 170)
const juntasK = k => { k = clamp(k); return k >= 1 ? ORA2 : { ...rotK(1.845 * sm(k)), ...(k > 0.45 ? { ora: true } : {}) }; };
// [r3 · revisor da v180, bloqueante 1] reta(SOLTO_O, B, k) para k > 0 NÃO parte dos ângulos do SOLTO: a IK resolve a mão do SOLTO por OUTRO ramo do cotovelo (a mão quase não anda, 3 px,
//   mas o cotovelo salta ~40 px e as mangas mudam num quadro só: plano 12, 37,533 s). retaSuave175 parte EXATAMENTE dos ângulos de A (k = 0 → A) e passa para a pose da IK
//   com o peso sm(k/0,5): sem degrau na troca de uma pose em ângulos (juntasK, rotK) para uma pose em reta()
// [r3 · 2º construtor] a 1ª versão (peso sm(k/0,5) sobre o reta(A, B, k)) ainda concentrava o giro do antebraço em 3 quadros (cotovelo 15 / 24 / 16 px, mão 23 / 38 px; no MP4 o bloco
//   das mangas em 37,633 deu 39,9 contra 10,9 dos vizinhos: iso do revisor). Agora as JUNTAS vão dos ângulos de A até os da pose final do reta (reta(A, B, 1): a mão de B pelo ramo
//   do gesto) com o peso sm(k): o antebraço gira em sino (0,04 / 0,14 / 0,26 / 0,36 / 0,38 / 0,32 / 0,20 / 0,09 rad por quadro), o cotovelo anda no máximo 7 px por quadro e o ombro
//   quase não mexe; k = 0 → A e k = 1 → a MESMA pose final de antes; concha/palmas de B a partir da metade (como no reta)
const retaSuave175 = (A, B, k) => { k = clamp(k); const r = reta(A, B, 1), w = sm(k), o = { ...reta(A, B, k) }; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n], r[n], w); return o; };
// [r3 · revisor da v180, rodada 2b, bloqueante 2] a troca de EXPRESSÃO 'alegre' ↔ 'perplexo' ANIMADA (toon2 faceMix175, p.rosto): o rosto vai de A para B com o peso
//   k = ease(t, a, b) (a boca do sorriso fecha até a linha reta, ou abre dela; o brilho do olho e as sobrancelhas acompanham), nunca num quadro. (O 1º construtor da r3 tinha
//   posto uma ponte de quadros de fala, 'falaAlegre'/'falaPerplexo' 1 quadro cada: era o MESMO defeito que o revisor apontou, e a Q12 acusa.)
//   _pose.e = a expressão mais perto (A até k = 0,5, depois B) para a AUDIT herdada (famílias, olhos fechados, troca no corte)
let _falaAtiva175 = new Set();   // [r3] as expressões de fala() cuja janela (t em [a, b)) está ativa neste quadro (Q12); zerado no começo do render
const rostoTroca175 = (t, a, b, A, B) => { const k = ease(t, a, b); return k <= 0 ? { e: A } : k >= 1 ? { e: B } : { e: k < 0.5 ? A : B, rosto: { a: A, b: B, k } }; };
DIR.gabriel = 1;   // [175] o anjo SAI para a DIREITA (18)
