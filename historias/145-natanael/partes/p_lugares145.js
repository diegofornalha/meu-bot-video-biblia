// ═════════ [145] a FIGUEIRA à beira da ESTRADA (MX, a estrada de 108/128/133/137/139, aprovada) — montada SÓ com as peças das árvores já aprovadas (regra 191):
//   o tronco e os galhos em cilindro da MOSTARDEIRA de 104 e do SICÔMORO (figueira brava) de 045, e a copa LARGA e ALTA de esferas achatadas nos três verdes do sicômoro
//   (nada de cone, nada de tufo: a copa é mais larga que alta, com o tronco e os galhos à vista). A copa se estende para a DIREITA do tronco: Natanael fica DEBAIXO dela,
//   com o tronco 1,45 m à esquerda dele (longe da cabeça: regra 109) e a copa bem acima do topo da cabeça (regra 174, T2). Registrada no CENARIO (tipo 'figueira', com o tronco)
//   como toda árvore: o plano a tira quando a borda a cortaria (regra 68) e a AUDIT confere a copa atrás das cabeças (T2) e o tronco (regra 120) ===
const FIGT = [MX - 11.5, -1.5];                      // o pé do tronco (Natanael fica 1,45 m à DIREITA dele, 1,9 m à frente)
const FIGUEIRA = grupoCen('figueira', [[V3(FIGT[0], 0, FIGT[1]), V3(FIGT[0] - 0.12, 3.3, FIGT[1]), 0.27]]);
{ const casca = toon('#8a6a48'), casca2 = toon('#7a5a3a'), folha = [toon('#5f8f3e'), toon('#6f9f48'), toon('#4f7f36')];
  const [x, z] = FIGT;
  add(FIGUEIRA, new THREE.Mesh(cil(0.17, 0.27, 3.3, 12), casca), x - 0.06, 1.65, z, 0.025).rotation.z = 0.04;
  // os galhos (de 104/045): três braços que saem do alto do tronco e somem dentro da copa; o maior vai para a DIREITA, por cima de onde Natanael fica
  for (const [dx, y, rz, L, r] of [[0.7, 3.65, -1.05, 1.7, 0.12], [-0.35, 3.75, 0.8, 1.1, 0.1], [0.15, 3.95, -0.15, 1.1, 0.1]]) add(FIGUEIRA, new THREE.Mesh(cil(r * 0.6, r, L, 9), casca2), x + dx, y, z, 0.015).rotation.z = rz;
  // a copa LARGA e ALTA (as esferas achatadas do sicômoro de 045, 1,15 × 0,78), atrás do tronco: 3,05 m de largura (cabe inteira no quadro vertical com Natanael ≥ 25%), de 3,5 m a 5,5 m de altura (a copa 1,5× mais larga que alta) (bem acima das cabeças:
  //   nos closes debaixo dela a copa fica ACIMA do quadro, nunca cortada pela borda: regra 68). Duas esferas a mais na FRENTE e ATRÁS do tronco (z +0,75 e −1,25) dão
  //   corpo em profundidade: vista de lado (11b, pela estrada) a copa continua mais larga que alta, como uma árvore de verdade e não uma fatia
  for (const [dx, y, dz, r, c] of [[1.45, 4.0, -0.3, 0.65, 0], [0.7, 4.45, -0.5, 0.9, 1], [-0.05, 4.15, -0.4, 0.7, 2], [1.1, 4.95, -0.7, 0.7, 2], [0.3, 5.0, -0.8, 0.68, 0], [0.55, 3.95, 0.05, 0.62, 0], [0.65, 4.25, 0.75, 0.62, 1], [0.45, 4.45, -1.25, 0.7, 2], [1.7, 3.9, 0.95, 0.62, 1]])   // [rev 1] + uma esfera na FRENTE e à direita (dx 1,7, z +0,95): vista da câmera baixa do 01 a copa cobre Natanael (antes ele ficava na beira dela)
    add(FIGUEIRA, new THREE.Mesh(esfera(r, 16, 12), folha[c]), x + dx, y, z + dz, 0.035).scale.set(1.15, 0.78, 1); }
// [145] as árvores do monte que ficariam ATRÁS da figueira nos planos dela (a oliveira de MX − 9,5 / −9,5, a de MX − 15 / −3 e o arbusto de MX − 5,2 / −4,4): duas copas sobrepostas não
//   leem como uma árvore só. Só elas saem (o resto do monte fica igual)
for (const c of CENARIO) { if (c.g === FIGUEIRA) continue; let x = null, z = null; c.g.traverse(m => { if (m.isMesh && x === null) { x = m.position.x; z = m.position.z; } });
  if (x !== null && ((Math.abs(x - (MX - 9.5)) < 1.2 && Math.abs(z + 9.5) < 1.2) || (Math.abs(x - (MX - 5.2)) < 0.8 && Math.abs(z + 4.4) < 0.6) || (Math.abs(x - (MX - 15.0)) < 1.2 && Math.abs(z + 3.0) < 1.2))) { c.g.visible = false; c.fora = true; } }
// as arestas do tronco também entram na AUDIT da aresta sobre a cabeça (regras 109/120: a caixa do tronco, de pé)
CASAS_A.push([FIGT[0] - 0.06, FIGT[1], 0.54, 3.3, 0.54]);
// [145, de 139 rev · regras 68/179] a ALDEIA ao longe à direita do monte (MX + 34, z −70) e a FORTALEZA à esquerda (MX − 62, z −74) saem: nos planos desta estrada
//   (vistos de vários ângulos) elas entravam CORTADAS pela borda, as janelas da aldeia liam como letras e o portão escuro da fortaleza era um vão sem contexto
{ const some = []; scene.traverse(o => { if (!o.isMesh || !o.geometry || o.parent !== scene) return; const p = o.position;
    if ((p.x > MX + 20 && p.x < MX + 50 && p.z < -60 && p.z > -82 && p.y < 8 && o.geometry.type === 'BoxGeometry') || (p.x > MX - 85 && p.x < MX - 39 && p.z < -62 && p.z > -88 && p.y < 9)) some.push(o); });
  for (const o of some) o.visible = false; }
