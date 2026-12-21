// ═════════ [166] LUGAR e ADEREÇOS próprios: a PRAÇA da aldeia de 087/091/095/099 (AX = 800: a casa perto CASA_J com a PORTA escura PORTA_J, as oliveiras, os morros).
//   A SABEDORIA é a LAMPARINA NO PEDESTAL (o candeeiro de pé: base, haste, prato e a lamparina de barro de 108 com a CHAMA ondulada aprovada): nenhuma figura, nenhum rosto,
//   nenhuma mulher, nenhuma deusa, nenhuma auréola. Ela "brilha", "fica", "aparece" (por ESCALA dentro da própria luz: regra 14) e "senta à porta" (pousada no DEGRAU da porta).
//   Só peças já aprovadas (cilindros/esferas com contorno, a chama de 108, os brilhos 'q' quentes das lamparinas): nenhum recurso novo de desenho de personagem (regra 191) ═════════
// ——— o DEGRAU de pedra diante da porta da casa perto (a "tua porta"), a MURETA da flor (canto esquerdo da casa) e a MURETA da pedra (junto da porta) ———
const DEG166 = V3(PORTA_J[0], 0, PORTA_J[1] + 0.26), DEG166_H = 0.12;           // o degrau: 1,3 × 0,5 m, 12 cm de altura, encostado na parede
const MUR_A166 = V3(AX - 2.2, 0, -0.62), MUR_B166 = V3(AX + 1.55, 0, -0.62), MUR166_H = 0.72;   // as duas muretas (1,4 × 0,4 m), encostadas na parede
const PEDRA166_T = V3(MUR_B166.x - 0.4, MUR166_H, MUR_B166.z + 0.02);               // onde a pedra do "peso" pousa (no tampo da mureta da porta)
{ const pd = toon('#ffffff', { map: pedraTx });
  const dg = add(scene, new THREE.Mesh(box(1.3, DEG166_H, 0.5), pd), DEG166.x, DEG166_H / 2, DEG166.z, 0.025); OBST.push({ m: dg, o: 'degrau' });
  for (const M of [MUR_A166, MUR_B166]) { const m = add(scene, new THREE.Mesh(box(1.4, MUR166_H, 0.4), pd), M.x, MUR166_H / 2, M.z, 0.03); OBST.push({ m, o: 'mureta' }); } }
// ——— a LAMPARINA NO PEDESTAL (a Sabedoria): 1,0 m até a boca da lamparina; o grupo tem o pé na origem (escala = "aparece") ———
const LAMP166 = new THREE.Group(); scene.add(LAMP166);
const CHAMA166 = new THREE.Group();
const LAMP166_BOCA = 0.97;   // a altura (m, escala 1) da base da chama
{ const bronze = toon('#b07a34'), barro = toon('#c07a3a');
  add(LAMP166, new THREE.Mesh(cil(0.13, 0.19, 0.07, 18), bronze), 0, 0.035, 0, 0.012);
  add(LAMP166, new THREE.Mesh(cil(0.026, 0.034, 0.74, 10), bronze), 0, 0.44, 0, 0.01);
  add(LAMP166, new THREE.Mesh(esfera(0.05, 12, 10), bronze), 0, 0.46, 0, 0.01);
  add(LAMP166, new THREE.Mesh(cil(0.15, 0.07, 0.05, 18), bronze), 0, 0.83, 0, 0.012);
  // a lamparina de barro de 108 (o mesmo perfil), 1,8 ×: corpo redondo baixo, o furo de óleo, o BICO para a direita (a chama sai da ponta) e a alça atrás
  const S = 1.8, perfL = [[0, 0], [0.045, 0.004], [0.07, 0.022], [0.066, 0.04], [0.03, 0.052], [0.022, 0.046], [0, 0.046]].map(([x, y]) => new THREE.Vector2(x * S, y * S));
  add(LAMP166, new THREE.Mesh(new THREE.LatheGeometry(perfL, 22), barro), 0, 0.855, 0, 0.008);
  add(LAMP166, new THREE.Mesh(cil(0.012 * S, 0.012 * S, 0.004, 12), toon('#3a2214')), 0, 0.855 + 0.05 * S, 0, 0);
  const bico = add(LAMP166, new THREE.Mesh(cil(0.016 * S, 0.026 * S, 0.09 * S, 12), barro), 0.095 * S, 0.855 + 0.03 * S, 0, 0.008); bico.rotation.z = Math.PI / 2;
  add(LAMP166, new THREE.Mesh(cil(0.017 * S, 0.017 * S, 0.012 * S, 12), toon('#7a4a24')), 0.14 * S, 0.855 + 0.036 * S, 0, 0.006);
  // a CHAMA de 108 (gota ondulada, contorno, duas camadas), 2,4 × a da escrivaninha
  const fora = new THREE.Mesh(chamaGeo(0.028, 0.085), new THREE.MeshBasicMaterial({ color: '#ff9a2a', fog: false, side: THREE.DoubleSide })), dentro = new THREE.Mesh(chamaGeo(0.014, 0.045), new THREE.MeshBasicMaterial({ color: '#ffe680', fog: false, side: THREE.DoubleSide }));
  const tinta = new THREE.Mesh(chamaGeo(0.034, 0.096), new THREE.MeshBasicMaterial({ color: INK, fog: false, side: THREE.DoubleSide })); tinta.position.set(0, -0.006, -0.002); dentro.position.set(0, 0.004, 0.002);
  CHAMA166.add(tinta); CHAMA166.add(fora); CHAMA166.add(dentro); CHAMA166.position.set(0.14 * S, 0.855 + 0.04 * S, 0); LAMP166.add(CHAMA166); }
const CHAMA166_S = 2.4;
LAMP166.visible = false;
// ——— o GIRASSOL no vaso de barro, no chão ao lado da lamparina (o contraste do "não murcha nunca"): o vaso, a haste em DOIS gomos (o pé e o pescoço), duas folhas e a
//   flor (miolo pardo, pétalas amarelas com contorno). Grande (1,35 m), para que a murcha SE MOVA ≥ 15% da altura na tela (regra 29). Murchar = a haste verga para a
//   FRENTE (para a câmera), o pescoço dobra e a flor fica de cara para o chão; a pétala perde a cor (amarelo → pardo); nada cai, nada some ———
const FLOR166 = new THREE.Group(); scene.add(FLOR166);
const FLOR166_PIV = new THREE.Group(), FLOR166_PIV2 = new THREE.Group(), FLOR166_CAB = new THREE.Group(), PETALAS166 = [];
const FLOR166_H = 0.95, FLOR166_V = 0.30;   // a haste (dois gomos iguais) e a altura do vaso
{ const perf = [[0.12, 0], [0.15, 0.015], [0.18, 0.27], [0.2, FLOR166_V], [0.165, FLOR166_V], [0.15, 0.04], [0, 0.04]].map(([x, y]) => new THREE.Vector2(x, y));
  add(FLOR166, new THREE.Mesh(new THREE.LatheGeometry(perf, 24), toon('#c0663a', { side: THREE.DoubleSide })), 0, 0, 0, 0.01);
  add(FLOR166, new THREE.Mesh(cil(0.165, 0.165, 0.01, 20), toon('#5a3a22')), 0, FLOR166_V - 0.02, 0, 0);
  FLOR166_PIV.position.set(0, FLOR166_V - 0.01, 0); FLOR166.add(FLOR166_PIV);
  add(FLOR166_PIV, new THREE.Mesh(cil(0.018, 0.024, FLOR166_H / 2, 8), toon('#4a8a3a')), 0, FLOR166_H / 4, 0, 0.007);
  for (const s of [-1, 1]) { const f = add(FLOR166_PIV, new THREE.Mesh(elipG(0.12, 0.035, 0.05), toon('#5aa040')), s * 0.1, 0.2 + (s > 0 ? 0.1 : 0), 0, 0.007); f.rotation.z = s * 0.5; }
  FLOR166_PIV2.position.set(0, FLOR166_H / 2, 0); FLOR166_PIV.add(FLOR166_PIV2);
  add(FLOR166_PIV2, new THREE.Mesh(cil(0.015, 0.018, FLOR166_H / 2, 8), toon('#4a8a3a')), 0, FLOR166_H / 4, 0, 0.007);
  FLOR166_CAB.position.set(0, FLOR166_H / 2, 0); FLOR166_PIV2.add(FLOR166_CAB);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, p = add(FLOR166_CAB, new THREE.Mesh(esfera(0.06, 12, 10), toon('#f2c030')), Math.cos(a) * 0.13, Math.sin(a) * 0.13, 0.0, 0.008); p.scale.set(1.25, 0.6, 0.4); p.rotation.z = a; PETALAS166.push(p); }
  add(FLOR166_CAB, new THREE.Mesh(esfera(0.085, 14, 12), toon('#6a4020')), 0, 0, 0.02, 0.009).scale.set(1, 1, 0.45); }
FLOR166.visible = false;
// o girassol com murcha m (0 viva … 1 murcha): o pé verga 0,5 rad e o pescoço mais 1,6 rad PARA A FRENTE (+z: para a câmera, longe da lamparina e da mureta), a flor
//   vira para o chão; a pétala passa de amarelo a pardo; função pura de m (_florM166 guarda o m do quadro para a AUDIT MU)
const COR_FLOR = [new THREE.Color('#f2c030'), new THREE.Color('#8a6a3a')];
let _florM166 = 0;
function florMurcha(m) { _florM166 = m; FLOR166_PIV.rotation.x = 0.5 * m; FLOR166_PIV2.rotation.x = 1.6 * m; FLOR166_CAB.rotation.x = 0.3 * m; const c = COR_FLOR[0].clone().lerp(COR_FLOR[1], m); PETALAS166.forEach(p => p.material.color.copy(c)); FLOR166.updateMatrixWorld(true); }
// ——— a PEDRA do "peso no peito" (cinza, achatada, 0,36 m, com contorno) ———
const PEDRA166 = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.17, 0), toon('#c8c4bc')), 0, -9, 0, 0.012); PEDRA166.scale.set(1.5, 1.0, 1.1); PEDRA166.visible = false;
