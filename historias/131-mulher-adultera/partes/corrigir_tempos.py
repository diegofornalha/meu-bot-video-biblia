# [131] tempos CONFERIDOS: o JSON 128_jesus-mulher-adultera_timestamps.json (as 37 primeiras palavras vêm em 0,00: o alinhamento automático FALHOU até "adultério")
#   vs whisper.cpp (ggml-medium, -l pt -ml 1: partes/whisper_medium.json; os pedaços juntados pelo espaço inicial e separados na MAIÚSCULA: "mandamMestre" = mandam + Mestre)
#   + as pausas do silencedetect (−35 dB, 0,12 s: partes/silencios.txt). Cada palavra começa no fim da pausa anterior e termina no início da seguinte.
#   python3 partes/corrigir_tempos.py  → partes/tempos_131.json
import json,re,os,unicodedata
D=os.path.dirname(os.path.abspath(__file__))+'/'
J=json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/128_jesus-mulher-adultera_timestamps.json'))
J=J['timestamps'] if isinstance(J,dict) else J
n=lambda w: re.sub(r'[^a-z]','',unicodedata.normalize('NFD',w.lower()).encode('ascii','ignore').decode())
W=[]; quebra=False
for s in json.load(open(D+'whisper_medium.json'))['transcription']:
  tx=s['text']; a,b=s['offsets']['from']/1000,s['offsets']['to']/1000
  if not n(tx): quebra = quebra or '...' in tx or '…' in tx; continue
  nova = tx.startswith(' ') or not W or re.match(r'^[^\w]*[A-ZÀ-Ý]', tx)  or quebra   # ("tipo... pera": a reticência separa)
  quebra=False
  if nova: W.append([tx.strip(),a,b])
  else: W[-1][0]+=tx.strip(); W[-1][2]=b
sil=[tuple(map(float,l.split())) for l in open(D+'silencios.txt') if l.strip()]
JW=[j for j in J if n(j['word'])]
assert len(W)==len(JW),(len(W),len(JW),[w[0] for w in W])
out=[]
for j,(tx,a,b) in zip(JW,W):
  nj,nw=n(j['word']),n(tx)
  assert nj[:2]==nw[:2] or (nj,nw) in [('ta','esta'),('tao','estao')],(j['word'],tx)
  for s0,s1 in sil:
    if a<s1<b and s0<a+0.1: a=s1
    if a<s0<b and s1>b-0.08: b=s0
  out.append({'word':j['word'],'start':round(a,3),'end':round(max(b,a+0.03),3),'json':j['start']})
json.dump({'timestamps':out},open(D+'tempos_131.json','w'),ensure_ascii=False,indent=0)
for o in out: print(f"{o['word']}@{o['start']:.2f}-{o['end']:.2f}(j{o['json']:.2f})",end=' ')
