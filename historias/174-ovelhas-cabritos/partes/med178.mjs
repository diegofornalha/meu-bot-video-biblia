// [v178 · cópia ajustada do tools/med.mjs, de 172/partes/med174.mjs] o vídeo tem 67,44 s (passa de 51 s): as MESMAS medidas (brilho ≤ 215 e variação ≤ 30 em 0,5 s; céu cinza só nos pixels de
//   céu, regra 172), e a cor do céu por faixa em UM instante no meio de CADA plano até o fim do vídeo
//   node partes/med178.mjs video.mp4
import { execFileSync } from 'child_process';
import { W, H, FPS, mascaraCeu, faixasCeu, brilho, saltos } from '../../../video-biblia/tools/med.mjs';
const V = process.argv[2];
const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', V, '-vf', `scale=${W}:${H}`, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], { maxBuffer: 1e10 });
const fs = W * H * 3, F = []; for (let o = 0; o + fs <= raw.length; o += fs) F.push(raw.subarray(o, o + fs));
const L = brilho(F);
console.log('quadros', F.length, '(', (F.length / FPS).toFixed(2), 's ) brilho máx', Math.max(...L).toFixed(1), 'em', (L.indexOf(Math.max(...L)) / FPS).toFixed(2), 's');
console.log('maiores variações em 0,5 s:', saltos(L).slice(0, 10).map(([d, t]) => d.toFixed(1) + '@' + t.toFixed(2)).join(' '));
for (let s = 0; s < F.length / FPS; s += 2) console.log(String(s).padStart(3), L.slice(s * FPS, (s + 2) * FPS).filter((_, i) => i % 6 === 0).map(v => v.toFixed(0)).join(' '));
let erros = 0; const cinza = {};
F.forEach((f, i) => { for (const q of faixasCeu(f, mascaraCeu(f))) if (q && q.cinza) (cinza[q.faixa] ||= []).push(i / FPS); });
for (const [k, ts] of Object.entries(cinza)) { erros += ts.length; console.log(`✗ céu cinza na faixa ${k}% em ${ts.length} quadros (${ts[0].toFixed(2)} … ${ts[ts.length - 1].toFixed(2)} s)`); }
const altos = L.filter(v => v > 215).length; if (altos) { erros += altos; console.log(`✗ brilho médio > 215 em ${altos} quadros`); }
const sal = saltos(L).filter(([d]) => d > 30); if (sal.length) { erros += sal.length; console.log(`✗ brilho varia > 30 em 0,5 s a partir de ${sal.map(([, t]) => t.toFixed(2)).slice(0, 8).join(', ')} s`); }
// o meio de cada plano (CORTES da 174, os de partes/montar.py)
const C = [0, 2.60, 4.45, 7.05, 9.45, 11.60, 13.15, 15.70, 17.95, 20.45, 22.45, 24.66, 26.46, 29.05, 32.0, 34.55, 37.20, 39.12, 40.20, 43.15, 44.60, 47.05, 49.50, 50.90, 53.10, 55.62, 58.95, 60.25, 62.60, 64.35, F.length / FPS];
for (let i = 0; i + 1 < C.length; i++) { const t = (C[i] + C[i + 1]) / 2, f = F[Math.round(t * FPS)]; if (!f) continue;
  console.log(t.toFixed(2), faixasCeu(f, mascaraCeu(f)).slice(0, 10).map(q => q ? `${q.rgb.join(',')}(${Math.round(q.ceu * 100)}%)` : '—').join(' | ')); }
console.log(erros ? `TOTAL: ${erros} problemas` : 'OK: brilho e céu dentro das regras 15/23');
