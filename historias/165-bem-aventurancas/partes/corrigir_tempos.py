# [165] tempos CONFERIDOS: JSON 162_mt-5-1-12a_timestamps.json comparado com whisper.cpp (ggml-medium, -ml 1, partes/whisper_medium.json) e silencedetect (−35 dB, 0,12 s, partes/silencios.txt).
#   O JSON CASA com o whisper (diferença ≤ 0,25 s nos começos, nenhum bloco deslocado): fica o JSON, com o fim de cada palavra cortado no começo da pausa que ele invade
#   (p.ex. "lado." 5,76–6,52 → 6,08; "cabeça:" → 16,06) e o começo empurrado para o fim da pausa em que ele cai.
#   python3 partes/corrigir_tempos.py  → partes/tempos_165.json
import json, os
D = os.path.dirname(os.path.abspath(__file__)) + '/'
J = json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/162_mt-5-1-12a_timestamps.json'))['timestamps']
sil = [tuple(map(float, l.split())) for l in open(D + 'silencios.txt') if l.strip()]
res = []
for j in J:
  a, b = j['start'], j['end']
  for s0, s1 in sil:
    if a < s1 < b and s0 < a + 0.1: a = s1            # começa depois da pausa
    if a < s0 < b and s1 > b - 0.08: b = s0           # termina antes da pausa
  res.append({'word': j['word'], 'start': round(a, 3), 'end': round(max(b, a + 0.03), 3)})
json.dump({'timestamps': res}, open(D + 'tempos_165.json', 'w'), ensure_ascii=False, indent=0)
for o, j in zip(res, J): print(f"{o['word']}@{o['start']:.2f}-{o['end']:.2f}", end=' ')
print()
