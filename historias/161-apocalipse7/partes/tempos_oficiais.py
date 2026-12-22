# [v164 r2] tempos da história = o _timestamps.json OFICIAL de 160_ap-7-2-4-9-14 (o alinhamento do Whisper em corrigir_tempos.py errava até 0,58 s: "jogam", "tu", "lavaram"),
#   conferido no áudio pelos silêncios (silencedetect −35 dB, 0,12 s: partes/silencios.txt):
#   (a) a palavra cujo fim oficial entra num silêncio termina onde o silêncio começa (o fim oficial inclui a pausa seguinte);
#   (b) a palavra que o JSON oficial põe COMEÇANDO dentro de um silêncio ("manda" 13,88, "na" 18,52, "de" 24,68, "no" 42,00) vai para o trecho com voz junto do silêncio:
#       antes dele, se o vão depois da palavra anterior tem ≥ 0,1 s de VOZ; senão logo depois dele (até o fim oficial, sem passar do começo da seguinte).
#   python3 partes/tempos_oficiais.py → partes/tempos_161.json (depois: python3 partes/gerar_keys.py)
import json, os
D = os.path.dirname(os.path.abspath(__file__)) + '/'
J = json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/160_ap-7-2-4-9-14_timestamps.json'))['timestamps']
sil = [tuple(map(float, l.split())) for l in open(D + 'silencios.txt') if l.strip()]
W = [[j['word'], j['start'], j['end']] for j in J]
for i, w in enumerate(W):
  for s0, s1 in sil:
    if s0 - 0.005 <= w[1] < s1 - 0.02:   # (b) começa dentro do silêncio
      pe = W[i - 1][2] if i else 0; ns = W[i + 1][1] if i + 1 < len(W) else s1 + 0.3
      voz = (s0 - pe) - sum(max(0, min(s0, q1) - max(pe, q0)) for q0, q1 in sil if q1 < s1)   # quanto do vão antes do silêncio tem VOZ (sem outros silêncios)
      if voz >= 0.1: w[1], w[2] = pe, s0
      else: w[1], w[2] = s1, min(ns, max(J[i]['end'], s1 + 0.03))
      print('MOVIDA', w[0], J[i]['start'], '->', round(w[1], 3), round(w[2], 3)); break
    if w[1] < s0 < w[2]: w[2] = s0   # (a) o fim entra no silêncio
res = [{'word': w, 'start': round(a, 3), 'end': round(max(b, a + 0.03), 3)} for w, a, b in W]
json.dump({'timestamps': res}, open(D + 'tempos_161.json', 'w'), ensure_ascii=False, indent=0)
for o, j in zip(res, J):
  if abs(o['start'] - j['start']) > 0.001 or abs(o['end'] - j['end']) > 0.001: print(f"{o['word']} {j['start']:.2f}-{j['end']:.2f} -> {o['start']:.3f}-{o['end']:.3f}")
