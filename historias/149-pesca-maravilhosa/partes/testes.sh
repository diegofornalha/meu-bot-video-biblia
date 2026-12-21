# sh historias/149-pesca-maravilhosa/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/149-pesca-maravilhosa
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 54.0 54.4 jesus cortado
citado 51.2 51.6 citado
antebracoX 54.0 54.4 EM X
quadril 54.0 54.4 QUADRIL
fala 54.0 54.4 FALA com olhos
brilho 62.8 63.6 brilho
brilhoCorte 14.8 15.2 BRILHO salta
cabecaFora 25.0 25.4 cabeça fora
palmaVertical 54.0 54.4 PALMA VERTICAL
fatia 47.5 47.9 FATIA
maosDadas 1.0 1.4 MÃOS de
maoCabeca 60.5 60.9 na cabeça de
bracoT 54.0 54.4 BRAÇO EM T
grupoPouco 47.5 47.9 GRUPO
ceuFaixa 10.8 11.2 céu cinza
palmaBarba 54.0 54.4 PALMA de
altZero 54.0 54.4 _alt = 0
figRosto 17.0 17.4 FIGURANTE
jumpCut 31.6 31.9 JUMP CUT
surge 46.9 48.1 SURGE
citadoEscondido 51.2 51.6 CITADO jesus
bracoEnganchado 47.5 47.9 braços enganchados
translucido 47.5 47.9 TRANSLÚCIDO
tinge 53.8 54.9 COR DO ROSTO de jesus
tingeCorte 27.1 27.4 COR DO ROSTO de pedro
maoBarba 54.0 54.4 da própria cabeça
cabeca12 47.5 47.9 CABEÇAS DESENHADAS
rostoTodos 47.5 47.9 todos os cartões
objCortado 33.4 33.8 OBJETO-CHAVE
objBorda 33.4 33.8 a menos de 5%
olhar 41.0 41.3 OLHAR
sentado 21.0 21.4 SENTADO
figuraLuz 54.0 54.4 FIGURA DE LUZ
letra 54.0 54.4 TRAÇOS
maoMeio 54.0 54.6 regra 197
semSolas 44.0 44.2 sem o marcador
ajoelhaBaixo 44.0 44.2 35°
ajoelhaSalta 41.45 41.85 AJOELHA de pedro SALTA
sentadoFrente 60.5 60.9 SENTADO
cabeloMao 54.0 54.4 regra 199
maoEncosta 1.0 1.4 encostando
grupoGeralVerbo 47.5 47.9 isento como 'geral'
grupoSemAlt 47.5 47.9 sem _alt
grupoBaixo 47.5 47.9 da altura (regras 7/51)
contornoBarco 21.0 21.4 CONTORNO de o 2º barco
pesFora 21.0 21.4 os PÉS de jesus
foraSuperficie 8.0 8.4 fora da superfície
noLago 47.5 47.9 NO LAGO
medoSorri 39.0 39.4 MEDO de d4 com SORRISO
medoErgue 39.0 39.4 MEDO de d3 com o braço ERGUIDO
jesusBravo 54.0 54.4 JESUS com cara
geralReage 17.2 17.7 GERAL REAGE
geralRema 17.2 17.7 GERAL AGE
geralAjoelha 17.2 17.7 GERAL AGE
geralTitulo 55.8 56.1 GERAL no momento-título
verboSemFoco 57.0 57.3 VERBO SEM FOCO
declFalta 57.0 57.3 DECLARAÇÃO FALTANDO
maoQuadrilDentro 54.0 54.4 MÃO NO QUADRIL de jesus
maoQuadril2 53.95 54.1 MÃO NO QUADRIL de jesus
gestoReto 51.6 52.1 MÃO NO QUADRIL de jesus
maoBarriga 54.0 54.4 MÃO NA BARRIGA de jesus
bracoT474 54.0 54.4 BRAÇO EM T
keysBuraco 55.3 55.6 fora da KEYS_I
lancaLonge 30.3 30.4 LANÇA: a rede sai a 3.1%
lancaSalta 30.45 30.6 LANÇA: a rede SALTA 5.2%
lancaFlutua 30.85 31.0 LANÇA: a rede não pousou
lancaTarde 30.4 30.6 depois de "lançam"
lancaDupla 30.4 30.6 ainda DESENHADA
lancaSem 30.0 30.25 sem a rede nas mãos
aponta31 35.0 35.3 a 31.0°
apontaAtras 55.8 56.1 ATRÁS da câmera
afunda67 36.95 40.0 só caiu para 67.0%
afundaConves 39.5 39.8 convés do barco 1 abaixo
afundaSalta 38.9 39.05 SALTA 0.021 m
afundaDesfeito 49.0 49.3 AFUNDADO DESFEITO
encheEncolhe 37.45 37.6 ENCOLHEM
encheIncompleto 37.9 38.1 não ficou cheio no fim (1.00)
peixesSomem 40.6 40.9 PEIXES SUMIRAM
aosPes91 51.5 51.8 a 0.91 m
aosPesSentado 42.0 42.3 não está em pé
largaLonge 58.6 58.7 começa a cair a 3.1%
largaFlutua 58.95 59.2 não chegou ao chão (fundo a 0.05
largaFlutuaDepois 60.0 60.3 FLUTUA
largaDupla 58.7 58.9 ainda desenhada
redeDupla 32.0 32.3 REDE DUPLA
aperta49 8.66 10.0 só 0.49 m
apertaRecua 9.2 9.4 se AFASTA
apertaTela 8.66 10.0 avançou só 14.9%
apertaPoucos 8.8 9.0 só 4 do povo
apertaCamera 9.4 9.6 câmera se MOVE
apertaBeira 8.66 9.9 não chegou à BEIRA (0.36
figMeio 8.9 9.1 meio escondido
xMadeira 58.9 59.3 X DE MADEIRA
xMadeiraLim 60.0 60.3 proa do barco 2 a 2.0% da largura
arestaBarba 10.5 10.7 ARESTA de o barco
arestaBarbaLim 10.5 10.7 a 2.9% da largura da cabeça/barba/cabelo
peNaCabeca 16.5 16.7 PÉS de
peNaCabecaLim 16.5 16.7 PÉS de a3 SOBRE a cabeça de a1 (4.9%
rasgaAntes 33.1 33.4 já rasgada
rasgaPouco 33.95 34.2 não mostra o buraco
luzVisivel 54.0 54.4 LUZ à vista
L
# a partida (regras 10/38) e o jump cut entre planos (regra 78) só existem no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
r=$(TESTE=jumpCut78 TA=16.2 TB=16.7 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'regra 78' | cut -c1-150); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta TA=7.80 TB=8.66 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de jesus'); echo "partidaCurta => ${r:-NÃO FALHOU}"
# dips.mjs (regra 172 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar (o vídeo vai para o scratchpad do v150, fora do repositório)
S=/private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/v150/dips-sintetico; mkdir -p $S; ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac
