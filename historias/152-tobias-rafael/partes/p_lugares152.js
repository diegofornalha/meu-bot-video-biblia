// ═════════ [152] LUGARES e ADEREÇOS próprios — só peças JÁ aprovadas (regra 191): a beira d'água de 104 (areia, faixa molhada, espuma, água com ondas) virada RIO
//   (a outra margem com capim e palmeiras a 13 m), o PEIXE 3D sem sangue de 104 (mkPeixe, inteiro), os respingos de 104, o CACHORRINHO de 110 (mkCachorrinho),
//   o DESERTO do Egito (a areia de 104 + duas pirâmides lisas ao longe), o BRASEIRO de barro (o pote de 099/104 com brasas) e o JARRO com TAMPA de barro ═════════
const MAR = 1500, EGX = 2600;
// ——— o RIO TIGRE (x = 1500): a água corre na tela (a textura anda: função pura de t), a margem de areia da frente e a OUTRA MARGEM (capim, palmeiras) ———
const areiaTx = textura('#e8d4a4', g => { for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,248,225' : '170,140,90'},${.10 + rnd(i * 3) * .14})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 2 + rnd(i) * 5, 1.5 + rnd(i + 1) * 3, 0, 0, 7); g.fill(); } }, 1);
const aguaTx = textura('#2f86c4', g => { for (let i = 0; i < 70; i++) { const y = rnd(i * 5) * 512, x = rnd(i * 7) * 512; g.strokeStyle = `rgba(${rnd(i) > .45 ? '200,236,255' : '20,80,140'},${.35 + rnd(i * 3) * .3})`; g.lineWidth = 4 + rnd(i) * 4; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 30, y - 10, x + 60 + rnd(i * 9) * 40, y); g.stroke(); } }, 1);
aguaTx.repeat.set(60, 4);
const RIO_M = new THREE.Mesh(new THREE.PlaneGeometry(400, 14), toon('#ffffff', { map: aguaTx })); RIO_M.rotation.x = -Math.PI / 2; RIO_M.position.set(MAR, 0.0, -2 - 7); scene.add(RIO_M);
{ const ar = add(scene, new THREE.Mesh(box(400, 0.06, 26), toon('#ffffff', { map: areiaTx })), MAR, 0, 11, 0); ar.material.map.repeat.set(120, 8);
  const mol = new THREE.Mesh(new THREE.PlaneGeometry(400, 2.4), toon('#c8b080', { polygonOffset: true, polygonOffsetFactor: -2 })); mol.rotation.x = -Math.PI / 2; mol.position.set(MAR, 0.032, -0.8); scene.add(mol);   // a faixa de areia molhada
  // a OUTRA MARGEM (o rio tem dois lados: nunca um mar aberto até o horizonte): capim de z −16 para trás, a beira de areia e palmeiras, os morros ao fundo
  add(scene, new THREE.Mesh(box(400, 0.06, 120), toon('#ffffff', { map: capim('#a2b862', 40) })), MAR, 0, -16 - 60, 0);
  const ou = new THREE.Mesh(new THREE.PlaneGeometry(400, 1.2), toon('#d8c088', { polygonOffset: true, polygonOffsetFactor: -2 })); ou.rotation.x = -Math.PI / 2; ou.position.set(MAR, 0.034, -16.4); scene.add(ou);
  for (const [dx, dz, h] of [[-14, -19, 4.4], [-7.5, -21, 4.8], [-1.5, -18.5, 4.2], [5, -20, 4.6], [11.5, -19, 4.3], [18, -21.5, 4.9], [-22, -20, 4.5], [25, -19, 4.4]]) palmeira(MAR + dx, dz, h);
  morros(MAR, -90, 6, 190); }
const ESPUMA = new THREE.Mesh(new THREE.PlaneGeometry(400, 0.35), new THREE.MeshBasicMaterial({ color: '#f4fbff' })); ESPUMA.rotation.x = -Math.PI / 2; ESPUMA.position.set(MAR, 0.012, -2.05); scene.add(ESPUMA);
// ——— o PEIXE (de 104: 3D com contorno, olho branco e pupila; nada de sangue). Aqui UM só, grande ("um peixe enorme"): 0,8 m — nenhum outro peixe no quadro (régua: regra 157)
function mkPeixe(cor, ruim = false, s = 1) { const G = new THREE.Group(); scene.add(G);
  const L = ruim ? 0.17 : 0.13, A = ruim ? 0.04 : 0.058;
  add(G, new THREE.Mesh(elipG(L, A, 0.032), toon(cor)), 0, 0, 0, 0.006);
  const cauda = add(G, new THREE.Mesh(new THREE.ConeGeometry(A * 1.1, 0.09, 4), toon(cor)), -L - 0.03, 0, 0, 0.005); cauda.rotation.z = -Math.PI / 2; cauda.scale.z = 0.25;
  if (ruim) for (let i = 0; i < 4; i++) add(G, new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.05, 4), toon('#4a4a3a')), -0.08 + i * 0.05, A + 0.012, 0, 0.003);
  else { const d = add(G, new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.05, 4), toon(mixc(cor, '#ffffff', 0.3))), 0.0, A + 0.01, 0, 0.004); d.scale.z = 0.25; }
  for (const sz of [-1, 1]) { add(G, new THREE.Mesh(esfera(0.014, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' })), L * 0.62, A * 0.25, sz * 0.026, 0); add(G, new THREE.Mesh(esfera(0.008, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), L * 0.65, A * 0.25, sz * 0.033, 0); }
  G.scale.setScalar(s); G.visible = false; G.userData.ruim = ruim; return G; }
const PEIXE = mkPeixe('#7a9fd0', false, 3.4);   // [r1] prateado AZULADO (o cinza neutro junto da água azul lia como franja cinza no ceu) (Δ luminância ≥ 40 da túnica azul de Tobias) (contra a areia creme e a túnica de Tobias: regra 55)
PEIXE.scale.z = 3.4 * 1.6;   // o corpo um pouco mais grosso de perfil (o mesmo desenho)
// os RESPINGOS (de 104): anéis brancos que se abrem onde o peixe sai/entra na água (função pura do tempo)
const RESP = Array.from({ length: 4 }, () => { const G = new THREE.Group(); scene.add(G); for (let i = 0; i < 2; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.12 + i * 0.07, 0.014, 6, 24), new THREE.MeshBasicMaterial({ color: '#f4fbff', transparent: true })); r.rotation.x = -Math.PI / 2; G.add(r); }
  for (let i = 0; i < 5; i++) G.add(new THREE.Mesh(esfera(0.018, 8, 6), new THREE.MeshBasicMaterial({ color: '#f4fbff' }))); G.visible = false; return G; });
let _ri = 0;
function respingo(P, a, s = 1) { if (a < 0 || a > 0.7) return; const G = RESP[_ri++]; if (!G) return; G.visible = true; G.position.set(P.x, 0.02, P.z); G.scale.setScalar(s); const k = a / 0.7;
  G.children.forEach((c, i) => { if (i < 2) { c.scale.setScalar(0.6 + 1.6 * k + i * 0.3); c.material.opacity = 0.9 * (1 - k); } else { const j = i - 2, an = j / 5 * 6.28; c.position.set(Math.cos(an) * 0.12 * (1 + 2 * k), 0.25 * Math.sin(Math.PI * Math.min(1, k * 1.6)), Math.sin(an) * 0.1 * (1 + 2 * k)); c.visible = k < 0.62; } }); }
// ——— o CACHORRO da família (o cachorrinho de 110-mulher-cananeia, aprovado: o corpo roliço, a orelha caída, o rabo que abana), de PERFIL na tela (regra 186) ———
const SOMBRA_C = new THREE.MeshBasicMaterial({ color: '#2a1a10', transparent: true, opacity: 0.25, depthWrite: false });
function mkCachorrinho(cor, claro, escuro) {
  const G = new THREE.Group(); scene.add(G); const c1 = toon(cor), c2 = toon(claro), c3 = toon(escuro), esc = toon('#2a1c18');
  const sombra = new THREE.Mesh(new THREE.CircleGeometry(0.42, 20), SOMBRA_C); sombra.rotation.x = -Math.PI / 2; sombra.position.y = 0.012; sombra.scale.set(1.05, 0.5, 1); G.add(sombra);
  add(G, new THREE.Mesh(esfera(1, 20, 14), c1), -0.02, 0.36, 0, 0.025).scale.set(0.30, 0.19, 0.19);
  add(G, new THREE.Mesh(esfera(1, 16, 10), c2), 0.04, 0.30, 0, 0).scale.set(0.22, 0.12, 0.16);
  const pernas = []; for (const [dx, dz] of [[-0.18, 0.1], [-0.18, -0.1], [0.16, 0.1], [0.16, -0.1]]) { const p = new THREE.Group(); p.position.set(dx, 0.26, dz); G.add(p);
    add(p, new THREE.Mesh(cil(0.055, 0.05, 0.24, 10), c1), 0, -0.12, 0, 0.012); add(p, new THREE.Mesh(esfera(0.062, 12, 10), c2), 0.012, -0.235, 0, 0.008).scale.set(1.2, 0.8, 1.1); pernas.push(p); }
  const N = new THREE.Group(); N.position.set(0.20, 0.46, 0); G.add(N);
  const Hd = new THREE.Group(); Hd.position.set(0.10, 0.08, 0); N.add(Hd);
  add(Hd, new THREE.Mesh(esfera(0.19, 20, 16), c1), 0, 0, 0, 0.016);
  add(Hd, new THREE.Mesh(esfera(1, 16, 12), c2), 0.15, -0.06, 0, 0.012).scale.set(0.10, 0.075, 0.095);
  add(Hd, new THREE.Mesh(esfera(0.034, 10, 8), esc), 0.245, -0.035, 0, 0.006);
  for (const s of [-1, 1]) {
    const o = add(Hd, new THREE.Mesh(esfera(1, 12, 10), c3), -0.09, -0.02, s * 0.15, 0.01); o.scale.set(0.06, 0.13, 0.035); o.rotation.x = s * 0.3;
    add(Hd, new THREE.Mesh(esfera(0.045, 12, 10), new THREE.MeshBasicMaterial({ color: '#fff6e0' })), 0.145, 0.06, s * 0.095, 0.006);
    add(Hd, new THREE.Mesh(esfera(0.03, 10, 8), new THREE.MeshBasicMaterial({ color: INK })), 0.17, 0.065, s * 0.1, 0);
    add(Hd, new THREE.Mesh(esfera(0.011, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.19, 0.08, s * 0.105, 0); }
  const rabo = new THREE.Group(); rabo.position.set(-0.30, 0.42, 0); G.add(rabo);
  add(rabo, new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0, 0, 0), V3(-0.08, 0.06, 0), V3(-0.12, 0.14, 0), V3(-0.08, 0.2, 0)]), 12, 0.03, 8, false), c1), 0, 0, 0, 0.01);
  G.visible = false; return { G, N, H: Hd, pernas, rabo }; }
const CAO = mkCachorrinho('#c8945a', '#f6e6c8', '#8a5a34'), CAO_S = 0.78;
let _cao = null;   // AUDIT: o cachorro neste quadro ({ G, anda })
// o cachorro em (x, z), virado para dir (+1 = anda para +x, −1 = para −x); anda = trota (pernas e passo); o rabo abana — tudo função pura de t
function cachorro(t, x, z, dir = 1, anda = false, olha = 0) { const C = CAO; C.G.visible = true; C.G.position.set(x, 0, z); C.G.rotation.set(0, dir > 0 ? 0 : Math.PI, 0); C.G.scale.setScalar(CAO_S);
  C.pernas.forEach((p, i) => p.rotation.set(0, 0, anda ? 0.45 * Math.sin(t * 16 + (i === 0 || i === 3 ? 0 : Math.PI)) : 0)); C.G.position.y = anda ? 0.015 * Math.abs(Math.sin(t * 16)) : 0;
  C.N.rotation.set(0, 0, 0.25 * olha); C.rabo.rotation.set(0, Math.sin(t * 11) * 0.45, 0); C.G.updateMatrixWorld(true); _cao = { G: C.G, anda, x, z }; }
// ——— o DESERTO do EGITO (x = 2600): a areia de 104 de lado a lado e DUAS PIRÂMIDES lisas (cone de 4 lados, cor de pedra clara) bem ao fundo, à noite clara ———
{ const ar = add(scene, new THREE.Mesh(box(400, 0.06, 400), toon('#ffffff', { map: areiaTx.clone() })), EGX, 0, -150, 0); ar.material.map.repeat.set(160, 160); ar.material.map.needsUpdate = true;
  const pedra = toon('#d8c08a');
  for (const [dx, dz, r, h] of [[-26, -95, 22, 26], [24, -120, 18, 21]]) { const m = add(scene, new THREE.Mesh(new THREE.ConeGeometry(r, h, 4, 1), pedra), EGX + dx, h / 2, dz, 0.0); m.rotation.y = Math.PI / 4 + 0.25; }
  for (const [dx, dz] of [[-6, -14], [7, -17], [-13, -9]]) add(scene, new THREE.Mesh(elipG(1.4, 0.35, 0.9), toon('#d8bc84')), EGX + dx, 0.05, dz, 0.012); }
// ——— o JARRO de barro com TAMPA (onde o espírito fica PRESO): o corpo do pote de 099/104 (bojo e gargalo), a tampa é um disco com pegador; tudo em grupo, origem = o chão ———
const JARRO = new THREE.Group(); scene.add(JARRO); const TAMPA_J = new THREE.Group(); JARRO.add(TAMPA_J); const JARRO_H = 0.62;
{ const barroJ = toon('#b8683a'), barroE = toon('#8a4a28');
  add(JARRO, new THREE.Mesh(elipG(0.22, 0.26, 0.22, 20, 14), barroJ), 0, 0.27, 0, 0.012);
  add(JARRO, new THREE.Mesh(cil(0.12, 0.16, 0.14, 18), barroJ), 0, 0.53, 0, 0.01);
  add(JARRO, new THREE.Mesh(cil(0.15, 0.15, 0.035, 18), barroE), 0, 0.6, 0, 0.008);
  add(TAMPA_J, new THREE.Mesh(cil(0.165, 0.165, 0.035, 18), barroE), 0, 0.0, 0, 0.008);
  add(TAMPA_J, new THREE.Mesh(esfera(0.045, 12, 10), barroE), 0, 0.04, 0, 0.006);
  JARRO.visible = false; }
// ——— o BRASEIRO de barro (o pote baixo com BRASAS alaranjadas: nada de chama alta perto de gente) — de onde sobe a FUMAÇA ———
const BRASEIRO = new THREE.Group(); scene.add(BRASEIRO); const BRAS_H = 0.42;
{ add(BRASEIRO, new THREE.Mesh(cil(0.24, 0.16, 0.3, 18), toon('#a85a32')), 0, 0.15, 0, 0.012);
  add(BRASEIRO, new THREE.Mesh(cil(0.26, 0.26, 0.04, 18), toon('#8a4a28')), 0, 0.31, 0, 0.008);
  // (regras 83/107: BRASA, não fruta — carvões ESCUROS achatados e irregulares, só alguns em brasa vermelho-viva; bolas laranja lisas liam como cesto de laranjas)
  for (let i = 0; i < 13; i++) { const a = i * 2.39, r = 0.04 + 0.16 * Math.sqrt(i / 13), q = add(BRASEIRO, new THREE.Mesh(esfera(0.04 + 0.012 * (i % 3), 7, 5), new THREE.MeshBasicMaterial({ color: i % 3 === 1 ? '#ff4a12' : i % 3 === 2 ? '#3a2a24' : '#241a18' })), Math.cos(a) * r, 0.325 + 0.008 * (i % 2), Math.sin(a) * r * 0.85, 0.006); q.scale.set(1.25, 0.5, 0.9); q.rotation.y = i; }
  BRASEIRO.visible = false; }
// [r1 · bloqueante 2] a FOLHA152 larga (aberta no 17b, na mão de Tobias) e as partes do peixe — CORAÇÃO, FÍGADO e FEL: formas lisas de cor fechada, nada de sangue nem de
//   corte; a TROUXINHA (24, 28) é a MESMA folha FECHADA (o mesmo verde, a nervura, as duas pontas da folha e o nó claro): nunca uma bola lisa (lia como limão)
const FOLHA_L = 0.36, FOLHA_W = 0.08, VERDE_F = '#8cc050', NERV_F = '#4a7f2c';
const folhaGeo = (k = 1) => { const s = new THREE.Shape(), L = FOLHA_L * k / 2, w = 2 * FOLHA_W * k; s.moveTo(-L, 0); s.quadraticCurveTo(0, w, L, 0); s.quadraticCurveTo(0, -w, -L, 0); const g = new THREE.ShapeGeometry(s, 14); g.rotateX(-Math.PI / 2); return g; };
const FOLHA152 = new THREE.Group(); scene.add(FOLHA152);
{ add(FOLHA152, new THREE.Mesh(folhaGeo(), toon(VERDE_F, { side: THREE.DoubleSide })), 0, 0, 0, 0);
  add(FOLHA152, new THREE.Mesh(folhaGeo(1.06), new THREE.MeshBasicMaterial({ color: INK, side: THREE.DoubleSide })), 0, -0.004, 0, 0);   // o contorno de tinta
  add(FOLHA152, new THREE.Mesh(box(FOLHA_L * 0.86, 0.004, 0.008), toon(NERV_F)), 0, 0.003, 0, 0);   // a nervura
  FOLHA152.visible = false; }
const mkParte = (rx, ry, rz, cor) => { const m = new THREE.Mesh(elipG(rx, ry, rz), toon(cor)); contornoInfla(m, 0.004); scene.add(m); m.visible = false; return m; };
const PARTES = { coracao: mkParte(0.05, 0.058, 0.042, '#5c2430'), figado: mkParte(0.075, 0.032, 0.052, '#4a2a1e'), fel: mkParte(0.03, 0.034, 0.03, '#d8d050') };   // (cores FECHADAS e escuras, nada de vermelho de sangue; o fel amarelo; todas a ≥ 40 de luminância da túnica azul: regra 55)
const TROUXA = new THREE.Group(); scene.add(TROUXA);
{ const v = toon(VERDE_F); add(TROUXA, new THREE.Mesh(elipG(0.11, 0.042, 0.06), v), 0, 0, 0, 0.007);
  for (const sx of [-1, 1]) { const c = add(TROUXA, new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.09, 8), v), sx * 0.135, 0.008, 0, 0.005); c.rotation.z = -sx * Math.PI / 2; c.scale.z = 0.45; }   // as duas PONTAS da folha
  add(TROUXA, new THREE.Mesh(box(0.2, 0.006, 0.008), toon(NERV_F)), 0, 0.042, 0, 0);   // a nervura por cima
  const n = add(TROUXA, new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.008, 6, 18), toon('#efe2c0')), 0, 0, 0, 0.003); n.rotation.y = Math.PI / 2; n.scale.set(1.25, 0.9, 1);   // o nó (fio claro)
  TROUXA.visible = false; }
// [r1 · bloqueante 1] a PAREDE da casa de Tobit (CASA_J) com as manchas do barro SUAVES (as mesmas manchas, desfocadas 4 px): com a luz de Rafael (aditiva) estourando no
//   barro claro, a borda dura de cada mancha aparecia DENTRO da luz (GLOW COM BORDA DURA, regra 140); a parede fica igual de longe
{ const P = CASA_J, M = scene.children.find(m => m.isMesh && Math.abs(m.position.x - P[0]) < 0.01 && Math.abs(m.position.z - P[1]) < 0.01 && Math.abs(m.position.y - P[3] / 2) < 0.01);
  if (M) M.material.map = textura('#e2c89a', g => { g.filter = 'blur(4px)'; for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,220' : '160,120,80'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 2);
  else throw new Error('CASA_J: a parede não foi achada'); }

// [r1 · bloqueantes 2/3] a PEDRA chata da margem (o topo a PEDRA_H): Tobias põe o peixe nela no fim do 16; no 17b o lado de cima do peixe fica à altura das mãos dele
const PEDRA_H = 0.22, PEDRA152 = new THREE.Mesh(new THREE.DodecahedronGeometry(1, 1), toon('#6e6254')); scene.add(PEDRA152); PEDRA152.scale.set(0.16, PEDRA_H, 0.36); contornoInfla(PEDRA152, 0.02); PEDRA152.visible = false;
// [r1 · não bloqueante] a FESTA (32): um varal de BANDEIRINHAS coloridas no alto do muro do quintal de Raguel (sem letras; bem acima das cabeças)
const FESTAO = new THREE.Group(); scene.add(FESTAO);
{ const x0 = AX - 19.8, x1 = AX - 11.2, z = 0.4 - 2.4 + 0.22, yT = 2.55, n = 26, cores = ['#d8463a', '#f0c040', '#f4efe0', '#4f9a4a', '#3f78c8'];
  const fio = []; for (let i = 0; i <= 40; i++) { const u = i / 40; fio.push(V3(lerp(x0, x1, u), yT - 0.18 * Math.sin(Math.PI * ((u * 3) % 1)), z)); }
  add(FESTAO, new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(fio), 120, 0.008, 5), new THREE.MeshBasicMaterial({ color: INK })), 0, 0, 0, 0);
  const tri = new THREE.Shape(); tri.moveTo(-0.11, 0); tri.lineTo(0.11, 0); tri.lineTo(0, -0.24); tri.lineTo(-0.11, 0);
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, x = lerp(x0, x1, u), y = yT - 0.18 * Math.sin(Math.PI * ((u * 3) % 1));
    const m = add(FESTAO, new THREE.Mesh(new THREE.ShapeGeometry(tri), toon(cores[i % cores.length], { side: THREE.DoubleSide })), x, y, z, 0);
    add(FESTAO, new THREE.Mesh(new THREE.ShapeGeometry(tri), new THREE.MeshBasicMaterial({ color: INK, side: THREE.DoubleSide })), x, y + 0.012, z - 0.004, 0).scale.set(1.15, 1.12, 1); }
  FESTAO.visible = false; }
// [r1 · não bloqueante] o QUARTO à noite (28, 29, 31): uma JANELINHA alta na parede do fundo com o céu ESCURO e estrelas (a noite se lê; nada de lua redonda)
const JANELA152 = new THREE.Group(); scene.add(JANELA152);
{ const jx = KX - 0.5, jy = 2.42, jz = -2.44;
  add(JANELA152, new THREE.Mesh(box(0.78, 0.6, 0.04), toon('#6a4426')), jx, jy, jz - 0.005, 0.01);
  add(JANELA152, new THREE.Mesh(new THREE.PlaneGeometry(0.64, 0.46), new THREE.MeshBasicMaterial({ color: '#16224a' })), jx, jy, jz + 0.017, 0);
  for (const [dx, dy, s] of [[-0.2, 0.12, 1], [0.05, 0.16, 0.8], [0.22, 0.04, 1.1], [-0.07, -0.08, 0.7], [0.15, -0.13, 0.9]]) {
    const st = new THREE.Shape(); for (let i = 0; i < 8; i++) { const r = i % 2 ? 0.008 : 0.022, a = i * Math.PI / 4; i ? st.lineTo(r * Math.sin(a) * s, r * Math.cos(a) * s) : st.moveTo(0, r * s); }
    add(JANELA152, new THREE.Mesh(new THREE.ShapeGeometry(st), new THREE.MeshBasicMaterial({ color: '#fff4c8' })), jx + dx, jy + dy, jz + 0.02, 0); }
  JANELA152.visible = false; }
