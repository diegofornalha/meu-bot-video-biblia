// ═════════ [165] o MONTE das bem-aventuranças (x = MTX = 6400, longe de todos os lugares herdados: o tesouro de 159 em 4800 é o mais perto). Só peças JÁ aprovadas do
//   motor (o capim de 150, os morros, oliveiras e arbustos) e UM adereço desenhado no traço dos cartões (a BALANÇA, no modelo dos adereços de 159): nenhum recurso
//   novo de desenho de personagem (regra 191). O monte: um TOPO PLANO de capim (raio 8,5 m, y = 0: onde Jesus senta e a multidão escuta) que desce em curva suave
//   (cosseno) até a PLANÍCIE 5 m abaixo (raio 24 m): a encosta tem 27° no meio, o "sobe a montanha" se lê pelo chão que sobe. Nada de casa, cidade ou letra ———
const MTX = 6400, MTZ = 0, MT_R0 = 8.5, MT_R1 = 24, MT_H = 5;
const mtY = r => r <= MT_R0 ? 0 : r >= MT_R1 ? -MT_H : -MT_H * (1 - Math.cos(Math.PI * (r - MT_R0) / (MT_R1 - MT_R0))) / 2;
const hM = (x, z) => mtY(Math.hypot(x - MTX, z - MTZ));   // a altura do chão do monte em (x, z)
{ const pts = []; for (let i = 0; i <= 64; i++) { const r = i * 30 / 64; pts.push(new THREE.Vector2(Math.max(0.001, r), mtY(r))); }
  pts.reverse();
  const g = new THREE.LatheGeometry(pts, 96); add(scene, new THREE.Mesh(g, toon('#ffffff', { map: capim('#a2b862', 40) })), MTX, 0, MTZ, 0);
  { const g = new THREE.CircleGeometry(900, 96); g.rotateX(-Math.PI / 2); add(scene, new THREE.Mesh(g, toon('#ffffff', { map: capim('#96ac5a', 120) })), MTX, -MT_H - 0.005, MTZ, 0); }   // a planície: um disco de 900 m (a borda some na névoa: nenhuma aresta de bloco no horizonte, regra 109)
  const n0 = scene.children.length;
  morros(MTX, -170, 7, 300);
  // [rev] morros em VOLTA (sul, leste e oeste): a planície nua deixava a faixa de névoa clara colada no céu (franja neutra do ceu.mjs nos planos virados para o sul: 09, 11, 14, 29)
  morros(MTX, 170, 7, 300);
  for (let z = -150; z <= 150; z += 50) { morros(MTX + 175, z, 1, 0); morros(MTX - 175, z, 1, 0); }
  for (const o of scene.children.slice(n0)) o.position.y -= MT_H;
  // oliveiras e arbustos SÓ lá embaixo, na planície, longe das cabeças (regras 109/174): nada no topo nem na encosta
  const c0 = CENARIO.length;
  // (nenhuma oliveira: vista do pé do monte, a copa ficava atrás da cabeça de Jesus — regra 174)
  for (const [dx, dz] of [[-27.5, -24], [33, 10], [-20, 27], [26, -27]]) arbusto(MTX + dx, MTZ + dz, 1.1);
  for (const c of CENARIO.slice(c0)) { c.g.position.y -= MT_H; for (const tr of c.troncos) { tr[0].y -= MT_H; tr[1].y -= MT_H; } }
}
// ——— a BALANÇA (o adereço da "fome e sede de JUSTIÇA"): o desenho no traço dos cartões (contorno INK grosso, cores chapadas): o poste de madeira com a base, o TRAVESSÃO
//   que gira em torno do pino (estado = o ângulo em graus) e os dois PRATOS de bronze pendurados por três fios cada (o prato fica sempre embaixo da ponta: o fio na
//   vertical). Nenhuma letra, número ou marca. Os pratos VAZIOS (nada que se confunda com comida ou moeda) ———
const BAL_W = 340, BAL_H = 300, BAL_PIVO = [170, 70], BAL_MEIO = 130, BAL_FIO = 95, BAL_BASE = [170, 290];
function desenhaBalanca165(g, e) { const a = (+e || 0) * Math.PI / 180, [px, py] = BAL_PIVO, ca = Math.cos(a), sa = Math.sin(a);
  g.lineJoin = 'round'; g.lineCap = 'round';
  // a base e o poste
  g.beginPath(); g.moveTo(100, 290); g.lineTo(240, 290); g.lineTo(215, 262); g.lineTo(125, 262); g.closePath(); g.fillStyle = '#7a5434'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.roundRect(px - 11, py, 22, 196, 6); g.fillStyle = '#8a6a44'; g.fill(); g.stroke();
  // as pontas do travessão (a da ESQUERDA desce com a > 0)
  const E = [px - BAL_MEIO * ca, py + BAL_MEIO * sa], D = [px + BAL_MEIO * ca, py - BAL_MEIO * sa];
  // os fios e os pratos (pendurados: o prato BAL_FIO abaixo da ponta)
  for (const [x, y] of [E, D]) { g.lineWidth = 3; g.strokeStyle = INK; for (const dx of [-34, 0, 34]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + dx, y + BAL_FIO); g.stroke(); }
    g.beginPath(); g.moveTo(x - 44, y + BAL_FIO); g.lineTo(x + 44, y + BAL_FIO); g.quadraticCurveTo(x, y + BAL_FIO + 34, x - 44, y + BAL_FIO); g.closePath(); g.fillStyle = '#d8a040'; g.fill(); g.lineWidth = 6; g.stroke(); }
  // o travessão por cima dos fios, e o pino
  g.beginPath(); g.moveTo(E[0], E[1]); g.lineTo(D[0], D[1]); g.lineWidth = 16; g.strokeStyle = INK; g.stroke(); g.lineWidth = 9; g.strokeStyle = '#c8903a'; g.stroke();
  g.beginPath(); g.arc(px, py, 10, 0, 7); g.fillStyle = '#e8c060'; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); }
const BALANCA165 = mkAdereco(BAL_W, BAL_H, desenhaBalanca165, 0.0028);   // 0,95 × 0,84 m
// as pontas dos pratos no desenho (para medir: os DOIS pratos inteiros no quadro, o desnível)
const balPratos = a => { const r = a * Math.PI / 180; return [[BAL_PIVO[0] - BAL_MEIO * Math.cos(r), BAL_PIVO[1] + BAL_MEIO * Math.sin(r) + BAL_FIO + 17], [BAL_PIVO[0] + BAL_MEIO * Math.cos(r), BAL_PIVO[1] - BAL_MEIO * Math.sin(r) + BAL_FIO + 17]]; };
// a mesinha baixa de madeira onde a balança fica (só nos planos dela: mesa159 a esconde em todo quadro, regras 138/181)
mesa159('balanca', MTX + 2.12, 3.45, 0.7, 0.5, 0.62, '#7a5434');   // (= BAL_P: 0,85 m à direita do homem)
// o PÃO da misericórdia: o PAO12 aprovado de 128 (cascaPao), passado de mão em mão por entregaPao/poePao (as de 128)

// ——— [r2 → r3] a TIGELA DE MADEIRA VAZIA do "pobre em espírito" (09), 0,34 m de diâmetro. r3: lia como bola/pão/laranja (a borda de trás cortada pelo cartão e o
//   interior em degradê CLARO no meio = volume convexo). Agora tudo em cor CHAPADA (MeshBasic: a cor do material é a cor na tela, sem luz):
//   o EXTERIOR em madeira clara amarelada (≠ pele #c08a62 e ≠ túnica roxa), a BORDA como anel mais claro com DUAS linhas de tinta (a elipse inteira: a de trás
//   também), a PAREDE de dentro em madeira ESCURA e o FUNDO mais escuro ainda (a sombra do fundo: nada de centro claro). TG confere: interior ≥ TG_ESC abaixo
//   do exterior, o fundo não mais claro que a parede, e a borda de trás NA FRENTE do cartão do dono (senão o cartão a corta). ———
const TIG165 = new THREE.Group(); scene.add(TIG165); TIG165.visible = false;
// [r3 · conferência] o EXTERIOR era #d9a55a (L 172) = quase a pele do povo1 na tela (219,158,108; L 171): agora MARROM de madeira #a8693a (L 118,5: ≥ 40 longe de
//   todos os tons da pele desenhada, regra 55), parede #6a3e1e (L 71,5) e fundo #4a2812 (L 47,7) ≥ 40 abaixo do exterior; a BORDA (anel) mais larga, 0,134 → 0,172
//   (era 0,148): a borda de trás lê na miniatura de celular
const COR_TIG165 = '#a8693a', COR_TIG165_BORDA = '#ecc88a', COR_TIG165_PAREDE = '#6a3e1e', COR_TIG165_FUNDO = '#4a2812', TIG165_R = 0.172, TIG165_Y = 0.1, TIG165_RI = 0.134;
{ const V2 = (x, y) => new THREE.Vector2(x, y), chapa = c => new THREE.MeshBasicMaterial({ color: c, fog: false, side: THREE.DoubleSide });
  const fora = add(TIG165, new THREE.Mesh(new THREE.LatheGeometry([V2(0.06, 0), V2(0.12, 0.012), V2(0.16, 0.055), V2(TIG165_R, TIG165_Y)], 32), chapa(COR_TIG165)), 0, 0, 0, 0.012);
  const parede = add(TIG165, new THREE.Mesh(new THREE.LatheGeometry([V2(0.11, 0.03), V2(0.128, 0.06), V2(TIG165_RI, TIG165_Y - 0.002)], 32), chapa(COR_TIG165_PAREDE)), 0, 0, 0, 0);
  const fundo = add(TIG165, new THREE.Mesh(new THREE.CircleGeometry(0.112, 32), chapa(COR_TIG165_FUNDO)), 0, 0.03, 0, 0); fundo.rotation.x = -Math.PI / 2;
  const borda = add(TIG165, new THREE.Mesh(new THREE.RingGeometry(TIG165_RI, TIG165_R, 48), chapa(COR_TIG165_BORDA)), 0, TIG165_Y, 0, 0); borda.rotation.x = -Math.PI / 2;
  for (const [r0, r1] of [[TIG165_RI - 0.004, TIG165_RI + 0.003], [TIG165_R - 0.004, TIG165_R + 0.003]]) { const l = add(TIG165, new THREE.Mesh(new THREE.RingGeometry(r0, r1, 48), chapa(INK)), 0, TIG165_Y + 0.001, 0, 0); l.rotation.x = -Math.PI / 2; }
  Object.assign(TIG165.userData, { fora, parede, fundo, borda, dentro: [parede, fundo], boca: fundo, vazia: fundo.material }); }
