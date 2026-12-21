  // [166] os adereços e marcas próprios voltam ao estado de base em TODO quadro (regra 198: render(t) puro no tempo)
  LAMP166.visible = false; LAMP166.scale.setScalar(1); CHAMA166.scale.setScalar(CHAMA166_S); FLOR166.visible = false; florMurcha(0); PEDRA166.visible = false;
  _sab166 = null; _flor166 = null; _pedra166 = null; _porta166 = null; _lampGlows166 = [];
  POOLS.q.forEach(m => { if (m.userData.luzDe === 'sabedoria') m.userData.luzDe = null; }); LAMP166.rotation.set(0, 0, 0);
