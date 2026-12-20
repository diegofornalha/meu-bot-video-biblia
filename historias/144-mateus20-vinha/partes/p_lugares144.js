// ═════════ [144] a VINHA no CAMPO de 099/104 (x = CX = 400: a terra arada de 28 × 26 m, o capim em volta, os morros, as oliveiras e a casa do dono ao fundo) ═════════
//   As VIDEIRAS são a PARREIRA aprovada de 011-gideao (a estaca de madeira e a copa de folhas em icosaedro achatado, dois verdes alternados) com os CACHOS de UVA da mesa
//   de 115/141 (as bolinhas roxas '#5a2a6a' com contorno), agora pendurados sob a copa em triângulo (3 + 2 + 1, a ponta para baixo): nenhum recurso novo de desenho
//   (regra 191), só as peças já aprovadas repetidas em FILEIRAS ao longo da profundidade (z), que somem no horizonte — a vinha legível. Altura: a copa de 0,66 a 1,30 m
//   (o cartão tem o queixo em ~1,2 m e o peito em ~1,0 m): a copa nunca passa por trás da cabeça de quem está diante da vinha; os cachos à altura do PEITO (0,95 m: a mão
//   que colhe fica no peito, nunca na cintura — regras 4/197)
const VX = CX, VZ0 = -16.0, VZ1 = 3.0, VDX = 1.9, VDZ = 1.15, VINHA_IX = [-6, 6];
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
// a MOEDA (o denário): o disco dourado LISO das moedas da bolsa de 133 (fill '#f2c230' + o contorno de tinta: nenhuma letra, nenhum rosto, nenhum número), aqui de frente
//   (círculo) e com 0,13 m (o tamanho de desenho animado: ≥ 3% da largura no plano a dois e ≥ 10% da altura no close da palavra, regras 8/27). Uma por trabalhador
const MOEDA_PX = 0.0013, MOEDA_R = 46;
const desenhaMoeda = g => { g.beginPath(); g.arc(60, 60, MOEDA_R, 0, 7); g.fillStyle = '#f2c230'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); };
const MOEDA_GRIP = [60, 60];
const MOEDAS144 = Array.from({ length: 12 }, () => mkAdereco(120, 120, desenhaMoeda, MOEDA_PX));
const COR_MOEDA = '#f2c230';
// [144 · lição "aberturas escuras sem contexto"] o VÃO ESCURO da porta da casa perto da praça (PORTA_J, de 099) sai: nesta história ninguém entra na casa e o retângulo
//   escuro aparecia solto na borda dos planos da praça; tirá-lo deixa a parede lisa de barro (a mesma da casa)
{ const pj = scene.children.filter(m => m.isMesh && m.geometry && m.geometry.type === 'BoxGeometry' && Math.abs(m.position.x - PORTA_J[0]) < 0.01 && Math.abs(m.position.z - (PORTA_J[1] + 0.03)) < 0.01 && Math.abs(m.position.y - 1.05) < 0.01);
  pj.forEach(m => m.visible = false); }
// (o batente da porta tirada também sai da lista de arestas de casa da AUDIT: a porta não existe mais no quadro — a parede é lisa)
{ const i = CASAS_A.findIndex(c => Math.abs(c[0] - PORTA_J[0]) < 0.01 && Math.abs(c[1] - (PORTA_J[1] + 0.03)) < 0.01); if (i >= 0) CASAS_A.splice(i, 1); }
// [144 · regra 109] a CASA do campo atrás da vinha (o bloco de 3 m em x ≈ CX − 12, z ≈ −19,5) cortava a cabeça de quem está de perto à noite com a aresta do telhado: sai
//   (o campo fica só com a vinha, os morros e o céu)
{ const some = []; scene.traverse(o => { if (!o.isMesh || o.parent !== scene) return; const p = o.position; if (p.x > CX - 20 && p.x < CX - 5 && p.z > -26 && p.z < -13 && p.y < 8) some.push(o); });
  for (const o of some) o.visible = false; }
// [144 rev 4 · bloqueantes 3/4 da r3] (a) a TERRA ARADA da vinha cresce para além de todo quadro da noite (a aresta reta dos sulcos sobre o capim aparecia no 15–20b e lia
//   "tábua": regras 68/126/181) — a mesma textura, o mesmo passo de sulco (a repetição cresce na mesma proporção); (b) a PALETA DA NOITE do cenário (regra 160): a terra,
//   o capim, os morros e as copas da vinha ganham um tom FRIO e apagado só na noite (o cartão NÃO muda: a luz dele é a sua); a mesma em todos os planos da noite
const CHAO144 = (() => { let m = null; scene.traverse(o => { if (!m && o.isMesh && o.material && o.material.map === sulcoTx && Math.abs(o.position.x - CX) < 0.01) m = o; }); return m; })();
const CAPIM144 = (() => { let m = null; scene.traverse(o => { if (!m && o.isMesh && o.geometry && o.geometry.type === 'BoxGeometry' && o.geometry.parameters.width === 220 && Math.abs(o.position.x - CX) < 0.01 && Math.abs(o.position.z + 30) < 0.01) m = o; }); return m; })();
const CHAO144_DIA = CHAO144 && { z: CHAO144.position.z, rx: CHAO144.material.map.repeat.x, ry: CHAO144.material.map.repeat.y };
const chao144 = noite => { if (!CHAO144) return; const W0 = 28, D0 = 26, W1 = noite ? 1200 : W0, D1 = noite ? 600 : D0;   // na noite a terra arada vai até atrás dos morros (z −100) e longe dos lados
  CHAO144.scale.set(W1 / W0, 1, D1 / D0); CHAO144.position.z = noite ? 25 - D1 / 2 : CHAO144_DIA.z; CHAO144.material.map.repeat.set(CHAO144_DIA.rx * W1 / W0, CHAO144_DIA.ry * D1 / D0); CHAO144.updateMatrixWorld(true); };
const NOITE_CEN = { chao: '#7f8aa6', capim: '#56627e', morro: '#35466c', copaA: '#2c4a58', copaB: '#30505e' };   // multiplicadores frios (o branco = o dia)
const DIA_CEN = { chao: '#ffffff', capim: '#ffffff', morro: '#86a45c', copaA: '#5f8a3a', copaB: '#6e9a44' };   // (o dia: as cores de origem de cada peça)
const _cA = new THREE.Color(), _cB = new THREE.Color();
const noiteCena144 = (k, noite = k > 0) => { const mx = (a, b) => _cA.set(a).lerp(_cB.set(b), k).clone();
  if (CHAO144) CHAO144.material.color.copy(mx(DIA_CEN.chao, NOITE_CEN.chao));
  if (CAPIM144) CAPIM144.material.color.copy(mx(DIA_CEN.capim, NOITE_CEN.capim));
  MORRO_M.color.copy(_cA.set(DIA_CEN.morro).lerpHSL(_cB.set(NOITE_CEN.morro), k).clone());   // morro: verde → azul pelo matiz (HSL), sem passar pelo cinza da mistura RGB (regra 33)
  const hs = (a, b) => _cA.set(a).lerpHSL(_cB.set(b), k).clone();   // copas: verde → azul-petróleo pelo matiz, sem o cinza da mistura RGB
  VINHA.copaA.material.color.copy(hs(DIA_CEN.copaA, NOITE_CEN.copaA)); VINHA.copaB.material.color.copy(hs(DIA_CEN.copaB, NOITE_CEN.copaB));
  chao144(noite); };
