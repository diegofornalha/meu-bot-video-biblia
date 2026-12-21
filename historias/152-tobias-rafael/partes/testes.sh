# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro). [152] Os herdados de 128/133/137/139 REMAPEADOS para os
#   planos da 152 (o corpo: TOBIAS SOZINHO no 22, 47,60–51,28; o corte com a MESMA pessoa dos dois lados: 07 → 08, Tobias, 15,80 s; o corte 04 → 05 para o brilho; a luz
#   atrás de Rafael no 11; a parede da praça no 01; Tobit que aponta no 06; a moldura do 20b); os [152] no fim (cada regra nova com o caso no LIMITE EXATO).
#   Retirados: os de 148 (VA, NV, AR, CZ, P6, GR, LZ: a auditoria148 saiu com a vinha e a poça do Reino), a LUZ DA MENTE (L1: não há _luzMente), o "não" de cabeça (NG: não
#   há _nao139) e o E9 (Jesus/rei não aparecem) — as regras ficam na AUDIT, sem cena. (148 já tinha tirado: o FEIXE, a OFERTA, o PASSO, a DÚVIDA, o pão, a bolsa, a
#   tigela, as tábuas, a TRANCA, a luz da CASA, o AFASTAR, o COCHICHO, a PORTA, o NICHO, Q1, S1, K3/K9/RO e os de 139)
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/152-tobias-rafael $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 49.0 49.4 cortado
citado 0 0.6 citado
antebracoX 49.0 49.4 EM X
bracosX 49.0 49.4 BRAÇOS EM X
quadril 49.0 49.6 QUADRIL
piscaChave 0.1 0.3 PISCA
fala 49.0 49.4 fala(
brilho 48.8 49.6 brilho
brilhoCorte 8.7 9.2 BRILHO salta
cabecaFora 49.0 49.4 cabeça fora
fatia 49.0 49.5 FATIA
cabecas 49.0 49.5 CABEÇAS DESENHADAS
translucido 49.0 49.5 TRANSLÚCIDO
tinge 48.8 49.4 COR DO ROSTO de tobias
tingeCorte 15.6 16.0 COR DO ROSTO de tobias
jumpCut 15.6 16.0 JUMP CUT
exprCorte 15.6 16.0 EXPRESSÃO
olhosCorte 15.6 16.0 OLHOS de tobias
olhoCorte 15.6 16.0 OLHO DESENHADO de tobias
poseSalta 15.4 16.0 ERGUIDA cai
maoBarba 49.0 49.4 própria cabeça
maoBarbaAberto 49.0 49.5 de tobias a 3.0% do contorno
maoMeio 49.0 49.7 no meio
brilhoLonge 25.5 25.9 longe dele
sentado 49.0 49.4 SENTADO
ajoelhadoFora 49.0 49.4 AJOELHADO fora
luzFrente 25.5 25.9 LUZ NA FRENTE
raiva 49.0 49.4 raiva
figuraLuz 49.0 49.4 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 49.0 49.4 apontado
poseSalta61 15.4 16.0 ERGUIDA cai
jumpCut14 15.6 16.0 JUMP CUT
jumpCutAngulo 15.6 16.0 mesmo ângulo
jumpCutAnguloLimite 15.6 16.0 mesmo ângulo
arestaCenario 49.0 49.4 ARESTA de cenário
arestaDentro 49.0 49.4 ARESTA de cenário vertical
arestaMeioEscondida 49.0 49.4 ARESTA de cenário vertical
arestaHorizontal 49.0 49.4 ARESTA de cenário horizontal
poseSaltaBaixa 15.4 16.0 POSE salta
lamparina 49.0 49.4 LAMPARINA
maoPeito 49.0 49.4 MÃO NO PEITO de tobias
maoPeitoLimite 49.0 49.4 MÃO NO PEITO de tobias
bracoMenor 49.0 49.4 BRAÇO em "<"
bracoMenorLimite 49.0 49.4 BRAÇO em "<"
copaCabeca 3.0 3.4 COPA de arbusto atrás da cabeça de tobit
copaCabecaLimite 3.0 3.4 COPA de arbusto atrás da cabeça de tobit
maoSalta 48.9 49.3 SALTA
maoSaltaLimite 48.9 49.3 SALTA
bracosW 49.0 49.4 BRAÇOS EM W
bracosWLimite 49.0 49.4 BRAÇOS EM W
punhosW 49.0 49.4 PUNHOS ALTOS EM W
punhosWLimite 48.9 49.2 PUNHOS ALTOS EM W
punhosJuntos 49.0 49.4 PUNHOS JUNTOS
punhosJuntosLimite 49.0 49.4 PUNHOS JUNTOS
darOmbros 49.0 49.4 palma para cima no QUADRIL
darOmbrosLimite 49.0 49.4 palma para cima no QUADRIL
darOmbros2Limite 49.0 49.4 DUAS palmas
maosDadas 12.0 12.4 de mãos dadas
glowChao 52.0 52.2 GLOW CORTADO NO CHÃO
glowChaoLimite 52.0 52.2 GLOW CORTADO NO CHÃO: degrau de 8
naoCinto 49.0 49.5 PALMA DO NÃO no CINTO: tobias com a palma aberta
naoCintoLimite 48.85 49.5 PALMA DO NÃO no CINTO: tobias com a palma aberta e o punho abaixo de v 540 por 7 quadros (> 6
glowDuro 0.5 0.9 GLOW COM BORDA DURA
glowDuroLimite 0.5 0.9 GLOW COM BORDA DURA: a peça 'q' salta 12.
raivaFilho 49.0 49.4 RAIVA no rosto de tobias
peleServo 49.0 49.4 PELE de servo fora da faixa
peleServoLimite 49.0 49.4 PELE de servo fora da faixa (-30.
apontaAlto 12.6 13.0 APONTA:
apontaLimite 12.6 13.0 APONTA: o braço de tobit a 31°
naoOi 49.0 49.2 PALMA "OI": a palma de pé de tobias
naoOiLimite 49.0 49.2 PALMA "OI": a palma de pé de tobias 30.0
jesusMoldura 45.5 45.9 jesus DENTRO da moldura
cegoVe 2.0 2.4 CEGO: Tobit já VÊ
cegoVeLimite 1.9 2.2 (ve 0.001 > 0)
cegoOlhos 9.0 9.4 CEGO: Tobit sem os olhos de cego
curaFalta 76.3 76.7 CURA incompleta
curaFaltaLimite 80.9 81.1 (ve 0.999 < 1)
peixeFora 39.5 39.9 PEIXE cortado
peixeForaLimite 39.5 39.9 PEIXE cortado pela borda (x -1.000
peixePequeno 39.5 39.9 PEIXE pequeno
peixePequenoLimite 39.5 39.9 PEIXE pequeno: 9.99%
peixeParado 34.6 35.95 PEIXE PUXADO anda só
peixeParadoLimite 34.6 35.95 PEIXE PUXADO anda só 14.99%
maoPeixe 35.0 35.4 MÃO de Tobias a
maoPeixeLimite 35.0 35.4 do peixe que ela segura (> 3%)
anjoCedo 25.5 25.9 ANJO DE LUZ anjo1
anjoCedoLimite 76.97 77.12 ANJO DE LUZ anjo1 visível em 77.04
rafaelEncolhe 77.2 77.4 RAFAEL ENCOLHE
rafaelEncolheLimite 80.36 80.47 (escala 0.999 < 1 em 80.427
tampaSolta 63.25 63.5 TAMPA solta
tampaSoltaLimite 63.25 63.5 a 3.01% dela
jarroCedo 63.6 64.0 JARRO fechado
jarroCedoLimite 63.9 64.1 (ks 0.999 < 1)
felDentro 73.7 74.0 FEL: a mão a
felDentroLimite 73.7 74.0 a 2.99% do contorno
felLonge 73.7 74.0 FEL: a mão LONGE
felLongeLimite 73.7 74.0 (8.01% > 8%)
caoFora 28.0 28.4 CACHORRO cortado
caoForaLimite 28.0 28.4 ..1.000)
casalJunto 66.0 66.4 CASAL
casalLimite 66.0 66.4 a 24.99% da largura
peixeUmaMao 34.8 35.1 PEIXE sem as DUAS mãos
peixeUmaMaoLimite 34.35 34.5 direita 3.01%
peixeSozinho 34.85 35.1 PEIXE ANDA SOZINHO
peixeSozinhoLimite 35.78 35.9 ANDA SOZINHO: 0.51 cm
luz39Fraca 80.43 80.6 LUZ DE RAFAEL fraca
luz39Limite 80.43 80.5 só +39.8 de luminância
luz39Cai 80.95 81.15 LUZ DE RAFAEL ENFRAQUECE
L
# o mesmo da N2 com 6 quadros (naoCinto6) NÃO pode acusar (a conta é UMA por quadro)
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/152-tobias-rafael naoCinto6 48.85 49.5 2>&1 | grep -c "PALMA DO NÃO no CINTO"); echo "naoCinto6 (precisa 0) => $r"
