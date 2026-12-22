  // [158] as marcas próprias voltam ao estado de base em TODO quadro (regra 198)
  _nome158 = null; _traidor158 = null; _ora158 = null; _segue158 = null; _doze158 = null; _maoVerbo158 = null;
  POOLS.b.forEach(m => { m.userData.estrela158 = false; });
  // [v161] o cenário escondido por estar ALÉM da cúpula do céu (abaixo, no fim do quadro) volta a aparecer em TODO quadro (regra 198: nada herdado do quadro anterior)
  scene.children.forEach(o => { if (o.userData.longe158) { o.visible = true; o.userData.longe158 = false; } });
