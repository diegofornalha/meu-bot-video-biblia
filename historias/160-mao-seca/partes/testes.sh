# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro). Os herdados de 128/133/137/139/148/150 REMAPEADOS para os
#   planos da 160 (partes/gerar_teste160.py: o HOMEM sozinho e parado no 02, depois de 6,3 s; o corte com a MESMA pessoa dos dois lados: 09 → 10, Jesus, 25,48 s; a mão no
#   peito SEM a checagem ligada no 18 antes de 45,06; os dois lado a lado no 11; o glow no chão no 17; o glow duro na parede do 20; a raiva do homem no 07; o VC no 09 e o OL
#   no 14, de Jesus; o SF no rosto de Jesus no 04); os [160] no fim (cada regra nova com o caso no LIMITE EXATO). Retirados por falta de cena (as regras ficam na AUDIT): a luz
#   atrás de quem ora (L1: luzMente — aqui a luz de Deus é a coluna sobre a mão, LM), o "vira a cara indignado" (viraRosto), o TU de 150 (aqui VE), ZB, PZ, AC e MD
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/160-mao-seca $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 6.6 7.0 cortado
citado 0 0.6 citado
antebracoX 6.6 7.0 EM X
bracosX 6.6 7.0 BRAÇOS EM X
quadril 6.6 7.2 QUADRIL
piscaChave 0.1 0.3 PISCA
fala 6.6 7.0 fala(
brilho 6.4 7.2 brilho
brilhoCorte 8.0 8.5 BRILHO salta
cabecaFora 6.6 7.0 cabeça fora
fatia 6.6 7.1 FATIA
cabecas 6.6 7.1 CABEÇAS DESENHADAS
translucido 6.6 7.1 TRANSLÚCIDO
tinge 6.4 7.0 COR DO ROSTO de seco
tingeCorte 25.28 25.68 COR DO ROSTO de jesus
jumpCut 25.28 25.68 JUMP CUT
exprCorte 25.28 25.68 EXPRESSÃO
olhosCorte 25.28 25.68 OLHOS de jesus
olhoCorte 25.28 25.68 OLHO DESENHADO de jesus
poseSalta 25.08 25.68 ERGUIDA cai
maoBarba 6.6 7.0 própria cabeça
maoBarbaAberto 6.6 7.1 de seco a 3.0% do contorno
maoMeio 6.6 7.3 no meio
brilhoLonge 45.0 45.4 longe dele
sentado 6.6 7.0 SENTADO
ajoelhadoFora 6.6 7.0 AJOELHADO fora
luzFrente 45.0 45.4 LUZ NA FRENTE
raiva 6.6 7.0 raiva
figuraLuz 6.6 7.0 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 6.6 7.0 apontado
poseSalta61 25.08 25.68 ERGUIDA cai
jumpCut14 25.28 25.68 JUMP CUT
jumpCutAngulo 25.28 25.68 mesmo ângulo
jumpCutAnguloLimite 25.28 25.68 mesmo ângulo
arestaCenario 6.6 7.0 ARESTA de cenário
arestaDentro 6.6 7.0 ARESTA de cenário vertical
arestaMeioEscondida 6.6 7.0 ARESTA de cenário vertical
arestaHorizontal 6.6 7.0 ARESTA de cenário horizontal
poseSaltaBaixa 25.08 25.68 POSE salta
maoPeito 44.65 45.0 MÃO NO PEITO de seco
maoPeitoLimite 44.65 45.0 MÃO NO PEITO de seco
bracoMenor 6.6 7.0 BRAÇO em "<"
bracoMenorLimite 6.6 7.0 BRAÇO em "<"
copaCabeca 6.6 7.0 COPA de arbusto atrás da cabeça de seco
copaCabecaLimite 6.6 7.0 COPA de arbusto atrás da cabeça de seco
maoSalta 6.5 6.9 SALTA
maoSaltaLimite 6.5 6.9 SALTA
bracosW 6.6 7.0 BRAÇOS EM W
bracosWLimite 6.6 7.0 BRAÇOS EM W
punhosW 6.6 7.0 PUNHOS ALTOS EM W
punhosWLimite 6.5 6.8 PUNHOS ALTOS EM W
punhosJuntos 6.6 7.0 PUNHOS JUNTOS
punhosJuntosLimite 6.6 7.0 PUNHOS JUNTOS
darOmbros 44.65 45.0 palma para cima no QUADRIL
darOmbrosLimite 6.6 7.0 palma para cima no QUADRIL
darOmbros2Limite 6.6 7.0 DUAS palmas
maosDadas 29.6 30.0 de mãos dadas
glowChao 42.4 42.6 GLOW CORTADO NO CHÃO
glowChaoLimite 42.4 42.6 GLOW CORTADO NO CHÃO: degrau de 8
naoCinto 6.6 7.1 PALMA DO NÃO no CINTO: seco
naoCintoLimite 6.45 7.1 PALMA DO NÃO no CINTO: seco com a palma aberta e o punho abaixo de v 540 por 7 quadros (> 6
glowDuro 50.5 50.9 GLOW COM BORDA DURA
glowDuroLimite 50.5 50.9 GLOW COM BORDA DURA: a peça 'q' salta 12.
raivaFilho 20.5 20.9 RAIVA no rosto de seco
peleServo 6.6 7.0 PELE de servo fora da faixa
peleServoLimite 6.6 7.0 PELE de servo fora da faixa (-30.
jesusSorri 24.0 24.4 EXPRESSÃO de jesus proibida
jesusCalmo 26.5 26.9 EXPRESSÃO de jesus proibida
naoOi 6.6 6.8 PALMA "OI": a palma de pé de seco
naoOiLimite 6.6 6.8 PALMA "OI": a palma de pé de seco 30.0
cruzaOutro 6.6 7.0 BRAÇOS CRUZADOS em seco
peleSac 6.6 7.0 PELE de sac fora da faixa
peleSacLimite 6.6 7.0 PELE de sac fora da faixa (-30.
grupoEscuro 6.6 7.0 PELE: os humildes
grupoEscuroLimite 6.6 7.0 PELE: os humildes 10.
grupoClaro 6.6 7.0 mais escuro que o grupo familia
grupoClaroLimite 6.6 7.0 mais escuro que o grupo familia
semSacEscuro 6.6 7.0 nenhum sacerdote abaixo
semSacEscuroLimite 6.6 7.0 nenhum sacerdote abaixo
semHumClaro 6.6 7.0 nenhum humilde acima
semHumClaroLimite 6.6 7.0 nenhum humilde acima
peleMau 6.6 6.8 PELE de mau fora da faixa
peleMauLimite 6.6 6.8 PELE de mau fora da faixa (-30.
viraNao 23.55 24.8 VIRA A CARA: jesus não vira para o alvo
viraLimite 23.55 24.8 VIRA A CARA: jesus não vira para o alvo (look·dir 0.299
viraJa 23.55 24.8 VIRA A CARA: jesus já começa olhando
viraJaLimite 23.55 24.8 VIRA A CARA: jesus já começa olhando para o lado do alvo (look·dir 0.001
olhaNao 35.5 36.9 OLHA: jesus não vira para o alvo
olhaLimite 35.5 36.9 OLHA: jesus não vira para o alvo (look·dir 0.299
olhaJaLimite 35.5 36.9 OLHA: jesus já começa olhando para o lado do alvo (look·dir 0.001
sofre 13.0 13.2 SOFRIMENTO no rosto de jesus ('chora'
sofreLimite 13.0 13.2 SOFRIMENTO no rosto de jesus ('abatido'
peleFar 8.5 8.7 PELE de far2 mais escura que a faixa
peleFarLimite 8.5 8.7 PELE de far2 mais escura que a faixa (-30.
grupoFar 8.5 8.7 PELE: o grupo dos fariseus e do herodiano mais escuro
grupoFarLimite 8.5 8.7 PELE: o grupo dos fariseus e do herodiano mais escuro que os outros (-10.
verDentro 18.4 18.6 VOCÊ: a palma de jesus não sai para o lado
verLimite 18.4 18.6 VOCÊ: a palma de jesus não sai para o lado (o punho 29.99
verSemConcha 18.4 18.6 VOCÊ: jesus sem a palma em concha
verLado 18.4 18.6 VOCÊ: a palma de jesus vai para o lado OPOSTO
secaAberta 6.6 6.8 MÃO SECA de seco não está fechada antes da cura (maoSeca 0.000
secaLimite 6.6 6.8 MÃO SECA de seco não está fechada antes da cura (maoSeca 0.999
secaPalma 6.6 6.8 MÃO SECA de seco não está fechada antes da cura (maoSeca 1.000, aberta
secaVolta 58.4 58.6 MÃO SECA de seco volta depois da cura
estendeCurto 45.7 46.0 ESTENDE: a mão de seco não chega estendida
estendeLimite 45.7 46.0 ESTENDE: a mão de seco não chega estendida (o punho 199.99
estendeJa 44.7 45.0 ESTENDE: seco já começa com a mão estendida
estendeJaLimite 44.7 45.0 ESTENDE: seco já começa com a mão estendida (60.01
luzLonge 46.6 46.9 LUZ no insert: a ponta da coluna longe da mão
luzLongeLimite 46.6 46.9 LUZ no insert: a ponta da coluna longe da mão (3.01%
luzDentro 46.6 46.9 LUZ no insert: a coluna nasce DENTRO do quadro
luzDentroLimite 46.6 46.9 LUZ no insert: a coluna nasce DENTRO do quadro (o topo em 0.001
abreAntes 46.75 46.9 LUZ no insert: a mão abre antes da luz chegar (kd 0.900
abreAntesLimite 46.75 46.9 LUZ no insert: a mão abre antes da luz chegar (kd 0.998
abreNao 47.5 47.8 ABRE no insert: a mão não se abre inteira (0.5000
abreLimite 47.5 47.8 ABRE no insert: a mão não se abre inteira (0.9989
abreRosto 49.9 50.3 ALEGRA: o rosto de seco não se alegra
duasUma 49.2 49.45 DUAS MÃOS no insert: as duas não estão abertas
duasAlturaLimite 49.2 49.45 DUAS MÃOS no insert: alturas diferentes (20.01
duasSimLimite 49.2 49.45 DUAS MÃOS no insert: fora do espelho (30.01
saemPouco 54.6 54.74 SAEM: far1 anda só
saemLimite 54.6 54.74 SAEM: far2 anda só 33.33%
secaInsAberta 5.5 5.8 MÃO SECA no insert: a mão não está seca (curl 0.000
secaInsLimite 5.5 5.8 MÃO SECA no insert: a mão não está seca (curl 0.998
secaInsIgual 5.5 5.8 MÃO SECA no insert: a seca com
secaInsRazaoLimite 5.5 5.8 MÃO SECA no insert: a seca com 0.8501
insPequena 5.5 5.8 INSERT: a mão esquerda (a seca) com
insPequenaLimite 5.5 5.8 INSERT: a mão esquerda (a seca) com 14.990%
insBorda 47.4 47.7 INSERT: a mão esquerda (a seca) a
insBordaLimite 47.4 47.7 INSERT: a mão esquerda (a seca) a 4.999%
duasTamLimite 49.2 49.45 DUAS MÃOS no insert: tamanhos diferentes (0.0301
duasAltura 49.2 49.45 DUAS MÃOS no insert: alturas diferentes
duasSim 49.2 49.45 DUAS MÃOS no insert: fora do espelho
duasTam 49.2 49.45 DUAS MÃOS no insert: tamanhos diferentes
travPouco 20.6 20.68 TRAVESSIA: seco atravessa só
travLimite 20.6 20.68 TRAVESSIA: seco atravessa só 33.33%
travSozinho 19.7 19.9 TRAVESSIA: jesus não está inteiro
travSozinhoB 20.8 21.0 TRAVESSIA: far2 não está inteiro
portaFora 52.2 52.4 PORTA: o montante da porta fora do quadro
portaLimite 52.2 52.4 PORTA: o montante da porta fora do quadro (-0.0001
perfilNao 54.2 54.4 SAEM de frente: far1 anda sem o perfil
citaIns 5.5 5.8 CITADO seco: a mão dele não está no insert
cochichoLonge 55.0 55.3 COCHICHO longe
cochichoLimite 55.0 55.3 COCHICHO longe: os rostos a 1.30
L
# o mesmo da N2 com 6 quadros (naoCinto6) NÃO pode acusar (a conta é UMA por quadro)
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/160-mao-seca naoCinto6 6.45 7.1 2>&1 | grep -c "PALMA DO NÃO no CINTO"); echo "naoCinto6 (precisa 0) => $r"
