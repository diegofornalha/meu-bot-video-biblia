# sh historias/135-viuva-naim/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
#   planos usados: 04 (Jesus de perto, 11,50–11,90), 14 (Pedro e d3, 42,00–42,30), 09 (Jesus de perto, 25,00–25,60), 17 (o fim) e o corte 10 → 11 (33,10),
#   e os planos próprios de cada regra nova de 135 (V1–V9, B1/B2/B2b de 127)
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/135-viuva-naim
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 11.50 11.90 jesus cortado
citado 0.10 0.50 citado
antebracoX 11.50 11.90 EM X
quadril 11.50 11.90 QUADRIL
cotoveloVira 25.00 25.60 COTOVELO
piscaChave 11.50 11.70 PISCA
fala 11.50 11.90 FALA com olhos
brilho 51.00 51.80 brilho
brilhoCorte 14.20 14.90 BRILHO salta
cabecaFora 34.00 34.30 cabeça fora
palmaVertical 11.50 11.90 PALMA VERTICAL
fatia 42.00 42.25 FATIA
maosDadas 42.00 42.25 MÃOS de
maoCabeca 42.00 42.25 na cabeça de
bracoT 11.50 11.90 BRAÇO EM T
grupoPouco 37.00 37.25 GRUPO
ceuFaixa 11.50 11.90 céu cinza
palmaBarba 11.50 11.90 PALMA de
altZero 11.50 11.90 _alt = 0
figRosto 42.00 42.25 FIGURANTE d3
jumpCut 33.00 33.50 JUMP CUT
maoCai 32.80 33.40 ERGUIDA cai
poseSalta 33.00 33.40 mão direita de jesus anda 85 px
surge 33.00 33.50 SURGE
citadoEscondido 4.50 4.90 CITADO viuva
bracoEnganchado 42.00 42.25 braços enganchados
peitoBaixo 25.00 25.50 MÃO NO PEITO de jesus baixa
rostoFig 42.00 42.25 ROSTO de d3
translucido 42.00 42.25 TRANSLÚCIDO
tinge 51.00 51.90 COR DO ROSTO de viuva
tingeCorte 10.40 10.75 COR DO ROSTO de jesus
maoBarba 11.50 11.90 da própria cabeça
cabeca12 42.00 42.25 CABEÇAS DESENHADAS
rostoTodos 42.00 42.25 todos os cartões
olhar 15.40 15.70 OLHAR
naoSemPalma 11.50 11.80 sem a palma
naoPsiu 11.50 11.80 perto da cabeça
olhoCorte 28.80 28.95 OLHO DESENHADO de jesus
olhoSobrancelha 17.85 18.00 OLHO DESENHADO de viuva
sentado 42.00 42.25 SENTADO
figuraLuz 11.50 11.90 FIGURA DE LUZ
letra 11.50 11.90 TRAÇOS
maoMeio 11.58 12.10 regra 197
gotaAntes 25.00 25.40 antes da concha
luzAntes 42.00 42.30 LUZ DIVINA fora
luzCedo 28.80 28.95 LUZ DIVINA fora
bebeVinho 42.00 42.25 BEBE o vinho
rubor 42.00 42.25 CORADO
caliceAlto 42.00 42.25 CÁLICE de pedro acima
semJato 42.00 42.25 FONTE sem
jatoLonge 42.00 42.25 JATO não termina
jatoSemConcha 42.00 42.25 CONCHA
bebeLonge 42.00 42.25 BEBER: a mão de pedro longe
bebeSeco 42.00 42.25 sem ÁGUA
gotaRosto 42.00 42.25 GOTA d'água no rosto
vendMoeda 42.00 42.25 VENDEDOR com as moedas
moedaSome 42.00 42.25 MOEDAS sumiram
semRecusa 42.00 42.25 RECUSA sem a palma
naoQueixo 42.00 42.25 QUEIXO
cestoCheio 42.00 42.25 CESTO VAZIO fora
cestoSorri 42.00 42.25 CESTO VAZIO com sorriso
ouveVira 42.00 42.40 OUVIR: pedro não olha
ouveReto 42.00 42.40 OUVIR: pedro sem erguer
almaSem 51.10 51.40 ALMA: o brilho
almaFrente 51.10 51.40 BRILHO DA ALMA
comeLonge 42.00 42.25 COME: o pão
semMordida 42.00 42.25 sem a MORDIDA
moedaDupla 42.00 42.25 MOEDAS em dois donos
gotasReta 25.00 25.40 FILA RETA
barbaPerto 42.00 42.25 contorno da própria cabeça
gola 25.00 25.50 GOLA
keysBuraco 27.30 27.60 fora da KEYS_I
gotaDisco 25.00 25.40 DISCO
bocaAntiga 42.00 42.25 contorno da própria cabeça
migalhaBoca 41.90 42.30 MIGALHAS caindo
arestaTorre 0.00 2.50 ARESTA
muroPonta 36.20 36.50 ARESTA
paoQueixo 42.00 42.25 encosta no queixo
semSolas 42.00 42.40 sem o marcador
ajoelhaBaixo 42.00 42.40 35°
ajoelhaSalta 42.00 42.40 AJOELHA de pedro SALTA
sentadoFrente 51.00 51.40 SENTADO
bordaV10 42.00 42.25 (< 5%: nomeado
borda04 42.00 42.25 (< 5%: nomeado
cabeloMao 11.50 11.90 regra 199
maoEncosta 42.00 42.25 encostando
arestaPorta 42.00 42.40 ARESTA
jesusBravo 26.00 26.40 JESUS com cara
arcoCabeca 25.00 25.30 ARCO escuro
luzFraca 25.00 25.30 LUZ DO PAI fraca
luzHaloDentro 25.00 25.30 LUZ DO PAI fraca no halo
luzDois 25.00 25.30 LUZ DO PAI também
pedraCabeca 11.50 11.80 PEDRA rente
serioSorri 11.50 11.80 SÉRIO
cotoveloDentro 42.10 42.40 COTOVELO PARA DENTRO
ameiaRente 42.00 42.30 AMEIAS do muro rentes
medo 42.00 42.25 MEDO
bracoMenor 11.50 12.10 BRAÇO em "<"
bracoMenorLimite 11.50 12.10 BRAÇO em "<"
copaCabeca 42.00 42.40 COPA de arbusto atrás da cabeça de pedro
copaCabecaLimite 42.00 42.40 COPA de arbusto atrás da cabeça de pedro
maoPeito 42.00 42.30 MÃO NO PEITO de pedro
maoPeitoLimite 42.00 42.30 MÃO NO PEITO de pedro
costas 0.50 1.00 DE COSTAS
costasLimite 0.50 1.00 DE COSTAS
contraMao 8.00 8.40 CONTRÁRIO
segueFrente 51.00 51.40 SEGUIR: viuva
ombros 11.50 11.90 DUAS palmas
ombros1 11.50 11.90 palma para cima no QUADRIL
maoLonge 42.00 42.30 longe do braço
maoAlta 42.00 42.30 alta demais
bracoEsticado 42.00 42.30 ESTICADO
maoSalta135 25.40 25.70 MÃO esquerda de jesus SALTA 5.1%
bracosW135 11.50 11.80 BRAÇOS EM W: jesus
punhosW135 11.50 11.90 PUNHOS ALTOS EM W: jesus
varaSolta 13.00 13.30 PADIOLA: a mão de am2 a 2.6%
varaSemCarregador 13.00 13.30 PADIOLA: a ponta da vara na tela sem o carregador am2
padiolaSalta 15.90 16.10 PADIOLA SALTA 5.2%
jovemOlhoCedo 29.00 29.30 JOVEM: os olhos abertos antes
jovemFechado 29.70 30.00 JOVEM: os olhos ainda fechados
jovemSentaCedo 30.00 30.30 levanta o tronco antes de "senta" (th -1.38)
jovemMedo 31.50 31.70 JOVEM com a cara 'medo'
luzFraca135 30.00 30.30 quase invisível (ganho 39 < 40)
encostaLonge 22.00 22.30 ENCOSTA: a mão de jesus a 3.2%
padiolaAnda 30.50 30.80 PADIOLA anda depois
maosSoltas 47.50 47.80 MÃOS DADAS viuva–jovem
correDevagar 44.00 44.30 NOTÍCIA: a3 anda a 0.78
cameraCorre 44.00 44.30 NOTÍCIA: a câmera (0.92
temorMedo 37.00 37.25 TEMOR: pedro com a cara 'medo'
temorRiso 39.50 39.75 TEMOR: a1 com a cara 'alegre'
cabecaJovemLimite 31.50 31.80 CABEÇA DO JOVEM
sentaPouco 31.50 31.80 sobe só
sentaPequeno 31.50 31.80 ocupa só
esquifeBorda 13.00 13.30 ESQUIFE NÃO INTEIRO
barraTronco 13.00 13.30 BARRA da padiola
encostaMeia 22.00 22.30 à vista (< 80%
encostaPouca 22.00 22.30 quase escondida
cabecaSobre 42.00 42.25 CABEÇA SOBRE CABEÇA: d3
ruaVazia 51.00 51.30 RUA VAZIA: velho
ruaBorda 51.00 51.30 cortado pela borda
jovemSalta 33.00 33.30 POSE do jovem salta
L
# a partida (regra 38) e o jump cut entre planos (regra 78) só existem no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
r=$(TESTE=jumpCut78 TA=32.50 TB=34.00 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'regra 78' | cut -c1-170); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta TA=49.80 TB=53.35 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de d4'); echo "partidaCurta => ${r:-NÃO FALHOU}"
# dips.mjs (regra 172 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=$(mktemp -d /private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/v136/dips.XXXX); ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; case "$S" in /private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/v136/dips.*) rm -rf "$S";; esac
