// ═════════ [150] LUGARES próprios (distantes no mundo: um chão nunca invade o outro). Só peças JÁ aprovadas do motor (capim, morros, muralha sem casas, oliveira,
//   arbusto, palmeira, as bolinhas com contorno dos cachos de 144/148 como FLORES): nenhum recurso novo de desenho de personagem (regra 191) ═════════
// ——— o MORRO (x = GX = 3000, longe de todos os lugares herdados: o de PH = 2000 vai até 2200): o alto de um morro de capim (uma CRISTA comprida: 52 m de lado a lado, 15 m de frente a trás e 3 m de altura; os três de pé no topo, as câmeras na encosta), e LÁ EMBAIXO (y −14) a planície, os morros
//   e a muralha da cidade ao longe (sem casas: as janelas "III" liam como letras, regra 179). NENHUMA cruz, poste ou trave em lugar nenhum (decisão do coordenador:
//   a cena se resolve pela conversa e pela promessa) ———
const GX = 3000, G_BAIXO = 14;
{ const capG = add(scene, new THREE.Mesh(elipG(26, 3.0, 7.5, 48, 24), toon("#ffffff", { map: capim("#a2b862", 30) })), GX, -3.0, 0.25, 0);
  const n0 = scene.children.length;
  add(scene, new THREE.Mesh(box(420, 0.06, 420), toon('#ffffff', { map: capim('#96ac5a', 60) })), GX, 0, -160, 0);
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(elipG(20 + rnd(i * 3 + 7) * 12, 8 + rnd(i * 5 + 7) * 5, 12), MORRO_M), GX - 120 + i * 48, 0, -150 - rnd(i * 7) * 20, 0);
  // [v161] SEM a muralha de 150 aqui: no monte da oração (04–07, 10) ela aparecia cortada pela borda esquerda e, com as duas torres, lia como um CASTELO ao lado de Jesus
  for (const o of scene.children.slice(n0)) o.position.y -= G_BAIXO;
  // [regra 68/138] nada perto do topo: só o capim (as oliveiras e arbustos ficam LÁ EMBAIXO, longe das cabeças)
}
// ——— o JARDIM do PARAÍSO (x = PX = 3400): capim verde, arbustos FLORIDOS (as bolinhas com contorno dos cachos de 144/148 em vermelho, amarelo, branco e rosa),
//   oliveiras e palmeiras ao fundo; a LUZ (só luz: a POÇA no chão e a COLUNA larga que desce de fora do quadro, atrás dos dois) ———
const PX = 3400;
const FLORES150 = [];
{ add(scene, new THREE.Mesh(box(140, 0.06, 140), toon('#ffffff', { map: capim('#9cc25c', 36) })), PX, 0, -40, 0);
  morros(PX, -95, 6, 190);
  oliveira(PX - 7.5, -9.0, 1.15); oliveira(PX + 8.0, -10.5, 1.2); oliveira(PX - 13.0, -16.0, 1.1); oliveira(PX + 14.0, -17.0, 1.1);
  palmeira(PX - 4.8, -13.0, 4.4); palmeira(PX + 5.2, -14.5, 4.6);
  const cores = ['#d8443a', '#f2c230', '#f4f0e6', '#e87aa0'], GF = esfera(0.065, 10, 8);
  const PONTOS = [[-2.6, -1.6], [-1.9, -2.6], [2.5, -1.8], [1.8, -2.8], [-3.4, -3.4], [3.3, -3.6], [-1.2, -4.0], [1.0, -4.3], [-2.9, 1.2], [2.9, 1.0], [-4.4, -0.6], [4.4, -0.4]];
  PONTOS.forEach(([dx, dz], i) => { arbusto(PX + dx, dz, 0.9 + 0.2 * rnd(i * 3.1));
    for (let j = 0; j < 7; j++) { const a = j / 7 * Math.PI * 2 + rnd(i * 7 + j), r = 0.18 + 0.12 * rnd(i * 11 + j);
      FLORES150.push([cores[(i + j) % 4], new THREE.Matrix4().compose(V3(PX + dx + Math.cos(a) * r, 0.36 + 0.1 * rnd(i * 13 + j), dz + Math.sin(a) * r * 0.6 + 0.12), new THREE.Quaternion(), V3(1, 1, 1))]); } });
  for (const c of cores) vinhaInst(GF, c, FLORES150.filter(f => f[0] === c).map(f => f[1]), 0.005, 0.08);
}
