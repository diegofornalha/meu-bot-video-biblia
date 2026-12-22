// ═════════ [176] Isaías 63–64: os lugares, os adereços e os efeitos desta história ═════════
// ——— a RUA de Israel (x = 1600, a de 113/164/171): as posições FIXAS do povo (regras 105/113/156: o plano aberto 27 traz todos os que aparecem nos closes) ———
//     ISAÍAS à frente, à esquerda (z 1,6); o POVO numa fileira só, 3,8 m atrás (z −2,2), a 1,0 m um do outro (sem cabeça, mão ou rosto encostando: regras 185/193/195):
//     no plano aberto (9:16) só cabem ≥ 25% da altura Isaías à frente; o povo fica inteiro e menor, atrás dele
const RUA176 = { isaias: [RX - 0.75, 1.6], am1: [RX + 0.1, -2.2], cana: [RX + 1.1, -2.2], d5: [RX + 2.1, -2.2] };
const ISA = RUA176.isaias;
Object.assign(SEED, { isaias: 59, am1: 19, cana: 83, d5: 71, d3: 67, a1: 13, am2: 23, velho: 29, merc: 73, a3: 43, anc1: 7, d4: 53 });
let _luzAlvo = null, _luzDesce = null, _pedras = null, _fogo176 = null, _mancha = null, _folha = null, _saiCaminho = null, _nuvemLuz = null, _lembra = false, _ceuAbre = null;

// ═════════ a LEMBRANÇA (x = 3000), no dourado da lembrança (AMB lembraQ de 110; regra 59): os MONTES, a LENHA e quem treme de longe ═════════
const MMX = 3000;
{ add(scene, new THREE.Mesh(box(220, 0.06, 220), toon('#ffffff', { map: capim('#a8b060', 44) })), MMX, 0, -40, 0); morros(MMX, -125, 7, 240); }
// os TRÊS MONTES de pedra (perfil arredondado em 9 faces: desenho, não foto), inteiros no plano 15 (o objeto do verbo, K15)
const MONTE_PERF = [[0, 1], [0.16, 0.95], [0.4, 0.78], [0.62, 0.52], [0.82, 0.25], [1, 0]];
const MONTES_DEF = [[0, -61, 7.4, 11.0], [-4.8, -67, 4.2, 9.6], [5.0, -66, 4.4, 10.0]];   /* [v181 r3 · c11] os laterais 7,4/7,8 → 9,6/10 m: as pedras rolam na encosta de FORA deles ≥ 15% da altura da tela (K29), longe da coluna */   // [v181 r2 · c6] 21 m mais longe (z −61, um pouco mais estreitos: o K15 mede a caixa do conjunto com a margem de 5%): o povo do 15 e do 16 fica de pé na frente deles, com ≥ 25% da altura, e os três montes ainda cabem inteiros
//   // [dx, z, raio da base, altura]   [construtor 4] mais baixos e largos: o cone alto (13 m × 6 m) lia como VULCÃO/pinheiro
// [v181 r2 · construtor 4 · bloqueante 3] MORROS de capim e terra (oliva com faixas suaves): o cone MARROM LISTRADO sob o céu dourado lia como VULCÃO/cupinzeiro (olhar_z3, cortes_1/3)
const MONTE_TX = textura('#76804a', g => { for (let i = 0; i < 9; i++) { g.strokeStyle = `rgba(${i % 2 ? '96,104,56' : '196,204,140'},.08)`; g.lineWidth = 10; g.beginPath(); g.moveTo(0, 40 + i * 56); g.quadraticCurveTo(256, 20 + i * 56 + (i % 3) * 14, 512, 46 + i * 56); g.stroke(); } }, 1);
const MONTES176 = new THREE.Group(); scene.add(MONTES176);
MONTES_DEF.forEach(([dx, z, r, h], i) => { const pts = MONTE_PERF.map(([a, b]) => new THREE.Vector2(a * r, b * h)).reverse();
  const m = add(MONTES176, new THREE.Mesh(new THREE.LatheGeometry(pts, 9), toon(['#ffffff', '#f2eadc', '#faf2e4'][i], { map: MONTE_TX })), MMX + dx, 0, z, 0.06); m.rotation.y = 0.17 + i * 0.5; });
// o raio do monte i na altura y (o perfil, por interpolação)
function raioMonte(i, y) { const [, , r, h] = MONTES_DEF[i], b = clamp(y / h); for (let j = 0; j < MONTE_PERF.length - 1; j++) { const [a0, b0] = MONTE_PERF[j], [a1, b1] = MONTE_PERF[j + 1]; if (b <= b0 && b >= b1) return r * lerp(a0, a1, (b0 - b) / (b0 - b1 || 1)); } return r; }
const PICO = V3(MMX, 11.0, -61);
// as PEDRAS que ROLAM encosta abaixo quando os montes tremem (regra 29: o que o versículo transforma se MOVE ≥ 15% da altura na tela; ninguém perto: K18)
const PED_DEF = [{ m: 2, a: 0.15, y0: 8.0, t0: 0.0, r: 0.7 }, { m: 1, a: -0.15, y0: 7.8, t0: 0.12, r: 0.68 }, { m: 2, a: 0.5, y0: 6.8, t0: 0.21, r: 0.75 }, { m: 1, a: -0.5, y0: 6.4, t0: 0.29, r: 0.7 }];   /* [c11] na FACE (a 0,32–0,5 rad da frente): na silhueta (0,65–0,9) liam "soltas, flutuando" */   /* [v181 r3 · c11] todas nos montes LATERAIS, do lado de fora: no monte do meio caíam na faixa da coluna, acima da lenha ("pedregulho suspenso") */   // [v181 r2 · c6] maiores: a ~54 m as de 0,5–0,75 m de raio eram bolinhas de 20–40 px
// [v181 r2 · c6] a PEDRA é um bloco irregular, OPACO e cinza-pardo (o bege liso e redondo lia como bola ou olho colado na encosta); os vértices iguais se deslocam juntos (função da posição)
const rochaGeo176 = (r, sd) => { const g = new THREE.DodecahedronGeometry(r, 1), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), f = 1 + 0.14 * Math.sin(x * 3.1 / r + sd) * Math.cos(y * 2.7 / r + sd * 1.7) + 0.1 * Math.sin(z * 3.7 / r - sd); p.setXYZ(i, x * f * 1.12, y * f * 0.82, z * f); }
  g.computeVertexNormals(); return g; };
const PED_MAT = [toon('#9a8c72'), toon('#8c7e66'), toon('#a69880'), toon('#847862')];
const PEDRAS176 = PED_DEF.map((d, i) => { const m = new THREE.Mesh(rochaGeo176(d.r, i + 1), PED_MAT[i % 4]); contorno(m, 0.03); scene.add(m); return m; });
const TREME0 = 34.95, ROLA_T = 0.85, PED_PARA = 0.6;   /* [v181 r3 · c11] param na encosta BAIXA (1,2 m), apoiadas, acima das cabeças na tela do 15 */   // as pedras se soltam com o tremor (começa em "montes", 34,72) e rolam 0,85 s: em "tremem" (35,28) já descem a encosta
// o estado das pedras SÓ do tempo (regra 198): escondidas DENTRO do monte até o tremor; o tremor as SOLTA (sobem à superfície em 0,25 s) e elas rolam 0,85 s (acelerando) até o pé do monte e param, sempre INTEIRAS e OPACAS (K28)
function pedrasEm(t) { const out = []; PED_DEF.forEach((d, i) => { const [dx, z] = MONTES_DEF[d.m], s = clamp((t - TREME0 - d.t0) / ROLA_T), q = s * s, y = lerp(d.y0, PED_PARA, q), em = ease(t, TREME0 + d.t0 - 0.25, TREME0 + d.t0),
    R = raioMonte(d.m, y) + d.r * (0.15 + 0.2 * Math.min(1, s * 4)) - 1.1 * d.r * (1 - em);   /* [c10] 0,55 → 0,2: encostadas na encosta */
  const P = PEDRAS176[i]; P.position.set(MMX + dx + Math.sin(d.a) * R, y + d.r * 0.45, z + Math.cos(d.a) * R); P.rotation.set(-(d.y0 - y) / d.r, i, 0.3 * i); P.updateMatrixWorld(true); out.push({ P, s }); }); return out; }
const pedraSobe = i => { const d = PED_DEF[i], [dx, z] = MONTES_DEF[d.m], R = raioMonte(d.m, d.y0) + d.r * 0.15; return V3(MMX + dx + Math.sin(d.a) * R, d.y0 + d.r * 0.45, z + Math.cos(d.a) * R); }
// o TREMOR dos montes (de "montes" ao fim de "tremem"): o monte treme de lado (deslocamento curto e rápido, 0,30 m a 9 Hz) e leva as pedras junto (só função de t)
const tremor = t => 0.30 * Math.sin(t * 57) * ease(t, 34.72, 34.9) * (1 - ease(t, 35.8, 36.04));
function montesTremem(t) { const dx = tremor(t); MONTES176.position.x = dx; MONTES176.updateMatrixWorld(true); const ps = pedrasEm(t); ps.forEach(({ P }) => { P.position.x += dx; P.updateMatrixWorld(true); });
  // [v181 r2 · c6] a poeira só DEPOIS que a ÚLTIMA pedra para (36,09 s: a de uma pedra que já parou passava na frente de outra ainda rolando: K28) e ATRÁS delas (a nuvem de poeira que passava por cima da pedra rolando a fazia lida como pedra semitransparente, "fantasma": K28)
  ps.forEach(({ P }, i) => { const a = t - TREME0 - 0.29 - ROLA_T; if (a > 0 && a < 1.0) fumo(P.position.x, 0.7 + 0.8 * a, P.position.z - 1.6, 2.4 + 1.5 * a, 0.45 * (1 - a), '#f2e6cc'); });
  _pedras = { ps: ps.map(({ P }) => P), s: ps.map(({ s }) => s) }; return ps; }
// a COLUNA DE LUZ que DESCE DAS NUVENS sobre os montes ("quando tu desce"): [v181 r2 · c6 · bloqueante 3] NÃO é um feixe que sai do pico (lia como vulcão, laser ou holofote que termina no ar):
//   no alto do quadro as NUVENS SE ABREM (um rasgo entre dois bancos de nuvem, K26) e a luz sai DESSE rasgo: estreita (2 m de raio) na abertura, ela se ABRE ao descer e ENVOLVE o alto do monte
//   (5,5 m de raio na altura do pico: mais larga que o cume), derramando-se pelas encostas e pelo chão (a poça, K27). É contínua do rasgo até o monte (sem ponta nem borda reta no ar) e a ponta de CIMA
//   (y 50 m) fica FORA do quadro (nunca disco nem sol: K17). O que DESCE é a FRENTE da luz: o cilindro só brilha acima de uma altura yf, que desce de fora do quadro (46 m) até o chão
const LUZ176_H = 50;
const LUZ176_PERFIL = [[0, 9.0], [11, 5.5], [24, 2.0], [LUZ176_H, 2.0]];   // [y no mundo, raio]: 9 m no chão, 5,5 m na altura do pico (11 m), 2 m de 24 m para cima (a luz sai do rasgo)
const raioLuz176 = y => { const t = clamp(y / 7); return 0.42 - 0.06 * t * t * (3 - 2 * t); };   /* [v181 r3 · c11] 0,85 → 0,42 m no chão (0,36 m de 7 m para cima): a base larga cobria ~77% do monte na tela e o monte lia "vidro/redoma/gelo" */   // [v181 r3 · c9 · bloqueante 1] a coluna POUSA NA LENHA, à frente do monte (0,85 m no chão, 0,55 m de 7 m para cima): mais de 3× a largura do cume na tela e desce até o chão do povo, nunca encaixada no pico
const LUZ176_C = [MMX, -14];   // [c9] o eixo da coluna: a LENHA (o povo fica dos dois lados dela, a poça encosta nos pés dele)   // [v181 r2 · c7] contínua e SUAVE (sem o 'ombro' onde a coluna virava cone: lia holofote/laser): 9 m no chão, ~5,9 m na altura do pico (11 m), 2 m de 24 m para cima (a luz sai do rasgo)
function mkCil176(h, cor, corMiolo, kC, kM, fb = 3.5, kV = 0) {   // [c9] fb: a base esmaece em fb metros (a coluna que pousa na lenha precisa tocar o chão)
  const mk = (c) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
    uniforms: { cor: { value: new THREE.Color(c) }, op: { value: 0 }, h2: { value: h / 2 }, yf: { value: -h } },
    vertexShader: `varying vec3 vN; varying vec3 vV; varying float vY; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.); vV = normalize(-mv.xyz); vY = position.y; gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `uniform vec3 cor; uniform float op; uniform float h2; uniform float yf; varying vec3 vN; varying vec3 vV; varying float vY; void main(){ float f = smoothstep(0.0, 0.55, abs(dot(normalize(vN), normalize(vV)))); float y = vY + h2; float base = smoothstep(0.0, ${fb.toFixed(2)}, y) * smoothstep(yf - 1.6, yf + 1.6, vY) * (0.95 + 0.3 * smoothstep(8.0, 30.0, y)) * (1.0 - smoothstep(26.0, 34.0, y)); gl_FragColor = vec4(cor*op*f*base, 1.); }` });
  const G = new THREE.Group(); scene.add(G); const m1 = mk(cor), m2 = mk(corMiolo), perfil = k => [0, 1, 2, 3, 4.5, 6, 7.5, 9, 12, 15, 18, 21, 24, 32, h].map(y => new THREE.Vector2(raioLuz176(y) * k, y - h / 2));
  G.add(new THREE.Mesh(new THREE.LatheGeometry(perfil(1), 44), m1)); G.add(new THREE.Mesh(new THREE.LatheGeometry(perfil(0.38), 28), m2));
  const mv = mk('#fff4dc'); mv.blending = THREE.NormalBlending; mv.fragmentShader = mv.fragmentShader.replace('gl_FragColor = vec4(cor*op*f*base, 1.);', 'gl_FragColor = vec4(cor, op*f*base*smoothstep(0.9, 2.2, y));');   /* [c11] o véu começa acima da lenha (cobria as toras: "toco transparente") */ if (kV > 0) G.add(new THREE.Mesh(new THREE.LatheGeometry(perfil(0.7), 36), mv));   /* [v181 r3 · c11] o VÉU: luz densa (mistura normal) no miolo, cobre o que está atrás (o monte atrás da luz aditiva lia "vidro/redoma") */
  const C = { G, r: raioLuz176(PICO.y), h, o: 0, set(o) { G.visible = o > 0.01; m1.uniforms.op.value = kC * o; m2.uniforms.op.value = kM * o; mv.uniforms.op.value = kV * o; C.o = o; }, frente(yW) { const y = yW - G.position.y; m1.uniforms.yf.value = y; m2.uniforms.yf.value = y; mv.uniforms.yf.value = y; } };
  G.visible = false; return C; }
// os montes clareiam POR INTEIRO e de leve (emissiveMap em degradê: mais no alto, menos embaixo; nada de ponta branca no cume: lia como neve ou erupção)
const MONTE0_MAT = MONTES176.children[0].material;
{ const c = canvas(8, 256), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#a8a8a8'); gr.addColorStop(0.45, '#9a9a9a'); gr.addColorStop(1, '#808080'); g.fillStyle = gr; g.fillRect(0, 0, 8, 256); const mapa = tex(c);
  MONTES176.children.forEach(m => { m.material.emissive = new THREE.Color('#e8f0ff'); m.material.emissiveMap = mapa; m.material.emissiveIntensity = 0; m.material.needsUpdate = true; }); }
// a POÇA de luz no chão (elipse branco-azulada, mole nas bordas): da base dos montes até a frente do povo (K27: a luz TOCA quem a recebe)
const POCA176_TX = (() => { const c = canvas(256, 256), g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 8, 128, 128, 128); gr.addColorStop(0, 'rgba(255,250,232,.96)'); gr.addColorStop(0.8, 'rgba(255,248,228,.93)'); gr.addColorStop(0.92, 'rgba(255,246,224,.5)');   /* [c10] plana até 80% */ gr.addColorStop(1, 'rgba(255,244,220,0)');   /* [c9] plana até 90% do raio: o pé do povo fica no claro e a borda é curta (contraste local, regra 42) */ g.fillStyle = gr; g.fillRect(0, 0, 256, 256); return tex(c); })();
const POCA176 = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshBasicMaterial({ map: POCA176_TX, transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
POCA176.rotation.x = -Math.PI / 2; POCA176.visible = false; scene.add(POCA176);
let POCA176_C = [MMX, -13.6], POCA176_R = [1.7, 2.4];   // [c10] 1,7 m em x (era 2,0: no 16 a poça cobria a largura do quadro e lia listra)   // [v181 r3 · c9 · bloqueante 1a] a poça SÓ em volta do povo e da lenha (de z −15,6 a −11,6); o chão fora dela fica no tom normal (K27: contraste ≥ 40 medido no render)   // centro (x, z) e semi-eixos (x, z): de z −53 (o pé dos montes) a z −1 (para além do povo, que está em z −12,6)
function pocaLuz176(o) { POCA176.visible = o > 0.01; POCA176.position.set(POCA176_C[0], 0.04, POCA176_C[1]); POCA176.scale.set(POCA176_R[0], POCA176_R[1], 1); POCA176.material.opacity = 1.0 * o; POCA176.updateMatrixWorld(true); }
// ——— as NUVENS que se ABREM (o rasgo no alto do quadro): dois bancos de nuvem que se afastam em 33,62–34,02 s; a luz sai da abertura (K26). Brancas e opacas (como a do 26), longe das bordas ———
const NUVL176_MAT = toon('#ffffff', { emissive: new THREE.Color('#f2f6ff'), emissiveIntensity: 0.6, fog: false });
const NUVL176 = new THREE.Group(); scene.add(NUVL176); NUVL176.visible = false; NUVL176.position.set(MMX, 0, PICO.z + 6);
const NUVL_L = new THREE.Group(), NUVL_R = new THREE.Group(); NUVL176.add(NUVL_L); NUVL176.add(NUVL_R);
const NUVL_YM = 23.0;   // a altura média dos bancos (m): onde a coluna tem de caber no rasgo (K26)
for (const [bk, sg, puffs] of [[NUVL_L, -1, [[4.1, 21.2, 1.1], [5.6, 22.4, 1.6], [7.3, 21.6, 1.3], [4.9, 24.0, 1.2], [6.5, 24.6, 1.4], [7.9, 23.6, 0.9]]], [NUVL_R, 1, [[4.3, 21.0, 1.2], [5.8, 22.6, 1.5], [7.4, 21.8, 1.2], [5.0, 24.2, 1.1], [6.7, 24.9, 1.3], [8.0, 23.4, 0.9]]]])
  puffs.forEach(([x, y, r]) => { const m = new THREE.Mesh(esfera(r, 18, 12), NUVL176_MAT); m.position.set(sg * x, y, 0); m.scale.set(1.35, 0.68, 0.8); bk.add(m); });
let NUVL_DX = 0;   // (casos de teste) o banco esquerdo deslocado de lado
function ceuAbre176(t, ab = 1.9, dy = 0, sx = 1) { const k = ease(t, 33.62, 34.02); NUVL176.visible = true; NUVL176.position.y = dy; NUVL176.scale.x = sx;   /* [c11] dy: as nuvens mais baixas no 15 */ NUVL_L.position.set(2.9 * (1 - k) - 1.9 * k + NUVL_DX, 0, 0); NUVL_R.position.set(-2.9 * (1 - k) + ab * k, 0, 0);   /* [c10] ab: o banco direito no 16 */   /* [c9] o rasgo abre 1,3 m mais de cada lado: a coluna, agora mais perto da câmera, sai do rasgo na tela (K26) */ NUVL176.updateMatrixWorld(true); _ceuAbre = { k }; }
const CIL176 = mkCil176(LUZ176_H, '#fff0d8', '#ffffff', 0.22, 0.03, 0.25, 0.85);   /* [c11] creme (o azul tingia o contorno do monte de lilás) + o véu 0,72 */
CILS.push(CIL176); CIL176.G.position.set(LUZ176_C[0], LUZ176_H / 2, LUZ176_C[1]);   // [v181 r2 · construtor 4] numa linha própria (depois de um // saía de CILS: R20/regra 61 e as outras checagens de coluna desligadas, e o reset por quadro não a apagava: regras 112/198)
let LUZ176_Y0 = 10;   // [c9] 10 m: acima da borda de cima na distância da lenha (15: ~6,7 m; 16: ~5,5 m)     // a FRENTE da luz no começo da descida (46 m: acima do quadro dos planos 15 e 16)
let LUZ176_DX = 0;      // (casos de teste) a coluna deslocada de lado
// k 0..1: a frente da luz desce de LUZ176_Y0 até o chão (atravessando o rasgo das nuvens e envolvendo o monte); o = a intensidade
function luzMonte(k, o) { CIL176.G.position.set(LUZ176_C[0] + LUZ176_DX, LUZ176_H / 2, LUZ176_C[1]); CIL176.G.updateMatrixWorld(true); CIL176.set(o);
  const yf = lerp(LUZ176_Y0, -1.7, clamp(k)); CIL176.frente(yf);
  const b = _semBrilho ? 0 : o * ease(_t, 34.2, 34.9); MONTES176.children.forEach((m, i) => { m.material.emissiveIntensity = 0 * b * (i === 0 ? 1 : 0.85);   /* [c10] 0: o monte claro lia gelo/vidro (olhar_s_b) */   /* [c9] o monte só clareia de leve (0,5 lia "montanha nevada" e as pedras "olhos de fantasma") */ });
  pocaLuz176(_semBrilho ? 0 : o * ease(_t, 34.42, 34.72));   // [c9] a poça acende quando a frente da luz chega ao chão (34,45)
  _luzAlvo = { C: CIL176, nome: 'a lenha (o povo dos dois lados, na poça)', x: LUZ176_C[0], y: 0.4, z: LUZ176_C[1], r: 0.62 };   // [c9] a luz pousa SOBRE a lenha, entre os dois do povo
  _luzDesce = { x: LUZ176_C[0] + LUZ176_DX, z: LUZ176_C[1], yb: Math.max(0, yf), yb0: LUZ176_Y0, yPico: 0, yTopo: LUZ176_H, k: clamp(k), o, yf };
  if (_semBrilho) CIL176.set(0); }
// a LENHA (os gravetos cruzados numa roda de pedras) ao pé do monte e o FOGO que pega nela quando as FAÍSCAS da luz chegam (regra 50; K19)
const LENHA_P = V3(MMX, 0, -14);   // [v181 r2 · c6] no eixo dos montes: o povo do 15 e do 16 fica dos dois lados dela
const LENHA176 = new THREE.Group(); scene.add(LENHA176); LENHA176.position.copy(LENHA_P);
{ for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, m = add(LENHA176, new THREE.Mesh(new THREE.DodecahedronGeometry(0.15, 0), pedraMat[i % 4]), Math.cos(a) * 0.62, 0.1, Math.sin(a) * 0.5, 0.012); m.rotation.y = i; }
  const mad = [toon('#7a5434'), toon('#8a6038'), toon('#6a4a2c')];
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.3, g = add(LENHA176, new THREE.Mesh(cil(0.07, 0.085, 1.05, 8), mad[i % 3]), Math.cos(a) * 0.22, 0.42, Math.sin(a) * 0.18, 0.014); g.rotation.set(Math.sin(a) * 0.55, 0, -Math.cos(a) * 0.55); }
  for (const [x, z, r] of [[-0.3, 0.12, 0.4], [0.28, -0.08, -0.5]]) { const g = add(LENHA176, new THREE.Mesh(cil(0.08, 0.09, 1.2, 8), mad[0]), x * 0.3, 0.14, z, 0.014); g.rotation.set(0, r, Math.PI / 2); } }
const LENHA_TOPO = V3(LENHA_P.x, 0.75, LENHA_P.z);
const POVO176 = { anc1: [MMX - 0.92, -12.6], d3: [MMX + 0.92, -12.6] };   // [v181 r2 · c6] o POVO da lembrança no sopé (2 figuras a 1,84 m uma da outra, 1,4 m na frente da lenha): de rosto erguido para a luz que desce
const FOGO176 = new THREE.Group(); scene.add(FOGO176); FOGO176.position.set(LENHA_P.x, 0.3, LENHA_P.z + 0.05);
const CHAMAS176 = [[0, 0, 1.0, '#ff8c1a'], [0.24, 0.1, 0.72, '#ff7a1a'], [-0.22, 0.06, 0.8, '#ff9a2a'], [0.1, -0.16, 0.62, '#ffb52a'], [-0.08, 0.2, 0.55, '#ffd23a']].map(([x, z, h, c]) => { const m = new THREE.Mesh(CHAMA_G, new THREE.MeshBasicMaterial({ color: c, fog: false })); m.position.set(x, 0, z); m.userData.h = h; contorno(m, 0.006); FOGO176.add(m); return m; });
FOGO176.visible = false;
const FAISCA_T0 = 36.64, FAISCA_DT = [0, 0.07, 0.16, 0.22, 0.31, 0.38, 0.47, 0.6, 0.71, 0.84, 0.95, 1.08], FAISCA_V = 0.70;   /* [v181 r3 · c11] nascem em "aparecer" (36,64); a 1ª chega ao TOPO da lenha em 37,34 e a chama nasce ali (em "fogo", 37,52, já tem ≥ 10% da altura: K19c) */
// [v181 r3 · c11] as FAÍSCAS num pool PRÓPRIO, de mistura NORMAL (as aditivas 'q' clareavam até o branco dentro da luz branca e liam "bolinhas/reflexo de lente"): miolo amarelo, borda laranja saturada
const _fcv = (() => { const c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 2, 64, 64, 64); gr.addColorStop(0, 'rgba(255,246,170,1)'); gr.addColorStop(0.3, 'rgba(255,170,40,1)'); gr.addColorStop(0.62, 'rgba(240,110,10,.85)'); gr.addColorStop(1, 'rgba(230,90,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c; })();
POOLS.f = Array.from({ length: 220 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(_fcv), transparent: true, opacity: 0, depthWrite: false, fog: false })); m.visible = false; m.renderOrder = 5; scene.add(m); return m; }); _gi.f = 0;   // [regra 35] intervalos desiguais
let FOGO_T0 = FAISCA_T0 + FAISCA_V;   // o fogo pega quando a PRIMEIRA faísca chega (K19)
const FOGO_RAMPA = 0.30;   // [v181 r3 · c11] a chama pega rápido (0,30 s) a partir do topo da lenha
const faiscaPos = (i, s) => { const A = V3(LUZ176_C[0] + (i % 3 - 1) * 0.14, 6.6, LUZ176_C[1] + 0.1 + (i % 2) * 0.2),   /* [v181 r3 · c9] nascem no ALTO da coluna (na borda de cima do 16) e descem DENTRO dela, na frente do monte, até a lenha */   /* [v181 r2 · c6] nascem NO RASGO das nuvens (dentro da luz) e descem por ela */ Bp = V3(LENHA_TOPO.x + ((i * 37) % 5 - 2) * 0.08, LENHA_TOPO.y, LENHA_TOPO.z + ((i * 13) % 3 - 1) * 0.06), C = V3(LUZ176_C[0] + (i % 3 - 1) * 0.16, 3.0, LUZ176_C[1] + 0.15);   /* [c11] DENTRO da coluna estreita (0,36–0,42 m), descendo reto até o TOPO da lenha */   /* o arco desce pela coluna até o alto do monte e vem para a lenha */
  const u = 1 - s; return V3(u * u * A.x + 2 * u * s * C.x + s * s * Bp.x, u * u * A.y + 2 * u * s * C.y + s * s * Bp.y, u * u * A.z + 2 * u * s * C.z + s * s * Bp.z); };
function faiscasEFogo(t) { const cheg = []; FAISCA_DT.forEach((d, i) => { const s = (t - FAISCA_T0 - d) / FAISCA_V; if (s >= 0 && s <= 1) { const op = Math.min(1, s * 8), sz = 0.22;   /* [c11] GRANDES (0,30 m, ~3× a de antes na tela do 16), opacas e saturadas, com RASTRO de 6 pontos que afinam para cima (cometa: lê "faísca caindo", não bolinha) */
      for (let j = 15; j >= 0; j--) { if (s - 0.006 * j < 0) continue; const P = faiscaPos(i, s - 0.006 * j), k = 1 - j / 16; glowT('f', P.x, P.y, P.z, sz * (0.25 + 0.75 * k), op * (0.2 + 0.8 * k), sz * (0.25 + 0.75 * k)); } }   /* [c11] rastro CONTÍNUO (pontos colados: o espaçado lia "colar de contas") */
    if (s > 1 && s < 1.25) { const T = faiscaPos(i, 1), a = (s - 1) / 0.25; glowT('f', T.x, T.y + 0.05, T.z + 0.1, 0.45 * (1 + a), 0.9 * (1 - a)); }   /* [c11] o estalo onde ela bate: no TOPO da lenha */   /* [c9] DOURADO-ALARANJADAS e maiores (as brancas sumiam dentro da luz branca: 0 leituras) */   /* [c6] o tamanho acompanha a distância (0,8 m a 50 m, 0,14 m junto da lenha) e um rastro curto */   /* [construtor 4] redondas e pequenas (a vertical lia como traço de laser) */ if (s >= 1) cheg.push(i); });
  const kf = ease(t, FOGO_T0, FOGO_T0 + FOGO_RAMPA); FOGO176.visible = kf > 0.001; FOGO176.position.y = 0.45 + 0.27 * (1 - kf);   /* [c11] a chama NASCE no topo da lenha (onde as faíscas batem) e desce para dentro dela ao crescer (antes nascia embaixo: "fogueira comum") */
  CHAMAS176.forEach((m, i) => { const h = m.userData.h * kf * (1 + 0.13 * Math.sin(t * 13 + i * 1.7)) * 12.5, w = (0.85 + 0.1 * Math.sin(t * 11 + i)) * 9.0 * Math.max(0.3, kf); m.scale.set(w, Math.max(0.001, h), w); });
  FOGO176.updateMatrixWorld(true); if (kf > 0.05) glow(LENHA_P.x, 0.6, LENHA_P.z + 0.2, 1.2 * kf, 0.3 * kf, 0.8 * kf);   // [construtor 4] baixo e achatado: redondo no horizonte do 17 lia como sol se pondo
  _fogo176 = { kf, chegou: cheg.length > 0, tChega: FAISCA_T0 + FAISCA_V, t0: FOGO_T0 }; }
// quem TREME de longe (as nações): três de fora de Israel, em grupo, na planície (a montanha com a luz à direita, longe)
const NAC176 = { merc: [MMX - 9.95, 45.9], a3: [MMX - 9.2, 45.3], anc1: [MMX - 10.6, 45.2] };
// Abraão (o velho de barba branca) na mesma terra da lembrança
const ABR176 = [MMX + 2.6, 2.0];

// ═════════ o CAMPO de dia (x = 0, z > 0: o capim do monte de 110, longe das árvores dele) ═════════
// o CAMINHO de terra (de lado no quadro) de onde o homem SAI (K22): a faixa de 2 m de largura em z = 28
const CAM176_Z = 28, CAM176_L = 2.0;
estrada(-40, 40, CAM176_Z, CAM176_L);
rocha(1.05, 30.35, 0.2, 2); rocha(-0.85, 30.75, 0.16, 1); rocha(1.9, 29.9, 0.14, 3);
// a FOLHA SECA que o vento leva (K21): um arbusto seco de gravetos (0,7 m) com folhinhas secas; a folha grande se solta da ponta do graveto da direita em "folha" (52,80)
const ARB176 = V3(5.0, 0, 30.5);
const ARBUSTO176 = new THREE.Group(); scene.add(ARBUSTO176); ARBUSTO176.position.copy(ARB176);
const FOLHA_TX = (() => { const c = canvas(128, 256), g = c.getContext('2d'); g.translate(64, 128);
  g.beginPath(); g.moveTo(0, -118); g.bezierCurveTo(58, -80, 60, 40, 0, 118); g.bezierCurveTo(-60, 40, -58, -80, 0, -118); g.fillStyle = '#b8742e'; g.fill(); g.lineWidth = 7; g.strokeStyle = '#4a2a12'; g.stroke();
  g.fillStyle = 'rgba(120,60,20,.45)'; g.beginPath(); g.ellipse(18, 30, 16, 26, 0.4, 0, 7); g.fill(); g.beginPath(); g.ellipse(-20, -40, 12, 18, -0.3, 0, 7); g.fill();
  g.strokeStyle = '#5a3416'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, -110); g.lineTo(0, 112); g.stroke();
  for (let i = 0; i < 5; i++) { const y = -70 + i * 34; g.beginPath(); g.moveTo(0, y); g.lineTo(30, y - 22); g.moveTo(0, y + 6); g.lineTo(-30, y - 16); g.stroke(); } return tex(c); })();
const folhaMat = toon('#ffffff', { map: FOLHA_TX, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide });
{ const gr = toon('#6a4a2a'); for (const [a, b, h] of [[-0.5, 0.2, 0.5], [-0.15, -0.3, 0.62], [0.25, 0.15, 0.58], [0.55, -0.1, 0.46], [0.05, 0.4, 0.4]]) { const m = add(ARBUSTO176, new THREE.Mesh(cil(0.008, 0.016, h, 6), gr), Math.sin(a) * h / 2, Math.cos(a) * h / 2, b * 0.1, 0.006); m.rotation.set(b * 0.2, 0, -a); }
  for (const [x, y, r] of [[-0.2, 0.42, 0.6], [0.1, 0.55, -0.4], [-0.05, 0.36, 2.2]]) { const f = add(ARBUSTO176, new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.12), folhaMat), x, y, 0.02, 0); f.rotation.z = r; } }
// [v181 r2 · bloqueante 1] SEM contorno(FOLHA176): o casco de contorno de um PLANO que gira mostra o verso como um cartão preto em volta da folha; o contorno já está na textura (K24)
const FOLHA176 = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.2), folhaMat); scene.add(FOLHA176);
// [v181 r2 · bloqueante 6] as FOLHAS SECAS da rajada no 22 (só função de t: regra 198): voam BAIXO (abaixo do horizonte e longe das cabeças), da esquerda para a direita,
//   rodopiando; as da frente rente ao chão (até 0,5 m), as de trás até 1,05 m (atrás dos corpos)
const FOLHAS22 = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.24), folhaMat); m.visible = false; scene.add(m); return m; });
function folhasRajada(t, t0) { FOLHAS22.forEach((m, i) => { const f = ((t - t0) * 0.62 + i / 6) % 1, fr = i % 2 === 1, r = ((i * 37) % 6) / 5, x = lerp(-2.6, 3.0, f), y = (fr ? 0.15 + 0.35 * r : 0.35 + 0.6 * r) + 0.1 * Math.sin(f * 9 + i), z = fr ? CAM176_Z + 1.0 : CAM176_Z - 0.9;
  m.visible = true; m.position.set(x, y, z); m.rotation.set(0.4 * Math.sin(f * 7 + i), 0.5 * Math.sin(f * 5 + i * 2), f * 9 + i); m.updateMatrixWorld(true); }); }
const FOLHA_P0 = V3(ARB176.x + 0.15, 0.54, ARB176.z + 0.03);   // a ponta do graveto da direita (0,25 rad, 0,58 m)
const FOLHA_T0 = 52.80;   // "folha": o vento a SOLTA
// [v181 r2 · não bloqueante] o CONTRALUZ do close final (28) mais baixo e mais curto: o de 164 (sy 3,0/3,4 do peito para cima) fazia um arco claro em volta da cabeça
//   ("auréola/sol nascendo"); aqui o brilho fica atrás dos OMBROS e do peito, só dos lados da cabeça (o K7 mede ali), sem passar por cima dela
function contraluz176(k, o) { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, 600), 0.35), s = cards[k].m.scale.x; glowT('b', P.x, P.y, P.z, 2.4 * s, 0.36 * o, 2.0 * s); glowT('b', P.x, P.y - 0.25, P.z, 3.0 * s, 0.18 * o, 2.1 * s); }   // [construtor 4] 'b' (branco-azulado): o amarelo lia "sol nascendo"
let ISA07_YAW = [5, 2];   // [v181 r2 · bloqueante 2] a câmera do close do 07 (12→9 deixava o beiral da casa solto no céu na borda: o caso beiralVolta)
let FOLHA_AMP = 0.34;
let FOLHA_GIRO_VELHO = false;   // (só o caso folhaContorno) o giro da r1, que deixava a folha de perfil e mostrava o verso     // quanto o vento a leva de lado (m)
// a folha: presa e balançando antes de FOLHA_T0; depois o vento a leva para a DIREITA e para cima, girando (só função de t: regra 198)
function folhaVento(t, solta = FOLHA_T0) { const a = Math.max(0, t - solta), k = 1 - Math.exp(-a * 1.1), sw = 0.06 * Math.sin(t * 7) * Math.min(1, 0.4 + a);
  FOLHA176.visible = true; FOLHA176.position.set(FOLHA_P0.x + FOLHA_AMP * k + 0.02 * Math.sin(t * 5), FOLHA_P0.y + 0.12 * k + 0.04 * Math.sin(a * 6) * Math.min(1, a), FOLHA_P0.z + 0.05 * k);
  if (FOLHA_GIRO_VELHO) FOLHA176.rotation.set(0.5 * Math.sin(a * 5), a * 3.0, -0.6 + sw + a * 2.2); else FOLHA176.rotation.set(0.45 * Math.sin(a * 5), 0.6 * Math.sin(a * 2.6), -0.6 + sw + a * 2.6); FOLHA176.updateMatrixWorld(true);   // [v181 r2] nunca de perfil (lia como lâmina): o giro de lado fica em ±0,6 rad e a folha rodopia no próprio plano
  _folha = { P: FOLHA176.position.clone(), P0: FOLHA_P0.clone(), solta: t >= solta, a, t0: solta }; }
// a NUVEM que ESCONDE a luz (K23): no 26, a MESMA coluna do 05 (atrás de Isaías, na rua: regra 61) acesa; em "escondeu" (58,80) uma nuvem branca SE FORMA (cresce por
//   escala, regra 14: nada entra cortado pela borda) no alto do quadro, na FRENTE da coluna, e a COBRE de lado a lado; a luz se apaga atrás dela
const NUV176 = new THREE.Group(); scene.add(NUV176); NUV176.visible = false;
// [v181 · med] a nuvem é BRANCA: com o nuvMat da base (emissivo 0,25) o lado de sombra saía bege-acinzentado (199,192,178: faixa de céu cinza no med em 59,2–59,4 s); mais emissivo, branco-azulado
const NUV176_MAT = toon('#ffffff', { emissive: new THREE.Color('#f2f6ff'), emissiveIntensity: 0.6, fog: false });
for (const [dx, dy, s] of [[0, 0, 1], [-0.9, -0.15, 0.72], [0.95, -0.12, 0.78], [0.35, 0.35, 0.72], [-0.4, 0.3, 0.6]]) add(NUV176, new THREE.Mesh(esfera(0.42 * s, 16, 12), NUV176_MAT), dx * 0.5, dy * 0.42, 0, 0).scale.set(1.35, 0.62, 0.8);
let NUV176_DX = 0, NUV176_ENTRA = 0.5;   // [c10] 1,15 → 0,5: começa inteira no quadro   // (casos de teste) a nuvem deslocada de lado em relação ao eixo da coluna
// k 0..1 = a nuvem crescendo (escala 0,15 → 1); a luz se apaga (o) DEPOIS que ela cobre; M = o pé do eixo da coluna, y = a altura da nuvem, zc = a profundidade dela
function nuvemEsconde(t, a, b, M, y, zc) { const k = ease(t, a, b), rr = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize();
  const dx = NUV176_DX - NUV176_ENTRA * (1 - k);   // [v181 r3 · c9 · bloqueante 2] a nuvem já é GRANDE (0,62) e vem DE LADO até cobrir a coluna (a minúscula dentro do feixe lia disquinho/óvni)
  NUV176.visible = true; NUV176.position.set(M.x + rr.x * dx, y, zc + rr.z * dx); NUV176.quaternion.copy(cam.quaternion); NUV176.scale.setScalar(lerp(0.62, 1, k)); NUV176.updateMatrixWorld(true);
  const o = 1 - ease(t, b - 0.05, b + 0.22);   /* [c9] a luz some toda até b + 0,22 (59,52 s): nada de halo atrás dele depois de "escondeu" */ _nuvemLuz = { o, k, y, b }; return o; }
// ——— a TÚNICA CLARA "das coisas certas" (21) num VARAL no CAMPO (x 8,95 … 9,85; z 30): a1 ao lado dela, olhando; em "manchadas"
//     as manchas de BARRO (cinza-castanho, NUNCA vermelhas: sem sangue, K20) se espalham na túnica ———
const VARAL_X0 = 8.95, VARAL_X1 = 9.85, VARAL_Z = 30.0, VARAL_Y = 1.5;
const VARAL176 = new THREE.Group(); scene.add(VARAL176);
{ const mad = toon('#7a5434'); for (const x of [VARAL_X0, VARAL_X1]) add(VARAL176, new THREE.Mesh(cil(0.035, 0.04, VARAL_Y + 0.08, 8), mad), x, (VARAL_Y + 0.08) / 2, VARAL_Z, 0.01);
  const c = add(VARAL176, new THREE.Mesh(cil(0.008, 0.008, VARAL_X1 - VARAL_X0, 6), toon('#d8c8a0')), (VARAL_X0 + VARAL_X1) / 2, VARAL_Y, VARAL_Z, 0.004); c.rotation.z = Math.PI / 2; }
const TUN_W = 0.62, TUN_H = 0.74, TUN_X = (VARAL_X0 + VARAL_X1) / 2;
const TUN_TX = (() => { const c = canvas(256, 320), g = c.getContext('2d'); g.beginPath(); g.moveTo(70, 8); g.lineTo(186, 8); g.lineTo(250, 40); g.lineTo(236, 104); g.lineTo(196, 92); g.lineTo(200, 312); g.lineTo(56, 312); g.lineTo(60, 92); g.lineTo(20, 104); g.lineTo(6, 40); g.closePath();
  g.fillStyle = '#f6f0e0'; g.fill(); g.lineWidth = 6; g.strokeStyle = '#4a3a2a'; g.stroke(); g.strokeStyle = 'rgba(170,150,120,.5)'; g.lineWidth = 4; for (const x of [96, 128, 160]) { g.beginPath(); g.moveTo(x, 110); g.quadraticCurveTo(x + 6, 210, x - 4, 306); g.stroke(); }
  g.fillStyle = '#c8a870'; g.fillRect(58, 290, 140, 14); return tex(c); })();
// [v181 r2 · não bloqueante] os PRENDEDORES de madeira segurando a túnica na corda (sem eles, dois postes + travessa + roupa pendurada leram como forca)
{ const pm = toon('#b88a50'); for (const dx of [-0.24, 0, 0.24]) add(VARAL176, new THREE.Mesh(box(0.035, 0.11, 0.03), pm), TUN_X + dx, VARAL_Y - 0.03, VARAL_Z + 0.04, 0.006); }
const TUN_M = new THREE.Mesh(new THREE.PlaneGeometry(TUN_W, TUN_H), toon('#ffffff', { map: TUN_TX, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide })); TUN_M.position.set(TUN_X, VARAL_Y - TUN_H / 2 + 0.02, VARAL_Z + 0.02); VARAL176.add(TUN_M);
let MANCHA_COR = '#7a6448';   // barro: r − max(g, b) = 22 (K20: ≤ 40)
const manchaTx = cor => { const c = canvas(256, 320), g = c.getContext('2d'); g.fillStyle = cor;
  for (const [x, y, rx, ry, a] of [[96, 150, 30, 22, 0.3], [160, 200, 36, 26, -0.4], [110, 250, 30, 22, 0.8], [168, 278, 18, 14, 0.1], [140, 120, 16, 12, 0.5], [84, 206, 14, 18, 0]]) { g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, 7); g.fill(); for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(x + Math.cos(i * 1.3 + a) * rx * 0.95, y + Math.sin(i * 1.3 + a) * ry * 0.95, rx * 0.35, ry * 0.3, 0, 0, 7); g.fill(); } }
  const t = tex(c); t.userData = { cor }; return t; };
const MANCHA_M = new THREE.Mesh(new THREE.PlaneGeometry(TUN_W, TUN_H), new THREE.MeshBasicMaterial({ map: manchaTx(MANCHA_COR), transparent: true, opacity: 0, depthWrite: false })); MANCHA_M.position.set(TUN_X, VARAL_Y - TUN_H / 2 + 0.02, VARAL_Z + 0.03); VARAL176.add(MANCHA_M); MANCHA_M.visible = false;
const A1_VARAL = [VARAL_X0 - 0.55, VARAL_Z + 0.55];   // a1 em pé à ESQUERDA do varal, um pouco à frente dele (o varal nunca passa atrás do pescoço: regra 70)
// km 0..1 = o quanto as manchas já se espalharam (escala do centro da túnica para fora e opacidade)
function manchas(k, km) { const s = 0.3 + 0.7 * clamp(km), y0 = VARAL_Y - TUN_H / 2 + 0.02; MANCHA_M.visible = km > 0.001; MANCHA_M.material.opacity = 0.92 * sm(clamp(km * 1.4)); MANCHA_M.scale.set(s, s, 1); MANCHA_M.position.y = y0 - 0.1 * (1 - s);
  VARAL176.updateMatrixWorld(true); _mancha = { k, km, cor: MANCHA_M.material.map.userData.cor, objs: [TUN_M], fundo: '#f6f0e0' }; }
// (ferramenta de medida: só com ?teste=sonda) avalia uma expressão no escopo do main.js
if (TESTE === 'sonda') window.SONDA = s => eval(s);
// a caixa na TELA (NDC) de cada cartão visível: [x0, x1] no meio do corpo
const caixasTela176 = () => Object.entries(cards).filter(([, c]) => c.m.visible).map(([k, c]) => { const m = c.m, a = yawDe(m), y = m.position.y + 0.9, h = 0.45 * m.scale.x;
  const xa = proj(m.position.x - h * Math.cos(a), y, m.position.z + h * Math.sin(a))[0], xb = proj(m.position.x + h * Math.cos(a), y, m.position.z - h * Math.sin(a))[0]; return k + '[' + Math.min(xa, xb).toFixed(2) + ',' + Math.max(xa, xb).toFixed(2) + ']'; }).join(' ');
