// ═════════ [154] posições, lugares e adereços próprios (os lugares, as poses e os gestos JÁ aprovados de 143/147: nenhum recurso novo de desenho de cartão, regra 191) ═════════
// ——— LISTRA (a rua de Filipos/Roma de 128/133/143, x = AX: o muro liso atrás) ———
const TIM1 = [AX + 1.6, 0.5];                                          // Timóteo sozinho (T01 "de boa", T08 "eu?")
const S4 = [AX - 0.4, AX + 0.4, AX + 1.2];                              // as vagas do trio (as do RG4 de 128: 0,8 m entre os cartões, aprovadas a ≥ 25%)
const FAM3 = { lidia: [AX + 2.01, 0.67], moco: [AX + 1.15, 0.5], fiel: [AX + 0.35, 0.5] };   // [v155 · revisão 1, bloqueante 3] ESPELHADA: na tela a MESMA ordem do arco do T02 (o pai à esquerda, Timóteo, a mãe à direita); Lídia 0,86 m à DIREITA e 0,17 m à frente de Timóteo (a mesma geometria do toque, espelhada)
//   (o comentário original:   // T03: a MÃE Eunice (Lídia), Timóteo e o PAI grego (fiel) — Lídia 0,86 m à esquerda e 0,17 m à FRENTE de Timóteo (a geometria do toque da roda de 143), no trecho do muro liso (PH147)
const AVO3 = { vizinha: [AX + 0.29, 0.84], lidia: [AX + 1.15, 0.67], moco: [AX + 2.01, 0.5] };   // T21: a AVÓ Lóide (vizinha), a mãe Eunice e Timóteo — cada uma 0,86 m de lado e 0,17 m à FRENTE de quem ela toca (a geometria da roda de 143), no trecho do muro liso
const IRM3 = { paulo: [S4[0], 0.5], fiel: [S4[1], 0.5], vizinha: [S4[2], 0.5] };       // T06: Paulo OUVE os irmãos (o fiel e a vizinha) elogiando
const JUD3 = { povo1: [S4[0], 0.5], povo2: [S4[1], 0.5], fiel: [S4[2], 0.5] };         // T11: os judeus dali (o ancião e a mulher de véu) e o pai grego
const PAR154 = { paulo: [AX + 1.15, 0.5], moco: [AX + 2.05, 0.5] };                    // T07/T09/T12: Paulo (à esquerda) e Timóteo (à direita) — as vagas do PH147 (0,9 m)
const JUD2 = { povo1: [AX + 1.15, 0.5], povo2: [AX + 2.05, 0.5] };                     // T10: os judeus dali
const ROL2 = { moco: [AX + 1.15, 0.5], povo2: [AX + 2.05, 0.5] };                      // T14: Timóteo ENTREGA o rolo (as decisões) à irmã da outra cidade
const ROL_T0 = 27.10, ROL_TP = 27.85;   // o rolo troca de dono em "decisões" (27,31–27,77)
// ——— a ESTRADA da tarde (a de 128: MX + DXA) para quem CHEGA e quem SAI (câmera FIXA, ≥ 1/3 da largura: regras 10/38) ———
const EST_AL = [MX + DXA - 2.3, 1.0, ZE];
const CHEGA_T = [7.85, 8.95], CHEGA_X = [EST_AL[0] - 0.65, EST_AL[0] + 0.45];          // T05: Paulo chega (1,1 m em 1,1 s = 1,0 m/s) e PARA em "listra"
const SAEM_T = [25.05, 26.55], SAEM_X = { paulo: [EST_AL[0] - 1.1, EST_AL[0] - 0.1], moco: [EST_AL[0] - 0.3, EST_AL[0] + 0.7] };   // T13: os dois saem para a direita (1,2 m em 1,5 s = 0,8 m/s)
// ——— T27 "abandonado": a rua de Roma, dois da Ásia viram as costas e SAEM pela esquerda (câmera FIXA) ———
const ABA_T = [59.85, 61.45], ABA_X = { pobre: [AX + 1.0, AX - 0.1], sozinho: [AX + 1.75, AX + 0.65] };
// ——— T28 "procurou": Onesíforo anda pela rua de Roma olhando de um lado para o outro (câmera FIXA) ———
const PROC_T = [61.95, 63.75], PROC_X = [MW - 0.55, MW + 0.5], PROC_Z = -2.1;   // [v155 · revisão 1, bloqueante 2] ROMA = a MURALHA de 108 (x = MW: muralha alta, torres e o PORTÃO): Onesíforo passa DIANTE do portão (não é mais o muro liso de Listra)
// ——— T29 "até achar": Onesíforo ENTRA na sala de Paulo pela esquerda e para ao lado dele ———
const PQ2 = [PQ[0] - 0.6, PQ[1]];   // [154] Paulo na cela, LONGE da escrivaninha (T29/T30: a escrivaninha fica inteira FORA do quadro)
const ACHA_T = [64.08, 64.55], ACHA_X = [PQ2[0] - 1.3, PQ2[0] - 0.86];
const ONE_P = [PQ2[0] - 0.86, PQ[1] + 0.17];   // a geometria do toque da roda de 143 (0,86 m de lado, 0,17 m à frente): o braço dobrado, abaixo do ombro (regra 197)
// ——— a CELA: a janela ALTA com GRADES na parede do fundo da sala de Paulo (a noite azul lá fora): "preso" ———
const GRADE = new THREE.Group(); scene.add(GRADE);
const GRADE_X = KX - 0.9, GRADE_Y = 2.75, GRADE_W = 0.78, GRADE_H = 0.62;
{ const ferro = toon('#2e2630');
  add(GRADE, new THREE.Mesh(new THREE.PlaneGeometry(GRADE_W, GRADE_H), new THREE.MeshBasicMaterial({ color: '#28386a', fog: false })), 0, 0, 0.0, 0);   // a noite lá fora (azul, sem disco de lua: nada redondo no quadro)
  add(GRADE, new THREE.Mesh(box(GRADE_W + 0.14, 0.08, 0.06), toon('#8a6a48')), 0, -GRADE_H / 2 - 0.04, 0.03, 0.01);   // o parapeito de madeira
  add(GRADE, new THREE.Mesh(box(GRADE_W + 0.14, 0.07, 0.06), toon('#8a6a48')), 0, GRADE_H / 2 + 0.035, 0.03, 0.01);
  for (let i = 0; i < 5; i++) add(GRADE, new THREE.Mesh(cil(0.022, 0.022, GRADE_H + 0.04, 8), ferro), -GRADE_W / 2 + GRADE_W * (i + 0.5) / 5, 0, 0.05, 0.008);   // as 5 barras de ferro
  add(GRADE, new THREE.Mesh(box(GRADE_W, 0.035, 0.035), ferro), 0, 0.02, 0.06, 0.008);   // a travessa
  GRADE.position.set(GRADE_X, GRADE_Y, -2.44); }
// ——— o ROLO das decisões (em BRANCO, fechado: nenhuma letra), adereço 2D na palma, como o pão de 128 ———
const ROLO_W = 300, ROLO_H = 120;
const ROLO154 = mkAdereco(ROLO_W, ROLO_H, g => {
  g.lineJoin = 'round';
  const cor = '#f2e6c6', sombra = '#d8c498', tinta = '#6a4a2a';
  // o corpo enrolado (cilindro deitado) com o brilho de cima
  g.fillStyle = cor; g.strokeStyle = tinta; g.lineWidth = 6; g.beginPath(); g.roundRect(40, 30, 220, 70, 30); g.fill(); g.stroke();
  g.fillStyle = sombra; g.beginPath(); g.roundRect(46, 74, 208, 20, 10); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.roundRect(60, 40, 180, 10, 5); g.fill();
  // as pontas do bastão (madeira escura) dos dois lados
  for (const x of [18, 258]) { g.fillStyle = '#7a4a2a'; g.strokeStyle = tinta; g.lineWidth = 5; g.beginPath(); g.roundRect(x, 46, 24, 38, 8); g.fill(); g.stroke(); }
  // o cordão vermelho no meio (sem nó em laço: só a faixa)
  g.fillStyle = '#b8423a'; g.strokeStyle = '#6a1e1a'; g.lineWidth = 3; g.beginPath(); g.rect(140, 30, 20, 70); g.fill(); g.stroke();
}, PXP * 0.5);
const ROLO154_GRIP = [150, 104], COR_ROLO = '#f2e6c6';
const altRolo = () => { const a = ptAdereco(ROLO154, 150, 30), b = ptAdereco(ROLO154, 150, 100), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z); return Math.abs(qa[1] - qb[1]) / 2; };
// marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _rolo154 = null, _grade154 = false;
// [154] a JUNTA do moço (as mãos juntas à frente na roda, de 147) fica: nos planos de roda vizinhos de planos em que ele está solto, a pose vai e volta DENTRO do plano (regra 81)
// [v155 · revisão 1, bloqueante 1] o FEIXE que desce (feixeDesce de 105/110/128, aprovado: as MESMAS peças alongadas do pool 'p', o mesmo tempo de descida) em ESCALA (largura E altura das peças × larg/1,5: a MESMA proporção alongada, ≥ 1,6 — nunca disco): no T23/T24 o cartão de Timóteo (cabeça grande, braços) é mais largo que o do fiel de 128, e o feixe precisa ficar MAIS LARGO que os ombros (regra 128)
//   para a borda dele ficar no FUNDO (a checagem de borda, a 0,35/0,6/0,85 do raio, caía em cima do cartão com a largura de 1,5)
function feixeLargo154(k, o, kd, larg, atr = 0.12) { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, 470), atr), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), dz = (1 - kd) * FEIXE_ALTO, ms = [];
  for (let i = 0; i < 4; i++) { const Q = P.clone().addScaledVector(U0, 0.45 + i * 0.85 + dz), m = glowT('p', Q.x, Q.y, Q.z, 1.05 * larg, 0.28 * o, 3.2 * larg / 1.5); if (m) { m.userData.feixe = 'largo'; ms.push(m); } }
  const M = P.clone().addScaledVector(U0, 1.9 + dz), m = glowT('p', M.x, M.y, M.z, 0.5 * larg, 0.3 * o, 4.4 * larg / 1.5); if (m) { m.userData.feixe = 'meio'; ms.push(m); }
  _feixe = { k, ms, P, U0, kd, ponta: P.y + (0.45 + dz) * U0.y - 1.0 }; }
// [v155] o feixe de Deus do T23/T24: força (a opacidade do feixe de 128 era 0,72: com ela o eixo estourava em lum 246 sobre o campo claro), largura, recuo atrás do cartão, início e duração da descida
const F154 = { o: 0.6, larg: 2.4, atr: 0.7, a: 49.93, d1: 0.16, k1: 0.62, du: 0.85 };   // [v155 · r2] com o _alt de volta a 0,40 (close: regra 128/L2) a luz tem de ficar ATRÁS dos ombros na profundidade da câmera: recuo 0,5→0,7 m (com 0,5 ficava 0,026 m atrás, < 0,05);
//   a descida em DOIS tempos: 62% em 0,16 s (a ponta já no quadro em "não", L1b) e o resto até 0,85 s — numa descida só de 0,25 s o quadro passava de 126 a 155 de brilho
//   médio em 0,2 s (o med acusava 29,0 em 0,5 s, rente aos 30); a poça assenta no fim da descida
