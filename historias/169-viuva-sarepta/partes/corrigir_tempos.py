# [169] tempos CONFERIDOS: o JSON 166_viuva-de-sarepta-elias_timestamps.json contra as pausas do silencedetect (−35 dB, 0,12 s: partes/silencios.txt) e o whisper.cpp
#   (ggml-medium, -l pt -ml 1: partes/whisper_medium.json). O whisper aqui ARRASTA a última palavra de cada frase para DENTRO da pausa (beber 19,2 na pausa 19,08–20,14),
#   então a base é o JSON, corrigido pelas pausas: palavra que o JSON põe DENTRO de uma pausa vai para o fim dela (se começa frase) ou fica antes dela (se termina frase);
#   o fim de cada palavra = o começo da seguinte ou o começo da pausa. Onde o JSON e o whisper discordam > 0,4 s fora de pausa, o log mostra (conferido a ouvido no plano).
#   python3 partes/corrigir_tempos.py  → partes/tempos_169.json
import json,re,os,unicodedata
D=os.path.dirname(os.path.abspath(__file__))+'/'
J=json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/166_viuva-de-sarepta-elias_timestamps.json'))['timestamps']
sil=[tuple(map(float,l.split())) for l in open(D+'silencios.txt') if l.strip()]
naPausa=lambda x: next(((a,b) for a,b in sil if a<=x<b),None)
out=[]
for i,j in enumerate(J):
  a=j['start']; p=naPausa(a); fimFrase=(i==0) or J[i-1]['word'][-1] in '.:,!?;…”'
  if p: a = p[1] if fimFrase or (p[1]-a)<(a-p[0]) else max(p[0]-0.12,(out[-1]['start']+0.03) if out else 0)
  if out and a<out[-1]['start']+0.03: a=out[-1]['start']+0.03
  out.append({'word':j['word'],'start':round(a,3),'json':j['start']})
for i,o in enumerate(out):
  nx=out[i+1]['start'] if i+1<len(out) else 74.16
  ps=[s0 for s0,s1 in sil if o['start']<s0<nx]
  o['end']=round(min([nx]+ps),3)
W=[]
for s in json.load(open(D+'whisper_medium.json'))['transcription']:
  tx=s['text']; a=s['offsets']['from']/1000
  if tx.strip() and (tx.startswith(' ') or not W): W.append([tx.strip(),a])
n=lambda w: re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',w.lower()).encode('ascii','ignore').decode())
import difflib
sm=difflib.SequenceMatcher(None,[n(o['word']) for o in out],[n(w[0]) for w in W],autojunk=False)
for tag,i1,i2,j1,j2 in sm.get_opcodes():
  if tag=='equal':
    for k in range(i2-i1):
      o=out[i1+k]; w=W[j1+k][1]; o['whisper']=w
      if abs(w-o['start'])>0.4 and not naPausa(w): print('# discorda',o['word'],o['start'],'whisper',w)
json.dump({'timestamps':out},open(D+'tempos_169.json','w'),ensure_ascii=False,indent=0)
for o in out: print(f"{o['word']}@{o['start']:.2f}-{o['end']:.2f}",end=' ')
