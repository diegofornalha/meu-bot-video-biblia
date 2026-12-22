# [155] tempos CONFERIDOS: o JSON 154_livro-do-exodo-22-20-26_timestamps.json (alinhado automaticamente) ajustado pelas PAUSAS medidas no áudio
#   (ffmpeg silencedetect −35 dB, 0,12 s → partes/silencios.txt): a palavra que começa DENTRO de uma pausa passa a começar no fim dela; a que termina dentro dela, no começo
#   python3 partes/corrigir_tempos.py  → partes/tempos_155.json
import json, os
D = os.path.dirname(os.path.abspath(__file__)) + '/'
J = json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/154_livro-do-exodo-22-20-26_timestamps.json'))['timestamps']
sil = [tuple(map(float, l.split())) for l in open(D + 'silencios.txt') if l.strip()]
res = []
for j in J:
  a, b = j['start'], j['end']
  for s0, s1 in sil:
    if s0 - 0.02 <= a < s1: a = s1            # começa depois da pausa
    if s0 < b <= s1 + 0.02 and s0 > a: b = s0  # termina antes da pausa
  res.append({'word': j['word'], 'start': round(a, 3), 'end': round(max(b, a + 0.05), 3)})
json.dump({'timestamps': res}, open(D + 'tempos_155.json', 'w'), ensure_ascii=False, indent=0)
for o, j in zip(res, J):
  if abs(o['start'] - j['start']) > 0.01 or abs(o['end'] - j['end']) > 0.01: print(f"{o['word']} {j['start']:.2f}-{j['end']:.2f} -> {o['start']:.2f}-{o['end']:.2f}")
