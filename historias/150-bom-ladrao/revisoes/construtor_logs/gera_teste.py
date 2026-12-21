L=open('p_teste148.js').read().split('\n')
def sec(a,b): return '\n'.join(L[a-1:b])
f1=sec(1,131); f2=sec(132,140); f137=sec(141,157); f139=sec(158,189); f148=sec(190,267); tail=sec(268,len(L))
def R(s,a,b,n=None):
    c=s.count(a); assert c>0,(a[:60])
    if n is not None: assert c==n,(a[:60],c)
    return s.replace(a,b)
s=f1
s=R(s,"const Ps = _pose.f2, Pr = _pose.jesus;   // [148] o corpo: o 2º filho SOZINHO no 26 (51,45–53,95); o corte com a MESMA pessoa: 13 → 14 (Jesus, 27,60)",
 "const Ps = _pose.bom, Pr = _pose.jesus;   // [150] o corpo: o BOM SOZINHO no 02 (2,95–5,40; parado depois de 4,2); o corte com a MESMA pessoa: 12 → 13 (Jesus, 32,05)",1)
s=s.replace("em('13')","em('@12')").replace("em('14')","em('@13')").replace("em('@","em('")
s=R(s,"t > 27.2","t > 31.65"); s=R(s,"t < 27.9","t < 32.35"); s=R(s,"t < 28.0","t < 32.45")
s=R(s,"em('26')","em('02')")
for a,b in [("cards.f2","cards.bom"),("_pose.f2","_pose.bom"),("ELENCO.f2","ELENCO.bom"),("'f2'","'bom'"),("F2P","BOM"),("povo1","bom"),("copaFolga128('sac'","copaFolga128('bom'"),("rostoCartao('sac')","rostoCartao('bom')")]: s=R(s,a,b)
s=R(s,"ease(t, 52.0, 52.3)","ease(t, 4.4, 4.7)",2); s=R(s,"key.intensity *= 1 + 4 * ease(t, 4.4, 4.7); }","key.intensity *= 1 + 4 * ease(t, 4.4, 4.7); skyMat.uniforms.top.value.multiplyScalar(1 + 1.5 * ease(t, 4.4, 4.7)); skyMat.uniforms.hor.value.multiplyScalar(1 + 1.5 * ease(t, 4.4, 4.7)); }   // [150] + o CÉU (no close do 02 o céu é metade do quadro e as luzes não o tocam)",1); s=R(s,"t > 52.0","t > 4.4"); s=R(s,"t < 53.0","t < 5.2")
s=R(s,"Math.round(t * 30) >= 1561","Math.round(t * 30) >= 132",1); s=R(s,"f >= 1560 && f <= 1563","f >= 132 && f <= 135",1)
s=R(s,"// B8: a lamparina volta ao quadro (um plano da casa: o 07)\n  if (T === 'lamparina' && em('02')) { LAMPA2.visible = true; CHAMA2.visible = true; }\n","// (B8 a lamparina: retirado — não há casa nem lamparina nesta história; a regra fica na AUDIT)\n",1)
s=R(s,"const AL9 = [JE3[0], 1.15, JE3[1]], CAM9_0 = () => pos(AL9, -10, 3.8, -0.15);",
 "const AL9 = [(BOM[0] + JES[0]) / 2, 1.1, (BOM[1] + JES[1]) / 2], CAM9_0 = () => pos(AL9, -4, 6.5, -0.75);   // [150] a câmera do INÍCIO do 13 (o bom e Jesus), Jesus dos dois lados do corte 12 → 13 (32,05 s)",1)
s=R(s,"const F = V3(JE3[0], 0.9, JE3[1])","const F = V3(JES[0], 0.9, JES[1])",1)
s=R(s,"orbita(0, 1, -0.17)","orbita(0, 1, -0.30)",1); s=R(s,"orbita(14.9, 1, -0.17)","orbita(14.9, 1, -0.30)",1)
s=R(s,"em('17')","em('18')")
s=R(s,"const Ph = _pose.bom, Pv = _pose.pai;   // [148] o 2º filho (à esquerda) e o pai (à direita) no 10","const Ph = _pose.bom, Pv = _pose.jesus;   // [150] o bom (à esquerda) e Jesus (à direita) no 10",1)
s=R(s,"cards.pai","cards.jesus"); s=R(s,"'pai'","'jesus'"); s=R(s,"t > 20.9","t > 25.0",1)
s=R(s,"testeQuebra148(T, t, em);","testeQuebra148(T, t, em);\n  testeQuebra150(T, t, em);",1)
f1=s
s=f2; s=R(s,"em('21')","em('17')"); s=R(s,"povo1","bom")
s=R(s,"REMAPEADOS: o \"não\" do 1º filho no 07, o glow na parede da rua no 19, a raiva no 07","REMAPEADOS (150): a palma aberta no cinto no bom sozinho (02), o glow no chão do morro no 19 (e o L5 no contraluz do 17), a raiva do bom no 07")
f2=s
s=f137
s=R(s,"const Pf = _pose.f1;","const Pf = _pose.bom;",1)
s=R(s,"em('07') && Pf && t > 14.5","em('02') && Pf && t > 4.4",1)
s=R(s,"f >= 435 && f <= 441","f >= 132 && f <= 138",1); s=R(s,"f >= 435 && f <= 440","f >= 132 && f <= 137",1)
s=R(s,"em('07') && Pf) { const f","em('02') && Pf) { const f",2)
s=R(s,"new THREE.Vector2(0.45, 0.35)","new THREE.Vector2(0.45, -0.6)",1)
f137=s
s=f139
s=R(s,"const Pp = _pose.pai, Pj = _pose.jesus, Pf = _pose.f1;","const Pj = _pose.jesus, Pf = _pose.bom;",1)
out=[]
for ln in s.split('\n'):
    if "'apontaAlto'" in ln or "'apontaLimite'" in ln or "// AL a palma" in ln: continue
    if "jesusMoldura" in ln or "// J9 " in ln: continue
    if "emNg" in ln or "naoCreemSemNega" in ln or "// NG " in ln: continue
    out.append(ln)
s='\n'.join(out)
s=R(s,"(AL, P5, E9, OI, NG, J9), REMAPEADOS","(P5, E9, OI), REMAPEADOS (150)")
s=R(s,"//   (retirados por falta de cena:","//   (retirados por falta de cena: AL aponta-longe, NG a negação e J9 a moldura — ninguém aponta longe nem nega com a cabeça, e não há parábola (a J9 só mede com a MOLDURA à vista) —,")
s=R(s,"(T === 'peleServo' || T === 'peleServoLimite') && em('26')","(T === 'peleServo' || T === 'peleServoLimite') && em('02')",1)
s=R(s,"T === 'jesusSorri' && em('14')","T === 'jesusSorri' && em('12')",1); s=R(s,"T === 'jesusCalmo' && em('16')","T === 'jesusCalmo' && em('13')",1)
s=R(s,"const emNao = em('07') && Pf && t > 14.5 && t < 14.7;","const emNao = em('02') && Pf && t > 4.4 && t < 4.6;",1)
f139=s
s=f148; a=s.index("  // VA o 1º filho"); b=s.index("  // CZ braços cruzados")
s=s[:a]+"  // (VA, NV, AR, LZ e o CZ com sorriso/olhos fechados: retirados — não há vinha, caminhada, sacerdote de braços cruzados nem luz do Reino nesta história; as regras ficam na AUDIT)\n"+s[b:]
s=R(s,"  if (T === 'cruzaSorri' && em('02') && _pose.sac) _pose.sac.e = 'serenoSorri';\n  if (T === 'cruzaFecha' && em('02') && _pose.sac) _pose.sac.e = 'sereno';\n","",1)
s=R(s,"if (T === 'cruzaOutro' && em('26') && _pose.f2) { _pose.f2.cruza = true; _cruzados.push('f2'); }","if (T === 'cruzaOutro' && em('02') && _pose.bom) { _pose.bom.cruza = true; _cruzados.push('bom'); }",1)
a=s.index("  // LZ a luz no CORPO"); b=s.rindex("}")
s=s[:a]+"  // (LZ: retirado — a poça e a coluna do PARAÍSO têm as regras próprias de 150, PZ)\n"+s[b:]
f148=s
open('p_teste150.js','w').write('\n'.join([f1,f2,f137,f139,f148,open('/private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/v151/t150.js').read(),tail]))
