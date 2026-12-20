# [v143 r1 · bloqueante 2] em cada quadro com a COLUNA de luz: nenhum pixel com luminância < 70 nos 15% de cima e a menos de 10% da largura do eixo da coluna
# uso: python3 portaChk.py <video.mp4> <dbg_saida.txt>   (o eixo x% de cada quadro vem do dbg.mjs, o render dos cartões e da luz)
import sys, re, subprocess
V, D = sys.argv[1], sys.argv[2]
W, H = 270, 480
eixos = []
for l in open(D):
    m = re.match(r'^(\d+\.\d+) .*"LUZ":(-?\d+)', l)
    if m: eixos.append((float(m.group(1)), int(m.group(2))))
ruins = 0
for t, xp in eixos:
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{t + 1/60:.3f}', '-i', V, '-frames:v', '1', '-vf', f'scale={W}:{H},format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
    if len(raw) < W * H: print(t, 'sem quadro'); continue
    x0, x1 = max(0, int((xp - 10) / 100 * W)), min(W, int((xp + 10) / 100 * W) + 1)
    mn = min(raw[y * W + x] for y in range(int(0.15 * H)) for x in range(x0, x1)) if x1 > x0 else 255
    ok = mn >= 70; ruins += not ok
    print(f'{t:.2f} eixo {xp}% janela x[{x0},{x1}) menor lum {mn} {"OK" if ok else "RUIM"}')
print(f'quadros {len(eixos)} ruins {ruins}')
