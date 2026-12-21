// ═════════ [111] LUGARES: o LAGO (x = LX, longe de todos os lugares herdados: 0 … 1600 e −900) ═════════
//   a BEIRA de areia (z > SH) ao entardecer · o MONTE (x = XM: um morro de capim com a trilha que sobe) · o MEIO DO LAGO à noite (x = XN, z = ZN), a outra margem longe
const LX = -2400, SH = -4;            // a linha da praia (a água para z < SH)
const XM = LX - 70;                   // o MONTE
const XN = LX + 1.0, ZN = SH - 16;     // [149] a ÁGUA FUNDA (o barco de Simão no meio do lago, ~16 m da beira: a praia com o povo ainda se vê lá atrás)
// a ÁGUA (de 093: os traços curvos claros e escuros do mar, nunca lisa: regras 94/136/160), que ANDA com o tempo (aguaEm(t): função pura de t, regra 198)
const LAGO_TX = textura('#ffffff', g => { for (let i = 0; i < 170; i++) { g.strokeStyle = `rgba(${rnd(i) > .5 ? '225,242,255' : '10,40,100'},${.30 + rnd(i * 3) * .30})`; g.lineWidth = 4 + rnd(i * 7) * 5;
  const x = rnd(i * 5) * 512, y = rnd(i * 11) * 512; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 20, y - 8, x + 44, y); g.stroke(); } }, 1);
LAGO_TX.repeat.set(200, 100);
const LAGO_M = toon('#4a7ec0', { map: LAGO_TX, emissive: new THREE.Color('#10305e'), emissiveIntensity: 0.35, polygonOffset: true, polygonOffsetFactor: 1 });
const LAGO = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1000, 500), LAGO_M), LX, 0, SH - 250, 0); LAGO.rotation.x = -Math.PI / 2;
function aguaEm(t, cor) { LAGO_TX.offset.set((t * 0.03) % 1, (t * 0.05) % 1); LAGO_M.color.set(cor); }
// a BEIRA (areia molhada e seca, capim atrás) e a OUTRA MARGEM (terra e morros verde-oliva, longe)
add(scene, new THREE.Mesh(box(420, 0.06, 3.0), toon('#ffffff', { map: (t => { t.repeat.set(140, 1); return t; })(terraTx('#c8b080', 1)) })), LX, 0.0, SH + 1.5, 0);
add(scene, new THREE.Mesh(box(420, 0.06, 12), toon('#ffffff', { map: (t => { t.repeat.set(140, 4); return t; })(terraTx('#e0cc98', 1)) })), LX, 0.01, SH + 9.0, 0);
add(scene, new THREE.Mesh(box(420, 0.06, 120), toon('#ffffff', { map: (t => { t.repeat.set(100, 30); return t; })(capim('#98b05a', 1)) })), LX, 0.0, SH + 75, 0);
add(scene, new THREE.Mesh(box(1000, 0.06, 200), toon('#ffffff', { map: (t => { t.repeat.set(100, 20); return t; })(capim('#8aa452', 1)) })), LX, 0.0, SH - 600, 0);
morros(LX - 100, SH - 470, 7, 420); morros(LX + 200, SH - 480, 7, 420);
morros(LX, SH + 160, 7, 300);   // atrás da beira (quem olha para +z vê terra)
palmeira(LX - 6.5, SH + 7.5, 4.2); palmeira(LX + 7.2, SH + 9.0, 4.6); rocha(LX - 4.8, SH + 3.2, 0.42, 1); rocha(LX + 5.4, SH + 2.6, 0.36, 2); arbusto(LX + 8.5, SH + 5.5, 1.1);
// ——— o MONTE: um morro de capim (meia elipsoide) com a trilha pela crista; o alto plano em XM + 1,6 (onde Jesus ora); pedras e uma oliveira longe da cabeça ———
const MTE = { cx: XM + 2.2, cz: SH + 8, rx: 7.5, ry: 2.4, rz: 5.0 };
const montY = (x, z) => { const q = 1 - ((x - MTE.cx) / MTE.rx) ** 2 - ((z - MTE.cz) / MTE.rz) ** 2; return q > 0 ? MTE.ry * Math.sqrt(q) : 0; };
{ const m = add(scene, new THREE.Mesh(elipG(MTE.rx, MTE.ry, MTE.rz, 40, 20), toon('#ffffff', { map: (t => { t.repeat.set(6, 4); return t; })(capim('#8ea656', 1)) })), MTE.cx, 0, MTE.cz, 0);
  rocha(XM + 5.6, SH + 9.4, 0.5, 3, 0.7, montY(XM + 5.6, SH + 9.4) - 0.2); rocha(XM - 2.6, SH + 9.0, 0.45, 1, 0.7, montY(XM - 2.6, SH + 9.0) - 0.15); }
// ——— o BARCO (o casco aprovado de 044/067/109: tábuas, a faixa azul, o convés e as duas bordas; SEM mastro: nenhuma aresta vertical atrás das cabeças, regra 109) ———
const BOAT_S = 0.7, DECK = 0.5, BARCO_Y = -0.12;
// [149] o casco virou FUNÇÃO (o mesmo desenho, sem nenhuma peça nova): BARCO (o de Simão, faixa azul) e BARCO2 (o de Tiago e João, a faixa vermelha do 2º barco de 054)
//   + o MONTE DE PEIXES dentro de cada um (o de 054: 3D, cinza-azulados e areia, cresce do piso), um na POPA e um na PROA (nunca onde alguém está de pé: no mundo, a popa de −2,77 a −1,30 m e a proa de +1,40 a +2,45 m; as pessoas ficam entre −1,0 e +0,9)
const CORES_PEIXE = [['#a8bccc', '#7a90a4'], ['#8aa4b8', '#5a7488'], ['#c8c0a0', '#9a8a6a'], ['#b8c8d4', '#8aa0b4']];   // (de 054)
function peixe(cor, cauda) { const g = new THREE.Group(); const c = toon(cor);   // (de 054, igual)
  add(g, new THREE.Mesh(esfera(.22, 12, 8), c), 0, 0, 0, .015).scale.set(1.5, .8, .5);
  const r = new THREE.Mesh(new THREE.ConeGeometry(.16, .25, 4), toon(cauda || cor)); r.rotation.z = Math.PI / 2; add(g, r, -.38, 0, 0, .012);
  add(g, new THREE.Mesh(esfera(.035, 8, 6), new THREE.MeshBasicMaterial({ color: '#241726' })), .2, .05, .1, 0);
  return g; }
function mkCasco(faixa) { const G = new THREE.Group(); G.scale.setScalar(BOAT_S); scene.add(G); G.visible = false;
  const sh = new THREE.Shape(); sh.moveTo(-3.5, DECK); sh.lineTo(-4.3, 1.45); sh.quadraticCurveTo(-3.9, -0.4, -2.5, -0.5); sh.lineTo(2.3, -0.5); sh.quadraticCurveTo(3.9, -0.4, 4.5, 1.55); sh.lineTo(3.6, DECK); sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 2.1, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 2, curveSegments: 16 }); geo.translate(0, 0, -1.05);
  const tabua = textura('#8a5a32', g => { g.strokeStyle = 'rgba(50,25,10,.5)'; g.lineWidth = 6; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, i * 128 + 5); g.lineTo(512, i * 128 + 5); g.stroke(); } }, 1);
  add(G, new THREE.Mesh(geo, [toon('#ffffff', { map: tabua }), toon('#6a4022')]), 0, 0, 0, 0.05);
  for (const s of [-1, 1]) add(G, new THREE.Mesh(box(7.6, 0.1, 0.06), toon(faixa)), 0, 0.15, s * 1.1, 0.02);
  add(G, new THREE.Mesh(box(7.0, 0.06, 2.0), toon('#b8844e')), 0.05, DECK, 0, 0.02);
  for (const s of [-1, 1]) add(G, new THREE.Mesh(box(7.2, 0.5, 0.1), toon('#7a4a28')), 0.05, DECK + 0.25, s * 1.05, 0.025);
  const pilhas = [[-2.9, 1.05, 0.62, 0, 0.85], [2.75, 0.75, 0.5, 0, 0.85], [0.15, 1.15, 0.45, -0.68, 0.3]].map(([cx, rx, h, cz, rz], j) => { const P = new THREE.Group(); G.add(P); P.position.set(cx, DECK + 0.02, cz);   // + a faixa de peixe junto da borda do lado do lago (à frente dos pés, sem tocar ninguém: dz −0,25 a −0,67 m)
    for (let i = 0; i < 46; i++) { const q = i + 60 * j, [c, k] = CORES_PEIXE[q % 4], f = peixe(c, k); f.scale.setScalar(0.42); const r = Math.sqrt(rnd(q * 1.3 + 7)), a = rnd(q * 7.7 + 3) * 6.28;
      f.position.set(Math.cos(a) * r * rx, 0.05 + (1 - r * r) * h + rnd(q * 2) * 0.05, Math.sin(a) * r * rz); f.rotation.set((rnd(q) - .5) * 0.8, rnd(q * 9) * 6.28, (rnd(q * 4) - .5) * 0.6); P.add(f); }
    P.visible = false; return P; });
  G.userData.pilhas = pilhas; return G; }
const BARCO = mkCasco('#2f6a8a'), BARCO2 = mkCasco('#a84a3a');
// [149] as REDES 3D de 054 (aprovadas na mesma história, Lucas 5): o DISCO de malha com bóias (a rede lançada que voa abrindo e pousa na água), o SACO estufado cheio de peixes
//   (sobe da água: a rede cheia), o RASGO (fios arrebentados e o buraco escuro na frente do saco), a CORDA e o MONTE de rede largado na areia; os peixes que SALTAM
const redeTx = (() => { const c = canvas(256, 256), g = c.getContext('2d'); g.strokeStyle = '#7a5a32'; g.lineWidth = 6; for (let i = 0; i <= 256; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke(); } const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
const redeMat = rep => { const t = redeTx.clone(); t.needsUpdate = true; t.repeat.set(rep, rep * 0.6); return new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide }); };
const DISCO = new THREE.Group(); scene.add(DISCO); DISCO.visible = false;
{ const d = new THREE.Mesh(new THREE.CircleGeometry(1, 40), redeMat(6)); d.rotation.x = -Math.PI / 2; DISCO.add(d);
  for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28; add(DISCO, new THREE.Mesh(esfera(0.06, 8, 6), toon('#e0a040')), Math.cos(a), 0.02, Math.sin(a), 0.012); } }
const SACO = new THREE.Group(); scene.add(SACO); SACO.visible = false;
const SACO_IN = new THREE.Group(); SACO.add(SACO_IN);
{ for (let i = 0; i < 46; i++) { const [c, k] = CORES_PEIXE[i % 4], f = peixe(c, k); f.scale.setScalar(0.5); const r = Math.sqrt(rnd(i * 1.7)), a = rnd(i * 5.3) * 6.28;
    f.position.set(Math.cos(a) * r * 1.05, 0.04 + (1 - r * r) * 0.85 + rnd(i * 2) * 0.05, Math.sin(a) * r * 0.75); f.rotation.set((rnd(i) - .5) * 0.8, rnd(i * 9) * 6.28, (rnd(i * 4) - .5) * 0.7); SACO_IN.add(f); }
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2), redeMat(5)); dome.scale.set(1.25, 1.0, 0.95); SACO.add(dome);
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28; add(SACO, new THREE.Mesh(esfera(0.07, 8, 6), toon('#e0a040')), Math.cos(a) * 1.25, 0.03, Math.sin(a) * 0.95, 0.012); } }
const RASGO = new THREE.Group(); SACO.add(RASGO); RASGO.visible = false;
const FIOS = []; for (let i = 0; i < 6; i++) { const m = add(RASGO, new THREE.Mesh(cil(0.02, 0.02, 0.36, 6), toon('#6a4a22')), 0, 0, 0, 0); FIOS.push(m); }
const BURACO = new THREE.Mesh(new THREE.CircleGeometry(1, 28), new THREE.MeshBasicMaterial({ color: '#2c4c6c', side: THREE.DoubleSide })); RASGO.add(BURACO);
const CORDA = add(scene, new THREE.Mesh(cil(0.025, 0.025, 1, 6), toon('#c8a060')), 0, 0, 0, 0.0); CORDA.visible = false;
function corda(A, Bp) { CORDA.visible = true; const d = Bp.clone().sub(A), L = d.length(); CORDA.position.copy(A).addScaledVector(d, 0.5); CORDA.scale.set(1, L, 1); CORDA.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); CORDA.updateMatrixWorld(); }
const MONTE_A = (() => { const g = new THREE.Group(); scene.add(g); g.visible = false;
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ map: (() => { const t = redeTx.clone(); t.needsUpdate = true; t.repeat.set(4, 2); return t; })(), transparent: true, alphaTest: 0.4, side: THREE.DoubleSide }));
  dome.scale.set(0.55, 0.28, 0.4); g.add(dome);
  const dentro = add(g, new THREE.Mesh(esfera(1, 18, 10), toon('#c4a870')), 0, 0, 0, 0.0); dentro.scale.set(0.5, 0.22, 0.36);
  for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28; add(g, new THREE.Mesh(esfera(0.05, 8, 6), toon('#e0a040')), Math.cos(a) * 0.5, 0.04 + (i % 2) * 0.1, Math.sin(a) * 0.36, 0.01); }
  return g; })();
const SALTA = Array.from({ length: 12 }, (_, i) => { const f = peixe(CORES_PEIXE[i % 4][0], CORES_PEIXE[i % 4][1]); f.scale.setScalar(0.55); scene.add(f); f.visible = false; return f; });
// os respingos de 054 (bolinhas claras que sobem e caem; renomeados: o RESP/anel de 114 continuam)
const SPLASH = Array.from({ length: 70 }, () => { const m = new THREE.Mesh(esfera(0.045, 8, 6), new THREE.MeshBasicMaterial({ color: '#d6ecf8', fog: false })); m.visible = false; scene.add(m); return m; });
let _spi = 0;
function salpico(x, y, z, k, s = 1, n = 8) { if (k <= 0 || k >= 1) return;
  for (let i = 0; i < n; i++) { const m = SPLASH[_spi++]; if (!m) return; m.visible = true; const a = i / n * Math.PI * 2 + rnd(i + x) * 0.4, r = (0.35 + rnd(i * 3) * 0.6) * s * k;
    m.position.set(x + Math.cos(a) * r, y + Math.sin(Math.PI * k) * (0.35 + rnd(i * 5) * 0.45) * s, z + Math.sin(a) * r * 0.6); m.scale.setScalar(s * (1.2 - k * 0.6)); m.updateMatrixWorld(); } }
// ——— as ONDAS: cristas (meias elipsoides azul-escuras com a espuma clara em cima) que nascem, crescem e somem enquanto andam (função de t: regra 198); a altura segue o vento ———
const ONDA_M = toon('#2c5a9a'), ESPUMA_M = toon('#e4f0ff');
const ONDAS = Array.from({ length: 34 }, (_, i) => { const G = new THREE.Group(); scene.add(G); G.visible = false;
  add(G, new THREE.Mesh(elipG(1.0, 1.0, 1.0, 20, 10), ONDA_M), 0, 0, 0, 0.02); add(G, new THREE.Mesh(elipG(0.78, 0.16, 0.42, 16, 6), ESPUMA_M), 0.08, 0.9, 0, 0.012); return G; });
// a ONDA GRANDE da frente (23: "o vento simplesmente para"): a mesma crista, sozinha, que BAIXA na palavra (regra 29: _transf)
const ONDA_F = new THREE.Group(); scene.add(ONDA_F); ONDA_F.visible = false;
const ONDA_FM = new THREE.MeshBasicMaterial({ color: '#28569c' });   // sem a luz do céu por cima (a toon clareava o topo largo: lia como gelo)
// [rev 1 · regra 13] a onda tem FORMA DE CRISTA (perfil com a ponta curvada para a frente) e a ESPUMA em franja recortada na crista (domos lisos liam como pedras/bolhas)
const CRISTA = (() => { const sh = new THREE.Shape(); sh.moveTo(-1, 0); sh.bezierCurveTo(-0.6, 0.05, -0.3, 0.45, 0.05, 0.8); sh.bezierCurveTo(0.3, 1.02, 0.7, 1.0, 0.85, 0.72);
  sh.bezierCurveTo(0.9, 0.6, 0.78, 0.5, 0.68, 0.58); sh.bezierCurveTo(0.6, 0.66, 0.55, 0.6, 0.6, 0.45); sh.bezierCurveTo(0.65, 0.3, 0.8, 0.12, 1, 0); sh.lineTo(-1, 0);   // a ponta ENROLA para a frente (onda quebrando)
  return new THREE.ExtrudeGeometry(sh, { depth: 0.6, bevelEnabled: false, curveSegments: 12 }); })();
const FRANJA = (() => { const sh = new THREE.Shape(), up = [[-0.1, 0.7], [0.1, 0.86], [0.3, 0.97], [0.5, 1.0], [0.7, 0.95], [0.85, 0.72], [0.8, 0.6], [0.7, 0.57]], dn = [[0.74, 0.7], [0.66, 0.8], [0.58, 0.74], [0.5, 0.86], [0.4, 0.8], [0.3, 0.88], [0.2, 0.78], [0.1, 0.8], [0.0, 0.7]];
  sh.moveTo(...up[0]); up.slice(1).forEach(p => sh.lineTo(...p)); dn.forEach(p => sh.lineTo(...p)); sh.lineTo(...up[0]); return new THREE.ExtrudeGeometry(sh, { depth: 0.62, bevelEnabled: false }); })();
const ESPUMA_B = new THREE.MeshBasicMaterial({ color: '#d4e4fa' });
const ONDA_1 = new THREE.Group(); scene.add(ONDA_1); ONDA_1.visible = false;   // [rev 1] UMA crista (a que bate no casco no plano 06)
{ const c = add(ONDA_1, new THREE.Mesh(CRISTA, ONDA_FM), 0, 0, -0.3, 0.02); const f = add(ONDA_1, new THREE.Mesh(FRANJA, ESPUMA_B), 0, 0, -0.29, 0); }
for (const [dx, sx, sy] of [[-1.25, 0.8, 0.8], [0.0, 0.9, 1.0], [1.25, 0.8, 0.85]]) { const c = add(ONDA_F, new THREE.Mesh(CRISTA, ONDA_FM), dx, 0, -0.3, 0.02); c.scale.set(sx, sy, 1); const f = add(ONDA_F, new THREE.Mesh(FRANJA, ESPUMA_B), dx, 0, -0.29, 0); f.scale.set(sx, sy, 1); }
// ——— o VENTO: traços brancos finos que passam depressa, rente à água e bem acima das cabeças (nunca na altura dos rostos) ———
const VENTO_M = new THREE.MeshBasicMaterial({ color: '#eef4ff', transparent: true, opacity: 0.55, depthWrite: false, fog: false });
const VENTOS = Array.from({ length: 26 }, () => { const m = new THREE.Mesh(box(1.4, 0.022, 0.022), VENTO_M); m.visible = false; scene.add(m); return m; });
// ——— os RESPINGOS na proa (bolinhas brancas em arco, função de t) e os ANÉIS na água (os passos sobre o mar, o afundar) ———
const RESP_M = new THREE.MeshBasicMaterial({ color: '#dceaff' });   // [rev 1 · regra 13] respingo CLARO e sem luz (cinza com a toon: lia como rebite/olho), em gota alongada
const RESP = Array.from({ length: 18 }, () => add(scene, new THREE.Mesh(esfera(0.03, 8, 6), RESP_M), 0, -9, 0, 0));
const JATO_A = Array.from({ length: 30 }, () => add(scene, new THREE.Mesh(esfera(0.04, 8, 6), RESP_M), 0, -9, 0, 0));   // o ESTOURO da onda no casco (plano 06)
const ANEL_M = () => new THREE.MeshBasicMaterial({ color: '#e8f4ff', transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false });
// [rev 1 · regra 13] a ESPUMA na cintura de quem está dentro da água: um anel largo e claro no nível da água; a metade da FRENTE cobre o corte reto do cartão
const ESPUMA_C = new THREE.Mesh(new THREE.RingGeometry(0.5, 1.0, 40), new THREE.MeshBasicMaterial({ color: '#d4e4fa', transparent: true, opacity: 0.9, depthWrite: false })); ESPUMA_C.rotation.x = -Math.PI / 2; ESPUMA_C.renderOrder = 3; ESPUMA_C.visible = false; scene.add(ESPUMA_C);
const ANEIS = Array.from({ length: 16 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(0.86, 1.0, 40), ANEL_M()); m.rotation.x = -Math.PI / 2; m.visible = false; m.renderOrder = 2; scene.add(m); return m; });
const AF_149 = 0.215, MAR_F_149 = 0.12;   // [149] quase afundando: o casco desce AF; cheio, quase não balança (MAR_F) — no escopo do módulo para o render e os testes (P3) usarem os mesmos
// [149 · r2] o 03b "a multidão APERTA": a câmera de lado e ALTA (d, dy, o ponto olhado ly, o centro zc em z − SH), Jesus (x em X0 + xJ; z de zJ0 a zJ1, de jA a jB:
//   recua até a BEIRA) e o POVO [k, x − X0, z0 − SH, z1 − SH, fase do passo]: na frente os dois citados (velho e a1) e, LONGE atrás (a câmera alta os põe ACIMA das
//   cabeças da frente, sem ninguém escondido), mais quatro que vêm chegando; andam de a até b (velocidade constante: regra 10, passo nunca parado)
const AP04_149 = { jx: -2.2, jz: 0.6, ax: 0.22, ay: 1.3, yaw: -14, d0: 4.5, d1: 4.3, dy: 0.1 };   // [149 r3] o 04 "olha os barcos": Jesus (x − LX, z − SH), o ponto olhado (ax ao lado dele, altura ay), a câmera (yaw, d de d0 a d1, dy)
const AP_149 = { a: 8.80, b: 9.95, jA: 9.35, jB: 9.75, d: 9.6, dy: 2.59, ly: 1.81, zc: 1.455, xJ: 1.0, zJ0: 0.51, zJ1: 0.28, frente: ['velho', 'a1'],
  povo: [['velho', 1.0, 1.83, 1.08, 0], ['a1', 1.0, 2.63, 1.88, 1.3], ['am2', -12.0, 1.50, 0.00, 1.7], ['a3', -13.0, 2.55, 1.05, 0.7], ['d5', -12.4, 3.55, 2.05, 2.6], ['a2', -13.6, 4.70, 3.20, 2.1]] };
const C_REDE_149 = () => V3(XN + 0.42, 0, ZN - 2.25);   // [149] onde a rede cai: do lado do LAGO (−z), à frente do barco de Simão (as câmeras 12–14 olham dali para a praia); no escopo do módulo para o render e os testes (P1)
// [149 · v150 rev] o VOO da rede no 11 em VELOCIDADE DE TELA constante: a rede vem na direção da câmera do 11 e, com o tempo linear, andava 1% da largura por quadro no começo e 9% no fim
//   (regra 47: ≤ 5%). VOO_S149 = o caminho acumulado na tela (% da largura) a cada 1/20 do arco, medido com a câmera do 11; vooU149(u) devolve o ponto do arco que percorre a fração u do caminho (com a saída acelerando)
const VOO_S149 = [0, 1.1, 2.18, 3.18, 4.06, 4.84, 5.63, 6.64, 8.04, 9.93, 12.39, 15.46, 19.16, 23.48, 28.42, 33.94, 39.99, 46.51, 53.42, 60.65, 68.12];
const vooU149 = u => { u = Math.min(1, Math.max(0, u)); const s = (u < 0.1 ? u * u / 0.2 : u - 0.05) / 0.95 * VOO_S149[20];   /* (os primeiros 10% acelerando do zero: sai das mãos devagar) */ let i = 0; while (i < 19 && VOO_S149[i + 1] < s) i++; return (i + (s - VOO_S149[i]) / (VOO_S149[i + 1] - VOO_S149[i])) / 20; };
