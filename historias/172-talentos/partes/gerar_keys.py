# python3 partes/gerar_keys.py → partes/keys.js e partes/palavras.json (KEYS_I e FALA_W da narração 170_mateus-25-14-30, 76,08 s)
#   [v174 r2] os tempos vêm do JSON OFICIAL (audio/batepapo/170_mateus-25-14-30_timestamps.json): o revisor mostrou pela energia do áudio que os do Whisper
#   (partes/tempos_172.json, corrigir_tempos.py, guardados só como histórico) atrasavam até 0,36 s ("dois" 13,72, "vamos" 32,64, "muito" 39,28, "mais dois" 24,16)
import json,re,os
D=os.path.dirname(os.path.abspath(__file__))+'/'
P=[(w['word'],w['start'],w['end']) for w in json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/170_mateus-25-14-30_timestamps.json'))['timestamps']]
K=[];F=[]
for w,a,b in P:
  n=len(re.sub(r'[^\wÀ-ú]','',w)); a,b=round(a+0.001,3),round(b+0.001,3)
  F.append([a,b,n])
  if n>=2: K.append([a,b])
o='// [172 · W13] KEYS_I com TODAS as palavras de 2+ letras da fala (sem buraco: a última também é chave, regra 187), dos tempos OFICIAIS (170_mateus-25-14-30_timestamps.json, conferidos pela energia do áudio)\n'
o+='const KEYS_I = '+json.dumps(K,separators=(',',':'))+';\n'
o+='const FALA_W = '+json.dumps(F,separators=(',',':'))+';\n'
open(D+'keys.js','w').write(o)
json.dump([[w,a,b] for w,a,b in P],open(D+'palavras.json','w'),ensure_ascii=False)
print(len(K),len(F))
