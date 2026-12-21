  // [151] os adereços e marcas próprios voltam ao estado de base em TODO quadro (regra 198): as nuvens no lugar de base, nenhuma marca do quadro anterior
  _altura151 = false; _reinoInteiro151 = false; _noite151 = null; _maoLuz151 = null; _vento151 = null; _pedras151 = null; _reinos151 = null; _anjos151 = null; _beira151 = null; _fome151 = null; _feixeEm151 = null;
  NUVENS.forEach(g => g.position.copy(g.userData.base151)); POCA_H.visible = false;
  REINOS.forEach(([G, cup]) => { cup.material.emissiveIntensity = 0.1; G.traverse(o => { if (o.isMesh && o !== cup && o.material.emissive) o.material.emissiveIntensity = 0; }); });   // as cúpulas apagadas fora dos planos 14/15
