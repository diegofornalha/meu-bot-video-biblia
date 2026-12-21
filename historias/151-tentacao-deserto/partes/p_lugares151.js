// ═════════ [151] LUGARES da tentação (longe dos outros no mundo: nenhum chão invade outro) ═════════
//   DESERTO (x = 3200): areia clara com grão, dunas baixas ao fundo (sem contorno, uma cor), pedras soltas longe das cabeças e o MONTINHO de pedras redondas e achatadas
//     que LEMBRAM pães (pedra bege-acinzentada, sem casca dourada: a pedra nunca vira pão na tela — Jesus não faz o milagre).
//   TEMPLO (x = 2600): o alto do templo = uma plataforma de pedra lavrada (blocos claros) com a cornija, 15 m acima do PÁTIO da cidade santa (casas de barro lisas,
//     sem janelas pintadas: as janelas liam como letras na 145), muralha e morros ao longe.
//   O MONTE ALTO = o PENHASCO de 108 (x = 2000, aprovado), com os REINOS no vale: cidades de muralha pequenas com cúpulas douradas (a "glória") espalhadas no vale.
const DSX = 3200, TPX = 2600;
const DES_Y = 0;
{ add(scene, new THREE.Mesh(box(300, 0.06, 300), toon('#ffffff', { map: terraTx('#e2c48e', 44) })), DSX, 0, -30, 0);
  const duna = toon('#d9b57c');
  for (let i = 0; i < 9; i++) add(scene, new THREE.Mesh(elipG(22 + rnd(i * 3.1) * 16, 3.5 + rnd(i * 5.3) * 3.5, 14), duna), DSX + (i - 4) * 30 + (rnd(i * 7.7) - 0.5) * 10, 0, -70 - rnd(i * 2.9) * 30, 0);
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(elipG(30 + rnd(i * 4.4) * 20, 5 + rnd(i * 6.6) * 4, 16), toon('#cfa870')), DSX + (i - 2.5) * 48, 0, -130 - rnd(i * 1.7) * 20, 0);
  // pedras soltas (longe da linha das cabeças: ao fundo e dos lados)
  for (const [dx, dz, r, i] of [[-6.5, -7, 0.55, 1], [5.8, -9, 0.7, 2], [-11, -4, 0.45, 3], [9.5, -3.5, 0.5, 0], [-3.2, -14, 0.6, 2], [12, -16, 0.8, 1]]) rocha(DSX + dx, dz, r, i, 0.6);
}
// o MONTINHO de pedras que lembram pães (06): 5 pedras redondas e achatadas, bege-acinzentadas, com um vinco suave (pedra lisa, nunca casca)
const PEDRAS_PAO = new THREE.Group(); scene.add(PEDRAS_PAO);
const PP = V3(DSX + 0.62, 0, 1.35);
{ const mats = [toon('#c4ad8a'), toon('#b9a07c'), toon('#cdb894')];
  [[0, 0, 0, 0.19, 0], [0.33, 0, 0.06, 0.16, 1], [-0.3, 0, 0.1, 0.17, 2], [0.12, 0.1, -0.05, 0.15, 1], [-0.12, 0, -0.22, 0.15, 0]].forEach(([dx, dy, dz, r, c], i) => {
    const m = add(PEDRAS_PAO, new THREE.Mesh(elipG(r, r * 0.42, r * 0.9, 16, 10), mats[c]), PP.x + dx, r * 0.42 + dy, PP.z + dz, 0.012); m.rotation.y = i * 1.3; }); }
// ——— o TEMPLO (x = 2600) ———
const TEMPLO_H = 15.0, TEMPLO_Z = 1.3;   // a beira do alto do templo em z = 1,3; o pátio 15 m abaixo
const TEMPLO_G = new THREE.Group(); scene.add(TEMPLO_G); const CASAS_PATIO = [];   // (as casas perto do pé da muralha: a AUDIT BA do 11)
{ const pedraLav = toon('#ffffff', { map: blocoTx('#e8d8b0', 6) });
  add(TEMPLO_G, new THREE.Mesh(box(60, TEMPLO_H, 40), pedraLav), TPX, -TEMPLO_H / 2 - 0.05, TEMPLO_Z - 20, 0.05);
  add(TEMPLO_G, new THREE.Mesh(box(60, 0.06, 40), toon('#ffffff', { map: pisoTx('#e6d4aa', 'rgba(150,120,80,.35)', 12) })), TPX, -0.03, TEMPLO_Z - 20 - 0.01, 0);
  add(TEMPLO_G, new THREE.Mesh(box(60, 0.35, 0.5), toon('#d8b868')), TPX, -0.55, TEMPLO_Z + 0.1, 0.02);   // a cornija dourada logo abaixo da beira
  // o PÁTIO e a cidade santa lá embaixo
  add(TEMPLO_G, new THREE.Mesh(box(300, 0.1, 300), toon('#ffffff', { map: terraTx('#c8a46c', 50) })), TPX, -TEMPLO_H - 0.05, 100, 0);
  const cores = ['#efe0c0', '#e8d4ac', '#f2e6cc', '#e2caa0', '#dcc49a'], barroL = c => toon(c);
  for (let i = 0; i < 46; i++) { const x = TPX + (rnd(i * 3.7) - 0.5) * 120, z = 10 + rnd(i * 5.9) * 90; if (Math.abs(x - TPX) < 12) continue;   // (nenhuma casa no corredor atrás da cabeça dele nos planos 09/11: regra 109)
    const w = 2.2 + rnd(i) * 2, h = 2.4 + rnd(i * 1.3) * 2.2, d = 2.2 + rnd(i * 2.1) * 2;
    add(TEMPLO_G, new THREE.Mesh(box(w, h, d), barroL(cores[i % 5])), x, -TEMPLO_H + h / 2, z, 0.04);
    add(TEMPLO_G, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, -TEMPLO_H + h + 0.1, z, 0.03); }
  // [r1 · bloq. 5] casas PERTO do pé da muralha (z 3–14), lá embaixo: no 11 (de cima, além da beira) elas dão a ESCALA da queda; nos planos 09/12 (de trás, mais
  //   baixos) a beira da plataforma as esconde (só aparece o que está além de z ≈ 22)
  for (let i = 0; i < 9; i++) { const x = TPX - 8 + i * 2.1 + (rnd(i * 9.1) - 0.5) * 0.8, z = 3.2 + rnd(i * 4.3) * 10, w = 1.8 + rnd(i * 2.2) * 1.2, h = 2.0 + rnd(i * 3.3) * 1.6, d = 1.8 + rnd(i * 5.1) * 1.2;
    CASAS_PATIO.push(add(TEMPLO_G, new THREE.Mesh(box(w, h, d), barroL(cores[i % 5])), x, -TEMPLO_H + h / 2, z, 0.04));
    add(TEMPLO_G, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, -TEMPLO_H + h + 0.1, z, 0.03); }
  // a muralha da cidade ao longe (lá embaixo) e os morros
  for (let i = 0; i < 6; i++) add(TEMPLO_G, new THREE.Mesh(elipG(30 + rnd(i * 3) * 12, 10 + rnd(i * 5) * 5, 14), MORRO_M), TPX + (i - 2.5) * 45, -TEMPLO_H, 160 + rnd(i * 7) * 20, 0);
}
// ——— os REINOS no vale do penhasco (PH = 2000; o vale 26 m abaixo, z > 1,3): cidades pequenas de muralha com CÚPULAS DOURADAS, a "glória" ———
const REINOS = [];   // [grupo, cúpula] de cada reino
{ for (const [dx, dz, s] of [[-22, 46, 0.55], [4, 62, 0.62], [44, 58, 0.5], [-36, 86, 0.6], [20, 96, 0.55]]) {
    const G = new THREE.Group(); scene.add(G); G.position.set(PH + dx, -26, dz); G.scale.setScalar(s);
    const muro = toon('#ffffff', { map: blocoTx('#e6cc94', 2), emissive: new THREE.Color('#d8a028'), emissiveIntensity: 0 });   // [r1 · bloq. 6] a cidade INTEIRA acende na glória
    add(G, new THREE.Mesh(box(22, 4.2, 22), muro), 0, 2.1, 0, 0.06);
    for (const [tx, tz] of [[-11, -11], [11, -11], [-11, 11], [11, 11]]) add(G, new THREE.Mesh(box(2.6, 6.5, 2.6), muro), tx, 3.25, tz, 0.05);
    add(G, new THREE.Mesh(box(9, 6, 9), toon('#f2e6cc')), 0, 7, 0, 0.05);
    const cup = add(G, new THREE.Mesh(new THREE.SphereGeometry(4.2, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), toon('#f2c230', { emissive: new THREE.Color('#a87810'), emissiveIntensity: 0.35 })), 0, 10, 0, 0.05);
    for (const [hx, hz] of [[-6, 4], [6, -5], [5, 6], [-5, -6]]) add(G, new THREE.Mesh(box(4, 3 + (hx > 0 ? 1 : 0), 4), toon('#efe0c0')), hx, 5.5, hz, 0.04);
    REINOS.push([G, cup, muro]); } }
// as casas do vale nunca ficam no mesmo lugar de uma árvore do vale (as árvores ficam; os reinos são poucos e espalhados)
