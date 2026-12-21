# sh historias/113-romanos9/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/113-romanos9
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 10.0 10.4 paulo cortado
citado 0.1 0.5 citado
antebracoX 10.0 10.4 EM X
quadril 46.2 46.6 QUADRIL
cotoveloVira 10.1 10.5 COTOVELO
piscaChave 10.5 10.7 PISCA
fala 10.0 10.4 FALA com olhos
brilho 56.9 57.6 brilho
brilhoCorte 5.8 6.5 BRILHO salta
cabecaFora 7.0 7.4 cabeça fora
palmaVertical 10.0 10.4 PALMA VERTICAL
fatia 7.0 7.4 FATIA
maosDadas 7.0 7.4 MÃOS de
maoCabeca 7.0 7.4 na cabeça de a3
bracoT 46.2 46.6 BRAÇO EM T
grupoPouco 7.0 7.4 GRUPO
ceuFaixa 7.0 7.4 céu cinza
palmaBarba 10.0 10.4 PALMA de
altZero 10.0 10.4 _alt = 0
figRosto 7.0 7.4 FIGURANTE a3 com o rosto coberto
jumpCut 4.4 4.8 JUMP CUT
maoCai 47.4 47.8 ERGUIDA cai
poseSalta 22.3 22.7 POSE salta
surge 6.0 6.6 SURGE
citadoEscondido 0.1 0.5 CITADO paulo com o rosto escondido
rostoFig 7.0 7.4 ROSTO de a3
translucido 7.0 7.4 TRANSLÚCIDO
tinge 56.9 57.8 COR DO ROSTO de paulo
tingeCorte 2.2 2.5 COR DO ROSTO de paulo
maoBarba 10.0 10.4 MÃO direita de paulo
cabeca12 7.0 7.4 CABEÇAS DESENHADAS
rostoTodos 7.0 7.4 todos os cartões
olhar 37.0 37.4 OLHAR: am2
sentado 7.0 7.4 SENTADO
figuraLuz 10.0 10.4 FIGURA DE LUZ
letra 10.0 10.4 TRAÇOS
maoMeio 46.3 46.9 regra 197
luzAntes 4.6 5.0 LUZ DIVINA fora
peitoBaixo 46.2 46.6 MÃO NO PEITO de jesus baixa
gola 46.2 46.6 GOLA
barbaPerto 10.0 10.4 MÃO esquerda de paulo
cabeloMao 29.0 29.4 regra 199
maoEncosta 7.0 7.4 encostando
bordaV10 7.0 7.4 (< 5%: nomeado
sentadoFrente 57.0 57.4 SENTADO
jesusBravo 48.0 48.4 JESUS com cara
arcoCabeca 7.0 7.4 ARCO escuro
estrelaCabeca 39.8 40.2 ESTRELA encostada
keysBuraco 18.7 19.1 KEYS_I
arcoIrisCabeca 37.2 37.6 ARCO-ÍRIS encostado
arcoForaPlano 38.0 38.4 ARCO-ÍRIS fora
arcoSalta 36.9 37.3 ARCO-ÍRIS SALTA
arcoTransl 36.9 37.3 ARCO-ÍRIS translúcido
arcoAusente 36.9 37.2 ARCO-ÍRIS AUSENTE
arcoCortado 37.0 37.4 ARCO-ÍRIS CORTADO
arcoSolto 37.0 37.4 PONTA SOLTA
separaNaLuz 26.9 27.3 ainda DENTRO
separaForaAntes 23.0 23.4 está FORA da luz
separaLuzSome 26.9 27.3 a luz SUMIU
separaLuzAnda 26.9 27.3 SAIU do lugar
separaSorri 26.9 27.3 SEPARADO: paulo SORRINDO
penaAr 1.0 1.4 PENA fora da mão
penaSolta 19.0 19.4 PENA solta no ar
gloriaDisco 36.3 36.7 GLÓRIA com o centro
gloriaFraca 36.6 37.0 GLÓRIA sem contraste
tristeSorri 21.0 21.4 TRISTEZA: paulo
luzFora 31.8 32.2 LUZ DIVINA fora
estrelaGrande 40.0 40.3 ESTRELA grande
ceuClaroEstrelas 40.0 40.3 céu CLARO
faixaMuro 7.0 7.4 FAIXA vertical
ameiaCabeca 38.2 38.6 AMEIAS da muralha
oraCinto 38.85 39.05 ORAÇÃO de a1
leiPequena 38.0 38.4 TÁBUAS DA LEI pequenas
bracoSome 10.2 10.5 SOME/APARECE
maoMesa 10.0 10.3 DENTRO da escrivaninha
maoSalta 9.9 10.1 SALTA
gloriaEstoura 36.5 36.8 GLÓRIA ESTOURADA
pupilaAlta 39.5 39.8 PUPILAS NO ALTO
maoTabuas 38.0 38.4 MÃO de anc1
maoTabuasE 38.0 38.4 MÃO esquerda de anc1
penaSoltaY 19.0 19.4 PENA solta
penaSome 9.2 9.5 PENA SOME
tinteiroOculto 9.6 9.9 TINTEIRO escondido
antebracoCoberto 10.1 10.4 ANTEBRAÇO direito de paulo COBERTO
luzVazia 15.6 15.9 LUZ SEM NINGUÉM
ceu13 36.0 36.3 CÉU do 13
ceu21 52.0 52.3 CÉU do 21
penaLonge 0.5 0.8 ESCREVER: a ponta
tabuasPedestal 38.0 38.4 TÁBUAS APOIADAS
emendaNeutra 36.5 36.6 EMENDA NEUTRA
emenda22 36.5 36.6 EMENDA NEUTRA
L
# [v114 revisão 7] o limite exato da EMENDA NEUTRA (R15b): 22 px (2,04%) acusa (acima); 21 px (1,94%) NÃO pode acusar
r=$(node ferramentas/audit-teste.mjs $H emenda21 36.5 36.6 2>&1 | grep -c 'EMENDA NEUTRA'); [ "$r" = "0" ] && echo "emenda21 => ok (não acusa: 21 px = 1,94%)" || echo "emenda21 => NÃO FALHOU (acusou 21 px: limite errado)"
# a partida (regra 38) e o jump cut com o ângulo (regra 78) só existem no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
r=$(node ferramentas/audit-teste.mjs $H abracoCabecas 34.6 35.0 2>&1 | tr '|' '\n' | grep -m1 'CABEÇAS DESENHADAS de' | cut -c1-150); echo "abracoCabecas => ${r:-NÃO FALHOU}"
r=$(TESTE=jumpCut78 TA=2.26 TB=6.04 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'JUMP CUT' | cut -c1-150); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta TA=22.40 TB=27.88 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de paulo'); echo "partidaCurta => ${r:-NÃO FALHOU}"
# dips.mjs (regra 198 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=$(mktemp -d /private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/v114/dipsXXXX); ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
# [v114 revisão 5] ceu.mjs mede também o céu NEUTRO: a rampa DIRETA dourado → azul com a linha mais neutra em max−min 24 (limite 25) PRECISA acusar; a de 25 não pode acusar
S=$(mktemp -d /private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/v114/ceuXXXX); node $H/partes/rampa.mjs $S/r24.mkv 24.5 2>/dev/null; node $H/partes/rampa.mjs $S/r25.mkv 25.5 2>/dev/null
r=$(node $H/partes/ceu.mjs $S/r24.mkv 2>&1 | grep -m1 'LINHA CINZA' | cut -c1-150); echo "ceuRampa24 => ${r:-NÃO FALHOU}"
r=$(node $H/partes/ceu.mjs $S/r25.mkv 2>&1 | grep -c 'LINHA CINZA\|CÉU CINZA'); [ "$r" = "0" ] && echo "ceuRampa25 => ok (não acusa: max−min 25)" || echo "ceuRampa25 => NÃO FALHOU (acusou a rampa de 25: limite errado)"; rm -rf $S
# [v114 revisão 5] e um céu CINZA liso (150,150,150 em cima, areia embaixo) PRECISA acusar faixa e linha cinza (a faixa agora é medida por tipo de céu)
S=$(mktemp -d /private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/v114/ceuXXXX); ffmpeg -v error -y -f lavfi -i "color=c=#969696:s=216x384:r=30:d=1" -vf "drawbox=x=0:y=230:w=216:h=154:c=#c4a470:t=fill" -c:v ffv1 $S/c.mkv
r=$(node $H/partes/ceu.mjs $S/c.mkv 2>&1 | grep -m1 'CÉU CINZA' | cut -c1-150); echo "ceuCinzaLiso => ${r:-NÃO FALHOU}"; rm -rf $S
