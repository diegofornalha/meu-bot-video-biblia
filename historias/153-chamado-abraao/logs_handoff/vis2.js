(() => { const sp = _camSpec, out = {}; const fn = (k, tt) => KS[k](tt);
  for (const tt of [0, 1, 2, 3, 4, 5, 6].map(i => sp.a + (sp.b - 1e-3 - sp.a) * i / 6)) { sp.f(tt); const Rr = camR();
    for (const k of Object.keys(KS)) { const [x, z] = fn(k, tt); const a = proj(x - Rr.x * 0.5, 1.0, z - Rr.z * 0.5)[0], b = proj(x + Rr.x * 0.5, 1.0, z + Rr.z * 0.5)[0];
      (out[k] = out[k] || []).push([+a.toFixed(2), +b.toFixed(2)]); } } return out; })()
