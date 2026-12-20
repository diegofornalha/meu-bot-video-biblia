// ═════════ [142] lugares, posições, poses e estado (Isaías 55,6-9: BUSCAI O SENHOR) ═════════
// (regra 191: nenhum desenho novo) a PRAÇA DO MERCADO de Jerusalém de 107 (x = 800: as BANCAS, a muralha ao fundo; a fonte fica escondida) e o CAMINHO fora da
//   cidade: o chão de terra batida e os morros de 132 e o CAMINHO TORTO feito só de trechos da ESTRADA de terra de 091/132 (a mesma função estrada(), cada trecho
//   girado no chão e um pouco mais alto que o anterior: regra 49), que serpenteia e se afasta para o fundo à direita. Nenhum cenário, efeito ou desenho novo.
// A LUZ do Senhor é a PRESENÇA no chão de 122 (feixeChao: o feixe aprovado que desce de FORA do quadro até a POÇA no chão; nunca disco, nunca figura, a mesma
//   no mesmo lugar em todos os planos de cada lugar: regra 61) — na praça (LUZ_P) e na beira do caminho (LUZ_E).
const CWX = 3200, CWZ = 0;   // o CAMINHO fora da cidade (longe de tudo)
const _n0Cam = scene.children.length;
// os pontos do CAMINHO TORTO (x, z): começa junto da luz (esquerda, perto) e serpenteia para a direita e para o fundo
const CAM_PTS = [[CWX - 6.5, 1.2], [CWX - 2.6, 0.2], [CWX + 0.6, 0.9], [CWX + 3.4, -1.6], [CWX + 2.6, -6.0], [CWX + 6.2, -10.5], [CWX + 4.0, -16.5], [CWX + 9.0, -24.0]];
const CAM_SEG = [];
{ add(scene, new THREE.Mesh(box(110, 0.06, 110), toon('#ffffff', { map: capim('#9aae5a', 40) })), CWX, 0, CWZ - 10, 0);   // o CAPIM do monte (de 081): o caminho de terra se lê sobre ele
  for (let i = 0; i < CAM_PTS.length - 1; i++) { const [x0, z0] = CAM_PTS[i], [x1, z1] = CAM_PTS[i + 1], L = Math.hypot(x1 - x0, z1 - z0) + 1.2, G = new THREE.Group();
    const m = estrada(-L / 2, L / 2, 0, 1.9); scene.remove(m); m.position.y = 0.042 + 0.006 * i; G.add(m);   // (cada trecho 6 mm acima do anterior: as pontas que se cruzam nunca ficam no mesmo plano, regra 49)
    G.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2); G.rotation.y = -Math.atan2(z1 - z0, x1 - x0); scene.add(G); CAM_SEG.push(G); }
  morros(CWX, -90, 6, 190); morros(CWX + 10, 75, 6, 190); }
// o ponto do caminho a s metros do começo (pela linha dos trechos)
const CAM_LEN = (() => { const o = [0]; for (let i = 1; i < CAM_PTS.length; i++) o.push(o[i - 1] + Math.hypot(CAM_PTS[i][0] - CAM_PTS[i - 1][0], CAM_PTS[i][1] - CAM_PTS[i - 1][1])); return o; })();
function noCaminho(s) { for (let i = 1; i < CAM_PTS.length; i++) if (s <= CAM_LEN[i] || i === CAM_PTS.length - 1) { const k = (s - CAM_LEN[i - 1]) / (CAM_LEN[i] - CAM_LEN[i - 1]), [x0, z0] = CAM_PTS[i - 1], [x1, z1] = CAM_PTS[i]; return [lerp(x0, x1, k), lerp(z0, z1, k)]; } }
// ——— posições ———
// a PRAÇA (de 107, o trecho aberto entre as duas bancas): a luz do Senhor NO MEIO, atrás; o POVO na frente dela, ocupado, cada um olhando para LONGE dela
const SX142 = 2.6;   // [revisão v143 r1 · regras 68/87/107] 2,6 m: o vão do portão fica a mais de 10% da largura do eixo da coluna em todos os planos da praça
//   // [142 · folha f2] a luz, o povo e o homem 1,2 m à DIREITA do portão da muralha (AX ± 1): a coluna não nasce do vão escuro do portão
const LUZ_P = V3(AX + 1.0 + SX142, 1.06, -5.5);                 // a luz FUNDA, atrás do povo, no vão entre cort1 e pv2 (nunca atrás de uma cabeça: F1/L2)
// [revisão v143 r2 · regras 113/156] "o povo" são SEIS, em três fileiras: o par da frente (cort1, pv2: o _foco) e quatro figurantes, os MESMOS em todos os planos abertos da praça
//   (homens do ELENCO, as peles distribuídas: vend b98a62, am2 b98a62, cort2 8a5a3e, merc e2b48c), ninguém com os pés sobre a cabeça de outro (PS1, regras 117/186)
const LX142 = AX + 1.0 + SX142;
// [revisão v143 r3 · B2] a GRADE 2×3 virou um grupo ESCALONADO: o lado direito 0,4 m mais perto da câmera que o esquerdo (as alturas na tela nunca se alinham em fileira),
//   x próprios; os pares que se sobrepõem na horizontal com ≥ 2,3 m de fundo entre si (PS1: os pés de quem está atrás ≥ 3% acima da cabeça da frente). A faixa do
//   meio fica VAZIA em todas as fileiras: a coluna de luz (no vão do par de trás) não pode cruzar a cabeça de ninguém na tela (L2/F1)
const FIG142 = { vend: [LX142 - 0.87, -2.55], am2: [LX142 + 0.80, -2.12], cort2: [LX142 - 0.79, 0.02], merc: [LX142 + 0.772, 0.45] };
const POVO = { cort1: [LX142 - 0.88, -5.25], pv2: [LX142 + 0.86, -4.83], ...FIG142 };
// [revisão v143 r3 · B2] o que cada um FAZ na feira (adereços desenhados JÁ APROVADOS, nenhum novo: a bolsinha de moedas, o fruto na mão, as moedas na palma de 107,
//   a cesta de pães no antebraço de 047, o pão na mão de 047): o mesmo em TODOS os planos da praça (ninguém larga nem ganha nada entre os planos)
const OCUP142 = {
  cort1: { ...SOLTO_O, cestaE: 3 },   // (cort1 tem BARBA: nada de mãos no peito junto dela, regra 199)
  vend: { ...SOLTO_O, bolsa: 'd' },   // a bolsinha de moedas na mão (as duas mãos no peito com um saco ou cesto dão PUNHOS EM W, B2b)
  am2: { ...SOLTO_O, ...ikBaixo(1, 485, 582), concha: 'd', moedas: 'd', moedasK: 1, segura: true },   // (o MOEDAS_D de 107 fazia o braço nascer do peito: regra 122/B)
  cort2: { ...SOLTO_O, fruta: 'd' },   // um fruto na mão
  merc: { ...SOLTO_O, paoMao: 'd' },
  pv2: {} };
// [revisão v143 r3 · B2] depois do chamado de Isaías (04) o povo se JUNTA do lado dele (à direita da luz): de 09 em diante (09, 10, 12, 15, 18) a mesma gente, na mesma
//   ordem e com os mesmos adereços, em duas colunas à DIREITA da luz — a luz fica na parte esquerda do quadro (≥ 15% da borda) e o 09 não repete o quadro do 01
const BX142 = [0.92, 1.76];   // o x das duas colunas (a partir da luz)
const POVO_B = { cort1: [LX142 + BX142[0], POVO.cort1[1]], vend: [LX142 + BX142[0], POVO.vend[1]], cort2: [LX142 + BX142[0], POVO.cort2[1]],
  pv2: [LX142 + BX142[1], POVO.pv2[1]], am2: [LX142 + BX142[1], POVO.am2[1]], merc: [LX142 + BX142[1], POVO.merc[1]] };
const POVO_K = Object.keys(POVO), N_POVO = 6;   // [revisão v143 r1 · regras 117/186] cort2 bem ao FUNDO e à direita: os pés dele nunca na cabeça de pv2 no 01   // cort2 mais ao FUNDO, à direita (figurante nos planos abertos)
const PK = ['cort1', 'pv2'];   // [revisão v143 r1 · regras 113/117/186] o POVO é sempre o mesmo par, em todos os planos (cort2 saiu: aparecia num plano e sumia no outro)
const ISP = [AX + 4.3 + SX142 - 1.2, 0.5];                       // ISAÍAS na praça (à direita do povo)
const HP = [AX + 1.0 + SX142 - 1.0, -1.9];   // [revisão v143 r3 · B1] 1,0 m à esquerda da luz: no 05 nada fica entre ele e ela   // [revisão v143 r2] à esquerda da coluna esquerda do povo (1,1 m de cort2)                        // o HOMEM na praça (à esquerda do povo): anda para a ESQUERDA (longe da luz) e PARA aqui
const LUZ_E = V3(CAM_PTS[0][0] + 1.5, 1.06, CAM_PTS[0][1] - 2.7);   // a luz na beira do CAMINHO (junto do começo dele, um pouco para o fundo)
const S_LUZ = 2.5;                                 // onde o homem chega no fim (s do caminho, à direita da luz)
const SEED142 = { isaias: 3, homem: 5, cort1: 33, pv2: 45, cort2: 63, vend: 71, am2: 83, merc: 97 };
Object.assign(SEED, SEED142);
// ——— poses [142] (todas de poses já aprovadas) ———
const FALA_D = { ...SOLTO_O, ...ikBaixo(1, 470, 610), concha: 'd' };      // a palma PARA CIMA estendida para quem está à direita (de 127/132, aprovado)
const FALA_E = { ...SOLTO_O, ...ikBaixo(-1, 130, 610), concha: 'e' };     // … à esquerda
const SERIO = PERG2;                                                    // "pera… mesmo depois de tudo?": as duas palmas abertas para cima ao lado do quadril (122/127/132)
// estado das regras próprias [142] (zerado a cada quadro no render)
let _ergue142 = null, _volta142 = null, _alivio142 = null, _pera142 = null, _povoLonge142 = null;
// [142 · regras 68/156] as BANCAS da praça (de 107) só aparecem INTEIRAS: cada banca (o balcão e o que está nele) cortada pela borda em algum momento do plano sai do plano
//   inteiro (decidido com a câmera do 1º, do meio e do último quadro, como as nuvens: regra 26)
const BANCA_PECAS = [VC, MC].map(C => BANCAS.children.filter(m => Math.abs(m.position.x - C.x) < 1.2));
const _bancaCache = {};
function bancasDoPlano() { BANCAS.visible = true; const key = _cena;
  if (!_bancaCache[key]) { const fora = new Set(); BANCAS.children.forEach(m => m.visible = true);
    for (const tt of [_camSpec.a, (_camSpec.a + _camSpec.b) / 2, _camSpec.b - 1e-3]) { _camSpec.f(tt); BANCA_PECAS.forEach((ps, i) => { if (ps.some(m => cortado(m))) fora.add(i); }); }
    _camSpec.f(_t); _bancaCache[key] = fora; }
  BANCA_PECAS.forEach((ps, i) => ps.forEach(m => m.visible = !_bancaCache[key].has(i))); }
// [142 · regras 26/41/61] a presença da praça é desenhada no plano só se o eixo dela cai DENTRO do quadro (|x| < 1,25 em NDC, na altura do peito) em algum dos três quadros
//   de amostra do plano; senão fica fora inteira (a auditoria da borda de 15% e do vão das cabeças confere o resto)
const _luzCache = {};
function luzNoPlano(P) { const key = _cena; if (!(key in _luzCache)) { let den = false;
    for (const tt of [_camSpec.a, (_camSpec.a + _camSpec.b) / 2, _camSpec.b - 1e-3]) { _camSpec.f(tt); const q = proj(P.x, P.y, P.z); if (q[2] < 1 && Math.abs(q[0]) < 1.25) den = true; }
    _camSpec.f(_t); _luzCache[key] = den; } return _luzCache[key]; }
const _foraCache = {};
function foraDoPlano(LL, posFn) { const key = _cena; if (!_foraCache[key]) { const fo = new Set(POVO_K);
    for (const tt of [_camSpec.a, (_camSpec.a + _camSpec.b) / 2, _camSpec.b - 1e-3]) { _camSpec.f(tt); const Rr = camR();
      for (const k of POVO_K) { const [x, z] = posFn ? posFn(k, tt) : LL[k]; for (const y of [0, 0.9, 1.9]) for (const s of [-0.42, 0, 0.42]) { const q = proj(x + Rr.x * s, y, z + Rr.z * s); if (q[2] < 1 && Math.abs(q[0]) <= 1.02 && Math.abs(q[1]) <= 1.02) fo.delete(k); } } }
    _camSpec.f(_t); _foraCache[key] = fo; } return _foraCache[key]; }
// [revisão v143 r2] a câmera do POVO (os planos abertos da praça: 01, 02, 09, 12): de LONGE e de CIMA (35°), lente fechada — as três fileiras separadas na tela
//   (os pés de quem está atrás acima da cabeça de quem está na frente), as seis pessoas ≥ 25% da altura, a luz no vão do meio; o alto do quadro é o chão da praça
const POVO_AL = [LX142, 0.85, -2.5];
const camPovo = (yaw, D, fov, dAl = [0, 0, 0], el = 40) => { const al = [POVO_AL[0] + dAl[0], POVO_AL[1] + dAl[1], POVO_AL[2] + dAl[2]], e = el * Math.PI / 180; return { P: pos(al, yaw, D * Math.cos(e), D * Math.sin(e)), al, fov }; };
