// ═════════ [160 r3 · regras 8/27/29/107/127/177] os INSERTS 2D DESENHADOS das MÃOS do homem (no traço e na paleta dos cartões; nada de zoom do cartão: regra 177) ═════════
//   02b "mão ressequida": as DUAS mãos dele à frente do peito, lado a lado — a SECA (a da esquerda da tela, a que ele estende a Jesus no 18) encolhida, os dedos curvos
//       dobrados sobre a palma, mais fina e de cor apagada (cinza-pálida: nunca mais escura); a SÃ aberta ao lado
//   18b "a mão tá restaurada, saudável como a outra": a mesma mão seca no MESMO enquadramento; a LUZ de Deus desce de fora do quadro (por cima) e TOCA a mão (a ponta da
//       coluna na palma, sem cauda abaixo dela; faíscas sem contorno da cor da coluna chegam antes); NA palavra a mão se ABRE (os dedos se esticam, ela cresce até o tamanho
//       da outra e a cor volta); a luz se recolhe para cima; em "saudável como a outra" a outra mão sobe e as DUAS ficam lado a lado, em espelho, IGUAIS
//   O registro da AUDIT (_ins160) é tirado do PRÓPRIO desenho (regra 188): a caixa de cada mão (palma, dedos e polegar) em pixels, a abertura, a cor seca, a ponta da luz
const INS = (() => { const cv = canvas(1080, 1920), g = cv.getContext('2d'), t = tex(cv);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: t, depthTest: false, depthWrite: false, fog: false, toneMapped: false }));
  m.renderOrder = 999; m.visible = false; scene.add(m); return { m, g, t }; })();
function insertPoe() { const d = 0.5, hh = 2 * d * Math.tan(cam.fov * Math.PI / 360); INS.m.visible = true;
  INS.m.position.copy(cam.position).add(V3(0, 0, -d).applyQuaternion(cam.quaternion)); INS.m.quaternion.copy(cam.quaternion); INS.m.scale.set(hh * W / H * 1.01, hh * 1.01, 1); INS.m.updateMatrixWorld(); }
let _ins160 = null;
const INS_SCR = canvas(1080, 1920).getContext('2d');   // [r3] rascunho: mede a caixa DESENHADA de uma mão antes de desenhar (os casos no LIMITE EXATO, regra 140)
const INS_MAO = 0.15, INS_BORDA = 0.05, INS_SECA_MAX = 0.85, DU_SIM_PX = 30, DU_ALT_PX = 20, DU_TAM = 0.03;   // a mão ≥ 15% da altura; ≥ 5% das bordas; a seca ≤ 85% da altura da sã; o espelho (px), a altura (px) e o tamanho (3%) das duas
const PELE160 = '#b47c56', SECA_COR = '#a29a92', MANGA160 = '#7c8c56', CORPO160 = '#6f7f4a', BARRA160 = '#e0cfa0', FAIXA160 = '#5a4a3a';
const mixC = (a, b, k) => { const A = new THREE.Color(a), B = new THREE.Color(b); return '#' + A.lerp(B, k).getHexString(); };
// UMA mão ABERTA com a palma PARA CIMA, segurada à frente do peito (vista de frente e um pouco de cima: os dedos encurtados apontam para longe, a palma em concha
//   à vista — o "receber" da regra 32, nunca a palma de pé do "oi"/"pare"); o polegar para FORA. P = o punho (px), lado −1 = a mão da esquerda da tela (a direita
//   dele), +1 = a da direita; s = escala; ang = a inclinação (rad, para fora); curl 0 aberta … 1 SECA (os dedos dobrados para dentro da palma, só os nós e as unhas à vista,
//   o polegar deitado por cima); seca 0 … 1 (mais fina e de cor apagada: cinza-pálida, nunca mais escura). Devolve a CAIXA do desenho da mão (palma, dedos e polegar; sem o
//   antebraço) e o centro da palma — medidos no próprio desenho (regra 188)
function maoIns160(g, P, lado, s, ang, curl, seca, cot) {
  const pele = mixC(PELE160, SECA_COR, 0.55 * seca), fino = 1 - 0.16 * seca, cs = Math.cos(ang * lado), sn = Math.sin(ang * lado);
  const pts = [], T = (x, y) => { const X = x * lado * s * fino, Y = y * s; return [P[0] + X * cs - Y * sn, P[1] + X * sn + Y * cs]; }, reg = (x, y, r = 0) => { for (const [dx, dy] of [[-r, 0], [r, 0], [0, -r], [0, r]]) pts.push(T(x + dx, y + dy)); };
  // o antebraço: a pele do punho e a MANGA (verde-oliva, a barra clara) vindo do cotovelo, embaixo
  if (cot) { const w0 = T(0, 30), cuff = [lerp(w0[0], cot[0], 0.30), lerp(w0[1], cot[1], 0.30)];
    g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 120 * s * fino + 18; g.beginPath(); g.moveTo(...w0); g.lineTo(...cuff); g.stroke(); g.strokeStyle = pele; g.lineWidth = 120 * s * fino; g.stroke();
    g.strokeStyle = INK; g.lineWidth = 180 * s + 18; g.beginPath(); g.moveTo(...cuff); g.lineTo(...cot); g.stroke(); g.strokeStyle = MANGA160; g.lineWidth = 180 * s; g.stroke();
    const a = Math.atan2(cot[1] - cuff[1], cot[0] - cuff[0]); g.save(); g.translate(...cuff); g.rotate(a); g.beginPath(); g.roundRect(-10, -96 * s, 42 * s, 192 * s, 14); g.fillStyle = BARRA160; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.restore(); g.lineCap = 'butt'; }
  g.save(); g.translate(...P); g.rotate(ang * lado); g.scale(lado * s * fino, s);
  const tinta = (w = 9) => { g.lineWidth = w / s; g.strokeStyle = INK; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); };
  const escuro = mixC(pele, '#6a3c24', 0.30), linha = mixC(pele, '#4a2a18', 0.5);
  // os DEDOS abertos (atrás da palma: a base deles fica coberta pela borda de cima da palma); com curl eles somem para dentro da concha
  const DED = [[-84, 112, -0.16], [-30, 132, -0.05], [26, 128, 0.05], [80, 110, 0.15]], LW = 54;   // (do mindinho, de fora... ao indicador, junto do polegar? não: o polegar fica para FORA (x < 0 no desenho), então o indicador é o de x = −84)
  if (curl < 0.999) for (const [x0, L0, a0] of DED) { const L = L0 * (1 - curl), a = a0 * (1 - 0.5 * curl), top = [x0 + Math.sin(a) * L, -150 - Math.cos(a) * L];
    g.beginPath(); g.moveTo(x0, -130); g.lineTo(...top); g.lineCap = 'round'; g.lineWidth = (LW + 18) / 1; g.strokeStyle = INK; g.stroke(); g.lineWidth = LW; g.strokeStyle = pele; g.stroke();
    g.beginPath(); g.ellipse(top[0], top[1] + 8, LW / 2 - 8, 12, a, 0, Math.PI); g.fillStyle = escuro; g.fill();   // a polpa da ponta (o dedo curva para cima, para a câmera)
    reg(top[0], top[1], LW / 2 + 9); }
  // a PALMA em concha (mais larga em cima), o miolo mais escuro e as linhas
  const palma = () => { g.beginPath(); g.moveTo(-62, 24); g.quadraticCurveTo(-118, -40, -122, -120); g.quadraticCurveTo(-122, -176, -70, -178); g.lineTo(80, -178); g.quadraticCurveTo(126, -176, 124, -120);
    g.quadraticCurveTo(120, -40, 66, 24); g.closePath(); };
  palma(); g.fillStyle = pele; g.fill(); tinta(10);
  g.save(); palma(); g.clip(); g.fillStyle = escuro; g.beginPath(); g.ellipse(4, -96, 82, 64, 0, 0, 7); g.fill();
  g.strokeStyle = linha; g.lineWidth = 6 / s; g.lineCap = 'round'; for (const [a, b, c, d] of [[-100, -130, 40, -150], [-96, -96, 30, -84], [60, -30, 20, -150]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2 + 10, (b + d) / 2 + 14, c, d); g.stroke(); }
  if (seca > 0.05) { g.globalAlpha = Math.min(1, seca); for (const y of [-20, 4]) { g.beginPath(); g.moveTo(-46, y); g.quadraticCurveTo(0, y + 9, 46, y); g.stroke(); } g.globalAlpha = 1; }   // as rugas do punho seco
  g.restore();
  reg(-122, -120); reg(124, -120); reg(-62, 24); reg(66, 24); reg(0, -178);
  // os dedos SECOS: dobrados para dentro, por cima da borda da palma — só os nós (a parte de cima, curva) e as pontas com as unhas, apontando para baixo, para dentro da concha
  if (curl > 0.001) for (const [x0, L0] of DED) { const up = 30 + 26 * curl, dn = 62 * curl, w = LW - 6 - 8 * seca, top = [x0 * 0.92, -178 - up], tip = [x0 * 0.86, -178 - up + dn + 18];
    g.globalAlpha = Math.min(1, curl * 3);
    g.beginPath(); g.moveTo(x0 * 0.95, -150); g.lineTo(...top); g.lineTo(...tip); g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = w + 18; g.strokeStyle = INK; g.stroke(); g.lineWidth = w; g.strokeStyle = pele; g.stroke();
    g.beginPath(); g.moveTo(top[0] - w / 2 + 6, top[1] + 10); g.quadraticCurveTo(top[0], top[1] - 2, top[0] + w / 2 - 6, top[1] + 10); g.lineWidth = 4 / s; g.strokeStyle = linha; g.stroke();   // o nó do dedo dobrado
    g.beginPath(); g.ellipse(tip[0], tip[1] + 6, 15, 11, 0, 0, 7); g.fillStyle = mixC(pele, '#f4e6dc', 0.5); g.fill(); g.lineWidth = 4 / s; g.strokeStyle = INK; g.stroke();   // a unha (a ponta dobrada)
    g.globalAlpha = 1; reg(top[0], top[1], w / 2 + 9); }
  // o POLEGAR (para FORA: x > 0 no desenho é o lado de fora da tela, pelo espelho de lado); seco, deitado por cima da palma, para dentro
  { const b = [104, -40], aA = 0.85, aS = -0.95, a = lerp(aA, aS, curl), L = 118 * (1 - 0.15 * curl), e = [b[0] + Math.sin(a) * L, b[1] - Math.cos(a) * L];
    g.beginPath(); g.moveTo(...b); g.lineTo(...e); g.lineCap = 'round'; g.lineWidth = 60 + 18; g.strokeStyle = INK; g.stroke(); g.lineWidth = 60; g.strokeStyle = pele; g.stroke(); reg(e[0], e[1], 39); }
  g.restore();
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), C = T(0, -96);
  return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys), C, lado, s, curl, seca, ang }; }
// o FUNDO: a parede de pedra clara DESFOCADA dos lados e o PEITO dele (a túnica verde-oliva, a faixa) atrás das mãos
function fundoIns160(g, k) { g.setTransform(1, 0, 0, 1, 0, 0); g.filter = 'blur(12px)';
  const gr = g.createLinearGradient(0, 0, 0, 1920); gr.addColorStop(0, '#e2cda6'); gr.addColorStop(0.7, '#d6bf96'); gr.addColorStop(1, '#cdb48a'); g.fillStyle = gr; g.fillRect(-40, -40, 1160, 2000);
  g.strokeStyle = 'rgba(150,115,70,.35)'; g.lineWidth = 6; for (let y = 60; y < 1920; y += 150) { g.beginPath(); g.moveTo(-20, y); g.lineTo(1100, y); g.stroke(); for (let x = (y / 150 % 2) * 120; x < 1100; x += 240) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 150); g.stroke(); } }
  g.filter = 'none';
  g.save(); g.translate(540, 960); g.scale(k, k); g.translate(-540, -960);
  const tronco = () => { g.beginPath(); g.moveTo(150, -40); g.quadraticCurveTo(110, 900, 140, 1960); g.lineTo(940, 1960); g.quadraticCurveTo(970, 900, 930, -40); g.closePath(); };
  tronco(); const gt = g.createLinearGradient(0, 0, 1080, 0); gt.addColorStop(0, '#62713f'); gt.addColorStop(0.5, CORPO160); gt.addColorStop(1, '#5e6c3c'); g.fillStyle = gt; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.save(); tronco(); g.clip(); g.fillStyle = FAIXA160; g.fillRect(0, 1640, 1080, 110); g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(-10, 1640, 1100, 110);
  g.strokeStyle = 'rgba(40,50,20,.35)'; g.lineWidth = 7; for (const x of [330, 540, 750]) { g.beginPath(); g.moveTo(x, -20); g.quadraticCurveTo(x + 12, 800, x - 6, 1630); g.stroke(); } g.restore();   // as dobras da túnica
  g.beginPath(); g.moveTo(430, -40); g.quadraticCurveTo(470, 120, 540, 170); g.quadraticCurveTo(610, 120, 650, -40); g.closePath(); g.fillStyle = BARRA160; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();   // a gola (o decote com a barra clara)
  g.restore(); }
// a LUZ que desce de FORA do quadro (por cima) e PÁRA na mão: uma faixa vertical de luz quente sem contorno, larga (mais que a mão), que some acima da borda de cima; a
//   ponta (alfa 0,5) fica NA palma e não passa dela (nenhuma cauda); kd 0 → 1 desce, o = força. Devolve a ponta e o topo DESENHADOS (y em px)
const LUZ_INS_W = 300;
// [r4] A SOMA ADITIVA ESTOURAVA: o 'lighter' (coluna 0,62 + brilho 0,34 + faíscas 0,9) sobre a parede creme (lum ~207) passava de 255 → faixa de BRANCO PURO (46,57–46,70). Agora as três peças se compõem em 'source-over' (a mistura da parede com a cor da luz
//   (255,246,222), lum 246): o teto da luz é a lum da PRÓPRIA cor (246 < 250), nunca branco; o núcleo da coluna (patamar plano de 34% a 66% da largura, para a luz ler como luz e não como um fio) a 0,95 dá ~244 (≈ +40 sobre a parede, regra 42), e as faíscas/brilho não somam por cima.
function luzIns160(g, x, yAlvo, kd, o) { if (o <= 0.01) return null; const yP = lerp(-260, yAlvo, kd), FADE = 120;
  g.save();
  const gh = g.createLinearGradient(x - LUZ_INS_W / 2, 0, x + LUZ_INS_W / 2, 0); for (const [p, a] of [[0, 0], [0.2, 0.55], [0.34, 1], [0.66, 1], [0.8, 0.55], [1, 0]]) gh.addColorStop(p, `rgba(255,246,222,${(0.95 * o * a).toFixed(3)})`);
  g.fillStyle = gh; g.fillRect(x - LUZ_INS_W / 2, -40, LUZ_INS_W, yP + 40 - FADE / 2);
  const gv = g.createLinearGradient(0, yP - FADE / 2, 0, yP + FADE / 2); gv.addColorStop(0, 'rgba(0,0,0,1)'); gv.addColorStop(1, 'rgba(0,0,0,0)');   // a ponta: o alfa cai de 1 a 0 em FADE px (0,5 em yP)
  g.save(); g.beginPath(); g.rect(x - LUZ_INS_W / 2, yP - FADE / 2, LUZ_INS_W, FADE); g.clip();
  const c2 = canvas(LUZ_INS_W, FADE), g2 = c2.getContext('2d'); g2.fillStyle = gh; g2.translate(-(x - LUZ_INS_W / 2), 0); g2.fillRect(x - LUZ_INS_W / 2, 0, LUZ_INS_W, FADE);
  g2.setTransform(1, 0, 0, 1, 0, 0); g2.globalCompositeOperation = 'destination-in'; const gv2 = g2.createLinearGradient(0, 0, 0, FADE); gv2.addColorStop(0, 'rgba(0,0,0,1)'); gv2.addColorStop(1, 'rgba(0,0,0,0)'); g2.fillStyle = gv2; g2.fillRect(0, 0, LUZ_INS_W, FADE);
  g.drawImage(c2, x - LUZ_INS_W / 2, yP - FADE / 2); g.restore();
  g.restore(); return { ponta: [x, yP], topo: -40, kd, o }; }
// o brilho que ENVOLVE a mão tocada (atrás dela: regra 13), alongado na vertical (nada de disco: regra 28)
function brilhoMaoIns160(g, C, o) { if (o <= 0.01) return; g.save(); g.translate(C[0], C[1] - 40); g.scale(1, 1.7);
  const gr = g.createRadialGradient(0, 0, 10, 0, 0, 150); gr.addColorStop(0, `rgba(255,244,215,${(0.34 * o).toFixed(3)})`); gr.addColorStop(1, 'rgba(255,244,215,0)'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 150, 0, 7); g.fill(); g.restore(); }
// as FAÍSCAS de luz (sem contorno, da cor da coluna) que descem pela coluna e CHEGAM à mão antes de ela abrir (regra 50)
function faiscasIns160(g, x, yAlvo, t, a, b) { if (t < a || t > b) return; g.save();
  for (let i = 0; i < 6; i++) { const t0 = a + i * (b - a) * 0.5 / 5, q = (t - t0) / ((b - a) * 0.5); if (q < 0 || q > 1) continue; const y = lerp(-60, yAlvo, sm(q)), xx = x + (i % 2 ? 1 : -1) * (40 + 30 * (i % 3)) * (1 - q), r = 26 * Math.sin(Math.PI * q) + 4;
    const gr = g.createRadialGradient(xx, y, 0, xx, y, r * 2.2); gr.addColorStop(0, 'rgba(255,246,210,.9)'); gr.addColorStop(1, 'rgba(255,236,170,0)'); g.fillStyle = gr; g.beginPath(); g.arc(xx, y, r * 2.2, 0, 7); g.fill(); }
  g.restore(); }
// —— os dois INSERTS ——
const MAO_E160 = [368, 1060], MAO_D160 = [712, 1060], MAO_ANG = 0.10, MAO_S = 1.22, SECA_S = 0.90;   // [r3 retomada] 1,45 → 1,22 e as mãos mais juntas: a 1,45 a mão ABERTA ia de x −41 a 471 (cortada na borda, regras 156/174) e a sã do 02b passava de 1080   // as duas mãos lado a lado (em espelho) à frente do peito
const COT_E = [300, 2080], COT_D = [780, 2080];
const PD0_02 = [712, 1500];   // (no 02b a mão sã fica EMBAIXO, à direita, solta: o mesmo lugar onde ela começa no 18b)
function insRessequida160(t) { const g = INS.g, k = 1 + 0.03 * ease(t, 5.35, 6.45);   // (a câmera se aproxima devagar)
  fundoIns160(g, k);
  let curl = 1, seca = 1, sS = MAO_S * SECA_S;
  if (TESTE === 'secaInsAberta') curl = 0; if (TESTE === 'secaInsLimite') curl = 0.998; if (TESTE === 'secaInsIgual') sS = MAO_S;
  if (TESTE === 'insPequena') sS = MAO_S * 0.55;
  if (TESTE === 'insPequenaLimite' || TESTE === 'secaInsRazaoLimite') { const k0 = 1 + 0.03 * ease(t, 5.35, 6.45), dy0 = -14 * ease(t, 5.45, 6.0), E0 = maoIns160(INS_SCR, [MAO_E160[0], MAO_E160[1] + dy0], -1, sS, MAO_ANG, curl, seca, null), D0 = maoIns160(INS_SCR, PD0_02, 1, MAO_S, 0.02, 0, 0, null), hE = (E0.y1 - E0.y0) * k0 / H, hD = (D0.y1 - D0.y0) * k0 / H;
    sS *= TESTE === 'insPequenaLimite' ? (INS_MAO - 0.0001) / hE : (INS_SECA_MAX + 0.0001) / (hE / hD); }   // (a altura da caixa é proporcional à escala: a seca a 14,99% da altura / a 0,8501 da sã)
  const dy = -14 * ease(t, 5.45, 6.0);   // a mão seca sobe um pouco (ele a mostra)
  g.save(); g.translate(540, 960); g.scale(k, k); g.translate(-540, -960);
  const D = maoIns160(g, [PD0_02[0], PD0_02[1]], 1, MAO_S, 0.02, 0, 0, [800, 2080]), E = maoIns160(g, [MAO_E160[0], MAO_E160[1] + dy], -1, sS, MAO_ANG, curl, seca, COT_E);
  g.restore();
  const esc = b => ({ ...b, x0: 540 + (b.x0 - 540) * k, x1: 540 + (b.x1 - 540) * k, y0: 960 + (b.y0 - 960) * k, y1: 960 + (b.y1 - 960) * k, C: [540 + (b.C[0] - 540) * k, 960 + (b.C[1] - 960) * k] });
  _ins160 = { dono: 'seco', maos: { e: esc(E), d: esc(D) }, seca: 'e', luz: null };
  INS.t.needsUpdate = true; }
function insCura160(t) { const g = INS.g;
  fundoIns160(g, 1);
  const kl = 1, kx = ease(t, ...QAPAGA18), ka = ease(t, ...QABRE18), kD = ease(t, ...QOUTRA19), kS = ease(t, ...QDIR19);
  let curl = 1 - ka, seca = 1 - ka, sE = MAO_S * lerp(SECA_S, 1, ka);
  // a outra mão (sã) começa EMBAIXO, à direita, solta (inteira no quadro, a ≥ 5% das bordas) e SOBE até o lado da que sarou (em espelho)
  const PD0 = PD0_02, AD0 = 0.02, PD = [lerp(PD0[0], MAO_D160[0], kD), lerp(PD0[1], MAO_D160[1], kD)], aD = lerp(AD0, MAO_ANG, kD);
  let PE = MAO_E160.slice(), sD = MAO_S, pD = PD.slice();
  if (TESTE === 'abreNao' && t >= QABRE18[1] + 0.1 && t < 48.1) { curl = 0.5; seca = 0.5; } if (TESTE === 'abreLimite' && t >= QABRE18[1] + 0.1 && t < 48.1) { curl = 0.0011; }
  if (t >= QDIR19[1]) { if (TESTE === 'duasUma') curl = 1; if (TESTE === 'duasAlturaLimite') pD[1] += DU_ALT_PX + 0.01; if (TESTE === 'duasSimLimite') pD[0] -= DU_SIM_PX + 0.01;
    if (TESTE === 'duasTamLimite') sD = MAO_S / (1 + DU_TAM + 0.0001);
    if (TESTE === 'duasAltura') pD[1] += 120; if (TESTE === 'duasSim') pD[0] += 150; if (TESTE === 'duasTam') sD = MAO_S / 1.3; }   // [4ª retomada] os casos que FALHAM com folga (além dos do limite exato)   // (a sã menor: a razão das alturas 1,0301)
  if (TESTE === 'insBorda' && t > 47.0) PE[0] -= 260; if (TESTE === 'insBordaLimite' && t > 47.0) { const E0 = maoIns160(INS_SCR, PE, -1, sE, MAO_ANG, curl, seca, null); PE[0] -= E0.x0 - (INS_BORDA * W - 0.01); }   // (a caixa da mão a 4,999% da borda)
  // a luz: já parada na palma quando o plano começa (ela desceu no 18a), recolhe-se para CIMA depois que a mão abriu
  const yAlvo = MAO_E160[1] - 96 * sE, kd = TESTE === 'abreAntes' && t >= QABRE18[0] && t < QABRE18[0] + 0.2 ? 0.9 : TESTE === 'abreAntesLimite' && t >= QABRE18[0] && t < QABRE18[0] + 0.2 ? 0.998 : 1 - kx;
  let xL = PE[0] - 4, yL = yAlvo; if (TESTE === 'luzLonge') yL -= 160; if (TESTE === 'luzLongeLimite') { const C = maoIns160(INS_SCR, PE, -1, sE, MAO_ANG, curl, seca, null).C, r = (0.03 + 0.0001) * W; yL = C[1] - Math.sqrt(r * r - (xL - C[0]) ** 2); }   // (a ponta a 3,01% da largura do centro da palma)
  const oL = 1 - 0.25 * kx;
  if (kx < 0.999) brilhoMaoIns160(g, [PE[0], yAlvo], (1 - kx));
  const L = kx < 0.999 ? luzIns160(g, xL, TESTE === 'luzDentro' ? yL : yL, kd, oL) : null; if (L && TESTE === 'luzDentro') L.topo = 40; if (L && TESTE === 'luzDentroLimite') L.topo = 0.001;   // (o topo 0,001 px DENTRO do quadro)
  faiscasIns160(g, xL, yAlvo, t, 46.55, QABRE18[0]);
  const D = maoIns160(g, pD, 1, sD, aD, 0, 0, [lerp(800, COT_D[0], kD), COT_D[1]]), E = maoIns160(g, PE, -1, sE, MAO_ANG, curl, seca, COT_E);
  _ins160 = { dono: 'seco', maos: { e: E, d: D }, seca: ka < 1 ? 'e' : null, luz: L, kd: L ? L.kd : (kx >= 0.999 ? 1 : 0), abre: 1 - curl, duas: t >= QDIR19[1] };
  INS.t.needsUpdate = true; }
