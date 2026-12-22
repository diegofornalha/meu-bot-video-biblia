// ═════════ [135] posições, poses e efeitos: a RUA de 110/119/124/129 (x = 1600), a muralha longa com o PORTÃO ao fundo (a porta da cidade de Naim; a PEDRA de
//   Cesareia de 124/129 fica ESCONDIDA nesta história) ═════════
// A câmera olha sempre para −z (a muralha ao fundo). O CORTEJO sai da cidade e anda para a DIREITA (+x); Jesus, os discípulos e a "galera" chegam pela direita
//   andando para a ESQUERDA (−x, para a porta da cidade, como em 124/129). Todos os planos usam UMA linha do tempo (ONDE): ninguém pula de lugar entre um plano e outro.
// A PADIOLA (o catre 2D de 105, com varas longas) anda na linha z = 0; os dois CARREGADORES ficam FORA das pontas das varas (x ±1,62, z +0,1: seguram as pontas;
//   o tampo e o jovem ficam livres); a VIÚVA anda do lado de LÁ, à esquerda do meio (−0,70); Jesus para do lado de lá, à direita do meio (+0,70). O jovem senta
//   girando no QUADRIL, no MEIO da padiola: ninguém a menos de 0,7 m do meio, para a cabeça dele nunca cair sobre a de ninguém (regras 186/195).
const SEED135 = { jesus: 1, pedro: 11, d3: 17, viuva: 23, jovem: 29, am2: 31, homem: 37, a1: 41, velho: 43, am1: 47, anc1: 53, a2: 59, a3: 61 };
Object.assign(SEED, SEED135);
const JS = [RX + 2.6, -2.0];                  // onde Jesus PARA (o lado de lá da padiola, à direita do meio)
const JDX = 0.74;                              // Jesus em relação ao meio da padiola
const B1 = JS[0] - JDX;                        // o meio da padiola na 1ª parada (o cortejo para diante dele)
const T_S1 = 12.2;                             // a 1ª parada (a mãe chega diante de Jesus)
const T_R = 21.0, T_S2 = 22.2, DR = 0.75;    // "do nada": o cortejo volta a andar (20,85), Jesus vai junto com a mão na padiola e eles PARAM em 22,45 ("quem tá carregando para")
const B2 = B1 + DR;                            // o meio da padiola na parada final
const V_C = 0.62;                              // o passo do cortejo (m/s: ≥ 0,55, nada de andar no lugar)
const PAD_Y = 0.335;   // [135 retomada] 3 cm mais baixa: os braços dos carregadores RETOS até a ponta da vara (nada de cotovelo em "<")                           // a altura da borda de baixo do desenho da padiola (as varas na altura das mãos, v ≈ 590 dos carregadores)
// quem anda com a padiola, em relação ao meio dela (dx, z)
const OFF = { am2: [-1.32, 0.1], homem: [1.32, 0.1], viuva: [-0.74, -2.0], a1: [0.0, -4.8], velho: [-3.6, -1.0] };   // [135 rev. 1] a1 e o velho logo atrás da padiola (o cortejo INTEIRO cabe no 05)
const CORTEJO = Object.keys(OFF);
const AM2_ALTO = [-1.37, -0.03], emAlto = tt => tt < 3.55 || (tt >= 17.90 && tt < 20.70);   // [135 retomada] no 01 e no 07 (câmera do ALTO, 3,2 m) a ponta da vara projeta mais alto no cartão de am2: ele anda 5 cm mais para fora e 13 cm mais perto da vara (a troca cai nos cortes 01→02, 06→07 e 07→08) e o braço da vara fica RETO (nada de "<")
// os de Jesus (param atrás dele, à direita: longe da ponta da vara de cá)
const F03 = 0.86;   // [135 retomada] 03: Jesus, Pedro e d3 lado a lado (0,86 m entre eles); a GALERA (a2, am1 e anc1) vem 8 a 9,5 m ATRÁS, nos VÃOS da tela (a2 entre Jesus e
//   Pedro, am1 entre Pedro e d3, anc1 depois de d3): com a câmera alta ela sobe na tela, menor, inteira e longe das cabeças da frente (lugares medidos na tela do 03)
const GJ = { jesus: JS, pedro: [JS[0] + F03, -2.15], d3: [JS[0] + 2 * F03, -2.05], a2: [JS[0] - 0.006, -10.0], am1: [JS[0] + 1.601, -10.3], anc1: [JS[0] + 3.491, -11.5] };
// (12,6–13,9: quando o cortejo chega, os de Jesus ABREM ESPAÇO, 0,75 m para a direita, fora do quadro do 05: a frente da padiola e homem param onde eles estavam)
const ABRE = [11.2, 12.3, 0], ABRE_T0 = { pedro: 10.6, d3: 10.65, am1: 10.6, anc1: 10.7, a2: 10.65 };   // [135 retomada] cada um começa a abrir espaço 0,15 s depois de parar (CHEGA)
// [135 rev. 1] cada um abre espaço para um lado diferente (dx, dz): no fim (12) os de Jesus ficam em GRUPO, em três profundidades (nada de fila)
const FIM_ABRE = { pedro: [2.6, -2.4], d3: [3.1, -1.9], am1: [2.75, -3.3], anc1: [3.6, -3.0], a2: [2.2, -4.0] };   // [135 retomada] onde cada um PARA depois de abrir espaço (x em relação a JS; os MESMOS lugares finais de antes)
const ABRE_K = Object.fromEntries(Object.entries(FIM_ABRE).map(([k, [x, z]]) => [k, [JS[0] + x - GJ[k][0], z - GJ[k][1]]]));   // (11,2–12,3, no 04) ABREM ESPAÇO para o cortejo, para FORA dos planos abertos 05/08
const ABRE_T1 = Object.fromEntries(['a2', 'am1', 'anc1'].map(k => [k, ABRE_T0[k] + Math.hypot(...ABRE_K[k]) / 0.9]));   // [135 retomada] a galera, que vinha 8–9,5 m atrás, anda até o lugar dela a 0,9 m/s, fora dos quadros (chega antes de 21,0)
const FASE = { jesus: 0, pedro: 1.3, d3: 2.1, am1: 0.7, anc1: 2.6, am2: 0.4, homem: 1.9, viuva: 1.1, a1: 2.4, velho: 0.9, jovem: 1.6, a2: 0.2, a3: 1.4 };
// o andar: a amplitude da passada nasce e morre com 'anda' (sin(walk) = anda·sin(fase): as pernas se juntam, nada de parar no meio do passo: regra 2)
const andaK = (t, ph, anda) => anda > 0.001 ? { walk: Math.asin(clamp(anda * Math.sin(t * 9 + ph), -1, 1)), bob: -Math.abs(Math.sin(t * 9 + ph)) * 0.012 * anda } : {};
// o quanto alguém andou (m) entre t0 e t1, com a velocidade v (de 129): começa a 0,55 m/s e chega a v em 0,3 s; nos últimos 0,4 s freia até 0,55 m/s e PARA em t1
function andou(t, t0, t1, v) { if (t <= t0) return 0; const T = Math.min(t, t1) - t0, D = t1 - t0, n = 48; let s = 0;
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n * T, up = 0.55 + (v - 0.55) * clamp(u / 0.3), dn = 0.55 + (v - 0.55) * clamp((D - u) / 0.4); s += Math.min(up, dn) * T / n; } return s; }
const andouK = (t, t0, t1) => t <= t0 || t >= t1 ? 0 : ease(t, t0, t0 + 0.25) * (1 - ease(t, t1 - 0.36, t1));
const vPara = (D, T) => { const a = andou(T, 0, T, 0.55), b = andou(T, 0, T, 1.55); return 0.55 + (D - a) / (b - a); };
function passa(t, t0, t1, A, B) { const D = Math.hypot(B[0] - A[0], B[1] - A[1]); if (D < 1e-6) return { p: A, k: 0 }; const s = andou(t, t0, t1, vPara(D, t1 - t0)) / D;
  return { p: [A[0] + (B[0] - A[0]) * s, A[1] + (B[1] - A[1]) * s], k: andouK(t, t0, t1) }; }
const _parado = p => ({ p, k: 0 });
// ——— o MEIO DA PADIOLA a cada instante: anda a V_C desde antes do vídeo, para em T_S1 (B1), volta a andar em T_R e para de vez em T_S2 (B2) ———
function padX(t) { if (TESTE === 'padiolaAnda' && t > 30.0) return B2 + 0.05 * (t - 30.0);   // (o caso padiolaAnda: a padiola volta a andar depois de "para")
  if (t < T_S1) return B1 - (andou(T_S1, -3, T_S1, V_C) - andou(t, -3, T_S1, V_C)); if (t < T_R) return B1; return B1 + andou(t, T_R, T_S2, vPara(DR, T_S2 - T_R)); }
const padK = t => t < T_S1 ? andouK(t, -3, T_S1) : andouK(t, T_R, T_S2);
// ——— a chegada de Jesus e dos seus: andam para −x a 0,8 m/s e PARAM no lugar (paradas diferentes, nada de fileira) ———
const CHEGA = { jesus: [-1.0, 10.45, 0.8], pedro: [-1.0, 10.45, 0.8], d3: [-1.0, 10.45, 0.8], am1: [-1.0, 10.45, 0.8], anc1: [-1.0, 10.45, 0.8], a2: [-1.0, 10.45, 0.8] };   // [135 retomada] os seis param JUNTOS (a galera, nos vãos entre os da frente, não escorrega para trás deles na freada)
// ——— o fim (17) [135 retomada]: ninguém parte (a narração não fala em partida); o 17 é o PLANO DE CONJUNTO da rua (regras 113/156): durante o 15 (no monte, fora
//      desta rua) quem foi visto aqui anda até o seu lugar do fim, em volta da mãe, do filho e de Jesus, e a padiola vazia fica no chão, com os carregadores ———
const L17 = { am2: [-1.4, 1.2], homem: [1.4, 1.2], am1: [-2.0, -4.5], a2: [0.56, -4.5], anc1: [1.53, -4.5], pedro: [2.5, -4.5], velho: [-3.15, -9.0], a1: [1.49, -9.0], d3: [2.8, -9.0] };   // (x em relação a B2)
//   (a câmera do 17 é alta: a fileira de z −4,5 fica NOS VÃOS entre as cabeças da mãe, do filho e de Jesus; a de z −9, nos vãos da outra; os carregadores, mais à frente)
const T_L17 = { am2: 36.2, homem: 36.2, a1: 41.3, velho: 41.3, pedro: 43.3, d3: 43.3, am1: 43.3, anc1: 43.3, a2: 43.3 }, V_L17 = 1.0, T_L17_FIM = 49.5;   // cada um sai depois do ÚLTIMO plano em que aparece (11, 13 ou 14), anda a 1,0 m/s (ou mais depressa, se precisar) e chega antes do 17
// ——— o JOVEM de pé (do 12 em diante): desceu da padiola para o lado de lá, entre a mãe e Jesus ———
const JOV = [B2, -1.5];
const J_SENT = [B2 + 0.12, -0.10], T_SOBE = [33.15, 33.55], T_RECUA = [33.20, 33.95];   // [135 · revisão 2] o 11 começa com o jovem SENTADO no tampo (o quadril no pivô do desenho do 10, 0,12 m à direita do meio, logo ATRÁS do plano da padiola: a tábua cobre do quadril para baixo); ele SE LEVANTA (33,15–33,55) e recua 1,4 m até o lugar de pé (33,20–33,95), antes de Jesus pegar a mão dele
// [135 rev. 1] durante o 09/10/11 (fora do quadro) a gente de Jesus se ESPALHA para ver de perto: três profundidades, nada de fila (o 12 mostra os cinco inteiros)
const A1_13 = [-2.75, -1.6];   // a1, do 09 em diante: junto do velho (o 13 mostra os dois)
const T_R12 = [25.0, 27.6], R12 = { am1: [2.15, -3.0], pedro: [2.9, -1.4], anc1: [3.44, -3.1], d3: [4.1, -1.3], a2: [4.85, -2.9] };   // (no meio, entre a mãe e Jesus: ele desce da padiola para o lado de lá)
// [135 rev. 1] quando ele desce da padiola (fim do 10), a MÃE e JESUS dão o PASSO até ele: de z −2,0 a z −1,3 (0,7 m em 1,1 s, a pé: ninguém toca de trás, lição 042)
const T_PA = 33.1, T_PB = 34.0, V_PERTO = vPara(0.8, T_PB - T_PA);
const perto = (tt, P, sx) => { if (tt <= T_PA) return { p: P, k: 0 }; const d = andou(tt, T_PA, T_PB, V_PERTO); return { p: [P[0] + sx * 0.1 * d / 0.8, P[1] + d], k: andouK(tt, T_PA, T_PB) }; };   // (um pouco para fora: 10 cm, a cabeça dele no meio, com vão)
const T_JUNTA = 33.10, JUNTA = 0.0;   // [135] do 11 em diante (o jovem já de pé) a mãe e Jesus estão 14 cm mais perto dele (o corte 10 → 11 esconde o passo)   // (a mãe e Jesus 10 cm à frente dele, z −0,80: quem toca fica à frente, lição 042)
function ONDE(k, tt) {
  if (L17[k] && tt > T_L17[k]) { const t0 = T_L17[k], A = ONDE0(k, t0).p, R = [B2 + L17[k][0], L17[k][1]], L = Math.max(1e-6, Math.hypot(R[0] - A[0], R[1] - A[1])), t1 = Math.min(T_L17_FIM, t0 + L / V_L17), d = andou(tt, t0, t1, vPara(L, t1 - t0));
    return { p: [A[0] + (R[0] - A[0]) * d / L, A[1] + (R[1] - A[1]) * d / L], k: andouK(tt, t0, t1) }; }
  return ONDE0(k, tt); }
function ONDE0(k, tt) {
  if (OFF[k]) { const x = padX(tt), [dx, z] = k === 'am2' && emAlto(tt) ? AM2_ALTO : OFF[k];
    if (k === 'viuva' && tt > T_PA) return perto(tt, [x + dx, z], -1);
    if (k === 'a1' && tt > T_R12[0]) { const A = [x + dx, z], R = [B2 + A1_13[0], A1_13[1]], L = Math.hypot(R[0] - A[0], R[1] - A[1]), d = andou(tt, T_R12[0], T_R12[1], vPara(L, T_R12[1] - T_R12[0]));
      return { p: [A[0] + (R[0] - A[0]) * d / L, A[1] + (R[1] - A[1]) * d / L], k: andouK(tt, T_R12[0], T_R12[1]) }; }   // (a1 vai para junto do velho, fora do quadro, no 09)
    const a1x = k === 'a1' ? A1_DX * (1 - ease(tt, 7.0, 12.0)) : 0;   // [135 retomada] a1 anda 20 cm mais à direita no 01/02 (do alto ela caía logo acima da mãe) e volta ao meio enquanto andam, fora do quadro
    return { p: [x + dx + a1x + (k === 'viuva' && tt >= T_JUNTA ? JUNTA : 0), z], k: padK(tt) }; }
  if (k === 'jovem') { if (tt < T_RECUA[0]) return _parado(J_SENT); if (tt >= T_RECUA[1]) return _parado(JOV);   // [135 · revisão 2] no 11 ele começa SENTADO no tampo (onde o 10 acabou) e recua até o lugar de pé, atrás da padiola
    const L = Math.hypot(JOV[0] - J_SENT[0], JOV[1] - J_SENT[1]), d = andou(tt, T_RECUA[0], T_RECUA[1], vPara(L, T_RECUA[1] - T_RECUA[0]));
    return { p: [J_SENT[0] + (JOV[0] - J_SENT[0]) * d / L, J_SENT[1] + (JOV[1] - J_SENT[1]) * d / L], k: andouK(tt, T_RECUA[0], T_RECUA[1]) }; }
  if (k === 'a3') return CORRE(k, tt);
  const G = GJ[k]; if (!G) return _parado([0, 0]);
  const [a, b, v] = CHEGA[k];
  if (tt < b) { const f = andou(b, a, b, v) - andou(tt, a, b, v); return { p: [G[0] + f, G[1]], k: andouK(tt, a, b) }; }
  if (k === 'jesus') { if (tt < T_R) return _parado(G); if (tt < T_S2) return { p: [padX(tt) + JDX, G[1]], k: padK(tt) };
    const J2 = tt > T_PA ? perto(tt, [B2 + JDX, G[1]], 1).p : [B2 + JDX, G[1]]; return tt > T_PA && tt < T_PB ? perto(tt, [B2 + JDX, G[1]], 1) : _parado(J2); }
  // (os outros de Jesus andam JUNTO quando o cortejo volta a andar: a mesma distância até homem, nada de cabeça sobre cabeça)
  const ab = passa(tt, ABRE_T0[k] || ABRE[0], ABRE_T1[k] || ABRE[1], [0, 0], ABRE_K[k] || [ABRE[2], 0]), G2 = [G[0] + ab.p[0] + (padX(Math.min(tt, T_S2 + 1)) - B1) * (tt >= T_R ? 1 : 0), G[1] + ab.p[1]];
  if (R12[k] && tt > T_R12[0]) { const R = [B2 + R12[k][0], R12[k][1]], L = Math.hypot(R[0] - G2[0], R[1] - G2[1]), d = andou(tt, T_R12[0], T_R12[1], vPara(L, T_R12[1] - T_R12[0])), Q = [G2[0] + (R[0] - G2[0]) * d / L, G2[1] + (R[1] - G2[1]) * d / L];
    return { p: Q, k: andouK(tt, T_R12[0], T_R12[1]) }; }
  if (tt >= T_R && tt < T_S2) return { p: G2, k: padK(tt) };
  if (ab.k > 0) return { p: G2, k: ab.k };
  return _parado(G2); }
const ONDEp = (k, tt) => ONDE(k, tt).p;
const ando = (k, t) => andaK(t, FASE[k] || 0, ONDE(k, t).k);
// ——— a ESTRADA da Judeia (15): o MONTE de 091/099 (x = 0: capim, oliveiras, a aldeia ao longe). a3 vai a passo rápido (NOT_V = 1 m/s, o andar de sempre: nada de
//     corrida desenhada) para a DIREITA e para o FUNDO, levando a notícia ———
const NOT_V = TESTE === 'correDevagar' ? 0.78 : 1.0;   // (o caso correDevagar: 0,78 m/s, no LIMITE de 0,8)
// [135 · revisão 2] a3 SAI da frente à esquerda para o FUNDO à direita (vindo para a câmera ele lia "chegando"; a câmera fixa: na tela anda ≥ 1/3 da largura); NOT_V é a velocidade no chão
const CORRE_A = [MX - 0.2, -0.5], CORRE_B = [MX + 0.8, -3.3];
function CORRE(k, tt) { const L = Math.hypot(CORRE_B[0] - CORRE_A[0], CORRE_B[1] - CORRE_A[1]), s = NOT_V * (tt - 43.2) / L; return { p: [CORRE_A[0] + (CORRE_B[0] - CORRE_A[0]) * s, CORRE_A[1] + (CORRE_B[1] - CORRE_A[1]) * s], k: 1 }; }
// ——— poses (todas de base aprovada: ikBaixo/ikRamo com o cotovelo BAIXO; palma PARA CIMA nas falas: regras 58/75) ———
const FALA_JD = { ...SOLTO_O, ...ikBaixo(1, 480, 515), concha: 'd' };     // a palma DIREITA para cima, para quem está à direita (de 129)
const FALA_JE = { ...SOLTO_O, ...ikBaixo(-1, 108, 565), concha: 'e' };    // a palma ESQUERDA para cima, para quem está à esquerda (o espelho do FALA_JD)
const arco = (A, B, k) => { k = clamp(k); const o = { ...(k > 0.5 ? B : A) }; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n], B[n], k); return o; };   // gira os ângulos (não a mão em reta)
const angCam = () => Math.atan2(cam.position.y - _alvo.y, Math.hypot(cam.position.x - _alvo.x, cam.position.z - _alvo.z)) * 180 / Math.PI;
// a PADIOLA posta no lugar do instante (o ponto de baixo do desenho no meio dela; o desenho vira para a câmera)
const PAD_CHAO = -0.243, T_CHAO = 24.2;   // [135 rev. 1] a padiola é posta no chão no 09 (fora do quadro), depois de "para": o jovem senta nela já no chão   // (do 11 em diante) a padiola vazia POSTA NO CHÃO: o pé das varas no chão (o vão transparente de baixo do desenho fica sob o chão)
const padP = (t, chao) => V3(padX(t), chao || t >= T_CHAO ? PAD_CHAO : PAD_Y, 0.0);
// as mãos dos carregadores nas PONTAS da vara da frente (am2: a direita na ponta esquerda; homem: a esquerda na ponta direita), pelo ramo baixo (regra 48)
function maosVara() { const PE = ptAdereco(CAMA2D, ...VARA_E), PD = ptAdereco(CAMA2D, ...VARA_D); return { am2: { ...SOLTO_O, ...maoNoB('am2', 1, PE) }, homem: { ...SOLTO_O, ...maoNoB('homem', -1, PD) }, PE, PD }; }
// estado das regras próprias [135] (zerado a cada quadro no render)
let _padiola = null, _encosta = null, _luzJovem = null, _maosDadas = null, _senta = null, _corre = null, _temor = null;
// (o estado de 129/110 que a auditoria herdada lê: zerado no render)
let _naoConta = null, _luzPai = null, _serioJ = null, _metafora = false, _moedas = null, _anda = null, _maoBraco = null, _recua = null, _segue = null;
let _clamor = null, _silencio = null, _despacha = null, _ajoelha = null, _curada = null, _fe = null;
const T_LARGA = 99;   // (as moedas de 129 não caem nesta história)

// ═════════ [135 rev. 1] os enquadramentos (x em relação ao meio da padiola / a Jesus / ao monte; D = distância da câmera ao alvo; DY = altura da câmera acima do alvo) ═════════
const X05 = 0.0, D05 = 10.5, DY05 = 2.3;      // 05: a padiola INTEIRA com os dois carregadores (as pontas das varas a ≥ 5% das bordas)
const D06 = 5.45, DY08A = 1.25;                // 06 e 08a: o quadro da mãe, do jovem e de Jesus (as pontas das varas, a 1,10 m do meio, ficam FORA: meia largura de 1,0 m)
const X08B = 0.0, YAW08B = 0, D08B = 10.3, DY08B = 2.3;   // 08b: a padiola INTEIRA de novo, com os dois carregadores que PARAM (regra 62)
const ENCOSTA_PX = [2100, 1190], ENCOSTA_PXB = [2160, 1190];   // [135 retomada] 08a / 08b: onde a mão de Jesus pousa (px do desenho): a mão INTEIRA por cima da borda de LÁ do tampo (o
//   toque à vista: V14b), no mesmo ponto do CORPO dele nos dois planos (u ≈ 300 e 281: regra 81); o cotovelo nunca para fora (regra 4)
const X10 = 0.0, Y10 = 0.6, D10 = 5.3, DY10 = 2.6;   // 10: o INSERT BAIXO da padiola no chão (o tampo inteiro a ≥ 5% das bordas)
const ERGUE = [32.3, 32.9];                   // 10: o jovem desce da padiola (fica de pé atrás dela)
const X11 = 0.0, YAW11 = 4, D11 = 8.4, DY11 = 0.6, Z11 = -1.3;   // 11: [135 · revisão 2] mais ABERTO e mais BAIXO que o 10 (8,4 m e 0,6 m de altura, contra 5,3 m e 2,6 m: a mãe e Jesus menores, o muro e o céu atrás; regra 78) e 4° pela direita: o jovem, sentado no tampo e se levantando, fica no vão entre a mãe e Jesus (com 3° a cabeça dele encosta na de Jesus; com 5,5°, na da mãe)
const J11 = JOV;                               // 11: o jovem de pé atrás da padiola, aonde chega depois de se levantar (T_RECUA)
const J2X = B2 + JDX;                          // onde Jesus fica do 08 ao 17
const MULT135 = ['pedro', 'd3', 'am1', 'anc1', 'a2'];   // 12: a multidão (cinco, em três profundidades)
const X12 = 2.8, Z12 = -2.1, D12 = 8.9, DY12 = 3.4;
const X13 = -3.15, X14 = 2.76, Z14 = -1.35, D14 = 6.3, YAW14 = 20;
const X15 = 0.1, Z15 = -1.0, D15 = 5.5, DY15 = 0.5;   // 15: a câmera FIXA na estrada ([135 · revisão 2] 5,5 m: indo para o fundo ele acaba com 28% da altura, não menos)
const X17 = 0.0, Z17 = -2.5, D17 = 12.5, DY17 = 6.0, F17 = 40;   // [135 retomada] 17: a câmera FIXA da rua, ALTA e aberta (o plano de conjunto: todos os vistos aqui e a padiola vazia)
const RUA17 = ['jesus', 'viuva', 'am2', 'homem', 'pedro', 'd3', 'am1', 'anc1', 'a2', 'a1', 'velho'];   // (+ o jovem, posto à parte): TODOS os vistos nesta rua, do 01 ao 16
const A17 = 0.12;   // [135 retomada] o plano de conjunto final NÃO tem verbo de ação ("de verdade, bem ali, no meio da rua"): a mãe e o filho na base dos planos finais abertos (o 24 da v110: 0,12)
OLHOS_FALA.assombro = 'perplexo';              // [135 rev. 1] a1 fala com assombro no 13: os olhos do perplexo nas duas bocas ("O" e fechada)
const CF03 = 0.98, YAW03 = 0, D03 = 7.4, DY03 = 3.0, X03 = 0.91, N03 = 6;   // [135 retomada] 03: de FRENTE e do alto, acompanhando a 0,98 da velocidade deles (W1: nunca mais rápida); Jesus, Pedro e d3 ≥ 25%, os seis inteiros
let _fimLugar = null;                          // [135 retomada] (V16) o último plano de um lugar: quem foi visto ali
let _padInteira = false;                       // (regra 62) o plano mostra a padiola INTEIRA: as duas pontas das varas a ≥ 5% das bordas
const DY01 = 3.2, DY02 = 2.0, DY07 = 3.2, YAW01 = 0, YAW07 = 0;   // [135 retomada] 01/07 do ALTO (3,2 m) e 02 a 2,0 m: a1 anda 20 cm mais à direita (A1_DX) e não cai logo acima da cabeça da mãe (regras 117/186)
const ESC_CARREG = 1.06;
const VLU = [281, 319], VLV = 680;
const D02 = 7.6, D01 = 6.0, D07 = 5.75, A1_DX = 0.2, SOBE02 = 0.5;
