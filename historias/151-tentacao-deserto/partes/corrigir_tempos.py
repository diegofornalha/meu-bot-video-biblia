# [151] tempos CONFERIDOS: o JSON 148_tentacao-jesus-deserto_timestamps.json tem as 40 primeiras palavras em 0,00 ("deus," 0,62–12,00) e o trecho final
#   "jesus ali mesmo." em 55,52–55,52 (duração zero). Esses trechos foram refeitos com whisper.cpp (ggml-medium, -l pt -ml 1: partes/whisper_medium.json; os pedaços
#   de palavra juntados pelo espaço inicial). No resto o JSON confere com o Whisper (±0,1 s) e fica.  python3 partes/corrigir_tempos.py → partes/tempos_151.json
import json, re, os, unicodedata, difflib
D = os.path.dirname(os.path.abspath(__file__)) + '/'
J = json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/148_tentacao-jesus-deserto_timestamps.json'))['timestamps']
n = lambda w: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', w.lower()).encode('ascii', 'ignore').decode())
W = []
for s in json.load(open(D + 'whisper_medium.json'))['transcription']:
  tx = s['text']; a, b = s['offsets']['from'] / 1000, s['offsets']['to'] / 1000
  if not n(tx): continue
  if tx.startswith(' ') or not W: W.append([n(tx), a, b])
  else: W[-1][0] += n(tx); W[-1][2] = b
SIN = {'ta': 'esta', 'pro': 'para', 'pra': 'para', 'quarenta': '40', 'ai': 'ah'}
jw = [n(j['word']) for j in J]; ww = [w[0] for w in W]
sm = difflib.SequenceMatcher(None, [SIN.get(x, x) for x in jw], ww, autojunk=False); par = {}
for bl in sm.get_matching_blocks():
  for i in range(bl.size): par[bl.a + i] = bl.b + i
ruim = lambda j: j['end'] - j['start'] < 0.02 or (j['end'] - j['start']) > 2.0
out = []
for i, j in enumerate(J):
  if ruim(j):
    q = par.get(i)
    if q is None:   # vizinho casado mais próximo (para 'a'/'o' trocados)
      lo = max([par[k] for k in par if k < i], default=-1); q = lo + 1
    a, b = W[q][1], W[q][2]; src = 'w'
  else: a, b, src = j['start'], j['end'], 'j'
  out.append({'word': j['word'], 'start': round(a, 3), 'end': round(b, 3), 'src': src})
for i in range(1, len(out)):   # sem sobreposição
  if out[i]['start'] < out[i - 1]['end']: out[i]['start'] = out[i - 1]['end']
  if out[i]['end'] < out[i]['start'] + 0.03: out[i]['end'] = round(out[i]['start'] + 0.03, 3)
json.dump({'timestamps': out}, open(D + 'tempos_151.json', 'w'), ensure_ascii=False, indent=0)
print(' '.join(f"{o['word']}@{o['start']:.2f}-{o['end']:.2f}{'*' if o['src']=='w' else ''}" for o in out))
