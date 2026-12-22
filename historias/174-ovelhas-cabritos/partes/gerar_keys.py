# python3 partes/gerar_keys.py → partes/keys.js e partes/palavras.json (KEYS_I e FALA_W da narração 174_mateus-25-31-46, 66,64 s)
#   [174] os tempos vêm de partes/tempos_174.json (partes/corrigir_tempos.py: o fim da palavra antes de cada pausa no início da pausa)
import json,re,os
D=os.path.dirname(os.path.abspath(__file__))+'/'
P=[(w['word'],w['start'],w['end']) for w in json.load(open(D+'tempos_174.json'))['timestamps']]
K=[];F=[]
for w,a,b in P:
  n=len(re.sub(r'[^\wÀ-ú]','',w)); a,b=round(a+0.001,3),round(b+0.001,3)
  F.append([a,b,n])
  if n>=2: K.append([a,b])
o='// [174 · W13] KEYS_I com TODAS as palavras de 2+ letras da fala (sem buraco: a última também é chave, regra 187), dos tempos CONFERIDOS (partes/tempos_174.json)\n'
o+='const KEYS_I = '+json.dumps(K,separators=(',',':'))+';\n'
o+='const FALA_W = '+json.dumps(F,separators=(',',':'))+';\n'
open(D+'keys.js','w').write(o)
json.dump([[w,a,b] for w,a,b in P],open(D+'palavras.json','w'),ensure_ascii=False)
print(len(K),len(F))
