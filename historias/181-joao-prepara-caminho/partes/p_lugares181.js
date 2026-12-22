// ═════════ [181] LUGARES e ADEREÇOS próprios ═════════
//   O JORDÃO no deserto (x = MAR = 1500): a beira d'água de 104 virada RIO em 152 (aprovada: a água com ondas que correm, a areia, a faixa molhada, a espuma); a OUTRA margem
//     com a faixa verde da mata do Jordão (o capim de 152), juncos e poucas palmeiras, e depois a areia e as dunas (o rio corre no deserto); os respingos de 104.
//   O DESERTO (x = DSX = 3200): a areia de 151 (aprovada: grão, dunas baixas de uma cor, pedras soltas longe das cabeças); o CAMINHO de terra que vai para o fundo (ao longo
//     de −z) e se ENDIREITA (CAMINHO_K: 0 = torto com pedras no meio; 1 = reto e limpo, as pedras rolaram para os lados); JERUSALÉM ao longe (a cidade de muralha de 104).
//   NOVOS (todos de contorno de tinta, cores chapadas do traço): o CAMELO de perfil (regra 186), os GAFANHOTOS, o FAVO de mel com as abelhas, as SANDÁLIAS.
const MAR = 1500, DSX = 3200;
// ——— o JORDÃO ———
const areiaTx = textura('#e8d4a4', g => { for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,248,225' : '170,140,90'},${.10 + rnd(i * 3) * .14})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 2 + rnd(i) * 5, 1.5 + rnd(i + 1) * 3, 0, 0, 7); g.fill(); } }, 1);
const aguaTx = textura('#2f86c4', g => { for (let i = 0; i < 70; i++) { const y = rnd(i * 5) * 512, x = rnd(i * 7) * 512; g.strokeStyle = `rgba(${rnd(i) > .45 ? '200,236,255' : '20,80,140'},${.35 + rnd(i * 3) * .3})`; g.lineWidth = 4 + rnd(i) * 4; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 30, y - 10, x + 60 + rnd(i * 9) * 40, y); g.stroke(); } }, 1);
aguaTx.repeat.set(60, 4);
const RIO_M = new THREE.Mesh(new THREE.PlaneGeometry(400, 14), toon('#ffffff', { map: aguaTx })); RIO_M.rotation.x = -Math.PI / 2; RIO_M.position.set(MAR, 0.0, -2 - 7); scene.add(RIO_M);
const AGUA_Y = 0.0;   // a superfície da água (a AUDIT AG mede os olhos acima dela)
{ const ar = add(scene, new THREE.Mesh(box(400, 0.06, 26), toon('#ffffff', { map: areiaTx })), MAR, 0, 11, 0); ar.material.map.repeat.set(120, 8);
  const mol = new THREE.Mesh(new THREE.PlaneGeometry(400, 2.4), toon('#c8b080', { polygonOffset: true, polygonOffsetFactor: -2 })); mol.rotation.x = -Math.PI / 2; mol.position.set(MAR, 0.032, -0.8); scene.add(mol);   // a faixa de areia molhada
  // a OUTRA MARGEM no deserto: areia de z −16 para trás, a beira, JUNCOS verdes e poucas palmeiras (longe da linha das cabeças), as dunas ao fundo
  const ar2 = add(scene, new THREE.Mesh(box(400, 0.06, 120), toon('#ffffff', { map: areiaTx.clone() })), MAR, 0, -16 - 60, 0); ar2.material.map.repeat.set(120, 36); ar2.material.map.needsUpdate = true;
  { const mt = new THREE.Mesh(new THREE.PlaneGeometry(400, 14), toon('#ffffff', { map: capim('#8fa456', 40), polygonOffset: true, polygonOffsetFactor: -2 })); mt.rotation.x = -Math.PI / 2; mt.position.set(MAR, 0.033, -16 - 7.6); scene.add(mt); }   // a faixa VERDE da mata do Jordão na outra margem (14 m, chapada no chão: sem aresta): o deserto começa depois dela
  const ou = new THREE.Mesh(new THREE.PlaneGeometry(400, 1.2), toon('#c8b080', { polygonOffset: true, polygonOffsetFactor: -2 })); ou.rotation.x = -Math.PI / 2; ou.position.set(MAR, 0.034, -16.4); scene.add(ou);
  const junco = toon('#6f9a46');
  for (let i = 0; i < 60; i++) { const x = MAR - 30 + i * 1.0 + (rnd(i * 3.1) - 0.5) * 0.6, h = 0.7 + rnd(i * 5.7) * 0.6; const m = add(scene, new THREE.Mesh(cil(0.025, 0.045, h, 5), junco), x, h / 2, -16.6 - rnd(i * 2.3) * 0.8, 0.01); m.rotation.z = (rnd(i * 9.1) - 0.5) * 0.3; }
  for (const [dx, dz, h] of [[-16, -20, 4.6], [15, -21, 4.8], [27, -19.5, 4.4], [-27, -21.5, 4.7]]) palmeira(MAR + dx, dz, h);
  const duna = toon('#e0bf86'), duna2 = toon('#d4ae72');
  for (let i = 0; i < 9; i++) add(scene, new THREE.Mesh(elipG(22 + rnd(i * 3.7) * 14, 3.0 + rnd(i * 5.9) * 3.0, 12), duna), MAR + (i - 4) * 28 + (rnd(i * 7.3) - 0.5) * 8, 0, -55 - rnd(i * 2.1) * 20, 0);
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(elipG(30 + rnd(i * 4.1) * 18, 6 + rnd(i * 6.3) * 4, 16), duna2), MAR + (i - 2.5) * 46, 0, -110 - rnd(i * 1.9) * 20, 0); }
const ESPUMA = new THREE.Mesh(new THREE.PlaneGeometry(400, 0.35), new THREE.MeshBasicMaterial({ color: '#d8eaf2' })); ESPUMA.rotation.x = -Math.PI / 2; ESPUMA.position.set(MAR, 0.012, -2.05); scene.add(ESPUMA);
const BEIRA_Z = -2.05;   // a beira d'água: z menor que isto é ÁGUA
// os RESPINGOS (de 104/152): anéis brancos que se abrem onde alguém mergulha ou a água cai (função pura do tempo)
const RESP = Array.from({ length: 6 }, () => { const G = new THREE.Group(); scene.add(G); for (let i = 0; i < 2; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.12 + i * 0.07, 0.014, 6, 24), new THREE.MeshBasicMaterial({ color: '#f4fbff', transparent: true })); r.rotation.x = -Math.PI / 2; G.add(r); }
  for (let i = 0; i < 5; i++) G.add(new THREE.Mesh(esfera(0.018, 8, 6), new THREE.MeshBasicMaterial({ color: '#f4fbff' }))); G.visible = false; return G; });
let _ri = 0;
function respingo(P, a, s = 1) { if (a < 0 || a > 0.7) return; const G = RESP[_ri++]; if (!G) return; G.visible = true; G.position.set(P.x, 0.02, P.z); G.scale.setScalar(s); const k = a / 0.7;
  G.children.forEach((c, i) => { if (i < 2) { c.scale.setScalar(0.6 + 1.6 * k + i * 0.3); c.material.opacity = 0.9 * (1 - k); } else { const j = i - 2, an = j / 5 * 6.28; c.position.set(Math.cos(an) * 0.12 * (1 + 2 * k), 0.25 * Math.sin(Math.PI * Math.min(1, k * 1.6)), Math.sin(an) * 0.1 * (1 + 2 * k)); c.visible = k < 0.62; } }); }
// ——— o DESERTO (de 151) ———
{ add(scene, new THREE.Mesh(box(300, 0.06, 300), toon('#ffffff', { map: terraTx('#e2c48e', 44) })), DSX, 0, -30, 0);
  const duna = toon('#d9b57c');
  for (let i = 0; i < 9; i++) add(scene, new THREE.Mesh(elipG(22 + rnd(i * 3.1) * 16, 3.5 + rnd(i * 5.3) * 3.5, 14), duna), DSX + (i - 4) * 30 + (rnd(i * 7.7) - 0.5) * 10, 0, -95 - rnd(i * 2.9) * 30, 0);
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(elipG(30 + rnd(i * 4.4) * 20, 5 + rnd(i * 6.6) * 4, 16), toon('#cfa870')), DSX + (i - 2.5) * 48, 0, -150 - rnd(i * 1.7) * 20, 0);
  // dunas do lado de lá da estrada (o fundo dos planos de lado, câmera em +x olhando −x)
  for (let i = 0; i < 7; i++) add(scene, new THREE.Mesh(elipG(14 + rnd(i * 2.3) * 10, 2.6 + rnd(i * 4.9) * 2.4, 10), duna), DSX - 70 - rnd(i * 6.1) * 30, 0, 20 - i * 24, 0);
  // pedras soltas longe da estrada (dos lados e ao fundo)
  for (const [dx, dz, r, i] of [[-7.5, -9, 0.55, 1], [6.8, -12, 0.7, 2], [-12, -24, 0.6, 3], [10.5, -30, 0.8, 0], [-9, 3, 0.5, 2], [13, -6, 0.6, 1]]) rocha(DSX + dx, dz, r, i, 0.6);
}
// ——— o CAMINHO que se endireita (Is 40,3: "endireitai as veredas"): uma faixa de terra de CAM_L m para o fundo (−z) a partir de z = CAM_Z0; o eixo x(z) = DSX + A·(1 − k)·curva(z)
//   (k = CAMINHO_K, função pura do tempo, posta em todo quadro); as PEDRAS do caminho: no meio dele com k = 0, rolam para fora (girando) até k = 1 ———
const CAM_Z0 = 6, CAM_L = 76, CAM_N = 152, CAM_W = 1.7, CAM_A = 1.9;
const curvaCaminho = z => Math.sin((CAM_Z0 - z) * 0.42) + 0.4 * Math.sin((CAM_Z0 - z) * 0.17 + 0.5);   // (a forma TORTA: duas ondas somadas, nunca maior que ~1,4)
const eixoCaminho = (z, k) => DSX + CAM_A * (1 - k) * curvaCaminho(z) * Math.min(1, (CAM_Z0 - z) / 3.5);   // (perto da câmera, nos primeiros 3,5 m, a curva começa em zero: a ponta da frente fica no lugar)
const CAMINHO = new THREE.Mesh(new THREE.PlaneGeometry(CAM_W, CAM_L, 1, CAM_N), toon('#ffffff', { map: terraTx('#96633a', 1), polygonOffset: true, polygonOffsetFactor: -3 }));   // (terra BATIDA, bem mais escura que a areia: o caminho se lê de longe)
CAMINHO.material.map.repeat.set(1, 26); CAMINHO.rotation.x = -Math.PI / 2; scene.add(CAMINHO); CAMINHO.frustumCulled = false;
let CAMINHO_K = -1;
function caminho(k) { k = clamp(k); if (k === CAMINHO_K) return; CAMINHO_K = k; const p = CAMINHO.geometry.attributes.position;
  // PlaneGeometry deitada (rotação −90° em x: o y local vira −z do mundo): a linha j = 0 é a ponta de TRÁS (z = CAM_Z0 − CAM_L), a linha CAM_N a da frente (z = CAM_Z0);
  //   cada linha tem a borda esquerda (coluna 0) e a direita (coluna 1), a meia largura na horizontal a partir do eixo (a ordem e a face de cima ficam as da PlaneGeometry)
  for (let j = 0; j <= CAM_N; j++) { const z = CAM_Z0 - CAM_L + j * CAM_L / CAM_N, x = eixoCaminho(z, k);
    p.setXYZ(j * 2, x - CAM_W / 2, -z, 0); p.setXYZ(j * 2 + 1, x + CAM_W / 2, -z, 0); }
  p.needsUpdate = true; CAMINHO.geometry.computeBoundingSphere(); CAMINHO.geometry.computeBoundingBox(); }
CAMINHO.position.set(0, 0.035, 0);
caminho(0);
const PEDRAS_C = [];   // [grupo, z, lado para onde rola, raio]
{ const mats = [toon('#9a8a74'), toon('#8a7a66'), toon('#a8987e')];
  for (const [z, sd, r, c] of [[-2.6, 1, 0.26, 0], [-5.2, -1, 0.32, 1], [-8.4, 1, 0.28, 2], [-12.5, -1, 0.36, 0], [-17.5, 1, 0.34, 1], [-23, -1, 0.4, 2]]) {
    const G = new THREE.Group(); scene.add(G); const m = add(G, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), mats[c]), 0, 0, 0, 0.03); m.scale.set(1.2, 0.75, 1);
    PEDRAS_C.push([G, z, sd, r]); } }
// as pedras no estado k do caminho: no eixo torto com k = 0; com k → 1 rolam para fora da estrada RETA (a borda + 0,35 m), girando no sentido do rolar
function pedrasCaminho(k) { k = clamp(k); for (const [G, z, sd, r] of PEDRAS_C) { const x0 = eixoCaminho(z, 0), x1 = DSX + sd * (CAM_W / 2 + 0.35 + r), kk = sm(clamp((k - 0.05) / 0.8));
    G.visible = true; G.position.set(lerp(x0, x1, kk), r * 0.75 * 0.62, z); G.rotation.set(0, 0, -(x1 - x0) * kk / r); G.updateMatrixWorld(true); } }
pedrasCaminho(0);
// ——— o CAMELO de PERFIL (regra 186: a silhueta lê pela corcova, o pescoço comprido em S e as pernas finas) — corpo de elipsoides com contorno de tinta, olho branco com pupila ———
const CAMELO = new THREE.Group(); scene.add(CAMELO);
{ const c1 = toon('#c8995a'), c2 = toon('#b0844a'), c3 = toon('#e2c08a'), esc = toon('#3a281a');
  add(CAMELO, new THREE.Mesh(elipG(0.78, 0.36, 0.32, 20, 14), c1), 0, 1.38, 0, 0.03);                 // o corpo
  add(CAMELO, new THREE.Mesh(elipG(0.36, 0.34, 0.26, 18, 12), c1), -0.05, 1.70, 0, 0.03);              // a CORCOVA
  add(CAMELO, new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0.62, 1.45, 0), V3(0.95, 1.38, 0), V3(1.12, 1.62, 0), V3(1.12, 2.0, 0)]), 16, 0.12, 10, false), c1), 0, 0, 0, 0.03);   // o pescoço em S
  const Hd = new THREE.Group(); Hd.position.set(1.18, 2.05, 0); CAMELO.add(Hd);
  add(Hd, new THREE.Mesh(elipG(0.24, 0.12, 0.12, 16, 10), c1), 0.08, 0, 0, 0.025);                     // a cabeça comprida
  add(Hd, new THREE.Mesh(elipG(0.1, 0.085, 0.1, 12, 8), c3), 0.27, -0.03, 0, 0.015);                    // o focinho claro
  for (const s of [-1, 1]) { add(Hd, new THREE.Mesh(esfera(0.035, 10, 8), new THREE.MeshBasicMaterial({ color: '#fff6e0' })), 0.06, 0.05, s * 0.1, 0.006);
    add(Hd, new THREE.Mesh(esfera(0.02, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), 0.075, 0.05, s * 0.118, 0);
    const o = add(Hd, new THREE.Mesh(elipG(0.03, 0.06, 0.025, 8, 6), c2), -0.08, 0.12, s * 0.07, 0.01); o.rotation.z = 0.3; }
  for (const [dx, dz] of [[-0.55, 0.16], [-0.5, -0.16], [0.5, 0.16], [0.56, -0.16]]) { const L = new THREE.Group(); L.position.set(dx, 1.15, dz); CAMELO.add(L);
    add(L, new THREE.Mesh(cil(0.07, 0.055, 0.6, 10), c1), 0, -0.3, 0, 0.02); add(L, new THREE.Mesh(esfera(0.07, 10, 8), c2), 0, -0.6, 0, 0.012);   // a coxa e o joelho
    add(L, new THREE.Mesh(cil(0.05, 0.045, 0.5, 10), c1), 0, -0.86, 0, 0.018); add(L, new THREE.Mesh(elipG(0.09, 0.035, 0.08, 10, 6), c2), 0.02, -1.12, 0, 0.012); }   // a canela e o pé largo
  add(CAMELO, new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(-0.76, 1.45, 0), V3(-0.86, 1.3, 0), V3(-0.88, 1.05, 0)]), 8, 0.03, 6, false), c2), 0, 0, 0, 0.012);   // o rabo
  add(CAMELO, new THREE.Mesh(esfera(0.05, 8, 6), esc), -0.88, 1.02, 0, 0.01);
  CAMELO.visible = false; }
// ——— os GAFANHOTOS (3): corpo comprido verde-oliva, a cabeça com o olho grande, as patas de trás dobradas em "V" bem marcadas, as antenas; de PERFIL (tamanho de desenho: 0,13 m) ———
const mkGafanhoto = () => { const G = new THREE.Group(); scene.add(G); const v = toon('#8aa03c'), v2 = toon('#6a7e2a'), pe = toon('#5a6a22');
  add(G, new THREE.Mesh(elipG(0.065, 0.02, 0.02, 14, 8), v), 0, 0.04, 0, 0.004);
  add(G, new THREE.Mesh(elipG(0.022, 0.022, 0.02, 10, 8), v2), 0.07, 0.048, 0, 0.004);
  for (const s of [-1, 1]) { add(G, new THREE.Mesh(esfera(0.009, 8, 6), new THREE.MeshBasicMaterial({ color: '#fff6e0' })), 0.08, 0.056, s * 0.016, 0.002); add(G, new THREE.Mesh(esfera(0.005, 6, 4), new THREE.MeshBasicMaterial({ color: INK })), 0.086, 0.057, s * 0.02, 0);
    const c = add(G, new THREE.Mesh(box(0.07, 0.008, 0.008), pe), 0.0, 0.07, s * 0.022, 0.002); c.rotation.z = 0.75; c.position.set(-0.02, 0.07, s * 0.022);   // a coxa de trás (para cima)
    const ca = add(G, new THREE.Mesh(box(0.075, 0.006, 0.006), pe), -0.035, 0.035, s * 0.024, 0.002); ca.rotation.z = -0.95;                                     // a canela (para baixo: o "V")
    for (const dx of [0.03, 0.055]) { const p = add(G, new THREE.Mesh(box(0.004, 0.035, 0.004), pe), dx, 0.02, s * 0.02, 0.0015); p.rotation.z = 0.2; }
    const an = add(G, new THREE.Mesh(cil(0.002, 0.002, 0.07, 4), pe), 0.1, 0.085, s * 0.01, 0); an.rotation.z = -0.9; }
  const asa = add(G, new THREE.Mesh(elipG(0.05, 0.008, 0.016, 10, 6), toon('#a8b860')), -0.005, 0.058, 0, 0.003); asa.rotation.z = 0.08;
  G.visible = false; return G; };
const GAFANHOTOS = [mkGafanhoto(), mkGafanhoto(), mkGafanhoto()];
const GAF_S = 1.6;   // (de desenho, maiores que o real: no close da pedra cada um tem ≥ 3% da altura e o bando ≥ 10%: regras 27/134)
// a PEDRA chata onde os gafanhotos pulam (16) e a das SANDÁLIAS (21)
const PEDRA_G = new THREE.Mesh(new THREE.DodecahedronGeometry(1, 1), toon('#b08c6a')); scene.add(PEDRA_G); PEDRA_G.scale.set(0.42, 0.16, 0.3); contornoInfla(PEDRA_G, 0.02); PEDRA_G.visible = false;
// ——— o FAVO de mel (17): a placa de cera com os alvéolos HEXAGONAIS desenhados (dourado), a borda clara e uma GOTA de mel que desce; duas ABELHAS voando em volta ———
const favoCv = (() => { const c = canvas(256, 192), g = c.getContext('2d'); g.fillStyle = '#e8a820'; g.fillRect(0, 0, 256, 192); g.strokeStyle = '#a86a10'; g.lineWidth = 4; const r = 14;
  for (let row = 0; row < 9; row++) for (let col = 0; col < 11; col++) { const cx = col * r * 1.75 + (row % 2) * r * 0.875, cy = row * r * 1.5; g.beginPath(); for (let i = 0; i <= 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; g.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); } g.fillStyle = (row * 3 + col) % 4 ? '#f2b830' : '#ffd060'; g.fill(); g.stroke(); }
  return c; })();
const FAVO_W = 0.36, FAVO_H = 0.28;
const FAVO = new THREE.Group(); scene.add(FAVO);
{ const sh = new THREE.Shape(); const w = FAVO_W / 2, h = FAVO_H / 2; sh.moveTo(-w, -h * 0.6); sh.quadraticCurveTo(-w, h, -w * 0.2, h); sh.quadraticCurveTo(w * 0.7, h * 1.05, w, h * 0.2); sh.quadraticCurveTo(w * 1.02, -h, w * 0.2, -h); sh.quadraticCurveTo(-w * 0.8, -h * 1.05, -w, -h * 0.6);
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.04, bevelEnabled: false }); geo.translate(0, 0, -0.02);
  const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, (geo.attributes.position.getX(i) + w) / (2 * w), (geo.attributes.position.getY(i) + h) / (2 * h));
  const t = tex(favoCv); add(FAVO, new THREE.Mesh(geo, toon('#ffffff', { map: t })), 0, 0, 0, 0.012); }
const GOTA_MEL = new THREE.Mesh(elipG(0.016, 0.026, 0.016, 10, 8), toon('#f0a010', { emissive: new THREE.Color('#804800'), emissiveIntensity: 0.3 })); contornoInfla(GOTA_MEL, 0.003); scene.add(GOTA_MEL); GOTA_MEL.visible = false;
const mkAbelha = () => { const G = new THREE.Group(); scene.add(G); add(G, new THREE.Mesh(elipG(0.03, 0.022, 0.022, 10, 8), toon('#f2c230')), 0, 0, 0, 0.004);
  for (const dx of [-0.008, 0.012]) add(G, new THREE.Mesh(cil(0.0225, 0.0225, 0.007, 10), toon('#2a2018')), dx, 0, 0, 0).rotation.z = Math.PI / 2;
  const asas = []; for (const s of [-1, 1]) { const a = add(G, new THREE.Mesh(elipG(0.018, 0.004, 0.028, 8, 4), new THREE.MeshBasicMaterial({ color: '#f4fbff' })), 0, 0.022, s * 0.02, 0.002); asas.push(a); }
  G.userData.asas = asas; G.visible = false; return G; };
const ABELHAS = [mkAbelha(), mkAbelha()];
// ——— as SANDÁLIAS (21): a sola de couro e as CORREIAS cruzadas (a "correia das sandálias"), um par, sobre a pedra chata ———
const mkSandalia = () => { const G = new THREE.Group(); scene.add(G); const sola = toon('#8a5a32'), cor = toon('#5a3418');
  add(G, new THREE.Mesh(elipG(0.065, 0.012, 0.14, 14, 6), sola), 0, 0.012, 0, 0.006);
  for (const [z, r] of [[0.07, 0.5], [0.0, -0.5], [-0.07, 0.4]]) { const c = add(G, new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.008, 6, 14, Math.PI), cor), 0, 0.02, z, 0.003); c.rotation.y = r; }
  add(G, new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.007, 6, 14, Math.PI * 1.3), cor), 0, 0.03, -0.13, 0.003).rotation.y = Math.PI / 2;   // a tira do calcanhar
  G.visible = false; return G; };
const SANDALIAS = [mkSandalia(), mkSandalia()];
