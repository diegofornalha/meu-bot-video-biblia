// ═════════ [171] lugares, adereços e efeitos novos (depois dos de 113/164) ═════════
// ——— a CASA da família à noite (x = −2500, longe de tudo): chão de terra batida, paredes de reboco de 7 m (nada de céu dentro da sala: regra 89), a PORTA na parede do
//     FUNDO com uma CORTINA de pano listrado pendurada na verga (não é porta de dobradiça: nada gira, nenhuma mão), a MESINHA com o pão e a LAMPARINA numa prateleira ———
const CAX = -2500, CAZ = 0;
const PQ171 = { x: CAX - 1.2, z: -2.9, w: 1.05, h: 2.1 };   // o vão da porta na face de DENTRO da parede do FUNDO (z = −2,9)
const REBOCO171 = textura('#e4c8a0', g => { for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,240,220' : '150,110,70'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 2);
const CASA171 = new THREE.Group(); scene.add(CASA171);
{ add(CASA171, new THREE.Mesh(box(10, 0.06, 12), toon('#ffffff', { map: terraTx('#a88a64', 6) })), CAX, 0, CAZ + 1.5, 0);
  for (const s of [-1, 1]) add(CASA171, new THREE.Mesh(box(0.2, 7.0, 9.4), toon('#ffffff', { map: REBOCO171 })), CAX + s * 3.2, 3.5, 1.7, 0.03);   // as paredes dos lados
  // o FUNDO em 3 pedaços (o vão da porta aberto de verdade: o pano da noite fica ATRÁS dele, do lado de fora)
  const xA = PQ171.x - PQ171.w / 2, xB = PQ171.x + PQ171.w / 2, z = -3.0;
  add(CASA171, new THREE.Mesh(box(xA - (CAX - 3.3), 7.0, 0.2), toon('#ffffff', { map: REBOCO171 })), (xA + CAX - 3.3) / 2, 3.5, z, 0);   // sem contorno: as arestas dos pedaços da parede viravam fios sobre as cabeças (regra 109)
  add(CASA171, new THREE.Mesh(box(CAX + 3.3 - xB, 7.0, 0.2), toon('#ffffff', { map: REBOCO171 })), (xB + CAX + 3.3) / 2, 3.5, z, 0);
  add(CASA171, new THREE.Mesh(box(PQ171.w, 7.0 - PQ171.h, 0.2), toon('#ffffff', { map: REBOCO171 })), PQ171.x, PQ171.h + (7.0 - PQ171.h) / 2, z, 0);
  const mad = toon('#7a5434');   // o BATENTE de madeira (os dois lados e a verga) e a soleira
  for (const s of [-1, 1]) add(CASA171, new THREE.Mesh(box(0.1, PQ171.h + 0.1, 0.26), mad), PQ171.x + s * (PQ171.w / 2 + 0.05), (PQ171.h + 0.1) / 2, z + 0.02, 0.012);
  add(CASA171, new THREE.Mesh(box(PQ171.w + 0.34, 0.14, 0.28), mad), PQ171.x, PQ171.h + 0.07, z + 0.03, 0.012);
  add(CASA171, new THREE.Mesh(box(PQ171.w + 0.1, 0.05, 0.3), toon('#8a6a48')), PQ171.x, 0.05, z + 0.02, 0.008); }
// a NOITE lá fora, vista pelo vão: um pano grande AZUL-NOITE (a mesma família de azul de cima a baixo, nunca cinza: regras 23/54), com o MORRO escuro embaixo e três
//   estrelinhas de 4 pontas pequenas (regra R6: pontinho, nunca bolha); fica 1,3 m FORA da parede (o vão mostra a noite em profundidade)
const NOITE_TX = (() => { const c = canvas(256, 512), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#1c2c6c'); gr.addColorStop(0.62, '#3a58a8'); gr.addColorStop(1, '#4a6ab8');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 512); g.fillStyle = '#24304a'; g.beginPath(); g.moveTo(0, 430); g.quadraticCurveTo(90, 360, 170, 410); g.quadraticCurveTo(220, 440, 256, 400); g.lineTo(256, 512); g.lineTo(0, 512); g.fill();
  g.fillStyle = '#fffbe8'; for (const [x, y, r] of [[60, 120, 7], [180, 170, 6], [120, 270, 5]]) { g.beginPath(); g.moveTo(x, y - r * 2); g.quadraticCurveTo(x + 1, y - 1, x + r * 2, y); g.quadraticCurveTo(x + 1, y + 1, x, y + r * 2); g.quadraticCurveTo(x - 1, y + 1, x - r * 2, y); g.quadraticCurveTo(x - 1, y - 1, x, y - r * 2); g.fill(); }
  return tex(c); })();
const NOITE_Q = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 4.2), new THREE.MeshBasicMaterial({ map: NOITE_TX, fog: false })); NOITE_Q.position.set(PQ171.x, 1.6, PQ171.z - 1.4); CASA171.add(NOITE_Q);
// a LUZ DA LUA que entra pelo vão quando a cortina se abre: uma faixa azul-clara TRANSLÚCIDA no chão (nunca dourada: não é a luz de Deus, regra 87)
const LUAR_TX = (() => { const c = canvas(64, 256), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(190,210,255,0.9)'); gr.addColorStop(1, 'rgba(190,210,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 256); return tex(c); })();
const LUAR = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 2.2), new THREE.MeshBasicMaterial({ map: LUAR_TX, transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }));
LUAR.rotation.x = -Math.PI / 2; LUAR.position.set(PQ171.x, 0.04, PQ171.z + 1.1); CASA171.add(LUAR);
// a CORTINA: pano listrado (terracota e creme, fosco) pendurado na verga; o pivô no ALTO (o vento a empurra para DENTRO da sala girando em volta da verga, no máximo 49°);
//   a forma ondula com o vento (cada quadro calculado só de t: regra 198); enrolada (19) ela sobe e vira um rolo junto da verga
const CORT_TX = textura('#b8643a', g => { g.fillStyle = '#f0dcb4'; for (let i = 0; i < 6; i++) g.fillRect(0, 40 + i * 84, 512, 22); g.fillStyle = 'rgba(80,30,10,.25)'; for (let i = 0; i < 6; i++) g.fillRect(0, 62 + i * 84, 512, 6); }, 1);
const CORT_H = PQ171.h - 0.02, CORT_ANG = 0.85, CORT_ALC = CORT_H * Math.sin(CORT_ANG);   // o alcance da barra para dentro da sala (m)
const CORT_G = new THREE.PlaneGeometry(PQ171.w + 0.08, CORT_H, 10, 18); CORT_G.translate(0, -CORT_H / 2, 0);
const CORT_P0 = CORT_G.attributes.position.array.slice();
const CORTINA = new THREE.Group(); CASA171.add(CORTINA); CORTINA.position.set(PQ171.x, PQ171.h, PQ171.z + 0.04);
const CORT_M = new THREE.Mesh(CORT_G, toon('#ffffff', { map: CORT_TX, side: THREE.DoubleSide })); CORTINA.add(CORT_M);
const CORT_ROLO = new THREE.Mesh(cil(0.075, 0.075, PQ171.w + 0.08, 14), toon('#b8643a')); CORT_ROLO.rotation.z = Math.PI / 2; CORT_ROLO.position.set(0, -0.08, 0.06); CORTINA.add(CORT_ROLO); contorno(CORT_ROLO, 0.008); CORT_ROLO.visible = false;
let _cortina = null;   // AUDIT K9: { k, ang, enrola }
// k 0..1 = o quanto o VENTO abre (0 pendurada, 1 aberta 49° para dentro); enrola 0..1 = enrolada para cima (19)
function cortina(t, k, enrola = 0) { k = clamp(k); const ang = CORT_ANG * sm(k) + 0.04 * Math.sin(t * 2.1) * k, p = CORT_G.attributes.position.array;
  CORTINA.rotation.set(-ang, 0, 0); const sy = 1 - 0.95 * clamp(enrola);
  for (let i = 0; i < p.length; i += 3) { const x = CORT_P0[i], y = CORT_P0[i + 1], d = -y / CORT_H;   // d: 0 no alto … 1 na barra
    p[i] = x; p[i + 1] = y * sy; p[i + 2] = (0.015 + 0.15 * k) * d * Math.sin(t * 5.2 + x * 5 + d * 3) + 0.05 * k * d * d; }
  CORT_G.attributes.position.needsUpdate = true; CORT_G.computeVertexNormals(); CORT_M.visible = enrola < 0.97; CORT_ROLO.visible = enrola > 0.5;
  CORTINA.updateMatrixWorld(true); LUAR.material.opacity = 0.32 * Math.max(sm(k), clamp(enrola)); LUAR.scale.set(1, 0.4 + 0.6 * Math.max(sm(k), clamp(enrola)), 1); LUAR.position.z = PQ171.z + 0.05 + 1.1 * LUAR.scale.y;
  _cortina = { k, ang, enrola }; }
// a MESINHA da casa com a LAMPARINA acesa (a mesma forma da de 113) — a luz prática QUENTE da sala
const MESA171 = V3(CAX + 1.9, 0, -2.5), MESA171_H = 0.74;
const LAMP171 = V3(CAX + 0.95, 2.4, -2.8);
const CHAMA171 = new THREE.Mesh(CHAMA_G, new THREE.MeshBasicMaterial({ color: '#ff8c1a', fog: false }));
{ const mad = toon('#7a5434'); add(CASA171, new THREE.Mesh(box(0.8, 0.05, 0.5), mad), MESA171.x, MESA171_H - 0.025, MESA171.z, 0.015);
  for (const [dx, dz] of [[-0.35, -0.2], [0.35, -0.2], [-0.35, 0.2], [0.35, 0.2]]) add(CASA171, new THREE.Mesh(box(0.05, MESA171_H - 0.05, 0.05), mad), MESA171.x + dx, (MESA171_H - 0.05) / 2, MESA171.z + dz, 0.01);
  // a LAMPARINA fica numa PRATELEIRA da parede do fundo, ACIMA das cabeças (2,4 m): nos planos da família ela aparece entre eles e o teto, nunca atrás de um rosto
  add(CASA171, new THREE.Mesh(box(0.7, 0.05, 0.22), mad), LAMP171.x, LAMP171.y - 0.025, LAMP171.z, 0.012);
  for (const s of [-1, 1]) add(CASA171, new THREE.Mesh(box(0.04, 0.16, 0.18), mad), LAMP171.x + s * 0.28, LAMP171.y - 0.13, LAMP171.z - 0.01, 0.006);
  const L = new THREE.Group(); CASA171.add(L); L.position.set(LAMP171.x, LAMP171.y, LAMP171.z + 0.02); L.scale.setScalar(1.5);
  const barro = toon('#b8743a'); add(L, new THREE.Mesh(elipG(0.11, 0.045, 0.075), barro), 0, 0.045, 0, 0.01); add(L, new THREE.Mesh(cil(0.022, 0.03, 0.06, 10), barro), 0.09, 0.07, 0, 0.008);
  add(L, new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.01, 6, 14), barro), -0.12, 0.07, 0, 0.004); CHAMA171.position.set(0.09, 0.14, 0); L.add(CHAMA171); contorno(CHAMA171, 0.004);
  // o PÃO e a tigela ao lado (a casa vivida: quem come à mesa no 07)
  const pao = new THREE.Group(); CASA171.add(pao); pao.position.set(MESA171.x - 0.2, MESA171_H + 0.04, MESA171.z + 0.08);
  add(pao, new THREE.Mesh(elipG(0.13, 0.05, 0.09, 16, 10), toon('#c8843a')), 0, 0, 0, 0.01); for (const s of [-1, 1]) add(pao, new THREE.Mesh(box(0.02, 0.01, 0.1), toon('#f0d090')), s * 0.05, 0.045, 0, 0); }
function lamparina171(o = 1) { const F = CHAMA171.getWorldPosition(V3(0, 0, 0)); glow(F.x, F.y + 0.02, F.z - 0.04, 0.5, 0.75 * o); }
CASA171.visible = false;
// [171 r1] a casa À NOITE: o mesmo céu/névoa do quarto de Paulo, mas a sala bem mais escura (brilho ~105: a lamparina é a luz principal);
//   a luz dos cartões (luz) fica a mesma do quarto: o rosto não muda de cor no corte (regras 15/37)
Object.assign(AMB, { casa171: { ...AMB.quarto164, hi: 1.35, ki: 0.8, hs: '#e8b888' } });
// ——— a BANCA COM TOLDO na rua (x = RX + 5, de dia), só nos planos 09–10 (fora deles some inteira: regras 138/181) ———
//     o balcão com pano listrado, três VASOS de barro em cima, quatro varas e o TOLDO de pano (azul e creme). Na "destruição repentina" as varas da FRENTE escorregam,
//     o toldo DESABA sobre o balcão (gira em volta da borda de trás) e os vasos TOMBAM; ninguém está debaixo dele (K10); poeira clara sobe do balcão
const BAX = RX + 5.0, BAZ = -1.6, B_H = 0.92;
const BANCA_F = 0.62;   // [171 r2b] a banca 38% mais ESTREITA (tampo 1,13 m, toldo 1,24 m): com 1,82/2,0 m ela e o dono não cabiam juntos no 10 (a ponta esquerda saía pela borda, x −1,33; K15)
const BANCA171 = new THREE.Group(); scene.add(BANCA171); BANCA171.visible = false;
const TOLDO = new THREE.Group(), TOLDO_PIV = V3(BAX, 2.3, BAZ - 0.45), TOLDO_DA = 0.85, TOLDO_DB = 0.6, TOLDO_D = TOLDO_DA + TOLDO_DB, TOLDO_W = 2.0 * BANCA_F;
const ABA = new THREE.Group();   // a ABA da frente do toldo (articulada na borda do pano de cima): no desabamento ela cai e fica PENDURADA na frente do balcão
const VARAS_F = [-1, 1].map(() => new THREE.Group()), VASOS171 = [];
const TOLDO_A0 = Math.atan2(0.32, TOLDO_D);   // de pé: a frente 0,32 m mais baixa que a borda de trás
{ const mad = toon('#8a5a34'), pano = textura('#e8d8b0', g => { g.fillStyle = '#c8843a'; for (let i = 0; i < 8; i++) g.fillRect(i * 64, 0, 30, 512); }, 2);
  add(BANCA171, new THREE.Mesh(box(1.7 * BANCA_F, B_H - 0.06, 0.64), toon('#ffffff', { map: pano })), BAX, (B_H - 0.06) / 2, BAZ, 0.02);
  add(BANCA171, new THREE.Mesh(box(1.82 * BANCA_F, 0.06, 0.74), mad), BAX, B_H - 0.03, BAZ, 0.015);
  for (const s of [-1, 1]) add(BANCA171, new THREE.Mesh(cil(0.035, 0.04, 2.3, 8), mad), BAX + s * 0.95 * BANCA_F, 1.15, BAZ - 0.45, 0.01);   // as varas de TRÁS
  const zF = BAZ - 0.45 + TOLDO_D * Math.cos(TOLDO_A0) - 0.04, yF = 2.3 - TOLDO_D * Math.sin(TOLDO_A0);   // as varas da FRENTE seguram a borda da frente
  VARAS_F.forEach((G, i) => { const s = i ? 1 : -1; BANCA171.add(G); G.position.set(BAX + s * 0.95 * BANCA_F, 0, zF); add(G, new THREE.Mesh(cil(0.035, 0.04, yF, 8), mad), 0, yF / 2, 0, 0.01); });
  const lona = textura('#f2ead2', g => { g.fillStyle = '#3d7fb8'; for (let i = 0; i < 8; i++) g.fillRect(i * 64, 0, 32, 512); }, 1);
  BANCA171.add(TOLDO); TOLDO.position.copy(TOLDO_PIV);
  add(TOLDO, new THREE.Mesh(box(TOLDO_W, 0.03, TOLDO_DA), toon('#ffffff', { map: lona })), 0, 0, TOLDO_DA / 2, 0.012);
  TOLDO.add(ABA); ABA.position.set(0, 0, TOLDO_DA);
  add(ABA, new THREE.Mesh(box(TOLDO_W, 0.03, TOLDO_DB), toon('#ffffff', { map: lona })), 0, 0, TOLDO_DB / 2, 0.012);
  for (let i = 0; i < 9; i++) { const f = add(ABA, new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.14, 4), toon(i % 2 ? '#3d7fb8' : '#f2ead2')), -TOLDO_W / 2 + 0.11 + i * (TOLDO_W - 0.22) / 8, -0.07, TOLDO_DB, 0.006); f.rotation.x = Math.PI; }   // a franja da frente
  const perf = [[0.0, 0], [0.09, 0.0], [0.13, 0.07], [0.14, 0.16], [0.10, 0.27], [0.07, 0.31], [0.085, 0.34], [0.07, 0.34], [0.06, 0.31]].map(([x, y]) => new THREE.Vector2(x, y));
  [[-0.5 * BANCA_F, 0.05, '#c0703a', 1.0], [0.05 * BANCA_F, -0.08, '#b8885a', 1.15], [0.55 * BANCA_F, 0.06, '#a8643a', 0.9]].forEach(([dx, dz, c, s]) => { const G = new THREE.Group(); BANCA171.add(G); G.position.set(BAX + dx, B_H, BAZ + dz); G.scale.setScalar(s);
    add(G, new THREE.Mesh(new THREE.LatheGeometry(perf, 20), toon(c, { side: THREE.DoubleSide })), 0, 0, 0, 0.01);
    add(G, new THREE.Mesh(cil(0.142, 0.142, 0.035, 20), toon('#f2e2b8')), 0, 0.12, 0, 0.004); VASOS171.push({ G, dx, dz }); }); }
const TOLDO_Y1 = 1.14;   // caído: o pano de cima DEITADO sobre os vasos tombados (y 1,14) e a aba PENDURADA na frente do balcão (a ponta a ~0,5 m do chão)
let _toldo = null;   // AUDIT K10: { k, mexe }
// k 0..1: as amarras soltam e o PANO do toldo DESPENCA pelas varas até deitar no balcão (desce ~1,2 m) e a ABA da frente cai e fica pendurada (a ponta desce ~1,45 m);
//   os vasos tombam antes, com atraso entre eles. As varas NÃO caem (nada vem na direção das pessoas)
function toldo(t, k) { k = clamp(k); BANCA171.visible = true; const q = k * k * (3 - 2 * k), qa = sm(clamp((k - 0.35) / 0.65));
  TOLDO.position.set(TOLDO_PIV.x, lerp(TOLDO_PIV.y, TOLDO_Y1, q), TOLDO_PIV.z); TOLDO.rotation.set(lerp(TOLDO_A0, 0, q), 0, 0); ABA.rotation.set(lerp(0, 1.45, qa), 0, 0);
  VASOS171.forEach(({ G, dx, dz }, i) => { const r = sm(clamp((k - 0.05 - 0.1 * i) / 0.35)); G.rotation.set(0, i * 0.6, (i % 2 ? -1 : 1) * 1.45 * r); G.position.set(BAX + dx + (i % 2 ? 1 : -1) * 0.1 * r, B_H + 0.13 * r, BAZ + dz); });
  BANCA171.updateMatrixWorld(true); _toldo = { k, mexe: k > 0.001 && k < 0.999 }; }
// a ponta da FRENTE do toldo (a franja) no mundo (regra 29) e a de pé (o 1º quadro)
const frenteToldo = () => ABA.localToWorld(V3(0, 0, TOLDO_DB));
const TOLDO_F0 = V3(TOLDO_PIV.x, TOLDO_PIV.y - TOLDO_D * Math.sin(TOLDO_A0), TOLDO_PIV.z + TOLDO_D * Math.cos(TOLDO_A0));
// ——— os lugares das pessoas [171] ———
const P01 = PQ;                                                       // Paulo no quarto (113/164)
const ANDA02 = { k: 'd5', x0: RX - 0.7, x1: RX + 0.7, z: 0.5 };   // 1,4 m em 1,36 s = 1,03 m/s (passo de quem anda)   // 02: quem passa pela rua (da ESQUERDA para a DIREITA, câmera parada)
const HOMEM04 = [RX + 0.1, 0.2];                                      // 04: o homem que olha o céu e dá de ombros
const SAB06 = { d1: [RX - 0.8, 0.15], cana: [RX + 0.0, -0.05], isaias: [RX + 0.82, 0.15] };   // 06: "vocês já sabem" (acenam)
const CASA07 = [CAX + 0.3, -1.4];                                    // 07: o dono da casa junto da mesinha (a cortina às costas, à esquerda dele)
const PAZ09 = { merc: [BAX + 1.92, 0.0], d2: [BAX + 2.74, -0.2], d4: [BAX + 3.56, 0.0] };   // [171 r2b] o grupo 0,28 m para a esquerda, junto com a borda da banca estreita (a câmera do 09 anda junto)   // o dono da banca ao lado dela; no 10 só ele (e a banca) ficam no quadro   // 09–10: o povo junto da banca (≥ 0,6 m do toldo: K10)
const GRAV11 = [RX - 0.3, 0.1];                                       // 11: a grávida na rua
const FAM13 = { am1: [CAX + 0.55, -0.6], filha: [CAX + 1.37, 0.75], cana: [CAX + 2.13, -0.6] };   // [171 r2] 0,95 m à direita do arranjo de r1 (e a câmera junto): a cabeça de am1 na frente da parede LISA, fora do batente e da verga da porta (K14: verga/prateleira ≥ 3% da altura, batente/canto ≥ 2% da largura)   // a menina no MEIO e à frente (o arranjo aprovado da família de 164)   // 13 e 19: a família acordada, na luz da lamparina
const LUZ14 = { cana: [RX - 0.82, 0.2], d5: [RX + 0.0, 0.0], am2: [RX + 0.82, 0.2] };            // 14: os da luz (o GLO de 164)
const FILHA15 = [RX + 0.1, 0.0];                                      // 15: a menina do dia (o FILHA_P de 164)
const CATRE17 = V3(CAX + 1.0, 0, 0.2);                                // 17: o catre de quem dorme (o desenho de 110 no lugar desta casa)
const VIGIA17 = [CAX + 0.8, -0.9];                                    // 17–18: quem VIGIA, de pé, perto da porta   // [171 r2] 0,7 m à direita: no 17 (câmera alta) o batente passava por trás da cabeça e saía do topo dela (regra 109, K14)
Object.assign(SEED, { d5: 71, d2: 79, d4: 53, merc: 73, am1: 19 });
let _vigia = null, _gravida = null, _catre171 = null, _cortinaZona = 0.6, _toldoZona = 0.6;
