# [135] tempos CONFERIDOS: o JSON 132_filho-viuva-naim_timestamps.json (alinhado automaticamente: até 2 s ADIANTADO no começo, "jesus" 5,21 no JSON e 7,18 no áudio)
#   vs whisper.cpp (ggml-medium, -l pt -ml 1: partes/whisper_medium.json, os pedaços de palavra juntados pelo espaço inicial; "tipo...pera" vem junto e é
#   separado na pausa 18,99–19,30) + as pausas do silencedetect (−35 dB, 0,12 s: partes/silencios.txt). Cada palavra começa no fim da pausa anterior e termina no início da seguinte.
#   python3 partes/corrigir_tempos.py  → partes/tempos_135.json
import json,re,os,unicodedata
D=os.path.dirname(os.path.abspath(__file__))+'/'
J=json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/132_filho-viuva-naim_timestamps.json'))
J=J['timestamps'] if isinstance(J,dict) else J
n=lambda w: re.sub(r'[^a-z]','',unicodedata.normalize('NFD',w.lower()).encode('ascii','ignore').decode())
W=[]
for s in json.load(open(D+'whisper_medium.json'))['transcription']:
  tx=s['text']; a,b=s['offsets']['from']/1000,s['offsets']['to']/1000
  if not tx.strip(): continue
  if tx.startswith(' ') or not W: W.append([tx.strip(),a,b])
  else: W[-1][0]+=tx.strip(); W[-1][2]=b
sil=[tuple(map(float,l.split())) for l in open(D+'silencios.txt') if l.strip()]
# "tipo...pera," (18,39–19,57) → "tipo" até o começo da pausa e "pera" depois dela
i=[k for k,w in enumerate(W) if w[0].startswith('tipo...')][0]; a,b=W[i][1],W[i][2]; p=[s for s in sil if a<s[0]<b][0]
W[i:i+1]=[['tipo...',a,p[0]],['pera,',p[1],b]]
assert len(W)==len([j for j in J if n(j['word'])]),(len(W),len(J))
out=[]; it=iter(W)
for j in J:
  if not n(j['word']): continue
  tx,a,b=next(it)
  nj,nw=n(j['word']),n(tx)
  assert nj[:2]==nw[:2] or (nj,nw) in [('ta','esta'),('naim','naen'),('esquife','skife')],(j['word'],tx)
  for s0,s1 in sil:
    if a<s1<b and s0<a+0.1: a=s1
    if a<s0<b and s1>b-0.08: b=s0
  out.append({'word':j['word'],'start':round(a,3),'end':round(max(b,a+0.03),3),'json':j['start']})
json.dump({'timestamps':out},open(D+'tempos_135.json','w'),ensure_ascii=False,indent=0)
for o in out: print(f"{o['word']}@{o['start']:.2f}-{o['end']:.2f}(j{o['json']:.2f})",end=' ')
