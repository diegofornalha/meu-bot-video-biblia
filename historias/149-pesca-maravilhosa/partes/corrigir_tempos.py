# [149] tempos CONFERIDOS: o JSON 146_pesca-maravilhosa_timestamps.json tem as 40 primeiras palavras em 0,00 ("os" 0,50–10,64): refeitas com whisper.cpp
#   (ggml-medium, -l pt -ml 1, whisper_medium.json; as sílabas juntadas por palavra). Do "barcos," em diante o JSON confere com o whisper (±0,1 s) e fica.
import json, re, unicodedata, sys
D = sys.argv[1] if len(sys.argv) > 1 else __import__('os').path.dirname(__import__('os').path.abspath(__file__)) + '/'
J = json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/146_pesca-maravilhosa_timestamps.json'))['timestamps']
n = lambda w: re.sub(r'[^a-z]', '', unicodedata.normalize('NFD', w.lower()).encode('ascii', 'ignore').decode())
W = []
for s in json.load(open(D + 'whisper_medium.json'))['transcription']:
  tx = s['text']; a, b = s['offsets']['from'] / 1000, s['offsets']['to'] / 1000
  if not n(tx): continue
  if tx.startswith(' ') or not W: W.append([n(tx), a, b])
  else: W[-1][0] += n(tx); W[-1][2] = b
NB = next(i for i, j in enumerate(J) if j["word"] == "barcos,"); res = []; wi = 0
for i, j in enumerate(J):
  if i < NB:
    while n(W[wi][0]) != n(j['word']): wi += 1
    res.append({'word': j['word'], 'start': round(W[wi][1], 3), 'end': round(W[wi][2], 3)}); wi += 1
  else: res.append(dict(j))
res[NB]["start"] = max(res[NB]["start"], res[NB - 1]["end"])
json.dump({'timestamps': res}, open(D + 'tempos_149.json', 'w'), ensure_ascii=False, indent=0)
print(' '.join(f"{o['word']}@{o['start']:.2f}-{o['end']:.2f}" for o in res[:44]))
