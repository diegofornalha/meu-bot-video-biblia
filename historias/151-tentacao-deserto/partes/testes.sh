# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro). Os herdados de 128/133/137/139/145 REMAPEADOS
#   para os planos da 151 (Jesus sozinho de corpo inteiro no 03; o corte com a MESMA pessoa dos dois lados: 20 → 21, Jesus, 60,22 s; a palma do não no 07; o glow
#   duro no 06; a copa atrás da cabeça no 03; a coluna de luz (FX) no 17; o "longe" no 16; a travessia no 02; as mãos dadas no 19); os [151] no fim (cada regra nova
#   com um caso grosseiro e o caso no LIMITE EXATO). Retirados por falta de cena: os de Natanael/Filipe (levanta*, corre*, pele*, desconfiado*, chaveSemEspanto,
#   reverencia*, confissao*, natanaelFecha, filipeSorri, raivaNatanael), a figueira-objeto do 01 (figueira*), os anjos do céu aberto de 145 (anjo*, anjos*,
#   desceLimite) e os já retirados na 145. naoCinto6 (6 quadros) roda à parte e NÃO pode acusar.
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/151-tentacao-deserto $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 5.0 5.4 cortado
citado 0 0.6 citado
antebracoX 5.0 5.4 EM X
bracosX 5.0 5.4 BRAÇOS EM X
quadril 5.0 5.6 QUADRIL
piscaChave 0.1 0.3 PISCA
fala 5.0 5.4 fala(
brilho 4.8 5.6 brilho
brilhoCorte 8.4 8.9 BRILHO salta
cabecaFora 5.0 5.4 cabeça fora
fatia 5.0 5.5 FATIA
cabecas 5.0 5.5 CABEÇAS DESENHADAS
translucido 5.0 5.5 TRANSLÚCIDO
tinge 5.0 5.6 COR DO ROSTO de jesus
tingeCorte 59.87 60.37 COR DO ROSTO de jesus
jumpCut 59.87 60.37 JUMP CUT
exprCorte 59.87 60.37 EXPRESSÃO
olhosCorte 59.87 60.37 OLHOS de jesus
olhoCorte 59.87 60.37 OLHO DESENHADO de jesus
poseSalta 59.77 60.37 ERGUIDA cai
maoBarba 5.0 5.4 própria cabeça
maoBarbaAberto 5.0 5.5 de jesus a 3.0% do contorno
maoMeio 5.0 5.7 no meio
brilhoLonge 5.0 5.4 longe dele
sentado 5.0 5.4 SENTADO
ajoelhadoFora 5.0 5.4 AJOELHADO fora
luzFrente 5.0 5.4 LUZ NA FRENTE
raiva 5.0 5.4 raiva
figuraLuz 5.0 5.4 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 5.0 5.4 apontado
poseSalta61 59.77 60.37 ERGUIDA cai
jumpCut14 59.87 60.37 JUMP CUT
jumpCutAngulo 59.87 60.37 mesmo ângulo
jumpCutAnguloLimite 59.87 60.37 mesmo ângulo
arestaCenario 5.0 5.4 ARESTA de cenário
arestaDentro 5.0 5.4 ARESTA de cenário vertical
arestaMeioEscondida 5.0 5.4 ARESTA de cenário vertical
arestaHorizontal 5.0 5.4 ARESTA de cenário horizontal
poseSaltaBaixa 59.77 60.37 POSE salta
lamparina 5.0 5.4 LAMPARINA
maoPeito 5.0 5.4 MÃO NO PEITO de jesus
maoPeitoLimite 5.0 5.4 MÃO NO PEITO de jesus
bracoMenor 5.0 5.4 BRAÇO em "<"
bracoMenorLimite 5.0 5.4 BRAÇO em "<"
copaCabeca 5.0 5.4 COPA de figueira atrás da cabeça de jesus
copaCabecaLimite 5.0 5.4 COPA de figueira atrás da cabeça de jesus
maoSalta 4.97 5.3 SALTA
maoSaltaLimite 4.97 5.3 SALTA
bracosW 5.0 5.4 BRAÇOS EM W
bracosWLimite 5.0 5.4 BRAÇOS EM W
punhosW 5.0 5.4 PUNHOS ALTOS EM W
punhosWLimite 4.97 5.2 PUNHOS ALTOS EM W
punhosJuntos 5.0 5.4 PUNHOS JUNTOS
punhosJuntosLimite 5.0 5.4 PUNHOS JUNTOS
darOmbros 5.0 5.4 palma para cima no QUADRIL
darOmbrosLimite 5.0 5.4 palma para cima no QUADRIL
darOmbros2Limite 5.0 5.4 DUAS palmas
maosDadas 56.0 56.4 de mãos dadas
glowChao 5.0 5.4 GLOW CORTADO NO CHÃO
glowChaoLimite 5.0 5.4 GLOW CORTADO NO CHÃO: degrau de 8
naoCinto 14.8 15.45 PALMA DO NÃO no CINTO: jesus
naoCintoLimite 14.8 15.45 PALMA DO NÃO no CINTO: jesus com a palma aberta e o punho abaixo de v 540 por 7 quadros (> 6
naoOi 15.0 15.3 PALMA "OI": a palma de pé de jesus
naoOiLimite 15.0 15.3 PALMA "OI": a palma de pé de jesus 30.0
glowDuro 12.0 12.4 GLOW COM BORDA DURA
glowDuroLimite 12.0 12.4 GLOW COM BORDA DURA: a peça 'q' salta 12.
apontaAlto 45.7 46.1 APONTA: o braço de jesus
apontaLimite 45.7 46.1 APONTA: o braço de jesus a 3
apontaCotovelo 45.7 46.1 APONTA: o cotovelo de jesus
apontaDedo 45.7 46.1 APONTA: jesus sem a palma
apontaBorda 45.7 46.1 APONTA: a mão de jesus a 2.00% da borda
apontaBordaLimite 45.7 46.1 APONTA: a mão de jesus a 4.99% da borda
andaPouco 3.79 3.83 TRAVESSIA: jesus cruza só
andaLimite 3.79 3.83 TRAVESSIA: jesus cruza só 33.2
jesusSorri 15.0 15.4 EXPRESSÃO de jesus proibida
colunaLaranja 49.5 49.9 MARROM/CARAMELO
semPoca 49.8 50.1 sem a POÇA
feixeFora 49.5 49.9 FEIXE fora de jesus
feixeForaLimite 49.5 49.9 FEIXE fora de jesus
feixePega 49.5 49.9 FEIXE pega fiel
feixePegaLimite 49.5 49.9 FEIXE pega fiel
picoCabeca 49.5 49.7 PICO NA CABEÇA de jesus
picoCabecaLimite 49.5 49.7 PICO NA CABEÇA de jesus
feixeCanal 49.5 49.7 LUZ ESTOURADA em canal colorido
feixeCanalLimite 49.5 49.7 LUZ ESTOURADA em canal colorido: 1 px
feixeEstoura 49.5 49.7 LUZ ESTOURADA em branco neutro
feixeEstouraLimite 49.5 49.7 LUZ ESTOURADA em branco neutro
feixeVinco 49.5 49.7 a borda parte em
feixeVincoLimite 49.5 49.7 a borda parte em 0.7
feixeEstreito 49.5 49.7 FEIXE COM VINCO: a borda sobe de 2% a 90% em só
feixeEstreitoLimite 49.5 49.7 FEIXE COM VINCO: a borda sobe de 2% a 90% em só 59 px
feixePartida 49.5 49.7 FEIXE COM VINCO: a luz somada começa na borda com inclinação
feixePartidaLimite 49.5 49.7 FEIXE COM VINCO: a luz somada começa na borda com inclinação 0.020
luzBorda 49.5 49.9 LUZ COM BORDA: a textura de um quad de luz tem alfa 0.1569 (40/255)
luzBordaLimite 49.5 49.9 LUZ COM BORDA: a textura de um quad de luz tem alfa 0.0039 (1/255) na borda
tentadorFigura 9.6 10.0 ELENCO: o cartão de fiel
tentadorLimite 9.6 10.0 ELENCO: o cartão de fiel no quadro
anjoFora19 57.0 57.4 ELENCO: o cartão de anjo1
ventoAlto 9.8 10.2 VENTO ALTO: um tufo com o centro a 1.6000
ventoAltoLimite 9.8 10.2 VENTO ALTO: um tufo com o centro a 0.9001
ventoRosto 9.8 10.2 VENTO NO ROSTO de jesus
ventoRostoLimite 9.8 10.2 VENTO NO ROSTO de jesus: o tufo encosta na cabeça (folga -0.0
maoLuz 54.6 54.7 MÃO NO BRILHO
maoLuzLimite 54.6 54.7 MÃO NO BRILHO: a mão de anjo1 que segura o pão em u 154.00
anjoCorte 53.84 53.86 ANJO PRONTO NO CORTE
anjoCorteLimite 53.84 53.86 ANJO PRONTO NO CORTE: anjo1 já com 8.000
semNoite 5.55 5.6 QUARENTA SEM NOITE
semNoiteLimite 5.55 5.6 QUARENTA SEM NOITE: o topo do céu com luminância 90.000
poucasEstrelas 5.55 5.6 e 4 estrelas no quadro
ventoTarde 9.7 9.75 VENTO TARDE
ventoTardeLimite 9.7 9.75 VENTO TARDE: nenhum tufo com o centro no quadro em 9.7. s (o mais perto em x -1.000
ventoFraco 9.9 9.95 VENTO SEM CONTRASTE
ventoFracoLimite 9.9 9.95 VENTO SEM CONTRASTE: o vento soma só +39.9
semPatio 26.0 26.05 BEIRA SEM ALTURA
semPatioLimite 26.0 26.05 BEIRA SEM ALTURA: nenhuma casa do pátio lá embaixo no quadro do 11 (a mais perto com folga -0.0001
olhaReto11 28.0 28.05 OLHAR QUE NÃO DESCE
olhaReto11Limite 28.0 28.05 OLHAR QUE NÃO DESCE: o queixo de jesus em 0.2999
reinoCortado 39.0 39.05 REINO CORTADO
reinoCortadoLimite 39.0 39.05 REINO CORTADO: nenhum reino inteiro no quadro do 14 (a maior folga -0.0001
paoCedo 12.0 12.4 PÃO antes da hora
paoCedoLimite 53.8 53.84 PÃO antes da hora: o pão no quadro em 53.833
gloriaFora 49.5 49.9 GLÓRIA FORA do 14/15: uma cúpula com emissivo 0.6000
gloriaForaLimite 49.5 49.9 GLÓRIA FORA do 14/15: uma cúpula com emissivo 0.1501
gloriaFraca 40.0 40.4 GLÓRIA FRACA: a cúpula mais acesa com emissivo 0.5000
gloriaFracaLimite 40.0 40.4 GLÓRIA FRACA: a cúpula mais acesa com emissivo 0.8999
fomePeito 8.0 8.4 FOME: a mão esquerda de jesus fora da barriga
fomePeitoLimite 8.0 8.4 FOME: a mão esquerda de jesus fora da barriga (u 300.000, v 540.000
fomeQuadril 8.0 8.4 FOME: a mão esquerda de jesus fora da barriga
fomeQuadrilLimite 8.0 8.4 FOME: a mão esquerda de jesus fora da barriga (u 300.000, v 640.000
beiraPula 24.0 24.4 BEIRA: jesus a -0.2000 m
beiraLimite 24.0 24.4 BEIRA: jesus a 0.2999 m
L
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/151-tentacao-deserto naoCinto6 14.8 15.45 2>&1 | grep "PALMA DO NÃO no CINTO" | head -1 | cut -c1-120); echo "naoCinto6 (NÃO pode acusar) => ${r:-ok, não acusou}"
