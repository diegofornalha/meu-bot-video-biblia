# python3 partes/gerar_keys.py → partes/keys.js e partes/palavras.json (KEYS_I e FALA_W da narração 140_carta-de-sao-paulo-aos-filipenses-1-20c-24-27a, 56,21 s)
#   [143] os tempos vêm de partes/tempos_143.json (o JSON original vinha deslocado até ~0,6 s em algumas palavras: refeito com whisper.cpp + silencedetect em partes/corrigir_tempos.py)
import json,re,os
D=os.path.dirname(os.path.abspath(__file__))+'/'
P=[(w['word'],w['start'],w['end']) for w in json.load(open(D+'tempos_143.json'))['timestamps']]
K=[];F=[]
for w,a,b in P:
  n=len(re.sub(r'[^\wÀ-ú]','',w)); a,b=round(a+0.001,3),round(b+0.001,3)
  F.append([a,b,n])
  if n>=2: K.append([a,b])
o='// [143 · W13] KEYS_I com TODAS as palavras de 2+ letras da fala (sem buraco: a última também é chave, regra 187), dos tempos CONFERIDOS (partes/tempos_143.json)\n'
o+='const KEYS_I = '+json.dumps(K,separators=(',',':'))+';\n'
o+='const FALA_W = '+json.dumps(F,separators=(',',':'))+';\n'
open(D+'keys.js','w').write(o)
json.dump([[w,a,b] for w,a,b in P],open(D+'palavras.json','w'),ensure_ascii=False)
print(len(K),len(F))
