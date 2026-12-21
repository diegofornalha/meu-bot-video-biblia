# [170] gera partes/keys.js (KEYS_I: [início, fim] de cada palavra de 4+ letras e das curtas que são palavra-chave) a partir do _timestamps.json da narração 168
#   (esta narração não tem _texto.txt: os tempos vêm direto do JSON; conferidos contra o silencedetect, ver ESTADO-HANDOFF.md)
import json,re,os,unicodedata
D=os.path.dirname(os.path.abspath(__file__))+'/'
n=lambda w: re.sub(r'[^a-z]','',unicodedata.normalize('NFD',w.lower()).encode('ascii','ignore').decode())
CURTAS={'ela','ele','nao','mao','la','fim','faz','uma','dia','cá','ca','vem','eu'}   # "pega lã", "mão na roda", "abre a mão", "vem cá", "no fim", "o que ela faz", os pronomes citados
T=json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/168_livro-dos-proverbios-31-10-13-19-20-30-31_timestamps.json'))['timestamps']
K=[[round(w['start'],2),round(w['end'],2)] for w in T if len(n(w['word']))>=4 or n(w['word']) in CURTAS]
open(D+'keys.js','w').write('// palavras-chave (regras 66/108/122/158/172): NUNCA pisca dentro de [início − 0,3; fim + 0,3] de qualquer palavra de 4+ letras e das curtas que contam\n'
  '//   ("ela", "ele", "não", "mão", "lã", "fim", "faz", "uma", "dia", "vem", "cá", "eu"), lidas do _timestamps.json da narração 168 (gerado por partes/gerar_keys.py)\n'
  'const KEYS_I = '+json.dumps(K,separators=(',',':'))+';\n')
print(len(K))
