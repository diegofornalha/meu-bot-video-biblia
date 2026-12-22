# [174] tempos CONFERIDOS: o JSON 174_mateus-25-31-46_timestamps.json tem os INÍCIOS alinhados às pausas do silencedetect (-35 dB, 0,12 s: partes/silencios.txt), mas a
#   palavra antes de cada pausa \"estica\" o FIM até o começo da seguinte (atravessa a pausa). Aqui o fim dela passa a ser o INÍCIO da pausa (nada mais muda).
#   python3 partes/corrigir_tempos.py → partes/tempos_174.json
import json, os
D = os.path.dirname(os.path.abspath(__file__)) + '/'
J = json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/174_mateus-25-31-46_timestamps.json'))
S = [tuple(map(float, l.split())) for l in open(D + 'silencios.txt') if l.strip()]
n = 0
for w in J['timestamps']:
  for a, b in S:
    if min(w['end'], b) - max(w['start'], a) > 0.05 and a > w['start'] + 0.1: w['end'] = round(a, 3); n += 1
json.dump(J, open(D + 'tempos_174.json', 'w'), ensure_ascii=False, indent=0)
print(n, 'fins corrigidos;', len(J['timestamps']), 'palavras; última', J['timestamps'][-1])
