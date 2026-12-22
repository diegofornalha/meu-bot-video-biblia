# [175] gera partes/keys.js (KEYS_I: [início, fim] de cada palavra de 4+ letras e das curtas que contam) a partir do _timestamps.json da narração 176
#   (esta narração não tem _texto.txt: os tempos vêm direto do JSON)
import json,re,os,unicodedata
D=os.path.dirname(os.path.abspath(__file__))+'/'
n=lambda w: re.sub(r'[^a-z]','',unicodedata.normalize('NFD',w.lower()).encode('ascii','ignore').decode())
CURTAS={'ela','ele','nao','tu','ti','mim','fim','dar','luz','eu','vem','sai','diz','ta','te','o'}   # os pronomes citados (ela, ele, tu, ti, te, mim, eu), "dar à luz", "vem sobre ti", "sai", "diz", "o anjo"
T=json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/176_anunciacao-anjo-maria_timestamps.json'))['timestamps']
K=[[round(w['start'],2),round(w['end'],2)] for w in T if len(n(w['word']))>=4 or n(w['word']) in CURTAS]
open(D+'keys.js','w').write('// palavras-chave (regras 66/108/122/158/172): NUNCA pisca dentro de [início − 0,3; fim + 0,3] de qualquer palavra de 4+ letras e das curtas que contam\n'
  '//   ("ela", "ele", "não", "tu", "ti", "te", "mim", "eu", "fim", "dar", "luz", "vem", "sai", "diz", "tá", "o"), lidas do _timestamps.json da narração 176 (gerado por partes/gerar_keys.py)\n'
  'const KEYS_I = '+json.dumps(K,separators=(',',':'))+';\n')
print(len(K))
