# [153] tempos CONFERIDOS: o JSON 150_chamado-de-abraao_timestamps.json vs whisper.cpp (ggml-medium, -l pt -ml 1: partes/whisper_medium.json, os pedaços
#   de palavra juntados pelo espaço inicial; 191 palavras nos dois) + as pausas do silencedetect (−35 dB, 0,12 s: partes/silencios.txt).
#   Cada palavra começa no fim da pausa anterior e termina no início da seguinte (como em 135).
#   python3 partes/corrigir_tempos.py  → partes/tempos_153.json
import json,re,os,unicodedata
D=os.path.dirname(os.path.abspath(__file__))+'/'
J=json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/150_chamado-de-abraao_timestamps.json'))['timestamps']
n=lambda w: re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',w.lower()).encode('ascii','ignore').decode())
W=[]
for s in json.load(open(D+'whisper_medium.json'))['transcription']:
  tx=s['text']; a,b=s['offsets']['from']/1000,s['offsets']['to']/1000
  if not tx.strip(): continue
  if tx.startswith(' ') or not W: W.append([tx.strip(),a,b])
  else: W[-1][0]+=tx.strip(); W[-1][2]=b
sil=[tuple(map(float,l.split())) for l in open(D+'silencios.txt') if l.strip()]
import difflib
sm=difflib.SequenceMatcher(None,[n(j['word']) for j in J],[n(w[0]) for w in W],autojunk=False)
par={}
for tag,i1,i2,j1,j2 in sm.get_opcodes():
  if tag=='equal' or (tag=='replace' and i2-i1==j2-j1):
    for k in range(i2-i1): par[i1+k]=j1+k
  else: print('# desalinho',tag,[J[i]['word'] for i in range(i1,i2)],[W[j][0] for j in range(j1,j2)])
out=[]
for i,j in enumerate(J):
  if i not in par:   # sem par no whisper: entre o fim da anterior e o começo da seguinte (o "e" que o whisper ouviu a mais em "ai [e] do nada")
    a=out[-1]['end'] if out else 0; b=W[par[i+1]][1] if i+1 in par else a+0.2; tx=j['word']
  else: tx,a,b=W[par[i]]
  for s0,s1 in sil:
    if a<s1<b and s0<a+0.1: a=s1          # a palavra não começa dentro de uma pausa
    if a<s0<b and s1>b-0.08: b=s0         # nem termina dentro de uma
    if s0<=a<s1: a=s1
  out.append({'word':j['word'],'start':round(a,3),'end':round(max(b,a+0.03),3),'json':j['start']})
# "vazio” não." vem colado antes da pausa 35,82–36,53 (o whisper pôs "não" DENTRO dela): divide o vazio em dois
for i,o in enumerate(out):
  if o['word']=='não.' and o['start']>36.4: out[i-1]['end']=35.66; o['start'],o['end']=35.66,35.82
json.dump({'timestamps':out},open(D+'tempos_153.json','w'),ensure_ascii=False,indent=0)
for o in out: print(f"{o['word']}@{o['start']:.2f}-{o['end']:.2f}(j{o['json']:.2f})",end=' ')
