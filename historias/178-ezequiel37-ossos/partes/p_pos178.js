// ═════════ [178] Ezequiel 37,1-14 — O VALE DOS OSSOS SECOS: lugares, peças novas, posições e estado ═════════
// Lugares: a CASA (o caminho de 146: capim e morros verdes — Ezequiel "na dele"), o VALE seco (x = 4800: terra seca com capim seco, morros secos dos lados e ao
//   fundo, os OSSOS espalhados; a luz do Senhor no fundo, à direita, SEMPRE no mesmo lugar: regra 61) e a ROCHA das sepulturas com a TERRA verde e a aldeia (x = 6400).
// Peças novas (regra 191: o mínimo, no traço do motor — cor chapada toon e contorno de tinta): os OSSOS (cilindro com dois nós em cada ponta, creme; NENHUMA caveira,
//   nenhum corpo), os CORPOS DE LUZ (o "nervos, carne, pele": fios de luz, brilho quente e a silhueta de luz dourada LISA, sem rosto — nada de carne de verdade),
//   o VENTO (riscos curvos branco-azulados com o fio azul por baixo) e a PEDRA REDONDA da sepultura, que ROLA de lado e deixa ver a porta cheia de luz (nenhum corpo).
const VX = 4800;    // o VALE
const SEPX = 6400;  // a ROCHA das sepulturas e a TERRA de Israel
// (o CÉU do vale é o MESMO da casa — 'rua' de 146 —: horizonte azul-claro, nunca creme, para a rampa não passar pelo cinza: regras 23/54/160)
Object.assign(AMB, { vale: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.25, kc: '#fff0d4', ki: 1.0, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' } });
// ——— o chão SECO (terra clara com manchinhas e tufinhos de capim seco: nunca chão morto, regra 94) ———
const chaoSeco = rep => textura('#d3b27a', g => { for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,234,196' : '138,100,58'},${.10 + rnd(i * 3) * .14})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 2 + rnd(i) * 8, 1.5 + rnd(i + 1) * 3.5, rnd(i * 5) * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 420; i++) { g.strokeStyle = `rgba(${rnd(i * 2) > .5 ? '160,124,70' : '230,206,150'},${.35 + rnd(i * 11) * .3})`; g.lineWidth = 2; const x = rnd(i * 17) * 512, y = rnd(i * 19) * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd(i) - .5) * 6, y - 4 - rnd(i * 5) * 8); g.stroke(); } }, rep);
add(scene, new THREE.Mesh(box(150, 0.06, 150), toon('#ffffff', { map: chaoSeco(46) })), VX, 0, -30, 0);
const MORRO_S = toon('#c4874a');   // os morros SECOS (o mesmo desenho dos morros de 087, na cor da terra seca)
for (let i = 0; i < 8; i++) add(scene, new THREE.Mesh(elipG(16 + rnd(i * 3 + 1) * 8, 9 + rnd(i * 5 + 2) * 5, 12), MORRO_S), VX + (i - 3.5) * 24, 0, -84 - rnd(i * 7) * 12, 0);
for (const sd of [-1, 1]) for (let i = 0; i < 5; i++) add(scene, new THREE.Mesh(elipG(13, 8 + rnd(i * 9 + sd + 3) * 4, 20), MORRO_S), VX + sd * (30 + rnd(i * 2 + sd + 5) * 6), 0, 8 - i * 22, 0);
// ——— os CORPOS (25, em 7 fileiras desencontradas: 4-3-4-3-4-3-4) e os OSSOS (7 por corpo: espinha, ombros, quadril, 2 braços, 2 pernas — NENHUM crânio) ———
const FIG_S = 0.88;
const FIGS = [];   // { x, z } = o MEIO do corpo deitado (a cabeça para −z, os pés para +z: os pés ficam em z + 0,95·FIG_S)
{ const XS = [[-2.4, -0.8, 0.8, 2.4], [-1.6, 0, 1.6]]; for (let r = 0; r < 7; r++) { const f = 1 + 0.28 * Math.max(0, r - 1), z = -4.0 - Math.min(r, 1) * 3.0 - Math.max(0, r - 1) * 4.0; for (const dx of XS[r % 2]) FIGS.push({ x: VX + dx * f, z, r }); } }
//   (1,6 m entre colunas e 3,0 m entre as duas primeiras fileiras; daí para o fundo as fileiras se ABREM em leque — 3,6 m e as colunas 16% mais largas a cada fileira —:
//   de pé, vistas do alto, nenhuma mão encosta na cabeça de quem está na fileira da frente e nenhuma cabeça se encosta: regras 117/185/186/195)
const PES_F = F => [F.x, F.z + 0.95 * FIG_S];   // onde ficam os pés (de pé: a pessoa do exército)
const OSSO_DEF = [[[0, -0.58], [0, 0.16]], [[-0.21, -0.56], [0.21, -0.56]], [[-0.17, 0.18], [0.17, 0.18]], [[-0.24, -0.52], [-0.42, 0.02]], [[0.24, -0.52], [0.42, 0.02]], [[-0.12, 0.2], [-0.2, 0.95]], [[0.12, 0.2], [0.2, 0.95]]];
const OSSO_L = [0.66, 0.50, 0.36];
const ossoCls = len => len > 0.58 ? 0 : len > 0.43 ? 1 : 2;
function geoOsso(L) { const r = 0.040, k = 0.058, parts = [[cil(r, r, L - 0.06, 10), MZ(0, 0, 0, Math.PI / 2)]];
  for (const s of [-1, 1]) for (const d of [-1, 1]) parts.push([esfera(k, 12, 9), MZ(s * (L / 2 - 0.02), 0, d * 0.042)]); return mergeGeo(parts); }
const OSSOS = [];   // { f, j, cls, T: [x, z, yaw] (o LUGAR no corpo), S: [x, z, yaw] (ESPALHADO, perto do lugar), ta (quando volta), ph }
FIGS.forEach((F, f) => OSSO_DEF.forEach(([A, Bp], j) => { const ax = F.x + A[0] * FIG_S, az = F.z + A[1] * FIG_S, bx = F.x + Bp[0] * FIG_S, bz = F.z + Bp[1] * FIG_S, len = Math.hypot(bx - ax, bz - az), s = f * 7 + j + 1;
  const T = [(ax + bx) / 2, (az + bz) / 2, Math.atan2(-(bz - az), bx - ax)], ra = 0.9 + 1.9 * rnd(s * 3.1), aa = rnd(s * 5.7) * 6.283;
  OSSOS.push({ f, j, cls: ossoCls(len), T, S: [T[0] + Math.cos(aa) * ra, T[1] + Math.sin(aa) * ra * 0.8, rnd(s * 9.3) * 6.283], ta: 37.45 + 1.6 * rnd(s * 2.3), ph: rnd(s * 4.1) * 6.283 }); }));
const OSSO_N = [0, 1, 2].map(c => OSSOS.filter(o => o.cls === c).length);
OSSOS.forEach(o => { o.ii = OSSOS.filter(p => p.cls === o.cls).indexOf(o); });
const OSSO_IM = [0, 1, 2].map(c => { const geo = geoOsso(OSSO_L[c]), m = new THREE.InstancedMesh(geo, toon('#f2e9d2', { emissive: new THREE.Color('#fff2c0'), emissiveIntensity: 0 }), OSSO_N[c]);
  m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m);
  const o = new THREE.InstancedMesh(infla(geo, 0.009), inkMat, OSSO_N[c]); o.instanceMatrix = m.instanceMatrix; scene.add(o); m.userData.ink = o; m.frustumCulled = o.frustumCulled = false; m.visible = o.visible = false; return m; });
const OSSO_Y = 0.088, OSSO_FIM = 43.05;   // o osso deitado (o nó encosta na terra); depois de 43,05 a PELE de luz já cobre os ossos (eles saem)
// o osso no tempo t: [x, y, z, yaw, rx, rz] — espalhado; TREMOR (35,44 barulho, 36,16 tremor: só treme no lugar); JUNTANDO (37,45–39,8: cada um pula para o SEU lugar)
function ossoEm(o, t) { let [x, z, yaw] = o.S, y = OSSO_Y, rx = 0, rz = 0;
  const kt = ease(t, 35.45, 35.8) * (1 - ease(t, 37.0, 37.4)), kt2 = ease(t, 36.15, 36.5);
  if (kt > 0) { const a = kt * (0.6 + 0.6 * kt2); y += 0.035 * a * Math.abs(Math.sin(t * 38 + o.ph)); rx = 0.10 * a * Math.sin(t * 31 + o.ph * 2); rz = 0.08 * a * Math.sin(t * 27 + o.ph); yaw += 0.10 * a * Math.sin(t * 23 + o.ph); }
  const k = ease(t, o.ta, o.ta + 0.75);
  if (k > 0) { const dy = ((o.T[2] - yaw) % Math.PI + 1.5 * Math.PI) % Math.PI - 0.5 * Math.PI;   // (osso simétrico: gira o MENOR caminho, módulo π)
    x = lerp(x, o.T[0], k); z = lerp(z, o.T[1], k); yaw += dy * k; y += 0.32 * Math.sin(Math.PI * k); }
  return [x, y, z, yaw, rx, rz]; }
const CORTES178_ = () => CORTES178;
const inicioPlano178 = t => { let a = 0; for (const c of CORTES178) if (c <= t + 1e-6) a = c; return a; };
const fimPlano178 = t => CORTES178.find(c => c > t + 1e-6) ?? DUR;
// [178 · regras 6/26/68/165] o osso que ficaria FATIADO pela borda em algum quadro do plano (projeção de TODOS os quadros, de corte a corte) sai do plano INTEIRO
const _ossoCache = {};
function ossosDoPlano() { const key = _cena; if (_ossoCache[key]) return _ossoCache[key];
  const a = inicioPlano178(_t), b = fimPlano178(_t), fora = new Set(), n = Math.max(2, Math.round((b - a) * 30)), e0 = ezPos178(_t),
    ez = cards.ezequiel.m.visible && TESTE !== 'ossoCabeca' ? [rostoCartao('ezequiel'), topoCartao('ezequiel'), poseCartao('ezequiel', 300, 930)] : null;   // (o caso ossoCabeca desliga esta escolha: OS3 precisa acusar)
  for (let i = 0; i <= n; i++) { const tt = Math.min(b - 1e-3, a + (b - a) * i / n); _camSpec.f(tt);
    const e1 = ezPos178(tt), sh = V3(e1[0] - e0[0], 0, e1[1] - e0[1]), pe = ez && pessoaPx178(ez[0].clone().add(sh), ez[1].clone().add(sh), ez[2].clone().add(sh));
    OSSOS.forEach((o, idx) => { if (fora.has(idx)) return; const [x, y, z, yaw] = ossoEm(o, tt), L = OSSO_L[o.cls] / 2 + 0.07, cx = Math.cos(yaw) * L, cz = -Math.sin(yaw) * L; let den = 0, fo = 0;
      for (const s of [-1, 1]) for (const dy of [-0.05, 0.07]) { const q = proj(x + s * cx, y + dy, z + s * cz); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) den++; else fo++; }
      if (den && fo) fora.add(idx);
      else if (den && pe) { const PX = (s, dy) => { const q = proj(x + s * cx, y + dy, z + s * cz); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H]; };
        if (ossoGap178([PX(-1, -0.05), PX(-1, 0.07), PX(1, -0.05), PX(1, 0.07)], pe.hz, pe.cp) < 0.015) fora.add(idx); } }); }   // [r2/r4] o osso a < 1,5% além do limite da AUDIT OS3 sai do plano INTEIRO (com 0,5% o balanço do passo de Ezequiel no 06 ainda encostava o osso 87: −0,19%)
  _camSpec.f(_t); return (_ossoCache[key] = fora); }
// [r2 · regras 185/186/189] OSSO nunca encostado na cabeça (vão ≥ 3% da LARGURA do disco da cabeça) nem saindo de trás do corpo de quem está de pé (vão ≥ 1% do corpo: da cabeça ao pé, a largura do cartão);
//   a escolha do plano (ossosDoPlano) e a AUDIT (OS3) usam a MESMA conta. pts = os 4 pontos de tela [s = −1: dy −0,05 e 0,07; s = +1: dy −0,05 e 0,07] do osso, em pixels
const segDist178 = (px, py, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1, u = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2)); return Math.hypot(px - (ax + u * dx), py - (ay + u * dy)); };
function ossoGap178(pts, hz, cp) { const E1 = [(pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2], E2 = [(pts[2][0] + pts[3][0]) / 2, (pts[2][1] + pts[3][1]) / 2], rb = Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]) / 2; let gh = 1e9, gb = 1e9;
  for (let i = 0; i <= 8; i++) { const x = E1[0] + (E2[0] - E1[0]) * i / 8, y = E1[1] + (E2[1] - E1[1]) * i / 8;
    if (hz) gh = Math.min(gh, (Math.hypot(x - hz.x, y - hz.y) - rb - hz.r) / W); if (cp) gb = Math.min(gb, (segDist178(x, y, cp.a[0], cp.a[1], cp.b[0], cp.b[1]) - rb - cp.w) / W); }
  return Math.min(gh - 0.03, gb - 0.01); }
// a pessoa de pé em pixels: o disco da cabeça (hz) e o eixo do rosto ao pé com a largura do cartão (cp)
function pessoaPx178(Fw, Tw, Pw) { const F = SPx(Fw), T = SPx(Tw), P = SPx(Pw); if (F[2] > 1 || P[2] > 1) return null; const r = Math.hypot(F[0] - T[0], F[1] - T[1]); return { hz: { x: F[0], y: F[1], r }, cp: { a: [F[0], F[1]], b: [P[0], P[1]], w: 1.1 * r } }; }
// onde Ezequiel está em tt (os planos em que ele anda: 04 e 06; nos demais fica parado)
function ezPos178(tt) { const c = CORTES178, cl = v => Math.max(0, Math.min(1, v));
  if (tt >= c[3] && tt < c[4]) return [lerp(EZ_A[0] - 1.3, EZ_A[0], cl((tt - c[3]) / 1.1)), EZ_A[1]];
  if (tt >= c[4] && tt < c[5]) return EZ_A;
  if (tt >= c[5] && tt < c[6]) { const q = cl((tt - 10.2) / 1.4); return [lerp(EZ_A[0], EZ_P[0], q), lerp(EZ_A[1], EZ_P[1], q)]; }
  return EZ_P; }
const _oM = new THREE.Matrix4(), _oQ = new THREE.Quaternion(), _oE = new THREE.Euler(), _oP = new THREE.Vector3(), _oS1 = new THREE.Vector3(1, 1, 1), _oS0 = new THREE.Vector3(0, 0, 0);
let _ossosVis = 0;
function ossos(t, brilho = 0) { if (t >= OSSO_FIM) return; const fora = TESTE === 'ossoFatia' ? new Set() : ossosDoPlano(); _ossosVis = 0;   // (o caso ossoFatia desliga a escolha do plano: OS2 precisa acusar)
  OSSO_IM.forEach(m => { m.visible = m.userData.ink.visible = true; m.material.emissiveIntensity = brilho; });
  OSSOS.forEach((o, idx) => { const m = OSSO_IM[o.cls]; if (fora.has(idx)) _oM.compose(_oP.set(0, -50, 0), _oQ.identity(), _oS0);
    else { const [x, y, z, yaw, rx, rz] = ossoEm(o, t); _oE.set(rx, yaw, rz, 'YXZ'); _oQ.setFromEuler(_oE); _oM.compose(_oP.set(x, y, z), _oQ, _oS1); _ossosVis++; } m.setMatrixAt(o.ii, _oM); });
  OSSO_IM.forEach(m => { m.instanceMatrix.needsUpdate = true; }); }
// ——— os CORPOS DE LUZ: três camadas por corpo (NERVOS = fios de luz ao longo dos ossos; CARNE = o brilho quente e macio que enche a forma; PELE = a silhueta de luz
//     dourada, lisa e sem rosto, que cobre os ossos). Deitados no chão (a cabeça para −z); em "levantam" giram em torno dos PÉS até ficarem DE PÉ ———
const CPX = (x, z) => [192 + x * 256, 340 + z * 256];
function formaCorpo(g, esp = 1) { g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.arc(...CPX(0, -0.80), 0.135 * 256 * esp, 0, 7); g.fill();
  g.beginPath(); g.moveTo(...CPX(-0.20, -0.62)); g.lineTo(...CPX(0.20, -0.62)); g.lineTo(...CPX(0.15, 0.22)); g.lineTo(...CPX(-0.15, 0.22)); g.closePath(); g.fill(); g.lineWidth = 0.12 * 256 * esp; g.stroke();
  for (const s of [-1, 1]) { g.lineWidth = 0.125 * 256 * esp; g.beginPath(); g.moveTo(...CPX(s * 0.22, -0.56)); g.lineTo(...CPX(s * 0.43, 0.04)); g.stroke();
    g.lineWidth = 0.15 * 256 * esp; g.beginPath(); g.moveTo(...CPX(s * 0.10, 0.18)); g.lineTo(...CPX(s * 0.19, 0.96)); g.stroke(); }
  g.lineWidth = 0.10 * 256 * esp; g.beginPath(); g.moveTo(...CPX(0, -0.70)); g.lineTo(...CPX(0, -0.58)); g.stroke(); }
function corpoCv(tipo) { const c = canvas(384, 700), g = c.getContext('2d');
  const sombra = (cor, blur, esp) => { g.save(); g.shadowColor = cor; g.shadowBlur = blur; g.shadowOffsetX = 3000; g.translate(-3000, 0); g.fillStyle = g.strokeStyle = '#000'; formaCorpo(g, esp); g.restore(); };
  if (tipo === 'pele') { sombra('rgba(255,196,96,0.95)', 26, 1); g.fillStyle = g.strokeStyle = '#ffeec0'; formaCorpo(g, 1); }
  else if (tipo === 'carne') { sombra('rgba(255,170,120,0.85)', 16, 1.0); g.fillStyle = g.strokeStyle = '#8a4e3c'; formaCorpo(g, 1.0); g.fillStyle = g.strokeStyle = '#eda58c'; formaCorpo(g, 0.84); }   // [r3] CARNE = a forma do corpo CHEIA e opaca (pêssego liso, contorno castanho; sem textura, sem vermelho): cobre os ossos (o glow aditivo de antes sumia na areia: 1,75% da tela mudava)
  else if (tipo === 'sopro') { sombra('rgba(190,225,255,1)', 44, 1.1); sombra('rgba(255,255,255,0.95)', 18, 0.95); }   // [r3] o SOPRO que ENTRA: brilho branco-azulado (a cor do vento) que acende o corpo e a areia em volta, ATRÁS de nada (o corpo está deitado no chão)
  else { g.save(); g.shadowColor = 'rgba(255,210,120,1)'; g.shadowBlur = 8; g.strokeStyle = 'rgba(255,248,226,1)'; g.lineCap = 'round'; g.lineWidth = 3.2;
    for (const [A, Bp] of OSSO_DEF) { const dx = Bp[0] - A[0], dz = Bp[1] - A[1], n = Math.hypot(dx, dz), nx = -dz / n, nz = dx / n;
      for (const o of [-0.045, 0, 0.045]) { g.beginPath(); g.moveTo(...CPX(A[0] + nx * o - dx * 0.08, A[1] + nz * o - dz * 0.08)); g.quadraticCurveTo(...CPX((A[0] + Bp[0]) / 2 + nx * o * 1.6, (A[1] + Bp[1]) / 2 + nz * o * 1.6), ...CPX(Bp[0] + nx * o + dx * 0.08, Bp[1] + nz * o + dz * 0.08)); g.stroke(); } }
    g.restore(); }
  return c; }
const CORPO_TX = { pele: tex(corpoCv('pele')), carne: tex(corpoCv('carne')), nervos: tex(corpoCv('nervos')), sopro: tex(corpoCv('sopro')) };
const CORPO_GEO = (() => { const g = new THREE.PlaneGeometry(1.5 * FIG_S, (700 / 256) * FIG_S); g.translate(0, ((586 - 350) / 256) * FIG_S, 0); return g; })();
FIGS.forEach(F => { const G = new THREE.Group(); G.position.set(...[F.x, 0, F.z + 0.95 * FIG_S]); G.visible = false; scene.add(G); F.G = G; F.ms = {};
  [['nervos', 0.150, true], ['carne', 0.160, false], ['pele', 0.170, false], ['sopro', 0.180, true]].forEach(([n, dz, adit], i) => { const m = new THREE.Mesh(CORPO_GEO, new THREE.MeshBasicMaterial({ map: CORPO_TX[n], transparent: true, opacity: 0, depthWrite: false, fog: false, side: THREE.DoubleSide, ...(adit ? { blending: THREE.AdditiveBlending } : {}) }));
    m.position.z = dz; m.renderOrder = 2 + i; G.add(m); F.ms[n] = m; }); });
// o estado de um corpo no tempo t (só função de t: regra 198) — nervos 41,20; carne 41,92; pele 42,60; o espírito ENTRA 55,52; vivem 56,80 (respira); levantam 57,06–57,91 (dentro do 23a)
function corpoEstado(f, t) { const s = f * 13 + 7, d0 = 0.2 * rnd(s * 7), de = 0.25 * rnd(s);
  return { kn: ease(t, 41.2, 41.7) * (1 - ease(t, 42.7, 43.1)), kc: ease(t, 41.92, 42.5) * (1 - ease(t, 42.9, 43.3)), kcl: ease(t, 41.92, 42.5), kp: ease(t, 42.6, 43.0),
    ke: ease(t, 55.45 + de, 55.95 + de), ks: ease(t, 55.45 + de, 55.95 + de) * (1 - 0.55 * ease(t, 56.4 + de, 57.0 + de)), kv: ease(t, 56.8, 57.1), ph: rnd(s * 3) * 6.28, kl: ease(t, 57.06 + 0.75 * d0, 57.06 + 0.75 * d0 + 0.70) }; }   // [r7] o LEVANTAR cabe INTEIRO no 23a (o corte 57,96, em "de pé"): começa em 57,06–57,21 ("levantam" 57,36 − 0,3 s: regra 131), dura 0,70 s (21 quadros) e termina até 57,91   // [r6] o LEVANTAR dura 0,85 s (antes 0,55: "um único quadro intermediário", revisão 2), de 57,30 ("levantam" 57,36) até no máximo 58,35 ("pé" 58,20; o corte 58,60)
function corpoPose(F, f, t) { const e = corpoEstado(f, t), resp = e.kv * 0.5 * (1 + Math.sin((t - 56.8) * 5.5 + e.ph)); F.G.rotation.set(-Math.PI / 2 * (1 - e.kl), 0, 0); F.G.position.y = 0.12 * FIG_S * e.kl;   /* [r7] de pé, a ponta das pernas (o raio do traço, 0,075 m) fica ACIMA do chão: antes o chão a cortava numa linha reta */ F.G.scale.set(1 + 0.035 * resp, 1 + 0.035 * resp, 1); F.G.updateMatrixWorld(true); return e; }
// [r2 · regras 185/186] o VÃO (fração da LARGURA) entre o corpo de luz F (matriz atual de F.G) e o disco da cabeça h = {x, y, r} (pixels): cabeça, ombros, tronco, braços e pernas, cada ponto com a espessura do traço;
//   a escolha do plano (corposDoPlano) e a AUDIT (CO3) usam esta MESMA conta
const CORPO_SEG = [[0, -0.80, 0, -0.80, 0.15], [-0.20, -0.62, 0.20, -0.62, 0.06], [0, -0.55, 0, 0.20, 0.17], [-0.22, -0.56, -0.43, 0.04, 0.0625], [0.22, -0.56, 0.43, 0.04, 0.0625], [-0.10, 0.18, -0.19, 0.96, 0.075], [0.10, 0.18, 0.19, 0.96, 0.075]];
function corpoGap178(F, h) { let gm = 1e9; F.G.updateMatrixWorld(true);
  const SG = (x, z) => SPx(F.G.localToWorld(V3(x * FIG_S, (0.961 - z) * FIG_S, 0.17)));
  for (const [x0, z0, x1, z1, hw] of CORPO_SEG) for (let i = 0; i <= 6; i++) { const x = x0 + (x1 - x0) * i / 6, z = z0 + (z1 - z0) * i / 6, q = SG(x, z); if (q[2] > 1 || q[0] < -0.6 * W || q[0] > 1.6 * W || q[1] < -0.6 * H || q[1] > 1.6 * H) continue;
    const p2 = SG(x + hw, z), rw = Math.hypot(p2[0] - q[0], p2[1] - q[1]), g = (Math.hypot(h.x - q[0], h.y - q[1]) - rw - h.r) / W; if (g < gm) gm = g; }
  return gm; }
const cabeca178 = k => { const Fw = rostoCartao(k), F = SPx(Fw), T = SPx(topoCartao(k)); return F[2] > 1 ? null : { x: F[0], y: F[1], r: Math.hypot(F[0] - T[0], F[1] - T[1]) }; };
// [r5 · regras 6/68/185/195, revisão 2] a SILHUETA INTEIRA do corpo de luz (matriz atual de F.G) em pixels: [x, y, raio, éCabeça, z] ao longo de cada segmento de CORPO_SEG, com a espessura do traço MAIS o brilho da pele
//   (o glow de 26 px da textura = 0,10 m): é o que se VÊ na tela (a ponta de um corpo fora do quadro cuja luz entra no canto, e as luzes de dois corpos que se fundem numa mancha). A escolha do plano e a AUDIT usam estas MESMAS contas.
const GLOW_C = 0.10;
function corpoPts178(F, glow = GLOW_C) { F.G.updateMatrixWorld(true); const o = [], SG = (x, z) => SPx(F.G.localToWorld(V3(x * FIG_S, (0.961 - z) * FIG_S, 0.17)));
  CORPO_SEG.forEach(([x0, z0, x1, z1, hw], s) => { const n = s === 0 ? 0 : 8; for (let i = 0; i <= n; i++) { const u = n ? i / n : 0, x = x0 + (x1 - x0) * u, z = z0 + (z1 - z0) * u, q = SG(x, z), h = hw + glow, a = SG(x + h, z), b = SG(x, z + h);
      o.push([q[0], q[1], Math.max(Math.hypot(a[0] - q[0], a[1] - q[1]), Math.hypot(b[0] - q[0], b[1] - q[1])), s === 0, q[2]]); } });
  return o; }
const cabecaPx178 = F => { const S = corpoPts178(F, 0)[0]; return { x: S[0], y: S[1], r: S[2], z: S[4] }; };   // a cabeça SÓLIDA (sem o brilho)
// a margem (fração da LARGURA) da silhueta até a borda do quadro: < 0 = parte dela cruza a borda (ou passa atrás da câmera); null = nenhuma parte dela à vista
function margemBorda178(S) { let m = 1e9, vista = false; for (const [x, y, r, , z] of S) { if (z > 1) { m = Math.min(m, -1); continue; } m = Math.min(m, Math.min(x - r, W - x - r, y - r, H - y - r) / W);
    if (!(x + r < 0 || x - r > W || y + r < 0 || y - r > H)) vista = true; }
  return vista ? m : null; }
// o vão (fração da LARGURA) entre as silhuetas (com o brilho) de dois corpos de luz, e entre as suas cabeças sólidas
function vaoCorpos178(Sa, Sb) { let g = 1e9; for (const [x, y, r, , z] of Sa) { if (z > 1) continue; for (const [x2, y2, r2, , z2] of Sb) { if (z2 > 1) continue; const d = (Math.hypot(x - x2, y - y2) - r - r2) / W; if (d < g) g = d; } } return g; }
const vaoCabecas178 = (ha, hb) => (Math.hypot(ha.x - hb.x, ha.y - hb.y) - ha.r - hb.r) / W;
const _corpoCache = {};
// [178 · regras 6/26/68] o corpo de luz que ficaria cortado pela borda em algum quadro do plano sai do plano INTEIRO (a cabeça, os pés e as mãos, deitado ou de pé)
function corposDoPlano() { const key = _cena; if (_corpoCache[key]) return _corpoCache[key];
  const a = inicioPlano178(_t), b = fimPlano178(_t), fora = new Set(), n = Math.max(2, Math.round((b - a) * 15)), hz0 = cards.ezequiel.m.visible && TESTE !== 'corpoCabeca' ? [rostoCartao('ezequiel'), topoCartao('ezequiel')] : null;   /* [r4] (o caso corpoCabeca desliga esta escolha: CO3 precisa acusar) */   // (Ezequiel fica parado nos planos dos corpos: a cabeça dele deste quadro vale para o plano)
  const pts = [[0, 0], [0, 1.95], [-0.5, 0.92], [0.5, 0.92], [0, 0.95]].map(([x, y]) => V3(x * FIG_S, y * FIG_S, 0.17));
  for (let i = 0; i <= n; i++) { const tt = Math.min(b - 1e-3, a + (b - a) * i / n); _camSpec.f(tt);
    const hz = hz0 && (() => { const A = SPx(hz0[0]), B = SPx(hz0[1]); return A[2] > 1 ? null : { x: A[0], y: A[1], r: Math.hypot(A[0] - B[0], A[1] - B[1]) }; })();
    const vivos = [];
    FIGS.forEach((F, f) => { if (fora.has(f)) return; corpoPose(F, f, tt); let den = 0, fo = 0;
      for (const p of pts) { const W0 = F.G.localToWorld(p.clone()), q = proj(W0.x, W0.y, W0.z); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) den++; else fo++; }
      const S = corpoPts178(F), mb = margemBorda178(S);
      if (den && fo) fora.add(f);
      else if (mb !== null && mb < 0.005 && TESTE !== 'corpoCortado') fora.add(f);   // [r5] a SILHUETA inteira (com o brilho): qualquer parte dela a < 0,5% da borda (a AUDIT CO1 pede ≥ 0) tira o corpo do plano INTEIRO (a ponta que aparecia no canto do 18)
      else if (den && hz && corpoGap178(F, hz) < 0.035) fora.add(f);   // [r2] o corpo que chega a < 3,5% da cabeça de Ezequiel (a AUDIT CO3 pede 3%) sai do plano INTEIRO
      else if (mb !== null) vivos.push({ f, S, h: cabecaPx178(F), d: cam.position.distanceTo(F.G.position) }); });
    // [r5 · CC1/CC2] dois corpos à vista com vão < 1,5% (as silhuetas com o brilho: a AUDIT CC1 pede 1%) ou cabeças sólidas a < 3,5% (CC2 pede 3%): o mais LONGE da câmera sai do plano INTEIRO (o caso corpoCorpo desliga esta escolha)
    if (TESTE !== 'corpoCorpo') for (let i = 0; i < vivos.length; i++) for (let j = i + 1; j < vivos.length; j++) { const A = vivos[i], B = vivos[j]; if (fora.has(A.f) || fora.has(B.f)) continue;
      if (vaoCorpos178(A.S, B.S) < 0.015 || vaoCabecas178(A.h, B.h) < 0.035) fora.add(A.d > B.d ? A.f : B.f); } }
  _camSpec.f(_t); return (_corpoCache[key] = fora); }
let _corposVis = [];
function corpos(t) { if (t < 41.1) return; const fora = TESTE === 'corpoFatia' ? new Set() : corposDoPlano(); _corposVis = [];   // (o caso corpoFatia desliga a escolha do plano: CO1 precisa acusar)
  FIGS.forEach((F, f) => { if (fora.has(f)) { F.G.visible = false; return; } F.G.visible = true; const e = corpoPose(F, f, t);
    F.ms.nervos.material.opacity = e.kn; F.ms.carne.material.opacity = e.kc; F.ms.carne.scale.set(lerp(0.55, 1, e.kcl), 1, 1);
    F.ms.pele.material.opacity = e.kp; F.ms.sopro.material.opacity = 0.60 * e.ks; const lu = lerp(0.86, 1.0, e.ke); F.ms.pele.material.color.setRGB(lu, lu, lu); _corposVis.push(f); }); }
// ——— o VENTO (o espírito que sopra): riscos curvos branco-azulados (o fio azul por baixo dá contraste no céu claro), sempre de frente para a câmera e girados na direção
//     do movimento NA TELA; entram em _parts (a AUDIT acusa risco no rosto ou acima da cabeça) ———
const VENTO_CV = (() => { const c = canvas(512, 128), g = c.getContext('2d');
  for (const [dy, w, a] of [[-20, 9, 0.95], [6, 6, 0.7], [28, 4, 0.5]]) { for (const [cor, ww] of [[`rgba(60,110,190,${0.55 * a})`, w + 5], [`rgba(255,255,255,${a})`, w]]) {
      const gr = g.createLinearGradient(24, 0, 488, 0); gr.addColorStop(0, cor.replace(/[\d.]+\)$/, '0)')); gr.addColorStop(0.62, cor); gr.addColorStop(1, cor.replace(/[\d.]+\)$/, '0)'));
      g.strokeStyle = gr; g.lineWidth = ww; g.lineCap = 'round'; g.beginPath(); g.moveTo(24, 64 + dy + 12); g.quadraticCurveTo(256, 64 + dy - 26, 488, 64 + dy + 4); g.stroke(); } } return c; })();
const VENTO_TX = tex(VENTO_CV);
const VENTO = Array.from({ length: 48 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.25), new THREE.MeshBasicMaterial({ map: VENTO_TX, color: '#eef6ff', transparent: true, opacity: 0, depthWrite: false, fog: false })); m.visible = false; m.renderOrder = 6; scene.add(m); return m; });
let _vi = 0;
function vento(A, Bp, k, o, len = 1.6) { if (o <= 0.01 || k <= 0 || k >= 1) return null; const m = VENTO[_vi++]; if (!m) return null;
  const P = A.clone().lerp(Bp, k), qa = proj(A.x, A.y, A.z), qb = proj(Bp.x, Bp.y, Bp.z), ang = Math.atan2((qb[1] - qa[1]) * H, (qb[0] - qa[0]) * W);
  m.visible = true; m.position.copy(P); m.quaternion.copy(cam.quaternion); m.rotateZ(ang); m.userData.ang = ang; m.scale.set(len, len, 1); m.material.opacity = o * Math.sin(Math.PI * k); _parts.push(['vento', m]); return m; }
// uma RAJADA: n riscos de A para B (espalhados em volta da reta, cada um no seu ritmo), de t0 a t1
function rajada(t, A, Bp, t0, t1, n = 6, o = 1, esp = 0.8, len = 1.6, s0 = 1) { for (let i = 0; i < n; i++) { const s = s0 * 31 + i * 7, d = 0.55 + 0.3 * rnd(s), a = t0 + (t1 - t0 - d) * rnd(s * 2.3);
    const k = (t - a) / d; if (k <= 0 || k >= 1) continue; const off = V3((rnd(s * 3) - 0.5) * 2 * esp, (rnd(s * 5) - 0.5) * esp, (rnd(s * 7) - 0.5) * 2 * esp);
    vento(A.clone().add(off), Bp.clone().add(off.clone().multiplyScalar(0.5)), k, o, len * (0.8 + 0.4 * rnd(s * 9))); } }
// ——— a LUZ do Senhor no VALE (o feixe aprovado de 122/146 que desce de FORA do quadro até a POÇA): no FUNDO, à direita, atrás dos corpos — o mesmo lugar em todos os planos ———
const LUZ_V = V3(VX + 8.0, 1.06, -28.0);   // (à DIREITA do campo, no fundo: nos planos abertos ela fica AO LADO do exército, nunca atrás de uma cabeça)
// ——— a ROCHA das SEPULTURAS e a TERRA (x = 6400) ———
add(scene, new THREE.Mesh(box(44, 0.06, 80), toon('#ffffff', { map: chaoSeco(14) })), SEPX - 16, 0, -20, 0);                   // a terra seca diante da rocha
add(scene, new THREE.Mesh(box(130, 0.06, 130), toon('#ffffff', { map: capim('#9aae5a', 46) })), SEPX + 50, -0.02, -20, 0);      // o capim verde da TERRA (2 cm abaixo: regra 49)
const rochaTx = textura('#b49a78', g => { for (let i = 0; i < 380; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '236,222,196' : '110,90,66'},${.10 + rnd(i * 3) * .12})`; for (const ox of [-512, 0, 512]) for (const oy of [-512, 0, 512]) { g.beginPath(); g.ellipse(rnd(i * 7) * 512 + ox, rnd(i * 13) * 512 + oy, 8 + rnd(i) * 26, 5 + rnd(i + 1) * 12, rnd(i * 5) * 3, 0, 7); g.fill(); } } }, 1);   // [r7] cada mancha se repete do outro lado da borda do ladrilho (±512 px): sem a EMENDA vertical na parede do 29 (as mesmas manchas, nos mesmos lugares)
const ROCHA_X = SEPX - 4.0, ROCHA_F = -3.5;   // a face da rocha (z); a PORTA da sepultura no meio dela
{ const m = add(scene, new THREE.Mesh(box(18, 7.5, 5), toon('#ffffff', { map: rochaTx })), ROCHA_X, 3.75, ROCHA_F - 2.5, 0.05); m.material.map.repeat.set(4, 2);
  for (let i = 0; i < 6; i++) { const r = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(1.6 + rnd(i * 3) * 0.9, 0), pedraMat[i % 4]), ROCHA_X - 7.5 + i * 3.0, 7.3 + rnd(i * 5) * 0.4, ROCHA_F - 2.6 - rnd(i * 7) * 1.2, 0.04); r.scale.set(1.3, 0.55, 1); } }
const PORTA_CV = (() => { const c = canvas(256, 384), g = c.getContext('2d'); g.beginPath(); g.moveTo(30, 380); g.lineTo(30, 128); g.arc(128, 128, 98, Math.PI, 0); g.lineTo(226, 380); g.closePath();
  const gr = g.createRadialGradient(128, 250, 10, 128, 250, 230); gr.addColorStop(0, '#fffbe8'); gr.addColorStop(0.55, '#ffe8aa'); gr.addColorStop(1, '#ffd27c'); g.fillStyle = gr; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); return c; })();
const PORTA_S = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2.25), new THREE.MeshBasicMaterial({ map: tex(PORTA_CV), transparent: true, alphaTest: 0.05, fog: false })), ROCHA_X, 1.155, ROCHA_F + 0.012, 0);
const PEDRA_R = 1.15, PEDRA_G = new THREE.Group(); scene.add(PEDRA_G);
{ const tx = textura('#a8967a', g => { for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '230,218,196' : '96,80,60'},${.14 + rnd(i * 3) * .14})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 34, 6 + rnd(i + 1) * 16, rnd(i * 5) * 3, 0, 7); g.fill(); } g.strokeStyle = 'rgba(80,64,48,.55)'; g.lineWidth = 9; g.lineCap = 'round'; for (const [x0, y0, x1, y1, x2, y2] of [[120, 330, 200, 290, 250, 360], [330, 150, 380, 210, 350, 270], [180, 120, 230, 90, 300, 110]]) { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x1, y1, x2, y2); g.stroke(); } }, 1);   // [r2] rachaduras soltas, NUNCA um anel concêntrico (um anel atrás da cabeça lê como auréola)
  const m = add(PEDRA_G, new THREE.Mesh(cil(PEDRA_R, PEDRA_R, 0.38, 32), toon('#ffffff', { map: tx })), 0, 0, 0, 0.04); m.rotation.x = Math.PI / 2; }
const PEDRA_DX = 2.0;   // quanto a pedra ROLA para a direita (m)
function pedraEm(k) { const dx = PEDRA_DX * k; PEDRA_G.position.set(ROCHA_X + dx, PEDRA_R + 0.03, ROCHA_F + 0.24); PEDRA_G.rotation.set(0, 0, -dx / PEDRA_R); PEDRA_G.updateMatrixWorld(true); }
pedraEm(0);
const POCA_S = mkPoca();   // a poça de luz no chão diante da porta aberta
estrada(SEPX - 6, SEPX + 46, -1.6, 2.2);   // o caminho da porta até a aldeia
aldeia(SEPX + 24, -22, 1.0, 6); morros(SEPX + 20, -80, 6, 170);
// ——— o BROTO do recomeço (no chão seco do vale, junto de Ezequiel): haste e duas folhas verdes, contorno fino ———
const BROTO_G = new THREE.Group(); scene.add(BROTO_G); BROTO_G.visible = false;
{ const verde = toon('#5ea83c'); add(BROTO_G, new THREE.Mesh(cil(0.016, 0.022, 0.26, 8), verde), 0, 0.13, 0, 0.012);
  for (const s of [-1, 1]) { const f = add(BROTO_G, new THREE.Mesh(elipG(0.11, 0.025, 0.05, 12, 8), verde), s * 0.09, 0.25, 0, 0.012); f.rotation.z = s * 0.45; }
  add(BROTO_G, new THREE.Mesh(elipG(0.16, 0.035, 0.13, 14, 8), toon('#a07a48')), 0, 0.03, 0, 0.012); }
// ——— posições ———
const EZC = noCaminho(-4);                 // Ezequiel em CASA (no caminho de 146)
const EZ_A = [VX - 6.6, -8.3];             // Ezequiel CHEGA ao vale (04, 05)
const EZ_P = [VX - 4.3, -8.6];             // … anda no MEIO dos ossos (06: entre a 2ª e a 3ª fileira) e fica ali, à esquerda do campo, até o fim
const BROTO_P = [VX - 4.15, -9.3];          // o broto, junto dos pés dele (do lado do NORTE: entre ele e a câmera do 32)
// o EXÉRCITO: quem fica de pé no lugar de cada corpo (25 cartões do elenco, peles e roupas variadas; ninguém de turbante com nó, aviso de 21/12)
const ARMY_K = ['pv1', 'cort1', 'pv2', 'viz2', 'pub1', 'am2', 'd3', 'a1', 'pv3', 'viz1', 'homem', 'd1', 'mul1', 'pub2', 'esposa', 'am1', 'd4', 'velho', 'filho', 'a3', 'servo', 'eliacim', 'viz3', 'd5', 'anc1'];
const ARMY = Object.fromEntries(ARMY_K.map((k, i) => [k, PES_F(FIGS[i])]));
const G3 = ['cort1', 'pv2', 'am2'];        // a "casa de Israel" de perto (cort1 e pv2 na 1ª fileira, am2 entre eles na 2ª)
const SEED178 = { ezequiel: 3 }; ARMY_K.forEach((k, i) => { SEED178[k] = 11 + i * 6; }); Object.assign(SEED, SEED178);
// na ROCHA: onde o grupo sai da porta (29) e anda para a TERRA, à direita
const SAI_A = [ROCHA_X + 0.3, ROCHA_F + 2.6], SAI_B = [ROCHA_X + 2.1, ROCHA_F + 3.0], SAI_DX = 0.9;   // [r2] mais perto da câmera (z + 2,6…3,0, antes 0,8) e a câmera mais alta no 29: a cabeça passa sobre a rocha, nunca sobre a porta de luz nem sobre a pedra   // am2 na frente (sai da PORTA de luz), pv2 1,0 m atrás dele, na luz da porta
const A29 = [ROCHA_X + 4.0631, ROCHA_F + 2.3508], B29 = [ROCHA_X + 5.4131, ROCHA_F + 2.5808], D29 = [0.705, -0.475];   // [r4] o 29: am2 anda de A29 a B29 (para a DIREITA, rumo à terra verde), À DIREITA da pedra já rolada; pv2 0,85 m atrás dele, na linha da tela (câmera a −34°)
const VELHO29 = ['rochaQuina', 'rk1Exato', 'rk1Acima'].includes(TESTE);   // [r5] os casos da RK1 voltam à câmera REPROVADA da r4 (a quina da rocha a 1,7% da borda direita) e ao trajeto dela
const A29_V = [ROCHA_X + 4.3, ROCHA_F + 2.5], B29_V = [ROCHA_X + 5.65, ROCHA_F + 2.73];
const PEDRA29 = [ROCHA_X + 2.6, ROCHA_F + 2.0];   // (o caso pedraCabeca: am2 parado diante da BORDA da pedra rolada)
const EZ_S = [ROCHA_X + 0.5, ROCHA_F + 7.5];   // Ezequiel diante da rocha (28), na frente, de costas para ela (o quadro do alto mostra a pedra acima dele)   // Ezequiel diante da rocha (28), à esquerda da porta
// ——— poses (todas já aprovadas: de 122/127/132/146) ———
const FALA_D178 = { ...SOLTO_O, ...ikBaixo(1, 470, 610), concha: 'd' };
const FALA_E178 = { ...SOLTO_O, ...ikBaixo(-1, 130, 610), concha: 'e' };
// estado próprio [178] (zerado a cada quadro no render)
let _anda178 = null, _ergue178 = null, _rola178 = null, _ossosChave = null, _corposChave = null, _ventoChave = null, _amb178 = 'rua';

// a luz que sai da PORTA aberta (o brilho quente em volta do arco e a poça no chão diante dela)
let _portaGlow = null;   // [r2] o glow da porta (a AUDIT LZ2 mede o centro dele contra as cabeças)
function portaLuz(k) { if (k <= 0.01) return; _portaGlow = glowT('q', ROCHA_X, 1.25, ROCHA_F + 0.35, 2.4, 0.5 * k, 3.0); POCA_S.position.set(ROCHA_X, 0.05, ROCHA_F + 1.3); POCA_S.scale.set(1.5, 1.0, 1); POCA_S.visible = true; POCA_S.material.opacity = 0.7 * k; }
// [r2 · "Deus só como luz, nunca auréola"] a CONTRALUZ de 107 (contraluz(): o brilho em oval ATRÁS do cartão, centrado no peito e na cabeça) lia como halo/sol nascendo atrás de Ezequiel (25).
//   Aqui o brilho vem de UM LADO (deslocado 1,6 vezes a escala do cartão para a direita da câmera): ilumina o ombro e o fundo, nunca fica centrado atrás da cabeça (AUDIT LZ2).
//   (o caso luzCabeca volta ao brilho centrado de 107: LZ2 precisa acusar)
function contraluz178(k, o, lado = 1) { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, 640), 0.35), s = cards[k].m.scale.x;
  if (TESTE !== 'luzCabeca') P.addScaledVector(camR(), lado * 1.6 * s);
  glowT('p', P.x, P.y, P.z, 1.9 * s, 0.32 * o, 3.0 * s); glowT('p', P.x, P.y - 0.2, P.z, 2.6 * s, 0.18 * o, 3.4 * s); }
// as ONDAS de luz no chão (a PALAVRA do Senhor que chega aos ossos: o aprovado de 167, a voz como ondas que se abrem pelo chão a partir da poça)
const ONDA_CV = (() => { const c = canvas(512, 512), g = c.getContext('2d'), gr = g.createRadialGradient(256, 256, 0, 256, 256, 256);
  gr.addColorStop(0, 'rgba(255,226,140,0)'); gr.addColorStop(0.80, 'rgba(255,226,140,0)'); gr.addColorStop(0.88, 'rgba(255,238,176,0.95)'); gr.addColorStop(0.96, 'rgba(255,226,140,0)'); gr.addColorStop(1, 'rgba(255,226,140,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512); return c; })();
const ONDAS = Array.from({ length: 3 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: tex(ONDA_CV), transparent: true, opacity: 0, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -4 })); m.rotation.x = -Math.PI / 2; m.visible = false; scene.add(m); return m; });
function ondas(t, C, t0, n = 3, vel = 8, dt = 0.45, rMax = 32) { ONDAS.forEach((m, i) => { const r = (t - t0 - i * dt) * vel; if (i >= n || r <= 0.3 || r > rMax) return; m.visible = true; m.position.set(C.x, 0.05, C.z); m.scale.set(r / 0.88, r / 0.88, 1); m.material.opacity = 0.9 * (1 - r / rMax); }); }
// o VENTO que ENTRA em cada corpo de luz à vista (22): cada risco desce de cima e termina no peito do corpo entre 55,55 e 56,0 (\"entra\" 55,52)
function corpos178Vento(t) { for (const f of _corposVis) for (const j of [0, 1, 2]) { const F = FIGS[f], s = f * 5 + 3 + j * 41, a = 54.95 + 0.45 * rnd(s), k = (t - a) / 0.6; if (k <= 0 || k >= 1) continue;   // [r5] TRÊS riscos por corpo (antes um só, fino e curto: \"vento fraco\"), de ângulos diferentes, todos terminando no peito dele
    const Bp = V3(F.x + 0.12 * (j - 1), 0.35, F.z - 0.1), qb = proj(Bp.x, Bp.y, Bp.z); if (qb[2] > 1 || Math.abs(qb[0]) > 1 || Math.abs(qb[1]) > 1) continue; const A = Bp.clone().add(V3(1.4 + 0.8 * rnd(s * 3), 2.0 + 0.35 * j, -0.6 + 0.5 * (j - 1))); vento(A, Bp, k, 1, 2.1); } }   /* [r4] só nos corpos com o peito DENTRO do quadro; do LESTE e de cima (no 22, visto do norte, o vento chega pela ESQUERDA da tela e desce no peito do corpo, longe de Ezequiel, que fica à direita, no alto) */   // [r3] riscos maiores (1,3 → 1,8 m): o vento se vê descendo até o peito
let _ondas178 = null, _ventoEntra = false, _exercito178 = null, _triste178 = null, _broto178 = null;

// uma CORRENTE de vento contínua de A até C (os riscos saem em intervalos IGUAIS, sobrepostos: sempre há riscos dela à vista entre t0 + 0,3 s e t1; regra 198: só função de t)
function corrente(t, A, C, t0, t1, s0, d = 1.1, n = 10, o = 1, esp = 0.45, len = 1.5) { for (let i = 0; i < n; i++) { const a = t0 + (t1 - t0 - d) * i / (n - 1), k = (t - a) / d; if (k <= 0 || k >= 1) continue;
    const s = s0 * 53 + i * 11, off = V3((rnd(s * 3) - 0.5) * 2 * esp, (rnd(s * 5) - 0.5) * esp, (rnd(s * 7) - 0.5) * 2 * esp); vento(A.clone().add(off), C.clone().add(off.clone().multiplyScalar(0.3)), k, o, len * (0.85 + 0.3 * rnd(s * 9))); } }
// [178] quem do exército fica INTEIRO fora do quadro em TODOS os quadros do plano não é desenhado (nada muda na tela; evita a conta de projeção de um cartão atrás
//   ou ao lado da câmera nas checagens de rosto). Decidido por PLANO, com todos os quadros (regras 26/165)
const _foraCache = {};
function foraDoPlano(ks) { const key = _cena; if (_foraCache[key]) return _foraCache[key];
  const a = inicioPlano178(_t), b = fimPlano178(_t), n = Math.max(2, Math.round((b - a) * 10)), dentro = new Set();
  for (let i = 0; i <= n; i++) { const tt = Math.min(b - 1e-3, a + (b - a) * i / n); _camSpec.f(tt);
    for (const k of ks) { if (dentro.has(k)) continue; const [x, z] = ARMY[k]; for (const y of [0.1, 0.9, 1.7]) for (const s of [-0.45, 0, 0.45]) { const R = camR(), q = proj(x + R.x * s, y, z + R.z * s); if (q[2] < 1 && q[2] > -1 && Math.abs(q[0]) <= 1.05 && Math.abs(q[1]) <= 1.05) dentro.add(k); } } }
  // [r5 · FT1] quem ficaria CORTADO pela borda de CIMA (parte do corpo no quadro, o resto acima dele: a barra da roupa de um figurante no topo do 26) em QUALQUER quadro (30 por segundo) sai do plano INTEIRO; nunca quem é do _foco ou do _grupo
  const cortado = new Set(); if (TESTE !== 'topoCortado') { const ex = new Set([...(_foco || []), ...(_grupo ? _grupo.ks : [])]), n2 = Math.max(2, Math.round((b - a) * 30));
    for (let i = 0; i <= n2; i++) { const tt = Math.min(b - 1e-3, a + (b - a) * i / n2); _camSpec.f(tt);
      for (const k of ks) { if (ex.has(k) || cortado.has(k)) continue; const [x, z] = ARMY[k]; let den = 0, ac = 0;
        for (const y of [0, 0.5, 1.0, 1.5, 1.9]) for (const s of [-0.45, 0, 0.45]) { const R = camR(), q = proj(x + R.x * s, y, z + R.z * s); if (q[2] > 1) continue; if (Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) den++; else if (q[1] > 1) ac++; }
        if (den && ac) cortado.add(k); } } }
  _camSpec.f(_t); return (_foraCache[key] = new Set(ks.filter(k => !dentro.has(k) || cortado.has(k)))); }
