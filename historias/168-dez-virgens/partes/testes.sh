# sh historias/168-dez-virgens/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/168-dez-virgens
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 12.0 12.4 p1 cortado
citado 0.1 0.5 citado
antebracoX 12.0 12.4 EM X
cotoveloVira 12.1 12.5 COTOVELO
fala 12.0 12.4 FALA com olhos
brilho 42.2 43.0 brilho
brilhoCorte 3.9 4.6 BRILHO salta
cabecaFora 5.6 6.0 cabeça fora
palmaVertical 12.0 12.4 PALMA VERTICAL
fatia 5.6 6.0 FATIA
maosDadas 5.6 6.0 MÃOS de
maoCabeca 5.6 6.0 na cabeça de p4
bracoT 34.0 34.4 BRAÇO EM T
grupoPouco 5.6 6.0 GRUPO
ceuFaixa 5.6 6.0 céu cinza
altZero 12.0 12.4 _alt = 0
figRosto 5.6 6.0 FIGURANTE p4 com o rosto coberto
surge 5.0 5.6 SURGE
citadoEscondido 0.1 0.5 CITADO noivo com o rosto escondido
rostoFig 5.6 6.0 ROSTO de p4
translucido 5.6 6.0 TRANSLÚCIDO
tinge 42.2 43.0 COR DO ROSTO de noivo
cabeca12 5.6 6.0 CABEÇAS DESENHADAS
sentado 5.6 6.0 SENTADO
figuraLuz 12.0 12.4 FIGURA DE LUZ
letra 12.0 12.4 TRAÇOS
luzFora 12.0 12.4 LUZ DIVINA acesa
maoBarba 53.0 53.4 MÃO direita de noivo
cabeloMao 34.0 34.4 regra 199
bordaV10 5.6 6.0 (< 5%: nomeado
sentadoFrente 42.6 43.0 SENTADO
estrelaCabeca 59.0 59.4 ESTRELA encostada
arcoForaPlano 59.0 59.4 ARCO-ÍRIS fora
estrelaGrande 59.0 59.3 ESTRELA grande
ceuClaroEstrelas 59.0 59.3 céu CLARO
bracoSome 12.0 12.4 SOME/APARECE
pupilaAlta 59.0 59.3 PUPILAS NO ALTO
gloriaVolta 59.0 59.3 GLÓRIA de feixes
jumpCut 35.2 35.6 JUMP CUT
maoCai 35.2 35.6 ERGUIDA cai
poseSalta 35.2 35.6 POSE salta
tingeCorte 35.2 35.6 COR DO ROSTO de p1
sonoTonto 18.8 19.2 SONO: i3 com cara
v1Escura 5.6 6.0 PELE:
lp251 12.0 12.4 LÂMPADA: a mão
lpCone 12.0 12.4 SEM a gota
lpNoivo 42.6 43.0 LÂMPADA na mão do noivo
apPrud 12.0 12.4 APAGA: a lâmpada da PRUDENTE
apImpr 9.0 9.4 APAGA: a lâmpada de
ol251 12.0 12.4 POTINHO: a mão de p1
olImpr 9.0 9.4 POTINHO na mão de
olSome 12.0 12.4 POTINHO SOME
ob901 12.0 12.4 OBJETO DO VERBO
pt301 46.5 46.9 PORTA se move com a mão
ptSemMao 46.5 46.9 PORTA gira sem mão
ptRaio 45.0 45.4 no raio da FOLHA
qnLum 5.6 6.0 NOITE: o alto do céu
qn4 5.6 6.0 NOITE: só 4
ct299 1.9 2.3 CONTAGEM: i4 com
ctFora 1.9 2.3 CONTAGEM: i5
soQueixo 18.8 19.2 SONO: i3 dormindo
nbBrilho 0.1 0.5 NOIVO com brilho
nbColuna 0.1 0.5 NOIVO com coluna
pd601 32.0 32.4 PEDIDO: a lâmpada de i1 a
pdOutra 32.0 32.4 PEDIDO: a lâmpada de i1 chega em
tp101 35.2 35.6 TELEPORTE de p1
saiUlt 41.8333 41.95 i1: FATIA
saiAntes 39.3667 39.5 i1: FATIA
entra2q 47.6 49.85 ENTRADA: i5
v1Destaque 8.5 8.9 PELE DESTAQUE
v1DestUm 8.5 8.9 PELE DESTAQUE
pa001 43.1 43.3 atrás da PAREDE
L
# [168 r4] os casos da PARTIDA (regras 10/38/149) usam o audit.mjs de sempre: a cópia audit-teste.mjs não tem a checagem r.partida
while read n a b e; do r=$(node video-biblia/tools/audit.mjs $H --teste $n --de $a --ate $b --tudo 2>&1 | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
partida2q 12.6 15.1 PARTIDA de i1
partidaCam 39.1 41.95 PARTIDA com a câmera
volta2q 47.6 49.85 PARTIDA de i5
L
# o LIMITE EXATO de cada regra própria: o caso NO limite NÃO pode acusar (o logo além está na lista de cima e PRECISA acusar)
nao() { r=$(node ferramentas/audit-teste.mjs $H $1 $2 $3 2>&1 | grep -c -- "$4"); [ "$r" = "0" ] && echo "$1 => ok (não acusa: $5)" || echo "$1 => NÃO FALHOU (acusou no limite: $5)"; }
nao v1Empate 5.6 6.0 'PELE:' 'i1 com a pele IGUAL à da prudente mais escura do quadro (empate)'
nao lp250 12.0 12.4 'LÂMPADA: a mão' 'a mão a 2,5% da lâmpada = limite'
nao apPrudOk 12.0 12.4 'APAGA' 'chama da prudente em 0,7 = mínimo'
nao apImprOk 9.0 9.4 'APAGA' 'chama da imprudente em 0,5 fora do pânico = limite'
nao ol250 12.0 12.4 'POTINHO: a mão' 'a mão a 2,5% do potinho = limite'
nao ob900 12.0 12.4 'OBJETO DO VERBO' 'o potinho com a borda em x = 0,9 (5% da borda) = limite'
nao pt300 46.5 46.9 'PORTA se move' 'a mão a 3% do ponto da folha = limite'
nao ptRaioOk 45.0 45.4 'no raio da FOLHA' 'p1 a exatamente R da dobradiça, no ângulo da folha'
nao qnLumOk 5.6 6.0 'NOITE: o alto' 'luminância do alto do céu = 90'
nao qn5 5.6 6.0 'NOITE: só' '5 estrelas à vista = mínimo'
nao ct300 1.9 2.3 'CONTAGEM: i4 com' 'i4 com 3% da altura = mínimo'
nao soQueixoOk 18.8 19.2 'SONO: i3 dormindo' 'queixo 0,3 = mínimo'
nao nbBrilhoOk 0.1 0.5 'NOIVO com brilho' 'brilho com opacidade 0,05 = limite'
nao pd600 32.0 32.4 'PEDIDO: a lâmpada de i1 a' 'a lâmpada a 6% de p1 = limite'
nao tp100 35.2 35.6 'TELEPORTE' 'p1 muda 10% de lugar no corte = limite'
# [168 r2 · regra 140] os pares NO LIMITE das checagens da r2 (o logo além está nas listas de cima e PRECISA acusar)
nao saiPenult 41.8333 41.95 'FATIA' 'i1 fatiada na borda no PENÚLTIMO quadro do 21 (o _sai vale até ali)'
nao saiDesde 39.3667 39.5 'FATIA' 'i1 fatiada na borda no 1º quadro a partir de desde (39,45)'
nao entraLim 47.6 49.85 'ENTRADA' "'ate' no 1º quadro em que i5 está inteira"
nao v1DestEmpate 8.5 8.9 'PELE DESTAQUE' 'as dez com a mesma pele: destaque empatado'
nao pa000 43.1 43.3 'atrás da PAREDE' 'o raio até o rosto de p1 cruza a parede 1 passo DENTRO do vão'
# a PARTIDA no limite usa o audit.mjs de sempre (a cópia audit-teste.mjs não tem a checagem r.partida)
naoA() { r=$(node video-biblia/tools/audit.mjs $H --teste $1 --de $2 --ate $3 --tudo 2>&1 | tr '|' '\n' | grep -c -- "$4"); [ "$r" = "0" ] && echo "$1 => ok (não acusa: $5)" || echo "$1 => NÃO FALHOU (acusou no limite: $5)"; }
naoA partidaLim 12.6 15.1 'PARTIDA de i1' 'i1 anda exatamente 1/3 da largura na tela (0,667 + 1e-9)'
naoA voltaLim 47.6 49.85 'PARTIDA de i5' 'i5 anda exatamente 1/3 da largura na tela (0,667 + 1e-9)'
# dips.mjs (regra 198 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=$(mktemp -d /Users/meu-box/.cache/videos-biblia-chat/v169/dipsXXXX); ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
# um céu CINZA liso (150,150,150 em cima, areia embaixo) PRECISA acusar
S=$(mktemp -d /Users/meu-box/.cache/videos-biblia-chat/v169/ceuXXXX); ffmpeg -v error -y -f lavfi -i "color=c=#969696:s=216x384:r=30:d=1" -vf "drawbox=x=0:y=230:w=216:h=154:c=#c4a470:t=fill" -c:v ffv1 $S/c.mkv
r=$(node $H/partes/ceu.mjs $S/c.mkv 2>&1 | grep -m1 'CÉU CINZA' | cut -c1-150); echo "ceuCinzaLiso => ${r:-NÃO FALHOU}"; rm -rf $S
