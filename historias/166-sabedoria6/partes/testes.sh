# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro). [166] Os herdados de 159 REMAPEADOS para os planos
#   da 166 (o BUSCADOR SOZINHO no 02, 2,90–7,62; o corte com a MESMA pessoa: 01 → 02, 2,90 s; o brilho do corte 02 → 03; a luz que cresce atrás da VIZINHA no 15; o glow
#   duro na parede do 12; o VIRA no 07 e o OLHA no 03; o teleporte no corte 09 → 10); retirados por falta de cena (as regras ficam na AUDIT): mãos dadas, E9 (rei/Jesus),
#   TU, PZ paraíso, CT cerco, bandeja, TR nome, CP compara, RB robustos, TS tesouro. No fim, os [166] (SB, LT, CH, MU, PO, AU, PE): cada regra nova com o caso que falha
#   e o caso no LIMITE EXATO (o valor posto logo além do limite por bissecção na própria medida: também precisa acusar — regra 140)
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/166-sabedoria6 $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 4.4 4.8 cortado
citado 9.1 9.5 citado
antebracoX 4.4 4.8 EM X
bracosX 4.4 4.8 BRAÇOS EM X
quadril 4.4 5.0 QUADRIL
piscaChave 0.1 0.3 PISCA
fala 4.4 4.8 fala(
brilho 4.2 5.0 brilho
brilhoCorte 7.35 7.85 BRILHO salta
cabecaFora 4.4 4.8 cabeça fora
fatia 4.4 4.9 FATIA
cabecas 4.4 4.9 CABEÇAS DESENHADAS
translucido 4.4 4.9 TRANSLÚCIDO
tinge 4.2 4.8 COR DO ROSTO de buscador
tingeCorte 2.7 3.1 COR DO ROSTO de buscador
jumpCut 2.7 3.1 JUMP CUT
exprCorte 2.7 3.1 EXPRESSÃO
olhosCorte 2.7 3.1 OLHOS de buscador
olhoCorte 2.7 3.1 OLHO DESENHADO de buscador
poseSalta 2.5 3.1 ERGUIDA cai
maoBarba 4.4 4.8 própria cabeça
maoBarbaAberto 4.4 4.9 de buscador a 3.0% do contorno
maoMeio 4.4 5.1 no meio
brilhoLonge 51.8 52.2 longe dele
sentado 4.4 4.8 SENTADO
ajoelhadoFora 4.4 4.8 AJOELHADO fora
luzFrente 51.8 52.2 LUZ NA FRENTE
raiva 4.4 4.8 raiva
figuraLuz 4.4 4.8 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 4.4 4.8 apontado
poseSalta61 2.5 3.1 ERGUIDA cai
jumpCut14 2.7 3.1 JUMP CUT
jumpCutAngulo 2.7 3.1 mesmo ângulo
jumpCutAnguloLimite 2.7 3.1 mesmo ângulo
arestaCenario 4.4 4.8 ARESTA de cenário
arestaDentro 4.4 4.8 ARESTA de cenário vertical
arestaMeioEscondida 4.4 4.8 ARESTA de cenário vertical
arestaHorizontal 4.4 4.8 ARESTA de cenário horizontal
poseSaltaBaixa 2.5 3.1 POSE salta
maoPeito 4.4 4.8 MÃO NO PEITO de buscador
maoPeitoLimite 4.4 4.8 MÃO NO PEITO de buscador
bracoMenor 4.4 4.8 BRAÇO em "<"
bracoMenorLimite 4.4 4.8 BRAÇO em "<"
copaCabeca 3.0 3.4 COPA de arbusto atrás da cabeça de buscador
copaCabecaLimite 3.0 3.4 COPA de arbusto atrás da cabeça de buscador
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
glowChao 49.6 49.8 GLOW CORTADO NO CHÃO
glowChaoLimite 49.6 49.8 GLOW CORTADO NO CHÃO: degrau de 8
naoCinto 4.4 4.9 PALMA DO NÃO no CINTO: buscador
naoCintoLimite 4.25 4.9 PALMA DO NÃO no CINTO: buscador com a palma aberta e o punho abaixo de v 540 por 7 quadros (> 6
glowDuro 43.5 43.9 GLOW COM BORDA DURA
glowDuroLimite 43.5 43.9 GLOW COM BORDA DURA: a peça 'q' salta 12.
raivaFilho 4.5 4.9 RAIVA no rosto de buscador
peleServo 4.4 4.8 PELE de servo fora da faixa
peleServoLimite 4.4 4.8 PELE de servo fora da faixa (-30.
naoOi 4.4 4.6 PALMA "OI": a palma de pé de buscador
naoOiLimite 4.4 4.6 PALMA "OI": a palma de pé de buscador 30.0
cruzaOutro 4.4 4.8 BRAÇOS CRUZADOS em buscador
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
luzMenteFraca 51.8 52.2 LUZ atrás de vizinha fraca
luzMenteLimite 51.8 52.2 LUZ atrás de vizinha fraca
peleMau 4.4 4.6 PELE de mau fora da faixa
peleMauLimite 4.4 4.6 PELE de mau fora da faixa (-30.
viraNao 24.7 25.8 VIRA A CARA: buscador não vira para o alvo
viraLimite 24.7 25.8 VIRA A CARA: buscador não vira para o alvo (look·dir 0.299
viraJa 24.7 25.8 VIRA A CARA: buscador já começa olhando
viraJaLimite 24.7 25.8 VIRA A CARA: buscador já começa olhando para o lado do alvo (look·dir 0.001
olhaNao 10.15 11.25 OLHA: buscador não vira para o alvo
olhaLimite 10.15 11.25 OLHA: buscador não vira para o alvo (look·dir 0.299
olhaJaLimite 10.15 11.25 OLHA: buscador já começa olhando para o lado do alvo (look·dir 0.001
mudaPouco 50.4 52.0 MUDA: a luz atrás de vizinha cresce só
mudaLimite 50.4 52.0 MUDA: a luz atrás de vizinha cresce só 7.
pelePerde 3.0 3.4 PELE: quem fica pior
pelePerdeLimite 3.0 3.4 PELE: quem fica pior (outros e magos) -10.
peleBab 3.0 3.4 PELE: babilônios e judeus
peleBabLimite 3.0 3.4 PELE: babilônios e judeus a -10.
vinhoTonto 4.4 4.8 VINHO: rosto de embriaguez em buscador
vinhoCansado 4.4 4.8 VINHO: rosto de embriaguez em buscador ('tired')
objBorda 0.5 0.9 OBJETO DO VERBO a lamparina (a Sabedoria) a menos de 5% da borda
objBordaLimite 0.5 0.9 OBJETO DO VERBO a lamparina (a Sabedoria) a menos de 5% da borda (x
teleporte 32.85 33.15 TELEPORTE de buscador no corte 09 medita → 10 prudencia
teleporteLimite 32.85 33.15 TELEPORTE de buscador no corte 09 medita → 10 prudencia (mesmo ângulo Δ 0.0° < 15°, mesmo tamanho Δ 0.0% < 15%, muda 10.00
sabFigura 0.5 0.9 SABEDORIA: o cartão de fiel
sabFiguraLimite 0.5 0.9 SABEDORIA: o cartão de fiel (fora do _foco) no plano da lamparina (x 0.9999
sabLuz 0.5 0.9 SABEDORIA: figura de luz buscador
lampPequena 10.45 10.6 LAMPARINA com
lampPequenaLimite 10.45 10.6 LAMPARINA com 9.99
lampTarde 19.4 19.53 LAMPARINA ainda surgindo
lampTardeLimite 19.4 19.53 LAMPARINA ainda surgindo no fim da palavra (18.99–19.52: escala 0.999
chamaPequena 4.4 4.8 CHAMA da lamparina em 0.5000
chamaPequenaLimite 4.4 4.8 CHAMA da lamparina em 0.8999
florViva 5.7 6.1 FLOR: a cabeça desceu só
florVivaLimite 5.7 6.1 FLOR: a cabeça desceu só 14.9
florBorda 4.4 4.8 FLOR a menos de 5% da borda
florBordaLimite 4.4 4.8 FLOR a menos de 5% da borda (x -0.900
portaLonge 28.0 28.4 PORTA: a lamparina a 1.0000 m
portaLongeLimite 28.0 28.4 PORTA: a lamparina a 0.6001 m
portaAr 28.0 28.4 PORTA: a lamparina fora do degrau
portaArLimite 28.0 28.4 PORTA: a lamparina fora do degrau (y 0.130
portaFora 28.0 28.4 PORTA: o vão da porta fora do quadro
portaForaLimite 28.0 28.4 PORTA: o vão da porta fora do quadro (-0.900
aureola 38.0 38.4 AURÉOLA: brilho da lamparina na cabeça de buscador
aureolaLimite 38.0 38.4 AURÉOLA: brilho da lamparina na cabeça de buscador
pedraLonge 41.0 41.4 PEDRA: a mão
pedraLongeLimite 41.0 41.4 de buscador a 2.50% > 2.5%
pedraAr 43.5 43.9 PEDRA solta no ar
pedraArLimite 43.5 43.9 PEDRA solta no ar (base 0.020
pedraFora 40.6667 40.75 PEDRA fora da tela enquanto buscador a segura
pedraForaLimite 40.6667 40.75 PEDRA fora da tela enquanto buscador a segura (x
mantoLuz 47.0 47.3 MANTO de vizinha acende
mantoLuzLimite 47.0 47.3 MANTO de vizinha acende +12.
L
# o mesmo da N2 com 6 quadros (naoCinto6) NÃO pode acusar (a conta é UMA por quadro)
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/166-sabedoria6 naoCinto6 4.25 4.9 2>&1 | grep -c "PALMA DO NÃO no CINTO"); echo "naoCinto6 (precisa 0) => $r"
