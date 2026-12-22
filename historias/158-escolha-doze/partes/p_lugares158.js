// ═════════ [158] LUGARES próprios (distantes no mundo: um chão nunca invade o outro). Só peças JÁ aprovadas do motor (capim, morros, oliveira, arbusto): nenhum recurso novo ═════════
// ——— a PLANÍCIE ao pé do MONTE (x = EX = 5600, longe de todos os lugares herdados: a planície de 159 em JX = 4300 vai até 4510, o tesouro em 4800): o capim, o MONTE grande
//   ao fundo (o mesmo verde dos morros: é para lá que Jesus sobe), morros baixos e oliveiras LONGE das cabeças (regras 68/174: nada atrás de uma cabeça) ———
const EX = 5600;
{ add(scene, new THREE.Mesh(box(300, 0.06, 300), toon('#ffffff', { map: capim('#a2b862', 50) })), EX, 0, -100, 0);
  add(scene, new THREE.Mesh(elipG(34, 16, 22, 40, 20), MORRO_M), EX + 14, -2, -78, 0);   // o MONTE (o alto fica acima da linha das cabeças, atrás e à direita)
  morros(EX, -140, 7, 260);
  oliveira(EX - 16, -26, 1.2); oliveira(EX + 15, -30, 1.15); oliveira(EX - 26, -38, 1.1);
  arbusto(EX - 11, -20, 1.0); arbusto(EX + 10, -22, 0.9);
}
