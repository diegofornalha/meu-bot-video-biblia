# [121] tempos CONFERIDOS: o JSON 118_maria-e-marta-recebem-jesus_timestamps.json (~75% Whisper, resto interpolado) espremia "e aí do nada … quietinha" (26 palavras)
#   em 10,30–10,78 s. Refeito com whisper.cpp (ggml-medium, -ml 1: sílabas juntadas pelo espaço inicial) + as pausas do silencedetect (−35 dB, 0,12 s):
#   cada palavra que encosta numa pausa começa no fim dela / termina no início dela.   python3 partes/corrigir_tempos.py <whisper.json> <silencios.txt>
import json,re,sys,os,unicodedata
D=os.path.dirname(os.path.abspath(__file__))+'/'
J=json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/118_maria-e-marta-recebem-jesus_timestamps.json'))['timestamps']
n=lambda w: re.sub(r'[^a-z]','',unicodedata.normalize('NFD',w.lower()).encode('ascii','ignore').decode())
W=[]; novo=True
for s in json.load(open(sys.argv[1]))['transcription']:
  tx=s['text']; a,b=s['offsets']['from']/1000,s['offsets']['to']/1000
  if not n(tx): novo=True; continue            # pontuação sozinha (aspas, reticências): a próxima sílaba começa palavra
  if tx.startswith(' ') or novo: W.append([tx.strip(),a,b]); novo=False
  else: W[-1][0]+=tx.strip(); W[-1][2]=b
sil=[tuple(map(float,l.split())) for l in open(sys.argv[2]) if l.strip()]
assert len(W)==len(J),(len(W),len(J),[w[0] for w in W])
# até "quietinha" (palavra 41) o JSON é interpolado: vale o whisper.cpp; dali em diante o JSON (Whisper) bate com as pausas melhor que o whisper.cpp
#   (o whisper.cpp adianta "não te importas" em 0,3 s). Depois, cada PAUSA do silencedetect vira a fronteira de palavras mais próxima do meio dela (≤ 0,35 s).
CORTE=41
out=[]
for i,(j,(tx,a,b)) in enumerate(zip(J,W)):
  assert n(j['word'])[:2]==n(tx)[:2],(j['word'],tx)   # (o whisper ouviu "albeia")
  if i>=CORTE: a,b=j['start'],j['end']
  out.append({'word':j['word'],'start':a,'end':b,'json':j['start'],'wcpp':round(W[i][1],2)})
for i in range(1,len(out)):
  if out[i]['start']<out[i-1]['end']: out[i]['start']=out[i-1]['end']=round((out[i]['start']+out[i-1]['end'])/2,3)
for s0,s1 in sil:
  m=(s0+s1)/2; i=min(range(len(out)-1),key=lambda i: abs((out[i]['end']+out[i+1]['start'])/2-m))
  if abs((out[i]['end']+out[i+1]['start'])/2-m)<=0.35: out[i]['end']=s0; out[i+1]['start']=s1
# [conferido na energia (RMS a cada 40 ms)] a pausa 30,22–30,48 vem ANTES de "fala" (o JSON punha "fala" em 29,98); a pausa 42,00–42,22 vem ANTES de "maria"
#   (fala "com" 41,62–41,96, "maria" 42,24–42,62, "escolheu" 42,66–42,94); "quietinha" vai até o vale de 11,76
FIX={('sozinha?',29):(29.62,30.22),('fala',29):(30.48,30.64),('pra',30):(30.66,30.78),('com',41):(41.62,41.98),('“maria',41):(42.24,42.62),('escolheu',42):(42.66,42.94),('quietinha,',11):(11.19,11.76)}
for o in out:
  k=(o['word'],int(o['json']) if o['json']>=11.8 else int(o['start']))
  if k in FIX: o['start'],o['end']=FIX[k]; o['fix']=1
for o in out: o['start']=round(o['start'],3); o['end']=round(max(o['end'],o['start']+0.04),3)
json.dump({'timestamps':out},open(D+'tempos_121.json','w'),ensure_ascii=False,indent=0)
for o in out: print(f"{o['word']}@{o['start']:.2f}-{o['end']:.2f}(j{o['json']:.2f})",end=' ')
print()
