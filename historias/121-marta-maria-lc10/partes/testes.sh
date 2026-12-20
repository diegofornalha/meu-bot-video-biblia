# sh historias/121-marta-maria-lc10/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro);
#   as CONTRAPROVAS (esperado "-") são o mesmo defeito um passo antes do limite e NÃO podem acusar (regra 140)
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/121-marta-maria-lc10
while read n a b e; do if [ "$e" = "-" ]; then r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep "✗" | grep -v "PLANO CURTO" | cut -c1-150 | head -1); echo "$n (contraprova) => ${r:+ACUSOU: }${r:-passa (ok)}"; continue; fi; r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor\|PLANO CURTO" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 36.5 36.85 jesus cortado
citado 5.6 5.95 citado
antebracoX 27.6 27.95 EM X
quadril 46.0 46.35 QUADRIL
quadril2 46.0 46.35 QUADRIL
cotoveloVira 33.4 33.85 COTOVELO
piscaChave 8.5 8.7 PISCA
fala 36.5 36.85 FALA com olhos
brilho 49.3 50.1 brilho
brilhoCorte 6.55 7.2 BRILHO salta
cabecaFora 36.5 36.85 cabeça fora
palmaVertical 36.5 36.85 PALMA VERTICAL
fatia 40.0 40.35 FATIA
maoCabeca 8.0 8.35 na cabeça de
bracoT 46.0 46.35 BRAÇO EM T
bracoT4 46.0 46.4 BRAÇO EM T
grupoPouco 4.9 5.4 GRUPO
ceuFaixa 3.5 3.9 céu cinza
palmaBarba 36.5 36.85 PALMA de
altZero 9.0 9.35 _alt = 0
figRosto 8.0 8.35 FIGURANTE
jumpCut 41.9 42.4 JUMP CUT
maoCai 26.4 26.8 ERGUIDA cai
poseSalta 26.4 26.8 POSE salta
exprCorte 48.8 49.2 EXPRESSÃO
surge 48.8 49.6 SURGE
citadoEscondido 30.7 31.1 CITADO jesus
bracoEnganchado 3.5 3.85 braços enganchados
peitoBaixo 14.5 14.9 MÃO NO PEITO de maria baixa
rostoFig 3.5 3.85 ROSTO de d2
rostoTodos 3.5 3.85 todos os cartões
translucido 9.0 9.35 TRANSLÚCIDO
cabecas01 3.5 3.85 CABEÇAS
sumiu 30.5 30.85 jesus
camFora 30.5 30.85 x
sentadoFrente 49.3 49.65 SENTADO
chaoJesus30 36.5 36.85 SENTADO
assentoCoberto 11.5 11.85 ASSENTO
chaoBaixo 14.0 14.35 AJOELHADO
panelaSolta 19.8 20.15 panela
panelaLonge 16.0 16.35 panela
pratosSoltos 20.3 20.6 pratos
panelaPequena 16.0 16.35 OBJETO-CHAVE
pratosPequenos 19.8 20.15 OBJETO-CHAVE
tretaDedo 27.6 27.95 DEDO
tretaRaiva 27.6 27.95 marta
tretaMao 27.6 27.95 marta
jesusBravo 44.0 44.35 jesus
jesusPalma 36.5 36.85 CONCHA
grupoSem 4.9 5.4 GRUPO
sentadoBaixo 36.5 36.85 SENTADO
olharNao 31.9 32.6 OLHAR
olharNaoMaria 8.2 8.7 OLHAR
ombro10 30.5 30.85 OMBRO
maoMeio7 46.0 46.5 regra 197
maoBarba29 36.5 36.85 regra 199
tinge 46.8 47.3 COR DO ROSTO de marta
tingeCorte 48.8 49.2 COR DO ROSTO de marta
aresta19 1.0 1.35 regra 109
quadril1 46.0 46.35 -
bracoT3 46.0 46.4 -
maoMeio6 46.0 46.5 -
maoBarba31 36.5 36.85 -
aresta22 1.0 1.35 -
L
