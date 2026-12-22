  // [161] os adereços e marcas próprios voltam ao estado de base em TODO quadro (regra 198)
  ADER161.forEach(A => { A.m.visible = false; }); CORDEIRO.G.visible = false; APOIO161.visible = false; NUV_ESC.forEach(g => { g.visible = false; }); ESTRADO161.forEach(m => { m.visible = true; }); BANCO_SERES161.forEach(m => { m.visible = true; }); BANCOS_MULT161.forEach(m => { m.visible = true; });   // [v164 r3]
  Object.values(POOLS).flat().forEach(m => { m.userData.selo = false; m.userData.trono = false; m.material.depthTest = true; m.renderOrder = 0; });   // (as marcas das peças de luz reaproveitadas do pool)
  for (const k of SERES) ASAS[k].forEach(a => { a.pv.visible = true; });   // [v164 r4] as asas 3D voltam (no 22 o ser3 de perfil tem as asas DESENHADAS nas costas)
  _prostra161 = null; _trono161 = null; _sela161 = null; _nasc161 = false; _sobe161 = null; _lava161 = null; _ceu161 = false; _mv161 = null; _palmas161 = null;
