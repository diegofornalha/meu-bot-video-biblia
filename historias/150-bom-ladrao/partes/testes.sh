# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro). Os herdados de 128/133/137/139/148 REMAPEADOS para os
#   planos da 150 (o BOM SOZINHO no 02, parado de 4,2 a 5,4; o corte com a MESMA pessoa dos dois lados: 12 → 13, Jesus, 32,05 s; o contraluz no 18; a palma aberta no cinto
#   e a palma "oi" no 02; o glow no chão do morro no 19; a raiva do bom no 07); os [150] no fim (cada regra nova com o caso no LIMITE EXATO). Retirados por falta de cena:
#   a LAMPARINA (B8), a MOLDURA da parábola (J9), o APONTA-LONGE (AL), a NEGAÇÃO de cabeça (NG), a VINHA (VA/NV), o ARREPENDIMENTO (AR), o sacerdote de braços cruzados (CZ com sorriso/olhos
#   fechados) e a luz do Reino (LZ: no lugar, a PZ do paraíso) — além dos já retirados na 148 — as regras ficam na AUDIT, sem cena
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/150-bom-ladrao $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 4.4 4.8 cortado
citado 0 0.6 citado
antebracoX 4.4 4.8 EM X
bracosX 4.4 4.8 BRAÇOS EM X
quadril 4.4 5.0 QUADRIL
piscaChave 0.1 0.3 PISCA
fala 4.4 4.8 fala(
brilho 4.2 5.0 brilho
brilhoCorte 8.2 8.7 BRILHO salta
cabecaFora 4.4 4.8 cabeça fora
fatia 4.4 4.9 FATIA
cabecas 4.4 4.9 CABEÇAS DESENHADAS
translucido 4.4 4.9 TRANSLÚCIDO
tinge 4.2 4.8 COR DO ROSTO de bom
tingeCorte 31.85 32.25 COR DO ROSTO de jesus
jumpCut 31.85 32.25 JUMP CUT
exprCorte 31.85 32.25 EXPRESSÃO
olhosCorte 31.85 32.25 OLHOS de jesus
olhoCorte 31.85 32.25 OLHO DESENHADO de jesus
poseSalta 31.65 32.25 ERGUIDA cai
maoBarba 4.4 4.8 própria cabeça
maoBarbaAberto 4.4 4.9 de bom a 3.0% do contorno
maoMeio 4.4 5.1 no meio
brilhoLonge 43.4 43.8 longe dele
sentado 4.4 4.8 SENTADO
ajoelhadoFora 4.4 4.8 AJOELHADO fora
luzFrente 43.4 43.8 LUZ NA FRENTE
raiva 4.4 4.8 raiva
figuraLuz 4.4 4.8 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 4.4 4.8 apontado
poseSalta61 31.65 32.25 ERGUIDA cai
jumpCut14 31.85 32.25 JUMP CUT
jumpCutAngulo 31.85 32.25 mesmo ângulo
jumpCutAnguloLimite 31.85 32.25 mesmo ângulo
arestaCenario 4.4 4.8 ARESTA de cenário
arestaDentro 4.4 4.8 ARESTA de cenário vertical
arestaMeioEscondida 4.4 4.8 ARESTA de cenário vertical
arestaHorizontal 4.4 4.8 ARESTA de cenário horizontal
poseSaltaBaixa 31.65 32.25 POSE salta
maoPeito 4.4 4.8 MÃO NO PEITO de bom
maoPeitoLimite 4.4 4.8 MÃO NO PEITO de bom
bracoMenor 4.4 4.8 BRAÇO em "<"
bracoMenorLimite 4.4 4.8 BRAÇO em "<"
copaCabeca 3.0 3.4 COPA de arbusto atrás da cabeça de bom
copaCabecaLimite 3.0 3.4 COPA de arbusto atrás da cabeça de bom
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
maosDadas 25.0 25.4 de mãos dadas
glowChao 42.4 42.6 GLOW CORTADO NO CHÃO
glowChaoLimite 42.4 42.6 GLOW CORTADO NO CHÃO: degrau de 8
naoCinto 4.4 4.9 PALMA DO NÃO no CINTO: bom
naoCintoLimite 4.25 4.9 PALMA DO NÃO no CINTO: bom com a palma aberta e o punho abaixo de v 540 por 7 quadros (> 6
glowDuro 45.0 45.4 GLOW COM BORDA DURA
glowDuroLimite 45.0 45.4 GLOW COM BORDA DURA: a peça 'q' salta 12.
raivaFilho 17.0 17.4 RAIVA no rosto de bom
peleServo 4.4 4.8 PELE de servo fora da faixa
peleServoLimite 4.4 4.8 PELE de servo fora da faixa (-30.
jesusSorri 30.4 30.8 EXPRESSÃO de jesus proibida
jesusCalmo 33.0 33.4 EXPRESSÃO de jesus proibida
naoOi 4.4 4.6 PALMA "OI": a palma de pé de bom
naoOiLimite 4.4 4.6 PALMA "OI": a palma de pé de bom 30.0
cruzaOutro 4.4 4.8 BRAÇOS CRUZADOS em bom
peleSac 3.0 3.4 PELE de sac fora da faixa
peleSacLimite 3.0 3.4 PELE de sac fora da faixa (-30.
grupoEscuro 3.0 3.4 PELE: os humildes
grupoEscuroLimite 3.0 3.4 PELE: os humildes 10.
grupoClaro 3.0 3.4 mais escuro que o grupo familia
grupoClaroLimite 3.0 3.4 mais escuro que o grupo familia
semSacEscuro 3.0 3.4 nenhum sacerdote abaixo
semSacEscuroLimite 3.0 3.4 nenhum sacerdote abaixo
semHumClaro 3.0 3.4 nenhum humilde acima
semHumClaroLimite 3.0 3.4 nenhum humilde acima
luzMenteFraca 43.0 43.4 LUZ atrás de bom fraca
luzMenteLimite 43.0 43.4 LUZ atrás de bom fraca
peleMau 4.4 4.6 PELE de mau fora da faixa
peleMauLimite 4.4 4.6 PELE de mau fora da faixa (-30.
viraNao 14.5 15.8 VIRA A CARA: bom não vira para o alvo
viraLimite 14.5 15.8 VIRA A CARA: bom não vira para o alvo (look·dir 0.299
viraJa 14.5 15.8 VIRA A CARA: bom já começa olhando
viraJaLimite 14.5 15.8 VIRA A CARA: bom já começa olhando para o lado do alvo (look·dir 0.001
viraRosto 14.5 15.8 o rosto de bom não fica indignado
olhaNao 24.15 25.1 OLHA: bom não vira para o alvo
olhaLimite 24.15 25.1 OLHA: bom não vira para o alvo (look·dir 0.299
olhaJaLimite 24.15 25.1 OLHA: bom já começa olhando para o lado do alvo (look·dir 0.001
tuDentro 33.0 33.2 VOCÊ: a palma de jesus não sai para o lado
tuLimite 33.0 33.2 VOCÊ: a palma de jesus não sai para o lado (o punho 29.99
tuSemConcha 33.0 33.2 VOCÊ: jesus sem a palma em concha
tuLado 33.0 33.2 VOCÊ: a palma de jesus vai para o lado OPOSTO
zombaFala 10.5 10.7 ZOMBA: o rosto de mau fora da família do sorrisoFalso ('falaPerplexo'
zombaRosto 10.5 10.7 ZOMBA: o rosto de mau fora da família do sorrisoFalso ('perplexo'
zombaRostoLimite 11.4 11.6 ZOMBA: o rosto de mau fora da família do sorrisoFalso ('confuso'
zombaRaiva 10.5 10.7 ZOMBA: o rosto de mau fora da família do sorrisoFalso ('falaFirme'
zomba16 39.0 39.2 ZOMBA: o rosto de mau fora da família do sorrisoFalso ('falaPerplexo'
zombaConcha 10.5 10.7 ZOMBA: mau com a palma em concha
zombaPalmas 10.5 10.7 ZOMBA: mau com a palma aberta
zombaCabeca 10.5 10.7 ZOMBA: a cabeça de mau não vai para trás
zombaCabecaLimite 10.5 10.7 ZOMBA: a cabeça de mau não vai para trás (cabeca·(−lado) 0.00
zombaQueixoLimite 10.5 10.7 ZOMBA: o queixo de mau não está erguido (ergue 0.000
zombaSemDedo 10.5 10.7 ZOMBA: mau sem o DEDO
zombaDentro 10.5 10.7 ZOMBA: o dedo de mau não sai para o lado
zombaDentroLimite 10.5 10.7 ZOMBA: o dedo de mau não sai para o lado (o punho 29.99
zombaLado 10.5 10.7 ZOMBA: o dedo de mau aponta para o lado OPOSTO
paraisoDisco 34.6 34.8 peça de luz REDONDA
paraisoCorpo 34.6 34.8 PARAÍSO: luz no corpo de bom
paraisoFalta 34.6 34.8 coluna incompleta (11 de 12
paraisoAlta 34.6 34.8 não encosta no chão
paraisoAltaLimite 34.6 34.8 não encosta no chão (base a 0.100
paraisoDentro 34.6 34.8 nasce DENTRO do quadro
paraisoDentroLimite 34.6 34.8 nasce DENTRO do quadro (topo em 0.99
paraisoFora 34.6 34.8 bom fora da parte cheia
paraisoForaLimite 34.6 34.8 bom fora da parte cheia da luz (0.600
paraisoFraca 34.6 34.8 a luz fraca à frente
paraisoFracaLimite 34.6 34.8 a luz fraca à frente de
paraisoSemPoca 34.6 34.8 PARAÍSO: a poça não está no chão
acolheSemCulpa 41.5 42.9 não começa com o rosto da culpa
acolheFecha 41.5 42.9 o rosto de bom não se abre no fim
acolheTarde 41.5 42.9 o rosto de bom não se abre no fim
acolheSemLuz 41.5 42.9 ACOLHIDO: sem a luz atrás de bom
mudaPouco 46.9 47.9 MUDA: a luz atrás de bom cresce só
mudaLimite 46.9 47.9 MUDA: a luz atrás de bom cresce só 7.
sofre 4.4 4.6 SOFRIMENTO no rosto de bom ('chora'
sofreLimite 4.4 4.6 SOFRIMENTO no rosto de bom ('abatido'
L
# o mesmo da N2 com 6 quadros (naoCinto6) NÃO pode acusar (a conta é UMA por quadro)
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/150-bom-ladrao naoCinto6 4.25 4.9 2>&1 | grep -c "PALMA DO NÃO no CINTO"); echo "naoCinto6 (precisa 0) => $r"
# [rev 1] a conta da ZB é por quadro: o rosto vizinho ('confuso') em UM só quadro acusa EXATAMENTE 1 quadro (nem 0, nem o plano todo)
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/150-bom-ladrao zombaRostoLimite 11.3 11.7 2>&1 | grep "✗" | tr '|' '\n' | grep -c "família do sorrisoFalso ('confuso'"); echo "zombaRostoLimite1 (precisa 1) => $r"
