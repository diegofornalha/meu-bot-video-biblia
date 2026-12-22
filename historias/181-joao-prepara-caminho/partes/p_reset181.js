  // [181] os adereços e marcas próprios voltam ao estado de base em TODO quadro (render(t) puro no tempo: regra 198)
  _caminho181 = null; _agua181 = null; _entra181 = null; _luz181 = null; _mao181 = null; _favo181 = false;
  RESP.forEach(G => G.visible = false); _ri = 0; RIO_M.material.map.offset.x = 0; caminho(0); pedrasCaminho(0);
  CAMELO.visible = false; GAFANHOTOS.forEach(G => G.visible = false); PEDRA_G.visible = false; FAVO.visible = false; GOTA_MEL.visible = false; ABELHAS.forEach(G => G.visible = false); SANDALIAS.forEach(G => G.visible = false);
  MESA_RG.visible = false; PERG.visible = false;   // (a mesa do rei e o rolo das histórias antigas não entram aqui)
