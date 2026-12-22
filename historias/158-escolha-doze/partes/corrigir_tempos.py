# [158] tempos CONFERIDOS de 157_escolha-dos-doze-apostolos (71,26 s). O JSON da narração e o whisper.cpp (ggml-medium, partes/whisper_medium.json) DISCORDAM em
#   vários trechos (o whisper atrasa até ~0,6 s na lista dos nomes; o JSON adianta "some" e "orar"). A âncora objetiva é o SILÊNCIO medido no áudio
#   (silencedetect −35 dB, 0,12 s: partes/silencios.txt): cada trecho de fala entre dois silêncios recebe as palavras dele (a divisão abaixo, conferida
#   com as duas fontes e com a pontuação do texto: a pausa cai na vírgula/ponto, nunca no meio de "olha pra | simão" ou "chamando | um"), e dentro do
#   trecho o tempo se reparte pelo PESO de cada palavra (letras + 1,5). Erro esperado ≤ ~0,15 s dentro de trechos curtos.
#   python3 partes/corrigir_tempos.py  → partes/tempos_158.json
import json, re, os, unicodedata
D = os.path.dirname(os.path.abspath(__file__)) + '/'
J = json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/157_escolha-dos-doze-apostolos_timestamps.json'))['timestamps']
sil = [tuple(map(float, l.split())) for l in open(D + 'silencios.txt') if l.strip()]
blocos = []; a = 0.0
for s0, s1 in sil: blocos.append((a, s0)); a = s1
# quantas palavras do texto em cada trecho de fala (na ordem); o 1º trecho começa no início da voz (0,03: o whisper)
N = [8, 2, 4, 6, 7, 4, 2, 1, 1, 3, 6, 5, 1, 2, 2, 5, 4, 2, 3, 1, 7, 6, 2, 4, 1, 4, 4, 5, 3, 3, 1, 1, 1, 1, 1, 1, 1, 4, 2, 4, 3, 4, 3, 1, 5, 6, 8, 4, 4, 5, 2, 2]
assert sum(N) == len(J), (sum(N), len(J))
assert len(N) <= len(blocos), (len(N), len(blocos))
letras = lambda w: len(re.sub(r'[^a-z]', '', unicodedata.normalize('NFD', w.lower()).encode('ascii', 'ignore').decode()))
res = []; i = 0
for bi, n in enumerate(N):
  a, b = blocos[bi]
  if bi == 0: a = 0.03
  ws = J[i:i + n]; i += n
  pes = [letras(w['word']) + 1.5 for w in ws]; tot = sum(pes); t = a
  for w, p in zip(ws, pes):
    d = (b - a) * p / tot; res.append({'word': w['word'], 'start': round(t, 3), 'end': round(t + d, 3)}); t += d
json.dump({'timestamps': res}, open(D + 'tempos_158.json', 'w'), ensure_ascii=False, indent=0)
for o, j in zip(res, J): print(f"{o['word']}@{o['start']:.2f}-{o['end']:.2f}(j{j['start']:.2f})", end=' ')
print()
