  // [159] os adereços e marcas próprios voltam ao estado de base em TODO quadro (regra 198)
  ADER159.forEach(A => { A.m.visible = false; }); for (const k in MESA159) MESA159[k].G.visible = false; MESA_RG.visible = false;
  TENDAS.forEach(G => { G.visible = true; G.scale.setScalar(TENDA_ESC); });
  _cerco159 = null; _troca159 = null; _compara159 = null; _robusto159 = null; _vinho159 = false;
