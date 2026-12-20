# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro). Os herdados de 128/133/137/139 REMAPEADOS para os planos
#   da 145 (Natanael sozinho, de corpo inteiro, no 16; o corte com a MESMA pessoa dos dois lados: 12 → 13a, Natanael, 36,45 s; a palma do não/oi no 05, Jesus sozinho;
#   o glow duro e a raiva no 06; a copa atrás da cabeça no 02, com a FIGUEIRA; a luz do céu no 15); os [145] no fim (cada regra nova com um caso grosseiro e o caso no
#   LIMITE). Retirados por falta de cena: o rolo/pergaminho e a borda de objeto carregado (bordaObj, roloCortado, k3PergLimite), a luz de dentro (luzMente*), o QUIETO
#   (quieto*), o PÔR DO SOL (sol*), e os de 139 que só existiam lá (agarra*, maoPescoco*, cobra*, escolta*, rolo*, sai*, mesa*, faixaCoroa, jesusMoldura, arestaCoroa,
#   o "não" de cabeça naoSemNega/naoNegaLimite/naoTrocaLimite/naoErguida*)
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/145-natanael $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 51.0 51.4 cortado
citado 0 0.6 citado
antebracoX 51.0 51.4 EM X
bracosX 51.0 51.4 BRAÇOS EM X
quadril 51.0 51.6 QUADRIL
piscaChave 0.1 0.3 PISCA
fala 51.0 51.4 fala(
brilho 50.8 51.6 brilho
brilhoCorte 12.7 13.2 BRILHO salta
cabecaFora 51.0 51.4 cabeça fora
fatia 51.0 51.5 FATIA
cabecas 51.0 51.5 CABEÇAS DESENHADAS
translucido 51.0 51.5 TRANSLÚCIDO
tinge 51.0 51.6 COR DO ROSTO de natanael
tingeCorte 36.1 36.6 COR DO ROSTO de natanael
jumpCut 36.1 36.6 JUMP CUT
exprCorte 36.1 36.6 EXPRESSÃO
olhosCorte 36.1 36.6 OLHOS de natanael
olhoCorte 36.1 36.6 OLHO DESENHADO de natanael
poseSalta 36.0 36.6 ERGUIDA cai
maoBarba 51.0 51.4 própria cabeça
maoBarbaAberto 51.0 51.5 de natanael a 3.0% do contorno
maoMeio 51.0 51.7 no meio
brilhoLonge 51.0 51.4 longe dele
sentado 51.0 51.4 SENTADO
ajoelhadoFora 51.0 51.4 AJOELHADO fora
luzFrente 51.0 51.4 LUZ NA FRENTE
raiva 51.0 51.4 raiva
figuraLuz 51.0 51.4 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 51.0 51.4 apontado
poseSalta61 36.0 36.6 ERGUIDA cai
jumpCut14 36.1 36.6 JUMP CUT
jumpCutAngulo 36.1 36.6 mesmo ângulo
jumpCutAnguloLimite 36.1 36.6 mesmo ângulo
arestaCenario 51.0 51.4 ARESTA de cenário
arestaDentro 51.0 51.4 ARESTA de cenário vertical
arestaMeioEscondida 51.0 51.4 ARESTA de cenário vertical
arestaHorizontal 51.0 51.4 ARESTA de cenário horizontal
poseSaltaBaixa 36.0 36.6 POSE salta
lamparina 51.0 51.4 LAMPARINA
maoPeito 51.0 51.4 MÃO NO PEITO de natanael
maoPeitoLimite 51.0 51.4 MÃO NO PEITO de natanael
bracoMenor 51.0 51.4 BRAÇO em "<"
bracoMenorLimite 51.0 51.4 BRAÇO em "<"
copaCabeca 3.0 3.4 COPA de figueira atrás da cabeça de natanael
copaCabecaLimite 3.0 3.4 COPA de figueira atrás da cabeça de natanael
maoSalta 50.97 51.3 SALTA
maoSaltaLimite 50.97 51.3 SALTA
bracosW 51.0 51.4 BRAÇOS EM W
bracosWLimite 51.0 51.4 BRAÇOS EM W
punhosW 51.0 51.4 PUNHOS ALTOS EM W
punhosWLimite 50.97 51.2 PUNHOS ALTOS EM W
punhosJuntos 51.0 51.4 PUNHOS JUNTOS
punhosJuntosLimite 51.0 51.4 PUNHOS JUNTOS
darOmbros 51.0 51.4 palma para cima no QUADRIL
darOmbrosLimite 51.0 51.4 palma para cima no QUADRIL
darOmbros2Limite 51.0 51.4 DUAS palmas
maosDadas 43.0 43.4 de mãos dadas
glowChao 48.0 48.4 GLOW CORTADO NO CHÃO
glowChaoLimite 48.0 48.4 GLOW CORTADO NO CHÃO: degrau de 8
naoCinto 10.7 11.35 PALMA DO NÃO no CINTO: jesus
naoCintoLimite 10.7 11.35 PALMA DO NÃO no CINTO: jesus com a palma aberta e o punho abaixo de v 540 por 7 quadros (> 6
naoOi 10.9 11.2 PALMA "OI": a palma de pé de jesus
naoOiLimite 10.9 11.2 PALMA "OI": a palma de pé de jesus 30.0
glowDuro 14.0 14.4 GLOW COM BORDA DURA
glowDuroLimite 14.0 14.4 GLOW COM BORDA DURA: a peça 'q' salta 12.
raivaNatanael 14.0 14.4 RAIVA no rosto de natanael
apontaAlto 33.7 34.1 APONTA: o braço de jesus
apontaLimite 33.7 34.1 APONTA: o braço de jesus a 3
apontaCotovelo 33.7 34.1 APONTA: o cotovelo de jesus
apontaDedo 33.7 34.1 APONTA: jesus sem a palma
apontaBorda 33.7 34.1 APONTA: a mão de jesus a 2.00% da borda
apontaBordaLimite 33.7 34.1 APONTA: a mão de jesus a 4.99% da borda
levantaNao 40.9 41.7 LEVANTA: a cabeça de natanael sobe só
levantaLimite 40.9 41.7 LEVANTA: a cabeça de natanael sobe só 14.9
correPouco 5.5 5.7 CORRIDA: filipe cruza só
correLimite 5.5 5.7 CORRIDA: filipe cruza só 33.2
andaPouco 21.8 21.9 TRAVESSIA: natanael cruza só
andaLimite 21.8 21.9 TRAVESSIA: natanael cruza só 33.2
peleNatanael 51.0 51.2 PELE de natanael fora da faixa
peleNatanaelLimite 51.0 51.2 PELE de natanael fora da faixa (-30.
peleFilipe 51.0 51.2 PELE de filipe fora da faixa
peleFilipeLimite 51.0 51.2 PELE de filipe fora da faixa (30.
jesusSorri 11.5 11.9 EXPRESSÃO de jesus proibida
filipeSorri 8.0 8.4 EXPRESSÃO de filipe proibida
natanaelFecha 51.0 51.4 EXPRESSÃO de natanael proibida ('sereno'
desconfiadoBravo 3.0 3.4 DESCONFIADO BRAVO
desconfiadoDeboche 3.0 3.4 DESCONFIADO DEBOCHADO
desconfiadoTomba 3.0 3.4 DESCONFIADO SONOLENTO
desconfiadoTombaLimite 3.0 3.4 DESCONFIADO SONOLENTO: a cabeça de natanael tombada 4.0
chaveSemEspanto 36.0 36.4 VIRA A CHAVE sem espanto
reverenciaEmPe 39.5 39.9 REVERÊNCIA: natanael não está de joelhos
reverenciaEmPeLimite 39.5 39.9 REVERÊNCIA: natanael não está de joelhos (aj 1.00
reverenciaSemOra 37.8 38.2 REVERÊNCIA: natanael sem as mãos postas
reverenciaErgue 37.8 38.2 REVERÊNCIA: natanael sem o rosto erguido
reverenciaErgueLimite 37.8 38.2 REVERÊNCIA: natanael sem o rosto erguido (ergue 0.10
reverenciaSorri 37.8 38.2 REVERÊNCIA: natanael com 'alegre'
reverenciaSemPalmas 37.8 38.2 REVERÊNCIA: as mãos postas de natanael sem as PALMAS
reverenciaPalmasLimite 37.8 38.2 REVERÊNCIA: as mãos postas de natanael sem as PALMAS de dedos para cima (palmas true, palmasK 0.499 < 0.5)
reverenciaSeparadas 37.8 38.2 REVERÊNCIA: as palmas de natanael separadas (100.00
reverenciaSeparadasLimite 37.8 38.2 REVERÊNCIA: as palmas de natanael separadas (60.01
reverenciaPunhoAlto 37.8 38.2 REVERÊNCIA: o punho de natanael em v 480.00
reverenciaPunhoAltoLimite 37.8 38.2 REVERÊNCIA: o punho de natanael em v 489.99
reverenciaPunhoBaixoLimite 37.8 38.2 REVERÊNCIA: o punho de natanael em v 520.01
reverenciaAntebraco 37.8 38.2 REVERÊNCIA: o antebraço de natanael a 2
reverenciaAntebracoLimite 37.8 38.2 REVERÊNCIA: o antebraço de natanael a 29.99°
confissaoPequena 37.8 38.2 CONFISSÃO pequena: natanael com
confissaoLimite 37.8 38.2 CONFISSÃO pequena: natanael com 39.99%
figueiraTufo 1.0 1.4 FIGUEIRA lê cone/tufo
figueiraTufoLimite 1.0 1.4 FIGUEIRA lê cone/tufo: a copa só 1.20
figueiraSemTronco 1.0 1.4 FIGUEIRA sem tronco
figueiraSemTroncoLimite 1.0 1.4 FIGUEIRA sem tronco à vista: 29.9
feixeFora 48.0 48.4 FEIXE fora de jesus
feixeForaLimite 48.0 48.4 FEIXE fora de jesus
feixePega 48.0 48.4 FEIXE pega natanael
feixePegaLimite 48.0 48.4 FEIXE pega natanael
feixePega 48.0 48.4 LUZ PARA UMA PESSOA: natanael
colunaLaranja 48.0 48.4 MARROM/CARAMELO.*linha dos ombros
semPoca 48.1 48.4 poça
anjoFora 48.0 48.4 ANJO longe do eixo do feixe
anjoForaLimite 48.0 48.4 ANJO longe do eixo do feixe
anjoFrente 48.0 48.4 ANJO NA FRENTE do cartão de jesus
anjoFrenteLimite 48.0 48.4 ANJO NA FRENTE do cartão de jesus
anjoCabeca 48.0 48.4 ANJO junto da cabeça de jesus
anjoCabecaLimite 48.0 48.4 ANJO junto da cabeça de jesus (folga 0.499
picoCabeca 48.0 48.2 PICO NA CABEÇA de jesus
picoCabecaLimite 48.0 48.2 PICO NA CABEÇA de jesus
feixeCanal 48.0 48.2 LUZ ESTOURADA em canal colorido
feixeCanalLimite 48.0 48.2 LUZ ESTOURADA em canal colorido: 1 px
luzBorda 48.0 48.4 LUZ COM BORDA: a textura de um quad de luz tem alfa 0.1569 (40/255)
luzBordaLimite 48.0 48.4 LUZ COM BORDA: a textura de um quad de luz tem alfa 0.0039 (1/255) na borda
anjosParados 46.3 50.15 ANJOS não sobem e descem: sobe 0.0%, desce 0.0%
anjosLimite 46.3 50.15 ANJOS não sobem e descem: sobe 9.9% da altura
desceLimite 46.3 50.15 ANJOS não sobem e descem: desce 9.9% da altura
anjoSemLuz 48.0 48.2 ANJO fora da luz
anjoSemLuzLimite 48.0 48.2 ANJO fora da luz: o feixe soma só +39.9
feixeEstoura 48.0 48.2 LUZ ESTOURADA em branco neutro
feixeEstouraLimite 48.0 48.2 LUZ ESTOURADA em branco neutro
feixeVinco 48.0 48.2 a borda parte em
feixeVincoLimite 48.0 48.2 a borda parte em 0.7
feixeEstreito 48.0 48.2 FEIXE COM VINCO: a borda sobe de 2% a 90% em só
feixeEstreitoLimite 48.0 48.2 FEIXE COM VINCO: a borda sobe de 2% a 90% em só 59 px
feixePartida 48.0 48.2 FEIXE COM VINCO: a luz somada começa na borda com inclinação
feixePartidaLimite 48.0 48.2 FEIXE COM VINCO: a luz somada começa na borda com inclinação 0.020
L
