// ═════════ [146] lugares, posições, poses e estado (Ezequiel 18,25-28: O CAMINHO) ═════════
// (regra 191: nenhum desenho novo) a PRAÇA DO MERCADO de 107/142 (x = 800: as bancas, a muralha ao fundo; a fonte escondida) e o CAMINHO fora da cidade de 142
//   (o capim e os morros de 081/132; os trechos da ESTRADA de terra de 091/132, cada um girado no chão e 6 mm mais alto que o anterior: regra 49):
//   um trecho RETO que termina na LUZ (à esquerda) e o caminho TORTO que sai dele (a bifurcação) e serpenteia em zigue-zague para o fundo à direita.
// A LUZ do Senhor é a PRESENÇA no chão de 122/142 (o feixe aprovado que desce de FORA do quadro até a POÇA; nunca disco, a mesma no mesmo lugar em todos os planos de
//   cada lugar: regra 61) — na praça (LUZ_P) e na ponta do caminho reto (LUZ_E).
const CWX = 3200, CWZ = 0;   // o CAMINHO fora da cidade (longe de tudo)
// o CAMINHO em "Y" visto da bifurcação (o retrato vertical pede PROFUNDIDADE: as duas sendas sobem pela tela): o caminho RETO sobe em linha reta, um pouco para a
//   esquerda, até a LUZ lá no fundo; o caminho TORTO sai da bifurcação para a direita e sobe em zigue-zague (curvas de ~70°), para longe dela (a revisão de 142
//   achou o caminho de lá "reto": aqui as voltas ficam à vista de frente)
const BIF = [CWX, 0];
const RETO_A = [CWX + 1.4, 7.0], RETO_B = [CWX - 2.8, -14.0];   // a reta (passa pela bifurcação)
const RETO_DIR = (() => { const dx = RETO_B[0] - BIF[0], dz = RETO_B[1] - BIF[1], n = Math.hypot(dx, dz); return [dx / n, dz / n]; })();
const CAM_PTS = [BIF, [CWX + 2.4, -2.4], [CWX + 1.0, -4.4], [CWX + 2.6, -6.2], [CWX + 1.2, -8.4], [CWX + 3.0, -10.6], [CWX + 1.8, -13.0], [CWX + 3.4, -16.0], [CWX + 2.6, -21.0]];
const CAM_SEG = [];
{ add(scene, new THREE.Mesh(box(110, 0.06, 110), toon('#ffffff', { map: capim('#9aae5a', 40) })), CWX, 0, CWZ - 10, 0);   // o CAPIM do monte (de 081)
  { const [x0, z0] = RETO_A, [x1, z1] = RETO_B, L = Math.hypot(x1 - x0, z1 - z0) + 1.0, G = new THREE.Group(), m = estrada(-L / 2, L / 2, 0, 1.7); scene.remove(m); m.position.y = 0.036; G.add(m);
    G.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2); G.rotation.y = -Math.atan2(z1 - z0, x1 - x0); scene.add(G); CAM_SEG.push(G); }
  for (let i = 0; i < CAM_PTS.length - 1; i++) { const [x0, z0] = CAM_PTS[i], [x1, z1] = CAM_PTS[i + 1], L = Math.hypot(x1 - x0, z1 - z0) + 1.2, G = new THREE.Group();
    const m = estrada(-L / 2, L / 2, 0, 1.4); scene.remove(m); m.position.y = 0.042 + 0.006 * i; G.add(m);
    G.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2); G.rotation.y = -Math.atan2(z1 - z0, x1 - x0); scene.add(G); CAM_SEG.push(G); }
  morros(CWX, -90, 6, 190); morros(CWX + 10, 75, 6, 190); }
const CAM_LEN = (() => { const o = [0]; for (let i = 1; i < CAM_PTS.length; i++) o.push(o[i - 1] + Math.hypot(CAM_PTS[i][0] - CAM_PTS[i - 1][0], CAM_PTS[i][1] - CAM_PTS[i - 1][1])); return o; })();
// o ponto do caminho TORTO a s metros da bifurcação; s < 0 = no caminho RETO, |s| metros da bifurcação na direção da luz
function noCaminho(s) { if (s < 0) return [BIF[0] - s * RETO_DIR[0], BIF[1] - s * RETO_DIR[1]];
  for (let i = 1; i < CAM_PTS.length; i++) if (s <= CAM_LEN[i] || i === CAM_PTS.length - 1) { const k = (s - CAM_LEN[i - 1]) / (CAM_LEN[i] - CAM_LEN[i - 1]), [x0, z0] = CAM_PTS[i - 1], [x1, z1] = CAM_PTS[i]; return [lerp(x0, x1, k), lerp(z0, z1, k)]; } }
// ——— posições ———
// a PRAÇA: o POVO num ARCO aberto (cada um de frente para Ezequiel, à direita; ninguém atrás de ninguém: o vão de 1,0 m e a mesma fileira, regras 117/186);
//   EZEQUIEL à direita; a LUZ do Senhor atrás, entre o povo e Ezequiel, mais para o fundo (longe do portão da muralha, que fica em AX)
const SX146 = 13.0;   // 13 m à direita do portão da muralha (em AX): o vão escuro do portão nunca entra num quadro da praça (a revisão de 142: "portão colado à luz")
const B146 = AX + SX146;
const LUZ_P = V3(B146 + 1.95, 1.06, -7.0);   // a luz FUNDA, atrás, à DIREITA do povo, entre ele e Ezequiel (o povo fica de um lado dela, Ezequiel do outro: nenhuma cabeça na frente da coluna, F1/L2)
// [v147 · revisão 1 · regras 50/41/80] o povo um pouco mais JUNTO (0,80 e 0,75 m entre vizinhos, eram 1,05) e em DIAGONAL (pv2 0,4 m atrás de cort1, cort2 0,4 m
//   à frente: as cabeças não se encostam nas câmeras da direita, regra 195): com ele a ≥ 25% da altura, só assim a COLUNA cabe no MESMO quadro do 20 (à direita de
//   pv2, a ≥ 15% da borda e a ≥ 1% da cabeça dela) — a mesma praça em todos os planos (regra 61)
const POVO = { cort2: [B146 - 0.75, 0.3], cort1: [B146 + 0.05, -0.1], pv2: [B146 + 0.80, -0.5] };
const PK = ['cort2', 'cort1', 'pv2'];   // (pv4, de cílios, saiu: o 'serenoN' dela vira 'alegre' com a bochecha rosada — a lição dos revisores)
const EZP = [B146 + 2.68, 0.25];                              // EZEQUIEL na praça (à direita do povo)
const S_LUZ = -13.0;                                           // a luz no FIM do caminho reto (s da reta), a poça em cima da estrada
const LUZ_E = (() => { const [x, z] = noCaminho(S_LUZ); return V3(x, 1.06, z - 0.5); })();
const SEED146 = { ezequiel: 3, homem: 5, impio: 9, cort1: 33, pv2: 45, cort2: 21 };
Object.assign(SEED, SEED146);
// ——— poses [146] (todas de poses já aprovadas) ———
const FALA_D = { ...SOLTO_O, ...ikBaixo(1, 470, 610), concha: 'd' };      // a palma PARA CIMA estendida para quem está à direita (de 127/132/142, aprovado)
const FALA_E = { ...SOLTO_O, ...ikBaixo(-1, 130, 610), concha: 'e' };     // … à esquerda
const SERIO = PERG2;                                                    // as duas palmas abertas para cima ao lado do quadril (122/127/132/142)
// o DEDO apontado SEM raiva (pedido): o braço da frente DOBRADO (cotovelo abaixo do ombro, junto do corpo), a mão à altura do peito, para a frente e para o lado do
//   alvo — nunca a barra horizontal de braço esticado (o APONTA de 107) nem o dedo erguido junto da cabeça (regras 3/173/183)
const DEDO_D = { ...SOLTO_O, ...ikRamo(1, 520, 545, -1), dedo: true };
// estado das regras próprias [146] (zerado a cada quadro no render)
let _ergue146 = null, _volta146 = null, _alivio146 = null, _pera146 = null, _dedo146 = null, _longe146 = null, _novo146 = null;
// [142 · regras 68/156] as BANCAS da praça (de 107) só aparecem INTEIRAS (decidido com a câmera do 1º, do meio e do último quadro: regra 26)
const BANCA_PECAS = [VC, MC].map(C => BANCAS.children.filter(m => Math.abs(m.position.x - C.x) < 1.2));
const _bancaCache = {};
function bancasDoPlano() { BANCAS.visible = true; const key = _cena;
  if (!_bancaCache[key]) { const fora = new Set(); BANCAS.children.forEach(m => m.visible = true);
    for (const tt of [_camSpec.a, (_camSpec.a + _camSpec.b) / 2, _camSpec.b - 1e-3]) { _camSpec.f(tt); BANCA_PECAS.forEach((ps, i) => { if (ps.some(m => cortado(m))) fora.add(i); }); }
    _camSpec.f(_t); _bancaCache[key] = fora; }
  BANCA_PECAS.forEach((ps, i) => ps.forEach(m => m.visible = !_bancaCache[key].has(i))); }
// [142 · regras 26/41/61] a COLUNA de luz é desenhada no plano só se o eixo dela cai DENTRO do quadro (|x| < 1,25 em NDC, na altura do peito, à frente da câmera) em algum
//   dos três quadros de amostra do plano; senão fica fora inteira (a poça, no chão, fica sempre: a luz é do lugar). Decidido por PLANO, nunca por quadro (regra 26)
const _luzCache = {};
function luzNoPlano(P) { const key = _cena + '|' + P.x.toFixed(2); if (!(key in _luzCache)) { let den = false;
    for (const tt of [_camSpec.a, (_camSpec.a + _camSpec.b) / 2, _camSpec.b - 1e-3]) { _camSpec.f(tt); const q = proj(P.x, P.y, P.z); if (q[2] < 1 && Math.abs(q[0]) < 1.25) den = true; }
    _camSpec.f(_t); _luzCache[key] = den; } return _luzCache[key]; }
const IMP_A146 = noCaminho(7.4), IMP_B146 = noCaminho(-3.0);   // [146] os pontos do ímpio no 11/12 e no 13 (os mesmos do render), para os casos de teste

// [v147 · revisão 1 · regra 103] a COLUNA desce até a POÇA: o apoio do feixe 0,5 m abaixo de LUZ_P (a peça mais baixa, de 3,2 m, chega ao chão; a AUDIT CB1 confere na tela)
const FEIXE_DY146 = 0.5;
// [v147 · revisão 1 · regras 61/103] o RIO de luz da praça (a mesma poça aprovada de mkPoca, alongada): da poça da BASE da coluna (LUZ_P) até os pés do povo.
//   C = a poça alongada (o eixo de LUZ_P para PES_P146); a ponta da frente avança com kc; A = a poça nos pés do povo, que cresce quando o rio chega (kc > 0,55)
const POCA_C = mkPoca();
const PES_P146 = V3(B146 + 0.05, 0, 0.1);   // o meio dos pés do povo (cort2, cort1, pv2)
function pocaRio146(C, A, kc, LZ = LUZ_P, PES = PES_P146) { const B0 = V3(LZ.x, 0, LZ.z + 0.1), F = B0.clone().lerp(PES, kc), D = F.clone().sub(B0), L = D.length();
  if (L > 0.05) { const M = B0.clone().add(F).multiplyScalar(0.5); C.position.set(M.x, 0.047, M.z); C.rotation.set(-Math.PI / 2, 0, Math.atan2(-D.z, D.x));
    C.scale.set((L / 2 + 0.6) / 0.75, 1.0 / 0.75, 1); C.visible = true; C.material.opacity = 0.62; }
  const ka = A ? clamp((kc - 0.55) / 0.45) : 0; if (ka > 0.01) { A.position.set(PES_P146.x, 0.046, PES_P146.z - 0.25); A.rotation.set(-Math.PI / 2, 0, 0); A.scale.set(0.6 + 2.0 * ka, 0.4 + 0.9 * ka, 1); A.visible = true; A.material.opacity = 0.6 * ka; } }
// [v147 · revisão 1] a câmera do 20 (alvo dx, alvo z, yaw, dist, dy, fov), FIXA: de frente, o povo inteiro (≥ 25%, a ≥ 5% das bordas) e a COLUNA dentro do quadro, à
//   direita de pv2 (≥ 15% da borda), com a poça da base à vista; Ezequiel fica fora, à direita
const CAM20 = [0.2, -1.05, 3.0, 10.75, 0.8, 36];
// [v147 · revisão 1] o fim do 24: onde o ímpio PARA no caminho reto (s); um pouco antes da poça (a base da coluna longe da cabeça dele na tela: regras 13/98)
const S_FIM24 = -10.3;
