# sh historias/177-vigiai-mc13/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/177-vigiai-mc13
S0=$HOME/.cache/videos-biblia-chat/v182; mkdir -p $S0
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 41.9 42.3 jesus cortado
citado 0.1 0.5 citado
antebracoX 41.9 42.3 EM X
quadril 4.5 4.9 QUADRIL
cotoveloVira 41.9 42.3 COTOVELO
piscaChave 41.95 42.15 PISCA
fala 41.9 42.3 FALA com olhos
brilho 41.2 41.9 brilho
brilhoCorte 3.2 3.8 BRILHO salta
cabecaFora 10.3 10.7 cabeça fora
palmaVertical 41.9 42.3 PALMA VERTICAL
fatia 10.3 10.7 FATIA
maosDadas 10.3 10.7 MÃOS de
maoCabeca 10.3 10.7 na cabeça de d4
bracoT 4.5 4.9 BRAÇO EM T
grupoPouco 10.3 10.7 GRUPO
ceuFaixa 10.3 10.7 céu cinza
palmaBarba 41.9 42.3 PALMA de
altZero 41.9 42.3 _alt = 0
figRosto 10.3 10.7 FIGURANTE d5 com o rosto coberto
jumpCut 33.7 34.1 JUMP CUT
maoCai 33.3 33.9 ERGUIDA cai
poseSalta 33.7 34.1 POSE salta
surge 8.43 9.0 SURGE
citadoEscondido 0.1 0.5 CITADO jesus com o rosto escondido
rostoFig 10.3 10.7 ROSTO de d5
translucido 10.3 10.7 TRANSLÚCIDO
tinge 41.2 42.1 COR DO ROSTO de jesus
tingeCorte 33.7 34.1 COR DO ROSTO de am1
maoBarba 41.9 42.3 MÃO direita de jesus
cabeca12 10.3 10.7 CABEÇAS DESENHADAS
rostoTodos 10.3 10.7 todos os cartões
olhar 25.6 26.0 OLHAR: merc
sentado 12.6 13.0 SENTADO
figuraLuz 41.9 42.3 FIGURA DE LUZ
letra 41.9 42.3 TRAÇOS
maoMeio 4.5 4.9 regra 197
luzAntes 0.5 0.9 LUZ DIVINA fora
peitoBaixo 42.1 42.5 MÃO NO PEITO de jesus baixa
gola 42.1 42.5 GOLA
barbaPerto 41.9 42.3 MÃO esquerda de jesus
cabeloMao 44.6 45.0 regra 199
maoEncosta 10.3 10.7 encostando
bordaV10 10.3 10.7 (< 5%: nomeado
sentadoFrente 36.4 36.8 SENTADO
arcoCabeca 10.3 10.7 ARCO escuro
estrelaCabeca 43.3 43.7 ESTRELA encostada
keysBuraco 46.2 46.6 KEYS_I
arcoForaPlano 36.0 36.4 ARCO-ÍRIS fora
luzFora 21.0 21.4 LUZ DIVINA fora
faixaMuro 10.3 10.7 FAIXA vertical
ameiaCabeca 10.3 10.7 AMEIAS da muralha
bracoSome 41.9 42.2 SOME/APARECE
maoSalta 41.9 42.2 SALTA
pupilaAlta 13.0 13.4 PUPILAS NO ALTO
vigiaSono 31.0 31.4 olhos de sono
vigiaPisca 31.1 31.3 PISCA
vigiaLean301 31.0 31.4 inclinado
catrePequeno 39.2 39.6 CATRE pequeno
verga299 31.0 31.4 ARESTA do cenário (verga) a 2.99% da altura acima do topo da cabeça de am1
prat299 21.0 21.4 ARESTA do cenário (prateleira) a 2.99% da altura acima do topo da cabeça de servo
batente199 31.0 31.4 ARESTA vertical do cenário (batente) a 1.99% da largura do contorno da cabeça de am1
salto301 41.9 42.2 SALTO DE POSE: mão direita de jesus anda .* no quadro 1263 (42.100 s) = 3.01×
piso301 41.9 42.2 SALTO DE POSE: mão direita de jesus anda 3.0 px no quadro 1263 (42.100 s) = 3.01× os vizinhos (0.0 / 0.0
horaGaloAtrasa 32.3 32.7 HORA "galo"
hora08999 32.35 32.85 HORA "galo" (32.4–32.8 s) com peso 0.8999
horaSemTarde 30.2 30.6 HORA "tarde"
vaoFora 31.0 31.4 o VÃO da porta sai
galo199 32.45 32.75 GALO a 1.99% do vão
galoAlt0999 32.45 32.75 GALO pequeno: 9.99% da altura
galoEstica10501 32.45 32.75 GALO esticado: proporção 1.0501×
galoR1 32.45 32.75 GALO esticado
chega799 39.2 39.6 QUEM CHEGA (merc) a 7.99%
oraTarde 8.9 9.3 ORAR: as mãos de d1 a
palmaParada 22.9 23.3 PALMA do dono em
palma799 22.9 23.3 PALMA do dono em
tarefaParada 23.85 24.2 percorreu só
tarefaPerc799 23.85 24.2 percorreu só
tarefaCedo 23.0 23.2 já percorreu
tarefaCedo800 23.0 23.2 já percorreu
tarefaIgual 23.85 24.2 MESMA coisa
tarefaMao201 23.85 24.2 não segura
pessoalSome01 0.5 0.9 PESSOAL: d5 ausente
pessoalSome05 9.0 9.4 PESSOAL: d5 ausente
pessoalSome18 43.3 43.7 PESSOAL: d5 ausente
pessoalTroca 9.0 9.4 trocou de lugar
ora2401 9.0 9.4 ORAR: as mãos de d4 a 24.01 px
ora479 9.0 9.4 ORAR: as mãos de d4 fora da frente do peito
L
# o LIMITE EXATO de cada regra: o caso logo abaixo do limite NÃO pode acusar (o logo acima está na lista de cima e PRECISA acusar)
nao() { r=$(node ferramentas/audit-teste.mjs $H $1 $2 $3 2>&1 | grep -c -- "$4"); [ "$r" = "0" ] && echo "$1 => ok (não acusa: $5)" || echo "$1 => NÃO FALHOU (acusou no limite: $5)"; }
nao vigiaLean300 31.0 31.4 'VIGIA' 'inclinado 3,00° = máximo (K12)'
nao verga300 31.0 31.4 'ARESTA do cenário (verga)' 'verga a 3,00% da altura acima do topo da cabeça = mínimo (K14)'
nao prat300 21.0 21.4 'ARESTA do cenário (prateleira) .* de servo' 'prateleira a 3,00% da altura acima do topo da cabeça = mínimo (K14)'
nao batente200 31.0 31.4 'ARESTA vertical do cenário (batente)' 'batente a 2,00% da largura do contorno da cabeça = mínimo (K14)'
nao catreLimite 39.2 39.6 'CATRE' 'quem dorme com 15,0% da altura = mínimo (K13)'
nao salto300 41.9 42.2 'SALTO DE POSE' 'a mão anda 3,00× o maior vizinho (5,4 px) = máximo (K16)'
nao piso300 41.9 42.2 'SALTO DE POSE' 'vizinhos parados (piso 1 px): a mão anda 3,00 px = máximo (K16)'
nao hora090 32.35 32.85 'HORA' 'o galo com peso 0,90 dentro de "galo" = mínimo (K17)'
nao galo200 32.45 32.75 'GALO' 'o galo a 2,00% do vão = mínimo (K17b)'
nao galoAlt1000 32.45 32.75 'GALO pequeno' 'o galo com 10,00% da altura do quadro = mínimo (K17c)'
nao galoEstica10500 32.45 32.75 'GALO esticado' 'proporção 1,0500× a do desenho = máximo (K17c)'
nao chega800 39.2 39.6 'QUEM CHEGA' 'a mão/cajado a 8,00% da largura de quem dorme = mínimo (K18)'
nao ora2400 9.0 9.4 'ORAR' 'as mãos a 24,00 px uma da outra = máximo (K19)'
nao ora480 9.0 9.4 'ORAR' 'as mãos em v 480 = limite de cima do peito (K19)'
nao palma800 22.9 23.3 'PALMA do dono' 'a palma anda 8,00% da largura do lugar da 1ª palma = mínimo (K20a)'
nao tarefaPerc800 23.85 24.2 'percorreu só' 'a peça percorre 8,00% da largura até a mão = mínimo (K20c, regra 135)'
nao tarefaCedo799 23.0 23.2 'já percorreu' 'a peça anda 7,99% antes de \"trabalho\" = máximo (K20d)'
nao tarefaMao200 23.85 24.2 'não segura' 'a pega da peça a 2,00% da largura da mão = máximo (K20b)'
nao pessoal1cm 9.0 9.4 'trocou de lugar' 'd5 a 1,00 cm do lugar dele = máximo (K21)'
# o jump cut com o ângulo (regra 78) só existe no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
r=$(node ferramentas/audit-teste.mjs $H abracoCabecas 2.6 3.0 2>&1 | tr '|' '\n' | grep -m1 'CABEÇAS DESENHADAS de' | cut -c1-150); echo "abracoCabecas => ${r:-NÃO FALHOU}"
r=$(TESTE=jumpCut78 TA=30.82 TB=35.52 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'JUMP CUT' | cut -c1-150); echo "jumpCut78 => ${r:-NÃO FALHOU}"
# dips.mjs (regra 198 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=$(mktemp -d $S0/dipsXXXX); ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
# [v114 revisão 5] ceu.mjs mede também o céu NEUTRO: a rampa DIRETA dourado → azul com a linha mais neutra em max−min 24 (limite 25) PRECISA acusar; a de 25 não pode acusar
S=$(mktemp -d $S0/ceuXXXX); node $H/partes/rampa.mjs $S/r24.mkv 24.5 2>/dev/null; node $H/partes/rampa.mjs $S/r25.mkv 25.5 2>/dev/null
r=$(node $H/partes/ceu.mjs $S/r24.mkv 2>&1 | grep -m1 'LINHA CINZA' | cut -c1-150); echo "ceuRampa24 => ${r:-NÃO FALHOU}"
r=$(node $H/partes/ceu.mjs $S/r25.mkv 2>&1 | grep -c 'LINHA CINZA\|CÉU CINZA'); [ "$r" = "0" ] && echo "ceuRampa25 => ok (não acusa: max−min 25)" || echo "ceuRampa25 => NÃO FALHOU (acusou a rampa de 25: limite errado)"; rm -rf $S
# [v114 revisão 5] e um céu CINZA liso (150,150,150 em cima, areia embaixo) PRECISA acusar faixa e linha cinza (a faixa agora é medida por tipo de céu)
S=$(mktemp -d $S0/ceuXXXX); ffmpeg -v error -y -f lavfi -i "color=c=#969696:s=216x384:r=30:d=1" -vf "drawbox=x=0:y=230:w=216:h=154:c=#c4a470:t=fill" -c:v ffv1 $S/c.mkv
r=$(node $H/partes/ceu.mjs $S/c.mkv 2>&1 | grep -m1 'CÉU CINZA' | cut -c1-150); echo "ceuCinzaLiso => ${r:-NÃO FALHOU}"; rm -rf $S
