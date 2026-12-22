// ═════════ [168] a RUA DA ALDEIA À NOITE (x = 3200), a CASA DA FESTA (com a PORTA de folha e o salão por dentro), as LÂMPADAS e os POTINHOS de óleo ═════════
const VX8 = 3200, FZ8 = -2.0;                       // a frente da casa da festa: a face de fora da parede em z = FZ8
const DX8 = VX8, DW8 = 1.1, DH8 = 2.1;                // a porta (centro em x, largura e altura do vão)
const CF8 = { x0: VX8 - 16, x1: VX8 + 16, z0: FZ8 - 7, h: 2.45, e: 0.25 };   // [168 r2] baixa (2,45 m: o céu aparece acima dela nos planos de perto) e comprida (nenhuma quina no quadro)   // as paredes da casa (grossas: vistas de dentro e de fora)
const HINGE_F = V3(DX8 - DW8 / 2, 0, FZ8 - CF8.e / 2);   // a dobradiça da folha (no batente da ESQUERDA de quem olha de fora); a folha abre para DENTRO
const REBOCO_F = textura('#e6b07a', g => { for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,248,230' : '150,120,80'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 3);
const REBOCO_D = textura('#e6c49a', g => { for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,236,200' : '140,100,60'},${.07 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 3);
const PISO_D = textura('#b88a5a', g => { g.strokeStyle = 'rgba(90,60,30,.35)'; g.lineWidth = 4; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); g.beginPath(); g.moveTo(i * 64 + (i % 2) * 32, 0); g.lineTo(i * 64 + (i % 2) * 32, 512); g.stroke(); }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '230,190,140' : '110,70,40'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 4 + rnd(i) * 10, 3 + rnd(i + 1) * 5, 0, 0, 7); g.fill(); } }, 6);
const PORTA_F = new THREE.Group(); scene.add(PORTA_F);   // o pivô da folha (gira em y: 0 = fechada, PORTA_ABERTA = aberta para dentro)
const PORTA_ABERTA = 1.35;
const DENTRO_G = new THREE.Group(); scene.add(DENTRO_G);   // o que só existe DENTRO do salão (lamparinas de parede, guirlandas de dentro, a mesa do fundo)
const CASA_N = new THREE.Group(); scene.add(CASA_N);       // a casa do NOIVO (o 09), longe da casa da festa
const NX8 = VX8 + 40, NZ8 = -3.0;
const OCLUSORES168 = [];   // [168 r2] o que esconde quem passa pela porta: a parede da frente, o batente e a folha (PA e a amostra de cor do rosto)
{ // o chão da rua (terra batida escura à noite, com textura: regra 94) e o caminho mais claro diante das casas
  add(scene, new THREE.Mesh(box(120, 0.06, 90), toon('#ffffff', { map: terraTx('#8e6c4c', 16) })), VX8 + 20, 0, -10, 0);
  const cam_ = new THREE.Mesh(new THREE.PlaneGeometry(120, 5), toon('#ffffff', { map: terraTx('#a07c58', 14), polygonOffset: true, polygonOffsetFactor: -2 })); cam_.rotation.x = -Math.PI / 2; cam_.position.set(VX8 + 20, 0.035, 1.2); scene.add(cam_);
  const par = toon('#ffffff', { map: REBOCO_F }), parD = toon('#ffffff', { map: REBOCO_D }), cz = FZ8 - CF8.e / 2;
  // a parede da FRENTE em três peças em volta do vão da porta (de fora: reboco claro; a face de dentro é a mesma caixa)
  const wl = (DX8 - DW8 / 2) - CF8.x0, wr = CF8.x1 - (DX8 + DW8 / 2);
  // [168] as peças dos lados vão só até a altura da porta e a de cima cobre a largura TODA (a emenda vertical acima da porta virava um fio)
  OCLUSORES168.push(add(scene, new THREE.Mesh(box(wl, DH8, CF8.e), par), CF8.x0 + wl / 2, DH8 / 2, cz, 0.03));
  OCLUSORES168.push(add(scene, new THREE.Mesh(box(wr, DH8, CF8.e), par), DX8 + DW8 / 2 + wr / 2, DH8 / 2, cz, 0.03));
  OCLUSORES168.push(add(scene, new THREE.Mesh(box(CF8.x1 - CF8.x0, CF8.h - DH8, CF8.e), par), VX8, DH8 + (CF8.h - DH8) / 2, cz, 0.03));
  // as outras paredes, o teto e o piso de dentro (o salão: reboco quente, piso de lajotas)
  add(scene, new THREE.Mesh(box(CF8.x1 - CF8.x0, CF8.h, CF8.e), parD), VX8, CF8.h / 2, CF8.z0, 0.03);
  for (const x of [CF8.x0, CF8.x1]) add(scene, new THREE.Mesh(box(CF8.e, CF8.h, FZ8 - CF8.z0), parD), x, CF8.h / 2, (FZ8 + CF8.z0) / 2, 0.03);
  add(scene, new THREE.Mesh(box(CF8.x1 - CF8.x0 + 0.5, 0.22, FZ8 - CF8.z0 + 0.5), toon('#b8925a')), VX8, CF8.h + 0.11, (FZ8 + CF8.z0) / 2, 0.03);   // a laje do teto com a beirada
  add(scene, new THREE.Mesh(box(CF8.x1 - CF8.x0 - 0.3, 0.04, FZ8 - CF8.z0 - 0.3), toon('#ffffff', { map: PISO_D })), VX8, 0.05, (FZ8 + CF8.z0) / 2 - 0.02, 0.01);   // o piso de dentro (2 cm acima do chão: regra 49)
  // o BATENTE de madeira (dois montantes e a verga) e a SOLEIRA
  const mad = toon('#6a4426');
  for (const s of [-1, 1]) OCLUSORES168.push(add(scene, new THREE.Mesh(box(0.12, DH8 + 0.1, CF8.e + 0.08), mad), DX8 + s * (DW8 / 2 + 0.06), (DH8 + 0.1) / 2, cz, 0.02));
  OCLUSORES168.push(add(scene, new THREE.Mesh(box(DW8 + 0.4, 0.16, CF8.e + 0.1), mad), DX8, DH8 + 0.1, cz, 0.02));
  add(scene, new THREE.Mesh(box(DW8 + 0.3, 0.05, CF8.e + 0.2), toon('#8a7a66')), DX8, 0.045, cz, 0.01);
  // a FOLHA (tábuas verticais, a argola dos dois lados perto da borda livre)
  PORTA_F.position.copy(HINGE_F); const fol = toon('#a8743e'), risca = toon('#6a4426');
  OCLUSORES168.push(add(PORTA_F, new THREE.Mesh(box(DW8 * 0.96, DH8 - 0.04, 0.05), fol), DW8 * 0.48, (DH8 - 0.04) / 2, 0, 0.015));
  for (const f of [-0.25, 0, 0.25]) for (const sz of [-1, 1]) add(PORTA_F, new THREE.Mesh(box(0.022, DH8 - 0.16, 0.01), risca), DW8 * 0.48 + f * DW8 * 0.96, (DH8 - 0.04) / 2, sz * 0.03, 0);
  for (const sz of [-1, 1]) { const a = add(PORTA_F, new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.012, 6, 16), toon('#3a2a20')), DW8 * 0.84, 1.0, sz * 0.045, 0.004); }
  // [168] sem JANELAS na frente da casa da festa: as quinas delas, atrás das cabeças das moças, liam como fios (regra 109); a luz da festa aparece pela PORTA aberta (23)
  // a GUIRLANDA de festa sobre a porta (pano colorido em arco: três tons, sem contorno pesado)
  [['#e8b030', 0], ['#c84a5a', 0.06], ['#3a8a6a', 0.12]].forEach(([c, dy]) => { const pts = []; for (let i = 0; i <= 16; i++) { const s = i / 16, x = DX8 - 1.5 + 3.0 * s; pts.push(V3(x, 2.42 - dy - 0.2 * Math.sin(Math.PI * s), FZ8 + 0.12)); }
    add(scene, new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.035, 6), toon(c)), 0, 0, 0, 0.008); });
  // outras casas da aldeia AO FUNDO (do outro lado da rua não há nada: a câmera olha para a casa) e mais longe, à direita, na direção de onde o noivo vem
  // [168 r2] nada de outras casas, palmeiras ou oliveiras atrás da casa da festa (as quinas e os troncos ficavam atrás das cabeças): a rua é a parede comprida e o céu
  // DENTRO: as lamparinas de parede (luz prática quente) e a guirlanda de dentro, a mesa comprida ao fundo com pães (a festa)
  for (const x of [VX8 - 3, VX8 + 3]) { add(DENTRO_G, new THREE.Mesh(box(0.3, 0.05, 0.18), mad), x, 1.85, CF8.z0 + CF8.e / 2 + 0.09, 0.01); add(DENTRO_G, new THREE.Mesh(elipG(0.1, 0.04, 0.07), toon('#b8743a')), x, 1.91, CF8.z0 + CF8.e / 2 + 0.1, 0.01); }
  [['#e8b030', 0], ['#c84a5a', 0.06]].forEach(([c, dy]) => { const pts = []; for (let i = 0; i <= 20; i++) { const s = i / 20; pts.push(V3(VX8 - 4.5 + 9 * s, 2.3 - dy - 0.35 * Math.abs(Math.sin(2 * Math.PI * s)), CF8.z0 + 0.2)); }
    add(DENTRO_G, new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.035, 6), toon(c)), 0, 0, 0, 0.008); });
  add(DENTRO_G, new THREE.Mesh(box(4.4, 0.08, 0.9), toon('#8a5a34')), VX8, 0.72, CF8.z0 + 1.0, 0.015);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(DENTRO_G, new THREE.Mesh(box(0.08, 0.68, 0.08), toon('#7a4e2a')), VX8 + sx * 2.0, 0.34, CF8.z0 + 1.0 + sz * 0.35, 0.01);
  for (let i = 0; i < 5; i++) { const p = add(DENTRO_G, new THREE.Mesh(elipG(0.15, 0.06, 0.11, 14, 8), toon('#c8843a')), VX8 - 1.6 + i * 0.8, 0.8, CF8.z0 + 1.0, 0.01); }
  // a casa do NOIVO (o 09): parede de barro, uma porta escura e uma janela acesa; longe de tudo
  add(CASA_N, new THREE.Mesh(box(10, 3.0, 4), toon('#e8d4ac')), NX8, 1.5, NZ8 - 2, 0.04); add(CASA_N, new THREE.Mesh(box(10.2, 0.2, 4.2), toon('#b8925a')), NX8, 3.1, NZ8 - 2, 0.03);
  add(CASA_N, new THREE.Mesh(box(1.1, 2.1, 0.04), new THREE.MeshBasicMaterial({ color: '#2a1c14' })), NX8 - 2.8, 1.05, NZ8 + 0.01, 0);
  add(CASA_N, new THREE.Mesh(box(0.7, 0.6, 0.04), new THREE.MeshBasicMaterial({ color: '#ffc864' })), NX8 + 3.2, 2.3, NZ8 + 0.01, 0); }
PORTA_F.updateMatrixWorld(true);
// as arestas verticais da casa da festa e do batente entram na AUDIT da aresta sobre a cabeça (regra 109)
CASAS_A.push([DX8, FZ8 - CF8.e / 2, DW8 + 0.24, DH8 + 0.18, CF8.e + 0.08], [VX8, (FZ8 + CF8.z0) / 2, CF8.x1 - CF8.x0, CF8.h, FZ8 - CF8.z0]);
function portaF(th) { PORTA_F.rotation.set(0, th, 0); PORTA_F.updateMatrixWorld(true); }
// o ponto da ARGOLA de fora (sz = 1) ou de dentro (sz = −1), no mundo
const argolaF = (sz = 1) => PORTA_F.localToWorld(V3(DW8 * 0.84, 1.0, sz * 0.045));

// ——— as LÂMPADAS (de barro, a chama em GOTA laranja saturada COM CONTORNO, a de 164 r1: o cone liso lia como chapéu) e os POTINHOS de óleo ———
const LAMPAS = [], POTES = [];
const CHAMA_MAT = new THREE.MeshBasicMaterial({ color: '#ff8c1a', fog: false });
function mkLampa() { const G = new THREE.Group(); scene.add(G); G.visible = false; const barro = toon('#b8743a');
  add(G, new THREE.Mesh(elipG(0.11, 0.045, 0.075), barro), 0, 0.045, 0, 0.01); add(G, new THREE.Mesh(cil(0.022, 0.03, 0.06, 10), barro), 0.09, 0.07, 0, 0.008);
  add(G, new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.01, 6, 14), barro), -0.12, 0.07, 0, 0.004);
  const F = new THREE.Mesh(CHAMA_G, CHAMA_MAT); F.position.set(0.09, 0.14, 0); G.add(F); contorno(F, 0.004); G.userData.F = F; LAMPAS.push(G); return G; }
for (let i = 0; i < 12; i++) mkLampa();
function mkPote() { const G = new THREE.Group(); scene.add(G); G.visible = false;   // o POTINHO: jarrinha de barro escuro com uma faixa clara e a rolha creme (0,17 m)
  const perfil = [[0, 0], [0.045, 0.0], [0.06, 0.04], [0.058, 0.09], [0.035, 0.125], [0.022, 0.14], [0.026, 0.155], [0, 0.155]].map(([x, y]) => new THREE.Vector2(x, y));
  add(G, new THREE.Mesh(new THREE.LatheGeometry(perfil, 18), toon('#5a3a22')), 0, 0, 0, 0.006);
  add(G, new THREE.Mesh(cil(0.061, 0.061, 0.018, 18), toon('#e0b870')), 0, 0.06, 0, 0.004);
  add(G, new THREE.Mesh(cil(0.02, 0.016, 0.03, 10), toon('#efe2c4')), 0, 0.165, 0, 0.004); POTES.push(G); return G; }
for (let i = 0; i < 6; i++) mkPote();
let _lampas168 = [], _potes168 = [], _apaga168 = [], _porta168 = null, _noite168 = false, _dentro168 = false, _conta168 = null, _sono168 = [], _pede168 = null, _iLam = 0, _iPot = 0;
// a lâmpada de k na mão sd (−1 esquerda, 1 direita, 0 = nas DUAS mãos, no meio), com a chama de tamanho s (0 = apagada); devolve a lâmpada
function lampaEm(k, sd, s = 1) { const po = _pose[k]; if (!po || !po.arms) return null; const G = LAMPAS[_iLam++]; if (!G) return null;
  let u, v; if (sd === 0) { const a = bracoPos(po.arms, -1).mao, b = bracoPos(po.arms, 1).mao; u = (a[0] + b[0]) / 2; v = (a[1] + b[1]) / 2; } else [u, v] = bracoPos(po.arms, sd).mao;
  const C = frente(poseCartao(k, u, v + 34), 0.1); G.visible = true;   // [168] o corpo da lâmpada logo ABAIXO da mão (segura por cima): o antebraço fica à vista (regras 55/188)
  G.position.copy(C); G.rotation.set(0, yawDe(cards[k].m) - 0.35 * (sd < 0 ? -1 : 1), 0); G.scale.setScalar(cards[k].m.scale.x);
  const F = G.userData.F; F.visible = s > 0.02; F.scale.setScalar(Math.max(0.02, s)); G.updateMatrixWorld(true);
  if (s > 0.02) { const P = F.getWorldPosition(V3(0, 0, 0)); glow(P.x, P.y + 0.01, P.z - 0.02, 0.2 * s * G.scale.x, 0.7 * Math.min(1, s)); }
  _lampas168.push({ k, sd, G, s }); return G; }
// o potinho de k na mão sd
// [168 r4] o potinho 25% maior (0,19 m: no close do 07 ele passa de 11% para ~14% da altura, regras 8/27); a mão continua no gargalo (o desvio cresce junto)
const POTE_S = 1.25;
function poteEm(k, sd) { const po = _pose[k]; if (!po || !po.arms) return null; const G = POTES[_iPot++]; if (!G) return null; const [u, v] = bracoPos(po.arms, sd).mao;
  const C = frente(poseCartao(k, u, v + 62 * POTE_S), 0.1); G.visible = true; G.position.copy(C); G.rotation.set(0, yawDe(cards[k].m), 0);   /* [168] a mão no GARGALO: o potinho embaixo dela */ G.scale.setScalar(cards[k].m.scale.x * POTE_S); G.updateMatrixWorld(true);
  _potes168.push({ k, sd, G }); return G; }
// a fumacinha de quando a chama se apaga (sobe da ponta do bico, pouca, só perto da lâmpada)
function fumaca168(G, t, o) { if (o <= 0.01) return; const F = G.userData.F, P = F.getWorldPosition(V3(0, 0, 0)), s = G.scale.x;
  for (let i = 0; i < 3; i++) { const f = ((t * 0.7 + i / 3) % 1); fumo(P.x + 0.02 * Math.sin(t * 3 + i), P.y + f * 0.22 * s, P.z, (0.05 + 0.08 * f) * s, 0.5 * o * (1 - f), '#d8d4cc'); } }

// ——— as MOÇAS: as mesmas CINCO cores de pele nas duas metades (regra V1); véu e túnica compridos; as prudentes p1–p5, as imprudentes i1–i5 ———
const PRUD = ['p1', 'p2', 'p3', 'p4', 'p5'], IMPR = ['i1', 'i2', 'i3', 'i4', 'i5'], MOCAS = [...PRUD, ...IMPR];
const SEED168 = { p1: 101, p2: 103, p3: 107, p4: 109, p5: 113, i1: 127, i2: 131, i3: 137, i4: 139, i5: 149, noivo: 151, homem: 157, d1: 163, isaias: 167 };
Object.assign(SEED, SEED168);
// as posições (a rua diante da casa da festa; a porta em DX8, a frente da casa em z = FZ8)
const RUA_X = VX8 + 3.4;                                   // o meio do grupo, à direita da porta
const FILA1 = { p1: [RUA_X - 1.4, 1.6], i1: [RUA_X - 0.7, 1.6], p2: [RUA_X + 0.0, 1.6], i2: [RUA_X + 0.7, 1.6], p3: [RUA_X + 1.4, 1.6] };   // a fileira da FRENTE (0,70 m entre elas)
const FILA2 = { i3: [RUA_X - 1.05, -0.5], p4: [RUA_X - 0.35, -0.5], i4: [RUA_X + 0.35, -0.5], p5: [RUA_X + 1.05, -0.5], i5: [RUA_X + 1.75, -0.5] };   // a de TRÁS, 2,1 m atrás e nos VÃOS da da frente
const DEZ = { ...FILA1, ...FILA2 };
Object.assign(AMB, {
  // [168] a NOITE (céu azul-noite → azul mais claro no horizonte, mesma família: nunca cinza, regras 23/54/67; o alto escuro para as estrelas: QN ≤ 90)
  noite168: { top: '#1c2a6e', hor: '#4e6cc0', hs: '#8e9ee6', hg: '#2e2a40', hi: 2.3, kc: '#aebcf2', ki: 1.2, luz: '#dfe4f6', fog: '#26306a', nuv: '#4a5488' },
  // o SALÃO da festa por dentro (as lamparinas: luz quente), com o céu da noite lá fora (só pelo vão da porta)
  festa168: { top: '#1c2a6e', hor: '#4e6cc0', hs: '#e8d8d0', hg: '#4a3a3a', hi: 1.9, kc: '#e6d0c0', ki: 1.1, luz: '#f0e6e0', fog: '#3a2a20', nuv: '#4a5488' } });
const ROW5 = (ks, x0, z, dz = 0) => Object.fromEntries(ks.map((k, i) => [k, [x0 + 0.7 * (i - 2), z + (i % 2 ? dz : 0)]]));   // cinco lado a lado (0,70 m: as cabeças com vão)
// [168 r4] o 08 com a câmera PARADA (regra 149): x0, z0 = o lugar (o alvo da câmera 1 m atrás); P = [lado, profundidade, m/s] de cada uma, andando desde t0
const F8_168 = { x0: VX8 + 4.8, z0: 10, yaw: -3.06, d: 7.9, dy: 2.517, fov: 40, t0: 12.95, P: { i1: [-0.807, 0, 0.753], i2: [0.505, 2.851, 1.482, 0.066], i4: [1.546, 3.908, 1.516, 0.044], i5: [0.274, 8.357, 1.9, 0.05], i3: [-1.846, 7.029, 0.978, 0.12] } };   // [168 r2 · b5] (busca no AUDIT + 'pés na cabeça' do revisor: 0) i5 à DIREITA de i1 e mais funda, andando à frente dela (nunca na coluna de i1) e saindo pela direita (_sai); i1 ~29%, anda ~52% da largura; [lado, profundidade, m/s, começa dt s depois]
const PZ21 = 2.6;   // = o PZ dos planos de duas
// [168 r4] o 21 com a câmera PARADA (regra 149): o alvo da câmera (ax, az, em relação à porta), p1 que fica (px, pz) e as três que correm (P: [x − DX8, z]) a v m/s desde t0
const F21_168 = { ax: 8.297, az: 1.4, yaw: -0.44, d: 8.7, dy: 1.587, px: 9.272, pz: 2.486, v: 2.0, t0: 39.45, P: { i3: [7.5, 2.54, 1.1, 0.3, 2.2], i1: [8.35, 2.9, 0.9, 0.6, 2.0] }, foco: { i3: 39.587, i1: 40.253 } };   // [168 r2 · b2] as que CORREM com ~29% (antes 20,5/23%), no _foco até chegarem à borda (janelas medidas: inteiras até ali); [x, z, v0, t1, v1]: saem devagar e aceleram
// [168 r4] o 25 ("voltam": i2 anda de x0 a x0 + dx em T s, com a câmera parada) e o 28 (as duas ao lado da porta)
const C25_168 = { ax: -1.05, az: -0.8, yaw: -6, d: 7.0, dy: 0.4, x0: -3.35, dx: 1.85, z: -0.5, T: 1.8, ate: 49.0 };   // [168 r2] mais perto (i1 ~30%, antes 27,5%)
const C28_168 = { sx: 1.03, z: -0.52, d0: 7.75, d1: 7.9, dy: 0.16, yaw: -0.9 };   // [168 r2] mais perto (as duas ~30%, antes 27,5%)   // (busca no AUDIT: as duas com ~27,5% da altura, antes 25%)
// [168 r2] posição RELATIVA à câmera de pos(al, yaw, d, dy): a = de lado (+ = direita da tela), b = profundidade além do alvo (+ = mais longe)
const REL = (al, yaw, a, b) => { const s = Math.sin(yaw * Math.PI / 180), c = Math.cos(yaw * Math.PI / 180); return [al[0] + a * c - b * s, al[2] - a * s - b * c]; };
// [168 r2 · corte 04→05→06] o 05 e o 06 em OUTROS lugares, com OUTRAS câmeras e OUTROS arranjos (o 04 é o arco visto de frente e do alto, com p3 no meio):
//   05 = as imprudentes espalhadas para o fundo, vistas em 3/4 pela DIREITA (yaw +30°) e de cima (i4 mais perto, à esquerda);
//   06 = as prudentes espalhadas para o fundo, vistas em 3/4 pela ESQUERDA (yaw −26°) e de cima (p1 mais perto, à direita). P = [a, b] de REL
const F5_168 = { x0: VX8 + 12.0, z0: 7.0, yaw: 30.12, dyaw: 2, d: 7.002, dy: 2.326, P: { i4: [-0.681, 0], i1: [0.529, 2.051], i3: [-1.8, 12.5], i2: [1.596, 5.622], i5: [-0.241, 6.724] }, look: { i4: 0.5, i1: -0.45, i3: 0.5, i2: -0.5, i5: 0.3 } };   // (busca no AUDIT: 0 erros, i4 29%; i3 mais funda: os pés dela bem acima da cabeça de i4 na tela)
const F6_168 = { x0: VX8 + 2.5, z0: 7.0, yaw: -25.8, dyaw: -2, d: 6.718, dy: 1.967, P: { p1: [0.521, 0], p5: [-0.069, 2.465], p2: [1.982, 6.409], p4: [-1.619, 5.51], p3: [-1.005, 7.74] }, ergue: ['p1', 'p5', 'p2'], look: { p1: -0.3, p5: 0.3, p2: -0.4, p4: 0.4, p3: 0 } };   // (busca no AUDIT: 0 erros, p1 31%)
// [168 r2] o 20 de outro ângulo que o 19 (y = yaw em graus, d = distância, no começo e no fim do plano)
const C20_168 = { y0: -26, d0: 7.2, y1: -27, d1: 7.05 };   // (o 19 está em −8…−6°: 18–21° de diferença; p1 ~34% contra 42% no 19)
// [168 r2 · b1] o 23 de DENTRO, do lado SEM a folha: o alvo (ax, az em relação à porta e à face de fora da parede), a câmera (yaw 146°: ~33° do 24) e cada um que entra:
//   [nome, caminho [x − DX8, z − FZ8] (pela rua junto da parede, pelo vão, e para a direita da tela, por trás da ponta da folha), t0, v (m/s), entra no _foco, sai do _foco];
//   grupo = [de, até, quem]; mao = o noivo ergue a mão esquerda para a folha (a pose do começo do 24)
// [168 r2c · b1] o NOIVO vem mais cedo (43,25), por uma linha 0,2 m mais longe da parede (sem encostar a cabeça na de p5 no vão) e segue mais para dentro: À VISTA (rosto fora da
//   parede) ele cruza 49% da largura e, no _foco, 44% (antes 32%/27,5%). As janelas do _foco são as medidas (r2c/o23c.out: inteiro a 5% da borda, rosto à vista, ≥ 25%, sem erro da
//   AUDIT nele); dois _grupo: as duas prudentes juntas ('quem tá com tudo pronto') e p5 com o noivo ('entra com ele')
const C23_168 = { ax: -0.65, az: -0.15, yaw: 146.4, d: 6.06, dy: 0.1, fov: 50, look: { noivo: 0.3, p1: 0.3, p5: 0.3 }, mao: [45.8, 46.15],
  grupos: [[44.162, 44.553, ['p1', 'p5'], 'quem tá com tudo pronto'], [44.928, 45.32, ['p5', 'noivo'], 'entra com ele']],
  Q: [['p1', [[0.0, 0.3], [0.1, -0.3], [-0.05, -1.45], [-2.6, -1.75]], 43.10, 1.6, 43.095, 44.553],
      ['p5', [[1.6, 0.4], [-0.05, 0.4], [0.1, -0.3], [-0.05, -1.45], [-3.6, -1.85]], 43.38, 2.1, 44.162, 45.32],
      ['noivo', [[2.9, 0.6], [-0.05, 0.6], [0.1, -0.3], [-0.05, -1.45], [-1.0, -1.6]], 43.25, 1.8, 44.928, 46.2]] };
// [168 r2] o ponto P está ESCONDIDO pela casa da festa, visto da câmera: o raio câmera → P bate antes na parede da frente, no batente ou na folha, ou no contorno deles (OCLUSORES168)
const _rc168 = new THREE.Raycaster();
function atrasDaParede168(P) { const C = cam.position, d = C.distanceTo(P); if (d < 1e-6) return false; _rc168.set(C, P.clone().sub(C).normalize()); _rc168.near = 0; _rc168.far = d - 0.01;
  for (const m of OCLUSORES168) m.updateMatrixWorld(true); return _rc168.intersectObjects(OCLUSORES168, true).length > 0; }   // (com o CONTORNO desenhado de cada peça)
// o cartão de k TODO atrás da parede (o contorno inteiro, em 3 × 4 pontos, escondido por ela): nenhum pixel dele à vista
const todoAtras168 = k => { for (const u of [60, 300, 540]) for (const v of [120, 400, 700, 960]) if (!atrasDaParede168(poseCartao(k, u, v))) return false; return true; };
// [168 r4] cartão INTEIRO no quadro (o contorno u 75–525, v 150–925 a ≥ 5% das bordas de lado e dentro em cima/embaixo): quem entra ou sai pela borda só é _foco inteiro
const inteiro168 = k => { if (!cards[k] || !cards[k].m.visible) return false; for (const u of [75, 525]) for (const v of [150, 925]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); if (q[2] >= 1 || Math.abs(q[0]) > 0.9 || Math.abs(q[1]) > 1) return false; } return true; };
