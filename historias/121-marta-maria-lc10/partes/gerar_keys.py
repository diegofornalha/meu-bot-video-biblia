# [121] gera partes/keys.js (KEYS_I: [início, fim] de cada palavra de 4+ letras e das curtas que são palavra-chave) a partir de partes/tempos_121.json
import json,re,os,unicodedata
D=os.path.dirname(os.path.abspath(__file__))+'/'
n=lambda w: re.sub(r'[^a-z]','',unicodedata.normalize('NFD',w.lower()).encode('ascii','ignore').decode())
CURTAS={'pes','ve','so','ar','faz','ela','ele','nao','uma'}   # "aos pés", "vê", "uma só", "no ar", "faz", os pronomes citados
T=json.load(open(D+'tempos_121.json'))['timestamps']
K=[[round(w['start'],2),round(w['end'],2)] for w in T if len(n(w['word']))>=4 or n(w['word']) in CURTAS]
open(D+'keys.js','w').write('// palavras-chave (regras 66/108/122/158/172): NUNCA pisca dentro de [início − 0,3; fim + 0,3] de qualquer palavra de 4+ letras e das curtas que contam\n'
  '//   ("pés", "vê", "só", "ar", "faz", "ela", "ele", "não", "uma"), lidas de partes/tempos_121.json (gerado por partes/gerar_keys.py)\n'
  'const KEYS_I = '+json.dumps(K,separators=(',',':'))+';\n')
print(len(K))
