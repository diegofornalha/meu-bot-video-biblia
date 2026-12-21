// [v114 revisão 5] vídeo sintético para o teste do ceu.mjs: o céu do alto ao meio é uma RAMPA DIRETA dourado → azul (sem parada clara), com o ponto mais neutro dela
//   em max−min = alvo (o limite do ceu.mjs é 25); embaixo, chão de areia. Grava sem perda (ffv1) para a cor não mudar no arquivo.  node rampa.mjs <saida.mkv> <alvo>
import {spawn} from 'child_process';
const [out, alvoS] = process.argv.slice(2), alvo = +alvoS, W = 216, H = 384, N = 30;
const D = [235, 175, 80];
// o azul final é escolhido para que a rampa D → A passe, no ponto mais neutro, por max−min = alvo (busca no G do azul)
const mmMin = A => { let m = 1e9; for (let i = 0; i <= 4000; i++) { const t = i / 4000, c = D.map((d, k) => d + (A[k] - d) * t); m = Math.min(m, Math.max(...c) - Math.min(...c)); } return m; };
let lo = 60, hi = 200, A = null; for (let it = 0; it < 60; it++) { const g = (lo + hi) / 2, a = [70, g, 215]; if (mmMin(a) < alvo) lo = g; else hi = g; A = [70, (lo + hi) / 2, 215]; }
const buf = Buffer.alloc(W * H * 3);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = 3 * (y * W + x); let c;
  if (y < H * 0.6) { const t = y / (H * 0.6); c = D.map((d, k) => d + (A[k] - d) * t); } else c = [196, 164, 112];
  buf[i] = Math.round(c[0]); buf[i + 1] = Math.round(c[1]); buf[i + 2] = Math.round(c[2]); }
// a rampa tem 230 linhas: a linha mais neutra fica a < 0,6 de max−min do contínuo; o arredondamento é conferido abaixo
let m = 1e9; for (let y = 0; y < H * 0.6; y++) { const i = 3 * y * W, c = [buf[i], buf[i + 1], buf[i + 2]]; m = Math.min(m, Math.max(...c) - Math.min(...c)); }
console.error(`rampa ${D} → ${A.map(Math.round)}; linha mais neutra max−min ${m}`);
const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${W}x${H}`, '-r', '30', '-i', '-', '-c:v', 'ffv1', '-pix_fmt', 'bgr0', out], { stdio: ['pipe', 'inherit', 'inherit'] });
for (let f = 0; f < N; f++) ff.stdin.write(buf); ff.stdin.end();
