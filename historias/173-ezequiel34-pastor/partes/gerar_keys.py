# python3 partes/gerar_keys.py → partes/keys.js e partes/palavras.json (KEYS_I e FALA_W da narração 173_profecia-de-ezequiel-34-11-12-15-17)
#   [173] os tempos do JSON conferidos com o silencedetect (-35 dB, 0,12 s: partes/silencios.txt): cada pausa cai entre duas palavras (os inícios batem; alguns fins
#   do JSON se esticam até a pausa seguinte, o que só aumenta a proteção da palavra)
import json,re,os
D=os.path.dirname(os.path.abspath(__file__))+'/'
P=[(w['word'],w['start'],w['end']) for w in json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/173_profecia-de-ezequiel-34-11-12-15-17_timestamps.json'))['timestamps']]
K=[];F=[]
for w,a,b in P:
  n=len(re.sub(r'[^\wÀ-ú]','',w)); a,b=round(a+0.001,3),round(b+0.001,3)
  F.append([a,b,n])
  if n>=2: K.append([a,b])
o='// [173 · W13] KEYS_I com TODAS as palavras de 2+ letras da fala (sem buraco: a última também é chave, regra 187), do JSON da narração 173 (conferido com o silencedetect)\n'
o+='const KEYS_I = '+json.dumps(K,separators=(',',':'))+';\n'
o+='const FALA_W = '+json.dumps(F,separators=(',',':'))+';\n'
open(D+'keys.js','w').write(o)
json.dump([[w,a,b] for w,a,b in P],open(D+'palavras.json','w'),ensure_ascii=False)
print(len(K),len(F))
