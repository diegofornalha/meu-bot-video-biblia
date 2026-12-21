# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro). [165] Os herdados de 128/133/137/139/148/150/159
#   REMAPEADOS para os planos da 165: o corpo SOZINHO e parado = o VELHO no 09 (16,3–17,2: a mão só sobe em 17,2); o corte com a MESMA pessoa dos dois lados = 21 → 22
#   (JOÃO, 42,88); o contraluz, a luz que cresce, o glow no chão e a MD = João no 24; o glow duro, as mãos dadas, a VC e o "você" = a mulher que chorava e a amiga no 13;
#   a OL = Jesus no 16; a E9 = Jesus no 07 e no 30; a R1 = Pedro no 08; o PARAÍSO = a coluna do 28; o OB = a balança do 12/15; o TP = o corte 21 → 22. Os [165] no fim
#   (cada regra nova com o caso que falha e o caso no LIMITE EXATO). Retirados por falta de cena (além dos já retirados antes): os de 159 bandeja, cerco, cercoBaixa, cercoLado, compara, comparaFim, comparaMeio, nome, robusto, tesouro, vinho (cerco, vinho/bandeja,
#   [r1 · higiene] pelePerde/peleBab testam a PJ de 159 (os grupos herdados magos/babilônios/judeus, cartões que não aparecem em 165): mantida e testada como está.
#   [r1] novos: fpPes/fpLimite (FP, pés na cabeça) e apAntebraco/apLimite (AP, apontar o morro).
#   [r2] baConcha → baTigela; novos otAsas/otLimite (OT) e tgEscondida/tgPequena/tgLimite (TG). [r3] TG: tgClaro/tgClaroLimite (interior ≥ 40 abaixo do exterior),
#   tgCentro/tgCentroLimite (fundo não mais claro que a parede), tgTras/tgTrasLimite (a borda de trás na frente do cartão).
#   [r3 · conferência] TG: tgPele/tgPeleLimite (o exterior ≥ 40 de luminância longe da pele de quem segura, regra 55).
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/165-bem-aventurancas $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 16.6 17.0 cortado
citado 0 0.6 citado
antebracoX 16.6 17.0 EM X
bracosX 16.6 17.0 BRAÇOS EM X
quadril 16.6 17.2 QUADRIL
piscaChave 0.1 0.3 PISCA
fala 16.6 17.0 fala(
brilho 16.4 17.2 brilho
brilhoCorte 7.15 7.6 BRILHO salta
cabecaFora 16.6 17.0 cabeça fora
fatia 16.6 17.1 FATIA
cabecas 16.6 17.1 CABEÇAS DESENHADAS
translucido 16.6 17.1 TRANSLÚCIDO
tinge 16.4 17.0 COR DO ROSTO de povo1
tingeCorte 42.7 43.1 COR DO ROSTO de joao
jumpCut 42.7 43.1 JUMP CUT
exprCorte 42.7 43.1 EXPRESSÃO
olhosCorte 42.7 43.1 OLHOS de joao
olhoCorte 42.7 43.1 OLHO DESENHADO de joao
poseSalta 42.5 43.1 ERGUIDA cai
maoBarba 16.6 17.0 própria cabeça
maoBarbaAberto 16.6 17.1 de povo1 a 3.0% do contorno
maoMeio 16.6 17.3 no meio
brilhoLonge 47.9 48.3 longe dele
sentado 16.6 17.0 SENTADO
ajoelhadoFora 16.6 17.0 AJOELHADO fora
luzFrente 47.9 48.3 LUZ NA FRENTE
raiva 16.6 17.0 raiva
figuraLuz 16.6 17.0 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 16.6 17.0 apontado
poseSalta61 42.5 43.1 ERGUIDA cai
jumpCut14 42.7 43.1 JUMP CUT
jumpCutAngulo 42.7 43.1 mesmo ângulo
jumpCutAnguloLimite 42.7 43.1 mesmo ângulo
arestaCenario 16.6 17.0 ARESTA de cenário
arestaDentro 16.6 17.0 ARESTA de cenário vertical
arestaMeioEscondida 16.6 17.0 ARESTA de cenário vertical
arestaHorizontal 16.6 17.0 ARESTA de cenário horizontal
poseSaltaBaixa 42.5 43.1 POSE salta
maoPeito 16.6 17.0 MÃO NO PEITO de povo1
maoPeitoLimite 16.6 17.0 MÃO NO PEITO de povo1
bracoMenor 16.6 17.0 BRAÇO em "<"
bracoMenorLimite 16.6 17.0 BRAÇO em "<"
copaCabeca 16.5 16.9 COPA de arbusto atrás da cabeça de povo1
copaCabecaLimite 16.5 16.9 COPA de arbusto atrás da cabeça de povo1
maoSalta 16.5 16.9 SALTA
maoSaltaLimite 16.5 16.9 SALTA
bracosW 16.6 17.0 BRAÇOS EM W
bracosWLimite 16.6 17.0 BRAÇOS EM W
punhosW 16.6 17.0 PUNHOS ALTOS EM W
punhosWLimite 16.5 16.8 PUNHOS ALTOS EM W
punhosJuntos 16.6 17.0 PUNHOS JUNTOS
punhosJuntosLimite 16.6 17.0 PUNHOS JUNTOS
darOmbros 16.6 17.0 palma para cima no QUADRIL
darOmbrosLimite 16.6 17.0 palma para cima no QUADRIL
darOmbros2Limite 16.6 17.0 DUAS palmas
maosDadas 24.45 24.75 de mãos dadas
glowChao 47.9 48.1 GLOW CORTADO NO CHÃO
glowChaoLimite 47.9 48.1 GLOW CORTADO NO CHÃO: degrau de 8
naoCinto 16.6 17.1 PALMA DO NÃO no CINTO: povo1
naoCintoLimite 16.45 17.1 PALMA DO NÃO no CINTO: povo1 com a palma aberta e o punho abaixo de v 540 por 7 quadros (> 6
glowDuro 23.9 24.3 GLOW COM BORDA DURA
glowDuroLimite 23.9 24.3 GLOW COM BORDA DURA: a peça 'q' salta 12.
raivaFilho 15.4 15.8 RAIVA no rosto de pedro
peleServo 16.6 17.0 PELE de servo fora da faixa
peleServoLimite 16.6 17.0 PELE de servo fora da faixa (-30.
jesusSorri 13.0 13.4 EXPRESSÃO de jesus proibida
jesusCalmo 60.2 60.6 EXPRESSÃO de jesus proibida
naoOi 16.6 16.8 PALMA "OI": a palma de pé de povo1
naoOiLimite 16.6 16.8 PALMA "OI": a palma de pé de povo1 30.0
cruzaOutro 16.6 17.0 BRAÇOS CRUZADOS em povo1
peleSac 16.5 16.9 PELE de sac fora da faixa
peleSacLimite 16.5 16.9 PELE de sac fora da faixa (-30.
grupoEscuro 16.5 16.9 PELE: os humildes
grupoEscuroLimite 16.5 16.9 PELE: os humildes 10.
grupoClaro 16.5 16.9 mais escuro que o grupo familia
grupoClaroLimite 16.5 16.9 mais escuro que o grupo familia
semSacEscuro 16.5 16.9 nenhum sacerdote abaixo
semSacEscuroLimite 16.5 16.9 nenhum sacerdote abaixo
semHumClaro 16.5 16.9 nenhum humilde acima
semHumClaroLimite 16.5 16.9 nenhum humilde acima
luzMenteFraca 47.9 48.3 LUZ atrás de joao fraca
luzMenteLimite 47.9 48.3 LUZ atrás de joao fraca
peleMau 16.6 16.8 PELE de mau fora da faixa
peleMauLimite 16.6 16.8 PELE de mau fora da faixa (-30.
viraNao 23.9 24.75 VIRA A CARA: vizinha não vira para o alvo
viraLimite 23.9 24.75 VIRA A CARA: vizinha não vira para o alvo (look·dir 0.299
viraJa 23.9 24.75 VIRA A CARA: vizinha já começa olhando
viraJaLimite 23.9 24.75 VIRA A CARA: vizinha já começa olhando para o lado do alvo (look·dir 0.001
olhaNao 27.4 28.4 OLHA: jesus não vira para o alvo
olhaLimite 27.4 28.4 OLHA: jesus não vira para o alvo (look·dir 0.299
olhaJaLimite 27.4 28.4 OLHA: jesus já começa olhando para o lado do alvo (look·dir 0.001
tuDentro 24.45 24.7 VOCÊ: a palma de povo2 não sai para o lado
tuLimite 24.45 24.7 VOCÊ: a palma de povo2 não sai para o lado (o punho 29.99
tuSemConcha 24.45 24.7 VOCÊ: povo2 sem a palma em concha
tuLado 24.45 24.7 VOCÊ: a palma de povo2 vai para o lado OPOSTO
paraisoDisco 54.6 54.8 peça de luz REDONDA
paraisoCorpo 54.6 54.8 PARAÍSO: luz no corpo de joao
paraisoFalta 54.6 54.8 coluna incompleta (11 de 12
paraisoAlta 54.6 54.8 não encosta no chão
paraisoAltaLimite 54.6 54.8 não encosta no chão (base a 0.100
paraisoDentro 54.6 54.8 nasce DENTRO do quadro
paraisoDentroLimite 54.6 54.8 nasce DENTRO do quadro (topo em 0.99
paraisoFora 54.6 54.8 joao fora da parte cheia
paraisoForaLimite 54.6 54.8 joao fora da parte cheia da luz (0.600
paraisoFraca 54.6 54.8 a luz fraca à frente
paraisoFracaLimite 54.6 54.8 a luz fraca à frente de
paraisoSemPoca 54.6 54.8 PARAÍSO: a poça não está no chão
mudaPouco 46.6 48.0 MUDA: a luz atrás de joao cresce só
mudaLimite 46.6 48.0 MUDA: a luz atrás de joao cresce só 7.
pelePerde 16.5 16.9 PELE: quem fica pior
pelePerdeLimite 16.5 16.9 PELE: quem fica pior (outros e magos) -10.
peleBab 16.5 16.9 PELE: babilônios e judeus
peleBabLimite 16.5 16.9 PELE: babilônios e judeus a -10.
objBorda 22.4 22.8 OBJETO DO VERBO a balança a menos de 5% da borda
objBordaLimite 26.0 26.4 OBJETO DO VERBO a balança a menos de 5% da borda (x
teleporte 42.75 43.0 TELEPORTE de joao no corte 21 rejeitado → 22 sai
teleporteLimite 42.75 43.0 TELEPORTE de joao no corte 21 rejeitado → 22 sai (mesmo ângulo
peleRej 16.5 16.9 PELE: quem rejeita/briga
peleRejLimite 16.5 16.9 PELE: quem rejeita/briga -10.
pelePobre 16.5 16.9 PELE: o pobre
pelePobreLimite 16.5 16.9 PELE: o pobre -10.
prPerto 41.5 41.9 PERSEGUIÇÃO COM CONTATO: colega
prLimite 41.5 41.9 PERSEGUIÇÃO COM CONTATO: colega a 7.99
baTigela 17.9 18.3 BEM-AVENTURANÇA "pobre": povo1 sem a tigela
baChora 19.0 19.4 BEM-AVENTURANÇA "chora": vizinha
baPeito 20.78 20.92 BEM-AVENTURANÇA "manso": vizinho
baBalanca 22.4 22.8 BEM-AVENTURANÇA "justiça"
baBalancaLimite 22.4 22.8 BEM-AVENTURANÇA "justiça": a balança quase equilibrada (14.999
baHerda 25.35 25.7 BEM-AVENTURANÇA "herdar": vizinho
baSaciado 26.8 27.2 BEM-AVENTURANÇA "saciado"
baSaciadoLimite 26.8 27.2 BEM-AVENTURANÇA "saciado": a balança ainda torta (1.001
csTriste 24.5 24.75 CONSOLO: vizinha sem o rosto alegre
csLonge 24.5 24.75 CONSOLO: povo2 longe de vizinha
csLimite 24.5 24.75 CONSOLO: povo2 longe de vizinha (rostos a 1.2001
csAntes 23.35 23.55 CONSOLO: vizinha já sorri
pzNaoVira 36.0 36.4 PAZ: falador não vira
pzLimite 36.0 36.4 PAZ: falador não vira para o outro (look·dir 0.299
pzJa 34.5 34.9 PAZ: falador já começa
pzJaLimite 34.5 34.9 PAZ: falador já começa olhando para o outro (look·dir 0.000
pzMeio 35.0 35.4 PAZ: f2 (quem faz a paz) fora do meio
deFigura 54.6 55.0 DEUS SÓ COMO LUZ: o cartão de jesus
deLimite 54.6 55.0 DEUS SÓ COMO LUZ: o cartão de jesus no plano da coluna (centro em x
seMeio 13.0 13.4 SENTA: jesus não está sentado
seLimite 13.0 13.4 SENTA: jesus não está sentado (aj 0.9899
fpPes 1.0 1.4 PÉS NA CABEÇA: os pés de fiel
fpLimite 1.0 1.4 PÉS NA CABEÇA: os pés de fiel a 4.99
apAntebraco 25.4 25.7 APONTA O MORRO: 
apLimite 25.4 25.7 APONTA O MORRO: a mão de vizinho a 30.0001
otAsas 16.5 16.9 BRAÇO EM T com a mão no ombro: povo1
otLimite 16.5 16.9 BRAÇO EM T com a mão no ombro: povo1 esquerdo (cotovelo 59.9999
tgEscondida 17.5 17.9 TIGELA de povo1 fora do quadro ou escondida
tgPequena 17.5 17.9 TIGELA de povo1 pequena
tgLimite 17.5 17.9 TIGELA de povo1 pequena: 7.99
tgClaro 17.5 17.9 TIGELA de povo1 com o interior claro: a parede de dentro só 0.0000
tgClaroLimite 17.5 17.9 TIGELA de povo1 com o interior claro: a parede de dentro só 39.9999
tgCentro 17.5 17.9 TIGELA de povo1 com o CENTRO CLARO
tgCentroLimite 17.5 17.9 TIGELA de povo1 com o CENTRO CLARO: o fundo 0.0001 acima da parede
tgTras 17.5 17.9 TIGELA de povo1 com a BORDA DE TRÁS atrás do cartão (-20.0000
tgTrasLimite 17.5 17.9 TIGELA de povo1 com a BORDA DE TRÁS atrás do cartão (-0.0500
tgPele 17.5 17.9 TIGELA de povo1 da cor da PELE: o exterior só 0.0000
tgPeleLimite 17.5 17.9 TIGELA de povo1 da cor da PELE: o exterior só 39.9999
L
# o mesmo da N2 com 6 quadros (naoCinto6) NÃO pode acusar (a conta é UMA por quadro)
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/165-bem-aventurancas naoCinto6 16.45 17.1 2>&1 | grep -c "PALMA DO NÃO no CINTO"); echo "naoCinto6 (precisa 0) => $r"
