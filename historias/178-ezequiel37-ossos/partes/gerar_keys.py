# python3 partes/gerar_keys.py → partes/keys.js e partes/palavras.json (KEYS_I e FALA_W da narração 179_ezequiel-ossos-secos, do _timestamps.json do áudio)
#   (os tempos do JSON conferem com o silencedetect: 1,27–1,52 / 9,19–9,65 / 12,96–13,47 / 31,28–31,82 … caem nos vãos entre as palavras)
import json,re,os
D=os.path.dirname(os.path.abspath(__file__))+'/'
A=os.path.expanduser('~/Desktop/vídeos/audio/batepapo/179_ezequiel-ossos-secos_timestamps.json')
P=[(w['word'],w['start'],w['end']) for w in json.load(open(A))['timestamps']]
K=[];F=[]
for w,a,b in P:
  n=len(re.sub(r'[^\wÀ-ú]','',w)); a,b=round(a+0.001,3),round(b+0.001,3)
  F.append([a,b,n])
  if n>=2: K.append([a,b])
o='// [127 · W13] KEYS_I com TODAS as palavras de 2+ letras da fala (sem buraco: a última também é chave, regra 187), do _timestamps.json da narração 179\n'
o+='const KEYS_I = '+json.dumps(K,separators=(',',':'))+';\n'
o+='const FALA_W = '+json.dumps(F,separators=(',',':'))+';\n'
open(D+'keys.js','w').write(o)
json.dump([[w,a,b] for w,a,b in P],open(D+'palavras.json','w'),ensure_ascii=False)
print(len(K),len(F))
