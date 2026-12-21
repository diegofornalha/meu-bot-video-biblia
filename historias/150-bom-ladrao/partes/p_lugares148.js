// ═════════ [148] o CENÁRIO da vinha COPIADO de 144-mateus20-vinha/partes/p_lugares144.js (só o desenho do lugar; nenhuma regra nem auditoria da 144, que está em revisão).
//   Mudança única: as fileiras só à DIREITA (VINHA_IX = [0, 6], x ≥ VX): à esquerda fica a clareira do campo, onde o pai fala com os filhos; ir à vinha = andar para a direita.
// ═════════ [144] a VINHA no CAMPO de 099/104 (x = CX = 400: a terra arada de 28 × 26 m, o capim em volta, os morros, as oliveiras e a casa do dono ao fundo) ═════════
//   As VIDEIRAS são a PARREIRA aprovada de 011-gideao (a estaca de madeira e a copa de folhas em icosaedro achatado, dois verdes alternados) com os CACHOS de UVA da mesa
//   de 115/141 (as bolinhas roxas '#5a2a6a' com contorno), agora pendurados sob a copa em triângulo (3 + 2 + 1, a ponta para baixo): nenhum recurso novo de desenho
//   (regra 191), só as peças já aprovadas repetidas em FILEIRAS ao longo da profundidade (z), que somem no horizonte — a vinha legível. Altura: a copa de 0,66 a 1,30 m
//   (o cartão tem o queixo em ~1,2 m e o peito em ~1,0 m): a copa nunca passa por trás da cabeça de quem está diante da vinha; os cachos à altura do PEITO (0,95 m: a mão
//   que colhe fica no peito, nunca na cintura — regras 4/197)
const VX = CX, VZ0 = -16.0, VZ1 = 3.0, VDX = 1.9, VDZ = 1.15, VINHA_IX = [0, 6];
const VINHA_P = [];
for (let ix = VINHA_IX[0]; ix <= VINHA_IX[1]; ix++) for (let iz = 0; VZ0 + iz * VDZ <= VZ1 + 1e-6; iz++) { const s = ix * 37 + iz * 11 + 900;
  VINHA_P.push([VX + ix * VDX + (rnd(s) - 0.5) * 0.06, VZ0 + iz * VDZ + (rnd(s + 1) - 0.5) * 0.08, 0.94 + 0.12 * rnd(s + 2), rnd(s + 3), ix]); }
const VINHA_COPA_Y = 0.98, VINHA_COPA_RY = 0.32, VINHA_CACHO_Y = 0.80;
const GEO_POSTE = (() => { const g = cil(0.045, 0.055, 1.0, 6); g.translate(0, 0.5, 0); return g; })();
const GEO_COPA = new THREE.IcosahedronGeometry(0.5, 0);
// o CACHO: as bolinhas da mesa de 115/141 (esfera 0,035 m: aqui 0,045) em triângulo de ponta para baixo e um cabinho de madeira em cima
const GEO_CACHO = mergeGeo([...[[-0.09, 0, 0], [0, 0, 0.01], [0.09, 0, 0], [-0.045, -0.075, 0.01], [0.045, -0.075, 0], [0, -0.15, 0.01]].map(([x, y, z]) => [esfera(0.05, 10, 8), MZ(x, y, z)])]);
const GEO_CABO = (() => { const g = cil(0.012, 0.012, 0.12, 5); g.translate(0, 0.08, 0); return g; })();
function vinhaInst(geo, cor, mats, th = 0.0045, varia = 0.12) { const n = mats.length, m = new THREE.InstancedMesh(geo, toon(cor), n), o = new THREE.InstancedMesh(infla(geo, th), inkMat, n);
  o.instanceMatrix = m.instanceMatrix; mats.forEach((M, i) => { m.setMatrixAt(i, M); m.setColorAt(i, new THREE.Color().setScalar(1 - varia / 2 + varia * rnd(i * 5.3))); });
  m.instanceMatrix.needsUpdate = true; m.frustumCulled = o.frustumCulled = false; scene.add(m); scene.add(o); m.userData.ink = o; m.userData.vinha = true; return m; }
const _vq = new THREE.Quaternion(), _ve = new THREE.Euler();
// onde ficam os cachos (mundo): a mão de quem colhe vai a um cacho DE VERDADE
const VINHA_CACHOS = VINHA_P.flatMap(([x, z, s, r]) => [-1, 1].map(sd => V3(x + sd * 0.38, VINHA_CACHO_Y * s, z + (r - 0.5) * 0.3)));
const cachoPerto = (x, z) => VINHA_CACHOS.reduce((b, C) => (Math.hypot(C.x - x, C.z - z) < Math.hypot(b.x - x, b.z - z) ? C : b), VINHA_CACHOS[0]);
const VINHA = {
  poste: vinhaInst(GEO_POSTE, '#7a5432', VINHA_P.map(([x, z, s]) => new THREE.Matrix4().compose(V3(x, 0.03, z), _vq.identity(), V3(1, s * 0.95, 1))), 0.004, 0.1),
  // a copa ao comprido da fileira (z), achatada (a parreira de 011: 1,4 × 0,7 × 0,8 do raio): duas cores alternadas como lá
  copaA: vinhaInst(GEO_COPA, '#5f8a3a', VINHA_P.filter((_, i) => i % 2 === 0).map(([x, z, s, r]) => new THREE.Matrix4().compose(V3(x, VINHA_COPA_Y * s, z), _vq.setFromEuler(_ve.set(0, r * 0.6, 0)), V3(0.8, VINHA_COPA_RY * 2 * s, 1.35))), 0.006),
  copaB: vinhaInst(GEO_COPA, '#6e9a44', VINHA_P.filter((_, i) => i % 2 === 1).map(([x, z, s, r]) => new THREE.Matrix4().compose(V3(x, VINHA_COPA_Y * s, z), _vq.setFromEuler(_ve.set(0, r * 0.6, 0)), V3(0.8, VINHA_COPA_RY * 2 * s, 1.35))), 0.006),
  // dois cachos por pé, um de cada lado da fileira (para a câmera que olha ao longo dela, os dois lados mostram uva), pendurados sob a copa
  cacho: vinhaInst(GEO_CACHO, '#5a2a6a', VINHA_P.flatMap(([x, z, s, r]) => [-1, 1].map(sd => new THREE.Matrix4().compose(V3(x + sd * 0.38, VINHA_CACHO_Y * s, z + (r - 0.5) * 0.3), _vq.identity(), V3(1, 1, 1)))), 0.006, 0.18),
  cabo: vinhaInst(GEO_CABO, '#6a4a2a', VINHA_P.flatMap(([x, z, s, r]) => [-1, 1].map(sd => new THREE.Matrix4().compose(V3(x + sd * 0.38, VINHA_CACHO_Y * s, z + (r - 0.5) * 0.3), _vq.identity(), V3(1, 1, 1)))), 0.004, 0.1),
};
// [144 · regras 68/179] as ALDEIAS ao longe do campo (CX − 34 e CX + 30, z −62/−70): janelas de três riscos ("III") liam como LETRAS e entravam cortadas na borda — saem
//   (como a de MX saiu na 139); só as caixas daquela área (as casas e os tetos)
{ const some = []; scene.traverse(o => { if (!o.isMesh || !o.geometry || o.geometry.type !== 'BoxGeometry' || o.parent !== scene) return; const p = o.position;
    if (p.x > CX - 50 && p.x < CX + 45 && p.z < -55 && p.z > -82 && p.y < 8) some.push(o); });
  for (const o of some) o.visible = false; }
// [144 · regra 109] a CASA do campo atrás da vinha (o bloco de 3 m em x ≈ CX − 12, z ≈ −19,5) cortava a cabeça de quem está de perto à noite com a aresta do telhado: sai
//   (o campo fica só com a vinha, os morros e o céu)
{ const some = []; scene.traverse(o => { if (!o.isMesh || o.parent !== scene) return; const p = o.position; if (p.x > CX - 20 && p.x < CX - 5 && p.z > -26 && p.z < -13 && p.y < 8) some.push(o); });
  for (const o of some) o.visible = false; }
