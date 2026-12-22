  // [180] os adereços e marcas próprios voltam ao estado de base em TODO quadro (regra 198): nada acumulado de quadros anteriores
  _agua180 = []; _gotas180 = []; _pomba180 = null; _peneira180 = null; _machado180 = false; _figos180 = false; _abre180 = null; _mergulho180 = null; _vibora180 = null; _palha180 = null;
  GOTAS180.forEach(m => m.visible = false); ANEIS180.forEach(m => m.visible = false); GRAOS180.forEach(m => m.visible = false); PALHA180.forEach(m => m.visible = false);
  NUV180.forEach(G => G.visible = false); POMBA180.visible = false; PENEIRA180.visible = false; PEDRAS_PAO.visible = false;
  aguaJ180.offset.set(_t * 0.06, 0);   // o rio CORRE (R2): a textura anda com o tempo, função pura de t
