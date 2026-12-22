// ═════════ [173] Ezequiel 34,11-12.15-17: o PASTO, o REBANHO e a LUZ do Senhor que procura, livra, apascenta, cuida e julga ═════════
// Deus só como LUZ: a presença no chão aprovada de 122/142/146 (o FEIXE que desce de FORA do quadro até a POÇA, no MESMO lugar em todos os planos do pasto: regra 61).
//   O que a luz FAZ se vê pelo RIO de luz no chão (a poça alongada aprovada de 146, pocaRio) que sai da poça da base e CHEGA aos pés de cada ovelha (a luz TOCA quem
//   a recebe), nunca por uma mão nem por um pastor desenhado. Os rios correm em PROFUNDIDADE (na tela, na diagonal: nunca a cruz da regra 150).
// EZEQUIEL (o de 132/146) é quem leva a palavra ("aí ele chega e manda", como o Isaías de 142); o POVO (cort2, cort1, pv2 de 146) ouve. Nenhum cenário novo:
//   o capim, os morros, as pedras e os arbustos do motor (regra 191). As ovelhas são as de 043/070/115 (lança em nuvem, de PERFIL ou 3/4 na palavra: regra 186).
// Pelagem: TODOS os bichos claros (lã creme/branca, a MESMA cara média #7a6266): o lado julgado (a gorda, a forte, os carneiros, os bodes) nunca é o mais escuro (AUDIT PE1).
const QX = 5000;
{ add(scene, new THREE.Mesh(box(150, 0.06, 150), toon('#ffffff', { map: capim('#9aae5a', 52) })), QX, 0, -20, 0);   // o CAPIM do pasto (o de 081/146)
  morros(QX, -95, 6, 210); morros(QX + 6, 90, 6, 210); }
// o BARRANCO: duas PEDRAS e um arbusto à direita, perto (a ovelha perdida fica na frente deles, presa entre as pedras e o arbusto); outros arbustos e duas oliveiras longe
const PEDRAS173 = V3(QX + 3.4, 0, -2.6);
{ rocha(QX + 2.75, -2.1, 0.42, 1, 0.8); rocha(QX + 2.6, -3.3, 0.45, 2, 0.8); arbusto(QX + 3.2, -2.7, 0.85);
  arbusto(QX - 3.4, -9.5, 0.9); arbusto(QX + 6.8, -11.5, 1.0); rocha(QX + 7.5, -14.5, 0.7, 5, 0.8);
  }   // (sem oliveiras: o tronco caía atrás das cabeças nos planos 04 e 23, regras 109/174)
// a LUZ do Senhor no pasto (o mesmo lugar em todos os planos: regra 61)
const LUZ_Q = V3(QX + 2.6, 1.06, -4.6);
// "nuvem e escuridão": NUVENS BAIXAS azul-ardósia (nunca cinza: regras 23/33) sobre o barranco, só nos planos do "dia disperso" (09–11); fixas no céu (regra 181)
const NUV173 = new THREE.Group(); scene.add(NUV173); NUV173.visible = false;
{ const m = toon('#4256b0'), m2 = toon('#5468c0');   // azul saturado (max−min ≥ 25 mesmo na sombra: regras 23/33)
  for (const [x, y, z, r, k] of [[QX + 6.5, 7.2, -22, 3.2, 0], [QX + 11.0, 7.8, -24, 3.8, 1], [QX + 2.0, 8.4, -26, 3.4, 0], [QX + 15.0, 7.0, -21, 2.8, 1], [QX - 3.0, 8.8, -27, 3.0, 1]])
    add(NUV173, new THREE.Mesh(esfera(r, 16, 10), k ? m2 : m), x, y, z, 0.0).scale.set(1.5, 0.62, 0.9); }
// ——— os BICHOS ———
const OV_CARA = '#7a6266', LA173 = ['#fbf8f0', '#f6f0e2', '#fffaf2', '#f2ead8', '#fbf6ea', '#efe6d2'];
const OV173 = Array.from({ length: 12 }, (_, i) => ovelha(LA173[i % LA173.length], OV_CARA));
const PERDIDA = OV173[0], FERIDA = OV173[1], ENFERMA = OV173[2], GORDA = OV173[3];
GORDA.corpo.scale.set(1.22, 1.12, 1.32);   // a GORDA: o corpo mais cheio (a mesma escala de bicho, regra 157), a mesma lã clara
// os CARNEIROS: a ovelha com CHIFRES enrolados (cor de chifre clara) dos lados da cabeça
const CHIFRE = '#d8c49a';
function chifres(a) { const m = toon(CHIFRE); for (const s of [-1, 1]) { const c = add(a.H, new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.032, 8, 18, Math.PI * 1.55), m), -0.02, 0.05, s * 0.15, 0.01); c.rotation.set(0, s > 0 ? 0 : Math.PI, 0.6); } return a; }
const CARN173 = Array.from({ length: 3 }, (_, i) => chifres(ovelha(LA173[(i * 2 + 1) % LA173.length], OV_CARA)));
const FORTE = CARN173[0];
// os BODES: o corpo LISO (pelo curto, sem lã), a cara comprida, a BARBICHA, os chifres para TRÁS e o rabinho erguido; o pelo CLARO (creme) como a lã das ovelhas
function cabra(pelo = '#efe4cc', cara = OV_CARA) {
  const G = new THREE.Group(); scene.add(G);
  const P = toon(pelo), C = toon(cara), Hc = toon(CHIFRE);
  const sombra = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20), SOMBRA_MAT); sombra.rotation.x = -Math.PI / 2; sombra.position.y = 0.04; sombra.scale.set(1.1, 0.6, 1); G.add(sombra);
  const corpo = new THREE.Group(); G.add(corpo);
  add(corpo, new THREE.Mesh(esfera(1, 20, 14), P), 0, 0.6, 0, 0.018).scale.set(0.42, 0.21, 0.2);
  add(corpo, new THREE.Mesh(esfera(1, 14, 10), P), 0.3, 0.7, 0, 0.014).scale.set(0.13, 0.17, 0.13);   // o pescoço
  const pernas = [];
  for (const [dx, dz] of [[-.22, .1], [-.22, -.1], [.22, .1], [.22, -.1]]) { const p = new THREE.Group(); p.position.set(dx, 0.38, dz); G.add(p); p.userData.base = [dx, 0.38, dz];
    add(p, new THREE.Mesh(cil(.04, .036, .34, 7), C), 0, -0.17, 0, 0.012); add(p, new THREE.Mesh(cil(.045, .05, .06, 8), toon('#1e1820')), 0, -0.34, 0, 0.008); pernas.push(p); }
  const Hd = new THREE.Group(); Hd.position.set(0.36, 0.74, 0); G.add(Hd);
  add(Hd, new THREE.Mesh(esfera(1, 14, 10), P), 0.1, 0.02, 0, 0.014).scale.set(0.19, 0.11, 0.1);   // a cara comprida
  for (const s of [-1, 1]) {
    const o = add(Hd, new THREE.Mesh(esfera(1, 10, 8), P), 0.0, 0.03, s * 0.12, 0.012); o.scale.set(0.06, 0.03, 0.1); o.rotation.x = s * 0.5;   // a orelha de lado
    const h = add(Hd, new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.2, 8), Hc), -0.04, 0.16, s * 0.05, 0.008); h.rotation.set(s * 0.15, 0, 0.75);   // o chifre para trás
    add(Hd, new THREE.Mesh(esfera(.04, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.15, 0.07, s * 0.07, 0.008);
    add(Hd, new THREE.Mesh(esfera(.024, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), 0.18, 0.07, s * 0.08, 0);
    add(Hd, new THREE.Mesh(esfera(.008, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.195, 0.085, s * 0.085, 0); }
  add(Hd, new THREE.Mesh(esfera(.028, 8, 6), toon('#d89a9a')), 0.29, -0.01, 0, 0).scale.set(0.6, 0.5, 1.2);
  const bar = add(Hd, new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.12, 8), toon('#e6d8bc')), 0.17, -0.12, 0, 0.008); bar.rotation.z = Math.PI;   // a barbicha (clara)
  const rabo = add(G, new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.14, 8), P), -0.44, 0.62, 0, 0.01); rabo.rotation.z = 0.5;
  G.visible = false; return { G, H: Hd, pernas, corpo, rabo, sombra }; }
const BODE173 = Array.from({ length: 3 }, (_, i) => cabra(['#efe4cc', '#f2e8d4', '#ece0c6'][i]));
const ANIM173 = [...OV173, ...CARN173, ...BODE173];
const NOME173 = new Map([...OV173.map((a, i) => [a, 'ovelha ' + i]), ...CARN173.map((a, i) => [a, 'carneiro ' + i]), ...BODE173.map((a, i) => [a, 'bode ' + i])]);
NOME173.set(PERDIDA, 'a perdida'); NOME173.set(FERIDA, 'a ferida'); NOME173.set(ENFERMA, 'a enferma'); NOME173.set(GORDA, 'a gorda'); NOME173.set(FORTE, 'a forte (carneiro)');
const OV_S173 = 0.95;   // a escala de TODOS os bichos (regra 157: nenhum do mesmo tipo com escala diferente)
// o CURATIVO: a faixa clara em volta da pata da FRENTE da ferida (filha da perna: anda com ela); surge por ESCALA dentro da luz (regra 14)
const FAIXA173 = add(FERIDA.pernas[2], new THREE.Mesh(cil(0.064, 0.064, 0.11, 14), toon('#fffaf0')), 0, -0.2, 0, 0.008); FAIXA173.visible = false;
// o bicho no quadro: o bicho() de 115 + deita 0..1 (o corpo desce 0,30 m e as pernas se dobram para baixo dele: deitado no capim), manca 0..1 (a pata da frente
//   ERGUIDA, a ferida) e gordo (o corpo cheio já vem do GORDA.corpo). Tudo função do quadro (regra 198)
function bicho173(a, x, z, ry, t, q = {}) { const { deita = 0, manca = 0, ...r } = q; bicho(a, x, z, ry, t, { s: OV_S173, ...r });
  const d = 0.30 * clamp(deita); a.corpo.position.y -= d; a.H.position.y -= d; a.rabo.position.y -= d;
  a.pernas.forEach(p => { p.position.y -= d; p.scale.y = Math.max(0.06, (0.38 - d) / 0.38); });
  if (manca > 0.001) { const p = a.pernas[2]; p.rotation.z = 0.95 * clamp(manca); p.position.y += 0.06 * clamp(manca); }
  a.pernas[2].userData.manca = clamp(manca);   // (a AUDIT DT1 lê o giro desenhado por aqui: só o manca gira a pata quando o bicho está parado)
  a.G.updateMatrixWorld(true); _anim173.push({ a, deita: clamp(deita), manca: clamp(manca) }); }
// ry para o bicho ficar de PERFIL na câmera do plano (lado = +1: a cabeça para a direita da tela; giro = desvio em graus, ± até 45 é 3/4)
const perfil173 = (lado = 1, giro = 0) => { const R = camR(); return Math.atan2(-R.z * lado, R.x * lado) + giro * Math.PI / 180; };
// ——— lugares ———
const EZQ = [QX, 0.6];   // EZEQUIEL no pasto, à esquerda do rebanho
const POVO173 = { cort2: [QX - 3.4, 1.25], cort1: [QX - 2.55, 0.85], pv2: [QX - 1.7, 0.45] };
const PK173 = ['cort2', 'cort1', 'pv2'];
// o rebanho JUNTO (apascentado, em volta da luz) e ESPALHADO (o dia disperso): [dx de QX, z, ry]; nenhuma fila (regra 35)
const FL_JUNTO = [[1.4, -4.0, 0.4], [3.7, -3.5, 2.6], [1.9, -5.9, -0.9], [3.6, -5.8, 1.9], [1.1, -5.1, -2.5], [2.5, -3.2, -0.3], [4.3, -4.7, 3.0], [2.7, -6.5, 2.0]];
const FL_ESP = [[1.3, -0.5, 0.6], [0.2, -4.4, 2.8], [-0.8, -8.6, -1.2], [3.6, -9.4, 2.2], [0.6, -12.2, 0.2], [4.8, -13.6, 1.5], [-2.0, -13.2, -2.0], [2.4, -7.0, 2.4]];
const PERDIDA_P = [QX + 1.9, -2.6];   // na frente das pedras e do arbusto do barranco, entre eles
// os rios de luz e as poças nos pés (além da POCA_C e da POCA_A de 146)
const RIO173 = Array.from({ length: 4 }, () => mkPoca()), PES173 = Array.from({ length: 4 }, () => mkPoca());
// o RIO i: da poça da base da luz (LUZ_Q) até o ponto PES do chão, a ponta avança com kc; a poça nos pés cresce quando ele chega (kc > 0,55)
function rio173(i, kc, PES, LZ = LUZ_Q) { if (kc <= 0.001) return; const C = RIO173[i], A = PES173[i], B0 = V3(LZ.x, 0, LZ.z + 0.1), F = B0.clone().lerp(V3(PES.x, 0, PES.z), clamp(kc)), D = F.clone().sub(B0), L = D.length();
  if (L > 0.05) { const M = B0.clone().add(F).multiplyScalar(0.5); C.position.set(M.x, 0.048 + 0.002 * i, M.z); C.rotation.set(-Math.PI / 2, 0, Math.atan2(-D.z, D.x)); C.scale.set((L / 2 + 0.6) / 0.75, 0.9 / 0.75, 1); C.visible = true; C.material.opacity = 0.62; }
  const ka = clamp((kc - 0.55) / 0.45); if (ka > 0.01) { A.position.set(PES.x, 0.047 + 0.002 * i, PES.z); A.rotation.set(-Math.PI / 2, 0, 0); A.scale.set(0.5 + 1.1 * ka, 0.45 + 0.75 * ka, 1); A.visible = true; A.material.opacity = 0.62 * ka; } }
// a poça no chão em P de cada luz VISÍVEL do pasto (para a AUDIT LZ1): 0 = centro, 1 = a borda
const POCAS173 = () => [POCA_H, POCA_C, POCA_A, ...RIO173, ...PES173];
const pocaEm173 = P => { let r = 9; for (const m of POCAS173()) if (m.visible && m.material.opacity >= 0.3) r = Math.min(r, rPoca146(m, P)); return r; };
// estado das regras próprias [173] (zerado a cada quadro no render)
let _anim173 = [], _alvo173 = [], _rebanho173 = null, _deita173 = null, _curativo173 = null, _empurra173 = null, _julga173 = null;
const SEED173 = { ezequiel: 3, cort1: 33, pv2: 45, cort2: 21 };
Object.assign(SEED, SEED173);
// a decisão de quem do rebanho entra no plano (por PLANO, com 7 amostras da câmera: regras 26/165): fica fora o bicho que sairia CORTADO pela borda ou a menos de
//   5% dela (regras 6/68) em algum quadro, ou que cairia, na tela, sobre a CABEÇA de alguém (regras 174/186)
const _rebCache173 = {};
// as duas câmeras de VISTA do pasto (Ezequiel à esquerda, ≥ 28%; a coluna de luz à direita, a ≥ 15% da borda) e os lugares do bicho do verbo em cada uma
const VA173 = [[QX + 1.1, 0.7, -2.2], -4, 11, 2.6], VB173 = [[QX + 1.3, 0.7, -2.2], -12, 9.5, 2.2];
const KA173 = [[QX + 1.3, -0.4], [QX + 1.7, -2.2], [QX + 1.8, -3.4]], KB173 = [[QX + 1.5, -0.9], [QX + 2.1, -2.4], [QX + 2.4, -3.6]];
