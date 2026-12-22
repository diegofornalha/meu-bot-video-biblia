// ═════════ [180] o JORDÃO (x = 4400, longe dos outros lugares: nenhum chão invade outro) ═════════
//   A margem de areia clara (a mesma areia com grão do deserto de 151) na frente (z > 0,5), o RIO largo e calmo (água azul com textura que CORRE: R1/R2 da base) de
//   z 0,5 a z −8,5, a outra margem com juncos e palmeiras, e as colinas do deserto da Judeia ao fundo, dos DOIS lados (o plano 20 olha para a margem de cá).
//   Quem está NA ÁGUA tem o cartão mais baixo (os pés a JY m): a superfície da água esconde as pernas (a câmera fica sempre acima da água).
//   Peças próprias (só formas simples já usadas: cilindro, esfera, caixa; a pomba é o desenho 2D de 003/020 SEM o brilho pintado):
//   a ÁRVORE de frutos na margem (os figos roxos num galho baixo: \"fruto\"), o MACHADO encostado na RAIZ (o cabo de pé, a lâmina no chão: sem golpe),
//   a PENEIRA de João (aro de vime, o trigo dourado dentro), os grãos e a PALHA que voa, as GOTAS e os ANÉIS na água, as NUVENS que se abrem e a POMBA.
const JX = 4400, JY = -0.75, RIO_Z = [-8.5, 0.5];
{ // o chão das DUAS margens (nenhum chão debaixo do rio: a água não briga com ele — sem z-fighting e sem polygonOffset, que fazia a água esconder a base da luz)
  add(scene, new THREE.Mesh(box(300, 0.06, 150), toon('#ffffff', { map: terraTx('#e2c48e', 22) })), JX, 0, RIO_Z[1] + 75, 0);
  add(scene, new THREE.Mesh(box(300, 0.06, 150), toon('#ffffff', { map: terraTx('#e2c48e', 22) })), JX, 0, RIO_Z[0] - 75, 0);
  // a beira molhada da margem de cá (faixa um pouco mais escura, sem contorno)
  add(scene, new THREE.Mesh(box(300, 0.012, 0.45), toon('#c9a874')), JX, 0.036, RIO_Z[1] + 0.2, 0);
  // as colinas do deserto ao fundo (as duas direções) — uma cor, sem contorno (as de 151)
  const duna = toon('#d9b57c');
  for (let i = 0; i < 9; i++) add(scene, new THREE.Mesh(elipG(22 + rnd(i * 3.1) * 16, 3.5 + rnd(i * 5.3) * 3.5, 14), duna), JX + (i - 4) * 30 + (rnd(i * 7.7) - 0.5) * 10, 0, -70 - rnd(i * 2.9) * 30, 0);
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(elipG(30 + rnd(i * 4.4) * 20, 5 + rnd(i * 6.6) * 4, 16), toon('#cfa870')), JX + (i - 2.5) * 48, 0, -130 - rnd(i * 1.7) * 20, 0);
  for (let i = 0; i < 9; i++) add(scene, new THREE.Mesh(elipG(22 + rnd(i * 3.7) * 16, 3.5 + rnd(i * 5.9) * 3.5, 14), duna), JX + (i - 4) * 30 + (rnd(i * 8.3) - 0.5) * 10, 0, 70 + rnd(i * 3.3) * 30, 0);
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(elipG(30 + rnd(i * 4.9) * 20, 5 + rnd(i * 6.1) * 4, 16), toon('#cfa870')), JX + (i - 2.5) * 48, 0, 130 + rnd(i * 1.9) * 20, 0);
}
// o RIO: a superfície com a textura de 093 (aprovada) que corre rio abaixo
const aguaJ180 = textura('#3a8ad0', g => { for (let i = 0; i < 140; i++) { g.strokeStyle = `rgba(${rnd(i) > .5 ? '220,240,255' : '30,80,150'},${.25 + rnd(i * 3) * .25})`; g.lineWidth = 4 + rnd(i * 7) * 4; const x = rnd(i * 5) * 512, y = rnd(i * 11) * 512; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 20, y - 8, x + 44, y); g.stroke(); } }, 1);
aguaJ180.repeat.set(60, 2);
const RIO180 = new THREE.Mesh(new THREE.PlaneGeometry(300, RIO_Z[1] - RIO_Z[0]), toon('#ffffff', { map: aguaJ180 }));
RIO180.rotation.x = -Math.PI / 2; RIO180.position.set(JX, 0.045, (RIO_Z[0] + RIO_Z[1]) / 2); RIO180.userData.base = '#3a8ad0'; scene.add(RIO180);
const AGUA_Y = 0.045;
// os JUNCOS (tufos de folhas finas verdes, baixos, ≤ 0,9 m) nas duas beiras, longe da linha das cabeças; registrados no CENARIO (o plano tira o que a borda cortaria)
function junco180(x, z, s = 1) { const G = grupoCen('arbusto'); for (let k = 0; k < 7; k++) { const a = (k - 3) * 0.16, h = (0.55 + 0.35 * rnd(k * 3.1 + x)) * s; const m = add(G, new THREE.Mesh(new THREE.ConeGeometry(0.025 * s, h, 4), toon(['#5f8f3e', '#6f9f48', '#4f7f36'][k % 3])), x + Math.sin(a) * h * 0.3 + (k - 3) * 0.05 * s, h / 2, z + (rnd(k * 1.7) - 0.5) * 0.2, 0.012); m.rotation.z = -a; } return G; }
for (let i = 0; i < 8; i++) { const dx = (i < 4 ? -9 - i * 2.3 : 7.5 + (i - 4) * 2.3) + (rnd(i * 3.3) - 0.5) * 0.6; junco180(JX + dx, RIO_Z[0] - 0.55 - rnd(i * 5.1) * 0.4, 0.9 + rnd(i * 2.2) * 0.3); }   // (só longe dos dois lados: um tufo atrás de uma cabeça lê cabelo, regra 174)
for (const [dx, dz] of [[-9.5, 0.95], [-12.5, 1.0], [8.4, 0.9], [10.6, 1.1], [13.0, 0.95]]) junco180(JX + dx, dz, 1.0);
// as PALMEIRAS da outra margem (de 151/base, aprovadas) e algumas da margem de cá, longe
for (const [dx, dz, h] of [[-14, -13, 5.2], [-8.5, -16, 4.6], [9, -14.5, 5.0], [14, -17, 5.6], [19, -13.5, 4.8], [-21, -17, 5.0], [27, -16, 5.0]]) palmeira(JX + dx, dz, h);   // (nenhuma atrás de onde João e Jesus ficam: regra 174)
for (const [dx, dz, h] of [[-13, 14, 5.0], [-4.5, 17, 4.6], [6.5, 15.5, 5.2], [15, 18, 4.8]]) palmeira(JX + dx, dz, h);
for (const [dx, dz, r, i] of [[-5.2, 3.6, 0.35, 1], [6.8, 4.4, 0.4, 2], [-10.5, 6.5, 0.5, 3], [12.5, 7.0, 0.55, 0], [-3.5, -12, 0.5, 2], [8.5, -11, 0.45, 1]]) rocha(JX + dx, dz, r, i, 0.6);
// ——— a FIGUEIRA PEQUENA na margem de cá (à direita de João, junto da água): o tronco e a copa das árvores aprovadas (cilindro + esferas achatadas), BAIXA (2,1 m: cabe
//     INTEIRA nos planos dela, regra 68), um GALHO BAIXO voltado para o rio com os FIGOS roxos ("fruto", 08); as RAÍZES saem do pé do tronco e o MACHADO fica encostado
//     nelas (10: o cabo de pé no tronco, a lâmina no chão — nada de golpe)
const ARV180_P = [JX + 1.85, 1.1];
const ARV180 = grupoCen('figueira', [[V3(ARV180_P[0], 0, ARV180_P[1]), V3(ARV180_P[0] + 0.03, 1.05, ARV180_P[1]), 0.13]]);
const FIGOS180 = new THREE.Group(); ARV180.add(FIGOS180);
{ const [x, z] = ARV180_P, casca = toon('#8a6a48'), casca2 = toon('#7a5a3a'), folha = [toon('#5f8f3e'), toon('#6f9f48'), toon('#4f7f36')];
  add(ARV180, new THREE.Mesh(cil(0.09, 0.14, 1.1, 12), casca), x, 0.55, z, 0.02).rotation.z = -0.03;
  // as raízes: três cilindros deitados saindo do pé (o machado encosta na da frente-esquerda)
  for (const [a, L] of [[2.5, 0.42], [0.5, 0.38], [4.4, 0.36]]) { const r = add(ARV180, new THREE.Mesh(cil(0.025, 0.06, L, 8), casca2), x + Math.cos(a) * L * 0.45, 0.045, z - Math.sin(a) * L * 0.45, 0.012); r.rotation.order = 'YZX'; r.rotation.set(0, a, Math.PI / 2 - 0.2); }
  // a copa (esferas achatadas, de 1,05 a 2,1 m)
  for (const [dx, y, dz, r, c] of [[0, 1.45, 0, 0.46, 0], [-0.36, 1.33, -0.12, 0.36, 1], [0.36, 1.36, -0.1, 0.38, 2], [0.06, 1.78, -0.15, 0.36, 1], [-0.18, 1.66, 0.18, 0.32, 2]])
    add(ARV180, new THREE.Mesh(esfera(r, 16, 12), folha[c]), x + dx, y, z + dz, 0.028).scale.set(1.15, 0.78, 1);
  // o galho baixo para a ESQUERDA, com folhas; os FIGOS pendurados do lado do rio: roxos com o pé verde, um cacho de ~0,5 m
  const g = add(ARV180, new THREE.Mesh(cil(0.03, 0.05, 0.75, 8), casca2), x - 0.33, 1.0, z + 0.14, 0.014); g.rotation.z = 1.2;
  for (const [dx, y, dz, r] of [[-0.62, 1.1, 0.16, 0.22], [-0.42, 1.15, 0.1, 0.19]]) add(ARV180, new THREE.Mesh(esfera(r, 14, 10), folha[0]), x + dx, y, z + dz, 0.022).scale.set(1.2, 0.7, 1);
  const figoM = toon('#6a2a5a'), peM = toon('#5f8f3e');
  //   [180] o cacho de FIGOS do lado do RIO (z − 0,32), grandes (raio 0,075), em três fileiras de 0,85 a 0,35 m: ≥ 10% da altura do quadro no 08 (regra 8)
  for (const [dx, y] of [[-0.72, 0.86], [-0.56, 0.84], [-0.4, 0.88], [-0.8, 0.7], [-0.64, 0.68], [-0.48, 0.7], [-0.32, 0.72], [-0.7, 0.53], [-0.54, 0.51], [-0.4, 0.55]]) {
    add(FIGOS180, new THREE.Mesh(elipG(0.068, 0.082, 0.068, 12, 10), figoM), x + dx, y, z - 0.32, 0.011);
    add(FIGOS180, new THREE.Mesh(cil(0.008, 0.012, 0.06, 6), peM), x + dx, y + 0.1, z - 0.32, 0); }
  // o raminho que segura o cacho (do galho até o fundo do cacho)
  add(FIGOS180, new THREE.Mesh(cil(0.012, 0.016, 0.5, 6), casca2), x - 0.56, 0.86, z - 0.3, 0.01); }
CASAS_A.push([ARV180_P[0], ARV180_P[1], 0.28, 1.1, 0.28]);   // o tronco entra na AUDIT da aresta sobre a cabeça (regras 109/120)
// ——— o MACHADO (09): cabo de madeira de 0,9 m ENCOSTADO no tronco, a lâmina de ferro (cinza-azulado claro: nunca \"madeira\" sob a luz quente, regra 61) no chão, junto da raiz ———
const MACHADO180 = new THREE.Group(); ARV180.add(MACHADO180);   // (dentro do grupo da árvore: existe em TODO plano do Jordão em que a árvore aparece, e sai junto com ela: regra 181)
{ const cabo = add(MACHADO180, new THREE.Mesh(cil(0.024, 0.029, 0.9, 10), toon('#9a7048')), 0, 0.45, 0, 0.012);
  const lam = add(MACHADO180, new THREE.Mesh(box(0.2, 0.15, 0.03), toon('#b4c0cc')), 0.09, 0.06, 0, 0.014);
  add(MACHADO180, new THREE.Mesh(box(0.07, 0.17, 0.035), toon('#8c98a4')), 0.0, 0.06, 0, 0.012);
  MACHADO180.userData.cabo = cabo; MACHADO180.userData.lamina = lam; }
// encostado: o pé do cabo na raiz da frente-esquerda, a ponta de cima no tronco (inclinado ~22°)
MACHADO180.position.set(ARV180_P[0] - 0.34, 0.02, ARV180_P[1] - 0.2); MACHADO180.rotation.set(-0.1, -0.3, -0.42);   // do lado do RIO (os planos 08/09 olham de dentro do rio)
ARV180.updateMatrixWorld(true); MACHADO180.userData.topo0 = MACHADO180.userData.cabo.localToWorld(V3(0, 0.45, 0));   // onde o topo do cabo foi posto (a AUDIT MA confere que ele nunca sai daí)
// ——— a PENEIRA (12): aro de vime e fundo trançado com o TRIGO dourado dentro (0,46 m de raio-base 0,23: a escala leva o aro até as mãos) ———
const PENEIRA180 = new THREE.Group(); scene.add(PENEIRA180); const PENEIRA_R180 = 0.23;   // o raio do aro (a AUDIT PE mede as mãos nele)
{ const vime = textura('#b8925a', g => { for (let i = 0; i < 40; i++) { g.strokeStyle = 'rgba(110,80,40,.5)'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, i * 13); g.lineTo(512, i * 13 + 6); g.stroke(); } }, 2);
  add(PENEIRA180, new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.034, 8, 28), toon('#a87e48')), 0, 0, 0, 0.012);
  add(PENEIRA180, new THREE.Mesh(new THREE.CircleGeometry(0.226, 28), toon('#ffffff', { map: vime, side: THREE.DoubleSide })), 0, 0, -0.014, 0);
  const grao = textura('#e0b040', g => { for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,220,120' : '170,120,40'},.6)`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 7, 4, rnd(i) * 3, 0, 7); g.fill(); } }, 1);
  add(PENEIRA180, new THREE.Mesh(new THREE.CircleGeometry(0.187, 24), toon('#ffffff', { map: grao })), 0, 0, 0.017, 0); }
PENEIRA180.visible = false;
// os GRÃOS que caem (pontinhos dourados) e a PALHA que voa (lascas claras): pools fixos, posição função pura de t (regra 198)
const GRAOS180 = Array.from({ length: 18 }, () => { const m = new THREE.Mesh(esfera(0.014, 6, 4), toon('#d8a838')); m.visible = false; scene.add(m); return m; });
const PALHA180 = Array.from({ length: 12 }, () => { const m = new THREE.Mesh(box(0.09, 0.022, 0.004), toon('#f2e6b8')); m.visible = false; scene.add(m); contorno(m, 0.006); return m; });
// as GOTAS d'água (azul-claro com contorno: \"água\" e não pérola) e os ANÉIS na água (de 020/041: anéis claros que se abrem na superfície)
const GOTAS180 = Array.from({ length: 22 }, () => { const m = new THREE.Mesh(esfera(0.022, 8, 6), toon('#9ad8ff')); m.visible = false; scene.add(m); contorno(m, 0.006); return m; });
const ANEIS180 = Array.from({ length: 4 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.5, 40), new THREE.MeshBasicMaterial({ color: '#e8f8ff', transparent: true, opacity: 0, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.visible = false; scene.add(m); return m; });
// as NUVENS do céu que se abre (17–21): duas metades de nuvens claras (o nuvMat da base), no alto do quadro; em \"abre\" elas se afastam para os lados
const NUV180 = [0, 1].map(lado => { const G = new THREE.Group(); scene.add(G); for (const [dx, dy, s] of [[0, 0, 1], [0.9, -0.15, 0.8], [1.8, 0.05, 0.9], [2.6, -0.1, 0.7], [0.5, 0.45, 0.75], [1.4, 0.5, 0.7]]) add(G, new THREE.Mesh(esfera(1.1 * s, 14, 10), nuvMat), (lado ? 1 : -1) * dx * 1.3, dy * 1.3, 0, 0).scale.set(1.3, 0.7, 0.8); G.visible = false; return G; });
// a POMBA: o desenho 2D de 003/020 (corpo, cabeça, bico, olho e asas brancas com o contorno dos cartões), SEM o brilho pintado em volta (a luz é a coluna, atrás)
const POMBA_CV180 = canvas(480, 360), POMBA_TX180 = tex(POMBA_CV180);
const POMBA180 = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.6), new THREE.MeshBasicMaterial({ map: POMBA_TX180, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide, fog: false })); POMBA180.renderOrder = 5; POMBA180.visible = false; scene.add(POMBA180);
function desenhaPomba180(bate, lado = 1) { const g = POMBA_CV180.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 480, 360); g.lineJoin = 'round'; g.lineCap = 'round';
  if (lado < 0) { g.translate(480, 0); g.scale(-1, 1); }
  const asa = s => { g.beginPath(); g.moveTo(240, 190); const y = 190 - 150 * bate * s; g.quadraticCurveTo(240 - 20, y, 240 - 150, 190 - 120 * bate + 40 * (1 - bate)); g.quadraticCurveTo(160, 220, 240, 210); g.closePath(); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); };
  g.beginPath(); g.moveTo(150, 205); g.lineTo(80, 180); g.lineTo(85, 240); g.closePath(); g.fillStyle = '#f2f2f2'; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  asa(1);
  g.beginPath(); g.ellipse(230, 210, 100, 52, -0.1, 0, Math.PI * 2); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 11; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(330, 170, 42, 0, Math.PI * 2); g.fillStyle = '#ffffff'; g.fill(); g.stroke();
  g.beginPath(); g.moveTo(366, 166); g.lineTo(402, 178); g.lineTo(366, 190); g.closePath(); g.fillStyle = '#f29a3a'; g.fill(); g.lineWidth = 8; g.stroke();
  g.beginPath(); g.arc(342, 162, 8, 0, Math.PI * 2); g.fillStyle = INK; g.fill();
  g.globalAlpha = 0.9; asa(0.6); g.globalAlpha = 1; g.setTransform(1, 0, 0, 1, 0, 0);
  POMBA_TX180.needsUpdate = true; }
