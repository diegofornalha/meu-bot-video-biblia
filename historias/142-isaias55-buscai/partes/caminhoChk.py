# [v143 r1 · bloqueante 4] área do CAMINHO (terra: r > g + 12 e r > b + 30) em cada quadro de 12,94 a 13,66 s (o 07, na fala "caminho torto")
import sys, subprocess
V = sys.argv[1]; W, H = 108, 192
raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', '12.94', '-to', '13.67', '-i', V, '-vf', f'scale={W}:{H}', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
n = len(raw) // (W * H * 3); mn = 1
for f in range(n):
    o = f * W * H * 3; c = sum(1 for i in range(W * H) if raw[o + 3 * i] > raw[o + 3 * i + 1] + 12 and raw[o + 3 * i] > raw[o + 3 * i + 2] + 30)
    mn = min(mn, c / (W * H)); print(f'{12.94 + f / 30:.2f} terra {100 * c / (W * H):.1f}%')
print(f'quadros {n} menor área de caminho {100 * mn:.1f}% (pedido ≥ 15%)')
