# [146] tempos CONFERIDOS (cópia do script de 142): o JSON 143_profecia-de-ezequiel-18-25-28_timestamps.json (alinhado automaticamente) refeito com whisper.cpp (ggml-medium, -l pt -ml 1,
#   partes/whisper_medium.json) + as pausas do silencedetect (-35 dB, 0,12 s, partes/silencios.txt): cada palavra do roteiro casa com a do Whisper (difflib);
#   começa no fim da pausa anterior e termina no início da seguinte.   python3 partes/corrigir_tempos.py → partes/tempos_146.json
import json, re, os, unicodedata, difflib
D = os.path.dirname(os.path.abspath(__file__)) + '/'
J = json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/143_profecia-de-ezequiel-18-25-28_timestamps.json'))['timestamps']
n = lambda w: re.sub(r'[^a-z]', '', unicodedata.normalize('NFD', w.lower()).encode('ascii', 'ignore').decode())
W = []; nova = True
for s in json.load(open(D + 'whisper_medium.json'))['transcription']:
  tx = s['text']; a, b = s['offsets']['from'] / 1000, s['offsets']['to'] / 1000
  if not n(tx):
    if tx.startswith(' '): nova = True
    continue
  if tx.startswith(' ') or nova or not W: W.append([n(tx), a, b])
  else: W[-1][0] += n(tx); W[-1][2] = b
  nova = False
sil = [tuple(map(float, l.split())) for l in open(D + 'silencios.txt') if l.strip()]
# Whisper ouviu "eliacim" como "ele assim" no fim (50,0) e pôs um "um" a mais em "em (um) lugar": o alinhamento casa por palavra, os buracos se interpolam
jw = [n(j['word']) for j in J]; ww = [w[0] for w in W]
sm = difflib.SequenceMatcher(None, jw, ww, autojunk=False)
par = {}
for bl in sm.get_matching_blocks():
  for i in range(bl.size): par[bl.a + i] = bl.b + i
# casamentos à mão onde o Whisper partiu ou trocou a palavra
for i, j in enumerate(jw):
  if i in par: continue
  # procura a palavra do Whisper mais próxima que começa igual (3 letras), entre os vizinhos casados
  lo = max([par[k] for k in par if k < i], default=-1); hi = min([par[k] for k in par if k > i], default=len(W))
  cand = [q for q in range(lo + 1, hi) if W[q][0][:3] == j[:3]]
  if cand: par[i] = cand[0]
out = []
for i, j in enumerate(J):
  if i in par: _, a, b = W[par[i]]
  else: a = b = None
  out.append([j['word'], a, b])
# buracos (sem par): entre o fim do anterior e o começo do seguinte, repartido
for i, o in enumerate(out):
  if o[1] is None:
    k0 = i; k1 = i
    while k1 < len(out) and out[k1][1] is None: k1 += 1
    a = out[k0 - 1][2] if k0 > 0 else 0; b = out[k1][1] if k1 < len(out) else a + 0.3
    m = k1 - k0
    for q in range(m): out[k0 + q][1] = a + (b - a) * q / m; out[k0 + q][2] = a + (b - a) * (q + 1) / m
    print('INTERPOLADA:', [out[k0 + q][0] for q in range(m)])
res = []
for w, a, b in out:
  for s0, s1 in sil:
    if a < s1 < b and s0 < a + 0.1: a = s1            # começa depois da pausa
    if a < s0 < b and s1 > b - 0.08: b = s0           # termina antes da pausa
  res.append({'word': w, 'start': round(a, 3), 'end': round(max(b, a + 0.03), 3)})
# [146] ajustes à mão pela ENERGIA do áudio (RMS em janelas de 40 ms) e um 2º whisper só no trecho 9,8–11,2 s: o whisper inteiro adiantou "pera… é o meu caminho que tá errado? ou"
#   (~0,4 s: a fala volta em 10,58 depois da pausa 10,20–10,60, e os blocos de energia são 10,58–10,98 | 11,00–11,34 | 11,46–11,94; "ou" começa em 12,29, depois da pausa)
#   e pôs "e o povo ainda" dentro da pausa 33,84–34,55 (a fala só volta em 34,50)
FIX = {('“pera…', 9.60): (9.86, 10.20), ('é', 10.01): (10.58, 10.68), ('o', 10.13): (10.68, 10.74), ('meu', 10.15): (10.74, 10.98), ('caminho', 10.60): (10.98, 11.40),
       ('que', 10.95): (11.40, 11.52), ('tá', 11.12): (11.52, 11.66), ('errado?', 11.42): (11.66, 11.95), ('ou', 12.02): (12.29, 12.36), ('são', 12.29): (12.36, 12.48),
       ('aí', 7.00): (7.33, 7.40), ('ele', 7.35): (7.40, 7.50), ('vira,', 7.45): (7.50, 7.81), ('“e', 24.84): (25.04, 25.09), ('se', 24.90): (25.09, 25.14), ('o', 25.06): (25.14, 25.18), ('ímpio', 25.09): (25.18, 25.41),
       ('“eu', 43.62): (43.82, 43.90), ('não', 43.84): (43.90, 43.97),
       ('e', 34.08): (34.50, 34.60), ('o', 34.17): (34.60, 34.68), ('povo', 34.55): (34.68, 34.86), ('ainda', 34.56): (34.86, 35.08), ('insiste', 34.97): (35.08, 35.56)}
for r in res:
  for (w, a), v in FIX.items():
    if r['word'] == w and abs(r['start'] - a) < 0.02: r['start'], r['end'] = v
json.dump({'timestamps': res}, open(D + 'tempos_146.json', 'w'), ensure_ascii=False, indent=0)
for o, j in zip(res, J): print(f"{o['word']}@{o['start']:.2f}-{o['end']:.2f}(j{j['start']:.2f})", end=' ')
print()
