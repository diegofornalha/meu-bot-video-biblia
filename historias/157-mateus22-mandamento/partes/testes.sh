# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro). Os herdados de 128/133/137/139/148/150 REMAPEADOS para
#   os planos da 157 (partes/gerar_teste157.py: o SADUCEU sad1 no 03, parado de 4,2 a 5,4; o corte com a MESMA pessoa: 10 → 11, Jesus, 27,50 s; o doutor de perto no 16;
#   a galera dentro da luz no 14; Jesus e o doutor no 07); os [157] no fim (cada regra própria com o caso no LIMITE EXATO). Retirados por falta de cena (as regras ficam na
#   AUDIT): os de 150 (PL, TU, ZB, AC, MD) e a L1 (luzMente: nenhuma luz atrás de alguém aqui) — além dos já retirados na 148/150
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/157-mateus22-mandamento $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 4.4 4.8 cortado
citado 0 0.6 citado
antebracoX 4.4 4.8 EM X
bracosX 4.4 4.8 BRAÇOS EM X
quadril 4.4 5.0 QUADRIL
piscaChave 0.1 0.3 PISCA
fala 4.4 4.8 fala(
brilho 4.2 5.0 brilho
brilhoCorte 5.7 6.2 BRILHO salta
cabecaFora 4.4 4.8 cabeça fora
fatia 4.4 4.9 FATIA
cabecas 4.4 4.9 CABEÇAS DESENHADAS
translucido 4.4 4.9 TRANSLÚCIDO
tinge 4.2 4.8 COR DO ROSTO de sad1
tingeCorte 27.3 27.7 COR DO ROSTO de jesus
jumpCut 27.3 27.7 JUMP CUT
exprCorte 27.3 27.7 EXPRESSÃO
olhosCorte 27.3 27.7 OLHOS de jesus
olhoCorte 27.3 27.7 OLHO DESENHADO de jesus
poseSalta 27.1 27.7 ERGUIDA cai
maoBarba 4.4 4.8 própria cabeça
maoBarbaAberto 4.4 4.9 de sad1 a 3.0% do contorno
maoMeio 4.4 5.1 no meio
brilhoLonge 42.4 42.8 longe dele
sentado 4.4 4.8 SENTADO
ajoelhadoFora 4.4 4.8 AJOELHADO fora
luzFrente 42.4 42.8 LUZ NA FRENTE
raiva 4.4 4.8 raiva
figuraLuz 4.4 4.8 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 4.4 4.8 apontado
poseSalta61 27.1 27.7 ERGUIDA cai
jumpCut14 27.3 27.7 JUMP CUT
jumpCutAngulo 27.3 27.7 mesmo ângulo
jumpCutAnguloLimite 27.3 27.7 mesmo ângulo
arestaCenario 4.4 4.8 ARESTA de cenário
arestaDentro 4.4 4.8 ARESTA de cenário vertical
arestaMeioEscondida 4.4 4.8 ARESTA de cenário vertical
arestaHorizontal 4.4 4.8 ARESTA de cenário horizontal
poseSaltaBaixa 27.1 27.7 POSE salta
maoPeito 4.4 4.8 MÃO NO PEITO de sad1
maoPeitoLimite 4.4 4.8 MÃO NO PEITO de sad1
bracoMenor 4.4 4.8 BRAÇO em "<"
bracoMenorLimite 4.4 4.8 BRAÇO em "<"
copaCabeca 3.3 3.7 COPA de arbusto atrás da cabeça de sad1
copaCabecaLimite 3.3 3.7 COPA de arbusto atrás da cabeça de sad1
maoSalta 4.3 4.7 SALTA
maoSaltaLimite 4.3 4.7 SALTA
bracosW 4.4 4.8 BRAÇOS EM W
bracosWLimite 4.4 4.8 BRAÇOS EM W
punhosW 4.4 4.8 PUNHOS ALTOS EM W
punhosWLimite 4.3 4.6 PUNHOS ALTOS EM W
punhosJuntos 4.4 4.8 PUNHOS JUNTOS
punhosJuntosLimite 4.4 4.8 PUNHOS JUNTOS
darOmbros 4.4 4.8 palma para cima no QUADRIL
darOmbrosLimite 4.4 4.8 palma para cima no QUADRIL
darOmbros2Limite 4.4 4.8 DUAS palmas
maosDadas 17.0 17.4 de mãos dadas
glowChao 39.4 39.6 GLOW CORTADO NO CHÃO
glowChaoLimite 39.4 39.6 GLOW CORTADO NO CHÃO: degrau de 8
naoCinto 4.4 4.9 PALMA DO NÃO no CINTO: sad1
naoCintoLimite 4.25 4.9 PALMA DO NÃO no CINTO: sad1 com a palma aberta e o punho abaixo de v 540 por 7 quadros (> 6
glowDuro 39.0 39.4 GLOW COM BORDA DURA
glowDuroLimite 39.0 39.4 GLOW COM BORDA DURA: a peça 'q' salta 12.
raivaFilho 17.0 17.4 RAIVA no rosto de doutor
peleServo 4.4 4.8 PELE de servo fora da faixa
peleServoLimite 4.4 4.8 PELE de servo fora da faixa (-30.
jesusSorri 19.4 19.8 EXPRESSÃO de jesus proibida
jesusCalmo 32.0 32.4 EXPRESSÃO de jesus proibida
naoOi 4.4 4.6 PALMA "OI": a palma de pé de sad1
naoOiLimite 4.4 4.6 PALMA "OI": a palma de pé de sad1 30.0
cruzaOutro 4.4 4.8 BRAÇOS CRUZADOS em sad1
peleSac 3.3 3.7 PELE de sac fora da faixa
peleSacLimite 3.3 3.7 PELE de sac fora da faixa (-30.
grupoEscuro 3.3 3.7 PELE: os humildes
grupoEscuroLimite 3.3 3.7 PELE: os humildes 10.
grupoClaro 3.3 3.7 mais escuro que o grupo familia
grupoClaroLimite 3.3 3.7 mais escuro que o grupo familia
semSacEscuro 3.3 3.7 nenhum sacerdote abaixo
semSacEscuroLimite 3.3 3.7 nenhum sacerdote abaixo
semHumClaro 3.3 3.7 nenhum humilde acima
semHumClaroLimite 3.3 3.7 nenhum humilde acima
viraNao 28.3 29.3 VIRA A CARA: jesus não vira para o alvo
viraLimite 28.3 29.3 VIRA A CARA: jesus não vira para o alvo (look·dir 0.299
viraJa 28.3 29.3 VIRA A CARA: jesus já começa olhando
viraJaLimite 28.3 29.3 VIRA A CARA: jesus já começa olhando para o lado do alvo (look·dir 0.001
olhaNao 1.75 3.0 OLHA: povo1 não vira para o alvo
olhaLimite 1.75 3.0 OLHA: povo1 não vira para o alvo (look·dir 0.299
olhaJaLimite 1.75 3.0 OLHA: povo1 já começa olhando para o lado do alvo (look·dir 0.001
paraisoDisco 34.6 34.8 peça de luz REDONDA
paraisoCorpo 34.6 34.8 PARAÍSO: luz no corpo de povo1
paraisoFalta 34.6 34.8 coluna incompleta (11 de 12
paraisoAlta 34.6 34.8 não encosta no chão
paraisoAltaLimite 34.6 34.8 não encosta no chão (base a 0.100
paraisoDentro 34.6 34.8 nasce DENTRO do quadro
paraisoDentroLimite 34.6 34.8 nasce DENTRO do quadro (topo em 0.99
paraisoFora 34.6 34.8 povo1 fora da parte cheia
paraisoForaLimite 34.6 34.8 povo1 fora da parte cheia da luz (0.600
paraisoFraca 34.6 34.8 a luz fraca à frente
paraisoFracaLimite 34.6 34.8 a luz fraca à frente de
paraisoSemPoca 34.6 34.8 PARAÍSO: a poça não está no chão
sofre 4.4 4.6 SOFRIMENTO no rosto de jesus ('chora'
sofreLimite 4.4 4.6 SOFRIMENTO no rosto de jesus ('abatido'
chegaParado 13.7 15.2 CHEGA: doutor anda só
chegaLimite 13.7 15.2 CHEGA: doutor anda só 33.32%
juntaParado 8.1 9.1 JUNTAM: sac chega só
juntaLimite 8.1 9.1 JUNTAM: sac chega só 3.99%
apontaBaixo 12.3 12.6 APONTA: a mão de sac fora da linha
apontaLimite 12.3 12.6 APONTA: a mão de sac fora da linha ombro → Jesus (desvio 30.01°
luzFicaSem 30.0 30.3 LUZ FICA: a galera à vista sem a poça
luzFicaLimite 30.0 30.3 LUZ FICA: a poça fora do lugar (1.01 cm
luzFicaColuna 30.0 30.3 LUZ FICA: a coluna de luz incompleta (11 de 12
peleTestam 3.3 3.5 PELE: os que testam mais escuros
peleTestamLimite 3.3 3.5 PELE: os que testam mais escuros que a galera (média -0.
peleMoreno 3.3 3.5 PELE: o mais moreno do elenco (sad1)
peleMorenoLimite 3.3 3.5 PELE: o mais moreno do elenco (sad1)
trocaLugar 13.5 13.8 TROCA DE LUGAR: doutor
trocaLugarLimite 13.5 13.8 TROCA DE LUGAR: doutor pula 15.00%
trocaLugarAngulo 13.5 13.8 ângulo Δ 14.99°
trocaLugarAnguloLimite 13.5 13.8 ângulo Δ 15.00°
trocaLugarTamanho 13.5 13.8 tamanho Δ 33.33%
L
# [rev 1 · TL] o doutor a 14,99% (logo abaixo do limite) NÃO pode acusar
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/157-mateus22-mandamento trocaLugarDentro 13.5 13.8 2>&1 | grep -c "TROCA DE LUGAR"); echo "trocaLugarDentro (precisa 0) => $r"
# o mesmo da N2 com 6 quadros (naoCinto6) NÃO pode acusar (a conta é UMA por quadro)
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/157-mateus22-mandamento naoCinto6 4.25 4.9 2>&1 | grep -c "PALMA DO NÃO no CINTO"); echo "naoCinto6 (precisa 0) => $r"
